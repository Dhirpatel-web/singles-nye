// Character drawing for The Singles' NYE
const Art=(()=>{
const W=1080,H=1920,P={ink:'#17100f',coral:'#EF5B48',pink:'#E23F7C',org:'#F8A03D',cream:'#FFF1DC',gold:'#FFC861',teal:'#1F8A84',navy:'#141A33',plum:'#4A1738'};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3),back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const beat=t=>Math.exp(-((t%0.5)/0.5)*5);
function ell(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fillStyle=f;c.fill()}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function path(c,f,fn){c.beginPath();fn(c);c.closePath();c.fillStyle=f;c.fill()}
function line(c,s,w,fn){c.beginPath();fn(c);c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
const cache={};
function bg(c,key,stops,cx=540,cy=1050,r=1300){if(!cache[key]){const k=createCanvas(W,H),x=k.getContext('2d'),g=x.createRadialGradient(cx,cy,0,cx,cy,r);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));x.fillStyle=g;x.fillRect(0,0,W,H);cache[key]=k}c.drawImage(cache[key],0,0)}
function glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha*=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
// words pop in; line = string, *word* = highlighted
function txt(c,s,x,y,size,t,o={}){const {col=P.cream,hi=P.gold,max=900,stag=.08,font='PB',shadow=true}=o;if(t<0)return;const ws=s.split(' ').map(w=>({h:/\*/.test(w),w:w.replace(/\*/g,'')}));
 c.font=`${size}px ${font}`;let sp=c.measureText(' ').width,tw=ws.reduce((a,w)=>a+c.measureText(w.w).width,0)+sp*(ws.length-1);if(tw>max){size*=max/tw;c.font=`${size}px ${font}`;sp*=max/tw;tw=max}
 let px=x-tw/2;c.textAlign='center';c.textBaseline='middle';ws.forEach((w,i)=>{const ww=c.measureText(w.w).width,k=(t-i*stag)/.28;if(k>0){c.save();c.translate(px+ww/2,y+(1-eo(k))*40);const s=lerp(.6,1,back(k));c.scale(s,s);c.globalAlpha*=cl(k*2.5);if(shadow){c.fillStyle='rgba(0,0,0,.35)';c.fillText(w.w,0,size*.06)}c.fillStyle=w.h?hi:col;c.fillText(w.w,0,0);c.restore()}px+=ww+sp})}
function bokeh(c,t,n,cols,a=.35){for(let i=0;i<n;i++){const x=rnd(i)*W,y=((rnd(i+50)*H-t*30*(.5+rnd(i+9)))%H+H)%H,r=14+rnd(i+20)*50;c.save();c.globalAlpha=a*(.4+.6*Math.abs(Math.sin(t*1.3+i)));ell(c,x,y,r,r,cols[i%cols.length]+'55');c.restore()}}
function lights(c,t,y,on=1){for(let k=0;k<2;k++){const yy=y+k*70;line(c,'#00000066',4,c=>{c.moveTo(-20,yy);c.quadraticCurveTo(270,yy+130,540,yy);c.quadraticCurveTo(810,yy+130,1100,yy)});for(let i=0;i<14;i++){const u=(i+.5)/14,x=u*1120-20,v=(u*2)%1,yb=yy+260*v*(1-v)+8,b=on*(.55+.45*Math.sin(t*6+i*2+k));glow(c,x,yb,46,'#FFC861',.6*b);ell(c,x,yb,9,12,b>.3?'#FFE9B0':'#777')}}}
function confetti(c,t,n,x0=540,y0=900,pow=1){if(t<0)return;const cols=[P.coral,P.pink,P.org,P.gold,P.cream,'#46C2B5'];for(let i=0;i<n;i++){const a=rnd(i)*6.283,v=(500+rnd(i+7)*1300)*pow,d=(1-Math.exp(-2.2*t))/2.2,x=x0+Math.cos(a)*v*d,y=y0+Math.sin(a)*v*d-200*d+260*t*t;c.save();c.translate(x,y);c.rotate(a+t*7*(rnd(i+3)-.5)*2);c.scale(1,Math.cos(t*9+i));c.fillStyle=cols[i%6];const s=10+rnd(i+30)*16;c.fillRect(-s/2,-s/3,s,s*.66);c.restore()}}
function heart(c,x,y,s,f){c.save();c.translate(x,y);c.scale(s,s);path(c,f,c=>{c.moveTo(0,10);c.bezierCurveTo(-14,-2,-10,-14,0,-6);c.bezierCurveTo(10,-14,14,-2,0,10)});c.restore()}
// PEOPLE. origin = head centre, head ~100 radius
const CAST={
 mira:{sk:'#B9774E',hr:'#24140F',hs:'long',top:'#EF5B48',tp:'dress',ear:1,f:1},
 dev:{sk:'#9C6240',hr:'#1C1210',hs:'quiff',top:'#1F8A84',tp:'kurta',beard:1},
 zoya:{sk:'#D29A6C',hr:'#3A1D14',hs:'bob',top:'#E23F7C',tp:'dress',ear:1,f:1},
 kabir:{sk:'#C48A5E',hr:'#20130F',hs:'curly',top:'#F1E2C8',tp:'shirt',glass:1},
 riya:{sk:'#8E5637',hr:'#1A0F0C',hs:'bun',top:'#F8A03D',tp:'dress',ear:1,f:1},
 arjun:{sk:'#B27248',hr:'#191010',hs:'short',top:'#3A2E5C',tp:'blazer'},
 tara:{sk:'#C98C60',hr:'#4A2417',hs:'wavy',top:'#7A3FA0',tp:'dress',glass:1,ear:1,f:1},
 neel:{sk:'#A56A45',hr:'#1F1411',hs:'side',top:'#C4423B',tp:'kurta',beard:.5}};
