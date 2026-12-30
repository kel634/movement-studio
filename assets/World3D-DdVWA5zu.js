import{c as K,u as Zo,j as X,b as Jo,a as qo,s as Qo,B as en,t as Dt,d as tn,e as ae,f as N,W as Et,m as O,p as k,y as V,r as Z,g as lt,h as Y,i as z,k as U,l as H,n as W,o as fe,q as J,v as j,w as le,x as ue,z as vo,A as He,C as vt,D as on,E as oe,F as wo,G as nn,H as rn,I as sn,M as Ct,J as an,K as Bt,L as kt,N as cn,O as ln,P as se}from"./index-B7x3bCrw.js";const un=""+new URL("beam-CFkNGjPI.webp",import.meta.url).href,hn=""+new URL("carpet-CQTTe45l.webp",import.meta.url).href,fn=""+new URL("ceiling-DcEmf_Yj.webp",import.meta.url).href,mn=""+new URL("cement-BA5GEewX.webp",import.meta.url).href,dn=""+new URL("damask-Bdx_q8dp.webp",import.meta.url).href,pn=""+new URL("foil-cat-EaTT95zS.webp",import.meta.url).href,En=""+new URL("grille-rKW6NFuz.webp",import.meta.url).href,vn=""+new URL("laminate-OK_CAXGh.webp",import.meta.url).href,wn=""+new URL("marble-MggV_2CE.webp",import.meta.url).href,Rn=""+new URL("mural-east-iQcc6y1f.webp",import.meta.url).href,gn=""+new URL("mural-north-BC8g2uRu.webp",import.meta.url).href,Tn=""+new URL("plaster-n-CN3h3usz.webp",import.meta.url).href,yn=""+new URL("prints-BRFO3YMZ.webp",import.meta.url).href,_n=""+new URL("screed-CPBdLPmp.webp",import.meta.url).href,bn=""+new URL("wood-D73cWapT.webp",import.meta.url).href,Sn=""+new URL("cat-DTnAFX98.bin",import.meta.url).href,Pn=""+new URL("tabby-and-white-Dfs42KiZ.png",import.meta.url).href,An=""+new URL("light-Bg7rj6wt.bin",import.meta.url).href,xn=""+new URL("player-ClBThNlV.bin",import.meta.url).href,Mn=""+new URL("school--fGFa-Hj.bin",import.meta.url).href,Ln=4,Ht=.01;function zt(e){const o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),t=new Uint8Array(e,4+o);let s=0;const r=c=>{const a=new Int32Array(c);for(let h=0;h<24;h+=8)for(let d=0;d<c;d++)a[d]=(a[d]??0)|(t[s++]??0)<<h;return a},i=c=>{const a=r(c);let h=0;for(let d=0;d<c;d++){const m=a[d]??0;h+=m&1?-(m+1)/2:m/2,a[d]=h}return a},p=n.parts.map(({name:c,vertices:a,corners:h,min:d,step:m,skinned:u,textured:l})=>{const w=(S,E,g=(P,I)=>P)=>{const P=S.length/a;for(let I=0;I<E;I++){const C=i(a);for(let D=0;D<a;D++)S[D*P+I]=g(C[D]??0,I)}return S},R=w(new Float32Array(3*a),3,(S,E)=>((d[E]??0)+S*(m[E]??0))*Ht),T=w(new Int8Array(4*a),3),A=w(new Uint8Array(a),1),M=u?Ln:0,F=w(new Uint8Array(M*a),M),y=w(new Uint8Array(M*a),M),L=w(new Uint8Array(u?a:0),u?1:0),x=w(new Uint16Array(l?2*a:0),l?2:0),f=r(h);let _=0;const b=Uint16Array.from(f,S=>S===0?_++:_-S);return{name:c,positions:R,normals:T,tones:A,joints:F,weights:y,dyes:L,coat:x,corners:b}}),v=n.joints.map(c=>({...c,at:c.at.map(a=>a*Ht)}));return{parts:p,joints:v}}const Ro=18;function go(e){const o=new DataView(e).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),body:4+o}}const In=65535;function Fn(e){const{head:o,body:n}=go(e);return{surfaces:o.surfaces,batches:o.batches.map(({vertices:t,at:s,indices:r,indicesAt:i,...p})=>({...p,vertexData:new Uint8Array(e,n+s,t*Ro),corners:new(t>In?Uint32Array:Uint16Array)(e,n+i,r)})),solids:o.solids,grounds:o.grounds,rooms:o.rooms,doorway:o.doorway,panes:o.mirrors,strips:o.strips,clock:o.clock.center}}const Me=4096,Nn=12;function On(e){const{head:o,body:n}=go(e),{width:t,height:s}=o,r=new Uint8Array(e,n),i=u=>{const l=new Int16Array(t*s),w=u+t*s;for(let R=0;R<l.length;R++){const T=R%t>0?l[R-1]:l[R-t];l[R]=(T??0)+((r[u+R]??0)|(r[w+R]??0)<<8)}return l},p=(u,l)=>{const w=2*t*s,[R,T,A]=[i(u),i(u+w),i(u+2*w)],M=Float64Array.from({length:Me},(x,f)=>l*(f/(Me-1))**2),F=Uint8Array.from(M,x=>Dn(x,0,0)>>>3*ce),y=Float64Array.from(F,x=>2**(x-ut-ce)),L=new Uint32Array(t*s);for(let x=0;x<L.length;x++){const f=R[x]??0,_=Math.min(Me-1,Math.max(0,f+(T[x]??0))),b=Math.min(Me-1,Math.max(0,f+(A[x]??0))),S=Math.max(_,f,b),E=y[S]??1,g=P=>(M[P]??0)/E+.5|0;L[x]=(F[S]??0)<<3*ce|g(b)<<2*ce|g(f)<<ce|g(_)}return L},v=new Uint8Array(4*256*256);for(let u=0;u<256*256;u++){const l=Un((u&255)/255*2-1,(u>>8)/255*2-1);for(const[w,R]of l.entries())v[4*u+w]=Math.round((R+1)*127.5)}const c=new Uint32Array(v.buffer),a=u=>{const l=t>>1,w=s>>1,R=new Uint32Array(l*w);for(let T=0;T<w;T++){let A=0,M=0;for(let F=0;F<l;F++){const y=T*l+F;A=A+(r[u+y]??0)&255,M=M+(r[u+l*w+y]??0)&255,R[y]=c[A+256*M]??0}}return new Uint8Array(R.buffer)},h=new DataView(e,n),d=o.probes.map(({at:u,...l})=>{const[w,R,T]=l.count,A=w*R*T*Nn,M=o.layers.map((F,y)=>Float32Array.from({length:A},(L,x)=>Cn(h.getUint16(u+2*(y*A+x),!0))));return{...l,layers:M}}),m=o.layers.map(({range:u,at:l,directionsAt:w})=>({picture:p(l,u),directions:a(w)}));return{width:t,height:s,layers:m,probes:d}}function Un(e,o){const n=1-Math.abs(e)-Math.abs(o),t=Math.max(-n,0),s=[e-(e>=0?t:-t),o-(o>=0?t:-t),n],r=Math.hypot(...s);return[s[0]/r,s[1]/r,s[2]/r]}const ce=9,ut=15;function Dn(e,o,n){const t=Math.max(e,o,n);if(!(t>2**-24))return 0;let s=Math.max(-ut-1,Math.floor(Math.log2(t)))+1;Math.round(t/2**(s-ce))===2**ce&&s++;const r=2**(s-ce),[i,p,v]=[Math.round(e/r),Math.round(o/r),Math.round(n/r)];return(s+ut<<27|v<<18|p<<9|i)>>>0}function Cn(e){const o=e&32768?-1:1,n=e>>10&31,t=(e&1023)/1024;return o*(n===0?t*2**-14:(1+t)*2**(n-15))}const Bn=Object.assign({"../assets/pictures/beam.webp":un,"../assets/pictures/carpet.webp":hn,"../assets/pictures/ceiling.webp":fn,"../assets/pictures/cement.webp":mn,"../assets/pictures/damask.webp":dn,"../assets/pictures/foil-cat.webp":pn,"../assets/pictures/grille.webp":En,"../assets/pictures/laminate.webp":vn,"../assets/pictures/marble.webp":wn,"../assets/pictures/mural-east.webp":Rn,"../assets/pictures/mural-north.webp":gn,"../assets/pictures/plaster-n.webp":Tn,"../assets/pictures/prints.webp":yn,"../assets/pictures/screed.webp":_n,"../assets/pictures/wood.webp":bn});async function To(e,o){const n=await fetch(e,{signal:o});if(!n.ok||!n.body)throw new Error(`Could not load a file of the game: ${n.status}`);return n}async function Le(e,o,n){const{body:t}=await To(e,n);if(!t)throw new Error("A file of the game is empty.");return o(await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function Gt(e,o){const n=await(await To(e,o)).blob();return createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function kn(e){const[o,n,t,s,r,...i]=await Promise.all([Le(Mn,Fn,e),Le(An,On,e),Le(xn,zt,e),Le(Sn,zt,e),Gt(Pn,e),...Object.entries(Bn).map(async([p,v])=>[p.slice(p.lastIndexOf("/")+1,p.lastIndexOf(".")),await Gt(v,e)])]);return{school:o,light:n,player:t,cat:s,coat:r,pictures:new Map(i)}}const be={violet:[.9,.15,4.2],blue:[0,.4,5],cyan:[0,1.8,2.6],green:[0,2.2,.15],yellow:[2,1.3,0],orange:[3,.55,0],red:[3.6,0,0],pink:[2.8,.1,1.5],white:[1.5,1.45,1.4]},et=Object.keys(be),Hn=e=>et[(et.indexOf(e)+1)%et.length]??e;function zn(e){const o=Math.max(...be[e]);return`rgb(${be[e].map(t=>Math.round(255*(t/o)**(1/2.2))).join(", ")})`}const me={usual:5,most:10},Xt=(e,o)=>K(e+o,0,me.most),Gn=e=>(e/me.usual)**2,Xn=()=>X.jsx("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"currentColor","aria-hidden":"true",children:X.jsx("path",{d:"M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2ZM8.5 18.5h7V20h-7ZM10 21.5h4V23h-4Z"})});function Wn({switches:e,act:o}){const{t:n}=Zo(),{danceFloor:t,lobby:s,stripColor:r,stripStep:i}=e,p=100*i/me.most,v=(a,h,{isOn:d,isDisabled:m=!1}={})=>X.jsx(en,{variant:"secondary",className:d===!1?`${Dt} ${tn}`:Dt,"aria-label":n(`touch.${a}.label`),"aria-pressed":d,disabled:m,onPointerDown:()=>o(a),onClick:({detail:u})=>u===0&&o(a),children:h}),c=(a,h)=>v(a,X.jsxs(X.Fragment,{children:[X.jsx(Xn,{}),n(`touch.${a}`)]}),{isOn:h});return X.jsxs("div",{className:Jo,children:[c("danceFloor",t),c("lobby",s),X.jsxs("div",{className:qo,children:[v("stripColor",X.jsxs(X.Fragment,{children:[X.jsx("span",{className:Qo,style:{background:`color-mix(in srgb, ${zn(r)} ${p}%, transparent)`}}),n("touch.stripColor")]})),v("stripDarker","−",{isDisabled:i===0}),v("stripBrighter","+",{isDisabled:i===me.most})]}),v("cat",n("touch.cat"))]})}var Yn="_9awjkw0",$n="_9awjkw1";const ye=["Sitting","OnPaws","OnBelly"],Vn=.6,jn=.06,Kn=70,Zn=7.5,Jn=.95,qn=1.5,Qn=14,Wt=.3,er=11,Yt=.4,tr=2.4,or=7,nr=3.7,rr=.2,$t=2.9,sr=.32,Ie=2*Math.PI,ze=(e,o,n,t)=>e[0]*o+e[1]*n+e[2]*t,Ge=e=>{const o=Math.sin(e*127.1+11.7)*43758.5453;return o-Math.floor(o)};function tt(e,o,n,t){const s=Math.floor(e/o),r=s*o+Ge(s+t)*(o-n);return Math.sin(Math.PI*K((e-r)/n,0,1))}const ht=e=>{const[o,n,t]=ye.map(s=>+(s===e));return[o??0,n??0,t??0]},ar={position:"Sitting",shares:ht("Sitting"),change:{from:ht("Sitting"),done:1},time:0,pace:0,leaning:{angle:0,speed:0},tilting:{angle:0,speed:0},lag:0,look:{yaw:0,pitch:0}};function ir(e){const o=ye[(ye.indexOf(e.position)+1)%ye.length];return{...e,position:o??e.position,change:{from:e.shares,done:0}}}function Vt({angle:e,speed:o},n,t){const s=o+n,r=s-(Kn*e+Zn*s)*t;return{angle:K(e+r*t,-Wt,Wt),speed:r}}function cr(e,o,n,t,s,r){if(r<=0)return e;const i=e.time+r,p=Math.hypot(o.speedX,o.speedZ),v=e.pace+(p-e.pace)*ae(Qn,r),c=(Math.sin(n.yaw)*o.speedX-Math.cos(n.yaw)*o.speedZ)/Math.max(p,.1),a=Math.min(1,e.change.done+r/Vn),h=a*a*(3-2*a),[d,m,u]=ht(e.position),{from:l}=e.change,w=(F,y)=>y+(F-y)*h,R=Math.floor(i/tr),T=(2*Ge(R)-1)**3,A={yaw:K(N(ze(e.shares,62,52,24))*T+.16*s,-1,1),pitch:N(ze(e.shares,11,9,5))*(2*Ge(R+.5)-1)},M=ae(or,r);return{...e,shares:[w(d,l[0]),w(m,l[1]),w(u,l[2])],change:{from:l,done:a},time:i,pace:v,leaning:Vt(e.leaning,Jn*(v-e.pace)*c,r),tilting:Vt(e.tilting,qn*s*(v/Et)*r,r),lag:K((e.lag+t)*(1-ae(er,r)),-Yt,Yt),look:{yaw:e.look.yaw+(A.yaw-e.look.yaw)*M,pitch:e.look.pitch+(A.pitch-e.look.pitch)*M}}}function lr(e,o,n,t,s){const{shares:r,time:i,look:p}=e,v=o.findIndex(({name:b},S)=>S>0&&b===o[0]?.name),c=o.slice(0,v),a=b=>r.reduce((S,E,g)=>H(S,U(o[g*v+b]?.at??[0,0,0],E)),[0,0,0]),h=e.leaning.angle,d=e.tilting.angle,{done:m}=e.change,u=-.09*Math.sin(Ie*m)*(m<1?1:0),l=Math.min(1,e.pace/Et),w=Math.sin(Ie*s.phase),R=Math.sin(i*2.2),T=r[0]+r[2],A=tt(i,4.3,.9,40),M=b=>N(3+2.6*b)*Math.sin(i*(1.5+.5*l)-.75*b)*T+N(1.5*b)*Math.sin(Ie*s.phase-.6*b)*l*T-.35*(d+.5*e.lag)*T,F=b=>O(Z(M(b)),k(-Math.abs(h)*.35*T+(b>2?N(16)*A*r[1]:0)+(b===4?N(9)*Math.sin(i*1.3)*r[1]:0))),y=(b,S)=>O(k((N(6)*Math.sin(Ie*s.phase-S)*l-.9*h)*r[2]),Z(b*(N(2.5)*(1+w*b)*l+Math.max(0,-b*d)*.6)*r[2])),L=(b,S)=>{const E=tt(i,$t,sr,S)*(Ge(Math.floor(i/$t)+S)>.4?1:0);return O(V(-b*N(26)*E),Z(-b*N(9*E+ze(r,0,3,11))))},x=-.55*t*(1-.6*r[2]),f={body:O(Y([0,jn*Math.sin(Math.PI*m),0]),V(e.lag*(1-.7*r[2])),Z(d),k(h+x),lt(1-u/2,1+u,1-u/2)),ribs:lt(1+.022*R,1+.012*R,1+.012*R),head:O(Z(-.75*d-N(4)*Math.sin(i*.6)*r[2]),k(-.75*h),V(-p.yaw),k(p.pitch+N(.8)*R*r[2])),earL:L(-1,3),earR:L(1,8),tail1:F(1),tail2:F(2),tail3:F(3),tail4:F(4),frontL:y(-1,.5),frontR:y(1,.9),hindL:y(-1,1.4),hindR:y(1,1.8)},_=[];for(const[b,{name:S,parent:E}]of c.entries()){const g=f[S];if(!g)throw new Error(`The cat does not know what to do with its ${S}.`);const P=_[E],I=P?z(a(b),a(E)):a(b);_.push(O(P??n,Y(I),g))}return{matrices:_.map((b,S)=>O(b,Y(U(a(S),-1)))),eyesOpen:ze(r,1,.93,.74)*(1-tt(i,nr,rr,20))}}const G=0,ne=1,wt=e=>e===G?-1:1,Q=.94,_e=1.5,ee=.55,Be=.34,yo=.06,ur=.07,jt=-.15,hr=.04,fr=.1,mr=45,dr=5,pr=.12,Er=1,ft=Be/_e,vr=2.6,Kt=.2,wr=7,Zt=4,Rr=.7,Fe=N(62),ot=9,gr=.45,Tr=N(42),yr=.27,_r=.035,br=[0,1.575,-.088],Sr=.45,Ne=2*Math.PI,Pr=[[0,16],[.045,0],[.28,0],[.42,-8],[.48,-22],[.585,-69],[.632,-78],[.736,-44],[.82,-6],[.96,22]],Ar=[[0,0],[ee,0],[.66,.06],[.77,.014],[.84,.012],[.915,.014]],xr=[[0,.051],[.15,.017],[.22,.011],[.345,.024]];function mt(e,o,n=1){const t=(o%n+n)%n,s=m=>{const[u,l]=e[(m+e.length)%e.length]??[0,0];return[u+n*Math.floor(m/e.length),l]},r=e.findIndex(([m])=>m>t),i=r===-1?e.length-1:r-1,p=m=>(s(m+1)[1]-s(m)[1])/(s(m+1)[0]-s(m)[0]),v=m=>{const[u,l]=[p(m-1),p(m)];return u*l>0?2*u*l/(u+l):0},[c,a]=s(i),[h,d]=s(i+1);return Mr(a,d,v(i)*(h-c),v(i+1)*(h-c),(t-c)/(h-c))}function Mr(e,o,n,t,s){const r=s*s,i=r*s;return(2*i-3*r+1)*e+(i-2*r+s)*n+(3*r-2*i)*o+(i-r)*t}function _o(e){const o=N(mt(Pr,e));if(e<ee)return{ahead:Be-_e*e,lift:0,tilt:o};const n=-_e*(1-ee),t=Be-_e*ee,s=(e-ee)/(1-ee),r=Be-t;return{ahead:t+n*s+(10*r-8*n)*s**3+(-15*r+11.5*n)*s**4+(6*r-4.5*n)*s**5,lift:mt(Ar,e),tilt:o}}const Jt={beside:.092,behind:.018};function dt(e,{x:o,z:n},t){const s=wt(e)*Jt.beside*Q,r=Jt.behind*Q;return{x:o+Math.cos(t)*s-Math.sin(t)*r,z:n+Math.sin(t)*s+Math.cos(t)*r,facing:t}}const bo=(e,o)=>[dt(G,e,o),dt(ne,e,o)],Lr=(e,o)=>({phase:ft,walking:0,time:0,turning:0,facing:o,course:0,isBackward:!1,feet:bo(e,o),ground:[e.height,e.height]});function Ir(e,o,n,t){const s=new Map(e.map(({name:E},g)=>[E,g])),r=E=>{const g=s.get(E);if(g===void 0)throw new Error(`The player's skeleton has no ${E}.`);return g},i=E=>e[r(E)]?.at??[0,0,0];let p=e.map(()=>[]);const v=E=>p[r(E)]??[],c=E=>{const g=e[e[r(E)]?.parent??-1];if(!g)throw new Error(`${E} hangs on nothing.`);return O(v(g.name),Y(z(i(E),g.at)))},a=(E,...g)=>{p[r(E)]=O(c(E),...g)},{time:h,turning:d,facing:m}=t,u=fe(0,1,t.walking),l=1-u,w=(E,g)=>.6*Math.sin(h*E+g)+.4*Math.sin(h*E*1.73+2*g),R=Math.sin(h*1.9),T=(E=0)=>Math.cos(t.phase*Ne-N(E))*u,A=-W(m,n.yaw),{pitch:M}=n,F=E=>{const g=Ye=>N(Ye)*E,P=Math.sin(h*.55)*l,[,I]=i("hips"),C=J(.0025-6e-4*R,mt(xr,t.phase,.5)+.003*w(1.1,3),u),D=.011*Math.cos(2*(t.phase*Ne-N(52)))*u,B=u*Math.cos(t.course)*(t.isBackward?-.6:1);p[r("hips")]=O(Y([(-.02*T(100)+.007*P)*E,I-C*E,-D*E]),V(-g(7)*T()*Math.cos(t.course)),Z(-g(3.4)*T(75)-g(.8)*P-g(.5)*d*u),k(-g(3)*B));const $=Math.cos(2*(t.phase*Ne-N(28)))*u,q=1+.15*w(.7,1);a("spine",V(.3*A+g(5)*T(8)*q),Z(g(2.6)*T(80)+g(.6)*P-g(.7)*d*u),k(.05*M-g(1.2)*B-g(.9)*$)),a("chest",V(.34*A+g(8)*T(20)*q),Z(g(2)*T(95)+g(.5)*P-g(.7)*d*u),k(.07*M+g(.9)*R*J(1,.4,u)-g(1.2)*B-g(1.1)*$));const he=O(V(A),k(M),Z(g(.9)*w(.31,5)-g(.8)*T(110)));a("neck",V(.17*A-g(2)*T(18)),Z(-g(.8)*T(95)),k(.34*M+g(.7)*$));const[te=0,pe=0,Ee=0]=c("head").slice(12);return p[r("head")]=O(Y([te,pe,Ee]),he),j(v("head"),z(br,i("head")))},y=F(0);p=e.map(()=>[]);const L=F(1);for(const E of[G,ne]){const g=E===G?"L":"R",P=wt(E),I=(E===G?1.05:.9)+.14*w(.83,4*E),C=P*T(10)*I*(t.isBackward?.6:1),D=((1+P*Math.cos(t.phase*Ne-N(38)))/2)**1.6,B=.12*M;a(`upperArm${g}`,V(P*N(4)*C),k(N(20)*C-N(3)*u+N(.7)*R*l-.8*B),Z(-P*N(18+.8*R))),a(`foreArm${g}`,V(P*N(7)*D*u),k(N(J(9,3+27*D*I,u))),Z(-P*N(6))),a(`hand${g}`,k(N(7)*P*T(65)),Z(-P*N(7)));const $=(t.phase+(E===G?0:.5))%1,q=_o($),he=q.tilt*u,te=i(`foot${g}`),pe=i(`toes${g}`),{foot:Ee,lift:Ye}=So(t,E),[gt,Tt]=[(Ee.x-o.x)/Q,(Ee.z-o.z)/Q],[yt,_t]=[Math.cos(m),Math.sin(m)],bt=-W(m,Ee.facing)*l,ko=[J(gt*yt+Tt*_t,P*yo+q.ahead*Math.sin(t.course),u),te[1]+J(Ye,q.lift,u)+(t.ground[E]-o.height)/Q,J(Tt*yt-gt*_t,te[2]-q.ahead*Math.cos(t.course),u)],St=V(bt-P*fr),Ho=O(St,k(he)),zo=fe(ee,ee+.2,$),Pt=N(mr),At=Pt*Math.tanh(Math.max(0,-he)/Pt)*(1-zo),Go=[te[0],0,te[2]+hr],xt=[pe[0],0,jt],Xo=N(9)*Math.sin(Math.PI*K(($-ee)/(1-ee),0,1))+1e-6,Pe=(he-Math.hypot(he,Xo))/2,Wo=he-Pe,Yo=z(H(j(k(Pe+Math.min(At,-Pe)),z(pe,xt)),j(k(Pe),z(te,pe))),z(te,xt)),Mt=z(te,Go),$o=z(j(k(Wo),Mt),Mt),Vo=H(ko,j(St,H(Yo,$o))),$e=`thigh${g}`,Ve=`shin${g}`,ve=j(v("hips"),z(i($e),i("hips"))),Lt=z(i(Ve),i($e)),It=z(te,i(Ve)),we=Math.hypot(...Lt),je=Math.hypot(...It),Ft=z(Vo,ve),Ke=we+je,Ze=Ke*J(.001,.015,u),Nt=Math.hypot(...Ft),Ot=Math.max(0,Nt-Ke+Ze),Ae=Ot>0?Ke-Ze*Math.exp(-Ot/Ze):Nt,xe=le(Ft),Ut=H(ve,U(xe,Ae)),Je=le(ue(xe,j(V(bt/2),[P*.12,0,-1]))),jo=ue(Je,xe),qe=(we*we-je*je+Ae*Ae)/(2*Ae),Ko=Math.sqrt(Math.max(0,we*we-qe*qe)),Qe=H(ve,H(U(xe,qe),U(jo,Ko)));p[r($e)]=O(Y(ve),qt(Lt,z(Qe,ve),Je)),p[r(Ve)]=O(Y(Qe),qt(It,z(Ut,Qe),Je)),p[r(`foot${g}`)]=O(Y(Ut),Ho),a(`toes${g}`,k(At))}const x=O(Y([o.x,o.height,o.z]),V(-m),lt(Q,Q,Q)),f=e.map(({at:E},g)=>O(x,p[g]??[],Y(U(E,-1)))),_=E=>f[r(E)]??[],b=["L","R"].flatMap(E=>{const[g]=i(`foot${E}`);return[j(_(`foot${E}`),[g,0,ur]),j(_(`toes${E}`),[g,0,jt])]}),S=H(y,U(z(L,y),Sr));return{matrices:f,head:_("head"),soles:b,eye:j(x,S)}}function So({feet:e,step:o},n){if(o?.side!==n)return{foot:e[n],lift:0};const{from:t,to:s,done:r}=o,i=fe(0,1,r);return{foot:{x:J(t.x,s.x,i),z:J(t.z,s.z,i),facing:t.facing+W(t.facing,s.facing)*i},lift:_r*Math.sin(Math.PI*r)}}function qt(e,o,n){const t=le(e),s=le(z([1,0,0],U(t,t[0]))),r=He(s,t,ue(s,t)),i=le(o),p=He(n,i,ue(n,i));return O(p,vt(r))}function Fr(e,o,n,t,s,r,i){if(i<=0)return e;const[p,v]=[n.x-o.x,n.z-o.z],c=Math.hypot(p,v),a=c>pr*Et*i,h=K(s/i,-Zt,Zt),d=e.turning+(h-e.turning)*ae(wr,i),m=K(e.walking+(a?dr:-3.4)*i,0,1);let{phase:u,facing:l,course:w,isBackward:R,feet:T,step:A}=e;if(a){const y=Math.atan2(p,-v),L=Math.abs(W(t.yaw,y));(Math.abs(L-Math.PI/2)>.2||e.walking===0)&&(R=L>Math.PI/2+.05);const x=R?y+Math.PI:y,f=K(W(t.yaw,x)*Rr,-Fe,Fe);l+=W(l,t.yaw+f)*ae(ot,i),w+=W(w,W(l,x))*ae(2*ot,i),e.walking===0&&(u=R?0:ee),u+=(R?-1:1)*c/(Q*_e)/Math.max(.4,fe(0,1,m))}else if(e.walking>0){const y=((R?u-ft:ft-u)%.5+.5)%.5;u+=(R?-1:1)*Math.min(y,Er*i)}if(u=(u%1+1)%1,m>0)T=bo(n,l),A=void 0;else{({feet:T,step:A}=Nr(e,n,t,i));const y=T[G].facing+W(T[G].facing,T[ne].facing)/2,L=y+gr*W(y,t.yaw);l+=W(l,L)*ae(ot,i)}l=t.yaw-K(W(l,t.yaw),-1.2*Fe,1.2*Fe);const M={...e,phase:u,walking:m,turning:d,facing:l,course:w,isBackward:R,feet:T,step:A},F=[G,ne].map(y=>{const L=(u+(y===G?0:.5))%1,{ahead:x,lift:f}=_o(L),_=x*Q,{foot:b}=So(M,y),S=wt(y)*yo*Q,E=C=>{const D=l+w,B=n.x+Math.sin(D)*C+Math.cos(l)*S,$=n.z-Math.cos(D)*C+Math.sin(l)*S;return vo(r.grounds,J(b.x,B,m),J(b.z,$,m))},g=_+(R?-Kt:Kt),P=f>0?Math.max(E(_),E(g)):E(_),I=vr*i;return e.ground[y]+K(P-e.ground[y],-I,I)});return{...M,time:e.time+i,ground:[F[G]??0,F[ne]??0]}}function Nr({feet:e,step:o},n,t,s){if(o){const h=o.done+s/yr;return h<1?{feet:e,step:{...o,done:h}}:{feet:o.side===G?[o.to,e[ne]]:[e[G],o.to],step:void 0}}const r=[G,ne].map(h=>W(e[h].facing,t.yaw)),[i=0,p=0]=r,v=Math.abs(W(e[G].facing,e[ne].facing))>N(8);if(!v&&Math.abs(i)<Tr)return{feet:e,step:o};const c=i+p>0,a=v?Math.abs(i)>Math.abs(p)?G:ne:c?ne:G;return{feet:e,step:{side:a,from:e[a],to:dt(a,n,t.yaw),done:0}}}const Po=[1,.8,.65,.5],Qt=45,Or=21,Ur=.15,Dr={step:0,frames:[],isSettled:!1},Cr=({step:e})=>Po[e]??1;function Br(e,o){const{step:n,isSettled:t}=e;if(t)return e;const s=[...e.frames,o];if(s.length<Qt)return{...e,frames:s};const r=s.sort((v,c)=>v-c)[Qt>>1]??0;if(r<=Or)return{...e,frames:[]};const i=e.before??r;return n<Po.length-1?{step:n+1,frames:[],before:i,isSettled:t}:{step:r<i*(1-Ur)?n:0,frames:[],before:i,isSettled:!0}}function Ao(e,o,n,t){const s=1/Math.tan(e/2);return[s/o,0,0,0,0,s,0,0,0,0,(t+n)/(n-t),-1,0,0,2*t*n/(n-t),0]}function kr(e,o){const n=e.projection.map((t,s)=>[0,5,8,9].includes(s)?t/o:t);return{...e,projection:n}}function Hr(e,o,n,t){return xo(e,O(V(-o),k(n)),t)}function zr(e,{ahead:o,up:n},t){return xo(e,He(ue(o,n),n,U(o,-1)),t)}const xo=(e,o,n)=>({eye:e,view:O(vt(o),Y(U(e,-1))),projection:n});function nt({eye:e,view:o,projection:n},{at:t,normal:s}){const r=on(t,s),i=O(o,r),p=j(O(i,Y(t)),s).map((T,A)=>T-(j(i,t)[A]??0)),[v,c,a]=p,h=j(i,t),d=-(v*h[0]+c*h[1]+a*h[2]),m=(Math.sign(v)+(n[8]??0))/(n[0]??1),u=(Math.sign(c)+(n[9]??0))/(n[5]??1),l=(1+(n[10]??0))/(n[14]??1),w=2/(v*m+c*u-a+d*l),R=[...n];return R[2]=v*w,R[6]=c*w,R[10]=a*w+1,R[14]=d*w,{eye:j(r,e),view:i,projection:R}}function Gr(e,{view:o,projection:n}){const t=O(n,o),s=([a,h,d])=>[0,1,2,3].map(m=>(t[m]??0)*a+(t[m+4]??0)*h+(t[m+8]??0)*d+(t[m+12]??0)),r=e.map(s),i=a=>(a[2]??0)+(a[3]??0),p=r.flatMap((a,h)=>{const d=r[(h+1)%r.length]??a,[m,u]=[i(a),i(d)],l=a.map((w,R)=>w+((d[R]??0)-w)*m/(m-u));return[...m>0?[a]:[],...m>0!=u>0?[l]:[]]});if(p.length===0)return;const v=a=>p.map(h=>(h[a]??0)/(h[3]??1)/2+.5),c={left:Math.max(0,Math.min(...v(0))),right:Math.min(1,Math.max(...v(0))),bottom:Math.max(0,Math.min(...v(1))),top:Math.min(1,Math.max(...v(1)))};return c.left<c.right&&c.bottom<c.top?c:void 0}function re(e,{vertex:o,fragment:n}){const t=e.createProgram(),s=[o,n].map((c,a)=>{const h=e.createShader(a===0?e.VERTEX_SHADER:e.FRAGMENT_SHADER);if(!h)throw new Error("WebGL is gone.");return e.shaderSource(h,c),e.compileShader(h),e.attachShader(t,h),h});if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){const c=[...s.map(a=>e.getShaderInfoLog(a)),e.getProgramInfoLog(t)];throw new Error(`A shader does not work: ${c.filter(Boolean).join(`
`)}`)}for(const c of s)e.deleteShader(c);const r=c=>new Map([[e.SAMPLER_2D,e.TEXTURE_2D],[e.SAMPLER_2D_ARRAY,e.TEXTURE_2D_ARRAY],[e.SAMPLER_CUBE,e.TEXTURE_CUBE_MAP]]).get(c),i=new Map;let p=0;const v=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);e.useProgram(t);for(let c=0;c<v;c++){const a=e.getActiveUniform(t,c),h=a&&e.getUniformLocation(t,a.name);if(!h)continue;const d=r(a.type)!==void 0;d&&e.uniform1i(h,p),i.set(a.name.replace("[0]",""),{location:h,type:a.type,unit:d?p++:-1})}return{use:()=>e.useProgram(t),set(c,a){const h=i.get(c);if(!h)return;const{location:d,type:m}=h,u=typeof a=="object"?a:[Number(a)];m===e.FLOAT?e.uniform1fv(d,u):m===e.FLOAT_VEC2?e.uniform2fv(d,u):m===e.FLOAT_VEC3?e.uniform3fv(d,u):m===e.FLOAT_VEC4?e.uniform4fv(d,u):m===e.FLOAT_MAT3?e.uniformMatrix3fv(d,!1,u):m===e.FLOAT_MAT4?e.uniformMatrix4fv(d,!1,u):e.uniform1i(d,u[0]??0)},read(c,a){const h=i.get(c),d=h&&r(h.type);d&&(e.activeTexture(e.TEXTURE0+h.unit),e.bindTexture(d,a))}}}function de(e,o,n,t=0,s=e.TRIANGLES){const r=c=>{if(c instanceof Float32Array)return e.FLOAT;if(c instanceof Uint8Array)return e.UNSIGNED_BYTE;if(c instanceof Int8Array)return e.BYTE;if(c instanceof Uint16Array)return e.UNSIGNED_SHORT;if(c instanceof Uint32Array)return e.UNSIGNED_INT;throw new Error("Vertices cannot have these numbers.")},i=e.createVertexArray();e.bindVertexArray(i);const p=new Map;for(const{location:c,size:a,data:h,stride:d=0,offset:m=0,type:u=r(h)}of o){let l=p.get(h);l||(l=e.createBuffer(),p.set(h,l),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,h,e.STATIC_DRAW)),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(c),e.vertexAttribPointer(c,a,u,u!==e.FLOAT,d,m)}n&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n,e.STATIC_DRAW)),e.bindVertexArray(null);const v=n instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT;return{draw(c=0,a=n?.length??t){e.bindVertexArray(i),n?e.drawElements(s,a,v,c*n.BYTES_PER_ELEMENT):e.drawArrays(s,c,a)}}}function Xr(e){const o={internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE},n={internal:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT},t=e.getExtension("EXT_color_buffer_float")!==null;return{color:o,bright:t?n:o}}function Mo(e){const o=e.getExtension("EXT_texture_filter_anisotropic");if(!o)return;const n=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT);e.texParameterf(e.TEXTURE_2D,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(16,n))}function Re(e,o){const{internal:n,format:t,type:s,depth:r=!1,mipmaps:i=!1}=o,p=Math.min(o.samples??0,e.getParameter(e.MAX_SAMPLES)),v=e.createTexture(),c=e.createFramebuffer(),a=p>0?e.createFramebuffer():null,h=p>0?e.createRenderbuffer():null,d=r?e.createRenderbuffer():null;e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i&&Mo(e);const m={texture:v,width:0,height:0,begin(){e.bindFramebuffer(e.FRAMEBUFFER,a??c),e.viewport(0,0,m.width,m.height)},end(u=[0,0,m.width,m.height]){a&&(e.bindFramebuffer(e.READ_FRAMEBUFFER,a),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,c),e.blitFramebuffer(...u,...u,e.COLOR_BUFFER_BIT,e.NEAREST)),e.bindFramebuffer(e.FRAMEBUFFER,null),i&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v),e.generateMipmap(e.TEXTURE_2D))},resize(u,l){u===m.width&&l===m.height||(m.width=u,m.height=l,e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v),e.texImage2D(e.TEXTURE_2D,0,n,u,l,0,t,s,null),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v,0),a&&(e.bindFramebuffer(e.FRAMEBUFFER,a),e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorageMultisample(e.RENDERBUFFER,p,n,u,l),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,h)),d&&(e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorageMultisample(e.RENDERBUFFER,p,e.DEPTH_COMPONENT24,u,l),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d)),e.bindFramebuffer(e.FRAMEBUFFER,null))}};return m}function Lo(e){const o=e.createVertexArray();return n=>{n.use(),e.bindVertexArray(o),e.drawArrays(e.TRIANGLES,0,3)}}const Xe=`#version 300 es
out vec2 vPlace;
void main() {
  vPlace = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  gl_Position = vec4(vPlace * 2.0 - 1.0, 0.0, 1.0);
}`;function Io(e,o,{isColor:n,repeats:t}){const s=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,n?e.SRGB8_ALPHA8:e.RGBA8,o.width,o.height,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),t||(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),Mo(e),s}function eo(e,{internal:o,format:n,type:t},s,r,i){const p=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D_ARRAY,p),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,o,s,r,i.length);for(const[v,c]of i.entries())e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,v,s,r,1,n,t,c);return e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),p}const Se=`
uniform float uExposure;
/** Whether the picture keeps the plain brightness, because it is a reflection that something else will use. */
uniform bool uKeepsBrightness;
/** Two numbers for the plane that the picture is a reflection in: y = uPlane.x, and whether there is one. */
uniform vec2 uPlane;
out vec4 color;

float brightness(vec3 light) {
  return dot(light, vec3(0.2126, 0.7152, 0.0722));
}

/** The phone that took the photos of the school saw the light of the lamps like this. */
const vec3 BALANCE = vec3(0.944, 0.99, 1.092);
/** Brighter than this, a camera cannot tell colors apart. White is 1. */
const float BRIGHTEST = 4.0;

/** Like a photo: the darkest is darker, close to white it gets softer, and what is far too bright turns white. */
vec3 forScreen(vec3 light) {
  vec3 plain = light * uExposure * BALANCE;
  plain *= plain / (plain + 0.02);
  vec3 caught = mix(plain, BRIGHTEST - (BRIGHTEST - 1.0) * exp((1.0 - plain) / (BRIGHTEST - 1.0)), step(1.0, plain));
  float most = max(max(caught.r, caught.g), max(caught.b, 0.0001));
  float soft = most < 0.6 ? most : 1.0 - 0.4 * exp((0.6 - most) / 0.4);
  vec3 each = mix(caught, 1.0 - 0.4 * exp((0.6 - caught) / 0.4), step(0.6, caught));
  // Half of it keeps its color, and in the other half each color gets to its end on its own.
  vec3 shown = 0.5 * (caught * (soft / most) + each);
  return mix(shown * 12.92, 1.055 * pow(shown, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, shown));
}

/** Noise that is too fine to see. It hides the steps between the 256 shades of the screen. */
float grain() {
  return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
}

/** The fourth number says how much brighter than white it is, or for reflections, how far away from the plane. */
vec4 finished(vec3 light, vec3 position, vec3 eye) {
  if (uKeepsBrightness) {
    float share = (position.y - uPlane.x) / max(position.y - eye.y, 0.001);
    return vec4(light, uPlane.y > 0.0 ? distance(position, eye) * clamp(share, 0.0, 1.0) : 1.0);
  }
  float beyond = log2(max(brightness(light) * uExposure, 1.0)) / 6.0;
  return vec4(forScreen(light) + grain() / 255.0, min(beyond, 1.0));
}`,We=`
uniform samplerCube uRoom;
/** From the world to the directions of the room. */
uniform mat3 uToRoom;
uniform vec3 uRoomMiddle;
/** Where the walls are, seen from the middle. */
uniform vec3 uRoomLow;
uniform vec3 uRoomHigh;

const float ROUGHEST = 5.0;

/** Where one sees a wall of the room, from a place in a direction. */
vec3 wallAhead(vec3 position, vec3 direction) {
  vec3 from = uToRoom * (position - uRoomMiddle);
  vec3 way = uToRoom * direction;
  way += vec3(lessThan(abs(way), vec3(1e-4))) * 1e-4;
  vec3 ends = max((uRoomHigh - from) / way, (uRoomLow - from) / way);
  return position + direction * max(min(min(ends.x, ends.y), ends.z), 0.0);
}

vec3 roomSeen(vec3 position, vec3 direction, float rough) {
  return textureLod(uRoom, uToRoom * (wallAhead(position, direction) - uRoomMiddle), rough * ROUGHEST).rgb;
}

/** How much of the light from a direction a surface reflects to the eye (after Brian Karis, "Physically Based Shading on Mobile"). */
vec3 shine(vec3 straightOn, float rough, float facing) {
  vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a = min(r.x * r.x, exp2(-9.28 * facing)) * r.x + r.y;
  vec2 share = vec2(-1.04, 1.04) * a + r.zw;
  return straightOn * share.x + share.y;
}`,Wr=`
vec3 unfold(vec2 folded) {
  vec3 direction = vec3(folded, 1.0 - abs(folded.x) - abs(folded.y));
  float back = max(-direction.z, 0.0);
  direction.xy += mix(vec2(back), vec2(-back), greaterThanEqual(direction.xy, vec2(0.0)));
  return normalize(direction);
}`,Fo=`
uniform highp sampler2DArray uLightPicture;
uniform highp sampler2DArray uLightDirections;
/** How strongly each layer shines, and last what each light of the LED strip sheds on what is next to it. */
uniform highp vec3 uLight[LAYERS + 1];

/** The light at a place of the light picture, and where most of it comes from. */
vec3 lightAt(vec2 place, out vec3 from) {
  vec3 sum = vec3(0.0);
  from = vec3(0.0);
  for (int layer = 0; layer < LAYERS; layer++) {
    if (uLight[layer] == vec3(0.0)) continue;
    vec3 light = texture(uLightPicture, vec3(place, layer)).rgb * uLight[layer];
    from += (texture(uLightDirections, vec3(place, layer)).rgb * 2.0 - 1.0) * (light.r + light.g + light.b + 1e-6);
    sum += light;
  }
  return sum;
}`,Yr=`
precision highp float;
layout(location = 0) in vec3 aPlace;
layout(location = 1) in vec2 aNormal;
layout(location = 2) in vec2 aPicture;
layout(location = 3) in vec2 aLight;
uniform mat4 uCamera;
uniform vec3 uMin;
uniform vec3 uSize;
uniform vec4 uPictureArea;
/** Whether each pixel looks up its light. Else the vertices do. */
uniform highp int uMapped;
out vec3 vPosition;
out vec3 vNormal;
out vec2 vPicture;
centroid out vec2 vLightPlace;
out vec3 vLight;
out vec3 vLightFrom;
${Wr}
${Fo}
void main() {
  vPosition = uMin + aPlace * uSize;
  vNormal = unfold(aNormal);
  vPicture = uPictureArea.xy + aPicture * uPictureArea.zw;
  vLightPlace = aLight;
  vLight = vLightFrom = vec3(0.0);
  if (uMapped == 0) vLight = lightAt(aLight, vLightFrom);
  gl_Position = uCamera * vec4(vPosition, 1.0);
}`,$r=`
precision highp float;
precision highp samplerCube;
precision highp sampler2D;
in vec3 vPosition;
in vec3 vNormal;
in vec2 vPicture;
/** Never beyond the edge of a wall, because that is where another one begins on the light picture. */
centroid in vec2 vLightPlace;
in vec3 vLight;
in vec3 vLightFrom;
uniform vec3 uEye;
uniform highp int uMapped;
uniform vec3 uColor;
uniform bool uHasPicture;
uniform sampler2D uPicture;
uniform float uRough;
uniform float uMetal;
uniform float uGlow;
uniform bool uSeesLamps;
uniform float uBump;
uniform float uRelief;
uniform float uReliefTile;
uniform sampler2D uPlaster;
/** 1 for what covers everything behind it, less for glass. */
uniform float uOpacity;
uniform bool uIsDecal;
${Fo}
${Se}
${We}

/** How much light of the lamps gets past the person in front of the mirror, seen only there. */
uniform bool uHasPerson;
/** The bottoms of the person's shoes: left heel, left tip, right heel, right tip. */
uniform vec3 uSoles[4];

float distanceToLine(vec3 point, vec3 from, vec3 to) {
  vec3 way = to - from;
  return distance(point, from + way * clamp(dot(point - from, way) / dot(way, way), 0.0, 1.0));
}

float lightPastPerson(vec3 normal) {
  if (!uHasPerson) return 1.0;
  float left = distanceToLine(vPosition, uSoles[0], uSoles[1]);
  float right = distanceToLine(vPosition, uSoles[2], uSoles[3]);
  float shoes = 0.42 * (exp(-left * left / 0.006) + exp(-right * right / 0.006));
  float around = 0.34 * exp(-min(left, right) * min(left, right) / 0.1);
  return 1.0 - min(shoes + around, 0.85) * max(normal.y, 0.0);
}

/** The slopes of plaster, in two sizes so that nobody sees it repeat, and a little dirt. */
vec3 plastered(vec3 normal, out float shade) {
  vec3 side = abs(normal);
  vec3 across = vec3(1.0, 0.0, 0.0);
  vec3 up = vec3(0.0, 1.0, 0.0);
  if (side.y > max(side.x, side.z)) up = vec3(0.0, 0.0, -1.0);
  else if (side.x > side.z) across = vec3(0.0, 0.0, 1.0);
  vec2 place = vec2(dot(vPosition, across), dot(vPosition, up)) / uReliefTile;
  vec3 fine = texture(uPlaster, place).rgb;
  vec3 coarse = texture(uPlaster, place * 0.31 + 0.37).rgb;
  vec2 slope = (fine.xy - 0.5) + 0.7 * (coarse.xy - 0.5);
  shade = 1.0 + 0.07 * (coarse.z - 0.5) + 0.05 * (fine.z - 0.5);
  return normalize(normal + uRelief * (across * slope.x + up * slope.y));
}

/** Tilts a surface by how fast its height changes from pixel to pixel (Morten Mikkelsen, "Bump Mapping Unparametrized Surfaces"). */
vec3 bumped(vec3 normal, float height) {
  vec3 right = dFdx(vPosition);
  vec3 up = dFdy(vPosition);
  vec3 a = cross(up, normal);
  vec3 b = cross(normal, right);
  float area = dot(right, a);
  vec3 slope = sign(area) * (dFdx(height) * a + dFdy(height) * b);
  return normalize(abs(area) * normal - slope);
}

#ifdef FLOOR
/** This part of what a floor reflects is as clear as uRough says. Its grain scatters the rest. */
uniform float uClear;
/** How fast that part gets smaller for an eye that looks down at the floor instead of across it. */
uniform float uHaze;
const float GRAIN = 0.5;

float clearPart(float facing) {
  return uClear * exp(-uHaze * uHaze * facing * facing);
}

/** How steep the tiny grains and craters in its paint are. */
uniform float uGrains;

/** About one of them in each cell of a grid, up to 5 mm wide. From further away, they are too small to see. */
vec3 grained(vec3 normal) {
  vec2 place = vPosition.xz / 0.017;
  float seen = 1.0 - smoothstep(0.12, 0.5, max(length(dFdx(place)), length(dFdy(place))));
  if (seen == 0.0) return normal;
  vec2 slope = vec2(0.0);
  for (int i = 0; i < 9; i++) {
    vec2 cell = floor(place) + vec2(i % 3 - 1, i / 3 - 1);
    vec3 random = fract(sin(vec3(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)), dot(cell, vec2(41.9, 371.9)))) * 43758.5453);
    vec2 away = (place - cell - random.xy) / (0.06 + 0.10 * random.z * random.z);
    slope += away * exp(-dot(away, away)) * (fract(random.z * 7.0) < 0.6 ? 1.0 : -1.0);
  }
  return normalize(normal + uGrains * seen * vec3(slope.x, 0.0, slope.y));
}

float noise(vec2 place) {
  vec2 cell = floor(place), part = smoothstep(0.0, 1.0, place - cell);
  vec4 corners = fract(sin(vec4(0.0, 1.0, 57.0, 58.0) + dot(cell, vec2(1.0, 57.0))) * 43758.5453);
  return mix(mix(corners.x, corners.y, part.x), mix(corners.z, corners.w, part.x), part.y);
}

/** Its paint is more worn in some places than in others: how rough it is here. */
float wornRough() {
  float worn = mix(noise(vPosition.xz / 0.24), noise(vPosition.xz / 0.85), 0.65);
  return uRough * mix(0.82, 1.3, smoothstep(0.2, 0.8, worn));
}

const float PI = 3.14159265;

/** How much a surface reflects from a light to the eye ("GGX", with Heitz's shadows and Schlick's "Fresnel"). */
float glint(vec3 normal, vec3 toEye, vec3 toLight, float a) {
  vec3 middle = normalize(toEye + toLight);
  float light = max(dot(normal, toLight), 0.001);
  float eye = max(dot(normal, toEye), 0.001);
  float high = dot(normal, middle);
  float a2 = a * a;
  float slope = high * high * (a2 - 1.0) + 1.0;
  float shadow = light * sqrt(eye * eye * (1.0 - a2) + a2) + eye * sqrt(light * light * (1.0 - a2) + a2);
  float edge = 0.04 + 0.96 * pow(1.0 - max(dot(toLight, middle), 0.0), 5.0);
  return a2 / (PI * slope * slope) * 0.5 / shadow * edge;
}

uniform bool uHasReflection;
uniform sampler2D uReflection;
uniform vec2 uScreen;
/** How many heights of the picture one radian is in its middle. */
uniform float uFocalLength;
/** Where up is in the picture. A phone can be held askew. */
uniform vec2 uUpright;
uniform bool uHasPlanks;
const int TAPS = 24;

/** No plank lies perfectly flat, so each one reflects a little to the side. This is how the floor's picture is laid out. */
vec3 laid(vec3 normal) {
  float row = floor(vPosition.z / 0.195);
  float plank = floor((vPosition.x - mod(2.195 + (row - 5.0) * 0.1367, 1.29)) / 1.29);
  vec2 turned = fract(sin(vec2(row * 12.71 + plank * 31.17, row * 26.95 + plank * 18.33)) * 43758.5453) - 0.5;
  return normalize(normal + vec3(turned.x, 0.0, turned.y) * vec3(0.016, 0.0, 0.009));
}

/** From heights of the picture, to the side and up, to parts of its width and height. */
vec2 onPicture(vec2 way) {
  vec2 turned = vec2(way.x * uUpright.y + way.y * uUpright.x, way.y * uUpright.y - way.x * uUpright.x);
  return turned * vec2(uScreen.y / uScreen.x, 1.0);
}

/** The room upside down in the floor. The further away something is from the floor, the more its reflection blurs. */
vec3 floorSeen(vec3 toEye, vec3 normal, float facing, float rough) {
  vec2 place = gl_FragCoord.xy / uScreen;
  float near = distance(uEye, vPosition);
  float away = textureLod(uReflection, place, 3.0).a;
  // What one radian is for what gets reflected, in heights of the picture. It looks flatter from the side.
  vec2 radian = vec2(facing, 1.0) * away / (away + near) * uFocalLength;
  vec3 ahead = normalize(vec3(-toEye.x, 0.0, -toEye.z));
  place += onPicture(2.0 * radian * vec2(dot(normal, vec3(-ahead.z, 0.0, ahead.x)), dot(normal, ahead)));
  vec2 spread = 2.0 * rough * rough * radian;
  float turn = grain() * 0.4;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < TAPS; i++) {
    float share = (float(i) + 0.5) / float(TAPS);
    float angle = float(i) * 2.39996 + turn;
    // Most of the light goes where a mirror would send it, some of it far beyond ("GGX").
    float reach = sqrt(share / (1.0 - share));
    // Each tap stands for the area up to the next ones. With smaller ones, a lamp would get a halo of single dots.
    vec2 area = spread * 0.36 * (1.0 + reach * reach);
    vec2 tap = place + onPicture(vec2(cos(angle), sin(angle)) * reach * spread);
    sum += textureGrad(uReflection, tap, onPicture(vec2(area.x, 0.0)), onPicture(vec2(0.0, area.y))).rgb;
  }
  return sum / float(TAPS);
}
#endif

/** The strips of little lights ("Strip" in school.ts). */
uniform vec3 uStripFrom[STRIPS];
uniform vec3 uStripStep[STRIPS];
uniform vec3 uStripOutward[STRIPS];
uniform float uStripCount[STRIPS];
/** Further away than this, all of their light is on the light picture (see StripShine in DanceSchool.Light.cs). */
const float STRIP_REACH = 0.45;

/** What a surface scatters of the closest little lights. They are too small for the light picture. A floor also reflects them. */
#ifdef FLOOR
vec3 stripsSeen(vec3 paint, vec3 normal, vec3 toEye, float clear) {
#else
vec3 stripsSeen(vec3 paint, vec3 normal) {
#endif
  vec3 sum = vec3(0.0);
  for (int strip = 0; strip < STRIPS; strip++) {
    vec3 way = vPosition - uStripFrom[strip];
    vec3 step_ = uStripStep[strip];
    float place = dot(way, step_) / dot(step_, step_);
    if (length(way - place * step_) > STRIP_REACH) continue;
    int closest = int(round(place));
    for (int i = closest - 3; i <= closest + 3; i++) {
      if (i < 0 || float(i) >= uStripCount[strip]) continue;
      vec3 toLight = uStripFrom[strip] + float(i) * step_ - vPosition;
      float far = length(toLight);
      toLight /= far;
      float facing = max(dot(normal, toLight), 0.0) * (0.25 + 0.75 * max(-dot(toLight, uStripOutward[strip]), 0.0));
      float fade = 1.0 - smoothstep(0.5 * STRIP_REACH, STRIP_REACH, far);
      vec3 scattered = paint;
#ifdef FLOOR
      // Each light is about 5 mm wide, so what it is reflected in looks a little duller.
      float wide = 0.0025 / far;
      scattered += PI * ((1.0 - clear) * glint(normal, toEye, toLight, GRAIN * GRAIN + wide)
        + clear * glint(normal, toEye, toLight, uRough * uRough + wide));
#endif
      sum += facing * fade / max(far * far, 0.0002) * scattered;
    }
  }
  return sum * uLight[LAYERS];
}

void main() {
  vec4 picture = uHasPicture ? texture(uPicture, vPicture) : vec4(1.0);
  vec3 paint = uColor * picture.rgb;
  vec3 flat_ = normalize(vNormal);
  vec3 normal = flat_;
  if (uRelief > 0.0) {
    float shade;
    normal = plastered(normal, shade);
    paint *= shade;
  }
  if (uBump > 0.0) normal = bumped(normal, 0.004 * uBump * sqrt(brightness(paint)));

  vec3 light = vLight;
  vec3 from = vLightFrom;
  if (uMapped == 1) light = lightAt(vLightPlace, from);
  from = normalize(from);
  // What faces the light more than the surface around it gets more of it. A flat surface keeps what it has.
  float level = dot(flat_, from);
  float offset = 0.15 - min(level, 0.0);
  light *= clamp((dot(normal, from) + offset) / (level + offset), 0.0, 2.0);
  light *= lightPastPerson(flat_);

  vec3 toEye = normalize(uEye - vPosition);
  float facing = clamp(abs(dot(normal, toEye)), 0.001, 1.0);
  vec3 straightOn = mix(vec3(0.04), paint, uMetal);
#ifdef FLOOR
  float rough = uRough;
  if (uHasPlanks) normal = laid(normal);
  if (uGrains > 0.0) {
    normal = grained(normal);
    rough = wornRough();
  }
  vec3 seen = uHasReflection ? floorSeen(toEye, normal, facing, rough) : roomSeen(vPosition, reflect(-toEye, normal), rough);
  float clear = clearPart(facing);
  seen = mix(roomSeen(vPosition, reflect(-toEye, normal), GRAIN), seen, clear);
#else
  vec3 seen = roomSeen(vPosition, reflect(-toEye, normal), uRough);
  // What gets less light than it would in the middle of the room is in a dark corner, and also reflects one.
  if (!uSeesLamps) seen *= min(1.0, brightness(light) / max(brightness(roomSeen(vPosition, flat_, 1.0)), 1e-6));
#endif
  vec3 shone = shine(straightOn, uRough, facing);
  // Only what is not reflected gets into the paint and out again.
  vec3 result = paint * light * (1.0 - uMetal) * (1.0 - shone) + seen * shone + paint * uGlow;
#ifdef FLOOR
  result += stripsSeen(paint, normal, toEye, clear);
#else
  result += stripsSeen(paint, normal) * (1.0 - uMetal);
#endif

  color = finished(result, vPosition, uEye);
  float opacity = uIsDecal ? picture.a : uOpacity;
  if (opacity < 1.0) color = vec4(color.rgb * opacity, opacity);
}`,No=({strips:e,layers:o},n="")=>{const t=`#version 300 es
#define STRIPS ${e}
#define LAYERS ${o}${n}`;return{vertex:t+Yr,fragment:t+$r}},Vr=e=>No(e),jr=e=>No(e,`
#define FLOOR`),Kr={vertex:`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
uniform mat4 uCamera;
out vec3 vPosition;
out vec3 vNormal;
void main() {
  vPosition = aPosition;
  vNormal = aNormal;
  gl_Position = uCamera * vec4(aPosition, 1.0);
}`,fragment:`#version 300 es
precision highp float;
precision highp samplerCube;
precision highp sampler2D;
in vec3 vPosition;
in vec3 vNormal;
uniform vec3 uEye;
uniform mat4 uCamera;
uniform bool uHasReflection;
uniform sampler2D uReflection;
/** It shows this many times as much as the picture of the eye, in both directions. */
uniform float uReflectionView;
/** The flat mirror that the picture was drawn for. */
uniform vec3 uFlatAt;
uniform vec3 uFlatNormal;
/** The glass takes a little of the light, least of the green. */
uniform vec3 uTint;
${Se}
${We}
void main() {
  vec3 way = reflect(normalize(vPosition - uEye), normalize(vNormal));
  if (!uHasReflection) {
    color = finished(uTint * roomSeen(vPosition, way, uKeepsBrightness ? 0.4 : 0.0), vPosition, uEye);
    // What a floor reflects of a mirror is as far away as what one sees in there.
    if (uKeepsBrightness) color.a += distance(vPosition, wallAhead(vPosition, way));
    return;
  }
  // The glass is bent, so it shows another part of the room than a flat mirror here. That part is somewhere else in the picture.
  vec3 end = wallAhead(vPosition, way);
  vec4 place = uCamera * vec4(end - 2.0 * dot(end - uFlatAt, uFlatNormal) * uFlatNormal, 1.0);
  vec4 seen = texture(uReflection, place.xy / place.w / uReflectionView * 0.5 + 0.5);
  color = vec4(seen.rgb * (uKeepsBrightness ? uTint : pow(uTint, vec3(1.0 / 2.2))), seen.a);
}`},Zr={vertex:`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPosition;
/** Away from the wall that it is on. */
layout(location = 1) in vec3 aOutward;
uniform vec3 uLight;
uniform mat4 uCamera;
uniform vec2 uScreen;
uniform float uFocalLength;
uniform vec3 uEye;
out vec3 vPosition;
out vec3 vLight;
const float SIZE = 0.0062;
/** How much larger than the light the halo is. */
const float HALO = 3.5;
/** They look half down to the floor. From above, one only sees a little of their light in the plastic around them. */
const vec3 DOWN = vec3(0.0, -0.9, 0.0);
const float IN_PLASTIC = 0.01;
void main() {
  vPosition = aPosition;
  float facing = dot(normalize(aOutward + DOWN), normalize(uEye - aPosition));
  gl_Position = uCamera * vec4(aPosition, 1.0);
  float size = SIZE * uFocalLength * uScreen.y / gl_Position.w;
  float drawn = max(size, 1.6) + 1.0;
  gl_PointSize = drawn * HALO;
  // As if it were a little closer, because the strip that it sits on is hardly behind it, and the floor cuts into its halo.
  vec4 closer = uCamera * vec4(aPosition + normalize(uEye - aPosition) * (0.01 + 0.006 * gl_Position.w), 1.0);
  gl_Position.z = closer.z / closer.w * gl_Position.w;
  vLight = uLight * min(1.0, 1.7 * size * size / (drawn * drawn))
    * (smoothstep(0.08, 0.16, facing) + IN_PLASTIC * clamp(facing / 0.08, 0.15, 1.0));
}`,fragment:`#version 300 es
precision highp float;
in vec3 vPosition;
in vec3 vLight;
uniform vec3 uEye;
${Se}
const float HALO = 3.5;
void main() {
  float reach = length(gl_PointCoord * 2.0 - 1.0);
  float halo = 0.002 * pow(max(1.0 - reach, 0.0), 2.5);
  color = finished(vLight * (1.0 - smoothstep(0.55, 1.0, reach * HALO) + halo), vPosition, uEye);
  if (uKeepsBrightness) color.a = 0.0;
}`},Oo=`
/** Four for each of the three heights: the mean light, and what is added for surfaces that face +x, +y and +z. */
uniform vec3 uAir[12];
uniform vec2 uAirHeights;
/**
 * How much of its light a surface gets if the light comes mostly from one side. Just adding a share for the way it faces
 * would take more than all the light from surfaces that face away, and leave dark patches with hard edges on them.
 */
float lightFrom(vec3 added, float mean, vec3 normal) {
  float size = length(added);
  if (size < 1e-5 || mean < 1e-5) return mean;
  float lean = min(size / (2.0 * mean), 1.0), power = 1.0 + 2.0 * lean, fromAll = (1.0 - lean) / (1.0 + lean);
  return mean * (fromAll + (1.0 - fromAll) * (power + 1.0) * pow(max(0.0, 0.5 + 0.5 * dot(added / size, normal)), power));
}
vec3 airLight(vec3 position, vec3 normal) {
  float place = clamp((position.y - uAirHeights.x) / (uAirHeights.y - uAirHeights.x), 0.0, 1.0) * 2.0;
  int low = place < 1.0 ? 0 : 4;
  vec3 light[4];
  for (int i = 0; i < 4; i++) light[i] = mix(uAir[low + i], uAir[low + 4 + i], place < 1.0 ? place : place - 1.0);
  vec3 sum;
  for (int i = 0; i < 3; i++) sum[i] = lightFrom(vec3(light[1][i], light[2][i], light[3][i]), light[0][i], normal);
  return max(sum, vec3(0.0));
}`,Uo=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aJoints;
layout(location = 3) in vec4 aWeights;
uniform mat4 uJoints[JOINT_COUNT];
mat4 skeleton() {
  return aWeights.x * uJoints[int(aJoints.x)] + aWeights.y * uJoints[int(aJoints.y)]
    + aWeights.z * uJoints[int(aJoints.z)] + aWeights.w * uJoints[int(aJoints.w)];
}`,Jr=e=>({vertex:`#version 300 es
#define JOINT_COUNT ${e}
precision highp float;
${Uo}
/** The color, and how much of the light gets into the folds. */
layout(location = 4) in vec4 aColor;
uniform mat4 uCamera;
out vec3 vPosition;
out vec3 vNormal;
out vec4 vColor;
void main() {
  mat4 joints = skeleton();
  vNormal = mat3(joints) * aNormal;
  vPosition = (joints * vec4(aPosition, 1.0)).xyz;
  vColor = aColor;
  gl_Position = uCamera * vec4(vPosition, 1.0);
}`,fragment:`#version 300 es
precision highp float;
precision highp samplerCube;
precision highp sampler2D;
in vec3 vPosition;
in vec3 vNormal;
in vec4 vColor;
uniform vec3 uEye;
uniform float uRough;
${Se}
${We}
${Oo}
void main() {
  vec3 normal = normalize(vNormal);
  vec3 toEye = normalize(uEye - vPosition);
  float facing = clamp(dot(normal, toEye), 0.001, 1.0);
  vec3 light = airLight(vPosition, normal) * vColor.a;
  vec3 seen = roomSeen(vPosition, reflect(-toEye, normal), uRough) * vColor.a;
  vec3 paint = vColor.rgb * vColor.rgb;
  // Fine fibers catch the light along the edges.
  float edge = pow(1.0 - facing, 3.0);
  vec3 result = paint * light * (1.0 + 0.35 * edge) + seen * shine(vec3(0.03), uRough, facing) * 0.6;
  color = finished(result, vPosition, uEye);
}`}),qr=e=>({vertex:`#version 300 es
#define JOINT_COUNT ${e}
precision highp float;
${Uo}
layout(location = 4) in vec3 aPawsPosition;
layout(location = 5) in vec3 aPawsNormal;
layout(location = 6) in vec3 aBellyPosition;
layout(location = 7) in vec3 aBellyNormal;
/** How much light gets to the surface in each position. */
layout(location = 8) in vec3 aLights;
layout(location = 9) in vec2 aCoat;
uniform mat4 uCamera;
/** How much of the cat sits, lies on its paws and lies on its belly. */
uniform vec3 uShares;
out vec3 vPosition;
out vec3 vNormal;
out vec2 vPlace;
out float vLight;
void main() {
  mat4 joints = skeleton();
  vec3 position = uShares.x * aPosition + uShares.y * aPawsPosition + uShares.z * aBellyPosition;
  vNormal = mat3(joints) * (uShares.x * aNormal + uShares.y * aPawsNormal + uShares.z * aBellyNormal);
  vPosition = (joints * vec4(position, 1.0)).xyz;
  vPlace = aCoat;
  vLight = dot(uShares, aLights);
  gl_Position = uCamera * vec4(vPosition, 1.0);
}`,fragment:`#version 300 es
precision highp float;
precision highp samplerCube;
precision highp sampler2D;
in vec3 vPosition;
in vec3 vNormal;
in vec2 vPlace;
in float vLight;
uniform vec3 uEye;
uniform sampler2D uCoat;
/** From closed (0) to wide open (1). */
uniform float uEyesOpen;
${Se}
${We}
${Oo}

