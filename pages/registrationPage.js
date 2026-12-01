import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    const form = page.locator('[data-marker="register-form"]');
    this.firstNameInput = form.locator('[data-marker="first-name-input"]');
    this.lastNameInput = form.locator('[data-marker="last-name-input"]');
    this.emailInput = form.locator('[data-marker="email-input"]');
    this.passwordInput = form.locator('[data-marker="password-input"]');
    this.confirmPasswordInput = form.locator('[data-marker="confirm-password-input"]');
    this.birthDateInput = form.locator('[data-marker="birthdate-input"]');
    this.submitButton = form.locator('[data-marker="submit-button"]');
  }

  async register({ firstName, lastName, email, password, birthDate }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.birthDateInput.fill(birthDate);
    await this.submitButton.click();
    await this.page.waitForURL('/');
  }
}
