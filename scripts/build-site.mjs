import { inferencePage } from './inference.mjs';
import { illustrate, projects, layout, lab, streams } from './visuals.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { marked } from 'marked';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const homeSections = ['home', 'research', 'highlights', 'projects', 'applications', 'team', 'news', 'resources'];

const standalonePages = [
  {
    outputFile: 'team.html',
    sourceMarkdown: 'contents/team-details.md',
    pageTitle: '华中科技大学张书豪课题组 | Shuhao Zhang Research Group · HUST CGCL',
    title: '华中科技大学张书豪课题组',
    summary: 'Shuhao Zhang Research Group · HUST · CGCL',
    description: '华中科技大学计算机科学与技术学院张书豪课题组依托 CGCL，研究大模型推理、流处理和动态检索。了解 BidKV、LatchMoE、GenNova 和 vLLM-HUST 及招生合作信息。',
    meta: '科研与工程训练 · 招生 · 研究与产业合作'
  },
  {
    outputFile: 'publications.html',
    sourceMarkdown: 'contents/publications.md',
    pageTitle: '论文档案 · 张书豪',
    title: '论文档案',
    summary: '按主题浏览，或搜索题名、作者和会议。',
    meta: 'First Author 表示第一作者，Corresponding Author 表示通信作者。论文 PDF 按年份列于文末。'
  },
  {
    outputFile: 'intro-to-llm-inference-engines.html',
    sourceMarkdown: 'contents/teaching/intro-to-llm-inference-engines.md',
    pageTitle: '大模型推理系统与实践课程材料',
    title: '大模型推理系统与实践课程材料',
    summary: '从模型推理到请求调度与系统实现。',
    meta: '课程计划于 2027 年首次开设。',
    errorText: '课程材料加载失败。'
  },
  {
    outputFile: 'graduate-paper-writing-course.html',
    sourceMarkdown: 'contents/teaching/graduate-paper-writing-course.md',
    pageTitle: '研究生论文写作课程材料',
    title: '研究生论文写作课程材料',
    summary: '从写作训练到论文发表与学位论文。',
    meta: '2026 年 · 4 份公开课件（草稿）',
    errorText: '课程材料加载失败。'
  },
  {
    outputFile: 'systems.html',
    sourceMarkdown: 'contents/systems.md',
    pageTitle: '研究系统与开源项目 · 华中科技大学张书豪课题组',
    title: '研究系统与开源项目',
    summary: '华中科技大学张书豪课题组的推理引擎、检索系统和流处理系统。',
    meta: 'GenNova · vLLM-HUST · SAGE · MorphStream',
    errorText: '系统页面加载失败。'
  }
];

marked.use({
  gfm: true,
  breaks: false
});

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function readText(relativePath) {
  return fs.readFile(path.join(rootDir, relativePath), 'utf8');
}

function renderMarkdown(markdown) {
  return marked.parse(markdown);
}

function stripStandaloneIntro(html) {
  const withoutTitle = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
  const firstSectionIndex = withoutTitle.search(/<h2\b/i);
  if (firstSectionIndex === -1) {
    return withoutTitle.trim();
  }
  return withoutTitle.slice(firstSectionIndex).trim();
}

function chineseCopy(config = {}) {
  return {
    skip: '跳到正文',
    navigation: '主导航',
    brand: '张书豪 <span>Shuhao Zhang</span>',
    nav: ['研究', '成果', '系统', '应用', '团队与合作', '教学'],
    headline: config['top-section-bg-text'],
    subtitle: '执行优化 · 状态优化 · 控制优化',
    researchAction: '研究方向 ↓',
    teamAction: '招生与合作 ↓',
    portraitAlt: '张书豪教授',
    affiliation: '华中科技大学<span class="separator"> · </span><span class="department">计算机科学与技术学院教授</span>',
    sections: ['研究方向', '代表成果', '应用', '团队与合作', '近期动态', '教学与资料'],
    footer: '张书豪 · 华中科技大学',
    publicationArchive: '完整论文档案',
    backToTop: '返回顶部 ↑'
  };
}

