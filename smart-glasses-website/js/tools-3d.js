// ===== 3D Tools Explorer =====
// Each tool has: id, name, icon, color, buildSteps[], impact[], scene builder fn

const toolsData = [
  {
    id: 'glasses',
    name: 'النظارة الذكية',
    icon: '👓',
    color: 0x4f46e5,
    accentColor: 0x818cf8,
    buildSteps: [
      { icon: '🔬', title: 'المستشعرات', desc: 'تركيب كاميرا 12 ميجابكسل ومستشعر عمق LiDAR في إطار خفيف الوزن من التيتانيوم' },
      { icon: '🧠', title: 'المعالج الذكي', desc: 'دمج شريحة AI مخصصة قادرة على معالجة 30 إطار/ثانية مع استهلاك طاقة منخفض' },
      { icon: '🔊', title: 'الصوت', desc: 'مكبرات صوت عظمية تنقل الصوت عبر عظام الجمجمة دون سد الأذن' },
      { icon: '🔋', title: 'البطارية', desc: 'بطارية ليثيوم مرنة مدمجة في الذراعين تدوم 12 ساعة' },
    ],
    impact: [
      { icon: '👁️', stat: '85%', desc: 'تحسن في استقلالية المكفوفين وضعاف البصر' },
      { icon: '📚', stat: '3×', desc: 'زيادة في قدرة القراءة والتعلم الذاتي' },
      { icon: '💼', stat: '60%', desc: 'من المستخدمين حصلوا على فرص عمل جديدة' },
      { icon: '🌍', stat: '40+', desc: 'دولة تستخدم التقنية حول العالم' },
    ]
  },
  {
    id: 'hearing',
    name: 'السماعة الذكية',
    icon: '🎧',
    color: 0x7c3aed,
    accentColor: 0xa78bfa,
    buildSteps: [
      { icon: '🎙️', title: 'الميكروفون', desc: 'مصفوفة 4 ميكروفونات بتقنية beamforming لعزل الصوت المطلوب من الضوضاء' },
      { icon: '💻', title: 'المعالجة', desc: 'معالج DSP مخصص يحول الكلام لنص في أقل من 200 ميلي ثانية' },
      { icon: '📱', title: 'الاتصال', desc: 'بلوتوث 5.3 للاتصال بالهاتف وعرض النص على الشاشة الذكية' },
      { icon: '🔋', title: 'الطاقة', desc: 'علبة شحن توفر 40 ساعة إضافية من الاستخدام' },
    ],
    impact: [
      { icon: '👂', stat: '92%', desc: 'من الصم يتواصلون بشكل أفضل مع المجتمع' },
      { icon: '🎓', stat: '70%', desc: 'تحسن في الأداء الأكاديمي للطلاب الصم' },
      { icon: '👨‍👩‍👧', stat: '5M+', desc: 'أسرة استفادت من تحسن التواصل الأسري' },
      { icon: '💰', stat: '50%', desc: 'توفير في تكاليف مترجمي لغة الإشارة' },
    ]
  },
  {
    id: 'wheelchair',
    name: 'الكرسي المتحرك الذكي',
    icon: '♿',
    color: 0x06b6d4,
    accentColor: 0x67e8f9,
    buildSteps: [
      { icon: '🚗', title: 'المحركات', desc: 'محركان كهربائيان بقوة 250 واط لكل منهما مع نظام تعليق ذكي' },
      { icon: '📡', title: 'المستشعرات', desc: '16 مستشعر ليدار وكاميرتان لرسم خريطة البيئة ثلاثية الأبعاد' },
      { icon: '🎤', title: 'التحكم', desc: 'نظام تعرف على الصوت وتتبع حركة العين للتحكم الكامل بدون يدين' },
      { icon: '📱', title: 'الاتصال', desc: 'شاشة لمس 10 بوصة مع اتصال 4G للتنقل الذكي وطلب المساعدة' },
    ],
    impact: [
      { icon: '🏃', stat: '100%', desc: 'استقلالية في التنقل لمن فقدوا القدرة الحركية الكاملة' },
      { icon: '🏥', stat: '40%', desc: 'تقليل في الحوادث والإصابات مقارنة بالكراسي التقليدية' },
      { icon: '🏢', stat: '3×', desc: 'زيادة في قدرة الوصول للأماكن العامة' },
      { icon: '😊', stat: '88%', desc: 'تحسن في جودة الحياة والرفاهية النفسية' },
    ]
  },
  {
    id: 'glove',
    name: 'القفاز الذكي',
    icon: '🧤',
    color: 0x10b981,
    accentColor: 0x6ee7b7,
    buildSteps: [
      { icon: '📐', title: 'المستشعرات', desc: '18 مستشعر انحناء على كل إصبع ومفصل لالتقاط حركات لغة الإشارة بدقة 99%' },
      { icon: '🤖', title: 'الذكاء الاصطناعي', desc: 'نموذج تعلم عميق مدرب على 5000 إشارة من لغات الإشارة العالمية' },
      { icon: '📳', title: 'التغذية الراجعة', desc: 'محركات اهتزاز دقيقة في كل إصبع لتعليم الإشارات الصحيحة' },
      { icon: '🔗', title: 'التكامل', desc: 'تطبيق مرافق يترجم الإشارات لنص وصوت فوري بـ 12 لغة' },
    ],
    impact: [
      { icon: '🗣️', stat: '95%', desc: 'دقة في ترجمة لغة الإشارة للكلام المنطوق' },
      { icon: '🌐', stat: '12', desc: 'لغة مدعومة للترجمة الفورية' },
      { icon: '👨‍💼', stat: '2M+', desc: 'شخص أصم يمكنهم التواصل مع غير المتحدثين بلغة الإشارة' },
      { icon: '📖', stat: '6 أشهر', desc: 'متوسط وقت تعلم لغة الإشارة بمساعدة القفاز' },
    ]
  },
  {
    id: 'cane',
    name: 'العصا الذكية',
    icon: '🦯',
    color: 0xf59e0b,
    accentColor: 0xfcd34d,
    buildSteps: [
      { icon: '📡', title: 'الموجات فوق الصوتية', desc: '3 مستشعرات تغطي 180 درجة وتكتشف العوائق حتى 4 أمتار' },
      { icon: '📳', title: 'التنبيه', desc: 'نظام اهتزاز متعدد المستويات يعبر عن المسافة والاتجاه' },
      { icon: '🗺️', title: 'الملاحة', desc: 'GPS دقيق مع خرائط مخصصة للمشاة تشمل الأرصفة والمعابر' },
      { icon: '🔋', title: 'المتانة', desc: 'هيكل من الكربون الليفي وزنه 280 جرام فقط مع بطارية 24 ساعة' },
    ],
    impact: [
      { icon: '🚶', stat: '70%', desc: 'تقليل في الحوادث والسقطات للمكفوفين' },
      { icon: '🏙️', stat: '5×', desc: 'زيادة في مساحة التنقل المستقل في المدن' },
      { icon: '💵', stat: '90%', desc: 'أرخص من العصا الذكية التقليدية المتاحة في السوق' },
      { icon: '⏱️', stat: '30 دقيقة', desc: 'فقط لتعلم استخدام العصا بشكل كامل' },
    ]
  }
];

