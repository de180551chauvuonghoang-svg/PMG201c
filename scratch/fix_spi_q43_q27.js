const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const targets = [
  ['PMG201c_SPECIAL_TRICK_EXAM', 43],
  ['PMG201c_FE_SU2023_646', 27]
];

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
targets.forEach(([examId, num]) => {
  const arr = ctx.FE_QUESTIONS_TEXT[examId];
  const q = arr.find(x => x.number === num);
  if (!q) throw new Error(`Missing ${examId} Q${num}`);
  q.options = {
    A: 'on schedule.',
    B: 'ahead of schedule.',
    C: 'behind schedule.'
  };
  q.answer = ['B'];
  q.explanation =
    '✅ Đáp án chuẩn là [B] ahead of schedule.\n' +
    '• Giải thích: SPI > 1 nghĩa là giá trị đạt được (EV) lớn hơn kế hoạch (PV) ➔ dự án đang vượt tiến độ (ahead of schedule).';
  updated = replaceExamBlock(updated, examId, arr);
});

fs.writeFileSync(feJsPath, updated, 'utf8');
console.log('Fixed SPECIAL_TRICK_EXAM Q43 & FE_SU2023_646 Q27 -> [B] ahead of schedule!');
