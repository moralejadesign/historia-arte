// Bustos en píxeles de 1 bit (90×90), sobre fondo transparente, a partir de los retratos descargados: public/artistas/{artista}.png.
// Requiere macOS: segment.swift localiza la cara y separa a la persona del fondo con Vision, sin enviar nada fuera.
// Uso: node scripts/portraits.mjs && node scripts/pixel-portraits/draw.mjs [artista…]   (con --rapido no se vuelve a segmentar)
//
// options.json, por artista (coordenadas de la rejilla de 90 salvo head):
//   head: cabeza en fracciones de la foto · poly: silueta a mano · cut: zona que se quita · bust: [x, y] del cuello para añadir hombros
//   solid / fy / fill: dónde y con qué tono se rellenan esos hombros · blur, hi, w, r, t: ajustes de tono
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import sharp from "sharp";
import { HAND } from "./hand.mjs";
const at=(p)=>new URL(p,import.meta.url).pathname;
const only=process.argv.slice(2).filter(a=>!a.startsWith("--"));
// con artistas concretos se trabaja en una carpeta aparte, para no repetir la segmentación de todos
const D=at("../../.cache/pixel"+(only.length?"-parcial":"")),SRC=at("../../.cache/retratos/"),DEST=at("../../public/artistas/"),SEG=D+"/segment";
const N=90,C=720,fast=process.argv.includes("--rapido");
const OPT=JSON.parse(fs.readFileSync(at("options.json")));
const ids=only.length?only:fs.readdirSync(SRC).map(f=>f.slice(0,-5)).sort();
if(!fast){
  fs.rmSync(D,{recursive:true,force:true});
  for(const d of["in","out"])fs.mkdirSync(`${D}/${d}`,{recursive:true});
  execFileSync("swiftc",["-O",at("segment.swift"),"-o",SEG]);
  await Promise.all(ids.map(id=>sharp(SRC+id+".webp").resize(960).removeAlpha().png().toFile(`${D}/in/${id}.png`)));
  execFileSync(SEG,[D+"/in",D+"/out"],{stdio:"ignore"});
}
const F=JSON.parse(fs.readFileSync(D+"/out/faces.json"));
// recorta un cuadrado de la foto original, con margen si se sale
const square=async(id,x0,y0,side,out)=>{const meta=await sharp(SRC+id+".webp").metadata(),W=meta.width,H=meta.height;[x0,y0,side]=[x0*W,y0*H,side*W].map(Math.round);
  const p=[Math.max(0,-y0),Math.max(0,y0+side-H),Math.max(0,-x0),Math.max(0,x0+side-W)];
  const buf=await sharp(SRC+id+".webp").removeAlpha().extend({top:p[0],bottom:p[1],left:p[2],right:p[3],extendWith:"copy"}).png().toBuffer();
  await sharp(buf).extract({left:x0+p[2],top:y0+p[0],width:side,height:side}).resize(C,C).png().toFile(out);return p.map(v=>v/side)};
