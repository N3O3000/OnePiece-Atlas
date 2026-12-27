const crew10=['Gol D. Roger','Rocks D. Xebec','Shiki','Marshall D. Teach','Monkey D. Dragon']
const themes10=['Roger','Rocks','Shiki','Barbe Noire','Révolutionnaires','Dates incertaines']
const codes10='RXSTA?'
const intents10=[
'De sa rencontre avec Rayleigh à sa mort sur l’échafaud, suis la question qui oblige Roger à repartir après Lodestar.',
'De la Rêverie à God Valley, compare le rapport officiel de la Marine au récit des survivants.',
'Pourquoi le Lion d’or veut-il s’allier à Roger, puis venger son arrestation ? Le récit vient du chapitre spécial 0 du manga.',
'De mousse à empereur, suis les occasions que Teach provoque et celles qu’il saisit en chemin.',
'De la colère de Dragon à Ohara au blocus de Marie Joie, suis les choix de l’Armée révolutionnaire.',
'On connaît la scène sans toujours connaître le jour, l’année ou l’ordre exact. Sa place entre deux événements sert de repère de lecture.']
const tagOld10={26:'XR',28:'R',29:'R',30:'R',31:'A',46:'T',51:'A',53:'A'}
dates.forEach((v,i)=>{v[6]=i;v[7]=(tagOld10[i]||'')+(/≈|Durant|Vers la fin|charnière/.test(v[1])?'?':'')})
dates.push(...events10)
dates.sort((a,b)=>a[6]-b[6])
let mode10=0,query10='',compact10=false
function timeline(n){
 mode10=n;query10=''
 $('bodyPage').innerHTML=`<div class=world10>
 <div class=row10>${['Toutes les époques',...epochs].map((e,i)=>entry(e,into(1,i))).join('')}</div>
 <div class=row10><b>Suivre un fil</b>${themes10.map((t,i)=>entry(t,into(1,i+7))).join('')}</div>
 <div class=tools><input id=filter placeholder="Filtrer par événement, chapitre ou nom…" aria-label="Filtrer la frise"><button class=pill id=compact10>${compact10?'Développer':'Vue compacte'}</button></div></div>
 <div id=total></div><div class=chron id=timelineRows></div>`
 document.querySelectorAll('.world10 .row10 button').forEach((b,i)=>b.classList.toggle('sel',i===n))
 $('filter').oninput=()=>{query10=$('filter').value;draw10()}
 $('compact10').onclick=()=>{compact10=!compact10;$('compact10').textContent=compact10?'Développer':'Vue compacte';draw10()}
 draw10()
}
function draw10(){
 let m=mode10,last='',cnt=0,who=crew10[m-7],key=codes10[m-7]
 let html=dates.map(([k,w,t,d,r,p,order,tags,img],i)=>{
 let meta=themes10.filter((_,j)=>tags.includes(codes10[j])).join(' ')
 let title=norm([w,t,d,r,meta,tags.includes('T')?'Teach Barbe Noir':'',tags.includes('A')?'Armée révolutionnaire':''].join(' '))
 if((m>6?!tags.includes(key):m&&+k!==m-1)||!title.includes(norm(query10)))return ''
 let head=k===last?'':`<h2 class=heading>${epochs[k]}</h2>`;last=k;cnt++
 let port=slugs.indexOf(p),rel=cases.findIndex(x=>x[2]===p),artPath=img||artOf(p)
 let source=r.split(/ · |,/).map(x=>x==='0'?'<a href="https://onepiecewiki.org/fr/chapters/one-piece-0" target="_blank" rel="noopener">Ch. 0 ↗</a>':ref(x)).join(' ')
 let epRef=({23.8:523,25.1:957,25.3:966,27.1:965,27.3:400,27.4:966,28.1:967,28.2:967,28.3:968,28.4:968,29.1:968,29.3:461,31.1:1097,35.2:316,36.2:1133,40.1:325,41.1:53,42.2:147,44.1:316,44.2:325,45.1:447,46.1:485,50.1:880,51.1:1119,52.1:1087,52.2:1093,53.1:1119,53.2:1122})[order]
 let more=`${source} ${epRef?entry('Ép. '+epRef,'episode('+epRef+')'):''} ${port>=0&&port<48?entry('Voir le lieu','detail(5,'+port+')'):''} ${rel>=0||k==='1'?entry('Dossier',into(2,Math.max(0,rel))):''} ${[...tags].map(c=>c==='?'||c===key?'':entry(themes10[codes10.indexOf(c)],into(1,7+codes10.indexOf(c)))).join('')} ${order===55?entry('Lire la fresque',into(20)):''}`
 let body=`${picture(artPath,t)}<p>${d}</p><div class=out10>${more}</div>`
 return head+`<div class=moment><div class=when>${w}${tags.includes('?')?'<small>Datation incertaine</small>':''}</div><article>${compact10?'<details><summary>'+t+'</summary>'+body+'</details>':'<h3>'+t+'</h3>'+body}</article></div>`
 }).join('')
 $('timelineRows').innerHTML=html||'<p>Aucun événement dans cette sélection.</p>'+entry('Retirer les filtres',into(1))
 $('total').innerHTML=`<div class=total10><b>${cnt} événement${cnt===1?'':'s'} · ${m>6?themes10[m-7]:m?epochs[m-1]:'Histoire du monde'}</b> ${who?entry('Fiche de '+who,into(21,personId(who)+1)):''}<p>${intents10[m-7]||'Les années sont comptées depuis le présent du récit après l’ellipse. Le signe ≈ indique une estimation. Les scènes parallèles ne sont pas forcément simultanées.'}</p></div>`
}
const originalMarks=marks.splice(0,marks.length,...pins10)
ideas.push(['Fresque','Le soleil volé','elbaf.webp','Et si le vol du soleil avait fourni l’énergie des armes antiques, déclenché la guerre et rendu les arches nécessaires ?','Des étoiles circulent entre une embarcation, des porteurs et les engrenages.','Le Harley distingue trois mondes. La fresque peut condenser des âges différents.','Il faudrait savoir ce que transporte la barque et dater les deux arches.','1138,1115,1116,1065,649,1085,1035,1077', [personId('Nefertari D. Lili'),personId('Joy Boy'),personId('Franky'),personId('Nico Robin')]])
const routes10=[[4,8,25,7,18],[10,12,15,9,20],[15,16,17,19,22,26],[14,21,24,5,13],[1,2,3,6,11,23]]
const routeTitles10=['Le soleil et la flotte','Les deux Minks','Le trajet de l’énergie','Les géants et les monstres','Lire le décor']
function context10(){
 return `<h1>La fresque d’Elbaf</h1><p class=lead>Au chapitre 1138, Ripley montre à Franky une peinture laissée par des enfants à l’époque du Siècle oublié. En parallèle, Robin lit le Harley, le texte sacré des géants.</p>
 <details class=hint10><summary>Pourquoi mettre le texte et l’image en regard ?</summary><p>Le Harley évoque trois mondes. Le premier associe le désir humain, le soleil interdit et le soulèvement des esclaves. Le deuxième fait intervenir la lune, la guerre et une mer en colère. Le troisième ouvre la possibilité de retrouvailles. Sur le mur, Adam sépare surtout deux grands ensembles. Aucun cartouche ne répartit les scènes entre ces trois temps.</p><p>Commence par le personnage de Franky au premier plan. Compare ensuite une forme de chaque côté de l’arbre. Une ressemblance peut faire naître une hypothèse sans fournir la date, le nom ni le camp d’une silhouette.</p>${cite8('1138,1136,1115')}</details>
 <div class=shortcuts>${entry('Théorie du soleil volé →',into(17,21))}${entry('Les D.échus',into(17,1))}${entry('Le Siècle oublié',into(1,2))}</div>`
}
function prevWall10(){
 return '<details class=hint10><summary>Retrouver les 19 observations de la première version</summary>'+originalMarks.map(([, ,t,d,h,ch])=>'<h3>'+t+'</h3><p>'+d+' '+h+'</p>'+cite8(ch)).join('')+'</details>'
}
const linkMark10=(n,local=true)=>entry(n+' · '+marks[n-1][2],local?'mark8('+(n-1)+')':into(20,n))
function focus8(i){
 const [x,y,t,d,h,ch,others]=marks[i]
 const crop10=([a,b,name],title)=>`<div class=window10><img src="elbaf.webp" alt="${name}" style="left:${Math.max(-260,Math.min(0,50-3.6*a))}%;top:${Math.max(-183,Math.min(0,50-2.83*b))}%">${title?'<span>'+title+'</span>':''}</div>`
 let match=({9:11,11:9,7:24,24:7,13:20,20:13,16:25,25:16})[i]
 return `<div class=pair10>${crop10(marks[i],match?i+1:'')}${match?crop10(marks[match],match+1):''}</div><div><div class=label>Repère ${pad(i)} / 26</div><h2>${t}</h2><p><b>Sur le dessin</b> · ${d}</p><p><b>${i===0?'Contexte':'Théorie de lecteur'}</b> · ${h}</p>${cite8(ch)}
 <h3>À comparer</h3><div class=shortcuts>${others.map(n=>linkMark10(n)).join('')}</div></div>`
}
function wall8(active){
 return `<div class=wall><div class=wallTop><b>26 repères · Choisis un numéro</b><button onclick="big(this)"><img hidden src="elbaf.webp" alt="Fresque d’Elbaf, chapitre 1138">Original ↗</button></div>
 <div id=scroll10><div class=panel8><img src="elbaf.webp" alt="La bataille à gauche d’Adam et les machines à droite">${marks.map(([x,y,t],i)=>`<button style="left:${x}%;top:${y}%" aria-label="${i+1} · ${t}" title="${t}" aria-pressed="${active===i}" onclick="mark8(${i})">${i+1}</button>`).join('')}</div></div>
 <div class=wallNav10><button aria-label="Repère précédent" onclick="mark8((+$('hot8').value+25)%26)">←</button><select id=hot8 aria-label="Choisir un détail" onchange="mark8(+this.value)">${marks.map((v,i)=>`<option value=${i} ${i===active?'selected':''}>${pad(i)} · ${v[2]}</option>`).join('')}</select><button aria-label="Repère suivant" onclick="mark8((+$('hot8').value+1)%26)">→</button></div>
 <div class=compare8 id=compare8 aria-live=polite>${focus8(active)}</div>
 <details class=hint10><summary>Les 26 repères par sujet</summary>${routes10.map((a,i)=>'<h3>'+routeTitles10[i]+'</h3>'+a.map(n=>linkMark10(n)).join('')).join('')}</details>
 <div id=near8>${current===20?related8(marks[active][5])+guess8(marks[active][5]):''}</div></div>`
}
function center10(i){
 let frame=$('scroll10')
 if(frame)frame.scrollLeft=frame.scrollWidth*marks[i][0]/100-frame.clientWidth/2
}
function wallJump8(){ $('hot8').parentNode.scrollIntoView({block:'start'}) }
function mark8(i){
 $('hot8').value=i;center10(i)
 document.querySelectorAll('.panel8 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('compare8').innerHTML=focus8(i)
 if(current===20){currentArg=i+1;jump10(20,i+1);studio.after(20,i+1);history.replaceState(history.state,'','#fresque/'+(i+1));$('near8').innerHTML=related8(marks[i][5])+guess8(marks[i][5])}
 $('compare8').scrollIntoView({block:'nearest'})
}

function sun10(){
 const parts=[
 ['Le soleil entre les mains du pouvoir','Je pars d’un geste. La créature ailée tient une lumière qui devrait appartenir au ciel entier. Si elle vient de la dérober, la privation explique pourquoi des peuples aussi différents prennent la mer. Le combattant au bouclier pourrait tenter de rendre le soleil à tous. Le motif répété sur la voile suggère alors un allié. Est-ce Lili, venue combattre ou mettre les civils en sûreté ? La silhouette est trop petite pour en décider.',[4,8,25]],
 ['Quand le soleil manque, que reste-t-il ?','Je regarde les deux Minks. Celui du bas accompagne une flotte. L’autre se trouve très haut près des branches. Leur peuple peut tirer une force nouvelle de la pleine lune. Les deux positions pourraient figurer le passage entre deux états, ou deux rôles dans un monde privé de soleil. La présence d’Ener dans les mini-aventures des couvertures donne un autre sens au ciel. Une ancienne cité et des machines y attendent une décharge électrique. Je me demande si l’Arche Maxim a eu un ancêtre à Birka et si Ener reviendra prendre part au conflit.',[10,12,15,16]],
 ['Des corps capables de résister','King a servi de sujet d’expérience avant que Kaido l’emmène avec lui. Les Séraphins portent à leur tour des attributs lunariens. J’imagine que le Gouvernement aurait pu convoiter une énergie liée à leur flamme en plus de leur résistance. Ce serait un mobile possible à la traque de ce peuple. Il manque trois preuves indépendantes, une origine lunaire, la possibilité de transférer cette énergie et son utilisation par une arme.',[9,20,13]],
 ['Du ciel aux entrailles de la terre','Je fais suivre à une seule étoile le parcours entier. Elle quitte un engin volant, rejoint la barque, passe de main en main, descend par les plateformes et arrive au milieu des roues. Deux personnes semblent y travailler. Les auréoles de ceux qui remontent me rappellent les coiffures des Dragons célestes. Je retrouve ma question sur les D.échus. Qui aurait choisi de redescendre et de vivre avec ceux dont le travail fait tourner cette civilisation ?',[16,17,19,22,26]],
 ['Et si la Mother Flame remplaçait ce qui a été perdu ?','Vegapunk reconnaît une technologie qui dépassait la sienne. Une fraction de la Mother Flame a permis de réactiver une arme. Si le prélèvement des étoiles exigeait ce savoir ancien, le monde actuel aurait dû inventer une autre alimentation. Cela expliquerait pourquoi posséder une arme ne permettrait pas de l’utiliser à volonté. Il reste à démontrer que l’étoile, le soleil tenu dans la main et le carburant des machines désignent la même chose.',[26,4,13]],
 ['Une guerre et deux voies de secours','Les armes auraient fait monter les eaux. D’un côté, une arche aurait recueilli ceux qui pouvaient encore embarquer sur la mer. De l’autre, la voie des airs aurait offert une issue aux peuples du ciel. La sirène donne un pilote possible à Noah grâce aux Rois des Mers. La baleine et ses passagers suggèrent une troisième manière de traverser un monde noyé. Les 200 mètres annoncés par Vegapunk couvrent un siècle. Ils ne donnent pas la vitesse de chaque catastrophe.',[18,7,23,3]],
 ['Deux moitiés, trois temps possibles','Si on lit de gauche à droite, la guerre précède le monde industriel. Si on lit de droite à gauche, la production d’énergie rend la guerre possible. Si les deux scènes sont simultanées, des ouvriers alimentent les armes au moment où les navires affrontent le voleur du soleil. Même le souffle entre les deux monstres devient alors ambigu. Une traduction contextualisée du Harley par Robin, un texte daté sur Noah ou une seconde image du même emblème permettrait de départager ces lectures.',[2,14,21,24,5,6,11]]]
 return `<p class=lead>Et si le vol du soleil avait déclenché une guerre pour l’énergie, puis une course pour sauver les peuples des eaux ?</p><p>Théorie personnelle de l’auteur du site, racontée à la première personne. Les numéros ouvrent les détails du dessin sur lesquels repose chaque étape.</p>
 <div class=shortcuts>${entry('Ouvrir la fresque',into(20))}${entry('Ma théorie des D.échus',into(17,1))}${entry('Le Siècle oublié',into(1,2))}</div>
 <div class=paper8>${parts.map(([t,d,ns],i)=>`<h2>${i+1} · ${t}</h2><p>${d}</p><div class=shortcuts>${ns.map(n=>linkMark10(n,false)).join('')}</div>`).join('')}</div>
 <h2 class=heading>Confronter la théorie au dessin</h2>${wall8(3)}${cite8('1138,1115,1116,1065,1077,649,472')}`
}
const groups10=[['Se repérer',[0,1,6,5,7,12]],['Mener l’enquête',[20,17,2,9,19,18]],['Connaître les personnages',[3,21,15,8,22,13]],['Consulter les collections',[4,10,11,16]]]
const labels10=['Voyage de Luffy','Histoire du monde','Siècle oublié','Personnages','Fruits du démon','Îles et pays','Carte interactive','Guide des épisodes','Peuples','Mystères du One Piece','Bestiaire','Objets et exploits','Liens entre épisodes','Réponses d’Oda','Explorer','Évolutions','Lames d’exception','Théories','Paroles et récits','Ponéglyphes','Fresque d’Elbaf','Biographies','Citations','Accueil']
const tips10=['Avance d’escale en escale avec les flèches. Retrouve les épisodes et les personnages sous la frise.','Choisis une époque ou suis un protagoniste. Les retours en arrière sont replacés à la date des faits.','Choisis un dossier pour séparer les révélations du manga des points à vérifier.','Cherche un nom ou un équipage. Ouvre un portrait pour consulter les affiliations et les liens de famille.','Filtre par type de pouvoir ou cherche le porteur du fruit.','Choisis une mer ou cherche un lieu pour retrouver son histoire.','Choisis une escale puis zoome pour suivre la route. Les positions sont schématiques.','Tape un numéro ou choisis un arc pour retrouver la scène et ses conséquences.','Choisis un peuple pour voir ses particularités et les personnages connus.','Compare les indices et retrouve les passages qui les relient.','Choisis une créature pour retrouver son habitat et ses apparitions.','Retrouve les armes antiques, les navires et les objets transmis.','Compare deux scènes pour comprendre ce que la seconde révèle sur la première.','Retrouve les précisions de l’auteur et vérifie leur origine dans les volumes.','Toutes les rubriques sont regroupées par usage. Une recherche accepte aussi un épisode ou un nom japonais romanisé.','Compare les transformations successives et leurs limites.','Compare les grades, les propriétaires et le parcours des lames.','Chaque piste expose les indices, les objections et ce qui permettrait de conclure.','Retrouve le sens des témoignages et les chapitres correspondants.','Localise les pierres et distingue les textes connus des inscriptions encore cachées.','Choisis un repère pour agrandir une zone, puis compare les motifs qui se répondent.','Les événements de chaque vie sont classés dans leur ordre historique.','Lis les extraits japonais, leur traduction et le détail des scènes.']
nav.push('Accueil');links.push('accueil')
const directory10=()=>`<div class=directory10>${groups10.map(([title,ids])=>`<div><h3>${title}</h3>${ids.map(i=>`<button onclick="route(${i})">${labels10[i]} <span>›</span></button>`).join('')}</div>`).join('')}</div>`
function menu10(){compass12.menu()}
function jump10(i,a){
 let el=$('crumb10')
 el.hidden=i===23
 const group=groups10.find(([,ids])=>ids.includes(i))
 let sub=({42:lectures13.entries[a-1]?.title,1:themes10[a-7]||epochs[a-1],17:ideas[a-1]?.[1],20:marks[a-1]?.[2],21:cast[a-1]?.[0],22:readings[a-1]?.[1],19:relics[a-1]?.[0],18:words[a-1]?.[1]})[i]
 document.title=(sub||labels10[i])+' · Atlas de Grand Line'
 if(i===23){document.title='One Piece · Atlas de Grand Line';return}
 const j=compass12.owner(i),section=i===40?compass12.paths[a][0]:labels10[i]
 el.innerHTML=`<button class=back14 onclick="back14()">← Retour</button><div class=line10><button onclick="route(23)">Accueil</button>${j<0?'':'<span>›</span><button onclick="route(40,'+j+')">'+compass12.paths[j][0]+'</button>'}<span>›</span><button onclick="route(${i},${i===40?a:0})">${section}</button>${sub?'<span>›</span><b>'+sub+'</b>':''}</div>${compass12.intro(i)}`
}
function searchFor10(s){searchAll();$('needle').value=s;$('needle').oninput()}
function start10(){
 const last=track.length-1
 const feature=(i,a,img,tag,title,caption)=>`<button class=tile14 onclick="route(${i},${a})">${picture(img)}<span><small>${tag}</small><strong>${title} ↗</strong><span>${caption}</span></span></button>`
 pages.innerHTML=`<div class="port14">
 <section class="atlasHero14"><div>
 <small>ONE PIECE &nbsp; / &nbsp; L’ENCYCLOPÉDIE DES FANS</small>
 <h1>Atlas de Grand Line</h1>
 <p>Suis la route de Luffy et des Chapeaux de paille, de leur première rencontre aux mystères d’Elbaf.</p>
 <form role="search" onsubmit="searchFor10($('mainSearch10').value.trim());return false"><input type="search" id=mainSearch10 autocomplete="off" aria-label="Rechercher dans l’Atlas" placeholder="Personnage, île, chapitre…"><button type=submit>Rechercher</button></form>
 <button class=guard14 onclick="route(38)">Régler les spoilers selon ma progression →</button>
 </div></section>
 <div class="deck14">
 <section class="news14">
 <div><small>DERNIÈRE ESCALE DE L’ATLAS &nbsp; / &nbsp; SPOILERS</small><h2>Cap sur Elbaf</h2>
 <p>Robin retrouve Saul et les livres sauvés d’Ohara. Dans l’arbre Adam, une fresque raconte-t-elle la même histoire que le Harley ?</p>
 <div class=buttons14><button onclick="route(0,${last})">Rejoindre l’équipage →</button><button onclick="route(20)">Voir la fresque</button></div></div>
 <button class=map14 onclick="route(20)" aria-label="Explorer la fresque d’Elbaf">${picture('elbaf.webp','Fresque d’Elbaf')}</button>
 </section>
 <div class="links15 media15">${entry('Lire le manga et mes scans',into(37))}${entry('Regarder les épisodes',into(7))}${atlas15.liliBtn()}</div>
 <section><div class=section14><h2>Théories à la une</h2><button onclick="route(42)">Les ${lectures13.entries.length} fiches →</button></div>
 <div class=tiles14>
 ${feature(42,34,track[29].img,'Île des Hommes-Poissons','La promesse de Joy Boy','À quoi sert de gagner la surface si les discriminations y attendent toujours les hommes-poissons ?')}
 ${feature(42,43,track[30].img,'Punk Hazard','Une armée de géants ?','Pourquoi le Gouvernement mondial et Big Mom s’intéressent-ils aux mêmes expériences ?')}
 ${feature(42,31,track[26].img,'Les D.échus','Le choix de Teach','Deux pirates, une même initiale. Que deviennent les rêves de liberté quand on veut aussi régner ?')}
 </div></section>
 <section><div class=section14><h2>Explorer One Piece</h2><button onclick="menu10()">Tout le sommaire →</button></div>
 <div class="tiles14">
 ${feature(40,0,'stills/967.webp','01 / Voyage','Suivre l’histoire',track.length+' étapes, du départ de Luffy à Elbaf. Retrouve les arcs et les épisodes.')}
 ${feature(40,1,'sea.webp','02 / Encyclopédie','Explorer le monde','Parcours la carte, les équipages et les fruits du démon.')}
 ${feature(40,2,'stills/194.webp','03 / Mystères','Enquêter','Compare les Ponéglyphes, les récits et les théories de lecteurs.')}
 </div></section>
 <details class=deep12><summary>Accès directs aux dossiers et aux collections</summary>${directory10()}
 <div class=shortcuts>${[[24,0,'Tableau d’enquête'],[27,0,'Dossier lunaire'],[32,0,'Journal du monde'],[17,1,'Les D.échus'],[17,21,'Le soleil volé'],[20,10,'Les deux Minks'],[1,12,'Shanks et Teach'],[40,3,'Mes outils']].map(([i,a,t])=>entry(t,into(i,a))).join('')}</div>
 </details>${compass12.handy()}
 </div></div>`
}
