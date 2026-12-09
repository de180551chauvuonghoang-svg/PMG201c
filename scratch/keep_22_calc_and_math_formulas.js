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
// Keep 1..15 (numeric) + 16..22 (math formulas with '=': SPI, CPI, SV, CV, ETC, Ce, Te), drop 23..29 (wordy CPM rules)
const keptQs = calcQs.slice(0, 22).map((q, idx) => ({ ...q, number: idx + 1 }));
const keptPaths = keptQs.map(q => q.imagePath);

if (keptQs.length !== 22) throw new Error(`Expected 22 questions, got ${keptQs.length}`);

// Sanity check: all 22 answers have either a digit or '='
keptQs.forEach(q => {
  const ansTxt = (q.options || {})[(q.answer || [])[0]] || '';
  if (!/[0-9=]/.test(ansTxt)) {
    throw new Error(`Unexpected non-numeric/non-formula answer at Q${q.number}: ${ansTxt}`);
  }
});

const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_ALL_CALC"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)\d+([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}🔢 ĐỀ TÍNH TOÁN: Toàn Bộ 22 Câu Tính Số & Công Thức${p2}22${p3}${JSON.stringify(keptPaths, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

const serialized = JSON.stringify(keptQs, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1}${serialized}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.6/g, '?v=8.7');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_ALL_CALC to 22 questions (15 numeric + 7 math formulas)!');
