function snippetPreviewDoc(s){
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
  <style>body{margin:0;padding:14px;font-family:sans-serif;background:#fff;color:#14171C;}${s.css}</style>
  </head><body>${s.html}</body></html>`;
}

function snippetCardHTML(s, idx){
  return `
    <div class="card snippet-card reveal in-view" data-cat="${s.cat}">
      <div class="example-head">
        <h4>${s.title}</h4>
        <span class="cat-tag">${s.cat}</span>
      </div>
      <div class="example-body">
        <div class="preview-pane">
          <iframe title="معاينة ${s.title}" srcdoc="${escapeAttr2(snippetPreviewDoc(s))}"></iframe>
        </div>
        <div class="code-pane">
          <div class="code-tabs">
            <button class="code-tab-btn active" data-tab="s-html-${idx}">HTML</button>
            <button class="code-tab-btn" data-tab="s-css-${idx}">CSS</button>
          </div>
          <pre class="code-tab-panel active" id="s-html-${idx}">${escapeHTML2(s.html)}</pre>
          <pre class="code-tab-panel" id="s-css-${idx}">${escapeHTML2(s.css)}</pre>
          <button class="copy-btn" data-copy="s-html-${idx}">📋 HTML</button>
          <button class="copy-btn" data-copy="s-css-${idx}">📋 CSS</button>
        </div>
      </div>
      <div class="snippet-desc">${s.desc}</div>
    </div>`;
}
function escapeHTML2(str=''){ return str.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }
function escapeAttr2(str=''){ return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }

let activeCat = 'الكل';
let searchQuery = '';

function renderSnippets(){
  const grid = document.getElementById('snippetsGrid');
  if(!grid) return;
  const q = searchQuery.trim().toLowerCase();
  const filtered = SNIPPETS.filter(s =>
    (activeCat === 'الكل' || s.cat === activeCat) &&
    (!q || s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q))
  );
  grid.innerHTML = filtered.map((s,i)=> snippetCardHTML(s,i)).join('') ||
    `<p style="color:var(--text-muted)">لا توجد أمثلة مطابقة، جرّب كلمة أخرى.</p>`;

  document.getElementById('snippetsCount').textContent = `${filtered.length} مثال`;
  wireSnippetInteractions();
}

function wireSnippetInteractions(){
  document.querySelectorAll('.snippet-card .code-tab-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = btn.dataset.tab;
      const panelGroup = btn.closest('.code-pane');
      panelGroup.querySelectorAll('.code-tab-btn').forEach(b=>b.classList.remove('active'));
      panelGroup.querySelectorAll('.code-tab-panel').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });
  document.querySelectorAll('.snippet-card .copy-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const el = document.getElementById(btn.dataset.copy);
      copyText(el.textContent, btn);
    });
  });
}

function renderFilterChips(){
  const wrap = document.getElementById('filterChips');
  if(!wrap) return;
  const cats = ['الكل', ...Array.from(new Set(SNIPPETS.map(s => s.cat)))];
  wrap.innerHTML = cats.map(c => `<button class="filter-chip ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  wrap.querySelectorAll('.filter-chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      activeCat = chip.dataset.cat;
      renderFilterChips();
      renderSnippets();
    });
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderFilterChips();
  renderSnippets();
  const search = document.getElementById('snippetSearch');
  if(search){
    search.addEventListener('input', (e)=>{ searchQuery = e.target.value; renderSnippets(); });
  }
});
