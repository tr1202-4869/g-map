// ---------- 乗れる車の形 ----------
// 学内の動画に写っていた黒い軽自動車を見て、数で作った形。向き: +x=前、+z=右、y=上 (m)。長さ3.65 幅1.66 高さ1.63。
// 絵や写真は使わない。ナンバーは字のない板、メーカーのマークや車の名前は入れていない。
const RIDE={L:1.8275,W:.835,H:1.625,ax:1.1375,bx:-1.3175,R:.29,wz:.80};
function rideMesh(){const v=[],put=(p,n,k,u=[0,0])=>v.push(p[0],p[1],p[2],n[0],n[1],n[2],k,u[0],u[1]),nz=vnorm;
 const tri=(a,b,c,k)=>{const n=nz(cross(vsub(b,a),vsub(c,a)));put(a,n,k);put(b,n,k);put(c,n,k)},quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 // 車体: 高さごとの輪かく [高さ, 前, 後, 半はば, 前の角, 後の角, 前の丸み, 後の丸み] を重ねる
 const SL=[[.20,1.67,-1.70,.745,.26,.22,.10,.06],[.30,1.755,-1.785,.80,.28,.24,.11,.06],[.42,1.81,-1.825,.822,.30,.26,.12,.06],[.56,1.822,-1.826,.828,.31,.27,.13,.06],[.70,1.808,-1.812,.830,.33,.28,.14,.06],[.79,1.785,-1.80,.829,.35,.28,.15,.06],[.86,1.745,-1.79,.826,.38,.28,.17,.06],[.905,1.67,-1.782,.822,.42,.28,.20,.06],[.94,1.52,-1.775,.816,.40,.28,.20,.06],[.97,1.27,-1.768,.808,.34,.28,.16,.06],[.992,1.03,-1.762,.80,.28,.28,.12,.06],
  [1.02,.945,-1.757,.792,.24,.28,.11,.06],[1.15,.765,-1.735,.772,.20,.27,.10,.06],[1.28,.585,-1.705,.748,.18,.26,.09,.06],[1.40,.415,-1.67,.722,.17,.25,.08,.06],[1.48,.29,-1.635,.70,.17,.24,.08,.06],[1.53,.18,-1.60,.675,.18,.24,.09,.07],[1.563,.05,-1.55,.63,.22,.26,.11,.09],[1.588,-.12,-1.47,.545,.28,.30,.12,.10],[1.606,-.33,-1.33,.41,.25,.25,.10,.08],[1.616,-.55,-1.12,.22,.14,.14,.05,.05]];
 const NF=6,NC=7,NS=14,ring=([y,xf,xr,w,rf,rr,bf,br])=>{const h=[],F=z=>xf-bf*(z/w)**2,B=z=>xr+br*(z/w)**2;for(let i=0;i<=NF;i++){const z=(w-rf)*i/NF;h.push([F(z),y,z])}const fx=F(w-rf),sx=fx-rf*1.12;for(let i=1;i<=NC;i++){const a=i/NC*Math.PI/2;h.push([sx+rf*1.12*Math.cos(a)**.92,y,w-rf+rf*Math.sin(a)])}const rx=B(w-rr),ex=rx+rr*1.05;for(let i=1;i<NS;i++)h.push([sx+(ex-sx)*i/NS,y,w]);for(let i=0;i<=NC;i++){const a=i/NC*Math.PI/2;h.push([ex-rr*1.05*Math.sin(a),y,w-rr+rr*Math.cos(a)])}for(let i=NF-1;i>=0;i--){const z=(w-rr)*i/NF;h.push([B(z),y,z])}const o=h.slice();for(let i=h.length-2;i>0;i--)o.push([h[i][0],y,-h[i][2]]);return o};
 // なめらかになるよう、輪かくのあいだを細かくする
 const S2=[];for(let i=0;i+1<SL.length;i++)for(let j=0;j<3;j++){const t=j/3,p=k=>SL[Math.max(0,Math.min(SL.length-1,i+k))];S2.push(SL[0].map((_,c)=>{const a=p(-1)[c],b=p(0)[c],d=p(1)[c],e=p(2)[c];return c==0||i==0||i>SL.length-3?b+(d-b)*t:.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t)}))}S2.push(SL[SL.length-1]);
 const G=S2.map(ring),N=G[0].length,M=G.length,NN=G.map(r=>r.map(()=>[0,0,0])),ad=(a,n)=>{a[0]+=n[0];a[1]+=n[1];a[2]+=n[2]},fc=[];
 for(let i=0;i+1<M;i++)for(let j=0;j<N;j++){const k=(j+1)%N,a=[i,j],b=[i,k],c=[i+1,k],d=[i+1,j];for(const T of[[a,c,b],[a,d,c]]){const[p,q,r]=T.map(([x,y])=>G[x][y]),n=cross(vsub(q,p),vsub(r,p));for(const[x,y]of T)ad(NN[x][y],n);fc.push(T)}}
 for(const T of fc)for(const[x,y]of T)put(G[x][y],nz(NN[x][y]),0);
 {const r=G[M-1],c=[-.835,1.619,0];for(let j=0;j<N;j++){put(c,[0,1,0],0);const k=(j+1)%N;put(r[k],nz(NN[M-1][k]),0);put(r[j],nz(NN[M-1][j]),0)}}
 // 箱
 const box=(x0,x1,y0,y1,z0,z1,k)=>{const P=(a,b,c)=>[a?x1:x0,b?y1:y0,c?z1:z0];quad(P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1),k);quad(P(1,0,0),P(0,0,0),P(0,1,0),P(1,1,0),k);quad(P(1,0,1),P(1,0,0),P(1,1,0),P(1,1,1),k);quad(P(0,0,0),P(0,0,1),P(0,1,1),P(0,1,0),k);quad(P(0,1,1),P(1,1,1),P(1,1,0),P(0,1,0),k);quad(P(0,0,0),P(1,0,0),P(1,0,1),P(0,0,1),k)};
 box(-1.62,1.58,.19,.34,-.52,.52,1);for(const x of[RIDE.ax,RIDE.bx])box(x-.37,x+.37,.2,.72,-.58,.58,1);
 // 丸い灯 (中心, 向き, 半径, ふくらみ, 種類)。面の座標は中心からの割合
 const dome=(c,n,r,h,k,ry=r)=>{n=nz(n);const s=nz(cross([0,1,0],n)),t=cross(n,s),P=(a,q)=>{const x=Math.cos(a)*q,y=Math.sin(a)*q,e=h*(1-q*q);return[0,1,2].map(i=>c[i]+s[i]*x*r+t[i]*y*ry+n[i]*e)},Q=(a,q)=>nz([0,1,2].map(i=>n[i]+(s[i]*Math.cos(a)+t[i]*Math.sin(a))*q*h/r*1.6));const A=28,R=[0,.35,.65,.85,1];for(let i=0;i<A;i++)for(let j=0;j<4;j++){const a=i/A*6.2832,b=(i+1)/A*6.2832,p=[[a,R[j]],[a,R[j+1]],[b,R[j+1]],[b,R[j]]];for(const q of[0,1,2,0,2,3])put(P(...p[q]),Q(...p[q]),k,[Math.cos(p[q][0])*p[q][1],Math.sin(p[q][0])*p[q][1]])}
  // ふちの帯 (車体とのすき間をうめる)
  for(let i=0;i<A;i++){const a=i/A*6.2832,b=(i+1)/A*6.2832,o=(p)=>p.map((x,q)=>x-n[q]*.09),A0=P(a,1),B0=P(b,1),na=nz(vsub(A0,c)),nb=nz(vsub(B0,c)),L=[[A0,na],[o(A0),na],[o(B0),nb],[B0,nb]];for(const q of[0,1,2,0,2,3])put(L[q][0],L[q][1],k==3?5:k==4?6:9)}};
 // 車体の面の上の点と向き
 const at=(s,y,z,o,up)=>{const X=(y,z)=>{let i=0;while(i+2<M&&S2[i+1][0]<y)i++;const f=r=>{let b=null;for(let j=0;j<N;j++){const p=r[j],q=r[(j+1)%N];if((p[2]-z)*(q[2]-z)<=0&&p[2]!=q[2]){const x=p[0]+(q[0]-p[0])*(z-p[2])/(q[2]-p[2]);if(b==null||x*s>b*s)b=x}}return b},t=(y-S2[i][0])/(S2[i+1][0]-S2[i][0]),a=f(G[i]);return a+(f(G[i+1])-a)*t},x=X(y,z),n=vnorm([s,up,-s*(X(y,z+.05)-X(y,z-.05))/.1*s]);return[[x+n[0]*o,y+n[1]*o,z+n[2]*o],n]};
 for(const g of[1,-1]){dome(...at(1,.842,.60*g,-.018,.24),.172,.055,3,.182);dome(...at(1,.452,.62*g,.004,0),.122,.018,7);dome(...at(-1,.915,.605*g,-.010,.05),.128,.040,4);dome(...at(-1,.475,.635*g,.002,0),.102,.014,8)
  // ドアミラー、ドアの取っ手、前の羽根の銀の飾り
  {const cx=.70,cy=1.075,cz=.915*g;for(let i=0;i<10;i++)for(let j=0;j<16;j++){const P=(a,b)=>{const s=Math.sin(a),e=q=>Math.sign(q)*Math.abs(q)**.72;return[cx+.062*e(Math.cos(a))*1.1,cy+.078*e(s*Math.sin(b)),cz+.118*e(s*Math.cos(b))]},Q=(a,b)=>nz([Math.cos(a)/.062,Math.sin(a)*Math.sin(b)/.078,Math.sin(a)*Math.cos(b)/.118]),a0=i/10*Math.PI,a1=(i+1)/10*Math.PI,b0=j/8*Math.PI,b1=(j+1)/8*Math.PI;for(const[a,b]of[[a0,b0],[a1,b0],[a1,b1],[a0,b0],[a1,b1],[a0,b1]])put(P(a,b),Q(a,b),6)}box(.665,.735,.995,1.045,g>0?.78:-.88,g>0?.88:-.78,9)}
  for(const x of[.045,-.80])box(x-.095,x+.095,.885,.912,g>0?.832:-.862,g>0?.862:-.832,5);
  // 車輪
  for(const x of[RIDE.ax,RIDE.bx]){const A=32,R=RIDE.R,z1=RIDE.wz*g,z0=(RIDE.wz-.165)*g;for(let i=0;i<A;i++){const a=i/A*6.2832,b=(i+1)/A*6.2832,P=(t,r,z)=>[x+Math.cos(t)*r,R+Math.sin(t)*r,z],n=t=>[Math.cos(t),Math.sin(t),0];for(const[t,r,z,m]of[[a,R,z0,n(a)],[a,R,z1-.02*g,n(a)],[b,R,z1-.02*g,n(b)],[a,R,z0,n(a)],[b,R,z1-.02*g,n(b)],[b,R,z0,n(b)]])put(P(t,r,z),m,2,[Math.cos(t),Math.sin(t)]);
    const f=[0,0,g];for(const[r0,r1,za,zb]of[[R,R*.93,z1-.02*g,z1],[R*.93,R*.72,z1,z1-.004*g],[R*.72,0,z1-.012*g,z1-.022*g]]){for(const[t,r,z]of[[a,r0,za],[b,r0,za],[b,r1,zb],[a,r0,za],[b,r1,zb],[a,r1,zb]])put(P(t,r,z),r0==R?nz([Math.cos(t),Math.sin(t),g]):f,2,[Math.cos(t)*r/R,Math.sin(t)*r/R])}}}}
 // 後ろの屋根の羽根
 {const n=14,P=(i,t)=>{const u=i/n*2-1,w=.60,q=1-u*u*.45;return[-1.50-.20*t*q-.01,1.573-.030*t-.03*u*u*(t+.4),u*w]};for(let i=0;i<n;i++){const a=P(i,0),b=P(i+1,0),c=P(i+1,1),d=P(i,1),e=x=>[x[0]+.03,x[1]-.045,x[2]];quad(a,b,c,d,6);quad(d,c,e(c),e(d),6);quad(e(d),e(c),b,a,1)}}
 // ナンバーの板 (字はなし)、前と後ろの銀の板
 box(1.815,1.845,.40,.565,-.165,.165,10);box(-1.835,-1.822,.735,.90,-.165,.165,10);
 {const n=12,strip=(x,s,w,y0,y1,b)=>{for(let i=0;i<n;i++){const P=(i,y,o)=>{const z=(i/n*2-1)*w;return[x+s*o-s*b*(z/w)**2,y,z]},a=P(i,y0,-.03),b0=P(i+1,y0,-.03),c=P(i+1,y1,.03),d=P(i,y1,.03);s>0?quad(b0,a,d,c,11):quad(a,b0,c,d,11);const e=P(i+1,y1+.02,-.06),f=P(i,y1+.02,-.06);s>0?quad(c,d,f,e,11):quad(d,c,e,f,11)}};strip(1.80,1,.52,.215,.335,.085);strip(-1.818,-1,.55,.275,.36,.075)}
 // ワイパー
 for(const[x0,z0,x1,z1]of[[.99,.42,.80,-.12],[1.0,-.05,.80,-.60]]){const y=x=>1.022+(0.955-x)*.72+.012;quad([x0,y(x0)-.02,z0],[x0-.03,y(x0)+.01,z0],[x1-.03,y(x1)+.012,z1],[x1,y(x1)-.01,z1],9)}
 const ext=v.length/9;
 // 車の中 (一人称で運転しているときだけ描く): 計器の台、ハンドル、いす
 box(.42,.93,.72,1.005,-.70,.70,20);box(.36,.47,.80,.965,-.62,.62,21);box(-.05,.45,.42,.74,-.10,.10,20);box(.445,.47,.985,1.075,.20,.52,22);box(.405,.418,.86,.97,-.12,.12,23);
 {const c=[.30,.955,.36],n=nz([-.86,.52,0]),s=[0,0,1],t=nz(cross(n,s)),A=30,B=8,R=.175,r=.016,P=(a,b)=>{const q=[0,1,2].map(i=>s[i]*Math.cos(a)+t[i]*Math.sin(a));return[[0,1,2].map(i=>c[i]+q[i]*(R+r*Math.cos(b))+n[i]*r*Math.sin(b)),[0,1,2].map(i=>q[i]*Math.cos(b)+n[i]*Math.sin(b))]};for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i/A*6.2832,a1=(i+1)/A*6.2832,b=j/B*6.2832,b1=(j+1)/B*6.2832;for(const[x,y]of[[a,b],[a1,b],[a1,b1],[a,b],[a1,b1],[a,b1]])put(...P(x,y),24)}
  const at=(x,y,z)=>[0,1,2].map(i=>c[i]+s[i]*x+t[i]*y+n[i]*z),bar=(x0,x1,y0,y1)=>quad(at(x0,y0,0),at(x1,y0,0),at(x1,y1,0),at(x0,y1,0),24);bar(-.17,.17,-.022,.022);bar(-.022,.022,-.17,0);bar(-.055,.055,-.05,.05)}
 for(const g of[1,-1]){box(-.55,-.02,.42,.60,.36*g-.24,.36*g+.24,25);box(-.72,-.55,.55,1.16,.36*g-.22,.36*g+.22,25);box(-.70,-.62,1.18,1.36,.36*g-.12,.36*g+.12,25)}
 const cab=v.length/9;
 // 車輪止め (駐禁のかわりに動けなくなったときだけ)
 for(const g of[1]){box(RIDE.ax-.33,RIDE.ax+.33,.23,.33,.80*g,.875*g,26);box(RIDE.ax-.05,RIDE.ax+.05,.02,.56,.80*g,.87*g,26);box(RIDE.ax+.24,RIDE.ax+.33,.01,.33,.60*g,.875*g,26)}
 return{d:new Float32Array(v),ext,cab,all:v.length/9}}
