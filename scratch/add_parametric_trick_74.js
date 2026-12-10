const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 73) {
  throw new Error(`Expected 73 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const pool = ctx.FE_QUESTIONS_TEXT['PMG201c_EXTRA_NEW_POOL'];
const q26 = JSON.parse(JSON.stringify(pool.find(q => q.number === 26)));
if (!q26) throw new Error('Missing Q26 in EXTRA_NEW_POOL');

q26.explanation =
  '💡 [MẸO NHỚ CỤM 14: Phân Biệt Kỹ Thuật Ước Lượng (Estimating Techniques)]:\n' +
  '• Từ khóa nhận diện: "good historical information... reliable formula or model"\n' +
  '• Bí quyết giải: Hễ thấy "formula or model" (công thức/mô hình toán từ dữ liệu lịch sử) ➔ chọn ngay Parametric estimating! (Còn "similar project" = Analogous; "not previously done" = Three-point).\n' +
  '• Đáp án chuẩn: [A] Parametric estimating\n' +
  '• Nguồn đề gốc: Trích từ đề RESP24 1862 (Câu 39)';

// Insert right after Q42 (the Analogous / Three-point estimating cluster at index 42)
specialArr.splice(42, 0, q26);
specialArr.forEach((q, idx) => {
  q.number = idx + 1;
});

const newQsList = Array.from({ length: 74 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)73([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 74 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}74${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

const updatedFeJs = feJs.replace(
  /("PMG201c_SPECIAL_TRICK_EXAM":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_ALL_TRUE_FALSE")/,
  (_, p1, p2) => `${p1}${JSON.stringify(specialArr, null, 4)}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

console.log('Inserted Parametric estimating at Q43 of PMG201c_SPECIAL_TRICK_EXAM (73 -> 74)!');
