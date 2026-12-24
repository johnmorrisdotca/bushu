import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

// <div id="picker" style="max-width: 480px"></div>
const data = await loadBushuData();
mountBushu(document.getElementById("picker"), { ...data, chosen: ["日", "月"], language: "en" });
