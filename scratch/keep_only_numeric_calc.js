const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const keepNumbers = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 21, 22, 23, 24, 25, 26]);

const calcExam = ctx.APP_DATA.feExams.find(e => e.id === 'PMG201c_ALL_CALC');
const calcText = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'];
if (!calcExam || !calcText) throw new Error('Missing PMG201c_ALL_CALC');

const filteredText = calcText
  .filter(q => keepNumbers.has(q.number))
  .map((q, idx) => ({ ...q, number: idx + 1 }));

const filteredPaths = filteredText.map(q => q.imagePath);

if (filteredText.length !== 15) {
  throw new Error(`Expected 15 numeric questions, got ${filteredText.length}`);
}

const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_ALL_CALC"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)\d+([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}🔢 ĐỀ TÍNH TOÁN: Toàn Bộ 15 Câu Tính Ra Số${p2}15${p3}${JSON.stringify(filteredPaths, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

const serializedCalc = JSON.stringify(filteredText, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1}${serializedCalc}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.3/g, '?v=8.4');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Filtered PMG201c_ALL_CALC to 15 numeric-answer questions!');
