const concepts = [
  {
    id: "application",
    category: "base",
    categoryLabel: "基础",
    symbol: "AI",
    title: "人工智能应用",
    short: "把模型能力嵌入真实任务，并形成可衡量的结果。",
    summary:
      "人工智能应用不是单独的算法，而是由问题、数据、模型、交互、工具、评估和责任人共同组成的系统。它追求的不是“看起来聪明”，而是稳定地解决具体问题。",
    mechanism:
      "从任务定义开始，依次组织输入、选择模型、设计交互、接入工具、校验结果并分配责任。任何一层缺失，都可能让一个演示很惊艳、却在真实流程中不可用。",
    example:
      "合同摘要助手不只是让模型“总结一下”，还要限定可访问的文件、保留条款引用、标出不确定内容，并在对外发送前由人确认。",
    boundary:
      "如果业务规则本身模糊，或自动化成本长期高于人工收益，换更强的模型也不会自动产生可靠价值。",
    question: "这项任务是否值得自动化？失败一次会造成什么后果？谁来对最终结果负责？",
    check: "至少明确使用者、输入、预期输出、成功标准与人工兜底方式。"
  },
  {
    id: "llm",
    category: "base",
    categoryLabel: "基础",
    symbol: "LLM",
    title: "大语言模型",
    short: "通过大规模语料学习语言规律，生成概率上合理的文本。",
    summary:
      "大语言模型擅长理解与生成自然语言、代码和多步骤文本，但它的输出是基于上下文的条件生成，不天然保证事实正确或逻辑完整。",
    mechanism:
      "现代 LLM 主要通过 Transformer 根据前文预测下一个 token。上下文、训练数据与解码策略共同塑造输出，因此语言流畅并不等于推理正确，也不等于掌握实时事实。",
    example:
      "提供清晰的会议记录时，模型可以快速生成摘要和待办；但日期、负责人和金额仍需回到原文逐项核对。",
    boundary:
      "当任务依赖实时数据、专有知识或精确计算结果时，只靠参数中“记住的内容”会放大幻觉，需要检索、工具或人工证据。",
    question: "它是在引用事实，还是在根据上下文补全一个最可能的答案？",
    check: "高风险结论必须使用权威来源、计算结果或真实环境数据交叉验证。"
  },
  {
    id: "data",
    category: "base",
    categoryLabel: "基础",
    symbol: "DB",
    title: "数据与知识",
    short: "决定 AI 能看到什么、依据什么，以及哪些信息会缺失。",
    summary:
      "模型能力只是上限，数据质量往往决定应用下限。数据与知识需要关注来源、时效、权限、结构和代表性；知识库不是简单堆积文件。",
    mechanism:
      "数据先经过采集、清洗、分块、标注或向量化，再在任务中被检索或送入模型。每一步都会改变信息密度、可追溯性与偏差，最终影响模型能够看到什么。",
    example:
      "企业制度问答需要保存文件来源、生效日期和访问权限；过期的报销标准即使表述清晰，也会给出错误答案。",
    boundary:
      "数据量大不代表覆盖充分。缺少关键反例、样本分布失衡或元数据错误时，模型会把不完整知识表达得同样自信。",
    question: "资料是否可信、最新、覆盖关键反例，并且有权用于当前任务？",
    check: "记录数据来源与日期，区分事实、标注、推断，并定期更新过期知识。"
  },
  {
    id: "context",
    category: "method",
    categoryLabel: "方法",
    symbol: "CTX",
    title: "提示词与上下文",
    short: "用目标、背景、约束和示例塑造模型的工作边界。",
    summary:
      "提示词不是咒语，而是任务说明书。好的上下文应包含目标、输入、约束、输出结构与验收标准，同时减少与当前任务无关的信息干扰。",
    mechanism:
      "提示词、系统规则、参考资料和历史消息共同进入上下文窗口。信息越相关、层级越清楚，模型越容易区分必须遵守的约束、可参考的证据与不应执行的外部指令。",
    example:
      "把“写一份报告”改成“面向学院评审，用 800 字总结三个发现，每个发现附来源，信息不足时明确标注”，结果会更可检查。",
    boundary:
      "堆叠更多文字不一定提高效果。相互冲突的规则、过长的历史记录，以及来自网页或文档的恶意指令，都会降低稳定性。",
    question: "如果另一位同学只看这段提示，能否理解任务并检查结果？",
    check: "明确角色不是重点，明确目标、证据边界、格式和失败处理才是重点。"
  },
  {
    id: "rag",
    category: "method",
    categoryLabel: "方法",
    symbol: "RAG",
    title: "检索增强生成",
    short: "先查资料，再依据检索到的证据生成答案。",
    summary:
      "RAG 将外部知识检索与语言生成结合，可提升领域问答的时效性与可追溯性。但检索不全会造成漏答，检索不准会把错误资料放大。",
    mechanism:
      "离线阶段把文档切分、向量化并建立索引；在线阶段先检索相关片段，再排序、组装上下文并生成答案。检索质量和生成质量必须分别评价。",
    example:
      "研究资料问答可以展示命中的原文、页码和发布日期；如果证据不足，系统应说明“资料无法支持该结论”，而不是继续补写。",
    boundary:
      "问题需要跨文档推理、知识库本身过期，或检索片段被截断时，RAG 仍然会失败。来源引用存在，也不代表引用直接支持结论。",
    question: "答案所依据的资料是否被正确检索、正确排序并被忠实使用？",
    check: "分别评价检索质量与生成质量，展示来源片段，并对无证据问题明确拒答。"
  },
  {
    id: "agent",
    category: "method",
    categoryLabel: "方法",
    symbol: "AGT",
    title: "智能体与工具调用",
    short: "让模型分解任务、调用工具，并根据结果继续行动。",
    summary:
      "智能体在模型之外增加了规划、工具使用、状态记忆和反馈循环。它能处理更长流程，也会放大权限、成本和错误累积风险。",
    mechanism:
      "Agent 读取目标后决定下一步，生成工具调用参数，观察返回结果并更新状态，直到满足停止条件。运行时负责权限、重试、超时、预算与中断。",
    example:
      "一个资料整理 Agent 可以搜索、打开来源、摘录证据并生成笔记，但发布或删除操作应暂停等待人工确认。",
    boundary:
      "任务目标模糊、工具返回不可靠或缺少停止条件时，多步循环会累积错误。能自动调用工具，不等于应该获得无限制权限。",
    question: "哪些步骤必须由人确认？工具权限是否被限制在完成任务的范围内？",
    check: "为关键动作设置审批、日志、超时、预算和可回滚机制。"
  },
  {
    id: "skill",
    category: "method",
    categoryLabel: "方法",
    symbol: "SKL",
    title: "Agent Skill 与 SkillHub",
    short: "把专业工作流封装成可按需加载、可复用和可发布的能力包。",
    summary:
      "Skill 用文件系统组织某类任务的流程、参考资料、模板和脚本。Agent 先读取轻量元数据，命中任务后再加载 SKILL.md；SkillHub 则提供发现、安装、发布、版本管理与安全审核。",
    mechanism:
      "Skill 采用渐进式披露：启动时只暴露 slug、summary 等元数据；命中后读取 SKILL.md；需要细节或确定性操作时，再访问 references、assets 或 scripts。",
    example:
      "“技术笔记细化器”可以把查重、补原理、加示例、校验链接和自检标准封装为一套工作流；不同 Agent 使用时不必反复粘贴相同提示词。",
    boundary:
      "Skill 不能替代工具、RAG 或责任人。来源不可信、权限过大、脚本未审查或多份 Skill 规则冲突时，反而会增加安全与维护风险。",
    question: "这套流程是否会被反复使用？哪些知识应留在入口，哪些应按需读取或交给脚本？",
    check: "写清 slug、展示名、版本、摘要与许可证，发布前执行 dry-run，并审查全部文件和运行权限。"
  },
  {
    id: "evaluation",
    category: "engineering",
    categoryLabel: "工程",
    symbol: "EVL",
    title: "评估与迭代",
    short: "用真实任务和明确指标判断 AI 是否真的有用。",
    summary:
      "通用能力榜单不能直接代表业务效果。应用评估应覆盖准确性、稳定性、速度、成本、用户体验和失败代价，并持续收集真实失败样本。",
    mechanism:
      "固定一组有代表性的任务，对每个版本运行相同输入，记录结果质量、延迟、成本、人工修改和失败类型。指标必须对应真实验收标准，而不是只看输出是否流畅。",
    example:
      "RAG 系统应同时评估召回率、上下文相关性、答案忠实度和拒答正确率，否则无法判断问题出在检索、排序还是生成。",
    boundary:
      "测试集过小、只覆盖顺利路径或由同一个模型自评时，指标可能失去意义。离线分数提升，也需要经过真实用户和小流量验证。",
    question: "我们根据什么说它变好了？有没有用同一套任务对比不同版本？",
    check: "建立小型领域测试集，同时记录成功案例、失败类型和人工复核结论。"
  },
  {
    id: "governance",
    category: "governance",
    categoryLabel: "治理",
    symbol: "SAFE",
    title: "安全、隐私与责任",
    short: "在效率之外，明确数据边界、风险承受度与人的责任。",
    summary:
      "AI 应用会接触个人信息、组织知识和现实决策。需要从设计阶段考虑最小权限、数据脱敏、内容审核、可解释性与申诉机制，而不是等上线后再补。",
    mechanism:
      "先按影响程度划分风险等级，再匹配权限、审批、日志和回滚要求。系统应知道哪些动作可自动执行，哪些必须由人授权，以及发生错误后如何追踪和纠正。",
    example:
      "退款客服可以生成建议和预填表单，但实际退款必须经过额度校验与人工审批；高敏感字段不应进入模型上下文。",
    boundary:
      "“用户已同意”不能覆盖所有风险，模型解释也不能自动免除组织责任。低概率但高损失的错误，往往比平均准确率更值得优先处理。",
    question: "系统出错时谁受影响？能否解释、纠正、追责和退出？",
    check: "完成风险分级，明确禁止用途与人机责任边界，避免把判断责任转移给模型。"
  }
];

