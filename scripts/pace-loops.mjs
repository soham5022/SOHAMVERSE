// Adjust WebP frame dwell times in the deploy output only. Preserve image data,
// transparency, and relative timing. Each build starts from the originals.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const source = 'public/encore/loops';
for (const file of await readdir(source)) {
  if (!file.endsWith('.webp')) continue;
  const data = await readFile(join(source, file));
  if (data.toString('ascii', 8, 12) !== 'WEBP') continue;
  let changed = false;
  for (let offset = 12; offset + 8 <= data.length;) {
    const length = data.readUInt32LE(offset + 4);
    if (offset + 8 + length > data.length) throw new Error('Truncated WebP: ' + file);
    if (data.toString('ascii', offset, offset + 4) === 'ANMF' && length >= 16) {
      const at = offset + 8 + 12;
      const ms = data.readUIntLE(at, 3);
      data.writeUIntLE(Math.min(0xffffff, Math.max(40, Math.round(ms * 1.4))), at, 3);
      changed = true;
    }
    offset += 8 + length + (length & 1);
  }
  if (changed) await writeFile(join('dist/encore/loops', file), data);
}
