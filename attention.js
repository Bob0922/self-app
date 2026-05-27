const identities = ["你", "朋友", "陌生人"];
const positions = ["left", "middle", "right"];
const positionNames = {
  left: "左",
  middle: "中",
  right: "右"
};
const totalTrials = 50;

let currentTrial = 0;
let currentLayout = {};
let currentStarPosition = "";
let trialStartTime = 0;
let records = [];
let acceptingResponse = false;

const intro = document.querySelector("#attention-intro");
const stage = document.querySelector("#attention-stage");
const resultPanel = document.querySelector("#attention-result");
const startButton = document.querySelector("#attention-start");
const countText = document.querySelector("#attention-count");
const feedback = document.querySelector("#attention-feedback");
const zones = document.querySelectorAll(".attention-zone");
const accuracyText = document.querySelector("#attention-accuracy");
const selfRtText = document.querySelector("#self-rt");
const otherRtText = document.querySelector("#other-rt");

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function formatPercent(correct, total) {
  if (total === 0) {
    return "0%";
  }

  return `${Math.round((correct / total) * 100)}%`;
}

function averageRt(items) {
  if (items.length === 0) {
    return "暂无数据";
  }

  const total = items.reduce((sum, item) => sum + item.reactionTime, 0);
  return `${Math.round(total / items.length)} ms`;
}

function buildTrial() {
  const shuffledIdentities = shuffle(identities);
  currentLayout = {
    left: shuffledIdentities[0],
    middle: shuffledIdentities[1],
    right: shuffledIdentities[2]
  };
  currentStarPosition = randomItem(positions);
}

function renderTrial() {
  countText.textContent = `第 ${currentTrial + 1} / ${totalTrials} 次`;

  zones.forEach((zone) => {
    const position = zone.dataset.position;
    const word = zone.querySelector(".identity-word");
    const star = zone.querySelector(".star");
    const label = zone.querySelector(".zone-label");

    word.textContent = currentLayout[position];
    label.textContent = positionNames[position];
    star.classList.toggle("visible", position === currentStarPosition);
    zone.classList.remove("correct-flash", "wrong-flash");
  });

  feedback.textContent = "看到星星后，请点击它所在的区域。";
  trialStartTime = performance.now();
  acceptingResponse = true;
}

function showNextTrial() {
  if (currentTrial >= totalTrials) {
    finishTask();
    return;
  }

  buildTrial();
  renderTrial();
}

function finishTask() {
  const correctRecords = records.filter((record) => record.correct);
  const selfStarRecords = records.filter((record) => record.starIdentity === "你");
  const otherStarRecords = records.filter((record) => record.starIdentity !== "你");
  const selfRt = getAverageRt(selfStarRecords);
  const otherRt = getAverageRt(otherStarRecords);
  const accuracy = Math.round((correctRecords.length / records.length) * 100);

  accuracyText.textContent = formatPercent(correctRecords.length, records.length);
  selfRtText.textContent = formatRt(selfRt);
  otherRtText.textContent = formatRt(otherRt);

  localStorage.setItem("selfAttentionResult", JSON.stringify({
    totalCorrect: correctRecords.length,
    totalTrials: records.length,
    accuracy,
    selfRt,
    otherRt,
    attentionBias: selfRt !== null && otherRt !== null ? otherRt - selfRt : null,
    records,
    completedAt: new Date().toISOString()
  }));

  stage.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  startButton.textContent = "再体验一次";
  startButton.classList.remove("hidden");

  console.table(records);
  window.attentionRecords = records;
}

function startTask() {
  currentTrial = 0;
  records = [];
  intro.classList.add("hidden");
  resultPanel.classList.add("hidden");
  stage.classList.remove("hidden");
  startButton.classList.add("hidden");
  showNextTrial();
}

function getAverageRt(items) {
  if (items.length === 0) {
    return null;
  }

  const total = items.reduce((sum, item) => sum + item.reactionTime, 0);
  return Math.round(total / items.length);
}

function formatRt(value) {
  return value === null ? "暂无数据" : `${value} ms`;
}

startButton.addEventListener("click", startTask);

zones.forEach((zone) => {
  zone.addEventListener("click", () => {
    if (!acceptingResponse) {
      return;
    }

    acceptingResponse = false;
    const clickedPosition = zone.dataset.position;
    const correct = clickedPosition === currentStarPosition;
    const reactionTime = Math.round(performance.now() - trialStartTime);

    records.push({
      trialNumber: currentTrial + 1,
      leftIdentity: currentLayout.left,
      middleIdentity: currentLayout.middle,
      rightIdentity: currentLayout.right,
      starPosition: currentStarPosition,
      starIdentity: currentLayout[currentStarPosition],
      clickedPosition,
      correct,
      reactionTime
    });

    zone.classList.add(correct ? "correct-flash" : "wrong-flash");
    feedback.textContent = correct ? "正确。" : `星星在${positionNames[currentStarPosition]}边。`;
    currentTrial += 1;

    setTimeout(showNextTrial, 280);
  });
});
