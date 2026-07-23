/* =========================================================
   بيانات الدروس
   ------------------------------------------------
   LESSONS_META: معلومات مختصرة عن كل الساعات العشرين (تُستخدم في صفحة الدروس).
   LESSONS_CONTENT: المحتوى الكامل (لأربعة دروس نموذجية فقط حاليًا: 1، 7، 10، 15).
   لإضافة درس جديد بالكامل: أضف مفتاحًا جديدًا بنفس بنية أحد الدروس هنا.
   ========================================================= */

const LESSONS_META = [
  { id: 1,  title: 'ما هو HTML؟',            duration: '45 د', group: 'أساسيات HTML' },
  { id: 2,  title: 'هيكلة الصفحة',            duration: '50 د', group: 'أساسيات HTML' },
  { id: 3,  title: 'العناوين والفقرات',        duration: '40 د', group: 'أساسيات HTML' },
  { id: 4,  title: 'الصور والروابط',           duration: '50 د', group: 'أساسيات HTML' },
  { id: 5,  title: 'القوائم والجداول',          duration: '55 د', group: 'أساسيات HTML' },
  { id: 6,  title: 'النماذج (Forms)',          duration: '60 د', group: 'أساسيات HTML' },
  { id: 7,  title: 'مقدمة CSS',               duration: '45 د', group: 'أساسيات CSS' },
  { id: 8,  title: 'الألوان والخطوط',          duration: '50 د', group: 'أساسيات CSS' },
  { id: 9,  title: 'صندوق العناصر Box Model', duration: '55 د', group: 'أساسيات CSS' },
  { id: 10, title: 'Flexbox',                 duration: '65 د', group: 'التخطيط (Layout)' },
  { id: 11, title: 'Grid',                    duration: '65 د', group: 'التخطيط (Layout)' },
  { id: 12, title: 'التصميم المتجاوب',         duration: '60 د', group: 'التخطيط (Layout)' },
  { id: 13, title: 'Transitions',             duration: '45 د', group: 'الحركة والتأثيرات' },
  { id: 14, title: 'Animations',              duration: '50 د', group: 'الحركة والتأثيرات' },
  { id: 15, title: 'مشروع: Landing Page',      duration: '70 د', group: 'مشاريع عملية' },
  { id: 16, title: 'مشروع: Portfolio',         duration: '70 د', group: 'مشاريع عملية' },
  { id: 17, title: 'مشروع: موقع شركة',         duration: '70 د', group: 'مشاريع عملية' },
  { id: 18, title: 'مشروع: واجهة متجر',        duration: '70 د', group: 'مشاريع عملية' },
  { id: 19, title: 'أفضل الممارسات',           duration: '40 د', group: 'الاحتراف' },
  { id: 20, title: 'المشروع النهائي',          duration: '90 د', group: 'الاحتراف' },
];

