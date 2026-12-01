import { product, sizes, demoCustomers } from "./product-data.js";
import { demoOrderStorage } from "./prototype-storage.js";

const key = "deep-white-demo-v1";
const fail = (status, message) => Object.assign(new Error(message), { status });
const fresh = () => ({ revision: crypto.randomUUID(), items: [], orders: [] });
const total = (items) =>
  items.reduce((sum, item) => sum + item.quantity * item.priceCents, 0);

// Explicit Pages demo adapter. API failures never silently switch storage modes.
export async function browserRequest(route, method = "GET", body = {}) {
  const action = () => {
    let state;
    try {
      const saved = localStorage.getItem(key);
      state = saved ? JSON.parse(saved) : fresh();
      if (
        !Array.isArray(state.items) ||
        !Array.isArray(state.orders) ||
        typeof state.revision !== "string"
      )
        throw new Error("Invalid saved data");
      // Keep receipts created by the already-merged earlier browser prototype.
      for (const legacy of demoOrderStorage.read()) {
        if (state.orders.some((order) => order.id === legacy.reference))
          continue;
        const items = legacy.items.map((item) => ({
          ...item,
          productId: product.id,
          name: product.name,
          priceCents: legacy.unitPrice,
        }));
        state.orders.push({
          id: legacy.reference,
          revision: "legacy:" + legacy.reference,
          createdAt: new Date(legacy.createdAt).toISOString(),
          items,
          totalCents: total(items),
          simulated: true,
          demoCustomer: "Earlier demo receipt",
          version: "Earlier build",
        });
      }
    } catch {
      throw fail(
        503,
        "Browser storage is unavailable or unreadable. Enable storage or clear this site's demo data and reload.",
      );
    }
    const cart = () => ({
      revision: state.revision,
      items: structuredClone(state.items),
      totalCents: total(state.items),
    });
    const save = () => {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {
        throw fail(
          503,
          "Could not save in this browser. Your previous saved data is unchanged. Free browser storage and retry.",
        );
      }
    };
    if (route === "products" && method === "GET")
      return { products: [product], sizes };
    if (route === "orders" && method === "GET")
      return { orders: structuredClone(state.orders) };
    if (route.startsWith("orders/") && method === "GET") {
      const order = state.orders.find((item) => item.id === route.slice(7));
      if (!order) throw fail(404, "Simulated order not found in this browser.");
      return structuredClone(order);
    }
    if (route === "cart" && method === "GET") {
      save();
      return cart();
    }
    if (route === "cart" && method === "DELETE") {
      state.items = [];
      state.revision = crypto.randomUUID();
      save();
      return cart();
    }
    if (
      (route === "cart/items" && ["POST", "PUT"].includes(method)) ||
      (route === "cart/selection" && method === "PUT")
    ) {
      if (
        !sizes.includes(body.size) ||
        !Number.isInteger(body.quantity) ||
        body.quantity <
          (method === "PUT" && route !== "cart/selection" ? 0 : 1) ||
        body.quantity > 10
      )
        throw fail(
          400,
          "Choose size S–XL and a whole quantity from 1 to 10 (0 removes an item).",
        );
      const item = state.items.find((item) => item.size === body.size);
      const quantity =
        method === "POST"
          ? (item?.quantity ?? 0) + body.quantity
          : body.quantity;
      if (quantity > 10)
        throw fail(400, "Keep each size to 10 shirts or fewer.");
      state.items =
        route === "cart/selection"
          ? []
          : state.items.filter((item) => item.size !== body.size);
      if (quantity)
        state.items.push({
          productId: product.id,
          name: product.name,
          priceCents: product.priceCents,
          size: body.size,
          quantity,
        });
      state.revision = crypto.randomUUID();
      save();
      return cart();
    }
    if (route === "checkout" && method === "POST") {
      const existing = state.orders.find(
        (order) => order.revision === body.revision,
      );
      if (existing) return structuredClone(existing);
      if (typeof body.revision !== "string")
        throw fail(400, "Review your bag before submitting.");
      if (state.revision !== body.revision)
        throw fail(409, "Your bag changed. Review it again before submitting.");
      if (!state.items.length)
        throw fail(400, "Add a shirt before trying simulated checkout.");
      if (
        !demoCustomers.includes(body.demoCustomer) ||
        !["A", "B"].includes(body.version)
      )
        throw fail(400, "Choose one of the fictional demo customers.");
      const order = {
        id: crypto.randomUUID(),
        revision: state.revision,
        createdAt: new Date().toISOString(),
        totalCents: total(state.items),
        items: structuredClone(state.items),
        simulated: true,
        demoCustomer: body.demoCustomer,
        version: body.version,
      };
      state.orders.unshift(order);
      state.items = [];
      state.revision = crypto.randomUUID();
      save();
      return structuredClone(order);
    }
    throw fail(404, "Demo route not found.");
  };
  return navigator.locks ? navigator.locks.request(key, action) : action();
}
