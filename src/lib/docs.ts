// Reads the AI docs that the game generates (ai-docs in the Mod Creator repository) and turns them into
// site pages: guide sections, systems, types and their members. Same source for people and for AI.
import fs from 'node:fs/promises';
import path from 'node:path';
import { aiDocs } from '../config';

// ── Model ────────────────────────────────────────────────────────────────────────────────────────────

export type MemberKind = 'value' | 'const' | 'field' | 'property' | 'event' | 'constructor' | 'method';

export interface Member {
  kind: MemberKind;
  name: string;
  signature: string;
  description: string[];
  isStatic: boolean;
}

export interface TypeDoc {
  name: string;        // full name: "Jobs.Farming.Plot"
  shortName: string;   // "Plot"
  namespace: string;
  kind: string;        // class, struct, interface, enum, record
  declaration: string;
  summary: string[];
  members: Member[];
  nested: string[];
  source: string;      // path in the game project
  code: string;        // the whole stub of this type, as published
  system: SystemDoc;
  slug: string;
}

export interface SystemDoc {
  slug: string;
  title: string;
  intro: string;       // markdown
  types: TypeDoc[];
}

export interface GuideSection {
  slug: string;
  title: string;
  markdown: string;
}

export interface Docs {
  gameVersion: string;
  apiVersion: string;
  guide: GuideSection[];
  systems: SystemDoc[];
}

// ── Loading ──────────────────────────────────────────────────────────────────────────────────────────

