// Retratos en píxeles de 1 bit (60×60), sobre fondo transparente, a partir de los retratos descargados: public/artistas/{artista}.png.
// Requiere macOS: faces.swift localiza la cara y recorta a la persona con Vision, sin enviar nada fuera.
// Uso: node scripts/portraits.mjs && node scripts/pixel-portraits/draw.mjs
import { execFileSync } from "node:child_process";
import { HAND } from "./hand.mjs";
import fs from "node:fs";import sharp from "sharp";
const S=new URL("../../.cache/pixel",import.meta.url).pathname;const SRC=new URL("../../.cache/retratos/",import.meta.url).pathname,DEST=new URL("../../public/artistas/",import.meta.url).pathname;
fs.mkdirSync(S+"/in",{recursive:true});fs.mkdirSync(S+"/out",{recursive:true});
const ids=fs.readdirSync(SRC).filter(f=>f.endsWith(".webp")).map(f=>f.slice(0,-5)).sort();
await Promise.all(ids.map(id=>sharp(SRC+id+".webp").resize(960).png().toFile(`${S}/in/${id}.png`)));
execFileSync("swift",[new URL("faces.swift",import.meta.url).pathname,S+"/in",S+"/out"],{stdio:"ignore"});
const OPT=JSON.parse(fs.readFileSync(new URL("options.json",import.meta.url)));
const F=JSON.parse(fs.readFileSync(S+"/out/faces.json"));
const N=60;

