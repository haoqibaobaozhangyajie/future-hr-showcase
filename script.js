const counters = document.querySelectorAll(".counter");
const rangeInput = document.getElementById("candidateRange");
const rangeValue = document.getElementById("rangeValue");
const scenarioSwitcher = document.getElementById("scenarioSwitcher");
const scenarioDescription = document.getElementById("scenarioDescription");
const sceneTime = document.getElementById("sceneTime");

const journeySteps = Array.from(document.querySelectorAll(".journey-step"));
const journeyCandidate = document.getElementById("journeyCandidate");
const journeyStage = document.getElementById("journeyStage");
const journeyRole = document.getElementById("journeyRole");
const journeySource = document.getElementById("journeySource");
const journeyRisk = document.getElementById("journeyRisk");
const journeyActionTitle = document.getElementById("journeyActionTitle");
const journeyActionCopy = document.getElementById("journeyActionCopy");
const journeyOutput = document.getElementById("journeyOutput");
const journeyNext = document.getElementById("journeyNext");
const journeyToken = document.getElementById("journeyToken");
const journeyProgress = document.getElementById("journeyProgress");
const scoreLabelOne = document.getElementById("scoreLabelOne");
const scoreLabelTwo = document.getElementById("scoreLabelTwo");
const scoreLabelThree = document.getElementById("scoreLabelThree");
const scoreValueOne = document.getElementById("scoreValueOne");
const scoreValueTwo = document.getElementById("scoreValueTwo");
const scoreValueThree = document.getElementById("scoreValueThree");
const scoreBarOne = document.getElementById("scoreBarOne");
const scoreBarTwo = document.getElementById("scoreBarTwo");
const scoreBarThree = document.getElementById("scoreBarThree");

const stageValueNodes = Array.from({ length: 5 }, (_, index) => document.getElementById(`stageValue${index}`));
const stageBarNodes = Array.from({ length: 5 }, (_, index) => document.getElementById(`stageBar${index}`));
const insightSpeed = document.getElementById("insightSpeed");
const insightCoverage = document.getElementById("insightCoverage");
const insightClarity = document.getElementById("insightClarity");

const journeyScenes = [
  {
    candidate: "候选人 A-17",
    stage: "人才发现",
    role: "高级算法招聘",
    source: "公开信息画像 + 公司验证",
    risk: "履历跨度待验证",
    actionTitle: "从公开信息中定位目标候选人",
    actionCopy: "按照目标 JD 的技能、行业、公司与职级信号筛出高潜人选，并同步做公司真实性校验。",
    output: "候选人画像 + 初筛摘要",
    next: "下一步：发起简历理解",
    progress: 6,
    scores: [
      { label: "岗位匹配", value: 82 },
      { label: "信息可信度", value: 76 },
      { label: "自动化完成度", value: 64 },
    ],
  },
  {
    candidate: "候选人 A-17",
    stage: "简历理解",
    role: "高级算法招聘",
    source: "PDF 简历 + 项目经历抽取",
    risk: "项目深度待追问",
    actionTitle: "把非结构化简历变成结构化数据",
    actionCopy: "自动提取教育、经历、技能与业务跨度，形成 HR 可以快速对比的候选人摘要。",
    output: "结构化简历 + 候选人快照",
    next: "下一步：进入 AI 初面",
    progress: 28,
    scores: [
      { label: "解析完整度", value: 91 },
      { label: "JD 贴合度", value: 84 },
      { label: "信息缺口", value: 38 },
    ],
  },
  {
    candidate: "候选人 A-17",
    stage: "AI 初面",
    role: "高级算法招聘",
    source: "语音面试 + 多轮追问",
    risk: "管理跨度仍需核验",
    actionTitle: "通过多风格 AI 面试做结构化追问",
    actionCopy: "在中立、压力、灵活等不同风格下追问项目细节，沉淀 STAR 证据链与一致性判断。",
    output: "面试摘要 + STAR 证据链",
    next: "下一步：评估是否进入谈薪",
    progress: 52,
    scores: [
      { label: "面试表现", value: 88 },
      { label: "逻辑一致性", value: 86 },
      { label: "表达完成度", value: 79 },
    ],
  },
  {
    candidate: "候选人 A-17",
    stage: "谈薪策略",
    role: "高级算法招聘",
    source: "报价区间 + 风格判断",
    risk: "期望薪资略高于预算",
    actionTitle: "把薪资沟通从经验判断变成策略博弈",
    actionCopy: "系统识别候选人的谈判风格、价格锚点与让步节奏，辅助 HR 设计沟通路径。",
    output: "议价建议 + 风险提醒",
    next: "下一步：提交 hiring 决策",
    progress: 77,
    scores: [
      { label: "预算可达性", value: 68 },
      { label: "接受概率", value: 74 },
      { label: "风险可控度", value: 81 },
    ],
  },
  {
    candidate: "候选人 A-17",
    stage: "中台回写",
    role: "高级算法招聘",
    source: "候选人统一视图",
    risk: "排期与后续推进节奏",
    actionTitle: "把候选人状态、日志和下一动作写回工作台",
    actionCopy: "HR 看到的不再是分散对话，而是阶段位置、关键证据、风险与下一步动作。",
    output: "统一候选人卡片 + 流程日志",
    next: "下一步：进入 Offer / Onboarding",
    progress: 94,
    scores: [
      { label: "流程清晰度", value: 93 },
      { label: "动作可追踪性", value: 95 },
      { label: "协同效率", value: 89 },
    ],
  },
];

