// ---------- 散歩のワープ: 全体の地図で、名前のある建物や場所を押すと、その入口の前に立つ ----------
// 散歩 (ひとり用) だけで働く。ほかの遊びと対戦では、地図は今までどおり、どこを押しても閉じる。
// extra.js からは warpMap (地図を開け閉めした時)、warpDraw (地図をかいたあと)、warpDown (地図を押した時) だけを呼ぶ。
// 指を置くと、近い建物に色がつき、名前が出る。すべらせると選び直せて、はなした所の建物へ行く。何もない所ではなすと、行かずにそのまま。
const WP={L:null,s:null,id:null,x:0,y:0,on:false,rl:false,lab:[]};
const WMSG=['押すと閉じる（試合は続いています）','名前のある建物を押すとワープ　ほかは閉じる'];
// おもな入口。建物の向きの座標 (interior.js の D と同じ)。近くに戸がなければ、広い戸から順に使う
const WDOOR={lib:[-23.3,47.6],hall:[10.9,4.3],gym:[64,-210],edu:[-83.7,-50.8],tech:[-122.4,-152.6],gen:[38.4,-57.6],reg:[-19.6,-78.2],eng:[87,5],agr:[80.7,144],union:[-38.8,122.4],din2:[73.4,-120.4],gym2:[22.5,-193.4],mus:[-93.6,-223.9],kyo:[-90.1,-39.95],toku:[-149.8,-7.4],fto:[30.5,-231.5],nurW:[-157,-295.8],nurE:[-53.6,-294.2],mini:[9.6,245.1],kenA:[198.3,-36.6],kenB:[212.8,-50.5],joho:[150.25,91.2]};
// 戸の正面にまっすぐ立てない建物: 立つ所と、見る所 (建物の向きの座標)。講堂は、角のガラスの部屋のすきまを通って戸へ行く
const WAT={hall:[14.7,12.3,10.8,4.3]};
const warpOn=()=>!!G&&G.mode=='walk'&&!G.vs&&!G.spec;
// 行き先: 名前のある建物ぜんぶと、地図に名前のある場所。c は名前の中心、P は形、r は形のない場所の大きさ
function warpList(){if(WP.L)return WP.L;const T=IN.B.map(B=>({n:B.n,B,c:[(B.bb[0]+B.bb[2])/2,(B.bb[1]+B.bb[3])/2],P:B.poly}));
 for(const[n,x,z]of LAB().slice(IN.B.length))T.push({n,c:[x,z],P:n=='OKBプラザ'?[okr(-20.4,-7.2,17.2,12.5)]:null,r:n=='丸池'?9:14});return WP.L=T}
// 立てる所か: 外、まわりが少しあいている、階段でない、歩いてほかへ行ける、止めた車に重ならない
function warpFit(x,z,r){const n=S.nav,c=G.car;return n.bld(x,z,0)<0&&n.dist(x,z,0)>=r&&!n.stair(x,z,0)&&!n.cut(x,z)&&!(c&&rideDist(c,x,z)<1.2)}
const warpWay=(x,z)=>{const p=S.nav.path(...START,0,x,z,0);return!!p&&p.length>0};
// 入口の前: 戸の正面で、戸までまっすぐ歩ける所。戸の方を向く
function warpDoor(d){const n=S.nav,X=(s,t)=>[d.p[0]+d.n[0]*s-d.n[1]*t,d.p[1]+d.n[1]*s+d.n[0]*t],q=X(.5,0);
 // k: 1つ目は、うしろにカメラの入る場所もある所をさがす
 for(const[k,r]of[[1,.8],[1,.55],[0,.8],[0,.55]])for(const s of[5,5.6,4.4,6.4,3.8,7.2,3.2,2.6])for(const t of[0,.7,-.7,1.4,-1.4]){const[x,z]=X(s,t),u=[(x-d.p[0])/s*4.6,(z-d.p[1])/s*4.6];if(warpFit(x,z,r)&&(!k||n.clear(x,z,x+u[0],z+u[1],.25,0))&&n.clear(x,z,q[0],q[1],.3,0)&&warpWay(x,z))return[x,z,Math.atan2(d.p[0]-x,d.p[1]-z)]}return null}
