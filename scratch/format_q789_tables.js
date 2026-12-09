const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const headers = ['Task Name', 'Start Date', 'End Date', 'Duration (Days)', 'Planned Value', 'Actual Cost', 'Percent Complete'];

const tableB_2k3k3k = {
  headers,
  rows: [
    ['Define', '8/1', '8/31', '30', '$2,000.00', '$2,100.00', '100%'],
    ['Measure', '9/1', '9/30', '29', '$3,000.00', '$2,900.00', '100%'],
    ['Analyze', '10/1', '10/31', '30', '$3,000.00', '$2,750.00', '75%'],
    ['Improve', '11/1', '11/30', '29', '$4,000.00', '$ -', '0%'],
    ['Control', '12/1', '12/31', '30', '$2,000.00', '$ -', '0%']
  ]
};

const tableA_1k3k5k = {
  headers,
  rows: [
    ['Define', '8/1', '8/31', '30', '$1,000.00', '$1,200.00', '100%'],
    ['Measure', '9/1', '9/30', '29', '$3,000.00', '$2,900.00', '100%'],
    ['Analyze', '10/1', '10/31', '30', '$5,000.00', '$3,900.00', '75%'],
    ['Improve', '11/1', '11/30', '29', '$9,000.00', '$ -', '0%'],
    ['Control', '12/1', '12/31', '30', '$2,000.00', '$ -', '0%']
  ]
};

const qACText =
  'A project manager is currently managing a manufacturing process improvement project that will be completed in five phases. The project manager has prepared the following status chart of the project by the end of 10/31. Based on the information provided, what is the actual cost of the project?';

const qPVText =
  'A project manager is currently managing a manufacturing process improvement project that will be completed in five phases. The project manager has prepared the following status chart of the project by the end of 10/31. Based on the information provided, what is the planned value of the project?';

function applyFormat(examId, num, qText, tableObj) {
  const arr = ctx.FE_QUESTIONS_TEXT[examId];
  if (!arr) throw new Error(`Missing exam ${examId}`);
  const q = arr.find(x => x.number === num);
  if (!q) throw new Error(`Missing ${examId} Q${num}`);
  q.question = qText;
  q.table = tableObj;
  return arr;
}

const calcArr = applyFormat('PMG201c_ALL_CALC', 7, qACText, tableB_2k3k3k);
applyFormat('PMG201c_ALL_CALC', 8, qPVText, tableA_1k3k5k);
applyFormat('PMG201c_ALL_CALC', 9, qPVText, tableB_2k3k3k);

const sp6506Arr = applyFormat('PMG201c_SP26_RE_6506', 49, qACText, tableB_2k3k3k);
const te676Arr = applyFormat('PMG201_TE2_SU2023_676', 38, qPVText, tableA_1k3k5k);
const su7305Arr = applyFormat('PMG201c_SU26_RE_7305', 49, qPVText, tableB_2k3k3k);

const replaceExamBlock = (src, examId, arr) => {
  const startMarker = `"${examId}": [`;
  const startIdx = src.indexOf(startMarker);
  if (startIdx === -1) throw new Error(`Cannot find ${startMarker}`);
  const arrStart = startIdx + startMarker.length - 1;
  let depth = 0;
  let inStr = false;
  let esc = false;
  let endIdx = -1;
  for (let i = arrStart; i < src.length; i++) {
    const ch = src[i];
    if (esc) { esc = false; continue; }
    if (ch === '\\') { esc = true; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (!inStr) {
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) { endIdx = i + 1; break; }
      }
    }
  }
  if (endIdx === -1) throw new Error(`Unclosed array for ${examId}`);
  return src.slice(0, arrStart) + JSON.stringify(arr, null, 4) + src.slice(endIdx);
};

let updatedFeJs = feJs;
updatedFeJs = replaceExamBlock(updatedFeJs, 'PMG201c_ALL_CALC', calcArr);
updatedFeJs = replaceExamBlock(updatedFeJs, 'PMG201c_SP26_RE_6506', sp6506Arr);
updatedFeJs = replaceExamBlock(updatedFeJs, 'PMG201_TE2_SU2023_676', te676Arr);
updatedFeJs = replaceExamBlock(updatedFeJs, 'PMG201c_SU26_RE_7305', su7305Arr);
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.8/g, '?v=8.9');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Formatted Q7, Q8, Q9 (and source exams) with status tables!');
