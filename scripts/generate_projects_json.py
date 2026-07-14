import json
from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
source = root / 'lib' / 'projects.ts'
text = source.read_text(encoding='utf8')
start = text.index('export const majorProjects')
start = text.index('[', start)

level = 0
in_str = False
escape = False
quote = ''
end = None
for i, ch in enumerate(text[start:], start):
    if escape:
        escape = False
        continue
    if ch == '\\':
        escape = True
        continue
    if in_str:
        if ch == quote:
            in_str = False
        continue
    if ch == '"' or ch == "'":
        in_str = True
        quote = ch
        continue
    if ch == '[':
        level += 1
    elif ch == ']':
        level -= 1
        if level == 0:
            end = i + 1
            break

if end is None:
    raise SystemExit('Could not find end of majorProjects array')
array_text = text[start:end]

# Quote object keys by converting unquoted keys to quoted keys.
# This is not perfect, but should work for this file structure.

key_pattern = re.compile(r'(?P<prefix>[\s,{\[\n])(?P<key>[A-Za-z_][A-Za-z0-9_]*)\s*:')
quoted = key_pattern.sub(lambda m: f"{m.group('prefix')}\"{m.group('key')}\":", array_text)

# Remove trailing commas before closing braces or brackets.
quoted = re.sub(r',\s*(?=[}\]])', '', quoted)

# Replace TypeScript-style string literals? The file is already JS-like.

data = json.loads(quoted)
output_file = root / 'content' / 'projects.json'
output_file.parent.mkdir(parents=True, exist_ok=True)
output_file.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding='utf8')
print(f'Wrote {output_file}')
