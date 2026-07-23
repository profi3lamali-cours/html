function buildPreviewDoc(html, css){
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
  <style>body{margin:0;padding:16px;font-family:sans-serif;background:#fff;color:#14171C;}${css || ''}</style>
  </head><body>${html || ''}</body></html>`;
}

function exampleBlockHTML(ex, idx){
  const frameId = `frame-${idx}`;
  return `
  <div class="example">
    <div class="example-head"><h4>${ex.title}</h4></div>
    <div class="example-body">
      <div class="preview-pane">
        <div class="preview-pane-label">👁 المعاينة الحية</div>
        <iframe id="${frameId}" title="معاينة ${ex.title}" srcdoc="${escapeAttr(buildPreviewDoc(ex.html, ex.css))}"></iframe>
      </div>
      <div class="code-pane">
        <div class="code-tabs">
          <button class="code-tab-btn active" data-tab="html-${idx}">HTML</button>
          <button class="code-tab-btn" data-tab="css-${idx}">CSS</button>
        </div>
        <pre class="code-tab-panel active" id="html-${idx}">${escapeHTML(ex.html)}</pre>
        <pre class="code-tab-panel" id="css-${idx}">${escapeHTML(ex.css)}</pre>
        <button class="copy-btn" data-copy="html-${idx}">📋 نسخ HTML</button>
        <button class="copy-btn" data-copy="css-${idx}">📋 نسخ CSS</button>
      </div>
    </div>
    ${ex.explanation ? `<div class="snippet-desc" style="padding:14px 18px;">${ex.explanation}</div>` : ''}
  </div>`;
}

function escapeHTML(str = ''){
  return str.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
}
function escapeAttr(str = ''){
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function renderLessonPage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id') || '1', 10);
  const meta = LESSONS_META.find(l => l.id === id);
  const content = LESSONS_CONTENT[id];
  const root = document.getElementById('lessonRoot');
  if(!meta || !root) return;

  document.title = `${meta.title} — احترف HTML وCSS في 20 ساعة`;

  const prev = LESSONS_META.find(l => l.id === id - 1);
  const next = LESSONS_META.find(l => l.id === id + 1);
  const favActive = isFavorite(id) ? 'style="color:var(--html-orange)"' : '';
  const doneActive = isLessonDone(id);

  let bodyHTML = '';
  if(content){
    bodyHTML = `
      <div class="lesson-block" id="objectives">
        <h2><span class="dot"></span> أهداف الدرس</h2>
        <ul class="objectives-list">${content.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
      </div>

      <div class="lesson-block" id="explanation">
        <h2><span class="dot"></span> الشرح</h2>
        ${content.explanation}
      </div>

      <div class="lesson-block" id="examples">
        <h2><span class="dot"></span> أمثلة تطبيقية</h2>
        ${content.examples.map((ex,i) => exampleBlockHTML(ex,i)).join('')}
      </div>

      <div class="lesson-block" id="exercises">
        <h2><span class="dot"></span> تمارين</h2>
        ${content.exercises.map((ex,i) => `
          <div class="card exercise">
            <h4>تمرين ${i+1}</h4>
            <p>${ex.prompt}</p>
            <button class="btn btn-ghost btn-sm" data-toggle-solution="${i}">إظهار الحل</button>
            <div class="solution" id="sol-${i}"><pre>${escapeHTML(ex.solution)}</pre></div>
          </div>`).join('')}
      </div>

      <div class="lesson-block" id="quiz">
        <h2><span class="dot"></span> اختبار قصير</h2>
        <div class="card" style="padding:22px;">
          <form id="quizForm">
            ${content.quiz.map((q,qi) => `
              <div class="quiz-q" data-qindex="${qi}" data-correct="${q.correct}">
                <p class="qtext">${qi+1}. ${q.q}</p>
                ${q.options.map((opt,oi) => `<label class="quiz-opt"><input type="radio" name="q${qi}" value="${oi}" style="accent-color:var(--css-blue)"> ${opt}</label>`).join('')}
              </div>`).join('')}
            <button type="submit" class="btn btn-primary btn-sm">تحقق من إجاباتي</button>
            <div class="quiz-result" id="quizResult"></div>
          </form>
        </div>
      </div>

      <div class="lesson-block" id="summary">
        <h2><span class="dot"></span> ملخص الدرس</h2>
        <div class="explain-note">${content.summary}</div>
      </div>
    `;
  } else {
    bodyHTML = `
      <div class="lesson-block">
        <div class="card" style="padding:30px; text-align:center;">
          <h2 style="margin-bottom:8px;">المحتوى قيد الإعداد ✍️</h2>
          <p style="color:var(--text-muted)">
            درس "${meta.title}" ضمن مسار "${meta.group}" سيُضاف بشرحه الكامل وأمثلته قريبًا.
            يمكنك حاليًا تصفح الدروس المكتملة (1، 7، 10، 15) أو مكتبة الأكواد الجاهزة.
          </p>
          <div style="margin-top:18px; display:flex; gap:10px; justify-content:center;">
            <a class="btn btn-ghost btn-sm" href="snippets.html">تصفح مكتبة الأكواد</a>
            <a class="btn btn-primary btn-sm" href="lessons.html">العودة لكل الدروس</a>
          </div>
        </div>
      </div>`;
  }

  root.innerHTML = `
    <div class="container lesson-hero">
      <p class="lesson-crumb"><a href="lessons.html">كل الدروس</a> / ${meta.group}</p>
      <h1>${meta.title}</h1>
      <div class="lesson-meta">
        <span>⏱ ${meta.duration}</span>
        <span>الساعة ${meta.id} من 20</span>
        <button class="icon-btn" id="favBtn" ${favActive} title="أضف للمفضلة">★</button>
        <button class="btn btn-sm ${doneActive ? 'btn-primary' : 'btn-ghost'}" id="doneBtn">
          ${doneActive ? 'مكتمل ✓' : 'وسم كمكتمل'}
        </button>
      </div>
    </div>

    <div class="container lesson-body">
      <nav class="lesson-toc">
        ${content ? `
          <a href="#objectives">الأهداف</a>
          <a href="#explanation">الشرح</a>
          <a href="#examples">أمثلة</a>
          <a href="#exercises">تمارين</a>
          <a href="#quiz">اختبار</a>
          <a href="#summary">ملخص</a>
        ` : ''}
      </nav>
      <div>
        ${bodyHTML}
        <div class="lesson-nav">
          ${prev ? `<a class="btn btn-ghost" href="lesson.html?id=${prev.id}">→ الدرس السابق</a>` : '<span></span>'}
          ${next ? `<a class="btn btn-primary" href="lesson.html?id=${next.id}">الدرس التالي ←</a>` : `<a class="btn btn-primary" href="../pages/certificate.html">🎓 احصل على شهادتك</a>`}
        </div>
      </div>
    </div>
  `;

  wireLessonInteractions(id);
}

function wireLessonInteractions(id){
  document.querySelectorAll('.code-tab-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = btn.dataset.tab;
      const panelGroup = btn.closest('.code-pane');
      panelGroup.querySelectorAll('.code-tab-btn').forEach(b=>b.classList.remove('active'));
      panelGroup.querySelectorAll('.code-tab-panel').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  document.querySelectorAll('.copy-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const el = document.getElementById(btn.dataset.copy);
      copyText(el.textContent, btn);
    });
  });

  document.querySelectorAll('[data-toggle-solution]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const sol = document.getElementById('sol-' + btn.dataset.toggleSolution);
      const shown = sol.classList.toggle('shown');
      btn.textContent = shown ? 'إخفاء الحل' : 'إظهار الحل';
    });
  });

  const favBtn = document.getElementById('favBtn');
  if(favBtn){
    favBtn.addEventListener('click', ()=>{
      toggleFavorite(id);
      favBtn.style.color = isFavorite(id) ? 'var(--html-orange)' : '';
      showToast(isFavorite(id) ? 'أُضيف للمفضلة ⭐' : 'أُزيل من المفضلة');
    });
  }

  const doneBtn = document.getElementById('doneBtn');
  if(doneBtn){
    doneBtn.addEventListener('click', ()=>{
      if(isLessonDone(id)){
        unmarkLessonDone(id);
        doneBtn.textContent = 'وسم كمكتمل';
        doneBtn.classList.remove('btn-primary'); doneBtn.classList.add('btn-ghost');
      } else {
        markLessonDone(id);
        doneBtn.textContent = 'مكتمل ✓';
        doneBtn.classList.remove('btn-ghost'); doneBtn.classList.add('btn-primary');
        showToast('أحسنت! تم تسجيل إكمال الدرس 🎉');
      }
    });
  }

  const quizForm = document.getElementById('quizForm');
  if(quizForm){
    quizForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      let correctCount = 0;
      document.querySelectorAll('.quiz-q').forEach(qEl=>{
        const correctIdx = qEl.dataset.correct;
        const checked = qEl.querySelector('input:checked');
        qEl.querySelectorAll('.quiz-opt').forEach(o=>{ o.classList.remove('correct','wrong'); });
        const options = qEl.querySelectorAll('.quiz-opt');
        if(checked){
          const chosenLabel = checked.closest('.quiz-opt');
          if(checked.value === correctIdx){ chosenLabel.classList.add('correct'); correctCount++; }
          else{
            chosenLabel.classList.add('wrong');
            options[correctIdx].classList.add('correct');
          }
        } else {
          options[correctIdx].classList.add('correct');
        }
      });
      const total = document.querySelectorAll('.quiz-q').length;
      document.getElementById('quizResult').textContent = `نتيجتك: ${correctCount} من ${total} ✅`;
    });
  }
}

document.addEventListener('DOMContentLoaded', renderLessonPage);
