// Plain test script. Run with: bun tests/run-tests.js   (or: node tests/run-tests.js)
import assert from "node:assert/strict";
import year11 from "../data/year11.js";
import year12 from "../data/year12.js";
import { val, norm, eq } from "../lib/format.js";

const RUNS_PER_GENERATOR = 100;
const BAD_TEXT = /NaN|undefined|Infinity|\[object Object\]/;
const LEVELS = ["easy", "medium", "hard"];

let failures = 0;
const report = (message) => {
  failures++;
  console.log("FAIL", message);
};

const courses = [
  ["Year 11", year11],
  ["Year 12", year12],
];

// ---------- 1. Question generators ----------
let totalCalls = 0;
for (const [label, course] of courses) {
  course.M.forEach((topic) => {
    const [name] = topic;
    LEVELS.forEach((levelName, lv) => {
      const generators = topic[5][lv];
      assert.ok(
        Array.isArray(generators) && generators.length > 0,
        `${label} ${name} ${levelName}: no generators`,
      );
      generators.forEach((f, genIndex) => {
        const where = `${label} · ${name} · ${levelName} · generator ${genIndex}`;
        for (let run = 0; run < RUNS_PER_GENERATOR; run++) {
          totalCalls++;
          let q;
          try {
            q = f();
          } catch (e) {
            report(`${where}: threw ${e && e.message}`);
            break;
          }
          if (!Array.isArray(q) || q.length < 4) {
            report(`${where}: result is not [question, answer, wrongs, working]`);
            break;
          }
          const [question, answer, wrongs, working] = q;
          if (typeof question !== "string" || typeof working !== "string") {
            report(`${where}: question and working must be strings`);
            break;
          }
          if (!Array.isArray(wrongs)) {
            report(`${where}: wrongs must be an array`);
            break;
          }
          const ans = String(answer);
          const wrongStrings = wrongs.map(String);
          if (wrongStrings.includes(ans)) {
            report(`${where}: answer "${ans}" is also listed as a wrong answer`);
            break;
          }
          const options = [...new Set([ans, ...wrongStrings])];
          if (options.length < 4) {
            // The practice screen fills the missing options with nearby numbers.
            const filled = [...options];
            for (let k = 1; filled.length < 4 && k < 20; k++) {
              const v = String(Number(ans) + k);
              if (v === "NaN") break;
              if (!filled.includes(v)) filled.push(v);
            }
            if (filled.length < 4) {
              report(`${where}: fewer than 4 distinct options (${options.join(" | ")})`);
              break;
            }
          }
          const texts = [question, working, ans, ...wrongStrings];
          const bad = texts.find((t) => BAD_TEXT.test(t));
          if (bad !== undefined) {
            report(`${where}: bad text in "${bad.slice(0, 120)}"`);
            break;
          }
          if (wrongStrings.some((w) => w.trim() === "")) {
            report(`${where}: empty wrong answer`);
            break;
          }
          const numeric = typeof answer === "number" || /^[−-]?\d+(\.\d+)?$/.test(ans);
          if (numeric && !Number.isFinite(val(ans))) {
            report(`${where}: numeric answer "${ans}" is not accepted by val()`);
            break;
          }
        }
      });
    });
  });
}
console.log(`Generators: ${totalCalls} calls checked.`);

// ---------- 2. Answer parsing and comparison ----------
const valueCases = [
  ["2/3", 2 / 3],
  ["−1/2", -0.5],
  ["x = 2", 2],
  ["50%", 50],
  ["1 1/2", 1.5],
  ["about 16%", 16],
  ["−3", -3],
  ["2π", NaN],
];
for (const [input, expected] of valueCases) {
  const got = val(input);
  if (Number.isNaN(expected)) assert.ok(Number.isNaN(got), `val(${input}) should be NaN`);
  else assert.ok(Math.abs(got - expected) < 1e-9, `val(${input}) = ${got}, expected ${expected}`);
}

const equalCases = [
  ["0.5", "1/2", true],
  ["−3", "-3", true],
  ["x = 2", "2", true],
  ["50%", "0.5", true],
  ["about 16%", "16%", true],
  ["1 1/2", "3/2", true],
  ["2/3", "3/2", false],
  ["positive", "negative", false],
  ["π/6", "π/3", false],
];
for (const [a, b, expected] of equalCases) {
  assert.equal(eq(a, b), expected, `eq(${a}, ${b}) should be ${expected}`);
}
assert.equal(norm(" − 3 "), "-3");
console.log(
  `Formatting: ${valueCases.length} value cases and ${equalCases.length} equality cases passed.`,
);

// ---------- 3. Self-check exams data shape ----------
for (const [label, course] of courses) {
  course.EX.forEach((q, i) => {
    assert.ok(Array.isArray(q[2]) && q[2].length > 0, `${label} exam ${i} has no parts`);
    q[2].forEach((part, j) => {
      assert.ok(
        typeof part[0] === "string" && part[2].split("|").length > 0,
        `${label} exam ${i} part ${j} shape`,
      );
      const mark = part[1];
      assert.ok(Number.isInteger(mark) && mark > 0, `${label} exam ${i} part ${j} marks`);
    });
  });
}

if (failures) {
  console.log(`\n${failures} failure(s).`);
  process.exit(1);
}
console.log("\nAll tests passed.");
