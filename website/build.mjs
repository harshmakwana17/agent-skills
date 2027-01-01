import { build } from "esbuild";
import { cpSync, readFileSync, writeFileSync } from "node:fs";

const out = process.argv[2] || "dist";
cpSync("public", out, { recursive: true });
const { outputFiles } = await build({
  write: false,
  entryPoints: ["main.jsx"],
  external: ["*.webp", "*.woff2"],
  bundle: true,
  minify: true,
  // Escape embedded multiline vendor styles in the checked-in bundle.
  supported: { "template-literal": false },
  outfile: out + "/cinema.js",
  define: {
    STUDIO: JSON.stringify(
      out === "../docs"
        ? "./studio/"
        : "https://harshmakwana17.github.io/agent-skills/studio/",
    ),
  },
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
writeFileSync(out + "/index.html", html);
