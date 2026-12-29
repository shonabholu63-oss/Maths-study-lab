// Year 12 Maths Advanced + Extension 1 content: topics, generators, lessons, exam questions and visuals.
import { R, pick, fr, m } from "../lib/shared.js";
import { X, Y, path, plot, AX } from "../lib/graph.js";
import { el, sl } from "../lib/ui.js";
import Y11 from "./year11.js";

const areaViz = (c) => {
  const d = plot(c),
    info = el("p", "", 0, c),
    f = (x) => x * x;
  const up = (a) => {
    let p = `<path style="fill:var(--line);opacity:.22;stroke:none" d="M${X(0)} ${Y(0)}`;
    for (let x = 0; x <= a + 1e-9; x += 0.05) p += `L${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`;
    p += `L${X(a).toFixed(1)} ${Y(0)}Z`;
    d(path(f, "main") + p + `<path class="t" d="M${X(a)} ${Y(0)}V${Y(f(a))}"/>`);
    info.textContent = `Area under y = x² from 0 to a = ${a}: exact a³/3 = ${(a ** 3 / 3).toFixed(3)}.`;
  };
  sl(c, "a", 0, 2.5, 0.5, 1.5, up);
  up(1.5);
};
const Y12 = {
  M: [
    [
      "Differential Calculus",
      "A",
      [
        "d/dx sin x = cos x and d/dx cos x = −sin x.",
        "d/dx eˣ = eˣ, d/dx ln x = 1/x for x > 0.",
        "Stationary points have f′(x) = 0; the sign of f″ classifies them.",
      ],
      "Find the gradient of y = e^(2x) sin x at x = 0.",
      [
        [
          "Use the product rule: u = e^(2x), v = sin x",
          "Two functions multiplied means the product rule.",
        ],
        ["y′ = e^(2x)(2 sin x + cos x)", "u′v + uv′: 2e^(2x) sin x + e^(2x) cos x."],
        ["At x = 0: 1 × (0 + 1) = 1", "e⁰ = 1, sin 0 = 0 and cos 0 = 1."],
      ],
      [
        [
          () => {
            const a = R(2, 6);
            return [
              `Differentiate y = ${a} sin x`,
              `${a} cos x`,
              [`−${a} cos x`, `${a} sin x`, "cos x"],
              "The derivative of sin x is cos x.",
            ];
          },
          () => {
            const a = R(2, 6);
            return [
              `Differentiate y = ${a}e^x`,
              `${a}e^x`,
              [`${a}xe^x`, "e^x", `${a}e^(x-1)`],
              "The derivative of eˣ is eˣ.",
            ];
          },
        ],
        [
          () => [
            "Differentiate y = x ln x",
            "ln x + 1",
            ["1", "ln x", "1/x"],
            "Product rule: 1 × ln x + x × 1/x = ln x + 1.",
          ],
          () => [
            "Differentiate y = e^x cos x",
            "e^x(cos x − sin x)",
            ["e^x(cos x + sin x)", "e^x(sin x − cos x)", "−e^x sin x"],
            "u′v + uv′ = e^x cos x − e^x sin x.",
          ],
        ],
        [
          () => [
            "Find the stationary points of y = x²e^x",
            "x = 0 or x = −2",
            ["x = 0 or x = 2", "x = −2 only", "x = 0 only"],
            "y′ = e^x(x² + 2x) = x(x + 2)e^x.|Set y′ = 0: x = 0 or x = −2.",
          ],
          () => [
            "Find the second derivative of y = x e^(2x)",
            "4(x + 1)e^(2x)",
            ["4e^(2x)", "4x e^(2x)", "(4x + 2)e^(2x)"],
            "y′ = (1 + 2x)e^(2x).|y″ = 2e^(2x) + 2(1 + 2x)e^(2x)|= (4 + 4x)e^(2x).",
          ],
        ],
      ],
    ],
    [
      "Integral Calculus",
      "A",
      [
        "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C for n ≠ −1.",
        "Definite integral: ∫ₐᵇ f(x) dx = F(b) − F(a).",
        "Area under a curve is ∫ |f(x)| dx. Trapezoidal rule: h/2 [first + last + 2(each middle)].",
      ],
      "Find the area under y = x² from x = 0 to x = 3.",
      [
        ["∫₀³ x² dx = [x³/3]₀³", "The antiderivative of x² is x³/3."],
        ["= 27/3 − 0", "Substitute the limits."],
        ["= 9 square units", "Area is positive."],
      ],
      [
        [
          () => {
            const a = R(2, 6),
              n = R(1, 4);
            return [
              `Find ∫ ${a}x^${n} dx`,
              `${a}x^${n + 1}/${n + 1} + C`,
              [`${a}x^${n + 1} + C`, `${a}x^${n}/${n} + C`, `${a * (n + 1)}x^${n + 1} + C`],
              `Add 1 to the power, then divide by ${n + 1}.`,
            ];
          },
          () => {
            const b = R(2, 9);
            return [
              `Find ∫ ${b} dx`,
              `${b}x + C`,
              [`${b} + C`, `${b}x²/2 + C`, "C"],
              "The integral of a constant is the constant times x.",
            ];
          },
        ],
        [
          () => {
            const a = R(1, 5),
              b = R(2, 6);
            return [
              `Evaluate ∫₁^${b} ${a}x dx`,
              (a * (b * b - 1)) / 2,
              [a * (b * b - 1), (a * (b * b + 1)) / 2, a * b],
              `The antiderivative is ${a}x²/2. Substitute ${b} and 1.`,
            ];
          },
          () => {
            const a = pick([3, 6, 9]),
              c = R(2, 5),
              v = (a * c ** 3) / 3;
            return [
              `Evaluate ∫₀^${c} ${a}x² dx`,
              v,
              [a * c ** 3, (a * c ** 3) / 2, v + c],
              `The antiderivative is ${a}x³/3. Substitute ${c} and 0.`,
            ];
          },
        ],
        [
          () => {
            const a = pick([2, 4, 6, 8]),
              v = (a * a) / 2 + a;
            return [
              `Evaluate ∫₀^${a} (x + 1) dx`,
              v,
              [(a * a) / 2, a * a + a, v + 1],
              `The antiderivative is x²/2 + x. Substitute ${a}.`,
            ];
          },
          () => [
            "Evaluate ∫₀^π sin x dx",
            "2",
            ["0", "−2", "π"],
            "The antiderivative is −cos x.|[−cos x]₀^π = −(−1) − (−1) = 2.",
          ],
        ],
      ],
    ],
    [
      "Sequences and Series",
      "A",
      [
        "Arithmetic: aₙ = a + (n − 1)d and Sₙ = n/2 (2a + (n − 1)d).",
        "Geometric: aₙ = a rⁿ⁻¹ and Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1.",
        "A limiting sum exists only when |r| < 1: S∞ = a/(1 − r).",
      ],
      "Find the sum of the first 10 terms of 3, 7, 11, …",
      [
        ["a = 3, d = 4", "Differences are all 4."],
        ["S₁₀ = 10/2 (2×3 + 9×4)", "Use Sₙ = n/2 (2a + (n − 1)d)."],
        ["= 5(6 + 36) = 210", "Simplify inside the bracket, then multiply."],
      ],
      [
        [
          () => {
            const a = R(2, 9),
              d = R(2, 6),
              n = R(5, 12);
            return [
              `The nth term of an AP is aₙ = a + (n − 1)d. Find the ${n}th term when a = ${a} and d = ${d}.`,
              a + (n - 1) * d,
              [a + n * d, a + (n - 2) * d, a * n + (n - 1) * d],
              `Use a + (n − 1)d with n = ${n}.`,
            ];
          },
          () => {
            const a = R(2, 5),
              r = R(2, 3);
            return [
              `Find the 4th term of the GP with first term ${a} and common ratio ${r}.`,
              a * r ** 3,
              [a * r * r, a * r ** 4, a * r * r + a],
              `a₄ = a r³ = ${a} × ${r}³.`,
            ];
          },
        ],
        [
          () => {
            const a = R(1, 6),
              d = R(1, 5),
              n = R(6, 12);
            return [
              `Find the sum of the first ${n} terms of the AP with a = ${a} and d = ${d}.`,
              (n * (2 * a + (n - 1) * d)) / 2,
              [n * (2 * a + (n - 1) * d), n * (a + (n - 1) * d), (n * (a + (n - 1) * d)) / 2],
              "Use Sₙ = n/2 (2a + (n − 1)d).",
            ];
          },
          () => {
            const a = R(1, 4),
              r = pick([2, 3]),
              n = R(3, 5);
            return [
              `Find the sum of the first ${n} terms of the GP with a = ${a} and r = ${r}.`,
              (a * (r ** n - 1)) / (r - 1),
              [(r * a * (r ** n - 1)) / (r - 1), a * r ** n, (a * (r ** (n - 1) - 1)) / (r - 1)],
              "Use Sₙ = a(rⁿ − 1)/(r − 1).",
            ];
          },
        ],
        [
          () => {
            const a = R(2, 9);
            return [
              `Find the limiting sum of the GP with first term ${a} and common ratio 1/2.`,
              2 * a,
              [a, fr(a, 2), m(-2 * a)],
              `S∞ = a/(1 − r) = ${a}/(1 − 1/2) = ${2 * a}.`,
            ];
          },
          () => [
            "For which values of x does 1 + x + x² + … have a limiting sum?",
            "−1 < x < 1",
            ["x > 1 or x < −1", "0 < x < 1", "x > −1"],
            "A limiting sum needs |x| < 1.",
          ],
        ],
      ],
    ],
    [
      "Random Variables and the Normal Distribution",
      "A",
      [
        "The normal curve is bell-shaped with mean μ and standard deviation σ.",
        "About 68% lies within 1σ, 95% within 2σ, 99.7% within 3σ.",
        "z-scores standardise: z = (x − μ)/σ.",
      ],
      "A test is normal with mean 60 and standard deviation 8. What percentage score above 68?",
      [
        ["z = (68 − 60)/8 = 1", "Standardise the score."],
        ["P(Z > 1) = (1 − 0.68)/2", "About 68% lies within 1 standard deviation."],
        ["≈ 16%", "Half of the remaining 32%."],
      ],
      [
        [
          () => {
            const k = pick([1, 2, 3, -1, -2]),
              mu = R(40, 80),
              sd = R(2, 10);
            return [
              `Scores are normal with mean ${mu} and standard deviation ${sd}. Find the z-score of ${mu + k * sd}.`,
              m(k),
              [m(k + 1), m(k - 1), m(-k)],
              "Use z = (x − μ)/σ.",
            ];
          },
          () => {
            const mu = R(40, 80),
              sd = R(2, 10);
            return [
              `A normal distribution has mean ${mu} and standard deviation ${sd}. What is its median?`,
              mu,
              [mu + sd, mu - sd, sd],
              "The normal curve is symmetric about the mean.",
            ];
          },
        ],
        [
          () => [
            "For a normal distribution, about what percentage of scores lies within one standard deviation of the mean?",
            "about 68%",
            ["about 95%", "about 99.7%", "about 50%"],
            "About 68% lies within 1σ.",
          ],
          () => {
            const L = [
                ["above μ + σ", "about 16%", ["about 32%", "about 84%", "about 2.5%"]],
                ["below μ − 2σ", "about 2.5%", ["about 5%", "about 16%", "about 95%"]],
                ["between μ − σ and μ + σ", "about 68%", ["about 95%", "about 50%", "about 34%"]],
              ],
              p = pick(L);
            return [
              `For a normal distribution, the percentage of scores ${p[0]} is`,
              p[1],
              p[2],
              "Use the 68–95–99.7 rule and symmetry.",
            ];
          },
        ],
        [
          () => [
            "For a normal distribution, P(X < μ + 2σ) is about",
            "97.5%",
            ["95%", "84%", "99.85%"],
            "95% lies within 2σ, so 2.5% is above μ + 2σ.",
          ],
          () => {
            const mu = R(40, 80),
              sd = R(2, 10);
            return [
              `A normal distribution has mean ${mu} and standard deviation ${sd}. What cut-off score has about 16% of scores above it?`,
              mu + sd,
              [mu + 2 * sd, mu - sd, mu + 3 * sd],
              "About 16% lies above μ + σ.",
            ];
          },
        ],
      ],
    ],
    [
      "Extension 1: Further Calculus",
      "X",
      [
        "d/dx sin⁻¹x = 1/√(1 − x²) and d/dx tan⁻¹x = 1/(1 + x²).",
        "Integration by substitution reverses the chain rule.",
        "Rates of change link quantities: dV/dt = dV/dr × dr/dt.",
      ],
      "Find d/dx tan⁻¹(3x).",
      [
        ["u = 3x, so u′ = 3", "Chain rule with u inside tan⁻¹."],
        ["d/dx tan⁻¹u = u′/(1 + u²)", "The standard inverse tangent rule."],
        ["= 3/(1 + 9x²)", "Substitute u = 3x."],
      ],
      [
        [
          () => {
            const a = R(2, 6);
            return [
              `Differentiate y = tan⁻¹(${a}x)`,
              `${a}/(1 + ${a * a}x²)`,
              [`1/(1 + ${a * a}x²)`, `${a}/(1 + ${a}x²)`, `−${a}/(1 + ${a * a}x²)`],
              "u = ax, so u′/(1 + u²).",
            ];
          },
          () => {
            const a = R(2, 6);
            return [
              `Differentiate y = sin⁻¹(${a}x)`,
              `${a}/√(1 − ${a * a}x²)`,
              [`1/√(1 − ${a * a}x²)`, `${a}/√(1 + ${a * a}x²)`, `−${a}/√(1 − ${a * a}x²)`],
              "u = ax, so u′/√(1 − u²).",
            ];
          },
        ],
        [
          () => [
            "Differentiate y = x tan⁻¹x",
            "tan⁻¹x + x/(1 + x²)",
            ["tan⁻¹x", "1/(1 + x²)", "x/(1 + x²)"],
            "Product rule: 1 × tan⁻¹x + x × 1/(1 + x²).",
          ],
          () => {
            const k = pick([3, 5]);
            let r = R(2, 6);
            if (r === k) r = r === 6 ? 2 : r + 1;
            return [
              `A balloon's radius grows at ${k} cm/s. V = 4/3 πr³. Find dV/dt when r = ${r} cm.`,
              4 * k * r * r + "π",
              [4 * r * r + "π", 4 * r * r * r + "π", 2 * k * r * r + "π"],
              `dV/dr = 4πr² = ${4 * r * r}π. Multiply by dr/dt = ${k}.`,
            ];
          },
        ],
        [
          () => [
            "Differentiate y = ln(cos x)",
            "−tan x",
            ["tan x", "−cot x", "−sin x"],
            "Chain rule: (1/cos x) × (−sin x) = −tan x.",
          ],
          () => {
            const a = R(2, 6);
            return [
              `Differentiate y = sin⁻¹(x/${a})`,
              `1/√(${a * a} − x²)`,
              [`1/√(${a * a} + x²)`, `${a}/√(${a * a} − x²)`, `1/√(1 − ${a * a}x²)`],
              `u = x/${a}, so u′ = 1/${a}. Combine with √(1 − x²/${a * a}).`,
            ];
          },
        ],
      ],
    ],
    [
      "Extension 1: Trigonometric Functions",
      "X",
      [
        "sin⁻¹x, cos⁻¹x and tan⁻¹x give angles. Their ranges are [−π/2, π/2], [0, π] and (−π/2, π/2).",
        "Solve trig equations by finding the related angle, then every solution in the range.",
        "For sin 2x = k, solve for 2x over double the range, then divide by 2.",
      ],
      "Solve sin 2x = 1/2 for 0 ≤ x ≤ 2π.",
      [
        ["2x = π/6, 5π/6, 13π/6, 17π/6", "Sine is ½ at these angles in 0 ≤ 2x ≤ 4π."],
        ["x = π/12, 5π/12, 13π/12, 17π/12", "Divide every angle by 2."],
        ["All four fit 0 ≤ x ≤ 2π", "No solutions are lost."],
      ],
      [
        [
          () => {
            const L = [
                ["sin⁻¹(1/2)", "π/6"],
                ["cos⁻¹(1/2)", "π/3"],
                ["tan⁻¹(1)", "π/4"],
                ["sin⁻¹(√3/2)", "π/3"],
                ["cos⁻¹(√2/2)", "π/4"],
                ["tan⁻¹(√3)", "π/3"],
                ["sin⁻¹(−1/2)", "−π/6"],
              ],
              p = pick(L);
            return [
              `Find ${p[0]} in radians.`,
              p[1],
              ["π/6", "π/3", "π/4", "π/2", "−π/6"].filter((v) => v !== p[1]).slice(0, 3),
              "Which angle has this exact value?",
            ];
          },
          () => [
            "State the range of sin⁻¹x.",
            "[−π/2, π/2]",
            ["[0, π]", "(−π/2, π/2)", "[−π, π]"],
            "sin⁻¹x gives angles from −π/2 to π/2.",
          ],
        ],
        [
          () => {
            const L = [
                ["sin x = 1/2", "π/6, 5π/6"],
                ["cos x = √3/2", "π/6, 11π/6"],
                ["tan x = √3", "π/3, 4π/3"],
                ["sin x = √3/2", "π/3, 2π/3"],
                ["cos x = −1/2", "2π/3, 4π/3"],
              ],
              P = ["π/6, 5π/6", "π/6, 11π/6", "π/3, 4π/3", "π/3, 2π/3", "2π/3, 4π/3", "π/4, 5π/4"],
              p = pick(L);
            return [
              `Solve ${p[0]} for 0 ≤ x ≤ 2π.`,
              p[1],
              P.filter((v) => v !== p[1]).slice(0, 3),
              "Find the related angle, then use ASTC.",
            ];
          },
          () => [
            "How many solutions does cos x = 1/2 have for 0 ≤ x ≤ 2π?",
            "2",
            ["1", "3", "4"],
            "Cosine is 1/2 in quadrants 1 and 4.",
          ],
        ],
        [
          () => [
            "Solve sin 2x = 1/2 for 0 ≤ x ≤ 2π.",
            "π/12, 5π/12, 13π/12, 17π/12",
            ["π/6, 5π/6", "π/12, 5π/12", "π/6, 5π/6, 13π/6, 17π/6"],
            "2x = π/6, 5π/6, 13π/6, 17π/6.|Divide each by 2.",
          ],
          () => [
            "Differentiate y = cos⁻¹(2x).",
            "−2/√(1 − 4x²)",
            ["2/√(1 − 4x²)", "−2/√(4x² − 1)", "−1/√(1 − 4x²)"],
            "u = 2x, so −u′/√(1 − u²).",
          ],
        ],
      ],
    ],
  ],
  TRAP: [
    "Forgetting the chain rule when the inside is not just x.",
    "Leaving out + C in an indefinite integral, or dropping the sign for area below the axis.",
    "Using S∞ = a/(1 − r) when |r| ≥ 1.",
    "Adding standard deviations instead of finding z-scores.",
    "Forgetting the inside derivative in inverse tan or inverse sin.",
    "Stopping at the calculator angle and missing solutions in the range.",
  ],
  WHY: [
    "Leads to curve sketching and optimisation in the HSC.",
    "Area questions link to the trapezoidal rule and Ext 1.",
    "Financial maths and growth problems use these formulas.",
    "Needed for sampling and confidence intervals later.",
    "Ext 1 questions often combine this with trig and logs.",
    "The Ext 1 paper leans on exact values and general solutions.",
  ],
  CHECK: [
    "Differentiate your answer to get back the original.",
    "Differentiate your primitive to check it.",
    "Test n = 1 and n = 2 in your formula.",
    "Check that probabilities are between 0 and 1.",
    "Try x = 0 in your derivative and compare with the rule.",
    "Substitute your solution back into the equation.",
  ],
  PLAIN: [
    "A derivative measures how fast a quantity changes.",
    "Integration adds up many tiny pieces to get a total or an area.",
    "Sequences follow a pattern; series add the terms.",
    "Probability models describe uncertain outcomes with numbers.",
    "Ext 1 calculus extends the rules to inverse trig, rates and logarithms.",
    "Ext 1 trig works with inverse functions and general solutions.",
  ],
  KEY: {
    0: "f′(x) is the derivative. f″(x) is the second derivative.",
    1: "∫ f(x) dx is the antiderivative. Add + C.",
    2: "a is the first term, d the common difference, r the common ratio.",
  },
  STEPS: [
    [
      ["Use the product rule", "e^(2x) and sin x are multiplied."],
      ["y′ = 2e^(2x) sin x + e^(2x) cos x", "e^(2x) differentiates to 2e^(2x), sin x to cos x."],
      ["At x = 0: y′ = 1", "e⁰ = 1, sin 0 = 0, cos 0 = 1."],
    ],
    [
      ["∫₀³ x² dx = [x³/3]₀³", "The antiderivative of x² is x³/3."],
      ["= 27/3 − 0", "Substitute the limits."],
      ["= 9 square units", "Area is positive."],
    ],
    [
      ["a = 3, d = 4", "Differences are all 4."],
      ["S₁₀ = 10/2 (2×3 + 9×4)", "Use Sₙ = n/2 (2a + (n − 1)d)."],
      ["= 5(6 + 36) = 210", "Simplify inside the bracket, then multiply."],
    ],
    [
      ["z = (68 − 60)/8 = 1", "Standardise the score."],
      ["P(Z > 1) = (1 − 0.68)/2", "About 68% lies within 1 standard deviation."],
      ["≈ 16%", "Half of the remaining 32%."],
    ],
    [
      ["u = 3x, so u′ = 3", "Chain rule with u inside tan⁻¹."],
      ["d/dx tan⁻¹u = u′/(1 + u²)", "The standard inverse tangent rule."],
      ["= 3/(1 + 9x²)", "Substitute u = 3x."],
    ],
    [
      ["2x = π/6, 5π/6, 13π/6, 17π/6", "Sine is ½ at these angles in 0 ≤ 2x ≤ 4π."],
      ["x = π/12, 5π/12, 13π/12, 17π/12", "Divide every angle by 2."],
      ["All four fit 0 ≤ x ≤ 2π", "No solutions are lost."],
    ],
  ],
  HINT: [
    "Name the rule first: power, product, chain or quotient.",
    "What is the antiderivative of each term?",
    "Does order matter here, or is there a common ratio?",
    "Draw the bell curve and mark the z-score.",
    "Write the inside function as u, then differentiate u.",
    "Find the related angle first, then use the quadrant.",
  ],
  ICON: ["d/dx", "∫", "Σ", "μ", "tan⁻¹", "2x"],
  LAW: [
    "The derivative is a limit of gradients, so the rules follow from the definition.",
    "Integration reverses differentiation, so F′(x) = f(x).",
    "Each term adds a fixed amount or multiplies by a fixed ratio.",
    "Standardising converts any normal curve to the same z-curve.",
    "The chain rule applied to inverse functions gives these derivative rules.",
    "Periodic curves repeat, so each related angle gives another solution.",
  ],
  SYM: [
    "d/dx",
    "f″(x)",
    "∫",
    "Σ",
    "aₙ",
    "r",
    "eˣ",
    "ln x",
    "sin⁻¹x",
    "tan⁻¹x",
    "μ",
    "σ",
    "z",
    "P(A|B)",
    "(1 + x)ⁿ",
  ],
  CURVES: [
    (x) => (x * x * x) / 4,
    (x) => Math.cos(x * Math.PI * 2),
    (x) => (Math.abs(x) < 0.16 ? NaN : -0.16 / x),
  ],
  GR: [],
  VIZ: { 0: Y11.VIZ[7], 1: areaViz },
  LESSONS: {
    0: [
      [
        "Differentiating sin, cos, tan",
        "Trig derivatives follow a pattern you can learn.",
        "d/dx sin x = cos x, d/dx cos x = −sin x.",
        "Mixing the signs: the derivative of cos x has a minus.",
        [["Differentiate y = sin x + x", "y′ = cos x + 1~Derivative of x is 1."]],
        ["Differentiate y = cos x.", "−sin x", ["sin x", "−cos x", "cos x"]],
      ],
      [
        "Stationary points and the second derivative",
        "Stationary points are where the curve is flat.",
        "Solve f′(x) = 0. If f″(x) > 0 it is a minimum; if f″(x) < 0 it is a maximum.",
        "Assuming every stationary point is a minimum.",
        [
          [
            "Find the stationary point of y = x² − 4x",
            "y′ = 2x − 4~Differentiate.|2x − 4 = 0, so x = 2~Set the derivative to zero.|y = −4, so (2, −4)~Substitute back.",
          ],
        ],
        ["The stationary point of y = x² − 6x is at", "x = 3", ["x = 0", "x = 6", "x = −3"]],
      ],
    ],
    1: [
      [
        "Finding antiderivatives",
        "Integration reverses differentiation.",
        "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C for n ≠ −1.",
        "Forgetting + C in an indefinite integral.",
        [
          [
            "Find ∫ 6x² dx",
            "xⁿ⁺¹/(n + 1) gives 6x³/3~Add one to the power, divide by the new power.|= 2x³ + C~Simplify and add C.",
          ],
        ],
        ["Find ∫ 4x dx.", "2x² + C", ["4x² + C", "2x + C", "4x + C"]],
      ],
      [
        "Definite integrals and area",
        "A definite integral gives a number, not a function.",
        "∫ₐᵇ f(x) dx = F(b) − F(a).",
        "Dropping the negative sign for area below the axis.",
        [
          [
            "Evaluate ∫₀² 3x² dx",
            "[x³]₀²~The antiderivative of 3x² is x³.|= 8 − 0 = 8~Substitute the limits.",
          ],
        ],
        ["Evaluate ∫₀¹ 2x dx.", "1", ["2", "0", "1/2"]],
      ],
    ],
    2: [
      [
        "Arithmetic sequences",
        "An arithmetic sequence adds the same amount each time.",
        "aₙ = a + (n − 1)d and Sₙ = n/2 (2a + (n − 1)d).",
        "Using n instead of n − 1 for the nth term.",
        [
          [
            "Find the 8th term of 5, 8, 11, …",
            "a = 5, d = 3~Find the first term and difference.|a₈ = 5 + 7 × 3 = 26~Use a + (n − 1)d.",
          ],
        ],
        ["The 5th term of 2, 6, 10, … is", "18", ["20", "16", "22"]],
      ],
      [
        "Geometric sequences and limiting sum",
        "A geometric sequence multiplies by the same ratio each time.",
        "aₙ = a rⁿ⁻¹ and S∞ = a/(1 − r) only when |r| < 1.",
        "Using the limiting sum formula when |r| ≥ 1.",
        [
          [
            "Find the limiting sum of 4 + 2 + 1 + …",
            "a = 4, r = 1/2~Find the first term and ratio.|S∞ = 4 / (1 − 1/2) = 8~Use a/(1 − r).",
          ],
        ],
        ["Limiting sum of 1 + 1/3 + 1/9 + …?", "3/2", ["3", "2/3", "9/2"]],
      ],
    ],
    3: [
      [
        "z-scores and the normal curve",
        "The normal curve is symmetric about the mean.",
        "z = (x − μ)/σ, and about 68% lies within one standard deviation.",
        "Forgetting to divide by σ.",
        [
          [
            "Mean 50, standard deviation 5. Find the z-score of 60.",
            "z = (60 − 50)/5~Use z = (x − μ)/σ.|= 2~60 is two standard deviations above the mean.",
          ],
        ],
        ["Mean 20, standard deviation 4. z-score of 26?", "1.5", ["1.2", "6", "2"]],
      ],
      [
        "Probability and the bell curve",
        "The total area under a normal curve is 1.",
        "Use symmetry: the area beyond z is split evenly between the two tails.",
        "Treating the curve as if it ends at μ ± 2σ.",
        [["What fraction lies above the mean?", "1/2~The curve is symmetric about the mean."]],
        ["About what percentage lies above μ + σ?", "16%", ["32%", "68%", "5%"]],
      ],
    ],
    4: [
      [
        "Inverse trig derivatives",
        "Inverse trig functions have neat derivative rules.",
        "d/dx sin⁻¹x = 1/√(1 − x²) and d/dx tan⁻¹x = 1/(1 + x²).",
        "Dropping the chain rule factor for sin⁻¹(ax) or tan⁻¹(ax).",
        [
          [
            "Differentiate y = tan⁻¹(2x)",
            "u = 2x, u′ = 2~Chain rule.|y′ = 2/(1 + 4x²)~Put u into u′/(1 + u²).",
          ],
        ],
        [
          "Differentiate y = sin⁻¹(3x).",
          "3/√(1 − 9x²)",
          ["1/√(1 − 9x²)", "3/√(1 − 3x²)", "−3/√(1 − 9x²)"],
        ],
      ],
      [
        "Related rates",
        "Related rates problems link two changing quantities.",
        "Chain rule: dV/dt = dV/dr × dr/dt.",
        "Differentiating before writing the relationship between the variables.",
        [
          [
            "A balloon grows at 2 cm/s. Find dV/dt when r = 3, V = 4/3 πr³.",
            "dV/dr = 4πr²~Differentiate V.|= 36π~At r = 3.|dV/dt = 36π × 2 = 72π~Multiply by dr/dt.",
          ],
        ],
        ["If dV/dr = 4πr² and dr/dt = 3, dV/dt at r = 2 is", "48π", ["16π", "24π", "12π"]],
      ],
    ],
    5: [
      [
        "Inverse trigonometric functions",
        "Inverse trig functions give angles.",
        "The range of sin⁻¹x is [−π/2, π/2] and of cos⁻¹x is [0, π].",
        "Thinking sin⁻¹x = 1/sin x.",
        [
          [
            "Find sin⁻¹(1/2)",
            "Which angle has sine 1/2?~Ask the inverse question.|π/6~From the exact values table.",
          ],
        ],
        ["cos⁻¹(1/2) equals", "π/3", ["π/6", "π/4", "2π/3"]],
      ],
      [
        "Solving trig equations with double angles",
        "A double angle can give more solutions in the same range.",
        "For sin 2x = k, solve for 2x over double the range, then divide by 2.",
        "Dividing the range by 2 and losing solutions.",
        [
          [
            "Solve sin 2x = 1/2 for 0 ≤ x ≤ 2π",
            "2x = π/6, 5π/6, 13π/6, 17π/6~Double the range for 2x.|x = π/12, 5π/12, 13π/12, 17π/12~Divide each by 2.",
          ],
        ],
        ["How many solutions has cos 2x = 1/2 for 0 ≤ x ≤ 2π?", "4", ["2", "1", "8"]],
      ],
    ],
  },
  EX: [
    [
      "Differential Calculus",
      "f(x) = x e^(2x).",
      [
        ["Find f′(x).", 2, "f′(x) = e^(2x) + 2x e^(2x)|= (1 + 2x)e^(2x)"],
        ["Find the stationary point.", 2, "(1 + 2x)e^(2x) = 0|x = −1/2"],
        [
          "Classify it using the second derivative.",
          2,
          "f″(x) = (4 + 4x)e^(2x)|f″(−1/2) = 2e^(−1/2) > 0, so it is a local minimum",
        ],
      ],
    ],
    [
      "Integral Calculus",
      "y = x² + 1 for 0 ≤ x ≤ 3.",
      [
        ["Find the exact area under the curve.", 2, "∫₀³ (x² + 1) dx = [x³/3 + x]₀³|= 9 + 3 = 12"],
        [
          "Estimate the area with the trapezoidal rule using 3 subintervals.",
          2,
          "h = 1, values 1, 2, 5, 10|A ≈ 1/2 (1 + 10 + 2(2 + 5))|= 12.5",
        ],
        ["Find the error in the estimate.", 1, "12.5 − 12 = 0.5"],
      ],
    ],
  ],
  EXT: { "Differential Calculus": 0, "Integral Calculus": 1 },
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
        return (
          s +
          '<text x="160" y="16" text-anchor="middle">aₙ = 5 + 3(n − 1)</text>'
        );
      })(),
      "The points lie on a straight line. Each new term adds d = 3 to the one before it.",
      [
        ["Find the 10th term of the AP with a = 3 and d = 4.", "a₁₀ = 3 + 9 × 4 = 39."],
        ["Find the sum of the first 10 terms of 3, 7, 11, …", "S₁₀ = 10/2 (2 × 3 + 9 × 4) = 5 × 42 = 210."],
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
        ["Does 1 + 3 + 9 + … have a limiting sum?", "No. r = 3, and a limiting sum needs |r| &lt; 1."],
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
        ["What percentage of scores is above 68?", "About 16%. About 68% lies within 1σ, so 32% is outside, split evenly."],
      ],
    ],
    [
      "Normal tails and symmetry",
      "Bell curve with the upper tail above mean plus sigma shaded",
      bellSvg(1, 3.4, ["≈ 16%", 246, 108]),
      "The upper tail beyond μ + σ holds about 16% of the area. The lower tail below μ − σ holds the same amount.",
      [
        ["For a normal distribution, what is P(X &lt; μ + 2σ)?", "About 97.5%. 95% lies within 2σ, so 5% is outside, split evenly."],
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
        ["A balloon grows at 2 cm/s. V = 4/3 πr³. Find dV/dt when r = 3 cm.", "dV/dr = 4πr² = 36π cm². dV/dt = 36π × 2 = 72π cm³/s."],
        ["A sphere has dV/dr = 4πr² and dr/dt = 3. Find dV/dt when r = 2.", "4π(2)² × 3 = 16π × 3 = 48π."],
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
        ["Solve sin 2x = 1/2 for 0 ≤ x ≤ 2π.", "2x = π/6, 5π/6, 13π/6, 17π/6, so x = π/12, 5π/12, 13π/12, 17π/12."],
        ["How many solutions has cos 2x = 1/2 for 0 ≤ x ≤ 2π?", "4, because 2x runs from 0 to 4π."],
      ],
    ],
  ],
};
Y12.companion = COMPANION;
export default Y12;
