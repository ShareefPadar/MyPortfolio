/**
 * Loads content/site.json and resolves references, so templates and checks see
 * the same shape. Projects live once (content.projects); the homepage and the
 * Work index refer to them by id.
 */
import fs from 'node:fs';
import path from 'node:path';

export function loadContent(root) {
  const c = JSON.parse(fs.readFileSync(path.join(root, 'content', 'site.json'), 'utf8'));
  const get = id => { const p = c.projects[id]; if (!p) throw new Error(`content: unknown project id "${id}"`); return p; };
  // Hidden projects (hidden: true) stay in site.json but get no card and no page in any era.
  const shown = id => !get(id).hidden;
  // Home cards are the selected ids that are also showOnHome, so a project can
  // leave the homepage without leaving the work index.
  c.selectedWork.items = c.selectedWork.ids.filter(shown).map(get).filter(p => p.showOnHome);
  c.workIndex.groups.forEach(g => { g.items = g.ids.filter(shown).map(get); });
  c.workIndex.groups = c.workIndex.groups.filter(g => g.items.length);
  // filter chips: "All" + every industry used across the index (Marketplaces, Fintech…)
  {
    for (const g of c.workIndex.groups) for (const p of g.items) if (!p.industry) throw new Error(`content: project "${p.id}" has no industry`);
    const used = new Set(c.workIndex.groups.flatMap(g => g.items.map(p => p.industry)));
    const order = c.workIndex.filterOrder ?? [];
    // listed order first, then anything not listed
    c.workIndex.filters = [...order.filter(d => used.has(d)), ...[...used].filter(d => !order.includes(d))];
  }
  // case studies: content/studies/<project id>.json, extracted from the live pages
  const dir = path.join(root, 'content', 'studies');
  c.studies = Object.fromEntries(fs.readdirSync(dir).filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))).map(st => [st.id, st]));
  for (const id of Object.keys(c.studies)) if (!c.projects[id]) throw new Error(`content: study "${id}" has no project`);
  for (const id of Object.keys(c.studies)) if (c.projects[id].hidden) delete c.studies[id];
  return c;
}
