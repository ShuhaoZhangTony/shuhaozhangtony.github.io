// Isometric KV blocks, drawn at build time so the figure works without scripts.
export function blocks(en) {
  const pos = (i,j,h=0) => [298+23*(i-j),72+11*(i+j)-h];
  const pt = (i,j,h=0) => pos(i,j,h).join(',');
  function tile(i,j,w,h,d,ink) {
    const a=pt(i,j,h), b=pt(i+w,j,h), c=pt(i+w,j+w,h), e=pt(i,j+w,h);
    const low=[pt(i+w,j,h-d),pt(i+w,j+w,h-d),pt(i,j+w,h-d)];
    return `<path d="M${b} L${low[0]} ${low[1]} ${c} Z" fill="${ink[1]}"/>
    <path d="M${e} L${low[2]} ${low[1]} ${c} Z" fill="${ink[2]}"/>
    <path d="M${a} L${b} ${c} ${e} Z" fill="${ink[0]}"/>`;
  }
  const mint=['url(#mint)','#248277','#54a997'], ice=['url(#ice)','#94beb9','#bfdbd6'];
  const amber=['url(#gold)','#b2541c','#ed893d'], deep=['url(#deep)','#052e36','#124855'];
  let s = `<svg class="machine" viewBox="0 0 580 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="fig-title">
    <title id="fig-title">${en?'Shared and request-specific blocks in a KV cache':'KV 缓存的共享块与请求独占块示意图'}</title>
    <defs>
      <linearGradient id="mint" x2="1" y2="1"><stop stop-color="#a7e9d4"/><stop offset="1" stop-color="#43bd9d"/></linearGradient>
      <linearGradient id="ice" x2="1" y2="1"><stop stop-color="#f8fffd"/><stop offset="1" stop-color="#d4e9e6"/></linearGradient>
      <linearGradient id="deep" x2="1" y2="1"><stop stop-color="#2e7173"/><stop offset="1" stop-color="#0f444f"/></linearGradient>
      <linearGradient id="gold" x2="1" y2="1"><stop stop-color="#ffdc91"/><stop offset="1" stop-color="#ff964e"/></linearGradient>
      <filter id="blur" x="-50%" y="-60%" width="200%" height="230%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <g fill="none" stroke="#9abbb5" stroke-width=".9" opacity=".6">`;
  for(let i=-1;i<=10;i+=1) {
    s+=`<path d="M${pt(i,-1.6,-105)} L${pt(i,10.6,-105)} M${pt(-1.6,i,-105)} L${pt(10.6,i,-105)}"/>`;
  }
  s+='</g><g filter="url(#blur)" opacity=".22">'+tile(0,0,9,-114,3,['#064d45','#064d45','#064d45'])+'</g>';
  s+=tile(-.1,-.1,9.2,-91,14,deep);
  for(let i=0;i<9;i++) {
    s+=`<path d="M${pt(i+.24,9.11,-97)} L${pt(i+.61,9.11,-97)}" stroke="#98ffda" stroke-width="2.6"/>`;
  }
  s+=`<g stroke="#a1e0cf" fill="none" stroke-width="1.1" opacity=".85">`;
  for(let j=0;j<9;j++) for(let i=0;i<9;i++) {
    if (i>3 && j>3) s+=`<path d="M${pt(i+.12,j+.12,-90)}l17 8.1 -17 8.1 -17 -8.1Z"/>`;
  }
  s+='</g>';
  for(let i=0;i<=9;i+=3) s+=`<path d="M${pt(i,9,-16)}v72 M${pt(9,i,-16)}v72" stroke="#69a89e" stroke-dasharray="2 4" fill="none"/>`;
  s+='<g opacity=".94">'+tile(0,0,9,-50,5,['#c0e4df','#6aa8a3','#7bbcb2'])+'</g>';
  for(let i=0;i<=9;i++) s+=`<path d="M${pt(i,0,-50)}l-207 99 M${pt(0,i,-50)}l207 99" stroke="#54978e" stroke-width=".8" opacity=".75"/>`;
  s+=tile(0,0,9,-15,5,['#62998f','#286256','#488276']);
  for(let j=0;j<9;j++) for(let i=0;i<9;i++) {
    const shared=j<3 || (j===3 && i<5);
    const hot=(i===5||i===6||i===7) && (j===2||j===3);
    const lift=hot?35:shared?8:0;
    if(hot) s+=`<path d="M${pt(i+.04,j+.04,lift-11)}v27 M${pt(i+.91,j+.91,lift-11)}v27" stroke="#d47e37" stroke-dasharray="2 3" fill="none"/>`;
    s+=tile(i+.044,j+.044,.91,lift,13,hot?amber:shared?mint:ice);
  }
  const tag = (x,y,dot,label,color,right=false) => `<path d="M${dot} L${x+(right?-17:17)},${y+11} H${x}" fill="none" stroke="${color}" stroke-width="1.45"/><circle cx="${dot.split(',')[0]}" cy="${dot.split(',')[1]}" r="4.5" fill="${color}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="${right?'end':'start'}" fill="#285657" font-size="14" font-weight="600">${label}</text>`;
  s+=tag(42,65,pt(1.45,2.46,8),en?'Shared prefix':'共享前缀','#148375');
  s+=tag(546,37,pt(6.52,2.48,35),en?'Private blocks':'请求独占块','#cf6728',true);
  return s+'</svg>';
}

