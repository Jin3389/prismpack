import{M as a}from"./flow-qh_gbTwF.js";import{s as e,v as l}from"./veilMotion-7Z8-xQZI.js";import"./three-BEmFrNu2.js";import"./field-D3FLo3mY.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";import"./stage-ZeIMR09y.js";import"./spark-CUIfvYfU.js";import"./heat-D0didjbR.js";import"./leaf-D_eMu1H4.js";import"./optics-Do5rthWM.js";import"./velvetGrain-Drto3cGA.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";import"./particles-DPyuo4lO.js";function o(t){return e+`
const vec3 opal=vec3(.466,.516,.816);
const vec3 moon=vec3(1.176,1.153,1.176);
const vec3 amaranth=vec3(.738,.072,.244);
const vec3 rose=vec3(1.24,.42,.51);
vec3 renderScene(vec2 uv){
  if(uTier<1.5)return vec3(0.);
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float t=uReveal,s=13.71*uSeed;
  float air=breath(.91*t+s*.136);
  float wind=sin(.76*t+.52*sin(.52*t+s)+s);
  float rest=smoothstep(1.97,2.8,t);
  float y=uv.y,x=(uv.x-.5)*uAspect*mix(1.,-1.,step(.5,uSeed));
  float u=x-.026*sin(s)-.024*air*rest;
  float r=sqrt(u*u+.00054);
  float h=1.-y;
  float power=.49+.309*mid+.201*high;
  // First collapse at the centre. The same clock runs out along
  // both sides, then a second crest travels up from below on T4.
  float age=t-1.014*r+.124*x;
  float load=stroke(t,.036,.362,.459);
  float pull=stroke(age,.042,.346,.47);
  float crack=smoothstep(.339,.524,age);
  float burst=stroke(age,.319,.44,.723);
  float flare=stroke(age,.492,.764,1.317);
  float echo=high*stroke(t-.64*r,1.106,1.399,1.934);
  float after=high*smoothstep(1.28,1.78,t);
  float intake=rest*(.5+.5*sin(t*1.118-.49*cos(t*.715)+u*4.2));
  float back=bell((u-.082*wind)/.139);
  vec4 a=atmosphere(vec2(x*5.17+s,6.54*y-.043*t),t*.263);
  vec4 b=atmosphere(vec2(11.4*x,12.7*y+s)+1.03*a.zy,t*.41);
  float bank=sat(.45+1.37*a.y+.68*b.z);
  float cloudiness=sat(.43+1.61*a.x+.83*b.w);
  // The sky and the nearest plane lose the same ray bundle.
  float azimuth=(x-.034*wind+.139*h)/(.89+3.21*h);
  vec4 ray=cloud(vec2(azimuth*24.+s,y*1.47)+.37*a.zw+.064*t);
  vec4 fine=cloud(vec2(azimuth*71.-.086*t,y*2.41+s)+.68*ray.yz);
  float shaft=sat(.35+.86*ray.z+.61*fine.y+.58*a.z);
  vec3 hue=mix(iris,opal,sat(.61+u*1.94+a.y));
  float debt=smoothstep(.38,.64,t-.27*h-.61*r);
  float duskLight=.137+.49*load+.31*burst+.13*flare+.24*echo;
  vec3 c=coal+ink*(.152+.35*bank);
  c+=hue*(.041+.11*cloudiness)*bell((h-.39)/.431);
  c+=hue*shaft*shaft*bell(h/.53)*duskLight*(1.-.61*debt);
  float waves=t-.47-.811*h-.63*r;
  float echoWave=stroke(waves,-.18,.0,.29);
  c+=hue*(.053+.58*shaft)*echoWave*(.31+.72*bank);
  float bridge=bell((u-.16*wind+.24*h-.014)/.174);
  c+=mix(iris,amaranth,after)*bridge*shaft*bell((h-.323)/.387)*(.51*intake+.18*flare);
  // The bright face is stretched into the seam just before it opens.
  float knot=.012*a.r+.007*b.y;
  float draw=stroke(age,.317,.506,.898);
  float focus=.909-.91*x*x+.078*x+.012*wind+knot;
  float v=y-focus;
  float flight=bell((u-.043*air)/.193);
  float surge=crack*max(.002,.012+.038*flight+.042*draw+.02*flare+.009*air-.017*intake);
  float tilt=.38*u+.039*wind;
  float crest=v-surge*(.82+tilt*4.)-.019*crack*b.x;
  float base=v+surge*(1.13-tilt*4.)+.017*crack*a.z;
  vec2 q=vec2(4.51*r+.973*pull+s,27.5*v+.687*flare)+.91*a.xy;
  vec4 silk=cloud(q+b.zw*.87);
  vec4 fil=cloud(q*vec2(2.61,2.96)+.76*silk.xy+.13*t);
  float grit=sat(.42+.75*silk.r+.81*fil.y+.53*b.w);
  if(y>.36){
    vec3 distant=c;
    float split=.004*fil.g+.012*silk.z;
    float upper=crest+split;
    float lower=base-.008*silk.y+.004*fil.r;
    float d=max(upper,-lower);
    float tiltLight=smoothstep(-.021,.024,upper+lower);
    float arc=mix(.13+.63*grit,1.,tiltLight);
    float dim=sat(1.-crack*(.49+.38*draw+.18*back));
    float stain=bell((u+.123*wind)/.093);
    float edge=falloff(d,clamp(.64*fwidth(d),.0011,.0049)+.00079);
    float scatter=falloff(d,.014+.011*bank);
    float light=(.29+.64*back+.47*grit)*arc;
    float heat=(.59+.66*pull+1.81*burst+.29*flare+.86*echo+.43*stain)*light;
    float slit=smoothstep(-.003,.004,d);
    vec3 sky=hue*(.13+.57*cloudiness)*bell((v-.006)/.101);
    sky+=opal*(.09+.67*shaft)*bell(v/.102)*(.28+load+.19*flare);
    sky+=moon*back*bell(v/.028)*(.39+1.37*load);
    sky*=(.26+.32*heat)*dim;
    c+=sky*slit;
    c*=1.-.981*crack*(1.-slit);
    vec3 tint=mix(iris,opal,sat(.41+1.13*a.g+u*1.1));
    c+=heat*(tint*scatter*(.43+.78*grit)+moon*edge*(.63+.92*bank));
    float bow=v+.89*surge-.53*x*x-.031*a.g;
    float splinter=falloff(bow,.002+fwidth(bow)*.44);
    c+=crack*mix(iris,pearl,.64*grit)*splinter*grit*back;
    float touch=falloff(v,.004)*burst;
    c+=moon*(1.4*touch+bell(v/.018)*burst)*bell((age-.423)/.051);
    c+=opal*flare*bank*falloff(upper-.032-.07*b.y,.018);
    float recoil=stroke(age,.476,.715,1.3);
    c+=crack*iris*bell((lower+.031)/.073)*bank*(.16+.47*recoil);
    float fracture=lower+.02+.046*b.x-.017*silk.z;
    c+=crack*glow*falloff(fracture,.003)*grit*grit*(.27+recoil);
    float trace=d-.023-.071*b.z-.022*silk.g;
    c+=heat*opal*falloff(trace,.006)*grit*slit;
    c+=moon*bell(v/.0029)*back*(2.87*load+1.61*burst)*(1.-crack);
    float gleam=falloff(v+.014*x,.01)*bell(u/.143);
    c+=vec3(1.32,1.21,1.13)*gleam*load*1.51;
    c=mix(distant,c,smoothstep(.374,.51,y));
  }
  // The shock crosses the ground after the tips of the far break.
  float btm=y-.168+.96*u*u+.052*x+.026*a.w;
  float foot=btm-.051*echoWave+.011*air;
  vec4 rock=cloud(vec2(x*12.42+s,37.5*foot)+b.yx*1.47+.073*t);
  float receive=foot+.019*rock.x+.029*b.w;
  float frost=sat(.44+1.29*rock.w+.94*b.g);
  float lost=smoothstep(.49,.71,t-.86*r);
  float bounce=.67+.69*load-.42*lost+.593*echoWave+.13*intake;
  bounce+=rest*(1.-high)*(.14+.18*back);
  c+=hue*bell(foot/.077)*bounce*(.09+.43*frost);
  c+=bounce*opal*falloff(receive,.012)*(.21+frost);
  c+=moon*falloff(receive,.0021)*frost*frost*bounce;
${t}  // Inverse diffraction. At the moment of failure the rays contract
  // into the same dark point that took the light. Only the second
  // rupture is deep enough to preserve the impression.
  float struck=stroke(t,.343,.491,.944)*(.77+.23*mid);
  float occult=high*smoothstep(1.533,1.817,t);
  float scar=high*stroke(t,1.592,1.82,2.378);
  float magnitude=struck+occult*(.63+.25*intake+.32*scar);
  float pre=stroke(t,.063,.327,.409)+high*stroke(t,1.46,1.62,1.775);
  vec3 hueEdge=mix(glow,rose,occult);
  if(y>.491 && (pre+magnitude)>.0){
    vec3 uncut=c;
    vec2 p=vec2(u+.031*after-.014*wind,v+.021*after+.009*air);
    p.y+=.027*p.x+.38*p.x*p.x;
    p.x+=.174*p.y+.79*p.y*p.y;
    float l=length(p);
    float ax=abs(p.x+.006*silk.r+.012*a.x)+.299*p.y*p.y;
    float ay=abs(p.y+.002*fil.r+.017*b.g)+.14*p.x*p.x;
    float oblique=abs(.67*p.x-.746*p.y+.007*a.x);
    float crossRay=abs(.64*p.x+.77*p.y+.006*silk.g);
    float lines=min(ax,min(ay,.003+min(oblique,crossRay)));
    c+=pre*moon*falloff(lines,.003)*bell(l/.086)*(.73+bank);
    c+=pre*moon*bell(l/.021)*2.7;
    float core=.046*magnitude;
    float bladeX=ax-.72*core*falloff(p.y,.037);
    float bladeY=ay-.857*core*falloff(p.x,.066);
    float spike=min(oblique,crossRay)+.127*l-core*.44*falloff(l,.042);
    float depth=min(min(bladeX,bladeY),spike);
    float fault=min(depth,l-core*.811);
    float local=bell(l/.088);
    float splitRay=bell(l/.146)*falloff(lines,.009+.01*bank);
    fault+=local*(.009*silk.r+.003*fil.g+.014*a.y)-.0017;
    float width=clamp(.61*fwidth(fault),.0011,.0047);
    float mask=smoothstep(.013,.66,magnitude)*bell(l/.179);
    float night=1.-smoothstep(-width-.003,width+.001,fault);
    c+=mask*hueEdge*falloff(fault,.018)*(.25+.58*bank);
    c+=mask*moon*falloff(fault,width+.001)*(.19+.76*grit);
    c*=1.-night*mask;
    c+=hueEdge*splitRay*.317*mask*(1.-night)*grit;
    float thorn=falloff(p.x,.0019)*bell(p.y/.117);
    float brace=falloff(p.y,.0019)*bell(p.x/.126);
    c+=mask*(thorn+brace)*hueEdge*(.14+.28*bank)*(1.-local);
    c+=hueEdge*falloff(fault+.004,.003)*mask*.19*grit;
    c=mix(uncut,c,smoothstep(.505,.633,y));
  }
  float shadow=bell((u+.023)/.048)*bell((y-.155)/.068);
  float mirrorU=u+.018+.029*rock.x+.17*receive;
  float nearLight=falloff(receive,.006)*bell(mirrorU/.109);
  float trail=falloff(mirrorU,.007+abs(receive)*.038)*bell(receive/.053);
  c+=hueEdge*pre*(nearLight+.63*trail)*(.13+.71*frost);
  c*=1.-shadow*magnitude*.85;
  return c*power*smoothstep(.0,.116,y)*(1.-.31*smoothstep(.961,1.,y));
}
`}const s=`
  if(high>.5 && t>1.015){
    // Field.uCard describes the resting projection. Moving or hiding the
    // card uncovers the same source, even after the launch has finished.
    vec2 p=uv-.5*(uCard.xy+uCard.zw);
    p.x*=uAspect*mix(1.,-1.,step(.5,uSeed));
    float span=length(p);
    vec2 axis=p*inversesqrt(.00126+dot(p,p));
    float highRay=smoothstep(-.061,.083,p.y);
    float side=axis.x*axis.x;
    float spread=smoothstep(.016,.183,span);
    float opening=smoothstep(1.21,1.79,t);
    float shift=.169*sin(.8*t+s)+.074+.29*opening;
    float x1=p.x-.23*p.y+.47*p.y*p.y;
    float y1=p.y+shift*p.x-(.16+1.29*opening)*p.x*p.x;
    float twist=.81*span+.053*sin(.76*t+1.98*s);
    vec2 dir=vec2(x1+twist*y1,y1-twist*x1)*inversesqrt(.0064+dot(p,p));
    vec4 strands=cloud(dir*2.35+.46*a.zy+vec2(.113*t,s));
    vec4 floss=cloud(dir*6.47+strands.wz+.67*b.yx-.115*t);
    float rayLight=sat(.461+spread*(.75*strands.y+.61*floss.b+.37*a.x));
    float clear=sat(.47+spread*(.81*strands.x+.74*a.z+.41*b.w));
    // Light is carried farther along the folds, leaving the spaces
    // between them dark. The centre and both flanks use the same clock.
    float lane=y1+.087*span*strands.g+.017*spread*b.y;
    float vault=x1-.216*span*a.x+.029*spread*b.g;
    float fan=bell(lane/(.006+.294*span));
    float beam=bell(vault/(.013+.279*span));
    float route=.48*strands.w+.135*floss.g+.293*a.y;
    float travel=span*(1.83-.28*side-.13*highRay+.128*axis.x+route-.301*fan-.27*beam);
    float localTime=t-1.015-travel;
    float send=stroke(localTime,.0,.142,.496);
    float wake=stroke(localTime,.094,.361,.92);
    float idle=rest*(.25+.22*sin(.937*t-6.27*span+.61*s));
    float shade=bell((span-.21)/.152);
    float seedFlash=stroke(t,1.015,1.104,1.339);
    float fire=send*(.104+.95*fan+.551*beam)+wake*(.06+.148*beam);
    float transmitted=(.34+.81*rayLight)*(.34+.83*clear);
    float source=bell(span/.011)+falloff(y1,.0027)*bell(p.x/.037)
                +.64*falloff(x1,.0038)*bell(p.y/.038);
    float lip=lane+.087*span-.009*spread*floss.b;
    float fringe=falloff(lip,.0031+.018*span);
    float emberLight=falloff(vault-.093*span,.0042+.029*span);
    float veil=smoothstep(-.091,.007,receive)*(1.-smoothstep(-.003,.06,v));
    float seam=(.23+.91*fringe)*fan+.52*emberLight*beam;
    vec3 flareColour=mix(amaranth,rose,.24+.43*rayLight);
    vec3 light=amaranth*shade*(.11+.23*rayLight)*wake;
    light+=flareColour*fire*transmitted;
    light+=rose*send*seam*(.29+.79*clear);
    light+=moon*send*fan*fringe*.44*rayLight;
    light+=amaranth*idle*transmitted*shade*(.57+.69*fan);
    // The nearer fold travels on the underside. A glancing ray catches
    // the low edge a beat later, when the middle has already gone dark.
    float lower=p.y+(.14+.48*opening)*abs(p.x)+.083*span*strands.b+.018*spread*b.r;
    float strip=falloff(lower,.006+.012*spread);
    float deep=stroke(t-1.091-span*(1.31-.156*axis.x+route*.51),.0,.148,.529);
    float backlit=bell((lower-.018*spread)/(.009+.055*spread));
    float plate=smoothstep(-.041,.016,lower);
    light*=1.-deep*(.63*plate+.11);
    light+=deep*amaranth*backlit*(.32+.54*clear);
    light+=deep*rose*strip*(.19+.83*rayLight)*side;
    c+=veil*light+rose*source*seedFlash*smoothstep(.0,.042,t-1.015-.51*span)*1.24;
    // Only the arriving light reveals the crests overhead and below.
    // The plane closest to the viewer occludes the receding light.
    float surface=t-1.015-span*(1.46+.11*axis.x+.277*a.g);
    float arrival=smoothstep(.048,.247,surface);
    float impact=stroke(surface,.041,.214,.721);
    float shear=y-.873+.27*u-1.26*u*u;
    shear-=.016*a.b+.011*b.z+.004*fil.y+.023*wind;
    float width=clamp(.61*fwidth(shear),.0012,.0058);
    float line=falloff(shear,width+.00069);
    float bleed=falloff(shear,.019);
    float face=1.-smoothstep(-width,width,shear);
    float force=(arrival*(.46+.16*intake)+.71*impact)*(.41+.91*grit);
    float tier=bell((y-.86)/.206);
    c*=1.-face*arrival*(.19+.66*tier);
    c+=force*amaranth*bleed*(.87+bank);
    c+=force*mix(rose,pearl,bank)*line*(.72+frost);
    float flash=bell((x-.129*sin(t*1.149))/.057);
    c+=force*rose*falloff(shear+.013+.023*b.w,.005)*grit*flash;
    c+=force*pearl*falloff(shear,.004)*flash*(.68+.82*bank);
    float front=receive+.016+.081*u+.091*u*u+.021*rock.b+.021*air;
    float recoil=arrival+.56*impact;
    c+=recoil*amaranth*falloff(front,.024)*(.39+frost)*(.56+.39*intake);
    c+=recoil*rose*falloff(front,.0037)*frost*(.17+.56*intake);
  }
`,i=o(s);function r(t=""){return e+`
const vec3 gilt=vec3(1.34,.772,.282);
const vec3 ivory=vec3(1.22,1.082,.866);
const vec3 bronze=vec3(.56,.189,.132);
const vec3 plum=vec3(.261,.092,.277);

float weld(float a,float b,float k){
  float h=max(0.,k-abs(a-b));
  return min(a,b)-.25*h*h/k;
}
float limb(vec2 p,vec2 a,vec2 b,float w,float r){
  vec2 d=b-a;
  float f=sat(dot(p-a,d)/max(.00001,dot(d,d)));
  return length(p-a-f*d)-mix(w,r,f);
}
// A rounded ridge. The projected surface normal keeps this relief locked
// to each phalanx while the finger curls, even in the half-speed preview.
float roll(vec2 p, vec2 a, vec2 b, float w, float r){
  vec2 d=b-a;
  float f=sat(dot(p-a,d)/max(.00001,dot(d,d)));
  vec2 n=(p-a-f*d)/mix(w,r,f);
  float z=sqrt(max(0.,1.-dot(n,n)));
  float light=sat(dot(n,vec2(-.61,.72))+.29*z);
  return light*light*smoothstep(.01,.51,z);
}
// Each finger has its own foreshortening. The last segment curls down
// behind the ridge, while the knuckle takes the load on the near side.
vec3 hook(vec2 p,float j,float w,float height,float tilt,float hold){
  float span=1.-hold;
  float side=1.1*j;
  float reach=span*(.163+.23*j);
  vec2 root=vec2(.723*j-.094,-.414-.29*j*j);
  vec2 seat=vec2(j-.059+.115*j+.019*span,-.171+.84*tilt-.24*j*j);
  vec2 arch=vec2(j+.035+tilt+.12*span*side,height*.31+.046*span);
  vec2 end=vec2(j-.028+reach,height+.103*span+.104*j*span);
  vec2 turn=vec2(j-.105+reach+.038*span,height*.796+.214*span);
  vec2 tip=vec2(j-.179-.047*j+reach-.021*span,-.211+(.511+.39*height+.077*j)*span);
  float forward=weld(limb(p,root,seat,w*1.31,w*.785),limb(p,seat,arch,w*.819,.613*w),.061);
  float back=weld(limb(p,arch,end,.671*w,.597*w),limb(p,end,turn,.621*w,.471*w),.053);
  back=weld(back,limb(p,turn,tip,w*.499,.003),.028);
  float joint=roll(p,root,seat+vec2(0.,.079),1.281*w,.672*w);
  float crest=roll(p,seat-.018,arch,.812*w,.61*w);
  float claw=roll(p,arch-.015,end,.665*w,.605*w);
  float below=roll(p,end,tip,.635*w,.017);
  return vec3(forward,back,max(max(joint*.45,crest*.78),max(.87*claw,.44*below)));
}
vec4 handShape(vec2 p,float fist,float strain){
  float lift=1.-fist;
  vec2 heel=vec2(-.207,-.65);
  vec2 wrist=vec2(-.734-.17*strain,-1.57);
  float palm=limb(p,wrist,heel,.146,.213);
  palm=weld(palm,limb(p,heel,vec2(-.103,-.48),.206,.29),.137);
  palm=weld(palm,limb(p,vec2(-.276,-.401),vec2(.191,-.431),.184,.193),.116);
  vec3 i=hook(p,.464,.094,.23,.103,smoothstep(.04,.98,fist));
  vec3 m=hook(p,.192,.11,.341,.028,smoothstep(.0,.78,fist));
  vec3 r=hook(p,-.083,.096,.219,-.012,smoothstep(.125,.91,fist));
  vec3 l=hook(p,-.317,.078,.128,-.034,smoothstep(.26,1.,fist));
  float digits=weld(min(i.x,m.x),min(l.x,r.x),.026);
  float nails=min(min(i.y,m.y),min(l.y,r.y));
  vec2 jnt=vec2(-.538-.163*lift,-.383-.086*lift);
  vec2 nail=vec2(-.645-.157*lift,-.122-.076*lift);
  vec2 tip=vec2(-.418-.241*lift,-.018+.156*lift);
  float thumb=weld(limb(p,heel,jnt,.176,.114),limb(p,jnt,nail,.116,.067),.081);
  thumb=weld(thumb,limb(p,nail,tip,.072,.004),.05);
  float front=weld(weld(palm,digits,.109),thumb,.092);
  float muscle=max(roll(p,heel,jnt,.176,.114)*.67,roll(p,jnt,nail,.116,.07));
  float pad=max(muscle,roll(p,nail,tip,.075,.008));
  float phal=max(max(i.z,m.z),max(r.z,l.z));
  float ridge=roll(p,wrist,heel,.156,.223);
  float back=max(roll(p,heel,vec2(-.047,-.209),.221,.204),ridge);
  float light=max(max(pad,phal*(1.-smoothstep(.0,.052,-thumb))),.39*back);
  return vec4(front,nails,thumb,light);
}
float dent(float pos,float j,float width){
  return bell((pos-j)/width);
}
vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float s=uSeed*13.37;
  float air=breath(.71*t+s);
  float power=.56+.23*mid+.21*high;
  float a=t*mix(1.62,1.,mid);
  float x=(uv.x-.5)*uAspect;
  float y=1.-uv.y;
  // h increases from upper left to lower right. Both the hand and the
  // material are expressed in this frame, including during a side swipe.
  float h=y+.329*x-.244*x*x;
  float reach=smoothstep(.055,.924,a);
  float hookIn=smoothstep(.766,1.102,a);
  float flex=smoothstep(1.095,1.485,a);
  float pull=smoothstep(1.415,2.557,a);
  float slip=smoothstep(2.53,2.849,a);
  float tension=hookIn*(1.-slip);
  float band=.071;
  float radius=.137+.014*high;
  float turn=stroke(a,.69,.898,1.14);
  float cx=mix(.419*uAspect,-.042,reach)+.019*flex+.179*pull+.134*slip;
  float anchor=band+.009*hookIn+.032*flex+.772*pull;
  float handAt=anchor+.959*(1.-reach)+.008*turn+.228*slip;
  float width=radius*(1.+.26*(1.-hookIn)-.118*flex+.106*slip);
  float ab=(cx-x)/width;
  vec2 p=vec2(ab,(handAt-h)/(.139+.017*high));
  float grip=tension;
  float weight=smoothstep(.034,.23,a)*(1.-smoothstep(2.46,2.854,a));
  float wrist=stroke(a,.867,1.533,2.657);
  vec2 layer=vec2(x+.25*(.52-y),h);
  vec4 gas=atmosphere(layer*vec2(5.56,7.07)+s,t*.324);
  vec4 body=vec4(2.);
  float tendon=0.;
  float fog=0.;
  if(weight>.001&&p.y<1.45&&p.y>-2.64&&abs(p.x)<2.24){
    float plume=1.-smoothstep(-1.78,-.53,p.y);
    vec4 vapor=cloud(vec2((p.x-p.y)*7.23+s,4.25*p.y+.57*t));
    vec2 q=p;
    // Roll the palm over the lip as the flexors pull taut. Close the
    // remaining space between the palm and the wrapped fingertips.
    q.x+=.157*bell((q.y+.26)/.46)*(1.-reach);
    q.y*=1.+.23*flex*grip*bell((q.y+.056)/.537);
    q.x+=.019*grip*bell((q.y+.34)/.26);
    q.x-=(.14*(1.-reach)+.23*wrist)*min(0.,q.y+.06);
    q+=gas.rg*(.022+.47*plume)+vapor.xz*(.007+.164*plume);
    q.x+=.105*(1.-smoothstep(-.64,-.12,q.y))*gas.z;
    q.y+=.84*q.x*q.x*(.14*grip+.075)*(1.-plume);
    body=handShape(q,grip,wrist);
    vec2 knuckle=q-vec2(-.215,-.711);
    float bend=knuckle.x-.43*knuckle.y;
    float track=bend/(1.+1.49*knuckle.y*knuckle.y)+.03*vapor.x;
    float relief=falloff(track-.435*knuckle.y,.037)+.81*falloff(track+.092*knuckle.y,.034)
                +.64*falloff(track+.52*knuckle.y,.029);
    tendon=relief*bell((q.y+.45)/.27)*(.79+.88*vapor.y);
    fog=weight*smoothstep(-1.82,-.718,p.y+plume*(gas.z*.967+.27*vapor.x));
  }

  // The grab translates exactly with the knuckles. Outside that grip
  // inertia holds the loose material back before the ends catch up.
  float farSide=abs(x-cx);
  float freeEdge=smoothstep(.046,.33,farSide);
  float held=1.-smoothstep(.48,1.37,abs(ab));
  float lag=freeEdge*(.228-.102*smoothstep(cx-.01,cx+.024,x))*(1.-smoothstep(2.20,2.62,a));
  float draw=smoothstep(1.415,2.557,a-lag);
  float line=mix(band,band+.009*hookIn+.032*flex,held*(1.-slip))+.772*draw+.041*slip;
  float snap=stroke(a,2.455,2.696,3.067);
  line-=.071*slip+(.028+.037*high)*snap*bell((x-.092)/.141);
  float dents=dent(ab,.485,.109)+dent(ab,.191,.099)+.94*dent(ab,-.111,.093)+.76*dent(ab,-.417,.078);
  float folds=sat(dents)*tension;
  float bunch=dent(ab,.313,.054)+dent(ab,.012,.059)+dent(ab,-.288,.06)+.7*dent(ab,-.526,.058);
  line+=.014*folds-.007*grip*bunch-.009*grip*dent(ab,-.588,.112);
  float slack=1.-held*tension;
  float drag=(.046*flex+.147*draw)*(1.-slip);
  float ground=h-line;
  float influence=bell(ground/.223);
  vec2 stretched=vec2(layer.x-drag*held*.284*influence,h-(line-band)*.094*influence);
  vec4 fibre=atmosphere(stretched*vec2(4.61,16.43)+gas.zw*1.19+s+vec2(-.17*t,folds*.49),.673*t);
  vec4 silk=cloud(stretched*vec2(6.1,63.)+s+.96*fibre.zw-.22*t);
  float d=ground-slack*(.063*gas.y+.035*fibre.x+.004*silk.x)-.0018*fibre.x;
  float fine=sat(.38+1.61*fibre.w+.61*silk.b);
  float lit=sat(.37+gas.b+.97*fibre.x+.41*silk.y);
  float crest=falloff(d,.011-.005*tension);
  float ray=falloff(d,clamp(.64*fwidth(d),.00132,.0039));
  float vein=bell((fibre.r+.16*silk.a+.081)/.068);
  float heat=.88+.345*folds+.234*stroke(a,.832,1.181,1.691)*held+.46*snap;
  float scorched=1.-smoothstep(-.06,.019,d);
  vec3 hull=coal+vec3(.029,.034,.081)*(.31+.29*gas.y);
  vec3 metal=mix(vec3(.362,.391,.614),ivory,sat(.406+1.91*gas.g));
  vec3 cloth=metal*(.084+.81*lit*lit+.27*vein*lit)*(.54+.44*bell(ground/.264));
  cloth+=mix(plum,dusk,.5+gas.y)*(.123+.341*fine);
  cloth+=gilt*(.084+.6*vein)*lit*lit;
  vec3 violet=mix(plum,iris,sat(.28+.82*fibre.y+1.72*gas.b+.15*high));
  float cut=h-band-.021+.048*gas.y+.017*fibre.z;
  float born=smoothstep(1.207,1.952,a);
  float ridge=falloff(cut,.048);
  vec3 scuff=violet*(.074+.65*fine)*ridge;
  scuff+=glow*falloff(cut,.0027)*(.09+fine*fine);
  scuff+=dusk*(.057+.174*lit)*bell((h-.34)/.44);
  scuff+=plum*(.013+.14*lit*lit);
  hull+=power*(cloth*(1.-scorched)*(1.-.84*slip)+scuff*born*(.79+.16*air));
  float live=1.-smoothstep(2.107,2.937,a);
  float core=bell((x-.046-.013*air)/.102);
  float remnant=(.22+.75*high)*(.26+.9*core)*(.77+.17*air+.53*snap);
  float pulse=mix(remnant,heat,live);
  vec3 fire=gilt*(.41+.66*fine)*crest+ivory*ray*(.9+fine);
  fire+=mix(bronze,gilt,lit)*(.175+.72*vein)*falloff(d,.069)*(.24+.91*fine);
  fire+=high*core*(1.-live)*(.45+.94*lit)*gilt*falloff(d,.037);
  vec3 flame=power*fire*pulse;
  hull+=power*violet*(.131+.57*lit)*falloff(d+.024,.047);
  // Striations run up to a pinched edge, trailing its motion.
  float load=held*tension;
  float drape=bell((d-.007)/.065);
  float rib=falloff(d-.009-.012*folds,.00188);
  hull*=1.-.78*load*drape;
  hull+=load*drape*(gilt*folds*(.091+.416*lit)+violet*(.041+.23*fine));
  flame+=load*ivory*(.91*ray+.76*rib)*(.54+lit);
  flame+=load*gilt*bell((d-.003)/.006)*(.44+.59*folds);
  // For T4 the held sheet splits away from its deeper reflection.
  // The outer layer stays pinned until the release, then springs back.
  float after=high*stroke(a-.28*farSide,1.35,2.35,3.57);
  float gap=(.107*stroke(a,1.28,2.047,2.718)*freeEdge+.082*snap);
  float torn=d+gap+.011*fibre.g*freeEdge;
  float flash=falloff(torn,.00236)+.6*falloff(torn,.011);
  flame+=after*mix(glow,ivory,snap)*flash*(.11+.87*fine)*smoothstep(.001,.037,gap);
  hull+=high*snap*core*bronze*falloff(d,.094)*(.32+.76*fine);
  // Give the torn lip a lit top and a recessed lower face. The undercut
  // stays behind the palm, including in a paused frame or a sideways drag.
  float thinEdge=falloff(d,.00188);
  float recess=smoothstep(.001,.007,d)*falloff(d-.007,.016);
  float tight=load*bell(d/.081);
  hull*=1.-tight*(.33+.60*recess);
  flame=mix(flame,gilt*(.31*falloff(d,.006)+.074*lit)+ivory*thinEdge*(1.41+.63*lit)
        +bronze*falloff(d-.011,.0022)+violet*.081*fine,tight*.96);
${t}  if(weight>.001){
    float front=body.x*width;
    float nail=body.y*width;
    float dist=min(front,nail);
    float aa=clamp(fwidth(dist),.00063,.00202);
    float through=smoothstep(.52,.94,grip)*smoothstep(-.003,-.00045,d);
    float shade=1.-smoothstep(-aa,aa,dist);
    shade=mix(shade,1.-smoothstep(-aa,aa,front),through);
    float edge=falloff(dist,.00193);
    float halo=falloff(dist,.017);
    float crease=falloff(front,.0046)*crest;
    float hookLight=bell((p.y+.056)/.094);
    vec3 accent=mix(iris,glow,.29+.46*fine);
    vec3 rim=mix(accent,gilt,hookLight*tension*.64);
    float anatomy=falloff(dist+.006,.0044)*sat(.46+.68*gas.g+.69*fibre.r);
    vec3 shadow=vec3(.006,.004,.018)+dusk*halo*(.053+.131*lit)+ink*.16*fine;
    shadow+=accent*anatomy*(.09+.175*wrist)*bell((p.y+.2)/.49);
    vec3 relief=mix(vec3(.337,.241,.586),vec3(1.08,.527,.27),.915*falloff(d,.027));
    shadow+=relief*body.w*(.28+.19*grip+.16*fine+.14*lit);
    shadow+=mix(iris,glow,.46)*(.113+.059*grip)*tendon;
    shadow+=dusk*(.047+.14*lit)*bell((p.y+.46)/.326);
    hull+=fog*accent*halo*(.104+.43*lit);
    hull=mix(hull,shadow,shade*fog);
    float seam=falloff(body.z*width,.0024)*bell((p.y+.152)/.102);
    hull+=rim*fog*(edge*(.076+.29*fine)+.045*halo*hookLight+.22*seam);
    // One continuous lip passes in front of the curled ends, through
    // the gaps, but behind the knuckles and the opposed thumb.
    float cover=shade;
    // Keep the hot wire on the far side of each fingertip. Its broad
    // glare must never burn through a finger before it reaches the rim.
    float behindHand=1.-smoothstep(-aa,aa,dist);
    float hidden=1.-smoothstep(-.003,-.00045,d);
    float pinch=falloff(nail,.0036)*falloff(d,.0027);
    cover=max(cover,behindHand*hidden);
    flame+=load*ivory*pinch*.74;
    flame*=1.-cover*fog;
    flame+=fog*grip*ivory*crease*(.35+fine)*1.12*(1.-cover*.85);
  }
  return (hull+flame)*(.28+.72*(1.-smoothstep(.852,.995,y)));
}
`}const f=r(`
  float onset=smoothstep(1.105,1.72,a);
  float wake=onset*(.54+.227*mid+.233*high);
  if(wake>.0001){
    float fromLeft=uv.x;
    float reachUnder=.232+.152*mid+.641*high;
    float progress=.235*onset+.765*pull;
    float follow=smoothstep(1.67,3.16,a);
    float extent=progress*reachUnder+.032*follow;
    float leading=extent-(.792+.17*high)*fromLeft*mix(.465,uAspect,.42);
    // Lofted folds run in the direction of the pull. Keep this field
    // independent of the palm so its position never swims with the card.
    vec2 advect=vec2(8.4*(x-.26*y),3.46*(h-.22*extent));
    vec4 fold=cloud(advect+s+.82*gas.zw+vec2(.047*t,-.083*t));
    vec4 branch=cloud(advect*vec2(2.7,1.9)+.89*fold.yx+.78*gas.xy+s-.085*t);
    float fray=.188*gas.x+.116*fold.y+.063*branch.z+.021*fibre.z;
    float downwind=leading-y+fray+.009*air;
    float wakeEdge=-d-.012+.031*gas.y;
    // Round the junction between the free cloud edge and the torn rim.
    float tie=max(0.,.082-abs(downwind-wakeEdge));
    float exposed=min(downwind,wakeEdge)-tie*tie/.328;
    float nib=smoothstep(-.047,.038,exposed);
    float deep=1.-falloff(max(exposed,0.),.145);
    float coreLoss=wake*nib*(.59+.34*deep+.07*high);
    float backing=1.-smoothstep(-.08,-.013,d);
    float frontGlow=falloff(exposed,.021);
    float tangle=bell((exposed-.023*branch.r+.013*fold.w)/.0049);
    vec3 bruise=mix(iris,plum,sat(.43-.7*gas.y+.4*fold.w));
    float grit=sat(.316+.91*branch.g+.79*fold.y+.52*gas.b);
    vec3 fringe=bruise*((.106+.43*grit)*frontGlow+.48*tangle*grit*grit);
    // A single seam of the original violet backing survives on T3.
    // After the recoil, only a trace at the far right returns on T4.
    float remnantSide=smoothstep(.46,1.,fromLeft)*smoothstep(2.82,4.15,a);
    float sideLight=(mid-high)*(.26+.36*fromLeft)+high*remnantSide*.23;
    coreLoss*=1.-.61*sideLight;
    hull+=scuff*born*sideLight*(.57+.21*air);
    hull=mix(hull,vec3(.001,.0004,.003)*(.9+.25*air),coreLoss);
    hull+=fringe*backing*wake;
    flame*=1.-coreLoss*backing;
  }
`),c=e+`
const vec3 abyss=vec3(.014,.009,.031);
const vec3 violet=vec3(.20,.091,.318);
const vec3 wine=vec3(.53,.063,.169);
const vec3 tarnished=vec3(.79,.381,.287);
const vec3 platinum=vec3(1.09,1.026,.964);
const vec3 opal=vec3(.461,.561,.731);

vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float attached=step(2.5,uB);
  float amt=.58+.244*mid+.176*high;
  float load=smoothstep(.035,.61,t);
  float air=breath(.69*t+.27);
  float side=mix(1.,-1.,step(.5,uSeed));
  float x=(uv.x-.5)*uAspect*side;
  float y=uv.y-.498;
  float seed=uSeed*13.6;
  float drift=sin(.31*t+seed)*.012;
  // Distant veins. A bend in the luminous film changes its incidence
  // above and below the card. Perturb in material space, before the cut.
  float bend=x-.069*sin(6.09*y+.37)+drift;
  vec2 p=vec2(bend-.275*y,y+.137*x);
  vec4 fibre=atmosphere(p*vec2(3.56,4.1)+seed,t*.177);
  vec2 q=p+fibre.zy*vec2(.24,.163);
  vec4 fold=atmosphere(q*vec2(6.8,6.1)+vec2(1.41,seed)+fibre.xw*.91,t*.203);
  vec4 thread=atmosphere((q+fold.xz*.046)*vec2(19.8,17.4)+fibre.zw+.61*fold.yz,t*.163);
  vec4 tooth=cloud(p*vec2(89.,74.)+.74*thread.zw+.51*fold.wy);
  // The stain starts in a high fold, then wicks between layers. In the
  // wake only the raised lips still reflect the original pearl colour.
  float jac=.015*thread.x+.055*fold.g+.005*tooth.g;
  float grain=sat(.52+.46*thread.w+.29*tooth.y+.75*fold.z);
  float silk=.093*fibre.x+.028*fold.w;
  float depth=.413-y+.32*x+.46*silk;
  float feed=t-(.29+depth*1.29+attached*.37*(x+.1));
  float travel=smoothstep(-.39,.58,feed);
  float crown=y-.005+.071*x+.052*sin(12.2*x+1.76*y+.6*drift)+silk;
  float flanks=(x-.026)*1.395+.064*sin(6.4*y+.716)+.092*fibre.g;
  float d=length(vec2(flanks,crown))-.329;
  // Branching fronts spread along the long fibres. Their depth response
  // is continuous under the print and restrained where the foil tilts.
  float root=d+.123*fibre.x+.031*fold.z+.094*fibre.w+.124*x;
  vec2 threadUV=vec2(7.2*x+1.7*y+fibre.g,root*19.2);
  vec4 warp=cloud(threadUV+.48*fold.zw+.031*t);
  vec4 silkLight=cloud(threadUV*vec2(2.1,2.85)+.74*warp.zw+.058*t);
  float capillary=warp.z+.49*silkLight.w+.29*thread.x;
  float blur=clamp(1.1-.42*fwidth(threadUV.y),.12,1.);
  float nick=blur*capillary*.019;
  float lip=d+.52*jac+.009*air+.33*nick;
  float incidence=bell((x+.085+.101*sin(y*12.+seed+t*.51))/.098);
  float lustre=.43+.57*incidence;
  vec3 pearlLight=mix(opal,platinum,.48+.33*incidence);
  float bright=bell((lip+.005)/.111);
  float nacre=lip-.189*fibre.x+.076*fold.z+.046*warp.g;
  vec3 prism=mix(vec3(.311,.324,.639),vec3(.786,.555,.338),.5+.5*sin(64.*nacre+.377*sin(.63*t)));
  float sliver=.45+.63*warp.x+.37*silkLight.g;
  float flute=bell((warp.z+.41*silkLight.y+.27*fold.x)/.13);
  float gloss=sat(.26+flute*.46+sliver*.42+.19*grain);
  vec3 c=abyss+violet*(.136+.23*fibre.y);
  c+=bright*(pearlLight*sat(.091+.89*fibre.x+.26*fold.z+.29*warp.g)+opal*.117*grain)*(.64+.36*amt);
  c+=prism*(.225+.63*gloss)*falloff(nacre,.038);
  c+=pearlLight*(.115+.59*grain)*falloff(nacre+.016,.006);
  c+=pearlLight*bright*gloss*(.19+.69*flute)*(.36+.76*incidence);
  float ebb=bell((lip-.023-.085*fibre.g)/.074);
  c*=1.-(.24+.25*lustre)*travel;
  c+=prism*.24*ebb*load;
  // Soft capillary fringe, with structure localized to the change in
  // reflectance. No grain or crawling sparks in the matte areas.
  float spread=.156*fibre.z+.94*jac+.022+nick;
  // A slower tongue grows into the wet veins first. Silver survives on
  // the ridges, while the surrounding surface turns blue-black.
  float absorb=.55*warp.z+.235*silkLight.g+.59*fold.z+.82*fibre.g;
  float wicking=smoothstep(-.48,.18,absorb);
  float stain=lip+.52*(1.-travel)+spread-(.057+.013*mid)*wicking+.016*attached;
  float aa=clamp(.59*fwidth(stain),.00093,.0058);
  float black=1.-smoothstep(-aa-.002,aa+.001,stain);
  float contact=falloff(stain,.022);
  float edge=falloff(stain,aa+.00116);
  float passing=stroke(feed,-.19,.36,1.06);
  float glint=bell((fibre.y+.32*fold.x+.089*thread.w)/.107);
  vec3 dry=abyss+violet*(.041+.109*fibre.y+.063*glint)+wine*.037*grain;
  dry+=prism*falloff(stain,.055)*gloss*(.071+.26*flute);
  dry+=opal*glint*falloff(stain,.064)*.114*lustre;
  c*=1.-.63*falloff(stain,.022);
  c=mix(c,dry,black);
  float hold=sat(.14+grain*.46+.09*air+.79*passing+.21*incidence);
  c+=contact*(wine*.60+violet*.26)*hold*amt;
  c+=wine*.31*falloff(stain+.025,.009)*gloss*hold;
  c+=edge*(tarnished+.58*platinum)*(.139+.48*grain+.49*passing)*amt*lustre*hold;
  // Refraction in a second, closer fold. Ink advances along the curve
  // rather than reflecting the far layer in a second symmetric shape.
  float vignette=smoothstep(-.5,-.353,y)*(1.-.54*smoothstep(.398,.51,y));
  if(high<.5)return c*vignette;
  float turn=y-.13*x+.027*sin(x*13.-.67+.42*sin(t*.31));
  float over=length(vec2((x+.044)*1.43,turn-.009))-.403+.231*fibre.g+.074*fold.z+.047*thread.z+.016*warp.g;
  float delay=1.15+.91*depth;
  float front=.55*(1.-smoothstep(-.55,.84,t-delay));
  float film=front-over+.012*air-.56*jac+.03*attached;
  float touched=smoothstep(-.55,.1,t-delay);
  float spot=(.35*warp.g+.71*fold.y+.161*silkLight.x+.59*fibre.z);
  film-=.118*touched*smoothstep(-.046,.48,spot);
  float rim=clamp(.57*fwidth(film),.0011,.005);
  float soak=high*(1.-smoothstep(-rim,rim,film));
  float bevel=high*falloff(film,.013);
  float strip=high*falloff(film,rim+.0011);
  float flash=bell((x-.21*sin(.96*t+seed+.87*turn))/.081);
  vec3 shell=abyss+(.131+.33*fibre.y+.14*fold.w)*violet;
  shell+=opal*glint*.157*sat(.14+flash+fold.z)*falloff(film,.11);
  c*=1.-.74*high*falloff(film-.016,.034);
  c=mix(c,shell,soak);
  float metal=sat(.061+.77*warp.g+.32*flash+.52*fold.w+.26*gloss);
  float steal=high*touched*falloff(film-.039,.057)*sat(.61+spot);
  c*=1.-steal*.82;
  c+=steal*wine*falloff(stain,.041)*.39;
  c+=opal*high*metal*gloss*falloff(film-.005,.0056)*.47;
  c+=bevel*(.49*wine+.48*violet)*(.29+.71*grain)*(.19+metal);
  c+=bevel*opal*gloss*flash*.32;
  c+=strip*(platinum*.317+tarnished*.712)*(.16+.52*grain+.55*flash)*metal;
  float strain=stroke(t-delay,-.29,.627,1.251);
  c+=high*flash*(wine+.61*violet)*falloff(film-.012,.036)*(.073+.419*grain+.69*strain);
  c+=high*strain*(tarnished*.59+opal*.37)*bevel*grain;
  float seam=film+.026+.062*fold.w+.018*thread.z+.037*warp.g;
  c+=high*(opal*.38+prism*.47)*falloff(seam,.014)*(.17+glint*.61)*(.67+flash*.6);
  return c*vignette;
}
`,n=e+`
uniform vec2 uOrigin;
uniform vec2 uEdges[4];
float earlier(float a,float b,float k){
  float f=max(k-abs(a-b),0.)/k;
  return min(a,b)-f*f*.25*k;
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  // Once the light is gone, skip all further noise reads, including idle.
#ifdef QUICK_ENGULF
  float travel=t;
  const float endTime=1.42;
#else
  // Only the advancing front uses this clock. The clouds, handling and
  // foil stay on real time, including after the T3 edge comes to rest.
  float travel=.186*(1.-exp2(-9.2*t))+mix(.562,.361,mid)*t;
  const float endTime=4.;
#endif
  if(high>.5&&t>=endTime)return vec3(0.);
  float aspect=clamp(uAspect,.43,.61);
  float x=(uv.x-.5)*aspect,y=uv.y-.5;
  vec2 p=vec2(x,y);
  float seed=uSeed*11.21;
  float air=breath(t);
  float charge=stroke(travel,.063,.379,1.179);
  float power=.591+.219*mid+.192*high;
  float accent=mid*(.579+.121*high+.068*air);

  // Keep a continuous, softly lit atmosphere behind the moving card.
  vec2 q=p*vec2(6.1,7.9)+vec2(seed-.023*t,.058*t);
  vec4 sky=atmosphere(q,.31*t);
  vec4 folds=atmosphere(mat2(1.94,1.17,-1.17,1.94)*q+1.92*sky.zw,.33*t);
  float bank=sat(.431+1.61*sky.x+.971*folds.r+.69*sky.z);
  float grain=sat(.447+1.57*sky.y+1.16*folds.w);
  float depth=sat(.481+sky.b+folds.a);
  float fire=accent*bell((x-.167-.165*y+.107*sky.z)*7.37);
  vec3 violet=mix(iris,ember,fire);
  vec3 edge=mix(glow,ruby,fire);
  float rays=(x+.118+.32*y)/(1.028-y);
  float shaft=bell((rays+.079)*3.12);
  float aloft=bell((y-.321+.155*x+.083*sky.g)*9.1);
  float under=bell((y+.361-.13*x+.071*folds.z)*13.31);
  float light=(.28+.731*bank)*(.67+.362*grain);
  vec3 scene=ink*.483+violet*(.052+.52*light);
  scene+=edge*shaft*(.207+.429*depth)*(.517+.49*y);
  scene+=mix(edge,pearl,.29)*aloft*(.244+.677*bank)*(.22+.84*grain);
  scene+=violet*under*(.267+.137*depth);
  float baseLight=bell((x-.026+.254*y-.154*sky.x)*11.17);
  float textureLight=bell((y-.371+.08*sky.x+.064*folds.g)*24.21);
  scene+=pearl*baseLight*textureLight*(.36+.39*grain+.29*charge);
  scene*=power*(.691+.297*charge)*(.71+.54*depth);

  // The reflection is broken up at a finer, foreshortened scale.
  if(y<-.11){
    float h=y+.324;
    vec4 ground=atmosphere(vec2(9.8*x+seed,49.*h-.049*t)+.91*sky.zx,.19*t);
    float spark=sat(.431+1.72*ground.z+.79*folds.b);
    float glimmer=bell((x-.026+.15*ground.g)*9.7);
    vec3 water=ink*.423+violet*(.081+.294*spark);
    water+=mix(edge,pearl,.52)*(glimmer+.214)*(.101+1.13*spark*spark*spark);
    scene=mix(scene,water*power*bell((h-.026)*10.74),1.-smoothstep(-.274,-.142,y));
  }

  // Independent entry points, linked by one unbroken travelling front.
  vec2 a=uv-.5;
  vec2 u=a+vec2(.143*sky.g+.061*folds.x,.087*sky.b+.058*folds.z);
  float left=.318+(.5+u.x)*1.33+.225*u.y+.164*sin(7.1*u.y+.55);
  float right=.456+(.5-u.x)*1.27-.372*u.y+.132*sin(9.12*u.y+1.72);
  float above=.423+(.5-u.y)*1.68+.376*u.x-.139*cos(6.7*u.x+.623);
  float below=.457+(.5+u.y)*1.57-.256*u.x+.076*sin(7.21*u.x);
  float sides=earlier(left,right,.178);
  float vertical=earlier(above,below,.147);
  float start=earlier(sides,vertical,.094);
  vec4 fringe=cloud(q*8.36+2.36*sky.xy+.92*folds.zy);
  float time=start+.153*sky.x+.074*folds.y+.026*fringe.z;
  float front=time-(travel-.131);
  float held=0.;
  if(mid>.5){
    // Every ray starts at the same projected centre. Distort its travel
    // rather than its target, so no isolated islands can survive the close.
    vec2 v=uv-uOrigin;
    float verticalEdge=max(dot(v,uEdges[0]),dot(v,uEdges[2]));
    float sideEdge=max(dot(v,uEdges[1]),dot(v,uEdges[3]));
    float square=-earlier(-verticalEdge,-sideEdge,.144);
    // Ease rounded corners into a circular close about the actual pivot.
    float r=mix(length(vec2(uAspect,1.)*v)*4.18,square,smoothstep(.19,.72,square));
    float edgeNoise=.328*sky.x+.237*folds.b+.107*sky.a+.079*fringe.g;
    float swell=.018*air+.014*sin(1.62*t+6.*sky.b+9.*x);
    float extra=.083+.035*smoothstep(-.16,.22,verticalEdge-sideEdge);
    float reach=1.+extra+swell+clamp(edgeNoise,-.13,.137);
    float radius=r/mix(1.,reach,smoothstep(.11,.94,r));
#ifdef QUICK_ENGULF
    float scale=1.-1.2*high*smoothstep(.988,1.444,t);
#else
    // Keep the motion in the visible margins. The first wave bears
    // down to the T3 outline. T4 slowly takes the last lit rim in
    // staggered sections before accelerating through the occluded core.
    float approach=.18*(1.-smoothstep(.29,2.34,t));
    float delay=(.27*sky.g+.118*folds.z+.067*fringe.g+.131*x-.121*y);
    float consume=.208*smoothstep(1.79,3.46,t-delay);
    float collapse=.992*smoothstep(3.08,4.02,t);
    float scale=1.+approach-high*(consume+collapse);
#endif
    float ring=.42*(scale-radius);
    // Merge the moving fronts into one edge. T3 keeps the remaining
    // volume, while T4 crosses the exact centre and then stays black.
    float pass=mix(front,min(front,-.349),smoothstep(.788,1.08,travel));
    front=-earlier(-pass,-ring,.029);
    held=smoothstep(.79,1.16,travel);
  }
  float width=max(.006,.81*fwidth(front));
  float open=smoothstep(-width,width+.021,front);
  float crest=falloff(front,width+.002);
  float spill=falloff(front,mix(.079,.023,held));
  float reflected=sat(.56+1.21*folds.b+.78*sky.g+.37*fringe.g);
  vec3 c=scene*open*(1.-.329*held);
  c+=power*edge*spill*(.109+.727*grain)*reflected;
  c+=power*mix(edge,pearl,.55)*crest*(.149+1.03*reflected)*(.284+.83*bank);
  if(mid<.5)c+=violet*light*falloff(time-.46,.177)*(1.-open)*.43;
  return c*(1.-smoothstep(endTime-.091,endTime,t)*high)
         *smoothstep(-.5,-.362,y)*(1.-.41*smoothstep(.39,.5,y));
}
`,d=`  const vec3 thistle=vec3(.538,.23,.86);
  const vec3 lilac=vec3(.887,.683,1.01);
  const vec3 ember=vec3(1.08,.44,.148);
  const vec3 bruise=vec3(.136,.047,.213);
`,h=`  // The light implodes, leaving an occluded, torn crescent. The inner
  // strands rotate faster, and the ash travels down the same funnel.
  vec3 devour(vec2 p,Cast c,float force){
    float t=c.t;
    vec2 source=vec2((c.source+.114)*uAspect,.897+.013*sin(t+c.s));
    vec2 q=p-source;
    float k=reachTime(c);
    float pull=reachForce(c)*envelope(k-.068,.18,.76);
    float close=reachForce(c)*envelope(k-.111,.118,.28);
    float d=length(q);
    float r=.031+.017*c.full+.013*c.high+.011*pull;
    float spin=1.8*dSoft(d*9.)+.41*t;
    float s=sin(spin),co=cos(spin);
    vec2 axis=mat2(co,-s,s,co)*q;
    vec4 gas=inkCloud(16.*axis+vec2(.23*t,c.s));
    float band=d+.039*(gas.x-.53)+.173*axis.y+.28*axis.x;
    band+=.009*sin(50.*axis.x+1.09*t+c.s)*dLobe((d-r)*21.);
    band-=.036*dFall(.0,.41,t);
    float gap=band-r;
    float torn=dLobe((gap-.006)*49.);
    float core=smoothstep(-.014,.004,gap);
    float light=dLobe((d-r-.014)*16.);
    float side=dLobe((q.x+.059)*12.);
    float surplus=.25+1.03*gas.y*gas.z;
    vec3 penumbra=thistle*light*(.17+.62*side)+bruise*.18;
    penumbra+=mix(thistle,lilac,gas.w)*torn*surplus*(.32+.96*side+.49*pull);
    penumbra+=ember*dSoft(gap*384.)*side*surplus*(.35+.72*force);
    penumbra+=lilac*dSoft((gap-.004*gas.w)*277.)*dLobe((q.y-.031)*13.)*gas.z;
    float spark=envelope(k+.078,.29,.136)*reachForce(c);
    vec3 inside=bruise*.049+lilac*dLobe(d*41.)*spark;
    vec3 col=mix(inside,penumbra,core);
    col+=lilac*dSpot(q*vec2(9.,262.))*close;
    if(c.full>.5){
      vec2 fold=axis*vec2(19.,39.);
      vec4 w=dTap(fold+.56*gas.xy);
      float filament=dSoft((w.x-.33+.48*(gas.x-.52))*19.);
      col+=thistle*(.14+.49*filament)*light*core*w.g;
      if(c.high>.5){
        vec2 orbit=axis*(.77+.6*dSoft(d*6.));
        col+=mix(lilac,ember,w.x)*chips(orbit,29.,t,.52)*smoothstep(.0,.022,gap)*(.57+.84*pull);
        col+=ember*light*close*core*gas.x;
        float shred=gap+.011+.013*w.g;
        col+=mix(lilac,ember,w.y)*dSoft(shred*296.)*w.z*gas.w;
        col+=thistle*dLobe((gap+.014)*69.)*gas.z*.33;
        col+=lilac*filament*core*dLobe((d-.124)*15.)*light*.62;
      }
    }
    return col;
  }

`,p=`  // A travelling burn that always advances. After the first crossing
  // only isolated pockets of the charred bank flare up.
  float advanceBurn(float t){
    return 1.13*smoothstep(.09,2.03,t)-.144;
  }
  float afterfire(Cast c,float distanceX){
    float k=reachTime(c)+.29-1.36*distanceX;
    return c.rest*envelope(k,.43,1.17)*(.28+.72*c.high);
  }
`,g=`  vec3 cinders(vec2 p,Cast c){
    float t=c.t;
    float x=p.x/uAspect;
    vec4 bed=inkCloud(14.*vec2(p.x,p.y*1.62)+c.s);
    vec4 ash=dTap(p*vec2(69.,101.)+2.82*bed.xy);
    float depth=p.y-.134-.108*(bed.x-.62)+.047*(ash.z-.53);
    float scale=dLobe(depth*12.);
    float sep=(x-advanceBurn(t-.29))*uAspect+.046*(bed.g-.56)-.43*depth;
    float flare=dLobe(sep*13.);
    float age=smoothstep(-.05,.07,-sep);
    float coal=bed.z+.21*ash.w-.57;
    float divide=dSoft(coal*38.);
    float sparkle=dSoft((ash.y+.34*bed.z-.739)*23.);
    float wake=afterfire(c,x);
    float hotspot=dLobe((bed.w-.57-.22*sin(t*.96+4.*bed.z))*7.);
    float heat=.065+.19*c.full+.14*c.high+.49*wake;
    float fuel=heat*hotspot+.94*flare;
    vec3 color=mix(thistle*bed.z*.53,bruise*.26,age)*scale;
    color+=ember*scale*fuel*(.31*hotspot+divide+.22*sparkle);
    color+=vec3(1.,.634,.205)*divide*scale*hotspot*(flare+.43*wake);
    if(c.full>.5){
      vec2 pos=vec2(p.x-.044*t-.023*sin(p.y*14.-1.16*t+c.s),p.y-.147*t);
      vec4 smoke=inkCloud(pos*vec2(9.,6.)+c.s);
      float fire=dLobe((depth-.057)*12.);
      color+=thistle*smoke.r*smoke.y*fire*(.37+.51*wake+.41*flare);
      color+=ember*chips(pos+.017*smoke.zw,36.,t,.51)*fire*(.38+1.32*flare+heat);
      if(c.high>.5){
        vec2 drift=p-vec2(.061,.096)*t+.034*smoke.gb;
        float flicker=dDust(drift+vec2(.017*sin(9.*p.y-.46*t),-.068*t),31.,t,.14);
        color+=mix(ember,vec3(1.17,.87,.53),smoke.y)*flicker*(.47+1.11*flare+.75*wake);
        color+=mix(ember,lilac,ash.x*.73)*chips(drift,18.,t,.61)*(heat+.57*flare);
        color+=ember*fire*dLobe((smoke.g-.51)*7.)*smoke.w*hotspot*(.32+.63*wake+.53*flare);
      }
    }
    return color;
  }
`,m=`  // An irregular front consumes the last lit bank. Both the dark
  // boundary and its illuminated fringe are cut from the same field.
  vec3 consume(vec2 p,Cast c,float force){
    float t=c.t;
    vec2 v=vec2(p.x-.039*t,p.y+.017*t);
    vec4 cloud=inkCloud(v*vec2(8.4,14.)+c.s);
    vec4 w=dTap(43.*v+cloud.gb*2.04);
    float x=p.x/uAspect;
    float reach=advanceBurn(t);
    float wake=afterfire(c,x);
    float fall=mix(reach,.64+.096*sin(t*.69+c.s),smoothstep(2.13,4.44,t));
    float slope=(p.y-.9)*(.75+.28*sin(6.*x+.34*t));
    float cut=(x-fall)*uAspect-slope+.158*(cloud.x-.51)+.018*(w.y-.45);
    float sky=smoothstep(-.006,.005,cut);
    float rim=dSoft(cut*221.);
    float fire=dLobe((cut-.013)*25.);
    float luster=.29+.19*c.full+.22*c.high+.52*force;
    float warmth=.18+.82*w.x;
    vec3 cinder=bruise*cloud.y*cloud.z;
    float fine=dSoft((cloud.g+.242*w.y-.692)*29.);
    float after=dLobe((cut+.084+.058*w.x)*12.);
    cinder+=mix(thistle,ember,w.x)*after*(.12+.51*wake)*(.41+fine);
    cinder+=thistle*dLobe((cloud.w-.5)*6.)*cloud.r*(.15+.47*wake);
    vec3 lit=mix(thistle,ember,.76*cloud.z)*(.19+cloud.w*cloud.w);
    lit+=lilac*cloud.g*cloud.g*(.19+.71*dLobe((p.y-.89)*21.));
    vec3 gas=mix(cinder,lit,sky)+ember*fire*warmth+lilac*rim*(.25+.89*w.g);
    if(c.full>.5){
      vec2 wind=p-vec2(.096,.052)*t+.029*cloud.xy;
      gas+=ember*chips(wind,35.,t,.59)*dLobe((cut+.07)*9.);
      gas+=thistle*.26*dLobe((cut+.067+.048*w.z)*35.)*cloud.z;
    }
    if(c.high>.5){
      vec4 m=inkCloud(vec2(6.7*v.x-.21*t,21.*v.y+.13*t)+.4*cloud.yw);
      float edge=p.y-.871+.091*(m.x-.5)+.041*(x-.63);
      gas*=.19+.81*smoothstep(-.012,.004,edge);
      gas+=ember*dSoft(edge*216.)*m.y*(.29+.82*fire+.43*sky);
      float charred=dLobe((edge-.013)*23.);
      float bankLit=charred*(.29+.46*sky+.64*wake+.66*fire);
      gas+=ember*bankLit*(.34*m.w+.53*fine);
      vec2 flecks=p-vec2(.087,.138)*t+.017*m.xy;
      gas+=ember*chips(flecks,22.,t,.45)*dLobe((edge-.041)*10.)*(.73+.8*fire);
      gas+=lilac*chips(flecks*.87+.13,34.,t,.71)*bankLit;
      gas+=vec3(1.22,.78,.32)*dDust(flecks,24.,t,.137)*(.45+.84*fire+.91*bankLit);
    }
    return gas*luster;
  }

`,u=`  // A bent column of dark vapour displaces the backlight, with the
  // outer wisps lifting behind it. The root stays below the crest.
  vec3 plume(vec3 behind,vec2 p,Cast c,float left,float nearLayer,float force){
    float t=c.t;
    float edge=left<.5?1.:-1.;
    float dx=(left<.5?p.x:uAspect-p.x);
    float travel=reachTime(c)-nearLayer*.38-left*.12;
    float reach=reachForce(c)*envelope(travel,.56,1.02);
    float offset=.035*left+.05*nearLayer;
    float faint=.041*c.rise;
    float height=.898+.072*reach+faint-offset+.025*sin(t*.92+left*3.+c.s);
    float z=p.y-.715;
    float bend=.148+edge*.13*(c.aim-.5)-.114*nearLayer;
    float axis=.027+nearLayer*.028+z*bend+1.69*z*z+.02*sin(t*.84-12.*z+c.s);
    float gate=height-p.y;
    float x=dx-axis;
    vec2 v=vec2(x*27.,z*9.-t*.68)+c.s+left*1.87+nearLayer*3.3;
    vec4 gas=inkCloud(v);
    float cut=abs(x+.046*(gas.x-.53))-.012-.38*max(.0,gate);
    float fade=smoothstep(-.028,.032,gate+.067*(gas.r-.56));
    float shadow=dFall(-.018,.012,cut)*fade;
    float ridge=dLobe((cut-.004)*69.)*fade;
    vec3 col=mix(behind,vec3(.007,.004,.018)+bruise*.09*gas.z,shadow);
    float lead=dLobe((x-.022)*14.);
    col+=mix(thistle,lilac,.89*gas.g)*ridge*(.34+reach*.59+.4*gas.y)*lead;
    col+=ember*dSoft((cut+.013*gas.y)*268.)*lead*fade*gas.z*(.73+force);
    col+=thistle*gas.w*dLobe((cut-.03+.042*gas.y)*50.)*fade*.47;
    return col;
  }

`,v=`  vec3 renderScene(vec2 uv){
    Cast c=veilCast();
    float t=c.t;
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float x=p.x/uAspect,y=p.y;
    float force=c.first+.47*c.tail+.78*c.next;
`,b=`    vec2 v=p+vec2(-.024*t+c.s,.017*t);
    vec4 gas=inkCloud(v*vec2(6.,10.));
    float lateral=uB==1.?c.aim:uB==.0?c.source+.114:.5;
    float column=dLobe((x-lateral+.143*(gas.r-.5))*3.6);
    vec3 col=vec3(.009,.005,.023)+bruise*gas.w*gas.x*(.21+.26*c.full+column);
    col+=thistle*column*gas.y*gas.y*(.19+.25*force);
    if(y>.52){
      float visibility=smoothstep(.58,.789,y);
      vec3 above=vec3(.0);
`,y=`        float crest=dLobe((y-.884-.035*c.rise)*10.);
        float lead=.25+.35*c.full+.26*c.high+.51*force;
        above=thistle*gas.x*lead+lilac*gas.y*gas.w*crest*lead;
        above=plume(above,p,c,.0,.0,force);
        if(c.full>.5)above=plume(above,p,c,1.,.0,force);
        if(c.high>.5)above=plume(above,p,c,.0,1.,force);
        if(uB==15.)above*=.34+.66*smoothstep(.61,1.13,t);
`,x=`      col+=cinders(p,c)*dFall(.24,.389,y);
`,w=`      vec4 n=inkCloud(vec2(v.x*11.,(y+.022*gas.y)*71.-t*.61));
      float space=y-.138+.031*(n.x-.51);
      float dx=p.x-lateral*uAspect;
      float ray=dLobe(dx*9.);
      float wave=sin(152.*space+.36*t+3.3*n.g);
      float beat=envelope(reachTime(c)-.64,.35,.86)*reachForce(c);
      float g=dLobe(space*11.);
      float textureLight=smoothstep(.26,.88,n.w+.102*wave);
      vec3 pool=thistle*ray*textureLight*g*(.47+.21*c.full+.28*c.high+beat);
      if(uB==.0){
        float width=.037+.051*smoothstep(.1,1.22,t)+.021*c.next;
        float pinch=abs(dx)-width+.069*(n.z-.5);
        pool*=smoothstep(-.002,.032,pinch)+.08;
        if(c.high>.5){
          float current=dLobe((abs(dx)-width-.053+.054*sin(24.*y-t*1.34+c.s))*36.);
          pool+=thistle*current*dLobe(space*7.)*(.16+.82*gas.z);
        }
        pool+=lilac*dLobe(pinch*63.)*g*n.y*(.49+beat);
      }else{
        float z=y-.065*t;
        float smoke=dLobe((abs(x-.5)-.29+.22*(gas.w-.5))*9.);
        pool*=.26;
        float curl=abs(x-.5)-.27+.135*sin(16.*y-t*.89)+.43*(gas.y-.53);
        pool+=thistle*smoke*gas.x*(.62+.7*beat);
        pool+=mix(thistle,lilac,gas.x)*dLobe(curl*11.)*gas.w*(.29+.47*c.full+.54*beat);
        if(c.high>.5)pool+=ember*chips(vec2(p.x,z)+.02*gas.yx,23.,t,.59)*smoke;
      }
      col+=pool*dFall(.19,.37,y);
`,k=`    vec2 drift=p+vec2(.012*sin(t*.79+8.*y),.039*t);
    float motes=dDust(drift,39.,t,.119);
    col+=mix(thistle,lilac,gas.g)*motes*(.22+.49*c.full+.64*force);
    if(c.high>.5)col+=mix(ember,lilac,gas.y)*chips(drift+.021*gas.yx,18.,t,.67)*(.25+.55*gas.w+.32*force);
    if(uCut==13.){
      float distanceToContact=length(p-vec2(c.aim*uAspect,.844));
      float pale=reachForce(c)*envelope(reachTime(c)-1.47*distanceToContact,.21,.94);
      col=mix(col,vec3(dot(col,vec3(.24,.68,.08)))*.73,pale);
    }
    return col*(.67+.19*c.full+.14*c.high+.14*force)*(.34+.66*smoothstep(.0,.115,y));
  }
`,L=`
  // Black mana reads through ink, cold amethyst and a narrow wine edge.
  // Reserve yellow-green chlorophyll for green mana, even on poison.
  const vec3 amethyst=vec3(.613,.368,.996);
  const vec3 wine=vec3(.98,.143,.415);
  const vec3 pitchInk=vec3(.137,.031,.194);
  const vec3 blackTar=vec3(.012,.007,.017);
`,z=`
  // The whole profile, including its moving penumbra, fits in its own
  // cell. Suspended spores have a core. Convection draws out the hot ones.
  float sapMote(vec2 cell,float t,float hot){
    vec4 seed=texture2D(uNoise,(floor(cell)+.5)/256.);
    float sway=sin(6.28*seed.r+t*(.55+.84*seed.g));
    vec2 q=fract(cell)-.5-.49*(seed.rg-.5)-vec2(.043,.017)*sway;
    float gate=dFall(.016,.041,dot(q,q))*smoothstep(.57,.95,seed.z);
    float depth=seed.w*seed.w;
    vec2 v=vec2((q.x+.24*sway*q.y)*(1.+.51*hot),q.y*(.94-.37*hot));
    float spread=.039+.058*depth;
    float d=dot(v,v)/(spread*spread);
    float core=exp2(-d)*(.98-.52*depth)+.13*exp2(-.18*d);
    return core*gate*(.72+.27*sway);
  }
`,q=`  vec3 sap(vec3 back,vec2 q,float r,float hanging,float seed){
    if(abs(q.x)>.09||q.y<-.089||q.y>.094)return back;
    float v=q.y/max(.0001,r);
    float tip=clamp(v*.65,.0,1.);
    float neck=r*(1.-tip*.28)*(1.-.51*hanging*tip);
    vec2 uv=vec2(q.x/max(neck,.0001),v*(.89-.12*hanging));
    float d=length(uv);
    float edge=(d-1.)*r;
    float surface=.39+.16*sin(seed+.25*v);
    float thickness=dLobe((uv.y+.5)*2.)*dLobe((uv.x-.23)*1.36);
    float edgeLight=dSoft(edge*708.);
    float eye=dSpot((uv+vec2(.39,-.39))*vec2(5.2,8.3));
    vec3 glaze=blackTar+wine*thickness*.71+amethyst*dLobe((d-.69)*5.)*.19;
    glaze+=wine*dLobe((d-.73)*11.)*smoothstep(.14,.7,-uv.y)*.51;
    glaze+=vec3(1.,.87,.997)*eye+lilac*dLobe((uv.y+.64)*6.)*dLobe(uv.x*2.)*.18;
    vec3 lit=mix(back,glaze,dFall(-.002,.001,edge));
    lit+=amethyst*edgeLight*(.42+.29*surface-.32*clamp(uv.y,-1.,1.));
    lit+=wine*dLobe(edge*52.)*.13;
    lit+=lilac*dLobe((d-.83)*13.)*dLobe((uv.x-.4)*4.6)*smoothstep(.3,.72,-uv.y)*.40;
    return mix(back,lit,smoothstep(.0,.005,r));
  }
`,T=`  vec3 canker(vec2 p,Cast c,vec4 fog,float z,float origin,float grow,float impact,float residue){
    float t=c.t;
    vec2 q=vec2(p.x-origin,p.y-.126);
    float x=abs(q.x);
    // Keep the etched bed stationary. Interleaved oblique scales separate
    // the fine wall of the pits from the broad moving reaction front.
    vec2 rock=vec2(q.x,1.57*q.y);
    vec2 stratum=mat2(.92,.39,-.39,.92)*rock;
    vec4 scale=inkCloud(stratum*vec2(13.,18.)+c.s);
    vec4 scab=dTap(rock*vec2(67.,84.)+scale.wy*1.52+c.s);
    vec4 pores=dTap(stratum*vec2(154.,178.)+scab.xw*1.23+c.s);
    float grain=.53*scale.g+.25*scab.y+.16*scale.w+.06*pores.w;
    float radius=length(vec2(.79*x,1.64*q.y));
    float wet=radius+(.142*(scale.z-.49)+.026*(scab.z-.45))*smoothstep(.0,.067,radius);
    float time=z-.39-2.65*wet;
    float contact=residue*envelope(time,.39,.63)*smoothstep(.0,.084,z);
    float front=residue*dLobe((time+.23)*14.)*smoothstep(.0,.066,z);
    float scorch=residue*smoothstep(-.36,.25,time)*dFall(1.05,2.13,time);
    float vein=dSoft((grain-.47)*47.);
    float pitting=dLobe((grain-.58)*9.);
    float body=dLobe(q.y*9.);
    vec3 color=mix(bruise*.18,pitchInk*.36,scale.r)*scale.g;
    color+=amethyst*body*pitting*scale.x*(.16+.23*grow);
    float glint=dSoft((grain-.495)*61.)*smoothstep(.25,.78,pores.x);
    float plate=smoothstep(.32,.66,scale.w);
    color+=mix(thistle,lilac,.31*pores.g)*glint*body*(.08+.14*grow);
    color*=.54+.33*pores.b+.51*plate;
    color*=1.-.91*scorch;
    color+=mix(vec3(.337,.183,.645),amethyst,scale.x)*body*contact*(.145+.63*vein+.43*pitting)*grow;
    color+=wine*front*(.19+.63*scab.x+.25*pores.z)*body*grow;
    float bite=dLobe((time+.26)*52.)*front;
    color+=lilac*(front*vein*.54+bite*(.11+.51*glint))*body*grow;
    color+=wine*dSpot(q*vec2(21.,34.))*impact;
    if(c.full>.5){
      // Irregular corrosive smoke emerges from the advancing front.
      vec2 vapour=vec2(q.x+.034*(fog.x-.51),q.y-.084*t);
      vec4 fume=inkCloud(vapour*vec2(18.,8.)+.34*scale.rg);
      float steam=smoothstep(-.042,.059,q.y)*dFall(.115,.244,q.y);
      float ash=dLobe((fume.x-.56)*9.)*steam;
      float wake=residue*envelope(z-.45-1.91*x-.93*q.y,.52,1.21)*smoothstep(.0,.14,z);
      color+=mix(amethyst,lilac,.44*fume.y)*ash*fume.g*(.15+.77*wake);
      if(c.high>.5&&z>-.12&&residue>.0){
        color+=wine*sapMote(vapour*37.,t,1.)*body*wake;
        color+=amethyst*ash*wake*dSoft((fume.y-.57)*28.);
        float plume=residue*envelope(z-.73-2.11*x-2.42*q.y,.74,.9);
        float blister=dLobe((fume.w+.29*fume.r-.731)*14.);
        float curl=dSoft((fume.x+.16*fume.w-.641)*33.);
        color+=mix(amethyst,lilac,.54*fume.g)*steam*plume*(.115+.38*blister+.24*curl);
        vec2 embers=vec2(q.x-.012*sin(q.y*33.+t),q.y-.108*t);
        color+=wine*sapMote(embers*29.,t,1.)*steam*plume*1.38;
      }
    }
    return color;
  }
`,S=`  vec3 blighted(vec2 p,Cast c){
    float t=c.t,y=p.y;
    float rate=3.62+.87*fract(c.s);
    float a=mod(t,rate);
    float early=mix(1.,.37+.63*c.high,smoothstep(3.09,3.56,t));
    float origin=uAspect*(uB==3.?.048:.949);
    float x=p.x-origin;
    float k=a-1.328;
    float impact=envelope(k-.059,.068,.49)*early;
    float hanging=envelope(a-.635,.613,.15);
    float form=smoothstep(.01,.618,a)*dFall(1.313,1.354,a);
    float elongation=smoothstep(.09,.68,a);
    float fallTime=max(.0,(a-.68)/.648);
    float distanceY=.024+.061*elongation+.692*fallTime*fallTime;
    float height=.903-distanceY;
    float r=.0117*(.64+.18*c.full+.18*c.high)*form;
    vec2 wind=p+vec2(.013*t,-.017*t)+c.s;
    vec4 fog=inkCloud(wind*vec2(7.,10.));
    float lift=c.first+.46*c.tail+.78*c.next;
    vec3 col=vec3(.015,.009,.024)+bruise*fog.y*fog.x*.58;
    col+=pitchInk*dLobe(x*18.)*fog.z*(.17+.58*lift);
    float roof=.93;
    if(y>.56){
      vec2 surface=vec2(11.*p.x,15.*y+.17*t)+c.s;
      vec4 skin=inkCloud(surface+.23*fog.wy);
      vec4 cap=dTap(surface*vec2(7.42,5.93)+skin.xw*1.42);
      float drain=elongation*dFall(.68,.94,a);
      float drop=.032*drain*dLobe(37.*x);
      // One height per column keeps the underside continuous, including
      // when the neck of the drop pulls away from its attachment.
      vec4 bead=dTap(vec2(15.*p.x+c.s,.33*t+c.s));
      vec4 beadlet=dTap(vec2(49.*p.x+1.3*bead.g,.39*t+c.s));
      float bulge=.041*bead.y*bead.y;
      roof=.946+.028*(bead.r-.5)-bulge-.013*(beadlet.z-.42)-drop;
      // Tension lifts the meniscus back into the reservoir as the bead
      // detaches. The second thread shares the same surface as the first.
      float recoil=envelope(a-.91,.19,.51);
      roof+=.011*recoil*dLobe(36.*x);
      float branch=(uB==3.?.22:.57)*uAspect;
      float lifetime=3.26+.53*fract(3.8*uSeed);
      float age=mod(t+.77,lifetime);
      float swell=smoothstep(.07,1.72,age);
      float pull=swell*dFall(1.79,2.07,age);
      float nearBranch=p.x-branch;
      float feeder=dLobe(nearBranch*26.)*c.high;
      roof-=.024*feeder*pull;
      float edge=y-roof;
      float fold=dLobe(edge*28.);
      float halo=dLobe((edge+.036)*10.);
      float grain=cap.r*skin.z;
      float seam=dSoft((skin.x+.13*cap.y-.56)*31.);
      vec3 back=mix(thistle*.49,amethyst*.58,skin.z)*halo*fog.y;
      vec3 tar=blackTar+bruise*.38*grain;
      tar+=mix(pitchInk,amethyst,.61*seam)*skin.g*(.22+.57*lift)*(.25+.93*grain);
      tar+=wine*seam*fold*grain*(.24+.56*c.full);
      vec3 gate=mix(back,tar,smoothstep(-.003,.002,edge));
      gate+=mix(amethyst,lilac,.42*skin.g)*dSoft(edge*455.)*(.47+.59*beadlet.g);
      gate+=amethyst*dLobe(edge*112.)*(.12+.25*cap.x);
      float film=dLobe((edge-.006-.007*cap.w)*431.);
      float lace=dLobe((edge-.022+.027*(cap.w-.5))*136.);
      gate+=mix(wine,lilac,.54*beadlet.y)*film*cap.r*(.24+.58*seam);
      gate+=wine*lace*(.07+.46*seam+.25*cap.g*bead.g);
      gate+=wine*fold*(feeder*pull+dLobe(36.*x)*drain)*.21;
      gate+=wine*fold*grain*(.22+.33*lift);
      float tail=dLobe(x*71.)*smoothstep(.0,.039,y-.847);
      gate+=pitchInk*tail*(.32+.45*lift);
      if(c.high>.5&&abs(nearBranch)<.095&&age<2.34){
        float radius=.016*swell*dFall(1.99,2.34,age);
        float release=max(.0,age-1.81);
        float tip=.924-.079*swell-.65*release*release;
        float offset=nearBranch+.004*sin(38.*y+.86*t);
        float link=smoothstep(tip,tip+.012,y)*dFall(-.003,.005,edge)*dFall(1.79,1.98,age)*swell;
        float crossSection=.0024+.017*smoothstep(-.037,.006,edge)+.009*dLobe((y-tip)*47.);
        float neck=abs(offset)-crossSection*(.94+.29*skin.y);
        gate=mix(gate,blackTar+pitchInk*.36*cap.g,link*dFall(-.003,.003,neck));
        gate+=amethyst*dSoft(neck*418.)*link*.48;
        gate+=wine*dLobe((neck+.004)*289.)*link*(.06+.56*grain);
        gate=sap(gate,vec2(offset,y-tip),radius,.76,c.s);
      }
      if(c.high>.5){
        float puff=dLobe((edge+.037)*16.);
        gate+=amethyst*sapMote((wind+.01*fog.xy)*24.,t,.49)*puff*.93;
        gate+=wine*grain*dSoft((skin.y-.54)*31.)*fold;
      }
      col=mix(col,gate,smoothstep(.59,.797,y));
    }
    if(y<.39){
      float grow=(.57+.11*c.full+.32*c.high)*early;
      // The farthest live patch can outlast a short droplet cycle.
      // Return its reaction terms to the stationary bed before wrap.
      float residue=dFall(rate-.73,rate,a);
      vec3 rot=canker(p,c,fog,k,origin,grow,impact,residue);
      col+=rot*dFall(.27,.39,y);
    }
    // One liquid filament stretches until it pinches through. The foot
    // of the filament stays on the bead, independent of frame rate.
    if(r>.0001&&abs(x)<.09&&y>height-.09){
      float strand=smoothstep(height-.002,height+.008,y)*dFall(roof-.005,roof+.004,y);
      float shoulder=.0035*dLobe((y-height)*47.);
      float width=(.0018+.0016*hanging+shoulder+.012*smoothstep(roof-.046,roof+.009,y))*(1.-smoothstep(.683,.765,a));
      float thread=dFall(width*.69,width+.0012,abs(x))*strand;
      col=mix(col,blackTar,thread*.91*form*dFall(.677,.76,a));
      col+=wine*dLobe((x-.61*width)*492.)*thread*form*dFall(.67,.74,a)*(.13+.16*fog.g);
      col+=amethyst*dSoft((abs(x)-width)*797.)*strand*form*dFall(.68,.775,a)*.63;
      col=sap(col,vec2(x,y-height),r,hanging,c.s);
    }
    float haze=smoothstep(.29,.68,.68*fog.x+.32*fog.g);
    float spores=sapMote(wind*29.,t,.0)*(.27+.55*c.full);
    col+=mix(amethyst,thistle,fog.x)*spores*(.34+.88*haze);
    return col*(.69+.16*c.full+.15*c.high)*(.42+.58*smoothstep(.0,.103,y));
  }
`,F=L+z+q+T+S,C=`
  ${l}
${d}  ${F}

${h}${p}${g}${m}${u}${v}    if(uB==2.||uB==3.)return blighted(p,c);
${b}      if(uB==.0)above=devour(p,c,force);
      else if(uB==1.)above=consume(p,c,force);
      else{
${y}      }
      col=mix(col,above,visibility);
    }
    if(y<.41&&uB==1.){
${x}    }else if(y<.41){
${w}    }
${k}`,_=()=>new a(3,C,[i,f,c,n]);export{_ as create};
