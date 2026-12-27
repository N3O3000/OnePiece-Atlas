const [moreBeasts,moreItems,stops,progressions,investigations,celestials,shots]=expansion
beasts.push(...moreBeasts);objects.push(...moreItems)
const asset=k=>/^\d+$/.test(k)?'stills/'+k+'.webp':'collection/'+k+'.webp'
const imgEp=n=>byNumber.get(+n)?.[5]||(shots.includes(+n)?asset(n):'')
const into=(i,a=0)=>'route('+i+','+a+')'
const periods=['East Blue','Grand Line','Séparation','Nouveau Monde','Wano','Saga finale']
const kinds=['Escale','Recrutement','En parallèle']
const track=stops.map(([era,type,port,title,eps,img,desc,castList])=>({era:+era,type:+type,port:port===''?-1:+port,title,eps:eps.split(','),desc,crew:castList.split(','),img:img===port?art[+port][0]:asset(img),when:kinds[type]}))
const logOf=n=>track.findIndex(x=>x.eps.includes(String(n)))
const pts=(text,k)=>entry(text,into(0,k))
const volume=notes.length
for(let [k,n,p,ch,eps,d,h] of investigations)notes.push([n,'@'+p,topics[k],d,h,eps,ch,+k])
tribes.push(['Dragons célestes','Marie Joie · noblesse mondiale','world-noble','396,415,540,548,884,885,888,889,1117,1118,1119,1120,1129,1130','Les Dragons célestes sont une aristocratie héréditaire. Dix-neuf familles fondatrices se sont établies sur Red Line. La famille Nefertari a gardé son royaume. Le statut se lit dans les privilèges, les bulles d’air et la protection militaire des nobles. Il ne définit pas une espèce biologique.','À Sabaody, un coup porté à Charlos provoque l’intervention d’un amiral. À la Rêverie, Mjosgard protège Shirahoshi après avoir été secouru par Otohime des années plus tôt. Les familles Donquixote et Figarland illustrent des parcours différents. Cette liste inclut les anciens nobles et les personnes de cette ascendance, y compris Shanks. Il ne s’agit pas d’une liste de résidents actuels.'])
members.push(celestials)
const order=['Monkey D. Luffy','Roronoa Zoro','Nami','Usopp','Sanji','Tony Tony Chopper','Nico Robin','Franky','Brook','Jinbe','Carrot','Bepo']
const labels=['Tous les rangs','12 lames suprêmes','21 grandes lames','50 lames de qualité','Lames de grade','Rang non établi']
const ranks=[[],[21,23,24,36,44],[17,19,20,37,38],[39,40],[18,41],[22,42,43,45]]
const grade=i=>ranks.findIndex(row=>row.includes(i))
const withEp=(arr,eps)=>arr.some(v=>eps.includes(v))
const destinations=[
 ['Sur la piste du One Piece',[
 ['Citations',22,0,'37','51 répliques en japonais, traduites et expliquées'],
 ['Le soleil volé',17,21,'!harley-1','De la guerre au déluge'],
 ['Théories',17,0,'968','Le trésor, le rêve et les D.échus'],
 ['La fresque annotée',20,0,'!harley-1','26 repères sur le mur d’Elbaf'],
 ['Paroles et récits',18,0,'1119','Témoignages reformulés et chapitres'],
 ['Registre des pierres',19,0,'770','Lieux, contenus et trajets'],
 ['Le trésor de Roger',9,0,'968','Laugh Tale, les copies et Lodestar'],
 ['La volonté du D.',9,1,'1119','Noms effacés et familles'],
 ['Le Siècle oublié',2,0,'1097','Douze dossiers historiques'],
 ['Les Ponéglyphes',9,2,'770','Inscriptions et pierres rouges'],
 ['Les armes antiques',9,5,'ancient-weapons2','Pluton, Poséidon et Uranus'],
 ['Les fresques',9,3,'!harley-1','Elbaf et la Lune'],
 ['Dieux et mythes',9,4,'gear5i0','Nika, Shandora et Red Line'],
 ['Les liens entre épisodes',12,0,'380','Promesses et révélations']]],
 ['Personnages et pouvoirs',[
 ['Vies et témoignages',21,0,'966','Les parcours au fil du récit'],['Personnages',3,0,'517','Portraits, familles et équipages'],
 ['Évolutions',15,0,'gear4i8','Formes, progrès et techniques'],
 ['Fruits du Démon',4,0,'gomu-gomu-no-mii15','Fruits, porteurs et pouvoirs'],
 ['Lames d’exception',16,0,'enma','Rangs, forgerons et porteurs'],
 ['Peuples et civilisations',8,0,'!giants-0','Cultures et ascendances'],
 ['Dragons célestes',8,17,'world-noble1','Privilèges et lignées'],
 ['Objets et exploits',11,0,'straw-hat','Navires, reliques et inventions'],
 ['Bestiaire',10,0,'minotaurus','Faune, Zoans et laboratoires']]],
 ['Voyages et archives',[
 ['Frise du voyage',0,0,'1','Escales et recrutements'],
 ['Histoire du monde',1,0,'275','Des origines à Elbaf'],
 ['Voyage de Roger',1,7,'967','De Rayleigh à Loguetown'],
 ['Les Rocks',1,8,'957','Le drame de God Valley'],
 ['Shiki',1,9,'967','Edd War et Impel Down'],
 ['Barbe Noire',1,10,'1093','Du Moby Dick à Winner'],
 ['Armée révolutionnaire',1,11,'1097','D’Ohara à Marie Joie'],
 ['Carte interactive',6,0,'@7','Traverser Red Line'],
 ['Îles et pays',5,0,'@14','Royaumes et destinations'],
 ['Guide des épisodes',7,0,'1071','Retrouver une scène'],
 ['Réponses d’Oda',13,0,'1062','Sources et volumes des SBS'],
 ['Impel Down',10,69,'impel-down1','Gardiens et bêtes de chaque niveau'],
 ['Little Garden',10,70,'@10','Animaux préhistoriques']]]]
