---
title: React, Vue, Svelte and Angular
section: how-to
order: 33
description: Put the radical picker in a React, Vue, Svelte or Angular component.
---

Each component makes the picker when it is on the page and takes it away when it goes. Importing the package where there is no page, as on a server, is safe.

## React

```tsx
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";
import { useEffect, useRef } from "react";

export function Picker() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted: ReturnType<typeof mountBushu> | undefined;
    let gone = false;
    void loadBushuData().then((data) => {
      if (!gone) mounted = mountBushu(box.current!, { ...data, chosen: ["日", "月"], language: "en" });
    });
    return () => {
      gone = true;
      mounted?.destroy();
    };
  }, []);
  return <div ref={box} style={{ maxWidth: 480 }} />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Picker } from "./board";

createRoot(document.getElementById("app")!).render(<Picker />);
```

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const box = ref<HTMLDivElement>();
let mounted: ReturnType<typeof mountBushu> | undefined;
let gone = false;

onMounted(async () => {
  const data = await loadBushuData();
  if (!gone) mounted = mountBushu(box.value!, { ...data, chosen: ["日", "月"], language: "en" });
});
onBeforeUnmount(() => {
  gone = true;
  mounted?.destroy();
});
</script>

<template>
  <div ref="box" style="max-width: 480px"></div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Picker from "./Picker.vue";

createApp(Picker).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

  let box: HTMLDivElement;

  onMount(() => {
    let mounted: ReturnType<typeof mountBushu> | undefined;
    let gone = false;
    void loadBushuData().then((data) => {
      if (!gone) mounted = mountBushu(box, { ...data, chosen: ["日", "月"], language: "en" });
    });
    return () => {
      gone = true;
      mounted?.destroy();
    };
  });
</script>

<div bind:this={box} style="max-width: 480px"></div>
```

```ts no-check
import { mount } from "svelte";
import Picker from "./Picker.svelte";

mount(Picker, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { type AfterViewInit, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

@Component({
  selector: "app-picker",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class PickerComponent implements AfterViewInit, OnDestroy {
  @ViewChild("box") box!: ElementRef<HTMLDivElement>;
  private mounted?: ReturnType<typeof mountBushu>;
  private gone = false;

  async ngAfterViewInit() {
    const data = await loadBushuData();
    if (!this.gone)
      this.mounted = mountBushu(this.box.nativeElement, { ...data, chosen: ["日", "月"], language: "en" });
  }

  ngOnDestroy() {
    this.gone = true;
    this.mounted?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { PickerComponent } from "./picker.component";

void bootstrapApplication(PickerComponent, { providers: [provideZonelessChangeDetection()] });
```
