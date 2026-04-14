// ===== Sign Language Library =====

// Arabic alphabet with sign language hand shapes (SVG-based)
const letters = [
  { id:'alef',  label:'أ', name:'ألف',   hand:'✋', desc:'اليد مفتوحة مع رفع الإبهام لأعلى', tip:'الإبهام مرفوع والأصابع الأربعة مضمومة' },
  { id:'ba',    label:'ب', name:'باء',   hand:'☝️', desc:'السبابة مرفوعة والأصابع الأخرى مطوية', tip:'السبابة تشير لأعلى بشكل مستقيم' },
  { id:'ta',    label:'ت', name:'تاء',   hand:'✌️', desc:'السبابة والوسطى مرفوعتان', tip:'إشارة النصر مع ضم الأصابع الأخرى' },
  { id:'tha',   label:'ث', name:'ثاء',   hand:'🤟', desc:'الإبهام والسبابة والخنصر مرفوعة', tip:'ثلاثة أصابع ممتدة بشكل متباعد' },
  { id:'jeem',  label:'ج', name:'جيم',   hand:'🤙', desc:'الإبهام والخنصر ممتدان', tip:'شكل الهاتف - الإبهام والخنصر فقط' },
  { id:'ha',    label:'ح', name:'حاء',   hand:'🖐️', desc:'الكف مفتوحة بالكامل للأمام', tip:'جميع الأصابع ممتدة ومتباعدة' },
  { id:'kha',   label:'خ', name:'خاء',   hand:'👌', desc:'الإبهام والسبابة يشكلان دائرة', tip:'باقي الأصابع ممتدة للأعلى' },
  { id:'dal',   label:'د', name:'دال',   hand:'👆', desc:'السبابة تشير لأعلى مع انحناء طفيف', tip:'السبابة منحنية قليلاً للأمام' },
  { id:'thal',  label:'ذ', name:'ذال',   hand:'🤞', desc:'السبابة والوسطى متشابكتان', tip:'الأصابع متقاطعة مع رفعهما' },
  { id:'ra',    label:'ر', name:'راء',   hand:'🤘', desc:'السبابة والخنصر مرفوعان', tip:'شكل القرون - السبابة والخنصر فقط' },
  { id:'zay',   label:'ز', name:'زاي',   hand:'🤙', desc:'الإبهام والخنصر مع إمالة اليد', tip:'نفس الخنصر مع إمالة المعصم' },
  { id:'seen',  label:'س', name:'سين',   hand:'🖖', desc:'الأصابع الأربعة مرفوعة مع فصل الوسطى', tip:'فصل بين السبابة والوسطى والبنصر والخنصر' },
  { id:'sheen', label:'ش', name:'شين',   hand:'🤚', desc:'الكف مفتوحة مع تحريك الأصابع', tip:'الكف للأمام مع تموج الأصابع' },
  { id:'sad',   label:'ص', name:'صاد',   hand:'👊', desc:'القبضة المغلقة', tip:'جميع الأصابع مطوية بإحكام' },
  { id:'dad',   label:'ض', name:'ضاد',   hand:'✊', desc:'القبضة مع إبراز المفاصل', tip:'القبضة المشدودة مع ظهور المفاصل' },
  { id:'ta2',   label:'ط', name:'طاء',   hand:'🤜', desc:'القبضة مع توجيه المفاصل للأمام', tip:'القبضة موجهة للأمام' },
  { id:'dha',   label:'ظ', name:'ظاء',   hand:'🤛', desc:'القبضة موجهة للجانب', tip:'القبضة مع توجيه الإبهام للأعلى' },
  { id:'ain',   label:'ع', name:'عين',   hand:'🖐️', desc:'الكف مفتوحة مع ثني الأصابع قليلاً', tip:'الأصابع منحنية قليلاً كالمخلب' },
  { id:'ghain', label:'غ', name:'غين',   hand:'🤏', desc:'الإبهام والسبابة يشكلان قرصاً صغيراً', tip:'كأنك تمسك شيئاً صغيراً جداً' },
  { id:'fa',    label:'ف', name:'فاء',   hand:'👋', desc:'الكف مفتوحة مع تحريكها للأمام', tip:'تلويحة الكف للأمام' },
  { id:'qaf',   label:'ق', name:'قاف',   hand:'🤙', desc:'الإبهام والخنصر مع ثني الأصابع الأخرى', tip:'الإبهام والخنصر ممتدان والباقي مطوي' },
  { id:'kaf',   label:'ك', name:'كاف',   hand:'👍', desc:'الإبهام مرفوع والأصابع مطوية', tip:'إشارة الموافقة الكلاسيكية' },
  { id:'lam',   label:'ل', name:'لام',   hand:'🤙', desc:'الإبهام والخنصر مع إمالة اليد للجانب', tip:'شكل حرف L بالإبهام والسبابة' },
  { id:'meem',  label:'م', name:'ميم',   hand:'✊', desc:'القبضة مع ظهور الإبهام من الجانب', tip:'القبضة مع الإبهام بين الأصابع' },
  { id:'noon',  label:'ن', name:'نون',   hand:'🤞', desc:'السبابة والوسطى مرفوعتان ومتقاربتان', tip:'الأصابع مضمومة معاً للأعلى' },
  { id:'ha2',   label:'ه', name:'هاء',   hand:'🖐️', desc:'الكف مفتوحة مع فصل الأصابع', tip:'الكف للأمام مع تباعد الأصابع' },
  { id:'waw',   label:'و', name:'واو',   hand:'👌', desc:'دائرة الإبهام والسبابة مع إمالة', tip:'إشارة OK مع إمالة المعصم' },
  { id:'ya',    label:'ي', name:'ياء',   hand:'🤙', desc:'الإبهام والخنصر مع تحريك اليد', tip:'شكل Y - الإبهام والخنصر ممتدان' },
];

