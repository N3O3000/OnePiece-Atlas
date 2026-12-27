const chapters=[1,62,144,207,229,264,337,385,408,422,457,517,579,629,751,783,878,890,1086,1156]
const arcOf=n=>chapters.findLastIndex(x=>n>=x)
const byNumber=new Map(entries.map(v=>[+v[1],v]))
const loreImg=k=>k.startsWith('@')?asset(k.slice(1)):k==='episode-483-0'?'stills/483.webp':'lore/'+k+'.webp'
const journeyLinks=[[1,3],[2,4,0],[4,2,3],[4],[5],[2,5],[1],[0,1],[4],[1],[0,1],[5,4,2],[5],[1,5],[0,2],[2,4],[1,4],[0,2,4,5],[1,4,5],[3,4]]
const motif=(text,action,img,tag='',desc='')=>`<button class=scene onclick="${action}">${picture(img,text)}<div><small>${tag}</small><strong>${text}</strong>${desc?'<span>'+desc+'</span>':''}</div></button>`
const cardsOf=arr=>`<div class=scenes>${arr.join('')}</div>`
const opts=(arr,v,fn)=>`<div class=era>${arr.map((x,j)=>`<button class="pill ${j===v?'sel':''}" onclick="${fn(j)}">${x}</button>`).join('')}</div>`
const evidence=(img,title)=>`<button class=zoomArt onclick="big(this)" aria-label="Agrandir l’image">${picture(img,title)}<small>Agrandir ↗</small></button>`
function big(btn){let pic=btn.querySelector('img');$('light').innerHTML=`<button aria-label="Fermer" onclick="this.parentNode.close()">×</button><img src="${pic.src}" alt="${pic.alt}">`;$('light').showModal()}
function searchExtras(q){
 if(!q)return []
 let out=[]
 const add=(name,call,tag,body='')=>{if(norm(name+' '+body).includes(q))out.push([norm(name).includes(q)?0:2,`<button class=result onclick="${call}"><b>${name}</b> · ${tag}</button>`])}
 if(/^\d+$/.test(q)&&q>0&&q<=1180)add('Épisode '+q,'episode('+Number(q)+')','Série')
 if(/^\d+$/.test(q))add('Chapitre '+q,into(37,+q),'Manga')
 add('La lettre de Lili à Elbaf',into(37,1200),'Manga','Lily Nefertari Imu Joy Boy')
 studio.moreSearch(add);search8(add)
 voyageSearch(add)
 shelves.forEach((list,k)=>list.forEach((v,j)=>add(v[0],callCard(k,j),nav[10+k],v.join(" "))))
 entries.forEach(([a,n,title,s,h])=>add(n+' · '+title,'episode('+n+')','Épisode',s+h))
 tribes.forEach(([n,r],i)=>add(n,'route(8,'+(i+1)+')','Peuples',r+' '+textes15.peuples[i].join(' ')))
 notes.forEach(([n,p,t,s,h],i)=>add(n,'readNote('+i+')','Mystères',t+s+h))
 relics.forEach(([n,c,p,e,r,s],i)=>add('Ponéglyphe • '+n,'readStone('+i+')',c,s))
 return out
}
function tilesEp(list){return cardsOf(list.map(([k,n,t,d,h,p])=>motif(t,`episode(${n})`,p,`Épisode ${n} · ${arcs[k][0]}`)))}
function chipsEp(ns){return ns?ns.split(',').map(n=>entry('Ép. '+n,'episode('+n+')')).join(''):''}
function connections(k){return journeyLinks[k].map(j=>entry(topics[j],'route(9,'+j+')')).join('')}
function story(i){

 let a=arcs[i],list=entries.filter(x=>x[0]===i)
 show(a[0],`<div class=label>Chapitres ${a[1]} · Épisodes ${chapters[i]} à ${(chapters[i+1]||1181)-1}</div><figure>${picture('v'+a[2]+'.jpg','Tome '+a[2])}${[1,2,3].map(n=>picture(i+'-'+n+'.webp',a[0])).join('')}</figure><h3>Les étapes du récit</h3><ol>${a.slice(5).map(x=>'<li>'+x+'</li>').join('')}</ol><h3>Ce que cet arc révèle</h3><p>${list.at(-1)[4]}</p>${connections(i)}<h3>${list.length} épisodes à explorer</h3>${tilesEp(list)}${entry('Guide complet de l’arc','route(7,'+(i+1)+')')}${entry('Carte','mapArc('+i+')')}${i<19?entry('Arc suivant →','story('+(i+1)+')'):''}`)
}
function episodePage(arg){
 $('bodyPage').innerHTML=`${atlas15.platforms(0)}<div class=tools><select id=which aria-label="Arc"><option value=0>Tous les arcs</option>${arcs.map((a,i)=>`<option value=${i+1} ${i+1===arg?'selected':''}>${a[0]}</option>`).join('')}</select><input id=finder aria-label="Rechercher un épisode" placeholder="Numéro, événement ou indice…"><select id=mode aria-label="Type de notice"><option value=0>Épisodes commentés</option><option value=1>Toutes les diffusions</option></select></div><div id=total></div><div id=feed></div>`
 $('which').onchange=()=>route(7,+$('which').value)
 let upto=42
 function draw(){
 let q=norm($('finder').value),all=+$('mode').value||/^\d+$/.test(q)
 let rows=broadcasts.map((b,i)=>i+1).filter(n=>(!arg||arcOf(n)===arg-1)&&(all||byNumber.has(n))&&(!q||(/^\d+$/.test(q)?n===+q:norm(byNumber.get(n)?.slice(2,5).join(' ')||'').includes(q))))
 $('total').textContent=rows.length+' résultats'+(all?' • Les notices sans résumé renvoient à la série officielle.':' • Choisis une image pour lire la fiche.')
 $('feed').innerHTML=(arg?entry('Lire l’arc','story('+(arg-1)+')')+connections(arg-1):'')+(all?rows.slice(0,upto).map(n=>`<button class=broadcast onclick="episode(${n})"><em>Ép. ${n}</em><b>${byNumber.get(n)?.[2]||arcs[arcOf(n)][0]}</b><span>${byNumber.has(n)?'Fiche illustrée':'Diffusion'} · ${air(n)}</span></button>`).join(''):tilesEp(rows.slice(0,upto).map(n=>byNumber.get(n))))+(rows.length>upto?'<button class=more id=nextRows>Afficher la suite ↓</button>':'')
 if($('nextRows'))$('nextRows').onclick=()=>{upto+=60;draw()}
 }
 $('finder').oninput=$('mode').onchange=()=>{upto=42;draw()};draw()
}
const air=n=>broadcasts[n-1][1].split('/').reverse().join('/')
function episode(n){
 let k=arcOf(n),a=byNumber.get(n),b=broadcasts[n-1],prev=n>1?[0,n-1]:null,next=n<broadcasts.length?[0,+n+1]:null
 let related=notes.map((v,i)=>v[5].split(',').includes(String(n))?entry(v[0],'readNote('+i+')'):'').join('')+relics.map((v,i)=>+v[3]===n?entry('Pierre • '+v[0],'readStone('+i+')'):'').join('')
 show(a?a[2]:'Épisode '+n,`<div class=label>Épisode ${n} · ${arcs[k][0]} · Japon, ${air(n)}</div>${atlas15.episodeInfo(n)}${a?evidence(a[5],a[2])+`<h3>Dans cet épisode</h3><p>${a[3]}</p><h3>L’indice à retenir</h3><p>${a[4]}</p>`:fallbackEp(n)}${suite16(n)}${corpus16.context(n)}<p><a href="https://one-piece.com${b[0]}" target=_blank rel=noopener>Voir la notice officielle en japonais ↗</a></p>${linksToRead(v=>v[6]===+n,"La scène en détail")}${linksToRead(v=>v[8].split(",").includes(String(n)),"Échos dans les autres scènes")}${inEpisode8(n)}${onward(n)}${echo(n)}${related||connections(k)}<hr>${prev?entry('← Ép. '+prev[1],'episode('+prev[1]+')'):''}${entry('Lire l’arc','story('+k+')')}${next?entry('Ép. '+next[1]+' →','episode('+next[1]+')'):''}`)
}
function ties(i){return members.map((v,j)=>v.includes(i)?entry(j===17?'Dragons célestes':j===16?'La volonté du D.':tribes[j][0],j===17?'route(8,17)':j===16?'route(9,1)':'route(8,'+(j+1)+')'):'').join('')}
const tribePic=j=>j===16?asset('world-noble1'):loreImg(tribes[j][2]+(j===2?'-1':'-0'))
function personGrid(j){
 return cardsOf(members[j===16?17:j===17?16:j].map(i=>{let a=cast[i];return motif(a[0],'detail(3,'+i+')',a[5],a[1]?'Ch. '+a[1]:a[2]?'Ép. '+a[2]:'Manga • annexes')}))
}
function tribePage(arg){
 let j=arg-1,t=tribes[j]
 $('bodyPage').innerHTML=`<div class=tools><select id=peopleSelect aria-label="Peuple"><option value=0>Explorer les peuples</option>${tribes.map(([n],i)=>`<option value=${i+1} ${i===j?'selected':''}>${n}</option>`).join('')}</select>${arg?entry('← Tous les peuples','route(8)'):''}</div>`+(arg?`<div class=sheet><div class=label>${t[1]}</div><h2>${t[0]}</h2>${evidence(tribePic(j),t[0])}<p>${t[4]}</p><p>${t[5]}</p>${peuples16.tribe(j)}${corpus16.links(t[0],"Peuple")}${atlas15.topic('peuple',j)}${chipsEp(t[3])}${j===16?forPort(28)+evidence(asset('world-noble2'),'Les Cinq Doyens')+evidence(asset('world-noble3'),'Les Chevaliers divins')+entry('La volonté du D.',into(9,1)):''}<p>${source('/wiki/'+t[2]+'/')}</p></div><h3>${members[j===16?17:j].length} personnages et lignées associés</h3>${personGrid(j)}`:cardsOf(tribes.map(([n,r],i)=>motif(n,'route(8,'+(i+1)+')',tribePic(i),members[i===16?17:i].length+' personnages',r))))
 $('peopleSelect').onchange=()=>route(8,+$('peopleSelect').value)
}
function readStone(i){route(19,i+1)}
function readNote(i){
 let [n,p,sub,d,h,eps,ch,k]=notes[i]
 show(n,`<div class=label>${sub}</div>${evidence(loreImg(p),n)}<p>${d}</p><h3>Quelle conclusion en tirer ?</h3><p>${h}</p><p>${ref(ch)}</p>${chipsEp(eps)}<hr>${entry(topics[k],'route(9,'+k+')')}${entry('Siècle oublié →','route(2,'+[9,10,5,8,1,6][k]+')')}${signpost8()}${aroundNote(i)}`)
}
function mysteryPage(j){
 let ids=notes.map((v,i)=>v[7]===j?i:-1).filter(i=>i>=0),first=notes[ids[0]]
 $('bodyPage').innerHTML=opts(topics,j,i=>'route(9,'+i+')')+signpost8(j)+relatedMystery(j)+`<div class="sheet feature"><div class=label>${topics[j]}</div><h2>${first[0]}</h2>${evidence(loreImg(first[1]),first[0])}<p>${first[3]}</p>${entry('Lire les indices et les sources →','readNote('+ids[0]+')')}</div>`+cardsOf(ids.slice(1).map(i=>motif(notes[i][0],'readNote('+i+')',loreImg(notes[i][1]),'Ch. '+notes[i][6],notes[i][2])))+(j===2?'<h3>14 stèles documentées</h3>'+cardsOf(relics.map(([n,t,p],i)=>motif(n,'readStone('+i+')',loreImg('poneglyph-'+p),t))):j===1?'<h3>Les porteurs du D. identifiés dans le récit</h3>'+personGrid(17):'')+entry('Approfondir le Siècle oublié →','route(2,'+[9,10,5,8,1,6][j]+')')
}
