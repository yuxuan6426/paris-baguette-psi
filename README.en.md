[简体中文](README.md) | [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Paris Baguette Monthly Close Assistant" src="assets/banner-light.svg" width="100%">
</picture>

# Paris Baguette Monthly Close Assistant

> Built for bakery 26th-to-25th cross-month billing cycles: catches every merged-date corporate charge row, combines Food and Packaging counts cleanly, and drops a finance-ready pack into a sibling folder.

- **Interactive Blueprint Site**: [https://yuxuan6426.github.io/paris-baguette-psi/](https://yuxuan6426.github.io/paris-baguette-psi/) (bilingual ZH/EN, Light/Dark themes, 1-click WorkBuddy prompt copy)

## A Real Store Story

Bakery store close comes with two notorious traps: a cross-month cutoff running from the 26th to the 25th, and daily revenue sheets where multiple corporate charges or group orders sit underneath a single merged date cell. Combine that with separate stock counts for baking ingredients versus gift boxes and bags, and manual month-end reconciliation turns into a high-stress evening.

Born directly from real bakery operations, this open-source assistant enforces the 26th-to-25th window, reads every merged-date charge row accurately, and merges both stock counts into one linked 7-sheet finance workbook. Point WorkBuddy to one monthly folder and pick up the finished pack in the sibling folder—complete with prior-month roll-forward and memory for new seasonal items.

> [!IMPORTANT]
> **Zero Private Store Data**: This repository contains pure AI skill workflows and business logic only—**no real store invoices, stock counts, or financial reports are ever included**. Everything runs locally on your own monthly folder.

---

## Before vs. After

### Before: Month-End Overtime & Fragile Spreadsheets

- Cross-month 26th–25th cutoffs make it easy for out-of-window receipts to sneak in
- Merged date cells hide same-day corporate charges and group orders from manual sums
- Food and Packaging stock counts live on separate sheets that must be reconciled by hand
- Roll-forward balances and new seasonal boxes depend on tribal knowledge each month

### After: One Folder In, Finance-Ready Books Out

- Strict 26th–25th boundary built in, with excluded records explained transparently
- Automatically carries merged dates downward so every charge line counts to the cent
- Unifies Food & Packaging counts cleanly into the store's exact bakery P&L layout
- One folder in, sibling output out—with lasting memory for confirmed new items

---

## One-Sentence Setup in WorkBuddy

No coding or terminal commands required. Paste this single sentence into **WorkBuddy** (or Claude Code, Codex, or Antigravity) to install the assistant permanently on your computer:

```text
Please install https://github.com/yuxuan6426/paris-baguette-psi.git into the permanent folder D:\ASC\suites\paris-baguette-psi (or ~/ASC/suites/paris-baguette-psi on macOS/Linux), follow its guide to initialize and register it in my skills list, and let me know once it is ready.
```

### Every Month-End: Share One Folder, Pick Up Ready Books

Put all of this month's raw spreadsheets into one folder and share its path. Finished workbooks appear automatically in a sibling `<folder>_产出` directory while your original files stay untouched:

```text
Please use paris-baguette-psi to prepare this month's store finance pack from the folder `D:\StoreReports\2026-12-ParisBaguette`. Write the finished files into the sibling output folder and summarize key totals plus anything I should double-check.
```

> Example: `D:\StoreReports\2026-12-ParisBaguette` → ready outputs in `D:\StoreReports\2026-12-ParisBaguette_产出`

### Gets Smarter With Your Store Every Month

When holiday gift boxes or new baking ingredients arrive, AI flags them in chat instead of guessing. Confirm once and the assistant remembers permanently for every future close.

Once you approve what it noticed, one short reply locks the learning in:

```text
I confirm the new packaging and ingredient categories you listed. Please remember them permanently so future monthly closes classify them automatically.
```

---

## How It Works at a Glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/architecture-en-light.svg">
  <img alt="Paris Baguette Monthly Close Assistant Workflow Blueprint" src="assets/architecture-en-light.svg" width="100%">
</picture>

---

## What Appears in the Sibling Output Folder

- **Monthly P&L & Category Rollup**
  Full 26th–25th revenue (including merged charge rows), bread COGS, and live rollup totals.
- **Food & Consumables Ledgers**
  Bakery ingredients and packaging tracked cleanly with automatic prior-month balance roll-forward.
- **Unified Stock Count**
  Combines Food and Packaging count sheets and aggregates multi-shelf SKU totals accurately.
- **Food & Consumables Inbound**
  Cutoff-verified purchase logs, plus an on-demand blank procurement template for store staff.
- **Audit Log, Brief & Check Note**
  Includes procurement audit summary, 4-tab management brief, and plain-language period checks.

---

## Day 1 to Month 6: How Store Life Changes

- **Day 1 · Ready in One Sentence**
  Install into WorkBuddy with one plain sentence; ask anytime for a blank purchase entry template.
- **Month 1 · Clean Cross-Month Close**
  Drop your 26th–25th folder and receive the 7-sheet finance workbook with zero missed charge rows.
- **Month 6 · Handover-Proof Consistency**
  Seasonal boxes and ingredient mappings stay remembered so any staff member closes consistently.

---

## Three-Store Open-Source Family

Born from real operations across three different retail formats, split into three independent repositories so each store grows its own business memory cleanly:

- [`molly-store-psi`](https://github.com/yuxuan6426/molly-store-psi) — Molly Tea Monthly Close Assistant
- [`paris-baguette-psi`](https://github.com/yuxuan6426/paris-baguette-psi) — Paris Baguette Monthly Close Assistant (this repository)
- [`fandeng-bookstore-psi`](https://github.com/yuxuan6426/fandeng-bookstore-psi) — Fan Deng Bookstore Monthly Close Assistant

---

<details>
<summary>Developer & Automation Reference (CLI)</summary>

Requires **Node.js `>=20`** and **Python `>=3.10`**:

```bash
# 1. Clone into a fixed permanent folder (never a temporary session directory)
git clone https://github.com/yuxuan6426/paris-baguette-psi.git ~/ASC/suites/paris-baguette-psi
cd ~/ASC/suites/paris-baguette-psi

# 2. Initialize the isolated runtime and bind into your local skills directory
node asc.mjs pulse
node asc.mjs bind --host ~/.agents/skills

# 3. Process one monthly input folder -> sibling <folder>_产出
node run-folder.mjs "D:\StoreReports\2026-12-ParisBaguette"

# 4. Save confirmed learning safely
node evolve.mjs --proposal "<path/to/proposal.json>" --harness "WorkBuddy" --model "<Model>"
```

See [GUIDE.md](GUIDE.md) and [domain/guide.md](domain/guide.md) for technical documentation.

</details>

---

## License

Licensed under the [Apache License 2.0](LICENSE).
