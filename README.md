# One Instant Noodle Pack, One Genius Upgrade

make.fun bounty entry: a single plain-text sentence describing the single best
real-world upgrade that turns a packet of instant noodles into a
restaurant-grade bowl (maximum 180 characters).

`main.ts` writes the entry to `process.env.MAKEFUN_OUTPUT_DIR || "/output"`
as `entry.txt`.

Entry (159 characters):

> Drop a jammy six-minute egg into your midnight Indomie, its golden yolk melting into the broth until the 59-cent pack tastes like a Jakarta ramen bar at 2 a.m.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/noodle-test-out node main.ts
```
