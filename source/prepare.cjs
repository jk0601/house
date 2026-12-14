const path=require('node:path');
const fs=require('node:fs');
const root=path.resolve(__dirname,'..');
const version=process.argv[2]==='original'?'original':'current';
const dest=path.join(root,'site');
const player=path.join(dest,'work','player');
const output=path.join(dest,'output');
if (fs.existsSync(dest)) throw Error('site 폴더가 이미 있습니다. 새 폴더에 압축을 풀고 실행하세요.');
fs.mkdirSync(player,{recursive:true});
fs.mkdirSync(output);
for(const file of ['index.html','serve.cjs']) fs.copyFileSync(path.join(__dirname,version,file),path.join(player,file));
for(const file of ['poster.jpg','mobile.mp4']) fs.copyFileSync(path.join(root,file),path.join(player,file));
for(const file of ['Medialle_74C2.mp4','Medialle_74C2_Stills.zip']) fs.copyFileSync(path.join(root,file),path.join(output,file));
const pack='Medialle_74C2_All.zip';
for(const dir of [root,path.dirname(root)]){
 const file=path.join(dir,pack);
 if(fs.existsSync(file)){fs.copyFileSync(file,path.join(output,pack));break;}
}
console.log('Ready: '+player);
