import{s as re,d as N,c as $,W as Et,m as O,p as C,y as W,r as V,a as ct,b as X,e as H,f as U,g as B,h as G,i as he,j as K,t as Y,n as se,k as ce,l as Eo,o as Be,q as vt,u as Ko,v as ee,w as jo,x as Zo,z as Jo,A as qo,M as Dt,B as Qo,C as Ct,D as Bt,E as en,F as tn,G as ue,H as Pe}from"./index-CCKjzXSu.js";const on=""+new URL("beam-CFkNGjPI.webp",import.meta.url).href,nn=""+new URL("carpet-CQTTe45l.webp",import.meta.url).href,rn=""+new URL("ceiling-DcEmf_Yj.webp",import.meta.url).href,an=""+new URL("cement-BA5GEewX.webp",import.meta.url).href,sn=""+new URL("damask-Bdx_q8dp.webp",import.meta.url).href,cn=""+new URL("foil-cat-EaTT95zS.webp",import.meta.url).href,ln=""+new URL("grille-rKW6NFuz.webp",import.meta.url).href,un=""+new URL("laminate-OK_CAXGh.webp",import.meta.url).href,hn=""+new URL("marble-MggV_2CE.webp",import.meta.url).href,fn=""+new URL("mural-east-iQcc6y1f.webp",import.meta.url).href,mn=""+new URL("mural-north-BC8g2uRu.webp",import.meta.url).href,dn=""+new URL("plaster-n-CN3h3usz.webp",import.meta.url).href,pn=""+new URL("prints-BRFO3YMZ.webp",import.meta.url).href,En=""+new URL("screed-CPBdLPmp.webp",import.meta.url).href,vn=""+new URL("wood-D73cWapT.webp",import.meta.url).href,wn=""+new URL("cat-DTnAFX98.bin",import.meta.url).href,Rn=""+new URL("tabby-and-white-Dfs42KiZ.png",import.meta.url).href,Tn=""+new URL("light-Bg7rj6wt.bin",import.meta.url).href,gn=""+new URL("player-ClBThNlV.bin",import.meta.url).href,yn=""+new URL("school--fGFa-Hj.bin",import.meta.url).href,_n=4,Ht=.01;function kt(e){const o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),t=new Uint8Array(e,4+o);let a=0;const r=c=>{const i=new Int32Array(c);for(let h=0;h<24;h+=8)for(let p=0;p<c;p++)i[p]=(i[p]??0)|(t[a++]??0)<<h;return i},s=c=>{const i=r(c);let h=0;for(let p=0;p<c;p++){const d=i[p]??0;h+=d&1?-(d+1)/2:d/2,i[p]=h}return i},m=n.parts.map(({name:c,vertices:i,corners:h,min:p,step:d,skinned:l,textured:u})=>{const E=(S,w,T=(L,F)=>L)=>{const L=S.length/i;for(let F=0;F<w;F++){const D=s(i);for(let k=0;k<i;k++)S[k*L+F]=T(D[k]??0,F)}return S},R=E(new Float32Array(3*i),3,(S,w)=>((p[w]??0)+S*(d[w]??0))*Ht),y=E(new Int8Array(4*i),3),A=E(new Uint8Array(i),1),M=l?_n:0,I=E(new Uint8Array(M*i),M),_=E(new Uint8Array(M*i),M),x=E(new Uint8Array(l?i:0),l?1:0),P=E(new Uint16Array(u?2*i:0),u?2:0),f=r(h);let b=0;const g=Uint16Array.from(f,S=>S===0?b++:b-S);return{name:c,positions:R,normals:y,tones:A,joints:I,weights:_,dyes:x,coat:P,corners:g}}),v=n.joints.map(c=>({...c,at:c.at.map(i=>i*Ht)}));return{parts:m,joints:v}}const vo=18;function wo(e){const o=new DataView(e).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),body:4+o}}const Sn=65535;function bn(e){const{head:o,body:n}=wo(e);return{surfaces:o.surfaces,batches:o.batches.map(({vertices:t,at:a,indices:r,indicesAt:s,...m})=>({...m,vertexData:new Uint8Array(e,n+a,t*vo),corners:new(t>Sn?Uint32Array:Uint16Array)(e,n+s,r)})),solids:o.solids,grounds:o.grounds,rooms:o.rooms,doorway:o.doorway,panes:o.mirrors,strips:o.strips,clock:o.clock.center}}const Ae=4096,Pn=12;function An(e){const{head:o,body:n}=wo(e),{width:t,height:a}=o,r=new Uint8Array(e,n),s=l=>{const u=new Int16Array(t*a),E=l+t*a;for(let R=0;R<u.length;R++){const y=R%t>0?u[R-1]:u[R-t];u[R]=(y??0)+((r[l+R]??0)|(r[E+R]??0)<<8)}return u},m=(l,u)=>{const E=2*t*a,[R,y,A]=[s(l),s(l+E),s(l+2*E)],M=Float64Array.from({length:Ae},(P,f)=>u*(f/(Ae-1))**2),I=Uint8Array.from(M,P=>xn(P,0,0)>>>3*ie),_=Float64Array.from(I,P=>2**(P-lt-ie)),x=new Uint32Array(t*a);for(let P=0;P<x.length;P++){const f=R[P]??0,b=Math.min(Ae-1,Math.max(0,f+(y[P]??0))),g=Math.min(Ae-1,Math.max(0,f+(A[P]??0))),S=Math.max(b,f,g),w=_[S]??1,T=L=>(M[L]??0)/w+.5|0;x[P]=(I[S]??0)<<3*ie|T(g)<<2*ie|T(f)<<ie|T(b)}return x},v=new Uint8Array(4*256*256);for(let l=0;l<256*256;l++){const u=Mn((l&255)/255*2-1,(l>>8)/255*2-1);for(const[E,R]of u.entries())v[4*l+E]=Math.round((R+1)*127.5)}const c=new Uint32Array(v.buffer),i=l=>{const u=t>>1,E=a>>1,R=new Uint32Array(u*E);for(let y=0;y<E;y++){let A=0,M=0;for(let I=0;I<u;I++){const _=y*u+I;A=A+(r[l+_]??0)&255,M=M+(r[l+u*E+_]??0)&255,R[_]=c[A+256*M]??0}}return new Uint8Array(R.buffer)},h=new DataView(e,n),p=o.probes.map(({at:l,...u})=>{const[E,R,y]=u.count,A=E*R*y*Pn,M=o.layers.map((I,_)=>Float32Array.from({length:A},(x,P)=>Ln(h.getUint16(l+2*(_*A+P),!0))));return{...u,layers:M}}),d=o.layers.map(({range:l,at:u,directionsAt:E})=>({picture:m(u,l),directions:i(E)}));return{width:t,height:a,layers:d,probes:p}}function Mn(e,o){const n=1-Math.abs(e)-Math.abs(o),t=Math.max(-n,0),a=[e-(e>=0?t:-t),o-(o>=0?t:-t),n],r=Math.hypot(...a);return[a[0]/r,a[1]/r,a[2]/r]}const ie=9,lt=15;function xn(e,o,n){const t=Math.max(e,o,n);if(!(t>2**-24))return 0;let a=Math.max(-lt-1,Math.floor(Math.log2(t)))+1;Math.round(t/2**(a-ie))===2**ie&&a++;const r=2**(a-ie),[s,m,v]=[Math.round(e/r),Math.round(o/r),Math.round(n/r)];return(a+lt<<27|v<<18|m<<9|s)>>>0}function Ln(e){const o=e&32768?-1:1,n=e>>10&31,t=(e&1023)/1024;return o*(n===0?t*2**-14:(1+t)*2**(n-15))}const In=Object.assign({"../assets/pictures/beam.webp":on,"../assets/pictures/carpet.webp":nn,"../assets/pictures/ceiling.webp":rn,"../assets/pictures/cement.webp":an,"../assets/pictures/damask.webp":sn,"../assets/pictures/foil-cat.webp":cn,"../assets/pictures/grille.webp":ln,"../assets/pictures/laminate.webp":un,"../assets/pictures/marble.webp":hn,"../assets/pictures/mural-east.webp":fn,"../assets/pictures/mural-north.webp":mn,"../assets/pictures/plaster-n.webp":dn,"../assets/pictures/prints.webp":pn,"../assets/pictures/screed.webp":En,"../assets/pictures/wood.webp":vn});async function Ro(e,o){const n=await fetch(e,{signal:o});if(!n.ok||!n.body)throw new Error(`Could not load a file of the game: ${n.status}`);return n}async function Me(e,o,n){const{body:t}=await Ro(e,n);if(!t)throw new Error("A file of the game is empty.");return o(await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function zt(e,o){const n=await(await Ro(e,o)).blob();return createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function Fn(e){const[o,n,t,a,r,...s]=await Promise.all([Me(yn,bn,e),Me(Tn,An,e),Me(gn,kt,e),Me(wn,kt,e),zt(Rn,e),...Object.entries(In).map(async([m,v])=>[m.slice(m.lastIndexOf("/")+1,m.lastIndexOf(".")),await zt(v,e)])]);return{school:o,light:n,player:t,cat:a,coat:r,pictures:new Map(s)}}var Nn="_9awjkw0",On="_9awjkw1";const Te=["Sitting","OnPaws","OnBelly"],Un=.6,Dn=.06,Cn=70,Bn=7.5,Hn=.95,kn=1.5,zn=14,Gt=.3,Gn=11,Xt=.4,Xn=2.4,Wn=7,Yn=3.7,$n=.2,Wt=2.9,Vn=.32,xe=2*Math.PI,He=(e,o,n,t)=>e[0]*o+e[1]*n+e[2]*t,ke=e=>{const o=Math.sin(e*127.1+11.7)*43758.5453;return o-Math.floor(o)};function Qe(e,o,n,t){const a=Math.floor(e/o),r=a*o+ke(a+t)*(o-n);return Math.sin(Math.PI*$((e-r)/n,0,1))}const ut=e=>{const[o,n,t]=Te.map(a=>+(a===e));return[o??0,n??0,t??0]},Kn={position:"Sitting",shares:ut("Sitting"),change:{from:ut("Sitting"),done:1},time:0,pace:0,leaning:{angle:0,speed:0},tilting:{angle:0,speed:0},lag:0,look:{yaw:0,pitch:0}};function jn(e){const o=Te[(Te.indexOf(e.position)+1)%Te.length];return{...e,position:o??e.position,change:{from:e.shares,done:0}}}function Yt({angle:e,speed:o},n,t){const a=o+n,r=a-(Cn*e+Bn*a)*t;return{angle:$(e+r*t,-Gt,Gt),speed:r}}function Zn(e,o,n,t,a,r){if(r<=0)return e;const s=e.time+r,m=Math.hypot(o.speedX,o.speedZ),v=e.pace+(m-e.pace)*re(zn,r),c=(Math.sin(n.yaw)*o.speedX-Math.cos(n.yaw)*o.speedZ)/Math.max(m,.1),i=Math.min(1,e.change.done+r/Un),h=i*i*(3-2*i),[p,d,l]=ut(e.position),{from:u}=e.change,E=(I,_)=>_+(I-_)*h,R=Math.floor(s/Xn),y=(2*ke(R)-1)**3,A={yaw:$(N(He(e.shares,62,52,24))*y+.16*a,-1,1),pitch:N(He(e.shares,11,9,5))*(2*ke(R+.5)-1)},M=re(Wn,r);return{...e,shares:[E(p,u[0]),E(d,u[1]),E(l,u[2])],change:{from:u,done:i},time:s,pace:v,leaning:Yt(e.leaning,Hn*(v-e.pace)*c,r),tilting:Yt(e.tilting,kn*a*(v/Et)*r,r),lag:$((e.lag+t)*(1-re(Gn,r)),-Xt,Xt),look:{yaw:e.look.yaw+(A.yaw-e.look.yaw)*M,pitch:e.look.pitch+(A.pitch-e.look.pitch)*M}}}function Jn(e,o,n,t,a){const{shares:r,time:s,look:m}=e,v=o.findIndex(({name:g},S)=>S>0&&g===o[0]?.name),c=o.slice(0,v),i=g=>r.reduce((S,w,T)=>B(S,U(o[T*v+g]?.at??[0,0,0],w)),[0,0,0]),h=e.leaning.angle,p=e.tilting.angle,{done:d}=e.change,l=-.09*Math.sin(xe*d)*(d<1?1:0),u=Math.min(1,e.pace/Et),E=Math.sin(xe*a.phase),R=Math.sin(s*2.2),y=r[0]+r[2],A=Qe(s,4.3,.9,40),M=g=>N(3+2.6*g)*Math.sin(s*(1.5+.5*u)-.75*g)*y+N(1.5*g)*Math.sin(xe*a.phase-.6*g)*u*y-.35*(p+.5*e.lag)*y,I=g=>O(V(M(g)),C(-Math.abs(h)*.35*y+(g>2?N(16)*A*r[1]:0)+(g===4?N(9)*Math.sin(s*1.3)*r[1]:0))),_=(g,S)=>O(C((N(6)*Math.sin(xe*a.phase-S)*u-.9*h)*r[2]),V(g*(N(2.5)*(1+E*g)*u+Math.max(0,-g*p)*.6)*r[2])),x=(g,S)=>{const w=Qe(s,Wt,Vn,S)*(ke(Math.floor(s/Wt)+S)>.4?1:0);return O(W(-g*N(26)*w),V(-g*N(9*w+He(r,0,3,11))))},P=-.55*t*(1-.6*r[2]),f={body:O(X([0,Dn*Math.sin(Math.PI*d),0]),W(e.lag*(1-.7*r[2])),V(p),C(h+P),ct(1-l/2,1+l,1-l/2)),ribs:ct(1+.022*R,1+.012*R,1+.012*R),head:O(V(-.75*p-N(4)*Math.sin(s*.6)*r[2]),C(-.75*h),W(-m.yaw),C(m.pitch+N(.8)*R*r[2])),earL:x(-1,3),earR:x(1,8),tail1:I(1),tail2:I(2),tail3:I(3),tail4:I(4),frontL:_(-1,.5),frontR:_(1,.9),hindL:_(-1,1.4),hindR:_(1,1.8)},b=[];for(const[g,{name:S,parent:w}]of c.entries()){const T=f[S];if(!T)throw new Error(`The cat does not know what to do with its ${S}.`);const L=b[w],F=L?H(i(g),i(w)):i(g);b.push(O(L??n,X(F),T))}return{matrices:b.map((g,S)=>O(g,X(U(i(S),-1)))),eyesOpen:He(r,1,.93,.74)*(1-Qe(s,Yn,$n,20))}}const z=0,te=1,wt=e=>e===z?-1:1,J=.94,ge=1.5,q=.55,De=.34,To=.06,qn=.07,$t=-.15,Qn=.04,er=.1,tr=45,or=5,nr=.12,rr=1,ht=De/ge,ar=2.6,Vt=.2,ir=7,Kt=4,sr=.7,Le=N(62),et=9,cr=.45,lr=N(42),ur=.27,hr=.035,fr=[0,1.575,-.088],mr=.45,Ie=2*Math.PI,dr=[[0,16],[.045,0],[.28,0],[.42,-8],[.48,-22],[.585,-69],[.632,-78],[.736,-44],[.82,-6],[.96,22]],pr=[[0,0],[q,0],[.66,.06],[.77,.014],[.84,.012],[.915,.014]],Er=[[0,.051],[.15,.017],[.22,.011],[.345,.024]];function ft(e,o,n=1){const t=(o%n+n)%n,a=d=>{const[l,u]=e[(d+e.length)%e.length]??[0,0];return[l+n*Math.floor(d/e.length),u]},r=e.findIndex(([d])=>d>t),s=r===-1?e.length-1:r-1,m=d=>(a(d+1)[1]-a(d)[1])/(a(d+1)[0]-a(d)[0]),v=d=>{const[l,u]=[m(d-1),m(d)];return l*u>0?2*l*u/(l+u):0},[c,i]=a(s),[h,p]=a(s+1);return vr(i,p,v(s)*(h-c),v(s+1)*(h-c),(t-c)/(h-c))}function vr(e,o,n,t,a){const r=a*a,s=r*a;return(2*s-3*r+1)*e+(s-2*r+a)*n+(3*r-2*s)*o+(s-r)*t}function go(e){const o=N(ft(dr,e));if(e<q)return{ahead:De-ge*e,lift:0,tilt:o};const n=-ge*(1-q),t=De-ge*q,a=(e-q)/(1-q),r=De-t;return{ahead:t+n*a+(10*r-8*n)*a**3+(-15*r+11.5*n)*a**4+(6*r-4.5*n)*a**5,lift:ft(pr,e),tilt:o}}const jt={beside:.092,behind:.018};function mt(e,{x:o,z:n},t){const a=wt(e)*jt.beside*J,r=jt.behind*J;return{x:o+Math.cos(t)*a-Math.sin(t)*r,z:n+Math.sin(t)*a+Math.cos(t)*r,facing:t}}const yo=(e,o)=>[mt(z,e,o),mt(te,e,o)],wr=(e,o)=>({phase:ht,walking:0,time:0,turning:0,facing:o,course:0,isBackward:!1,feet:yo(e,o),ground:[e.height,e.height]});function Rr(e,o,n,t){const a=new Map(e.map(({name:w},T)=>[w,T])),r=w=>{const T=a.get(w);if(T===void 0)throw new Error(`The player's skeleton has no ${w}.`);return T},s=w=>e[r(w)]?.at??[0,0,0];let m=e.map(()=>[]);const v=w=>m[r(w)]??[],c=w=>{const T=e[e[r(w)]?.parent??-1];if(!T)throw new Error(`${w} hangs on nothing.`);return O(v(T.name),X(H(s(w),T.at)))},i=(w,...T)=>{m[r(w)]=O(c(w),...T)},{time:h,turning:p,facing:d}=t,l=he(0,1,t.walking),u=1-l,E=(w,T)=>.6*Math.sin(h*w+T)+.4*Math.sin(h*w*1.73+2*T),R=Math.sin(h*1.9),y=(w=0)=>Math.cos(t.phase*Ie-N(w))*l,A=-G(d,n.yaw),{pitch:M}=n,I=w=>{const T=We=>N(We)*w,L=Math.sin(h*.55)*u,[,F]=s("hips"),D=K(.0025-6e-4*R,ft(Er,t.phase,.5)+.003*E(1.1,3),l),k=.011*Math.cos(2*(t.phase*Ie-N(52)))*l,j=l*Math.cos(t.course)*(t.isBackward?-.6:1);m[r("hips")]=O(X([(-.02*y(100)+.007*L)*w,F-D*w,-k*w]),W(-T(7)*y()*Math.cos(t.course)),V(-T(3.4)*y(75)-T(.8)*L-T(.5)*p*l),C(-T(3)*j));const Z=Math.cos(2*(t.phase*Ie-N(28)))*l,ne=1+.15*E(.7,1);i("spine",W(.3*A+T(5)*y(8)*ne),V(T(2.6)*y(80)+T(.6)*L-T(.7)*p*l),C(.05*M-T(1.2)*j-T(.9)*Z)),i("chest",W(.34*A+T(8)*y(20)*ne),V(T(2)*y(95)+T(.5)*L-T(.7)*p*l),C(.07*M+T(.9)*R*K(1,.4,l)-T(1.2)*j-T(1.1)*Z));const le=O(W(A),C(M),V(T(.9)*E(.31,5)-T(.8)*y(110)));i("neck",W(.17*A-T(2)*y(18)),V(-T(.8)*y(95)),C(.34*M+T(.7)*Z));const[Q=0,me=0,de=0]=c("head").slice(12);return m[r("head")]=O(X([Q,me,de]),le),Y(v("head"),H(fr,s("head")))},_=I(0);m=e.map(()=>[]);const x=I(1);for(const w of[z,te]){const T=w===z?"L":"R",L=wt(w),F=(w===z?1.05:.9)+.14*E(.83,4*w),D=L*y(10)*F*(t.isBackward?.6:1),k=((1+L*Math.cos(t.phase*Ie-N(38)))/2)**1.6,j=.12*M;i(`upperArm${T}`,W(L*N(4)*D),C(N(20)*D-N(3)*l+N(.7)*R*u-.8*j),V(-L*N(18+.8*R))),i(`foreArm${T}`,W(L*N(7)*k*l),C(N(K(9,3+27*k*F,l))),V(-L*N(6))),i(`hand${T}`,C(N(7)*L*y(65)),V(-L*N(7)));const Z=(t.phase+(w===z?0:.5))%1,ne=go(Z),le=ne.tilt*l,Q=s(`foot${T}`),me=s(`toes${T}`),{foot:de,lift:We}=_o(t,w),[Tt,gt]=[(de.x-o.x)/J,(de.z-o.z)/J],[yt,_t]=[Math.cos(d),Math.sin(d)],St=-G(d,de.facing)*u,Co=[K(Tt*yt+gt*_t,L*To+ne.ahead*Math.sin(t.course),l),Q[1]+K(We,ne.lift,l)+(t.ground[w]-o.height)/J,K(gt*yt-Tt*_t,Q[2]-ne.ahead*Math.cos(t.course),l)],bt=W(St-L*er),Bo=O(bt,C(le)),Ho=he(q,q+.2,Z),Pt=N(tr),At=Pt*Math.tanh(Math.max(0,-le)/Pt)*(1-Ho),ko=[Q[0],0,Q[2]+Qn],Mt=[me[0],0,$t],zo=N(9)*Math.sin(Math.PI*$((Z-q)/(1-q),0,1))+1e-6,_e=(le-Math.hypot(le,zo))/2,Go=le-_e,Xo=H(B(Y(C(_e+Math.min(At,-_e)),H(me,Mt)),Y(C(_e),H(Q,me))),H(Q,Mt)),xt=H(Q,ko),Wo=H(Y(C(Go),xt),xt),Yo=B(Co,Y(bt,B(Xo,Wo))),Ye=`thigh${T}`,$e=`shin${T}`,pe=Y(v("hips"),H(s(Ye),s("hips"))),Lt=H(s($e),s(Ye)),It=H(Q,s($e)),Ee=Math.hypot(...Lt),Ve=Math.hypot(...It),Ft=H(Yo,pe),Ke=Ee+Ve,je=Ke*K(.001,.015,l),Nt=Math.hypot(...Ft),Ot=Math.max(0,Nt-Ke+je),Se=Ot>0?Ke-je*Math.exp(-Ot/je):Nt,be=se(Ft),Ut=B(pe,U(be,Se)),Ze=se(ce(be,Y(W(St/2),[L*.12,0,-1]))),$o=ce(Ze,be),Je=(Ee*Ee-Ve*Ve+Se*Se)/(2*Se),Vo=Math.sqrt(Math.max(0,Ee*Ee-Je*Je)),qe=B(pe,B(U(be,Je),U($o,Vo)));m[r(Ye)]=O(X(pe),Zt(Lt,H(qe,pe),Ze)),m[r($e)]=O(X(qe),Zt(It,H(Ut,qe),Ze)),m[r(`foot${T}`)]=O(X(Ut),Bo),i(`toes${T}`,C(At))}const P=O(X([o.x,o.height,o.z]),W(-d),ct(J,J,J)),f=e.map(({at:w},T)=>O(P,m[T]??[],X(U(w,-1)))),b=w=>f[r(w)]??[],g=["L","R"].flatMap(w=>{const[T]=s(`foot${w}`);return[Y(b(`foot${w}`),[T,0,qn]),Y(b(`toes${w}`),[T,0,$t])]}),S=B(_,U(H(x,_),mr));return{matrices:f,head:b("head"),soles:g,eye:Y(P,S)}}function _o({feet:e,step:o},n){if(o?.side!==n)return{foot:e[n],lift:0};const{from:t,to:a,done:r}=o,s=he(0,1,r);return{foot:{x:K(t.x,a.x,s),z:K(t.z,a.z,s),facing:t.facing+G(t.facing,a.facing)*s},lift:hr*Math.sin(Math.PI*r)}}function Zt(e,o,n){const t=se(e),a=se(H([1,0,0],U(t,t[0]))),r=Be(a,t,ce(a,t)),s=se(o),m=Be(n,s,ce(n,s));return O(m,vt(r))}function Tr(e,o,n,t,a,r,s){if(s<=0)return e;const[m,v]=[n.x-o.x,n.z-o.z],c=Math.hypot(m,v),i=c>nr*Et*s,h=$(a/s,-Kt,Kt),p=e.turning+(h-e.turning)*re(ir,s),d=$(e.walking+(i?or:-3.4)*s,0,1);let{phase:l,facing:u,course:E,isBackward:R,feet:y,step:A}=e;if(i){const _=Math.atan2(m,-v),x=Math.abs(G(t.yaw,_));(Math.abs(x-Math.PI/2)>.2||e.walking===0)&&(R=x>Math.PI/2+.05);const P=R?_+Math.PI:_,f=$(G(t.yaw,P)*sr,-Le,Le);u+=G(u,t.yaw+f)*re(et,s),E+=G(E,G(u,P))*re(2*et,s),e.walking===0&&(l=R?0:q),l+=(R?-1:1)*c/(J*ge)/Math.max(.4,he(0,1,d))}else if(e.walking>0){const _=((R?l-ht:ht-l)%.5+.5)%.5;l+=(R?-1:1)*Math.min(_,rr*s)}if(l=(l%1+1)%1,d>0)y=yo(n,u),A=void 0;else{({feet:y,step:A}=gr(e,n,t,s));const _=y[z].facing+G(y[z].facing,y[te].facing)/2,x=_+cr*G(_,t.yaw);u+=G(u,x)*re(et,s)}u=t.yaw-$(G(u,t.yaw),-1.2*Le,1.2*Le);const M={...e,phase:l,walking:d,turning:p,facing:u,course:E,isBackward:R,feet:y,step:A},I=[z,te].map(_=>{const x=(l+(_===z?0:.5))%1,{ahead:P,lift:f}=go(x),b=P*J,{foot:g}=_o(M,_),S=wt(_)*To*J,w=D=>{const k=u+E,j=n.x+Math.sin(k)*D+Math.cos(u)*S,Z=n.z-Math.cos(k)*D+Math.sin(u)*S;return Eo(r.grounds,K(g.x,j,d),K(g.z,Z,d))},T=b+(R?-Vt:Vt),L=f>0?Math.max(w(b),w(T)):w(b),F=ar*s;return e.ground[_]+$(L-e.ground[_],-F,F)});return{...M,time:e.time+s,ground:[I[z]??0,I[te]??0]}}function gr({feet:e,step:o},n,t,a){if(o){const h=o.done+a/ur;return h<1?{feet:e,step:{...o,done:h}}:{feet:o.side===z?[o.to,e[te]]:[e[z],o.to],step:void 0}}const r=[z,te].map(h=>G(e[h].facing,t.yaw)),[s=0,m=0]=r,v=Math.abs(G(e[z].facing,e[te].facing))>N(8);if(!v&&Math.abs(s)<lr)return{feet:e,step:o};const c=s+m>0,i=v?Math.abs(s)>Math.abs(m)?z:te:c?te:z;return{feet:e,step:{side:i,from:e[i],to:mt(i,n,t.yaw),done:0}}}const So=[1,.8,.65,.5],Jt=45,yr=21,_r=.15,Sr={step:0,frames:[],isSettled:!1},br=({step:e})=>So[e]??1;function Pr(e,o){const{step:n,isSettled:t}=e;if(t)return e;const a=[...e.frames,o];if(a.length<Jt)return{...e,frames:a};const r=a.sort((v,c)=>v-c)[Jt>>1]??0;if(r<=yr)return{...e,frames:[]};const s=e.before??r;return n<So.length-1?{step:n+1,frames:[],before:s,isSettled:t}:{step:r<s*(1-_r)?n:0,frames:[],before:s,isSettled:!0}}const dt={violet:[.9,.15,4.2],blue:[0,.4,5],cyan:[0,1.8,2.6],green:[0,2.2,.15],yellow:[2,1.3,0],orange:[3,.55,0],red:[3.6,0,0],pink:[2.8,.1,1.5],white:[1.5,1.45,1.4]},tt=Object.keys(dt),Ar=e=>tt[(tt.indexOf(e)+1)%tt.length]??e,ze={usual:5,most:10},qt=(e,o)=>$(e+o,0,ze.most),Mr=e=>(e/ze.usual)**2;function bo(e,o,n,t){const a=1/Math.tan(e/2);return[a/o,0,0,0,0,a,0,0,0,0,(t+n)/(n-t),-1,0,0,2*t*n/(n-t),0]}function xr(e,o){const n=e.projection.map((t,a)=>[0,5,8,9].includes(a)?t/o:t);return{...e,projection:n}}function Lr(e,o,n,t){return Po(e,O(W(-o),C(n)),t)}function Ir(e,{ahead:o,up:n},t){return Po(e,Be(ce(o,n),n,U(o,-1)),t)}const Po=(e,o,n)=>({eye:e,view:O(vt(o),X(U(e,-1))),projection:n});function ot({eye:e,view:o,projection:n},{at:t,normal:a}){const r=Ko(t,a),s=O(o,r),m=Y(O(s,X(t)),a).map((y,A)=>y-(Y(s,t)[A]??0)),[v,c,i]=m,h=Y(s,t),p=-(v*h[0]+c*h[1]+i*h[2]),d=(Math.sign(v)+(n[8]??0))/(n[0]??1),l=(Math.sign(c)+(n[9]??0))/(n[5]??1),u=(1+(n[10]??0))/(n[14]??1),E=2/(v*d+c*l-i+p*u),R=[...n];return R[2]=v*E,R[6]=c*E,R[10]=i*E+1,R[14]=p*E,{eye:Y(r,e),view:s,projection:R}}function Fr(e,{view:o,projection:n}){const t=O(n,o),a=([i,h,p])=>[0,1,2,3].map(d=>(t[d]??0)*i+(t[d+4]??0)*h+(t[d+8]??0)*p+(t[d+12]??0)),r=e.map(a),s=i=>(i[2]??0)+(i[3]??0),m=r.flatMap((i,h)=>{const p=r[(h+1)%r.length]??i,[d,l]=[s(i),s(p)],u=i.map((E,R)=>E+((p[R]??0)-E)*d/(d-l));return[...d>0?[i]:[],...d>0!=l>0?[u]:[]]});if(m.length===0)return;const v=i=>m.map(h=>(h[i]??0)/(h[3]??1)/2+.5),c={left:Math.max(0,Math.min(...v(0))),right:Math.min(1,Math.max(...v(0))),bottom:Math.max(0,Math.min(...v(1))),top:Math.min(1,Math.max(...v(1)))};return c.left<c.right&&c.bottom<c.top?c:void 0}function oe(e,{vertex:o,fragment:n}){const t=e.createProgram(),a=[o,n].map((c,i)=>{const h=e.createShader(i===0?e.VERTEX_SHADER:e.FRAGMENT_SHADER);if(!h)throw new Error("WebGL is gone.");return e.shaderSource(h,c),e.compileShader(h),e.attachShader(t,h),h});if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){const c=[...a.map(i=>e.getShaderInfoLog(i)),e.getProgramInfoLog(t)];throw new Error(`A shader does not work: ${c.filter(Boolean).join(`
`)}`)}for(const c of a)e.deleteShader(c);const r=c=>new Map([[e.SAMPLER_2D,e.TEXTURE_2D],[e.SAMPLER_2D_ARRAY,e.TEXTURE_2D_ARRAY],[e.SAMPLER_CUBE,e.TEXTURE_CUBE_MAP]]).get(c),s=new Map;let m=0;const v=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);e.useProgram(t);for(let c=0;c<v;c++){const i=e.getActiveUniform(t,c),h=i&&e.getUniformLocation(t,i.name);if(!h)continue;const p=r(i.type)!==void 0;p&&e.uniform1i(h,m),s.set(i.name.replace("[0]",""),{location:h,type:i.type,unit:p?m++:-1})}return{use:()=>e.useProgram(t),set(c,i){const h=s.get(c);if(!h)return;const{location:p,type:d}=h,l=typeof i=="object"?i:[Number(i)];d===e.FLOAT?e.uniform1fv(p,l):d===e.FLOAT_VEC2?e.uniform2fv(p,l):d===e.FLOAT_VEC3?e.uniform3fv(p,l):d===e.FLOAT_VEC4?e.uniform4fv(p,l):d===e.FLOAT_MAT3?e.uniformMatrix3fv(p,!1,l):d===e.FLOAT_MAT4?e.uniformMatrix4fv(p,!1,l):e.uniform1i(p,l[0]??0)},read(c,i){const h=s.get(c),p=h&&r(h.type);p&&(e.activeTexture(e.TEXTURE0+h.unit),e.bindTexture(p,i))}}}function fe(e,o,n,t=0,a=e.TRIANGLES){const r=c=>{if(c instanceof Float32Array)return e.FLOAT;if(c instanceof Uint8Array)return e.UNSIGNED_BYTE;if(c instanceof Int8Array)return e.BYTE;if(c instanceof Uint16Array)return e.UNSIGNED_SHORT;if(c instanceof Uint32Array)return e.UNSIGNED_INT;throw new Error("Vertices cannot have these numbers.")},s=e.createVertexArray();e.bindVertexArray(s);const m=new Map;for(const{location:c,size:i,data:h,stride:p=0,offset:d=0,type:l=r(h)}of o){let u=m.get(h);u||(u=e.createBuffer(),m.set(h,u),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,h,e.STATIC_DRAW)),e.bindBuffer(e.ARRAY_BUFFER,u),e.enableVertexAttribArray(c),e.vertexAttribPointer(c,i,l,l!==e.FLOAT,p,d)}n&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n,e.STATIC_DRAW)),e.bindVertexArray(null);const v=n instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT;return{draw(c=0,i=n?.length??t){e.bindVertexArray(s),n?e.drawElements(a,i,v,c*n.BYTES_PER_ELEMENT):e.drawArrays(a,c,i)}}}function Nr(e){const o={internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE},n={internal:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT},t=e.getExtension("EXT_color_buffer_float")!==null;return{color:o,bright:t?n:o}}function Ao(e){const o=e.getExtension("EXT_texture_filter_anisotropic");if(!o)return;const n=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT);e.texParameterf(e.TEXTURE_2D,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(16,n))}function ve(e,o){const{internal:n,format:t,type:a,depth:r=!1,mipmaps:s=!1}=o,m=Math.min(o.samples??0,e.getParameter(e.MAX_SAMPLES)),v=e.createTexture(),c=e.createFramebuffer(),i=m>0?e.createFramebuffer():null,h=m>0?e.createRenderbuffer():null,p=r?e.createRenderbuffer():null;e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,s?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),s&&Ao(e);const d={texture:v,width:0,height:0,begin(){e.bindFramebuffer(e.FRAMEBUFFER,i??c),e.viewport(0,0,d.width,d.height)},end(l=[0,0,d.width,d.height]){i&&(e.bindFramebuffer(e.READ_FRAMEBUFFER,i),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,c),e.blitFramebuffer(...l,...l,e.COLOR_BUFFER_BIT,e.NEAREST)),e.bindFramebuffer(e.FRAMEBUFFER,null),s&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v),e.generateMipmap(e.TEXTURE_2D))},resize(l,u){l===d.width&&u===d.height||(d.width=l,d.height=u,e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v),e.texImage2D(e.TEXTURE_2D,0,n,l,u,0,t,a,null),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v,0),i&&(e.bindFramebuffer(e.FRAMEBUFFER,i),e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorageMultisample(e.RENDERBUFFER,m,n,l,u),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,h)),p&&(e.bindRenderbuffer(e.RENDERBUFFER,p),e.renderbufferStorageMultisample(e.RENDERBUFFER,m,e.DEPTH_COMPONENT24,l,u),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,p)),e.bindFramebuffer(e.FRAMEBUFFER,null))}};return d}function Mo(e){const o=e.createVertexArray();return n=>{n.use(),e.bindVertexArray(o),e.drawArrays(e.TRIANGLES,0,3)}}const Ge=`#version 300 es
out vec2 vPlace;
void main() {
  vPlace = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  gl_Position = vec4(vPlace * 2.0 - 1.0, 0.0, 1.0);
}`;function xo(e,o,{isColor:n,repeats:t}){const a=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,n?e.SRGB8_ALPHA8:e.RGBA8,o.width,o.height,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),t||(e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),Ao(e),a}function Qt(e,{internal:o,format:n,type:t},a,r,s){const m=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D_ARRAY,m),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,o,a,r,s.length);for(const[v,c]of s.entries())e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,v,a,r,1,n,t,c);return e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),m}const ye=`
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
}`,Xe=`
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
}`,Or=`
vec3 unfold(vec2 folded) {
  vec3 direction = vec3(folded, 1.0 - abs(folded.x) - abs(folded.y));
  float back = max(-direction.z, 0.0);
  direction.xy += mix(vec2(back), vec2(-back), greaterThanEqual(direction.xy, vec2(0.0)));
  return normalize(direction);
}`,Lo=`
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
}`,Ur=`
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
${Or}
${Lo}
void main() {
  vPosition = uMin + aPlace * uSize;
  vNormal = unfold(aNormal);
  vPicture = uPictureArea.xy + aPicture * uPictureArea.zw;
  vLightPlace = aLight;
  vLight = vLightFrom = vec3(0.0);
  if (uMapped == 0) vLight = lightAt(aLight, vLightFrom);
  gl_Position = uCamera * vec4(vPosition, 1.0);
}`,Dr=`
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
${Lo}
${ye}
${Xe}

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
}`,Io=({strips:e,layers:o},n="")=>{const t=`#version 300 es
#define STRIPS ${e}
#define LAYERS ${o}${n}`;return{vertex:t+Ur,fragment:t+Dr}},Cr=e=>Io(e),Br=e=>Io(e,`
#define FLOOR`),Hr={vertex:`#version 300 es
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
${ye}
${Xe}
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
}`},kr={vertex:`#version 300 es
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
${ye}
const float HALO = 3.5;
void main() {
  float reach = length(gl_PointCoord * 2.0 - 1.0);
  float halo = 0.002 * pow(max(1.0 - reach, 0.0), 2.5);
  color = finished(vLight * (1.0 - smoothstep(0.55, 1.0, reach * HALO) + halo), vPosition, uEye);
  if (uKeepsBrightness) color.a = 0.0;
}`},Fo=`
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
}`,No=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aJoints;
layout(location = 3) in vec4 aWeights;
uniform mat4 uJoints[JOINT_COUNT];
mat4 skeleton() {
  return aWeights.x * uJoints[int(aJoints.x)] + aWeights.y * uJoints[int(aJoints.y)]
    + aWeights.z * uJoints[int(aJoints.z)] + aWeights.w * uJoints[int(aJoints.w)];
}`,zr=e=>({vertex:`#version 300 es
#define JOINT_COUNT ${e}
precision highp float;
${No}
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
${ye}
${Xe}
${Fo}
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
}`}),Gr=e=>({vertex:`#version 300 es
#define JOINT_COUNT ${e}
precision highp float;
${No}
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
${ye}
${Xe}
${Fo}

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
}`}),Xr={vertex:Ge,fragment:`#version 300 es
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
}`},Wr={vertex:Ge,fragment:`#version 300 es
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
}`},Yr={vertex:Ge,fragment:`#version 300 es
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
}`},$r={vertex:Ge,fragment:`#version 300 es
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
}`};function Ce(e,o){const{camera:n,width:t,height:a}=o;e.use(),e.set("uCamera",O(n.projection,n.view)),e.set("uEye",n.eye),e.set("uScreen",[t,a]),e.set("uFocalLength",(n.projection[5]??1)/2);const[r,s]=[n.view[4]??0,n.view[5]??1],m=Math.hypot(r,s)||1;e.set("uUpright",[r/m,s/m]),e.set("uExposure",o.exposure),e.set("uKeepsBrightness",o.keepsBrightness??!1),e.set("uPlane",[o.floor??0,+(o.floor!==void 0)]),e.set("uHasPerson",o.soles!==void 0),o.soles&&e.set("uSoles",o.soles.flat())}function Vr(e,o){const n=e.map(([t,a,r])=>[0,1,2,3].map(s=>(o[s]??0)*t+(o[s+4]??0)*a+(o[s+8]??0)*r+(o[s+12]??0)));return![0,1,2].some(t=>[-1,1].some(a=>n.every(r=>a*(r[t]??0)>(r[3]??0))))}function nt(e,{camera:o,width:n,height:t},a){const r=Fr(e,o);if(r)return[Math.max(0,Math.floor(r.left*n)-a),Math.max(0,Math.floor(r.bottom*t)-a),Math.min(n,Math.ceil(r.right*n)+a),Math.min(t,Math.ceil(r.top*t)+a)]}const Kr=e=>e.reduce((o,n)=>o&&n?[Math.min(o[0],n[0]),Math.min(o[1],n[1]),Math.max(o[2],n[2]),Math.max(o[3],n[3])]:o??n,void 0);function eo(e,o){const[n,t]=[Math.max(e[0],o[0]),Math.max(e[1],o[1])],[a,r]=[Math.min(e[2],o[2]),Math.min(e[3],o[3])];return n<a&&t<r?[n,t,a,r]:void 0}const pt=["#4D4537","#8C8068","#B5A88B","#D9CCB0","#F2EAD2"],jr=[{tone:1},{color:"#D9A58C",tone:.71},{color:"#4A3022",tone:.155},{color:"#DDD3BD",tone:.8875},{color:"#4C5D78",tone:.25}],Rt=e=>{const o=n=>{const t=Number.parseInt(e.slice(n,n+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[o(1),o(3),o(5)]},Zr=pt.map(Rt);function to(e){const o=Math.min(1,Math.max(0,e))*(pt.length-1),n=Math.min(pt.length-2,Math.floor(o)),[t=[0,0,0],a=[0,0,0]]=Zr.slice(n,n+2);return t.map((r,s)=>r+((a[s]??0)-r)*(o-n))}function Jr({tones:e,dyes:o}){const n=new Uint8Array(4*e.length),t=r=>to(r)[1],a=new Map;for(let r=0;r<e.length;r++){const s=(e[r]??0)/255,m=o[r]??0,v=256*m+(e[r]??0);let c=a.get(v);if(!c){const{color:i,tone:h}=jr[m]??{tone:1},p=i?Math.min(1,t(s)/t(h)):1;c=[...(i?Rt(i):to(s)).map(Math.sqrt),p].map(d=>Math.round(255*d)),a.set(v,c)}n.set(c,4*r)}return n}const oo=({joints:e,weights:o})=>[{location:2,size:4,data:Float32Array.from(e)},{location:3,size:4,data:o}],no=[{length:.068,behind:.0335,width:.0105,tip:.0045,height:.004,color:"#101012"},{length:.095,behind:.0325,width:.0095,tip:.0025,height:.0065,color:"#101012"},{length:.098,behind:.028,width:.0016,tip:.0014,height:.009,color:"#8F8D8A"}],we={radius:.0044,height:.011,color:"#C9A55A",corners:16};function qr(e){const o=[],n=[],t=[],a=[],r=[],s=(v,c,i,h)=>{const p=[...Rt(h).map(u=>Math.round(255*Math.sqrt(u))),255],d=([u,E],R,y)=>(o.push(R,E,u),n.push(...y.map(A=>Math.round(127*A)),0),t.push(i,0,0,0),a.push(...p),o.length/3-1),l=v.map(u=>d(u,c,[1,0,0]));for(let u=2;u<l.length;u++)r.push(l[0]??0,l[u-1]??0,l[u]??0);for(const[u,E]of v.entries()){const R=v[(u+1)%v.length]??E,y=Math.hypot(R[0]-E[0],R[1]-E[1]),A=[0,(R[0]-E[0])/y,(E[1]-R[1])/y],[M,I,_,x]=[d(E,c,A),d(E,c-.0015,A),d(R,c-.0015,A),d(R,c,A)];r.push(M,I,_,M,_,x)}};for(const[v,{length:c,behind:i,width:h,tip:p,height:d,color:l}]of no.entries())s([[h/2,-i],[-h/2,-i],[-p/2,c],[p/2,c]],d,v,l);const m=Array.from({length:we.corners},(v,c)=>{const i=2*Math.PI*c/we.corners;return[-.0044*Math.cos(i),we.radius*Math.sin(i)]});return s(m,we.height,no.length-1,we.color),fe(e,[{location:0,size:3,data:Float32Array.from(o)},{location:1,size:4,data:Int8Array.from(n)},{location:2,size:4,data:Float32Array.from(t)},{location:3,size:4,data:Uint8Array.from(t,(v,c)=>c%4===0?255:0)},{location:4,size:4,data:Uint8Array.from(a)}],Uint16Array.from(r))}function Qr(e,{player:o,cat:n,coat:t},a){const r=o.parts.map(u=>fe(e,[{location:0,size:3,data:u.positions},{location:1,size:4,data:u.normals},...oo(u),{location:4,size:4,data:Jr(u)}],u.corners)),s=qr(e),[m,v,c]=Te.map(u=>n.parts.find(({name:E})=>E===u));if(!m||!v||!c)throw new Error("The cat's model lacks a position.");const i=Uint8Array.from({length:4*m.tones.length},(u,E)=>[m,v,c][E%4]?.tones[E>>2]??0),h=fe(e,[{location:0,size:3,data:m.positions},{location:1,size:4,data:m.normals},...oo(m),{location:4,size:3,data:v.positions},{location:5,size:4,data:v.normals},{location:6,size:3,data:c.positions},{location:7,size:4,data:c.normals},{location:8,size:4,data:i},{location:9,size:2,data:m.coat}],m.corners),p=xo(e,t,{isColor:!0,repeats:!0}),d={person:oe(e,zr(o.joints.length)),cat:oe(e,Gr(n.joints.length/n.parts.length))},l=(u,E,R,y)=>{e.enable(e.CULL_FACE),e.frontFace(E.isMirrored?e.CW:e.CCW),Ce(u,E),a.use(u,y.room),u.set("uJoints",R.flat()),u.set("uAir",y.light.flat()),u.set("uAirHeights",[y.low,y.high])};return{drawPerson(u,E,R){l(d.person,u,E,R),d.person.set("uRough",.6);for(const y of r)y.draw();e.disable(e.CULL_FACE)},drawCat(u,{matrices:E,shares:R,eyesOpen:y},A){l(d.cat,u,E,A),d.cat.read("uCoat",p),d.cat.set("uShares",R),d.cat.set("uEyesOpen",y),h.draw(),e.disable(e.CULL_FACE)},drawHands(u,E,R){l(d.person,u,E,R),d.person.set("uRough",.4),s.draw(),e.disable(e.CULL_FACE)}}}const rt=[{ahead:[1,0,0],up:[0,-1,0]},{ahead:[-1,0,0],up:[0,-1,0]},{ahead:[0,1,0],up:[0,0,1]},{ahead:[0,-1,0],up:[0,0,-1]},{ahead:[0,0,1],up:[0,-1,0]},{ahead:[0,0,-1],up:[0,-1,0]}],ae=256,at=128,Fe=6;function ea(e,o,{internal:n}){const t=(l,u)=>{const E=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,E),e.texStorage2D(e.TEXTURE_CUBE_MAP,u,n,l,l),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),E},a=t(ae,Math.log2(ae)+1),r=o.map(()=>t(at,Fe)),s=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,ae,ae);const m=e.createFramebuffer(),v=oe(e,Xr),c=Mo(e),i=bo(Math.PI/2,1,.05,30),h=({middle:l,right:u,back:E},{ahead:R,up:y})=>{const A=([I,_,x])=>B(B(U(u,I),[0,_,0]),U(E,x)),M=Be(A(ce(R,y)),A(y),A(U(R,-1)));return O(vt(M),X(U(l,-1)))},p=(l,u,E,R,y)=>{e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+u,l,E),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,l===a?s:null),e.viewport(0,0,R,R),y()},d=(l,u,E,R)=>{for(const[y,A]of rt.entries()){const M={eye:l.middle,view:h(l,A),projection:i};p(a,y,0,ae,()=>{e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),R({camera:M,width:ae,height:ae,exposure:1,light:E,keepsBrightness:!0})})}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_CUBE_MAP,a),e.generateMipmap(e.TEXTURE_CUBE_MAP),e.disable(e.DEPTH_TEST),v.use(),v.read("uRoom",a),v.set("uRoomSize",ae);for(let y=0;y<Fe;y++){v.set("uRough",y/(Fe-1));for(const[A,{ahead:M,up:I}]of rt.entries())v.set("uSide",[...ce(M,I),...I,...M]),p(u,A,y,at>>y,()=>c(v))}e.enable(e.DEPTH_TEST)};return{use(l,u){const E=o[u],R=r[u];if(!E||!R)return;const{right:y,back:A}=E;l.read("uRoom",R),l.set("uToRoom",[y[0],0,A[0],y[1],1,A[1],y[2],0,A[2]]),l.set("uRoomMiddle",E.middle),l.set("uRoomLow",E.low),l.set("uRoomHigh",E.high)},take(l,u){for(const E of r)for(let R=0;R<Fe;R++)for(const y of rt.keys())p(E,y,R,at>>R,()=>e.clear(e.COLOR_BUFFER_BIT));for(let E=0;E<2;E++)for(const[R,y]of o.entries()){const A=r[R];A&&d(y,A,l,u)}e.bindFramebuffer(e.FRAMEBUFFER,null)}}}const Ne={danceFloor:0,lobby:1,stripItself:5},ta=.0012,oa=.25;function Oo({danceFloor:e,lobby:o,stripColor:n,stripStep:t}){const a=m=>m?[1,1,1]:[0,0,0],r=U(dt[n],Mr(t)),s=U(r,ta);return[a(e),a(o),[1,1,1],e?U(s,oa):s,s,U(r,1/Math.max(...dt[n]))]}const ro={from:12.6,to:13.8};function it({origin:e,right:o,back:n,step:t,count:a,layers:r},s,m){const v=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],c=[ee(v,o)/t[0],v[1]/t[1],ee(v,n)/t[2]].map((h,p)=>$(h,0,(a[p]??1)-1.001)),i=Array(12).fill(0);for(let h=0;h<8;h++){let p=1,d=0,l=1;for(const[u,E]of c.entries()){const R=h>>u&1,y=Math.floor(E);p*=R?E-y:1-E+y,d+=(y+R)*l,l*=a[u]??1}for(const[u,E]of r.entries()){const R=m[u]??[0,0,0];for(let y=0;y<12;y++)i[y]=(i[y]??0)+p*(R[y%3]??0)*(E[12*d+y]??0)}}return i}function Uo([e,o],n,t){if(!e||!o)throw new Error("The light of a room is missing.");const a=he(ro.from,ro.to,n[2]);if(a===0)return it(e,n,t);const r=it(o,n,t);return a===1?r:it(e,n,t).map((s,m)=>s+((r[m]??0)-s)*a)}const na=([e=0,o=0,n=0])=>.2126*e+.7152*o+.0722*n;function ra({corner:e,right:o,up:n,bend:t},a){const r=t.length,s=t[0]?.length??0,m=t.flatMap((v,c)=>v.map((i,h)=>{const p=B(B(e,U(o,h/(s-1))),U(n,c/(r-1))),d=t.map(u=>u[h]??0),l=B(io(o,ao(v,h)*(s-1)),io(n,ao(d,c)*(r-1)));return{position:B(p,U(a,i)),normal:se(H(a,l))}}));return{columns:s,rows:r,points:m}}function ao(e,o){const n=Math.min(Math.max(o,1),e.length-2),[t=0,a=0,r=0]=e.slice(n-1);return(r-t)/2+(o-n)*(r-2*a+t)}function io(e,o){return U(e,o/(e[0]**2+e[1]**2+e[2]**2))}const aa=150,ia=.12,sa=.35,ca=.01;function la(e,{school:o,light:n,pictures:t},a){const r=new Map([...t].map(([f,b])=>[f,xo(e,b,{isColor:f!=="plaster-n",repeats:!f.startsWith("mural")})])),s=r.get("plaster-n")??null,m=Qt(e,{internal:e.RGB9_E5,format:e.RGB,type:e.UNSIGNED_INT_5_9_9_9_REV},n.width,n.height,n.layers.map(({picture:f})=>f)),v=Qt(e,{internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE},n.width>>1,n.height>>1,n.layers.map(({directions:f})=>f)),c=({surface:f})=>{const b=o.surfaces[f];if(!b)throw new Error("Something in the dance school has no surface.");return b},i=o.batches.filter(f=>c(f).kind!=="mirror").map(f=>({...f,surface:c(f),mesh:ua(e,f),corners:ha(f)})),h=i.filter(({surface:f})=>f.kind==="plain"||f.kind==="lamp"),p=i.filter(({surface:f})=>f.kind==="floor"),d=i.filter(({surface:f})=>f.kind==="decal"),l=i.filter(({surface:f})=>f.kind==="glass"),u=fa(o.panes),E=u.map(f=>({...f,mesh:ma(e,f)})),R=o.surfaces.find(({kind:f})=>f==="mirror")?.color??[1,1,1],y=da(e,o.strips),A={strips:o.strips.length,layers:n.layers.length},M={school:oe(e,Cr(A)),floor:oe(e,Br(A)),mirror:oe(e,Hr),dots:oe(e,kr)},I={from:o.strips.flatMap(({from:f})=>f),step:o.strips.flatMap(({step:f})=>f),outward:o.strips.flatMap(({outward:f})=>f),count:o.strips.map(({count:f})=>f)},_=(f,b,g)=>{const S=r.get(b.picture);f.set("uColor",b.color),f.set("uHasPicture",S!==void 0),f.read("uPicture",S??s),f.set("uRough",b.rough),f.set("uClear",b.clear),f.set("uHaze",b.haze),f.set("uGrains",b.grains),f.set("uMetal",b.metal),f.set("uGlow",b.switched?b.glow*g:b.glow),f.set("uSeesLamps",b.seesLamps),f.set("uBump",b.bump),f.set("uRelief",b.relief),f.set("uReliefTile",b.reliefTile),f.set("uIsDecal",b.kind==="decal"),f.set("uHasPlanks",b.picture==="laminate"),f.set("uOpacity",b.kind==="glass"?sa:1)},x=(f,b,g)=>{const S=O(b.camera.projection,b.camera.view),w=g.filter(({corners:T})=>Vr(T,S));if(w.length!==0){Ce(f,b),f.read("uLightPicture",m),f.read("uLightDirections",v),f.read("uPlaster",s),f.set("uLight",b.light.slice(0,Ne.stripItself).flat()),f.set("uStripFrom",I.from),f.set("uStripStep",I.step),f.set("uStripOutward",I.outward),f.set("uStripCount",I.count);for(const{room:T,surface:L,mapped:F,min:D,size:k,pictureMin:j,pictureSize:Z,mesh:ne}of w)a.use(f,T),_(f,L,b.light[T===0?Ne.danceFloor:Ne.lobby]?.[1]??0),f.set("uMapped",F),f.set("uMin",D),f.set("uSize",k),f.set("uPictureArea",[...j,...Z]),ne.draw()}},P=(f,b,g)=>{const S=M.floor;S.use(),S.set("uHasReflection",g!==void 0),S.read("uReflection",g??s),x(S,f,b)};return{walls:u,floors:p.map(({room:f,min:[b,g,S],size:w})=>({room:f,height:g,corners:[[b,g,S],[b+w[0],g,S],[b+w[0],g,S+w[2]],[b,g,S+w[2]]]})),draw(f){const{floorReflection:b,wallReflection:g}=f,S=({min:w})=>b!==void 0&&Math.abs(w[1]-b.height)<ca;x(M.school,f,h),f.floor===void 0&&(P(f,p.filter(S),b?.texture),P(f,p.filter(w=>!S(w)))),Ce(M.mirror,f),M.mirror.set("uTint",R);for(const[w,{mesh:T,plane:L}]of E.entries()){if(w===f.wall)continue;const F=g?.wall===w;a.use(M.mirror,w),M.mirror.set("uFlatAt",L.at),M.mirror.set("uFlatNormal",L.normal),M.mirror.set("uHasReflection",F),M.mirror.set("uReflectionView",F?g.view:1),M.mirror.read("uReflection",F?g.texture:s),T.draw()}if(e.enable(e.BLEND),e.depthMask(!1),e.blendFunc(e.ONE,e.ONE),f.floor===void 0){const w=f.light[Ne.stripItself]??[0,0,0],T=Math.max(...w);Ce(M.dots,f),M.dots.set("uLight",w.map(L=>aa*K(L,T,ia))),y.draw()}e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(-2,-2),x(M.school,f,d),e.disable(e.POLYGON_OFFSET_FILL),x(M.school,f,l),e.depthMask(!0),e.disable(e.BLEND)}}}function ua(e,{vertexData:o,corners:n}){const t={data:o,stride:vo};return fe(e,[{...t,location:0,size:3,type:e.UNSIGNED_SHORT,offset:0},{...t,location:1,size:2,type:e.SHORT,offset:6},{...t,location:2,size:2,type:e.UNSIGNED_SHORT,offset:10},{...t,location:3,size:2,type:e.UNSIGNED_SHORT,offset:14}],n)}function ha({min:e,size:o}){return Array.from({length:8},(n,t)=>B(e,[t&1?o[0]:0,t&2?o[1]:0,t&4?o[2]:0]))}function fa(e){const o=[];for(const n of e){const t=se(ce(n.right,n.up)),a=o.find(({plane:r})=>ee(r.normal,t)>.999&&Math.abs(ee(r.normal,n.corner)-ee(r.normal,r.at))<.05);a?a.panes.push(n):o.push({panes:[n],plane:{at:n.corner,normal:t}})}return o.map(({panes:n,plane:t})=>{const a=se(n[0]?.right??[1,0,0]),r=n.map(({corner:h})=>h).sort((h,p)=>ee(h,a)-ee(p,a))[0],s=n.map(({corner:h,right:p})=>B(h,p)).sort((h,p)=>ee(p,a)-ee(h,a))[0],m=n[0]?.up??[0,1,0],v=r&&s?[r,s,B(s,m),B(r,m)]:[],c=Math.max(...n.flatMap(({bend:h})=>h.flat())),i=B(t.at,U(t.normal,c));return{panes:n,plane:{at:i,normal:t.normal},corners:v}})}function ma(e,{panes:o,plane:n}){const t=o.map(c=>ra(c,n.normal));let a=0;const r=t.flatMap(({columns:c,rows:i,points:h})=>{const p=a;return a+=h.length,Array.from({length:(i-1)*(c-1)},(d,l)=>{const u=p+l+Math.floor(l/(c-1));return[0,1,c+1,0,c+1,c].map(E=>u+E)}).flat()}),s=t.flatMap(({points:c})=>c.flatMap(({position:i,normal:h})=>[...i,...h])),m=Float32Array.from(s),v=6*m.BYTES_PER_ELEMENT;return fe(e,[{location:0,size:3,data:m,stride:v},{location:1,size:3,data:m,stride:v,offset:12}],Uint16Array.from(r))}function da(e,o){const n=o.flatMap(({from:s,step:m,outward:v,count:c})=>Array.from({length:c},(i,h)=>[...B(s,U(m,h)),...v]).flat()),t=Float32Array.from(n),a=6*t.BYTES_PER_ELEMENT;return fe(e,[{location:0,size:3,data:t,stride:a},{location:1,size:3,data:t,stride:a,offset:12}],void 0,t.length/6,e.POINTS)}const so=4,co=.5,pa=.05,Oe=1.1,Ea=6,va=.01;function wa(e,o){const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("This computer cannot draw in 3D: WebGL 2 is missing.");const t=n,a=Nr(t),r=ea(t,o.school.rooms,a.bright),s=la(t,o,r),m=Qr(t,o,r),v=Mo(t),c={glare:oe(t,Wr),glow:oe(t,Yr),final:oe(t,$r)},i={mirror:ve(t,{...a.color,samples:so,depth:!0}),floor:ve(t,{...a.bright,depth:!0,mipmaps:!0}),mirrorInFloor:ve(t,{...a.bright,depth:!0}),picture:ve(t,{...a.color,samples:so,depth:!0}),glow:Array.from({length:Ea},()=>ve(t,a.bright))};t.enable(t.DEPTH_TEST),t.clearColor(0,0,0,0);let h="";const p=()=>t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),d=(_,{person:x,cat:P,clock:f})=>{s.draw(_),f&&m.drawHands(_,f.matrices,f.around),_.soles&&(x&&m.drawPerson(_,x.matrices,x.around),P&&m.drawCat(_,P,P.around))},l=([_,x,P,f],b)=>{t.enable(t.SCISSOR_TEST),t.scissor(_,x,P-_,f-x),p(),b(),t.disable(t.SCISSOR_TEST)},{doorway:u}=o.school,E=_=>_[2]<(u[0]?.[2]??0),R=(_,x)=>{const{eye:P}=_.camera;return s.walls.flatMap(({plane:b,corners:g},S)=>{if(ee(H(P,b.at),b.normal)<=0)return[];const w=nt(g,_,x),T=E(P)===E(b.at)?w:nt(u,_,x),L=w&&T&&eo(w,T);return L?[{wall:S,plane:b,area:L,size:(L[2]-L[0])*(L[3]-L[1])}]:[]}).sort((b,g)=>g.size-b.size)[0]},y=(_,x)=>{const{width:P,height:f}=i.mirror,b=xr(_.camera,Oe),g={...x,camera:b,width:P,height:f},S=R(g,Math.ceil(pa*f));if(!S)return;const{plane:w,area:T,wall:L}=S,F=_.person?.soles;return i.mirror.begin(),l(T,()=>d({...g,camera:ot(b,w),isMirrored:!0,wall:L,soles:F},_)),i.mirror.end(T),{wall:L,texture:i.mirror.texture,view:Oe}},A=(_,x)=>{const{width:P,height:f}=i.floor,{camera:b}=_,g=s.floors.filter(({room:F})=>F===0===E(b.eye)),S=g[0]?.height,w=Kr(g.map(({corners:F})=>nt(F,{...x,width:P,height:f},0)));if(S===void 0||!w)return;const T={...x,camera:ot(b,{at:[0,S,0],normal:[0,1,0]}),width:P,height:f,isMirrored:!0,keepsBrightness:!0,floor:S},L=M(_,T,w);return i.floor.begin(),p(),l(w,()=>d({...T,wallReflection:L},_)),i.floor.end(),{height:S,texture:i.floor.texture}},M=(_,x,P)=>{const f=R(x,0),b=f&&eo(f.area,P);if(!b)return;const{plane:g,wall:S}=f,{projection:w}=_.camera;return i.mirrorInFloor.begin(),l(b,()=>d({...x,camera:ot({...x.camera,projection:w},g),isMirrored:!1,wall:S},_)),i.mirrorInFloor.end(),{wall:S,texture:i.mirrorInFloor.texture,view:1}},I=()=>{t.disable(t.DEPTH_TEST);const[_,...x]=i.glow;if(!_)return;c.glare.use(),c.glare.read("uPicture",i.picture.texture),c.glare.set("uPixel",[1/i.picture.width,1/i.picture.height]),_.begin(),v(c.glare),c.glow.use(),c.glow.set("uStrength",1),c.glow.set("uUp",!1);let P=_;for(const f of x)c.glow.read("uPicture",P.texture),c.glow.set("uPixel",[1/P.width,1/P.height]),f.begin(),v(c.glow),P=f;c.glow.set("uUp",!0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(const f of i.glow.slice(0,-1).reverse())c.glow.read("uPicture",P.texture),c.glow.set("uPixel",[1/P.width,1/P.height]),f.begin(),v(c.glow),P=f;t.disable(t.BLEND)};return{resize(_,x){e.width!==_&&(e.width=_),e.height!==x&&(e.height=x),i.mirror.resize(Math.ceil(_*Oe),Math.ceil(x*Oe)),i.picture.resize(_,x);for(const P of[i.floor,i.mirrorInFloor])P.resize(Math.ceil(_*co),Math.ceil(x*co));for(const[P,f]of i.glow.entries()){const b=2**(P+1);f.resize(Math.max(1,Math.ceil(_/b)),Math.max(1,Math.ceil(x/b)))}},render(_){const{width:x,height:P}=i.picture,{camera:f,exposure:b,light:g}=_;g.join()!==h&&(h=g.join(),r.take(g,s.draw));const S={camera:f,width:x,height:P,exposure:b,light:g},w=y(_,S),T=A(_,S);i.picture.begin(),p(),d({...S,wallReflection:w,floorReflection:T},_),i.picture.end(),I(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,x,P),c.final.use(),c.final.read("uPicture",i.picture.texture),c.final.read("uGlow",i.glow[0]?.texture??null),c.final.set("uStrength",va),v(c.final),t.enable(t.DEPTH_TEST)},remove(){t.getExtension("WEBGL_lose_context")?.loseContext()}}}const st=2*Math.PI;function Ra(e){const o=e.getSeconds(),n=e.getMinutes()+o/60;return[(e.getHours()%12+n/60)/12*st,n/60*st,o/60*st]}const Ta=(e,o)=>Ra(e).map(n=>O(X(o),C(-n))),ga=62*Math.PI/180,ya=45*Math.PI/180,_a=.05,Sa=40,ba=.15,Pa=1.75,Aa=[13,17.5,Number.POSITIVE_INFINITY],lo={danceFloor:{exposure:.72,usual:.8,adapts:.35},lobby:{exposure:2.2,usual:.23,adapts:.25}},Re={below:.05,adapts:.7,darkest:2e-4},uo={from:12.5,to:14.6},Ma=e=>Aa.findIndex(o=>e<o);function ho(e,[o,n,t],a){const[r,s]=[n+ba,n+Pa],m=v=>Uo(e,[o,v,t],a);return{room:Ma(t),low:r,high:s,light:[m(r),m((r+s)/2),m(s)]}}function Do(e,o,n){const t=Oo({...n,stripStep:ze.usual}),a=Uo(e,o,t),r=Math.max(Re.below,na(a)),s=({exposure:i,usual:h,adapts:p})=>i*(h/r)**p,m=he(uo.from,uo.to,o[2]),v=$(Math.max(...a.slice(0,3)),Re.darkest,Re.below);return(Re.below/v)**Re.adapts*s(lo.danceFloor)**(1-m)*s(lo.lobby)**m}function xa({school:e,light:{probes:o},player:{joints:n},cat:t},{player:a,view:r,aim:s,gait:m,cat:v,switches:c},{aspect:i,exposure:h,time:p}){const d=Rr(n,a,r,m),l=Math.max(ga,2*Math.atan(Math.tan(ya/2)/i)),u=bo(l,i,_a,Sa),E=s?Ir(d.eye,s,u):Lr(d.eye,r.yaw,r.pitch,u),R=Oo(c),y=ho(o,[a.x,a.height,a.z],R),[A,M,I]=e.clock,_=ho(o,[A+.1,M,I],R);return{camera:E,exposure:h??Do(o,d.eye,c),light:R,person:{matrices:d.matrices,soles:d.soles,around:y},cat:{...Jn(v,t.joints,d.head,r.pitch,m),shares:v.shares,around:y},clock:{matrices:Ta(p,e.clock),around:_}}}const Ue=56,fo=.15;function La(e,o,n,t){const a={forward:0,right:0};let r=a,s,m;const v=(i,h)=>{o.style.setProperty("--right",`${i*Ue}px`),o.style.setProperty("--down",`${h*Ue}px`)};e.addEventListener("pointerdown",({pointerType:i,pointerId:h,clientX:p,clientY:d})=>{if(i!=="touch")return;const{left:l,top:u,width:E}=e.getBoundingClientRect();if(p-l>E/2){m??={finger:h,x:p,y:d};return}s||(s={finger:h,x:p,y:d},o.style.left=`${p-l}px`,o.style.top=`${d-u}px`,o.dataset.held="true",v(0,0))},{signal:t}),e.addEventListener("pointermove",({pointerId:i,clientX:h,clientY:p})=>{if(i===m?.finger&&(n(h-m.x,p-m.y),m={...m,x:h,y:p}),i!==s?.finger)return;const[d,l]=[(h-s.x)/Ue,(p-s.y)/Ue],u=Math.hypot(d,l),E=1/Math.max(1,u);v(d*E,l*E);const R=$((u-fo)/(1-fo),0,1)/(u||1);r={forward:-l*R,right:d*R}},{signal:t});const c=({pointerId:i})=>{i===m?.finger&&(m=void 0),i===s?.finger&&(s=void 0,r=a,delete o.dataset.held)};return e.addEventListener("pointerup",c,{signal:t}),e.addEventListener("pointercancel",c,{signal:t}),()=>r}const Ia=.05,Fa=2,Na=37e5,mo={darker:1.4,brighter:4},po=2.7,Oa=30,Ua=300,Da={x:2.7,z:8.9,yaw:-.5,pitch:-.03};async function Ca(e){try{await e.requestPointerLock()}catch{}}function Ba({school:e}){const{x:o,z:n,yaw:t,pitch:a}=Da,r={x:o,z:n,height:Eo(e.grounds,o,n),speedX:0,speedZ:0};return{player:r,view:{yaw:t,pitch:a},gait:wr(r,t),cat:Kn,switches:{danceFloor:!0,lobby:!0,stripColor:"violet",stripStep:ze.usual}}}function Ha(e,o,n,{isPaused:t,onMotion:a}){const r=wa(e,n),{school:s,light:m}=n,v=new AbortController,{signal:c}=v,i=new Set;let h=Ba(n),p={x:0,y:0};const d=La(e,o,(g,S)=>{p={x:p.x+po*g,y:p.y+po*S}},c),l=jo(),u=l?Zo(e,a,c):()=>{};l&&Jo(c);let E,R=Sr,y,A=performance.now(),M=0;const I=(g,S)=>Number(i.has(g))-Number(i.has(S)),_=g=>{const S=p.x*Dt,w=u();if(!w)return{view:Qo(h.view,S,-p.y*Dt)};const{angle:T}=screen.orientation,{aim:L,north:F}=E??{aim:w,north:h.view.yaw-Ct(Bt(w,T)).yaw};E={aim:en(L,w,re(Oa,g)),north:F+S};const D=tn(Bt(E.aim,T),E.north);return{view:Ct(D),aim:D}},x=g=>{const S=d(),w={forward:I("KeyW","KeyS")+S.forward,right:I("KeyD","KeyA")+S.right},{view:T,aim:L}=_(g),F=G(h.view.yaw,T.yaw),D=qo(h.player,w,T.yaw,s,g),k=Tr(h.gait,h.player,D,T,F,s,g),j=Zn(h.cat,D,T,F,k.turning,g);h={...h,player:D,view:T,aim:L,gait:k,cat:j}},P=g=>{const S=g-A,w=Math.min(S/1e3,Ia);if(A=g,l&&S<Ua){const{step:D}=R;R=Pr(R,S),R.step!==D&&f()}t()||x(w),p={x:0,y:0};const T=xa(n,h,{aspect:e.width/e.height,exposure:y,time:new Date}),L=Do(m.probes,T.camera.eye,h.switches),F=L>T.exposure?mo.darker:mo.brighter;y=T.exposure*(L/T.exposure)**re(F,w),r.render(T),M=requestAnimationFrame(P)},f=()=>{const g=Math.min(window.devicePixelRatio,Fa),[S,w]=[e.clientWidth*g,e.clientHeight*g],T=br(R)*Math.min(1,Math.sqrt(Na/Math.max(1,S*w)));r.resize(Math.max(1,Math.round(S*T)),Math.max(1,Math.round(w*T)))};f();const b=new ResizeObserver(f);return b.observe(e),e.addEventListener("click",({pointerType:g})=>{g!=="touch"&&Ca(e)},{signal:c}),document.addEventListener("mousemove",({movementX:g,movementY:S})=>{document.pointerLockElement===e&&(p={x:p.x+g,y:p.y+S})},{signal:c}),window.addEventListener("keydown",({code:g,repeat:S})=>{if(i.add(g),t())return;const{switches:w}=h,T=L=>{h={...h,switches:{...w,...L}}};g==="BracketLeft"&&T({stripStep:qt(w.stripStep,-1)}),g==="BracketRight"&&T({stripStep:qt(w.stripStep,1)}),!S&&(g==="KeyC"&&(h={...h,cat:jn(h.cat)}),g==="KeyE"&&T({stripColor:Ar(w.stripColor)}),g==="Digit1"&&T({danceFloor:!w.danceFloor}),g==="Digit2"&&T({lobby:!w.lobby}))},{signal:c}),window.addEventListener("keyup",({code:g})=>i.delete(g),{signal:c}),window.addEventListener("blur",()=>i.clear(),{signal:c}),M=requestAnimationFrame(P),()=>{v.abort(),b.disconnect(),cancelAnimationFrame(M),document.pointerLockElement===e&&document.exitPointerLock(),r.remove()}}function za({paused:e,label:o,onMotion:n,onTouch:t}){const a=ue.useRef(null),r=ue.useRef(null),s=ue.useRef(e);s.current=e;const m=ue.useRef(n);m.current=n;const[v,c]=ue.useState(!1),[i,h]=ue.useState();if(i)throw i;return ue.useEffect(()=>{const[p,d]=[a.current,r.current];if(!p||!d)return;const l=new AbortController;return Fn(l.signal).then(u=>{if(l.signal.aborted)return;const E=Ha(p,d,u,{isPaused:()=>s.current,onMotion:R=>m.current(R)});l.signal.addEventListener("abort",E),c(!0)}).catch(u=>{l.signal.aborted||h(u)}),()=>l.abort()},[]),Pe.jsxs(Pe.Fragment,{children:[Pe.jsx("canvas",{ref:a,className:Nn,"data-ready":v,role:"img","aria-label":o,onTouchStart:v?t:void 0}),Pe.jsx("div",{ref:r,className:On})]})}export{za as World3D};
