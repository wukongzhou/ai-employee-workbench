const fs=require('fs'),path=require('path');
const source=path.resolve(__dirname,'../factory-platform/marketing');
const target=path.resolve(__dirname,'www');
fs.mkdirSync(target,{recursive:true});
for(const name of ['index.html','style.css','app.js','video.js','manifest.webmanifest']){
  fs.copyFileSync(path.join(source,name),path.join(target,name));
}
