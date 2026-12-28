(() => {
 const F=window.TLE_VARIANTS.fmt;
 const make=(base,q,a,h,c)=>({...base,q,a,h,c});
 const calc=(base,q,a,h,formula)=>make(base,q,a,h,formula+' = '+F(a)+' '+base.u);
 function pc(base,k){
  const x=2+k%17,y=2+k%7,z=1+k%5,N=(q,a,h,e)=>calc(base,q,a,h,e);
  switch(base.id){
   case 'p-moles-0':return N(F(x*18)+' g d’eau, M=18 g/mol. Quantité ?',x,'m/M',x*18+'/18');
   case 'p-moles-1':return N(F(x*0.01)+' mol dans '+y*100+' mL. Concentration ?',x*0.1/y,'Volume en L.',F(x*0.01)+'/'+F(y*0.1));
   case 'p-dilution-0':return N('Préparer '+y*100+' mL à 0,0'+z+' mol/L depuis une solution à '+F(z*0.1)+' mol/L. Volume ?',y*10,'Vₘ=C𝒻V𝒻/Cₘ.',F(z*0.01)+'×'+y*100+'/'+F(z*0.1));
   case 'p-dilution-1':return N('A='+F(x*0.02*y)+' ; k='+y+' L/mol. Concentration ?',x*0.02,'C=A/k.',F(x*0.02*y)+'/'+y);
   case 'p-redox-0':return N('Vₑ='+x+' mL, C='+F(y*0.1)+' mol/L. Quantité titrant ?',x*y*0.0001,'V en L.',F(x/1000)+'×'+F(y*0.1));
   case 'p-redox-1':return N('Réaction 1:1, '+x+' mL de A titrés par '+y*10+' mL de B à 0,1 mol/L. Cₐ ?',y/x,'CₐVₐ=CᵦVₑ.',F(0.1*y*10)+'/'+x);
   case 'p-synthese-0':return N('Quantité obtenue '+x+' mmol sur '+x*y+' mmol théoriques. Rendement ?',100/y,'Diviser puis ×100.',x+'/'+(x*y)+'×100');
   case 'p-synthese-1':return N('Rendement '+y*10+' %, quantité maximale '+F(x*0.1)+' mol. Quantité obtenue ?',x*y*0.01,'η/100 × n max.',F(x*0.1)+'×'+F(y*0.1));
   case 'p-forces-0':return N('Masse '+F(x*0.1)+' kg, g=9,8 N/kg. Poids ?',x*0.98,'P=mg.',F(x*0.1)+'×9,8');
   case 'p-forces-1':return N('Charge '+x+' µC et champ '+y*100+' N/C. Norme de F ?',x*y*1e-4,'µC = 10⁻⁶ C.',x+'e-6×'+y*100);
   case 'p-fluides-0':return N('Force '+x*10+' N sur '+F(y*0.01)+' m². Pression ?',1000*x/y,'p=F/S.',x*10+'/'+F(y*0.01));
   case 'p-fluides-1':return N('Profondeur '+F(x*0.1)+' m dans l’eau (ρ=1000, g=9,8). Surpression ?',980*x,'Δp=ρgh.','1000×9,8×'+F(x*0.1));
   case 'p-elec-0':return N('U='+x*2+' V, R='+y*10+' Ω. Intensité ?',x*0.2/y,'I=U/R.',x*2+'/'+y*10);
   case 'p-elec-1':return N('Capteur '+x+' W pendant '+y+' min. Énergie ?',x*y*60,'Convertir minutes en secondes.',x+'×'+y*60);
   case 'p-meca-0':return N('Masse '+x+' kg et vitesse '+y+' m/s. Énergie cinétique ?',0.5*x*y*y,'½mv².','0,5×'+x+'×'+y+'²');
   case 'p-meca-1':return N('Masse '+x+' kg élevée de '+y+' m, g=10. Variation Eₚ ?',10*x*y,'mgh.',x+'×10×'+y);
   case 'p-ondes-0':return N('Période '+x+' ms. Fréquence ?',1000/x,'T en secondes.','1000/'+x);
   case 'p-ondes-1':return N('Son à '+x*100+' Hz, v=340 m/s. Longueur d’onde ?',3.4/x,'λ=v/f.','340/'+x*100);
   case 'p-optique-0':return N('Lentille convergente, f′='+x+' cm. Vergence ?',100/x,'f′ en m.','100/'+x);
   case 'p-optique-1':return N('Objet '+x+' cm, image '+x*y+' cm. Grandissement absolu ?',y,'Taille image / taille objet.',x*y+'/'+x);
   case 't-acides-0':return N('[H₃O⁺]=10⁻'+z+' mol/L. pH ?',z,'−log₁₀.','−log₁₀(10⁻'+z+')');
   case 't-acides-1':return N('pH='+z+'. Concentration en ions oxonium ?',10**(-z),'10⁻ᵖᴴ.','10^−'+z);
   case 't-analyse-0':return N('λ='+F(y*0.001)+' S·m²/mol ; C='+x+' mol/m³. Conductivité ?',y*x*0.001,'λ×C.',F(y*0.001)+'×'+x);
   case 't-analyse-1':return N('Convertir '+F(x*0.001)+' mol/L en mol/m³.',x,'Multiplier par 1000.',F(x*0.001)+'×1000');
   case 't-cinetique-0':return N('x final='+F(x*0.02)+' mol. Avancement à demi-réaction ?',x*0.01,'Diviser par 2.',F(x*0.02)+'/2');
   case 't-cinetique-1':return N('V=0,5 L ; Δx='+F(x*0.01)+' mol en '+y*10+' s. Vitesse moyenne ?',x*0.002/y,'Δx/(VΔt).',F(x*0.01)+'/(0,5×'+y*10+')');
   case 't-equilibre-0':return N('A⇌B, [A]='+F(x*0.01)+' ; [B]='+F(y*0.01)+' mol/L. Quotient ?',y/x,'B/A.',y+'/'+x);
   case 't-equilibre-1':return N('K='+y+', [A]='+F(x*0.01)+' mol/L. [B] à l’équilibre ?',x*y*0.01,'K×[A].',y+'×'+F(x*0.01));
   case 't-piles-0':return N('Courant '+F(x*0.1)+' A durant '+y*100+' s. Charge ?',x*y*10,'Q=IΔt.',F(x*0.1)+'×'+y*100);
   case 't-piles-1':return N('Charge '+965*x+' C ; F=96500 C/mol. Quantité d’électrons ?',x*0.01,'Q/F.',965*x+'/96500');
   case 't-newton-0':return N('Résultante '+x*y+' N sur '+x+' kg. Accélération ?',y,'a=F/m.',x*y+'/'+x);
   case 't-newton-1':return N('Départ au repos ; a='+x+' m/s² pendant '+y+' s. Vitesse ?',x*y,'v=at.',x+'×'+y);
   case 't-orbites-0':return N('GM=4×10¹⁴ m³/s² ; r='+x+'×10⁷ m. Vitesse orbitale ?',Math.sqrt(4e7/x),'√(GM/r).','√(4e7/'+x+')');
   case 't-orbites-1':return N('Distance multipliée par '+y+'. Facteur de la force ?',1/y**2,'Inverse du carré.','1/'+y+'²');
   case 't-fluides-0':return N('S='+F(x*0.001)+' m² ; v='+y+' m/s. Débit ?',x*y*0.001,'D=Sv.',F(x*0.001)+'×'+y);
   case 't-fluides-1':return N('D='+F(x*y*0.001)+' m³/s ; S='+F(x*0.001)+' m². Vitesse ?',y,'v=D/S.',F(x*y*0.001)+'/'+F(x*0.001));
   case 't-thermo-0':return N('Eau '+F(x*0.1)+' kg ; c=4180 ; ΔT='+y+' K. Chaleur ?',418*x*y,'Q=mcΔT.',F(x*0.1)+'×4180×'+y);
   case 't-thermo-1':return N('Le système reçoit '+x*100+' J par chaleur et cède '+y*10+' J par travail. ΔU ?',100*x-10*y,'Travail cédé négatif.',x*100+'−'+y*10);
   case 't-ondes-0':return N('λ=500 nm, fente '+F(x*0.1)+' mm. Angle de diffraction ?',0.005/x,'λ/a en mètres.','5e−7/'+F(x*0.0001));
   case 't-ondes-1':return N('λ=600 nm, D='+y+' m, b='+F(x*0.1)+' mm. Interfrange en mm ?',6*y/x,'λD/b, puis ×1000.','6×'+y+'/'+x);
   case 't-photo-0':return N('ν='+x+'×10¹⁴ Hz ; h=6,63×10⁻³⁴. Énergie ?',6.63*x*1e-20,'E=hν.','6,63e−34×'+x+'e14');
   case 't-photo-1':return N('λ='+x*100+' nm ; c=3×10⁸ m/s. Fréquence ?',3e15/x,'ν=c/λ.','3e8/'+x+'e−7');
   case 't-rc-0':return N('R='+x+' kΩ ; C='+y*10+' µF. Constante de temps ?',x*y*0.01,'Convertir en Ω et F.',x*1000+'×'+F(y*1e-5));
   case 't-rc-1':return N('C='+x+' mF ; u='+y+' V. Charge ?',x*y*0.001,'q=Cu.',F(x*0.001)+'×'+y);
   case 'bac-dilution':return N('Analyse fictive : '+x+' mL à 0,30 mol/L dilués à '+y*100+' mL. Concentration finale ?',0.003*x/y,'Conserver C×V.','0,30×'+x+'/'+y*100);
   case 'bac-ph':return N('Solution de référence : [H₃O⁺]='+x+'×10⁻⁴ mol/L. pH (à 0,01 près) ?',Math.round(-Math.log10(x*1e-4)*100)/100,'−log₁₀.','−log₁₀('+x+'e−4)');
   case 'bac-son':return N('Échographie simulée : v=1540 m/s, f='+y+' MHz. λ en mm ?',1.54/y,'λ=v/f.','1540/'+y+'e6×1000');
   case 'bac-capteur':return N('Capteur fictif : R='+x+' kΩ et C='+y*10+' µF. Constante de temps ?',x*y*0.01,'τ=RC.',x*1000+'×'+F(y*1e-5));
   default:return window.TLE_PC_EXTRA?.(base,k)||base;
  }
 }
 const sources=[
  ['Bac 2026 · épreuve anticipée, exercice 1 (arithmétique)','https://www.education.gouv.fr/sites/default/files/document/baccalaur-at-technologique-2026-math-matiques---preuve-anticip-e-517094.pdf#page=4'],
  ['Bac spécialité 2025 · jour 2, exercice 2 (géométrique auxiliaire)','https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-g-n-ral-2025-math-matiques-440781.pdf#page=4'],
  ['Bac spécialité 2026 · modèle probabiliste, exercice 1','https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-mathematiques-jour-1-517442.pdf#page=2']
 ];
 function mathBac(i,k){
  const T=window.TLE_VARIANTS;const x=2+k%23,r=2+k%7,n=2+k%5,q=2+k%3;
  const C=(prompt,correct,wrong,hint,explanation)=>({...T.qcm(prompt,correct,wrong,hint,explanation,k),id:'math-'+i,ref:'math',source:sources[i<5?0:i<9?1:2]});
  switch(i){
   case 0:return C('uₙ='+x+'+'+r+'n. Quel couple (u₀ ; raison) ?',x+' ; '+r,[r+' ; '+x,x+r+' ; '+r].filter(v=>v!==x+' ; '+r).concat(x+' ; '+(r+1)).slice(0,2),'Lire constante et coefficient de n.','u₀='+x+' et uₙ₊₁−uₙ='+r+'.');
   case 1:return C('Suite arithmétique : u₀='+x+', r='+r+'. Quel terme au rang '+n+' ?',x+n*r,[x+(n-1)*r,x+(n+1)*r],'uₙ=u₀+nr.',x+'+'+n+'×'+r+'='+(x+n*r));
   case 2:return C('Un stock initial '+x+' augmente de '+r+' par semaine. Quel premier rang atteint au moins '+(x+n*r-1)+' ?',n,[n-1,n+1],'Résoudre u₀+nr ≥ seuil.','Le rang '+(n-1)+' ne suffit pas ; '+n+' est le premier.');
   case 3:{let s=(n+1)*(2*x+n*r)/2;return C('u₀='+x+', r='+r+'. Somme de u₀ à u'+n+' ?',s,[s-x,s+x+n*r],'n+1 termes, moyenne des extrêmes.','Somme = '+(n+1)+'×('+x+'+'+(x+n*r)+')/2 = '+s);}
   case 4:return C('u₃='+x+' ; u₅='+ (x+2*r)+'. Suite arithmétique : raison ?',r,[r*2,r+1],'Deux passages séparent 3 et 5.','r=('+ (x+2*r)+'−'+x+')/2='+r);
   case 5:return C('u₀='+x+' ; uₙ₊₁='+q+'uₙ. Quel terme au rang '+n+' ?',x*q**n,[x*q**(n-1),x*q**(n+1)],'Multiplier n fois par q.','uₙ=u₀qⁿ = '+x*q**n);
   case 6:{let s=x*(q**(n+1)-1)/(q-1);return C('u₀='+x+', q='+q+'. Somme de u₀ à u'+n+' ?',s,[s-x,s+x*q**(n+1)],'Formule de somme géométrique.','u₀(q^(n+1)−1)/(q−1)='+s);}
   case 7:return C('Une population fictive diminue de '+r*5+' % par période. Raison géométrique ?',F(1-r*.05),[F(r*.05),F(1+r*.05)],'Coefficient multiplicateur = 1−t/100.','q=1−'+F(r*.05)+'='+F(1-r*.05));
   case 8:return C('u₀='+x+' et q='+F(1/q)+'. Limite de uₙ ?',0,[x,x+1],'0<q<1.','qⁿ tend vers 0.');
   case 9:return C('uₙ₊₁=0,5uₙ+'+x+'. Quel point fixe ℓ ?',2*x,[x,3*x],'ℓ=0,5ℓ+'+x+'.','0,5ℓ='+x+' donc ℓ='+2*x);
   case 10:return C('uₙ₊₁=0,5uₙ+'+x+' et vₙ=uₙ−'+2*x+'. Quelle raison pour v ?', '0,5',['1','2'],'Substituer uₙ=vₙ+'+2*x+'.','vₙ₊₁=0,5vₙ.');
   case 11:return C('u₀='+ (2*x+r)+' ; uₙ₊₁=0,5uₙ+'+x+'. Expression explicite ?',2*x+'+'+r+'×0,5ⁿ',[2*x+'+'+r+'×2ⁿ',2*x+'−'+r+'×0,5ⁿ'],'Définir vₙ=uₙ−'+2*x+'.','v₀='+r+', vₙ='+r+'×0,5ⁿ, puis ajouter '+2*x+'.');
  }
 }
 window.TLE_PC_VARIANTS={pc,mathBac,sources};
})();
