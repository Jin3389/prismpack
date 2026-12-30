var R=Object.defineProperty;var q=(a,l,t)=>l in a?R(a,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[l]=t;var w=(a,l,t)=>q(a,typeof l!="symbol"?l+"":l,t);import{B as N,F as z,d as D,M as B}from"./three-Dt-ddIHR.js";import{Field as K}from"./field-8wUr78XE.js";import{r as _}from"./optics-CgmjAFoE.js";import"./Museum-By9umZnZ.js";import"./index-CmYpL1P1.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-D0fGbD-1.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D4So9bZV.js";import"./ProofRedraw-DtKgzPQi.js";import"./stage-CAXHsQx8.js";import"./optics-Do5rthWM.js";import"./heat-D0didjbR.js";import"./inheritance-CvFb-ADm.js";import"./leaf-D_eMu1H4.js";import"./particles-DPyuo4lO.js";import"./clock-DEk_NfTe.js";import"./ink-CA2BgJmN.js";const L=-2.25,E=-1.65,M=.54;function F(a,l,t=!1){a.position.z=L,l.position.z=E-L,l.userData.boundToSurface=t,t&&(a.userData.handoffReach=l.position.z+M),a.add(l)}const O=`float bell(float t,float broad){float s=t/broad;return exp2(-s*s);}
struct Life{
 float full;float high;float land;float kick;float open;float force;
 float shock;float after;float drift;float weight;float tide;float y;float size;
};
Life pulse(float t,float tier){
 Life b;
 b.full=step(2.5,tier);b.high=step(3.5,tier);
 float hit=.34+.08*b.full;
 float shock=hit+.46+.16*b.full+.11*b.high;
 float tau=t-shock;
 float drop=clamp(t/hit,0.,1.);
 float up=max(tau,0.);
 b.land=bell(t-hit,.115);
 b.kick=smoothstep(-.23,-.013,tau);
 b.shock=bell(tau,.143+.044*b.high);
 b.after=smoothstep(.42,1.37,up)*b.full;
 b.drift=b.after*(.5+.5*sin(1.71*up+.65*sin(1.11*up)));
 float interval=4.69+.87*b.high;
 float a=mod(up+.84,interval)-.84;
 float second=b.after*(bell(a,.39)+.56*bell(a-.49,.28));
 b.tide=second;
 b.force=b.shock+second*(.2+.205*b.high);
 b.weight=drop*drop;
 float slack=max(0.,t-hit);
 float rebound=.0104*sin(slack*27.)*exp(-slack*13.);
 float lift=smoothstep(-.083,.244,tau);
 b.y=.854+.172*(1.-b.weight)+rebound-.005*b.kick
     +lift*(.038+.004*b.high)+.012*bell(tau-.241,.15)
     +b.after*(.0055*sin(t*1.46)+.0028*sin(t*2.09))+.005*second;
 b.open=smoothstep(-.036,.31,tau)*(.44+.24*b.full+.29*b.high)
       *(1.-.34*smoothstep(.32,1.26,tau))+.21*second+.125*b.drift;
 b.size=.044+.008*b.full+.004*b.high;
 return b;
}`,I=`float arrival(Life b){return .80+.24*b.full+.11*b.high;}
float delayed(Life b,float t,float distance){
 float lag=t-arrival(b)-distance;
 float beat2=mod(lag+.84,4.69+.87*b.high)-.84;
 return bell(lag,.175+.067*b.high)+b.after*(.18+.186*b.high)*
    (bell(beat2,.371)+.45*bell(beat2-.49,.228));
}`,S=` float z=t-arrival(b);
 vec2 p=vec2(x,y);
 float dist=abs(x)/uAspect;
 vec2 q=p-vec2(0.,b.y);
 float r=length(q);
 float edge=smoothstep(.22,.51,dist);
 vec4 cloud=inkCloud(p*vec2(4.,5.)+vec2(.048*t,-.065*t));
 float breath=(.48+.36*sin(1.41*t+2.86*cloud.x))*(.29+.71*b.high);
 float charge=b.kick*(.33+.67*b.open);
 float wave=delayed(b,t,.75*max(.0,.85-y)+abs(x)*.41);
 float glow=charge*(.15+breath*.22)+b.force;
 float pulse0=b.land+.34*b.kick;
 vec3 c=vec3(.008,.013,.031)+blue*(.034+.32*cloud.z*cloud.y)*(.27+.74*edge);
 float rim=y-.801+.22*x*x;
 float front=delayed(b,t,.63*abs(x));
 float flare=bell(rim,.031+.011*b.high)*pulse0;
 float beam=(.48+cloud.b)*bell(q.y-.21*x,.135);
 float shaft=abs(q.x)-.132-.07*cloud.b+.96*q.y;
 c+=blue*beam*(.15+.31*cloud.a)*cloud.y;
 c+=mix(blue,pale,.37)*bell(shaft,.057)*wave*cloud.b*.39;
 c+=mix(blue,vec3(.69,.78,.87),.37)*flare*(.27+.67*cloud.x);
 c+=gold*bell(r,.129)*(.024+.35*glow+.04*front);
 if(y>.439){
   vec3 shade=c;
   vec2 v=vec2(x,q.y);
   vec2 dir=v/max(.002,r);
   vec4 f=inkCloud(vec2(r*12.-.6*z,5.7*dir.y+3.1*dir.x-.16*t));
   float rib=.15+f.x*f.w+.23*f.g;
   float ring=r-.068-.019*(f.y-.45)-.14*smoothstep(-.021,.64,z);
   float hot=delayed(b,t,min(.58,r*.94))*(.26+.18*b.full+.27*b.high);
   c+=gold*bell(r,.222)*rib*(.073+.57*hot);
   float haze=bell(r-.10,.095)*(.27+.74*cloud.z);
   c+=blue*cloud.a*haze*(.143+.29*b.open);
   float shock=delayed(b,t,r*.88+.229);
   vec2 wind=vec2(dir.y*5.7+dir.x*2.01,r*21.-.96*t);
   vec4 dust=inkCloud(wind);
   float high=bell(r-.162+.06*(dust.a-.43),.021);
   c+=mix(blue,pale,dust.b)*high*dust.g*(.16*b.open+shock)*b.high;
   float haze1=motes(dir*8.7+vec2(0.,r*11.-1.43*t),1.85,.47,t);
   c+=pale*haze1*smoothstep(.046,.091,r)*bell(r,.235)*(.22+.81*shock);
   c+=pale*bell(ring,.031)*hot*cloud.g*b.high*.68;
   float spread=smoothstep(.043,.112,r);
   vec4 radial=dTap(dir*vec2(8.,11.)+r*2.+.21*t+.5*cloud.x);
   float rays=radial.y*radial.y*radial.x*cloud.y;
   c+=pale*bell(r,.224)*rays*spread*(hot+.18*glow)*(.39+1.17*b.high);
   float st=bell(q.y+.053,.009)*b.land;
   c+=pale*st*bell(x,.122);
   c+=pale*bell(q.y+.073*sin(x*6.)+.009,.0036)*bell(x,.16)*hot;
   c=mix(shade,c,smoothstep(.439,.61,y));
 }
 float timing=.70+.14*dist;
 float echo=delayed(b,t,timing);
 float tilt=.47+.086*sin(2.3*y+.47*t)+.088*(cloud.a-.5);
 float border=dist-tilt;
 c+=mix(blue,gold,wave)*wave*edge*cloud.b*bell(border,.16)*(.53+.51*b.high);
 c+=gold*edge*wave*bell(border,.028)*cloud.w*.39;
 if(edge>.02){
   float curve=dist-.447+.038*sin(6.71*y+.33*t)+.028*(cloud.r-.5);
   float reflected=delayed(b,t,.87+.62*clamp(y-.19,0.,.67));
   float returnWave=bell(curve,.091)*reflected;
   float stream=bell(curve+.013*(cloud.y-.5),.055);
   float answer=(.14+.26*b.high)*(b.drift+.7*b.tide)*b.full;
   float bank=bell(y-.42,.41);
   vec4 mist=inkCloud(vec2(36.*curve,6.*y-1.67*t));
   vec3 tone=mix(blue,pale,cloud.b);
   c+=tone*(.62+mist.w)*bank*edge*(.15*stream*answer+returnWave*.38+.21*wave);
   c+=pale*bank*edge*stream*mist.b*mist.r*(wave*.71+returnWave+.31*answer);
 }
 float pull=.66*echo+.28*b.tide+.55*b.open;
 float wind=.22*t+.42*smoothstep(.13,1.46,z);
 vec2 air=p+vec2(.01*sin(.82*t+11.*p.y),-.17*wind);
 c+=pale*drift(air,vec2(.006,.013),t,vec3(1.),.22+.36*glow+.44*pull);`,U=`vec3 silverMirror(vec3 air,vec2 p,float t,Life b){
 float x=p.x,y=p.y;
 float tau=t-arrival(b);
 float period=4.69+.87*b.high;
 float age=mod(tau+.76,period)-.76;
 float live=mix(1.,(.32+.23*b.high)*b.full,smoothstep(2.8,3.41,tau));
 float hit=t-(.34+.08*b.full);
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
 float fore=bell(trail,.105)+.54*bell(trail-.207,.106);
 float after=bell(trail-.45-.26*range,.176);
 float crest=bell(trail,.06)-.69*bell(trail-.098,.073)+.35*bell(trail-.205,.081);
 float echo=bell(hit-.094-1.74*r,.104);
 float push=(.55+.25*b.full+.38*b.high)*live;
 float flux=(fore+b.high*.5*after)*push+.32*echo;
 float crosswind=.5+.5*sin(2.36*t-41.*r+3.4*grain.b);
 float detail=(.20+.34*grain.g+.33*fleck.g+.18*hair.w);
 float rings=sin(80.*range-3.7*t+.43*grain.w);
 float slope=(.006*rings+.008*crosswind+.024*(grain.y-.5)+.008*(fleck.g-.5))*(.31+.55*b.full+.27*b.high);
 slope+=push*(.122*crest+.057*after*b.high*sin(trail*18.))+.037*echo;
 vec2 normal=slope*axis+vec2(.009*(fleck.r-.5),.014*(hair.w-.5));
 // Broad sky, two banks of cool metal and a narrow broken image of the core.
 vec3 argent=vec3(.84,.941,1.04), night=vec3(.064,.112,.178);
 vec3 bone=vec3(1.06,.983,.78);
 float lateral=x+.46*normal.x+.028*(grain.x-.5)+.023*(fleck.y-.5);
 float bridge=bell(lateral,.036+.27*max(0.,.17-y));
 float reflection=bell(lateral+.023*(hair.x-.5),.018+.035*grain.w);
 float focus=bell(r,.085);
 float reflectionAge=bell(age-.38,.285)*live;
 float steady=(.09+.63*b.kick+.19*b.drift+.14*b.tide);
 float hot=.135*echo+.18*flux+reflectionAge+.48*b.shock;
 float spread=(.29*b.full+.37*b.high)*steady+.13+.86*hot;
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
 ground+=mix(argent,bone,.71)*reflection*cut*(.14+1.93*spread)*(.18+.93*sparkle);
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
 ground+=argent*rim*arc*push*(.18+1.17*sparkle)*brushed*striation;
 ground+=argent*flux*(.047+.43*cut+.16*abs(axis.x)*brushed)*(.43+.59*sparkle);
 ground+=argent*echo*brushed*.21;
 ground+=argent*(.13+.89*flux+.17*b.high)*sparkle*smoothstep(.78,.94,hair.r)*cut;
 ground+=argent*(.11+.33*flux)*bell(polish-.014,.005)*(.26+.55*grain.y);
 ground*=.29+.71*smoothstep(-.017,.143,y);
 vec3 glow=argent*bell(depth-.026,.072)*(.026+.076*flux+bridge*(.05+.16*hot));
 return mix(air,ground,smoothstep(-.025,.034,depth))+glow;
}`,V=`
${U}
`,$=`
${O}
`,H=`
${_}
${$}

const vec3 gold=vec3(1.32,.674,.224),pale=vec3(1.28,1.067,.696);
const vec3 blue=vec3(.389,.644,.892);
${I}
${V}
vec3 renderScene(vec2 uv){
 float t=uAge,x=(uv.x-.5)*uAspect,y=uv.y;
 Life b=pulse(t,uTier);
${S}
 if(y<.32)c=silverMirror(c,p,t,b);
 return c*(.68+.19*b.full+.17*b.high);
}
`,A=Math.PI,Z=A*2;function W(a,l=20){const t=[],s=[],n=[],f=[],m=[],p=[];let y=f;const d=[[.015,.78,-1],[.004,.805,-.7],[0,.91,-.5],[.009,.966,-.19],[.029,.993,.07]];for(let e=0;e<=16;e++)d.push([.052+.896*e/16,1,1]);for(const e of d.slice(0,5).reverse())d.push([1-e[0],e[1],e[2]]);for(let e=0;e<=9;e++)d.push([.985-.97*e/9,.78,-1]);function x(e,i,v){const h=t.length/3;for(let c=0;c<=i;c++)for(let o=0;o<=e;o++)if(v(o/e,c/i,o),o<e&&c<i){const r=h+c*(e+1)+o,u=r+e+1;y.push(r,u,r+1,r+1,u,u+1)}}for(let e=0;e<6;e++){const i=.5*(a(e,1.18)+a(e+1,1.18));x(d.length-1,35,(v,h,c)=>{const o=.008+(A-.016)*h,[r=0,u=1,P=1]=d[c],g=a(e,o)*(1-r)+a(e+1,o)*r,k=u*(1-.017*Math.sin(2.6*o+g*2)+.014*Math.cos(3*g-o)*Math.sin(o));t.push(k*Math.cos(g)*Math.sin(o),k*Math.sin(g)*Math.sin(o),k*Math.cos(o)),s.push(e,i,P),n.push(r,h)})}for(let e=0;e<=l;e++){const i=e===0?0:e+16;y=i===0?f:i<=20?m:p;const v=i*2.39996323;x(i?9:40,i?6:22,(h,c)=>{const o=A*c,r=Z*h;t.push(Math.cos(r)*Math.sin(o),Math.sin(r)*Math.sin(o),Math.cos(o)),s.push(i?6+i:6,v,i?Math.sin(2.31*i)*.5+.5:1),n.push(h,c)})}y=f,x(1,1,(e,i)=>{t.push(1-2*e,2*i-1,0),s.push(48,0,0),n.push(e,i)});const b=new N;b.setIndex(p.concat(m,f)),b.setAttribute("position",new z(t,3)),b.setAttribute("uv",new z(n,2)),b.setAttribute("piece",new z(s,3)),b.computeVertexNormals();const T=b.getAttribute("normal");for(let e=0;e<T.count;e++)s[3*e]>=6&&T.setXYZ(e,t[e*3],t[e*3+1],t[e*3+2]);return{geo:b,starts:[0,b.index.count,p.length+m.length,p.length,0]}}const X=Math.PI*2,j=[0,.146,.363,.491,.678,.807,1];function G(a,l){return X*j[a]-1.15+.64*Math.sin(l*1.23-.82)+.176*Math.sin(l*2.8+a%6*3.1)+.054*Math.sin(l*4.8+a%6*1.33)}function Y(){return W(G)}const J=`mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}`,Q=` float k=piece.x;
 float steady=.096*t+.043*sin(t*1.51);
 float spin=.073*b.weight+.226*b.kick+.58*b.open+.45*smoothstep(.91,2.79,t)*b.full+steady;
 mat3 orb=rx(-.39+.18*sin(t*.98))*ry(.32+.24*cos(t*1.23))*rz(spin);
 vec3 body,n;
 if(k<5.5){
   float c=cos(piece.y),s=sin(piece.y);
   float lift=b.open*(.76+.178*sin(k*5.1)+.136*b.after*sin(1.34*t+k*3.));
   mat3 flex=rz(piece.y)*ry(lift*(.44+.37*sin(4.29*k+.76*t)))*rz(-piece.y);
   mat3 rot=orb*flex;
   vec3 stepOut=orb*vec3(c,s,.0);
   vec3 pivot=vec3(0.,0.,-.24);
   vec3 q=rot*(position-pivot)+orb*pivot;
   vec3 aim=q+lift*stepOut*vec3(1.63,.351,.43);
   aim.y=mix(aim.y,q.y*.93+stepOut.y*.31,b.open);
   body=aim*b.size;
   n=rot*normal;
   body.y+=b.y;
 }else if(k<6.5){
   body=b.size*(.50+.102*b.force+.042*b.drift)*(orb*position);
   n=orb*normal;
   body.y+=b.y;
 }else{
   if(k>47.5){
     body=vec3(.173*position.x,b.y+.107*position.y,.089);
     n=vec3(0.,0.,1.);
   }else{
     float id=k-7.;
     float f=piece.z;
     float signX=mod(id,2.)<.5?-1.:1.;
     float rad=(.0018+.0068*f*f)*(.81+.23*sin(piece.y))*.81;
     float elapsed=t-(.80+.24*b.full+.11*b.high);
     float a=max(0.,elapsed-.28*f+.045);
     float flight=smoothstep(.0,.51+.32*f,a);
     float awake=flight*(1.-.37*smoothstep(.77,1.68,a));
     float sway=.78*t+.42*sin(t*.65+id)+piece.y;
     float x=(.082+.106*f+.016*sin(sway))*(.72+.28*flight);
     float y=b.y+(.08*sin(id*12.81)+.024*cos(sway*1.43))*awake;
     vec3 axis=vec3(1.,1.+.61*bell(a-.241,.18),1.);
     float size=rad*(1.14-.41)*smoothstep(.014,.27,a);
     body=vec3(signX*x,y,.044*cos(sway))+position*axis*size;
     n=normalize(normal/axis);
   }
 }`,ee=`float lobe(float v){return exp2(-v*v);}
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
}`,te=` if(vKind.x>47.5){
   vec2 p=vP.xy;
   float len=length(p);
   float flare=lobe(len*21.)+.48*lobe(len*34.);
   float axis=p.y+.034*p.x;
   float diffraction=lobe(axis*530.)*lobe(p.x*12.)+.52*lobe(p.x*558.)*lobe(p.y*34.);
   float lens=(.38+.37*op+.3*heat)*flare+.58*diffraction;
   float amp=op*(.46+.16*vLife.w+.38*heat)*(.96+.04*sin(4.21*t));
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
   float wake=smoothstep(.0,.58,vLife.z-abs(vLocal.z)*.34+.17*heat);
   vec3 toCore=-normalize(vP+vec3(.00001));
   float beam=clamp(dot(toCore,n),0.,1.);
   vec3 reflected=mix(vec3(.45,.16,.044),ivory,pow(max(0.,beam),4.));
   c+=reflected*(.38+.97*heat+.19*sin(t*2.7+vKind.x))*wake*(inner*.25+beam*.78)*(.56+.41*stain.r);
   c+=ivory*lobe((beam-.62)*16.)*inner*.32;
   c+=ivory*wake*(.21+.72*heat)*lip*.54;
   c+=vec3(.49,.61,.77)*side*side*side*.56;
 }else if(vKind.x<6.5){
   vec3 a=vLocal;
   vec4 snow=texture2D(uNoise,(a.xy+a.z*.31)*.018+vec2(.002*t,-.003*t));
   
   float sphere=length(a.xy);
   float aura=sphere-.47-.34*(snow.r-.48);
   float fil=lobe(8.*aura)+.63*lobe((aura+.18)*22.);
   c=mix(vec3(.32,.106,.023),ivory,lobe(sphere*1.83))*(.62+.86*snow.y+.56*heat);
   c+=ivory*fil*(.38+.67*heat)+vec3(1.21,1.19,1.08)*lobe(sphere*2.18)*(2.54+heat);
   c+=ivory*lobe((sphere-.883)*22.)*(.25+.67*snow.g);
   c+=vault(reflect(-view,n),.013)*.29;
   c*=.97+.31*side;
 }else{
   c=vault(reflect(-view,n),.012)*.91+amber*(.14+.62*heat)*side;
 }`,C=`
precision highp float;
uniform float uAspect,uAge,uTier,uReveal,uHandoff;
uniform sampler2D uNoise;
varying vec3 vN,vP,vLocal;
varying vec2 vTex;
varying vec3 vKind;
varying vec4 vLife;
`,ae=C+$+`
attribute vec3 piece;
${J}
void main(){
 float t=uAge;
 Life b=pulse(t,uTier);
${Q}
 vLife=vec4(b.force,b.open,b.kick,b.high);
 vN=n;vTex=uv;vLocal=position;vKind=piece;
 vP=body-vec3(.0,b.y,.0);
 // Viewport units first, then perspective from the actual Z of each vertex.
 float depth=clamp(4.9*body.z,-${M},${M});
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(0.,0.,depth,1.);
 vec2 ndc=vec2(body.x/uAspect,body.y-.5)*(2./(1.-body.z*(k>47.5?.23:.46)));
 gl_Position=vec4(ndc*clip.w,clip.z,clip.w);
}
`,le=C+`
${ee}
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
${te}
 c+=ivory*lobe(length(vP)*23.)*(.073+.41*heat)*op;
 gl_FragColor=vec4(rollOff(max(c,vec3(0.))),fade*uHandoff);
}
`;class Me extends K{constructor(){super(H,"relic");w(this,"starts");w(this,"metal");const t=new D({name:"Awakening / cast silver",vertexShader:ae,fragmentShader:le,uniforms:this.root.material.uniforms,transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1}),{geo:s,starts:n}=Y();this.starts=n;const f=this.metal=new B(s,t);f.frustumCulled=!1,f.renderOrder=-1.5,f.visible=!1,F(this.root,f,!0)}trigger(t){super.trigger(t),this.metal.visible=t>1;const s=this.starts[t],n=this.metal.geometry;n.setDrawRange(s,n.index.count-s)}clear(){super.clear(),this.metal.visible=!1}dispose(){this.metal.geometry.dispose(),this.metal.material.dispose(),super.dispose()}}export{Me as Awakening};
