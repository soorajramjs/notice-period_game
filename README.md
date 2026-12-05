<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
    <img src="docs/assets/banner-light.svg" alt="Notice Period: a motion-comic arcade game in 5 Issues and 17 levels" width="100%">
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-ffd23f?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Next.js-16-141414?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/status-v0.1-e63946?style=flat-square" alt="Status: v0.1">
  <img src="https://img.shields.io/badge/API%20keys-none-3d7be0?style=flat-square" alt="API keys: none">
</p>

<p align="center">
  <b>You quit with no offer in hand. Now land a new job before your notice runs out.</b><br>
  Meanwhile the company dumps work on you, blames you for everything and steals your credit.
</p>

<p align="center">
  <a href="#how-it-works">How it works</a> ·
  <a href="#what-you-get">What you get</a> ·
  <a href="#run-your-own">Run your own</a> ·
  <a href="docs/setup.md">Setup guide</a>
</p>

<br>

## What is this

A motion-comic arcade game. It reads like a comic book: covers, panels that appear one tap at a time, speech balloons and sound effects.

Every few pages, the comic turns into a mini game.

There are 5 Issues and 17 levels, about 30 minutes end to end. Two ways to play:

- **Story Mode:** the full comic, with choices, branches and endings.
- **Free Play:** skip the story and play any of the 18 games on Easy, Medium or Hard.

## Why open source

No AI and no API keys. Every line, panel and game is hand-made, so there's nothing secret to hold back.

The whole story lives in one plain file, [`docs/COMIC_SCRIPT.md`](docs/COMIC_SCRIPT.md). Change a line there and the game changes.

Fork it, rewrite the script for your own office, and swap in your own art.

## Caveats

- **The art is placeholder.** The characters are simple SVG figures for now. Hand-drawn art is the next step.
- **It's v0.1.** Playable end to end: the story, all 17 levels, the branches and the endings work.
- **Balance is tuned by bots, not people yet.** The bot lab and the story simulator set the difficulty. Real players will move it.
- **No sound yet.** Sound effects are planned, not built.
- **Saves stay on one device.** Progress lives in the browser, so it doesn't follow you to another phone or computer.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/how-it-works-dark.svg">
    <img src="docs/assets/how-it-works-light.svg" alt="Story Mode runs through 5 Issues to the endings, Free Play opens all 18 games, and both save on the device" width="100%">
  </picture>
</p>

Three meters run through the story:

| Meter | What it does |
|---|---|
| **Job Hunt** | Fills as you win hunt levels. Under 50 after Issue #4 means a Second Chance interview |
| **Blame** | Fills as you lose company levels. At 100 you're Terminated During Notice |
| **Sanity** | Low Sanity makes the next game harder |

A loss replays only that Issue, not the whole game.

## What you get

| | |
|---|---|
| **A comic you tap through** | Captions, balloons, thought bubbles, sound effects, choice panels and villain cards |
| **17 story levels** | Darts, pong, a maze, a stealth sneak, a runner, salary poker, inbox invaders, a 2D fight and a three-phase final boss |
| **A bonus game** | Stress Buster: smash the office, in Free Play only |
| **Branches and endings** | Second Chance, three ways out and three ways to lose |
| **Story saves** | After every page, choice and level. Continue shows where you'll land |
| **Free Play stars** | Best stars saved per game and difficulty |
| **Phone or computer** | Touch controls on a phone, mouse and keys on a computer |
| **A bot lab** | Bots play every mini game faster than real time and report the star spread |
| **Zero setup** | No API keys, no AI, nothing to configure |

## Run your own

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The [setup guide](docs/setup.md) covers controls, the dev shortcut, the bot lab, the story simulator and deploying to Vercel.

## Files that matter

| File | What it holds |
|---|---|
| [`docs/COMIC_SCRIPT.md`](docs/COMIC_SCRIPT.md) | The panel-by-panel script for all 5 Issues. The file you edit |
| [`docs/GAME_DESIGN.md`](docs/GAME_DESIGN.md) | Story, cast, levels, endings, art direction |
| [`lib/rules.ts`](lib/rules.ts) | Starting meters, the offer threshold, ending conditions. Tune balance here |
| `games/` | One Phaser scene per mini game, plus the bots in `botlab.ts` |
| `components/` | Game flow, comic reader, character art |
| `content/comic.json` | Generated from the script. Don't edit by hand |

## Built with

| Part | License |
|---|---|
| [Next.js](https://nextjs.org) 16 and React 19 | MIT |
| [Phaser 4](https://phaser.io) for the mini games | MIT |
| [Astryx](https://github.com/meta/astryx) (Meta) for buttons, inputs and meters, with its neutral theme | MIT |
| [StyleX](https://github.com/facebook/stylex) (Astryx styling) | MIT |
| Figtree font, bundled in the Astryx neutral theme | SIL Open Font License 1.1 |
| Bangers and Comic Neue fonts, via Google Fonts (`next/font`) | SIL Open Font License 1.1 |

All character art and game graphics are drawn in code. No outside image or sound files are bundled.

## License

MIT. Use it, fork it, make your own office comic.
