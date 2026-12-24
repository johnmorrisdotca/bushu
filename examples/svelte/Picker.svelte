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
