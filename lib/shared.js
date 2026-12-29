// Small pure maths helpers shared by the app and the question generators.
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick = (a) => a[R(0, a.length - 1)];
export const s = (n) => (n < 0 ? "− " + -n : "+ " + n),
  m = (n) => String(n).replace(/-/g, "−");
export const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
export const fr = (n, d) => {
  const k = g(n, d);
  n /= k;
  d /= k;
  return d === 1 ? "" + n : n + "/" + d;
};
export const pf = (n, d) => {
  const k = g(n, d);
  n /= k;
  d /= k;
  return (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d);
};
export const C = (n, r) => (r ? (C(n - 1, r - 1) * n) / r : 1);
export const T = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
];
export const mix = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = R(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Pick three wrong options that differ from the answer and from each other.
export const wrongsFrom = (answer, candidates) => {
  const seen = new Set([String(answer)]);
  const out = [];
  for (const c of candidates) {
    if (out.length === 3) break;
    const t = String(c);
    if (t === "NaN" || seen.has(t)) continue;
    seen.add(t);
    out.push(c);
  }
  return out;
};