const words = [
  { id:'hello',    label:'مرحباً',      hand:'👋', category:'تحيات',    desc:'تلويح الكف للأمام والخلف', tip:'حرك يدك يميناً ويساراً بلطف' },
  { id:'thanks',   label:'شكراً',       hand:'🙏', category:'تحيات',    desc:'ضم الكفين معاً أمام الصدر', tip:'الكفان متلاصقتان كالدعاء' },
  { id:'yes',      label:'نعم',         hand:'👍', category:'أساسيات',  desc:'الإبهام لأعلى', tip:'إشارة الموافقة' },
  { id:'no',       label:'لا',          hand:'👎', category:'أساسيات',  desc:'الإبهام لأسفل', tip:'إشارة الرفض' },
  { id:'help',     label:'مساعدة',      hand:'🤝', category:'أساسيات',  desc:'مصافحة اليدين', tip:'اليدان تتصافحان' },
  { id:'water',    label:'ماء',         hand:'💧', category:'احتياجات', desc:'السبابة تلمس الشفة السفلى', tip:'حركة الشرب' },
  { id:'food',     label:'طعام',        hand:'🍽️', category:'احتياجات', desc:'الأصابع تتجه نحو الفم', tip:'حركة الأكل' },
  { id:'doctor',   label:'طبيب',        hand:'🏥', category:'صحة',      desc:'حرف D على المعصم', tip:'السبابة تلمس النبض' },
  { id:'pain',     label:'ألم',         hand:'😣', category:'صحة',      desc:'القبضتان تضغطان على بعض', tip:'الضغط يعبر عن الألم' },
  { id:'family',   label:'عائلة',       hand:'👨‍👩‍👧‍👦', category:'اجتماعي', desc:'الكفان تشكلان دائرة', tip:'الدائرة ترمز للتجمع' },
  { id:'love',     label:'أحبك',        hand:'🤟', category:'مشاعر',    desc:'الإبهام والسبابة والخنصر ممتدة', tip:'إشارة الحب العالمية' },
  { id:'sorry',    label:'آسف',         hand:'✊', category:'مشاعر',    desc:'القبضة تدور على الصدر', tip:'دوران دائري على منطقة القلب' },
  { id:'good',     label:'جيد',         hand:'👍', category:'مشاعر',    desc:'الإبهام لأعلى مع ابتسامة', tip:'إشارة الموافقة مع تعبير إيجابي' },
  { id:'bad',      label:'سيء',         hand:'👎', category:'مشاعر',    desc:'الإبهام لأسفل', tip:'عكس إشارة الجيد' },
  { id:'school',   label:'مدرسة',       hand:'📚', category:'تعليم',    desc:'الكفان تتصفحان كتاباً', tip:'حركة قلب صفحات الكتاب' },
  { id:'work',     label:'عمل',         hand:'💼', category:'عمل',      desc:'القبضتان تتحركان للأمام', tip:'حركة العمل والإنجاز' },
  { id:'home',     label:'بيت',         hand:'🏠', category:'أماكن',    desc:'الكفان تشكلان سقفاً مثلثاً', tip:'الأصابع تلتقي لتشكل المثلث' },
  { id:'hospital', label:'مستشفى',      hand:'🏥', category:'أماكن',    desc:'حرف H على الكتف', tip:'السبابة والوسطى على الكتف' },
  { id:'police',   label:'شرطة',        hand:'👮', category:'أماكن',    desc:'الكف تلمس الكتف', tip:'إشارة الشارة على الكتف' },
  { id:'morning',  label:'صباح الخير',  hand:'🌅', category:'تحيات',    desc:'اليد ترتفع من الأسفل للأعلى', tip:'حركة شروق الشمس' },
  { id:'night',    label:'مساء الخير',  hand:'🌙', category:'تحيات',    desc:'اليد تنزل من الأعلى للأسفل', tip:'حركة غروب الشمس' },
  { id:'please',   label:'من فضلك',     hand:'🙏', category:'أساسيات',  desc:'الكفان مضمومتان مع إمالة', tip:'الكفان معاً مع الانحناء قليلاً' },
  { id:'understand',label:'أفهم',       hand:'💡', category:'أساسيات',  desc:'السبابة تلمس الجبهة', tip:'الإشارة للعقل' },
  { id:'repeat',   label:'أعد',         hand:'🔄', category:'أساسيات',  desc:'السبابة تدور في دائرة', tip:'حركة دائرية للأمام' },
];

