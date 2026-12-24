import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
loadBushuData().then((data) => mountBushu(box, { ...data, chosen: ["日", "月"], language: "en" }));
