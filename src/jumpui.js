// ---------- ジャンプのボタンとキー、音、下りた時の土ぼこり (決まりは jump.js) ----------
// ---- 押したとき。少し早めに押しても、下りた時に跳ぶ
const JB={q:0,n:0,air:false,top:0};
const jumpHit=()=>{if(state=='play')JB.q=JP.buf};
function jumpFrame(dt){JB.q=Math.max(0,JB.q-dt);const m=G.me,u=m.jy>0;if((m.jn||0)!=JB.n){if((m.jn||0)>JB.n){snd.jump();JB.q=0}JB.n=m.jn||0}
 if(u)JB.top=Math.max(JB.top,m.jy);else if(JB.air&&!m.car&&!m.lift){snd.land(JB.top);if(JB.top>.8&&!inB(m.x,m.z,m.f))puff(m.x,m.y+.06,m.z,5,{s:1.1,m:.4,r:.2,g:1.4,c:[.62,.58,.5],a:.36})}if(!u)JB.top=0;JB.air=u}
{const b=$('bjump');b.addEventListener('pointerdown',e=>{e.preventDefault();jumpHit()});b.addEventListener('click',e=>{if(e.detail===0)jumpHit()});b.addEventListener('contextmenu',e=>e.preventDefault())}
// ダッシュを押したまま、指をジャンプのボタンまですべらせても跳べる
{let on=false;bd.addEventListener('pointermove',e=>{if(!dashB)return;const r=$('bjump').getBoundingClientRect(),h=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;if(h&&!on)jumpHit();on=h});for(const t of['pointerup','pointercancel','lostpointercapture'])bd.addEventListener(t,()=>{on=false})}
// 跳ぶ形: 足を前後に開いた形で止める。[足の運び, 走る形の強さ]
function jumpPose(a,ph,run){const k=clamp((a.jy||0)/.3,0,1);return k?[mix(ph,(Math.round(ph/Math.PI-.5)+.5)*Math.PI,k),mix(run,clamp(run,.45,.95),k)]:[ph,run]}
// いつもの形の人は、たおれ具合の値をマイナスにして高さを送る。影は床に残る
{const s=[['fall=iB.w;','fall=max(iB.w,0.),jy=max(-iB.w,0.);'],['+iA.xyz;n=','+iA.xyz+vec3(0.,jy,0.);n=']];for(const k of['char','shad'])for(const[a,b]of s){if(!SH[k][0].includes(a))throw new Error('jump: '+k);SH[k][0]=SH[k][0].replace(a,b)}}
