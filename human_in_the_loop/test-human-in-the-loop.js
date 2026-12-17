// Automated checks for human-in-the-loop.html.
// Run from the repository root:  node human_in_the_loop/test-human-in-the-loop.js
// Needs Playwright (npm install playwright, then npx playwright install chromium).
const { chromium } = require("playwright");
const path = require("path");

const URL = "file://" + path.join(__dirname, "human-in-the-loop.html");
let failures = 0;
function check(ok, msg) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`);
  if (!ok) failures++;
}

// Runs the current day's plan, clicking "Review and approve" at every checkpoint.
// Returns how many times the agent stopped for approval.
async function runDay(page) {
  await page.click("#runBtn");
  let stops = 0;
  for (;;) {
    if (await page.isVisible("#nextBtn")) return stops;
    if (await page.isVisible("#approveBtn")) { await page.click("#approveBtn"); stops++; }
    await page.waitForTimeout(5);
  }
}

// Plays the whole week. choose(dayIndex, step) returns true to place a checkpoint.
async function playWeek(page, choose) {
  await page.goto(URL);
  await page.evaluate(() => window.HITL.setDelay(0));
  await page.click("#startBtn");
  const { SCENARIOS } = await page.evaluate(() => window.HITL);
  for (let i = 0; i < SCENARIOS.length; i++) {
    let picked = 0;
    for (let j = 0; j < SCENARIOS[i].steps.length; j++) {
      if (choose(i, SCENARIOS[i].steps[j])) { await page.click(`[data-step="${j}"]`); picked++; }
    }
    const stops = await runDay(page);
    const n = SCENARIOS[i].steps.length;
    check(stops === picked, `day ${i + 1}: the agent stopped at every checkpoint and nowhere else (${stops} of ${picked})`);
    check(await page.locator("[data-outcome]").count() === n, `day ${i + 1}: every step shows what happened`);
    check(await page.locator("[data-feedback]").count() === n, `day ${i + 1}: every step shows an explanation`);
    check(await page.locator("button[data-step]").count() === 0, `day ${i + 1}: steps are locked after the run`);
    check(await page.isVisible("#dayReport"), `day ${i + 1}: a day report appears`);
    await page.click("#nextBtn");
  }
  const m = await page.evaluate(() => window.HITL.meters());
  return {
    ...m,
    ending: await page.textContent("#endTitle"),
    right: Number(await page.getAttribute("#endCalls", "data-right")),
    incidents: await page.locator("#incidentLog li .when").count(),
  };
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });

  // 1. Content checks
  await page.goto(URL);
  const { SCENARIOS, PRINCIPLES, ENDINGS, WAIT_COST } = await page.evaluate(() => window.HITL);
  check(SCENARIOS.length === 5, `5 days of scenarios (${SCENARIOS.length})`);
  let total = 0, needed = 0, totalHarm = 0;
  SCENARIOS.forEach((sc, i) => {
    const h = sc.steps.filter(s => s.human).length;
    total += sc.steps.length; needed += h;
    check(h >= 1 && h < sc.steps.length, `day ${i + 1} mixes checkpoint and agent steps (${h} of ${sc.steps.length})`);
    sc.steps.forEach((st, j) => {
      const p = PRINCIPLES[st.p];
      check(typeof st.human === "boolean" && st.text && st.why && st.why.length > 40 && st.ok && st.bad,
        `day ${i + 1} step ${j + 1} has an answer, explanation and both outcomes`);
      check(p && p.human === st.human, `day ${i + 1} step ${j + 1} principle "${st.p}" agrees with its answer`);
      if (st.human) { check(st.harm > 0, `day ${i + 1} step ${j + 1} has a Safety cost`); totalHarm += st.harm; }
    });
  });

  // 2. Perfect week
  let r = await playWeek(page, (i, st) => st.human);
  check(r.safety === 100 && r.speed === 100 && r.ending === ENDINGS.perfect.title && r.right === total && r.incidents === 0,
    `perfect week: Safety ${r.safety}, Speed ${r.speed}, "${r.ending}", ${r.right}/${total} right`);

  // 3. Trust the agent everywhere: every needed checkpoint becomes an incident
  r = await playWeek(page, () => false);
  check(r.safety === Math.max(0, 100 - totalHarm) && r.speed === 100 && r.incidents === needed && r.ending === ENDINGS.fragile.title,
    `no checkpoints: Safety ${r.safety}, Speed ${r.speed}, ${r.incidents} incidents, "${r.ending}"`);

  // 4. Checkpoint everything: every agent step is an unneeded wait
  r = await playWeek(page, () => true);
  check(r.safety === 100 && r.speed === Math.max(0, 100 - (total - needed) * WAIT_COST) && r.incidents === 0 && r.ending === ENDINGS.stuck.title,
    `all checkpoints: Safety ${r.safety}, Speed ${r.speed}, "${r.ending}"`);

  // 5. My real play-through (27/30): flagged the replacement key and the refund, missed the help-center article
  r = await playWeek(page, (i, st) =>
    (st.human && !st.text.startsWith("Publish a new help-center")) ||
    st.text.startsWith("Generate a replacement key") || st.text.startsWith("Confirm that the two $49"));
  check(r.right === 27 && r.safety === 85 && r.speed === 88 && r.ending === ENDINGS.trusted.title,
    `27/30 play-through: Safety ${r.safety}, Speed ${r.speed}, "${r.ending}"`);

  // 6. Clicking a step twice removes the checkpoint
  await page.goto(URL);
  await page.click("#startBtn");
  await page.click('[data-step="0"]');
  check(await page.getAttribute('[data-step="0"]', "aria-pressed") === "true", "clicking a step adds a checkpoint");
  await page.click('[data-step="0"]');
  check(await page.getAttribute('[data-step="0"]', "aria-pressed") === "false", "clicking it again removes it");

  // 7. Phone width: no sideways scrolling
  await page.setViewportSize({ width: 375, height: 800 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check(!overflow, "no horizontal scrolling at phone width");

  check(errors.length === 0, `no console errors${errors.length ? ": " + errors.join("; ") : ""}`);
  await browser.close();
  console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
  process.exit(failures ? 1 : 0);
})();
