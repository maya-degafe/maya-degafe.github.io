// Board layout: tiles are dealt into columns left to right, each one going
// to the shortest column, so the first tiles in the list sit across the top row.
const board = document.getElementById("board");
const chips = document.querySelectorAll(".chip");
const original = [...board.querySelectorAll(".tile")];
let order = original;

function columnCount() {
  const w = board.clientWidth;
  if (w < 560) return 1;
  if (w < 860) return 2;
  if (w < 1120) return 3;
  return 4;
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth moves: note where each tile is (mid-flight included), re-lay the
// board, then slide each tile from its old spot to its new one ("FLIP").
function animatedLayout() {
  if (reduceMotion) return layout();
  const before = new Map(original.map((t) => [t, t.getBoundingClientRect()]));
  original.forEach((t) => t.getAnimations().forEach((a) => a.cancel()));

  // Hold the board's height so the page doesn't jump while columns rebuild.
  board.style.minHeight = board.offsetHeight + "px";
  layout();
  requestAnimationFrame(() => (board.style.minHeight = ""));

  original.forEach((t) => {
    const a = before.get(t);
    const b = t.getBoundingClientRect();
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    t.animate(
      [{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: "translate3d(0, 0, 0)" }],
      { duration: 650, easing: "cubic-bezier(.22, 1, .36, 1)" }
    );
  });
}

function layout() {
  const n = columnCount();
  // Measure while the tiles are still on the page (detached tiles measure 0).
  const sizes = new Map(order.map((t) => [t, t.offsetHeight]));
  const cols = Array.from({ length: n }, () => {
    const c = document.createElement("div");
    c.className = "col";
    return c;
  });
  board.replaceChildren(...cols);
  const heights = new Array(n).fill(0);
  order.forEach((tile) => {
    const i = heights.indexOf(Math.min(...heights));
    cols[i].appendChild(tile);
    heights[i] += sizes.get(tile) + 16;
  });
}

// Tap a group: its tiles move to the top, the rest fade below.
// Tap "Everything" to restore the original order.
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const group = chip.dataset.show;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const picked = group === "all" ? original : original.filter((t) => t.dataset.group === group);
    const rest = group === "all" ? [] : original.filter((t) => t.dataset.group !== group);
    original.forEach((t) => t.classList.toggle("dim", rest.includes(t)));
    order = [...picked, ...rest];
    animatedLayout();
  });
});

let lastCount = 0;
window.addEventListener("resize", () => {
  if (columnCount() !== lastCount) { lastCount = columnCount(); layout(); }
});
document.fonts.ready.then(() => { lastCount = columnCount(); layout(); });
layout();
