// ===== Kids Learning Games =====

// ---- Game 1: Empathy Quiz ----
const quizQuestions = [
  {
    q: 'صديقك يستخدم كرسياً متحركاً. كيف تساعده عند الدخول للمبنى؟',
    options: ['تحمله وتدخله', 'تفتح الباب وتنتظره يدخل بنفسه', 'تتجاهله', 'تسأله إذا كان يحتاج مساعدة أولاً'],
    correct: 3,
    explain: '✅ دائماً اسأل أولاً! الشخص ذو الإعاقة يعرف ما يحتاجه. الاستقلالية مهمة جداً.'
  },
  {
    q: 'تريد التحدث مع شخص أصم. ماذا تفعل؟',
    options: ['تصرخ بصوت عالٍ', 'تنظر في عينيه وتتكلم بوضوح', 'تتجاهله', 'تكتب له فقط'],
    correct: 1,
    explain: '✅ انظر في عينيه وتكلم بوضوح. كثير من الصم يقرأون الشفاه. يمكنك أيضاً الكتابة أو استخدام لغة الإشارة.'
  },
  {
    q: 'صديقك ضعيف البصر يريد قراءة قائمة الطعام. كيف تساعده؟',
    options: ['تقرأ له القائمة كاملة', 'تختار له أنت', 'تعطيه القائمة وتنتظر', 'تقول له لا يوجد شيء مناسب'],
    correct: 0,
    explain: '✅ اقرأ له القائمة كاملة حتى يختار بنفسه. الاختيار حق للجميع!'
  },
  {
    q: 'ما الكلمة الصحيحة للإشارة لشخص يستخدم كرسياً متحركاً؟',
    options: ['معاق', 'مريض', 'شخص ذو إعاقة حركية', 'محتاج'],
    correct: 2,
    explain: '✅ "شخص ذو إعاقة" هو التعبير الصحيح. الشخص أولاً، ثم الإعاقة. هذا يُظهر الاحترام.'
  },
  {
    q: 'صديقك يتلعثم في الكلام. ماذا تفعل؟',
    options: ['تكمل الجملة عنه', 'تضحك', 'تنتظر بصبر حتى ينهي كلامه', 'تتجاهله'],
    correct: 2,
    explain: '✅ الصبر هو أجمل هدية! لا تكمل الجملة عنه، انتظر باهتمام وابتسامة.'
  },
  {
    q: 'كيف تتصرف مع طفل مصاب بالتوحد في الفصل؟',
    options: ['تتجنبه دائماً', 'تعامله مثل بقية الأصدقاء مع مراعاة احتياجاته', 'تسخر منه', 'تتحدث عنه أمام الآخرين'],
    correct: 1,
    explain: '✅ الأطفال ذوو التوحد يحبون الصداقة! عاملهم بطبيعية مع مراعاة أنهم قد يحتاجون هدوءاً أكثر.'
  },
];

let quizState = { current: 0, score: 0, answered: false };

function startQuiz() {
  quizState = { current: 0, score: 0, answered: false };
  showGameArea();
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = quizQuestions[quizState.current];
  const total = quizQuestions.length;
  document.getElementById('gameContent').innerHTML = `
    <div class="game-quiz">
      <div class="quiz-progress">
        <div class="quiz-bar" style="width:${((quizState.current) / total) * 100}%"></div>
      </div>
      <div class="quiz-counter">سؤال ${quizState.current + 1} من ${total} | النقاط: ${quizState.score} ⭐</div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-opt" onclick="answerQuiz(${i})">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-explain" id="quizExplain" style="display:none"></div>
    </div>
  `;
}

function answerQuiz(idx) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = quizQuestions[quizState.current];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
  });
  if (idx === q.correct) quizState.score++;
  const explain = document.getElementById('quizExplain');
  explain.textContent = q.explain;
  explain.style.display = 'block';

  setTimeout(() => {
    quizState.current++;
    quizState.answered = false;
    if (quizState.current < quizQuestions.length) {
      renderQuizQuestion();
    } else {
      showQuizResult();
    }
  }, 2200);
}

function showQuizResult() {
  const s = quizState.score, t = quizQuestions.length;
  const pct = Math.round((s / t) * 100);
  const msg = pct === 100 ? '🏆 ممتاز! أنت بطل التعاطف!'
            : pct >= 70  ? '🌟 رائع! أنت صديق رائع!'
            : pct >= 50  ? '👍 جيد! استمر في التعلم!'
            :               '💪 حاول مرة أخرى، ستتحسن!';
  document.getElementById('gameContent').innerHTML = `
    <div class="quiz-result">
      <div class="result-emoji">${pct === 100 ? '🏆' : pct >= 70 ? '🌟' : '💪'}</div>
      <h3>${msg}</h3>
      <div class="result-score">${s} / ${t}</div>
      <div class="result-bar-wrap"><div class="result-bar" style="width:${pct}%"></div></div>
      <button class="game-start-btn" onclick="startQuiz()">العب مرة أخرى</button>
    </div>
  `;
}

