# Claude Code design skills, tested side by side

Seven popular Claude Code design skills from GitHub, and Claude Code with no skill, each given the same two design jobs on 26 December 2026. Every output is here, as it came out of its first and only run.

**[Open all 16 pages](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/)** or read [what we learned from them](https://founden.ai/articles/claude-code-design-skills-on-github-7-tested-2026).

![Eight landing pages made from the same brief](shots/landing-all.webp)

## Results

Lower is better in the blind rankings (1 to 8, three rounds with the order shuffled).

| Skill | Landing page ranks | App screen ranks | Time, both jobs | Tokens written | API price | Outputs |
|---|---|---|---|---|---|---|
| [unslop](https://github.com/heydamir/unslop) | 3, 4, 3 | 1, 1, 1 | 194 s | 33,328 | $0.71 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/unslop.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/unslop.html) |
| [huashu-design](https://github.com/alchaincyf/huashu-design) | 2, 2, 2 | 5, 2, 3 | 199 s | 33,375 | $0.73 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/huashu-design.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/huashu-design.html) |
| [Impeccable](https://github.com/pbakaus/impeccable) | 1, 1, 1 | 2, 6, 6 | 249 s | 41,564 | $0.95 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/impeccable.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/impeccable.html) |
| [frontend-design](https://github.com/anthropics/skills) | 4, 3, 4 | 3, 5, 5 | 148 s | 24,148 | $0.39 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/frontend-design.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/frontend-design.html) |
| No skill | 5, 6, 5 | 6, 3, 2 | 110 s | 19,265 | $0.29 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/none.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/none.html) |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 7, 7, 7 | 4, 4, 4 | 176 s | 29,246 | $0.48 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/taste-skill.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/taste-skill.html) |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 6, 5, 6 | 8, 8, 8 | 180 s | 31,458 | $0.76 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/ui-ux-pro-max.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/ui-ux-pro-max.html) |
| [Hallmark](https://github.com/Nutlope/hallmark) | 8, 8, 8 | 7, 7, 7 | 276 s | 46,432 | $1.41 | [page](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/landing/hallmark.html), [app](https://founden-bot.github.io/ai-app-builder-benchmarks-2027/claude-code-design-skills/pages/app/hallmark.html) |

![Eight app screens made from the same brief](shots/app-all.webp)

## How the test ran

- **Model:** Claude Sonnet 5.6 at medium effort in Claude Code, a fresh session for each run, one skill at a time.
- **Tools:** reading and writing files only. The skills' own scripts, browser checks and screenshots could not run, except that UI UX Pro Max got the output of its own search tool, run beforehand.
- **Jobs:** a landing page and an app screen for Tidewell, a made-up booking product for boat-rental shops. The exact words are in [`briefs/`](briefs).
- **Judging:** Claude Opus 5.6 ranked the eight results from their first laptop and phone screens without knowing which skill made which. Its remarks are in [`results/blind-rankings.json`](results/blind-rankings.json).
- **Measuring:** a headless browser at 1440 and 390 pixels wide, with axe-core for accessibility. The numbers are in [`results/results.json`](results/results.json).

## What this does not show

One run per skill and job is a small sample: the same prompt gives a different page each time. The judge is an AI and saw only first screens. With their own scripts and a browser, several of these skills work differently, take longer and may do better.

## Repeat it on your own project

1. Put one skill in `.claude/skills/` in an empty folder.
2. Start Claude Code there and paste a brief from [`briefs/`](briefs), or your own.
3. Do the same in another empty folder with no skill, and compare the two.

## Licence

The pages, pictures and numbers are free to reuse under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with a link to this repository or to [the article](https://founden.ai/articles/claude-code-design-skills-on-github-7-tested-2026). The skills themselves are not included; each has its own licence in its own repository. The only change made to the pages is a `noindex` tag, because Tidewell is not a real product.

## Estimate or compare a full build

- [Autonomous Company Blueprint & Cost Estimator](https://founden.ai/blueprint?utm_source=github&utm_medium=benchmark&utm_campaign=claude-code-design-skills-test): preview the website, customer app, PostgreSQL database, Stripe billing, email, and real monthly cost before signing up.
- [41 daily-verified AI builder comparisons](https://founden.ai/compare) (Claude Code, Cursor, Lovable, Bolt.new, Replit, v0, Base44, and 34 more).

Made by [Founden](https://founden.ai).
