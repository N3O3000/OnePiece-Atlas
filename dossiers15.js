const atlas15=(()=>{
const {voyage,liens,peuples,portraits,fruits,urls,essais,notes}=textes15
const paragraphs=s=>s.split('¶').map(t=>'<p>'+t+'</p>').join('')
const ext=(url,s)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${s} ↗</a>`
const button=(i,j,t)=>`<button onclick="route(${i},${j})">${t} →</button>`
const platforms=n=>`<div class="stream15"><b>${urls[n]?ext(urls[n],'Crunchyroll · Voir l’épisode '+n):n?'Épisode '+n+' · Rechercher dans la série':'Où regarder One Piece ?'}</b><div class=links15>${ext('https://www.crunchyroll.com/fr/series/GRMG8ZQZR/one-piece','Crunchyroll · Série')}${ext('https://www.disneyplus.com/fr-fr/browse/entity-cdb8e29b-7fb0-4142-9966-3b1125246df0','Disney+ · Série')}${ext('https://www.netflix.com/fr/title/80107103','Netflix · Anime')}</div><small>Les saisons, la numérotation et les langues varient selon le pays et l’abonnement.</small></div>`
const manga=n=>`<div class=stream15><b>Lire le manga ${n?'· Chapitre '+n:''}</b><div class=links15>${ext('https://mangaplus.shueisha.co.jp/titles/100020','MANGA Plus · Série')}${glenat15[n]?ext(glenat15[n],'Glénat · Chapitre '+n):''}${ext('https://www.glenat.com/glenat-manga/series-one-piece-chapitres/','Glénat · Catalogue français')}</div><small>Choisis la langue et le chapitre chez l’éditeur. Les extraits et les chapitres accessibles dépendent du catalogue.</small>
<details><summary>Lire mes scans sur cet appareil</summary><p>Sélectionne des images JPG, PNG ou WebP, ou un PDF. Les images se suivent par ordre de nom de fichier. Aucun fichier n’est envoyé au site.</p><input type=file data-scans15 multiple accept="image/jpeg,image/png,image/webp,application/pdf" aria-label="Choisir mes pages"><div class=scans15></div></details></div>`
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-image15]')
 if(!b)return
 const n=+b.dataset.image15
 const label='Épisode '+n+' · '+byNumber.get(n)[2]+' · '+location.hash
 try{await navigator.clipboard.writeText(label);b.textContent='Repère copié · Ép. '+n}
 catch{b.textContent=label}
})
let local=[]
const clear=()=>{local.forEach(u=>URL.revokeObjectURL(u));local=[]}
document.addEventListener('change',ev=>{
 const input=ev.target
 if(!input.matches('[data-scans15]'))return
 clear()
 const zone=input.nextElementSibling
 zone.replaceChildren()
 const files=Array.from(input.files).sort((a,b)=>a.name.localeCompare(b.name,'fr',{numeric:true}))
 for(let file of files){
 const pdf=file.type==='application/pdf'
 if(!pdf&&!['image/png','image/jpeg','image/webp'].includes(file.type))continue
 const u=URL.createObjectURL(file);local.push(u)
 const img=document.createElement(pdf?'iframe':'img');img.title=img.alt=file.name;img.loading='lazy';img.src=u;zone.append(img)
 if(pdf){const a=document.createElement('a');a.textContent='Ouvrir mon PDF';a.href=u;a.target='_blank';a.rel='noopener';zone.append(a)}
 }
 if(!local.length)zone.textContent='Aucune page compatible sélectionnée.'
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
function recap(i){return `<section class="prose15 trip15"><small>JOURNAL DE BORD · ÉTAPE ${i+1}</small><h2>${track[i].title}</h2><p>${voyage[i][0]}</p><p>${voyage[i][1]}</p>${gallery(track[i].eps.slice(0,3))}</section>`}
const explainLinks=(items)=>items.map(e=>`<div class="rel15 links15">${button(42,e.id,e.title)}<p>${e.fact}</p></div>`).join('')
const range=ref=>[...ref.matchAll(/(\d+)(?:–(\d+))?/g)].map(([,a,b])=>[+a,+(b||a)])
const chapterLinks=ref=>`<div class=links15>${range(ref).map(([a,b])=>button(37,a,'Manga · '+(a===b?'Ch. '+a:'À partir du ch. '+a))).join('')}</div>`
function lili(){
 return `<section class="prose15 lili15"><small>ALABASTA ET ELBAF · CH. 1084–1085 ET 1199–1200</small><h2>Les deux messages de Nefertari D. Lili</h2><p><em>Synthèse du témoignage et de ses conséquences. Les formulations sont celles de l’Atlas. Pour lire les pages originales, ouvre le catalogue du manga.</em></p>
 <h3>La lettre conservée par les Nefertari</h3><p>Quand Cobra se présente devant les Cinq Doyens, il part d’une absence. La reine qui représentait Alabasta parmi les fondateurs du Gouvernement mondial n’a jamais repris sa place dans son royaume. Son frère cadet a assuré la succession. Huit siècles plus tard, ses descendants possèdent pourtant une lettre qu’ils se transmettent. Le document donne à Cobra une raison de demander ce que signifie le D.</p>
 <p>Imu soupçonne que la dispersion des Ponéglyphes, longtemps imputée à une faute de Lili, a pu être délibérée. Pour départager ces possibilités, Imu veut savoir comment la reine a signé. Cobra révèle l’initiale. Dans les passages qu’il transmet à Sabo, l’avenir du monde, la garde des pierres et l’idée de l’aube se répondent. La scène ne livre pas chaque ligne de la lettre familiale. Le message que Cobra confie à Sabo pour Vivi et Luffy appartient aussi à ses propres derniers instants.</p>
 ${gallery([1118,1119])}
 <h3>Ce que Robin découvre à Elbaf</h3><p>Le texte conservé dans la bibliothèque répond à une autre urgence. Lili s’est réfugiée au pays des géants à l’abri de ses anciens alliés. Elle imagine des lecteurs parvenus jusqu’à cette pièce parce que la guerre a de nouveau atteint l’île. Les tambours de la Libération lui donnent un moyen de parler à des gens qu’elle ne rencontrera jamais. Joy Boy croyait que quelqu’un partagerait un jour son rêve. Cette conviction laisse ouverte l’identité de celui qui entendra l’avertissement.</p>
 <h3>Deux amis devenus adversaires</h3><p>Lili se rappelle la proximité qu’elle partageait avec Imu et Joy Boy avant la guerre. Elle aurait voulu conserver leur amitié. Depuis le camp des royaumes humains, elle a vu des soldats terrifiés par la diversité des peuples rassemblés en face. Elle-même a été émue de les voir marcher ensemble et leur a apporté une aide discrète. Son récit explique comment un même homme a pu susciter un immense attachement chez les uns et une haine profonde chez les autres.</p>
 <p>Ce point modifie la lecture de la défaite. Lili a connu personnellement les adversaires et parle depuis un camp auquel elle a désobéi. Sa position donne à son récit une valeur irremplaçable pour comprendre leur rupture. Elle ne pouvait cependant pas être témoin de chaque décision prise sur tous les fronts. Vegapunk, de son côté, mesure les conséquences de la submersion bien après la disparition des armées.</p>
 <h3>Les bâtisseurs de Noah et de Pluton</h3><p>La Galleila, conduite par Douzan, réunissait des guerriers et des bâtisseurs géants venus d’Elbaf. Lili leur attribue la construction de Noah et juge décisive leur contribution à Pluton. Ce détail rapproche deux énigmes très éloignées sur la carte. Les Rois des mers savent déplacer l’arche mais attendent qu’elle soit réparée. Les charpentiers de Water Seven, eux, ont conservé les plans d’une arme dont le navire se trouve à Wano. La piste d’un savoir commun explique pourquoi il faut chercher des artisans autant que des armes.</p>
 ${gallery([567,1082])}
 <h3>Pourquoi les enfants sont la cible</h3><p>La coalition échoue à arrêter ces guerriers au combat. Prendre leurs enfants en otages lui donne enfin un moyen de les faire céder. Lili rapporte ce qu’elle a compris en vivant parmi eux. L’enfance occupe des décennies chez les géants. Des combattants prêts à risquer leur propre vie ne peuvent accepter de sacrifier la génération qui leur succédera. Cette différence fournit à leurs adversaires un moyen de les contraindre sans vaincre leur armée de front.</p>
 <p>Lili redoute qu’Imu puisse vivre assez longtemps pour employer ce savoir une seconde fois. Au lieu d’attendre le rassemblement des alliés du libérateur, Imu pourrait commencer par prendre les enfants, immobiliser les guerriers et même les contraindre à se battre pour le camp adverse. Lorsque Robin lit ce passage, les menaces contre l’école lui donnent une portée immédiate. La bibliothèque a conservé le souvenir du piège précisément là où il peut encore servir.</p>
 <h3>Ce que la lettre laisse en suspens</h3><p>La crainte de Lili ne révèle pas le procédé qui aurait prolongé la vie d’Imu. Elle ne permet pas non plus de décider quand le D. est entré dans chaque famille, ni de savoir si la volonté de Nika a provoqué la défaite de Joy Boy. Ces trois hypothèses ont chacune besoin de preuves différentes. Pour les examiner, on peut comparer le nom que donne Cobra, le raisonnement d’Ivankov et le comportement de Luffy à Elbaf.</p>
 <div class=links15>${button(22,46,'Le dernier message de Cobra')}${button(42,8,'Lili et ses deux amis')}${button(42,36,'Les passagers de Noah')}${button(42,48,'La longévité d’Imu')}${button(8,1,'Les familles de géants')}</div></section>`
}
const liliBtn=()=>button(37,1200,'Les deux messages de Lili · dossier illustré')
function chapter(n){
 const matches=lectures13.entries.filter(e=>range(e.ref).some(([a,b])=>a<=n&&n<=b))
 return manga(n)+(n===1200?lili():`<div class=links15>${liliBtn()}</div>`)+(matches.length?'<h3>Lectures du chapitre</h3>'+matches.map(e=>`<p>${e.fact}</p><div class=links15>${button(42,e.id,e.title)}</div>`).join(''):'')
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
 clear()
 const target=$('long15')
 if(!target)return
 target.innerHTML=''
 target.hidden=studio.locked()
 if(target.hidden)return
 const d=essay(i)
 target.innerHTML=`<details><summary><span>Dossier de la rubrique · ${Math.ceil(d.words/200)} min · Spoilers</span><strong>${d.title}</strong></summary>${d.html}</details>`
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
