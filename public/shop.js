"use strict";
import { browserRequest } from "./browser-store.js";
import { sizes } from "./product-data.js";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;
  const $ = (id) => document.getElementById(id);
  const money = (cents) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(cents / 100);
  const params = new URLSearchParams(location.search);
  const version = params.get("version")?.toLowerCase() === "b" ? "B" : "A";
  const browserMode =
    params.get("storage") === "browser" ||
    location.hostname.endsWith(".github.io");
  const pendingKey = "dw_pending_" + (browserMode ? "browser" : "sqlite");
  let currentOrder;
  const dialog = $("shop-dialog");
  let dialogOpener;
  let pagePosition;
  const openDialog = (opener = document.activeElement) => {
    if (dialog.open) return;
    dialogOpener = opener;
    pagePosition = { left: window.scrollX, top: window.scrollY };
    dialog.showModal();
    document.documentElement.classList.add("shop-modal-open");
  };
  $("close-shop").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const controls = [
      ...dialog.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), summary, [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((element) => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("shop-modal-open");
    if (dialogOpener?.isConnected) dialogOpener.focus({ preventScroll: true });
    if (pagePosition) window.scrollTo({ ...pagePosition, behavior: "instant" });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  });
  document.querySelector(".bag-link").addEventListener("click", (event) => {
    event.preventDefault();
    $("demo-bag").hidden = false;
    $("checkout").hidden = true;
    $("confirmation").hidden = true;
    openDialog(event.currentTarget);
    dialog.scrollTop = 0;
  });
  dialog
    .querySelector('a[href="#product-form"]')
    .addEventListener("click", (event) => {
      event.preventDefault();
      dialog.close();
    });
  dialog
    .querySelector('a[href="#order-history"]')
    .addEventListener("click", (event) => {
      event.preventDefault();
      dialog.close();
      $("order-history").scrollIntoView();
    });
  document.documentElement.dataset.version = version;
  $("version-description").textContent =
    version === "A"
      ? "Version A / Direct shopping"
      : "Version B / Product showcase and direct review (replaces the bag with this size and quantity)";
  $("storage-mode").textContent = browserMode
    ? "Pages demo: bag and orders are saved only in this browser. No server receives your demo order."
    : "Local demo: bag and orders are saved in the SQLite backend for this browser session.";
  for (const value of ["a", "b"]) {
    $("version-" + value).href =
      "index.html?version=" + value + (browserMode ? "&storage=browser" : "");
    if (value.toUpperCase() === version)
      $("version-" + value).setAttribute("aria-current", "page");
  }
  if (version === "B")
    form.querySelector('button[type="submit"]').textContent =
      "Review demo order";
  let bag;
  let busy = true;
  let reviewRevision;
  const remember = (value) => {
    try {
      if (value) sessionStorage.setItem(pendingKey, value);
      else sessionStorage.removeItem(pendingKey);
    } catch {
      /* Storage is optional; server still prevents duplicates. */
    }
  };
  const pending = () => {
    try {
      return sessionStorage.getItem(pendingKey);
    } catch {
      return null;
    }
  };
  const api = async (route, method = "GET", body) => {
    if (browserMode) return browserRequest(route, method, body);
    const response = await fetch("api/" + route, {
      method,
      headers: method === "GET" ? {} : { "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error(
        "The shopping service is unavailable. Run npm run dev from this project and reload to try again.",
      );
    }
    if (!response.ok)
      throw Object.assign(new Error(data.error ?? "Please try again."), {
        status: response.status,
      });
    return data;
  };
  const setBusy = (value) => {
    busy = value;
    document
      .querySelectorAll(
        "#product-form button, #demo-bag button, #checkout button",
      )
      .forEach((button) => {
        button.disabled = value || !bag;
      });
    if (!value && bag) {
      $("clear-bag").disabled = bag.items.length === 0;
      $("review-checkout").disabled = bag.items.length === 0;
    }
  };
  const list = (target, items) => {
    target.replaceChildren();
    for (const item of items) {
      const li = document.createElement("li");
      li.textContent =
        item.name +
        " · Size " +
        item.size +
        " · Quantity " +
        item.quantity +
        " · " +
        money(item.priceCents * item.quantity);
      target.append(li);
    }
  };
  const render = () => {
    $("bag-count").textContent = String(
      bag.items.reduce((sum, item) => sum + item.quantity, 0),
    );
    $("bag-total").textContent =
      "Sample total: " + money(bag.totalCents) + " USD";
    list($("bag-items"), bag.items);
    [...$("bag-items").children].forEach((li, index) => {
      const item = bag.items[index];
      const controls = document.createElement("div");
      controls.className = "bag-controls";
      const label = document.createElement("label");
      label.textContent = "Quantity for size " + item.size + " ";
      const quantity = document.createElement("select");
      for (let n = 1; n <= 10; n++)
        quantity.add(new Option(String(n), String(n)));
      quantity.value = String(item.quantity);
      label.append(quantity);
      const update = document.createElement("button");
      update.type = "button";
      update.className = "text-button";
      update.textContent = "Update size " + item.size;
      update.addEventListener("click", () =>
        mutate(
          "cart/items",
          "PUT",
          { size: item.size, quantity: Number(quantity.value) },
          "Updated size " + item.size + ".",
        ),
      );
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "text-button";
      remove.textContent = "Remove size " + item.size;
      remove.addEventListener("click", () =>
        mutate(
          "cart/items",
          "PUT",
          { size: item.size, quantity: 0 },
          "Removed size " + item.size + ".",
        ),
      );
      controls.append(label, update, remove);
      li.append(controls);
    });
  };
  const mutate = async (route, method, body, message, review = false) => {
    if (busy) return;
    const opener = document.activeElement;
    setBusy(true);
    try {
      bag = await api(route, method, body);
      remember(null);
      reviewRevision = null;
      $("checkout").hidden = true;
      $("demo-bag").hidden = false;
      $("confirmation").hidden = true;
      render();
      $("bag-status").textContent = message;
      openDialog(opener);
      if (review) openReview();
    } catch (error) {
      $("bag-status").textContent =
        error.message +
        " Your displayed bag has not been changed. Reload to check its saved state.";
    } finally {
      setBusy(false);
      if (method === "PUT" && !review) {
        if (bag.items.length) $("review-checkout").focus();
        else form.querySelector('input[name="size"]:checked')?.focus();
      }
    }
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      $("size-error").hidden = false;
      form
        .querySelectorAll('input[name="size"]')
        .forEach((input) => input.setAttribute("aria-invalid", "true"));
      form.querySelector('input[name="size"]').focus();
      return;
    }
    $("size-error").hidden = true;
    const quantity = Number($("product-quantity").value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      $("quantity-error").hidden = false;
      $("product-quantity").setAttribute("aria-invalid", "true");
      $("product-quantity").focus();
      return;
    }
    $("quantity-error").hidden = true;
    $("product-quantity").removeAttribute("aria-invalid");
    mutate(
      version === "B" ? "cart/selection" : "cart/items",
      version === "B" ? "PUT" : "POST",
      { size: selected.value, quantity },
      "Added a white T-shirt in size " +
        selected.value +
        ". Your demo bag is saved.",
      version === "B",
    );
  });
  form.addEventListener("change", () => {
    $("size-error").hidden = true;
    form
      .querySelectorAll('input[name="size"]')
      .forEach((input) => input.removeAttribute("aria-invalid"));
  });
  $("product-quantity").addEventListener("input", () => {
    $("quantity-error").hidden = true;
    $("product-quantity").removeAttribute("aria-invalid");
  });
  $("clear-bag").addEventListener("click", () =>
    mutate(
      "cart",
      "DELETE",
      {},
      "Your demo bag is empty. Choose a size to try it again.",
    ),
  );
  const openReview = () => {
    openDialog();
    reviewRevision = pending() ?? bag.revision;
    list($("checkout-items"), bag.items);
    $("checkout-total").textContent =
      "Sample total: " + money(bag.totalCents) + " USD";
    $("checkout-status").textContent = pending()
      ? "An earlier submission needs confirmation. Retry safely to retrieve its result."
      : "Review your sizes and quantities before submitting.";
    $("checkout").hidden = false;
    $("demo-bag").hidden = true;
    $("confirmation").hidden = true;
    $("checkout-title").focus({ preventScroll: true });
    dialog.scrollTop = 0;
  };
  $("review-checkout").addEventListener("click", openReview);
  $("back-to-bag").addEventListener("click", () => {
    $("checkout").hidden = true;
    $("demo-bag").hidden = false;
    dialog.scrollTop = 0;
    $("review-checkout").focus();
  });
  const showOrder = (order) => {
    openDialog();
    currentOrder = order;
    $("checkout").hidden = true;
    $("demo-bag").hidden = true;
    $("confirmation").hidden = false;
    $("order-reference").textContent = "Simulation reference: " + order.id;
    $("order-customer").textContent =
      "Fictional customer: " +
      order.demoCustomer +
      " / Version " +
      order.version;
    $("copy-status").textContent = "";
    list($("order-items"), order.items);
    $("order-total").textContent =
      "Sample total: " + money(order.totalCents) + " USD";
    const url = new URL(location.href);
    url.searchParams.set("order", order.id);
    history.replaceState(null, "", url);
    $("confirmation-title").focus({ preventScroll: true });
    dialog.scrollTop = 0;
  };
  const refreshHistory = async () => {
    try {
      const { orders } = await api("orders");
      $("history-items").replaceChildren();
      for (const order of orders) {
        const li = document.createElement("li");
        const summary = document.createElement("p");
        summary.className = "order-reference";
        summary.textContent =
          "Reference: " +
          order.id +
          " · Sample total: " +
          money(order.totalCents) +
          " USD · " +
          order.demoCustomer +
          " · Version " +
          order.version;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "text-button";
        button.textContent = "View simulated order " + order.id;
        button.addEventListener("click", () => showOrder(order));
        li.append(summary, button);
        $("history-items").append(li);
      }
      $("history-status").textContent = orders.length
        ? orders.length + " saved simulated order(s)."
        : "No simulated orders saved yet.";
    } catch (error) {
      $("history-status").textContent =
        error.message + " Use Refresh order history to retry.";
    }
  };
  $("refresh-history").addEventListener("click", refreshHistory);
  $("copy-order").addEventListener("click", async () => {
    if (!currentOrder) return;
    const text =
      "Reference: " +
      currentOrder.id +
      " | Sample total: " +
      money(currentOrder.totalCents) +
      " USD";
    try {
      await navigator.clipboard.writeText(text);
      $("copy-status").textContent = "Copied reference and total.";
    } catch {
      $("copy-status").textContent = "Copy manually: " + text;
    }
  });
  $("place-order").addEventListener("click", async () => {
    if (busy || !reviewRevision) return;
    setBusy(true);
    remember(reviewRevision);
    try {
      const order = await api("checkout", "POST", {
        revision: reviewRevision,
        demoCustomer: $("demo-customer").value,
        version,
      });
      remember(null);
      showOrder(order);
      await refreshHistory();
      try {
        bag = await api("cart");
        render();
        $("bag-status").textContent =
          "Your simulated order was saved. Your demo bag is empty.";
      } catch {
        bag = undefined;
        $("bag-status").textContent =
          "Your simulated order is saved, but the bag could not refresh. Reload to check its saved state.";
      }
    } catch (error) {
      if (error.status && error.status < 500) remember(null);
      $("checkout-status").textContent =
        error.message +
        " You can retry safely. If your bag changed, go back, reload, and review it again.";
    } finally {
      setBusy(false);
    }
  });
  const initialize = async () => {
    setBusy(true);
    try {
      bag = await api("cart");
      render();
      await refreshHistory();
      $("bag-status").textContent = bag.items.length
        ? "Your saved demo bag is ready."
        : "Your demo bag is empty. Choose a size to try it.";
      const orderId = new URLSearchParams(location.search).get("order");
      if (pending()) {
        openDialog();
        $("demo-bag").hidden = true;
        reviewRevision = pending();
        $("checkout").hidden = false;
        $("checkout-status").textContent =
          "An earlier submission needs confirmation. Retry safely to retrieve its result; its total will appear in confirmation.";
      } else if (orderId)
        showOrder(await api("orders/" + encodeURIComponent(orderId)));
    } catch (error) {
      $("bag-status").textContent = error.message + " Reload to retry.";
    } finally {
      setBusy(false);
    }
  };
  initialize();
})();
