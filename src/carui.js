// ---------- 車の画面: 「乗る」ボタン、運転席の視点、地図の印、駐禁の紙、エンジンの音 ----------
const CU={on:false,s:'',fr:'',inn:false,cy:0,eng:null,pt:0,pull:0};
const carMe=()=>!!(G&&G.me&&G.me.car);
// 乗る/おりる (対戦では審判の返事を待つ)
function carPress(){if(!G||G.spec||state!='play')return;const c=G.car,m=G.me;if(!c)return;if(G.vs){G.carAsk();return}if(!G.rideKey(m)&&c.lock>0&&G.rideNear(m))say(`車輪止めが付いている。あと${Math.ceil(c.lock)}秒`,1.6)}
{const b=$('bcar');b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();carPress()});b.addEventListener('click',e=>{if(e.detail===0)carPress();b.blur()});b.addEventListener('contextmenu',e=>e.preventDefault())}
addEventListener('keydown',e=>{if(e.code!='KeyR'||e.repeat||e.metaKey||e.ctrlKey||e.altKey||vsMenuOn||state!='play')return;carPress();e.preventDefault()});
// 乗っているあいだの入力。一人称では、画面ではなく車の向きを基準にする (見まわしても曲がらない)
function carInput(i){if(!carMe())return walkInput(i);if(!fpOn())return i;const s=Math.sin(cam.yaw),c=Math.cos(cam.yaw),f=i.x*s+i.z*c,r=-i.x*c+i.z*s+(key.tr?1:0)-(key.tl?1:0),y=G.car.yaw,S1=Math.sin(y),C1=Math.cos(y),l=Math.max(1,Math.hypot(f,r));i.x=(f*S1-r*C1)/l;i.z=(f*C1+r*S1)/l;return i}
// 毎こま: ボタンと燃料の輪
function carHud(){const c=G.car,m=G.me,b=$('bcar');if(!c||G.spec)return;const on=!!m.car,near=!on&&state=='play'&&!bigOn&&!c.by&&!m.ice&&!m.conv&&!m.lift&&!(m.f>0)&&G.rideNear(m,.15),lk=near&&c.lock>0;
 const s=on?'on':near?lk?'lk'+Math.ceil(c.lock):'nr':'';if(s!=CU.s){CU.s=s;b.hidden=!s||state!='play';if(s){put('cart',on?'おりる':lk?'車輪止め':'乗る');put('carn',lk?`あと${Math.ceil(c.lock)}秒`:touchy?'':'R');b.classList.toggle('lk',lk);b.setAttribute('aria-label',on?'車からおりる':lk?'車輪止めで動かせない':'車に乗る')}}
 const fr=on||near&&!lk?(G.mode=='walk'?1:c.fuel).toFixed(2):'0';if(fr!=CU.fr){CU.fr=fr;b.style.setProperty('--fu',fr);b.classList.toggle('low',+fr<.2)}
 if(on!=CU.on){CU.on=on;$('hud').classList.toggle('ride',on);dashB=false;key.bk=false;FP.bk=false;cam.cut=true;cam.yaw=on?c.yaw:cam.yaw;cam.pitch=fpOn()?(on?.05:0):.24;lastLook=0;if(on)put('keys','アクセル W　まがる A D　バック S　おりる R　視点 V　地図 T　休けい P');else fpView()}}
