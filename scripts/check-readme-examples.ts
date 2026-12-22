// Runs the README's examples (`pnpm test:readme`, after a build): every fenced `ts` and `js` block is written to its own file
// under .readme-examples/, which imports the package by its name exactly as a reader would (the package names itself through its
// `exports`, so this is the built package in this checkout). TypeScript blocks are type-checked together with the compiler's
// own strictness and then run; JavaScript blocks are run. Flags on the fence: `no-run` type-checks and does not run (the block
// needs a browser or a server), `no-check` skips the block (an excerpt). A block that fails is named by its file and line.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import pkg from "../package.json" with { type: "json" };
import { parts } from "./readme-lint.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// The README, and the guides its longer examples were moved to.
const files = ["README.md", "docs/guides/in-a-project.md", "docs/guides/more-examples.md"];
const work = join(root, ".readme-examples");
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const blocks = [];
for (const [name, part] of files.flatMap((name) =>
  parts(readFileSync(join(root, name), "utf8").replace(/\r\n/g, "\n")).map((part) => [name, part] as const),
)) {
  if (part.type !== "code") continue;
  const [language, ...flags] = part.info.split(/\s+/);
  if (language === undefined || !["ts", "js", "mjs"].includes(language) || flags.includes("no-check")) continue;
  const typescript = language === "ts";
  // A block is a module, so that its `await`s and its names are its own, and each file has the same imports as the block says.
  const stem = name.replace(/^.*\//, "").replace(/\.md$/, "");
  const file = join(work, `${stem}-line-${part.line}.${typescript ? "ts" : "mjs"}`);
  writeFileSync(file, `${part.body}\nexport {};\n`);
  const expected = [...part.body.matchAll(/\/\/ => (.+)$/gm)].map((match) => match[1]!);
  blocks.push({ file, name, line: part.line, typescript, run: !flags.includes("no-run"), expected });
}
if (!blocks.length) {
  console.error("the README and its guides have no ts or js block to run");
  process.exit(1);
}

let failed = 0;
const typed = blocks.filter((block) => block.typescript);
if (typed.length) {
  writeFileSync(
    join(work, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        lib: ["dom", "dom.iterable", "es2023"],
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        jsx: "react-jsx",
        types: [],
      },
      include: typed.map((block) => block.file.slice(work.length + 1)),
    }),
  );
  const checked = spawnSync(
    process.execPath,
    [join(root, "node_modules", "typescript", "bin", "tsc"), "-p", join(work, "tsconfig.json")],
    { cwd: root, encoding: "utf8" },
  );
  if (checked.status !== 0) {
    failed += 1;
    const lineOf = (text: string) =>
      text.replace(
        /\.readme-examples\/([\w-]+?)-line-(\d+)\.ts\((\d+),(\d+)\)/g,
        (_, stem: string, block: string, row: string, column: string) =>
          `${files.find((name) => name.endsWith(`${stem}.md`))}:${Number(block) + Number(row)}:${column} (block at line ${block})`,
      );
    console.error(
      `FAIL type check of the README's TypeScript blocks:\n${lineOf((checked.stdout ?? "") + (checked.stderr ?? ""))}`,
    );
  } else console.log(`ok   ${typed.length} TypeScript block${typed.length === 1 ? "" : "s"} type-check`);
}
for (const block of blocks) {
  if (!block.run) continue;
  const ran = spawnSync(process.execPath, [block.file], { cwd: root, encoding: "utf8", timeout: 60_000 });
  if (ran.status !== 0) {
    failed += 1;
    console.error(
      `FAIL ${block.name} line ${block.line}: the block did not run\n${(ran.stderr || ran.stdout || "").trim().split("\n").slice(0, 12).join("\n")}`,
    );
  } else if (block.expected.length > 0 && ran.stdout!.replace(/\r\n/g, "\n").trimEnd() !== block.expected.join("\n")) {
    failed += 1;
    console.error(
      `FAIL ${block.name} line ${block.line}: expected ${JSON.stringify(block.expected.join("\n"))}, got ${JSON.stringify(ran.stdout!.trimEnd())}`,
    );
  } else
    console.log(
      `ok   ${block.name} line ${block.line} ran${ran.stdout!.trim() ? `: ${ran.stdout!.trim().split("\n").slice(0, 4).join(" | ").slice(0, 110)}` : ""}`,
    );
}
rmSync(work, { recursive: true, force: true });
if (failed) {
  console.error(`${failed} of the README's examples failed`);
  process.exit(1);
}
console.log(`all ${blocks.length} of ${pkg.name}'s README examples hold`);
