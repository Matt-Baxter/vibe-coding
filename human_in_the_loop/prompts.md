# Project: Human in the Loop

> - **Files:** human-in-the-loop.html, test-human-in-the-loop.js
> - **Dates:** 2026-12-17 → 2026-12-17
> - **Defaults:** Claude Code · model TBD
> - **Status:** prototype
> - **Use:** class assignment (Simulate a course concept, Part 2); played the full game 2026-12-17 and scored 27/30
> - **Reusability:** artifact TBD · prompt pattern TBD
> - **Tags:** single-file-html, game
> - **Takeaway:** TBD
> - **Story value:** TBD
> - **Surprises:** (draft) I missed the help-center checkpoint because the earlier scenarios had trained me to expect two checkpoints or fewer, and I stopped judging each step on its own. I also flagged the replacement-key step just because it mentioned the secrets manager.

# Prompt 1 (Part 1 prompt: the idea and the rule the simulation must follow):

> - **Tool:** 2026-12-17
> - **Session:** fresh · attached: screenshots of the assignment instructions and of my Part 1 submission
> - **Verified:** not-run
> - **Human edits:** none

Hello, I have this assignment from class that I'm supposed to work on AI with (attached instructions as an image)

In the second image, you can see my prompt I've written to start the development process. I can't copy and paste the text, otherwise I would just do that. Please write out the prompt I've written so that when I go to submit this conversation, there's a text record of it. Then let me know if you have any questions before we start development and testing.

**My Part 1 prompt, as transcribed from the screenshot:**

> Hello, I have an assignment in my Vibe Coding class where I've received these instructions (attached screenshot of instructions).
>
> The concept I would like to illustrate is human in the loop. I think it would be interesting to have a game of some kind where you write out a series of steps in different AI-driven software development scenarios, and then the user has to select at which step(s) (if any) a human should be in the loop. If they get it wrong, the app should explain why a human IS or IS NOT needed in the loop for that given step. The goal is to capture realistic but also responsible AI development practices across a variety of scenarios. Maybe there are better ways to execute this idea beyond what I've provided: please feel free to explore your own creativity for how to best approach this concept of illustrating human in the loop effectively.
>
> One rule the simulation must follow: I must agree that the results are correct by playing through the game and giving my best-guess answers for each case. If there are any scenarios that I disagree with your take on, I will come back here and we will have to figure out if the scenario needs changing or if I'm misunderstanding something.

## Output 1:

### Your Part 1 prompt (transcribed from the screenshot)

> Hello, I have an assignment in my Vibe Coding class where I've received these instructions (attached screenshot of instructions).
>
> The concept I would like to illustrate is human in the loop. I think it would be interesting to have a game of some kind where you write out a series of steps in different AI-driven software development scenarios, and then the user has to select at which step(s) (if any) a human should be in the loop. If they get it wrong, the app should explain why a human IS or IS NOT needed in the loop for that given step. The goal is to capture realistic but also responsible AI development practices across a variety of scenarios. Maybe there are better ways to execute this idea beyond what I've provided: please feel free to explore your own creativity for how to best approach this concept of illustrating human in the loop effectively.
>
> One rule the simulation must follow: I must agree that the results are correct by playing through the game and giving my best-guess answers for each case. If there are any scenarios that I disagree with your take on, I will come back here and we will have to figure out if the scenario needs changing or if I'm misunderstanding something.

### Questions before we start

Each question has the default I'd recommend in bold. You can answer just the ones you want to change.

1. **What counts as a wrong answer?** **Both kinds of mistake count: missing a step that needs a human, and putting a human on a step that doesn't.** The second kind teaches something important: adding humans everywhere isn't responsible either, because it causes approval fatigue and people start rubber-stamping. The alternative is three answer levels per step ("must approve", "spot-check later" and "no human needed"). That's more realistic, but you'd have more chances to disagree with me.

2. **When do explanations appear?** **After you submit a scenario, every step gets a short reason, and the steps you got wrong are highlighted.** Your prompt only asked for reasons on wrong answers, but reading why you got a step right also helps.

3. **How big should the game be?** **About 8 scenarios with 5 to 7 steps each, in one self-contained HTML page.** At the end there's a score and a short list of the patterns behind the answers: whether a step can be undone, how much it could break, whether customers or the public see it, security and secrets, legal or privacy issues, and unclear requirements.

4. **Which scenarios?** Here's my draft list. Add or remove any you like:
   - Fixing a failing test (where the agent might just change the test so it passes)
   - Upgrading a dependency
   - Running a database migration on production
   - Deploying through a CI pipeline
   - Replying to a customer's bug report
   - Responding to a leaked API key
   - A refactor that renames things across the whole codebase
   - Deleting old user data
   - Building a feature from an unclear spec

