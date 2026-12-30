// Maths Study Lab app logic: state, views, practice, tutor and exam marking.
import { R, pick, mix } from "./lib/shared.js";
import { fmt, val, norm, eq } from "./lib/format.js";
import { path, plot } from "./lib/graph.js";
import { $, el, elText, btn } from "./lib/ui.js";
import { ERROR_TAGS, STORAGE_KEYS } from "./lib/constants.js";
import year11 from "./data/year11.js";
import year12 from "./data/year12.js";

// Detect the device type and save it on <html> so CSS can adapt the layout.
// iPadOS 13 and later report a Mac user agent, so check for touch points too.
const TOUCH =
  navigator.maxTouchPoints > 0 ||
  "ontouchstart" in window ||
  matchMedia("(pointer: coarse)").matches;
(function detectDevice() {
  const ua = navigator.userAgent || "";
  const ipad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const iphone = /iPhone|iPod/i.test(ua);
  const android = /Android/i.test(ua);
  const androidTablet = android && !/Mobile/i.test(ua);
  const tablet = ipad || androidTablet || /Tablet|PlayBook|Silk/i.test(ua);
  const r = document.documentElement;
  let device = "desktop";
  if (iphone) device = "iphone";
  else if (ipad) device = "ipad";
  else if (android) device = androidTablet ? "android-tablet" : "android-phone";
  else if (/Windows/i.test(ua)) device = "windows";
  else if (/Macintosh|Mac OS X/i.test(ua)) device = "mac";
  else if (/Linux/i.test(ua)) device = "linux";
  r.dataset.device = device;
  r.dataset.touch = TOUCH ? "1" : "0";
  r.dataset.tablet = tablet ? "1" : "0";
})();

const courses = { 11: year11, 12: year12 };
const getCourse = () => courses[state.active];
const emptyState = () => ({
  v: 3,
  active: 11,
  years: { 11: emptyYear(), 12: emptyYear() },
});

const recent = [];
const stats = () => {
  const a = Object.values(activeYear().d),
    n = a.reduce((x, d) => x + d[1], 0);
  const box = $("stats");
  box.textContent = "";
  const addStat = (text) => elText("span", text, undefined, box);
  addStat(`Streak ${+activeYear().streak}`);
  addStat(`Best ${+activeYear().best}`);
  addStat(`Accuracy ${n ? Math.round((100 * a.reduce((x, d) => x + d[0], 0)) / n) + "%" : "–"}`);
  if (recent.length) addStat(`Last ${recent.length}: ${recent.filter(Boolean).length}`);
  document.documentElement.style.setProperty("--hh", $("top").offsetHeight + "px");
};
let ses;
const seen = {},
  shape = (x) => x.replace(/\d+/g, "#");
let timer,
  sprint = false,
  prevShape = "";
const emptyYear = () => ({
  d: {},
  ex: {},
  ls: {},
  t: {},
  at: {},
  err: {},
  notes: {},
  streak: 0,
  best: 0,
  miss: [],
});
const cleanYear = (o, y) => {
  const d = courses[y],
    n = (x) => (Number.isFinite(x) && x >= 0 ? x : 0),
    r = emptyYear();
  if (!o || typeof o !== "object") o = {};
  if (!d) {
    r.streak = n(o.streak);
    r.best = n(o.best);
    return r;
  }
  const DD = d.M;
  DD.forEach((_, i) => {
    const x = o.d && o.d[i];
    if (x) r.d[i] = [Math.min(n(x[0]), n(x[1])), n(x[1])];
  });
  (d.EX || []).forEach((q, i) =>
    q[2].forEach((p, j) => {
      const v = (o.ex || {})[i + "-" + j];
      if (Number.isInteger(v) && v >= 0 && v <= p[1]) r.ex[i + "-" + j] = v;
    }),
  );
  Object.keys(d.LESSONS || {}).forEach((i) =>
    (d.LESSONS[i] || []).forEach((_, j) => {
      if ((o.ls || {})[i + "." + j]) r.ls[i + "." + j] = 1;
    }),
  );
  DD.forEach((_, i) => {
    if (Number.isInteger(o.t && o.t[i])) r.t[i] = o.t[i];
  });
  if (DD[o.last] && Number.isInteger(o.last)) r.last = o.last;
  ERROR_TAGS.forEach((k) => {
    if (o.err && o.err[k]) r.err[k] = n(o.err[k]);
    const t = o.at && o.at[k];
    if (Array.isArray(t)) {
      const u = t.filter((j) => Number.isInteger(j) && DD[j]);
      if (u.length) r.at[k] = u;
    }
  });
  r.notes = {};
  Object.entries(o.notes || {}).forEach(([k, v]) => {
    if (typeof v === "string") r.notes[k] = v.slice(0, 60000);
  });
  r.miss = [];
  if (Array.isArray(o.miss))
    (o.miss || []).forEach((m) => {
      if (r.miss.length >= 30 || !m || typeof m !== "object") return;
      const i = m.i;
      if (!Number.isInteger(i) || !DD[i] || typeof m.q !== "string" || typeof m.a !== "string")
        return;
      r.miss.push({
        i,
        lv: Number.isInteger(m.lv) && m.lv >= 0 && m.lv <= 2 ? m.lv : 0,
        q: m.q.slice(0, 400),
        a: m.a.slice(0, 160),
        o: String(m.o ?? "").slice(0, 160),
        w: String(m.w ?? "").slice(0, 800),
        c: Math.max(1, Math.min(999, n(m.c) || 1)),
        d: Number.isFinite(m.d) && m.d >= 0 ? Math.floor(m.d) : 0,
      });
    });
  r.streak = n(o.streak);
  r.best = n(o.best);
  return r;
};
const clean = (o) => {
  if (!o || typeof o !== "object" || Array.isArray(o)) throw new Error("Not valid progress data");
  const r = { v: 3, active: 11, years: { 11: emptyYear(), 12: emptyYear() } };
  if (o.years && typeof o.years === "object" && (o.years[11] || o.years[12])) {
    r.years[11] = cleanYear(o.years[11], 11);
    r.years[12] = cleanYear(o.years[12], 12);
    r.active = o.active === 12 ? 12 : 11;
  } else {
    if (!o.d || typeof o.d !== "object") throw new Error("Not valid progress data");
    r.years[11] = cleanYear(o, 11);
  }
  if (o.theme === "dark" || o.theme === "light") r.theme = o.theme;
  return r;
};

// Saved progress lives in one object. The active year's record is state.years[state.active].
let rawSave = null;
try {
  rawSave = JSON.parse(localStorage.getItem(STORAGE_KEYS.progress));
} catch {
  // No saved progress yet, or the saved text is not valid JSON.
}
let state = emptyState();
if (rawSave && typeof rawSave === "object") {
  try {
    state = clean(rawSave);
  } catch {
    // Saved progress did not match the expected shape. Start fresh.
  }
}
const activeYear = () => state.years[state.active];
const save = () => {
  try {
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(state));
    return true;
  } catch {
    // Storage can be full, blocked or in private mode.
    return false;
  }
};

let trigView = 0;
const Fr = (n, d) => `<span class="f"><span>${n}</span><span>${d}</span></span>`;
const art = (label, body) =>
  `<svg class="art" viewBox="0 0 200 110" role="img" aria-label="${label}">${body}</svg>`;
