// ---------- ジャンプ ----------
// 決まり: ・Space かジャンプのボタンで跳ぶ。走る速さのまま跳べる  ・ベンチ、低い植えこみ、丸い植木は跳びこえられる
//        ・壁、柵、塀、手すり、建物、車、水、家具はこえられない (nav の跳ぶ時用のます目 distJ に残してある)
//        ・跳んでいる間もつかまる (床の高さ o.y は変えないので、階の見分けもそのまま)
//        ・車、エレベーター、凍っている間、牢屋の中、ひるんでいる間は跳べない  ・コンピューターは跳ばない
//        ・植えこみの上に下りそうになったら、もう一歩けって外に下りる。囲まれた所へは入れない
// o.jy=床からの高さ o.jv=上向きの速さ o.jl=低い物の上を通れるか o.jh=[x,z,残り秒] けり出しの行き先 o.js=囲まれた所の中から跳んだか
// 1人用 (Game)、対戦の審判 (Ref)、対戦の画面 (VsGame) が同じものを使う。
const JP={v:7.2,vi:5,g:20.7,up:.5,cd:.16,run:.05,oni:.015,buf:.14,max:2.4};
Object.assign(Game.prototype,{
 canJump(o){return!this.over&&!this.spec&&!o.ice&&!o.car&&!o.lift&&!o.out&&!(o.stun>0)&&!(o.conv>0)&&!(o.jy>0)&&!o.jv&&!(o.jc>0)},
 // 天井のある所では低く跳ぶ
 jump(o){if(!this.canJump(o))return false;const n=this.n;o.jv=o.f||n.bld(o.x,o.z,0)>=0||n.ov(o.x,o.z)?JP.vi:JP.v;o.jy=.001;o.jl=false;o.jh=null;o.jk=0;o.jn=(o.jn||0)+1;if(!o.tired&&this.mode!='walk'){o.sta-=o.kind=='oni'?JP.oni:JP.run;if(o.sta<=0){o.sta=0;o.tired=true;this.ev.push(['tired'])}}return true},
 land(o){o.jy=o.jv=0;o.jl=o.js=false;o.jh=null},
 // 動く前: 高さを進めて、低い物の上を通れるかを決める
 air(o,dt){if(o.jc>0)o.jc-=dt;if(!(o.jy>0)&&!o.jv)return;if(o.lift){this.land(o);return}const n=this.n;o.jv-=JP.g*dt;o.jy=Math.min(o.jy+o.jv*dt,JP.max);const down=o.jv<0,on=!o.f&&n.onLow(o.x,o.z);
  if(o.jh){if((o.jh[2]-=dt)<=0)o.jh=null}
  if(down&&on&&!o.jh&&o.jy<JP.up){if(++o.jk>4&&o.jf){o.x=o.jf[0];o.z=o.jf[1];n.settle(o);this.land(o);return}
   const p=n.landing(o.x,o.z,o.vx,o.vz)||o.jf;if(p){o.jy=Math.max(o.jy,.2);const T=Math.max(.42,Math.hypot(p[0]-o.x,p[1]-o.z)/9);o.jh=[p[0],p[1],T];o.jv=JP.g*T/2-o.jy/T}}
  /* 囲まれた所の中から跳んだ人とけり出し中の人だけ、囲まれた所の上を通れる */if(!o.jl)o.js=!o.f&&n.shutD(o.x,o.z)<R0;else if(o.js&&!o.jh&&n.shutD(o.x,o.z)>=R0)o.js=false;if(o.jh)o.js=true;
  o.jl=!!o.jh||on||o.jy>JP.up;
  if(o.jh){const t=Math.max(o.jh[2],dt);o.vx=(o.jh[0]-o.x)/t;o.vz=(o.jh[1]-o.z)/t;const v=Math.hypot(o.vx,o.vz);if(v>12){o.vx*=12/v;o.vz*=12/v}/* と中で引っかかっても、1歩で大きく動かない */}
  if(o.jy<=0&&!o.jh){this.land(o);o.jc=JP.cd}else if(o.jy<=0)o.jy=.001},
 // 動いた後: 床の高さが変わっても、体の高さはつながったままにする (階段や段差)
 airY(o,y){if(!(o.jy>0)){if(!o.f&&!this.n.onLow(o.x,o.z)){(o.jf=o.jf||[])[0]=o.x;o.jf[1]=o.z}return}if(o.lift)return this.land(o);const d=o.y-y;if(d)o.jy=clamp(o.jy-d,.001,Math.max(o.jy,o.f||this.n.bld(o.x,o.z,0)>=0?1.1:JP.max))}
});
