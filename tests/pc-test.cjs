// Test déterministe du contenu et des événements du nouveau module (sans navigateur).
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const vm=require('node:vm');
const root={hidden:false,innerHTML:'',handlers:{},addEventListener(n,f){this.handlers[n]=f},querySelector(){return null}};
const app={hidden:false};
const store=new Map();
const ctx={window:{scrollTo(){}},document:{createElement(){return root},body:{append(){}},getElementById(){return app}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},FormData:class{constructor(f){this.f=f}get(){return this.f.value}},console};
vm.createContext(ctx);
for(const f of ['pc-data.js','pc.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const chapters=ctx.window.PC_CHAPTERS;
assert.equal(chapters.length,22);assert.equal(new Set(chapters.map(c=>c[0])).size,22);
for(const c of chapters){assert.equal(c.length,17);assert.ok(['Première','Terminale'].includes(c[1]));for(const i of [8,13])assert.ok(Number.isFinite(c[i]));}
function click(action,chapter){root.handlers.click({target:{closest(){return {disabled:false,dataset:chapter?{chapter}:{pc:action}}}}})}
function submit(value){root.handlers.submit({preventDefault(){},target:{id:'pc-form',value:String(value)}})}
let returned=false;
ctx.window.PC_APP.open({id:'i',name:'Isis'},()=>returned=true,'Première');
assert.ok(app.hidden&&!root.hidden);assert.match(root.innerHTML,/Première/);
for(const c of chapters){
  click(null,c[0]);submit('nonsense');assert.match(root.innerHTML,/Saisis un nombre/);
  submit(0);assert.match(root.innerHTML,/Pas encore/);
  submit(c[8]);assert.match(root.innerHTML,/Bien joué/);click('next');
  submit(c[13]);assert.match(root.innerHTML,/Bien joué/);click('next');
}
assert.match(root.innerHTML,/22 \/ 22/);
click('bac');for(const a of [0.02,3.7,0.77,0.47]){submit(a);assert.match(root.innerHTML,/Bien joué/);click('next')}
assert.match(root.innerHTML,/4 \/ 4/);
click('back');assert.ok(returned&&!app.hidden&&root.hidden);
ctx.window.PC_APP.open({id:'other',name:'Autre'},()=>{},'skills');assert.match(root.innerHTML,/0 \/ 22/);
ctx.window.PC_APP.open({id:'i',name:'Isis'},()=>{},'skills');assert.match(root.innerHTML,/22 \/ 22/);
ctx.window.PC_APP.remove('i');ctx.window.PC_APP.open({id:'i',name:'Isis'},()=>{},'skills');assert.match(root.innerHTML,/0 \/ 22/);
console.log('PASS : 22 chapitres, 44 calculs, 4 questions BAC, erreurs, indices, progression, profil isolé, retour et suppression.');
