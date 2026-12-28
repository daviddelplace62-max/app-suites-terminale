(() => {
  'use strict';
  const chapters = window.PC_CHAPTERS;
  const key = 'app-tle.pc.v2';
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root = document.createElement('div');
  root.id = 'pc-app'; root.hidden = true; document.body.append(root);
  let profile, back, data, mode, topic, step, feedback, answer, storageWarning;
  const exam = [
    {id:'bac-dilution', ref:'p-dilution', q:'Analyse fictive : un laboratoire dilue 10 mL d’une solution de concentration 0,30 mol/L à 150 mL. Calculer la concentration finale.', a:0.02,u:'mol/L',h:'Conserver C×V : isoler la concentration finale.',c:'0,30×10/150 = 0,020 mol/L.'},
    {id:'bac-ph', ref:'t-acides', q:'Une solution aqueuse de référence a [H₃O⁺]=2,0×10⁻⁴ mol/L. Calculer son pH à 0,01 près.',a:3.70,u:'',h:'Utiliser −log₁₀(2×10⁻⁴).',c:'−log₁₀(2×10⁻⁴)≈3,70.'},
    {id:'bac-son', ref:'p-ondes', q:'Échographie simulée : dans un milieu de célérité 1540 m/s, un signal ultrasonore a une fréquence de 2 MHz. Calculer λ en mm.',a:0.77,u:'mm',h:'Convertir MHz en Hz puis appliquer λ=v/f ; convertir m en mm.',c:'1540/(2×10⁶)=0,00077 m=0,77 mm.'},
    {id:'bac-capteur', ref:'t-rc', q:'Un dispositif fictif a R=47 kΩ et C=10 µF. Calculer la constante de temps.',a:0.47,u:'s',h:'Convertir kΩ en Ω et µF en F ; multiplier.',c:'47000×0,000010=0,47 s.'}
  ];
  function readAll(){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
  function save(){try{const all=readAll();all[profile.id]=data;localStorage.setItem(key,JSON.stringify(all));storageWarning=false}catch{storageWarning=true}}
  function get(id){return data.results[id]||{tries:0,correct:false,errors:0}}
  function question(c,i){const j=7+i*5;return {id:c[0]+'-'+i,ref:c[0],q:c[j],a:c[j+1],u:c[j+2],h:c[j+3],c:c[j+4]}}
  const chapterDone=c=>[0,1].every(i=>get(question(c,i).id).correct);
  const titleOf=id=>chapters.find(c=>c[0]===id)?.[3]||id;
  function reset(){step=0;feedback=null;answer=''}
  function show(next){mode=next;topic=null;reset();render();root.querySelector('h1')?.focus();window.scrollTo(0,0)}
  function open(c){topic=c;mode='lesson';reset();render();root.querySelector('h1')?.focus();window.scrollTo(0,0)}
  function render(){
    const total=chapters.filter(chapterDone).length;
    const nav='<nav class="pc-nav" aria-label="Matières"><button data-pc="back">← Suites</button><button data-pc="Première">Première</button><button data-pc="Terminale">Terminale</button><button data-pc="bac">Je passe mon BAC</button><button data-pc="skills">Mes compétences</button></nav>';
    let body;
    if(mode==='lesson')body='<p class="pc-kicker">'+esc(topic[1]+' · '+topic[2])+'</p><h1 tabindex="-1">'+esc(topic[3])+'</h1><article class="pc-card"><h2>Comprendre</h2><p>'+esc(topic[4])+'</p><div class="pc-formula">'+esc(topic[5])+'</div><h3>Exemple expliqué</h3><p>'+esc(topic[6])+'</p></article>'+exercise(question(topic,step),2);
    else if(mode==='bac')body='<h1 tabindex="-1">Je passe mon BAC</h1><p>Entraînement original de type bac, quatre questions indépendantes. Les situations médicales sont fictives et servent uniquement à apprendre.</p><article class="pc-card"><h2>Annales authentiques</h2><p>Consulte les sujets officiels à leur source. La correction interactive de ces annales n’est pas encore intégrée.</p><a href="https://www.education.gouv.fr/brevet-bac-et-cap-les-sujets-des-examens-2026-504911" target="_blank" rel="noopener noreferrer">Sujets officiels du bac 2026 · Éducation nationale ↗</a></article>'+exercise(exam[step],exam.length);
    else if(mode==='skills'){
      const misses=chapters.map(c=>({c,errors:[0,1].reduce((n,i)=>n+get(question(c,i).id).errors,0)+exam.filter(e=>e.ref===c[0]).reduce((n,e)=>n+get(e.id).errors,0)})).filter(x=>x.errors).sort((a,b)=>b.errors-a.errors);
      body='<h1 tabindex="-1">Mes compétences</h1><p>'+total+' / '+chapters.length+' micro-chapitres validés · '+exam.filter(e=>get(e.id).correct).length+' / '+exam.length+' questions BAC réussies.</p><article class="pc-card"><h2>Notions à consolider</h2><p>Classées par erreurs constatées, même après réussite.</p>'+(misses.length?misses.map(x=>'<button class="pc-list" data-chapter="'+x.c[0]+'">'+esc(x.c[3])+' · '+x.errors+' erreur(s) →</button>').join(''):'<p>Aucune erreur enregistrée. Commence un exercice pour obtenir un bilan.</p>')+'</article><button data-pc="export">Exporter mon suivi physique-chimie</button>';
    }else{
      const items=chapters.filter(c=>c[1]===mode);
      body='<h1 tabindex="-1">Physique-chimie · '+esc(mode)+'</h1><p>'+items.filter(chapterDone).length+' / '+items.length+' micro-chapitres validés. Choisis une notion à étudier ou à revoir.</p><div class="pc-grid">'+items.map(c=>'<button class="pc-card pc-chapter" data-chapter="'+c[0]+'"><span class="pc-kicker">'+esc(c[2])+'</span><strong>'+esc(c[3])+'</strong><span>'+ (chapterDone(c)?'✓ Validé': 'Ouvrir le cours →')+'</span></button>').join('')+'</div>';
    }
    root.innerHTML='<header class="pc-header"><strong>App’ Tle Suite + Physique/Chimie</strong><span>'+esc(profile.name)+' · V2 alpha</span></header>'+nav+'<main class="pc-main">'+(storageWarning?'<p role="alert">Stockage indisponible : suivi temporaire.</p>':'')+body+'</main>';
  }
  function exercise(q,count){
    const done=feedback?.correct;
    return '<article class="pc-card"><p class="pc-kicker">Exercice '+(step+1)+' / '+count+'</p><h2>À toi de jouer</h2><p>'+esc(q.q)+'</p><form id="pc-form"><label for="pc-answer">Ta réponse '+esc(q.u)+'</label><div class="pc-inputrow"><input id="pc-answer" name="answer" type="text" inputmode="text" autocomplete="off" placeholder="Ex. 0,25 ou 2,5e-1" value="'+esc(answer)+'" '+(done?'disabled':'')+' required><button type="submit" '+(done?'disabled':'')+'>Vérifier</button></div></form>'+(feedback?'<div role="status" class="pc-feedback '+(done?'ok':'wrong')+'">'+esc(feedback.text)+'</div>':'')+(done?'<button data-pc="next">'+(step+1===count?'Terminer':'Étape suivante →')+'</button>':'<button data-pc="hint">Un indice</button>')+(mode==='bac'&&feedback&&!done?'<button data-chapter="'+q.ref+'">Revoir : '+esc(titleOf(q.ref))+'</button>':'')+'</article>';
  }
  function current(){return mode==='bac'?exam[step]:question(topic,step)}
  root.addEventListener('input',e=>{if(e.target.id==='pc-answer')answer=e.target.value});
  root.addEventListener('submit',e=>{
    if(e.target.id!=='pc-form')return;e.preventDefault();
    const q=current();answer=String(new FormData(e.target).get('answer')||'');
    const normalized=answer.trim().replace(',','.').replace(/\s/g,'').replace(/×10\^/g,'e');
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)||!Number.isFinite(Number(normalized))){feedback={correct:false,text:'Saisis un nombre, avec une virgule ou une notation scientifique (ex. 2e-3).'};render();return}
    const value=Number(normalized),tolerance=Math.max(Math.abs(q.a)*0.005,Number.MIN_VALUE);
    const correct=Math.abs(value-q.a)<=tolerance,prev=get(q.id);
    data.results[q.id]={tries:prev.tries+1,errors:prev.errors+(correct?0:1),correct:prev.correct||correct};save();
    feedback={correct,text:correct?'Bien joué ! '+q.c:prev.errors===0?'Pas encore. Indice : '+q.h:'Reprenons la méthode : '+q.h+' · '+(mode==='lesson'?topic[5]:'Revois le cours associé.')};render();
    if(correct)root.querySelector('[data-pc=next]')?.focus();else root.querySelector('#pc-answer')?.focus();
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.chapter){open(chapters.find(c=>c[0]===b.dataset.chapter));return}
    const a=b.dataset.pc;
    if(a==='back'){root.hidden=true;root.innerHTML='';document.getElementById('app').hidden=false;back();return}
    if(a==='hint'){feedback={correct:false,text:'Indice : '+current().h};render();return}
    if(a==='next'&&feedback?.correct){const count=mode==='bac'?exam.length:2;if(step+1>=count){show('skills')}else{step++;feedback=null;answer='';render();root.querySelector('#pc-answer')?.focus()}return}
    if(a==='export'){const blob=new Blob([JSON.stringify({name:profile.name,results:data.results},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='app-tle-physique-chimie.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
    if(['Première','Terminale','bac','skills'].includes(a))show(a);
  });
  window.PC_APP={open(person,onBack,start){profile=person;back=onBack;data=readAll()[person.id]||{results:{}};storageWarning=false;document.getElementById('app').hidden=true;root.hidden=false;document.title='App’ Tle Suite + Physique/Chimie';show(start||'Terminale')},remove(id){try{const all=readAll();delete all[id];localStorage.setItem(key,JSON.stringify(all))}catch{}}};
})();
