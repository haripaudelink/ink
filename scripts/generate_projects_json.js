const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'lib', 'projects.ts');
const text = fs.readFileSync(sourcePath, 'utf8');
const start = text.indexOf('export const majorProjects');
if (start < 0) throw new Error('majorProjects not found');
const arrayStart = text.indexOf('[', start);
let level = 0;
let inString = false;
let escape = false;
let quote = '';
let end = -1;
for (let i = arrayStart; i < text.length; i++) {
  const ch = text[i];
  if (escape) {
    escape = false;
    continue;
  }
  if (ch === '\\') {
    escape = true;
    continue;
  }
  if (inString) {
    if (ch === quote) {
      inString = false;
    }
    continue;
  }
  if (ch === '"' || ch === "'") {
    inString = true;
    quote = ch;
    continue;
  }
  if (ch === '[') {
    level += 1;
  } else if (ch === ']') {
    level -= 1;
    if (level === 0) {
      end = i + 1;
      break;
    }
  }
}
if (end === -1) throw new Error('End of array not found');
let arrayText = text.slice(arrayStart, end);

// quote unquoted keys
arrayText = arrayText.replace(/([\s,{\[])([A-Za-z_][A-Za-z0-9_]*)\s*:/g, '$1"$2":');
// remove trailing commas before } or ]
arrayText = arrayText.replace(/,\s*(?=[}\]])/g, '');

const data = JSON.parse(arrayText);
const outputPath = path.join(root, 'content', 'projects.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf8');
console.log('Wrote', outputPath);
