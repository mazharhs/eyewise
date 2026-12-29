/* The EyeWise mark: strands of light fan out from the pupil, split by a turning yin-yang, then break into beads.
   s = width, t = time, o = how open the lids are, gx/gy = gaze, fx = {m: 0 strands to 1 beads, r: how far the strands have grown}. */
const eyeMark=(()=>{const TAU=Math.PI*2,sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
 const yin=(x,y,R)=>{const u=Math.hypot(x,y-R/2),d=Math.hypot(x,y+R/2);if(u<R*.19)return 0;if(d<R*.19)return 1;if(u<R/2)return 1;if(d<R/2)return 0;return x>0?1:0;};
 const cycle=t=>{const p=(t/.55+4.6)%9;return sm((p-3)/1.7)*(1-sm((p-8)/1));}; // beads hold for most of the loop
 /* the glow on one side, silver on the other */
 const S=[[255, 211, 178],[204, 102, 48]],W=[[255,255,255],[138,142,156]],hue=(v,r,big)=>{const k=Math.min(1,r*r*1.15)*(big?1:.62),p=S[0].map((q,i)=>q+(S[1][i]-q)*k),w=W[0].map((q,i)=>q+(W[1][i]-q)*k);return`rgb(${w.map((q,i)=>q+(p[i]-q)*(v>.5?1:v*.6)|0)})`;};
 return(c,x,y,s,t,glow,o=1,gx=0,gy=0,fx={})=>{const big=s>90,R=big?.232:.33,A=.48,H=(big?.29:.36)*Math.max(.03,o),N=big?60:26,g=big?.0212:.064,r0=big?.072:.105,a=t*1.05,M=fx.m??cycle(t),G=(fx.r??1)*.62,q=(A*A+H*H)/(2*H),K=big?.0079:.0185;
 c.save();c.translate(x,y);if(glow){const l=c.createRadialGradient(0,0,s*.05,0,0,s*.62);l.addColorStop(0,'rgba(204,102,48,.22)');l.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=l;c.beginPath();c.arc(0,0,s*.62,0,TAU);c.fill();}
 c.scale(s,s);c.lineCap='round';if(big){c.beginPath();c.arc(gx*.026,gy*.019,.052,0,TAU);c.fillStyle='#000';c.fill();}const px=gx*.022,py=gy*.016,ca=Math.cos(a),sa=Math.sin(a);
 for(let i=0;i<N;i++){const w=i/N*TAU,cx=Math.cos(w),cy=Math.sin(w),odd=i&1;for(let k=0;k<24;k++){const r=r0+(k+(odd?.5:0))*g;if(r>.5||r>G)break;if(odd&&r<(big?.112:.15))continue;const iris=r<R;if(!iris&&r<R+g*.85)continue;
  const X=cx*r+(iris?px:px*.4),Y=cy*r+(iris?py:py*.4);if(Math.hypot(X,Math.abs(Y)+q-H)>q-(big?.004:.012))continue;
  const m=sm(M*1.9-(r/.5)*.9),e=Math.min(1,(G-r)/.06);let v=0;if(iris){const u=cx*r*ca+cy*r*sa,z=-cx*r*sa+cy*r*ca,d=big?.009:.016;v=(yin(u,z,R)*2+yin(u+d,z,R)+yin(u-d,z,R)+yin(u,z+d,R)+yin(u,z-d,R))/6;}
  const wave=.5+.5*Math.sin(t*3.2-r*26),line=iris?(big?.0040+.0066*v:.012+.024*v):(big?.0036:.010),bead=iris?K*(big?1.12+.95*v:1.35+1.0*v)*Math.min(1.12,.62+r*(big?2.4:1.6)):K*(big?.72+.42*wave:1.0+.35*wave),h=g*.5*(1-m);
  c.lineWidth=(line+(bead-line)*m)*e;c.strokeStyle=iris?hue(v,r/R,big):`rgba(255,255,255,${(.62+.3*m)*(.75+.25*wave)})`;c.beginPath();c.moveTo(X-cx*h,Y-cy*h);c.lineTo(X+cx*h+1e-5,Y+cy*h);c.stroke();}}
 c.restore();};})();