const LESSONS_CONTENT = {

/* ============================================================ الدرس 1 */
1: {
  objectives: [
    'فهم ما هي لغة HTML ولماذا نستعملها',
    'التمييز بين الوسم (Tag) والعنصر (Element) والسمة (Attribute)',
    'معرفة الهيكل الأساسي الذي يجب أن تبدأ به أي صفحة ويب',
    'كتابة وحفظ أول صفحة HTML وفتحها في المتصفح'
  ],
  explanation: `
    <p><strong>HTML</strong> اختصار لـ <em>HyperText Markup Language</em>، وهي ليست لغة برمجة بالمعنى الدقيق،
    بل <strong>لغة توصيف (ترميز)</strong>: مهمتها الوحيدة هي إخبار المتصفح بما تعنيه كل قطعة من المحتوى:
    هذا عنوان، هذه فقرة، هذه صورة، هذا رابط...</p>
    <p>كل صفحة ويب مبنية من <strong>وسوم (Tags)</strong> مثل <code>&lt;h1&gt;</code> و <code>&lt;p&gt;</code>.
    الوسم غالبًا يأتي في زوج: وسم فتح ووسم غلق يبدأ بشرطة مائلة، والمحتوى بينهما يُسمى <strong>عنصرًا (Element)</strong>.
    وقد يحمل الوسم معلومات إضافية تُسمى <strong>سمات (Attributes)</strong>، مثل <code>lang="ar"</code>.</p>
    <div class="explain-note"><strong>تذكّر:</strong> المتصفح لا يهتم بالمسافات أو الأسطر الفارغة في الكود،
    لكنه يهتم جدًا بترتيب الوسوم وإغلاقها بشكل صحيح.</div>
  `,
  examples: [
    {
      title: 'أول صفحة HTML',
      html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>صفحتي الأولى</title>
</head>
<body>
  <h1>مرحبًا بك يا محمد</h1>
  <p>هذه أول صفحة ويب أكتبها بنفسي من مدينة الجزائر.</p>
</body>
</html>`,
      css: `/* لا يوجد CSS في هذا الدرس بعد،
   سنتعرف عليه بداية من الساعة 7 */`,
      explanation: 'السطر الأول DOCTYPE يخبر المتصفح أن هذه صفحة HTML5. كل شيء آخر يوضع داخل html، وينقسم إلى head (معلومات غير ظاهرة) و body (المحتوى الظاهر فعليًا).'
    },
    {
      title: 'وسوم بسمات (Attributes)',
      html: `<p lang="ar" title="نصيحة">
  تعلّم بخطوات صغيرة كل يوم أفضل من التعلم دفعة واحدة.
</p>`,
      css: `/* السمة title تُظهر تلميحًا عند تمرير الفأرة فوق الفقرة */`,
      explanation: 'السمة (Attribute) تُكتب داخل وسم الفتح فقط، على شكل name="value"، وتضيف معلومة إضافية للعنصر دون أن تظهر كنص عادي.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ صفحة HTML بعنوان "بطاقتي" في التبويب (title)، وأضف عنوان رئيسي باسمك، وفقرة تتكلم فيها عن مدينتك (مثال: وهران، قسنطينة...).',
      solution: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بطاقتي</title>
</head>
<body>
  <h1>أنا أمين</h1>
  <p>أسكن في مدينة وهران، وأتعلم تطوير الويب حاليًا.</p>
</body>
</html>`
    }
  ],
  quiz: [
    { q: 'ماذا يعني الحرف الأول في HTML؟', options: ['HyperText', 'HighText', 'HomeText'], correct: 0 },
    { q: 'أين يوضع محتوى الصفحة الظاهر للزائر؟', options: ['داخل head', 'داخل body', 'داخل title'], correct: 1 },
    { q: 'ماذا نسمي name="value" داخل وسم الفتح؟', options: ['عنصر', 'سمة (Attribute)', 'تعليق'], correct: 1 }
  ],
  summary: 'HTML هي لغة توصيف تبني هيكل الصفحة عبر وسوم. كل صفحة تبدأ بـ DOCTYPE ثم html التي تحوي head (معلومات) و body (محتوى ظاهر). الوسوم قد تحمل سمات تضيف تفاصيل إضافية.'
},

/* ============================================================ الدرس 7 */
7: {
  objectives: [
    'فهم دور CSS في فصل الشكل عن المحتوى',
    'التمييز بين الطرق الثلاث لربط CSS بالصفحة',
    'كتابة أول محدد (Selector) واستعمال الخصائص الأساسية',
    'فهم ترتيب الأولوية البسيط بين المحددات'
  ],
  explanation: `
    <p><strong>CSS</strong> اختصار لـ <em>Cascading Style Sheets</em>، وهي اللغة المسؤولة عن كل ما يخص
    <strong>الشكل</strong>: الألوان، الخطوط، المسافات، الترتيب... بينما HTML يبني الهيكل، CSS يُجمّله.</p>
    <p>هناك ثلاث طرق لربط CSS بصفحة HTML:</p>
    <ul style="padding-inline-start:22px; list-style:disc;">
      <li><strong>خارجي (External):</strong> ملف <code>.css</code> منفصل، وهو الأفضل والأكثر استعمالًا احترافيًا.</li>
      <li><strong>داخلي (Internal):</strong> داخل وسم <code>&lt;style&gt;</code> في head.</li>
      <li><strong>مباشر (Inline):</strong> داخل سمة <code>style</code> على العنصر نفسه، ويُفضَّل تجنبه.</li>
    </ul>
    <div class="explain-note"><strong>القاعدة الذهبية:</strong> محدد { خاصية: قيمة; } — كل قاعدة CSS تتكوّن من محدد (Selector) يختار العنصر، وخصائص بين قوسين معقوفين.</div>
  `,
  examples: [
    {
      title: 'الربط الداخلي (Internal)',
      html: `<h1 class="title">احترف CSS</h1>
<p id="intro">فصل الشكل عن المحتوى هو سر المواقع الاحترافية.</p>`,
      css: `.title{
  color: #FF6B35;
  font-size: 32px;
}
#intro{
  color: #3D8BFF;
  line-height: 1.8;
}`,
      explanation: 'المحدد .title يستهدف كل عنصر يحمل class="title"، أما #intro فيستهدف العنصر الوحيد الذي id يساويه بالضبط (المعرّف يجب أن يكون فريدًا في الصفحة).'
    },
    {
      title: 'محددات العناصر والأصناف',
      html: `<p>فقرة عادية بدون صنف.</p>
<p class="highlight">فقرة عليها صنف highlight.</p>`,
      css: `p{
  font-family: sans-serif;
}
.highlight{
  background: #FFF3E9;
  padding: 10px;
  border-radius: 8px;
}`,
      explanation: 'محدد العنصر p ينطبق على كل الفقرات، بينما .highlight يضيف تنسيقًا إضافيًا فقط على الفقرة التي تحمله — وهذا مثال على كيف تتراكم القواعد (Cascading).'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ فقرة نصها "أول تصميم لي بـ CSS"، وأعطها class باسم "box"، ثم لوّنها بلون خلفية فاتح ولون كتابة أزرق CSS Blue (#3D8BFF)، مع حواف مستديرة.',
      solution: `<p class="box">أول تصميم لي بـ CSS</p>

<style>
.box{
  background: #F0F6FF;
  color: #3D8BFF;
  padding: 14px;
  border-radius: 12px;
}
</style>`
    }
  ],
  quiz: [
    { q: 'ما اختصار CSS؟', options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Syntax'], correct: 0 },
    { q: 'أي طريقة ربط تُعتبر الأفضل احترافيًا؟', options: ['Inline', 'External', 'لا فرق'], correct: 1 },
    { q: 'المحدد #id يستهدف:', options: ['كل عناصر الصفحة', 'عنصرًا واحدًا فريدًا', 'كل عنصر من نفس الوسم'], correct: 1 }
  ],
  summary: 'CSS يفصل الشكل عن المحتوى عبر قواعد بصيغة "محدد { خاصية: قيمة }". الربط الخارجي هو الأفضل للمشاريع الحقيقية، والمحددات الأساسية هي العنصر، الصنف (.class) والمعرّف (#id).'
},

/* ============================================================ الدرس 10 */
10: {
  objectives: [
    'فهم فكرة Flexbox كنظام لترتيب العناصر في صف أو عمود',
    'استعمال display:flex وخصائص المحور الرئيسي والمحور العرضي',
    'بناء شريط تنقل (Navbar) وصف بطاقات باستعمال Flexbox',
    'التحكم في المحاذاة والالتفاف (wrap) على الشاشات الصغيرة'
  ],
  explanation: `
    <p><strong>Flexbox</strong> هو نظام تخطيط أحادي الاتجاه: يرتّب العناصر إما في صف واحد أو عمود واحد،
    ويجعل محاذاتها وتوزيع المساحة بينها أمرًا بسيطًا جدًا مقارنة بالطرق القديمة.</p>
    <p>يكفي أن تضع <code>display:flex</code> على العنصر الأب، ليصبح كل أبنائه المباشرين عناصر مرنة. بعدها تتحكم بخاصيتين أساسيتين:</p>
    <ul style="padding-inline-start:22px; list-style:disc;">
      <li><code>justify-content</code>: التوزيع على طول <strong>المحور الرئيسي</strong> (أفقيًا افتراضيًا).</li>
      <li><code>align-items</code>: المحاذاة على <strong>المحور العرضي</strong> (عموديًا افتراضيًا).</li>
    </ul>
    <div class="explain-note"><strong>flex-wrap: wrap</strong> يسمح للعناصر بالانتقال لسطر جديد بدل أن تنضغط فوق بعضها في الشاشات الصغيرة — أساسي للتصميم المتجاوب.</div>
  `,
  examples: [
    {
      title: 'شريط تنقل بسيط (Navbar)',
      html: `<nav class="nav">
  <span class="logo">متجري</span>
  <ul class="links">
    <li>الرئيسية</li>
    <li>المنتجات</li>
    <li>اتصل بنا</li>
  </ul>
</nav>`,
      css: `.nav{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #14171C;
  color: #fff;
}
.links{
  display: flex;
  gap: 20px;
  list-style: none;
}`,
      explanation: 'justify-content:space-between يدفع الشعار إلى جهة والروابط إلى الجهة الأخرى، وgap يضيف مسافة بين عناصر الـ ul دون حاجة إلى margin يدوي على كل عنصر.'
    },
    {
      title: 'صف بطاقات يلتف تلقائيًا',
      html: `<div class="cards">
  <div class="card-item">قسنطينة</div>
  <div class="card-item">سطيف</div>
  <div class="card-item">عنابة</div>
  <div class="card-item">بجاية</div>
</div>`,
      css: `.cards{
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.card-item{
  flex: 1 1 140px;
  background: #F0F6FF;
  color: #3D8BFF;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  font-weight: bold;
}`,
      explanation: 'flex: 1 1 140px تعني: اسمح للعنصر بالنمو والانكماش، لكن اجعل حجمه الأساسي 140px. عند ضيق الشاشة، flex-wrap:wrap ينقل البطاقات الزائدة لسطر جديد بدل ضغطها.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ صفًا من 3 بطاقات أسعار (بداية، احترافي، مؤسسة) باستعمال Flexbox، بحيث تتوزع بالتساوي وتترك مسافة بينها.',
      solution: `<div class="pricing">
  <div class="plan">بداية</div>
  <div class="plan">احترافي</div>
  <div class="plan">مؤسسة</div>
</div>

<style>
.pricing{
  display: flex;
  gap: 16px;
}
.plan{
  flex: 1;
  background: #fff;
  border: 1px solid #eee;
  padding: 24px;
  text-align: center;
  border-radius: 12px;
}
</style>`
    }
  ],
  quiz: [
    { q: 'أي خاصية تُفعّل نظام Flexbox على عنصر؟', options: ['flex: true', 'display: flex', 'position: flex'], correct: 1 },
    { q: 'أي خاصية توزّع العناصر على المحور الرئيسي؟', options: ['align-items', 'justify-content', 'flex-wrap'], correct: 1 },
    { q: 'ما فائدة flex-wrap: wrap؟', options: ['يخفي العناصر الزائدة', 'ينقل العناصر الزائدة لسطر جديد', 'يكبّر حجم الخط'], correct: 1 }
  ],
  summary: 'Flexbox يرتّب العناصر في اتجاه واحد بسهولة عبر display:flex، مع justify-content للمحور الرئيسي وalign-items للمحور العرضي، وflex-wrap لجعل التصميم متجاوبًا.'
},

/* ============================================================ الدرس 15 (مشروع) */
15: {
  objectives: [
    'تجميع كل ما تعلمته (HTML، CSS، Flexbox) في مشروع واحد متكامل',
    'بناء صفحة هبوط (Landing Page) احترافية من الصفر',
    'تنظيم صفحة إلى أقسام: Hero، مميزات، وتذييل',
    'تجربة تعديل الألوان والنصوص لتخصيص المشروع'
  ],
  explanation: `
    <p>هذا الدرس مشروع تطبيقي: سنبني معًا <strong>صفحة هبوط</strong> لمقهى وهمي باسم "قهوة الجزائر"،
    باستعمال فقط ما تعلمناه سابقًا: الهيكلة، Flexbox، الألوان والخطوط.</p>
    <p>صفحة الهبوط الجيدة تحتوي عادة على: قسم Hero يجذب الزائر خلال 3 ثوانٍ، قسم يشرح المميزات،
    وتذييل يحتوي معلومات التواصل. سنبني الأقسام الثلاثة بالترتيب.</p>
    <div class="explain-note"><strong>نصيحة:</strong> ابدأ دائمًا بالهيكل (HTML) كاملاً بدون أي تنسيق،
    ثم أضف CSS قسمًا بعد قسم — هذا أسهل بكثير من محاولة تصميم كل شيء دفعة واحدة.</div>
  `,
  examples: [
    {
      title: 'المشروع الكامل: قهوة الجزائر',
      html: `<header class="lp-header">
  <span class="lp-logo">☕ قهوة الجزائر</span>
  <nav class="lp-nav">
    <a href="#features">مميزاتنا</a>
    <a href="#contact">تواصل معنا</a>
  </nav>
</header>

<section class="lp-hero">
  <h1>قهوة طازجة، نكهة جزائرية أصيلة</h1>
  <p>نقدم أفضل حبوب القهوة من وهران إلى قسنطينة، بسعر يبدأ من 250 دج فقط.</p>
  <a href="#" class="lp-btn">اطلب الآن</a>
</section>

<section id="features" class="lp-features">
  <div class="lp-feature">
    <h3>حبوب مختارة</h3>
    <p>نستورد أجود الحبوب ونحمّصها يوميًا.</p>
  </div>
  <div class="lp-feature">
    <h3>توصيل سريع</h3>
    <p>يصلك الطلب خلال 24 ساعة في أغلب الولايات.</p>
  </div>
  <div class="lp-feature">
    <h3>أسعار بالدينار</h3>
    <p>بدون رسوم خفية، السعر المعروض هو ما تدفعه.</p>
  </div>
</section>

<footer id="contact" class="lp-footer">
  <p>تواصل معنا: ليلى، الجزائر العاصمة — 0555 00 00 00</p>
</footer>`,
      css: `body{ margin:0; font-family: sans-serif; }

.lp-header{
  display:flex; justify-content:space-between; align-items:center;
  padding:16px 30px; background:#14171C; color:#fff;
}
.lp-nav{ display:flex; gap:18px; }
.lp-nav a{ color:#fff; text-decoration:none; }

.lp-hero{
  text-align:center; padding:70px 20px; background:linear-gradient(135deg,#FF6B35,#3D8BFF); color:#fff;
}
.lp-hero h1{ font-size:2.2rem; margin-bottom:14px; }
.lp-btn{
  display:inline-block; margin-top:20px; background:#fff; color:#14171C;
  padding:12px 26px; border-radius:999px; text-decoration:none; font-weight:bold;
}

.lp-features{
  display:flex; flex-wrap:wrap; gap:20px; padding:50px 30px; justify-content:center;
}
.lp-feature{
  flex:1 1 220px; background:#F7F5F1; padding:24px; border-radius:14px; text-align:center;
}

.lp-footer{ text-align:center; padding:24px; background:#14171C; color:#ccc; }`,
      explanation: 'لاحظ كيف استُعمل Flexbox في lp-header (توزيع بين اللوجو والقائمة) وفي lp-features (صف بطاقات يلتف تلقائيًا)، بينما lp-hero يستعمل فقط text-align وpadding لأنه عمود واحد بسيط.'
    }
  ],
  exercises: [
    {
      prompt: 'غيّر ألوان التدرج في قسم lp-hero إلى لونين من اختيارك، وأضف قسمًا رابعًا "آراء الزبائن" يحتوي بطاقتين باستعمال Flexbox.',
      solution: `<section class="lp-reviews">
  <div class="lp-review">"أفضل قهوة جربتها" — يوسف، سطيف</div>
  <div class="lp-review">"التوصيل سريع جدًا" — سارة، عنابة</div>
</section>

<style>
.lp-reviews{ display:flex; gap:20px; padding:40px 30px; flex-wrap:wrap; justify-content:center; }
.lp-review{ flex:1 1 240px; background:#fff; border:1px solid #eee; border-radius:12px; padding:20px; }
</style>`
    }
  ],
  quiz: [
    { q: 'ما هي الأقسام الثلاثة الأساسية في أي صفحة هبوط؟', options: ['Hero، مميزات، تذييل', 'جدول، نموذج، صورة', 'قائمة، رابط، عنوان'], correct: 0 },
    { q: 'لماذا نبني الهيكل HTML أولاً بدون تنسيق؟', options: ['لأن CSS غير ضروري', 'لتسهيل التركيز على قسم واحد في كل مرة', 'لأن المتصفح يطلب ذلك'], correct: 1 }
  ],
  summary: 'صفحة الهبوط الناجحة تُبنى قسمًا بقسم: Hero جذاب، مميزات واضحة بواسطة Flexbox، وتذييل بمعلومات التواصل. هذا المشروع يجمع كل مهارات الساعات 1 إلى 14 في نتيجة واحدة ملموسة.'
},

/* ============================================================ الدرس 2 */
2: {
  objectives: [
    'فهم الهيكل الإلزامي لأي صفحة HTML (DOCTYPE، html، head، body)',
    'معرفة دور أهم وسوم head: meta charset وtitle',
    'التمييز بين المعلومات الوصفية وغير الظاهرة، والمحتوى الظاهر',
    'كتابة صفحة مهيكلة بشكل صحيح وقابلة للقراءة من طرف المتصفح ومحركات البحث'
  ],
  explanation: `
    <p>كل صفحة HTML صحيحة تتبع نفس الهيكل الثابت: <code>&lt;!DOCTYPE html&gt;</code> في الأعلى، ثم وسم
    <code>&lt;html&gt;</code> الذي يحوي قسمين فقط: <code>&lt;head&gt;</code> و<code>&lt;body&gt;</code>.</p>
    <p><strong>head</strong> لا يظهر للزائر مباشرة، لكنه يحمل معلومات أساسية: ترميز الأحرف
    <code>&lt;meta charset="UTF-8"&gt;</code> (ضروري لعرض العربية بشكل صحيح)، وعنوان التبويب
    <code>&lt;title&gt;</code>، وروابط ملفات CSS الخارجية.</p>
    <p><strong>body</strong> هو كل ما يراه الزائر: العناوين، الفقرات، الصور، الأزرار...</p>
    <div class="explain-note"><strong>لماذا نهتم بالهيكل؟</strong> صفحة بدون meta charset قد تُظهر الحروف
    العربية كرموز غريبة، وصفحة بدون title تبدو غير احترافية في نتائج البحث.</div>
  `,
  examples: [
    {
      title: 'الهيكل الكامل والمُعلّق عليه',
      html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>موقع أمين الشخصي</title>
</head>
<body>
  <!-- هذا تعليق: لا يظهر في الصفحة، ويُستعمل لتوضيح الكود فقط -->
  <h1>مرحبًا</h1>
</body>
</html>`,
      css: `/* لاحظ: dir="rtl" على html يجعل اتجاه القراءة من اليمين لليسار تلقائيًا */`,
      explanation: 'السمة lang="ar" تخبر المتصفح ومحركات البحث أن لغة الصفحة عربية، بينما dir="rtl" يضبط اتجاه النص. meta viewport ضروري لجعل الصفحة متجاوبة على الهواتف لاحقًا.'
    },
    {
      title: 'خطأ شائع: نسيان meta charset',
      html: `<!DOCTYPE html>
<html lang="ar">
<head>
  <title>بدون ترميز</title>
</head>
<body>
  <p>مرحبًا بكم في قسنطينة</p>
</body>
</html>`,
      css: `/* بدون meta charset، بعض المتصفحات قد تعرض النص العربي بشكل غير صحيح */`,
      explanation: 'هذا المثال يعمل غالبًا في المتصفحات الحديثة، لكن الاعتماد على meta charset="UTF-8" دائمًا هو الممارسة الآمنة والاحترافية، خصوصًا عند رفع الموقع على استضافات مختلفة.'
    }
  ],
  exercises: [
    {
      prompt: 'اكتب هيكل صفحة HTML فارغة كاملة وصحيحة (بدون أي محتوى في body سوى عنوان بسيط)، بعنوان تبويب "موقع يوسف".',
      solution: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>موقع يوسف</title>
</head>
<body>
  <h1>موقع يوسف</h1>
</body>
</html>`
    }
  ],
  quiz: [
    { q: 'ما هو أول سطر في أي صفحة HTML؟', options: ['<html>', '<!DOCTYPE html>', '<head>'], correct: 1 },
    { q: 'أين تُكتب meta charset؟', options: ['داخل body', 'داخل head', 'خارج html'], correct: 1 },
    { q: 'ما فائدة التعليقات <!-- -->؟', options: ['تظهر للزائر بلون رمادي', 'لا تظهر للزائر، توضيحية للمطوّر فقط', 'تغيّر لون الصفحة'], correct: 1 }
  ],
  summary: 'كل صفحة HTML تبدأ بـ DOCTYPE ثم html التي تحوي head (معلومات غير ظاهرة كـ charset وtitle) وbody (المحتوى الظاهر). الالتزام بهذا الهيكل من أول درس يجنّبك مشاكل كثيرة لاحقًا.'
},

/* ============================================================ الدرس 3 */
3: {
  objectives: [
    'استعمال العناوين من h1 إلى h6 بالترتيب الصحيح',
    'كتابة فقرات نصية بوسم p',
    'التمييز البصري والدلالي بين strong وem',
    'معرفة متى نستعمل br وhr'
  ],
  explanation: `
    <p>وسوم العناوين <code>&lt;h1&gt;</code> إلى <code>&lt;h6&gt;</code> ليست فقط لتكبير الخط، بل تبني
    <strong>هيكلًا منطقيًا</strong> للصفحة: h1 للعنوان الرئيسي (يُستحسن استعماله مرة واحدة فقط في الصفحة)،
    ثم h2 للأقسام الرئيسية، وh3 للأقسام الفرعية، وهكذا.</p>
    <p>النص العادي يوضع داخل <code>&lt;p&gt;</code> (فقرة). لإبراز كلمة داخل النص لأهميتها نستعمل
    <code>&lt;strong&gt;</code> (عريض دلاليًا)، ولإبرازها كتأكيد أو نبرة نستعمل <code>&lt;em&gt;</code> (مائل دلاليًا).</p>
    <div class="explain-note"><strong>تذكّر:</strong> <code>&lt;br&gt;</code> ينقل لسطر جديد داخل نفس الفقرة،
    بينما <code>&lt;hr&gt;</code> يرسم خطًا أفقيًا يفصل بين محتويين مختلفين تمامًا.</div>
  `,
  examples: [
    {
      title: 'تسلسل عناوين منطقي',
      html: `<h1>مدونة السفر</h1>
<h2>رحلتي إلى تيزي وزو</h2>
<p>زرت مؤخرًا مدينة <strong>تيزي وزو</strong> وكانت تجربة <em>رائعة حقًا</em>.</p>
<h2>رحلتي إلى الجلفة</h2>
<p>الجلفة مدينة هادئة في وسط البلاد.</p>`,
      css: `h1{ color:#14171C; }\nh2{ color:#3D8BFF; }\nstrong{ color:#FF6B35; }`,
      explanation: 'لاحظ أن h1 استُعمل مرة واحدة فقط للعنوان العام، بينما h2 تكرر لكل قسم فرعي جديد بنفس المستوى — هذا هو التسلسل المنطقي الصحيح.'
    },
    {
      title: 'br وhr',
      html: `<p>
  السطر الأول من العنوان.<br>
  السطر الثاني في نفس الفقرة.
</p>
<hr>
<p>فقرة جديدة تمامًا بعد الخط الفاصل.</p>`,
      css: `hr{ border:none; border-top:1px solid #ddd; margin:16px 0; }`,
      explanation: 'br يُستعمل بحذر (فقط عند الحاجة لقطع سطر داخل نفس الفكرة، كعنوان شعري مثلاً)، أما hr فيدل على فاصل موضوعي حقيقي بين محتويين.'
    }
  ],
  exercises: [
    {
      prompt: 'اكتب مقالاً قصيرًا بعنوان رئيسي واحد (h1)، وعنوانين فرعيين (h2) كل واحد بفقرة تحته، تتحدث فيهما عن مدينتين جزائريتين مختلفتين.',
      solution: `<h1>مدن أحب زيارتها</h1>
<h2>باتنة</h2>
<p>باتنة قريبة من جبال الأوراس الجميلة.</p>
<h2>بجاية</h2>
<p>بجاية تجمع بين البحر والجبل في مكان واحد.</p>`
    }
  ],
  quiz: [
    { q: 'كم مرة يُستحسن استعمال h1 في الصفحة الواحدة؟', options: ['مرة واحدة', 'مرتين', 'بلا حدود'], correct: 0 },
    { q: 'أي وسم يُستعمل لتمييز كلمة بأهمية دلالية (وليس فقط شكليًا)؟', options: ['<b>', '<strong>', '<u>'], correct: 1 },
    { q: 'ما الفرق بين br وhr؟', options: ['لا فرق', 'br لقطع سطر، hr لخط فاصل بين محتويين', 'hr لقطع سطر، br لخط فاصل'], correct: 1 }
  ],
  summary: 'العناوين h1-h6 تبني هيكلًا منطقيًا للصفحة وليست مجرد أحجام خط، والفقرات p تحمل النص العادي. strong وem يضيفان معنى دلاليًا للتأكيد، بينما br وhr يخدمان حالتين مختلفتين تمامًا لفصل المحتوى.'
},

/* ============================================================ الدرس 4 */
4: {
  objectives: [
    'إدراج صور بوسم img وفهم أهمية alt',
    'إنشاء روابط داخلية وخارجية بوسم a',
    'فهم الفرق بين المسارات النسبية والمطلقة',
    'فتح رابط في تبويب جديد بأمان'
  ],
  explanation: `
    <p>وسم <code>&lt;img&gt;</code> لا يحتاج وسم إغلاق، ويحتاج سمتين أساسيتين: <code>src</code> (مصدر الصورة)
    و<code>alt</code> (نص بديل يظهر إن فشل تحميل الصورة، ويُقرأ من طرف قارئات الشاشة لذوي الإعاقة البصرية،
    ومهم جدًا لمحركات البحث).</p>
    <p>وسم <code>&lt;a&gt;</code> ينشئ رابطًا عبر سمة <code>href</code>. المسار قد يكون
    <strong>مطلقًا</strong> (رابط كامل يبدأ بـ https://) أو <strong>نسبيًا</strong> (مسار ملف بالنسبة لمكان
    الصفحة الحالية، مثل <code>images/photo.jpg</code>).</p>
    <div class="explain-note"><strong>أمان:</strong> عند فتح رابط خارجي في تبويب جديد بـ
    <code>target="_blank"</code>، أضف دائمًا <code>rel="noopener noreferrer"</code> لأسباب أمنية وأداء.</div>
  `,
  examples: [
    {
      title: 'صورة بنص بديل صحيح',
      html: `<img src="https://picsum.photos/300/180" alt="منظر طبيعي لجبال الأوراس">
<p>صورة توضيحية لجبال الأوراس بالقرب من باتنة.</p>`,
      css: `img{ border-radius:12px; }`,
      explanation: 'النص البديل هنا وصفي ومفيد فعلاً، وليس فارغًا أو عامًا مثل "صورة1" — هذه هي الممارسة الصحيحة لسمة alt.'
    },
    {
      title: 'روابط داخلية وخارجية',
      html: `<a href="#contact">اذهب لقسم التواصل بالأسفل</a>
<br>
<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  زيارة توثيق MDN (تبويب جديد)
</a>`,
      css: `a{ color:#3D8BFF; font-weight:bold; }`,
      explanation: 'الرابط الأول يشير إلى عنصر بنفس الصفحة عبر # يليه id العنصر الهدف. الرابط الثاني خارجي، ولهذا استعملنا target="_blank" مع rel="noopener noreferrer" للأمان.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ صورة بديلة لمنتج (استعمل رابط صورة placeholder) بنص alt وصفي، ثم رابطًا يفتح موقع فيسبوك في تبويب جديد بأمان.',
      solution: `<img src="https://picsum.photos/200" alt="حقيبة جلدية بنية اللون">
<a href="https://facebook.com" target="_blank" rel="noopener noreferrer">تابعنا على فيسبوك</a>`
    }
  ],
  quiz: [
    { q: 'ماذا تفعل سمة alt في وسم img؟', options: ['تغيّر حجم الصورة', 'نص بديل عند فشل التحميل ولقارئات الشاشة', 'تضيف إطارًا للصورة'], correct: 1 },
    { q: 'ما الفرق بين المسار المطلق والنسبي؟', options: ['لا فرق', 'المطلق رابط كامل، النسبي بالنسبة لمكان الصفحة', 'النسبي أسرع دائمًا'], correct: 1 },
    { q: 'لماذا نضيف rel="noopener noreferrer" مع target="_blank"؟', options: ['لتحسين الألوان', 'لأسباب أمنية وأداء', 'لتكبير الرابط'], correct: 1 }
  ],
  summary: 'الصور تُدرج بـ img مع alt وصفي دائمًا، والروابط تُنشأ بـ a وhref يقبل مسارات مطلقة أو نسبية. الروابط الخارجية في تبويب جديد يجب أن تحمل rel="noopener noreferrer" أمانًا.'
},

/* ============================================================ الدرس 5 */
5: {
  objectives: [
    'التمييز بين القوائم غير المرتبة ul والمرتبة ol',
    'التعشيش (nesting) بين القوائم لبناء قوائم فرعية',
    'بناء جدول بيانات صحيح بوسوم table/tr/td/th',
    'فهم متى نستعمل جدولاً ومتى لا نستعمله'
  ],
  explanation: `
    <p><code>&lt;ul&gt;</code> (قائمة غير مرتبة) تُستعمل عندما لا يهم ترتيب العناصر، بينما
    <code>&lt;ol&gt;</code> (قائمة مرتبة) تُستعمل عندما يهم الترتيب الرقمي (خطوات، تصنيف...). كل عنصر
    داخل القائمتين يوضع في <code>&lt;li&gt;</code>.</p>
    <p>الجداول <code>&lt;table&gt;</code> مخصصة لعرض <strong>بيانات جدولية حقيقية</strong> (أسعار، مواعيد، إحصائيات)
    وليس لتخطيط الصفحة (كان هذا شائعًا قديمًا لكنه اليوم يُعتبر ممارسة سيئة، فـFlexbox وGrid هما الأنسب للتخطيط).
    كل صف <code>&lt;tr&gt;</code> يحوي خلايا <code>&lt;td&gt;</code>، بينما رأس الجدول يستعمل <code>&lt;th&gt;</code>.</p>
    <div class="explain-note"><strong>قاعدة بسيطة:</strong> إذا كان المحتوى بيانات فعلية في صفوف وأعمدة، استعمل جدولاً. إذا كان مجرد تخطيط بصري، استعمل Flexbox أو Grid.</div>
  `,
  examples: [
    {
      title: 'قائمة متداخلة (Nested List)',
      html: `<ul>
  <li>الجزائر
    <ul>
      <li>العاصمة</li>
      <li>البليدة</li>
    </ul>
  </li>
  <li>وهران</li>
</ul>`,
      css: `ul{ padding-inline-start:20px; }\nli{ margin-bottom:4px; }`,
      explanation: 'وضعنا قائمة ul كاملة داخل li لتمثيل تفريعات (ولايات تابعة لمدينة الجزائر مثلاً) — يمكن تكرار هذا التعشيش لأي عمق.'
    },
    {
      title: 'جدول قائمة أسعار',
      html: `<table>
  <tr>
    <th>المنتج</th>
    <th>السعر</th>
    <th>المتوفر</th>
  </tr>
  <tr>
    <td>قهوة عربية</td>
    <td>300 دج</td>
    <td>نعم</td>
  </tr>
  <tr>
    <td>شاي بالنعناع</td>
    <td>250 دج</td>
    <td>لا</td>
  </tr>
</table>`,
      css: `table{ border-collapse:collapse; width:100%; }
th,td{ border:1px solid #ddd; padding:10px; text-align:right; }
th{ background:#F0F6FF; }`,
      explanation: 'th يُستعمل فقط لصف/عمود الرأس (يظهر عريضًا افتراضيًا)، وborder-collapse:collapse يمنع الحدود المزدوجة بين الخلايا المتجاورة.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ جدولاً بثلاثة أعمدة (الاسم، المدينة، المهنة) وثلاثة صفوف بيانات لأشخاص جزائريين من اختيارك.',
      solution: `<table>
  <tr><th>الاسم</th><th>المدينة</th><th>المهنة</th></tr>
  <tr><td>أحمد</td><td>سطيف</td><td>مهندس</td></tr>
  <tr><td>ليلى</td><td>عنابة</td><td>معلّمة</td></tr>
  <tr><td>يوسف</td><td>ورقلة</td><td>مطوّر ويب</td></tr>
</table>`
    }
  ],
  quiz: [
    { q: 'متى نستعمل ol بدل ul؟', options: ['عندما يهم الترتيب الرقمي', 'دائمًا أفضل من ul', 'عند وجود صور فقط'], correct: 0 },
    { q: 'أي وسم يُستعمل لخلية رأس الجدول؟', options: ['<td>', '<th>', '<head>'], correct: 1 },
    { q: 'هل يصح استعمال الجداول لتخطيط الصفحة بصريًا اليوم؟', options: ['نعم، الأفضل دائمًا', 'لا، الأفضل Flexbox أو Grid', 'فقط على الموبايل'], correct: 1 }
  ],
  summary: 'ul للقوائم غير المرتبة وol للمرتبة، ويمكن تعشيشهما. الجداول (table/tr/td/th) مخصصة للبيانات الجدولية الحقيقية فقط، وليس لتخطيط الصفحة الذي أصبحت له أدوات أفضل مثل Flexbox وGrid.'
},

/* ============================================================ الدرس 6 */
6: {
  objectives: [
    'فهم دور وسم form وسمتيه الأساسيتين action وmethod',
    'استعمال أنواع مختلفة من input (text، email، password، checkbox...)',
    'ربط label بحقل الإدخال بشكل صحيح لتحسين الوصولية',
    'استعمال textarea وselect وbutton'
  ],
  explanation: `
    <p>النماذج <code>&lt;form&gt;</code> هي وسيلة المستخدم للتفاعل وإرسال بيانات (تسجيل، تواصل، بحث...).
    تحمل سمتي <code>action</code> (أين تُرسل البيانات) و<code>method</code> (بـ GET أو POST غالبًا).</p>
    <p>عنصر <code>&lt;input&gt;</code> يتغيّر سلوكه حسب سمة <code>type</code>: <code>text</code>، <code>email</code>
    (يتحقق من صيغة البريد تلقائيًا)، <code>password</code> (يخفي المحتوى)، <code>checkbox</code>، وغيرها.</p>
    <div class="explain-note"><strong>وصولية مهمة:</strong> اربط كل <code>&lt;label&gt;</code> بحقله عبر
    سمة <code>for</code> التي تساوي <code>id</code> الحقل — هذا يجعل الضغط على النص يُفعّل الحقل تلقائيًا،
    ويساعد قارئات الشاشة كثيرًا.</div>
  `,
  examples: [
    {
      title: 'نموذج تواصل كامل',
      html: `<form>
  <label for="fullname">الاسم الكامل</label>
  <input id="fullname" type="text" placeholder="مثال: سارة بلحاج">

  <label for="email">البريد الإلكتروني</label>
  <input id="email" type="email" placeholder="example@mail.com">

  <label for="msg">رسالتك</label>
  <textarea id="msg" rows="4" placeholder="اكتب رسالتك هنا..."></textarea>

  <button type="submit">إرسال</button>
</form>`,
      css: `form{ display:flex; flex-direction:column; gap:6px; max-width:320px; }
input, textarea{ padding:10px; border-radius:8px; border:1px solid #ddd; }
button{ margin-top:8px; background:#3D8BFF; color:#fff; border:none; padding:10px; border-radius:8px; }`,
      explanation: 'كل label مرتبط بحقله عبر for/id مطابقين. type="email" يجعل المتصفح يتحقق تلقائيًا من صيغة البريد قبل الإرسال، بدون أي كود إضافي.'
    },
    {
      title: 'قائمة منسدلة ومربعات اختيار',
      html: `<label for="city">مدينتك</label>
<select id="city">
  <option>الجزائر</option>
  <option>وهران</option>
  <option>قسنطينة</option>
</select>

<label>
  <input type="checkbox"> أرغب في تلقي نشرة بريدية
</label>`,
      css: `select{ padding:8px; border-radius:8px; }
label{ display:block; margin-top:10px; }`,
      explanation: 'select مع option يوفر قائمة اختيار واحدة، بينما checkbox يمكن أن يُستعمل بشكل منفرد أو متعدد لجمع موافقات أو خيارات متعددة.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ نموذج تسجيل بسيط بحقلين (بريد إلكتروني وكلمة مرور) مع label صحيح لكل منهما، وزر "إنشاء حساب".',
      solution: `<form>
  <label for="regEmail">البريد الإلكتروني</label>
  <input id="regEmail" type="email">

  <label for="regPass">كلمة المرور</label>
  <input id="regPass" type="password">

  <button type="submit">إنشاء حساب</button>
</form>`
    }
  ],
  quiz: [
    { q: 'كيف نربط label بحقل input؟', options: ['بالتشابه في الاسم فقط', 'عبر for على label يساوي id على input', 'لا حاجة للربط'], correct: 1 },
    { q: 'ماذا يفعل type="email" تلقائيًا؟', options: ['يشفّر البريد', 'يتحقق من صيغة البريد قبل الإرسال', 'يخفي النص'], correct: 1 },
    { q: 'أي وسم نستعمل لنص طويل متعدد الأسطر؟', options: ['<input>', '<textarea>', '<select>'], correct: 1 }
  ],
  summary: 'النماذج تُبنى بـ form وتحوي حقولاً متنوعة (input بأنواعه، textarea، select). ربط label بكل حقل عبر for/id ضروري للوصولية وتجربة استخدام أفضل.'
},

/* ============================================================ الدرس 8 */
8: {
  objectives: [
    'استعمال صيغ الألوان الأساسية: الاسم، hex، rgb',
    'التحكم في الخطوط: font-family، font-size، font-weight',
    'استيراد خط خارجي من Google Fonts',
    'بناء تناسق لوني بسيط بين عدة عناصر'
  ],
  explanation: `
    <p>يمكن كتابة اللون في CSS بعدة صيغ: اسم جاهز مثل <code>red</code>، أو صيغة سداسية عشرية
    <code>#FF6B35</code>، أو <code>rgb(255,107,53)</code>. الصيغة الست عشرية (hex) هي الأكثر استعمالاً احترافيًا
    لأنها دقيقة وقابلة للمشاركة بسهولة بين المصممين والمطوّرين.</p>
    <p>الخط يُتحكم فيه عبر <code>font-family</code> (نوع الخط)، <code>font-size</code> (الحجم)، و
    <code>font-weight</code> (السماكة: 400 عادي، 700 عريض مثلاً). لاستعمال خط غير مثبت على جهاز الزائر،
    نستورده من مصدر مثل Google Fonts عبر وسم <code>&lt;link&gt;</code> في head.</p>
    <div class="explain-note"><strong>نصيحة تصميم:</strong> لا تستعمل أكثر من خطين مختلفين في نفس الموقع (واحد للعناوين وواحد للنص)، وحافظ على 2-3 ألوان أساسية فقط لهوية متناسقة.</div>
  `,
  examples: [
    {
      title: 'صيغ الألوان الثلاث',
      html: `<p class="c1">لون بالاسم (tomato)</p>
<p class="c2">لون hex (#3D8BFF)</p>
<p class="c3">لون rgb</p>`,
      css: `.c1{ color: tomato; }
.c2{ color: #3D8BFF; }
.c3{ color: rgb(47, 191, 113); }`,
      explanation: 'الصيغ الثلاث تنتج ألوانًا صحيحة، لكن hex وrgb يمنحانك تحكمًا دقيقًا جدًا مقارنة بالأسماء الجاهزة المحدودة العدد.'
    },
    {
      title: 'استيراد خط من Google Fonts',
      html: `<h2 class="titre">عنوان بخط مستورد</h2>
<p class="texte">هذا النص يستعمل خطًا مختلفًا وأخف وزنًا.</p>`,
      css: `/* في head: <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&display=swap"> */

.titre{
  font-family: 'Tajawal', sans-serif;
  font-weight: 700;
  font-size: 28px;
}
.texte{
  font-family: 'Tajawal', sans-serif;
  font-weight: 400;
  color: #5B6270;
}`,
      explanation: 'بعد ربط الخط في head عبر link، يصبح اسمه (هنا Tajawal) متاحًا للاستعمال في أي font-family، تمامًا كخط مثبت محليًا.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ عنوانًا بخط عريض (font-weight: 700) بلون HTML Orange (#FF6B35)، وفقرة تحته بخط عادي (400) بلون رمادي غامق.',
      solution: `<h2 style="font-weight:700; color:#FF6B35;">عنوان بارز</h2>
<p style="font-weight:400; color:#333;">نص توضيحي أسفل العنوان.</p>`
    }
  ],
  quiz: [
    { q: 'أي صيغة لون هي الأكثر استعمالاً احترافيًا؟', options: ['الاسم الجاهز', 'hex', 'لا فرق أبدًا'], correct: 1 },
    { q: 'ماذا يضبط font-weight؟', options: ['لون الخط', 'سماكة الخط', 'حجم الخط'], correct: 1 },
    { q: 'كيف نستورد خطًا من Google Fonts؟', options: ['عبر @import في JavaScript', 'عبر وسم link في head', 'لا يمكن ذلك'], correct: 1 }
  ],
  summary: 'الألوان تُكتب بالاسم أو hex أو rgb، وhex هي الأكثر دقة واستعمالاً. الخطوط تُضبط عبر font-family/size/weight، ويمكن استيراد خطوط خارجية بربط رابط Google Fonts في head.'
},

/* ============================================================ الدرس 9 */
9: {
  objectives: [
    'فهم مكوّنات صندوق العنصر الأربعة: content، padding، border، margin',
    'التمييز بين box-sizing: content-box وborder-box',
    'التحكم في عرض وارتفاع العناصر بدقة',
    'تجنّب أخطاء المسافات الشائعة عند المبتدئين'
  ],
  explanation: `
    <p>كل عنصر في CSS هو في الحقيقة صندوق مستطيل، مكوّن من أربع طبقات من الداخل للخارج:
    <strong>المحتوى (content)</strong>، ثم <strong>الحشو (padding)</strong> وهو المسافة الداخلية،
    ثم <strong>الحدود (border)</strong>، وأخيرًا <strong>الهامش (margin)</strong> وهو المسافة الخارجية
    التي تفصل العنصر عن جيرانه.</p>
    <p>بشكل افتراضي، عرض العنصر (width) يحسب المحتوى فقط، فيُضاف عليه الـpadding والـborder فيكبر العنصر
    الحقيقي أكثر مما توقعت. لحل هذا، نستعمل <code>box-sizing: border-box</code> الذي يجعل الـwidth يشمل
    كل شيء (المحتوى + الحشو + الحدود).</p>
    <div class="explain-note"><strong>ممارسة شائعة جدًا:</strong> يضع أغلب المطورين هذا السطر في بداية كل مشروع:
    <code>*{ box-sizing: border-box; }</code> لتفادي مفاجآت الحسابات.</div>
  `,
  examples: [
    {
      title: 'الطبقات الأربعة ظاهرة',
      html: `<div class="box-demo">المحتوى</div>`,
      css: `.box-demo{
  width: 200px;
  padding: 20px;
  border: 4px solid #FF6B35;
  margin: 24px;
  background: #F0F6FF;
  text-align: center;
}`,
      explanation: 'جرّب تغيير قيمة كل من padding وborder وmargin بشكل منفصل، ولاحظ كيف يؤثر كل واحد بشكل مختلف على شكل ومكان الصندوق.'
    },
    {
      title: 'أهمية box-sizing: border-box',
      html: `<div class="normal">content-box (افتراضي)</div>
<div class="fixed">border-box (محسوب بدقة)</div>`,
      css: `div{ width: 220px; padding: 20px; border: 3px solid #3D8BFF; margin-bottom: 10px; }
.normal{ box-sizing: content-box; } /* العرض الحقيقي: 220+40+6 = 266px */
.fixed{ box-sizing: border-box; }   /* العرض الحقيقي: 220px بالضبط */`,
      explanation: 'بدون border-box، الصندوق الأول أوسع فعليًا من 220px بسبب padding وborder المضافين، بينما الثاني يبقى 220px بالضبط مهما أضفت من حشو أو حدود.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ بطاقة (div) عرضها 250px، بحشو داخلي 16px، وحدود رمادية 1px، وهامش خارجي 20px، باستعمال box-sizing: border-box.',
      solution: `<div class="card-ex">بطاقة بأبعاد دقيقة</div>

<style>
.card-ex{
  width: 250px;
  padding: 16px;
  border: 1px solid #ccc;
  margin: 20px;
  box-sizing: border-box;
}
</style>`
    }
  ],
  quiz: [
    { q: 'ما ترتيب طبقات الصندوق من الداخل للخارج؟', options: ['margin، border، padding، content', 'content، padding، border، margin', 'padding، content، margin، border'], correct: 1 },
    { q: 'ماذا يفعل box-sizing: border-box؟', options: ['يخفي الحدود', 'يجعل width يشمل الحشو والحدود', 'يزيل الهامش'], correct: 1 },
    { q: 'أي طبقة تفصل العنصر عن العناصر المجاورة له؟', options: ['padding', 'margin', 'border'], correct: 1 }
  ],
  summary: 'كل عنصر HTML هو صندوق بأربع طبقات: content، padding، border، margin. box-sizing: border-box يجعل حساب العرض والارتفاع أكثر توقعًا ومنطقية، ولهذا يُنصح بتفعيله في بداية كل مشروع.'
},

/* ============================================================ الدرس 11 */
11: {
  objectives: [
    'فهم الفرق بين Grid (بعدين) وFlexbox (بعد واحد)',
    'استعمال display:grid وgrid-template-columns',
    'التحكم في الفجوات بـ gap',
    'دمج خلايا متعددة عبر grid-column وgrid-row'
  ],
  explanation: `
    <p><strong>CSS Grid</strong> هو نظام تخطيط ثنائي الأبعاد: يتحكم في الصفوف والأعمدة في نفس الوقت،
    على عكس Flexbox الذي يتحكم في اتجاه واحد فقط. لهذا Grid مثالي لتخطيطات صفحات كاملة أو معارض صور منتظمة.</p>
    <p>نُفعّله بـ <code>display:grid</code>، ثم نحدد الأعمدة بـ <code>grid-template-columns</code>. مثلاً
    <code>repeat(3, 1fr)</code> يعني ثلاثة أعمدة متساوية العرض تمامًا. الوحدة <code>fr</code> (fraction) تمثل
    جزءًا من المساحة المتاحة.</p>
    <div class="explain-note"><strong>دمج الخلايا:</strong> <code>grid-column: span 2</code> يجعل عنصرًا واحدًا
    يمتد ليأخذ مساحة عمودين بدل واحد — مفيد جدًا لتصاميم المعارض غير المتناظرة.</div>
  `,
  examples: [
    {
      title: 'شبكة أساسية بثلاثة أعمدة',
      html: `<div class="grid-basic">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>`,
      css: `.grid-basic{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.grid-basic div{
  background: #F0F6FF;
  color: #3D8BFF;
  padding: 20px;
  text-align: center;
  border-radius: 10px;
}`,
      explanation: 'كل الخلايا الست وُزّعت تلقائيًا في صفين من ثلاثة أعمدة متساوية، وgap يضيف مسافة موحدة أفقيًا وعموديًا بينها.'
    },
    {
      title: 'دمج خلية لتأخذ عرض عمودين',
      html: `<div class="grid-span">
  <div class="wide">عنصر عريض (عمودان)</div>
  <div>عادي</div>
  <div>عادي</div>
</div>`,
      css: `.grid-span{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.wide{ grid-column: span 2; background: #3D8BFF; color: #fff; padding: 20px; border-radius: 10px; }
.grid-span div:not(.wide){ background: #FF6B35; color: #fff; padding: 20px; border-radius: 10px; text-align: center; }`,
      explanation: 'grid-column: span 2 يجعل هذا العنصر يشغل عمودين بدل عمود واحد، وهذا يفسر لماذا يظهر أعرض من العنصرين الآخرين رغم أن كل شيء في نفس الشبكة.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ شبكة من 4 أعمدة متساوية تحتوي 4 بطاقات ألوان مختلفة، بفجوة (gap) مقدارها 14px.',
      solution: `<div class="colors-grid">
  <div style="background:#FF6B35">1</div>
  <div style="background:#3D8BFF">2</div>
  <div style="background:#2FBF71">3</div>
  <div style="background:#14171C">4</div>
</div>

<style>
.colors-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
.colors-grid div{ height:80px; border-radius:10px; color:#fff; display:flex; align-items:center; justify-content:center; }
</style>`
    }
  ],
  quiz: [
    { q: 'ما الفرق الأساسي بين Grid وFlexbox؟', options: ['لا فرق', 'Grid ثنائي الأبعاد، Flexbox أحادي الاتجاه', 'Flexbox أحدث من Grid'], correct: 1 },
    { q: 'ماذا تمثل الوحدة fr؟', options: ['بكسل ثابت', 'جزء من المساحة المتاحة', 'نسبة مئوية من الشاشة'], correct: 1 },
    { q: 'ماذا يفعل grid-column: span 2؟', options: ['يخفي عمودًا', 'يجعل العنصر يمتد على عمودين', 'يضيف عمودًا جديدًا للشبكة'], correct: 1 }
  ],
  summary: 'Grid يتحكم في الصفوف والأعمدة معًا عبر display:grid وgrid-template-columns، بعكس Flexbox أحادي الاتجاه. الوحدة fr توزّع المساحة بالتناسب، وgrid-column:span يسمح بدمج الخلايا لتصاميم أكثر غنى.'
},

/* ============================================================ الدرس 12 */
12: {
  objectives: [
    'فهم مبدأ Mobile First في التصميم المتجاوب',
    'استعمال media queries لتغيير التصميم حسب عرض الشاشة',
    'التفريق بين الوحدات الثابتة (px) والنسبية (%, rem, vw)',
    'اختبار الموقع على أحجام شاشات مختلفة'
  ],
  explanation: `
    <p>التصميم المتجاوب (Responsive Design) يعني أن الموقع يبدو ويعمل جيدًا على كل الأجهزة: الهاتف،
    اللوحي، والحاسوب. المبدأ الأفضل حاليًا هو <strong>Mobile First</strong>: نصمم أولاً للهاتف (الشاشة
    الأصغر والأبسط)، ثم نضيف تحسينات للشاشات الأكبر تدريجيًا.</p>
    <p>الأداة الأساسية لهذا هي <strong>media queries</strong>: <code>@media (min-width: 768px){ ... }</code>
    تعني "طبّق هذه القواعد فقط عندما يكون عرض الشاشة 768px أو أكثر".</p>
    <div class="explain-note"><strong>الوحدات النسبية أفضل غالبًا:</strong> استعمل <code>%</code> أو
    <code>rem</code> أو <code>vw</code> للعرض والمسافات كلما أمكن بدل px الثابتة، فهي تتكيف تلقائيًا مع
    حجم الشاشة وتفضيلات المستخدم.</div>
  `,
  examples: [
    {
      title: 'Media Query أساسي (Mobile First)',
      html: `<div class="responsive-box">
  عمود واحد على الهاتف، ثلاثة أعمدة على الحاسوب
</div>
<div class="responsive-grid">
  <div>1</div><div>2</div><div>3</div>
</div>`,
      css: `.responsive-grid{
  display: grid;
  grid-template-columns: 1fr; /* عمود واحد افتراضيًا (للهاتف) */
  gap: 10px;
}
.responsive-grid div{ background:#F0F6FF; padding:16px; border-radius:8px; text-align:center; }

@media (min-width: 700px){
  .responsive-grid{
    grid-template-columns: repeat(3, 1fr); /* ثلاثة أعمدة للشاشات الكبيرة */
  }
}`,
      explanation: 'نبدأ بعمود واحد (الحالة الافتراضية للهاتف)، ثم عند تجاوز عرض الشاشة 700px نغيّر الشبكة إلى ثلاثة أعمدة — هذا هو جوهر Mobile First.'
    },
    {
      title: 'إخفاء وإظهار عناصر حسب الشاشة',
      html: `<p class="mobile-msg">أنت تتصفح من الهاتف 📱</p>
<p class="desktop-msg">أنت تتصفح من الحاسوب 💻</p>`,
      css: `.desktop-msg{ display:none; }
@media (min-width: 900px){
  .mobile-msg{ display:none; }
  .desktop-msg{ display:block; }
}`,
      explanation: 'نُخفي رسالة الحاسوب افتراضيًا (نفترض الهاتف أولاً)، ثم عند تجاوز 900px نعكس الحالة — هذا مفيد لعناصر تختلف كليًا بين الشاشات.'
    }
  ],
  exercises: [
    {
      prompt: 'اجعل عنوانًا بحجم 22px على الهاتف، وبحجم 36px عندما يتجاوز عرض الشاشة 800px.',
      solution: `<h1 class="resp-title">عنوان متجاوب</h1>

<style>
.resp-title{ font-size: 22px; }
@media (min-width: 800px){
  .resp-title{ font-size: 36px; }
}
</style>`
    }
  ],
  quiz: [
    { q: 'ماذا يعني مبدأ Mobile First؟', options: ['التصميم للحاسوب أولاً', 'التصميم للهاتف أولاً ثم التوسع', 'تجاهل الهاتف كليًا'], correct: 1 },
    { q: 'أي قاعدة تُستعمل لتغيير التصميم حسب عرض الشاشة؟', options: ['@font-face', '@media', '@keyframes'], correct: 1 },
    { q: 'أي وحدة تُعتبر نسبية (تتكيف مع الشاشة)؟', options: ['px', 'vw', 'pt'], correct: 1 }
  ],
  summary: 'التصميم المتجاوب يبدأ من الهاتف (Mobile First) ثم يتوسّع للشاشات الأكبر عبر media queries مثل @media (min-width:...). الوحدات النسبية (%, rem, vw) تساعد على تصميم يتكيف تلقائيًا مع كل الأجهزة.'
},

/* ============================================================ الدرس 13 */
13: {
  objectives: [
    'فهم دور transition في جعل تغيّرات CSS سلسة بدل مفاجئة',
    'التحكم في مدة الانتقال ونوع التسارع (timing function)',
    'تطبيق transition على حالات hover وfocus',
    'اختيار الخصائص المناسبة للتحريك دون التأثير على الأداء'
  ],
  explanation: `
    <p>بدون <code>transition</code>، أي تغيّر في CSS (كتغيير اللون عند hover) يحدث بشكل فوري ومفاجئ.
    خاصية <code>transition</code> تجعل الانتقال بين الحالتين سلسًا وتدريجيًا عبر مدة زمنية محددة.</p>
    <p>الصيغة العامة: <code>transition: الخاصية المدة نوع-التسارع;</code>، مثل
    <code>transition: background-color 0.3s ease;</code>. يمكن استعمال <code>all</code> لتحريك كل الخصائص
    المتغيرة دفعة واحدة، لكن الأفضل غالبًا تحديد الخاصية بدقة للأداء الأفضل.</p>
    <div class="explain-note"><strong>نصيحة أداء:</strong> الخصائص الأخف على المعالج للتحريك هي
    <code>transform</code> و<code>opacity</code>، وهما الأفضل للحركات السلسة على الهواتف الضعيفة.</div>
  `,
  examples: [
    {
      title: 'تغيّر لون سلس عند hover',
      html: `<button class="btn-t">مرّر الفأرة فوقي</button>`,
      css: `.btn-t{
  background: #14171C;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  transition: background-color 0.3s ease;
}
.btn-t:hover{
  background: #3D8BFF;
}`,
      explanation: 'بدون سطر transition، سيتغيّر اللون فورًا وبشكل قاسٍ عند hover. بوجوده، يحدث التغيّر تدريجيًا خلال 0.3 ثانية بمنحنى تسارع طبيعي (ease).'
    },
    {
      title: 'تكبير وارتفاع بطاقة عند hover',
      html: `<div class="card-t">بطاقة تفاعلية</div>`,
      css: `.card-t{
  background:#fff; border:1px solid #eee; padding:24px; border-radius:14px;
  text-align:center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card-t:hover{
  transform: translateY(-6px);
  box-shadow: 0 14px 28px -10px rgba(0,0,0,.2);
}`,
      explanation: 'حرّكنا خاصيتين معًا مفصولتين بفاصلة: transform للرفع للأعلى قليلاً، وbox-shadow لظل أعمق يوحي بالارتفاع — هذا تأثير شائع جدًا في البطاقات الاحترافية.'
    }
  ],
  exercises: [
    {
      prompt: 'أضف transition سلسًا مدته 0.4 ثانية لرابط، بحيث يتغيّر لونه تدريجيًا من الأسود إلى البرتقالي (#FF6B35) عند تمرير الفأرة.',
      solution: `<a class="link-t" href="#">رابط تفاعلي</a>

<style>
.link-t{ color:#14171C; text-decoration:none; transition: color 0.4s ease; }
.link-t:hover{ color:#FF6B35; }
</style>`
    }
  ],
  quiz: [
    { q: 'ما فائدة transition؟', options: ['يغيّر لون العنصر بشكل دائم', 'يجعل تغيّرات CSS سلسة بدل فورية', 'يخفي العنصر'], correct: 1 },
    { q: 'أي خاصيتين تُعتبران الأخف أداءً للتحريك؟', options: ['width وheight', 'transform وopacity', 'margin وpadding'], correct: 1 },
    { q: 'أين تُكتب حالة الوصول للتأثير (hover)؟', options: ['كخاصية داخل transition', 'كمحدد منفصل :hover', 'داخل @media'], correct: 1 }
  ],
  summary: 'transition يحوّل أي تغيّر CSS مفاجئ إلى انتقال سلس عبر مدة ونوع تسارع محددين. يُستعمل غالبًا مع :hover أو :focus، ويُفضَّل تحريك transform وopacity للحصول على أداء أفضل.'
},

/* ============================================================ الدرس 14 */
14: {
  objectives: [
    'فهم الفرق بين transition (حالتان) وanimation (خطوات متعددة)',
    'كتابة تسلسل حركي بواسطة @keyframes',
    'التحكم في التكرار والمدة والاتجاه',
    'استعمال animation لعناصر تنبيه أو تحميل'
  ],
  explanation: `
    <p>بينما <code>transition</code> ينتقل بين حالتين فقط (البداية والنهاية)، تسمح لنا
    <code>animation</code> مع <code>@keyframes</code> ببناء تسلسل حركي بعدة مراحل، ويمكنها العمل تلقائيًا
    دون الحاجة لحدث مثل hover.</p>
    <p>نُعرّف الحركة أولاً بـ <code>@keyframes اسم-الحركة{ from{...} to{...} }</code> أو بنسب مئوية
    <code>0%، 50%، 100%</code>، ثم نربطها بالعنصر عبر خاصية <code>animation</code> التي تحدد الاسم، المدة،
    ونوع التكرار (<code>infinite</code> للتكرار اللانهائي مثلاً).</p>
    <div class="explain-note"><strong>احترام تفضيلات المستخدم:</strong> بعض الزوار يفعّلون خيار "تقليل الحركة"
    في نظامهم لأسباب صحية، ويمكن احترام ذلك عبر <code>@media (prefers-reduced-motion: reduce)</code>.</div>
  `,
  examples: [
    {
      title: 'شارة "جديد" نابضة باستمرار',
      html: `<span class="badge-a">جديد 🔥</span>`,
      css: `.badge-a{
  display:inline-block;
  background:#FF6B35; color:#fff; padding:8px 18px; border-radius:999px;
  animation: pulse-a 1.6s ease-in-out infinite;
}
@keyframes pulse-a{
  0%, 100%{ transform: scale(1); }
  50%{ transform: scale(1.08); }
}`,
      explanation: 'الحركة pulse-a تُعرّف ثلاث مراحل: البداية والنهاية بحجم طبيعي، ومنتصف الحركة بحجم أكبر قليلاً، والتكرار infinite يجعلها مستمرة إلى الأبد.'
    },
    {
      title: 'ظهور تدريجي عند تحميل الصفحة',
      html: `<div class="fade-a">مرحبًا بك في الموقع</div>`,
      css: `.fade-a{
  opacity: 0;
  animation: fadeIn-a 1s ease forwards;
}
@keyframes fadeIn-a{
  from{ opacity: 0; transform: translateY(14px); }
  to{ opacity: 1; transform: translateY(0); }
}`,
      explanation: 'forwards تجعل العنصر يحتفظ بحالة النهاية (opacity:1) بعد انتهاء الحركة، بدل العودة لحالته الأصلية (وهي هنا شفافة تمامًا) — مهم جدًا لتفادي اختفاء المحتوى بعد الحركة.'
    }
  ],
  exercises: [
    {
      prompt: 'أنشئ دائرة صغيرة (مؤشر تحميل) تدور باستمرار 360 درجة كل ثانية باستعمال @keyframes وanimation.',
      solution: `<div class="loader-ex"></div>

<style>
.loader-ex{
  width:30px; height:30px; border:4px solid #eee; border-top-color:#3D8BFF;
  border-radius:50%;
  animation: spin-ex 1s linear infinite;
}
@keyframes spin-ex{
  to{ transform: rotate(360deg); }
}
</style>`
    }
  ],
  quiz: [
    { q: 'ما الفرق الأساسي بين transition وanimation؟', options: ['لا فرق', 'transition بين حالتين، animation بمراحل متعددة عبر @keyframes', 'animation أبسط من transition'], correct: 1 },
    { q: 'ماذا تفعل قيمة infinite في animation؟', options: ['تكرار الحركة مرة واحدة', 'تكرار الحركة إلى ما لا نهاية', 'إيقاف الحركة'], correct: 1 },
    { q: 'لماذا نستعمل forwards أحيانًا؟', options: ['لتسريع الحركة', 'للاحتفاظ بحالة نهاية الحركة بعد انتهائها', 'لعكس اتجاه الحركة'], correct: 1 }
  ],
  summary: '@keyframes يعرّف تسلسل حركة بعدة مراحل، وخاصية animation تربطها بالعنصر مع تحديد المدة والتكرار. هذا يفتح إمكانيات أوسع من transition، مثل حركات تلقائية ومستمرة دون تدخل المستخدم.'
},

/* ============================================================ الدرس 16 (مشروع) */
16: {
  objectives: [
    'بناء موقع Portfolio شخصي كامل من الصفر',
    'تنظيم المحتوى في أقسام: من أنا، مهاراتي، مشاريعي، تواصل',
    'استعمال Grid لعرض المشاريع بشكل منظم وجذاب',
    'تجربة تخصيص الموقع بمعلوماتك الشخصية'
  ],
  explanation: `
    <p>موقع الـPortfolio هو بطاقة تعريفك الرقمية كمطوّر: يعرض من أنت، ماذا تتقن، وما الذي أنجزته.
    سنبنيه هنا باسم وهمي (أمين) يمكنك استبداله ببياناتك مباشرة.</p>
    <p>هيكل Portfolio ناجح عادة: قسم ترحيبي مختصر، قسم للمهارات (Grid بسيط)، قسم لعرض المشاريع
    (بطاقات بصور أو ألوان تمثيلية)، وأخيرًا طريقة للتواصل.</p>
    <div class="explain-note"><strong>نصيحة:</strong> Portfolio جيد لا يحتاج أن يكون معقدًا، بل واضحًا
    ومباشرًا: من أنت، ماذا تفعل، وكيف يمكن التواصل معك.</div>
  `,
  examples: [
    {
      title: 'المشروع الكامل: Portfolio أمين',
      html: `<header class="pf-header">
  <span>أمين . مطوّر واجهات أمامية</span>
</header>

<section class="pf-about">
  <h1>مرحبًا، أنا أمين 👋</h1>
  <p>مطوّر ويب مبتدئ من وهران، متحمس لبناء واجهات أنيقة وسريعة.</p>
</section>

<section class="pf-skills">
  <div>HTML</div><div>CSS</div><div>Flexbox</div><div>Grid</div>
</section>

<section class="pf-projects">
  <div class="pf-project">بطاقة شخصية</div>
  <div class="pf-project">صفحة هبوط لمقهى</div>
  <div class="pf-project">واجهة متجر بسيطة</div>
</section>

<footer class="pf-footer">
  <p>تواصل معي: amine@example.com</p>
</footer>`,
      css: `body{ margin:0; font-family:sans-serif; }
.pf-header{ padding:16px 24px; background:#14171C; color:#fff; font-weight:bold; }

.pf-about{ padding:60px 24px; text-align:center; background:#F0F6FF; }
.pf-about h1{ margin-bottom:10px; }

.pf-skills{
  display:grid; grid-template-columns:repeat(4,1fr); gap:12px; padding:40px 24px;
}
.pf-skills div{ background:#FF6B35; color:#fff; text-align:center; padding:14px; border-radius:10px; font-weight:bold; }

.pf-projects{
  display:grid; grid-template-columns:repeat(3,1fr); gap:16px; padding:40px 24px;
}
.pf-project{
  background:#3D8BFF; color:#fff; padding:40px 16px; border-radius:14px; text-align:center; font-weight:bold;
}

.pf-footer{ text-align:center; padding:24px; background:#14171C; color:#ccc; }`,
      explanation: 'لاحظ استعمال Grid مرتين بشكل مختلف: مرة لصف مهارات بسيط بأربعة أعمدة متساوية، ومرة لبطاقات مشاريع بثلاثة أعمدة — Grid ممتاز لهذا النوع من العرض المنتظم.'
    }
  ],
  exercises: [
    {
      prompt: 'بدّل اسم "أمين" ومحتوى الأقسام ببياناتك الشخصية، وأضف مهارة خامسة في قسم pf-skills.',
      solution: `<div>JavaScript</div>
<!-- أضف هذا السطر داخل .pf-skills بجانب البطاقات الأربع الموجودة -->

<style>
.pf-skills{ grid-template-columns:repeat(5,1fr); } /* عدّل 4 إلى 5 لاستيعاب المهارة الجديدة */
</style>`
    }
  ],
  quiz: [
    { q: 'ما الأقسام الأساسية في موقع Portfolio ناجح؟', options: ['من أنا، مهارات، مشاريع، تواصل', 'فقط الصور', 'فقط جدول أسعار'], correct: 0 },
    { q: 'لماذا استعملنا Grid بدل Flexbox في هذا المشروع لعرض المشاريع؟', options: ['Flexbox لا يعمل مع div', 'لأننا نريد صفوف وأعمدة منتظمة بسهولة', 'لا فرق أبدًا بينهما هنا'], correct: 1 }
  ],
  summary: 'موقع Portfolio الناجح بسيط وواضح: ترحيب سريع، مهارات، مشاريع، وتواصل. Grid مثالي لعرض المهارات والمشاريع بشكل منتظم وجذاب بأقل جهد ممكن.'
},

/* ============================================================ الدرس 17 (مشروع) */
17: {
  objectives: [
    'بناء موقع تعريفي كامل لشركة وهمية',
    'تنظيم أقسام: من نحن، خدماتنا، آراء العملاء، تواصل',
    'دمج Flexbox وGrid وTransitions في مشروع واحد',
    'إضافة لمسة احترافية بالألوان والمسافات المتناسقة'
  ],
  explanation: `
    <p>مواقع الشركات تحتاج إلى إيصال الثقة والاحترافية من أول نظرة. سنبني موقعًا لشركة وهمية باسم
    "بناء الجزائر" للمقاولات، بأقسام: من نحن، خدماتنا، آراء عملاء، وتواصل.</p>
    <p>هذا المشروع يجمع كل الأدوات السابقة: Flexbox للرأس والتذييل، Grid لعرض الخدمات، وtransition
    للمس تفاعلية بسيطة على البطاقات.</p>
    <div class="explain-note"><strong>نصيحة تصميم:</strong> في مواقع الشركات، استعمل مساحات بيضاء كافية
    بين الأقسام (padding كبير نسبيًا) — هذا يمنح إحساسًا بالجودة والهدوء البصري.</div>
  `,
  examples: [
    {
      title: 'المشروع الكامل: بناء الجزائر',
      html: `<header class="co-header">
  <b>🏗 بناء الجزائر</b>
  <nav><a href="#services">خدماتنا</a><a href="#reviews">آراء العملاء</a></nav>
</header>

<section class="co-hero">
  <h1>نبني مستقبلكم بثقة وجودة</h1>
  <p>أكثر من 15 سنة خبرة في مجال البناء والمقاولات عبر ولايات الوطن.</p>
</section>

<section id="services" class="co-services">
  <div class="co-service">تصميم معماري</div>
  <div class="co-service">أشغال البناء</div>
  <div class="co-service">التشطيبات الداخلية</div>
</section>

<section id="reviews" class="co-reviews">
  <div class="co-review">"عمل احترافي وسريع" — مستثمر من سطيف</div>
  <div class="co-review">"التزام تام بالمواعيد" — عميل من عنابة</div>
</section>

<footer class="co-footer">
  <p>اتصل بنا: 0555 12 34 56 — الجزائر العاصمة</p>
</footer>`,
      css: `body{ margin:0; font-family:sans-serif; color:#14171C; }
.co-header{ display:flex; justify-content:space-between; align-items:center; padding:16px 30px; background:#fff; border-bottom:1px solid #eee; }
.co-header nav a{ margin-inline-start:16px; color:#14171C; text-decoration:none; }

.co-hero{ text-align:center; padding:70px 24px; background:#14171C; color:#fff; }
.co-hero h1{ font-size:2rem; margin-bottom:12px; }

.co-services{ display:grid; grid-template-columns:repeat(3,1fr); gap:18px; padding:50px 30px; }
.co-service{
  background:#F0F6FF; padding:30px 16px; text-align:center; border-radius:14px; font-weight:bold;
  transition: transform .25s ease;
}
.co-service:hover{ transform: translateY(-6px); }

.co-reviews{ display:flex; gap:18px; flex-wrap:wrap; padding:40px 30px; justify-content:center; }
.co-review{ flex:1 1 260px; background:#fff; border:1px solid #eee; border-radius:12px; padding:20px; }

.co-footer{ text-align:center; padding:24px; background:#14171C; color:#ccc; }`,
      explanation: 'قسم co-services يستعمل Grid لثلاثة أعمدة منتظمة مع تأثير hover بسيط (transition)، بينما co-reviews يستعمل Flexbox القابل للالتفاف ليتكيف مع عدد الآراء ومقاس الشاشة.'
    }
  ],
  exercises: [
    {
      prompt: 'أضف قسمًا رابعًا "من نحن" بفقرة قصيرة بين co-hero وco-services، وامنحه خلفية بيضاء ومسافة padding مريحة.',
      solution: `<section class="co-about">
  <h2>من نحن</h2>
  <p>شركة جزائرية رائدة في مجال البناء، تأسست عام 2010 وتعمل في عدة ولايات.</p>
</section>

<style>
.co-about{ padding:50px 30px; text-align:center; background:#fff; }
</style>`
    }
  ],
  quiz: [
    { q: 'لماذا نستعمل مساحات بيضاء كبيرة في مواقع الشركات؟', options: ['لتقليل حجم الملف', 'لإعطاء إحساس بالجودة والهدوء البصري', 'لا فائدة منها'], correct: 1 },
    { q: 'أي أداة استُعملت لعرض بطاقات الخدمات الثلاث بانتظام؟', options: ['Flexbox', 'Grid', 'Table'], correct: 1 }
  ],
  summary: 'موقع الشركة الاحترافي يجمع أدوات متعددة: Flexbox للرأس والتذييل المرنين، Grid للخدمات المنتظمة، وtransition للمسات تفاعلية أنيقة، كل ذلك مع مساحات بيضاء كافية توحي بالثقة.'
},

/* ============================================================ الدرس 18 (مشروع) */
18: {
  objectives: [
    'بناء واجهة متجر إلكتروني بسيطة بشبكة منتجات',
    'إنشاء بطاقة منتج قابلة لإعادة الاستعمال (صورة/لون، اسم، سعر، زر)',
    'استعمال Grid المتجاوب لعرض عدد غير محدود من المنتجات',
    'إضافة تفاعل بسيط بالألوان عند hover'
  ],
  explanation: `
    <p>واجهة المتجر الإلكتروني تعتمد بشكل أساسي على تكرار <strong>نفس بطاقة المنتج</strong> عشرات المرات
    بشبكة منتظمة. لهذا فإن التصميم الجيد لبطاقة واحدة قابلة لإعادة الاستعمال هو مفتاح نجاح الصفحة كلها.</p>
    <p>سنستعمل <code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))</code> بدل عدد أعمدة ثابت،
    لأن هذا يجعل عدد الأعمدة يتكيف تلقائيًا مع عرض الشاشة دون كتابة أي media query إضافي.</p>
    <div class="explain-note"><strong>تذكير:</strong> auto-fit مع minmax هي تقنية قوية جدًا: كل عمود لن
    يقل عن 200px، وسيزيد عددها تلقائيًا كلما اتسعت الشاشة.</div>
  `,
  examples: [
    {
      title: 'المشروع الكامل: متجر جزائري بسيط',
      html: `<header class="sh-header">
  <b>🛍 متجر الأصالة</b>
  <span>🛒 السلة (0)</span>
</header>

<section class="sh-grid">
  <div class="sh-product">
    <div class="sh-thumb">حقيبة</div>
    <h4>حقيبة يدوية</h4>
    <p>3200 دج</p>
    <button>أضف للسلة</button>
  </div>
  <div class="sh-product">
    <div class="sh-thumb">قفطان</div>
    <h4>قفطان تقليدي</h4>
    <p>8500 دج</p>
    <button>أضف للسلة</button>
  </div>
  <div class="sh-product">
    <div class="sh-thumb">فخار</div>
    <h4>إناء فخاري</h4>
    <p>1800 دج</p>
    <button>أضف للسلة</button>
  </div>
  <div class="sh-product">
    <div class="sh-thumb">مجوهرات</div>
    <h4>مجوهرات فضية</h4>
    <p>4600 دج</p>
    <button>أضف للسلة</button>
  </div>
</section>`,
      css: `body{ margin:0; font-family:sans-serif; }
.sh-header{ display:flex; justify-content:space-between; padding:16px 24px; background:#14171C; color:#fff; }

.sh-grid{
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap:18px;
  padding:30px 24px;
}
.sh-product{
  border:1px solid #eee; border-radius:14px; overflow:hidden; text-align:center;
  transition: box-shadow .25s ease;
}
.sh-product:hover{ box-shadow: 0 14px 26px -10px rgba(0,0,0,.18); }
.sh-thumb{ background:#F0F6FF; color:#3D8BFF; padding:40px 10px; font-weight:bold; }
.sh-product h4{ margin:12px 0 4px; }
.sh-product p{ color:#5B6270; margin:0 0 12px; }
.sh-product button{
  width:100%; border:none; background:#FF6B35; color:#fff; padding:10px; font-weight:bold;
}`,
      explanation: 'كل منتج مبني بنفس البنية بالضبط (thumb + h4 + p + button)، وهذا ما يجعل من السهل جدًا نسخ بطاقة sh-product لإضافة منتجات جديدة بلا حدود دون تغيير أي CSS.'
    }
  ],
  exercises: [
    {
      prompt: 'أضف منتجًا خامسًا لنفس الشبكة بنفس بنية sh-product، ولاحظ كيف يتموضع تلقائيًا في الشبكة دون أي تعديل على CSS.',
      solution: `<div class="sh-product">
  <div class="sh-thumb">سجاد</div>
  <h4>سجادة يدوية</h4>
  <p>6200 دج</p>
  <button>أضف للسلة</button>
</div>
<!-- أضف هذا الكود داخل .sh-grid بجانب المنتجات الأربعة الموجودة -->`
    }
  ],
  quiz: [
    { q: 'لماذا استعملنا auto-fit مع minmax بدل عدد أعمدة ثابت؟', options: ['للتحكم بلون الخلفية', 'ليتكيف عدد الأعمدة تلقائيًا مع عرض الشاشة', 'لتسريع تحميل الصفحة'], correct: 1 },
    { q: 'ما الذي يجعل إضافة منتج جديد سهلة جدًا في هذا المشروع؟', options: ['استعمال جدول HTML', 'تكرار نفس بنية بطاقة المنتج بالضبط', 'كتابة CSS منفصل لكل منتج'], correct: 1 }
  ],
  summary: 'واجهة المتجر تُبنى من بطاقة منتج واحدة قابلة للتكرار داخل شبكة Grid مرنة بـ auto-fit وminmax، مما يجعلها تتكيف تلقائيًا مع أي عدد منتجات وأي عرض شاشة دون كتابة media queries إضافية.'
},

/* ============================================================ الدرس 19 */
19: {
  objectives: [
    'كتابة HTML دلالي (Semantic HTML) بدل الاعتماد الكلي على div',
    'تسمية الأصناف (classes) بشكل واضح ومنظم',
    'أساسيات الوصولية (Accessibility) للمبتدئين',
    'نصائح أداء بسيطة لصفحة أسرع تحميلاً'
  ],
  explanation: `
    <p>وسوم HTML الدلالية مثل <code>&lt;header&gt;</code>، <code>&lt;nav&gt;</code>، <code>&lt;main&gt;</code>،
    <code>&lt;section&gt;</code>، و<code>&lt;footer&gt;</code> تحمل معنى واضحًا لدورها في الصفحة، بعكس
    <code>&lt;div&gt;</code> العام الذي لا يعني شيئًا بذاته. استعمال الوسوم الدلالية يحسّن قراءة الكود
    ويساعد محركات البحث وقارئات الشاشة على فهم بنية صفحتك.</p>
    <p>بالنسبة للأصناف، تسمية واضحة مثل <code>.card-product</code> أفضل بكثير من <code>.div1</code> أو
    <code>.style2</code> — فهذا يجعل الكود قابلاً للصيانة من طرفك أو من طرف زميل بعد أشهر.</p>
    <div class="explain-note"><strong>وصولية سريعة:</strong> تأكد دائمًا من وجود alt للصور، label لكل حقل
    نموذج، وتباين لوني كافٍ بين النص والخلفية ليسهل القراءة على الجميع.</div>
  `,
  examples: [
    {
      title: 'HTML دلالي مقابل div فقط',
      html: `<!-- الطريقة الأفضل: دلالية وواضحة -->
<header>الرأس</header>
<nav>روابط التنقل</nav>
<main>
  <section>القسم الأول</section>
</main>
<footer>التذييل</footer>`,
      css: `header, footer{ background:#14171C; color:#fff; padding:12px; }
nav{ background:#F0F6FF; padding:10px; }
section{ padding:20px; }`,
      explanation: 'مقارنة بكتابة كل هذا بوسوم div عامة (div class="header"، div class="nav"...)، الوسوم الدلالية أقصر وأوضح معنى، وتمنح فائدة إضافية مجانية لمحركات البحث والوصولية.'
    },
    {
      title: 'تسمية أصناف واضحة',
      html: `<div class="card-product card-product--featured">
  <h4>منتج مميز</h4>
</div>`,
      css: `.card-product{ border:1px solid #eee; border-radius:12px; padding:16px; }
.card-product--featured{ border-color:#FF6B35; border-width:2px; }`,
      explanation: 'نمط التسمية هذا (card-product ثم card-product--featured كمتغيّر) يوضح فورًا العلاقة بين الصنفين، ويجعل البحث عن كل عناصر البطاقات في المشروع أسهل بكثير.'
    }
  ],
  exercises: [
    {
      prompt: 'أعد كتابة هذا الكود باستعمال وسوم دلالية بدل div: <div>رأس</div><div>محتوى رئيسي</div><div>تذييل</div>',
      solution: `<header>رأس</header>
<main>محتوى رئيسي</main>
<footer>تذييل</footer>`
    }
  ],
  quiz: [
    { q: 'ما ميزة <section> مقارنة بـ <div> عادي؟', options: ['شكل مختلف تلقائيًا', 'معنى دلالي واضح يفيد القراءة والوصولية ومحركات البحث', 'لا فرق أبدًا'], correct: 1 },
    { q: 'ما الذي يجب أن يتوفر دائمًا في حقول النماذج للوصولية؟', options: ['لون مميز فقط', 'label مرتبط بكل حقل', 'حجم كبير للحقل'], correct: 1 },
    { q: 'أي تسمية صنف أوضح وأكثر احترافية؟', options: ['.div2', '.card-product', '.style99'], correct: 1 }
  ],
  summary: 'استعمال HTML دلالي (header، nav، main، section، footer) بدل div عام يحسّن وضوح الكود، الوصولية، وSEO. تسمية الأصناف بوضوح وانتباه بسيط لتفاصيل الوصولية يرفعان جودة أي مشروع احترافي.'
},

/* ============================================================ الدرس 20 (المشروع النهائي) */
20: {
  objectives: [
    'دمج كل ما تعلمته في الساعات التسعة عشرة السابقة في مشروع واحد شامل',
    'بناء موقع متعدد الأقسام: هبوط، مهارات، مشاريع، تواصل',
    'تطبيق Mobile First والتصميم المتجاوب على كامل الصفحة',
    'مراجعة المشروع النهائي وفق معايير الممارسات الجيدة من الدرس 19'
  ],
  explanation: `
    <p>هذا هو المشروع الختامي: موقع شخصي/تعريفي كامل باسم "ياسين" يجمع كل تقنية تعلمتها بدءًا من الهيكلة
    الدلالية، مرورًا بـ Flexbox وGrid، وصولاً إلى Transitions والتصميم المتجاوب الكامل.</p>
    <p>قبل تسليم أي مشروع حقيقي، راجع دائمًا: هل الوسوم دلالية؟ هل الصور تحمل alt؟ هل الموقع يعمل جيدًا
    على شاشة هاتف صغيرة؟ هل الألوان متناسقة عبر كل الصفحة؟</p>
    <div class="explain-note"><strong>تهانينا مسبقة:</strong> بإتمامك هذا الدرس، تكون قد أنجزت مسارًا
    كاملاً من الصفر إلى بناء مواقع احترافية متجاوبة. لا تنسَ الحصول على شهادتك من الزر أسفل هذه الصفحة!</div>
  `,
  examples: [
    {
      title: 'المشروع النهائي الكامل: موقع ياسين',
      html: `<header class="fin-header">
  <b>ياسين.dev</b>
  <nav><a href="#skills">مهاراتي</a><a href="#work">أعمالي</a><a href="#contact">تواصل</a></nav>
</header>

<section class="fin-hero">
  <h1>أبني مواقع ويب سريعة وأنيقة</h1>
  <p>مطوّر واجهات أمامية مبتدئ من قسنطينة، شغوف بـHTML وCSS.</p>
  <a href="#contact" class="fin-btn">تواصل معي</a>
</section>

<section id="skills" class="fin-skills">
  <div>HTML</div><div>CSS</div><div>Flexbox</div><div>Grid</div><div>Responsive</div>
</section>

<section id="work" class="fin-work">
  <article class="fin-card">صفحة هبوط لمقهى</article>
  <article class="fin-card">موقع Portfolio</article>
  <article class="fin-card">واجهة متجر إلكتروني</article>
</section>

<footer id="contact" class="fin-footer">
  <p>راسلني: yassine@example.com — قسنطينة، الجزائر</p>
</footer>`,
      css: `*{ box-sizing:border-box; }
body{ margin:0; font-family:sans-serif; color:#14171C; }

.fin-header{ display:flex; justify-content:space-between; align-items:center; padding:16px 24px; background:#fff; border-bottom:1px solid #eee; position:sticky; top:0; }
.fin-header nav a{ margin-inline-start:14px; color:#14171C; text-decoration:none; font-size:.9rem; }

.fin-hero{ text-align:center; padding:60px 20px; background:linear-gradient(135deg,#FF6B35,#3D8BFF); color:#fff; }
.fin-hero h1{ font-size:1.8rem; margin-bottom:10px; }
.fin-btn{ display:inline-block; margin-top:16px; background:#fff; color:#14171C; padding:10px 22px; border-radius:999px; text-decoration:none; font-weight:bold; transition:transform .2s ease; }
.fin-btn:hover{ transform:translateY(-3px); }

.fin-skills{ display:grid; grid-template-columns: repeat(2, 1fr); gap:10px; padding:30px 20px; }
.fin-skills div{ background:#F0F6FF; color:#3D8BFF; text-align:center; padding:12px; border-radius:8px; font-weight:bold; font-size:.85rem; }

.fin-work{ display:grid; grid-template-columns: 1fr; gap:14px; padding:30px 20px; }
.fin-card{ background:#14171C; color:#fff; padding:30px 16px; border-radius:12px; text-align:center; }

.fin-footer{ text-align:center; padding:22px; background:#14171C; color:#ccc; }

/* من 700px فما فوق: شبكات أوسع (Mobile First) */
@media (min-width: 700px){
  .fin-skills{ grid-template-columns: repeat(5, 1fr); }
  .fin-work{ grid-template-columns: repeat(3, 1fr); }
}`,
      explanation: 'لاحظ التطبيق الكامل لمبدأ Mobile First: الشبكات عمود واحد أو عمودان افتراضيًا (للهاتف)، ثم تتوسع لعدة أعمدة فقط عند تجاوز 700px — بالضبط كما تعلمنا في الساعة 12.'
    }
  ],
  exercises: [
    {
      prompt: 'راجع المشروع الكامل أعلاه وفق قائمة الممارسات الجيدة: تأكد من وجود meta charset وviewport في head (غير ظاهرين هنا لأن المثال يركّز على body)، ثم أضف قسم "من أنا" قصيرًا بين fin-hero وfin-skills.',
      solution: `<section class="fin-about">
  <h2>من أنا</h2>
  <p>أدرس تطوير الويب منذ 3 أشهر، وأسعى لبناء مسيرة مهنية في هذا المجال.</p>
</section>

<style>
.fin-about{ text-align:center; padding:40px 20px; }
</style>`
    }
  ],
  quiz: [
    { q: 'ما المبدأ الذي طُبّق في media query الخاص بهذا المشروع؟', options: ['Desktop First', 'Mobile First', 'لا يوجد مبدأ معيّن'], correct: 1 },
    { q: 'أي تقنيتين اجتمعتا في قسم fin-work وfin-skills؟', options: ['Flexbox وTable', 'Grid وResponsive Design', 'Forms وAnimations'], correct: 1 },
    { q: 'ما آخر خطوة يُستحسن القيام بها بعد إكمال أي مشروع؟', options: ['حذف الكود', 'مراجعته وفق معايير الممارسات الجيدة قبل النشر', 'تجاهل الوصولية لتوفير الوقت'], correct: 1 }
  ],
  summary: 'هذا المشروع الختامي يجمع كل ما تعلمته: هيكلة دلالية، Flexbox، Grid، Transitions، وتصميم متجاوب Mobile First كامل. أنجزت الآن مسارًا متكاملاً من أول وسم HTML إلى موقع احترافي جاهز — تهانينا، ولا تنسَ شهادتك!'
}

};
