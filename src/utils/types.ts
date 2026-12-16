import type { Gender, Hobby } from './enums';

export interface Credentials {
  userName: string;
  password: string;
}

export interface Student {
  firstName: string;
  lastName: string;
  email: string;
  gender: Gender;
  mobile: string;
  birthDate: { day: string; month: string; year: string };
  subjects: string[];
  hobbies: Hobby[];
  address: string;
  state: string;
  city: string;
  picture: string;
}

export interface Book {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  pages: number;
}
