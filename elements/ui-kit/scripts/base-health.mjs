/**
 * Base surface health checklist — compares Base docs leaves to co-located *.test.* files.
 * Run: node elements/ui-kit/scripts/base-health.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ui = path.join(root, "src/components/ui");

/** Everyday Base leaves from apps/apolyx docsConfig (Base group + Forms/Nav/Data siblings). */
const BASE_LEAVES = [
  "accordion",
  "alert",
  "avatar",
  "badge",
  "button",
  "button-group",
  "split-button",
  "card",
  "dialog",
  "dropdown-menu",
  "empty-state",
  "kbd",
  "popover",
  "progress",
  "scroll-area",
  "separator",
  "skeleton",
  "spinner",
  "tabs",
  "text",
  "timeline",
  "toast",
  "tooltip",
  "field",
  "input",
  "input-group",
  "password-input",
  "number-input",
  "input-otp",
  "input-mask",
  "dropzone",
  "select",
  "combobox",
  "textarea",
  "checkbox",
  "radio-group",
  "switch",
  "label",
  "breadcrumb",
  "navigation-menu",
  "nav-list",
  "pagination",
  "sheet",
  "grid",
  "list",
  "table",
  "data-grid",
];

const files = fs.readdirSync(ui);
const tests = new Set(
  files
    .filter((f) => /\.test\.(tsx?|ts)$/.test(f))
    .map((f) => f.replace(/\.test\.(tsx?|ts)$/, "")),
);

const covered = [];
const missing = [];
for (const leaf of BASE_LEAVES) {
  const hit =
    tests.has(leaf) ||
    [...tests].some((t) => t === leaf || t.startsWith(`${leaf}-`) || leaf.startsWith(`${t}-`));
  // Special cases: data.test covers table/list/grid; switch-field covers SwitchField
  const alias =
    (leaf === "table" || leaf === "list" || leaf === "grid") && tests.has("data")
      ? true
      : leaf === "textarea" && tests.has("input")
        ? true
        : leaf === "nav-list"
          ? false
          : false;
  if (hit || alias) covered.push(leaf);
  else missing.push(leaf);
}

console.log(`Base health: ${covered.length}/${BASE_LEAVES.length} have unit tests`);
if (missing.length) {
  console.log("Missing:");
  for (const m of missing) console.log(`  - ${m}`);
  process.exitCode = 0; // advisory — do not fail CI yet
} else {
  console.log("All listed Base surfaces have a co-located or aliased test.");
}