/** Fondo negro: lo que rodea a la figura se rellena y su borde queda en blanco, para que el pelo y la ropa oscuros no se pierdan. */
function onBlack(P){
  const bg=new Uint8Array(N*N),q=[];const add=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N&&!bg[y*N+x]&&!P[y*N+x]){bg[y*N+x]=1;q.push([x,y])}};
  for(let i=0;i<N;i++){add(i,0);if(i<N-4){add(0,i);add(N-1,i)}}
  while(q.length){const[x,y]=q.pop();add(x+1,y);add(x-1,y);add(x,y+1);add(x,y-1)}
  return P.map((v,i)=>{const x=i%N,y=Math.floor(i/N);if(bg[i])return 1;return(x&&bg[i-1])||(x<N-1&&bg[i+1])||(y&&bg[i-N])||(y<N-1&&bg[i+N])?0:v});
}
async function draw(id,o={}){
  if(HAND[id]){const px=await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" shape-rendering="crispEdges"><rect width="60" height="60" fill="#fff"/><g fill="none" stroke="#000" stroke-width="1">${HAND[id]}</g></svg>`)).greyscale().raw().toBuffer();return onBlack(Uint8Array.from(px,(v,i)=>v<80?1:v<200?(i%N+Math.floor(i/N))%2:0))}
  const f=F[id];const W=f.w,H=f.h;
  const b=o.box??f.box??[.3,.2,.4,.3];let lm=o.box?null:f.lm;
  if(o.feat){const{eyes:[l,r_],nose,mouth,e}=o.feat,k=W/H,E=c=>[[c[0]-e,c[1]],[c[0]+e,c[1]]],B=c=>[[c[0]-e*1.2,c[1]-e*1.5*k],[c[0]+e*1.2,c[1]-e*1.6*k]],w=(r_[0]-l[0])*.3;
    lm={leftEye:E(l),rightEye:E(r_),leftBrow:B(l),rightBrow:B(r_),leftPupil:[l],rightPupil:[r_],nose:[[nose[0]-w*.8,nose[1]],[nose[0]+w*.8,nose[1]]],lips:[[mouth[0]-w*1.2,mouth[1]],[mouth[0]+w*1.2,mouth[1]]],inner:[mouth]}}
  const fw=b[2]*W,fh=b[3]*H,side=Math.max(fw,fh)*(o.zoom??2.35),x0=(b[0]+b[2]/2)*W-side/2,y0=(b[1]+b[3]/2)*H-side*(o.up??.47);
  const cut=async(src,bg)=>{const pad=Math.ceil(side);const big=await sharp(src).resize(W,H,{fit:"fill"}).extend({top:pad,bottom:pad,left:pad,right:pad,background:bg}).removeAlpha().toBuffer();
    return sharp(big).extract({left:Math.round(x0+pad),top:Math.round(y0+pad),width:Math.round(side),height:Math.round(side)}).resize(N,N,{kernel:"cubic"}).greyscale().raw().toBuffer()};
  const L=await cut(`${S}/in/${id}.png`,"#fff"),M=await cut(`${S}/out/${id}-mask.png`,"#000");
  // solo la figura principal de la máscara
  {const c=new Int32Array(N*N);let n=0,best=0,bs=0;for(let i=0;i<N*N;i++)if(M[i]>110&&!c[i]){n++;let q=[i],z=0;c[i]=n;while(q.length){const v=q.pop();z++;for(const d of[1,-1,N,-N]){const w=v+d;if(w>=0&&w<N*N&&(Math.abs(d)>1||Math.floor(w/N)===Math.floor(v/N))&&M[w]>110&&!c[w]){c[w]=n;q.push(w)}}}if(z>bs){bs=z;best=n}}for(let i=0;i<N*N;i++)if(c[i]!==best)M[i]=0}
  const g=(p)=>[(p[0]*W-x0)/side*N,(p[1]*H-y0)/side*N];
  const fx=(b[0]*W-x0)/side*N,fy=(b[1]*H-y0)/side*N,FW=fw/side*N,FH=fh/side*N;
  // piel de referencia
  const skin=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(x>fx+FW*.15&&x<fx+FW*.85&&y>fy+FH*.1&&y<fy+FH*.9)skin.push(L[y*N+x]);skin.sort((a,b)=>a-b);
  const inM=[];for(let i=0;i<N*N;i++)if(M[i]>128)inM.push(L[i]);inM.sort((a,b)=>a-b);
  const hi=skin[Math.floor(skin.length*.62)],lo=(inM.length?inM:skin)[Math.floor((inM.length||skin.length)*.03)];
  const T=(x,y)=>(L[y*N+x]-lo)/Math.max(hi-lo,20);
  const P=new Uint8Array(N*N);const set=(x,y,v=1)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)P[y*N+x]=v};
  const inOval=(x,y)=>{const[cx,cy]=g([o.oval[0],o.oval[1]]),rx=o.oval[2]*W/side*N,ry=o.oval[3]*H/side*N;return((x-cx)/rx)**2+((y-cy)/ry)**2<1};
  const m=(x,y)=>x>=0&&x<N&&y<N&&y>=0&&(o.full||(o.oval?inOval(x,y):M[y*N+x]>110));
  const cx0=fx+FW/2,cy0=fy+FH*.38,inFace=(x,y)=>lm&&((x-cx0)/(FW*.5))**2+((y-cy0)/(FH*.5))**2<1;
  const near=(x,y)=>{let a=0,n=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(m(x+i,y+j)){a+=T(x+i,y+j);n++}return a/n};
  const k=o.k??.42,mid=o.mid??.66;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!m(x,y))continue;const t=T(x,y),f=inFace(x,y),kk=f?k*.45:k,mm=f?mid*.92:mid;P[y*N+x]=t<kk?1:t<mm?((x+y)%2):(!f&&near(x,y)-t>.085)?1:0}
  // limpia píxeles sueltos (fuera de la trama)
  const Q=P.slice();for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){let n=0,d=0;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])n+=P[(y+c)*N+x+a];for(const[a,c]of[[1,1],[-1,1],[1,-1],[-1,-1]])d+=P[(y+c)*N+x+a];const v=P[y*N+x];if(v&&n===0&&d<2)Q[y*N+x]=0;if(!v&&n===4&&d>2)Q[y*N+x]=1}P.set(Q);
  if(o.full)P.set(onBlack(P));
  // contorno blanco sobre fondo negro
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(m(x,y)&&(!m(x-1,y)||!m(x+1,y)||(y>0&&!m(x,y-1)))&&x>0&&x<N-1&&!o.full)P[y*N+x]=0;
  for(let i=0;i<N*N;i++)if(!m(i%N,Math.floor(i/N)))P[i]=1;
  if(lm){
    const line=(a,c,v=1)=>{const n=Math.ceil(Math.max(Math.abs(a[0]-c[0]),Math.abs(a[1]-c[1])))||1;for(let i=0;i<=n;i++)set(a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n,v)};
    const poly=(ps,v=1)=>ps.slice(1).forEach((p,i)=>line(ps[i],p,v));
    const G=k=>lm[k].map(g);const bb=ps=>[Math.min(...ps.map(p=>p[0])),Math.min(...ps.map(p=>p[1])),Math.max(...ps.map(p=>p[0])),Math.max(...ps.map(p=>p[1]))];
    for(const s of["left","right"]){const e=bb(G(s+"Eye")),br=G(s+"Brow").sort((a,b)=>a[0]-b[0]);
      const ey=(e[1]+e[3])/2;for(let y=Math.round(e[1])-1;y<=Math.round(e[3])+1;y++)for(let x=Math.round(e[0])-1;x<=Math.round(e[2])+1;x++)set(x,y,0);
      line([e[0],Math.round(ey)-1],[e[2],Math.round(ey)-1]);
      const p=G(s+"Pupil")[0]??[(e[0]+e[2])/2,ey];set(p[0],Math.round(ey));set(p[0]+1,Math.round(ey));set(p[0],Math.round(ey)+1);set(p[0]+1,Math.round(ey)+1);
      const top=[];br.forEach(q=>{if(!top.length||q[0]-top.at(-1)[0]>1.5)top.push(q)});poly(top);}
    const n=G("nose"),nb=bb(n);const ny=Math.round(nb[3]);for(let y=ny-2;y<=ny+1;y++)for(let x=Math.round(nb[0]);x<=nb[2];x++)set(x,y,0);
    line([nb[0]+1,ny],[nb[2]-1,ny]);set(nb[0],ny-1);set(nb[2],ny-1);
    const li=bb(G("lips")),inn=G("inner"),my=Math.round(inn.reduce((s,p)=>s+p[1],0)/inn.length);
    for(let y=my-1;y<=my+2;y++)for(let x=Math.round(li[0]);x<=li[2];x++)set(x,y,0);
    line([li[0],my],[li[2],my]);line([li[0]+(li[2]-li[0])*.3,my+2],[li[0]+(li[2]-li[0])*.7,my+2]);
  }
  return P;
}
// Lo negro queda transparente, para que se vea el fondo de la página; lo claro usa el --fg del sitio
const png=(P)=>sharp(Buffer.from([...P].flatMap(v=>[0xf2,0xf2,0xef,v?0:255])),{raw:{width:N,height:N,channels:4}}).png();

fs.mkdirSync(DEST,{recursive:true});
await Promise.all(ids.map(async(id)=>png(await draw(id,OPT[id])).toFile(DEST+id+".png")));
console.log(ids.length,"retratos");
