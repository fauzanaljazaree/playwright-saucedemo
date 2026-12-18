import { test, expect } from '@playwright/test';

// JSONPlaceholder is used instead of ReqRes so the suite stays green
// without an API key; swap base URL + key via env when needed.
test('API GET user returns 200 and matching id', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users/2');
  expect(res.status()).toBe(200);
  expect((await res.json()).id).toBe(2);
});

test('API POST creates resource with 201', async ({ request }) => {
  const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'qa portfolio', body: 'playwright api test', userId: 1 },
  });
  expect(res.status()).toBe(201);
  expect((await res.json()).title).toBe('qa portfolio');
});
