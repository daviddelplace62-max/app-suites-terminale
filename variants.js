/* Générateurs indépendants, 100 % locaux. Une série de variantes par notion. */
(() => {
 const fmt=n=>String(Number(n.toPrecision(10))).replace('.',',');
 const num=(prompt,answer,hint,explanation)=>({type:'number',prompt,answer,hint,explanation,tolerance:Math.max(Math.abs(answer)*1e-8,1e-12)});
 const qcm=(prompt,correct,distractors,hint,explanation,k)=>{
   const choices=[String(correct),...distractors.map(String)].filter((x,i,a)=>a.indexOf(x)===i);
   if(choices.length!==3)throw Error('QCM ambigu '+prompt);
   const shift=k%3,options=choices.slice(shift).concat(choices.slice(0,shift));
   return {type:'choice',prompt,options,answer:options.indexOf(String(correct)),hint,explanation}
 };
 function math(id,k) {
  const x=2+k%17,r=2+k%7,n=2+k%5,p=1+k%3,a=x+r*n,q=2+k%3;
  const N=(s,v,h,e)=>num(s,v,h,e),C=(s,v,d,h,e)=>qcm(s,v,d,h,e,k);
  switch(id){
   case 'm1l1':return C('u₀='+x+', u₁='+ (x+r)+', u₂='+ (x+2*r)+', u₃='+ (x+3*r)+'. Quel est u₂ ?',x+2*r,[x+r,x+3*r],'Compter depuis le rang zéro.','u₂ est le troisième terme.');
   case 'm1l2':return N('uₙ='+r+'n + '+x+'. Calculer u'+n+' (rang '+n+').',a,'Remplacer n par le rang demandé.',r+'×'+n+'+'+x+'='+a);
   case 'm1l3':return N('u₀='+x+' et uₙ₊₁=uₙ+'+r+'. Calculer le terme de rang '+n+'.',a,'Ajouter r à chaque passage.',x+'+'+n+'×'+r+'='+a);
   case 'm1l4':{let d=k%2?r:-r;return C('uₙ₊₁−uₙ='+d+' pour tout n. La suite est…',d>0?'Strictement croissante':'Strictement décroissante',[d>0?'Strictement décroissante':'Strictement croissante','Constante'],'Regarder le signe de la différence.','La différence '+d+' a un signe constant.')}
   case 'm1l5':return C('Un stock initial de '+x+' augmente de '+r+' objets par jour. Quelle récurrence ?','uₙ₊₁=uₙ+'+r,['uₙ₊₁='+r+'uₙ','uₙ₊₁=n+'+r],'Augmentation absolue = addition.','Ajouter '+r+' au terme précédent.');
   case 'm2l1':return N('Suite arithmétique : uₚ='+x+' au rang '+p+', terme suivant '+(x+r)+'. Raison ?',r,'Soustraire le terme précédent.',(x+r)+'−'+x+'='+r);
   case 'm2l2':return N('Suite arithmétique, u'+p+'='+x+', r='+r+'. Calculer le terme de rang '+(p+n)+'.',a,'uₙ=uₚ+(n−p)r.',x+'+'+n+'×'+r+'='+a);
   case 'm2l3':{let d=[-r,0,r][k%3];return C('u₀='+x+' ; r='+d+'. Quelle variation ?',d>0?'Croissante strictement':d<0?'Décroissante strictement':'Constante',['Croissante strictement','Décroissante strictement','Constante'].filter(t=>t!==(d>0?'Croissante strictement':d<0?'Décroissante strictement':'Constante')),'Le signe de r décide.','r='+d+' ; comparer à zéro.')}
   case 'm2l4':{let s=(n+1)*(2*x+n*r)/2;return N('u₀='+x+', r='+r+'. Calculer la somme des termes de rang 0 à '+n+'.',s,'Nombre de termes × moyenne du premier et dernier.',(n+1)+'×('+x+'+'+a+')/2='+s)}
   case 'm2l5':{let s=n*(2*x+(n-1)*r)/2;return N('Le premier mois, on économise '+x+' €. Chaque mois, le versement augmente de '+r+' €. Total des '+n+' premiers mois ?',s,'Somme de n termes arithmétiques.',n+'×('+x+'+'+(x+(n-1)*r)+')/2='+s)}
   case 'm3l1':return N('u₀='+x+' ; uₙ₊₁='+q+'uₙ. Calculer le terme de rang '+n+'.',x*q**n,'Multiplier n fois par q.',x+'×'+q+'^'+n+'='+x*q**n);
   case 'm3l2':return N('Suite géométrique : u'+p+'='+x+' ; q='+q+'. Calculer le terme de rang '+(p+n)+'.',x*q**n,'uₙ=uₚq^(n−p).',x+'×'+q+'^'+n+'='+x*q**n);
   case 'm3l3':{let d=[-0.5,0.5,2][k%3],ans=d<0?'Alterne de signe':d<1?'Décroît strictement':'Croît strictement';return C('u₀='+x+' et q='+fmt(d)+'. La suite…',ans,['Alterne de signe','Décroît strictement','Croît strictement'].filter(t=>t!==ans),'Étudier le signe de q puis comparer à 1.','q='+fmt(d)+' et le terme initial est positif.')}
   case 'm3l4':{let s=x*(q**(n+1)-1)/(q-1);return N('u₀='+x+', q='+q+'. Somme des termes de rang 0 à '+n+' ?',s,'u₀(q^(n+1)−1)/(q−1).',x+'×('+q+'^'+(n+1)+'−1)/('+q+'−1)='+s)}
   case 'm3l5':{let pct=5+k%16,b=100*x,v=b*(1-pct/100)**2;return N('Une valeur de '+b+' € diminue de '+pct+' % par an. Valeur après deux ans (au centime) ?',Math.round(v*100)/100,'Multiplier deux fois par 1−t/100.',b+'×'+fmt(1-pct/100)+'² ≈ '+fmt(Math.round(v*100)/100)+' €')}
   case 'm4l1':return C('Pour établir P(n) pour tout n ≥ '+p+', que faut-il démontrer ?','P('+p+') et P(n)⇒P(n+1) pour n≥'+p,['Uniquement P('+p+')','Uniquement P(n+1)'],'Initialisation puis hérédité.','Les deux étapes sont nécessaires.');
   case 'm4l2':return N('Pour n='+p+', quelle valeur donne '+q+'^(n+1)−1 ?',q**(p+1)-1,'Remplacer n par '+p+'.',q+'^'+(p+1)+'−1='+ (q**(p+1)-1));
   case 'm4l3':return C('Si uₙ='+q+'n+'+x+', quelle expression correspond à uₙ₊₁ ?',q+'(n+1)+'+x,[q+'n+'+x,q+'(n−1)+'+x],'Remplacer n par n+1.','uₙ₊₁='+q+'(n+1)+'+x+'.');
   case 'm4l4':return N('Si 0≤uₙ≤'+x+', quelle borne supérieure obtient-on pour uₙ+'+r+' ?',x+r,'Ajouter '+r+' aux deux membres.',x+'+'+r+'='+(x+r));
   case 'm4l5':return C('uₙ≤uₙ₊₁ et f(t)='+r+'t+'+x+'. Pourquoi f(uₙ)≤f(uₙ₊₁) ?','f est croissante',['f est décroissante','f est constante'],'Le coefficient directeur est positif.',r+' > 0, donc f conserve l’ordre.');
   case 'm5l1':return N('Limite de '+x+' + '+r+'×(−0,5)ⁿ ?',x,'|q|<1 : la partie géométrique tend vers zéro.', 'La limite est '+x+'.');
   case 'm5l2':return C('uₙ='+x+'×(−1)ⁿ. La suite…','Diverge en oscillant',['Converge vers 0','Tend vers +∞'],'Comparer rangs pairs et impairs.','Deux valeurs alternent : '+x+' et −'+x+'.');
   case 'm5l3':return N('Limite de ('+x+'n+'+p+')/(n+'+r+') ?',x,'Diviser numérateur et dénominateur par n.','Limite = '+x+'/1='+x);
   case 'm5l4':return N(x+'−1/n ≤ uₙ ≤ '+x+'+1/n. Limite ?',x,'Théorème des gendarmes.','Les deux bornes tendent vers '+x+'.');
   case 'm5l5':return N('Suite croissante bornée dans [0;'+x+'], limite ℓ vérifiant (ℓ−'+x+')(ℓ+'+r+')=0. Limite ?',x,'Seule une racine appartient à l’intervalle.', '−'+r+' est exclu ; ℓ='+x+'.');
  }
  throw Error('Notion inconnue '+id);
 }
 window.TLE_VARIANTS={math,num,qcm,fmt};
})();