// 乗っているあいだのカメラ
function carCamera(dt){const c=G.car,m=G.me,n=S.nav,port=innerHeight>innerWidth,cut=cam.cut,ease=k=>cut?1:Math.min(1,dt*k),q=calm?0:cam.shake*=Math.exp(-dt*4),yaw=c.yaw;
 if(cut)CU.cy=yaw;const dy=angd(yaw,CU.cy);CU.cy=yaw;const idle=clock-lastLook>.9&&!lookP;cam.ik=null;cam.b=-1;cam.in=false;cam.by=c.y;cam.bx=cam.bz=null;cam.d=null;
 if(fpOn()){cam.yaw+=dy;if(idle){cam.yaw+=angd(yaw,cam.yaw)*ease(4);cam.pitch+=(.05-cam.pitch)*ease(3)}
  const p=rideAt(c,-.05,.36),a=cam.yaw,k=Math.cos(cam.pitch),y=c.y+1.24+Math.sin(clock*61)*q*.03;cam.eye=[p[0],y,p[1]];cam.tgt=[p[0]+Math.sin(a)*k*2,y-Math.sin(cam.pitch)*2,p[1]+Math.cos(a)*k*2];cam.near=.1;
  if(Math.abs(angd(a,FP.sy))>.18){S.q=0;FP.sy=a}const as=innerWidth/innerHeight,f=as>=1.4?66:as>=1?70:mix(88,76,clamp((as-.46)/.4,0,1));cam.fov=cut?f:mix(cam.fov,f,ease(7));return}
 if(idle&&state=='play'){const w=c.v<-.5&&c.rv?yaw:yaw;cam.yaw+=angd(w,cam.yaw)*ease(Math.abs(c.v)>1?2.6:1.2);cam.pitch+=(.26-cam.pitch)*ease(1)}
 let D=(port?8.4:7)+Math.abs(c.v)*.09;const s=Math.sin(cam.yaw),k=Math.cos(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);let free=D;for(let t=1.2;t<=D;t+=.2)if(n.wd(c.x-s*cp*t,c.z-k*cp*t,0)<.3){free=Math.max(2.2,t-.25);break}
 cam.cd=cut||cam.cd==null?free:mix(cam.cd,free,Math.min(1,dt*(free<cam.cd?14:3)));D=cam.cd;const up=(1-ss(2.5,5.5,D))*1.5,ov=n.ov(c.x,c.z),sx=Math.sin(clock*47)*q*.12;
 const e=cam.eye=[c.x-s*cp*D+sx,0,c.z-k*cp*D];for(let j=0;j<12&&n.wd(e[0],e[2],0)<.25;j++){e[0]=mix(e[0],c.x,.15);e[2]=mix(e[2],c.z,.15)}
 const ey=c.y+1.5+up+sp*D;e[1]=Math.max(n.y(e[0],e[2],0)+.6,ov?Math.min(ey,ov-.3):ey);cam.tgt=[c.x+s*1.6+sx,c.y+1.35-(port?.2:0),c.z+k*1.6];cam.near=.3;const f=(port?70:60)+(calm?0:Math.abs(c.v)*.35);cam.fov=cut?f:mix(cam.fov,f,ease(7))}
// 絵に渡す車の形。乗っていない時も、題の画面でも、もとの場所に見えるようにする
function carView(dt){const c=G?G.car:null,r=S.ride;if(!r)return;if(!c){Object.assign(r,rideHome(),{pitch:0,roll:0,st:0,sp:0,br:0,li:0,tk:0,lk:0,inn:false});carSnd(0,false);return}
 const me=carMe(),v=c.v||0;r.x=c.x;r.y=c.y;r.z=c.z;r.yaw=c.yaw;r.pitch=c.pitch||0;r.st=c.st||0;r.sp=c.sp||0;r.tk=c.tk?1:0;r.lk=c.lock>0?1:0;r.br=c.by&&c.br?1:0;r.li=c.by?1:0;r.inn=me&&fpOn()&&!G.spec;
 const roll=clamp((c.st||0)*v*.012,-.05,.05);r.roll=(r.roll||0)+(roll-(r.roll||0))*Math.min(1,dt*6);
 const d=me?0:Math.hypot(c.x-G.me.x,c.z-G.me.z);carSnd(state=='play'&&c.by?clamp(1-d/45,0,1):0,Math.abs(v)/CR.top);
 if(c.by&&state=='play'&&Math.abs(v)>4&&!calm&&(CU.pt-=dt)<0&&!me){CU.pt=.07;const p=rideAt(c,-1.7,.4*(Math.random()-.5)*3);puff(p[0],c.y+.1,p[1],1,{s:.4,m:.6,r:.24,c:[.66,.62,.56],a:.3})}}
