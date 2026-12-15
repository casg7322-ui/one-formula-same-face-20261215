import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = `OTTO LIND LOCK: paste verbatim; edit [slots] only,1/render.
FACE Otto,71,ferry captain: long-oval 1.38:1; deep narrow pale-grey eyes .42 widths apart; straight white brows; hooked nose,tip L of midline; thin mouth,3mm tooth gap; pored skin,deep folds; silver widow's-peak hairline,chin-strap beard,notched L earlobe.
STYLE/LIGHT: 2-ink risograph indigo#24356E/coral#FF6B4A/paper#F3E9D2; grain,no gradients; hard 4300K key L45°/30°up,4:1 key:fill,coral rim R,indigo shadows.
TEMPLATE [FACE][STYLE/LIGHT][POSE=¾-turn,gaze lens][WARDROBE=navy oilskin][CAMERA=85mm chest-up f/8][SCENE=harbour] seed90210,char-ref.85,style-ref.65,CFG6.5. NEG:younger,smooth skin,photoreal,soft light,extra fingers,new colours. New face: swap FACE.
SCENES: 1 dawn ferry,grip rail; 2 fish market,hold crate; 3 lighthouse stairs,lantern up—same key/rim/inks.
REJECT if: cosine<.80 vs ref; eye-gap∉.40–.44/reshaped; tooth-gap/beard/ear-notch gone; hands≠5 fingers; key∉40–50°L/4150–4450K; palette ΔE00>6; smooth/photoreal.
`;

if (formula.length < 1 || formula.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${formula.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`wrote ${formula.length} chars`);
