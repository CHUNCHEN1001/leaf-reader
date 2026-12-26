import {transformFileAsync} from '@babel/core';
import linker from '@angular/compiler-cli/linker/babel';
import {build} from 'esbuild';
await build({
  entryPoints:['.build/main.js'],outfile:'guide.js',bundle:true,
  format:'esm',target:'es2022',define:{ngDevMode:'false',ngJitMode:'false'},
  plugins:[{name:"angular-linker",setup(ctx){
    ctx.onLoad({filter:/@angular.*[.]mjs$/},async ({path})=>({
      contents:(await transformFileAsync(path,{configFile:false,babelrc:false,plugins:[linker]})).code,loader:"js"
    }));
  }}],
  minify:true,legalComments:'inline'
});
