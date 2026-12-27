import { clamp, mix } from "./math.js";

/**
 * Turns scroll position into a point on the scene's timeline.
 *
 * Any element with data-scene="n" says "formation n should be in place here".
 * With data-scene-end="m" as well, the element is a pinned section and the scene
 * plays from n to m while it is held.
 */
export function createTimeline() {
  let stops = [];

  function measure() {
    const vh = innerHeight;
    stops = [{ y: 0, t: 0 }];
    for (const el of document.querySelectorAll("[data-scene]")) {
      const top = el.getBoundingClientRect().top + scrollY;
      const from = Number(el.dataset.scene);
      const to = Number(el.dataset.sceneEnd ?? from);
      const held = Math.max(0, el.offsetHeight - vh);
      // The previous formation stays put until this section is a third of the way in.
      stops.push({ y: Math.max(stops.at(-1).y + 1, top - vh * 0.72), t: stops.at(-1).t });
      if (to === from) stops.push({ y: Math.max(stops.at(-1).y + 1, top - vh * Number(el.dataset.lead ?? 0.1)), t: from });
      else
        stops.push(
          { y: top - vh * 0.08, t: from },
          { y: top + held * 0.08, t: from },
          { y: top + held * 0.86, t: to },
        );
    }
  }

  function at(y) {
    for (let i = 1; i < stops.length; i++) {
      const a = stops[i - 1];
      const b = stops[i];
      if (y < b.y) return mix(a.t, b.t, clamp((y - a.y) / (b.y - a.y)));
    }
    return stops.at(-1).t;
  }

  return { measure, at };
}
