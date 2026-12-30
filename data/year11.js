// Year 11 Maths Advanced + Extension 1 content: topics, generators, lessons, exam questions and visuals.
import { R, pick, s, m, mix, fr, pf, C, T, wrongsFrom } from "../lib/shared.js";
import { fmt } from "../lib/format.js";
import { X, Y, path, dot, plot, graph, AX } from "../lib/graph.js";
import { el, btn, sl } from "../lib/ui.js";
import { addYear11Extras } from "./year11-topics.js";

// [name, course, ideas, worked question, worked steps, [easy, medium, hard]]
// each generator returns [question, answer, [wrong answers], working]
const M = [
  [
    "Algebra and inequalities",
    "A + X",
    [
      "|x| < k means −k < x < k.",
      "|x| > k means x < −k or x > k.",
      "x in a denominator: multiply both sides by the denominator squared, so the sign can’t flip.",
    ],
    "Solve 3/(x − 2) ≥ 1",
    ["x ≠ 2. Multiply by (x − 2)².", "(x − 2)(x − 5) ≤ 0", "So 2 < x ≤ 5"],
    [
      () => {
        const a = R(2, 7),
          x = R(-9, 9),
          b = R(1, 9);
        return [
          `Solve ${a}x + ${b} = ${m(a * x + b)}`,
          "x = " + m(x),
          wrongsFrom("x = " + m(x), [
            "x = " + m(x + 1),
            "x = " + m(x - 1),
            "x = " + m(-x),
            "x = " + m(x + 2),
            "x = " + m(x - 2),
          ]),
          `Subtract ${b}, then divide by ${a}.`,
        ];
      },
      () => {
        const h = R(1, 8),
          k = R(1, 8),
          a = m(h - k),
          b = h + k;
        return [
          `Solve |x − ${h}| < ${k}`,
          `${a} < x < ${b}`,
          [`x < ${a} or x > ${b}`, `${m(-h - k)} < x < ${m(k - h)}`, `${a} ≤ x ≤ ${b}`],
          `−${k} < x − ${h} < ${k}, then add ${h}.`,
        ];
      },
      () => {
        const a = R(1, 7),
          k = R(2, 8),
          b = a + k;
        return [
          `Solve ${k}/(x − ${a}) ≥ 1`,
          `${a} < x ≤ ${b}`,
          [`x ≤ ${b}`, `${a} ≤ x ≤ ${b}`, `x < ${a} or x ≥ ${b}`],
          `x ≠ ${a}. Multiply by (x − ${a})², which is positive.|${k}(x − ${a}) ≥ (x − ${a})²|(x − ${a})(x − ${b}) ≤ 0|So ${a} < x ≤ ${b}.`,
        ];
      },
    ],
  ],
  [
    "Functions and inverses",
    "A + X",
    [
      "A function gives one y for each x.",
      "f(g(x)) means do g first.",
      "Inverse: swap x and y, then solve for y. It exists only if f is one-to-one.",
    ],
    "Inverse of x² − 4x, x ≥ 2",
    ["y = (x − 2)² − 4", "x = 2 + √(y + 4)", "f⁻¹(x) = 2 + √(x + 4), x ≥ −4"],
    [
      () => {
        const a = R(2, 6),
          b = R(1, 9),
          n = R(2, 7);
        return [
          `f(x) = ${a}x + ${b}. Find f(${n}).`,
          a * n + b,
          wrongsFrom(a * n + b, [
            a + n + b,
            a * (n + b),
            a * n - b,
            a * n + b + 1,
            a * n + b - 1,
            a * n + 2 * b,
          ]),
          `Replace x with ${n}.`,
        ];
      },
      () => {
        const n = R(2, 6),
          c = R(2, 6);
        return [
          `f(x) = x², g(x) = x + ${c}. Find f(g(${n})).`,
          (n + c) ** 2,
          [n * n + c, n * n + c * c, 2 * (n + c)],
          `g(${n}) = ${n + c}, then square it.`,
        ];
      },
      () => {
        const a = R(1, 5),
          b = a + R(1, 4);
        return [
          `Find the inverse of f(x) = (x + ${a})/(x − ${b})`,
          `(${b}x + ${a})/(x − 1)`,
          [`(x − ${b})/(x + ${a})`, `(${b}x − ${a})/(x − 1)`, `(${a}x + ${b})/(x − 1)`],
          `Swap x and y: x = (y + ${a})/(y − ${b}).|x(y − ${b}) = y + ${a}|y(x − 1) = ${b}x + ${a}|Divide by (x − 1).`,
        ];
      },
    ],
  ],
  [
    "Graphs and parametrics",
    "A + X",
    [
      "y = k·f(a(x − b)) + c: horizontal factor 1/a, vertical factor k, shift right b, up c.",
      "Changes inside the brackets work backwards.",
      "Parametric: eliminate t to get the Cartesian equation.",
    ],
    "How does √x become 2√(3 − x) + 1?",
    [
      "Write as 2√(−(x − 3)) + 1",
      "Reflect in the y-axis, shift right 3",
      "Stretch vertically by 2, shift up 1",
    ],
    [
      () => {
        const h = R(1, 9),
          k = R(1, 9);
        return [
          `Move y = x² right ${h} and up ${k}.`,
          `y = (x − ${h})² + ${k}`,
          wrongsFrom(`y = (x − ${h})² + ${k}`, [
            `y = (x + ${h})² + ${k}`,
            `y = (x − ${h})² − ${k}`,
            `y = (x + ${k})² + ${h}`,
            `y = (x − ${h})² + ${k + 1}`,
            `y = (x + ${h})² − ${k}`,
          ]),
          "Right means subtract inside. Up means add outside.",
        ];
      },
      () => {
        const p = 2 * R(1, 5),
          q = R(1, 6),
          k = R(2, 4),
          c = R(1, 5);
        return [
          `(${p}, ${q}) is on y = f(x). Which point is on y = ${k}f(2x) + ${c}?`,
          `(${p / 2}, ${k * q + c})`,
          [`(${2 * p}, ${k * q + c})`, `(${p / 2}, ${q + c})`, `(${p / 2}, ${k * (q + c)})`],
          `Halve x. Multiply y by ${k}, then add ${c}.`,
        ];
      },
      () => {
        const a = R(1, 7),
          b = R(1, 9);
        return [
          `x = t + ${a}, y = t² + ${b}. Find the Cartesian equation.`,
          `y = (x − ${a})² + ${b}`,
          [`y = (x + ${a})² + ${b}`, `y = (x − ${a})² − ${b}`, `y = x² − ${a} + ${b}`],
          `t = x − ${a}, then substitute.`,
        ];
      },
    ],
  ],
  [
    "Polynomials",
    "X",
    [
      "Remainder on dividing by (x − a) is P(a).",
      "(x − a) is a factor exactly when P(a) = 0.",
      "Cubic roots: sum −b/a, pairs c/a, product −d/a.",
    ],
    "Factorise x³ − 4x² + x + 6",
    ["P(−1) = 0, so (x + 1) is a factor", "Divide: x² − 5x + 6", "(x + 1)(x − 2)(x − 3)"],
    [
      () => {
        const a = R(1, 6),
          b = R(1, 9),
          c = R(2, 4),
          v = c ** 3 + a * c + b;
        return [
          `Remainder when x³ + ${a}x + ${b} is divided by x − ${c}?`,
          v,
          [b - c ** 3 - a * c, c * c + a * c + b, v + c],
          `Work out P(${c}).`,
        ];
      },
      () => {
        const k = R(1, 7),
          c = R(2, 4),
          n = c ** 3 + k * c;
        return [
          `x − ${c} is a factor of x³ + kx − ${n}. Find k.`,
          k,
          [-k, k + c, k - 1],
          `P(${c}) = 0, so ${c ** 3} + ${c}k − ${n} = 0.`,
        ];
      },
      () => {
        const p = R(2, 8),
          q = R(2, 7),
          r = R(1, 9);
        return [
          `Roots of x³ + ${p}x² + ${q}x + ${r} = 0 are α, β, γ. Find α² + β² + γ².`,
          p * p - 2 * q,
          wrongsFrom(p * p - 2 * q, [
            p * p + 2 * q,
            p * p - q,
            q * q - 2 * p,
            p * p + q,
            p * p - 2 * p,
            p * p - 2 * q + 2,
          ]),
          `Σα = −${p} and Σαβ = ${q}.|α² + β² + γ² = (Σα)² − 2Σαβ|${p * p} − ${2 * q} = ${p * p - 2 * q}`,
        ];
      },
    ],
  ],
  [
    "Exponentials and logs",
    "A",
    [
      "logₐx = y means aʸ = x.",
      "log(mn) = log m + log n, and log(mᵖ) = p log m.",
      "Always reject answers that put a negative number inside a log.",
    ],
    "Solve 4ˣ − 5(2ˣ) + 4 = 0",
    ["Let u = 2ˣ", "u = 1 or 4", "x = 0 or 2"],
    [
      () => {
        const b = pick([2, 3, 5]),
          n = R(2, 5);
        return [
          `Evaluate log base ${b} of ${b ** n}`,
          n,
          wrongsFrom(n, [b ** n / b, n + 1, n - 1, n + 2, n - 2, b]),
          `${b} to the power ${n} is ${b ** n}.`,
        ];
      },
      () => {
        const a = R(0, 2),
          b = a + R(1, 2),
          p = 2 ** a,
          q = 2 ** b;
        return [
          `Solve 4ˣ − ${p + q}(2ˣ) + ${p * q} = 0`,
          `x = ${a} or ${b}`,
          [`x = ${p} or ${q}`, `x = ${m(-a)} or −${b}`, `x = ${a + b} only`],
          `Let u = 2ˣ, so u = ${p} or ${q}.`,
        ];
      },
      () => {
        const a = R(1, 3),
          b = R(0, a - 1),
          x = 3 ** a,
          d = x - 3 ** b,
          k = a + b;
        return [
          `Solve log₃x + log₃(x − ${d}) = ${k}`,
          `x = ${x}`,
          wrongsFrom(`x = ${x}`, [
            `x = ${x} or −${3 ** b}`,
            `x = ${3 ** b}`,
            `x = ${3 ** k}`,
            `x = ${x} or ${3 ** b}`,
            `x = ${3 ** (a + 1)}`,
            `x = ${3 ** k} or −${3 ** b}`,
          ]),
          `Combine: log₃(x(x − ${d})) = ${k}|x(x − ${d}) = ${3 ** k}|(x − ${x})(x + ${3 ** b}) = 0|Reject x = −${3 ** b}, as a log input must be positive.`,
        ];
      },
    ],
  ],
  [
    "Trigonometry and radians",
    "A + X",
    [
      "180° = π radians.",
      "Arc = rθ, sector area = ½r²θ.",
      "c² = a² + b² − 2ab cos C.",
      "3D: draw each triangle flat and link them by a shared side.",
    ],
    "30° elevation due south of a tower, 45° due east, 100 m apart. Height?",
    ["Distances to the base: h√3 and h", "3h² + h² = 100²", "h = 50 m"],
    [
      () => {
        const d = pick([30, 45, 60, 120, 135, 150, 210, 270, 300]);
        return [
          `Convert ${d}° to radians.`,
          pf(d, 180),
          [pf(d, 90), pf(d, 360), pf(180, d)],
          "Multiply by π/180.",
        ];
      },
      () => {
        const r = R(3, 12),
          n = pick([3, 4, 5, 6]);
        return [
          `Sector area with r = ${r}, θ = π/${n}?`,
          pf(r * r, 2 * n),
          [pf(r, n), pf(r * r, n), pf(r, 2 * n)],
          "Use ½r²θ.",
        ];
      },
      () => {
        const a = R(3, 9),
          b = a + R(1, 6),
          v = a * a + b * b;
        return [
          `Sides ${a} and ${b}, included angle 60°. Third side?`,
          `√${v - a * b}`,
          [`√${v + a * b}`, `√${v}`, `${b - a}`],
          "Cosine rule with cos 60° = ½.",
        ];
      },
    ],
  ],
  [
    "Trig identities and equations",
    "A + X",
    [
      "sin²θ + cos²θ = 1.",
      "sin 2A = 2 sin A cos A.",
      "a sin x + b cos x = R sin(x + α), R = √(a² + b²).",
    ],
    "Solve √3 sin x + cos x = 1, 0 to 2π",
    ["2 sin(x + π/6) = 1", "x + π/6 = π/6, 5π/6, 13π/6", "x = 0, 2π/3, 2π"],
    [
      () => {
        const [o, a, h] = pick(T);
        return [
          `θ is obtuse and sin θ = ${o}/${h}. Find cos θ.`,
          `−${a}/${h}`,
          [`${a}/${h}`, `−${o}/${a}`, `−${a}/${o}`],
          "Cosine is negative in quadrant 2.",
        ];
      },
      () => {
        const L = [
            ["cos x = ½", "π/3, 5π/3"],
            ["sin x = ½", "π/6, 5π/6"],
            ["cos x = −½", "2π/3, 4π/3"],
            ["tan x = 1", "π/4, 5π/4"],
            ["sin x = −½", "7π/6, 11π/6"],
            ["tan x = √3", "π/3, 4π/3"],
          ],
          p = pick(L);
        return [
          `Solve ${p[0]} for 0 ≤ x ≤ 2π.`,
          p[1],
          L.map((l) => l[1])
            .filter((v) => v !== p[1])
            .filter((v, i, x) => x.indexOf(v) === i)
            .slice(0, 3),
          "Find the related angle, then use ASTC.",
        ];
      },
      () => {
        const [a, b, c] = pick(T);
        return [
          `Maximum value of ${a} sin x + ${b} cos x?`,
          c,
          [a + b, b, c * c],
          `R = √(${a}² + ${b}²).`,
        ];
      },
    ],
  ],
  [
    "Differentiation",
    "A",
    [
      "d(xⁿ) = nxⁿ⁻¹.",
      "Product: u′v + uv′. Quotient: (u′v − uv′)/v².",
      "Chain: multiply the outer and inner derivatives.",
      "The normal’s gradient is −1/m.",
    ],
    "Differentiate x²√(2x + 1)",
    ["u′v = 2x√(2x + 1)", "uv′ = x²/√(2x + 1)", "(5x² + 2x)/√(2x + 1)"],
    [
      () => {
        const a = R(2, 7),
          n = R(3, 7);
        return [
          `Differentiate ${a}x^${n}`,
          `${a * n}x^${n - 1}`,
          wrongsFrom(`${a * n}x^${n - 1}`, [
            `${a}x^${n - 1}`,
            `${a * n}x^${n}`,
            `${n}x^${n - 1}`,
            `${a * n}x^${n - 2}`,
            `${a + n}x^${n - 1}`,
            `${a * n}x^${n + 1}`,
          ]),
          "Multiply by the power, then lower it by one.",
        ];
      },
      () => {
        const a = R(2, 6),
          b = R(1, 7),
          n = R(3, 6),
          u = `(${a}x + ${b})`;
        return [
          `Differentiate ${u}^${n}`,
          `${a * n}${u}^${n - 1}`,
          wrongsFrom(`${a * n}${u}^${n - 1}`, [
            `${n}${u}^${n - 1}`,
            `${a}${u}^${n - 1}`,
            `${a * n}${u}^${n}`,
            `${a * n}${u}^${n - 2}`,
            `${a + n}${u}^${n - 1}`,
            `${a}${u}^${n}`,
          ]),
          `Chain rule: the inside has derivative ${a}.`,
        ];
      },
      () => {
        const b = R(1, 6),
          p = R(1, 5),
          k = 2 * p + b;
        return [
          `Tangent to y = x² + ${b > 1 ? b : ""}x at x = ${p}?`,
          `y = ${k}x − ${p * p}`,
          [`y = ${k}x + ${p * p}`, `y = ${k}x`, `y = ${k}x − ${p * p + b * p}`],
          `Gradient 2(${p}) + ${b} = ${k}, through (${p}, ${p * p + b * p}).`,
        ];
      },
    ],
  ],
  [
    "Counting and binomial",
    "X",
    [
      "Order matters: nPr. Order doesn’t: nCr.",
      "“At least one” = total − none.",
      "General term of (a + b)ⁿ: nCr aⁿ⁻ʳbʳ.",
    ],
    "Constant term of (x² + 2/x)⁶",
    ["Term: 6Cr 2ʳ x^(12 − 3r)", "r = 4", "15 × 16 = 240"],
    [
      () => {
        const n = R(6, 15);
        return [
          `Ways to choose 2 people from ${n}?`,
          C(n, 2),
          [n * (n - 1), n * n, 2 * n],
          "Order doesn’t matter: nC2.",
        ];
      },
      () => {
        const a = R(4, 7),
          b = R(3, 6),
          t = C(a + b, 3);
        return [
          `Choose 3 from ${a} girls and ${b} boys with at least one boy. How many ways?`,
          t - C(a, 3),
          [t, C(a, 3), C(b, 3)],
          `All groups (${t}) minus all-girl groups (${C(a, 3)}).`,
        ];
      },
      () => {
        const n = R(5, 8),
          r = R(2, 3),
          a = R(2, 3),
          v = C(n, r) * a ** (n - r) * (-1) ** r;
        return [
          `Coefficient of x^${r} in (${a} − x)^${n}?`,
          m(v),
          wrongsFrom(m(v), [
            m(-v),
            m(C(n, r) * (-1) ** r),
            m(C(n, r) * a ** r * (-1) ** r),
            m(C(n, r) * a ** (n - r)),
            m(v + 1),
            m(C(n, r) * a ** (n - 1) * (-1) ** r),
          ]),
          `${n}C${r} × ${a}^${n - r} × (−1)^${r}.`,
        ];
      },
    ],
  ],
  [
    "Probability and data",
    "A",
    [
      "P(A or B) = P(A) + P(B) − P(both).",
      "P(A given B) = P(both) / P(B).",
      "Independent: P(both) = P(A)P(B).",
    ],
    "1% have a disease, test catches 90%, 5% false positives. P(disease if positive)?",
    ["True positives 0.009", "False positives 0.0495", "0.009 / 0.0585 ≈ 15.4%"],
    [
      () => {
        const r = R(2, 8),
          b = R(2, 8),
          t = r + b;
        return [
          `${r} red and ${b} blue balls. P(red)?`,
          fr(r, t),
          wrongsFrom(fr(r, t), [
            fr(r, b),
            fr(b, t),
            fr(1, t),
            fr(r, t + 1),
            fr(b, r),
            fr(r - 1, t),
          ]),
          "Red balls over all balls.",
        ];
      },
      () => {
        const r = R(3, 7),
          b = R(2, 7),
          t = r + b;
        return [
          `${r} red, ${b} blue. Two drawn without replacement. P(both red)?`,
          fr(r * (r - 1), t * (t - 1)),
          [fr(r * r, t * t), fr(r * (r - 1), t * t), fr(2 * r - 1, 2 * t - 1)],
          "The second draw has one fewer red and one fewer ball.",
        ];
      },
      () => {
        const p = pick([1, 2, 5, 10]),
          q = pick([80, 90, 95]),
          f = pick([4, 5, 10]),
          v = ((100 * p * q) / (p * q + (100 - p) * f)).toFixed(1) + "%";
        return [
          `${p}% have a disease. The test detects ${q}%, with ${f}% false positives. P(disease if positive)?`,
          v,
          wrongsFrom(v, [q + "%", p + "%", 100 - f + "%", 100 - q + "%", f + "%", p + q + "%"]),
          "True positives over all positives.",
        ];
      },
    ],
  ],
];
M.forEach((t) => (t[5] = t[5].map((f) => [f])));
const add = (i, l, f) => M[i][5][l].push(f);
add(7, 1, () => {
  const a = R(1, 5),
    b = R(1, 5),
    p = R(1, 5);
  return [
    `y = (x + ${a})(x² + ${b}). Find the gradient at x = ${p}.`,
    p * p + b + 2 * p * (p + a),
    [2 * p, p * p + b, 2 * p * (p + a)],
    "Product rule: u′v + uv′.",
  ];
});
add(7, 2, () => {
  const a = R(1, 5),
    b = a + R(1, 4),
    p = R(1, 4),
    d = (p + b) ** 2;
  return [
    `y = (x + ${a})/(x + ${b}). Find the gradient at x = ${p}.`,
    fr(b - a, d),
    [fr(a - b, d), "1", fr(b - a, p + b)],
    "Quotient rule: (u′v − uv′)/v².",
  ];
});
add(7, 2, () => {
  const b = R(1, 6),
    p = R(1, 5),
    k = 2 * p + b;
  return [
    `Gradient of the normal to y = x² + ${b > 1 ? b : ""}x at x = ${p}?`,
    fr(-1, k),
    [k, -k, fr(1, k)],
    `Tangent gradient is ${k}. The normal is the negative reciprocal.`,
  ];
});
add(6, 1, () => {
  const L = [
      ["sin 75°", "(√6 + √2)/4"],
      ["sin 15°", "(√6 − √2)/4"],
      ["tan 75°", "2 + √3"],
      ["tan 15°", "2 − √3"],
    ],
    p = pick(L);
  return [
    `Exact value of ${p[0]}?`,
    p[1],
    L.map((l) => l[1]).filter((v) => v !== p[1]),
    "Write the angle as 45° ± 30° and expand.",
  ];
});
add(6, 2, () => {
  const [o, a, h] = pick(T),
    [x, y, z] = pick(T),
    d = h * z;
  return [
    `A and B are acute, sin A = ${o}/${h}, sin B = ${x}/${z}. Find sin(A + B).`,
    fr(o * y + a * x, d),
    [fr(o * z + x * h, d), fr(o * y - a * x, d), fr(a * y - o * x, d)],
    "sin A cos B + cos A sin B.",
  ];
});
add(9, 0, () => {
  const k = R(6, 15),
    v = mix([-4, -2, 1, 2, 3].map((x) => x + k));
  return [
    `Find the mean of ${v.join(", ")}.`,
    k,
    [k + 1, k - 1, k + 2],
    `The total is ${5 * k}. Divide by 5.`,
  ];
});
add(9, 1, () => {
  const d = [R(1, 5)];
  while (d.length < 7) d.push(d[d.length - 1] + R(1, 4));
  return [
    `Find the IQR of ${d.join(", ")}.`,
    d[5] - d[1],
    wrongsFrom(d[5] - d[1], [d[6] - d[0], d[3], d[5], d[4] - d[1], d[6] - d[2], d[5] - d[2]]),
    `Q3 = ${d[5]} and Q1 = ${d[1]}.`,
  ];
});
add(9, 2, () => {
  const a = R(5, 20),
    b = R(5, 20),
    c = R(5, 20),
    d = R(5, 20);
  return [
    `Sport: ${a} boys play and ${b} don’t. ${c} girls play and ${d} don’t. P(girl, given they play)?`,
    fr(c, a + c),
    wrongsFrom(fr(c, a + c), [
      fr(c, c + d),
      fr(c, a + b + c + d),
      fr(a, a + c),
      fr(c, a),
      fr(a, a + b),
      fr(c, a + c + 1),
    ]),
    `Only look at the ${a + c} who play.`,
  ];
});
const TRAP = [
  "Multiplying an inequality by something that could be negative.",
  "Treating f⁻¹(x) as 1/f(x).",
  "Shifting the wrong way for changes inside the brackets.",
  "Sign errors in the sum of roots.",
  "Splitting log(m + n). There is no rule for that.",
  "Calculator in degrees when the angle is in radians.",
  "Dividing by sin x or cos x and losing solutions.",
  "Forgetting the inside derivative in the chain rule.",
  "Using nCr when order matters.",
  "Confusing independent with mutually exclusive.",
];
add(1, 1, () => {
  const a = R(2, 5),
    b = R(1, 9),
    x = R(2, 8);
  return [
    `f(x) = ${a}x + ${b} and f(k) = ${a * x + b}. Find k.`,
    x,
    [x + 1, a * x + b, x - 1],
    `Solve ${a}k + ${b} = ${a * x + b}.`,
  ];
});
add(3, 0, () => {
  const r = R(1, 9),
    q = R(2, 9);
  return [
    `Find the product of the roots of x³ + 2x² + ${q}x − ${r} = 0.`,
    r,
    wrongsFrom(r, [-r, q, -2, r + 1, r - 1, q + 1]),
    "For a cubic, αβγ = −d/a.",
  ];
});
const WHY = [
  "Algebra is inside almost every other topic.",
  "Leads to inverse trig functions in Year 12.",
  "Year 12 applies these transformations to trig graphs.",
  "Root multiplicity returns in calculus curve sketching.",
  "Year 12 differentiates and integrates these.",
  "The base for Year 12 trig graphs and calculus.",
  "Needed later to integrate sin²x and cos²x.",
  "The foundation for Year 12 integration.",
  "Feeds into the binomial distribution.",
  "Leads to random variables in Year 12.",
];
const CHECK = [
  "Substitute a value from your solution set back in.",
  "Test that f(f⁻¹(x)) gives x.",
  "Test one point on the new graph.",
  "Substitute your root into P(x).",
  "Put your x back in: every log input must be positive.",
  "Is the size sensible? The longest side faces the largest angle.",
  "Try one angle in both sides.",
  "Compare with the gradient between two very close points.",
  "Try a tiny case and list the outcomes.",
  "A probability must be between 0 and 1.",
];
const PLAIN = [
  "Find every number that makes a statement true.",
  "A function is a machine: one input gives exactly one output.",
  "Changing a formula moves or stretches its picture.",
  "A polynomial’s factors tell you where its graph meets the x-axis.",
  "A logarithm asks: what power gives this number?",
  "Trig links angles to side lengths.",
  "Identities are different ways of writing the same thing.",
  "A derivative is the gradient of a curve at one point.",
  "Counting without listing every possibility.",
  "Probability measures how likely something is.",
];
const KEY = {
  0: "|x| means the distance of x from 0.",
  1: "f⁻¹(x) is the inverse function, not 1/f(x).",
  3: "α, β, γ are the roots. Σα means add them all.",
  5: "π radians = 180°. θ is an angle.",
  8: "nCr counts ways to choose r from n when order doesn’t matter.",
};
const STEPS = [
  [
    ["x ≠ 2", "x = 2 would mean dividing by zero."],
    [
      "3(x − 2) ≥ (x − 2)²",
      "Multiply both sides by (x − 2)². It is positive, so the sign stays the same way round.",
    ],
    [
      "(x − 2)(x − 5) ≤ 0",
      "Move everything right: (x − 2)² − 3(x − 2) ≤ 0. Take out the common factor (x − 2), leaving x − 2 − 3 = x − 5.",
    ],
    ["2 < x ≤ 5", "The product is zero or negative between 2 and 5. Leave out 2."],
  ],
  [
    ["y = (x − 2)² − 4", "Complete the square so x appears only once."],
    ["x = (y − 2)² − 4", "Swap x and y. That is what an inverse does."],
    [
      "y = 2 + √(x + 4), x ≥ −4",
      "Solve for y. Take the positive root, because the original inputs were at least 2.",
    ],
  ],
  [
    ["y = 2√(−(x − 3)) + 1", "Factor out the negative so the shift is visible."],
    [
      "Reflect in the y-axis, then shift right 3",
      "The negative flips the graph. x − 3 moves it right.",
    ],
    ["Stretch vertically by 2, then up 1", "Numbers outside the root change the heights."],
  ],
  [
    ["P(−1) = 0", "Try small factors of 6 until one gives zero. So (x + 1) is a factor."],
    ["P(x) = (x + 1)(x² − 5x + 6)", "Divide by the factor you found."],
    ["(x + 1)(x − 2)(x − 3)", "Factorise the quadratic: −2 and −3 add to −5 and multiply to 6."],
  ],
  [
    ["u² − 5u + 4 = 0, where u = 2ˣ", "4ˣ is (2ˣ)², so this is a hidden quadratic."],
    ["u = 1 or u = 4", "(u − 1)(u − 4) = 0."],
    ["x = 0 or 2", "Change back: 2⁰ = 1 and 2² = 4."],
  ],
  [
    ["Distances: h√3 and h", "tan 30° = h/distance, and tan 45° = h/distance."],
    ["(h√3)² + h² = 100²", "South and east are at right angles, so use Pythagoras."],
    ["h = 50 m", "4h² = 10000, and a height is positive."],
  ],
  [
    ["2 sin(x + π/6) = 1", "√(3 + 1) = 2, so combine into one sine."],
    ["x + π/6 = π/6, 5π/6, 13π/6", "Sine is ½ at these angles within the shifted range."],
    ["x = 0, 2π/3, 2π", "Subtract π/6 from each."],
  ],
  [
    ["u = x², v = √(2x + 1)", "Two functions multiplied means product rule."],
    ["u′ = 2x, v′ = 1/√(2x + 1)", "For v, the chain rule gives ½ × 2 over the root."],
    ["y′ = (5x² + 2x)/√(2x + 1)", "u′v + uv′, then put over one denominator."],
  ],
  [
    ["Term: 6Cr (x²)⁶⁻ʳ (2/x)ʳ", "This is the general term of the expansion."],
    ["12 − 3r = 0, so r = 4", "A constant term has x to the power 0."],
    ["15 × 2⁴ = 240", "6C4 = 15."],
  ],
  [
    ["P(disease and positive) = 0.01 × 0.9 = 0.009", "These are the true positives."],
    ["P(healthy and positive) = 0.99 × 0.05 = 0.0495", "These are the false positives."],
    ["0.009 / 0.0585 ≈ 15.4%", "Out of all positives, take the share that are real."],
  ],
];
const ICON = ["≤", "f(x)", "∿", "x³", "eˣ", "△", "θ", "dy", "nCr", "%"];
const VIZ = {
  2(c) {
    const P = [
        [
          "x²",
          (x) => x * x,
          0,
          (k) => (k > 0 ? [-Math.sqrt(k), Math.sqrt(k)] : k === 0 ? [0] : []),
        ],
        ["√x", Math.sqrt, 0, (k) => (k >= 0 ? [k * k] : [])],
        ["|x|", Math.abs, 0, (k) => (k > 0 ? [-k, k] : k === 0 ? [0] : [])],
        ["1/x", (x) => (Math.abs(x) < 0.03 ? NaN : 1 / x), 1, (k) => (k ? [1 / k] : [])],
        ["eˣ", Math.exp, 0, (k) => (k > 0 ? [Math.log(k)] : [])],
      ],
      v = { a: 1, b: 1, c: 0, d: 0 };
    let k = 0,
      T;
    const sel = el("select", undefined, 0, c);
    sel.setAttribute("aria-label", "Parent curve");
    P.forEach((p, i) => (el("option", p[0], 0, sel).value = i));
    const draw = plot(c),
      info = el("p", "", 0, c);
    const fn = (q) => (x) => q.a * P[k][1](q.b * (x - q.c)) + q.d;
    const up = () => {
      const [, f, p] = P[k],
        px = v.c + p / v.b,
        py = v.a * f(p) + v.d,
        n = k === 3 ? `<path class="t" d="M${X(v.c)} 0V240"/>` : "";
      const xs = [...new Set(P[k][3](-v.d / v.a).map((u) => +(v.c + u / v.b).toFixed(2) + 0))],
        y0 = fn(v)(0),
        lab = (x, y, t) =>
          Math.abs(x) <= 7 && Math.abs(y) <= 5.5
            ? dot(x, y) + `<text x="${X(x) + 5}" y="${Y(y) - 6}">${fmt(t)}</text>`
            : "";
      const marks =
        xs.map((x) => lab(x, 0, x)).join("") +
        (isFinite(y0) ? lab(0, y0, +y0.toFixed(2)) : "") +
        (k === 3 ? `<text x="${X(v.c) + 4}" y="12">x = ${v.c}</text>` : "") +
        (k > 2 ? `<text x="272" y="${Y(v.d) - 4}">y = ${v.d}</text>` : "");
      draw(
        marks +
          path(f, "ghost") +
          (k > 2 ? n + `<path class="t" d="M0 ${Y(v.d)}H320"/>` : "") +
          (T ? path(fn(T), "goal") : "") +
          path(fn(v), "main") +
          dot(px, py),
      );
      const exact = T && ["a", "b", "c", "d"].every((n) => v[n] === T[n]),
        same =
          T &&
          [...Array(400)].every((_, j) => {
            const x = -8 + j * 0.04 + 0.013;
            const m = fn(v)(x),
              n = fn(T)(x);
            return Object.is(m, n) || Math.abs(m - n) < 1e-6;
          });
      info.textContent =
        `Key point (${+px.toFixed(2)}, ${+py.toFixed(2)})` +
        (k === 3
          ? `. Asymptotes x = ${v.c}, y = ${v.d}`
          : k === 4
            ? `. Asymptote y = ${v.d}`
            : "") +
        (isFinite(y0) ? `. y-intercept ${+y0.toFixed(2)}` : ". No y-intercept") +
        (xs.length ? `. x-intercepts: ${xs.join(", ")}` : ". No x-intercepts") +
        (T
          ? exact
            ? ". ✓ Matched a, b, c and d!"
            : same
              ? `. ✓ Same curve with different values. Target: a = ${T.a}, b = ${T.b}, c = ${T.c}, d = ${T.d}`
              : ". Match the dotted red curve."
          : "");
    };
    for (const [n, lo, hi, st] of [
      ["a", -3, 3, 0.5],
      ["b", -2, 2, 0.5],
      ["c", -4, 4, 1],
      ["d", -4, 4, 1],
    ]) {
      const r = sl(c, n, lo, hi, st, v[n], (x) => {
        if (!x && (n === "a" || n === "b")) {
          x = v[n] > 0 ? -st : st;
          r.value = x;
          r.previousSibling.textContent = n + " = " + x;
        }
        v[n] = x;
        up();
      });
    }
    sel.onchange = () => {
      k = +sel.value;
      T = 0;
      up();
    };
    btn(
      "Match the target",
      () => {
        T = {
          a: pick([-2, -1, 0.5, 2]),
          b: pick([-1, 1, 2]),
          c: R(-3, 3),
          d: R(-3, 3),
        };
        up();
      },
      c,
    );
    up();
  },
  1(c) {
    const F = [
      [
        "(x − 2)² − 4, x ≥ 2",
        (x) => (x >= 2 ? (x - 2) ** 2 - 4 : NaN),
        (y) => (y >= -4 ? 2 + Math.sqrt(y + 4) : NaN),
        "x ≥ 2",
        "y ≥ −4",
      ],
      ["x², x ≥ 0", (x) => (x >= 0 ? x * x : NaN), Math.sqrt, "x ≥ 0", "y ≥ 0"],
      ["eˣ", Math.exp, Math.log, "all real x", "y > 0"],
    ];
    let k = 0,
      on = false;
    const r = el("div", undefined, "row", c),
      draw = plot(c),
      info = el("p", "", 0, c);
    const up = () => {
      const f = F[k];
      draw(
        '<path class="t" d="M40 240L280 0"/>' + path(f[1], "main") + (on ? path(f[2], "goal") : ""),
      );
      info.textContent =
        `f(x) = ${f[0]}. Domain ${f[3]}, range ${f[4]}.` +
        (on
          ? ` Inverse (dotted red): domain is ${f[4].replace("y", "x")}, range is ${f[3].replace(/x/, "y")}.`
          : "");
    };
    btn(
      "Change f",
      () => {
        k = (k + 1) % 3;
        up();
      },
      r,
    );
    btn(
      "Reflect in y = x",
      () => {
        on = !on;
        up();
      },
      r,
    );
    up();
  },
  5(c) {
    const A = [
        [0, "0", "1", "0"],
        [30, "π/6", "√3/2", "1/2"],
        [45, "π/4", "√2/2", "√2/2"],
        [60, "π/3", "1/2", "√3/2"],
        [90, "π/2", "0", "1"],
      ],
      L = [];
    for (let d = 0; d < 360; d += 15) {
      const q = (d / 90) | 0,
        r = q % 2 ? 180 * ((q + 1) / 2) - d : d - 90 * q,
        m = A.find((a) => a[0] === r);
      if (q % 2) {
        const e = A.find((a) => a[0] === (q === 1 ? 180 - d : 360 - d));
        if (e) L.push([d, e]);
      } else if (m) L.push([d, m]);
    }
    const draw = plot(c),
      info = el("p", "", 0, c);
    const up = (i) => {
      const [d, a] = L[i],
        t = (d * Math.PI) / 180,
        x = Math.cos(t),
        y = Math.sin(t),
        sg = (v, s) => (s === "0" ? "0" : (v < 0 ? "−" : "") + s);
      draw(
        `<circle class="t" fill="none" cx="160" cy="120" r="100"/><path class="main" d="M160 120L${160 + 100 * x} ${120 - 100 * y}"/><circle cx="${160 + 100 * x}" cy="${120 - 100 * y}" r="5"/>` +
          [
            [250, 30, "A: all +"],
            [12, 30, "S: sin +"],
            [12, 220, "T: tan +"],
            [250, 220, "C: cos +"],
          ]
            .map(
              (l, j) =>
                `<text x="${l[0]}" y="${l[1]}" font-weight="${j === ((d / 90) | 0) ? 700 : 400}">${l[2]}</text>`,
            )
            .join(""),
      );
      info.innerHTML = fmt(`θ = ${d}°. (cos θ, sin θ) = (${sg(x, a[2])}, ${sg(y, a[3])})`);
    };
    const sr = sl(c, "angle", 0, L.length - 1, 1, 1, up);
    sr.previousSibling.textContent = "Angle";
    sr.oninput = () => up(+sr.value);
    up(1);
  },
  7(c) {
    const draw = plot(c),
      info = el("p", "", 0, c),
      f = (x) => (x * x) / 4;
    const up = (h) => {
      const m = 1 + h / 4;
      draw(
        path(f, "ghost") +
          path((x) => f(2) + m * (x - 2), "main") +
          path((x) => x - 1, "goal") +
          dot(2, 1) +
          dot(2 + h, f(2 + h)),
      );
      info.textContent = `f(x) = x²/4 at x = 2. h = ${h}: secant gradient ${m.toFixed(3)}. As h → 0 it approaches the tangent gradient, 1.`;
    };
    sl(c, "h", 0.05, 4, 0.05, 3, up);
    up(3);
  },
};
const LAW = [
  "An operation done to both sides keeps the solutions, as long as signs and zeros are respected.",
  "A one-to-one function pairs each output with one input, so the pairs can be reversed.",
  "Each constant changes either the input or the output, so every point moves predictably.",
  "If P(a) = 0 the remainder is zero, so (x − a) divides exactly.",
  "Logs and exponentials undo each other.",
  "Right-angled triangles with equal angles are similar, so their ratios match.",
  "Both sides are the same point on the unit circle described two ways.",
  "Zooming in on a smooth curve makes it look like a straight line.",
  "Each arrangement is counted exactly once.",
  "Conditioning shrinks the sample space to the cases you know happened.",
];
add(0, 0, () => {
  const a = R(2, 5),
    b = R(1, 6),
    x = R(2, 9);
  return [
    `Solve ${a}(x + ${b}) = ${a * (x + b)}`,
    "x = " + x,
    wrongsFrom("x = " + x, [
      "x = " + (x + b),
      "x = " + (x - b),
      "x = " + (x + b + 1),
      "x = " + (x - 1),
      "x = " + (x + 1),
    ]),
    `Divide by ${a}, then subtract ${b}.`,
  ];
});
add(0, 1, () => {
  const n = R(2, 6);
  return [
    `For which k does x² + kx + ${n * n} = 0 have no real roots?`,
    `−${2 * n} < k < ${2 * n}`,
    [`k < −${2 * n} or k > ${2 * n}`, `−${n} < k < ${n}`, `−${4 * n * n} < k < ${4 * n * n}`],
    "The discriminant k² − 4c must be negative.",
  ];
});
add(0, 2, () => {
  const a = R(1, 8),
    b = a + R(1, 5);
  return [
    `Solve (x − ${a})/(x + ${b}) < 0`,
    `−${b} < x < ${a}`,
    [`x < −${b} or x > ${a}`, `−${b} ≤ x ≤ ${a}`, `−${a} < x < ${b}`],
    "A quotient is negative when top and bottom have opposite signs.",
  ];
});
add(1, 0, () => {
  const a = R(1, 9);
  return [
    `Domain of √(x − ${a})?`,
    `x ≥ ${a}`,
    [`x > ${a}`, `x ≤ ${a}`, `x ≥ −${a}`],
    "The inside of a square root cannot be negative.",
  ];
});
add(1, 2, () => {
  const a = R(1, 5),
    b = R(1, 6),
    n = R(2, 6);
  return [
    `f(x) = (x − ${a})² + ${b} for x ≥ ${a}. Find f⁻¹(${b + n * n}).`,
    a + n,
    [m(a - n), n, a + n * n],
    `Solve f(x) = ${b + n * n} with x ≥ ${a}.`,
  ];
});
add(7, 0, () => {
  const a = R(2, 5),
    b = R(1, 7),
    p = R(2, 5);
  return [
    `f(x) = ${a}x² + ${b > 1 ? b : ""}x. Find f′(${p}).`,
    2 * a * p + b,
    [a * p * p + b * p, 2 * a * p, a * p + b],
    `f′(x) = ${2 * a}x + ${b}.`,
  ];
});
add(6, 0, () => {
  const [o, a, h] = pick(T);
  return [
    `θ is acute and sin θ = ${o}/${h}. Find cos θ.`,
    `${a}/${h}`,
    [`${o}/${a}`, `${a}/${o}`, `${h}/${a}`],
    "Use sin²θ + cos²θ = 1.",
  ];
});
add(8, 0, () => {
  const n = R(3, 6),
    f = [1, 1, 2, 6, 24, 120, 720];
  return [
    `In how many orders can ${n} different books sit on a shelf?`,
    f[n],
    [n * n, 2 ** n, f[n - 1]],
    `${n}! arrangements.`,
  ];
});
add(8, 1, () => {
  const n = R(5, 7),
    f = [1, 1, 2, 6, 24, 120, 720, 5040];
  return [
    `In how many ways can ${n} people sit at a round table?`,
    f[n - 1],
    [f[n], f[n - 2], n * (n - 1)],
    `Fix one person: (${n} − 1)!.`,
  ];
});
add(8, 2, () => {
  const [w, v, n] = pick([
    ["LEVEL", 30, 120],
    ["BANANA", 60, 720],
    ["PEPPER", 60, 720],
    ["COFFEE", 180, 720],
    ["SUCCESS", 420, 5040],
    ["BALLOON", 1260, 5040],
  ]);
  return [
    `How many arrangements of the letters of ${w}?`,
    v,
    [n, n / 2, 2 * v],
    "Divide by the factorial of each repeat count.",
  ];
});
add(7, 2, () => {
  const b = R(1, 5),
    p = R(1, 4),
    g = 2 * p + b,
    y = p * p + b * p;
  return [
    `Find the equation of the normal to y = x² + ${b > 1 ? b : ""}x at x = ${p}.`,
    `x + ${g}y = ${p + g * y}`,
    [`x − ${g}y = ${p - g * y}`, `${g}x − y = ${g * p - y}`, `x + ${g}y = ${g * p + y}`],
    `y = ${y} at x = ${p}.|y′ = 2x + ${b}, so the tangent gradient is ${g}.|Normal gradient is −1/${g}.|y − ${y} = −(x − ${p})/${g}, then multiply by ${g}.`,
  ];
});
add(5, 0, () => {
  const r = R(3, 12),
    n = pick([3, 4, 6]);
  return [
    `Arc length with r = ${r}, θ = π/${n}?`,
    pf(r, n),
    wrongsFrom(pf(r, n), [
      pf(r * r, 2 * n),
      pf(2 * r, n),
      pf(r, 2 * n),
      pf(r * r, n),
      pf(r + 1, n),
      pf(2 * r, 2 * n),
    ]),
    "Use rθ.",
  ];
});
add(5, 1, () => {
  const [a, b] = pick([
      [5, 8],
      [6, 9],
      [7, 10],
      [4, 7],
      [8, 13],
    ]),
    B = Math.round((Math.asin(b / 2 / a) * 180) / Math.PI);
  return [
    `A = 30°, a = ${a}, b = ${b}. All possible values of B, to the nearest degree?`,
    `${B}° or ${180 - B}°`,
    [`${B}° only`, `${180 - B}° only`, `${B}° or ${150 - B}°`],
    `sin B = ${b} sin 30° / ${a}|sin B = ${b}/${2 * a}|B ≈ ${B}° or ${180 - B}°. Both fit, as each plus 30° is under 180°.`,
  ];
});
add(5, 2, () => {
  const d = R(4, 20),
    t = 10 * R(0, 20),
    z = (v) => String(v).padStart(3, "0") + "°";
  return [
    `A ship sails ${d} km on ${z(t)}, then ${d} km on ${z(t + 120)}. Where is it from the start?`,
    `${d} km, ${z(t + 60)}`,
    [`${2 * d} km, ${z(t + 60)}`, `${d} km, ${z(t + 120)}`, `${d} km, ${z(t + 30)}`],
    `Draw both legs. The angle between them inside the triangle is 60°.|Two equal sides and a 60° angle make it equilateral, so the distance is ${d} km.|The bearing is halfway: ${z(t + 60)}.`,
  ];
});
add(1, 1, () => {
  const x = R(1, 6),
    y = R(1, 6),
    r = R(2, 8),
    c = x * x + y * y - r * r;
  return [
    `Centre and radius of x² + y² − ${2 * x}x + ${2 * y}y ${s(c)} = 0?`,
    `(${x}, −${y}), r = ${r}`,
    [`(−${x}, ${y}), r = ${r}`, `(${x}, −${y}), r = ${r * r}`, `(${2 * x}, −${2 * y}), r = ${r}`],
    `Complete the square: (x − ${x})² + (y + ${y})² = ${r * r}.`,
  ];
});
add(2, 1, () => {
  const a = R(1, 8),
    k = R(1, 8);
  return [
    `x-intercepts of y = |x − ${a}| − ${k}?`,
    `x = ${m(a - k)} or ${a + k}`,
    [`x = ${m(-a - k)} or ${m(k - a)}`, `x = ${a} only`, `x = ${a + k} only`],
    `Set |x − ${a}| = ${k}, so x − ${a} = ±${k}.`,
  ];
});
add(8, 1, () => {
  const c = R(3, 7),
    k = R(3, 5);
  return [
    `Socks come in ${c} colours. How many must you take to be sure of ${k} of one colour?`,
    c * (k - 1) + 1,
    [c * k, c * (k - 1), c + k],
    `Worst case is ${k - 1} of each colour, then one more.`,
  ];
});
add(6, 1, () => {
  const a = pick([20, 30, 40, 50, 70]);
  return [
    `Solve sin x cos ${a}° + cos x sin ${a}° = 1 for 0° ≤ x ≤ 360°.`,
    `${90 - a}°`,
    [`${90 + a}°`, "90°", `${a}°`],
    `This is sin(x + ${a}°) = 1.`,
  ];
});
add(6, 2, () => {
  const [q, a, w] = pick([
    ["√3 sin x + cos x = 1", "0, 2π/3, 2π", "2 sin(x + π/6) = 1|x + π/6 = π/6, 5π/6, 13π/6"],
    ["sin x + cos x = 1", "0, π/2, 2π", "√2 sin(x + π/4) = 1|x + π/4 = π/4, 3π/4, 9π/4"],
    ["√3 sin x − cos x = 1", "π/3, π", "2 sin(x − π/6) = 1|x − π/6 = π/6, 5π/6"],
    ["sin x + √3 cos x = 2", "π/6", "2 sin(x + π/3) = 2|x + π/3 = π/2"],
    ["sin x − cos x = 1", "π/2, π", "√2 sin(x − π/4) = 1|x − π/4 = π/4, 3π/4"],
  ]);
  return [
    `Solve ${q} for 0 ≤ x ≤ 2π.`,
    a,
    ["π/6, 5π/6", "π/3, 5π/3", "0, π, 2π", "π/2, 3π/2", "π/4, 3π/4"],
    `Write the left side as R sin(x ± α).|${w}|So x = ${a}.`,
  ];
});
// Extension-only (A + X or X) generators for quick drills.
const A = (i, l, f) => {
  add(i, l, f);
};

