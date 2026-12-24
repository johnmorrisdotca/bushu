// A server looks kanji up by their parts. No DOM, no browser globals.
import { kanjiForRadicals, radicalForm } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const found = kanjiForRadicals(RADKFILE.radicals, ["日", "月"]);
console.log(radicalForm("汁"));
console.log(found.includes("明"));
