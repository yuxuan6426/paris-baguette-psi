const I18N = {
  zh: {
  "nav_flow": "业务流程",
  "nav_prompt": "AI 接入",
  "nav_compare": "价值对照",
  "nav_dual": "双形态与三店",
  "btn_repo": "GitHub 仓库",
  "edition_badge": "SKILL 套件",
  "meta_left": "烘焙门店月结 · 命令行与 AI 助手套件 · APACHE-2.0",
  "meta_pill": "上月 26 日至本月 25 日",
  "hero_h1": "巴黎贝甜月结 Skill",
  "hero_lead": "严守烘焙门店上月 26 日至本月 25 日跨月账期，自动补全合并日期下的多笔挂账流水，合并食品与物耗双盘点并衔接下期期初。",
  "cta_primary": "复制 AI 助手接入指令",
  "cta_flow": "查看业务流程",
  "cta_repo": "打开 GitHub 仓库",
  "s1_tag": "STEP 01",
  "s1_t": "归集跨月资料",
  "s1_d": "日营收表、食品与物耗双盘点表、标准采购入库表及可选上期财务表。",
  "s2_tag": "STEP 02",
  "s2_t": "切期与双盘点核对",
  "s2_d": "严守 26 日至 25 日账期，展开合并日期挂账，合并两张盘点表核对差异。",
  "s3_tag": "STEP 03",
  "s3_t": "输出月报与新模板",
  "s3_d": "生成 7 张联动公式工作表、管理简报、差异报告与下期空白采购模板。",
  "flow_k": "01 · 业务流程图",
  "flow_h": "跨月账期归集、双盘点合并与结转",
  "flow_caption": "纯矢量瑞士蓝图流程图（自动跟随语言与深浅色主题切换）",
  "flow_open": "新窗口查看原图 ↗",
  "prompt_k": "02 · AI-NATIVE 接入舱",
  "prompt_h": "交给你的 AI 助手直接运行",
  "t1": "1. 首次安装与自检",
  "t2": "2. 处理指定账期",
  "t3": "3. 确认本机规则",
  "btn_copy": "复制这段指令",
  "copied_msg": "已复制，直接粘贴给你的 AI 助手即可。",
  "cmp_k": "03 · 操作对照与交付物",
  "cmp_h": "手工切期 vs 本机月结 Skill",
  "before_h": "手工整理",
  "after_h": "使用本机月结 Skill",
  "deliv_h": "同级产出目录包含哪些成果",
  "dual_k": "04 · 同店双形态与同系列门店",
  "dual_h": "按团队习惯选择形态，三店独立维护",
  "sibling_tag": "桌面与 Web 工作台",
  "sibling_t": "巴黎贝甜月结工作台（Bot）",
  "sibling_d": "同一烘焙门店的交互式对话工作台，按结账月归档资料并核对跨期结存。",
  "sibling_btn_page": "打开产品页",
  "sibling_btn_repo": "查看仓库",
  "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 开源 · 通用核算方法与合成样例",
  "footer_right": "零真实门店数据 · 本机配置与账本留在本机",
  "prompts": {
    "p1": {
      "meta": "先在固定永久目录克隆并用合成样例验证环境与公式",
      "text": "请把 https://github.com/yuxuan6426/paris-baguette-psi 克隆到固定永久目录（Windows 用 D:/StoreLab/paris-baguette-psi，macOS/Linux 用 ~/StoreLab/paris-baguette-psi）。检查依赖并运行 node asc.mjs pulse 与 node asc.mjs audit，先告诉我合成样例的自检结果，不要触碰任何真实门店数据。"
    },
    "p2": {
      "meta": "按结账月指定跨月资料目录（上月 26 日至本月 25 日）",
      "text": "使用本机 paris-baguette-psi 处理我指定的月结资料目录。保持原件不动，严格按上月 26 日至本月 25 日切期，补全合并日期挂账并合并双盘点，在同级 _产出 目录输出工作簿、差异报告与下期采购模板。"
    },
    "p3": {
      "meta": "确认新品或包装分类后再写入本机规则库",
      "text": "请列出本次建议保存的物料分类规则与来源依据。等我确认后再通过 evolve.mjs 写入本机 .local/ledger/，不要上传任何门店资料或规则。"
    }
  },
  "b0": "上月 26 日至本月 25 日跨月切期容易混单，期外单据需要逐条筛除",
  "b1": "日营收表同一日期下合并多笔企业挂账或团单，公式汇总常漏算次行",
  "b2": "食品原料与礼盒包装两张盘点表分散在不同页签，合表核对耗时",
  "b3": "每月重新衔接上期期末与新品分类，换人经手容易口径不一致",
  "a0": "严格按 26 日至 25 日切期，期外单据自动剔除并在核对单中明确留痕",
  "a1": "自动向下继承合并日期单元格，同日销售与企业挂账逐笔计入不漏算",
  "a2": "食品与物耗双盘点自动合并去重，同一物料多货位数量准确相加",
  "a3": "自动衔接上期期末至本期期初，并随同输出下期标准空白采购模板",
  "d0_n": "月报表与汇总",
  "d0_d": "完整覆盖上月 26 日至本月 25 日营收、烘焙成本与物耗费用暂估。",
  "d1_n": "食品类与物耗类主台账",
  "d1_d": "烘焙原料与礼盒包装分账核算，上期期末自动结转至本期期初。",
  "d2_n": "双盘点汇总结果",
  "d2_d": "自动合并食品盘点与物耗盘点两张明细，多货位同物料准确累加。",
  "d3_n": "入库明细、简报与下期模板",
  "d3_d": "附采购入库汇总、4 页管理简报、差异清单及下一期空白采购填报表。",
  "f0_t": "巴黎贝甜月结 Skill",
  "f0_d": "严守烘焙门店上月 26 日至本月 25 日跨月账期，自动补全合并日期下的多笔挂账流水，合并食品与物耗双盘点并衔接下期期初。",
  "f1_t": "茉莉奶白月结 Skill",
  "f1_d": "把茶饮门店零散的订货单拆分为食品原料与包装耗材，守住 9 位编码前导零，自动核对配送费、盘点差异与跨月结存。",
  "f2_t": "樊登书店月结 Skill",
  "f2_d": "先去除收银重复销售、对采购做两层分类并高亮疑似错价交由店员核实，再将复核结果、采购退货与库存变动汇总为同一份财务月报。"
},
  en: {
  "nav_flow": "Workflow",
  "nav_prompt": "AI Prompts",
  "nav_compare": "Comparison",
  "nav_dual": "Editions & Stores",
  "btn_repo": "GitHub",
  "edition_badge": "SKILL SUITE",
  "meta_left": "BAKERY CLOSE · CLI & AI AGENT SKILL · APACHE-2.0",
  "meta_pill": "26th to 25th cutoff",
  "hero_h1": "Paris Baguette Monthly Close Skill",
  "hero_lead": "Enforce the bakery 26th-to-25th monthly cutoff, expand merged-date corporate charge rows, combine food and supply stock counts, and carry closing balances cleanly into next period.",
  "cta_primary": "Copy AI Assistant Prompt",
  "cta_flow": "View Workflow",
  "cta_repo": "Open GitHub Repo",
  "s1_tag": "STEP 01",
  "s1_t": "Collect cutoff files",
  "s1_d": "Daily revenue, food and supply stock counts, standard purchase receipts and optional prior workbook.",
  "s2_tag": "STEP 02",
  "s2_t": "Apply cutoff & merge",
  "s2_d": "Keep 26th–25th dates, fill merged-date rows, and combine dual stock counts.",
  "s3_tag": "STEP 03",
  "s3_t": "Export sheets & template",
  "s3_d": "Output 7 linked worksheets, manager summary, audit note and next period's blank purchase template.",
  "flow_k": "01 · WORKFLOW DIAGRAM",
  "flow_h": "Cutoff close, dual-count merge and balance carryover",
  "flow_caption": "Pure-vector Swiss blueprint diagram (switches automatically with language and theme)",
  "flow_open": "Open Full Vector ↗",
  "prompt_k": "02 · AI-NATIVE PROMPT BAY",
  "prompt_h": "Hand this directly to your AI assistant",
  "t1": "1. Setup & self-check",
  "t2": "2. Run cutoff close",
  "t3": "3. Save local rules",
  "btn_copy": "Copy Prompt",
  "copied_msg": "Copied. Paste directly into your AI assistant.",
  "cmp_k": "03 · WORKFLOW COMPARISON & OUTPUTS",
  "cmp_h": "Manual cutoff vs. local Skill",
  "before_h": "Manual cutoff",
  "after_h": "With this local Skill",
  "deliv_h": "What is generated in the sibling output folder",
  "dual_k": "04 · DUAL EDITION & SIBLING STORES",
  "dual_h": "Choose the edition that fits your workflow",
  "sibling_tag": "DESKTOP & WEB WORKBENCH",
  "sibling_t": "Paris Baguette Store Workbench (Bot)",
  "sibling_d": "Interactive chat workbench for the same bakery with cutoff folders and carryover verification.",
  "sibling_btn_page": "Product Page",
  "sibling_btn_repo": "GitHub Repo",
  "footer_left": "© 2026 Yuxuan Miao (yuxuan6426) · Apache-2.0 · Generic methods and synthetic fixtures only",
  "footer_right": "Zero private store data · Local-only configs and ledgers",
  "prompts": {
    "p1": {
      "meta": "Clone into a permanent folder and verify with synthetic workbooks",
      "text": "Clone https://github.com/yuxuan6426/paris-baguette-psi into a permanent directory (D:/StoreLab/paris-baguette-psi on Windows or ~/StoreLab/paris-baguette-psi on macOS/Linux). Verify dependencies and run `node asc.mjs pulse` and `node asc.mjs audit`, then report synthetic check results without touching real store data."
    },
    "p2": {
      "meta": "Point to your closing-month folder (26th to 25th)",
      "text": "Use the local paris-baguette-psi skill on the monthly folder I select. Enforce the 26th-to-25th cutoff, expand merged-date charge rows, combine food and supply stock counts, and output linked workbooks and next period's template without altering originals."
    },
    "p3": {
      "meta": "Confirm new item mappings before writing to the local ledger",
      "text": "List each proposed category rule and its source. After approval, save confirmed rules to `.local/ledger/` via `evolve.mjs`. Never upload store files or rules."
    }
  },
  "b0": "Filtering receipts across the 26th-to-25th window by hand easily mixes periods",
  "b1": "Merged date cells hide secondary corporate charge rows from standard sum formulas",
  "b2": "Food and packaging stock counts live in separate tabs that must be merged manually",
  "b3": "Hand-carrying opening balances and seasonal boxes breaks consistency across staff",
  "a0": "Enforces the 26th–25th boundary strictly and logs every excluded out-of-window item",
  "a1": "Inherits merged date cells downward so every charge row is counted accurately",
  "a2": "Combines food and supply stock sheets automatically across multiple shelf locations",
  "a3": "Carries prior closing balances into opening rows and exports next month's template",
  "d0_n": "Monthly P&L & Summary",
  "d0_d": "Covers 26th–25th revenue, bakery cost of goods and accrued supply expenses.",
  "d1_n": "Food & Supply Ledgers",
  "d1_d": "Separates baking ingredients from packaging while rolling prior closings forward.",
  "d2_n": "Merged Stock Count",
  "d2_d": "Combines food and supply stock sheets with multi-location SKU aggregation.",
  "d3_n": "Inbound, Brief & Next Template",
  "d3_d": "Purchase summary, 4-tab manager brief, discrepancy note and blank next-period template.",
  "f0_t": "Paris Baguette Monthly Close Skill",
  "f0_d": "Enforce the bakery 26th-to-25th monthly cutoff, expand merged-date corporate charge rows, combine food and supply stock counts, and carry closing balances cleanly into next period.",
  "f1_t": "Molly Tea Monthly Close Skill",
  "f1_d": "Split scattered tea-shop orders into ingredients and supplies, preserve 9-digit leading-zero SKUs, and reconcile freight, stock counts and carryover balances.",
  "f2_t": "Fandeng Bookstore Monthly Close Skill",
  "f2_d": "Deduplicate POS sales, apply two-layer purchase classification and highlight suspect unit costs for staff review, then compile verified figures, returns and inventory into one finance workbook."
}
};

