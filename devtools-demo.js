/*
 * HW10 - chrome devtools stuff for my giga pet
 * --------------------------------------------------------------
 * everything in this file is just for showing off devtools.
 * the actual game is still in script.js, I didn't want to mess
 * that up so I put all the demo code in its own file.
 *
 * to see it: open the page, hit F12 (cmd+option+J on mac) and
 * go to the Console tab.
 */


/*
 * PART 2.1 - LOGGING MESSAGES TO THE CONSOLE
 * --------------------------------------------------------------
 * this function prints one of every kind of console message.
 * it runs once when the page loads, and again any time you click
 * the "Run console demos" button at the bottom of the page.
 */
function runConsoleDemos() {

  // --- log info -------------------------------------------------
  // console.log() is the normal one everybody uses.
  // you can pass it more than one thing, so here I pass a string AND
  // the pet_info object. the object shows up with a little arrow so
  // you can click it open and see groot's stats inside.
  console.log("[GigaPet] log: Groot loaded with", pet_info);

  // console.info() looks basically the same as log, but devtools
  // counts it as an "Info" level message (matters for filtering later)
  console.info("[GigaPet] info: Game started at " + new Date().toLocaleTimeString());


  // --- log warning ----------------------------------------------
  // console.warn() shows up yellow with a ⚠ icon.
  // I only fire it if groot is actually low on water so it's a
  // real warning about the game and not just random text.
  if (pet_info.water <= 5) {
    console.warn("[GigaPet] warning: Groot's water is low (" + pet_info.water + "/" + maxWater + ")");
  }


  // --- log error ------------------------------------------------
  // console.error() shows up red and adds to the error counter at the
  // top of devtools. it does NOT crash the page, the code keeps going.
  console.error("[GigaPet] error: Groot refuses to eat broccoli (demo error)");


  // --- log table ------------------------------------------------
  // console.table() takes an array of objects and shows it like a
  // spreadsheet. each object = one row, each key = one column.
  // I used what every button does to groot's stats.
  var actions = [
    { action: "Treat",    happiness: +2, weight: +1, water:  0 },
    { action: "Play",     happiness: +3, weight: -1, water: -2 },
    { action: "Exercise", happiness: -2, weight: -2, water: -3 },
    { action: "Water",    happiness: +1, weight:  0, water: +4 }
  ];
  console.table(actions);

  // it works on a plain object too, you just get key | value rows
  console.table(pet_info);


  // --- log group ------------------------------------------------
  // console.group() starts a folder in the console. everything logged
  // after it gets indented under it until console.groupEnd().
  // you can click the group name to collapse it.
  console.group("[GigaPet] Pet stats");
  console.log("Name: " + pet_info.name);
  console.log("Weight: " + pet_info.weight + " lbs");

  // groups can go inside other groups (nested)
  console.group("Health");
  console.log("Happiness: " + pet_info.happiness);
  console.log("Water: " + pet_info.water + " / " + maxWater);
  console.groupEnd();   // closes "Health"

  console.groupEnd();   // closes "Pet stats"


  // --- log custom (css styling) ---------------------------------
  // if you put %c in the message, the NEXT string you pass in gets
  // used as css for the text after it. I used 2 %c's so I get two
  // colors - brown and green like groot / the rest of my site.
  console.log(
    "%c I AM GROOT %c custom styled console message ",
    "background:#5a4632; color:#fff; font-size:18px; font-weight:bold; padding:4px 8px; border-radius:4px 0 0 4px;",
    "background:#6b7d3a; color:#fff; font-size:18px; padding:4px 8px; border-radius:0 4px 4px 0;"
  );
}


/*
 * PART 2.2 - MESSAGES THE BROWSER LOGS ON ITS OWN
 * --------------------------------------------------------------
 * these aren't console.log() calls. I do something wrong on
 * purpose and chrome itself writes the message.
 */

// 404 error - ask for files that don't exist
function trigger404() {
  console.log("[GigaPet] requesting a missing image and a missing API file...");

  // make an image in js and point it at a file that isn't in my images folder.
  // the ?t=Date.now() part makes the url different every click so chrome
  // doesn't just use a cached answer and actually asks the server again
  var img = new Image();
  img.src = "images/baby-groot-missing.png?t=" + Date.now();

  // fetch() is how you call an api in js. there is no api folder in
  // my project so this comes back 404 (Not Found) too
  fetch("api/pet-stats.json?t=" + Date.now());
}

// TypeError - try to use something that is undefined
// pet_info only has name, weight, happiness and water. there is no
// "favorites" so pet_info.favorites is undefined, and you can't
// read .snack off of undefined. chrome throws:
//   Uncaught TypeError: Cannot read properties of undefined (reading 'snack')
function triggerTypeError() {
  var snack = pet_info.favorites.snack;   // <- crashes right here

  // this line never runs because the line above throws first
  grootSays("I am Groot!", "my favorite snack is " + snack);
}

// Violation - a click handler that takes way too long
// the while loop just spins for 600 milliseconds doing nothing, which
// freezes the whole page (js only has one main thread). chrome notices
// and logs: [Violation] 'click' handler took 6xxms
// NOTE: violations are "Verbose" level so you have to turn on Verbose
// in the "Default levels" dropdown or they stay hidden
function triggerViolation() {
  var start = Date.now();               // the time right now in ms
  while (Date.now() - start < 600) {
    // keep looping until 600ms have passed (never do this in real code lol)
  }
  addToLog("Groot froze for 600ms (Violation demo)");
}


/*
 * hooking up the DevTools Lab buttons
 * --------------------------------------------------------------
 * $(function() { ... }) waits until the page is loaded, same as
 * the top of script.js
 */
$(function() {
  runConsoleDemos();   // print all the console examples right away
  trigger404();        // so there's already a 404 in the console on load

  // each lab button runs one of the functions above when clicked
  $('.lab-console').click(runConsoleDemos);
  $('.lab-404').click(trigger404);
  $('.lab-typeerror').click(triggerTypeError);
  $('.lab-violation').click(triggerViolation);
});
