import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server.mjs";
import { DatabaseSync } from "node:sqlite";

let app;
let base;
before(async () => {
  app = createApp();
  app.listen(0, "127.0.0.1");
  await once(app, "listening");
  base = `http://127.0.0.1:${app.address().port}`;
});
after(() => new Promise((resolve) => app.close(resolve)));

test("serves the storefront and shared stylesheet with useful MIME types", async () => {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type"), /text\/html/);
  const css = await fetch(`${base}/styles.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type"), /text\/css/);
});

test("returns 404 for missing files and private project files", async () => {
  for (const url of [
    "/does-not-exist",
    "/.env",
    "/README.md",
    "/docs/assessment.md",
    "/%2e%2e%2fpackage.json",
    "/%2e%2e%5cpackage.json",
  ]) {
    assert.equal((await fetch(`${base}${url}`)).status, 404, url);
  }
});

test("rejects malformed paths and POST requests", async () => {
  assert.equal((await fetch(`${base}/%E0%A4%A`)).status, 400);
  const response = await fetch(base, { method: "POST" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});

test("HEAD returns headers without downloading a page body", async () => {
  const response = await fetch(base, { method: "HEAD" });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "");
});

test("plain preview serves original HTML without development routes", async () => {
  const original = await readFile(
    new URL("../public/index.html", import.meta.url),
    "utf8",
  );
  assert.equal(await (await fetch(base)).text(), original);
  for (const route of ["/__dev/reload.js", "/__dev/events"]) {
    assert.equal((await fetch(`${base}${route}`)).status, 404);
  }
});

test("development injects its client into responses without changing saved HTML", async () => {
  const filename = new URL("../public/index.html", import.meta.url);
  const original = await readFile(filename, "utf8");
  const development = createApp({ development: true });
  development.listen(0, "127.0.0.1");
  await once(development, "listening");
  const address = `http://127.0.0.1:${development.address().port}`;
  try {
    const response = await fetch(address);
    assert.match(
      await response.text(),
      /<script src="\/__dev\/reload.js" defer><\/script>/,
    );
    const script = await fetch(`${address}/__dev/reload.js`);
    assert.match(script.headers.get("content-type"), /text\/javascript/);
    assert.match(await script.text(), /EventSource/);
    assert.equal(await readFile(filename, "utf8"), original);
    assert.equal((await fetch(`${address}/README.md`)).status, 404);
  } finally {
    await new Promise((resolve) => development.close(resolve));
  }
});

test("a symlink cannot expose a file outside the public directory", async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "brand-studio-private-"));
  const publicRoot = path.join(directory, "public");
  const privateRoot = path.join(directory, "private");
  await mkdir(publicRoot);
  await mkdir(privateRoot);
  await writeFile(path.join(privateRoot, "notes.txt"), "private project notes");
  await symlink(privateRoot, path.join(publicRoot, "leak"), "junction");
  const isolated = createApp({ publicRoot });
  isolated.listen(0, "127.0.0.1");
  await once(isolated, "listening");
  try {
    assert.equal(
      (
        await fetch(
          `http://127.0.0.1:${isolated.address().port}/leak/notes.txt`,
        )
      ).status,
      404,
    );
  } finally {
    await new Promise((resolve) => isolated.close(resolve));
    await rm(directory, { recursive: true, force: true });
  }
});

