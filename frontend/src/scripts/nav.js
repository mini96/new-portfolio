import { scene } from "./scene.js";

// The headline already says who I am, so the name joins the menu once the home section has gone by.
const root = document.documentElement;
new IntersectionObserver(([hero]) => root.classList.toggle("at-home", hero.isIntersecting), {
  // The 1px keeps the Work link, which lands exactly where the home section ends, from counting as home.
  rootMargin: "-1px 0px -60%",
}).observe(document.querySelector(".hero"));

// Menu links go straight to their section: the words fade, the blocks move directly into the new
// shape, and the section glides in. Without the scene, or with reduced motion, the browser scrolls.
const main = document.querySelector("main");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const FADE = 220;
const GLIDE = 750;
let trip; // the latest menu click, and whether the visitor has since scrolled by hand

const jump = (top) => scrollTo({ top, behavior: "instant" });
const easeInOut = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
const easeOut = (k) => 1 - (1 - k) ** 4;

function animateScroll(mine, from, to, ease) {
  return new Promise((done) => {
    let start;
    requestAnimationFrame(function step(now) {
      if (mine !== trip || mine.interrupted) return done();
      start ??= now;
      const k = Math.min(1, (now - start) / GLIDE);
      jump(from + (to - from) * ease(k));
      if (k < 1) requestAnimationFrame(step);
      else done();
    });
  });
}

async function goTo(target) {
  const mine = (trip = { interrupted: false });
  const hidden = main.getAnimations().length > 0;
  const furthest = document.documentElement.scrollHeight - innerHeight;
  const to = Math.min(furthest, target.getBoundingClientRect().top + scrollY);
  const distance = to - scrollY;
  if (Math.abs(distance) < 2 && !hidden) return;

  // Next door: nothing in between to skip.
  if (Math.abs(distance) < innerHeight * 1.3 && !hidden) return animateScroll(mine, scrollY, to, easeInOut);

  const wait = Math.max(FADE, scene.travelTo(to) * 1000);
  const opacity = getComputedStyle(main).opacity;
  main.getAnimations().forEach((a) => a.cancel());
  const out = main.animate({ opacity: [opacity, 0] }, { duration: FADE, easing: "ease-out", fill: "forwards" });
  await new Promise((done) => setTimeout(done, wait));
  // Another link was clicked meanwhile, and that trip has taken over.
  if (mine !== trip) return;

  main.animate({ opacity: [0, 1] }, { duration: 450, easing: "ease-out" });
  out.cancel();
  if (mine.interrupted) return jump(to);
  await animateScroll(mine, to - Math.sign(distance) * innerHeight * 0.3, to, easeOut);
}

// Scrolling by hand always wins over the glide.
for (const type of ["wheel", "touchmove", "keydown"]) {
  addEventListener(
    type,
    (event) => {
      if (type === "keydown" && !/^(Arrow|Page|Home|End| )/.test(event.key)) return;
      if (trip) trip.interrupted = true;
    },
    { passive: true },
  );
}

document.addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!scene || calm.matches || !root.classList.contains("has-scene")) return;
  const target = document.querySelector(link.hash);
  if (!target) return;
  event.preventDefault();
  if (link.hash !== location.hash) history.pushState(null, "", link.hash);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  goTo(target);
});