// ===== Three.js Tool Scene =====
let toolScene, toolCamera, toolRenderer, toolModel, toolAnimId;
let autoRotate = true;
let manualRotY = 0;

function getCanvasSize() {
  const viewer = document.querySelector('.tool-viewer');
  const w = viewer ? viewer.offsetWidth : 800;
  const h = viewer ? viewer.offsetHeight : 420;
  return { w: Math.max(w, 100), h: Math.max(h, 200) };
}

function initToolScene() {
  const canvas = document.getElementById('tool-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const { w, h } = getCanvasSize();

  toolScene = new THREE.Scene();
  toolCamera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
  toolCamera.position.set(0, 1, 6);

  toolRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  toolRenderer.setSize(w, h);
  toolRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  toolRenderer.setClearColor(0x000000, 0);

  // Lights
  toolScene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const dir = new THREE.DirectionalLight(0xffffff, 1.2);
  dir.position.set(5, 8, 5);
  toolScene.add(dir);

  window.addEventListener('resize', () => {
    const { w: nw, h: nh } = getCanvasSize();
    toolCamera.aspect = nw / nh;
    toolCamera.updateProjectionMatrix();
    toolRenderer.setSize(nw, nh);
  });

  loadTool('glasses');
  animateToolScene();
}

function animateToolScene() {
  toolAnimId = requestAnimationFrame(animateToolScene);
  if (toolModel) {
    if (autoRotate) toolModel.rotation.y += 0.008;
    toolModel.rotation.y += manualRotY * 0.05;
    manualRotY *= 0.9;
    toolModel.position.y = Math.sin(Date.now() * 0.001) * 0.1;
  }
  if (toolRenderer && toolScene && toolCamera) toolRenderer.render(toolScene, toolCamera);
}

// ===== Build each tool model =====
function buildModel(toolId, color, accentColor) {
  const group = new THREE.Group();
  const mat = (c, shine) => new THREE.MeshPhongMaterial({ color: c, specular: 0xffffff, shininess: shine || 80 });
  const glow = (c) => new THREE.MeshPhongMaterial({ color: c, emissive: c, emissiveIntensity: 0.6, transparent: true, opacity: 0.85 });

  if (toolId === 'glasses') {
    // Frames
    [-1, 1].forEach(side => {
      group.add(Object.assign(new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.07, 16, 60), mat(color, 120)), { position: new THREE.Vector3(side * 0.9, 0, 0) }));
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.63, 60), new THREE.MeshPhongMaterial({ color: accentColor, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
      lens.position.set(side * 0.9, 0, 0.01);
      group.add(lens);
    });
    group.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12), mat(color)), { rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
    [-1, 1].forEach(side => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 2, 12), mat(color));
      arm.rotation.z = Math.PI / 2; arm.position.set(side * 2, 0, -0.3);
      group.add(arm);
    });
    const cam = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), glow(accentColor));
    cam.position.set(1.5, 0.55, 0.1); group.add(cam);

  } else if (toolId === 'hearing') {
    // Headband
    const band = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.08, 16, 60, Math.PI), mat(color, 100));
    band.rotation.x = Math.PI / 2; group.add(band);
    // Ear cups
    [-1, 1].forEach(side => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 32), mat(color, 80));
      cup.rotation.z = Math.PI / 2; cup.position.set(side * 1.1, 0, 0);
      group.add(cup);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32), mat(0x1a1a2e, 20));
      pad.rotation.z = Math.PI / 2; pad.position.set(side * 1.28, 0, 0);
      group.add(pad);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), glow(accentColor));
      led.position.set(side * 1.3, 0.3, 0.1); group.add(led);
    });

  } else if (toolId === 'wheelchair') {
    // Seat
    group.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 1.4), mat(color, 60)), { position: new THREE.Vector3(0, 0, 0) }));
    // Back
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 0.1), mat(color, 60));
    back.position.set(0, 0.66, -0.65); group.add(back);
    // Wheels
    [-0.85, 0.85].forEach(side => {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 16, 40), mat(0x1a1a2e, 40));
      wheel.rotation.y = Math.PI / 2; wheel.position.set(side, -0.55, 0);
      group.add(wheel);
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 8), mat(accentColor, 100));
      spoke.position.set(side, -0.55, 0); group.add(spoke);
    });
    // Small front wheels
    [-0.6, 0.6].forEach(side => {
      const fw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 12, 30), mat(0x333366, 40));
      fw.rotation.y = Math.PI / 2; fw.position.set(side, -0.8, 0.7);
      group.add(fw);
    });
    // Screen
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.04), glow(accentColor));
    screen.position.set(0.6, 0.5, -0.3); screen.rotation.y = -0.3; group.add(screen);

  } else if (toolId === 'glove') {
    // Palm
    group.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.2), mat(color, 60)), { position: new THREE.Vector3(0, 0, 0) }));
    // Fingers
    [[-0.3, 0.55], [-0.1, 0.6], [0.1, 0.6], [0.3, 0.55]].forEach(([x, y]) => {
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 12), mat(color, 60));
      f.position.set(x, y, 0); group.add(f);
    });
    // Thumb
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 12), mat(color, 60));
    thumb.position.set(-0.48, 0.1, 0); thumb.rotation.z = -0.8; group.add(thumb);
    // Sensors (glowing dots)
    [[-0.3, 0.7], [-0.1, 0.75], [0.1, 0.75], [0.3, 0.7], [-0.48, 0.3]].forEach(([x, y]) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), glow(accentColor));
      s.position.set(x, y, 0.12); group.add(s);
    });
    // Wrist band
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.25, 0.22), mat(0x1a1a2e, 40));
    band.position.set(0, -0.57, 0); group.add(band);
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.05), glow(accentColor));
    chip.position.set(0, -0.57, 0.14); group.add(chip);

  } else if (toolId === 'cane') {
    // Main shaft
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 3.5, 16), mat(color, 100));
    shaft.position.set(0, 0, 0); group.add(shaft);
    // Handle
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.05, 12, 30, Math.PI), mat(0x1a1a2e, 60));
    handle.position.set(0, 1.85, 0.18); handle.rotation.x = Math.PI / 2; group.add(handle);
    // Sensor pod at bottom
    const pod = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), mat(color, 80));
    pod.position.set(0, -1.85, 0); group.add(pod);
    // Sensor rings
    [0.1, 0.2].forEach(r => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 8, 30), glow(accentColor));
      ring.position.set(0, -1.85, 0); group.add(ring);
    });
    // GPS module
    const gps = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.08), glow(accentColor));
    gps.position.set(0.1, 1.2, 0.07); group.add(gps);
    // Tip
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.2, 12), mat(0x333333, 40));
    tip.position.set(0, -1.95, 0); group.add(tip);
  }

  return group;
}

