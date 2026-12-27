// How each formation behaves and how the camera looks at it.
//   wave      how much the surface moves like water
//   mess      drift and tumbling, 0 is perfectly still
//   orange    size of the orange block
//   fit       half width and half height the camera must keep in frame
//   look      camera [yaw, pitch, target height]
//   fog       [start, end] as a multiple of camera distance
//   stagger   how spread out the departures are; higher means a thinner stream
//   pinch     [x, y, z, amount] of a point every departing block passes through
//   shadow    half size of the area the shadow map covers
export const STATES = [
  { name: "lake", wave: 1, mess: 0, orange: 2.1, fit: [31, 17], look: [0.32, 0.36, -4], fog: [1.02, 1.62], shadow: 64, wide: true },
  { name: "mound", stagger: 2.6, wave: 0, mess: 0.25, orange: 1.8, fit: [29, 15], look: [0.36, 0.5, 4], fog: [2, 4], shadow: 38 },
  { name: "five entities", wave: 0, mess: 0, orange: 2, fit: [32, 17], look: [0.5, 0.6, 2], fog: [2, 4], shadow: 38 },
  { name: "heap", pinch: [0, 11, 0, 1], stagger: 3.4, wave: 0, mess: 1, orange: 1.8, fit: [30, 16], look: [0.3, 0.24, 12], fog: [2, 4], shadow: 36 },
  { name: "towers", wave: 0, mess: 0, orange: 1, fit: [27, 15], look: [0.42, 0.3, 11], fog: [2, 4], shadow: 36 },
  { name: "cube left", stagger: 3, wave: 0, mess: 0, orange: 1, fit: [24, 13], look: [0.42, 0.42, 7], fog: [2, 4], shadow: 34 },
  { name: "cube right", wave: 0, mess: 0, orange: 1, fit: [24, 13], look: [0.26, 0.42, 7], fog: [2, 4], shadow: 34 },
  { name: "bars", wave: 0, mess: 0, orange: 1, fit: [25, 16.5], look: [-0.5, 0.44, 7], fog: [2, 4], shadow: 34 },
  { name: "links", wave: 0, mess: 0, orange: 1.6, fit: [21, 17], look: [0.35, 0.22, 14], fog: [2, 4], shadow: 34, sway: 0.7 },
  { name: "step one", wave: 0, mess: 0, orange: 1.9, fit: [18, 13], look: [0.62, 0.34, 8], fog: [2, 4], shadow: 30 },
  { name: "step two", wave: 0, mess: 0, orange: 1.9, fit: [18, 13], look: [0.46, 0.34, 9], fog: [2, 4], shadow: 30 },
  { name: "step three", wave: 0, mess: 0, orange: 1.9, fit: [18, 13], look: [0.3, 0.34, 10], fog: [2, 4], shadow: 30 },
];

/** Past the last formation, the orange block comes forward and fills the screen. */
export const LAST = STATES.length - 1;
export const FILLED = LAST + 1;
