import { kanjiForRadicals, radicalForm } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const found = kanjiForRadicals(RADKFILE.radicals, ["日", "月"]);
console.log(radicalForm("汁"));
console.log(found.includes("明"));

// @ts-expect-error the chosen parts are a list, not one string of words
const wrong: number = found;
console.log(typeof wrong);