SH.ride=[`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in float aK;layout(location=3)in vec2 aU;uniform mat4 uM;uniform vec4 uD;
out vec3 vP,vN,vO;out vec2 vU;flat out float vK;void main(){vec3 p=aP,n=aN;vO=aP;vK=aK;vU=aU;
 if(aK>1.5&&aK<2.5||aK>25.5&&false){float fr=step(0.,aP.x);vec3 c=vec3(mix(-1.3175,1.1375,fr),.29,sign(aP.z)*.72);p-=c;float a=-uD.y,s=sin(a),k=cos(a);p.xy=mat2(k,s,-s,k)*p.xy;n.xy=mat2(k,s,-s,k)*n.xy;float b=uD.x*fr,t=sin(b),q=cos(b);p.xz=mat2(q,t,-t,q)*p.xz;n.xz=mat2(q,t,-t,q)*n.xz;p+=c;}
 vP=(uM*vec4(p,1.)).xyz;vN=mat3(uM)*n;gl_Position=uVP*vec4(vP,1.);}`,
LIT+`in vec3 vP,vN,vO;in vec2 vU;flat in float vK;uniform vec4 uD;uniform vec4 uE;uniform mat4 uM;
float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ln(float d,float w){return 1.-smoothstep(w*.5,w*.5+max(fwidth(d),.0008),abs(d));}
float cv(float d){float w=max(fwidth(d),.0008);return 1.-smoothstep(-w*.6,w*.6,d);}
// 映りこみ: 上は空、下は地面と建物の明るさ
vec3 env(vec3 r){vec3 g=mix(vec3(.13,.135,.13),vec3(.30,.31,.31),smoothstep(-.5,-.02,r.y));vec3 s=skyc(r);float b=texture(uNoise,vec2(atan(r.x,r.z)*.55,.37)).r;float hz=.02+.22*b;return mix(mix(g,mix(vec3(.30,.31,.30),vec3(.55,.56,.55),b),smoothstep(-.03,.03,r.y)),s,smoothstep(hz,hz+.05,r.y));}
void main(){vec3 n=normalize(vN),V=normalize(uCam-vP);float L=length(uCam-vP);bool inn=uE.x>.5;vec3 q=vO;float az=abs(q.z),k=vK;
 if(inn&&k>2.5&&k<5.5&&q.x>1.2)discard;bool back=!gl_FrontFacing;vec3 a=vec3(.0065,.0068,.0075);float gl=1.,ro=0.,em=0.;vec3 on=normalize(transpose(mat3(uM))*n);
 if(k<.5){
  vec2 wf=q.xy-vec2(1.1375,.29),wr=q.xy-vec2(-1.3175,.29);float w=min(length(wf),length(wr));
  if(az>.42&&w<.335&&q.y<.70)discard;
  bool gh=q.y>1.012;float sd=smoothstep(.55,.75,abs(on.z)),gls=0.,dk=0.,tr=0.;vec3 gc=vec3(0.);
  // 窓
  float A=(q.x-.93)+(q.y-1.02)*1.42;// 前の柱の線
  if(gh){float fw=max(max(A+.13,q.y-1.455),max(1.035-q.y,-.055-q.x)),rw=bx(q.xy-vec2(-.60,1.245),vec2(.43,.21),.05);rw=max(rw,-(q.x+1.02)-(1.46-q.y)*.12);
   if(abs(on.z)>.62){float g=min(fw,rw);gls=cv(g);tr=cv(g-.022)*(1.-gls);dk=cv(bx(q.xy-vec2(-1.17,1.25),vec2(.11,.20),.06))*.0;gc=q.x>-.1?vec3(.085,.098,.092):vec3(.030,.034,.036);
     // 中のいすの影
     float st=min(bx(q.xy-vec2(-.38,1.10),vec2(.10,.20),.05),bx(q.xy-vec2(-.38,1.32),vec2(.075,.07),.05));gc*=mix(1.,.35,cv(st));
     // 雨よけ
     if(gls>.5&&q.y>1.405&&q.x>-1.0)gc*=.35;}
   else if(on.x>.2){float g=max(max(az-(.745-(q.y-1.02)*.17),q.y-1.475),1.03-q.y);gls=cv(g);tr=cv(g-.02)*(1.-gls);gc=vec3(.075,.088,.085);float mr=min(bx(vec2(q.z,q.y)-vec2(0.,1.40),vec2(.11,.028),.02),min(bx(vec2(az-.36,q.y)-vec2(0.,1.30),vec2(.11,.07),.05),bx(vec2(az-.36,q.y)-vec2(0.,1.12),vec2(.20,.13),.08)));gc*=mix(1.,.38,cv(mr));
     if(uE.y>.5){float t=bx(vec2(q.z-.40,(q.y-1.17)*1.6),vec2(.125,.115),.012);if(t<0.){a=t>-.022?vec3(.62,.05,.04):vec3(.93,.80,.10);if(t<-.05&&abs(fract((q.y-1.17)*17.)-.5)<.17)a=vec3(.07,.07,.08);n=normalize(vN);o=fin(fog(lit(a,n,vP,shadowAt(vP,n),1.),vP),1.);return;}}}
   else if(on.x<-.2){float g=max(max(az-(.66-(q.y-1.02)*.10),q.y-1.47),1.075-q.y);g=max(g,(az-.60)*.9+(1.12-q.y));gls=cv(g);tr=cv(g-.018)*(1.-gls);gc=vec3(.012,.014,.016);}}
  if(gls>.5&&inn)discard;
  if(back){if(inn){a=q.y>1.47?vec3(.42,.41,.38):q.y>1.0?vec3(.20,.20,.19):vec3(.030,.031,.033);vec3 c=a*(.55+.45*max(dot(-n,vec3(0.,1.,0.)),0.)+.25);o=fin(c,1.);return;}o=vec4(.018,.018,.02,1.);return;}
  if(gls>0.&&gh){vec3 r=reflect(-V,n);float f=.05+.95*pow(1.-max(dot(n,V),0.),4.);vec3 c=gc*1.5+env(r)*min(1.,on.x<-.2&&abs(on.z)<.62?f*.8+.02:f+.10);vec3 b=a*lit(vec3(1.),n,vP,1.,1.)+env(r)*(.04+.5*pow(1.-max(dot(n,V),0.),4.));o=fin(fog(mix(b,c,gls),vP),1.);return;}
  if(tr>.5){a=vec3(.012);gl=.25;}
  if(abs(on.z)>.5){
   // 窓の下の細い銀の線
   if(abs(q.y-1.014)<.0075&&q.x<.86&&q.x>-1.05){a=vec3(.62);gl=.6;ro=.5;}
   // ドアのすき間
   float e=max(ln(q.x-(-.085-.02*smoothstep(1.02,1.45,q.y)),.012)*step(.36,q.y),max(ln(q.x-(.80+.02*sin(q.y*5.)),.012)*step(.62,q.y)*step(q.y,1.01),ln(length(wf)-.47,.012)*step(q.y,.62)*step(q.x,.86)*step(.36,q.y)));
   e=max(e,ln(q.x+1.015-.0*q.y,.012)*step(.70,q.y)*step(q.y,1.45));e=max(e,ln(length(wr)-.50,.012)*step(q.y,.70)*step(-1.05,q.x)*step(.36,q.y));e=max(e,ln(q.y-.36,.012)*step(-.95,q.x)*step(q.x,.80));if(q.y>1.455||q.y<.35)e=0.;
   if(q.x<-1.25&&q.x>-1.5&&q.z<0.)e=max(e,ln(length(q.xy-vec2(-1.40,.86))-.075,.008)*.7);
   a*=1.-.85*e;gl*=1.-.9*e;
   // 肩の線 (光の折れ目)
   n=normalize(n+vec3(0.,.16*exp(-pow((q.y-.925)/.02,2.))-.16*exp(-pow((q.y-.885)/.025,2.)),0.));
   // ドアの下の灰色の板 (みぞ入り)
   float pr=min(bx(q.xy-vec2(.36,.485),vec2(.40,.062),.03),bx(q.xy-vec2(-.46,.485),vec2(.345,.062),.03));if(pr<0.&&length(wr)>.52&&length(wf)>.49){a=vec3(.15,.153,.158);gl=.16;float g=bx(vec2(fract((q.x+.05)*3.4)-.5,(q.y-.485)*3.4),vec2(.36,.055),.05);a*=1.-.45*cv(g);if(pr>-.008)a*=.6;}
   // 前の羽根の銀の飾り
   float mk=bx(q.xy-vec2(.945,.80)+vec2(0.,(q.x-.945)*.12),vec2(.062,.030),.026);if(mk<0.){a=mk>-.007?vec3(.12):vec3(.66,.67,.66);gl=.5;}}
  // 車輪のまわりの灰色のふち
  if(az>.60&&w<.418&&q.y<.70){a=vec3(.085,.088,.092);gl=.10;if(w>.408)a*=.35;}
  // 前と後ろの下の灰色 (丸い灯のまわりも)
  if(q.x>1.30&&on.x>-.2){float g=min(q.y-.36,length(vec2((az-.66)*.92,q.y-.44))-.205);if(g<0.&&az>.42){a=vec3(.075,.078,.082);gl=.12;if(g>-.007)a*=.4;}
   // 口 (六角の網) と銀のわく
   vec2 p=vec2(az,q.y-.715);float gr=max(abs(p.y)-.124,az*.80+abs(p.y)*.62-.412);gr=max(gr,az-.47);if(gr<.020&&on.x>.35){if(gr>0.){a=vec3(.70,.71,.71);gl=.9;ro=.75;}else{vec2 h=vec2(q.z,q.y-.715)*vec2(13.2,20.);h.y*=1.;vec2 r=vec2(1.,1.732),e0=mod(h,r)-r*.5,e1=mod(h-r*.5,r)-r*.5,g0=dot(e0,e0)<dot(e1,e1)?e0:e1;g0=abs(g0);float d=.5-max(g0.x,dot(g0,normalize(r)));float t=1.-smoothstep(.09,.13,d);a=mix(vec3(.004),vec3(.055,.058,.062),t);gl=t*.22;if(gr>-.012)a*=.3;}}
   // 下の口
   else if(q.y>.345&&q.y<.565&&az<.44-(q.y-.345)*.25&&on.x>.3){a=vec3(.008);gl=.05;if(abs(fract(q.y*17.)-.5)<.2)a=vec3(.03);if(abs(fract(q.z*7.)-.5)<.03)a=vec3(.03);}
   // ボンネットのすき間
   float hd=max(q.y-.885,0.);if(az<.80&&on.y>.3&&q.x<1.62){float e=ln(az-(.745-.10*smoothstep(1.1,1.7,q.x)),.012);a*=1.-.8*e;gl*=1.-.8*e;}
   if(on.x>.3&&az<.48){float e=ln(q.y-.872,.011);a*=1.-.8*e;gl*=1.-.8*e;}}
  if(q.x<-1.40&&on.x<.3){float g=min(q.y-.40,length(vec2((az-.67)*.9,q.y-.47))-.19);if(g<0.){a=vec3(.075,.078,.082);gl=.12;if(g>-.007)a*=.4;}
   if(on.x<-.4){// 番号の板のまわりの銀のわく (下が細い)
    vec2 p=vec2(az,q.y-.815);float g=max(abs(p.y)-.118,az*.93-p.y*.42-.268);if(g<.022){if(g>0.){a=vec3(.70,.71,.71);gl=.9;ro=.7;}else{a=vec3(.012);gl=.3;}}
    // 後ろの扉のすき間
    float e=max(ln(bx(vec2(az,q.y-1.02),vec2(.70-.12*smoothstep(1.1,.6,q.y),.44),.10),.012),0.);a*=1.-.8*e;gl*=1.-.8*e;
    if(bx(vec2(q.z,q.y-1.495),vec2(.13,.010),.008)<0.)a=vec3(.25+.8*uE.z,.01,.01);}}
  if(gh&&q.y<1.03)a*=.6;
 }else if(k<1.5){a=vec3(.008);gl=0.;}
 else if(k<2.5){float r=length(vU);a=vec3(.030);gl=.05;if(abs(on.z)>.5||r<.99){if(r>.725){a=vec3(.034+.012*step(.9,r));if(abs(r-.80)<.006||abs(r-.90)<.006)a*=.6;}else{float t=atan(vU.y,vU.x),s=abs(fract(t/6.2832*10.+.5)-.5)*6.2832/10.*r;float sp=cv((s-mix(.046,.066,r/.72))*.29);float rim=max(cv((.655-r)*.29),cv((r-.155)*.29));float m=max(rim,sp*step(.10,r));a=mix(vec3(.018),vec3(.86,.865,.87),m);if(m<.5&&r<.55)a=vec3(.05);gl=.12*m;ro=.2;if(r<.075)a=vec3(.10);if(r>.71)a=vec3(.25);}}}
 else if(k<3.5){float r=length(vU);vec3 rf=reflect(-V,n);a=mix(vec3(.62,.64,.64),vec3(.30,.32,.33),smoothstep(.2,.75,r));float t=atan(vU.y,vU.x);a*=.80+.25*smoothstep(.3,.7,texture(uNoise,vec2(t*.6,r*.35)).r)-.18*step(.92,fract(t*5.1));if(length(vU-vec2(0.,-.06))<.30)a=mix(vec3(.80),vec3(.30),smoothstep(.10,.30,length(vU-vec2(0.,-.06))));if(length(vU-vec2(.0,.58))<.13)a=vec3(.62,.40,.16);if(r>.86){a=vec3(.78);ro=.8;}gl=.9;em=uE.w*.5*step(r,.5);}
 else if(k<4.5){float r=length(vU);a=r>.83?vec3(.74):r>.52?mix(vec3(.62,.50,.50),vec3(.80,.70,.70),smoothstep(.52,.8,r)):mix(vec3(.75,.09,.07),vec3(.42,.015,.02),smoothstep(.0,.5,r));if(r<=.52&&abs(fract(r*9.)-.5)<.12)a*=1.25;ro=r>.83?.7:0.;gl=.7;em=uE.z*step(r,.55)*1.1;}
 else if(k<5.5){a=vec3(.66,.67,.67);gl=.9;ro=.7;}
 else if(k<6.5){a=vec3(.0065);if(on.x<-.75)a=vec3(.25);}
 else if(k<7.5){float r=length(vU);a=r>.76?vec3(.70):r>.40?vec3(.02):vec3(.42,.44,.45);if(r<=.40&&abs(vU.y)<.06)a=vec3(.1);gl=r>.76?.9:.4;ro=r>.76?.7:0.;}
 else if(k<8.5){float r=length(vU);a=r>.76?vec3(.70):r>.42?vec3(.02):vU.x*sign(q.z)>0.?vec3(.55,.56,.56):vec3(.60,.25,.04);if(r<=.42&&abs(vU.y)>.24)a=vec3(.02);gl=r>.76?.9:.4;ro=r>.76?.7:0.;}
 else if(k<9.5){a=vec3(.010);gl=.12;}
 else if(k<10.5){a=vec3(.80,.62,.018);if(bx(vec2(q.z,q.y-(q.x>0.?.4825:.8175)),vec2(.158,.076),.01)>0.)a*=.72;gl=.08;}
 else if(k<11.5){a=vec3(.62,.63,.635);gl=.10;ro=.2;if(q.x>0.&&q.y<.27&&abs(fract(q.z*4.2+.5)-.5)<.17)a*=.55;}
 else if(k<21.5){a=k<20.5?vec3(.030,.031,.033):vec3(.055,.056,.060);gl=.02;}
 else if(k<22.5){a=vec3(.012);if(on.x<-.5){vec2 p=vec2(q.z-.36,q.y-1.03);float r=length(p);if(r<.040){float t=atan(p.y,p.x);a=vec3(.03);if(r>.032&&abs(fract(t*2.2)-.5)>.36)a=vec3(.8);}if(abs(p.x)>.06&&abs(p.x)<.13&&abs(p.y)<.018)a=vec3(.10,.30,.32);}}
 else if(k<23.5){a=vec3(.010,.014,.018);gl=.5;}
 else if(k<24.5){a=vec3(.016);gl=.05;}
 else if(k<25.5){a=vec3(.060,.060,.064);gl=0.;}
 else{a=vec3(.85,.56,.02);if(fract((q.x+q.y)*7.)<.42)a=vec3(.02);gl=.05;}
 if(dot(n,V)<0.)n=-n;if(k>19.5&&k<25.5){vec3 c=a*(.55+.55*max(n.y,0.)+.15*max(-n.x,0.));o=fin(c+env(reflect(-V,n))*.03*gl,1.);return;}
 float sh=shadowAt(vP+vec3(0.,.03,0.),n);float ao=mix(.45,1.,smoothstep(.12,.55,q.y));vec3 c=lit(ro>.6?a*.42:a,n,vP,sh,ao*(.6+.4*max(n.y+.4,0.)));vec3 r=reflect(-V,n);float f=pow(1.-max(dot(n,V),0.),4.);
 vec3 er=env(r)*ao;c+=er*gl*(ro>0.?ro*a:vec3(.065+.60*f));c+=SUNC*pow(max(dot(r,uSun),0.),60.)*gl*.5*sh;c+=(k>3.5&&k<4.5||k<.5?vec3(1.,.06,.04):vec3(1.,.95,.8))*em;o=fin(fog(c,vP),1.);}`];
