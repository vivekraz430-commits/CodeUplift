// ========== STATE & LOCAL STORAGE ==========
const DEFAULT_STATE = {
  userName: "Vivek Raj",
  xp: 0,
  completedLessons: [],
  quizCorrect: 0,
  quizTotal: 0,
  secondsSpent: 0,
  theme: "light"
};

let state = JSON.parse(localStorage.getItem("codeuplift_state")) || { ...DEFAULT_STATE };
let currentTopic = "python";
let currentLessonIndex = 0;
let currentQuizIndex = 0;
let activeTest = null;
let gameInterval = null;
let gameScore = 0;
let gameTime = 30;
let currentGameSnippet = "";

function saveState() {
  localStorage.setItem("codeuplift_state", JSON.stringify(state));
  updateProfileUI();
}

// ========== DOM READY ==========
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  updateProfileUI();
  setupNavigation();
  setupTopics();
  setupEditor();
  setupTests();
  setupGame();
  setupSettings();
  loadTopicContent();

  // Start Time Spent Tracker (updates every second)
  setInterval(() => {
    state.secondsSpent++;
    const mins = String(Math.floor(state.secondsSpent / 60)).padStart(2, "0");
    const secs = String(state.secondsSpent % 60).padStart(2, "0");
    document.getElementById("statTime").textContent = `${mins}:${secs}`;
    if (state.secondsSpent % 10 === 0) saveState();
  }, 1000);
});

// ========== PROFILE & THEME ==========
function updateProfileUI() {
  const firstLetter = (state.userName.trim()[0] || "V").toUpperCase();
  const level = Math.floor(state.xp / 100) + 1;
  const xpPercent = state.xp % 100;

  document.getElementById("navUserName").textContent = state.userName.split(" ")[0];
  document.getElementById("bannerUserName").textContent = state.userName;
  document.getElementById("bannerUserLevel").textContent = `CodeUplift Explorer • Level ${level}`;
  document.querySelector(".avatar").textContent = firstLetter;
  document.querySelector(".profile-avatar-lg").textContent = firstLetter;
  document.getElementById("xpBarFill").style.width = `${Math.max(8, xpPercent)}%`;
  document.getElementById("statXP").textContent = state.xp;

  const totalLessons = Object.values(CODEUPLIFT_DATA).reduce((sum, t) => sum + t.lessons.length, 0);
  document.getElementById("statLessons").textContent = `${state.completedLessons.length}/${totalLessons}`;

  const acc = state.quizTotal === 0 ? 0 : Math.round((state.quizCorrect / state.quizTotal) * 100);
  document.getElementById("statAccuracy").textContent = `${acc}%`;

  const settingName = document.getElementById("settingName");
  if (settingName) settingName.value = state.userName;
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.className = theme === "dark" ? "dark-theme" : "light-theme";
  document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  applyTheme(state.theme === "dark" ? "light" : "dark");
  saveState();
}

// ========== NAVIGATION ==========
function setupNavigation() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.section;
      document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
      document.getElementById(`section-${target}`).classList.add("active");

      if (target === "progress") renderProgress();
    });
  });

  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
  document.getElementById("profileBtn").addEventListener("click", () => {
    document.querySelector('.nav-btn[data-section="settings"]').click();
  });
}

// ========== TOPIC SWITCHING ==========
function setupTopics() {
  document.querySelectorAll(".topic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".topic-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentTopic = btn.dataset.topic;
      currentLessonIndex = 0;
      currentQuizIndex = 0;
      loadTopicContent();
    });
  });
}

function loadTopicContent() {
  const data = CODEUPLIFT_DATA[currentTopic];
  document.getElementById("lessonTopicBadge").textContent = data.name;
  document.getElementById("editorFileName").textContent = data.fileName;
  document.getElementById("testTopicName").textContent = data.name;
  document.getElementById("quizHeading").textContent = `${data.name} Quiz`;
  document.getElementById("notesHeading").textContent = `${data.name} Quick Notes & Cheat Sheet`;

  renderLesson();
  renderLessonList();
  renderQuiz();
  renderNotes();
  renderProgress();
}

// ========== 1. LESSONS & CODE PAD ==========
function renderLesson() {
  const data = CODEUPLIFT_DATA[currentTopic];
  const lesson = data.lessons[currentLessonIndex];
  const pdfFile = `pdfs/${topic}-notes.pdf`;
document.getElementById("pdf-view-btn").href = pdfFile;
document.getElementById("pdf-dl-btn").href = pdfFile;

  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonBody").innerHTML = lesson.body;
  document.getElementById("codeEditor").value = lesson.starterCode;
  document.getElementById("consoleOutput").textContent = `Ready. Click "Run Code" to test your code.`;
  hideError();

  const isDone = state.completedLessons.includes(lesson.id);
  const btn = document.getElementById("markCompleteBtn");
  btn.textContent = isDone ? "Completed ✓" : "Mark as Complete (+25 XP)";
  btn.disabled = isDone;
  btn.onclick = () => {
    if (!state.completedLessons.includes(lesson.id)) {
      state.completedLessons.push(lesson.id);
      state.xp += 25;
      saveState();
      renderLesson();
      renderLessonList();
    }
  };
}

