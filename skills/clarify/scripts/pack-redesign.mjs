#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const USAGE = "Usage: node pack-redesign.mjs <built folder> --source <folder> --out <app.html> [--limit <bytes>]";
const LIMIT = 5 * 1024 * 1024;
const TYPES = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff" };

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;
const fail = (lines) => {
  for (const line of [lines].flat()) console.error(line);
  process.exit(1);
};
const files = (at) => readdirSync(at, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));

const args = process.argv.slice(2);
const option = (name) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? undefined : args.splice(at, 2)[1];
};
const source = option("source"), out = option("out"), limit = Number(option("limit") ?? LIMIT);
const [built] = args;
if (args.length !== 1 || !source || !out || !(limit > 0)) fail(USAGE);
if (!existsSync(join(built, "index.html"))) fail(`${built} holds no index.html; build the app first`);
if (!statSync(source, { throwIfNoEntry: false })?.isDirectory()) fail(`${source} is not a folder`);

const problems = [], parts = [];
const fileOf = (address, from = built) => {
  const path = address.split(/[?#]/)[0];
  const file = path.startsWith("/") ? join(built, path) : resolve(from, path);
  return existsSync(file) && statSync(file).isFile() ? file : null;
};
const inlined = new Set();
const text = (file) => {
  inlined.add(file);
  const body = readFileSync(file, "utf8");
  parts.push([relative(built, file), gzipSync(body).length]);
  return body;
};
const dataUrl = (file) => {
  const type = TYPES[extname(file).toLowerCase()];
  if (!type) return null;
  const body = readFileSync(file);
  if (!inlined.has(file)) parts.push([relative(built, file), body.length]);
  inlined.add(file);
  return `data:${type};base64,${body.toString("base64")}`;
};
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1];

const styles = (file) =>
  text(file).replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]+))\s*\)/g, (whole, double, single, bare) => {
    const address = double ?? single ?? bare;
    if (/^(data:|#)/.test(address)) return whole;
    const at = fileOf(address, join(file, ".."));
    const url = at && dataUrl(at);
    if (!url) problems.push(`${relative(built, file)} loads ${address}`);
    return url ? `url(${url})` : whole;
  });
const script = (file) => text(file).replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "\\x3c!--");

const scripts = [];
let page = readFileSync(join(built, "index.html"), "utf8")
  .replace(/<script\b[^>]*\ssrc\s*=[^>]*>\s*<\/script>/gi, (tag) => {
    const file = fileOf(attribute(tag, "src") ?? "");
    if (file) scripts.push(`<script type="module">${script(file)}</script>`);
    else problems.push(`index.html loads ${attribute(tag, "src")}`);
    return "";
  })
  .replace(/<link\b[^>]*>/gi, (tag) => {
    if (attribute(tag, "rel") !== "stylesheet") return "";
    const file = fileOf(attribute(tag, "href") ?? "");
    if (!file) problems.push(`index.html loads ${attribute(tag, "href")}`);
    return file ? `<style>${styles(file)}</style>` : "";
  })
  .replace(/(<img\b[^>]*\ssrc\s*=\s*["'])([^"']+)(["'])/gi, (whole, before, address, after) => {
    if (address.startsWith("data:")) return whole;
    const file = fileOf(address), url = file && dataUrl(file);
    if (!url) problems.push(`index.html loads ${address}`);
    return url ? before + url + after : whole;
  });
if (!/<head[^>]*>/i.test(page) || !/<\/body>/i.test(page)) fail("index.html needs a <head> and a <body>");

const runtime = readFileSync(fileURLToPath(new URL("../assets/redesign-runtime.js", import.meta.url)), "utf8");
page = page.replace(/<head[^>]*>/i, (head) => `${head}<script>${runtime}</script>`);
const end = page.toLowerCase().lastIndexOf("</body>");
page = page.slice(0, end) + scripts.join("") + page.slice(end);

for (const file of files(built)) {
  const name = relative(built, file);
  for (const quoted of ['"', "'", "`"].flatMap((q) => [`${q}/${name}${q}`, `${q}./${name}${q}`])) {
    const url = page.includes(quoted) && dataUrl(file);
    if (url) page = page.replaceAll(quoted, () => quoted[0] + url + quoted[0]);
  }
  if (inlined.has(file) || name === "index.html" || !page.includes(name.split("/").pop())) continue;
  problems.push(`the app loads ${name} by its address; ${/\.m?js$/.test(name) ? "build one script, without code splitting" : "import it so the build inlines it"}`);
}
if (problems.length) fail([...new Set(problems)].map((p) => `Not self-contained: ${p}`));

const app = gzipSync(page, { level: 9 }).length;
const packed = execFileSync("tar", ["-cz", "-C", source, "."], { maxBuffer: 512 * 1024 * 1024 }).length;
if (app + packed > limit) {
  for (const file of files(source)) parts.push([`source ${relative(source, file)}`, gzipSync(readFileSync(file)).length]);
  const largest = parts.sort((a, b) => b[1] - a[1]).slice(0, 8);
  fail([`The redesign takes ${mb(app + packed)} packed, over ${mb(limit)}. Its largest parts:`, ...largest.map(([name, size]) => `  ${mb(size)}  ${name}`)]);
}
writeFileSync(out, page);
console.log(`Packed ${out}: app ${mb(app)}, source ${mb(packed)}, of ${mb(limit)}`);
