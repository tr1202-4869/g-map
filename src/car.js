// ---------- 乗れる車と駐禁 ----------
// 技術棟の西の庭に1台だけある。人が動かす人 (学生でも鬼でも) が、近くで「乗る」を押すと乗れる。コンピューターは乗らない。
// 決まり: ・乗っているあいだは単位もうちわも拾えず、突風も出せず、つかまえることも助けることもできない
//        ・鬼が車体にさわると、乗っている学生はつかまる  ・燃料は fuel 秒ぶん。だれも乗っていない間にもどる
//        ・道などに止めて離れると、少したって駐禁。持っている単位を没収、単位がなければ車輪止めで lock 秒動かせない
//        ・白い線の駐車場の中なら駐禁は切られない。もともとの場所に止まっている間も切られない
// 1人用 (Game) と対戦の審判 (Ref)・画面 (VsGame) が同じものを使う。
const CARPOS=[-157.53,-124.61],CARYAW=Math.atan2(.9804,-.197);
const CR={top:15,rev:6,dry:3,acc:8.5,brk:20,roll:5,R:.82,reach:1.35,ai:.9,hu:1.35,fuel:25,back:40,go:.2,off:.7,far:8,t0:6,t1:14,take:[4,6,8,10],lock:15,jam:3.5};
function rideHome(){return{x:CARPOS[0],y:0,z:CARPOS[1],yaw:CARYAW}}
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
// 白い線の駐車場の1台ぶんの中か
const inLot=(x,z)=>D.rows.some(([x0,z0,x1,z1,s])=>{const L=Math.hypot(x1-x0,z1-z0),d=[(x1-x0)/L,(z1-z0)/L],a=(x-x0)*d[0]+(z-z0)*d[1],b=-(x-x0)*d[1]+(z-z0)*d[0];return a>-.3&&a<L+.3&&(s==2?Math.abs(b):b*s)>.2&&(s==2?Math.abs(b):b*s)<5.2});
const rideNew=n=>({...rideHome(),y:n.y(...CARPOS,0),pitch:0,v:0,st:0,sp:0,by:null,own:null,tick:0,lock:0,fuel:1,dry:false,tk:0,rv:false,jam:0,jx:CARPOS[0],jz:CARPOS[1],ok:null,od:0,home:true});
// 車体までのきょり (中なら0)、車から見た位置 [前, 右]
const rideLoc=(c,x,z)=>{const s=Math.sin(c.yaw),k=Math.cos(c.yaw),a=x-c.x,b=z-c.z;return[a*s+b*k,-a*k+b*s]};
const rideDist=(c,x,z)=>{const p=rideLoc(c,x,z);return Math.hypot(Math.max(0,Math.abs(p[0])-RIDE.L),Math.max(0,Math.abs(p[1])-RIDE.W))};
const rideAt=(c,f,r)=>{const s=Math.sin(c.yaw),k=Math.cos(c.yaw);return[c.x+s*f-k*r,c.z+k*f+s*r]};
// 車の3つの丸が、壁や木や柵にふれず外にあるか
const rideFit=(n,x,z,yaw,r=CR.R)=>[-1.05,0,1.05].every(f=>{const a=x+Math.sin(yaw)*f,b=z+Math.cos(yaw)*f;return n.dist(a,b,0)>=r&&n.bld(a,b,0)<0&&!n.stair(a,b,0)});
const rideY=(n,c)=>{const a=rideAt(c,1.2,0),b=rideAt(c,-1.2,0),p=n.y(a[0],a[1],0),q=n.y(b[0],b[1],0);return[(p+q)/2,Math.atan2(p-q,2.4)]};
const RIDEM={
 // 乗れるか / 乗る / おりる
 canRide(o,s=0){const c=this.car;return!!c&&!c.by&&!o.car&&!(c.lock>0)&&!o.ice&&!o.conv&&!(o.stun>0)&&!o.lift&&!o.gone&&!o.out&&!(o.f>0)&&this.rideNear(o,s)},
 rideNear(o,s=0){const c=this.car;return Math.abs(o.y-c.y)<1.3&&this.n.bld(o.x,o.z,0)<0&&rideDist(c,o.x,o.z)<CR.reach+s&&this.n.clear(o.x,o.z,c.x,c.z,.1,0)},
 rideOn(o){const c=this.car;c.by=c.own=o;c.tick=0;c.tk=0;c.home=false;c.v=0;c.rv=false;c.jam=0;c.jx=c.x;c.jz=c.z;o.car=true;o.vx=o.vz=0;o.f=0;o.x=c.x;o.z=c.z;o.y=c.y;o.yaw=c.yaw;o.dash=false;this.ev.push(['car','on',o])},
 // おりる場所: 運転席の横、反対の横、後ろ、前。どこもだめなら少し広げ、それでもだめなら近い道の点
 rideSpot(c){const n=this.n,ok=(p,r)=>n.dist(p[0],p[1],0)>=r&&n.bld(p[0],p[1],0)<0&&Math.abs(n.y(p[0],p[1],0)-c.y)<.9&&n.clear(c.x,c.z,p[0],p[1],.1,0);
  for(const e of[1.42,1.9])for(const[f,r]of[[.1,1],[-.7,1],[.9,1],[-1.5,1],[1.6,1],[.1,-1],[-.7,-1],[.9,-1],[-1.5,-1],[1.6,-1]]){const p=rideAt(c,f,r*e);if(ok(p,R0+.06))return p}
  for(const e of[2.4,2.9,3.6])for(const f of[-1,1])for(const r of[0,.6,-.6]){const p=rideAt(c,f*e,r);if(ok(p,R0+.06))return p}
  const k=n.near(c.x,c.z,0,c.y);return k>=0?[n.X[k],n.Z[k]]:[c.x,c.z]},
 rideOff(o,why){const c=this.car;if(!c||c.by!=o){o.car=false;return}const p=this.rideSpot(c);c.by=null;c.v=0;c.rv=false;c.kt=c.hb=0;c.st*=.4;o.car=false;o.x=p[0];o.z=p[1];o.f=0;o.y=this.n.y(p[0],p[1],0);o.vx=o.vz=0;o.dash=false;o.path=o.jm=o.out=null;o.cs=CR.off;this.n.settle(o);
  const lot=inLot(c.x,c.z);c.lot=lot;c.own=why=='gone'?null:o;c.tick=lot||why=='gone'?0:CR.t0+this.r()*CR.t1;this.ev.push(['car','off',o,lot,why])},
 rideKey(o){if(o.car)this.rideOff(o);else if(this.canRide(o))this.rideOn(o);else return false;return true},
 // 運転: 行きたい向き (inp) へ、曲がれる分だけ曲がりながら進む。真後ろへ入れるとバック
 steer(o,inp,dt){const c=this.car,n=this.n;let s=Math.min(1,Math.hypot(inp.x,inp.z));if(o.stun>0)s=0;let want=0,turn=0;const df=s>.08?wrapA(Math.atan2(inp.x,inp.z)-c.yaw):0,free=this.mode=='walk';
  if(s>.08){if(c.rv?Math.abs(df)<1.5:Math.abs(df)>2.25&&c.v<1.6)c.rv=!c.rv;if(c.rv){want=-CR.rev*s;turn=wrapA(df-Math.PI)}else{want=Math.abs(df)>2.25?0:CR.top*s*(1-.5*Math.min(1,Math.abs(df)/1.8));turn=df}}else if(Math.abs(c.v)<.4)c.rv=false;
  // つかえたら、自分で切り返す (前がつかえたら下がり、後ろがつかえたら進み、そのあいだも鼻先を行きたい方へ向ける)
  if(s<=.08)c.kt=0;else if(c.kt){const g=Math.sign(c.kt);c.kt-=g*dt;if(c.kt*g<=0||c.hb>.35||Math.abs(df)<.12&&g<0)c.kt=0;else{want=g*4;turn=c.kt<0||!c.rv?df:wrapA(df-Math.PI)}if(c.hb>.35)c.hb=0}else if(c.hb>.22&&Math.abs(c.rv?wrapA(df-Math.PI):df)>.25){c.kt=c.rv?.9:-1.15;c.hb=0}
  if(c.fuel<=0)c.dry=true;if(c.dry)want=Math.max(-CR.dry,Math.min(CR.dry,want));if(!free&&!c.dry)c.fuel=Math.max(0,c.fuel-dt/CR.fuel*(Math.abs(c.v)>1?1:.3));
  const a=s>.08&&want*c.v>=0&&Math.abs(want)>Math.abs(c.v)?CR.acc*(1-.45*Math.abs(c.v)/CR.top):s>.08||o.stun>0?CR.brk:CR.roll;c.v+=Math.max(-a*dt,Math.min(a*dt,want-c.v));c.br=s>.08?want*c.v<0||Math.abs(want)<Math.abs(c.v)-2||want==0:0;
  const v=Math.abs(c.v),rate=Math.min(v/3.6,26/Math.max(v,.1),2.3),dy=Math.max(-rate,Math.min(rate,turn*4.5))*dt;
  c.st+=(Math.max(-.55,Math.min(.55,-turn*(c.v<0?-1:1)*1.1))-c.st)*Math.min(1,dt*9);
  // 少しずつ動かし、ぶつかったら壁にそってすべる。すべれなければ止まる
  let bk=false;const x0=c.x,z0=c.z,K=Math.max(1,Math.ceil(v*dt/.18));for(let i=0;i<K;i++){const px=c.x,pz=c.z,py=c.yaw;c.yaw=wrapA(c.yaw+dy/K);c.x+=Math.sin(c.yaw)*c.v*dt/K;c.z+=Math.cos(c.yaw)*c.v*dt/K;let hit=false,fit=rideFit(n,c.x,c.z,c.yaw);
    for(let t=0;t<4&&!fit;t++){hit=true;let mx=0,mz=0,tw=0;for(const f of[1.05,0,-1.05]){const p=rideAt(c,f,0),q={x:p[0],z:p[1],f:0,y:c.y};if(n.dist(p[0],p[1],0)<CR.R+.01){n.push(q,CR.R+.02);const ax=q.x-p[0],az=q.z-p[1];if(Math.hypot(ax,az)<.6){mx+=ax/2;mz+=az/2;tw+=f*(ax*Math.cos(c.yaw)-az*Math.sin(c.yaw))/2.2}}}c.x+=mx;c.z+=mz;c.yaw+=Math.max(-.06,Math.min(.06,tw));fit=rideFit(n,c.x,c.z,c.yaw,CR.R-.02)}
    // 段差 (高い台や段) はのぼらない
    if(fit)for(const f of[1.2,-1.2]){const s1=Math.sin(c.yaw),k1=Math.cos(c.yaw),h=n.y(c.x+s1*f,c.z+k1*f,0)-n.y(px+Math.sin(py)*f,pz+Math.cos(py)*f,0);if(Math.abs(h)>.2)fit=false}
    if(!fit){c.x=px;c.z=pz;c.yaw=py;c.v*=-.12;bk=true;break}if(hit){bk=true;const g=(c.x-px)*Math.sin(c.yaw)+(c.z-pz)*Math.cos(c.yaw);c.v=Math.sign(c.v)*Math.min(Math.abs(c.v),Math.max(0,Math.abs(g)*K/dt)+.3)}}
  if(bk&&Math.abs(c.v)<1.2)c.hb=(c.hb||0)+dt;else if(!bk)c.hb=0;
  const mv=Math.hypot(c.x-x0,c.z-z0);c.sp+=c.v*dt/RIDE.R;
  // 動けなくなった時の助け: 進もうとして2.5秒動けなければ、さっき通った広い所へもどす
  if(rideFit(n,c.x,c.z,c.yaw,1.5)&&(!c.ok||Math.hypot(c.ok[0]-c.x,c.ok[1]-c.z)>5)){c.ok2=c.ok;c.ok=[c.x,c.z,c.yaw]}
  if(Math.hypot(c.x-c.jx,c.z-c.jz)>.5||s<.3){c.jx=c.x;c.jz=c.z;c.jam=0}else if((c.jam+=dt)>CR.jam){const b=[c.ok,c.ok2,[...CARPOS,CARYAW]].find(p=>p&&rideFit(n,...p)&&(Math.hypot(p[0]-c.x,p[1]-c.z)>1.2||p[0]==CARPOS[0]));if(b){[c.x,c.z,c.yaw]=b;c.v=0;this.ev.push(['car','free',o])}c.jam=0;c.jx=c.x;c.jz=c.z}
  this.rideSeat(o,dt,mv)},
 // 乗っている人を車の場所に合わせる
 rideSeat(o,dt){const c=this.car,[y,p]=rideY(this.n,c);c.y=y;c.pitch+=(p-c.pitch)*Math.min(1,dt*12);o.x=c.x;o.z=c.z;o.y=c.y;o.f=0;o.yaw=c.yaw;o.v=Math.abs(c.v);o.vx=Math.sin(c.yaw)*c.v;o.vz=Math.cos(c.yaw)*c.v;o.lift=false;o.sta=Math.min(1,o.sta+dt/5);if(o.sta>=1)o.tired=false},
 // 毎回: 燃料、駐禁、車輪止め。u=(人)=>持っている単位、take=(人, 数)
 rideTime(dt,u,take){const c=this.car,o=c.by;for(const a of this.A)if(a.cs>0)a.cs=Math.max(0,a.cs-dt);if(o){if(o.ice||o.conv||o.gone)this.rideOff(o,'hit');else return}
  c.v=0;c.br=0;if(!(c.lock>0)){c.fuel=Math.min(1,c.fuel+dt/CR.back);if(c.fuel>CR.go)c.dry=false}
  if(c.lock>0){c.lock=Math.max(0,c.lock-dt);if(!c.lock)this.ev.push(['car','free2'])}
  const w=c.own;if(w&&c.tick>0){if(w.gone){c.own=null;c.tick=0}else if(rideDist(c,w.x,w.z)>CR.far||w.f>0){c.tick-=dt;if(c.tick<=0){c.tick=0;c.tk=1;c.own=null;const a=this.mode=='walk'?0:Math.min(u(w),CR.take[this.r()*CR.take.length|0]);if(a>0)take(w,a);else if(this.mode!='walk')c.lock=CR.lock;this.ev.push(['car','tick',w,a])}}}},
 // 人は車の中に入らないよう、近い横へ寄せる。出る先が壁なら通す。コンピューターが押し合って進めない時も通す
 rideBump(o,dt){const c=this.car;if(!c||o.car||o.ice||o.f>0||o.out||o.lift||Math.abs(o.y-c.y)>1.4)return;const p=rideLoc(c,o.x,o.z),L=RIDE.L+R0*.7,W=RIDE.W+R0*.7,a=L-Math.abs(p[0]),b=W-Math.abs(p[1]);if(a<=0||b<=0){if(o.cb>0)o.cb=Math.max(0,o.cb-dt*.5);return}
  o.cb=(o.cb||0)+dt;if(o.cb>(o.me||o.hu?2.5:.7)){if(o.cb>4)o.cb=0;return}const m=(Math.abs(c.v)<1?15:4)*dt,s=q=>q<0?-1:1;for(const[f,r,d]of a<b?[[s(p[0]),0,a],[0,s(p[1]),b],[0,-s(p[1]),2*W-b]]:[[0,s(p[1]),b],[s(p[0]),0,a],[0,-s(p[1]),2*W-b]]){const e=rideAt(c,p[0]+f*d,p[1]+r*d);if(this.n.dist(e[0],e[1],0)<R0)continue;const k=Math.min(1,m/d),g=rideAt(c,p[0]+f*d*k,p[1]+r*d*k),x=o.x,z=o.z;o.x=g[0];o.z=g[1];if(this.n.dist(o.x,o.z,0)<R0*.98&&this.n.dist(x,z,0)>=R0*.98){o.x=x;o.z=z}else this.n.settle(o);return}},
 // 鬼の手が車にとどくか (乗っている学生をつかまえる)
 rideCatch(o,q,s=0){return Math.abs(o.y-q.y)<1.6&&rideDist(this.car,o.x,o.z)<(o.me||o.hu?CR.hu:CR.ai)+s}
};
Object.assign(Game.prototype,RIDEM);
