# Bushu development / Bushu の開発

Follow the package rules in [CONTRIBUTING.md](CONTRIBUTING.md). Use Node 22.18 or later and pnpm 10.34.10.
[CONTRIBUTING.md](CONTRIBUTING.md) のルールに従い、Node 22.18 以降と pnpm 10.34.10 を使ってください。

- `pnpm check` runs Biome lint and formatting, strict TypeScript with `noUncheckedIndexedAccess`, the build, Vitest coverage, the packed-package check and the source-size check.
  `pnpm check` は Biome のリントと整形、`noUncheckedIndexedAccess` を有効にした厳密な型検査、ビルド、Vitest のカバレッジ、パッケージの検証、ソースの行数確認を実行します。
- `pnpm test:coverage` checks the package implementation and the data parsers. Set the floors in `vitest.config.ts` to the measured whole percentages rounded down. The floors for lines, branches, functions and statements may only rise. Generated data files are checked by the data tests.
  `pnpm test:coverage` はパッケージの実装とデータの解析処理を検査します。実測値を整数に切り捨て、`vitest.config.ts` に下限を設定します。行・分岐・関数・文の下限は引き上げる方向にだけ変更します。生成されたデータはデータ用のテストで確認します。
- `pnpm test:demo` builds the site and docs and runs Playwright with screenshot comparisons and axe scans. The demo and its iframe test route requests on ports 8370 and 8371 in memory. Public CI runs the browser suite in the Linux Playwright image named in `.github/workflows/ci.yml`.
  `pnpm test:demo` はサイトとドキュメントをビルドし、Playwright でスクリーンショットの比較と axe の検査を行います。デモと iframe のテストは、ポート 8370 と 8371 へのリクエストをメモリー内で処理します。公開 CI では `.github/workflows/ci.yml` にある Linux の Playwright イメージを使います。
- Run `pnpm test:demo --update-snapshots` in that image to regenerate the screenshot baselines after an intended visual change. Review the images before committing.
  意図した表示変更のあと、そのイメージ上で `pnpm test:demo --update-snapshots` を実行して比較用画像を更新し、コミット前に画像を確認します。
