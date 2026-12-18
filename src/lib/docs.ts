import { marked } from 'marked';
import { aiDocs } from '../config';

// The AI guide from the Mod Creator repository, as HTML. Null until the repository has the ai-docs folder.
export async function getGuideHtml(): Promise<string | null> {
  try {
    const res = await fetch(aiDocs.guide, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return null;
    const markdown = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
    return await marked.parse(markdown);
  } catch {
    return null;
  }
}
