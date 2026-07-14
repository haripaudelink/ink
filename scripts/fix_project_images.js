const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '..', 'lib', 'projects.ts');
const text = fs.readFileSync(filePath, 'utf8');
const beforeMain = (text.match(/\/photos\/placeholder\.jpg/g) || []).length;
const beforeSecondary = (text.match(/\/photos\/placeholder-2\.jpg/g) || []).length;
const updated = text
  .replaceAll('/photos/placeholder.jpg', 'https://picsum.photos/seed/inkconsult-project/1200/800')
  .replaceAll('/photos/placeholder-2.jpg', 'https://picsum.photos/seed/inkconsult-project-alt/1200/800');
fs.writeFileSync(filePath, updated, 'utf8');
const afterMain = (updated.match(/https:\/\/picsum.photos\/seed\/inkconsult-project\/1200\/800/g) || []).length;
const afterSecondary = (updated.match(/https:\/\/picsum.photos\/seed\/inkconsult-project-alt\/1200\/800/g) || []).length;
console.log(`replaced ${beforeMain} main and ${beforeSecondary} secondary placeholders`);
console.log(`now ${afterMain} main and ${afterSecondary} secondary picsum URLs`);
