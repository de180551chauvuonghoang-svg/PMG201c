const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
let d = fs.readFileSync(dataJsPath, 'utf8');
if (d.includes('"FA26_FA26_PE1"')) {
  console.log('FA26_FA26_PE1 already exists in js/data.js');
  process.exit(0);
}

const entry =
  '    {\r\n' +
  '      "id": "FA26_FA26_PE1",\r\n' +
  '      "semester": "FA26",\r\n' +
  '      "title": "FA26 - FA26_PE1 (CodeBridge 2026) 🖼️",\r\n' +
  '      "filename": "Capture.jpg",\r\n' +
  '      "type": "image",\r\n' +
  '      "path": "PE/FA26/FA26_PE1/Capture.jpg"\r\n' +
  '    },\r\n';

const m = d.indexOf('"peExams": [');
if (m === -1) throw new Error('Cannot find peExams');
const i = d.indexOf('[', m) + 1;
const nl = d[i] === '\r' ? '\r\n' : '\n';
d = d.slice(0, i) + nl + entry + d.slice(i).replace(/^\r?\n/, '');
fs.writeFileSync(dataJsPath, d, 'utf8');

const ctx = {};
vm.runInNewContext(fs.readFileSync(dataJsPath, 'utf8') + '\nthis.APP=APP_DATA;', ctx);
console.log('Top PE exam:', ctx.APP.peExams[0].id, '|', ctx.APP.peExams[0].title, '| exists:', fs.existsSync(ctx.APP.peExams[0].path));
