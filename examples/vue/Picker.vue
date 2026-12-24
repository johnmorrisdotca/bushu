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