A(0, 0, () => {
  const a = R(2, 6),
    b = R(7, 11);
  return [
    `Simplify x^${a} × x^${b}`,
    `x^${a + b}`,
    [`x^${a * b}`, `x^${b - a}`, `2x^${a + b}`],
    "Add the indices.",
  ];
});
A(0, 1, () => {
  const a = R(2, 9);
  return [
    `Factorise x² − ${a * a}`,
    `(x − ${a})(x + ${a})`,
    [`(x − ${a})²`, `(x + ${a})²`, `(x − ${a * a})(x + 1)`],
    "Difference of two squares.",
  ];
});
A(0, 1, () => {
  const n = R(1, 8);
  return [
    `How many real roots has x² + ${2 * n}x + ${n * n} = 0?`,
    "one",
    ["two", "none", "three"],
    "Δ = 0, so one repeated root.",
  ];
});
A(0, 2, () => {
  const a = R(2, 5);
  return [
    `Factorise x³ − ${a ** 3}`,
    `(x − ${a})(x² + ${a}x + ${a * a})`,
    [`(x − ${a})(x² − ${a}x + ${a * a})`, `(x − ${a})³`, `(x + ${a})(x² − ${a}x + ${a * a})`],
    "Difference of two cubes.",
  ];
});
A(0, 2, () => {
  const b = pick([2, 4, 6]),
    c = R(1, 3),
    h = b / 2,
    d = h * h + c;
  return [
    `Solve x² − ${b}x − ${c} = 0`,
    `x = ${h} ± √${d}`,
    [`x = −${h} ± √${d}`, `x = ${b} ± √${d}`, `x = ${h} ± √${h * h - c + 9}`],
    "Use the quadratic formula.",
  ];
});
A(1, 0, () => {
  const a = R(1, 5),
    b = a + R(1, 5);
  return [
    `Average rate of change of f(x) = x² from x = ${a} to x = ${b}?`,
    a + b,
    [b - a, b * b - a * a + 1, 2 * (a + b)],
    "(f(b) − f(a))/(b − a).",
  ];
});
A(1, 1, () => {
  const [f, v] = pick([
    ["x⁴ + x²", "even"],
    ["x³ − x", "odd"],
    ["x² + x", "neither"],
    ["|x|", "even"],
    ["x⁵", "odd"],
  ]);
  return [
    `Is f(x) = ${f} odd or even?`,
    v,
    ["even", "odd", "neither", "both"].filter((x) => x !== v),
    "Compare f(−x) with f(x).",
  ];
});
A(1, 2, () => {
  const a = R(2, 7);
  return [
    `Simplify (f(x + h) − f(x))/h for f(x) = ${a}x².`,
    `${2 * a}x + ${a}h`,
    [`${2 * a}x`, `${a}h`, `${2 * a}x + h`],
    "Expand, cancel, then divide by h.",
  ];
});
A(2, 0, () => {
  const h = R(1, 6),
    k = R(7, 12);
  return [
    `Asymptotes of y = 1/(x − ${h}) + ${k}?`,
    `x = ${h}, y = ${k}`,
    [`x = −${h}, y = ${k}`, `x = ${k}, y = ${h}`, `x = ${h}, y = 0`],
    "The hyperbola shifts right and up.",
  ];
});
A(2, 0, () => {
  const h = R(1, 8),
    k = R(1, 9);
  return [
    `Vertex of y = (x + ${h})² + ${k}?`,
    `(−${h}, ${k})`,
    [`(${h}, ${k})`, `(−${h}, −${k})`, `(${k}, −${h})`],
    "Vertex form (x − h)² + k.",
  ];
});
A(2, 1, () => {
  const a = R(1, 7),
    b = R(1, 7);
  return [
    `(${a}, ${b}) is on y = f(x). Which point is on y = f(−x)?`,
    `(−${a}, ${b})`,
    [`(${a}, −${b})`, `(−${a}, −${b})`, `(${b}, ${a})`],
    "f(−x) reflects in the y-axis.",
  ];
});
A(4, 0, () => {
  const m = R(2, 9),
    n = R(11, 19);
  return [
    `Write log ${m} + log ${n} as one log.`,
    `log ${m * n}`,
    [`log ${m + n}`, `log ${n - m}`, `log ${m} × log ${n}`],
    "Adding logs multiplies the inputs.",
  ];
});
A(4, 1, () => {
  const r = R(2, 5),
    n = pick([2, 4]);
  return [
    `Evaluate ${r ** 3}^(${n}/3)`,
    r ** n,
    [r ** 3, r * n + 1, r ** n + r],
    "Take the cube root, then the power.",
  ];
});
A(4, 1, () => {
  const h = R(1, 9);
  return [
    `Domain of y = ln(x − ${h})?`,
    `x > ${h}`,
    [`x ≥ ${h}`, `x < ${h}`, `x > −${h}`],
    "A log input must be positive.",
  ];
});
A(5, 0, () => {
  const a = R(3, 9),
    b = R(4, 12);
  return [
    `Area of a triangle with sides ${a} and ${b} and included angle 30°?`,
    fr(a * b, 4),
    [fr(a * b, 2), a * b, fr(a * b, 8)],
    "½ab sin C.",
  ];
});
A(5, 1, () => {
  const a = R(3, 12);
  return [
    `A = 30°, B = 45°, a = ${a}. Find b.`,
    `${a}√2`,
    [`${2 * a}√2`, fr(a, 2) + "√2", `${a}√3`],
    "Sine rule: b = a sin B / sin A.",
  ];
});
A(5, 1, () => {
  const [a, b, c, v] = pick([
    [5, 8, 7, "1/2"],
    [3, 5, 7, "−1/2"],
    [7, 8, 13, "−1/2"],
    [8, 15, 13, "1/2"],
  ]);
  return [
    `A triangle has sides ${a} and ${b}, with ${c} opposite angle C. Find cos C.`,
    v,
    ["1/2", "−1/2", "√3/2", "−√3/2", "0"].filter((x) => x !== v).slice(0, 3),
    "cos C = (a² + b² − c²)/(2ab).",
  ];
});
A(5, 2, () => {
  const r = 2 * R(1, 6);
  return [
    `Segment area when r = ${r} and θ = π/2?`,
    `${(r * r) / 4}π − ${(r * r) / 2}`,
    [`${(r * r) / 4}π`, `${(r * r) / 2}π − ${(r * r) / 2}`, `${(r * r) / 4}π − ${r * r}`],
    "½r²(θ − sin θ).",
  ];
});
A(6, 0, () => {
  const [o, a, h] = pick(T);
  return [
    `sin θ = ${o}/${h}, θ acute. Find cosec θ.`,
    `${h}/${o}`,
    [`${h}/${a}`, `${a}/${o}`, `${o}/${a}`],
    "cosec θ = 1/sin θ.",
  ];
});
A(6, 0, () => {
  const a = R(10, 40);
  return [
    `cos(90° − ${a}°) equals`,
    `sin ${a}°`,
    [`cos ${a}°`, `−sin ${a}°`, `tan ${a}°`],
    "Co-function identity.",
  ];
});
A(6, 0, () => {
  const k = R(2, 6),
    b = R(7, 10);
  return [
    `Amplitude and period of y = ${k} sin ${b}x?`,
    `${k}, ${pf(2, b)}`,
    [`${b}, ${pf(2, k)}`, `${k}, ${pf(1, b)}`, `${2 * k}, ${pf(2, b)}`],
    "Amplitude |a|, period 2π/|b|.",
  ];
});
A(6, 1, () => {
  const [o, a] = pick(T);
  return [
    `tan θ = ${o}/${a}. Find sec²θ.`,
    fr(o * o + a * a, a * a),
    [fr(a * a, o * o + a * a), fr(o * o, a * a), fr(o * o + a * a, o * o)],
    "sec²θ = 1 + tan²θ.",
  ];
});
A(6, 1, () => {
  const [o, a, h] = pick(T);
  return [
    `A is acute and sin A = ${o}/${h}. Find sin 2A.`,
    fr(2 * o * a, h * h),
    [fr(2 * o, h), fr(o * a, h * h), fr(a * a - o * o, h * h)],
    "sin 2A = 2 sin A cos A.",
  ];
});
A(6, 2, () => {
  const t = R(2, 6);
  return [
    `If t = tan(θ/2) = ${t}, find cos θ.`,
    fr(1 - t * t, 1 + t * t),
    [fr(t * t - 1, 1 + t * t), fr(2 * t, 1 + t * t), fr(2 * t, 1 - t * t)],
    "cos θ = (1 − t²)/(1 + t²).",
  ];
});
const pm = (v) => (v < 0 ? "+ " + -v : "− " + v),
  sq = (h) => (h ? `(x ${pm(h)})²` : "x²");
