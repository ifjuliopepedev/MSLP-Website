import { getDocs, typeUrl, localizeSection } from '../../lib/docs';

// Everything the docs search can find: guide pages, systems, types and members
export async function GET() {
  const docs = await getDocs();
  const out: { n: string; k: string; u: string; p?: string }[] = [];  // p: Portuguese name
  if (docs) {
    out.push({ n: 'Getting started', k: 'guide', u: '/docs', p: 'Começar' });
    for (const g of docs.guide) {
      const pt = localizeSection(g, 'pt');
      out.push({ n: g.title.replace(/\s*\(.*\)/, ''), k: 'guide', u: `/docs/${g.slug}`, ...(pt.translated ? { p: pt.title.replace(/\s*\(.*\)/, '') } : {}) });
    }
    for (const s of docs.systems) {
      out.push({ n: s.title, k: 'system', u: `/docs/api/${s.slug}` });
      for (const t of s.types) {
        const url = typeUrl(t);
        out.push({ n: t.shortName, k: t.kind, u: url });
        for (const m of t.members) out.push({ n: `${t.shortName}.${m.name}`, k: m.kind, u: `${url}#${`${m.kind}-${m.name}`.toLowerCase()}` });
      }
    }
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
}