// ---- Game 2: Sign Language Match ----
const matchPairs = [
  { word: 'مرحباً', sign: '👋' }, { word: 'شكراً', sign: '🙏' },
  { word: 'نعم', sign: '👍' },    { word: 'لا', sign: '👎' },
  { word: 'مساعدة', sign: '🤝' }, { word: 'أحبك', sign: '🤟' },
  { word: 'ماء', sign: '💧' },    { word: 'طعام', sign: '🍽️' },
];

let matchState = { selected: null, matched: [], attempts: 0, startTime: 0 };

function startMatchGame() {
  matchState = { selected: null, matched: [], attempts: 0, startTime: Date.now() };
  showGameArea();
  renderMatchGame();
}

function renderMatchGame() {
  const pairs = matchPairs.slice(0, 6);
  const words = shuffle([...pairs.map(p => ({ val: p.word, type: 'word' }))]);
  const signs = shuffle([...pairs.map(p => ({ val: p.sign, type: 'sign', word: p.word }))]);

  document.getElementById('gameContent').innerHTML = `
    <div class="match-game">
      <h3>🃏 طابق الكلمة مع إشارتها</h3>
      <p class="match-hint">اضغط على كلمة ثم على الإشارة المقابلة لها</p>
      <div class="match-grid">
        <div class="match-col" id="matchWords">
          ${words.map(w => `<button class="match-card word-card" data-val="${w.val}" onclick="selectMatch(this,'word')">${w.val}</button>`).join('')}
        </div>
        <div class="match-col" id="matchSigns">
          ${signs.map(s => `<button class="match-card sign-card" data-val="${s.word}" onclick="selectMatch(this,'sign')">${s.val}</button>`).join('')}
        </div>
      </div>
      <div class="match-score">المحاولات: <span id="matchAttempts">0</span></div>
    </div>
  `;
}

function selectMatch(btn, type) {
  if (btn.classList.contains('matched') || btn.classList.contains('selected')) return;

  if (!matchState.selected) {
    matchState.selected = { btn, type, val: btn.dataset.val };
    btn.classList.add('selected');
    return;
  }

  const prev = matchState.selected;
  matchState.selected = null;
  matchState.attempts++;
  document.getElementById('matchAttempts').textContent = matchState.attempts;

  // Check match: one word + one sign with same val
  const isMatch = prev.type !== type && prev.val === btn.dataset.val;

  if (isMatch) {
    prev.btn.classList.remove('selected');
    prev.btn.classList.add('matched');
    btn.classList.add('matched');
    matchState.matched.push(prev.val);
    if (matchState.matched.length === 6) {
      setTimeout(() => showMatchResult(), 600);
    }
  } else {
    prev.btn.classList.remove('selected');
    prev.btn.classList.add('wrong-flash');
    btn.classList.add('wrong-flash');
    setTimeout(() => {
      prev.btn.classList.remove('wrong-flash');
      btn.classList.remove('wrong-flash');
    }, 600);
  }
}

