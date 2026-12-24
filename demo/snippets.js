// The code of "Put it in your page", one text for each way a page is made. The files in examples/ hold the same
// text at the usual choices.
import { radicalForm } from "./dist/index.js";

const PACKAGE = "@johnmorrisdotca/bushu";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/";
const SITE = "https://johnmorrisdotca.github.io/bushu/";
const SIZE_NAMES = { 320: "small", 480: "medium", 640: "large" };

/** The choices a reader starts from. The parts are RADKFILE's keys. */
export const USUAL = { parts: ["日", "月"], size: 480, lang: "en" };

/** The height a frame needs for the chosen parts, the matches, the kanji's card, the grid and the credit. */
export const frameHeight = (size) => (size < 480 ? 960 : 900);

/** The parts as the shapes people see (氵 for the 汁 the file keys it by). */
export const shapesOf = (parts) => parts.map(radicalForm).join(" ");

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress({ parts, size, lang }, base = SITE) {
  const asked = parts.length > 0 ? `parts=${encodeURIComponent(parts.map(radicalForm).join(""))}&` : "";
  return `${base}embed/?${asked}size=${SIZE_NAMES[size]}&lang=${lang}`;
}

const boxStyle = (size) => `max-width: ${size}px`;

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { parts, size, lang } = choice;
  const imported = `import { loadBushuData, mountBushu } from "${PACKAGE}/picker";`;
  const chosen = `[${parts.map((part) => `"${part}"`).join(", ")}]`;
  const options = `{ ...data, chosen: ${chosen}, language: "${lang}" }`;
  const div = `<div id="picker" style="${boxStyle(size)}"></div>`;

  if (kind === "html") {
    const asked = parts.length > 0 ? ` parts="${shapesOf(parts)}"` : "";
    return `<script type="module" src="${CDN}element-define.js"></script>\n<bushu-picker${asked} size="${SIZE_NAMES[size]}" lang="${lang}"></bushu-picker>`;
  }
  if (kind === "module")
    return `${imported}\n\n// ${div}\nconst data = await loadBushuData();\nmountBushu(document.getElementById("picker"), ${options});`;
  if (kind === "react")
    return `import { useEffect, useRef } from "react";
${imported}

export function Picker() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted: ReturnType<typeof mountBushu> | undefined;
    let gone = false;
    void loadBushuData().then((data) => {
      if (!gone) mounted = mountBushu(box.current!, ${options});
    });
    return () => {
      gone = true;
      mounted?.destroy();
    };
  }, []);
  return <div ref={box} style={{ maxWidth: ${size} }} />;
}`;
  if (kind === "vue")
    return `<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
${imported}

const box = ref<HTMLDivElement>();
let mounted: ReturnType<typeof mountBushu> | undefined;
let gone = false;

onMounted(async () => {
  const data = await loadBushuData();
  if (!gone) mounted = mountBushu(box.value!, ${options});
});
onBeforeUnmount(() => {
  gone = true;
  mounted?.destroy();
});
</script>

<template>
  <div ref="box" style="${boxStyle(size)}"></div>
</template>`;
  if (kind === "svelte")
    return `<script lang="ts">
  import { onMount } from "svelte";
  ${imported}

  let box: HTMLDivElement;

  onMount(() => {
    let mounted: ReturnType<typeof mountBushu> | undefined;
    let gone = false;
    void loadBushuData().then((data) => {
      if (!gone) mounted = mountBushu(box, ${options});
    });
    return () => {
      gone = true;
      mounted?.destroy();
    };
  });
</script>

<div bind:this={box} style="${boxStyle(size)}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, viewChild } from "@angular/core";
${imported}

@Component({
  selector: "app-picker",
  template: \`<div #box style="${boxStyle(size)}"></div>\`,
})
export class PickerComponent implements OnDestroy {
  private readonly box = viewChild.required<ElementRef<HTMLDivElement>>("box");
  private mounted?: ReturnType<typeof mountBushu>;
  private gone = false;

  constructor() {
    afterNextRender(async () => {
      const data = await loadBushuData();
      if (!this.gone) this.mounted = mountBushu(this.box().nativeElement, ${options});
    });
  }

  ngOnDestroy() {
    this.gone = true;
    this.mounted?.destroy();
  }
}`;
  return `<iframe src="${embedAddress(choice, base)}" title="Bushu" width="${size}" height="${frameHeight(size)}" style="border: 0; max-width: 100%" loading="lazy"></iframe>`;
}
