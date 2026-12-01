const target = document.getElementById("automated-proof");
if (target) {
  fetch("build-checks.json")
    .then((response) => {
      if (!response.ok) throw new Error("Evidence unavailable");
      return response.json();
    })
    .then((record) => {
      target.replaceChildren();
      for (const proof of record.proofs) {
        const item = document.createElement("li");
        item.className = "order-reference";
        item.textContent = `${proof.storage} / ${proof.version}: ${proof.reference} / ${proof.total}. Recovered from order history after reload: ${proof.recoveredFromHistoryAfterReload ? "yes" : "no"}.`;
        target.append(item);
      }
    })
    .catch(() => {
      target.textContent =
        "Recorded evidence could not load. Open build-checks.json or retry this page.";
    });
}
