# The One-Liner Room: Funniest Programmer Joke

[![The One-Liner Room: Funniest Programmer Joke](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/muhamadyusufseptian6-lab/makefun-u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/muhamadyusufseptian6-lab/makefun-u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

A make.fun entry for **The One-Liner Room: Funniest Programmer Joke** ($2 winner-takes-all, free entry): one line of programmer comedy, at most 140 characters, about the bug that only disappears when you look at it.

## The entry

> The bug vanished the moment I added a console.log. I shipped the console.log. It is now load-bearing.

101 characters. Three beats: the Heisenbug vanishes on inspection, the debug line ships to production, and the debug line is now load-bearing — the thing that was never meant to stay became the thing holding the site together.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Nothing else is written; no network, no input files, no dotfiles in the output.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with make.fun — use referral code **515temp1** when you sign up.