const phrases = [
  { id:'p1', label:'كيف حالك؟',          hand:'🤔', category:'تحيات',    desc:'السبابة تشير للشخص ثم إشارة الجيد', tip:'اجمع إشارة "أنت" مع إشارة "جيد"' },
  { id:'p2', label:'اسمي ...',           hand:'👤', category:'تعريف',    desc:'السبابة تلمس الصدر', tip:'الإشارة للنفس ثم تهجئة الاسم' },
  { id:'p3', label:'أنا بحاجة للمساعدة', hand:'🆘', category:'طوارئ',    desc:'رفع اليدين مع إشارة الاستغاثة', tip:'اليدان مرفوعتان مع تحريكهما' },
  { id:'p4', label:'أين الحمام؟',        hand:'🚻', category:'احتياجات', desc:'السبابة تشير للأمام مع إشارة السؤال', tip:'إشارة السؤال مع الإشارة للاتجاه' },
  { id:'p5', label:'أنا أصم',            hand:'👂', category:'تعريف',    desc:'السبابة تلمس الأذن ثم الفم', tip:'الإشارة للأذن ثم الفم تعني الصمم' },
  { id:'p6', label:'هل تتكلم لغة الإشارة؟', hand:'🤟', category:'تواصل', desc:'إشارة الكلام مع إشارة الإشارة', tip:'اجمع إشارة "تكلم" مع إشارة "يد"' },
  { id:'p7', label:'أحتاج طبيباً',       hand:'🏥', category:'طوارئ',    desc:'إشارة الألم مع إشارة الطبيب', tip:'اجمع إشارة "ألم" مع إشارة "طبيب"' },
  { id:'p8', label:'شكراً جزيلاً',       hand:'🙏', category:'تحيات',    desc:'الكفان مضمومتان مع حركة للأمام', tip:'إشارة الشكر مع تحريك اليدين للأمام' },
  { id:'p9', label:'إلى اللقاء',         hand:'👋', category:'تحيات',    desc:'تلويح الكف مع الابتعاد', tip:'تلويح الوداع الكلاسيكي' },
  { id:'p10',label:'أنا لا أسمع',        hand:'🔇', category:'تعريف',    desc:'السبابة تلمس الأذن مع إشارة النفي', tip:'إشارة الأذن مع هز الرأس' },
  { id:'p11',label:'تكلم ببطء',          hand:'🐢', category:'تواصل',    desc:'الكفان تتحركان ببطء للأمام', tip:'حركة بطيئة ومتأنية لليدين' },
  { id:'p12',label:'اكتب من فضلك',       hand:'✍️', category:'تواصل',    desc:'إشارة الكتابة في الهواء', tip:'حركة الكتابة بالسبابة في الهواء' },
];

