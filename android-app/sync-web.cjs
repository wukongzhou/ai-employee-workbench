const fs=require('fs'),path=require('path');
const source=path.resolve(__dirname,'../factory-platform/marketing');
const target=path.resolve(__dirname,'www');
fs.mkdirSync(target,{recursive:true});
for(const name of ['index.html','style.css','design.css','app.js','workspace.js','video.js','ribbon-art.webp','manifest.webmanifest']){
  fs.copyFileSync(path.join(source,name),path.join(target,name));
}
