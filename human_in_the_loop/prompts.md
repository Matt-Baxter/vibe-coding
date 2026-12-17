# Project: Human in the Loop

> - **Files:** human-in-the-loop.html, test-human-in-the-loop.js
> - **Dates:** 2026-12-17 → 2026-12-17
> - **Defaults:** Claude Code · model TBD
> - **Status:** prototype
> - **Use:** class assignment (Simulate a course concept, Part 2); not yet played by me
> - **Reusability:** artifact TBD · prompt pattern TBD
> - **Tags:** single-file-html, game
> - **Takeaway:** TBD
> - **Story value:** TBD
> - **Surprises:** TBD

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

## Your Part 1 prompt (transcribed from the screenshot)

> Hello, I have an assignment in my Vibe Coding class where I've received these instructions (attached screenshot of instructions).
>
> The concept I would like to illustrate is human in the loop. I think it would be interesting to have a game of some kind where you write out a series of steps in different AI-driven software development scenarios, and then the user has to select at which step(s) (if any) a human should be in the loop. If they get it wrong, the app should explain why a human IS or IS NOT needed in the loop for that given step. The goal is to capture realistic but also responsible AI development practices across a variety of scenarios. Maybe there are better ways to execute this idea beyond what I've provided: please feel free to explore your own creativity for how to best approach this concept of illustrating human in the loop effectively.
>
> One rule the simulation must follow: I must agree that the results are correct by playing through the game and giving my best-guess answers for each case. If there are any scenarios that I disagree with your take on, I will come back here and we will have to figure out if the scenario needs changing or if I'm misunderstanding something.

## Questions before we start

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
> - **Verified:** agent-tested
> - **Human edits:** none

1. I think both mistakes should count, missing a step that needs a human and putting a human where they aren't needed

2. I agree, there should be a short explanation for each step of each scenario

3. Let's start with 5 scenarios, then we can add more if need be.

4. I'm indifferent to which scenarios, I would just pick the top 5 you think are most relevant.

## Output 2:

TBD (pasted with the next prompt)
