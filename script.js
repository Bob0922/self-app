const tips = {
  strengths: "自我优势体验：之后可以放入优势词卡、选择题或积极反馈练习。",
  memory: "自我记忆体验：之后可以设计一个回忆重要生活事件的小任务。",
  attention: "自我与注意：之后可以加入简单的注意力观察或反应体验。",
  portrait: "我的自我画像：之后可以汇总用户选择，生成温和的自我描述。"
};

const tipText = document.querySelector("#tip-text");
const buttons = document.querySelectorAll(".menu-button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    if (page === "strengths") {
      window.location.href = "strengths.html";
      return;
    }

    if (page === "memory") {
      window.location.href = "memory.html";
      return;
    }

    if (page === "attention") {
      window.location.href = "attention.html";
      return;
    }

    if (page === "portrait") {
      window.location.href = "profile.html";
      return;
    }

    if (page === "summary") {
      window.location.href = "summary.html";
      return;
    }

    tipText.textContent = tips[page];
  });
});
