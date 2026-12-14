// @vitest-environment jsdom
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";

import "./element-define.ts";
import { type BushuPicker, definePicker } from "./element.ts";
import * as data from "./load.ts";
import { radicalNameEntry } from "./names.ts";
import { type BushuMountOptions, mountBushu } from "./picker.ts";
import { BUSHU_STRINGS } from "./strings.ts";
import { strokesOf } from "./strokes.ts";
import type { Radical } from "./types.ts";

const radicals: Radical[] = [
  { radical: "汁", strokes: 3, kanji: "洋海河" },
  { radical: "母", strokes: 5, kanji: "海母" },
  { radical: "日", strokes: 4, kanji: "明時" },
  { radical: "月", strokes: 4, kanji: "明朝" },
];

function mount(options: Omit<BushuMountOptions, "radicals"> = {}, host = document.createElement("div")) {
  if (!host.isConnected) document.body.append(host);
  const picker = mountBushu(host, { radicals, ...options });
  onTestFinished(() => picker.destroy());
  return { host, picker };
}

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("mountBushu", () => {
  it("resolves shapes to keys, shows the stroke order and limits only the rendered matches", () => {
    const onChange = vi.fn();
    const { host, picker } = mount({ chosen: ["氵", "汁", "未知"], strokes: strokesOf, limit: 1, onChange });
    const change = vi.fn();
    host.addEventListener("bushu-change", change);

    expect(picker.chosen()).toEqual(["汁"]);
    expect(picker.matches()).toEqual(["河", "洋", "海"]);
    expect(host.querySelectorAll(".bp-kanji")).toHaveLength(1);
    expect(host.querySelector(".bp-kanji")?.textContent).toBe("河");
    expect(host.querySelector(".bp-says")?.textContent).toContain("Showing the first 1");

    picker.toggle("未知");
    picker.toggle("日");
    picker.set({ chosen: ["汁", "氵"], limit: 0, strokes: undefined });
    expect(change).not.toHaveBeenCalled();
    expect(picker.matches()).toEqual(["洋", "海", "河"]);
    expect(host.querySelectorAll(".bp-kanji")).toHaveLength(3);

    host.querySelector<HTMLButtonElement>('.bp-tile[data-radical="母"]')?.click();
    expect(change).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { chosen: ["汁", "母"], matches: 1, kanji: null, parts: [] } }),
    );
    expect(onChange).toHaveBeenCalledWith({ chosen: ["汁", "母"], matches: 1, kanji: null, parts: [] });
    expect(host.querySelector(".bp-says")?.textContent).toBe("1 kanji holds all of these parts.");
    host.querySelector<HTMLButtonElement>('.bp-chip[data-radical="母"]')?.click();
    expect(picker.matches()).toEqual(["洋", "海", "河"]);
    host.querySelector<HTMLButtonElement>(".bp-clear")?.click();
    expect(picker.chosen()).toEqual([]);
    expect(picker.matches()).toEqual([]);
    expect(change).toHaveBeenCalledTimes(3);
    picker.clear();
    expect(change).toHaveBeenCalledTimes(3);
  });

  it("keeps a requested empty intersection so callers can remove either part", () => {
    const { host, picker } = mount();
    picker.set({ chosen: ["月", "氵"] });
    expect(picker.chosen()).toEqual(["汁", "月"]);
    expect(host.querySelector(".bp-says")?.textContent).toBe(BUSHU_STRINGS.en.foundNone);
    expect(host.querySelectorAll(".bp-kanji")).toHaveLength(0);

    picker.remove("日");
    expect(picker.chosen()).toEqual(["汁", "月"]);
    picker.remove("氵");
    expect(picker.chosen()).toEqual(["月"]);
    expect(picker.matches()).toEqual(["明", "朝"]);
  });

  it("publishes the kanji selection with its parts and lets the host close the card", () => {
    const onPick = vi.fn();
    const { host, picker } = mount({ chosen: ["日", "月"], strokes: strokesOf, onPick });
    const pick = vi.fn();
    host.addEventListener("bushu-pick", pick);
    const result = host.querySelector<HTMLButtonElement>('.bp-kanji[data-kanji="明"]');
    result?.click();
    expect(result?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector(".bp-detail")?.textContent).toContain("8 strokes");
    const detail = { chosen: ["日", "月"], matches: 1, kanji: "明", parts: ["日", "月"] };
    expect(onPick).toHaveBeenCalledWith(detail);
    expect(pick).toHaveBeenCalledWith(expect.objectContaining({ bubbles: true, composed: true, detail }));

    picker.select("々");
    expect(host.querySelector(".bp-detail")?.textContent).toBe("々 is not in the index.");
    picker.select(null);
    expect(host.querySelector(".bp-detail")?.textContent).toBe(BUSHU_STRINGS.en.detailEmpty);
    expect(result?.getAttribute("aria-pressed")).toBe("false");
    expect(pick).toHaveBeenCalledTimes(2);
  });

  it("follows the language across a shadow root and preserves a host-supplied label", async () => {
    const article = document.createElement("article");
    const inside = document.createElement("div");
    article.lang = "en";
    document.body.append(article);
    article.attachShadow({ mode: "open" }).append(inside);
    const { host, picker } = mount({ chosen: ["氵"], names: radicalNameEntry }, inside);
    expect(host.querySelector(".bp-name")?.textContent).toBe("water");
    host.setAttribute("aria-label", "Dictionary");

    article.lang = "ja-JP";
    await vi.waitFor(() => expect(host.querySelector(".bp-name")?.textContent).toBe("さんずい"));
    expect(host.getAttribute("aria-label")).toBe("Dictionary");
    picker.set({ language: "en" });
    expect(host.querySelector(".bp-layout")?.getAttribute("lang")).toBe("en");
    picker.set({ language: undefined });
    expect(host.getAttribute("aria-label")).toBe(BUSHU_STRINGS.ja.pickerLabel);
    picker.destroy();
    expect(host.hasChildNodes()).toBe(false);
    expect(host.hasAttribute("role")).toBe(false);
  });

  it("speaks French and shows a radical's English meaning where there is no French one", () => {
    const { host } = mount({ chosen: ["氵"], names: radicalNameEntry, language: "fr" });
    expect(host.getAttribute("aria-label")).toBe(BUSHU_STRINGS.fr.pickerLabel);
    expect(host.querySelector(".bp-name")?.textContent).toBe("water");
  });

  it("copies the selected character and clears the confirmation after the delay", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const { host } = mount({ kanji: "海", language: "ja" });
    const copy = host.querySelector<HTMLButtonElement>(".bp-copy");
    copy?.click();
    await vi.advanceTimersByTimeAsync(0);
    expect(writeText).toHaveBeenCalledWith("海");
    expect(copy?.textContent).toBe(BUSHU_STRINGS.ja.copied);
    await vi.advanceTimersByTimeAsync(1500);
    expect(copy?.textContent).toBe(BUSHU_STRINGS.ja.copy);
  });
});

