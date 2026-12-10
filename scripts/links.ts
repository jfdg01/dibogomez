import { readFileSync } from "node:fs";

const html = ["build/index.html", "build/es/index.html"].map((f) => readFileSync(f, "utf8")).join("");
const urls = [...new Set([...html.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]))];

const broken: string[] = [];
for (const url of urls) {
  const status = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20_000) })
    .then((r) => String(r.status))
    .catch((e: Error) => e.message);
  if (!/^[23]\d\d$/.test(status)) broken.push(`- ${url}: ${status}`);
}

console.log(broken.length ? broken.join("\n") : `${urls.length} enlaces responden.`);
process.exitCode = broken.length ? 1 : 0;
