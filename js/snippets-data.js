/* =========================================================
   مكتبة الأكواد الجاهزة (Snippets)
   كل عنصر: { id, cat, title, desc, html, css }
   لإضافة مثال جديد: أضف كائنًا جديدًا لهذه المصفوفة بنفس البنية.
   ========================================================= */
const SNIPPETS = [

/* ---------------- HTML ---------------- */
{ id:'h1', cat:'HTML', title:'عنوان وفقرة', desc:'أساس أي محتوى نصي.',
  html:`<h2>مرحبًا بكم</h2>\n<p>هذه فقرة تعريفية بسيطة عن المشروع.</p>`, css:`h2{ color:#14171C; }\np{ color:#5B6270; }` },
{ id:'h2', cat:'HTML', title:'قائمة غير مرتبة', desc:'لعرض عناصر بدون ترتيب رقمي.',
  html:`<ul>\n  <li>الجزائر</li>\n  <li>وهران</li>\n  <li>قسنطينة</li>\n</ul>`, css:`ul{ padding-inline-start:20px; }\nli{ margin-bottom:6px; }` },
{ id:'h3', cat:'HTML', title:'رابط وصورة', desc:'العنصرين الأكثر استعمالًا في الويب.',
  html:`<a href="https://example.com">زر الموقع</a>\n<img src="photo.jpg" alt="صورة توضيحية">`, css:`a{ color:#3D8BFF; }\nimg{ border-radius:10px; margin-top:8px; }` },
{ id:'h4', cat:'HTML', title:'جدول أسعار بسيط', desc:'لعرض بيانات منظمة في صفوف وأعمدة.',
  html:`<table>\n  <tr><th>المنتج</th><th>السعر</th></tr>\n  <tr><td>قهوة</td><td>250 دج</td></tr>\n</table>`, css:`table{ border-collapse:collapse; width:100%; }\ntd,th{ border:1px solid #eee; padding:8px; text-align:right; }` },
{ id:'h5', cat:'HTML', title:'نموذج تواصل مصغّر', desc:'حقل واحد وزر إرسال.',
  html:`<form>\n  <input type="email" placeholder="بريدك الإلكتروني">\n  <button type="submit">اشترك</button>\n</form>`, css:`form{ display:flex; gap:8px; }\ninput{ padding:10px; border-radius:8px; border:1px solid #ddd; flex:1; }\nbutton{ background:#3D8BFF; color:#fff; border:none; border-radius:8px; padding:10px 16px; }` },

/* ---------------- CSS ---------------- */
{ id:'c1', cat:'CSS', title:'تدرّج لوني للنص', desc:'تلوين خلفية العنصر بتدرّج.',
  html:`<h2>عنوان متدرّج</h2>`, css:`h2{\n  background:linear-gradient(90deg,#FF6B35,#3D8BFF);\n  -webkit-background-clip:text;\n  color:transparent;\n  font-size:2rem;\n}` },
{ id:'c2', cat:'CSS', title:'ظل ناعم (Shadow)', desc:'إضافة عمق للعناصر.',
  html:`<div class="box">بطاقة بظل</div>`, css:`.box{\n  padding:20px; border-radius:14px; background:#fff;\n  box-shadow:0 10px 25px -8px rgba(0,0,0,.2);\n}` },
{ id:'c3', cat:'CSS', title:'حدود مستديرة متفاوتة', desc:'شكل غير منتظم بواسطة border-radius.',
  html:`<div class="blob"></div>`, css:`.blob{\n  width:120px; height:120px; background:#3D8BFF;\n  border-radius:60% 40% 55% 45%;\n}` },
{ id:'c4', cat:'CSS', title:'متغيرات CSS (Variables)', desc:'إعادة استعمال القيم بسهولة.',
  html:`<button class="btn">اضغط هنا</button>`, css:`:root{ --brand:#FF6B35; }\n.btn{ background:var(--brand); color:#fff; border:none; padding:10px 18px; border-radius:8px; }` },
{ id:'c5', cat:'CSS', title:'محدد hover بسيط', desc:'تغيير الشكل عند تمرير الفأرة.',
  html:`<a class="link" href="#">مرّر الفأرة هنا</a>`, css:`.link{ color:#14171C; transition:color .2s; }\n.link:hover{ color:#3D8BFF; }` },

/* ---------------- Flexbox ---------------- */
{ id:'f1', cat:'Flexbox', title:'توسيط كامل', desc:'توسيط عنصر أفقيًا وعموديًا.',
  html:`<div class="center"><span>في المنتصف تمامًا</span></div>`, css:`.center{\n  display:flex; justify-content:center; align-items:center;\n  height:160px; background:#F0F6FF; border-radius:12px;\n}` },
{ id:'f2', cat:'Flexbox', title:'توزيع متساوٍ', desc:'مسافة متساوية بين العناصر.',
  html:`<div class="row"><span>1</span><span>2</span><span>3</span></div>`, css:`.row{ display:flex; justify-content:space-around; }\n.row span{ background:#FF6B35; color:#fff; padding:10px 16px; border-radius:8px; }` },
{ id:'f3', cat:'Flexbox', title:'عمود بدل صف', desc:'flex-direction لعكس الاتجاه.',
  html:`<div class="col"><p>أولاً</p><p>ثانيًا</p></div>`, css:`.col{ display:flex; flex-direction:column; gap:8px; }` },
{ id:'f4', cat:'Flexbox', title:'ترتيب عكسي', desc:'قلب ترتيب العناصر بصريًا.',
  html:`<div class="rev"><span>أ</span><span>ب</span><span>ج</span></div>`, css:`.rev{ display:flex; flex-direction:row-reverse; gap:10px; }` },
{ id:'f5', cat:'Flexbox', title:'بطاقة بمحتوى وزر أسفل', desc:'استعمال margin-top:auto لدفع الزر للأسفل.',
  html:`<div class="card-f">\n  <p>وصف قصير عن المنتج.</p>\n  <button>شراء</button>\n</div>`, css:`.card-f{ display:flex; flex-direction:column; height:160px; padding:16px; background:#fff; border:1px solid #eee; border-radius:12px; }\n.card-f button{ margin-top:auto; }` },

/* ---------------- Grid ---------------- */
{ id:'g1', cat:'Grid', title:'شبكة ثلاثة أعمدة', desc:'أساس Grid البسيط.',
  html:`<div class="grid3"><div>1</div><div>2</div><div>3</div></div>`, css:`.grid3{ display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }\n.grid3 div{ background:#F0F6FF; padding:16px; text-align:center; border-radius:10px; }` },
{ id:'g2', cat:'Grid', title:'شبكة متجاوبة تلقائيًا', desc:'auto-fit مع minmax لتجاوب بدون media query.',
  html:`<div class="autogrid"><div>أ</div><div>ب</div><div>ج</div><div>د</div></div>`, css:`.autogrid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:12px; }` },
{ id:'g3', cat:'Grid', title:'تخطيط صفحة بـ Grid Areas', desc:'ترتيب رأس/محتوى/تذييل بأسماء.',
  html:`<div class="layout">\n  <header>الرأس</header>\n  <main>المحتوى</main>\n  <footer>التذييل</footer>\n</div>`, css:`.layout{ display:grid; grid-template-rows:auto 1fr auto; min-height:220px; gap:10px; }` },
{ id:'g4', cat:'Grid', title:'معرض صور بأحجام متفاوتة', desc:'دمج خلايا في Grid.',
  html:`<div class="gal">\n  <div class="big"></div><div></div><div></div>\n</div>`, css:`.gal{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }\n.gal .big{ grid-column:span 2; background:#3D8BFF; height:100px; border-radius:10px; }\n.gal div{ background:#FF6B35; border-radius:10px; }` },
{ id:'g5', cat:'Grid', title:'شبكة مع فجوات مختلفة', desc:'row-gap وcolumn-gap منفصلين.',
  html:`<div class="gaps"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, css:`.gaps{ display:grid; grid-template-columns:1fr 1fr; row-gap:20px; column-gap:6px; }` },

/* ---------------- Buttons ---------------- */
{ id:'b1', cat:'Buttons', title:'زر أساسي', desc:'زر بتدرج لوني بسيط.',
  html:`<button class="btn-a">اطلب الآن</button>`, css:`.btn-a{ background:linear-gradient(90deg,#FF6B35,#3D8BFF); color:#fff; border:none; padding:12px 24px; border-radius:999px; font-weight:bold; }` },
{ id:'b2', cat:'Buttons', title:'زر محدد (Outline)', desc:'زر شفاف بحدود فقط.',
  html:`<button class="btn-b">اقرأ المزيد</button>`, css:`.btn-b{ background:transparent; border:2px solid #14171C; color:#14171C; padding:10px 22px; border-radius:999px; }` },
{ id:'b3', cat:'Buttons', title:'زر أيقونة', desc:'زر مع رمز نصي بسيط.',
  html:`<button class="btn-c">🛒 أضف للسلة</button>`, css:`.btn-c{ background:#14171C; color:#fff; border:none; padding:10px 18px; border-radius:10px; display:flex; align-items:center; gap:8px; }` },
{ id:'b4', cat:'Buttons', title:'زر بحالة تحميل', desc:'تصميم لحالة الانتظار.',
  html:`<button class="btn-d" disabled>جارٍ الإرسال...</button>`, css:`.btn-d{ background:#9AA1AD; color:#fff; border:none; padding:10px 20px; border-radius:8px; cursor:not-allowed; }` },
{ id:'b5', cat:'Buttons', title:'مجموعة أزرار', desc:'أزرار متلاصقة بحدود مشتركة.',
  html:`<div class="btn-group"><button>يوم</button><button>أسبوع</button><button>شهر</button></div>`, css:`.btn-group{ display:flex; }\n.btn-group button{ border:1px solid #ddd; background:#fff; padding:8px 16px; }\n.btn-group button:not(:last-child){ border-left:none; }` },

/* ---------------- Cards ---------------- */
{ id:'card1', cat:'Cards', title:'بطاقة شخصية', desc:'صورة، اسم، ومهنة.',
  html:`<div class="profile">\n  <h3>سارة بلحاج</h3>\n  <p>مطوّرة واجهات أمامية — عنابة</p>\n</div>`, css:`.profile{ background:#fff; border:1px solid #eee; border-radius:16px; padding:24px; text-align:center; }` },
{ id:'card2', cat:'Cards', title:'بطاقة منتج', desc:'اسم، سعر، وزر شراء.',
  html:`<div class="product">\n  <h4>حقيبة جلدية</h4>\n  <p>3200 دج</p>\n  <button>أضف للسلة</button>\n</div>`, css:`.product{ border:1px solid #eee; border-radius:14px; padding:18px; }\n.product button{ width:100%; margin-top:10px; padding:10px; background:#14171C; color:#fff; border:none; border-radius:8px; }` },
{ id:'card3', cat:'Cards', title:'بطاقة إحصائية', desc:'رقم كبير وتسمية صغيرة.',
  html:`<div class="stat"><strong>+2400</strong><span>متعلّم مسجّل</span></div>`, css:`.stat{ text-align:center; background:#F0F6FF; padding:20px; border-radius:14px; }\n.stat strong{ display:block; font-size:1.8rem; color:#3D8BFF; }` },
{ id:'card4', cat:'Cards', title:'بطاقة تنبيه', desc:'رسالة تحذير أو نجاح ملوّنة.',
  html:`<div class="alert">تم حفظ التغييرات بنجاح ✅</div>`, css:`.alert{ background:#EAFBF1; color:#177A46; border:1px solid #B8ECD0; padding:14px 18px; border-radius:10px; }` },

/* ---------------- Forms ---------------- */
{ id:'form1', cat:'Forms', title:'حقل إدخال بتسمية', desc:'label مرتبط بـ input.',
  html:`<label for="name">الاسم الكامل</label>\n<input id="name" type="text" placeholder="أدخل اسمك">`, css:`label{ display:block; margin-bottom:6px; font-size:.85rem; }\ninput{ width:100%; padding:10px; border-radius:8px; border:1px solid #ddd; }` },
{ id:'form2', cat:'Forms', title:'قائمة منسدلة', desc:'select لاختيار من عدة خيارات.',
  html:`<select>\n  <option>الجزائر</option>\n  <option>وهران</option>\n  <option>سطيف</option>\n</select>`, css:`select{ padding:10px; border-radius:8px; border:1px solid #ddd; width:100%; }` },
{ id:'form3', cat:'Forms', title:'مربعات اختيار', desc:'checkbox متعدد.',
  html:`<label><input type="checkbox"> أوافق على الشروط</label>`, css:`label{ display:flex; align-items:center; gap:8px; font-size:.9rem; }` },
{ id:'form4', cat:'Forms', title:'نموذج تسجيل دخول', desc:'بريد وكلمة مرور وزر.',
  html:`<form class="login">\n  <input type="email" placeholder="البريد الإلكتروني">\n  <input type="password" placeholder="كلمة المرور">\n  <button>دخول</button>\n</form>`, css:`.login{ display:flex; flex-direction:column; gap:10px; max-width:280px; }\n.login input{ padding:10px; border-radius:8px; border:1px solid #ddd; }\n.login button{ background:#3D8BFF; color:#fff; border:none; padding:10px; border-radius:8px; }` },

/* ---------------- Navbar ---------------- */
{ id:'nav1', cat:'Navbar', title:'شريط تنقل أساسي', desc:'شعار وروابط.',
  html:`<nav class="n1"><b>موقعي</b><span>الرئيسية · من نحن · تواصل</span></nav>`, css:`.n1{ display:flex; justify-content:space-between; padding:14px 20px; background:#14171C; color:#fff; }` },
{ id:'nav2', cat:'Navbar', title:'شريط تنقل مع زر', desc:'روابط وزر إجراء بارز.',
  html:`<nav class="n2"><b>متجري</b><button>تسجيل الدخول</button></nav>`, css:`.n2{ display:flex; justify-content:space-between; align-items:center; padding:14px 20px; background:#fff; border-bottom:1px solid #eee; }\n.n2 button{ background:#FF6B35; color:#fff; border:none; padding:8px 16px; border-radius:999px; }` },
{ id:'nav3', cat:'Navbar', title:'شريط تنقل شفاف', desc:'خلفية زجاجية فوق محتوى.',
  html:`<nav class="n3">تصفح بحرّية</nav>`, css:`.n3{ background:rgba(255,255,255,.6); backdrop-filter:blur(10px); padding:14px 20px; border-radius:12px; }` },

/* ---------------- Footer ---------------- */
{ id:'foot1', cat:'Footer', title:'تذييل بسيط', desc:'سطر حقوق النشر فقط.',
  html:`<footer class="ft1">© 2026 جميع الحقوق محفوظة</footer>`, css:`.ft1{ text-align:center; padding:20px; background:#14171C; color:#9AA1AD; }` },
{ id:'foot2', cat:'Footer', title:'تذييل بأعمدة', desc:'روابط موزّعة في مجموعات.',
  html:`<footer class="ft2">\n  <div><b>الشركة</b><p>من نحن</p></div>\n  <div><b>الدعم</b><p>تواصل معنا</p></div>\n</footer>`, css:`.ft2{ display:flex; gap:40px; padding:30px 20px; background:#171B22; color:#fff; }` },
{ id:'foot3', cat:'Footer', title:'تذييل بأيقونات تواصل', desc:'روابط شبكات اجتماعية.',
  html:`<footer class="ft3">تابعنا: 📘 📷</footer>`, css:`.ft3{ text-align:center; padding:20px; font-size:1.2rem; }` },

/* ---------------- Hero ---------------- */
{ id:'hero1', cat:'Hero Sections', title:'هيرو بعنوان وزر', desc:'قسم افتتاحي بسيط.',
  html:`<section class="hro1">\n  <h1>ابنِ موقعك اليوم</h1>\n  <button>ابدأ الآن</button>\n</section>`, css:`.hro1{ text-align:center; padding:60px 20px; background:#F0F6FF; }` },
{ id:'hero2', cat:'Hero Sections', title:'هيرو بخلفية متدرجة', desc:'تدرّج لوني كامل الخلفية.',
  html:`<section class="hro2"><h1>تصميم يجذب الأنظار</h1></section>`, css:`.hro2{ background:linear-gradient(135deg,#FF6B35,#3D8BFF); color:#fff; padding:70px 20px; text-align:center; }` },
{ id:'hero3', cat:'Hero Sections', title:'هيرو بعمودين', desc:'نص جهة وصورة/مربع جهة أخرى.',
  html:`<section class="hro3">\n  <div><h1>منتج جديد</h1></div>\n  <div class="box"></div>\n</section>`, css:`.hro3{ display:flex; gap:20px; padding:50px 20px; align-items:center; }\n.hro3 .box{ flex:1; height:150px; background:#3D8BFF; border-radius:16px; }` },

/* ---------------- Pricing ---------------- */
{ id:'price1', cat:'Pricing', title:'بطاقة سعر واحدة', desc:'خطة بسيطة بسعر ومزايا.',
  html:`<div class="plan1">\n  <h3>الخطة الأساسية</h3>\n  <p>1500 دج / شهريًا</p>\n</div>`, css:`.plan1{ border:1px solid #eee; border-radius:14px; padding:24px; text-align:center; }` },
{ id:'price2', cat:'Pricing', title:'بطاقة سعر مميزة', desc:'خطة محاطة بلون بارز.',
  html:`<div class="plan2">\n  <h3>الخطة الاحترافية</h3>\n  <p>3000 دج / شهريًا</p>\n</div>`, css:`.plan2{ border:2px solid #FF6B35; border-radius:14px; padding:24px; text-align:center; }` },
{ id:'price3', cat:'Pricing', title:'صف خطط أسعار', desc:'ثلاث خطط جنبًا إلى جنب.',
  html:`<div class="row-p"><div>بداية</div><div>احترافي</div><div>مؤسسة</div></div>`, css:`.row-p{ display:flex; gap:14px; }\n.row-p div{ flex:1; border:1px solid #eee; padding:20px; text-align:center; border-radius:12px; }` },

/* ---------------- Gallery ---------------- */
{ id:'gal1', cat:'Gallery', title:'معرض صور بشبكة', desc:'صور متساوية الحجم.',
  html:`<div class="g1"><div></div><div></div><div></div></div>`, css:`.g1{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }\n.g1 div{ background:#3D8BFF; aspect-ratio:1; border-radius:10px; }` },
{ id:'gal2', cat:'Gallery', title:'معرض بتأثير تكبير', desc:'تكبير بسيط عند المرور.',
  html:`<div class="g2"><div>صورة</div></div>`, css:`.g2 div{ background:#FF6B35; color:#fff; padding:40px; text-align:center; border-radius:12px; transition:transform .3s; }\n.g2 div:hover{ transform:scale(1.05); }` },
{ id:'gal3', cat:'Gallery', title:'معرض بعناوين فرعية', desc:'صورة مع تسمية أسفلها.',
  html:`<figure class="g3"><div class="ph"></div><figcaption>حديقة التجارب — الجزائر</figcaption></figure>`, css:`.g3 .ph{ background:#14171C; height:120px; border-radius:10px; }\n.g3 figcaption{ text-align:center; font-size:.85rem; margin-top:6px; color:#5B6270; }` },

/* ---------------- Timeline ---------------- */
{ id:'time1', cat:'Timeline', title:'خط زمني بسيط', desc:'أحداث مرتبة عموديًا.',
  html:`<ul class="tl">\n  <li>2024 — بداية المشروع</li>\n  <li>2025 — 1000 متعلّم</li>\n</ul>`, css:`.tl{ border-right:2px solid #3D8BFF; padding-right:16px; }\n.tl li{ margin-bottom:14px; }` },
{ id:'time2', cat:'Timeline', title:'خط زمني بنقاط', desc:'نقطة ملوّنة أمام كل حدث.',
  html:`<div class="tl2"><span class="dot"></span> انطلاق الفكرة</div>`, css:`.tl2{ display:flex; align-items:center; gap:10px; }\n.dot{ width:10px; height:10px; border-radius:50%; background:#FF6B35; }` },

/* ---------------- Accordion ---------------- */
{ id:'acc1', cat:'Accordion', title:'أكورديون بسيط (details)', desc:'بدون أي JavaScript.',
  html:`<details class="acc">\n  <summary>ما هي مدة الدورة؟</summary>\n  <p>20 ساعة موزّعة على دروس قصيرة.</p>\n</details>`, css:`.acc{ border:1px solid #eee; border-radius:10px; padding:14px 16px; }` },
{ id:'acc2', cat:'Accordion', title:'أكورديون بعدة أسئلة', desc:'قائمة أسئلة شائعة.',
  html:`<details class="acc"><summary>هل الدورة مجانية؟</summary><p>نعم، بالكامل.</p></details>\n<details class="acc"><summary>هل أحتاج خبرة سابقة؟</summary><p>لا، نبدأ من الصفر.</p></details>`, css:`.acc{ border:1px solid #eee; border-radius:10px; padding:12px 16px; margin-bottom:8px; }` },

/* ---------------- Tabs ---------------- */
{ id:'tab1', cat:'Tabs', title:'تبويبات بصرية (بدون تفاعل)', desc:'شكل التبويبات الأساسي.',
  html:`<div class="tabs"><span class="active">HTML</span><span>CSS</span><span>JS</span></div>`, css:`.tabs{ display:flex; gap:6px; border-bottom:2px solid #eee; }\n.tabs span{ padding:8px 16px; }\n.tabs .active{ border-bottom:2px solid #3D8BFF; color:#3D8BFF; font-weight:bold; }` },
{ id:'tab2', cat:'Tabs', title:'تبويبات بخلفية', desc:'شريحة مختارة بخلفية داكنة.',
  html:`<div class="tabs2"><span class="on">شهري</span><span>سنوي</span></div>`, css:`.tabs2{ display:inline-flex; background:#F0F6FF; border-radius:999px; padding:4px; }\n.tabs2 span{ padding:6px 16px; border-radius:999px; }\n.tabs2 .on{ background:#3D8BFF; color:#fff; }` },

/* ---------------- Animations ---------------- */
{ id:'anim1', cat:'Animations', title:'نبض بسيط (Pulse)', desc:'تكبير وتصغير متكرر.',
  html:`<div class="pulse">جديد</div>`, css:`.pulse{ display:inline-block; background:#FF6B35; color:#fff; padding:8px 16px; border-radius:999px; animation:pulse 1.4s infinite; }\n@keyframes pulse{ 50%{ transform:scale(1.08); } }` },
{ id:'anim2', cat:'Animations', title:'ظهور تدريجي (Fade In)', desc:'انتقال العنصر من شفاف إلى ظاهر.',
  html:`<div class="fade">مرحبًا بك</div>`, css:`.fade{ animation:fadeIn .8s ease forwards; }\n@keyframes fadeIn{ from{ opacity:0; transform:translateY(10px); } to{ opacity:1; transform:translateY(0); } }` },
{ id:'anim3', cat:'Animations', title:'دوران أيقونة تحميل', desc:'مؤشر تحميل دائري.',
  html:`<div class="spinner"></div>`, css:`.spinner{ width:32px; height:32px; border:4px solid #eee; border-top-color:#3D8BFF; border-radius:50%; animation:spin 1s linear infinite; }\n@keyframes spin{ to{ transform:rotate(360deg); } }` },

/* ---------------- Responsive ---------------- */
{ id:'resp1', cat:'Responsive', title:'إخفاء عنصر على الموبايل', desc:'media query أساسي.',
  html:`<p class="desktop-only">هذا النص يظهر فقط على الشاشات الكبيرة</p>`, css:`@media (max-width:600px){\n  .desktop-only{ display:none; }\n}` },
{ id:'resp2', cat:'Responsive', title:'تغيير عدد الأعمدة حسب الشاشة', desc:'Grid يتحول من 3 إلى عمود واحد.',
  html:`<div class="rg"><div>1</div><div>2</div><div>3</div></div>`, css:`.rg{ display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }\n@media (max-width:700px){ .rg{ grid-template-columns:1fr; } }` },

];
