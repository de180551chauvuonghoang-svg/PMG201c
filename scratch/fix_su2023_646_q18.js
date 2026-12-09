const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const arr = ctx.FE_QUESTIONS_TEXT['PMG201c_FE_SU2023_646'];
if (!arr) throw new Error('Missing PMG201c_FE_SU2023_646');
const q18 = arr.find(q => q.number === 18);
if (!q18) throw new Error('Missing Q18');

q18.question = 'Which one of these most correctly defines management reserve?';
q18.options = {
  A: 'Per our lesson, management reserve and contingency are exactly the same.',
  B: 'Management reserve is tied to a specific milestone or event.',
  C: 'Management reserve is tied to specific work packages.',
  D: 'Management reserve is not tied to specific work packages it is for the entire project.'
};
q18.answer = ['D'];
q18.explanation =
  '✅ Đáp án chuẩn là [D]: Management reserve không gắn với work packages cụ thể nào mà dùng dự phòng cho toàn bộ dự án (unknown-unknowns, nằm ngoài Cost Baseline).';

const startMarker = '"PMG201c_FE_SU2023_646": [';
const startIdx = feJs.indexOf(startMarker);
if (startIdx === -1) throw new Error('Cannot find PMG201c_FE_SU2023_646');
const arrStart = startIdx + startMarker.length - 1;
let depth = 0, inStr = false, esc = false, endIdx = -1;
for (let i = arrStart; i < feJs.length; i++) {
  const ch = feJs[i];
  if (esc) { esc = false; continue; }
  if (ch === '\\') { esc = true; continue; }
  if (ch === '"') { inStr = !inStr; continue; }
  if (!inStr) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { endIdx = i + 1; break; } }
  }
}
if (endIdx === -1) throw new Error('Unclosed array');

const updatedFeJs = feJs.slice(0, arrStart) + JSON.stringify(arr, null, 4) + feJs.slice(endIdx);
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/js\/fe_questions\.js\?v=[0-9.]+/g, 'js/fe_questions.js?v=9.4');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Fixed PMG201c_FE_SU2023_646 Q18 -> [D]!');
