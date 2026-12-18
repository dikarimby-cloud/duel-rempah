# 🌶️ Duel Rempah — Duel Kartu Pasar Malam Nusantara

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/dikarimby-cloud/duel-rempah/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/dikarimby-cloud/duel-rempah/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Entry for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000).

**Duel Rempah** is an original card duel set in a Nusantara night market. You are a spice
trader fighting through **three bosses** — Pak Bara (❤️30), Bu Sari the healer (❤️36), and Raja Cabai (❤️44, +2 damage). Both hands are face-up on the wooden
table, both life totals (❤️ 30) are giant and always visible, and every card shows its energy
cost, attack value, and effect in big readable numbers.

## The eight spice cards

| Card | ⚡ Cost | Effect |
|---|---|---|
| 🌶️ Cabai Rawit | 2 | ⚔️ 7 + 🔥 burn 2×2 turns |
| 🟡 Kunyit | 1 | 💚 heal +6 ❤️ |
| 🫚 Jahe Merah | 2 | ⚔️ 5 + 💚 heal +3 ❤️ |
| ✴️ Cengkeh | 3 | ⚔️ 10 — the spiciest hit |
| 🟤 Pala | 1 | ⚔️ 3 + 🎴 draw 1 card |
| 🌿 Serai | 1 | 🛡️ shield +7 |
| 🪵 Lengkuas | 2 | ⚔️ 4 + 🛡️ shield +5 |
| 🫘 Asam Jawa | 2 | ⚔️ 2 + ☠️ poison 3×2 turns |

## How to play

- **Mouse:** click a card in your hand to play it; click **SELESAI** to end your turn.
- **Keyboard:** `1`–`6` play a card, `Enter` ends the turn / starts, `R` restarts.
- Energy refills every turn and grows from 3⚡ to 6⚡ as rounds pass; you draw a card each turn.
- Shields absorb damage, burn and poison tick at the start of the victim's turn; status chips
  show the tick damage and turns left on both portraits.
- **🌶️ COMBO SAMBAL:** play Cabai Rawit and Jahe Merah in the same turn (either order) for
  +4 bonus damage and a banner across the table. The partner card glows when the combo is live.
- Pak Bara plays his own turn with a greedy AI (heals when hurt, finishes you when he can).
  His portrait shows a mood face and a 🎯 intent chip naming the card he is most likely to
  play next, so his move can be read and countered with a shield or a heal.
- Card frames are tiered by cost (1⚡ silver, 2⚡ gold, 3⚡ purple glow) with a type tag
  (API / SEMBUH / COMBO / LEDAK / AMBIL / TAHAN / RACUN); playable cards glow green,
  unaffordable cards dim. Deck and discard counts for both sides stay on the table.
- **Boss ladder + draft:** beat a boss and draft **1 of 3 cards** (+2 copies into your deck),
  heal to full, and face the next, stronger boss. Beat Raja Cabai to become night-market champion;
  lose if your ❤️ hits 0. Win/loss screens show boss stage reached, remaining HP, cards played,
  total damage, Combo Sambal count, and your finishing card. Bilingual ID/EN labels throughout
  (energi/energy, perisai/shield, racun/poison, bakar/burn). Winning lands with confetti.

WebAudio sound effects (click, hit, heal, shield, win, lose) are synthesized in code — no
external files, no network requests. The whole game is one static `game/index.html`.

## Run it

```sh
# play: open game/index.html in desktop Chrome, or serve the folder
python3 -m http.server -d game 8080   # then http://localhost:8080

# hand-in build (copies game/ + screenshots/ and writes dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — Node 22 entrypoint (standard library only)
- `vendor/makefun-game.ts` — make.fun kit library, unmodified
- `game/index.html` — the complete game (HTML/CSS/JS, offline)
- `screenshots/` — 4 real renders: title, mid-duel table, win, loss

MIT licensed. Original idea, art, names, and sounds.