function trigSheet() {
  const grid = el("div", undefined, "cards trig");
  const card = (title, lines, x, pic) => {
    const d = el("div", undefined, "sheet", grid);
    el("h2", title, 0, d);
    if (x) el("span", "Ext 1", "pill pX", d);
    if (pic) d.insertAdjacentHTML("beforeend", pic);
    lines.forEach((l) => {
      const p = document.createElement("div");
      p.className = "fx";
      p.innerHTML = l;
      d.append(p);
    });
    return d;
  };
  card(
    "Arcs and sectors",
    [
      "Arc length  <b>l = rθ</b>",
      `Sector area  <b>A = ${Fr(1, 2)}r²θ</b>`,
      `Segment area  <b>A = ${Fr(1, 2)}r²(θ − sin θ)</b>`,
      "<small>θ in radians. π radians = 180°.</small>",
    ],
    0,
    art(
      "Sector with radius r and angle theta",
      '<path class="main" d="M60 90H160A100 100 0 0 0 130 19Z"/><text x="105" y="104">r</text><text x="86" y="80">θ</text><text x="160" y="45">l</text>',
    ),
  );
  card(
    "Right-angled ratios",
    [
      `sin θ = ${Fr("opp", "hyp")}  cosec θ = ${Fr(1, "sin θ")}`,
      `cos θ = ${Fr("adj", "hyp")}  sec θ = ${Fr(1, "cos θ")}`,
      `tan θ = ${Fr("opp", "adj")}  cot θ = ${Fr(1, "tan θ")}`,
    ],
    0,
    art(
      "Right-angled triangle",
      '<path class="main" d="M35 92H160V15Z"/><path class="ax" d="M148 92V80H160"/><text x="90" y="106">adj</text><text x="166" y="58">opp</text><text x="75" y="45">hyp</text><text x="62" y="86">θ</text>',
    ),
  );
  card(
    "Any triangle",
    [
      `${Fr("a", "sin A")} = ${Fr("b", "sin B")} = ${Fr("c", "sin C")}`,
      "c² = a² + b² − 2ab cos C",
      `cos C = ${Fr("a² + b² − c²", "2ab")}`,
      `Area = ${Fr(1, 2)}ab sin C`,
    ],
    0,
    art(
      "Triangle with sides opposite their angles",
      '<path class="main" d="M30 92H170L105 18Z"/><text x="102" y="13">C</text><text x="15" y="100">A</text><text x="176" y="100">B</text><text x="55" y="52">b</text><text x="145" y="52">a</text><text x="98" y="106">c</text>',
    ),
  );
  card("Core identities", [
    "tan θ = " + Fr("sin θ", "cos θ"),
    "sin²θ + cos²θ = 1",
    "1 + tan²θ = sec²θ",
    "1 + cot²θ = cosec²θ",
    "sin(−θ) = −sin θ,  cos(−θ) = cos θ",
    "sin(90° − θ) = cos θ",
  ]);
  card(
    "Compound angles",
    [
      "sin(A ± B) = sin A cos B ± cos A sin B",
      "cos(A ± B) = cos A cos B ∓ sin A sin B",
      `tan(A ± B) = ${Fr("tan A ± tan B", "1 ∓ tan A tan B")}`,
      "<small>With ∓, use the opposite sign.</small>",
    ],
    1,
  );
  card(
    "Double angles",
    [
      "sin 2A = 2 sin A cos A",
      "cos 2A = cos²A − sin²A",
      "= 2cos²A − 1 = 1 − 2sin²A",
      `tan 2A = ${Fr("2 tan A", "1 − tan²A")}`,
      `sin²A = ${Fr("1 − cos 2A", 2)},  cos²A = ${Fr("1 + cos 2A", 2)}`,
    ],
    1,
  );
  card(
    "t-formulae",
    [
      "Let t = tan(θ/2)",
      `sin θ = ${Fr("2t", "1 + t²")}`,
      `cos θ = ${Fr("1 − t²", "1 + t²")}`,
      `tan θ = ${Fr("2t", "1 − t²")}`,
      "<small>Check θ = 180° separately.</small>",
    ],
    1,
  );
  card(
    "Auxiliary angle",
    [
      "a sin x + b cos x = R sin(x + α)",
      "R = √(a² + b²)",
      `cos α = ${Fr("a", "R")},  sin α = ${Fr("b", "R")}`,
    ],
    1,
  );
  card(
    "Trig graphs",
    [
      "y = a sin(bx + c) + d",
      "Amplitude |a|,  centre line y = d",
      `Period ${Fr("2π", "|b|")}  (tan: ${Fr("π", "|b|")})`,
      `Shift: starts at x = ${Fr("−c", "b")}`,
    ],
    0,
    art(
      "Sine wave showing amplitude and period",
      '<path class="ghost" d="M10 55H190"/><path class="main" d="M20 55Q60 -20 100 55T180 55"/><path class="ax" d="M60 18V55M20 100H180M20 95v10M180 95v10"/><text x="66" y="40">a</text><text x="84" y="96">period</text>',
    ),
  );
  const t = card("Exact values", [
    "<small>ASTC: All, Sin, Tan, Cos are positive in quadrants 1 to 4.</small>",
  ]);
  t.classList.add("wide");
  const rows = [
    ["θ", "0°", "30°", "45°", "60°", "90°", "180°", "270°", "360°"],
    ["rad", "0", "π/6", "π/4", "π/3", "π/2", "π", "3π/2", "2π"],
    ["sin", "0", "1/2", "1/√2", "√3/2", "1", "0", "−1", "0"],
    ["cos", "1", "√3/2", "1/√2", "1/2", "0", "−1", "0", "1"],
    ["tan", "0", "1/√3", "1", "√3", "–", "0", "–", "0"],
  ];
  t.insertAdjacentHTML(
    "beforeend",
    '<div class="scroll"><table>' +
      rows
        .map(
          (r) =>
            "<tr>" +
            r.map((v, i) => (i ? `<td>${fmt(v)}</td>` : `<th scope="row">${v}</th>`)).join("") +
            "</tr>",
        )
        .join("") +
      "</table></div><small>– means undefined.</small>",
  );
}
function algSheet() {
  const grid = el("div", undefined, "cards trig");
  const card = (t, lines, pics) => {
    const d = el("div", undefined, "sheet", grid);
    el("h2", t, 0, d);
    (pics || []).forEach(([l, f]) => {
      el("small", l, 0, d);
      plot(d)(path(f, "main"));
    });
    lines.forEach((l) => el("div", l, "fx", d));
  };
  card("Index laws", [
    "aᵐ × aⁿ = aᵐ⁺ⁿ",
    "aᵐ ÷ aⁿ = aᵐ⁻ⁿ",
    "(aᵐ)ⁿ = aᵐⁿ",
    "(ab)ⁿ = aⁿbⁿ",
    "a⁰ = 1 (a ≠ 0),  a⁻ⁿ = 1/aⁿ",
    "a^(m/n) = ⁿ√(aᵐ)",
  ]);
  card("Log laws", [
    "logₐx = y  means  aʸ = x",
    "logₐ(xy) = logₐx + logₐy",
    "logₐ(x/y) = logₐx − logₐy",
    "logₐ(xⁿ) = n logₐx",
    "logₐ1 = 0,  logₐa = 1",
    "Change of base: logₐb = ln b / ln a",
    "Inputs must be positive",
  ]);
  card("Factorising", [
    "a² − b² = (a − b)(a + b)",
    "a² ± 2ab + b² = (a ± b)²",
    "a³ + b³ = (a + b)(a² − ab + b²)",
    "a³ − b³ = (a − b)(a² + ab + b²)",
    "a² + b² does not factorise over real numbers",
  ]);
  card("Quadratics", [
    "x = (−b ± √(b² − 4ac))/(2a)",
    "Axis x = −b/(2a)",
    "Vertex form: a(x − h)² + k, vertex (h, k)",
    "Roots: sum −b/a, product c/a",
    "Δ = b² − 4ac: positive 2 roots, zero 1, negative none",
  ]);
  card("Function facts", [
    "Even: f(−x) = f(x). Odd: f(−x) = −f(x)",
    "Vertical line test: is it a function?",
    "Horizontal line test: is it one-to-one?",
    "Composite: f(g(x)), inside first",
    "Inverse: swap x and y, reflect in y = x",
    "Average rate of change: (f(b) − f(a))/(b − a)",
    "Difference quotient: (f(x + h) − f(x))/h",
  ]);
  card("Transformations", [
    "f(x) + c: up c",
    "f(x − c): right c",
    "k f(x): vertical stretch by k",
    "f(kx): horizontal factor 1/k",
    "−f(x): reflect in x-axis",
    "f(−x): reflect in y-axis",
  ]);
  card(
    "Parabola and cubic",
    ["Domain: all real x. Parabola a > 0: y ≥ k. Cubic: all real y"],
    [
      ["y = x²", (x) => x * x],
      ["y = x³", (x) => x ** 3],
    ],
  );
  card(
    "Absolute value and root",
    ["|x − h| + k: y ≥ k", "√(x − h) + k: x ≥ h, y ≥ k"],
    [
      ["y = |x|", Math.abs],
      ["y = √x", Math.sqrt],
    ],
  );
  card(
    "Exponential and log",
    ["aˣ + k: y > k, asymptote y = k", "logₐ(x − h): x > h, asymptote x = h"],
    [
      ["y = 2ˣ", (x) => 2 ** x],
      ["y = ln x", (x) => (x > 0 ? Math.log(x) : NaN)],
    ],
  );
  card(
    "Hyperbola",
    ["y = a/(x − h) + k", "x ≠ h, y ≠ k", "Asymptotes x = h and y = k"],
    [["y = 1/x", (x) => (Math.abs(x) < 0.1 ? NaN : 1 / x)]],
  );
}
function sheet() {
  head("tF");
  const sg = el("div", undefined, "seg");
  [
    ["Rules and traps", 0],
    ["Trig sheet", 1],
    ["Algebra and functions", 2],
  ].forEach(([n, v]) => {
    const b = btn(
      n,
      () => {
        trigView = v;
        sheet();
      },
      sg,
      trigView === v ? "on" : "",
    );
    b.setAttribute("aria-pressed", trigView === v);
  });
  if (trigView) return trigView === 1 ? trigSheet() : algSheet();
  let f = "All";
  const q = el("input");
  q.type = "search";
  q.placeholder = "Search rules and traps";
  q.setAttribute("aria-label", "Search formulas");
  const bar = el("div", undefined, "row"),
    grid = el("div", undefined, "cards");
  const draw = () => {
    grid.textContent = "";
    getCourse().M.forEach((t, i) => {
      if (f !== "All" && !t[1].includes(f)) return;
      if (
        !(t[0] + t[2].join(" ") + getCourse().TRAP[i]).toLowerCase().includes(q.value.toLowerCase())
      )
        return;
      const d = el("div", undefined, "sheet", grid);
      el("span", t[1], "pill p" + t[1][0] + (t[1].length > 1 ? "2" : ""), d);
      el("h2", t[0], 0, d);
      const r = el("div", undefined, "rule", d);
      el("small", "Key rules", 0, r);
      t[2].forEach((x) => el("div", x, 0, r));
      el("p", "Exam trap: " + getCourse().TRAP[i], "trap", d);
    });
    if (!grid.children.length) el("p", "No matches.", 0, grid);
  };
  ["All", "A", "X"].forEach((n) => {
    const b = btn(
      n,
      () => {
        f = n;
        [...bar.children].forEach((x) => x.classList.toggle("on", x === b));
        draw();
      },
      bar,
      "chip" + (n === f ? " on" : ""),
    );
    b.setAttribute("aria-pressed", n === f);
  });
  q.oninput = draw;
  draw();
}
let typed = false;
let topic = -1,
  level = 0;
let pool = null,
  gOnly = false;
// Exam view filters: chosen topic groups, number of random questions and the current list.
let exSel = new Set(),
  exN = 0,
  exList = null;

