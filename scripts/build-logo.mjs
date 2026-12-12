import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "node:fs";

const svg = readFileSync(new URL("../src/app/icon.svg", import.meta.url));
const png = new Resvg(svg, { fitTo: { mode: "width", value: 180 } }).render().asPng();
writeFileSync(new URL("../src/app/apple-icon.png", import.meta.url), png);
console.log("Wrote src/app/apple-icon.png");
