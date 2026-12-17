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

// Plays the whole game. choose(scenarioIndex, step) returns true to add a checkpoint.
async function play(page, choose) {
  await page.goto(URL);
  await page.click("#startBtn");
  const { SCENARIOS } = await page.evaluate(() => window.HITL);
  for (let i = 0; i < SCENARIOS.length; i++) {
    for (let j = 0; j < SCENARIOS[i].steps.length; j++) {
      if (choose(i, SCENARIOS[i].steps[j])) await page.click(`[data-step="${j}"]`);
    }
    await page.click("#submitBtn");
    const fb = await page.locator("[data-feedback]").count();
    check(fb === SCENARIOS[i].steps.length, `scenario ${i + 1}: every step shows an explanation after checking (${fb})`);
    const locked = await page.locator("[data-step][data-locked]").count();
    check(locked === SCENARIOS[i].steps.length, `scenario ${i + 1}: steps are locked after checking`);
    await page.click("#nextBtn");
  }
  return {
    score: await page.textContent("#sumScore"),
    right: Number(await page.textContent("#sumRight")),
    miss: Number(await page.textContent("#sumMiss")),
    extra: Number(await page.textContent("#sumExtra")),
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
  const { SCENARIOS, PRINCIPLES } = await page.evaluate(() => window.HITL);
  check(SCENARIOS.length === 5, `5 scenarios (${SCENARIOS.length})`);
  let total = 0, needed = 0;
  SCENARIOS.forEach((sc, i) => {
    const h = sc.steps.filter(s => s.human).length;
    total += sc.steps.length; needed += h;
    check(sc.steps.length >= 5, `scenario ${i + 1} has at least 5 steps`);
    check(h >= 1 && h < sc.steps.length, `scenario ${i + 1} mixes checkpoint and agent steps (${h} of ${sc.steps.length})`);
    sc.steps.forEach((st, j) => {
      const p = PRINCIPLES[st.p];
      check(typeof st.human === "boolean" && st.text && st.why && st.why.length > 40,
        `scenario ${i + 1} step ${j + 1} has an answer, text and explanation`);
      check(p && p.human === st.human,
        `scenario ${i + 1} step ${j + 1} principle "${st.p}" agrees with its answer`);
    });
  });

  // 2. Perfect run: pick exactly the steps that need a person
  let r = await play(page, (i, st) => st.human);
  check(r.score === `${total} / ${total}` && r.miss === 0 && r.extra === 0, `perfect run scores ${r.score}`);

  // 3. Trust the agent everywhere: every needed checkpoint is missed
  r = await play(page, () => false);
  check(r.miss === needed && r.extra === 0 && r.right === total - needed, `no checkpoints: ${r.miss} missed, ${r.extra} unneeded`);

  // 4. Checkpoint everything: every agent step is an unneeded checkpoint
  r = await play(page, () => true);
  check(r.extra === total - needed && r.miss === 0 && r.right === needed, `all checkpoints: ${r.miss} missed, ${r.extra} unneeded`);

  // 5. Clicking a step twice removes the checkpoint
  await page.goto(URL);
  await page.click("#startBtn");
  await page.click('[data-step="0"]');
  check(await page.getAttribute('[data-step="0"]', "aria-pressed") === "true", "clicking a step adds a checkpoint");
  await page.click('[data-step="0"]');
  check(await page.getAttribute('[data-step="0"]', "aria-pressed") === "false", "clicking it again removes it");

  // 6. Phone width: no sideways scrolling
  await page.setViewportSize({ width: 375, height: 800 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check(!overflow, "no horizontal scrolling at phone width");

  check(errors.length === 0, `no console errors${errors.length ? ": " + errors.join("; ") : ""}`);
  await browser.close();
  console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
  process.exit(failures ? 1 : 0);
})();
