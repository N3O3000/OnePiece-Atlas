const [marks,ideas,words,rocks,chronicles]=archives8
const cite8=ch=>ch.split(',').map(v=>ref(v)).join(' · ')
const overlap8=(a,b)=>a.split(',').some(t=>b.split(',').includes(t))
const people8=ids=>'<div class=relatives>'+ids.map(i=>`<button onclick="route(21,${i+1})">${picture(cast[i][5],cast[i][0])}${cast[i][0]}</button>`).join('')+'</div>'
const note8='Les propos et les inscriptions sont reformulés en français. Les numéros renvoient au manga et, quand ils sont indiqués, à la série. Spoilers jusqu’au chapitre 1201.'
const tabs8=()=>'<div class="shortcuts eightlinks">'+[22,17,20,18,19,21].map(i=>entry(nav[i],into(i))).join('')+'</div>'
const picks8=(t,a)=>a.length?'<h3>'+t+'</h3><div class=shortcuts>'+a.join('')+'</div>':''
const say8=i=>entry(words[i][1]+' · '+words[i][2],into(18,i+1))
const related8=(ch,exclude=-1)=>picks8('Passages à comparer',words.map((v,i)=>i!==exclude&&overlap8(ch,v[3])?say8(i):'').filter(Boolean))
const guess8=(ch,exclude=-1)=>picks8('Théories associées',ideas.map((v,i)=>i!==exclude&&overlap8(ch,v[7])?entry(v[1],into(17,i+1)):'').filter(Boolean))
function reader8(i,j){
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',Number(b.dataset.page)===(i===21?3:i===20?20:i===17?17:14)))
 pages.innerHTML=`<div class="reading"><div class=caps>Archives de Grand Line &nbsp; / &nbsp; ${nav[i]}</div>${tabs8()}<div id=readerBody></div></div>`
 if(i===22)readingPage(j)
 if(i===17)theory8(j)
 if(i===18)testimony8(j)
 if(i===19)stones8(j)
 if(i===20){$('readerBody').innerHTML='<div class=journal13>'+lectures13.button(33,'Lecture personnelle · Deux époques de gauche à droite →')+'</div>'+context10()+wall8(j?j-1:0)+prevWall10();center10(j?j-1:0)}
 if(i===21)life8(j)
}
function mainEssay(){
 return `<div class=journal13><h2>Trois ambitions, une même guerre</h2><div class=links15>${atlas15.liliBtn()}</div><p>${lectures13.entries[30].reading}</p>${lectures13.button(28,'Lire les six volets de cette théorie →')}</div><div class=paper8><h2>Et si les vainqueurs avaient appelé « déchus » ceux qui refusaient de s’élever ?</h2>
 <p>Dans cette théorie, le D. garde la mémoire d’un choix fait pendant la guerre. Certains alliés des futurs vainqueurs auraient décidé de soutenir les peuples promis à la défaite. Plutôt que de siéger au-dessus des autres, ils auraient préféré vivre à leur hauteur. Leurs descendants auraient reçu une mission, préserver la vérité jusqu’au jour où ils pourraient reprendre la lutte.</p>
 <p><b>D.échus</b> est un jeu de mots volontaire en français proposé par l’auteur de cette théorie de lecteur. La lettre peut se lire comme une marque d’infamie que les familles auraient retournée en promesse de liberté. Aucune traduction connue de l’initiale ne donne ce mot.</p>
 <h3>1 · Lili, la reine qui manque à l’appel</h3>
 <p>Cobra rapporte que Lili n’a pas choisi Marie Joie. Elle devait rentrer mais son frère lui a succédé. L’écart entre son départ et son absence crée le mystère. Imu s’intéresse de près à la signature de la reine et lui impute la dispersion des pierres. Lili aurait-elle choisi de multiplier les gardiens d’une histoire impossible à faire disparaître d’un seul coup ?</p>${cite8('1084,1085')}
 <h3>2 · Qui a peur de qui ?</h3>
 <p>À Dressrosa, Rosinante raconte à Law comment on effraie les enfants de la noblesse avec le D. Dans cette lecture, les dieux auraient transformé en menace la possibilité de perdre leur supériorité. Être ramenés au rang commun serait, à leurs yeux, une punition. C’est une interprétation politique du conte, et non une affirmation de Rosinante.</p>${cite8('764')}
 <h3>3 · Le témoignage qui change la question</h3>
 <p>La lettre lue à Elbaf donne à Lili un lien personnel avec les deux adversaires. Elle situe son propre camp dans l’alliance humaine et décrit ce qui la révolte chez ses alliés. Le choix de la liberté face au désir de devenir un dieu est ainsi au cœur de son souvenir. Le conflit des géants et la prise de leurs enfants montrent le prix de la résistance.</p>${cite8('1200')}
 <h3>4 · Une carte du pouvoir dessinée en hauteur</h3>
 <p>À droite, des corps minuscules et répétés travaillent sous les tours. Au-dessus d’eux, des têtes cerclées rappellent les bulles des nobles. À gauche, des figures de tailles et de formes très différentes paraissent avancer ensemble. Si la distribution verticale exprime une hiérarchie, le soleil disputé pourrait représenter ce qu’un camp cherche à garder pour lui seul.</p>
 <p>Vegapunk établit la submersion d’anciennes terres. L’idée que les vainqueurs auraient cherché à maintenir délibérément les autres peuples au niveau de la mer est une hypothèse supplémentaire. L’inondation, la victoire et la fondation du Gouvernement ne prouvent pas à elles seules ce mobile.</p>${cite8('1115,1116,1138')}</div>
 <h2 class=heading>Relire la fresque avec cette hypothèse</h2>${wall8(0)}
 <div class=paper8><h2>Trois objections qui comptent</h2>
 <p><b>Saul.</b> Une famille de géants porte aussi le D. Si la marque appartenait exclusivement à d’anciens nobles humains, comment aurait-elle franchi cette frontière ? Une alliance choisie, ouverte aux peuples déjà menacés, l’expliquerait plus facilement.</p>
 <p><b>Mjosgard.</b> Un Dragon céleste peut rejeter les pratiques de sa classe et protéger Shirahoshi sans porter de D. connu. Le choix moral et le nom héréditaire ne se confondent pas.</p>
 <p><b>Teach.</b> Porter la même lettre n’interdit pas de rechercher le pouvoir. Le D. pourrait désigner la mémoire d’un événement commun dont les descendants ont tiré des conclusions opposées.</p>${cite8('392,440,907')}
 <h3>Le test décisif</h3><p>Il faudrait dater la première utilisation du signe. Un D. attesté avant la rupture de Lili affaiblirait l’idée d’une punition inventée après la guerre. Un nom attribué au moment du refus de siéger à Marie Joie l’appuierait. Dans les deux cas, la question de l’égalité reste distincte de l’étymologie.</p></div>`
}
function theory8(j){
 let root=$('readerBody')
 if(!j){
 root.innerHTML=`<h1>Théories</h1><p class=lead>21 hypothèses à confronter au manga. Les pistes de lecture sont séparées des témoignages et des révélations. Spoilers jusqu’au chapitre 1201.</p>
 ${lectures13.banner()}<button class=feature8 onclick="route(17,21)"><img src="elbaf.webp" alt="Fresque"><div><div class=label>Théorie de lecteur · 7 étapes</div><strong>Le soleil volé</strong><p>Des deux Minks à la machine aux étoiles, une hypothèse sur l’énergie qui a rendu la guerre possible.</p><b>Suivre le raisonnement →</b></div></button>
 <button class=feature8 onclick="route(17,1)"><img src="elbaf.webp" alt="Fresque d’Elbaf"><div><div class=label>Théorie de lecteur · 26 repères interactifs</div><strong>Les D.échus</strong><p>Et si le D. était la marque de ceux qui avaient refusé de régner au-dessus des autres ?</p><b>Lire la théorie et explorer la fresque →</b></div></button>
 <div class=tools><input id=qIdea placeholder="Rechercher une théorie, un nom…" aria-label="Rechercher une théorie"><select id=tIdea aria-label="Sujet"><option value="">Tous les sujets</option><option value="Trésor">Le One Piece</option><option value="Rêve">Le rêve de Luffy</option><option value="D.">La volonté du D.</option><option>Fresque</option></select></div><div id=iResult></div>`
 function draw(){
 let a=ideas.map(([k,t,p,s,...rest],i)=>(!$('tIdea').value||$('tIdea').value===k)&&norm([t,s,...rest,...ideas[i][8].map(x=>cast[x][0])].join(' ')).includes(norm($('qIdea').value))?motif(t,into(17,i+1),p,k==='Rêve'?'Le rêve de Luffy':k==='Trésor'?'Le One Piece':k,s):'').filter(Boolean)
 $('iResult').innerHTML=a.length?cardsOf(a):'<p>Aucune théorie trouvée.</p>'
 }
 $('qIdea').oninput=$('tIdea').onchange=draw;draw();return
 }
 let [k,t,p,s,d,o,h,ch,ids]=ideas[j-1]
 root.innerHTML=`<div class=label>${j===1||j===21?'Théorie de lecteur':'Hypothèse de l’atlas'} · ${k}</div><h1>${t}</h1>
 ${j===1?'<div class=shortcuts>'+entry('Le soleil volé',into(17,21))+entry('Aller à la fresque ↓', 'wallJump8()')+entry('Vie de Lili',into(21,personId('Nefertari D. Lili')+1))+entry('Vie de Joy Boy',into(21,personId('Joy Boy')+1))+'</div>':''}
 ${j===21?sun10():j===1?mainEssay():`<div class=folio><div>${evidence(p,t)}${people8(ids)}</div><div><p class=lead>${s}</p><h3>Ce qui va dans ce sens</h3><p>${d}</p><h3>L’objection</h3><p>${o}</p><h3>Ce qui permettrait de trancher</h3><p>${h}</p>${cite8(ch)}</div></div>`}
 ${j===1?people8(ids):''}${related8(j===1?ch+',764,392,907,1138':ch)}${linksToRead(v=>overlap8(ch,v[7]),"Scènes à relire")}${guess8(ch,j-1)}<div class=shortcuts>${entry('Toutes les théories',into(17))}${entry('Théorie suivante →',into(17,j%ideas.length+1))}</div>`
}
function excerpt8(i){
 let [k,t,s,ch,ep,ids,d]=words[i]
 return `<button class=excerpt8 onclick="route(18,${i+1})"><small>${k} · Ch. ${ch}</small><strong>${t}</strong><b>${s}</b><span>${d}</span></button>`
}
function testimony8(j){
 let root=$('readerBody')
 if(!j){
 let tags=[...new Set(words.map(v=>v[0]))]
 root.innerHTML=`<h1>Paroles et récits</h1><p class=lead>${note8}</p><div class=shortcuts>${['Joy Boy','Gol D. Roger','Nefertari D. Lili','Monkey D. Luffy'].map(n=>entry(n,into(21,personId(n)+1))).join('')}</div><div class=tools><input id=wordQuery placeholder="Nom, chapitre, thème…" aria-label="Recherche dans les récits"><select id=wordTag aria-label="Sujet"><option value="">Tous les sujets</option>${tags.map(x=>'<option>'+x+'</option>').join('')}</select><select id=wordSort aria-label="Ordre"><option>Par sujet</option><option>Par chapitre</option></select></div><div id=wordList></div>`
 function draw(){
 let a=words.map((_,i)=>i).filter(i=>{let v=words[i];return (!$('wordTag').value||v[0]===$('wordTag').value)&&norm([...v,...v[5].map(x=>cast[x][0])].join(' ')).includes(norm($('wordQuery').value))})
 if($('wordSort').selectedIndex)a.sort((x,y)=>parseInt(words[x][3])-parseInt(words[y][3]))
 $('wordList').innerHTML=`<div class=label>${a.length} passages</div><div class=excerpts>${a.map(excerpt8).join('')}</div>`
 }
 $('wordSort').onchange=$('wordTag').onchange=$('wordQuery').oninput=draw;draw();return
 }
 let [k,t,s,ch,ep,ids,d,h]=words[j-1],img=ep.split(',').map(imgEp).find(Boolean)
 root.innerHTML=`<div class=label>${k} · ${s}</div><h1>${t}</h1><div class=folio><div>${img?evidence(img,'Épisode '+ep):k==='Fresque'?evidence('elbaf.webp',t):''}${people8(ids)}</div><div><h3>Passage reformulé</h3><p>${d}</p><h3>Ce que l’on peut en tirer</h3><p>${h}</p><p>${cite8(ch)}</p>${chipsEp(ep)}</div></div>
 ${picks8('Inscriptions liées',rocks.map((v,i)=>overlap8(v[5],ch)?entry(relics[i][0],into(19,i+1)):'').filter(Boolean))}
 ${linksToRead(v=>overlap8(ch,v[7]),"Scènes à relire")}${related8(ch,j-1)}${guess8(ch)}<div class=shortcuts>${j>1?entry('← Précédent',into(18,j-1)):''}${entry('Tous les récits',into(18))}${j<words.length?entry('Suivant →',into(18,j+1)):''}</div>`
}
function stones8(j){
 let root=$('readerBody')
 if(!j){
 root.innerHTML=`<h1>Les Ponéglyphes</h1><p class=lead>Quatorze pierres identifiables dans le récit. Une fonction connue ne signifie pas que le texte complet est disponible. Les lieux correspondent aux dernières scènes documentées.</p>
 <div class=shortcuts>${entry('Comment trouver Laugh Tale ?',into(9,0))}${entry('Les armes antiques',into(9,5))}${entry('Le Siècle oublié',into(2))}</div>`+
 ['Historiques','Les quatre pierres rouges','Inscriptions sans traduction'].map((t,g)=>'<h2 class=heading>'+t+'</h2>'+cardsOf(relics.map(([n,typ,p],i)=>Math.min(2,Math.floor(i/4))===g?motif(n,into(19,i+1),loreImg('poneglyph-'+p),typ,rocks[i][0]):''))).join('');return
 }
 let i=j-1,[n,typ,p,e,ch,d,h]=relics[i],[place,history8,msg,ids,port,c]=rocks[i]
 root.innerHTML=`<div class=label>${typ} · ${pad(i)} / 14</div><h1>${i===12?'L’île sans nom du journal d’Oden':n}</h1>
 <div class=folio><div>${evidence(loreImg('poneglyph-'+p),n)}${people8(ids)}</div><div><h3>Dernier emplacement connu</h3><p>${place}</p><p>${history8}</p>
 <h3>${i<4?'Sens rapporté · reformulation':i<8?'Fonction connue · coordonnées non publiées':'Traduction inconnue'}</h3><p>${msg}</p>
 <h3>Lecture et limites</h3><p>${h}</p>${cite8(c)}<div class=shortcuts>${chipsEp(e)}${+port>=0?entry(i===7?'Ancienne position':'Voir sur la carte',into(6,+port)):''}</div></div></div>
 ${linksToRead(v=>overlap8(c,v[7]),"Scènes à relire")}${related8(c)}${guess8(c)}<div class=shortcuts>${entry('Les 14 pierres',into(19))}${entry('Pierre suivante →',into(19,j%14+1))}</div>`
}
const ids8=[...new Set([...Object.keys(chronicles).map(Number),...words.flatMap(v=>v[5]),...order.map(personId),...featured])].filter(i=>i>=0)
const bio8=i=>entry('Parcours et témoignages →',into(21,i+1))
function life8(j){
 let root=$('readerBody')
 if(!j){
 root.innerHTML=`<h1>Vies et témoignages</h1><p class=lead>Les parcours les plus documentés apparaissent en premier. Ouvre une fiche pour consulter ses liens familiaux, ses armes et les récits qui la concernent.</p><div class=tools><input id=bioQuery placeholder="Chercher parmi les ${cast.length.toLocaleString("fr-FR")} personnages…" aria-label="Chercher une vie"></div><div id=bioList></div>`
 function draw(){
 let q=norm($('bioQuery').value),l=q?cast.map((x,i)=>i).filter(i=>norm(cast[i][0]+' '+(aliases[cast[i][0]]||'')).includes(q)):ids8
 $('bioList').innerHTML=l.length?cardsOf(l.slice(0,90).map(i=>motif(cast[i][0],into(21,i+1),cast[i][5],chronicles[i]?'Chronologie commentée':words.some(v=>v[5].includes(i))?'Témoin ou protagoniste':'Repères',cast[i][6]))):'<p>Aucun personnage trouvé.</p>'
 }
 $('bioQuery').oninput=draw;draw();return
 }
 let i=j-1,[n,ch,ep,year,url,img,role,org,origin]=cast[i],events=chronicles[i]||[],bio=life.get(n)
 let stated=words.flatMap((v,k)=>v[5].includes(i)?[k]:[]),match=track.map((x,k)=>x.crew.includes(n)?pts(x.title,k):'').filter(Boolean)
 let eps=[...new Set([ep,...(bio?.[4]||'').split(','),...progressions.filter(x=>x[0]===n).map(x=>x[3]),...shelves.flatMap((list,k)=>list.filter(v=>who(k,v).includes(n)).flatMap(v=>episodesOf(k,v))),...stated.flatMap(k=>words[k][4].split(','))].map(Number).filter(x=>x>=1&&x<=1180))].sort((a,b)=>a-b)
 let debut=[ch?'Ch. '+ch:'',ep?'Ép. '+ep:'',year].filter(Boolean).join(' · ')
 root.innerHTML=`<h1>${n}</h1><div class=bio8>${img?picture(img,n):''}<div><div class=label>${[role,org,origin].filter(Boolean).join(' · ')}</div><p>${bio?.[1]||bios[n]||''}</p><p>${debut?'Première apparition ou mention · '+debut:''}</p>${entry('Ouvrir la fiche du personnage','detail(3,'+i+')')} ${source(url)}</div></div>
 ${peuples16.person(i)}${analyse16(i)}${corpus16.links(n,"Personnage")}${atlas15.portrait(n)}${events.length?'<h2 class=heading>Sa vie dans l’ordre des événements</h2><div class=life8>'+events.map(([t,c,d])=>`<div><h3>${t}</h3><p>${d}</p>${cite8(c)}</div>`).join('')+'</div>':''}
 ${bio?'<h3>Techniques et progression</h3><p>'+bio[2]+'</p><h3>Héritage</h3><p>'+bio[3]+'</p>':''}
 ${personLeaves(i)}
 ${picks8('Les étapes du voyage',match)}
 ${stated.length?'<h2 class=heading>Paroles et récits associés · '+stated.length+'</h2><p>'+note8+'</p><div class=excerpts>'+stated.map(excerpt8).join('')+'</div>':''}
 ${picks8('Pierres liées',rocks.map((v,k)=>v[3].includes(i)?entry(relics[k][0],into(19,k+1)):'').filter(Boolean))}
 ${picks8('Théories associées',ideas.map((v,k)=>v[8].includes(i)?entry(v[1],into(17,k+1)):'').filter(Boolean))}
 ${eps.length?'<h3>Épisodes associés, dans l’ordre de diffusion</h3><div class=shortcuts>'+eps.map(x=>entry('Ép. '+x,'episode('+x+')')).join('')+'</div>':''}
 ${!events.length&&!bio?'<p class=caption>Cette page rassemble les repères identifiés pour ce personnage. Son récit biographique reste partiel.</p>':''}
 ${connected((k,v)=>who(k,v).includes(n))}`
}
function search8(add){
 readings.forEach((v,i)=>add(v[1],into(22,i+1),'Citation · '+cast[v[2]][0],cast[v[2]][0]+' '+v.slice(4).join(' ')))
 ideas.forEach((v,i)=>add(v[1],into(17,i+1),'Théorie',v.slice(3,8).join(' ')))
 marks.forEach((v,i)=>add((i+1)+' · '+v[2],into(20,i+1),'Fresque',v[3]+v[4]))
 words.forEach((v,i)=>add(v[1],into(18,i+1),v[2],v[0]+v[3]+v[6]))
}
function inEpisode8(n){return picks8('Témoignages et inscriptions',words.map((v,i)=>v[4].split(',').includes(String(n))?say8(i):'').filter(Boolean))}
function signpost8(j){return '<div class=shortcuts>'+entry('Théories',into(17))+entry('Paroles et récits',into(18))+entry('Registre des pierres',into(19))+entry('Fresque interactive',into(20))+'</div>'}
