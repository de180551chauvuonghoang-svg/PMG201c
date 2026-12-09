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
    exam: 'PMG201c_SU26_FE_7251',
    num: 19,
    explanation:
      '💡 [MẸO NHỚ CỤM 22: Ưu/Nhược Điểm Top-down Estimating]:\n' +
      '• Từ khóa nhận diện: "NOT the disadvantages of top-down estimating"\n' +
      '• Bí quyết giải: Top-down rất NHANH (Quick) và RẺ (Less costly), chỉ KÉM CHÍNH XÁC (Less accurate) ➔ Slow là nói ngược bản chất nên KHÔNG phải nhược điểm.\n' +
      '• Đáp án chuẩn: [A] Slow\n' +
      '• Nguồn đề gốc: Trích từ đề SU26 FE 7251 (Câu 19)'
  },
  {
    exam: 'PMG201c_FA2024_RE_3167',
    num: 32,
    explanation:
      '💡 [MẸO NHỚ CỤM 22: Ưu/Nhược Điểm Top-down Estimating]:\n' +
      '• Từ khóa nhận diện: "NOT the disadvantages of top-down estimating"\n' +
      '• Bí quyết giải: Top-down rất RẺ (Less costly to create) ➔ Costly to create là nói ngược bản chất nên KHÔNG phải nhược điểm.\n' +
      '• Đáp án chuẩn: [A] Costly to create\n' +
      '• Nguồn đề gốc: Trích từ đề FA2024 RE 3167 (Câu 32)'
  },
  {
    exam: 'PMG201c_FA2024_FE_3127',
    num: 23,
    explanation:
      '💡 [MẸO NHỚ CỤM 22: Ưu/Nhược Điểm Top-down Estimating]:\n' +
      '• Từ khóa nhận diện: "NOT the advantages of top-down estimating"\n' +
      '• Bí quyết giải: Top-down KÉM CHÍNH XÁC hơn (Less accurate) chứ không phải More accurate ➔ KHÔNG phải ưu điểm.\n' +
      '• Đáp án chuẩn: [D] More accurate\n' +
      '• Nguồn đề gốc: Trích từ đề FA2024 FE 3127 (Câu 23)'
  }
];

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 64) {
  throw new Error(`Expected 64 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const newEntries = sources.map((src, idx) => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === src.exam);
  const textQ = (ctx.FE_QUESTIONS_TEXT[src.exam] || []).find(q => q.number === src.num);
  if (!examData || !textQ) throw new Error(`Missing source ${src.exam} Q${src.num}`);
  const imgFile = examData.questions[src.num - 1];
  const relPath = `${src.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);
  return {
    number: 65 + idx,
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

const newQsList = Array.from({ length: 67 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)64([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 67 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}67${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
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
indexHtml = indexHtml.replace(/\?v=9\.5/g, '?v=9.6');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 64 -> 67 questions!');
