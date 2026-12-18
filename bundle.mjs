import fs from 'node:fs'
import {build} from 'vite'
await build({base:'./',build:{assetsInlineLimit:(p)=>/\.(mp3|woff2)$/.test(p),modulePreload:false,rollupOptions:{output:{inlineDynamicImports:true}}}})
fs.copyFileSync('assets/Arkadiy-Vuta.pdf','dist/assets/Arkadiy-Vuta.pdf');let page=fs.readFileSync('dist/index.html','utf8')
const get=p=>fs.readFileSync('dist/'+p)
let script=''
page=page.replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/,(m,p)=>{script=get(p).toString();return ''})
page=page.replace(/<link[^>]*href="([^"]+css)"[^>]*>/,(m,p)=>'<style>'+get(p)+'</style>')
page=page.replace(/(?:\.\/)?assets\/[\w-]+\.(mp4|jpg|pdf|webp)/g,(p,e)=>'data:'+({mp4:'video/mp4',jpg:'image/jpeg',webp:'image/webp',pdf:'application/pdf'})[e]+';base64,'+get(p).toString('base64'))
page=page.replace('</body>',()=>'<script type=module>/*'+fs.readFileSync('node_modules/three/LICENSE','utf8')+'*/\n'+script.replace(/<\/script/gi,'<\\/script')+'</script></body>')
for(const font of ['Bodoni','Manrope']) page+='\n<!-- '+fs.readFileSync('assets/'+font+'-OFL.txt','utf8')+' -->'
fs.writeFileSync('dist/Portfolio.html',page)
