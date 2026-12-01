import { randomUUID } from 'node:crypto';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // arrange
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();

  // act
  await mainPage.openLogin();
  await loginPopup.submit();

  // assert
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API показывает email в профиле', async ({ authedPage }) => {
  // arrange
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);
  await mainPage.open();

  // act
  await mainPage.openProfile();

  // assert
  await expect(profilePage.email).toHaveText(email);
});

test('регистрация создаёт профиль с указанным email', async ({ page }) => {
  // arrange
  const user = {
    firstName: 'Иван',
    lastName: 'Тестов',
    email: `testboard-qa-${randomUUID()}@example.com`,
    password: `Qa1!${randomUUID()}`,
    birthDate: '2000-01-15',
  };
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registrationPage = new RegistrationPage(page);
  const profilePage = new ProfilePage(page);
  await mainPage.open();

  // act
  await mainPage.openLogin();
  await loginPopup.openRegistration();
  await registrationPage.register(user);
  await mainPage.openProfile();

  // assert
  await expect(profilePage.email).toHaveText(user.email);
});
