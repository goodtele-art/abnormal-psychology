const fs = require('fs');
const termsDir = 'c:/Users/goodt/MyProgram/psy-study/abnormal_psychology/data/terms/';
const outFile = 'c:/Users/goodt/MyProgram/psy-study/abnormal_psychology/data/terms-data.js';
const categories = ['FOUND','ASSESS','ANXIETY','OBSESS','TRAUMA','MOOD','SCHIZO','PERSON','SUBST','SOMDIS','EATING','SEXUAL','NEURO'];

let output = 'const TERMS_DATA = {};\n';
let totalTerms = 0;

for (const cat of categories) {
  const file = termsDir + cat.toLowerCase() + '.json';
  const data = fs.readFileSync(file, 'utf8');
  const parsed = JSON.parse(data);
  totalTerms += parsed.length;
  output += '\nTERMS_DATA.' + cat + ' = ' + JSON.stringify(parsed, null, 2) + ';\n';
}

fs.writeFileSync(outFile, output, 'utf8');
console.log('Compiled ' + totalTerms + ' terms into terms-data.js');
console.log('File size: ' + Math.round(fs.statSync(outFile).size / 1024) + ' KB');

// Verify
const catCount = (output.match(/TERMS_DATA\.\w+ = \[/g) || []).length;
console.log('TERMS_DATA entries: ' + catCount + '/' + categories.length);
