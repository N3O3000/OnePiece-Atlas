import {mkdirSync, readdirSync, copyFileSync} from "node:fs"
import {execFileSync} from "node:child_process"
mkdirSync('dist',{recursive:true})
for (const name of readdirSync('.')) {
  if (/^assets-.*[.]tar[.]gz$/.test(name)) execFileSync('tar',['-xzf',name,'-C','dist'])
  if (/16[.](webp|png|svg)$/.test(name)||name.endsWith('.css')) copyFileSync(name,'dist/'+name)
}
import {readFileSync,writeFileSync} from "node:fs"
const read = file=>readFileSync(file,'utf8')
const doc=read('index.html')
const modules=[...doc.matchAll(/<script src=([^>]+)><\/script>/g)].map(a=>read(a[1]))
const code=modules.join('\n;\n').replace(/restore\(\)\s*$/,'')
const api=['back14','searchFor10','menu10','changeShelf','saveLeaf','resizeLeaf','route','wallJump8','mark8','searchAll','sources','detail','show','go','story','episode','readStone','readNote','mapArc','big','stepTo','advance','filterTrack','crew','focusPlace','zoom','transformation','explore','world','$']
const bundle=`(()=>{
 const [home,pages,modal,content]=['home','pages','modal','content'].map(id=>document.getElementById(id))
 ${code}
 ;Object.assign(window,{${api.join(',')}})
 restore()
})()
`
writeFileSync('dist/atlas-main.js',bundle)
writeFileSync('dist/index.html',doc.replace(/(<script src=[^>]+><\/script>)+/,'<script src=atlas-main.js></script>').replace('onclick="modal.close()"','onclick="this.parentNode.close()"'))
for(const file of ['manifest.webmanifest','sw.js','icon192.png','icon512.png'])copyFileSync(file,'dist/'+file)
