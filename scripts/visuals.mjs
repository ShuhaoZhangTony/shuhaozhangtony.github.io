const ink = '#1d4856', jade = '#09867d', gold = '#c3782e', fog = '#cedfe2';
const path = (d, color = ink, width = 2) =>
  `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect = (x,y,w,h,fill,rx=5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const label = (x,y,s,color=ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="600" fill="${color}">${s}</text>`;
const dot = (x,y,c) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/>`;
const svg = (body,alt) => `<svg class="diagram" viewBox="0 0 280 114" role="img" aria-label="${alt}">${body}</svg>`;

export function diagram(index, en=false) {
  if(index===0) {
    const branch=path('M54 55H74Q82 55 82 47V28Q82 20 90 20H114 M82 45V82Q82 90 90 90H114 M166 20H190Q198 20 198 28V82Q198 90 190 90H166 M198 55H226');
    const box=(x,y,s,c)=>rect(x,y,52,26,c)+label(x+26,y+17,s,'white');
    return svg(branch+box(4,42,'A',ink)+box(114,7,'B',jade)+box(114,77,'C',jade)+box(224,42,'D',ink)+label(140,59,en?'Parallel':'并行',jade)+path('M108 16l5 4-5 4 M108 86l5 4-5 4 M218 51l5 4-5 4'),
      en?'B and C run in parallel after A. D waits for both.':'A 完成后 B、C 并行，D 等待两者完成');
  }
  if(index===1) {
    const graph = (x,updated) => {
      let shape=path(`M${x} 48l34 -27 36 25 32 -24 M${x} 48l34 23 36 -25 32 24 M${x+34} 21v50`,fog);
      shape+=path(`M${x} 48l34 -27 36 25`,jade,4)+path(`M${x+70} 46l32 ${updated?24:-24}`,updated?gold:jade,4);
      return shape+[[0,48,ink],[34,21,jade],[34,71,fog],[70,46,jade],[102,22,updated?fog:jade],[102,70,updated?gold:fog]].map(([dx,y,c])=>dot(x+dx,y,c)).join('');
    };
    return svg(graph(10,false)+graph(167,true)+path('M128 46h24m-6 -6 6 6-6 6')+label(61,102,en?'Saved path':'历史路径')+label(218,102,en?'Reuse + update':'复用并更新',jade),en?'Reuse the valid prefix and update the last hop.':'复用有效的前半段路径，更新最后一跳');
  }
  return svg(label(25,32,'A')+label(25,70,'B')+rect(45,15,62,25,ink)+rect(112,15,78,25,'#f6e6cf')+rect(195,15,68,25,ink)+label(151,32,en?'Paused':'暂停', '#874912')+rect(112,53,78,25,jade)+label(151,70,en?'Run B':'执行 B','white')+path('M45 92H264l-5 -4M264 92l-5 4',fog)+label(151,109,en?'Time':'时间'),en?'B runs while A is paused. A then resumes.':'暂停 A，调度 B，再恢复 A');
}

export function illustrate(html,en) {
  let i=0;
  return html.replaceAll('<span class="projects">',()=>diagram(i++,en)+'<span class="projects">');
}

export function projects(en) {
  const rows=[
    ['GenNova','https://gennova.sage.org.ai/',en?'Native LLM inference on Ascend':'团队自研的昇腾原生推理引擎',0],
    ['vLLM-HUST','https://vllm-hust.sage.org.ai/',en?'Hardware support, plugins and benchmarks':'硬件适配、插件集成与性能评测',1],
    ['SAGE','https://github.com/RIDE-Lab/SAGE',en?'Dataflow for retrieval, tools and generation':'编排检索、工具调用与生成任务',2],
    ['MorphStream','https://github.com/DataSysResearch/MorphStream',en?'Concurrent transaction scheduling':'事务流的并发执行与调度',3]
  ];
  const marks=['M8 8h24v24H8z M14 14h12v12H14z M14 4v4m6-4v4m6-4v4M14 32v4m6-4v4m6-4v4M4 14h4m-4 6h4m-4 6h4m24-12h4m-4 6h4m-4 6h4','M6 6h11v11H6z M23 6h11v11H23z M6 23h11v11H6z M23 28h11m-5.5-5.5v11','M4 15h10v10H4z M26 4h10v10H26z M26 26h10v10H26z M14 20h6V9h6M20 20v11h6','M4 10h11c6 0 5 20 11 20h10M4 20h32M4 30h11c6 0 5-20 11-20h10'];
  return '<div class="project-list">'+rows.map(([name,url,text,k])=>`<a href="${url}"><svg aria-hidden="true" viewBox="0 0 40 40">${path(marks[k],jade,2.3)}</svg><span><b>${name} ↗</b><small>${text}</small></span></a>`).join('')+'</div>';
}

function panels(s){
  return s.replace(/<ul>([\s\S]*?)<\/ul>/,(_,items)=>'<div class="panels">'+items.replace(/<li><strong>(.*?)<\/strong>。?(.*?)<\/li>/g,(_,t,d,offset)=>`<div><b>${t}</b>${diagram(items.slice(0,offset).split('<li>').length-1)}<p>${d}</p></div>`)+'</div>');
}
function groups(s) {
  return [...s.matchAll(/<h2>(.*?)<\/h2>([\s\S]*?)(?=<h2>|$)/g)].map(([,title,body])=>({title,body}));
}
function projectGrid(s) {
  const [intro,...entries]=s.split('<h3>');
  if(!entries.length)return s;
  return intro+'<div class="catalog">'+entries.map(e=>'<section><h3>'+e+'</section>').join('')+'</div>';
}
function paperList(s){
  return s.replace(/<li>\[([^\]]+)\] <strong>(.*?)<\/strong>(.*?)<\/li>/g,(_,venue,t,info)=>
    `<li class="record"><span class="venue">${venue}</span><div><strong>${t}</strong><div class="citation">${info.replace(/^\. /,'').replaceAll('Shuhao Zhang','<b>Shuhao Zhang</b>').replaceAll('张书豪','<b>张书豪</b>')}</div></div></li>`);
}
export function layout(page) {
  const html=page.contentHtml;
  if(page.outputFile==='team.html')return panels(html);
  if(page.outputFile.startsWith('graduate-'))return html.replace('<ul>','<ul class="lessons">').replace(/<li>第 (\d+) 讲 (.*?)：<a href="(.*?)">PDF<\/a><\/li>/g,'<li><a href="$3"><span>第 $1 讲　·　PDF ↗</span><b>$2</b></a></li>');
  if(page.outputFile.startsWith('intro-'))return '<div class="lesson-intro">'+diagram(2)+html+'</div>';
  const papers=page.outputFile==='publications.html';
  const parts=groups(html);
  const links=parts.map(({title},i)=>`<a href="#part-${i}">${title}</a>`).join('');
  const search=papers?`<div class="finder" hidden><label for="query">检索论文</label><input id="query" type="search" placeholder="题名、作者、会议"><output aria-live="polite"></output></div>`:'';
  const topics = papers ? [...parts[1].body.matchAll(/<h3>(.*?)<\/h3>\s*<ul>([\s\S]*?)<\/ul>/g)]
    .map(([,name,items])=>({name,count:items.split('<li>').length-1})) : [];
  const total = topics.reduce((sum,t)=>sum+t.count,0);
  const chart = papers ? '<nav class="topics" aria-label="按研究主题查看题录">'+topics.map(({name,count},i)=>
    `<a href="#topic-${i}"><span>${name}</span><i style="--share:${100*count/total}%"></i><b>${count} 条</b></a>`).join('')+'</nav>' : '';
  const body=parts.map(({title,body},i)=>{
    let content=body;
    if(papers && i===0) content=body+chart;
    if(papers && i===1) {
      let topic=0;
      content=paperList(body).replaceAll('<h3>',()=>`<h3 id="topic-${topic++}">`);
    }
    if(papers && i===2) content=body.replace('<ul>','<ul class="downloads">').replace(/<li>(\d{4}): /g,'<li><b>$1</b>').replaceAll('</a>, <a','</a> <a');
    if(!papers) content=i===0?panels(body):projectGrid(body);
    return `<section id="part-${i}"><h2>${title}</h2>${content}</section>`;
  }).join('');
  return `<div class="reader"><aside>${search}<nav aria-label="本页目录">${links}</nav></aside><div>${body}</div></div>`+(papers?'<script src="static/js/papers.js" defer></script>':'');
}

// A family of cubic curves around the portrait, with markers on selected paths.
export function streams() {
  const lines = Array.from({length:36},(_,i)=>{
    const y=90+i*8;
    const d=`M0 ${y} C220 ${y+204} 240 ${-150+i*10} 422 ${135+i*5} S700 ${420-i*13} 980 ${-30+i*11}`;
    return `<path d="${d}" stroke="${i%9===0?'#aaf6e6':'#65c8c2'}" opacity="${i % 9 === 0 ? .56 : .21}" stroke-width="${i%9===0?1.3:.8}"/>`+
      (i%6===0?`<path d="${d}" stroke="${i%12===0?'#ffca83':'#8bf4e1'}" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 ${91+i}" stroke-dashoffset="${-i*5}"/>`:'');
  }).join('');
  return `<svg class="streams" viewBox="0 0 980 460" preserveAspectRatio="none" aria-hidden="true" fill="none">${lines}</svg>`;
}

