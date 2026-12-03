/**
 * Fridge Raid Breakfast — entry writer.
 *
 * Builds the recipe text from the structured RECIPE spec below and writes
 * it to <output>/entry.txt, after validating it against the kit gate
 * (UTF-8 text, 1 to 1000 characters, not only white space).
 */

import * as fs from "node:fs";
import * as path from "node:path";

interface RecipeSpec {
  title: string;
  minutes: number;
  proteinGrams: number;
  servings: number;
  ingredients: string[];
  steps: string[];
  proteinNote: string;
}

const RECIPE: RecipeSpec = {
  title: "The Fridge-Raid Power Plate",
  minutes: 10,
  proteinGrams: 32,
  servings: 1,
  ingredients: [
    "2 eggs",
    "1 slice of bread",
    "40g frozen spinach (a small handful)",
    "30g grated cheddar",
    "1 tsp butter or oil",
    "Salt, pepper, pinch of chilli flakes",
    "100g Greek yogurt + 2 tbsp oats",
  ],
  steps: [
    "Put the bread in the toaster. Heat the butter in a small pan over medium heat.",
    "Tip in the frozen spinach and cook 2 minutes, stirring, until wilted and the water has gone.",
    "Crack in the eggs, add salt and pepper, and scramble gently for 2 minutes until just set.",
    "Take off the heat, stir in the cheddar and chilli flakes, and pile onto the toast.",
    "Spoon the yogurt into a bowl, top with oats, and eat it alongside. Done in 10 minutes.",
  ],
  proteinNote:
    "eggs 12g + yogurt 10g + cheddar 7g + bread 3g = 32g; oats add a little more. Costs about $1.20.",
};

/** Render the structured recipe into the exact entry text. */
function formatEntry(recipe: RecipeSpec): string {
  const lines: string[] = [];
  lines.push(
    `${recipe.title.toUpperCase()} — ${recipe.minutes} minutes, 1 pan, ~${recipe.proteinGrams}g protein`,
  );
  lines.push("");
  lines.push(`You need (${recipe.servings} serving):`);
  for (const item of recipe.ingredients) {
    lines.push(`- ${item}`);
  }
  lines.push("");
  for (let i = 0; i < recipe.steps.length; i += 1) {
    lines.push(`${i + 1}. ${recipe.steps[i]}`);
  }
  lines.push("");
  lines.push(`~${recipe.proteinGrams}g protein per serving (${recipe.proteinNote})`);
  return lines.join("\n") + "\n";
}

/** Where the entry goes: the grader's output dir, or a local override. */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

/** Check the text against the kit gate; returns a list of problems. */
function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) {
    problems.push("entry is only white space");
  }
  if (text.length < 1 || text.length > 1000) {
    problems.push(`entry is ${text.length} chars, must be 1 to 1000`);
  }
  if (!/\n1\. /.test(text)) {
    problems.push("entry has no numbered steps");
  }
  if (!/protein/i.test(text)) {
    problems.push("entry has no protein figure");
  }
  if (!/eggs/i.test(text)) {
    problems.push("entry does not use eggs");
  }
  const stepCount = (text.match(/^\d+\. /gm) ?? []).length;
  if (stepCount < 3) {
    problems.push(`entry has only ${stepCount} numbered steps`);
  }
  return problems;
}

/** Write the validated entry text to <dir>/entry.txt. */
function writeEntry(dir: string, text: string): string {
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  const entry = formatEntry(RECIPE);
  const problems = validateEntry(entry);
  if (problems.length > 0) {
    throw new Error(`entry failed validation: ${problems.join("; ")}`);
  }
  const outDir = resolveOutputDir();
  const target = writeEntry(outDir, entry);
  console.log(`wrote ${entry.length} chars to ${target}`);
}

main();