// Graph-based generators (used when 'Graph questions only' is on).
const GR = [];
const GQ = (i, l, f) => {
  A(i, l, f);
  GR.push([i, l, f]);
};

GQ(0, 1, () => {
  const h = R(-2, 2),
    k = R(2, 4);
  return [
    `The graphs of y = |x ${pm(h)}| and y = ${k} are shown. Solve |x ${pm(h)}| < ${k}.`,
    `${m(h - k)} < x < ${h + k}`,
    wrongsFrom(`${m(h - k)} < x < ${h + k}`, [
      `x < ${m(h - k)} or x > ${h + k}`,
      `${m(-h - k)} < x < ${m(k - h)}`,
      `${m(h - k)} ≤ x ≤ ${h + k}`,
      `x < ${h + k}`,
      `${m(h - k - 1)} < x < ${h + k - 1}`,
    ]),
    "Find where the V is below the line.",
    graph(
      (x) => Math.abs(x - h),
      path(() => k, "goal"),
    ),
  ];
});
GQ(1, 0, () => {
  const h = R(-5, 2),
    k = R(-3, 2);
  return [
    "State the domain of this function.",
    `x ≥ ${m(h)}`,
    [`x > ${m(h)}`, `x ≤ ${m(h)}`, `x ≥ ${m(h - 1)}`],
    "The curve starts at its left end point and includes it.",
    graph((x) => Math.sqrt(x - h) + k, dot(h, k)),
  ];
});
GQ(1, 1, () => {
  const h = R(-3, 3),
    k = R(-1, 4);
  return [
    "State the range of this parabola.",
    `y ≤ ${m(k)}`,
    [`y ≥ ${m(k)}`, `y ≤ ${m(k + 1)}`, "all real y"],
    "The turning point is the highest point.",
    graph((x) => k - (x - h) ** 2),
  ];
});
GQ(1, 2, () => {
  const b = R(-2, 2),
    n = pick([-1, 1]),
    v = 2 * n + b;
  return [
    `This is y = f(x). Find f⁻¹(${m(v)}).`,
    m(n),
    [m(-n), m(3 * n), m(5 * n)],
    `Find ${m(v)} on the y-axis, then read the x value.`,
    graph((x) => 2 * x + b),
  ];
});
GQ(2, 0, () => {
  const h = pick([-4, -3, -2, 2, 3, 4]),
    k = R(1, 4);
  return [
    "Where is the turning point?",
    `(${m(h)}, ${k})`,
    [`(${m(-h)}, ${k})`, `(${m(h)}, ${k + 1})`, `(${m(h)}, ${m(-k)})`],
    "Read the lowest point.",
    graph((x) => (x - h) ** 2 + k),
  ];
});
GQ(2, 1, () => {
  const h = R(1, 3),
    k = R(1, 3);
  return [
    "Which equation matches this hyperbola?",
    `y = 1/(x − ${h}) + ${k}`,
    [`y = 1/(x + ${h}) + ${k}`, `y = 1/(x − ${h}) − ${k}`, `y = −1/(x − ${h}) + ${k}`],
    "Find the two asymptotes first.",
    graph(
      (x) => (Math.abs(x - h) < 0.12 ? NaN : 1 / (x - h) + k),
      path(() => k, "t"),
    ),
  ];
});
GQ(2, 2, () => {
  const h = pick([-3, -2, 2, 3]),
    k = R(1, 4),
    s = pick([1, -1]),
    eq = (a, h, k) => `y = ${a < 0 ? "−" : ""}${sq(h)} ${k < 0 ? "− " + -k : "+ " + k}`;
  return [
    "The dashed curve is y = x². What is the solid curve?",
    eq(s, h, k * s),
    [eq(s, -h, k * s), eq(-s, h, k * s), eq(s, h, -k * s)],
    "Find the turning point, then check which way it opens.",
    graph(
      (x) => s * (x - h) ** 2 + k * s,
      "",
      (x) => x * x,
    ),
  ];
});
GQ(3, 0, () => {
  const a = pick([-4, -3, -2]),
    b = pick([2, 3, 4]);
  return [
    "At which x value does this cubic have a double root?",
    m(a),
    [m(a - 1), m(a + 1), m(-a)],
    "A double root touches the axis without crossing.",
    graph((x) => ((x - a) ** 2 * (x - b)) / 8),
  ];
});
GQ(3, 1, () => {
  const a = pick([-4, -3, -2]),
    b = pick([1, 3, 4]),
    eq = (p, q) => `y = k(x ${pm(p)})²(x ${pm(q)}), k > 0`;
  return [
    "Which form could this graph be?",
    eq(a, b),
    [eq(b, a), eq(-a, b), eq(a, -b)],
    "Touching gives a squared factor, crossing gives a single factor.",
    graph((x) => ((x - a) ** 2 * (x - b)) / 8),
  ];
});
GQ(4, 0, () => {
  const L = [
      ["y = 2ˣ", (x) => 2 ** x],
      ["y = 3ˣ", (x) => 3 ** x],
      ["y = (1/2)ˣ", (x) => 0.5 ** x],
      ["y = 2ˣ + 2", (x) => 2 ** x + 2],
    ],
    p = pick(L);
  return [
    "Which equation is this?",
    p[0],
    L.map((l) => l[0]).filter((v) => v !== p[0]),
    "Check the y-intercept, then the value at x = 1.",
    graph(p[1]),
  ];
});
GQ(4, 1, () => {
  const h = pick([-4, -3, -2, 2, 3]);
  return [
    "This is a log curve. What is its vertical asymptote?",
    `x = ${m(h)}`,
    [`x = ${m(-h)}`, `y = ${m(h)}`, `x = ${m(h + 1)}`],
    "The curve gets close to this line but never touches it.",
    graph((x) => (x > h ? Math.log(x - h) : NaN)),
  ];
});
GQ(6, 1, () => {
  const a = R(2, 4),
    b = pick([1, 2]),
    p = b === 1 ? "2π" : "π",
    o = b === 1 ? "π" : "2π";
  return [
    "This is y = a sin bx. State the amplitude and period.",
    `${a}, ${p}`,
    [`${a}, ${o}`, `${2 * a}, ${p}`, `${2 * a}, ${o}`],
    "Amplitude is the height above the centre. One period is one full wave (π is about 3.14).",
    graph((x) => a * Math.sin(b * x)),
  ];
});
GQ(7, 0, () => {
  const h = R(-2, 2),
    p = h + pick([-2, 0, 2]),
    v = p > h ? "positive" : p < h ? "negative" : "zero";
  return [
    `At x = ${m(p)}, what is the sign of dy/dx?`,
    v,
    ["positive", "negative", "zero", "not defined"].filter((x) => x !== v),
    "Going up is positive, going down is negative.",
    graph((x) => (x - h) ** 2 / 2 - 2, dot(p, (p - h) ** 2 / 2 - 2)),
  ];
});
GQ(7, 2, () => {
  const p = pick([-4, -2, 2, 4]);
  return [
    `The dotted line is the tangent at x = ${m(p)}. Find its gradient.`,
    m(p / 2),
    [m(-p / 2), m(p), m(p / 4)],
    "Use rise over run between two grid points on the line.",
    graph((x) => (x * x) / 4, path((x) => (p * x) / 2 - (p * p) / 4, "goal") + dot(p, (p * p) / 4)),
  ];
});
const HINT = [
  "Check which values are impossible, then keep both sides balanced.",
  "Work from the inside out, or swap x and y for an inverse.",
  "Ask what happens to x (inside) and to y (outside).",
  "Think about P(a) and the sum and product of roots.",
  "Rewrite using index laws or log laws.",
  "Draw the triangle and label what you know.",
  "Which identity links what you have to what you want?",
  "Name the rule first: power, chain, product or quotient.",
  "Does order matter? Are any items identical or forced together?",
  "What is the total you are choosing from?",
];
// sub-lesson: [title, idea and definition, rule, mistake, [[question,'line~why|…'],…], [check, answer, wrongs]]
const LESSONS = {
  0: [
    [
      "Linear and literal equations",
      "Solving means undoing operations until one letter is alone. In a literal equation, treat every other letter like a number.",
      "If a = b then a + c = b + c and ac = bc, because equal things stay equal. It breaks when you divide by something that could be zero.",
      "Cancelling a term instead of a factor: (x + 3)/3 is not x + 1.",
      [
        [
          "Solve 3(x − 2) = x + 8",
          "3x − 6 = x + 8~Expand.|2x = 14~Subtract x and add 6.|x = 7~Divide by 2.",
        ],
        [
          "Make x the subject of y = (x + 1)/(x − 2)",
          "y(x − 2) = x + 1~Clear the denominator, with x ≠ 2.|xy − x = 2y + 1~Collect every x on one side.|x = (2y + 1)/(y − 1), y ≠ 1~Factor out x, then divide.",
        ],
      ],
      ["Make r the subject of A = πr², r > 0.", "r = √(A/π)", ["r = A/π", "r = √A/π", "r = √(πA)"]],
    ],
    [
      "Absolute value inequalities",
      "|x − h| is the distance from x to h. Formally, |a| = a when a ≥ 0 and −a when a < 0.",
      "For k > 0: |x − h| < k means h − k < x < h + k, and |x − h| > k means x < h − k or x > h + k. If k < 0, the first has no solutions and the second is always true.",
      "Writing the two outer regions as one impossible chain such as 7 < x < −1.",
      [
        [
          "Solve |2x − 1| ≤ 5",
          "−5 ≤ 2x − 1 ≤ 5~Within 5 of zero.|−4 ≤ 2x ≤ 6~Add 1 throughout.|−2 ≤ x ≤ 3~Divide by a positive number.",
        ],
        [
          "Solve |x − 3| < 2x",
          "x > 0~The left side is at least 0, so 2x must be bigger.|−2x < x − 3 < 2x~Use the rule with k = 2x.|x > 1 and x > −3~Solve each side.|x > 1~Every condition must hold.",
        ],
      ],
      ["Solve |x + 2| > 3.", "x < −5 or x > 1", ["−5 < x < 1", "x < −1 or x > 5", "x > 1"]],
    ],
    [
      "Rational inequalities and critical points",
      "A fraction can only change sign where its top or bottom is zero. These x values are the critical points.",
      "Make one side zero, combine into one fraction, then test each interval. The sign is constant between critical points. Never include a zero of the denominator.",
      "Multiplying by x − a as if it were always positive.",
      [
        [
          "Solve (x − 1)/(x + 3) > 0",
          "x = 1 and x = −3~Critical points.|At x = 0 the value is negative~So the middle interval fails.|x < −3 or x > 1~The outer intervals are positive.",
        ],
        [
          "Solve (2x + 1)/(x − 1) ≤ 1",
          "(x + 2)/(x − 1) ≤ 0~Subtract 1 and combine.|Critical points −2 and 1~x = 1 is excluded.|−2 ≤ x < 1~The fraction is negative or zero here.",
        ],
      ],
      ["Solve 1/(x − 4) < 0.", "x < 4", ["x > 4", "x ≤ 4", "all x ≠ 4"]],
    ],
  ],
  1: [
    [
      "Domain and range",
      "A function gives exactly one output for each input. The domain is the allowed inputs and the range is the outputs.",
      "Exclude zero denominators, negatives under square roots and non-positive log inputs, because these have no real value.",
      "Finding a range from the end points only.",
      [
        [
          "Find the domain of √(6 − 2x)",
          "6 − 2x ≥ 0~A root needs a non-negative inside.|x ≤ 3~Dividing by −2 reverses the sign.",
        ],
        [
          "Find the range of 5 − (x − 1)² for 0 ≤ x ≤ 4",
          "Vertex (1, 5)~It is inside the domain, so 5 is the maximum.|End values 4 and −4~Check both ends.|−4 ≤ y ≤ 5~Lowest to highest.",
        ],
      ],
      ["Domain of 1/(x + 2)?", "x ≠ −2", ["x ≠ 2", "x > −2", "all real x"]],
    ],
    [
      "Composite functions",
      "f(g(x)) feeds the output of g into f.",
      "Work from the inside out. x must be allowed in g, and g(x) must be allowed in f.",
      "Assuming f(g(x)) equals g(f(x)).",
      [
        [
          "f(x) = 2x + 1, g(x) = x². Find f(g(3))",
          "g(3) = 9~Inside first.|f(9) = 19~Then apply f.",
        ],
        [
          "f(x) = √x, g(x) = x − 4. Find f(g(x)) and its domain",
          "f(g(x)) = √(x − 4)~Put g(x) where f has x.|x ≥ 4~The inside cannot be negative.",
        ],
      ],
      ["f(x) = x + 3, g(x) = 2x. Find g(f(x)).", "2x + 6", ["2x + 3", "3x + 3", "2x² + 6x"]],
    ],
    [
      "Inverse functions",
      "An inverse runs a function backwards: f⁻¹(f(x)) = x.",
      "An inverse exists only if f is one-to-one, so each output has one input. Swap x and y. Domain and range swap, and the graph reflects in y = x.",
      "Reading f⁻¹(x) as 1/f(x).",
      [
        ["Find the inverse of 3x − 5", "x = 3y − 5~Swap.|y = (x + 5)/3~Solve for y."],
        [
          "Find the inverse of x² + 2, x ≤ 0",
          "x = y² + 2~Swap.|y = ±√(x − 2)~Two candidates.|y = −√(x − 2), x ≥ 2~Outputs must match the domain x ≤ 0.",
        ],
      ],
      ["Inverse of (x − 1)/2?", "2x + 1", ["2x − 1", "2/(x − 1)", "(x + 1)/2"]],
    ],
  ],
};
LESSONS[0].splice(
  1,
  1,
  [
    "Absolute value: what it means",
    "|x| just means “how far is x from 0?” A distance is never negative, so |5| = 5 and |−5| = 5.",
    "|x − 3| means “how far is x from 3?” Picture a number line and count steps.",
    "Thinking |−5| is −5. Distances are positive.",
    [
      [
        "Solve |x − 3| = 2",
        "Find numbers 2 steps from 3~That is what the question is asking.|3 − 2 = 1~Two steps left.|3 + 2 = 5~Two steps right.|x = 1 or x = 5~Both are 2 steps away.",
      ],
    ],
    ["Solve |x − 4| = 1.", "x = 3 or x = 5", ["x = 5 only", "x = −3 or x = 5", "x = 4 or x = 1"]],
  ],
  [
    "Absolute value: less than and greater than",
    "“Less than” means CLOSE to the point. “Greater than” means FAR from it.",
    "Close gives one middle piece: 1 < x < 5. Far gives two outside pieces: x < 1 or x > 5.",
    "Writing the two outside pieces as one chain.",
    [
      [
        "Solve |x − 3| < 2",
        "x is less than 2 steps from 3~Read it in words first.|The edges are 1 and 5~Go 2 steps each way.|1 < x < 5~Close means between the edges.",
      ],
      [
        "Solve |x − 3| > 2",
        "The edges are still 1 and 5~Same point, same distance.|x < 1 or x > 5~Far means outside the edges.",
      ],
    ],
    ["Solve |x| < 4.", "−4 < x < 4", ["x < 4", "x < −4 or x > 4", "0 < x < 4"]],
  ],
);
const two = (i, a, b) => (LESSONS[i] = [a, b]);
two(
  2,
  [
    "Moving graphs",
    "Start with a graph you know, then slide it around.",
    "In y = (x − h)² + k the turning point is (h, k). The number inside works backwards. The number outside works normally.",
    "Moving left for (x − 3). It moves right.",
    [
      [
        "Where is the turning point of y = (x − 3)² + 2?",
        "x − 3 = 0 when x = 3~So it moves 3 right.|y is then 2~The +2 lifts it up.|(3, 2)~That is the turning point.",
      ],
    ],
    ["Turning point of y = (x + 4)² − 1?", "(−4, −1)", ["(4, −1)", "(−4, 1)", "(−1, −4)"]],
  ],
  [
    "Parametric equations",
    "x and y are both written using a third letter, like a time t.",
    "Get t by itself in one equation and put it into the other. This removes t.",
    "Forgetting to replace every t.",
    [
      [
        "x = t + 1, y = t². Remove t.",
        "t = x − 1~Make t the subject.|y = (x − 1)²~Put it into the second equation.",
      ],
    ],
    [
      "x = 2t, y = t + 1. Find y in terms of x.",
      "y = x/2 + 1",
      ["y = 2x + 1", "y = x + 1", "y = x/2 − 1"],
    ],
  ],
);
two(
  3,
  [
    "Remainders and factors",
    "A polynomial is a sum of powers of x, like x³ − 2x + 1.",
    "Dividing by (x − a) leaves remainder P(a). If P(a) = 0, then (x − a) is a factor.",
    "Using P(−2) when dividing by x − 2. Use P(2).",
    [
      [
        "Remainder when x³ − 2x + 1 is divided by x − 2?",
        "Use x = 2~Because x − 2 = 0 there.|8 − 4 + 1 = 5~The remainder is 5.",
      ],
      [
        "Factorise x³ − 7x + 6",
        "P(1) = 0~So x − 1 is a factor.|(x − 1)(x² + x − 6)~Divide it out.|(x − 1)(x − 2)(x + 3)~Factorise the quadratic.",
      ],
    ],
    ["Which is a factor of x² − 5x + 6?", "x − 2", ["x + 2", "x − 1", "x + 3"]],
  ],
  [
    "Sums and products of roots",
    "Roots are the x values that make the polynomial zero.",
    "For ax² + bx + c the roots add to −b/a and multiply to c/a.",
    "Dropping the minus sign in −b/a.",
    [
      [
        "2x² + 6x − 4 = 0 has roots α, β. Find α² + β².",
        "α + β = −3~Use −b/a.|αβ = −2~Use c/a.|9 − 2 × (−2) = 13~Square the sum, take away twice the product.",
      ],
    ],
    ["Sum of roots of x² − 7x + 10 = 0?", "7", ["−7", "10", "−10"]],
  ],
);
two(
  4,
  [
    "What a logarithm is",
    "A log answers: “what power do I need?” log₂8 = 3 because 2³ = 8.",
    "logₐx = y means aʸ = x. You can only take the log of a positive number.",
    "Reading log₂8 as 8 ÷ 2.",
    [
      [
        "Solve 2ˣ = 10",
        "x = log₂10~Ask what power of 2 gives 10.|x = ln 10 / ln 2~Change of base for your calculator.|x ≈ 3.32~It should be between 3 and 4.",
      ],
    ],
    ["Solve 5ˣ = 125.", "x = 3", ["x = 25", "x = 5", "x = 120"]],
  ],
  [
    "Log laws",
    "Logs turn multiplying into adding.",
    "log m + log n = log mn. log m − log n = log(m/n). log mᵖ = p log m.",
    "Writing log(m + n) = log m + log n. That is false.",
    [
      [
        "Solve log₂x + log₂(x − 2) = 3",
        "log₂(x(x − 2)) = 3~Join the logs.|x² − 2x = 8~2³ = 8.|x = 4 or −2~Solve the quadratic.|x = 4~A log cannot take a negative input.",
      ],
    ],
    ["log₃9 + log₃3 = ?", "3", ["12", "27", "2"]],
  ],
);
two(
  5,
  [
    "Radians, arcs and sectors",
    "Radians are another way to measure angles. A half turn is π radians, which is 180°.",
    "Arc length = rθ. Sector area = half of r²θ. θ must be in radians.",
    "Using degrees in these formulas.",
    [
      [
        "r = 6 and θ = 60°. Find arc length and area.",
        "θ = π/3~Change to radians first.|Arc = 6 × π/3 = 2π~Use rθ.|Area = 18 × π/3 = 6π~Half of 36 is 18.",
      ],
    ],
    ["Arc length when r = 10 and θ = π/2?", "5π", ["10π", "25π", "20"]],
  ],
  [
    "Sine and cosine rules",
    "These work in triangles with no right angle.",
    "Know a side and its opposite angle: use the sine rule. Know two sides and the angle between them: use the cosine rule.",
    "Forgetting the square root at the end of the cosine rule.",
    [
      [
        "Sides 3 and 8 with 60° between them. Third side?",
        "c² = 9 + 64 − 48 × cos 60°~Cosine rule.|c² = 73 − 24 = 49~cos 60° is a half.|c = 7~Take the square root.",
      ],
    ],
    ["Two sides of 5 with 60° between them. Third side?", "5", ["25", "10", "√50"]],
  ],
);
two(
  6,
  [
    "Basic identities",
    "An identity is true for every angle. Use it to swap one expression for another.",
    "sin²θ + cos²θ = 1 and tan θ = sin θ / cos θ.",
    "Forgetting that the sign depends on the quadrant.",
    [
      [
        "sin θ = 3/5 and θ is acute. Find cos θ.",
        "cos²θ = 1 − 9/25~Rearrange the identity.|cos²θ = 16/25~Subtract.|cos θ = 4/5~Acute, so positive.",
      ],
    ],
    ["Simplify 1 − cos²θ.", "sin²θ", ["cos²θ", "tan²θ", "1"]],
  ],
  [
    "Solving trig equations",
    "Find every angle in the range that works, not just the calculator’s one.",
    "Find the basic angle, then use ASTC to find the other quadrants.",
    "Giving only one answer.",
    [
      [
        "Solve 2 sin x = 1 for 0 ≤ x ≤ 2π",
        "sin x = 1/2~Get sin x alone.|Basic angle π/6~Exact value.|x = π/6 or 5π/6~Sine is positive in quadrants 1 and 2.",
      ],
    ],
    ["Solve cos x = 1 for 0 ≤ x ≤ 2π.", "x = 0 or 2π", ["x = 0 only", "x = π", "x = π/2"]],
  ],
);
two(
  7,
  [
    "The power rule",
    "The derivative is the gradient (steepness) of a curve at a point.",
    "Bring the power down in front, then lower the power by one.",
    "Leaving a constant behind. Its derivative is 0.",
    [
      [
        "Find the gradient of y = 3x⁴ − 2x at x = 1",
        "y′ = 12x³ − 2~Apply the rule to each term.|12 − 2 = 10~Put in x = 1.",
      ],
    ],
    ["Gradient of y = x³ at x = 2?", "12", ["8", "6", "4"]],
  ],
  [
    "Chain and product rules",
    "Use chain for a function inside another. Use product for two functions multiplied.",
    "Chain: derivative of the outside × derivative of the inside. Product: u′v + uv′.",
    "Forgetting the inside derivative.",
    [
      [
        "Differentiate (2x + 1)³",
        "3(2x + 1)²~Outside first.|× 2~Inside derivative.|6(2x + 1)²~Multiply.",
      ],
    ],
    ["Differentiate (x² + 1)².", "4x(x² + 1)", ["2(x² + 1)", "4x", "2x(x² + 1)"]],
  ],
);
two(
  8,
  [
    "Arrangements and choices",
    "Ask one question first: does the order matter?",
    "Order matters (medals): multiply the choices. Order does not matter (a team): also divide by the repeats.",
    "Counting the same team more than once.",
    [
      [
        "Gold, silver, bronze from 5 runners. How many ways?",
        "5 × 4 × 3~One fewer choice each time.|60~Order matters.",
      ],
      [
        "Choose a team of 3 from 5",
        "60 orders~As above.|Each team was counted 6 times~3 people can be ordered 6 ways.|60 ÷ 6 = 10~Order does not matter.",
      ],
    ],
    ["Ways to choose 2 people from 6?", "15", ["30", "12", "36"]],
  ],
  [
    "Binomial expansion",
    "A quick way to expand (a + b)ⁿ.",
    "Use Pascal’s triangle for the numbers. Powers of a go down while powers of b go up.",
    "Forgetting to raise the number as well as x.",
    [
      [
        "Find the x² term of (1 + 3x)⁴",
        "Pascal row: 1 4 6 4 1~The third number goes with x².|6 × (3x)²~Square all of 3x.|54x²~6 × 9.",
      ],
    ],
    ["x coefficient in (1 + 2x)⁵?", "10", ["5", "2", "20"]],
  ],
);
two(
  9,
  [
    "Probability and “given that”",
    "Probability is wanted outcomes divided by all outcomes. “Given” shrinks what counts as all.",
    "P(A or B) = P(A) + P(B) − P(both). P(A given B) = P(both) / P(B).",
    "Counting the overlap twice.",
    [
      [
        "18 students play sport and 6 of those also do music. P(music given sport)?",
        "Only look at the 18~We are told they play sport.|6/18 = 1/3~6 of them do music.",
      ],
    ],
    ["A die is rolled. P(even)?", "1/2", ["1/3", "1/6", "2/3"]],
  ],
  [
    "Describing data",
    "One number for the middle and one for the spread.",
    "Mean = total ÷ count. Median = middle value in order. IQR = upper quartile − lower quartile.",
    "Finding the median before sorting.",
    [
      [
        "Find the mean and median of 2, 4, 4, 6, 9",
        "Total 25, so mean 5~25 ÷ 5.|Median 4~The third of five values.",
      ],
    ],
    ["Mean of 3, 5, 10?", "6", ["5", "18", "7"]],
  ],
);
const svg = (c, h) => {
  plot(c)("");
  const s = c.lastChild;
  s.setAttribute("viewBox", "0 0 320 " + h);
  return s;
};
VIZ[0] = (c) => {
  let h = 1,
    k = 2,
    gt = false;
  const s = svg(c, 70),
    info = el("p", "", 0, c),
    X = (x) => 160 + 15 * x;
  const up = () => {
    const a = h - k,
      b = h + k,
      seg = (p, q) => `<path class="main" style="stroke-width:7" d="M${X(p)} 30H${X(q)}"/>`;
    s.innerHTML =
      '<path class="ax" d="M10 30H310"/>' +
      (gt ? seg(-10, a) + seg(b, 10) : seg(a, b)) +
      [a, h, b]
        .map(
          (v) => `<circle cx="${X(v)}" cy="30" r="4"/><text x="${X(v) - 5}" y="55">${m(v)}</text>`,
        )
        .join("");
    info.textContent = `|x − (${m(h)})| ${gt ? ">" : "<"} ${k}: ${gt ? `x < ${m(a)} or x > ${m(b)}` : `${m(a)} < x < ${m(b)}`}. Sign of (x − (${m(a)}))/(x − (${m(b)})): positive, then negative between ${m(a)} and ${m(b)}, then positive.`;
  };
  sl(c, "h", -4, 4, 1, h, (v) => {
    h = v;
    up();
  });
  sl(c, "k", 1, 5, 1, k, (v) => {
    k = v;
    up();
  });
  btn(
    "Swap < and >",
    () => {
      gt = !gt;
      up();
    },
    c,
  );
  up();
};
VIZ[3] = (c) => {
  const r = [-2, 1, 3];
  let a = 0;
  const d = plot(c),
    info = el("p", "", 0, c),
    P = (x) => ((x - r[0]) * (x - r[1]) * (x - r[2])) / 4;
  const up = () => {
    d(path(P, "main") + dot(a, P(a)));
    const u = [...new Set(r)];
    info.textContent =
      u
        .map(
          (v) =>
            `x = ${v}: ${["", "crosses", "touches", "flat crossing"][r.filter((x) => x === v).length]}`,
        )
        .join(", ") +
      `. y = P(x) = (x − r₁)(x − r₂)(x − r₃)/4. Remainder on dividing by x − (${a}) is P(${a}) = ${+P(a).toFixed(2)}.`;
  };
  r.forEach((v, n) =>
    sl(c, "root " + (n + 1), -4, 4, 1, v, (x) => {
      r[n] = x;
      up();
    }),
  );
  sl(c, "a", -4, 4, 1, a, (x) => {
    a = x;
    up();
  });
  up();
};
VIZ[4] = (c) => {
  const d = plot(c),
    info = el("p", "", 0, c);
  const up = (a) => {
    if (a === 1) {
      d('<path class="t" d="M40 240L280 0"/>');
      info.textContent = "a = 1 gives a flat line with no inverse.";
      return;
    }
    d(
      '<path class="t" d="M40 240L280 0"/>' +
        path((x) => a ** x, "main") +
        path((x) => (x > 0 ? Math.log(x) / Math.log(a) : NaN), "goal"),
    );
    info.textContent = `Solid: y = aˣ, asymptote y = 0, through (0, 1). Dotted: y = logₐx, asymptote x = 0, through (1, 0). a = ${a}, ${a > 1 ? "increasing" : "decreasing"}.`;
  };
  sl(c, "a", 0.25, 4, 0.25, 2, up);
  up(2);
};
const bellSvg = (lo, hi, tag) => {
  const cx = 160,
    B = 150,
    S = 42,
    H = 92,
    f = (z) => Math.exp((-z * z) / 2),
    px = (z) => cx + S * z,
    py = (z) => B - H * f(z);
  let d = "",
    sh = `M${px(lo).toFixed(1)} ${B}`;
  for (let z = -3.4; z <= 3.4 + 1e-9; z += 0.04)
    d += (d ? "L" : "M") + px(z).toFixed(1) + " " + py(z).toFixed(1);
  for (let z = lo; z <= hi + 1e-9; z += 0.04) sh += `L${px(z).toFixed(1)} ${py(z).toFixed(1)}`;
  sh += `L${px(hi).toFixed(1)} ${B}Z`;
  const ticks = [
    [-2, "−2σ"],
    [-1, "−σ"],
    [0, "μ"],
    [1, "+σ"],
    [2, "+2σ"],
  ]
    .map(([z, t]) => `<text x="${px(z)}" y="${B + 18}" text-anchor="middle">${t}</text>`)
    .join("");
  return `<path class="ax" d="M20 ${B}H300M${cx} ${B}V24"/><path style="fill:var(--line);opacity:.22;stroke:none" d="${sh}"/><path class="main" d="${d}"/>${ticks}<text x="${tag[1]}" y="${tag[2]}" text-anchor="middle">${tag[0]}</text>`;
};
const COMPANION = {
  11: {
    6: [
      [
        "Unit circle and identities",
        "Unit circle with angle theta, cosine and sine legs",
        (() => {
          const cx = 160,
            cy = 95,
            r = 68,
            t = (Math.PI * 5) / 18,
            px = cx + r * Math.cos(t),
            py = cy - r * Math.sin(t);
          return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="2.5"/><path class="ax" d="M70 ${cy}H250M${cx} 18V172"/><path class="t" d="M${cx} ${cy}L${px.toFixed(1)} ${py.toFixed(1)}M${px.toFixed(1)} ${py.toFixed(1)}V${cy}"/><path class="goal" d="M${cx} ${cy}H${(cx + r).toFixed(1)}"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4"/><text x="${(px + 6).toFixed(1)}" y="${(py - 8).toFixed(1)}">P(cos θ, sin θ)</text><text x="${(px + 6).toFixed(1)}" y="${cy + 16}">cos θ</text><text x="${(px + 6).toFixed(1)}" y="${((cy + py) / 2 + 4).toFixed(1)}">sin θ</text><text x="${cx + 12}" y="${cy - 8}">θ</text><text x="160" y="184" text-anchor="middle">cos²θ + sin²θ = 1</text>`;
        })(),
        "The point P has coordinates (cos θ, sin θ). The legs of the right triangle show cos²θ + sin²θ = 1.",
        [
          [
            "If sin θ = 3/5 and θ is acute, find cos θ.",
            "cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5 (positive in quadrant 1).",
          ],
          ["Simplify (1 − cos²θ)/sin θ.", "(1 − cos²θ)/sin θ = sin²θ/sin θ = sin θ."],
        ],
      ],
      [
        "Solving trig equations",
        "Sine wave with y = 1/2 and two solutions marked",
        (() => {
          const px = (x) => 20 + (280 * x) / (2 * Math.PI),
            py = (s) => 100 - 58 * s;
          let d = "";
          for (let x = 0; x <= 2 * Math.PI + 1e-9; x += 0.05)
            d += (d ? "L" : "M") + px(x).toFixed(1) + " " + py(Math.sin(x)).toFixed(1);
          const pts = [Math.PI / 6, (5 * Math.PI) / 6]
            .map((x) => `<circle cx="${px(x).toFixed(1)}" cy="${py(0.5).toFixed(1)}" r="4"/>`)
            .join("");
          return `<path class="ax" d="M10 100H310M20 20V170"/><path class="t" d="M20 ${py(0.5).toFixed(1)}H300"/><path class="main" d="${d}"/>${pts}<text x="${px(Math.PI / 6).toFixed(1)}" y="160" text-anchor="middle">π/6</text><text x="${px((5 * Math.PI) / 6).toFixed(1)}" y="160" text-anchor="middle">5π/6</text><text x="${px(Math.PI)}" y="116" text-anchor="middle">π</text><text x="${px(2 * Math.PI) - 6}" y="116">2π</text><text x="160" y="184" text-anchor="middle">sin x = 1/2 in 0 ≤ x ≤ 2π</text>`;
        })(),
        "Draw y = sin x and the line y = 1/2. In 0 ≤ x ≤ 2π the curve meets the line twice, at x = π/6 and x = 5π/6.",
        [
          [
            "Solve sin x = 1/2 for 0 ≤ x ≤ 2π.",
            "Related angle π/6. Sine is positive in quadrants 1 and 2, so x = π/6 or 5π/6.",
          ],
          [
            "Solve cos x = −1/2 for 0 ≤ x ≤ 2π.",
            "Related angle π/3. Cosine is negative in quadrants 2 and 3, so x = 2π/3 or 4π/3.",
          ],
        ],
      ],
    ],
    8: [
      [
        "Arrangements: order matters",
        "Three medal slots with choices 5, 4 and 3",
        '<rect x="12" y="34" width="86" height="48" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="117" y="34" width="86" height="48" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="222" y="34" width="86" height="48" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><text x="55" y="54" text-anchor="middle">Gold</text><text x="55" y="72" text-anchor="middle">5 ways</text><text x="107" y="63" text-anchor="middle">×</text><text x="160" y="54" text-anchor="middle">Silver</text><text x="160" y="72" text-anchor="middle">4 ways</text><text x="212" y="63" text-anchor="middle">×</text><text x="265" y="54" text-anchor="middle">Bronze</text><text x="265" y="72" text-anchor="middle">3 ways</text><text x="160" y="126" text-anchor="middle">5 × 4 × 3 = 60 orders</text><text x="160" y="152" text-anchor="middle">Each team of 3 is counted 3! = 6 times</text><text x="160" y="176" text-anchor="middle">60 ÷ 6 = 10 teams</text>',
        "For a team, the order does not matter, so divide the number of orders by the number of orders of one team.",
        [
          ["How many ways can 5 runners fill gold, silver and bronze?", "5 × 4 × 3 = 60 orders."],
          ["How many ways can a team of 3 be chosen from 5?", "60 ÷ 3! = 60 ÷ 6 = 10 teams."],
        ],
      ],
      [
        "Pascal’s triangle and binomial expansion",
        "Pascal triangle rows 0 to 4 with the 6 in row 4 highlighted",
        (() => {
          const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
          let s = "";
          rows.forEach((r, i) =>
            r.forEach((n, k) => {
              const x = 160 + (k - (r.length - 1) / 2) * 32,
                y = 22 + i * 27;
              if (i === 4 && k === 2)
                s += `<circle cx="${x}" cy="${y - 5}" r="13" fill="var(--hi)" stroke="none"/>`;
              s += `<text x="${x}" y="${y}" text-anchor="middle">${n}</text>`;
            }),
          );
          return (
            s +
            '<text x="160" y="162" text-anchor="middle">Row 4 gives 1 4 6 4 1 for (a + b)⁴</text><text x="160" y="182" text-anchor="middle">x² term of (1 + 3x)⁴: 6 × (3x)² = 54x²</text>'
          );
        })(),
        "Each row lists the coefficients of (a + b)ⁿ. In (1 + 3x)⁴, the x² term uses the third number of row 4.",
        [
          ["Find the coefficient of x² in (1 + 3x)⁴.", "Row 4 gives coefficient 6. 6 × 3² = 54."],
          ["Find the constant term in (2 + x)³.", "The constant term is 2³ = 8."],
        ],
      ],
    ],
    9: [
      [
        "Two-set Venn diagram",
        "Venn diagram with sport 12, both 6, music 4 and neither 8",
        '<circle cx="122" cy="92" r="55" fill="none" stroke="var(--line)" stroke-width="2.5"/><circle cx="198" cy="92" r="55" fill="none" stroke="var(--x)" stroke-width="2.5"/><text x="92" y="98" text-anchor="middle">12</text><text x="160" y="98" text-anchor="middle">6</text><text x="228" y="98" text-anchor="middle">4</text><text x="160" y="24" text-anchor="middle">8 in neither</text><text x="160" y="164" text-anchor="middle">Sport 18 · Music 10 · Both 6</text><text x="160" y="184" text-anchor="middle">P(music | sport) = 6/18 = 1/3</text>',
        "The condition “plays sport” shrinks the sample space to the 18 sport players. Six of them also play music.",
        [
          [
            "In a class of 30, 18 play sport, 10 play music and 6 do both. Find P(music | sport).",
            "P(M | S) = P(M and S)/P(S) = 6/18 = 1/3.",
          ],
          [
            "Are “plays sport” and “plays music” mutually exclusive?",
            "No. 6 students do both, so the overlap is not empty.",
          ],
        ],
      ],
      [
        "Describing data: mean and median",
        "Dot plot of 2, 4, 4, 6, 9 with mean 5 and median 4 marked",
        (() => {
          const P = (v) => 30 + 26 * v,
            A = 128,
            dots = [
              [2, 0],
              [4, 0],
              [4, 1],
              [6, 0],
              [9, 0],
            ]
              .map(([v, k]) => `<circle cx="${P(v)}" cy="${A - 14 - k * 16}" r="5"/>`)
              .join("");
          return `<path class="ax" d="M20 ${A}H300"/>${dots}<path class="t" d="M${P(4)} 50V${A}M${P(5)} 66V${A}"/><text x="${P(4)}" y="40" text-anchor="middle">median 4</text><text x="${P(5)}" y="60" text-anchor="middle">mean 5</text>${[2, 4, 6, 9].map((v) => `<text x="${P(v)}" y="${A + 20}" text-anchor="middle">${v}</text>`).join("")}<text x="160" y="180" text-anchor="middle">Data: 2, 4, 4, 6, 9</text>`;
        })(),
        "Sort the data first. The median is the middle value. The mean is the total divided by the count.",
        [
          [
            "Find the mean and median of 2, 4, 4, 6, 9.",
            "Mean = 25 ÷ 5 = 5. Median = middle value = 4.",
          ],
          ["Find the range of 2, 4, 4, 6, 9.", "Range = 9 − 2 = 7."],
        ],
      ],
    ],
  },
  12: {
    2: [
      [
        "Arithmetic sequence: equal steps",
        "Scatter plot of an arithmetic sequence with common difference 3",
        (() => {
          const px = (n) => 30 + (n - 1) * 50,
            py = (v) => 160 - v * 6.5;
          let s = '<path class="ax" d="M18 160H310M30 20V170"/>';
          for (let n = 1; n <= 6; n++) {
            const v = 5 + 3 * (n - 1);
            s += `<circle cx="${px(n)}" cy="${py(v)}" r="5"/><text x="${px(n)}" y="180" text-anchor="middle">${n}</text>`;
            if (n < 6)
              s += `<text x="${px(n) + 25}" y="${(py(v) - 13.5).toFixed(1)}" text-anchor="middle">+3</text>`;
          }
          return s + '<text x="160" y="16" text-anchor="middle">aₙ = 5 + 3(n − 1)</text>';
        })(),
        "The points lie on a straight line. Each new term adds d = 3 to the one before it.",
        [
          ["Find the 10th term of the AP with a = 3 and d = 4.", "a₁₀ = 3 + 9 × 4 = 39."],
          [
            "Find the sum of the first 10 terms of 3, 7, 11, …",
            "S₁₀ = 10/2 (2 × 3 + 9 × 4) = 5 × 42 = 210.",
          ],
        ],
      ],
      [
        "Geometric decay r = 1/2",
        "Partial sums approaching the limiting sum 16",
        (() => {
          const px = (n) => 30 + (n - 1) * 50,
            py = (v) => 160 - v * 7.2,
            pts = [1, 2, 3, 4, 5, 6].map((n) => [n, 16 * (1 - Math.pow(0.5, n))]);
          return `<path class="ax" d="M18 160H310M30 20V170"/><path class="goal" d="M18 ${py(16).toFixed(1)}H310"/>${pts.map(([n, v]) => `<circle cx="${px(n)}" cy="${py(v).toFixed(1)}" r="5"/><text x="${px(n)}" y="180" text-anchor="middle">${n}</text>`).join("")}<text x="300" y="${(py(16) - 6).toFixed(1)}" text-anchor="end">S∞ = 16</text><text x="160" y="16" text-anchor="middle">Sₙ = 16(1 − (1/2)ⁿ)</text>`;
        })(),
        "For a = 8 and r = 1/2, each term is half the one before. The partial sums get closer and closer to S∞ = a/(1 − r) = 16.",
        [
          ["Find the limiting sum of 4 + 2 + 1 + …", "a = 4, r = 1/2, so S∞ = 4/(1 − 1/2) = 8."],
          [
            "Does 1 + 3 + 9 + … have a limiting sum?",
            "No. r = 3, and a limiting sum needs |r| &lt; 1.",
          ],
        ],
      ],
    ],
    3: [
      [
        "The normal curve and μ ± σ",
        "Bell curve with the region between mean minus sigma and mean plus sigma shaded",
        bellSvg(-1, 1, ["≈ 68%", 160, 74]),
        "About 68% of scores lie within one standard deviation of the mean. Standardise with z = (x − μ)/σ.",
        [
          ["Mean 60, standard deviation 8. Find the z-score of 68.", "z = (68 − 60)/8 = 1."],
          [
            "What percentage of scores is above 68?",
            "About 16%. About 68% lies within 1σ, so 32% is outside, split evenly.",
          ],
        ],
      ],
      [
        "Normal tails and symmetry",
        "Bell curve with the upper tail above mean plus sigma shaded",
        bellSvg(1, 3.4, ["≈ 16%", 246, 108]),
        "The upper tail beyond μ + σ holds about 16% of the area. The lower tail below μ − σ holds the same amount.",
        [
          [
            "For a normal distribution, what is P(X &lt; μ + 2σ)?",
            "About 97.5%. 95% lies within 2σ, so 5% is outside, split evenly.",
          ],
          ["What cut-off has about 16% of scores above it?", "μ + σ."],
        ],
      ],
    ],
    4: [
      [
        "Inverse tangent and its derivative",
        "Graphs of y = inverse tan of 2x and its derivative 2 over 1 plus 4 x squared",
        AX +
          '<path class="t" d="M0 ' +
          Y(Math.PI / 2) +
          "H320M0 " +
          Y(-Math.PI / 2) +
          'H320"/>' +
          path((x) => Math.atan(2 * x), "main") +
          path((x) => 2 / (1 + 4 * x * x), "goal") +
          '<text x="8" y="' +
          (Y(Math.PI / 2) - 4) +
          '">y = π/2</text><text x="8" y="' +
          (Y(-Math.PI / 2) + 14) +
          '">y = −π/2</text>',
        "Solid: y = tan⁻¹(2x), which levels off between the dashed lines y = ±π/2. Dotted: y′ = 2/(1 + 4x²), with maximum 2 at x = 0.",
        [
          ["Differentiate y = tan⁻¹(2x).", "u = 2x, so y′ = u′/(1 + u²) = 2/(1 + 4x²)."],
          ["Differentiate y = sin⁻¹(3x).", "y′ = 3/√(1 − 9x²)."],
        ],
        240,
      ],
      [
        "Related rates on a sphere",
        "Sphere with radius r and volume formulas",
        '<circle cx="112" cy="100" r="58" fill="var(--line)" fill-opacity=".12" stroke="var(--line)" stroke-width="2.5"/><path class="main" d="M112 100L160 66"/><circle cx="112" cy="100" r="3"/><text x="142" y="76">r</text><text x="180" y="56">V = 4/3 πr³</text><text x="180" y="78">dV/dr = 4πr²</text><text x="180" y="100">dV/dt = 4πr² dr/dt</text>',
        "As r grows, the surface area 4πr² grows too, so dV/dt increases even when dr/dt is constant.",
        [
          [
            "A balloon grows at 2 cm/s. V = 4/3 πr³. Find dV/dt when r = 3 cm.",
            "dV/dr = 4πr² = 36π cm². dV/dt = 36π × 2 = 72π cm³/s.",
          ],
          [
            "A sphere has dV/dr = 4πr² and dr/dt = 3. Find dV/dt when r = 2.",
            "4π(2)² × 3 = 16π × 3 = 48π.",
          ],
        ],
      ],
    ],
    5: [
      [
        "Inverse sine: domain and range",
        "Graph of y = inverse sine of x from minus 1 to 1",
        (() => {
          const px = (x) => 160 + 120 * x,
            py = (y) => 95 - 48 * y;
          let d = "";
          for (let x = -1; x <= 1 + 1e-9; x += 0.02)
            d += (d ? "L" : "M") + px(x).toFixed(1) + " " + py(Math.asin(x)).toFixed(1);
          return `<path class="ax" d="M20 95H300M160 10V180"/><path class="t" d="M40 20V175M280 20V175"/><path class="main" d="${d}"/><circle cx="40" cy="${py(-Math.PI / 2).toFixed(1)}" r="4"/><circle cx="280" cy="${py(Math.PI / 2).toFixed(1)}" r="4"/><text x="40" y="112" text-anchor="middle">−1</text><text x="280" y="112" text-anchor="middle">1</text><text x="152" y="28" text-anchor="end">π/2</text><text x="152" y="176" text-anchor="end">−π/2</text>`;
        })(),
        "sin⁻¹x is the reflected graph of y = sin x on [−π/2, π/2]. Inputs run from −1 to 1; outputs run from −π/2 to π/2.",
        [
          ["Find sin⁻¹(1/2).", "The angle in [−π/2, π/2] with sine 1/2 is π/6."],
          ["State the range of cos⁻¹x.", "[0, π]."],
        ],
      ],
      [
        "Double-angle equations: sin 2x = 1/2",
        "Graph of y = sin 2x with four solutions marked",
        (() => {
          const px = (x) => 20 + (280 * x) / (2 * Math.PI),
            py = (s) => 100 - 55 * s;
          let d = "";
          for (let x = 0; x <= 2 * Math.PI + 1e-9; x += 0.02)
            d += (d ? "L" : "M") + px(x).toFixed(1) + " " + py(Math.sin(2 * x)).toFixed(1);
          const xs = [1, 5, 13, 17].map((k) => (k * Math.PI) / 12),
            dots = xs
              .map((x) => `<circle cx="${px(x).toFixed(1)}" cy="${py(0.5).toFixed(1)}" r="4"/>`)
              .join(""),
            labs = xs
              .map(
                (x, k) =>
                  `<text x="${px(x).toFixed(1)}" y="${k % 2 ? 184 : 170}" text-anchor="middle">${["π/12", "5π/12", "13π/12", "17π/12"][k]}</text>`,
              )
              .join("");
          return `<path class="ax" d="M10 100H310M20 20V175"/><path class="t" d="M20 ${py(0.5).toFixed(1)}H300"/><path class="main" d="${d}"/>${dots}${labs}<text x="${px(Math.PI)}" y="116" text-anchor="middle">π</text><text x="${px(2 * Math.PI) - 6}" y="116">2π</text>`;
        })(),
        "The wave y = sin 2x repeats every π, so the line y = 1/2 cuts it four times in 0 ≤ x ≤ 2π.",
        [
          [
            "Solve sin 2x = 1/2 for 0 ≤ x ≤ 2π.",
            "2x = π/6, 5π/6, 13π/6, 17π/6, so x = π/12, 5π/12, 13π/12, 17π/12.",
          ],
          [
            "How many solutions has cos 2x = 1/2 for 0 ≤ x ≤ 2π?",
            "4, because 2x runs from 0 to 4π.",
          ],
        ],
      ],
    ],
  },
};
const curve =
  (...f) =>
  (c) =>
    plot(c)(f.map((g, i) => path(g, i ? "goal" : "main")).join(""));
