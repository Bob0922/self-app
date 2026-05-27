const questions = [
  { text: "我经常觉察到自己当下的想法和感受。", dimension: "focus" },
  { text: "在人群中，我会留意别人如何看待我。", dimension: "focus" },
  { text: "即使环境变化，我也大致知道自己重视什么。", dimension: "stability" },
  { text: "遇到不确定时，我通常能慢慢找回自己的节奏。", dimension: "stability" },
  { text: "我能接纳自己不完美或状态不好的时候。", dimension: "acceptance" },
  { text: "当我犯错时，我愿意用比较温和的方式看待自己。", dimension: "acceptance" },
  { text: "我愿意尝试新的方式来理解自己。", dimension: "exploration" },
  { text: "我会好奇自己的兴趣、价值观或人生方向。", dimension: "exploration" },
  { text: "我能在关注自己和回应外界之间保持一定平衡。", dimension: "stability" },
  { text: "我愿意把一些日常经历当作认识自己的线索。", dimension: "exploration" }
];

const dimensionNames = {
  focus: "自我关注",
  stability: "自我稳定感",
  acceptance: "自我接纳",
  exploration: "自我探索"
};

const portraits = {
  inner: {
    name: "内在观察型",
    description: "你对自己的内在变化比较敏感，容易觉察想法和情绪的细微变化。",
    explanation: "这种画像更像是一种细致的自我观察状态。你可能习惯先向内看，理解自己为什么这样想、这样感受。",
    suggestion: "今天可以写下一个让你有感受的小瞬间，只记录，不急着评价。"
  },
  sensitive: {
    name: "外界敏感型",
    description: "你比较容易感受到外界反馈，也会在关系和环境变化中调整自己。",
    explanation: "这说明你对人与情境有较强的感受力。它可以帮助你理解他人，也提醒你给自己留一点安静空间。",
    suggestion: "今天可以给自己设一个小边界，比如留出十分钟不回应消息，只照顾自己的节奏。"
  },
  growth: {
    name: "探索成长型",
    description: "你对认识自己保持好奇，愿意通过新经验慢慢看见更多可能性。",
    explanation: "这种画像带有开放和成长的特点。你可能不急着给自己下定义，而是愿意在尝试中更新对自己的理解。",
    suggestion: "今天可以选择一个很小的新尝试，比如换一条散步路线，观察它带给你的感受。"
  },
  balanced: {
    name: "稳定平衡型",
    description: "你通常能在自我理解、接纳和行动之间保持较平稳的状态。",
    explanation: "这说明你和自己的关系比较稳定，遇到波动时也较容易回到自己的中心。",
    suggestion: "今天可以继续保持一个让你舒服的小习惯，并认真感受它带来的稳定感。"
  }
};

let currentIndex = 0;
const answers = [];

const stage = document.querySelector("#profile-stage");
const resultPanel = document.querySelector("#profile-result");
const countText = document.querySelector("#profile-count");
const questionCard = document.querySelector("#question-card");
const questionText = document.querySelector("#question-text");
const dimensionLabel = document.querySelector("#dimension-label");
const scaleButtons = document.querySelectorAll("#scale-row button");
const badge = document.querySelector("#portrait-badge");
const profileType = document.querySelector("#profile-type");
const description = document.querySelector("#profile-description");
const explanation = document.querySelector("#profile-explanation");
const suggestion = document.querySelector("#profile-suggestion");

function renderQuestion() {
  const question = questions[currentIndex];
  countText.textContent = `第 ${currentIndex + 1} / ${questions.length} 题`;
  questionText.textContent = question.text;
  dimensionLabel.textContent = dimensionNames[question.dimension];
  questionCard.classList.remove("fade-in");
  window.requestAnimationFrame(() => {
    questionCard.classList.add("fade-in");
  });
}

function getScores() {
  return answers.reduce((scores, answer) => {
    scores[answer.dimension] += answer.score;
    return scores;
  }, {
    focus: 0,
    stability: 0,
    acceptance: 0,
    exploration: 0
  });
}

function choosePortrait(scores) {
  if (scores.stability + scores.acceptance >= 23) {
    return portraits.balanced;
  }

  if (scores.exploration >= scores.focus && scores.exploration >= scores.stability) {
    return portraits.growth;
  }

  if (scores.focus >= 8 && scores.stability <= 10) {
    return portraits.sensitive;
  }

  return portraits.inner;
}

function showResult() {
  const scores = getScores();
  const portrait = choosePortrait(scores);
  const maxScore = {
    focus: 10,
    stability: 15,
    acceptance: 10,
    exploration: 15
  };

  badge.textContent = portrait.name;
  profileType.textContent = portrait.name;
  description.textContent = portrait.description;
  explanation.textContent = portrait.explanation;
  suggestion.textContent = portrait.suggestion;

  localStorage.setItem("selfProfileResult", JSON.stringify({
    portraitName: portrait.name,
    scores,
    levels: {
      focus: scores.focus / maxScore.focus >= 0.75 ? "high" : scores.focus / maxScore.focus >= 0.5 ? "medium" : "low",
      stability: scores.stability / maxScore.stability >= 0.75 ? "high" : scores.stability / maxScore.stability >= 0.5 ? "medium" : "low",
      acceptance: scores.acceptance / maxScore.acceptance >= 0.75 ? "high" : scores.acceptance / maxScore.acceptance >= 0.5 ? "medium" : "low",
      exploration: scores.exploration / maxScore.exploration >= 0.75 ? "high" : scores.exploration / maxScore.exploration >= 0.5 ? "medium" : "low"
    },
    description: portrait.description,
    completedAt: new Date().toISOString()
  }));

  stage.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  resultPanel.classList.remove("result-pop");
  window.requestAnimationFrame(() => {
    resultPanel.classList.add("result-pop");
  });
}

scaleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = questions[currentIndex];
    answers.push({
      dimension: question.dimension,
      score: Number(button.dataset.score)
    });

    currentIndex += 1;

    if (currentIndex >= questions.length) {
      showResult();
      return;
    }

    renderQuestion();
  });
});

renderQuestion();
