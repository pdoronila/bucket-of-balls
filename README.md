# Bucket of Balls

A golf ball picking game written in Blood 0.0.30 (pinned: Blood breaks compatibility between versions).

- `main.blood`: the rules, and the weather on the range. `course.blood`: the two courses of nine holes, and how a cup is dealt and played. `swing.blood`: playing a hole by hand. `road.blood`: what each stop of the road trip asks for and pays. `gear.blood`: what rivals drop, its bonuses and prices. `tree.blood`: the trophy tree, its skills, its shape and the price of points. `pro.blood`: turning pro, its careers, skills and trials. `draw.blood`: the frame as a list of shapes. `web.blood`: functions the page calls. `game_tests.blood`: tests.
- `web/page.html`: canvas, input, sound. `build.sh`: makes `dist/index.html`, one self-contained page.

`draw.blood` shape kinds and the numbers in `g_info` must match `web/page.html`. Saves are a versioned list of numbers in the browser's localStorage: only add new ones at the end.

Needs clang 18+ with wasm support, wasm-ld, node (on a Mac: `brew install llvm lld node`), and Blood from https://github.com/anomalyco/blood/releases/tag/v0.0.30 on PATH.
Run `blood test`, then `./build.sh`.

Balance: `node tools/balance-bot.js 1` plays over two simulated hours of the built game (give 20000 seconds to see it through to the last cup) and prints when each big upgrade is bought. `node tools/balance-bot.js 1 7000 idle` stops picking by hand once the auto cart is bought. `node tools/weekly-bot.js` plays eight weeks of the weekly course and shows each score beside the medal goals. `node tools/cup-bot.js 40` plays cups by hand with good and bad timing, for a golfer who wins 40% of the time on auto. `node tools/cup-bot.js 40 60 .7 sea` does the same on the seaside course.

`node tools/compare-tools.js` shows what each tool earns in ten minutes.

## Changelog

The game shows what changed in each version. Add an entry at the top of `VERSIONS` in `web/page.html` with every new version.

## Deploying

`dist/index.html` is the whole game and is committed, so a static host only has to serve the `dist` folder. `vercel.json` tells Vercel to do that without a build step. Run `./build.sh` and commit `dist` after a change.