function carSnd(v,sp){const c=snd.c;if(!c||snd.off()){return}if(!CU.eng){if(!(v>0))return;const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='triangle';f.type='lowpass';f.frequency.value=260;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(snd.m);o.start();o2.start();CU.eng={o,o2,f,g}}
 const E=CU.eng,t=c.currentTime,h=38+62*(sp||0);E.o.frequency.setTargetAtTime(h,t,.08);E.o2.frequency.setTargetAtTime(h*2.01,t,.08);E.f.frequency.setTargetAtTime(220+520*(sp||0),t,.1);E.g.gain.setTargetAtTime(.11*v,t,.09)}
// 地図の印: 小さい黒い車。g は 1 = 1m の座標になっている
function carMark(g,x,z,k,ring){const c=G.car;if(!c||c.out)return;g.save();g.translate(x,z);if(ring&&!c.by){g.strokeStyle='#f6b91e';g.lineWidth=1.6*k;g.beginPath();g.arc(0,0,7.5*k,0,TAU);g.stroke()}g.rotate(-c.yaw);g.fillStyle='#fff';g.fillRect(-3.4*k,-5.4*k,6.8*k,10.8*k);g.fillStyle='#16181c';g.fillRect(-2.5*k,-4.5*k,5*k,9*k);g.fillStyle=c.lock>0||c.tk?'#ffd23a':'#8fc3dc';g.fillRect(-1.8*k,1*k,3.6*k,1.9*k);g.restore()}
// 駐禁の紙
let tkT=0;function carTicket(a,lk){const p=$('tkt');put('tktn',a>0?`−${a}単位`:lk?'車輪止め':'−0単位');put('tkts',a>0?'没収しました':lk?`${CR.lock}秒 動かせません`:'散歩なので没収なし');p.hidden=false;p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit');tkT=3.6}
const TKE=$('tkt');function tktStep(dt){if(tkT>0&&(tkT-=dt)<=0)TKE.hidden=true}
function carReset(){tkT=0;TKE.hidden=true;CU.on=false;CU.s=null;CU.fr='';$('hud').classList.remove('ride');$('bcar').hidden=true;cam.cd=null}
// 出来事。人の名前は対戦の時だけ使う
function carEvent(e){const k=e[1],o=e[2],me=o&&o.me,nm=o&&G.vs&&!me?G.nameOf(o)+'が':'';
 if(k!='tick'&&G.vs&&o&&!me&&!(Math.hypot(o.x-G.me.x,o.z-G.me.z)<45))return;
 if(k=='on'){snd.hiss(700,.8,.12,.3);snd.don(.35);if(me)say(G.mode=='walk'?'乗った。どこへでも':'乗った。鬼にさわられるとつかまる'.replace(/鬼にさわられるとつかまる/,o.kind=='oni'?'つかまえる時はおりる':'鬼にさわられるとつかまる'),1.8);else if(nm&&!(clock<CU.lt))say(nm+'車に乗った',1.5)}
 else if(k=='off'){snd.hiss(700,.8,.12,.3);snd.don(.35);if(me&&e[4]=='hit')return;if(me)say(e[3]?'駐車場に止めた。駐禁は切られない':'ここは駐車禁止。切られるかも',2)}
 else if(k=='tick'){if(me||!G.vs){snd.stamp();carTicket(e[3],G.mode!='walk'&&!e[3]);if(!calm)cam.shake=.4}else say(nm.slice(0,-1)+(e[3]?`、駐禁で${e[3]}単位 没収`:'、駐禁で車輪止め'),2)}
 else if(k=='free'){if(me)say('動けなかったので、広い所へもどした',1.6)}
 else if(k=='lk')say(`車輪止めが付いている。あと${Math.ceil(G.car.lock)}秒`,1.6)
 else if(k=='lost'){CU.lt=clock+1.4;snd.tick();say('先に乗られた',1.4)}
 else if(k=='free2'&&G.rideNear(G.me,3))say('車輪止めが外れた',1.4)}