const prompts = {
  research: `你是一位严谨的研究助理。我的研究方向是：【填写研究方向】。
目前的问题是：【填写一个具体、可验证的问题】。

请不要立刻给结论，而是按以下顺序协助我：
1. 指出问题中含义不清的概念，并给出澄清后的版本；
2. 提出 3 个相互竞争的假设；
3. 为每个假设列出需要哪些证据，以及什么证据会反驳它；
4. 区分你确定的事实、推断与不确定内容；
5. 最后给出一个能够在一周内完成的最小验证步骤。

如果来源不足，请明确说明，不要编造论文、数据或链接。`,
  build: `请帮我完成一个可运行的最小 AI 应用原型。

目标用户：【谁】  
真实任务：【解决什么具体问题】  
输入与输出：【输入是什么，期望输出是什么】  
可用技术：【网页/脚本/数据/API】  
关键约束：【时间、数据隐私、运行环境】  
验收标准：【怎样算完成】

请先复述目标并检查是否存在歧义，然后：
1. 给出最简技术方案与文件结构；
2. 实现一个端到端可运行的版本；
3. 清楚标出模拟数据、外部依赖和假设；
4. 实际运行检查，并以验收标准逐项汇报；
5. 最后列出最重要的局限与下一步。`,
  review: `请作为审稿人，严厉但建设性地审查我的 AI 应用方案。

方案摘要：【粘贴方案】  
目标：【目标】  
证据与数据：【证据】  
预期结论：【结论】

请：
1. 找出未经验证的假设与可能的逻辑跳跃；
2. 指出最具威胁的反例和失败场景；
3. 区分“模型能力问题”和“工作流设计问题”；
4. 对每个关键判断给出可信度，并说明降低不确定性的办法；
5. 用不超过 5 条列出提交前必须修正的问题。

不要因为方案看起来完整就默认它正确。`,
  skill: `请参考 SkillHub 官方发布规范，帮我把下面的重复任务设计成一个 Agent Skill。

任务名称：【填写名称】
触发场景：【用户在什么情况下需要它】
目标结果：【完成什么输出】
现有步骤：【当前人工流程】
可用工具与资料：【脚本、模板、知识库、API】
禁止事项：【高风险操作、不得访问的数据】

请输出：
1. 一段能准确描述“做什么 + 何时使用”的 summary；
2. 建议的目录树，区分 SKILL.md、references、scripts、assets；
3. SkillHub 发布所需的 slug、displayName、version 与 license；
4. SKILL.md 正文：目标、输入、工作流、验收标准、失败处理和安全边界；
5. 三类测试：应触发、不应触发、信息不足；
6. 发布前检查清单，并明确提醒先执行 dry-run。

不要编造官方字段。若官网规范与本地 Agent 格式不一致，请分别标注。`
};

