[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Junior-Coding-ID/office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Junior-Coding-ID/office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

# The One-Sentence Office Joke-Off

A single-sentence office joke for the make.fun bounty of the same name.
The entry is one short text: a lunch thief, a label, and three quiet weeks.

## The joke

> Someone kept stealing my lunches from the office fridge, so I started labelling them 'Action Items' and nobody else has touched one in three weeks.

Why this line: the setup is a theft everyone recognises, the turn reframes the
lunch as the one thing nobody at work wants to touch, and the three-week
payoff proves the label worked. It is 147 characters in exactly one sentence,
inside the 1–199 character gate, and short enough to win a byte tie-break.

## How it runs

`main.ts` (Node, standard library only) reads `entry.txt` from its own
folder, checks the one-sentence 1–199 character gate, and writes the text
unchanged to `/output/entry.txt`:

```sh
node main.ts
```

The entry is 147 characters (147 bytes UTF-8), inside the gate.

## License

MIT — see [LICENSE](LICENSE).