function siteHeader(copy, english, base = '', section = '') {
  const navTargets = ['#research', '#publications', '#systems', '#applications', '#team', '#resources'];
  const alternate = english
    ? { href: 'index.html', lang: 'zh-CN', label: '中', title: '切换到中文' }
    : { href: 'en.html' + section, lang: 'en', label: 'EN', title: 'Switch to English' };
  return `<header class="site-header">
    <nav class="shell nav-row" aria-label="${copy.navigation}">
      <a class="brand" href="${base}#page-top"><svg viewBox="0 0 34 32" width="31" height="30" aria-hidden="true"><path d="M5 16 17 5l12 11-12 11Z" fill="none" stroke="#39958c" stroke-width="2.5"/><path d="M5 16h24" stroke="#39958c" stroke-width="2"/><g fill="#123b47"><circle cx="5" cy="16" r="4"/><circle cx="29" cy="16" r="4"/></g><g fill="#168578"><circle cx="17" cy="5" r="4"/><circle cx="17" cy="27" r="4"/></g></svg>${copy.brand}</a>
      <div class="nav-links">
        ${navTargets.map((target, index) => `<a href="${base}${target}">${copy.nav[index]}</a>`).join('\n        ')}
      </div>
      <a class="language-switch" href="${alternate.href}" lang="${alternate.lang}" hreflang="${alternate.lang}" aria-label="${alternate.title}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"></path></svg><span aria-hidden="true">${alternate.label}</span></a>
    </nav>
  </header>`;
}

function siteFooter(copy) {
  return `<footer class="site-footer"><div class="shell"><p>${copy.footer}</p><a href="${copy.footer.startsWith('Shuhao') ? 'llm-inference/en/' : 'llm-inference/'}">${copy.footer.startsWith('Shuhao') ? 'LLM Inference Systems' : '大模型推理系统'}</a> · <a href="mailto:shuhao_zhang@hust.edu.cn">Email</a> · <a href="https://github.com/intellistream">GitHub</a> · <a href="publications.html">${copy.publicationArchive}</a> · <a href="#page-top">${copy.backToTop}</a></div></footer>`;
}

function labChannels(english) {
  const name = '小张的AI实验室';
  const qr = 'static/assets/img/wechat.jpg';
  const alt = english ? 'WeChat QR code for ' + name : name + '公众号二维码';
  return `<section class="lab-channels" aria-labelledby="channels-title">
        <div>
          <span class="lab-label">${english ? 'WECHAT · IN CHINESE' : '微信公众号'}</span>
          <h2 id="channels-title">${name}</h2>
          <p>${english ? 'AI systems research, paper discussions and experimental methods.' : 'AI 系统前沿、顶会论文精读与科研方法。'}</p>
          <div class="lab-links">
            <a href="https://mp.weixin.qq.com/s/Sr2_Mna8Z1H0sKzcTelv9A">${english ? 'Read on WeChat' : '读公众号文章'} ↗</a>
            <a href="https://www.zhihu.com/people/shuhao-zhang---87/posts"><b aria-hidden="true">知</b>${english ? 'Zhihu' : '知乎'} ↗</a>
            <a href="https://space.bilibili.com/1328616"><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="20" height="15" rx="4"/><path d="m7 2 4 4m6-4-4 4M8 12v3m8-3v3"/></svg>${english ? 'Bilibili' : 'B 站'} ↗</a>
          </div>
        </div>
        <button class="lab-qr" type="button" popovertarget="wechat-qr" aria-label="${english ? 'Enlarge WeChat QR code' : '放大公众号二维码'}">
          <img width="129" height="129" src="${qr}" alt="${alt}">
          <span>${english ? 'Scan or tap to enlarge' : '扫码关注 · 点击放大'}</span>
        </button>
        <aside popover id="wechat-qr">
          <strong>${name}</strong>
          <img width="258" height="258" src="${qr}" alt="${alt}">
          <p>${english ? 'Scan or long-press in WeChat' : '微信扫码或在微信内长按识别'}</p>
          <button type="button" popovertarget="wechat-qr" popovertargetaction="hide">${english ? 'Close' : '关闭'}</button>
        </aside>
      </section>`;
}


