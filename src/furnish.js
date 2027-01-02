// ---------- 家具 ----------
// 体育館の壁: 下は赤茶の板、上は明るい壁。長い側に緑の手すりの通路 (絵だけ。頭より上なので当たりはない)
function gymWalls(c,G,f,q,B,LC){const wd=LC('#a87a58'),wl=LC('#8a5f42'),gr=LC('#2f9a5b'),cr=LC('#dcd8cc'),gl=LC('#dfeaf0'),top=c.top||7,w=q[2]-q[0],d=q[3]-q[1];
 for(let k=0;k<4;k++){const h=k&1,lo=h?q[0]:q[1],hi=h?q[2]:q[3],cc=q[k],s=k<2?1:-1,R=(u0,u1,t0,t1)=>{const a=cc+s*t0,b=cc+s*t1,m=Math.min(a,b),n=Math.max(a,b);return h?[u0,m,u1,n]:[m,u0,n,u1]};
  const gap=[];for(const e of c.dr)if(e.ax==(h?0:1)&&Math.abs(e.c-cc)<.2){const D=e.ex&&G.doors.find(o=>o.ax==e.ax&&Math.abs(o.c-e.c)<.1&&Math.abs(o.u-e.u)<.1),x=D?D.w+.14:1.08;gap.push([e.u-x,e.u+x])}gap.sort((a,b)=>a[0]-b[0]);
  const P=(a,b)=>{if(b-a<.3)return;B(R(a,b,0,.15),.1,2.7,wd);B(R(a,b,0,.18),0,.12,wl);B(R(a,b,0,.18),2.7,2.78,wl);const n=Math.max(1,Math.round((b-a)/1.9));for(let i=1;i<n;i++){const u=a+(b-a)*i/n;B(R(u-.02,u+.02,0,.165),.12,2.7,wl);if(i%3==1)B(R(u+.3,u+1.2,0,.17),.35,.75,LC('#e9e7df'),12)}};
  let u=lo+.1;for(const g of gap){P(u,g[0]);u=Math.max(u,g[1]);B(R(g[0]-.02,g[0]+.1,0,.2),0,2.4,gr);B(R(g[1]-.1,g[1]+.02,0,.2),0,2.4,gr);B(R(g[0]-.02,g[1]+.02,0,.2),2.3,2.44,gr)}P(u,hi-.1);
  const long=h?w>=d:d>w;if(long){B(R(lo+.1,hi-.1,.1,1.15),3.3,3.45,cr);B(R(lo+.1,hi-.1,1.13,1.19),3.24,3.62,gr);B(R(lo+.1,hi-.1,1.12,1.18),4.28,4.36,gr);B(R(lo+.1,hi-.1,1.14,1.16),3.95,3.99,gr);for(let v=lo+.6;v<hi-.3;v+=2.2)B(R(v,v+.05,1.12,1.18),3.6,4.3,gr)}else B(R(lo+.1,hi-.1,.08,.16),3.3,3.5,gr);
  if(top>6){const n=Math.floor((hi-lo-1)/2.6);for(let i=0;i<n;i++){const v=(lo+hi)/2+(i-n/2)*2.6;B(R(v+.1,v+2.5,.08,.16),top-2.3,top-1.1,gl,5)}}
  if(k==(w>=d?0:1)){const m=lo+(hi-lo)*.7;B(R(m-.35,m+.35,.1,.2),top>6?4.0:3.6,top>6?4.7:4.2,LC('#f4f4f0'));B(R(m-.02,m+.02,.2,.215),top>6?4.34:3.9,top>6?4.62:4.1,LC('#222'));B(R(m-.02,m+.2,.2,.215),top>6?4.33:3.89,top>6?4.37:3.93,LC('#222'))}}
 // 屋根のはり
 const X=w>=d,L=X?w:d;for(let v=3;v<L-1;v+=4.6){const a=X?[q[0]+v-.06,q[1]+.1,q[0]+v+.06,q[3]-.1]:[q[0]+.1,q[1]+v-.06,q[2]-.1,q[1]+v+.06];B(a,top-.28,top-.04,LC('#c9cdcf'))}}
// 図書館1階の入口の中 (写真): 市松の床、灰色のマット、こい茶のわくのガラス、内がわの引き戸
function libVes({B,sol,G,f}){const st=LC('#33261f'),wh=LC('#efeeea'),al=LC('#c3c6c6'),or=LC('#e08a2e'),dk=LC('#23211f'),x0=-25.8,x1=-20.8,Z=43.8,pane=(a,b,c,d,y0,y1)=>{const p=rotA(a,b,G.a),e=rotA(c,d,G.a);GLS.push([p[0],p[1],e[0],e[1],y0,y1])};
 // 内がわ: 戸は左より、右は大きいガラス
 const zR=(a,b,y0,y1)=>B([a,Z-.05,b,Z+.05],y0,y1,st);for(const x of[-25.68,-24.75,-22.55,-21.72,-20.92])zR(x-.05,x+.05,0,2.7);zR(-25.7,-20.9,2.08,2.26);zR(-25.7,-20.9,2.62,2.72);for(const[a,b]of[[-25.63,-24.8],[-22.5,-21.77],[-21.67,-20.97]]){zR(a,b,0,.1);pane(a,Z,b,Z,.1,2.08);sol([a-.05,Z-.07,b+.05,Z+.07])}for(const[a,b]of[[-25.63,-24.8],[-24.7,-22.6],[-22.5,-21.77],[-21.67,-20.97]])pane(a,Z,b,Z,2.26,2.62);
 B([-23.8,Z+.05,-23.5,Z+.09],2.12,2.18,dk);swing(G.a,0,Z,-24.7,-22.6,-1,(D,w)=>{D(0,w,.02,.12,st);D(0,.05,.12,2.02,st);D(w-.05,w,.12,2.02,st);D(0,w,2.0,2.07,st);return[.05,w-.05,.12,2.0]});
 // 両わき: 天井までのガラス
 for(const X of[x0,x1]){for(const z of[44.0,45.13,46.27,47.4])B([X-.05,z-.04,X+.05,z+.04],0,2.7,st);B([X-.05,44,X+.05,47.4],0,.1,st);B([X-.05,44,X+.05,47.4],2.62,2.72,st);pane(X,44,X,47.4,.1,2.62)}
 // 白い細い板の天井
 for(let i=0;i<32;i++)B([x0+.12+i*.15,Z+.12,x0+.23+i*.15,47.4],3.2,3.24,wh);B([-23.5,45.4,-23.1,45.8],3.18,3.22,wh);
 // 灰色のマット
 B([-24.35,44.75,-22.3,47.4],0,.014,LC('#6f7473'));for(let i=0;i<7;i++)for(let j=0;j<9;j++)if((i*3+j*5)%4)B([-24.3+i*.285,44.8+j*.285,-24.3+i*.285+.2+(i+j)%2*.06,44.82+j*.285],.014,.017,LC('#565b5a'));
 // 左: 立てた白板 (だいだいのわくの紙は色だけ)、充電器の台、案内図の台 (図は写さず、うすい色の面だけ)
 {const x=-25.35,z=44.25;B([x-.33,z-.015,x+.33,z+.015],.75,1.6,wh);B([x-.24,z+.015,x+.24,z+.02],.8,1.56,or);B([x-.2,z+.02,x+.2,z+.024],.84,1.52,LC('#f4efe2'));for(const s of[-.34,.32])B([x+s,z-.02,x+s+.025,z+.02],0,1.62,al);B([x-.33,z-.02,x+.33,z+.02],.22,.25,al);sol([x-.36,z-.1,x+.36,z+.1])}
 {const z=44.85;B([-25.6,z-.3,-25.0,z+.3],0,.06,wh);B([-25.42,z-.2,-25.27,z+.2],.06,1.75,wh);B([-25.27,z-.15,-25.265,z+.15],.95,1.6,LC('#3b4b5c'));B([-25.4,z-.2,-25.24,z+.2],1.75,1.98,LC('#8ec3d8'));sol([-25.6,z-.3,-25.0,z+.3])}
 {for(let i=0;i<8;i++){const u=i/8;B([-25.55+u*.55,45.5,-25.475+u*.55,46.9],1.24-u*.5,1.33-u*.5,wh)}for(const[z,c2]of[[45.62,'#e3b9a8'],[46.05,'#a8cdb8'],[46.48,'#9dbcd8']])for(let i=2;i<7;i++){const u=i/8;B([-25.55+u*.55,z,-25.48+u*.55,z+.3],1.33-u*.5,1.335-u*.5,LC(c2))}for(const z of[45.5,46.86]){B([-25.55,z,-25.5,z+.04],0,1.28,al);B([-25.02,z,-24.97,z+.04],0,.8,al);B([-25.55,z,-24.97,z+.04],.03,.07,al)}B([-25.5,46,-25.1,46.45],.04,.2,wh);sol([-25.6,45.45,-24.93,46.93])}
 // 右: 銀の板の台、黒板、かさの袋の台、銀のかさ立て、黄緑のしずく取り
 B([-21.95,44.1,-21.65,44.18],0,1.25,al);B([-21.93,44.18,-21.67,44.2],.95,1.2,LC('#f3d95a'));sol([-22,44.05,-21.6,44.22]);
 {B([-21.5,44.2,-20.98,44.24],.1,1.15,dk);for(const x of[-21.53,-20.99])B([x,44.19,x+.04,44.25],0,1.2,or);B([-21.53,44.19,-20.95,44.25],1.15,1.2,or);sol([-21.55,44.15,-20.9,44.3])}
 B([-21.4,44.5,-21.15,44.75],0,.05,wh);B([-21.32,44.55,-21.22,44.7],.05,1.05,wh);B([-21.36,44.5,-21.18,44.75],.35,.62,wh);
 {const a=[-21.42,44.85,-20.98,45.95];B(a,.06,.55,al);B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],.55,.57,LC('#7d8182'));for(let i=0;i<3;i++)for(let j=0;j<8;j++)B([a[0]+.05+i*.13,a[1]+.05+j*.13,a[0]+.13+i*.13,a[1]+.13+j*.13],.57,.573,LC('#3a3d3e'))}
 B([-21.5,46.05,-20.95,46.65],0,.09,LC('#d5d6d3'));{const x=-21.22,z=46.35,g=LC('#8fdc2c');for(const[p,v]of[[.2,.1],[.1,.2],[.16,.16]]){B([x-p,z-v,x+p,z+v],.09,.62,g);B([x-p,z-v,x+p,z+v],.62,.78,wh)}B([x-.12,z-.02,x+.12,z+.02],.78,.92,wh)}sol([-21.5,44.45,-20.93,46.68])}
// 奥の広い部屋: 四角い明かり、太い柱、車輪つきの白い机といす、丸机、受付の机。入口から見えない奥の並べ方は想像
function libCore({B,sol,G,f,q,free,table,mon,chair}){const wh=LC('#f0efeb'),bg=LC('#e6ddcc'),gr=LC('#a9acad'),gn=LC('#8fc24a'),pk=LC('#d8707a'),wd=LC('#c79a62'),dk=LC('#2a2a2c'),lamp=LC('#fffdf4'),inn=(x,z)=>x>=q[0]&&x<q[2]&&z>=q[1]&&z<q[3];
 const ch=(x,z,dx,dz,c)=>{const h=.21;B([x-h,z-h,x+h,z+h],.42,.47,c);B(dx?[x+dx*h-.02,z-h,x+dx*h+.02,z+h]:[x-h,z+dz*h-.02,x+h,z+dz*h+.02],.58,.84,c);for(const e of[-1,1])for(const g of[-1,1])B([x+e*h-.015,z+g*h-.015,x+e*h+.015,z+g*h+.015],0,e*dx+g*dz>0?.6:.42,gr)};
 const cs=[wh,gn,wh,pk,wh,wh];let n=0;
 // 白い長机
 for(const[x,z]of[[-35.9,39.2],[-32.7,39.2],[-29.6,39.2],[-35.9,42.4],[-32.7,42.4],[-29.6,42.4],[-35.9,45.6],[-32.7,45.6],[-18.4,39.25],[-15.6,39.25],[-18.4,42.4],[-15.6,42.4],[-18.4,45.55],[-15.6,45.55],[-11.7,42.4],[-11.7,45.55],[-11.7,39.25],[-15.8,35.6],[-11.7,36.2],[-18.8,33.4],[-15.9,32.4]]){n++;if(!inn(x,z))continue;const a=[x-.75,z-.92,x+.75,z+.92];if(!free(a))continue;sol(a);B([x-.75,z-.36,x+.75,z+.36],.68,.72,wh);for(const e of[-.6,.6]){B([x+e-.025,z-.03,x+e+.025,z+.03],.08,.68,gr);B([x+e-.02,z-.3,x+e+.02,z+.3],.06,.1,gr);for(const g of[-.3,.3])B([x+e-.03,z+g-.03,x+e+.03,z+g+.03],0,.06,dk)}for(const s of[-1,1])for(const e of[-.37,.37])ch(x+e,z+s*.68,0,s,cs[(n*5+(s>0?2:0)+(e>0?1:0))%6])}
 // 木の丸机
 for(const[x,z]of[[-28.6,45.6],[-21.9,40.6],[-25.6,40.4]]){if(!inn(x,z))continue;const a=[x-.9,z-.9,x+.9,z+.9];if(!free(a))continue;sol(a);for(const[p,v]of[[.55,.25],[.25,.55],[.43,.43]])B([x-p,z-v,x+p,z+v],.68,.72,wd);B([x-.04,z-.04,x+.04,z+.04],0,.68,gr);B([x-.25,z-.03,x+.25,z+.03],0,.05,gr);for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])ch(x+dx*.72,z+dz*.72,dx,dz,wh)}
 // 太い柱。入口の正面の右の柱に画面
 for(const[x,z]of[[-34.2,37.6],[-27.6,37.6],[-20.9,37.6],[-14.6,37.5],[-20.9,32.2]])if(inn(x,z)){const a=[x-.38,z-.38,x+.38,z+.38];sol(a);B(a,0,3.28,bg);B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],0,.1,LC('#8b8276'));if(x==-20.9&&z>35){B([x-.27,z+.38,x+.27,z+.42],1.0,1.95,dk);B([x-.24,z+.42,x+.24,z+.425],1.04,1.91,LC('#6fa3d0'),19)}}
 // 受付の机 (左の奥) と、うしろの黒い台
 if(inn(-24,32)){const a=[-26.4,34.2,-24.2,34.95];sol(a);B(a,.68,.73,LC('#d9c4a2'));B([a[0],a[3]-.04,a[2],a[3]],.1,.7,wh);for(const x of[a[0],a[2]-.05])B([x,a[1],x+.05,a[3]],0,.68,gr);mon(-25.9,34.5,0,-1);ch(-25.2,33.8,0,-1,dk);
  const e=[-23.6,31.15,-22.0,31.6];if(free(e)){sol(e);B(e,0,1.1,dk)}}
 // 車輪つきの白板と、黒い画面の台
 for(const[x,z,v]of[[-27.0,46.0,1],[-37.2,35.0,1],[-20.0,36.0,0],[-11.0,34.4,1]])if(inn(x,z)){const a=v?[x-.28,z-.9,x+.28,z+.9]:[x-.9,z-.28,x+.9,z+.28];if(!free(a))continue;sol(a);B(v?[x-.02,z-.88,x+.02,z+.88]:[x-.88,z-.02,x+.88,z+.02],.75,1.85,LC('#f5f6f5'));B(v?[x-.025,z-.9,x+.025,z+.9]:[x-.9,z-.025,x+.9,z+.025],.71,.76,gr);for(const s of[-.85,.85]){B(v?[x-.03,z+s-.03,x+.03,z+s+.03]:[x+s-.03,z-.03,x+s+.03,z+.03],.05,1.88,gr);B(v?[x-.27,z+s-.03,x+.27,z+s+.03]:[x+s-.03,z-.27,x+s+.03,z+.27],.04,.09,gr)}}
 // 天井の四角い明かり
 for(let x=-36.4;x<-11;x+=3.1)for(let z=32.4;z<47;z+=3.0)if(inn(x-.35,z-.35)&&inn(x+.35,z+.35)){B([x-.36,z-.36,x+.36,z+.36],3.2,3.28,wh);B([x-.31,z-.31,x+.31,z+.31],3.18,3.2,lamp,19)}}
// c: 部屋 G: 建物 f: 階 r: 乱数 L: 絵の箱の行き先 cube/box: interior.js の道具
// 保健体育棟のホール、ろうか、入ってすぐの教室 (動画から)。棚とロッカーは空の形で、はり紙と持ち物は入れない
function ftoFurn(t,B,sol,LC,C){const gy=LC('#9b9ea0'),lg=LC('#b5b7b6'),cr=LC('#d9d2bd'),wh=LC('#eeede8'),bl=LC('#2f6fae'),wd=LC('#a59477'),dk=LC('#26282b'),st=LC('#c9cccd'),lamp=LC('#fffaf0'),br=LC('#5b4a3c');
 // 灰色のロッカーの列: s は戸の向き (1=z大, -1=z小, 2=x大, -2=x小)
 const lock=(x0,z0,x1,z1,h,c,s,row=2,w=.38,top)=>{const a=[x0,z0,x1,z1],X=Math.abs(s)==1,L=X?x1-x0:z1-z0,n=Math.max(1,Math.round(L/w)),d=c.map(v=>v*.55),e=X?(s>0?z1:z0):(s>0?x1:x0),q=Math.sign(s)*.008;sol(a);B(a,0,h,c);if(top)B([x0-.02,z0-.02,x1+.02,z1+.02],h,h+.03,top);const F=(u0,u1,y0,y1,c)=>B(X?[u0,Math.min(e,e+q),u1,Math.max(e,e+q)]:[Math.min(e,e+q),u0,Math.max(e,e+q),u1],y0,y1,c),o=X?x0:z0;for(let i=0;i<=n;i++)F(o+L*i/n-.006,o+L*i/n+.006,.06,h-.02,d);for(let j=0;j<=row;j++)F(o,o+L,.06+(h-.08)*j/row-.006,.06+(h-.08)*j/row+.006,d);for(let i=0;i<n;i++)for(let j=0;j<row;j++){const u=o+L*(i+.82)/n,y=.06+(h-.08)*(j+.55)/row;F(u-.02,u+.02,y-.05,y+.05,LC('#6d7072'));for(let k=0;k<3;k++)F(o+L*(i+.25)/n,o+L*(i+.62)/n,.06+(h-.08)*(j+.86)/row-k*.03,.072+(h-.08)*(j+.86)/row-k*.03,d)}};
 // 青いすのこ
 const suno=(x0,z0,x1,z1)=>{const X=x1-x0>z1-z0,L=X?z1-z0:x1-x0,n=Math.round(L/.11);for(let i=0;i<n;i++){const u=i/n*L;B(X?[x0,z0+u,x1,z0+u+.075]:[x0+u,z0,x0+u+.075,z1],.02,.05,bl)}};
 // くつ棚: あいた箱の列
 const cub=(x0,z0,x1,z1,h,c,rows,cols,s)=>{const X=Math.abs(s)==1,k=c.map(v=>v*.35);sol([x0,z0,x1,z1]);B([x0,z0,x1,z1],0,h,k);const e=.03,E=X?(s>0?[z0,z1+e]:[z0-e,z1]):(s>0?[x0,x1+e]:[x0-e,x1]),L=X?x1-x0:z1-z0,o=X?x0:z0;for(let j=0;j<=rows;j++)B(X?[x0,E[0],x1,E[1]]:[E[0],z0,E[1],z1],h*j/rows-(j?.025:0),h*j/rows+(j?0:.03),c);for(let i=0;i<=cols;i++){const u=o+(L-.025)*i/cols;B(X?[u,E[0],u+.025,E[1]]:[E[0],u,E[1],u+.025],0,h,c)}};
 const A=-11*Math.PI/180,gl=(x0,z0,x1,z1,y0,y1)=>{const p=rotA(x0,z0,A),q=rotA(x1,z1,A);GLS.push([p[0],p[1],q[0],q[1],y0,y1])};
 if(t=='htlob'){// すけるガラス: 玄関の左右と上、東のかべ
  for(const[a,b,y0,y1]of[[27.12,28.3,.1,2.1],[28.3,29.43,.1,2.1],[31.57,32.8,.1,2.1],[32.8,34.08,.1,2.1],[27.12,29.47,2.15,2.7],[29.5,31.5,2.15,2.7],[31.55,34.08,2.15,2.7]])gl(a,-231.44,b,-231.44,y0,y1);gl(34.14,-235.72,34.14,-231.75,.1,2.7);
  B([32.84,-231.6,34.06,-231.585],.1,2.1,LC('#c3ccca'));B([27.14,-231.6,28.28,-231.585],.1,1.5,LC('#c3ccca'));
  // 左のガラスの前と、階段の手前の背の高いロッカー、まん中の灰色のロッカーの島と植物、青いすのこ
  lock(27.6,-232.05,29.3,-231.65,1.85,cr,-1,4,.34);suno(27.6,-232.5,29.3,-232.12);lock(27.0,-232.98,27.42,-231.62,1.85,cr,2,4,.34);suno(27.45,-232.98,27.6,-232.52);
  lock(28.45,-234.4,30.4,-233.35,1.0,gy,2,2,.35,LC('#ddd6c2'));for(const z of[-233.35,-234.4])for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=28.45+i*.39,q=z>-234?.008:-.008;B([x+.015,Math.min(z,z+q),x+.375,Math.max(z,z+q)],.07+j*.46,.51+j*.46,LC('#c9cdcf'))}
  suno(28.45,-233.3,30.4,-232.92);suno(28.45,-234.83,30.4,-234.45);suno(30.45,-234.4,30.75,-233.35);
  for(const[x,z,h]of[[28.9,-233.9,.95],[29.25,-234.15,.5],[29.5,-233.8,.45]]){B([x-.08,z-.08,x+.08,z+.08],1.03,1.17,wh);for(let i=0;i<22;i++){const t=i*2.4,r=.05+.2*((i*7)%10)/10,y=1.17+h*(.15+.8*((i*3)%11)/11),X=x+Math.cos(t)*r,Z=z+Math.sin(t)*r,k=i%2;B([X-(k?.09:.018),Z-(k?.018:.09),X+(k?.09:.018),Z+(k?.018:.09)],y,y+.05,LC(i%3?'#5b7a45':'#466436'))}B([x-.012,z-.012,x+.012,z+.012],1.17,1.17+h*.9,LC('#5a6a3c'))}
  lock(33.6,-235.2,34.05,-232.6,1.85,cr,-2,4,.38);suno(33.1,-235.1,33.55,-232.7);
  // 教室の戸の左の白い低い棚、右の灰色のくつ棚と段ボール箱、消火器、こい青のけいじ板
  cub(28.0,-235.85,29.0,-235.55,1.1,wh,5,1,1);cub(27.05,-235.85,27.95,-235.52,1.75,LC('#d5d3cc'),7,4,1);cub(31.75,-235.85,33.0,-235.5,1.7,lg,5,3,1);B([28.2,-235.89,28.95,-235.86],1.45,2.2,LC('#24407f'));B([28.17,-235.9,28.98,-235.875],1.42,2.23,st);
  B([33.08,-235.86,33.4,-235.55],0,.3,LC('#b99566'));for(const[r,q]of[[.07,.045],[.045,.07]])B([31.55-r,-235.75-q,31.55+r,-235.75+q],.02,.5,C.red);B([31.52,-235.77,31.58,-235.7],.5,.58,dk);
  for(let i=0;i<30;i++)B([27.05+i*.24,-235.95,27.064+i*.24,-231.6],2.835,2.845,LC('#6d7072'));for(const x of[28.6,31.4])for(const e of[-.09,.03])B([x-.6,-233.4+e,x+.6,-233.34+e],2.8,2.838,lamp,19);B([27.0,-235.9,27.16,-233.05],2.5,2.86,wh)}
 else if(t=='htcor'){// 灰色のロッカーの島の上に植物、左 (南) の背の高いロッカー、右の木のくつ棚、天井の配管
  cub(17.2,-235.9,20.8,-235.56,1.1,wd,4,10,1);cub(9.0,-235.9,11.4,-235.56,1.1,wd,4,7,1);
  for(const[z,r,c]of[[-235.6,.07,'#d3d1ca'],[-235.38,.045,'#c3c1ba'],[-233.4,.06,'#d3d1ca']])B([-2.8,z-r,26.9,z+r],2.6-r,2.6+r,LC(c));{const tr=LC('#a5a8a8'),rd=LC('#8b8478'),cp=LC('#cfcabd'),zt=-234.92;B([-2.8,zt-.16,26.6,zt+.16],2.5,2.515,tr);for(const s of[-1,1])B([-2.8,zt+s*.16-.008,26.6,zt+s*.16+.008],2.5,2.57,st);B([-2.8,zt-.1,26.6,zt-.04],2.515,2.545,LC('#d8d5cc'));B([-2.8,zt+.02,26.6,zt+.06],2.515,2.54,LC('#55575a'));for(let x=26.2,i=0;x>-2.6;x-=1.45,i++){B([x-.02,zt-.24,x+.02,zt+.24],2.47,2.5,rd);for(const s of[-1,1])B([x-.006,zt+s*.21-.006,x+.006,zt+s*.21+.006],2.5,2.87,rd);B([x-.72,-235.88,x-.685,i%2?-233.12:-234.1],2.7,2.735,i%3?cp:rd);if(i%3==0){B([x-.45,-233.9,x-.41,-233.12],2.62,2.66,cp);B([x-.3,-233.5,x-.26,-233.46],2.64,2.87,rd)}}for(const[z,r,y]of[[-234.02,.022,2.68],[-233.92,.016,2.66],[-233.2,.02,2.56]])B([-2.8,z-r,26.6,z+r],y-r,y+r,cp)}
  for(let x=-1.4;x<26;x+=3.6)B([x,-234.32,x+1.25,-234.2],2.78,2.83,lamp,19)}
 else{// 教室: 前 (北) に広い白板とつり下げの映写機、3列の木目の長机と白いいす、うしろに小さい流し
  const zN=-246.75;B([27.4,zN-.02,32.8,zN+.03],.85,2.15,wh,14);for(const y of[.81,2.15])B([27.35,zN-.03,32.85,zN+.06],y,y+.04,st);B([27.4,zN+.03,32.8,zN+.1],.82,.85,st);
  B([29.75,-244.5,30.15,-244.1],2.2,2.36,wh);B([29.92,-244.33,29.98,-244.27],2.36,2.85,st);B([29.86,-244.52,30.04,-244.5],2.24,2.32,dk);for(const x of[27.3,32.9])B([x-.02,-246.4,x+.02,-243.4],2.72,2.76,st);
  {const a=[32.6,-246.2,33.6,-245.6];sol(a);B(a,.66,.7,wd);B([a[0]+.03,a[1]+.03,a[2]-.03,a[3]-.03],0,.66,LC('#d8d6cf'))}
  const sh=LC('#cfcfca'),T2=(x,z,w)=>{const a=[x,z,x+w,z+.45];sol([x,z,x+w,z+.95]);B([x-.008,z-.008,x+w+.008,z+.458],.678,.7,dk);B(a,.7,.716,LC('#b3a470'));B([x+.08,z+.06,x+w-.08,z+.36],.57,.585,dk);for(const e of[.12,w-.15]){B([x+e-.01,z+.19,x+e+.045,z+.28],.04,.6,dk);B([x+e-.005,z+.03,x+e+.04,z+.42],.6,.68,dk);B([x+e-.015,z+.02,x+e+.05,z+.45],0,.045,dk)}
   for(const u of[w*.27,w*.73]){const X=x+u,Z=z+.7;for(const[h,a,b,p,q]of[[.15,-.215,-.19,.415,.44],[.195,-.19,-.14,.42,.445],[.215,-.14,.13,.42,.445],[.2,.13,.18,.425,.46],[.15,.17,.205,.44,.545],[.185,.18,.21,.545,.565],[.215,.18,.21,.565,.72],[.205,.181,.211,.72,.745],[.18,.182,.212,.745,.76],[.14,.183,.213,.76,.768]])B([X-h,Z+a,X+h,Z+b],p,q,sh);for(const s of[-1,1])B([X+s*.205-.012,Z-.13,X+s*.205+.012,Z+.13],.445,.462,sh);for(const s of[-1,1])B([X+s*.215-.011,Z+.135,X+s*.215+.011,Z+.2],.585,.705,sh);for(const s of[-1,1]){B([X+s*.18-.01,Z-.18,X+s*.18+.01,Z-.16],0,.42,st);B([X+s*.18-.01,Z+.17,X+s*.18+.01,Z+.19],0,.45,st);B([X+s*.18-.01,Z-.18,X+s*.18+.01,Z+.19],.0,.02,st)}}};
  for(let i=0;i<6;i++)for(const x of[26.45,29.25,32.2])T2(x,-244.6+i*1.18,1.5);
  // うしろの左の流しの台、白板、灰色のいす、西のかべのたての管、窓のカーテンとブラインド、天井のはり
  {const a=[26.25,-236.65,27.05,-236.15];sol(a);B(a,0,.82,wh);B(a,.82,.86,st);B([26.4,-236.55,26.9,-236.25],.86,.863,LC('#7d8384'));B([26.63,-236.22,26.67,-236.18],.86,1.08,st);B([26.27,-236.68,27.03,-236.65],.4,.41,gy)}
  for(let i=0;i<6;i++)B([28.77+i*.085,-236.24+(i%2)*.03,28.86+i*.085,-236.14],.04,2.74,LC(i%2?'#1d1f22':'#2c2f33'));B([26.2,-236.2,27.6,-236.17],1.2,2.0,wh);B([26.17,-236.19,27.63,-236.165],1.16,2.04,st);
  B([26.13,-240.2,26.24,-240.09],0,2.86,lg);for(const[p,q]of[[-246.5,-242.5],[-241.7,-236.6]]){B([33.98,p,34.04,q],.95,2.55,LC('#f1f0ea'));for(let y=1.0;y<2.5;y+=.09)B([33.965,p,33.98,q],y,y+.01,LC('#c9c7c0'));const m=(p+q)/2;for(const[a,b]of[[p-.12,m-.34],[m+.34,q+.12]]){B([33.9,a,33.96,b],.84,2.6,dk);for(let z=a+.02,i=0;z<b-.08;z+=.17,i++)B([33.86,z,33.92,z+.085],.83+(i%3)*.012,2.6,LC(i%2?'#1d1f22':'#2c2f33'))}B([33.8,p-.18,34.06,q+.18],2.58,2.7,LC('#8a6a4c'))}
  for(const z of[-242.1,-239.0])B([26.12,z-.2,34.08,z+.2],2.56,2.87,wh);for(const x of[27.9,32.3])for(const z of[-245.6,-243.6,-241.0,-238.0])B([x-.06,z-.6,x+.06,z+.6],2.82,2.86,lamp,19);
  {const w='#e9e8e2',W=LC(w);for(const[p,q,y0]of[[26.12,29.28,0],[29.28,31.32,2.31],[31.32,34.08,0]])B([p,-236.13,q,-236.11],y0,2.87,W);B([26.09,-246.8,26.115,-236.12],0,2.87,W)}B([31.95,-236.15,32.65,-236.12],1.2,1.72,LC('#c3c2bc'));for(const y of[1.2,1.45,1.7])B([31.95,-236.38,32.65,-236.13],y,y+.02,lg);for(const x of[31.95,32.17,32.4,32.63])B([x,-236.38,x+.02,-236.13],1.2,1.72,lg);{const a=[31.75,-236.58,33.05,-236.3];sol(a);B([a[0]-.008,a[1]-.008,a[2]+.008,a[3]+.008],.678,.7,dk);B(a,.7,.716,LC('#b3a470'));for(const x of[31.87,32.88]){B([x,-236.57,x+.055,-236.48],.04,.68,dk);B([x-.005,-236.6,x+.06,-236.32],0,.045,dk)}}{const x=28.15,z=-236.4,c=LC('#6f6c6b');sol([x-.24,z-.24,x+.24,z+.24]);B([x-.2,z-.23,x+.2,z+.23],.43,.49,c);B([x-.23,z-.19,x+.23,z+.19],.43,.49,c);B([x-.03,z-.03,x+.03,z+.03],.08,.43,dk);B([x-.25,z-.025,x+.25,z+.025],.05,.09,dk);B([x-.025,z-.25,x+.025,z+.25],.05,.09,dk);for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1]])B([x+i*.23-.025,z+j*.23-.025,x+i*.23+.025,z+j*.23+.025],0,.05,dk);B([x-.21,z-.02,x-.18,z+.02],.46,.62,dk);B([x-.225,z-.17,x-.185,z+.17],.62,.84,c);B([x-.225,z-.2,x-.185,z+.2],.66,.8,c)}B([29.55,-238.6,30.65,-237.8],2.76,2.87,wh);B([29.65,-238.5,30.55,-237.9],2.75,2.765,lg);for(const[a,y]of[[[26.12,-236.17,29.2,-236.13],.1],[[31.4,-236.17,34.0,-236.13],.1],[[26.12,-246.7,26.16,-236.2],.1]])B(a,0,y,br)}}
function furnish(c,G,f,r,L,cube,box){const y=f*FH,q=c.r,w=q[2]-q[0],d=q[3]-q[1],ob=[],open=[],cov=[0,0,0,0];
 for(const e of G.pairs[f]){if(e.i!=c.i&&e.j!=c.i)continue;const k=e.ax?(Math.abs(e.c-q[0])<.05?0:2):(Math.abs(e.c-q[1])<.05?1:3);cov[k]+=e.hi-e.lo;if(e.open)open.push([k,e.lo,e.hi])}
 const hit=(a,b,m)=>a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m;
 const zone=[];for(const e of c.dr){const w=e.ex?2.1:1.45,t=e.ex?2.6:1.55;zone.push(e.ax?[e.c-t,e.u-w,e.c+t,e.u+w]:[e.u-w,e.c-t,e.u+w,e.c+t])}
 for(const s of G.stairs){const m=s.r;zone.push(s.ax?[m[0]-1.4,m[1]-2,m[2]+1.4,m[3]+2]:[m[0]-2,m[1]-1.4,m[2]+2,m[3]+1.4])}
 const free=(a,m=0)=>a[0]>=q[0]-.01&&a[1]>=q[1]-.01&&a[2]<=q[2]+.01&&a[3]<=q[3]+.01&&!zone.some(b=>hit(a,b,0))&&!ob.some(b=>hit(a,b,m));
 const sol=a=>{ob.push(a);box(G.furn,f,...a)};
 const wl=(G.b.well||[]).find(o=>o[0]==f&&o[1][0]==q[0]&&o[1][1]==q[1]&&o[1][3]==q[3]);
 const B=(a,y0,y1,col,m=0)=>{if(wl&&y0<2.65){y0+=wl[2];y1=Math.min(y1+wl[2],3.28)}if(!f&&y0>=0&&y1<.04){y0+=.036;y1+=.036}/* 1階の床は厚さ4cm。マットなどがかくれないように */cube(L,f,a[0],a[1],a[2],a[3],y+y0,y+y1,col,m)};
 if(wl){/* 部屋の床を上げて、戸の内がわに2段のくぼみを作る */const[,,H,D,...W]=wl,fc=LC(G.b.k=='gen'?'#cf9f48':EDF[c.t]),ns=LC('#3a342e'),lt=LC('#cfc6b2'),e=.07,E=(a,y0,y1,col)=>{if(a[2]>a[0]+.004&&a[3]>a[1]+.004)cube(L,f,...a,y+y0,y+y1,col,0)},top=(a,h)=>E([Math.max(a[0],q[0]+e),Math.max(a[1],q[1]+e),Math.min(a[2],q[2]-e),Math.min(a[3],q[3]-e)],0,h,fc);
  if(!W.length)top(q,H);const S=[...W].sort((a,b)=>a[1]-b[1]),xe=S.length?S[0][2]+D:q[2];if(S.length)top([xe,q[1],q[2],q[3]],H);let z=q[1];for(const w of S){top([q[0],z,xe,w[1]-D],H);z=w[3]+D}if(S.length)top([q[0],z,xe,q[3]],H);
  for(const w of S){const s=w[3]<q[3]-.1,x0=q[0]+e,zb=s?w[3]:q[3]-e;for(const[g,h]of[[0,H/2],[D,H]]){const x=w[2]+g,za=w[1]-g,zc=zb+(s?g:0);
    if(!g){top([w[2],w[1]-D,w[2]+D,s?w[3]+D:q[3]],h);top([q[0],w[1]-D,w[2],w[1]],h);if(s)top([q[0],w[3],w[2],w[3]+D],h)}
    E([x-.012,za,x+.03,zc],h-.022,h+.006,ns);E([x0,za-.03,x,za+.012],h-.022,h+.006,ns);if(s)E([x0,zc-.012,x,zc+.03],h-.022,h+.006,ns);
    E([x-.008,za,x,zc],h-.075,h-.045,lt);E([x0,za,x,za+.008],h-.075,h-.045,lt);if(s)E([x0,zc-.008,x,zc],h-.075,h-.045,lt)}}}
 const C=CLR,pick=a=>a[r()*a.length|0],var_=(c,k=.12)=>{const m=1+(r()-.5)*k*2;return c.map(v=>v*m)};
 // 長いほうをu、短いほうをvにとる。flip=trueで前後を入れかえる
 const X=w>=d,U=X?w:d,V=X?d:w,ends=X?[0,2]:[1,3],sc=k=>{const lo=k&1?q[k]:q[k],ln=k&1?w:d;let s=0;for(const e of c.dr)if((k&1?!e.ax:e.ax)&&Math.abs(e.c-q[k])<.1)s-=3;for(const o of open)if(o[0]==k)s-=5;if(cov[k]<ln*.5)s-=1;return s};
 const flip=sc(ends[1])>sc(ends[0]);
 const T=(u0,v0,u1,v1)=>{if(flip){const a=U-u1;u1=U-u0;u0=a}return X?[q[0]+u0,q[1]+v0,q[0]+u1,q[1]+v1]:[q[0]+v0,q[1]+u0,q[0]+v1,q[1]+u1]};
 // 壁ぎわに置く: 幅W 奥行D。k:辺 (0:x小 1:z小 2:x大 3:z大)
 const wallAt=(W,D,tries,fn,solid=1)=>{for(let i=0;i<tries;i++){const k=r()*4|0,h=k&1,lo=h?q[0]:q[1],ln=h?w:d;if(ln<W+.6)continue;const u=lo+.3+r()*(ln-W-.6);if(open.some(o=>o[0]==k&&o[1]<u+W+.2&&o[2]>u-.2))continue;const t=.12,a=k==0?[q[0]+t,u,q[0]+t+D,u+W]:k==2?[q[2]-t-D,u,q[2]-t,u+W]:k==1?[u,q[1]+t,u+W,q[1]+t+D]:[u,q[3]-t-D,u+W,q[3]-t];if(!free(a,solid?.0:0))continue;if(solid&&ob.some(b=>{const m=1.35;return hit(a,b,m)&&!hit(a,b,.0)&&!(k&1?Math.abs((a[1]+a[3])/2-(b[1]+b[3])/2)<.5:Math.abs((a[0]+a[2])/2-(b[0]+b[2])/2)<.5)}))continue;
   // sub(前後の割合)で手前と奥を分けて描く
   const s=(u0,u1,d0,d1)=>k==0?[a[0]+d0,a[1]+u0,a[0]+d1,a[1]+u1]:k==2?[a[2]-d1,a[1]+u0,a[2]-d0,a[1]+u1]:k==1?[a[0]+u0,a[1]+d0,a[0]+u1,a[1]+d1]:[a[0]+u0,a[3]-d1,a[0]+u1,a[3]-d0];fn(s,k);if(solid===1)sol(a);else{ob.push(a);if(solid)box(G.furn,f,...s(0,W,0,solid))}return true}return false};
 /* 黒板やホワイトボード。戸口をまたがないように、戸のない所のうち、まん中に近く広い所に付ける */const board=(m=7)=>{const k=flip?ends[1]:ends[0],o0=X?q[1]:q[0],bl=[];for(const e of c.dr)if((k&1?!e.ax:e.ax)&&Math.abs(e.c-q[k])<.1)bl.push([e.u-o0-1.05,e.u-o0+1.05]);for(const o of open)if(o[0]==k)bl.push([o[1]-o0-.1,o[2]-o0+.1]);bl.sort((a,b)=>a[0]-b[0]);let u=.15,W=Math.min(V*.62,6),n=null,bs=0;const seg=(a,b)=>{const l=Math.min(W,b-a);if(l<1.4)return;const c0=clamp(V/2,a+l/2,b-l/2),v=l-.3*Math.abs(c0-V/2);if(!n||v>bs){bs=v;n=[c0,l]}};for(const[a,b]of bl){seg(u,a);u=Math.max(u,b)}seg(u,V-.15);if(!n)return;const[M,v]=n;
  B(T(.1,M-v/2,.18,M+v/2),.85,2.15,m==7?C.green:C.white,m);B(T(.1,M-v/2-.06,.17,M+v/2+.06),.79,.85,C.wood);B(T(.1,M-v/2-.06,.17,M+v/2+.06),2.15,2.21,C.wood)};
 const chair=(x,z,dx,dz,col)=>{const h=.21;B([x-h,z-h,x+h,z+h],.4,.46,col);B(dx?[x+dx*h-.03,z-h,x+dx*h+.03,z+h]:[x-h,z+dz*h-.03,x+h,z+dz*h+.03],.46,.86,col);B([x-.03,z-.03,x+.03,z+.03],0,.4,C.grey)};
 const table=(a,col,h=.72,leg=1)=>{B(a,h-.05,h,col);if(leg){const m=.08;for(const[x,z]of[[a[0]+m,a[1]+m],[a[2]-m,a[1]+m],[a[0]+m,a[3]-m],[a[2]-m,a[3]-m]])B([x-.03,z-.03,x+.03,z+.03],0,h-.05,C.grey)}};
 const plant=(x,z)=>{B([x-.2,z-.2,x+.2,z+.2],0,.42,LC('#d8d4c8'));B([x-.33,z-.33,x+.33,z+.33],.6,1.15,var_(C.leaf));B([x-.22,z-.22,x+.22,z+.22],1.15,1.5,var_(C.leaf));B([x-.04,z-.04,x+.04,z+.04],.42,.7,C.dark)};
 const shelf=(s,W,h,D=.4,m=6)=>{B(s(0,W,0,D),0,h,C.wood);B(s(.05,W-.05,D-.02,D+.02),.08,h-.05,var_(C.white,.1),m)};
 const mon=(x,z,ax,s)=>{B(ax?[x-.02,z-.26,x+.02,z+.26]:[x-.26,z-.02,x+.26,z+.02],.86,1.2,C.black);B(ax?[x+s*.02,z-.23,x+s*.04,z+.23]:[x-.23,z+s*.02,x+.23,z+s*.04],.89,1.17,LC('#7fb4d8'),8);B([x-.05,z-.05,x+.05,z+.05],.72,.88,C.black)};
 // 前を向いた机の列。pc=1なら画面つき
 const rows=(u0,pitch,top,chr,pc,tall=0)=>{const nb=V>13?3:V>8.6?2:1,ai=1.5,bw=(V-ai*(nb+1))/nb;if(bw<1)return;for(let u=u0;u+1.05<U-1.45;u+=pitch)for(let b=0;b<nb;b++){let v0=ai+b*(bw+ai),v1=v0+bw,a=T(u,v0,u+1.0,v1);
    while(!free(a)&&v1-v0>1.4){// ドアのそばは短くする
     const a2=T(u,v0+.6,u+1,v1),a3=T(u,v0,u+1,v1-.6);if(free(a2)){v0+=.6}else if(free(a3)){v1-=.6}else{v0+=.6;v1-=.6}a=T(u,v0,u+1,v1)}
    if(!free(a)||v1-v0<1)continue;sol(a);const lift=tall?0:0,t=T(u,v0,u+.45,v1);B(t,.67+lift,.72+lift,top);B(T(u,v0+.03,u+.04,v1-.03),.2,.67,var_(top,.05));B(T(u+.05,v0+.05,u+.4,v0+.09),0,.67,C.grey);B(T(u+.05,v1-.09,u+.4,v1-.05),0,.67,C.grey);const n=Math.max(1,Math.floor((v1-v0)/.72));
    for(let i=0;i<n;i++){const v=v0+(v1-v0)*(i+.5)/n,p=T(u+.75,v,u+.75,v),dir=flip?-1:1;chair(p[0],p[1],X?dir:0,X?0:dir,chr);if(pc){const m=T(u+.15,v,u+.15,v);mon(m[0],m[1],X?1:0,dir)}else if(r()<.12){const m=T(u+.12,v-.14,u+.36,v+.1);B(m,.72,.745,pick([C.white,C.red,C.blue,C.yellow]))}}}};
 const grid=(tw,td,gx,gz,fn,m=.7)=>{const nx=Math.max(0,Math.floor((w-2*m+gx)/(tw+gx))),nz=Math.max(0,Math.floor((d-2*m+gz)/(td+gz)));const sx=(w-nx*tw-(nx-1)*gx)/2,sz=(d-nz*td-(nz-1)*gz)/2;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=q[0]+sx+i*(tw+gx),z=q[1]+sz+j*(td+gz),a=[x,z,x+tw,z+td];if(!free(a))continue;if(fn(a,i,j)!==false)sol(a)}};
 const dining=(a,col,chr)=>{const L=a[2]-a[0]>a[3]-a[1],m=.55,t=L?[a[0]+.05,a[1]+m,a[2]-.05,a[3]-m]:[a[0]+m,a[1]+.05,a[2]-m,a[3]-.05];table(t,col);const n=Math.max(1,Math.round((L?t[2]-t[0]:t[3]-t[1])/.75));for(let i=0;i<n;i++)for(const s of[-1,1]){const k=(i+.5)/n;if(L)chair(mix(t[0],t[2],k),s<0?a[1]+.27:a[3]-.27,0,s,chr);else chair(s<0?a[0]+.27:a[2]-.27,mix(t[1],t[3],k),s,0,chr)}};
 const notice=n=>{for(let i=0;i<n;i++)wallAt(2.2,.08,10,s=>{B(s(0,2.2,0,.05),.95,2.05,C.wood);B(s(.06,2.14,.05,.07),1,2,LC('#c8b48c'),9)},0)};
 const bookcase=(n,h=1.9,W=1.8,m=6)=>{for(let i=0;i<n;i++)wallAt(W,.45,12,s=>shelf(s,W,h,.4,m))};
 const Ty=c.t;
 // 地域科学部の教室: 前の壁の下は明るい木の板、窓の横に緑のカーテン
 const regWalls=()=>{B(T(.1,.15,.14,V-.15),.1,.8,LC('#cf9a62'));const gc=LC('#44795a');for(let k=0;k<4;k++){const h=k&1,ln=h?w:d,lo=h?q[0]:q[1],cc=q[k],s=k<2?1:-1;if(cov[k]>ln*.3||c.dr.some(e=>e.ex&&Math.abs(e.c-cc)<.2&&e.ax==(h?0:1)))continue;const n=Math.max(1,Math.round(ln/3.4));for(let i=0;i<=n;i++){const u=Math.min(lo+ln-.6,Math.max(lo+.15,lo+ln*i/n-.22)),a=cc+s*.14,b=cc+s*.24,m=Math.min(a,b),M=Math.max(a,b);B(h?[u,m,u+.45,M]:[m,u,M,u+.45],.75,2.95,gc)}}};
  if((G.b.k=='edu'||G.b.k=='gen'||G.b.k=='reg'&&(c.o||['ps','ev','lock','atr'].includes(Ty)))&&eduFurn(c,G,f,{q,w,d,X,U,V,T,B,C,sol,free,wallAt,chair,table,rows,board,ob,zone,open,cube,box,L,r,flip,vend:s=>vend(s)}));
  else if(G.b.k=='union'&&uniFurn(c,G,f,{q,B,sol,zone,chair,cube,L}));
  else if(Ty=='htlob'||Ty=='htcor'||Ty=='htcls')ftoFurn(Ty,B,sol,LC,C);
  else if(Ty=='class'&&G.b.k=='multi'&&f){// 多目的棟の2階の教室: 黒板の場所は手がきの図。教卓、机、いすは想像
   const mx=(q[0]+q[2])/2,Z=q[3],tp=LC('#c9a874'),st=C.grey,cc=C.blue;B([mx-2.1,Z-.18,mx+2.1,Z-.1],.9,2.12,C.green,7);B([mx-2.16,Z-.17,mx+2.16,Z-.1],.84,.9,C.wood);B([mx-2.16,Z-.17,mx+2.16,Z-.1],2.12,2.18,C.wood);
   {const p=[mx-.6,Z-2.15,mx+.6,Z-1.6];sol(p);table(p,C.wood,.95,0);B(p,0,.9,C.dark)}
   const bw=2.3,gp=(w-3*bw)/4;for(let z=Z-3.2;z-1>q[1]+1.25;z-=2.25)for(let i=0;i<3;i++){const x=q[0]+gp+i*(bw+gp),a=[x,z-1,x+bw,z];if(!free(a))continue;sol(a);B([x,z-.45,x+bw,z],.67,.72,tp);B([x+.03,z-.05,x+bw-.03,z-.01],.25,.67,tp);for(const u of[x+.05,x+bw-.09])B([u,z-.42,u+.04,z-.05],0,.67,st);for(let k=0;k<3;k++)chair(x+bw*(k+.5)/3,z-.76,0,-1,cc)}}
  else if(Ty=='class'){const rg=G.b.k=='reg'||G.b.tw&&G.b.tw(c);if(rg)regWalls();board(rg?14:7);const p=T(1.5,V/2-.6,2.1,V/2+.6);if(U>7&&free(p)){table(p,C.wood,.95,0);B(p,0,.9,C.dark);sol(p)}{const cc=pick([C.blue,C.teal,C.grey,C.orange]);rows(3.7,2.55,LC(rg?'#d3b184':'#c9a874'),rg?LC('#cf8d4e'):cc,0)};notice(1)}
 else if(Ty=='libhall'){// 図書館の2階の玄関ホール (写真の形と色)。壁の作品は図がらを写さず、似た色の面をならべただけ
  const br=LC('#744b3d'),dk=LC('#25272a'),tl=LC('#cdbfa4'),gn=LC('#7d4a42'),mt_=LC('#3b444a'),st=C.steel,cr=LC('#e8e4da'),wd=LC('#c08a4a'),wh=LC('#eeeeea');
  // 床: 入口はクリーム色の小さいタイル、灰色のマット2枚、赤いみかげ石のふち。奥は赤いじゅうたん
  B([-7.5,20.7,-3,28.5],0,.012,gn,1);B([-7.2,21.0,-3,28.2],.012,.02,tl,21);B([-6.7,22.5,-3.5,25.0],.02,.03,mt_,13);B([-6.7,25.3,-3.5,28.0],.02,.03,mt_,13);
  for(const x of[-6.4,-5.4])B([x-.025,25.125,x+.025,25.175],0,.92,st,28);B([-6.4,25.125,-5.4,25.175],.88,.93,st,28);sol([-6.43,25.1,-5.37,25.2]);const x0=-21.7;
  for(const z of[21,29.4]){B([-3.9,z-.35,-3.1,z+.35],0,7.4,br,31);sol([-3.9,z-.35,-3.1,z+.35])}
  // 南と北の壁: 下はれんが、上は黒いわくの高い窓 (むこうに書架)
  for(const[z,s,O]of[[19.6,1,[[-21.65,-19.75],[-13.1,-9.4],[-7.7,-4.7]]],[30.4,-1,[[-20.2,-16.8],[-15.6,-10.4]]]]){const R=(x0,x1,t0,t1)=>[x0,Math.min(z+s*t0,z+s*t1),x1,Math.max(z+s*t0,z+s*t1)];let u=x0;for(const[a,b]of[...O,[-3,-3]]){if(a-u>.05)B(R(u,a,0,.12),0,2.7,br,31);u=b}
   B(R(x0,-3.1,0,.12),2.7,4.1,br,31);B(R(x0,-3.1,-.1,.14),2.62,2.72,dk);B(R(x0,-3.1,0,.2),4.1,4.18,br,31);B(R(x0,-3.1,0,.02),4.18,7.3,LC('#e6e8de'));B(R(x0,-3.1,.02,.04),4.18,5.35,var_(C.white,.05),6);
   for(let i=0;i<=26;i++){const x=x0+i*18.6/26;B(R(x-.045,x+.045,.02,.2),4.18,7.3,dk)}B(R(x0,-3.1,.02,.2),7.15,7.4,dk);
   for(const[a,b]of O)for(const x of[a,b])B(R(x-.06,x+.06,-.2,.16),0,2.7,dk);
   if(s<0)for(const x of[-18.9,-15.9,-12.9,-9.9]){for(const[p,v]of[[.22,.1],[.1,.22],[.17,.17]]){B(R(x-p,x+p,.12,.34),3.42-v,3.42+v,wh);B(R(x-p*.72,x+p*.72,.33,.35),3.42-v*.72,3.42+v*.72,LC('#5a5d5e'))}}else for(let k=0;k<22;k++)B(R(-15.4+k*.56,-15.32+k*.56,.12,.125),3.0+(k*7%5)*.2,3.05+(k*7%5)*.2,dk)}
  // 受付の窓口 (南)。こい茶の台に白い天板
  B([-15.6,30.28,-10.4,30.7],0,1.0,LC('#3a2c28'),2);B([-15.65,30.2,-10.35,30.8],1.0,1.05,wh);for(const x of[-14.7,-12.6,-11.2])B([x,30.4,x+.4,30.65],1.05,1.25,wh);for(const x of[-13.7,-11.9])B([x,30.4,x+.35,30.65],1.05,1.38,dk);
  // 奥の壁の大きな焼き物の作品: 色の面だけ
  {const P=['#5c6350','#454b4e','#8b7a4c','#cfc4ae','#3f5d86','#6d7a5e','#3b3f42','#a58a56','#55605f','#77564a'].map(LC),x=x0+.02;B([x0,20.9,x,29.1],0,7.3,LC('#3f4446'));let z=20.95,i=0;while(z<29){const W_=.55+((i*37)%7)*.09,z1=Math.min(29.05,z+W_);let v=.05,j=0;while(v<7.2){const h=.45+((i*13+j*29)%8)*.13,v1=Math.min(7.25,v+h);B([x,z+.02,x+.03+((i+j*3)%4)*.025,z1-.02],v+.02,v1-.02,var_(P[(i*3+j*7+(i*j)%4)%10],.12),23);v=v1;j++}z=z1;i++}}
  for(const[a,b]of[[19.75,20.85],[29.15,30.25]]){B([x0,a,x0+.05,b],0,7.3,LC('#e2c8e0'));for(let v=0;v<7.3;v+=1.8)B([x0+.04,a,x0+.12,b],v,v+.07,dk)}
  // 白いソファと低い机、木のわくのいすと小さい丸机
  for(const z of[24.4,27.7]){const a=[x0+.6,z-.9,x0+1.4,z+.9];sol(a);B([a[0],a[1],a[2],a[3]],.12,.42,wh);B([a[0],a[1],a[0]+.2,a[3]],.42,.82,wh);for(const e of[a[1],a[3]-.16])B([a[0],e,a[2],e+.16],.42,.6,wh)}
  {const a=[x0+.7,25.6,x0+1.5,26.45];sol(a);table(a,wh,.42)}
  for(const[x,z]of[[-17.6,22.3],[-13.9,23.4]]){B([x-.03,z-.03,x+.03,z+.03],0,.6,st);B([x-.18,z-.18,x+.18,z+.18],0,.03,st);B([x-.28,z-.28,x+.28,z+.28],.6,.64,wd);for(const s of[-1,1]){const p=x+s*.8;B([p-.33,z-.33,p+.33,z+.33],.24,.42,LC('#cfc2a9'));B([p+s*.33-.06,z-.33,p+s*.33+.06,z+.33],.42,.8,LC('#d8ccb4'));for(const e of[-1,1]){B([p-.36,z+e*.36-.03,p+.36,z+e*.36+.03],.52,.58,wd);for(const g of[-.33,.33])B([p+g-.03,z+e*.36-.03,p+g+.03,z+e*.36+.03],0,.52,wd)}}sol([x-1.2,z-.4,x+1.2,z+.4])}
  // 天井の丸い明かり
  for(let x=-20.2;x<-3.5;x+=2.7)for(let z=21;z<30;z+=2.7)B([x-.12,z-.12,x+.12,z+.12],7.34,7.39,LC('#fff4dc'),19)}
 else if(Ty=='libgate'){// 入館の所: ホールからすぐの銀の台3つ。ほかは想像
  for(const x of[-20.3,-18.5,-16.7]){const a=[x-.11,31.5,x+.11,32.8];sol(a);B(a,0,.95,C.steel);B([a[0],a[1],a[2],a[3]],.95,1.0,C.black)}bookcase(1,1.2)}
 else if(Ty=='libcnt'){// サービスカウンターの中: 机の列 (窓口のほかは想像)
  {const a=[-15.75,34.1,-15.05,39.1];sol(a);B(a,0,.95,LC('#c9b18a'),2);B([a[0]-.04,a[1]-.04,a[2]+.04,a[3]+.04],.95,1.0,LC('#eceae4'));for(const z of[34.9,36.6,38.3])mon(-15.35,z,1,1)}
  for(const z of[33.6,37]){const a=[-12.6,z,-11.2,z+1.4];if(free(a)){sol(a);table(a,C.white);mon(-11.9,z+.4,0,-1);mon(-11.9,z+1,0,1)}}}
 else if(Ty=='libroom'){const wd=LC('#c08a4a'),gl=LC('#3a4448');if(c.n=='プレゼンルーム'){// 青い床。ホールとの間に、木のわくのガラスの仕切りと木の台 (写真)。奥の机は想像
   const a=-11.65,b=-9.42,z=18.9;B([a,z-.05,b,z+.05],0,.75,wd,2);B([a,z-.03,b,z+.03],.75,2.6,gl,11);for(let i=0;i<3;i++){const x=a+(b-a)*i/2;B([x-.05,z-.08,x+.05,z+.08],0,2.7,wd)}B([a,z-.08,b,z+.08],2.55,2.7,wd);B([a,z-.04,b,z+.04],1.35,1.8,LC('#bfd6d2'),11);sol([a,z-.1,b,z+.1]);
   {const e=[-10.9,19.75,-9.8,20.4];box(G.furn,f,...e);B(e,0,1.0,wd,2);B([e[0]-.04,e[1]-.04,e[2]+.04,e[3]+.04],1.0,1.05,LC('#d9b57e'))}
   for(const x of[-11.6])for(const zz of[15.6]){const p=[x-1.3,zz-.95,x+1.3,zz+.95];if(free(p)){dining(p,LC('#e4d9c3'),C.blue);sol(p)}}}
  else{grid(X?2.4:1.9,X?1.9:2.4,1.6,1.7,a=>{dining(a,LC('#e4d9c3'),pick([C.blue,LC('#d8ccb4')]))},1.5);if(q[3]>19&&q[2]==-3){/* 戸のない口のわきの白板 */const p=[-9.05,17.6,-8.4,19.2];sol(p);B([-8.76,17.7,-8.7,19.1],.8,1.9,C.white);for(const z of[17.7,19.05])B([-9,z,-8.45,z+.05],0,.08,C.grey),B([-8.75,z,-8.71,z+.05],0,.8,C.grey)}}}
 else if(Ty=='libcom'){// 図だけで分かる所: 机といすは想像
  const br=c.n[0]=='ブ';if(br)grid(1.8,1.9,1.9,1.9,(a,i,j)=>{if((i+j)%2){dining(a,LC('#e4d9c3'),LC('#5f7f8f'));return}const m=(a[1]+a[3])/2;B([a[0],m-.35,a[2],m+.35],.1,.42,LC('#7d9a8a'));B([a[0],m-.08,a[2],m+.08],.42,.8,LC('#6d8a7a'));box(G.furn,f,a[0],m-.35,a[2],m+.35);ob.push(a);return false},1.6);
  else grid(X?2.8:1.9,X?1.9:2.8,1.8,1.8,a=>{dining(a,LC('#e9e4d8'),pick([C.blue,C.teal,LC('#d8ccb4')]))},1.5);bookcase(br?3:2,1.4)}
 else if(Ty=='libav'){for(const[x,z]of[[-37.2,43.6],[-37.2,45.6],[-33.3,43.6],[-33.3,45.6]]){const a=[x,z-.6,x+.8,z+.6];if(free(a)){sol(a);table(a,LC('#d9cdb4'));mon(x+.4,z,1,x<-35?1:-1);chair(x<-35?x+1.05:x-.25,z,x<-35?1:-1,0,C.teal)}}}
 else if(Ty=='libgrp'){const m=[(q[0]+q[2])/2,(q[1]+q[3])/2],a=w>4?[m[0]-1.3,m[1]-.95,m[0]+1.3,m[1]+.95]:[m[0]-.95+.1,m[1]-1.2,m[0]+.95+.1,m[1]+1.2];if(free(a)){dining(a,C.white,C.teal);sol(a)}board(14)}
 else if(Ty=='acves')libVes({B,sol,G,f});
 else if(Ty=='acore')libCore({B,sol,G,f,q,free,table,mon,chair});
 else if(Ty=='pc'){board(14);rows(2.6,2.6,LC('#dedbd2'),C.black,1);notice(1)}
 else if(Ty=='seminar'){board(14);const tl=Math.min(U-4.6,6.4),tw=Math.min(V-3.4,3);if(tl>1.4&&tw>1.6){const a=T((U-tl)/2+.3,(V-tw)/2,(U+tl)/2+.3,(V+tw)/2);if(free(a)){dining(a,LC('#d9c7a2'),pick([C.blue,C.grey,C.teal]));sol(a)}}bookcase(1);if(r()<.5)notice(1)}
 else if(Ty=='lab'){board(14);const long=X;grid(long?1.4:3.2,long?3.2:1.4,1.7,1.7,(a,i,j)=>{B(a,.82,.88,LC('#3f4448'));const m=.12;B([a[0]+m,a[1]+m,a[2]-m,a[3]-m],0,.82,LC('#dfe0d8'));const cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2;const L=long?[0,1]:[1,0];B([cx-.08-L[0]*1.2,cz-.08-L[1]*1.2,cx+.08+L[0]*1.2,cz+.08+L[1]*1.2],.88,.94,C.steel);
    for(let k=0;k<5;k++){const u=(r()-.5)*2.4,v=(r()<.5?-1:1)*.4,x=cx+L[0]*u+L[1]*v,z=cz+L[1]*u+L[0]*v;const t=r();if(t<.4)B([x-.05,z-.05,x+.05,z+.05],.88,1.1,pick([C.teal,C.orange,C.pink,C.blue]));else if(t<.7){B([x-.12,z-.12,x+.12,z+.12],.88,1.0,C.steel);B([x-.03,z-.03,x+.03,z+.03],1,1.3,C.black)}else B([x-.2,z-.15,x+.2,z+.15],.88,1.14,C.white)}},1.5);bookcase(3,2,1.6,11);wallAt(1.6,.8,12,s=>{B(s(0,1.6,0,.8),0,2.3,C.steel);B(s(.1,1.5,.8,.82),.95,1.8,LC('#8fb6c4'),8)})}
 else if(Ty=='office'){for(let i=0;i<2;i++)wallAt(1.5,1.5,14,s=>{B(s(0,1.5,0,.7),.67,.72,C.wood);B(s(.05,.45,.05,.65),0,.67,C.grey);const m=s(.5,1.02,.12,.16);B(m,.86,1.2,C.black);B(s(.53,.99,.16,.18),.89,1.17,LC('#7fb4d8'),8);const p=s(.75,.75,1.1,1.1);chair(p[0],p[1],0,0,C.black);B(s(1.1,1.4,.1,.5),.72,.86,C.white)},.75);bookcase(w<3?2:3,2.1);if(w*d>36)wallAt(1.8,.8,10,s=>{B(s(0,1.8,0,.8),0,.42,C.teal);B(s(0,1.8,0,.2),.42,.85,C.teal)})}
 else if(Ty=='jimu'){const long=X;grid(long?4.2:3,long?3:4.2,1.8,1.8,a=>{const L=long,cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2;table(L?[a[0],cz-.75,a[2],cz+.75]:[cx-.75,a[1],cx+.75,a[3]],LC('#d9dbd8'));for(let i=0;i<3;i++)for(const s of[-1,1]){const u=(i-1)*1.35;const x=L?cx+u:cx+s*.3,z=L?cz+s*.3:cz+u;mon(x,z,L?0:1,s);const X2=L?cx+u:cx+s*1.12,Z2=L?cz+s*1.12:cz+u;chair(X2,Z2,L?0:s,L?s:0,C.black);if(r()<.6)B(L?[x+.32,z-.1,x+.55,z+.15]:[x-.1,z+.32,x+.15,z+.55],.72,.78+r()*.2,C.white)}},1.6);bookcase(4,1.8,1.8,11);wallAt(1.2,.7,10,s=>{B(s(0,1.2,0,.7),0,1.15,C.white);B(s(.1,1.1,.1,.6),1.15,1.22,C.grey)})}
 else if(Ty=='wood'||Ty=='metal'){const wd=Ty=='wood';board(7);grid(2.2,1.3,1.9,1.9,(a,i,j)=>{if(wd?(i+j)%5<4:(i+j)%3==0){B(a,.74,.84,wd?C.wood:LC('#5a7a62'));for(const[x,z]of[[a[0]+.2,a[1]+.2],[a[2]-.2,a[1]+.2],[a[0]+.2,a[3]-.2],[a[2]-.2,a[3]-.2]])B([x-.07,z-.07,x+.07,z+.07],0,.74,wd?C.dark:C.grey);B([a[0]+.1,a[1]+.15,a[2]-.1,a[3]-.15],.18,.24,wd?C.wood:C.grey);B([a[0]-.0,a[1]+.4,a[0]+.18,a[1]+.75],.84,1.02,C.blue);if(r()<.8)B([a[0]+.6,a[1]+.4,a[0]+1.5,a[1]+.62],.84,.89+r()*.1,wd?LC('#d9b57e'):C.steel);if(r()<.5)B([a[0]+1.6,a[1]+.8,a[0]+2,a[1]+.88],.84,.88,pick([C.red,C.yellow]))}
    else if(wd){B([a[0]+.3,a[1]+.2,a[2]-.3,a[3]-.2],0,.8,LC('#5f8f72'));B([a[0]+.1,a[1]+.05,a[2]-.1,a[3]-.05],.8,.86,C.steel);B([a[0]+1,a[1]+.45,a[0]+1.45,a[1]+.85],.86,2.05,LC('#5f8f72'))}
    else{const v=(i+j)%3==1;B([a[0],a[1]+.25,a[2],a[3]-.25],0,.75,LC('#7f9c8a'));if(v){B([a[0]+.05,a[1]+.3,a[0]+.6,a[3]-.3],.75,1.35,LC('#7f9c8a'));B([a[0]+.6,a[1]+.55,a[0]+.75,a[3]-.55],.95,1.2,C.steel);B([a[0]+.75,a[1]+.61,a[2]-.4,a[3]-.61],1.05,1.12,C.steel);B([a[2]-.4,a[1]+.45,a[2]-.05,a[3]-.45],.75,1.25,LC('#7f9c8a'))}else{B([a[0]+.8,a[1]+.35,a[0]+1.4,a[3]-.35],.75,2.0,LC('#4f7f9c'));B([a[0]+.4,a[1]+.4,a[0]+.8,a[3]-.4],1.45,1.95,LC('#4f7f9c'));B([a[0]+.55,a[1]+.6,a[0]+.62,a[1]+.7],1,1.45,C.steel)}}},1.5);
   wallAt(3,.7,14,s=>{for(let k=0;k<4;k++)B(s(0,3,0,.7),.15+k*.55,.2+k*.55,C.grey);for(let k=0;k<9;k++){const o=r()*.5,l=1.4+r()*1.4;B(s(.05,.05+l,o,o+.12),.2+(k%3)*.55,.3+(k%3)*.55,wd?var_(LC('#d3ab6e')):C.steel)}for(const u of[0,1.45,2.9])B(s(u,u+.08,0,.7),0,2,C.grey)});wallAt(2.4,.1,12,s=>{B(s(0,2.4,0,.05),1,2.2,LC('#e3ddcb'));for(let k=0;k<9;k++)B(s(.12+k*.25,.2+k*.25,.05,.09),1.2+r()*.2,1.7+r()*.35,pick([C.red,C.steel,C.wood,C.blue]))},0);bookcase(1,1.9,1.6,11)}
 else if(Ty=='art'){const gm=w*d>120?2.3:1.9;grid(1.6,1.6,gm,gm,(a,i,j)=>{const cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2,k=(i*3+j)%5;if(k==2){table([a[0]-.0,a[1]+.2,a[2],a[3]-.2],LC('#cdb48b'));for(let t=0;t<4;t++)B([cx-.6+t*.3,cz-.1,cx-.45+t*.3,cz+.05],.72,.84,pick([C.red,C.blue,C.yellow,C.leaf]))}else if(k==4){B([cx-.35,cz-.35,cx+.35,cz+.35],0,.9,C.white);B([cx-.2,cz-.16,cx+.2,cz+.16],.9,1.25,LC('#efece4'));B([cx-.12,cz-.12,cx+.12,cz+.12],1.25,1.62,LC('#efece4'))}else{const b=pick([C.blue,C.teal,C.orange,C.pink]);for(const s of[-.32,.32])B([cx+s-.03,cz-.05,cx+s+.03,cz+.03],0,1.75,C.wood);B([cx-.42,cz+.03,cx+.42,cz+.07],.85,1.6,C.white);B([cx-.36,cz+.07,cx+.36,cz+.08],.9,1.2,b);B([cx-.36,cz+.07,cx+.36,cz+.08],1.2,1.55,var_(LC('#a9cbe0')));B([cx-.18,cz+.4,cx+.18,cz+.72],.42,.47,C.wood);B([cx-.04,cz+.5,cx+.04,cz+.6],0,.42,C.dark)}},1.5);bookcase(2,1.9,1.6,11);wallAt(1.8,.6,10,s=>{B(s(0,1.8,0,.6),0,.8,C.steel);B(s(.1,1.7,.1,.5),.8,.82,LC('#8a9296'));B(s(.85,.95,.05,.1),.8,1.15,C.steel)});for(let i=0;i<3;i++)wallAt(1.2,.08,8,s=>{B(s(0,1.2,0,.04),1.1,1.95,C.wood);B(s(.07,1.13,.04,.06),1.17,1.88,var_(pick([C.teal,C.orange,C.blue,C.pink,C.yellow]),.3))},0)}
 else if(Ty=='music'||Ty=='piano'){const g=(x,z)=>{const a=[x-.75,z-.75,x+.75,z+1.1];if(!free(a))return;sol(a);B([x-.72,z-.7,x+.72,z+.8],.62,.95,C.black);B([x-.72,z+.8,x+.72,z+1.02],.62,.74,C.black);B([x-.66,z+.86,x+.66,z+1.01],.74,.76,C.white);B([x-.7,z-.68,x-.6,z+.72],1,1.55,C.black);for(const s of[[-.6,.6],[.6,.6],[0,-.55]])B([x+s[0]-.05,z+s[1]-.05,x+s[0]+.05,z+s[1]+.05],0,.62,C.black)};if(Ty=='music'){board(14);const p=T(2.6,V*.32,2.6,V*.32);g(p[0],p[1]);rows(5.6,2.4,C.wood,C.red,0)}else{g((q[0]+q[2])/2,(q[1]+q[3])/2-.6)}bookcase(1);wallAt(1.2,.08,8,s=>{B(s(0,1.2,0,.05),1,2,LC('#b9ab8e'))},0)}
 else if(Ty=='stacks'){const L=X,sh=(a)=>{B(a,0,2.05,LC('#b9b2a2'));if(L){B([a[0]-.02,a[1]+.05,a[0]+.0,a[3]-.05],.08,1.98,C.white,6);B([a[2],a[1]+.05,a[2]+.02,a[3]-.05],.08,1.98,C.white,6)}else{B([a[0]+.05,a[1]-.02,a[2]-.05,a[1]],.08,1.98,C.white,6);B([a[0]+.05,a[3],a[2]-.05,a[3]+.02],.08,1.98,C.white,6)}};if(L)grid(.6,Math.min(d-3.4,5.4),1.65,1.6,sh,1.5);else grid(Math.min(w-3.4,5.4),.6,1.6,1.65,sh,1.5)}
 else if(Ty=='read'){const L=X,k=w>8&&d>8;grid(L?3.2:2,L?2:3.2,1.7,1.7,(a,i,j)=>{if(k&&(i+j*2)%7==6){const p=[a[0]+.1,a[1]+.4,a[2]-.1,a[3]-.4],c2=pick([C.teal,C.orange,C.blue]);B(p,0,.42,c2);B([(p[0]+p[2])/2-.1,p[1],(p[0]+p[2])/2+.1,p[3]],.42,.8,c2);return}dining(a,LC('#c89f66'),pick([C.wood,C.teal]));const cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2;if(c.t=='read'&&r()<.6){B(L?[cx-.6,cz-.03,cx+.6,cz+.03]:[cx-.03,cz-.6,cx+.03,cz+.6],1.06,1.12,LC('#fff2c8'),5);B([cx-.02,cz-.02,cx+.02,cz+.02],.72,1.06,C.grey)}for(let t=0;t<2;t++)if(r()<.5){const x=cx+(r()-.5)*1.2*(L?1:.4),z=cz+(r()-.5)*1.2*(L?.4:1);B([x-.13,z-.1,x+.13,z+.1],.72,.76+r()*.06,pick([C.red,C.blue,C.yellow,C.leaf]))}},1.4);bookcase(k?5:2,1.5,2.4);if(r()<.7)notice(1)}
 else if(Ty=='cafe'){const L=X;if(q[0]==-43.5){const cr=LC('#7b705c');for(const a of[[-18.9,159.0,-14.6,159.14]]){B(a,0,3.05,cr);sol(a)}for(const[x,c,y0,y1]of[[-18.5,'#4f7d5d',1.1,1.9],[-17.3,'#c9b45a',1.2,1.8],[-15.9,'#d9d4c4',.95,2.0],[-14.6,'#8d3f38',1.25,1.75]])B([x*.85-2.6,158.97,x*.85-1.8,159.0],y0,y1,LC(c));for(const[x,w]of[[-13.95,3.1],[-9.25,1.95]])B([x,156.4,x+w,157.6],.004,.02,LC('#4a4847'));zone.push([-21,154.4,-6,160.4])}grid(L?3:1.9,L?1.9:3,1.6,1.6,a=>{r();dining(a,LC(q[1]==154.4?'#7d7361':'#ebdfc4'),LC(q[1]==154.4?'#6d553e':'#cf8d4e'))},1.4);for(let i=0;i<2;i++)wallAt(3.6,.8,16,s=>{B(s(0,3.6,0,.8),0,.95,LC('#d9cdb4'));B(s(0,3.6,0,.86),.95,1,C.steel);for(let k=0;k<6;k++)B(s(.3+k*.55,.62+k*.55,.25,.55),1,1.08,pick([C.white,C.red,C.leaf,C.yellow]));B(s(0,3.6,.05,.12),2.3,2.75,C.red)});wallAt(1.1,.8,12,s=>vend(s))}
 else if(Ty=='kitchen'){grid(3,1,1.6,1.6,a=>{B(a,0,.85,C.steel);B([a[0]-.03,a[1]-.03,a[2]+.03,a[3]+.03],.85,.9,LC('#dfe4e6'));for(let k=0;k<3;k++){const x=a[0]+.5+k*.95,z=(a[1]+a[3])/2;B([x-.22,z-.22,x+.22,z+.22],.9,1.15+r()*.15,pick([C.steel,C.grey,C.red]))}},1.5);bookcase(2,2,1.4,11);wallAt(2.6,.9,12,s=>{B(s(0,2.6,0,.9),0,.9,C.steel);B(s(0,2.6,0,.95),2,2.5,C.steel)})}
 else if(Ty=='mini'){// 店の中 (レジは入口から見て奥。ほかの並べ方は想像。品物は色だけ)
  const lab=LC('#d9a03a'),wh=LC('#e9e9e4'),dk=LC('#3c4043'),col=()=>pick([C.red,C.blue,C.yellow,C.orange,C.leaf,C.pink,C.white,C.teal,C.steel]);
  // 飲みものの冷蔵庫 (奥の壁)
  sol([11.7,235.3,18.9,236.1]);B([11.7,235.3,18.9,235.9],0,2.2,C.steel);B([11.7,235.3,18.9,236.1],2.2,2.55,LC('#3d6f9c'));for(let i=0;i<8;i++){const x=11.74+i*.895;B([x+.05,235.9,x+.84,235.98],.15,2.15,LC('#cfdde2'),12);B([x,235.9,x+.05,236.08],.0,2.2,dk);B([x+.76,236.0,x+.80,236.07],.9,1.4,C.grey)}B([18.86,235.9,18.9,236.08],0,2.2,dk);B([11.7,235.9,18.9,236.08],0,.15,dk);
  // 弁当とおにぎりの棚 (南の壁)
  {const S=[12,19.4],z0=252.35,z1=253.15;sol([S[0],z0,S[1],z1]);B([S[0],253,S[1],z1],0,2.1,wh);B([S[0],z0,S[1],z1],0,.42,wh);B([S[0],z0,S[1],z1],2.1,2.3,wh);B([S[0],z0-.02,S[1],z0],2.12,2.28,LC('#4f8a5a'));for(let k=0;k<4;k++){const y0=.42+k*.42,z=z0+.05+k*.10;B([S[0]+.05,z,S[1]-.05,253.02],y0,y0+.03,C.steel);B([S[0]+.05,z-.015,S[1]-.05,z],y0-.02,y0+.05,lab);for(let x=S[0]+.12;x<S[1]-.45;x+=.42)if(r()<.92)B([x,z+.06,x+.34,z+.42],y0+.03,y0+.10+r()*.12,var_(pick([LC('#c9b07a'),LC('#4a3a2c'),C.white,LC('#5d7f45'),C.orange,LC('#b5553a')])))}for(const x of[S[0],15.7,S[1]-.06])B([x,z0,x+.06,z1],0,2.3,wh)}
  // 品物の棚 5列 (入口からレジまでの通りは広くあける)
  for(const[x0,z,x1]of[[11.9,237.75,15.7],[11.9,240.1,15.7],[11.9,242.45,15.7],[12.4,247.0,15.7],[12.4,249.4,15.7]]){sol([x0,z,x1,z+.9]);B([x0,z+.42,x1,z+.48],0,1.42,wh);B([x0,z,x1,z+.9],0,.12,wh);for(const s of[0,1]){for(let k=0;k<4;k++){const y0=.12+k*.33,d=.42-k*.03,a0=s?z+.48:z+.42-d,a1=a0+d;B([x0+.38,a0,x1-.38,a1],y0,y0+.02,wh);B(s?[x0+.38,a1,x1-.38,a1+.012]:[x0+.38,a0-.012,x1-.38,a0],y0-.015,y0+.035,lab);for(let x=x0+.42;x<x1-.5;){const W=.22+r()*.36,e=Math.min(x+W,x1-.4),g=r();B([x,a0+.04,e-.02,a1-.04],y0+.02,y0+.15+r()*.13,g<.35?wh:var_(col()),g<.35?12:0);x=e+.01}}}
   for(const[a,b2]of[[x0,x0+.36],[x1-.36,x1]]){B([a,z+.04,b2,z+.86],.12,1.3,wh);for(let k=0;k<4;k++)B([a-.01+(a==x0?0:.03),z+.08,b2-.01+(a==x0?0:.03),z+.82],.17+k*.29,.38+k*.29,var_(col()))}}
  // 本のたな (窓ぎわ)、コピー機、ATM
  sol([9.72,237,10.2,242.4]);B([9.72,237,10.2,242.4],0,.5,wh);for(let k=0;k<3;k++){const x=9.98-k*.08;B([9.74,237.05,x+.14,242.35],.5+k*.27,.53+k*.27,wh);for(let z=237.1;z<242.1;z+=.27)B([x,z,x+.05,z+.22],.53+k*.27,.77+k*.27,var_(col(),.3))}
  sol([9.72,242.5,10.45,243.3]);B([9.75,242.55,10.4,243.25],0,.95,LC('#d6d8d6'));B([9.75,242.6,10.3,243.2],.95,1.1,dk);B([10.2,242.7,10.42,243.1],1.0,1.06,LC('#7fb4d8'),8);
  sol([9.72,246.95,10.4,247.6]);B([9.72,246.95,10.35,247.6],0,1.55,LC('#dfe3e4'));B([10.35,247.05,10.38,247.5],.95,1.35,LC('#7fb4d8'),8);
  // 窓ぎわの席
  sol([9.72,247.9,10.75,252.5]);B([9.72,247.9,10.2,252.5],.88,.93,LC('#c49a63'));for(let i=0;i<5;i++){const z=248.35+i*.93;B([10.35,z-.17,10.69,z+.17],.60,.66,C.orange);B([10.49,z-.03,10.55,z+.03],0,.6,C.steel);B([10.36,z-.16,10.68,z+.16],0,.03,C.steel)}for(const z of[248,250.2,252.35])B([9.75,z,9.8,z+.05],0,.88,C.steel);
  // レジ (店の奥。店員は東がわに立つ)
  {const x0=17.75,x1=18.4,a=239.7,b=249.7;sol([x0,a,x1,b]);B([x0,a,x1,b],0,.92,wh);B([x0-.04,a-.04,x1+.02,b+.04],.92,.97,LC('#d8c9a8'));B([x0-.02,a,x0,b],.12,.80,LC('#cf7a2b'));for(const z of[242.7,245.1,247.3]){B([x0+.18,z,x0+.52,z+.42],.97,1.02,dk);B([x0+.33,z+.05,x0+.37,z+.37],1.02,1.34,dk);B([x0+.37,z+.07,x0+.38,z+.35],1.05,1.31,LC('#7fb4d8'),8);B([x0+.05,z-.42,x0+.2,z-.17],.97,1.12,dk)}
  B([x0+.05,240.2,x1-.1,241.3],.97,1.5,LC('#dfe3e4'));B([x0+.03,240.24,x0+.05,241.26],1.02,1.45,LC('#e8c98a'),12);B([x0+.08,248.5,x1-.1,249.2],.97,1.25,LC('#b5452f'))}
  // レジのうしろ: コーヒーとソフトクリームの機械、流し、たな、メニューの板
  {const x0=20.1,x1=20.75,a=239.6,b=250.2;sol([x0,a,x1,b]);B([x0,a,x1,b],0,.9,C.steel);B([x0-.03,a,x1,b],.9,.94,wh);B([x0+.05,240.2,x1-.05,240.8],.94,1.75,LC('#dfe3e4'));B([x0+.03,240.3,x0+.05,240.7],1.3,1.65,LC('#26343c'));B([x0+.05,241.3,x1-.05,241.85],.94,1.6,dk);B([x0+.03,241.38,x0+.05,241.77],1.25,1.5,LC('#7fb4d8'),8);B([x0+.1,242.6,x1-.05,244],.94,1.2,C.steel);B([x0+.08,248.2,x1-.05,249.9],.94,1.7,wh);for(let k=0;k<2;k++)for(let i=0;i<9;i++){const z=244.4+i*.4;B([x1-.3,z,x1-.05,z+.32],1.6+k*.33,1.85+k*.33,var_(col()))}for(const y0 of[1.55,1.88])B([x1-.35,244.3,x1-.02,248.05],y0,y0+.04,wh);
  B([x0-.05,a,x0,b],2.6,3.1,LC('#e9e2cf'));for(let i=0;i<8;i++)B([x0-.07,a+.15+i*1.3,x0-.05,a+1.3+i*1.3],2.66,3.04,pick([LC('#f0c04a'),LC('#e8e0cc'),LC('#cf7a2b')]))}
  // かご (入口の横)
  B([10.95,243.0,11.4,243.3],0,.42,LC('#3d6f9c'));ob.push([10.95,243.0,11.4,243.3])}
 else if(Ty=='shop'){const L=X;grid(L?3:.9,L?.9:3,1.6,1.6,a=>{for(let k=0;k<4;k++)B(a,.12+k*.38,.16+k*.38,C.white);B(L?[a[0],(a[1]+a[3])/2-.03,a[2],(a[1]+a[3])/2+.03]:[(a[0]+a[2])/2-.03,a[1],(a[0]+a[2])/2+.03,a[3]],0,1.55,C.white);for(let k=0;k<4;k++)for(let i=0;i<6;i++)for(const s of[0,1]){const u=.08+i*.49,c2=pick([C.red,C.blue,C.yellow,C.orange,C.leaf,C.pink,C.white,C.teal]);B(L?[a[0]+u,a[1]+.06+s*.44,a[0]+u+.42,a[1]+.4+s*.44]:[a[0]+.06+s*.44,a[1]+u,a[0]+.4+s*.44,a[1]+u+.42],.16+k*.38,.36+k*.38+r()*.08,c2)}},1.5);wallAt(2.4,.9,14,s=>{B(s(0,2.4,0,.9),0,.95,C.orange);B(s(.9,1.3,.3,.6),.95,1.25,C.black)});for(let i=0;i<2;i++)wallAt(2,.7,10,s=>{B(s(0,2,0,.65),0,2,C.white);B(s(.06,1.94,.65,.68),.2,1.85,LC('#dff0f6'),12)})}
 else if(Ty=='court'){gymWalls(c,G,f,q,B,LC);const g=(u,s)=>{const a=T(u-.5,V/2-.6,u+.5,V/2+.6);B(T(u-.1+s*.9,V/2-.9,u-.05+s*.9,V/2+.9),2.9,4,C.white);B(T(u-.05+s*1.1-.2,V/2-.23,u-.05+s*1.1+.25,V/2+.23),3.02,3.08,C.red);B(T(Math.min(u,u+s*.9),V/2-.06,Math.max(u,u+s*.9),V/2+.06),3.2,3.35,C.steel)};g(.3,1);g(U-.3,-1);const p=T(U/2-.05,V/2-4.75,U/2+.05,V/2-4.65),p2=T(U/2-.05,V/2+4.65,U/2+.05,V/2+4.75);for(const a of[p,p2]){if(free(a)){B(a,0,2.4,C.blue);sol(a)}}B(T(U/2-.02,V/2-4.7,U/2+.02,V/2+4.7),1.75,2.4,LC('#d8d8d8'),9);for(let i=0;i<4;i++)wallAt(3,.5,14,s=>{B(s(0,3,0,.45),.38,.44,C.wood);for(const u of[.2,2.7])B(s(u,u+.1,.05,.4),0,.38,C.grey)});wallAt(2.4,1.2,10,s=>{for(let k=0;k<5;k++)B(s(0,2.4,0,1.2),k*.14,k*.14+.12,k%2?C.blue:C.white)});wallAt(1.2,.8,10,s=>{B(s(0,1.2,0,.8),.25,.95,C.grey);for(let k=0;k<6;k++)B(s(.08+(k%3)*.36,.38+(k%3)*.36,.08+(k/3|0)*.34,.38+(k/3|0)*.34),.8,1.12,C.orange)})}
 else if(Ty=='dojo'||Ty=='kendo'){for(let i=0;i<2;i++)wallAt(2.4,.6,12,s=>{if(Ty=='kendo'){B(s(0,2.4,0,.4),0,.1,C.dark);for(let k=0;k<9;k++)B(s(.15+k*.25,.2+k*.25,.1,.15),.1,1.3,LC('#d9bd86'));B(s(0,2.4,.05,.12),1,1.06,C.dark)}else for(let k=0;k<3;k++)B(s(0,1.8,0,.6),k*.22,k*.22+.2,LC('#6f8a5a'))});wallAt(2,.1,8,s=>{B(s(0,2,0,.05),1.6,2.4,LC('#f4efdf'));B(s(.5,.8,.05,.06),1.7,2.3,C.black);B(s(1.2,1.5,.05,.06),1.7,2.3,C.black)},0)}
 else if(Ty=='seats'&&G.b.k=='hall'){// 講堂: 舞台、幕、いすのならびは想像。北に舞台、北を向いた席
  const N=q[1],st=[q[0]+.1,N+.1,q[2]-.1,N+3],wd=C.wood,dk=C.dark,rd=C.red;sol(st);B(st,0,.75,wd);B([st[0],st[3]-.02,st[2],st[3]+.02],0,.7,LC('#7a5a3c'));B([st[0]+.1,N+.12,st[2]-.1,N+.24],.75,Math.min(c.top-.6,5.6),rd);const mx=(q[0]+q[2])/2;B([mx-2.6,N+.26,mx+2.6,N+.3],2.0,4.6,C.white);B([mx-4.4,N+1.6,mx-3.7,N+2.1],.75,1.8,dk);
  const bw=2.6,gp=(w-3*bw)/4;for(let k=0;k<4;k++){const z=N+4.6+k*2;for(let i=0;i<3;i++){const x=q[0]+gp+i*(bw+gp),a=[x,z,x+bw,z+.9];if(!free(a))continue;sol(a);B([x,z,x+bw,z+.34],.66,.71,wd);B([x,z,x+bw,z+.04],.12,.66,dk);for(const u of[x,x+bw-.05])B([u,z,u+.05,z+.88],0,.66,dk);for(let n=0;n<4;n++){const u=x+.12+n*.62;B([u,z+.45,u+.5,z+.85],.38,.46,rd);B([u,z+.82,u+.5,z+.9],.44,.95,rd)}}}}
 else if(Ty=='lobby'&&G.b.k=='hall'){// 図にない物は想像: 長いす2つだけ
  if(q[3]>5)B([1.86,q[3]-.2,2.14,q[3]-.02],0,c.top,C.white);if(q[3]<2){for(const z of[-3.6,-1.2]){const a=[q[0]+.14,z-.8,q[0]+.68,z+.8];sol(a);B(a,.12,.42,C.blue);B([a[0]+.05,a[1]+.05,a[2]-.05,a[3]-.05],0,.12,C.dark)}}}
 else if(Ty=='seats'){const sw=Math.min(V-4,12);const st=T(0.2,1.6,Math.min(3.2,U*.2),V-1.6);if(free(st)){sol(st);B(st,0,.9,C.wood);B(T(.15,1.8,.3,V-1.8),.9,Math.min(c.top-.6,5.5),C.red);const p=T(Math.min(3.2,U*.2)-1.2,V/2-.4,Math.min(3.2,U*.2)-.6,V/2+.4);B(p,.9,1.95,C.dark)}rows(Math.min(3.2,U*.2)+2.2,2.1,C.dark,C.red,0)}
 else if(Ty=='fit'){grid(1.8,1,1.6,1.6,(a,i,j)=>{if((i+j)%2){B([a[0],a[1]+.15,a[2],a[3]-.15],0,.22,C.black);B([a[2]-.2,a[1]+.1,a[2]-.1,a[3]-.1],.22,1.3,C.grey);B([a[2]-.35,a[1]+.2,a[2]-.1,a[3]-.2],1.2,1.45,C.black)}else{B([a[0]+.1,a[1]+.35,a[2]-.2,a[3]-.35],.4,.5,C.red);B([a[2]-.4,a[1],a[2]-.3,a[3]],0,1.2,C.steel);B([a[2]-.4,a[1]-.0,a[2]-.32,a[3]],1.2,1.26,C.steel)}},1.5)}
 else if(Ty=='meas'){grid(2.1,1,1.7,1.7,(a,i,j)=>{const k=(i+j*2)%3,y=(a[1]+a[3])/2;if(k==0){B([a[0],y-.38,a[2]-.3,y+.38],.05,.2,C.black);B([a[0],y-.46,a[2]-.2,y-.38],.05,.26,C.grey);B([a[0],y+.38,a[2]-.2,y+.46],.05,.26,C.grey);for(const s of[-.42,.42])B([a[2]-.35,y+s-.04,a[2]-.27,y+s+.04],.2,1.3,C.steel);B([a[2]-.4,y-.42,a[2]-.24,y+.42],1.2,1.42,C.black)}
    else if(k==1){const x=(a[0]+a[2])/2;B([x-.6,y-.05,x+.6,y+.05],.05,.14,C.grey);B([x+.12,y-.14,x+.62,y+.14],.18,.62,C.blue);B([x-.34,y-.05,x-.26,y+.05],.1,.95,C.steel);B([x-.44,y-.14,x-.16,y+.14],.95,1.03,C.black);B([x+.4,y-.05,x+.48,y+.05],.6,1.15,C.steel);B([x+.32,y-.28,x+.42,y+.28],1.12,1.18,C.black)}
    else{B([a[0]+.05,a[1]+.1,a[2]-.05,a[3]-.1],.42,.55,LC('#a9c4cc'));B([a[0]+.05,a[1]+.1,a[0]+.45,a[3]-.1],.55,.64,C.white);for(const x of[a[0]+.15,a[2]-.22])for(const z of[a[1]+.16,a[3]-.23])B([x,z,x+.07,z+.07],0,.42,C.steel)}},1.4);
   wallAt(1.6,.75,12,s=>{B(s(0,1.6,0,.7),.67,.72,C.white);B(s(.05,.1,.05,.65),0,.67,C.grey);B(s(1.5,1.55,.05,.65),0,.67,C.grey);B(s(.3,.85,.14,.18),.84,1.2,C.black);B(s(.33,.82,.18,.2),.87,1.17,LC('#7fb4d8'),8);B(s(1.05,1.4,.15,.5),.72,.95,C.grey)});
   wallAt(.6,.5,12,s=>{B(s(.08,.52,.05,.48),0,.08,C.white);B(s(.26,.34,.05,.12),.08,2.05,C.steel);B(s(.16,.44,.05,.36),1.7,1.74,C.white)});bookcase(2,1.9,1.6,11);notice(1)}
 else if(Ty=='prac'){board(14);const cv=[LC('#e6b9bd'),LC('#a9cdb4'),C.white,LC('#a9cdb4')],rl=LC('#d5d8d8'),two=V>6.2;let i=0;
   // 看護の実習室: 両がわの壁に頭を向けたベッド、床頭台、点滴の台、天井のカーテンレール
   for(let u=2.7;u+1<U-.7;u+=2.55)for(const s of two?[0,1]:[0]){const Q=(a,b,c,e)=>s?T(u+a,V-e,u+c,V-b):T(u+a,b,u+c,e),a=Q(0,.14,1,2.24);if(!free(a)||i++%7==5)continue;sol(a);B(a,.34,.44,C.steel);B(Q(.04,.2,.96,2.18),.44,.58,C.white);B(Q(.02,.85,.98,2.2),.58,.63,pick(cv));B(Q(.2,.26,.8,.62),.58,.69,LC('#f7f5ee'));B(Q(0,.14,1,.2),.2,.98,LC('#c9a874'));B(Q(0,2.18,1,2.24),.2,.75,LC('#c9a874'));for(const x of[.06,.86])for(const z of[.24,2.06])B(Q(x,z,x+.08,z+.08),0,.34,C.grey);
    const t=Q(1.08,.14,1.5,.58);if(free(t)){B(t,0,.78,LC('#d9c7a2'));B(Q(1.1,.58,1.48,.6),.1,.35,LC('#c4ab7c'))}if(i%3==1){const p=Q(-.22,.4,-.18,.44);B(p,.05,1.8,C.steel);B(Q(-.3,.32,-.1,.52),0,.05,C.grey);B(Q(-.26,.38,-.14,.46),1.45,1.75,LC('#dfeef0'))}
    B(Q(-.7,2.6,1.8,2.63),2.72,2.75,rl);B(Q(1.77,.1,1.8,2.63),2.72,2.75,rl);if(i%2)B(Q(1.74,.12,1.83,.62),.5,2.72,LC('#efe6cf'))}
   bookcase(2,1.9,1.6,11);wallAt(1.5,.6,10,s=>{B(s(0,1.5,0,.6),0,.8,C.white);B(s(.4,1.1,.12,.5),.8,.82,C.steel);B(s(.72,.78,.1,.16),.8,1.05,C.steel)})}
 else if(Ty=='change'){const c2=LC('#b9c3c6');for(let i=0;i<4;i++)wallAt(1.8,.5,14,s=>{B(s(0,1.8,0,.5),0,1.85,c2);for(let k=0;k<5;k++)B(s(k*.36+.03,k*.36+.33,.5,.515),.1,1.78,var_(c2,.06));for(let k=0;k<5;k++)B(s(k*.36+.27,k*.36+.3,.515,.53),.95,1.05,C.black)});grid(2,.45,2,1.8,a=>{B(a,.38,.44,C.wood);for(const x of[a[0]+.2,a[2]-.28])B([x,a[1]+.08,x+.08,a[3]-.08],0,.38,C.grey)},1.3)}
 else if(Ty=='comm'){notice(1);const L=X;grid(L?1.9:1.1,L?1.1:1.9,1.7,1.7,a=>dining(a,LC('#ebdfc4'),LC('#cf8d4e')),1.3)}
 else if(Ty=='uporch'){// 大学会館のくぼんだ入口。床は外の台と同じ高さ。左(東)の口の奥に緑の掲示板 (紙はなし)
  const wl=LC('#5e564a'),T=.45;B(q,0,T,LC('#8c8172'),21);const e=q[2]>-12;
  if(e){B([q[0],q[3]-.2,q[2],q[3]-.1],T,2.95,wl);B([q[2]-.2,q[1],q[2]-.1,q[3]],T,2.95,wl);B([-14.75,q[3]-.25,-12.35,q[3]-.2],T+.75,T+1.95,LC('#8b8a80'));B([-14.68,q[3]-.27,-12.42,q[3]-.25],T+.82,T+1.88,LC('#1f4438'));B([q[0],q[3]-.2,q[0]+.05,q[3]+.12],T,2.95,wl)}
  else B([q[0]+.1,q[1],q[0]+.2,q[3]],T,2.95,wl)}
 else if(Ty=='uhall'){// ポーチの奥のホール。3段下りると第1食堂の高さ (段と階段の向きは想像)
  const T=.45,fl=LC('#a49a88'),wl=LC('#d9d0bd');B([q[0],q[1],q[2],133.6],0,T,fl,21);for(let i=0;i<2;i++)B([q[0],133.6+i*.3,q[2],133.9+i*.3],0,T*(2-i)/3,fl,21);for(let i=0;i<3;i++)B([q[0],133.57+i*.3,q[2],133.61+i*.3],T*(3-i)/3-.03,T*(3-i)/3+.004,LC('#4f4a42'));
  zone.push([q[0],q[1],q[2],136]);wallAt(1.1,.8,12,s=>vend(s));B([-20,146.6,-19.85,150.2],1.0,2.1,LC('#a99b80'),9);for(const z of[146.75,150.0])B([-19.96,z,-19.89,z+.07],0,1.0,LC('#8b8f90'));sol([-20.03,146.6,-19.82,150.2])/* けいじ板は壁のない所にあるので、足を付けて、すり抜けないようにする */}
 else if(Ty=='ucor'){// 2階の西の自動ドアの中: 白いせまいろうか。はば木、戸の内がわの紺のマット、天井の細い灯り。自販機もいすもない
  if(q[2]==-19){B([-20.95,q[1]+.12,-19.1,q[3]-.12],.004,.02,LC('#23293a'));for(let x=q[0]+1.2;x<q[2]-1;x+=2.6)B([x,142.55,x+1.25,142.65],2.95,3.0,LC('#fff8ea'),19);B([-20.2,q[1]+.1,-19.9,q[1]+.14],1.1,1.55,LC('#c8c6bf'))}else for(let z=q[1]+1.4;z<q[3]-1;z+=2.8)B([-31.05,z,-30.95,z+1.25],2.95,3.0,LC('#fff8ea'),19)}
 else if(Ty=='ucoop'){// 大学会館の2階の生協の店。棚、レジ、窓口、機械の場所は店の案内図、床と戸の内がわは戸のガラスごしに見えた所に合わせた。高さと品物は想像。品物は色だけ、字と印はない
  let sd=31;const R1=()=>(sd=sd*16807%2147483647)/2147483647,pk=a=>a[R1()*a.length|0],vr=(c,k=.13)=>{const m=1+(R1()-.5)*k*2;return c.map(v=>v*m)},N=a=>a.map(k=>LC(k).map(v=>v*.72+.13)),H=c.top||3.5,
  wh=LC('#e6e4dc'),wl=LC('#dcd9cd'),cr=LC('#e8d8b2'),lw=LC('#d9c4a0'),dk=LC('#34373a'),bk=LC('#1f2022'),st=LC('#aeb3b4'),hb=LC('#2e2620'),bl=LC('#3f93c4'),ye=LC('#e2c23e'),pp=LC('#efeee9'),
  SN=N(['#c8622f','#d9a531','#b23a35','#6f8f3c','#d8c9a0','#8b5a36','#e0d9c8','#a8486a']),CU=N(['#e7e3d8','#c4402f','#d8a23a','#3f6f57','#e7e3d8','#7a4a34']),PA=N(['#c99a5c','#dcc08c','#b27a42','#e6dcc6','#a8683c']),BG=N(['#e8e7e2','#4f7fa8','#cfd3d4','#39424c','#d3b64a','#6f9b8a','#b04a48']),BK=N(['#7a3b34','#2f4d6d','#d9d2bf','#4b6b4f','#b88d3c','#5a4a6a','#e6e6e2','#8f4b3a','#c7cdd0']),BE=N(['#4a3a2c','#c9b07a','#e3dfd2','#5d7f45','#c77f35','#a8503a']),DR=N(['#4f8f4a','#c9d7dd','#b98a4a','#3a2a24','#d6d2c4','#c4503a','#3f6fa8','#d9b83e']),
  // 南北に長い両面の棚。w=はば、G=品物のはばと高さ、e=はしの棚
  gon=(x,z0,z1,w,h,P,G,e=.32)=>{const a=w/2;sol([x-a,z0,x+a,z1]);const u0=z0+e,u1=z1-e;B([x-a,z0,x+a,z1],0,.12,wl);B([x-.03,u0,x+.03,u1],.12,h,wh);const n=Math.max(3,Math.round((h-.1)/.36)),dy=(h-.12)/n;
   for(let k=0;k<n;k++){const y=.12+k*dy,d=a-.04-k*.035;B([x-d,u0,x+d,u1],y,y+.025,wh);for(const s of[-1,1]){const X=x+s*d;B([Math.min(X,X+s*.012),u0,Math.max(X,X+s*.012),u1],y-.02,y+.03,wl);for(let u=u0+.03;u<u1-.1;){const g=G[0]+R1()*G[1],v=Math.min(u+g,u1-.02),t=Math.min(dy-.05,G[2]+R1()*G[3]);if(R1()<.94)B(s<0?[X+.03,u,x-.05,v-.015]:[x+.05,u,X-.03,v-.015],y+.025,y+.025+t,vr(pk(P)));u=v}}}
   for(const u of[u0,u1-.03])B([x-a+.02,u,x+a-.02,u+.03],0,h,wh);
   if(e>.1)for(const s of[0,1]){const p=s?u1:z0,q2=s?z1:u0;for(let k=0;k<3;k++){const y=.12+k*.36;B([x-a+.04,p,x+a-.04,q2],y,y+.025,wh);for(let i=0;i<3;i++)B([x-a+.08+i*(w-.14)/3,p+.04,x-a+.08+(i+1)*(w-.14)/3-.03,q2-.04],y+.025,y+.2+R1()*.1,vr(pk(P)))}}};

  // 戸の内がわの黒いマット (入口と、西の出口)
  B([-19.5,154.62,-15.7,156.0],.004,.018,LC('#2a2b2d'),13);B([-26.1,154.62,-23.9,155.6],.004,.018,LC('#2a2b2d'),13);

  // 北のかべの内がわ (白い板。戸の所はあける。色は想像)
  for(const[x0,x1,y]of[[-38.45,-26.05,0],[-23.95,-19.5,0],[-15.7,-13.55,0],[-26.05,-23.95,2.52],[-19.5,-15.7,2.52]])B([x0,154.43,x1,154.48],y,H,wl);
  // まん中の棚 5列。前: 菓子2列、文具3列。奥: パン、菓子、カップめん、文具、パソコンの用品
  for(const[i,x]of[-17.6,-20.4,-23.2,-25.7,-28.1].entries()){const S=[.16,.14,.17,.1],P1=[.1,.16,.06,.2];gon(x,162.3,165.75,.95,1.42,i<2?SN:BG,i<2?S:P1);if(i)gon(x,166.95,170.1,.95,1.42,[0,SN,CU,BG,BG][i],i==1?S:i==2?[.11,.05,.1,.05]:P1)}
  gon(-17.6,166.95,169.2,.95,1.3,PA,[.16,.1,.08,.05],.1);

  // サラダと弁当のひくい冷たい台 (パンの棚の南)
  sol([-18.1,169.25,-17.1,172.2]);B([-18.1,169.25,-17.1,172.2],0,.72,wh);B([-18.12,169.23,-17.08,172.22],.05,.14,dk);B([-18.02,169.33,-17.18,172.12],.72,.75,st);B([-18.1,169.25,-18.06,172.2],.72,.95,st);B([-17.14,169.25,-17.1,172.2],.72,.95,st);for(let z=169.42;z<171.9;z+=.4)for(const x of[-17.98,-17.57]){B([x,z,x+.34,z+.3],.75,.79,bk);B([x+.03,z+.03,x+.31,z+.27],.79,.83,vr(pk(BE)))}

  // 東のかべ: めん、弁当、おにぎり、デザートの冷たい棚。北はしはアイスのひくいケース
  {const x0=-14.75,z0=165.3,z1=173.45;sol([x0,z0,-13.6,z1]);B([-13.95,z0,-13.6,z1],0,2.1,wh);B([x0,z0,-13.6,z1],0,.42,wh);B([x0+.1,z0,-13.6,z1],2.08,2.32,wh);B([x0+.16,z0+.05,x0+.3,z1-.05],2.05,2.08,LC('#c9d3d4'),19);for(let k=0;k<4;k++){const y=.42+k*.41,a=x0+.06+k*.12;B([a,z0+.05,-13.95,z1-.05],y,y+.025,st);B([a-.012,z0+.05,a,z1-.05],y-.02,y+.04,wh);for(let z=z0+.1;z<z1-.35;z+=.3){const L1=z<167.3?CU:z<169.6?N(['#e4e2da','#38433c','#d8d4c6']):z<171.6?BE:N(['#c9a24c','#d8cfb8','#8f5a3a']);if(R1()<.93)B([a+.04,z,Math.min(-13.98,a+.4),z+.25],y+.025,y+.1+R1()*.08,vr(pk(L1)))}}for(let z=z0;z<z1+.1;z+=2.0375)B([x0,z-.03,-13.6,z+.03],0,2.3,wh)}
  sol([-14.75,162.7,-13.6,165.2]);B([-14.75,162.7,-13.6,165.2],0,.8,wh);B([-14.77,162.68,-13.6,165.22],.05,.13,dk);B([-14.65,162.8,-13.7,165.1],.8,.815,LC('#c5d6dd'));for(let z=162.9;z<164.9;z+=.44)for(const x of[-14.55,-14.12])B([x,z,x+.36,z+.36],.815,.83,vr(pk(BE)));B([-14.75,162.7,-14.68,165.2],.8,.9,st);B([-14.75,163.92,-13.6,163.98],.8,.9,st);

  // 東のかべの北より: コピー機、青い充電器のスタンド、灰と白のチャージ機 (色は図の小さな写真に合わせた)
  sol([-14.45,160.3,-13.6,161.8]);B([-14.45,160.5,-13.65,161.6],0,.95,LC('#d3d5d3'));B([-14.4,160.55,-13.7,161.5],.95,1.12,LC('#4a4e52'));B([-14.35,160.3,-13.85,160.5],.62,.67,st);B([-14.47,160.55,-14.45,161.55],.12,.5,LC('#b9bcbb'));B([-14.5,160.95,-14.3,161.35],1.0,1.17,bk);
  sol([-14.0,158.75,-13.6,159.35]);B([-13.98,158.75,-13.62,159.35],0,1.42,pp);B([-14.0,158.79,-13.98,159.31],.12,1.36,bl);B([-14.005,158.79,-13.99,159.31],.62,.86,LC('#4b5a60'));B([-13.95,158.79,-13.9,159.31],1.42,1.72,ye);
  sol([-14.3,157.2,-13.6,158.0]);B([-14.3,157.2,-13.6,158.0],0,1.85,LC('#8d959a'));B([-14.32,157.28,-14.3,157.92],1.42,1.75,bk);B([-14.36,157.24,-14.3,157.96],.86,1.36,LC('#3d4a56'));B([-14.375,157.42,-14.36,157.88],.95,1.25,bk);B([-14.375,157.28,-14.36,157.4],.95,1.25,ye);B([-14.32,157.26,-14.3,157.94],.56,.8,pp);
  sol([-14.15,155.95,-13.6,156.6]);B([-14.15,155.95,-13.6,156.6],0,.92,pp);B([-14.2,155.95,-13.6,156.6],.92,1.48,wh);B([-14.215,156.2,-14.2,156.55],1.0,1.42,bk);B([-14.22,156.23,-14.21,156.52],1.04,1.38,LC('#4f9fcc'),19);B([-14.165,156.0,-14.15,156.55],.25,.82,LC('#d8dcc0'));B([-14.17,156.0,-14.16,156.55],.7,.82,ye);

  // カタログの棚: 高い板の東に半円の台が3つ
  sol([-20.8,156.4,-20.55,160.1]);B([-20.8,156.4,-20.62,160.1],0,1.72,lw);for(const z of[157.05,158.25,159.45]){sol([-20.55,z-.5,-19.75,z+.5]);for(let k=0;k<4;k++){const r2=.8-k*.17,y=.2+k*.36;for(let i=0;i<7;i++){const a=-r2*.62+i*r2*1.24/7,e=a+r2*1.24/7,X=-20.6+r2*Math.sqrt(Math.max(.08,1-((a+e)/2/(r2*.66))**2));B([-20.62,z+a,X,z+e],y-.1,y,lw);B([X-.05,z+a+.015,X-.02,z+e-.015],y,y+.27,vr(pk(BK)))}}}

  // 有人のレジ (かぎ形の台) と、セルフレジの台 2つ
  sol([-24.4,157.9,-22.1,158.6]);sol([-22.7,158.6,-22.1,160]);B([-24.4,157.9,-22.1,158.6],0,.88,cr);B([-22.7,158.6,-22.1,160],0,.88,cr);B([-24.42,157.88,-22.08,158.62],.88,.92,wh);B([-22.72,158.62,-22.08,160.02],.88,.92,wh);for(const x of[-23.9,-23.1]){B([x,158.1,x+.42,158.4],.92,1.02,dk);B([x+.04,158.22,x+.38,158.26],1.02,1.36,bk)}B([-22.62,159.2,-22.2,159.8],.92,.98,LC('#d9772f'));
  for(const x of[-26.35,-28.85]){sol([x-.42,158.3,x+.42,160.1]);B([x-.42,158.3,x+.42,160.1],0,.84,wh);B([x-.43,158.28,x+.43,160.12],.84,.88,st);B([x-.04,158.32,x+.04,160.08],.88,1.0,wl);for(const z of[158.55,159.45])for(const s of[-1,1]){const p=x+s*.13;B([Math.min(p,p+s*.05),z,Math.max(p,p+s*.05),z+.42],1.0,1.42,bk);B([Math.min(p+s*.05,p+s*.06),z+.03,Math.max(p+s*.05,p+s*.06),z+.39],1.04,1.38,LC('#7fa9bd'),19)}}
  // 北のかべぎわのひくい台 (図の形だけ。何の台かは想像)
  for(const[a,b]of[[-29.4,-27.2],[-23.5,-22.1]]){sol([a,154.65,b,155.1]);B([a,154.65,b,155.1],0,.62,wl);for(let x=a+.08;x<b-.4;x+=.5)B([x,154.7,x+.42,155.05],.62,.72+R1()*.18,vr(pk(a<-25?BK:N(['#8c9296','#9ba0a2']))))}

  // 雑誌の段の棚と、本棚 (文庫と専門書、2列×2)、西のかべの本棚
  sol([-30.85,163.2,-29.95,166.6]);for(let k=0;k<4;k++){const y=.18+k*.27;B([-30.82+k*.09,163.2,-29.98-k*.09,166.6],y-.16,y,lw);for(const s of[-1,1])for(let z=163.24;z<166.4;z+=.27){const X=s<0?-30.8+k*.09:-30-k*.09;B([X-.015,z,X+.015,z+.23],y,y+.26,vr(pk(BK)))}}B([-30.46,163.2,-30.34,166.6],.99,1.34,lw);
  for(const x of[-33.6,-35.95])for(const[a,b]of[[162.2,165.8],[166.95,169.65]])gon(x,a,b,1.1,1.78,BK,[.07,.17,.18,.08],.04);
  for(const[a,b]of[[161.9,166.1],[166.7,170.9]]){sol([-38.4,a,-38.05,b]);B([-38.4,a,-38.36,b],0,2.05,lw);for(const u of[a,(a+b)/2,b-.03])B([-38.4,u,-38.05,u+.03],0,2.05,lw);for(let k=0;k<6;k++){const y=.08+k*.34;B([-38.4,a,-38.05,b],y-.03,y,lw);for(let z=a+.06;z<b-.3;){const g=.14+R1()*.3;B([-38.34,z,-38.1,Math.min(z+g,b-.05)-.01],y,y+.19+R1()*.08,vr(pk(BK)));z+=g}}}

  // 北西: 講座の受付 (うすい木の台、黒い板、上はガラス) と前の四角いいす、黄色い机の集まりの場所
  {const a=-35.6,b=-30.7;sol([a,158.6,b,160.25]);B([a,160.15,b,160.25],0,2.2,wl);B([a,160.25,b,160.262],2.0,2.12,LC('#b8483c'));B([a,158.6,b,159.1],0,1.02,lw);B([a-.03,158.55,b+.03,159.15],1.02,1.07,cr);B([a+1.3,158.585,b-1.3,158.6],.55,.98,LC('#2c332d'));for(const x of[a+.35,b-1.05])B([x,158.585,x+.7,158.6],.5,.98,pp);for(const x of[a+.35,b-1.05])B([x,158.58,x+.7,158.59],.62,.7,bl);
   B([a,159.12,b,159.16],1.07,2.1,LC('#a3b3ae'));for(let i=0;i<6;i++){const x=a+i*(b-a-.05)/5;B([x,159.08,x+.05,159.18],1.07,2.14,LC('#6f7a78'))}B([a,159.05,b,159.2],2.1,2.2,LC('#6f7a78'));B([a,159.2,b,160.15],0,1,wl);
   for(const[i,k]of['#6f9a3c','#d0713a','#6f9a3c'].entries()){const x=-34.4+i*.86;sol([x,157.9,x+.82,158.4]);B([x,157.9,x+.82,158.4],.04,.42,LC(k));B([x+.05,157.95,x+.77,158.35],0,.04,bk)}
   for(const x of[-34.95,-33.3]){sol([x-.06,154.6,x+1.68,156.25]);table([x,155.5,x+1.62,156.25],ye,.72);for(const e of[.42,1.2]){chair(x+e,155.2,0,1,LC('#4a7fb0'));chair(x+e,156.6,0,-1,LC('#4a7fb0'))}}B([-33.6,155.7,-33.0,156.05],.72,.74,bk)}

  // 南のかべの冷たい飲みものの棚 (はば7m、戸8枚、中は明るい)。うしろは倉
  {const a=-21.2,b=-14.05,w=(b-a)/8;sol([a,173.55,-13.6,177.4]);B([a,173.95,-13.6,177.4],0,H,wl);B([b,173.55,-13.6,173.95],0,H,wl);B([a,173.55,b,173.95],2.15,H,wl);B([a,173.54,b,173.55],2.2,2.55,LC('#3d6f96'));B([a,173.55,b,173.95],0,.16,dk);B([a,173.9,b,173.95],.16,2.15,LC('#848f92'),19);
   for(let i=0;i<8;i++){const x=a+i*w;for(let k=0;k<5;k++){const y=.18+k*.39;B([x+.03,173.64,x+w-.03,173.9],y,y+.02,st);for(let j=0;j<4;j++){const u=x+.06+j*(w-.12)/4,cl=vr(pk(DR));B([u+.01,173.68,u+(w-.12)/4-.012,173.86],y+.02,y+.24,cl);B([u+.05,173.72,u+(w-.12)/4-.05,173.82],y+.24,y+.29,pp)}}}
   for(let i=0;i<=8;i++){const x=Math.min(a+i*w,b-.05);B([x,173.55,x+.05,173.64],.16,2.15,bk);if(i<8)B([x+w-.1,173.51,x+w-.07,173.54],.8,1.5,st)}}
  // 飲みものの棚と窓口の間のかべ (閉じた戸)
  sol([-22.8,173.5,-21.2,173.65]);B([-22.8,173.5,-21.2,173.65],0,H,wl);B([-22.45,173.485,-21.6,173.5],0,2.1,LC('#b9b7ae'));B([-22.36,173.47,-22.3,173.485],.95,1.05,st);

  // 南の窓口 4つ: うすい黄の木の台、上に下がまるいこげ茶の板、うしろは白い事務の場所。1か所だけ中へ入れる
  for(const[a,b,k]of[[-27.1,-22.8,0],[-31.2,-27.25,1],[-35.95,-32.3,2],[-38.4,-36.1,3]]){sol([a,173.4,b,174]);B([a,173.45,b,174],0,.94,cr);B([a-.02,173.38,b+.02,174.03],.94,.98,LC('#dcc695'));B([a,173.42,b,173.52],2.95,H,wl);
   const M1=18,w=(b-a)/M1;for(let i=0;i<M1;i++){const t=((i+.5)/M1-.5)*2,y=Math.abs(t)>.82?2.62:2.62-.42*Math.sqrt(1-(t/.86)**2);B([a+i*w,173.4,a+(i+1)*w,173.46],y,3.0,hb)}
   for(let i=0;i<9;i++)B([a+(b-a)*(.3+i*.045),173.39,a+(b-a)*(.3+i*.045)+.03,173.4],2.42,2.45,pp);
   for(let i=0;i<3;i++){const x=a+.25+i*(b-a-.5)/3;if(i==1&&k<3){B([x,173.6,x+.45,173.64],.98,1.36,dk);B([x+.18,173.62,x+.26,173.75],.98,1.05,dk)}else B([x,173.55,x+.34,173.85],.98,1.05+R1()*.22,vr(pk(k==1?BK:BG)))}
   for(let i=0;i<3;i++){const x=a+.15+i*(b-a-.3)/3,e=x+(b-a-.3)/3-.08;B([x,177.36,e,177.4],1.15,2.1,LC(k==1?'#eef0f0':'#cfd8d9'));if(k>1)for(let j=0;j<3;j++)B([x+.08+j*(e-x)/3,177.35,x+.08+j*(e-x)/3+.2,177.36],1.85,2.02,pp)}
   if(k>1)B([a,177.355,b,177.37],1.78,2.08,LC('#7fb4d2'));if(b-a>2.5){sol([a+.3,176.55,b-.4,177.3]);table([a+.3,176.55,b-.4,177.3],LC('#d5d6d2'),.72);for(let x=a+.6;x<b-1;x+=1.15){B([x,176.95,x+.48,177.0],.8,1.15,dk);B([x+.55,176.7,x+.85,177.05],.72,.8+R1()*.2,vr(pk(BG)))}}}
  for(const x of[-27.18,-36.03]){sol([x-.05,175.9,x+.05,177.4]);B([x-.05,175.9,x+.05,177.4],0,1.9,LC('#c3c9c8'))}
  B([-32.3,173.42,-31.2,173.52],2.62,H,wl);B([-36.1,173.42,-35.95,173.52],0,H,wl);sol([-36.1,173.42,-35.95,174]);
  for(let i=0;i<5028;i++)r()}
 else if(Ty=='udon'){// 2階のどんぶりの店。台と機械の場所は店の案内図に合わせた。戸のガラスは赤い布のような物で中が見えないので、色、高さ、机の数は想像。字と絵と値段はない
  const H=c.top||3.5,wd=LC('#87695a'),lt=LC('#cdb089'),wh=LC('#e6e4dc'),st=LC('#adb3b4'),s2=LC('#8d9496'),dk=LC('#2f2c2a'),rd=LC('#b5625a'),bl=LC('#7fb0c6'),ye=LC('#dcc67e'),gr=LC('#a5b86f'),pp=LC('#efeee9'),bw=[LC('#e8e4d8'),LC('#5a3a2a'),LC('#c9563a')];

  // 戸の内がわのマット
  B([-10.55,154.62,-8.25,155.6],.004,.018,LC('#4a4b4a'),13);
  for(const[x0,x1,y]of[[-13.45,-10.6,0],[-8.2,-6.05,0],[-10.6,-8.2,2.52]])B([x0,154.43,x1,154.48],y,H,wh);
  // 厨房との仕切りのかべ。まん中の北よりに人の通る口が1つ
  sol([-11.6,154.6,-11.48,158.5]);B([-11.6,154.6,-11.48,158.5],0,H,wh);B([-11.6,158.5,-11.48,159.75],2.1,H,wh);B([-11.485,154.6,-11.475,158.5],0,1.0,wd);for(let i=0;i<3;i++)B([-11.56,158.56+i*.4,-11.53,158.92+i*.4],1.45,2.1,LC('#3c4a58'));
  // 厨房: 西のかべぎわにこんろ、流し、冷蔵庫、上に換気のおおい
  for(const[z,w,h]of[[155,1.0,1.85],[156.2,1.5,.86],[160.2,1.9,.86],[162.3,1.5,.86],[164.0,1.6,1.85]]){sol([-13.35,z,-12.84,z+w]);B([-13.35,z,-12.84,z+w],0,h,st);if(h>1){B([-12.84,z+.04,-12.82,z+w/2-.02],.12,h-.06,s2);B([-12.84,z+w/2+.02,-12.82,z+w-.04],.12,h-.06,s2)}else{B([-13.3,z+.1,-12.92,z+w-.1],.86,.9,dk);for(let u=z+.2;u<z+w-.3;u+=.5)B([-13.2,u,-12.98,u+.34],.9,1.12,s2)}}
  B([-13.38,160,-12.7,163.9],2.05,2.45,st);B([-13.38,156.1,-13.1,157.8],1.45,1.48,st);for(let i=0;i<6;i++)B([-13.34,156.2+i*.26,-13.14,156.4+i*.26],1.48,1.62,bw[i%2]);

  // 台: 北から 飲みもの、注文、受けとり、レジ、うけとりの窓口
  sol([-11.6,159.8,-10.95,165.8]);B([-11.6,159.8,-10.95,165.8],0,.95,wd);B([-11.65,159.75,-10.9,165.8],.95,1.0,lt);for(const[z0,z1,k]of[[159.85,161.55,bl],[161.65,162.6,lt],[162.65,163.6,lt],[163.65,164.6,rd],[164.65,165.75,ye]]){B([-10.95,z0,-10.93,z1],.18,.8,k);B([-11.5,z0,-11.46,z1],2.2,2.55,k)}
  B([-11.6,159.75,-11.5,165.85],2.15,H,wd);
  for(let i=0;i<3;i++){B([-11.55,159.95+i*.5,-11.15,160.35+i*.5],1.0,1.55,i==1?s2:st);B([-11.16,160.02+i*.5,-11.14,160.28+i*.5],1.32,1.5,[bl,rd,gr][i])}
  B([-11.5,161.75,-11.05,162.5],1.0,1.02,pp);for(let i=0;i<4;i++)B([-11.45,162.75+i*.2,-11.15,162.91+i*.2],1.0,1.1,bw[i%3]);B([-11.55,162.65,-11.2,163.6],1.5,1.53,st);for(const z of[162.67,163.55])B([-11.5,z,-11.47,z+.03],1.0,1.5,st);
  for(const z of[163.95,165.0]){B([-11.45,z,-11.1,z+.4],1.0,1.1,dk);B([-11.32,z+.03,-11.28,z+.37],1.1,1.42,dk)}

  // 手を洗う台、メニューの板 (字も絵もない)、奥の水の機械と、ふたとはしの台、容器をもどす箱
  sol([-11.47,155.2,-10.95,156.1]);B([-11.47,155.2,-10.95,156.1],0,.78,wh);B([-11.4,155.32,-11.05,155.98],.78,.8,s2);B([-11.42,155.62,-11.2,155.67],.8,1.0,st);B([-11.47,155.3,-11.46,156.0],1.2,1.8,LC('#b9c6c8'));
  sol([-10.55,157.0,-9.85,157.3]);B([-10.55,157.12,-9.85,157.18],.5,1.7,bl);for(const x of[-10.56,-9.88])B([x,157.0,x+.04,157.3],0,1.72,dk);for(const z of[157.105,157.18])for(let j=0;j<3;j++)for(let i=0;i<3;i++)B([-10.48+i*.21,z,-10.31+i*.21,z+.015],.65+j*.34,.92+j*.34,[pp,LC('#d6bc92'),LC('#bf8a6c')][(i+j)%3]);
  sol([-10.8,165.25,-10.1,165.85]);B([-10.8,165.3,-10.1,165.85],0,.85,wd);B([-10.7,165.4,-10.2,165.8],.85,1.35,st);B([-10.6,165.38,-10.3,165.4],1.05,1.2,dk);
  sol([-9.8,165.25,-8.75,165.85]);B([-9.8,165.3,-8.75,165.85],0,.82,lt);for(let i=0;i<3;i++)B([-9.72+i*.32,165.42,-9.46+i*.32,165.75],.82,.98+i*.04,[pp,wd,dk][i]);
  sol([-7.7,154.68,-6.35,155.25]);B([-7.7,154.68,-6.35,155.25],0,1.0,gr);B([-7.7,154.67,-6.35,155.26],1.0,1.05,dk);for(const x of[-7.5,-6.85])B([x,155.25,x+.4,155.262],.62,.86,dk);

  // 食べる席 (東がわ)
  for(const z of[157.2,159.6,162]){sol([-7.8,z,-6.4,z+.75]);table([-7.8,z,-6.4,z+.75],lt,.7);for(const x of[-7.45,-6.75]){chair(x,z-.32,0,1,wd);chair(x,z+1.07,0,-1,wd)}}}
 else if(Ty=='peco'){// 食堂の横の小さな店。戸の正面のおくに光る飲み物の棚、左のおくに灯りのついた棚、入口に灰色のマット。名前や印は入れない
  const x0=q[0],z0=q[1],x1=q[2],z1=q[3],st=LC('#a9adae'),wh=LC('#dedcd4'),dk=LC('#2c2b2b'),GD=['#7d4a42','#97794f','#5b6a55','#4d5866','#b9b2a0','#6d5a4c','#8f6549','#c2bbac','#544c50','#868870','#a9a59b','#44403c'],DK=['#c7cbca','#8d9698','#565c5b','#a39c8a','#463c36','#7f8a80','#d6d4cb'],gd=()=>var_(LC(GD[r()*GD.length|0]),.18);
  B([69.95,z1-1.75,72.2,z1-.12],0,.018,LC('#77787a'),13);
  for(const w of[[x0+.1,z0+.1,x1-.1,z0+.125],[x0+.1,z0+.12,x0+.125,z1-.3],[x1-.125,z0+.12,x1-.1,z1-.3]])B(w,.05,3.27,LC('#45423d'));
  // 棚: ax=1 は南北にのびる。両がわに品物
  const gon=(a,h,ns,L2)=>{sol(a);const W=a[2]-a[0],Lz=a[3]-a[1],X2=W>Lz;B(a,0,.12,dk);B(X2?[a[0],(a[1]+a[3])/2-.02,a[2],(a[1]+a[3])/2+.02]:[(a[0]+a[2])/2-.02,a[1],(a[0]+a[2])/2+.02,a[3]],.1,h,wh);const n=Math.max(3,Math.round(h/.33));for(let k=0;k<n;k++){const y=.14+k*(h-.14)/n;B(a,y,y+.025,wh);for(const s of ns){const len=X2?W:Lz;for(let u=.05;u<len-.2;u+=.2+r()*.16){const w2=.17+r()*.1,hh=.1+r()*.15,o0=s<0?.03:(X2?Lz:W)/2+.05,o1=s<0?(X2?Lz:W)/2-.05:(X2?Lz:W)-.03;if(r()<.08)continue;B(X2?[a[0]+u,a[1]+o0,a[0]+u+w2,a[1]+o1]:[a[0]+o0,a[1]+u,a[0]+o1,a[1]+u+w2],y+.025,y+.025+hh,gd())}}}};
  gon([67.6,-152.2,68.5,-146.9],1.35,[-1,1]);gon([69.95,-152.2,70.85,-147.4],1.35,[-1,1]);
  // まん中寄りの台 (だいだいと白の紙は色の面だけ) と、低い仕切り、白い柱
  {const a=[69.0,-146.6,69.6,-146.0];if(free(a)){sol(a);B(a,0,.8,wh);B([a[0]+.04,a[3],a[2]-.04,a[3]+.012],.1,.72,LC('#c9763a'));B([a[0]+.12,a[3]+.012,a[2]-.12,a[3]+.016],.3,.6,LC('#eceae2'));for(let i=0;i<4;i++)B([a[0]+.05+i*.13,a[1]+.1,a[0]+.15+i*.13,a[3]-.1],.8,.95,gd())}}
  {const a=[68.62,-144.9,68.8,-144.72];sol(a);B(a,0,3.28,LC('#d5d2c8'))}
  // おくの、光る飲み物の棚 (戸の正面)
  {const a=[69.7,z0+.12,72.7,z0+.85];sol(a);B(a,0,2.1,LC('#c9cbca'));B([a[0]+.05,a[3]-.02,a[2]-.05,a[3]+.004],.25,1.72,LC('#4b5358'));B([a[0]+.02,a[3]-.05,a[2]-.02,a[3]+.03],1.74,2.06,LC('#c3cad2'),19);for(let k=0;k<4;k++){const y=.3+k*.35;B([a[0]+.05,a[3]-.01,a[2]-.05,a[3]+.02],y,y+.02,st);for(let x=a[0]+.08;x<a[2]-.12;x+=.085)B([x,a[3]-.0,x+.06,a[3]+.016],y+.02,y+.24,var_(LC(DK[r()*DK.length|0]),.12))}for(const x of[a[0]+.98,a[0]+1.99])B([x-.02,a[3],x+.02,a[3]+.035],.2,1.74,st);B([a[2]+.03,a[3]-.12,a[2]+.09,a[3]-.06],.3,2.0,LC('#9a9a90'),19)}
  // 左のおく: 上に灯りのついた棚 (冷たい食べ物)
  {const a=[x0+1.85,z0+.12,69.5,z0+.95];sol(a);B(a,0,.35,wh);B([a[0],a[1],a[2],a[1]+.1],.35,2.0,wh);B([a[0],a[1],a[2],a[3]-.25],1.92,2.02,wh);B([a[0]+.05,a[3]-.42,a[2]-.05,a[3]-.34],1.86,1.92,LC('#9a9a90'),19);for(let k=0;k<4;k++){const y=.36+k*.38,d2=.7-k*.09;B([a[0],a[1]+.1,a[2],a[1]+.1+d2],y,y+.025,st);for(let x=a[0]+.06;x<a[2]-.2;x+=.2+r()*.1)B([x,a[1]+.2,x+.16,a[1]+.06+d2],y+.025,y+.12+r()*.12,gd())}}
  // 右のかべぎわ: 入ってすぐに袋の品物の山と小さな冬のかざり、そのおくに棚
  {const a=[x1-.72,-146.1,x1-.14,-144.7];if(free(a)){sol(a);B(a,0,.45,LC('#6b625a'));for(let i=0;i<14;i++){const x=a[0]+.02+r()*.32,z=a[1]+.02+r()*1.1;B([x,z,x+.22,z+.24],.4+r()*.3,.7+r()*.35,gd())}B([a[0]+.2,a[1]+.55,a[0]+.42,a[1]+.77],1.05,1.12,LC('#7a4a2a'));for(let i=0;i<4;i++){const h=.17-.04*i;B([a[0]+.31-h,a[1]+.66-h,a[0]+.31+h,a[1]+.66+h],1.12+i*.1,1.23+i*.1,LC('#2f5a3a'))}}}
  gon([x1-.56,-153.2,x1-.14,-147.2],1.75,[-1]);B([x1-.13,-144.35,x1-.115,-143.95],1.25,1.8,LC('#e6e3d8'));
  // 西のかべぎわの棚と、レジ (想像)
  gon([x0+.14,-152.6,x0+.56,-149.6],1.75,[1]);{const a=[x0+.95,-147.0,x0+1.5,-144.4];if(free(a)){sol(a);B(a,0,.86,LC('#cfc6b6'));B([a[0]-.03,a[1]-.03,a[2]+.03,a[3]+.03],.86,.9,LC('#8c7a66'));B([a[0]+.12,-146.6,a[0]+.42,-146.2],.9,1.22,dk);B([a[0]+.1,-145.6,a[2]-.08,-145.1],.9,1.02,gd())}}
  // 天井: 左は黄色っぽい灯りが何本も平行、右は白い灯りがおくへ一列
  for(let i=0;i<7;i++){const z=-144.4-i*1.45;B([x0+.7,z-.05,69.3,z+.05],3.2,3.27,LC('#a8894a'),19)}for(let i=0;i<7;i++){const z=-143.9-i*1.55;B([71.35,z-.6,71.45,z+.6],3.2,3.27,LC('#9d9d97'),19)}
  return}
 else if(Ty=='muslob'){// 音楽棟の東の入口 (写真2枚と動画)。床は外の段と同じ高さ。奥と段は想像。貼り紙は白い紙の形だけ
  const T=.75,fl=LC('#474b4e'),st=LC('#8a8c89'),s2=LC('#80827f'),ln=LC('#7e807c'),wh=LC('#dcded8'),gy=LC('#8a8b86'),east=q[2]==-93.6,W_=(x,z)=>rotA(x,z,G.a);
  B(q,0,T,fl);for(let z=q[1]+.15;z<q[3];z+=.15)B([q[0],z-.007,q[2],z+.007],3.488,3.5,ln);
  if(!east){B([-103.05,q[1],-102.95,q[3]],3.28,3.5,wh);for(let i=0;i<5;i++)B([-103-(i+1)*.4,q[1],-103-i*.4,q[3]],0,T*(4.5-i)/5,fl)}
  else{B([-99.4,-230.35,-96.4,-230.25],3.28,3.5,wh);for(let i=0;i<5;i++)B([-99.4,-230.3-(i+1)*.4,-96.4,-230.3-i*.4],0,T*(4.5-i)/5,fl);
   // 外がわのガラスの面: 銀色のわく。北から はめころし2枚、両開きの戸、南にたて長の窓2枚
   const X=-93.6,H=2.37,V=(z,w=.07,d=.09)=>B([X-d,z-w/2,X+d,z+w/2],T,T+H,st),R=(a,b,y0,y1,d=.07,c2=st)=>B([X-d,a,X+d,b],T+y0,T+y1,c2),gl=(a,b,y0,y1)=>{const p=W_(X,a),k=W_(X,b);GLS.push([p[0],p[1],k[0],k[1],T+y0,T+y1])},pp=(a,b,y0,y1,e=.012)=>B([X-e,a,X+e,b],T+y0,T+y1,LC('#c9cdc6'));
   for(const z of[-228.37,-226.62,-221.75,-220.64])V(z);V(-224.82,.1);V(-222.98,.1);R(-228.4,-220.6,H,H+.13,.1);R(-228.4,-220.6,H+.13,H+.38,.03,s2);
   for(const[a,b]of[[-228.4,-224.8],[-223,-220.6]]){R(a,b,0,.07);sol([X-.1,a,X+.1,b])}gl(-228.4,-224.8,.07,H);gl(-223,-220.6,.07,H);R(-223,-220.6,1.13,1.4,.045);
   B([X-.1,-224.8,X+.16,-223],T,T+.015,LC('#6a4638'));
   // 戸 (だれかが近づくと内がわへ開く)。黄色い線2本と、たての長い取っ手、白い紙
   for(const s of[-1,1]){const P=[],D=(a,b,y0,y1,c2,e=.025)=>P.push([a,b,y0,y1,-e,e,c2]),yl=LC('#eab61f'),h=W_(X,-223.9+s*.86),n=rotA(0,-s,G.a),k=rotA(-1,0,G.a);D(0,.08,.02,2.3,st);D(.76,.855,.02,2.3,st);D(0,.855,.02,.16,st);D(0,.855,2.2,2.3,st);D(.08,.76,1.43,1.465,yl,.006);D(.08,.76,1.53,1.565,yl,.006);D(.26,.68,1.0,1.38,wh,.007);
    for(const e of[-1,1]){P.push([.715,.75,.62,1.55,e>0?.075:-.11,e>0?.11:-.075,LC('#a4a6a3')]);for(const y of[.8,1.36])P.push([.72,.8,y,y+.03,e>0?.02:-.09,e>0?.09:-.02,st])}SWL.push({x:h[0],z:h[1],y:T,n,k,w:.76,P,g:[.08,.76,.16,2.2],a:0});sol([X-.92,-223.9+s*.86-.05,X,-223.9+s*.86+.05])}
   pp(-225.75,-225.2,1.05,1.42);pp(-222.4,-222.0,1.45,1.95);
   // ガラスの内がわ: えんじ色の床、水色のふた付きと白い大きなごみ箱2つ、木のすのこ
   B([-95.4,-228.3,-93.75,-224.95],T,T+.02,LC('#7d1524'));for(const e of[0,1,2])B([-95.35,-228.2+e*0,-95.3,-225],T,T,wh);
   {const tl=LC('#63d2cf'),z=-225.4,x=-94.05;B([x-.17,z-.2,x+.17,z+.2],T+.02,T+.5,tl);B([x-.2,z-.23,x+.2,z+.23],T+.5,T+.6,LC('#8be3df'));B([x-.12,z-.13,x+.12,z+.13],T+.6,T+.66,tl);B([x-.03,z-.05,x+.03,z+.05],T+.66,T+.69,wh)}
   for(const z of[-226.15,-226.95]){const x=-94.1,w2=LC('#c4c6be');for(let i=0;i<4;i++){const e=.018*(3-i);B([x-.24+e,z-.3+e,x+.24-e,z+.3-e],T+.02+i*.175,T+.195+i*.175,w2)};B([x-.26,z-.32,x+.26,z+.32],T+.72,T+.76,gy);for(let i=0;i<6;i++){const g=i*.2618,g2=g+.2618,e=.25*Math.cos(g);B([x-e,z-.31,x+e,z+.31],T+.76+.26*Math.sin(g),T+.76+.26*Math.sin(g2),LC('#d5d7cf'))}B([x+.25,z-.1,x+.27,z+.1],T+.68,T+.74,LC('#6d706c'))}sol([-94.45,-227.35,-93.7,-225.1]);
   // 南の壁: 灰色の戸2つ、茶色のたな、緑の掲示板 (紙は白い形だけ)
   const zS=-220.7,S=(a,b,y0,y1,d,c2,m)=>B([a,zS-d,b,zS],T+y0,T+y1,c2,m);for(const[a,b]of[[-95.2,-94.25],[-97.8,-96.9]]){S(a-.07,b+.07,0,2.14,.05,LC('#6f6f6a'));S(a,b,.01,2.07,.065,gy);S(b-.12,b-.07,.98,1.03,.12,st);S(a+.12,a+.42,1.35,1.75,.07,wh);S(a+.5,a+.8,1.4,1.72,.07,LC('#c9d2cb'))}S(-97.55,-97.2,2.2,2.32,.2,wh);
   for(let k=0;k<4;k++)S(-98.85,-98.25,.55+k*.35,.58+k*.35,.24,LC('#7a4f33'));S(-98.87,-98.83,.4,1.75,.24,LC('#7a4f33'));S(-98.27,-98.23,.4,1.75,.24,LC('#7a4f33'));S(-98.85,-98.25,.4,1.75,.03,LC('#6b442b'));sol([-98.87,zS-.24,-98.23,zS]);
   S(-101.4,-99.05,1.25,2.5,.05,LC('#8a8d86'));S(-101.36,-99.09,1.29,2.46,.055,LC('#1f7a43'));for(const[a,y]of[[-99.5,1.45],[-99.9,1.5],[-100.5,1.9],[-101,1.42]])S(a-.13,a+.13,y,y+.37,.06,wh);
   B([-98.4,-221.62,-97.15,-221.5],3.4,3.5,LC('#e6e8e6'));B([-98.36,-221.59,-97.19,-221.53],3.385,3.4,LC('#fbfcff').map(v=>v*1.7));B([-98.4,-227.1,-97.15,-226.98],3.4,3.5,LC('#e6e8e6'));B([-98.36,-227.07,-97.19,-227.01],3.385,3.4,LC('#fbfcff').map(v=>v*1.7))}
 }
 else if(Ty=='kyoent'){// 学習協創開発研究センターの東の入口 (写真)。床は外の台と同じ高さ。ガラスの奥は暗くて見えないので想像。貼り紙は白い紙の形だけ
  const T=.45,X=-90.1,st=LC('#8b8580'),s2=LC('#77716c'),fl=LC('#d6d2c9'),wh=LC('#e2e3df'),W_=(x,z)=>rotA(x,z,G.a),yl=LC('#eab61f');
  B([-92.9,q[1],X,q[3]],0,T,fl,21);for(let i=0;i<35;i++)B([-96.4+i*.1,q[1],-96.3+i*.1,q[3]],0,T*(i+.5)/35,fl,21);
  B([-92.2,-41.9,-90.25,-38.1],T,T+.012,LC('#3a3d3f'));for(let z=-41.8;z<-38.1;z+=.3)B([-92.2,z,-90.25,z+.02],T+.012,T+.02,LC('#55595b'));
  const V=(z,w=.09,a=0,b=2.9)=>B([X-.07,z-w/2,X+.07,z+w/2],T+a,T+b,st),R=(a,b,y0,y1,d=.07)=>B([X-d,a,X+d,b],T+y0,T+y1,st),gl=(a,b,y0,y1)=>{const p=W_(X,a),k=W_(X,b);GLS.push([p[0],p[1],k[0],k[1],T+y0,T+y1])};
  for(const z of[-41.96,-40.95,-38.95,-38.04])V(z);V(-39.95,.07,2.35);R(-42,-38,2.86,2.92);R(-42,-38,2.25,2.37,.08);
  for(const[a,b]of[[-42,-40.95],[-38.95,-38]]){R(a,b,0,.1,.08);gl(a,b,.1,2.25);gl(a,b,2.37,2.86);sol([X-.1,a,X+.1,b])}gl(-40.95,-39.95,2.37,2.86);gl(-39.95,-38.95,2.37,2.86);
  B([X-.1,-40.95,X+.1,-38.95],T,T+.012,s2);
  // 両開きの戸 (近づくと内がわへ開く)。黄色い線2本、たての長い取っ手、白い紙
  for(const s of[-1,1]){const P=[],D=(a,b,y0,y1,c2,e=.025)=>P.push([a,b,y0,y1,-e,e,c2]),h=W_(X,-39.95+s*.95),n=rotA(0,-s,G.a),k=rotA(-1,0,G.a);D(0,.08,.02,2.24,st);D(.86,.945,.02,2.24,st);D(0,.945,.02,.13,st);D(0,.945,2.12,2.24,st);D(.08,.86,1.28,1.315,yl,.007);D(.08,.86,1.39,1.425,yl,.007);if(s>0)D(.12,.6,1.45,1.8,wh,.008);else D(.4,.66,1.45,1.8,wh,.008);
   for(const e of[-1,1]){P.push([.805,.84,.62,1.42,e>0?.075:-.11,e>0?.11:-.075,LC('#bdbab5')]);for(const y of[.78,1.24])P.push([.81,.88,y,y+.03,e>0?.02:-.09,e>0?.09:-.02,st])}SWL.push({x:h[0],z:h[1],y:T,n,k,w:.84,P,g:[.08,.86,.13,2.12],a:0});sol([X-.95,-39.95+s*.95-.05,X,-39.95+s*.95+.05])}
  // ガラスの内がわ: 両わきの白いたなと、葉の大きい鉢植え
  const leaf=(x,z,y,n)=>{B([x-.13,z-.13,x+.13,z+.13],y,y+.17,LC('#a8593a'));const g=[LC('#3f6a2f'),LC('#55803a'),LC('#7f9a3f')];for(let i=0;i<n;i++){const a=i*2.4,e=.08+.24*((i*5)%7)/7,h=y+.2+.5*((i*3)%8)/8,px=x+Math.cos(a)*e,pz=z+Math.sin(a)*e,w=.07+.05*(i%3);for(let j=-1;j<2;j++)B([px-w*(j?.55:1),pz+j*w*.7-w*.3,px+w*(j?.55:1),pz+j*w*.7+w*.3],h+j*.035,h+j*.035+.02,g[(i+j+3)%3]);B([Math.min(x,px),Math.min(z,pz),Math.min(x,px)+.015,Math.min(z,pz)+.015],y+.15,h,g[0])}};
  B([-91.3,-38.65,-90.25,-38.1],T,T+.97,wh);B([-91.3,-41.9,-90.25,-41.4],T,T+.97,wh);for(let k=1;k<5;k++)B([-91.25,-41.42,-90.3,-41.36],T+k*.19-.012,T+k*.19+.012,LC('#c7c2b2'));sol([-91.3,-38.65,-90.2,-38.1]);sol([-91.3,-41.9,-90.2,-41.36]);
  leaf(-90.65,-38.38,T+.97,15);leaf(-91.05,-38.35,T+.97,9);leaf(-90.6,-41.65,T+.97,11);
  B([X+.05,-42,-87.32,-38],3.32,3.338,LC('#dfe1e2'));for(let z=-41.9;z<-38;z+=.1)B([X+.05,z,-87.34,z+.012],3.312,3.32,LC('#8f9294'));
  // 天井の丸いあかり
  for(const z of[-41,-39])B([-91.4,z-.09,-91.22,z+.09],3.33,3.35,LC('#fff3dc').map(v=>v*1.6),19)
 }
 else if(Ty=='store'){for(let i=0;i<7;i++)wallAt(1.8,.6,12,s=>{shelf(s,1.8,2,.55,11);for(let k=0;k<3;k++)B(s(.1+k*.55,.5+k*.55,.1,.5),2,2.2+r()*.25,pick([LC('#c49a62'),C.white,C.grey]))})}
 else if(Ty=='johall'||Ty=='joread'){// 情報館の入口のホール (動画の形と色。貼り紙と画面の中身はなし。奥の本のある所のならびは想像)
  const wh=LC('#eceae4'),gr=LC('#a4a6a4'),br=LC('#80625b'),bk=LC('#232326'),wd=LC('#b39674'),wt=LC('#c4a27c'),
   R=(x,z,wx,wz,g,y0,y1,col,m=0)=>{const p=rotA(x,z,G.a);L.push(p[0],y0,p[1],g-G.a,wx,y1-y0,wz,m,col[0],col[1],col[2],0)},
   lamps=(x0,x1,z0,z1)=>{for(let x=x0;x<x1;x+=3)for(let z=z0;z<z1;z+=2.9)for(const s of[-1,1]){B([x-.5,z+s*.62-.07,x+.5,z+s*.62+.07],3.04,3.1,LC('#fff8e6'),19);B([x+s*.8-.07,z-.36,x+s*.8+.07,z+.36],3.04,3.1,LC('#fff8e6'),19)}};
  if(Ty=='johall'){
   // 黒っぽいマット、すのこ、うす茶のじゅうたん (手前のふちは丸い)
   B([148.5,91.35,152.1,94.3],0,.012,LC('#4c4e51'));for(let x=147.4;x<153;x+=.9)B([x,94.35,x+.012,96.5],0,.004,LC('#7d7872'));for(const z of[94.9,95.8])B([147.1,z,150.6,z+.012],0,.004,LC('#7d7872'));
   for(const[x0,z0,x1,z1]of[[147.1,92.3,147.75,95.6],[147.1,95.9,150.2,96.55]]){const h=x1-x0>z1-z0;for(let i=0;i<5;i++)B(h?[x0,z0+i*.135,x1,z0+i*.135+.1]:[x0+i*.135,z0,x0+i*.135+.1,z1],.02,.05,wt);for(let i=0;i<5;i++){const t=(i+.5)/5;B(h?[mix(x0,x1,t)-.03,z0,mix(x0,x1,t)+.03,z1]:[x0,mix(z0,z1,t)-.03,x1,mix(z0,z1,t)+.03],0,.02,wd)}}
   B([147.1,96.55,153.6,99.4],.002,.012,LC('#c0b295'));for(let i=0;i<30;i++){const z=94.9+i*1.65/30,t=(97.9-z-.03)/3.05,x=152.7-3.05*Math.sqrt(Math.max(0,1-t*t));B([x,z,153.6,z+1.65/30+.002],.002,.012,LC('#c0b295'))}for(let x=147.6;x<153.5;x+=.6)B([x,96.6,x+.012,99.3],.01,.014,LC('#ab9d81'));for(let z=97.1;z<99.3;z+=.6)B([147.1,z,153.6,z+.012],.01,.014,LC('#ab9d81'));B([153.0,93.4,153.56,94.9],.012,.022,LC('#4a4b4c'),11);
   // 半円の木のくつ箱 (4段)
   {const cx=152.2,cz=98.1,r=1.15;for(let i=0;i<9;i++){const g=Math.PI*(1.02+i*.12),x=cx+Math.cos(g)*r,z=cz+Math.sin(g)*r,y=-g+Math.PI/2;R(x,z,.46,.36,y,.0,1.18,LC('#6f5a46'));for(let k=0;k<4;k++){R(x+Math.cos(g)*.02,z+Math.sin(g)*.02,.465,.36,y,.04+k*.285,.08+k*.285,wt);for(const o of[-.12,.12])if((i*3+k*5+(o>0?2:0))%5<4)R(x+Math.cos(g)*.06-Math.sin(g)*o,z+Math.sin(g)*.06+Math.cos(g)*o,.17,.3,y,.08+k*.285,.17+k*.285,[wh,bk,LC('#4d5e7d'),LC('#7d4038'),LC('#4c6650'),LC('#8f8c86')][(i*2+k+(o>0?3:0))%6]);R(x+Math.sin(g)*.225,z-Math.cos(g)*.225,.03,.37,y,.0,1.18,wt)}R(x,z,.5,.46,y,1.18,1.23,wt)}for(const a of[[151.0,97.3,151.7,98.3],[151.5,96.85,153.2,97.6]])sol(a)}
   // 戸の東: 灰色と赤茶のかべのはし、黒いごみ箱、白い低い箱
   {const a=[153.0,91.35,153.55,93.3];sol(a);B(a,0,.12,bk);B(a,.12,1.05,br);B(a,1.05,3.1,gr);for(const y of[1.7,2.4])B([a[0]-.005,a[1],a[2],a[3]+.005],y,y+.015,LC('#7d807f'));B([152.55,91.5,152.9,91.85],0,.52,bk);{const e=[152.45,92.0,152.95,93.2];sol([152.45,91.5,152.95,93.2]);B(e,0,.62,wh);for(let i=1;i<3;i++)B([e[0]-.006,e[1]+i*.4,e[2],e[1]+i*.4+.015],.05,.6,gr)}}
   // 西のかべ: 白い四角い棚、背の高い木の棚。黒いくつふき
   {const a=[146.62,92.3,147.0,94.3];sol(a);B(a,0,1.25,wh);for(let i=0;i<5;i++)for(let k=0;k<3;k++)B([147,92.36+i*.39,147.006,92.68+i*.39],.08+k*.39,.4+k*.39,LC('#8f8f8a'));const e=[146.62,94.6,147.02,98.4];sol(e);B(e,0,2.05,wd);for(let i=0;i<4;i++)for(let k=0;k<5;k++)B([147.02,94.66+i*.94,147.027,95.5+i*.94],.08+k*.39,.4+k*.39,LC('#6b4e34'));B([147.3,91.55,148.0,91.95],0,.14,bk)}
   // 南のかべ: 上は灰色、下は赤茶。黒い画面、白板、緑の板 (無地の紙)、折りたたみの白いついたて
   B([146.6,99.33,153.5,99.4],1.05,3.1,gr);B([146.6,99.3,153.5,99.4],.1,1.05,br);B([146.6,99.28,153.5,99.4],0,.1,bk);
   for(const y of[1.75,2.45])B([146.6,99.315,153.5,99.33],y,y+.012,LC('#7d807f'));B([150.9,99.02,152.1,99.12],2.2,2.86,bk);B([150.96,99.01,152.04,99.02],2.25,2.81,LC('#1b1c1e'));B([149.7,99.26,150.6,99.31],1.4,2.3,wh,14);B([148.0,99.26,149.3,99.31],1.4,2.2,LC('#2f7a52'));B([148.1,99.25,148.65,99.262],1.55,2.1,LC('#d8605c'));B([148.8,99.25,149.05,99.262],1.75,2.1,wh);B([148.72,99.27,149.0,99.31],2.32,2.55,wh);{const a=[151.35,98.55,151.95,98.95];sol(a);B([151.38,98.72,151.92,98.76],.55,1.55,wh);B([151.44,98.71,151.86,98.72],.75,1.45,LC('#dd6a78'));for(const x of[151.38,151.88])B([x,98.55,x+.04,98.95],0,.55,LC('#c9cbca'))}
   {const a=[147.55,98.3,147.95,99.1];sol(a);for(const z of[98.45,98.9])B([147.7,z-.17,147.75,z+.17],.35,1.6,wh),B([147.6,z-.02,147.85,z+.02],0,.35,LC('#c9cbca'))}
   // つり下げの青い画面 (中身なし)、天井の明かり、黒いみぞ
   lamps(148.9,153.4,93.6,98.4);B([152.3,91.4,152.55,99.3],3.07,3.1,LC('#5d554d'))}
  else{const Z=[];B([154.1,98.9,155.0,98.96],2.15,2.7,LC('#3a50c8'));B([154.07,98.93,155.03,99.0],2.12,2.73,bk);B([154.5,98.94,154.54,98.98],2.73,3.1,gr);
// 窓ぎわの白い机といす、角の丸いかたまり (灰色の戸つき)、本だなと机 (ならびは想像)
   for(let x=154.4;x<165;x+=2.7){const a=[x,91.9,x+1.9,94];if(free(a)){dining(a,wh,LC('#6f8fa6'));sol(a)}}
   {const a=[156.6,95.4,159.4,98.0];sol(a);for(const e of[[a[0]+.3,a[1],a[2]-.3,a[3]],[a[0],a[1]+.3,a[2],a[3]-.3],[a[0]+.1,a[1]+.1,a[2]-.1,a[3]-.1]]){B(e,0,1.05,br);B(e,1.05,3.1,gr)}B([a[0]-.02,96.1,a[0]+.02,97.3],.02,2.15,LC('#b9bcbb'),11);B([a[0]-.025,96.69,a[0],96.71],.02,2.15,bk)}
   for(let z=95.3;z<102;z+=2.35){const a=[161.6,z,165.6,z+.5];sol(a);B(a,0,1.55,wd);for(const zz of[z-.004,z+.5])B([161.66,zz,165.54,zz+.004],.1,1.5,wh,6);B([a[0]-.02,z-.03,a[2]+.02,z+.53],1.55,1.6,wt)}
   for(const x of[154.6,157.6]){const a=[x,99.7,x+2,101.8];dining(a,wt,LC('#7c8c70'));sol(a)}
   lamps(154.8,165.4,92.6,102.4)}}
 else if(Ty.startsWith('agr')&&G.b.k=='agr'){// 応用生物科学部A棟の西の玄関とホール (動画と写真の形と色。名前、貼り紙、案内板の字はなし。色の面だけ)
  const wh=LC('#eceae4'),mb=LC('#dedcd5'),wd=LC('#7b5938'),wd2=LC('#604428'),wl2=LC('#8a6644'),bk=LC('#232326'),sd=LC('#8d9294'),sv=LC('#c3c8ca'),jt=LC('#8f8570'),dk=LC('#4a453d'),rd=LC('#ab8571'),X=q[0],Z=q[1],E=q[2],S=q[3],TP=2.81,
   // 白い石もようのかべの上の、木の縦の格子の帯。面 (軸, 位置, 向き, u0, u1)
   P=(ax,c,s,u0,u1,d0,d1,y0,y1,col,m=0)=>{const a=c+s*d0,e=c+s*d1,l=Math.min(a,e),h=Math.max(a,e);B(ax?[l,u0,h,u1]:[u0,l,u1,h],y0,y1,col,m)},
   band=(ax,c,s,u0,u1,y=2.3)=>{P(ax,c,s,u0,u1,.0,.03,y,TP,wd2);for(let u=u0+.02;u<u1-.03;u+=.09)P(ax,c,s,u,u+.05,.03,.06,y,TP,wd);P(ax,c,s,u0,u1,0,.012,0,.08,dk)},
   marble=(ax,c,s,u0,u1,y=2.3)=>{P(ax,c,s,u0,u1,0,.008,.08,y,mb,11);let k=0;for(let u=u0+.15;u<u1-.1;u+=.23+.17*((k*7)%5)/4,k++)P(ax,c,s,u,u+.03+.02*(k%3),.008,.01,.1+.5*((k*3)%4)/3,y-.1-.8*((k*5)%4)/3,LC(['#aaa9a4','#f2f1ed','#bdbcb6'][k%3]),11)},
   slats=(ax,c,u0,u1,y0,y1,st=.105,w=.045)=>{for(let u=u0;u<u1-.02;u+=st)B(ax?[c-.035,u,c+.035,u+w]:[u,c-.035,u+w,c+.035],y0,y1,((u*31|0)%3)?wd:wl2)},
   bar=(a,y0,y1,c=wd)=>B(a,y0,y1,c),
   tiles=(x0,z0,x1,z1)=>{for(let x=Math.ceil((x0-84.7)/.6)*.6+84.7;x<x1;x+=.6)B([x-.006,z0,x+.006,z1],0,.0047,jt);for(let z=Math.ceil((z0-131.2)/.6)*.6+131.2;z<z1;z+=.6)B([x0,z-.006,x1,z+.006],0,.0047,jt)},
   lamp=(x,z)=>{for(const[a,c]of[[.1,.045],[.045,.1],[.075,.075]])B([x-a,z-c,x+a,z+c],TP-.012,TP,LC('#fffdf4'),19)},
   hatch=(x,z,r=.28)=>{for(const e of[[x-r,z-r,x+r,z-r+.02],[x-r,z+r-.02,x+r,z+r],[x-r,z-r,x-r+.02,z+r],[x+r-.02,z-r,x+r,z+r]])B(e,TP-.01,TP,LC('#bdbbb4'))},
   // 天井のかざり: 木の角材3本ずつを井げたに
   ig=(x,z,a=1.2,b=1.0)=>{for(const o of[-.55,.55])for(let k=-1;k<2;k++)B([x-a,z+o+k*.13-.035,x+a,z+o+k*.13+.035],TP-.16,TP-.08,k?wd:wl2);for(let k=-1;k<2;k++)B([x-.3+k*.13-.035,z-b,x-.3+k*.13+.035,z+b],TP-.08,TP,k?wd2:wd)},
   // 高い椅子: 丸い座面と黒いはりがねの足
   stool=(x,z,c)=>{sol([x-.17,z-.17,x+.17,z+.17]);const C=LC(c);B([x-.19,z-.12,x+.19,z+.12],.7,.74,C);B([x-.12,z-.19,x+.12,z+.19],.7,.74,C);B([x-.16,z-.16,x+.16,z+.16],.7,.742,C);for(const u of[-.2,.18])for(const v of[-.2,.18])B([x+u,z+v,x+u+.02,z+v+.02],0,.7,bk);for(const v of[-.2,.18])B([x-.2,z+v,x+.2,z+v+.02],0,.02,bk);for(const u of[-.2,.18])B([x+u,z-.2,x+u+.02,z+.2],.22,.24,bk)},
   table=(x,z)=>{sol([x-.33,z-.33,x+.33,z+.33]);B([x-.35,z-.35,x+.35,z+.35],1.0,1.03,LC('#dcc79f'));B([x-.035,z-.035,x+.035,z+.035],.02,1.0,bk);B([x-.26,z-.26,x+.26,z+.26],0,.022,bk)},
   low=(x,z,c)=>{sol([x-.2,z-.2,x+.2,z+.2]);B([x-.13,z-.13,x+.13,z+.13],0,.3,LC('#4d4f53'));B([x-.19,z-.12,x+.19,z+.12],.12,.36,LC('#4d4f53'));B([x-.12,z-.19,x+.12,z+.19],.12,.36,LC('#4d4f53'));B([x-.22,z-.13,x+.22,z+.13],.36,.43,LC(c));B([x-.13,z-.22,x+.13,z+.22],.36,.43,LC(c));B([x-.18,z-.18,x+.18,z+.18],.36,.432,LC(c))},
   // ろうかの天井の管と配線の棚 (向き ax: 0=東西, 1=南北)
   pipe=(ax,c,y,r,u0,u1,col,dc)=>{const A=(w,y0,y1,k)=>B(ax?[c-w,u0,c+w,u1]:[u0,c-w,u1,c+w],y0,y1,k),M=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),K=LC(col),D=LC(dc);A(r,y-r*.38,y+r*.38,M(D,K,.4));A(r*.8,y-r*.7,y+r*.7,K);A(r*.45,y-r*.95,y+r*.95,M(D,K,.6))},
   rack=(ax,c,w,y,u0,u1)=>{const k=LC('#a2a39f');for(const v of[c-w/2,c+w/2-.04])B(ax?[v,u0,v+.04,u1]:[u0,v,u1,v+.04],y,y+.1,k);for(let u=u0;u<u1;u+=.6)B(ax?[c-w/2,u,c+w/2,u+.045]:[u,c-w/2,u+.045,c+w/2],y,y+.03,k)};
  if(Ty=='agrhall'){
   // ベージュの大きいタイル、赤茶の井げたの帯、黒いつぎ目
   tiles(X,Z,E,S);const T=(i,j,n,m)=>B([84.7+i*.6+.012,131.2+j*.6+.012,Math.min(E-.02,84.7+(i+n)*.6-.012),Math.min(S-.02,131.2+(j+m)*.6-.012)],0,.0043,rd),ts=(i,j)=>{T(i,j+1,6,1);T(i,j+4,6,1);T(i+1,j,1,6);T(i+4,j,1,6)};
   ts(8,13);ts(1,11);ts(7,1);ts(0,3);for(const z of[132.42,140.02])B([X,z-.012,E,z+.012],0,.0062,dk);B([87.12,Z,87.144,S],0,.0062,dk);
   for(const[x,z]of[[86.5,133.4],[90.7,133.0],[86.4,137.2],[87.2,141.2],[91.4,141.1]])ig(x,z);for(const[x,z]of[[85.4,135.3],[88.4,134.0],[88.3,136.9],[85.2,139.3],[88.8,140.6],[92.4,134.2],[90.0,142.2],[89.0,131.9],[91.1,137.2]])lamp(x,z);for(const[x,z]of[[88.4,132.6],[88.7,142.2],[92.3,142.3]])hatch(x,z);
   // 北のかべ: 石もよう、木の札 (字なし)、赤と緑の丸い低い椅子
   marble(0,Z+.085,1,85.1,89.75);band(0,Z+.085,1,85.1,89.75);band(0,Z+.085,1,91.8,93.05);P(0,Z+.085,1,88.4,89.25,.01,.04,1.35,1.85,LC('#c9a878'));for(let k=0;k<4;k++)P(0,Z+.085,1,88.42,89.23,.04,.042,1.41+k*.11,1.42+k*.11,LC('#b08a5a'));['#c0522d','#5f7a4a','#c0522d','#5f7a4a','#c0522d'].forEach((c,i)=>low(85.55+i*.72,131.58,c));
   // 柱 (上は木の格子)
   for(const a of[[84.42,131.25,85.05,132.0],[84.42,142.35,84.98,142.92]]){sol(a);B(a,0,2.3,mb,11);B([a[0]-.02,a[1]-.02,a[2]+.02,a[3]],2.3,TP,wd2);for(let u=a[1];u<a[3]-.03;u+=.09)for(const x of[a[0]-.045,a[2]+.02])B([x,u,x+.025,u+.05],2.3,TP,wd);for(let u=a[0];u<a[2]-.03;u+=.09)B([u,a[1]<140?a[3]:a[1]-.045,u+.05,(a[1]<140?a[3]:a[1]-.045)+.025],2.3,TP,wd);B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]],0,.08,dk)}
   // 南のかべ: 白い戸と黒いガラスの戸の間の石もよう、上の帯。階段の口の上の暗い金物
   marble(0,S-.085,-1,89.25,89.55);marble(0,S-.085,-1,91.05,91.33);band(0,S-.085,-1,89.2,93.05);B([84.95,S-.06,89.2,S+.05],2.5,TP,wh);B([84.95,S-.07,89.2,S-.02],2.46,2.52,dk);
   // 木の格子でかこった小部屋。西と南に口。中に緑のソファと机、白いかべに絵のわく (絵は色の面だけ)
   {const x0=89.0,x1=E-.05,z0=135,z1=139.3;
    slats(0,z0,x0,x1,0,TP);slats(0,z1,x0,91.65,0,TP);slats(1,x0,137.0,z1,0,TP);slats(1,x0,135.6,137.0,2.12,TP);slats(1,x0,z0,135.6,0,TP);slats(0,z1,91.65,x1,2.12,TP);
    for(const y of[.02,2.05,TP-.07]){bar([x0-.05,z0-.02,x1,z0+.02],y,y+.06);bar([x0-.05,z1-.02,y==.02?91.65:x1,z1+.02],y,y+.06);bar([x0-.02,y==.02?137:z0,x0+.02,z1],y,y+.06)}for(const p of[[x0,z0],[x0,z1],[x0,135.6],[x0,137],[91.65,z1]])B([p[0]-.055,p[1]-.055,p[0]+.055,p[1]+.055],0,TP,wd);
    sol([x0-.05,z0-.05,x1,z0+.05]);sol([x0-.05,z1-.05,91.65,z1+.05]);sol([x0-.05,137,x0+.05,z1]);sol([x0-.05,z0,x0+.05,135.6]);
    const g=LC('#6b8f2e'),g2=LC('#5a7c26');sol([92.4,135.7,x1,138.2]);B([92.42,135.72,x1,138.18],.12,.42,g);B([92.82,135.72,x1,138.18],.42,.88,g2);for(let z=136.5;z<138;z+=.8)B([92.42,z,92.82,z+.012],.42,.424,g2);
    sol([91.2,136.4,91.9,137.4]);B([91.2,136.4,91.9,137.4],.68,.71,LC('#dcc79f'));B([91.5,136.85,91.6,136.95],0,.68,bk);B([91.3,136.6,91.8,137.2],0,.02,bk);sol([90.2,135.1,91.0,135.62]);B([90.2,135.12,91.0,135.62],.12,.42,g);B([90.2,135.08,91.0,135.26],.42,.85,g2);
    for(const[z,w,c]of[[135.85,.7,'#e8e2d0'],[136.8,.75,'#d8d5cb'],[137.8,.55,'#cfd3cd']]){P(1,x1-.035,-1,z,z+w,0,.03,1.45,1.95,LC('#5a4632'));P(1,x1-.035,-1,z+.05,z+w-.05,.03,.034,1.5,1.9,LC(c))}
    // 西の面の案内板: 黒い頭、左が緑、右が白い地図 (色の面だけ)、白い紙4まい、下は灰色
    const c=x0-.05,u0=137.28,u1=139.12;P(1,c,-1,u0,u1,0,.03,.42,2.3,LC('#6d7174'));P(1,c,-1,u0,u1,.03,.036,2.05,2.3,LC('#1c1d1f'));P(1,c,-1,u0,u0+.92,.03,.036,1.38,2.05,LC('#23a34a'));P(1,c,-1,u0+.92,u1,.03,.036,1.38,2.05,LC('#f1f2ee'));for(const[a,b,y,h,k]of[[1.08,1.22,1.8,.08,'#e2574a'],[1.3,1.5,1.72,.07,'#7cc36a'],[1.14,1.34,1.58,.07,'#8fc7e8'],[1.45,1.66,1.52,.1,'#f0d060'],[1.12,1.24,1.46,.06,'#7cc36a']])P(1,c,-1,u0+a,u0+b,.036,.039,y,y+h,LC(k));for(let k=0;k<5;k++)P(1,c,-1,u0+.1,u0+.6-.08*(k%3),.036,.039,1.46+k*.115,1.485+k*.115,LC('#d6efdb'));for(let k=0;k<4;k++)P(1,c,-1,u0+.06+k*.45,u0+.42+k*.45,.03,.04,.92,1.33,LC('#eef0ef'));
    // 入口の上の丸い時計
    for(const[a,h]of[[.17,.07],[.155,.11],[.11,.155],[.07,.17]])P(1,c,-1,136.3-a,136.3+a,.0,.03,2.45-h,2.45+h,LC('#d9d6c8'));P(1,c,-1,136.29,136.31,.03,.034,2.45,2.56,bk);P(1,c,-1,136.3,136.38,.03,.034,2.44,2.46,bk)}
   // 東のかべ: ろうかの口の横の、黒い帯と灰色の板 (字なし)、足もとの植木ばち
   P(1,E-.085,-1,139.4,139.72,0,.03,0,2.3,LC('#232427'));P(1,E-.085,-1,139.5,139.62,.03,.034,1.72,2.1,LC('#58b947'));P(1,E-.085,-1,139.72,140.08,0,.03,0,2.3,LC('#777b7f'));P(1,E-.085,-1,139.8,140.0,.03,.036,1.6,1.9,LC('#eceeec'));band(1,E-.085,-1,139.4,143);for(let k=0;k<4;k++){const z=139.44+k*.16;B([92.8,z,92.93,z+.13],0,.12,LC('#5a6b3a'));B([92.79,z-.01,92.94,z+.14],.12,.22+.03*(k%2),LC(k%2?'#3f6a2c':'#2f5524'))}
   // ろうかの前の金物のふた
   for(const e of[[91.5,140.75,92.75,140.78],[91.5,141.85,92.75,141.88],[91.5,140.75,91.53,141.88],[92.72,140.75,92.75,141.88],[92.11,140.75,92.14,141.88]])B(e,0,.005,LC('#9a9b98'),11);
   // 高い四角い机と、赤・黄・緑の椅子
   for(const[z,a,b,c,d]of[[134.55,'#d9b32c','#6f8a72','#c0342c','#d9b32c'],[136.9,'#6f8a72','#d9b32c','#c0342c','#6f8a72'],[139.25,'#d9b32c','#c0342c','#6f8a72','#c0342c']]){table(86.55,z);stool(87.12,z-.02,a);stool(85.98,z+.02,c);stool(86.62,z+.6,b)}
   // 灰色の巻き上げの幕 (黒いわく)
   for(const[u,v]of[[133.5,135.3],[137.0,138.8]]){sol([84.62,u,84.78,v]);B([84.69,u,84.71,v],.35,1.95,LC('#6e7072'));for(const z of[u,v-.03])B([84.68,z,84.72,z+.03],0,2.0,bk);B([84.66,u,84.74,v],1.93,2.0,bk);for(const z of[u,v-.05])B([84.5,z,84.9,z+.05],0,.03,bk)}}
  else if(Ty=='agrmat'){
   // 南北に長い茶のしまのマット、両わきにベージュのタイル
   tiles(X,Z,E,S);B([81.25,133.2,84.2,148.95],.005,.012,LC('#5b4638'));for(let k=0;k<40;k++){const x=81.28+k*.0725;B([x,133.22,x+.018+.014*((k*5)%3),148.93],.012,.015,LC(['#84705c','#6e5a4c','#8e7a63','#3f3029'][(k*7)%4]))}for(const z of[138.6,144.6])B([81.25,z,84.2,z+.03],.015,.018,dk);B([82.72,144.6,82.75,148.95],.015,.018,dk);
   for(const z of[134.6,138.4,142.2,146])lamp(82.7,z);hatch(82.9,147.4);
   // 東のかべ: 石もようと緑のけいじ板 (貼り紙なし)、上の帯
   marble(1,E-.085,-1,144.5,149.15,2.2);band(1,E-.085,-1,143.05,149.15,2.2);P(1,E-.085,-1,144.9,148.6,.01,.045,.62,2.16,wd);P(1,E-.085,-1,144.96,148.54,.045,.05,.68,2.1,LC('#97a16d'));for(const[a,w,y,h,c]of[[145.0,.36,1.74,.33,'#e9ebe6'],[145.42,.3,1.74,.33,'#e4e8e2'],[145.78,.36,1.72,.35,'#f0f0ea'],[146.2,.3,1.72,.35,'#eceee8'],[146.55,.3,1.7,.37,'#e3e6e8'],[146.0,.36,1.3,.36,'#e6c77a'],[146.42,.3,1.3,.36,'#3f4f78'],[146.78,.36,1.3,.36,'#e2dfd2'],[145.05,.3,.72,.36,'#eceee8'],[145.42,.3,.72,.4,'#dfe6d8'],[147.3,.3,1.6,.4,'#e8ead9']])P(1,E-.085,-1,a,a+w,.05,.054,y,y+h,LC(c));
   // ろうかの口の右の柱
   {const a=[X+.02,148.75,82.0,149.18];sol(a);B(a,0,2.2,mb,11);B(a,2.2,TP,wd2);for(let u=a[0];u<a[2]-.03;u+=.09)B([u,a[1]-.03,u+.05,a[1]],2.2,TP,wd);for(let u=a[1];u<a[3]-.03;u+=.09)B([a[2],u,a[2]+.03,u+.05],2.2,TP,wd);B([a[0],a[1]-.012,a[2]+.012,a[3]],0,.08,dk)}
   // 北のはし: 白いかべと、植木ばち
   for(const z of[132.6]){sol([81.0,z-.22,81.44,z+.22]);B([81.02,z-.2,81.42,z+.2],0,.42,wh);for(let k=0;k<5;k++)B([81.06+.05*(k%3),z-.2+.06*k,81.3+.05*(k%2),z+.06+.03*k],.42+.09*k,.62+.12*k,LC(k%2?'#4f7a3a':'#3b6230'))}}
  else if(Ty=='agrst'){if(!f){
   // 階段の前の床と、階段の右の木の格子のかべと格子の戸 (しまっている)
   tiles(X+.05,Z,E-.05,144.25);tiles(X+.05,144.25,87.44,144.65);B([87.12,Z,87.144,144.2],0,.0062,dk);const z=144.34;sol([X+.05,z-.05,87.46,z+.05]);slats(0,z,X+.06,87.44,0,TP-.06,.062,.034);for(const y of[0,1.12,TP-.08])B([X+.05,z-.02,87.46,z+.045],y,y+.05,wd);B([X+.05,z-.04,87.46,z+.045],TP-.09,TP-.02,wd);B([X+.02,z-.016,87.44,z+.05],0,TP-.02,LC('#4a2c18'));for(const x of[85.96,87.41])B([x,z-.045,x+.05,z+.045],0,TP-.02,wd);B([X+.12,z-.05,85.98,z+.03],2.02,2.07,wl2);B([X+.14,z-.052,X+.28,z+.02],0,2.02,wl2);B([87.4,z+.06,87.5,z+.1],0,.9,LC('#4d5154'));
   B([X+.05,Z+.05,X+.065,z],0,.09,dk);B([E-.065,Z+.05,E-.05,z],0,.09,dk);B([X+.05,Z+.1,X+.09,Z+.32],2.12,2.3,LC('#1f8a4c'));B([85.2,144.72,86.2,144.82],TP+.0,TP+.05,LC('#fffdf4'),19)}}
  else if(Ty=='agrblob'){if(!f){const c=LC('#3d3b38'),c2=LC('#55524d');for(const[u,v]of[[188.12,190.32],[192.52,193.1],[196.72,197.3],[199.42,201.8]])P(1,E-.085,-1,u,v,0,.12,0,2.2,c);P(1,E-.085,-1,Z+.1,S-.1,0,.12,2.06,TP,c);for(const[z,g]of[[Z+.085,1],[S-.085,-1]])P(0,z,g,q[0]+.1,E-.1,0,.02,2.6,TP,c2);for(const z of[188.4,191.0,193.6])B([83.0,z-.05,84.6,z+.05],TP-.03,TP,LC('#fff6e0'),19)}}
  else if(Ty=='agrcor'){
   // 東へのびるA棟のろうか: 灰色のつやのある床、天井は管と配線の棚
   for(let x=94.5;x<E;x+=2.4)B([x,Z+.1,x+.05,S-.1],2.74,2.8,sd);pipe(0,140.85,2.62,.13,X,E,'#c9cdcd','#74797a');pipe(0,141.25,2.66,.06,X,E,'#d9d9d2','#8c8d86');pipe(0,142.55,2.64,.075,X,E,'#a9adad','#686c6d');rack(0,141.85,.6,2.56,X,E);for(let x=95.5;x<E-1.4;x+=4.8)B([x,141.35,x+1.3,141.47],2.5,2.56,LC('#fff8e6'),19);
   for(const z of[Z+.055,S-.067])B([X,z,E,z+.012],0,.09,dk);B([X-.02,Z+.05,X+.05,S-.05],2.45,TP,LC('#d8d6cf'))}
  else if(Ty=='agrcc'){
   // 南のC棟へのびるろうか
   for(let z=150.5;z<S;z+=2.4)B([X+.1,z,E-.1,z+.05],2.74,2.8,sd);pipe(1,83.9,2.62,.13,Z,S,'#c9cdcd','#74797a');pipe(1,83.5,2.66,.06,Z,S,'#d9d9d2','#8c8d86');pipe(1,82.0,2.64,.08,Z,S,'#a9adad','#686c6d');pipe(1,81.6,2.66,.05,Z,S,'#d9d9d2','#8c8d86');rack(1,82.8,.62,2.56,Z,S);for(let z=151;z<S-1.4;z+=4.8)B([83.2,z,83.32,z+1.3],2.5,2.56,LC('#fff8e6'),19);B([X+.05,Z-.03,E-.05,Z+.06],2.45,TP,LC('#d8d6cf'));
   {const a=[E-.55,152.1,E-.08,153.1];sol(a);B(a,.68,.71,LC('#cbb896'));for(const x of[a[0],a[2]-.03])for(const z of[a[1],a[3]-.03])B([x,z,x+.03,z+.03],0,.68,sd);B([a[0]+.1,a[1]+.2,a[2]-.08,a[1]+.55],.71,.9,LC('#c9c2ae'))}
   for(const z of[152.1,153.7]){const a=[X+.06,z,X+.4,z+1.3];sol(a);for(const y of[.1,.34])B(a,y,y+.03,bk);for(const w of[a[1],a[3]-.03])for(const x of[a[0],a[2]-.03])B([x,w,x+.03,w+.03],0,.42,bk);for(let k=0;k<4;k++)B([a[0]+.06,z+.1+k*.3,a[2]-.04,z+.28+k*.3],.13,.21,LC('#33353a'))}}
 }
 else if(Ty.startsWith('eng')&&G.b.k=='engs'){// 工学部の南西の低い棟 (動画の形と色。貼り紙と札の字はなし。講義室の中と、ホールの奥の角の先は想像)
  const wh=LC('#eceae4'),br=LC('#5a403d'),bk=LC('#26262a'),sv=LC('#c3c8ca'),sd=LC('#8d9294'),be=LC('#cfc3a4'),pk=LC('#6b4a40'),X=q[0],E=q[2],
   R=(x,z,wx,wz,g,y0,y1,col,m=0)=>{const p=rotA(x,z,G.a);L.push(p[0],y0+.8,p[1],g-G.a,wx,y1-y0,wz,m,col[0],col[1],col[2],0)},
   duct=(x,y,r,z0,z1,col,dk)=>{const M=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),hi=M(col,[1,1,1],.45),T=[[.98,.2,dk],[.9,.44,M(dk,col,.5)],[.77,.64,col],[.6,.8,hi],[.4,.92,col],[.18,.985,M(dk,col,.55)]];for(const[u,v,c]of T)B([x-r*u,z0,x+r*u,z1],y-r*v,y+r*v,c)},
   ties=(x,y,r,z0,z1,st)=>{for(let z=z0;z<z1;z+=st)for(const[u,v]of[[.99,.3],[.8,.65],[.45,.93]])B([x-r*u-.006,z,x+r*u+.006,z+.035],y-r*v-.006,y+r*v,sd)},
   ladder=(x0,x1,y,z0,z1)=>{const c=LC('#8b8d8a'),k2=LC('#1d1e20');for(const yy of[y,y+.36]){for(const x of[x0,x1-.04])B([x,z0,x+.04,z1],yy,yy+.1,c);for(let z=z0;z<z1;z+=.42)B([x0,z,x1,z+.045],yy,yy+.03,c);for(let k=0;k<4;k++)B([x0+.1+k*.15,z0,x0+.19+k*.15,z1],yy+.035,yy+.1,k%2?k2:bk)}for(let z=z0+.8;z<z1;z+=1.9)for(const x of[x0-.03,x1])B([x,z,x+.03,z+.03],y,y+1.2,c)},
   bench=(z0,z1)=>{sol([X,z0,X+.45,z1]);B([X+.05,z0,X+.45,z1],.36,.45,pk);for(const z of[z0+.15,(z0+z1)/2,z1-.19])for(const x of[X+.08,X+.38])B([x,z,x+.03,z+.03],0,.36,sd)},
   ext=(x,z)=>{B([x-.08,z-.08,x+.08,z+.08],.02,.48,LC('#c22a24'));B([x-.03,z-.03,x+.03,z+.03],.48,.6,bk)},
   skirt=(x,z0,z1)=>B([x,z0,x+.012,z1],0,.1,br);
  if(Ty=='engcor'){
   // 左右のかべの下のこげ茶のふち
   for(const[u,v]of[[91.7,94.4],[96.2,105.5],[107.3,109.1]])skirt(X+.06,u,v);for(const[u,v]of[[91.7,105.5],[107.3,109.1]])skirt(E-.072,u,v);
   // 天井の下: 銀の太い管2本、うす茶の管、配線の棚、たてむきの灯り
   duct(91.12,3.0,.165,91.8,109.1,sv,sd);ties(91.12,3.0,.165,92.4,109,1.3);duct(90.78,3.06,.1,91.8,109.1,LC('#c9ccca'),LC('#8f9392'));duct(91.62,3.02,.055,91.8,109.1,LC('#a89c7e'),LC('#7b715f'));duct(91.8,3.0,.06,91.8,109.1,LC('#9b9f9f'),LC('#5e6263'));duct(92.05,3.1,.045,91.8,109.1,LC('#7f8485'),LC('#4e5253'));ladder(89.5,90.3,2.84,91.8,109.1);for(let z=93;z<109;z+=2.4)B([90.62,z,92.25,z+.05],2.8,2.83,LC('#74797a'),11);for(let z=94.5;z<108;z+=4.6)B([90.42,z,90.52,z+1.3],2.8,2.86,LC('#fff8e6'),19);
   B([E-.08,93.3,E-.05,94.0],1.15,1.75,LC('#a7a15c'));// 無地の色だけ
   // 赤茶の小さい机
   {const a=[X+.05,92.5,X+.5,93.25];sol(a);B(a,.68,.72,LC('#7a3426'));for(const x of[a[0],a[2]-.04])for(const z of[a[1],a[3]-.04])B([x,z,x+.04,z+.04],0,.68,LC('#6d2e22'));B([a[0]+.05,a[1]+.05,a[2]-.05,a[3]-.05],.28,.31,LC('#6d2e22'))}
   // ごみ箱: ふたが三角の2つ、前があいた1つ。木と黒の棚
   for(const z of[96.55,97.2]){const a=[X+.05,z,X+.52,z+.6];sol(a);B(a,0,.7,be);for(let k=0;k<5;k++)B([a[0],z+k*.055,a[2],z+.6-k*.055],.7+k*.05,.75+k*.05,be);B([a[2],z+.17,a[2]+.006,z+.43],.72,.86,bk)}
   {const a=[X+.05,97.95,X+.5,98.65];sol(a);B(a,0,.8,be);B([a[2],98.05,a[2]+.006,98.55],.45,.72,bk);const e=[X+.05,98.85,X+.42,99.6];sol(e);for(const y of[.1,.42,.74])B(e,y,y+.03,LC('#9a7448'));for(const z of[e[1],e[3]-.03])B([e[0],z,e[2],z+.03],0,.95,bk)}
   bench(100.4,102.2);bench(103.1,104.9);ext(X+.2,102.65);B([X+.06,102.45,X+.2,102.75],2.0,2.25,be);
   for(let k=0;k<8;k++)B([X+.06+.03*Math.sin(k*.4),105.05-k*.05,X+.1+.03*Math.sin(k*.4),105.1-k*.05],k*.36,.38+k*.36,LC('#a9a69d'));
   // 白い防火戸のわく
   B([X,109.0,E,109.25],2.42,3.7,wh);for(const x of[X+.05,E-.25])B([x,109.0,x+.2,109.25],0,2.42,wh);B([X+.25,108.98,E-.25,109.02],2.38,2.43,sd,11);for(const x of[X+.24,E-.27])B([x,108.98,x+.03,109.02],0,2.42,sd,11);sol([X,109.0,X+.25,109.25]);sol([E-.25,109.0,E,109.25])}
  else if(Ty=='engcor2'){const gl=LC('#8f9493');
   for(const z of[109.32,109.9])B([X+.1,z,E-.1,z+.03],0,.006,LC('#3b3630'));B([X+.06,109.3,X+.11,110.75],0,2.4,wh);B([E-.11,109.3,E-.06,110.75],0,2.4,wh);// あけた防火戸
   // まどの間の白い柱
   for(const[u,v]of[[113.95,114.55],[118.85,119.45],[123.75,124.35],[126.85,127.45]]){const a=[E-.42,u,E,v];sol(a);B(a,0,3.7,wh);B([a[0]-.01,u-.01,E,v+.01],0,.09,br)}
   // 天井: はり、銀の管、配線の棚、細い管
   for(let z=114.2;z<131;z+=4.9)B([X,z-.15,E,z+.2],3.3,3.7,LC('#bab8b0'));duct(91.12,3.0,.175,109.4,126.4,sv,sd);ties(91.12,3.0,.175,110,126.4,1.3);duct(91.18,2.92,.235,126.4,128.5,LC('#cfd3d4'),sd);ties(91.18,2.92,.235,126.5,128.5,.16);for(let i=0;i<9;i++)R(91.18+i*.13,128.55+i*.02,.12,.46,G.a,2.68+i*.05,3.16+i*.05,i%2?LC('#b9bebf'):LC('#d9dcdc'));duct(90.76,3.06,.1,109.4,131,LC('#d3d5d3'),LC('#979b9a'));duct(91.62,3.04,.055,109.4,131,LC('#a89c7e'),LC('#7b715f'));duct(91.82,3.02,.06,109.4,131,LC('#a9adad'),LC('#686c6d'));ladder(89.5,90.4,2.84,109.4,131);for(let z=111;z<131;z+=2.45){B([90.62,z,91.95,z+.05],2.79,2.82,sd,11);B([91.4,z,91.43,z+.03],2.8,3.7,sd)}for(let z=112;z<130;z+=4.9)B([90.6,z,90.7,z+1.3],2.8,2.86,LC('#fff8e6'),19);
   // ふたの色がちがう白いごみ箱3つ (南のつきあたりの、西のかべぎわ)
   ['#c0392f','#e9e9e5','#d9b32c'].forEach((c,i)=>{const z=128.85-i*.5,a=[X+.06,z,X+.5,z+.46];sol(a);B(a,0,.74,wh);B([a[0],z+.02,a[2]-.02,z+.44],.74,.84,LC(c));B([a[0],z+.05,a[2]-.09,z+.41],.84,.93,LC(c));B([a[0]+.1,z+.12,a[2]-.13,z+.34],.93,.94,bk);B([a[2],z+.1,a[2]+.006,z+.36],.36,.5,LC(i?i>1?'#d9b32c':'#5b5d60':'#c0392f'))});
   for(const z of[114.6,120.6,125.6])for(const[u,v]of[[.0,.02],[.58,.6]])B([90.6,z+u,91.3,z+v],0,.005,LC('#6d675c')),B([90.6+u*1.16,z,90.62+u*1.16,z+.6],0,.005,LC('#6d675c'));
   // 戸の内がわの、しまのマット
   for(const z of[116.7,121.6]){B([90.95,z-.95,92.2,z+.95],.004,.014,LC('#4b4a4c'));for(let k=0;k<11;k++)B([91.0+k*.11,z-.93,91.04+k*.11,z+.93],.014,.017,LC('#77716c'))}
   // 右: 消火器、緑の札 (字なし)、黒い棚、白い郵便棚、白い戸、黄緑の掲示板と長いす
   ext(X+.2,113.55);B([X+.06,113.3,X+.5,113.34],2.42,2.68,LC('#2f9a55'));{const a=[X+.05,114.6,X+.42,115.5];sol(a);for(const y of[.12,.45,.78])B(a,y,y+.03,bk),B([a[0]+.04,a[1]+.08,a[2]-.04,a[3]-.12],y+.03,y+.2,LC('#d9d8d2'));for(const z of[a[1],a[3]-.03])for(const x of[a[0],a[2]-.03])B([x,z,x+.03,z+.03],0,1.0,bk);const e=[X+.05,115.8,X+.42,116.6];sol(e);B(e,0,1.1,wh);for(let k=0;k<4;k++)B([e[2],e[1]+.06,e[2]+.005,e[3]-.06],.1+k*.25,.26+k*.25,gl)}
   {const a=[X+.05,120.75,X+.45,122.55];sol(a);B(a,0,1.55,wh);for(let k=0;k<8;k++)for(let j=0;j<3;j++)B([a[2],a[1]+.05+j*.59,a[2]+.006,a[1]+.55+j*.59],.13+k*.17,.17+k*.17,LC('#3b3c3e'));B([a[0]+.05,121.2,a[2]-.05,121.6],1.55,1.85,LC('#c9c7c0'))}
   B([X+.09,122.6,X+.13,123.72],0,2.3,LC('#d9d8d2'));B([X+.13,122.66,X+.15,123.66],.02,2.24,LC('#f4f5f3'));B([X+.15,123.5,X+.18,123.56],.95,1.08,sd);B([X+.09,123.95,X+.125,128.3],1.0,2.3,sv);B([X+.125,123.99,X+.135,128.26],1.04,2.26,LC('#a89f4a'));for(const[z,w,y,h,c]of[[127.5,.36,1.5,.5,'#a9c6d4'],[127.0,.36,1.55,.5,'#dfe6e6'],[126.3,.5,1.5,.62,'#c9d9e2'],[125.6,.3,1.35,.42,'#e8e4cc'],[127.55,.3,1.08,.36,'#e6e8e6']])B([X+.135,z,X+.14,z+w],y,y+h,LC(c));bench(124.0,125.7);bench(125.95,127.65);
   // つきあたり: ガラスの両開き戸の前の茶色いしまのマット、上に小窓のある白い戸、緑の札 (字なし)、左に赤い小さな机と消火器
   {const z=q[3];B([89.75,z-1.75,91.95,z-.12],.004,.014,LC('#5a4438'));for(let k=0;k<13;k++)B([89.77,z-1.7+k*.123,91.93,z-1.65+k*.123],.014,.017,LC('#8a6f60'));
    B([X+.05,129.83,X+.09,130.77],2.06,2.6,LC('#dfe0dc'));B([X+.09,129.89,X+.1,130.71],2.12,2.54,LC('#3a4144'));B([X+.09,129.95,X+.5,129.98],2.5,2.72,LC('#2f9a55'));
    const a=[E-.4,128.0,E-.05,128.5];sol(a);B(a,.66,.7,LC('#c65a4a'));for(const x of[a[0],a[2]-.03])for(const w of[a[1],a[3]-.03])B([x,w,x+.03,w+.03],0,.66,sd);B([E-.28,128.18,E-.2,128.26],.7,.88,wh);ext(E-.2,128.8)}}
  else if(Ty=='enghall'){
   // 灰茶のタイル、重ねた暗いマット、右に黒いかさ立てと木の丸いす、四角い灯り
   B([92.42,84.65,94.35,87.75],0,.008,LC('#6f675d'));for(let x=92.52;x<94.35;x+=.108)B([x,84.65,x+.01,87.75],.008,.011,LC('#a69d90'));for(let z=84.7;z<87.75;z+=.108)B([92.42,z,94.35,z+.01],.008,.011,LC('#a69d90'));B([92.42,86.9,92.95,87.6],.011,.02,LC('#c9ccca'),11);
   B([94.3,84.7,95.9,87.05],.004,.016,LC('#53574f'));B([95.2,84.7,97.0,86.2],.016,.022,LC('#4b4f48'));
   {const a=[93.7,87.24,94.45,87.7];sol(a);const fr=LC('#c9cccd');for(const x of[a[0],a[2]-.025])for(const z of[a[1],a[3]-.025])B([x,z,x+.025,z+.025],0,.62,fr,11);for(const y of[.05,.6])for(const e of[[a[0],a[1],a[2],a[1]+.025],[a[0],a[3]-.025,a[2],a[3]],[a[0],a[1],a[0]+.025,a[3]],[a[2]-.025,a[1],a[2],a[3]]])B(e,y,y+.025,fr,11);B(a,.02,.05,bk);const U=[bk,LC('#232c4c'),LC('#1b1c22'),LC('#2b3560'),LC('#33343a')];for(let i=0;i<11;i++){const x=a[0]+.08+(i%6)*.12,z=a[1]+.12+(i>5?.2:0),h=.72+.09*((i*7)%4);B([x-.045,z-.045,x+.045,z+.045],.05,h,U[i%5]);B([x-.02,z-.02,x+.02,z+.02],h,h+.12,U[(i+1)%5]);B([x-.012,z-.012,x+.012,z+.012],h+.12,h+.24,i==4?LC('#c9a83a'):bk);B([x-.012,z-.012,x+.07,z+.012],h+.22,h+.245,i==4?LC('#c9a83a'):bk)}}
   {const x=95.35,z=87.48;sol([x-.17,z-.17,x+.17,z+.17]);B([x-.17,z-.12,x+.17,z+.12],.62,.66,LC('#b08a5e'));B([x-.12,z-.17,x+.12,z+.17],.62,.66,LC('#b08a5e'));for(const u of[-.13,.1])for(const v of[-.13,.1])B([x+u,z+v,x+u+.03,z+v+.03],0,.62,LC('#a27c52'))}
   for(const z of[84.66,87.74])B([94.35,Math.min(z,87.728),102,Math.min(z,87.728)+.012],0,.07,LC('#a08c72'));
   for(let x=95.6;x<102;x+=2.9){for(let k=0;k<3;k++)B([x-.38,85.55+k*.25,x+.38,85.8+k*.25],2.78,2.81,LC('#fffdf6'),19);const h=[x-.3,86.75,x+.3,87.3];for(const e of[[h[0],h[1],h[2],h[1]+.02],[h[0],h[3]-.02,h[2],h[3]],[h[0],h[1],h[0]+.02,h[3]],[h[2]-.02,h[1],h[2],h[3]]])B(e,2.8,2.815,LC('#c9c7bf'))}}
  else if(Ty=='enghall2'){
   // 奥: 白い複写機と箱、灰色の両開きの戸 (あけたまま)
   {const a=[106.2,83.75,106.9,84.75];sol(a);B(a,0,.95,wh);B([a[0]+.05,a[1]+.05,a[2]-.05,a[3]-.3],.95,1.15,LC('#d5d7d6'));B([a[0]-.006,a[1]+.1,a[0],a[1]+.6],.55,.75,sd);B([a[0]-.006,a[1]+.1,a[0],a[1]+.9],.2,.215,sd)}
   {const a=[106.25,82.7,106.9,83.6];sol(a);B(a,0,1.3,wh);B([a[0]-.006,a[1]+.44,a[0],a[1]+.45],.05,1.25,sd)}
   {const a=[105.98,87.66,106.95,87.74];B(a,0,2.1,LC('#a3a7a8'),11)}for(const z of[80.4,83.4,86.0])B([104.2,z-.3,104.8,z+.3],3.08,3.12,LC('#fffaf0'),19)}
  else{board(7);rows(3.3,2.05,LC('#b7a88a'),LC('#4c4f55'),0)}}
 else if(Ty=='lobby'&&G.b.k=='kenB'){// 動画でガラスごしに見えた分だけ: 天井の明るいくぼみと小さな丸い灯り。ほかの物は見えないので置かない
  const cv=LC('#fff3c4'),x0=q[0]+1.6,x1=q[2]-1.6,z0=q[1]+2.2,z1=q[3]-2.2;B([x0,z0,x1,z1],3.2,3.26,LC('#efe8cb'));for(const a of[[x0,z0,x1,z0+.22],[x0,z1-.22,x1,z1],[x0,z0,x0+.22,z1],[x1-.22,z0,x1,z1]])B(a,3.17,3.22,cv,19);
  for(let i=0;i<4;i++)for(const z of[q[1]+1.1,q[3]-1.1])B([q[0]+1+i*1.75,z-.07,q[0]+1.14+i*1.75,z+.07],3.24,3.28,cv,19)}
 else if(Ty=='lobby'&&c.n=='ろうか'&&G.b.k=='lib'){notice(1)}
 else if(Ty=='lobby'){notice(w*d>90?3:1);const A=w*d;if(A>38){wallAt(1.1,.8,12,s=>vend(s));wallAt(1.1,.8,8,s=>vend(s))}const sofa=(a,L,c2)=>{B(a,0,.42,c2);B(L?[a[0],a[1],a[2],a[1]+.2]:[a[0],a[1],a[0]+.2,a[3]],.42,.82,c2)};for(let i=0;i<(A>200?5:A>60?2:0);i++)wallAt(2,.85,12,s=>{const c2=pick([C.teal,C.orange,C.blue]);B(s(0,2,0,.85),0,.42,c2);B(s(0,2,0,.22),.42,.84,c2)});if(A>300)grid(2.4,2.4,6,6,(a,i,j)=>{const x=(a[0]+a[2])/2,z=(a[1]+a[3])/2,c2=pick([C.teal,C.orange]);if((i+j)%2){B(a,0,.42,c2);plant(x,z);return}table([a[0]+.5,a[1]+.5,a[2]-.5,a[3]-.5],C.wood,.72);for(const s of[-1,1]){chair(x+s*.95,z,s,0,c2);chair(x,z+s*.95,0,s,c2)}},3);for(let i=0;i<3;i++)wallAt(.7,.7,8,s=>{const p=s(.35,.35,.35,.35);plant(p[0],p[1])})}
 else if(Ty=='cor'||Ty=='stair'){if(G.b.k!='multi'||!f)notice(Math.min(3,Math.ceil(U/16)));if(V>=3.3&&U>9)wallAt(1.6,.0+.12,8,s=>{B(s(0,1.6,0,.1),1.0,1.9,C.blue);B(s(.06,1.54,.1,.12),1.06,1.84,C.white,9)},0);wallAt(.3,.14,6,s=>{B(s(0,.3,0,.14),.7,1.25,C.red)},0)}
 function vend(s){const c2=pick([C.red,C.blue,C.white]);B(s(0,1.1,0,.75),0,1.9,c2);B(s(.08,1.02,.75,.78),.75,1.8,LC('#eef6fa'),12);B(s(.2,.9,.75,.77),.2,.42,C.black)}
}

// ---------- 全共1階の西がわ: けいじ板のホール、窓口のろうか、白い棚のくぼみ、玄関ホール (動画の色と並び。字と画面の中身は入れない) ----------
function genOne(c,G,o,green){const{q,w,d,B,sol,free,skirt,chair,gr,dk,wh,lamp}=o,Ty=c.t,cr=LC('#e9e5da'),bk=LC('#2a2422'),st=LC('#a9adaf'),al=LC('#c3c7c8'),wd=LC('#a0683f'),lv=LC('#a39a90'),pp=[wh,LC('#e7d9a8'),LC('#c9dbe6'),LC('#e6c6bf'),LC('#d8e6c4')];
 const N=(a,b,y0,y1,t0,t1,col,m=0)=>B([a,q[1]+.1+t0,b,q[1]+.1+t1],y0,y1,col,m),S=(a,b,y0,y1,t0,t1,col,m=0)=>B([a,q[3]-.1-t1,b,q[3]-.1-t0],y0,y1,col,m);
 const pane=(x0,z0,x1,z1,y0,y1)=>{const a=rotA(x0,z0,G.a),e=rotA(x1,z1,G.a);GLS.push([a[0],a[1],e[0],e[1],y0,y1])};
 const tube=(x,z,yy=2.62)=>{B([x-.62,z-.05,x+.62,z+.05],yy,yy+.05,lamp,19);B([x-.64,z-.08,x+.64,z+.08],yy+.05,yy+.09,wh);for(const e of[-.5,.5])B([x+e,z-.01,x+e+.02,z+.01],yy+.09,3.28,gr)};
 // 緑の地のけいじ板 (無地の紙)
 const nb=(F,a,b,y0,y1,g='#3f8f62',pr=wh)=>{F(a,b,y0,y1,0,.05,pr);F(a+.05,b-.05,y0+.05,y1-.05,.05,.055,LC(g));let i=0;for(let u=a+.12;u<b-.32;u+=.31)for(let v=y0+.12;v<y1-.38;v+=.44,i++)if(i*7%5<4)F(u,u+.21+(i%3)*.03,v+(i*5%3)*.03,v+.31+(i*5%3)*.03,.055,.06,pp[i*3%5])};
 const cab=(a,y1,col,mt=0)=>{if(!free(a))return 0;sol(a);B(a,0,y1,col,mt);return 1};
 if(Ty=='rcor'){skirt();
  // 天井: 暗い板の下に、クリーム色の管4本と、南がわの配線の台
  const p=LC('#d8cfba'),z0=q[1];for(const[e,r]of[[.42,.09],[.86,.055],[1.2,.045],[1.62,.10]]){for(const[a,v]of[[r,r*.45],[r*.45,r],[r*.8,r*.8]])B([q[0]+.1,z0+e-a,q[2],z0+e+a],2.86-v,2.86+v,p);for(let x=q[0]+2;x<q[2];x+=3.4)B([x,z0+e-r-.015,x+.05,z0+e+r+.015],2.845-r,3.28,LC('#8d8a82'))}
  for(const e of[2.18,2.66])B([q[0]+.1,z0+e,q[2],z0+e+.03],2.72,2.82,LC('#77756f'));for(let x=q[0]+.4;x<q[2]-.1;x+=.42)B([x,z0+2.2,x+.04,z0+2.68],2.74,2.77,LC('#77756f'));B([q[0]+.1,z0+2.3,q[2],z0+2.55],2.78,2.86,LC('#33312f'));
  for(let x=q[0]+3;x<q[2]-1;x+=4.4)tube(x,z0+1.42,2.5);
  // 白い札 (字なし)
  for(const x of[-14.6,-6.4,1.6,10.6]){B([x-.02,z0+.9,x+.02,z0+2.1],2.2,2.42,wh);for(const e of[1.0,1.98])B([x-.006,z0+e,x+.006,z0+e+.012],2.42,2.8,gr)}
  // 北のかべ: たての管のたば、かさ立て、消火器、よろい戸のわきの白い箱
  for(const x of[-9.6,-3.75,4.9,9.95]){for(let i=0;i<4;i++){const a=x-.36+i*.19;N(a,a+.13,0,3.28,.02,.15,i==3?st:cr);N(a-.01,a+.14,0,.16,.01,.16,bk)}}
  {const a=[-8.75,q[1]+.14,-8.2,q[1]+.46];if(free(a)){sol(a);for(const v of[.12,.42,.72])B(a,v,v+.02,st);for(const x of[a[0],a[2]-.025])for(const z of[a[1],a[3]-.025])B([x,z,x+.025,z+.025],0,.74,st);B([a[0]+.1,a[1]+.1,a[0]+.13,a[1]+.13],.1,.95,dk)}}
  N(-5.35,-5.2,.05,.5,.03,.17,LC('#b3231f'));N(-5.32,-5.23,.5,.58,.06,.14,dk);
  {const a=[-.7,q[1]+.1,.35,q[1]+.46];if(cab(a,2.25,LC('#dad8d2'))){B([-.7,a[3],.35,a[3]+.012],1.1,1.13,gr);B([-.19,a[3],-.16,a[3]+.012],.1,2.2,gr);B([-.12,a[3],-.04,a[3]+.02],1.3,1.42,dk)}}
  {const a=[11.7,q[1]+.12,12.25,q[1]+.42];if(free(a)){sol(a);for(const v of[.1,.38,.6])B(a,v,v+.03,LC('#5a2a26'));for(const x of[a[0],a[2]-.03])B([x,a[1],x+.03,a[3]],0,.62,LC('#5a2a26'))}}
  // 南のかべ: 消毒の台、茶色の机、書類の引き出し、窓口、けいじ板、めくら窓
  B([q[0]+.4,q[1]+.7,q[0]+2.3,q[3]-.6],0,.02,LC('#4b4944'));
  {const a=[-20.2,q[3]-.5,-19.85,q[3]-.15];if(free(a)){sol(a);B(a,0,.03,dk);B([-20.04,q[3]-.34,-20.01,q[3]-.31],0,1.1,gr);B([-20.12,q[3]-.42,-19.93,q[3]-.23],1.1,1.28,wh)}}
  {const a=[-15.4,q[3]-.52,-14.35,q[3]-.12];if(free(a)){sol(a);B(a,.68,.71,LC('#6d4d37'));for(const x of[a[0]+.05,a[2]-.08])for(const z of[a[1]+.03,a[3]-.06])B([x,z,x+.03,z+.03],0,.68,gr)}}
  {const a=[-12.45,q[3]-.48,-11.35,q[3]-.12];if(cab(a,.98,LC('#dedcd6'))){for(let i=0;i<3;i++)for(let v=.08;v<.92;v+=.085)B([a[0]+.04+i*.35,a[1]-.012,a[0]+.36+i*.35,a[1]],v,v+.05,LC(v*100%3<1?'#c9c6be':'#f2f1ec'));for(let i=0;i<4;i++)B([a[0]+.06+i*.26,a[1]+.05,a[0]+.27+i*.26,a[3]-.04],1.0+i%2*.02,1.24,[LC('#2f6da8'),LC('#d8b83a'),LC('#8a3230'),LC('#d9d6cc')][i]);B([a[0],a[3]-.06,a[2],a[3]],.98,1.5,dk);B([a[0],a[1]+.02,a[2],a[3]],1.27,1.29,dk)}}
  for(const[a,b]of[[-11.1,-7.1],[16.1,18.9]]){const z=q[3];B([a,z-.08,b,z+.08],0,1.0,cr);B([a,z-.12,b,z-.08],0,.1,bk);B([a-.05,z-.3,b+.05,z+.2],1.0,1.05,wd);for(const v of[1.05,1.88,2.62])B([a,z-.05,b,z+.05],v,v+.07,wh);const n=Math.round((b-a)/1.0);for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;B([x-.03,z-.05,x+.03,z+.05],1.05,2.7,wh)}pane(a,z,b,z,1.12,1.88);pane(a,z,b,z,1.95,2.62);
   for(let i=0;i<4;i++){const x=a+.35+i*(b-a)/4.2;B([x,z-.055,x+.24,z-.051],1.15+(i%2)*.1,1.5+(i%2)*.1,pp[i+1])}B([b-.45,z-.28,b-.2,z-.1],1.05,1.32,LC('#4a3426'))}
  nb(S,-1.9,.55,.95,2.05,'#4d8a5c',al);nb(S,5.9,8.6,.95,2.1,'#3f8f62',al);S(3.9,5.3,2.2,2.85,.0,.05,wh);S(3.97,5.23,2.27,2.78,.05,.055,LC('#b9c9d2'));
  for(const x of[-19,-14,12.2]){S(x,x+1.5,2.35,2.85,0,.05,wh);S(x+.06,x+1.44,2.41,2.79,.05,.055,LC('#c9d3d4'))}
  return 1}
 if(Ty=='rhall'){skirt();const z0=q[1],z1=q[3],sn=LC('#c9a797'),bl=LC('#8d95ab'),gl='#4a7d6a';
  // 入口: 太いそで壁のあいだを通り、黒い金属の床の帯
  for(const[a,b]of[[q[0]+.06,-15.4],[-13.2,q[2]-.06]]){const r=[a,z0+.06,b,z0+1.0];sol(r);B(r,0,3.28,cr);B([r[0],r[3],r[2],r[3]+.02],0,.1,dk)}for(const x of[-15.4,-13.23])B([x-.01,z0+.06,x+.04,z0+1.02],0,3.0,st);
  B([-15.4,z0-.1,-13.2,z0+.75],0,.01,LC('#2b2c2d'));for(let i=0;i<6;i++)B([-15.4,z0-.06+i*.15,-13.2,z0-.02+i*.15],.01,.016,LC('#7f8f88'));
  B([-13.42,z0+.75,-13.2,z0+1.02],0,.014,bl);B([-13.42,z0+1.02,q[2]-.1,z1-.1],0,.014,bl);
  // 天井の暗い蛍光灯
  for(const[x,z,l]of[[-14.6,z0+2.4,0],[-14.6,z0+4.7,1],[-11,z0+3.6,0]]){B([x-.62,z-.12,x+.62,z+.12],3.2,3.28,wh);B([x-.58,z-.06,x+.58,z+.06],3.17,3.2,l?lamp:LC('#dad9d4'),l?19:0)}
  // 東のかべ: 案内の紙のたな (無地)
  for(const z of[z0+1.5,z0+2.7]){const a=[q[2]-.5,z,q[2]-.14,z+1.0];if(free(a)){sol(a);B([a[2]-.04,a[1],a[2],a[3]],0,1.45,gr);for(let k=0;k<4;k++){B([a[0]+.04+k*.03,a[1],a[2],a[3]],.2+k*.32,.23+k*.32,gr);for(let i=0;i<4;i++)B([a[0]+.1+k*.03,a[1]+.04+i*.24,a[0]+.13+k*.03,a[1]+.24+i*.24],.23+k*.32,.47+k*.32,pp[(i*2+k)%5])}}}
  // ガラス戸の緑のけいじ箱: 南のかべと西のかべ
  const cs=(F,a,b)=>{F(a,b,.95,2.48,0,.09,al);F(a+.05,b-.05,1.0,2.43,.09,.092,LC(gl));let i=0;for(let u=a+.12;u<b-.3;u+=.36)for(const v of[1.12,1.52,1.92]){if(i++*5%7<3)F(u,u+.27,v,v+.3,.092,.095,LC('#6d9a88'))}for(let u=a+(b-a)/2;u<b-.2;u+=9)F(u-.02,u+.02,1.0,2.33,.09,.11,al);for(const v of[1.35,1.75])F(a+.06,b-.06,v,v+.012,.093,.1,LC('#a9c0b2'))};
  cs(S,-15.85,-13.0);const Wt=(a,b,y0,y1,t0,t1,col,m=0)=>B([q[0]+.1+t0,a,q[0]+.1+t1,b],y0,y1,col,m);cs(Wt,z0+2.4,z1-.9);
  {const a=[-16.1,z1-.55,-13.0,z1-.12];sol(a);B(a,.67,.71,LC('#7b5a41'));for(const x of[a[0]+.05,a[0]+1.5,a[2]-.09])for(const z of[a[1]+.03,a[3]-.06])B([x,z,x+.04,z+.04],0,.67,LC('#d8d4c8'));const h=LC('#8c6a9c');chair(-14.2,z1-.95,0,-1,h)}
  {const a=[q[0]+.14,z0+2.5,q[0]+.62,z1-1.5];sol(a);B(a,.67,.71,LC('#4f4a46'));for(const z of[a[1]+.05,a[1]+1.6,a[3]-.1])B([a[0]+.1,z,a[2]-.05,z+.05],0,.67,dk);for(const[z,h]of[[z0+2.6,.3],[z0+3.25,.22]]){B([a[0]+.04,z,a[2]-.02,z+.55],.71,.71+h,LC('#3f9a86'));B([a[0]+.07,z+.03,a[2]-.05,z+.52],.71+h,.72+h,LC('#cfd8d4'))}
   for(const[z,cl]of[[z0+3.9,'#2c5f94'],[z0+4.9,'#8c6a9c']]){const x=q[0]+1.0;chair(x,z,1,0,LC(cl))}}
  return 1}
 if(Ty=='rbay'){skirt();const z0=q[1];// 緑のけいじ板、低い白い棚、上の暗い窓、柱のわきのガラス戸の白い棚
  nb(N,16.35,18.95,1.15,1.85,'#5d9c50',al);for(let x=16.3;x<18.9;x+=.68){N(x,x+.62,2.35,2.85,0,.05,LC('#8a7f70'));N(x+.05,x+.57,2.4,2.8,.05,.055,LC('#3c4346'))}
  for(let i=0;i<3;i++){const a=[16.75+i*.8,z0+.12,17.53+i*.8,z0+.52];if(cab(a,.92,LC('#dcdad4')))for(const v of[.05,.33,.62])for(const e of[0,.39])B([a[0]+.02+e,a[3],a[0]+.37+e,a[3]+.01],v,v+.26,LC('#ebe9e4'))}
  {const a=[16.28,z0+.12,16.68,z0+.55];if(cab(a,.8,LC('#e8e7e2')))B([a[0]+.06,a[3],a[2]-.06,a[3]+.008],.56,.72,dk)}
  B([18.55,q[3]-.62,19.2,q[3]],0,3.28,cr);sol([18.55,q[3]-.62,19.2,q[3]]);
  {const a=[17.55,q[3]-.62,18.5,q[3]-.16];sol(a);const e=LC('#dcdcd8');B([a[0],a[1]+.02,a[2],a[3]],0,1.95,e);B([a[0]+.05,a[3]-.012,a[2]-.05,a[3]+.004],.12,1.88,LC('#2b3134'));for(let k=0;k<6;k++)B([a[0]+.05,a[3],a[2]-.05,a[3]+.006],.42+k*.25,.435+k*.25,LC('#8d9494'));B([(a[0]+a[2])/2-.03,a[3],(a[0]+a[2])/2+.03,a[3]+.012],.1,1.9,e);B([a[0]+.25,a[3]-.05,a[2]-.25,a[3]+.01],1.97,2.07,LC('#b8323a'))}
  tube(16.6,q[1]+1.3);return 1}
 if(Ty=='cor'&&q[2]<19){skirt();if(q[1]<-68&&q[0]>13){// 北のはし: いつもしまっているガラスの戸
   }for(let x=q[0]+1.3;x<q[2]-.6;x+=3.5)tube(x,(q[1]+Math.min(q[3],q[1]+2.6))/2,2.9);return 1}
 // 玄関ホール: 灰色の細い板の天井、四角い灯り
 if(q[1]>-73&&q[0]>19&&q[2]<34&&(Ty=='cor'||Ty=='evh')){
  for(let z=q[1]+.03;z<q[3]-.02;z+=.2)B([q[0]+.01,z,q[2]-.01,z+.185],3.14,3.2,LC('#83888a'));
  const sq=(x,z)=>B([x-.36,z-.36,x+.36,z+.36],3.1,3.15,lamp,19);
  if(q[2]==33.8){for(const z of[-60.2,-63.6,-67,-70.4])sq(32.7,z)}else if(q[3]>-58){for(const x of[22.4,26.2,30])sq(x,-59.5)}else if(q[0]==27.4)sq(29.6,-63);else if(q[0]==25.9)sq(28.8,-66.8);else if(q[0]==29.3)sq(30.6,-70.6);
  const mat=(a,b,z0,z1,cl='#5d605f')=>{B([a,z0,b,z1],0,.018,LC('#2c2d2d'));B([a+.04,z0+.04,b-.04,z1-.04],.018,.022,LC(cl));for(let z=z0+.09;z<z1-.06;z+=.075)B([a+.05,z,b-.05,z+.012],.022,.024,LC('#6a6d6c'))};
  // すりガラスと銀色のわくの面。下は光を通す白、上は透明、いちばん上に横長の窓
  const gz=(ax,c0,u0,u1,op,ends)=>{const R=(a,b,t0,t1)=>ax?[c0+t0,a,c0+t1,b]:[a,c0+t0,b,c0+t1],fr=LC('#a7abac'),fk=LC('#3c3f41'),V=[u0,...ends,u1];
   B(R(u0,u1,-.06,.06),2.44,2.54,fr);B(R(u0,u1,-.05,.05),3.02,3.14,fr);B(R(u0,u1,-.05,.05),0,.07,fr);for(const u of V)B(R(u-.045,u+.045,-.06,.06),0,3.14,fr);
   for(let i=0;i+1<V.length;i++){const a=V[i]+.045,b=V[i+1]-.045,P=(y0,y1)=>ax?pane(c0,a,c0,b,y0,y1):pane(a,c0,b,c0,y0,y1);P(2.54,3.02);if(op.includes(i))continue;sol(R(a-.05,b+.05,-.08,.08));P(2.0,2.44);B(R(a,b,-.012,.012),.07,2.0,LC('#8f9a97'),19);for(let u=a+.14;u<b-.05;u+=.3)B(R(u,u+.05,-.016,.016),1.72,1.79,LC(i%2?'#5a6163':'#e9ecea'))}};
  if(q[3]>-58&&q[2]!=33.8){// 南のガラスの面 (戸は2か所)、しきいの金物、床の点検口、マット、白いかべと無地の額
   const z=q[3];gz(0,z,20.5,31.62,[3,6],[21.6,23.4,25.1,27.0,28.3,29.7,31.4]);
   B([20.4,q[1]+.1,20.5,z-.1],0,.012,al);for(const r of[[21.6,-59.9,22.2,-59.88],[21.6,-59.32,22.2,-59.3],[21.6,-59.9,21.62,-59.3],[22.18,-59.9,22.2,-59.3]])B(r,0,.008,al);
   mat(24.5,27.0,-60.0,-59.02);mat(24.5,27.0,-58.98,-58.0);mat(29.0,31.4,-59.85,-58.9);mat(29.0,31.4,-58.86,-57.95);
   B([19.3,q[1]+.06,27.45,q[1]+.12],0,3.14,wh);B([19.3,q[1]+.12,27.4,q[1]+.14],0,.1,LC('#8d8f8e'));for(let i=0;i<3;i++){const x=23.6+i*.95;B([x,q[1]+.12,x+.7,q[1]+.15],1.15,2.1,al);B([x+.04,q[1]+.15,x+.66,q[1]+.155],1.19,2.06,[LC('#c9d4d0'),LC('#d9b7ab'),LC('#c8cbdc')][i])}
   {const a=[19.42,q[1]+.16,20.3,q[1]+.46];if(cab(a,1.0,LC('#d5d2ca')))B([a[0]-.02,a[1]-.02,a[2]+.03,a[3]+.03],1.0,1.05,wd)}
   {const a=[31.05,-61.2,31.75,-60.55];sol(a);B(a,0,3.14,wh);B([a[0]-.005,a[1]-.005,a[2]+.005,a[3]+.005],0,.1,LC('#8d8f8e'));B([31.1,-60.55,31.65,-60.54],1.2,1.95,LC('#d3dbe0'));B([31.04,-61.1,31.05,-60.7],1.3,1.8,LC('#8fbcd2'))}
   {const x=30.82,z=-60.62;for(const[p,v]of[[.10,.05],[.05,.10],[.08,.08]])B([x-p,z-v,x+p,z+v],.18,3.14,LC('#d8cfba'));B([x-.13,z-.13,x+.13,z+.13],0,.18,st);sol([x-.13,z-.13,x+.13,z+.13])}
   {const a=[31.2,-60.4,31.62,-60.05];if(free(a)){sol(a);B(a,0,.42,wh);for(const x of[a[0],a[2]-.02])B([x,a[1]+.15,x+.02,a[1]+.17],0,.95,gr);B([a[0],a[1]+.13,a[2],a[1]+.19],.9,.95,gr);B([a[0]+.04,a[1]+.06,a[2]-.04,a[1]+.26],.55,.9,LC('#dfe4e6'))}}
   {const a=[30.35,-60.75,30.62,-60.48];if(free(a)){sol(a);B(a,0,.03,dk);B([30.47,-60.63,30.5,-60.6],0,1.05,gr);B([30.4,-60.7,30.57,-60.53],1.05,1.24,wh)}}
   return 1}
  if(q[2]==33.8){// 東のガラスの面と、その北の緑のけいじ板。黒いかさ立て、三脚の立て札 (無地)、台車
   gz(1,q[2],-64,-57.7,[2],[-63.0,-61.95,-59.75,-58.7]);B([31.85,q[3]+.0,q[2],q[3]+.06],0,3.14,wh);
   mat(32.2,33.55,-60.95,-59.2);mat(32.2,33.55,-62.75,-61.0);
   const E=(a,b,y0,y1,t0,t1,col,m=0)=>B([q[2]-.1-t1,a,q[2]-.1-t0,b],y0,y1,col,m);nb(E,-67.2,-65.0,.95,2.1,'#4f9a45',al);nb(E,-69.9,-67.7,.95,2.1,'#4f9a45',al);E(-64.75,-64.3,1.3,1.62,0,.012,LC('#7fb0c9'));
   for(const z of[-66.8,-68.2]){const a=[q[2]-.55,z,q[2]-.16,z+1.15];if(free(a)){sol(a);for(const v of[.1,.6])for(const e of[0,.18,.36])B([a[0]+e,a[1],a[0]+e+.025,a[3]],v,v+.025,dk);for(const u of[a[1],a[3]-.03])for(const v of[a[0],a[2]-.03])B([v,u,v+.03,u+.03],0,.63,dk);B([a[0]+.2,z+.3,a[0]+.23,z+.33],.12,.95,LC('#23262b'))}}
   {const a=[q[2]-.75,-70.6,q[2]-.2,-70.1];if(free(a)){sol(a);B([a[0]+.02,a[1]+.2,a[2]-.02,a[1]+.24],.75,1.7,LC('#e2ddd6'));for(let i=0;i<4;i++)B([a[0]+.06+i%2*.24,a[1]+.24,a[0]+.26+i%2*.24,a[1]+.245],.82+(i>>1)*.42,1.18+(i>>1)*.42,pp[i+1]);for(const x of[a[0]+.02,a[2]-.05])B([x,a[1]+.1,x+.03,a[1]+.36],0,.8,dk)}}
   {const x=32.75,z=-66.6,cb=LC('#a98a5e');const a=[x-.05,z,x+.45,z+.85];if(free(a)){sol(a);B(a,.16,.2,LC('#3b3f44'));for(const u of[.04,.7])for(const v of[0,.4])B([a[0]+v,z+u,a[0]+v+.06,z+u+.1],.04,.16,dk);B([a[0]+.02,z+.05,a[2]-.02,z+.75],.2,.34,cb);B([a[0]+.06,z+.1,a[2]-.08,z+.66],.34,.37,LC('#b89c70'));for(const v of[.02,.44])B([a[0]+v,z+.8,a[0]+v+.03,z+.83],.2,.98,wh);B([a[0]+.02,z+.8,a[2],z+.83],.95,.98,wh);B([a[0]+.04,z+.805,a[2]-.02,z+.825],.55,.78,wh)}}
   B([q[0]+.02,q[1]+.02,q[2]-.1,q[1]+.3],2.75,3.2,cr);return 1}
  if(q[0]==29.3){// ごみ箱とテレビ (画面は無地)、ろうかの前の白いはり
   for(let i=0;i<4;i++){const a=[29.42,-70.2+i*.4,29.88,-69.82+i*.4],red=i>1;if(free(a)){sol(a);B(a,0,i==3?1.0:.72,LC(i==3?'#eeece8':'#d9d3b0'));B([a[0]+.03,a[1]+.03,a[2]-.03,a[3]-.03],i==3?1.0:.72,i==3?1.06:.86,LC(red?'#c23a3a':'#cfc89c'));B([a[2]-.004,a[1]+.1,a[2]+.006,a[3]-.1],i==3?.7:.56,i==3?.88:.66,i==3?LC('#b33a4a'):dk)}}
   B([29.45,-72.0,29.52,-71.95],2.3,2.36,dk);B([29.5,-72.35,29.62,-71.45],1.95,2.5,dk);B([29.62,-72.31,29.625,-71.49],1.98,2.47,LC('#8f96c4'),19);
   B([q[0]+.02,q[1]+.02,q[2]-.02,q[1]+.3],2.75,3.2,cr);B([q[0]+.1,q[1]+.05,q[2]+.6,q[1]+.75],0,.016,LC('#33353a'));for(const r of[[30.1,-70.6,30.75,-70.58],[30.1,-69.97,30.75,-69.95],[30.1,-70.6,30.12,-69.95],[30.73,-70.6,30.75,-69.95]])B(r,0,.01,al);return 1}
  if(Ty=='evh'&&q[1]>-65){for(const z of[-64.75,-61.45])B([q[0]-.02,z-.12,q[0]+.3,z+.12],0,1.05,LC('#c9c5bb'),23);B([q[0]+.15,-64.2,q[0]+1.75,-62.0],0,.02,LC('#34373a'));return 1}
  if(q[0]==25.9){// エレベーターの前。柱の緑のけいじ板と、案内の三角の立て札 (無地)
   {const a=[29.0,-68.45,31.0,-68.05];nb((u0,u1,y0,y1,t0,t1,col)=>B([u0,q[1]+.1+t0,u1,q[1]+.1+t1],y0,y1,col),26.4,28.9,.95,2.1,'#4f9a63',al);void a}
   {const a=[31.2,-68.35,31.7,-67.9];if(free(a)){sol(a);B([a[0],a[1]+.18,a[2],a[1]+.26],.1,1.6,LC('#e9ecee'));B([a[0]+.05,a[1]+.26,a[2]-.05,a[1]+.265],.55,1.52,LC('#b9d3e2'));B([a[0]+.05,a[1]+.26,a[2]-.05,a[1]+.265],1.35,1.5,LC('#c86a62'));B(a,0,.1,dk)}}}
  return 1}
 if(Ty=='pass'&&q[2]==42.8){// 玄関の前の屋根の下: 緑の人工芝と赤茶の床、コンクリートの天井
  const g=LC('#d9d8d2'),x0=q[0];B([x0+1.9,-66.6,q[2]-1.2,-58.6],0,.02,LC('#25654a'));for(const z of[-62.6,-60.9])B([x0+.35,z,x0+1.55,z+1.15],0,.024,LC('#6b6d6b'));
  for(const z of[-69.4,-64])for(const e of[-.17,.15])B([q[0]+.3,z+e,q[2],z+e+.03],2.72,2.8,dk);for(const z of[-71,-66.4,-61])B([q[0]+.1,z,q[2],z+.45],2.85,3.28,LC('#b5b2aa'));B([q[0]+.3,-68.1,q[2],-67.88],2.86,3.08,g);for(const z of[-70,-63])B([q[0]+4,z,q[0]+5.25,z+.14],3.12,3.2,lamp,19);
  B([x0+.1,q[1]+.1,q[2]-.05,q[1]+.13],0,3.28,LC('#d8d3c6'));return 1}
 // ---- 北へのびる棟のろうか、紺のわく、コモンズの前、緑のわく、北のはしの棟 (動画。貼り紙は無地、丸い窓は似た色だけ)
 const Wt=(a,b,y0,y1,t0,t1,col,m=0)=>B([q[0]+.1+t0,a,q[0]+.1+t1,b],y0,y1,col,m),Et=(a,b,y0,y1,t0,t1,col,m=0)=>B([q[2]-.1-t1,a,q[2]-.1-t0,b],y0,y1,col,m);
 const bin=(a,h,cl,ld)=>{if(!free(a))return;sol(a);B(a,0,h,LC(cl));B([a[0]+.02,a[1]+.02,a[2]-.02,a[3]-.02],h,h+.09,LC(ld));B([a[0]-.004,a[1]+.1,a[2]+.004,a[3]-.1],h-.2,h-.08,dk)};
 const cork=(F,a,b)=>nb(F,a,b,.95,2.05,'#b98552',al),tubz=(x,z,yy=2.95)=>{B([x-.05,z-.62,x+.05,z+.62],yy,yy+.05,lamp,19);B([x-.09,z-.64,x+.09,z+.64],yy+.05,yy+.1,wh)};
 const strip=(z,x0=q[0]+.1,x1=q[2]-.1,h=.3)=>{B([x0,z,x1,z+h],0,.008,LC('#8d9293'));for(let i=0;i<4;i++)B([x0,z+.04+i*h/4,x1,z+.06+i*h/4],.008,.013,LC('#6b7071'))};
 const rel=(R,y0,y1,cl,t=0)=>{for(let y=y0,i=0;y<y1-.05;y+=.3,i++)B([R[0],R[1],R[2],R[3]],y+.012,Math.min(y+.3,y1),LC(cl).map(v=>v*(i%2?1:.95)),t?0:16);B([R[0]+.01,R[1]+.01,R[2]-.01,R[3]-.01],y0,y1,LC(cl).map(v=>v*.6))};
 if(Ty=='cor'&&q[1]==-91.6){// 北へのびる棟のろうか (南から北へ)
  for(const x of[q[0]+.06,q[2]-.12])B([x,q[1]+1,x+.06,q[3]-.1],0,.1,bk);
  // 天井の管と配線の台、つり下げの灯り
  const p=LC('#d8d3c4');for(const[e,r]of[[.45,.07],[.72,.05],[1.35,.11]])for(const[a,v]of[[r,r*.45],[r*.45,r],[r*.8,r*.8]])B([q[0]+e-a,q[1]+.1,q[0]+e+a,q[3]-.05],2.98-v,2.98+v,p);
  for(const e of[2.05,2.5])B([q[0]+e,q[1]+.1,q[0]+e+.03,q[3]-.1],2.86,2.95,LC('#8d8b84'));for(let z=q[1]+.4;z<q[3]-.2;z+=.5)B([q[0]+2.05,z,q[0]+2.53,z+.04],2.88,2.91,LC('#8d8b84'));B([q[0]+2.12,q[1]+.2,q[0]+2.42,q[3]-.2],2.92,3.0,LC('#33312f'));
  for(let z=q[1]+2;z<q[3]-1;z+=3.6)tubz(q[0]+1.75,z,2.66);for(const z of[-76,-82.4,-88.6]){B([q[0]+.95,z-.02,q[0]+2.05,z+.02],2.3,2.54,wh);for(const e of[1.05,1.93])B([q[0]+e,z-.006,q[0]+e+.012,z+.006],2.54,2.9,gr)}
  // 入ってすぐ: 白い太いわく、左の消火器と白い盤、床の黒い帯
  for(const x of[q[0]+.1,q[2]-.34])B([x,q[3]-.42,x+.24,q[3]-.05],0,3.28,cr);B([q[0]+.1,q[3]-.42,q[2]-.1,q[3]-.05],2.86,3.28,cr);B([q[0]+.34,q[3]-.5,q[2]-.34,q[3]-.02],0,.016,LC('#35363a'));
  Wt(-73.55,-73.4,.05,.5,.06,.2,LC('#b3231f'));Wt(-73.51,-73.44,.5,.58,.09,.17,dk);Wt(-76.6,-75.9,.4,2.3,0,.2,LC('#e3e0d8'));Wt(-76.27,-76.24,.42,2.28,.2,.205,gr);Wt(-76.95,-76.7,1.25,1.65,0,.12,LC('#b3322c'));
  // 左 (西): 折りたたみの机、黒っぽい板、無地の紙の板、ごみ箱、キャスターの白い机
  {const a=[q[0]+.14,-78.9,q[0]+.6,-77.2];if(free(a)){sol(a);B(a,.67,.71,LC('#7a5a42'));for(const z of[a[1]+.1,a[3]-.14])for(const x of[a[0]+.03,a[2]-.06])B([x,z,x+.03,z+.03],0,.67,gr)}}
  Wt(-80.9,-79.4,.85,2.05,0,.05,al);Wt(-80.85,-79.45,.9,2.0,.05,.055,LC('#4b5250'));nb(Wt,-83.6,-81.5,.95,2.05,'#c9b48e',al);
  for(const[i,l]of['#b8433b','#8d9092','#b8433b','#c9b75a'].entries())bin([q[0]+.14,-85.9+i*.48,q[0]+.56,-85.48+i*.48],.68,'#d9d8d2',l);
  {const a=[q[0]+.14,-88.95,q[0]+.6,-88.1];if(free(a)){sol(a);B(a,.68,.72,wh);for(const z of[a[1]+.05,a[3]-.08])for(const x of[a[0]+.03,a[2]-.06])B([x,z,x+.03,z+.03],.06,.68,gr)}}
  // 右 (東): 戸のあいだの長いコルクの板
  cork(Et,-79.0,-76.2);cork(Et,-83.0,-81.0);cork(Et,-86.5,-85.0);cork(Et,-90.3,-88.4);Et(-78.95,-78.2,0,.03,0,.02,bk);
  // 北のはし: 紺色の鉄のわくと、たたんだ戸
  const nv=LC('#27477c'),z=q[1];for(const x of[q[0]+.1,q[2]-.24]){B([x,z-.05,x+.14,z+.95],0,3.28,nv);B([x-.0,z+.12,x+.15,z+.2],0,3.0,LC('#17305e'));sol([x,z-.05,x+.14,z+.95])}B([q[0]+.24,z-.05,q[2]-.24,z+.95],2.62,3.28,nv);B([q[0]+.24,z+.42,q[2]-.24,z+.47],2.58,2.62,LC('#17305e'));
  B([q[0]+.24,z+.95,q[2]-.24,z+1.5],0,.004,LC('#c9c2ad'));B([q[0]+1.9,z+1.1,q[0]+2.05,z+1.25],.004,.01,LC('#7d8183'));strip(z+.1,q[0]+.24,q[2]-.24,.5);return 1}
 if(Ty=='cor'&&q[0]==27.4){// コモンズの前: 右は全面のガラス、左は105番の入口の4段と、緑のかべのくぼみ
  const xb=28.55,z0=q[1],z1=q[3],pk=LC('#c09a92'),gt='#6fae92',ben=LC('#a5713f');
  B([q[2]-.62,z0+2.2,q[2]-.1,z1-1],0,.014,pk);strip(z1-.42,q[0]+.1,q[2]-.1,.36);
  // ガラスのかべ (引き戸は開いたまま)
  const gl=(a,b,g0,g1,E)=>{const x=q[2],fr=LC('#b4b8b9');B([x-.05,a,x+.05,b],2.62,2.7,fr);B([x-.05,a,x+.05,b],2.02,2.07,fr);const n=Math.round((g0-a)/1.2),m=Math.round((b-g1)/1.2),U=[];for(let i=0;i<=n;i++)U.push(a+(g0-a)*i/n);const k=U.length;for(let i=0;i<=m;i++)U.push(g1+(b-g1)*i/m);
   U.forEach((u,i)=>{B([x-.05,u-.03,x+.05,u+.03],0,2.7,fr);if(i==k-1||i==U.length-1)return;const v=U[i+1];B([x-.05,u,x+.05,v],0,.09,fr);pane(x,u+.03,x,v-.03,.09,2.02);pane(x,u+.03,x,v-.03,2.07,2.62);sol([x-.06,u,x+.06,v])});pane(x,g0,x,g1,2.07,2.62);B([x+.07,g1+.05,x+.1,g1+1.0],.02,2.0,LC('#b4b8b9'));pane(x+.12,g1+.08,x+.12,g1+.95,.1,1.95);
   for(const u of E){const r=[x-.32,u-.3,x+.3,u+.3];sol(r);B(r,0,3.28,wh);B([r[0]-.012,r[1]-.012,r[2],r[3]+.012],0,.12,bk)}};
  gl(-102.3,-91.9,-97.8,-96.4,[-94.6,-99.9]);gl(-113.1,-102.9,-108.7,-107.3,[-102.6,-106,-110.6]);
  // 105番の入口: 茶色の4段 (北のはしはななめ)、わく、少し開いた引き戸
  const sA=-96.75,sB=-94.45,bs=LC('#86644f'),ns=LC('#4a2f28');for(let i=0;i<4;i++){const x1=28.7-.325*i,za=sA+(i==0?.22:0);B([27.4,za,x1,sB],.15*i-.036*(i==0),.15*(i+1),bs);B([x1-.05,za,x1+.012,sB],.15*(i+1)-.03,.15*(i+1)+.004,ns);B([x1-.075,za,x1-.055,sB],.15*(i+1)+.002,.15*(i+1)+.006,st)}
  sol([27.4,sA-.08,28.62,sA-.02]);sol([27.4,sB+.02,28.62,sB+.08]);
  const fr=LC('#cdbfa6');for(const u of[-96.62,-94.68])B([27.28,u-.05,27.54,u+.05],.6,2.72,fr);B([27.28,-96.62,27.54,-94.68],2.62,2.72,fr);B([27.51,-94.75,27.56,-94.5],.62,2.6,LC('#7f756b'));B([27.56,-94.72,27.59,-94.69],1.0,2.1,st);
  for(let i=0;i<3;i++)Wt(sB+.02+i*.0,sB+.5,.0,.1,0,.012,bk);
  // 天窓の帯と、白いはり
  B([xb-.06,z0+2.2,xb+.1,z1-1.2],3.0,3.28,wh);B([27.5,z0+2.2,xb-.12,-97.2],3.2,3.28,LC('#8b9aa1'),19);for(let z=z0+2.6;z<-97.4;z+=.62)B([27.5,z,xb-.12,z+.05],3.14,3.2,LC('#7f8b90'));
  // 緑のかべのくぼみ: 太い白い柱で区切り、中に長い木のベンチ
  const P=[-97.35,-101.1,-104.9,-108.7,-111.2];for(const u of P){const r=[27.4,u-.22,xb+.05,u+.22];sol(r);B(r,0,3.28,wh);B([r[0],r[1]-.012,r[2]+.012,r[3]+.012],0,.1,bk)}
  B([xb+.05,P[0]-.18,xb+.17,P[0]+.18],.75,1.55,LC('#c23a32'));B([xb+.17,P[0]-.14,xb+.18,P[0]+.14],.8,1.35,LC('#d9d6cd'));B([xb+.05,P[0]-.06,xb+.15,P[0]+.06],1.75,1.87,LC('#d8463a'),19);
  for(let i=0;i+1<P.length;i++){const a=P[i+1]+.22,b=P[i]-.22;for(let y=.1,k=0;y<3.15;y+=.38,k++)B([27.5,a,27.53+(k%2)*.012,b],y+.01,Math.min(y+.38,3.2),LC(gt).map(v=>v*(k%2?.93:1.04)),16);
   {const r=[27.62,a+.12,28.06,b-.12];sol(r);for(const e of[0,.15,.3])B([r[0]+e,r[1],r[0]+e+.13,r[3]],.38,.43,ben);for(const z of[r[1]+.3,r[3]-.36])B([r[0]+.05,z,r[2]-.05,z+.06],0,.38,LC('#5e3d22'))}
   if(i<2){// 丸い飾り窓 (色のかけら。図柄は作りもの)
    const m=(a+b)/2,K=['#b8402f','#c8742f','#d6ad42','#c8742f','#5a7a4c','#8c3a34','#4f6a86'];for(let v=-8;v<=8;v++)for(let u=-7;u<=7;u++){const h=Math.hypot(u/7.2,v/8.4);if(h>1)continue;const z=m+u*.075,y=2.25+v*.075,g=Math.atan2(v,u)*2.2+h*3;B([27.545,z-.038,27.56,z+.038],y-.038,y+.038,h>.87?LC('#26262a'):LC(K[(Math.floor(g)+((h*3.4)|0)*3+21)%7]).map(t=>t*(h<.4?.5:.34)),h>.87?0:19)}}}
  // 口のわき: 低いたな、ごみ箱、流し
  {const a=[q[0]+.75,z1-1.75,q[0]+1.05,z1-.8];const r=[27.5,z1-2.3,28.5,z1-1.95];sol(r);B(r,0,3.28,wh);B([27.55,z1-1.9,27.95,z1-.95],.0,.5,LC('#5c5f61'));void a}
  bin([q[2]-.55,z1-1.0,q[2]-.13,z1-.58],.72,'#9a9d9e','#b8433b');bin([q[2]-.55,z1-1.5,q[2]-.13,z1-1.08],.72,'#ddd5b8','#8d9092');
  for(let z=z0+1.6;z<z1-1;z+=3.3)tubz(30.1,z,3.02);
  // 北のはし: ピンクの床、点検口、白い流しの台、だいだいの丸いす、緑の細いわく
  B([q[0]+.1,z0+.12,q[2]-.1,z0+2.2],0,.014,pk);for(const r of[[29.4,z0+.7,30.2,z0+.72],[29.4,z0+1.48,30.2,z0+1.5],[29.4,z0+.7,29.42,z0+1.5],[30.18,z0+.7,30.2,z0+1.5]])B(r,.014,.02,al);
  {const a=[27.52,z0+.35,28.0,z0+1.75];if(free(a)){sol(a);B(a,0,.84,LC('#eeeeea'));B([a[0]-.0,a[1]-.02,a[2]+.03,a[3]+.02],.84,.88,st);for(let i=1;i<3;i++)B([a[2],a[1]+i*.46,a[2]+.006,a[1]+i*.46+.02],.06,.8,gr)}}
  const gf=LC('#4f8a34');for(const x of[q[0]+1.02,q[2]-.16])B([x,z0-.05,x+.06,z0+.05],0,3.05,gf);B([q[0]+1.02,z0-.05,q[2]-.1,z0+.05],2.98,3.05,gf);return 1}
 if(Ty=='cor'&&q[0]==28.9){// 北の棟へのつなぎ (動画と案内図): 白いかべの細いろうか。左にベージュの戸、右にごみ箱と白い台、先に銀色のつなぎ目のわく
  const bg=LC('#a8978d'),z0=q[1],z1=q[3],xl=q[0]+.1,xr=q[2]-.1,al=LC('#8f9699');strip(z0+.12,xl,xr,.34);
  for(const[x0,x1]of[[xl,xl+.09],[xr-.09,xr]])B([x0,z0+.14,x1,z0+.34],0,3.0,al);B([xl,z0+.14,xr,z0+.34],2.9,3.02,al);
  bin([xr-.44,z0+1.3,xr-.02,z0+1.72],.84,'#8795a6','#9aa3ad');bin([xr-.44,z0+.86,xr-.02,z0+1.24],.8,'#d8d3b4','#b5372f');{const a=[xr-.46,z0+.42,xr-.02,z0+.82];sol(a);B(a,0,.8,LC('#e9e8e2'));B([a[0]-.02,a[1],a[2],a[3]],.8,.84,LC('#8d8a86'))}
  {const a=-114.91,b=-113.99,X=q[0];for(const r of[[a-.07,a+.01],[b-.01,b+.07]])B([X-.14,r[0],X+.15,r[1]],0,2.4,bg);B([X-.14,a-.07,X+.15,b+.07],2.33,2.42,bg);
   const L=(x0,x1,y0,y1,c,t=.02,mt=5)=>B([X-.14-x1,a-.03-t,X-.14-x0,a-.03+t],y0,y1,c,mt);L(0,.88,.02,1.02,bg);L(0,.13,1.02,2.1,bg);L(.75,.88,1.02,2.1,bg);L(0,.88,2.1,2.32,bg);L(.13,.75,1.02,2.1,LC('#cfe0e2'),.008,10);L(.76,.84,.98,1.02,LC('#b9bcbc'),.06)}
  tubz(30.5,z0+2.3,3.02);return 1}
 if(Ty=='cor'&&q[0]==29.2){// 北の棟のまっすぐなろうか: 左はでこぼこのブロックと、トイレへの丸い口
  const x=q[0];{// 開いた防火の戸 (動画): うすい桃色の大きな板が、両がわのかべにぴったりつく。右はその先に白い短いかべ
   const pk=LC('#a99a90'),wh=LC('#e9e4d6'),dkk=LC('#26282b');B([x+.1,-119.3,x+.16,-118.12],0,2.75,pk);B([x+.1,-119.62,x+.24,-119.3],0,3.28,wh);B([x+.1,-119.63,x+.25,-119.29],0,.1,dkk);
   const w=[31.62,-119.62,31.82,-118.06];sol(w);B(w,0,3.28,wh);B([31.61,-119.63,31.83,-118.06],0,.1,dkk);B([31.56,-119.3,31.62,-118.12],0,2.75,pk);for(const X of[x+.16,31.55])B([X,-118.3,X+.01,-118.24],1.0,1.12,dkk)}
  {const a=-123.9,b=-120.1,g0=-123.45,g1=-120.7;for(const[u,v]of[[a,g0],[g1,b]]){const r=[x-.12,u,x+.12,v];sol(r);rel(r,0,3.28,'#cdbfac')}rel([x-.12,g0,x+.12,g1],2.62,3.28,'#cdbfac');for(const u of[g0,g1])B([x-.14,u-.03,x+.14,u+.03],0,1.75,st);const n=16,m=(g0+g1)/2,R=(g1-g0)/2;for(let i=0;i<n;i++){const t0=-1+2*i/n,t=t0+1/n,h=1.72+.9*Math.sqrt(1-t*t);B([x-.12,m+t0*R,x+.12,m+(t0+2/n)*R],h,2.64,LC('#cdbfac'));B([x-.14,m+t0*R,x+.14,m+(t0+2/n)*R],h-.04-(Math.abs(t)>.8?.16:0),h+.01,st)}}
  for(const u of[-126.5,-131])tubz(30.4,u,3.02);tubz(30.4,-119.6,3.02);tubz(30.4,-123.4,3.02);tubz(30.4,-136,3.02);
  bin([q[0]+.14,-124.9,q[0]+.56,-124.48],.8,'#d9d8d2','#8d9092');bin([q[2]-.56,-137.6,q[2]-.14,-137.18],.72,'#d9d8d2','#b8433b');bin([q[2]-.56,-137.05,q[2]-.14,-136.63],.72,'#ddd5b8','#c9b75a');cork(Wt,-134.6,-132.6);cork(Et,-134.6,-132.6);skirt();return 1}
 if(Ty=='cor'&&q[0]==26.4){tubz(27.8,-122,3.02);skirt();return 1}
 if(Ty=='evh'&&q[1]==-122.6){// エレベーター: 白いタイルのわき、上の濃い緑のタイル、まわりはクリーム色のでこぼこブロック、黄色の点字の板
  const z=q[1];N(q[0]+.02,32.0-.02,0,2.35,-.02,.03,LC('#e9ebe8'),15);N(33.45,q[2],0,2.35,-.02,.03,LC('#e9ebe8'),15);N(q[0]+.02,q[2],2.62,3.28,-.02,.03,LC('#3c5a4e'),15);N(q[0]+.02,q[2],2.35,2.62,-.02,.03,LC('#e9ebe8'),15);rel([q[0]+.0,q[1]+.1,q[0]+.12,q[1]+.7],0,3.28,'#cdbfac');rel([q[2]-.06,q[1]+.0,q[2]+.12,q[1]+.75],0,3.28,'#cdbfac');sol([q[2]-.06,q[1]+.0,q[2]+.12,q[1]+.75]);
  B([32.4,z+.55,33.0,z+.85],0,.008,LC('#d8b63a'));N(33.5,33.62,1.0,1.25,.03,.05,st);tube(32.7,-119.6,3.02);return 1}
 if(Ty=='cor'&&q[0]==33.8&&q[1]==-121.4){// 東の入口のホール: 目地の白いベージュのブロックに、段々のななめの帯 (緑とだいだい)
  const a=35.5,b=q[2]-.1,L=b-a,rows=10,h=.32;for(let k=0;k<rows;k++){const y=.05+k*h,t=k/(rows-1),gx=a+L*(.52-.46*t),ox=a+L*(.12+.5*t),cs=[[a,b,'#b9a98c']];for(const[u,v,cl]of cs)N(u,v,y,Math.min(y+h-.02,3.28),0,.02,LC(cl).map(e=>e*(k%2?.97:1.03)));N(gx,Math.min(gx+.62,b),y,Math.min(y+h-.02,3.28),.02,.026,LC('#42564c'));N(ox+L*.3,Math.min(ox+L*.3+.62,b),y,Math.min(y+h-.02,3.28),.026,.031,LC('#b0613c'))}N(a,b,0,3.28,-.0,.004,wh);
  // 階段の前の、うすい茶色の鉄のわく
  const bf=LC('#a08072');for(const x of[33.86,35.34])B([x-.05,q[1]-.06,x+.05,q[1]+.1],0,3.0,bf);B([33.86,q[1]-.06,35.34,q[1]+.1],2.7,3.0,bf);
  // かさ立て、赤いベンチ、けいじ板、マット
  for(const[x,cl]of[[35.6,'#3f7f5c']]){const r=[x,q[1]+.16,x+.8,q[1]+.5];if(free(r)){sol(r);for(const v of[.1,.55])for(const e of[0,.16,.31])B([r[0],r[1]+e,r[2],r[1]+e+.02],v,v+.02,LC(cl));for(const u of[r[0],r[2]-.03])for(const e of[r[1],r[3]-.03])B([u,e,u+.03,e+.03],0,.6,LC(cl));B(r,0,.04,dk)}}
  for(const x of[34.6]){const r=[x,q[3]-.62,x+1.6,q[3]-.16];if(free(r)){sol(r);B(r,.3,.42,LC('#6e2a2c'));for(const u of[r[0]+.1,r[2]-.16])B([u,r[1]+.06,u+.06,r[3]-.06],0,.3,dk)}}nb(S,34.7,37.9,1.0,2.1,'#4d8a5c',al);
  for(const x of[35.6,38.2])tube(x,-119.7,3.02);return 1}
 if(Ty=='cor'&&q[1]==-125&&q[0]==33.8)return 1;
 if(Ty=='lec'){// 105番講義室: 黄色いつやのある床、だいだい色の合板のいすの列、西に画面。奥の見えない所は想像
  const or=LC('#d39a3e'),lg=LC('#a9aeb0'),x0=q[0],z0=q[1],z1=q[3];N(x0+.1,q[2]-.1,0,.1,0,.012,bk);
  B([x0+.12,-105.4,x0+.17,-99.6],.95,2.95,wh);B([x0+.17,-105.3,x0+.18,-99.7],1.0,2.9,LC('#dfe3e6'));B([x0+.12,-109.6,x0+.16,-105.7],.85,2.1,LC('#2f4a3e'));B([x0+.12,-99.3,x0+.16,-95.4],.85,2.1,LC('#2f4a3e'));
  {const a=[x0+1.6,-98.8,x0+2.2,-97.4];sol(a);B(a,0,.95,LC('#b98a56'));B([a[0]-.03,a[1]-.03,a[2]+.03,a[3]+.03],.95,.99,LC('#8a6238'))}
  for(let i=0;i<6;i++){const x=x0+3.5+i*1.09;for(const[a,b]of[[-112.6,-107.2],[-106,-99.8],[-98.6,-93.2]]){const r=[x,a,x+.82,b];if(!free(r))continue;sol(r);B([x,a,x+.34,b],.68,.72,or);B([x+.02,a,x+.05,b],.3,.68,LC('#b98234'));for(let z=a+.05;z<b-.3;z+=.54){B([x+.44,z,x+.8,z+.46],.4,.44,or);B([x+.78,z,x+.82,z+.46],.5,.86,or)}for(let z=a+.1;z<b;z+=1.62)for(const e of[.12,.6])B([x+e,z,x+e+.05,z+.05],0,.68-(e>.3)*.28,lg)}}
  for(let x=x0+2.4;x<q[2]-1;x+=2.8)for(let z=z0+2;z<z1-1;z+=3.6)B([x-.15,z-.62,x+.15,z+.62],3.85,3.9,lamp,19);return 1}
 if(Ty=='comg'){// ガラスの奥のコモンズ: 白い机といす。白板は無地
  const lg2=LC('#b9bdbf'),cs=[LC('#e9e9e6'),LC('#8fb08a'),LC('#d9a55a')];Et(q[1]+1.2,q[3]-1.2,.95,2.15,0,.05,wh,14);
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){const x=q[0]+2.6+i*3.5,z=q[1]+2+j*3.35,a=[x,z,x+1.7,z+.8];if(!free(a,.2))continue;sol(a);B(a,.68,.72,wh);for(const u of[.06,1.6])for(const v of[.06,.7])B([x+u,z+v,x+u+.04,z+v+.04],0,.68,lg2);for(const u of[.42,1.28]){chair(x+u,z-.32,0,-1,cs[(i+j)%3]);chair(x+u,z+1.12,0,1,cs[(i+j)%3])}}
  for(let x=q[0]+2;x<q[2]-1;x+=3)for(let z=q[1]+2;z<q[3]-1;z+=3)tube(x,z,3.02);return 1}
 return 0}

// ---------- 全学共通教育の家具 (写真から。並びの細かい所は想像) ----------
// 地域科学部のホールとろうか (動画の色と並び。貼り紙や画面の中身は入れない)
function regFurn(c,G,f,o){const{q,w,d,B,C,sol,free,skirt,down,cork,gr,wh,lamp}=o,Ty=c.t,H=(a,...r)=>B(a,...r);
 const ma=LC('#d6d3c9'),jo=LC('#b7b3a8'),ds=LC('#5d6467'),wp=LC('#f1f0eb'),pu=LC('#aaa9c4'),pe=LC('#ddc3b2'),sb=LC('#a7bcc6'),dk=LC('#1f2022'),al=LC('#b9bebe'),mt=LC('#3a3b3f'),wt=LC('#f0efea');
 const disc=(x,z,r,y0,y1,col,m)=>{B([x-r,z-r*.42,x+r,z+r*.42],y0,y1,col,m);B([x-r*.42,z-r,x+r*.42,z+r],y0,y1,col,m);B([x-r*.76,z-r*.76,x+r*.76,z+r*.76],y0,y1,col,m)};
 // 大理石の壁: 大きな板の目地
 const marble=(x0,z,x1,s,y1=3.3)=>{const a=Math.min(z,z+s*.05),b=Math.max(z,z+s*.05);B([x0,a,x1,b],0,y1,ma);const e=[Math.min(z+s*.05,z+s*.054),Math.max(z+s*.05,z+s*.054)];for(let y=.82;y<y1-.1;y+=.82)B([x0,e[0],x1,e[1]],y-.005,y+.005,jo);for(let x=x0+1.05;x<x1-.2;x+=1.05)B([x-.005,e[0],x+.005,e[1]],0,y1,jo)};
 if(Ty=='ps'){sol([...q]);return 1}if(Ty=='ev'||Ty=='atr')return 1;
 if(Ty=='lock'){// 開いた戸の中: うすいクリーム色と緑のロッカーが背中合わせに並ぶ (奥は想像)
  for(const x of[-11.1,-9.0,-6.9])for(const z of[-88.4,-86.7]){const a=[x,z,x+.9,z+(z<-88?1.25:1.7)];if(x<-10&&z>-87)a[3]=-86.1;sol(a);B(a,0,1.9,LC('#c9c3a8'));B([a[0]-.012,a[1]+.03,a[0],a[3]-.03],.08,1.84,LC('#5f7f6c'));for(let v=a[1]+.32;v<a[3]-.1;v+=.32)B([a[0]-.016,v-.006,a[0],v+.006],.08,1.84,dk);for(const yy of[.66,1.26])B([a[0]-.016,a[1],a[0],a[3]],yy-.006,yy+.006,dk)}
  const dw=LC('#6f6d69');B([q[0]+.1,q[1]+.1,q[2]-.1,q[1]+.13],0,3.3,dw);B([q[0]+.1,q[3]-.13,q[2]-.1,q[3]-.1],0,3.3,dw);B([q[2]-.16,q[1]+.1,q[2]-.1,q[3]-.1],0,3.3,dw);B([q[0]+.1,q[1]+.1,q[0]+.13,-84.86],0,3.3,dw);B([q[0]+.1,-83.74,q[0]+.13,q[3]-.1],0,3.3,dw);
  for(const z of[-87.6,-85.6])B([q[2]-.18,z,q[2]-.16,z+1.7],1.2,2.4,LC('#a9b6c9'));return 1}
 if(f){skirt();down(2.4);if(Ty=='cor'&&d>20)cork(2);return 1}
 if(Ty=='stair'){skirt();const x=-10.24;// 階段の下の物入れのくらい戸、南の壁の白い両開きの点検口、木の手すり
  B([x,-82.36,x+.05,-81.42],0,3.3,wt);B([x-.01,-82.2,x+.0,-81.5],0,2.05,LC('#17181a'));for(const z of[-82.24,-81.5])B([x-.03,z,x,z+.04],0,2.09,LC('#8c8f8e'));B([x-.03,-82.24,x,-81.46],2.05,2.09,LC('#8c8f8e'));
  B([-12.2,-78.985,-10.5,-78.96],.12,2.35,LC('#e4e2da'));for(const u of[-12.2,-11.35,-10.5])B([u-.006,-78.99,u+.006,-78.98],.12,2.35,LC('#a9a79f'));for(const u of[-11.45,-11.27])B([u,-79.0,u+.03,-78.985],1.0,1.12,gr);
  B([-12.4,-82.4,-10.35,-82.36],.85,.92,LC('#a8773f'));disc(-11.4,-80.7,.09,3.24,3.29,lamp,19);return 1}
 if(Ty=='cor'&&q[1]<-100){// ろうか: うす桃色の床と、東がわの青むらさきの帯
  skirt();B([-13.5,-109.4,-12.6,-78.2],0,.006,pu);
  for(let z=-107;z<-79;z+=2.6)disc(-14.2,z,.09,3.24,3.29,lamp,19);
  // ホールとの天井のさかい: 金色っぽい細い格子
  B([-15.98,-83.2,-15.62,-78.3],3.22,3.32,LC('#8b7a45'));for(let z=-83.1;z<-78.4;z+=.16)B([-15.96,z,-15.64,z+.03],3.205,3.225,LC('#4e4526'));
  // 西の壁: エレベーターの角の大理石と、青いけいじ板
  B([-15.9,-85.1,-15.75,-83.1],0,3.3,ma);for(let y=.82;y<3.2;y+=.82)B([-15.75,-85.1,-15.746,-83.1],y-.005,y+.005,jo);
  B([-15.8,-87.3,-15.74,-85.5],.95,2.1,al);B([-15.74,-87.24,-15.735,-85.56],1.0,2.05,LC('#5478b8'));for(let i=0;i<8;i++)B([-15.735,-87.14+(i%4)*.4,-15.73,-86.86+(i%4)*.4],1.1+(i>>2)*.46,1.42+(i>>2)*.46,[wp,LC('#dfe7ee'),LC('#efe9d6')][i%3]);
  // 東の壁: 天井からさがる画面 (何も映さない)、板2枚、白い2段の台
  B([-12.95,-83.72,-12.86,-82.62],2.18,2.86,dk);B([-12.96,-83.68,-12.95,-82.66],2.22,2.82,LC('#b4b1e6'));B([-12.86,-83.25,-12.6,-83.1],2.45,2.6,dk);
  for(const[z,cols]of[[-86.65,['#3e6bb0','#e8e6cf','#3e6bb0']],[-87.8,['#e6e7bf','#6faa57','#e6e7bf']]]){B([-12.66,z,-12.6,z+1.05],1.0,2.12,LC('#9da3a4'));B([-12.665,z+.05,-12.66,z+1.0],1.05,2.07,LC('#e8e6cf'));for(let i=0;i<3;i++){const zz=z+.12+i*.29;B([-12.67,zz,-12.665,zz+.22],1.2+(i&1)*.12,1.9,LC(cols[i]))}}
  {const a=[-13.15,-89.0,-12.68,-88.05];sol(a);for(const y of[.28,.78])B(a,y,y+.03,wp);for(const x of[a[0],a[2]-.03])for(const z of[a[1],a[3]-.03])B([x,z,x+.03,z+.03],0,.86,wp)}
  // 灰色の鉄の両開き戸 (開いた口の両わき) と、ろうかの奥の明るいガラス戸
  for(const z of[-83.66,-84.94])B([-12.64,z-.03,-12.36,z+.03],0,2.95,al);B([-12.62,-85.0,-12.38,-83.6],2.24,2.32,al);B([-12.6,-84.92,-12.4,-83.68],2.32,2.88,LC('#3a4146'));B([-12.62,-85.0,-12.38,-83.6],2.88,2.95,al);
  B([-12.35,-84.98,-11.3,-84.94],0,2.2,LC('#6b655e'));
  return 1}
 if(Ty=='cor'){// 地域科学部と全共をつなぐ窓のろうか: 東が窓、床は青い帯とベージュ。両はしの口は水色がかった灰色のわくと、床の金属の細い段
  B([-13.55,q[1]+.4,-12.5,q[3]-.1],0,.006,pu);for(const z of[q[1]+.02,q[3]-.5]){B([q[0]+.1,z,q[2]-.1,z+.42],0,.012,LC('#4e5a60'));for(let i=0;i<5;i++)B([q[0]+.1,z+.03+i*.08,q[2]-.1,z+.07+i*.08],.012,.02,LC('#8494a0'))}
  for(const x of[q[0]+.1,q[2]-.32])B([x,q[1]-.1,x+.22,q[1]+.5],0,3.3,sb);B([q[0]+.1,q[1]-.1,q[2]-.1,q[1]+.5],2.72,3.3,sb);
  // 東の窓の列と、キャスターつきの白板。西はキャスターつきのけいじ板
  for(let z=q[1]+1.0;z<q[3]-1;z+=1.18){B([q[2]-.16,z,q[2]-.1,z+1.08],.9,2.9,LC('#cfe0ea'),5);B([q[2]-.2,z-.06,q[2]-.1,z],.0,3.3,LC('#8b9499'))}B([q[2]-.2,q[1]+.9,q[2]-.1,q[3]-.9],.0,.9,wt);B([q[2]-.24,q[1]+.9,q[2]-.1,q[3]-.9],.88,.93,al);B([q[2]-.2,q[1]+.9,q[2]-.1,q[3]-.9],2.0,2.06,LC('#8b9499'));
  B([q[0]+.1,q[1]+.9,q[0]+.2,q[3]-.9],0,.9,wt);B([q[0]+.1,q[1]+.9,q[0]+.24,q[3]-.9],.88,.93,al);for(let z=q[1]+.94;z<q[3]-.9;z+=1.18)B([q[0]+.1,z,q[0]+.2,z+.06],0,3.3,LC('#8b9499'));for(const y of[2.0,3.1])B([q[0]+.1,q[1]+.9,q[0]+.18,q[3]-.9],y,y+.06,LC('#8b9499'));
  const bd=(x,z0,z1,col,s)=>{const a=[x-.24,z0,x+.24,z1];sol(a);B([x-.02,z0+.03,x+.02,z1-.03],.72,1.86,col,col==wp?14:0);for(const z of[z0+.03,z1-.06]){B([x-.02,z,x+.02,z+.03],.08,1.9,al);B([x-.24,z,x+.24,z+.03],.06,.1,al)}B([x-.025,z0+.03,x+.025,z1-.03],1.86,1.9,al);B([x-.025,z0+.03,x+.025,z1-.03],.7,.74,al)};
  for(const z of[-76.2,-74.2,-72.2])bd(q[2]-.55,z,z+1.6,wp);for(const z of[-75.2,-72.6]){bd(q[0]+.5,z,z+1.7,LC('#a9b7b0'));for(let i=0;i<6;i++)B([q[0]+.52,z+.16+(i%3)*.5,q[0]+.526,z+.5+(i%3)*.5],.85+(i>>1&1)*.5,1.25+(i>>1&1)*.5,[wp,LC('#cfe0e8'),LC('#efe2c4')][i%3])}
  for(let z=q[1]+1.6;z<q[3]-.6;z+=2.3)disc((q[0]+q[2])/2,z,.09,3.24,3.29,lamp,19);return 1}
 // --- 1階ホール ---
 // 北の大理石の壁とエレベーター、青い3人がけのいす
 marble(q[0]+.1,q[1]+.1,-18.72,1);marble(-17.08,q[1]+.1,q[2],1);B([-18.8,q[1]+.1,-17.0,q[1]+.15],2.3,3.3,ma);
 // 床: 黒いマットのまわりの白い大理石、ろうか側の桃色
 const mw=LC('#d9dad8'),ml=LC('#a8abab');B([-20.9,q[1]+.1,-15.9,-81.75],0,.008,mw);B([-16.9,-81.75,-15.9,-80.9],0,.008,mw);for(let x=-20.3;x<-16;x+=.62)B([x-.004,q[1]+.1,x+.004,-81.75],.008,.01,ml);for(const z of[-82.45,-81.77])B([-20.9,z-.004,-15.9,z+.004],.008,.01,ml);
 B([-16.35,-80.9,-15.9,-78.3],0,.008,pe);for(const x of[-20.4,-18.4])B([x-.006,-81.7,x+.006,-78.4],0,.004,LC('#232426'));for(let x=q[0]+.2;x<-16.4;x+=.22)B([x,-81.7,x+.02,-78.35],0,.003,LC('#4b4c50'));
 {const a=[-20.75,q[1]+.24,-19.0,q[1]+.8],bl=LC('#2c3868');sol(a);for(let i=0;i<3;i++){const x=a[0]+.02+i*.575;B([x,a[1]+.06,x+.56,a[3]],.3,.44,bl);B([x,a[1],x+.56,a[1]+.12],.44,.82,bl)}B([a[0],a[1]+.08,a[2],a[3]-.04],.25,.3,dk);for(const x of[a[0]+.06,a[2]-.16])B([x,a[1]+.08,x+.1,a[3]-.06],0,.27,LC('#cf9b57'))}
 // 天井: 白い細いひだ、4つずつの丸い灯り
 for(let z=q[1]+.2;z<-81;z+=.17)B([q[0]+.1,z,q[2]-.05,z+.035],3.272,3.3,LC('#aaa9a4'));for(const x of[-21.2,-19.3,-17.3])for(const[e,g]of[[-.22,-.2],[.22,-.2],[-.22,.22],[.22,.22]])disc(x+e,-82.1+g,.085,3.24,3.268,lamp,19);
 // 吹き抜け: 白いふちと、まわりのガラスの手すり (白い点の帯)
 const x1=-17,z0=-80.9,ge=LC('#dfe6e6');for(const a of[[q[0],z0-.02,x1+.1,z0+.16],[x1-.16,z0,x1+.1,q[3]]]){B(a,3.24,3.9,wt);const h=a[2]-a[0]>1,g=h?[a[0],a[1]+.05,a[2],a[1]+.07]:[a[0]+.05,a[1],a[0]+.07,a[3]];B([g[0]-(h?0:.02),g[1]-(h?.02:0),g[2]+(h?0:.02),g[3]+(h?.02:0)],4.86,4.92,al);B(g,3.9,4.86,LC('#a9c2c8'),5);const n=Math.round((h?a[2]-a[0]:a[3]-a[1])/.22);for(let i=0;i<n;i++)for(const y of[4.1,4.32,4.54]){const u=(h?a[0]:a[1])+.11+i*.22;B(h?[u-.045,a[1]+.03,u+.045,a[1]+.09]:[a[0]+.03,u-.045,a[0]+.09,u+.045],y-.045,y+.045,ge)}}
 // 南のガラス: 大理石の柱、柱のうしろの黒い植えばこ、縦のわく
 {const a=[-16.75,q[3]-.62,-15.95,q[3]-.1];sol(a);B(a,0,3.3,ma);B([a[0],a[1]-.004,a[2],a[1]],.82,.83,jo);B([a[0],a[1]-.004,a[2],a[1]],1.64,1.65,jo);B([a[0],a[1]-.004,a[2],a[1]],2.46,2.47,jo);B([-16.4,a[1]-.01,-16.15,a[1]],1.5,1.68,LC('#bfe0dd'))}
 for(const x of[-22.0,-21.36,-20.78,-18.48,-17.9,-17.32,-16.75]){B([x-.035,q[3]-.24,x+.035,q[3]-.1],.0,7.1,al)}for(const y of[2.35,3.3,4.6,5.9])B([q[0]+.1,q[3]-.2,-16.75,q[3]-.12],y-.03,y+.03,al);
 {const a=[-21.75,-79.6,-21.05,-78.9];sol(a);B([-21.62,-79.45,-21.2,-79.05],0,3.25,ma);B(a,0,.36,dk);B([a[0]+.05,a[1]+.05,a[2]-.05,a[3]-.05],.36,.4,LC('#4b4436'))}
 // 西のはしのガラス戸 (いつも閉まっている)
 for(const z of[-82.95,-81.0,-78.45])B([q[0]+.05,z-.05,q[0]+.2,z+.05],0,3.3,al);for(const y of[.06,2.25,3.12])B([q[0]+.08,-82.95,q[0]+.16,-78.45],y-.05,y+.05,al);B([q[0]+.08,-81.99,q[0]+.16,-81.93],0,2.25,al);
 // 分別のごみ箱5つ (白い箱に、赤、青、黄、白、黒のふた) と、小さい足ふみのごみ箱
 ['#c33a3a','#3c5fa8','#e2c23c','#e9e8e3','#2b2c2e'].forEach((k,i)=>{const x=-16.88-(i+1)*.31;const a=[x,q[3]-.72,x+.3,q[3]-.27];B(a,0,.78,wp);B([a[0]-.005,a[1]-.01,a[2]+.005,a[3]],.78,.88,LC(k));B([a[0]+.06,a[1]+.08,a[2]-.06,a[3]-.1],.88,.885,dk)});sol([-18.43,q[3]-.74,-16.88,q[3]-.25]);
 {const a=[-16.55,q[3]-.98,-16.2,q[3]-.66];sol(a);B(a,0,.62,wp);B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],.62,.68,wp);B([a[0]+.08,a[1]-.05,a[2]-.08,a[1]],.02,.05,gr)}
 return 1}
function genFurn(c,G,f,o){const{q,w,d,X,U,V,T,B,C,sol,free,wallAt,chair,table,rows,board,L,skirt,rack,wb,hyd,bins,gr,dk,wh,lamp}=o,Ty=c.t,y=f*FH,tw=G.b.tw(c),st=LC('#a9adaf'),bench=(a,col)=>{if(!free(a))return;sol(a);const h=a[2]-a[0]>a[3]-a[1];B(a,.36,.46,col);for(const t of[.08,.9])B(h?[a[0]+(a[2]-a[0])*t,a[1]+.04,a[0]+(a[2]-a[0])*t+.04,a[3]-.04]:[a[0]+.04,a[1]+(a[3]-a[1])*t,a[2]-.04,a[1]+(a[3]-a[1])*t+.04],0,.36,dk)};
 const sign=(x,z,nx,nz,yy,t,s,k=5)=>{const p=rotA(x,z,G.a),n=rotA(nx,nz,G.a);G.plate.push([p[0],y+yy,p[1],Math.atan2(n[0],n[1]),t,k,G.i,s])};
 // 緑のけいじ板: 白いわく、オレンジ色の札、無地の紙 (中身は写さない)。k: 0 x小 1 z小 2 x大 3 z大
 const green=(k,u0,u1)=>{const g=k<2?1:-1,h=k&1,R=(a,b,t0,t1)=>{const p=q[k]+Math.min(t0*g,t1*g),r=q[k]+Math.max(t0*g,t1*g);return h?[a,p,b,r]:[p,a,r,b]};B(R(u0,u1,.1,.17),.95,2.15,wh);B(R(u0+.06,u1-.06,.17,.18),1.0,2.1,LC('#3f8f62'));B(R((u0+u1)/2-.5,(u0+u1)/2+.5,.1,.16),2.22,2.38,LC('#d9682f'));for(let i=0,u=u0+.2;u<u1-.4;i++,u+=.38)B(R(u,u+.26,.18,.186),1.08+(i*7%3)*.2,1.42+(i*7%3)*.2,[wh,LC('#e7d9a8'),LC('#c9dbe6'),LC('#e6c6bf'),wh][i*3%5])};
 const pipes=(x0,x1,z0,z1)=>{for(const[t,r,yy,cl]of[[.18,.16,2.95,'#d9d8d2'],[.36,.05,3.05,'#c4c2bb'],[.62,.05,3.08,'#c4c2bb'],[.8,.11,2.98,'#d9d8d2']]){const x=x0+(x1-x0)*t;B([x-r,z0,x+r,z1],yy-r,yy+r,LC(cl))}for(let z=z0+1;z<z1-.5;z+=2.4)B([x0+.1,z,x1-.1,z+.05],3.12,3.17,gr);const x=x0+(x1-x0)*.5;for(const e of[-.17,.15])B([x+e,z0+.1,x+e+.03,z1-.1],2.72,2.8,dk);for(let z=z0+.4;z<z1-.4;z+=.9)B([x-.17,z,x+.18,z+.04],2.72,2.75,dk)};
 if(Ty=='ps'){sol([...q]);return 1}
 if(!f){const r=genOne(c,G,o,green);if(r)return r}
 if(!f&&Ty=='pass')return genPass(c,G,o);
 if(!f&&q[0]>69&&Ty!='store'&&!(Ty=='wc'&&c.n!=' '))return genEast(c,G,o);
 if(Ty=='ev')return 1;
 if(Ty=='stair'){skirt();return 1}
 if(Ty=='wc'){// 個室は西のはし。丸い鏡の手洗い
  if(q[0]==77&&w>3.2&&d>4){const pc=LC('#efeee9'),a=[q[2]-1.5,q[1]+.12,q[2]-.12,q[3]-.12];sol(a);B(a,0,2.1,pc);const n=4,l=(a[3]-a[1])/n;for(let i=0;i<n;i++){B([a[0]-.02,a[1]+i*l+.14,a[0],a[1]+i*l+l-.14],.1,2.0,LC('#e4e2da'));B([a[0]-.03,a[1]+i*l-.02,a[0],a[1]+i*l+.02],0,2.1,gr)}
   for(let i=0;i<2;i++){const b=[q[0]+.35+i*.85,q[1]+.1,q[0]+.77+i*.85,q[1]+.4];sol(b);B(b,.35,1.25,wh)}const b=[q[0]+.12,-69.6,q[0]+.55,-68.2];sol(b);B(b,.72,.8,wh);B([q[0]+.11,-69.5,q[0]+.13,-68.3],1.1,1.8,LC('#bcd0da'));return 1}
  const pc=LC('#efeee9'),a=[q[0]+.12,q[1]+.12,q[0]+1.5,q[3]-.12];if(w<3.2){const b=[q[0]+.3,q[1]+.5,q[0]+.95,q[1]+.95];if(free(b)){sol(b);B(b,0,.42,wh);B([b[0]-.15,b[1]+.02,b[0],b[3]-.02],0,.85,wh)}return 1}
  sol(a);B(a,0,2.1,pc);const n=Math.max(2,Math.floor((a[3]-a[1])/1.0)),l=(a[3]-a[1])/n;for(let i=0;i<n;i++){B([a[2],a[1]+i*l+.14,a[2]+.02,a[1]+i*l+l-.14],.1,2.0,LC('#e4e2da'));B([a[2],a[1]+i*l-.02,a[2]+.03,a[1]+i*l+.02],0,2.1,gr)}
  if(/男/.test(c.n))for(let i=0;i<3;i++){const b=[a[2]+.4+i*.85,q[1]+.1,a[2]+.82+i*.85,q[1]+.4];if(free(b)){sol(b);B(b,.35,1.25,wh)}}
  for(const x of[a[2]+.25,a[2]+1.5]){const b=[x,q[3]-.6,x+1.05,q[3]-.12];if(!free(b))continue;sol(b);B(b,.72,.8,wh);B([b[0],b[3]-.04,b[2],b[3]+.005],1.0,1.05,wh);const m=x+.52,z=b[3];for(const[p,v]of[[.3,.13],[.24,.24],[.13,.3]])B([m-p,z-.02,m+p,z+.012],1.45-v,1.45+v,LC('#bcd0da'));B([b[0]-.06,b[1]-.05,b[0]-.02,b[3]],0,2.6,st);break}return 1}
 if(tw&&(Ty=='cor'||Ty=='evh')){skirt();rack();if(w>20){wb(2);o.cork(2);hyd()}return 1}
 if(Ty=='cor'||Ty=='evh'){const hub=q[1]>-73&&q[2]<32,N=q[3]<-91;
  skirt();
  if(N&&!f){pipes(q[0],q[2],q[1]+.2,q[3]-.2);for(let z=q[1]+2;z<q[3]-1.5;z+=4)B([q[0]+w*.46,z,q[0]+w*.54,z+1.25],2.62,2.68,lamp,19);if(q[1]<-113)B([q[0]+1,q[1]+1,q[2]-1,q[3]-.9],0,.02,LC('#3f6a4a'));return 1}
  if(q[0]==28.6&&q[3]>-73){// 21〜24番教室の側: 天井の板がなく、管と配線が見える。はしに防火シャッターの柱
   if(f)pipes(q[0],q[2],q[1]+.2,q[3]-.2);for(let z=q[1]+2;z<q[3]-1.5;z+=4)B([q[0]+w*.46,z,q[0]+w*.54,z+1.25],f?2.62:3.18,f?2.68:3.25,lamp,19);
   for(const x of[q[0]+.1,q[2]-.24])B([x,q[3]-.3,x+.14,q[3]+.12],0,3.2,st);B([q[0]+.1,q[3]-.05,q[2]-.1,q[3]+.05],0,.012,dk);
   for(const z of[q[1]+8.1,q[1]+16.6]){bench([q[2]-.55,z,q[2]-.13,z+1.5],LC('#26282b'))}return 1}
  if(w>30){// 25〜28番教室の側: 白い天井の板、教室の上の横長の窓、窓がわの柱と茶色いベンチ
   for(let x=q[0]+1.2;x<q[2]-2.2;x+=2.05)if(!c.dr.some(v=>!v.ax&&Math.abs(v.u-x-.95)<1.15&&v.c>q[3]-.2)){B([x,q[3]-.13,x+1.9,q[3]-.095],2.45,3.05,LC('#4b3a2d'));B([x+.07,q[3]-.14,x+1.83,q[3]-.13],2.52,2.98,LC('#8fa3a8'))}
   for(let x=q[0]+3.4,i=0;x<q[2]-1.5;x+=3.6,i++){const a=[x,q[1]+.12,x+.45,q[1]+.52];if(free(a)){sol(a);B(a,0,3.28,LC('#ece7da'));B([a[0]-.01,a[1],a[2]+.01,a[3]+.01],0,.1,LC('#55585c'))}if(i%2==0)bench([x+.95,q[1]+.16,x+2.65,q[1]+.56],LC(i%4?'#26282b':'#6b2f2b'))}
   for(let x=q[0]+2;x<q[2]-1.6;x+=4)B([x,(q[1]+q[3])/2-.07,x+1.25,(q[1]+q[3])/2+.07],3.18,3.25,lamp,19);
   for(const z of[q[1]+.1,q[3]-.24])B([q[0]+.02,z,q[0]+.4,z+.14],0,3.2,st);B([q[0]-.05,q[1]+.1,q[0]+.05,q[3]-.1],0,.012,dk);return 1}
  // まん中のホールなど: 白い板の天井。教室の方向の札 (白い板と赤いしるし)
  for(let x=q[0]+1.4;x<q[2]-1;x+=4)B([x,(q[1]+q[3])/2-.07,x+1.25,(q[1]+q[3])/2+.07],3.18,3.25,lamp,19);
  if(f&&f<4&&Ty=='evh'&&q[1]<-68)hyd();
  if(f&&f<4&&hub&&q[0]==29.3){const n=f+1,z=q[1]+.13;B([q[2]-.13,-72.5,q[2]-.1,-72.1],0,3.2,st);
   for(const[zz,t]of[[-69.35,n+'5番教室から先']]){B([q[2]-.13,zz-.36,q[2]-.1,zz+.36],1.45,1.85,wh);B([q[2]-.14,zz-.22,q[2]-.13,zz+.22],1.5,1.56,C.red);sign(q[2]-.145,zz,-1,0,1.7,t,.7)}}
  if(q[1]>-62&&f&&q[2]==31.8){const cr=LC('#e9e5da'),z=q[3];for(const[a,b2,y0,y1]of[[q[0],20.7,0,3.3],[29.1,q[2],0,3.3],[20.7,29.1,0,1.15],[20.7,29.1,2.65,3.3]])B([a,z-.035,b2,z],y0,y1,cr);B([q[0],z-.05,q[2],z-.035],0,.1,LC('#55585c'));hyd()}else if(q[1]>-62&&f){wb(1);hyd()}
  return 1}
 if(Ty=='class'&&!tw){const big=/10[67]番/.test(c.n)||q[3]<-91&&q[0]<17;if(big||U>14){// 103番教室など: 白い長机、黒いいす、つり下げの画面
   board(14);rows(3.3,2.2,LC('#ecebe6'),LC('#2c2e31'),0);for(const v of[V*.28,V*.72]){const u=U*.5;B(T(u-.05,v-.5,u+.03,v+.5),2.35,2.95,C.black);B(T(u+(o.flip?-.055:.03),v-.46,u+(o.flip?-.05:.035),v+.46),2.39,2.91,LC('#9fb6c4'));B(T(u-.03,v-.03,u+.01,v+.03),2.95,3.25,gr)}return 1}
  // 木目の1人用の机。2つずつならべて、間は人が通れる広さ
  board(7);const p=T(1.35,V/2-.55,1.9,V/2+.55);if(free(p)){sol(p);B(p,0,.92,LC('#c49a66'));B(T(1.3,V/2-.6,1.95,V/2+.6),.92,.96,LC('#d9b679'))}
  const top=LC('#d9b679'),ch=LC('#c9793a'),nb=Math.max(1,Math.floor((V-1.2)/2.54)),pw=1.34,ga=(V-nb*pw)/(nb+1),dir=o.flip?-1:1;
  for(let u=3.2;u+.98<U-1.3;u+=2.15)for(let b=0;b<nb;b++){const v0=ga+b*(pw+ga),a=T(u,v0,u+.98,v0+pw);if(!free(a))continue;sol(a);for(const v of[v0,v0+.69]){B(T(u,v,u+.45,v+.65),.68,.72,top);B(T(u+.04,v+.05,u+.41,v+.6),.54,.57,st);for(const e of[.03,.59])B(T(u+.05,v+e,u+.4,v+e+.03),0,.68,st);const m=T(u+.74,v+.325,u+.74,v+.325);chair(m[0],m[1],X?dir:0,X?0:dir,ch)}}
  return 1}
 return 0}

// ---------- 全共1階の、棟の下の通り抜け (動画)。戸のうら、映らない所の物は想像 ----------
function genPass(c,G,o){const{q,w,d,B,sol,free,skirt,gr,dk,wh,lamp,L}=o,ww=LC('#e9e7e1'),cn=LC('#b3afa6'),pk=LC('#bdb9af'),pi=LC('#d2d3d1'),yl=LC('#6b5c34'),gn=LC('#235a30'),tr=(z,x0,x1,y=2.5)=>{for(const e of[0,.5])B([x0,z+e,x1,z+e+.03],y,y+.09,dk);for(let x=x0+.2;x<x1;x+=.45)B([x,z,x+.03,z+.53],y+.01,y+.04,dk)},
  pip=(x0,x1,y)=>{[[-60.95,.12],[-61.3,.12],[-61.68,.09]].forEach(([z,r])=>{for(const k of[0,1])B([x0,z-(k?r*.72:r),x1,z+(k?r*.72:r)],y-(k?r:r*.72),y+(k?r:r*.72),pi)})},pil=(x0,z0,x1,z1,h=2.87)=>{const a=[x0,z0,x1,z1];sol(a);B(a,0,h,ww);B([x0-.006,z0-.006,x1+.006,z1+.006],0,.09,LC('#6d625a'))},lp=(x,z,y,h)=>B(h?[x-.07,z-.62,x+.07,z+.62]:[x-.62,z-.07,x+.62,z+.07],y,y+.07,lamp,19);
 if(q[0]<50){// 柱だけの広い所: 南の半分は緑にぬった床とオレンジの線、北の半分に丸いテーブルといす
  const gf=LC('#6fae84'),og=LC('#d98a55'),z0=-66,z1=-58.7,x0=43.6,x1=60.2;{const k=L.length;B([x0,z0,x1,z1],0,.012,gf,21);for(const i of[8,9,10])L[k+i]+=8}
  for(const a of[[x0,z0,x1,z0+.16],[x0,z1-.16,x1,z1],[x0,z0,x0+.16,z1],[x1-.16,z0,x1,z1]])B(a,.012,.017,og);
  const N=L.length;for(let x=46;x<59.5;x+=2.7){const k=L.length;B([x-.08,z0+.1,x+.08,z1-.1],.012,.016,og);L[k+3]+=.5}
  for(let x=46;x<60;x+=2.7)B([x-.8,(z0+z1)/2-.08,x+.1,(z0+z1)/2+.08],.012,.0165,og);
  tr(-60.4,43.2,61.95,3.17);pip(43.2,61.95,3.35);for(let x=45.5;x<61;x+=4.4)B([x-.2,q[1]+.1,x+.2,q[3]-.1],3.42,3.6,cn);B([43,-62.85,61.9,-62.45],3.2,3.6,cn);for(const x of[48,53,58])for(const z of[-69.8,-65])lp(x,z,3.2,0);
  const cone=(x,z,k)=>{const a=[x-.17,z-.17,x+.17,z+.17];sol(a);B(a,0,.04,LC(k));for(let i=0;i<6;i++){const r=.12-i*.017;B([x-r,z-r,x+r,z+r],.04+i*.1,.14+i*.1,i==3&&k!='#e0b429'?wh:LC(k))}};
  cone(60.1,-66.5,'#e0b429');cone(58.4,-66.6,'#e0b429');for(let i=0;i<8;i++)B([58.5+i*.19,-66.58,58.69+i*.19,-66.54],.6,.64,i%2?dk:LC('#e0b429'));cone(56.2,-66.6,'#d2383a');cone(54.4,-66.5,'#d2383a');cone(51.6,-66.6,'#d2383a');cone(47.8,-66.5,'#d2383a');
  const tb=(x,z)=>{const a=[x-.8,z-.75,x+.8,z+.75];if(!free(a))return;sol(a);const t=LC('#5a4740'),m=LC('#3d3a39');B([x-.72,z-.36,x+.72,z+.36],.70,.74,t);for(const e of[-.72,.48])B([x-.72,z+e,x+.72,z+e+.24],.41,.45,t);for(const e of[-.5,.5]){B([x+e-.02,z-.6,x+e+.02,z+.6],.36,.41,m);B([x+e-.02,z-.03,x+e+.02,z+.03],0,.7,m);B([x+e-.02,z-.45,x+e+.02,z-.4],0,.4,m);B([x+e-.02,z+.4,x+e+.02,z+.45],0,.4,m)}};
  for(const[x,z]of[[59,-69.2],[55.7,-69],[52.5,-69.3],[49.2,-68.9]])tb(x,z);
  // 段のわきの、字のない白い立て看板
  {const a=[60.6,-67.6,61.1,-67.0];sol(a);B([60.62,-67.55,60.66,-67.05],.05,.95,wh);B([61.04,-67.55,61.08,-67.05],.05,.95,wh);B([60.62,-67.5,61.08,-67.1],.92,.96,wh)}
  return 1}
 if(q[2]==67&&q[3]<-66){// 北西のくぼみ: 緑のけいじ板2つ、白い両開きの戸(閉)、白いベンチとごみ箱、オレンジ色の戸
  const z=q[1]+.1,W=(x0,x1,y0,y1,k,t=.03)=>B([x0,z,x1,z+t],y0,y1,k),w2=LC('#f1f0ec');B([q[0],z,q[2],z+.02],0,2.87,ww);
  for(const[a,b]of[[63.1,64.2],[66.05,66.85]]){W(a,b,1.0,2.0,w2,.05);W(a+.04,b-.04,1.04,1.96,LC('#23885a'),.055);W(a+.15,a+.4,1.4,1.75,w2,.06)}
  W(64.45,65.85,0,2.75,LC('#d8d6cf'),.05);W(64.52,65.14,.02,2.05,w2,.065);W(65.16,65.78,.02,2.05,w2,.065);for(const x of[64.62,65.28])W(x,x+.4,1.15,1.85,LC('#7f8d90'),.07);W(64.52,65.78,2.15,2.68,LC('#55626a'),.06);
  B([64.1,z+.1,66.2,z+1.5],0,.016,LC('#6b6f72'));
  const O=LC('#d99a2c');B([q[0]+.1,-71.0,q[0]+.16,-69.6],0,2.1,O);B([q[0]+.16,-70.8,q[0]+.17,-69.8],.3,1.9,LC('#c98a22'));B([q[0]+.1,-69.5,q[0]+.13,-66.5],0,2.4,LC('#cfcac0'),11);
  ['#c33a3a','#e8e7e2','#3f6fae','#e8e7e2'].forEach((k,i)=>{const a=[q[0]+.55+i*.46,z+.02,q[0]+.98+i*.46,z+.5];sol(a);B(a,0,.78,LC('#e4e0d4'));B([a[0],a[1],a[2],a[3]-.06],.78,.9,LC(k));B([a[0]+.12,a[1]+.14,a[2]-.12,a[3]-.2],.9,.904,dk)});
  {const a=[66.35,-70.9,66.85,-69.3];sol(a);for(let i=0;i<4;i++)B([a[0]+i*.12,a[1],a[0]+i*.12+.09,a[3]],.4,.44,wh);for(const u of[a[1]+.1,a[3]-.14])B([a[0]+.04,u,a[2]-.04,u+.04],0,.4,gr)}
  lp(64.5,-69,2.7,0);B([q[0],-68.9,q[2],-68.45],2.45,2.87,cn);return 1}
 if(q[2]==67){// 段の上: 南は外への段とスロープ。柱、ケーブルのたな、管
  pil(66.62,-66.55,67.1,-65.95);pil(61.95,-66.6,62.35,-66.1);pil(61.95,-59.05,62.3,-58.6);pil(66.45,-59.1,67.0,-58.6);
  tr(-60.4,62,67,2.42);pip(62,67,2.6);B([62,-62.75,67,-62.35],2.38,2.87,cn);for(const x of[62.15,66.8])B([x-.2,-66.3,x+.2,-62.5],2.5,2.87,cn);lp(64.6,-64.5,2.7,0);
  for(const x of[64.3])B([x-.14,-60.6,x+.14,-60.32],0,.012,LC('#d9d8d2'));B([66.32,-59.0,66.44,-58.88],0,2.6,LC('#9b9890'));B([66.31,-59.01,66.45,-58.87],.1,.38,LC('#a8352f'));return 1}
 if(q[0]==67){// 細長い所: 北は白いかべとトイレの戸、木のベンチ。南は太い柱と白いかべ、画面(何も映さない)
  B([67,-58.7,80.6,-58.66],0,2.87,ww);for(const x of[67.25,71.4,75.35,79.82])pil(x-.25,-59.3,x+.25,-58.7);
  B([76.5,-58.74,78.8,-58.7],1.0,1.95,LC('#33415f'));B([76.46,-58.72,78.84,-58.69],.96,1.99,dk);B([67.6,-58.76,79.6,-58.7],0,.14,LC('#5d4f47'));
  tr(-60.4,67,80.6,2.42);tr(-59.75,67,80.6,2.46);pip(67,80.6,2.6);B([67,-62.75,80.6,-62.35],2.38,2.87,cn);for(const x of[71.4,75.6,80.1])B([x-.2,-66.2,x+.2,-62.5],2.48,2.87,cn);for(const x of[69.5,73.6,77.9])lp(x,-64.6,2.6,0);
  B([67.2,-66.12,80.5,-66.06],2.3,2.36,LC('#8f8c85'));
  {const a=[79.05,-66.12,80.4,-65.52];sol(a);const t=LC('#a5713f');for(let i=0;i<4;i++)B([a[0],a[1]+.14+i*.12,a[2],a[1]+.23+i*.12],.42,.46,t);for(let i=0;i<3;i++)B([a[0],a[1]+.05,a[2],a[1]+.09],.52+i*.13,.62+i*.13,t);for(const x of[a[0]+.1,a[2]-.16])B([x,a[1]+.05,x+.06,a[3]-.04],0,.42,dk)}
  {const a=[71.8,-66.1,72.55,-65.75];sol(a);for(const yy of[.2,.42])for(let i=0;i<4;i++)B([a[0],a[1]+i*.1,a[2],a[1]+i*.1+.02],yy,yy+.02,dk);for(const x of[a[0],a[2]-.02])for(const u of[a[1],a[3]-.02])B([x,u,x+.02,u+.02],0,.44,dk)}
  return 1}
 // 北の入口から東のつきあたりまで: 緑の人工芝、東の白い柱、字のない青い板、低いたな、灰色の両開きの戸、黒いマット
 const X=q[2]-.1;B([81.75,-72.0,X,-65.35],0,.022,gn,13);B([81.63,-72.0,81.75,-65.35],0,.024,LC('#6d8a72'));B([80.75,-72.58,83.4,-72.42],0,.014,LC('#3f4142'),11);
 pil(X-.72,-72.5,X,-71.85);pil(X-.42,-69.2,X,-68.55);pil(X-.42,-66.2,X,-65.65);
 for(const z of[-68.9,-65.9])B([80.6,z-.25,X,z+.25],2.38,2.87,pk);B([80.6,-62.8,X,-62.4],2.38,2.87,pk);
 for(const e of[0,.62])B([X-1.75+e,-72.5,X-1.68+e,-65.9],2.32,2.42,yl);for(let z=-72.3;z<-66;z+=.5)B([X-1.75,z,X-1.06,z+.05],2.33,2.37,yl);for(const e of[.12,.26,.4])B([X-1.75+e,-72.5,X-1.65+e,-65.9],2.37,2.42,dk);
 B([X-.62,-67.3,X-.46,-67.14],2.0,2.6,pi);B([X-.62,-67.3,X,-67.14],1.96,2.1,pi);lp(81.7,-70.6,2.66,1);lp(81.7,-67.2,2.66,1);lp(82,-63.9,2.66,0);
 B([X-.03,-65.35,X,-64.95],1.45,1.8,LC('#2a5a9c'));B([X-.03,-65.3,X,-65.0],1.1,1.35,wh);B([X-.04,-64.75,X,-63.55],1.42,2.05,LC('#23479c'));B([X-.03,-64.7,X,-63.6],.72,1.4,wh);B([X-.034,-63.85,X,-63.62],.72,1.4,LC('#d9607e'));
 for(const[z,k,h]of[[-64.85,wh,.52],[-64.45,dk,.36]]){const a=[X-.4-(h<.4?.12:0),z,X-.05-(h<.4?.12:0),z+.9];if(h>.4)sol([X-.55,-64.85,X-.03,-63.5]);for(const yy of[.12,h-.03])for(let i=0;i<4;i++)B([a[0]+i*.1,a[1],a[0]+i*.1+.02,a[3]],yy,yy+.02,k);for(const x of[a[0],a[2]-.03])for(const u of[a[1],a[3]-.03])B([x,u,x+.03,u+.03],0,h,k)}
 B([81.1,-63.7,X-.25,-60.4],0,.018,LC('#2f3337'),13);
 // 南のかべ: 白い戸(閉)と小さな札2つ、茶色の板、たての管。左の灰色の戸の先が、低い棟のろうか
 const zS=-58.7;B([80.6,zS-.02,81.7,zS],0,2.87,ww);B([80.3,zS-.05,81.2,zS],0,2.1,LC('#f3f2ee'));for(const x of[80.45,80.75])B([x,zS-.056,x+.18,zS-.05],1.4,1.56,LC('#6f7477'));B([81.3,zS-.05,81.62,zS],1.75,2.25,LC('#a58d68'));
 for(const k of[0,1])B([80.17-(k?.05:.07),zS-.2-(k?.07:.05),80.17+(k?.05:.07),zS-.2+(k?.07:.05)],0,2.87,LC('#e8e6df'));B([81.3,-60.3,81.58,-60.02],0,.012,LC('#d9d8d2'));
 tr(-60.4,80.6,82.5,2.42);tr(-59.75,80.6,82.5,2.46);pip(80.6,X,2.6);
 // トイレの箱の東の面: 多目的トイレのしるしの青い板と、白い戸(閉)
 B([80.66,-70.75,80.7,-70.4],1.35,1.75,LC('#2a5a9c'));B([80.68,-70.62,80.705,-70.53],1.45,1.65,wh);B([80.66,-69.4,80.7,-68.4],0,2.6,LC('#f0efeb'));for(const z of[-69.3,-68.86])B([80.68,z,80.71,z+.36],2.15,2.5,LC('#8c989b'));B([80.68,-69.3,80.705,-68.5],.05,2.08,LC('#e4e2dc'));
 return 1}
function genBay(c,G,o){const{q,B,sol,skirt,gr,dk,wh,lamp,L}=o,cx=84.7,cz=-58.0,r=3.3,N=12,cr=LC('#dcd7cc'),tr=LC('#d9dad8');
 // 南東が丸くふくらんだ窓: 大きな1枚ガラスが4つ、下と上はクリーム色のかべ (動画と空からの写真)
 const A=i=>i*Math.PI/2/N,XZ=(a,R)=>[cx+Math.cos(a)*R,cz+Math.sin(a)*R],seg=(i,y0,y1,k,R=r,t=.1,m)=>{const a=A(i+.5),l=R*2*Math.sin(Math.PI/4/N)+.03,[x,z]=XZ(a,R),n=L.length;B([x-t/2,z-l/2,x+t/2,z+l/2],y0,y1,k,m);L[n+3]-=a};
 for(let i=0;i<N;i++){seg(i,0,.98,cr);seg(i,2.3,3.6,cr);seg(i,0,.1,LC('#4a4442'),r-.055,.02);seg(i,.95,1.0,tr,r-.06,.08);seg(i,2.28,2.32,tr,r-.05,.06);const p=XZ(A(i),r),e=XZ(A(i+1),r),u=rotA(...p,G.a),v=rotA(...e,G.a);GLS.push([u[0],u[1],v[0],v[1],.98,2.3])}
 for(let i=0;i<=N;i+=3){const a=A(i),[x,z]=XZ(a,r-.02),n=L.length;B([x-.05,z-.075,x+.05,z+.075],.95,2.32,cr);L[n+3]-=a}
 for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/16,[x,z]=XZ(a,r);sol([x-.12,z-.12,q[2],q[3]])}
 B([q[0]+.1,q[3]-.12,cx+.05,q[3]-.02],0,3.6,cr);
 // 開いたままのこげ茶の戸、せもたれのある木の長いす (丸いかべぞい)、床の点検口とごみ箱
 {const a=[84.35,-58.45,85.35,-58.32];sol(a);B(a,0,2.15,LC('#43291f'));B([85.2,-58.31,85.26,-58.26],.95,1.1,gr)}
 {const a=Math.PI*.36,[x,z]=XZ(a,2.72),t=LC('#b98a55'),t2=LC('#a87a45'),b=(u,v,w,h,y0,y1,k)=>{const n=L.length,X=x+Math.cos(a)*u-Math.sin(a)*v,Z=z+Math.sin(a)*u+Math.cos(a)*v;B([X-w/2,Z-h/2,X+w/2,Z+h/2],y0,y1,k);L[n+3]-=a};
  for(let i=0;i<4;i++)b(-.2+i*.115,0,.1,1.6,.4,.435,i&1?t2:t);for(let i=0;i<3;i++)b(.27+i*.03,0,.03,1.6,.5+i*.12,.6+i*.12,i&1?t2:t);for(const v of[-.68,.68]){b(-.18,v,.05,.05,0,.4,dk);b(.2,v,.05,.05,0,.4,dk);b(0,v,.46,.04,.36,.4,dk);b(.31,v,.03,.05,.4,.82,dk);b(-.02,v,.42,.04,.58,.61,dk)}
  for(const v of[-.55,-.2,.2,.55]){const X=x-Math.sin(a)*v,Z=z+Math.cos(a)*v;sol([X-.22,Z-.22,X+.22,Z+.22])}}
 for(const e of[[85.6,-57.9,86.4,-57.87],[85.6,-57.13,86.4,-57.1],[85.6,-57.9,85.63,-57.1],[86.37,-57.9,86.4,-57.1]])B(e,0,.006,LC('#c9cbcc'));B([86.1,-57.52,86.2,-57.48],0,.008,wh);
 {const a=[85.6,-58.42,85.95,-58.1];sol(a);B(a,.03,.62,LC('#e4e4e0'));B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],.55,.62,dk)}
 {const n=L.length;B([86.0,-56.75,87.3,-56.63],3.35,3.43,lamp,19);L[n+3]-=.5}return 1}
// ---------- 全共1階の東がわ (103番教室と、そのろうか、IBIDEN Innovation Hub) ----------
function genEast(c,G,o){const{q,w,d,X,B:B0,C,sol,free,skirt,gr,dk,wh,lamp}=o,Ty=c.t,hi=Ty=='class'&&q[0]==69.2?.45:0,B=hi?(a,y0,y1,k,t)=>{const v=(a[0]+a[2])/2<79&&y0<2.2?hi:0;B0(a,y0+v,y1+v,k,t)}:B0,sign=(x,z,nx,nz,yy,t,s,k=5)=>{const p=rotA(x,z,G.a),n=rotA(nx,nz,G.a);G.plate.push([p[0],yy,p[1],Math.atan2(n[0],n[1]),t,k,G.i,s])};
 if(Ty=='wc'){skirt();if(q[2]==80.6&&q[1]<-72){const a=[q[0]+.12,q[1]+.5,q[0]+.95,q[1]+1.0];sol(a);B([a[0]+.2,a[1],a[2]-.05,a[3]],0,.42,wh);B([a[0],a[1]-.05,a[0]+.2,a[3]+.05],0,.9,wh);const b=[q[0]+1.3,q[3]-.5,q[0]+1.85,q[3]-.12];sol(b);B(b,.72,.82,wh);return 1}const a=[q[2]-.95,q[1]+.4,q[2]-.15,q[1]+.95];sol(a);B([a[0]+.1,a[1],a[2]-.2,a[3]],0,.42,wh);B([a[2]-.2,a[1]-.05,a[2],a[3]+.05],0,.9,wh);const b=[q[2]-.65,q[3]-1.0,q[2]-.12,q[3]-.4];sol(b);B(b,.72,.82,wh);B([q[2]-.12,q[3]-1.0,q[2]-.1,q[3]-.4],1.1,1.8,LC('#bcd0da'));B([a[0]-.1,q[1]+.1,a[2],q[1]+.16],.68,.72,gr);return 1}
 if(Ty=='cor'){// 天井は板がなく、茶色い下地に白い太い管2本、左(西)に配線のたな。床は黒っぽくてつやがある。戸の内がわに濃い緑の人工芝
  skirt();const x0=q[0]+.1,x1=q[2]-.1,z0=q[1]+.2,z1=q[3]-.2,wt=LC('#c2c5c6'),yl=LC('#cbc7b9');
  for(const[x,r,yy]of[[x0+1.75,.17,2.98],[x0+2.25,.15,3.02],[x0+1.15,.045,3.06],[x0+.98,.035,3.06]])for(const k of[0,1])B([x-(k?r*.72:r),z0,x+(k?r*.72:r),z1],yy-(k?r:r*.72),yy+(k?r:r*.72),k?LC('#a9acac'):wt);
  for(const z of[-53.3,-52.9,-52.4,-50.6,-50.1,-49.3,-47.2,-46.6,-46.0,-43.8,-43.2,-42.6])B([x0+2.3,z,q[2]-.12,z+.11],3.0,3.11,wt);
  for(const e of[0,.34])B([x0+.22+e,z0,x0+.25+e,z1],2.72,2.82,yl);for(let z=z0+.2;z<z1;z+=.42)B([x0+.22,z,x0+.59,z+.03],2.73,2.76,yl);for(const e of[.06,.13,.2,.27])B([x0+.22+e,z0,x0+.26+e,z1],2.76,2.80,LC(e>.15?'#4a4d50':'#c9c6bd'));
  for(let z=z0+1.4;z<z1;z+=3.6){B([x0,z,x1,z+.06],3.16,3.24,dk);B([x1-.5,z,x1-.44,z+.05],2.86,3.2,dk)}for(let z=z0+2.6;z<z1-1.4;z+=4.6)B([x0+1.28,z,x0+1.36,z+1.25],2.66,2.72,lamp,19);
  B([x0+.45,q[3]-5.2,x1-.45,q[3]-.2],0,.02,LC('#2c5f40'),26);B([x0+.2,q[1]+.2,x1-.1,q[1]+2.3],0,.02,LC('#3a3c3f'),13);
  {const cr=LC('#ece9e1'),R=(z)=>{const a=[q[2]-.48,z,q[2]-.12,z+1.0];if(!free(a))return;sol(a);B(a,.02,.06,dk);for(const yy of[.14,.5])for(let i=0;i<6;i++)B([a[0],a[1]+i*.19,a[2],a[1]+i*.19+.02],yy,yy+.02,LC('#75797a'));for(const x of[a[0],a[2]-.02])for(const u of[a[1],a[3]-.02])B([x,u,x+.02,u+.02],0,.52,LC('#75797a'));for(const x of[a[0],a[2]-.02])B([x,a[1],x+.02,a[3]],.5,.52,LC('#75797a'))};
   // 柱と、柱のあいだの窓 (灰色のわく、2枚の引きちがい)。下にかさ立てとごみ箱
   const al=LC('#a3a7aa'),X=q[2]-.11,pn=(a,e)=>{const p=rotA(X+.03,a,G.a),r=rotA(X+.03,e,G.a);GLS.push([p[0],p[1],r[0],r[1],.95,2.3])};
   for(const z of[-51.9,-48.4,-45.0,-41.6]){const a=[q[2]-.72,z,q[2]-.1,z+.5];sol(a);B(a,0,3.65,cr);B([a[0]-.012,z-.012,a[2],z+.512],0,.1,LC('#4a4442'))}
   for(const[a,e]of[[-54.1,-52.2],[-51.1,-48.7],[-47.6,-45.3],[-44.2,-41.9]]){pn(a,e);const m=(a+e)/2;for(const[u,v,y0,y1]of[[a-.05,a+.03,.9,2.35],[e-.03,e+.05,.9,2.35],[m-.04,m+.04,.95,2.3],[a,e,.9,.97],[a,e,2.28,2.35]])B([X-.05,u,X+.05,v],y0,y1,al);B([X-.1,a-.08,X+.02,e+.08],.86,.9,cr)}
   R(-53.7);R(-47.0);R(-46.0);R(-43.6);
   // ふたつきの箱3つ (口の色ちがい) と、ふちの黒い箱2つ
   [['#a9acab','#c9742e'],['#a9acab','#b02a3c'],['#d3ccb4','#b02a3c']].forEach(([b,l],i)=>{const z=-51.3+i*.47,a=[q[2]-.56,z,q[2]-.14,z+.42];sol(a);B([a[0]+.03,z+.03,a[2]-.03,z+.39],.03,.6,LC(b));B([a[0]-.01,z,a[2]+.01,z+.42],.58,.66,LC('#d8d1ba'));B([a[0]+.05,z+.03,a[2],z+.39],.66,.95,LC('#d8d1ba'));B([a[0]+.025,z+.05,a[0]+.055,z+.37],.68,.88,LC(l));for(const u of[.13,.25])B([a[0]+.015,z+u,a[0]+.03,z+u+.07],.74,.82,dk)});
   for(const z of[-49.85,-49.15]){const a=[q[2]-.56,z,q[2]-.13,z+.68];sol(a);B(a,0,.72,LC('#d3ccb8'));B([a[0]-.01,z-.01,a[2]+.01,z+.69],.72,.76,LC('#33353a'));B([a[0]+.06,z+.07,a[2]-.06,z+.61],.76,.763,LC('#6d6c66'))}}
   {const cr=LC('#ece9e1');B([q[2]-.15,-35.9,q[2]-.1,-35.3],.55,1.75,LC('#dedbd2'));B([q[2]-.2,-35.68,q[2]-.15,-35.52],1.5,1.62,LC('#c22a2a'));
   {const a=[q[0]+.12,q[3]-.72,q[0]+.42,q[3]-.34];sol(a);B(a,0,.62,LC('#d9dad6'));B(a,.62,.66,dk);B([q[0]+.18,q[3]-.3,q[0]+.21,q[3]-.27],0,1.25,gr)}B([82.42,q[3]-.27,82.98,q[3]-.235],2.62,2.82,LC('#1f7a50'));
   for(const e of[0,.3])B([x1-.55+e,z0,x1-.52+e,z1],2.9,2.98,LC('#e4e3de'));for(let z=z0+.2;z<z1;z+=.5)B([x1-.55,z,x1-.22,z+.03],2.9,2.93,LC('#e4e3de'));
   B([q[0]-.05,q[1]+.02,q[2]+.05,q[1]+.1],2.85,3.66,cr)}
  const z=q[3]-.1,gc=LC('#c3c6c8'),W0=(x,zz)=>rotA(x,zz,G.a),u0=81.78,u1=83.62;// 南の外の戸のわく。西の戸は閉まり、東の戸は外へ開いたまま
  B([q[0],z-.04,u0,z+.14],0,3.3,LC('#e6e3da'));B([u1,z-.04,q[2],z+.14],0,3.3,LC('#e6e3da'));B([u0,z-.04,u1,z+.14],2.42,3.3,LC('#e6e3da'));for(const[a,b]of[[u0,u0+.07],[u1-.07,u1]])B([a,z-.02,b,z+.18],0,2.42,gc);B([u0,z-.02,u1,z+.18],2.35,2.42,gc);B([u0,z-.02,u1,z+.2],0,.03,LC('#7d8082'),11);
  {const a=u0+.07,b=82.62,F=(p,r,y0,y1,cl=gc,t=.03)=>B([p,z+.1-t,r,z+.1+t],y0,y1,cl),p=a+.18,r=b-.18;F(a,b,.03,1.38);F(a,p,1.38,2.12);F(r,b,1.38,2.12);F(a,b,2.12,2.35);F(p-.03,r+.03,.24,1.1,LC('#a9adb0'),.036);for(let i=0;i<14;i++)F(p,r,.28+i*.057,.31+i*.057,LC('#dfe1e2'),.045);const m=W0(p,z+.1),n=W0(r,z+.1);GLS.push([m[0],m[1],n[0],n[1],1.38,2.12]);sol([a,z-.02,b-.26,z+.16])}return 1}
 if(Ty=='class'){// 白い細い長机と黒いいすの列が北向きにならぶ。つり下げの画面、平行な細長い明かり、奥の白いかべに時計、窓がわにカーテン
  if(hi){const fl=LC('#cfc6b2'),e=LC('#c98a2e');for(let k=0;k<3;k++){const x=79.3+.3*(2-k);B0([q[0]+.05,q[1]+.05,x,q[3]-.05],k*.15,(k+1)*.15,fl,1);B0([x-.05,q[1]+.05,x+.004,q[3]-.05],(k+1)*.15-.04,(k+1)*.15+.006,e)}}
  skirt();const tp=LC('#eceae4'),cb=LC('#232427'),lg=LC('#3a3c3f'),dW=c.dr.some(v=>v.ax&&Math.abs(v.c-q[0])<.2),xa=q[0]+(dW?1.65:1.1),xb=hi?78.4:q[2]-(dW?1.1:1.65),n=w>13.5?4:d>9?3:2,ai=d>9?1.15:1.3,bw=(xb-xa-ai*(n-1))/n,PZ=d>9?.95:1.02,zf=q[1]+(d>9?3.1:2.6),zb=q[3]-(d>9?1.75:1.05),R=Math.floor((zb-zf)/PZ);
  for(let b=0;b<n;b++){const a0=xa+b*(bw+ai),a1=a0+bw,m=Math.round(bw/.62);sol([a0,zf,a1,zf+(R-1)*PZ+.9]);for(let k=0;k<R;k++){const z=zf+k*PZ;B([a0,z,a1,z+.4],.69,.72,tp);B([a0+.04,z+.02,a1-.04,z+.04],.42,.68,lg);for(const x of[a0+.12,(a0+a1)/2,a1-.12])B([x-.02,z+.16,x+.02,z+.22],0,.69,lg);for(let i=0;i<m;i++){const x=a0+(i+.5)*bw/m;B([x-.21,z+.42,x+.21,z+.78],.42,.455,cb);B([x-.22,z+.76,x+.22,z+.80],.52,.86,cb);B([x-.02,z+.3,x+.02,z+.6],.3,.42,lg)}}}
  for(let x=q[0]+1.5;x<q[2]-.8;x+=2.35)for(let z=q[1]+1.2;z<q[3]-2;z+=3.1)B([x-.035,z,x+.035,Math.min(z+2.75,q[3]-.6)],3.2,3.26,lamp,19);
  if(d>9)for(const x of[q[0]+w*.3,q[0]+w*.72]){const z=q[1]+d*.45;B([x-.72,z-.05,x+.72,z],2.3,3.08,cb);B([x-.68,z,x+.68,z+.008],2.34,3.04,LC('#59687a'));B([x-.03,z-.06,x+.03,z-.02],3.08,3.28,gr)}
  B([q[0]+1.6,q[1]+.1,q[0]+1.92,q[1]+.14],2.2,2.52,LC('#f4f4f0'));B([q[0]+1.64,q[1]+.14,q[0]+1.88,q[1]+.145],2.24,2.48,LC('#dcdcd6'));
  {const a=[q[0]+w*.62,q[1]+1.0,q[0]+w*.62+1.5,q[1]+1.55];if(free(a)){sol(a);B(a,0,.92,LC('#d9d6cc'));B([a[0]-.04,a[1]-.04,a[2]+.04,a[3]+.04],.92,.96,LC('#a9845a'))}}
  if(!dW)for(const z of[q[1]+.15,q[3]-.95])B([q[0]+.12,z,q[0]+.24,z+.8],.7,3.1,LC('#d8cfc2'));
  if(0)for(const v of c.dr)if(v.ax){const z=v.u-1.0,g=LC('#a9adb0');B([q[2]+.1,z-.012,q[2]+.5,z+.012],2.06,2.22,g);for(const s of[-1,1])sign(q[2]+.3,z+s*.016,0,s,2.14,'全共103番教室',.42,5)}return 1}
 if(Ty=='bay')return genBay(c,G,o);
 if(Ty=='hub'){// 中の写真はないので想像: 広い1部屋、動かせる白い机といす、大きな画面、白板
  if(w<4){B([q[0]+.02,q[1]+.1,q[0]+.1,q[3]-.1],2.85,3.26,wh);for(let z=q[1]+1.5;z<q[3]-1;z+=3)B([q[0]+w/2-.6,z,q[0]+w/2+.6,z+.12],3.18,3.25,lamp,19);return 1}
  skirt();for(let x=q[0]+1.6;x<q[2]-1;x+=3)for(let z=q[1]+1.6;z<q[3]-1;z+=3)B([x-.6,z-.06,x+.6,z+.06],3.18,3.25,lamp,19);
  B([q[0]+4.6,q[1]+.1,q[0]+8.6,q[1]+.16],.95,3.0,wh);B([q[0]+4.75,q[1]+.16,q[0]+8.45,q[1]+.17],1.05,2.9,LC('#b9d2e2'));{const a=[q[0]+9.3,q[1]+.6,q[0]+10.2,q[1]+1.15];sol(a);B(a,0,1.0,LC('#d9d6cc'))}
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const x=q[0]+2.2+i*4.1,z=q[1]+4+j*3.7,a=[x,z,x+1.8,z+1.2];if(!free([a[0]-.2,a[1]-.9,a[2]+.2,a[3]+.9]))continue;sol([a[0],a[1]-.55,a[2],a[3]+.55]);o.table(a,LC('#eceae4'));for(const e of[.45,1.35])for(const s of[-1,1])o.chair(x+e,z+.6+s*.92,0,s,LC(['#3a6ea5','#4a4f55','#c98a3c'][(i+j)%3]))}return 1}
 return 0}

// ---------- 教育学部の家具 (写真から。並びの細かい所は想像) ----------
function eduFurn(c,G,f,o){const{q,w,d,X,B,C,sol,free,wallAt,chair,table,rows,board,ob,cube,L,r,open}=o,Ty=c.t,up=G.b.k=='edu'&&f>0&&c.t=='cor'&&q[2]-q[0]>20,hit=(a,b,m)=>a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m,y=f*FH,B0=q[3]<-68,br=LC(G.b.k=='gen'?(!f&&(c.t[0]=='r'&&c.t!='read'||c.t=='cor'&&q[2]<19)?'#2a2422':'#55585c'):G.b.k=='reg'?'#5d6467':'#4a332b'),wh=LC('#eceeec'),gr=LC('#8b9094'),dk=LC('#2a2c2f'),lamp=LC('#fff8ea');
 // 茶色の巾木: 戸と開いた所はあける
 const skirt=()=>{for(const e of G.pairs[f]){if(e.i!=c.i&&e.j!=c.i||e.open)continue;const k=e.ax?(Math.abs(e.c-q[0])<.05?1:-1):(Math.abs(e.c-q[1])<.05?1:-1),g=c.dr.filter(v=>v.ax==e.ax&&Math.abs(v.c-e.c)<.2&&v.u>e.lo&&v.u<e.hi).map(v=>{const h=v.ex?1.7:G.md[f].some(m=>m.o.ev&&m.ax==v.ax&&Math.abs(v.c-m.c)<.1&&Math.abs(v.u-m.u)<.2)?1:.68;return[v.u-h,v.u+h]}).sort((a,b)=>a[0]-b[0]);let u=e.lo+.1;const S=(a,b)=>{if(b-a<.15)return;const c0=e.c+k*.09,c1=e.c+k*.125;B(e.ax?[Math.min(c0,c1),a,Math.max(c0,c1),b]:[a,Math.min(c0,c1),b,Math.max(c0,c1)],0,.1,br)};for(const v of g){S(u,v[0]);u=Math.max(u,v[1])}S(u,e.hi-.1)}};
 // 天井の下の配線のたなと、細長い明かり
 const rack=()=>{const rp=G.b.k=='edu'&&f&&Ty=='cor'?.6:1.9;if(w>d*1.2||w>8){if(up)for(let x=q[0]+1.2;x<q[2]-.6;x+=2.3){B([x,q[1]+d*.24,x+.04,q[1]+d*.78],2.82,2.86,gr);for(const k of[.25,.77])B([x+.01,q[1]+d*k-.012,x+.03,q[1]+d*k+.012],2.86,3.3,gr)}for(const z of up?[q[1]+d*.3,q[1]+d*.6]:[q[1]+w*0+d*.22,q[1]+d*.68]){for(const e of[0,.34])B([q[0]+.3,z+e,q[2]-.3,z+e+.03],2.86,2.93,gr);for(let x=q[0]+.6;x<q[2]-.4;x+=rp)B([x,z,x+.05,z+.36],2.85,2.88,gr);B([q[0]+.3,z+.06,q[2]-.3,z+(up?.1:.15)],2.885,2.93,dk);B([q[0]+.3,z+.19,q[2]-.3,z+.23],2.885,2.92,LC(up?'#6f7b84':'#3a5672'))}B([q[0]+.2,q[3]-.42,q[2]-.2,q[3]-.34],3.05,3.13,LC('#cfcdc6'));for(let x=q[0]+1.5;x<q[2]-1.6;x+=4.6)B([x,(q[1]+q[3])/2-.06,x+1.25,(q[1]+q[3])/2+.06],2.72,2.78,lamp,19)}
  else{for(const x of[q[0]+w*.25,q[0]+w*.68]){for(const e of[0,.34])B([x+e,q[1]+.3,x+e+.03,q[3]-.3],2.86,2.93,gr);for(let z=q[1]+.6;z<q[3]-.4;z+=rp)B([x,z,x+.36,z+.05],2.85,2.88,gr);B([x+.06,q[1]+.3,x+.15,q[3]-.3],2.885,2.93,dk);B([x+.19,q[1]+.3,x+.23,q[3]-.3],2.885,2.92,LC('#3a5672'))}for(let z=q[1]+1.2;z<q[3]-1.5;z+=4.6)B([(q[0]+q[2])/2-.06,z,(q[0]+q[2])/2+.06,z+1.25],2.72,2.78,lamp,19)}};
 const down=(k=2.6)=>{for(let x=q[0]+1.1;x<q[2]-.6;x+=k)for(let z=q[1]+1.1;z<q[3]-.6;z+=k)B([x-.09,z-.09,x+.09,z+.09],3.24,3.27,lamp,19)};
 const wb=(n,W=1.7)=>{for(let i=0;i<n;i++)wallAt(W,.07,12,s=>{B(s(0,W,0,.04),.95,1.95,gr);B(s(.03,W-.03,.04,.055),.98,1.92,LC('#eef2f1'))},0)};
 const cork=n=>{for(let i=0;i<n;i++)wallAt(1.7,.07,12,s=>{B(s(0,1.7,0,.04),.95,1.95,gr);B(s(.04,1.66,.04,.05),.99,1.91,LC('#7d8f86'));for(let k=0;k<7;k++){const u=.12+(k%4)*.4,v=1.05+(k>>2)*.42;B(s(u,u+.26,.05,.056),v,v+.34,[wh,LC('#e7d9a8'),LC('#c9dbe6'),LC('#e6c6bf')][k*5%4])}},0)};
 const hyd=()=>wallAt(.7,.2,16,s=>{B(s(0,.7,0,.16),.2,1.55,wh);B(s(.26,.44,.16,.18),1.28,1.46,C.red)},0);
 // 白い分別のごみ箱
 const bins=(x,z,n=3)=>{for(let i=0;i<n;i++){const a=[x+i*.44,z,x+i*.44+.4,z+.42];if(!free(a))continue;sol(a);B(a,0,.72,wh);B([a[0]+.02,a[1]+.02,a[2]-.02,a[3]-.02],.72,.84,LC('#dfe3e2'));B([a[0]+.1,a[3]-.2,a[2]-.1,a[3]+.005],.62,.7,dk)}};
 // 動かせる案内の白い板 (水色)。文字はなし
 const stand=(x,z)=>{const a=[x-.36,z-.2,x+.36,z+.2];if(!free(a))return;sol(a);B([x-.33,z-.02,x+.33,z+.02],.55,1.75,LC('#cfe4ea'));for(const s of[-1,1]){B([x+s*.33-.015,z-.015,x+s*.33+.015,z+.015],.05,1.78,gr);B([x+s*.33-.02,z-.2,x+s*.33+.02,z+.2],.04,.08,dk)}};
 // 階の案内板: 左が明るい灰色で階の色、右が黒い板に白い線の間取り (名前は入れない)
 const slat=(ax,x0,z0,x1,z1)=>{B([x0,z0,x1,z1],3.08,3.2,LC('#3d3732'));const c1=LC('#a39d95'),c2=LC('#9e9890'),n=Math.round((ax?x1-x0:z1-z0)/.115),s=(ax?x1-x0:z1-z0)/n;for(let i=0;i<n;i++)B(ax?[x0+i*s,z0,x0+(i+.9)*s,z1]:[x0,z0+i*s,x1,z0+(i+.9)*s],3.0,3.08,i%3?c1:c2);const w=x1-x0,d=z1-z0,p=Math.max(1,Math.round(w/3)),r=Math.max(1,Math.round(d/2.6));for(let i=0;i<p;i++)for(let j=0;j<r;j++){const x=x0+w*(i+.5)/p,z=z0+d*(j+.5)/r;for(const[e,g]of[[.1,.06],[.06,.1],[.085,.085]])B([x-e,z-g,x+e,z+g],2.985,3.0,lamp,19)}};
 const guide=()=>{const x=-94.02,z0=-61.28,zm=-60.86,z1=-60.44;box_([-94.5,z0,x-.01,z1]);const P=(a,b,y0,y1,col,m=0,t=.004)=>cube(L,f,x-.012,Math.min(a,b),x+t,Math.max(a,b),y+y0,y+y1,col,m);
  B([-94.5,z0,x-.012,z1],0,3.2,LC('#d2d4d8'));P(z0,zm,0,3.1,LC('#17181a'));P(zm,z1,0,3.1,LC('#c8cad1'));B([-94.52,z0-.01,x+.008,z1+.01],0,.08,br);P(zm+.0,z1,1.45,1.95,LC(FCOL[f]),0,.008);P(zm+.03,z1-.03,.85,1.42,LC('#dfe3d8'),0,.007);for(let i=0;i<9;i++)P(zm+.05,z1-.05-(i*7%4)*.05,.9+i*.055,.908+i*.055,LC('#9aa09a'),0,.009);
  const ln=(a,b,y0,y1)=>P(a,b,y0,y1,LC('#e8e8e4'),0,.009),a=z0+.12,m0=a+.075,m1=a+.105,b=a+.18,H=f==5?1.2:f==6?1.1:1.7,h0=.75;for(const v of[a,m0,m1,b])ln(v,v+.004,h0,h0+H);const n=Math.round(H/.085);for(let i=0;i<=n;i++){const v=h0+H*i/n;ln(a,m0,v,v+.004);if(i%2==0||i%5==1)ln(m1,b,v,v+.004)}P(m0+.0,m1,h0+H*.42,h0+H*.42+.03,C.red,0,.01);
  const pl=(z,yy,t,k,s)=>{const p=rotA(x+.02,z,G.a),n=rotA(1,0,G.a);G.plate.push([p[0],y+yy,p[1],Math.atan2(n[0],n[1]),t,k,G.i,s])};pl((zm+z1)/2,1.70,(f+1)+'F',7,.36);pl((zm+z1)/2,2.1,'教育学部 A棟',5,.38)};
 const box_=a=>{sol(a)};
 if(Ty=='epass'){// A棟の下を通りぬける外の道 (動画): こい茶のわくのガラス、黒い天井に丸い灯り、黒いマット。貼り紙は色の面だけ
  const br=LC('#3b2c25'),bw=LC('#786a69'),cr=LC('#b9b1a0'),bl=LC('#1b1b1c'),x0=q[0],x1=q[2],zs=q[3];
  const slide=(x,z,w)=>{const n=rotA(0,1,G.a),o=rotA(x,z,G.a),c=LC('#c6c9c8');for(const k of[0,1]){const L=[];for(const[a,e,y0,y1]of[[0,w-.002,.05,.17],[0,.075,.17,2.42],[w-.077,w-.002,.17,2.42],[0,w-.002,2.4,2.5]])L.push([a,e,y0,y1,-.022,.022,c]);
   const D={x:o[0],z:o[1],f:0,y:0,n,k:n,w,a:0},f=u=>(u+k*w+(k?.9:-.9)*D.a)/(Math.cos(D.a*1.5)+Math.sin(D.a*1.5));
   Object.defineProperty(D,'P',{get:()=>L.map(q=>{const r=(q[1]-q[0])/2,u=f((q[0]+q[1])/2);return[u-r,u+r,...q.slice(2)]})});Object.defineProperty(D,'g',{get:()=>[f(.075),f(w-.077),.17,2.4]});SWL.push(D)}};
  // こい茶のわくの列。z0..z1、戸は [中心,はば]
  const wall_=(x,z0,z1,dc,br=LC('#3b2c25'),sl=0)=>{const seg=(a,b)=>{const n=Math.max(1,Math.round((b-a)/(sl?1.45:1.05)));for(let i=0;i<=n;i++){const z=a+(b-a)*i/n;B([x-.05,z-.035,x+.05,z+.035],0,2.84,br)}B([x-.05,a,x+.05,b],0,.1,br);if(!sl)B([x-.03,a,x+.03,b],2.2,2.27,br);sol([x-.06,a,x+.06,b])};seg(z0,dc-.95);seg(dc+.95,z1);B([x-.06,z0,x+.06,z1],2.72,2.84,br);if(!sl){B([x-.05,dc-.95,x+.05,dc+.95],2.14,2.27,br);B([x-.02,dc-.01,x+.02,dc+.01],2.27,2.72,br)}else{B([x-.07,dc-.99,x+.07,dc+.99],2.5,2.72,br);B([x-.06,dc-.95,x+.06,dc+.95],0,.045,LC('#a9a59c'));slide(x,dc-.95,.95);B([x-.2,dc-.16,x-.07,dc+.16],2.52,2.6,LC('#1d1d1e'));B([x-1.3,dc-.95,x-.14,dc+.95],.04,.06,LC('#201d1d'),20);for(const[a,b]of[[z0,dc-.95],[dc+.95,z1]]){const p=rotA(x,a,G.a),r=rotA(x,b,G.a);GLS.push([p[0],p[1],r[0],r[1],.1,2.72])}}
   /* 開けてある戸 */if(!sl)for(const s of[-1,1]){const z=dc+s*.95,o=x<-83?-1:1;B([Math.min(x,x+o*.9),z-.02,Math.max(x,x+o*.9),z+.02],0,.1,br);B([Math.min(x,x+o*.9),z-.02,Math.max(x,x+o*.9),z+.02],2.08,2.16,br);B([x+o*.86-.03,z-.025,x+o*.86+.03,z+.025],0,2.16,br);B([x+o*.8-.012,z-s*.07-.012,x+o*.8+.012,z-s*.07+.012],.7,1.5,LC('#c9ccca'))}
   const m=x<-83?1:-1;B([Math.min(x+m*.15,x+m*1.25),dc-1,Math.max(x+m*.15,x+m*1.25),dc+1],.04,.062,sl?LC('#55585c'):bl)};
  wall_(x1,-61.1,-53.3,-57.6);wall_(x0,-61.1,-50.8,-56.2,LC('#b7bab9'),1);
  B([x1-.15,-53.3,x1+.09,zs+.1],0,2.84,bw);sol([x1-.09,-53.3,x1+.09,zs]);B([x1-.09,q[1],x1,-61.1],0,2.84,bw);B([x0,q[1],x0+.1,-61.1],0,2.84,cr);
  // 奥のかべ: 左はガラスの戸、右は白いかべに横長のガラスの掲示
  B([-84.2,q[1],x1,q[1]+.12],0,2.84,LC('#bcbbb5'));B([-83.9,q[1]+.12,-81.7,q[1]+.17],.85,2.05,LC('#9fa3a4'));B([-83.84,q[1]+.17,-81.76,q[1]+.175],.91,1.99,LC('#dfe3e0'));for(let i=0;i<7;i++)for(const v of[0,1])if((i*5+v*3)%7)B([-83.74+i*.28,q[1]+.175,-83.52+i*.28,q[1]+.18],1.0+v*.5,1.36+v*.5,LC(['#f4f3ee','#cfdde2','#f0e8cf','#e3cfc8'][(i+v)%4]));B([-82.8,q[1]+.17,-82.78,q[1]+.19],.91,1.99,LC('#9fa3a4'));
  B([-81.35,q[1]+.12,-80.75,q[1]+.6],0,2.84,LC('#2a2827'));sol([-81.35,q[1]+.1,-80.7,q[1]+.6]);B([-81.5,q[1]+.75,-81.0,q[1]+1.15],0,1.05,bl);B([-81.46,q[1]+.8,-81.04,q[1]+1.1],1.05,1.3,LC('#55585a'));sol([-81.55,q[1]+.6,-80.7,q[1]+1.2]);
  // 点字ブロック: 広場から入り、東西の戸へ分かれる
  const tb=LC('#5f5c5e');B([-82.45,-56.6,-81.85,zs+.12],.04,.056,tb,1);B([x0+1.3,-57.2,x1-1.3,-56.6],.04,.056,tb,1);
  // 白い立て看板 (足に車)
  {const a=[-81.5,-54.9,-81.38,-54.1];B(a,.45,1.62,LC('#eceeec'));B([a[0]-.012,a[1]+.08,a[0],a[3]-.08],.95,1.52,LC('#b9d3da'));for(const z of[a[1],a[3]-.04]){B([a[0]-.18,z,a[2]+.18,z+.04],.08,.12,LC('#b8bcbd'));B([a[0]+.03,z,a[2]-.03,z+.04],.1,.46,LC('#b8bcbd'))}sol([a[0]-.16,a[1],a[2]+.16,a[3]])}
  // 天井の丸い灯り
  for(const x of[-85.6,-83.73,-81.9])for(let z=q[1]+1.6;z<zs-.4;z+=2.6)B([x-.09,z-.09,x+.09,z+.09],2.815,2.842,lamp,19);
  return 1}
 if(G.b.k=='gen')return genFurn(c,G,f,{...o,skirt,rack,down,wb,cork,hyd,bins,stand,gr,dk,wh,lamp});
 if(G.b.k=='reg')return regFurn(c,G,f,{...o,skirt,down,wb,cork,hyd,gr,wh,lamp});
 if(Ty=='ps'){sol([q[0],q[1],q[2],q[3]]);return 1}
 if(Ty=='ev'||Ty=='stair'){if(Ty=='stair')skirt();return 1}
 if(Ty=='evh'&&f==1){/* A棟2階のホールからB棟へ (写真): 灰色のけいじ板、床の灰色のマット、白いロッカー、白い戸。つきあたりに開いた白い防火戸 */
  const E=q[2]-.1,Wx=q[0]+.1,wl=LC('#e6e6e2'),lk=LC('#d9dcdd'),l2=LC('#c6cacc'),R=(a,b,y0,y1,t,cl,mt)=>B([E-t,a,E,b],y0,y1,cl,mt);rack();
  for(const v of[[q[0],-68,-93.6,-66.9],[-91.2,-68,q[2],-66.9]]){sol(v);B(v,0,3.3,wl);B([v[0],-66.9,v[2],-66.87],0,.1,br)}B([-93.6,-68,-91.2,-67.3],2.62,3.3,wl);B([-93.6,-68.03,-91.2,-67.95],0,.012,LC('#8d8f8d'));
  B([-93.6,-67.95,-93.55,-66.95],0,2.62,LC('#dadddc'));B([-93.55,-67.15,-93.54,-67.08],1.0,1.12,dk);B([-91.24,-67.95,-91.2,-67.85],0,2.62,LC('#b9bdbd'));B([-93.56,-68,-93.48,-67.93],0,2.62,LC('#b9bdbd'));
  B([Wx,-66.87,Wx+.03,-63.75],0,.1,br);B([Wx,-65.9,Wx+.03,-64.1],1.02,2.12,LC('#8f9290'));B([Wx+.03,-65.86,Wx+.035,-64.14],1.06,2.08,LC('#b7b8b1'));for(const[z,y]of[[-64.6,1.85],[-64.9,1.8],[-64.7,1.65]])B([Wx+.035,z,Wx+.045,z+.02],y,y+.02,dk);
  B([-94.05,-63.0,-93.35,-62.2],0,.012,LC('#7f8485'));
  {const a=[E-.5,-66.9,E,-62.42];sol(a);R(-66.9,-66.32,0,1.95,.48,LC('#dfe2e1'));R(-66.3,-65.42,0,2.02,.5,LC('#d3dde2'));R(-66.24,-65.88,.12,1.92,.505,LC('#8fa0a6'));R(-65.84,-65.48,.12,1.92,.505,LC('#9dacb1'));
   R(-65.4,-62.42,0,2.02,.5,lk);const n=8,g=2.98/n;R(-65.4,-62.42,1.88,2.0,.505,wh);for(let i=0;i<n;i++)for(let k=0;k<7;k++){const z=-65.4+i*g,y=.06+k*.258;R(z+.012,z+g-.012,y,y+.245,.508,l2);R(z+.03,z+.1,y+.08,y+.2,.512,wh);R(z+.16,z+.28,y+.07,y+.18,.512,LC((i*3+k*5)%4?'#7f8a92':'#8fa3b8'))}
   B([E-.44,-62.42,E-.06,-62.41],1.15,1.95,wh)}
  R(-62.3,-61.3,0,2.24,.05,LC('#e9e9e6'));R(-62.22,-61.38,.02,2.16,.07,LC('#f1f1ee'));R(-62.12,-62.02,.98,1.08,.13,LC('#8b8f90'));R(-61.98,-61.7,2.3,2.58,.06,LC('#2f8a57'),19);return 1}
 if(Ty=='evh'&&!f){/* 1階 (動画): 灰茶の細い板の天井に丸い灯り、クリーム色の床、エレベーターの前に黒っぽいマット、左は灰がかったかべに白い紙、右はガラスのけいじ板 */
  skirt();slat(1,q[0]+.1,q[1]+.1,q[2]-.1,q[3]);const X0=q[0]+.1,E=q[2]-.1,wl=LC('#eeeeec'),al=LC('#b4b8b9');
  for(const v of[[q[0],-68,-93.98,-66.9],[-91.2,-68,q[2],-66.9]]){sol(v);B(v,0,3,wl);B([v[0],-66.9,v[2],-66.87],0,.1,br)}B([-93.98,-68,-91.2,-67.9],2.5,3,wl);
  B([X0,-66.9,X0+.03,-63.75],.1,3,LC('#a59f9c'));for(const[z,y,h]of[[-64.35,1.15,.62],[-64.95,1.05,.8],[-65.5,1.1,.7],[-66.05,1.15,.62]])B([X0+.03,z-.42,X0+.036,z],y,y+h,LC('#edeeeb'));B([X0+.036,-65.3,X0+.04,-65.02],1.08,1.3,LC('#c9a29c'));
  B([X0+.02,-63.62,X0+.05,-63.5],1.0,1.42,LC('#2b2e31'));
  B([-93.95,-63.4,-92.75,-61.75],0,.014,LC('#2f3338'));for(let i=0;i<8;i++)for(let j=0;j<11;j++)if((i+j)%2)B([-93.93+i*.147,-63.38+j*.147,-93.8+i*.147,-63.25+j*.147],.014,.018,LC('#3b4047'));
  // 右: 大きなガラスのけいじ板
  {const a=-66.8,b=-62.9;B([E-.11,a,E,b],.92,2.3,al);B([E-.115,a+.05,E-.11,b-.05],1.0,2.24,LC('#d9d9d3'));B([E-.125,(a+b)/2-.015,E-.11,(a+b)/2+.015],.92,2.3,al);for(const[z,y,v,h,cl]of[[-64.2,1.3,.36,.52,'#e8e4d2'],[-64.7,1.36,.34,.5,'#dfe7ea'],[-65.35,1.28,.42,.6,'#4f8fb0'],[-65.9,1.3,.36,.52,'#e5c25a'],[-66.4,1.34,.3,.44,'#efece2']])B([E-.12,z,E-.116,z+v],y,y+h,LC(cl))}
  return 1}
 if(Ty=='evh'){skirt();if(d>5)rack();if(f==2||f==1){// B棟へ出る所: 白い板、ロッカー、木のベンチと丸い机
   if(f==2){const a=[q[2]-.62,-66.9,q[2]-.14,-65.2];if(free(a)){sol(a);B(a,.38,.46,LC('#a8794a'));B([a[2]-.06,a[1],a[2],a[3]],.46,.9,LC('#a8794a'));for(const z of[a[1]+.1,a[3]-.16])B([a[0]+.05,z,a[2]-.02,z+.06],0,.38,dk)}}
   else{const a=[q[2]-.5,-67.4,q[2]-.1,-65.0];if(free(a)){sol(a);B(a,0,1.85,LC('#dfe3e3'));for(let i=0;i<6;i++)for(let k=0;k<5;k++)B([a[0]-.012,a[1]+.03+i*.4,a[0],a[1]+.36+i*.4],.08+k*.35,.39+k*.35,LC('#cdd3d3'))}
    B([q[2]-.15,-64.75,q[2]-.1,-63.55],0,2.2,gr);B([q[2]-.17,-64.68,q[2]-.12,-63.62],.02,2.13,wh);B([q[2]-.2,-63.85,q[2]-.17,-63.72],.98,1.1,gr);B([q[2]-.2,-64.35,q[2]-.12,-63.95],2.35,2.6,LC('#2f8a57'),19)}
   B([q[0]+.1,-67.2,q[0]+.13,-65.6],1,2,gr);B([q[0]+.13,-67.17,q[0]+.14,-65.63],1.03,1.97,LC('#dfe6e5'))}return 1}
 if(Ty=='wc'){// 個室と手洗い
  const wo=/女/.test(c.n),e=wo?0:1,sd=c.r[2]-c.r[0]>c.r[3]-c.r[1],pc=LC(wo?'#e6d5cf':'#cfd8de');if(sd||d<5){const a=[q[0]+.12,q[1]+.12,q[2]-.12,q[1]+1.5];if(free(a)){sol(a);B(a,0,2.05,pc);const n=Math.max(1,Math.floor((a[2]-a[0])/1));for(let i=0;i<n;i++)B([a[0]+.15+i,a[3],a[0]+.8+i,a[3]+.02],.1,1.95,wh)}const b=[q[0]+.12,q[3]-1.4,q[0]+.6,q[3]-.5];if(free(b)){sol(b);B(b,.7,.86,wh);B([q[0]+.11,b[1],q[0]+.13,b[3]],1.1,1.9,LC('#b9cfda'))}return 1}
  const x0=wo?q[0]+.12:q[2]-1.42,a=[x0,q[1]+.12,x0+1.3,q[1]+3.9];if(free(a)){sol(a);B(a,0,2.05,pc);for(let i=0;i<4;i++){const z=a[1]+.12+i*.94;B(wo?[a[2],z,a[2]+.02,z+.66]:[a[0]-.02,z,a[0],z+.66],.1,1.95,wh)}}
  if(!wo)for(let i=0;i<3;i++){const b=[q[0]+.1,q[1]+.6+i*.95,q[0]+.42,q[1]+1.05+i*.95];if(free(b)){sol(b);B(b,.35,1.25,wh)}}
  const b=wo?[q[0]+.12,-63.6,q[0]+.6,-62.2]:[q[2]-.6,-63.6,q[2]-.12,-62.2];if(free(b)){sol(b);B(b,.68,.84,wh);const xm=wo?q[0]+.11:q[2]-.13;B([xm,b[1],xm+.02,b[3]],1.05,1.95,LC('#b9cfda'))}return 1}
 if(Ty=='elob'){skirt();slat(0,q[0]+.1,q[1]+(q[1]<-65?.1:0),q[2],q[3]-.1);
  if(q[1]>-65){// 床の大きな板のつぎ目と点検のふた
   const F=['#d1cdc9','#cecac5','#d3cfcb','#ccc8c3','#d0ccc7'].map(LC);for(let z=q[1]+.02,j=0;z<q[3]-.12;z+=.6,j++)for(let x=q[0]+.02-(j%3)*.4,i=0;x<q[2]-.05;x+=1.2,i++){const a=Math.max(q[0]+.02,x),b=Math.min(q[2]-.02,x+1.2);if(b-a>.02)B([a,z,b,Math.min(q[3]-.1,z+.6)],.03,.0412,F[(i*3+j*2)%5],22)}
   for(const v of[[-93.55,-60.2,-92.75,-60.18],[-93.55,-59.42,-92.75,-59.4],[-93.55,-60.2,-93.53,-59.4],[-92.77,-60.2,-92.75,-59.4]])B(v,0,.043,LC('#4b4a47'));
   // 芯の南のかべ: 案内板と面をそろえ、黒いわくの一覧板と赤いまるの箱
   {const a=[-97.05,-61.1,-94.5,-60.44],z=a[3];sol(a);B(a,0,3,LC('#e9e6dd'));B([a[0]-.02,a[1],a[2],z+.02],0,.09,br);B([-96.35,z,-95.15,z+.03],1.0,1.95,LC('#26292c'));for(let i=0;i<8;i++)for(let j=0;j<9;j++)if((i*5+j*3)%7)B([-96.28+i*.137,z+.03,-96.17+i*.137,z+.032],1.08+j*.092,1.15+j*.092,LC('#b9bfbf'));
    B([-96.95,z,-96.6,z+.05],.75,1.55,LC('#e3e0d7'));B([-96.83,z+.05,-96.72,z+.07],1.33,1.44,C.red);B([-96.83,z+.05,-96.72,z+.065],1.1,1.21,C.red);B([-96.88,z+.05,-96.67,z+.055],.82,1.0,LC('#c9a59c'))}}
  if(q[1]<-65){const a=[q[2]-2.3,-63.6,q[2]-.1,-61.25];if(free(a)){sol(a);B(a,0,3.2,LC('#e4e2dc'));B([a[0]-.02,-62.9,a[0],-61.95],.05,2.05,LC('#d2d6d6'))}wb(1);return 1}
  // 茶色のたて板の仕切りと、その前のベンチ。電光の一覧の代わりに無地の板
  const p=[-104.2,-59.15,-98,-58.9];sol([p[0],p[1],p[2],-58.35]);B(p,0,2.5,LC('#7a4e33'));for(let x=p[0]+.06;x<p[2];x+=.2)B([x,p[1]-.02,x+.1,p[3]+.02],.05,2.5,LC('#8e5d3d'));B([p[0]+.3,p[3],p[2]-.3,-58.37],.38,.46,LC('#a8794a'));for(const x of[p[0]+.5,-101.1,p[2]-.6])B([x,p[3]+.05,x+.08,-58.45],0,.38,dk);
  guideL();for(const[x,z]of[[-106.2,-53],[-99.6,-52.6]]){const a=[x-.55,z-.55,x+.55,z+.55];if(!free(a,.3))continue;sol(a);B(a,.66,.7,LC('#d9d2c4'));B([x-.05,z-.05,x+.05,z+.05],0,.66,gr);for(const[i,j]of[[-1,0],[1,0]])chair(x+i*.85,z,i,0,LC('#b98e5c'))}return 1}
 function guideL(){guide()}
 if(Ty=='comm'){skirt();const sid=X;
  {const F=['#9b9995','#a19f9b','#97948f','#a6a4a0','#9d9a95'].map(LC),jt=LC('#8b847e');B([q[0]+.02,q[1]+.02,q[2]-.02,q[3]-.1],.002,.006,jt);for(let z=q[1]+.02,j=0;z<q[3]-.12;z+=.6,j++)for(let x=q[0]+.02-(j%3)*.4,i=0;x<q[2]-.05;x+=1.2,i++){const a=Math.max(q[0]+.02,x),b=Math.min(q[2]-.02,x+1.194);if(b-a>.02)B([a,z,b,Math.min(q[3]-.1,z+.594)],.004,.01,F[(i*3+j*2)%5],22)}
   const cw=LC('#e9e8e4');B([q[0]+.1,q[1]+.02,q[2]-.1,q[3]-.1],3.16,3.2,cw,22);B([q[0]+.1,(q[1]+q[3])/2+.6,q[2]-.1,(q[1]+q[3])/2+1.0],2.98,3.16,cw);
   for(let x=q[0]+1;x<q[2]-.5;x+=1.9)for(const z of[q[1]+1.0,q[1]+2.7,q[3]-1.1])B([x-.075,z-.075,x+.075,z+.075],3.145,3.165,LC('#fff1d8'),19);
   for(const[x,z]of[[(q[0]+q[2])/2-1.6,q[1]+1.9],[(q[0]+q[2])/2+1.4,q[3]-1.4]]){B([x-.5,z-.5,x+.5,z+.5],3.12,3.165,LC('#d3d3cf'));for(const k of[-.36,.34]){B([x-.36,z+k,x+.36,z+k+.03],3.115,3.121,dk);B([x+k,z-.36,x+k+.03,z+.36],3.115,3.121,dk)}}
   if(f>1&&w>4.5)for(const[p,s]of[[q[0]+.1,1],[q[2]-.1,-1]]){const c0=LC('#cdc6ba'),c1=LC('#c6bfb3');for(let z=q[1]+.12,i=0;z<q[3]-.2;z+=.92,i++){const R=(t,a,b)=>s>0?[p,a,p+t,b]:[p-t,a,p,b];B(R(.03,z,Math.min(q[3]-.12,z+.91)),.1,3.1,i%2?c0:c1,22);for(const y0 of[.45,1.35,2.25])for(const u of[.12,.79])B(R(.034,z+u-.012,z+u+.012),y0,y0+.024,dk)}}
   if(f>1&&w>4.5)for(let x=q[0]+.5;x<q[2]-1.4;x+=1.7){B([x,q[3]-.17,x+1.62,q[3]-.13],1.3,2.5,LC('#a5b0b8'),16);B([x,q[3]-.19,x+1.62,q[3]-.11],2.5,2.58,LC('#e3e3df'))}}
  if(f==1){// 2階: 茶色い板の壁、木の机といす。西がわは渡りろうかへの通り
   {const gl=LC('#8f999c'),g2=LC('#aab3b5'),W=(ax,c,a,b,g=1)=>{const R=(u0,u1,t0,t1)=>{const p=c+Math.min(t0*g,t1*g),r=c+Math.max(t0*g,t1*g);return ax?[p,u0,r,u1]:[u0,p,u1,r]},n=Math.max(1,Math.round((b-a)/1.7));B(R(a,b,.1,.13),.1,3.2,gl);for(let i=0;i<n;i++)B(R(a+(b-a)*(i+.52)/n,a+(b-a)*(i+.97)/n,.13,.135),.12,3.18,g2);for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;B(R(u-.05,u+.05,.1,.19),0,3.25,wh)}for(const v of[.06,.95,1.75,2.5,3.2])B(R(a,b,.1,.18),v-.035,v+.035,wh)};
    W(1,q[0],q[1]+.12,q[3]-.12);{const k=G.cells[1].find(k=>k.n.startsWith('A210')),us=k.dr.filter(v=>!v.ax&&Math.abs(v.c-q[1])<.2).map(v=>v.u);let u=k.r[0]+.1;const e=q[0]-.02;for(const v of us){if(v-1-u>.6)W(0,q[1],u,v-1,-1);u=v+1}if(e-u>.6)W(0,q[1],u,e,-1)}}
   const bx=q[2]-.13;for(let z=q[1]+.15;z<q[3]-.2;z+=.92)B([bx,z,q[2]-.09,z+.9],.1,3.1,LC('#6f6860'),29);
   for(const[x,z]of[[-91.6,-55.4],[-88.6,-55.4],[-91.6,-52.7],[-88.6,-52.7]]){const a=[x-.4,z-.4,x+.4,z+.4];if(!free([a[0]-.5,a[1],a[2]+.5,a[3]]))continue;sol(a);table(a,LC('#e2d2b0'),.72,0);B([x-.04,z-.04,x+.04,z+.04],0,.68,gr);B([x-.26,z-.26,x+.26,z+.26],0,.03,gr);for(const s of[-1,1])chair(x+s*.68,z,s,0,LC('#c0a37c'))}
   const b=[-93.0,-54.9,-92.65,-53.3];if(free(b)){sol(b);B(b,.36,.43,LC('#b3976f'));for(const z of[-54.8,-53.5])B([-92.98,z,-92.68,z+.08],0,.36,dk)}
   stand(-92.3,-57.15);for(let x=-91.6;x<-87.4;x+=1.5)B([x,q[3]-.16,x+1.4,q[3]-.12],1.4,2.6,LC('#9b9a96'),0);return 1}
  // 3階より上: 自動販売機、白いいすの丸い机、濃い灰色のソファと緑のついたて、窓の横の高い机
  if(w<4.5){wallAt(1.1,.8,14,s=>o.vend(s));}else{const a=[q[2]-.95,q[1]+.5,q[2]-.14,q[1]+1.7];if(f==2&&free(a)){sol(a);B(a,0,1.9,wh);B([a[0]-.02,a[1]+.06,a[0],a[3]-.06],.85,1.8,LC('#dfe9ee'),12);for(let k=0;k<4;k++)for(let i=0;i<6;i++)B([a[0]-.03,a[1]+.12+i*.165,a[0]-.02,a[1]+.24+i*.165],.92+k*.22,1.06+k*.22,[C.red,C.blue,C.white,C.leaf,C.orange][(k*3+i)%5]);for(let i=0;i<3;i++){const b=[q[2]-.55,q[1]+1.85+i*.45,q[2]-.14,q[1]+2.25+i*.45];if(free(b)){sol(b);B(b,0,.8,dk);B([b[0]+.05,b[1]+.05,b[2]-.05,b[3]-.05],.8,.88,wh)}}}}
  {const a=[q[0]+.14,q[1]+1.9,q[0]+.64,Math.min(q[3]-.9,q[1]+5.6)];if(free(a)){sol([a[0],a[1],a[2]+.45,a[3]]);B(a,1,1.05,LC('#3a302b'));for(const z of[a[1]+.05,a[3]-.12])B([a[2]-.09,z,a[2]-.03,z+.06],0,1,dk);for(let z=a[1]+.45;z<a[3]-.2;z+=.85){B([a[2]+.08,z-.17,a[2]+.4,z+.17],.68,.73,LC('#46332a'));for(const[i,j]of[[0,-1],[0,1],[1,-1],[1,1]])B([a[2]+.1+i*.25,z+j*.13-.015,a[2]+.13+i*.25,z+j*.13+.015],0,.68,dk)}}}
  const n=Math.max(1,Math.floor((w-3.6)/2.9));for(let i=0;i<n;i++)for(let j=0;j<2;j++){const x=q[0]+2.75+i*2.9,z=q[1]+2.35+j*2.6,a=[x-.55,z-.55,x+.55,z+.55];if(x>q[2]-1.75||!free(a))continue;sol(a);if(j&&i%2==0||n==1&&j){B([x-.55,z-.5,x+.55,z+.45],0,.4,LC('#4b4f54'));B([x-.55,z+.2,x+.55,z+.45],.4,.75,LC('#4b4f54'));for(const[u,h]of[[-.27,1.75],[.27,1.45]]){for(const[k,e]of[[.21,0],[.17,.09],[.1,.15]])B([x+u-k,z+.5-.03,x+u+k,z+.5+.03],.1,h+e,LC('#455a49'))}continue}
   const g=LC('#a9adb0');B([x-.5,z-.3,x+.5,z+.3],.68,.72,g);B([x-.3,z-.5,x+.3,z+.5],.68,.721,g);B([x-.42,z-.42,x+.42,z+.42],.68,.719,g);B([x-.05,z-.05,x+.05,z+.05],0,.68,dk);B([x-.25,z-.25,x+.25,z+.25],0,.03,dk);for(const[i2,j2]of[[-1,0],[1,0]])chair(x+i2*.8,z+j2*.8,i2,j2,wh)}
  stand((q[0]+q[2])/2+.4,q[1]+.75);return 1}
 if(Ty=='b107')return ((q0,B0_,sol0,free0)=>{// B107: 棟いっぱいの大きい教室。ななめの格子の梁とひし形の灯り、前(西)に2枚の白板と低いくぼみ、長机の列が3つ、右(北)に高い窓 (写真から)
  const w=q0[3]-q0[1],d=q0[2]-q0[0],q=[0,0,w,d],M=a=>[q0[0]+a[1],q0[3]-a[2],q0[0]+a[3],q0[3]-a[0]],B=(a,...e)=>B0_(M(a),...e),sol=a=>sol0(M(a)),free=(a,m)=>free0(M(a),m),H=c.top||3.9;
  const cr=LC('#ece9e0'),wd2=LC('#6d4a33'),wd3=LC('#94664a'),cl=LC('#17171a'),pp=LC('#d9cfb4'),ch=LC('#ddd6bd'),lg=LC('#2b2b2e'),rd=LC('#7d2230'),zf=1.35,cx=w/2+.5,wl=LC('#efece4'),nk=LC('#d9d5cb');
  const bar=(x,z,l,t,a,y0,y1,col,mt=0)=>{const p=rotA(q0[0]+z,q0[3]-x,G.a);L.push(p[0],y+y0,p[1],-G.a-a,l,y1-y0,t,32*f+mt,col[0],col[1],col[2],0)},Q=Math.PI/4;
  // ななめの格子の梁。ますごとにひし形の灯り
  const W2=w-.2,D2=d-.2,dg=3.9,s=dg/Math.SQRT2,ox=cx-.1,oz=1.6;for(const g of[1,-1])for(let k=-9;k<14;k++){const c0=k*dg+(g>0?ox+oz+dg/2:ox-oz+dg/2);const P=[];for(const u of[0,W2]){const v=g>0?c0-u:u-c0;if(v>=0&&v<=D2)P.push([u,v])}for(const v of[0,D2]){const u=g>0?c0-v:c0+v;if(u>0&&u<W2)P.push([u,v])}if(P.length<2)continue;const[a,b]=P,l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.4)continue;bar(.1+(a[0]+b[0])/2,.1+(a[1]+b[1])/2,l,.2,g>0?Q:-Q,H-.3,H,cr);bar(.1+(a[0]+b[0])/2,.1+(a[1]+b[1])/2,l,.42,g>0?Q:-Q,H-.12,H,cr)}
  for(let i=-5;i<6;i++)for(let j=-1;j<10;j++){if((i+j)&1)continue;const x=.1+ox+i*dg/2,z=.1+oz+j*dg/2;if(x<.8||x>w-.8||z<zf+.5||z>d-.8)continue;bar(x,z,1.02,1.02,Q,H-.05,H-.02,cr);bar(x,z,.92,.92,Q,H-.08,H-.05,lamp,19)}
  // 前の壁: まん中に白板の壁、両わきに低いくぼみ、その外はななめの壁
  const xa=cx-2.72,xb=cx+2.72,ya=cx-4.65,yb=cx+3.95,lo=2.02;sol([xa,.1,xb,zf]);B([xa,.1,xb,zf],0,H,wl);
  for(const[a,b]of[[ya,xa],[xb,yb]]){B([a,zf-.12,b,zf],lo,H,wl);B([a,.1,b,zf-.12],lo,lo+.06,nk);B([a,.1,b,.14],0,lo,nk)}
  for(const[a,b,g]of[[.1,ya,1],[w-.1,yb,-1]]){const l=Math.hypot(b-a,1.3),an=Math.atan2(1.3,Math.abs(b-a)),n=5;bar((a+b)/2,zf+.65,l,.1,g*an,0,H,wl);bar((a+b)/2,zf+.65,l,.14,g*an,0,.1,br);for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n;sol([Math.min(u,v),.1,Math.max(u,v),zf+1.3*(1-i/n)])}B([b-.05,.1,b+.05,zf],0,H,wl);B([b-g*.6-.2,zf+.28,b-g*.6+.2,zf+.5],H-1.25,H-.95,pp)}
  // 左のくぼみの奥の閉まった戸
  B([xa-.03,.35,xa,1.2],0,1.98,LC('#a59b8b'));B([xa-.05,1.05,xa,1.1],.95,1.05,gr);
  // 白板 (左3.7m、右1.3m)、上の茶色い横木、木の細長いスピーカー、黒いスピーカー
  B([cx-2.52,zf,cx+2.52,zf+.05],.88,2.12,gr);for(const[a,b]of[[cx-2.49,cx+1.17],[cx+1.21,cx+2.49]])B([a,zf+.05,b,zf+.06],.91,2.09,LC('#eef1f0'));B([cx-2.45,zf+.05,cx+2.45,zf+.13],.86,.89,gr);
  B([cx-1.95,zf,cx+1.95,zf+.26],H-.62,H-.32,wd2);for(const g of[-1,1]){B([cx+g*1.6-.14,zf,cx+g*1.6+.14,zf+.2],2.3,H-.62,LC('#b8925f'));B([cx+g*1.22-.1,zf+.02,cx+g*1.22+.1,zf+.2],2.14,2.46,cl)}for(const u of[ya+.6,yb-.5])B([u-.1,zf,u+.1,zf+.04],2.45,2.67,LC('#f4f3ee'));
  // 低い木の台、教卓、パイプいす
  B([cx-2.5,zf+.15,cx+2.1,zf+1.85],0,.03,wd2);{const a=[cx-.75,zf+.95,cx+1.55,zf+1.55];if(free(a)){sol(a);B(a,0,.74,wd3);B([a[0]+.62,a[1],a[2]-.5,a[3]],.74,1.04,wd3);B([a[0]+.58,a[1]-.04,a[2]-.46,a[3]+.04],1.04,1.08,LC('#8a6a48'));B([a[0]+.06,a[3],a[2]-.06,a[3]+.012],.08,.7,LC('#94592f'))}}
  B([cx+1.95,zf+.6,cx+2.4,zf+1.02],.42,.48,cl);B([cx+1.95,zf+.55,cx+2.4,zf+.62],.5,.85,cl);for(const u of[cx+1.98,cx+2.34])for(const v of[zf+.62,zf+.96])B([u,v,u+.03,v+.03],0,.42,gr);
  // 右のくぼみの古いテレビと機械、左のななめの壁の前に黒い布をかけた長い物
  for(const[x,z,l,h]of[[xb+.2,zf-.55,.78,1.5],[xb+1.15,zf+.75,.62,.98]]){const a=[x,z,x+l,z+.6];sol(a);B(a,0,h,cl);B([a[0]+.07,a[3],a[2]-.07,a[3]+.015],h*.55,h-.08,LC('#33383c'))}
  {const a=[1.7,zf+1.35,4.1,zf+1.95];sol(a);B(a,.02,.72,LC('#1e1f22'));B([a[0]-.04,a[1]-.04,a[2]+.04,a[3]+.04],.62,.76,LC('#26272b'))}
  // 右の高い窓: 2枚ずつ。上半分はブラインド、間に柱と黒いカーテン(うらは赤)。いちばん前は外から見えない窓なので、明るいくもりガラスにする
  const X=q0[0],wx=[[-105.4-X,-103.5-X],[-102.4-X,-99.6-X],[-98.7-X,-95.9-X]];B([w-.3,3.0,w-.1,d-.1],H-.36,H-.1,LC('#5a3a28'));
  {const a=-109.2-X,b=-106.4-X;B([w-.13,a,w-.1,b],1.32,H-.36,LC('#dfe8e6'),15);for(const u of[a,(a+b)/2-.05,b-.1])B([w-.2,u,w-.1,u+.1],1.32,H-.36,LC('#e4e3da'));B([w-.2,a,w-.1,b],2.18,2.26,LC('#e4e3da'));B([w-.24,a,w-.1,b],1.24,1.32,LC('#e4e3da'));wx.unshift([a,b])}
  for(const[a,b]of wx){B([w-.18,a+.05,w-.16,b-.05],2.72,H-.36,LC('#cfd6d6'));for(let i=0;i<8;i++)B([w-.19,a+.05,w-.18,b-.05],2.74+i*.1,2.75+i*.1,gr);B([w-.34,b+.06,w-.16,b+.44],1.02,H-.36,cl);B([w-.35,b+.4,w-.15,b+.5],1.02,H-.36,rd)}
  B([w-.62,2.9,w-.42,d-.3],H-.6,H-.4,pp);B([cx+3.2,zf+.1,w-.42,zf+.3],H-.6,H-.4,pp);B([w-.62,zf+.1,w-.42,3.0],H-.6,H-.4,pp);B([cx+3.2,zf,cx+3.4,zf+.3],H-1.0,H-.4,pp);
  for(const[x,z]of[[.5,4.6],[.5,11],[w-1.35,4.0],[w-1.35,10.4]]){B([x,z,x+.75,z+1.6],H-.86,H-.58,LC('#e9e4d2'));B([x+.1,z+.08,x+.65,z+1.52],H-.88,H-.86,LC('#c9c3ae'))}
  // 左前の窓と黒い幕、赤いうら
  B([.1,3.35,.13,4.5],1.0,3.1,LC('#e2eaea'),15);for(const v of[3.3,3.9,4.45])B([.1,v,.17,v+.07],1.0,3.1,LC('#e4e3da'));B([.12,4.55,.26,6.9],.25,H-.36,cl);B([.11,4.5,.27,4.56],.25,H-.36,rd);B([.1,3.2,.3,7.0],H-.36,H-.2,LC('#5a3a28'));
  B([cx-.3,6.4,cx+.3,6.85],H-.72,H-.42,cl);B([cx-.03,6.6,cx+.03,6.7],H-.42,H-.05,dk);
  // 長机の列は3つ: 左に短い列、まん中に長い列、右の窓ぎわにもう1つ。戸の前は空ける
  const top=LC('#eeece6');for(let k=0;k<9;k++)for(const[a,b,n]of[[1.05,3.75,2],[5.1,12.3,4],[13.65,16.5,2]]){const z=zf+3.15+k*1.36;if(a<2&&k>6)continue;const t=[a,z,b,z+.45];sol(t);B(t,.69,.725,top);B([a+.04,z+.03,b-.04,z+.05],.46,.67,lg);for(let i=0;i<n;i++)for(const e of[.12,.88]){const u=a+(b-a)*(i+e)/n;B([u-.03,z+.18,u+.03,z+.25],.05,.69,lg);B([u-.03,z+.02,u+.03,z+.43],.02,.06,lg)}
   for(let i=1;i<n;i++){const u=a+(b-a)*i/n;B([u-.004,z,u+.004,z+.45],.725,.727,gr)}const m=Math.round((b-a)/.6);for(let i=0;i<m;i++){const u=a+(b-a)*(i+.5)/m;B([u-.2,z+.44,u+.2,z+.8],.41,.445,ch);B([u-.2,z+.77,u+.2,z+.81],.5,.79,ch);B([u-.15,z+.79,u+.15,z+.805],.44,.5,ch);B([u-.025,z+.2,u+.025,z+.66],.3,.41,lg)}}
  return 1})(q,B,sol,free);
 if(Ty=='b104'){// 戸の窓から見える部屋 (写真)。中へは入れない。物の並びは窓から見えた所だけ、残りは想像
  const sv=LC('#b9bec0'),nv=LC('#23263a'),bk=LC('#2b2c30'),bd=LC('#8f7a5e'),wl=LC('#e9e8e3'),sky=LC('#dfe9f0'),bl=LC('#c9d3d8'),gn=LC('#7fae86'),cb=LC('#a98a62'),ld=LC('#3a3d42'),S0=q[3]==-85;
  // 白い床に緑の線、天井の灯りとつり下げの棒
  const win=(x,a,b)=>{B([x-.05,a-.06,x,b+.06],.86,2.62,sv);B([x-.06,a,x-.05,b],.92,2.56,sky);for(let y=1.0;y<2.5;y+=.075)B([x-.075,a,x-.06,b],y,y+.03,bl);B([x-.07,(a+b)/2-.025,x-.05,(a+b)/2+.025],.92,2.56,sv)},cur=(x,a,b)=>{const n=Math.max(2,Math.round((b-a)/.13));for(let i=0;i<n;i++)B([x-.13-(i%2)*.035,a+(b-a)*i/n,x-.08,a+(b-a)*(i+1)/n],.55,2.66,nv)};
  const rack=(x0,z0,x1,z1,h,n)=>{for(const x of[x0,x1-.03])for(const z of[z0,z1-.03])B([x,z,x+.03,z+.03],0,h,sv);for(let i=0;i<n;i++){const y=.1+(h-.16)*i/(n-1);B([x0,z0,x1,z0+.02],y,y+.05,sv);B([x0,z1-.02,x1,z1],y,y+.05,sv);B([x0,z0,x0+.02,z1],y,y+.05,sv);B([x1-.02,z0,x1,z1],y,y+.05,sv);for(let u=x0+.12;u<x1-.05;u+=.16)B([u,z0,u+.012,z1],y+.02,y+.035,sv)}},
   chair=(x,z,r)=>{for(const[a,b]of[[-.27,0],[.27,0],[0,-.27],[0,.27]])B([x+Math.min(0,a)-.02,z+Math.min(0,b)-.02,x+Math.max(0,a)+.02,z+Math.max(0,b)+.02],.06,.1,sv);for(const[a,b]of[[-.27,0],[.27,0],[0,-.27],[0,.27]])B([x+a-.03,z+b-.03,x+a+.03,z+b+.03],0,.06,bk);B([x-.025,z-.025,x+.025,z+.025],.1,.42,sv);B([x-.24,z-.24,x+.24,z+.24],.42,.5,LC('#d9d8d2'));B(r?[x-.22,z-.27,x+.22,z-.22]:[x-.27,z-.22,x-.22,z+.22],.58,1.02,LC('#7c8088'))};
  if(S0){const e=q[2]-.1;
   win(e,-88.7,-86.95);cur(e,-89.85,-88.75);cur(e,-86.9,-85.15);B([e-.16,q[1]+.1,e-.12,q[3]-.1],2.7,2.74,sv);
   B([-90.9,-86.35,-88.9,-86.29],0,.006,gn);for(let i=0;i<8;i++)B([-88.9+i*.6,-86.38+i*.05,-88.27+i*.6,-86.32+i*.05],0,.006,gn);
   // 白い送風機
   B([-88.75,-88.3,-88.1,-87.8],.1,1.05,LC('#e4e3dd'));B([-88.8,-88.35,-88.05,-87.75],1.05,1.28,LC('#efeee9'));for(let i=0;i<11;i++)B([-88.77,-88.22,-88.75,-87.9],.2+i*.07,.235+i*.07,LC('#8d918f'));for(const x of[-88.7,-88.2])B([x,-88.25,x+.06,-87.85],0,.1,bk);
   chair(-88.0,-87.35,0);chair(-89.0,-88.9,1);chair(-87.55,-88.35,1);
   // 低い黒い本だなと、上の板、段ボール箱、床の長い金具
   B([-86.4,-88.1,-83.9,-87.65],0,.05,bk);for(const y of[.05,.42,.8,1.16])B([-86.4,-88.1,-83.9,-87.65],y,y+.03,ld);for(let i=0;i<=3;i++)B([-86.4+i*.82,-88.1,-86.36+i*.82,-87.65],0,1.19,bk);B([-86.4,-88.1,-83.9,-88.08],0,1.19,bk);for(let i=0;i<6;i++)B([-86.3+i*.36,-88.0,-86.0+i*.36,-87.96],1.19,1.42+(i%3)*.05,bd);B([-85.9,-87.92,-85.45,-87.7],1.19,1.3,wl);
   for(let i=0;i<5;i++)B([-87.6,-87.42+i*.09,-85.2,-87.36+i*.09],.0+(i%2)*.06,.06+(i%2)*.06,sv);B([-86.9,-87.4,-86.45,-87.05],.12,.38,cb);B([-86.9,-87.55,-86.45,-87.4],.36,.38,cb);B([-86.86,-87.36,-86.49,-87.09],.37,.385,bk);
   rack(-84.7,-86.25,-82.95,-85.75,1.95,5);rack(-83.6,-88.0,-82.7,-87.55,1.65,4);
   for(let i=0;i<6;i++)B([-86.3,-86.1+i*.08,-83.9,-86.04+i*.08],(i%3)*.04,.05+(i%3)*.04,sv);B([-86.2,-86.2,-85.85,-85.7],.1,.2,LC('#5f7d6c'));
   for(let i=0;i<7;i++)B([-88.1+(i%2)*.05,-85.75,-86.75+(i%3)*.04,-85.2],i*.075,.055+i*.075,i%2?ld:bk);B([-87.8,-85.65,-87.3,-85.3],.53,.68,LC('#4d6b5a'));
   B([-81.9,-85.65,-81.1,-85.15],0,.85,LC('#dfe1e0'));B([-81.75,-85.6,-81.4,-85.2],.85,1.1,cb);
   // 天井: 映写機、横長の送風の箱、灯り、白い管
   B([-88.35,-87.05,-88.29,-86.99],2.5,2.8,sv);B([-88.55,-87.2,-88.1,-86.85],2.32,2.5,LC('#c5c7c8'));B([-88.1,-87.1,-88.06,-86.95],2.36,2.46,bk);
   for(const x of[-88.9,-85.4,-82])for(const z of[-88.6,-86.2])B([x-.62,z-.13,x+.62,z+.13],2.74,2.79,lamp,19);
   B([-85.6,-88.75,-84.4,-88.35],2.3,2.52,LC('#e4e1d6'));for(const x of[-85.4,-84.62])B([x,-88.57,x+.02,-88.53],2.52,2.8,sv);for(const z of[-88.95,-88.85])B([-90.9,z,q[2]-.15,z+.03],2.5,2.53,wl);
   B([-84.0,-90.05,-82.35,-89.6],0,2.8,wl);cur(-82.2,-90.0,-89.4)
  }else{const e=q[2]-.1;win(e,-92.6,-90.9);win(e,-96.4,-94.4);cur(e,-93.9,-92.7);cur(e,-97.4,-96.5);
   for(const z of[-91.2,-92.3])B([-88.2,z,-87.75,z+.9],0,1.75,LC('#5a6472'));rack(-86.6,-97.35,-84.8,-96.9,1.8,4);for(let i=0;i<3;i++)B([-90.6+i*.95,-97.4,-89.7+i*.95,-96.95],0,1.78,LC('#9aa1a5'));
   B([-91.5,-97.44,-91.46,-96.4],.9,2.6,LC('#7d1f26'));for(const x of[-89.4,-85.6])for(const z of[-95.8,-92.4])B([x-.62,z-.13,x+.62,z+.13],2.74,2.79,lamp,19)}
  skirt();return 1}
 if(Ty=='b102'){// B102: 前(北)に白板、右(東)に窓、茶色の長机、うしろの壁ぞいに折りたたみいす (動画)
  const tp=LC('#4a413a'),pn=LC('#43362e'),lg=LC('#232325'),bl=LC('#3c5468'),cl=LC('#1d1d20'),x0=q[0],z0=q[1],cx=x0+w*.47;const dw=LC('#8f8f8c'),dc=LC('#6f6e6b');B([x0+.1,q[3]-.12,q[2]-.1,q[3]-.1],0,3.16,dw);B([x0+.1,z0+.1,q[2]-.1,z0+.12],0,3.16,LC('#858581'));B([x0+.1,z0+.1,q[2]-.1,q[3]-.1],3.14,3.16,dc);
  {let u=z0+.1;for(const[p,r]of[[-80.4,-79.0],[-74.35,-72.95],[q[3]-.1,0]]){B([x0+.1,u,x0+.12,p],0,3.14,LC('#7f7f7b'));u=r}}
  for(const x of[x0+3.75,x0+8.1]){const a=[x,q[3]-.36,x+.45,q[3]-.1];sol(a);B(a,0,3.14,LC('#999996'));B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]],0,.08,LC('#3c332c'))}B([x0+.1,q[3]-.135,q[2]-.1,q[3]-.12],0,.08,LC('#3c332c'));
  B([cx-3.4,z0+.1,cx+3.4,z0+.15],.95,2.25,gr);B([cx-3.35,z0+.15,cx+3.35,z0+.16],1,2.2,LC('#a9adac'));B([cx-3.4,z0+.1,cx+3.4,z0+.24],.9,.95,gr);
  {const a=[cx+1.6,z0+.62,cx+3.1,z0+1.17];sol(a);B(a,0,.95,pn);B([a[0]-.04,a[1]-.04,a[2]+.04,a[3]+.04],.95,.99,tp)}{const a=[q[2]-1.75,z0+.5,q[2]-.75,z0+1.0];sol(a);B(a,0,.8,lg);B([a[0],a[1]+.2,a[2],a[1]+.28],1.05,1.75,cl)}
  for(let z=z0+2.35;z<q[3]-2.2;z+=1.32)for(const[a,b]of[[x0+1.35,x0+5.75],[x0+7.0,q[2]-1.62]]){const t=[a,z,b,z+.4];sol(t);B(t,.68,.72,tp);B([a,z+.01,b,z+.035],.2,.66,pn);const n=3;for(let i=0;i<n;i++){const u=a+.3+(b-a-.6)*i/(n-1);B([u-.03,z+.05,u+.03,z+.36],0,.68,lg);B([u-.03,z+.36,u+.03,z+.66],0,.42,lg)}B([a+.1,z+.5,b-.1,z+.78],.4,.44,pn);B([a+.1,z+.76,b-.1,z+.79],.44,.8,pn)}
  // 折りたたみいす、柱、カーテン、天井の灯り
  let ci=0;for(let x=x0+2.3;x<q[2]-1.9;x+=.54,ci++){if(ci%5==2||ci%7==6)continue;const a=[x,q[3]-.44,x+.44,q[3]-.12];if(!free(a))continue;sol(a);const ch=LC('#b7bcbe'),b2=ci%3==1?LC('#8b9093'):bl;for(let k=0;k<2+ci%2;k++){const v=q[3]-.42+k*.1,h=.93-k*.02;for(const u of[x,x+.422])for(const[e,y0,y1]of[[0,0,.35],[.022,.35,.7],[.044,.7,h]])B([u,v+e,u+.018,v+e+.018],y0,y1,ch);B([x,v+.044,x+.44,v+.062],h-.018,h,ch);B([x+.03,v+.04,x+.41,v+.056],.68,h-.03,b2);B([x+.04,v+.016,x+.40,v+.034],.24,.6,ci%2?LC('#8b9093'):b2);B([x,v,x+.44,v+.018],.12,.138,ch)}}
  B([q[2]-.3,q[1]+.1,q[2]-.1,q[3]-.1],2.85,2.95,gr);for(let z=z0+.3;z<q[3]-.3;z+=2.95)B([q[2]-.24,z,q[2]-.12,z+.4],.7,2.85,cl);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=x0+2.3+i*4,z=z0+1.8+j*2.9;B([x-.62,z-.13,x+.62,z+.13],3.08,3.14,LC('#8d8d89'));for(const e of[-.06,.05])B([x-.58,z+e-.012,x+.58,z+e+.012],3.065,3.08,LC('#b9bab6'))}
  return 1}
 if(Ty=='lobby'&&B0&&!f){// つき当たりの広間: 緑のけいじ板、赤い座の高いいす、灰色のロッカー、パンフレットの棚、天井の黒い板
  const N=q[1],S=-93.1,gb=LC('#2f7a55');{const wl=LC('#eeefee'),ab=LC('#a3a5a1'),a3=LC('#7f827f'),yl=LC('#d9a53a'),X=-101.25,Wd=z=>rotA(X,z,G.a),gl=(a,b,y0,y1)=>{const p=Wd(a),k=Wd(b);GLS.push([p[0],p[1],k[0],k[1],y0,y1])};
   {const a=[q[0]+.1,-93.2,-93.7,-90];sol(a);B(a,0,3.3,wl);B([a[0],-93.22,a[2]+.02,-93.2],0,.09,br);B([a[2],-93.2,a[2]+.02,-90],0,.09,br)}
   for(const v of[[q[0]+.1,N+.1,q[2]-.1,-93.2],[-93.9,-93.2,q[2]-.1,-90]])B(v,2.76,2.8,LC('#cdc9bf'),11);
   for(const z of[-97.42,-96.42,-94.4,-93.38])B([X-.05,z,X+.05,z+.06],0,2.72,ab);for(const[a,b]of[[-97.4,-93.34]]){B([X-.05,a,X+.05,b],2.14,2.24,ab);B([X-.05,a,X+.05,b],2.66,2.74,ab)}B([X-.05,-95.41,X+.05,-95.35],2.24,2.7,ab);gl(-97.4,-93.34,2.24,2.7);
   for(const[a,b]of[[-97.4,-96.42],[-94.37,-93.36]]){B([X-.05,a,X+.05,b],0,.12,ab);gl(a,b,.12,2.14);sol([X-.06,a,X+.06,b]);for(const y of[1.2,1.29])B([X+.012,a+.04,X+.02,b],y,y+.028,yl)}B([X-.06,-96.36,X+.06,-94.4],0,.012,a3);
   swing(G.a,1,X,-96.36,-94.4,-1,(D,w,P,e0)=>{D(0,w,.02,.14,ab);D(0,w,2.04,2.13,ab);D(0,.06,.14,2.04,ab);D(w-.06,w,.14,2.04,ab);D(w-.012,w,.02,2.13,a3,.026);for(const y of[1.2,1.29])P.push([.06,w-.06,y,y+.028,-.012,.012,yl]);for(const e of[-1,1])P.push([w-.1,w-.065,.9,1.4,e>0?.05:-.08,e>0?.08:-.05,LC('#c3c6c6')]);return[.06,w-.06,.14,2.04]})}B([-100.4,S-.16,-98.2,S-.1],1.0,2.4,wh);B([-100.35,S-.17,-98.25,S-.16],1.05,2.35,gb);B([-99.2,S-.18,-98.85,S-.17],1.5,1.95,wh);
  {const a=[-99.0,S-.72,-98.5,S-.25];sol(a);B(a,.74,.8,LC('#9a3f33'));for(const[x,z]of[[a[0],a[1]],[a[2]-.03,a[1]],[a[0],a[3]-.03],[a[2]-.03,a[3]-.03]])B([x,z,x+.03,z+.03],0,.74,gr);B([a[0],a[1],a[2],a[1]+.02],.3,.33,gr);B([a[0],a[3]-.02,a[2],a[3]],.3,.33,gr)}
  {const a=[-101.0,S-.62,-100.5,S-.12];sol(a);B(a,0,1.85,LC('#7f8f98'))}{const a=[-101.05,N+.15,-100.65,N+.62];if(free(a)){sol(a);B(a,0,1.25,LC('#c9b9a8'))}}
  {const a=[-95.93,N+.12,-95.12,N+.5];sol(a);B(a,.08,.14,dk);for(const x of[a[0],a[2]-.03])B([x,N+.14,x+.03,N+.44],0,1.75,dk);for(let j=0;j<6;j++)for(let i=0;i<5;i++){B([a[0]+.05+i*.165,N+.2+(5-j)*.03,a[0]+.19+i*.165,N+.22+(5-j)*.03],.22+j*.25,.42+j*.25,[wh,LC('#d8c6a8'),LC('#b9cfe0'),LC('#d98a7a'),LC('#9fb79a')][(i*3+j*7)%5])}B([a[0],N+.16,a[2],N+.18],.14,1.75,LC('#33363a'))}
  for(const x of[-99.9,-97.2])B([x-.65,-96,x+.65,-94.7],2.74,2.757,LC('#33383d'));skirt();for(const z of[-93.2,-97])B([-92.6,z,-92.44,z+1.25],2.66,2.76,lamp,19);
  // 右のかべの、奥までつづくガラス戸のけいじ板
  {const x=q[2],kb=(a,b)=>{B([x-.24,a,x-.1,b],.89,2.33,LC('#c3c5c3'));B([x-.25,a+.06,x-.24,b-.06],.99,2.27,gb);B([x-.27,a,x-.24,b],.89,.97,LC('#8f9496'));B([x-.26,a,x-.24,b],2.27,2.33,LC('#a7a69c'));const n=Math.round((b-a)/1.5);for(let i=1;i<n;i++)B([x-.265,a+(b-a)*i/n-.012,x-.24,a+(b-a)*i/n+.012],.95,2.28,LC('#5f8a76'));for(let i=0,u=a+.2;u<b-.4;i++,u+=.42)B([x-.256,u,x-.25,u+.27],1.13+(i*7%3)*.2,1.47+(i*7%3)*.2,[wh,LC('#e7d9a8'),LC('#c9dbe6'),LC('#e6c6bf')][i*5%4])};kb(-96.3,-90.2);
   // 奥の戸: ベージュの引き戸。窓と上の窓は赤いカーテン、白い紙が1枚 (字なし)。閉じたまま
   const y=x-.1,fr=LC('#8f8679'),be=LC('#a89b89'),rd=LC('#7d1f26'),r2=LC('#631820'),F=(a,b,y0,y1,t,k)=>B([y-t,a,y,b],y0,y1,k);F(-97.5,-97.36,0,2.76,.05,fr);F(-96.42,-96.33,0,2.76,.05,fr);F(-97.36,-96.42,2.1,2.24,.045,fr);F(-97.36,-96.42,2.7,2.76,.045,fr);F(-97.36,-96.42,2.24,2.7,.012,be);F(-97.3,-96.48,2.32,2.64,.016,rd);F(-97.36,-96.42,0,2.1,.02,be);for(let i=0;i<9;i++){F(-97.24+i*.079,-97.2+i*.079,1.06,1.94,.026,i%2?rd:r2);F(-97.2+i*.079,-97.161+i*.079,1.06,1.94,.023,rd)}F(-97.27,-97.24,1.03,1.97,.028,fr);F(-96.53,-96.5,1.03,1.97,.028,fr);F(-97.27,-96.5,1.94,1.97,.028,fr);F(-97.27,-96.5,1.03,1.06,.028,fr);F(-96.86,-96.58,1.3,1.68,.03,LC('#e6dfca'))}
  for(const v of[[-92.65,-94.6,-91.95,-94.58],[-92.65,-93.52,-91.95,-93.5],[-92.65,-94.6,-92.63,-93.5],[-91.97,-94.6,-91.95,-93.5],[-92.4,-94.5,-92.2,-94.46],[-92.4,-93.64,-92.2,-93.6]])B(v,0,.012,LC('#6f6d66'));return 1}
 if(Ty=='bclass'){board(7);rows(3.4,1.5,LC('#b98a58'),LC('#a97b4c'),0);return 1}
 if(Ty=='cor'){
  if(!f&&(q[0]==-93.9&&d>12||q[1]==-75.8&&q[3]==-68||q[1]==-75.8&&q[3]==-72||q[3]==-68&&q[1]==-72)){/* B棟1階のろうか (動画): 白いかべ、こげ茶の巾木、まん中に長い灯り。A棟を出てすぐは両がわ窓、つぎに分別のごみ箱と B102、その奥は緑のけいじ板が両がわ、ベージュの戸、つつ形の出っぱり、クリーム色のごみ箱、トイレ */
   const ct=2.75,Z0=q[1],Z1=q[3],E=-91.3,R=-91.4,Lx=-93.7,wl=LC('#eeefee'),sk=LC('#54463c'),al=LC('#b4b8b9'),a2=LC('#8f9496'),gb=LC('#3f7a5c'),bg=LC('#a89b89'),b2=LC('#7a6c5e'),cm=LC('#dcd7c6'),tp=LC('#8f8679'),pc=[LC('#d3d5cf'),LC('#bfa55a'),LC('#6f8fa3'),LC('#c6cbc8'),LC('#b98f86'),LC('#cfcab8'),LC('#8aa396')];
   B([q[0],Z0,q[2],Z1],ct,ct+.04,LC('#cdc9bf'),11);
   const lt=z=>{B([-92.6,z,-92.44,z+1.25],ct-.07,ct,wh);B([-92.56,z+.03,-92.48,z+1.22],ct-.1,ct-.07,lamp,19)},pil=(a,b,x0,x1)=>{sol([x0,a,x1,b]);B([x0,a,x1,b],0,ct,wl);B([x0-.02,a-.02,x1+.02,b+.02],0,.09,sk)};
   // 緑のけいじ板: 銀のわくの引きちがいのガラス、下に受けの箱
   const kase=(s,x,a,b,y0=.98,y1=2.2,col=gb)=>{const F=(u0,u1,v0,v1,t0,t1,cl)=>B(s>0?[x-t1,u0,x-t0,u1]:[x+t0,u0,x+t1,u1],v0,v1,cl);F(a,b,y0,y1,0,.13,al);F(a+.05,b-.05,y0+.1,y1-.06,.13,.135,col);const n=Math.max(1,Math.round((b-a)/.92));for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;F(Math.max(a,u-.022),Math.min(b,u+.022),y0,y1,.13,.16,al)}F(a,b,y1-.06,y1,.13,.17,al);F(a,b,y0,y0+.1,.13,.17,a2);if(col==gb)for(let i=0,u=a+.14;u<b-.36;i++,u+=.33+(i*5%3)*.05){if(i%6==3)continue;const v=y0+.18+(i*7%3)*.1;F(u,u+.25,v+.34,v+.68,.136,.14,pc[i*5%7]);if(i%3)F(u+.02,u+.23,v,v+.29,.136,.14,pc[(i*3+2)%7])}/* ガラスにうつる灯り */if(col==gb)for(let u=a+.5;u<b-.6;u+=1.9)F(u,u+.5,y1-.34,y1-.31,.141,.143,LC('#dfe9e2'))};
   if(Z0>-76){// A棟を出てすぐ。左右とも窓
    const V=[[-71.5,-69.2]],sky=LC('#e2edf6'),sg=LC('#b4bfc2'),X0=-93.98;if(Z1==-68){
     // 左: 低い窓
     sol([q[0],-72,X0,-68]);let u=-72;for(const[p,r]of V){B([q[0],u,X0,p],0,ct,wl);B([q[0],p,X0,r],0,.95,wl);B([q[0],p,X0,r],2.05,ct,wl);const g=X0-.16;B([g-.03,p,g,r],.95,2.05,sky);B([g,p,g+.004,r],.95,1.3,LC('#cfd3d0'));for(let i=0;i<=3;i++){const k=p+(r-p-.05)*i/3;B([g,k,g+.05,k+.05],.95,2.05,al)}for(const v of[.95,2.0])B([g,p,g+.05,r],v,v+.05,al);B([g,p,X0+.03,r],.92,.95,LC('#d5d8d9'));u=r}B([q[0],u,X0,-68],0,ct,wl);B([X0,-72,X0+.025,-68],0,.09,sk);
     // 右: 大きな窓
     {const x=E,p=-71.6,r=-69.1;B([x,-72,q[2],p],0,ct,wl);B([x,r,q[2],-68],0,ct,wl);B([x,p,q[2],r],0,.42,wl);B([x,p,q[2],r],2.62,ct,wl);B([x+.05,p,x+.07,r],.42,2.62,sg);B([x+.045,p,x+.05,r],.42,.85,LC('#5f6a55'));for(let i=0;i<=3;i++){const k=p+(r-p-.06)*i/3;B([x-.01,k,x+.05,k+.06],.42,2.62,al)}for(const v of[.42,1.98,2.56])B([x-.01,p,x+.05,r],v,v+.06,al);B([x-.05,p,x+.05,r],.39,.42,al);B([x-.025,-72,x,-68],0,.09,sk)}
     // 戸のない灰色のわくと、床の金具
     for(const[a,b]of[[X0,-93.86],[-91.3,-91.2]]){B([a,-68.1,b,-67.98],0,2.5,a2);sol([a,-68.1,b,-67.98])}B([X0,-68.1,-91.2,-67.98],2.42,2.5,a2);B([X0,-68.1,-91.2,-67.98],2.5,ct+.3,wl);B([-93.86,-68.16,-91.3,-67.94],0,.012,LC('#6f7272'));
     lt(-70.6);B([-93.5,-69.1,-92.9,-68.5],ct-.012,ct,LC('#cfcdc6'))}
    if(Z0==-75.8){const xo=-94.62;
     pil(-72.45,-71.95,q[0],-93.72);pil(-72.4,-71.95,E-.16,q[2]);
     // 左のくぼみ: 窓の下に分別のごみ箱とつつ形のごみ箱
     sol([q[0],-75.8,xo,-72.4]);B([q[0],-75.8,xo,-72.4],0,1.05,wl);B([q[0],-75.8,xo,-72.4],2.05,ct,wl);B([q[0],-75.8,xo,-75.5],0,ct,wl);B([xo-.2,-75.5,xo-.16,-72.4],1.05,2.05,LC('#dfe8ee'));for(let i=0;i<=4;i++){const k=-75.5+3.05*i/4;B([xo-.16,k,xo-.1,k+.05],1.05,2.05,al)}for(const v of[1.05,2.0])B([xo-.16,-75.5,xo-.1,-72.4],v,v+.05,al);B([xo,-75.8,xo+.025,-72.4],0,.09,sk);
     for(let i=0;i<3;i++){const a=[xo+.04,-73.0-i*.5,xo+.5,-72.54-i*.5];sol(a);B(a,0,.7,LC('#aeb2b5'));B([a[0],a[1],a[2]-.12,a[3]],.7,.98,LC('#c3c6c8'));B([a[2]-.12,a[1],a[2],a[3]],.7,.82,LC('#c3c6c8'));B([a[2]-.13,a[1]+.03,a[2]-.02,a[3]-.03],.82,.9,LC(['#3a3d42','#b32630','#2f6f9c'][i]));B([a[2],a[1]+.2,a[2]+.004,a[1]+.25],.05,.6,LC('#8f9497'))}
     for(let i=0;i<2;i++){const x=xo+.27,z=-74.42-i*.47;sol([x-.2,z-.2,x+.2,z+.2]);for(const k of[.2,.16])B([x-k,z-(k==.2?.12:.18),x+k,z+(k==.2?.12:.18)],0,.62,cm);B([x-.12,z-.2,x+.12,z+.2],0,.62,cm);B([x-.17,z-.17,x+.17,z+.17],.62,.66,LC('#c9c4b3'))}
     // 右のかべ
     B([R,-73.02,E+.02,-72.4],0,ct,wl);B([R,-75.8,E+.02,-74.28],0,ct,wl);B([R,-74.28,E+.02,-73.02],2.72,ct,wl);kase(1,R,-72.98,-72.42,1.0,2.25);B([R-.02,-75.8,R,-74.28],0,.09,sk);lt(-74.9)}
    if(Z1==-72||Z1==-68&&Z0==-72||Z0==-75.8)return 1}
   // 左右のかべの厚み。戸の所はへこむ
   const wall=(a,b,D)=>{let u=Z0;for(const[p,r]of D){B([a,u,b,p],0,ct,wl);B([a,p,b,r],2.72,ct,wl);if(p>u)B([a-.02,u,b+.02,p],0,.09,sk);u=r}B([a,u,b,Z1],0,ct,wl);if(Z1>u)B([a-.02,u,b+.02,Z1],0,.09,sk)},D=(...z)=>z.map(v=>[v-.63,v+.63]);
   wall(R,E+.02,D(-86.3,-83.2,-79.7));wall(-93.82,Lx,D(-88.7,-86.3,-81.8,-76.75));
   // 柱の出っぱり
   pil(-85.55,-83.95,-91.62,R);pil(-90,-87.05,-91.62,R);
   // 戸。s 1=右のかべ、-1=左。k 1=上半分ガラス、2=下によろい板、3=トイレ、0=板だけ
   const leaf=(s,u,cl,k,fc=cl,pr=0)=>{const x=s>0?q[2]:q[0],h=rotA(x,u+.56,G.a),n=rotA(0,-1,G.a),kk=rotA(s,0,G.a),gd=LC('#2f3438'),o=[cl[0]*.82,cl[1]*.82,cl[2]*.82],P=k==1?[[0,1,.02,1.05,-.025,.025,cl],[0,.13,1.05,2.0,-.025,.025,cl],[.87,1,1.05,2.0,-.025,.025,cl],[0,1,2.0,2.16,-.025,.025,cl],[.13,.87,1.05,2.0,-.015,.015,gd]]:[[0,1,.02,2.16,-.025,.025,cl]];
    if(k==2){P.push([.16,.84,.14,.5,-.03,.03,o]);for(let i=0;i<6;i++)P.push([.18,.82,.17+i*.055,.2+i*.055,-.036,.036,cl])}if(k==3){P.push([.68,.8,1.1,1.95,-.03,.03,gd]);P.push([.6,.88,.15,.75,-.03,.03,o]);for(let i=0;i<9;i++)P.push([.61,.87,.18+i*.062,.215+i*.062,-.036,.036,cl])}P.push([.9,.96,.96,1.06,-.075,.075,LC('#8d9092')]);SWL.push({f:0,x:h[0],z:h[1],y:.04,n,k:kk,w:1.12,a:0,P:P.map(v=>[v[0]*1.12,v[1]*1.12,...v.slice(2)])});frame(s,u,fc,k!=3,pr)},
    frame=(s,u,fc,tr,pr=0)=>{const x=s>0?q[2]:q[0],a=s>0?R-pr:x+.02,b=s>0?x-.02:Lx+pr,t=[Math.min(a,b),u-.63,Math.max(a,b),u+.63],inn=s>0?[t[0]+.05,t[1],t[2],t[3]]:[t[0],t[1],t[2]-.05,t[3]];for(const z of[u-.66,u+.6])B([t[0]-(s>0?.015:0),z,t[2]+(s>0?0:.015),z+.06],0,2.72,fc);B([t[0]-(s>0?.015:0),t[1],t[2]+(s>0?0:.015),t[3]],2.17,2.25,fc);if(tr){B(inn,2.25,2.66,tr.length?tr:LC('#43484c'));B([t[0]-(s>0?.015:0),t[1],t[2]+(s>0?0:.015),t[3]],2.66,2.72,fc)}else B(inn,2.25,2.72,wl);B([t[0],t[1]+.03,t[2],t[3]-.03],0,.008,LC('#4c4742'))};
   leaf(1,-83.2,bg,2);{const a=-86.86,b=-85.74,F=(u0,u1,y0,y1,c,t=.025)=>B([q[2]-t,u0,q[2]+t,u1],y0,y1,c);F(a-.1,b+.1,0,1.08,bg);F(a-.1,a+.15,1.08,2.04,bg);F(b-.13,b+.1,1.08,2.04,bg);F(a-.1,b+.1,2.04,2.2,bg);for(const[u0,u1,y0,y1]of[[a+.15,b-.13,1.08,1.087],[a+.15,b-.13,2.033,2.04],[a+.15,a+.157,1.08,2.04],[b-.137,b-.13,1.08,2.04]])F(u0,u1,y0,y1,LC('#3f3d3a'),.0265);F(b-.09,b-.05,.9,1.02,LC('#5a5650'),.05);const p=rotA(q[2],a+.15,G.a),r=rotA(q[2],b-.13,G.a);GLS.push([p[0],p[1],r[0],r[1],1.08,2.04]);frame(1,-86.3,bg,LC('#97a6ad'));sol([q[2]-.05,a-.07,q[2]+.05,b+.07]);B([-91.64,-87.17,-91.62,-87.09],1.6,1.86,LC('#dcd6c4'));B([-91.645,-87.15,-91.64,-87.11],1.65,1.8,LC('#d9b13a'))}leaf(-1,-76.75,bg,1);leaf(-1,-81.8,b2,0);leaf(-1,-86.3,cm,3,cm,.07);leaf(-1,-88.7,cm,3,cm,.07);
   frame(1,-79.7,tp,1);B([-91.24,-80.33,-91.2,-79.07],.0,2.17,LC('#1f1c1b'),0,1);
   kase(1,R,-78.98,-74.32);kase(-1,Lx,-81.05,-77.45);kase(1,-91.62,-89.36,-87.24,.85,2.4);kase(1,-91.62,-89.96,-89.46,1.05,2.12,LC('#24408f'));
   // かさ立て、細長い物入れ、配管の箱、消火器の箱
   {const a=[Lx,-81.12,Lx+.34,-80.6];sol(a);B(a,0,.42,LC('#37302b'));B([a[0]+.02,a[1]+.02,a[2]-.02,a[3]-.02],.42,.425,LC('#5b4a38'))}
   {const a=[R-.3,-81.5,R,-80.5];sol(a);B(a,.04,2.42,LC('#c4bcae'));B(a,0,.04,dk);const x=a[0];B([x-.008,-81.01,x,-80.99],.06,2.4,LC('#8d8577'));for(let i=0;i<2;i++){const z=-81.4+i*.5;B([x-.01,z+.06,x,z+.18],1.32,1.52,LC('#3c4348'));B([x-.01,z+.22,x,z+.34],1.32,1.52,LC('#3c4348'));B([x-.02,z+(i?.02:.36),x,z+(i?.045:.385)],.9,1.06,LC('#77726a'))}B([R-.22,-81.3,R,-80.8],2.42,ct,LC('#e6e2d8'))}
   {const a=[R-.24,-82.35,R,-82.0];sol(a);B(a,0,.95,LC('#8f979b'));B([a[0]-.01,a[1]+.05,a[0],a[3]-.05],.1,.9,dk);B([a[0]-.03,a[1]+.11,a[0]-.01,a[3]-.11],.14,.62,C.red);B([R-.02,-82.3,R,-82.2],1.35,1.75,C.red)}
   for(let i=0;i<2;i++){const a=[Lx,-83.75+i*.62,Lx+.44,-83.18+i*.62];sol(a);B(a,.06,.6,LC('#e6dfc8'));B([a[0]-.0,a[1]-.01,a[2]+.012,a[3]+.01],.6,.66,LC('#3b3029'));B([a[0]+.05,a[1]+.05,a[2]-.05,a[3]-.05],.66,.665,LC('#171514'));B(a,0,.06,dk)}
   for(const[z,h]of[[-85.58,C.blue],[-87.98,C.red]]){B([Lx,z-.012,Lx+.22,z+.012],2.28,2.44,LC('#e9e7df'));B([Lx+.03,z-.016,Lx+.19,z+.016],2.3,2.42,h)}
   // 戸の横の黒い名ふだ (字なし)
   for(const[s,z]of[[1,-78.95],[1,-82.5],[1,-85.6],[-1,-77.4]])B(s>0?[R-.32,z-.012,R,z+.012]:[Lx,z-.012,Lx+.32,z+.012],2.3,2.42,LC('#4c4f52'));
   for(const v of[[-92.7,-82.75,-91.95,-82.725],[-92.7,-81.8,-91.95,-81.775],[-92.7,-82.75,-92.675,-81.775],[-91.975,-82.75,-91.95,-81.775],[-92.42,-82.66,-92.24,-82.62],[-92.42,-81.92,-92.24,-81.88]])B(v,0,.012,LC('#6f6d66'));
   B([-92.9,-83.3,-92.3,-82.7],ct-.012,ct,LC('#cfcdc6'));for(const z of[-79.3,-83.6,-87.9])lt(z);return 1}
  if(B0&&!f&&w<3.6&&q[0]<-94){skirt();const T0=.42;{const c=LC('#968f82'),l=q[3]-.3-q[1],u=rotA(0,1,G.a),p=rotA((q[0]+q[2])/2,q[1]+l/2,G.a);L.push(p[0],T0/2-.06,p[1],Math.atan2(-u[1],u[0]),l,.07,q[2]-q[0],0,c[0],c[1],c[2],-(T0-.012))}/* つきあたり: こげ茶の両開きの戸が1組だけ (近づくと開く)、上に横長の窓。左のかべに閉まった茶色いガラスの戸が1枚、右は白いかべの出っぱり (動画) */
   const dd=LC('#6d655c'),d2=LC('#726a61'),z=q[1]+.1,x0=-94.7,x1=-92.8,rx=-92.7,Wd=(x,z)=>rotA(x,z,G.a),gl=(a,b,y0,y1)=>{const p=Wd(a,z),k=Wd(b,z);GLS.push([p[0],p[1],k[0],k[1],y0,y1])};
   for(const[a,b]of[[q[0]+.1,x0],[x1,rx]])B([a,z-.05,b,z+.05],0,3.3,dd);B([x0,z-.05,x1,z+.05],T0+2.16,T0+2.3,dd);B([x0,z-.05,x1,z+.05],T0+2.72,3.3,dd);B([-93.78,z-.05,-93.72,z+.05],T0+2.3,T0+2.72,dd);gl(x0,x1,T0+2.3,T0+2.72);{const o=LC('#989086');B([x0,z-.07,x1,z-.05],T0+2.16,T0+2.3,o);B([x0,z-.07,x1,z-.05],T0+2.72,T0+2.8,o)}
   {const e=q[3]+.02,fy=z=>T0*Math.max(0,1-(z-q[1])/(q[3]-.3-q[1])),gp=LC('#a6a39b'),hb=LC('#8f8475'),hd=LC('#776d60'),pp=LC('#3f4a44');B([rx,q[1]+.05,q[2],e],0,3.3,LC('#ebe9e3'));B([rx,e,q[2],e+.02],0,.1,br);sol([rx,q[1],q[2],e]);
    {const Z0=q[1]+.16,Z1=q[3]-.3,SL=(t,z0,z1,o,h,c)=>{const u=rotA(0,1,G.a),p=rotA(rx-t/2,(z0+z1)/2,G.a),A=fy(z0),E=fy(z1);L.push(p[0],(A+E)/2+o,p[1],Math.atan2(-u[1],u[0]),z1-z0,h,t,0,c[0],c[1],c[2],E-A)};
     for(const[z0,z1]of[[Z0,Z1],[Z1,e]]){SL(.018,z0,z1,0,1.12,gp);SL(.03,z0,z1,1.12,.04,LC('#77736b'));SL(.024,z0,z1,0,.1,br)}for(let i=1;i<4;i++){const z=Z0+i*.96;SL(.0195,z-.004,z+.004,.1,1.02,LC('#85827a'))}}
    {const a=[q[0]+.1,-101.36,q[0]+.52,-100.5],y=fy(-100.9),X=a[2];sol(a);B(a,0,y+1.42,hb);B([a[0],a[1]-.015,X+.015,a[3]+.015],y+1.42,y+1.47,hd);B([X,a[1]+.03,X+.006,a[3]-.03],y+1.1,y+1.11,hd);B([X,a[1]+.05,X+.008,a[3]-.05],y+.1,y+1.05,LC('#857a6c'));B([X,a[1]+.12,X+.03,a[1]+.27],y+1.18,y+1.33,C.red);B([X+.03,a[1]+.16,X+.045,a[1]+.23],y+1.22,y+1.29,LC('#8d2a26'));B([X,a[1]+.36,X+.06,a[1]+.45],y+1.2,y+1.29,LC('#b8342c'));B([X,a[1]+.56,X+.008,a[1]+.7],y+1.18,y+1.32,LC('#6a5f54'));B([X,a[3]-.12,X+.02,a[3]-.09],y+.55,y+.7,LC('#6a5f54'))}
    B([q[0]+.12,q[1]+.13,q[0]+.22,q[1]+.23],0,3.3,pp);B([q[0]+.11,q[1]+.12,q[0]+.23,q[1]+.24],T0+1.55,T0+1.66,LC('#6d6a5e'));B([q[0]+.1,-99.05,q[0]+.24,-98.91],0,fy(-98.98)+.5,C.red);B([q[0]+.13,-99.02,q[0]+.21,-98.94],0,fy(-98.98)+.62,LC('#2c2a28'))}
   swing(G.a,0,z,x0+.01,x1-.01,1,(D,w,P,e0)=>{D(0,w,.01,1.32,dd);D(0,.14,1.32,2.15,dd);D(w-.14,w,1.32,2.15,dd);D(.14,w-.14,2.05,2.15,dd);D(.1,w-.1,.2,1.1,d2,.027);D(w-.012,w,.01,2.15,LC('#2d2824'),.028);/* 外の面は明るい灰茶 (動画) */{const o=LC('#90887d');for(const[a,b,c,d]of[[0,w-.012,.01,1.3],[0,.13,1.3,2.15],[w-.13,w-.012,1.3,2.15],[.13,w-.13,2.06,2.15]])P.push(e0>0?[a,b,c,d,-.036,-.029,o]:[a,b,c,d,.029,.036,o])}for(const e of[-1,1]){P.push([w-.1,w-.045,1.0,1.055,e>0?.03:-.075,e>0?.075:-.03,LC('#c9c4b6')]);P.push([.06,.34,2.06,2.13,e0>0?.03:-.075,e0>0?.075:-.03,LC('#8b8378')])};return[.14,w-.14,1.32,2.05]});for(const s of SWL.slice(-2))s.y=T0;
   {const x=q[0]+.1,a=-100.34,b=-99.3,E=(p,r,y0,y1,t,cl)=>B([x,p,x+t,r],y0+.2,y1+.2,cl);E(a-.08,b+.08,0,2.28,.05,dd);E(a,b,.02,2.2,.07,LC('#6b5a4a'));E(a+.14,b-.14,1.05,2.02,.075,LC('#8d9792'));E((a+b)/2-.02,(a+b)/2+.02,1.05,2.02,.085,LC('#6b5a4a'));E(b-.12,b-.06,.95,1.02,.12,LC('#b9b3a5'))}
   return 1}
  if(f==2&&c.n=='B棟ろうか'){/* B棟3階のろうか (写真): 明るいベージュの床、白いざらざらの天井、右に戸、ロッカー、白い戸、消火せんの箱。左に白板と戸。つきあたりは1段高く、大きな窓とベージュの戸 */
   const ct=2.85,Z0=q[1],Z1=q[3],X0=q[0]+.1,E=q[2]-.1,wl=LC('#eceeec'),w2=LC('#e4e7e6'),bg=LC('#a89d8d'),b2=LC('#8f8576'),sk=LC('#4d463f'),lk=LC('#cbc3b4'),gn=LC('#134a42'),g2=LC('#1e695f'),al=LC('#a7abac');
   B([q[0],Z0,q[2],Z1],ct,ct+.04,LC('#e9e7e1'),11);
   // 左右のかべの厚み。戸の所はへこむ
   const wall=(a,b,D,cl)=>{let u=Z0;for(const[p,r]of D){B([a,u,b,p],0,ct,cl);B([a,p,b,r],2.75,ct,cl);u=r}B([a,u,b,Z1],0,ct,cl);u=Z0+.8;for(const[p,r]of[...D,[Z1,Z1]]){if(p>u)B([a-.02,u,b+.02,p],0,.09,sk);u=r}};
   wall(E-.1,E,[[-87.63,-86.37],[-83.08,-81.82],[-77.18,-75.92]],wl);wall(X0,X0+.1,[[-88.93,-87.67],[-82.73,-81.47]],w2);const R=E-.1,Lx=X0+.1;
   // 戸: 上に横長の小窓、近づくと開く
   const leaf=(s,u,cl,k)=>{const x=s>0?q[2]:q[0],h=rotA(x,u+.56,G.a),n=rotA(0,-1,G.a),kk=rotA(s,0,G.a),o=[cl[0]*.8,cl[1]*.8,cl[2]*.8],P=k==1?[[0,1,.02,1.02,-.025,.025,cl],[0,.12,1.02,2.0,-.025,.025,cl],[.88,1,1.02,2.0,-.025,.025,cl],[0,1,2.0,2.18,-.025,.025,cl],[.12,.88,1.02,2.0,-.015,.015,LC('#34383b')]]:[[0,1,.02,2.18,-.025,.025,cl]];
    if(k==1)P.push([.34,.72,1.32,1.62,-.03,.03,LC('#cbc3ae')]);if(k==2){P.push([.14,.86,.2,.75,-.032,.032,o]);for(let i=0;i<8;i++)P.push([.16,.84,.23+i*.064,.262+i*.064,-.04,.04,cl])}P.push([.9,.96,.96,1.05,-.075,.075,LC('#8d9092')]);SWL.push({f:2,x:h[0],z:h[1],y,n,k:kk,w:1.12,a:0,P:P.map(v=>[v[0]*1.12,v[1]*1.12,...v.slice(2)])});
    const t=s>0?[x-.125,u-.63,x-.02,u+.63]:[x+.02,u-.63,x+.125,u+.63];B(t,2.18,2.3,bg);if(k){B(t,2.68,2.75,bg);B([t[0],t[1],t[2],t[1]+.07],2.3,2.68,bg);B([t[0],t[3]-.07,t[2],t[3]],2.3,2.68,bg);B(s>0?[t[0]+.012,t[1],t[2],t[3]]:[t[0],t[1],t[2]-.012,t[3]],2.3,2.68,LC('#3a3f43'))}else B(t,2.3,2.75,wl)};
   leaf(1,-76.55,bg,1);leaf(1,-82.45,bg,1);leaf(1,-87,LC('#d6d2c8'),0);leaf(-1,-82.1,b2,2);leaf(-1,-88.3,bg,2);
   // ロッカー、消火せんの箱、消火器
   {const a=[R-.28,-85.6,R,-84.55];sol(a);B(a,.04,2.46,LC('#a39b8d'));B(a,0,.04,dk);const x=a[0],F=(p,r,y0,y1,t,cl)=>B([x-t,p,x,r],y0,y1,cl);F(-85.6,-84.55,.04,2.46,.008,lk);for(let i=0;i<2;i++){const z=-85.58+i*.515;for(const[y0,y1]of[[.08,1.12],[1.58,2.42]]){F(z,z+.5,y0,y1,.016,LC('#d3ccbe'));F(i?z+.05:z+.42,i?z+.075:z+.445,y0>1?1.72:.62,y0>1?1.9:.8,.03,LC('#77726a'))}for(const e of[.09,.31]){F(z+e,z+e+.1,1.23,1.5,.02,LC('#e6e3dc'));F(z+e+.02,z+e+.08,1.26,1.47,.024,LC('#3c4348'))}}B([R-.2,-85.6,R,-85.2],2.46,ct,wl)}
   {const a=[R-.2,-89.15,R,-88.65];sol(a);B(a,.06,1.62,LC('#d9d2c4'));B([a[0]-.012,a[1]+.02,a[0],a[3]-.02],.1,1.2,wh);B([a[0]-.012,a[1]+.02,a[0],a[3]-.02],1.24,1.58,wh);B([a[0]-.05,a[1]+.17,a[0],a[1]+.33],1.33,1.49,C.red)}
   B([R-.13,-89.86,R-.01,-89.74],.62,1.1,C.red);B([R-.1,-89.83,R-.04,-89.77],1.1,1.18,dk);B([R-.12,-89.9,R-.02,-89.885],1.45,1.82,C.red);
   // 白板
   {const a=-86.3,b=-83.7;B([Lx,a,Lx+.03,b],1.17,2.15,al);B([Lx+.03,a+.04,Lx+.035,b-.04],1.21,2.11,LC('#f3f6f8'));B([Lx,a+.1,Lx+.08,b-.1],1.15,1.18,al)}
   // つきあたり: 1段高い床、窓、戸
   {const z=Z0-.14,z2=Z0+.1,W=(a,b,y0,y1,cl=wl,e=0)=>B([a,z-e,b,z2+e],y0,y1,cl),P=(x,zz)=>rotA(x,zz,G.a);B([X0,Z0,E,-89.2],0,.3,LC('#cfc7b8'));B([X0,z2,E,z2+.02],.3,.38,sk);
    W(-93.95,-93.5,0,3.3);W(-93.5,-92.76,0,1.15);W(-93.5,-91.3,2.75,3.3);W(-92.76,-92.68,0,2.75,bg);W(-92.68,-91.68,0,.55,wl);W(-91.68,-91.15,0,3.3);W(-91.7,-91.64,.5,2.75,bg,.02);W(-92.72,-92.66,.5,2.75,bg,.02);W(-92.72,-91.64,2.68,2.75,bg,.02);W(-92.72,-91.64,.5,.55,bg,.02);
    for(const x of[-93.52,-92.78])W(x,x+.04,1.13,2.77,bg,.01);for(const v of[1.12,2.73])W(-93.52,-92.74,v,v+.04,bg,.01);{const p=P(-93.48,Z0),k=P(-92.78,Z0);GLS.push([p[0],p[1],k[0],k[1],y+1.16,y+2.73])}
    sol([-93.95,Z0-.15,-93.12,Z0+.1]);
    const h=P(-91.71,Z0),ww=.95,cl=bg,lo=LC('#e2dccf'),V=[[0,ww,.02,.16,-.022,.022,cl],[0,.13,.16,.62,-.022,.022,cl],[ww-.13,ww,.16,.62,-.022,.022,cl],[0,ww,.62,1.36,-.022,.022,cl],[0,.12,1.36,2.0,-.022,.022,cl],[ww-.12,ww,1.36,2.0,-.022,.022,cl],[0,ww,2.0,2.12,-.022,.022,cl],[ww-.1,ww-.04,.98,1.06,-.07,.07,dk],[.12,.46,2.05,2.1,.03,.09,LC('#77756f')],[.6,.82,2.03,2.11,.025,.045,LC('#2f9a62')]];for(let i=0;i<8;i++)V.push([.13,ww-.13,.18+i*.055,.21+i*.055,-.03,.03,lo]);
    SWL.push({f:2,x:h[0],z:h[1],y:y+.55,n:rotA(-1,0,G.a),k:rotA(0,-1,G.a),w:ww,a:0,P:V,g:[.12,ww-.12,1.36,2.0]})}
   // すのこ
   const su=(x0,z0,x1,z1,y0,n,m)=>{B([x0,z0,x1,z1],y0,y0+.04,gn);for(let i=0;i<n;i++)for(let j=0;j<m;j++)B([x0+(x1-x0)*(i+.04)/n,z0+(z1-z0)*j/m+.01,x0+(x1-x0)*(i+.96)/n,z0+(z1-z0)*(j+1)/m-.01],y0+.04,y0+.05,g2)};
   su(-92.22,-86.2,-91.6,-81.75,0,4,7);su(-92.52,-81.75,-91.8,-77.3,0,5,7);
   // B302 のくつ箱 (4つ) と、その上の白板、左の緑のけいじ板、かさ立て (写真。貼り紙は形だけ)
   {const cb=LC('#d6d0c2'),dp=LC('#8d877b'),sh=LC('#3a3330');for(let k=0;k<4;k++){const a=[R-.36,-81.6+k*1.03,R,-80.6+k*1.03];sol(a);B([a[0]+.03,a[1],a[2],a[3]],0,1.42,dp);for(let i=0;i<=5;i++)B([a[0],a[1]+i*.194,a[2],a[1]+i*.194+.03],0,1.42,cb);for(let j=0;j<=6;j++)B([a[0],a[1],a[2],a[3]],j*.23,j*.23+.03,cb);for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i*5+j*3+k)%4==1)B([a[0]+.012,a[1]+.05+i*.194,a[0]+.03,a[1]+.17+i*.194],j*.23+.03,j*.23+.11,sh)}
    B([R-.03,-81.0,R,-79.1],1.52,2.5,al);B([R-.036,-80.96,R-.03,-79.14],1.56,2.46,LC('#e9eef0'));for(const[u,v,h]of[[-79.95,1.62,.5],[-80.35,1.6,.3],[-80.62,1.62,.34],[-80.85,2.1,.24]])B([R-.04,u,R-.036,u+.22],v,v+h,LC('#e2dcc8'));
    B([Lx,-81.0,Lx+.04,-78.7],1.1,2.2,al);B([Lx+.04,-80.95,Lx+.045,-78.75],1.15,2.15,LC('#3f6157'));for(let i=0;i<6;i++)for(let j=0;j<2;j++)if((i*3+j)%5)B([Lx+.045,-80.88+i*.35,Lx+.05,-80.62+i*.35],1.2+j*.48,1.6+j*.48,LC(['#d9d4c8','#cfc3c6','#c9d2d6'][(i+j)%3]));
    B([Lx,-76.55,Lx+.24,-76.0],.5,.53,dk);for(const x of[Lx,Lx+.21])for(const z of[-76.55,-76.03])B([x,z,x+.03,z+.03],0,.53,dk);B([Lx+.08,-76.45,Lx+.14,-76.38],.05,.8,C.red);B([Lx+.09,-76.22,Lx+.16,-76.14],.05,.85,LC('#2c4f9e'))}
   su(-92.75,-89.15,-91.62,-88.62,0,3,4);su(-93.6,-89.85,-93.3,-89.5,.3,2,1);B([-93.7,-89.12,-92.95,-88.92],0,.015,LC('#c9b6a6'));
   B([-92.5,-88.6,-92.4,-86.6],ct-.09,ct-.03,wh);B([-92.47,-88.55,-92.43,-86.65],ct-.12,ct-.09,lamp,19);B([-92.1,-87.3,-91.6,-86.85],ct-.012,ct,LC('#dcdcd6'));B([-92.5,-77.6,-92.4,-76.4],ct-.08,ct,wh);
   return 1}
  if(f==1&&(B0||q[3]==-68&&q[1]==-72)){/* B棟2階のろうか (写真): 灰色の床、白い平らな天井、左は柱と窓。中ほどは暗く、北の端はまた明るい。つきあたりの右に外階段への戸。窓と箱の数は写真から、窓の外は明るい板で表す */
   const wl=LC('#eceeee'),al=LC('#a4a9ac'),sk=LC('#69665f'),sky=LC('#f4f8fb'),E=q[2]-.1,ct=2.64,Z0=q[1],Z1=q[3],dark=q[0]>-94.5,top=(a,b,cl)=>B([q[0],a,q[2],b],ct,ct+.04,cl),lt=z=>B([-92.6,z,-92.3,z+.3],ct-.07,ct,lamp,19);
   // 左のかべの厚み。窓 [a,b] の所だけへこませる
   const left=(x0,xf,a,b,V)=>{sol([x0,a,xf,b]);let u=a;for(const[p,r]of V){B([x0,u,xf,p],0,ct,wl);B([x0,p,xf,r],0,.95,wl);B([x0,p,xf,r],2.08,ct,wl);const g=xf-.13;B([g-.03,p,g,r],.95,2.08,sky);for(const k of[p,(p+r)/2-.02,r-.05])B([g,k,g+.04,k+.05],.95,2.08,al);for(const y of[.95,2.04])B([g,p,g+.04,r],y,y+.04,al);B([g,p,xf+.02,r],.93,.96,LC('#d5d8d9'));u=r}B([x0,u,xf,b],0,ct,wl);B([xf,a,xf+.025,b],0,.09,sk)};
   const side=(x,s,a,b,cl,y0,y1)=>{/* 戸をよけて壁に色をのせる */const g=c.dr.filter(v=>v.ax&&Math.abs(v.c-(s>0?q[0]:q[2]))<.2).map(v=>[v.u-.62,v.u+.62]).sort((m,n)=>m[0]-n[0]);let u=a;const S=(m,n)=>{if(n-m>.08)B(s>0?[x,m,x+.02,n]:[x-.02,m,x,n],y0,y1,cl)};for(const v of g){if(v[1]<a||v[0]>b)continue;S(u,v[0]);u=Math.max(u,v[1])}S(u,b)};
   if(Z0<-100){// 北の端
    left(q[0],-93.98,Z0,Z1,[[-104.6,-102.9],[-101.0,-99.2],[-97.2,-95.4],[-93.4,-91.6]]);for(const z of[-102.3,-98.5,-94.7]){B([-93.98,z,-93.8,z+.5],0,ct,wl);B([-93.8,z,-93.775,z+.5],0,.09,sk);sol([-93.98,z,-93.8,z+.5])}
    const z=Z0+.1,W=(a,b,y0,y1,t,cl)=>B([a,z,b,z+t],y0,y1,cl);W(-93.98,-92.86,0,ct,.03,wl);W(-93.8,-92.98,.95,2.42,.045,sky);for(const x of[-93.84,-92.98])W(x,x+.04,.93,2.46,.06,al);for(const y of[.93,2.42])W(-93.84,-92.94,y,y+.04,.06,al);W(-93.98,-92.9,0,.09,.05,sk);
    W(-92.86,-91.68,2.08,2.46,.05,LC('#8f9193'));for(let i=0;i<6;i++)W(-92.8,-91.74,2.12+i*.055,2.14+i*.055,.06,LC('#77797b'));W(-92.86,-91.6,2.46,ct,.03,wl);
    for(const[a,b]of[[-93.2,-92.74],[-91.74,-91.6]]){B([a,Z0-.13,b,z],0,2.1,wl);}/* 戸の両わきの細いかべは絵だけ。当たりは外のかべの戸の幅で足りる */for(const x of[-92.78,-91.76])B([x,Z0-.12,x+.04,z+.05],0,2.1,al);B([-92.74,Z0-.1,-91.74,z],0,.02,al);
    {const h=rotA(-91.77,Z0,G.a),n=rotA(-1,0,G.a),k=rotA(0,-1,G.a),ww=.96,cl=LC('#e4e5e6');SWL.push({f:1,x:h[0],z:h[1],y,n,k,w:ww,a:0,P:[[0,ww,.02,2.06,-.022,.022,cl],[ww-.012,ww,.02,2.06,-.026,.026,LC('#8d9092')],[.02,ww-.3,2.0,2.04,-.06,-.02,LC('#77797b')],[ww-.13,ww-.07,.95,1.03,-.07,.07,dk],[ww-.13,ww-.08,1.22,1.29,-.035,.035,dk]]})}
    side(E,-1,Z0+.1,Z1,sk,0,.09);top(Z0,Z1,wl);for(const v of[-103,-98,-93])lt(v);return 1}
   if(dark){// 中ほど: 南の半分は明かりが消えて暗い
    const m=-84.7,dw=LC('#a3a7ac'),x=q[0]+.1;side(x,1,m,Z1,dw,0,ct);side(E,-1,m,Z1,LC('#b4b8bd'),0,ct);side(x,1,Z0,Z1,sk,0,.09);side(E,-1,Z0,Z1,sk,0,.09);top(m,Z1,LC('#94979b'));top(Z0,m,wl);
    B([x,m-.1,x+.14,m+.06],0,ct,LC('#3b3f45'));B([x,m-.06,E,m+.02],2.5,ct,LC('#c9cccd'));B([E-.09,m,E-.03,m+1.05],0,2.42,LC('#24262a'));sol([E-.09,m,E,m+1.05]);B([x,m-1.0,x+.03,m-.6],2.1,2.48,LC('#7b7774'));
    {const b=[x+.02,-87.7,x+.4,-87.25];if(free(b)){sol(b);B(b,.05,.92,LC('#bdbcab'));B(b,.92,.98,dk);B(b,0,.05,dk)}}lt(-79);lt(-88);return 1}
   // A棟を出てすぐ
   const V=[[-74.5,-73.0],[-71.1,-69.4]].filter(v=>v[0]>Z0&&v[1]<Z1);left(q[0],-94.1,Z0,Z1,V);for(const z of[-72.55,-75.75])if(z>=Z0-.05&&z<Z1){sol([-94.1,z,-93.85,z+.55]);B([-94.1,z,-93.85,z+.55],0,ct,wl);B([-93.85,z,-93.825,z+.55],0,.09,sk)}
   side(E,-1,Z0,Z1,sk,0,.09);top(Z0,Z1,wl);lt(Z0+1.6);B([-93.6,Z0+2.1,-93.0,Z0+2.7],ct-.015,ct,LC('#dfe1e0'));
   if(Z0<-73)for(let i=0;i<3;i++){const a=[-94.05,-74.95+i*.56,-93.6,-74.47+i*.56];sol(a);B(a,.05,.72,LC(i==1?'#aeb4ba':'#dfe0dc'));B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],.72,.8,i==0?wh:dk);B(a,0,.05,dk)}
   return 1}
  if(B0){// B棟: すのこ、くつ箱、けいじ板
   const e=q[2]-.12,gn=LC('#1f7a68');if(d>12&&w>4){for(let z=q[1]+.1;z<q[3]-1.2;z+=.62){const near=c.dr.some(v=>v.ax&&Math.abs(v.c-q[2])<.2&&Math.abs(v.u-z-.3)<1.35),a=[e-.36,z,e,z+.6];if(!near&&!ob.some(b=>b[0]<a[2]&&b[2]>a[0]&&b[1]<a[3]&&b[3]>a[1])){sol(a);B(a,0,1.32,LC('#d9d2c2'));for(let k=0;k<4;k++)for(let i=0;i<2;i++)B([a[0]-.012,z+.03+i*.29,a[0],z+.27+i*.29],.1+k*.3,.34+k*.3,LC((i*3+k*5)%7<2?'#4d4a47':'#aaa294'))}
     B([e-1.02,z,e-.42,z+.62],.0,.045,gn);for(let i=0;i<2;i++)B([e-1.02,z+.03+i*.31,e-.42,z+.28+i*.31],.045,.055,LC('#2b8f7b'))}
    B([q[0]+1.3,q[1]+.3,q[0]+2.5,q[1]+1.1],0,.02,LC('#6e7142'))}
   cork(d>w?2:1);wb(1);for(let z=q[1]+1;z<q[3]-1;z+=3.4){const x=(q[0]+q[2])/2;B([x-.045,z,x+.045,z+1.25],3.2,3.29,wh);B([x-.018,z+.03,x+.018,z+1.22],3.14,3.176,lamp,19)}return 1}
  if(c.n=='わたりろうか'){/* C棟との境: 白い壁 */const z=q[3]-.26;B([q[0]+.1,z,-95.2,z+.1],0,3.3,wh);B([-93,z,q[2]-.1,z+.1],0,3.3,wh);B([-95.2,z,-93,z+.1],2.78,3.3,wh)}
  skirt();if(f||w>10||d>10)rack();
  // エレベーターの横に、案内板と白いごみ箱
  if(q[0]<-95&&q[2]>-94&&w>20){guide();bins(-96.6,q[1]+.12);
   if(f>1){// 南のかべの白板 (写真: 紙が何枚かはってある。絵だけの四角)、北のかべから出る柱。どちらも戸と戸の間に置く
    const gap=(c0,n,mg)=>{const u=c.dr.filter(e=>!e.ax&&Math.abs(e.c-c0)<.06).map(e=>e.u).concat(open.filter(o=>o[0]==(c0==q[1]?1:3)).flatMap(o=>[o[1],o[2]]),[q[0],q[2]]).sort((a,b)=>a-b),g=[];for(let i=1;i<u.length;i++)if(u[i]-u[i-1]>n+mg*2)g.push([u[i-1]+mg,u[i]-mg]);return g};
    const z=q[3]-.1,al=LC('#a9adb0'),S=gap(q[3],1.75,.75),near=(g,x,n)=>{let b=null;for(const v of g){const a=Math.max(v[0],Math.min(v[1]-n,x));if(!b||Math.abs(a-x)<Math.abs(b-x))b=a}return b};let la=null;
    for(const[x,n]of[[-84.7,7],[-98.3,f==2||f==6?0:3]]){const a=near(S,x,1.75);if(a==null||la!=null&&Math.abs(la-a)<2)continue;la=a;B([a,z-.035,a+1.75,z],.93,2.0,al);B([a+.04,z-.045,a+1.71,z-.035],.97,1.96,LC('#e3e6e6'));B([a+.05,z-.1,a+1.7,z-.035],.9,.93,al);
     for(let i=0;i<n;i++)B([a+.14+(i%4)*.4,z-.05,a+.14+(i%4)*.4+.22+(i%3)*.04,z-.045],1.08+(i>>2)*.44-(i%2)*.04,1.42+(i>>2)*.44,LC(['#5d5a58','#c9c4b6','#b9c6c9','#7d8790','#cfcabd','#8f7f78','#d5d6d2'][i]))}
    const N=gap(q[1],.5,.95);let lx=null;for(const x of[-85.6,-81.6]){const a=near(N,x,.5);if(a==null||Math.abs(a-x)>2.5||lx!=null&&Math.abs(lx-a)<2.5)continue;lx=a;const v=[a,q[1]+.02,a+.5,q[1]+.46];if(ob.some(b=>hit(v,b,.1)))continue;sol(v);B(v,0,3.3,LC('#e9e6df'));B([v[0]-.012,v[1],v[2]+.012,v[3]+.012],0,.1,br)}}}
  const n=Math.ceil(Math.max(w,d)/18);if(Math.min(w,d)>=2.4){wb(n);cork(Math.min(2,n));hyd()}return 1}
 return 0}

// ---------- 大学会館の北西の棟の中 (写真と動画の色と並び。貼り紙、名札、字は入れず、紙は色の面だけ) ----------
function uniFurn(c,G,f,o){const{q,B,sol,zone,chair,cube,L}=o,Ty=c.t,h=LC,wh=h('#e9e7e0'),cr=h(f?'#d9ccbc':'#e4d8c0'),sk=h('#3a332d'),al=h('#b9bdbd'),dk=h('#2c2e30'),lamp=h('#fffaf0'),tp=h('#a39684'),oc=h('#a98f6c'),yo=h('#d9a92e'),tz=h('#cdbd9f'),gn=h('#2f7a4a'),gf=h('#8fa098');
 if(!/^(u[h2lvc]|ust|ps$|ev$)/.test(Ty)||Ty=='uhall'||Ty=='ucor'||Ty=='ucoop')return 0;
 if(Ty=='ps'){sol([...q]);return 1}if(Ty=='ev')return 1;
 const y=f*FH,pane=(x0,z0,x1,z1,y0,y1)=>{const a=rotA(x0,z0,G.a),e=rotA(x1,z1,G.a);GLS.push([a[0],a[1],e[0],e[1],y+y0,y+y1])};
 const disc=(x,z,r,y0,y1,col,m)=>{B([x-r,z-r*.42,x+r,z+r*.42],y0,y1,col,m);B([x-r*.42,z-r,x+r*.42,z+r],y0,y1,col,m);B([x-r*.76,z-r*.76,x+r*.76,z+r*.76],y0,y1,col,m)};
 const ct=f?3.26:3.14,sq=(x,z,s=.24)=>{B([x-s,z-s,x+s,z+s],ct-.02,ct+.03,lamp,19)},dl=(x,z)=>disc(x,z,.09,ct-.02,ct+.03,lamp,19),sp=(x,z,r=.2)=>disc(x,z,r,ct-.015,ct+.03,dk);
 const rnd=(x,z,r,y0,y1,col,m)=>{const N=13;for(let i=0;i<N;i++){const a=-r+2*r*i/N,e=a+2*r/N,k=Math.sqrt(Math.max(0,r*r-((a+e)/2)**2));B([x-k,z+a,x+k,z+e],y0,y1,col,m)}};
 const papers=['#ece9e0','#d6dfe6','#ead9b0','#dfa9ae','#cfdfc6','#f2f2ee','#a3bdd4','#e8cdd2','#f0e3a4','#dde6e2'].map(h);
 // けいじの紙: 色の面だけ。ax=かべの向き、c0=かべの面、s=手前の向き
 const sheets=(ax,c0,s,u0,u1,y0,y1,nu,ny,sd)=>{for(let i=0;i<nu;i++)for(let k=0;k<ny;k++){const r=(i*7+k*13+sd*5)%10,w=(u1-u0)/nu,t=(y1-y0)/ny,a=u0+i*w+.008+(r%3)*.008,e=u0+(i+1)*w-.008-(r%4)*.008,p=c0+s*.012,v=ax?[Math.min(c0,p),a,Math.max(c0,p),e]:[a,Math.min(c0,p),e,Math.max(c0,p)];B(v,y0+k*t+.01+(r%2)*.012,y0+(k+1)*t-.01,papers[r],0);if(r%3)B(ax?v.map((q,m)=>m==1?q+.04:m==3?q-.05-(r%4)*.03:m==0?q-(s<0?.003:0):q+(s>0?.003:0)):v.map((q,m)=>m==0?q+.04:m==2?q-.05-(r%4)*.03:m==1?q-(s<0?.003:0):q+(s>0?.003:0)),y0+k*t+.05+(r%4)*.03,y0+(k+1)*t-.06,papers[(r+3+k)%10],0)}};
 // はば木: 点の列にそって
 const sb=(...S)=>{for(const[ax,c0,s,u0,u1]of S)B(ax?[Math.min(c0,c0+s*.02),u0,Math.max(c0,c0+s*.02),u1]:[u0,Math.min(c0,c0+s*.02),u1,Math.max(c0,c0+s*.02)],0,.11,sk)};
 const boat=(x,z,W=2.4,D=1.0)=>{const t=h('#d9c8ac');for(const[a,e]of[[1,.5],[.985,.62],[.96,.72],[.92,.81],[.86,.89],[.78,.95],[.66,1]])B([x-W/2*a,z-D/2*e,x+W/2*a,z+D/2*e],.68,.72,t);B([x-.006,z-D/2,x+.006,z+D/2],.72,.723,h('#8a6b49'));for(const a of[-1,1])for(const e of[-1,1])B([x+a*W*.33-.025,z+e*D*.3-.025,x+a*W*.33+.025,z+e*D*.3+.025],0,.68,al);sol([x-W/2,z-D/2,x+W/2,z+D/2])};
 const pch=(x,z,dz)=>{const t=h('#a98f74');B([x-.21,z-.2,x+.21,z+.2],.43,.46,t);const b=z+dz*.2;B([x-.2,b-.012,x+.2,b+.012],.55,.7,t);B([x-.2,b-.012,x-.07,b+.012],.7,.77,t);B([x+.07,b-.012,x+.2,b+.012],.7,.77,t);B([x-.2,b-.012,x+.2,b+.012],.77,.85,t);for(const a of[-.18,.18])for(const e of[-.17,.17])B([x+a-.01,z+e-.01,x+a+.01,z+e+.01],0,.43+(e*dz>0?.14:0),al)};
 const hch=(x,z)=>{const t=h('#a98f74');B([x-.2,z-.18,x+.2,z+.18],.72,.75,t);B([x-.2,z+.18,x+.2,z+.2],.86,1.1,t);for(const a of[-.17,.17])for(const e of[-.15,.17])B([x+a-.01,z+e-.01,x+a+.01,z+e+.01],0,e>0?.88:.72,al);for(const e of[-.15,.17])B([x-.17,z+e-.008,x+.17,z+e+.008],.26,.28,al)};
 const ext=(x,z)=>{B([x-.075,z-.075,x+.075,z+.075],.03,.5,h('#b3201d'));B([x-.03,z-.03,x+.03,z+.03],.5,.6,dk)};
 // 茶色い型おしの床の、こい帯のます目と、じゅうたんの細いしま
 const fl=()=>{};/* ます目は glsl.js の床 */const stripe=(x0,x1,z0,z1)=>B([x0,z0,x1,z1],.014,.017,h('#4d4a47').map(v=>v+8),13);
 if(Ty=='ulou'){const W=q[1]<130;
  if(W){/* 北の窓ぎわ: 白いカウンターと高いいす、時計のあるタイルの柱、うす緑のカーテン、窓の上の小さなます */
   const zc=[127.62,128.1],px=-26.2;for(const[a,e]of[[-35.2,px-.45],[px+.45,-19.6]]){B([a,zc[0],e,zc[1]],.98,1.03,h('#ece9e0'));sol([a,zc[0]-.1,e,zc[1]]);for(let x=a+.1;x<e;x+=1.35)B([x-.02,zc[1]-.08,x+.02,zc[1]-.04],0,.98,al);const n=Math.floor((e-a-.4)/.78);for(let i=0;i<n;i++)hch(a+.5+i*.78,128.42);
    B([a,127.53,e,127.6],.5,.58,wh);B([a,127.53,e,127.6],2.28,2.36,wh);for(let x=a;x<=e+.01;x+=(e-a)/4)B([x-.035,127.53,x+.035,127.6],.5,3.0,wh);const m=(e-a)/12;for(let i=0;i<12;i++)B([a+i*m-.012,127.54,a+i*m+.012,127.58],2.36,3.0,wh);B([a,127.54,e,127.58],2.66,2.69,wh);
    for(const x of[a,e-.42])for(let k=0;k<6;k++)B([x+k*.07,127.62+(k%2)*.03,x+k*.07+.06,127.68+(k%2)*.03],.6,3.05,h(k%2?'#a5afa6':'#949f97'))}
   B([-35.7,127.5,-19.1,127.56],0,.5,cr);B([-35.7,127.5,-19.1,127.56],3.0,ct,cr);B([-19.16,127.5,-19.1,133.85],0,ct,h('#e9e2d2'));{const g=h('#cfdcdd');B([-35.7,127.5,-19.15,127.53],2.6,3.02,g);for(const[a,e]of[[-35.7,-33.95],[-28.05,-27.05],[-21.45,-19.15]])B([a,127.5,e,127.53],.5,2.62,g)}
   B([px-.42,127.5,px+.42,128.2],0,ct,oc,15);sol([px-.42,127.5,px+.42,128.2]);{const k=[px,2.45];for(const[r,y0,cl]of[[.2,0,'#8d8f90'],[.17,.008,'#f4f3ee']]){B([k[0]-r,128.2,k[0]+r,128.215+y0],k[1]-r*.42,k[1]+r*.42,h(cl));B([k[0]-r*.42,128.2,k[0]+r*.42,128.215+y0],k[1]-r,k[1]+r,h(cl));B([k[0]-r*.76,128.2,k[0]+r*.76,128.215+y0],k[1]-r*.76,k[1]+r*.76,h(cl))}B([k[0]-.01,128.223,k[0]+.01,128.23],k[1],k[1]+.12,dk);B([k[0],128.223,k[0]+.09,128.23],k[1]-.01,k[1]+.01,dk)}
   // 舟形の机と木のいす。間は1.5m以上あける
   for(const x of[-33.2,-29.3,-25.2,-21.3]){boat(x,131.0);for(const u of[-.62,.62])for(const s of[-1,1])pch(x+u,131.0+s*.78,s);sol([x-.85,130.05,x+.85,131.95])}
   // 天井のます目の板と丸い灯り
   for(const a of[[-34.2,128.9,-27.4,133.2],[-25.4,128.9,-20.2,133.2]]){B(a,ct-.05,ct+.03,h('#cbbda4'),18);for(let x=a[0]+.9;x<a[2];x+=1.7)for(const z of[129.6,131.1,132.6])disc(x,z,.1,ct-.065,ct-.03,lamp,19)}
   B([-26.4,133.3,-26.28,136.2],ct-.32,ct-.2,h('#7d5a3c'));
   // 床の境の金の線
   B([-28.1,133.86,-19.1,133.9],0,.008,al);sb([1,-35.7,1,127.6,133.9]);
  }else{boat(-33.8,135.6,1.9,.95);for(const s of[-1,1])pch(-33.8,135.6+s*.75,s);sol([-34.2,134.65,-33.4,136.55]);for(const z of[134.6,136.6])for(const x of[-34.8,-32.8])dl(x,z);
   /* 西のはしの白い戸と、よろい戸 */B([-35.7,134.4,-35.66,135.3],0,2.1,h('#e3e2dc'));B([-35.7,135.6,-35.64,136.7],0,2.3,wh);for(let i=0;i<9;i++)B([-35.64,135.7,-35.62,136.6],1.1+i*.12,1.17+i*.12,h('#bdbbb3'));sb([0,137.75,-1,-35.7,-32]);
   /* エレベーターの箱の、ざらざらした灰色のかべ */B([-31.96,135.6,-31.9,137.75],0,ct,h('#b9bab4'))}
  return 1}
 if(Ty=='uha1'){
  if(q[2]==-21.5){fl(q);
   // 戸の内がわのベージュの石、入口からエレベーターまでの灰色のしまのじゅうたん
   for(const a of[[-22.55,133.95,-21.6,136.5],[-22.55,137.85,-21.6,139.1]])B(a,.004,.008,tz);
   const z0=136.5,z1=137.85,x0=-28.1,x1=-21.62;B([x0,z0,x1,z1],.006,.014,dk);stripe(x0,x1-.02,z0+.015,z1-.015);
   // ガラスのケース、その奥のタイルの柱、消毒の小さな机、ごみ箱4つ
   {const a=[-25.3,135.08,-22.9,135.65],b=h('#e2e2de');sol(a);B(a,0,.34,b);B(a,2.12,2.18,al);for(const x of[a[0],-24.1,a[2]])for(const z of[a[1],a[3]])B([x-.02,z-.02,x+.02,z+.02],.34,2.12,al);for(const z of[a[1],a[3]])pane(a[0],z,a[2],z,.34,2.12);for(const x of[a[0],a[2]])pane(x,a[1],x,a[3],.34,2.12);for(const t of[.95,1.45]){B([a[0]+.05,a[1]+.1,a[2]-.05,a[3]-.1],t,t+.012,h('#cfdedb'));for(const x of[a[0]+.1,-24.1,a[2]-.1])B([x-.012,a[1]+.08,x+.012,a[3]-.08],t-.02,t,al)}}
   {const a=[-25.8,134.6,-25.3,135.1];sol(a);B(a,0,ct,oc,15)}
   {const a=[-25.8,135.25,-25.4,135.65];sol(a);B(a,.68,.71,h('#cdb58d'));for(const x of[a[0]+.02,a[2]-.05])for(const z of[a[1]+.02,a[3]-.05])B([x,z,x+.03,z+.03],0,.68,al);B([-25.65,135.38,-25.55,135.48],.71,.9,h('#f2f2ee'))}
   ['#a83238','#3b6fa8','#3b6fa8','#3b6fa8'].forEach((k,i)=>{const x=-27.36+i*.37,a=[x,135.2,x+.36,135.62];sol(a);B(a,0,.98,h('#e6e5df'));B([x+.05,135.62,x+.31,135.63],.68,.9,h(k));B([x+.08,135.625,x+.28,135.635],.71,.87,dk)});
   for(const x of[-26.6,-23.6])for(const z of[136.0,138.4])dl(x,z);sp(-25.2,137.2,.24);sp(-22.6,136.2,.24);sp(-27.0,134.9,.2);
  }else if(q[3]==137.85){fl(q);B([-29.55,136.5,-28.1,137.7],.006,.014,dk);stripe(-29.55,-28.1,136.5,137.68);B([-29.5,136.05,-29.05,136.35],.008,.02,yo,20);sb([0,137.8,-1,-29.5,-28.05]);sp(-28.8,136.0,.2)}
  else if(q[2]==-28.1){fl(q);B([-29.5,135.42,-28.1,135.48],0,.004,tz);B([-31.8,135.44,-29.6,135.5],0,ct,h('#b9bab4'));dl(-29.2,134.7)}
  else if(q[2]==-22.6){fl(q);
   // けいじの紙のかべ (色だけ)、パンフレットの棚、白い棚、タイルの柱。東の奥は写真に写らないので、かべだけ
   sheets(0,143.5,-1,-25.95,-22.8,.45,2.3,9,6,1);B([-25.6,143.47,-25.1,143.485],1.2,1.5,h('#2f7a4a'));
   {const a=[-25.35,139.5,-24.9,140.9];sol(a);B([a[0],a[1],a[0]+.12,a[3]],0,1.72,wh);for(let k=0;k<7;k++)for(let j=0;j<5;j++){const u=a[1]+.03+j*.27,d=a[2]-.03-k*.035;B([d-.03,u,d,u+.25],.16+k*.21,.21+k*.21,dk);B([d-.04,u+.015,d-.015,u+.235],.2+k*.21,.35+k*.21,papers[(j*3+k*7)%10])}for(const z of[a[1],a[3]-.03])B([a[0],z,a[2]+.1,z+.03],0,.05,al)}
   {const a=[-25.85,139.55,-25.38,140.85];sol(a);B(a,0,1.95,wh);for(let k=0;k<5;k++)B([a[0]-.006,a[1]+.04,a[0],a[3]-.04],.12+k*.36,.42+k*.36,h('#cfcdc5'))}
   {const a=[-25.95,141.0,-25.35,141.6];sol(a);B(a,0,ct,oc,15)}
   {const a=[-23.75,139.45,-23.05,139.85];sol(a);for(let k=0;k<6;k++)for(let j=0;j<4;j++){const u=a[0]+.02+j*.17,d=a[1]+.03+k*.035;B([u,d,u+.16,d+.03],.2+k*.21,.25+k*.21,dk);B([u+.01,d+.015,u+.15,d+.04],.24+k*.21,.38+k*.21,papers[(j*7+k*3+4)%10])}for(const x of[a[0],a[2]-.025]){B([x,a[1]+.2,x+.025,a[1]+.23],0,1.5,al);B([x,a[1]-.05,x+.025,a[3]+.05],0,.03,al)}}
   // 西: 石の床の帯とだいだいのタイル、がくのある白い柱、消火器、黒いわくの立て看板 (紙は色だけ)
   const W=-28.0;B([W,141.9,W+.75,143.6],.004,.008,tz);B([W,142.45,W+.4,143.0],.008,.011,h('#c4713a'));
   B([W-.02,141.42,W+.16,141.95],0,ct,wh);B([W+.16,141.5,W+.185,141.86],1.3,1.85,h('#8c7a5c'));B([W+.185,141.53,W+.19,141.83],1.34,1.81,h('#c9c1b0'));ext(W+.16,142.12);sol([W,141.4,W+.26,142.25]);
   {const a=[W+.2,142.95,W+.6,143.5];sol(a);for(const z of[a[1],a[3]-.03]){B([a[0]+.16,z,a[0]+.2,z+.03],.02,1.55,dk);B([a[0],z,a[2],z+.03],0,.03,dk)}B([a[0]+.2,a[1]+.03,a[0]+.215,a[3]-.03],.55,1.5,papers[6]);B([a[0]+.215,a[1]+.06,a[0]+.22,a[3]-.06],.6,.95,papers[2]);B([a[0]+.215,a[1]+.06,a[0]+.22,a[3]-.2],1.05,1.45,papers[1])}
   B([W,142.1,W+.34,143.0],1.95,2.95,h('#dedcd3'));B([W,143.05,W+.34,143.6],1.95,2.95,h('#dedcd3'));for(const z of[142.12,143.07])for(let i=0;i<4;i++)B([W+.34,z+.1,W+.345,z+.35],2.6+i*.06,2.625+i*.06,h('#a9a79e'));B([W,142.35,W+.16,143.1],.75,1.85,h('#e4e2da'));
   for(const x of[-27,-24.2])for(const z of[140.4,142.4])dl(x,z);sp(-26.6,141.6,.24);sb([0,143.5,-1,-25.95,-22.7],[1,-22.7,-1,139.2,143.5])}
  else{fl(q);dl(-20.3,134.5);B([-19.16,133.95,-19.1,135.1],0,ct,h('#e9e2d2'))}
  return 1}
 if(Ty=='uves'){// 風よけの箱: ベージュの四角いタイル、紺のマット、かさ立て、銀のわくの内がわの戸、白いわくのななめのガラス屋根
  B([-21.05,136.3,-19.35,137.95],0,.014,h('#1d2530'));for(let i=0;i<14;i++)B([-21.0,136.36+i*.112,-19.4,136.39+i*.112],.014,.017,h('#2b3644'));
  const st=h('#a9a59c'),X=-21.5;for(const z of[135.3,136.25,138.15,139.1])B([X-.05,z-.045,X+.05,z+.045],0,2.65,st);for(const yy of[2.12,2.62])B([X-.05,135.25,X+.05,139.15],yy-.05,yy+.05,st);
  for(const[a,e]of[[135.3,136.25],[138.15,139.1]]){for(const yy of[.05,.72,1.45])B([X-.035,a,X+.035,e],yy-.05,yy+.05,st);pane(X,a,X,e,.1,2.07);sol([X-.07,a-.08,X+.07,e+.04])}pane(X,135.3,X,139.1,2.17,2.57);
  /* 北の窓 (lb:2) */B([-21.45,135.16,-19.1,135.24],0,.5,wh);for(const x of[-21.4,-20.3,-19.15])B([x-.03,135.16,x+.03,135.24],.5,2.7,wh);B([-21.45,135.16,-19.1,135.24],1.5,1.56,wh);pane(-21.4,135.2,-19.1,135.2,.5,2.7);
  {const a=[-21.35,138.55,-20.55,138.85];sol(a);for(const yy of[.18,.62])B(a,yy,yy+.03,al);for(let i=0;i<5;i++)for(const z of[a[1],a[3]-.02])B([a[0]+i*.195,z,a[0]+i*.195+.02,z+.02],0,.65,al)}
  /* 外の戸の両わきと上: 白いわくのガラス */{const g=h('#c9d4d5');for(const[a,e]of[[135.25,136.17],[138.03,139.15]]){B([-19.17,a,-19.12,e],0,3.02,g);for(const z of[a,(a+e)/2-.02,e-.05])B([-19.21,z,-19.12,z+.05],0,3.02,wh);for(const yy of[.0,.7,1.45,2.14,2.95])B([-19.21,a,-19.12,e],yy,yy+.05,wh)}B([-19.17,136.17,-19.12,138.03],2.32,3.02,g);for(const yy of[2.3,2.97])B([-19.21,136.17,-19.12,138.03],yy,yy+.05,wh);B([-19.21,137.07,-19.12,137.13],2.32,3.02,wh)}
  /* ガラス屋根: 東が低い5段の面で、ななめに見せる */for(let i=0;i<8;i++){const x=-21.4+i*.3,t=3.05-i*.065;B([x,135.3,x+.3,139.1],t-.015,t,h('#9fb0b2'),5);B([x,135.3,x+.035,139.1],t,t+.04,wh)}for(const z of[135.3,136.25,137.2,138.15,139.06])for(let i=0;i<8;i++){const x=-21.4+i*.3,t=3.05-i*.065;B([x,z,x+.3,z+.04],t,t+.04,wh)}
  return 1}
 if(Ty=='uco1'){fl(q);const W=-28.0;
  // 右(西)のかべ: 黄緑のトイレの口、白い箱
  B([W,143.6,W+.75,145.6],.004,.008,tz);B([W,144.2,W+.4,144.8],.008,.011,h('#c4713a'));B([W,143.6,W+.34,143.95],1.95,2.95,h('#dedcd3'));
  B([W-.03,144.15,W+.02,145.15],0,2.1,h('#a9cf6a'));B([W,144.08,W+.05,144.15],0,2.16,al);B([W,145.15,W+.05,145.22],0,2.16,al);B([W,144.08,W+.05,145.22],2.1,2.16,al);B([W+.02,144.7,W+.03,145.15],0,2.1,h('#dfe3cf'),18);
  B([W,146.2,W+.12,146.9],1.0,1.75,h('#e4e2da'));B([W,146.3,W+.28,146.75],.7,.95,wh);
  // つきあたり: 白いカーテンのガラスの両開き戸と、こいマット
  {const z=148.88;B([-27.95,z-.03,-26.1,z],0,2.5,h('#8c8f8f'));for(const x of[-27.86,-26.98]){B([x,z-.04,x+.78,z-.03],.12,2.05,h('#eeeee8'));for(let i=0;i<7;i++)B([x+i*.12,z-.05,x+i*.12+.05,z-.04],.12,2.05,h('#d5d7d3'))}B([-27.86,z-.04,-26.2,z-.03],2.14,2.42,h('#c9d6d6'));B([-27.7,147.7,-26.3,148.75],0,.012,dk)}
  for(const z of[144.6,146.6])dl(-27.05,z);B([-27.5,147.6,-26.6,147.9],ct-.02,ct+.03,h('#d8d6ce'));sb([1,W,1,143.6,144.05],[1,W,1,145.25,148.8],[1,-26.1,-1,143.6,148.8]);return 1}
 if(Ty=='ust'){if(!f){// 階段の下の箱の前: 青いロッカーとベージュの戸。おどり場の緑の板 (紙は色だけ) と細長い灯り
   const X=-28.1;B([X,138.04,X+.03,138.94],0,2.05,h('#8d8578'));B([X+.03,138.08,X+.04,138.9],0,2.0,h('#998c7e'));{const w=h('#e2d9cb'),fr=h('#4d443c');B([X-.02,137.88,X+.02,139.5],0,ct,w);
    /* 階段の口のこいわく: 天井の近くまで */B([X-.03,137.84,X+.05,137.9],0,ct-.06,fr);B([X-.03,141.36,X+.05,141.42],0,ct-.06,fr);B([X-.03,137.84,X+.05,141.42],ct-.1,ct-.04,fr);B([X-.03,139.48,X+.03,139.52],0,ct-.1,w)}B([X+.04,138.14,X+.09,138.2],.95,1.02,al);
   {const a=[X+.02,138.98,X+.47,139.44];sol(a);B(a,0,1.78,h('#276a90'));B([a[2],a[1]+.02,a[2]+.008,a[3]-.02],.06,1.74,h('#2d7299'));for(let i=0;i<3;i++)B([a[2]+.008,a[1]+.12,a[2]+.012,a[3]-.12],1.55+i*.04,1.565+i*.04,h('#1f5a80'));B([a[2]+.008,a[1]+.05,a[2]+.02,a[1]+.08],.85,1.0,dk)}
   const b=-32.98;B([b,138.1,b+.03,139.75],2.75,3.75,h('#6f7a6a'));B([b+.03,138.14,b+.035,139.71],2.79,3.71,h('#24683f'));for(const[z,yy,i]of[[138.3,3.3,3],[138.65,3.3,0],[139.1,3.32,6],[139.35,2.95,8],[139.0,2.9,5]])B([b+.035,z,b+.04,z+.24],yy,yy+.32,papers[i]);B([b,138.2,b+.1,139.4],4.15,4.25,lamp,19)}
  return 1}
 // ---- 2階 ----
 if(Ty=='u2hal'){if(q[2]==-28.1){/* エレベーターの前の引っこんだ所: 灰色のかべ、横のかべに灰色の戸と緑の灯り、黄色いゆかの板 */
   for(const[a,e]of[[135.55,135.95],[137.45,137.8]])B([-29.56,a,-29.47,e],0,ct,h('#a9a9ab'));B([-29.56,135.9,-29.47,137.5],2.25,ct,h('#a9a9ab'));const z=137.75;B([-29.35,z-.03,-28.35,z],0,2.12,h('#8a8073'));B([-29.29,z-.04,-28.41,z-.03],0,2.06,tp);B([-29.22,z-.09,-29.16,z-.04],.95,1.02,al);B([-28.98,z-.06,-28.72,z],2.25,2.42,h('#3fae6a'),19);B([-29.3,136.0,-28.7,136.3],0,.012,yo,20);sq(-28.7,136.4,.18);sb([0,z,-1,-29.5,-29.35],[0,z,-1,-28.35,-28.1]);return 1}
  // 吹きぬけの窓の下のかべと銀のわく、青むらさきの長いす2つ、灰色のロッカー、ごみ箱
  B([-24.27,136.1,-24.13,139.2],0,.92,cr);B([-24.3,136.1,-24.1,139.2],.92,.97,al);for(const z of[136.23,136.98,138.42,139.07])B([-24.25,z-.035,-24.15,z+.035],.97,3.14,al);B([-24.25,136.2,-24.15,139.1],3.08,3.16,al);pane(-24.2,136.2,-24.2,139.1,.97,3.08);sol([-24.3,136.1,-24.1,139.2]);
  const bl=h('#6f78b8'),b2=h('#5d66a5');for(const z of[136.42,137.7]){const a=[-24.98,z,-24.36,z+1.24];sol(a);B([a[0],z,a[2]-.1,a[3]],.33,.43,bl);B([a[2]-.16,z,a[2],a[3]],.43,.8,bl);B([a[2]-.165,z+.01,a[2]-.16,a[3]-.01],.6,.61,b2);for(const u of[z+.08,a[3]-.16])B([a[0]+.06,u,a[2]-.06,u+.08],0,.33,dk)}
  {const a=[-24.8,135.72,-24.3,136.3],k=h('#c9ccc6');sol(a);B(a,0,1.8,k);for(let i=0;i<2;i++){B([a[0]-.008,a[1]+.015+i*.285,a[0],a[1]+.27+i*.285],.06,1.76,h('#d5d8d2'));B([a[0]-.015,a[1]+.22+i*.285,a[0]-.008,a[1]+.25+i*.285],.9,1.0,dk)}}
  {const a=[-24.75,139.12,-24.38,139.46];sol(a);B(a,0,.62,h('#aab3ba'));B([a[0]-.01,a[1]-.01,a[2]+.01,a[3]+.01],.62,.68,h('#8b949b'))}B([-24.33,139.2,-24.3,139.45],1.45,1.95,h('#9b9b95'));
  // 受付のカウンター: ベージュの板の上に、うす緑のくもったガラス
  {const a=[-25.05,139.62,-24.25,141.35],p=h('#c9bda6');sol(a);B([a[0],a[1],a[0]+.08,a[3]],0,1.02,p);B([a[0],a[1],a[2],a[1]+.08],0,1.02,p);B([a[0],a[3]-.08,a[2],a[3]],0,1.02,p);B([a[0]-.006,a[1],a[0],a[3]],.5,.515,h('#8d8371'));for(const z of[a[1]+.57,a[1]+1.15])B([a[0]-.006,z,a[0],z+.012],0,1.02,h('#8d8371'));B([a[0]-.01,a[1]-.01,a[2],a[3]+.01],0,.07,al);B([a[0]+.08,a[1]+.08,a[2],a[3]-.08],.7,.74,h('#d8cbb0'));B([a[0]+.02,a[1],a[0]+.05,a[3]],1.02,1.42,h('#b9d2c8'));B([a[0]+.02,a[1]+.03,a[2]-.1,a[1]+.06],1.02,1.42,h('#b9d2c8'));B([a[0],a[1],a[0]+.07,a[3]],1.42,1.45,al)}
  // 南のかべの緑の板 (紙は色だけ)。西のかべのだいだいのトイレの口、暗い口、消火器、白い箱
  {const z=143.5;B([-26.08,z-.03,-24.45,z],.95,2.05,al);B([-26.04,z-.035,-24.49,z-.03],.99,2.01,h('#2b8a58'));for(const[x,yy,i]of[[-24.8,1.55,1],[-25.05,1.2,5],[-25.25,1.2,0],[-24.8,1.18,6],[-25.95,1.1,8]])B([x,z-.04,x+.2,z-.035],yy,yy+.28,papers[i])}
  {const W=-28.0,k=h('#d8a988'),k2=h('#b98a6c'),fr=h('#7a6b58');B([W-.02,141.62,W+.02,142.86],0,2.3,k);for(let i=1;i<11;i++)B([W+.02,141.62,W+.024,142.86],i*.21,i*.21+.012,k2);for(const z of[142.03,142.45])B([W+.02,z,W+.024,z+.012],0,2.3,k2);for(const z of[141.57,142.86])B([W,z,W+.06,z+.05],0,2.35,fr);B([W,141.57,W+.06,142.91],2.3,2.35,fr);B([W+.02,141.64,W+.3,142.84],.0,.006,h('#d3a488'));B([W-.02,142.95,W+.02,143.4],0,2.1,h('#2a2522'));ext(W+.13,142.98);/* 白い紙だけのちらしの台 */B([W+.12,143.28,W+.16,143.32],0,1.5,al);for(let i=0;i<6;i++)B([W+.1,143.18,W+.2,143.42],.62+i*.15,.74+i*.15,i%2?h('#e9e9e4'):h('#d9dfe2'))}
  // 階段の口の、こい色のわく
  B([-28.12,137.85,-28.0,137.93],0,2.7,sk);B([-28.12,141.36,-28.0,141.44],0,2.7,sk);
  for(const x of[-27.1,-25.4])for(const z of[134.9,137.2,139.5,141.8])sq(x,z,.2);for(const[x,z]of[[-26.3,136],[-26.2,138.4],[-26.2,140.7]])disc(x,z,.12,ct-.01,ct+.03,h('#9b968c'));
  sb([0,143.5,-1,-26.1,-24.3],[1,-28.0,1,141.45,141.9],[1,-24.3,-1,139.2,143.5]);return 1}
 if(Ty=='u2cor'){const w=q[2]-q[0];
  if(q[1]>141){// 中庭の2階へ出るろうか: 紺のマット、南の引き戸の紙でかくれたガラス、上のうす緑の窓、細長い灯り
   B([-20.75,142.0,-19.2,143.2],0,.014,h('#22324a'));{const a=-19.13,e=-19.09,k=h('#d9ccbc');for(const[p,r]of[[139.25,141.72],[143.52,149]])B([a,p,e,r],0,ct+.04,k);B([a,141.72,e,143.52],2.75,ct+.04,k);B([a-.02,141.68,e,143.56],2.36,2.75,h('#5b554e'));B([a-.1,142.3,a,142.95],2.5,2.62,h('#8d8a84'));for(const z of[141.68,143.5])B([a-.02,z,e,z+.06],0,2.4,al)}B([-23.6,143.46,-22.3,143.5],1.0,2.0,papers[0]);sheets(0,143.46,-1,-23.5,-22.35,1.05,1.95,4,2,4);for(let i=0;i<5;i++)B([-24.0+i*.95,143.45,-23.12+i*.95,143.5],2.3,2.95,h('#c9dccb'));for(let i=0;i<6;i++)B([-24.05+i*.95,143.43,-24.0+i*.95,143.5],2.25,3.0,al);
   B([-22.4,142.55,-21.4,142.8],ct-.02,ct+.03,lamp,19);B([-24.35,143.05,-24.0,143.5],0,ct,cr);sol([-24.35,143.05,-24.0,143.5]);sb([0,141.7,1,-24.1,-21.8],[0,141.7,1,-20.0,-19.1],[0,143.5,-1,-24.0,-22.3],[0,143.5,-1,-20.4,-19.1])}
  else if(q[2]==-19){// 吹きぬけの上の長い窓: 低いかべと銀のわく
   B([-24.2,135.93,-19.2,136.07],0,.92,cr);B([-24.0,135.9,-19.2,136.1],.92,.97,al);for(let i=0;i<=4;i++){const x=-23.9+i*1.15;B([x-.035,135.95,x+.035,136.05],.97,3.14,al)}B([-23.95,135.95,-19.25,136.05],3.08,3.16,al);pane(-23.9,136,-19.3,136,.97,3.08);sol([-24.2,135.9,-19.2,136.1]);
   {const a=[-19.32,135.62,-18.86,136];sol(a);B(a,0,ct+.04,cr)}sq(-22.0,134.95,.28);disc(-20,134.95,.13,ct-.01,ct+.03,h('#9b968c'));sb([0,135.9,-1,-24.0,-19.35],[0,135.62,-1,-19.32,-18.86]);for(const[a,e]of[[-24.1,-24.0],[-22.4,-21.1],[-19.5,-19]])sb([0,134.0,1,a,e])}
  else if(q[2]==-5){{const a=135.84,e=135.9,D=[[-12.48,-11.32],[-8.18,-7.02]];let x=-18.86;for(const[p,r]of[...D,[-5.1,-5.1]]){B([x,a,p,e],0,ct+.04,h('#d9ccbc'));x=r}for(const[p,r]of D){const o=h('#d29a70');B([p,a-.01,p+.06,e+.12],0,ct,o);B([r-.06,a-.01,r,e+.12],0,ct,o);B([p,a-.01,r,e+.12],2.1,2.2,o);B([p,a-.01,r,e+.12],2.72,ct+.02,o);B([p+.06,a+.02,r-.06,a+.05],2.2,2.72,h('#66757a'))}}// 黒板、消火栓の箱、消火器
   {const z=135.84;B([-10.95,z-.03,-8.55,z],.95,2.05,h('#c9ccca'));B([-10.89,z-.035,-8.61,z-.03],1.01,1.99,h('#1f5b46'));B([-10.89,z-.08,-8.61,z-.03],.94,.965,al)}
   {const a=[-6.4,135.55,-5.7,135.9];sol(a);B(a,0,1.32,h('#c7c0ae'));B([a[0]+.04,a[1]-.006,a[2]-.04,a[1]],.06,1.05,h('#d2cbb9'));for(const x of[-6.28,-6.1])disc(x,a[1]-.01,.045,1.13,1.21,h('#c4261f'))}
   ext(-5.35,134.15);sol([-5.45,134.02,-5.2,134.28]);
   for(const x of[-17.2,-12.7,-8.2])sq(x,134.95,.28);sq(-5.9,134.95,.2);for(const x of[-15,-10.4])disc(x,134.95,.13,ct-.01,ct+.03,h('#9b968c'));sb([0,135.84,-1,-18.86,-12.48],[0,135.84,-1,-11.32,-8.18],[0,135.84,-1,-7.02,-5.1],[0,134,1,-19,-18.6],[0,134,1,-17,-10.6],[0,134,1,-9,-5.1])}
  else{sq(-32,134.55,.24);B([-28.3,135.44,-28.1,135.48],0,ct,cr);sb([0,135.4,-1,-35.7,-28.1],[0,133.7,1,-35.7,-32.8],[0,133.7,1,-31.2,-28.1])}
  return 1}
 if(Ty=='u2vd'){sol([...q]);// 吹きぬけ: 茶色がかったかべ、丸い大きな灯り、小さな四角い灯り
  const b=h('#a08c78'),d=h('#857261');for(const a of[[-19.16,136.1,-19.1,139.1],[-24.1,139.04,-19.1,139.1]])B(a,-.55,ct+.03,b);for(const z of[137.05,138.1])B([-19.17,z,-19.16,z+.02],-.55,ct,d);for(const x of[-22.6,-20.9])B([x,139.03,x+.02,139.04],-.55,ct,d);
  for(const a of[[-24.1,136.1,-24.05,139.1],[-24.1,136.1,-19.1,136.15]])B(a,-.55,-.02,b);rnd(-21.7,137.6,.62,ct-.03,ct+.03,h('#d9cdb8'));rnd(-21.7,137.6,.52,ct-.05,ct-.02,lamp,19);for(const[x,z]of[[-23.3,136.8],[-23.3,138.5],[-20.1,136.8],[-20.1,138.5]])B([x-.08,z-.08,x+.08,z+.08],ct-.02,ct+.03,lamp,19);for(const[x,z]of[[-22.6,136.7],[-20.8,138.5]])disc(x,z,.12,ct-.02,ct+.03,d);return 1}
 if(Ty=='u2cou'){B([-23.0,139.4,-22.55,141.4],.7,.74,h('#d8cbb0'));sol([-23.0,139.4,-22.55,139.75]);sol([-23.0,141.0,-22.55,141.4]);B([-22.95,139.4,-22.6,139.7],0,.7,h('#b9b6ab'));B([-22.95,141.1,-22.6,141.4],0,.7,h('#b9b6ab'));sq(-23.3,140.4,.2);return 1}
 if(Ty=='u2grn'){const rd=h('#b3262b'),r2=h('#8f1d22');for(const z of[139.4,140.25]){const a=[-19.88,z,-19.14,z+.74];sol(a);B([a[0],z+.1,a[2],a[3]-.1],.12,.42,rd);B([a[2]-.2,z,a[2],a[3]],.12,.8,rd);for(const u of[z,a[3]-.12])B([a[0],u,a[2],u+.12],.12,.58,r2)}{const a=[-21.9,139.3,-20.3,139.68];sol(a);B(a,0,1.05,h('#24262a'));for(let i=0;i<3;i++)B([a[0]+.04,a[3],a[2]-.04,a[3]+.006],.1+i*.32,.36+i*.32,h('#3a3d42'))}sq(-20.9,140.4,.24);return 1}
 return 0}
