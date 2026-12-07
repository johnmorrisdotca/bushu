// The Node APIs used by the repository's tooling, which has no Node type dependency.
declare module "node:buffer" {
  export interface Buffer extends Uint8Array<ArrayBuffer> {
    toString(encoding?: "utf8" | "base64"): string;
  }

  export const Buffer: {
    from(text: string, encoding?: "utf8" | "base64"): Buffer;
  };
}

declare module "node:child_process" {
  interface SpawnOptions {
    cwd?: string;
    env?: Record<string, string | undefined>;
    shell?: boolean;
    timeout?: number;
  }

  export function spawnSync(
    command: string,
    args: readonly string[],
    options: SpawnOptions & { encoding: "utf8" },
  ): { status: number | null; stdout: string | null; stderr: string | null };
  export function spawnSync(
    command: string,
    args: readonly string[],
    options: SpawnOptions & { stdio: "inherit" },
  ): { status: number | null };
}

declare module "node:crypto" {
  interface Hash {
    update(data: string | Uint8Array): Hash;
    digest(encoding: "hex"): string;
  }

  export function createHash(algorithm: string): Hash;
}

declare module "node:fs" {
  import type { Buffer } from "node:buffer";

  export function cpSync(from: string, to: string, options: { recursive: boolean }): void;
  export function existsSync(path: string | URL): boolean;
  export function mkdirSync(path: string, options?: { recursive?: boolean }): string | undefined;
  export function mkdtempSync(prefix: string): string;
  export function readdirSync(path: string, options?: { recursive?: boolean }): string[];
  export function readFileSync(path: string | URL): Buffer;
  export function readFileSync(path: string | URL, encoding: "utf8"): string;
  export function rmSync(path: string, options: { recursive?: boolean; force?: boolean }): void;
  export function statSync(path: string): { isDirectory(): boolean };
  export function writeFileSync(path: string | URL, data: string | Uint8Array): void;
}

declare module "node:os" {
  export function tmpdir(): string;
}

declare module "node:path" {
  export function dirname(path: string): string;
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
}

declare module "node:process" {
  const process: {
    argv: string[];
    env: Record<string, string | undefined>;
    execPath: string;
    exit(code?: number): never;
    platform: string;
    version: string;
  };
  export default process;
}

declare module "node:url" {
  export function fileURLToPath(url: string | URL): string;
}

declare module "node:zlib" {
  import type { Buffer } from "node:buffer";

  export function gunzipSync(bytes: Uint8Array): Buffer;
}
