import { build } from "esbuild";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const read = (name) =>
  existsSync("src/" + name) ? readFileSync("src/" + name, "utf8") : "";
const modules = ["scene", "calculator", "services", "main"];
await build({
  stdin: {
    contents: modules
      .filter((n) => read(n + ".js"))
      .map((n) => 'import "./src/' + n + '.js"')
      .join(";"),
    resolveDir: process.cwd(),
  },
  bundle: true,
  loader: { ".webp": "dataurl" },
  minify: true,
  outfile: "public/app.js",
  legalComments: "eof",
});
writeFileSync(
  "public/style.css",
  ["main", "calculator", "services"].map((n) => read(n + ".css")).join("\n"),
);
writeFileSync(
  "public/index.html",
  read("page.html").replace(/<!--(\w+)-->/g, (_, name) => read(name + ".html")),
);
