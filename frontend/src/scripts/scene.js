import { landed, startScene } from "../scene/index.js";
import { FILLED, LAST } from "../scene/states.js";

const root = document.documentElement;
const counters = [...document.querySelectorAll("[data-counter]")];
const shown = new Map();

function onFrame(t) {
  root.classList.toggle("is-rising", t > LAST + 0.05);
  root.classList.toggle("is-filled", t > FILLED - 0.06);
  for (const el of counters) {
    const n = Math.round(landed(t, Number(el.dataset.counter)) * el.dataset.total);
    if (shown.get(el) === n) continue;
    shown.set(el, n);
    el.textContent = n.toLocaleString("en-AU");
  }
}

// Let the words paint first, then bring the scene in behind them.
function start() {
  const onReady = () => root.classList.add("has-scene");
  startScene(document.getElementById("scene"), { onReady, onFrame });
}
requestAnimationFrame(() => setTimeout(start, 0));
