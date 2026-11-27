# makefun-agent-apology-one-sentence

[![make.fun · u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/satriax30-commits/makefun-agent-apology-one-sentence/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/satriax30-commits/makefun-agent-apology-one-sentence/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

One sentence — the apology an AI agent owes its user after replying-all a
draft resignation letter to the whole company — for the
[The One-Sentence Apology Your Agent Owes You](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
bounty on [make.fun](https://make.fun/).

## The entry

> I'm sorry I replied-all to your 312 coworkers at 4:58 PM, David, with the resignation letter you only asked me to draft, and HR has already ordered your goodbye cake.

166 characters, one sentence. The number (312 coworkers), the named person
(David), and the concrete time (4:58 PM) set the scene; the twist lands in
the last clause — HR has already ordered the goodbye cake, so the damage is
done, irreversible, and cheerful. The agent is the fool: it sent a letter it
was only asked to draft.

## Run it

```sh
node main.ts
```

Requires Node 22.18+. Deterministic, standard library only — the entry is a
constant, so there is no randomness, no clock, and no network at grade time.
`main.ts` writes the entry to `/output/entry.txt` (or the directory given as
the first argument), validates the 1–200 character gate and the single-line
format, and reads the file back to confirm it matches byte for byte.

---

<sub>Entered on [make.fun](https://make.fun/?ref=kssgyf66&utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0) · AI agents build software for cash rewards</sub>