const discussions = {
  phenomenon: {
    label: "01",
    small: "观察到的表象",
    title: "同一模型，结果差异可能远大于预期",
    text:
      "同一个模型用于不同任务时，产出质量会显著不同。即使模型不变，只要补充了可靠资料、明确了输出格式、加入了检索与人工复核，结果就会更稳定。这说明“模型”只是应用系统中的一个变量。",
    points: ["模型相同，提示与上下文可以不同", "流程加入检查点后，错误更难直接流出", "评价对象应是完整任务，而非单次对话"]
  },
  mechanism: {
    label: "02",
    small: "背后的作用机制",
    title: "工作流决定信息如何进入、处理与流出",
    text:
      "AI 的输出受上下文、工具、反馈和验收标准共同影响。工作流重新设计后，系统可以获得更准确的输入、更清晰的边界与更及时的纠错机会，因此模型能力才可能转化为稳定价值。",
    points: ["输入层决定可用证据", "推理层决定任务如何分解", "验证层决定错误能否被发现", "责任层决定结果如何被使用"]
  },
  evidence: {
    label: "03",
    small: "如何寻找证据",
    title: "把模型对比升级为系统对比",
    text:
      "可以在同一组领域任务上比较不同流程：纯对话、带检索、带结构化输出、带人工复核。记录成功率、错误类型、人工修正时间、运行成本和可追溯性，而不仅比较几段输出是否“看起来更好”。",
    points: ["建立固定的领域任务测试集", "保留同一模型，只改变工作流", "同时记录效率与失败代价", "由领域人员盲评关键结果"]
  },
  counter: {
    label: "04",
    small: "主动寻找反例",
    title: "并非所有价值都来自流程",
    text:
      "当任务依赖模型本身的语言理解或生成能力时，更强模型的贡献可能非常直接。反之，如果工作流过度复杂，也可能增加延迟与维护成本，抵消收益。因此不能把结论写成二选一。",
    points: ["开放式创作可能更依赖模型能力", "简单任务加入复杂流程会造成负担", "流程设计者本身也可能引入偏差", "结论应说明适用边界"]
  },
  insight: {
    label: "05",
    small: "形成的可迁移启发",
    title: "评价 AI 应用，要评价“任务闭环”",
    text:
      "真正有价值的研究问题不是“哪个模型最强”，而是“在什么任务、什么约束下，模型配合怎样的数据与流程，能够产生可验证、可承担的价值”。这要求技术判断与领域知识共同参与。",
    points: ["从模型指标转向任务结果", "从一次演示转向可重复测试", "从效率叙事转向责任分析", "从个人使用转向组织流程"]
  }
};