// 入口が使えない時と、建物でない場所: いちばん近い、歩ける道の点
function warpNear(t){const n=S.nav,[cx,cz]=t.g||t.c,L=[];for(let i=0;i<n.N;i++)if(!n.F[i]){const d=Math.hypot(n.X[i]-cx,n.Z[i]-cz);if(d<90)L.push([d,i])}L.sort((a,b)=>a[0]-b[0]);
 for(const[d,i]of L){const x=n.X[i],z=n.Z[i];if(d>2&&warpFit(x,z,.8)&&warpWay(x,z))return[x,z,Math.atan2(t.c[0]-x,t.c[1]-z)]}return null}
function warpAt(t){const B=t.B;if(t.n=='丸池')return[...START,Math.atan2(FX[0]-START[0],FX[1]-START[1])];if(t.n=='OKBプラザ')t.g=okb(-14.5,17.5);if(!B)return warpNear(t);
 const g=WAT[B.b.k];if(g){const a=rotA(g[0],g[1],B.a),b=rotA(g[2],g[3],B.a);if(warpFit(...a,.8)&&S.nav.clear(...a,...b,.3,0)&&warpWay(...a))return[...a,Math.atan2(b[0]-a[0],b[1]-a[1])]}
 const w=WDOOR[B.b.k],p=w&&rotA(w[0],w[1],B.a),k=d=>p&&Math.hypot(d.p[0]-p[0],d.p[1]-p[1])<3?99:d.w||1;for(const d of B.doors.filter(d=>!d.f).sort((a,b)=>k(b)-k(a))){const q=warpDoor(d);if(q)return q}return warpNear(t)}
// 行く。車に乗っていれば車はその場に置き、エレベーターや2階にいても、外の地面に立つ
function warpGo(t){const m=G.me,at=warpAt(t);if(!at||state!='play')return false;const n=S.nav,car=!!m.car;if(car){G.rideOff(m);const e=G.ev[G.ev.length-1];if(e&&e[0]=='car'&&e[1]=='off')G.ev.pop()}
 G.land(m);const[x,z,a]=at;Object.assign(m,{x,z,f:0,y:n.y(x,z,0),vx:0,vz:0,yaw:a,lift:false,out:null,jm:null,path:null,dash:false,jf:null,cs:0});n.settle(m);
 cam.yaw=a;cam.pitch=fpOn()?0:.24;cam.cut=true;cam.shake=0;lastLook=clock;FP.sy=9;S.q=0;snd.hiss(900,.7,.25,.25);say(t.B||t.n=='丸池'||t.n=='OKBプラザ'?t.n+'の前':t.n,1.8);if(car)say(t.n+'の前。車は置いてきました',2.4);return true}
// 押した所にいちばん近い行き先。見えている名前の上、建物の形の上、その近く (指なら16px、マウスなら5px) の順。
// 名前の出ていない建物に、となりの名前のはしがかぶっている時は、建物の形のほうを取る (情報館など)
function warpPick(px,py,tol){const M=WP.m;if(!M)return null;const x=px/M.z+M.x0,z=py/M.z+M.z0;let b=null,bd=tol+.01;
 for(const t of warpList()){let d=1e9;const l=WP.lab.find(l=>l[4]==t.c[0]&&l[5]==t.c[1]&&l[3]==t.n),ax=l?Math.abs(px-l[0]):0;if(l)d=Math.hypot(Math.max(0,ax-l[2]),Math.max(0,Math.abs(py-l[1])-M.fs*.62))-(ax<l[2]*.4?3:1);
  if(t.P)for(const P of t.P)d=Math.min(d,inPoly(x,z,P)?(l?-.5:-2):segD(x,z,[...P,P[0]])*M.z);else d=Math.min(d,Math.max(0,Math.hypot(x-t.c[0],z-t.c[1])-t.r)*M.z);if(d<bd){bd=d;b=t}}return b}
