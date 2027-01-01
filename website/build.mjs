import { execFileSync } from "node:child_process";
import { landing } from "./search.mjs";
import { build } from "esbuild";
import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const out = process.argv[2] || "dist";
if (out === "../dist")
  cpSync("../docs", out, {
    recursive: true,
    filter: (path) => !path.endsWith("landing-backup.html"),
  });
cpSync("public", out, { recursive: true });
if (out !== "../docs" && existsSync("../docs/downloads")) {
  cpSync("../docs/downloads", out + "/downloads", { recursive: true });
}
await build({
  entryPoints: ["pack.js"],
  bundle: true,
  minify: true,
  format: "esm",
  outfile: out + "/pack.mjs",
});
await build({
  entryPoints: ["lottie-web/build/player/lottie_light"],
  bundle: true,
  minify: true,
  format: "esm",
  outfile: out + "/motion-player.mjs",
});
const define = {
  SKILL_PAGES: JSON.stringify(out === "../dist"),
  STUDIO: JSON.stringify(
    out !== "dist"
      ? "./studio/"
      : "https://harshmakwana17.github.io/corekit/studio/",
  ),
};
const { outputFiles } = await build({
  write: false,
  entryPoints: ["main.jsx"],
  external: ["./motion-player.mjs", "./pack.mjs", "*.webp", "*.woff2"],
  bundle: true,
  minify: true,
  // Escape embedded multiline vendor styles in the checked-in bundle.
  supported: { "template-literal": false },
  outfile: out + "/cinema.js",
  define,
});

// Give cached Pages assets a new URL whenever their compiled bytes change.
let html = readFileSync("index.html", "utf8");
for (const file of outputFiles) {
  const name = file.path.split(/[/\\]/).pop();
  writeFileSync(file.path, file.contents);
  html = html.replace(
    `./${name}"`,
    `./${name}?v=${encodeURIComponent(file.hash)}"`,
  );
}
// Paint the same navigation as React while the deferred app downloads.
const header = await build({
  stdin: {
    contents: `
      import React from "react";
      import { renderToStaticMarkup } from "react-dom/server";
      import { Header } from "./Navigation";
      process.stdout.write(renderToStaticMarkup(
        <Header repo="https://github.com/harshmakwana17/corekit" paused />
      ));`,
    loader: "jsx",
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: "node",
  write: false,
  loader: { ".css": "empty" },
  external: ["./motion-player.mjs", "./pack.mjs"],
  define: { ...define, "process.env.NODE_ENV": '"production"' },
});
const markup = execFileSync(process.execPath, ["--input-type=commonjs"], {
  input: header.outputFiles[0].contents,
  encoding: "utf8",
});
writeFileSync(out + "/index.html", landing(html, out).replace(
  '<div id="root">', () => '<div id="root">' + markup,
));
