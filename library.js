const $=id=>document.getElementById(id),nav=['Frise','Histoire du monde','Siècle oublié','Personnages','Fruits du démon','Îles & pays','Carte','Épisodes','Peuples','Mystères','Bestiaire','Objets et exploits','Liens entre épisodes','Les réponses d’Oda'],links=['frise','histoire','siecle-oublie','personnages','fruits','iles','carte','episodes','peuples','mysteres','bestiaire','objets','liens','oda']
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const entry=(n,k,el='button')=>`<${el} class=pill onclick="${k}">${n}</${el}>`
const picture=(p,n='',cl='')=>p?`<img loading="lazy" class="${cl}" src="${p}" alt="${n}">`:`<div class=missing>${n.slice(0,1)}</div>`
const artOf=n=>art[slugs.indexOf(n)]?.[0]
const source=u=>`<a href="https://one-piecewiki.com${u}" target="_blank" rel="noopener">Notice et références ↗</a>`
const ref=s=>{let m=s.match(/\d+/);return m?entry('Ch. '+s,into(37,+m[0]))+`<a href="https://one-piecewiki.com/wiki/chapter-${m[0]}/" target="_blank" rel="noopener"> Notice ↗</a>`:s}
const field=(k,v)=>v?`<div class=fact><b>${k}</b>${v}</div>`:''
const normCast=new Map(cast.map((x,i)=>[norm(x[0]),i]))
const aliases={'Kaidou':'Kaido','Buggy':'Baggy','Koby':'Kobby','Shanks':'Le Roux','Edward Newgate':'Barbe Blanche','Marshall D. Teach':'Barbe Noire','Charlotte Linlin':'Big Mom','Sakazuki':'Akainu','Borsalino':'Kizaru','Kuzan':'Aokiji','Enel':'Ener','Dracule Mihawk':'Œil de faucon','Donquixote Rosinante':'Corazon','Nerona Imu':'Im','Gol D. Roger':'Gold Roger','Nefertari Vivi':'Nefertari D. Vivi','Daz Bonez':'Mr. 1','Bentham':'Bon Clay','Galdino':'Mr. 3','Alvida':'Arbyda','Urouge':'Ourouge'}
const bios={
'Shanks':'Ancien mousse de Roger, il reçoit le chapeau qui passera ensuite à Luffy. Il arrête la guerre de Marineford. À Wano, son Haki atteint un amiral depuis le large.',
'Gol D. Roger':'Avec Rayleigh, Gaban et Oden, il atteint Laugh Tale. Il entend la voix des choses mais a besoin d’Oden pour lire les pierres. Son exécution à Loguetown déclenche la grande ère de la piraterie.',
'Portgas D. Ace':'Fils de Roger et de Rouge, il grandit avec Luffy et Sabo. Commandant de la deuxième division de Barbe Blanche, il poursuit Teach après la mort de Thatch. Son dernier geste est de protéger son frère.',
'Sabo':'Originaire de la noblesse de Goa, il est recueilli par Dragon. À Dressrosa, il reprend le flambeau d’Ace. Pendant la Rêverie, il devient un témoin direct du secret du trône vide.',
'Monkey D. Garp':'Grand-père de Luffy et mentor de Kobby, il doit sa réputation à God Valley. Son Haki renforce des coups capables de dévaster des bâtiments. Il refuse les promotions qui le placeraient directement sous les Dragons célestes.',
'Monkey D. Dragon':'Ancien marin, il organise la lutte contre le pouvoir des Dragons célestes. À Ohara, il rencontre Vegapunk après la destruction de l’île. Avec Kuma et Ivankov, il fonde l’Armée révolutionnaire.',
'Marshall D. Teach':'Il tue Thatch pour s’emparer du fruit des Ténèbres, puis récupère le pouvoir sismique de Newgate à Marineford. Le mécanisme qui rend cette coexistence possible reste un mystère.',
'Edward Newgate':'Son rêve est de bâtir une famille. Ses commandants deviennent ses fils et son île natale reçoit une part de ses richesses. Il meurt debout à Marineford après avoir confirmé l’existence du trésor de Roger.',
'Charlotte Linlin':'Ancienne membre des Rocks, elle transforme les liens de famille en alliances politiques. Ses Homies portent des fragments d’âme. Sur Onigashima, Kid et Law utilisent leurs éveils pour la faire tomber.',
'Rocks D. Xebec':'Le capitaine des Rocks rassemble plusieurs futurs Empereurs à Hachinosu. La bataille de God Valley brise cet équipage. Son histoire familiale donne une dimension nouvelle aux ambitions de Teach.',
'Bartholomew Kuma':'Membre du peuple des Buccaneers et père adoptif de Bonney, il accepte une transformation progressive en cyborg pour la faire soigner. Il protège le Sunny pendant l’ellipse malgré la disparition de sa personnalité.',
'Jewelry Bonney':'La pirate de Sorbet cherche à comprendre la transformation de Kuma. À Egghead, elle accède aux souvenirs de son père et comprend le prix payé pour son traitement.',
'Nerona Imu':'Derrière les Cinq Doyens, Imu occupe le trône que le monde croit vide. Le témoignage de Lili éclaire sa place dans l’alliance des vingt. Cobra et Sabo découvrent son existence à Mary Geoise.',
'Nefertari D. Lili':'Reine d’Alabasta lors du conflit antique, elle ne rejoint pas Mary Geoise. Son nom traverse les siècles grâce à la lettre conservée par sa famille. Robin découvre à Elbaf une autre trace de sa voix.',
'Joy Boy':'Premier pirate selon Vegapunk, il vient du royaume antique. Ses excuses à la princesse sirène sont inscrites au Bois marin. Emeth et Zunesha ont conservé le souvenir des tambours de son cœur.',
'Shirahoshi':'Fille de Neptune et d’Otohime, elle porte le pouvoir de Poséidon. Les Rois des mers répondent à son appel pour empêcher le Noah de s’écraser sur l’île.',
'Koby':'Libéré du navire d’Alvida par Luffy, il s’engage dans la Marine puis s’entraîne avec Garp. À Marineford, il ose s’opposer à la poursuite du massacre. À Hachinosu, il protège le navire des évacués.',
'Dracule Mihawk':'Son sabre noir Yoru est l’objectif de Zoro dès leur duel au Baratie. Devenu son maître pendant l’ellipse, il s’associe plus tard à Crocodile au sein de Cross Guild.',
'Boa Hancock':'Ancienne esclave des Dragons célestes, elle dissimule la marque de son dos. La souveraine des Kuja aide Luffy à entrer dans Impel Down puis le protège pendant la guerre.',
'Buggy':'Ancien mousse avec Shanks, il prend la tête des évadés d’Impel Down aux yeux du public. Les malentendus autour de Cross Guild lui valent ensuite le titre d’Empereur.',
'Donquixote Doflamingo':'Ancien Dragon céleste devenu courtier de la pègre sous le nom de Joker, il contrôle Dressrosa et le commerce des SMILE. Il utilise la Cage à oiseaux pour enfermer toute la population.',
'Crocodile':'Sous le nom de Mr. 0, il manipule la guerre civile d’Alabasta pour trouver Pluton. Après son évasion d’Impel Down, il participe à la création de Cross Guild.',
'Vegapunk':'Ses recherches portent sur le facteur de lignée, les armes et l’énergie antique. Il partage son travail entre six satellites reliés à Punk Records. Son ultime diffusion rend une partie des recherches d’Ohara accessible au monde.'}
people.forEach(([n,r,s])=>bios[n==='Kaido'?'Kaidou':n==='Trafalgar Law'?'Trafalgar D. Water Law':n]=s)
const featured=['Monkey D. Luffy','Joy Boy','Nerona Imu','Nefertari D. Lili','Gol D. Roger','Rocks D. Xebec','Nico Robin','Shanks',...Object.keys(bios)].map(n=>normCast.get(norm(n))).filter(i=>i!=null)
const addresses=ports.map(p=>p[0])
const datasets=[arcs,dates,cases,cast,powers,ports]
let current=0,currentArg=0,limit=48
nav.push('Explorer','Évolutions','Lames d’exception','Théories','Paroles et récits','Ponéglyphes','Fresque','Biographies','Citations')
links.push('explorer','evolutions','lames','theories','paroles','poneglyphes','fresque','vies','citations')
document.querySelector('nav').innerHTML=[0,9,2,17,22,3,10,11,14].map(i=>`<button data-page="${i}" onclick="route(${i})">${({11:'Objets',9:'One Piece',14:'Explorer ☰'})[i]||nav[i]}</button>`).join('')
function route(i,arg=0,update=true){
 if(studio.locked()){i=38;arg=0}
 if(!Number.isInteger(arg)||arg<0||arg>=studio.bounds()[i])arg=0
 render11(i,arg,update);studio.after(i,arg);atlas15.mount(i,arg)
}
function render11(i,arg,update){
 modal.close();current=i;currentArg=arg;pages.classList.toggle("front10",i===23);jump10(i,arg)
 home.hidden=i!==0;pages.hidden=i===0
 if(update&&location.hash!=='#'+links[i]+'/'+arg)visit14('#'+links[i]+'/'+arg)
 document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('active',i===Number(b.dataset.page)))
 window.scrollTo(0,0)
 if(!i){go(arg);return}
 if(i===23)return start10()
 if(i>=24)return studio.page(i,arg)
 if(i>=17)return reader8(i,arg)
 if(i===14)return overview(arg)
 if(i===15)return evolves(arg)
 if(i===16)return blades(arg)
 if(i===10&&arg>=69)return localAnimals(arg)
 if(i>=10){newShelf(i,arg);return}
 pages.innerHTML=`<div class=caps>Atlas de Grand Line &nbsp; / &nbsp; ${pad(i-1)}</div><h1>${nav[i]}</h1><p class=lead>${['','Des premières civilisations à Elbaf. Les dates sont relatives au présent du récit. Les épisodes sont replacés à leur époque, y compris les flashbacks.','Dossier de Robin • Spoilers jusqu’au chapitre 1201. Les paroles sont reformulées en français et reliées aux chapitres où vérifier les indices.','Des figures du Siècle oublié aux équipages du Nouveau Monde. Recherche un nom, un surnom, un métier ou une organisation.','Explore les apparences connues, les utilisateurs et leurs techniques. Une image de pouvoir montre une utilisation du fruit, pas sa forme botanique.','Ports, royaumes et navires mobiles. Sélectionne une destination pour lire son histoire et la retrouver sur la carte.','Projection déroulée de la planète. Reverse Mountain figure aux deux bords. Les positions locales et les distances sont indicatives.','1 180 épisodes référencés et 200 récits illustrés. Cherche un numéro ou suis les indices d’un arc à l’autre.','Cultures, peuples et ascendances mixtes. Les liens vers les personnages incluent les métis et, quand cela est indiqué, les créations artificielles.','Compare les inscriptions, les témoignages et les images. Les pistes de lecture sont distinguées des révélations du manga.'][i]}</p><div id=bodyPage></div>`
 if(i===1)timeline(arg)
 else if(i===2)dossier(arg)
 else if(i===6)atlas(arg)
 else if(i===7)episodePage(arg)
 else if(i===8)tribePage(arg)
 else if(i===9)mysteryPage(arg)
 else {catalog(i);if(i===3&&arg)detail(3,arg-1)}
}
function restore(){let [p,q]=location.hash.slice(1).split('/');route(links.includes(p)?links.indexOf(p):23,Number(q)||0,false)}
// Seules les transitions créées par l'Atlas ont un retour interne.
function visit14(hash,replace=false){
 const state=history.state||{}
 if(hash===location.hash)return
 if(replace){history.replaceState({...state,y:0},'',hash);return}
 const open=[...document.querySelectorAll('#pages details[open]')].map(el=>Array.from(document.querySelectorAll('#pages details')).indexOf(el))
 history.replaceState({...state,y:window.scrollY||0,open},'',location.href)
 history.pushState({atlasBack:true,y:0},'',hash)
}
function back14(){
 if(history.state?.atlasBack)return history.back()
 if(currentArg&&current!==40)return route(current)
 let owner=compass12.owner(current)
 if(owner>=0)return route(40,owner)
 route(23)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.onpopstate=()=>{
 restore()
 const saved=history.state
 if(!saved||studio.locked())return
 const all=document.querySelectorAll('#pages details')
 saved.open?.forEach(n=>{if(all[n])all[n].open=true})
 window.requestAnimationFrame(()=>window.scrollTo(0,saved.y||0))
}

function dossier(i){
 let [n,area,im,r,who,words,fact,link,unknown,see]=cases[i]
 $('bodyPage').innerHTML=`${signpost8()}<div class=dossier><aside>${cases.map(([v],j)=>`<button class="pill ${i===j?'sel':''}" onclick="route(2,${j})">${pad(j)} &nbsp; ${v}</button>`).join('')}</aside><div class=sheet>${picture(artOf(im),n)}<div class=label>${area}</div><h2>${n}</h2>${ref(r)}<blockquote><div class=label>${who} • sens du passage</div>${words}</blockquote><h3>Ce que montre le manga</h3><p>${fact}</p><h3>Le rapprochement</h3><p>${link}</p><h3>Ce qui reste à prouver</h3><p>${unknown}</p><hr><h3>Pistes liées</h3>${see.split(',').map(j=>`<button onclick="route(2,${j})">${cases[j][0]} →</button>`).join('')}<button onclick="route(1,2)">Revenir au siècle →</button><h3>Autres indices</h3>${[0,1,2,3,4,5].map(j=>entry(topics[j],into(9,j))).join('')}${chipsEp(['277,1097,1148','1070,1071,1129','885,889,1119','1118,1119,1120','1148,1153','194,770,1097','1089,1149','567,569,968','1163,1164','400,967,968','91,703,1119','1166,1178'][i])}</div></div>`
 $('bodyPage').querySelector('.sel').scrollIntoView({block:'nearest',inline:'center'})
}
function searchable(k,i){
 let a=datasets[k][i]
 if(k===3)return norm([a[0],aliases[a[0]],clubs[i].flat().join(" "),...tribes.filter((_,j)=>members[j===16?17:j].includes(i)).map(v=>v[0]),a[6],a[7],a[8],...a[12].map(j=>powers[j][0])].join(' '))
 return norm((k===4?a.slice(0,4):k===5?[a[0],a[1],a[5]]:a).join(' '))
}
function catalog(k){
 let opts=k===3?['Tous les personnages','Avec portrait','Porteurs de fruits','Avec biographie','Sans portrait','Arbre familial','Affiliations documentées']:k===4?['Toutes les notices','Fruit illustré','Pouvoir illustré','Paramecia','Zoan','Logia','Artificiel']:['Toutes les mers',...seas]
 $('bodyPage').innerHTML=`<div class=tools><input id=filter placeholder="Rechercher…" aria-label="Recherche"><select id=group aria-label="Catégorie">${opts.map(v=>'<option>'+v+'</option>').join('')}</select><select id=sortBy aria-label="Tri"><option>${k===3?'Sélection':k===4?'Illustrations en premier':'Ordre du voyage'}</option><option>Nom A–Z</option>${k===3?'<option>Première apparition</option>':''}</select></div><div id=total></div><div class=grid id=tiles></div><div id=after></div>`
 function render(more=false){
 if(!more)limit=48
 let l=$('group').selectedIndex,s=$('sortBy').selectedIndex,q=norm($('filter').value)
 let data=datasets[k],ids=data.map((a,i)=>i).filter(i=>{
 let a=data[i];if(q&&!searchable(k,i).includes(q))return false
 if(!l)return true
 if(k===3)return [true,a[5],a[12].length,bios[a[0]]||life.has(a[0]),!a[5],kin.has(a[0]),clubs[i].length][l]
 if(k===4)return l===1?a[4]:l===2?a[5]:a[1].startsWith(opts[l])
 return a[1]===opts[l]})
 if(s===1)ids.sort((a,b)=>data[a][0].localeCompare(data[b][0],'fr'))
 else if(s===2)ids.sort((a,b)=>(parseInt(data[a][1])||9999)-(parseInt(data[b][1])||9999))
 else if(k===3){let score=i=>featured.includes(i)?featured.indexOf(i):100+(Number(data[i][1])||9999);ids.sort((a,b)=>score(a)-score(b))}
 else if(k===4)ids.sort((a,b)=>Number(!!data[b][4])-Number(!!data[a][4]))
 $('total').textContent=ids.length+' résultats sur '+data.length+(k===4?' • Les noms Gomu Gomu et Nika désignent le même fruit.':'')
 $('tiles').innerHTML=ids.slice(0,limit).map(i=>{
 let a=data[i],p=k===3?a[5]:k===4?a[4]||a[5]:art[i][0],tag=k===4?(a[4]?'Fruit':a[5]?'Pouvoir':'Notice'):k===3&&a[1]?'Ch. '+a[1]:''
 return `<button class="tile ${k===5?'land':''}" onclick="detail(${k},${i})">${picture(p,a[0])}${tag?'<div class=tag>'+tag+'</div>':''}<div class=info><small>${k===3?a[6]||aliases[a[0]]||'Personnage':a[1]}</small><b>${a[0]}</b><span>${k===3?a[7]:k===4?a[2]:arcs[a[4]][0]}</span></div></button>`}).join('')
 $('after').innerHTML=ids.length>limit?'<button class=more id=loadMore>Afficher la suite ↓</button>':ids.length?'':'Aucun résultat avec ces filtres.'
 if($('loadMore'))$('loadMore').onclick=()=>{limit+=48;render(true)}
 }
 $('filter').oninput=$('group').onchange=$('sortBy').onchange=()=>render();render()
}

function detail(k,i){
 let a=datasets[k][i],n=a[0]
 if(k===0)return story(i)
 if(k===1){route(1,+a[0]+1);$('filter').value=a[2];$('filter').oninput();return}
 if(k===2)return route(2,i)
 if(k===5)return show(n,`<div class=label>${a[1]} · ${i===39?'Île des pirates':'Carnet de voyage'}</div><figure>${art[i].filter(Boolean).map(p=>picture(p,n)).join('')}</figure><div class=prose15><p>${a[5]}</p></div>${escales16.read(i)}${corpus16.links(n,"Lieu")}${atlas15.inContext(5,i).replace("Dans le voyage de Luffy","Sur la frise").replace("1 étapes","1 étape")}${a[2]?entry('Situer sur la carte','route(6,'+i+')'):'<p>Coordonnées inconnues.</p>'}${forPort(i)}${i===39?entry('Le sauvetage de Koby','episode(1114)'):entry('Explorer l’arc','story('+a[4]+')')}<p>${source('/wiki/'+(i===1?'shells-town':i===46?'momoiro-island':slugs[i])+'/')}</p>`)
 if(k===4){
 let owners=cast.map((x,j)=>x[12].includes(i)?j:-1).filter(j=>j>=0)
 let typ=a[1].split(' ')[0],explain={Paramecia:'Cette famille rassemble des modifications du corps, des productions de matière et des effets appliqués au monde extérieur. Chaque pouvoir a ses propres contraintes.',Zoan:'Les Zoan offrent en général une forme de base, une forme animale et une forme hybride. Certains modèles mythiques possèdent des facultés supplémentaires.',Logia:'Les Logia permettent de devenir une substance naturelle et de la manipuler. Le Haki de l’armement peut atteindre le corps véritable.'}
 return show(n,`<div class=label>${a[1]}</div>${a[4]?'<h3>Apparence du fruit</h3>'+picture(a[4],n):'<p>Apparence du fruit non documentée dans cet atlas.</p>'}${field('Utilisateurs recensés',a[2])}${owners.map(j=>entry(cast[j][0],'detail(3,'+j+')')).join('')}${field('Première utilisation ou mention',a[6])}<p>${a[3]||explain[typ]||'Les limites de ce pouvoir restent à préciser.'}</p>${atlas15.fruit(i)}${corpus16.links(n,"Fruit du démon")}${a[5]||a[8].length?'<h3>Pouvoir et transformations</h3><figure>'+[a[5],...a[8]].filter(Boolean).map(p=>picture(p,n)).join('')+'</figure>':''}${a[3]&&explain[typ]?field('Famille',explain[typ]):''}<p>${source(a[7])}</p>`)
 }
 const [,ch,ep,yr,u,im,job,org,origin,bday,age,size,fs,alt]=a
 let arc=arcs.findIndex(v=>parseInt(ch)>0&&+ch<=+(v[1].split('–')[1]||1201))
 const match=cases.findIndex(v=>v.slice(0,8).join(' ').includes(n))
 let storyText=bios[n]||''
 let month='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
 let b=bday.replace(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d+)(?:st|nd|rd|th)?/g,(_,m,d)=>d+' '+month[new Date(m+' 1, 2000').getMonth()])
 show(n,`${bio8(i)}${personLeaves(i)}${ties(i)}<div class=facts>${im?picture(im,n):'<p>Portrait non disponible</p>'}<div>${field('Aussi connu sous le nom de',aliases[n])}${field('Rôle',job)}${field('Affiliation',org)}${field('Origine',origin)}${field('Repères',[b?'Anniversaire le '+b:'',age,size].filter(Boolean).join(' · '))}${field('Première apparition ou mention',[ch?'Ch. '+ch:'',ep?'Ép. '+ep:'',yr].filter(Boolean).join(' · '))}</div></div>${storyText?'<p>'+storyText+'</p>':''}${peuples16.person(i)}${analyse16(i)}${corpus16.links(n,"Personnage")}${atlas15.inContext(3,i)}${personal(i)}${fs.map(j=>`<h3>${powers[j][0]}</h3><p>${powers[j][3]}</p>${entry('Voir le fruit','detail(4,'+j+')')}`).join('')}${alt||fs.some(j=>powers[j][5])?'<figure>'+[alt,...fs.map(j=>powers[j][5])].filter(Boolean).map(p=>picture(p,n)).join('')+'</figure>':''}<p>${arc>=0?entry(arcs[arc][0],'story('+arc+')'):''}${match>=0?entry('Siècle oublié','route(2,'+match+')'):''}</p>${source(u)}`)
}
function searchAll(){if(studio.locked())return route(38);
 show('Recherche dans l’atlas','<input id=needle aria-label="Recherche" placeholder="Nom, surnom, pouvoir, événement…"><div id=results></div>')
 let q=$('needle')
 q.oninput=()=>{
 let text=norm(q.value)
 let all=searchExtras(text)
 if(text){
 ;[...labels10,...themes10].forEach((v,j)=>{if(norm(v).includes(text))all.push([-1,'<button class=result onclick="'+(j<labels10.length?into(j):into(1,j-labels10.length+7))+'"><b>'+v+'</b> · '+(j<labels10.length?'Rubrique':'Parcours historique')+'</button>'])})
 if(/^\d+$/.test(text)&&+text>=1&&+text<=26)all.push([-1,'<button class=result onclick="route(20,'+Number(text)+')">Fresque · '+marks[+text-1][2]+'</button>'])
 }
 if(text)datasets.forEach((ds,k)=>ds.forEach((x,i)=>{
 let title=x[k===1?2:0]
 if(searchable(k,i).includes(text))all.push([norm(title)===text?0:norm(title).startsWith(text)?1:2,`<button class=result onclick="detail(${k},${i})">${k===3?picture(x[5],title,"searchPic11"):""}<b>${title}</b> · ${nav[k]}</button>`])}))
 $('results').innerHTML=all.length?'<p>'+all.length+' résultat'+(all.length>1?'s':'')+(all.length>100?' · 100 affichés, précise ta recherche':'')+'</p>'+all.sort((a,b)=>a[0]-b[0]).slice(0,100).map(x=>x[1]).join(''):text?'<p>Aucun résultat. Essaie un nom plus court ou un numéro d’épisode.</p>'+entry('Toutes les rubriques','menu10()'):'<p>Essaie un nom, une île, un fruit ou un numéro d’épisode.</p>'+directory10()
 };q.oninput();q.focus()
}
function sources(){show('Sources et méthode',`<p>Atlas de fans • repères narratifs jusqu’au chapitre 1201. Les paroles sont reformulées sauf les courts extraits japonais de la rubrique Citations. Chacun renvoie à une page officielle et propose une traduction de lecture indépendante de la VF. La chronologie retient les événements majeurs, avec des dates relatives au présent après l’ellipse.</p><p><a href="https://www.viz.com/shonenjump/chapters/one-piece">Manga • Shonen Jump</a> · <a href="https://one-piece.com/story/index.html">Anime et couvertures • ONE PIECE.com</a></p><p><a href="https://onepiece.fandom.com/fr/wiki/One_Piece_Encyclop%C3%A9die">Encyclopédie francophone demandée</a> (lecture directe indisponible). Index et illustrations complémentaires via <a href="https://one-piecewiki.com/wiki/list-of-canon-characters/">One Piece Wiki</a>, <a href="https://one-piecewiki.com/wiki/devil-fruit/">fruits</a>, <a href="https://one-piecewiki.com/wiki/world-timeline/">chronologie</a> et <a href="https://api.api-onepiece.com/v2/characters/fr">API One Piece</a>. Les notices renvoient à leurs références. Les fiches de la série utilisent les dates et images de <a href="https://one-piece.com/anime/index.html">ONE PIECE.com</a>. Les portraits et certains noms sont issus des index de personnages. Les apparitions propres à la série sont signalées quand le chapitre manque. Des noms et titres d’organisation suivent la version anglaise.</p><p>${cast.length} entrées de l’index, y compris animaux, personnages nommés dans les SBS et simples mentions. ${cast.filter(a=>a[5]).length} fiches avec image. Les illustrations peuvent représenter un groupe ou une silhouette. Les données manquantes sont laissées ouvertes.</p><p>Les ${powers.length} notices incluent les créations artificielles et deux noms du même pouvoir. Les positions des îles sont schématiques. Les dates, rôles et traductions peuvent varier selon les éditions.</p>`)}
function world(){route(6)}
function mapArc(j){route(6,[0,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31][j])}
function atlas(start){
 const line=arr=>arr.map(i=>ports[i][2]+','+(ports[i][3]-9)).join(' ')
 let path=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,13,15,16,17,16,18,19,23,24,25,26,27,29,30,31]
 let belt=y=>`<rect y="${y}" width="1600" height="51" fill="#287881" opacity=".8"/><text x="800" y="${y+33}" style="fill:#fff0c8;font-size:17px">CALM BELT</text>`
 let ridge=x=>`<g transform="translate(${x} 0)"><path fill="#ad5033" stroke="#7d3928" stroke-width="4" d="M-32 0L-23 75 -36 164 -22 220 -31 276 -23 356 -36 429 -20 486 -33 601 -24 677 -33 770 -28 840H35L21 755 36 677 23 550 35 460 24 390 35 298 24 245 35 168 21 89 36 0Z"/><path fill="none" stroke="#f8c071" stroke-width="5" opacity=".6" d="M0 0L-8 90 8 168 -5 280 9 395 -7 475 8 636 -3 730 3 840"/><text transform="translate(7 143) rotate(-90)" style="fill:#fff1c8">RED LINE</text><text transform="translate(7 695) rotate(-90)" style="fill:#fff1c8">RED LINE</text></g>`
 $('bodyPage').innerHTML=`<div class=tools><select id=portSel aria-label="Destination">${ports.map(([n],i)=>`<option value=${i}>${n}</option>`).join('')}</select>${entry('−','zoom(-1)')}${entry('+','zoom(1)')}${entry('Vue générale','zoom(0)')}<label><input id=trace type=checkbox checked> Trajet du Sunny et du Merry</label></div>
 <div id=ocean><div id=board><svg viewBox="0 0 1600 840"><defs><pattern id=waves width="47" height="36" patternUnits="userSpaceOnUse"><path d="M0 18q6 5 12 0t12 0" fill="none" stroke="#276579" opacity=".22"/></pattern></defs>
 <rect width="1600" height="840" fill="url(#waves)"/><rect y="310" width="1600" height="225" fill="#24849b44"/>
 ${belt(264)}${belt(535)}${[64,800,1536].map(ridge).join('')}
 <g style="opacity:.73"><text x="486" y="72">EAST BLUE</text><text x="1200" y="211">NORTH BLUE</text><text x="447" y="796">SOUTH BLUE</text><text x="1192" y="787">WEST BLUE</text></g>
 <text x="377" y="453" style="opacity:.52;font-size:16px">GRAND LINE • PARADIS</text><text x="1140" y="437" style="opacity:.6;font-size:16px">GRAND LINE • NOUVEAU MONDE</text>
 <path d="M0 325L64 425 138 320M0 515L64 425 141 528M64 425L113 464M1471 325L1536 425 1600 325M1471 525L1536 425 1600 525" fill="none" stroke="#f5f0cc" stroke-width="7"/>
 <path d="M755 428Q800 487 855 428" stroke="#164967" fill="none" stroke-width="9"/>
 <polyline id=voyage points="${line(path)}" stroke="#ad281e" stroke-width="3.3" stroke-dasharray="9 6" fill="none"/>
 <g transform="translate(616 690)" opacity=".8"><circle r="65" fill="none" stroke="#71583c" stroke-width="2"/><path fill="#836338" d="M0 -88L12 -12 83 0 12 12 0 80 -12 12 -83 0 -12 -12Z"/><path fill="#ffedb9" d="M0 0V-88L12 -12ZM0 0H83L12 12ZM0 0V80L-12 12ZM0 0H-83L-12 -12Z"/></g></svg>
 ${ports.map(([n,s,x,y],i)=>x?`<button class=pin id=pt${i} style="left:${x/16}%;top:${y/8.4}%" onclick="focusPlace(${i})">${n}</button>`:'').join('')}<button class=pin style="left:96%;top:51%" onclick="focusPlace(7)">Reverse Mountain</button></div></div><div id=focusPort></div><p class=lead>La ligne rouge suit les principales escales des navires. Les voyages individuels et les détours ne sont pas tous représentés. Zou, Germa et Thriller Bark se déplacent. Les îles célestes et sous-marines sont projetées à la surface.</p><div class=tools>${entry('Entrée • Reverse Mountain','focusPlace(7,true)')}${entry('Revêtement • Sabaody','focusPlace(19,true)')}${entry('En profondeur • Ryugu','focusPlace(23,true)')}${entry('Au sommet • Mary Geoise','focusPlace(28,true)')}${entry('Destination inconnue • Laugh Tale','focusPlace(32,true)')}</div>`
 $('portSel').onchange=()=>focusPlace(+$('portSel').value,true)
 $('trace').onchange=()=>$('voyage').style.display=$('trace').checked?'':'none'
 focusPlace(start,true)
}
function zoom(d){let b=$('board');b.style.width=d?Math.min(3900,Math.max($('ocean').clientWidth,b.offsetWidth*(d>0?1.32:.76)))+'px':'100%';focusPlace(+$('portSel').value,true)}
function focusPlace(i,pan=false){
 let [n,s,x,y,k,d]=ports[i]
 $('portSel').value=i
 document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.id==='pt'+i))
 if(x&&pan){let o=$('ocean');o.scrollLeft=$('board').offsetWidth*x/1600-o.clientWidth/2;o.scrollTop=$('board').offsetHeight*y/840-o.clientHeight/2}
 $('focusPort').innerHTML=picture(art[i][0],n)+`<div><div class=label>${s}</div><h3>${n}</h3><p>${d}</p><button onclick="detail(5,${i})">Fiche illustrée →</button><button onclick="story(${k})">${arcs[k][0]} →</button></div>`
}
