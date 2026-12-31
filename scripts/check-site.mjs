import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['llm-inference/index.html', 'llm-inference/en/index.html', 'index.html', 'en.html', 'team.html', 'systems.html', 'publications.html', 'intro-to-llm-inference-engines.html', 'graduate-paper-writing-course.html'];
const errors = [];
const cache = new Map();
async function html(file) {
  if (!cache.has(file)) cache.set(file, await fs.readFile(file, 'utf8'));
  return cache.get(file);
}
const sitemap = await html(path.join(root, 'sitemap.xml'));
let links = 0;
for (const page of pages) {
  const file = path.join(root, page);
  const text = await html(file);
  const ids = [...text.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${page}: duplicate IDs`);
  const url = 'https://me.sage.org.ai/' + page.replace(/index\.html$/, '');
  if (!text.includes('<link rel="canonical" href="' + url + '">')) errors.push(page + ': invalid canonical');
  if (!sitemap.includes('<loc>' + url + '</loc>')) errors.push(page + ': not in sitemap');
  if (['index.html', 'en.html', 'systems.html', 'team.html', 'publications.html'].includes(page)) {
    const data = text.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    const graph = data && JSON.parse(data[1])['@graph'];
    if (!graph?.some(item => item['@id'] === 'https://me.sage.org.ai/team.html#research-group')) {
      errors.push(page + ': missing research group');
    }
    if (page === 'team.html') {
      for (const id of ['research-group', 'bidkv', 'latchmoe']) {
        if (!ids.includes(id)) errors.push(page + ': missing ' + id);
      }
    }
  }
  const language = page === 'en.html' || page.endsWith('/en/index.html') ? 'en' : 'zh-CN';
  if (page.startsWith('llm-inference/')) {
    const records = JSON.parse(text.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])['@graph'];
    if (records[0].url !== url || records[0].inLanguage !== language ||
        records[0].mainEntity['@id'] !== 'https://me.sage.org.ai/team.html#research-group') {
      errors.push(page + ': inconsistent page metadata');
    }
    const body = text.split('<body')[1];
    for (const name of ['GenNova','vLLM-HUST','BidKV','LatchMoE','CGCL','shuhao_zhang@hust.edu.cn']) {
      if (!body.includes(name)) errors.push(page + ': missing ' + name);
    }
    for (const id of ['systems','research','bidkv','latchmoe','papers','team']) {
      if (!ids.includes(id)) errors.push(page + ': missing ' + id);
    }
  }
  if (!text.includes(`<html lang="${language}">`)) errors.push(`${page}: missing document language`);
  for (const [, raw] of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^(?:https?:|mailto:|data:)/.test(raw)) continue;
    const [relative, fragment] = raw.split('#');
    let target = path.resolve(path.dirname(file), decodeURIComponent(relative.split('?')[0] || path.basename(page)));
    try {
      if ((await fs.stat(target)).isDirectory()) target = path.join(target, 'index.html');
      await fs.access(target);
      if (fragment && target.endsWith('.html')) {
        const targetIds = [...(await html(target)).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
        if (!targetIds.includes(decodeURIComponent(fragment))) errors.push(`${page}: missing anchor ${raw}`);
      }
      links++;
    } catch { errors.push(`${page}: missing local resource ${raw}`); }
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Checked ${pages.length} pages and ${links} local links/resources; all passed.`);
