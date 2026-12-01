import { baseURL } from '../configs/environment.js';

export async function login(request, credentials) {
  const response = await request.post('/api/v1/auth/login', { data: credentials });

  if (!response.ok()) {
    throw new Error(`Ошибка входа через API (HTTP ${response.status()}).`);
  }

  const auth = await response.json();
  if (!auth.token || !auth.user) {
    throw new Error('Ответ API входа не содержит token или user.');
  }

  return auth;
}

export async function applyAuthToLocalStorage(page, { token, user }) {
  // Testboard читает токен для API и восстановленное состояние для интерфейса.
  await page.context().setStorageState({
    cookies: [],
    origins: [{
      origin: new URL(baseURL).origin,
      localStorage: [
        { name: 'auth_token', value: token },
        { name: 'auth_user', value: JSON.stringify(user) },
        { name: 'auth-storage', value: JSON.stringify({ state: { token, user }, version: 0 }) },
      ],
    }],
  });
}
