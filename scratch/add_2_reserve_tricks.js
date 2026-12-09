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
    exam: 'PMG201c_SU25_FE_4759',
    num: 20,
    explanation:
      '💡 [MẸO NHỚ CỤM 20: Contingency Reserve vs Management Reserve]:\n' +
      '• Từ khóa nhận diện: "most correctly defines contingency reserve"\n' +
      '• Bí quyết giải: Contingency (chữ C = Cụ thể) dùng cho rủi ro đã biết ➔ IS tied to specific work packages or activities (nằm trong Cost Baseline).\n' +
      '• Đáp án chuẩn: [C] Contingency reserve is tied to specific work packages or activities.\n' +
      '• Nguồn đề gốc: Trích từ đề SU25 FE 4759 (Câu 20)'
  },
  {
    exam: 'PMG201c_SU26_RE_7305',
    num: 25,
    explanation:
      '💡 [MẸO NHỚ CỤM 20: Contingency Reserve vs Management Reserve]:\n' +
      '• Từ khóa nhận diện: "most correctly defines management reserve"\n' +
      '• Bí quyết giải: Management reserve dùng cho rủi ro chưa biết (unknown-unknowns) ➔ is NOT tied to any specific work packages nor activities (nằm ngoài Cost Baseline).\n' +
      '• Đáp án chuẩn: [B] Management reserve is not tied to any specific work packages nor activities.\n' +
      '• Nguồn đề gốc: Trích từ đề SU26 RE 7305 (Câu 25)'
  }
];

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 59) {
  throw new Error(`Expected 59 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const newEntries = sources.map((src, idx) => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === src.exam);
  const textQ = (ctx.FE_QUESTIONS_TEXT[src.exam] || []).find(q => q.number === src.num);
  if (!examData || !textQ) throw new Error(`Missing source ${src.exam} Q${src.num}`);
  const imgFile = examData.questions[src.num - 1];
  const relPath = `${src.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);
  return {
    number: 60 + idx,
    type: textQ.type || 'single',
    instruction: textQ.instruction || '(Choose 1 answer)',
    question: textQ.question,
    options: textQ.options,
    answer: textQ.answer,
    explanation: src.explanation,
    imagePath: relPath,
    sourceExam: src.exam,
    sourceIndex: src.num
  };
});

const newQsList = Array.from({ length: 61 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)59([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 61 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}61${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
);
if (updatedDataJs === dataJs) throw new Error('Failed to update js/data.js');
fs.writeFileSync(dataJsPath, updatedDataJs, 'utf8');

specialArr.push(...newEntries);
const updatedFeJs = feJs.replace(
  /("PMG201c_SPECIAL_TRICK_EXAM":\s*)\[[\s\S]*?\](\s*,\s*\n\s*"PMG201c_ALL_TRUE_FALSE")/,
  (_, p1, p2) => `${p1}${JSON.stringify(specialArr, null, 4)}${p2}`
);
if (updatedFeJs === feJs) throw new Error('Failed to update js/fe_questions.js');
fs.writeFileSync(feJsPath, updatedFeJs, 'utf8');

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=8\.9/g, '?v=9.0');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 59 -> 61 questions!');
