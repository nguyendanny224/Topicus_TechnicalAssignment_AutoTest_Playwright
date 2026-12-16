import { expect, type Locator, type Page } from '@playwright/test';
import { Modal } from '../components/Modal';
import { ROUTES } from '../utils/constants';
import type { Student } from '../utils/types';
import { BasePage } from './BasePage';

export class PracticeFormPage extends BasePage {
  protected readonly path = ROUTES.practiceForm;
  readonly form: Locator;
  readonly mobile: Locator;
  readonly confirmation: Modal;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('#userForm');
    this.mobile = page.locator('#userNumber');
    this.confirmation = new Modal(page);
  }

  async fillForm(student: Student): Promise<void> {
    await this.page.locator('#firstName').fill(student.firstName);
    await this.page.locator('#lastName').fill(student.lastName);
    await this.page.locator('#userEmail').fill(student.email);
    await this.page.getByRole('radio', { name: student.gender, exact: true }).check();
    await this.mobile.fill(student.mobile);
    await this.enterBirthDate(student.birthDate);
    for (const subject of student.subjects) {
      await this.page.locator('#subjectsInput').fill(subject);
      await this.page.getByRole('option', { name: subject, exact: true }).click();
    }
    for (const hobby of student.hobbies) {
      await this.page.getByRole('checkbox', { name: hobby }).check();
    }
    await this.page.locator('#currentAddress').fill(student.address);
    await this.selectOption('#state', student.state);
    await this.selectOption('#city', student.city);
  }

  async uploadPicture(filePath: string): Promise<void> {
    await this.page.locator('#uploadPicture').setInputFiles(filePath);
  }

  async submit(): Promise<void> {
    await this.page.locator('#submit').click();
  }

  // Typed into the input: picking a day in the calendar popup was flaky on Firefox.
  private async enterBirthDate({ day, month, year }: Student['birthDate']): Promise<void> {
    const input = this.page.locator('#dateOfBirthInput');
    const value = `${day.padStart(2, '0')} ${month.slice(0, 3)} ${year}`;
    await input.fill(value);
    await input.press('Escape');
    await expect(input).toHaveValue(value);
  }

  private async selectOption(dropdown: string, option: string): Promise<void> {
    await this.page.locator(dropdown).click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }
}
