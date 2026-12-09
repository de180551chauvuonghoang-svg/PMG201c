const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 67) {
  throw new Error(`Expected 67 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const srcExamId = 'PMG201c_SU26_RE_7305';
const srcNum = 24;
const examData = ctx.APP_DATA.feExams.find(e => e.id === srcExamId);
const textQ = (ctx.FE_QUESTIONS_TEXT[srcExamId] || []).find(q => q.number === srcNum);
if (!examData || !textQ) throw new Error(`Missing source ${srcExamId} Q${srcNum}`);

const imgFile = examData.questions[srcNum - 1];
const relPath = `${srcExamId}/${imgFile}`;
if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);

const newEntry = {
  number: 68,
  type: textQ.type || 'single',
  instruction: textQ.instruction || '(Choose 1 answer)',
  question: textQ.question,
  options: textQ.options,
  answer: textQ.answer,
  explanation:
    '💡 [MẸO NHỚ CỤM 22: Ưu/Nhược Điểm Top-down vs Bottom-up]:\n' +
    '• Từ khóa nhận diện: "NOT the disadvantage of bottom-up estimating"\n' +
    '• Bí quyết giải: Bottom-up tuy CHẬM & TỐN KÉM nhưng RẤT CHÍNH XÁC (More accurate) ➔ Less accurate là nói ngược bản chất nên KHÔNG phải nhược điểm.\n' +
    '• Đáp án chuẩn: [D] Less accurate\n' +
    '• Nguồn đề gốc: Trích từ đề SU26 RE 7305 (Câu 24)',
  imagePath: relPath,
  sourceExam: srcExamId,
  sourceIndex: srcNum
};

const newQsList = Array.from({ length: 68 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)67([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 68 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}68${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

specialArr.push(newEntry);
const updatedFeJs = feJs.replace(
  /("PMG201c_SPECIAL_TRICK_EXAM":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_ALL_TRUE_FALSE")/,
  (_, p1, p2) => `${p1}${JSON.stringify(specialArr, null, 4)}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=9\.6/g, '?v=9.7');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 67 -> 68 questions!');
