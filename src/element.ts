import { embedColorScheme, embedWidth, writeAttribute } from "./embed-attributes.ts";
import { loadBushuData } from "./load.ts";
import { type BushuMount, type BushuMountOptions, mountBushu } from "./picker.ts";
import { bushuLanguageOf, bushuSay } from "./strings.ts";
import { BUSHU_STYLE } from "./style.ts";

/**
 * THE `<bushu-picker>` ELEMENT: the radical picker in a tag, with no framework. `@johnmorrisdotca/bushu/element/define` defines it; this entry holds the
 * class alone, to extend or to define under another name. Safe to import on a server, where there is no page: the class then extends nothing.
 *
 * ```html
 * <bushu-picker></bushu-picker>
 * <bushu-picker lang="ja" parts="氵 日" limit="60"></bushu-picker>
 * ```
 *
 * It loads its own data (the radicals, the names and the strokes) when it is put on the page, so the first thing a visitor sees is the grid after
 * one short load, and nothing is loaded for a page that never shows it.
 *
 * Attributes (each is read again when it changes):
 *  - `lang`: `en`, `ja` or `fr`, or the page's.
 *  - `parts`: the parts chosen, as the shapes people see (氵) or RADKFILE keys, one character each, with or without spaces: `氵 日`.
 *    阝 selects おおざと (as in 邦). For こざとへん (as in 阡), write 阡.
 *    `kanji`: a kanji whose card is open.
 *  - `limit`: the most matches drawn, 120 unless it says.
 *
 * It fires `bushu-change` and `bushu-pick` (see `mountBushu`), and has the methods `toggle(part)`, `clear()` and `select(kanji)`; `picker` is the
 * mounted handle once the data has loaded.
 */
const ElementBase: typeof HTMLElement =
  typeof HTMLElement === "undefined" ? (class {} as unknown as typeof HTMLElement) : HTMLElement;

/** Real mount options, checked alongside builder coverage.
 * @example
 * ```ts
 * import { BUSHU_EMBED_OPTION_KEYS } from "@johnmorrisdotca/bushu/element";
 * console.log(typeof BUSHU_EMBED_OPTION_KEYS); // object
 * ```
 */
export const BUSHU_EMBED_OPTION_KEYS = Object.keys({
  radicals: true,
  names: true,
  strokes: true,
  language: true,
  limit: true,
  chosen: true,
  kanji: true,
  onChange: true,
  onPick: true,
} satisfies Record<keyof BushuMountOptions, boolean>);
/** Host data and callbacks. Attribute choices override the host's initial selection.
 * @example
 * ```ts
 * import type { BushuElementOptions } from "@johnmorrisdotca/bushu/element";
 * const options: BushuElementOptions = {};
 * console.log(Object.keys(options).length); // 0
 * ```
 */
export type BushuElementOptions = Partial<BushuMountOptions>;
/** A configurable radical picker with reflected presentation attributes.
 * @example
 * ```ts
 * import { BushuPicker } from "@johnmorrisdotca/bushu/element";
 * console.log(BushuPicker.observedAttributes.includes("lang")); // true
 * ```
 */
export class BushuPicker extends ElementBase {
  static observedAttributes = ["lang", "parts", "kanji", "limit", "size", "width", "theme", "label"];

