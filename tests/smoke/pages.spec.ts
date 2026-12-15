import testData from '../../src/data/testData.json';
import { expect, test } from '../../src/fixtures/test-fixtures';

test('practice form loads with header and footer', async ({ practiceFormPage }) => {
  await practiceFormPage.open();

  await expect(practiceFormPage.form).toBeVisible();
  await expect(practiceFormPage.header.logo).toBeVisible();
  await expect(practiceFormPage.footer.copyright).toContainText('TOOLSQA.COM');
});

test('book store search filters the list', async ({ booksPage }) => {
  await booksPage.open();
  await booksPage.search(testData.bookSearch.expectedTitle);

  await expect(booksPage.bookLinks).toHaveText([testData.bookSearch.expectedTitle]);
});
