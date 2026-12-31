import { blocks } from './inference-figure.mjs';

const zh = 'https://me.sage.org.ai/llm-inference/';
const english = zh + 'en/';
const titles = ['华中科技大学大模型推理系统研究 | 张书豪课题组 · HUST CGCL',
  'LLM Inference Systems | Shuhao Zhang Research Group · HUST, China'];
const descriptions = [
  '华中科技大学张书豪课题组在 CGCL 研究大模型推理系统，方向包括请求调度、KV 缓存、MoE 专家卸载和昇腾推理。了解 GenNova、vLLM-HUST、BidKV、LatchMoE 及招生和产业合作。',
  'The Shuhao Zhang Research Group at HUST, Wuhan, China studies LLM serving, KV cache scheduling and MoE expert offloading. Explore our engines, papers and openings.'
];

const papers = [
  ['SC 2026','BidKV: Utility-Guided Preemption Scheduling for KV-Pressure LLM Serving',
    'Yanbo Chen, Mingqi Wang, Shuhao Zhang, Xiaofei Liao, Hai Jin',
    'https://sc26.conference-program.com/presentation/?id=pap1108&amp;sess=sess210','2026_bidkv_sc_2026'],
  ['ICML 2026','SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning',
    'Jun Liu, Peilin Liu, Ruicheng Zhang, Zhang Senlei, Yanbo Chen, Ziao Wang, Jinyun Yang, Mingqi Wang, Shuhao Zhang, Xiaofei Liao, Hai Jin',
    'https://proceedings.mlr.press/v306/liu26co.html','2026_sage_icml_2026'],
  ['ICML 2026','Neuromem: A Granular Decomposition of the Streaming Lifecycle in External Memory for LLMs',
    'Ruicheng Zhang, Xinyi Li, Tianyi Xu, Shuhao Zhang, Xiaofei Liao, Hai Jin',
    'https://proceedings.mlr.press/v306/zhang26cw.html','2026_neuromem_icml_2026'],
  ['中兴通讯技术 · 2026','BidKV：显存受限推理的 KV 缓存回收机制','陈彦博、王明琪、张书豪',
    'https://www.zte.com.cn/china/about/magazine/zte-communications/2026/cn202604/specialtopic/cn202604002.html']
];
const mark = `<svg aria-hidden="true" viewBox="0 0 44 44" width="44" height="44"><path d="M2 13 22 3l20 10-20 10Z" fill="#118672"/><path d="m2 19 20 10 20-10v6L22 35 2 25Z" fill="#143e42"/><path d="M2 30 22 40v4L2 34Z" fill="#143e42"/><path d="m14 13 8-4 8 4-8 4Z" fill="#fcfffa"/><path d="m27 37 15-7v4l-15 7Z" fill="#dd6f29"/></svg>`;
const icons = [
  '<path d="m5 14 15-9 15 9-15 9z M5 20l15 9 15-9 M5 26l15 9 15-9"/><path d="M13 10v8m14-8v8" opacity=".7"/>',
  '<path d="M6 7l9 25L25 7M18 7l8 25L35 7"/>'
];

function demonstration(en) {
  const txt = (cn,eng) => en ? eng : cn;
  const row=(label,shared,total)=>`<div class="request row-${label}"><span>${label}</span><div class="cells">${Array.from({length:total},(_,i)=>'<i class="'+(i<shared?'used':'own')+'"></i>').join('')}</div><b>${total} ${txt('块','blocks')}</b></div>`;
  return `<fieldset class="demo"><legend>${txt('暂停哪个请求，能腾出更多缓存？','Which pause frees more cache?')}</legend>
    <div class="toggle"><input type="radio" id="a" name="pause" checked><label for="a">${txt('暂停 A','Pause A')}</label>
    <input type="radio" id="b" name="pause"><label for="b">${txt('暂停 B','Pause B')}</label></div>
    <div class="matrix">${row('A',6,8)}${row('B',1,6)}</div>
    <p class="keys"><i class="used"></i>${txt('其他请求仍在使用','In use by others')}<i class="own"></i>${txt('独占','Private')}<i class="freed"></i>${txt('释放','Freed')}</p>
    <div class="answer" aria-live="polite">
    <p class="when-a">${txt('A 引用了 8 块，其中 6 块仍被共享，只能释放 <strong>2 块</strong>。','A references 8 blocks. Six are still shared, so only <strong>2 blocks</strong> are freed.')}</p>
    <p class="when-b">${txt('B 只引用了 6 块，却能释放 <strong>5 块</strong>，比暂停 A 多释放 3 块。','B references 6 blocks but frees <strong>5 blocks</strong>, three more than A.')}</p></div>
    <small>${txt('示意仅计算可回收容量，实际调度还需权衡恢复代价。','Illustrative capacity only. The scheduler also accounts for disruption cost.')}</small></fieldset>`;
}

