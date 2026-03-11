import fs from 'fs';
const path = './src/data/games.ts';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/"publisher":\s*"2gme"/g, '"publisher": "Brixa Studios"');
fs.writeFileSync(path, content);
console.log('Updated publisher in games.ts');
