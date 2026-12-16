export const ROUTES = {
  login: '/login',
  books: '/books',
  practiceForm: '/automation-practice-form',
} as const;

export const API = {
  books: '/BookStore/v1/Books',
  book: '/BookStore/v1/Book',
  generateToken: '/Account/v1/GenerateToken',
} as const;

export const BLOCKED_HOSTS =
  /googlesyndication|doubleclick|googletagmanager|google-analytics|adservice|adplus|serving-sys/;
