const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const tableData = {
  headers: ['Activity', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Status End of Day 3'],
  rows: [
    ['Side 1', 'S ─── F', '', '', '', 'Complete, spent $1,000'],
    ['Side 2', '', 'S ─── F', '', '', 'Complete, spent $1,200'],
    ['Side 3', '', '', 'PS ─ F ─ PF', '', '50% done, spent $600'],
    ['Side 4', '', '', '', 'PS ── PF', 'Not yet started']
  ],
  key: 'Key:  S = Actual Start,  F = Actual Finish,  PS = Planned Start,  PF = Planned Finish'
};

const formattedQuestion =
  'You have a project to build a new fence. The fence will form a square. Each side is to take one day to build, and $1,000 has been budgeted per side. The sides are planned to be completed one after the other. Today is the end of day 3. Using the following project status chart to calculate project current SV:';

// Update PMG201c_ALL_CALC Q6
const calcArr = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'];
const q6 = calcArr.find(q => q.number === 6);
if (!q6) throw new Error('Missing Q6 in PMG201c_ALL_CALC');
q6.question = formattedQuestion;
q6.table = tableData;

// Update PMG201c_SU26_FE_7251 Q49
const su7251Arr = ctx.FE_QUESTIONS_TEXT['PMG201c_SU26_FE_7251'];
const q49 = su7251Arr.find(q => q.number === 49);
if (!q49) throw new Error('Missing Q49 in PMG201c_SU26_FE_7251');
q49.question = formattedQuestion;
q49.table = tableData;

let updatedFeJs = feJs.replace(
  /("PMG201c_ALL_CALC":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_FA26_RE_MOCK_1")/,
  (_, p1, p2) => `${p1}${JSON.stringify(calcArr, null, 4)}${p2}`
);
updatedFeJs = updatedFeJs.replace(
  /("PMG201c_SU26_FE_7251":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_SU26_FEHCM_7269")/,
  (_, p1, p2) => `${p1}${JSON.stringify(su7251Arr, null, 4)}${p2}`
);

if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.7/g, '?v=8.8');
indexHtml = indexHtml.replace(/css\/style\.css\?v=[0-9.]+/g, 'css/style.css?v=8.8');
indexHtml = indexHtml.replace(/js\/app\.js\?v=[0-9.]+/g, 'js/app.js?v=8.8');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Formatted Q6 (ALL_CALC) and Q49 (SU26_FE_7251) with status table!');
