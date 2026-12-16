const fs=require("fs");const src=fs.readFileSync(__dirname+"/bm.js","utf8").replace(/\n/g,"");
const href="javascript:"+encodeURIComponent(src);
const def=fs.readFileSync(__dirname+"/defaults.json","utf8").trim().replace(/</g,"\\u003c");
let t=fs.readFileSync(__dirname+"/tpl.html","utf8");
t=t.replace("\"__BM__\"",JSON.stringify(href).replace(/</g,"\\u003c")).replace("__DEF__",()=>def);
fs.writeFileSync(__dirname+"/../index.html",t);
const m=t.match(/<script>\n([\s\S]*?)<\/script>\s*<\/body>/);new Function(m[1]);console.log("built",t.length);
