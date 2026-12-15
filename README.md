# Otto Lind, 71: risograph face/light lock, cosine≥.80, ΔE≤6, 3 scenes

[![make.fun](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/casg7322-ui/one-formula-same-face-20261215/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/casg7322-ui/one-formula-same-face-20261215/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

A program that writes one reusable AI image formula (997 characters): a verbatim FACE lock for Otto Lind, 71 (face ratio, eye spacing, brows, nose, tooth gap, skin, hairline, beard, ear notch), a STYLE/LIGHT lock (2-ink risograph hex palette, grain, 4300K key at 45°, 4:1 ratio, coral rim), a slot template with defaults for pose/wardrobe/camera/scene plus seed, reference weights, CFG and a negative prompt, the same character in three scenes, and a numeric reject checklist (face cosine, eye-gap range, key angle/temperature, palette ΔE00).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node with TypeScript type-stripping (Node 22.18+/24). The program writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`) and fails if the text is outside 1–1000 characters.

Built for make.fun: https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631
Referral: https://make.fun/r/e0ar5hn0

## License

MIT — see [LICENSE](LICENSE).

Entry verified locally from a foreign working directory; output is deterministic across runs and written only inside the harness output folder.
