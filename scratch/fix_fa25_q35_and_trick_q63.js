const fs = require('fs');
const vm = require('vm');

const feJsPath = 'js/fe_questions.js';
const ctx = {};
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(feJs + '\nthis.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

// 1. Fix PMG201c_FA25_FE_5632 Q35 to match its actual image (Cau_35.webp)
const faArr = ctx.FE_QUESTIONS_TEXT['PMG201c_FA25_FE_5632'];
const q35 = faArr.find(q => q.number === 35);
if (!q35) throw new Error('Missing FA25_FE_5632 Q35');
q35.question = 'You are beginning to staff your project. Which of the following will be used in developing and/or communicating roles and responsibilities?';
q35.options = {
  A: 'Control chart',
  B: 'Run chart',
  C: 'Pareto chart',
  D: 'Organization chart'
};
q35.answer = ['D'];
q35.explanation =
  '✅ Đáp án chuẩn là [D] Organization chart.\n' +
  '• Giải thích: Câu hỏi KHÔNG có chữ NOT ("will be used"), 3 phương án A/B/C đều là biểu đồ chất lượng ➔ chọn Organization chart (công cụ nhân sự).';

// 2. Update PMG201c_SPECIAL_TRICK_EXAM Q63 to point to SU25_FE_4759/Cau_35.webp (real NOT + Pareto chart image)
const spArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
const q63 = spArr.find(q => q.number === 63);
if (!q63) throw new Error('Missing SPECIAL_TRICK_EXAM Q63');
if (!fs.existsSync('FE/PMG201c_SU25_FE_4759/Cau_35.webp')) {
  throw new Error('Missing FE/PMG201c_SU25_FE_4759/Cau_35.webp');
}
q63.imagePath = 'PMG201c_SU25_FE_4759/Cau_35.webp';
q63.sourceExam = 'PMG201c_SU25_FE_4759';
q63.sourceIndex = 35;
q63.explanation =
  '💡 [MẸO NHỚ CỤM 21: Công Cụ Nhân Sự vs Biểu Đồ Chất Lượng (Roles & Responsibilities)]:\n' +
  '• Từ khóa nhận diện: "developing and/or communicating roles and responsibilities" + có chữ NOT\n' +
  '• Bí quyết giải: Có NOT ➔ chọn biểu đồ chất lượng lạc loài (Pareto chart hoặc Run chart).\n' +
  '• Đáp án chuẩn: [B] Pareto chart\n' +
  '• Nguồn đề gốc: Trích từ đề SU25 FE 4759 (Câu 35)';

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
updated = replaceExamBlock(updated, 'PMG201c_FA25_FE_5632', faArr);
updated = replaceExamBlock(updated, 'PMG201c_SPECIAL_TRICK_EXAM', spArr);
fs.writeFileSync(feJsPath, updated, 'utf8');

console.log('Fixed FA25_FE_5632 Q35 -> [D] Organization chart & SPECIAL_TRICK_EXAM Q63 -> SU25_FE_4759/Cau_35.webp [B] Pareto chart!');
