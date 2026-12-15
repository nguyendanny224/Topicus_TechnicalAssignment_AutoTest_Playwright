import fs from 'node:fs';

const ONE_PIXEL_PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

export function createImageFile(filePath: string): string {
  fs.writeFileSync(filePath, Buffer.from(ONE_PIXEL_PNG, 'base64'));
  return filePath;
}