// [group, stem, [[part, marks, solution lines, graph]]]
const EX = [
  [
    "Functions",
    "f(x) = x² − 6x + 5 for x ≥ 3.",
    [
      ["Complete the square and state the range.", 2, "f(x) = (x − 3)² − 4|Range: y ≥ −4"],
      [
        "Find f⁻¹(x) and state its domain.",
        3,
        "Swap: x = (y − 3)² − 4|y = 3 + √(x + 4), taking the positive root since y ≥ 3|Domain: x ≥ −4",
      ],
      [
        "Find where y = f(x) meets y = f⁻¹(x).",
        3,
        "f is increasing, so they meet on y = x|x² − 7x + 5 = 0|x = (7 ± √29)/2|Only x = (7 + √29)/2 is at least 3, and y equals x",
      ],
    ],
  ],
  [
    "Functions",
    "f(x) = x² − 4.",
    [
      [
        "Sketch y = |f(x)|, showing all intercepts.",
        2,
        "Reflect the part below the x-axis upwards|x-intercepts ±2, y-intercept 4",
        curve((x) => Math.abs(x * x - 4)),
      ],
      [
        "Sketch y = 1/f(x), showing asymptotes and the turning point.",
        3,
        "Asymptotes x = ±2 and y = 0|Local maximum at (0, −1/4)|Positive outside ±2, negative between",
        curve((x) => (Math.abs(x * x - 4) < 0.05 ? NaN : 1 / (x * x - 4))),
      ],
      [
        "Solve |x² − 4| < 3x.",
        3,
        "The left side is never negative, so x > 0|−3x < x² − 4 < 3x|Left part gives x > 1. Right part gives x < 4|1 < x < 4",
      ],
    ],
  ],
  [
    "Functions",
    "f(x) = (2x + 1)/(x − 1).",
    [
      ["Show that f(x) = 2 + 3/(x − 1).", 1, "2x + 1 = 2(x − 1) + 3, then divide by x − 1"],
      [
        "Describe the transformations from y = 1/x and state the asymptotes.",
        3,
        "Stretch vertically by 3, shift right 1, shift up 2|Asymptotes x = 1 and y = 2",
      ],
      [
        "Find f⁻¹(x) and state its domain.",
        3,
        "x(y − 1) = 2y + 1|y(x − 2) = x + 1|f⁻¹(x) = (x + 1)/(x − 2), x ≠ 2",
      ],
      [
        "Solve f(x) ≥ 5.",
        3,
        "2 + 3/(x − 1) ≥ 5, so 1/(x − 1) ≥ 1|The left side must be positive, so x > 1|Then 1 ≥ x − 1|1 < x ≤ 2",
      ],
    ],
  ],
  [
    "Trig identities",
    "Consider sin 2θ/(1 − cos 2θ).",
    [
      [
        "Prove that it equals cot θ, where defined.",
        2,
        "sin 2θ = 2 sin θ cos θ|1 − cos 2θ = 2 sin²θ|Cancel 2 sin θ to leave cos θ/sin θ = cot θ",
      ],
      [
        "Hence find the exact value of cot 15°.",
        2,
        "Put θ = 15°: sin 30°/(1 − cos 30°)|This is 1/(2 − √3)|Rationalise: 2 + √3",
      ],
      [
        "Solve sin 2θ/(1 − cos 2θ) = √3 for 0 ≤ θ ≤ 2π.",
        2,
        "cot θ = √3, so tan θ = 1/√3|θ = π/6, 7π/6",
      ],
    ],
  ],
  [
    "Trig identities",
    "g(x) = √3 cos x − sin x, for 0 ≤ x ≤ 2π.",
    [
      [
        "Write g(x) as R cos(x + α), with R > 0 and α acute.",
        2,
        "R = √(3 + 1) = 2|cos α = √3/2 and sin α = 1/2, so α = π/6|g(x) = 2 cos(x + π/6)",
      ],
      ["Solve g(x) = 1.", 3, "cos(x + π/6) = 1/2|x + π/6 = π/3 or 5π/3|x = π/6 or 3π/2"],
      [
        "Sketch y = g(x), labelling the turning points and intercepts.",
        3,
        "Minimum (5π/6, −2), maximum (11π/6, 2)|x-intercepts π/3 and 4π/3, y-intercept √3, ending at (2π, √3)",
        (c) => {
          const X = (x) => 30 + x * 43,
            Y = (y) => 100 - y * 36;
          let d = "";
          for (let j = 0; j <= 200; j++) {
            const x = (j * Math.PI) / 100;
            d += (j ? "L" : "M") + X(x) + " " + Y(2 * Math.cos(x + Math.PI / 6));
          }
          plot(c)(0);
          const s = c.lastChild;
          s.setAttribute("viewBox", "0 0 320 200");
          s.innerHTML =
            `<path class="ax" d="M30 8V192M30 100H310"/>` +
            ["π/2", "π", "3π/2", "2π"]
              .map(
                (l, j) =>
                  `<text x="${X(((j + 1) * Math.PI) / 2) - 6}" y="114">${l}</text><path class="ax" d="M${X(((j + 1) * Math.PI) / 2)} 97v6"/>`,
              )
              .join("") +
            [2, -2]
              .map(
                (v) =>
                  `<text x="12" y="${Y(v) + 4}">${v}</text><path class="t" d="M30 ${Y(v)}H300"/>`,
              )
              .join("") +
            `<path class="main" d="${d}"/>`;
        },
      ],
    ],
  ],
  [
    "Trigonometry",
    "Triangle ABC has AB = 7, AC = 8 and BC = 13.",
    [
      ["Find angle A.", 2, "cos A = (49 + 64 − 169)/112 = −1/2|A = 120°"],
      ["Find the exact area.", 2, "Area = 1/2 × 7 × 8 × sin 120°|= 14√3"],
      ["Find the exact length of the altitude from A to BC.", 2, "14√3 = 1/2 × 13 × h|h = 28√3/13"],
    ],
  ],
];
EX.push(
  [
    "Algebra",
    "f(x) = x² − 4x − 12.",
    [
      ["Factorise and solve f(x) = 0.", 2, "(x − 6)(x + 2) = 0|x = 6 or −2"],
      ["Solve f(x) ≤ 0.", 2, "The parabola is below the axis between its roots|−2 ≤ x ≤ 6"],
      [
        "For which k does f(x) = k have exactly one solution?",
        2,
        "x² − 4x − 12 − k = 0|Δ = 16 + 4(12 + k) = 0|k = −16",
      ],
      ["Solve |x − 2| ≥ 4.", 2, "At least 4 steps from 2|x ≤ −2 or x ≥ 6"],
    ],
  ],
  [
    "Graphs",
    "A curve has x = 2t and y = t² − 1.",
    [
      ["Find its Cartesian equation.", 2, "t = x/2|y = x²/4 − 1"],
      ["State the vertex and x-intercepts.", 2, "Vertex (0, −1)|x = ±2"],
      ["Describe the transformations from y = x².", 2, "Vertical factor 1/4|Then down 1"],
      ["Solve y ≤ 3.", 2, "x² ≤ 16|−4 ≤ x ≤ 4"],
    ],
  ],
  [
    "Polynomials",
    "P(x) = 2x³ − 3x² − 11x + 6.",
    [
      ["Show that x − 3 is a factor.", 1, "P(3) = 54 − 27 − 33 + 6 = 0"],
      ["Factorise P(x) fully.", 3, "Divide by x − 3: 2x² + 3x − 2|P(x) = (x − 3)(2x − 1)(x + 2)"],
      [
        "Sketch y = P(x), showing intercepts.",
        2,
        "x-intercepts −2, 1/2, 3 and y-intercept 6|Falls to the left and rises to the right",
      ],
      ["Solve P(x) > 0.", 2, "Read where the sketch is above the axis|−2 < x < 1/2 or x > 3"],
    ],
  ],
  [
    "Exponentials and logs",
    "A population is N = 200e^(kt), with N = 600 when t = 4.",
    [
      ["Find k exactly.", 2, "3 = e^(4k)|k = ln 3 / 4"],
      ["Find N when t = 8.", 2, "e^(8k) = 9|N = 1800"],
      ["When is N = 5000? Give 2 decimal places.", 2, "e^(kt) = 25|t = 4 ln 25 / ln 3 ≈ 11.72"],
      [
        "Separately, solve log₂x + log₂(x − 6) = 4.",
        3,
        "x(x − 6) = 16|x = 8 or −2|x = 8, since log inputs are positive",
      ],
    ],
  ],
  [
    "Differentiation",
    "y = x³ − 4x.",
    [
      ["Find dy/dx.", 1, "3x² − 4"],
      ["Find the tangent at x = 1.", 3, "Point (1, −3), gradient −1|y = −x − 2"],
      [
        "Where does that tangent meet the curve again?",
        3,
        "x³ − 3x + 2 = 0|(x − 1)²(x + 2) = 0|(−2, 0)",
      ],
      ["Find the normal at x = 1.", 2, "Gradient 1|y = x − 4"],
    ],
  ],
  [
    "Counting",
    "There are 5 boys and 4 girls.",
    [
      ["How many committees of 4 are possible?", 1, "9C4 = 126"],
      ["How many have exactly 2 girls?", 2, "4C2 × 5C2 = 60"],
      ["How many have at least 1 girl?", 2, "126 − 5C4 = 121"],
      ["All 9 stand in a row with the girls together. How many ways?", 2, "6! × 4! = 17280"],
    ],
  ],
  [
    "Probability",
    "Machine A makes 60% of parts with 2% faulty. Machine B makes 40% with 5% faulty.",
    [
      ["Find P(a part is faulty).", 2, "0.6 × 0.02 + 0.4 × 0.05|= 0.032"],
      ["Given a part is faulty, find P(it came from B).", 2, "0.02 / 0.032|= 5/8"],
      ["Two parts are chosen independently. Find P(at least one faulty).", 2, "1 − 0.968²|≈ 0.063"],
    ],
  ],
  [
    "Numbers and surds",
    "Write the following in simplest surd form: √72 + 2/√3, and rationalise 1/(√5 − 2).",
    [
      ["Simplify √72.", 2, "72 = 36 × 2|√72 = 6√2"],
      ["Simplify 2/√3.", 2, "Multiply top and bottom by √3|2√3/3"],
      ["Write √72 + 2/√3 in simplest form.", 2, "6√2 + 2√3/3"],
      ["Rationalise 1/(√5 − 2).", 2, "Multiply by (√5 + 2)/(√5 + 2)|(√5 + 2)/(5 − 4) = √5 + 2"]
    ],
  ],
  [
    "The coordinate plane",
    "A line passes through points A(−1, 5) and B(3, −3).",
    [
      ["Find the gradient of AB.", 2, "m = (−3 − 5)/(3 − (−1))|−8/4 = −2"],
      ["Find the midpoint of AB.", 2, "((−1+3)/2, (5+(−3))/2)|(1, 1)"],
      ["Find the equation of the line through A and B.", 3, "y − 5 = −2(x + 1)|y = −2x + 3"]
    ],
  ],
  [
    "Further rates",
    "A spherical balloon is inflated so that its radius increases at 2 cm/s.",
    [
      ["Find dV/dr for a sphere of radius r.", 2, "V = 4/3 πr³|dV/dr = 4πr²"],
      ["Find dV/dt when r = 3 cm.", 3, "dV/dt = dV/dr × dr/dt = 4π(3)² × 2 = 72π cm³/s"]
    ],
  ],
  [
    "Discrete probability distributions",
    "A random variable X takes values 0, 1, 2 with P(X = 0) = 0.2, P(X = 1) = 0.5 and P(X = 2) = 0.3.",
    [
      ["Find P(X ≥ 1).", 2, "P(X = 1) + P(X = 2)|0.5 + 0.3 = 0.8"],
      ["Find E(X).", 3, "0(0.2) + 1(0.5) + 2(0.3)|0 + 0.5 + 0.6 = 1.1"],
      ["Find Var(X).", 3, "E(X²) = 0²(0.2) + 1²(0.5) + 2²(0.3) = 1.7|Var(X) = 1.7 − 1.1² = 0.49"]
    ],
  ],
);
const EXT = {
  Algebra: 0,
  Functions: 1,
  Graphs: 2,
  Polynomials: 3,
  "Exponentials and logs": 4,
  "Trig identities": 6,
  Trigonometry: 5,
  Differentiation: 7,
  Counting: 8,
  Probability: 9,
  "Numbers and surds": 10,
  "The coordinate plane": 11,
  "Further rates": 12,
  "Discrete probability distributions": 13,
};
const SYM = [
  "dy/dx",
  "f⁻¹(x)",
  "sin²θ + cos²θ = 1",
  "ⁿCᵣ",
  "eˣ",
  "∫",
  "Δ = b² − 4ac",
  "π/6",
  "ln x",
  "P(A|B)",
  "(a + b)ⁿ",
  "|x − h|",
  "α + β + γ",
  "f′(x)",
  "y = x",
];
const CURVES = [
  (x) => x * x,
  (x) => Math.sin(x * Math.PI * 2),
  (x) => (Math.abs(x) < 0.16 ? NaN : 0.16 / x),
];
addYear11Extras({ M, LESSONS, TRAP, WHY, CHECK, PLAIN, KEY, STEPS, HINT, ICON, LAW, COMPANION });
export default {
  M,
  TRAP,
  WHY,
  CHECK,
  PLAIN,
  KEY,
  STEPS,
  HINT,
  ICON,
  LAW,
  SYM,
  CURVES,
  GR,
  VIZ,
  LESSONS,
  EX,
  EXT,
  companion: COMPANION[11],
};
