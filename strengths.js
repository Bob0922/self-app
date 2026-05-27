const correctPairs = {
  "你": "circle",
  "朋友": "square",
  "陌生人": "triangle"
};

const trials = [
  { word: "你", shape: "circle" },
  { word: "朋友", shape: "square" },
  { word: "陌生人", shape: "triangle" },
  { word: "你", shape: "triangle" },
  { word: "朋友", shape: "circle" },
  { word: "陌生人", shape: "square" }
];

let currentIndex = 0;
let score = 0;

const learningPanel = document.querySelector("#learning-panel");
const taskPanel = document.querySelector("#task-panel");
const startButton = document.querySelector("#start-button");
const choiceRow = document.querySelector("#choice-row");
const taskCount = document.querySelector("#task-count");
const stimulusWord = document.querySelector("#stimulus-word");
const stimulusShape = document.querySelector("#stimulus-shape");
const feedback = document.querySelector("#feedback");
const choiceButtons = document.querySelectorAll(".choice-button");

function showTrial() {
  const trial = trials[currentIndex];
  taskCount.textContent = `第 ${currentIndex + 1} 题 / 共 ${trials.length} 题`;
  stimulusWord.textContent = trial.word;
  stimulusShape.className = `stimulus-shape shape-${trial.shape}`;
  feedback.textContent = "请判断这个组合是否匹配。";
}

function finishTask() {
  const accuracy = Math.round((score / trials.length) * 100);

  localStorage.setItem("selfStrengthsResult", JSON.stringify({
    score,
    total: trials.length,
    accuracy,
    explorationLevel: accuracy >= 80 ? "high" : accuracy >= 50 ? "medium" : "low",
    completedAt: new Date().toISOString()
  }));

  taskCount.textContent = "任务完成";
  stimulusWord.textContent = "完成";
  stimulusShape.className = "stimulus-shape shape-circle";
  feedback.textContent = `你答对了 ${score} / ${trials.length} 题。这个结果只是体验反馈，不代表正式心理测评。`;
  choiceRow.classList.add("hidden");
  startButton.textContent = "再做一次";
  startButton.classList.remove("hidden");
}

startButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  learningPanel.classList.add("hidden");
  taskPanel.classList.remove("hidden");
  choiceRow.classList.remove("hidden");
  startButton.classList.add("hidden");
  showTrial();
});

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const trial = trials[currentIndex];
    const isMatch = correctPairs[trial.word] === trial.shape;
    const userSaysMatch = button.dataset.answer === "match";

    if (isMatch === userSaysMatch) {
      score += 1;
      feedback.textContent = "回答正确。";
    } else {
      feedback.textContent = "这一次不太对，继续试试。";
    }

    currentIndex += 1;

    setTimeout(() => {
      if (currentIndex >= trials.length) {
        finishTask();
        return;
      }

      showTrial();
    }, 650);
  });
});
