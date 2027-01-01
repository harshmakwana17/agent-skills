import { build } from "esbuild";
import { cpSync, copyFileSync } from "node:fs";

const out = process.argv[2] || "dist";
cpSync("public", out, { recursive: true });
copyFileSync("index.html", out + "/index.html");
await build({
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
