# 巴黎贝甜月度进销存发财务报表套件（paris-baguette-psi）

专为**巴黎贝甜**门店设计的独立自增长 ASC 2.0 财务进销存套件（内置上月 26 日—本月 25 日账期、合并日期挂账营收解析、食品/物耗双盘点明细聚合与标准采购入库接口）。详见 [巴黎贝甜账期与口径规范](okf/pb-rules.md) 与 [标准采购接口与公式不变量](okf/formula-invariants.md)。

## AI-Native 一键单目录运行（推荐 · 同级目录自动产出）

门店人员只需将当月日营收表、盘点表与标准采购入库表放入一个目录，运行一条命令即可在同级 `<输入目录名>_产出` 自动输出全部成果（自动识别年月、自动扫描同级上月发财务表滚账结转）：

```bash
node "<suite>/run-folder.mjs" "<当月输入目录>"
```

- 每次月结结果都会自动附带标准采购入库模板。填表前先删掉示例行。若需单独另存，也可运行以下命令：

```bash
PYTHONPATH="<suite>/.local/runtime/python-libs" python "<suite>/domain/pb_engine.py" export-template "<目标路径>/巴黎贝甜_标准采购入库空白模板.xlsx"
```

- 迭代中出现新品编码归类或账期口径调整时，在对话中向店员确认后通过 `evolve.mjs` 写入本机 `.local/ledger/rules.json` 与 OKF，越用越省心：

```bash
node "<suite>/evolve.mjs" --proposal "<asc-rules-proposal.json>" --harness "<Harness>" --model "<Model>"
```

## 精细 CLI 调用（高级参数覆盖）

```bash
PYTHONPATH="<suite>/.local/runtime/python-libs" python "<suite>/domain/pb_engine.py" prepare \
  --year 2026 --month 11 \
  --input-dir "<输入目录>" \
  --output-dir "<输出目录>" \
  --orders "<标准采购入库表.xlsx>" \
  --counts "<盘点明细表.xlsx>" \
  --prior-finance "<上月发财务.xlsx>" \
  --job "<输出目录>/job.json" --brief

node "<suite>/asc.mjs" plan --project "<输出目录>" --task pb-202611 --goal "生成2026年11月巴黎贝甜发财务报表" \
  --input "job.json" --output "manifest.json"
node "<suite>/asc.mjs" run --project "<输出目录>" --task pb-202611
node "<suite>/asc.mjs" status --project "<输出目录>" --task pb-202611
```

## 可在本机应用的规则字段

- `customCategoryOverrides`：`{"<物料编码>": "食品类" | "物耗类"}`，在本机保存巴黎贝甜新品归类
- `orderDateBasis`：`order_date`（默认）/ `expected_ship_date` / `all`
- `preferExcelOverPdf`（默认 `true`）、`strictUnknownCategory`（默认 `true`）


## 使用前核对

遇到无法确认的分类时，先核对物料名称、单位和来源表，再补本机映射。 在 [配置示例](../examples/category_rules.json) 中查看字段。确认本机配置后，另备份原始输入、输出及 .local/ledger 目录，勿向公开仓库上传。
