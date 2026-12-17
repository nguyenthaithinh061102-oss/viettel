import fs from "node:fs";
import path from "node:path";

const src = path.resolve("public/lap-wifi-viettel/style.css");
const dest = path.resolve("src/app/(user)/lap-wifi-viettel/lpb.css");

let css = fs.readFileSync(src, "utf8");
css = css.replace(/url\("\.\/media\//g, 'url("/lap-wifi-viettel/media/');
css = css.replace(/--header:\d+px/g, "--header:64px");

const fonts = [];
css = css.replace(/@font-face\{[^}]+\}/g, (m) => {
  fonts.push(m);
  return "";
});

function scopeBlock(block, prefix = ".lpb") {
  let out = "";
  let i = 0;
  while (i < block.length) {
    if (block[i] === "@") {
      const atStart = i;
      while (i < block.length && block[i] !== "{") i++;
      const atHeader = block.slice(atStart, i);
      if (!block[i]) {
        out += atHeader;
        break;
      }
      i++;
      let depth = 1;
      const innerStart = i;
      while (i < block.length && depth > 0) {
        if (block[i] === "{") depth++;
        else if (block[i] === "}") depth--;
        if (depth > 0) i++;
      }
      const inner = block.slice(innerStart, i);
      i++;
      if (/^@(media|supports|layer)\b/.test(atHeader.trim())) {
        out += `${atHeader}{${scopeBlock(inner, prefix)}}`;
      } else {
        out += `${atHeader}{${inner}}`;
      }
      continue;
    }

    if (/\s/.test(block[i])) {
      out += block[i];
      i++;
      continue;
    }

    const selStart = i;
    while (i < block.length && block[i] !== "{") i++;
    if (!block[i]) {
      out += block.slice(selStart);
      break;
    }
    const selector = block.slice(selStart, i).trim();
    i++;
    let depth = 1;
    const declStart = i;
    while (i < block.length && depth > 0) {
      if (block[i] === "{") depth++;
      else if (block[i] === "}") depth--;
      if (depth > 0) i++;
    }
    const decls = block.slice(declStart, i);
    i++;

    const scoped = selector
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        if (s === ":root" || s === "html" || s === "body") return prefix;
        if (/^(body|html)([.\s:[#+>~]|$)/.test(s)) {
          return s.replace(/^(body|html)/, prefix);
        }
        if (s.startsWith(prefix + " ") || s === prefix) return s;
        return `${prefix} ${s}`;
      })
      .join(",");

    out += `${scoped}{${decls}}`;
  }
  return out;
}

const extra = `
.lpb{padding-bottom:0}
`;

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, `${fonts.join("\n")}\n${scopeBlock(css)}\n${extra}`);
console.log("wrote", dest, fs.statSync(dest).size);