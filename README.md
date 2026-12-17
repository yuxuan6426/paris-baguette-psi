[简体中文](README.md) | [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="巴黎贝甜门店月结助手" src="assets/banner-light.svg" width="100%">
</picture>

# 巴黎贝甜门店月结助手

> 专为烘焙门店“上月 26 日到本月 25 日”跨月账期打造：同日多笔挂账一分不漏、食品与物耗双盘点自动合表，丢进一个文件夹即可在旁边直接拿到财务成品。

- **在线互动蓝图页**：[https://yuxuan6426.github.io/paris-baguette-psi/](https://yuxuan6426.github.io/paris-baguette-psi/)（支持中英切换、深浅色主题与 WorkBuddy 提示词一键复制）

## 一个真实的门店故事

烘焙连锁门店月底做账，最怕遇到两个看不见的坑：第一是账期从上个月 26 号跨到这个月 25 号，跨月边界的单据一不留神就会算错月份；第二是日营收表里经常把同一天的常规销售和几笔企业团单/挂账合并在同一个日期格下面，手工复制汇总极易漏掉挂账那几行。再加上面包原料和礼盒包装分开盘点，每个月手工拼表核账既费精力又提心吊胆。

这套在巴黎贝甜真实门店沉淀下来的开源助手，把跨月账期红线、合并单元格挂账识别和双盘点汇总全部内化成了默认习惯。每个月你只需把原始表格放进同一个文件夹，在 WorkBuddy 里说一句话，旁边目录立刻产出 7 张全联动的《发财务》工作簿、店长汇报简版与核对清单——上月期末自动接续本月期初，新出的节日礼盒确认一次就能长期记住。

> [!IMPORTANT]
> **零门店隐私数据边界**：本仓库只开源技能本身与业务核算方法，**不包含任何真实门店的原始账单、库存数据或历史财务报表**。任何门店接入后只需指向自己电脑里的当月资料文件夹，全程离线在本地生成报表。

---

## 以前 vs 现在

### 以前：月底 25 号的重复苦力

- 上月 26 日至本月 25 日跨月切期容易混单，期外单据得一条条人工筛
- 日营收表同一日期下合并多笔企业挂账/团单，拉公式汇总常常漏算次行
- 食品原料与礼盒包装两张盘点表分散在不同页签，合表核对费时费力
- 每月重新整理期初结转与新品分类，换个经手人就容易口径不统一

### 现在：丢进一个文件夹，把人从繁琐对账中解放出来

- 严格守住 26 日—25 日跨月账期红线，期外单据自动剔除并在核对单里写明白
- 自动向下继承合并日期单元格，同一天的常规销售与企业挂账一分不漏
- 食品与物耗双盘点自动合并去重，贴合烘焙门店「面包」与物耗财务口径
- 单目录输入、同级目录自动产出，新品礼盒经店员确认一次后永久记住

---

## 一句话接入 WorkBuddy，零门槛上手

不需要懂代码，也不用对着终端敲命令。打开配置好的 **WorkBuddy**（或 Claude Code / Codex / Antigravity 等支持本地技能的 AI 助手），复制发送下面这句话，就能把这项门店月结能力永久装进你的电脑：

```text
请帮我把 https://github.com/yuxuan6426/paris-baguette-psi.git 安装到我电脑的固定永久目录 D:\ASC\suites\paris-baguette-psi（Mac 或 Linux 请放到 ~/ASC/suites/paris-baguette-psi），按仓库里的说明完成初始化并绑定到我的技能列表，准备好之后告诉我。
```

### 每个月月底：只给一个文件夹，旁边自动出成品

把当月所有原始表格放进同一个文件夹，直接把路径发给 AI 助手。成品会自动生成在**同级目录**的 `<原文件夹名>_产出` 里，原始资料一字不改：

```text
请用 paris-baguette-psi 帮我处理这个月的门店资料，文件都在「D:\门店月报\2026年12月巴黎贝甜」里。请把成品直接输出到旁边的同级文件夹，并用大白话告诉我这个月的关键数字和需要留意的异常项。
```

> 举例：输入 `D:\门店月报\2026年12月巴黎贝甜` → 成品自动出现在 `D:\门店月报\2026年12月巴黎贝甜_产出`

### 越用越懂你的店：店员点个头，经验就留下来了

中秋礼盒、圣诞限定包装或新烘焙原料上线时，AI 会先把它挑出来让你在聊天里确认分类。你点个头答复一次，助手就会把这条门店经验记进长期记忆里，以后每个月自动照办。

确认无误后，在对话里回一句即可：

```text
刚才列出来的这批新包装和原料分类我都确认过了，请你把这些经验永久记住，下个月算表直接自动按这个分类。
```

---

## 一图看懂全流程

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-zh-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/architecture-zh-light.svg">
  <img alt="巴黎贝甜门店月结助手 全流程蓝图" src="assets/architecture-zh-light.svg" width="100%">
</picture>

---

## 旁边的产出文件夹里，你会拿到什么

- **月报表 & 汇总**
  完整覆盖上月 26 日至本月 25 日营收与面包成本，管理费用-物耗暂估清晰标注，一目了然
- **食品类 & 物耗类主台账**
  烘焙原料与礼盒耗材分账核算，上月期末自动结转本月期初，全表公式联动重算
- **物料盘点结果**
  自动汇总食品盘点明细与物耗盘点明细两张原表，同一物料多货位精准相加
- **物料入库-食品 & 物耗**
  严守跨月账期整理采购入库，同时支持随时让助手导出空白标准采购填报表
- **采购对账 + 店长简版 + 核对清单**
  附带完整入库汇总、4 页管理汇报简版，以及期初/购进/领用/期末核对说明

---

## 从第 1 天到第 6 个月：真实的使用变化

- **第 1 天 · 一句话装好**
  在 WorkBuddy 发一句话完成安装与绑定，还可以随时让它吐出一份空白标准采购表给店员填。
- **第 1 个月 · 跨月账期稳稳落地**
  把 26 号到 25 号的资料丢进目录，几分钟拿到 7 表联动《发财务》成品，挂账收入一分不差。
- **第 6 个月 · 换人交接也不怕**
  节日礼盒、季节原料分类都沉淀在助手记忆里，谁来做月底报表都能跑出同样稳的结果。

---

## 三店独立开源家族

这组实践源自真实商业运营中的三家不同业态门店。因为每家店的账期、盘点方式和纠偏节奏都不一样，我们按“一店一独立仓库、各自独立成长”的方式拆分成三个仓库开源，方便不同门店按需接入：

- [`molly-store-psi`](https://github.com/yuxuan6426/molly-store-psi) — 茉莉奶白门店月结助手（茉莉奶白门店月结）
- [`paris-baguette-psi`](https://github.com/yuxuan6426/paris-baguette-psi) — 巴黎贝甜门店月结助手（巴黎贝甜门店月结） — 当前仓库
- [`fandeng-bookstore-psi`](https://github.com/yuxuan6426/fandeng-bookstore-psi) — 樊登书店（书野）月结助手（樊登书店（书野）月结）

---

<details>
<summary>开发者与自动化参考（命令行直接调用）</summary>

如果你希望在终端或定时任务中直接运行（需本机具备 **Node.js `>=20`** 与 **Python `>=3.10`**）：

```bash
# 1. 克隆到固定永久目录（避免落入临时会话路径）
git clone https://github.com/yuxuan6426/paris-baguette-psi.git ~/ASC/suites/paris-baguette-psi
cd ~/ASC/suites/paris-baguette-psi

# 2. 完成隔离环境初始化与技能注册
node asc.mjs pulse
node asc.mjs bind --host ~/.agents/skills

# 3. 指向单月输入目录，自动在同级生成 <目录名>_产出
node run-folder.mjs "D:\门店月报\2026年12月巴黎贝甜"

# 4. 确认新规则提案后执行安全演进
node evolve.mjs --proposal "<提案文件路径>" --harness "WorkBuddy" --model "<Model>"
```

详细技术规范与维护手册请见 [GUIDE.md](GUIDE.md) 与 [domain/guide.md](domain/guide.md)。

</details>

---

## 开源协议

本项目基于 [Apache License 2.0](LICENSE) 开源。