// ===== Render Functions =====
function renderSignCard(item, type) {
  return `
    <div class="sl-card scroll-reveal" data-id="${item.id}" data-type="${type}">
      <div class="sl-hand">${item.hand}</div>
      <div class="sl-label">${item.label}</div>
      ${item.name ? `<div class="sl-name">${item.name}</div>` : ''}
      ${item.category ? `<div class="sl-category">${item.category}</div>` : ''}
      <div class="sl-desc">${item.desc}</div>
    </div>
  `;
}

function renderAll() {
  document.getElementById('lettersGrid').innerHTML = letters.map(l => renderSignCard(l, 'letter')).join('');
  document.getElementById('wordsGrid').innerHTML = words.map(w => renderSignCard(w, 'word')).join('');
  document.getElementById('phrasesGrid').innerHTML = phrases.map(p => renderSignCard(p, 'phrase')).join('');
  attachCardListeners();
  // re-observe new scroll-reveal elements
  document.querySelectorAll('.sl-card.scroll-reveal').forEach(el => {
    if (window._revealObserver) window._revealObserver.observe(el);
  });
}

function attachCardListeners() {
  document.querySelectorAll('.sl-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.type;
      const id = card.dataset.id;
      const data = type === 'letter' ? letters.find(l => l.id === id)
                 : type === 'word'   ? words.find(w => w.id === id)
                 : phrases.find(p => p.id === id);
      if (data) openSlModal(data);
    });
  });
}

function openSlModal(item) {
  document.getElementById('slModalContent').innerHTML = `
    <div class="sl-modal-hand">${item.hand}</div>
    <div class="sl-modal-label">${item.label}</div>
    ${item.name ? `<div class="sl-modal-name">${item.name}</div>` : ''}
    ${item.category ? `<div class="sl-category" style="margin-bottom:1rem">${item.category}</div>` : ''}
    <div class="sl-modal-desc">${item.desc}</div>
    <div class="sl-modal-tip">
      <span>💡</span> <strong>نصيحة:</strong> ${item.tip}
    </div>
  `;
  document.getElementById('slModalOverlay').classList.add('active');
}

// ===== Tabs =====
document.querySelectorAll('.sl-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sl-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.sl-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ===== Search =====
document.getElementById('slSearch').addEventListener('input', function () {
  const q = this.value.trim().toLowerCase();
  const activeTab = document.querySelector('.sl-tab.active').dataset.tab;
  const grid = document.getElementById(activeTab === 'letters' ? 'lettersGrid'
             : activeTab === 'words' ? 'wordsGrid' : 'phrasesGrid');
  const source = activeTab === 'letters' ? letters : activeTab === 'words' ? words : phrases;

  if (!q) {
    grid.innerHTML = source.map(i => renderSignCard(i, activeTab === 'letters' ? 'letter' : activeTab === 'words' ? 'word' : 'phrase')).join('');
  } else {
    const filtered = source.filter(i =>
      i.label.includes(q) || (i.name && i.name.toLowerCase().includes(q)) ||
      (i.category && i.category.includes(q)) || i.desc.includes(q)
    );
    grid.innerHTML = filtered.length
      ? filtered.map(i => renderSignCard(i, activeTab === 'letters' ? 'letter' : activeTab === 'words' ? 'word' : 'phrase')).join('')
      : '<p class="sl-empty">لا توجد نتائج</p>';
  }
  attachCardListeners();
});

// ===== Modal close =====
document.getElementById('slModalClose').addEventListener('click', () => {
  document.getElementById('slModalOverlay').classList.remove('active');
});
document.getElementById('slModalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('slModalOverlay'))
    document.getElementById('slModalOverlay').classList.remove('active');
});

// ===== Init =====
document.addEventListener('DOMContentLoaded', renderAll);
