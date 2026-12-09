const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const prevFeJs = execSync('git show 1b65d09:js/fe_questions.js', { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });
const prevCtx = {};
vm.runInNewContext(prevFeJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', prevCtx);

const prevCalc = prevCtx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'];
const formulaNums = new Set([10, 11, 12, 13, 14, 19, 20, 27, 28, 29, 30, 31, 32, 33]);
const formulaQs = prevCalc
  .filter(q => formulaNums.has(q.number))
  .map((q, idx) => ({ ...q, number: idx + 1 }));

if (formulaQs.length !== 14) {
  throw new Error(`Expected 14 formula questions, got ${formulaQs.length}`);
}

for (const q of formulaQs) {
  if (!fs.existsSync(`FE/${q.imagePath}`)) {
    throw new Error(`Missing image FE/${q.imagePath}`);
  }
}

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');

const formulaExamEntry = {
  id: 'PMG201c_ALL_FORMULAS',
  title: '📐 ĐỀ CÔNG THỨC: Toàn Bộ 14 Câu Công Thức EVM, PERT & CPM',
  folder: 'FE',
  totalQuestions: 14,
  questions: formulaQs.map(q => q.imagePath)
};

// Insert PMG201c_ALL_FORMULAS right after PMG201c_ALL_CALC in js/data.js
const formattedEntry = JSON.stringify(formulaExamEntry, null, 6)
  .split('\n')
  .map((line, i) => (i === 0 ? line : '    ' + line))
  .join('\n');

const updatedDataJs = dataJs.replace(
  /(\{\s*"id":\s*"PMG201c_ALL_CALC"[\s\S]*?"questions":\s*\[[\s\S]*?\]\s*\})/,
  (_, p1) => `${p1},\n    ${formattedEntry}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to insert PMG201c_ALL_FORMULAS in js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

// Insert PMG201c_ALL_FORMULAS right after PMG201c_ALL_CALC in js/fe_questions.js
const serializedFormulas = JSON.stringify(formulaQs, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*\[[\s\S]*?\])(\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1},\n  "PMG201c_ALL_FORMULAS": ${serializedFormulas}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to insert PMG201c_ALL_FORMULAS in js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.4/g, '?v=8.5');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Created PMG201c_ALL_FORMULAS with 14 formula questions!');
