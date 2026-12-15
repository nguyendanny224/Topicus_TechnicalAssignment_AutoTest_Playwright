import fs from 'node:fs';

// Allure appends to its results folder, so drop the previous run first.
export default function globalSetup(): void {
  fs.rmSync('reports/allure-results', { recursive: true, force: true });
}
