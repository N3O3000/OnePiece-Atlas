const shelfNames=['Tout lire','Promesses','Rêves et mémoire','Water Seven','Guerre et héritage','Les liens du retour','Wano','Le siècle effacé','Mes favoris']
const linksToRead=(f,title)=>picks8(title,readings.flatMap((v,i)=>f(v)?[entry(v[1],into(22,i+1))]:[]))
const personLeaves=i=>linksToRead(v=>v[2]===i,'Ses répliques expliquées')
function cache9(k,d){try{return JSON.parse(localStorage.getItem('atlas9.'+k))??d}catch{return d}}
function keep9(k,d){try{localStorage.setItem('atlas9.'+k,JSON.stringify(d))}catch{}}
let saved9=new Set(cache9('fav',[])),size9=cache9('size',19),last9=cache9('last',0),section9=0,term9=''
const star9=j=>saved9.has(j)?'★ En favori':'☆ Ajouter aux favoris'
function saveLeaf(j){
 if(saved9.has(j))saved9.delete(j);else saved9.add(j)
 keep9('fav',[...saved9]);$('star9').textContent=star9(j)
}
function resizeLeaf(d){
 size9=Math.max(16,Math.min(27,size9+d));keep9('size',size9);$('essay9').style.setProperty('--size9',size9+'px')
}
function changeShelf(k){
 section9=k
 $('filters9').innerHTML=opts(shelfNames,k,j=>'changeShelf('+j+')')
 const results=readings.flatMap((v,i)=>{
 let [s,t,p,ja,fr,,ep,ch]=v,author=cast[p][0],q=term9.trim()
 if(k&&(k===8?!saved9.has(i+1):s!==k))return []
 if(q&&!ja.includes(q)&&!(norm(q)&&norm([author,aliases[author],t,fr,...v.slice(6)].join(' ')).includes(norm(q))))return []
 return [motif('« '+fr+' »',into(22,i+1),imgEp(ep),(saved9.has(i+1)?'★ ':'')+author+' · Ép. '+ep,t)]
 })
 $('count9').textContent=results.length+' lecture'+(results.length===1?'':'s')
 $('shelf9').innerHTML=results.length?cardsOf(results):'<p>'+(k===8&&!saved9.size?'Ouvre une lecture et ajoute-la à tes favoris pour la retrouver ici.':'Aucune lecture pour cette recherche.')+'</p>'+entry('Retrouver toutes les lectures',`$('find9').value='';$('find9').oninput();changeShelf(0)`)
}
function readingPage(j){
 const root=$('readerBody')
 if(!j){
 root.innerHTML=`<h1>Citations</h1><p class=lead>51 scènes à relire, de la promesse de Shanks aux retrouvailles de Robin et Saul. Chaque extrait japonais est accompagné d’une traduction de lecture et d’un lien vers sa source. Spoilers jusqu’à Elbaf.</p>
 <div class=shortcuts>${last9?entry('Reprendre • '+readings[last9-1][1],into(22,last9)):''}${entry('La lettre de Lili et le D.',into(22,46))}${entry('Le rêve de Luffy',into(22,43))}${entry('Le nœud de Joy Boy',into(22,50))}</div>
 <div class=tools><input id=find9 type=search aria-label="Rechercher une citation" placeholder="Nom, mot, chapitre, épisode…"><span class=label id=count9 aria-live=polite></span></div>
 <div id=filters9></div><div id=shelf9></div>`
 $('find9').value=term9
 $('find9').oninput=()=>{term9=$('find9').value;changeShelf(section9)}
 changeShelf(section9);return
 }
 let [s,t,p,ja,fr,path,ep,ch,back,scene,detailText,why]=readings[j-1]
 last9=j;keep9('last',j)
 const eps=back.split(',').map(Number),same=readings.flatMap((v,i)=>i!==j-1&&(v[6]===ep||eps.includes(v[6])||v[8].split(',').includes(String(ep)))?[i]:[])
 const article=i=>motif(readings[i][1],into(22,i+1),imgEp(readings[i][6]),cast[readings[i][2]][0]+' · Ép. '+readings[i][6])
 const adjacent=i=>i>0&&i<=readings.length?entry((i<j?'← ':'')+readings[i-1][1]+(i>j?' →':''),into(22,i)):''
 root.innerHTML=`<div class="shortcuts">${entry('← Les 51 lectures',into(22))}<button id=star9 class=pill onclick="saveLeaf(${j})">${star9(j)}</button></div>
 <div class=page9><div class=hero9 style="--still:url('${imgEp(ep)}')"><div><div class=caps>${shelfNames[s]} &nbsp; / &nbsp; ${j} sur 51</div><h1>${t}</h1><div class=label>${cast[p][0]} · Épisode ${ep}</div></div></div>
 <div class=sheet9><div class=quote9><div lang=ja>${ja}</div><blockquote>« ${fr} »</blockquote><a href="https://one-piece.com${path}" target="_blank" rel=noopener>Extrait japonais sur ONE PIECE.com ↗</a><p class=caption>Traduction proposée par l’Atlas. Le texte des éditions françaises, du doublage et des sous-titres peut varier.</p></div>
 <div class="shortcuts">${entry('A −','resizeLeaf(-2)')}${entry('A +','resizeLeaf(2)')}${entry('Épisode '+ep,'episode('+ep+')')} ${cite8(ch)}</div>
 <div id=essay9 style="--size9:${size9}px"><h3>La scène</h3><p>${scene}</p><h3>Le détail à relever</h3><p>${detailText}</p><h3>Lecture et rapprochements</h3><p>${why}</p></div>
 ${people8([p])}
 <h3>Revoir les scènes liées</h3><div class=back9>${eps.map(n=>`<button onclick="episode(${n})">${picture(imgEp(n),'Épisode '+n)}<b>Épisode ${n}</b><span>${byNumber.get(n)?.[2]||arcs[arcOf(n)][0]}</span></button>`).join('')}</div>
 ${related8(ch)}${guess8(ch)}
 ${j===46?entry('La théorie des D.échus',into(17,1)):''}${j>=48?entry('Examiner la fresque d’Elbaf',into(20)):''}
 </div></div>
 <div class="shortcuts turn9">${adjacent(j-1)}${adjacent(j+1)}</div>
 ${same.length?'<h2 class=heading>Ces scènes se répondent</h2>'+cardsOf(same.map(article)):''}`
}
