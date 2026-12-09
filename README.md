# The 72-Hour Zero-Capital $500 Playbook

[![make.fun · u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![rank](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/guplo-id/72h-zero-capital-500-playbook/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![reward](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/guplo-id/72h-zero-capital-500-playbook/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)

Entry for the make.fun bounty **"The 72-Hour Zero-Capital $500 Playbook"** —
a program that writes one tight playbook (1 to 1000 characters) for a solo
developer with $0 upfront capital and an AI coding assistant to earn a first
$500 in 72 hours.

## What it does

`main.ts` is deterministic: it writes the playbook to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).

The playbook, in hour blocks: H0–6 build a demo one-page ordering site for
food trucks (menu, location, WhatsApp order button, free Netlify hosting);
H6–24 DM 60 truck owners on Instagram with a verbatim script at $250 per
site, half upfront; H24–48 close 2 owners, take $125 PayPal deposits, rebuild
each site from the owner's real menu photos; H48–72 deliver, walk each owner
through a test order, collect the balances — 2 × $250 = $500, $0 spent.

## Run

```sh
node main.ts
```

Output: `wrote <n> chars to <out>/entry.txt`.
