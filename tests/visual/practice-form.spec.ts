import { expect, test } from '../../src/fixtures/test-fixtures';

test('practice form matches the baseline', async ({ practiceFormPage }) => {
  await practiceFormPage.open();
  // open() returns at DOMContentLoaded; the screenshot also needs the stylesheets.
  await practiceFormPage.page.waitForLoadState('load');

  await expect(practiceFormPage.form).toHaveScreenshot('practice-form.png', { maxDiffPixelRatio: 0.01 });
});
