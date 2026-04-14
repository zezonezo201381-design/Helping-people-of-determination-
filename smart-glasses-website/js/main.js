// ===== Products Data =====
const products = [
  {
    id: 'smart-glasses',
    name: 'النظارة الذكية',
    description: 'نظارة مزودة بكاميرا وذكاء اصطناعي تساعد ضعاف البصر على التعرف على الأشخاص والنصوص والعوائق.',
    category: 'بصري',
    icon: '👓',
    features: ['التعرف على الوجوه', 'قراءة النصوص بصوت عالٍ', 'تحذير من العوائق', 'التنقل بالـ GPS'],
    color: '#4f46e5'
  },
  {
    id: 'smart-hearing',
    name: 'السماعة الذكية',
    description: 'سماعة متطورة تحول الكلام إلى نص فوري وتترجم اللغات في الوقت الحقيقي لضعاف السمع.',
    category: 'سمعي',
    icon: '🎧',
    features: ['تحويل الكلام لنص', 'ترجمة فورية', 'تضخيم الأصوات المهمة', 'تصفية الضوضاء'],
    color: '#7c3aed'
  },
  {
    id: 'smart-wheelchair',
    name: 'الكرسي المتحرك الذكي',
    description: 'كرسي متحرك يعمل بالتحكم الصوتي وتتبع حركة العين لمن يعانون من إعاقات حركية شديدة.',
    category: 'حركي',
    icon: '♿',
    features: ['تحكم صوتي', 'تتبع حركة العين', 'تجنب العوائق تلقائياً', 'خرائط ذكية'],
    color: '#06b6d4'
  },
  {
    id: 'smart-glove',
    name: 'القفاز الذكي',
    description: 'قفاز يحول لغة الإشارة إلى كلام مسموع ومكتوب، ويتيح التواصل السلس لضعاف السمع والكلام.',
    category: 'سمعي',
    icon: '🧤',
    features: ['ترجمة لغة الإشارة', 'تحويل الإيماءات لنص', 'اهتزاز تنبيهي', 'اتصال بالهاتف'],
    color: '#10b981'
  },
  {
    id: 'smart-cane',
    name: 'العصا الذكية',
    description: 'عصا مزودة بمستشعرات تكتشف العوائق وتنبه المستخدم بالاهتزاز والصوت لمساعدة المكفوفين.',
    category: 'بصري',
    icon: '🦯',
    features: ['كشف العوائق بالموجات فوق الصوتية', 'تنبيه اهتزازي وصوتي', 'GPS مدمج', 'بطارية تدوم 24 ساعة'],
    color: '#f59e0b'
  }
];

// ===== Render Products =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card scroll-reveal" data-id="${p.id}" style="--card-accent: linear-gradient(90deg, ${p.color}, ${p.color}88)">
      <div class="product-icon">${p.icon}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-category">${p.category}</div>
      <div class="product-description">${p.description}</div>
    </div>
  `).join('');

  // attach click handlers
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const product = products.find(p => p.id === card.dataset.id);
      if (product) openModal(product);
    });
  });
}

// ===== Modal =====
function openModal(product) {
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div class="modal-product-icon">${product.icon}</div>
    <div class="modal-product-name">${product.name}</div>
    <div class="modal-product-category">${product.category}</div>
    <div class="modal-product-desc">${product.description}</div>
    <div class="modal-features">
      <h4>المميزات الرئيسية:</h4>
      <ul>${product.features.map(f => `<li>${f}</li>`).join('')}</ul>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
});
