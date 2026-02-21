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
  const v = String(value ?? "")
    .trim()
    .toLowerCase();
  if (v === "wide" || v === "narrow" || v === "auto") return v;
  return "auto";
}

/*
  This element makes it easy to use the existing class-based Tufte CSS:

    <sw-prose-tufte mode="wide" auto-fullwidth>
      ...
    </sw-prose-tufte>

  It applies:
  - .sw-prose (so baseline prose rules apply)
  - .sw-tufte (so tufte rules apply)
  - optional state classes: .sw-tufte-wide/.sw-tufte-narrow/.sw-tufte-auto-fullwidth

  It also supports attribute->CSS-var reflection for common knobs.
*/
class SwProseTufte extends HTMLElement {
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
      "marginnote-mark",
    ];
  }

  connectedCallback() {
    if (!this.style.display) this.style.display = "block";

    this.classList.add("sw-prose");
    this.classList.add("sw-tufte");

    this.#applyAll();
  }

  attributeChangedCallback() {
    this.#applyAll();
  }

  #applyAll() {
    // Prose compact
    setOrRemoveClass(this, "sw-prose-compact", this.hasAttribute("compact"));

    // Mode classes
    const mode = normalizeMode(this.getAttribute("mode"));
    setOrRemoveClass(this, "sw-tufte-wide", mode === "wide");
    setOrRemoveClass(this, "sw-tufte-narrow", mode === "narrow");

    // Auto fullwidth (pre/table only; figure excluded by CSS)
    setOrRemoveClass(
      this,
      "sw-tufte-auto-fullwidth",
      this.hasAttribute("auto-fullwidth"),
    );

    // Vars (Tufte)
    applyVar(
      this,
      "--sw-tufte-measure",
      this.getAttribute("measure")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-gap",
      normalizeSpaceLike(this.getAttribute("gap")),
    );

    applyVar(
      this,
      "--sw-tufte-margin",
      this.getAttribute("margin")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-note-gap",
      normalizeSpaceLike(this.getAttribute("note-gap")),
    );

    applyVar(
      this,
      "--sw-tufte-note-flow",
      normalizeSpaceLike(this.getAttribute("note-flow")),
    );

    applyVar(
      this,
      "--sw-tufte-note-size",
      this.getAttribute("note-size")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-note-leading",
      this.getAttribute("note-leading")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-marker-size",
      this.getAttribute("marker-size")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-marker-offset",
      this.getAttribute("marker-offset")?.trim() ?? "",
    );

    applyVar(
      this,
      "--sw-tufte-marginnote-mark",
      this.getAttribute("marginnote-mark")?.trim() ?? "",
    );
  }
}

export function defineSwProseTufte() {
  defineElement("sw-prose-tufte", SwProseTufte);
}
