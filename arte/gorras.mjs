import { chromium } from 'playwright';import fs from 'fs';import http from 'http';import path from 'path';
fs.mkdirSync('arte/salida',{recursive:true});
const M='Modak',G='Sedgwick Ave Display',P='Permanent Marker';
const D={
pieza:{crown:'#f0eadb',brim:'#ee5a0b',button:'#ee5a0b',stitch:'#b9ae93',under:'#111',art:[{t:'1/1',f:M,s:400,c:'#d3190f',o:'#111214',ow:46}]},
noche:{crown:'#131315',brim:'#131315',stitch:'#55555c',under:'#1f3bd6',art:[{t:'1/1',f:M,s:400,c:'#d9dde2',o:'#1f3bd6',ow:46}],exp:1.3},
roja:{crown:'#c9170f',brim:'#c9170f',stitch:'#f1e8dc',under:'#161616',rot:-.08,art:[{t:'Ruido',f:G,s:330,c:'#fff8ec',under:300}]},
trucker:{crown:'#efeadd',mesh:'#1f3bd6',brim:'#1f3bd6',button:'#1f3bd6',stitch:'#1530a8',curve:.3,strap:'#1f3bd6',art:[{t:'ESQUINA',f:M,s:215,c:'#d81d14',y:-70},{t:'desde la calle',f:G,s:120,c:'#111',y:95}]},
camo:{crown:'#6d6a4c',camo:['#34381f','#8d8461','#17180f'],brim:'#17180f',stitch:'#8d8461',under:'#e8590c',art:[{t:'ONE',f:M,s:370,c:'#f26a12',o:'#0c0c0c',ow:44}]},
hueso:{crown:'#e6dfcd',brim:'#1c5a3a',button:'#1c5a3a',stitch:'#a99f86',under:'#1c5a3a',curve:.28,art:[{t:'Sin permiso',f:G,s:172,c:'#1c5a3a',under:260}],rot:-.06},
denim:{crown:'#324a72',brim:'#22355a',stitch:'#d89a45',curve:.26,art:[{t:'01',f:M,s:400,c:'#f0ead9',o:'#101a2c',ow:36}]},
naranja:{crown:'#ee5a0b',brim:'#131315',button:'#131315',stitch:'#2a1206',under:'#ee5a0b',art:[{t:'CONO',f:P,s:262,c:'#111'}],rot:-.05},
gris:{crown:'#8b8e92',brim:'#c9170f',button:'#c9170f',stitch:'#3a3c3f',art:[{t:'Vago',f:G,s:380,c:'#101010',o:'#f4f4f4',ow:30}],rot:-.08},
};
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'}[path.extname(f)]||'application/octet-stream'});r.end(b)})}).listen(8123+Number((process.argv[2]||'1/1').split('/')[0]));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
const [,,parte='1/1']=process.argv;const [n,de]=parte.split('/').map(Number);
await p.goto(`http://localhost:${8123+n}/arte/gorra.html`);await p.waitForFunction('window.ready');
const shot=async(f,k,v,s)=>{const u=await p.evaluate(([d,v,s])=>render(d,v,s),[D[k],v,s]);fs.writeFileSync(`arte/salida/${f}.png`,Buffer.from(u.split(',')[1],'base64'))};
// Los bordados anchos giran menos para que se lean completos.
const anchos=['trucker','hueso','gris','naranja','roja'];const giro=(k,i)=>(anchos.includes(k)?.21:.4)*(i%2?-1:1);
const solo=process.argv[3]?.split(',');const T=[];Object.keys(D).forEach((k,i)=>T.push([k,k,[giro(k,i)*.75,.26,0,6.7],1200],[k+'-grande',k,[-giro(k,0),.17,.05,6.7],1500],[k+'-frente',k,[0,.12,0,7.9],800],[k+'-lado',k,[-1.57,.12,0,7.9],800],[k+'-atras',k,[2.75,.16,0,7.9],800],[k+'-arriba',k,[-.3,1.15,0,9.8],800]));
for(const [i,t] of T.entries())if(i%de===n-1&&(!solo||solo.includes(t[0])))await shot(...t);
await b.close();srv.close();
