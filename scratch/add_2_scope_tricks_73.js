const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 71) {
  throw new Error(`Expected 71 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const pool = ctx.FE_QUESTIONS_TEXT['PMG201c_EXTRA_NEW_POOL'];
const q2 = JSON.parse(JSON.stringify(pool.find(q => q.number === 2)));
const q13 = JSON.parse(JSON.stringify(pool.find(q => q.number === 13)));
if (!q2 || !q13) throw new Error('Missing Q2 or Q13 in EXTRA_NEW_POOL');

q2.number = 72;
q2.explanation =
  '💡 [MẸO NHỚ CỤM 24: Project Scope vs Product Scope]:\n' +
  '• Từ khóa nhận diện: "Which statement is not correct?" (về Project scope & Product scope)\n' +
  '• Bí quyết giải: "work that needs to be accomplished..." là định nghĩa của PROJECT scope (đo bằng PM plan / WBS), còn PRODUCT scope chỉ nói về tính năng & đo bằng product requirements. Câu D viết "Product scope is the work..." là SAI ➔ Chọn D!\n' +
  '• Đáp án chuẩn: [D] Product scope is the work that needs to be accomplished to complete a project\n' +
  '• Nguồn đề gốc: Trích từ đề SU25 RE 4834 (Câu 15)';

q13.number = 73;
q13.explanation =
  '💡 [MẸO NHỚ CỤM 24: Project Scope vs Product Scope]:\n' +
  '• Từ khóa nhận diện: "Project scope differs from product scope in that"\n' +
  '• Bí quyết giải: Nhớ cặp chuẩn: PROJECT scope = "the work that needs to be accomplished to deliver a product, service, or result" (đo bằng PM plan); PRODUCT scope = features & functions (đo bằng product requirements) ➔ Chọn A!\n' +
  '• Đáp án chuẩn: [A] Project scope is the work that needs to be accomplished to deliver a product, service, or result\n' +
  '• Nguồn đề gốc: Trích từ đề FESP24 1814 (Câu 19)';

specialArr.push(q2, q13);

const newQsList = Array.from({ length: 73 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)71([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 73 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}73${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

const updatedFeJs = feJs.replace(
  /("PMG201c_SPECIAL_TRICK_EXAM":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_ALL_TRUE_FALSE")/,
  (_, p1, p2) => `${p1}${JSON.stringify(specialArr, null, 4)}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 71 -> 73 questions!');