5. **Setup:** **I'll put it in a new `human_in_the_loop/` folder in your repo.** Following your repo's CONVENTIONS.md, I'll also log each prompt and my reply in a `prompts.md` file there, which gives you the transcript to export for Part 2. I'll run automated checks on the page: every scenario loads, the scoring is right, and every step has an explanation. Then you play it yourself.

One more thing: I won't post the answer key in chat. That way your play-through really tests the answers, and your disagreements become your "what the agent got wrong" material for the write-up.

Should I build it with these defaults, or do you want to change any first?

# Prompt 2 (answers and first build):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** human-tested
> - **Human edits:** none. Verified raised from agent-tested after I played all 5 scenarios (Prompt 4).

1. I think both mistakes should count, missing a step that needs a human and putting a human where they aren't needed

2. I agree, there should be a short explanation for each step of each scenario

3. Let's start with 5 scenarios, then we can add more if need be.

4. I'm indifferent to which scenarios, I would just pick the top 5 you think are most relevant.

## Output 2:

The Human in the Loop game is built and the automated checks all pass, so it's ready for you to play. It's in a new `human_in_the_loop/` folder, and I've sent you the page so you can play it right here.

**The 5 scenarios**, picked so each one teaches something different:
1. **The failing checkout test:** an agent that "fixes" a test by changing what the test expects.
2. **Splitting the name column:** a database change that moves from a local copy to staging to the live database.
3. **The leaked API key:** a security incident where every option costs something.
4. **Charged twice:** a customer support agent, a refund and a customer threatening legal action.
5. **Delete my account:** a feature request that leaves out important details.

**How it plays:** each scenario shows an AI agent's 6-step plan. You click the steps where a person should approve before the agent goes ahead, then check your answers.
- Every step then shows whether you were right, a short explanation, and a label naming the reason, such as "Hard to undo" or "Pre-approved by policy".
- Missed checkpoints and unneeded checkpoints each cost a point.
- The results screen breaks your mistakes down by type and tells you whether you leaned toward trusting the agent or toward caution. It also lists all 12 reasons as a checklist.

**Checks I ran:** a script, `test-human-in-the-loop.js`, plays the game in a headless browser. It makes 108 checks, and all of them pass. Among other things, it confirms:
- Every step has an answer and an explanation.
- A perfect run scores 30/30.
- Selecting no steps counts only missed checkpoints, and selecting every step counts only unneeded ones.
- Steps lock once you check your answers.
- The page has no errors and fits a phone screen.

I also looked at screenshots in light and dark mode at desktop and phone sizes. The script shows the scoring works as designed, but not that you'll agree with the answers. Only your play-through can test that, which is the rule you set in Part 1.

**Two judgment calls you may push back on:**
- In "Charged twice", a small refund for an obvious duplicate charge goes ahead without a person. My reason is that a company policy already approved it in advance.
- In "The leaked API key", sending the alert to the on-call engineer doesn't need approval.

I meant both to show that keeping humans in the loop doesn't mean putting a person on every step. If either one doesn't convince you, that's useful material for your write-up.

**For your submission:** `prompts.md` has your first two prompts and my first reply, including your Part 1 prompt typed out. I'll add my reply to this message when you send your next one. Two fields need your input: the model on line 5 (I left it as TBD), and the Takeaway and Surprises lines once you've played. Everything is pushed to the `claude/magical-allen-g4am6g` branch, not `main`, so it won't be on your live site until you tell me to merge it.

Please play all 5 scenarios before reading the HTML source, since the answers are in the code. Which answers do you disagree with?

# Prompt 3 (how to open the game):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** human-tested
> - **Human edits:** none

How do I access the game? When I click the HTML link, it just opens the code, not the webpage

## Output 3:

The file card shows you the HTML code. It doesn't run the page. I've made the game into a Claude artifact, which opens as a playable page:

**https://claude.ai/artifact/YNjoSWxw8p5QpWCGgqY3K9**

Only you can see it until you share it from that page.

You can also open it in your browser:
- **From a downloaded copy:** download `human-in-the-loop.html` from the file card and double-click it.
- **From your live site:** I can merge the branch into `main`, and then it will be at `matt-baxter.github.io/vibe-coding/human_in_the_loop/human-in-the-loop.html` like your other projects. I haven't merged yet.

The only change to the game file in your repo is a hidden description tag that Claude artifacts require, which doesn't change what you see. The checks still pass, and it's pushed to the session branch.