if(!fast){
  for(const d of["wide","wout","crop","cout"])fs.mkdirSync(`${D}/${d}`,{recursive:true})
  const A={};
  await Promise.all(ids.map(async id=>{const f=F[id],o=OPT[id]??{},b=f.box;if(o.head||!b)return;const r=f.w/f.h,side=Math.max(b[2],b[3]/r)*3.6;A[id]=[b[0]+b[2]/2-side/2,b[1]+b[3]/2-side*.5*r,side];await square(id,...A[id],`${D}/wide/${id}.png`)}));
  execFileSync(SEG,[D+"/wide",D+"/wout"],{stdio:"ignore"});
  const FW=JSON.parse(fs.readFileSync(D+"/wout/faces.json"));
  await Promise.all(ids.map(async id=>{const f=F[id],o=OPT[id]??{},r=f.w/f.h;let h=o.head;
    if(!h){const[ax,ay,as]=A[id]??[];if(as===undefined){console.log("sin cara",id);return}
      const b=f.box,n=180,m=await sharp(`${D}/wout/${id}-seg.png`).removeAlpha().greyscale().resize(n,n,{fit:"fill"}).raw().toBuffer();
      const cx=(b[0]+b[2]/2-ax)/as*n,chin=(b[1]+b[3]-ay)/(as*r)*n,fw=b[2]/as*n;let top=chin,l=cx,rr=cx;
      for(let y=0;y<chin-fw*.25;y++)for(let x=Math.max(0,Math.round(cx-fw*1.3));x<Math.min(n,cx+fw*1.3);x++)if(m[y*n+x]>128){top=Math.min(top,y);l=Math.min(l,x);rr=Math.max(rr,x)}
      h=[ax+l/n*as,ay+top/n*as*r,ax+rr/n*as,ay+chin/n*as*r]}
    const hh=(h[3]-h[1])/r,side=Math.max(hh/.62,(h[2]-h[0])/.84)*(o.zoom??1),x0=(h[0]+h[2])/2-side/2+(o.dx??0)*side,y0=h[1]-side*(o.top??.045)*r;
    const pad=await square(id,x0,y0,side,`${D}/crop/${id}.png`);
    fs.writeFileSync(`${D}/crop/${id}.json`,JSON.stringify({pad,head:[(h[0]-x0)/side,(h[1]-y0)/side/r,(h[2]-x0)/side,(h[3]-y0)/side/r]}))}));
  execFileSync(SEG,[D+"/crop",D+"/cout"],{stdio:"ignore"});
}
const FC=JSON.parse(fs.readFileSync(D+"/cout/faces.json"));
const grey=(b)=>b.greyscale().raw().toBuffer();
async function draw(id){
  if(HAND[id]){const px=await grey(sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="${N}" height="${N}" shape-rendering="crispEdges"><rect width="60" height="60" fill="#fff"/><g fill="none" stroke="#000" stroke-width=".7">${HAND[id]}</g></svg>`)));
    const D=Uint8Array.from(px,(v,i)=>v<80?0:v<200?(i%N+((i/N)|0))%2:1),bg=new Uint8Array(N*N),q=[];const add=(x,y)=>{const i=y*N+x;if(x>=0&&y>=0&&x<N&&y<N&&!bg[i]&&px[i]>240){bg[i]=1;q.push([x,y])}};
    for(let i=0;i<N;i++){add(i,0);add(0,i);add(N-1,i)}while(q.length){const[x,y]=q.pop();add(x+1,y);add(x-1,y);add(x,y+1);add(x,y-1)}
    return D.map((v,i)=>{const x=i%N,y=(i/N)|0;if(bg[i])return 0;return(x&&bg[i-1])||(x<N-1&&bg[i+1])||(y&&bg[i-N])||(y<N-1&&bg[i+N])?1:v})}
  const o=OPT[id]??{},f=FC[id]??{},src=`${D}/crop/${id}.png`,{pad,head}=JSON.parse(fs.readFileSync(`${D}/crop/${id}.json`));
  const box=f.box&&f.box[2]>.18?f.box:[head[0]+(head[2]-head[0])*.2,head[1]+(head[3]-head[1])*.3,(head[2]-head[0])*.6,(head[3]-head[1])*.7];
  // silueta
  let M;const mp=(k)=>`${D}/cout/${id}-${k}.png`;
  const rd=async k=>fs.existsSync(mp(k))?grey(sharp(mp(k)).removeAlpha().resize(N,N,{fit:"fill",kernel:"cubic"})):null;
  const s=await rd("seg"),g=await rd("fg");
  M=o.mask==="fg"?g:o.mask==="or"?s.map((v,i)=>Math.max(v,g[i])):o.mask==="and"?s.map((v,i)=>Math.min(v,g[i])):s;
  const poly=async(d)=>grey(sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="${N}" height="${N}"><rect width="90" height="90"/><path d="${d}" fill="#fff"/></svg>`)));
  if(o.poly)M=await poly(o.poly);
  if(o.cut){const c=await poly(o.cut);M=M.map((v,i)=>Math.min(v,255-c[i]))}
  if(o.add){const c=await poly(o.add);M=M.map((v,i)=>Math.max(v,c[i]))}
  const real=M;
  if(o.bust){const x=(o.bust[0]??45),y=o.bust[1]??58;const c=await poly(`M${x-10} ${y-14}L${x-11} ${y+4}C${x-20} ${y+11} ${x-36} ${y+10} ${x-39} 90H${x+39}C${x+36} ${y+10} ${x+20} ${y+11} ${x+11} ${y+4}L${x+10} ${y-14}Z`);M=M.map((v,i)=>Math.max(v,c[i]))}
  // busto: los hombros se recogen en una curva
  const cx=(box[0]+box[2]/2)*N,chin=(box[1]+box[3])*N,base=o.bust?N-1:Math.min(N-1,Math.max((1-pad[1])*N-1,chin+8),o.base??N-1),R=N*.47,y1=Math.max(chin+4,base-(o.curve??20));
  const m=new Uint8Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=M[y*N+x]>120;if(y>base)v=false;if(y>y1){const t=(y-y1)/(base-y1+1);if(Math.abs(x+.5-(N/2+(cx-N/2)*.5))>R*Math.sqrt(1-t*t*.8))v=false}
    if(x<1||x>N-2||y<1)v=false;m[y*N+x]=v?1:0}
  // solo la pieza mayor y sin huecos
  const comp=(val)=>{const c=new Int32Array(N*N),sz=[0];let n=0;for(let i=0;i<N*N;i++)if(m[i]===val&&!c[i]){n++;const q=[i];c[i]=n;let z=0;while(q.length){const v=q.pop();z++;const x=v%N,y=(v/N)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=x+a,r=y+b;if(p>=0&&r>=0&&p<N&&r<N&&m[r*N+p]===val&&!c[r*N+p]){c[r*N+p]=n;q.push(r*N+p)}}}sz.push(z)}return[c,sz]};
  {const[c,z]=comp(1),b=z.indexOf(Math.max(...z));for(let i=0;i<N*N;i++)if(m[i]&&c[i]!==b)m[i]=0}
  {const[c,z]=comp(0);for(let i=0;i<N*N;i++)if(!m[i]&&z[c[i]]<60)m[i]=1}
  // contorno suave
  for(let k=0;k<2;k++){const q=m.slice();for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){let n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)n+=q[(y+j)*N+x+i];m[y*N+x]=n>=5?1:0}}
  // tono: contraste local dentro de la figura
  let im=sharp(src);if(o.blur)im=sharp(await im.blur(o.blur).png().toBuffer());
  const L=Float32Array.from(await grey(im.resize(N,N,{kernel:"lanczos3"})));
  const vals=[];for(let i=0;i<N*N;i++)if(m[i])vals.push(L[i]);vals.sort((a,b)=>a-b);
  const q=(a,p)=>a[Math.min(a.length-1,Math.floor(a.length*p))];
  const fx=box[0]*N,fy=box[1]*N,fw=box[2]*N,fh=box[3]*N,sk=[];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(x>fx+fw*.2&&x<fx+fw*.8&&y>fy+fh*.1&&y<fy+fh*.85&&m[y*N+x])sk.push(L[y*N+x]);sk.sort((a,b)=>a-b);
  const lo=q(vals,.03),hi=Math.max(q(sk,o.hi??.95)??0,lo+25);
  const T=new Float32Array(N*N);for(let i=0;i<N*N;i++)T[i]=Math.max(0,Math.min(1.15,(L[i]-lo)/(hi-lo)))**(o.gamma??1);
  const blur=(A,r)=>{const B=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!m[y*N+x])continue;let a=0,w=0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const p=x+i,s=y+j;if(p<0||s<0||p>=N||s>=N||!m[s*N+p])continue;const k=Math.exp(-(i*i+j*j)/(r*r*.6));a+=A[s*N+p]*k;w+=k}B[y*N+x]=a/w}return B};
  const B5=blur(T,6),B1=blur(T,1);
  // contraste local: puesto de cada píxel entre sus vecinos, para revelar mechones, barbas y pliegues
  const D2=blur(T.map((v,i)=>(v-B5[i])**2),6),V=new Float32Array(N*N),r0=o.r??8;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!m[i])continue;let n=0,c=0;const t=B1[i]*.35+T[i]*.65;
    for(let j=-r0;j<=r0;j++)for(let k=-r0;k<=r0;k++){const p=x+k,s=y+j;if(p<0||s<0||p>=N||s>=N||!m[s*N+p]||j*j+k*k>r0*r0)continue;n++;if(T[s*N+p]<t)c++}
    const sd=Math.sqrt(D2[i]),w=(o.w??.6)*sd/(sd+.03);V[i]=t*(1-w)+(c/n)*w+(o.lift??0)}
  if(o.bust)for(let i=0;i<N*N;i++){const y=(i/N)|0,x=i%N;if(m[i]&&((o.solid&&real[i]<=120)||y>(o.fy??99)||y>(1-pad[1])*N-1||x<pad[2]*N||x>(1-pad[3])*N))V[i]=o.fill??.1}
  // cuatro tonos: negro, trama abierta, trama, blanco
  const P=new Uint8Array(N*N); // 1 = claro
  const a=o.t??[.3,.4,.55];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!m[i])continue;const v=V[i];P[i]=v<a[0]?0:v<a[1]?(y%2===0&&(x+(y%4?1:0))%2===0?1:0):v<a[2]?(x+y)%2:1}
  // borde luminoso donde la figura es oscura
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!m[i])continue;if((x&&!m[i-1])||(x<N-1&&!m[i+1])||(y&&!m[i-N])||(y<N-1&&!m[i+N]))P[i]=1}
  // limpieza de píxeles sueltos en zonas lisas
  for(let k=0;k<1;k++){const q=P.slice();for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=y*N+x;if(!m[i])continue;let n4=q[i-1]+q[i+1]+q[i-N]+q[i+N],n8=0;for(let j=-1;j<2;j++)for(let l=-1;l<2;l++)n8+=q[i+j*N+l];n8-=q[i];if(q[i]&&n8===0&&V[i]<a[0]+.02)P[i]=0;if(!q[i]&&n8>=7)P[i]=1}}
  // rasgos
  if(f.lm&&!o.nolm){const S=(x,y,v)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)P[y*N+x]=v};
    const bb=p=>{const X=p.map(q=>q[0]*N),Y=p.map(q=>q[1]*N);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
    for(const s of["left","right"]){const e=bb(f.lm[s+"Eye"]);if(e[2]-e[0]<3)continue;const y=Math.round((e[1]+e[3])/2),x0=Math.round(e[0]),x1=Math.round(e[2]);
      for(let x=x0+1;x<x1;x++)S(x,y,1);
      for(let x=x0;x<=x1;x++)S(x,y-1,0);
      const pu=f.lm[s+"Pupil"][0],px=Math.round((pu?pu[0]*N:(e[0]+e[2])/2)-1);S(px,y,0);S(px+1,y,0);S(px,y+1,0);S(px+1,y+1,0)}
  }
  return P;
}
// Lo oscuro queda transparente, para que se vea el fondo de la página; lo claro usa el --fg del sitio
fs.mkdirSync(DEST,{recursive:true});
const todo=ids.filter(id=>HAND[id]||fs.existsSync(`${D}/crop/${id}.json`));
await Promise.all(todo.map(async id=>sharp(Buffer.from([...await draw(id)].flatMap(v=>[0xf2,0xf2,0xef,v?255:0])),{raw:{width:N,height:N,channels:4}}).png({compressionLevel:9}).toFile(DEST+id+".png")));
console.log(todo.length,"retratos");
