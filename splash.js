(function(){
const W=1080,H=1920,c=document.getElementById('spc'),x=c.getContext('2d');
const DUR=5.2;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const p=(t,a,b)=>cl((t-a)/(b-a));
const eo=t=>t===1?1:1-Math.pow(2,-10*t);           // easeOutExpo
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;   // easeInOutCubic
const eoc=t=>1-Math.pow(1-t,3);
const lerp=(a,b,t)=>a+(b-a)*t;
const INK='#111', MID='#8a8a8a', HAIR='#e4e4e4';
const CX=W/2, CY=H/2-40;
const WORD='zolie', FS=230;
let lay=null;
function layout(){
  x.font=`200 ${FS}px Inter`;
  const ws=[...WORD].map(ch=>x.measureText(ch).width);
  const dotW=x.measureText('.').width;
  const total=ws.reduce((a,b)=>a+b,0)+dotW;
  let sx=CX-total/2, xs=[];
  for(const w of ws){xs.push(sx);sx+=w;}
  lay={xs,ws,dotX:sx+dotW*0.5,base:CY+FS*0.36};
}
// symbols: type, target offset from center, rotation
const SYM=[
 {k:'+',dx:-330,dy:-430,r:.0},{k:'o',dx:300,dy:-360,r:0},{k:'x',dx:-280,dy:380,r:0},
 {k:'/',dx:340,dy:420,r:0},{k:'.',dx:0,dy:-560,r:0},{k:'-',dx:-420,dy:20,r:0},{k:'o2',dx:430,dy:-10,r:0},{k:'+2',dx:20,dy:560,r:0}
];
function sym(k,s,a){
  x.save();x.globalAlpha=a;x.strokeStyle=INK;x.fillStyle=INK;x.lineWidth=2.2;x.lineCap='round';
  const r=s*26;
  x.beginPath();
  if(k[0]==='+'){x.moveTo(-r,0);x.lineTo(r,0);x.moveTo(0,-r);x.lineTo(0,r);x.stroke();}
  else if(k==='o'){x.arc(0,0,r*.8,0,Math.PI*2);x.stroke();}
  else if(k==='o2'){x.arc(0,0,r*.45,0,Math.PI*2);x.stroke();}
  else if(k==='x'){const q=r*.7;x.moveTo(-q,-q);x.lineTo(q,q);x.moveTo(q,-q);x.lineTo(-q,q);x.stroke();}
  else if(k==='/'){x.moveTo(-r*.5,r);x.lineTo(r*.5,-r);x.stroke();}
  else if(k==='-'){x.moveTo(-r,0);x.lineTo(r,0);x.stroke();}
  else if(k==='.'){x.arc(0,0,s*7,0,Math.PI*2);x.fill();}
  x.restore();
}
function txt(s,X,Y,font,color,a,track=0,align='center'){
  x.save();x.globalAlpha=a;x.fillStyle=color;x.font=font;x.textBaseline='alphabetic';
  if(track){x.letterSpacing=track+'px';}
  x.textAlign=align;x.fillText(s,X,Y);x.restore();
}
function draw(t){
  if(!lay)layout();
  x.clearRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(0,0,W,H);
  const fadeAll=1-eio(p(t,4.75,5.2));
  // hairline crosshair
  const hl=eo(p(t,.25,1.3))*(1-eio(p(t,1.7,2.4)));
  x.save();x.strokeStyle=HAIR;x.lineWidth=1.5;x.globalAlpha=fadeAll;
  x.beginPath();x.moveTo(CX-W*.5*hl,CY);x.lineTo(CX+W*.5*hl,CY);x.moveTo(CX,CY-H*.5*hl);x.lineTo(CX,CY+H*.5*hl);x.stroke();
  // faint circle ring
  const ring=eo(p(t,.5,1.6))*(1-eio(p(t,1.6,2.3)));
  if(ring>0){x.beginPath();x.arc(CX,CY,lerp(0,460,ring),0,Math.PI*2);x.globalAlpha=ring*.9*fadeAll;x.stroke();}
  x.restore();
  // origin dot
  const od=eo(p(t,0,.45))*(1-p(t,.5,.75));
  if(od>0){x.save();x.translate(CX,CY);sym('.',od*1.4,1);x.restore();}
  // symbols out & in to the period
  const out=eo(p(t,.4,1.35));
  const back=eio(p(t,1.6,2.45));
  const ld=lay?{x:lay.dotX,y:lay.base-12}:{x:CX,y:CY};
  SYM.forEach((S,i)=>{
    const del=i*0.035;
    const o=eo(p(t,.4+del,1.35+del));
    const b=eio(p(t,1.55+del*.6,2.4+del*.6));
    if(o<=0||b>=1)return;
    const px=lerp(lerp(CX,CX+S.dx,o),ld.x,b), py=lerp(lerp(CY,CY+S.dy,o),ld.y,b);
    const rot=(o*0.5+b*1.2)*(i%2?1:-1)*Math.PI*.5;
    x.save();x.translate(px,py);x.rotate(rot);sym(S.k,lerp(1,.25,b)*(.6+.4*o),(1-b*.6)*fadeAll);x.restore();
  });
  // word letters rise
  x.save();x.font=`200 ${FS}px Inter`;
  const clipTop=lay.base-FS*0.95, clipBot=lay.base+FS*0.3;
  x.beginPath();x.rect(0,clipTop,W,clipBot-clipTop);x.clip();
  [...WORD].forEach((ch,i)=>{
    const k=eo(p(t,2.05+i*.08,2.95+i*.08));
    if(k<=0)return;
    x.globalAlpha=fadeAll*cl(k*1.4);x.fillStyle=INK;
    x.fillText(ch,lay.xs[i],lay.base+lerp(FS*1.0,0,k));
  });
  x.restore();
  // period lands
  const pd=eoc(p(t,2.3,2.75));
  if(pd>0){x.save();x.translate(ld.x,ld.y);x.globalAlpha=fadeAll;x.fillStyle=INK;x.beginPath();x.arc(0,0,lerp(3,11,pd),0,Math.PI*2);x.fill();x.restore();}
  // underline hairline
  const ul=eo(p(t,2.9,3.7));
  if(ul>0){x.save();x.strokeStyle='#cfcfcf';x.lineWidth=1.5;x.globalAlpha=fadeAll;const y=lay.base+92,hw=210*ul;x.beginPath();x.moveTo(CX-hw,y);x.lineTo(CX+hw,y);x.stroke();x.restore();}
  // subtitle tracking in
  const st=eo(p(t,3.05,4.1));
  if(st>0) txt('YOUR LITTLE EVERYDAY',CX,lay.base+168,`400 30px Inter`,'#222',st*fadeAll,lerp(26,11,st));
  const it=eo(p(t,3.4,4.3));
  if(it>0) txt('your own space.',CX,lay.base+236+lerp(16,0,it),`italic 400 40px Corm`,MID,it*fadeAll);
  // editorial corner marks
  const cm=eo(p(t,3.2,4.2))*fadeAll;
  if(cm>0){
    txt('Nº 01',96,150,`400 24px Inter`,MID,cm,4,'left');
    txt('PERSONAL PHONE',W-96,150,`400 24px Inter`,MID,cm,4,'right');
    txt('·  +  ○  ×  /',CX,H-170,`300 28px Inter`,'#b5b5b5',cm,10);
    txt('© zolie. 2026',CX,H-112,`400 22px Inter`,'#b5b5b5',cm,3);
  }
}

window.zSplash=function(){return new Promise(res=>{
 let done=false;const fin=()=>{if(done)return;done=true;res()};
 document.getElementById('splash').addEventListener('click',fin,{once:true});
 const go=()=>{layout();const s=performance.now();(function loop(){if(done)return;const t=(performance.now()-s)/1000;draw(Math.min(t,DUR));if(t<DUR)requestAnimationFrame(loop);else fin()})()};
 Promise.race([document.fonts.load('200 100px Inter').then(()=>document.fonts.load('italic 40px Corm')),new Promise(r=>setTimeout(r,1500))]).then(go,go);
})};
})();