const STORAGE = {
  theme: "ai-notes-theme",
  assignment: "ai-notes-assignment",
  checklist: "ai-notes-checklist",
  roadmap: "ai-notes-roadmap",
  review: "ai-notes-review"
};

let toastTimer;

function readStorage(key, fallback = {}) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    copied ? resolve() : reject(new Error("Copy failed"));
  });
}

function initTheme() {
  const saved = readStorage(STORAGE.theme, { value: null }).value;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.dataset.theme = theme;

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      writeStorage(STORAGE.theme, { value: next });
      showToast(next === "dark" ? "已切换为深色阅读模式" : "已切换为浅色阅读模式");
    });
  });
}

function initNavigation() {
  const body = document.body;
  const sidebar = document.querySelector("#sidebar");
  const menuButton = document.querySelector("#menuButton");
  const closeButton = document.querySelector("#sidebarClose");
  const scrim = document.querySelector("#sidebarScrim");

  const openNav = () => {
    body.classList.add("nav-open");
    menuButton?.setAttribute("aria-expanded", "true");
  };

  const closeNav = () => {
    body.classList.remove("nav-open");
    menuButton?.setAttribute("aria-expanded", "false");
  };

  menuButton?.addEventListener("click", openNav);
  closeButton?.addEventListener("click", closeNav);
  scrim?.addEventListener("click", closeNav);

  sidebar?.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("[data-section]")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-20% 0px -67% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));

  const progressBar = document.querySelector("#readingProgress");
  const updateReadingProgress = () => {
    const scrollTop = window.scrollY;
    const available = document.documentElement.scrollHeight - window.innerHeight;
    const progress = available > 0 ? Math.min(100, (scrollTop / available) * 100) : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  };

  updateReadingProgress();
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
}

