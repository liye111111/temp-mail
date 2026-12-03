import fs from "node:fs";
import * as esbuild from "esbuild";
import { transform } from "esbuild";

const assets = [
  { input: "public/app-20260806.js", output: "public/app.min.js", loader: "js" },
  { input: "public/language-20260818.js", output: "public/language.min.js", loader: "js" },
  { input: "public/header-analyzer-20261127.js", output: "public/header-analyzer.min.js", loader: "js" },
  { input: "public/domain-auth-checker-20261201.js", output: "public/domain-auth-checker.min.js", loader: "js" },
  { input: "public/json-formatter-20261203.js", output: "public/json-formatter.min.js", loader: "js", bundle: true },
  { input: "public/base64-tool-20261201.js", output: "public/base64-tool.min.js", loader: "js" },
  { input: "public/url-codec-20261201.js", output: "public/url-codec.min.js", loader: "js" },
  { input: "public/jwt-decoder-20261201.js", output: "public/jwt-decoder.min.js", loader: "js" },
  { input: "public/unix-timestamp-20261201.js", output: "public/unix-timestamp.min.js", loader: "js" },
  { input: "public/uuid-generator-20261201.js", output: "public/uuid-generator.min.js", loader: "js" },
  { input: "public/qr-code-generator-20261201.js", output: "public/qr-code-generator.min.js", loader: "js", bundle: true },
  { input: "public/styles-20260806.css", output: "public/site.min.css", loader: "css" },
  { input: "assets/content.css", output: "public/content.min.css", loader: "css" },
];

for (const asset of assets) {
  if (asset.bundle) {
    await esbuild.build({
      entryPoints: [asset.input],
      outfile: asset.output,
      bundle: true,
      minify: true,
      format: "iife",
      platform: "browser",
      target: "es2022",
      legalComments: "none",
    });
    continue;
  }

  const source = fs.readFileSync(asset.input, "utf8");
  const result = await transform(source, {
    loader: asset.loader,
    minify: true,
    legalComments: "none",
    target: asset.loader === "js" ? "es2022" : undefined,
  });
  fs.writeFileSync(asset.output, result.code);
}

console.log(`Minified ${assets.length} static asset(s).`);
