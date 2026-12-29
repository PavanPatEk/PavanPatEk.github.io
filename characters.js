// Runaway and Officer Nimbus, drawn the same way as in the game
window.Crew = (() => {
let time = 0; const dog = { woof: 0 }, calm = false;
const INK='#1d1420',FUR='#a08a7c',DARK='#4a372f',HAT='#4da3e0',SHELL='#4f9e4a',PALE='#fff1d6';
const SKY=[['#0a1738','#122c5c','#1f4c86','#1a3b6c','#0e2247'],['#081330','#0f2650','#1c4478','#173462','#0c1d3f'],['#0c1c44','#16346a','#285a97','#1f447a','#112850']];
const mix=(a,b,t)=>{const n=[a,b].map(s=>parseInt(s.slice(1),16));return'#'+[16,8,0].map(k=>Math.round((n[0]>>k&255)*(1-t)+(n[1]>>k&255)*t).toString(16).padStart(2,'0')).join('')};
function ell(c,x,y,a,b,f,r=0,line=1.6){c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fillStyle=f;c.fill();if(line){c.strokeStyle=INK;c.lineWidth=line;c.stroke()}}
function limb(c,x,y,mx,my,x2,y2,w,f){c.lineCap=c.lineJoin='round';for(const[s,k]of[[INK,w+3],[f,w]]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,x2,y2);c.strokeStyle=s;c.lineWidth=k;c.stroke()}}
function box(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function head(c,mood='run'){
  const ear=(x,y,t)=>{c.save();c.translate(x,y);c.rotate(t);c.beginPath();c.moveTo(-7,4);c.quadraticCurveTo(-9.5,-11,-1.5,-14);c.quadraticCurveTo(8,-12,7,4);c.closePath();c.fillStyle=FUR;c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.lineJoin='round';c.stroke();c.beginPath();c.moveTo(-3.8,3);c.quadraticCurveTo(-5.5,-7,-1,-9.5);c.quadraticCurveTo(4.5,-7,3.8,3);c.closePath();c.fillStyle=DARK;c.fill();c.restore()};
  ear(14,-17,.42);
  // face with cheek fluff
  c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(0,-20,17,-10);c.lineTo(20,-2);c.lineTo(25,1);c.lineTo(22,5);c.quadraticCurveTo(14,17,0,16.5);c.quadraticCurveTo(-11,15,-17,10);c.lineTo(-22,8);c.lineTo(-19,4);c.lineTo(-23,1);c.lineTo(-18,-2);c.closePath();
  c.fillStyle=FUR;c.fill();c.strokeStyle=INK;c.lineWidth=3.2;c.lineJoin='round';c.stroke();
  c.save();c.clip();c.fillStyle=FUR;c.fillRect(-30,-30,60,60);
  // cream muzzle, then one dark mask around both eyes, then the snout on top
  ell(c,9,11,15,8.5,PALE,-.1,0);
  c.beginPath();c.moveTo(-14,3.5);c.quadraticCurveTo(-10,-7.5,1,-7.8);c.quadraticCurveTo(7,-7.6,9.5,-4.6);c.quadraticCurveTo(12,-9,17,-13);c.lineTo(30,-13);c.lineTo(30,5);c.quadraticCurveTo(22,4,15,7.5);c.lineTo(7,7);c.quadraticCurveTo(-4,11,-14,3.5);c.closePath();c.fillStyle=DARK;c.fill();
  ell(c,12,8.6,8.2,5.6,PALE,-.06,0);
  if(mood==='hurt'){c.strokeStyle=PALE;c.lineWidth=2;c.lineCap='round';c.beginPath();for(const x of[1.5,16]){c.moveTo(x-3,-3);c.lineTo(x+3,3);c.moveTo(x+3,-3);c.lineTo(x-3,3)}c.stroke()}
  else{ell(c,2,0,4.2,4.8,'#fff',0,0);ell(c,15.8,-.4,3.1,4.3,'#fff',0,0);ell(c,3.3,.3,2.6,3.3,INK,0,0);ell(c,16.7,0,2,3,INK,0,0);ell(c,4.1,-1.2,.9,.9,'#fff',0,0);ell(c,17.2,-1.3,.7,.7,'#fff',0,0)}
  c.restore();ell(c,15.5,4.4,3.4,2.6,INK,0,0);
  c.beginPath();c.moveTo(4,8.5);c.quadraticCurveTo(10,13.5,16,8.5);c.strokeStyle=INK;c.lineWidth=1.5;c.lineCap='round';c.stroke();
  // blue beanie, with both ears through it
  ell(c,-2,-32,6,5.6,PALE);
  c.beginPath();c.moveTo(-16,-10);c.bezierCurveTo(-18,-25,-8,-30,1,-29);c.bezierCurveTo(12,-28,18,-20,17.5,-11);c.quadraticCurveTo(1,-19,-16,-10);c.closePath();c.fillStyle=HAT;c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.stroke();
  c.beginPath();c.moveTo(-1,-18);c.quadraticCurveTo(-2,-24,-1,-28.5);c.moveTo(8,-17);c.quadraticCurveTo(9,-23,5,-28);c.strokeStyle='#2f7fc0';c.lineWidth=1.5;c.stroke();
  ear(-12,-18,-.42);
  for(const[k,w]of[[INK,8.6],['#8ccdf5',5.6]]){c.beginPath();c.moveTo(-16,-8.5);c.quadraticCurveTo(1,-17,18,-9);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
  c.beginPath();for(let i=0;i<7;i++){const t=(i+.5)/7,x=-16*(1-t)**2+2*t*(1-t)+18*t*t,y=-8.5*(1-t)**2-34*t*(1-t)-9*t*t;c.moveTo(x,y-2);c.lineTo(x,y+2)}c.strokeStyle=HAT;c.lineWidth=1.3;c.stroke();
}
// turtle shell: dome bulges toward -y, flat rim along y=0, centred on x=0
function shell(c,w,h){
  c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w*1.02,-h*1.28,w*1.02,-h*1.28,w,0);c.closePath();c.fillStyle=SHELL;c.fill();
  c.save();c.clip();c.fillStyle='#74bf5f';for(const[x,y,q]of[[0,-.58,.3],[-.62,-.36,.23],[.62,-.36,.23]]){c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(x*w+Math.cos(a)*q*w,y*h+Math.sin(a)*q*w)}c.closePath();c.fill();c.strokeStyle='#2f6b38';c.lineWidth=1.3;c.stroke()}
  c.beginPath();for(const[a,b,d,e]of[[-.3,-.58,-.45,-.5],[.3,-.58,.45,-.5],[-.15,-.28,-.2,0],[.15,-.28,.2,0]]){c.moveTo(a*w,b*h);c.lineTo(d*w,e*h)}c.stroke();c.restore();
  c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w*1.02,-h*1.28,w*1.02,-h*1.28,w,0);c.strokeStyle=INK;c.lineWidth=1.7;c.stroke();
  c.lineCap='round';for(const[k,q]of[[INK,6.4],['#e8d38a',3.6]]){c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(0,2.5,w,0);c.strokeStyle=k;c.lineWidth=q;c.stroke()}
}
function tail(c,pts){pts.forEach(([x,y,r])=>ell(c,x,y,r+1.6,r+1.6,INK,0,0));pts.forEach(([x,y,r],i)=>ell(c,x,y,r,r,((pts.length-1-i)/3|0)%2?FUR:DARK,0,0))}
function runaway(c,s){
  const a=s.run,w=calm?0:Math.sin(time*9)*3,S1=Math.sin,paw=(x,y,q=4.3)=>ell(c,x,y,q,q*.92,DARK,0,1.5);
  c.save();c.scale(1.07,1.07);
  if(s.low){
    tail(c,[...Array(15)].map((_,k)=>{const i=k*8/14;return[-20-i*4.6,-12-i*1.5+w*i/9,9-Math.abs(i-4)*.95]}));
    limb(c,-12,-7,-20,-5,-27,-4,7,FUR);ell(c,-29,-4,5,3.6,DARK,0,1.5);
    ell(c,-4,-11,19,9.5,FUR,.05);ell(c,2,-6.5,13,4.5,PALE,0,0);c.save();c.translate(-7,-12);c.rotate(.05);shell(c,20,18);c.restore();
    limb(c,6,-7,18,-3,30,-4,6.5,FUR);paw(33,-4,3.8);
    c.save();c.translate(15,-15);c.scale(.68,.68);head(c);c.restore();c.restore();return;
  }
  const air=s.air,bob=air?0:Math.abs(S1(a))*3;
  const leg=(ph,x0,far)=>{const x=air?(far?-12:15):S1(a+ph)*14+1,y=air?(air<0?-6:-3):-3.5-Math.max(0,Math.cos(a+ph))*9;limb(c,x0,-14,x*.5+x0+(x>0?4:-1),-10,x,y+bob-2,8,far?'#7d6a60':FUR);ell(c,x+3,y+bob,6,3.7,far?'#2c2028':DARK,x<-4&&!air?.5:0,1.5)};
  // hands pump opposite the legs
  const arm=(ph,x0,far)=>{const q=S1(a+ph),x=air?(far?20:15):x0+8+q*11,y=air?(air<0?-43:-34):-25-q*6-Math.abs(q)*2;limb(c,x0,-35,x0+(q<0&&!air?-7:3),-24,x,y,6.4,far?'#7d6a60':FUR);paw(x+2,y-.5)};
  c.translate(0,-bob);
  tail(c,[...Array(15)].map((_,k)=>{const i=k*9/14;return[-13-i*4.6,-19-S1(i/9*2.1)*(air<0?-6:16)-i*.8+w*i/9,10.6-Math.abs(i-4.5)*1.05]}));
  arm(0,9,1);leg(Math.PI,-2,1);leg(0,3,0);
  ell(c,0,-27,15.5,16.5,FUR);ell(c,7.5,-24,7,11.5,PALE,0,0);
  c.save();c.translate(-7,-28);c.rotate(-1.72);shell(c,19,23);c.restore();
  limb(c,-4,-40,6,-40,10,-33,2.6,'#a06a3c');
  arm(Math.PI,-1,0);
  c.translate(7,-52+(air?0:S1(a*2)*.6));head(c,s.hurt?'hurt':'run');c.restore();
}
function nimbus(c,a,air){
  // the same Nimbus as on his own website, plus his police hat and star
  const K='#2b1810',TAN='#d9853f',DEEP='#b56a2e',W2='#fff3df',BLUE='#5fb4e0',s=Math.sin,woof=dog.woof>0;
  const el=(x,y,w,h,f,r=0,line=2.2)=>{c.beginPath();c.ellipse(x,y,w,h,r,0,7);if(line){c.strokeStyle=K;c.lineWidth=line*2;c.stroke()}c.fillStyle=f;c.fill()};
  const lb=(x,y,X,Y,w,f,sock)=>{c.lineCap='round';for(const[q,k]of[[K,w+4],[f,w]]){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=q;c.lineWidth=k;c.stroke()}if(sock){c.beginPath();c.moveTo(x+(X-x)*.55,y+(Y-y)*.55);c.lineTo(X,Y);c.strokeStyle=W2;c.lineWidth=w;c.stroke()}};
  const leg=(x,ph,f)=>{const k=air?(x>0?13:-13):s(a+ph)*11;lb(x,-15,x+k,(air?-6:-5)-Math.max(0,Math.cos(a+ph))*6,8.5,f,1)};
  c.save();c.scale(.88,.88);c.translate(0,-(air?0:Math.abs(s(a))*3));
  leg(-19,2.6,DEEP);leg(17,.6,DEEP);
  // big bushy tail with a white tip
  const wag=s(time*16)*.13,T=[...Array(15)].map((_,i)=>{const q=i/14,g=-1.2-q*3.5+wag*q*2,r=15-q*2;return[-36+Math.cos(g)*r-q*2,-48+s(g)*r+(1-q)*5,8+s(Math.min(1,q*1.5)*Math.PI*.8)*5.5-q*1.6]});
  lb(-27,-30,-32,-43,11,TAN);T.forEach(p=>el(p[0],p[1],p[2],p[2],TAN));T.forEach((p,i)=>el(p[0],p[1],p[2],p[2],i>10?W2:TAN,0,0));
  el(0,-26,33,15,TAN);c.save();c.beginPath();c.ellipse(0,-26,33,15,0,0,7);c.clip();el(2,-12,28,7,W2,0,0);el(31,-25,15,20,W2,0,0);
  c.strokeStyle=BLUE;c.lineWidth=6;c.lineCap='butt';c.beginPath();c.moveTo(9,-44);c.quadraticCurveTo(14,-26,10,-8);c.moveTo(12,-31);c.lineTo(34,-27);c.stroke();c.restore();
  leg(-15,0,TAN);leg(21,3.4,TAN);
  c.save();c.translate(30,-46+(air?-2:s(a*2)*.8));
  c.lineJoin='round';for(const[x,r]of[[-12,-.36],[10,.36]]){c.save();c.translate(x,-11);c.rotate(r);for(const[k,f]of[[1,TAN],[.55,'#f2a9a0']]){c.beginPath();c.moveTo(-8*k,3);c.quadraticCurveTo(-9*k,-15*k,-1,-25*k);c.quadraticCurveTo(9*k,-14*k,8*k,3);c.closePath();if(k===1){c.strokeStyle=K;c.lineWidth=4.4;c.stroke()}c.fillStyle=f;c.fill()}c.restore()}
  el(0,0,18,16,TAN);
  c.save();c.beginPath();c.ellipse(0,0,18,16,0,0,7);c.clip();c.fillStyle=W2;c.beginPath();c.moveTo(3,-17);c.quadraticCurveTo(9,-17,8,-9);c.quadraticCurveTo(8,-2,22,1);c.lineTo(22,20);c.lineTo(-6,20);c.quadraticCurveTo(-4,6,1,0);c.quadraticCurveTo(5,-8,3,-17);c.fill();c.restore();
  el(11,12,woof?7:6,woof?7:5,K,0,0);el(12,14.5,3.6,woof?5.4:4.2,'#ff7f8d',.15,0);
  el(14,5.6,10.5,6,W2,.05);el(22,2,4,3.2,K,0,0);el(9,5,9,5.4,W2,0,0);
  for(const[x,w]of[[-1,3.2],[11.5,2.7]]){el(x,-4.6,w,4,K,0,0);el(x+.9,-6.1,1.2,1.2,'#fff',0,0)}
  // police hat
  c.beginPath();c.moveTo(-12,-12);c.quadraticCurveTo(-17,-27,0,-28);c.quadraticCurveTo(19,-28,15,-12);c.closePath();c.strokeStyle=K;c.lineWidth=4.4;c.stroke();c.fillStyle='#2f3f5c';c.fill();
  el(5,-12,14.5,2.6,'#1c2740',-.03,1.8);el(4,-20,3.6,3.8,'#ffcf5c',0,1.4);
  c.restore();
  // police star on a necklace
  c.beginPath();c.moveTo(15,-35);c.quadraticCurveTo(22,-24,37,-31);c.lineCap='round';c.strokeStyle=K;c.lineWidth=6.4;c.stroke();c.strokeStyle='#2f3f5c';c.lineWidth=3;c.stroke();
  c.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5,z=i%2?3.6:8;c.lineTo(27+s(q)*z,-20-Math.cos(q)*z)}c.closePath();c.lineJoin='round';c.strokeStyle=K;c.lineWidth=3.6;c.stroke();c.fillStyle='#ffcf5c';c.fill();
  c.restore();
}
function squirrel(c){
  const f=Math.sin(time*14)*2,RED='#b5623a';
  c.scale(1.2,1.2);limb(c,15,1,28,2,33,-9+f,9,'#d08a55');
  c.beginPath();c.moveTo(-15,-14+f);c.quadraticCurveTo(0,-8,18,-14-f);c.quadraticCurveTo(12,1,19,14+f);c.quadraticCurveTo(0,9,-14,14-f);c.quadraticCurveTo(-9,0,-14,-9+f);c.closePath();c.fillStyle='#e9b98c';c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.lineJoin='round';c.stroke();
  ell(c,1,0,14,6.5,RED);ell(c,-10,-8,3,4.5,RED,-.3);ell(c,-14,-2,8,7,RED);ell(c,-18,1,4,3.4,'#ffe6c7',0,0);
  ell(c,-16,-4,2.8,3.1,'#fff',0,0);ell(c,-17,-3.8,1.5,1.9,INK,0,0);ell(c,-21.5,0,1.7,1.5,INK,0,0);
  c.lineWidth=1.8;c.beginPath();c.moveTo(-20,-8.5);c.lineTo(-13,-6.5);c.stroke();
}
function doughnut(c,x,y){ell(c,x,y,10,10,'#d99a55');ell(c,x,y-.5,8.4,8,'#ff9fb0',0,0);ell(c,x,y,3.2,3.2,INK,0,0);c.fillStyle=PALE;for(const[a,b]of[[-5,-3],[4,-5],[5,3],[-3,5]])c.fillRect(x+a,y+b,2.4,1.6)}

return { runaway, nimbus, doughnut, tick(t, woof = 0) { time = t; dog.woof = woof; } };
})();
