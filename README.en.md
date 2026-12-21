[简体中文](README.md) · **English**　/　26th to 25th cutoff　/　[Product Page](https://yuxuan6426.github.io/paris-baguette-psi/?lang=en)　/　[Workflow Guide](domain/guide.md)　/　[Apache-2.0](LICENSE)

# Paris Baguette Monthly Close Skill

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-en-dark.svg">
  <img src="assets/cover-en-light.svg" alt="Paris Baguette Monthly Close Skill" width="100%">
</picture>

Enforce the bakery 26th-to-25th monthly cutoff, expand merged-date corporate charge rows, combine food and supply stock counts, and carry closing balances cleanly into next period.

**This repository is the CLI and AI-agent skill edition** (headless workflow with local rule persistence). If you prefer an interactive desktop and Web workbench with attachment versioning, see [**Paris Baguette Store Workbench (Bot)**](https://github.com/yuxuan6426/paris-baguette-psi-bot) ([Product Page](https://yuxuan6426.github.io/paris-baguette-psi-bot/?lang=en)).

## Run with an AI assistant

Copy this prompt into any AI coding or desktop assistant that can read local files and run commands (Codex, Claude Code, Antigravity, etc.):

```text
Clone https://github.com/yuxuan6426/paris-baguette-psi into a permanent directory outside Skill discovery roots (D:/StoreLab/paris-baguette-psi on Windows or ~/StoreLab/paris-baguette-psi on macOS/Linux).
Verify dependencies and run synthetic self-checks with `node asc.mjs pulse` and `node asc.mjs audit`, then show me the results.
Process only the monthly folder I select. Keep original files untouched and report missing inputs, items requiring confirmation and output paths.
Keep all store data, local overrides and confirmed rules strictly on this machine.
```

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-en-dark.svg">
  <img src="assets/flow-en-light.svg" alt="Paris Baguette Monthly Close Flow" width="100%">
</picture>

1. **Collect cutoff-period inputs** — Place daily revenue, food and supply stock counts, standard purchase receipts and an optional prior finance workbook in a dedicated folder outside the source tree.
2. **Check cutoff dates and charges** — Filter out-of-window receipts, expand merged-date multi-row entries, and verify food and consumables stock rollups.
3. **Export workbook and template** — Open the sibling `_产出` folder for 7 linked worksheets, a manager summary, a discrepancy report and next period's blank purchase template (clear sample rows first).

## Local installation and check

Requires Git, Node.js 24+ and Python 3.10+. Clone into a permanent location outside host discovery roots and keep `.git` metadata. Workbook headers follow Chinese retail accounting labels (see [Workflow Guide](domain/guide.md)).

```bash
git clone https://github.com/yuxuan6426/paris-baguette-psi.git ~/StoreLab/paris-baguette-psi
cd ~/StoreLab/paris-baguette-psi
node asc.mjs pulse
node asc.mjs audit
```

The first run installs hash-pinned Python dependencies into `.local/runtime` and validates formulas against synthetic workbooks (`ok: true`). Set `PSI_PYTHON` for a custom interpreter or `ASC_WHEELHOUSE` for offline wheels.

```bash
node run-folder.mjs "../monthly-input" --year 2026 --month 11
```

Confirm `status: delivered` and inspect the reconciliation report before forwarding files. For host skill registration, see [GUIDE.md](GUIDE.md) and [Rule Notes](domain/okf/index.md).

## Store configuration and data boundary

The public repository ships general accounting methods, example rules and synthetic fixtures. Verify names, units and source sheets before adding local mappings.

- **Local overrides**: Create `.local/category_rules.json` using fields from the [example config](examples/category_rules.json) and [defaults](domain/category_rules.json) (objects merge by key; arrays replace in full).
- **Local rule ledger**: After review, `evolve.mjs` commits confirmed rules into a standalone local-only Git repository under `.local/ledger/` using your local Git identity. The public repository keeps blank defaults.
- **Privacy and backup**: Back up local overrides, `.local/ledger/`, raw files and reports privately. Keep real spreadsheets, logs and unredacted screenshots out of public issues.

## Dual edition and sibling stores

- **[Paris Baguette Store Workbench (Bot)](https://github.com/yuxuan6426/paris-baguette-psi-bot)** `Desktop & Web Workbench` · [Product Page](https://yuxuan6426.github.io/paris-baguette-psi-bot/?lang=en)  
  Interactive chat workbench edition for the same store format with monthly folders, conflict retention and versioned sign-off.
- **[Molly Tea Skill](https://github.com/yuxuan6426/molly-store-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/molly-store-psi/?lang=en)  
  Calendar-month order consolidation, food/supply split and 9-digit SKU protection
- **[Fandeng Bookstore Skill](https://github.com/yuxuan6426/fandeng-bookstore-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/fandeng-bookstore-psi/?lang=en)  
  POS deduplication, suspect-cost review and multi-sheet finance close