describe("bushu-picker", () => {
  it("loads the bundled index and reports the initial selection to its host", async () => {
    const element = document.createElement("bushu-picker") as BushuPicker;
    element.parts = "日 月";
    element.limit = 2;
    const loaded = vi.fn();
    element.addEventListener("bushu-load", loaded);
    document.body.append(element);
    expect(element.picker).toBeNull();
    await vi.waitFor(() => expect(element.picker?.matches()).toContain("明"));
    expect(element.querySelectorAll(".bp-kanji")).toHaveLength(2);
    expect(element.parts).toBe("日 月");
    expect(element.limit).toBe("2");
    expect(loaded).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { chosen: ["日", "月"], matches: element.picker?.matches().length } }),
    );

    const previous = element.picker;
    element.removeAttribute("parts");
    element.options = { radicals, chosen: ["氵"] };
    await vi.waitFor(() => expect(element.querySelectorAll(".bp-tile")).toHaveLength(radicals.length));
    expect(element.picker).not.toBe(previous);
    expect(element.picker?.chosen()).toEqual(["汁"]);
    expect(loaded).toHaveBeenCalledTimes(2);
  });

  it("uses replacement host data if the element reconnects during a pending load", async () => {
    definePicker("article-radicals");
    const definition = customElements.get("article-radicals")!;
    definePicker("article-radicals");
    expect(customElements.get("article-radicals")).toBe(definition);
    const element = new definition() as BushuPicker;
    const loaded = vi.fn();
    element.addEventListener("bushu-load", loaded);
    document.body.append(element);
    element.remove();
    const onChange = vi.fn();
    const onPick = vi.fn();
    element.options = { radicals, onChange, onPick };
    document.body.append(element);
    await vi.waitFor(() => expect(element.querySelectorAll(".bp-tile")).toHaveLength(radicals.length));
    expect(loaded).toHaveBeenCalledTimes(1);
    element.toggle("氵");
    element.select("海");
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ chosen: ["汁"], matches: 3 }));
    expect(onPick).toHaveBeenCalledWith(expect.objectContaining({ kanji: "海", parts: ["汁", "母"] }));
    element.clear();
    expect(element.picker?.chosen()).toEqual([]);
    element.remove();
    expect(element.picker).toBeNull();
    expect(element.querySelectorAll(".bp-tile")).toHaveLength(0);
  });

  it("restores the host width, selection settings and accessible name when attributes are removed", async () => {
    const element = document.createElement("bushu-picker") as BushuPicker;
    element.style.width = "420px";
    element.size = "small";
    element.theme = "dark";
    element.label = "Article dictionary";
    element.kanji = "明";
    element.lang = "en";
    element.options = { radicals, chosen: ["汁"], kanji: "海", language: "ja" };
    document.body.append(element);
    await vi.waitFor(() => expect(element.querySelector(".bp-big")?.textContent).toBe("明"));
    expect(element.size).toBe("small");
    expect(element.theme).toBe("dark");
    expect(element.label).toBe("Article dictionary");
    expect(element.kanji).toBe("明");
    expect(element.style.width).toBe("320px");
    expect(element.getAttribute("aria-label")).toBe("Article dictionary");
    const picker = element.picker;

    element.size = null;
    element.width = 500;
    expect(element.width).toBe("500");
    expect(element.style.width).toBe("500px");
    element.width = null;
    element.kanji = null;
    element.removeAttribute("lang");
    element.label = null;
    expect(element.style.width).toBe("420px");
    expect(element.querySelector(".bp-big")?.textContent).toBe("海");
    expect(element.getAttribute("aria-label")).toBe(BUSHU_STRINGS.ja.pickerLabel);
    expect(element.picker).toBe(picker);
    expect(picker?.chosen()).toEqual(["汁"]);
  });

  it("announces a failed load in the host language and can load again on reconnect", async () => {
    vi.spyOn(data, "loadBushuData").mockRejectedValueOnce(new Error("data unavailable"));
    const element = document.createElement("bushu-picker") as BushuPicker;
    element.lang = "ja";
    const failed = vi.fn();
    element.addEventListener("bushu-error", failed);
    document.body.append(element);
    await vi.waitFor(() =>
      expect(element.querySelector('[role="status"]')?.textContent).toBe(BUSHU_STRINGS.ja.loadError),
    );
    expect(element.picker).toBeNull();
    expect(failed).toHaveBeenCalledWith(expect.objectContaining({ detail: { message: "data unavailable" } }));
    element.remove();
    document.body.append(element);
    await vi.waitFor(() => expect(element.picker).not.toBeNull());
    expect(element.querySelector('[role="status"]')).toBeNull();
  });
});
