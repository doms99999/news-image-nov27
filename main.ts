// news-image-20261127 — "The World in One Day" (Friday 27 November 2026).
// Refreshed Sat 29 Nov 05:00 WIB from ../news27/items27.json: final
// Black Friday tally ($13.1bn), EU summit collapse, Gaza Friday
// strikes, named Kuwait victims.
// The entry is a pre-rendered broadsheet poster (entry.png, 1024x1024).
// The program runs with no network, so it simply copies the bundled
// image to the submission output path.
import { copyFileSync } from "node:fs";

copyFileSync("entry.png", "/output/entry.png");
console.log("entry.png copied to /output/entry.png");