function head(t) {
  Object.assign(ctx, {
    view: t,
    question: null,
    stem: null,
    part: null,
    marks: null,
    topicIndex: null,
    lessonLines: null,
    padKey: null,
    done: false,
    step: 0,
    working: "",
  });
  focus = null;
  clearInterval(timer);
  ambient(true);
  ["tL", "tP", "tS", "tF", "tE"].forEach((i) => {
    const b = $(i);
    b.classList.toggle("on", i === t);
    if (i === t) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  const viewEl = $("view");
  viewEl.textContent = "";
  // Restart the enter animation each time a new view is drawn.
  viewEl.classList.remove("enter");
  void viewEl.offsetWidth;
  viewEl.classList.add("enter");
  stats();
}
const cv = document.createElement("canvas");
cv.id = "amb";
cv.setAttribute("aria-hidden", "true");
document.body.prepend(cv);
const still = matchMedia("(prefers-reduced-motion: reduce)");
let ambOn = true,
  home = false,
  raf = 0,
  pts = [],
  prev = 0;
try {
  ambOn = localStorage.getItem(STORAGE_KEYS.ambient) !== "off";
} catch {
  // Storage is blocked. Keep the ambient background on.
}
function seed() {
  const d = devicePixelRatio || 1,
    w = innerWidth,
    H = innerHeight;
  cv.width = w * d;
  cv.height = H * d;
  cv.getContext("2d").setTransform(d, 0, 0, d, 0, 0);
  const cols = Math.max(2, Math.round(w / 210)),
    rows = Math.ceil(H / 125);
  pts = [];
  for (let i = 0; i < cols * rows; i++) {
    const near = i % 2;
    pts.push({
      s: getCourse().SYM[i % getCourse().SYM.length],
      c: i % 5 === 2 ? getCourse().CURVES[((i / 5) | 0) % 3] : null,
      x: (((i % cols) + 0.2 + Math.random() * 0.6) * w) / cols,
      y: ((Math.floor(i / cols) + Math.random() * 0.7) * H) / rows,
      v: near ? 8 + Math.random() * 4 : 3 + Math.random() * 2,
      z: near ? 19 + Math.random() * 6 : 12 + Math.random() * 3,
      a: near ? 0.3 : 0.17,
      ph: Math.random() * 7,
    });
  }
}
let clock = 0,
  ink = "";
function paint(dt) {
  const g = cv.getContext("2d"),
    H = innerHeight;
  clock += dt;
  g.clearRect(0, 0, innerWidth, H);
  g.fillStyle = g.strokeStyle = ink;
  g.textAlign = "center";
  for (const p of pts) {
    p.y -= p.v * dt;
    if (p.y < -60) p.y = H + 60;
    g.save();
    g.globalAlpha = p.a;
    g.translate(p.x + Math.sin(clock * 0.25 + p.ph) * p.z, p.y);
    g.rotate(Math.sin(clock * 0.18 + p.ph) * 0.14);
    if (p.c) {
      const k = p.z * 2.6;
      g.lineWidth = p.z / 11;
      g.beginPath();
      let on = false;
      for (let j = -50; j <= 50; j++) {
        const x = j / 50,
          y = p.c(x);
        if (!isFinite(y)) {
          on = false;
          continue;
        }
        g[on ? "lineTo" : "moveTo"](x * k, -y * k * 0.6);
        on = true;
      }
      g.stroke();
      g.globalAlpha = p.a * 0.6;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(-k, 0);
      g.lineTo(k, 0);
      g.moveTo(0, -k * 0.7);
      g.lineTo(0, k * 0.7);
      g.stroke();
    } else {
      g.font = `${p.z}px 'Atkinson Hyperlegible',system-ui,sans-serif`;
      g.fillText(p.s, 0, 0);
    }
    g.restore();
  }
}
function frame(t) {
  raf = requestAnimationFrame(frame);
  if (t - prev < 33) return;
  paint(prev ? Math.min(0.1, (t - prev) / 1000) : 0);
  prev = t;
}
function ambient(v) {
  home = v;
  cancelAnimationFrame(raf);
  raf = 0;
  prev = 0;
  cv.getContext("2d").clearRect(0, 0, innerWidth, innerHeight);
  if (!home || !ambOn || document.hidden) return;
  ink = getComputedStyle(document.documentElement).getPropertyValue("--muted");
  if (!pts.length) seed();
  paint(0);
  if (!still.matches) raf = requestAnimationFrame(frame);
}
const redraw = () => ambient(home);
document.addEventListener("visibilitychange", redraw);
still.addEventListener("change", redraw);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redraw);
addEventListener("resize", () => {
  if (cv.width !== Math.floor(innerWidth * (devicePixelRatio || 1))) pts = [];
  else if (Math.abs(cv.height / (devicePixelRatio || 1) - innerHeight) < 120) return;
  else pts = [];
  redraw();
});
new MutationObserver(redraw).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});
const ctx = {
  view: "tL",
  topicIndex: null,
  question: null,
  answer: null,
  working: "",
  picked: null,
  lastWrong: null,
  done: false,
  step: 0,
};
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
// Scratchpad tools. Width is the slider size times the tool multiplier.
const PAD_TOOLS = {
  pen: { name: "Pen", alpha: 1, size: 1, cap: "round", erase: false },
  pencil: { name: "Pencil", alpha: 0.75, size: 0.7, cap: "round", erase: false },
  marker: { name: "Marker", alpha: 1, size: 1.9, cap: "square", erase: false },
  highlighter: { name: "Highlighter", alpha: 0.32, size: 3, cap: "butt", erase: false },
  eraser: { name: "Eraser", alpha: 1, size: 2.2, cap: "round", erase: true },
};
const PAD_COLOURS = [
  "#1f2937",
  "#1d4ed8",
  "#dc2626",
  "#15803d",
  "#ea580c",
  "#7c3aed",
  "#0e7490",
  "#be185d",
  "#78350f",
  "#64748b",
];
// Stroke points are stored as whole numbers from 0 to 1000 across each side.
const PAD_RANGE = 1000;
const PAD_PREFS_KEY = "session summit-pad";
const PAD = { tool: "pen", colour: "#1f2937", size: 4 };
try {
  const o = JSON.parse(localStorage.getItem(PAD_PREFS_KEY) || "{}");
  if (PAD_TOOLS[o.tool]) PAD.tool = o.tool;
  if (/^#[0-9a-f]{6}$/i.test(o.colour || "")) PAD.colour = o.colour;
  if (Number.isFinite(o.size)) PAD.size = Math.max(1, Math.min(36, o.size));
} catch {
  // Keep the default pen settings.
}
const savePadPrefs = () => {
  try {
    localStorage.setItem(PAD_PREFS_KEY, JSON.stringify(PAD));
  } catch {
    // Storage is blocked. The pad still works for this visit.
  }
};
// Palm lock: after the stylus is used, finger and palm touches do nothing for a
// short time. This stops stray palm marks, page scrolls and text selection.
const PEN_HOLD = 1200;
const penIds = new Set();
let lastPen = 0;
let penTimer = 0;
const penLock = () => penIds.size > 0 || Date.now() - lastPen < PEN_HOLD;
const penLockSync = () => {
  const on = penLock();
  document.documentElement.classList.toggle("penmode", on);
  clearTimeout(penTimer);
  if (on && !penIds.size) penTimer = setTimeout(penLockSync, PEN_HOLD + 50);
};
const penUsed = () => {
  lastPen = Date.now();
  penLockSync();
};
(() => {
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "touch" || !penLock()) return;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
  document.addEventListener(
    "touchstart",
    (e) => {
      if (penLock()) e.preventDefault();
    },
    { capture: true, passive: false },
  );
  document.addEventListener(
    "gesturestart",
    (e) => {
      if (penLock()) e.preventDefault();
    },
    { capture: true, passive: false },
  );
  ["selectstart", "copy", "cut", "paste", "dragstart", "contextmenu"].forEach((t) =>
    document.addEventListener(
      t,
      (e) => {
        if (penLock()) e.preventDefault();
      },
      true,
    ),
  );
})();
// A scratchpad note holds either a drawing (JSON text) or old typed notes.
const padNote = (raw) => {
  if (typeof raw !== "string" || raw[0] !== "{") return null;
  try {
    const o = JSON.parse(raw);
    if (o && o.v === 1 && Array.isArray(o.strokes)) return o;
  } catch {
    // Not a drawing note.
  }
  return null;
};
function pad(p, k = "practise") {
  const d = el("details", undefined, "pad", p);
  el("summary", "Scratchpad", 0, d);
  const ui = el("div", undefined, "padui", d);
  const top = el("div", undefined, "padrow", ui);
  const tools = el("div", undefined, "padtools", top);
  const toolBtns = {};
  Object.entries(PAD_TOOLS).forEach(([key, t]) => {
    const b = elText("button", t.name, "padbtn", tools);
    b.type = "button";
    b.title = t.name;
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => setTool(key);
    toolBtns[key] = b;
  });
  const cols = el("div", undefined, "padtools", top);
  const swatches = {};
  PAD_COLOURS.forEach((c) => {
    const b = el("button", undefined, "padsw", cols);
    b.type = "button";
    b.style.setProperty("--c", c);
    b.setAttribute("aria-label", "Colour " + c);
    b.onclick = () => setColour(c);
    swatches[c] = b;
  });
  const custom = el("input", undefined, "padcustom", cols);
  custom.type = "color";
  custom.setAttribute("aria-label", "Custom colour");
  custom.oninput = () => setColour(custom.value);
  const row2 = el("div", undefined, "padrow", ui);
  const sizeL = elText("label", "Size ", "padsize", row2);
  const sizeIn = el("input", undefined, 0, sizeL);
  Object.assign(sizeIn, { type: "range", min: 1, max: 36, step: 1, value: PAD.size });
  sizeIn.setAttribute("aria-label", "Pen size");
  sizeIn.oninput = () => {
    PAD.size = +sizeIn.value;
    savePadPrefs();
  };
  const undoB = elText("button", "Undo", "padbtn", row2);
  undoB.type = "button";
  undoB.onclick = () => {
    if (!strokes.length) return;
    strokes.pop();
    draw();
    persist();
  };
  const clearB = elText("button", "Clear", "padbtn", row2);
  clearB.type = "button";
  let clearArmed = false;
  clearB.onclick = () => {
    if (!strokes.length) return;
    if (!clearArmed) {
      clearArmed = true;
      clearB.textContent = "Press again to clear";
      clearB.classList.add("no");
      setTimeout(() => {
        clearArmed = false;
        clearB.textContent = "Clear";
        clearB.classList.remove("no");
      }, 2500);
      return;
    }
    strokes = [];
    draw();
    persist();
    clearArmed = false;
    clearB.textContent = "Clear";
    clearB.classList.remove("no");
  };
  const stage = el("div", undefined, "padstage", ui);
  const cv = el("canvas", undefined, "padcanvas", stage);
  cv.setAttribute("aria-label", "Scratchpad drawing area");
  const grip = el("div", undefined, "padgrip", stage);
  grip.setAttribute("aria-hidden", "true");
  grip.title = "Drag to resize";
  let strokes = ((padNote((activeYear().notes || {})[k]) || {}).strokes || [])
    .filter((s) => s && PAD_TOOLS[s.t] && Array.isArray(s.p) && s.p.length >= 2)
    .map((s) => ({
      t: s.t,
      c: /^#[0-9a-f]{6}$/i.test(s.c || "") ? s.c : PAD_COLOURS[0],
      w: Math.max(1, Math.min(36, +s.w || 4)),
      p: s.p.filter((v) => Number.isFinite(+v)).map((v) => Math.round(+v)),
    }))
    .filter((s) => s.p.length >= 2);
  const g = cv.getContext("2d");
  let cw = 0,
    ch = 0,
    dpr = 1;
  const px = (v, n) => (v / PAD_RANGE) * n;
  const style = (s) => {
    const t = PAD_TOOLS[s.t];
    g.lineCap = t.cap;
    g.lineJoin = "round";
    g.strokeStyle = s.c;
    g.fillStyle = s.c;
    g.globalAlpha = t.alpha;
    g.globalCompositeOperation = t.erase ? "destination-out" : "source-over";
    g.lineWidth = Math.max(0.6, s.w * t.size);
  };
  const reset = () => {
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
  };
  const paintStroke = (s) => {
    const p = s.p,
      n = p.length / 2;
    if (!n) return;
    style(s);
    g.beginPath();
    g.moveTo(px(p[0], cw), px(p[1], ch));
    if (n === 1) g.lineTo(px(p[0], cw) + 0.01, px(p[1], ch));
    else {
      for (let i = 1; i < n - 1; i++) {
        const mx = (px(p[i * 2], cw) + px(p[i * 2 + 2], cw)) / 2,
          my = (px(p[i * 2 + 1], ch) + px(p[i * 2 + 3], ch)) / 2;
        g.quadraticCurveTo(px(p[i * 2], cw), px(p[i * 2 + 1], ch), mx, my);
      }
      g.lineTo(px(p[(n - 1) * 2], cw), px(p[(n - 1) * 2 + 1], ch));
    }
    g.stroke();
    if (s.t === "pencil") {
      // A thin offset pass gives the pencil a rough grain.
      g.globalAlpha = 0.25;
      g.lineWidth = Math.max(0.6, s.w * 0.35);
      g.translate(0.6, 0.4);
      g.stroke();
      g.translate(-0.6, -0.4);
    }
    reset();
  };
  const draw = () => {
    if (!cw || !ch) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);
    strokes.forEach(paintStroke);
  };
  // Match the canvas pixels to the box size and redraw at the new scale.
  const fit = () => {
    const r = stage.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cw = r.width;
    ch = r.height;
    cv.width = Math.round(cw * dpr);
    cv.height = Math.round(ch * dpr);
    draw();
  };
  const persist = () => {
    const pack = () =>
      JSON.stringify({ v: 1, strokes: strokes.map((s) => ({ t: s.t, c: s.c, w: s.w, p: s.p })) });
    let text = pack();
    while (strokes.length > 1 && text.length > 60000) {
      strokes.shift();
      text = pack();
    }
    const was = activeYear().notes;
    activeYear().notes = Object.assign({}, was, { [k]: text });
    if (!save()) {
      activeYear().notes = was;
      return;
    }
  };
  const at = (e) => {
    const r = cv.getBoundingClientRect();
    return [
      Math.round(((e.clientX - r.left) / r.width) * PAD_RANGE),
      Math.round(((e.clientY - r.top) / r.height) * PAD_RANGE),
    ];
  };
  const dot = (s) => {
    style(s);
    const x = px(s.p[0], cw),
      y = px(s.p[1], ch),
      w = g.lineWidth;
    if (s.t === "highlighter") g.fillRect(x - w / 2, y - w / 2, w, w);
    else {
      g.beginPath();
      g.arc(x, y, Math.max(0.6, w / 2), 0, 6.2832);
      g.fill();
    }
    reset();
  };
  const seg = (s, x0, y0, x1, y1) => {
    style(s);
    g.beginPath();
    g.moveTo(px(x0, cw), px(y0, ch));
    g.lineTo(px(x1, cw), px(y1, ch));
    g.stroke();
    if (s.t === "pencil") {
      g.globalAlpha = 0.25;
      g.lineWidth = Math.max(0.6, s.w * 0.35);
      g.beginPath();
      g.moveTo(px(x0, cw) + 0.6, px(y0, ch) + 0.4);
      g.lineTo(px(x1, cw) + 0.6, px(y1, ch) + 0.4);
      g.stroke();
    }
    reset();
  };
  const addPt = (s, e) => {
    const [x, y] = at(e),
      p = s.p,
      n = p.length;
    if (!n) {
      p.push(x, y);
      dot(s);
      return;
    }
    const dx = x - p[n - 2],
      dy = y - p[n - 1];
    if (dx * dx + dy * dy < 2) return;
    seg(s, p[n - 2], p[n - 1], x, y);
    p.push(x, y);
  };
  let cur = null,
    lastTouch = null;
  // Fingers and palms are ignored while the stylus is down or just used.
  const palm = (e) => e.pointerType === "touch" && penLock();
  const dropStroke = () => {
    strokes = strokes.filter((s) => s !== cur);
    cur = null;
    draw();
  };
  cv.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.pointerType === "pen") {
      penIds.add(e.pointerId);
      penUsed();
      // A palm mark made just before the stylus landed is removed.
      if (cur && cur.pt !== "pen") dropStroke();
      else if (lastTouch && Date.now() - lastTouch.at < 350 && strokes.includes(lastTouch.s)) {
        strokes = strokes.filter((s) => s !== lastTouch.s);
        draw();
      }
      lastTouch = null;
    }
    if (palm(e)) return;
    if (!cw || !ch) fit();
    e.preventDefault();
    ctx.padKey = k;
    try {
      cv.setPointerCapture(e.pointerId);
    } catch {
      // The pointer may already be gone. Drawing still works while it moves.
    }
    cur = { id: e.pointerId, pt: e.pointerType, t: PAD.tool, c: PAD.colour, w: PAD.size, p: [] };
    strokes.push(cur);
    addPt(cur, e);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!cur || e.pointerId !== cur.id) return;
    if (e.pointerType === "pen") lastPen = Date.now();
    if (palm(e)) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (evs.length ? evs : [e]).forEach((ev) => addPt(cur, ev));
  });
  const endStroke = (e) => {
    if (e && e.pointerType === "pen" && penIds.delete(e.pointerId)) penLockSync();
    if (!cur || (e && e.pointerId !== cur.id)) return;
    if (cur.pt === "touch") lastTouch = { s: cur, at: Date.now() };
    cur = null;
    persist();
  };
  cv.addEventListener("pointerup", endStroke);
  cv.addEventListener("pointercancel", endStroke);
  cv.addEventListener("pointerleave", endStroke);
  // Drag the corner grip to resize the box. The page around it does not move.
  grip.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      grip.setPointerCapture(e.pointerId);
    } catch {
      // Pointer capture is optional. The drag still works.
    }
    const r = stage.getBoundingClientRect(),
      sx = e.clientX,
      sy = e.clientY,
      maxW = Math.max(160, stage.parentElement ? stage.parentElement.clientWidth : r.width);
    const move = (ev) => {
      stage.style.width = Math.max(160, Math.min(maxW, r.width + ev.clientX - sx)) + "px";
      stage.style.height = Math.max(120, Math.min(900, r.height + ev.clientY - sy)) + "px";
    };
    const up = () => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("pointercancel", up);
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", up);
  });
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  d.addEventListener("toggle", () => {
    if (d.open) {
      ctx.padKey = k;
      fit();
    }
  });
  const sync = () => {
    Object.entries(toolBtns).forEach(([key, b]) => {
      b.classList.toggle("on", key === PAD.tool);
      b.setAttribute("aria-pressed", key === PAD.tool ? "true" : "false");
    });
    Object.entries(swatches).forEach(([c, b]) => b.classList.toggle("on", c === PAD.colour));
    sizeIn.value = PAD.size;
    custom.value = PAD.colour;
  };
  function setTool(key) {
    PAD.tool = key;
    savePadPrefs();
    sync();
  }
  function setColour(c) {
    PAD.colour = c;
    if (PAD.tool === "eraser") PAD.tool = "pen";
    savePadPrefs();
    sync();
  }
  sync();
  fit();
}
let api = { url: "", model: "", key: "" };
try {
  Object.assign(api, JSON.parse(localStorage.getItem(STORAGE_KEYS.api)));
} catch {
  // No tutor settings saved on this device. The tutor stays offline.
}
const isOn = () => !!(api.url && api.model && api.key);
const fab = el("button", "Ask tutor", "primary", document.body);
fab.id = "fab";
const dr = el("aside", "", 0, document.body);
dr.id = "tutor";
dr.hidden = true;
dr.setAttribute("role", "dialog");
dr.setAttribute("aria-labelledby", "tutor-title");
const hd = el("div", "", "row", dr);
const tutorTitle = elText("b", "Tutor", undefined, hd);
tutorTitle.id = "tutor-title";
const badge = el("span", "", "pill off", hd),
  banner = el("div", "", 0, dr),
  log = el("div", "", 0, dr),
  chips = el("div", "", "row", dr),
  ask2 = el("div", "", "dock", dr);
