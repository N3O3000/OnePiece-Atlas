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
 return `<div class=prose15>${k===3?character18(person)+choice(portraits[person],'Un choix décisif'):k===5&&i===0?links18([1]):k===5&&i===1?links18([3,4,5,6,7]):''}${text?'<details><summary>Dans le voyage de Luffy · '+selected.length+' étapes</summary>'+text+'</details>':''}</div>`
}
function recap(i){return `<section class="prose15 trip15"><small>JOURNAL DE BORD · ÉTAPE ${i+1}</small><h2>${track[i].title}</h2><p>${voyage[i][0]}</p><p>${voyage[i][1]}</p>${i===0?links18([1,2]):i===1?links18([3,4,5,6,7]):''}${gallery(track[i].eps.slice(0,3))}</section>`}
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
const romance18=[
 null,
 [
  "La promesse de Fuchsia",
  "Shanks|Monkey D. Luffy|Makino|Higuma|Benn Beckman|Lucky Roux|Woop Slap|Gol D. Roger",
  [
   4
  ],
  ""
 ],
 [
  "Koby, deux ans à répondre oui",
  "Koby|Alvida|Monkey D. Luffy|Heppoko|Peppoko|Poppoko",
  [
   1
  ],
  "Le premier voyage de Luffy se termine dans un tonneau. Celui de Koby a commencé par une erreur de bateau. Les deux garçons ont donc une bonne raison de se méfier de leur talent de navigateur. Pourtant, à peine se connaissent-ils que l’un des deux envisage déjà de traverser Grand Line. Qu’est-ce qui manque à l’autre pour quitter le pont d’Alvida ?\n#Le garçon qui voulait aller pêcher\nKoby sait parfaitement comment il s’est retrouvé ici. Il voulait aller pêcher, il a embarqué sur le mauvais bateau et, depuis deux ans, il s’acquitte des corvées que lui imposent les pirates. À l’entendre raconter son histoire, on pourrait croire que la seule chose qui le retient encore est la massue d’Alvida. Puis Luffy lui demande pourquoi il n’est jamais parti.\nLa question est cruelle par sa simplicité. Koby a déjà imaginé la suite d’une tentative de fuite. Il se voit rattrapé et puni. Entre le moment où l’idée lui vient et celui où il pourrait faire un premier geste, il a le temps de vivre sa défaite tout entière. Luffy, lui, vient d’échapper de peu à la noyade et parle déjà de son prochain départ.\n#Une conversation entre deux inconnus\nLa différence devient presque comique lorsque Luffy annonce son ambition. Koby se met aussitôt à énumérer les obstacles. Il connaît assez bien les mers pour mesurer ce qu’implique la recherche du One Piece. Son interlocuteur encaisse très mal ce déluge d’objections. La discussion tourne court, le temps d’un coup sur la tête.\nEt pourtant Koby continue de poser des questions. Il finit par en poser une qui le concerne directement. Peut-on vraiment risquer sa vie pour un objectif dont on ignore si on l’atteindra ? Luffy a déjà fait ce calcul à sa manière. Ce qu’il choisit, c’est la façon dont il va employer sa vie. La durée de cette vie, elle, lui échappe.\nC’est à ce moment que Koby ose donner un nom à son propre désir. Il voudrait entrer dans la Marine et arrêter les pirates. Il confie cette ambition à un pirate, le premier à lui avoir laissé la place de l’exprimer. Le futur conflit entre leurs deux métiers existe donc dès leur première conversation.\n#La question d’Alvida\nÀ bord, chacun connaît le compliment qu’Alvida attend lorsqu’elle interroge ses hommes sur sa beauté. Le danger vient du fait que cette question a déjà une réponse obligatoire. Luffy, étranger aux habitudes du bord, répond spontanément. Il suffit que quelqu’un décrive ce qu’il voit pour que tout le cérémonial paraisse soudain ridicule.\nPour Koby, répéter une telle insolence coûte bien davantage. Il connaît la punition attendue et il n’a encore aucune raison de croire que le jeune garçon au chapeau pourra arrêter la massue. L’ordre des gestes compte ici. Quand Koby parle enfin librement, le combat qui va le tirer d’affaire reste à gagner.\nLuffy peut recevoir un coup qui aurait brisé un autre crâne. Son corps se déforme et la menace la plus familière du navire perd son efficacité. Koby vient de prendre son risque sans disposer de cet avantage. Quand on le retrouvera face aux fusils de Morgan, il aura toujours aussi peur et toujours aussi peu de moyens de se défendre.\n#Le nom qui change la route\nKoby veut rejoindre une base de la Marine. Luffy veut des compagnons. La rumeur qui circule au sujet d’un chasseur de pirates détenu par les marins leur donne soudain une destination commune. Pour Koby, le nom de Zoro devrait suffire à éviter sa cellule. Pour Luffy, c’est une excellente raison d’aller le voir.\nIl y a quelque chose de drôle dans cette première opération de recrutement. Celui qui aide le futur roi des pirates à trouver son premier équipier est précisément celui qui espère un jour pouvoir l’arrêter. Et si Luffy peut se permettre d’aller vérifier la réputation de Zoro sur place, c’est aussi parce qu’il a rencontré quelqu’un capable de lui indiquer la route."
 ],
 [
  "Le repas de Rika",
  "Rika|Ririka|Roronoa Zoro|Helmeppo|Koby|Monkey D. Luffy|Soro",
  [
   2
  ],
  "Sur le mur de la base, trois têtes apparaissent côte à côte. Luffy et Koby viennent examiner le prisonnier. La petite fille qui se glisse entre eux a déjà pris sa décision. Elle a préparé à manger pour l’homme qui fait trembler la ville.\n#Un prisonnier en plein soleil · p. 8 à 11\nLa première image de Zoro dans la cour laisse beaucoup de place au sol nu. Depuis le mur, la distance à parcourir semble dérisoire. Luffy voit immédiatement comment le libérer. Koby, lui, imagine ce qui arrivera aux habitants si le chasseur de pirates retrouve ses armes. Ils regardent la même cour et ne voient absolument pas le même danger.\nZoro entend les deux garçons. Il sait très bien utiliser sa réputation lorsqu’il laisse entendre ce qu’il pourrait faire pour récompenser celui qui le détacherait. L’arrivée de Rika change son ton. Il fait tout pour la renvoyer chez elle avant que quelqu’un ne la voie. Plus il hausse la voix, plus il a l’air de donner raison à Koby.\n#Deux façons de goûter le même plat · p. 12 à 18\nHelmeppo arrive avec une escorte. Il prend une boulette, la goûte et la recrache. Rika a mis du sucre là où il attendait du sel. La précision est importante. L’enfant a choisi ce qu’elle trouvait le meilleur. Elle pensait faire plaisir à quelqu’un qui avait faim.\nLe fils du colonel écrase les boulettes sous sa chaussure. Il s’appuie ensuite sur l’interdiction de porter assistance aux détenus pour faire jeter Rika par-dessus le mur. Le soldat hésite. Helmeppo n’a besoin que de rappeler qui est son père. De l’autre côté, Luffy rattrape la fillette. Il peut enfin entrer dans la cour et parler seul à Zoro.\nLa nourriture est toujours par terre quand Luffy s’apprête à repartir. Zoro le rappelle. Il a besoin de quelqu’un pour ramasser les restes et les lui porter à la bouche. Il doit se forcer pour avaler. Puis il demande à Luffy de transmettre ses compliments à la cuisinière. Rika ne verra ni la terre ni l’effort que lui a coûté cette bouchée. C’est précisément ce que Zoro peut encore faire pour elle depuis son poteau.\n#Le loup et le marché · p. 19 à 21\nÀ l’extérieur, Rika raconte ce qui lui a valu cette protection. Le loup d’Helmeppo menaçait les gens du village. Zoro l’a tué pour la défendre. En acceptant de rester attaché pendant un mois, il pense avoir obtenu une solution qui épargne à la famille de Rika les représailles du fils de Morgan.\nLe lecteur comprend alors pourquoi Zoro vient de refuser l’aide qu’il réclamait en apparence. Se sauver par la force lui serait peut-être possible. Tenir sa part de l’accord lui importe davantage. Toute la difficulté est de savoir si l’autre partie s’estime également engagée.\nHelmeppo répond lui-même en annonçant publiquement une exécution dans trois jours. Luffy a déjà fait une première offre à Zoro. Cette fois, après avoir frappé Helmeppo, il annonce à Koby que sa décision est prise. Entre les deux propositions, il n’a pas vu Zoro manier un seul sabre."
 ],
 [
  "La statue du colonel Morgan",
  "Morgan|Helmeppo|Rokkaku|Monkey D. Luffy|Koby|Roronoa Zoro|Rika|Ririka",
  [
   2
  ],
  "Un enfant a été frappé. Un officier demande au colonel de tenir compte des difficultés de la population. Un autre hésite à exécuter une petite fille. Morgan traite ces trois affaires avec une logique suffisamment cohérente pour qu’on puisse bientôt deviner lequel de ses propres hommes il va frapper.\n#Les comptes de la ville · p. 1 à 5\nDans la rue, Ririka doit expliquer à sa fille pourquoi la défaite d’Helmeppo ne l’a guère rassurée. La peur du lendemain entre jusque dans les conversations de famille. Au même moment, à la base, un marin s’efforce de faire comprendre à Morgan que les habitants n’ont plus les moyens de payer autant.\nMorgan entend très bien que les recettes diminuent. Il en déduit que le respect se perd. Toute la distance entre la base et la ville tient dans ce malentendu. À quelques pas de là, des soldats s’épuisent à dresser le gigantesque monument que leur chef s’est offert. Un seul regard sur le chantier suffit pour comprendre où sont passés les efforts de la garnison.\n#Ce que vaut le nom de Morgan · p. 6 à 12\nHelmeppo vient réclamer une vengeance. On s’attend presque à ce que Morgan se précipite sur celui qui a osé toucher à son fils. Il frappe Helmeppo. Le privilège que celui-ci s’attribue dans la cour repose sur une confusion que son père prend soin de corriger. Dans cette famille, un seul homme a gravi les échelons de la Marine.\nRika, en revanche, a enfreint un ordre du colonel en personne. Quand le lieutenant chargé de la tuer tente de faire entendre qu’il s’agit d’une enfant, Morgan retourne son arme contre lui. Le refus du lieutenant nous apprend quelque chose que la peur des habitants masquait jusque-là. À l’intérieur même de la base, des hommes en uniforme savent encore reconnaître un ordre indigne.\n#Deux hommes ne regardent pas le toit · p. 13 à 19\nLuffy a proposé à Zoro un marché d’une franchise douteuse. Il ira chercher son trésor, et le prisonnier embarquera avec lui en échange. Zoro proteste avec raison contre ce chantage. Reste à trouver les sabres. Luffy entend des voix en hauteur et se propulse vers le toit. Son point d’arrivée se trouve en plein milieu du chantier.\nLa chute de la statue est un accident. Luffy présente même ses excuses. Mais elle lui met sous la main le meilleur guide possible pour retrouver les armes, Helmeppo lui-même. Pendant que les soldats poursuivent les deux garçons, Koby profite de la cour dégagée pour s’attaquer aux cordes.\nCe geste lui coûterait son avenir si Morgan avait le dernier mot sur les recrutements. Koby rêve de servir dans la Marine et sa première initiative, une fois arrivé dans une base, consiste à libérer un détenu. Il lui reste à expliquer à Zoro pourquoi le marché qu’il tient tellement à respecter est déjà rompu."
 ],
 [
  "La promesse faite à Kuina",
  "Roronoa Zoro|Shimotsuki Kuina|Shimotsuki Koushirou|Koby|Helmeppo|Morgan|Monkey D. Luffy",
  [
   2,
   3,
   19
  ],
  "Luffy trouve trois sabres. Il se gratte la tête. Zoro lui a parlé d’un trésor et il ne voit aucun moyen de deviner quelle arme emporter. Dans la cour, au même instant, le lecteur va découvrir ce que l’une de ces lames signifie pour le prisonnier.\n#Le temps qu’il reste à Koby · p. 2 à 8\nLe trajet jusqu’à la chambre d’Helmeppo a laissé à Koby le temps de rejoindre Zoro. Une balle l’a blessé. Il reste pourtant au pied du poteau à travailler sur les liens pendant que le prisonnier lui conseille d’abandonner. Pour lui faire accepter de partir, il doit lui raconter l’annonce de l’exécution et la réaction de Luffy.\nKoby prend soin de dire qu’il tient avant tout à voir Zoro survivre. On mesure le chemin parcouru depuis le mur de la cour. Il imaginait alors la ville à feu et à sang si quelqu’un ouvrait les liens. À présent il a davantage à craindre des hommes qui arrivent fusil à la main. Morgan donne l’ordre de mettre les deux garçons en joue.\n#Deux mille défaites et une dernière chance · p. 9 à 13\nLe récit suspend la salve pour nous emmener au dojo. Les spectateurs connaissent déjà le résultat habituel des affrontements entre Zoro et Kuina. Après deux mille défaites, il lui reste une façon de changer les conditions du duel. Il revient la défier de nuit, avec de véritables sabres. Cette fois, la victoire de Kuina pourrait bien être la dernière chose qu’il verra.\nLa pointe s’arrête près de son visage. Il pleure. La victoire numéro deux mille un vient de confirmer ce qu’il sait déjà de son adversaire. Kuina, elle, est persuadée que les années vont lui enlever cet avantage. Les propos de son père sur les limites supposées des femmes ont installé le doute chez celle que personne ici ne parvient à battre.\nZoro réagit avec colère. Si Kuina a raison, le jour où il la dépassera, elle pourra toujours mettre sa défaite sur le compte de son corps. Lui qui s’entraîne depuis si longtemps veut qu’elle reconnaisse un jour sa victoire de la même façon qu’il reconnaît les siennes. Ils se serrent la main et s’engagent à courir tous les deux après la première place mondiale.\n#La main qui reste tendue · p. 14 à 19\nKuina meurt dans une chute d’escalier. La brutalité du passage vient aussi de sa brièveté. Le duel de nuit occupait plusieurs pages. Il suffit de quelques mots pour supprimer tous les duels à venir. Zoro demande son sabre au maître et donne à son ambition une portée nouvelle. Il veut que sa renommée parvienne jusqu’à son amie.\nLorsque le dessin revient aux fusils, on comprend enfin quelle promesse Zoro doit tenir en priorité. Luffy intercepte la salve, renvoie les balles et présente les trois armes. Il a réglé son problème de choix en les prenant toutes. Zoro règle le sien en acceptant de devenir pirate.\n#Du manga à l’écran\nDans le manga, le souvenir de Kuina surgit entre les préparatifs du peloton et les coups de feu. L’anime développe cette enfance dans l’épisode 19. En regardant cet épisode après celui de Shells Town, on découvre après coup ce que Zoro avait en tête au moment de donner sa réponse."
 ],
 [
  "Le premier ordre de Luffy",
  "Roronoa Zoro|Monkey D. Luffy|Koby|Morgan|Helmeppo",
  [
   3
  ],
  "Zoro vient de dire oui. Luffy est si heureux d’avoir trouvé un compagnon qu’il en oublie les cordes. Pendant quelques instants, le premier travail du nouveau membre de l’équipage consiste à rappeler à son capitaine qu’il serait temps de le détacher.\n#Trois lames contre toute une rangée · p. 1 à 7\nMorgan a identifié le problème posé par les balles. Il ordonne de passer aux sabres. Luffy s’acharne sur un nœud trop serré alors que Zoro réclame de quoi le trancher. À quelques pas de là, Koby voit la première ligne de soldats fondre sur eux. La case suivante fait disparaître le poteau derrière un enchevêtrement de lames.\nPour comprendre la position de Zoro, il faut suivre les poignées. Ses deux mains sont occupées. La troisième lame passe devant son visage, tenue entre les dents. Les trois armes qui embarrassaient Luffy dans la chambre d’Helmeppo ont chacune trouvé leur place. Les soldats, eux, n’osent plus avancer d’un pouce.\nZoro profite de cette immobilité générale pour préciser les conditions de son engagement. Il accepte ce que le mot pirate va faire à sa réputation. Il prévient aussi Luffy de ce qui l’attend s’il l’empêche un jour de devenir le meilleur sabreur du monde. Son capitaine accueille la menace avec un enthousiasme déconcertant. À ses yeux, cette ambition donne tout son sens au recrutement.\n#Baisse-toi · p. 7 à 14\nLuffy demande à Zoro de baisser la tête. L’espace d’un instant, le sabreur doit quitter la position qui vient de lui sauver la vie et se fier au garçon rencontré quelques minutes plus tôt. Une jambe balaie la rangée au-dessus de lui. La double page laisse toute la place à la trajectoire du coup, d’un bout à l’autre du groupe.\nAu milieu de l’agitation, un détail fait changer Zoro de cible. Morgan vient d’ordonner aux soldats qui ont avoué leur peur de se tirer une balle dans la tête. Plusieurs portent effectivement leur arme à leur tempe. Zoro comprend maintenant quel homme commande cette base. Luffy est déjà parti à sa rencontre.\n#La seconde où le capitaine tourne le dos · p. 15 à 22\nLa hache de Morgan entame le sol, puis brise la pierre. Pour Luffy, rester sur place et encaisser comme il l’a fait devant les fusils serait une bien mauvaise idée. Il esquive, riposte et se retrouve bientôt au-dessus du colonel. Helmeppo choisit ce moment pour intervenir avec un pistolet contre la tête de Koby.\nKoby prend la parole avant que les autres aient décidé quoi faire de lui. Il accepte le risque. Luffy le croit et arme son poing en direction d’Helmeppo. Pour y parvenir, il tourne le dos à Morgan qui se relève, hache levée. Koby le voit et tente de le prévenir.\nLa dernière page répartit les adversaires entre les deux nouveaux compagnons. Luffy a pu se consacrer à Koby parce que Zoro couvrait son dos. C’est après avoir porté ce coup que le sabreur s’adresse enfin à lui comme à son capitaine. Il a fallu un combat entier pour donner à ce titre un sens que les deux garçons partagent."
 ],
 [
  "Le salut interdit de Shells Town",
  "Koby|Ripper|Roronoa Zoro|Monkey D. Luffy|Rika|Ririka|Morgan|Alvida",
  [
   3
  ],
  "Morgan tombe. Zoro se retourne vers les soldats et attend la suite. Ils lèvent les bras. Il faut un instant à Luffy pour comprendre que la garnison fête la défaite de son propre chef. Puis son premier compagnon s’écroule à son tour.\n#Neuf jours de faim · p. 2 à 7\nÀ table, Zoro explique enfin combien de temps il a tenu dans la cour. Neuf jours. Luffy, qui vient de manger davantage que le prisonnier, ferait presque oublier cet exploit. Rika demande combien de personnes composent désormais l’équipage. La réponse tient sur deux doigts. Pour aller sur Grand Line, c’est bien peu.\nKoby connaît les dangers de la route. Il se lance dans ses explications avant de réaliser que, cette fois, ce ne sont plus ses affaires. Luffy et Zoro vont bientôt partir. Lui n’a encore adressé aucune demande officielle à la Marine. Il vient pourtant d’aider deux pirates à mettre un colonel hors de combat, devant de nombreux témoins.\nIl s’inquiète surtout de ce qu’on apprendra de ses deux années chez Alvida. Il a fallu tout ce temps pour qu’il trouve enfin des amis. Pour la première fois depuis qu’il les connaît, la compagnie de ces amis risque de lui fermer la porte qu’ils l’ont aidé à atteindre.\n#Une très mauvaise recommandation · p. 8 à 15\nL’officier qui entre au restaurant a une dette envers les deux pirates. Il leur laisse une chance de partir sans alerter immédiatement ses supérieurs. Les habitants protestent contre leur expulsion. Luffy et Zoro, eux, se lèvent et remercient leurs hôtes. Le plus difficile paraît fait quand l’officier demande si le garçon aux lunettes appartient à leur groupe.\nKoby nie. Luffy entreprend alors de raconter sa rencontre avec une certaine femme pirate, en prenant tout son temps. Il va jusqu’à évoquer la durée du séjour à bord. Koby le supplie de se taire, puis le frappe au visage. Luffy riposte avec un tel entrain qu’il faut les séparer.\nLe dessin laisse à Koby quelques instants pour comprendre le service que Luffy vient de lui rendre. Aux yeux de l’officier, deux garçons qui se battent ainsi ont bien peu de chances de naviguer ensemble. Mais il y a une limite à cette mise en scène. Luffy peut faire sortir Koby de son équipage imaginaire. Il ne peut pas le faire entrer dans la Marine.\n#Qui a le droit de désobéir ? · p. 16 à 20\nLe garçon se présente, offre de commencer par les corvées et annonce jusqu’où il veut monter. Il accepte de reprendre des tâches qui ressemblent fort à celles qu’il accomplissait sur le bateau d’Alvida. Une différence change tout à ses yeux. Cette fois, il vient lui-même de les demander.\nSur le quai, Koby salue les garçons qui s’éloignent. Les marins savent ce que le règlement leur interdit. L’officier choisit de les faire saluer tous ensemble et leur impose une privation de repas qui le concerne lui aussi. Quelques pages plus tôt, le même uniforme servait à ordonner aux hommes de retourner leurs armes contre eux. Voilà une autre manière de partager les conséquences d’un ordre.\n#La dernière erreur du voyage\nLuffy et Zoro sont ravis de leur premier recrutement. Sur l’eau, il manque pourtant quelqu’un qui sache où diriger la barque. En laissant à terre le seul de leurs compagnons qui prenait au sérieux les problèmes de navigation, ils viennent de donner au prochain membre de l’équipage une excellente raison de se rendre indispensable."
 ]
]
function links18(ids){
 if(!ids.length)return ''
 return '<div class="prose15"><strong>Romance Dawn · Lecture suivie</strong><div class="links15">'+ids.map(i=>button(37,i,'Ch. '+i+' · '+romance18[i][0])).join('')+'</div></div>'
}
const filter18=fn=>romance18.map((a,i)=>a&&fn(a)?i:0).filter(Boolean)
const character18=name=>links18(filter18(a=>a[1].split('|').includes(name)))
function read18(i){
 const row=romance18[i]
 if(!row)return i===0?links18(filter18(()=>true)):''
 const [title,names,episodes,body]=row
 const people=names.split('|').map(name=>cast.findIndex(c=>c[0]===name)).filter(j=>j>=0)
 const steps=romance18.slice(1).map((a,j)=>j+1===i?'<strong aria-current="page">Ch. '+i+'</strong>':button(37,j+1,'Ch. '+(j+1))).join('')
 const prose=i===1?dawn17(): '<section class="prose15"><small>East Blue · Chapitre '+i+' · Lecture suivie</small><h2>'+title+'</h2>'+body.split('\n').map(p=>p.startsWith('#')?'<h3>'+p.slice(1)+'</h3>':'<p>'+p+'</p>').join('')+'</section>'
 return '<section class="prose15"><small>Romance Dawn · Chapitres 1 à 7</small><div class="links15">'+steps+'</div></section>'+prose+'<section class="prose15"><h3>Les personnages du chapitre</h3>'+('<div class="relatives">'+people.map(j=>'<button onclick="route(21,'+(j+1)+')">'+picture(cast[j][5],cast[j][0])+cast[j][0]+'</button>').join('')+'</div>')+'<h3>Du côté de l’anime</h3><div class="links15">'+episodes.map(n=>'<button onclick="episode('+n+')">Épisode '+n+'</button>').join('')+'</div><div class="links15">'+(i>1?button(37,i-1,'Précédent · '+romance18[i-1][0]):'')+button(0,i<3?0:1,'Sur la frise')+(romance18[i+1]?button(37,i+1,'Suite · '+romance18[i+1][0]):button(0,2,'Orange Town'))+'</div></section>'
}
function chapter(n){
 const matches=lectures13.entries.filter(e=>range(e.ref).some(([a,b])=>a<=n&&n<=b))
 return read18(Number(n))+manga(n)+manga16.panel(n)+(n===1200?lili():`<div class=links15>${liliBtn()}</div>`)+(matches.length?'<h3>Lectures du chapitre</h3>'+matches.map(e=>`<p>${e.fact}</p><div class=links15>${button(42,e.id,e.title)}</div>`).join(''):'')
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
 return platforms(n)+links18(filter18(a=>a[2].includes(+n)))+(j<0?'':`<details class=more15><summary>Contexte de l’arc · ${track[j].title}</summary>${recap(j)}</details>`)+beside([n])+picks.map(e=>`<details class=more15><summary>Théorie · ${e.title}</summary><p>${e.reading}</p>${button(42,e.id,'Lire le raisonnement')}</details>`).join('')
}
return {explainLinks,mount,recap,essay,topic,note,chapterLinks,liliBtn,platforms,chapter,beside,episodeInfo,gallery,inContext,fruit:i=>choice(fruits[i],'Le pouvoir en situation'),portrait:n=>character18(n)+choice(portraits[n],'Un choix décisif')}
})()
