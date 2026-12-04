const main = document.querySelector("main");
const firstSection = main?.querySelector("section");
if (main && firstSection) {
  const field = document.createElement("div");
  field.className = "bubble-field";
  field.setAttribute("aria-hidden", "true");
  const columns = [12, 68, 35, 88, 53, 20, 77, 43, 93, 8, 61, 30, 82];
  for (let index = 0; index < 58; index++) {
    const bubble = document.createElement("span");
    bubble.className = "ocean-bubble";
    bubble.style.setProperty(
      "--bubble-x",
      columns[index % columns.length] + "%",
    );
    bubble.style.setProperty(
      "--bubble-y",
      index * 1.67 + (index % 3) * 0.29 + "%",
    );
    bubble.style.setProperty("--bubble-size", 18 + ((index * 13) % 35) + "px");
    bubble.style.setProperty(
      "--bubble-opacity",
      String(0.26 + (index % 5) * 0.07),
    );
    field.append(bubble);
  }
  document.body.append(field);
  const position = () => {
    const start = Math.max(
      firstSection.getBoundingClientRect().bottom + window.scrollY - 60,
      window.innerHeight + 40,
    );
    field.style.setProperty("--bubble-start", start + "px");
    field.style.setProperty(
      "--bubble-depth",
      Math.max(0, document.body.scrollHeight - start) + "px",
    );
  };
  position();
  new ResizeObserver(position).observe(main);
  window.addEventListener("resize", position);
}