log.id = "tlog";
log.setAttribute("aria-live", "polite");
const syncBadge = () => {
  const on = isOn();
  badge.textContent = on ? "Connected · " + api.model : "Offline";
  badge.className = "pill " + (on ? "pA2" : "off");
};
syncBadge();
// Chat bubbles are plain text. Tutor replies that use markdown go through md().
const say = (t, me) => {
  const m = elText("div", t, me ? "me" : "bot", log);
  log.scrollTop = log.scrollHeight;
  return m;
};
// Escape the text with fmt() first, then add only the small markdown subset below.
const md = (t) => {
  const s = fmt(String(t))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
  let out = "",
    ul = false;
  String(s)
    .split(/\r?\n/)
    .forEach((line) => {
      const it = line.match(/^\s*[-*•]\s+(.*)$/);
      if (it) {
        if (!ul) {
          out += "<ul>";
          ul = true;
        }
        out += "<li>" + it[1] + "</li>";
      } else {
        if (ul) {
          out += "</ul>";
          ul = false;
        }
        if (line.trim()) out += "<p>" + line.trim() + "</p>";
      }
    });
  if (ul) out += "</ul>";
  return out || "<p></p>";
};
const sayMd = (t) => {
  const m = el("div", "", "bot", log);
  m.innerHTML = md(t);
  log.scrollTop = log.scrollHeight;
  return m;
};
let focus = null,
  chat = [],
  ctl = null,
  apiTimer = 0,
  userAbort = false;
