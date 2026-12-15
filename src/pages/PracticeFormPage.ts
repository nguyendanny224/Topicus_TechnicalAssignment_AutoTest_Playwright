import type { Locator, Page } from '@playwright/test';
import { Modal } from '../components/Modal';
import { ROUTES } from '../utils/constants';
import type { Student } from '../utils/types';
import { BasePage } from './BasePage';

export class PracticeFormPage extends BasePage {
  protected readonly path = ROUTES.practiceForm;
  readonly form: Locator;
  readonly firstName: Locator;
  readonly submitButton: Locator;
  readonly confirmation: Modal;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('#userForm');
    this.firstName = page.locator('#firstName');
    this.submitButton = page.locator('#submit');
    this.confirmation = new Modal(page);
  }

  async fillForm(student: Student): Promise<void> {
    await this.firstName.fill(student.firstName);
    await this.page.locator('#lastName').fill(student.lastName);
    await this.page.locator('#userEmail').fill(student.email);
    await this.page.locator('#genterWrapper').getByText(student.gender, { exact: true }).click();
    await this.page.locator('#userNumber').fill(student.mobile);
    await this.selectBirthDate(student.birthDate);
    for (const subject of student.subjects) {
      await this.page.locator('#subjectsInput').fill(subject);
      await this.page.locator('.subjects-auto-complete__option').getByText(subject, { exact: true }).click();
    }
    for (const hobby of student.hobbies) {
      await this.page.locator('#hobbiesWrapper').getByText(hobby, { exact: true }).click();
    }
    await this.page.locator('#currentAddress').fill(student.address);
    await this.selectOption('#state', student.state);
    await this.selectOption('#city', student.city);
  }

  async uploadPicture(filePath: string): Promise<void> {
    await this.page.locator('#uploadPicture').setInputFiles(filePath);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  private async selectBirthDate({ day, month, year }: Student['birthDate']): Promise<void> {
    await this.page.locator('#dateOfBirthInput').click();
    await this.page.locator('.react-datepicker__year-select').selectOption(year);
    await this.page.locator('.react-datepicker__month-select').selectOption({ label: month });
    await this.page
      .locator(`.react-datepicker__day--0${day.padStart(2, '0')}:not(.react-datepicker__day--outside-month)`)
      .click();
  }

  private async selectOption(dropdown: string, option: string): Promise<void> {
    await this.page.locator(dropdown).click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }
}
