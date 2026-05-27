const oldWords = ["外向", "焦虑", "努力", "敏感", "拖延", "幽默", "安静", "自律", "冲动", "温和"];
const newWords = ["乐观", "固执", "勇敢", "紧张", "细心", "独立", "热情", "犹豫", "坦率", "谨慎"];

let wordIndex = 0;
let testIndex = 0;
let selfRatings = {};
let testWords = [];
let testAnswers = [];

const intro = document.querySelector("#memory-intro");
const stage = document.querySelector("#memory-stage");
const recallPanel = document.querySelector("#recall-panel");
const testStage = document.querySelector("#test-stage");
const resultPanel = document.querySelector("#result-panel");
const startButton = document.querySelector("#memory-start");
const wordCount = document.querySelector("#word-count");
const memoryWord = document.querySelector("#memory-word");
const selfButtons = document.querySelectorAll("[data-self]");
const testCount = document.querySelector("#test-count");
const testWord = document.querySelector("#test-word");
const seenButtons = document.querySelectorAll("[data-seen]");
const totalAccuracy = document.querySelector("#total-accuracy");
const selfAccuracy = document.querySelector("#self-accuracy");
const notSelfAccuracy = document.querySelector("#not-self-accuracy");

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function showNextWord() {
  if (wordIndex >= oldWords.length) {
    stage.classList.add("hidden");
    recallPanel.classList.remove("hidden");
    startButton.textContent = "进入记忆测试";
    startButton.classList.remove("hidden");
    return;
  }

  wordCount.textContent = `第 ${wordIndex + 1} 个词 / 共 ${oldWords.length} 个`;
  memoryWord.textContent = oldWords[wordIndex];
}

function startRatingStage() {
  wordIndex = 0;
  selfRatings = {};
  intro.classList.add("hidden");
  recallPanel.classList.add("hidden");
  testStage.classList.add("hidden");
  resultPanel.classList.add("hidden");
  stage.classList.remove("hidden");
  startButton.classList.add("hidden");
  showNextWord();
}

function startMemoryTest() {
  testIndex = 0;
  testAnswers = [];
  testWords = shuffle([
    ...oldWords.map((word) => ({ word, type: "old" })),
    ...newWords.map((word) => ({ word, type: "new" }))
  ]);

  recallPanel.classList.add("hidden");
  testStage.classList.remove("hidden");
  startButton.classList.add("hidden");
  showTestWord();
}

function showTestWord() {
  const current = testWords[testIndex];
  testCount.textContent = `第 ${testIndex + 1} 题 / 共 ${testWords.length} 题`;
  testWord.textContent = current.word;
}

function formatPercent(correct, total) {
  if (total === 0) {
    return "暂无数据";
  }

  return `${Math.round((correct / total) * 100)}%`;
}

function finishTest() {
  const totalCorrect = testAnswers.filter((answer) => answer.correct).length;
  const selfOldAnswers = testAnswers.filter((answer) => answer.type === "old" && selfRatings[answer.word] === "yes");
  const notSelfOldAnswers = testAnswers.filter((answer) => answer.type === "old" && selfRatings[answer.word] === "no");
  const selfCorrect = selfOldAnswers.filter((answer) => answer.correct).length;
  const notSelfCorrect = notSelfOldAnswers.filter((answer) => answer.correct).length;
  const totalRate = Math.round((totalCorrect / testAnswers.length) * 100);
  const selfRate = selfOldAnswers.length > 0 ? Math.round((selfCorrect / selfOldAnswers.length) * 100) : null;
  const notSelfRate = notSelfOldAnswers.length > 0 ? Math.round((notSelfCorrect / notSelfOldAnswers.length) * 100) : null;

  totalAccuracy.textContent = `${totalRate}%`;
  selfAccuracy.textContent = formatPercent(selfCorrect, selfOldAnswers.length);
  notSelfAccuracy.textContent = formatPercent(notSelfCorrect, notSelfOldAnswers.length);

  localStorage.setItem("selfMemoryResult", JSON.stringify({
    totalCorrect,
    totalTrials: testAnswers.length,
    totalAccuracy: totalRate,
    selfAccuracy: selfRate,
    notSelfAccuracy: notSelfRate,
    selfRatedWords: selfOldAnswers.map((answer) => answer.word),
    notSelfRatedWords: notSelfOldAnswers.map((answer) => answer.word),
    memoryBias: selfRate !== null && notSelfRate !== null ? selfRate - notSelfRate : null,
    completedAt: new Date().toISOString()
  }));

  testStage.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  startButton.textContent = "再体验一次";
  startButton.classList.remove("hidden");
}

startButton.addEventListener("click", () => {
  if (!intro.classList.contains("hidden") || resultPanel.classList.contains("hidden") === false) {
    startRatingStage();
    return;
  }

  startMemoryTest();
});

selfButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selfRatings[oldWords[wordIndex]] = button.dataset.self;
    wordIndex += 1;
    showNextWord();
  });
});

seenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const current = testWords[testIndex];
    const userAnswer = button.dataset.seen;

    testAnswers.push({
      word: current.word,
      type: current.type,
      correct: userAnswer === current.type
    });

    testIndex += 1;

    if (testIndex >= testWords.length) {
      finishTest();
      return;
    }

    showTestWord();
  });
});