const scenarios = {
  core: {
    description: "社招核心岗：更关注结构化筛选、AI 面试效率与后续转化质量。",
    ratios: [1, 0.34, 0.14, 0.06, 0.03],
    insights: {
      speed: "61%",
      coverage: "91%",
      clarity: "88%",
    },
  },
  campus: {
    description: "校招海选：更强调大批量简历理解、快速 shortlist 与统一初筛标准。",
    ratios: [1, 0.22, 0.09, 0.03, 0.02],
    insights: {
      speed: "72%",
      coverage: "86%",
      clarity: "83%",
    },
  },
  executive: {
    description: "中高端猎头：更强调画像验证、深度面试、谈薪策略与高质量推进。",
    ratios: [1, 0.42, 0.18, 0.08, 0.05],
    insights: {
      speed: "49%",
      coverage: "95%",
      clarity: "92%",
    },
  },
};

let activeScenario = "core";
let activeJourneyIndex = 0;
let journeyInterval = null;

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1400;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    counter.textContent = `${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function runCounters() {
  counters.forEach((counter) => animateCounter(counter));
}

function renderJourney(index) {
  const scene = journeyScenes[index];
  activeJourneyIndex = index;

  journeyCandidate.textContent = scene.candidate;
  journeyStage.textContent = scene.stage;
  journeyRole.textContent = scene.role;
  journeySource.textContent = scene.source;
  journeyRisk.textContent = scene.risk;
  journeyActionTitle.textContent = scene.actionTitle;
  journeyActionCopy.textContent = scene.actionCopy;
  journeyOutput.textContent = scene.output;
  journeyNext.textContent = scene.next;

  scoreLabelOne.textContent = scene.scores[0].label;
  scoreLabelTwo.textContent = scene.scores[1].label;
  scoreLabelThree.textContent = scene.scores[2].label;
  scoreValueOne.textContent = scene.scores[0].value;
  scoreValueTwo.textContent = scene.scores[1].value;
  scoreValueThree.textContent = scene.scores[2].value;
  scoreBarOne.style.width = `${scene.scores[0].value}%`;
  scoreBarTwo.style.width = `${scene.scores[1].value}%`;
  scoreBarThree.style.width = `${scene.scores[2].value}%`;

  journeyToken.style.left = `${scene.progress}%`;
  journeyProgress.style.width = `calc(${scene.progress}% - 10px)`;

  journeySteps.forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });
}

function startJourneyAutoplay() {
  if (journeyInterval) {
    clearInterval(journeyInterval);
  }

  journeyInterval = setInterval(() => {
    const nextIndex = (activeJourneyIndex + 1) % journeyScenes.length;
    renderJourney(nextIndex);
  }, 2600);
}

function updateScenarioButtons() {
  const buttons = scenarioSwitcher.querySelectorAll(".scenario-pill");
  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.scenario === activeScenario);
  });
}

function updateFunnel() {
  const total = Number(rangeInput.value);
  const scenario = scenarios[activeScenario];
  const counts = scenario.ratios.map((ratio) => Math.max(1, Math.round(total * ratio)));

  rangeValue.textContent = total.toString();
  scenarioDescription.textContent = scenario.description;

  counts.forEach((count, index) => {
    const ratio = scenario.ratios[index];
    stageValueNodes[index].textContent = count.toString();
    stageBarNodes[index].style.width = `${Math.max(ratio * 100, 6)}%`;
  });

  insightSpeed.textContent = scenario.insights.speed;
  insightCoverage.textContent = scenario.insights.coverage;
  insightClarity.textContent = scenario.insights.clarity;
}

function updateSceneTime() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  });

  sceneTime.textContent = `${formatter.format(new Date())} Asia/Shanghai`;
}

journeySteps.forEach((button, index) => {
  button.addEventListener("click", () => {
    renderJourney(index);
    startJourneyAutoplay();
  });
});

rangeInput.addEventListener("input", updateFunnel);

scenarioSwitcher.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (!target.matches(".scenario-pill")) {
    return;
  }

  activeScenario = target.dataset.scenario || "core";
  updateScenarioButtons();
  updateFunnel();
});

runCounters();
renderJourney(0);
startJourneyAutoplay();
updateScenarioButtons();
updateFunnel();
updateSceneTime();
setInterval(updateSceneTime, 30000);
