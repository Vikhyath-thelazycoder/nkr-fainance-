import { build } from "esbuild";
import { copyFileSync, cpSync } from "node:fs";
await build({
  stdin: {
    contents: ["world", "calculator", "experience", "main"].map((n) => `import "./src/${n}.js"`).join(";"),
    resolveDir: process.cwd(),
  },
  bundle: true,
  minify: true,
  outfile: "public/app.js",
  legalComments: "eof",
});
copyFileSync("src/page.html", "public/index.html");
copyFileSync("src/style.css", "public/style.css");
cpSync("src/stills", "public/stills", { recursive: true });
