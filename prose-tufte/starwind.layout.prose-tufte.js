var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// src/starwind.layout.prose-tufte.js
function defineElement(tagName, elementClass) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
}
function isSafeToken(value) {
  return /^[a-z]+(?:-[a-z]+)*$/.test(value);
}
function normalizeSpaceLike(value) {
  const v = String(value ?? "").trim();
  if (!v) return "";
  if (isSafeToken(v)) {
    return `var(--sw-space-${v})`;
  }
  return v;
}
function applyVar(el, cssVarName, value) {
  if (value === "") {
    el.style.removeProperty(cssVarName);
    return;
  }
  el.style.setProperty(cssVarName, value);
}
function setOrRemoveClass(el, className, on) {
  if (on) el.classList.add(className);
  else el.classList.remove(className);
}
function normalizeMode(value) {
  const v = String(value ?? "").trim().toLowerCase();
  if (v === "wide" || v === "narrow" || v === "auto") return v;
  return "auto";
}
var _SwProseTufte_instances, applyAll_fn;
var SwProseTufte = class extends HTMLElement {
  constructor() {
    super(...arguments);
    __privateAdd(this, _SwProseTufte_instances);
  }
  static get observedAttributes() {
    return [
      "compact",
      "mode",
      "auto-fullwidth",
      "measure",
      "gap",
      "margin",
      "note-gap",
      "note-flow",
      "note-size",
      "note-leading",
      "marker-size",
      "marker-offset",
      "marginnote-mark"
    ];
  }
  connectedCallback() {
    if (!this.style.display) this.style.display = "block";
    this.classList.add("sw-prose");
    this.classList.add("sw-tufte");
    __privateMethod(this, _SwProseTufte_instances, applyAll_fn).call(this);
  }
  attributeChangedCallback() {
    __privateMethod(this, _SwProseTufte_instances, applyAll_fn).call(this);
  }
};
_SwProseTufte_instances = new WeakSet();
applyAll_fn = function() {
  setOrRemoveClass(this, "sw-prose-compact", this.hasAttribute("compact"));
  const mode = normalizeMode(this.getAttribute("mode"));
  setOrRemoveClass(this, "sw-tufte-wide", mode === "wide");
  setOrRemoveClass(this, "sw-tufte-narrow", mode === "narrow");
  setOrRemoveClass(
    this,
    "sw-tufte-auto-fullwidth",
    this.hasAttribute("auto-fullwidth")
  );
  applyVar(
    this,
    "--sw-tufte-measure",
    this.getAttribute("measure")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-gap",
    normalizeSpaceLike(this.getAttribute("gap"))
  );
  applyVar(
    this,
    "--sw-tufte-margin",
    this.getAttribute("margin")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-note-gap",
    normalizeSpaceLike(this.getAttribute("note-gap"))
  );
  applyVar(
    this,
    "--sw-tufte-note-flow",
    normalizeSpaceLike(this.getAttribute("note-flow"))
  );
  applyVar(
    this,
    "--sw-tufte-note-size",
    this.getAttribute("note-size")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-note-leading",
    this.getAttribute("note-leading")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-marker-size",
    this.getAttribute("marker-size")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-marker-offset",
    this.getAttribute("marker-offset")?.trim() ?? ""
  );
  applyVar(
    this,
    "--sw-tufte-marginnote-mark",
    this.getAttribute("marginnote-mark")?.trim() ?? ""
  );
};
function defineSwProseTufte() {
  defineElement("sw-prose-tufte", SwProseTufte);
}
export {
  defineSwProseTufte
};
