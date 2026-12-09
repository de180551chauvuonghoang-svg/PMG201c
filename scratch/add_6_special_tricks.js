const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';
const indexHtmlPath = 'index.html';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const sources = [
  {
    exam: 'PMG201c_SP26_FE_6358',
    num: 20,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize all but one"\n' +
      '• Bí quyết giải: Nhớ 4 cụm CHUẨN: (1) Customer satisfaction, (2) Prevention over inspection, (3) Continuous improvement, (4) Management responsibility. Đề hỏi "all but one" (tìm ý SAI) ➔ Bẫy đổi "Customer" thành "Management satisfaction"!\n' +
      '• Đáp án chuẩn: [A] Management satisfaction\n' +
      '• Nguồn đề gốc: Trích từ đề SP26 FE 6358 (Câu 20)'
  },
  {
    exam: 'PMG201c_SU26_RE_7305',
    num: 27,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize all but one"\n' +
      '• Bí quyết giải: Nhớ 4 cụm CHUẨN: (1) Customer satisfaction, (2) Prevention over inspection, (3) Continuous improvement, (4) Management responsibility. Đề hỏi "all but one" (tìm ý SAI) ➔ Bẫy đảo ngược thành "Inspection over prevention"!\n' +
      '• Đáp án chuẩn: [B] Inspection over prevention\n' +
      '• Nguồn đề gốc: Trích từ đề SU26 RE 7305 (Câu 27)'
  },
  {
    exam: 'PMG201c_FA2024_FE_3127',
    num: 28,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize all but one"\n' +
      '• Bí quyết giải: Nhớ 4 cụm CHUẨN: (1) Customer satisfaction, (2) Prevention over inspection, (3) Continuous improvement, (4) Management responsibility. Đề hỏi "all but one" (tìm ý SAI) ➔ Bẫy đổi "Continuous" thành "One-time improvement"!\n' +
      '• Đáp án chuẩn: [C] One-time improvement\n' +
      '• Nguồn đề gốc: Trích từ đề FA2024 FE 3127 (Câu 28)'
  },
  {
    exam: 'PMG201c_SU25_FE_4759',
    num: 22,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize all but one"\n' +
      '• Bí quyết giải: Nhớ 4 cụm CHUẨN: (1) Customer satisfaction, (2) Prevention over inspection, (3) Continuous improvement, (4) Management responsibility. Đề hỏi "all but one" (tìm ý SAI) ➔ Bẫy đổi "Management" thành "Project manager responsibility"!\n' +
      '• Đáp án chuẩn: [D] Project manager responsibility\n' +
      '• Nguồn đề gốc: Trích từ đề SU25 FE 4759 (Câu 22)'
  },
  {
    exam: 'PMG201c_FA2024_RE_3167',
    num: 23,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize all but one"\n' +
      '• Bí quyết giải: Nhớ 4 cụm CHUẨN: (1) Customer satisfaction, (2) Prevention over inspection, (3) Continuous improvement, (4) Management responsibility. Đề hỏi "all but one" (tìm ý SAI) ➔ Bẫy đổi "Management" thành "Project team responsibility"!\n' +
      '• Đáp án chuẩn: [D] Project team responsibility\n' +
      '• Nguồn đề gốc: Trích từ đề FA2024 RE 3167 (Câu 23)'
  },
  {
    exam: 'PMG201c_SU2024_1_2527',
    num: 28,
    trickNote:
      '💡 [MẸO NHỚ CỤM 19: 4 Nguyên Tắc Chất Lượng (Customer - Prevention - Continuous - Management)]:\n' +
      '• Từ khóa nhận diện: "The discipline of quality management complements the discipline of project management. Both recognize the importance of"\n' +
      '• Bí quyết giải: Dạng hỏi THUẬN! Chọn đúng phương án có đủ cả 4 cụm chuẩn: Customer satisfaction, prevention over inspection, continuous improvement, and management responsibility.\n' +
      '• Đáp án chuẩn: [A] Customer satisfaction, prevention over inspection, continuous improvement, and management responsibility\n' +
      '• Nguồn đề gốc: Trích từ đề SU2024 1 2527 (Câu 28)'
  }
];

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr) throw new Error('Missing PMG201c_SPECIAL_TRICK_EXAM in FE_QUESTIONS_TEXT');

// Avoid duplicate insertion if already 59
if (specialArr.length !== 53) {
  throw new Error(`Expected 53 questions in SPECIAL_TRICK_EXAM, found ${specialArr.length}`);
}

const newEntries = sources.map((src, idx) => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === src.exam);
  const textQ = (ctx.FE_QUESTIONS_TEXT[src.exam] || []).find(q => q.number === src.num);
  if (!examData || !textQ) throw new Error(`Missing source ${src.exam} Q${src.num}`);
  const imgFile = examData.questions[src.num - 1];
  const relPath = `${src.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) {
    throw new Error(`Image not found: FE/${relPath}`);
  }
  return {
    number: 54 + idx,
    type: textQ.type || 'single',
    instruction: textQ.instruction || '(Choose 1 answer)',
    question: textQ.question,
    options: textQ.options,
    answer: textQ.answer,
    explanation: src.trickNote,
    imagePath: relPath,
    sourceExam: src.exam,
    sourceIndex: src.num
  };
});

// Update js/data.js
const newQsList = Array.from({ length: 59 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const spObj = ctx.APP_DATA.feExams.find(e => e.id === 'PMG201c_SPECIAL_TRICK_EXAM');
spObj.title = '⭐ ĐỀ ĐẶC BIỆT: 59 Câu Mẹo Nhớ Cụm Dễ Nhầm';
spObj.totalQuestions = 59;
spObj.questions = newQsList;

let updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)53([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) => `${p1}⭐ ĐỀ ĐẶC BIỆT: 59 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}59${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

// Update js/fe_questions.js by appending 6 entries to PMG201c_SPECIAL_TRICK_EXAM
specialArr.push(...newEntries);
const serializedSpecial = JSON.stringify(specialArr, null, 4);
const updatedFeJs = feJs.replace(
  /("PMG201c_SPECIAL_TRICK_EXAM":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_ALL_TRUE_FALSE")/,
  (_, p1, p2) => `${p1}${serializedSpecial}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

// Bump ?v=8.1 -> ?v=8.2 in index.html
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.1/g, '?v=8.2');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Successfully updated PMG201c_SPECIAL_TRICK_EXAM from 53 -> 59 questions!');
