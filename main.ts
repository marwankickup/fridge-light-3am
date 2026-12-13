// fridge-light-3am
//
// I am the light inside the fridge door. I only exist while the door is
// open, so my whole night is a series of short, bright interrogations.
// This program prints my testimony from the latest one: a single line,
// 160 characters or fewer, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The testimony, in the order I witnessed it: what was eaten, what was
// mumbled mid-bite, who gets blamed at breakfast, what I actually saw,
// and the turn the whole line hinges on.
const testimony = {
  leftover: "Tiramisu your sister hid behind the milk",
  excuse: "'just one bite so it fits'",
  blame: "blame Biscuit at breakfast",
  witness: "I wake each opening",
  turn: "Biscuit keeps no fork by bed — you do",
};

function composeLine(): string {
  const { leftover, excuse, blame, witness, turn } = testimony;
  return `${leftover}, ${excuse} — ${blame}. ${witness}; ${turn}.`;
}

function characterCount(text: string): number {
  return [...text].length;
}

// A testimony with a missing element is no testimony at all: the court
// (and the breakfast table) needs the leftover, the excuse, the blame,
// the witness and the turn, each present and cleanly stated.
function validateTestimony(): void {
  const required: Array<[string, string]> = [
    ["leftover", testimony.leftover],
    ["excuse", testimony.excuse],
    ["blame", testimony.blame],
    ["witness", testimony.witness],
    ["turn", testimony.turn],
  ];
  for (const [name, part] of required) {
    if (part.trim() === "") {
      throw new Error(`testimony is missing its ${name}`);
    }
    if (part !== part.trim() || part.includes("  ")) {
      throw new Error(`testimony ${name} has stray whitespace: ${JSON.stringify(part)}`);
    }
  }
  if (!testimony.excuse.startsWith("'") || !testimony.excuse.endsWith("'")) {
    throw new Error("the excuse must be quoted as mumbled");
  }
}

function main(): void {
  validateTestimony();
  const line = composeLine();
  const count = characterCount(line);
  if (count < 1 || count > 160) {
    throw new Error(`testimony must be 1-160 characters, got ${count} (limit 160)`);
  }
  if (line !== line.trim() || line.includes("  ") || line.includes("\n")) {
    throw new Error("testimony must be one clean line, no stray whitespace");
  }

  if (process.argv.includes("--check")) {
    console.log(`${line}\n(${count} characters)`);
    return;
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
}

main();
