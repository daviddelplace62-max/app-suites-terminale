const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const saved=new Map(),announcer={}, events={};
const inert={focus(){},scrollIntoView(){},insertAdjacentHTML(){}};
const root={innerHTML:'',hidden:false,addEventListener(n,f){events[n]=f},querySelector(){return inert},querySelectorAll(){return []}};
let opened;
const win={matchMedia(){return {matches:false,addEventListener(){}}},scrollTo(){},addEventListener(){},PC_APP:{open(p,back,mode){opened={p,back,mode}},remove(){}}};
const doc={getElementById(id){return id==='app'?root:id==='announcer'?announcer:inert},querySelector(){return inert},addEventListener(){}};
const ctx={window:win,document:doc,console,localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},FormData:class{constructor(el){this.el=el}get(n){return this.el[n]}},Date,Math};
vm.createContext(ctx);
for(const f of ['lessons.js','variants.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
function click(action,id){events.click({target:{closest(){return {disabled:false,dataset:{action,id}}}}})}
function submit(id,val){events.submit({preventDefault(){},target:{id,answer:String(val),profileName:String(val)}})}
const state=()=>JSON.parse(saved.get('suites-pas-a-pas.v1'));
const person=()=>state().profiles[0];
assert.match(root.innerHTML,/Qui apprend aujourd/);
submit('create-profile-form','Profil Test');assert.match(root.innerHTML,/Profil Test/);
click('pc-math');assert.equal(opened.mode,'math');opened.back();
click('continue');
const lessons=win.SUITES_COURSE.modules.flatMap(m=>m.lessons);
for(const l of lessons){submit('exercise-form',l.exercise.answer);assert.match(root.innerHTML,/Bien joué/);click('next-lesson')}
assert.equal(person().progress.completed.length,25);
click('dashboard');click('review');
const before=root.innerHTML;click('retry-lesson');assert.notEqual(root.innerHTML,before);
const k=person().progress.generations[lessons[0].id]-1;let q=win.TLE_VARIANTS.math(lessons[0].id,k);
submit('exercise-form',(q.answer+1)%3);assert.match(root.innerHTML,/Pas tout à fait/);
submit('exercise-form',q.answer);assert.match(root.innerHTML,/Bien joué/);assert.equal(person().progress.completed.length,25);
click('switch-profile');submit('create-profile-form','Autre');assert.equal(state().profiles[1].progress.completed.length,0);assert.equal(person().progress.completed.length,25);
console.log('PASS : parcours maths 25/25, révision renouvelée, erreur puis correction, profil distinct, lien BAC.');
