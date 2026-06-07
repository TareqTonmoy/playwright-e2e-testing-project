import { test, expect } from '@playwright/test';

test.only('Get API - Get User', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');

  console.log('Status Code:', response.status());
  expect(response.status()).toBe(200);

  const jsonData = await response.json();

  console.log('Response Body:', jsonData);
});