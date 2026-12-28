/* Compléments BAC, exemples et générateurs paramétriques originaux. */
(() => {
 const T=window.TLE_VARIANTS, F=T.fmt;
 const variants={};
 function add(id,level,theme,title,lesson,formula,example,make1,make2){
  const first=make1(1),second=make2(1);
  window.PC_CHAPTERS.push([id,level,theme,title,lesson,formula,example,first.q,first.a,first.u,first.h,first.c,second.q,second.a,second.u,second.h,second.c]);
  variants[id+'-0']=make1;variants[id+'-1']=make2;
 }
 const Q=(q,a,u,h,c)=>({q,a,u,h,c:c+' = '+F(a)+' '+u});
 const x=k=>2+k%17,y=k=>2+k%7;
 add('p-mesures','Première','Méthodes expérimentales','Mesures, unités et incertitudes',
 'Une mesure comporte une incertitude. Une série de mesures permet de calculer la moyenne et l’incertitude de type A sur la moyenne u=s/√N. Pour comparer une mesure à une référence, le quotient |mesure−référence|/u est utile ; un quotient faible indique une bonne compatibilité. Toujours indiquer la grandeur, l’unité et les chiffres significatifs.',
 'x̄=Σxᵢ/N ; u=s/√N','Quatre valeurs centrées de moyenne 10,0 g, écart-type 0,2 g : u=0,1 g.',
 k=>Q('Mesures '+x(k)+', '+(x(k)+2)+', '+(x(k)+4)+' cm. Moyenne ?',x(k)+2,'cm','Additionner et diviser par trois.','('+x(k)+'+'+(x(k)+2)+'+'+(x(k)+4)+')/3'),
 k=>Q('Écart-type '+F(x(k)*0.1)+' g sur '+y(k)**2+' mesures. Incertitude sur moyenne ?',x(k)*0.1/y(k),'g','Diviser s par √N.',F(x(k)*0.1)+'/'+y(k)));
 add('p-avancement','Première','Matière','Tableau d’avancement et réactif limitant',
 'Les coefficients stœchiométriques donnent les proportions de consommation et production. Construire un tableau initial, en cours, final. Pour aA+bB→produits, les quantités deviennent n(A)−ax, n(B)−bx ; l’avancement maximal est la plus petite valeur n initiale/coefficient.',
 'xmax=min(nₐ/a,nᵦ/b)','2A+B→C, 0,10 mol A et 0,08 mol B : xmax=0,05 mol ; A est limitant.',
 k=>Q('2A+B→C, A='+F(x(k)*0.02)+' mol, B='+F(x(k)*0.02)+' mol. xmax ?',x(k)*0.01,'mol','Comparer n(A)/2 et n(B).',F(x(k)*0.02)+'/2'),
 k=>Q('3A→2C ; x='+F(x(k)*0.01)+' mol. Quantité de C formée ?',2*x(k)*0.01,'mol','Multiplier x par 2.','2×'+F(x(k)*0.01)));
 add('p-lewis','Première','Matière','Lewis, polarité et spectroscopie IR',
 'Le schéma de Lewis représente les doublets liants et non liants. Les atomes d’une même molécule peuvent attirer différemment les électrons. La géométrie détermine si les polarités des liaisons se compensent. Le spectre IR identifie certains groupes : O–H, C=O, C–H. Le nombre d’onde est l’inverse de la longueur d’onde en cm.',
 'Nombre d’onde = 1/λ (λ en cm)','Une bande à 1700 cm⁻¹ est compatible avec un groupe carbonyle, selon le contexte.',
 k=>Q('Une liaison covalente simple contient deux électrons. Combien d’électrons dans '+x(k)+' liaisons simples ?',2*x(k),'électrons','Deux électrons par liaison.','2×'+x(k)),
 k=>Q('Un rayonnement IR a λ='+x(k)+' µm. Nombre d’onde (cm⁻¹) ?',10000/x(k),'cm⁻¹','1 µm=10⁻⁴ cm.','1/('+x(k)+'×10⁻⁴)'));
 // Le générateur Q attend toujours l’unité en troisième position : corriger les deux questions ci-dessus.
 const lewis=window.PC_CHAPTERS.at(-1);
 variants['p-lewis-0']=k=>Q('Une liaison covalente simple contient deux électrons. Combien d’électrons dans '+x(k)+' liaisons simples ?',2*x(k),'électrons','Deux par liaison.','2×'+x(k));
 variants['p-lewis-1']=k=>Q('Un rayonnement IR a λ='+x(k)+' µm. Nombre d’onde ?',10000/x(k),'cm⁻¹','1 µm=10⁻⁴ cm.','1/('+x(k)+'×10⁻⁴)');
 for(let i=0;i<2;i++){let b=variants['p-lewis-'+i](1),j=7+i*5;lewis.splice(j,5,b.q,b.a,b.u,b.h,b.c)}
 add('p-gaz','Première','Matière','Gaz et volume molaire',
 'À température et pression fixées, le volume d’un gaz est proportionnel à sa quantité. Le volume molaire dépend des conditions. Un gaz idéal vérifie pV=nRT ; les unités SI sont Pa, m³ et K.',
 'n=V/Vₘ ; pV=nRT','À Vₘ=24 L/mol, un volume de 12 L contient 0,50 mol.',
 k=>Q('V='+x(k)*12+' L, Vₘ=24 L/mol. Quantité ?',x(k)/2,'mol','Diviser le volume par le volume molaire.',x(k)*12+'/24'),
 k=>Q('n='+x(k)*0.01+' mol, Vₘ=24 L/mol. Volume ?',x(k)*0.24,'L','V=nVₘ.',F(x(k)*0.01)+'×24'));
 add('p-couleurs','Première','Ondes et signaux','Couleurs et lumière',
 'La couleur perçue dépend de la lumière incidente, des longueurs d’onde absorbées et transmises (ou diffusées). Une source monochromatique est caractérisée par sa fréquence ; dans le vide, c=λν. Un photon apporte une énergie hν.',
 'c=λν','Un rayonnement de longueur d’onde 600 nm a une fréquence de 5×10¹⁴ Hz.',
 k=>Q('λ='+x(k)*100+' nm, c=3×10⁸. Fréquence ?',3e15/x(k),'Hz','λ en m ; ν=c/λ.','3e8/'+x(k)+'e−7'),
 k=>Q('ν='+x(k)+'×10¹⁴ Hz, c=3×10⁸. Longueur d’onde en nm ?',3000/x(k),'nm','λ=c/ν, convertir m en nm.','3e8/'+x(k)+'e14×1e9'));
 add('t-acidefaible','Terminale','Matière','Acides faibles, pKa et tampons',
 'Ka caractérise l’équilibre d’un acide et de sa base conjuguée. Si pH=pKa, les formes acide et base sont en proportions égales. Si pH>pKa la forme base prédomine. La relation pH=pKa+log([A⁻]/[AH]) s’applique aux solutions diluées à l’équilibre.',
 'pH=pKa+log₁₀([A⁻]/[AH])','Pour pKa=4,8 et [A⁻]/[AH]=10, pH=5,8.',
 k=>Q('pKa='+x(k)/2+' ; [A⁻]/[AH]=10. pH ?',x(k)/2+1,'','log₁₀(10)=1.',F(x(k)/2)+'+1'),
 k=>Q('pH=pKa+'+y(k)+'. Rapport [A⁻]/[AH] ?',10**y(k),'','Inverser le logarithme.','10^'+y(k)));
 add('t-titrage','Terminale','Matière','Titrages acide-base et suivi pH',
 'Choisir une réaction rapide et totale, identifier les coefficients, mesurer précisément le volume prélevé et celui versé à l’équivalence. En pH-métrie, équivalence au saut de pH maximal ; en conductimétrie, intersection des portions linéaires. Attention à ne pas confondre équivalence et équilibre.',
 'CₐVₐ/a=CᵦVₑ/b','Un dosage 1:1 de 20 mL avec 10 mL à 0,10 mol/L donne Cₐ=0,050 mol/L.',
 k=>Q('Dosage 1:1, Vₐ='+x(k)*10+' mL, Vₑ='+y(k)*10+' mL, Cᵦ=0,10. Cₐ ?',0.1*y(k)/x(k),'mol/L','Cₐ=CᵦVₑ/Vₐ.','0,1×'+y(k)+'/'+x(k)),
 k=>Q('2A+B→produits, n(B)='+F(x(k)*0.001)+' mol à l’équivalence. n(A) ?',x(k)*0.002,'mol','Deux A pour un B.','2×'+F(x(k)*0.001)));
 add('t-organique','Terminale','Matière','Stratégie de synthèse et rendement',
 'Identifier groupes caractéristiques et transformations (addition, substitution, élimination). Choisir réactifs, solvant, conditions et protection des fonctions si besoin. Après réaction, isoler, purifier puis identifier le produit. Le rendement ne doit pas dépasser 100 % ; comparer avec la quantité théorique issue du réactif limitant.',
 'η=100 n obtenu/n théorique','Une réaction 1:1 partant de 0,20 mol du réactif limitant produit 0,15 mol : 75 %.',
 k=>Q('Quantité maximale '+F(x(k)*0.01)+' mol ; quantité obtenue '+F(x(k)*0.001*y(k))+' mol. Rendement ?',10*y(k),'%','Diviser obtenu par maximal.',F(x(k)*0.001*y(k))+'/'+F(x(k)*0.01)+'×100'),
 k=>Q('Produit de M='+10*y(k)+' g/mol, n='+F(x(k)*0.01)+' mol. Masse ?',x(k)*y(k)*0.1,'g','m=nM.',F(x(k)*0.01)+'×'+10*y(k)));
 add('t-ordre1','Terminale','Matière','Cinétique d’ordre 1',
 'Pour une disparition d’ordre 1, la concentration suit une décroissance exponentielle. Le temps de demi-réaction ne dépend pas de la concentration initiale. En traçant ln C en fonction du temps, une droite de pente −k permet de retrouver la constante de vitesse.',
 'C(t)=C₀e⁻ᵏᵗ ; t½=ln(2)/k','k=0,10 s⁻¹ : t½≈6,93 s.',
 k=>Q('k='+F(x(k)*0.01)+' s⁻¹. Temps de demi-réaction ?',Math.log(2)/(x(k)*0.01),'s','ln2/k.','ln(2)/'+F(x(k)*0.01)),
 k=>Q('C₀='+F(x(k)*0.01)+' mol/L. Concentration après '+y(k)+' demi-vies ?',x(k)*0.01/2**y(k),'mol/L','Diviser par 2 à chaque demi-vie.',F(x(k)*0.01)+'/2^'+y(k)));
 add('t-projectile','Terminale','Mouvement','Chute libre et trajectoires',
 'Dans le champ de pesanteur uniforme, sans frottements, a⃗=g⃗. Sur un axe vertical orienté vers le haut, ay=−g ; vy=v₀y−gt ; y=y₀+v₀yt−gt²/2. Le mouvement horizontal est uniforme si aucune force horizontale.',
 'x=x₀+v₀xt ; y=y₀+v₀yt−gt²/2','Un objet lâché au repos chute de 4,9 m en 1 s si g=9,8.',
 k=>Q('Objet lâché au repos, g=10, t='+y(k)+' s. Distance de chute ?',5*y(k)**2,'m','d=gt²/2.','5×'+y(k)+'²'),
 k=>Q('Vitesse horizontale '+x(k)+' m/s, déplacement pendant '+y(k)+' s. Distance horizontale ?',x(k)*y(k),'m','x=v₀xt.',x(k)+'×'+y(k)));
 add('t-champ','Terminale','Mouvement','Mouvement dans un champ électrique',
 'Une particule chargée dans un champ uniforme subit F⃗=qE⃗ ; selon son signe, l’accélération a⃗=qE⃗/m est parallèle ou antiparallèle au champ. Entre plaques parallèles, E≈U/d. On suppose les autres forces négligeables.',
 'E=U/d ; a=|q|E/m','U=100 V entre plaques espacées de 0,02 m : E≈5000 V/m.',
 k=>Q('Tension '+x(k)*100+' V, plaques espacées de '+y(k)+' cm. Champ ?',10000*x(k)/y(k),'V/m','Convertir cm en m.',x(k)*100+'/'+F(y(k)*0.01)),
 k=>Q('Charge fictive '+x(k)+' µC, champ '+y(k)*100+' V/m. Force ?',x(k)*y(k)*1e-4,'N','F=|q|E.',x(k)+'e−6×'+y(k)*100));
 add('t-gaz','Terminale','Énergie','Gaz parfait et énergie interne',
 'Un gaz parfait modélise un gaz dilué. La température absolue s’exprime en kelvin. Pour n mol, pV=nRT. À volume constant, pression et température absolue sont proportionnelles. Le premier principe décrit les échanges d’énergie.',
 'pV=nRT ; T(K)=T(°C)+273,15','À pression constante, augmenter T de 300 K à 600 K double V.',
 k=>Q('Température '+x(k)*10+' °C. Température absolue ?',273.15+x(k)*10,'K','Ajouter 273,15.',x(k)*10+'+273,15'),
 k=>Q('Gaz à 300 K, volume constant, p='+x(k)*10000+' Pa. À 600 K, pression ?',x(k)*20000,'Pa','p/T constante.',x(k)*10000+'×600/300'));
 add('t-thermique','Terminale','Énergie','Transferts thermiques et résistance',
 'La chaleur passe spontanément du chaud au froid. Conduction, convection et rayonnement sont trois mécanismes. En régime stationnaire, la puissance thermique traverse une résistance thermique proportionnellement à la différence de température.',
 'Φ=ΔT/Rth ; E=ΦΔt','Une différence de 20 K avec Rth=2 K/W induit 10 W.',
 k=>Q('ΔT='+x(k)*10+' K ; résistance thermique '+y(k)+' K/W. Flux ?',x(k)*10/y(k),'W','Diviser ΔT par Rth.',x(k)*10+'/'+y(k)),
 k=>Q('Transfert thermique '+x(k)+' W pendant '+y(k)+' min. Énergie ?',x(k)*y(k)*60,'J','Durée en secondes.',x(k)+'×'+y(k)*60));
 add('t-doppler','Terminale','Ondes et signaux','Effet Doppler et échographie',
 'La fréquence reçue diffère de la fréquence émise lorsqu’une source, un réflecteur ou un observateur se déplace. Pour une source s’approchant lentement d’un observateur immobile, Δf≈f₀v/c. En échographie Doppler, la réflexion implique un facteur 2 et dépend de l’angle : Δf≈2f₀v cosθ/c.',
 'Δf≈f₀v/c ; réflexion axiale : Δf≈2f₀v/c','Pour f₀=2 MHz, v=0,1 m/s, c=1540 m/s, réflexion axiale Δf≈260 Hz (simulation).',
 k=>Q('Source sonore f₀='+x(k)*100+' Hz, v=3,4 m/s, c=340 m/s. Décalage approché ?',x(k),'Hz','Δf≈f₀v/c.',x(k)*100+'×3,4/340'),
 k=>Q('Doppler fictif axial : f₀='+y(k)+' MHz ; v=0,1 m/s ; c=1540 m/s. Décalage ?',2*y(k)*1e6*0.1/1540,'Hz','Double trajet : 2f₀v/c.','2×'+y(k)+'e6×0,1/1540'));
 add('t-lunette','Terminale','Ondes et signaux','Lunette astronomique afocale',
 'Deux lentilles convergentes composent une lunette afocale : le foyer image de l’objectif coïncide avec le foyer objet de l’oculaire. Un objet à l’infini produit une image à l’infini. Le grossissement angulaire absolu est le rapport des focales.',
 '|G|=f′objectif/f′oculaire','Objectif de 80 cm et oculaire de 4 cm : grossissement 20.',
 k=>Q('Objectif '+x(k)*10+' cm ; oculaire '+y(k)+' cm. Grossissement absolu ?',x(k)*10/y(k),'','Rapport des focales.',x(k)*10+'/'+y(k)),
 k=>Q('Lunette afocale : focales '+x(k)*10+' cm et '+y(k)+' cm. Distance des lentilles ?',x(k)*10+y(k),'cm','Additionner les focales.',x(k)*10+'+'+y(k)));
 window.TLE_PC_EXTRA=(base,k)=>variants[base.id]?{...base,...variants[base.id](k+1)}:null;
})();
