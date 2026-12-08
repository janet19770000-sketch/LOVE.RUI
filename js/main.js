
const lines=[snowfall,star,haze,vista,foreground,galaxy,frame].map(fn=>fn.toString()).join('\n').split('function snowfall').pop().split('function frame')[0].split('\n').map(line=>line.slice(0,68)).join('\n')+'\n';
document.querySelector('pre').textContent=lines.repeat(2);

const c=document.querySelector('canvas'),g=c.getContext('2d'),R=Math.random,T=Math.PI*2;
let w,h,s,a=0,b=0,target=0,start=null,last=0;
function resize(){w=innerWidth;h=innerHeight;s=Math.min(h*.30,w*.445);let d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';g.scale(d,d)}
onresize=resize;resize();
let lights=['255,154,32','255,203,84','255,240,181'].map(rgb=>{let z=document.createElement('canvas');z.width=z.height=64;let k=z.getContext('2d'),q=k.createRadialGradient(32,32,0,32,32,32);for(let [r,v] of [[0,1],[.12,1],[.19,.72],[.34,.24],[1,0]])q.addColorStop(r,'rgba('+rgb+','+v+')');k.fillStyle=q;k.fillRect(0,0,64,64);return z});
let pts=Array.from({length:5200},(_,i)=>{let y=R()**.72,l=i<1250,t=l?y*32+R()*.13:R()*T,r=l?.375*y+.012+R()*.014:(.23+.14*((y*7)%1))*(y+.04)*Math.sqrt(R());return [y+(l?R()*.014:0),t,r,l?2:Math.floor(R()*2.25),R()**4*14+3,R()*T,R()**.5]});
let snow=Array.from({length:2450},(_,i)=>[R(),R()*T,R(),R(),R(),i<1650]);
function snowfall(t,front){
for(let [v,u,j,f,k,near] of snow){
let theta=u+t*(.20+.12*(1-j))+a*.45,depth=Math.sin(theta),r=s*.22+Math.max(w*.58,h*.44)*j,y=(v+t*(.018+.024*f))%1;
if((near&&depth>0)!==front)continue;
let x=near?w/2+r*Math.cos(theta):j*w;
x+=9*Math.sin(t*.55+u+y*6);
let Y=y*(h+100)-50+(near?depth*32:0);
let size=near?(.36+k*k*1.32)*(1+.43*depth):.35+.65*f;
g.globalAlpha=(near?.51+.26*depth:.26)*(.84+.16*Math.sin(t*1.6+u));
g.fillStyle='#fffbf4';
if(size>2.1){g.save();g.translate(x,Y);g.rotate(u+t*.28);g.strokeStyle='#fffaf2';g.lineWidth=.72;g.beginPath();for(let i=0;i<6;i++){g.rotate(T/6);g.moveTo(0,0);g.lineTo(0,size*1.6);g.moveTo(-size*.38,size*.76);g.lineTo(0,size*1.12);g.lineTo(size*.38,size*.76)}g.stroke();g.restore()}
else{g.beginPath();g.arc(x,Y,size,0,T);g.fill()}
}}
function star(x,y,r,n){g.beginPath();for(let i=0;i<n*2;i++){let t=i*Math.PI/n,r1=i%2?r*(n==5?.46:.09):r;g.lineTo(x+Math.sin(t)*r1,y-Math.cos(t)*r1)}g.closePath();g.fill()}
const dust=Array.from({length:1450},()=>[R(),R(),R(),R()*T]);
function haze(x,y,rx,ry,alpha,color){
g.save();g.translate(x,y);g.scale(rx,ry);g.globalAlpha=alpha;
let grad=g.createRadialGradient(0,0,0,0,0,1);
for(let [at,f] of [[0,1],[.27,.52],[.65,.12],[1,0]])grad.addColorStop(at,'rgba('+color+','+f+')');
g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()}
function vista(t){
let y=h*.5+s*.525;
haze(w/2,y,s*1.54,s*.117,.31,'255,146,43');
haze(w/2,y,s*.51,s*.04,.45,'255,198,96');
haze(w/2,h*.54,s*.6,s*.73,.125,'234,135,34');
haze(w/2,h*.5-s*.50,s*.31,s*.31,.17+.035*Math.sin(t*2),'255,192,66');
for(let [u,v,k,q] of dust){
let blink=.55+.45*Math.cos(q+t*(.45+k));
if(u<.32){let d=2+k*6;g.globalAlpha=.09+.31*blink;g.drawImage(lights[1],v*w,h*((u*3.125+t*.003)%1),d,d)}
else{
let r=.19+v*v*1.7,angle=q+a*.52,x=w/2+s*r*Math.cos(angle),z=r*Math.sin(angle);
let d=(1.3+6*k**5)*(1+z*.26);g.globalAlpha=(.12+.54*blink)*(1-v*.63);
g.drawImage(lights[k>.8?2:0],x,y+s*(z*.116+(u-.66)*.055),d,d)
}}}
function foreground(t){for(let [u,v,k,q] of dust.slice(0,38)){
let x=w*u+25*Math.cos(q+t*.14),y=(h+100)*((v+t*(.019+.024*k))%1)-50,r=3+12*k**3;
haze(x,y,r,r,.1+.11*k,'255,241,207')}}
const arms=Array.from({length:9300},(_,i)=>{
let r=.105+.93*R()**1.3,noise=()=>R()+R()+R()-1.5;
return [r,(i%3)*T/3-5.8*r+noise()*(i%4?.26:1.35),noise()*(.03+.075*r),R(),R()*T]});
function galaxy(t,front){
let span=Math.min(w*.58,h*.98),tilt=w<h?-.34:-.155;
g.save();g.translate(w*.5,h*.5+s*.22);g.rotate(tilt);
for(let [r,phi,j,k,q] of arms){
let angle=phi+t*(.139+.043*(1-r))+a*.64,z=Math.sin(angle);
if((z>0)!==front)continue;
let x=span*r*Math.cos(angle),y=span*(r*z*.285+j+.016*Math.sin(t*.72+q)),f=.7+.3*Math.sin(t*1.7+q);
let d=(.45+1.15*k**3)*(1+.24*z);
g.globalAlpha=(.28+.64*k)*f*Math.min(1,(1.05-r)*5)*(.2+.8*Math.min(1,Math.abs(x)/(s*.35)));
g.fillStyle=q<2?'#ffcc7c':'#fff6e2';g.fillRect(x,y,d,d);
if(k>.84){let size=d*6;g.drawImage(lights[q<2?1:2],x-size/2,y-size/2,size,size)}
}g.restore()}
function frame(ms){let t=ms*.001,dt=Math.min(.06,t-last);last=t;if(!start)a+=dt*.096;b+=(target-b)*(1-Math.exp(-4*dt));g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';g.fillStyle='#ffe6af';
vista(t);galaxy(t,false);snowfall(t,false);g.fillStyle='#ffe6af';
g.save();g.translate(w/2,h*.5-s*.49);g.scale(s/500,s/500);
for(let i=0;i<650;i++){let u=i*2.4+a,r=190+48*Math.sin(i*23);g.globalAlpha=.22*(1-b);g.drawImage(lights[1],r*Math.cos(u)-5,507+r*.125*Math.sin(u)-5,10,10)}
for(let [y,u,r,k,d,p,v] of pts){let angle=u+a+b*2,z=Math.sin(angle),x=500*r*Math.cos(angle),Y=500*y+z*r*55;x+=(v*490*Math.cos(p+t*.13)-x)*b;Y+=(250+v*410*Math.sin(p+t*.13)-Y)*b;let f=(1+Math.sin(t*2.1+p*13))*.5,D=d*(1+.27*z)*(k==2?1.25:1);g.globalAlpha=(.34+.65*f)*(.68+.3*z);g.drawImage(lights[k],x-D/2,Y-D/2,D,D);if(d>16&&f>.91&&z>.25)star(x,Y,7*f,4)}
g.globalAlpha=1-b;g.drawImage(lights[0],-75,-80,150,150);star(0,-5,26+Math.sin(t*2),5);g.restore();galaxy(t,true);snowfall(t,true);foreground(t);g.globalAlpha=1;requestAnimationFrame(frame)}
c.onpointerdown=e=>{start=[e.clientX,e.clientY,a];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(start)a=start[2]+(e.clientX-start[0])*.012};
c.onpointerup=e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<6){target=1-target}start=null};c.onpointercancel=()=>start=null;
const [intro,desk,mail,card,spark]=['intro','desk','mail','card','spark'].map(id=>document.getElementById(id));
mail.onclick=()=>{mail.disabled=true;desk.classList.add('open');setTimeout(()=>{card.hidden=false;card.focus({preventScroll:true})},930)};
card.onclick=()=>{card.disabled=true;desk.style.opacity='0';setTimeout(()=>{desk.hidden=true;spark.hidden=false;spark.focus({preventScroll:true})},1050)};
spark.onclick=()=>{spark.disabled=true;requestAnimationFrame(frame);intro.style.opacity='0';setTimeout(()=>intro.remove(),1300)}
