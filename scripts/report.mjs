// Builds the Allure report so that one test run adds one history entry, however often it is rebuilt.
import { execSync } from 'node:child_process';
import console from 'node:console';
import fs from 'node:fs';
import process from 'node:process';

const history = 'reports/allure-history.jsonl';
// History as it was before this run was first reported. global-setup deletes it when a new run starts.
const snapshot = 'reports/allure-history.before.jsonl';

const results = 'reports/allure-results';
if (!fs.existsSync(results) || !fs.readdirSync(results).some((file) => file.endsWith('-result.json'))) {
  console.error('No test results to report. Run the tests first, for example: npm run test:e2e');
  process.exit(1);
}

if (fs.existsSync(snapshot)) {
  fs.copyFileSync(snapshot, history);
} else {
  fs.mkdirSync('reports', { recursive: true });
  fs.writeFileSync(snapshot, fs.existsSync(history) ? fs.readFileSync(history) : '');
}

execSync('npx allure generate reports/allure-results --clean', { stdio: 'inherit' });
