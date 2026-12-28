const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root={hidden:false,innerHTML:'',handlers:{},addEventListener(n,f){this.handlers[n]=f},querySelector(){return null}};
const app={hidden:false},store=new Map();
const ctx={window:{scrollTo(){}},document:{createElement(){return root},body:{append(){}},getElementById(){return app}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},FormData:class{constructor(f){this.f=f}get(){return this.f.value}},console};
vm.createContext(ctx);
for(const f of ['variants.js','pc-variants.js','pc-data.js','pc-extra.js','lessons.js','pc.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const chapters=ctx.window.PC_CHAPTERS,{mathBac,pc}=ctx.window.TLE_PC_VARIANTS,{math}=ctx.window.TLE_VARIANTS;
assert.equal(chapters.length,37);assert.equal(new Set(chapters.map(c=>c[0])).size,37);
let cases=0;
for(const m of ctx.window.SUITES_COURSE.modules)for(const l of m.lessons)for(let k=1;k<=250;k++){const a=math(l.id,k);assert(Number.isFinite(a.answer));if(a.type==='choice')assert.equal(new Set(a.options).size,3);cases++}
for(let i=0;i<12;i++)for(let k=1;k<=250;k++){const a=mathBac(i,k);assert.equal(new Set(a.options).size,3);assert(a.answer>=0&&a.answer<3);cases++}
for(const c of chapters){assert.equal(c.length,17);for(let i=0;i<2;i++){let j=7+i*5;for(let k=1;k<=250;k++){const a=pc({id:c[0]+'-'+i,q:c[j],a:c[j+1],u:c[j+2],h:c[j+3],c:c[j+4]},k);assert(Number.isFinite(a.a));assert(a.h&&a.c&&typeof a.u==='string');cases++}}}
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
assert.match(root.innerHTML,/37 \/ 37/);
click('bac');
const extra=['t-acidefaible','t-titrage','t-ordre1','t-equilibre','t-piles','t-newton','t-orbites','t-thermique','t-ondes','t-doppler','t-photo','t-rc'];
for(const a of [0.02,3.7,0.77,0.47,...extra.map(id=>chapters.find(c=>c[0]===id)[8])]){submit(a);assert.match(root.innerHTML,/Bien joué/);click('next')}
assert.match(root.innerHTML,/16 \/ 16/);
click('math');const before=root.innerHTML;click('new');assert.notEqual(root.innerHTML,before);
submit(mathBac(0,2).answer);assert.match(root.innerHTML,/Bien joué/);click('next');
for(let i=1;i<12;i++){submit(mathBac(i,1).answer);assert.match(root.innerHTML,/Bien joué/);click('next')}
assert.match(root.innerHTML,/12 \/ 12/);
click('annals');for(const a of [3/138/.1,10**-2.2,10**-.1,1,0,1,2]){submit(a);assert.match(root.innerHTML,/Bien joué/);click('next')}
assert.match(root.innerHTML,/7 \/ 7/);
click(null,'p-moles');const ch=chapters[0],variantBefore=root.innerHTML;click('new');assert.notEqual(root.innerHTML,variantBefore);
const a=pc({id:ch[0]+'-0',q:ch[7],a:ch[8],u:ch[9]},2);submit(a.a);assert.match(root.innerHTML,/Bien joué/);
click('back');assert.ok(returned&&!app.hidden&&root.hidden);
ctx.window.PC_APP.open({id:'other',name:'Autre'},()=>{},'skills');assert.match(root.innerHTML,/0 \/ 37/);
ctx.window.PC_APP.open({id:'i',name:'Isis'},()=>{},'skills');assert.match(root.innerHTML,/37 \/ 37/);
ctx.window.PC_APP.remove('i');ctx.window.PC_APP.open({id:'i',name:'Isis'},()=>{},'skills');assert.match(root.innerHTML,/0 \/ 37/);
console.log('PASS : '+cases+' cas générés contrôlés ; 37 chapitres, 74 calculs, 16 BAC PC, 12 QCM suites, 7 annales, relance, profils et sauvegarde.');
