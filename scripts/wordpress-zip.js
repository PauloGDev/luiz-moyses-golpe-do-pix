// Empacota dist/ como plugin WordPress: entrega/moyses-lp-golpe-do-pix.zip
// Uso: npm run build:wordpress (roda o build antes). Sem dependências externas.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { deflateRawSync } from "node:zlib";
import { loadEnv } from "vite";
import { basePathFromSiteUrl, normalizeSiteUrl } from "./seo.js";

const PLUGIN = "moyses-lp-golpe-do-pix";
const root = process.cwd();
const dist = resolve(root, "dist");
const outDir = resolve(root, "entrega");

const env = loadEnv("production", root, "");
const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL);
const base = basePathFromSiteUrl(siteUrl);
if (!siteUrl || base === "/") throw new Error("O plugin WordPress exige VITE_SITE_URL com subpasta, por exemplo https://moysesadvogados.com.br/golpe-do-pix");
const slug = base.replace(/^\/|\/$/g, "");
if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Subpasta inválida para o plugin: "${slug}". Use apenas letras minúsculas, números e hífen.`);
if (!existsSync(resolve(dist, "index.html"))) throw new Error("dist/index.html não encontrado. Rode npm run build antes.");

const { version } = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const fill = (text) => text.replaceAll("__LP_PATH__", slug).replaceAll("__VERSION__", version).replaceAll("__SITE_URL__", siteUrl);

const entries = [
  { name: `${PLUGIN}/${PLUGIN}.php`, data: Buffer.from(fill(readFileSync(resolve(root, "wordpress", `${PLUGIN}.php`), "utf8"))) },
  { name: `${PLUGIN}/readme.txt`, data: Buffer.from(fill(readFileSync(resolve(root, "wordpress", "readme.txt"), "utf8"))) },
  { name: `${PLUGIN}/index.php`, data: Buffer.from("<?php\n// Silence is golden.\n") },
];
const walk = (dir) => readdirSync(dir).flatMap((item) => {
  const full = join(dir, item);
  return statSync(full).isDirectory() ? walk(full) : [full];
});
for (const file of walk(dist)) {
  entries.push({ name: `${PLUGIN}/lp/${relative(dist, file).split("\\").join("/")}`, data: readFileSync(file), mtime: statSync(file).mtime });
}

// --- Escrita de ZIP (PKZIP 2.0, deflate) ---
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const dosDateTime = (date) => ({
  time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
  date: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
});

const locals = [];
const centrals = [];
let offset = 0;
for (const entry of entries) {
  const name = Buffer.from(entry.name, "utf8");
  const compressed = deflateRawSync(entry.data, { level: 9 });
  const useDeflate = compressed.length < entry.data.length;
  const body = useDeflate ? compressed : entry.data;
  const crc = crc32(entry.data);
  const { time, date } = dosDateTime(entry.mtime || new Date());

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // nomes em UTF-8
  local.writeUInt16LE(useDeflate ? 8 : 0, 8);
  local.writeUInt16LE(time, 10);
  local.writeUInt16LE(date, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(body.length, 18);
  local.writeUInt32LE(entry.data.length, 22);
  local.writeUInt16LE(name.length, 26);
  local.writeUInt16LE(0, 28);
  locals.push(local, name, body);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(0x0314, 4); // criado em Unix, versão 2.0
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(useDeflate ? 8 : 0, 10);
  central.writeUInt16LE(time, 12);
  central.writeUInt16LE(date, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(body.length, 20);
  central.writeUInt32LE(entry.data.length, 24);
  central.writeUInt16LE(name.length, 28);
  central.writeUInt32LE(((0o100644 << 16) >>> 0), 38); // permissão rw-r--r--
  central.writeUInt32LE(offset, 42);
  centrals.push(central, name);

  offset += local.length + name.length + body.length;
}
const centralSize = centrals.reduce((sum, part) => sum + part.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(entries.length, 8);
end.writeUInt16LE(entries.length, 10);
end.writeUInt32LE(centralSize, 12);
end.writeUInt32LE(offset, 16);

mkdirSync(outDir, { recursive: true });
const zipPath = resolve(outDir, `${PLUGIN}.zip`);
writeFileSync(zipPath, Buffer.concat([...locals, ...centrals, end]));
console.log(`[wordpress] ${relative(root, zipPath)} gerado com ${entries.length} arquivos (versão ${version}, endereço ${siteUrl}/).`);
