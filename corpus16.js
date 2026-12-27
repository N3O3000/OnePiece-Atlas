const corpus16=(()=>{
 const clean=s=>' '+String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' '
 const items=[]
 const add=(tag,title,body,action,img)=>{
 let text=body.filter(Boolean).join('¶').replace(/\|/g,' · ')
 if(!text.trim())return
 items.push({tag,title,text,action,img,plain:clean(title+' '+text)})
 }
 entries.forEach(([a,n,t,d,h,p])=>add('Épisode '+n,t,[d,h,...(commentaires16.get(+n)||[])],'episode('+n+')',p))
 track.forEach((v,i)=>add('Journal de bord',v.title,textes15.voyage[i],into(0,i),v.img))
 tribes.forEach((v,i)=>add('Peuple',v[0],[v[4],v[5],...textes15.peuples[i]],into(8,i+1),tribePic(i)))
 shelves.forEach((arr,k)=>arr.forEach((v,i)=>add(['Bestiaire','Objets','Liens entre épisodes','SBS'][k],v[0],k<2?v.slice(5,7):k===2?textes15.liens[i]:v.slice(5,7),callCard(k,i),k<2?cover(k,v):'')))
 powers.forEach((v,i)=>add('Fruit du démon',v[0],[v[2],v[3],textes15.fruits[i]?.[0]],'detail(4,'+i+')',v[4]))
 ports.forEach((v,i)=>add('Lieu',v[0],[v[5],...textes15.voyage.filter((_,k)=>track[k].port===i).flat()],'detail(5,'+i+')',art[i][0]))
 cast.forEach(([n,,,,,img,job,org,origin],i)=>add('Personnage',n,[[job,org,origin].filter(Boolean).join(' · '),bios[n],textes15.portraits[n]?.[0],...(life.get(n)||[]).slice(1,4),...(portraits16[n]||[]).slice(2),...(chronicles[i]||[]).map(x=>x[2])],into(21,i+1),img))
 lectures13.entries.forEach(e=>add('Théorie de lecteur',e.title,[e.fact,e.reading,...textes15.notes[e.id-1].slice(2,4)],into(42,e.id)))
 dates.forEach(([a,t,k,d],i)=>add('Histoire · '+t,k,[d],'detail(1,'+i+')'))
 ideas.forEach(([k,t,p,s,d,o,h],i)=>add('Hypothèse',t,[s,d,o,h],into(17,i+1),p))
 readings.forEach((v,i)=>add('Scène commentée',v[1],[v[9]],into(22,i+1)))
 words.forEach(([k,t,s,ch,ep,ids,d],i)=>add('Témoignage · '+k,t,[s,d],into(18,i+1)))
 rocks.forEach(([place,h,msg],i)=>add('Ponéglyphe',relics[i][0],[place,h,msg,relics[i][6]],into(19,i+1)))
 marks.forEach((v,i)=>add('Fresque',v[2],[v[3],v[4]],into(20,i+1)))
 const memo=new Map()
 function lookup(query){
 const q=clean(query)
 if(q.trim().length<2)return []
 if(memo.has(q))return memo.get(q)
 const hits=items.filter(x=>x.plain.includes(q)).sort((a,b)=>Number(clean(b.title)===q)-Number(clean(a.title)===q)||b.plain.split(q).length-a.plain.split(q).length)
 if(memo.size<3000)memo.set(q,hits)
 return hits
 }
 function cards(hits){
 return hits.map(x=>'<details class=source16><summary>'+x.tag+' · '+x.title+'</summary>'+(x.img?picture(x.img,x.title):'')+x.text.split('¶').map(t=>'<p>'+t+'</p>').join('')+entry('Ouvrir la fiche',x.action)+'</details>').join('')
 }
 function links(q,tag){
 const hits=lookup(q).filter(x=>x.tag!==tag&&x.text.length>95)
 return hits.length?'<div class=corpus16><h3>Dans les autres rubriques</h3>'+cards(hits.slice(0,6))+'</div>':''
 }
 function search(){
 return '<details class=corpus16><summary>Rechercher dans les textes de l’Atlas</summary><p>Retrouve une scène, une personne ou une idée dans les différentes rubriques. Les théories de lecteur sont signalées séparément.</p><input data-index16 type=search placeholder="Ex. Shakky, Zunesha, Pluton…" aria-label="Rechercher dans les textes"><div aria-live=polite></div></details>'
 }
 document.addEventListener('input',e=>{
 if(!e.target.matches('[data-index16]'))return
 const hits=lookup(e.target.value)
 e.target.nextElementSibling.innerHTML='<p>'+hits.length+' résultat(s)</p>'+cards(hits.slice(0,12))+(hits.length>12?'<button class=pill data-more16>Afficher la suite</button>':'')
 })
 document.addEventListener('click',e=>{
 if(!e.target.matches('[data-more16]'))return
 const root=e.target.parentNode,offset=root.querySelectorAll('details').length,hits=lookup(root.previousElementSibling.value)
 e.target.insertAdjacentHTML('beforebegin',cards(hits.slice(offset,offset+12)))
 if(offset+12>=hits.length)e.target.remove()
 })
 function context(n){
 const arc=arcOf(n)
 const before=entries.findLast(v=>+v[1]<n&&v[0]===arc),after=entries.find(v=>+v[1]>n&&v[0]===arc)
 const related=shelves.flatMap((list,k)=>list.flatMap((v,j)=>episodesOf(k,v).includes(String(n))?[entry(v[0],callCard(k,j))]:[]))
 const debuts=cast.flatMap((v,i)=>+v[2]===+n?[entry(v[0],'detail(3,'+i+')')]:[])
 const parts=track.filter(x=>x.eps.some(y=>arcOf(+y)===arc)).sort((a,b)=>Math.min(...a.eps.map(y=>Math.abs(n-y)))-Math.min(...b.eps.map(y=>Math.abs(n-y))))
 const stage=parts[0],j=track.indexOf(stage)
 return (j>=0&&logOf(+n)<0?'<details class=source16><summary>Contexte de la période · '+stage.title+'</summary><p>'+textes15.voyage[j].join('</p><p>')+'</p>'+entry('Retrouver cette étape',into(0,j))+'</details>':'')+(debuts.length?'<h3>Premières apparitions ou mentions</h3>'+debuts.join(''):'')+(related.length?'<h3>Les sujets de cet épisode</h3>'+related.join(''):'')+[before,after].map((e,i)=>e?'<details class=source16><summary>'+(i?'Après':'Avant')+' · Épisode '+e[1]+' · '+e[2]+'</summary><p>'+e[3]+'</p><p>'+e[4]+'</p>'+entry('Lire cette scène','episode('+e[1]+')')+'</details>':'').join('')
 }
 return {links,search,context,items}
})()
