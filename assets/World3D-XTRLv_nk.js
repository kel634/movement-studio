import{e as j,s as D,m as O,p as B,y as $,d as N,r as Q,a as k,t as Y,b as H,n as gt,c as Et,f as Qt,g as z,h as U,i as J,u as xn,j as K,k as Ln,l as no,o as In,B as Fn,q as ro,v as Nn,w as ut,W as De,x as te,z as q,A as Wo,C as On,D as Yo,E as Vo,F as ct,G as Ko,H as Un,I as Cn,J as Dn,K as Bn,M as so,L as kn,N as ao,O as io,P as Hn,Q as zn,R as ht}from"./index-CS877dXB.js";const Gn=""+new URL("beam-CFkNGjPI.webp",import.meta.url).href,Xn=""+new URL("carpet-CQTTe45l.webp",import.meta.url).href,$n=""+new URL("ceiling-DcEmf_Yj.webp",import.meta.url).href,jn=""+new URL("cement-BA5GEewX.webp",import.meta.url).href,Wn=""+new URL("damask-Bdx_q8dp.webp",import.meta.url).href,Yn=""+new URL("foil-cat-EaTT95zS.webp",import.meta.url).href,Vn=""+new URL("grille-rKW6NFuz.webp",import.meta.url).href,Kn=""+new URL("laminate-OK_CAXGh.webp",import.meta.url).href,Zn=""+new URL("marble-MggV_2CE.webp",import.meta.url).href,Jn=""+new URL("mural-east-iQcc6y1f.webp",import.meta.url).href,qn=""+new URL("mural-north-BC8g2uRu.webp",import.meta.url).href,Qn=""+new URL("plaster-n-CN3h3usz.webp",import.meta.url).href,tr=""+new URL("prints-BRFO3YMZ.webp",import.meta.url).href,er=""+new URL("screed-CPBdLPmp.webp",import.meta.url).href,or=""+new URL("wood-D73cWapT.webp",import.meta.url).href,nr=""+new URL("cat-DTnAFX98.bin",import.meta.url).href,rr=""+new URL("tabby-and-white-Dfs42KiZ.png",import.meta.url).href,sr=""+new URL("light-Bg7rj6wt.bin",import.meta.url).href,ar=""+new URL("player-ClBThNlV.bin",import.meta.url).href,ir=""+new URL("school--fGFa-Hj.bin",import.meta.url).href,cr=.01,ot=(t,e,n)=>D([t,e,n],cr),lr={hips:ot(0,16.5,9.5),waist:ot(0,17.1,3.6),chest:ot(0,17.3,-2.6),neck:ot(0,20,-8.6)},hr={arm:ot(3.2,15.4,-5.4),forearm:ot(3.8,10,-4.2),paw:ot(3.2,3.2,-5.6),thigh:ot(3,16.5,9.5),shin:ot(4.5,10,5),foot:ot(4.1,5.8,11.2)},co=ot(3.9,0,6.6),ur=["tail1","tail2","tail3","tail4"],Tt=["L","R"],bt=t=>t==="L"?-1:1,Me=([t,e,n],o)=>[bt(o)*t,e,n],lo=[["hips"],["waist","hips"],["chest","waist"],["neck","chest"],["head","neck"],["earL","head"],["earR","head"],["tail1","hips"],["tail2","tail1"],["tail3","tail2"],["tail4","tail3"],...Tt.flatMap(t=>[[`arm${t}`,"chest"],[`forearm${t}`,`arm${t}`],[`paw${t}`,`forearm${t}`],[`thigh${t}`,"hips"],[`shin${t}`,`thigh${t}`],[`foot${t}`,`shin${t}`]])],fr=(t,e)=>[{cells:[10+3*e,0,3,4],cap:.16,chain:[{joint:"chest",from:-1,soft:0},{joint:`arm${t}`,from:-.1,soft:.3},{joint:`forearm${t}`,from:.27,soft:.13},{joint:`paw${t}`,from:.75,soft:.1}]},{cells:[8+4*e,8,4,4],cap:.22,chain:[{joint:"hips",from:-1,soft:0},{joint:`thigh${t}`,from:-.3,soft:.5},{joint:`shin${t}`,from:1.3,soft:.7}]},{cells:[10+3*e,4,3,4],cap:.16,chain:[{joint:`thigh${t}`,from:-1,soft:0},{joint:`shin${t}`,from:-.4,soft:.5},{joint:`foot${t}`,from:.5,soft:.12}]}],mr=16,Bt=1/16,dr=[{cells:[0,0,10,8],cap:.1,chain:[{joint:"hips",from:-1,soft:0},{joint:"waist",from:.36,soft:.13},{joint:"chest",from:.58,soft:.1},{joint:"neck",from:.79,soft:.1},{joint:"head",from:.96,soft:.08}]},{cells:[8,12,8,2],cap:.12,isAcross:!0,chain:[{joint:"hips",from:-1,soft:0},{joint:"tail1",from:.06,soft:.11},{joint:"tail2",from:.28,soft:.11},{joint:"tail3",from:.52,soft:.11},{joint:"tail4",from:.76,soft:.11}]},...Tt.flatMap((t,e)=>fr(t,e))];function pr(t,e){const n=dr.find(({cells:[p,h,f,v]})=>t>p&&t<p+f&&e>h&&e<h+v);if(!n)return;const[o,a,r,i]=n.cells,m=n.isAcross?(t-o-Bt)/(r-2*Bt):(e-a-Bt)/(i-2*Bt),{cap:d,chain:c}=n,s=Math.max(0,m-1+d)/d-Math.max(0,d-m)/d,l=J((m-d)/(1-2*d),0,1)+s,u=c.map(({from:p,soft:h},f)=>f===0?1:j(p-h,p+h,l));return c.map(({joint:p},h)=>[p,Math.max(0,(u[h]??0)-(u[h+1]??0))])}function Er({parts:t,joints:e}){const n=t.findIndex(({name:s})=>s==="Standing"),o=t[n];if(!o)throw new Error("The cat's model does not stand.");const a=e.length/t.length,r=new Map(e.slice(n*a,(n+1)*a).map(s=>[s.name,s.at]));for(const[s,l]of Object.entries(lr))r.set(s,l);for(const[s,l]of Object.entries(hr))for(const u of Tt)r.set(s+u,Me(l,u));const i=s=>lo.findIndex(([l])=>l===s),m=lo.map(([s,l])=>{const u=r.get(s);if(!u)throw new Error(`The cat's model has no ${s}.`);return{name:s,parent:i(l),at:u}}),[d,c]=[new Uint8Array(o.joints.length),new Uint8Array(o.weights.length)];for(let s=0;s<o.tones.length;s++){const[l,u]=[0,1].map(v=>(o.coat[2*s+v]??0)/65535*mr),h=pr(l??0,u??0)?.filter(([,v])=>v>0).map(([v,w])=>({joint:i(v),weight:Math.round(255*w)})).sort((v,w)=>w.weight-v.weight).slice(0,4)??[0,1,2,3].map(v=>({joint:i(e[o.joints[4*s+v]??0]?.name),weight:o.weights[4*s+v]??0})),f=255-h.reduce((v,{weight:w})=>v+w,0);for(const[v,{joint:w,weight:g}]of h.entries())g===0&&v>0||(d[4*s+v]=w,c[4*s+v]=g+(v===0?f:0))}return{part:{...o,joints:d,weights:c},joints:m}}const kt={hips:80,waist:82,chest:74,neck:36},wr=ot(0,19,8.6),vr=ot(0,0,7.6),ho=8,gr=[-8,22,62,96],Tr=.985,wt=({turn:t,tilt:e,lean:n})=>O($(-N(t)),Q(N(e)),B(N(n))),uo=(t,e)=>({turn:U(t.turn,e.turn,.5),tilt:U(t.tilt,e.tilt,.5),lean:U(t.lean,e.lean,.5)});function Rr(t,e,n){const{shift:o,hips:a,chest:r,head:i,arms:m,feet:d,tail:c,ears:s}=e,l=g=>t.find(_=>_.name===g)?.at??[0,0,0],u=new Map,p={hips:O(wt(a),B(N(kt.hips))),waist:O(wt(uo(a,r)),B(N(kt.waist))),chest:O(wt(r),B(N(kt.chest))),neck:O(wt(uo(r,i)),B(N(kt.neck))),head:wt(i)};for(const[g,_]of ur.entries())p[_]=O($(N((c[g]??0)-a.turn)),B(-N(gr[g]??0)));for(const[g,_]of Tt.entries()){const{lift:P,aside:I,bend:y,wrist:L}=m[g]??m[0],x=E=>O(wt(r),$(N(-bt(_)*I)),B(N(E)));p[`arm${_}`]=x(P),p[`forearm${_}`]=x(P+y),p[`paw${_}`]=x(P+y+L),p[`ear${_}`]=O(wt(i),Q(-bt(_)*N(s)))}const h=k(wr,[o.right,o.up,-o.ahead]);for(const[g,_]of Tt.entries()){const{turn:P,...I}=d[g]??d[0],[y,L,x]=[`thigh${_}`,`shin${_}`,`foot${_}`],E=$(-N(P+bt(_)*ho)),S=Me(co,_),A=k(k(S,[I.right,I.up,-I.ahead]),Y(E,H(l(x),S))),b=k(h,Y(p.hips??[],H(l(y),l("hips")))),T=H(l(L),l(y)),R=H(l(x),l(L)),[M,F]=[Math.hypot(...T),Math.hypot(...R)],G=H(A,b),C=Math.min(Math.hypot(...G),Tr*(M+F)),X=gt(G),W=Y($(-N((P+a.turn)/2+bt(_)*ho)),[0,0,-1]),V=gt(Et(X,W)),tt=(M*M-F*F+C*C)/(2*C),et=Math.sqrt(Math.max(0,M*M-tt*tt)),rt=k(b,k(D(X,tt),D(Et(V,X),et))),mt=k(b,D(X,C));u.set(y,O(z(b),Qt(T,H(rt,b),V))),u.set(L,O(z(rt),Qt(R,H(mt,rt),V))),u.set(x,O(z(mt),E))}for(const{name:g,parent:_,at:P}of t){if(u.has(g))continue;const I=t[_],y=I&&u.get(I.name),L=I&&y?Y(y,H(P,I.at)):h;u.set(g,O(z(L),p[g]??z([0,0,0])))}const f=O(n,z([0,e.jump,0]),$(-N(e.turn)),z(D(vr,-1))),v=t.map(({name:g,at:_})=>O(f,u.get(g)??[],z(D(_,-1)))),w=Tt.map(g=>Y(v[t.findIndex(({name:_})=>_===`foot${g}`)]??[],Me(co,g)));return{matrices:v,soles:w}}const yr=4,fo=.01;function mo(t){const e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),o=new Uint8Array(t,4+e);let a=0;const r=c=>{const s=new Int32Array(c);for(let l=0;l<24;l+=8)for(let u=0;u<c;u++)s[u]=(s[u]??0)|(o[a++]??0)<<l;return s},i=c=>{const s=r(c);let l=0;for(let u=0;u<c;u++){const p=s[u]??0;l+=p&1?-(p+1)/2:p/2,s[u]=l}return s},m=n.parts.map(({name:c,vertices:s,corners:l,min:u,step:p,skinned:h,textured:f})=>{const v=(b,T,R=(M,F)=>M)=>{const M=b.length/s;for(let F=0;F<T;F++){const G=i(s);for(let C=0;C<s;C++)b[C*M+F]=R(G[C]??0,F)}return b},w=v(new Float32Array(3*s),3,(b,T)=>((u[T]??0)+b*(p[T]??0))*fo),g=v(new Int8Array(4*s),3),_=v(new Uint8Array(s),1),P=h?yr:0,I=v(new Uint8Array(P*s),P),y=v(new Uint8Array(P*s),P),L=v(new Uint8Array(h?s:0),h?1:0),x=v(new Uint16Array(f?2*s:0),f?2:0),E=r(l);let S=0;const A=Uint16Array.from(E,b=>b===0?S++:S-b);return{name:c,positions:w,normals:g,tones:_,joints:I,weights:y,dyes:L,coat:x,corners:A}}),d=n.joints.map(c=>({...c,at:c.at.map(s=>s*fo)}));return{parts:m,joints:d}}const Zo=18;function Jo(t){const e=new DataView(t).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),body:4+e}}const _r=65535;function Sr(t){const{head:e,body:n}=Jo(t);return{surfaces:e.surfaces,batches:e.batches.map(({vertices:o,at:a,indices:r,indicesAt:i,...m})=>({...m,vertexData:new Uint8Array(t,n+a,o*Zo),corners:new(o>_r?Uint32Array:Uint16Array)(t,n+i,r)})),solids:e.solids,grounds:e.grounds,rooms:e.rooms,doorway:e.doorway,panes:e.mirrors,strips:e.strips,clock:e.clock.center}}const Ht=4096,Pr=12;function Ar(t){const{head:e,body:n}=Jo(t),{width:o,height:a}=e,r=new Uint8Array(t,n),i=h=>{const f=new Int16Array(o*a),v=h+o*a;for(let w=0;w<f.length;w++){const g=w%o>0?f[w-1]:f[w-o];f[w]=(g??0)+((r[h+w]??0)|(r[v+w]??0)<<8)}return f},m=(h,f)=>{const v=2*o*a,[w,g,_]=[i(h),i(h+v),i(h+2*v)],P=Float64Array.from({length:Ht},(x,E)=>f*(E/(Ht-1))**2),I=Uint8Array.from(P,x=>Mr(x,0,0)>>>3*pt),y=Float64Array.from(I,x=>2**(x-xe-pt)),L=new Uint32Array(o*a);for(let x=0;x<L.length;x++){const E=w[x]??0,S=Math.min(Ht-1,Math.max(0,E+(g[x]??0))),A=Math.min(Ht-1,Math.max(0,E+(_[x]??0))),b=Math.max(S,E,A),T=y[b]??1,R=M=>(P[M]??0)/T+.5|0;L[x]=(I[b]??0)<<3*pt|R(A)<<2*pt|R(E)<<pt|R(S)}return L},d=new Uint8Array(4*256*256);for(let h=0;h<256*256;h++){const f=br((h&255)/255*2-1,(h>>8)/255*2-1);for(const[v,w]of f.entries())d[4*h+v]=Math.round((w+1)*127.5)}const c=new Uint32Array(d.buffer),s=h=>{const f=o>>1,v=a>>1,w=new Uint32Array(f*v);for(let g=0;g<v;g++){let _=0,P=0;for(let I=0;I<f;I++){const y=g*f+I;_=_+(r[h+y]??0)&255,P=P+(r[h+f*v+y]??0)&255,w[y]=c[_+256*P]??0}}return new Uint8Array(w.buffer)},l=new DataView(t,n),u=e.probes.map(({at:h,...f})=>{const[v,w,g]=f.count,_=v*w*g*Pr,P=e.layers.map((I,y)=>Float32Array.from({length:_},(L,x)=>xr(l.getUint16(h+2*(y*_+x),!0))));return{...f,layers:P}}),p=e.layers.map(({range:h,at:f,directionsAt:v})=>({picture:m(f,h),directions:s(v)}));return{width:o,height:a,layers:p,probes:u}}function br(t,e){const n=1-Math.abs(t)-Math.abs(e),o=Math.max(-n,0),a=[t-(t>=0?o:-o),e-(e>=0?o:-o),n],r=Math.hypot(...a);return[a[0]/r,a[1]/r,a[2]/r]}const pt=9,xe=15;function Mr(t,e,n){const o=Math.max(t,e,n);if(!(o>2**-24))return 0;let a=Math.max(-xe-1,Math.floor(Math.log2(o)))+1;Math.round(o/2**(a-pt))===2**pt&&a++;const r=2**(a-pt),[i,m,d]=[Math.round(t/r),Math.round(e/r),Math.round(n/r)];return(a+xe<<27|d<<18|m<<9|i)>>>0}function xr(t){const e=t&32768?-1:1,n=t>>10&31,o=(t&1023)/1024;return e*(n===0?o*2**-14:(1+o)*2**(n-15))}const Lr=Object.assign({"../assets/pictures/beam.webp":Gn,"../assets/pictures/carpet.webp":Xn,"../assets/pictures/ceiling.webp":$n,"../assets/pictures/cement.webp":jn,"../assets/pictures/damask.webp":Wn,"../assets/pictures/foil-cat.webp":Yn,"../assets/pictures/grille.webp":Vn,"../assets/pictures/laminate.webp":Kn,"../assets/pictures/marble.webp":Zn,"../assets/pictures/mural-east.webp":Jn,"../assets/pictures/mural-north.webp":qn,"../assets/pictures/plaster-n.webp":Qn,"../assets/pictures/prints.webp":tr,"../assets/pictures/screed.webp":er,"../assets/pictures/wood.webp":or});async function qo(t,e){const n=await fetch(t,{signal:e});if(!n.ok||!n.body)throw new Error(`Could not load a file of the game: ${n.status}`);return n}async function zt(t,e,n){const{body:o}=await qo(t,n);if(!o)throw new Error("A file of the game is empty.");return e(await new Response(o.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function po(t,e){const n=await(await qo(t,e)).blob();return createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function Ir(t){const[e,n,o,a,r,...i]=await Promise.all([zt(ir,Sr,t),zt(sr,Ar,t),zt(ar,mo,t),zt(nr,mo,t),po(rr,t),...Object.entries(Lr).map(async([m,d])=>[m.slice(m.lastIndexOf("/")+1,m.lastIndexOf(".")),await po(d,t)])]);return{school:e,light:n,player:o,cat:a,dancer:Er(a),coat:r,pictures:new Map(i)}}const It={violet:[.9,.15,4.2],blue:[0,.4,5],cyan:[0,1.8,2.6],green:[0,2.2,.15],yellow:[2,1.3,0],orange:[3,.55,0],red:[3.6,0,0],pink:[2.8,.1,1.5],white:[1.5,1.45,1.4]},Ee=Object.keys(It),Fr=t=>Ee[(Ee.indexOf(t)+1)%Ee.length]??t;function Nr(t){const e=Math.max(...It[t]);return`rgb(${It[t].map(o=>Math.round(255*(o/e)**(1/2.2))).join(", ")})`}const Rt={usual:5,most:10},Eo=(t,e)=>J(t+e,0,Rt.most),Or=t=>(t/Rt.usual)**2,Ur=()=>K.jsx("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"currentColor","aria-hidden":"true",children:K.jsx("path",{d:"M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2ZM8.5 18.5h7V20h-7ZM10 21.5h4V23h-4Z"})});function Cr({switches:t,act:e}){const{t:n}=xn(),{danceFloor:o,lobby:a,dancers:r,stripColor:i,stripStep:m}=t,d=100*m/Rt.most,c=(l,u,{isOn:p,isDisabled:h=!1}={})=>K.jsx(Fn,{variant:"secondary",className:p===!1?`${ro} ${Nn}`:ro,"aria-label":n(`touch.${l}.label`),"aria-pressed":p,disabled:h,onPointerDown:()=>e(l),onClick:({detail:f})=>f===0&&e(l),children:u}),s=(l,u)=>c(l,K.jsxs(K.Fragment,{children:[K.jsx(Ur,{}),n(`touch.${l}`)]}),{isOn:u});return K.jsxs("div",{className:Ln,children:[s("danceFloor",o),s("lobby",a),K.jsxs("div",{className:no,children:[c("stripColor",K.jsxs(K.Fragment,{children:[K.jsx("span",{className:In,style:{background:`color-mix(in srgb, ${Nr(i)} ${d}%, transparent)`}}),n("touch.stripColor")]})),c("stripDarker","−",{isDisabled:m===0}),c("stripBrighter","+",{isDisabled:m===Rt.most})]}),K.jsxs("div",{className:no,children:[c("cat",n("touch.cat")),c("dancers",n("touch.dancers"),{isOn:r})]})]})}var Dr="_9awjkw0",Br="_9awjkw1";const Mt=["Sitting","OnPaws","OnBelly"],kr=.6,Hr=.06,zr=70,Gr=7.5,Xr=.95,$r=1.5,jr=14,wo=.3,Wr=11,vo=.4,Yr=2.4,Vr=7,Kr=3.7,Zr=.2,go=2.9,Jr=.32,Gt=2*Math.PI,ee=(t,e,n,o)=>t[0]*e+t[1]*n+t[2]*o,oe=t=>{const e=Math.sin(t*127.1+11.7)*43758.5453;return e-Math.floor(e)};function Kt(t,e,n,o){const a=Math.floor(t/e),r=a*e+oe(a+o)*(e-n);return Math.sin(Math.PI*J((t-r)/n,0,1))}const Le=t=>{const[e,n,o]=Mt.map(a=>+(a===t));return[e??0,n??0,o??0]},qr={position:"Sitting",shares:Le("Sitting"),change:{from:Le("Sitting"),done:1},time:0,pace:0,leaning:{angle:0,speed:0},tilting:{angle:0,speed:0},lag:0,look:{yaw:0,pitch:0}};function Qr(t){const e=Mt[(Mt.indexOf(t.position)+1)%Mt.length];return{...t,position:e??t.position,change:{from:t.shares,done:0}}}function To({angle:t,speed:e},n,o){const a=e+n,r=a-(zr*t+Gr*a)*o;return{angle:J(t+r*o,-wo,wo),speed:r}}function ts(t,e,n,o,a,r){if(r<=0)return t;const i=t.time+r,m=Math.hypot(e.speedX,e.speedZ),d=t.pace+(m-t.pace)*ut(jr,r),c=(Math.sin(n.yaw)*e.speedX-Math.cos(n.yaw)*e.speedZ)/Math.max(m,.1),s=Math.min(1,t.change.done+r/kr),l=s*s*(3-2*s),[u,p,h]=Le(t.position),{from:f}=t.change,v=(I,y)=>y+(I-y)*l,w=Math.floor(i/Yr),g=(2*oe(w)-1)**3,_={yaw:J(N(ee(t.shares,62,52,24))*g+.16*a,-1,1),pitch:N(ee(t.shares,11,9,5))*(2*oe(w+.5)-1)},P=ut(Vr,r);return{...t,shares:[v(u,f[0]),v(p,f[1]),v(h,f[2])],change:{from:f,done:s},time:i,pace:d,leaning:To(t.leaning,Xr*(d-t.pace)*c,r),tilting:To(t.tilting,$r*a*(d/De)*r,r),lag:J((t.lag+o)*(1-ut(Wr,r)),-vo,vo),look:{yaw:t.look.yaw+(_.yaw-t.look.yaw)*P,pitch:t.look.pitch+(_.pitch-t.look.pitch)*P}}}function es(t,e,n,o,a){const{shares:r,time:i,look:m}=t,d=e.findIndex(({name:A},b)=>b>0&&A===e[0]?.name),c=e.slice(0,d),s=A=>r.reduce((b,T,R)=>k(b,D(e[R*d+A]?.at??[0,0,0],T)),[0,0,0]),l=t.leaning.angle,u=t.tilting.angle,{done:p}=t.change,h=-.09*Math.sin(Gt*p)*(p<1?1:0),f=Math.min(1,t.pace/De),v=Math.sin(Gt*a.phase),w=Math.sin(i*2.2),g=r[0]+r[2],_=Kt(i,4.3,.9,40),P=A=>N(3+2.6*A)*Math.sin(i*(1.5+.5*f)-.75*A)*g+N(1.5*A)*Math.sin(Gt*a.phase-.6*A)*f*g-.35*(u+.5*t.lag)*g,I=A=>O(Q(P(A)),B(-Math.abs(l)*.35*g+(A>2?N(16)*_*r[1]:0)+(A===4?N(9)*Math.sin(i*1.3)*r[1]:0))),y=(A,b)=>O(B((N(6)*Math.sin(Gt*a.phase-b)*f-.9*l)*r[2]),Q(A*(N(2.5)*(1+v*A)*f+Math.max(0,-A*u)*.6)*r[2])),L=(A,b)=>{const T=Kt(i,go,Jr,b)*(oe(Math.floor(i/go)+b)>.4?1:0);return O($(-A*N(26)*T),Q(-A*N(9*T+ee(r,0,3,11))))},x=-.55*o*(1-.6*r[2]),E={body:O(z([0,Hr*Math.sin(Math.PI*p),0]),$(t.lag*(1-.7*r[2])),Q(u),B(l+x),te(1-h/2,1+h,1-h/2)),ribs:te(1+.022*w,1+.012*w,1+.012*w),head:O(Q(-.75*u-N(4)*Math.sin(i*.6)*r[2]),B(-.75*l),$(-m.yaw),B(m.pitch+N(.8)*w*r[2])),earL:L(-1,3),earR:L(1,8),tail1:I(1),tail2:I(2),tail3:I(3),tail4:I(4),frontL:y(-1,.5),frontR:y(1,.9),hindL:y(-1,1.4),hindR:y(1,1.8)},S=[];for(const[A,{name:b,parent:T}]of c.entries()){const R=E[b];if(!R)throw new Error(`The cat does not know what to do with its ${b}.`);const M=S[T],F=M?H(s(A),s(T)):s(A);S.push(O(M??n,z(F),R))}return{matrices:S.map((A,b)=>O(A,z(D(s(b),-1)))),eyesOpen:ee(r,1,.93,.74)*(1-Kt(i,Kr,Zr,20))}}const Be=[{x:.95,z:5.7,size:2.2,delay:0},{x:1.95,z:6.6,size:1.25,delay:.16},{x:2.15,z:5.7,size:1.25,delay:.24},{x:1.95,z:4.8,size:1.25,delay:.2}],os=({x:t,z:e,size:n})=>O(z([t,0,e]),$(Math.PI/2),te(n,n,n)),we={aside:.36,up:.72},ns=({x:t,z:e,size:n})=>[0,we.up].flatMap(o=>[-1,1].flatMap(a=>[-1,1].map(r=>[t+a*we.aside*n,o*n,e+r*we.aside*n]))),rs=.14,ss=Be.map(({x:t,z:e,size:n})=>{const o=rs*n;return[t,e,o,o,0]}),as=118/60,xt=8,Ro=.8,Zt=.01,ve={turn:0,tilt:0,lean:0},yo={lift:55,aside:22,bend:62,wrist:-35},ne={right:0,up:0,ahead:0,turn:0},ft=t=>(1+Math.cos(2*Math.PI*t))/2,Ft=t=>Math.sin(Math.PI/2*Math.cos(Math.PI*t)),nt=(t,e,n)=>Math.sin(Math.PI*J((n-t)/(e-t),0,1));function re(t){const e=Ft(t);return{shift:{right:2.6*e,up:-1.8*ft(t)},hips:{tilt:10*e,turn:-8*e},chest:{tilt:-7*e,turn:8*e,lean:-4},head:{tilt:8*e,lean:-5*ft(t)},left:{lift:48+26*e,aside:40,bend:72},right:{lift:48-26*e,aside:40,bend:72}}}function is(t){const e=1-j(3.6,4.4,t),n=2*e-1,o=(1-Math.cos(2*Math.PI*t))/2,a={lift:104,aside:66,bend:52+22*o,wrist:5-95*o},r={lift:42,aside:-4,bend:72,wrist:-25};return{shift:{right:-2.2*n,up:-1.5*ft(t)},hips:{tilt:-9*n+4*Ft(t)},chest:{tilt:6*n,turn:6*n},head:{tilt:-13*n+4*Ft(t),turn:5*n},left:Nt(a,r,e),right:Nt(r,a,e)}}function cs(t){const n=4*Math.floor(t/4),o=t-n,a=n%8===0?1:-1,r={right:a*8*(j(0,.8,o)-j(3,3.8,o)),up:2.6*(nt(0,.8,o)+nt(3,3.8,o))},i={right:a*8*(j(1,1.8,o)-j(2,2.8,o)),up:2.6*(nt(1,1.8,o)+nt(2,2.8,o))},m=((r.right??0)+(i.right??0))/2,d=((1+Math.cos(Math.PI*(t-1.9)))/2)**3,c={lift:U(66,84,d),aside:U(48,-7,d),bend:U(48,12,d),wrist:-8},s=a*(j(0,1,o)-2*j(1.6,2.6,o)+j(3.2,4,o));return{shift:{right:m,up:-1.6*ft(t)},hips:{tilt:6*s},chest:{tilt:-8*s,turn:10*s,lean:-5*d},head:{tilt:6*s,turn:8*s},left:c,right:c,...a>0?{rightFoot:r,leftFoot:i}:{rightFoot:i,leftFoot:r}}}function ls(t){const e=Math.sin(Math.PI/2*t),n=Math.sin(Math.PI/2*(t-.35)),o=a=>({lift:138,aside:84,bend:12-14*a*n,wrist:-12-16*ft(t)});return{shift:{right:-2.8*e,up:-1.7*ft(t)+.5},hips:{tilt:-10*e},chest:{tilt:-15*e,lean:3},head:{tilt:-14*e,lean:6},left:o(-1),right:o(1)}}function hs(t){const e=Ft(t),n=(1-Math.cos(2*Math.PI*t/xt))/2,o={turn:24*e};return{shift:{up:-3.6*n-.6*ft(t),right:e},hips:{turn:26*e,lean:-6*n},chest:{turn:-20*e,lean:-10*n},head:{turn:-4*e,lean:4*n},left:{lift:46-24*e,aside:44,bend:78},right:{lift:46+24*e,aside:44,bend:78},leftFoot:o,rightFoot:o}}function us(t){const e=1-j(3.6,4.4,t),n=2*e-1,o=(1+Ft(t))/2,a={lift:U(44,128,o),aside:U(-38,84,o),bend:U(14,4,o),wrist:U(-10,0,o)},r={lift:34,aside:78,bend:96,wrist:20};return{shift:{right:n*U(1.6,-2.6,o),up:-2*ft(t)},hips:{tilt:n*U(6,-11,o),turn:n*U(-10,8,o)},chest:{tilt:n*U(-6,9,o),turn:n*U(-18,16,o)},head:{turn:n*U(-14,20,o),lean:U(-8,9,o),tilt:n*U(4,-6,o)},left:Nt(a,r,e),right:Nt(r,a,e),leftFoot:{right:-1.6*nt(-.6,8.6,t)},rightFoot:{right:1.6*nt(-.6,8.6,t)}}}function fs(t){if(t<4){const m=nt(.7,3.2,t),d=s=>1.6*nt(s,s+.45,t),c=nt(0,1.6,t);return{turn:-22*c+(t<3.2?360*j(.8,3.2,t):0),shift:{up:-2.4*c+1.2*m-1.6*nt(3,4,t)},chest:{turn:-14*c+10*m},head:{turn:-10*c+16*m},left:{lift:U(55,96,m),aside:U(22,74,m),bend:U(62,26,m)},right:{lift:U(55,96,m),aside:U(22,74,m),bend:U(62,26,m)},leftFoot:{up:d(1)+d(1.9)+d(2.7)},rightFoot:{up:d(1.45)+d(2.3)}}}const e=(t-4)%2,n=J((e-.62)/.76,0,1),o=4*n*(1-n),a=nt(0,.62,e)+.9*nt(1.38,1.95,e),r=j(.42,.85,e)-j(1.25,1.85,e),i={lift:U(55-34*a,144,r),aside:U(22,80,r),bend:U(62,6,r)};return{jump:11*o,shift:{up:-4.2*a+1.4*o},hips:{lean:-9*a},chest:{lean:-14*a+5*o},head:{lean:6*a+8*o},left:{...i,wrist:U(-35,0,r)},right:{...i,wrist:U(-35,0,r)},leftFoot:{right:-2.6*o,up:1.6*o},rightFoot:{right:2.6*o,up:1.6*o}}}const Ie=[re,is,cs,ls,re,hs,us,fs],ge=xt*Ie.length;function Nt(t,e,n){const o=Object.entries(t).map(([a,r])=>[a,U(r,e[a]??r,n)]);return Object.fromEntries(o)}const _o=t=>({own:{turn:t.turn??0,jump:t.jump??0},shift:{right:0,up:0,ahead:0,...t.shift},hips:{...ve,...t.hips},chest:{...ve,...t.chest},head:{...ve,...t.head},left:{...yo,...t.left},right:{...yo,...t.right},leftFoot:{...ne,...t.leftFoot},rightFoot:{...ne,...t.rightFoot}}),So=({right:t,up:e,ahead:n})=>({right:t*Zt,up:e*Zt,ahead:n*Zt}),ms=(t,e)=>t*as-e;function ds(t){const e=(t%ge+ge)%ge,n=Math.floor(e/xt),o=e-n*xt,[a=re,r=re]=[Ie[n],Ie.at(n-1)],i=_o(a(o)),m=o<Ro?_o(r(xt+o)):i,d=j(0,Ro,o),c=(p,h)=>Nt(p,h,d),{turn:s,jump:l}=c(m.own,i.own),u=[c(m.leftFoot,i.leftFoot),c(m.rightFoot,i.rightFoot)].map(p=>({...So(p),turn:p.turn}));return{turn:s,jump:l*Zt,shift:So(c(m.shift,i.shift)),hips:c(m.hips,i.hips),chest:c(m.chest,i.chest),head:c(m.head,i.head),arms:[c(m.left,i.left),c(m.right,i.right)],feet:[u[0]??ne,u[1]??ne],tail:[0,1,2,3].map(p=>(9+7*p)*Math.cos(Math.PI*(t-.2-.28*p))),ears:7*ft(t-.15)}}const Z=0,lt=1,ke=t=>t===Z?-1:1,st=.94,Lt=1.5,at=.55,Jt=.34,Qo=.06,ps=.07,Po=-.15,Es=.04,ws=.1,vs=45,gs=5,Ts=.12,Rs=1,Fe=Jt/Lt,ys=2.6,Ao=.2,_s=7,bo=4,Ss=.7,Xt=N(62),Te=9,Ps=.45,As=N(42),bs=.27,Ms=.035,xs=[0,1.575,-.088],Ls=.45,$t=2*Math.PI,Is=[[0,16],[.045,0],[.28,0],[.42,-8],[.48,-22],[.585,-69],[.632,-78],[.736,-44],[.82,-6],[.96,22]],Fs=[[0,0],[at,0],[.66,.06],[.77,.014],[.84,.012],[.915,.014]],Ns=[[0,.051],[.15,.017],[.22,.011],[.345,.024]];function Ne(t,e,n=1){const o=(e%n+n)%n,a=p=>{const[h,f]=t[(p+t.length)%t.length]??[0,0];return[h+n*Math.floor(p/t.length),f]},r=t.findIndex(([p])=>p>o),i=r===-1?t.length-1:r-1,m=p=>(a(p+1)[1]-a(p)[1])/(a(p+1)[0]-a(p)[0]),d=p=>{const[h,f]=[m(p-1),m(p)];return h*f>0?2*h*f/(h+f):0},[c,s]=a(i),[l,u]=a(i+1);return Os(s,u,d(i)*(l-c),d(i+1)*(l-c),(o-c)/(l-c))}function Os(t,e,n,o,a){const r=a*a,i=r*a;return(2*i-3*r+1)*t+(i-2*r+a)*n+(3*r-2*i)*e+(i-r)*o}function tn(t){const e=N(Ne(Is,t));if(t<at)return{ahead:Jt-Lt*t,lift:0,tilt:e};const n=-Lt*(1-at),o=Jt-Lt*at,a=(t-at)/(1-at),r=Jt-o;return{ahead:o+n*a+(10*r-8*n)*a**3+(-15*r+11.5*n)*a**4+(6*r-4.5*n)*a**5,lift:Ne(Fs,t),tilt:e}}const Mo={beside:.092,behind:.018};function Oe(t,{x:e,z:n},o){const a=ke(t)*Mo.beside*st,r=Mo.behind*st;return{x:e+Math.cos(o)*a-Math.sin(o)*r,z:n+Math.sin(o)*a+Math.cos(o)*r,facing:o}}const en=(t,e)=>[Oe(Z,t,e),Oe(lt,t,e)],Us=(t,e)=>({phase:Fe,walking:0,time:0,turning:0,facing:e,course:0,isBackward:!1,feet:en(t,e),ground:[t.height,t.height]});function Cs(t,e,n,o){const a=new Map(t.map(({name:T},R)=>[T,R])),r=T=>{const R=a.get(T);if(R===void 0)throw new Error(`The player's skeleton has no ${T}.`);return R},i=T=>t[r(T)]?.at??[0,0,0];let m=t.map(()=>[]);const d=T=>m[r(T)]??[],c=T=>{const R=t[t[r(T)]?.parent??-1];if(!R)throw new Error(`${T} hangs on nothing.`);return O(d(R.name),z(H(i(T),R.at)))},s=(T,...R)=>{m[r(T)]=O(c(T),...R)},{time:l,turning:u,facing:p}=o,h=j(0,1,o.walking),f=1-h,v=(T,R)=>.6*Math.sin(l*T+R)+.4*Math.sin(l*T*1.73+2*R),w=Math.sin(l*1.9),g=(T=0)=>Math.cos(o.phase*$t-N(T))*h,_=-q(p,n.yaw),{pitch:P}=n,I=T=>{const R=ie=>N(ie)*T,M=Math.sin(l*.55)*f,[,F]=i("hips"),G=U(.0025-6e-4*w,Ne(Ns,o.phase,.5)+.003*v(1.1,3),h),C=.011*Math.cos(2*(o.phase*$t-N(52)))*h,X=h*Math.cos(o.course)*(o.isBackward?-.6:1);m[r("hips")]=O(z([(-.02*g(100)+.007*M)*T,F-G*T,-C*T]),$(-R(7)*g()*Math.cos(o.course)),Q(-R(3.4)*g(75)-R(.8)*M-R(.5)*u*h),B(-R(3)*X));const W=Math.cos(2*(o.phase*$t-N(28)))*h,V=1+.15*v(.7,1);s("spine",$(.3*_+R(5)*g(8)*V),Q(R(2.6)*g(80)+R(.6)*M-R(.7)*u*h),B(.05*P-R(1.2)*X-R(.9)*W)),s("chest",$(.34*_+R(8)*g(20)*V),Q(R(2)*g(95)+R(.5)*M-R(.7)*u*h),B(.07*P+R(.9)*w*U(1,.4,h)-R(1.2)*X-R(1.1)*W));const tt=O($(_),B(P),Q(R(.9)*v(.31,5)-R(.8)*g(110)));s("neck",$(.17*_-R(2)*g(18)),Q(-R(.8)*g(95)),B(.34*P+R(.7)*W));const[et=0,rt=0,mt=0]=c("head").slice(12);return m[r("head")]=O(z([et,rt,mt]),tt),Y(d("head"),H(xs,i("head")))},y=I(0);m=t.map(()=>[]);const L=I(1);for(const T of[Z,lt]){const R=T===Z?"L":"R",M=ke(T),F=(T===Z?1.05:.9)+.14*v(.83,4*T),G=M*g(10)*F*(o.isBackward?.6:1),C=((1+M*Math.cos(o.phase*$t-N(38)))/2)**1.6,X=.12*P;s(`upperArm${R}`,$(M*N(4)*G),B(N(20)*G-N(3)*h+N(.7)*w*f-.8*X),Q(-M*N(18+.8*w))),s(`foreArm${R}`,$(M*N(7)*C*h),B(N(U(9,3+27*C*F,h))),Q(-M*N(6))),s(`hand${R}`,B(N(7)*M*g(65)),Q(-M*N(7)));const W=(o.phase+(T===Z?0:.5))%1,V=tn(W),tt=V.tilt*h,et=i(`foot${R}`),rt=i(`toes${R}`),{foot:mt,lift:ie}=on(o,T),[ze,Ge]=[(mt.x-e.x)/st,(mt.z-e.z)/st],[Xe,$e]=[Math.cos(p),Math.sin(p)],je=-q(p,mt.facing)*f,vn=[U(ze*Xe+Ge*$e,M*Qo+V.ahead*Math.sin(o.course),h),et[1]+U(ie,V.lift,h)+(o.ground[T]-e.height)/st,U(Ge*Xe-ze*$e,et[2]-V.ahead*Math.cos(o.course),h)],We=$(je-M*ws),gn=O(We,B(tt)),Tn=j(at,at+.2,W),Ye=N(vs),Ve=Ye*Math.tanh(Math.max(0,-tt)/Ye)*(1-Tn),Rn=[et[0],0,et[2]+Es],Ke=[rt[0],0,Po],yn=N(9)*Math.sin(Math.PI*J((W-at)/(1-at),0,1))+1e-6,Ut=(tt-Math.hypot(tt,yn))/2,_n=tt-Ut,Sn=H(k(Y(B(Ut+Math.min(Ve,-Ut)),H(rt,Ke)),Y(B(Ut),H(et,rt))),H(et,Ke)),Ze=H(et,Rn),Pn=H(Y(B(_n),Ze),Ze),An=k(vn,Y(We,k(Sn,Pn))),ce=`thigh${R}`,le=`shin${R}`,yt=Y(d("hips"),H(i(ce),i("hips"))),Je=H(i(le),i(ce)),qe=H(et,i(le)),_t=Math.hypot(...Je),he=Math.hypot(...qe),Qe=H(An,yt),ue=_t+he,fe=ue*U(.001,.015,h),to=Math.hypot(...Qe),eo=Math.max(0,to-ue+fe),Ct=eo>0?ue-fe*Math.exp(-eo/fe):to,Dt=gt(Qe),oo=k(yt,D(Dt,Ct)),me=gt(Et(Dt,Y($(je/2),[M*.12,0,-1]))),bn=Et(me,Dt),de=(_t*_t-he*he+Ct*Ct)/(2*Ct),Mn=Math.sqrt(Math.max(0,_t*_t-de*de)),pe=k(yt,k(D(Dt,de),D(bn,Mn)));m[r(ce)]=O(z(yt),Qt(Je,H(pe,yt),me)),m[r(le)]=O(z(pe),Qt(qe,H(oo,pe),me)),m[r(`foot${R}`)]=O(z(oo),gn),s(`toes${R}`,B(Ve))}const x=O(z([e.x,e.height,e.z]),$(-p),te(st,st,st)),E=t.map(({at:T},R)=>O(x,m[R]??[],z(D(T,-1)))),S=T=>E[r(T)]??[],A=["L","R"].flatMap(T=>{const[R]=i(`foot${T}`);return[Y(S(`foot${T}`),[R,0,ps]),Y(S(`toes${T}`),[R,0,Po])]}),b=k(y,D(H(L,y),Ls));return{matrices:E,head:S("head"),soles:A,eye:Y(x,b)}}function on({feet:t,step:e},n){if(e?.side!==n)return{foot:t[n],lift:0};const{from:o,to:a,done:r}=e,i=j(0,1,r);return{foot:{x:U(o.x,a.x,i),z:U(o.z,a.z,i),facing:o.facing+q(o.facing,a.facing)*i},lift:Ms*Math.sin(Math.PI*r)}}function Ds(t,e,n,o,a,r,i){if(i<=0)return t;const[m,d]=[n.x-e.x,n.z-e.z],c=Math.hypot(m,d),s=c>Ts*De*i,l=J(a/i,-bo,bo),u=t.turning+(l-t.turning)*ut(_s,i),p=J(t.walking+(s?gs:-3.4)*i,0,1);let{phase:h,facing:f,course:v,isBackward:w,feet:g,step:_}=t;if(s){const y=Math.atan2(m,-d),L=Math.abs(q(o.yaw,y));(Math.abs(L-Math.PI/2)>.2||t.walking===0)&&(w=L>Math.PI/2+.05);const x=w?y+Math.PI:y,E=J(q(o.yaw,x)*Ss,-Xt,Xt);f+=q(f,o.yaw+E)*ut(Te,i),v+=q(v,q(f,x))*ut(2*Te,i),t.walking===0&&(h=w?0:at),h+=(w?-1:1)*c/(st*Lt)/Math.max(.4,j(0,1,p))}else if(t.walking>0){const y=((w?h-Fe:Fe-h)%.5+.5)%.5;h+=(w?-1:1)*Math.min(y,Rs*i)}if(h=(h%1+1)%1,p>0)g=en(n,f),_=void 0;else{({feet:g,step:_}=Bs(t,n,o,i));const y=g[Z].facing+q(g[Z].facing,g[lt].facing)/2,L=y+Ps*q(y,o.yaw);f+=q(f,L)*ut(Te,i)}f=o.yaw-J(q(f,o.yaw),-1.2*Xt,1.2*Xt);const P={...t,phase:h,walking:p,turning:u,facing:f,course:v,isBackward:w,feet:g,step:_},I=[Z,lt].map(y=>{const L=(h+(y===Z?0:.5))%1,{ahead:x,lift:E}=tn(L),S=x*st,{foot:A}=on(P,y),b=ke(y)*Qo*st,T=G=>{const C=f+v,X=n.x+Math.sin(C)*G+Math.cos(f)*b,W=n.z-Math.cos(C)*G+Math.sin(f)*b;return Wo(r.grounds,U(A.x,X,p),U(A.z,W,p))},R=S+(w?-Ao:Ao),M=E>0?Math.max(T(S),T(R)):T(S),F=ys*i;return t.ground[y]+J(M-t.ground[y],-F,F)});return{...P,time:t.time+i,ground:[I[Z]??0,I[lt]??0]}}function Bs({feet:t,step:e},n,o,a){if(e){const l=e.done+a/bs;return l<1?{feet:t,step:{...e,done:l}}:{feet:e.side===Z?[e.to,t[lt]]:[t[Z],e.to],step:void 0}}const r=[Z,lt].map(l=>q(t[l].facing,o.yaw)),[i=0,m=0]=r,d=Math.abs(q(t[Z].facing,t[lt].facing))>N(8);if(!d&&Math.abs(i)<As)return{feet:t,step:e};const c=i+m>0,s=d?Math.abs(i)>Math.abs(m)?Z:lt:c?lt:Z;return{feet:t,step:{side:s,from:t[s],to:Oe(s,n,o.yaw),done:0}}}const nn=[1,.8,.65,.5],xo=45,ks=21,Hs=.15,zs={step:0,frames:[],isSettled:!1},Gs=({step:t})=>nn[t]??1;function Xs(t,e){const{step:n,isSettled:o}=t;if(o)return t;const a=[...t.frames,e];if(a.length<xo)return{...t,frames:a};const r=a.sort((d,c)=>d-c)[xo>>1]??0;if(r<=ks)return{...t,frames:[]};const i=t.before??r;return n<nn.length-1?{step:n+1,frames:[],before:i,isSettled:o}:{step:r<i*(1-Hs)?n:0,frames:[],before:i,isSettled:!0}}function rn(t,e,n,o){const a=1/Math.tan(t/2);return[a/e,0,0,0,0,a,0,0,0,0,(o+n)/(n-o),-1,0,0,2*o*n/(n-o),0]}function $s(t,e){const n=t.projection.map((o,a)=>[0,5,8,9].includes(a)?o/e:o);return{...t,projection:n}}function js(t,e,n,o){return sn(t,O($(-e),B(n)),o)}function Ws(t,{ahead:e,up:n},o){return sn(t,Yo(Et(e,n),n,D(e,-1)),o)}const sn=(t,e,n)=>({eye:t,view:O(Vo(e),z(D(t,-1))),projection:n});function Re({eye:t,view:e,projection:n},{at:o,normal:a}){const r=On(o,a),i=O(e,r),m=Y(O(i,z(o)),a).map((g,_)=>g-(Y(i,o)[_]??0)),[d,c,s]=m,l=Y(i,o),u=-(d*l[0]+c*l[1]+s*l[2]),p=(Math.sign(d)+(n[8]??0))/(n[0]??1),h=(Math.sign(c)+(n[9]??0))/(n[5]??1),f=(1+(n[10]??0))/(n[14]??1),v=2/(d*p+c*h-s+u*f),w=[...n];return w[2]=d*v,w[6]=c*v,w[10]=s*v+1,w[14]=u*v,{eye:Y(r,t),view:i,projection:w}}function Ys(t,{view:e,projection:n}){const o=O(n,e),a=([s,l,u])=>[0,1,2,3].map(p=>(o[p]??0)*s+(o[p+4]??0)*l+(o[p+8]??0)*u+(o[p+12]??0)),r=t.map(a),i=s=>(s[2]??0)+(s[3]??0),m=r.flatMap((s,l)=>{const u=r[(l+1)%r.length]??s,[p,h]=[i(s),i(u)],f=s.map((v,w)=>v+((u[w]??0)-v)*p/(p-h));return[...p>0?[s]:[],...p>0!=h>0?[f]:[]]});if(m.length===0)return;const d=s=>m.map(l=>(l[s]??0)/(l[3]??1)/2+.5),c={left:Math.max(0,Math.min(...d(0))),right:Math.min(1,Math.max(...d(0))),bottom:Math.max(0,Math.min(...d(1))),top:Math.min(1,Math.max(...d(1)))};return c.left<c.right&&c.bottom<c.top?c:void 0}function it(t,{vertex:e,fragment:n}){const o=t.createProgram(),a=[e,n].map((c,s)=>{const l=t.createShader(s===0?t.VERTEX_SHADER:t.FRAGMENT_SHADER);if(!l)throw new Error("WebGL is gone.");return t.shaderSource(l,c),t.compileShader(l),t.attachShader(o,l),l});if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){const c=[...a.map(s=>t.getShaderInfoLog(s)),t.getProgramInfoLog(o)];throw new Error(`A shader does not work: ${c.filter(Boolean).join(`
`)}`)}for(const c of a)t.deleteShader(c);const r=c=>new Map([[t.SAMPLER_2D,t.TEXTURE_2D],[t.SAMPLER_2D_ARRAY,t.TEXTURE_2D_ARRAY],[t.SAMPLER_CUBE,t.TEXTURE_CUBE_MAP]]).get(c),i=new Map;let m=0;const d=t.getProgramParameter(o,t.ACTIVE_UNIFORMS);t.useProgram(o);for(let c=0;c<d;c++){const s=t.getActiveUniform(o,c),l=s&&t.getUniformLocation(o,s.name);if(!l)continue;const u=r(s.type)!==void 0;u&&t.uniform1i(l,m),i.set(s.name.replace("[0]",""),{location:l,type:s.type,unit:u?m++:-1})}return{use:()=>t.useProgram(o),set(c,s){const l=i.get(c);if(!l)return;const{location:u,type:p}=l,h=typeof s=="object"?s:[Number(s)];p===t.FLOAT?t.uniform1fv(u,h):p===t.FLOAT_VEC2?t.uniform2fv(u,h):p===t.FLOAT_VEC3?t.uniform3fv(u,h):p===t.FLOAT_VEC4?t.uniform4fv(u,h):p===t.FLOAT_MAT3?t.uniformMatrix3fv(u,!1,h):p===t.FLOAT_MAT4?t.uniformMatrix4fv(u,!1,h):t.uniform1i(u,h[0]??0)},read(c,s){const l=i.get(c),u=l&&r(l.type);u&&(t.activeTexture(t.TEXTURE0+l.unit),t.bindTexture(u,s))}}}function vt(t,e,n,o=0,a=t.TRIANGLES){const r=c=>{if(c instanceof Float32Array)return t.FLOAT;if(c instanceof Uint8Array)return t.UNSIGNED_BYTE;if(c instanceof Int8Array)return t.BYTE;if(c instanceof Uint16Array)return t.UNSIGNED_SHORT;if(c instanceof Uint32Array)return t.UNSIGNED_INT;throw new Error("Vertices cannot have these numbers.")},i=t.createVertexArray();t.bindVertexArray(i);const m=new Map;for(const{location:c,size:s,data:l,stride:u=0,offset:p=0,type:h=r(l)}of e){let f=m.get(l);f||(f=t.createBuffer(),m.set(l,f),t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW)),t.bindBuffer(t.ARRAY_BUFFER,f),t.enableVertexAttribArray(c),t.vertexAttribPointer(c,s,h,h!==t.FLOAT,u,p)}n&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n,t.STATIC_DRAW)),t.bindVertexArray(null);const d=n instanceof Uint32Array?t.UNSIGNED_INT:t.UNSIGNED_SHORT;return{draw(c=0,s=n?.length??o){t.bindVertexArray(i),n?t.drawElements(a,s,d,c*n.BYTES_PER_ELEMENT):t.drawArrays(a,c,s)}}}function Vs(t){const e={internal:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE},n={internal:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT},o=t.getExtension("EXT_color_buffer_float")!==null;return{color:e,bright:o?n:e}}function an(t){const e=t.getExtension("EXT_texture_filter_anisotropic");if(!e)return;const n=t.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT);t.texParameterf(t.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(16,n))}function St(t,e){const{internal:n,format:o,type:a,depth:r=!1,mipmaps:i=!1}=e,m=Math.min(e.samples??0,t.getParameter(t.MAX_SAMPLES)),d=t.createTexture(),c=t.createFramebuffer(),s=m>0?t.createFramebuffer():null,l=m>0?t.createRenderbuffer():null,u=r?t.createRenderbuffer():null;t.bindTexture(t.TEXTURE_2D,d),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,i?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),i&&an(t);const p={texture:d,width:0,height:0,begin(){t.bindFramebuffer(t.FRAMEBUFFER,s??c),t.viewport(0,0,p.width,p.height)},end(h=[0,0,p.width,p.height]){s&&(t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,c),t.blitFramebuffer(...h,...h,t.COLOR_BUFFER_BIT,t.NEAREST)),t.bindFramebuffer(t.FRAMEBUFFER,null),i&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.generateMipmap(t.TEXTURE_2D))},resize(h,f){h===p.width&&f===p.height||(p.width=h,p.height=f,t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,n,h,f,0,o,a,null),t.bindFramebuffer(t.FRAMEBUFFER,c),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,d,0),s&&(t.bindFramebuffer(t.FRAMEBUFFER,s),t.bindRenderbuffer(t.RENDERBUFFER,l),t.renderbufferStorageMultisample(t.RENDERBUFFER,m,n,h,f),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,l)),u&&(t.bindRenderbuffer(t.RENDERBUFFER,u),t.renderbufferStorageMultisample(t.RENDERBUFFER,m,t.DEPTH_COMPONENT24,h,f),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,u)),t.bindFramebuffer(t.FRAMEBUFFER,null))}};return p}function cn(t){const e=t.createVertexArray();return n=>{n.use(),t.bindVertexArray(e),t.drawArrays(t.TRIANGLES,0,3)}}const se=`#version 300 es
out vec2 vPlace;
void main() {
  vPlace = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  gl_Position = vec4(vPlace * 2.0 - 1.0, 0.0, 1.0);
}`;function ln(t,e,{isColor:n,repeats:o}){const a=t.createTexture();return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,n?t.SRGB8_ALPHA8:t.RGBA8,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),o||(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),an(t),a}function Lo(t,{internal:e,format:n,type:o},a,r,i){const m=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D_ARRAY,m),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,e,a,r,i.length);for(const[d,c]of i.entries())t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,d,a,r,1,n,o,c);return t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),m}const Ot=`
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
}`,ae=`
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
}`,Ks=`
vec3 unfold(vec2 folded) {
  vec3 direction = vec3(folded, 1.0 - abs(folded.x) - abs(folded.y));
  float back = max(-direction.z, 0.0);
  direction.xy += mix(vec2(back), vec2(-back), greaterThanEqual(direction.xy, vec2(0.0)));
  return normalize(direction);
}`,hn=`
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
}`,Zs=`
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
${Ks}
${hn}
void main() {
  vPosition = uMin + aPlace * uSize;
  vNormal = unfold(aNormal);
  vPicture = uPictureArea.xy + aPicture * uPictureArea.zw;
  vLightPlace = aLight;
  vLight = vLightFrom = vec3(0.0);
  if (uMapped == 0) vLight = lightAt(aLight, vLightFrom);
  gl_Position = uCamera * vec4(vPosition, 1.0);
}`,Js=`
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
${hn}
${Ot}
${ae}

/** How much light of the lamps gets past the person in front of the mirror, seen only there. */
uniform bool uHasPerson;
/** The bottoms of the person's shoes: left heel, left tip, right heel, right tip. */
uniform vec3 uSoles[4];

float distanceToLine(vec3 point, vec3 from, vec3 to) {
  vec3 way = to - from;
  return distance(point, from + way * clamp(dot(point - from, way) / dot(way, way), 0.0, 1.0));
}

/** How many cats dance on the floor. For each of them, where its two paws are, and how large it is. */
uniform highp int uDancers;
uniform vec4 uPaws[2 * MOST_DANCERS];

float lightPastCats(vec3 normal) {
  float light = 1.0;
  for (int i = 0; i < uDancers; i++) {
    vec4 left = uPaws[2 * i], right = uPaws[2 * i + 1];
    vec2 away = vec2(distance(vPosition, left.xyz), distance(vPosition, right.xyz)) / left.w;
    away *= away;
    float paws = 0.4 * (exp(-away.x / 0.0014) + exp(-away.y / 0.0014));
    light *= 1.0 - min(paws + 0.4 * exp(-min(away.x, away.y) / 0.016), 0.85) * max(normal.y, 0.0);
  }
  return light;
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
  light *= lightPastPerson(flat_) * lightPastCats(flat_);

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
}`,un=({strips:t,layers:e,dancers:n},o="")=>{const a=`#version 300 es
#define STRIPS ${t}
#define LAYERS ${e}
#define MOST_DANCERS ${n}${o}`;return{vertex:a+Zs,fragment:a+Js}},qs=t=>un(t),Qs=t=>un(t,`
#define FLOOR`),ta={vertex:`#version 300 es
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
${Ot}
${ae}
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
}`},ea={vertex:`#version 300 es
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
${Ot}
const float HALO = 3.5;
void main() {
  float reach = length(gl_PointCoord * 2.0 - 1.0);
  float halo = 0.002 * pow(max(1.0 - reach, 0.0), 2.5);
  color = finished(vLight * (1.0 - smoothstep(0.55, 1.0, reach * HALO) + halo), vPosition, uEye);
  if (uKeepsBrightness) color.a = 0.0;
}`},fn=`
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
}`,mn=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aJoints;
layout(location = 3) in vec4 aWeights;
uniform mat4 uJoints[JOINT_COUNT];
mat4 skeleton() {
  return aWeights.x * uJoints[int(aJoints.x)] + aWeights.y * uJoints[int(aJoints.y)]
    + aWeights.z * uJoints[int(aJoints.z)] + aWeights.w * uJoints[int(aJoints.w)];
}`,oa=t=>({vertex:`#version 300 es
#define JOINT_COUNT ${t}
precision highp float;
${mn}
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
${Ot}
${ae}
${fn}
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
}`}),Io=t=>({vertex:`#version 300 es
#define JOINT_COUNT ${t}
precision highp float;
${mn}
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
${Ot}
${ae}
${fn}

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
}`}),na={vertex:se,fragment:`#version 300 es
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
}`},ra={vertex:se,fragment:`#version 300 es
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
}`},sa={vertex:se,fragment:`#version 300 es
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
}`},aa={vertex:se,fragment:`#version 300 es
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
}`};function qt(t,e){const{camera:n,width:o,height:a}=e;t.use(),t.set("uCamera",O(n.projection,n.view)),t.set("uEye",n.eye),t.set("uScreen",[o,a]),t.set("uFocalLength",(n.projection[5]??1)/2);const[r,i]=[n.view[4]??0,n.view[5]??1],m=Math.hypot(r,i)||1;t.set("uUpright",[r/m,i/m]),t.set("uExposure",e.exposure),t.set("uKeepsBrightness",e.keepsBrightness??!1),t.set("uPlane",[e.floor??0,+(e.floor!==void 0)]),t.set("uHasPerson",e.soles!==void 0),e.soles&&t.set("uSoles",e.soles.flat()),t.set("uDancers",(e.paws?.length??0)/2),e.paws?.length&&t.set("uPaws",e.paws.flat())}function dn(t,e){const n=t.map(([o,a,r])=>[0,1,2,3].map(i=>(e[i]??0)*o+(e[i+4]??0)*a+(e[i+8]??0)*r+(e[i+12]??0)));return![0,1,2].some(o=>[-1,1].some(a=>n.every(r=>a*(r[o]??0)>(r[3]??0))))}function ye(t,{camera:e,width:n,height:o},a){const r=Ys(t,e);if(r)return[Math.max(0,Math.floor(r.left*n)-a),Math.max(0,Math.floor(r.bottom*o)-a),Math.min(n,Math.ceil(r.right*n)+a),Math.min(o,Math.ceil(r.top*o)+a)]}const ia=t=>t.reduce((e,n)=>e&&n?[Math.min(e[0],n[0]),Math.min(e[1],n[1]),Math.max(e[2],n[2]),Math.max(e[3],n[3])]:e??n,void 0);function Fo(t,e){const[n,o]=[Math.max(t[0],e[0]),Math.max(t[1],e[1])],[a,r]=[Math.min(t[2],e[2]),Math.min(t[3],e[3])];return n<a&&o<r?[n,o,a,r]:void 0}const Ue=["#4D4537","#8C8068","#B5A88B","#D9CCB0","#F2EAD2"],ca=[{tone:1},{color:"#D9A58C",tone:.71},{color:"#4A3022",tone:.155},{color:"#DDD3BD",tone:.8875},{color:"#4C5D78",tone:.25}],He=t=>{const e=n=>{const o=Number.parseInt(t.slice(n,n+2),16)/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return[e(1),e(3),e(5)]},la=Ue.map(He);function No(t){const e=Math.min(1,Math.max(0,t))*(Ue.length-1),n=Math.min(Ue.length-2,Math.floor(e)),[o=[0,0,0],a=[0,0,0]]=la.slice(n,n+2);return o.map((r,i)=>r+((a[i]??0)-r)*(e-n))}function ha({tones:t,dyes:e}){const n=new Uint8Array(4*t.length),o=r=>No(r)[1],a=new Map;for(let r=0;r<t.length;r++){const i=(t[r]??0)/255,m=e[r]??0,d=256*m+(t[r]??0);let c=a.get(d);if(!c){const{color:s,tone:l}=ca[m]??{tone:1},u=s?Math.min(1,o(i)/o(l)):1;c=[...(s?He(s):No(i)).map(Math.sqrt),u].map(p=>Math.round(255*p)),a.set(d,c)}n.set(c,4*r)}return n}const _e=({joints:t,weights:e})=>[{location:2,size:4,data:Float32Array.from(t)},{location:3,size:4,data:e}],Oo=[{length:.068,behind:.0335,width:.0105,tip:.0045,height:.004,color:"#101012"},{length:.095,behind:.0325,width:.0095,tip:.0025,height:.0065,color:"#101012"},{length:.098,behind:.028,width:.0016,tip:.0014,height:.009,color:"#8F8D8A"}],Pt={radius:.0044,height:.011,color:"#C9A55A",corners:16};function ua(t){const e=[],n=[],o=[],a=[],r=[],i=(d,c,s,l)=>{const u=[...He(l).map(f=>Math.round(255*Math.sqrt(f))),255],p=([f,v],w,g)=>(e.push(w,v,f),n.push(...g.map(_=>Math.round(127*_)),0),o.push(s,0,0,0),a.push(...u),e.length/3-1),h=d.map(f=>p(f,c,[1,0,0]));for(let f=2;f<h.length;f++)r.push(h[0]??0,h[f-1]??0,h[f]??0);for(const[f,v]of d.entries()){const w=d[(f+1)%d.length]??v,g=Math.hypot(w[0]-v[0],w[1]-v[1]),_=[0,(w[0]-v[0])/g,(v[1]-w[1])/g],[P,I,y,L]=[p(v,c,_),p(v,c-.0015,_),p(w,c-.0015,_),p(w,c,_)];r.push(P,I,y,P,y,L)}};for(const[d,{length:c,behind:s,width:l,tip:u,height:p,color:h}]of Oo.entries())i([[l/2,-s],[-l/2,-s],[-u/2,c],[u/2,c]],p,d,h);const m=Array.from({length:Pt.corners},(d,c)=>{const s=2*Math.PI*c/Pt.corners;return[-.0044*Math.cos(s),Pt.radius*Math.sin(s)]});return i(m,Pt.height,Oo.length-1,Pt.color),vt(t,[{location:0,size:3,data:Float32Array.from(e)},{location:1,size:4,data:Int8Array.from(n)},{location:2,size:4,data:Float32Array.from(o)},{location:3,size:4,data:Uint8Array.from(o,(d,c)=>c%4===0?255:0)},{location:4,size:4,data:Uint8Array.from(a)}],Uint16Array.from(r))}function fa(t,{player:e,cat:n,dancer:o,coat:a},r){const i=e.parts.map(w=>vt(t,[{location:0,size:3,data:w.positions},{location:1,size:4,data:w.normals},..._e(w),{location:4,size:4,data:ha(w)}],w.corners)),m=ua(t),[d,c,s]=Mt.map(w=>n.parts.find(({name:g})=>g===w));if(!d||!c||!s)throw new Error("The cat's model lacks a position.");const l=Uint8Array.from({length:4*d.tones.length},(w,g)=>[d,c,s][g%4]?.tones[g>>2]??0),u=vt(t,[{location:0,size:3,data:d.positions},{location:1,size:4,data:d.normals},..._e(d),{location:4,size:3,data:c.positions},{location:5,size:4,data:c.normals},{location:6,size:3,data:s.positions},{location:7,size:4,data:s.normals},{location:8,size:4,data:l},{location:9,size:2,data:d.coat}],d.corners),p=vt(t,[{location:0,size:3,data:o.part.positions},{location:1,size:4,data:o.part.normals},..._e(o.part),{location:8,size:1,data:o.part.tones},{location:9,size:2,data:o.part.coat}],o.part.corners),h=ln(t,a,{isColor:!0,repeats:!0}),f={person:it(t,oa(e.joints.length)),cat:it(t,Io(n.joints.length/n.parts.length)),dancer:it(t,Io(o.joints.length))},v=(w,g,_,P)=>{t.enable(t.CULL_FACE),t.frontFace(g.isMirrored?t.CW:t.CCW),qt(w,g),r.use(w,P.room),w.set("uJoints",_.flat()),w.set("uAir",P.light.flat()),w.set("uAirHeights",[P.low,P.high])};return{drawPerson(w,g,_){v(f.person,w,g,_),f.person.set("uRough",.6);for(const P of i)P.draw();t.disable(t.CULL_FACE)},drawCat(w,{matrices:g,shares:_,eyesOpen:P},I){v(f.cat,w,g,I),f.cat.read("uCoat",h),f.cat.set("uShares",_),f.cat.set("uEyesOpen",P),u.draw(),t.disable(t.CULL_FACE)},drawDancer(w,{matrices:g,eyesOpen:_},P){v(f.dancer,w,g,P),f.dancer.read("uCoat",h),f.dancer.set("uShares",[1,0,0]),f.dancer.set("uEyesOpen",_),p.draw(),t.disable(t.CULL_FACE)},drawHands(w,g,_){v(f.person,w,g,_),f.person.set("uRough",.4),m.draw(),t.disable(t.CULL_FACE)}}}const Se=[{ahead:[1,0,0],up:[0,-1,0]},{ahead:[-1,0,0],up:[0,-1,0]},{ahead:[0,1,0],up:[0,0,1]},{ahead:[0,-1,0],up:[0,0,-1]},{ahead:[0,0,1],up:[0,-1,0]},{ahead:[0,0,-1],up:[0,-1,0]}],dt=256,Pe=128,jt=6;function ma(t,e,{internal:n}){const o=(h,f)=>{const v=t.createTexture();return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_CUBE_MAP,v),t.texStorage2D(t.TEXTURE_CUBE_MAP,f,n,h,h),t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAG_FILTER,t.LINEAR),v},a=o(dt,Math.log2(dt)+1),r=e.map(()=>o(Pe,jt)),i=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,dt,dt);const m=t.createFramebuffer(),d=it(t,na),c=cn(t),s=rn(Math.PI/2,1,.05,30),l=({middle:h,right:f,back:v},{ahead:w,up:g})=>{const _=([I,y,L])=>k(k(D(f,I),[0,y,0]),D(v,L)),P=Yo(_(Et(w,g)),_(g),_(D(w,-1)));return O(Vo(P),z(D(h,-1)))},u=(h,f,v,w,g)=>{t.bindFramebuffer(t.FRAMEBUFFER,m),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+f,h,v),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,h===a?i:null),t.viewport(0,0,w,w),g()},p=(h,f,v,w)=>{for(const[g,_]of Se.entries()){const P={eye:h.middle,view:l(h,_),projection:s};u(a,g,0,dt,()=>{t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),w({camera:P,width:dt,height:dt,exposure:1,light:v,keepsBrightness:!0})})}t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_CUBE_MAP,a),t.generateMipmap(t.TEXTURE_CUBE_MAP),t.disable(t.DEPTH_TEST),d.use(),d.read("uRoom",a),d.set("uRoomSize",dt);for(let g=0;g<jt;g++){d.set("uRough",g/(jt-1));for(const[_,{ahead:P,up:I}]of Se.entries())d.set("uSide",[...Et(P,I),...I,...P]),u(f,_,g,Pe>>g,()=>c(d))}t.enable(t.DEPTH_TEST)};return{use(h,f){const v=e[f],w=r[f];if(!v||!w)return;const{right:g,back:_}=v;h.read("uRoom",w),h.set("uToRoom",[g[0],0,_[0],g[1],1,_[1],g[2],0,_[2]]),h.set("uRoomMiddle",v.middle),h.set("uRoomLow",v.low),h.set("uRoomHigh",v.high)},take(h,f){for(const v of r)for(let w=0;w<jt;w++)for(const g of Se.keys())u(v,g,w,Pe>>w,()=>t.clear(t.COLOR_BUFFER_BIT));for(let v=0;v<2;v++)for(const[w,g]of e.entries()){const _=r[w];_&&p(g,_,h,f)}t.bindFramebuffer(t.FRAMEBUFFER,null)}}}const Wt={danceFloor:0,lobby:1,stripItself:5},da=.0012,pa=.25;function pn({danceFloor:t,lobby:e,stripColor:n,stripStep:o}){const a=m=>m?[1,1,1]:[0,0,0],r=D(It[n],Or(o)),i=D(r,da);return[a(t),a(e),[1,1,1],t?D(i,pa):i,i,D(r,1/Math.max(...It[n]))]}const Uo={from:12.6,to:13.8};function Ae({origin:t,right:e,back:n,step:o,count:a,layers:r},i,m){const d=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],c=[ct(d,e)/o[0],d[1]/o[1],ct(d,n)/o[2]].map((l,u)=>J(l,0,(a[u]??1)-1.001)),s=Array(12).fill(0);for(let l=0;l<8;l++){let u=1,p=0,h=1;for(const[f,v]of c.entries()){const w=l>>f&1,g=Math.floor(v);u*=w?v-g:1-v+g,p+=(g+w)*h,h*=a[f]??1}for(const[f,v]of r.entries()){const w=m[f]??[0,0,0];for(let g=0;g<12;g++)s[g]=(s[g]??0)+u*(w[g%3]??0)*(v[12*p+g]??0)}}return s}function En([t,e],n,o){if(!t||!e)throw new Error("The light of a room is missing.");const a=j(Uo.from,Uo.to,n[2]);if(a===0)return Ae(t,n,o);const r=Ae(e,n,o);return a===1?r:Ae(t,n,o).map((i,m)=>i+((r[m]??0)-i)*a)}const Ea=([t=0,e=0,n=0])=>.2126*t+.7152*e+.0722*n;function wa({corner:t,right:e,up:n,bend:o},a){const r=o.length,i=o[0]?.length??0,m=o.flatMap((d,c)=>d.map((s,l)=>{const u=k(k(t,D(e,l/(i-1))),D(n,c/(r-1))),p=o.map(f=>f[l]??0),h=k(Do(e,Co(d,l)*(i-1)),Do(n,Co(p,c)*(r-1)));return{position:k(u,D(a,s)),normal:gt(H(a,h))}}));return{columns:i,rows:r,points:m}}function Co(t,e){const n=Math.min(Math.max(e,1),t.length-2),[o=0,a=0,r=0]=t.slice(n-1);return(r-o)/2+(e-n)*(r-2*a+o)}function Do(t,e){return D(t,e/(t[0]**2+t[1]**2+t[2]**2))}const va=150,ga=.12,Ta=.35,Ra=.01;function ya(t,{school:e,light:n,pictures:o},a){const r=new Map([...o].map(([E,S])=>[E,ln(t,S,{isColor:E!=="plaster-n",repeats:!E.startsWith("mural")})])),i=r.get("plaster-n")??null,m=Lo(t,{internal:t.RGB9_E5,format:t.RGB,type:t.UNSIGNED_INT_5_9_9_9_REV},n.width,n.height,n.layers.map(({picture:E})=>E)),d=Lo(t,{internal:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE},n.width>>1,n.height>>1,n.layers.map(({directions:E})=>E)),c=({surface:E})=>{const S=e.surfaces[E];if(!S)throw new Error("Something in the dance school has no surface.");return S},s=e.batches.filter(E=>c(E).kind!=="mirror").map(E=>({...E,surface:c(E),mesh:_a(t,E),corners:Sa(E)})),l=s.filter(({surface:E})=>E.kind==="plain"||E.kind==="lamp"),u=s.filter(({surface:E})=>E.kind==="floor"),p=s.filter(({surface:E})=>E.kind==="decal"),h=s.filter(({surface:E})=>E.kind==="glass"),f=Pa(e.panes),v=f.map(E=>({...E,mesh:Aa(t,E)})),w=e.surfaces.find(({kind:E})=>E==="mirror")?.color??[1,1,1],g=ba(t,e.strips),_={strips:e.strips.length,layers:n.layers.length,dancers:Be.length},P={school:it(t,qs(_)),floor:it(t,Qs(_)),mirror:it(t,ta),dots:it(t,ea)},I={from:e.strips.flatMap(({from:E})=>E),step:e.strips.flatMap(({step:E})=>E),outward:e.strips.flatMap(({outward:E})=>E),count:e.strips.map(({count:E})=>E)},y=(E,S,A)=>{const b=r.get(S.picture);E.set("uColor",S.color),E.set("uHasPicture",b!==void 0),E.read("uPicture",b??i),E.set("uRough",S.rough),E.set("uClear",S.clear),E.set("uHaze",S.haze),E.set("uGrains",S.grains),E.set("uMetal",S.metal),E.set("uGlow",S.switched?S.glow*A:S.glow),E.set("uSeesLamps",S.seesLamps),E.set("uBump",S.bump),E.set("uRelief",S.relief),E.set("uReliefTile",S.reliefTile),E.set("uIsDecal",S.kind==="decal"),E.set("uHasPlanks",S.picture==="laminate"),E.set("uOpacity",S.kind==="glass"?Ta:1)},L=(E,S,A)=>{const b=O(S.camera.projection,S.camera.view),T=A.filter(({corners:R})=>dn(R,b));if(T.length!==0){qt(E,S),E.read("uLightPicture",m),E.read("uLightDirections",d),E.read("uPlaster",i),E.set("uLight",S.light.slice(0,Wt.stripItself).flat()),E.set("uStripFrom",I.from),E.set("uStripStep",I.step),E.set("uStripOutward",I.outward),E.set("uStripCount",I.count);for(const{room:R,surface:M,mapped:F,min:G,size:C,pictureMin:X,pictureSize:W,mesh:V}of T)a.use(E,R),y(E,M,S.light[R===0?Wt.danceFloor:Wt.lobby]?.[1]??0),E.set("uMapped",F),E.set("uMin",G),E.set("uSize",C),E.set("uPictureArea",[...X,...W]),V.draw()}},x=(E,S,A)=>{const b=P.floor;b.use(),b.set("uHasReflection",A!==void 0),b.read("uReflection",A??i),L(b,E,S)};return{walls:f,floors:u.map(({room:E,min:[S,A,b],size:T})=>({room:E,height:A,corners:[[S,A,b],[S+T[0],A,b],[S+T[0],A,b+T[2]],[S,A,b+T[2]]]})),draw(E){const{floorReflection:S,wallReflection:A}=E,b=({min:T})=>S!==void 0&&Math.abs(T[1]-S.height)<Ra;L(P.school,E,l),E.floor===void 0&&(x(E,u.filter(b),S?.texture),x(E,u.filter(T=>!b(T)))),qt(P.mirror,E),P.mirror.set("uTint",w);for(const[T,{mesh:R,plane:M}]of v.entries()){if(T===E.wall)continue;const F=A?.wall===T;a.use(P.mirror,T),P.mirror.set("uFlatAt",M.at),P.mirror.set("uFlatNormal",M.normal),P.mirror.set("uHasReflection",F),P.mirror.set("uReflectionView",F?A.view:1),P.mirror.read("uReflection",F?A.texture:i),R.draw()}if(t.enable(t.BLEND),t.depthMask(!1),t.blendFunc(t.ONE,t.ONE),E.floor===void 0){const T=E.light[Wt.stripItself]??[0,0,0],R=Math.max(...T);qt(P.dots,E),P.dots.set("uLight",T.map(M=>va*U(M,R,ga))),g.draw()}t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(-2,-2),L(P.school,E,p),t.disable(t.POLYGON_OFFSET_FILL),L(P.school,E,h),t.depthMask(!0),t.disable(t.BLEND)}}}function _a(t,{vertexData:e,corners:n}){const o={data:e,stride:Zo};return vt(t,[{...o,location:0,size:3,type:t.UNSIGNED_SHORT,offset:0},{...o,location:1,size:2,type:t.SHORT,offset:6},{...o,location:2,size:2,type:t.UNSIGNED_SHORT,offset:10},{...o,location:3,size:2,type:t.UNSIGNED_SHORT,offset:14}],n)}function Sa({min:t,size:e}){return Array.from({length:8},(n,o)=>k(t,[o&1?e[0]:0,o&2?e[1]:0,o&4?e[2]:0]))}function Pa(t){const e=[];for(const n of t){const o=gt(Et(n.right,n.up)),a=e.find(({plane:r})=>ct(r.normal,o)>.999&&Math.abs(ct(r.normal,n.corner)-ct(r.normal,r.at))<.05);a?a.panes.push(n):e.push({panes:[n],plane:{at:n.corner,normal:o}})}return e.map(({panes:n,plane:o})=>{const a=gt(n[0]?.right??[1,0,0]),r=n.map(({corner:l})=>l).sort((l,u)=>ct(l,a)-ct(u,a))[0],i=n.map(({corner:l,right:u})=>k(l,u)).sort((l,u)=>ct(u,a)-ct(l,a))[0],m=n[0]?.up??[0,1,0],d=r&&i?[r,i,k(i,m),k(r,m)]:[],c=Math.max(...n.flatMap(({bend:l})=>l.flat())),s=k(o.at,D(o.normal,c));return{panes:n,plane:{at:s,normal:o.normal},corners:d}})}function Aa(t,{panes:e,plane:n}){const o=e.map(c=>wa(c,n.normal));let a=0;const r=o.flatMap(({columns:c,rows:s,points:l})=>{const u=a;return a+=l.length,Array.from({length:(s-1)*(c-1)},(p,h)=>{const f=u+h+Math.floor(h/(c-1));return[0,1,c+1,0,c+1,c].map(v=>f+v)}).flat()}),i=o.flatMap(({points:c})=>c.flatMap(({position:s,normal:l})=>[...s,...l])),m=Float32Array.from(i),d=6*m.BYTES_PER_ELEMENT;return vt(t,[{location:0,size:3,data:m,stride:d},{location:1,size:3,data:m,stride:d,offset:12}],Uint16Array.from(r))}function ba(t,e){const n=e.flatMap(({from:i,step:m,outward:d,count:c})=>Array.from({length:c},(s,l)=>[...k(i,D(m,l)),...d]).flat()),o=Float32Array.from(n),a=6*o.BYTES_PER_ELEMENT;return vt(t,[{location:0,size:3,data:o,stride:a},{location:1,size:3,data:o,stride:a,offset:12}],void 0,o.length/6,t.POINTS)}const Bo=4,ko=.5,Ma=.05,Yt=1.1,xa=6,La=.01;function Ia(t,e){const n=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"high-performance"});if(!n)throw new Error("This computer cannot draw in 3D: WebGL 2 is missing.");const o=n,a=Vs(o),r=ma(o,e.school.rooms,a.bright),i=ya(o,e,r),m=fa(o,e,r),d=cn(o),c={glare:it(o,ra),glow:it(o,sa),final:it(o,aa)},s={mirror:St(o,{...a.color,samples:Bo,depth:!0}),floor:St(o,{...a.bright,depth:!0,mipmaps:!0}),mirrorInFloor:St(o,{...a.bright,depth:!0}),picture:St(o,{...a.color,samples:Bo,depth:!0}),glow:Array.from({length:xa},()=>St(o,a.bright))};o.enable(o.DEPTH_TEST),o.clearColor(0,0,0,0);let l="";const u=()=>o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),p=(y,{person:L,cat:x,dancers:E,clock:S})=>{i.draw(y),S&&m.drawHands(y,S.matrices,S.around);const A=O(y.camera.projection,y.camera.view);for(const b of E??[])dn(b.space,A)&&m.drawDancer(y,b,b.around);y.soles&&(L&&m.drawPerson(y,L.matrices,L.around),x&&m.drawCat(y,x,x.around))},h=([y,L,x,E],S)=>{o.enable(o.SCISSOR_TEST),o.scissor(y,L,x-y,E-L),u(),S(),o.disable(o.SCISSOR_TEST)},{doorway:f}=e.school,v=y=>y[2]<(f[0]?.[2]??0),w=(y,L)=>{const{eye:x}=y.camera;return i.walls.flatMap(({plane:S,corners:A},b)=>{if(ct(H(x,S.at),S.normal)<=0)return[];const T=ye(A,y,L),R=v(x)===v(S.at)?T:ye(f,y,L),M=T&&R&&Fo(T,R);return M?[{wall:b,plane:S,area:M,size:(M[2]-M[0])*(M[3]-M[1])}]:[]}).sort((S,A)=>A.size-S.size)[0]},g=(y,L)=>{const{width:x,height:E}=s.mirror,S=$s(y.camera,Yt),A={...L,camera:S,width:x,height:E},b=w(A,Math.ceil(Ma*E));if(!b)return;const{plane:T,area:R,wall:M}=b,F=y.person?.soles;return s.mirror.begin(),h(R,()=>p({...A,camera:Re(S,T),isMirrored:!0,wall:M,soles:F},y)),s.mirror.end(R),{wall:M,texture:s.mirror.texture,view:Yt}},_=(y,L)=>{const{width:x,height:E}=s.floor,{camera:S}=y,A=i.floors.filter(({room:F})=>F===0===v(S.eye)),b=A[0]?.height,T=ia(A.map(({corners:F})=>ye(F,{...L,width:x,height:E},0)));if(b===void 0||!T)return;const R={...L,camera:Re(S,{at:[0,b,0],normal:[0,1,0]}),width:x,height:E,isMirrored:!0,keepsBrightness:!0,floor:b},M=P(y,R,T);return s.floor.begin(),u(),h(T,()=>p({...R,wallReflection:M},y)),s.floor.end(),{height:b,texture:s.floor.texture}},P=(y,L,x)=>{const E=w(L,0),S=E&&Fo(E.area,x);if(!S)return;const{plane:A,wall:b}=E,{projection:T}=y.camera;return s.mirrorInFloor.begin(),h(S,()=>p({...L,camera:Re({...L.camera,projection:T},A),isMirrored:!1,wall:b},y)),s.mirrorInFloor.end(),{wall:b,texture:s.mirrorInFloor.texture,view:1}},I=()=>{o.disable(o.DEPTH_TEST);const[y,...L]=s.glow;if(!y)return;c.glare.use(),c.glare.read("uPicture",s.picture.texture),c.glare.set("uPixel",[1/s.picture.width,1/s.picture.height]),y.begin(),d(c.glare),c.glow.use(),c.glow.set("uStrength",1),c.glow.set("uUp",!1);let x=y;for(const E of L)c.glow.read("uPicture",x.texture),c.glow.set("uPixel",[1/x.width,1/x.height]),E.begin(),d(c.glow),x=E;c.glow.set("uUp",!0),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE);for(const E of s.glow.slice(0,-1).reverse())c.glow.read("uPicture",x.texture),c.glow.set("uPixel",[1/x.width,1/x.height]),E.begin(),d(c.glow),x=E;o.disable(o.BLEND)};return{resize(y,L){t.width!==y&&(t.width=y),t.height!==L&&(t.height=L),s.mirror.resize(Math.ceil(y*Yt),Math.ceil(L*Yt)),s.picture.resize(y,L);for(const x of[s.floor,s.mirrorInFloor])x.resize(Math.ceil(y*ko),Math.ceil(L*ko));for(const[x,E]of s.glow.entries()){const S=2**(x+1);E.resize(Math.max(1,Math.ceil(y/S)),Math.max(1,Math.ceil(L/S)))}},render(y){const{width:L,height:x}=s.picture,{camera:E,exposure:S,light:A}=y;A.join()!==l&&(l=A.join(),r.take(A,i.draw));const b=y.dancers?.flatMap(F=>F.paws),T={camera:E,width:L,height:x,exposure:S,light:A,paws:b},R=g(y,T),M=_(y,T);s.picture.begin(),u(),p({...T,wallReflection:R,floorReflection:M},y),s.picture.end(),I(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,L,x),c.final.use(),c.final.read("uPicture",s.picture.texture),c.final.read("uGlow",s.glow[0]?.texture??null),c.final.set("uStrength",La),d(c.final),o.enable(o.DEPTH_TEST)},remove(){o.getExtension("WEBGL_lose_context")?.loseContext()}}}const be=2*Math.PI;function Fa(t){const e=t.getSeconds(),n=t.getMinutes()+e/60;return[(t.getHours()%12+n/60)/12*be,n/60*be,e/60*be]}const Na=(t,e)=>Fa(t).map(n=>O(z(e),B(-n))),Oa=62*Math.PI/180,Ua=45*Math.PI/180,Ca=.05,Da=40,Ba=.15,ka=1.75,Ha=[13,17.5,Number.POSITIVE_INFINITY],Ho={danceFloor:{exposure:.72,usual:.8,adapts:.35},lobby:{exposure:2.2,usual:.23,adapts:.25}},At={below:.05,adapts:.7,darkest:2e-4},zo={from:12.5,to:14.6},za=t=>Ha.findIndex(e=>t<e);function Ce(t,[e,n,o],a,r=ka){const[i,m]=[n+Ba,n+r],d=c=>En(t,[e,c,o],a);return{room:za(o),low:i,high:m,light:[d(i),d((i+m)/2),d(m)]}}function wn(t,e,n){const o=pn({...n,stripStep:Rt.usual}),a=En(t,e,o),r=Math.max(At.below,Ea(a)),i=({exposure:s,usual:l,adapts:u})=>s*(l/r)**u,m=j(zo.from,zo.to,e[2]),d=J(Math.max(...a.slice(0,3)),At.darkest,At.below);return(At.below/d)**At.adapts*i(Ho.danceFloor)**(1-m)*i(Ho.lobby)**m}const Ga=.55,Go={every:3.1,time:.2};function Xa({joints:t},e,n,o,a){const{x:r,z:i,size:m,delay:d}=e,{matrices:c,soles:s}=Rr(t,ds(ms(n,d)),os(e));return{matrices:c,space:ns(e),paws:s.map(l=>[...l,m]),eyesOpen:1-Kt(n,Go.every,Go.time,10*i),around:Ce(o,[r,0,i],a,Ga*m)}}function $a({school:t,light:{probes:e},player:{joints:n},cat:o,dancer:a},{player:r,view:i,aim:m,gait:d,cat:c,dance:s,switches:l},{aspect:u,exposure:p,time:h}){const f=Cs(n,r,i,d),v=Math.max(Oa,2*Math.atan(Math.tan(Ua/2)/u)),w=rn(v,u,Ca,Da),g=m?Ws(f.eye,m,w):js(f.eye,i.yaw,i.pitch,w),_=pn(l),P=Ce(e,[r.x,r.height,r.z],_),[I,y,L]=t.clock,x=Ce(e,[I+.1,y,L],_);return{camera:g,exposure:p??wn(e,f.eye,l),light:_,person:{matrices:f.matrices,soles:f.soles,around:P},cat:{...es(c,o.joints,f.head,i.pitch,d),shares:c.shares,around:P},dancers:l.dancers?Be.map(E=>Xa(a,E,s,e,_)):void 0,clock:{matrices:Na(h,t.clock),around:x}}}const Vt=56,Xo=.15;function ja(t,e,n,o){const a={forward:0,right:0};let r=a,i,m;const d=(s,l)=>{e.style.setProperty("--right",`${s*Vt}px`),e.style.setProperty("--down",`${l*Vt}px`)};t.addEventListener("pointerdown",({pointerType:s,pointerId:l,clientX:u,clientY:p})=>{if(s!=="touch")return;const{left:h,top:f,width:v}=t.getBoundingClientRect();if(u-h>v/2){m??={finger:l,x:u,y:p};return}i||(i={finger:l,x:u,y:p},e.style.left=`${u-h}px`,e.style.top=`${p-f}px`,e.dataset.held="true",d(0,0))},{signal:o}),t.addEventListener("pointermove",({pointerId:s,clientX:l,clientY:u})=>{if(s===m?.finger&&(n(l-m.x,u-m.y),m={...m,x:l,y:u}),s!==i?.finger)return;const[p,h]=[(l-i.x)/Vt,(u-i.y)/Vt],f=Math.hypot(p,h),v=1/Math.max(1,f);d(p*v,h*v);const w=J((f-Xo)/(1-Xo),0,1)/(f||1);r={forward:-h*w,right:p*w}},{signal:o});const c=({pointerId:s})=>{s===m?.finger&&(m=void 0),s===i?.finger&&(i=void 0,r=a,delete e.dataset.held)};return t.addEventListener("pointerup",c,{signal:o}),t.addEventListener("pointercancel",c,{signal:o}),()=>r}const Wa=.05,Ya=2,Va=37e5,$o={darker:1.4,brighter:4},jo=2.7,Ka=30,Za=300,Ja={Digit1:"danceFloor",Digit2:"lobby",Digit3:"dancers",KeyE:"stripColor",BracketLeft:"stripDarker",BracketRight:"stripBrighter",KeyC:"cat"},qa=["stripDarker","stripBrighter"],Qa={x:2.7,z:8.9,yaw:-.5,pitch:-.03};async function ti(t){try{await t.requestPointerLock()}catch{}}function ei({school:t}){const{x:e,z:n,yaw:o,pitch:a}=Qa,r={x:e,z:n,height:Wo(t.grounds,e,n),speedX:0,speedZ:0};return{player:r,view:{yaw:o,pitch:a},gait:Us(r,o),cat:qr,dance:0,switches:{danceFloor:!0,lobby:!0,dancers:!0,stripColor:"violet",stripStep:Rt.usual}}}function oi(t,e,n,{isPaused:o,onMotion:a,onSwitches:r}){const i=Ia(t,n),{school:m,light:d}=n,c=new AbortController,{signal:s}=c,l=new Set;let u=ei(n),p={x:0,y:0};const h=ja(t,e,(T,R)=>{p={x:p.x+jo*T,y:p.y+jo*R}},s),f=Ko(),v=f?Un(t,a,s):()=>{};f&&Cn(s);let w,g=zs,_,P=performance.now(),I=0;const y=(T,R)=>Number(l.has(T))-Number(l.has(R)),L=T=>{if(o())return;if(T==="cat"){u={...u,cat:Qr(u.cat)};return}const{danceFloor:R,lobby:M,dancers:F,stripColor:G,stripStep:C}=u.switches,X={danceFloor:{danceFloor:!R},lobby:{lobby:!M},dancers:{dancers:!F},stripColor:{stripColor:Fr(G)},stripDarker:{stripStep:Eo(C,-1)},stripBrighter:{stripStep:Eo(C,1)}},W={...u.switches,...X[T]};u={...u,switches:W,dance:W.dancers&&!F?0:u.dance},r(W)},x=T=>{const R=p.x*so,M=v();if(!M)return{view:kn(u.view,R,-p.y*so)};const{angle:F}=screen.orientation,{aim:G,north:C}=w??{aim:M,north:u.view.yaw-ao(io(M,F)).yaw};w={aim:Hn(G,M,ut(Ka,T)),north:C+R};const X=zn(io(w.aim,F),w.north);return{view:ao(X),aim:X}},E=T=>{const R=h(),M={forward:y("KeyW","KeyS")+R.forward,right:y("KeyD","KeyA")+R.right},{view:F,aim:G}=x(T),C=q(u.view.yaw,F.yaw),X=u.switches.dancers?Dn(ss,u.player):[],W={...m,solids:[...m.solids,...X]},V=Bn(u.player,M,F.yaw,W,T),tt=Ds(u.gait,u.player,V,F,C,m,T),et=ts(u.cat,V,F,C,tt.turning,T),rt=u.dance+T;u={...u,player:V,view:F,aim:G,gait:tt,cat:et,dance:rt}},S=T=>{const R=T-P,M=Math.min(R/1e3,Wa);if(P=T,f&&R<Za){const{step:X}=g;g=Xs(g,R),g.step!==X&&A()}o()||E(M),p={x:0,y:0};const F=$a(n,u,{aspect:t.width/t.height,exposure:_,time:new Date}),G=wn(d.probes,F.camera.eye,u.switches),C=G>F.exposure?$o.darker:$o.brighter;_=F.exposure*(G/F.exposure)**ut(C,M),i.render(F),I=requestAnimationFrame(S)},A=()=>{const T=Math.min(window.devicePixelRatio,Ya),[R,M]=[t.clientWidth*T,t.clientHeight*T],F=Gs(g)*Math.min(1,Math.sqrt(Va/Math.max(1,R*M)));i.resize(Math.max(1,Math.round(R*F)),Math.max(1,Math.round(M*F)))};A();const b=new ResizeObserver(A);return b.observe(t),t.addEventListener("click",({pointerType:T})=>{T!=="touch"&&ti(t)},{signal:s}),document.addEventListener("mousemove",({movementX:T,movementY:R})=>{document.pointerLockElement===t&&(p={x:p.x+T,y:p.y+R})},{signal:s}),window.addEventListener("keydown",({code:T,repeat:R})=>{l.add(T);const M=Ja[T];M&&(!R||qa.includes(M))&&L(M)},{signal:s}),window.addEventListener("keyup",({code:T})=>l.delete(T),{signal:s}),window.addEventListener("blur",()=>l.clear(),{signal:s}),r(u.switches),I=requestAnimationFrame(S),{act:L,end(){c.abort(),b.disconnect(),cancelAnimationFrame(I),document.pointerLockElement===t&&document.exitPointerLock(),i.remove()}}}function ri({paused:t,label:e,onMotion:n,onTouch:o}){const a=ht.useRef(null),r=ht.useRef(null),i=ht.useRef(t);i.current=t;const m=ht.useRef(n);m.current=n;const[d,c]=ht.useState(!1),s=ht.useRef(void 0),[l,u]=ht.useState(),[p,h]=ht.useState();if(p)throw p;return ht.useEffect(()=>{const[f,v]=[a.current,r.current];if(!f||!v)return;const w=new AbortController;return Ir(w.signal).then(g=>{if(w.signal.aborted)return;const _=oi(f,v,g,{isPaused:()=>i.current,onMotion:P=>m.current(P),onSwitches:u});w.signal.addEventListener("abort",_.end),s.current=_.act,c(!0)}).catch(g=>{w.signal.aborted||h(g)}),()=>w.abort()},[]),K.jsxs(K.Fragment,{children:[K.jsx("canvas",{ref:a,className:Dr,"data-ready":d,role:"img","aria-label":e,onTouchStart:d?o:void 0}),K.jsx("div",{ref:r,className:Br}),l&&Ko()&&K.jsx(Cr,{switches:l,act:f=>s.current?.(f)})]})}export{ri as World3D};
