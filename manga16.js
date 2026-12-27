const manga16=(()=>{
const letter=[
['Le refuge de Lili','Mon nom est Nefertari D. Lili. Pour des raisons qu’il ne m’appartient point de révéler, je me cache de l’Alliance… et demeure en ces lieux, à Elbaph. Si vos pas vous ont mené jusque dans cette pièce… c’est que l’emprise de l’Alliance s’est étendue jusqu’ici.'],
['Les tambours','Ou bien que les tambours de la Libération, que Imu redoute tant, ont retenti. Joy Boy avait coutume de dire : « Dans un avenir lointain, quelqu’un qui partagera mon rêve apparaîtra, j’en ai la certitude. »'],
['Trois amis','Pour autant… j’eusse souhaité que nous demeurassions tous trois bons amis, comme au temps de jadis. En mon temps, une guerre si vaste… qu’elle changea la face du monde éclata. Au cœur de ce conflit, ceux qui s’affrontèrent étaient mes amis… Joy Boy et Imu. L’armée de Joy Boy fut défaite… et le monde s’abîma peu à peu sous les flots.'],
['Le souvenir de Joy Boy','S’il me fallait peindre Joy Boy en peu de mots… je dirais qu’il fut l’être le plus haï du monde… mais aussi l’être le plus remercié du monde… !'],
['Les alliés','Lorsque les rois du monde entier se levèrent contre son rêve… ceux qui lui prêtèrent main-forte… furent surtout des peuples d’autres races, d’une apparence fort éloignée de celle des hommes… ainsi que ceux qu’il avait secourus. Aux soldats de l’Alliance, qui n’avaient jamais vu d’autre race que la leur et la tenaient en mépris… cette immense union de guerriers aux figures étranges n’inspirait que de l’effroi… Et pourtant, toute princesse du parti de l’Alliance que je fusse… ce spectacle me bouleversa, et je ne pus retenir mes larmes. Joy Boy aspirait à être « libre ». Imu, quant à lui, aspirait à être « Dieu ».'],
['Les bâtisseurs','De tous, ceux qui firent montre d’une puissance écrasante lors des assauts… furent l’armée des géants partie d’Elbaph, sous la conduite de Dozan, la Galley-La… Sur l’île des Hommes-Poissons, ils bâtirent l’arche Noah… et l’arme Pluton n’eût jamais pu être achevée sans eux. Tout au long de cette guerre interminable, l’Alliance usa de mille lâches artifices… pour les arrêter, mais en vain. Toutefois, de tous les stratagèmes qu’elle employa… un seul porta ses fruits : celui de prendre les enfants pour otages.'],
['Le trésor des guerriers','C’est ainsi que la Galley-La… comme si toutes ses conquêtes n’avaient été qu’un songe… fut vaincue. Vivant à Elbaph, j’ai compris une chose. Les géants vivent trois siècles, et leurs enfants mettent trois fois plus de temps à croître que ceux des hommes. Et pourtant, leurs guerriers, une fois hommes faits, s’en vont au combat sans nulle crainte de la mort… ! C’est en raison de ce rapport si singulier au cours de la vie… que les enfants sont tenus pour le salut de leur peuple. La mère et l’enfant sont le trésor du guerrier. À leurs yeux, nul autre bien ne vaut.'],
['L’avertissement','Que l’unique faiblesse d’Elbaph soit ses enfants… seuls ceux qui ont vécu cette guerre peuvent le savoir. Si Imu a véritablement obtenu la vie éternelle… il ne manquera point… de prendre les devants. Avant que le guerrier de la Libération n’ait rallié grand nombre de gens à sa cause… il réduira à l’impuissance les puissants guerriers qu’il juge dangereux… et viendra se saisir des enfants d’Elbaph.'],
['Le risque pour Elbaph','Et cette fois, ce sera sans doute… pour en faire ses propres soldats… ! Si ce ne sont là que de vaines alarmes, tant mieux… Mais si un jour vous sentez qu’Elbaph est en péril…']]
let pages=[],pos=0,zoom=100,key='',blob=''
function clean(){if(blob)URL.revokeObjectURL(blob);blob='';pages=[]}
function start(kind,files){
 clean()
 pages=files||Array.from({length:kind==='lili'?9:3},(_,i)=>({src:kind+(i+1)+'-16.webp',name:kind==='lili'?letter[i][0]:['La silhouette sombre','Deux volontés','Le diagnostic de Gaban'][i]}))
 key='lecture16-'+kind+(files?'-'+files.length+'-'+files[0].name+'-'+files[0].size:'')
 pos=0;zoom=100
 try{pos=Math.min(pages.length-1,Math.max(0,Number(localStorage.getItem(key))||0))}catch{}
 draw()
}
function draw(){
 const area=$('view16'),file=pages[pos]
 if(!area||!file)return
 if(blob)URL.revokeObjectURL(blob)
 blob=file.src?'':URL.createObjectURL(file)
 const pdf=file.type==='application/pdf'
 area.hidden=false
 area.innerHTML='<div class=bar16><button data-read16="prev">← Précédente</button><input type=number min=1 max="'+pages.length+'" value="'+(pos+1)+'" aria-label="Aller à la planche"> / '+pages.length+'<button data-read16="next">Suivante →</button><button data-read16="minus">−</button><button data-read16="plus">+</button><button data-read16="full">Plein écran</button><button data-read16="close">Fermer</button></div><b></b><div class=paper16></div>'
 area.querySelector('b').textContent=file.name
 area.querySelector('button').disabled=!pos
 area.querySelector('[data-read16=next]').disabled=pos===pages.length-1
 const el=document.createElement(pdf?'iframe':'img')
 el.alt=el.title=file.name;el.src=blob||file.src;el.style.width=zoom+'%'
 area.querySelector('.paper16').append(el)
 if(pdf){const a=document.createElement('a');a.textContent='Ouvrir le PDF dans le navigateur';a.href=blob;a.target='_blank';a.rel='noopener';area.append(a)}
 try{localStorage.setItem(key,pos)}catch{}
}
document.addEventListener('change',e=>{
 if(e.target.id==='files16'){
 const files=Array.from(e.target.files).filter(f=>['application/pdf','image/png','image/webp','image/jpeg'].includes(f.type)).sort((a,b)=>a.name.localeCompare(b.name,'fr',{numeric:true}))
 if(files.length)start('perso',files)
 else $('error16').textContent='Choisis des images JPG, PNG, WebP ou un PDF.'
 }else if(e.target.matches('#view16 input')){pos=Math.min(pages.length-1,Math.max(0,Math.floor(+e.target.value||1)-1));draw()}
})
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-read16]')?.dataset.read16
 if(!action)return
 const area=$('view16')
 if(action==='lili'||action==='nika')return start(action)
 if(action==='close'){if(document.fullscreenElement)document.exitFullscreen();clean();area.hidden=true;area.replaceChildren();$('files16').value='';return}
 if(action==='full'){if(document.fullscreenElement)document.exitFullscreen();else if(area.requestFullscreen)area.requestFullscreen().catch(()=>area.classList.toggle('wide16'));else area.classList.toggle('wide16');return}
 if(action==='prev'||action==='next')pos=Math.max(0,Math.min(pages.length-1,pos+(action==='next'?1:-1)))
 else{zoom=Math.min(300,Math.max(50,zoom+(action==='plus'?25:-25)));area.querySelector('.paper16>*').style.width=zoom+'%';return}
 draw()
})
const panel=n=>`<section class=read16><small>MANGA EN FRANÇAIS · SPOILERS ELBAF</small><h2>Salon de lecture</h2><div class=samples16><button data-read16=lili><img src=lili4-16.webp alt="">La lettre de Lili · 9 extraits</button><button data-read16=nika><img src=nika1-16.webp alt="">Luffy et Nika · 3 extraits</button></div><p>Ouvre tes pages numérotées ou tes tomes PDF. Pour reprendre au même fichier, sélectionne à nouveau le même lot sur cet appareil. La lecture reste locale.</p><input id=files16 type=file multiple accept="image/jpeg,image/webp,image/png,application/pdf" aria-label="Mes tomes et planches"><span id=error16></span><div id=view16 hidden></div>
<details ${n===1200?'open':''}><summary>Lire la lettre de Lili en français</summary><div class=lettre16><small>BIBLIOTHÈQUE DU HIBOU · ELBAPH</small><h2>La voix de Nefertari D. Lili</h2><p><em>Transcription des neuf extraits fournis. Les intertitres sont de la rédaction. La dernière image s’interrompt au milieu de l’avertissement.</em></p>${letter.map(([t,s],i)=>'<h3>'+t+'</h3><p>'+s+'</p>'+evidence('lili'+(i+1)+'-16.webp',t)).join('')}</div></details></section>`
return {panel,clean}
})()
