const [beasts,objects,threads,sbs,families,social,lives,clubs]=vault,shelves=vault.slice(0,4)
const life=new Map(lives.map(x=>[x[0],x])),kin=new Set(families.flatMap(v=>v.slice(0,2).join(',').split(',')))
const callCard=(k,j)=>'route('+(k+10)+','+(j+1)+')'
const who=(k,v)=>v[[7,7,5,4][k]].split(','),episodesOf=(k,v)=>v[[4,4,1,7][k]].split(',').filter(Boolean)
const personId=n=>cast.findIndex(x=>x[0]===n)
const face=n=>cast[personId(n)]?.[5]
const cover=(k,v)=>k<2?asset(v[2]):episodesOf(k,v).map(x=>byNumber.get(+x)?.[5]).find(Boolean)||face(who(k,v)[0])||'sea.webp'
function portraits(list){return '<div class=relatives>'+list.map(n=>`<button onclick="detail(3,${personId(n)})">${picture(face(n),n)}${n}</button>`).join('')+'</div>'}
function newShelf(i,arg){
 const k=i-10,list=shelves[k],v=list[arg-1]
 pages.innerHTML=`<div class=caps>Atlas de Grand Line &nbsp; / &nbsp; ${list.length} dossiers</div><h1>${nav[i]}</h1>${shelfHeader(k)}<div id=collection></div>`
 let root=$('collection')
 if(v){
 let eps=episodesOf(k,v),text=k<2?`<div class=label>${v[1]} · ${v[3]}</div><p>${v[5]}</p><h3>${k?'Exploit et transmission':'Son rôle dans le récit'}</h3><p>${v[6]}</p>`:k===2?`<div class=label>${v[2]} · Idée clé reformulée</div><p class=thought>${v[3]}</p><h3>Ce qui relie ces scènes</h3><p>${v[4]}</p>`:`<div class=label>SBS du tome ${v[1]} · Chapitre ${v[2]} · p. ${v[3]}</div><h3>Réponse d’Eiichiro Oda reformulée</h3><p>${v[5]}</p><h3>Lecture de l’atlas</h3><p>${v[6]}</p><a href="https://one-piecewiki.com/wiki/sbs-volume-${v[1]}/" target=_blank rel=noopener>Consulter la transcription du SBS ↗</a>`
 root.innerHTML=`${entry('← '+nav[i],'route('+i+')')} ${arg<list.length?entry('Fiche suivante →',callCard(k,arg)):''}<div class=folio><div>${evidence(cover(k,v),v[0])}${portraits(who(k,v))}</div><div><h2>${v[0]}</h2>${text}</div></div>${k===0?peuples16.beast(arg-1):''}${corpus16.links(v[0],["Bestiaire","Objets","Liens entre épisodes","SBS"][k])}${k===2?atlas15.topic('liens',arg-1):atlas15.beside(eps)}${eps.length?'<h2>Épisodes associés</h2>':''}<div class=chain>${eps.map(n=>{let e=byNumber.get(+n);return `<button onclick="episode(${n})"><b>Ép. ${n} ↗</b>${e?picture(e[5],e[2])+'<strong>'+e[2]+'</strong>'+e[3]:picture(imgEp(n), 'Épisode '+n)+'Voir l’épisode'}</button>`}).join('')}</div>`
 root.innerHTML+=relatedCard(k,arg,v)
 return
 }
 const groups=k<2?[...new Set(list.map(v=>v[1]))]:[]
 root.innerHTML=`<p class=lead>${['Animaux sauvages, compagnons et créatures de laboratoire. Retrouve leur habitat, leurs capacités et les rencontres qui ont changé leur destin.','Des sabres aux navires, suis les objets de main en main et retrouve les exploits qui leur ont donné un sens.','Une promesse, un détail ou un geste prend parfois tout son sens des centaines d’épisodes plus tard. Les paroles sont reformulées.','Les questions des lecteurs et les réponses du mangaka dans les tomes reliés. Les explications sont reformulées et accompagnées de leurs références.'][k]}</p><div class=tools><input id=sift aria-label="Recherche" placeholder="Nom, personnage, épisode…"><select id=kind aria-label="Filtre"><option>Toutes les fiches</option>${groups.map(g=>'<option>'+g+'</option>').join('')}</select></div><div id=gallery></div>`
 $('kind').hidden=!groups.length
 function draw(){
 const cards=list.map((v,j)=>norm(v.join(' ')).includes(norm($('sift').value))&&(!$('kind').selectedIndex||$('kind').value===v[1])?motif(v[0],callCard(k,j),cover(k,v),k===3?'SBS · Tome '+v[1]:k===2?'Ép. '+episodesOf(k,v).join(' → '):v[1],k<2?v[3]:''):'').filter(Boolean)
 $('gallery').innerHTML=cards.length?cardsOf(cards):'<p>Aucune fiche trouvée.</p>'
 }
 $('sift').oninput=$('kind').onchange=draw;draw()
}
function connected(fn){
 return shelves.map((list,k)=>{let matches=list.map((v,j)=>fn(k,v)?entry(v[0],callCard(k,j)):'').join('');return matches?'<h3>'+nav[10+k]+'</h3>'+matches:''}).join('')
}
function echo(n){let t=logOf(n);return (t>=0?entry('Situer sur la frise','route(0,'+t+')'):'')+connected((k,v)=>episodesOf(k,v).includes(String(n)))}
function crew(i,j){
 let name=clubs[i][j][0],all=clubs.map((g,id)=>[id,g.find(x=>x[0]===name)]).filter(x=>x[1])
 show(name,[0,1].map(b=>{let m=all.filter(x=>x[1][1]===b).map(x=>cast[x[0]][0]);return m.length?'<h3>'+(b?'Anciennes affiliations':'Membres et associés recensés')+'</h3>'+portraits(m):''}).join(''))
}
function personal(i){
 let n=cast[i][0],v=life.get(n),html=v?`<h3>Parcours</h3><p>${v[1]}</p><h3>Armes et combat</h3><p>${v[2]}</p><h3>Héritage et mystères</h3><p>${v[3]}</p>${chipsEp(v[4])}`:''
 if(clubs[i].length)html+='<h3>Équipages et organisations</h3>'+clubs[i].map(([g,b],j)=>entry((b?'Ancien lien · ':'')+g+' ↗','crew('+i+','+j+')')).join('')
 if(kin.has(n)){
 let set=new Set([n])
 for(let l=0;l<4;l++)for(let [p,c] of families)if(c.split(',').some(a=>set.has(a)))p.split(',').forEach(a=>set.add(a))
 html+='<h3>Arbre familial</h3>'+families.filter(([p,c])=>c.split(',').some(a=>set.has(a))||p.split(',').includes(n)).map(([p,c,r])=>`<div class=branch>${portraits(p.split(','))}<center>↓ &nbsp; Enfants &nbsp; ↓</center>${portraits(c.split(','))}<small>${/^\d/.test(r)?'Ch. ':''}${r}</small></div>`).join('')
 }
 for(let [t,m,r] of social)if(m.split(',').includes(n))html+='<h3>'+t+' · '+(/^\d/.test(r)?'Ch. ':'')+r+'</h3>'+portraits(m.split(','))
 return extraPerson(n)+html+connected((k,v)=>who(k,v).includes(n))
}
function go(i){
 let x=track[i]||track[0]
 if(!i)x.desc='Luffy quitte Fuchsia avec le chapeau de Shanks. Dans l’anime, son tonneau est repêché à bord d’un navire attaqué par Alvida. Sa rencontre avec Koby va décider du premier cap.'
 if(i===23)x.desc=x.desc.replace('Rayleigh révèle ce que Roger a découvert.','Luffy interrompt Usopp avant que Rayleigh puisse lui révéler le secret de Roger.')
 if(!$('rail')?.children?.length||!home.innerHTML){
 home.innerHTML=`<div class=panorama id=panorama><div id=eventCard></div></div>
 <div class=log><div class=helm><strong>Frise chronologique</strong><small id=position></small><button aria-label="Précédent" id=backstep onclick="advance(-1)">←</button><button aria-label="Suivant" id=nextstep onclick="advance(1)">→</button></div>
 <div class=switches><select id=selectKind aria-label="Type d’étape" onchange="filterTrack(+this.value)"><option value="-1">Toutes les étapes</option><option value="0">Escales</option><option value="1">Recrutements</option><option value="2">En parallèle</option></select><button onclick="route(1)">Histoire du monde ↗</button></div><div id=periods class=era>${periods.map((t,r)=>`<button class=pill onclick="stepTo(${track.findIndex(e=>e.era===r)})">${t}</button>`).join('')}</div>
 <div id=rail>${track.map((e,j)=>`<button onclick="stepTo(${j})"><small>${e.when}</small>${picture(e.img||'sea.webp',e.title)}<strong>${e.title}</strong></button>`).join('')}</div>
 <input id=scrub type=range aria-label="Parcourir les événements" min=0 max=${track.length-1} oninput="stepTo(+this.value,true)">
 <p class=caption>Du départ de Luffy à Elbaf. Les événements parallèles sont situés par rapport au voyage, parfois à une date approximative.</p><div id=eventInfo></div></div>
 <div class=portals>${[14,22,17,15].map(i=>`<button onclick="route(${i})"><small>ATLAS DE GRAND LINE</small>${nav[i]} →</button>`).join('')}</div>`
 $('rail').onwheel=e=>{let r=$('rail'),s=r.scrollLeft;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){r.scrollLeft+=e.deltaY;if(s!==r.scrollLeft)e.preventDefault()}}
 }
 let mode=Number($('selectKind').value||-1)
 if(mode>=0&&mode!==x.type){mode=-1;$('selectKind').value='-1';document.querySelectorAll('#rail button').forEach(el=>el.hidden=false)}
 idx=i;$('scrub').value=i;$('position').innerHTML=mode<0?pad(i)+' / '+track.length:track.slice(0,i+1).filter(t=>t.type===mode).length+' / '+track.filter(t=>t.type===mode).length
 $('scrub').hidden=mode>=0;let valid=e=>mode===-1||e.type===mode;$('backstep').disabled=!track.slice(0,i).some(valid);$('nextstep').disabled=!track.slice(i+1).some(valid)
 $('panorama').style.backgroundPosition=(i*100/(track.length-1))+'% center'
 $('eventCard').innerHTML=`<div><div class=stamp>${periods[x.era]} &nbsp; ✦ &nbsp; ${x.when}</div><h1>${x.title}</h1><p>${x.desc}</p>${x.port>=0?entry('Découvrir le lieu','detail(5,'+x.port+')'):entry('Voir le récit','episode('+x.eps[0]+')')} <button class=action onclick="$('eventInfo').scrollIntoView({behavior:'smooth'})">Récit détaillé et épisodes ↓</button></div>${evidence(x.img,x.title)}</div>`
 $('eventInfo').innerHTML=atlas15.recap(i)+([0,4,39].includes(x.port)?escales16.read(x.port):'')+lectures13.stopLinks(i)+logPanel(x)
 document.querySelectorAll('#periods button').forEach((b,j)=>b.classList.toggle('sel',j===x.era))
 let bar=$('periods'),tab=bar.children?.[x.era];if(tab)bar.scrollLeft=tab.offsetLeft-bar.offsetLeft-30
 let rail=$('rail'),b=rail.children?.[i]
 if(b){rail.querySelector('.chosen')?.classList.remove('chosen');b.classList.add('chosen');rail.scrollLeft=b.offsetLeft-(rail.clientWidth-b.offsetWidth)/2}
}
function stepTo(i,replace=false){if(!track[i])return;visit14('#frise/'+i,replace);currentArg=i;go(i);studio.bookmarks()}
onkeydown=e=>{if(!home.hidden&&!modal.open&&!$('light').open&&!['INPUT','SELECT'].includes(e.target.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key))advance(e.key==='ArrowRight'?1:-1)}
