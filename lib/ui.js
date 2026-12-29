// Small DOM helpers.
import { fmt } from "./format.js";

export const $ = (id) => document.getElementById(id);

export const sl = (p, label, min, max, step, v, cb) => {
  const l = el("label", "", "sl", p),
    t = el("span", "", 0, l),
    r = el("input", undefined, 0, l);
  Object.assign(r, { type: "range", min, max, step, value: v });
  r.oninput = () => {
    t.textContent = label + " = " + r.value;
    cb(+r.value);
  };
  t.textContent = label + " = " + v;
  return r;
};

export function el(tag, text, cls, parent) {
  const e = document.createElement(tag);
  if (text !== undefined) e.innerHTML = fmt(String(text));
  if (cls) e.className = cls;
  (parent || $("view")).append(e);
  return e;
}

export const btn = (t, f, p, c) => {
  const b = el("button", t, c, p);
  b.onclick = f;
  return b;
};

// Plain-text variant of el(): no formatting and no innerHTML. Use it for labels,
// numbers and anything the user typed.
export function elText(tag, text, cls, parent) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = String(text);
  if (cls) e.className = cls;
  (parent || $("view")).append(e);
  return e;
}