test("SQLite checkout persists across restart, isolates sessions and prevents duplicates", async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "deep-white-checkout-"));
  const databasePath = path.join(directory, "shop.sqlite");
  let server;
  let address;
  const start = async () => {
    server = createApp({ databasePath });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    address = `http://127.0.0.1:${server.address().port}`;
  };
  let cookie;
  const request = (route, method = "GET", body, extraHeaders = {}) =>
    fetch(`${address}/api/${route}`, {
      method,
      headers: {
        ...(cookie ? { cookie } : {}),
        ...(body ? { "content-type": "application/json" } : {}),
        ...extraHeaders,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  try {
    await start();
    const initial = await request("cart");
    cookie = initial.headers.get("set-cookie").split(";")[0];
    const empty = await initial.json();
    assert.equal(
      (await request("checkout", "POST", { revision: empty.revision })).status,
      400,
    );
    for (const body of [
      { size: "XXL", quantity: 1 },
      { size: "M", quantity: -1 },
      { size: "M", quantity: 1.5 },
      { size: "M", quantity: 11 },
    ]) {
      assert.equal((await request("cart/items", "POST", body)).status, 400);
    }
    assert.deepEqual((await (await request("cart")).json()).items, []);
    assert.equal(
      (
        await request(
          "cart/items",
          "POST",
          { size: "M", quantity: 1 },
          { origin: "https://unrelated.example" },
        )
      ).status,
      403,
    );
    const added = await (
      await request("cart/items", "POST", { size: "M", quantity: 1 })
    ).json();
    const updated = await (
      await request("cart/items", "PUT", { size: "M", quantity: 2 })
    ).json();
    assert.equal(updated.totalCents, 5600);
    assert.equal(
      (await request("checkout", "POST", { revision: added.revision })).status,
      409,
    );
    await new Promise((resolve) => server.close(resolve));
    await start();
    assert.equal((await (await request("cart")).json()).totalCents, 5600);
    const failureDatabase = new DatabaseSync(databasePath);
    failureDatabase.exec(
      "CREATE TRIGGER fail_order_item BEFORE INSERT ON order_items BEGIN SELECT RAISE(ABORT, 'test storage failure'); END",
    );
    try {
      const failed = await request("checkout", "POST", {
        revision: updated.revision,
      });
      assert.equal(failed.status, 500);
      assert.doesNotMatch((await failed.json()).error, /test storage failure/);
      assert.equal(
        failureDatabase.prepare("SELECT count(*) AS count FROM orders").get()
          .count,
        0,
      );
      assert.equal((await (await request("cart")).json()).totalCents, 5600);
    } finally {
      failureDatabase.exec("DROP TRIGGER fail_order_item");
      failureDatabase.close();
    }
    const replies = await Promise.all([
      request("checkout", "POST", {
        revision: updated.revision,
        totalCents: 1,
      }),
      request("checkout", "POST", { revision: updated.revision }),
    ]);
    const [first, duplicate] = await Promise.all(
      replies.map((reply) => reply.json()),
    );
    assert.equal(first.id, duplicate.id);
    assert.equal(first.totalCents, 5600);
    assert.equal(first.simulated, true);
    assert.equal(first.items[0].quantity, 2);
    assert.deepEqual((await (await request("cart")).json()).items, []);
    const other = await fetch(`${address}/api/orders/${first.id}`);
    assert.equal(other.status, 404);
    await new Promise((resolve) => server.close(resolve));
    await start();
    const saved = await (await request(`orders/${first.id}`)).json();
    assert.equal(saved.id, first.id);
    assert.equal(saved.totalCents, 5600);
    assert.equal(saved.demoCustomer, "Demo Diver");
    const history = await (await request("orders")).json();
    assert.equal(history.orders.length, 1);
    assert.equal(history.orders[0].id, first.id);
    assert.equal(history.orders[0].totalCents, 5600);
    assert.deepEqual(
      (await (await fetch(`${address}/api/orders`)).json()).orders,
      [],
    );
    assert.equal((await fetch(`${address}/data/shop.sqlite`)).status, 404);
    const db = new DatabaseSync(databasePath);
    try {
      assert.equal(
        db.prepare("SELECT count(*) AS count FROM orders").get().count,
        1,
      );
      assert.equal(
        db.prepare("SELECT count(*) AS count FROM order_items").get().count,
        1,
      );
    } finally {
      db.close();
    }
    await request("cart/items", "POST", { size: "S", quantity: 1 });
    assert.deepEqual(
      (
        await (
          await request("cart/items", "PUT", { size: "S", quantity: 0 })
        ).json()
      ).items,
      [],
    );
  } finally {
    if (server?.listening)
      await new Promise((resolve) => server.close(resolve));
    assert.ok(
      directory.startsWith(path.join(tmpdir(), "deep-white-checkout-")),
    );
    await rm(directory, { recursive: true, force: true });
  }
});

test("API rejects malformed and oversized bodies without exposing server errors", async () => {
  for (const [body, status] of [
    ["{", 400],
    ["null", 400],
    ["x".repeat(5000), 413],
  ]) {
    const response = await fetch(`${base}/api/checkout`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
    });
    assert.equal(response.status, status);
    assert.equal(typeof (await response.json()).error, "string");
  }
  assert.equal(
    (await fetch(`${base}/api/checkout`, { method: "POST", body: "{}" }))
      .status,
    415,
  );
});
