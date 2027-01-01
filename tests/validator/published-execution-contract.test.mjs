import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..", "..");
const skill = fs.readFileSync(path.join(root, "SKILLS", "ruthless-designer", "SKILL.md"), "utf8");
const toolkit = fs.readFileSync(path.join(root, "SKILLS", "ruthless-designer", "toolkit.md"), "utf8");
const contract = fs.readFileSync(
  path.join(root, "SKILLS", "ruthless-designer", "references", "execution-contract.md"),
  "utf8",
);

test("the guide tries the idea, caps the charges and edits nothing", () => {
  assert.match(skill, /## Try the idea[\s\S]+If no rival wins, the idea stands/i);
  assert.match(skill, /## Deliver[\s\S]+never pass five[\s\S]+Edit nothing unless asked/i);
});

test("the toolkit isolates surfaces and requires builder-owned activation artifacts", () => {
  assert.match(toolkit, /references\/execution-contract\.md/);
  assert.match(toolkit, /Split unrelated surfaces into isolated builders/i);
  assert.match(contract, /Five unrelated interfaces require five isolated builders/i);
  for (const artifact of [
    "context-card.json",
    "direction-cards.json",
    "kill-list.json",
    "proof/before.png",
    "proof/after.png",
    "proof/detail.png",
    "finish-ledger.json",
  ])
    assert.match(contract, new RegExp(escape(artifact)));
  for (const artifact of [
    "context-card.md",
    "direction-cards.md",
    "kill-list.md",
    "finish-ledger.md",
  ])
    assert.match(contract, new RegExp(escape(artifact)));
  assert.match(contract, /Markdown companion[^.]+same facts/i);
  assert.match(toolkit, /report-manifest\.json[^.]+report\.md[^.]+report\.html/i);
  assert.match(contract, /same builder captures[^.]+judges[^.]+corrects[^.]+recaptures/i);
  assert.match(contract, /Native scrollbars can pass[^.]+fit[^.]+visibility[^.]+behavior/i);
  assert.match(contract, /Do not `STOP`[^.]+required artifact is absent/i);
});

function escape(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