function renderLessonList() {
  const data = CODEUPLIFT_DATA[currentTopic];
  const list = document.getElementById("lessonList");
  list.innerHTML = "";

  data.lessons.forEach((lesson, idx) => {
    const li = document.createElement("li");
    if (idx === currentLessonIndex) li.classList.add("active-lesson");
    const doneMark = state.completedLessons.includes(lesson.id) ? "✅" : "○";
    li.innerHTML = `<span>${idx + 1}. ${lesson.title}</span><span>${doneMark}</span>`;
    li.onclick = () => {
      currentLessonIndex = idx;
      renderLesson();
      renderLessonList();
    };
    list.appendChild(li);
  });
}

function showError(msg) {
  document.getElementById("codeEditor").classList.add("has-error");
  document.getElementById("errorText").textContent = msg;
  document.getElementById("errorBanner").classList.remove("hidden");
}

function hideError() {
  document.getElementById("codeEditor").classList.remove("has-error");
  document.getElementById("errorBanner").classList.add("hidden");
}

function checkSyntax(code, topic) {
  const lines = code.split("\n");

  if (topic === "sql") {
    const trimmed = code.trim();
    if (trimmed && !trimmed.endsWith(";")) {
      return `SQL SyntaxError: Missing semicolon ';' at the end of query.`;
    }
    return null;
  }

  // Python / DSA / OOP basic syntax checks
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (/^(def |if |elif |else|for |while |class )/.test(line) && !line.endsWith(":")) {
      return `SyntaxError: expected ':' at line ${i + 1}`;
    }
    const openParens = (line.match(/\(/g) || []).length;
    const closeParens = (line.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
      return `SyntaxError: Unmatched parentheses '(' or ')' at line ${i + 1}`;
    }
  }
  return null;
}

function setupEditor() {
  const editor = document.getElementById("codeEditor");
  editor.addEventListener("input", () => {
    const err = checkSyntax(editor.value, currentTopic);
    if (err) showError(err);
    else hideError();
  });

  document.getElementById("runCodeBtn").addEventListener("click", () => {
    const code = editor.value;
    const err = checkSyntax(code, currentTopic);
    const consoleOut = document.getElementById("consoleOutput");

    if (err) {
      showError(err);
      consoleOut.textContent = `❌ ${err}`;
      consoleOut.style.color = "#fca5a5";
      return;
    }

    hideError();
    const lesson = CODEUPLIFT_DATA[currentTopic].lessons[currentLessonIndex];
    consoleOut.style.color = "#a7f3d0";
    consoleOut.textContent = `> Running ${CODEUPLIFT_DATA[currentTopic].fileName}...\n\n${lesson.expectedOutput}`;
  });

  document.getElementById("resetCodeBtn").addEventListener("click", () => {
    const lesson = CODEUPLIFT_DATA[currentTopic].lessons[currentLessonIndex];
    editor.value = lesson.starterCode;
    hideError();
    document.getElementById("consoleOutput").textContent = "Code reset to starter template.";
  });
}

// ========== 2. TESTS (WITH RED MISTAKE HIGHLIGHT) ==========
function setupTests() {
  const workspace = document.getElementById("testWorkspace");
  const testInput = document.getElementById("testInput");
  const feedback = document.getElementById("testFeedback");

  document.querySelectorAll(".start-test-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const level = btn.dataset.level;
      activeTest = CODEUPLIFT_DATA[currentTopic].tests[level];
      workspace.classList.remove("hidden");
      document.getElementById("testPromptTitle").textContent = activeTest.title;
      document.getElementById("testPromptDesc").textContent = activeTest.desc;
      document.getElementById("testTargetCode").textContent = activeTest.buggy || activeTest.target;
      testInput.value = activeTest.buggy || "";
      testInput.classList.remove("mistake");
      feedback.textContent = "Start typing...";
      feedback.style.color = "";
    });
  });

  testInput.addEventListener("input", () => {
    if (!activeTest) return;
    const typed = testInput.value;
    const target = activeTest.target;
    if (!target.startsWith(typed)) {
      testInput.classList.add("mistake");
      feedback.textContent = "⚠️ Mistake detected! Check red highlighted area.";
      feedback.style.color = "#ef4444";
    } else {
      testInput.classList.remove("mistake");
      feedback.textContent = "✅ Looking good so far...";
      feedback.style.color = "#10b981";
    }
  });

  document.getElementById("checkTestBtn").addEventListener("click", () => {
    if (!activeTest) return;
    if (testInput.value.trim() === activeTest.target.trim()) {
      feedback.textContent = "🎉 Perfect! Challenge completed (+20 XP)";
      feedback.style.color = "#10b981";
      testInput.classList.remove("mistake");
      state.xp += 20;
      saveState();
    } else {
      testInput.classList.add("mistake");
      feedback.textContent = "❌ Code match nahi hua. Syntax dobara check karo.";
      feedback.style.color = "#ef4444";
    }
  });
}

