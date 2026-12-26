import fs from "node:fs";
import path from "node:path";

function swapPairs(line: string): string {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const first = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = first;
  }
  return chars.join("");
}

function transformText(text: string): string {
  if (text === "") {
    return "";
  }
  const lines = text.slice(0, -1).split("\n");
  return lines.map(swapPairs).join("\n") + "\n";
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error("No .in file found in " + inputDir);
}

const text = fs.readFileSync(path.join(inputDir, inputName), "utf8");
const result = transformText(text);

const outputName = inputName.slice(0, -".in".length) + ".out";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, outputName), result);
