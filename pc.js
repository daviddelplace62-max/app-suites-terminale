(() => {
  'use strict';
  const chapters = window.PC_CHAPTERS;
  const key = 'app-tle.pc.v2';
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root = document.createElement('div');
  root.id = 'pc-app'; root.hidden = true; document.body.append(root);
  let profile, back, data, mode, topic, step, feedback, answer, storageWarning, activeQ;
  const V=window.TLE_PC_VARIANTS;
  const exam = [
    {id:'bac-dilution', ref:'p-dilution', q:'Analyse fictive : un laboratoire dilue 10 mL d’une solution de concentration 0,30 mol/L à 150 mL. Calculer la concentration finale.', a:0.02,u:'mol/L',h:'Conserver C×V : isoler la concentration finale.',c:'0,30×10/150 = 0,020 mol/L.'},
    {id:'bac-ph', ref:'t-acides', q:'Une solution aqueuse de référence a [H₃O⁺]=2,0×10⁻⁴ mol/L. Calculer son pH à 0,01 près.',a:3.70,u:'',h:'Utiliser −log₁₀(2×10⁻⁴).',c:'−log₁₀(2×10⁻⁴)≈3,70.'},
    {id:'bac-son', ref:'p-ondes', q:'Échographie simulée : dans un milieu de célérité 1540 m/s, un signal ultrasonore a une fréquence de 2 MHz. Calculer λ en mm.',a:0.77,u:'mm',h:'Convertir MHz en Hz puis appliquer λ=v/f ; convertir m en mm.',c:'1540/(2×10⁶)=0,00077 m=0,77 mm.'},
    {id:'bac-capteur', ref:'t-rc', q:'Un dispositif fictif a R=47 kΩ et C=10 µF. Calculer la constante de temps.',a:0.47,u:'s',h:'Convertir kΩ en Ω et µF en F ; multiplier.',c:'47000×0,000010=0,47 s.'}
  ];
  // 4 situations originales + 12 questions Terminale, chacune variant à chaque relance.
  const examExtra=['t-acidefaible','t-titrage','t-ordre1','t-equilibre','t-piles','t-newton','t-orbites','t-thermique','t-ondes','t-doppler','t-photo','t-rc'];
  for(const id of examExtra){const c=chapters.find(c=>c[0]===id);if(c){const q=question(c,0);exam.push({...q,id:'exam-'+id})}}
  const annals=[
    {id:'ann-pc-1',ref:'p-moles',q:'Bac 2026, sujet 26-PYCJ2AN1, exercice 3, Q2. À partir du sujet ouvert ci-dessous : déterminer la concentration apportée en ions carbonate (mol/L). Donner 3 chiffres significatifs.',a:3/138/0.1,u:'mol/L',h:'n=m/M puis C=n/V ; une mole de K₂CO₃ fournit une mole de CO₃²⁻.',c:'3,0/(138,0×0,1000)=0,217 mol/L.',source:'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-physique-chimie-jour-2-517058.pdf#page=8'},
    {id:'ann-pc-2',ref:'t-acides',q:'Même annale, Q4. En utilisant pH=11,8 à 25 °C, déterminer [HO⁻].',a:10**(-2.2),u:'mol/L',h:'pOH=14−pH ; [HO⁻]=10⁻ᵖᴼᴴ.',c:'pOH=2,2 ; [HO⁻]≈6,31×10⁻³ mol/L.',source:'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-physique-chimie-jour-2-517058.pdf#page=8'},
    {id:'ann-pc-3',ref:'t-acidefaible',q:'Bac 2026, sujet 26-PYCJ2AG1, Q5 (pH 7,4 ; pKa 7,5). Déterminer le rapport [ClO⁻]/[HClO] à l’équilibre.',a:10**(-0.1),u:'',h:'Le rapport vaut 10^(pH−pKa).',c:'10^(7,4−7,5)≈0,794.',source:'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-physique-chimie-jour-2-517934.pdf#page=12'},
    {id:'ann-math-0',ref:'math',type:'choice',prompt:'Épreuve anticipée 2026, exercice 1, affirmation 3 : wₙ=(n+4)/3. Identifier le premier terme et la raison.',options:['4 et 1/3','4/3 et 1/3','4/3 et 3'],answer:1,hint:'Évaluer w₀ puis wₙ₊₁−wₙ.',explanation:'w₀=4/3 et wₙ₊₁−wₙ=1/3.',source:'https://www.education.gouv.fr/sites/default/files/document/baccalaur-at-technologique-2026-math-matiques---preuve-anticip-e-517094.pdf#page=4'},
    {id:'ann-math-1',ref:'math',type:'choice',prompt:'Bac spécialité 2025, exercice 2 A. Le sujet donne u₀=30 et uₙ₊₁=uₙ/2+10. Calculer u₂.',options:['22,5','25','35'],answer:0,hint:'Calculer u₁ avant u₂.',explanation:'u₁=25 ; u₂=25/2+10=22,5.',source:'https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-g-n-ral-2025-math-matiques-440781.pdf#page=4'},
    {id:'ann-math-2',ref:'math',type:'choice',prompt:'Même annale, exercice 2 A. Pour vₙ=uₙ−20, identifier le terme initial et la raison.',options:['30 et 0,5','10 et 0,5','20 et 2'],answer:1,hint:'v₀=u₀−20. Substituer uₙ=vₙ+20.',explanation:'v₀=10 ; vₙ₊₁=vₙ/2.',source:'https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-g-n-ral-2025-math-matiques-440781.pdf#page=4'},
    {id:'ann-math-3',ref:'math',type:'choice',prompt:'Bac 2026, exercice 1 (probabilités). Pour la suite auxiliaire uₙ=pₙ−5/8 avec p₁=1/2, déterminer u₁.',options:['1/8','5/8','−1/8'],answer:2,hint:'Mettre 1/2 au dénominateur 8.',explanation:'4/8−5/8=−1/8.',source:'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-mathematiques-jour-1-517442.pdf#page=2'}
  ];
  function readAll(){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
  function save(){try{const all=readAll();all[profile.id]=data;localStorage.setItem(key,JSON.stringify(all));storageWarning=false}catch{storageWarning=true}}
  function get(id){return data.results[id]||{tries:0,correct:false,errors:0}}
  function question(c,i){const j=7+i*5;return {id:c[0]+'-'+i,ref:c[0],q:c[j],a:c[j+1],u:c[j+2],h:c[j+3],c:c[j+4]}}
  const chapterDone=c=>[0,1].every(i=>get(question(c,i).id).correct);
  const titleOf=id=>chapters.find(c=>c[0]===id)?.[3]||id;
  function reset(){step=0;feedback=null;answer='';activeQ=null}
  function nextQuestion(){
    const base=mode==='annals'?annals[step]:mode==='math'?{id:'math-'+step}:mode==='bac'?exam[step]:question(topic,step);
    const gen=data.generations[base.id]||0;
    data.generations[base.id]=gen+1;save();
    activeQ=mode==='annals'?base:mode==='math'?V.mathBac(step,gen+1):gen===0?base:V.pc(base.id.startsWith('exam-')?{...base,id:base.ref+'-0'}:base,gen);
    if(mode==='bac')activeQ.id=base.id;
  }
  function isExercise(){return ['lesson','bac','math','annals'].includes(mode)}
  function show(next){mode=next;topic=null;reset();if(isExercise())nextQuestion();render();root.querySelector('h1')?.focus();window.scrollTo(0,0)}
  function open(c){topic=c;mode='lesson';reset();nextQuestion();render();root.querySelector('h1')?.focus();window.scrollTo(0,0)}
  function render(){
    const total=chapters.filter(chapterDone).length;
    const nav='<nav class="pc-nav" aria-label="Matières"><button data-pc="back">← Suites</button><button data-pc="Première">Première</button><button data-pc="Terminale">Terminale</button><button data-pc="bac">BAC physique-chimie</button><button data-pc="math">BAC suites A/B/C</button><button data-pc="annals">Annales officielles</button><button data-pc="skills">Mes compétences</button></nav>';
    let body;
    if(mode==='lesson')body='<p class="pc-kicker">'+esc(topic[1]+' · '+topic[2])+'</p><h1 tabindex="-1">'+esc(topic[3])+'</h1><article class="pc-card"><h2>Comprendre</h2><p>'+esc(topic[4])+'</p><div class="pc-formula">'+esc(topic[5])+'</div><h3>Exemple expliqué</h3><p>'+esc(topic[6])+'</p></article>'+exercise(activeQ,2);
    else if(mode==='bac')body='<h1 tabindex="-1">Je passe mon BAC</h1><p>Entraînement original de type bac, seize questions indépendantes. Les situations médicales sont fictives et servent uniquement à apprendre.</p><article class="pc-card"><h2>Annales authentiques</h2><p>Consulte les sujets officiels à leur source, ou choisis Annales officielles pour les questions ciblées corrigées.</p><a href="https://www.education.gouv.fr/brevet-bac-et-cap-les-sujets-des-examens-2026-504911" target="_blank" rel="noopener noreferrer">Sujets officiels du bac 2026 · Éducation nationale ↗</a></article>'+exercise(activeQ,exam.length);
    else if(mode==='annals')body='<h1 tabindex="-1">Annales officielles · Questions ciblées</h1><p>Ouvre le sujet pour consulter le contexte, puis réponds ici. Les données restent celles de l’annale ; les formulations et corrections sont propres à cette application. Pour de nouvelles valeurs, utilise BAC suites ou BAC physique-chimie.</p><article class="pc-card"><a href="'+esc(activeQ.source)+'" target="_blank" rel="noopener noreferrer">Ouvrir le sujet officiel correspondant ↗</a></article>'+exercise(activeQ,annals.length);
    else if(mode==='math')body='<h1 tabindex="-1">Je passe mon BAC · Suites</h1><p>12 QCM A/B/C : suites arithmétiques, géométriques et arithmético-géométriques. Chaque lancement génère de nouvelles données et décale les réponses. Les exercices sont des adaptations originales de méthodes évaluées dans les annales, non des copies de sujets.</p><article class="pc-card"><h2>Annales de référence</h2>'+V.sources.map(src=>'<p><a href="'+esc(src[1])+'" target="_blank" rel="noopener noreferrer">'+esc(src[0])+' ↗</a></p>').join('')+'</article>'+exercise(activeQ,12);
    else if(mode==='skills'){
      const misses=chapters.map(c=>({c,errors:[0,1].reduce((n,i)=>n+get(question(c,i).id).errors,0)+exam.filter(e=>e.ref===c[0]).reduce((n,e)=>n+get(e.id).errors,0)})).filter(x=>x.errors).sort((a,b)=>b.errors-a.errors);
      body='<h1 tabindex="-1">Mes compétences</h1><p>'+total+' / '+chapters.length+' micro-chapitres validés · '+exam.filter(e=>get(e.id).correct).length+' / '+exam.length+' questions BAC PC réussies. · '+Array.from({length:12},(_,i)=>get('math-'+i).correct).filter(Boolean).length+' / 12 QCM Suites réussis · '+annals.filter(q=>get(q.id).correct).length+' / '+annals.length+' questions d’annales réussies.</p><article class="pc-card"><h2>Notions à consolider</h2><p>Classées par erreurs constatées, même après réussite.</p>'+(misses.length?misses.map(x=>'<button class="pc-list" data-chapter="'+x.c[0]+'">'+esc(x.c[3])+' · '+x.errors+' erreur(s) →</button>').join(''):'<p>Aucune erreur enregistrée. Commence un exercice pour obtenir un bilan.</p>')+'</article><button data-pc="export">Exporter mon suivi physique-chimie</button>';
    }else{
      const items=chapters.filter(c=>c[1]===mode);
      body='<h1 tabindex="-1">Physique-chimie · '+esc(mode)+'</h1><p>'+items.filter(chapterDone).length+' / '+items.length+' micro-chapitres validés. Choisis une notion à étudier ou à revoir.</p><div class="pc-grid">'+items.map(c=>'<button class="pc-card pc-chapter" data-chapter="'+c[0]+'"><span class="pc-kicker">'+esc(c[2])+'</span><strong>'+esc(c[3])+'</strong><span>'+ (chapterDone(c)?'✓ Validé': 'Ouvrir le cours →')+'</span></button>').join('')+'</div>';
    }
    root.innerHTML='<header class="pc-header"><strong>App’ Tle Suite + Physique/Chimie</strong><span>'+esc(profile.name)+' · V2.1</span></header>'+nav+'<main class="pc-main">'+(storageWarning?'<p role="alert">Stockage indisponible : suivi temporaire.</p>':'')+body+'</main>';
  }
  function exercise(q,count){
    const done=feedback?.correct, choice=q.type==='choice';
    const prompt=choice?q.prompt:q.q;
    const field=choice?'<fieldset class="pc-choices"><legend>Choisis A, B ou C</legend>'+q.options.map((o,i)=>'<label><input type="radio" name="answer" value="'+i+'" '+(String(i)===answer?'checked':'')+' '+(done?'disabled':'')+' required><b>'+String.fromCharCode(65+i)+'.</b> '+esc(o)+'</label>').join('')+'</fieldset>':'<label for="pc-answer">Ta réponse '+esc(q.u)+'</label><input id="pc-answer" name="answer" type="text" inputmode="text" autocomplete="off" placeholder="Ex. 0,25 ou 2,5e-1" value="'+esc(answer)+'" '+(done?'disabled':'')+' required>';
    return '<article class="pc-card"><p class="pc-kicker">Exercice '+(step+1)+' / '+count+'</p><h2>À toi de jouer</h2><p>'+esc(prompt)+'</p><form id="pc-form"><div class="pc-inputrow">'+field+'<button type="submit" '+(done?'disabled':'')+'>Vérifier</button></div></form>'+(feedback?'<div role="status" class="pc-feedback '+(done?'ok':'wrong')+'">'+esc(feedback.text)+'</div>':'')+(done?'<button data-pc="next">'+(step+1===count?'Terminer':'Étape suivante →')+'</button>':'<button data-pc="hint">Un indice</button>')+(mode==='annals'?' <button data-pc="math">Variantes suites</button> <button data-pc="bac">Variantes PC</button>':' <button data-pc="new">Nouvel exercice</button>')+(mode==='bac'&&feedback&&!done?'<button data-chapter="'+q.ref+'">Revoir : '+esc(titleOf(q.ref))+'</button>':'')+'</article>';
  }
  function current(){return activeQ}
  root.addEventListener('input',e=>{if(e.target.name==='answer')answer=e.target.value});
  root.addEventListener('submit',e=>{
    if(e.target.id!=='pc-form')return;e.preventDefault();
    const q=current();answer=String(new FormData(e.target).get('answer')||'');
    const choice=q.type==='choice';
    const normalized=answer.trim().replace(',','.').replace(/\s/g,'').replace(/×10\^/g,'e');
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)||!Number.isFinite(Number(normalized))){feedback={correct:false,text:'Saisis un nombre, avec une virgule ou une notation scientifique (ex. 2e-3).'};render();return}
    const value=Number(normalized),tolerance=q.id==='bac-ph'?0.005001:Math.max(Math.abs(q.a)*0.005,Number.MIN_VALUE);
    const correct=choice?value===q.answer:Math.abs(value-q.a)<=tolerance,prev=get(q.id);
    const hint=choice?q.hint:q.h, explanation=choice?q.explanation:q.c;
    data.results[q.id]={tries:prev.tries+1,errors:prev.errors+(correct?0:1),correct:prev.correct||correct};save();
    feedback={correct,text:correct?'Bien joué ! '+explanation:prev.errors===0?'Pas encore. Indice : '+hint:'Reprenons la méthode : '+hint+' · '+(mode==='lesson'?topic[5]:mode==='math'||q.ref==='math'?'Repère le terme initial, la raison et le nombre de passages.':'Revois le cours associé.')};render();
    if(correct)root.querySelector('[data-pc=next]')?.focus();else root.querySelector('#pc-answer')?.focus();
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.chapter){open(chapters.find(c=>c[0]===b.dataset.chapter));return}
    const a=b.dataset.pc;
    if(a==='back'){root.hidden=true;root.innerHTML='';document.getElementById('app').hidden=false;back();return}
    if(a==='hint'){feedback={correct:false,text:'Indice : '+(current().hint||current().h)};render();return}
    if(a==='new'){feedback=null;answer='';nextQuestion();render();return}
    if(a==='next'&&feedback?.correct){const count=mode==='annals'?annals.length:mode==='math'?12:mode==='bac'?exam.length:2;if(step+1>=count){show('skills')}else{step++;feedback=null;answer='';nextQuestion();render();root.querySelector('#pc-answer')?.focus()}return}
    if(a==='export'){const blob=new Blob([JSON.stringify({name:profile.name,results:data.results},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='app-tle-physique-chimie.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
    if(['Première','Terminale','bac','math','annals','skills'].includes(a))show(a);
  });
  window.PC_APP={open(person,onBack,start){profile=person;back=onBack;data=readAll()[person.id]||{results:{}};data.generations=data.generations||{};storageWarning=false;document.getElementById('app').hidden=true;root.hidden=false;document.title='App’ Tle Suite + Physique/Chimie';show(start||'Terminale')},remove(id){try{const all=readAll();delete all[id];localStorage.setItem(key,JSON.stringify(all))}catch{}}};
})();
