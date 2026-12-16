import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';
import { API } from '../utils/constants';
import type { Book, Credentials } from '../utils/types';

export async function getBooks(request: APIRequestContext): Promise<Book[]> {
  const response = await request.get(API.books);
  await expect(response).toBeOK();
  return (await response.json()).books;
}

export function getBook(request: APIRequestContext, isbn: string): Promise<APIResponse> {
  return request.get(API.book, { params: { ISBN: isbn } });
}

export function generateToken(request: APIRequestContext, credentials: Credentials): Promise<APIResponse> {
  return request.post(API.generateToken, { data: credentials });
}
