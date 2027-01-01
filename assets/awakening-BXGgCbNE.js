var q=Object.defineProperty;var D=(a,o,t)=>o in a?q(a,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[o]=t;var w=(a,o,t)=>D(a,typeof o!="symbol"?o+"":o,t);import{B as F,F as z,d as K,M as N}from"./three-BEmFrNu2.js";import{F as S}from"./field-jGeb2a8l.js";import{w as _}from"./optics-Do5rthWM.js";import{i as B}from"./ink-CA2BgJmN.js";import"./Museum-BPfblZbb.js";import"./index-CFIlgG70.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-GOPfVuUR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D0FU5uqu.js";import"./ProofRedraw-DtKgzPQi.js";import"./stage-ZeIMR09y.js";import"./spark-CUIfvYfU.js";import"./heat-D0didjbR.js";import"./leaf-D_eMu1H4.js";const L=-2.25,C=-1.65,M=.54;function E(a,o,t=!1){a.position.z=L,o.position.z=C-L,o.userData.boundToSurface=t,t&&(a.userData.handoffReach=o.position.z+M),a.add(o)}const P=`
float bell(float a,float w){float v=a/w;return exp2(-v*v);}
struct Life {
 float full;float high;float kick;float open;float force;float shock;
 float drift;float weight;float y;float size;float turn;
};
float releaseTime(float full,float high){return .958+.267*full+.18*high;}
float breath(float t){return .5-.5*cos(t*1.184+.21*sin(t*.81));}
Life pulse(float t,float tier){
 Life b;
 b.full=step(2.5,tier); b.high=step(3.5,tier);
 float hit=.34+.08*b.full;
 float tau=t-releaseTime(b.full,b.high);
 float age=max(0.,tau-.42);
 b.weight=pow(clamp(t/hit,0.,1.),2.);
 b.kick=smoothstep(hit+.01,hit+.39+.17*b.full,t);
 b.shock=bell(tau,tau<0.?.115:.268);
 b.drift=smoothstep(.1,1.8,age)*breath(age)*b.full;
 float first=smoothstep(-.38,-.086,tau);
 float lift=smoothstep(-.175,.091,tau);
 float settle=smoothstep(.112,.91,tau);
 float spread=.36+.31*b.full+.285*b.high;
 b.open=spread*(.158*first+.842*lift-.29*settle+.13*b.drift);
 b.force=b.shock*(.43+.29*b.full+.28*b.high)+.14*b.drift;
 float slack=max(0.,t-hit);
 b.y=.862+.169*(1.-b.weight)+.009*sin(slack*27.)*exp(-slack*13.)
   -.0035*b.kick+.024*smoothstep(-.31,.13,tau)+.006*bell(tau-.143,.17)
   +.005*b.drift;
 b.size=.044+.008*b.full+.004*b.high;
 b.turn=.08*b.weight+.27*b.kick+.42*lift+.08*t+.074*sin(1.184*age);
 return b;
}`,V=`
 float k=piece.x;
 mat3 orb=rx(-.28+.053*sin(t*.83))*ry(.31+.1*cos(t*.71))*rz(b.turn);
 vec3 body,n;
 if(k<5.5){
   // Pivot in the plate's own frame. Keep a curved, coherent outer silhouette
   // instead of flexing each panel at its own random frequency.
   float a=piece.y;
   mat3 flex=rz(a)*ry(b.open*.29)*rz(-a);
   mat3 rot=orb*flex;
   vec3 pivot=vec3(0.,0.,-.21);
   vec3 radial=orb*vec3(cos(a),sin(a),0.);
   vec3 q=rot*(position-pivot)+orb*pivot;
   body=(q+radial*b.open*vec3(1.29,.40,.47))*b.size;
   n=rot*normal;
 }else if(k<6.5){
   body=b.size*(.51+.074*b.force+.019*b.drift)*(orb*position);
   n=orb*normal;
 }else if(k>47.5){
   body=vec3(.173*position.x,.107*position.y,.096);
   n=vec3(0.,0.,1.);
 }else{
   // Four small metal beads only in the highest tier. Their tilted orbit
   // passes behind the plates and catches the same specular highlight.
   float a=piece.y*.656+.39*t+.63*b.open;
   float awake=smoothstep(.48,.69,b.open)*b.high*step(k,26.5);
   float radius=(.0026+.002*piece.z)*awake;
   body=vec3(.137*cos(a),.036*sin(a)+.014*cos(a),.083*sin(a))*min(1.,1.7*b.open)+position*radius;
   n=normal;
 }
 body.y+=b.y;`,U=`
vec3 reflector(vec3 air,vec2 p,Life b,float t,float age){
 float x=p.x,y=p.y;
 float live=.21+.31*b.full+.48*b.high;
 float farEdge=.222+.006*x;
 float depth=farEdge-y;
 float inv=1./(.69+max(depth,0.)*2.64);
 vec2 st=vec2(x,(depth-.058)*3.16)*inv;
 float r=length(st);
 float rad=max(.001,r);
 vec2 axis=st/rad;
 vec4 grain=dTap(st*vec2(6.7,16.)+vec2(-.15*t,.23*t));
 vec4 fleck=dTap(st*vec2(20.,51.)+vec2(grain.y*.69,.27*t));
 vec4 hair=dTap(st*vec2(52.,123.)+.48*fleck.zw+vec2(.19*t,-.16*t));
 float grainTilt=.013*(grain.r-.5)+.004*(fleck.a-.5);
 float range=r+grainTilt+.003*axis.x;
 float trail=age-.37-1.95*range;
 float fore=bell(trail,.105)+.24*bell(trail-.207,.106);
 float after=bell(trail-.45-.26*range,.176);
 float crest=bell(trail,.06)-.69*bell(trail-.098,.073)+.35*bell(trail-.205,.081);
 float push=.71*live;
 float flux=(fore+b.high*.5*after)*push;
 float crosswind=.5+.5*sin(2.36*t-41.*r+3.4*grain.b);
 float detail=(.20+.34*grain.g+.33*fleck.g+.18*hair.w);
 float rings=sin(80.*range-3.7*t+.43*grain.w);
 float slope=(.006*rings+.008*crosswind+.024*(grain.y-.5)+.008*(fleck.g-.5))*(.31+.55*b.full+.27*b.high);
 slope+=push*(.122*crest+.057*after*b.high*sin(trail*18.));
 vec2 normal=slope*axis+vec2(.009*(fleck.r-.5),.014*(hair.w-.5));
 // Broad sky, two banks of cool metal and a narrow broken image of the core.
 vec3 argent=vec3(.84,.941,1.04), night=vec3(.064,.112,.178);
 vec3 bone=mix(argent,pearl,smoothstep(.06,.66,b.open));
 float lateral=x+.46*normal.x+.028*(grain.x-.5)+.023*(fleck.y-.5);
 float bridge=bell(lateral,.036+.27*max(0.,.17-y));
 float reflection=bell(lateral+.023*(hair.x-.5),.018+.035*grain.w);
 float focus=bell(r,.085);
 float reflectionAge=bell(age-.38,.235)*live;
 float steady=(.085+.55*b.open+.20*b.drift);
 float hot=.096*flux+.63*reflectionAge+.035*b.shock;
 float spread=(.31*b.full+.25*b.high)*steady+.13+.86*hot;
 vec3 ground=vec3(.008,.016,.029)+night*(.16+bell(depth,.125)*(.32+.39*grain.a));
 float polish=depth+.71*normal.y+.02*(fleck.x-.5);
 float brushed=.30+.52*grain.b+.29*fleck.z;
 float banks=bell(abs(lateral)-.18,.07);
 float sidelight=.13+(.18+.3*flux)*banks;
 ground+=argent*bell(polish-.043,.023)*sidelight*brushed;
 ground+=night*bell(polish-.103,.072)*(.54+.48*flux);
 ground+=argent*bridge*spread*(.16+.32*grain.a)*bell(depth-.07,.126);
 float cut=(.52+.28*fleck.g+.32*hair.r)*bell(normal.y+.058*(fleck.x-.5),.012);
 float sparkle=smoothstep(.34,.77,detail+.22*hair.z-.155);
 ground+=mix(argent,bone,.94)*reflection*cut*(.14+1.59*spread)*(.18+.93*sparkle);
 ground+=bone*focus*(.14+.61*hot)*brushed;
 // Brushed silver has a fixed cutting direction with changing illumination.
 vec2 brushUv=vec2(st.x*5.8,(st.y+.027*st.x)*148.);
 vec4 lines=dTap(brushUv);
 float striation=.6+.6*lines.r+.21*lines.w;
 float angle=.28*sin(1.41*t)+.17*b.open;
 vec2 light=vec2(sin(angle),cos(angle));
 float facing=dot(axis,light);
 float spec=bell(facing+.34*normal.x,.285);
 float key=bell(facing-.038,.072)*(.15+.86*lines.b);
 float dark=bell(facing+.32,.184);
 float fall=bell(r,.364)*(1.-bell(r,.039));
 vec3 blade=argent*(.19*spec+.17*key)*striation;
 ground*=1.-.27*fall*dark;
 ground+=blade*fall*(.35+.67*steady+1.36*flux);
 float hotBand=bell(lateral-.016*normal.x,.007+.009*grain.w);
 ground+=bone*hotBand*spread*cut*striation*(.14+1.18*lines.a);
 float bounce=bell(abs(lateral)-.19,.031)*bell(depth-.035,.081);
 ground+=mix(argent,bone,.7)*striation*bounce*(.05+.11*b.open+.64*flux)*(.36+.8*cut);
 float rim=bell(trail,.022+.011*grain.a)+.36*bell(trail-.175,.016)*b.full;
 float arc=.18+.68*abs(axis.y)+.45*grain.x;
 ground+=mix(argent,bone,.65)*rim*arc*push*(.18+1.17*sparkle)*brushed*striation;
 ground+=mix(argent,bone,.48)*flux*(.047+.43*cut+.16*abs(axis.x)*brushed)*(.43+.59*sparkle);
 ground+=argent*(.13+.89*flux+.17*b.high)*sparkle*smoothstep(.78,.94,hair.r)*cut;
 ground+=argent*(.11+.33*flux)*bell(polish-.014,.005)*(.26+.55*grain.y);
 ground*=(.29+.71*smoothstep(-.017,.143,y))*(.57+.24*b.full+.14*b.high);
 vec3 glow=argent*bell(depth-.026,.072)*(.026+.076*flux+bridge*(.05+.16*hot));
 glow+=bone*bell(depth-.044,.067)*bell(x,.102)*(.09*b.open+.3*reflectionAge);
 // The visible horizon is oblique. Keep the true penumbra intact, then
 // bring both its value and derivative to zero before the early-out.
 float support=smoothstep(-.153,-.036,depth);
 return mix(air,ground,smoothstep(-.041,.034,depth))+glow*support;
}`,H=`
${_}
${B}
${P}
const vec3 gold=vec3(1.14,.576,.194),pearl=vec3(1.12,.935,.644),cold=vec3(.40,.643,.923);
${U}
vec3 renderScene(vec2 uv){
 float t=uAge,x=(uv.x-.5)*uAspect,y=uv.y;
 Life b=pulse(t,uTier);
 float age=t-releaseTime(b.full,b.high);
 vec2 q=vec2(x,y-b.y);
 float d=length(q);
 vec2 axis=q/max(.0001,d);
 float turn=b.turn-.1;
 vec2 a=vec2(cos(turn),sin(turn)),z=vec2(dot(axis,a),dot(axis,vec2(-a.y,a.x)));
 // Shadow and penumbra from opposite gaps in the moving shell.
 float slit=z.y*(4.*z.y*z.y-3.);
 float ripple=dTap(z*23.+t*.033).g;
 float fan=bell(slit,.21+.11*b.open);
 float glint=bell(slit-.13,.043+.022*b.force);
 float spokes=(.23+.77*ripple)*fan+.29*glint;
 vec4 sky=inkCloud(vec2(x*7.3+t*.031,y*4.7-.061*t)+uSeed*14.);
 float haze=.21+.88*sky.y+.52*sky.z;
 float transit=bell(age-.53*d,.143+.116*d)*b.full*smoothstep(.22,.52,b.open);
 float quiet=.2+.25*b.full+.55*b.high;
 float aperture=smoothstep(.02,.59,b.open);
 float light=aperture*(.28+.097*b.drift)+.79*transit;
 vec3 c=vec3(.015,.023,.052)+vec3(.033,.072,.116)*haze*haze*(.32+.68*bell(x,.19));
 c+=cold*bell(d,.262)*(.077+.089*b.open)*haze;
 c+=cold*bell(d-.094,.052)*(.12+.059*b.kick)*haze;
 c+=gold*(.11*b.kick+.27*b.open+.36*b.force)*bell(d,.10);
 c+=pearl*bell(d,.077)*(.20*b.kick+.32*b.open+.69*b.force);
 c+=mix(cold,pearl,fan)*smoothstep(.03,.145,d)*(.086+.97*spokes)*bell(d,.24+.12*transit)*light*haze;
 // Grazing light on either side follows the exposure of the core.
 float span=.226+.032*sin(3.7*y+.51*t)+.019*(sky.g-.5);
 float bank=abs(x)-span;
 float edge=bell(bank,.065)*(.24+.76*sky.b)+.21*bell(bank,.014);
 c+=mix(cold,pearl,.74*transit)*edge*quiet*(.16*b.open+.47*transit)*haze;
 c*=.55+.27*b.full+.18*b.high;
 // Do not clip the tail of the two Gaussian highlights above the plane.
 if(y<.376+.006*x)c=reflector(c,vec2(x,y),b,t,age);
 return c;
}`,T=Math.PI,I=T*2;function O(a,o=20){const t=[],s=[],c=[],f=[],m=[],v=[];let x=f;const p=[[.015,.78,-1],[.004,.805,-.7],[0,.91,-.5],[.009,.966,-.19],[.029,.993,.07]];for(let e=0;e<=16;e++)p.push([.052+.896*e/16,1,1]);for(const e of p.slice(0,5).reverse())p.push([1-e[0],e[1],e[2]]);for(let e=0;e<=9;e++)p.push([.985-.97*e/9,.78,-1]);function y(e,i,d){const b=t.length/3;for(let n=0;n<=i;n++)for(let l=0;l<=e;l++)if(d(l/e,n/i,l),l<e&&n<i){const r=b+n*(e+1)+l,u=r+e+1;x.push(r,u,r+1,r+1,u,u+1)}}for(let e=0;e<6;e++){const i=.5*(a(e,1.18)+a(e+1,1.18));y(p.length-1,35,(d,b,n)=>{const l=.008+(T-.016)*b,[r=0,u=1,$=1]=p[n],g=a(e,l)*(1-r)+a(e+1,l)*r,k=u*(1-.017*Math.sin(2.6*l+g*2)+.014*Math.cos(3*g-l)*Math.sin(l));t.push(k*Math.cos(g)*Math.sin(l),k*Math.sin(g)*Math.sin(l),k*Math.cos(l)),s.push(e,i,$),c.push(r,b)})}for(let e=0;e<=o;e++){const i=e===0?0:e+16;x=i===0?f:i<=20?m:v;const d=i*2.39996323;y(i?9:40,i?6:22,(b,n)=>{const l=T*n,r=I*b;t.push(Math.cos(r)*Math.sin(l),Math.sin(r)*Math.sin(l),Math.cos(l)),s.push(i?6+i:6,d,i?Math.sin(2.31*i)*.5+.5:1),c.push(b,n)})}x=f,y(1,1,(e,i)=>{t.push(1-2*e,2*i-1,0),s.push(48,0,0),c.push(e,i)});const h=new F;h.setIndex(v.concat(m,f)),h.setAttribute("position",new z(t,3)),h.setAttribute("uv",new z(c,2)),h.setAttribute("piece",new z(s,3)),h.computeVertexNormals();const A=h.getAttribute("normal");for(let e=0;e<A.count;e++)s[3*e]>=6&&A.setXYZ(e,t[e*3],t[e*3+1],t[e*3+2]);return{geo:h,starts:[0,h.index.count,v.length+m.length,v.length,0]}}const Z=Math.PI*2,G=[0,.146,.363,.491,.678,.807,1];function j(a,o){return Z*G[a]-1.15+.64*Math.sin(o*1.23-.82)+.176*Math.sin(o*2.8+a%6*3.1)+.054*Math.sin(o*4.8+a%6*1.33)}function X(){return O(j)}const Y=`mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}`,J=` if(vKind.x>47.5){
   vec2 p=vP.xy;
   float len=length(p);
   float flare=lobe(len*21.)+.48*lobe(len*34.);
   float axis=p.y+.034*p.x;
   float diffraction=lobe(axis*530.)*lobe(p.x*12.)+.52*lobe(p.x*558.)*lobe(p.y*34.);
   float lens=(.38+.37*op+.3*heat)*flare+.58*diffraction;
   float amp=op*(.112+.048*vLife.w+.43*heat)*(.96+.04*sin(4.21*t));
   gl_FragColor=vec4(mix(vec3(1.,.58,.18),vec3(1.,.98,.83),lobe(len*29.)),clamp(lens*amp*fade,0.,.93));
   return;
 }else if(vKind.x<5.5){
   vec2 face=vTex;
   float edge=min(face.x,1.-face.x);
   vec4 brush=texture2D(uNoise,face*vec2(.16,2.45));
   vec4 stain=texture2D(uNoise,face*vec2(.079,.16));
   vec4 pit=texture2D(uNoise,face*vec2(.43,.91)+stain.xy*.017);
   float stroke=.064*(brush.r-.5)+.029*(stain.x-.5)+.027*(pit.g-.5);
   float grain=.65+.24*brush.z+.24*pit.b;
   float width=max(.002,fwidth(edge));
   float inlay=lobe((edge-.113)/(.009+.39*width));
   float lip=lobe((edge-.052)/(.022+.29*width));
   float line=lip+.7*inlay;
   float bronze=clamp(line+.46*step(vKind.z,.22),0.,1.);
   vec3 metal=mix(vec3(.69,.84,.967),vec3(1.,.526,.161),bronze);
   n=normalize(n+vec3(stroke,-stroke*.71,.011*brush.g));
   vec3 r=reflect(-view,n);
   c=vault(r,.012+.046*stain.z)*metal*grain;
   float sky=.74+.25*n.y;
   float inner=1.-smoothstep(-.88,.11,vKind.z);
   c*=sky*(1.-.58*inner)*(.67+.28*grain);
   float curve=.19+.038*sin(6.28*face.y);
   float seam=lobe((edge-curve)/(.005+.58*width));
   c+=vec3(.83,.6,.38)*(.34*seam+.41*line);

   float run=abs(vLocal.z-.16);
   float sweep=lobe((vLife.z*1.54-run-.18)*6.)*smoothstep(.0,.2,vLife.z);
   float wake=smoothstep(-.03,.52,vLife.z-.56*run+.14*heat);
   float beam=max(0.,dot(-normalize(vP+vec3(.00001)),n));
   vec3 reflected=mix(vec3(.43,.14,.047),ivory,beam*beam*beam);
   c+=reflected*(.365+.73*heat+.12*op)*wake*(inner*.3+beam*.86)*(.56+.41*stain.r);
   c+=ivory*lobe((beam-.62)*16.)*inner*.32;
   c+=ivory*(wake*(.17+.54*heat)*lip+sweep*(.78*lip+.38*inlay));
   c+=vec3(.49,.61,.77)*side*side*side*.56;
 }else if(vKind.x<6.5){
   // An illuminated inner sphere under a cool, specular skin.
   vec3 r=reflect(-view,n);
   float rim=lobe((side-.63)*9.);
   float fil=lobe((n.y-.36*n.x+.29)*7.);
   float hot=lobe(length(n.xy+vec2(.19,-.24))*1.45);
   vec3 caustic=mix(vec3(.88,.37,.062),vec3(1.06,.86,.48),hot);
   c=caustic*(.57+1.05*hot+.84*heat)+ivory*(.36*rim+.22*fil);
   c+=vault(r,.034)*(.19+.68*side);
   c+=vec3(1.,.99,.88)*lobe(length(n.xy+vec2(.25,-.4))*6.1)*2.3;
  }else{
   c=vault(reflect(-view,n),.012)*.91+amber*(.14+.62*heat)*side;
 }`,Q=`float lobe(float v){return exp2(-v*v);}
vec3 rollOff(vec3 c){
 float m=max(c.r,max(c.g,c.b)),a=max(0.,m-.7);
 return c*(1.-a*a/((.30+a)*max(.001,m)));
}
vec3 vault(vec3 r,float rough){
 float day=r.y+.2*r.x-.135*r.z;
 float warm=day+.21*sin(3.2*r.x+1.56*r.z);
 float rim=lobe((day-.34)/(rough+.049));
 vec3 cool=vec3(.61,.809,1.05),gold=vec3(1.,.565,.217);
 vec3 c=vec3(.023,.036,.068)+cool*(.142+.18*r.y);
 c+=cool*(.36*lobe((day-.61)*3.3)+1.66*rim+.48*lobe((day-.6)*23.));
 c+=gold*(.49*lobe((warm+.58)*5.8)+1.32*lobe((warm+.49)*27.));
 c+=vec3(1.,.98,.83)*lobe((r.x+.62+.24*r.z)*12.)*smoothstep(-.37,.54,r.y)*1.57;
 c+=cool*.81*lobe((r.x-.72+.28*r.y)*12.)*smoothstep(.04,.68,r.z);
 return c;
}`,R=`
precision highp float;
uniform float uAspect,uAge,uTier,uReveal,uHandoff;
uniform sampler2D uNoise;
varying vec3 vN,vP,vLocal;
varying vec2 vTex;
varying vec3 vKind;
varying vec4 vLife;
`,W=R+P+`
attribute vec3 piece;
${Y}
void main(){
 float t=uAge;
 Life b=pulse(t,uTier);
${V}
 vLife=vec4(b.force,b.open,b.kick,b.high);
 vN=n;vTex=uv;vLocal=position;vKind=piece;
 vP=body-vec3(.0,b.y,.0);
 // Viewport units first, then perspective from the actual Z of each vertex.
 float depth=clamp(4.9*body.z,-${M},${M});
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(0.,0.,depth,1.);
 vec2 ndc=vec2(body.x/uAspect,body.y-.5)*(2./(1.-body.z*(k>47.5?.23:.46)));
 gl_Position=vec4(ndc*clip.w,clip.z,clip.w);
}
`,ee=R+`
${Q}
void main(){
 float t=uAge;
 vec3 n=normalize(vN+vec3(.00001));
 vec3 view=normalize(vec3(-vP.xy*.83,1.));
 float op=vLife.y,heat=vLife.x;
 vec3 amber=vec3(1.41,.478,.084);
 vec3 ivory=vec3(1.37,1.166,.82);
 float side=1.-abs(dot(view,n));
 float fade=smoothstep(.0,.17,uReveal)*(uTier<2.5?1.-smoothstep(1.75,2.30,uReveal):1.);
 vec3 c;
${J}
 c+=ivory*lobe(length(vP)*23.)*(.073+.41*heat)*op;
 gl_FragColor=vec4(rollOff(max(c,vec3(0.))),fade*uHandoff);
}
`;class me extends S{constructor(){super(H,"relic");w(this,"starts");w(this,"metal");const t=new K({name:"Awakening / cast silver",vertexShader:W,fragmentShader:ee,uniforms:this.root.material.uniforms,transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1}),{geo:s,starts:c}=X();this.starts=c;const f=this.metal=new N(s,t);f.frustumCulled=!1,f.renderOrder=-1.5,f.visible=!1,E(this.root,f,!0)}trigger(t){super.trigger(t),this.metal.visible=t>1;const s=this.starts[t],c=this.metal.geometry;c.setDrawRange(s,c.index.count-s)}clear(){super.clear(),this.metal.visible=!1}dispose(){this.metal.geometry.dispose(),this.metal.material.dispose(),super.dispose()}}export{me as Awakening};