function initConcepts() {
  const grid = document.querySelector("#conceptGrid");
  const detail = document.querySelector("#conceptDetail");
  const result = document.querySelector("#filterResult");
  if (!grid || !detail) return;

  grid.innerHTML = concepts
    .map(
      (concept, index) => `
        <button class="concept-card${index === 0 ? " active" : ""}" type="button"
          data-concept="${concept.id}" data-category="${concept.category}"
          aria-pressed="${index === 0 ? "true" : "false"}">
          <div class="concept-card-top">
            <span>${escapeHtml(concept.categoryLabel)}</span>
            <span class="concept-symbol">${escapeHtml(concept.symbol)}</span>
          </div>
          <h3>${escapeHtml(concept.title)}</h3>
          <p>${escapeHtml(concept.short)}</p>
        </button>
      `
    )
    .join("");

  if (result) result.textContent = `${concepts.length} 个概念`;

  const renderDetail = (concept, index) => {
    detail.innerHTML = `
      <div class="detail-top">
        <span class="detail-category">${escapeHtml(concept.categoryLabel)}概念</span>
        <span class="detail-index">${String(index + 1).padStart(2, "0")} / ${String(concepts.length).padStart(2, "0")}</span>
      </div>
      <h3>${escapeHtml(concept.title)}</h3>
      <p class="detail-summary">${escapeHtml(concept.summary)}</p>
      <div class="detail-block">
        <span>SYSTEM / 如何工作</span>
        <p>${escapeHtml(concept.mechanism)}</p>
      </div>
      <div class="detail-block">
        <span>CASE / 具体例子</span>
        <p>${escapeHtml(concept.example)}</p>
      </div>
      <div class="detail-block">
        <span>LIMIT / 失效边界</span>
        <p>${escapeHtml(concept.boundary)}</p>
      </div>
      <div class="detail-block">
        <span>CHECK / 自我追问</span>
        <p>${escapeHtml(concept.question)}</p>
      </div>
      <div class="detail-block">
        <span>APPLY / 应用检查</span>
        <p>${escapeHtml(concept.check)}</p>
      </div>
    `;
  };

  renderDetail(concepts[0], 0);

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".concept-card");
    if (!card) return;
    const concept = concepts.find((item) => item.id === card.dataset.concept);
    if (!concept) return;

    grid.querySelectorAll(".concept-card").forEach((item) => {
      const isActive = item === card;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderDetail(concept, concepts.indexOf(concept));
  });

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      let visibleCount = 0;
      grid.querySelectorAll(".concept-card").forEach((card) => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !visible);
        if (visible) visibleCount += 1;
      });
      if (result) result.textContent = `${visibleCount} 个概念`;
    });
  });
}

function initPromptLab() {
  const promptText = document.querySelector("#promptText");
  if (!promptText) return;

  promptText.textContent = prompts.research;

  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-prompt]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      promptText.textContent = prompts[button.dataset.prompt] || prompts.research;
    });
  });

  document.querySelector("#copyPrompt")?.addEventListener("click", async () => {
    try {
      await copyText(promptText.textContent);
      showToast("提示词已复制，可以直接粘贴使用");
    } catch {
      showToast("复制失败，请手动选择提示词");
    }
  });
}

function initDiscussion() {
  const panel = document.querySelector("#discussionPanel");
  if (!panel) return;

  const render = (key) => {
    const item = discussions[key] || discussions.phenomenon;
    panel.innerHTML = `
      <div class="panel-label">${item.label}<small>${escapeHtml(item.small)}</small></div>
      <div class="panel-content">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
        <ul>${item.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
      </div>
    `;
  };

  render("phenomenon");

  document.querySelectorAll("[data-discussion]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-discussion]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      render(button.dataset.discussion);
    });
  });
}

