import { defaultChartsConfig, defineConfig } from 'allure';

// Only charts this project can fill: the rest need coverage data, environments,
// feature/epic/story labels or test layers that these tests do not provide.
const charts = defaultChartsConfig.filter(
  (chart) =>
    [
      'currentStatus',
      'statusDynamics',
      'testResultSeverities',
      'statusTransitions',
      'testBaseGrowthDynamics',
      'durations',
      'durationDynamics',
    ].includes(chart.type) && chart.groupBy !== 'layer',
);

export default defineConfig({
  name: 'Topicus Playwright Test Report',
  output: 'reports/allure-report',
  historyPath: 'reports/allure-history.jsonl',
  // Keep the 5 most recent runs for the trend charts; older entries are dropped.
  historyLimit: 5,
  plugins: {
    awesome: {
      options: {
        reportName: 'Topicus Playwright Test Report',
        charts,
      },
    },
  },
});