const dk=(h,k)=>{const n=parseInt(h.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(cl(((n>>s)&255)*k,0,255)).toString(16).padStart(2,'0')).join('')};
function person(c,x,y,s,p,o={}){const {look=0,ly=0,mood='smile',tilt=0,blink=0,hat=0,sil=0}=o;c.save();c.translate(x,y);c.scale(s,s);
 const F=f=>sil||f,sk=F(p.sk),sh=F(dk(p.sk,.8)),hr=F(p.hr),hl=F(dk(p.hr,1.7)),L=look*16;
 c.save();c.translate(0,120);c.rotate(tilt);c.translate(0,-120); // back hair
 if(p.hs=='long')path(c,hr,c=>{c.moveTo(-108,-20);c.bezierCurveTo(-125,-160,125,-160,108,-20);c.bezierCurveTo(125,90,135,190,112,250);c.lineTo(-112,250);c.bezierCurveTo(-135,190,-125,90,-108,-20)});
 if(p.hs=='wavy')path(c,hr,c=>{c.moveTo(-105,-30);c.bezierCurveTo(-120,-160,120,-160,105,-30);c.bezierCurveTo(165,20,110,70,150,120);c.bezierCurveTo(165,180,110,200,90,190);c.lineTo(-90,190);c.bezierCurveTo(-110,200,-165,180,-150,120);c.bezierCurveTo(-110,70,-165,20,-105,-30)});
 if(p.hs=='bob')path(c,hr,c=>{c.moveTo(-112,-20);c.bezierCurveTo(-125,-160,125,-160,112,-20);c.bezierCurveTo(130,50,125,85,100,112);c.lineTo(-100,112);c.bezierCurveTo(-125,85,-130,50,-112,-20)});
 if(p.hs=='bun'){ell(c,0,-132,52,46,hr);ell(c,0,-20,104,108,hr)}
 c.restore();
 // body
 const tc=F(p.top),td=F(dk(p.top,.78)),w=p.f?150:185;
 path(c,sh,c=>{c.moveTo(-36,60);c.lineTo(36,60);c.lineTo(44,170);c.lineTo(-44,170)});
 path(c,tc,c=>{c.moveTo(-50,136);c.bezierCurveTo(-w*.8,155,-w,185,-w-8,270);c.lineTo(-w-30,900);c.lineTo(w+30,900);c.lineTo(w+8,270);c.bezierCurveTo(w,185,w*.8,155,50,136);c.quadraticCurveTo(0,p.f?200:176,-50,136)});
 line(c,td,5,c=>{c.moveTo(-w+34,300);c.lineTo(-w+26,560);c.moveTo(w-34,300);c.lineTo(w-26,560)});
 if(p.tp=='dress')path(c,sk,c=>{c.moveTo(-50,134);c.lineTo(50,134);c.quadraticCurveTo(48,205,0,238);c.quadraticCurveTo(-48,205,-50,134)}),path(c,sh,c=>{c.moveTo(-36,120);c.lineTo(36,120);c.quadraticCurveTo(10,165,-36,120)}),!sil&&(line(c,P.gold,4,c=>{c.moveTo(-46,140);c.quadraticCurveTo(0,215,46,140)}),ell(c,0,182,8,8,P.gold));
 if(p.tp=='kurta'){rr(c,-58,122,116,34,12,td);rr(c,-15,150,30,190,8,td);if(!sil)for(let i=0;i<4;i++)ell(c,0,182+i*42,6,6,P.gold)}
 if(p.tp=='shirt'){path(c,td,c=>{c.moveTo(-54,130);c.lineTo(0,186);c.lineTo(-52,214);c.lineTo(-78,146)});path(c,td,c=>{c.moveTo(54,130);c.lineTo(0,186);c.lineTo(52,214);c.lineTo(78,146)});line(c,td,4,c=>{c.moveTo(0,190);c.lineTo(0,600)})}
 if(p.tp=='blazer'){path(c,F('#F3EADB'),c=>{c.moveTo(-50,134);c.lineTo(50,134);c.lineTo(0,360)});path(c,td,c=>{c.moveTo(-50,132);c.lineTo(-92,160);c.lineTo(-74,240);c.lineTo(0,380)});path(c,td,c=>{c.moveTo(50,132);c.lineTo(92,160);c.lineTo(74,240);c.lineTo(0,380)})}
 // head
 c.save();c.translate(0,120);c.rotate(tilt);c.translate(0,-120);
 ell(c,-94+L*.3,8,17,24,sh);ell(c,94+L*.3,8,17,24,sh);
 path(c,sk,c=>{c.moveTo(-93,-20);c.bezierCurveTo(-96,-128,96,-128,93,-20);c.bezierCurveTo(94,58,52,106,0,108);c.bezierCurveTo(-52,106,-94,58,-93,-20)});
 if(p.beard){c.save();c.globalAlpha*=p.beard==1?1:.45;path(c,hr,c=>{c.moveTo(-93,-5);c.bezierCurveTo(-94,64,-54,114,0,116);c.bezierCurveTo(54,114,94,64,93,-5);c.bezierCurveTo(84,30,62,30,40+L,28);c.quadraticCurveTo(L,16,-40+L,28);c.bezierCurveTo(-62,30,-84,30,-93,-5)});c.restore()}
 if(!sil){
  const ex=35,ey=-10+ly*4;
  for(const d of[-1,1]){const X=d*ex+L*1.2;c.save();if(blink||mood=='laugh'){line(c,'#1a0f0c',7,c=>{mood=='laugh'?(c.moveTo(X-15,ey+5),c.quadraticCurveTo(X,ey-15,X+15,ey+5)):(c.moveTo(X-15,ey),c.quadraticCurveTo(X,ey+9,X+15,ey))})}
   else{ell(c,X,ey,17,mood=='dead'?13:18,'#FFFBF4');ell(c,X+look*7,ey+ly*5+(mood=='dead'?1:0),10,mood=='dead'?10:12,'#1a0f0c');ell(c,X+look*7+4,ey+ly*5-5,3.4,3.4,'#fff');if(mood=='dead'){c.fillStyle=sk;c.fillRect(X-20,ey-21,40,14);line(c,'#1a0f0c',5,c=>{c.moveTo(X-17,ey-7);c.lineTo(X+17,ey-7)})}else line(c,'#1a0f0c',p.f?7:4,c=>{c.moveTo(X-18,ey-6);c.quadraticCurveTo(X,ey-25,X+18,ey-6);if(p.f){c.moveTo(X+d*17,ey-7);c.lineTo(X+d*25,ey-15)}})}
   const by=ey-(mood=='dead'?30:mood=='wow'?47:39);line(c,hr,p.f?7:10,c=>{c.moveTo(X-19,by+(mood=='dead'?0:d<0?5:2));c.quadraticCurveTo(X,by-(mood=='dead'?0:8),X+19,by+(mood=='dead'?0:d<0?2:5))});
   if(mood!='dead')ell(c,d*56+L,32,17,10,'#EF5B4844');c.restore()}
  line(c,sh,6,c=>{c.moveTo(L*1.5+2,2);c.quadraticCurveTo(L*1.9+(look<0?-12:12),24,L*1.5-4,26)});
  const m=L*1.25;
  if(mood=='smile')line(c,'#6b1f1c',7,c=>{c.moveTo(m-24,52);c.quadraticCurveTo(m,74,m+24,52)});
  if(mood=='dead')line(c,'#6b1f1c',7,c=>{c.moveTo(m-18,60);c.lineTo(m+18,60)});
  if(mood=='laugh'||mood=='grin'){path(c,'#6b1f1c',c=>{c.moveTo(m-30,46);c.quadraticCurveTo(m,54,m+30,46);c.quadraticCurveTo(m+22,88,m,88);c.quadraticCurveTo(m-22,88,m-30,46)});path(c,'#fff',c=>{c.moveTo(m-26,48);c.quadraticCurveTo(m,56,m+26,48);c.quadraticCurveTo(m,68,m-26,48)})}
  if(mood=='wow')ell(c,m,62,12,15,'#6b1f1c');
  if(mood=='talk'){const k=o.mouth||0;ell(c,m,58,17,5+12*k,'#6b1f1c')}
  if(p.glass)for(const d of[-1,1])line(c,'#2a1a16',6,c=>{const X=d*ex+L*1.2;c.roundRect(X-29,ey-25,58,50,20);if(d>0){c.moveTo(X-29,ey);c.lineTo(X-41,ey)}});
  if(p.ear)for(const d of[-1,1]){ell(c,d*94+L*.3,40,8,8,P.gold);ell(c,d*94+L*.3,58,6,11,P.gold)}}
 // front hair
 const h={long:c=>{c.moveTo(-104,40);c.bezierCurveTo(-125,-150,125,-150,104,40);c.bezierCurveTo(96,-30,60,-60,10+L,-86);c.bezierCurveTo(-40,-60,-92,-40,-104,40)},
 bob:c=>{c.moveTo(-110,60);c.bezierCurveTo(-125,-155,125,-155,110,60);c.bezierCurveTo(100,0,96,-30,88,-46);c.quadraticCurveTo(0,-34,-88,-46);c.bezierCurveTo(-96,-30,-100,0,-110,60)},
 bun:c=>{c.moveTo(-98,0);c.bezierCurveTo(-110,-140,110,-140,98,0);c.bezierCurveTo(80,-60,40,-78,0,-80);c.bezierCurveTo(-40,-78,-80,-60,-98,0)},
 short:c=>{c.moveTo(-97,-6);c.bezierCurveTo(-110,-135,110,-135,97,-6);c.lineTo(86,-44);c.quadraticCurveTo(0,-76,-86,-44)},
 quiff:c=>{c.moveTo(-97,-4);c.bezierCurveTo(-112,-90,-84,-128,-30,-128);c.bezierCurveTo(20,-172,118,-138,97,-4);c.lineTo(84,-50);c.quadraticCurveTo(30,-60,-20,-74);c.quadraticCurveTo(-70,-62,-84,-44)},
 side:c=>{c.moveTo(-97,0);c.bezierCurveTo(-120,-140,100,-150,97,-4);c.lineTo(84,-52);c.quadraticCurveTo(20,-40,-46,-84);c.quadraticCurveTo(-80,-60,-97,0)}};
 h.wavy=h.long;if(p.hs=='curly'){for(let i=0;i<11;i++){const a=Math.PI*(1.02+i*.096);ell(c,Math.cos(a)*88,-26+Math.sin(a)*78,34,34,hr)}ell(c,0,-86,70,34,hr)}else path(c,hr,h[p.hs]);
 if(!sil)line(c,hl,5,c=>{c.moveTo(-58,-88);c.quadraticCurveTo(-36,-108,-6,-112)});
 if(hat){c.save();c.translate(10,-104);c.rotate(.22);path(c,P.pink,c=>{c.moveTo(-48,6);c.lineTo(48,6);c.lineTo(0,-116)});c.beginPath();c.moveTo(-48,6);c.lineTo(48,6);c.lineTo(0,-116);c.closePath();c.clip();for(let i=0;i<4;i++)line(c,P.gold,10,c=>{c.moveTo(-60,-6-i*36);c.lineTo(60,-30-i*36)});c.restore();ell(c,38,-216,16,16,P.gold)}
 c.restore();c.restore()}
