import { build } from 'vite'
import { copyFileSync,writeFileSync } from 'node:fs'

// Keep the recordings out of the JavaScript download for first paint.
await build({base:'./',build:{outDir:'docs',assetsInlineLimit:0}})
copyFileSync('assets/Arkadiy-Vuta.pdf','docs/assets/Arkadiy-Vuta.pdf')
for(const path of ['CREDITS.md','THREE-LICENSE.txt','assets/Bodoni-OFL.txt','assets/Manrope-OFL.txt']){
 copyFileSync(path,'docs/'+path)
}
writeFileSync('docs/.nojekyll','')
