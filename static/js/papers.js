const finder = document.querySelector('.finder');
const query = finder.querySelector('input');
const records = [...document.querySelectorAll('.record')];
const categories = [...document.querySelectorAll('#part-1 h3')];
function filterPapers() {
  reset.hidden = !query.value;
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  for (const row of records) {
    const text = row.textContent.toLowerCase();
    row.hidden = !terms.every(term => text.includes(term));
  }
  for (const title of categories) {
    title.hidden = !title.nextElementSibling.querySelector('.record:not([hidden])');
  }
  const n = records.filter(row => !row.hidden).length;
  finder.querySelector('output').textContent = n ? `匹配 ${n} 条题录` : '未找到匹配的论文';
  document.querySelector('#part-2').hidden = Boolean(query.value.trim());
  document.querySelector('a[href="#part-2"]').hidden = Boolean(query.value.trim());
  document.querySelector('#part-0').hidden = Boolean(query.value.trim());
  document.querySelector('a[href="#part-0"]').hidden = Boolean(query.value.trim());
  document.querySelector('#part-1 h2').textContent = query.value.trim() ? (n ? '检索结果' : '未找到匹配的论文') : '完整论文列表';
}
const reset = document.createElement('button');
reset.type = 'button';
reset.textContent = '清空';
reset.addEventListener('click', () => {
  query.value = '';
  filterPapers();
  query.focus();
});
finder.append(reset);
finder.hidden = false;
query.addEventListener('input', () => {
  filterPapers();
  if (finder.getBoundingClientRect().top < 0 || document.querySelector('#part-1').getBoundingClientRect().top < 80) {
    document.querySelector('#part-1').scrollIntoView({behavior:'instant'});
  }
});
query.addEventListener('keydown',event=>{
  if(event.key==='Enter') document.querySelector('#part-1').scrollIntoView();
});
filterPapers();
