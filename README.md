# 🏮 Lantern & Gear — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jajanb923-netizen/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jajanb923-netizen/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game built for the
[make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Two near-identical pictures sit side by side; click every sneaky change
before the lantern timer burns down. Wrong clicks cost 5 seconds, fast
finds build a combo chain, and hint lanterns recharge as you play.

## Scenes

1. **The Midnight Toy Workshop** — 8 differences among half-mended toys.
2. **Lantern Harbour at Dusk** — 9 differences, gulls and a lighthouse beam.
3. **The Clocktower Observatory** — 10 differences under Saturn's ring.
4. **The Festival Night Market** — 11 differences in the lantern glow.

Every scene is painted procedurally on canvas — no image, font or sound
files, and no network requests. The game runs offline from `game/`.

## Controls

- **Mouse:** click a difference on either picture.
- **Keyboard:** arrow keys / WASD aim, Tab swaps picture, Enter marks,
  H hint, P pause, R restart, M mute, 1–4 pick a scene.

## Run it

```sh
node serve.ts        # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

Screenshot poses live at `/?shot=cover`, `/?shot=workshop`,
`/?shot=observatory` and `/?shot=complete` (see `shots.json`).
