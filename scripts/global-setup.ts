import fs from 'node:fs';

export default function globalSetup(): void {
  // Allure appends to its results folder, so drop the previous run first.
  fs.rmSync('reports/allure-results', { recursive: true, force: true });
  // Lets scripts/report.mjs record this new run in the history.
  fs.rmSync('reports/allure-history.before.jsonl', { force: true });
}
