from pathlib import Path

path = Path('lib/projects.ts')
text = path.read_text(encoding='utf-8')
text = text.replace('/photos/placeholder.jpg', 'https://picsum.photos/seed/inkproject/1200/800')
text = text.replace('/photos/placeholder-2.jpg', 'https://picsum.photos/seed/inkproject2/1200/800')
path.write_text(text, encoding='utf-8')
print('replaced', text.count('https://picsum.photos/seed/inkproject/1200/800'), 'main images and', text.count('https://picsum.photos/seed/inkproject2/1200/800'), 'secondary images')