const site = 'https://me.sage.org.ai/';
const groupId = site + 'team.html#research-group';
const personId = site + '#shuhao-zhang';
const absolute = file => file === 'index.html' ? site : new URL(file, site).href;
const link = id => ({ '@id': id });

function researchMetadata(file) {
  const url = absolute(file);
  const home = ['index.html', 'en.html'].includes(file);
  const team = file === 'team.html';
  const topic = file.startsWith('llm-inference/');
  const inference = team || file === 'systems.html' || topic;
  const publications = file === 'publications.html';
  const page = {
    '@type': 'WebPage', '@id': url + '#page', url,
    inLanguage: file === 'en.html' || file.endsWith('/en/') ? 'en' : 'zh-CN',
    mainEntity: link(home || publications ? personId : groupId)
  };
  const graph = [page, {
    '@type': 'Person', '@id': personId, name: 'Shuhao Zhang', alternateName: '张书豪',
    jobTitle: 'Professor', url: site,
    sameAs: ['https://orcid.org/0000-0002-9927-6925', 'https://github.com/ShuhaoZhangTony',
      'http://faculty.hust.edu.cn/ZHANG_SHUHAO/zh_CN/index.htm'],
    affiliation: link(groupId), worksFor: link('https://www.hust.edu.cn/')
  }, {
    '@type': 'ResearchOrganization', '@id': groupId, url: site + 'team.html',
    name: '华中科技大学计算机科学与技术学院张书豪课题组',
    alternateName: ['Shuhao Zhang Research Group', '华中科技大学张书豪课题组'],
    member: link(personId),
    mainEntityOfPage: [site + 'llm-inference/', site + 'llm-inference/en/'],
    parentOrganization: {
      '@type': 'ResearchOrganization', name: '集群与网格计算湖北省重点实验室',
      alternateName: ['CGCL', 'Cluster and Grid Computing Lab'], url: 'https://grid.hust.edu.cn/',
      parentOrganization: {
        '@type': 'CollegeOrUniversity', '@id': 'https://www.hust.edu.cn/',
        name: 'Huazhong University of Science and Technology', alternateName: ['华中科技大学', 'HUST']
      }
    }
  }];

  if (topic) {
    page.name = page.inLanguage === 'en' ? 'LLM Inference Systems at HUST' : '华中科技大学张书豪课题组 · 大模型推理系统';
    page.about = ['LLM inference systems', 'KV cache scheduling', 'MoE expert offloading'].map(name => ({ '@type': 'Thing', name }));
  }
  const mentions = [];
  if (home || inference) {
    mentions.push(
      { '@type': 'SoftwareSourceCode', '@id': 'https://gennova.sage.org.ai/#software',
        name: 'GenNova', url: 'https://gennova.sage.org.ai/', creator: link(groupId) },
      { '@type': 'SoftwareSourceCode', '@id': 'https://vllm-hust.sage.org.ai/#software',
        name: 'vLLM-HUST', url: 'https://vllm-hust.sage.org.ai/',
        codeRepository: 'https://github.com/vLLM-HUST/vllm-hust', maintainer: link(groupId) }
    );
  }
  if (inference || publications) {
    const authors = ['Yanbo Chen', 'Mingqi Wang', 'Shuhao Zhang', 'Xiaofei Liao', 'Hai Jin'];
    mentions.push({
      '@type': 'ScholarlyArticle', '@id': site + 'team.html#bidkv',
      name: 'BidKV: Utility-Guided Preemption Scheduling for KV-Pressure LLM Serving',
      alternateName: 'BidKV', url: 'https://sc26.conference-program.com/presentation/?id=pap1108&sess=sess210',
      author: authors.map(name => name === 'Shuhao Zhang' ? link(personId) : { '@type': 'Person', name }),
      isPartOf: { '@type': 'CreativeWork', name: 'Proceedings of SC 2026' },
      associatedMedia: { '@type': 'MediaObject', encodingFormat: 'application/pdf',
        contentUrl: site + 'contents/research_papers/2026/2026_bidkv_sc_2026.pdf' }
    });
  }
  if (inference) mentions.push({
    '@type': 'Project', '@id': site + 'team.html#latchmoe', name: 'LatchMoE',
    url: site + 'team.html#latchmoe', parentOrganization: link(groupId),
    description: 'MoE expert offloading and caching for memory-constrained inference.',
    subjectOf: { '@type': 'WebPage', url: 'https://github.com/Li-changwu/LatchMoE-GPU' }
  });
  page.mentions = mentions.map(item => link(item['@id']));
  graph.push(...mentions);
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function pageLinks(file) {
  const url = absolute(file);
  const profile = ['index.html', 'en.html', 'team.html', 'systems.html', 'publications.html'].includes(file);
  return [
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:url" content="' + url + '">',
    ...(profile ? ['<script type="application/ld+json">' + researchMetadata(file) + '</script>'] : [])
  ].join('\n  ');
}

function renderHomePage(config, sections, locale) {
  const english = locale === 'en';
  const copy = english ? config : chineseCopy(config);
  const chineseTitle = '张书豪 · 动态环境下的数据密集型系统执行与服务优化';
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(config.description)}">
  <meta name="author" content="Shuhao Zhang">
  <meta property="og:title" content="${english ? escapeHtml(config.title) : chineseTitle}">
  <meta property="og:description" content="${escapeHtml(config.description)}">
  <meta property="og:type" content="website">
  <title>${escapeHtml(config.title)}</title>
  ${pageLinks(english ? 'en.html' : 'index.html')}
  <link rel="alternate" hreflang="zh-CN" href="${site}">
  <link rel="alternate" hreflang="en" href="${site}en.html">
  <link rel="icon" href="static/assets/img/photo.png">
  <link rel="stylesheet" href="static/css/home.css">
  <script src="static/js/home-language.js" defer></script>
</head>
<body id="page-top">
  <a class="skip-link" href="#home">${copy.skip}</a>
  ${siteHeader(copy, english)}
  <main>
    <section class="profile" id="home">
      ${streams()}
      <div class="shell profile-inner">
        <div class="identity">
          <div class="field">HUST <i></i> DATA-INTENSIVE SYSTEMS</div>
          <h1>${english ? 'Shuhao Zhang <span lang="zh-CN">张书豪</span>' : '张书豪 <span lang="en">Shuhao Zhang</span>'}</h1>
          <p>${copy.affiliation}</p>
        </div>
        <div class="bio">${sections.home}
          <div class="actions"><a href="#team">${english ? 'Join the group' : '加入课题组'} <span>↓</span></a><a href="#experiment">${english ? 'Try the scheduling demo' : '体验调度实验'} <span>↘</span></a></div>
        </div>
        <img class="headshot" src="static/assets/img/me3.jpg" alt="${copy.portraitAlt}" width="413" height="591">
      </div>
    </section>
    <section class="shell overview landing">
      <div id="research">
        <div class="rubric">${english ? 'Research' : '研究方向'}</div>
        <div class="heading"><h2>${english ? 'Does a faster step mean a faster task?' : '局部加速，整体更快吗？'}</h2><a href="publications.html">${english ? 'All publications' : '全部论文'} →</a></div>
        ${illustrate(sections.highlights, english)}
        ${sections.research}
      </div>
      ${lab(english)}
      <div id="systems"><div class="heading"><h2>${copy.nav[2]}</h2>${sections.projects}</div>${projects(english)}</div>
      <section class="duo"><div id="applications"><h2>${copy.sections[2]}</h2>${sections.applications}</div>
      <div id="team"><h2>${english ? 'Join the group' : '加入课题组'}</h2>${sections.team}</div></section>
      <section class="duo"><div id="news"><h2>${copy.sections[4]}</h2>${sections.news}</div>
      <div id="resources"><h2>${copy.sections[5]}</h2>${sections.resources}</div></section>
      ${labChannels(english)}
    </section>
  </main>
  ${siteFooter(copy)}
</body>
</html>`;
}


function renderStandalonePage(page) {
  const copy = chineseCopy();
  const section = { 'systems.html': '#systems', 'team.html': '#team', 'publications.html': '#publications' }[page.outputFile] || '#resources';
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.pageTitle)}</title>
  <meta name="description" content="${escapeHtml(page.description || page.summary)}">
  <meta property="og:title" content="${escapeHtml(page.pageTitle)}">
  <meta property="og:description" content="${escapeHtml(page.description || page.summary)}">
  ${pageLinks(page.outputFile)}
  <link rel="icon" href="static/assets/img/photo.png">
  <link rel="stylesheet" href="static/css/home.css">
</head>
<body id="page-top">
  <a class="skip-link" href="#content">${copy.skip}</a>
  ${siteHeader(copy, false, 'index.html', section)}
  <main id="content">
    <header class="hero subhero"><div class="shell">
      <a class="back" href="index.html${section}">← 返回主页</a>
      <h1>${page.title}</h1>
      <p>${page.summary}</p>
${section === '#publications' || section === '#resources' ? `<p class="meta-line">${page.meta}</p>` : ''}
    </div></header>
    <article class="shell overview detail">
      ${layout(page)}
    </article>
  </main>
  ${siteFooter(copy)}
</body>
</html>
`;
}

