# Supercell quality gate: Orbfall, rated from the playable screen (2027-01-01)

The first rating (2026-11-30) saw only the landing page. This one played the live site twice at 390x844 with touch and empty storage, in headless Chrome. The machine moved orbs blindly; no person took part, so S1, S2, S5 and S6 stay **inferred**.

| Check | Rating | Evidence |
|---|---|---|
| S1 silhouettes | inferred: fail | Team and foes are emoji. Water slime is drawn as soap bubbles, so neither shape nor picture names it. Each phone draws its own emoji. |
| S2 three seconds | inferred: fail | The hint is icons only (hand, arrow, swords). Nothing says an orb can travel over many cells, which is the whole game. |
| S3 one main action | pass | The 6x5 board is the main action: cells of about 60 px, 45% of the screen height. All buttons sit in one top row, each far smaller. |
| S4 colour grammar | fail | The only filled button on the play screen is the focus lock, in the jade that means "main action" elsewhere. |
| S5 first good moment | inferred: pass | Play screen 5.7 s after opening, one tap. First match at 24.5 s with blind drags. No text walls. Not timed on a real phone. |
| S6 ten-year-old | inferred: open | The core loop is one gesture, but four blind drags gave no match, and the screen then shows only "0". |
| S7 layout | pass | Three layers: top row (progress, settings), stage with foes, team and board. Weak spot: the upper two thirds of the stage are empty while foes are about 50 px. |
| S8 numbers | pass | HP, turns until a foe strikes, skill cooldowns, combo and multiplier are short numbers beside an icon, and they count down. |
| S9 | n/a | No change was made to the live game. |

Measured S3, S4, S7, S8: **3 of 4 pass**. Filed: `2027-01-01-menu-button-too-small`, `2027-01-01-foe-labels-english`, `2027-01-01-emoji-figures-and-lock-colour`.
