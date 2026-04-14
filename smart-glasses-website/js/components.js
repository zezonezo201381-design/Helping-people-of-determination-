// ===== Software Components Data =====
const componentsData = {
  glasses: {
    name: 'النظارة الذكية',
    icon: '👓',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'C++', 'Bluetooth LE'],
    architecture: [
      {
        layer: 'طبقة الإدخال',
        color: '#4f46e5',
        components: [
          { name: 'CameraModule', type: 'class', desc: 'يلتقط إطارات الفيديو بمعدل 30fps من كاميرا IMX586', code: 'class CameraModule:\n  def capture_frame(self) -> np.ndarray:\n    return self.cam.read()[1]' },
          { name: 'DepthSensor', type: 'class', desc: 'يقيس المسافات باستخدام LiDAR بدقة ±2cm', code: 'class DepthSensor:\n  def get_depth_map(self) -> np.ndarray:\n    return self.lidar.scan()' },
        ]
      },
      {
        layer: 'طبقة المعالجة',
        color: '#7c3aed',
        components: [
          { name: 'ObjectDetector', type: 'class', desc: 'يكتشف الأشخاص والعوائق باستخدام YOLOv8 المحسّن', code: 'class ObjectDetector:\n  def detect(self, frame) -> List[Detection]:\n    return self.model.predict(frame)' },
          { name: 'TextRecognizer', type: 'class', desc: 'يقرأ النصوص العربية والإنجليزية بدقة 98%', code: 'class TextRecognizer:\n  def read_text(self, img) -> str:\n    return self.ocr.extract(img)' },
          { name: 'FaceRecognizer', type: 'class', desc: 'يتعرف على الوجوه المحفوظة في قاعدة البيانات', code: 'class FaceRecognizer:\n  def identify(self, face) -> Person:\n    return self.db.match(face)' },
        ]
      },
      {
        layer: 'طبقة الإخراج',
        color: '#06b6d4',
        components: [
          { name: 'AudioFeedback', type: 'class', desc: 'يحول النتائج لكلام عربي فوري عبر مكبر عظمي', code: 'class AudioFeedback:\n  def speak(self, text: str) -> None:\n    self.tts.synthesize(text, lang="ar")' },
          { name: 'HapticController', type: 'class', desc: 'يتحكم في نمط الاهتزاز حسب نوع التنبيه', code: 'class HapticController:\n  def vibrate(self, pattern: str) -> None:\n    self.motor.play(PATTERNS[pattern])' },
        ]
      }
    ]
  },
  hearing: {
    name: 'السماعة الذكية',
    icon: '🎧',
    stack: ['Python', 'Whisper AI', 'WebSocket', 'React Native', 'DSP'],
    architecture: [
      {
        layer: 'طبقة الصوت',
        color: '#7c3aed',
        components: [
          { name: 'MicArrayProcessor', type: 'class', desc: 'يعالج 4 ميكروفونات لعزل الصوت المطلوب', code: 'class MicArrayProcessor:\n  def beamform(self, signals) -> np.ndarray:\n    return self.dsp.apply_beamforming(signals)' },
          { name: 'NoiseFilter', type: 'class', desc: 'يزيل الضوضاء المحيطة بنسبة 95%', code: 'class NoiseFilter:\n  def filter(self, audio) -> np.ndarray:\n    return self.model.denoise(audio)' },
        ]
      },
      {
        layer: 'طبقة الذكاء الاصطناعي',
        color: '#4f46e5',
        components: [
          { name: 'SpeechToText', type: 'class', desc: 'يحول الكلام لنص بـ Whisper في أقل من 200ms', code: 'class SpeechToText:\n  def transcribe(self, audio) -> str:\n    return self.whisper.decode(audio)' },
          { name: 'Translator', type: 'class', desc: 'يترجم النص لـ 12 لغة فورياً', code: 'class Translator:\n  def translate(self, text, lang) -> str:\n    return self.model.translate(text, lang)' },
        ]
      },
      {
        layer: 'طبقة العرض',
        color: '#10b981',
        components: [
          { name: 'DisplayManager', type: 'class', desc: 'يعرض النص على الشاشة الذكية المرتبطة', code: 'class DisplayManager:\n  def show(self, text: str) -> None:\n    self.screen.render(text, font_size=18)' },
        ]
      }
    ]
  },
  wheelchair: {
    name: 'الكرسي المتحرك الذكي',
    icon: '♿',
    stack: ['ROS2', 'Python', 'C++', 'SLAM', 'TensorFlow Lite'],
    architecture: [
      {
        layer: 'طبقة الإدراك',
        color: '#06b6d4',
        components: [
          { name: 'LidarMapper', type: 'class', desc: 'يبني خريطة ثلاثية الأبعاد للبيئة المحيطة', code: 'class LidarMapper:\n  def build_map(self, scan) -> OccupancyGrid:\n    return self.slam.update(scan)' },
          { name: 'EyeTracker', type: 'class', desc: 'يتتبع حركة العين لتحديد اتجاه الحركة', code: 'class EyeTracker:\n  def get_gaze(self) -> Direction:\n    return self.camera.detect_gaze()' },
        ]
      },
      {
        layer: 'طبقة التخطيط',
        color: '#7c3aed',
        components: [
          { name: 'PathPlanner', type: 'class', desc: 'يحسب أفضل مسار آمن باستخدام A*', code: 'class PathPlanner:\n  def plan(self, start, goal) -> Path:\n    return self.astar.find_path(start, goal)' },
          { name: 'ObstacleAvoider', type: 'class', desc: 'يتجنب العوائق المتحركة في الوقت الفعلي', code: 'class ObstacleAvoider:\n  def avoid(self, obstacles) -> Command:\n    return self.dwa.compute(obstacles)' },
        ]
      },
      {
        layer: 'طبقة التحكم',
        color: '#f59e0b',
        components: [
          { name: 'MotorController', type: 'class', desc: 'يتحكم في سرعة واتجاه المحركين', code: 'class MotorController:\n  def drive(self, v, w) -> None:\n    self.left.set(v - w)\n    self.right.set(v + w)' },
        ]
      }
    ]
  },
  glove: {
    name: 'القفاز الذكي',
    icon: '🧤',
    stack: ['Python', 'MediaPipe', 'TensorFlow', 'Flutter', 'BLE'],
    architecture: [
      {
        layer: 'طبقة الاستشعار',
        color: '#10b981',
        components: [
          { name: 'FlexSensorReader', type: 'class', desc: 'يقرأ 18 مستشعر انحناء بتردد 100Hz', code: 'class FlexSensorReader:\n  def read_all(self) -> List[float]:\n    return [s.read() for s in self.sensors]' },
          { name: 'IMUProcessor', type: 'class', desc: 'يقيس اتجاه وحركة اليد في الفضاء', code: 'class IMUProcessor:\n  def get_orientation(self) -> Quaternion:\n    return self.imu.get_quaternion()' },
        ]
      },
      {
        layer: 'طبقة التعرف',
        color: '#4f46e5',
        components: [
          { name: 'GestureClassifier', type: 'class', desc: 'يصنف الإشارات بدقة 99% باستخدام LSTM', code: 'class GestureClassifier:\n  def classify(self, sequence) -> str:\n    return self.lstm.predict(sequence)' },
          { name: 'SignDictionary', type: 'class', desc: 'قاموس يحتوي 5000 إشارة من 8 لغات', code: 'class SignDictionary:\n  def lookup(self, sign_id) -> Translation:\n    return self.db.get(sign_id)' },
        ]
      },
      {
        layer: 'طبقة الإخراج',
        color: '#7c3aed',
        components: [
          { name: 'SpeechSynthesizer', type: 'class', desc: 'يحول الإشارة لكلام مسموع فورياً', code: 'class SpeechSynthesizer:\n  def speak(self, text) -> None:\n    self.tts.say(text, voice="arabic")' },
        ]
      }
    ]
  },
  cane: {
    name: 'العصا الذكية',
    icon: '🦯',
    stack: ['C++', 'Arduino', 'Python', 'GPS', 'Ultrasonic'],
    architecture: [
      {
        layer: 'طبقة الاستشعار',
        color: '#f59e0b',
        components: [
          { name: 'UltrasonicArray', type: 'class', desc: 'يدير 3 مستشعرات تغطي 180 درجة', code: 'class UltrasonicArray:\n  def scan(self) -> List[float]:\n    return [s.get_distance() for s in self.sensors]' },
          { name: 'GPSModule', type: 'class', desc: 'يحدد الموقع بدقة ±1 متر', code: 'class GPSModule:\n  def get_location(self) -> Coordinate:\n    return self.gps.read_nmea()' },
        ]
      },
      {
        layer: 'طبقة المعالجة',
        color: '#4f46e5',
        components: [
          { name: 'ObstacleAnalyzer', type: 'class', desc: 'يحلل المسافات ويحدد مستوى الخطر', code: 'class ObstacleAnalyzer:\n  def analyze(self, distances) -> RiskLevel:\n    min_d = min(distances)\n    return RiskLevel.HIGH if min_d < 0.5 else RiskLevel.LOW' },
          { name: 'NavigationEngine', type: 'class', desc: 'يوجه المستخدم للوجهة عبر تعليمات صوتية', code: 'class NavigationEngine:\n  def guide(self, loc, dest) -> Instruction:\n    return self.maps.get_next_step(loc, dest)' },
        ]
      },
      {
        layer: 'طبقة التنبيه',
        color: '#06b6d4',
        components: [
          { name: 'AlertSystem', type: 'class', desc: 'يرسل تنبيهات اهتزازية وصوتية متدرجة', code: 'class AlertSystem:\n  def alert(self, risk: RiskLevel) -> None:\n    self.vibrator.set_intensity(risk.value)\n    self.speaker.beep(risk.frequency)' },
        ]
      }
    ]
  }
};

