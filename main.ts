// Entry program for the make.fun desk bounty "jq in JavaScript"
// (campaign spec-jq). Reads DESK.json at the repository root and reports
// the campaign this entry joins. Leaf work is submitted as pull requests
// to makedotfun/spec-jq; see README.md. Standard library only.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const deskPath = join(root, "DESK.json");

if (!existsSync(deskPath)) {
  console.error(`error: DESK.json not found at ${deskPath}`);
  process.exit(1);
}

const desk = JSON.parse(readFileSync(deskPath, "utf8")) as {
  schema?: string;
  campaign?: string;
};

if (desk.schema !== "makefun/desk-entry/v1" || !desk.campaign) {
  console.error(
    `error: ${deskPath} is not a valid desk entry (expected schema makefun/desk-entry/v1 with a campaign)`,
  );
  process.exit(1);
}

console.log(`Desk entry for campaign ${desk.campaign} (schema ${desk.schema}).`);
console.log("Leaf work is submitted as pull requests to makedotfun/spec-jq; see README.md.");