async function build() {
  const homepages = [
    { locale: 'zh-CN', directory: 'contents', outputFile: 'index.html' },
    { locale: 'en', directory: 'contents/en', outputFile: 'en.html' }
  ];
  const topicPages = ['llm-inference/', 'llm-inference/en/'];
  for (const dir of topicPages) {
    const en = dir.endsWith('/en/');
    const md = await readText(en ? 'contents/en/inference.md' : 'contents/inference.md');
    const sections = Object.fromEntries(md.trim().split(/^## /m).filter(Boolean).map(part => {
      const [id, ...content] = part.split('\n');
      return [id.trim(), renderMarkdown(content.join('\n').trim())];
    }));
    for (const section of ['introduction','native','open','bid','latch','flow','people','join']) {
      if (!sections[section]) throw new Error('Missing ' + dir + section);
    }
    const dest = path.join(rootDir, dir);
    await fs.mkdir(dest, { recursive: true });
    await fs.writeFile(path.join(dest, 'index.html'), inferencePage(en, sections, researchMetadata(dir)), 'utf8');
  }

  const urls = [...homepages, ...standalonePages].map(({ outputFile }) => absolute(outputFile));
  urls.push(...topicPages.map(absolute), absolute('research-engineering-closed-loop.html'));
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(url => '  <url><loc>' + url + '</loc></url>'),
    '</urlset>', ''
  ].join('\n');
  await fs.writeFile(path.join(rootDir, 'sitemap.xml'), sitemap);
  for (const { locale, directory, outputFile } of homepages) {
    const config = yaml.load(await readText(`${directory}/config.yml`));
    const sections = Object.fromEntries(await Promise.all(homeSections.map(async (section) => {
      const markdown = await readText(`${directory}/${section}.md`);
      if (section === 'news') {
        const items = markdown.trim().split(/\n(?=- )/);
        const recent = renderMarkdown(items.slice(0, 2).join('\n'));
        const older = renderMarkdown(items.slice(2).join('\n'));
        const label = locale === 'en' ? 'Earlier news' : '往期动态';
        return [section, older ? `${recent}<details><summary>${label}</summary>${older}</details>` : recent];
      }
      return [section, renderMarkdown(markdown)];
    })));
    const html = renderHomePage(config, sections, locale);
    await fs.writeFile(path.join(rootDir, outputFile), html.replace(/^[ \t]+$/gm, ''), 'utf8');
  }

  for (const page of standalonePages) {
    const markdown = await readText(page.sourceMarkdown);
    const contentHtml = stripStandaloneIntro(renderMarkdown(markdown));
    const html = renderStandalonePage({
      ...page,
      contentHtml
    });
    await fs.writeFile(path.join(rootDir, page.outputFile), html, 'utf8');
  }
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
