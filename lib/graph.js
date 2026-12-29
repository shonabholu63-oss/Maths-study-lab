// Pure SVG graph string helpers. plot() attaches an SVG to a container at call time.
import { m } from "./shared.js";

export const X = (x) => 160 + 20 * x,
  Y = (y) => 120 - 20 * y;
export const path = (f, cls) => {
  let d = "",
    on = 0;
  for (let x = -8; x <= 8; x += 0.02) {
    const y = f(x);
    if (!isFinite(y) || Math.abs(y) > 9) {
      on = 0;
      continue;
    }
    d += (on ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1);
    on = 1;
  }
  return `<path class="${cls}" d="${d}"/>`;
};
export const AX =
  [...Array(17)]
    .map((_, i) => `<path class="g" d="M${i * 20} 0V240${i < 13 ? `M0 ${i * 20}H320` : ""}"/>`)
    .join("") + '<path class="ax" d="M160 0V240M0 120H320"/>';
export const dot = (x, y) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4"/>`;
export const plot = (p) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 320 240");
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", "Interactive graph");
  p.append(s);
  return (h) => (s.innerHTML = AX + h);
};
export const graph =
  (f, extra = "", ghost) =>
  (c) =>
    plot(c)(
      [-6, -4, -2, 2, 4, 6].map((v) => `<text x="${X(v) - 4}" y="134">${m(v)}</text>`).join("") +
        [-4, -2, 2, 4].map((v) => `<text x="145" y="${Y(v) + 4}">${m(v)}</text>`).join("") +
        (ghost ? path(ghost, "ghost") : "") +
        path(f, "main") +
        extra,
    );
