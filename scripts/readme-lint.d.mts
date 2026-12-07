import type { PackageJson } from "./family-thumbnail.mjs";

interface ReadmeInputs {
  readme: string;
  pkg: PackageJson & { version: string; files?: string[]; homepage?: string };
  pictures: { file: string; bytes: number }[];
  minSubjects?: number;
  apiUrl?: string;
  job?: string | null;
}

type ReadmePart =
  | { type: "prose"; text: string; line: number }
  | { type: "code"; info: string; body: string; line: number; indent?: string; unclosed?: boolean };

export const REQUIRED_SECTIONS: readonly [string, RegExp][];
export function readInputs(root: string): ReadmeInputs;
export function lintReadme(inputs: ReadmeInputs): string[];
export function parts(readme: string): ReadmePart[];
