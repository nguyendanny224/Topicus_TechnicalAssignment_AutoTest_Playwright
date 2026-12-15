import testData from '../data/testData.json';
import type { Student } from '../utils/types';

export function getStudent(): Student {
  return testData.student as Student;
}
