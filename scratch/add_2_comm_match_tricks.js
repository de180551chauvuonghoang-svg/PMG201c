const fs = require('fs');
const vm = require('vm');

const dataJsPath = 'js/data.js';
const feJsPath = 'js/fe_questions.js';

const ctx = {};
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const feJs = fs.readFileSync(feJsPath, 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 68) {
  throw new Error(`Expected 68 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const sources = [
  {
    exam: 'PMG201c_SU25_FE_4759',
    num: 37,
    explanation:
      '💡 [MẸO NHỚ CỤM 23: Nối Cặp Giao Tiếp Interactive (1) - Push (2) - Pull (3)]:\n' +
      '• Từ khóa nhận diện: "and the explanations" + chữ "access" nằm ở câu (c)\n' +
      '• Bí quyết giải: Pull (3) luôn đi với "access". Khi "access" ở (c) ➔ khớp thẳng (1)&(a), (2)&(b), (3)&(c) ➔ Chọn A!\n' +
      '• Đáp án chuẩn: [A] (1)&(a), (2)&(b), (3)&(c)\n' +
      '• Nguồn đề gốc: Trích từ đề SU25 FE 4759 (Câu 37)'
  },
  {
    exam: 'PMG201c_FA25_FE_5632',
    num: 37,
    explanation:
      '💡 [MẸO NHỚ CỤM 23: Nối Cặp Giao Tiếp Interactive (1) - Push (2) - Pull (3)]:\n' +
      '• Từ khóa nhận diện: "and the scenarios" + chữ "accessed" nằm ở câu (b)\n' +
      '• Bí quyết giải: Pull (3) luôn đi với "accessed". Khi "accessed" nhảy lên (b) ➔ (3)&(b), Push (2) đi với thư mời ở (c) ➔ Chọn B!\n' +
      '• Đáp án chuẩn: [B] (1)&(a), (2)&(c), (3)&(b)\n' +
      '• Nguồn đề gốc: Trích từ đề FA25 FE 5632 (Câu 37)'
  }
];

const newEntries = sources.map((src, idx) => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === src.exam);
  const textQ = (ctx.FE_QUESTIONS_TEXT[src.exam] || []).find(q => q.number === src.num);
  if (!examData || !textQ) throw new Error(`Missing source ${src.exam} Q${src.num}`);
  const imgFile = examData.questions[src.num - 1];
  const relPath = `${src.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);
  return {
    number: 69 + idx,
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

const newQsList = Array.from({ length: 70 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)68([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 70 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}70${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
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

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 68 -> 70 questions!');