(function initStoreBlueprintSite() {
  const html = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = 'p1';

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const coverImg = document.getElementById('cover-img');
  const flowImg = document.getElementById('flow-img');
  const flowLink = document.getElementById('flow-link');
  const sibPageLink = document.getElementById('sibling-page-link');
  const promptMeta = document.getElementById('prompt-meta');
  const promptText = document.getElementById('prompt-text');
  const copyBtn = document.getElementById('copy-prompt');
  const copyStatus = document.getElementById('copy-status');
  const tabBtns = Array.from(document.querySelectorAll('[data-prompt-tab]'));

  function updateVisuals() {
    const coverSrc = `assets/cover-${lang}-${theme}.svg`;
    const flowSrc = `assets/flow-${lang}-${theme}.svg`;
    if (coverImg) coverImg.setAttribute('src', coverSrc);
    if (flowImg) flowImg.setAttribute('src', flowSrc);
    if (flowLink) flowLink.setAttribute('href', flowSrc);
    if (sibPageLink) {
      sibPageLink.setAttribute('href', `https://yuxuan6426.github.io/paris-baguette-psi-bot/${lang === 'en' ? '?lang=en' : ''}`);
    }
  }

  function updatePrompt() {
    const item = I18N[lang].prompts[activeTab];
    if (promptMeta) promptMeta.textContent = item.meta;
    if (promptText) promptText.textContent = item.text;
    tabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.promptTab === activeTab);
    });
    if (copyStatus) copyStatus.textContent = '';
  }

  function applyState() {
    const dict = I18N[lang];
    html.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    if (themeBtn) themeBtn.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
    updateVisuals();
    updatePrompt();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      applyState();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      applyState();
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.promptTab || 'p1';
      updatePrompt();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = I18N[lang].prompts[activeTab].text;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      if (copyStatus) copyStatus.textContent = I18N[lang].copied_msg;
    });
  }

  applyState();
})();
