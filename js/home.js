const HERO_CODE_HTML = `<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="str">"card"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;h4&gt;</span>مرحبًا يا سارة<span class="tag">&lt;/h4&gt;</span>
  <span class="tag">&lt;p&gt;</span>ابدئي رحلتك اليوم<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;button</span> <span class="attr">class</span>=<span class="str">"mini-btn"</span><span class="tag">&gt;</span>ابدئي<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/div&gt;</span>`;

function typeHeroDemo(){
  const codeEl = document.getElementById('heroCode');
  const previewEl = document.getElementById('heroPreview');
  if(!codeEl || !previewEl) return;

  const plain = HERO_CODE_HTML;
  let i = 0;
  codeEl.innerHTML = '';
  previewEl.style.opacity = 0;

  // اكتب الكود حرفًا بحرف بشكل تقريبي (بخطوات صغيرة لأداء أفضل من الكتابة الكاملة حرف بحرف)
  const step = ()=>{
    i += 6;
    codeEl.innerHTML = plain.slice(0, i) + '<span class="blink">▍</span>';
    if(i < plain.length){
      setTimeout(step, 18);
    } else {
      codeEl.innerHTML = plain;
      previewEl.style.transition = 'opacity .5s ease';
      requestAnimationFrame(()=> previewEl.style.opacity = 1);
    }
  };
  step();
}

document.addEventListener('DOMContentLoaded', ()=>{
  typeHeroDemo();
});
