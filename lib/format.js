// Text formatting and answer comparison helpers.
export const sup = (x) =>
  String(x).replace(/\^(\d+)/g, (_, d) => [...d].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join(""));
export const subD = (c) =>
    ({
      "₀": "0",
      "₁": "1",
      "₂": "2",
      "₃": "3",
      "₄": "4",
      "₅": "5",
      "₆": "6",
      "₇": "7",
      "₈": "8",
      "₉": "9",
      ₐ: "a",
    })[c] || c,
  supD = (c) =>
    ({
      "⁰": "0",
      "¹": "1",
      "²": "2",
      "³": "3",
      "⁴": "4",
      "⁵": "5",
      "⁶": "6",
      "⁷": "7",
      "⁸": "8",
      "⁹": "9",
      ᵇ: "b",
    })[c] || c;
export const intSp = (lo, hi) =>
  `<span class="int"><span class="il">${hi}</span><span class="is">∫</span><span class="il">${lo}</span></span>`;
export const val = (x) => {
  x = String(x)
    .replace(/[−–]/g, "-")
    .replace(/^\s*(?:about|approx\.?|≈|~)\s*/i, "")
    .trim();
  let p;
  do {
    p = x;
    x = x
      .replace(/^[xy]\s*=/, "")
      .replace(/^[=(]+/, "")
      .replace(/[=)]+$/, "")
      .trim();
  } while (x !== p);
  const mx = x.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mx) return +mx[4] ? (mx[1] ? -1 : 1) * (+mx[2] + mx[3] / mx[4]) : NaN;
  const [a, b] = x.replace(/[%\s]/g, "").split("/");
  return a === "" ? NaN : b === undefined ? +a : +b === 0 ? NaN : +a / +b;
};
export const fmt = (x) => {
  let s = String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  s = s.replace(/∫_?([0-9a-zA-Z₀₁₂₃₄₅₆₇₈₉ₐ])\^([0-9a-zA-Zπ⁰¹²³⁴⁵⁶⁷⁸⁹ᵇ]+)/g, (_, lo, hi) =>
    intSp(subD(lo), supD(hi)),
  );
  s = s.replace(/∫([₀₁₂₃₄₅₆₇₈₉ₐ])([⁰¹²³⁴⁵⁶⁷⁸⁹ᵇ])/g, (_, lo, hi) => intSp(subD(lo), supD(hi)));
  s = s.replace(
    /\]\s?([₀₁₂₃₄₅₆₇₈₉])([⁰¹²³⁴⁵⁶⁷⁸⁹])/g,
    (_, lo, hi) =>
      ']<span class="lim"><span>' + supD(hi) + "</span><span>" + subD(lo) + "</span></span>",
  );
  s = sup(s.replace(/\^\(([^()]+)\)/g, "<sup>$1</sup>"));
  return s.replace(
    /(?<![A-Za-z¹])((?:[A-Za-z0-9π]*<sup>[^<]+<\/sup>|\((?:[^()]|\([^()]*\))*\)|[A-Za-z0-9π]*[⁰¹²³⁴⁵⁶⁷⁸⁹][A-Za-z0-9π]*|\d*√\d+|√?\d+))\/(√\([^()]*\)|\((?:[^()]|\([^()]*\))*\)|√?\d+)/g,
    (_, n, d) => {
      const t = (v) => (v[0] === "(" ? v.slice(1, -1) : v);
      return `<span class="f"><span>${t(n)}</span><span>${t(d)}</span></span>`;
    },
  );
};
export const norm = (x) =>
  String(x)
    .toLowerCase()
    .replace(/^\s*(?:about|approx\.?|≈|~)\s*/, "")
    .replace(/[−–]/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/sqrt/g, "√")
    .replace(/pi/g, "π")
    .replace(/\s/g, "")
    .replace(/\*(?!\d)|(?<!\d)\*/g, "");
export const eq = (a, b) => {
  if (norm(a) === norm(b)) return true;
  const va = val(a),
    vb = val(b);
  if (!Number.isFinite(va) || !Number.isFinite(vb)) return false;
  const pa = String(a).includes("%"),
    pb = String(b).includes("%");
  if (pa !== pb) {
    const p = pa ? va : vb,
      d = pa ? vb : va;
    return Math.abs(p / 100 - d) < 1e-6 || Math.abs(p - d) < 1e-6;
  }
  return Math.abs(va - vb) < (pa ? 0.05 : 1e-6);
};