function loadTool(toolId) {
  if (!toolScene) return;
  // Remove old model
  if (toolModel) toolScene.remove(toolModel);
  // Remove old point lights
  toolScene.children.filter(c => c.isPointLight).forEach(l => toolScene.remove(l));

  const tool = toolsData.find(t => t.id === toolId);
  if (!tool) return;

  toolModel = buildModel(toolId, tool.color, tool.accentColor);
  toolScene.add(toolModel);

  // Colored point lights
  const pl1 = new THREE.PointLight(tool.color, 2, 15);
  pl1.position.set(-3, 2, 3); toolScene.add(pl1);
  const pl2 = new THREE.PointLight(tool.accentColor, 1.5, 15);
  pl2.position.set(3, -2, 2); toolScene.add(pl2);

  renderToolInfo(tool);
  // highlight selector
  document.querySelectorAll('.tool-btn').forEach(b => b.classList.toggle('active', b.dataset.id === toolId));
}

// ===== Info Panel =====
function renderToolInfo(tool) {
  document.getElementById('toolInfoPanel').innerHTML = `
    <div class="tip-header">
      <span class="tip-icon">${tool.icon}</span>
      <h3>${tool.name}</h3>
    </div>
    <div class="tip-sections">
      <div class="tip-section">
        <h4>🔧 كيفية الصنع</h4>
        <div class="tip-steps">
          ${tool.buildSteps.map((s, i) => `
            <div class="tip-step">
              <div class="tip-step-num">${i + 1}</div>
              <div class="tip-step-icon">${s.icon}</div>
              <div>
                <strong>${s.title}</strong>
                <p>${s.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="tip-section">
        <h4>🌍 التأثير على المجتمع</h4>
        <div class="tip-impact">
          ${tool.impact.map(im => `
            <div class="tip-impact-card">
              <div class="tip-impact-icon">${im.icon}</div>
              <div class="tip-impact-stat">${im.stat}</div>
              <div class="tip-impact-desc">${im.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ===== Tool Selector Buttons =====
function renderToolSelector() {
  document.getElementById('toolSelector').innerHTML = toolsData.map(t => `
    <button class="tool-btn${t.id === 'glasses' ? ' active' : ''}" data-id="${t.id}" style="--tool-color: ${'#' + t.color.toString(16).padStart(6, '0')}">
      <span class="tool-btn-icon">${t.icon}</span>
      <span>${t.name}</span>
    </button>
  `).join('');

  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => loadTool(btn.dataset.id));
  });
}

// ===== Controls =====
function initControls() {
  document.getElementById('rotateLeft').addEventListener('mousedown', () => { manualRotY = -1; });
  document.getElementById('rotateRight').addEventListener('mousedown', () => { manualRotY = 1; });
  document.getElementById('resetView').addEventListener('click', () => {
    if (toolModel) { toolModel.rotation.set(0, 0, 0); }
  });
  ['rotateLeft', 'rotateRight'].forEach(id => {
    document.getElementById(id).addEventListener('mouseup', () => { manualRotY = 0; });
  });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderToolSelector();
  initControls();
  // Wait one frame so layout is computed before reading canvas dimensions
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      initToolScene();
    });
  });
});