function bubble(c,s,x,y,k,dir,col=P.cream,ink=P.ink,size=50){if(k<=0)return;c.save();c.translate(x,y);const q=back(k/.25);c.scale(q,q);c.font=`${size}px PB`;const w=c.measureText(s).width+80;rr(c,-w/2,-60,w,120,50,col);path(c,col,c=>{c.moveTo(dir*30,40);c.lineTo(dir*90,40);c.lineTo(dir*96,100)});c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()}
function mock(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);line(c,P.coral,14,c=>{c.moveTo(20,120);c.lineTo(70,-215);c.lineTo(120,-235)});path(c,'#ffffff33',c=>{c.moveTo(-92,-160);c.lineTo(92,-160);c.lineTo(70,170);c.lineTo(-70,170)});const g=c.createLinearGradient(0,-110,0,160);g.addColorStop(0,col);g.addColorStop(1,'#FFD27A');path(c,g,c=>{c.moveTo(-86,-110);c.lineTo(86,-110);c.lineTo(67,158);c.lineTo(-67,158)});for(const[a,b,r]of[[-34,-60,.3],[28,-30,-.2],[-18,30,.6]]){c.save();c.translate(a,b);c.rotate(r);rr(c,-26,-26,52,52,10,'#ffffff55');c.restore()}ell(c,-84,-160,50,50,'#4F9A3A');ell(c,-84,-160,41,41,'#DDF0A8');for(let i=0;i<6;i++)line(c,'#7DB956',5,c=>{c.moveTo(-84,-160);c.lineTo(-84+Math.cos(i*1.047)*36,-160+Math.sin(i*1.047)*36)});ell(c,20,-178,34,16,'#3E9A4B',-.6);ell(c,-12,-184,30,14,'#5DBB63',.6);line(c,'#ffffff66',8,c=>{c.moveTo(-66,-90);c.lineTo(-54,120)});c.restore()}
return {P,CAST,cl,lerp,eo,back,ell,rr,path,line,confetti,heart,person,bubble,mock}})();
