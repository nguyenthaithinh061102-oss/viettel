import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync("public/lap-wifi-viettel/index.html", "utf8");
const svg = html.match(/<svg[\s\S]*?<\/svg>/)[0];
const main = html.match(/<main>([\s\S]*?)<\/main>/)[1];
const out = path.resolve("src/app/(user)/lap-wifi-viettel/lpb-body.html");
fs.writeFileSync(out, `${svg}\n${main.trim()}\n`);
console.log("wrote", out, fs.statSync(out).size);