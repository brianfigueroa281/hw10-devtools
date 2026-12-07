# Giga Pet: Chrome DevTools edition

This is a copy of my Giga Pet project (a little Baby Groot pet you feed, water and play with) that I used for a Chrome DevTools assignment in my CIT class at CSUN. I broke things on purpose, logged everything I could, and then tracked down a real bug with breakpoints. The original project stays untouched in its own repo.

**Full write-up with every screenshot:** [assets/hw10-devtools.pdf](assets/hw10-devtools.pdf)

![Groot](images/groot.jpg)

## Running it

Clone the repo and open `index.html` with Live Server (or any local server). Then press F12 and go to the Console tab.

There's a **DevTools Lab** panel under the game with four buttons:

| Button | What it does |
|---|---|
| Run console demos | Prints one of every console message type |
| Trigger 404 | Requests an image and an API file that don't exist |
| Trigger TypeError | Reads a property off `undefined` |
| Trigger Violation | Runs a click handler that freezes the page for 600ms |

To see the bug I debugged, add `?bug` to the URL (`index.html?bug`). Without it you get the fixed version.

## What's in here

```
index.html            game page + the DevTools Lab buttons
script.js             game code (the treat bug and its fix are in getTreatBonus)
devtools-demo.js      all the console and browser-error demos
style.css
images/groot.jpg
assets/
  hw10-devtools.pdf   the write-up
  hw10-report.html    source for the PDF
  screenshots/        the 20 screenshots
```

I kept the demo code in its own file (`devtools-demo.js`) so the actual game logic in `script.js` stays readable.

## 1. Console logging

Every console method runs once on page load. The messages use real game data (Groot's stats, what each button does) instead of placeholder text.

- `console.log` / `console.info` print the pet object and the start time
- `console.warn` only fires when Groot's water is actually low
- `console.error` logs a fake "refuses to eat broccoli" error
- `console.table` shows what every button does to Groot's stats, plus the `pet_info` object
- `console.group` nests a "Health" group inside "Pet stats"
- `%c` styling makes a brown and green "I AM GROOT" badge to match the site colors

![Console output](assets/screenshots/06-log-custom.png)

## 2. Errors the browser logs on its own

These aren't `console.*` calls. I do something wrong and Chrome reports it.

**404:** an `Image()` and a `fetch()` pointing at files that don't exist.

![404](assets/screenshots/07-404-error.png)

**TypeError:** `pet_info.favorites.snack`. There's no `favorites`, so Chrome throws `Cannot read properties of undefined`.

![TypeError](assets/screenshots/08-typeerror.png)

**Violation:** a `while` loop that blocks the main thread for 600ms inside a click handler. Violations are Verbose level, so you have to turn Verbose on to see them.

![Violation](assets/screenshots/09-violation.png)

## 3. Filtering

I tried every way of filtering the Console: by level, by text (`Groot`), by regex (`/^\[GigaPet\] (warning|error)/`), by source file in the sidebar, and by user messages only.

![Regex filter](assets/screenshots/12-filter-regex.png)

The rest are in the PDF and in [assets/screenshots](assets/screenshots).

## 4. Debugging the treat bug

**The bug:** I moved the treat bonus into the HTML as `data-bonus="2"`. jQuery's `.attr()` always returns a string, so instead of adding 2, it glued `"2"` onto the number. Happiness went 10 → 102 → 1022 after two treats.

![Bug](assets/screenshots/15-bug-reproduced.png)

**Finding it:** I set a breakpoint on `pet_info.happiness = pet_info.happiness + bonus;` in the Sources panel and clicked Treat. While it was paused:

- the Scope pane showed `bonus: "2"` with quotes
- a watch on `typeof bonus` returned `"string"`
- in the Console drawer, `pet_info.happiness + Number(bonus)` gave `12`, which confirmed the fix before I changed any code

![Watch expressions](assets/screenshots/18-watch-expressions.png)

**The fix:** wrap the value in `Number()`. Now two treats take happiness from 10 → 12 → 14 like they should.

```js
function getTreatBonus() {
  var bonus = $('.treat-button').attr('data-bonus'); // "2" (a string)
  return Number(bonus);                              // 2 (a number)
}
```

![Fixed](assets/screenshots/20-fix-verified.png)

## What I took away from it

The breakpoint part was the most useful. I would have spent a while staring at the code, but seeing `"2"` in quotes in the Scope pane made the problem obvious in a few seconds. Testing the fix in the paused Console before editing anything is something I'm going to keep doing.

---

Built with HTML, CSS and jQuery. Reference docs: [Log messages in the Console](https://developer.chrome.com/docs/devtools/console/log/) and [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/).

Brian Figueroa · [GitHub](https://github.com/brianfigueroa281) · [LinkedIn](https://linkedin.com/in/brian-figueroa-)
