import path from 'node:path';
import { expect, test } from '../../src/fixtures/test-fixtures';
import { getStudent } from '../../src/helpers/dataHelper';

test.describe('Practice form', () => {
  test.beforeEach(async ({ practiceFormPage }) => {
    await practiceFormPage.open();
  });

  test('TC: Happy Flow', async ({ practiceFormPage }) => {
    const student = getStudent();
    const { day, month, year } = student.birthDate;
    const { confirmation } = practiceFormPage;

    await practiceFormPage.fillForm(student);
    await practiceFormPage.uploadPicture(student.picture);
    await practiceFormPage.submit();

    await expect(confirmation.title).toHaveText('Thanks for submitting the form');
    await expect(confirmation.valueOf('Student Name')).toHaveText(`${student.firstName} ${student.lastName}`);
    await expect(confirmation.valueOf('Student Email')).toHaveText(student.email);
    await expect(confirmation.valueOf('Gender')).toHaveText(student.gender);
    await expect(confirmation.valueOf('Mobile')).toHaveText(student.mobile);
    await expect(confirmation.valueOf('Date of Birth')).toHaveText(`${day.padStart(2, '0')} ${month},${year}`);
    await expect(confirmation.valueOf('Subjects')).toHaveText(student.subjects.join(', '));
    await expect(confirmation.valueOf('Hobbies')).toHaveText(student.hobbies.join(', '));
    await expect(confirmation.valueOf('Picture')).toHaveText(path.basename(student.picture));
    await expect(confirmation.valueOf('Address')).toHaveText(student.address);
    await expect(confirmation.valueOf('State and City')).toHaveText(`${student.state} ${student.city}`);
  });

  test('TC: Unhappy Flow', async ({ practiceFormPage }) => {
    const student = getStudent();

    await practiceFormPage.fillForm({ ...student, mobile: '' });
    await practiceFormPage.uploadPicture(student.picture);
    await practiceFormPage.submit();

    await expect(practiceFormPage.mobile).toHaveJSProperty('validity.valueMissing', true);
    await expect(practiceFormPage.mobile).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    await expect(practiceFormPage.confirmation.root).toBeHidden();
  });
});