export function inferencePage(en, content, metadata) {
  const t = (cn,eng) => en ? eng : cn;
  const root = en ? '../../' : '../';
  const title = titles[Number(en)], desc = descriptions[Number(en)];
  const menu=[['systems','推理引擎','Systems'],['research','研究方向','Research'],['papers','论文','Papers'],['team','团队与合作','People & openings']];
  const section=(id,num,cn,eng,sup) => `<section class="wrap chapter" id="${id}"><header class="heading"><span>${num} / ${sup}</span><h2>${t(cn,eng)}</h2></header>`;
  const system=(name,i,copy,url,gh) => `<article class="system">
    <svg width="42" height="42" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">${icons[i]}</svg>
    <div><h3><a href="${url}">${name} <span>↗</span></a></h3>${copy}<div class="refs"><a href="${url}">${t('官网','Website')} ↗</a><a href="https://github.com/${gh}">GitHub ↗</a></div></div></article>`;
  return `<!doctype html>
<html lang="${t('zh-CN','en')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="author" content="Shuhao Zhang Research Group">
  <meta name="theme-color" content="#f6faf8">
  <link rel="canonical" href="${en?english:zh}">
  <link rel="alternate" hreflang="zh-CN" href="${zh}">
  <link rel="alternate" hreflang="en" href="${english}">
  <link rel="alternate" hreflang="x-default" href="${zh}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${en?english:zh}">
  <meta property="og:image" content="https://me.sage.org.ai/static/inference/preview-${t('zh','en')}.png">
  <meta property="og:image:alt" content="${title}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta property="og:locale" content="${en?'en_US':'zh_CN'}">
  <link rel="stylesheet" href="${root}static/inference/site.css">
  <link rel="icon" href="${root}static/inference/icon.svg" type="image/svg+xml">
  <script type="application/ld+json">${metadata}</script>
</head>
<body id="top">
<a href="#main" class="skip">${t('跳至正文','Skip to main content')}</a>
<header class="mast"><div class="wrap bar">
  <a href="#top" class="brand">${mark}<span>${t('张书豪课题组','Shuhao Zhang Research Group')}<small>HUST &nbsp;/&nbsp; CGCL</small></span></a>
  <nav aria-label="${t('主导航','Main')}">${menu.map(([k,c,e])=>`<a href="#${k}">${t(c,e)}</a>`).join('')}</nav>
  <a class="lang" href="${en?'../':'en/'}" hreflang="${en?'zh-CN':'en'}" lang="${en?'zh-CN':'en'}">${t('English','中文')} ↗</a>
</div></header>
<main id="main">
<div class="hero"><div class="wrap lead">
  <div class="intro">
    <div class="kicker">${t('华中科技大学 · 计算机科学与技术学院','Huazhong University of Science and Technology')}</div>
    <h1>${t('大模型推理系统','LLM Inference<br>Systems')}</h1>
    <div class="subtitle" lang="${t('en','zh-CN')}">${t('LLM Inference Systems','华中科技大学 · 张书豪课题组')}</div>
    ${content.introduction}
    <div class="cta"><a class="primary" href="#research">${t('研究与成果','Explore our work')} <span>↓</span></a><a href="#team">${t('招生与合作','Join or collaborate')} <span>↘</span></a></div>
  </div>
  <figure>${blocks(en)}<figcaption><span>FIG. 01</span> ${t('推理请求间的 KV 缓存共享','KV cache sharing across requests')}</figcaption></figure>
</div></div>
${section('systems','01','推理引擎与开源平台','Engines and open-source software','SYSTEMS')}
<div class="systems">
${system('GenNova',0,content.native,'https://gennova.sage.org.ai/','GenNova-HUST')}
${system('vLLM-HUST',1,content.open,'https://vllm-hust.sage.org.ai/','vLLM-HUST')}
</div></section>
<div class="study">
${section('research','02','推理系统研究','Inference research','RESEARCH')}
<div class="focus pair" id="bidkv"><article><div class="small">SC 2026 &nbsp; / &nbsp; KV CACHE</div>${content.bid}</article>${demonstration(en)}</div>
<div class="pair"><article id="latchmoe"><div class="small">MoE &nbsp; / &nbsp; EXPERT OFFLOADING</div>${content.latch}</article>
<article id="workflow"><div class="small">SAGE &nbsp; / &nbsp; INFERENCE PIPELINES</div>${content.flow}</article></div>
</section></div>
${section('papers','03','代表论文','Selected publications','PUBLICATIONS')}
${papers.map(([venue,name,by,url,pdf])=>`<article class="paper"><div class="venue">${venue}</div><div><h3><a href="${url}">${name}</a></h3><p>${by.replace(/Shuhao Zhang|张书豪/g,'<b>$&</b>')}</p></div><div class="paper-links"><a href="${url}">${t('原文','Source')} ↗</a>${pdf?`<a href="${root}contents/research_papers/2026/${pdf}.pdf">PDF ↗</a>`:''}</div></article>`).join('\n')}
<a class="more" href="${root}publications.html">${t('张书豪教授完整论文档案','All publications by Shuhao Zhang')} →</a>
</section>
<div class="end">
${section('team','04','团队、招生与合作','People and opportunities','GROUP')}
<div class="pair"><article class="profile"><img src="${root}static/assets/img/me3.jpg" width="118" height="165" alt="${t('张书豪教授','Professor Shuhao Zhang')}" loading="lazy"><div><h3>${t('张书豪 <small>Shuhao Zhang</small>','Shuhao Zhang <small>张书豪</small>')}</h3>${content.people}</div></article><article class="join">${content.join}
<a class="mail" href="mailto:shuhao_zhang@hust.edu.cn">shuhao_zhang@hust.edu.cn ↗</a></article></div>
</section></div>
</main>
<footer><div class="wrap"><span>${t('华中科技大学张书豪课题组 · 中国武汉','Shuhao Zhang Research Group · Wuhan, China')}</span><a href="#top">${t('返回顶部','Back to top')} ↑</a></div></footer>
</body>
</html>
`;
}

