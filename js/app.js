/* =========================================================
   منطق التطبيق العام (مشترك بين كل الصفحات)
   ========================================================= */

/* ---------- أدوات تخزين محلي آمنة ---------- */
const Store = {
  get(key, fallback){
    try{
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }catch(e){ return fallback; }
  },
  set(key, value){
    try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){ /* تجاهل: وضع تصفح خاص مثلاً */ }
  }
};

/* ---------- الوضع الليلي/النهاري ---------- */
function initTheme(){
  const saved = Store.get(STORAGE_KEYS.theme, null);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
}
function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  Store.set(STORAGE_KEYS.theme, next);
  updateThemeIcon(next);
}
function updateThemeIcon(theme){
  document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', theme === 'dark' ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي');
  });
}

/* ---------- التقدّم (الدروس المكتملة) ---------- */
function getProgress(){ return Store.get(STORAGE_KEYS.progress, []); }
function isLessonDone(id){ return getProgress().includes(id); }
function markLessonDone(id){
  const list = getProgress();
  if(!list.includes(id)){ list.push(id); Store.set(STORAGE_KEYS.progress, list); }
  return list;
}
function unmarkLessonDone(id){
  const list = getProgress().filter(x => x !== id);
  Store.set(STORAGE_KEYS.progress, list);
  return list;
}
function progressPercent(totalUnlocked){
  const done = getProgress().filter(id => id <= totalUnlocked).length;
  return totalUnlocked ? Math.round((done / totalUnlocked) * 100) : 0;
}

/* ---------- المفضلة ---------- */
function getFavorites(){ return Store.get(STORAGE_KEYS.favorites, []); }
function isFavorite(id){ return getFavorites().includes(id); }
function toggleFavorite(id){
  let list = getFavorites();
  if(list.includes(id)){ list = list.filter(x => x !== id); }
  else{ list.push(id); }
  Store.set(STORAGE_KEYS.favorites, list);
  return list;
}

/* ---------- تنبيه صغير (Toast) ---------- */
let toastTimer = null;
function showToast(message){
  let el = document.querySelector('.toast');
  if(!el){
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> el.classList.remove('show'), 2200);
}

/* ---------- نسخ كود إلى الحافظة ---------- */
async function copyText(text, btn){
  try{
    await navigator.clipboard.writeText(text);
    showToast('تم نسخ الكود ✅');
    if(btn){
      const old = btn.textContent;
      btn.textContent = 'تم النسخ ✓';
      setTimeout(()=> btn.textContent = old, 1500);
    }
  }catch(e){
    showToast('تعذّر النسخ، انسخ يدويًا');
  }
}

/* ---------- ظهور تدريجي عند التمرير ---------- */
function initReveal(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('in-view'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ---------- القائمة على الموبايل ---------- */
function initMobileNav(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(!toggle || !nav) return;
  toggle.addEventListener('click', ()=>{
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

/* ---------- تسجيل Service Worker (PWA) ---------- */
function initServiceWorker(){
  if('serviceWorker' in navigator){
    const swPath = location.pathname.includes('/pages/') ? '../service-worker.js' : 'service-worker.js';
    window.addEventListener('load', ()=>{
      navigator.serviceWorker.register(swPath).catch(()=>{ /* تجاهل بيئة بدون HTTPS أو تشغيل محلي */ });
    });
  }
}

/* ---------- زر تثبيت التطبيق (PWA install prompt) ---------- */
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  deferredInstallPrompt = e;
  document.querySelectorAll('[data-install-btn]').forEach(btn => btn.hidden = false);
});
function triggerInstall(){
  if(!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.finally(()=>{ deferredInstallPrompt = null; });
}

/* ---------- التهيئة العامة عند تحميل أي صفحة ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initReveal();
  initMobileNav();
  initServiceWorker();

  document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
    btn.addEventListener('click', toggleTheme);
  });
  document.querySelectorAll('[data-install-btn]').forEach(btn=>{
    btn.hidden = true;
    btn.addEventListener('click', triggerInstall);
  });
});
