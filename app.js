/*
  quick-preview/app.js — الشاشة السريعة: المكان الأول، وبعده المادة.
  كل اسم منتج وتخفيف وتحذير واستخدام هنا منقول حرفياً من assets/js/data.js
  في نفس الموقع. مفيش رقم أو تركيز أو اسم منتج مكتوب بالإيد في الملف ده.
  الحلقات من videos-preview/ وتتحمّل بس لما المستخدم يدوس.
*/
(function () {
  'use strict';

  var NAMES = {"ep11":"10-ep11.bin","ep9":"11-ep9.bin","ep6":"115-ep6.bin","ep18":"12-ep18.bin","ep17":"13-ep17.bin","ep16":"14-ep16.bin","ep25":"14-ep25.bin","ep15":"15-ep15.bin","ep21":"16-ep21.bin","ep8":"29-ep8.bin","ep2":"17-ep2.bin","ep19":"19-ep19.bin","ep10":"2-ep10.bin","ep5":"2-ep5.bin","ep24":"20-ep24.bin","ep20":"22-ep20.bin","ep4":"22-ep4.bin","ep7":"23-ep7.bin","ep26":"24-ep26.bin","ep23":"26-ep23.bin","ep22":"27-ep22.bin","ep13":"5-ep13.bin","ep1":"7-ep1.bin","ep12":"7-ep12.bin","ep14":"9-ep14.bin","ep3":"96-ep3.bin"};

  /* رقم الحلقة -> عنوانها وموضع غلافها في صورة البوسترات (من videos-preview/index.html) */
  var EP = {"6":{"t":"نضّف الأول وبعدين طهّر","p":"0% 20%"},"7":{"t":"خلط المنتجات ممنوع","p":"25% 20%"},"9":{"t":"الخلطة السرية","p":"75% 20%"},"15":{"t":"عبوة منظف جنب الأكل","p":"100% 40%"},"17":{"t":"مطهّر بعد الغسيل مش بدله","p":"25% 60%"},"19":{"t":"مزيل الأملاح والكلور","p":"75% 60%"},"20":{"t":"بقع الشاي والقهوة","p":"100% 60%"},"21":{"t":"منتج محتاج تخفيف","p":"0% 80%"},"18":{"t":"ابدأ بالمقطع والفرشاة","p":"50% 60%"},"22":{"t":"رتّب خطوات الجريلا","p":"25% 80%"},"23":{"t":"افصل الكهرباء أو الغاز الأول","p":"50% 80%"},"24":{"t":"الماء بعيد عن لوحة التحكم","p":"75% 80%"},"25":{"t":"لبس الوقاية للفرن","p":"100% 80%"},"26":{"t":"رتّب خطوات الفرن","p":"0% 100%"},"1":{"t":"الفوطة بعد التطهير","p":"0% 0%"},"2":{"t":"لوح الفراخ النية والسلطة","p":"25% 0%"},"3":{"t":"شيل البقايا قبل الغسيل","p":"50% 0%"},"4":{"t":"استلام الطلبية","p":"75% 0%"},"5":{"t":"تسليم الوردية","p":"100% 0%"},"8":{"t":"الحلة اللي لمست مكسرات","p":"50% 20%"},"10":{"t":"فوطة واحدة لكل حاجة","p":"100% 20%"},"11":{"t":"البوفيه والإيد المجردة","p":"0% 40%"},"12":{"t":"القفاز مش بديل غسيل الإيدين","p":"25% 40%"},"13":{"t":"كوب وقع على الأرض","p":"50% 40%"},"14":{"t":"ماكينة الأطباق وقفت","p":"75% 40%"},"16":{"t":"حساسية الفول السوداني","p":"0% 60%"}};

  /* المنتجات: الاسم، الوصف، التخفيف، ملاحظة التخفيف، التحذير، الوقاية */
  var P = {"1":{"n":"سوليد باور اكس ال","e":"SOLID POWER XL","d":"منظف غسالات الأطباق الصلبة (أوتوماتيك)","dil":"جرعة تلقائية عبر Dispenser الغسالة — اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"لا يخفف يدوياً — Dispenser الغسالة فقط","hz":"قلوي قوي — حروق الجلد والعين عند التركيز العالي","ppe":["قفازات مطاط","نظارة واقية"],"dg":"high"},"2":{"n":"سوليد برييلنس","e":"SOLID BRILLIANCE","d":"مجفف غسالات الأطباق الصلبة","dil":"تلقائي عبر Dispenser الغسالة","note":"لا يخفف يدوياً","hz":"مهيج للجلد والعين","ppe":["قفازات","نظارة"],"dg":"med"},"3":{"n":"سوليتير","e":"SOLITAIRE","d":"مادة الغسيل اليدوي للأواني","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"مناسب للاستخدام اليدوي المباشر","hz":"مهيج للجلد والعين في العبوة المركزة","ppe":["قفازات"],"dg":"med"},"4":{"n":"سيلفر باور","e":"SOLID SILVER POWER","d":"مادة نقع أدوات المائدة (السيلفر)","dil":"حسب تعليمات الجهاز في حوض النقع","note":"يستخدم في حوض النقع","hz":"مهيج معتدل","ppe":["قفازات","نظارة","تهوية"],"dg":"med"},"5":{"n":"سوبر ترامب","e":"SUPER TRUMP","d":"منظف غسالات الأطباق السائلة","dil":"يُضخ تلقائياً عبر الجهاز","note":"لا يُستخدم يدوياً — قلوي قوي جداً","hz":"قلوي قوي — خطر حروق","ppe":["قفازات مطاط","نظارة","ملابس واقية"],"dg":"high"},"6":{"n":"رينز دراي","e":"RINSE DRY","d":"مجفف غسالات الأطباق السائلة","dil":"يُجرع تلقائياً عبر الغسالة","note":"لا يخفف يدوياً","hz":"مهيج معتدل للجلد والعين","ppe":["قفازات","نظارة"],"dg":"med"},"7":{"n":"أواسيس 146","e":"OASIS 146","d":"مطهر أسطح متعدد الأغراض","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"150–400 ppm بشرائط قياس (رقم سامي؛ ورقة المورد كانت 200–400 وسامي قال إنها غلطة طباعة) — حسب ملصق العبوة وخطة المكان","hz":"⛔ العبوة المركزة كاوية — حروق للجلد والعين","ppe":["قفازات","نظارة"],"dg":"high"},"8":{"n":"أواسيس 137","e":"OASIS 137","d":"منظف متعدد الأغراض","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"التخفيف حسب ملصق العبوة ونوع الاستخدام","hz":"مهيج للعين في العبوة المركزة","ppe":["قفازات"],"dg":"med"},"9":{"n":"سانيكلور","e":"SANICHLOR","d":"مطهر الخضروات والفاكهة (أقراص)","dil":"قرص واحد لكل 5 لتر ماء = 100 ppm — اترك الخضار والفاكهة 5 دقائق ثم اشطفها","note":"الجرعة من ورقة استخدام المورد (إيكولاب) وأكدها سامي، ومش من جدول النشرة الأوروبية القديم. تُتابَع بالتركيز 100 ppm — حسب ملصق العبوة وخطة المكان. اشطف الخضار بماء شرب بعد الغسيل","hz":"⛔ لا تخلطه مع مواد حمضية أو أمونيا أو أي منتج آخر — غاز سام","ppe":["قفازات","تهوية جيدة"],"dg":"med"},"10":{"n":"إنفورس","e":"ENFORCE","d":"منظف الأرضيات","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"التخفيف حسب ملصق العبوة","hz":"⛔ كاوي ويحتوي كلور (هيبوكلوريت) — لا تخلطه مع أحماض أو أمونيا — الأرضية زلقة أثناء الاستخدام","ppe":["قفازات","نظارة","حذاء مقاوم"],"dg":"high"},"11":{"n":"لايم أواي إكسترا","e":"LIME-AWAY EXTRA","d":"مزيل الأملاح والترسبات الكلسية","dil":"حسب شدة الترسبات — راجع ملصق المنتج","note":"⛔ حمضي قوي — لا تخلطه مع الكلور أبداً","hz":"⛔ حمضي قوي — حروق شديدة. لا تخلطه مع الكلور","ppe":["قفازات سميكة","نظارة","ملابس واقية","تهوية كافية"],"dg":"high"},"12":{"n":"جريس ستريب بلاس","e":"GREASESTRIP PLUS","d":"مزيل الشحوم القوي للأفران والجريلات","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"التخفيف حسب ملصق العبوة","hz":"⛔ قلوي كاوي — حروق للجلد وضرر دائم للعين","ppe":["قفازات سميكة","نظارة","أكمام طويلة","تهوية جيدة"],"dg":"high"},"13":{"n":"أنتي باكتيريال كلين أند سموث","e":"AB CLEAN & SMOOTH","d":"صابون اليد المضاد للبكتيريا","dil":"جاهز للاستخدام — بدون تخفيف","note":"يُوضع على اليدين مباشرة","hz":"آمن — مهيج طفيف للعين فقط","ppe":["لا يحتاج PPE"],"dg":"low"},"14":{"n":"أنستانت هاند سانيتايزر","e":"INSTANT HAND SANITIZER","d":"معقم اليدين الفوري","dil":"جاهز للاستخدام — بدون شطف","note":"افرك اليدين حتى يجف تلقائياً","hz":"⚠️ قابل للاشتعال — بعيداً عن النار والحرارة","ppe":["لا يحتاج PPE"],"dg":"low"},"15":{"n":"ديكاربونايزر","e":"DECARBONIZER MXP","d":"مادة نقع الأواني المحروقة","dil":"يُخفف في حوض النقع حسب التعليمات","note":"لا يُستخدم مباشرة بدون تخفيف","hz":"خطر عالٍ — يُسبب حروق كيميائية","ppe":["قفازات سميكة","نظارة","تهوية"],"dg":"high"},"16":{"n":"ايكوكلين تاب","e":"ECO CLIN TABS","d":"منظف ماكينات غسيل الأكواب (أقراص)","dil":"حسب تعليمات الجهاز وملصق العبوة","note":"⚠️ لا تلمس الأقراص بيدين مبللتين","hz":"مهيج للعين في العبوة المركزة","ppe":["قفازات","نظارة"],"dg":"med"},"17":{"n":"كروومول","e":"CHROMOL","d":"ملمع الاستانلس ستيل","dil":"مباشر بدون تخفيف — امسح بقطعة ناعمة","note":"نظّف السطح بالمنظف متعدد الأغراض أولاً، ورش المادة على القماشة أو السطح، ولمّع في اتجاه تكوين الستانلس (with the grain) ولا تشطف بعدها — حسب ملصق العبوة وخطة المكان","hz":"آمن نسبياً — تجنب استنشاق البخار","ppe":["قفازات خفيفة"],"dg":"low"},"18":{"n":"ديب إت إكس بي","e":"DIP-IT XP","d":"مزيل بقع الشاي والقهوة","dil":"ملعقتان كبيرتان (30 جم) لكل 4 لتر ماء بدرجة 60–70°م","note":"انقع الأطباق والأكواب حتى زوال البقع ثم اشطف جيداً أو أدخلها دورة غسالة كاملة. 60–70°م ماء ساخن: انتبه للقفازات وللرذاذ — حسب ملصق العبوة وخطة المكان","hz":"⛔ كاوي في العبوة المركزة — ضرر دائم للعين وحروق للجلد","ppe":["قفازات","نظارة"],"dg":"high"},"19":{"n":"مايكرو كوات","e":"MIKRO QUAT","d":"مطهر ومزيل الروائح الكريهة","dil":"اتبع ملصق العبوة وخطة النظافة المعتمدة بالفندق","note":"للأرضيات والحوائط والأسطح بعد تنظيفها (مش للبالوعات): رش بالبخاخ أو جهاز الحقن، اتركه 10 دقائق للتفاعل ثم امسحه بالمساحة — حسب ملصق العبوة وخطة المكان","hz":"⛔ كاوي في العبوة المركزة — ضرر دائم للعين وحروق للجلد","ppe":["قفازات","نظارة"],"dg":"high"},"20":{"n":"باثوايز","e":"PATHWAYS","d":"معالج مياه الصرف الصحي","dil":"حسب التعليمات — يُصب مباشرة في البالوعة","note":"يُستخدم دورياً للصيانة الوقائية","hz":"آمن — منتج بيولوجي طبيعي","ppe":["قفازات"],"dg":"low"}};

  var ICONS = {"dishes":"<circle cx=\"12\" cy=\"12\" r=\"8.2\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\"/>","handwash":"<circle cx=\"9\" cy=\"10.5\" r=\"4.2\"/><circle cx=\"16.6\" cy=\"7.6\" r=\"2.4\"/><circle cx=\"16.2\" cy=\"16.4\" r=\"3\"/>","cups":"<path d=\"M5 7.5h10.5V13a5 5 0 0 1-5 5h-.5a5 5 0 0 1-5-5z\"/><path d=\"M15.5 9.5h1.8a2.6 2.6 0 0 1 0 5.2h-1.8\"/>","veg":"<path d=\"M4.2 20.2C3.6 12 9.4 5.4 20 4.2c1.1 10.6-5.5 16.4-13.7 15.8z\"/><path d=\"M4.6 19.8c3.4-5 7.2-8.2 11.6-10.4\"/>","grill":"<path d=\"M12 3.2c2.9 3.6 4.9 5.7 4.9 8.6a4.9 4.9 0 0 1-9.8 0c0-1.9 1-3.4 1.9-4.8.5 1 1 1.9 2 2.5-.1-2.4.6-4.4 1-6.3z\"/><path d=\"M9.5 20.5h5\"/>","burnt":"<path d=\"M4.5 10.5h15V15a4.5 4.5 0 0 1-4.5 4.5H9A4.5 4.5 0 0 1 4.5 15z\"/><path d=\"M3 10.5h18\"/><path d=\"M8.6 6.4 7.6 3.8M15.4 6.4l1-2.6\"/>","surfaces":"<path d=\"M9 8.4h6.2v10.2a2 2 0 0 1-2 2h-2.2a2 2 0 0 1-2-2z\"/><path d=\"M9 8.4V6.2h4.2V4\"/><path d=\"M17.2 6.2h3.3M17.2 9.4h3.3\"/>","floor":"<rect x=\"3.6\" y=\"3.6\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"13.4\" y=\"3.6\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"3.6\" y=\"13.4\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"13.4\" y=\"13.4\" width=\"7\" height=\"7\" rx=\"1.4\"/>","hands":"<path d=\"M7.4 12.8V6.6a1.6 1.6 0 0 1 3.2 0v4.6\"/><path d=\"M10.6 11.2V4.6a1.6 1.6 0 0 1 3.2 0v6.6\"/><path d=\"M13.8 11.2V7a1.6 1.6 0 0 1 3.2 0v7.6a5.4 5.4 0 0 1-5.4 5.4h-1a4.6 4.6 0 0 1-4.6-4.6v-2.8l1.4 1.4\"/>","drain":"<circle cx=\"12\" cy=\"12\" r=\"8.2\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\"/><path d=\"M12 3.8v3.4M12 16.8v3.4M3.8 12h3.4M16.8 12h3.4\"/>","descale":"<path d=\"M12 3.2c3.9 4.9 5.8 7.4 5.8 9.8a5.8 5.8 0 0 1-11.6 0c0-2.4 1.9-4.9 5.8-9.8z\"/><path d=\"M9.6 13.4a2.6 2.6 0 0 0 2.6 2.6\"/>","steel":"<path d=\"M12 3.2 13.8 8.6 19.2 10.4 13.8 12.2 12 17.6 10.2 12.2 4.8 10.4 10.2 8.6z\"/><path d=\"M18.4 17.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z\"/>","silver":"<path d=\"M8.2 3v7.4a2.2 2.2 0 0 0 4.4 0V3\"/><path d=\"M10.4 10.4V21\"/><path d=\"M16.4 3c-1.6 1.6-2.2 3.2-2.2 5.2s.6 3 2.2 3V21\"/>","book":"<path d=\"M4.5 5.2A2 2 0 0 1 6.5 3.2H19v15.4H6.5a2 2 0 0 0-2 2z\"/><path d=\"M4.5 20.6V5.2\"/><path d=\"M8.4 7.6h6.6\"/>","check":"<circle cx=\"12\" cy=\"12\" r=\"8.4\"/><path d=\"M8.4 12.2l2.6 2.6 4.8-5\"/>","play":"<circle cx=\"12\" cy=\"12\" r=\"8.4\"/><path d=\"M10.2 8.6l5 3.4-5 3.4z\"/>"};

  var SURFACES = [{"k":"dishes","ic":"dishes","label":"الأطباق والماكينة","p":1,"also":[5,6,2],"mis":"الاعتماد على مادة الشطف كأنها بتطهّر أو بتغني عن تصفية الأدوات.","eps":[3,14]},{"k":"handwash","ic":"handwash","label":"غسيل الأواني باليد","p":3,"also":[7],"mis":"الاستمرار في مية غسيل اتعكرت واتملت بقايا.","eps":[1]},{"k":"cups","ic":"cups","label":"الكؤوس والفناجين","p":18,"also":[16],"mis":"غسل الأكواب مع الأطباق المليانه دهون في نفس المية.","eps":[20,13]},{"k":"veg","ic":"veg","label":"الخضار والفاكهة","p":9,"also":[],"mis":"تخلط المنتجات مع بعض، أو تنسى الشطف بماء شرب بعد التطهير.","eps":[7]},{"k":"grill","ic":"grill","label":"الجريل والفرن","p":12,"also":[],"mis":"تبدأ بالكيماوي قبل ما تشيل الدهن والبقايا بالمقطع والفرشاة.","eps":[18,23]},{"k":"burnt","ic":"burnt","label":"أواني محروقة","p":15,"also":[],"mis":"تستخدمه على طول من غير تخفيف في حوض النقع.","eps":[21]},{"k":"surfaces","ic":"surfaces","label":"الأسطح وأحواض التحضير","p":8,"also":[7],"mis":"الاكتفاء برشة مطهر على سطح متسخ.","eps":[6,1]},{"k":"floor","ic":"floor","label":"الأرضيات","p":10,"also":[19],"mis":"مسح المطهر فورًا قبل ما يعدّي زمن التلامس المكتوب على ملصقه.","eps":[17]},{"k":"hands","ic":"hands","label":"اليدين","p":13,"also":[14],"mis":"القفاز مش بديل غسيل الإيدين.","eps":[12]},{"k":"drain","ic":"drain","label":"البالوعات والروائح","p":20,"also":[],"mis":"تحط مطهر الأسطح في البالوعة — البالوعة ليها منتجها.","eps":[]},{"k":"descale","ic":"descale","label":"الأملاح والترسبات","p":11,"also":[],"mis":"تخلط مزيل الأملاح مع أي منتج فيه كلور.","eps":[19]},{"k":"steel","ic":"steel","label":"الاستانلس ستيل","p":17,"also":[8],"mis":"تمسح عكس اتجاه تكوين الاستانلس، أو تشطف بعد التلميع.","eps":[]},{"k":"silver","ic":"silver","label":"السيلفر وأدوات المائدة","p":4,"also":[],"mis":"","alert":"الدليل مبيلاقيش للمادة دي غلطة محددة — الطريقة هي تعليمات الجهاز في حوض النقع.","eps":[]}];

  var grid = document.getElementById('grid');
  var panel = document.getElementById('panel');
  var current = null;

  function h(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (txt != null) { n.textContent = txt; }
    return n;
  }

  function icon(name, cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.6');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    if (cls) { s.setAttribute('class', cls); }
    s.innerHTML = ICONS[name] || '';
    return s;
  }

  function productCard(pid, primary) {
    var p = P[pid];
    var box = h('div', primary ? 'card card--prod' : 'also__row');
    var head = h('div', 'prod');
    head.appendChild(h('b', null, p.n));
    head.appendChild(h('span', 'prod__en', p.e));
    box.appendChild(head);
    box.appendChild(h('p', primary ? 'prod__use' : 'also__use', p.d));
    if (!primary) {
      box.appendChild(h('p', 'also__dil', p.dil));
      box.appendChild(h('p', 'also__hz', p.hz));
    }
    return box;
  }

  function videoBlock(ep) {
    var e = EP[String(ep)];
    var wrap = h('div', 'vid');
    var frame = h('div', 'vid__frame');
    frame.style.backgroundImage = 'url(videos-preview/5-posters.jpg)';
    frame.style.backgroundSize = '500% 600%';
    frame.style.backgroundPosition = e.p;
    var v = document.createElement('video');
    v.setAttribute('playsinline', '');
    v.setAttribute('preload', 'none');
    v.controls = false;
    var b = h('button', 'vid__play');
    b.type = 'button';
    var ic = icon('play', 'vid__ico');
    b.appendChild(ic);
    b.appendChild(h('span', 'vid__txt', 'الحلقة ' + ep + ' — ' + e.t));
    frame.appendChild(v);
    frame.appendChild(b);
    wrap.appendChild(frame);

    b.addEventListener('click', function () {
      if (v.dataset.ready) { v.play(); return; }
      b.disabled = true;
      b.querySelector('.vid__txt').textContent = 'بتحمّل…';
      fetch('videos-preview/' + NAMES['ep' + ep])
        .then(function (r) { if (!r.ok) { throw new Error('http ' + r.status); } return r.arrayBuffer(); })
        .then(function (buf) {
          v.src = URL.createObjectURL(new Blob([buf], { type: 'video/mp4' }));
          frame.style.backgroundImage = 'none';
          v.dataset.ready = '1';
          v.controls = true;
          if (b.parentNode) { b.parentNode.removeChild(b); }
          v.play();
        })
        .catch(function () {
          b.disabled = false;
          b.querySelector('.vid__txt').textContent = 'الحلقة مش رجعت — افتح صفحة الفيديوهات';
        });
    });
    return wrap;
  }

  function render(key) {
    var s = null, i;
    for (i = 0; i < SURFACES.length; i++) { if (SURFACES[i].k === key) { s = SURFACES[i]; } }
    if (!s) { return; }

    while (panel.firstChild) { panel.removeChild(panel.firstChild); }

    var top = h('div', 'panel__top');
    top.appendChild(icon(s.ic, 'panel__ico'));
    var tt = h('div', 'panel__t');
    tt.appendChild(h('h2', null, s.label));
    tt.appendChild(h('p', 'panel__s', 'المادة المطابقة في الدليل'));
    top.appendChild(tt);
    var x = h('button', 'panel__x', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', 'اقفل');
    x.addEventListener('click', function () { close(); });
    top.appendChild(x);
    panel.appendChild(top);

    panel.appendChild(productCard(s.p, true));

    var p = P[s.p];

    var dil = h('div', 'card');
    dil.appendChild(h('h3', 'lbl', 'الجرعة والتخفيف'));
    dil.appendChild(h('p', 'dil', p.dil));
    if (p.note && p.note !== p.dil) { dil.appendChild(h('p', 'note', p.note)); }
    panel.appendChild(dil);

    var warn = h('div', 'card ' + (p.dg === 'high' ? 'card--warn' : (p.dg === 'med' ? 'card--med' : 'card--ok')));
    warn.appendChild(h('h3', 'lbl', 'التحذير'));
    warn.appendChild(h('p', 'hz', p.hz));
    if (p.ppe && p.ppe.length) {
      var ppe = h('div', 'ppe');
      p.ppe.forEach(function (t) { ppe.appendChild(h('span', null, t)); });
      warn.appendChild(ppe);
    }
    panel.appendChild(warn);

    var mis = h('div', 'card card--mis');
    mis.appendChild(h('h3', 'lbl', 'الغلط الشائع'));
    if (s.mis) { mis.appendChild(h('p', 'mis', s.mis)); }
    if (s.alert) { mis.appendChild(h('p', 'alert', s.alert)); }
    if (s.eps && s.eps.length) {
      var vids = h('div', 'vids');
      s.eps.forEach(function (e) { vids.appendChild(videoBlock(e)); });
      mis.appendChild(vids);
    }
    panel.appendChild(mis);

    if (s.also && s.also.length) {
      var also = h('div', 'card card--also');
      also.appendChild(h('h3', 'lbl', 'ومعاه في نفس المكان'));
      s.also.forEach(function (pid) { also.appendChild(productCard(pid, false)); });
      panel.appendChild(also);
    }

    var more = h('a', 'more', 'كل تفاصيل المادة في الدليل ↗');
    more.href = 'classic/index.html#chemicals';
    panel.appendChild(more);

    panel.hidden = false;
    Array.prototype.forEach.call(grid.querySelectorAll('.tile'), function (b) {
      var on = b.dataset.key === key;
      b.classList.toggle('tile--on', on);
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    current = key;
  }

  function close() {
    panel.hidden = true;
    while (panel.firstChild) { panel.removeChild(panel.firstChild); }
    Array.prototype.forEach.call(grid.querySelectorAll('.tile'), function (b) {
      b.classList.remove('tile--on');
      b.setAttribute('aria-expanded', 'false');
    });
    current = null;
  }

  SURFACES.forEach(function (s) {
    var b = h('button', 'tile');
    b.type = 'button';
    b.dataset.key = s.k;
    b.setAttribute('aria-expanded', 'false');
    var ico = icon(s.ic, 'tile__ico');
    b.appendChild(ico);
    b.appendChild(h('span', 'tile__lb', s.label));
    b.addEventListener('click', function () {
      if (current === s.k) { close(); return; }
      render(s.k);
      window.requestAnimationFrame(function () {
        /* ننقل الفوكس لعنوان النتيجة قبل ما نحرّك الشاشة، عشان المتصفح
           ميرجّعش الشاشة تاني للزرار اللي اتلمس */
        var head = panel.querySelector('h2');
        if (head) {
          head.setAttribute('tabindex', '-1');
          head.focus({ preventScroll: true });
        }
        var y = panel.getBoundingClientRect().top + window.pageYOffset - 8;
        if (Math.abs(window.pageYOffset - y) > 40) {
          window.scrollTo({ top: y, behavior: 'auto' });
        }
      });
    });
    grid.appendChild(b);
  });

  /* رابط مباشر لمكان معيّن: quick-preview/#grill */
  function fromHash() {
    var k = (location.hash || '').replace(/^#/, '');
    if (!k) { return; }
    for (var i = 0; i < SURFACES.length; i++) {
      if (SURFACES[i].k === k) { render(k); return; }
    }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();


/* Keep legacy full-guide links working from the surface-first home. */
(function () {
  var LEGACY_VIEWS = ['dashboard', 'chemicals', 'education', 'safety', 'ai', 'settings'];

  function routeLegacyView() {
    var hash = (location.hash || '').replace(/^#/, '');
    var view = hash.split('?')[0];
    if (LEGACY_VIEWS.indexOf(view) === -1) { return; }
    location.replace('classic/index.html#' + hash);
  }

  window.addEventListener('hashchange', routeLegacyView);
  routeLegacyView();
})();
