import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { product, sizes, demoCustomers } from "./public/product-data.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

export function createShop(databasePath = ":memory:") {
  if (databasePath !== ":memory:")
    mkdirSync(path.dirname(databasePath), { recursive: true });
  const db = new DatabaseSync(databasePath);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, price_cents INTEGER NOT NULL CHECK(price_cents >= 0)
    );
    INSERT OR IGNORE INTO products VALUES ('white-tee', 'White T-shirt', 2800);
    CREATE TABLE IF NOT EXISTS carts (id TEXT PRIMARY KEY, revision TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS cart_items (
      cart_id TEXT NOT NULL REFERENCES carts(id), product_id TEXT NOT NULL REFERENCES products(id),
      size TEXT NOT NULL CHECK(size IN ('S','M','L','XL')),
      quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 10),
      PRIMARY KEY(cart_id, product_id, size)
    );
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, cart_id TEXT NOT NULL REFERENCES carts(id),
      revision TEXT NOT NULL, created_at TEXT NOT NULL, total_cents INTEGER NOT NULL,
      UNIQUE(cart_id, revision)
    );
    CREATE TABLE IF NOT EXISTS order_items (
      order_id TEXT NOT NULL REFERENCES orders(id), name TEXT NOT NULL,
      size TEXT NOT NULL, quantity INTEGER NOT NULL, price_cents INTEGER NOT NULL,
      PRIMARY KEY(order_id, size)
    );
  `);
  // Preserve databases from the earlier checkout slice.
  const columns = db
    .prepare("PRAGMA table_info(orders)")
    .all()
    .map((column) => column.name);
  if (!columns.includes("demo_customer"))
    db.exec(
      "ALTER TABLE orders ADD COLUMN demo_customer TEXT NOT NULL DEFAULT 'Demo Diver'",
    );
  if (!columns.includes("version"))
    db.exec("ALTER TABLE orders ADD COLUMN version TEXT NOT NULL DEFAULT 'A'");
  db.prepare("UPDATE products SET name = ?, price_cents = ? WHERE id = ?").run(
    product.name,
    product.priceCents,
    product.id,
  );
  const all = (sql, ...args) => db.prepare(sql).all(...args);
  const get = (sql, ...args) => db.prepare(sql).get(...args);
  const run = (sql, ...args) => db.prepare(sql).run(...args);
  const transaction = (action) => {
    db.exec("BEGIN IMMEDIATE");
    try {
      const result = action();
      db.exec("COMMIT");
      return result;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  };
  const cart = (id) => {
    const items = all(
      `SELECT p.id AS productId, p.name, p.price_cents AS priceCents, i.size, i.quantity
      FROM cart_items i JOIN products p ON p.id = i.product_id WHERE cart_id = ? ORDER BY i.size`,
      id,
    );
    return {
      revision: get("SELECT revision FROM carts WHERE id = ?", id).revision,
      items,
      totalCents: items.reduce(
        (sum, item) => sum + item.priceCents * item.quantity,
        0,
      ),
    };
  };
  const order = (id, cartId) => {
    const row = get(
      "SELECT id, created_at AS createdAt, total_cents AS totalCents, demo_customer AS demoCustomer, version FROM orders WHERE id = ? AND cart_id = ?",
      id,
      cartId,
    );
    if (!row)
      throw fail(404, "Simulated order not found in this browser session.");
    return {
      ...row,
      simulated: true,
      items: all(
        "SELECT name, size, quantity, price_cents AS priceCents FROM order_items WHERE order_id = ? ORDER BY size",
        id,
      ),
    };
  };
  const json = (response, status, value) => {
    response.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(JSON.stringify(value));
  };
  return {
    close: () => db.close(),
    async handle(request, response) {
      const pathname = new URL(request.url, "http://localhost").pathname;
      if (!pathname.startsWith("/api/")) return false;
      try {
        if (!["GET", "POST", "PUT", "DELETE"].includes(request.method))
          throw fail(405, "Method not supported.");
        if (request.method !== "GET") {
          if (
            request.headers["sec-fetch-site"] === "cross-site" ||
            (request.headers.origin &&
              request.headers.origin !== `http://${request.headers.host}` &&
              request.headers.origin !== `https://${request.headers.host}`)
          )
            throw fail(403, "Use checkout from this storefront.");
          if (!request.headers["content-type"]?.startsWith("application/json"))
            throw fail(415, "Send JSON data.");
        }
        let body = {};
        if (request.method !== "GET") {
          let raw = "";
          for await (const chunk of request) {
            raw += chunk;
            if (Buffer.byteLength(raw) > 4096)
              throw fail(413, "Request is too large.");
          }
          try {
            body = JSON.parse(raw);
          } catch {
            throw fail(400, "Invalid JSON.");
          }
          if (!body || typeof body !== "object" || Array.isArray(body))
            throw fail(400, "Expected a JSON object.");
        }
        let id = request.headers.cookie
          ?.split(";")
          .map((part) => part.trim())
          .find((part) => part.startsWith("dw_session="))
          ?.slice(11);
        if (!id || !get("SELECT id FROM carts WHERE id = ?", id)) {
          id = randomUUID();
          run("INSERT INTO carts VALUES (?, ?)", id, randomUUID());
          response.setHeader(
            "Set-Cookie",
            `dw_session=${id}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000${request.socket.encrypted ? "; Secure" : ""}`,
          );
        }
        let result;
        if (pathname === "/api/products" && request.method === "GET") {
          result = {
            products: all(
              "SELECT id, name, price_cents AS priceCents FROM products",
            ),
            sizes,
          };
        } else if (pathname === "/api/orders" && request.method === "GET") {
          result = {
            orders: all(
              "SELECT id FROM orders WHERE cart_id = ? ORDER BY created_at DESC",
              id,
            ).map((row) => order(row.id, id)),
          };
        } else if (pathname === "/api/cart" && request.method === "GET") {
          result = cart(id);
        } else if (pathname === "/api/cart" && request.method === "DELETE") {
          result = transaction(() => {
            run("DELETE FROM cart_items WHERE cart_id = ?", id);
            run("UPDATE carts SET revision = ? WHERE id = ?", randomUUID(), id);
            return cart(id);
          });
        } else if (
          (pathname === "/api/cart/items" &&
            ["POST", "PUT"].includes(request.method)) ||
          (pathname === "/api/cart/selection" && request.method === "PUT")
        ) {
          if (
            !sizes.includes(body.size) ||
            !Number.isInteger(body.quantity) ||
            body.quantity <
              (request.method === "PUT" && pathname !== "/api/cart/selection"
                ? 0
                : 1) ||
            body.quantity > 10
          )
            throw fail(
              400,
              "Choose size S–XL and a whole quantity from 1 to 10 (0 removes an item).",
            );
          result = transaction(() => {
            if (pathname === "/api/cart/selection")
              run("DELETE FROM cart_items WHERE cart_id = ?", id);
            const previous =
              get(
                "SELECT quantity FROM cart_items WHERE cart_id = ? AND size = ?",
                id,
                body.size,
              )?.quantity ?? 0;
            const quantity =
              request.method === "POST"
                ? previous + body.quantity
                : body.quantity;
            if (quantity > 10)
              throw fail(400, "Keep each size to 10 shirts or fewer.");
            if (quantity === 0)
              run(
                "DELETE FROM cart_items WHERE cart_id = ? AND size = ?",
                id,
                body.size,
              );
            else
              run(
                "INSERT INTO cart_items VALUES (?, 'white-tee', ?, ?) ON CONFLICT(cart_id, product_id, size) DO UPDATE SET quantity = excluded.quantity",
                id,
                body.size,
                quantity,
              );
            run("UPDATE carts SET revision = ? WHERE id = ?", randomUUID(), id);
            return cart(id);
          });
        } else if (pathname === "/api/checkout" && request.method === "POST") {
          const demoCustomer = body.demoCustomer ?? "Demo Diver";
          const version = body.version ?? "A";
          if (
            !demoCustomers.includes(demoCustomer) ||
            !["A", "B"].includes(version)
          )
            throw fail(
              400,
              "Choose one of the fictional demo customers and version A or B.",
            );
          if (typeof body.revision !== "string" || body.revision.length > 100)
            throw fail(400, "Review your bag before submitting.");
          result = transaction(() => {
            const existing = get(
              "SELECT id FROM orders WHERE cart_id = ? AND revision = ?",
              id,
              body.revision,
            );
            if (existing) return order(existing.id, id);
            const current = cart(id);
            if (current.revision !== body.revision)
              throw fail(
                409,
                "Your bag changed. Review it again before submitting.",
              );
            if (!current.items.length)
              throw fail(400, "Add a shirt before trying simulated checkout.");
            const orderId = randomUUID();
            run(
              "INSERT INTO orders (id, cart_id, revision, created_at, total_cents, demo_customer, version) VALUES (?, ?, ?, ?, ?, ?, ?)",
              orderId,
              id,
              body.revision,
              new Date().toISOString(),
              current.totalCents,
              demoCustomer,
              version,
            );
            for (const item of current.items)
              run(
                "INSERT INTO order_items VALUES (?, ?, ?, ?, ?)",
                orderId,
                item.name,
                item.size,
                item.quantity,
                item.priceCents,
              );
            run("DELETE FROM cart_items WHERE cart_id = ?", id);
            run("UPDATE carts SET revision = ? WHERE id = ?", randomUUID(), id);
            return order(orderId, id);
          });
        } else if (
          /^\/api\/orders\/[a-f0-9-]{36}$/.test(pathname) &&
          request.method === "GET"
        ) {
          result = order(pathname.split("/").at(-1), id);
        } else throw fail(404, "API route not found.");
        json(response, 200, result);
      } catch (error) {
        json(response, error.status ?? 500, {
          error: error.status
            ? error.message
            : "Could not save your changes. Your bag is safe; please try again.",
        });
      }
      return true;
    },
  };
}