const thumb=k=>k.startsWith('!')?loreImg(k.slice(1)):k.startsWith('@')?art[+k.slice(1)][0]:asset(k)
function explore(){route(14)}
function overview(filter){
 pages.innerHTML=`<div class="exploreHead"><div><div class=caps>Atlas de Grand Line</div><h1>Explorer</h1></div><button class=lookup onclick="searchAll()">⌕ &nbsp; Chercher un personnage, un lieu, un indice…</button></div>
 ${opts(['Tout', 'Mystères', 'Encyclopédie', 'Voyages'],filter,j=>into(14,j))}
 <div class=shortcuts>${entry('Gear 5',into(15,1))}${entry('Law et Barbe Noire',into(0,logOf(1093)))}${entry('Marie Joie',into(0,logOf(1119)))}${entry('Joy Boy',into(2,1))}${entry('La lettre de Lili',into(2,3))}</div>
 ${destinations.map(([title,rows],j)=>filter&&filter!==j+1?'':`<h2 class=heading>${title}</h2><div class=shows>${rows.map(([t,i,a,p,d])=>motif(t,into(i,a),thumb(p),'',d)).join('')}</div>`).join('')}`
}
function transformations(n){
 let list=progressions.filter(x=>x[0]===n)
 if(!list.length)return portraits16[n]?entry('Évolution de '+n,into(15,order.indexOf(n)+1)):''
 return `<h3>Évolution en images</h3>${cardsOf(list.map(x=>motif(x[1],'transformation('+progressions.indexOf(x)+')',asset(x[2]),'Ép. '+x[3])))}${entry('Voir tout le parcours',into(15,order.indexOf(n)+1))}`
}
function transformation(i){
 let [n,t,p,ep,d]=progressions[i]
 show(t,evidence(asset(p),t)+'<p>'+d+'</p>'+entry(n,'detail(3,'+personId(n)+')')+chipsEp(ep)+entry('Toutes les étapes',into(15,order.indexOf(n)+1)))
}
function evolves(j){
 const n=order[j-1]
 pages.innerHTML='<div class=caps>Formes, apprentissages et choix</div><h1>Évolutions</h1>'+entry('Organigrammes · Marine et équipages',into(31,3))+
 (j?'<div class=shortcuts>'+entry('Tous les parcours',into(15))+entry('← Précédent',into(15,j===1?order.length:j-1))+entry('Suivant →',into(15,j===order.length?1:j+1))+'</div><h2 class=heading>'+n+'</h2>'+entry('Fiche personnelle','detail(3,'+personId(n)+')')+bio8(personId(n))+(j===1?entry('Dernière forme · Elbaf ↓',"document.getElementById('elbaf16').scrollIntoView()"):'')+
 '<div class=steps>'+progressions.filter(v=>v[0]===n).map(([v,t,p,ep,d])=>`<div>${evidence(asset(p),t)}<div><div class=label>Épisode ${ep}</div><h2>${t}</h2><p>${d}</p>${chipsEp(ep)} ${entry('Sur la frise',into(0,nearest(+ep)))}</div></div>`).join('')+'</div><div id=elbaf16>'+formes16(n)+'</div>':'')+
 '<h2 class=heading>'+order.length+' parcours</h2><div class=choix16>'+order.map((v,k)=>'<button onclick="route(15,'+(k+1)+')">'+picture(face(v),v)+'<span>'+v+'<small>'+(portraits16[v]?.[0]||(k<10?'Chapeau de paille':'Minks'))+'</small></span></button>').join('')+'</div>'
}
function blades(j){
 pages.innerHTML=`<div class=caps>Arsenal · Meitō</div><h1>Lames d’exception</h1><p class=lead>Les chiffres désignent le nombre de lames du rang dans l’univers du manga. La sélection rassemble les armes identifiées ci-dessous. Le prestige du propriétaire ne suffit pas à classer un sabre.</p>
 ${opts(labels,j,a=>into(16,a))}
 <details class=primer><summary>Comprendre les rangs, les lames noires et les Kitetsu</summary>
 <p>Tashigi expose la hiérarchie à Loguetown au chapitre 97. Les Saijō Ō Wazamono occupent le sommet, devant les Ō Wazamono, les Ryō Wazamono puis les Wazamono. Une arme d’hast comme le naginata de Newgate peut également être classée.</p>
 <p>Yoru et Shusui sont des lames noires permanentes. Un revêtement temporaire de Haki peut aussi noircir un sabre durant un combat. À Wano, Hitetsu explique à Zoro qu’Enma pourrait encore évoluer. Le procédé exact reste à éclaircir.</p>
 <p>Shodai, Nidai et Sandai appartiennent à trois générations de Kitetsu. La réputation de malédiction concerne le danger de les manier. Le forgeron Kozaburo voit surtout dans une lame un tempérament à maîtriser.</p>${chipsEp('49,937,955,1060,1150')} ${source('/wiki/famous-blade/')}</details>
 ${ranks.map((l,r)=>!r||j&&j!==r?'':`<h2 class=heading>${labels[r]}</h2>${cardsOf(l.map(a=>{let v=objects[a-1];return motif(v[0],into(11,a),cover(1,v),v[3])}))}`).join('')}`
}
function nearest(n){
 let k=logOf(n)
 if(k>=0)return k
 let ix=0,best=Infinity
 track.forEach((v,i)=>{if(v.type===2)return;let d=Math.min(...v.eps.map(e=>Math.abs(+e-n)));if(d<best){best=d;ix=i}})
 return ix
}
function cluesFor(eps){
 let matches=notes.map((v,i)=>withEp(v[5].split(','),eps)?entry(v[0],'readNote('+i+')'):'').join('')+relics.map((v,i)=>eps.includes(String(v[3]))?entry(v[0],'readStone('+i+')'):'').join('')
 return matches?'<h3>Indices et inscriptions</h3>'+matches:''
}
function connectTo(eps,omit=null){
 let matches=track.map((v,i)=>withEp(v.eps,eps)?pts(v.title,i):'').join('')
 return `${matches?'<h3>Étapes du voyage</h3>'+matches:''}${cluesFor(eps)}${connected((k,v)=>v!==omit&&withEp(episodesOf(k,v),eps))}`
}
function forPort(i){
 let linked=track.map((x,j)=>x.port===i?pts(x.title,j):'').join('')
 return (linked?'<h3>Passages sur la frise</h3>'+linked:'')+portLinks(i)
}
function portLinks(i){
 return ({10:entry('Faune de Little Garden',into(10,70)),21:entry('Le bestiaire de la prison',into(10,69)),28:entry('Dragons célestes',into(8,17)),29:entry('Les lames de Wano',into(16))+entry('Pluton',into(11,33)),23:entry('Poséidon',into(11,34)),26:entry('Les pierres rouges',into(9,2)),31:entry('Le Harley',into(2,8)),32:entry('Le One Piece',into(9)),33:entry('Le One Piece',into(9)),34:entry('La mémoire d’Ohara',into(2,5)),40:entry('Armes antiques',into(9,5)),14:entry('La cloche et les pierres',into(9,2))})[i]||''
}
function logPanel(x){
 return `<div class=trail>${x.port>=0?entry(ports[x.port][0]+' ↗','detail(5,'+x.port+')')+entry('Carte',into(6,x.port))+portLinks(x.port):''} ${entry('Histoire ancienne',into(1))} ${entry('Les mystères du One Piece',into(9))}</div>
 ${portraits(x.crew)}<h3>Les épisodes de cette étape</h3>${chipsEp(x.eps.join(','))}${linksToRead(v=>x.eps.some(e=>+e===v[6]),"Les répliques de cette étape")}${cluesFor(x.eps)}${connected((k,v)=>withEp(episodesOf(k,v),x.eps))}`
}
function localAnimals(arg){
 let i=arg===69?21:10
 pages.innerHTML=`<div class=caps>Bestiaire · ${ports[i][0]}</div><h1>${i===21?'Les bêtes d’Impel Down':'La faune de Little Garden'}</h1>
 <p class=lead>${i===21?'La prison emploie des Zoans éveillés sous les ordres de Sadi. D’autres animaux sont affectés à des niveaux particuliers. Les ajouts de la série sont signalés.':'Un climat isolé a préservé ici une faune préhistorique. Les traces de ce voyage accompagnent les pirates jusqu’à Drum et bien au-delà.'}</p>${entry('Tout le bestiaire',into(10))} ${entry('Voir le lieu','detail(5,'+i+')')} ${entry('Sur la frise',into(0,track.findIndex(v=>v.port===i)))}
 ${cardsOf(beasts.map((v,j)=>v[3].includes(i===21?'Impel Down':'Little Garden')||v[1]===(i===21?'Impel Down':'Little Garden')||i===21&&v[1]==='Bêtes gardiennes'?motif(v[0],into(10,j+1),cover(0,v),v[1],v[3]):''))}`
}
function shelfHeader(k){
 return '<div class=shortcuts>'+(k===0?entry('Impel Down',into(10,69))+entry('Little Garden',into(10,70)):k===1?entry('Lames d’exception',into(16))+entry('Armes antiques',into(9,5)):k===2?entry('Siècle oublié',into(2))+entry('La volonté du D.',into(9,1)):'')+'</div>'
}
function relatedCard(k,j,v){
 let g=grade(j),eps=episodesOf(k,v)
 return '<div class=related>'+ (k===1&&g>0?entry(labels[g]+' · Voir le classement',into(16,g)):'')+
 (k===1&&[33,34,35].includes(j)?entry('Dossier des armes antiques',into(9,5)):'')+
 (k===0&&j>=45?entry('Autres créatures du lieu',into(10,j<58?69:70)):'')+
 (!eps.length&&k===0?ref('662'):'')+connectTo(eps,v)+'</div>'
}
function extraPerson(n){
 let m=investigations.map((v,i)=>v[7].split(',').includes(n)?entry(v[1],'readNote('+(volume+i)+')'):'').join('')
 let l=track.map((v,i)=>v.crew.includes(n)?pts(v.title,i):'').join('')
 return transformations(n)+(l?'<h3>Étapes marquantes</h3>'+l:'')+(m?'<h3>Les mystères du récit</h3>'+m:'')
}
function relatedMystery(j){
 return `<div class=shortcuts>${entry('Siècle oublié',into(2))}${entry('Les liens entre épisodes',into(12))}${entry('Histoire du monde',into(1))}${j===1?entry('Dragons célestes',into(8,17)):''}</div>`+(j===5?cardsOf([33,34,35].map(a=>motif(objects[a-1][0],into(11,a),cover(1,objects[a-1]),'Arme antique',objects[a-1][3]))):'')
}
function aroundNote(i){
 let v=notes[i],eps=v[5].split(',')
 return (i>=volume?portraits(investigations[i-volume][7].split(',')):'')+track.map((x,j)=>withEp(x.eps,eps)?pts(x.title,j):'').join('')+connected((k,r)=>withEp(episodesOf(k,r),eps))
}
function voyageSearch(add){
 track.forEach((v,i)=>add(v.title,into(0,i),'Frise',v.desc+' '+textes15.voyage[i].join(' ')))
 destinations.flatMap(x=>x[1]).forEach(([t,i,a,,s])=>add(t,into(i,a),'Explorer',s))
 progressions.forEach(([n,t,p,ep,d],i)=>add(t,'transformation('+i+')',n,d))
}
function fallbackEp(n){
 let i=logOf(n),f=progressions.find(x=>+x[3]===n),p=imgEp(n)
 return (p?evidence(p,'Épisode '+n):'')+(f?'<h3>'+f[1]+'</h3><p>'+f[4]+'</p>':i>=0?'<h3>Contexte de l’étape · '+track[i].title+'</h3><p>'+track[i].desc+'</p>':'<p>Retrouve la notice de diffusion sur le site officiel.</p>')
}
function filterTrack(kind){
 let j=kind<0?idx:track.findIndex(x=>x.type===kind)
 document.querySelectorAll('#rail button').forEach((el,i)=>el.hidden=kind>=0&&track[i].type!==kind)
 $('selectKind').value=String(kind)
 if(j!==idx)stepTo(j);else go(idx)
}
function onward(n){
 const forms=progressions.map((v,i)=>+v[3]===n?entry(v[0]+' · '+v[1],'transformation('+i+')'):'').join('')
 return (forms?'<h3>Formes et techniques</h3>'+forms:'')+([1087,1088,1093,1112,1113,1114,1115,1118,1119,1120,1121,1122].includes(n)?'<h3>Les fronts du Nouveau Monde</h3>'+chipsEp('1087,1088,1093,1112,1113,1114,1115,1118,1119,1120,1121,1122'):'')
}
function advance(delta){
 let kind=Number($('selectKind').value)
 let i=idx+delta
 while(track[i]&&kind>=0&&track[i].type!==kind)i+=delta
 if(track[i])stepTo(i)
}