const current = () => focus || (ctx.question ? ctx : null);
const padRaw = () => String((activeYear().notes || {})[ctx.padKey || "practise"] || "");
const scratch = () => {
  const v = padRaw();
  return padNote(v) ? "" : v;
};
const padHasDrawing = () => {
  const n = padNote(padRaw());
  return !!(n && n.strokes.length);
};
const topErr = (i) => {
  const e = activeYear().err || {},
    a = activeYear().at || {};
  let b = "",
    v = 0;
  Object.keys(e).forEach((k) => {
    if ((a[k] || []).includes(i) && e[k] > v) {
      v = e[k];
      b = k;
    }
  });
  return b;
};
const aware = (i) => {
  const s = scratch().replace(/\s+/g, " ").trim(),
    e = i !== null ? topErr(i) : "",
    bits = [];
  if (ctx.view === "tE" && ctx.stem)
    bits.push(
      `Exam stem: "${ctx.stem}" Part: "${ctx.part}"${ctx.marks ? " (" + ctx.marks + " marks)" : ""}.`,
    );
  if (e) bits.push(`You often tag "${e}" errors in this topic.`);
  if (s) bits.push(`Your scratchpad says: "${s.slice(0, 180)}${s.length > 180 ? "…" : ""}".`);
  return bits.join(" ");
};
const splitSteps = (t) => {
  const K = "\u0001";
  return String(t || "")
    .replace(/\b(e\.g|i\.e|etc|vs|approx)\./gi, "$1" + K)
    .split("|")
    .flatMap((p) => p.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(new RegExp(K, "g"), ".").trim())
    .filter(Boolean);
};
function tutor(kind) {
  const c = current(),
    i = c ? c.topicIndex : ctx.topicIndex;
  if (i === null)
    return say("Open a lesson or question first, or tell me which topic. What are you stuck on?");
  const answered = focus || ctx.done,
    aw = aware(i);
  if (kind === "Nudge")
    return sayMd(
      `${getCourse().HINT[i]} ${getCourse().KEY[i] || ""} ${aw} What is the first thing you would write down?`
        .replace(/\s+/g, " ")
        .trim(),
    );
  if (kind === "Why the trap?")
    return sayMd(
      `Common trap: ${getCourse().TRAP[i]} To check: ${getCourse().CHECK[i]} ${aw} Did your method do that?`
        .replace(/\s+/g, " ")
        .trim(),
    );
  if (kind === "Check notes") {
    const s = scratch().trim(),
      e = topErr(i);
    if (!s)
      return sayMd(
        `${padHasDrawing() ? "I cannot read handwriting yet, but your scratchpad has your working sketch." : "Your scratchpad is empty. Sketch your working there, then try again."} ${e ? `Watch for your usual "${e}" slip. ` : ""}${getCourse().CHECK[i]}`,
      );
    let msg = `You have ${s.split(/\n/).filter((x) => x.trim()).length} line(s) in your scratchpad. ${e ? `Your most tagged error in this topic is "${e}". ` : ""}${getCourse().CHECK[i]}`;
    if (/log/i.test(s) && /log\s*\(?\s*[−-]/.test(s))
      msg += " A log input cannot be negative or zero.";
    if (/\/\s*0/.test(s)) msg += " Check for division by zero.";
    return sayMd(msg);
  }
  if (kind === "Next step") {
    const lines =
      c && answered
        ? splitSteps(c.working)
        : !c && ctx.view === "tL"
          ? splitSteps(
              (ctx.lessonLines || getCourse().STEPS[i].map((s) => s[0] + ". Why: " + s[1])).join(
                "|",
              ),
            )
          : splitSteps(getCourse().M[i][2].join("|"));
    const head = c && !answered ? "A rule to try: " : "";
    return sayMd(
      ctx.step < lines.length
        ? head + lines[ctx.step++]
        : "That is all I have offline. Try finishing it, then tell me your answer.",
    );
  }
  if (kind === "Similar drill") {
    const f = (c && c.f) || getCourse().M[i][5][0][0],
      q = f(),
      ans = String(q[1]),
      opt = [ans],
      used = new Set([norm(ans)]);
    q[2].map(String).forEach((d) => {
      const k = norm(d);
      if (opt.length < 4 && !used.has(k)) {
        used.add(k);
        opt.push(d);
      }
    });
    for (let k = 1; opt.length < 4 && k < 20; k++) {
      const v = String(Number(ans) + k);
      if (v === "NaN") break;
      if (!used.has(norm(v))) {
        used.add(norm(v));
        opt.push(v);
      }
    }
    mix(opt);
    const m = sayMd("Try this: " + q[0]);
    if (q[4]) q[4](m);
    const box = el("div", undefined, "opts", m),
      fb = el("p", "", "small", m),
      lines = splitSteps(q[3]),
      wb = el("div", "", 0, m);
    wb.hidden = true;
    lines.forEach((x) => el("p", x, "small", wb));
    let shown = false;
    const wbtn = btn(
      "Show working",
      () => {
        shown = !shown;
        wb.hidden = !shown;
        wbtn.textContent = shown ? "Hide working" : "Show working";
      },
      m,
    );
    opt.forEach((o) => {
      const b = btn(
        o,
        () => {
          [...box.children].forEach((x) => (x.disabled = true));
          const good = o === ans;
          if (good) b.classList.add("ok");
          else {
            b.classList.add("no");
            [...box.children].forEach((x) => {
              if (x.dataset.v === ans) x.classList.add("ok");
            });
          }
          fb.textContent = good ? "Correct." : `Not quite. The answer is ${ans}.`;
          if (!shown) {
            shown = true;
            wb.hidden = false;
            wbtn.textContent = "Hide working";
          }
        },
        box,
        "opt",
      );
      b.dataset.v = o;
    });
    log.scrollTop = log.scrollHeight;
    return;
  }
  if (kind === "why") return sayMd(getCourse().LAW[i] + " Can you say which step uses that?");
}
const offline = (t) =>
  tutor(
    /note|scratch/i.test(t)
      ? "Check notes"
      : /trap|wrong|mistake/i.test(t)
        ? "Why the trap?"
        : /step|next|how/i.test(t)
          ? "Next step"
          : /why/i.test(t)
            ? "why"
            : /similar|another|drill/i.test(t)
              ? "Similar drill"
              : "Nudge",
  );
function askMistake() {
  const w = ctx.lastWrong;
  if (!w) return say("No missed question yet. Answer a question wrong, then press this.");
  focus = w;
  ctx.step = 0;
  banner.textContent = "";
  elText("p", `Missed question: ${w.question} You chose ${w.picked}.`, "trap", banner);
  return tutor("Nudge");
}
async function send(t) {
  say(t, 1);
  if (!isOn()) return offline(t);
  const c = current(),
    i = c ? c.topicIndex : ctx.topicIndex;
  const sys =
    'You are a concise Socratic maths tutor for NSW Year 11 Advanced and Extension 1 (2024 syllabus). Reply in short, plain sentences with NSW syllabus method names. Give one small step or one guiding question at a time. Do not give the final answer to a question the student has not answered yet. If they have answered, you may confirm and explain. Use "-" lines for multi-step working. Context: ' +
    JSON.stringify({
      topic: getCourse().M[i !== null ? i : 0]?.[0],
      question: c?.question,
      studentAnswer: c?.picked === null ? null : String(c.picked),
      correctAnswer: c?.answer,
      working: c?.working,
      scratchpad: scratch().slice(0, 800),
      topError: i !== null ? topErr(i) : "",
      exam:
        ctx.view === "tE" && ctx.stem ? { stem: ctx.stem, part: ctx.part, marks: ctx.marks } : null,
    });
  chat.push({ role: "user", content: t });
  const wait = el("div", "", "bot", log);
  el("span", "Thinking…", 0, wait);
  btn(
    "Cancel",
    () => {
      userAbort = true;
      ctl && ctl.abort();
    },
    wait,
  );
  log.scrollTop = log.scrollHeight;
  ctl = new AbortController();
  userAbort = false;
  let timedOut = false;
  apiTimer = setTimeout(() => {
    timedOut = true;
    ctl && ctl.abort();
  }, 30000);
  try {
    const r = await fetch(api.url.replace(/\/+$/, "") + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + api.key,
      },
      body: JSON.stringify({
        model: api.model,
        messages: [{ role: "system", content: sys }, ...chat.slice(-10)],
      }),
      signal: ctl.signal,
    });
    if (!r.ok) {
      let d = "";
      try {
        d = (await r.text()).replace(/\s+/g, " ").slice(0, 160);
      } catch {
        // The error body could not be read as text. Use the status only.
      }
      throw new Error(
        `HTTP ${r.status}${r.statusText ? " " + r.statusText : ""}${d ? " — " + d : ""}`,
      );
    }
    const j = await r.json(),
      a = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!a) throw new Error("reply had no message text");
    chat.push({ role: "assistant", content: a });
    wait.remove();
    sayMd(a);
  } catch (e) {
    wait.remove();
    chat.pop();
    if (userAbort) {
      say("Cancelled. No reply was added.");
      return;
    }
    if (timedOut) {
      say("The API took too long (30 seconds), so here is offline help.");
      return offline(t);
    }
    say("API error: " + ((e && e.message) || "network request failed") + ". Here is offline help.");
    offline(t);
  } finally {
    clearTimeout(apiTimer);
    ctl = null;
    userAbort = false;
  }
}
function openTutor() {
  dr.hidden = false;
  banner.textContent = "";
  mis.disabled = !ctx.lastWrong;
  const w = ctx.lastWrong;
  if (w && ctx.done && ctx.question === w.question) {
    focus = w;
    ctx.step = 0;
    elText(
      "p",
      `Want help with the one you just missed? ${w.question} You chose ${w.picked}.`,
      "trap",
      banner,
    );
  }
  if (!log.children.length)
    say(
      (isOn() ? "Connected tutor ready. " : "Offline tutor. ") +
        "Pick a button or type a question.",
    );
  inp2.focus();
}
const shut = () => {
  dr.hidden = true;
  fab.focus();
};
btn("Close", shut, hd);
btn(
  "Clear chat",
  () => {
    if (ctl) {
      userAbort = true;
      ctl.abort();
    }
    chat = [];
    log.textContent = "";
    banner.textContent = "";
    focus = null;
    say("Chat cleared. Pick a button or type a question.");
  },
  hd,
);
["Nudge", "Next step", "Why the trap?", "Similar drill", "Check notes"].forEach((n) =>
  btn(
    n,
    () => {
      say(n, 1);
      tutor(n);
    },
    chips,
  ),
);
const mis = btn(
  "Ask about this mistake",
  () => {
    say("Ask about this mistake", 1);
    askMistake();
  },
  chips,
);
mis.disabled = !ctx.lastWrong;
const inp2 = el("input", undefined, 0, ask2);
inp2.placeholder = "Type a question";
inp2.setAttribute("aria-label", "Message the tutor");
const go2 = () => {
  const t = inp2.value.trim();
  if (t) {
    inp2.value = "";
    send(t);
  }
};
btn("Send", go2, ask2);
inp2.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    go2();
  }
};
el(
  "p",
  "Optional API settings. Works with OpenAI-compatible APIs. Blank means offline. A saved key can be read by anyone using this browser.",
  "small",
  dr,
);
const set = el("details", "", 0, dr);
el("summary", "API settings", 0, set);
const f = {};
[
  ["url", "Base URL", "url"],
  ["model", "Model", "text"],
  ["key", "API key", "password"],
].forEach(([k, l, t]) => {
  const x = (f[k] = el("input", undefined, 0, set));
  x.type = t;
  x.placeholder = l;
  x.setAttribute("aria-label", l);
  x.value = api[k] || "";
  x.oninput = () => {
    api[k] = x.value.trim();
    syncBadge();
  };
});
const sr = el("div", "", "row", set);
btn(
  "Save on this device",
  () => {
    try {
      localStorage.setItem(STORAGE_KEYS.api, JSON.stringify(api));
    } catch {
      // Storage is blocked. The settings still work for this session.
    }
    syncBadge();
  },
  sr,
);
btn(
  "Forget key",
  () => {
    api = { url: "", model: "", key: "" };
    chat = [];
    Object.values(f).forEach((x) => (x.value = ""));
    try {
      localStorage.removeItem(STORAGE_KEYS.api);
    } catch {
      // Storage is blocked. There is nothing to remove.
    }
    syncBadge();
  },
  sr,
);
fab.onclick = () => (dr.hidden ? openTutor() : shut());
dr.onkeydown = (e) => {
  if (e.key === "Escape") shut();
};
function hub(i) {
  head("tL");
  ctx.topicIndex = i;
  const topic = getCourse().M[i],
    L = getCourse().LESSONS[i],
    saved = activeYear().ls || (activeYear().ls = {});
  let j = Math.max(
    0,
    L.findIndex((_, k) => !saved[i + "." + k]),
  );
  const wrap = el("div", undefined, "hub"),
    top = el("section", undefined, "sheet hubhead", wrap),
    topRow = el("div", undefined, "hubtop", top),
    titleRow = el("div", undefined, "hubtitle", top),
    meta = el("small", "", "hubmeta", top),
    track = el("div", undefined, "hubtrack", top),
    fill = el("span", "", 0, track),
    rail = el("div", undefined, "lessonrail", wrap);
  rail.setAttribute("role", "group");
  rail.setAttribute("aria-label", "Sub-lessons");
  btn("← All topics", learn, topRow, "chip hubback");
  btn(
    "Practise this topic",
    () => startPractice({ topic: i, pool: null }),
    topRow,
    "primary hubpractice",
  );
  el("h2", topic[0], 0, titleRow);
  el("span", topic[1], "pill p" + topic[1][0] + (topic[1].length > 1 ? "2" : ""), titleRow);
  const w = el("div", undefined, "split", wrap),
    c = el("article", undefined, "sheet lessoncard", w),
    vizp = el("aside", undefined, "sheet viz", w);
  if (getCourse().VIZ[i]) {
    el("h2", "Explore it", 0, vizp);
    getCourse().VIZ[i](vizp);
  }
  const chips = L.map((x, k) => {
    const b = btn(
      "",
      () => {
        j = k;
        draw();
      },
      rail,
      "lessonstep",
    );
    b.setAttribute("aria-pressed", k === j);
    return b;
  });
  const sync = () => {
    const doneN = L.filter((_, k) => saved[i + "." + k]).length;
    meta.textContent = `${L.length} sub-lessons · ${doneN} of ${L.length} complete`;
    fill.style.width = `${L.length ? (100 * doneN) / L.length : 0}%`;
    track.setAttribute("aria-label", `${doneN} of ${L.length} sub-lessons complete`);
    chips.forEach((b, k) => {
      const done = !!saved[i + "." + k];
      b.textContent = `${done ? "✓" : k + 1}  ${L[k][0]}`;
      b.className = "lessonstep" + (k === j ? " on" : "") + (done ? " done" : "");
      b.setAttribute("aria-pressed", k === j);
    });
  };
  const draw = () => {
    c.textContent = "";
    if (!getCourse().VIZ[i]) {
      vizp.textContent = "";
      drawComp(vizp, i, j);
    }
    const s = L[j];
    ctx.lessonLines = s[4].flatMap((ex) =>
      ex[1].split("|").map((st) => {
        const [a, why] = st.split("~");
        return a + ". Why: " + why;
      }),
    );
    ctx.step = 0;
    const lh = el("div", undefined, "lessonhead", c);
    el("span", `Sub-lesson ${j + 1} of ${L.length}`, "kicker", lh);
    if (saved[i + "." + j]) el("span", "Completed ✓", "donechip", lh);
    el("h2", s[0], 0, c);
    el("p", s[1], "idea", c);
    const rule = el("div", undefined, "callout rulebox", c);
    el("span", "Rule to remember", "calloutlabel", rule);
    el("p", s[2], 0, rule);
    const trap = el("div", undefined, "callout trapbox", c);
    el("span", "Watch out", "calloutlabel", trap);
    el("p", s[3], 0, trap);
    el("h3", "Worked examples", "sechead", c);
    const exwrap = el("div", undefined, "examples", c);
    s[4].forEach((ex, n) => {
      const card = el("div", undefined, "excard", exwrap);
      el("span", `Example ${n + 1}${n ? " · harder" : ""}`, "exlabel", card);
      el("p", ex[0], "q", card);
      const ol = el("ol", undefined, "steps", card),
        st = ex[1].split("|");
      let k = 0;
      const b = btn(
        "Show a step",
        () => {
          const [a, why] = st[k++].split("~"),
            li = el("li", undefined, 0, ol);
          el("b", a, 0, li);
          el("span", "Why: " + why, 0, li);
          if (k === st.length) b.remove();
        },
        card,
        "chip steptoggle",
      );
    });
    const check = el("div", undefined, "checkcard", c);
    el("span", "Check you got it", "calloutlabel", check);
    const [q, a, wr] = s[5];
    el("p", q, "q", check);
    const box = el("div", undefined, "opts", check),
      out = el("p", "", "small", check);
    mix([a, ...wr]).forEach((o) => {
      const b = btn(
        o,
        () => {
          if (o === a) {
            b.classList.add("ok");
            [...box.children].forEach((x) => (x.disabled = true));
            out.textContent = "Correct. Lesson marked complete.";
            saved[i + "." + j] = 1;
            save();
            sync();
            if (!lh.querySelector(".donechip")) el("span", "Completed ✓", "donechip", lh);
          } else {
            b.classList.add("no");
            b.disabled = true;
            out.textContent = "Not yet. Check the rule box and try again.";
          }
        },
        box,
        "opt",
      );
    });
    const r = el("div", undefined, "row lessonnav", c);
    btn(
      "← Previous",
      () => {
        j = Math.max(0, j - 1);
        draw();
      },
      r,
    ).disabled = !j;
    btn(
      "Next →",
      () => {
        j = Math.min(L.length - 1, j + 1);
        draw();
      },
      r,
    ).disabled = j === L.length - 1;
    btn("Practise this topic", () => startPractice({ topic: i, pool: null }), r, "primary");
  };
  sync();
  draw();
}
function drawComp(v, i, j) {
  const C = (getCourse().companion || {})[i];
  if (!C) return;
  const p = C[j] || C[0];
  el("h2", p[0], 0, v);
  const art = el("div", undefined, "vizart", v);
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 320 " + (p[5] || 190));
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", p[1]);
  s.innerHTML = p[2];
  art.append(s);
  if (p[3]) el("p", p[3], "small", v);
  const checks = el("div", undefined, "vizchecks", v);
  el("p", "Quick check", "vizh", checks);
  (p[4] || []).forEach(([q, a]) => {
    el("p", q, "q", checks);
    const d = el("details", undefined, 0, checks);
    el("summary", "Show answer", 0, d);
    el("p", a, 0, d);
  });
  btn("Try a quick drill", () => startPractice({ topic: i, pool: null, sprint: false }), v, "chip");
}
ambient(true);
let courseFilter = "All",
  fromHome = false;
