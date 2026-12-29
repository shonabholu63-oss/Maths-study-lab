# Summit Maths

A study app for NSW Mathematics Advanced and Extension 1 (Year 11 and Year 12). It has short lessons, generated practice questions, exam-style questions, formula sheets and an optional tutor panel.

The app is static files. It needs no build step. It uses ES modules, so open it from a local web server, not by double-clicking `index.html`.

```sh
bun run start        # serves http://127.0.0.1:5173/
```

Any other static web server works too, for example `python -m http.server 5173 --bind 127.0.0.1`.

## File layout

| Path                 | What it holds                                                                |
| -------------------- | ---------------------------------------------------------------------------- |
| `index.html`         | HTML shell and the module script tag                                         |
| `styles.css`         | All styles                                                                   |
| `app.js`             | App logic: state, views, practice, tutor, exam marking, keyboard and dialogs |
| `lib/shared.js`      | Pure maths helpers and the `wrongsFrom()` distractor helper                  |
| `lib/format.js`      | Text formatting (`fmt`) and answer parsing/comparison (`val`, `norm`, `eq`)  |
| `lib/graph.js`       | SVG graph helpers (`plot`, `path`, `graph`)                                  |
| `lib/ui.js`          | DOM helpers (`$`, `el`, `elText`, `btn`, `sl`)                               |
| `lib/constants.js`   | Error tags and localStorage keys                                             |
| `data/year11.js`     | Year 11 content: topics, generators, lessons, exam questions, visuals        |
| `data/year12.js`     | Year 12 content, with the same shape as Year 11                              |
| `tests/run-tests.js` | Plain test script for generators and answer parsing                          |

Both year files export an object with the same fields: `M`, `TRAP`, `WHY`, `CHECK`, `PLAIN`, `KEY`, `STEPS`, `HINT`, `ICON`, `LAW`, `SYM`, `CURVES`, `GR`, `VIZ`, `LESSONS`, `EX`, `EXT` and `companion`.

## Saved progress

Progress is stored in `localStorage` under the key `mlab` as one object:

```js
{ v: 3, active: 11, years: { 11: { d, ex, ls, t, at, err, notes, streak, best, miss, last }, 12: { ... } }, theme }
```

`clean()` and `cleanYear()` in `app.js` validate and clamp saved data on load and import, so older saves keep working. Read the active year's record with `activeYear()`; do not copy its fields onto the top-level state.

## Adding content

**New question generator:** in the matching `data/yearNN.js`, push a function into `M[topic][5][level]` (or call `add(topic, level, fn)` before the export). Each generator returns `[question, answer, [wrong answers], working]`. Use `wrongsFrom(answer, candidates)` when distractors are built from formulas that can collide, so options stay unique. The working string uses `|` between steps. A graph question also returns a fifth item built with `graph(...)`.

**New lesson:** add an entry to `LESSONS[topic]`: `[title, idea, rule, common mistake, [[question, 'step~why|step~why'], ...], [checkQuestion, answer, wrongAnswers]]`. A matching SVG visual can go in `companion` for the same topic and lesson index.

**New exam question:** append `[group, stem, [[part, marks, 'solution line|solution line'], ...]]` to `EX`, and make sure the group is mapped in `EXT`.

## Commands

```sh
bun tests/run-tests.js     # or: node tests/run-tests.js
bun run lint
bun run format
```

The tests call every generator at every level 100 times and check the option set, bad text such as `NaN`, and numeric answers. They also cover `val`, `norm` and `eq`.
