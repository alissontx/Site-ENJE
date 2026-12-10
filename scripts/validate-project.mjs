import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const projectRoot = process.cwd();
const requiredFiles = [
  "index.html",
  "style.css",
  "script.js",
  "gallery.php",
  "gallery-manifest.json",
  "robots.txt"
];

const missingFiles = requiredFiles.filter(file => !existsSync(join(projectRoot, file)));

if (missingFiles.length) {
  console.error(`Ficheiros em falta: ${missingFiles.join(", ")}`);
  process.exitCode = 1;
} else {
  const html = readFileSync(join(projectRoot, "index.html"), "utf8");
  const script = readFileSync(join(projectRoot, "script.js"), "utf8");
  const stylesheet = readFileSync(join(projectRoot, "style.css"), "utf8");
  const manifest = JSON.parse(readFileSync(join(projectRoot, "gallery-manifest.json"), "utf8"));

  const checks = [
    ["HTML com idioma definido", /<html[^>]+lang="pt-PT"/i.test(html)],
    ["Meta description presente", /<meta[^>]+name="description"/i.test(html)],
    ["Ligação ao CSS presente", /href="style\.css"/i.test(html)],
    ["JavaScript carregado com defer", /<script[^>]+defer(?:="")?[^>]+src="script\.js"[^>]*><\/script>/i.test(html)],
    ["Preferência de movimento reduzido", /prefers-reduced-motion/i.test(stylesheet)],
    ["Manifesto de galerias válido", Object.keys(manifest).length > 0],
    ["Estado de pesquisa acessível", /searchResultsStatus/.test(html) && /role="status"/.test(html)]
  ];

  let failedChecks = 0;

  for (const [label, passed] of checks) {
    console.log(`${passed ? "OK" : "FALHOU"} — ${label}`);
    if (!passed) failedChecks += 1;
  }

  if (failedChecks) {
    process.exitCode = 1;
  }
}
