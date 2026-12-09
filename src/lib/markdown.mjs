function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const HL_LANGUAGES = new Set(['js', 'javascript', 'ts', 'typescript', 'json']);

const HL_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'break', 'continue', 'new', 'class', 'extends',
  'super', 'this', 'import', 'from', 'export', 'default', 'async', 'await',
  'yield', 'try', 'catch', 'finally', 'throw', 'typeof', 'instanceof', 'in',
  'of', 'delete', 'void', 'static', 'get', 'set', 'true', 'false', 'null',
  'undefined'
]);

const HL_TOKEN = /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b([A-Za-z_$][\w$]*)\b|\b(\d+(?:\.\d+)?)\b/g;

function highlightLine(line) {
  let result = '';
  let last = 0;
  HL_TOKEN.lastIndex = 0;
  let match = HL_TOKEN.exec(line);
  while (match) {
    result += line.slice(last, match.index);
    if (match[1]) {
      result += `<span class="hl-comment">${match[1]}</span>`;
    } else if (match[2]) {
      result += `<span class="hl-string">${match[2]}</span>`;
    } else if (match[3]) {
      result += HL_KEYWORDS.has(match[3])
        ? `<span class="hl-keyword">${match[3]}</span>`
        : match[3];
    } else {
      result += `<span class="hl-number">${match[4]}</span>`;
    }
    last = HL_TOKEN.lastIndex;
    match = HL_TOKEN.exec(line);
  }
  return result + line.slice(last);
}

function highlightCode(code, language) {
  const escaped = code.split('\n').map((line) => escapeHtml(line));
  if (!HL_LANGUAGES.has(language)) return escaped.join('\n');
  return escaped.map((line) => highlightLine(line)).join('\n');
}

