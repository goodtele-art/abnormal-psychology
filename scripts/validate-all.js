const fs = require('fs');
const path = 'c:/Users/goodt/MyProgram/psy-study/abnormal_psychology/data/terms/';
const validCats = ['FOUND','ASSESS','ANXIETY','OBSESS','TRAUMA','MOOD','SCHIZO','PERSON','SUBST','SOMDIS','EATING','SEXUAL','NEURO'];
const catNames = {
  FOUND:'이상심리학 기초와 모형 (Foundations and Models)',
  ASSESS:'평가와 진단분류 (Assessment and Classification)',
  ANXIETY:'불안장애 (Anxiety Disorders)',
  OBSESS:'강박 및 관련 장애 (OCD and Related Disorders)',
  TRAUMA:'외상 및 스트레스 관련 장애 (Trauma and Stressor-Related Disorders)',
  MOOD:'우울장애와 양극성 장애 (Mood Disorders)',
  SCHIZO:'조현병 스펙트럼 장애 (Schizophrenia Spectrum)',
  PERSON:'성격장애 (Personality Disorders)',
  SUBST:'물질관련 및 중독 장애 (Substance and Addictive Disorders)',
  SOMDIS:'신체증상 및 해리장애 (Somatic and Dissociative Disorders)',
  EATING:'섭식장애 (Eating Disorders)',
  SEXUAL:'성관련 및 충동조절 장애 (Sexual and Impulse-Control Disorders)',
  NEURO:'신경발달 및 신경인지장애 (Neurodevelopmental and Neurocognitive Disorders)'
};

let allTerms = [];
let allIds = new Set();
let fails = [];
let stats = {total:0, subTypes:0, relatedRefs:0, researchers:0};
let catStats = {};

for (const cat of validCats) {
  const file = path + cat.toLowerCase() + '.json';
  let data;
  try { data = JSON.parse(fs.readFileSync(file,'utf8')); } catch(e) { fails.push('12-JSON: '+cat+' invalid - '+e.message); continue; }
  if (!Array.isArray(data)) { fails.push('12-JSON: '+cat+' not array'); continue; }
  catStats[cat] = data.length;
  stats.total += data.length;

  for (const t of data) {
    const required = ['id','terminology','terminology_ko','terminology_en','category','category_name','definition','definition_en','significance','key_researchers','related_concepts','sub_types','quiz_hints'];
    for (const f of required) { if (!(f in t)) fails.push('1-Schema: '+(t.id||'?')+' missing '+f); }
    if (t.quiz_hints) {
      for (const qf of ['mnemonic','differential','key_point','common_mistake']) {
        if (!(qf in t.quiz_hints)) fails.push('1-Schema: '+t.id+' quiz_hints missing '+qf);
      }
    }
    if (!/^[A-Z]+_[A-Za-z0-9]+_\d{3}$/.test(t.id)) fails.push('2-ID: '+t.id);
    if (t.id && !t.id.startsWith(t.category+'_')) fails.push('2-ID prefix: '+t.id+' vs '+t.category);
    if (!validCats.includes(t.category)) fails.push('3-Cat: '+t.id+' invalid '+t.category);
    if (allIds.has(t.id)) fails.push('5-Dup: '+t.id);
    allIds.add(t.id);
    for (const f of ['terminology','terminology_ko','terminology_en','definition','definition_en','significance']) {
      if (t[f]==='') fails.push('6-Empty: '+t.id+'.'+f);
    }
    if (t.quiz_hints) {
      for (const qf of ['differential','key_point','common_mistake']) {
        if (t.quiz_hints[qf]==='') fails.push('6-Empty: '+t.id+'.quiz_hints.'+qf);
      }
    }
    if (t.terminology && !/\(/.test(t.terminology)) fails.push('7-Format: '+t.id);
    if (!Array.isArray(t.key_researchers)||t.key_researchers.length<1) fails.push('8-Researchers: '+t.id);
    else stats.researchers += t.key_researchers.length;
    if (!Array.isArray(t.related_concepts)||t.related_concepts.length<1) fails.push('9-Related: '+t.id+' empty');
    else stats.relatedRefs += t.related_concepts.length;
    if (!Array.isArray(t.sub_types)) fails.push('10-SubTypes: '+t.id);
    else if (t.sub_types.length>0) stats.subTypes++;
    if (t.definition && t.definition.length<20) fails.push('11-DefLen: '+t.id+' ko='+t.definition.length);
    if (t.definition_en && t.definition_en.length<20) fails.push('11-DefLen: '+t.id+' en='+t.definition_en.length);
    allTerms.push(t);
  }
}

let catNameFails = [];
for (const t of allTerms) {
  if (catNames[t.category] && t.category_name !== catNames[t.category]) {
    catNameFails.push(t.id + ': "' + t.category_name + '" != "' + catNames[t.category] + '"');
  }
}
if (catNameFails.length>0) fails.push('4-CatName: '+catNameFails.length+' mismatches');

let validRefCount = 0, totalRefCount = 0;
for (const t of allTerms) {
  if (t.related_concepts) {
    for (const rc of t.related_concepts) {
      totalRefCount++;
      if (allIds.has(rc.id)) validRefCount++;
    }
  }
}

console.log('=== VALIDATION RESULTS ===\n');
console.log('Category Stats:');
for (const c of validCats) console.log('  '+c+': '+(catStats[c]||0)+' terms');
console.log('\nTotal: '+stats.total+' terms');
console.log('sub_types present: '+stats.subTypes);
console.log('related_concepts refs: '+stats.relatedRefs);
console.log('key_researchers total: '+stats.researchers);
console.log('Cross-ref valid: '+validRefCount+'/'+totalRefCount+' ('+Math.round(validRefCount/totalRefCount*100)+'%)\n');

if (fails.length===0) {
  console.log('RESULT: 12/12 PASS');
} else {
  console.log('FAILS ('+fails.length+'):');
  fails.slice(0,30).forEach(f=>console.log('  FAIL: '+f));
  if (fails.length>30) console.log('  ... and '+(fails.length-30)+' more');
}
