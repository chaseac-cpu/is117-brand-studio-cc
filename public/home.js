// Keep previously shared shopping and confirmation links working.
const params = new URLSearchParams(location.search);
if (["version", "storage", "order"].some((key) => params.has(key))) {
  location.replace("shop.html" + location.search + location.hash);
}
