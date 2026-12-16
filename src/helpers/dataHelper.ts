import testData from '../data/json/testData.json';
import { Gender, Hobby } from '../utils/enums';
import type { Student } from '../utils/types';

export function getStudent(): Student {
  // A deep copy, so a test that edits nested values does not affect later tests.
  const student = structuredClone(testData.student);
  return {
    ...student,
    gender: oneOf(Gender, student.gender),
    hobbies: student.hobbies.map((hobby) => oneOf(Hobby, hobby)),
  };
}

// JSON values are plain strings to TypeScript, so check them here to fail with a clear message.
function oneOf<T extends string>(allowed: Record<string, T>, value: string): T {
  const values = Object.values(allowed);
  if (!values.includes(value as T)) {
    throw new Error(`Invalid value "${value}" in testData.json, expected one of: ${values.join(', ')}`);
  }
  return value as T;
}
