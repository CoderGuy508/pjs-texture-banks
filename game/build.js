const fs = require('fs');
const path = require('path');
const root = __dirname;
const files = fs.readdirSync(path.join(root, 'src')).filter((name) => name.endsWith('.js')).sort();
const source = files.map((name) => fs.readFileSync(path.join(root, 'src', name), 'utf8')).join('');
const bundle = 'window.minecraftKhanStart = function(processing) {\n    with (processing) {\n' + source + '\n    }\n};\n';
fs.writeFileSync(path.join(root, 'game.js'), bundle);