When you've played all 5 scenarios, which answers do you disagree with?

# Prompt 4 (play-through results and disagreements):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** agent-tested
> - **Human edits:** none

For changes to make:

1.) I wouldn't say "humans just get in the way" at the beginning, I would say "the step could be safely automated" or something like that


Overall, I got 27/30. I missed one checkpoint and added 2 unneeded checkpoints.

I got the following wrong:

Generate a replacement key and store it in the company's secrets manager, without using it yet.
I said a person approves, it said it's unnecessary. I was triggered by the "secrets manager" language, but the explanation makes sense

Confirm that the two $49 charges have the same order number and were made 4 seconds apart, then refund one of them. Company policy allows automatic refunds for exact duplicate charges of up to $100.
I said a person approves, it said it's unnecessary. I don't know if I fully agree with the explanation given (that it's small and can be automated based on company policy). I was thinking of how, when I need something refunded by Amazon, I'm always connected to a person who OKs it. It's never been done automatically that I can recall. I can see it either way.

Publish a new help-center article explaining what happens to a user's data when they delete their account.
I said no human needed and a human was needed. Honestly, that one I shouldn't have missed. I mostly just missed this one because I fell into the pattern of only having 2 checks or less for every previous case, so this one having three fooled me. The answer makes sense, and I should've gotten it right if I hadn't tried to fit a pattern.

## Output 4:

I made both changes, and your artifact link now shows them: **https://claude.ai/artifact/YNjoSWxw8p5QpWCGgqY3K9**. Your artifact is now public, so anyone with that link sees the update too. Here's where I landed on each answer you got wrong.

**1. The intro line:** I changed it as you asked. It now reads: "The hard part is deciding *where a person needs to step in*, and which steps can safely be automated."

**2. The replacement key:** no change, since you agreed with the explanation. Your reason for flagging it is still useful for your write-up: the words "secrets manager" sounded risky, so you flagged the step. That's a common reviewer habit, reacting to scary words instead of judging what the step actually does.

**3. The $49 refund:** I kept the answer ("agent goes ahead") and rewrote the explanation, because the old one didn't answer your Amazon point. My view is that refunds handled by a person usually involve a judgment call: the package never arrived, the item was damaged, or the customer doesn't recognize a charge. This one is different, because the payment records already prove it was a mistake. The new explanation:
- names those judgment-call refunds as the ones that need a person
- says why this refund isn't one of them
- covers the legal threat, which I hadn't done before: it doesn't change the refund, and the reply to the threat still goes to a person

You said you can see it either way, so tell me if the new wording still doesn't convince you. The other fix would be to take the policy out of the scenario and make the refund a human step. But then the game would lose its only example of people approving a rule in advance instead of approving each case.

**4. The help-center article:** your miss shows a real problem with the game design. The first four scenarios needed 2, 2, 2 and 1 checkpoints, so you could start guessing the count instead of judging each step. The message after each scenario, "This plan needed N checkpoints", makes that pattern stronger. It's also a good point for your write-up: you pattern-matched the way an AI agent can, and your play-through caught something the 108 automated checks never would have.

To fix it, I'd make the counts less predictable: add a scenario that needs no checkpoints at all, which your original prompt allowed for with "(if any)", and another that needs 4. I'd also take out the "This plan needed N checkpoints" line. That would bring the game to 7 scenarios.

**Your record:** `prompts.md` now includes Prompts 3 and 4 and my replies to them. Prompt 2 is marked `human-tested`, and the Use line has your 27/30. I drafted the Surprises line from what you said about pattern-fitting and the secrets-manager wording, marked as a draft for you to edit. The automated checks still pass, and everything is pushed to the session branch.

Should I add those two scenarios and remove the checkpoint-count line?

# Prompt 5 (make it feel more like a game):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** not-run
> - **Human edits:** none

Is there anything we could do to game-ify the app more? Right now, it feels basically just like a test.

## Output 5:

I agree. Right now you mark answers and get a grade, which feels like a test. What would make it feel like a game is seeing **what happens because of your choices**. The assignment also says to *simulate* the concept, so this fits it better. Here's what I'd do, from most to least important:

**1. Watch the agent carry out the plan (my top pick).** After you place your checkpoints, you press **Run** and the agent works through its plan one step at a time.
- At each checkpoint it stops at "Waiting for approval…" and you approve it.
- If you missed a checkpoint, the step goes wrong and an **incident card** appears with the result. For example: "The test now expects $20.00. Customers were overcharged for 3 days. 412 support tickets."
- If you added an unneeded checkpoint, you see the cost: "The agent waited 4 hours for someone to approve a test run."
- The explanations come after this, so you learn from what happened instead of from a grade.

**2. Two meters instead of a score: Safety and Speed.** Missed checkpoints lower Safety, and unneeded ones lower Speed. That shows both kinds of mistake as different costs, instead of putting them on one point scale. If Speed gets low, a warning appears: *"Your reviewers are starting to approve things without reading them."* That's approval fatigue happening in front of you.

**3. A story around it: your first week as engineering lead.** Each scenario is one day, Monday to Friday (or more days if we add scenarios). At the end you get an **ending** based on your meters, for example:
- **"Fast and safe":** you shipped quickly with no incidents.
- **"In the news":** you were quick, but data leaked.
- **"Nothing ships":** everything was safe, but the team is stuck in approvals.

**4. Smaller extras:**
- **A reviewer budget.** You get only so many approvals per day, so you have to choose where they matter most. This also stops people guessing the number of checkpoints, which is the problem you ran into.
- **Badges** for how you played, such as "Rubber Stamp" (too many checkpoints) or "Cowboy" (too few).

I'd build 1, 2 and 3 together, and I'd skip timers and luck. The results then stay the same every time for the same answers, so your rule still holds: you can play it, check that each outcome makes sense, and the test script can check it too. It would also fit with the earlier fix, adding a scenario with no checkpoints and one with four.

Should I build ideas 1–3 plus the two new scenarios, or do you want a different combination?

# Prompt 6 (build the game version, keep 5 scenarios):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** agent-tested
> - **Human edits:** none

Don't add more scenarios, I want to keep it short enough so that my professor can complete it front to back without being too cumbersome. 

Make whatever additions or changes you think would make the process feel more like a game/simulation and less like a test

## Output 6:

The game is now a week-long simulation instead of a quiz, and the same link has the new version: **https://claude.ai/artifact/YNjoSWxw8p5QpWCGgqY3K9**. It still has your 5 scenarios, and the right answers haven't changed.

**What changed**
- **A story:** you're the new engineering lead at a small online store, and each scenario is one day from Monday to Friday.
- **Planning, then watching it run:** you still click the steps that need a person. Then you press **Run the plan** and watch the agent work through the steps one at a time:
  - **Automatic steps** run on their own and show what happened, like "All 1,284 tests and the style checks pass."
  - **At a checkpoint** the agent stops, and you click **Review and approve**. A needed checkpoint shows what the person caught, like "The rounding change was a mistake, so the agent fixes the code instead of the test."
  - **A missed checkpoint** turns into a red **incident**, like "Discounted items cost customers an extra cent for 3 weeks… across 40,000 orders." Each step has its own incident.
  - **An unneeded checkpoint** shows the delay it caused, like "The test run sat in your approval queue for 90 minutes."
- **Meters instead of a score:** incidents lower Safety, and how much depends on how bad they are. Each unneeded wait lowers Speed by 6. If Speed drops below 70, a warning appears: your reviewers have started approving things without reading them.
- **The explanations** now come after each day's run, so you see what happened first and then learn why.
- **The ending:** the week finishes with one of five endings: Perfect week, Trusted lead, Safe but stuck, Fast and fragile, or Rough week. You also get an incident log of everything that went wrong, a day-by-day table, and the checklist of reasons. The number of right calls is still there, but in small print.
- **No more checkpoint counts:** I took out the line that said how many checkpoints each plan needed, which encouraged the guessing you ran into.

Your 27/30 run would now end as **Trusted lead** with Safety 85 and Speed 88. The test script checks that run along with three others: a perfect week, no checkpoints at all, and checkpoints everywhere. All 184 checks pass.

**What I didn't do:** I skipped a limit on how many approvals you get, and badges. With only 5 days, the meters and endings already do that job, and I didn't want to make your professor's playthrough longer. It still takes about 10 minutes.

**Record and branch:** `prompts.md` now has Prompts 5 and 6 and my replies up to this one, which I'll paste in with your next message. Everything is pushed to the `claude/magical-allen-g4am6g` branch.

Play the new version, then tell me what feels off.

# Prompt 7 (export the conversation as a PDF):

> - **Tool:** 2026-12-17
> - **Session:** continued · attached: none
> - **Verified:** n/a
> - **Human edits:** none

Can you export our conversation as a PDF? I need that for step #2. Then I think I'm going to submit

## Output 7:

Claude turned this file into `human-in-the-loop-transcript.pdf`. Its reply to this prompt came after the PDF was made, so it isn't included here.
