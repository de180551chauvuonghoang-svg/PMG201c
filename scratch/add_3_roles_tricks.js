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
    exam: 'PMG201c_FE_SU2023_646',
    num: 29,
    explanation:
      '💡 [MẸO NHỚ CỤM 21: Công Cụ Nhân Sự vs Biểu Đồ Chất Lượng (Roles & Responsibilities)]:\n' +
      '• Từ khóa nhận diện: "developing and/or communicating roles and responsibilities" + có chữ NOT\n' +
      '• Bí quyết giải: Có NOT ➔ chọn biểu đồ chất lượng lạc loài (Run chart hoặc Pareto chart), bỏ 3 công cụ nhân sự (WBS, RAM, Organization chart).\n' +
      '• Đáp án chuẩn: [A] Run chart\n' +
      '• Nguồn đề gốc: Trích từ đề FE SU2023 646 (Câu 29)'
  },
  {
    exam: 'PMG201c_FA25_FE_5632',
    num: 35,
    explanation:
      '💡 [MẸO NHỚ CỤM 21: Công Cụ Nhân Sự vs Biểu Đồ Chất Lượng (Roles & Responsibilities)]:\n' +
      '• Từ khóa nhận diện: "developing and/or communicating roles and responsibilities" + có chữ NOT\n' +
      '• Bí quyết giải: Có NOT ➔ chọn biểu đồ chất lượng lạc loài (Pareto chart hoặc Run chart).\n' +
      '• Đáp án chuẩn: [B] Pareto chart\n' +
      '• Nguồn đề gốc: Trích từ đề FA25 FE 5632 (Câu 35)'
  },
  {
    exam: 'PMG201c_FA2024_RE_3167',
    num: 29,
    explanation:
      '💡 [MẸO NHỚ CỤM 21: Công Cụ Nhân Sự vs Biểu Đồ Chất Lượng (Roles & Responsibilities)]:\n' +
      '• Từ khóa nhận diện: "developing and/or communicating roles and responsibilities" (KHÔNG có chữ NOT!)\n' +
      '• Bí quyết giải: Hỏi THUẬN (không NOT) + 3 biểu đồ chất lượng (Control, Run, Pareto) ➔ chọn công cụ nhân sự duy nhất: Organization chart.\n' +
      '• Đáp án chuẩn: [D] Organization chart\n' +
      '• Nguồn đề gốc: Trích từ đề FA2024 RE 3167 (Câu 29)'
  }
];

const specialArr = ctx.FE_QUESTIONS_TEXT['PMG201c_SPECIAL_TRICK_EXAM'];
if (!specialArr || specialArr.length !== 61) {
  throw new Error(`Expected 61 questions in SPECIAL_TRICK_EXAM, found ${specialArr ? specialArr.length : 0}`);
}

const newEntries = sources.map((src, idx) => {
  const examData = ctx.APP_DATA.feExams.find(e => e.id === src.exam);
  const textQ = (ctx.FE_QUESTIONS_TEXT[src.exam] || []).find(q => q.number === src.num);
  if (!examData || !textQ) throw new Error(`Missing source ${src.exam} Q${src.num}`);
  const imgFile = examData.questions[src.num - 1];
  const relPath = `${src.exam}/${imgFile}`;
  if (!fs.existsSync(`FE/${relPath}`)) throw new Error(`Missing image FE/${relPath}`);
  return {
    number: 62 + idx,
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

const newQsList = Array.from({ length: 64 }, (_, i) => `Cau_${String(i + 1).padStart(2, '0')}.webp`);
const updatedDataJs = dataJs.replace(
  /("id":\s*"PMG201c_SPECIAL_TRICK_EXAM"[\s\S]*?"title":\s*")[^"]*("[\s\S]*?"totalQuestions":\s*)61([\s\S]*?"questions":\s*)\[[\s\S]*?\]/,
  (_, p1, p2, p3) =>
    `${p1}⭐ ĐỀ ĐẶC BIỆT: 64 Câu Mẹo Nhớ Cụm Dễ Nhầm${p2}64${p3}${JSON.stringify(newQsList, null, 8).replace(/^/gm, '      ').trim()}`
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
indexHtml = indexHtml.replace(/\?v=9\.0/g, '?v=9.5');
indexHtml = indexHtml.replace(/js\/fe_questions\.js\?v=[0-9.]+/g, 'js/fe_questions.js?v=9.5');
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

console.log('Updated PMG201c_SPECIAL_TRICK_EXAM from 61 -> 64 questions!');
