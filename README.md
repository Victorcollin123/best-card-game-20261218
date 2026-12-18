# Ember Court — Duel of the Nine Lanterns

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Victorcollin123/best-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Victorcollin123/best-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Entry for the [make.fun best card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).

A complete card battler for desktop browser, static files, no network requests.

**60 cards · 6 suits (Ember, Tide, Thorn, Gild, Veil, Bone) · 8 rivals · 12 achievements ·
10 relics · 9 lanterns · 7 keywords** (rush, guard, pierce, draw, mend, burst, veil).

## Play

Open `game/index.html` in Chrome, or serve locally:

```
node serve.ts   # then open http://localhost:8080
```

- Click a card in your hand (or press 1–7) to play it, paying its mana cost.
- Click one of your ready (green-ringed) board cards, then the rival court or a rival
  card, to attack. Guards must be struck first; pierce sends excess damage through.
- **E** or the END TURN button passes to Mother Briar, who plays and attacks back.
- Dealing damage lights the nine lanterns (Gate → Throne). Reduce the rival to 0 life
  to win; if your court falls to 0, you lose. **R** restarts, **L** shows the loss screen.

Every frame shows both hands, both board rows, life totals, mana, score, combo, deck and
discard counts, the rival ladder, achievements, relics, collection progress and a court log.

## Screenshots

`shots.json` lists the four staged renders (`?shot=title|battle|combo|end`), all real
renders of the game's own code at 1280×800: title over the full table, mid-battle with
both hands and boards, a chain-x4 combo turn, and the victory screen.

## Dossier

`node main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library.
