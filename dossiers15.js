const atlas15=(()=>{
const {voyage,liens,peuples,portraits,fruits,urls,essais,notes}=textes15
const paragraphs=s=>s.split('¶').map(t=>'<p>'+t+'</p>').join('')
const ext=(url,s)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${s} ↗</a>`
const button=(i,j,t)=>`<button onclick="route(${i},${j})">${t} →</button>`
const platforms=n=>`<div class="stream15"><b>${urls[n]?ext(urls[n],'Crunchyroll · Voir l’épisode '+n):n?'Épisode '+n+' · Rechercher dans la série':'Où regarder One Piece ?'}</b><div class=links15>${ext('https://www.crunchyroll.com/fr/series/GRMG8ZQZR/one-piece','Crunchyroll · Série')}${ext('https://www.disneyplus.com/fr-fr/browse/entity-cdb8e29b-7fb0-4142-9966-3b1125246df0','Disney+ · Série')}${ext('https://www.netflix.com/fr/title/80107103','Netflix · Anime')}</div><small>Les saisons, la numérotation et les langues varient selon le pays et l’abonnement.</small></div>`
const manga=n=>`<div class=stream15><b>Lire le manga ${n?'· Chapitre '+n:''}</b><div class=links15>${ext('https://mangaplus.shueisha.co.jp/titles/100020','MANGA Plus · Série')}${glenat15[n]?ext(glenat15[n],'Glénat · Chapitre '+n):''}${ext('https://www.glenat.com/glenat-manga/series-one-piece-chapitres/','Glénat · Catalogue français')}</div><small>Choisis la langue et le chapitre chez l’éditeur. Les extraits et les chapitres accessibles dépendent du catalogue.</small>
</div>`
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-image15]')
 if(!b)return
 const n=+b.dataset.image15
 const label='Épisode '+n+' · '+byNumber.get(n)[2]+' · '+location.hash
 try{await navigator.clipboard.writeText(label);b.textContent='Repère copié · Ép. '+n}
 catch{b.textContent=label}
})
const gallery=(numbers,caption='Scènes à comparer')=>{
 const items=[...new Set(numbers.map(Number))].map(n=>byNumber.get(n)).filter(e=>e&&e[5])
 if(!items.length)return ''
 return `<div class=gallery15 aria-label="${caption}">${items.map(([,n,t,d,h,path])=>`<div>${evidence(path,'Épisode '+n)}<button onclick="episode(${n})">Ép. ${n} · ${t} ↗</button><small>${h||d}</small><button class=signal15 data-image15="${n}">Copier le repère de l’image</button></div>`).join('')}</div>`
}
const note=(id,second=false)=>{
 const [pics,title,scene,why]=notes[id-1]
 return second?`<div class=prose15><h3>Ce que le rapprochement permet de conclure</h3>${paragraphs(why)}</div>`:`<div class=prose15><h2>${title}</h2>${paragraphs(scene)}</div>${gallery(pics.split(' '))}`
}
const choice=(d,head)=>d?`<div class=prose15><h3>${head}</h3><p>${d[0]}</p>${gallery([d[1]])}</div>`:''
const inContext=(k,i)=>{
 const person=k===3?cast[i][0]:''
 let stops=track.map((x,j)=>[x,j]).filter(([x])=>k===5?x.port===i:x.crew.includes(person))
 const selected=stops.slice(0,3)
 const text=selected.map(([x,j])=>`<h3>${x.title}</h3><p>${voyage[j][1]}</p>${button(0,j,'Revoir cette étape')}`).join('')
 return `<div class=prose15>${k===3?choice(portraits[person],'Un choix décisif'):''}${text?'<details><summary>Dans le voyage de Luffy · '+selected.length+' étapes</summary>'+text+'</details>':''}</div>`
}
function recap(i){return `<section class="prose15 trip15"><small>JOURNAL DE BORD · ÉTAPE ${i+1}</small><h2>${track[i].title}</h2><p>${voyage[i][0]}</p><p>${voyage[i][1]}</p>${i===0?button(37,1,'Lecture suivie · La promesse de Fuchsia'):''}${gallery(track[i].eps.slice(0,3))}</section>`}
const explainLinks=(items)=>items.map(e=>`<div class="rel15 links15">${button(42,e.id,e.title)}<p>${e.fact}</p></div>`).join('')
const range=ref=>[...ref.matchAll(/(\d+)(?:–(\d+))?/g)].map(([,a,b])=>[+a,+(b||a)])
const chapterLinks=ref=>`<div class=links15>${range(ref).map(([a,b])=>button(37,a,'Manga · '+(a===b?'Ch. '+a:'À partir du ch. '+a))).join('')}</div>`
function lili(){
 return `<section class="prose15 lili15"><small>ALABASTA ET ELBAF · CH. 1084–1085 ET 1199–1200</small><h2>Les deux messages de Nefertari D. Lili</h2><p><em>Synthèse du témoignage et de ses conséquences. Les formulations sont celles de l’Atlas. Pour lire les pages originales, ouvre le catalogue du manga.</em></p>
 <h3>La lettre conservée par les Nefertari</h3><p>Quand Cobra se présente devant les Cinq Doyens, il part d’une absence. La reine qui représentait Alabasta parmi les fondateurs du Gouvernement mondial n’a jamais repris sa place dans son royaume. Son frère cadet a assuré la succession. Huit siècles plus tard, ses descendants possèdent pourtant une lettre qu’ils se transmettent. Le document donne à Cobra une raison de demander ce que signifie le D.</p>
 <p>Imu soupçonne que la dispersion des Ponéglyphes, longtemps imputée à une faute de Lili, a pu être délibérée. Pour départager ces possibilités, Imu veut savoir comment la reine a signé. Cobra révèle l’initiale. Dans les passages qu’il transmet à Sabo, l’avenir du monde, la garde des pierres et l’idée de l’aube se répondent. La scène ne livre pas chaque ligne de la lettre familiale. Le message que Cobra confie à Sabo pour Vivi et Luffy appartient aussi à ses propres derniers instants.</p>
 ${gallery([1118,1119])}
 <h3>Ce que Robin découvre à Elbaf</h3><p>Le texte conservé dans la bibliothèque répond à une autre urgence. Lili s’est réfugiée au pays des géants à l’abri de ses anciens alliés. Elle imagine des lecteurs parvenus jusqu’à cette pièce pour deux raisons possibles. L’Alliance a pu étendre son emprise jusqu’à Elbaph, ou bien les tambours ont retenti. Les tambours de la Libération lui donnent un moyen de parler à des gens qu’elle ne rencontrera jamais. Joy Boy croyait que quelqu’un partagerait un jour son rêve. Cette conviction laisse ouverte l’identité de celui qui entendra l’avertissement.</p>
 <h3>Deux amis devenus adversaires</h3><p>Lili se rappelle la proximité qu’elle partageait avec Imu et Joy Boy avant la guerre. Elle aurait voulu conserver leur amitié. Depuis le camp des royaumes humains, elle a vu des soldats terrifiés par la diversité des peuples rassemblés en face. Elle-même a été émue de les voir marcher ensemble au point d’en pleurer. Son récit explique comment un même homme a pu susciter un immense attachement chez les uns et une haine profonde chez les autres.</p>
 <p>Ce point modifie la lecture de la défaite. Lili a connu personnellement les adversaires et parle depuis un camp auquel elle a désobéi. Sa position donne à son récit une valeur irremplaçable pour comprendre leur rupture. Elle ne pouvait cependant pas être témoin de chaque décision prise sur tous les fronts. Vegapunk, de son côté, mesure les conséquences de la submersion bien après la disparition des armées.</p>
 <h3>Les bâtisseurs de Noah et de Pluton</h3><p>La Galley-La, conduite par Dozan, réunissait des guerriers et des bâtisseurs géants venus d’Elbaf. Lili leur attribue la construction de Noah et juge décisive leur contribution à Pluton. Ce détail rapproche deux énigmes très éloignées sur la carte. Les Rois des mers savent déplacer l’arche mais attendent qu’elle soit réparée. Les charpentiers de Water Seven, eux, ont conservé les plans d’une arme dont le navire se trouve à Wano. La piste d’un savoir commun explique pourquoi il faut chercher des artisans autant que des armes.</p>
 ${gallery([567,1082])}
 <h3>Pourquoi les enfants sont la cible</h3><p>La coalition échoue à arrêter ces guerriers au combat. Prendre leurs enfants en otages lui donne enfin un moyen de les faire céder. Lili rapporte ce qu’elle a compris en vivant parmi eux. L’enfance occupe des décennies chez les géants. Des combattants prêts à risquer leur propre vie ne peuvent accepter de sacrifier la génération qui leur succédera. Cette différence fournit à leurs adversaires un moyen de les contraindre sans vaincre leur armée de front.</p>
 <p>Lili redoute qu’Imu puisse vivre assez longtemps pour employer ce savoir une seconde fois. Au lieu d’attendre le rassemblement des alliés du libérateur, Imu pourrait commencer par prendre les enfants, immobiliser les guerriers et même contraindre les enfants à se battre pour le camp adverse. Lorsque Robin lit ce passage, les menaces contre l’école lui donnent une portée immédiate. La bibliothèque a conservé le souvenir du piège précisément là où il peut encore servir.</p>
 <h3>Ce que la lettre laisse en suspens</h3><p>La crainte de Lili ne révèle pas le procédé qui aurait prolongé la vie d’Imu. Elle ne permet pas non plus de décider quand le D. est entré dans chaque famille, ni de savoir si la volonté de Nika a provoqué la défaite de Joy Boy. Ces trois hypothèses ont chacune besoin de preuves différentes. Pour les examiner, on peut comparer le nom que donne Cobra, le raisonnement d’Ivankov et le comportement de Luffy à Elbaf.</p>
 <div class=links15>${button(22,46,'Le dernier message de Cobra')}${button(42,8,'Lili et ses deux amis')}${button(42,36,'Les passagers de Noah')}${button(42,48,'La longévité d’Imu')}${button(8,1,'Les familles de géants')}</div></section>`
}
const liliBtn=()=>button(37,1200,'Les deux messages de Lili · dossier illustré')
function dawn17(){return `<article class="prose15">
<small>Lecture suivie · East Blue · Chapitre 1 · Environ 6 min</small>
<h2>Le jour où Luffy cesse de demander une place à bord</h2>
<p>À Fuchsia, Luffy fait à peu près tout ce qu’il peut pour monter sur le bateau de Shanks. À la fin du chapitre, il regarde ce même bateau s’éloigner et reste à quai de son plein gré. Qu’a-t-il donc appris entre ces deux départs pour préférer attendre dix ans et prendre la mer dans une barque ?</p>
<p><em>Les pages suivent le lecteur couleur de KPiece, couverture comprise. Les doubles pages occupent un seul numéro. Les révélations des arcs suivants sont regroupées à la fin.</em></p>
<h3>Deux sourires et une cicatrice</h3><small>Pages 2 à 9</small>
<p>Roger sourit sur l’échafaud. Il lui reste juste assez de temps pour donner à des inconnus une raison de prendre la mer. Quelques pages plus loin, un enfant perché sur la figure de proue d’un navire veut lui aussi qu’on le regarde. Il se plante une lame sous l’œil. Les pirates qui plaisantaient avec lui une seconde auparavant sont horrifiés.</p>
<p>Au bar, un pansement sur la joue, Luffy assure que ça ne lui a fait aucun mal. Shanks se souvient très bien de ses cris. La cicatrice restera, mais elle n’aura pas convaincu le capitaine. Un détail de leur dispute mérite qu’on s’y arrête. Shanks lui reproche déjà de ne pas savoir nager. Luffy n’a encore rien mangé qui l’empêche de l’apprendre.</p>
<p>Le reste de l’équipage rend la tâche du capitaine impossible. Les hommes lui vantent le plaisir de découvrir des horizons inconnus et surtout la liberté. Quand Shanks propose que l’un d’eux laisse sa place au petit, les volontaires se dérobent. Pour Luffy, cette vie a déjà un visage. C’est celui de ces hommes qui se disputent un morceau de viande, trinquent à sa santé et le laissent participer à la fête.</p>
<h3>Le crédit de Makino</h3><small>Pages 10 à 12</small>
<p>Benn Beckman, le second, essaie de lui expliquer ce qui change quand on commande. Shanks connaît les risques de la mer et doit répondre de ceux qu’il embarque. L’explication serait plus convaincante si le capitaine, à quelques pas, ne prenait un plaisir évident à provoquer son jeune admirateur.</p>
<p>Makino choisit une autre manière de lui parler. Luffy propose de régler ses repas avec son premier trésor. Shanks flaire la mauvaise affaire. La patronne accepte le marché. Elle est donc l’une des premières personnes du village à traiter le départ de Luffy comme une perspective assez sérieuse pour engager quelque chose de son côté.</p>
<p>Le temps presse. Les pirates ont fait du village leur base depuis plus d’un an et Shanks envisage encore deux ou trois allers-retours avant de mettre le cap au nord. Luffy trouve aussitôt ce qu’il va faire du délai qui lui reste. Il apprendra à nager.</p>
<h3>Le fruit est déjà dans sa main</h3><small>Pages 13 à 21</small>
<p>La porte du bar s’ouvre à la volée. Dans la petite case à droite, sous l’arrivée des brigands, Luffy a les joues pleines. Il tient un fruit entamé, couvert de spirales. Page 15, lorsque la bouteille éclate, on distingue encore le fruit dans sa main. Le lecteur a plusieurs pages d’avance sur Shanks, à condition d’avoir détourné les yeux d’Higuma.</p>
<p>Le chef des brigands veut dix tonneaux d’alcool. Makino vient de servir ses dernières bouteilles. Shanks propose la sienne, encore fermée. Higuma la brise sur lui, exhibe un avis de recherche de huit millions de berrys et se vante d’avoir tué cinquante-six personnes. La prime est lisible sur le papier. Pour les morts, on n’a que sa parole.</p>
<p>Shanks ramasse les débris et demande de quoi essuyer le sol. Higuma dégaine pour lui donner encore plus de ménage. Une fois la bande partie, les pirates éclatent de rire, leur capitaine avec eux. Luffy, lui, se sent humilié pour Shanks. Il veut partir. En le retenant par le poignet, le Roux découvre que le garçon peut continuer à marcher sans que sa main le suive.</p>
<p>Lucky Roux vérifie le coffre et montre un dessin du fruit disparu. Luffy reconnaît son dessert. Le nom donné ici est celui du Gum Gum. Le pouvoir qui vient d’allonger son bras vient aussi de lui fermer la seule voie qu’il avait imaginée pour se faire accepter à bord.</p>
<h3>Ce que le village voit de la bagarre</h3><small>Pages 22 à 29, puis 39</small>
<p>Chez le poissonnier, Luffy étire ses lèvres avec ravissement. Il a déjà trouvé une solution au problème de la noyade. Il suffira de rester dans le bateau. Le maire s’inquiète davantage de la réputation du village. Makino, elle, se demande si l’absence des pirates lui pèse. Quand Luffy reparle de l’incident, elle lui suggère qu’il faut du courage pour réussir à en rire.</p>
<p>Higuma revient. Le récit quitte le bar et retrouve Makino courant chercher le maire. Ce détour nous place dans la situation des villageois. On voit les coups, on entend que le petit a provoqué les adultes, on ignore encore les mots qui l’ont fait bondir. Higuma envisage de vendre cet enfant élastique à des forains. Le maire qui vient de lui faire la leçon se prosterne dans la poussière et offre de payer pour lui sauver la vie.</p>
<p>Il faudra attendre la page 39 pour revenir à la conversation du bar. Luffy avait lui-même reproché à Shanks sa lâcheté. Entendre les brigands tenir ce discours et parler de tuer ses amis lui est insupportable. Il a pris leur défense avant même de comprendre leur conduite.</p>
<h3>Trois façons de se servir d’un pistolet</h3><small>Pages 30 à 37</small>
<p>En retrouvant Luffy à terre, Shanks lui rappelle sa prétention à frapper aussi fort qu’un pistolet. Un brigand en pose bientôt un vrai contre la tête du capitaine. Lucky Roux tire sur l’homme à bout portant. Le morceau de viande toujours à la main, il a franchi en une case la distance qui séparait la fête du bar d’un combat mortel.</p>
<p>Beckman, lui, empoigne son fusil pour assommer les assaillants à coups de crosse. Luffy découvre ce dont étaient capables les hommes qu’il croyait trop faibles pour répondre à une insulte. Shanks pouvait laisser Higuma s’en prendre à sa dignité. Il intervient dès qu’un ami risque sa vie.</p>
<p>Pourtant, les pirates perdent le contrôle de la situation. Un écran de fumée suffit à Higuma pour enlever Luffy. Shanks s’affole et c’est à son équipage de lui rappeler qu’ils peuvent se répartir les recherches. Le second si posé au comptoir vient encore de voir son capitaine perdre son calme à cause du même gamin.</p>
<h3>Ce que Makino a raconté à Shanks</h3><small>Pages 38 à 44</small>
<p>Higuma se croit à l’abri en mer et jette son otage par-dessus bord. Le monstre côtier engloutit le brigand avec sa barque, puis ouvre la gueule sur Luffy. Quand on retrouve l’enfant dans les bras de Shanks, le cadrage laisse voir le visage du pirate et la bête qui lui fait face. Un regard et un ordre la font fuir.</p>
<p>Shanks remercie alors Luffy. Makino lui a raconté pourquoi le garçon s’était battu. C’est elle qui a porté l’histoire d’un ami à l’autre quand ils ne pouvaient plus se parler. Et c’est précisément quand Shanks sourit pour calmer l’enfant que le dessin prend assez de recul pour révéler le bras gauche manquant.</p>
<p>Au début, Luffy s’infligeait une blessure et prétendait n’avoir rien senti pour qu’on le prenne au sérieux. À présent, Shanks minimise une blessure autrement plus grave pour que Luffy ne se sente pas responsable. La première fois, le garçon avait honte d’avoir crié. Ici, ses pleurs remplissent toute la mer.</p>
<h3>Une promesse qui laisse le choix du voyage</h3><small>Pages 45 à 52</small>
<p>Sur le quai, c’est Luffy qui annonce la nouvelle. Il ne demandera plus à embarquer. Il réunira ses propres compagnons, trouvera le trésor et deviendra roi des pirates. Shanks retire alors son chapeau. La condition pour le lui rendre est de devenir un grand pirate. Il laisse à Luffy le choix des hommes, du trajet et du moment où il se sentira digne de revenir.</p>
<p>Dix ans passent. Le maire proteste encore, Makino regarde la barque s’éloigner. Le monstre côtier revient et Luffy peut enfin tenir sa plus ancienne fanfaronnade sur la puissance de son poing. La grande diagonale du bras tendu traverse la double page. Cette fois, son corps s’allonge parce qu’il a choisi où frapper.</p>
<p>Une fois le monstre écarté, Luffy pense à recruter une dizaine de compagnons, puis à se procurer un pavillon. L’ordre est joli. Avant de choisir le signe auquel le monde reconnaîtra son équipage, il veut rencontrer les gens qui navigueront sous ses couleurs.</p>
<details><summary>Après East Blue · Relire les indices sur Shanks, Nika et le chapeau</summary>
<h4>Qui devait manger le fruit ?</h4>
<p>Le récit de Who’s-Who permet de revenir sur la prise du fruit. La révélation sur Nika pose ensuite une autre question. Shanks connaissait-il son véritable nom ? À Fuchsia, la surprise des pirates porte sur ce que Luffy vient de faire. Elle ne nous dit rien de ce que leur capitaine savait avant d’entrer au bar. Dans la théorie du destin, Shanks aurait choisi de s’emparer du fruit tout en laissant ouverte l’identité de son porteur. Aucun dialogue du premier chapitre ne désigne Ace ou Luffy comme destinataire.</p>
<div class=links15>${button(37,1017,'Le transport du fruit')}${button(37,1044,'Le nom de Nika')}</div>
<h4>Le bras et la marque</h4>
<p>Une distinction change toute la théorie du pacte. Shanks aurait pu tirer avantage de la disparition d’une marque sans avoir organisé l’accident. Sa panique à la disparition de Luffy s’accorde avec un sauvetage improvisé. Pour conclure que l’amputation a rompu un pacte, il faudrait encore montrer que le lien dépend de la présence physique de la marque. La scène en mer ne montre aucun effet de ce genre.</p>
<h4>Un chapeau peut-il garder du Haki ?</h4>
<p>Le nœud confié à Emeth donne une raison précise de poser la question. Il associe un objet, une volonté conservée et un geste qui la libère. Pour le chapeau géant de Marie Geoise, il manque encore le geste et la manifestation du pouvoir. Il faut aussi garder distincts ce chapeau géant et celui que Shanks pose sur la tête de Luffy. Le seul engagement explicite sur le quai concerne le second.</p>
<div class=links15>${button(37,906,'Le chapeau géant')}${button(37,1122,'Le nœud d’Emeth')}</div></details>
</article>`}
function chapter(n){
 const matches=lectures13.entries.filter(e=>range(e.ref).some(([a,b])=>a<=n&&n<=b))
 return manga16.panel(n)+manga(n)+(Number(n)===1?dawn17():"")+(n===1200?lili():`<div class=links15>${liliBtn()}</div>`)+(matches.length?'<h3>Lectures du chapitre</h3>'+matches.map(e=>`<p>${e.fact}</p><div class=links15>${button(42,e.id,e.title)}</div>`).join(''):'')
}
// Les parcours sont rédigés dans l’ordre de lecture. Les numéros V, P, L et R commencent à zéro.
const plans=[
'V10 V11 V12 R7 V13 R4 T7 L18',
'R43 L9 T16 T29 L22 T30 T8',
'T16 L9 R43 T9 T29 L22 T35',
'V15 R8 R9 L10 T25 T26 R44',
'T44 L15 T45 T26 T27 T46',
'V18 R17 L8 R16 V20 R18 L5',
'V8 V9 L2 V15 V16 L6 V32 L16 T9',
'V0 L0 R0 V6 R3 V7 T6 R24',
'P1 P2 T34 L11 T39 T40 T41',
'T15 L7 T9 L16 R33 T37 T12',
'V8 V9 L2 V22 R5 T21 V32 R29',
'R0 L0 R3 R4 L18 T3 T7',
'V9 L2 V22 R5 L8 R16 R18 L13',
'R1 R3 T4 R8 V19 T19 R24',
'V15 R8 R9 V16 L6 L7 T15 T14',
'R37 V41 R38 L20 T28 T32 T46',
'V1 L1 R1 V7 V38 R37 T32 R35',
'T1 T2 T3 L21 R49 T28 T32',
'L6 L7 T15 R23 T17 R43 T16',
'V13 T9 L7 V32 L16 T35 T30',
'T33 T13 T12 T42 T29 P0 L23',
'V4 V18 V19 L8 R16 R17 R19 R18',
'R13 R14 T19 R15 R43 R50 L9',
'V0 L0 V1 R1 V4 V5 R2 V6 R3',
'V14 R13 V19 T16 L9 R43 R50',
'R33 T37 T35 T36 L12 T15 T12',
'L11 T41 T13 L20 T3 L21 T42',
'V16 L6 T13 T14 P15 R12 T16',
'R12 V44 T44 L15 T45 L21 R49',
'V2 V6 R3 T5 L11 T39 T41',
'V5 R1 V13 V19 V41 T32 T28 R38',
'V10 V13 R4 V18 V19 L5 V36 T23',
'V34 V35 R30 R32 V36 V37 L18 T7',
'V5 R2 V33 L17 R30 R32 R31 V35',
'V4 V6 V7 R8 R9 V19 V36 T23',
'V0 L0 R0 V6 R3 V7 R1 V5',
'V7 L1 R1 V1 R37 V38 T32',
'V0 V1 L0 R0 V23 R24 R26 V47',
'V2 V4 V5 R2 V6 R3 V7 V8 V9',
'V5 R2 V10 V13 T4 V33 L17 R30',
'V0 V3 V4 V5 V6 V7 R8 R9 T15',
'V0 R0 T1 T2 L0 R3 T3 R49',
'T34 T35 T36 T37 T38 L12 T10'
]
const block=code=>{
 const j=Number(code.slice(1)),k=code[0]
 if(k==='T'){
 const e=lectures13.entries[j-1], [pics,title,scene,why]=notes[j-1]
 return [title,[e.fact,scene,e.reading,why],+pics.split(' ')[0],42,j,'Hypothèse de lecteur · '+e.ref]
 }
 if(k==='V')return [track[j].title,[track[j].desc,...voyage[j]],track[j].eps.find(n=>byNumber.has(+n)),0,j,'Voyage']
 if(k==='P')return [tribes[j][0],[tribes[j][4],tribes[j][5],...peuples[j]],tribes[j][3].split(',').find(n=>byNumber.has(+n)),8,j+1,'Peuples']
 if(k==='L')return [threads[j][0],[threads[j][4],...liens[j]],threads[j][1].split(',').find(n=>byNumber.has(+n)),12,j+1,'Liens entre épisodes']
 const r=readings[j]
 return [r[1],r.slice(9,12),r[6],22,j+1,'Manga · Ch. '+r[7]]
}
const count=s=>s.trim().split(/\s+/).length
function essay(i){
 const [title,...intro]=essais[i],seen=new Set()
 let words=count(intro.join(' '))
 const headings=[]
 const chapters=plans[i].split(' ').map(code=>{
 const [h,paras,n,routeId,a,label]=block(code);headings.push(h)
 words+=count(paras.join(' '))
 const img=byNumber.get(+n)?.[5]
 const visual=img&&!seen.has(img)?gallery([n]):''
 if(img)seen.add(img)
 let body=paras.map((p,j)=>code[0]==='T'&&j===2?'<h4>Interprétation</h4>'+paragraphs(p):paragraphs(p)).join('')
 return `<section id="part15-${headings.length}"><small>${label}</small><h3>${h}</h3>${visual}${body}<div class=links15>${button(routeId,a,'Ouvrir la fiche')}</div></section>`
 }).join('')
 return {words,title,html:`<div class="prose15 essay15"><h2>${title}</h2>${intro.map(paragraphs).join('')}<div class=links15>${headings.map((h,j)=>`<button onclick="document.getElementById('part15-${j+1}').scrollIntoView()">${j+1} · ${h}</button>`).join('')}</div>${chapters}<button class=pill onclick="this.closest('details').open=false;document.getElementById('long15').scrollIntoView()">Fermer le dossier ↑</button></div>`}
}
function mount(i,a){
 manga16.clean()
 const target=$('long15')
 if(!target)return
 target.innerHTML=''
 target.hidden=studio.locked()
 if(target.hidden)return
 const d=essay(i)
 target.innerHTML=corpus16.search()+`<details><summary><span>Dossier de la rubrique · ${Math.ceil(d.words/200)} min · Spoilers</span><strong>${d.title}</strong></summary>${d.html}</details>`
}
const deep=(list,j,title)=>`<div class=prose15><h3>${title}</h3>${list[j].map(paragraphs).join('')}</div>`
const topic=(k,j)=>k==='peuple'?deep(peuples,j,'Histoires et héritages')+gallery(tribes[j][3].split(',').slice(0,4)):deep(liens,j,'Du premier indice à ses conséquences')
const beside=(eps,exclude=-1)=>{
 const series=[...new Set(eps.map(Number))]
 const matching=threads.map((t,j)=>[t,j]).filter(([t,j])=>j!==exclude&&t[1].split(',').some(n=>series.includes(+n))).slice(0,3)
 return matching.map(([t,j])=>`<details class=more15><summary>${t[0]} · Lien entre épisodes</summary>${topic('lien',j)}${gallery(t[1].split(',').slice(0,3))}<div class=links15>${button(12,j+1,'Toutes les scènes')}</div></details>`).join('')
}
function episodeInfo(n){
 const j=logOf(n)
 const picks=lectures13.entries.filter(e=>notes[e.id-1][0].split(' ').includes(String(n)))
 return platforms(n)+(j<0?'':`<details class=more15><summary>Contexte de l’arc · ${track[j].title}</summary>${recap(j)}</details>`)+beside([n])+picks.map(e=>`<details class=more15><summary>Théorie · ${e.title}</summary><p>${e.reading}</p>${button(42,e.id,'Lire le raisonnement')}</details>`).join('')
}
return {explainLinks,mount,recap,essay,topic,note,chapterLinks,liliBtn,platforms,chapter,beside,episodeInfo,gallery,inContext,fruit:i=>choice(fruits[i],'Le pouvoir en situation'),portrait:n=>choice(portraits[n],'Un choix décisif')}
})()
