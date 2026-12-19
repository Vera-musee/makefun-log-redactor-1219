import fs from 'node:fs';

let id = null;
let buffer;
try {
  const name = fs.readdirSync('/input').find((f) => f.endsWith('.in'));
  if (name) {
    id = name.slice(0, -3);
    buffer = fs.readFileSync('/input/' + name);
  }
} catch {}
if (buffer === undefined) buffer = fs.readFileSync(0);

// latin1 maps bytes 0-255 one-to-one, so untouched bytes survive exactly.
const cleaned = buffer
  .toString('latin1')
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

const out = Buffer.from(cleaned, 'latin1');
if (id === null) {
  process.stdout.write(out);
} else {
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync('/output/' + id + '.out', out);
}
