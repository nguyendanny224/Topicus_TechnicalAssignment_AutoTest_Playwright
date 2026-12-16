import { expect, test } from '@playwright/test';
import users from '../../src/data/json/users.json';
import { generateToken, getBook, getBooks } from '../../src/helpers/apiHelper';

test('lists books', async ({ request }) => {
  const books = await getBooks(request);

  expect(books.length).toBeGreaterThan(0);
  expect(books[0]).toMatchObject({ isbn: expect.any(String), title: expect.any(String) });
});

test('returns a single book by ISBN', async ({ request }) => {
  const [book] = await getBooks(request);
  const response = await getBook(request, book.isbn);

  await expect(response).toBeOK();
  expect(await response.json()).toMatchObject({ isbn: book.isbn, title: book.title });
});

test('does not issue a token for an unknown user', async ({ request }) => {
  const response = await generateToken(request, users.invalidUser);
  expect(await response.json()).toMatchObject({ token: null, status: 'Failed' });
});