// ========== 3. QUIZ ==========
function renderQuiz() {
  const quizzes = CODEUPLIFT_DATA[currentTopic].quizzes;
  const qObj = quizzes[currentQuizIndex % quizzes.length];

  document.getElementById("quizCounter").textContent = `Question ${(currentQuizIndex % quizzes.length) + 1} of ${quizzes.length}`;
  document.getElementById("quizQuestion").textContent = qObj.q;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("nextQuizBtn").classList.add("hidden");

  const optionsDiv = document.getElementById("quizOptions");
  optionsDiv.innerHTML = "";

  qObj.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = opt;
    btn.onclick = () => {
      document.querySelectorAll(".quiz-opt-btn").forEach((b) => (b.disabled = true));
      state.quizTotal++;
      if (idx === qObj.answer) {
        btn.classList.add("correct");
        document.getElementById("quizFeedback").textContent = "✅ Correct! +15 XP";
        state.quizCorrect++;
        state.xp += 15;
      } else {
        btn.classList.add("wrong");
        document.getElementById("quizFeedback").textContent = `❌ Wrong! Correct answer: ${qObj.options[qObj.answer]}`;
      }
      saveState();
      document.getElementById("nextQuizBtn").classList.remove("hidden");
    };
    optionsDiv.appendChild(btn);
  });

  document.getElementById("nextQuizBtn").onclick = () => {
    currentQuizIndex++;
    renderQuiz();
  };
}

// ========== 4. GAME (SYNTAX SPRINT) ==========
function setupGame() {
  const startBtn = document.getElementById("startGameBtn");
  const input = document.getElementById("gameInput");
  const target = document.getElementById("gameTarget");

  function nextSnippet() {
    const pool = CODEUPLIFT_DATA[currentTopic].gameSnippets;
    currentGameSnippet = pool[Math.floor(Math.random() * pool.length)];
    target.textContent = currentGameSnippet;
    input.value = "";
  }

  startBtn.addEventListener("click", () => {
    clearInterval(gameInterval);
    gameScore = 0;
    gameTime = 30;
    document.getElementById("gameScore").textContent = gameScore;
    document.getElementById("gameTimer").textContent = gameTime;
    input.disabled = false;
    input.focus();
    nextSnippet();

    gameInterval = setInterval(() => {
      gameTime--;
      document.getElementById("gameTimer").textContent = gameTime;
      if (gameTime <= 0) {
        clearInterval(gameInterval);
        input.disabled = true;
        target.textContent = `Time's Up! Final Score: ${gameScore}`;
      }
    }, 1000);
  });

  input.addEventListener("input", () => {
    if (input.value === currentGameSnippet) {
      gameScore++;
      state.xp += 5;
      document.getElementById("gameScore").textContent = gameScore;
      saveState();
      nextSnippet();
    }
  });
}

// ========== 5. NOTES ==========
function renderNotes() {
  const notes = CODEUPLIFT_DATA[currentTopic].notes;
  const container = document.getElementById("notesContainer");
  container.innerHTML = "";
  notes.forEach((n) => {
    const div = document.createElement("div");
    div.className = "note-box";
    div.innerHTML = `<h3>${n.title}</h3><pre>${n.code}</pre>`;
    container.appendChild(div);
  });
}

// ========== 6. PROGRESS ==========
function renderProgress() {
  const grid = document.getElementById("progressGrid");
  grid.innerHTML = "";

  Object.entries(CODEUPLIFT_DATA).forEach(([key, data]) => {
    const done = data.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
    const total = data.lessons.length;
    const pct = Math.round((done / total) * 100);

    const box = document.createElement("div");
    box.className = "prog-box";
    box.innerHTML = `
      <h3>${data.name}</h3>
      <p>${done} of ${total} lessons completed (${pct}%)</p>
      <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
    `;
    grid.appendChild(box);
  });
}

// ========== 7. SETTINGS ==========
function setupSettings() {
  document.getElementById("saveNameBtn").addEventListener("click", () => {
    const newName = document.getElementById("settingName").value.trim();
    if (newName) {
      state.userName = newName;
      saveState();
    }
  });

  document.getElementById("settingThemeBtn").addEventListener("click", toggleTheme);

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all saved progress?")) {
      localStorage.removeItem("codeuplift_state");
      state = { ...DEFAULT_STATE };
      updateProfileUI();
      renderLesson();
      renderLessonList();
      renderProgress();
    }
  });
}