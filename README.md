# UI тесты Testboard

Учебный проект школы QA Авито на **JavaScript и Playwright Test** для сайта [Testboard](https://testboard.avito.com/).

Сделайте **один форк** этого репозитория в свой аккаунт. В нём вы напишете первый UI-тест, затем примените Page Object и выполните лабораторную. Готовых решений в исходной заготовке нет.

Первая практика выполнена. Для практики по архитектуре используем сценарии из презентации «Архитектура UI-тестов» и продолжаем работу в том же форке.

## Задания

| Задание | Когда выполнять | Что нужно сделать | Результат |
| --- | --- | --- | --- |
| [Практика по автоматизации UI](docs/01-first-test.md) | Выполнена | Проверить ошибки пустой формы входа | Гостевой тест перенесён в практику по архитектуре |
| Практика по архитектуре | Текущая | Перенести гостевой тест на Page Object и проверить профиль после входа через API | Три независимых теста, включая регистрацию |
| [Лабораторная работа](docs/03-laboratory.md) | **Для ознакомления — после блока практик** | Проверить создание объявлений и избранное, реализовать подготовку и очистку данных | Ещё минимум 12 UI-тестов, включая пять негативных; максимум 15 баллов |

## Подготовка

1. Установите [Node.js](https://nodejs.org/en/download) версии 22.15 или новее и [Git](https://git-scm.com/downloads). Используйте WebStorm или VS Code.
2. На странице [qa-course-avito/web-tests-student](https://github.com/qa-course-avito/web-tests-student) нажмите **Fork**, выберите свой аккаунт и затем **Create fork**.
3. В своём форке нажмите **Code** и скопируйте HTTPS-адрес. Клонируйте именно свой репозиторий:

```bash
git clone https://github.com/YOUR_GITHUB_LOGIN/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
```

В команде замените YOUR_GITHUB_LOGIN на свой GitHub-логин. Если при создании форка изменили имя репозитория, используйте его адрес и название папки. Для отправки изменений настройте [аутентификацию GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

Для гостевого теста аккаунт не нужен. Для проверки профиля скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` данными учебного аккаунта. `BASE_URL` задаёт адрес стенда.

## Запуск и отладка

```bash
# Все тесты проекта
npm test

# Запуск с видимым браузером
npm test -- --headed

# Пошаговая отладка в Playwright Inspector
npm test -- --debug

# Интерактивный режим Playwright
npm test -- --ui

# Открыть HTML-отчёт после запуска
npm run report
```

При падении Playwright сохраняет screenshot и trace в test-results. В HTML-отчёте можно открыть trace; локально его также можно посмотреть командой `npx playwright show-trace`, указав путь к trace.zip. Результаты запусков и данные сессии исключены из Git.

## Практика по архитектуре

- `pages/` хранит локаторы и действия главной страницы, формы входа, регистрации и профиля.
- `configs/environment.js` читает адрес стенда и данные учебного аккаунта.
- `helpers/auth.js` выполняет вход через API и переносит сессию в контекст браузера.
- `fixtures/auth.fixture.js` выдаёт авторизованную страницу `authedPage` тесту профиля.
- `tests/practice/login.spec.js` описывает сценарии и ожидаемые результаты.

Пустая форма проверяется на гостевой странице. Тест профиля открывает его через меню и сверяет видимый email со значением из окружения. Дополнительный тест создаёт учебный аккаунт через форму и проверяет его email в профиле. Для каждого запуска генерируется новый email.

```powershell
npm.cmd test -- tests/practice -g 'пустая форма'
npm.cmd test -- tests/practice -g 'вход через API'
npm.cmd test -- tests/practice -g 'регистрация'
npm.cmd test -- tests/practice --repeat-each=3
npm.cmd run report
```

В Git хранится `.env.example`. Локальный `.env`, пароли, токены, сессии и отчёты исключены.

## Полезные ссылки

- [Playwright на JavaScript](https://playwright.dev/docs/intro)
- [Локаторы](https://playwright.dev/docs/locators)
- [Проверки expect](https://playwright.dev/docs/test-assertions)
- [Page Object — к практике по архитектуре](https://playwright.dev/docs/pom)
- [Спецификация API Testboard — к лабораторной](https://testboard.avito.com/docs/swagger.json)
- [Как сделать форк репозитория](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)
