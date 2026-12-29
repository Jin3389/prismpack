var w=Object.defineProperty;var k=(o,e,t)=>e in o?w(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var p=(o,e,t)=>k(o,typeof e!="symbol"?e+"":e,t);import{g as L}from"./engravedSigilAtlas-CRAvrb1S.js";import{B as q,F as v,d as S,D as A,M,V as F,aM as z}from"./three-BGhJ2h_g.js";import{w as m}from"./optics-CUrS9JAq.js";import{g as x,w as T,t as j}from"./particles-DPyuo4lO.js";import{c as I,m as P,a as $}from"./stage-DZKCGp9i.js";import{i as Y}from"./ink-CA2BgJmN.js";import{l as U}from"./impulse-D0co8lya.js";const b=`
float textBlock(vec2 uv,float seed){
  // Broad strokes and tapered tails stay legible on a small projected page.
  vec2 pos=uv*vec2(17.,8.)+vec2(seed,.46);
  vec2 q=fract(pos)-.5;
  vec4 r=texture2D(uNoise,(floor(pos)+.5)/256.);
  float stem=q.y+.09*(r.z-.5)+.12*q.x;
  float nib=dLobe((q.x+.37*stem-.12)*8.)*dLobe(stem*3.7);
  float type=(.78*dLobe(stem*6.3)+.46*nib)*(.45+.55*r.w);
  float gap=smoothstep(.31,.47,abs(q.x));
  type*=1.-gap*(.19+.72*step(.64,r.g));
  type*=dFall(.72,.79,uv.x+.18*step(.76,uv.y));
  return type*smoothstep(.09,.13,uv.x)*dFall(.78,.88,uv.x)*smoothstep(.105,.16,uv.y)*dFall(.81,.86,uv.y);
}
vec3 parchment(vec2 uv,float t,float lit,float seed,float facing){
  vec4 fibre=dTap(uv*vec2(52.,43.)+seed);
  float gild=dLobe((uv.x-.059)*96.)+dLobe((uv.x-.932)*128.);
  float inlay=dLobe((abs(uv.y-.5)-.42)*68.);
  float line=min(1.,gild+inlay);
  float ink=textBlock(uv,seed);
  vec2 center=(uv-vec2(.49,.54))*vec2(1.,.87);
  float radial=length(center);
  vec2 z=center/max(.001,radial);
  for(int i=0;i<2;i++)z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y);
  float star=dLobe((radial-.09-.042*z.x)*84.)+.74*dLobe((radial-.177)*102.);
  if(seed<1.5){
    float moon=dFall(.092,.113,radial)*smoothstep(.084,.097,length(center-vec2(.045,.028)));
    star=moon+.63*dLobe((radial-.159)*93.)+glint(center-vec2(.054,.033),.045);
  }else{
    star+=.61*dLobe((radial-.074+.042*z.x)*79.);
  }
  float hatch=smoothstep(.173,.207,radial);
  ink=ink*hatch+star;
  float fillet=abs(abs(uv.x-.5)-.415)+abs(abs(uv.y-.5)-.39);
  line+=dLobe((fillet-.072)*79.);
  float along=uv.x*.89-uv.y*.34;
  float moving=.44+.46*sin(1.72*t+seed)+.093*sin(3.21*t);
  float flick=dLobe((along-moving)*8.7);
  float curl=uv.x;
  float gutter=1.-.82*dLobe(curl*12.)-.21*dLobe(curl*4.5);
  float raking=dLobe((curl-.272)*4.6);
  float worn=dLobe(min(min(uv.y,1.-uv.y),1.-uv.x)*21.);
  vec4 pulp=dTap(uv*vec2(6.,9.)+seed);
  float grain=.052*(fibre.r-.5)+.09*(pulp.y-.5)+.043*(fibre.z-.5);
  float face=.66+.21*raking+.097*facing+.049*uv.y+grain-.166*worn;
  vec3 paper=mix(vec3(1.09,.82,.485),vec3(1.,.941,.77),.29+.29*pulp.z+.22*raking);
  vec3 page=paper*face;
  page*=1.-.69*clamp(ink+.57*line,0.,1.);
  page=mix(page,vec3(.017,.099,.091)+jade*.25,.98*dFall(.158,.176,radial));
  page+=honey*(.78+.16*facing)*star;
  page+=whiteMint*dLobe(34.*radial)*(.36+.35*lit);
  page+=(.39+.52*lit)*flick*(line*.58+star*.7+ink*.22+.055)*honey;
  page+=whiteMint*lit*(.67*star+.32*ink+.24*line+.05)*(.78+.26*fibre.z);
  page+=aqua*(.065+.16*lit)*smoothstep(.69,1.,uv.y);
  page*=max(.093,gutter);
  page+=honey*.17*dLobe((uv.y-.008)*76.)*gutter;
  return page;
}
`,y=`
// The opening hinge rotates the rigid boards. Only the upper signatures
// spring up out of the sewing, with a little drag at the loose corners.
float boardRise(float v,float opening){return (.059+.268*(1.-opening))*v;}
float spineHeight(float v,float side,float t,float opening){
  float lift=.151*(1.-exp(-8.3*v))-.103*smoothstep(.23,1.09,v);
  float freeEdge=.009*sin(1.57*t+side)+.003*sin(3.27*t+1.67*side);
  return boardRise(v,opening)+lift+v*v*freeEdge+.036;
}
float spineParam(float x){return clamp((sqrt(x*x+.00032)-.01789)*1.018,0.,1.);}
float coverPitch(float aspect,float tight){return clamp(mix(.369,.304,tight)/aspect,.48,.94);}
float coverLift(float t,float light){return sin(1.6*t)*.007+sin(2.72*t+.3)*.005+.009*light-.021;}
float coverWidth(float full,float high){return .226+.058*full+.032*high;}
float crownAt(float tight){return mix(.902,.947,tight);}
`,B=`
${y}
${b}
uniform vec2 uLeaf;
float castShadow(float x,float y,float turn){
  float k=smoothstep(.0,1.,turn+.14*(.5-y));
  float axis=cos(3.14159*k);
  float rise=sin(3.14159*k);
  float d=x-axis*.49+.071*rise;
  float shade=dLobe(d/(.067+.53*abs(axis)))*(.27+.20*abs(axis));
  return shade*smoothstep(.0,.15,k)*dFall(.84,1.,k);
}
vec3 folio(vec3 air,vec2 p,float t,float a,float opening,float lit,float high,float full,float px){
  float side=sign(p.x);

  float x=abs(p.x)/(.49+.51*opening);
  if(x>1.15||p.y<-.73||p.y>1.31)return air;
  float v=spineParam(x);
  float arch=spineHeight(v,side,t,opening);
  float y=p.y-arch+.272;
  float depth=.595-.063*v;
  float edge=x-1.+.114*y/depth;
  float inner=dFall(.0,px*1.5,edge)*smoothstep(-px,px,y)*dFall(depth-px,depth+px,y);
  // Use the front board as the datum. The leather joint turns down
  // around the sewn block instead of continuing the arch of the paper.
  float joint=smoothstep(.077,.145,x);
  float roll=sqrt(max(.0,1.-pow(min(1.,x/.122),2.)));
  float ledge=-.382+boardRise(x,opening);
  float under=p.y-ledge;
  float back=under+.077*roll;
  float slope=.114/depth;
  float wall=x-1.+slope*max(.0,under-.208);
  float pxY=px/coverPitch(max(.24,uAspect),step(.56,uAspect));
  float smoothX=px/(.49+.51*opening);
  float corner=smoothstep(.882,.91,x);
  vec4 hide=dTap(vec2(33.*x,49.*back)+side);
  float shine=.24+.46*dLobe((x-.79-.11*sin(t))*9.)+.34*dLobe((x-.057)*28.);
  vec3 foil=honey*(shine+.18+.32*lit);
  vec3 calf=vec3(.177,.042,.023)*(.67+.42*hide.g+.28*hide.r);
  float ridges=dLobe((back+.009)*116.)+.64*dLobe((back+.068)*110.);
  float band=dLobe((back+.04)*165.)*smoothstep(.135,.165,x);
  vec3 leather=calf*(.74+1.23*ridges+.52*roll);
  leather+=foil*(.92*band+.25*ridges);
  leather+=corner*mix(vec3(.115,.048,.016),foil,.34+.42*ridges+.04*hide.g);
  leather*=1.-.72*dLobe((x-.119)*97.);
  leather+=foil*.51*dLobe((x-.142)*124.);
  float cover=max(max(-back-.082,back-.015),x-1.061);
  vec3 c=mix(air,leather,dFall(-pxY,pxY,cover));
  // A projecting board and a narrow rolled rim remain visible beyond
  // the cut edge. The dark groove just under the pages anchors the block.
  float bevel=max(max(-under-.003,p.y-ledge-depth+.013),wall-.052);
  vec3 lip=calf*.54+foil*(.38*corner+.53*dLobe((wall-.045)*98.));
  c=mix(c,lip,dFall(-pxY,pxY,bevel)*joint);
  float stack=arch-.272-ledge;
  float layer=under/max(.085,stack);
  float feather=layer*(1.-layer);
  float k=layer+.013*sin(7.7*v+side)*feather;
  float section=k*5.7+.041*sin(v*4.4+side);
  float groove=dLobe((fract(section)-.5)*6.6);
  float hair=sin(k*96.+.31*sin(11.*v))*dFall(.43,1.7,pxY*14./stack);
  float stain=dTap(vec2(7.*x,36.*k)+side).z;
  float trim=.54+.09*hair-.149*groove+.14*stain+.15*layer;
  float contact=smoothstep(.0,.28,layer)*(.64+.36*smoothstep(.059,.24,x));
  vec3 cut=vec3(1.,.748,.468)*trim*(.38+.62*contact);
  cut+=foil*(.07+.18*stain)*contact;
  cut*=1.-.35*dLobe((layer-.887)*29.);
  float stackSDF=max(-under+.012,max(y,wall-.007-.025*feather));
  c=mix(c,cut,dFall(-pxY,pxY,stackSDF)*smoothstep(.037,.126,x));
  // Gap between signatures, headband and folded leather endcap.
  float hollow=back-.009;
  vec3 deep=vec3(.043,.013,.012)+calf*(.52+.48*roll);
  deep+=honey*(.32+.13*sin(p.x*267.))*dLobe((hollow-.056)*72.);
  deep+=calf*1.46*dLobe((x-.073)*61.)*smoothstep(.05,.184,hollow);
  float throat=max(x-.108,max(-hollow,y));
  c=mix(c,deep,dFall(-smoothX,smoothX,throat));
  c+=foil*.65*dLobe((back+.014)*118.)*dFall(.093,.117,x);
  float facing=sin(v*3.96);
  if(inner>.0){
    vec2 uv=vec2(x/max(.76,1.-.114*y/depth),y/depth);
    vec3 leaf=parchment(uv,t,lit,2.+side,facing);
    leaf+=honey*(.32*dLobe(87.*edge)+.34*dLobe((y-depth)*87.));
    float shadeA=castShadow(side*x,uv.y,uLeaf.x);
    float shadeB=castShadow(side*x,uv.y,uLeaf.y);
    leaf*=1.-max(shadeA,shadeB);
    c=mix(c,leaf,inner);
  }
  float rim=dLobe(y/(pxY+.007));
  c+=mix(honey,whiteMint,.47)*rim*(.19+.14*shine)*smoothstep(.041,.133,x)*dFall(.99,1.01,x);
  return c;
}
`,R=`
uniform float uTier,uAspect,uA;
uniform vec4 uSpell;
uniform vec2 uLeaf;
varying vec2 vUv;
varying vec4 vInk;
${y}
void main(){
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float t=uSpell.w,opening=uSpell.z;
  float a=uSpell.x-(uA==5.?uSpell.y:.0);
  float light=smoothstep(-.24,.0,a)*(1.-smoothstep(.0,.57,a));
  float aspect=max(.24,uAspect),tight=step(.56,aspect);
  float wing=coverWidth(full,high);
  float turn=mix(uLeaf.x,uLeaf.y,position.z);
  float ease=smoothstep(.0,1.,turn+.146*(.5-uv.y)*(.36+.64*uv.x));
  float phi=ease*3.141593;
  float bow=sin(phi);
  float twist=bow*(1.13*cos(phi)+.64+.33*(1.-uv.y));
  float arc=twist*uv.x*.5;
  float sinc=abs(arc)<.0001?1.:sin(arc)/arc;
  float tilt=phi+arc-.5*twist;
  vec2 axis=vec2(cos(tilt),sin(tilt));
  float extent=uv.x*(1.-.114*uv.y);
  vec2 edge=axis*extent*sinc;
  float v=spineParam(extent);
  float pitch=coverPitch(aspect,tight);
  float h=spineHeight(v,cos(phi),t,opening);
  // The page arches in depth. Its receding corner lags the fore edge.
  float rise=edge.y*(.506-.277*uv.y)+bow*.066*sin(3.141593*uv.x);
  float y=h-.272+uv.y*(.595-.063*v)+rise;
  float screenY=(y*wing*pitch+coverLift(t,light))*(1.-.36*tight)*aspect;
  float screenX=wing*edge.x*(.49+.51*opening);
  vec4 center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(2.*screenX,2.*(crownAt(tight)+screenY)-1.,center.z/center.w,1.);
  float activeLeaf=smoothstep(.0,.145,turn)*(1.-smoothstep(.86,1.,turn));
  vInk=vec4(cos(tilt+arc),activeLeaf,light,bow);
  vUv=uv;
}`,C=`
${I}
${m}
${x}
uniform vec4 uSpell;
varying vec4 vInk;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
${b}
void main(){
  if(vInk.y<.001)discard;
  float edge=min(1.-vUv.x,min(vUv.y,1.-vUv.y));
  float rake=.73+.19*vInk.x+.205*vInk.w;
  float back=gl_FrontFacing?3.:1.;
  vec3 leaf=parchment(vUv,uSpell.w,.35*vInk.z,back,sin(vUv.x*3.96));
  leaf*=rake;
  leaf+=honey*vInk.w*dLobe((vInk.x-.07)*4.)*.115;
  leaf+=whiteMint*vInk.w*dLobe((vUv.x-.995)*93.)*.42;
  leaf+=honey*dLobe(edge*92.)*(.23+.38*vInk.w);
  leaf+=whiteMint*dLobe((vInk.x-.21)*5.2)*(.08+.13*vInk.z);
  float alpha=smoothstep(.0,.21,uReveal)*vInk.y;
  if(uTier<2.5) alpha*=dFall(1.75,2.30,uReveal);
  float m=max(leaf.r,max(leaf.g,leaf.b)),h=max(.0,m-.76);
  gl_FragColor=vec4(leaf*(1.-h*h/((.24+h)*max(.001,m))),alpha);
}
`;function D(o){const e=new q,t=[],l=[],a=[],n=12,r=30;for(let c=0;c<2;c++)for(let i=0;i<=n;i++)for(let h=0;h<=r;h++){const u=t.length/3,d=u+r+1;t.push(h/r,i/n,c),l.push(h/r,i/n),i<n&&h<r&&a.push(u,u+1,d,d,u+1,d+1)}e.setAttribute("position",new v(t,3)),e.setAttribute("uv",new v(l,2)),e.setIndex(a);const f=new S({vertexShader:R,fragmentShader:C,uniforms:o,transparent:!0,name:"Folio / free leaves",side:A,depthWrite:!1,toneMapped:!1});f.forceSinglePass=!0;const s=new M(e,f);return s.renderOrder=-1,s.visible=!1,s.frustumCulled=!1,s}const O=`
${m}
${Y}
${T}
${j}
${x}
${U}
uniform vec4 uSpell;
uniform sampler2D uSigil;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
const vec3 azur=vec3(.038,.215,.47);
${B}

// A stream leaves each edge of the spread. Travel is measured in fractions
// of the projected distance between the book and the receiving seal.
vec3 threadOfInk(vec2 p,float h,float wing,float a,float span,float t,float full,float high,float tight){
  float up=uA==5.?1.:.0;
  float s=sign(p.x);
  float x=abs(p.x);
  float v=sat(1.-p.y/h);
  float progress=mix(v,1.-v,up);
  float elapsed=a-progress*span;
  float equip=uA==3.?1.:.0;
  float field=uA==2.?1.:.0;
  float fast=uA==1.?1.:.0;
  float continuous=uA==4.?1.:.0;
  float charge=pulse3(elapsed,.159-.071*fast,.39-.17*fast);
  float smoke=pulse3(elapsed-.23,.26,.63);
  float renew=pulse3(elapsed-.59,.26,.48)*continuous;
  float entrance=smoothstep(-.26,-.02,elapsed);
  float tip=smoothstep(.0,.24,v);
  float foot=smoothstep(.74,1.,v);
  float spread=mix(wing,.411+.057*tight-.024*equip,tip);
  float flex=sin(3.14159*v);
  float pulse=.5+.27*sin(10.8*progress-2.61*t+s)+.23*sin(17.*progress-3.48*t-s);
  float stir=sin(6.4*v+2.28*t+s)*.021+sin(12.4*v-1.51*t)*.019;
  float arc=mix(spread,.283+.072*field,foot)+flex*(stir*(1.-.78*equip)+.021*charge);
  float hold=full*(.13+.14*high+.25*continuous)*(.29+1.21*pulse);
  float d=x-arc;
  float bound=smoothstep(-.073,.032,p.y)*dFall(h-.021,h+.07,p.y);
  if(abs(d)>.237||bound<.001)return vec3(.0);
  float f=progress*9.-t*2.79;
  vec4 cloud=inkCloud(vec2(f+s*.62,12.4*d));
  vec4 cell=dTap(vec2(f*3.09+s,52.*d)+cloud.xy*1.63);
  float flow=(cloud.r-.5)*.137+.022*(cell.b-.5);
  float wisp=d+.61*flow;
  float strength=(.34+.41*full+.25*high)*(charge+hold+.75*renew);
  float wildness=(.017+.019*high)*sin(f*1.67+s)+.51*flow;
  float curl=d-wildness;
  float gold=equip*.77+.17;
  vec3 centre=mix(aqua,honey,gold);
  vec3 haze=mix(azur,jade,cloud.r);
  vec3 c=haze*dLobe(wisp*8.4)*(.15+.91*cloud.g)*(.34+.89*strength+.78*smoke);
  c+=aqua*dLobe(wisp*29.)*(.12+.73*cell.x)*(.79*strength+.24*smoke);
  c+=whiteMint*dLobe((wisp+.031)*161.)*dLobe(elapsed*9.)*(.12+.62*cell.r)*high;
  c+=centre*dLobe(wisp*54.)*(.18+.69*cell.y)*(.24+strength*.69);
  float stroke=dLobe((d+.32*flow)*156.);
  c+=mix(centre,whiteMint,.39)*stroke*(.29+cell.a)*(.67*charge+.68*hold+.45*renew);
  c+=honey*dLobe(curl*195.)*(.12+.91*cell.g)*(.56*charge+hold+.41*renew);
  float glitter=motes(vec2(f*2.,d*23.+s),1.24,.62,2.1*t);
  c+=honey*glitter*(.31+strength)*dLobe(d*8.);
  if(high>.5){
    float will=d+.058*sin(1.28*f+s)+.51*flow;
    float silk=dLobe(will*48.)*(.28+.57*cell.b)+.66*dLobe(will*137.)*cell.x;
    c+=mix(azur,aqua,.57)*silk*(.67*smoke+hold+charge*.57);
    c+=sunLeaf(vec2(18.*d+s,f*1.7),t,honey,whiteMint)*(.32+strength)*dLobe(d*6.);
  }
  if(equip>.5){
    float seam=abs(d+.19*flow)-.018;
    c+=honey*dLobe(seam*251.)*(.28+strength*.73);
  }
  if(fast>.5)c+=whiteMint*glint(vec2(d,elapsed*1.9),.071)*charge;
  return c*bound*entrance*dFall(.157,.235,abs(d));
}

// The returning light is projected in the same ground plane as the seal.
// Its relief rotates slowly. The brighter pressure front only moves out.
vec3 impression(vec2 p,float a,float t,float high,float full,float px){
  float field=uA==2.?1.:.0;
  float equip=uA==3.?1.:.0;
  float continuous=uA==4.?1.:.0;
  float fast=uA==1.?1.:.0;
  float radius=.313+.061*full+.05*high+.065*field;
  float slope=mix(2.89,3.54,step(.56,uAspect));
  vec2 q=vec2(p.x,p.y*slope)/(radius*max(.79,1.-.54*p.y));
  float r=length(q);
  vec2 normal=q/max(.001,r);
  float u=sin(t*.83+.23);
  vec2 ray=spin2(.18*t+.084*u)*normal;
  float fire=pulse3(a-.057,.189,.56-.21*fast);
  float wave=sat((a+.09)/(.77+.22*field));
  float wake=wave*(2.-wave)*1.58;
  float crest=dLobe((r-wake)*15.)*smoothstep(-.12,.04,a)*dFall(.27,.82,a);
  float bloom=pulse3(a-.593,.21,.49)*continuous;
  float rest=full*(.37+.22*high+.18*continuous)*(.79+.21*sin(2.8*t+ray.x*3.));
  float charge=(.23+.41*full+.36*high)*fire+.49*bloom+rest;
  float fade=smoothstep(-.24,-.038,a);
  float drawn=smoothstep(-.319,-.046,a-.158*r);
  // Reuse the original 1024px engraving in its native channels. Project
  // once for the whole astrolabe so glyphs stay on their actual orbits.
  vec2 st=spin2(.18*t+.084*u)*q*.465+.5;
  vec3 plate=texture2D(uSigil,st).rgb;
  float shaft=dot(ray,vec2(cos(t*1.84),sin(t*1.84)));
  float inlay=.39+.61*dLobe((shaft-.64)*2.71);
  vec4 n=dTap(8.5*q+normal*.43*sin(.92*t));
  vec3 c=jade*dLobe(r*1.14)*(.47+.27*fire+.25*rest);
  c+=mix(aqua,honey,.62*equip)*plate.g*(.45+.71*charge);
  c+=mix(aqua,whiteMint,.39)*plate.r*(.98+.44*inlay+.32*charge)*drawn;
  c+=mix(honey,whiteMint,.21*fire)*plate.b*(.95+1.11*inlay+.48*high)*drawn;
  c+=jade*dLobe((r-.87)*6.)*(.13+.33*charge);
  c+=whiteMint*crest*(.33+.53*high+.44*field)*(.31+n.r);
  c+=honey*glint(p,.051+.025*high)*(.31+.91*fire+.62*rest+.46*bloom);
  float raise=p.y+.022;
  if(raise>.0){
    float height=.044+.105*full+.122*high+.193*field;
    float edge=smoothstep(.0,.055,raise);
    vec2 pos=vec2(p.x/(1.+raise*.73),raise);
    vec4 fog=inkCloud(pos*vec2(17.,4.6)-vec2(.0,1.49*t));
    float stream=pos.x+.048*(fog.z-.5);
    float beam=dLobe(stream*9.)+.53*dLobe((stream+.074)*27.)+.37*dLobe((stream-.042)*74.);
    c+=mix(aqua,whiteMint,.26)*beam*edge*dLobe(raise/height)*(.067+.68*fog.g)*(.21+charge);
    float veil=abs(stream)-radius*.79;
    c+=mix(aqua,azur,.39)*dLobe(veil*21.)*dLobe(raise/height)*(.41+fog.b)*(.37+field)*charge*edge;
  }
  return c*fade;
}

vec3 renderScene(vec2 uv){
  float px=fwidth(uv.x);
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float aspect=max(.24,uAspect),tight=step(.56,aspect);
  float a=uSpell.x,span=uSpell.y,opening=uSpell.z,t=uSpell.w;
  float start=uA==5.?a-span:a;
  float end=uA==5.?a:a-span;
  float light=pulse3(start,.24,.57);
  float base=mix(.192,.153,tight);
  float crown=crownAt(tight);
  float h=(crown-base)/aspect;
  vec2 p=vec2(uv.x-.5,(uv.y-base)/aspect);
  vec2 q=vec2(p.x,(p.y-h)/(1.-.36*tight));
  float wing=coverWidth(full,high);
  vec4 air=inkCloud(p*vec2(3.61,2.7)+vec2(.27*t,-.42*t));
  vec3 c=vec3(.006,.012,.041)+azur*(.08+.43*air.g)*air.b;
  float gap=abs(p.x)-.423-.048*sin(t+p.y*3.93);
  c+=jade*dLobe(gap*7.)*(.09+.38*air.r)*(.53+full*.33+.54*light);
  c+=aqua*dSpot(q*vec2(2.6,5.3))*(.21+.27*light)*(.59+air.a);
  c+=mix(aqua,honey,.73)*motes(vec2(21.*p.x,18.*p.y-1.26*t),1.53,.56,t*2.1)*(.12+.39*full+.27*high);
  if(abs(p.x)>.024)c+=threadOfInk(p,h,wing*(.56+.44*opening),a,span,t,full,high,tight)*smoothstep(.025,.081,abs(p.x));
  if(p.y<.59)c+=impression(p,end,t,high,full,px)*dFall(.402,.585,p.y);
  if(q.y>-.32){
    vec2 book=q-vec2(.0,coverLift(t,light));
    float pitch=coverPitch(aspect,tight);
    vec2 pos=book/(wing*vec2(1.,pitch));
    vec4 smoke=inkCloud(vec2(q.x*8.,q.y*11.-t*1.52));
    vec2 fan=vec2(q.x/(.35+max(.0,q.y)*5.6),q.y);
    float ray=dLobe(fan.x*3.91)*dLobe(fan.y*3.26);
    float streak=dTap(vec2(31.*fan.x+smoke.b,4.7*fan.y-t)).g;
    float plume=smoothstep(-.107,.0,book.y)*ray*(.29+.69*streak+.18*smoke.r);
    c+=mix(aqua,honey,.22)*plume*(.43+.89*light+.31*high);
    c=folio(c,pos,t,start,opening,light,high,full,px/wing);
    float writing=dLobe((abs(book.x)-wing*opening)*17.);
    c+=mix(honey,aqua,.44)*writing*dLobe(book.y*19.)*(.23+.7*streak)*light;
    vec2 seam=book+vec2(.0,.018);
    c+=mix(honey,whiteMint,.52)*glint(seam,.048+.024*high)*(.18+.93*light);
    c+=honey*dLobe(seam.x*85.)*dLobe(seam.y*13.)*(.07+.44*light);
  }
  return c;
}
`,V=["通常","速攻","场地","装备","永续","仪式"];function W(o){const e=o.split("·");for(let t=e.length-1;t>=0;t--){const l=e[t].trim();if(!l.endsWith("魔法"))continue;const a=V.indexOf(l.slice(0,-2));if(a!==-1)return a}return 0}function g(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function X(o,e,t,l){const a=l===1,n=a?.31:l===2?.64:l===5?.37:.56,r=a?.32:l===2?.71:l===4?.62:.54,f=e-n*(t===2?.81:1),s=r*(t===2?.85:1),c=g(e/(a?.39:.58)*(t===2?1.17:1)),i=.68*e+.48*g((f+.11)/(.39+s));return o.set(f,s,c,i)}class Z{constructor(){p(this,"u",{...P(),uSpell:{value:new z},uLeaf:{value:new F},uSigil:{value:typeof document>"u"?null:L("ygo_spell")}});p(this,"root",$(O,this.u,"Spell / illuminated manuscript"));p(this,"leaves",D(this.u));p(this,"tier",1);this.root.add(this.leaves)}setPrint(e){this.u.uA.value=W(e)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:t,visHalfH:l}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const a=this.u;a.uAge.value=a.uReveal.value=e,a.uAspect.value=t/Math.max(1e-4,l),X(a.uSpell.value,e,this.tier,a.uA.value);const{x:n,y:r}=a.uSpell.value,f=a.uA.value===5?n-r:n,s=this.tier>2&&e>=3.04,c=s?(e-3.04)%5.24/1.64:(f+.49)/.775,i=!s&&this.tier===4?(f+.19)/.79:0;a.uLeaf.value.set(Math.min(1,Math.max(0,c)),Math.min(1,Math.max(0,i))),this.leaves.visible=c>0&&c<1||i>0&&i<1,this.root.visible=!0}clear(){this.leaves.visible=!1,this.u.uLeaf.value.set(0,0),this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uSpell.value.set(0,0,0,0)}dispose(){this.clear(),this.leaves.material.dispose(),this.leaves.geometry.dispose(),this.root.remove(this.leaves),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{Z as SpellCurrent,W as spellGesture,X as spellState};
