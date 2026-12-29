var L=Object.defineProperty;var k=(i,e,a)=>e in i?L(i,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):i[e]=a;var p=(i,e,a)=>k(i,typeof e!="symbol"?e+"":e,a);import{g as z}from"./engravedSigilAtlas-CRAvrb1S.js";import{B as q,F as b,d as S,D as A,M,V as F,aM as T}from"./three-BGhJ2h_g.js";import{w as x}from"./optics-Do5rthWM.js";import{g as y,w as j,t as P}from"./particles-DPyuo4lO.js";import{c as $,m as R,a as D}from"./stage-DZKCGp9i.js";import{i as B}from"./ink-CA2BgJmN.js";import{l as C}from"./impulse-D0co8lya.js";const O=`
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
  if(seed>3.5){
    float phase=seed>5.?1.:-1.;
    float valley=length(center-vec2(.06*phase,.035));
    float sun=dLobe((radial-.066)*112.)+.82*dLobe(29.*radial);
    float longRay=dLobe((radial-.113-.032*z.x)*71.);
    star=phase<.0?sun+.73*longRay:.84*dLobe((valley-.083)*94.)+.8*dLobe((radial-.12)*108.);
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
`,w=`
float coverLift(float t,float light){return sin(1.6*t)*.005+sin(2.72*t+.3)*.002+.004*light-.002;}
// Match both inspection camera distances in RevealFraming. Fit the
// complete turn inside the clearance above the card, with no Y squash.
float coverWidth(float full,float high,float tight,float aspect){
  float tier=.226+.058*full+.032*high;
  return tier*min(1.,mix(.146,.076,tight)/(.316*aspect));
}
float crownAt(float tight){return mix(.898,.947,tight);}
`,X=`
uniform float uTier,uAspect,uA;
uniform vec4 uSpell;
uniform vec2 uLeaf;
varying vec2 vUv;
varying vec3 vPanel;
varying vec3 vLight;
${w}
const float pi=3.14159265;
float hump(float x){
  return .083*(1.-exp(-10.*x))-.096*smoothstep(.21,1.05,x);
}
vec2 hinge(float x,float y,float a){
  float c=cos(a),s=sin(a);
  return vec2(c*x-s*y,s*x+c*y);
}
void main(){
  float k=abs(position.z),side=sign(position.z);
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float t=uSpell.w,open=uSpell.z;
  float start=uSpell.x-(uA==5.?uSpell.y:.0);
  float flash=smoothstep(-.24,.0,start)*(1.-smoothstep(.0,.57,start));
  float aspect=max(.24,uAspect),tight=step(.56,aspect);
  float wing=coverWidth(full,high,tight,aspect);
  float closed=1.-open;
  const float rest=.097;
  float board=mix(rest,.5*pi,closed);
  float lag=uLeaf.y*open*(.066+.034*high);
  float u=uv.x,v=uv.y;
  float z=(.5-v)*1.276;
  float x=u;
  float turn=.0;
  float tilt=board;
  float y=0.;
  // Boards, endpapers, fore edge and the two paper cuts share corners.
  // Hinges are fixed in space even when the tips are still settling.
  if(k<4.5){
    x=u*1.036;
    y=k<1.5?-.112:-.08;
    z=(.5-v)*1.343;
    if(k>2.5){
      y=mix(-.112,-.08,v);
      z=.6715;
      if(k>3.5){x=1.036;z=(.5-u)*1.343;}
    }
  }else if(k<7.5){
    if(k>5.5)z=.638;
    if(k>6.5){x=1.;z=(.5-u)*1.276;}
    float stack=k<5.5?1.:v;
    float lift=lag*(.67+.33*x)*(.9+.1*side)*x;
    float give=.0038*x*x*sin(1.37*t+1.54*side+.94*z);
    float surface=(hump(x)+give)*open;
    // Flex fades into the binding. The bottom of the block stays seated.
    y=mix(-.08,surface+lift,stack);
    x*=1.-.23*stack*lag*lag;
  }else if(k<8.5){
    // Roll the flexible back under both boards through the actual angle.
    tilt=board*(2.*u-1.);
    y=-.113;
    x=.0;
    z=(.5-v)*1.343;
  }else if(k<9.5){
    tilt=board*(2.*u-1.);
    y=-.113*(1.-v);
    x=.0;
    z=.6715;
  }else{
    // A slightly oblique bending axis. Integrate the unit tangents of
    // each strip so the width follows its arc, even edge-on. The free
    // corner leads, then gravity pulls the trailing corner onto the stack.
    float phase=uLeaf.x;
    float e=smoothstep(.0,1.,phase+.117*(.46-v)*sin(pi*phase));
    float a=mix(rest,pi-rest,e);
    turn=sin(pi*e);
    float bend=turn*(1.82+.38*cos(pi*e)+.39*v);
    float h=.5*bend*u;
    float lengthX=u*(abs(h)<.0001?1.:sin(h)/h);
    tilt=a+.41*bend-h;
    float roll=turn*(.449+.346*v);
    x=lengthX*cos(roll);
    z+=lengthX*sin(roll);
    y=(hump(u)+.0019+.0038*u*u*sin(1.37*t+1.54*cos(a)+.94*z))*cos(pi*e);
  }
  vec2 planar=hinge(x,y,tilt);
  float X=planar.x*side,Y=planar.y;
  // A shallow three-quarter look at the closed binding resolves the
  // leather cover. Square to the reader before the paper spreads apart.
  float yaw=.485*closed*closed;
  float xx=cos(yaw)*X+sin(yaw)*z;
  float zz=cos(yaw)*z-sin(yaw)*X;
  float tip=sin(board);
  // Look down into the spread, then level with the closed cover.
  // The printed faces, boards and edges always use a single world scale.
  float pitch=mix(.771-.096*tight,.164,closed);
  float vertical=Y*cos(pitch)-zz*sin(pitch);
  float forward=zz*cos(pitch)+Y*sin(pitch);
  float magnification=1./(1.-.096*forward);
  float center=crownAt(tight);
  float scale=wing*(1.-.15*tip);
  float shift=.046-.535*tip*cos(pitch);
  float drift=coverLift(t,flash)*min(aspect,.47)*mix(1.,.46,tight);
  float sy=center+drift+scale*aspect*(vertical*magnification+shift);
  float sx=scale*xx*magnification;
  vec4 origin=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
  gl_Position=vec4(2.*sx,2.*sy-1.,origin.z/origin.w-.00027*forward,1.);
  vLight=vec3(flash,cos(tilt),turn);
  vPanel=vec3(k,side,z);
  vUv=uv;
}
`,I=`
${$}
${x}
${y}
uniform vec4 uSpell;
uniform vec2 uLeaf;
uniform float uSpread;
varying vec3 vPanel;
varying vec3 vLight;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
${O}

vec3 calfskin(vec2 uv,float layer,float side,float light){
  vec4 hide=dTap(uv*vec2(44.,67.)+side);
  float glinting=dLobe((uv.x-.61-.17*uv.y)*6.);
  vec3 leather=vec3(.19,.052,.035)*(.58+.64*hide.g+.14*glinting);
  vec3 gold=honey*(.34+.52*glinting+.26*hide.w+.36*light);
  vec2 d=min(uv,1.-uv)*vec2(1.,1.31);
  float rule=min(d.x,d.y);
  if(layer<2.5){
    float corners=dFall(.147,.163,d.x+d.y);
    float rim=dLobe((rule-.032)*137.)+.43*dLobe((rule-.062)*178.);
    float r=length((uv-.5)*vec2(1.,1.34));
    vec2 pos=(uv-.5)*vec2(1.,1.34);
    float theta=atan(pos.y,pos.x);
    float ray=pow(abs(cos(4.*theta)),8.);
    float petal=dLobe((r-.23-.031*cos(theta*8.))*94.);
    float emboss=smoothstep(.122,.287,r)*dFall(.293,.44,r)*ray;
    float print=dLobe((r-.076)*91.)+dLobe((r-.16-.046*cos(4.*theta))*104.);
    float stamp=print+.68*petal+emboss+.63*glint(pos,.099);
    leather+=vec3(.086,.053,.019)*smoothstep(.3,.92,uv.y)*(.63+.62*hide.g);
    gold*=1.13;
    if(layer<1.5)leather+=jade*.21*dFall(.068,.078,r);
    return leather+gold*(rim+corners*.73+.94*stamp);
  }
  float line=dLobe((uv.y-.43)*5.1);
  float band=dFall(.034,.047,d.x);
  return leather*(.69+.31*uv.y)+gold*(.68*line+.54*band);
}

vec3 cutEdge(vec2 uv,float side){
  float leaf=uv.y;
  float k=leaf+.028*sin(7.*uv.x+side)*leaf*(1.-leaf);
  float rib=dLobe((fract(k*2.74)-.5)*4.6)*dFall(.07,.33,fwidth(k));
  float hair=sin(k*59.)*dFall(.014,.157,fwidth(k));
  float tooth=dTap(vec2(13.*uv.x,37.*k)).g;
  float light=(.47+.39*k+.14*tooth-.215*rib+.109*hair);
  float crease=.48+.52*smoothstep(.0,.173,uv.x);
  float shadow=.65+.35*smoothstep(.0,.24,k);
  return mix(vec3(.82,.455,.153),vec3(1.,.837,.616),.65*leaf)*light*crease*shadow;
}

void main(){
  float k=vPanel.x,side=vPanel.y;
  float flash=vLight.x;
  vec2 uv=vUv;
  vec3 c;
  if(k<4.5){
    c=calfskin(uv,k,side,flash);
  }else if(k<5.5||k>9.5){
    bool sheet=k>9.5;
    float turn=smoothstep(.0,1.,uLeaf.x);
    float raised=sin(turn*3.14159);
    float tilt=sheet?vLight.y:side;
    // The verso becomes the next left page. The right page below
    // the sheet already carries the following recto as it lifts.
    float face=sheet?(gl_FrontFacing?1.:-1.):side;
    float nextSide=sheet?step(face,.0):step(.0,side)*step(.00001,uLeaf.x);
    float page=2.+face+3.*mix(uSpread,1.-uSpread,nextSide);
    float rake=.82+.18*abs(vLight.y)+.08*sin(3.7*uv.x-.42*tilt);
    c=parchment(uv,uSpell.w,flash,page,sin(3.96*uv.x));
    if(!sheet){
      float axis=cos(3.14159*turn);
      float edge=axis*.55+.146*raised*(uv.y-.18);
      float offset=(side*uv.x-edge)/(.097+.49*abs(axis));
      float shade=dLobe(offset)*smoothstep(.0,.29,raised);
      c*=1.-.49*shade;
      c+=whiteMint*flash*.68*dLobe(uv.x*5.)*(.19+.81*uv.y);
    }else{
      c+=vec3(.18,.127,.033)*vLight.z;
      c+=whiteMint*.29*dLobe(vLight.y*3.)*vLight.z;
    }
    c*=rake;
    float margin=min(1.-uv.x,min(uv.y,1.-uv.y));
    c+=honey*dLobe(margin*96.)*(.22+.27*vLight.z)*smoothstep(.05,.22,uv.x);
  }else if(k<7.5){
    c=cutEdge(uv,side);
  }else{
    float h=abs(uv.x-.5);
    float foil=dLobe((h-.34)*32.);
    float trim=dLobe((abs(uv.y-.5)-.416)*62.);
    c=vec3(.176,.042,.024)*(.54+.64*vLight.y);
    if(k<8.5)c+=honey*(.62*trim+.13*foil);
    else c=c*(1.-.7*uv.y)+honey*dLobe((uv.y-.19)*14.)*(.54+.29*foil);
  }
  float alpha=smoothstep(.0,.151,uReveal)*uHandoff;
  if(uTier<2.5)alpha*=dFall(1.75,2.30,uReveal);
  if(alpha<=.001)discard;
  float m=max(c.r,max(c.g,c.b)),h=max(.0,m-.76);
  gl_FragColor=vec4(c*(1.-h*h/((.24+h)*max(.001,m))),alpha);
}
`;function V(i){const e=new q,a=[],s=[],t=[],l=(o,n,f)=>{for(let u=0;u<=f;u++)for(let d=0;d<=n;d++){const v=a.length/3,m=v+n+1;a.push(d/n,u/f,o),s.push(d/n,u/f),u<f&&d<n&&t.push(v,v+1,m,m,v+1,m+1)}};for(const o of[-1,1])l(o,4,5),l(2*o,4,5),l(3*o,4,1),l(4*o,5,1),l(5*o,23,8),l(6*o,23,2),l(7*o,8,2);l(8,18,5),l(9,18,1);const h=t.length;l(10,32,14),e.setAttribute("position",new b(a,3)),e.setAttribute("uv",new b(s,2)),e.setIndex(t),e.setDrawRange(0,h);const c=new S({vertexShader:X,fragmentShader:I,uniforms:i,transparent:!0,name:"Folio / bound volume",side:A,depthWrite:!0,toneMapped:!1});c.forceSinglePass=!0;const r=new M(e,c);return r.userData={bound:h,all:t.length,boundToSurface:!0},r.renderOrder=-1,r.visible=!1,r.frustumCulled=!1,r}const W=`
${x}
${B}
${j}
${P}
${y}
${C}
uniform vec4 uSpell;
uniform sampler2D uSigil;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
const vec3 azur=vec3(.038,.215,.47);
${w}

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
  float wing=coverWidth(full,high,tight,aspect);
  vec4 air=inkCloud(p*vec2(3.61,2.7)+vec2(.27*t,-.42*t));
  vec3 c=vec3(.006,.012,.041)+azur*(.08+.43*air.g)*air.b;
  float gap=abs(p.x)-.423-.048*sin(t+p.y*3.93);
  c+=jade*dLobe(gap*7.)*(.09+.38*air.r)*(.53+full*.33+.54*light);
  c+=aqua*dSpot(q*vec2(2.6,5.3))*(.21+.27*light)*(.59+air.a);
  c+=mix(aqua,honey,.73)*motes(vec2(21.*p.x,18.*p.y-1.26*t),1.53,.56,t*2.1)*(.12+.39*full+.27*high);
  if(abs(p.x)>.024)c+=threadOfInk(p,h,wing*(.094+.906*sin(opening*1.570796)),a,span,t,full,high,tight)*smoothstep(.025,.081,abs(p.x));
  if(p.y<.59)c+=impression(p,end,t,high,full,px)*dFall(.402,.585,p.y);
  if(q.y>-.32){
    vec2 book=q-vec2(.0,coverLift(t,light));
    vec4 smoke=inkCloud(vec2(q.x*8.,q.y*11.-t*1.52));
    vec2 fan=vec2(q.x/(.35+max(.0,q.y)*5.6),q.y);
    float ray=dLobe(fan.x*3.91)*dLobe(fan.y*3.26);
    float streak=dTap(vec2(31.*fan.x+smoke.b,4.7*fan.y-t)).g;
    float plume=smoothstep(-.107,.0,book.y)*ray*(.29+.69*streak+.18*smoke.r);
    c+=mix(aqua,honey,.22)*plume*(.43+.89*light+.31*high)*(.19+.81*opening);
    float writing=dLobe((abs(book.x)-wing*opening)*17.);
    c+=mix(honey,aqua,.44)*writing*dLobe(book.y*19.)*(.23+.7*streak)*light;
    vec2 seam=book+vec2(.0,.018);
    c+=mix(honey,whiteMint,.52)*glint(seam,.048+.024*high)*(.18+.93*light);
    c+=honey*dLobe(seam.x*85.)*dLobe(seam.y*13.)*(.07+.44*light);
  }
  return c;
}
`,U=["通常","速攻","场地","装备","永续","仪式"];function Y(i){const e=i.split("·");for(let a=e.length-1;a>=0;a--){const s=e[a].trim();if(!s.endsWith("魔法"))continue;const t=U.indexOf(s.slice(0,-2));if(t!==-1)return t}return 0}function g(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function _(i,e,a,s){const t=s===1,l=t?.31:s===2?.64:s===5?.37:.56,h=t?.32:s===2?.71:s===4?.62:.54,c=e-l*(a===2?.81:1),r=h*(a===2?.85:1),o=l*(a===2?.81:1)+(s===5?r:0),n=g((e-o*.49)/(o*.51+.077)),f=.68*e+.48*g((c+.11)/(.39+r));return i.set(c,r,n,f)}class ee{constructor(){p(this,"u",{...R(),uSpell:{value:new T},uLeaf:{value:new F},uSpread:{value:0},uSigil:{value:typeof document>"u"?null:z("ygo_spell")}});p(this,"root",D(W,this.u,"Spell / illuminated manuscript"));p(this,"leaves",V(this.u));p(this,"tier",1);this.root.add(this.leaves)}setPrint(e){this.u.uA.value=Y(e)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:a,visHalfH:s}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const t=this.u;t.uAge.value=t.uReveal.value=e,t.uAspect.value=a/Math.max(1e-4,s),_(t.uSpell.value,e,this.tier,t.uA.value);const{x:l,y:h}=t.uSpell.value,c=t.uA.value===5?l-h:l,r=this.tier>2?Math.max(0,e-3.04):0,o=r%5.84/1.52;t.uSpread.value=(Math.floor(r/5.84)+(o>=1?1:0))%2;const n=this.tier===2?0:g((c+.13)/.192)*(1-g((c-.062)/.438)),f=o>0&&o<1;t.uLeaf.value.set(f?o:0,n),this.leaves.visible=!0,this.leaves.geometry.setDrawRange(0,f?this.leaves.userData.all:this.leaves.userData.bound),this.root.visible=!0}clear(){this.leaves.visible=!1,this.u.uLeaf.value.set(0,0),this.u.uSpread.value=0,this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uSpell.value.set(0,0,0,0)}dispose(){this.clear(),this.leaves.material.dispose(),this.leaves.geometry.dispose(),this.root.remove(this.leaves),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{ee as SpellCurrent,Y as spellGesture,_ as spellState};
