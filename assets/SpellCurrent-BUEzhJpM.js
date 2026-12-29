var w=Object.defineProperty;var L=(o,e,t)=>e in o?w(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var u=(o,e,t)=>L(o,typeof e!="symbol"?e+"":e,t);import{g as k}from"./engravedSigilAtlas-CRAvrb1S.js";import{B as q,F as d,d as S,D as A,M,V as z,aM as F}from"./three-BGhJ2h_g.js";import{w as m}from"./optics-CUrS9JAq.js";import{g as x,w as T,t as j}from"./particles-DPyuo4lO.js";import{c as I,m as P,a as $}from"./stage-DZKCGp9i.js";import{i as U}from"./ink-CA2BgJmN.js";import{l as B}from"./impulse-D0co8lya.js";const b=`
float textBlock(vec2 uv,float seed){
  vec2 pos=uv*vec2(16.,6.)+vec2(seed,.5);
  vec2 q=fract(pos)-.5;
  vec4 r=texture2D(uNoise,(floor(pos)+.5)/256.);
  float stem=abs(q.y+.23*(r.z-.5));
  float type=dLobe(stem*(4.+4.*r.x))*(.21+.79*r.w)+dLobe((q.x+.23*q.y)*8.)*dLobe(stem*3.)*r.g;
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
  float moving=.42+.42*sin(3.41*t+seed)+.14*sin(5.68*t);
  float flick=dLobe((along-moving)*6.8);
  float shade=smoothstep(-.032,.19,uv.x)*(.73+.20*fibre.x+.09*fibre.g);
  float warm=.56+.14*facing+.16*sin(uv.x*4.28+.52*facing);
  float tooth=.086*(fibre.r-.5)+.13*(dTap(uv*vec2(9.,41.)).y-.5);
  warm+=tooth;
  vec3 page=mix(vec3(.083,.036,.054),vec3(1.,.78,.422)*warm,shade);
  page*=max(.11,1.-.69*ink-.45*line);
  page=mix(page,jade*(.26+.37*lit),.81*dFall(.158,.176,radial));
  page+=honey*(.36+.19*facing)*star;
  page+=whiteMint*dLobe(34.*radial)*(.41+.68*lit);
  page+=aqua*shade*(.06+.09*uv.y+.07*fibre.b);
  page+=mix(honey,whiteMint,.44)*shade*(.36*line+.67*ink+.16)*flick*(.47+lit);
  page+=honey*(.3+.34*facing)*dLobe((uv.y-.017)*61.);
  page+=whiteMint*lit*(.76*ink+.43*line+.28)*(.83+.24*fibre.z);
  return page;
}
`,y=`
float spineHeight(float v,float side,float t,float opening){
  float drift=sin(1.67*t+side)*.016+sin(3.76*t+2.*side)*.012;
  // A rounded gutter at the binding. Paper blocks flatten towards the
  // outer boards. The free fore edge flexes independently of the cover.
  return .182*sin(3.48*v)+v*(.094+drift)+(1.-opening)*.265*v;
}
float spineParam(float x){return clamp((sqrt(x*x+.0049)-.07)*1.072,0.,1.);}
float coverPitch(float aspect,float tight){return clamp(mix(.369,.304,tight)/aspect,.48,.94);}
float coverLift(float t,float light){return sin(1.6*t)*.007+sin(2.72*t+.3)*.005+.009*light-.021;}
float coverWidth(float full,float high){return .226+.058*full+.032*high;}
float crownAt(float tight){return mix(.902,.947,tight);}
`,C=`
${y}
${b}
uniform vec2 uLeaf;
float castShadow(float x,float y,float turn){
  float k=smoothstep(.0,1.,turn+.14*(.5-y));
  float axis=cos(3.14159*k);
  float rise=sin(3.14159*k);
  float d=x-axis*.49+.094*rise;
  float shade=dLobe(d/(.067+.53*abs(axis)))*(.24+.28*abs(axis));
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
  float shade=.4+.43*sin(6.08*v+.61*t+side);
  float brass=dLobe((x-.77-.16*sin(1.67*t))*11.)+dLobe((x-.061)*26.);
  float gap=.12-.033*v+.049*dLobe(x*8.);
  float cover=y+gap;
  float trim=abs(cover+.052)-.042;
  float board=max(trim,edge-.048);
  float bevel=dLobe((cover+.02)*118.)+dLobe((cover+.078)*84.);
  float chamfer=dLobe((edge-.036)*94.);
  vec3 metal=honey*(.32+.57*brass+.27*shade);
  vec3 binding=vec3(.036,.017,.029)+jade*(.1+.16*shade)+metal*(bevel+.6*chamfer+.17);
  vec3 c=mix(air,binding,dFall(-px,px,board));
  float facing=sin(v*3.96);
  float slant=edge-.022;
  float sideEdge=max(max(-cover,slant),y-depth+.062);
  float offset=y+.009*(1.-v)*sin(8.1*v+side)+.004*(dTap(vec2(13.*v,42.*y)).x-.5);
  float leaves=.53+.17*sin(193.*offset+v*3.)+.12*sin(119.*offset-3.6*v);
  vec3 gilt=mix(vec3(.106,.047,.016),honey,(.21+.52*leaves+.09*shade)*(.69+.42*brass));
  gilt+=whiteMint*(brass+.11)*(.25+.21*leaves)*dLobe(cover*7.);
  gilt*=.49+.51*smoothstep(.0,.12,v);
  c=mix(c,gilt,dFall(-px,px,sideEdge));
  if(inner>.0){
    vec2 uv=vec2(x/max(.76,1.-.114*y/depth),y/depth);
    vec3 leaf=parchment(uv,t,lit,2.+side,facing);
    leaf+=honey*(.54*dLobe(87.*edge)+.51*dLobe((y-depth)*87.));
    float shadeA=castShadow(side*x,uv.y,uLeaf.x);
    float shadeB=castShadow(side*x,uv.y,uLeaf.y);
    leaf*=1.-max(shadeA,shadeB);
    c=mix(c,leaf,inner);
  }
  float strip=dLobe((x-.069)*37.)*dFall(.0,.046,cover)*smoothstep(-.105,-.066,cover);
  c+=metal*strip;
  // Raised diamond cabochon on the rounded front of the spine.
  vec2 cab=vec2(p.x,(p.y+.408)*.83);
  float ring=abs(cab.x)+abs(cab.y);
  vec3 socket=metal*(.34+.91*dLobe((ring-.073)*83.));
  vec3 jewel=jade*(.39+smoothstep(-.04,.04,cab.y))+aqua*dLobe((cab.y+.026)*81.);
  jewel+=whiteMint*dSpot((cab-vec2(-.011,.016))*80.);
  c=mix(c,mix(jewel,socket,smoothstep(.034,.049,ring)),dFall(.078,.097,ring));
  c+=honey*glint(cab-vec2(.0,-.07),.043)*(.51+.49*lit);
  return c;
}
`,O=`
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
  float twist=bow*(1.31*cos(phi)+.49+.42*(1.-uv.y));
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
  float rise=edge.y*(.306-.128*uv.y)+bow*.042*sin(3.141593*uv.x);
  float y=h-.272+uv.y*(.595-.063*v)+rise;
  float screenY=(y*wing*pitch+coverLift(t,light))*(1.-.36*tight)*aspect;
  float screenX=wing*edge.x*(.49+.51*opening);
  vec4 center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(2.*screenX,2.*(crownAt(tight)+screenY)-1.,center.z/center.w,1.);
  float activeLeaf=smoothstep(.0,.145,turn)*(1.-smoothstep(.86,1.,turn));
  vInk=vec4(cos(tilt+arc),activeLeaf,light,bow);
  vUv=uv;
}`,R=`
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
  float rake=.73+.24*vInk.x+.18*vInk.w;
  float back=gl_FrontFacing?3.:1.;
  vec3 leaf=parchment(vUv,uSpell.w,.35*vInk.z,back,sin(vUv.x*3.96));
  leaf*=rake;
  leaf+=honey*dLobe(edge*92.)*(.23+.38*vInk.w);
  leaf+=whiteMint*dLobe((vInk.x-.21)*5.2)*(.08+.13*vInk.z);
  float alpha=smoothstep(.0,.21,uReveal)*vInk.y;
  if(uTier<2.5) alpha*=dFall(1.75,2.30,uReveal);
  float m=max(leaf.r,max(leaf.g,leaf.b)),h=max(.0,m-.76);
  gl_FragColor=vec4(leaf*(1.-h*h/((.24+h)*max(.001,m))),alpha);
}
`;function D(o){const e=new q,t=[],l=[],a=[],n=12,r=30;for(let c=0;c<2;c++)for(let i=0;i<=n;i++)for(let h=0;h<=r;h++){const p=t.length/3,v=p+r+1;t.push(h/r,i/n,c),l.push(h/r,i/n),i<n&&h<r&&a.push(p,p+1,v,v,p+1,v+1)}e.setAttribute("position",new d(t,3)),e.setAttribute("uv",new d(l,2)),e.setIndex(a);const f=new S({vertexShader:O,fragmentShader:R,uniforms:o,transparent:!0,name:"Folio / free leaves",side:A,depthWrite:!1,toneMapped:!1});f.forceSinglePass=!0;const s=new M(e,f);return s.renderOrder=-1,s.visible=!1,s.frustumCulled=!1,s}const V=`
${m}
${U}
${T}
${j}
${x}
${B}
uniform vec4 uSpell;
uniform sampler2D uSigil;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
const vec3 azur=vec3(.038,.215,.47);
${C}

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
`,W=["通常","速攻","场地","装备","永续","仪式"];function _(o){const e=o.split("·");for(let t=e.length-1;t>=0;t--){const l=e[t].trim();if(!l.endsWith("魔法"))continue;const a=W.indexOf(l.slice(0,-2));if(a!==-1)return a}return 0}function g(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function E(o,e,t,l){const a=l===1,n=a?.31:l===2?.64:l===5?.37:.56,r=a?.32:l===2?.71:l===4?.62:.54,f=e-n*(t===2?.81:1),s=r*(t===2?.85:1),c=g(e/(a?.39:.58)*(t===2?1.17:1)),i=.68*e+.48*g((f+.11)/(.39+s));return o.set(f,s,c,i)}class Z{constructor(){u(this,"u",{...P(),uSpell:{value:new F},uLeaf:{value:new z},uSigil:{value:typeof document>"u"?null:k("ygo_spell")}});u(this,"root",$(V,this.u,"Spell / illuminated manuscript"));u(this,"leaves",D(this.u));u(this,"tier",1);this.root.add(this.leaves)}setPrint(e){this.u.uA.value=_(e)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:t,visHalfH:l}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const a=this.u;a.uAge.value=a.uReveal.value=e,a.uAspect.value=t/Math.max(1e-4,l),E(a.uSpell.value,e,this.tier,a.uA.value);const{x:n,y:r}=a.uSpell.value,f=a.uA.value===5?n-r:n,s=this.tier>2&&e>=3.04,c=s?(e-3.04)%5.24/1.64:(f+.49)/.775,i=!s&&this.tier===4?(f+.19)/.79:0;a.uLeaf.value.set(Math.min(1,Math.max(0,c)),Math.min(1,Math.max(0,i))),this.leaves.visible=c>0&&c<1||i>0&&i<1,this.root.visible=!0}clear(){this.leaves.visible=!1,this.u.uLeaf.value.set(0,0),this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uSpell.value.set(0,0,0,0)}dispose(){this.clear(),this.leaves.material.dispose(),this.leaves.geometry.dispose(),this.root.remove(this.leaves),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{Z as SpellCurrent,_ as spellGesture,E as spellState};
