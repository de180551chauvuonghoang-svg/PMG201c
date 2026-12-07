const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

// 1. Update Q10 and Q47 in PMG201c_ALL_TRUE_FALSE to FALSE
const allTF = db['PMG201c_ALL_TRUE_FALSE'];
const q10 = allTF[9]; // Câu 10: quality control + implement quality management plan -> A (False)
q10.answer = ['A'];
q10.explanation = `📊 [Tần suất: 6/22 đề] • Đáp án: FALSE (theo chuẩn PMBOK & SP26 RE / SU26 FEHCM)\n❌ Bẫy đảo QA/QC: "implement the quality management plan... ensure employs standards" là việc của Quality Assurance (QA), không phải Quality Control (QC) ➔ FALSE.\n• Nguồn ảnh: FA26 FE 228696 (Câu 10)`;

const q47 = allTF[46]; // Câu 47: bottom-up + uncertain -> B (False)
q47.answer = ['B'];
q47.explanation = `📊 [Tần suất: 3/22 đề] • Đáp án: FALSE (theo chuẩn PMBOK & SP25 RE / FA23)\n❌ Bẫy Top-down/Bottom-up: Khi thông số còn bất định (uncertain) không dùng Bottom-up (phải dùng Top-down) ➔ FALSE.\n• Nguồn ảnh: SU26 FEHCM 7269 (Câu 25)`;

// 2. Add these 2 into PMG201c_ALL_FALSE inside Nhóm 3 (making it 49 questions)
const falseList = db['PMG201c_ALL_FALSE'];
const newQ10 = {
  ...q10,
  explanation: `🏷️ [Nhóm 3: Cụm keyword Đảo Vế (Quality)] • Keyword nhận diện: "quality control + implement the quality management plan"\n${q10.explanation}`
};
const newQ47 = {
  ...q47,
  explanation: `🏷️ [Nhóm 3: Cụm keyword Đảo Vế (Ước tính)] • Keyword nhận diện: "bottom-up estimating + uncertain"\n${q47.explanation}`
};

// Insert newQ10 after the last Quality item (Câu 38) and newQ47 after the last Estimating item (Câu 45)
const updatedFalse = [];
falseList.forEach(item => {
  updatedFalse.push(item);
  if (item.explanation.includes('quality control + applying the planned')) {
    updatedFalse.push(newQ10);
  }
  if (item.explanation.includes('top-down estimating + uncertain')) {
    updatedFalse.push(newQ47);
  }
});

const renumbered = updatedFalse.map((item, idx) => ({
  ...item,
  number: idx + 1
}));

db['PMG201c_ALL_FALSE'] = renumbered;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newFe = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newFe, 'utf8');

// Update js/data.js for PMG201c_ALL_FALSE
let dataCode = fs.readFileSync('js/data.js', 'utf8');
dataCode = dataCode.replace('❌ ĐỀ TOÀN FALSE: Toàn Bộ 47 Câu Sai (Bẫy)', `❌ ĐỀ TOÀN FALSE: Toàn Bộ ${renumbered.length} Câu Sai (Bẫy)`);
const startMarker = '"id": "PMG201c_ALL_FALSE"';
const sIdx = dataCode.indexOf(startMarker);
const tIdx = dataCode.indexOf('"totalQuestions": 47,', sIdx);
if (tIdx !== -1) {
  dataCode = dataCode.slice(0, tIdx) + `"totalQuestions": ${renumbered.length},` + dataCode.slice(tIdx + '"totalQuestions": 47,'.length);
}
const qArrStart = dataCode.indexOf('"questions": [', sIdx);
const qArrEnd = dataCode.indexOf(']', qArrStart);
const newQArr = '"questions": [\n' + renumbered.map(q => `        "${q.imagePath}"`).join(',\n') + '\n      ]';
dataCode = dataCode.slice(0, qArrStart) + newQArr + dataCode.slice(qArrEnd + 1);
fs.writeFileSync('js/data.js', dataCode, 'utf8');

console.log('Updated PMG201c_ALL_FALSE to', renumbered.length, 'questions.');
