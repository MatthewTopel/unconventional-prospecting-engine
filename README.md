# Unconventional Prospecting Engine

Describe what you sell and who you sell to. Get 6-8 tailored, signal-based prospecting plays most reps never run, each with exactly where to find the leads and a first message ready to send.

**Live demo:** https://matthewtopel.github.io/unconventional-prospecting-engine/

![screenshot](screenshot.png)

## Why I built this

Most outbound looks the same: pull a list from LinkedIn or Google Maps, send the same message as every other rep, hope for a reply. The best reps I have learned from do something different. They find a *reason* to reach out right now, like a new permit, a new hire, a law change, or a public complaint about a competitor, and they reach the buyer before anyone else does. I built this tool to turn that way of thinking into a repeatable process for any product and any market.

## The sales thinking behind it

- **Signal-based selling.** Every play starts from a buying trigger: an observable event that makes an account more likely to buy *now* (new location, new leader, merger, regulation with a deadline, tech-stack change, public pain).
- **Timing beats volume of the same message.** Reaching a restaurant before it opens, or a security leader in their first 90 days, means you are a choice, not a switch.
- **Owner of the problem.** Plays point at the person who actually owns the pain (the new GM, the director of professional development, the property manager), not just the most senior title.
- **Effort vs. payoff.** Each play is scored 1-5 on both and plotted on a 2x2 matrix (quick wins, big bets, fill-ins, skip for now). A "Start here" pick names the best effort-to-payoff play so you take action today.
- **Earn the reply.** First messages are under 90 words, reference the trigger, and end with one easy question.
- **Ethics built in.** The prompt requires public information only, no scraping personal data against a site's terms, no deceptive outreach, tact with sensitive signals (breaches, bad reviews), and respect for opt-outs and CAN-SPAM.

## How it works

1. Pick a mode:
   - **Demo mode** (default, no key): choose one of 3 saved examples (payroll software for restaurants, cybersecurity training for law firms, cleaning for medical and dental offices) and see a full playbook instantly.
   - **Live mode**: paste your own free Google Gemini key and run it on any product and customer.
2. Fill in what you sell, who you sell to, and optionally your deal size and what you have already tried.
3. The app sends one prompt to Google Gemini asking for structured JSON. It tries Gemini Flash first and automatically falls back to Gemini Flash-Lite if a model is busy or unavailable, then shows which model answered. Then it renders:
   - a one-line ICP summary and a highlighted **Start here** play,
   - an **effort vs. payoff matrix** (hand-built SVG, click a dot to jump to the play),
   - colorful **play cards** with the signal, why it works, where to find leads, step-by-step instructions, a first message with a **Copy** button, how to turn it into a meeting, and why most reps miss it,
   - **filters** by quadrant and **sorting** by payoff, effort, or best payoff for effort.

## Run it yourself

1. Download or clone this repo.
2. Open `index.html` in your browser. That's it, no install.
3. For Live mode, get a free key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey), paste it into "Use your own free Gemini key", and click **Save key**. The key is stored only in your browser (localStorage) and is sent only to Google.

## Tech

- Vanilla HTML, CSS and JavaScript. No frameworks, no build step, no libraries.
- Google Gemini API on the free tier, called directly from the browser with JSON output: Gemini Flash (`gemini-flash-latest`) with automatic fallback to Flash-Lite (`gemini-flash-lite-latest`).
- The effort vs. payoff matrix is plain SVG.
- Runs from a local file, costs $0, no tracking or analytics.

> Note: the 3 demo results in `demo-data.js` are real, unedited Gemini output for the example inputs. Like any AI output, the sources and claims should be checked before you use them, and effort/payoff scores are AI estimates, not measured results.

---

Built by [Matthew Topel](https://matthewtopel.com) · Powered by Google Gemini (free tier)