// DOCS_DIR = a local ai-docs folder (to preview docs before pushing them). Otherwise the published ones.
async function readDoc(file: string): Promise<string | null> {
  const local = process.env.DOCS_DIR;
  try {
    if (local) return await fs.readFile(path.join(local, file), 'utf8');
    const res = await fetch(aiDocs.base + file, { signal: AbortSignal.timeout(20000) });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

let cache: Promise<Docs | null> | null = null;
export function getDocs(): Promise<Docs | null> {
  cache ??= load();
  return cache;
}

async function load(): Promise<Docs | null> {
  const index = await readDoc('llms.txt');
  const guideMd = await readDoc('guide.md');
  if (!index || !guideMd) {
    console.warn('[docs] ai-docs not reachable: the documentation pages are empty in this build.');
    return null;
  }

  const versions = index.match(/Game version ([^,]+), Mod API version ([^.\s]+)/);
  const entries = [...index.matchAll(/^- \[([^\]]+)\]\((?:.*\/)?api\/([a-z0-9-]+)\.md\)/gm)];
  const systems: SystemDoc[] = [];
  for (const [, title, slug] of entries) {
    const md = await readDoc(`api/${slug}.md`);
    if (md) systems.push(parseSystem(slug, title, md));
  }

  return {
    gameVersion: versions?.[1]?.trim() ?? '',
    apiVersion: versions?.[2]?.trim() ?? '',
    guide: parseGuide(guideMd),
    systems,
  };
}

// ── Guide ────────────────────────────────────────────────────────────────────────────────────────────

// Sections written only for AI assistants, or shown elsewhere on the site
const GUIDE_SKIP = [/^how to use these docs/i, /^api index/i, /^about my sleeper/i];

function parseGuide(md: string): GuideSection[] {
  const body = stripNotes(md);
  const parts = body.split(/^## /m).slice(1);
  return parts
    .map((part) => {
      const newline = part.indexOf('\n');
      const title = part.slice(0, newline).trim();
      return { title, slug: slugify(title.replace(/\(.*\)/, '')), markdown: part.slice(newline + 1).trim() };
    })
    .filter((s) => !GUIDE_SKIP.some((r) => r.test(s.title)));
}

// ── Systems and types ────────────────────────────────────────────────────────────────────────────────

function parseSystem(slug: string, title: string, md: string): SystemDoc {
  const body = stripNotes(md);
  const firstType = body.search(/^## /m);
  const head = firstType >= 0 ? body.slice(0, firstType) : body;
  const intro = head
    .split('\n')
    .filter((l) => !l.startsWith('# ') && !l.startsWith('>') && !l.startsWith('Types:'))
    .join('\n')
    .trim();

  const system: SystemDoc = { slug, title, intro, types: [] };
  const sections = firstType >= 0 ? body.slice(firstType).split(/^## /m).slice(1) : [];
  for (const section of sections) {
    const source = section.match(/^`([^`]+\.cs)`/m)?.[1] ?? '';
    const code = section.match(/```csharp\n([\s\S]*?)```/)?.[1] ?? '';
    for (const type of parseCode(code)) {
      system.types.push({ ...type, source, system, slug: type.name.toLowerCase() });
    }
  }
  return system;
}

type ParsedType = Omit<TypeDoc, 'source' | 'system' | 'slug'>;

const TYPE_RE = /^(?:(?:public|internal|protected|private|static|abstract|sealed|partial|readonly|ref|unsafe|new)\s+)*(class|struct|interface|enum|record)\s+(@?[A-Za-z_]\w*)/;
const MODIFIERS_RE = /^(?:(?:public|private|protected|internal|static|readonly|const|virtual|override|abstract|sealed|new|extern|unsafe|volatile|async|partial)\s+)+/;

// Code of one stub file -> its top-level types (nested types stay inside their parent)
function parseCode(code: string): ParsedType[] {
  const lines = code.replace(/\r/g, '').split('\n');
  const types: ParsedType[] = [];
  let namespace = '';
  let depth = 0;
  let typeDepth = -1;          // depth of the open top-level type's body
  let current: ParsedType | null = null;
  let codeLines: string[] = [];
  let pendingComments: string[] = [];
  let pendingTooltip = '';
  let nestedDepth = -1;        // inside a nested type: its members are not listed

  for (const raw of lines) {
    const line = raw.trim();
    const bare = stripLiterals(line);
    const commentOnly = line.startsWith('//');

    if (current) codeLines.push(raw);

    if (commentOnly) {
      pendingComments.push(line.replace(/^\/\/\s?/, ''));
    } else if (line.startsWith('[')) {
      const tooltip = line.match(/\[Tooltip\("((?:[^"\\]|\\.)*)"/);
      if (tooltip) pendingTooltip = tooltip[1].replace(/\\"/g, '"');
    } else if (/^namespace\s+/.test(line)) {
      namespace = line.replace(/^namespace\s+/, '').replace(/[;{].*$/, '').trim();
    } else if (line.length > 0 && line !== '{' && line !== '}') {
      const typeMatch = TYPE_RE.exec(line);
      const atTopLevel = !current && typeMatch;

      if (atTopLevel) {
        const shortName = typeMatch![2].replace('@', '');
        current = {
          name: namespace ? `${namespace}.${shortName}` : shortName,
          shortName, namespace, kind: typeMatch![1],
          declaration: line.replace(/\s*\{.*$/, ''),
          summary: pendingComments, members: [], nested: [], code: '',
        };
        codeLines = [...pendingComments.map((c) => '// ' + c), raw];
        typeDepth = depth + 1;
      } else if (current && depth === typeDepth && nestedDepth < 0) {
        if (typeMatch) {
          current.nested.push(typeMatch[2]);
          if (bare.includes('{') && !bare.includes('}')) nestedDepth = depth + 1;
          else if (!bare.includes('{')) nestedDepth = depth + 1; // brace on the next line
        } else {
          const member = parseMember(line, current.kind, pendingComments, pendingTooltip);
          if (member) current.members.push(member);
        }
      }
      pendingComments = [];
      pendingTooltip = '';
    }

    // Braces after the line is read
    for (const c of bare.replace(/\/\/.*$/, '')) {
      if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (nestedDepth >= 0 && depth < nestedDepth) nestedDepth = -1;
        if (current && depth < typeDepth) {
          current.code = codeLines.join('\n');
          types.push(current);
          current = null;
          typeDepth = -1;
        }
      }
    }
  }
  return types;
}

function parseMember(line: string, typeKind: string, comments: string[], tooltip: string): Member | null {
  const trailing = line.match(/\s\/\/\s?(.*)$/)?.[1];
  const code = line.replace(/\s\/\/.*$/, '').trim();
  const description = [...comments];
  if (tooltip && !description.length) description.push(tooltip);
  if (trailing) description.push(trailing);

  if (typeKind === 'enum') {
    const value = code.match(/^(@?[A-Za-z_]\w*)/);
    if (!value) return null;
    return { kind: 'value', name: value[1], signature: code.replace(/,$/, ''), description, isStatic: false };
  }

  const isStatic = /\bstatic\b/.test(code) || /\bconst\b/.test(code);
  const body = code.replace(MODIFIERS_RE, '');
  const signature = code.replace(/\s*=>.*$/, '').replace(/;$/, '').replace(/\s*\{\s*(get|set|add|remove)[^}]*\}\s*$/, (m) => ' ' + m.trim());
  const paren = body.indexOf('(');
  const equals = body.indexOf('=');

  if (/^event\s/.test(body)) {
    const name = body.match(/(@?\w+)\s*;?$/)?.[1];
    return name ? { kind: 'event', name, signature, description, isStatic } : null;
  }
  if (/\{\s*(get|set)/.test(body) || /=>/.test(body) && paren < 0) {
    const name = body.match(/(@?\w+)\s*(?:\{|=>)/)?.[1];
    return name ? { kind: 'property', name, signature, description, isStatic } : null;
  }
  if (paren >= 0 && (equals < 0 || paren < equals)) {
    const name = body.match(/(@?[A-Za-z_]\w*)\s*(?:<[^()]*>)?\s*\(/)?.[1];
    if (!name) return null;
    const ctor = /^[A-Za-z_]\w*\s*\(/.test(body);
    return { kind: ctor ? 'constructor' : 'method', name, signature, description, isStatic };
  }
  const name = body.match(/(@?\w+)\s*(?:=|;|$)/)?.[1];
  if (!name) return null;
  return { kind: /\bconst\b/.test(code) ? 'const' : 'field', name, signature, description, isStatic };
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────

function stripNotes(md: string): string {
  return md.replace(/<!--[\s\S]*?-->/g, '').replace(/\r/g, '');
}

function stripLiterals(line: string): string {
  return line.replace(/@?"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)'/g, "''");
}

export function slugify(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const memberGroups: { kind: MemberKind; title: string }[] = [
  { kind: 'value', title: 'Values' },
  { kind: 'const', title: 'Constants' },
  { kind: 'property', title: 'Properties' },
  { kind: 'field', title: 'Fields' },
  { kind: 'event', title: 'Events' },
  { kind: 'constructor', title: 'Constructors' },
  { kind: 'method', title: 'Methods' },
];

// ── Guide in a language ──────────────────────────────────────────────────────────────────────────────

export interface LocalizedSection extends GuideSection {
  translated: boolean;
}

// Portuguese pages live in src/content/docs-pt/<slug>.md (first line "# Title"). Their markers take the generated
// parts of the English page: "<!-- en:code -->" the next code block, "<!-- en:lists -->" its lists and bold rules.
const ptPages = import.meta.glob('../content/docs-pt/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function localizeSection(section: GuideSection, lang: 'en' | 'pt'): LocalizedSection {
  if (lang === 'en') return { ...section, translated: true };
  const raw = ptPages[`../content/docs-pt/${section.slug}.md`];
  if (!raw) return { ...section, translated: false };

  const text = raw.replace(/\r/g, '');
  const titleMatch = text.match(/^#\s+(.+)$/m);
  let markdown = titleMatch ? text.slice(text.indexOf(titleMatch[0]) + titleMatch[0].length).trim() : text.trim();

  const codeBlocks = section.markdown.match(/^```[\s\S]*?^```/gm) ?? [];
  let next = 0;
  markdown = markdown.replace(/<!--\s*en:code\s*-->/g, () => codeBlocks[next++] ?? '');

  const lists = section.markdown
    .split(/\n\s*\n/)
    .filter((paragraph) => /^(- |\*\*)/.test(paragraph.trim()))
    .map((paragraph) => paragraph.trim())
    .join('\n\n');
  markdown = markdown.replace(/<!--\s*en:lists\s*-->/g, () => lists);

  return { ...section, title: titleMatch ? titleMatch[1].trim() : section.title, markdown, translated: true };
}

export function localizedGuide(docs: Docs | null, lang: 'en' | 'pt'): LocalizedSection[] {
  return (docs?.guide ?? []).map((s) => localizeSection(s, lang));
}

export function typeUrl(type: TypeDoc): string {
  return `/docs/api/${type.system.slug}/${type.slug}`;
}
