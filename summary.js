function readResult(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (error) {
    return null;
  }
}

const data = {
  strengths: readResult("selfStrengthsResult"),
  memory: readResult("selfMemoryResult"),
  attention: readResult("selfAttentionResult"),
  profile: readResult("selfProfileResult")
};

const statusBox = document.querySelector("#summary-status");
const summaryTitle = document.querySelector("#summary-title");
const processingText = document.querySelector("#processing-text");
const adviceText = document.querySelector("#advice-text");
const knowledgeText = document.querySelector("#knowledge-text");

const completedItems = [
  { key: "strengths", name: "自我优势体验", href: "strengths.html" },
  { key: "memory", name: "自我记忆体验", href: "memory.html" },
  { key: "attention", name: "自我与注意", href: "attention.html" },
  { key: "profile", name: "我的自我画像", href: "profile.html" }
];

function isHighMemory() {
  return data.memory && data.memory.memoryBias !== null && data.memory.memoryBias >= 10;
}

function isHighAttentionBias() {
  return data.attention && data.attention.attentionBias !== null && data.attention.attentionBias >= 40;
}

function isHighExploration() {
  return (data.profile && data.profile.levels.exploration === "high") ||
    (data.strengths && data.strengths.explorationLevel === "high");
}

function isHighStability() {
  return data.profile && data.profile.levels.stability === "high";
}

function isHighFocus() {
  return data.profile && data.profile.levels.focus === "high";
}

function isLowAcceptance() {
  return data.profile && data.profile.levels.acceptance === "low";
}

function getSummary() {
  const missingCount = completedItems.filter((item) => !data[item.key]).length;

  if (isHighMemory() && isHighAttentionBias()) {
    return {
      title: "你对和自己有关的信息比较敏感，也比较容易把它留在记忆里。",
      processing: "在这次体验里，和“我”有关的线索可能更快抓住了你的注意，也更容易被你记住。这说明你的大脑会自然地把自我相关信息放在比较重要的位置。",
      advice: "今天可以试着把一个重要任务和个人意义连接起来，比如写下“这件事和我想成为的人有什么关系”。",
      knowledge: "心理学中常说的自我参照效应，指的是当信息和自己产生联系时，人们往往会加工得更深入，也更可能记住它。"
    };
  }

  if (isHighExploration() && isHighStability()) {
    return {
      title: "你既愿意探索自己，也有不错的内在稳定感。",
      processing: "你的优势体验和自我画像共同显示，你可能比较愿意理解自己的兴趣、价值和变化，同时也能在不确定时慢慢回到自己的节奏。",
      advice: "今天可以做一个小小的新尝试，再记录它带给你的感受。探索不需要很大，稳定也可以在微小经验里建立。",
      knowledge: "自我探索和自我稳定并不冲突。一个人可以一边保持核心感，一边通过新经验更新对自己的理解。"
    };
  }

  if (isHighFocus() && isLowAcceptance()) {
    return {
      title: "你可能很会觉察自己，也值得给自己多一点温和。",
      processing: "你的结果更像是“自我关注较高，但自我接纳还在练习中”。这不代表不好，只说明你可能容易注意到自己的状态，也可能对自己要求比较细。",
      advice: "今天可以把一句“我应该做得更好”改写成“我正在学习怎么做得更适合自己”。",
      knowledge: "自我关注能帮助我们觉察情绪和行为，但如果缺少接纳，觉察也可能变成压力。温和地看见自己，是自我理解的重要部分。"
    };
  }

  if (data.memory && data.memory.totalAccuracy >= 75) {
    return {
      title: "你在这次体验中对词语信息保持了不错的记忆表现。",
      processing: "你的记忆测试正确率较高，说明你对刚才出现过的信息有比较清晰的识别。若“像我”词汇正确率更高，可能带有一点自我参照效应。",
      advice: "今天可以用“和我有什么关系”来帮助记住一条新知识，让抽象信息变得更贴近自己。",
      knowledge: "记忆不是简单复制信息。我们越主动加工、联想和赋予意义，信息越可能留下痕迹。"
    };
  }

  if (data.strengths && data.strengths.accuracy >= 80) {
    return {
      title: "你在规则学习和匹配判断中表现得比较稳定。",
      processing: "自我优势体验里，你能较好地记住并判断“你、朋友、陌生人”和图形的对应关系。这提示你在简单规则下能保持清晰加工，也为后续理解自己的反应方式提供了一个小线索。",
      advice: "今天可以把一个复杂任务拆成三条简单规则，再一步一步完成。",
      knowledge: "很多心理学小实验会先让人学习一组规则，再观察反应。我们看的不是“好坏”，而是信息如何被理解、记住和使用。"
    };
  }

  if (data.attention && data.attention.accuracy >= 80) {
    return {
      title: "你在注意任务中能比较稳定地捕捉目标线索。",
      processing: "你对星星位置的判断比较准确，说明在这个简短任务里，你能较好地把注意集中在目标上。反应时差异可以作为一个有趣线索，但不能单独说明结论。",
      advice: "今天可以给自己安排一个短时专注窗口，比如 10 分钟只做一件小事，观察注意力的流动。",
      knowledge: "注意力像一个聚光灯，会被目标、情绪、意义和自我相关线索共同影响。"
    };
  }

  if (missingCount >= 2) {
    return {
      title: "你的自我总结已经有了轮廓，还可以通过更多体验变得更完整。",
      processing: "目前有些模块还没有结果，所以这份总结会比较轻。完成优势、记忆、注意和画像后，反馈会更能反映不同自我加工线索的组合。",
      advice: "可以先从最感兴趣的一个模块开始，不需要一次全部做完。",
      knowledge: "心理学体验更适合用来帮助觉察，而不是给人下结论。越多元的线索，越适合形成温和而立体的自我理解。"
    };
  }

  return {
    title: "你正在用多种方式认识自己，这本身就是一种自我探索。",
    processing: "从已有结果看，你的注意、记忆和自我画像呈现出一些个人化线索。它们不是固定标签，而是帮助你观察自己如何处理“和我有关”的信息。",
    advice: "今天可以选一个最有触动的结果，写下它让你想到的一个生活片段。",
    knowledge: "自我不是单一答案，而是一组会随情境变化的经验、记忆、关系和价值感。"
  };
}

function renderStatus() {
  statusBox.innerHTML = completedItems.map((item) => {
    const done = Boolean(data[item.key]);
    const label = done ? "已完成" : "待体验";
    const className = done ? "done" : "todo";

    return `
      <a class="status-pill ${className}" href="${item.href}">
        <span>${item.name}</span>
        <strong>${label}</strong>
      </a>
    `;
  }).join("");
}

function renderSummary() {
  const summary = getSummary();
  summaryTitle.textContent = summary.title;
  processingText.textContent = summary.processing;
  adviceText.textContent = summary.advice;
  knowledgeText.textContent = summary.knowledge;
}

renderStatus();
renderSummary();
