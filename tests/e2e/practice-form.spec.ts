import { expect, test } from '../../src/fixtures/test-fixtures';
import { getStudent } from '../../src/helpers/dataHelper';
import { createImageFile } from '../../src/helpers/fileHelper';

test.describe('Practice form', () => {
  test.beforeEach(async ({ practiceFormPage }) => {
    await practiceFormPage.open();
  });

  test('submits a complete registration', async ({ practiceFormPage }, testInfo) => {
    const student = getStudent();
    const { confirmation } = practiceFormPage;

    await practiceFormPage.fillForm(student);
    await practiceFormPage.uploadPicture(createImageFile(testInfo.outputPath('avatar.png')));
    await practiceFormPage.submit();

    await expect(confirmation.title).toHaveText('Thanks for submitting the form');
    await expect(confirmation.valueOf('Student Name')).toHaveText(`${student.firstName} ${student.lastName}`);
    await expect(confirmation.valueOf('Student Email')).toHaveText(student.email);
    await expect(confirmation.valueOf('Gender')).toHaveText(student.gender);
    await expect(confirmation.valueOf('Mobile')).toHaveText(student.mobile);
    await expect(confirmation.valueOf('Date of Birth')).toHaveText('15 May,1995');
    await expect(confirmation.valueOf('Subjects')).toHaveText(student.subjects.join(', '));
    await expect(confirmation.valueOf('Hobbies')).toHaveText(student.hobbies.join(', '));
    await expect(confirmation.valueOf('Picture')).toHaveText('avatar.png');
    await expect(confirmation.valueOf('State and City')).toHaveText(`${student.state} ${student.city}`);
  });

  test('does not submit an empty form', async ({ practiceFormPage }) => {
    await practiceFormPage.submit();

    await expect(practiceFormPage.firstName).toHaveJSProperty('validity.valid', false);
    await expect(practiceFormPage.confirmation.root).toBeHidden();
  });
});
