export function slugifyTitle(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function looksLikeHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function textToHtml(value: string) {
  if (!value.trim()) return "";
  if (looksLikeHtml(value)) return value;
  return value
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `<p>${escapeHtml(part).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

export const postTableClass =
  "overflow-x-auto [&_table]:my-4 [&_table]:w-full [&_table]:min-w-[28rem] [&_table]:border-collapse [&_table]:text-sm [&_th]:min-w-24 [&_th]:border [&_th]:border-[#e5e5e5] [&_th]:bg-[#f7f7f8] [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-semibold [&_td]:min-w-24 [&_td]:border [&_td]:border-[#e5e5e5] [&_td]:px-2.5 [&_td]:py-1.5 [&_td]:align-top";

export function sanitizePostHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[\s\S]*?>/gi, "")
    .replace(/\son\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

export function markdownToHtml(markdown: string) {
  const escaped = escapeHtml(markdown.trim());
  if (!escaped) return "";
  const withInline = escaped
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const lines = withInline.split("\n");
  const blocks: string[] = [];
  let list: string[] = [];
  function flushList() {
    if (list.length === 0) return;
    blocks.push(`<ul>${list.join("")}</ul>`);
    list = [];
  }
  function cellsOf(line: string) {
    return line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
  }
  function isTableSeparator(line: string) {
    const cells = cellsOf(line);
    return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
  }
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const item = line.match(/^- (.+)$/);
    if (item) {
      list.push(`<li>${item[1]}</li>`);
      continue;
    }
    flushList();
    if (line.trim().startsWith("|")) {
      const tableLines = [line];
      while (lines[index + 1]?.trim().startsWith("|")) {
        index += 1;
        tableLines.push(lines[index]);
      }
      const rows = tableLines.filter((row) => !isTableSeparator(row)).map(cellsOf);
      if (rows.length > 0) {
        const head = rows[0]
          .map((cell) => `<th>${cell || "<br>"}</th>`)
          .join("");
        const body = rows
          .slice(1)
          .map(
            (row) =>
              `<tr>${row.map((cell) => `<td>${cell || "<br>"}</td>`).join("")}</tr>`
          )
          .join("");
        blocks.push(`<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`);
      }
      continue;
    }
    if (!line.trim()) continue;
    if (line.startsWith("### ")) blocks.push(`<h3>${line.slice(4)}</h3>`);
    else if (line.startsWith("## ")) blocks.push(`<h2>${line.slice(3)}</h2>`);
    else if (line.startsWith("# ")) blocks.push(`<h1>${line.slice(2)}</h1>`);
    else blocks.push(`<p>${line}</p>`);
  }
  flushList();
  return blocks.join("");
}

export function htmlToMarkdown(html: string) {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(html, "text/html");
  function walk(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (!(node instanceof HTMLElement)) return "";
    const inner = Array.from(node.childNodes).map(walk).join("");
    if (node.tagName === "TABLE") return markdownTable(node);
    switch (node.tagName) {
      case "H1":
        return `# ${inner}\n\n`;
      case "H2":
        return `## ${inner}\n\n`;
      case "H3":
        return `### ${inner}\n\n`;
      case "P":
        return `${inner}\n\n`;
      case "STRONG":
      case "B":
        return `**${inner}**`;
      case "EM":
      case "I":
        return `*${inner}*`;
      case "CODE":
        return `\`${inner}\``;
      case "LI":
        return `- ${inner}\n`;
      case "UL":
      case "OL":
        return `${inner}\n`;
      case "BR":
        return "\n";
      case "A":
        return `[${inner}](${node.getAttribute("href") ?? ""})`;
      case "IMG":
        return `![${node.getAttribute("alt") ?? ""}](${node.getAttribute("src") ?? ""})`;
      default:
        return inner;
    }
  }
  return walk(doc.body).replace(/\n{3,}/g, "\n\n").trim();
}

function markdownTable(table: HTMLElement) {
  const rows = Array.from(table.querySelectorAll("tr")).map((row) =>
    Array.from(row.children).map(
      (cell) => (cell.textContent ?? "").replace(/\|/g, "\\|").trim() || " "
    )
  );
  if (rows.length === 0) return "";
  const width = Math.max(...rows.map((row) => row.length));
  const line = (row: string[]) => {
    const cells = row.slice();
    while (cells.length < width) cells.push(" ");
    return `| ${cells.join(" | ")} |`;
  };
  const separator = `| ${Array.from({ length: width }, () => "---").join(" | ")} |`;
  return `${[line(rows[0]), separator, ...rows.slice(1).map(line)].join("\n")}\n\n`;
}