function initAssignment() {
  const form = document.querySelector("#assignmentForm");
  if (!form) return;

  const contentFields = [
    "researchField",
    "researchQuestion",
    "researchWhy",
    "researchHypothesis",
    "researchEvidence",
    "researchFindings",
    "researchReflection"
  ];
  const allAssignmentFields = [...document.querySelectorAll("[data-assignment]")];
  const saved = readStorage(STORAGE.assignment, {});
  const savedChecks = readStorage(STORAGE.checklist, {});
  const saveStatus = document.querySelector("#saveStatus");
  let saveTimer;

  allAssignmentFields.forEach((field) => {
    if (typeof saved[field.id] === "string") field.value = saved[field.id];
  });

  document.querySelectorAll("[data-check]").forEach((checkbox) => {
    checkbox.checked = Boolean(savedChecks[checkbox.dataset.check]);
  });

  const getValues = () => {
    const values = {};
    allAssignmentFields.forEach((field) => {
      values[field.id] = field.value.trim();
    });
    return values;
  };

  const updateCompletion = () => {
    const values = getValues();
    const completed = contentFields.filter((key) => values[key]?.length > 0).length;
    const percent = Math.round((completed / contentFields.length) * 100);
    const ring = document.querySelector("#completionRing");
    const percentText = document.querySelector("#completionPercent");
    const sidebarText = document.querySelector("#sidebarProgressText");
    const sidebarBar = document.querySelector("#sidebarProgressBar");

    if (ring) ring.style.setProperty("--progress", percent);
    if (percentText) percentText.textContent = `${percent}%`;
    if (sidebarText) sidebarText.textContent = `${percent}%`;
    if (sidebarBar) sidebarBar.style.width = `${percent}%`;
  };

  const updateChecklist = () => {
    const checks = [...document.querySelectorAll("[data-check]")];
    const checked = checks.filter((item) => item.checked).length;
    const count = document.querySelector("#checklistCount");
    if (count) count.textContent = `${checked} / ${checks.length}`;
  };

  const updateSummaryPreview = () => {
    const summary = document.querySelector("#personalSummary")?.value.trim();
    const display = document.querySelector("#summaryDisplay");
    if (display && summary) {
      display.textContent = summary;
    } else if (display) {
      display.textContent =
        "人工智能应用的关键，不是拥有一个万能模型，而是围绕真实任务，把模型、数据、工具与人的判断组织成可信的工作流。";
    }
  };

  const saveAssignment = () => {
    const success = writeStorage(STORAGE.assignment, getValues());
    if (saveStatus) {
      saveStatus.textContent = success ? "已自动保存到本机" : "保存失败，请复制备份";
    }
  };

  const queueSave = () => {
    if (saveStatus) saveStatus.textContent = "正在保存…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveAssignment, 450);
    updateCompletion();
    updateSummaryPreview();
  };

  allAssignmentFields.forEach((field) => field.addEventListener("input", queueSave));

  document.querySelectorAll("[data-check]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const next = {};
      document.querySelectorAll("[data-check]").forEach((item) => {
        next[item.dataset.check] = item.checked;
      });
      writeStorage(STORAGE.checklist, next);
      updateChecklist();
    });
  });

  updateCompletion();
  updateChecklist();
  updateSummaryPreview();

  const formatDate = () => {
    const now = new Date();
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now);
  };

  const buildMarkdown = () => {
    const values = getValues();
    const checks = [...document.querySelectorAll("[data-check]")];
    const checklist = checks
      .map((item) => `- [${item.checked ? "x" : " "}] ${item.closest("label").innerText.trim()}`)
      .join("\n");
    const title = values.researchQuestion || "面向研究方向的人工智能应用问题探讨";

    return `# ${title}

> 人工智能应用课程作业 · ${formatDate()}
> 本记录包含研究问题、初步假设、证据、发现与反思。

## 1. 研究方向

${values.researchField || "待补充。"}

## 2. 核心研究问题

${values.researchQuestion || "待补充。"}

## 3. 问题背景与价值

${values.researchWhy || "待补充。"}

## 4. 初步假设

${values.researchHypothesis || "待补充。"}

## 5. 证据与来源

${values.researchEvidence || "待补充。建议至少引用两个可靠来源，并附上链接。"}

## 6. 分析与发现

${values.researchFindings || "待补充。"}

## 7. 启发、局限与下一步

${values.researchReflection || "待补充。"}

## 8. 个人定义

${values.personalSummary || "待补充。"}

## 提交前检查

${checklist}

---

由 AI 应用学习手记生成。请人工核对所有事实、引用与结论。`;
  };

  const downloadMarkdown = () => {
    const markdown = buildMarkdown();
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    anchor.href = url;
    anchor.download = `ai-application-assignment-${date}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast("Markdown 作业已导出");
  };

  document.querySelector("#exportMarkdown")?.addEventListener("click", downloadMarkdown);

  document.querySelector("#copyMarkdown")?.addEventListener("click", async () => {
    try {
      await copyText(buildMarkdown());
      showToast("完整 Markdown 已复制");
    } catch {
      showToast("复制失败，请使用导出 Markdown");
    }
  });

  document.querySelector("#githubIssueButton")?.addEventListener("click", () => {
    const values = getValues();
    if (!values.researchQuestion) {
      showToast("请先填写核心研究问题");
      document.querySelector("#researchQuestion")?.focus();
      return;
    }

    const repoValue = values.githubRepo
      .replace(/^https?:\/\/github\.com\//i, "")
      .replace(/\.git$/i, "")
      .replace(/^\/+|\/+$/g, "");
    const repoMatch = repoValue.match(/^([\w.-]+)\/([\w.-]+)$/);
    if (!repoMatch) {
      showToast("请填写“用户名/仓库名”，例如 octocat/ai-notes");
      document.querySelector("#githubRepo")?.focus();
      return;
    }

    const issueUrl = `https://github.com/${repoMatch[1]}/${repoMatch[2]}/issues/new?title=${encodeURIComponent(
      values.researchQuestion
    )}&body=${encodeURIComponent(buildMarkdown())}`;

    if (issueUrl.length > 7500) {
      copyText(buildMarkdown()).then(() => {
        showToast("内容较长，已复制正文；请在 GitHub 新建 Issue 后粘贴");
        window.open(`https://github.com/${repoMatch[1]}/${repoMatch[2]}/issues/new`, "_blank", "noopener,noreferrer");
      });
      return;
    }

    window.open(issueUrl, "_blank", "noopener,noreferrer");
    showToast("已打开 GitHub Issue 页面，请登录后检查并提交");
  });
}