/** The coat has this many parts in each direction. The eyes are in the last corner of it, two by two for each. */
const float CELLS = 16.0;
const vec2 EYES = vec2(12.0, 14.0);
const float EYE_SIZE = 1.875;
const vec2 EYELIDS = vec2(7.5, 8.5);

/**
 * Only an almond in the middle of the picture is the eye, the rest is fur. Its middle is this far outward and up, for both
 * eyes, and the outer corner is higher. The sizes are half its width, and its height above and below the middle, before all
 * of it gets bigger by the scale.
 */
const vec2 OPENING = vec2(-0.19, 0.11);
const float OPENING_SCALE = 1.25;
const float SLANT = 0.36;
const vec3 OPENING_SIZE = vec3(0.58, 0.38, 0.35);
const float RIM = 0.14;

/** An eye with its upper lid, which comes down to the lower edge of the eye. The fourth number is how wet it is. */
vec4 eyeColor(vec3 eye) {
  vec2 cell = vPlace * CELLS - EYES;
  float number = floor(cell.x / 2.0);
  vec2 at = (cell - vec2(number * 2.0 + 1.0, 1.0)) * 2.0 / EYE_SIZE;
  at = (vec2(number == 0.0 ? at.x : -at.x, -at.y) - OPENING) / OPENING_SCALE;
  float wide = at.x * cos(SLANT) + at.y * sin(SLANT);
  float high = at.y * cos(SLANT) - at.x * sin(SLANT);
  float roundness = 1.0 - wide * wide / (OPENING_SIZE.x * OPENING_SIZE.x);
  float past = high - mix(-OPENING_SIZE.z, OPENING_SIZE.y, uEyesOpen) * roundness;
  // The lid brings the dark rim along that the coat has above the open eye.
  float rim = RIM * (1.0 - smoothstep(0.8, 1.0, uEyesOpen));
  float inside = min(OPENING_SIZE.y * roundness + rim - high, high + OPENING_SIZE.z * roundness);
  vec3 lid = texture(uCoat, EYELIDS / CELLS).rgb;
  // Where the lid ends, there is a dark line.
  lid = mix(lid * 0.22, lid, smoothstep(0.04, 0.12, past));
  float isLid = smoothstep(-0.02, 0.02, past) * smoothstep(-0.02, 0.02, inside);
  return vec4(mix(eye, lid, isLid), (1.0 - isLid) * smoothstep(-0.02, 0.04, inside));
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 toEye = normalize(uEye - vPosition);
  float facing = clamp(dot(normal, toEye), 0.001, 1.0);
  vec3 coat = texture(uCoat, vPlace).rgb;
  vec2 cell = vPlace * CELLS;
  bool isEye = cell.x > EYES.x && cell.y > EYES.y;
  float wet = 0.0;
  if (isEye) {
    vec4 eye = eyeColor(coat);
    coat = eye.rgb;
    wet = eye.a;
  }
  vec3 light = airLight(vPosition, normal) * vLight;
  // Light catches in the tips of the hairs along the edges.
  float edge = 1.0 - facing;
  if (!isEye) light *= 1.0 + 0.7 * edge * edge * edge;
  vec3 result = coat * light;
  if (wet > 0.0) result += wet * roomSeen(vPosition, reflect(-toEye, normal), 0.1) * shine(vec3(0.04), 0.1, facing);
  color = finished(result, vPosition, uEye);
}`}),Qr={vertex:Xe,fragment:`#version 300 es
precision highp float;
precision highp samplerCube;
precision highp sampler2D;
in vec2 vPlace;
/** The side of the cube: its right, its up and its middle. */
uniform mat3 uSide;
uniform samplerCube uRoom;
uniform float uRoomSize;
uniform float uRough;
out vec4 color;
const int RAYS = 96;
const float PI = 3.14159265;
void main() {
  vec3 normal = normalize(uSide * vec3(vPlace * 2.0 - 1.0, 1.0));
  if (uRough == 0.0) {
    color = vec4(textureLod(uRoom, normal, 0.0).rgb, 1.0);
    return;
  }
  vec3 right = normalize(cross(abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), normal));
  vec3 up = cross(normal, right);
  float a = uRough * uRough;
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < RAYS; i++) {
    float share = (float(i) + 0.5) / float(RAYS);
    float turn = float(i) * 2.39996;
    float high = sqrt((1.0 - share) / (1.0 + (a * a - 1.0) * share));
    float wide = sqrt(1.0 - high * high);
    vec3 half_ = right * cos(turn) * wide + up * sin(turn) * wide + normal * high;
    vec3 way = 2.0 * high * half_ - normal;
    float weight = dot(normal, way);
    if (weight <= 0.0) continue;
    // Each ray stands for a part of the room, so it reads a smaller version of the picture.
    float slope = (a * a - 1.0) * high * high + 1.0;
    float density = a * a / (4.0 * PI * slope * slope);
    float part = 1.0 / (float(RAYS) * density);
    float pixel = 4.0 * PI / (6.0 * uRoomSize * uRoomSize);
    sum += weight * textureLod(uRoom, way, max(0.5 * log2(part / pixel) + 1.0, 0.0)).rgb;
    total += weight;
  }
  color = vec4(sum / total, 1.0);
}`},es={vertex:Xe,fragment:`#version 300 es
precision highp float;
in vec2 vPlace;
uniform sampler2D uPicture;
uniform vec2 uPixel;
out vec4 color;
vec3 glareAt(vec2 place) {
  vec4 seen = texture(uPicture, place);
  return pow(seen.rgb, vec3(2.2)) * (exp2(6.0 * seen.a) - 1.0);
}
void main() {
  color = vec4(0.25 * (glareAt(vPlace + uPixel * vec2(-1.0, -1.0)) + glareAt(vPlace + uPixel * vec2(1.0, -1.0))
    + glareAt(vPlace + uPixel * vec2(-1.0, 1.0)) + glareAt(vPlace + uPixel)), 1.0);
}`},ts={vertex:Xe,fragment:`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vPlace;
uniform sampler2D uPicture;
uniform vec2 uPixel;
uniform bool uUp;
uniform float uStrength;
out vec4 color;
vec3 at(float x, float y) {
  return texture(uPicture, vPlace + uPixel * vec2(x, y)).rgb;
}
void main() {
  vec3 sum = uUp
    ? (at(-1.0, 0.0) + at(1.0, 0.0) + at(0.0, 1.0) + at(0.0, -1.0)
      + 2.0 * (at(-0.5, 0.5) + at(0.5, 0.5) + at(0.5, -0.5) + at(-0.5, -0.5))) / 12.0
    : (4.0 * at(0.0, 0.0) + at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) / 8.0;
  color = vec4(sum * uStrength, 1.0);
}`},os={vertex:Xe,fragment:`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vPlace;
uniform sampler2D uPicture;
uniform sampler2D uGlow;
uniform float uStrength;
out vec4 color;
void main() {
  vec3 seen = pow(texture(uPicture, vPlace).rgb, vec3(2.2));
  vec3 glow = 1.0 - exp(-uStrength * texture(uGlow, vPlace).rgb);
  vec3 sum = pow(1.0 - (1.0 - seen) * (1.0 - glow), vec3(1.0 / 2.2));
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  color = vec4(sum + grain / 255.0, 1.0);
}`};function ke(e,o){const{camera:n,width:t,height:s}=o;e.use(),e.set("uCamera",O(n.projection,n.view)),e.set("uEye",n.eye),e.set("uScreen",[t,s]),e.set("uFocalLength",(n.projection[5]??1)/2);const[r,i]=[n.view[4]??0,n.view[5]??1],p=Math.hypot(r,i)||1;e.set("uUpright",[r/p,i/p]),e.set("uExposure",o.exposure),e.set("uKeepsBrightness",o.keepsBrightness??!1),e.set("uPlane",[o.floor??0,+(o.floor!==void 0)]),e.set("uHasPerson",o.soles!==void 0),o.soles&&e.set("uSoles",o.soles.flat())}function ns(e,o){const n=e.map(([t,s,r])=>[0,1,2,3].map(i=>(o[i]??0)*t+(o[i+4]??0)*s+(o[i+8]??0)*r+(o[i+12]??0)));return![0,1,2].some(t=>[-1,1].some(s=>n.every(r=>s*(r[t]??0)>(r[3]??0))))}function rt(e,{camera:o,width:n,height:t},s){const r=Gr(e,o);if(r)return[Math.max(0,Math.floor(r.left*n)-s),Math.max(0,Math.floor(r.bottom*t)-s),Math.min(n,Math.ceil(r.right*n)+s),Math.min(t,Math.ceil(r.top*t)+s)]}const rs=e=>e.reduce((o,n)=>o&&n?[Math.min(o[0],n[0]),Math.min(o[1],n[1]),Math.max(o[2],n[2]),Math.max(o[3],n[3])]:o??n,void 0);function to(e,o){const[n,t]=[Math.max(e[0],o[0]),Math.max(e[1],o[1])],[s,r]=[Math.min(e[2],o[2]),Math.min(e[3],o[3])];return n<s&&t<r?[n,t,s,r]:void 0}const pt=["#4D4537","#8C8068","#B5A88B","#D9CCB0","#F2EAD2"],ss=[{tone:1},{color:"#D9A58C",tone:.71},{color:"#4A3022",tone:.155},{color:"#DDD3BD",tone:.8875},{color:"#4C5D78",tone:.25}],Rt=e=>{const o=n=>{const t=Number.parseInt(e.slice(n,n+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[o(1),o(3),o(5)]},as=pt.map(Rt);function oo(e){const o=Math.min(1,Math.max(0,e))*(pt.length-1),n=Math.min(pt.length-2,Math.floor(o)),[t=[0,0,0],s=[0,0,0]]=as.slice(n,n+2);return t.map((r,i)=>r+((s[i]??0)-r)*(o-n))}function is({tones:e,dyes:o}){const n=new Uint8Array(4*e.length),t=r=>oo(r)[1],s=new Map;for(let r=0;r<e.length;r++){const i=(e[r]??0)/255,p=o[r]??0,v=256*p+(e[r]??0);let c=s.get(v);if(!c){const{color:a,tone:h}=ss[p]??{tone:1},d=a?Math.min(1,t(i)/t(h)):1;c=[...(a?Rt(a):oo(i)).map(Math.sqrt),d].map(m=>Math.round(255*m)),s.set(v,c)}n.set(c,4*r)}return n}const no=({joints:e,weights:o})=>[{location:2,size:4,data:Float32Array.from(e)},{location:3,size:4,data:o}],ro=[{length:.068,behind:.0335,width:.0105,tip:.0045,height:.004,color:"#101012"},{length:.095,behind:.0325,width:.0095,tip:.0025,height:.0065,color:"#101012"},{length:.098,behind:.028,width:.0016,tip:.0014,height:.009,color:"#8F8D8A"}],ge={radius:.0044,height:.011,color:"#C9A55A",corners:16};function cs(e){const o=[],n=[],t=[],s=[],r=[],i=(v,c,a,h)=>{const d=[...Rt(h).map(l=>Math.round(255*Math.sqrt(l))),255],m=([l,w],R,T)=>(o.push(R,w,l),n.push(...T.map(A=>Math.round(127*A)),0),t.push(a,0,0,0),s.push(...d),o.length/3-1),u=v.map(l=>m(l,c,[1,0,0]));for(let l=2;l<u.length;l++)r.push(u[0]??0,u[l-1]??0,u[l]??0);for(const[l,w]of v.entries()){const R=v[(l+1)%v.length]??w,T=Math.hypot(R[0]-w[0],R[1]-w[1]),A=[0,(R[0]-w[0])/T,(w[1]-R[1])/T],[M,F,y,L]=[m(w,c,A),m(w,c-.0015,A),m(R,c-.0015,A),m(R,c,A)];r.push(M,F,y,M,y,L)}};for(const[v,{length:c,behind:a,width:h,tip:d,height:m,color:u}]of ro.entries())i([[h/2,-a],[-h/2,-a],[-d/2,c],[d/2,c]],m,v,u);const p=Array.from({length:ge.corners},(v,c)=>{const a=2*Math.PI*c/ge.corners;return[-.0044*Math.cos(a),ge.radius*Math.sin(a)]});return i(p,ge.height,ro.length-1,ge.color),de(e,[{location:0,size:3,data:Float32Array.from(o)},{location:1,size:4,data:Int8Array.from(n)},{location:2,size:4,data:Float32Array.from(t)},{location:3,size:4,data:Uint8Array.from(t,(v,c)=>c%4===0?255:0)},{location:4,size:4,data:Uint8Array.from(s)}],Uint16Array.from(r))}function ls(e,{player:o,cat:n,coat:t},s){const r=o.parts.map(l=>de(e,[{location:0,size:3,data:l.positions},{location:1,size:4,data:l.normals},...no(l),{location:4,size:4,data:is(l)}],l.corners)),i=cs(e),[p,v,c]=ye.map(l=>n.parts.find(({name:w})=>w===l));if(!p||!v||!c)throw new Error("The cat's model lacks a position.");const a=Uint8Array.from({length:4*p.tones.length},(l,w)=>[p,v,c][w%4]?.tones[w>>2]??0),h=de(e,[{location:0,size:3,data:p.positions},{location:1,size:4,data:p.normals},...no(p),{location:4,size:3,data:v.positions},{location:5,size:4,data:v.normals},{location:6,size:3,data:c.positions},{location:7,size:4,data:c.normals},{location:8,size:4,data:a},{location:9,size:2,data:p.coat}],p.corners),d=Io(e,t,{isColor:!0,repeats:!0}),m={person:re(e,Jr(o.joints.length)),cat:re(e,qr(n.joints.length/n.parts.length))},u=(l,w,R,T)=>{e.enable(e.CULL_FACE),e.frontFace(w.isMirrored?e.CW:e.CCW),ke(l,w),s.use(l,T.room),l.set("uJoints",R.flat()),l.set("uAir",T.light.flat()),l.set("uAirHeights",[T.low,T.high])};return{drawPerson(l,w,R){u(m.person,l,w,R),m.person.set("uRough",.6);for(const T of r)T.draw();e.disable(e.CULL_FACE)},drawCat(l,{matrices:w,shares:R,eyesOpen:T},A){u(m.cat,l,w,A),m.cat.read("uCoat",d),m.cat.set("uShares",R),m.cat.set("uEyesOpen",T),h.draw(),e.disable(e.CULL_FACE)},drawHands(l,w,R){u(m.person,l,w,R),m.person.set("uRough",.4),i.draw(),e.disable(e.CULL_FACE)}}}const st=[{ahead:[1,0,0],up:[0,-1,0]},{ahead:[-1,0,0],up:[0,-1,0]},{ahead:[0,1,0],up:[0,0,1]},{ahead:[0,-1,0],up:[0,0,-1]},{ahead:[0,0,1],up:[0,-1,0]},{ahead:[0,0,-1],up:[0,-1,0]}],ie=256,at=128,Oe=6;function us(e,o,{internal:n}){const t=(u,l)=>{const w=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,w),e.texStorage2D(e.TEXTURE_CUBE_MAP,l,n,u,u),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),w},s=t(ie,Math.log2(ie)+1),r=o.map(()=>t(at,Oe)),i=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,ie,ie);const p=e.createFramebuffer(),v=re(e,Qr),c=Lo(e),a=Ao(Math.PI/2,1,.05,30),h=({middle:u,right:l,back:w},{ahead:R,up:T})=>{const A=([F,y,L])=>H(H(U(l,F),[0,y,0]),U(w,L)),M=He(A(ue(R,T)),A(T),A(U(R,-1)));return O(vt(M),Y(U(u,-1)))},d=(u,l,w,R,T)=>{e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,u,w),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,u===s?i:null),e.viewport(0,0,R,R),T()},m=(u,l,w,R)=>{for(const[T,A]of st.entries()){const M={eye:u.middle,view:h(u,A),projection:a};d(s,T,0,ie,()=>{e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),R({camera:M,width:ie,height:ie,exposure:1,light:w,keepsBrightness:!0})})}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,s),e.generateMipmap(e.TEXTURE_CUBE_MAP),e.disable(e.DEPTH_TEST),v.use(),v.read("uRoom",s),v.set("uRoomSize",ie);for(let T=0;T<Oe;T++){v.set("uRough",T/(Oe-1));for(const[A,{ahead:M,up:F}]of st.entries())v.set("uSide",[...ue(M,F),...F,...M]),d(l,A,T,at>>T,()=>c(v))}e.enable(e.DEPTH_TEST)};return{use(u,l){const w=o[l],R=r[l];if(!w||!R)return;const{right:T,back:A}=w;u.read("uRoom",R),u.set("uToRoom",[T[0],0,A[0],T[1],1,A[1],T[2],0,A[2]]),u.set("uRoomMiddle",w.middle),u.set("uRoomLow",w.low),u.set("uRoomHigh",w.high)},take(u,l){for(const w of r)for(let R=0;R<Oe;R++)for(const T of st.keys())d(w,T,R,at>>R,()=>e.clear(e.COLOR_BUFFER_BIT));for(let w=0;w<2;w++)for(const[R,T]of o.entries()){const A=r[R];A&&m(T,A,u,l)}e.bindFramebuffer(e.FRAMEBUFFER,null)}}}const Ue={danceFloor:0,lobby:1,stripItself:5},hs=.0012,fs=.25;function Do({danceFloor:e,lobby:o,stripColor:n,stripStep:t}){const s=p=>p?[1,1,1]:[0,0,0],r=U(be[n],Gn(t)),i=U(r,hs);return[s(e),s(o),[1,1,1],e?U(i,fs):i,i,U(r,1/Math.max(...be[n]))]}const so={from:12.6,to:13.8};function it({origin:e,right:o,back:n,step:t,count:s,layers:r},i,p){const v=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],c=[oe(v,o)/t[0],v[1]/t[1],oe(v,n)/t[2]].map((h,d)=>K(h,0,(s[d]??1)-1.001)),a=Array(12).fill(0);for(let h=0;h<8;h++){let d=1,m=0,u=1;for(const[l,w]of c.entries()){const R=h>>l&1,T=Math.floor(w);d*=R?w-T:1-w+T,m+=(T+R)*u,u*=s[l]??1}for(const[l,w]of r.entries()){const R=p[l]??[0,0,0];for(let T=0;T<12;T++)a[T]=(a[T]??0)+d*(R[T%3]??0)*(w[12*m+T]??0)}}return a}function Co([e,o],n,t){if(!e||!o)throw new Error("The light of a room is missing.");const s=fe(so.from,so.to,n[2]);if(s===0)return it(e,n,t);const r=it(o,n,t);return s===1?r:it(e,n,t).map((i,p)=>i+((r[p]??0)-i)*s)}const ms=([e=0,o=0,n=0])=>.2126*e+.7152*o+.0722*n;function ds({corner:e,right:o,up:n,bend:t},s){const r=t.length,i=t[0]?.length??0,p=t.flatMap((v,c)=>v.map((a,h)=>{const d=H(H(e,U(o,h/(i-1))),U(n,c/(r-1))),m=t.map(l=>l[h]??0),u=H(io(o,ao(v,h)*(i-1)),io(n,ao(m,c)*(r-1)));return{position:H(d,U(s,a)),normal:le(z(s,u))}}));return{columns:i,rows:r,points:p}}function ao(e,o){const n=Math.min(Math.max(o,1),e.length-2),[t=0,s=0,r=0]=e.slice(n-1);return(r-t)/2+(o-n)*(r-2*s+t)}function io(e,o){return U(e,o/(e[0]**2+e[1]**2+e[2]**2))}const ps=150,Es=.12,vs=.35,ws=.01;function Rs(e,{school:o,light:n,pictures:t},s){const r=new Map([...t].map(([f,_])=>[f,Io(e,_,{isColor:f!=="plaster-n",repeats:!f.startsWith("mural")})])),i=r.get("plaster-n")??null,p=eo(e,{internal:e.RGB9_E5,format:e.RGB,type:e.UNSIGNED_INT_5_9_9_9_REV},n.width,n.height,n.layers.map(({picture:f})=>f)),v=eo(e,{internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE},n.width>>1,n.height>>1,n.layers.map(({directions:f})=>f)),c=({surface:f})=>{const _=o.surfaces[f];if(!_)throw new Error("Something in the dance school has no surface.");return _},a=o.batches.filter(f=>c(f).kind!=="mirror").map(f=>({...f,surface:c(f),mesh:gs(e,f),corners:Ts(f)})),h=a.filter(({surface:f})=>f.kind==="plain"||f.kind==="lamp"),d=a.filter(({surface:f})=>f.kind==="floor"),m=a.filter(({surface:f})=>f.kind==="decal"),u=a.filter(({surface:f})=>f.kind==="glass"),l=ys(o.panes),w=l.map(f=>({...f,mesh:_s(e,f)})),R=o.surfaces.find(({kind:f})=>f==="mirror")?.color??[1,1,1],T=bs(e,o.strips),A={strips:o.strips.length,layers:n.layers.length},M={school:re(e,Vr(A)),floor:re(e,jr(A)),mirror:re(e,Kr),dots:re(e,Zr)},F={from:o.strips.flatMap(({from:f})=>f),step:o.strips.flatMap(({step:f})=>f),outward:o.strips.flatMap(({outward:f})=>f),count:o.strips.map(({count:f})=>f)},y=(f,_,b)=>{const S=r.get(_.picture);f.set("uColor",_.color),f.set("uHasPicture",S!==void 0),f.read("uPicture",S??i),f.set("uRough",_.rough),f.set("uClear",_.clear),f.set("uHaze",_.haze),f.set("uGrains",_.grains),f.set("uMetal",_.metal),f.set("uGlow",_.switched?_.glow*b:_.glow),f.set("uSeesLamps",_.seesLamps),f.set("uBump",_.bump),f.set("uRelief",_.relief),f.set("uReliefTile",_.reliefTile),f.set("uIsDecal",_.kind==="decal"),f.set("uHasPlanks",_.picture==="laminate"),f.set("uOpacity",_.kind==="glass"?vs:1)},L=(f,_,b)=>{const S=O(_.camera.projection,_.camera.view),E=b.filter(({corners:g})=>ns(g,S));if(E.length!==0){ke(f,_),f.read("uLightPicture",p),f.read("uLightDirections",v),f.read("uPlaster",i),f.set("uLight",_.light.slice(0,Ue.stripItself).flat()),f.set("uStripFrom",F.from),f.set("uStripStep",F.step),f.set("uStripOutward",F.outward),f.set("uStripCount",F.count);for(const{room:g,surface:P,mapped:I,min:C,size:D,pictureMin:B,pictureSize:$,mesh:q}of E)s.use(f,g),y(f,P,_.light[g===0?Ue.danceFloor:Ue.lobby]?.[1]??0),f.set("uMapped",I),f.set("uMin",C),f.set("uSize",D),f.set("uPictureArea",[...B,...$]),q.draw()}},x=(f,_,b)=>{const S=M.floor;S.use(),S.set("uHasReflection",b!==void 0),S.read("uReflection",b??i),L(S,f,_)};return{walls:l,floors:d.map(({room:f,min:[_,b,S],size:E})=>({room:f,height:b,corners:[[_,b,S],[_+E[0],b,S],[_+E[0],b,S+E[2]],[_,b,S+E[2]]]})),draw(f){const{floorReflection:_,wallReflection:b}=f,S=({min:E})=>_!==void 0&&Math.abs(E[1]-_.height)<ws;L(M.school,f,h),f.floor===void 0&&(x(f,d.filter(S),_?.texture),x(f,d.filter(E=>!S(E)))),ke(M.mirror,f),M.mirror.set("uTint",R);for(const[E,{mesh:g,plane:P}]of w.entries()){if(E===f.wall)continue;const I=b?.wall===E;s.use(M.mirror,E),M.mirror.set("uFlatAt",P.at),M.mirror.set("uFlatNormal",P.normal),M.mirror.set("uHasReflection",I),M.mirror.set("uReflectionView",I?b.view:1),M.mirror.read("uReflection",I?b.texture:i),g.draw()}if(e.enable(e.BLEND),e.depthMask(!1),e.blendFunc(e.ONE,e.ONE),f.floor===void 0){const E=f.light[Ue.stripItself]??[0,0,0],g=Math.max(...E);ke(M.dots,f),M.dots.set("uLight",E.map(P=>ps*J(P,g,Es))),T.draw()}e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(-2,-2),L(M.school,f,m),e.disable(e.POLYGON_OFFSET_FILL),L(M.school,f,u),e.depthMask(!0),e.disable(e.BLEND)}}}function gs(e,{vertexData:o,corners:n}){const t={data:o,stride:Ro};return de(e,[{...t,location:0,size:3,type:e.UNSIGNED_SHORT,offset:0},{...t,location:1,size:2,type:e.SHORT,offset:6},{...t,location:2,size:2,type:e.UNSIGNED_SHORT,offset:10},{...t,location:3,size:2,type:e.UNSIGNED_SHORT,offset:14}],n)}function Ts({min:e,size:o}){return Array.from({length:8},(n,t)=>H(e,[t&1?o[0]:0,t&2?o[1]:0,t&4?o[2]:0]))}function ys(e){const o=[];for(const n of e){const t=le(ue(n.right,n.up)),s=o.find(({plane:r})=>oe(r.normal,t)>.999&&Math.abs(oe(r.normal,n.corner)-oe(r.normal,r.at))<.05);s?s.panes.push(n):o.push({panes:[n],plane:{at:n.corner,normal:t}})}return o.map(({panes:n,plane:t})=>{const s=le(n[0]?.right??[1,0,0]),r=n.map(({corner:h})=>h).sort((h,d)=>oe(h,s)-oe(d,s))[0],i=n.map(({corner:h,right:d})=>H(h,d)).sort((h,d)=>oe(d,s)-oe(h,s))[0],p=n[0]?.up??[0,1,0],v=r&&i?[r,i,H(i,p),H(r,p)]:[],c=Math.max(...n.flatMap(({bend:h})=>h.flat())),a=H(t.at,U(t.normal,c));return{panes:n,plane:{at:a,normal:t.normal},corners:v}})}function _s(e,{panes:o,plane:n}){const t=o.map(c=>ds(c,n.normal));let s=0;const r=t.flatMap(({columns:c,rows:a,points:h})=>{const d=s;return s+=h.length,Array.from({length:(a-1)*(c-1)},(m,u)=>{const l=d+u+Math.floor(u/(c-1));return[0,1,c+1,0,c+1,c].map(w=>l+w)}).flat()}),i=t.flatMap(({points:c})=>c.flatMap(({position:a,normal:h})=>[...a,...h])),p=Float32Array.from(i),v=6*p.BYTES_PER_ELEMENT;return de(e,[{location:0,size:3,data:p,stride:v},{location:1,size:3,data:p,stride:v,offset:12}],Uint16Array.from(r))}function bs(e,o){const n=o.flatMap(({from:i,step:p,outward:v,count:c})=>Array.from({length:c},(a,h)=>[...H(i,U(p,h)),...v]).flat()),t=Float32Array.from(n),s=6*t.BYTES_PER_ELEMENT;return de(e,[{location:0,size:3,data:t,stride:s},{location:1,size:3,data:t,stride:s,offset:12}],void 0,t.length/6,e.POINTS)}const co=4,lo=.5,Ss=.05,De=1.1,Ps=6,As=.01;function xs(e,o){const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("This computer cannot draw in 3D: WebGL 2 is missing.");const t=n,s=Xr(t),r=us(t,o.school.rooms,s.bright),i=Rs(t,o,r),p=ls(t,o,r),v=Lo(t),c={glare:re(t,es),glow:re(t,ts),final:re(t,os)},a={mirror:Re(t,{...s.color,samples:co,depth:!0}),floor:Re(t,{...s.bright,depth:!0,mipmaps:!0}),mirrorInFloor:Re(t,{...s.bright,depth:!0}),picture:Re(t,{...s.color,samples:co,depth:!0}),glow:Array.from({length:Ps},()=>Re(t,s.bright))};t.enable(t.DEPTH_TEST),t.clearColor(0,0,0,0);let h="";const d=()=>t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),m=(y,{person:L,cat:x,clock:f})=>{i.draw(y),f&&p.drawHands(y,f.matrices,f.around),y.soles&&(L&&p.drawPerson(y,L.matrices,L.around),x&&p.drawCat(y,x,x.around))},u=([y,L,x,f],_)=>{t.enable(t.SCISSOR_TEST),t.scissor(y,L,x-y,f-L),d(),_(),t.disable(t.SCISSOR_TEST)},{doorway:l}=o.school,w=y=>y[2]<(l[0]?.[2]??0),R=(y,L)=>{const{eye:x}=y.camera;return i.walls.flatMap(({plane:_,corners:b},S)=>{if(oe(z(x,_.at),_.normal)<=0)return[];const E=rt(b,y,L),g=w(x)===w(_.at)?E:rt(l,y,L),P=E&&g&&to(E,g);return P?[{wall:S,plane:_,area:P,size:(P[2]-P[0])*(P[3]-P[1])}]:[]}).sort((_,b)=>b.size-_.size)[0]},T=(y,L)=>{const{width:x,height:f}=a.mirror,_=kr(y.camera,De),b={...L,camera:_,width:x,height:f},S=R(b,Math.ceil(Ss*f));if(!S)return;const{plane:E,area:g,wall:P}=S,I=y.person?.soles;return a.mirror.begin(),u(g,()=>m({...b,camera:nt(_,E),isMirrored:!0,wall:P,soles:I},y)),a.mirror.end(g),{wall:P,texture:a.mirror.texture,view:De}},A=(y,L)=>{const{width:x,height:f}=a.floor,{camera:_}=y,b=i.floors.filter(({room:I})=>I===0===w(_.eye)),S=b[0]?.height,E=rs(b.map(({corners:I})=>rt(I,{...L,width:x,height:f},0)));if(S===void 0||!E)return;const g={...L,camera:nt(_,{at:[0,S,0],normal:[0,1,0]}),width:x,height:f,isMirrored:!0,keepsBrightness:!0,floor:S},P=M(y,g,E);return a.floor.begin(),d(),u(E,()=>m({...g,wallReflection:P},y)),a.floor.end(),{height:S,texture:a.floor.texture}},M=(y,L,x)=>{const f=R(L,0),_=f&&to(f.area,x);if(!_)return;const{plane:b,wall:S}=f,{projection:E}=y.camera;return a.mirrorInFloor.begin(),u(_,()=>m({...L,camera:nt({...L.camera,projection:E},b),isMirrored:!1,wall:S},y)),a.mirrorInFloor.end(),{wall:S,texture:a.mirrorInFloor.texture,view:1}},F=()=>{t.disable(t.DEPTH_TEST);const[y,...L]=a.glow;if(!y)return;c.glare.use(),c.glare.read("uPicture",a.picture.texture),c.glare.set("uPixel",[1/a.picture.width,1/a.picture.height]),y.begin(),v(c.glare),c.glow.use(),c.glow.set("uStrength",1),c.glow.set("uUp",!1);let x=y;for(const f of L)c.glow.read("uPicture",x.texture),c.glow.set("uPixel",[1/x.width,1/x.height]),f.begin(),v(c.glow),x=f;c.glow.set("uUp",!0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(const f of a.glow.slice(0,-1).reverse())c.glow.read("uPicture",x.texture),c.glow.set("uPixel",[1/x.width,1/x.height]),f.begin(),v(c.glow),x=f;t.disable(t.BLEND)};return{resize(y,L){e.width!==y&&(e.width=y),e.height!==L&&(e.height=L),a.mirror.resize(Math.ceil(y*De),Math.ceil(L*De)),a.picture.resize(y,L);for(const x of[a.floor,a.mirrorInFloor])x.resize(Math.ceil(y*lo),Math.ceil(L*lo));for(const[x,f]of a.glow.entries()){const _=2**(x+1);f.resize(Math.max(1,Math.ceil(y/_)),Math.max(1,Math.ceil(L/_)))}},render(y){const{width:L,height:x}=a.picture,{camera:f,exposure:_,light:b}=y;b.join()!==h&&(h=b.join(),r.take(b,i.draw));const S={camera:f,width:L,height:x,exposure:_,light:b},E=T(y,S),g=A(y,S);a.picture.begin(),d(),m({...S,wallReflection:E,floorReflection:g},y),a.picture.end(),F(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,L,x),c.final.use(),c.final.read("uPicture",a.picture.texture),c.final.read("uGlow",a.glow[0]?.texture??null),c.final.set("uStrength",As),v(c.final),t.enable(t.DEPTH_TEST)},remove(){t.getExtension("WEBGL_lose_context")?.loseContext()}}}const ct=2*Math.PI;function Ms(e){const o=e.getSeconds(),n=e.getMinutes()+o/60;return[(e.getHours()%12+n/60)/12*ct,n/60*ct,o/60*ct]}const Ls=(e,o)=>Ms(e).map(n=>O(Y(o),k(-n))),Is=62*Math.PI/180,Fs=45*Math.PI/180,Ns=.05,Os=40,Us=.15,Ds=1.75,Cs=[13,17.5,Number.POSITIVE_INFINITY],uo={danceFloor:{exposure:.72,usual:.8,adapts:.35},lobby:{exposure:2.2,usual:.23,adapts:.25}},Te={below:.05,adapts:.7,darkest:2e-4},ho={from:12.5,to:14.6},Bs=e=>Cs.findIndex(o=>e<o);function fo(e,[o,n,t],s){const[r,i]=[n+Us,n+Ds],p=v=>Co(e,[o,v,t],s);return{room:Bs(t),low:r,high:i,light:[p(r),p((r+i)/2),p(i)]}}function Bo(e,o,n){const t=Do({...n,stripStep:me.usual}),s=Co(e,o,t),r=Math.max(Te.below,ms(s)),i=({exposure:a,usual:h,adapts:d})=>a*(h/r)**d,p=fe(ho.from,ho.to,o[2]),v=K(Math.max(...s.slice(0,3)),Te.darkest,Te.below);return(Te.below/v)**Te.adapts*i(uo.danceFloor)**(1-p)*i(uo.lobby)**p}function ks({school:e,light:{probes:o},player:{joints:n},cat:t},{player:s,view:r,aim:i,gait:p,cat:v,switches:c},{aspect:a,exposure:h,time:d}){const m=Ir(n,s,r,p),u=Math.max(Is,2*Math.atan(Math.tan(Fs/2)/a)),l=Ao(u,a,Ns,Os),w=i?zr(m.eye,i,l):Hr(m.eye,r.yaw,r.pitch,l),R=Do(c),T=fo(o,[s.x,s.height,s.z],R),[A,M,F]=e.clock,y=fo(o,[A+.1,M,F],R);return{camera:w,exposure:h??Bo(o,m.eye,c),light:R,person:{matrices:m.matrices,soles:m.soles,around:T},cat:{...lr(v,t.joints,m.head,r.pitch,p),shares:v.shares,around:T},clock:{matrices:Ls(d,e.clock),around:y}}}const Ce=56,mo=.15;function Hs(e,o,n,t){const s={forward:0,right:0};let r=s,i,p;const v=(a,h)=>{o.style.setProperty("--right",`${a*Ce}px`),o.style.setProperty("--down",`${h*Ce}px`)};e.addEventListener("pointerdown",({pointerType:a,pointerId:h,clientX:d,clientY:m})=>{if(a!=="touch")return;const{left:u,top:l,width:w}=e.getBoundingClientRect();if(d-u>w/2){p??={finger:h,x:d,y:m};return}i||(i={finger:h,x:d,y:m},o.style.left=`${d-u}px`,o.style.top=`${m-l}px`,o.dataset.held="true",v(0,0))},{signal:t}),e.addEventListener("pointermove",({pointerId:a,clientX:h,clientY:d})=>{if(a===p?.finger&&(n(h-p.x,d-p.y),p={...p,x:h,y:d}),a!==i?.finger)return;const[m,u]=[(h-i.x)/Ce,(d-i.y)/Ce],l=Math.hypot(m,u),w=1/Math.max(1,l);v(m*w,u*w);const R=K((l-mo)/(1-mo),0,1)/(l||1);r={forward:-u*R,right:m*R}},{signal:t});const c=({pointerId:a})=>{a===p?.finger&&(p=void 0),a===i?.finger&&(i=void 0,r=s,delete o.dataset.held)};return e.addEventListener("pointerup",c,{signal:t}),e.addEventListener("pointercancel",c,{signal:t}),()=>r}const zs=.05,Gs=2,Xs=37e5,po={darker:1.4,brighter:4},Eo=2.7,Ws=30,Ys=300,$s={Digit1:"danceFloor",Digit2:"lobby",KeyE:"stripColor",BracketLeft:"stripDarker",BracketRight:"stripBrighter",KeyC:"cat"},Vs=["stripDarker","stripBrighter"],js={x:2.7,z:8.9,yaw:-.5,pitch:-.03};async function Ks(e){try{await e.requestPointerLock()}catch{}}function Zs({school:e}){const{x:o,z:n,yaw:t,pitch:s}=js,r={x:o,z:n,height:vo(e.grounds,o,n),speedX:0,speedZ:0};return{player:r,view:{yaw:t,pitch:s},gait:Lr(r,t),cat:ar,switches:{danceFloor:!0,lobby:!0,stripColor:"violet",stripStep:me.usual}}}function Js(e,o,n,{isPaused:t,onMotion:s,onSwitches:r}){const i=xs(e,n),{school:p,light:v}=n,c=new AbortController,{signal:a}=c,h=new Set;let d=Zs(n),m={x:0,y:0};const u=Hs(e,o,(E,g)=>{m={x:m.x+Eo*E,y:m.y+Eo*g}},a),l=wo(),w=l?nn(e,s,a):()=>{};l&&rn(a);let R,T=Dr,A,M=performance.now(),F=0;const y=(E,g)=>Number(h.has(E))-Number(h.has(g)),L=E=>{if(t())return;if(E==="cat"){d={...d,cat:ir(d.cat)};return}const{danceFloor:g,lobby:P,stripColor:I,stripStep:C}=d.switches,D={danceFloor:{danceFloor:!g},lobby:{lobby:!P},stripColor:{stripColor:Hn(I)},stripDarker:{stripStep:Xt(C,-1)},stripBrighter:{stripStep:Xt(C,1)}},B={...d.switches,...D[E]};d={...d,switches:B},r(B)},x=E=>{const g=m.x*Ct,P=w();if(!P)return{view:an(d.view,g,-m.y*Ct)};const{angle:I}=screen.orientation,{aim:C,north:D}=R??{aim:P,north:d.view.yaw-Bt(kt(P,I)).yaw};R={aim:cn(C,P,ae(Ws,E)),north:D+g};const B=ln(kt(R.aim,I),R.north);return{view:Bt(B),aim:B}},f=E=>{const g=u(),P={forward:y("KeyW","KeyS")+g.forward,right:y("KeyD","KeyA")+g.right},{view:I,aim:C}=x(E),D=W(d.view.yaw,I.yaw),B=sn(d.player,P,I.yaw,p,E),$=Fr(d.gait,d.player,B,I,D,p,E),q=cr(d.cat,B,I,D,$.turning,E);d={...d,player:B,view:I,aim:C,gait:$,cat:q}},_=E=>{const g=E-M,P=Math.min(g/1e3,zs);if(M=E,l&&g<Ys){const{step:B}=T;T=Br(T,g),T.step!==B&&b()}t()||f(P),m={x:0,y:0};const I=ks(n,d,{aspect:e.width/e.height,exposure:A,time:new Date}),C=Bo(v.probes,I.camera.eye,d.switches),D=C>I.exposure?po.darker:po.brighter;A=I.exposure*(C/I.exposure)**ae(D,P),i.render(I),F=requestAnimationFrame(_)},b=()=>{const E=Math.min(window.devicePixelRatio,Gs),[g,P]=[e.clientWidth*E,e.clientHeight*E],I=Cr(T)*Math.min(1,Math.sqrt(Xs/Math.max(1,g*P)));i.resize(Math.max(1,Math.round(g*I)),Math.max(1,Math.round(P*I)))};b();const S=new ResizeObserver(b);return S.observe(e),e.addEventListener("click",({pointerType:E})=>{E!=="touch"&&Ks(e)},{signal:a}),document.addEventListener("mousemove",({movementX:E,movementY:g})=>{document.pointerLockElement===e&&(m={x:m.x+E,y:m.y+g})},{signal:a}),window.addEventListener("keydown",({code:E,repeat:g})=>{h.add(E);const P=$s[E];P&&(!g||Vs.includes(P))&&L(P)},{signal:a}),window.addEventListener("keyup",({code:E})=>h.delete(E),{signal:a}),window.addEventListener("blur",()=>h.clear(),{signal:a}),r(d.switches),F=requestAnimationFrame(_),{act:L,end(){c.abort(),S.disconnect(),cancelAnimationFrame(F),document.pointerLockElement===e&&document.exitPointerLock(),i.remove()}}}function Qs({paused:e,label:o,onMotion:n,onTouch:t}){const s=se.useRef(null),r=se.useRef(null),i=se.useRef(e);i.current=e;const p=se.useRef(n);p.current=n;const[v,c]=se.useState(!1),a=se.useRef(void 0),[h,d]=se.useState(),[m,u]=se.useState();if(m)throw m;return se.useEffect(()=>{const[l,w]=[s.current,r.current];if(!l||!w)return;const R=new AbortController;return kn(R.signal).then(T=>{if(R.signal.aborted)return;const A=Js(l,w,T,{isPaused:()=>i.current,onMotion:M=>p.current(M),onSwitches:d});R.signal.addEventListener("abort",A.end),a.current=A.act,c(!0)}).catch(T=>{R.signal.aborted||u(T)}),()=>R.abort()},[]),X.jsxs(X.Fragment,{children:[X.jsx("canvas",{ref:s,className:Yn,"data-ready":v,role:"img","aria-label":o,onTouchStart:v?t:void 0}),X.jsx("div",{ref:r,className:$n}),h&&wo()&&X.jsx(Wn,{switches:h,act:l=>a.current?.(l)})]})}export{Qs as World3D};
