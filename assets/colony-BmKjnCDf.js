import{d as H,D as _,ay as q,M as E,B as G,F as L,aA as j,m as F}from"./three-BEmFrNu2.js";import{migration as I}from"./abyss-D5lX7vHp.js";import"./optics-Do5rthWM.js";import"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";function O(){const p=[],f=[],l=[],T=[];let k=135893;const o=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;function B(b,d,u,n,S){const i=new j(b),a=i.getLength(),s=Math.max(6,Math.ceil(a*147)),m=a*(n?1.94:1.36),M=o()*15,C=e=>i.getPointAt(e);let r=p.length/3;for(let e=0;e<=s;e++){const t=e/s,g=C(t),h=i.getTangentAt(t);let w=u*(1-.76*t)*(.92+.12*Math.sin(t*30+M)+.09*Math.sin(68*t+M));w+=u*.68*Math.exp(-Math.pow((t-.957)*s/1.25,2));for(let z of[-1,1])p.push(g.x,g.y,g.z),f.push(d+m*t,w,t,S),l.push(h.x,h.y,z,M);e&&T.push(r-2,r-1,r,r-1,r+1,r),r+=2}if(n>=3||a<.054)return;const P=[11,5,3][n];for(let e=0;e<P;e++){const t=(e+.55+.43*o())/(P+.35),g=C(t),h=i.getTangentAt(t),w=Math.atan2(h.y,h.x)+(e%2?-1:1)*(.28+o()*.94),z=Math.min(.184,a*(.18+.37*o()))*(1-.28*t),V=(o()-.5)*1.39,A=[g];for(let x=1;x<=6;x++){const D=x/6,R=w+V*(D-.25)+.43*(o()-.5),y=A[x-1].clone().addScaledVector(new F(Math.cos(R),Math.sin(R)+.12,.46*(o()-.5)),z/6);y.y<.11&&(y.y=.11+(.11-y.y)*.4),A.push(y)}B(A,d+m*t,u*(.62-.28*t),n+1,Math.max(S,n==2||e%4===2?3:n==1?2:1))}}const v=(b,d,u,n)=>{const i=new j(b.map(([a,s,m])=>new F(a,s,m))).getSpacedPoints(55);i.forEach((a,s)=>{s&&(a.x+=(o()-.5)*.012,a.y+=(o()-.5)*.009)}),B(i,d,u,0,n)};v([[0,.116,0],[-.071,.142,0],[-.132,.21,-.11],[-.203,.282,-.11],[-.181,.42,.14],[-.127,.53,.08],[-.2,.72,.12],[-.174,.816,.02],[-.071,.895,-.17],[.014,1.06,-.24]],0,1.22,1),v([[0,.116,0],[.067,.127,.02],[.13,.174,.09],[.196,.247,.11],[.204,.325,.09],[.148,.455,-.18],[.203,.676,-.12],[.112,.807,.04],[.046,.96,.15]],.065,1.05,1),v([[0,.116,-.08],[-.031,.196,-.24],[.022,.318,-.28],[-.055,.54,-.28],[.041,.764,-.33],[.132,.914,-.21],[.256,1,-.08]],.12,.85,2),v([[0,.116,0],[.11,.123,.24],[.215,.179,.28],[.288,.291,.31]],.055,.76,3);const c=new G;return c.setAttribute("position",new L(p,3)),c.setAttribute("flow",new L(f,4)),c.setAttribute("guide",new L(l,4)),c.setIndex(T),c}const W=`
  uniform float uAge,uTier,uSeed,uB,uAspect;
  attribute vec4 flow,guide;
  varying vec4 vLight;
  varying vec4 vShape;
  ${I}
  void main(){
    float t=currentTime();
    float a=mod(t,lap());
    float travel=flow.x;
    float age=a-(1.25+travel);
    float life=t<lap()?smoothstep(-.064,.096,age):1.;
    float front=wake(age-.031,.112,.46);
    float breathe=.5+.5*sin(2.4*t-8.6*travel+position.z);
    float hot=t<lap()?1.:.63;
    float beat=front*hot;
    float depth=.75+position.z;
    float dim=wake(a-.91,.72,1.04);
    float base=.256+.17*breathe;
    float gain=(base*(1.-.66*dim)+.353*wake(age-.52,.55,1.19)+.93*beat)*depth;
    float y=position.y;
    vec2 p=position.xy;
    float free=smoothstep(.11,.43,y);
    p.x+=free*(.014*sin(y*9.13-.66*t+uSeed*7.)+.017*sin(y*5.+.56*t+2.*position.z)+.031*position.z*cos(.53*t+y*4.));
    p.y+=.009*free*sin(1.02*t+position.x*22.);
    p.x*=uAspect/.46;
    vec2 normal=normalize(vec2(-guide.y,guide.x*uAspect/.46));
    float w=flow.y*(.00092+.00044*beat);
    float spread=.0027+6.1*w;
    p+=normal*guide.z*spread;
    if(uSeed>.5)p.x=-p.x;
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(p.x*2./uAspect,(p.y-.5)*2.,centre.z/max(.001,centre.w),1.);
    float tier=step(flow.w+.5,uTier);
    if(uTier<3.5)tier*=1.-smoothstep(.54,.84,y);
    if(uTier<2.5)tier*=1.-smoothstep(.18,.45,y);
    vLight=vec4(gain*life*tier,beat,position.z,flow.z);
    vShape=vec4(guide.z*spread,w,travel,guide.w);
  }
`,$=`
  varying vec4 vLight;
  varying vec4 vShape;
  uniform float uReveal,uHandoff,uTier;
  void main(){
    float w=vShape.y;
    float px=max(.00012,.58*fwidth(vShape.x));
    float d=abs(vShape.x);
    float r=sqrt(w*w+px*px);
    float core=exp2(-d*d/(r*r))*w/r;
    float glow=exp2(-d*d/(r*r*13.))*w/r;
    float tip=smoothstep(.82,.967,vLight.w)*(1.-smoothstep(.973,1.,vLight.w));
    float g=vLight.x*(.81+.19*sin(37.*vShape.z+vShape.w));
    float bud=exp2(-pow(abs(vLight.w-.92)*10.,2.));
    float nodule=exp2(-pow(abs(fract(vShape.z*6.1+.11*vShape.w)-.5)*17.,2.));
    float spark=exp2(-d*d/(r*r*4.46));
    float on=smoothstep(.0,.21,uReveal)*uHandoff;
    if(uTier<2.5)on*=1.-smoothstep(1.75,2.3,uReveal);
    vec3 ink=mix(vec3(.048,.65,.95),vec3(.33,1.34,.47),smoothstep(-.24,.16,vLight.z));
    vec3 c=ink*(1.48*core+.52*glow);
    c+=vec3(.76,1.,.53)*core*(.23+.36*vLight.y+1.68*tip);
    c+=vec3(.52,1.32,.446)*bud*glow*(.61+1.23*vLight.y);
    c+=vec3(.84,1.3,.581)*(spark+.43*glow)*nodule*smoothstep(.00014,.00067,w)*(.69+.61*vLight.y);
    gl_FragColor=vec4(c,g*on);
  }
`;function X(p){const f=new H({vertexShader:W,fragmentShader:$,uniforms:p,transparent:!0,blending:q,depthWrite:!1,depthTest:!0,toneMapped:!1,side:_});f.forceSinglePass=!0;const l=new E(O(),f);return l.renderOrder=-1.98,l.frustumCulled=!1,l}export{X as makeColony};
