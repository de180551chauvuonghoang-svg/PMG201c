const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const modifiedExams = new Set();
const newExplanation =
  '✅ Đáp án chuẩn PMBOK là [A] False (một số ảnh HAWK/FUO ghi nhầm B).\n' +
  '• Giải thích: "taking actions to eliminate causes of unsatisfactory project performance" là định nghĩa của Quality CONTROL (QC), KHÔNG phải Quality ASSURANCE (QA). Đồng bộ với SU2024 1, SP2025 RE & Đề Toàn False.';

for (const [examId, qs] of Object.entries(ctx.FE_QUESTIONS_TEXT)) {
  for (const q of qs) {
    if (/performing quality assurance.*eliminate causes of unsatisfactory/i.test(q.question || '')) {
      const falseKey = Object.keys(q.options || {}).find(k => /^false$/i.test((q.options[k] || '').trim()));
      if (!falseKey) throw new Error(`No False option in ${examId} Q${q.number}`);
      if ((q.answer || [])[0] !== falseKey) {
        q.answer = [falseKey];
        q.explanation = newExplanation;
        modifiedExams.add(examId);
      }
    }
  }
}

const replaceExamBlock = (src, examId, arr) => {
  const startMarker = `"${examId}": [`;
  const startIdx = src.indexOf(startMarker);
  if (startIdx === -1) throw new Error(`Cannot find ${startMarker}`);
  const arrStart = startIdx + startMarker.length - 1;
  let depth = 0, inStr = false, esc = false, endIdx = -1;
  for (let i = arrStart; i < src.length; i++) {
    const ch = src[i];
    if (esc) { esc = false; continue; }
    if (ch === '\\') { esc = true; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (!inStr) {
      if (ch === '[') depth++;
      else if (ch === ']') { depth--; if (depth === 0) { endIdx = i + 1; break; } }
    }
  }
  if (endIdx === -1) throw new Error(`Unclosed array for ${examId}`);
  return src.slice(0, arrStart) + JSON.stringify(arr, null, 4) + src.slice(endIdx);
};

let updatedFeJs = feJs;
for (const examId of modifiedExams) {
  updatedFeJs = replaceExamBlock(updatedFeJs, examId, ctx.FE_QUESTIONS_TEXT[examId]);
}
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/js\/fe_questions\.js\?v=[0-9.]+/g, 'js/fe_questions.js?v=9.3');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Synced QA eliminate causes -> False in exams:', [...modifiedExams].join(', '));