export function lab(en) {
  const t=(zh,english)=>en?english:zh;
  return `<section class="experiment" id="experiment">
    <div><div class="rubric">${t('调度实验 · 教学示例','Scheduling demo · Illustrative model')}</div>
      <h2>${t('等工具返回时，要释放缓存吗？','Should we free the cache during a tool call?')}</h2>
      <p>${t('显存只够一个请求。A 等工具返回需 4 秒，之后还要运行 2 秒。B 只需 3 秒。释放缓存能让 B 先跑，但 A 恢复时需要重算。','Only one request fits in memory. A waits 4 seconds for a tool, then runs for 2 seconds. B needs 3 seconds. Freeing the cache lets B run now, but A must redo work when it resumes.')}</p>
      <p>${t('重算需要多久时，两种策略的总用时相同？','At what recomputation cost do the two schedules tie?')}</p>
      <a href="contents/research_papers/2026/2026_bidkv_sc_2026.pdf">${t('相关论文','Related paper')} · BidKV / SC 2026 ↗</a>
    </div>
    <div class="bench">
      <label for="cost">${t('A 的重算时间','Recomputation for A')} <output id="cost-label" for="cost">1 s</output></label>
      <input type="range" min="0" max="6" step="1" value="1" id="cost">
      <div class="run"><b>${t('保留','Keep')}</b><div class="track"><i class="idle" style="flex:4"></i><i class="job-a"></i><i class="job-b"></i><i style="flex:3"></i></div><span>9 s</span></div>
      <div class="run"><b>${t('释放','Free')}</b><div class="track"><i class="job-b"></i><i class="idle" style="flex:1"></i><i id="redo"></i><i class="job-a"></i><i id="rest"></i></div><span id="finish">7 s</span></div>
      <div class="keys"><span>${t('空闲','Idle')}</span><span>A</span><span>B</span><span>${t('重算','Recompute')}</span></div>
      <div role="status" id="outcome">${t('释放缓存，总用时缩短 2 秒。','Freeing the cache saves 2 seconds overall.')}</div>
    </div>
  </section><script src="static/js/schedule.js" defer></script>`;
}
