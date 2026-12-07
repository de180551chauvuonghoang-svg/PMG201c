const fs = require('fs');

let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const allTF = db['PMG201c_ALL_TRUE_FALSE'] || [];
const falseQs = allTF
  .filter(q => {
    const ansKey = (q.answer || [])[0];
    const ansText = ((q.options && q.options[ansKey]) || '').toLowerCase().trim();
    return ansText.startsWith('false');
  })
  .map((q, idx) => ({
    ...q,
    number: idx + 1
  }));

console.log(`Extracted ${falseQs.length} FALSE questions.`);
db['PMG201c_ALL_FALSE'] = falseQs;

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
if (headerEnd === -1 || footerStart === -1) {
  throw new Error('Could not find header/footer markers in js/fe_questions.js');
}

const newFeContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);

fs.writeFileSync('js/fe_questions.js', newFeContent, 'utf8');
console.log('Updated js/fe_questions.js with PMG201c_ALL_FALSE.');

let dataCode = fs.readFileSync('js/data.js', 'utf8');
if (!dataCode.includes('"PMG201c_ALL_FALSE"')) {
  const targetMarker = '    {\n      "id": "PMG201c_FA26_FE_228696",';
  const targetMarkerCRLF = '    {\r\n      "id": "PMG201c_FA26_FE_228696",';
  const qFiles = falseQs.map(q => `        "${q.imagePath}"`).join(',\n');
  const newEntry = `    {
      "id": "PMG201c_ALL_FALSE",
      "title": "❌ ĐỀ TOÀN FALSE: Toàn Bộ ${falseQs.length} Câu Sai (Bẫy)",
      "folder": "FE",
      "totalQuestions": ${falseQs.length},
      "questions": [
${qFiles}
      ]
    },\n`;

  if (dataCode.includes(targetMarker)) {
    dataCode = dataCode.replace(targetMarker, newEntry + targetMarker);
  } else if (dataCode.includes(targetMarkerCRLF)) {
    dataCode = dataCode.replace(targetMarkerCRLF, newEntry.replace(/\n/g, '\r\n') + targetMarkerCRLF);
  } else {
    throw new Error('Could not find insertion point in js/data.js');
  }
  fs.writeFileSync('js/data.js', dataCode, 'utf8');
  console.log('Added PMG201c_ALL_FALSE to js/data.js.');
}