function inline(text, ctx) {
  let value = escapeHtml(text);
  if (ctx && ctx.footnoteDefs) {
    value = value.replace(/\[\^([A-Za-z0-9_-]+)\]/g, (full, id) => {
      if (!ctx.footnoteDefs.has(id)) return full;
      if (!ctx.footnoteNumbers.has(id)) {
        ctx.footnoteNumbers.set(id, ctx.footnoteNumbers.size + 1);
      }
      const number = ctx.footnoteNumbers.get(id);
      return `<sup><a href="#fn-${id}" id="fnref-${id}">${number}</a></sup>`;
    });
  }
  return value
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function splitRow(line) {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  return row.split('|').map((cell) => cell.trim());
}

function renderParagraphs(lines, ctx) {
  const paragraphs = [];
  let current = [];
  for (const line of lines) {
    if (line.trim()) {
      current.push(line.trim());
    } else if (current.length) {
      paragraphs.push(current.join(' '));
      current = [];
    }
  }
  if (current.length) paragraphs.push(current.join(' '));
  return paragraphs.map((text) => `<p>${inline(text, ctx)}</p>`).join('\n');
}

function renderBlockquote(quoteLines, out, ctx) {
  const marker = quoteLines.length
    ? quoteLines[0].match(/^\[!(NOTE|TIP|WARNING|IMPORTANT)\]\s*(.*)$/i)
    : null;
  if (marker) {
    const type = marker[1].toLowerCase();
    const rest = marker[2] ? [marker[2], ...quoteLines.slice(1)] : quoteLines.slice(1);
    out.push(`<div class="callout callout-${type}">`);
    out.push(`<p class="callout-label">${type.charAt(0).toUpperCase()}${type.slice(1)}</p>`);
    const body = renderParagraphs(rest, ctx);
    if (body) out.push(body);
    out.push('</div>');
    return;
  }
  out.push('<blockquote>');
  const body = renderParagraphs(quoteLines, ctx);
  if (body) out.push(body);
  out.push('</blockquote>');
}

function renderListItem(text, ctx) {
  const task = text.match(/^\[([ xX])\]\s+(.*)$/);
  if (task) {
    const done = task[1].toLowerCase() === 'x';
    return {
      className: done ? 'is-done' : '',
      html: `<input type="checkbox" disabled${done ? ' checked' : ''}> ${inline(task[2], ctx)}`
    };
  }
  return { className: '', html: inline(text, ctx) };
}

export function parseFrontmatter(source) {
  const match = String(source).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: String(source) };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (pair) data[pair[1]] = pair[2].replace(/^["']|["']$/g, '');
  }
  return { data, body: match[2] };
}

export function renderMarkdown(source) {
  const lines = String(source).split(/\r?\n/);
  const headings = [];
  const out = [];
  const headingCounts = new Map();
  const footnoteDefs = new Map();
  const footnoteNumbers = new Map();
  const ctx = { footnoteDefs, footnoteNumbers };
  let paragraph = [];
  let list = null;
  let listItems = [];
  let code = null;
  let codeLanguage = '';

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${inline(paragraph.join(' '), ctx)}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      const items = listItems
        .map((item) => `<li${item.className ? ` class="${item.className}"` : ''}>${item.html}</li>`)
        .join('');
      out.push(`<${list}>${items}</${list}>`);
      list = null;
      listItems = [];
    }
  };

  const content = [];
  let inFence = false;
  for (const line of lines) {
    if (line.startsWith('```')) inFence = !inFence;
    const definition = !inFence && line.match(/^\[\^([A-Za-z0-9_-]+)\]:\s*(.*)$/);
    if (definition) footnoteDefs.set(definition[1], definition[2]);
    else content.push(line);
  }

  for (let i = 0; i < content.length; i += 1) {
    const line = content[i];

    if (line.startsWith('```')) {
      flushParagraph();
      flushList();
      if (code) {
        out.push(`<pre><code>${highlightCode(code.join('\n'), codeLanguage)}</code></pre>`);
        code = null;
        codeLanguage = '';
      } else {
        code = [];
        codeLanguage = line.slice(3).trim().toLowerCase();
      }
      continue;
    }
    if (code) {
      code.push(line);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const text = heading[2].trim();
      const base = slugify(text);
      const seen = headingCounts.get(base) || 0;
      headingCounts.set(base, seen + 1);
      const id = seen ? `${base}-${seen + 1}` : base;
      headings.push({ level, text, id });
      out.push(`<h${level} id="${id}">${inline(text, ctx)}</h${level}>`);
      continue;
    }

    const quote = line.match(/^\s*>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      flushList();
      const quoteLines = [quote[1]];
      let index = i + 1;
      while (index < content.length) {
        const next = content[index].match(/^\s*>\s?(.*)$/);
        if (!next) break;
        quoteLines.push(next[1]);
        index += 1;
      }
      renderBlockquote(quoteLines, out, ctx);
      i = index - 1;
      continue;
    }

    if (line.includes('|') && i + 1 < content.length) {
      const headerCells = splitRow(line);
      const separatorCells = splitRow(content[i + 1]);
      const isSeparator = separatorCells.length === headerCells.length
        && separatorCells.every((cell) => /^:?-+:?$/.test(cell));
      if (headerCells.some((cell) => cell.length) && isSeparator) {
        flushParagraph();
        flushList();
        out.push('<table>');
        out.push('<thead>');
        out.push(`<tr>${headerCells.map((cell) => `<th>${inline(cell, ctx)}</th>`).join('')}</tr>`);
        out.push('</thead>');
        const rows = [];
        let index = i + 2;
        while (index < content.length && content[index].trim() && content[index].includes('|')) {
          const cells = splitRow(content[index]);
          while (cells.length < headerCells.length) cells.push('');
          rows.push(`<tr>${cells.slice(0, headerCells.length).map((cell) => `<td>${inline(cell, ctx)}</td>`).join('')}</tr>`);
          index += 1;
        }
        out.push('<tbody>');
        if (rows.length) out.push(...rows);
        out.push('</tbody>');
        out.push('</table>');
        i = index - 1;
        continue;
      }
    }

    const item = line.match(/^\s*[-*]\s+(.*)$/);
    if (item) {
      flushParagraph();
      if (list !== 'ul') {
        flushList();
        list = 'ul';
      }
      listItems.push(renderListItem(item[1], ctx));
      continue;
    }
    const ordered = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      if (list !== 'ol') {
        flushList();
        list = 'ol';
      }
      listItems.push(renderListItem(ordered[1], ctx));
      continue;
    }
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  if (code) out.push(`<pre><code>${highlightCode(code.join('\n'), codeLanguage)}</code></pre>`);

  if (footnoteNumbers.size) {
    const ordered = [...footnoteNumbers.entries()].sort((a, b) => a[1] - b[1]);
    out.push('<section class="footnotes">');
    out.push('<ol>');
    for (const [id] of ordered) {
      const text = footnoteDefs.get(id) || '';
      out.push(`<li id="fn-${id}">${inline(text)} <a href="#fnref-${id}" class="footnote-backref">Back</a></li>`);
    }
    out.push('</ol>');
    out.push('</section>');
  }

  return { html: out.join('\n'), headings };
}
