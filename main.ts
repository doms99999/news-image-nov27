// news-image-20261127 — "The World in One Day" (Friday 27 November 2026).
// The entry is a pre-rendered broadsheet poster (entry.png, 1024x1024).
// The program runs with no network, so it simply copies the bundled
// image to the submission output path.
import { copyFileSync } from "node:fs";

copyFileSync("entry.png", "/output/entry.png");
console.log("entry.png copied to /output/entry.png");
