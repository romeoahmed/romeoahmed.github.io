const radius = 240;

/** Each band runs out along one elliptical arc and back along a shallower one. */
function bands(count: number, width: (position: number) => number) {
  const step = radius / count;
  return Array.from({ length: count }, (_, index) => {
    const outer = radius - index * step;
    const inner = outer - step * width(index / count);
    return `M-240 0A240 ${outer.toFixed(2)} 0 0 1 240 0A240 ${inner.toFixed(2)} 0 0 0-240 0Z`;
  }).join("");
}

export const north = bands(26, (t) => 0.88 - 0.68 * t ** 2);
export const south = bands(32, (t) => 0.24 + 0.69 * Math.sin(t * Math.PI * 0.76));
