import { Marked } from 'marked';
import { createHighlighter, type Highlighter } from 'shiki';

let highlighter: Promise<Highlighter> | null = null;
function getHighlighter() {
  highlighter ??= createHighlighter({ themes: ['github-dark'], langs: ['csharp', 'json', 'shell'] });
  return highlighter;
}

export async function highlight(code: string, lang = 'csharp'): Promise<string> {
  const h = await getHighlighter();
  const known = h.getLoadedLanguages().includes(lang) ? lang : 'text';
  return h.codeToHtml(code.replace(/\n$/, ''), { lang: known, theme: 'github-dark' });
}

// Markdown of the docs -> HTML, with code blocks highlighted and "### " headings given ids for the page index
export async function renderMarkdown(md: string): Promise<{ html: string; headings: { id: string; text: string }[] }> {
  const h = await getHighlighter();
  const headings: { id: string; text: string }[] = [];
  const marked = new Marked({
    renderer: {
      code({ text, lang }) {
        const l = lang && h.getLoadedLanguages().includes(lang) ? lang : 'text';
        return h.codeToHtml(text, { lang: l, theme: 'github-dark' });
      },
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const plain = text.replace(/<[^>]+>/g, '');
        const id = plain.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        // A guide section's "### " is a heading of its own page: one level up
        const level = Math.max(2, depth - 1);
        if (level <= 3) headings.push({ id, text: plain });
        return `<h${level} id="${id}">${text}</h${level}>`;
      },
    },
  });
  const html = await marked.parse(md);
  return { html, headings };
}