function showMatchResult() {
  const secs = Math.round((Date.now() - matchState.startTime) / 1000);
  document.getElementById('gameContent').innerHTML = `
    <div class="quiz-result">
      <div class="result-emoji">🎉</div>
      <h3>أحسنت! طابقت كل الإشارات!</h3>
      <div class="result-score">${matchState.attempts} محاولة في ${secs} ثانية</div>
      <button class="game-start-btn" onclick="startMatchGame()">العب مرة أخرى</button>
    </div>
  `;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ---- Game 3: Scenario Helper ----
const scenarios = [
  {
    scene: '🏫',
    situation: 'في المدرسة، زميلك الأصم لم يسمع المعلم يقول "الاختبار غداً". ماذا تفعل؟',
    options: [
      { text: 'تتجاهل الأمر', result: '😕 زميلك لن يعرف عن الاختبار. هذا ليس لطيفاً.', correct: false },
      { text: 'تكتب له ملاحظة بالمعلومة', result: '✅ رائع! الكتابة طريقة تواصل ممتازة مع الأصم.', correct: true },
      { text: 'تصرخ في أذنه', result: '😬 الصراخ لن يساعد. الأصم لا يسمع بغض النظر عن الصوت.', correct: false },
    ]
  },
  {
    scene: '🛒',
    situation: 'في السوبرماركت، شخص يستخدم كرسياً متحركاً يحاول الوصول لرف عالٍ. ماذا تفعل؟',
    options: [
      { text: 'تأخذ الغرض وتعطيه بدون أن تسأل', result: '🤔 النية طيبة لكن اسأل أولاً! ربما يريد أن يحاول بنفسه.', correct: false },
      { text: 'تسأله: "هل تحتاج مساعدة؟"', result: '✅ ممتاز! السؤال أولاً يحترم استقلاليته.', correct: true },
      { text: 'تتظاهر أنك لم تره', result: '😕 التجاهل ليس لطيفاً. الجميع يستحق المساعدة عند الحاجة.', correct: false },
    ]
  },
  {
    scene: '🎮',
    situation: 'تلعب مع صديق مصاب بالتوحد. فجأة أصبح الجو صاخباً وبدأ يضطرب. ماذا تفعل؟',
    options: [
      { text: 'تطلب منه أن يهدأ بصوت عالٍ', result: '😬 الصوت العالي سيزيد الأمر سوءاً. الهدوء هو الحل.', correct: false },
      { text: 'تقترح الانتقال لمكان أهدأ بهدوء', result: '✅ رائع! الانتقال لبيئة هادئة يساعد كثيراً.', correct: true },
      { text: 'تتركه وحده وترحل', result: '😕 تركه وحده في حالة اضطراب ليس مناسباً. ابقَ معه.', correct: false },
    ]
  },
  {
    scene: '🚌',
    situation: 'في الحافلة، شخص كفيف يبحث عن مقعد فارغ. ماذا تفعل؟',
    options: [
      { text: 'تصمت وتنتظر', result: '😕 الصمت لن يساعده. تكلم بوضوح ليعرف أين المقعد.', correct: false },
      { text: 'تقول له بهدوء: "يوجد مقعد فارغ على يمينك"', result: '✅ ممتاز! التوجيه الواضح بالاتجاهات هو أفضل مساعدة.', correct: true },
      { text: 'تمسك يده وتجره للمقعد', result: '🤔 لا تلمس شخصاً كفيفاً بدون إذنه. اسأل أولاً.', correct: false },
    ]
  },
];

let scenarioState = { current: 0, score: 0 };

function startScenario() {
  scenarioState = { current: 0, score: 0 };
  showGameArea();
  renderScenario();
}

function renderScenario() {
  const s = scenarios[scenarioState.current];
  document.getElementById('gameContent').innerHTML = `
    <div class="scenario-game">
      <div class="scenario-counter">موقف ${scenarioState.current + 1} من ${scenarios.length}</div>
      <div class="scenario-scene">${s.scene}</div>
      <div class="scenario-situation">${s.situation}</div>
      <div class="scenario-options">
        ${s.options.map((opt, i) => `
          <button class="scenario-opt" onclick="answerScenario(${i})">${opt.text}</button>
        `).join('')}
      </div>
      <div class="scenario-result" id="scenarioResult" style="display:none"></div>
    </div>
  `;
}

function answerScenario(idx) {
  const s = scenarios[scenarioState.current];
  const opt = s.options[idx];
  const btns = document.querySelectorAll('.scenario-opt');
  btns.forEach(b => b.disabled = true);
  btns[idx].classList.add(opt.correct ? 'correct' : 'wrong');
  if (opt.correct) scenarioState.score++;
  const res = document.getElementById('scenarioResult');
  res.textContent = opt.result;
  res.style.display = 'block';
  res.className = 'scenario-result ' + (opt.correct ? 'correct-result' : 'wrong-result');

  setTimeout(() => {
    scenarioState.current++;
    if (scenarioState.current < scenarios.length) {
      renderScenario();
    } else {
      showScenarioResult();
    }
  }, 2500);
}

function showScenarioResult() {
  const s = scenarioState.score, t = scenarios.length;
  document.getElementById('gameContent').innerHTML = `
    <div class="quiz-result">
      <div class="result-emoji">${s === t ? '🌟' : s >= t / 2 ? '👍' : '💪'}</div>
      <h3>${s === t ? 'بطل التعاطف! أنت صديق مثالي!' : s >= t / 2 ? 'جيد جداً! استمر في التعلم!' : 'حاول مرة أخرى!'}</h3>
      <div class="result-score">${s} / ${t} مواقف صحيحة</div>
      <button class="game-start-btn" onclick="startScenario()">العب مرة أخرى</button>
    </div>
  `;
}

// ---- Shared ----
function showGameArea() {
  const area = document.getElementById('gameArea');
  area.style.display = 'block';
  area.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('gameCloseBtn').addEventListener('click', () => {
    document.getElementById('gameArea').style.display = 'none';
  });
});
