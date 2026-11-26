# HW10 – Chrome DevTools (Giga Pet copy)

A copy of Project 2 (Giga Pet) with Chrome DevTools demos added. The original repo is untouched.

| File | What it's for |
|---|---|
| `devtools-demo.js` | All console methods + 404 / TypeError / Violation triggers |
| `script.js` | Game code. `getTreatBonus()` holds the debugging bug and its fix |
| `index.html` | Adds the **DevTools Lab** buttons and `data-bonus="2"` on Treat |
| `assets/hw10-report.html` | The writeup. Open it in Chrome and print to PDF |
| `assets/screenshots/` | Put the 20 screenshots here (names listed below) |

- Normal URL = fixed game. Treat adds +2.
- `index.html?bug` = original bug. Happiness goes 10 → 102 → 1022.

## Screenshot checklist (save as PNG in `assets/screenshots/`)

| # | Filename | What to capture |
|---|---|---|
| 1 | `01-log-info.png` | Console: the `log:` and `info:` lines |
| 2 | `02-log-warning.png` | The yellow "water is low" warning |
| 3 | `03-log-error.png` | The red "broccoli" error |
| 4 | `04-log-table.png` | Both `console.table` tables |
| 5 | `05-log-group.png` | "Pet stats" group expanded, with "Health" nested |
| 6 | `06-log-custom.png` | The brown/green "I AM GROOT" badge |
| 7 | `07-404-error.png` | The `404 (Not Found)` lines (click **Trigger 404**) |
| 8 | `08-typeerror.png` | Click **Trigger TypeError** → Uncaught TypeError |
| 9 | `09-violation.png` | Check **Verbose** in levels, click **Trigger Violation** → `[Violation] 'click' handler took…` |
| 10 | `10-filter-level.png` | Levels dropdown with only **Errors** checked |
| 11 | `11-filter-text.png` | Filter box: `Groot` |
| 12 | `12-filter-regex.png` | Filter box: `/^\[GigaPet\] (warning\|error)/` |
| 13 | `13-filter-source.png` | Sidebar (☰ icon at top left of Console) → messages → `devtools-demo.js` |
| 14 | `14-filter-user.png` | Sidebar → **user messages** |
| 15 | `15-bug-reproduced.png` | Open `index.html?bug`, click Treat twice → happiness **1022** |
| 16 | `16-sources-breakpoint.png` | Sources → script.js → breakpoint on `pet_info.happiness = pet_info.happiness + bonus;` |
| 17 | `17-scope-pane.png` | Click Treat → paused. Scope → Local shows `bonus: "2"` |
| 18 | `18-watch-expressions.png` | Watch: `typeof bonus` and `pet_info.happiness + bonus` |
| 19 | `19-console-paused.png` | Press Esc, type `pet_info.happiness + Number(bonus)` → 12 |
| 20 | `20-fix-verified.png` | Remove breakpoint, open the normal URL, Treat ×2 → **14** |

Tip: before shots 1–6, clear the console (🚫 icon) and click **Run console demos** so the output is clean.

## Make the PDF
1. Open `assets/hw10-report.html` in Chrome (in VS Code: right-click → *Open with Live Server*, or just double-click the file).
2. Any screenshot you haven't added yet shows as a red "Missing screenshot" box.
3. Press Ctrl+P (Cmd+P on Mac) → Destination **Save as PDF** → save as `assets/hw10-devtools.pdf`.