const warpXY=e=>{const r=bigC.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function warpSel(t){if(WP.s==t)return;WP.s=t;$('big').style.cursor=t?'pointer':'';if(bigOn)bigDraw()}
// ---- 地図の側から呼ぶもの
function warpMap(){const w=warpOn();if(bigOn&&!WP.on){put('bigp',WMSG[+w]);WP.on=true;WP.s=WP.id=null;$('big').style.cursor='';if(FP.lock){WP.rl=true;fpUnlock()}}
 else if(!bigOn&&WP.on){WP.on=false;WP.s=WP.id=null;if(WP.rl){WP.rl=false;setTimeout(()=>{if(state=='play'&&!bigOn&&fpOn())fpLock()},0)}}}
function warpDraw(g,X,Y,dp,fs,z,used){if(!warpOn())return;WP.m={z,x0:-X(0)/dp/z,z0:-Y(0)/dp/z,fs};WP.lab=used.map(u=>[u[0]/dp,u[1]/dp,u[2]/dp,...u.slice(3)]);const t=WP.s;if(!t)return;
 g.save();g.fillStyle='#ffd23a';g.strokeStyle='#e8541e';g.lineWidth=2.5*dp;g.lineJoin='round';for(const P of t.P||[Array.from({length:24},(_,i)=>[t.c[0]+Math.cos(i*TAU/24)*t.r,t.c[1]+Math.sin(i*TAU/24)*t.r])]){g.beginPath();P.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.closePath();g.globalAlpha=.8;g.fill();g.globalAlpha=1;g.stroke()}g.restore();
 // 名前の札。指でかくれないよう、建物の上に大きく出す
 const f=17*dp,W=bigC.width;g.font=`700 ${f}px "Zen Kaku Gothic New",sans-serif`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t.n).width/2+9*dp,h=15*dp,top=t.P?Math.min(...t.P.flat().map(p=>p[1])):t.c[1]-t.r,x=clamp(X(t.c[0]),w+2*dp,W-w-2*dp);let y=Math.min(Y(top),WP.id!=null?WP.y*dp-26*dp:1e9)-h-7*dp;if(y<h+2*dp)y=h+2*dp;
 g.fillStyle='#e8541e';g.fillRect(x-w,y-h,w*2,h*2);g.strokeStyle='#fffaf0';g.lineWidth=2*dp;g.strokeRect(x-w,y-h,w*2,h*2);g.fillStyle='#fff';g.fillText(t.n,x,y+dp)}
// 地図を押した。散歩なら自分で受けて true を返す
function warpDown(e){if(!warpOn())return false;if(WP.id!=null)return true;if(e.pointerType=='mouse'&&e.button)return true;const[x,y]=warpXY(e);WP.id=e.pointerId;WP.x=x;WP.y=y;WP.tol=e.pointerType=='mouse'?5:16;try{$('big').setPointerCapture(e.pointerId)}catch(_){}WP.st=warpPick(x,y,WP.tol);WP.s=null;warpSel(WP.st);return true}
{const b=$('big');b.addEventListener('pointermove',e=>{if(!bigOn||!warpOn())return;const[x,y]=warpXY(e);if(WP.id==null){if(e.pointerType=='mouse')warpSel(warpPick(x,y,5));return}if(e.pointerId!=WP.id)return;WP.x=x;WP.y=y;warpSel(warpPick(x,y,WP.tol))});
 b.addEventListener('pointerup',e=>{if(WP.id==null||e.pointerId!=WP.id)return;const[x,y]=warpXY(e),t=warpPick(x,y,WP.tol),st=WP.st;WP.id=null;if(!bigOn||!warpOn())return;if(t){if(warpGo(t))bigMap(false);else warpSel(null)}else if(st)warpSel(null);else bigMap(false)});
 for(const t of['pointercancel','lostpointercapture'])b.addEventListener(t,e=>{if(WP.id!=null&&e.pointerId==WP.id){WP.id=null;warpSel(null)}});b.addEventListener('contextmenu',e=>{if(bigOn)e.preventDefault()})}