  #widthBefore: string | null = null;
  #widthOwned = false;
  #labelBefore: { role: string | null; label: string | null } | null = null;
  #frame(): void {
    this.style.display = "block";
    this.style.maxWidth = "100%";
    const pixels = embedWidth(this.getAttribute("width"), this.getAttribute("size"));
    if (pixels !== null) {
      if (!this.#widthOwned) this.#widthBefore = this.style.width;
      this.#widthOwned = true;
      this.style.width = `${pixels}px`;
    } else if (this.#widthOwned) {
      this.style.width = this.#widthBefore ?? "";
      this.#widthOwned = false;
    }
    this.style.colorScheme = embedColorScheme(this.getAttribute("theme"));
    this.setAttribute("data-bushu-embed", "");
    const root = this.getRootNode();
    const target: ParentNode =
      typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot ? root : this.ownerDocument.head;
    if (target.querySelector("style[data-bushu-embed-style]") === null) {
      const style = this.ownerDocument.createElement("style");
      style.setAttribute("data-bushu-embed-style", "");
      const palette = (theme: string) =>
        [...BUSHU_STYLE.matchAll(new RegExp(`:root\\[data-theme="${theme}"\\] \\.(?:bushu) \\{([^}]+)\\}`, "g"))]
          .map((match) => `[data-bushu-embed][theme="${theme}"].bushu {${match[1]}}`)
          .join("\n");
      const light = BUSHU_STYLE.match(/\.bushu \{([^}]+)\}/)?.[1] ?? "";
      style.textContent =
        BUSHU_STYLE +
        palette("dark") +
        // The class twice, so that the element's own theme outranks the page's and the device's.
        `\n[data-bushu-embed][theme="light"].bushu.bushu {${light}}`;
      target.append(style);
    }
    if (this.#mount !== null && this.hasAttribute("label")) {
      this.#labelBefore ??= { role: this.getAttribute("role"), label: this.getAttribute("aria-label") };
      this.setAttribute("role", "group");
      this.setAttribute("aria-label", this.getAttribute("label")!);
    } else this.#unlabel();
  }
  /** Puts back the role and label the element had before its `label` attribute named it. */
  #unlabel(): void {
    if (this.#labelBefore === null) return;
    for (const [name, value] of [
      ["role", this.#labelBefore.role],
      ["aria-label", this.#labelBefore.label],
    ]) {
      if (value === null) this.removeAttribute(name!);
      else this.setAttribute(name!, value!);
    }
    this.#labelBefore = null;
  }
  #mount: BushuMount | null = null;
  #revision = 0;
  #options: BushuElementOptions = {};
  #defaultMetadata: Pick<BushuMountOptions, "names" | "strokes"> = {};
  /** Host data and callbacks. Callback and appearance changes preserve selection. */
  get options(): BushuElementOptions {
    return this.#options;
  }
  set options(value: BushuElementOptions) {
    const changed = value?.radicals !== this.#options.radicals;
    this.#options = value ?? {};
    if (changed && this.isConnected) {
      this.disconnectedCallback();
      this.connectedCallback();
    } else {
      const { language, limit } = this.#settings();
      this.#mount?.set({
        language,
        limit,
        names: this.#options.names ?? this.#defaultMetadata.names,
        strokes: this.#options.strokes ?? this.#defaultMetadata.strokes,
      });
    }
    if (this.isConnected) this.#frame();
  }
  /** A property set before the tag was registered sits on the object and hides the class's accessor: take it off and set it again. */
  #takeUpEarlyProperties(): void {
    if (Object.hasOwn(this, "options")) {
      const { options } = this;
      delete (this as Partial<this>).options;
      this.#options = options ?? {};
    }
    for (const name of ["parts", "kanji", "limit", "size", "width", "theme", "label"] as const) {
      if (!Object.hasOwn(this, name)) continue;
      const value = this[name];
      delete (this as Partial<this>)[name];
      this[name] = value;
    }
  }
  connectedCallback(): void {
    this.#takeUpEarlyProperties();
    this.#frame();
    const revision = ++this.#revision;
    if (this.#mount !== null) return;
    void (
      this.#options.radicals === undefined ? loadBushuData() : Promise.resolve({ radicals: this.#options.radicals })
    )
      .then((data: BushuMountOptions) => {
        if (!this.isConnected || revision !== this.#revision || this.#mount !== null) return;
        this.#defaultMetadata = data;
        this.#mount = mountBushu(this, {
          ...data,
          ...this.#options,
          ...this.#settings(),
          onChange: (detail) => this.#options.onChange?.(detail),
          onPick: (detail) => this.#options.onPick?.(detail),
        });
        this.#frame();
        this.dispatchEvent(
          new CustomEvent("bushu-load", {
            bubbles: true,
            composed: true,
            detail: { chosen: this.#mount.chosen(), matches: this.#mount.matches().length },
          }),
        );
      })
      .catch((error: unknown) => {
        if (!this.isConnected || revision !== this.#revision) return;
        const message = error instanceof Error ? error.message : String(error);
        const status = this.ownerDocument.createElement("p");
        status.setAttribute("role", "status");
        const language =
          this.#settings().language ??
          bushuLanguageOf(this.closest("[lang]")?.getAttribute("lang") ?? this.ownerDocument.documentElement.lang);
        status.lang = language;
        status.textContent = bushuSay(language, "loadError");
        this.replaceChildren(status);
        this.dispatchEvent(new CustomEvent("bushu-error", { bubbles: true, composed: true, detail: { message } }));
      });
  }
  disconnectedCallback(): void {
    ++this.#revision;
    this.#unlabel();
    this.#mount?.destroy();
    this.#mount = null;
  }

  attributeChangedCallback(name: string): void {
    if (this.isConnected) this.#frame();
    const mount = this.#mount;
    if (mount === null) return;
    if (name === "parts") mount.set({ chosen: this.#parts() });
    else if (name === "kanji") mount.select(this.#settings().kanji ?? null);
    else if (name === "lang" || name === "limit" || name === "label") {
      const { language, limit } = this.#settings();
      mount.set({ language, limit });
    }
    this.#frame();
  }

  /** The mounted picker's handle (`mountBushu`), or null until its data has loaded. */
  get picker(): BushuMount | null {
    return this.#mount;
  }

  /** Chooses a part, or takes it away (see `mountBushu`). 阝 selects おおざと (as in 邦). For こざとへん (as in 阡), write 阡. */
  toggle(part: string): void {
    this.#mount?.toggle(part);
  }

  clear(): void {
    this.#mount?.clear();
  }

  select(kanji: string | null): void {
    this.#mount?.select(kanji);
  }

  /** The `parts` attribute, reflected. 阝 selects おおざと (as in 邦). For こざとへん (as in 阡), write 阡. */
  get parts(): string | null {
    return this.getAttribute("parts");
  }
  set parts(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "parts", value);
  }
  /** The `kanji` attribute, reflected. */
  get kanji(): string | null {
    return this.getAttribute("kanji");
  }
  set kanji(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "kanji", value);
  }
  /** The `limit` attribute, reflected. */
  get limit(): string | null {
    return this.getAttribute("limit");
  }
  set limit(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "limit", value);
  }
  /** The `size` attribute, reflected. */
  get size(): string | null {
    return this.getAttribute("size");
  }
  set size(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "size", value);
  }
  /** The `width` attribute, reflected. */
  get width(): string | null {
    return this.getAttribute("width");
  }
  set width(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "width", value);
  }
  /** The `theme` attribute, reflected. */
  get theme(): string | null {
    return this.getAttribute("theme");
  }
  set theme(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "theme", value);
  }
  /** The `label` attribute, reflected. */
  get label(): string | null {
    return this.getAttribute("label");
  }
  set label(value: string | number | boolean | null | undefined) {
    writeAttribute(this, "label", value);
  }
  #parts(): readonly string[] {
    const parts = this.getAttribute("parts");
    return parts === null ? (this.#options.chosen ?? []) : [...parts].filter((char) => char.trim() !== "");
  }

  #settings(): Pick<BushuMountOptions, "language" | "limit" | "chosen" | "kanji"> {
    const lang = this.getAttribute("lang");
    const limit = Number(this.getAttribute("limit"));
    return {
      language: lang === null ? this.#options.language : bushuLanguageOf(lang),
      limit: Number.isInteger(limit) && limit > 0 ? limit : this.#options.limit,
      chosen: this.#parts(),
      kanji: this.getAttribute("kanji") ?? this.#options.kanji,
    };
  }
}

/** Defines the default picker or a subclass under a custom name. Safe on a server.
 * @param tagName - The custom tag name; omitted to use the package default.
 * @param registry - The custom-element registry; omitted outside a browser.
 * @returns Nothing; existing definitions and server imports remain safe.
 * @example
 * ```ts
 * import { definePicker } from "@johnmorrisdotca/bushu/element";
 * definePicker();
 * console.log(typeof definePicker); // function
 * ```
 */
export function definePicker(
  tagName = "bushu-picker",
  registry: CustomElementRegistry | undefined = typeof customElements === "undefined" ? undefined : customElements,
): void {
  if (registry !== undefined && registry.get(tagName) === undefined)
    registry.define(tagName, tagName === "bushu-picker" ? BushuPicker : class extends BushuPicker {});
}
