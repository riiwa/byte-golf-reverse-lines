import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inputDir)[0];
const outputName = inputName.slice(0, -3) + ".out";
const text = readFileSync(inputDir + "/" + inputName, "utf8");
const lines = text === "" ? [] : text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const reversed = lines.map((line) => [...line].reverse().join("") + "\n").join("");
writeFileSync(outputDir + "/" + outputName, reversed);
