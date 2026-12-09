const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const calcQs = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'] || [];
const formulaQs = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_FORMULAS'] || [];

const mergedQs = [...calcQs, ...formulaQs].map((q, idx) => ({ ...q, number: idx + 1 }));
const mergedPaths = mergedQs.map(q => q.imagePath);

if (mergedQs.length !== 29) {
  throw new Error(`Expected 29 merged questions, got ${mergedQs.length}`);
}

for (const p of mergedPaths) {
  if (!fs.existsSync(`FE/${p}`)) throw new Error(`Missing image FE/${p}`);
}

// Update PMG201c_ALL_CALC and remove PMG201c_ALL_FORMULAS in js/data.js
let updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_ALL_CALC"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)\d+([\s\S]*?"questions":\s*)\[[\s\S]*?\]([\s\S]*?),\s*\{\s*"id":\s*"PMG201c_ALL_FORMULAS"[\s\S]*?"questions":\s*\[[\s\S]*?\]\s*\}/,
  (_, p1, p2, p3, p4) =>
    `${p1}🔢 ĐỀ TÍNH TOÁN: Toàn Bộ 29 Câu Tính Số & Công Thức${p2}29${p3}${JSON.stringify(mergedPaths, null, 8).replace(/^/gm, '      ').trim()}${p4}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to merge in js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

// Update PMG201c_ALL_CALC and remove PMG201c_ALL_FORMULAS in js/fe_questions.js
const serializedMerged = JSON.stringify(mergedQs, null, 4);
let updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*)\[[\s\S]*?\],\s*\n\s*"PMG201c_ALL_FORMULAS":\s*\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1}${serializedMerged}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to merge in js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.5/g, '?v=8.6');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Merged into PMG201c_ALL_CALC (29 questions)!');