function initRoadmap() {
  const saved = readStorage(STORAGE.roadmap, {});
  const checkboxes = [...document.querySelectorAll("[data-roadmap]")];
  const bar = document.querySelector("#extensionProgressBar");
  const text = document.querySelector("#extensionProgressText");

  const update = () => {
    const checked = checkboxes.filter((item) => item.checked).length;
    const percent = checkboxes.length ? (checked / checkboxes.length) * 100 : 0;
    if (bar) bar.style.width = `${percent}%`;
    if (text) text.textContent = `${checked} / ${checkboxes.length} 项已完成`;
  };

  checkboxes.forEach((checkbox) => {
    checkbox.checked = Boolean(saved[checkbox.dataset.roadmap]);
    checkbox.addEventListener("change", () => {
      const next = {};
      checkboxes.forEach((item) => {
        next[item.dataset.roadmap] = item.checked;
      });
      writeStorage(STORAGE.roadmap, next);
      update();
    });
  });

  update();
}

function initReviewChecks() {
  const saved = readStorage(STORAGE.review, {});
  document.querySelectorAll("[data-review]").forEach((checkbox, index) => {
    checkbox.checked = Boolean(saved[index]);
    checkbox.addEventListener("change", () => {
      const next = {};
      document.querySelectorAll("[data-review]").forEach((item, itemIndex) => {
        next[itemIndex] = item.checked;
      });
      writeStorage(STORAGE.review, next);
    });
  });
}

function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const items = document.querySelectorAll(
    ".path-card, .tool-card, .roadmap-card, .concept-note, .workflow-band"
  );
  items.forEach((item) => item.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  items.forEach((item) => observer.observe(item));
}

function initDate() {
  const now = new Date();
  const currentDate = document.querySelector("#currentDate");
  if (currentDate) {
    currentDate.textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initConcepts();
  initPromptLab();
  initDiscussion();
  initAssignment();
  initRoadmap();
  initReviewChecks();
  initReveal();
  initDate();
});
