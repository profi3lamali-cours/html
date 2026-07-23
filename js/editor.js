const DEFAULT_HTML = `<div class="card">
  <h2>مرحبًا يا محمد 👋</h2>
  <p>جرّب تعديل هذا الكود ولاحظ النتيجة فورًا.</p>
  <button>اضغط هنا</button>
</div>`;

const DEFAULT_CSS = `body{
  font-family: sans-serif;
  padding: 20px;
}
.card{
  background: #F0F6FF;
  border-radius: 14px;
  padding: 24px;
  text-align: center;
}
button{
  margin-top: 12px;
  background: linear-gradient(90deg,#FF6B35,#3D8BFF);
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 999px;
}`;

function runEditor(){
  const html = document.getElementById('editorHtml').value;
  const css = document.getElementById('editorCss').value;
  const frame = document.getElementById('editorFrame');
  frame.srcdoc = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
    <style>${css}</style></head><body>${html}</body></html>`;
}

let debounceTimer = null;
function scheduleRun(){
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(runEditor, 400);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const htmlBox = document.getElementById('editorHtml');
  const cssBox = document.getElementById('editorCss');
  if(!htmlBox) return;

  htmlBox.value = DEFAULT_HTML;
  cssBox.value = DEFAULT_CSS;
  runEditor();

  htmlBox.addEventListener('input', scheduleRun);
  cssBox.addEventListener('input', scheduleRun);

  document.getElementById('runBtn').addEventListener('click', runEditor);
  document.getElementById('resetBtn').addEventListener('click', ()=>{
    htmlBox.value = DEFAULT_HTML; cssBox.value = DEFAULT_CSS; runEditor();
    showToast('تمت إعادة التعيين');
  });
  document.getElementById('copyHtmlBtn').addEventListener('click', ()=> copyText(htmlBox.value));
  document.getElementById('copyCssBtn').addEventListener('click', ()=> copyText(cssBox.value));
});
