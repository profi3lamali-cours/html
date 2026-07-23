function lessonStatus(id){
  if(isLessonDone(id)) return 'done';
  if(id <= CURRENT_LESSON) return 'open';
  return 'locked';
}

function renderLessonsGrid(filterText = ''){
  const grid = document.getElementById('lessonsGrid');
  if(!grid) return;
  const q = filterText.trim().toLowerCase();
  const items = LESSONS_META.filter(l => !q || l.title.toLowerCase().includes(q) || l.group.toLowerCase().includes(q));

  grid.innerHTML = items.map(l => {
    const status = lessonStatus(l.id);
    const statusLabel = status === 'done' ? 'مكتمل ✓' : status === 'open' ? 'مفتوح' : 'قريبًا 🔒';
    const statusClass = status === 'done' ? 'status-done' : status === 'open' ? 'status-open' : 'status-locked';
    const lockedClass = status === 'locked' ? 'locked' : '';
    return `
      <div class="card lesson-card reveal in-view ${lockedClass}">
        <a class="stretch" href="lesson.html?id=${l.id}" aria-label="${l.title}"></a>
        <div class="top-row">
          <span class="hour-badge">الساعة ${String(l.id).padStart(2,'0')}</span>
          <span class="status-pill ${statusClass}">${statusLabel}</span>
        </div>
        <h3>${l.title}</h3>
        <span class="duration">⏱ ${l.duration} · ${l.group}</span>
      </div>`;
  }).join('') || `<p style="color:var(--text-muted)">لا توجد نتائج مطابقة لبحثك.</p>`;
}

function renderProgressPill(){
  const pill = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if(!pill) return;
  const pct = progressPercent(CURRENT_LESSON);
  pill.style.width = pct + '%';
  if(label) label.textContent = pct + '٪ مكتمل';
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderLessonsGrid();
  renderProgressPill();
  const search = document.getElementById('lessonSearch');
  if(search){
    search.addEventListener('input', (e)=> renderLessonsGrid(e.target.value));
  }
});
