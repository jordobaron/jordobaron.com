const gap = 8;
const margin = 8;

function place(cat) {
  const popup = cat.querySelector("svg");
  const style = getComputedStyle(popup);
  const width = parseFloat(style.width);
  const height = parseFloat(style.height);
  const dot = cat.getBoundingClientRect();

  const center = dot.left + dot.width / 2;
  const viewport = document.documentElement.clientWidth;
  const clamped = Math.min(Math.max(center, margin + width / 2), viewport - margin - width / 2);
  cat.style.setProperty("--dx", `${clamped - center}px`);

  const roomAbove = dot.top - gap - margin;
  const roomBelow = innerHeight - dot.bottom - gap - margin;
  cat.toggleAttribute("data-below", roomAbove < height && roomBelow > roomAbove);
}

for (const cat of document.querySelectorAll("[data-cat]")) {
  cat.addEventListener("pointerenter", () => place(cat));
  cat.addEventListener("focus", () => place(cat));
}

document.addEventListener("pointerdown", (event) => {
  const open = document.activeElement;
  if (open?.matches("[data-cat]") && !open.contains(event.target)) {
    open.blur();
  }
});
