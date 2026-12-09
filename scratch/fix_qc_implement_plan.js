const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const newExpl =
  '✅ Đáp án chuẩn PMBOK là [A] False (đồng bộ với SP26 RE, SU26 FEHCM, SP2025 RE).\n' +
  '• Giải thích: "implement the quality management plan..." là việc của Quality ASSURANCE (QA), KHÔNG phải Quality CONTROL (QC).';

const modified = [];
for (const [examId, qs] of Object.entries(ctx.FE_QUESTIONS_TEXT)) {
  for (const q of qs) {
    if (/during quality control.*implement the quality management plan/i.test(q.question || '')) {
      const falseKey = Object.keys(q.options || {}).find(k => /^false$/i.test((q.options[k] || '').trim()));
      if (falseKey && (q.answer || [])[0] !== falseKey) {
        q.answer = [falseKey];
        q.explanation = newExpl;
        modified.push(`${examId} Q${q.number}`);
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
  return src.slice(0, arrStart) + JSON.stringify(arr, null, 4) + src.slice(endIdx);
};

let updated = feJs;
for (const item of modified) {
  const examId = item.split(' ')[0];
  updated = replaceExamBlock(updated, examId, ctx.FE_QUESTIONS_TEXT[examId]);
}
fs.writeFileSync(feJsPath, updated, 'utf8');
console.log('Fixed:', modified.join(', '));
