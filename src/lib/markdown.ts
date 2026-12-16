// Tiny, safe Markdown renderer for blog posts (headings, lists, bold, italic, code, links, paragraphs).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(s: string) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

export function renderMarkdown(md: string) {
  const out: string[] = [];
  const blocks = md.replace(/\r/g, "").split(/\n{2,}/);
  for (const block of blocks) {
    if (block.startsWith("```")) {
      out.push(`<pre><code>${esc(block.replace(/^```\w*\n?|```$/g, ""))}</code></pre>`);
      continue;
    }
    const lines = block.split("\n");
    if (lines.every((l) => /^\s*[-*] /.test(l))) {
      out.push("<ul>" + lines.map((l) => `<li>${inline(l.replace(/^\s*[-*] /, ""))}</li>`).join("") + "</ul>");
    } else if (lines.every((l) => /^\s*\d+\. /.test(l))) {
      out.push("<ol>" + lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\. /, ""))}</li>`).join("") + "</ol>");
    } else if (/^#{1,3} /.test(block)) {
      const level = block.match(/^#+/)![0].length + 1;
      out.push(`<h${level}>${inline(block.replace(/^#+ /, ""))}</h${level}>`);
    } else if (block.trim()) {
      out.push(`<p>${lines.map(inline).join("<br>")}</p>`);
    }
  }
  return out.join("\n");
}