SH.rides=[`layout(location=0)in vec3 aP;uniform mat4 uM;uniform float uY;out vec3 vP;out vec2 vQ;void main(){vec3 p=(uM*vec4(aP,1.)).xyz;p-=uSun*(max(p.y-uY,0.)/uSun.y);p.y=uY+.035;vP=p;vQ=aP.xz;gl_Position=uVP*vec4(p,1.);}`,
LIT+`in vec3 vP;in vec2 vQ;void main(){o=vec4(.035,.035,.045,.34*shadowAt(vP,vec3(0,1,0))+.16);}`];
// 描く道具。S.ride={x,y,z,yaw,pitch,roll,st(前輪の向き),sp(車輪の回り),br,li,tk(駐禁の紙),lk(車輪止め),inn(中から見る),off}
function rideGL(gl,buf,vao){const M=rideMesh(),v=vao([[buf(M.d),9,0,[[0,3],[1,3],[2,1],[3,2]]]]);
 const mat=r=>{const s=Math.sin(r.yaw),c=Math.cos(r.yaw),p=r.pitch||0,o=r.roll||0,cp=Math.cos(p),sp=Math.sin(p),f=[s*cp,sp,c*cp],R=[-c,0,s],u=cross(R,f),co=Math.cos(o),so=Math.sin(o),R2=[0,1,2].map(i=>R[i]*co+u[i]*so),u2=[0,1,2].map(i=>u[i]*co-R[i]*so);return new Float32Array([...f,0,...u2,0,...R2,0,r.x,r.y,r.z,1])};
 return{draw(q,U,r){if(!r||r.off)return;gl.uniformMatrix4fv(U(q,'uM'),false,mat(r));gl.uniform4f(U(q,'uD'),r.st||0,r.sp||0,0,0);gl.uniform4f(U(q,'uE'),r.inn?1:0,r.tk?1:0,r.br||0,r.li||0);gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,r.inn?M.cab:M.ext);if(r.lk)gl.drawArrays(gl.TRIANGLES,M.cab,M.all-M.cab)},
  shade(q,U,r){if(!r||r.off)return;gl.uniformMatrix4fv(U(q,'uM'),false,mat(r));gl.uniform1f(U(q,'uY'),r.y);gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,M.ext)}}}
