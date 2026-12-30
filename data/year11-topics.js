// New Year 11 topics (Cambridge Extension 1) and the merge step for year11.js.
import { R, pick, m, fr, wrongsFrom } from "../lib/shared.js";
import lessonsA from "./year11-lessons-a.js";
import lessonsB from "./year11-lessons-b.js";

const lineEq = (slope, c) =>
  `y = ${slope === 1 ? "" : slope === -1 ? "−" : slope < 0 ? "−" + -slope : slope}x${
    c === 0 ? "" : c < 0 ? " − " + -c : " + " + c
  }`;

const newTopics = [
  {
    name: "Numbers and surds",
    course: "A + X",
    ideas: [
      "√a is the positive number whose square is a. √(ab) = √a × √b.",
      "Simplify a surd by taking out the largest square factor: √50 = 5√2.",
      "Rationalise a denominator by multiplying top and bottom by a surd or conjugate.",
    ],
    workedQ: "Simplify 6/√3 + √12",
    workedSteps: ["6/√3 = 6√3/3 = 2√3", "√12 = √(4 × 3) = 2√3", "So the sum is 4√3"],
    gens: [
      () => {
        const k = R(2, 7),
          p = pick([2, 3, 5, 6, 7, 10, 11, 13]),
          n = k * k * p,
          ans = `${k}√${p}`;
        return [
          `Simplify √${n}.`,
          ans,
          wrongsFrom(ans, [
            `${k * p}`,
            `${p}√${k}`,
            `${k}√${k * p}`,
            `${k * k}√${p}`,
            `${k + 1}√${p}`,
          ]),
          `√${n} = √(${k * k} × ${p}) = ${k}√${p}.`,
        ];
      },
      () => {
        const a = R(2, 8),
          b = pick([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== a)),
          ans = String(a - b);
        return [
          `Expand (√${a} + √${b})(√${a} − √${b}).`,
          ans,
          wrongsFrom(ans, [
            String(a + b),
            String(b - a),
            `√${Math.abs(a - b)}`,
            String(a * b),
            String(a + b + 1),
          ]),
          `Use (√a + √b)(√a − √b) = a − b, so the answer is ${m(a - b)}.`,
        ];
      },
      () => {
        const [a, b] = pick([
            [3, 2],
            [5, 4],
            [6, 5],
            [8, 7],
            [11, 10],
          ]),
          ans = `√${a} − √${b}`;
        return [
          `Simplify 1/(√${a} + √${b}).`,
          ans,
          wrongsFrom(ans, [`√${a} + √${b}`, `√${a} − ${b}`, `1/(√${a} − √${b})`, `√${b} − √${a}`]),
          `Multiply top and bottom by √${a} − √${b}. The denominator is ${a} − ${b} = 1.`,
        ];
      },
    ],
    trap: "Adding surds like numbers: √2 + √3 is not √5.",
    why: "Surds appear in exact answers in trigonometry and coordinate geometry.",
    check: "Square your simplified surd to see if it gives the original number.",
    plain: "Surds are roots that do not simplify to a whole number.",
    steps: [
      ["6/√3 = 2√3", "Multiply top and bottom by √3."],
      ["√12 = 2√3", "Take out the square factor 4."],
      ["4√3", "Both terms are like surds, so add them."],
    ],
    icon: "√",
    law: "Roots of products and quotients split: √(ab) = √a√b. Roots of sums do not.",
    hint: "Look for a square factor under the root, or multiply by the conjugate.",
    companion: [
      "Surds and rationalising",
      "Three worked surd simplifications",
      '<text x="160" y="58" text-anchor="middle">√50 = √(25 × 2) = 5√2</text><text x="160" y="102" text-anchor="middle">6/√3 = 6√3/3 = 2√3</text><text x="160" y="146" text-anchor="middle">1/(√5 − 2) = √5 + 2</text><text x="160" y="180" text-anchor="middle">Square the answer to check it</text>',
      "Take out square factors, and multiply by the conjugate to remove a surd from a denominator.",
      [
        ["Simplify √18.", "3√2, because 18 = 9 × 2."],
        ["Rationalise 2/√5.", "2√5/5."],
      ],
    ],
  },
  {
    name: "The coordinate plane",
    course: "A + X",
    ideas: [
      "Distance d = √((x₂ − x₁)² + (y₂ − y₁)²); midpoint is the average of the coordinates.",
      "Gradient m = (y₂ − y₁)/(x₂ − x₁). Parallel lines have equal gradients; perpendicular gradients multiply to −1.",
      "Point-gradient form: y − y₁ = m(x − x₁).",
    ],
    workedQ: "Find the equation of the line through (2, 3) and (4, −1).",
    workedSteps: ["Gradient = (−1 − 3)/(4 − 2) = −2", "y − 3 = −2(x − 2)", "y = −2x + 7"],
    gens: [
      () => {
        const x1 = R(-4, 4),
          y1 = R(-4, 4),
          dx = pick([2, 4, 6]),
          dy = pick([2, 4, 6]),
          x2 = x1 + dx,
          y2 = y1 + dy,
          mx = x1 + dx / 2,
          my = y1 + dy / 2,
          ans = `(${m(mx)}, ${m(my)})`;
        return [
          `Find the midpoint of (${m(x1)}, ${m(y1)}) and (${m(x2)}, ${m(y2)}).`,
          ans,
          wrongsFrom(ans, [
            `(${m(mx + 1)}, ${m(my)})`,
            `(${m(mx)}, ${m(my + 1)})`,
            `(${m(mx - 1)}, ${m(my - 1)})`,
            `(${m(x2)}, ${m(y2)})`,
          ]),
          `Average the coordinates: ${ans}.`,
        ];
      },
      () => {
        const x1 = R(-4, 2),
          dx = R(1, 5),
          y1 = R(-4, 3),
          dy = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]),
          x2 = x1 + dx,
          y2 = y1 + dy,
          ans = m(fr(dy, dx));
        return [
          `Find the gradient of the line through (${m(x1)}, ${m(y1)}) and (${m(x2)}, ${m(y2)}).`,
          ans,
          wrongsFrom(ans, [
            m(fr(-dy, dx)),
            m(fr(dy, dx + 1)),
            m(fr(dx, dy)),
            m(fr(dy + 1, dx)),
            m(fr(dy, dx + 2)),
            m(dy + dx),
          ]),
          `m = (${m(dy)})/(${m(dx)}) = ${ans}.`,
        ];
      },
      () => {
        const slope = pick([-3, -2, -1, 1, 2, 3]),
          px = R(-3, 3),
          py = R(-4, 4),
          c = py - slope * px,
          ans = lineEq(slope, c);
        return [
          `Find the equation of the line with gradient ${m(slope)} through (${m(px)}, ${m(py)}).`,
          ans,
          wrongsFrom(ans, [
            lineEq(-slope, c),
            lineEq(slope, c + 1),
            lineEq(slope, c - 1),
            lineEq(slope, py + slope * px),
            lineEq(-slope, py + slope * px),
          ]),
          `Put (${m(px)}, ${m(py)}) into y = mx + c. c = ${m(c)}.`,
        ];
      },
    ],
    trap: "Dividing the change in x by the change in y when finding a gradient.",
    why: "Coordinate geometry links algebra to graphs and to the geometry of lines and shapes.",
    check: "Put the given point back into your line equation.",
    plain: "Coordinates describe points, and formulas describe the lines and lengths between them.",
    steps: [
      ["m = (−1 − 3)/(4 − 2) = −2", "Find the gradient first."],
      ["y − 3 = −2(x − 2)", "Use point-gradient form with the point (2, 3)."],
      ["y = −2x + 7", "Expand and simplify."],
    ],
    icon: "AB",
    law: "Distance comes from Pythagoras, and the midpoint averages the two endpoints.",
    hint: "Draw a sketch and label the points before you calculate.",
    companion: [
      "Gradient between two points",
      "Axes with a line through two points",
      '<path class="ax" d="M40 160H290M40 20V160"/><path class="main" d="M70 140L250 50"/><circle cx="70" cy="140" r="4"/><circle cx="250" cy="50" r="4"/><text x="60" y="175">(1, 1)</text><text x="245" y="40">(4, 3)</text><text x="160" y="180" text-anchor="middle">Gradient = (3 − 1)/(4 − 1) = 2/3</text>',
      "Rise over run gives the gradient. The midpoint is the average of the two endpoints.",
      [
        ["Find the midpoint of (1, 1) and (4, 3).", "(2.5, 2)."],
        ["Find the gradient of the line through (1, 1) and (4, 3).", "2/3."],
      ],
    ],
  },
  {
    name: "Further rates",
    course: "X",
    ideas: [
      "Related rates: differentiate the link between the variables, then multiply by dx/dt or dr/dt.",
      "Exponential growth and decay: N = A eᵏᵗ, with k > 0 for growth and k < 0 for decay.",
      "Modified natural growth: N = B + A eᵏᵗ approaches the limit B as t → ∞ when k < 0.",
    ],
    workedQ: "A cube has side s and volume V = s³. Find dV/dt when s = 4 and ds/dt = 0.5.",
    workedSteps: [
      "dV/ds = 3s²",
      "dV/dt = 3s² ds/dt",
      "= 3(16)(0.5) = 24 cubic units per unit time",
    ],
    gens: [
      () => {
        const kt = pick([1, 2, 3, 4, 5]),
          P = R(2, 20) * 10,
          ans = (kt * P) / 10,
          k = kt / 10;
        return [
          `A population P grows with dP/dt = ${k}P. When P = ${P}, find dP/dt.`,
          ans,
          wrongsFrom(ans, [P, k, ans + P, ans + 1, P / 10]),
          `dP/dt = ${k} × ${P} = ${ans}.`,
        ];
      },
      () => {
        const r = R(1, 5),
          s = R(2, 9),
          ans = 2 * s * r;
        return [
          `The side x of a square grows at ${r} cm/s. Find dA/dt when x = ${s} cm.`,
          ans,
          wrongsFrom(ans, [s * r, 2 * s, s * s * r, 2 * r, ans + 1, ans + 2, 2 * s + 1]),
          `A = x², so dA/dt = 2x dx/dt = 2(${s})(${r}) = ${ans}.`,
        ];
      },
      () => {
        const rr = R(2, 6),
          ans = `${2 * rr * rr}π`;
        return [
          `A sphere has radius r cm and dr/dt = 1/2 cm/s. Find dV/dt when r = ${rr} cm, in terms of π.`,
          ans,
          wrongsFrom(ans, [
            `${4 * rr * rr}π`,
            `${rr * rr}π`,
            `${2 * rr}π`,
            `${rr * rr * rr}π`,
            `${6 * rr * rr}π`,
            `${2 * rr * rr + 1}π`,
          ]),
          `V = (4/3)πr³, so dV/dr = 4πr². dV/dt = 4πr² × 1/2 = 2πr² = ${ans}.`,
        ];
      },
    ],
    trap: "Forgetting to multiply by dx/dt in a related-rates problem.",
    why: "Rates link calculus to real changes in time, such as growth, cooling and moving shapes.",
    check: "Check the sign: growth and decay answers must have the correct sign.",
    plain: "A rate tells how fast one quantity changes as time passes.",
    steps: [
      ["V = s³", "Write the link between the variables."],
      ["dV/ds = 3s²", "Differentiate with respect to the side length."],
      ["dV/dt = 3s² ds/dt = 3(16)(0.5) = 24", "Multiply by ds/dt and substitute."],
    ],
    icon: "dr",
    law: "The chain rule links the rates of two related quantities: dV/dt = dV/ds × ds/dt.",
    hint: "Write the formula that links the quantities, then differentiate with respect to time.",
    companion: [
      "Exponential growth",
      "Axes with an increasing exponential curve",
      '<path class="ax" d="M30 160H300M30 20V160"/><path class="main" d="M35 155Q160 150 280 30"/><text x="160" y="183" text-anchor="middle">N = Ae^(kt), dN/dt = kN</text>',
      "For exponential growth, the rate is proportional to the amount present. The curve gets steeper as N grows.",
      [
        ["N = 40e^(0.2t). Find dN/dt at t = 0.", "0.2 × 40 = 8."],
        ["If dN/dt = 0.3N and N = 50, find dN/dt.", "15."],
      ],
    ],
  },
  {
    name: "Discrete probability distributions",
    course: "A",
    ideas: [
      "A discrete probability distribution lists each value x and its probability P(X = x). All probabilities add to 1.",
      "Expected value E(X) = Σ x P(X = x).",
      "Variance Var(X) = E(X²) − [E(X)]². Standard deviation σ = √Var(X).",
    ],
    workedQ: "X takes values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find E(X).",
    workedSteps: ["E(X) = 0(0.2) + 1(0.5) + 2(0.3)", "= 0 + 0.5 + 0.6", "= 1.1"],
    gens: [
      () => {
        const a = R(1, 4),
          b = R(1, 4),
          c = 10 - a - b,
          ans = String(c / 10);
        return [
          `A random variable X takes values 0, 1, 2 with P(0) = 0.${a}, P(1) = 0.${b} and P(2) = p. Find p.`,
          ans,
          wrongsFrom(
            ans,
            [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((q) => String(q)),
          ),
          `Probabilities add to 1, so p = 1 − 0.${a} − 0.${b} = ${ans}.`,
        ];
      },
      () => {
        const a = R(1, 4),
          b = R(1, 5),
          c = 10 - a - b,
          ansT = b + 2 * c,
          dec = (t) => (t / 10).toFixed(1),
          ans = dec(ansT);
        return [
          `X takes values 0, 1, 2 with probabilities 0.${a}, 0.${b} and 0.${c}. Find E(X).`,
          ans,
          wrongsFrom(ans, [dec(ansT + 1), dec(ansT - 1), dec(ansT + 2), dec(ansT - 2), "1.0"]),
          `E(X) = 0(${dec(10 * a)}) + 1(${dec(10 * b)}) + 2(${dec(10 * c)}) = ${ans}.`,
        ];
      },
      () => {
        const pt = pick([2, 3, 4, 5, 6, 7, 8]),
          p = pt / 10,
          ans = ((pt * (10 - pt)) / 100).toFixed(2);
        return [
          `X takes the value 1 with probability ${p} and 0 otherwise. Find Var(X).`,
          ans,
          wrongsFrom(ans, [
            (p * p).toFixed(2),
            (1 - p).toFixed(2),
            p.toFixed(2),
            ((pt * (10 - pt)) / 10).toFixed(2),
            ((pt * (10 - pt)) / 100 + 0.01).toFixed(2),
          ]),
          `Var(X) = p(1 − p) = ${p} × ${(1 - p).toFixed(1)} = ${ans}.`,
        ];
      },
    ],
    trap: "Forgetting to square E(X) when using Var(X) = E(X²) − [E(X)]².",
    why: "Expected value and spread describe random outcomes in games, finance and science.",
    check: "Check that all probabilities add to 1.",
    plain: "A probability distribution gives each value of a random quantity and its chance.",
    steps: [
      ["E(X) = 0(0.2) + 1(0.5) + 2(0.3)", "Multiply each value by its probability."],
      ["E(X) = 1.1", "Add the results."],
    ],
    icon: "µ",
    law: "Expected value is a weighted average, and the probabilities always add to 1.",
    hint: "Write the values in a table with their probabilities first.",
    companion: [
      "A discrete probability distribution",
      "Bar chart of the values 0, 1 and 2 with their probabilities",
      '<path class="ax" d="M40 160H290"/><rect x="80" y="100" width="40" height="60" rx="4" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="150" y="70" width="40" height="90" rx="4" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="220" y="120" width="40" height="40" rx="4" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><text x="100" y="180" text-anchor="middle">0</text><text x="170" y="180" text-anchor="middle">1</text><text x="240" y="180" text-anchor="middle">2</text><text x="160" y="30" text-anchor="middle">E(X) = Σ x P(X = x)</text>',
      "Each bar is one value of X. Its height is the probability. The bars must add to probability 1.",
      [
        ["X takes 0 and 1 with probabilities 0.3 and 0.7. Find E(X).", "0.7."],
        ["Find Var(X) for X = 1 with probability 0.7 and 0 otherwise.", "0.21."],
      ],
    ],
  },
];

export function addYear11Extras(course) {
  const lessons = { ...lessonsA, ...lessonsB };
  Object.keys(lessons).forEach((i) => {
    (course.LESSONS[i] ||= []).push(...lessons[i]);
  });
  newTopics.forEach((t) => {
    const i = course.M.length;
    course.M.push([t.name, t.course, t.ideas, t.workedQ, t.workedSteps, t.gens.map((f) => [f])]);
    course.TRAP.push(t.trap);
    course.WHY.push(t.why);
    course.CHECK.push(t.check);
    course.PLAIN.push(t.plain);
    course.STEPS.push(t.steps);
    course.ICON.push(t.icon);
    course.LAW.push(t.law);
    course.HINT.push(t.hint);
    if (t.companion) (course.COMPANION[11] ||= {})[i] = [t.companion];
  });
}
