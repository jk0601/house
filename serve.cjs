const fs=require('node:fs'),http=require('node:http')
const full='Medialle_74C2.mp4'
const items=new Map([['/',['index.html','text/html; charset=utf-8']],['/poster.jpg',['poster.jpg','image/jpeg']],['/mobile.mp4',['mobile.mp4','video/mp4']],['/video.mp4',[full,'video/mp4']],['/save',[full,'video/mp4','Medialle_74C2.mp4']],['/small',['mobile.mp4','video/mp4','Medialle_mobile.mp4']],['/photos',['Medialle_74C2_Stills.zip','application/zip','Medialle_74C2_Stills.zip']]])
items.set('/index.html',items.get('/'))
items.set('/Medialle_74C2.mp4',items.get('/save'))
items.set('/Medialle_74C2_Stills.zip',items.get('/photos'))
for(let i=1;i<=7;i++)items.set('/photos/0'+i+'.png',['photos/0'+i+'.png','image/png'])
http.createServer((req,res)=>{
 const it=items.get(req.url.split('?')[0])
 if(!it||!['HEAD','GET'].includes(req.method)){res.writeHead(404);return res.end()}
 const [file,type,name]=it, n=fs.statSync(file).size
 const hdr={'Content-Type':type,'Cache-Control':'private, no-store','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}
 if(name)hdr['Content-Disposition']='attachment; filename="'+name+'"'
 let start=0,end=n-1,code=200
 const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'')
 if(m){
  if(!m[1]) start=Math.max(0,n-Number(m[2]))
  else{start=Number(m[1]); if(m[2])end=Math.min(Number(m[2]),n-1)}
  if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+n});return res.end()}
  hdr['Content-Range']='bytes '+start+'-'+end+'/'+n;code=206
 }
 hdr['Content-Length']=end-start+1
 res.writeHead(code,hdr)
 if(req.method==='HEAD')return res.end()
 const stream=fs.createReadStream(file,{start,end})
 res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res)
}).listen(3000,'127.0.0.1')