// ===== Render Components =====
function renderComponents(toolId) {
  const data = componentsData[toolId];
  if (!data) return;

  document.getElementById('compPanel').innerHTML = `
    <div class="comp-header">
      <span>${data.icon}</span>
      <div>
        <h3>${data.name}</h3>
        <div class="comp-stack">
          ${data.stack.map(s => `<span class="stack-badge">${s}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="comp-architecture">
      ${data.architecture.map(layer => `
        <div class="comp-layer">
          <div class="comp-layer-title" style="border-color:${layer.color};color:${layer.color}">
            ${layer.layer}
          </div>
          <div class="comp-cards">
            ${layer.components.map(c => `
              <div class="comp-card" onclick="toggleCode(this)">
                <div class="comp-card-header">
                  <span class="comp-type">${c.type}</span>
                  <span class="comp-name">${c.name}</span>
                </div>
                <p class="comp-desc">${c.desc}</p>
                <div class="comp-code" style="display:none">
                  <pre><code>${c.code}</code></pre>
                </div>
                <button class="comp-toggle">عرض الكود ▼</button>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function toggleCode(card) {
  const codeEl = card.querySelector('.comp-code');
  const btn = card.querySelector('.comp-toggle');
  const isOpen = codeEl.style.display !== 'none';
  codeEl.style.display = isOpen ? 'none' : 'block';
  btn.textContent = isOpen ? 'عرض الكود ▼' : 'إخفاء الكود ▲';
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderComponents('glasses');
  document.querySelectorAll('.comp-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.comp-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderComponents(tab.dataset.tool);
    });
  });
});
