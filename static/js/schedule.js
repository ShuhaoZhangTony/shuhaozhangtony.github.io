const cost = document.getElementById('cost');
const english = document.documentElement.lang === 'en';
function updateSchedule() {
  const seconds = cost.valueAsNumber;
  const delta = 3 - seconds;
  const saving = Math.abs(delta);
  document.getElementById('cost-label').textContent = seconds + ' s';
  document.getElementById('redo').style.flex = String(seconds);
  document.getElementById('rest').style.flex = String(6 - seconds);
  document.getElementById('finish').textContent = (6 + seconds) + ' s';
  cost.setAttribute('aria-valuetext', seconds + (english ? ' s' : ' 秒'));
  const choice = delta > 0 ? ['释放缓存', 'Freeing the cache'] : ['保留缓存', 'Keeping the cache'];
  document.getElementById('outcome').textContent = delta === 0
    ? (english ? 'Both schedules finish in 9 seconds.' : '两种策略均用 9 秒，B 在释放缓存时更早完成。')
    : (english ? `${choice[1]} saves ${saving} second${saving === 1 ? '' : 's'} overall.` : `${choice[0]}，总用时缩短 ${saving} 秒。`);
}
cost.addEventListener('input', updateSchedule);
updateSchedule();