function learn() {
  head("tL");
  ambient(true);
  if (fromHome) {
    sprint = false;
    fromHome = false;
  }
  const all = Object.values(activeYear().d),
    tried = all.reduce((n, d) => n + d[1], 0),
    right = all.reduce((n, d) => n + d[0], 0);
  const card = el("div", undefined, "sheet home");
  el(
    "h2",
    state.active === 12 ? "Year 12 · Advanced + Ext 1" : "Year 11 · Advanced + Ext 1",
    0,
    card,
  );
  el(
    "small",
    state.active === 12
      ? "Starter content. More Year 12 topics come in Step 2."
      : "Year 11 Advanced and Extension 1.",
    0,
    card,
  );
  const nums = el("div", undefined, "nums", card);
  [
    [tried ? Math.round((100 * right) / tried) + "%" : "–", "overall accuracy"],
    [tried, "questions tried"],
    [activeYear().streak, "current streak"],
  ].forEach((x) => {
    const d = el("div", undefined, 0, nums);
    elText("b", x[0], undefined, d);
    elText("small", x[1], undefined, d);
  });
  const acts = el("div", undefined, "row", card),
    acc = (k) => activeYear().d[k][0] / activeYear().d[k][1],
    weak = [...getCourse().M.keys()]
      .filter((k) => activeYear().d[k] && acc(k) < 1)
      .sort((a, b) => acc(a) - acc(b))[0];
  btn(
    "Fix my weakest",
    () => startPractice({ topic: weak, pool: null, sprint: false }),
    acts,
  ).disabled = weak === undefined;
  if ((activeYear().miss || []).length)
    btn(`Review mistakes (${activeYear().miss.length})`, progress, acts);
  btn(
    "5-min sprint",
    () => {
      fromHome = true;
      startPractice({ topic: -1, pool: null, sprint: true });
    },
    acts,
  );
  const due = Object.keys(activeYear().t || {})
      .map(Number)
      .filter(
        (j) =>
          activeYear().d[j] &&
          today() - activeYear().t[j] >= (activeYear().d[j][0] / activeYear().d[j][1] < 0.8 ? 2 : 7),
      )
      .sort((a, b) => activeYear().t[a] - activeYear().t[b])[0],
    next = due ?? activeYear().last;
  if (next !== undefined && getCourse().M[next])
    btn(
      `${due !== undefined ? "Due for review" : "Resume"}: ${getCourse().M[next][0]}`,
      () => startPractice({ topic: next, pool: null, sprint: false }),
      acts,
    );
  const am = btn(
      "",
      () => {
        ambOn = !ambOn;
        try {
          localStorage.setItem(STORAGE_KEYS.ambient, ambOn ? "on" : "off");
        } catch {
          // Storage is blocked. The setting applies to this page load only.
        }
        label();
        ambient(true);
      },
      acts,
    ),
    label = () => {
      am.textContent = "Ambient formulas: " + (ambOn ? "on" : "off");
      am.setAttribute("aria-pressed", ambOn);
    };
  label();
  const topicbar = el("div", undefined, "topicbar");
  el("h3", "Choose a topic", "sechead", topicbar);
  const pills = el("div", undefined, "row topicpills", topicbar);
  pills.setAttribute("aria-label", "Filter topics by course");
  ["All", "A", "X"].forEach((n) => {
    const b = btn(
      n,
      () => {
        courseFilter = n;
        learn();
      },
      pills,
      "chip" + (courseFilter === n ? " on" : ""),
    );
    b.setAttribute("aria-pressed", courseFilter === n);
  });
  const grid = el("div", undefined, "tiles");
  getCourse().M.forEach((t, i) => {
    if (courseFilter !== "All" && !t[1].includes(courseFilter)) return;
    const L = getCourse().LESSONS[i] || [],
      d = activeYear().d[i] || [0, 0],
      few = d[1] < 5,
      pc = few ? 0 : Math.round((100 * d[0]) / d[1]),
      done = !few && pc >= 80,
      wrong = d[1] - d[0],
      b = btn("", () => lesson(i), grid, "tile k" + state.active + "_" + i),
      tiletop = el("span", undefined, "tiletop", b);
    const ring = el("span", "", "ring" + (few ? " few" : done ? " done" : ""), tiletop);
    ring.style.setProperty("--p", pc);
    el("span", done ? "✓" : getCourse().ICON[i], "rsym", ring);
    el("span", t[1], "pill p" + t[1][0] + (t[1].length > 1 ? "2" : ""), tiletop);
    el("span", t[0], "tiletitle", b);
    if (wrong) el("span", wrong + (wrong === 1 ? " mistake" : " mistakes"), "miss", b);
    el(
      "small",
      !d[1]
        ? `${L.length} sub-lessons`
        : few
          ? `${d[1]} of 5 tries to rate`
          : `${done ? "Mastered · " : ""}${pc}% of ${d[1]} tries`,
      "tilemeta",
      b,
    );
  });
}
function lesson(i) {
  if (getCourse().LESSONS[i]) return hub(i);
  head("tL");
  ctx.topicIndex = i;
  const t = getCourse().M[i],
    w = el("div", undefined, "split"),
    c = el("div", undefined, "sheet", w);
  el("h2", t[0], 0, c);
  el("p", getCourse().PLAIN[i], "plain", c);
  if (getCourse().KEY[i]) el("p", "Notation: " + getCourse().KEY[i], 0, c);
  const u = el("ul", undefined, 0, c);
  t[2].forEach((x) => el("li", x, 0, u));
  el("p", "Worked example: " + t[3], "q", c);
  const steps = el("ol", undefined, "steps", c);
  let n = 0;
  const b = btn(
    "Show first step",
    () => {
      const li = el("li", undefined, 0, steps),
        st = getCourse().STEPS[i][n++];
      el("b", st[0], 0, li);
      el("span", "Why: " + st[1], 0, li);
      b.textContent = "Show next step";
      if (n === getCourse().STEPS[i].length) {
        b.remove();
        quick.disabled = false;
        quick.textContent = "Quick check";
      }
    },
    c,
  );
  el("p", "Why this works: " + getCourse().LAW[i], 0, c);
  const vizp = el("div", undefined, "sheet viz", w);
  if (getCourse().VIZ[i]) {
    el("h2", "Explore it", 0, vizp);
    getCourse().VIZ[i](vizp);
  } else drawComp(vizp, i, 0);
  const more = el("details", undefined, 0, c);
  el("summary", "Why it matters, common trap and checking tip", 0, more);
  el("p", "Why it matters: " + getCourse().WHY[i], 0, more);
  el("p", "Common trap: " + getCourse().TRAP[i], 0, more);
  el("p", "Check your answer: " + getCourse().CHECK[i], 0, more);
  const box = el("div", undefined, 0, c),
    quick = btn(
      "Quick check (show all steps first)",
      () => {
        quick.disabled = true;
        const q = getCourse().M[i][5][0][0](),
          a = String(q[1]);
        el("p", q[0], "q", box);
        const w = el("div", undefined, "opts", box);
        mix([...new Set([a, ...q[2].map(String)])]).forEach((o) => {
          const b = btn(
            o,
            () => {
              const good = o === a;
              [...w.children].forEach((x) => {
                x.disabled = true;
                if (x.dataset.v === a) x.classList.add("ok");
              });
              if (!good) b.classList.add("no");
              el("p", (good ? "Correct. " : "Not quite. ") + q[3], 0, box);
            },
            w,
            "opt",
          );
          b.dataset.v = o;
        });
      },
      c,
    );
  quick.disabled = true;
  const r = el("div", undefined, "row", c);
  btn("Practise this topic", () => startPractice({ topic: i, pool: null }), r);
  btn("All topics", learn, r);
}
function logMiss(i, lv, q, a, o, w) {
  activeYear().miss = activeYear().miss || [];
  const k = activeYear().miss.findIndex((m) => m.i === i && m.q === q && m.a === a),
    m = k >= 0 ? activeYear().miss.splice(k, 1)[0] : null;
  if (m) {
    m.o = o;
    m.w = w;
    m.c = (m.c || 1) + 1;
    m.d = today();
    activeYear().miss.unshift(m);
  } else activeYear().miss.unshift({ i, lv, q, a, o, w, c: 1, d: today() });
  if (activeYear().miss.length > 30) activeYear().miss.length = 30;
}
// Single entry point for starting a practice session from a view or button.
function startPractice(opts = {}) {
  if ("topic" in opts) topic = opts.topic;
  if ("pool" in opts) pool = opts.pool;
  if ("level" in opts) level = opts.level;
  if ("sprint" in opts) sprint = opts.sprint;
  practise();
}
function practise() {
  head("tP");
  ses = { n: 0, right: 0, len: 10, queue: [], missed: [], due: [] };
  if (!getCourse().GR.length || (topic >= 0 && !getCourse().GR.some((g) => g[0] === topic)))
    gOnly = false;
  const strip = el("div", undefined, "strip"),
    r = el("div", undefined, "row", strip);
  const sel = el("select", undefined, 0, r);
  sel.setAttribute("aria-label", "Topic");
  ["Mixed topics", ...getCourse().M.map((t) => t[0])].forEach((n, i) => {
    elText("option", n, 0, sel).value = i - 1;
  });
  sel.value = topic;
  sel.onchange = () => {
    startPractice({ pool: null, topic: +sel.value });
  };
  const r2 = el("div", undefined, "seg", strip);
  ["Easy", "Medium", "Hard"].forEach((n, i) => {
    const b = btn(n, () => startPractice({ level: i }), r2, i === level ? "on" : "");
    b.setAttribute("aria-pressed", i === level);
  });
  const timerBtn = btn(
    sprint ? "Timer: 5 min sprint" : "Timer: off",
    () => startPractice({ sprint: !sprint }),
    r,
  );
  timerBtn.setAttribute("aria-pressed", sprint);
  const noG = topic >= 0 ? !getCourse().GR.some((g) => g[0] === topic) : !getCourse().GR.length,
    gb = btn(
      gOnly
        ? "Graph questions only: on"
        : noG
          ? topic >= 0
            ? "Graph questions only: none in this topic"
            : "Graph questions only: none yet"
          : "Graph questions only: off",
      () => {
        gOnly = !gOnly;
        practise();
      },
      r,
    );
  gb.disabled = noG;
  gb.setAttribute("aria-pressed", gOnly);
  const typeBtn = btn(
    typed ? "Typing answers" : "Multiple choice",
    () => {
      typed = !typed;
      practise();
    },
    r,
  );
  typeBtn.setAttribute("aria-pressed", typed);
  el("small", typed ? "Keys: N next · ? shortcuts" : "Keys: 1–4 pick · N next · ? shortcuts", 0, r);
  if (sprint) {
    ses.len = Infinity;
    const end = Date.now() + 3e5,
      t = el("p", "Time left 5:00", "time", strip),
      tick = () => {
        const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        t.textContent = `Time left ${(s / 60) | 0}:${String(s % 60).padStart(2, "0")}`;
        if (!s) {
          $("view").querySelector(".sheet")?.remove();
          summary();
        }
      };
    timer = setInterval(tick, 500);
  }
  ask();
}
function ask() {
  let i,
    q,
    f,
    lv = level,
    tries = 0;
  const k = ses.due.findIndex((d) => d.at <= ses.n);
  if (ses.queue.length) [i, lv, q, f] = ses.queue.shift();
  else {
    if (k >= 0) ({ i, f, lv } = ses.due.splice(k, 1)[0]);
    else {
      const draw = (list) => {
        if (!ses.deck?.length) ses.deck = mix([...list]);
        return ses.deck.pop();
      };
      i = topic < 0 && !gOnly ? draw(pool || getCourse().M.keys()) : topic;
      f = gOnly ? null : pick(getCourse().M[i][5][lv]);
      if (gOnly) {
        let l = getCourse().GR.filter((g) => (topic < 0 || g[0] === topic) && g[1] === lv);
        if (!l.length) l = getCourse().GR.filter((g) => topic < 0 || g[0] === topic);
        if (!l.length) l = getCourse().GR;
        if (topic < 0) {
          const t = draw(new Set(l.map((g) => g[0])));
          l = l.filter((g) => g[0] === t);
        }
        [i, , f] = pick(l);
      }
    }
    const old = seen[i] || [];
    do {
      if (k < 0 && tries && !gOnly) f = pick(getCourse().M[i][5][lv]);
      q = f();
      tries++;
    } while (
      tries < 40 &&
      (new Set([q[1], ...q[2]].map(String)).size < 4 ||
        old.includes(q[0] + q[1]) ||
        (tries < 20 && shape(q[0]) === prevShape))
    );
  }
  seen[i] = [...(seen[i] || []), q[0] + q[1]].slice(-6);
  prevShape = shape(q[0]);
  focus = null;
  Object.assign(ctx, {
    topicIndex: i,
    question: q[0],
    answer: String(q[1]),
    working: q[3],
    picked: null,
    f,
    done: false,
    step: 0,
  });
  const ans = String(q[1]),
    opts = [...new Set([ans, ...q[2].map(String)])];
  for (let k = 1; opts.length < 4; k++) {
    const v = String(Number(ans) + k);
    if (v === "NaN") break;
    if (!opts.includes(v)) opts.push(v);
  }
  mix(opts);
  const c = el("div", undefined, "sheet qcard");
  el(
    "p",
    `Question ${ses.n + 1}${Number.isFinite(ses.len) ? " of " + ses.len : ""}. ${getCourse().M[i][0]}, ${["easy", "medium", "hard"][lv]}, ${typed ? "typed" : "multiple choice"}`,
    "small",
    c,
  );
  el(
    "span",
    getCourse().M[i][1],
    "pill p" + getCourse().M[i][1][0] + (getCourse().M[i][1].length > 1 ? "2" : ""),
    c,
  );
  el("p", q[0], "q", c);
  if (q[4]) q[4](c);
  pad(c);
  const type = typed,
    num = !isNaN(val(ans)),
    box = el("div", undefined, type ? "dock" : "opts", c);
  let bs = [];
  const hb = btn(
    "Hint",
    () => {
      hb.disabled = true;
      el("p", "Hint: " + getCourse().HINT[i], 0, hb.parentNode);
    },
    el("div", undefined, "row", c),
  );
  hb.id = "hint";
  if (type) {
    const inp = el("input", undefined, 0, box);
    inp.setAttribute("aria-label", "Your answer");
    inp.placeholder = "Type your answer";
    const go = () => {
      if (inp.value.trim() && !inp.disabled) {
        inp.disabled = true;
        bs[0].disabled = true;
        const v = inp.value;
        const nv = val(v);
        if ((num && Number.isFinite(nv)) || norm(v) === norm(ans)) return answer(v);
        const sc = el("div", undefined, 0, c);
        el("p", "Answer: " + ans + ". Does yours mean the same thing?", "q", sc);
        const rr = el("div", undefined, "row", sc);
        [
          ["Yes, mine matches", ans],
          ["No, mine is wrong", v],
        ].forEach(([t, o]) =>
          btn(
            t,
            () => {
              sc.remove();
              answer(o);
            },
            rr,
          ),
        );
      }
    };
    bs = [btn("Check", go, box)];
    ["/", "√", "π", "²", "≤", "≥", "−"].forEach((y) =>
      btn(
        y,
        () => {
          if (!inp.disabled) {
            inp.value += y;
            inp.focus();
          }
        },
        box,
      ),
    );
    inp.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        go();
      }
    };
    if (!TOUCH) inp.focus();
  } else bs = opts.map((o) => btn(o, () => answer(o), box, "opt"));
  function answer(o) {
    hb.disabled = true;
    const good = type ? eq(o, ans) : o === ans,
      d = (activeYear().d[i] = activeYear().d[i] || [0, 0]);
    d[1]++;
    ctx.picked = o;
    ctx.done = true;
    ctx.step = 0;
    if (!good) {
      ctx.lastWrong = {
        topicIndex: i,
        question: q[0],
        picked: o,
        answer: ans,
        working: q[3],
        f,
      };
      mis.disabled = false;
      logMiss(i, lv, q[0], ans, String(o).slice(0, 160), q[3]);
    }
    activeYear().t = activeYear().t || {};
    activeYear().t[i] = today();
    activeYear().last = i;
    ses.n++;
    if (good) ses.right++;
    else {
      ses.missed.push([i, lv, q, f]);
      ses.due.push({ at: ses.n + 2, i, f, lv });
    }
    recent.push(good);
    if (recent.length > 10) recent.shift();
    if (good) {
      d[0]++;
      activeYear().streak++;
      activeYear().best = Math.max(activeYear().best, activeYear().streak);
    } else activeYear().streak = 0;
    save();
    if (type) {
      const f = el("p", (good ? "✓ Correct: " : "✗ The answer is ") + ans, good ? "ok" : "no", c);
      if (good) burst(f);
    } else
      bs.forEach((b, k) => {
        b.disabled = true;
        if (opts[k] === ans) {
          b.classList.add("ok");
          b.innerHTML = fmt("✓ " + ans);
          if (good) burst(b);
        } else if (opts[k] === o) {
          b.classList.add("no");
          b.innerHTML = fmt("✗ " + o);
        }
      });
    stats();
    const W = q[3].split("|");
    el("mark", W[0], 0, el("p", undefined, 0, c));
    if (W.length > 1) {
      const fw = btn(
          "Show full working",
          () => {
            fw.remove();
            W.slice(1).forEach((x) => el("li", x, 0, ol));
          },
          el("div", undefined, "row", c),
        ),
        ol = el("ol", undefined, "steps", c);
    }
    const r = el("div", undefined, "row", c);
    if (!good) {
      el("p", "What went wrong?", 0, c);
      const tags = el("div", undefined, "row tags", c);
      ERROR_TAGS.forEach((n) =>
        btn(
          n,
          () => {
            activeYear().err = activeYear().err || {};
            activeYear().err[n] = (activeYear().err[n] || 0) + 1;
            activeYear().at = activeYear().at || {};
            activeYear().at[n] = [...new Set([...(activeYear().at[n] || []), i])];
            save();
            tags.textContent = "Logged: " + n;
          },
          tags,
        ),
      );
    }
    const next = btn(
      ses.n < ses.len ? "Next question" : "See summary",
      () => {
        c.remove();
        ses.n < ses.len ? ask() : summary();
      },
      r,
    );
    next.id = "next";
    if (!TOUCH) next.focus();
    if (!good) btn("Revise this lesson", () => lesson(i), r);
  }
}
function summary() {
  clearInterval(timer);
  const c = el("div", undefined, "sheet qcard"),
    miss = ses.missed;
  el("h2", `You got ${ses.right} of ${Number.isFinite(ses.len) ? ses.len : ses.n}`, 0, c);
  miss.forEach((x) => {
    el("p", x[2][0], "q", c);
    if (x[2][4]) x[2][4](c);
    el("p", "Answer: " + x[2][1] + ". " + x[2][3].replace(/\|/g, " "), 0, c);
  });
  const r = el("div", undefined, "row", c);
  if (miss.length)
    btn(
      "Retry those",
      () => {
        ses = {
          n: 0,
          right: 0,
          len: miss.length,
          queue: miss.slice(),
          missed: [],
          due: [],
        };
        c.remove();
        ask();
      },
      r,
    );
  btn("New session", () => startPractice({ pool: null }), r);
  btn("Back to Learn", learn, r);
}
function burst(a) {
  const p = a.getBoundingClientRect();
  for (let k = 0; k < 18; k++) {
    const e = el("i", undefined, "bit", document.body);
    e.style.cssText = `left:${p.left + p.width / 2}px;top:${p.top}px;background:${["#ffcf1f", "#2f55d4", "#e5606a"][k % 3]};--x:${R(-160, 160)}px;--y:${R(-150, 60)}px`;
    setTimeout(() => e.remove(), 900);
  }
}
function progress() {
  head("tS");
  const all = Object.values(activeYear().d),
    tried = all.reduce((n, d) => n + d[1], 0),
    right = all.reduce((n, d) => n + d[0], 0);
  const lt = Object.values(getCourse().LESSONS).reduce((n, l) => n + l.length, 0),
    ld = (i) =>
      getCourse().LESSONS[i].filter((_, j) => (activeYear().ls || {})[i + "." + j]).length;
  const k = el("div", undefined, "kpis");
  [
    [tried ? Math.round((100 * right) / tried) + "%" : "–", "accuracy"],
    [tried, "attempted"],
    [tried - right, "mistakes"],
    [activeYear().best, "best streak"],
    [`${getCourse().M.reduce((n, _, i) => n + ld(i), 0)}/${lt}`, "lessons done"],
  ].forEach((x) => {
    const d = el("div", undefined, "sheet", k);
    elText("b", x[0], undefined, d);
    elText("small", x[1], undefined, d);
  });
  const c = el("div", undefined, "sheet");
  el("h2", "Topic mastery", 0, c);
  const acc = (j) => activeYear().d[j][0] / activeYear().d[j][1],
    fresh = [...getCourse().M.keys()].filter((j) => !activeYear().d[j]),
    weak = [...getCourse().M.keys()]
      .filter((j) => activeYear().d[j] && acc(j) < 1)
      .sort((a, b) => acc(a) - acc(b)),
    row = el("div", undefined, "row", c);
  const go = (label, j) => {
    btn(label, () => startPractice({ topic: j, pool: null }), row).disabled = j === undefined;
  };
  go("Try something new", fresh[0]);
  go("Fix my weakest", weak[0]);
  getCourse().M.forEach((t, i) => {
    const d = activeYear().d[i] || [0, 0],
      r = el("div", undefined, "mrow", c);
    elText("span", t[0], undefined, r);
    elText(
      "small",
      d[1]
        ? `${d[0]} of ${d[1]}, ${Math.round(100 * acc(i))}%, ${d[1] - d[0]} wrong`
        : "not started",
      undefined,
      r,
    ).append(`, ${ld(i)}/${getCourse().LESSONS[i].length} lessons done`);
    const p = el("progress", undefined, 0, r);
    p.max = Math.max(d[1], 5);
    p.value = d[0];
  });
  const mk = el("div", undefined, "sheet");
  el("h2", "Mistake breakdown", 0, mk);
  const errs = Object.entries(activeYear().err || {}),
    top = Math.max(1, ...errs.map((e) => e[1]));
  if (!errs.length) el("p", "Nothing tagged yet.", 0, mk);
  const dt = el("select", undefined, 0, mk);
  dt.setAttribute("aria-label", "Topic for mistake drills");
  ["All topics", ...getCourse().M.map((t) => t[0])].forEach(
    (n, i) => (elText("option", n, 0, dt).value = i - 1),
  );
  dt.hidden = !errs.length;
  errs.forEach(([n, v]) => {
    const r = el("div", undefined, "mrow", mk);
    elText("span", n, undefined, r);
    elText("small", v, undefined, r);
    const p = el("progress", undefined, 0, r);
    p.max = top;
    p.value = v;
    if (activeYear().at && activeYear().at[n]) {
      const db = btn(
        `Drill ${n.toLowerCase()} topics`,
        () => {
          const t = activeYear().at[n].filter((j) => dt.value < 0 || j === +dt.value);
          if (t.length) {
            startPractice({ pool: t, topic: -1 });
          } else db.textContent = `No ${n.toLowerCase()} mistakes in that topic`;
        },
        r,
      );
    }
  });
  const ml = el("div", undefined, "sheet");
  el("h2", "Mistake log", 0, ml);
  const misses = activeYear().miss || [];
  if (!misses.length)
    el(
      "p",
      "Questions you miss in practice are saved here for review. Tag what went wrong on a question to see patterns in the breakdown above.",
      0,
      ml,
    );
  misses.forEach((m) => {
    const d = el("div", undefined, "misscard", ml),
      r = el("div", undefined, "mrow", d),
      ago = Math.max(0, today() - (m.d || today()));
    el(
      "span",
      `${getCourse().M[m.i] ? getCourse().M[m.i][0] : "Topic"} · ${["easy", "medium", "hard"][m.lv] || "medium"}${m.c > 1 ? ` · missed ${m.c} times` : ""}`,
      0,
      r,
    );
    el("small", ago ? `${ago} day${ago > 1 ? "s" : ""} ago` : "Today", 0, r);
    el("p", m.q, "q", d);
    el("p", `Your answer: ${m.o}. Correct answer: ${m.a}.`, "small", d);
    const de = el("details", undefined, 0, d);
    el("summary", "Show working", 0, de);
    String(m.w || "")
      .split("|")
      .forEach((x) => el("p", x, "small", de));
    const rr = el("div", undefined, "row", d);
    btn(
      "Try similar",
      () => startPractice({ topic: m.i, level: m.lv, pool: null, sprint: false }),
      rr,
    );
    btn(
      "Remove",
      () => {
        const cur = (activeYear().miss || []).indexOf(m);
        if (cur >= 0) activeYear().miss.splice(cur, 1);
        save();
        progress();
      },
      rr,
    );
  });
  if (misses.length) {
    let armed = 0;
    const cl = btn(
      "Clear mistake log",
      () => {
        if (!armed++) {
          cl.textContent = "Press again to clear";
          cl.classList.add("no");
          return;
        }
        activeYear().miss = [];
        save();
        progress();
      },
      el("div", undefined, "row", ml),
    );
    armed = 0;
  }
  const b = el("div", undefined, "sheet");
  el("h2", "Backup and restore", 0, b);
  const area = el("textarea", undefined, 0, b);
  area.rows = 3;
  area.placeholder = "Exported progress appears here. Paste it back to import.";
  area.setAttribute("aria-label", "Progress JSON");
  const io = el("div", undefined, "row", b),
    msg = el("p", "", "small", b);
  btn(
    "Export JSON",
    () => {
      area.value = JSON.stringify(state);
      area.select();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([area.value], { type: "application/json" }));
      a.download = "maths-progress.json";
      a.style.display = "none";
      document.body.append(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(a.href);
      }, 0);
      msg.textContent = "Exported.";
    },
    io,
  );
  btn(
    "Copy JSON",
    async () => {
      area.value = JSON.stringify(state);
      area.select();
      try {
        await navigator.clipboard.writeText(area.value);
        msg.textContent = "Copied.";
      } catch (e) {
        msg.textContent = "Select the text above and copy it.";
      }
    },
    io,
  );
  btn(
    "Import JSON",
    () => {
      try {
        const next = clean(JSON.parse(area.value)),
          old = state;
        state = next;
        useYear(state.active);
        if (!save()) {
          state = old;
          useYear(old.active);
          msg.textContent = "Could not save progress on this device. Nothing was changed.";
          return;
        }
        if (state.theme) document.documentElement.dataset.theme = state.theme;
        recent.length = 0;
        progress();
      } catch (e) {
        msg.textContent = "Import failed: that is not valid progress data. Nothing was changed.";
      }
    },
    io,
  );
  const file = el("input", undefined, 0, b);
  file.type = "file";
  file.accept = ".json";
  file.setAttribute("aria-label", "Load progress file");
  file.onchange = async () => {
    if (!file.files[0]) return;
    area.value = await file.files[0].text();
    msg.textContent = "File loaded. Press Import JSON.";
  };
  let armed = 0;
  const rs = btn(
    "Reset progress",
    () => {
      if (!armed++) {
        rs.textContent = "Press again to reset";
        rs.classList.add("no");
        return;
      }
      const old = state.years[state.active];
      state.years[state.active] = Object.assign(emptyYear(), {
        ex: old.ex || {},
        ls: old.ls || {},
      });
      useYear(state.active);
      recent.length = 0;
      save();
      progress();
    },
    el("div", undefined, "row", b),
  );
  armed = 0;
}
function exams() {
  head("tE");
  activeYear().ex = activeYear().ex || {};
  const pills = el("div", undefined, "row");
  pills.setAttribute("aria-label", "Choose exam topics");
  const chip = (t, on, f) =>
    btn(
      t,
      () => {
        f();
        exList = null;
        exams();
      },
      pills,
      "chip" + (on ? " on" : ""),
    ).setAttribute("aria-pressed", on);
  chip("All topics", !exSel.size, () => exSel.clear());
  Object.keys(getCourse().EXT).forEach((g) =>
    chip(g, exSel.has(g), () => (exSel.has(g) ? exSel.delete(g) : exSel.add(g))),
  );
  const opts = el("div", undefined, "row"),
    sel = el("select", undefined, 0, opts);
  sel.setAttribute("aria-label", "Number of questions");
  [0, 1, 3, 5].forEach(
    (n) =>
      (el(
        "option",
        n ? `${n} random question${n > 1 ? "s" : ""}` : "Every matching question",
        0,
        sel,
      ).value = n),
  );
  sel.value = exN;
  sel.onchange = () => {
    exN = +sel.value;
    exList = null;
    exams();
  };
  if (exN)
    btn(
      "New random set",
      () => {
        exList = null;
        exams();
      },
      opts,
    );
  if (!exList) {
    exList = [...getCourse().EX.keys()].filter(
      (i) => !exSel.size || exSel.has(getCourse().EX[i][0]),
    );
    if (exN) {
      for (let i = exList.length - 1; i > 0; i--) {
        const j = R(0, i);
        [exList[i], exList[j]] = [exList[j], exList[i]];
      }
      exList = exList.slice(0, exN);
    }
  }
  const tot = el("p", "", "score"),
    ids = exList.flatMap((i) => getCourse().EX[i][2].map((p, j) => [i + "-" + j, p[1]])),
    max = ids.reduce((n, p) => n + p[1], 0),
    show = () => {
      tot.textContent = `Your marks: ${ids.reduce((n, p) => n + (activeYear().ex[p[0]] || 0), 0)} of ${max}. ${ids.filter((p) => p[0] in activeYear().ex).length} of ${ids.length} parts marked`;
    };
  show();
  exList.forEach((i, n) => {
    const q = getCourse().EX[i],
      c = el("div", undefined, "sheet");
    el("small", `${q[0]}, question ${n + 1}`, 0, c);
    el("p", q[1], "q", c);
    pad(c, "exam" + i);
    q[2].forEach((p, j) => {
      const id = i + "-" + j,
        box = el("div", undefined, 0, c);
      el("p", `(${"abcde"[j]}) ${p[0]} [${p[1]} ${p[1] > 1 ? "marks" : "mark"}]`, 0, box);
      const b = btn(
        "Show solution",
        () => {
          b.remove();
          Object.assign(ctx, {
            topicIndex: getCourse().EXT[q[0]],
            question: q[1] + " " + p[0],
            stem: q[1],
            part: p[0],
            marks: p[1],
            working: p[2],
            answer: null,
            picked: null,
            done: true,
            step: 0,
            f: null,
          });
          const u = el("ol", undefined, "steps", box);
          p[2].split("|").forEach((x) => el("li", x, 0, u));
          if (p[3]) p[3](box);
          const s = el("select", undefined, 0, box);
          s.setAttribute("aria-label", "Marks you earned");
          elText("option", "Mark yourself", 0, s).value = "";
          for (let k = 0; k <= p[1]; k++) elText("option", `${k} of ${p[1]}`, 0, s).value = k;
          s.value = activeYear().ex[id] ?? "";
          s.onchange = () => {
            if (s.value === "") delete activeYear().ex[id];
            else activeYear().ex[id] = +s.value;
            save();
            show();
          };
        },
        box,
      );
    });
  });
}
function useYear(y) {
  state.active = y in courses ? +y : 11;
  pts = [];
  document.documentElement.dataset.year = state.active;
  document.querySelectorAll("#yr button").forEach((b) => {
    const on = +b.dataset.y === state.active;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
}
let switching = false;
function setYearNow(y) {
  useYear(y);
  pool = null;
  topic = -1;
  sprint = false;
  fromHome = false;
  exSel.clear();
  exList = null;
  recent.length = 0;
  gOnly = gOnly && !!getCourse().GR.length;
  Object.keys(seen).forEach((k) => delete seen[k]);
  learn();
}
// Read the first CSS time value (for example "0.28s" or "620ms") as milliseconds.
function parseTimeMs(value) {
  const first = String(value).split(",")[0].trim();
  const n = parseFloat(first) || 0;
  return first.endsWith("ms") ? n : n * 1000;
}
function goYear(y) {
  if (y === state.active || switching) return;
  if (still.matches) {
    setYearNow(y);
    return;
  }
  switching = true;
  const dir = y > state.active ? "l" : "r";
  const wipe = $("wipe");
  const v = $("view");
  wipe.className = "";
  wipe.dataset.label = y === 12 ? "Year 12" : "Year 11";
  v.classList.remove("sw-out-l", "sw-out-r", "sw-in-l", "sw-in-r");
  void wipe.offsetWidth;
  let swapped = false,
    finished = false,
    swapTimer = 0,
    finishTimer = 0;
  const swap = () => {
    if (swapped) return;
    swapped = true;
    clearTimeout(swapTimer);
    v.removeEventListener("animationend", onViewEnd);
    setYearNow(y);
    v.classList.remove("sw-out-l", "sw-out-r");
    void v.offsetWidth;
    v.classList.add(dir === "l" ? "sw-in-r" : "sw-in-l");
  };
  const onViewEnd = (e) => {
    if (e.target === v) swap();
  };
  const finish = (e) => {
    if (finished) return;
    if (e && e.target !== wipe) return;
    finished = true;
    clearTimeout(finishTimer);
    wipe.removeEventListener("animationend", finish);
    v.removeEventListener("animationend", onViewEnd);
    v.classList.remove("sw-in-r", "sw-in-l");
    wipe.className = "";
    switching = false;
  };
  v.addEventListener("animationend", onViewEnd);
  wipe.addEventListener("animationend", finish);
  wipe.classList.add("on", dir === "l" ? "wl" : "wr");
  v.classList.add(dir === "l" ? "sw-out-l" : "sw-out-r");
  // Fallback timers that use the CSS animation lengths, in case the animations do
  // not run (for example in a hidden tab). animationend is the normal path.
  const viewMs = parseTimeMs(getComputedStyle(v).animationDuration);
  const wipeMs = parseTimeMs(getComputedStyle(wipe).animationDuration);
  swapTimer = setTimeout(swap, viewMs + 50);
  finishTimer = setTimeout(finish, wipeMs + 150);
}
document.querySelectorAll("#yr button").forEach((b) => {
  b.onclick = () => goYear(+b.dataset.y);
});
$("tE").onclick = exams;
$("tL").onclick = learn;
$("tP").onclick = () => startPractice({ pool: null });
$("tS").onclick = progress;
$("tF").onclick = sheet;
$("theme").onclick = () => {
  const r = document.documentElement;
  const dark = r.dataset.theme
    ? r.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme = state.theme = dark ? "light" : "dark";
  save();
};
const kbox = $("keysbox"),
  kbtn = $("keys");
const keyFocusables = () =>
  [
    ...kbox.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((n) => !n.disabled && !n.hidden);
const setBackgroundInert = (on) => {
  [$("top"), document.querySelector("main"), $("fab"), $("tutor"), $("wipe")].forEach((n) => {
    if (n) n.inert = on;
  });
};
const openKeys = () => {
  kbox.hidden = false;
  setBackgroundInert(true);
  $("keysclose").focus();
};
const closeKeys = () => {
  if (kbox.hidden) return;
  kbox.hidden = true;
  setBackgroundInert(false);
  kbtn.focus();
};
kbtn.onclick = openKeys;
$("keysclose").onclick = closeKeys;
kbox.onclick = (e) => {
  if (e.target === kbox) closeKeys();
};
// Keep keyboard focus inside the shortcuts dialog while it is open.
kbox.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeKeys();
    return;
  }
  if (e.key !== "Tab") return;
  const items = keyFocusables();
  if (!items.length) {
    e.preventDefault();
    return;
  }
  const first = items[0],
    lastItem = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    lastItem.focus();
  } else if (!e.shiftKey && document.activeElement === lastItem) {
    e.preventDefault();
    first.focus();
  }
});
document.onkeydown = (e) => {
  if (
    /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) ||
    e.target.closest?.("#tutor") ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  if (!kbox.hidden) {
    if (e.key === "Escape") closeKeys();
    return;
  }
  if (!dr.hidden) return;
  if (e.key === "?") {
    e.preventDefault();
    openKeys();
    return;
  }
  if (e.shiftKey) return;
  if (ctx.view === "tP" && (e.key === "n" || e.key === "N")) {
    const x = $("next");
    if (x) x.click();
    return;
  }
  if (!/^[1-4]$/.test(e.key)) return;
  if (ctx.view === "tP") {
    const card = $("view").querySelector(".sheet.qcard");
    const b = card ? card.querySelectorAll(".opt")[Number(e.key) - 1] : null;
    if (b && !b.disabled) b.click();
  }
};
if (state.theme) document.documentElement.dataset.theme = state.theme;
useYear(state.active || 11);
learn();
