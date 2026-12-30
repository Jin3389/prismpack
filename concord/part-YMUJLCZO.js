import{a as c}from"./part-6ZLVZS3S.js";import{a as f,b as t,c as n}from"./part-SVDVCBTJ.js";import"./part-LT3KCEND.js";import"./part-O6XFWC5A.js";import{e as s,f as r,g as i}from"./part-STTRKBDT.js";import"./part-SXXYK5FG.js";import"./part-K4CUX6EG.js";function T(e){return t+`
vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=(uv.x-.5)*.502,y=uv.y;
  float nearSide=1.-smoothstep(.28,.71,y);
  float lower=uCard.y*.563,upper=uCard.w+.427*(1.-uCard.w);
  float slow=sin(.971*t+.712*sin(.49*t)+3.1*nearSide);
  float slant=sin(.672*t-2.46*nearSide);
  float age=t-.386*nearSide;
  // The time window wraps in a region of zero displacement. Only the
  // interruption repeats, never the motion or the texture of the carrier.
  float cycle=mod(max(0.,age)+.913,4.79)-.913;
  float first=1.-smoothstep(1.97,3.62,age);
  float impulse=first+mid*(1.-first)*(.674+.16*high+.074*slow);
  impulse*=1.-nearSide*(1.-mid);${e?`
  // At T3 the lower carrier feels the pressure but cannot split a
  // second time. The two independent disruptions belong to T4.
  if(uTier==3.) impulse*=1.-.88*nearSide;`:""}
  float stop=stroke(cycle,.26,.58,.916)*impulse;
  float shift=stroke(cycle,.47,.79,1.67)*impulse;
  float centre=-.014+.049*slant+.036*nearSide-.032*stop+.039*shift;
  vec2 p=vec2(x,y-.5);
  vec4 wind=turbulence(p*vec2(4.7,6.05)+vec2(-.087*t,1.16),t*.7);
  vec4 fog=turbulence(p*vec2(11.,8.3)+1.63*wind.yw+vec2(.32,.044*t),t*.46);
  float medium=sat(.38+1.08*wind.x+.79*fog.z);
  float u=x-centre-.097*nearSide;
  float arch=sin(.636*t+.773*slant+6.23*u)*.026;
  float swell=sin(.947*t+4.78*u-1.82*nearSide);
  float heave=stroke(cycle-.75*u,.468,.843,1.78)*impulse;
  float bank=heave*.195*(u+.073);
  float roof=y-upper-.184*x+.43*x*x+.003*slow-.39*arch-bank*.63;
  float base=y-lower+.307*x-1.42*x*x-.022*swell-.44*bank;
  float v=mix(roof,-base,nearSide)+.046*wind.z+.028*fog.a;

  vec2 q=vec2(u*.81,v);
  vec2 k=vec2(q.x+.14*q.y,q.y-.31*q.x*slant*shift);
  float drift=smoothstep(-.07,.163,k.x);
  k.y-=.029*drift*heave*swell;
  // Keep enough headroom for the deflected crest on short viewports.
  k.y+=(1.-nearSide)*.053*smoothstep(.902,1.,y);
  vec2 hull=vec2(k.x*(1.-.956*smoothstep(-.033,.107,k.x)),k.y);
  hull.y*=1.+1.36*drift+.19*wind.a;
  float r=length(hull);
  float local=cycle-.62*length(k)-.49*max(k.x,0.);
  float snap=stroke(local,.342,.507,.867)*impulse;
  float split=stroke(local,.422,.671,1.61)*impulse;
  float trail=stroke(local,.598,.997,1.83)*impulse;
  float range=(.053+.021*mid+.016*high)*(1.-.31*nearSide);
  float radius=range*split*(1.+.21*k.x+.069*wind.z)*(1.-.251*nearSide);
  float edge=r-radius-(.033*fog.y+.021*wind.a)*split;
  // Potential coordinates of a flow excluded from a growing region.
  // The downstream time delay returns smoothly to zero after each pulse.
  float ratio=radius*radius/max(.000056,dot(hull,hull));
  float stream=k.y*(1.-min(1.,ratio));
  float travel=k.x+hull.x*min(1.,ratio)-.14*k.y+.81*centre;
  float live=1.-smoothstep(.002,.008,-edge);
  float delay=.318*impulse*smoothstep(.23,.702,cycle)*(1.-smoothstep(.796,1.61,cycle));
  float transit=t-delay*bell(r*8.9);
  float slide=.177*transit+.108*advance(age/.416);
  vec2 frame=vec2(travel-slide,stream);
  vec4 roll=turbulence(frame*vec2(6.87,11.2)+vec2(3.57,2.79)+.41*wind.xw,.817*transit);
  vec4 gas=turbulence(frame*vec2(8.12,31.4)+1.36*roll.wy+.81*fog.yw,.73*transit);
  vec4 dust=turbulence(frame*vec2(11.23,69.6)+1.17*gas.yw+.043*fog.xw,.93*transit);
  vec4 hair=sampleField(frame*vec2(41.81,238.4)+3.3*gas.zw+1.61*dust.xy);
  vec4 air=sampleField(frame*vec2(24.76,83.63)+1.24*roll.wy+2.32*dust.xy);
  float vein=stream+.057*gas.g+.013*dust.x+.087*roll.x;
  float width=.017+.006*mid+.007*high+.021*nearSide;
  float bed=falloff(vein,width);
  float body=falloff(vein+.025*gas.x+.011*dust.z,.006+.006*nearSide);
  float glare=falloff(vein+.011*gas.x+.004*dust.w,.0021+.41*fwidth(vein));
  float pulse=sat(.341+1.51*gas.z+.96*dust.g+.49*hair.a+.63*roll.a);
  float tuft=sat(.35+1.16*gas.y+.84*dust.x+.49*hair.g);
  float opening=advance((age+.11-.429*x)/.39);
  float load=(.436+.124*mid+.148*high+.17*trail+.22*stop+.048*slant);
  float strength=opening*load*(1.-nearSide*(.775-.47*mid-.161*high));${e?`
  if(uTier==3.) strength*=1.-.231*nearSide;`:""}
  vec3 ink=vec3(.011,.01,.029),night=vec3(.067,.07,.157);
  vec3 violet=vec3(.281,.147,.358),lapis=vec3(.047,.201,.524);
  vec3 jade=vec3(.116,.594,.724),day=vec3(.896,1.05,1.028),sun=vec3(1.26,.598,.329);
  vec3 col=ink+night*medium*medium*1.42;
  vec3 resin=mix(lapis,violet,sat(.49+1.38*wind.y+.32*nearSide));
  vec3 current=mix(resin,jade,sat(.27+1.36*gas.x+.84*dust.a+.43*split));
  float shadow=1.-.85*split*(1.-live);
  col+=resin*(.49+1.13*medium)*strength*shadow*falloff(stream,.072);
  // The fine transported filaments sit in a slower volume of ink.
  float ridge=falloff(roll.z+.513*gas.x+.291*dust.g-.085,.072);
  float flash=sat(.29+1.52*roll.a+.81*gas.x+.76*air.w);
  float decay=bell(stream/.083)*(.12+.56*sat(.36+2.12*gas.z+1.31*dust.r));
  vec3 light=mix(resin,jade,sat(.47+1.92*gas.a+.89*dust.r));
  vec3 field=current*(.26+1.92*pulse*pulse)*bed;
  field+=light*decay*(.12+.86*flash*flash+.54*ridge);
  field+=day*decay*ridge*flash*(.17+.81*hair.y);
  field+=jade*body*(.04+.84*pulse+.58*hair.r);
  field+=day*glare*(.13+1.27*tuft*tuft);
  field+=sun*tuft*tuft*bed*(.29+.81*hair.a)*high;
  col+=field*strength*live;
  float crest=falloff(edge,.003+.008*pulse);
  float throat=bell((k.x+.084)/.059);
  float kick=falloff(r,.042)*snap;
  float tip=bell(length(vec2(k.x+radius,k.y))/.013);
  float spire=falloff(k.x+radius-.26*k.y,.0025)*falloff(k.y,.036);
  float streak=falloff(k.y,.002+.27*fwidth(k.y))*bell((k.x+radius)/.051);
  float echo=falloff(edge-.013-.013*gas.z,.004);
  float burn=split*(.28+.72*throat);
  col+=strength*burn*((day+.69*sun)*(tip*2.28+.74*streak+.7*spire)+jade*echo*(.27+.72*tuft));
  col+=strength*burn*lapis*bell(length(vec2(k.x+radius,k.y))/.073);
  col+=strength*split*sun*glare*live*throat;
  col+=strength*jade*kick*(.23+.54*medium);
  float flank=smoothstep(-.022,.003,-k.y);
  vec3 reflected=mix(jade,sun,high*flank*.857);
  col+=strength*(reflected*crest*(.24+1.14*pulse)+lapis*falloff(edge,.017))*split;
  float flint=falloff(edge-.004-.017*air.x,.0017+.45*fwidth(edge));
  col+=strength*day*flint*split*sat(.38+1.52*air.y+.63*gas.a);
  // The crest has a finite length. Arrest it in the upstream flow, then
  // let its two ends ride the bypass. Neither end persists between hits.
  float before=min(0.,cycle-.397),after=max(0.,cycle-.568);
  float head=.98*before+.76*after;
  float span=.038+.027*min(1.,abs(head)*6.);
  float crestTime=stroke(cycle,.062,.376,1.348)*impulse;
  float arrival=bell((k.x+radius-head)/span)*crestTime;
  float clash=bell((cycle-.501)/.097)*impulse;
  float flare=bell(length(vec2(k.x+radius,k.y))/.044)*clash;
  vec3 flame=mix(jade,day,.27+.35*high);
  col+=strength*arrival*live*(flame*(bed*.83+decay*.68+body*.46)+sun*tuft*bed*high*.61);
  col+=strength*(day+.29*sun)*flare*(.41+tuft);
  if(mid>.5){
    float boil=stream-.041+.038*gas.a+.023*dust.g;
    col+=strength*live*(violet*falloff(boil,.018)+jade*falloff(boil,.0035))*tuft;
    float ring=length(vec2(k.x*.86,k.y))-.33*advance((local-.46)/.939)+.064*fog.z+.024*wind.x;
    col+=strength*trail*(jade*falloff(ring,.007)+lapis*falloff(ring,.034))*(.08+.88*medium)*(.36+flash);
  }
  if(high>.5){
    float reflex=stream+.034+.096*roll.x+.034*gas.x+.009*dust.b+.003*hair.g;
    float bands=falloff(reflex,.003+.29*fwidth(reflex));
    col+=strength*live*sun*(.22+.92*pulse)*(.82*bands+.389*falloff(reflex,.017));
    float shear=falloff(edge+.004,.018)*(.24+.72*air.a);
    float flicker=sat(.43+1.38*dust.y+.62*air.a);
    float corolla=edge-.034-.029*roll.y-.01*gas.x;
    float over=falloff(corolla,.0039+.4*fwidth(corolla));
    col+=strength*arrival*sun*(.43*over+flicker*falloff(corolla,.014));
    col+=strength*sun*(falloff(edge-.008,.0032)+shear)*split*(.24+1.31*tuft);
  }
  // A displaced wake crosses the volume behind the main stream.
  float side=abs(x+.095*(y-.5)+.034*wind.g)+.32*p.y*p.y-.239+.022*slow;
  vec2 ray=vec2(side*47.,y*5.2+.78*t)+1.52*fog.xy+.74*wind.zw;
  vec4 layer=sampleField(ray);
  mat2 turn=mat2(1.53,1.36,-1.36,1.53);
  vec4 spark=sampleField(turn*ray+1.87*layer.rg);
  float rim=falloff(side+.065*layer.x+.012*spark.a,.04);
  float mist=sat(.33+1.21*layer.y+.84*spark.z+.63*fog.x);
  float arc=mid*stroke(mod(t+.46*y+.42,4.79),1.35,1.54,2.14);
  vec3 wave=mix(resin,jade,.37*mist+.21*arc);
  float wall=1.-smoothstep(.125,.354,abs(y-.51));
  col+=wave*rim*mist*opening*wall*(.067+.21*mid+.102*high+.61*arc);
  col+=resin*wall*medium*bell(side/.155)*(.06+.23*mid+.51*arc);
  float beam=falloff(vein+.082*gas.z+.036*dust.a,.0017+.29*fwidth(vein));
  col+=strength*beam*live*jade*(.17+.53*tuft);
  float maximum=max(col.r,max(col.g,col.b));
  col=mix(col,max(col,vec3(.72,.925,.95)*maximum),.73*smoothstep(.82,2.31,maximum));
  return col*(.13+.87*smoothstep(.005,.131,y));
}
`}var d=T(!0);function F(e){return t+`
mat2 spiral(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
// Integral of 1 - smoothstep(start,start+duration,t). Saturates at
// start + duration/2 without subtracting two large terms on long reveals.
float coast(float t,float start,float duration){
  float u=sat((t-start)/duration);
  return min(t,start)+duration*u*(1.-u*u*(1.-.5*u));
}
float timeFlow(float t){
  float forward=coast(t,.22,.61);
  float wait=max(0.,t-.98);
  float returnTime=wait-coast(wait,0.,.65);
  float wake=coast(returnTime,.4,1.24);
  return 1.73*forward-1.53*wake-.234*returnTime;
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float swell=sin(.93*t+.21*sin(.771*t));
  float x=(uv.x-.5)*.505;
  float y=uv.y;
  vec2 world=vec2(x,y-.5);
  vec3 deep=vec3(.006,.012,.047),ink=vec3(.092,.046,.156);
  vec3 blue=vec3(.051,.237,.521),aqua=vec3(.19,.731,.855);
  vec3 foam=vec3(1.17,1.32,1.33),sun=vec3(1.17,.818,.582);
  vec4 sky=turbulence(world*vec2(6.8,4.25)+vec2(.02*t,1.42),t*.58);
  vec4 mist=turbulence(world*vec2(16.8,10.73)+1.43*sky.xw+.4,t*.78);
  float fog=sat(.37+1.24*sky.y+.76*mist.w);
  vec3 col=deep+ink*(.18+.91*fog*fog)+blue*fog*fog*.21;
  // The T2 reveal ends early. Let its reversal start before the fade.
  float clock=t*(1.25-.25*mid);
  float pull=smoothstep(.0,.496,clock);
  float arrest=stroke(clock,.23,.987,1.783);
  float blow=stroke(clock,1.02,1.896,3.184);
  float echo=smoothstep(.96,2.026,clock);
  float yaw=.155+.014*arrest-.009*swell;
  float size=.104+.038*mid+.036*high-.014*arrest+(.018+.017*mid)*blow+.008*swell;
  float cy=uCard.w+.462*(1.-uCard.w);
  vec2 axis=vec2(x+.025,y-cy-yaw*(x+.025));
  vec2 plane=axis*vec2(1.,2.6);${e?`
  // Limit T3 to a tighter single orbit. Transform its whole plane
  // together so the receding crest keeps its position on the ring.
  if(uTier==3.) plane*=1.208;`:""}
  float rad=length(plane);
  float delay=.36*smoothstep(.04,.296,rad);
  // Use the unperturbed radius to keep the reversal independent of texture noise.
  float phase=timeFlow(clock-delay);
  vec2 norm=plane/max(.008,rad);
  float twist=15.87*sqrt(rad+.012);
  vec2 elbow=spiral(twist-phase-.371)*norm;
  float radius=rad+.031*sky.r+.013*mist.b;
  float flex=radius-size+.062*elbow.y;
  vec2 tube=vec2(24.*radius,3.73*elbow.x)+vec2(.47*elbow.y,-.051*t);
  vec4 eddy=turbulence(tube+.41*sky.zx,.62*t);
  vec4 strand=turbulence(tube*vec2(2.22,1.62)+1.14*eddy.rb+.41*elbow,.74*t);
  float curl=flex+.056*eddy.r+.025*strand.z;
  float ribbon=curl-.017*strand.w+.025*eddy.a;
  float band=falloff(ribbon,.024);
  float glint=sat(.48+1.06*eddy.x+.75*strand.b+.42*elbow.x);
  float intensity=pull*(.49+.24*mid+.09*high+.39*blow+.222*arrest+.056*swell);
  float disk=bell((radius-.154-.032*elbow.y)*(10.2-2.4*mid));
  vec3 ring=ink*.431+blue*(.33+.89*glint+.37*mist.g);
  col+=ring*disk*intensity*(.37+.71*fog);
  float vortex=elbow.x+.81*eddy.b+.39*strand.a;
  float trail=disk*intensity*sat(.5+.5*elbow.y);
  col+=mix(blue,sun,.28*high)*trail*(.68*falloff(vortex,.28)+.69*falloff(vortex,.037));
  col+=aqua*disk*intensity*falloff(vortex-.36,.39)*sat(.5-.6*elbow.y)*.79;
  col+=aqua*band*intensity*(.2+.92*glint);
  // The same pearl-white crest goes partway round, stalls and retreats.
  // Keeping it in the flow makes the change of direction readable.
  float crest=bell((radius-.159-.026*elbow.y)*17.);
  vec2 lead=spiral(phase-1.533)*vec2(1.,0.);
  float head=dot(norm,lead)+.19*eddy.a-.055*strand.z;
  float shine=mid*pull*crest*smoothstep(.731,1.01,head)*sat(.82+.96*eddy.g+.56*strand.r);
  col+=foam*shine*(.11+.98*falloff(vortex+.29,.34));
  col+=aqua*shine*(.31+.49*glint);
  float cusp=radius-.159-.026*elbow.y+.018*eddy.g+.008*strand.y;
  col+=mix(foam,sun,.91*high)*shine*falloff(cusp,.007)*(1.72+.74*high);
  col+=foam*intensity*falloff(curl,.003+.31*fwidth(curl))*(.13+.68*glint);${e?`
  // Allow the turning crest to stand alone until T4.`:""}
  if(${e?"high":"mid"}>.5){
    float turn=radius-.095+.031*elbow.x+.028*eddy.g+.010*strand.z;
    col+=foam*intensity*falloff(turn,.003+.34*fwidth(turn))*(.31+.53*glint);
    col+=aqua*intensity*falloff(turn,.021)*(.41+.48*glint);
  }
  if(high>.5){
    // Secondary tidal arm unfurls in the reversed wake.
    vec2 arm=spiral(1.29*twist-1.11*phase)*norm;
    float upper=radius-.199-.072*arm.x+.054*eddy.b+.018*strand.g;
    float light=echo*sat(.24+.85*arm.y+1.21*eddy.w);
    col+=sun*light*(1.32*falloff(upper,.003+.27*fwidth(upper))+.63*falloff(upper,.018));
    col+=ink*echo*falloff(upper,.046)*(.38+.74*glint);
  }
  float gap=.033+.023*mid+.012*high-(.008+.004*mid)*arrest+.007*blow;
  float eye=rad-gap+(.009*eddy.w+.004*strand.r)*smoothstep(.01,.046,rad);
  float close=smoothstep(-.024,.022,eye);
  col=mix(deep*.26+ink*glint*.148,col,close);
  col+=sun*falloff(eye,.005+.24*fwidth(eye))*intensity*(.24+.74*glint);
  col+=sun*arrest*bell(eye*34.)*(.23+.13*mid+.13*high);
  // Refracted response is carried down the far side of the tidal column.
  // The returning surge reaches the lower tide last.
  float travel=timeFlow(clock-.541);
  float bang=stroke(clock,1.523,2.188,3.613);
  float rolling=advance((t+.023)/.47);
  float swellN=sin(.84*t+.076*travel);
  float depth=y-.151+.007*sin(.31*travel)-.192*x-.772*x*x+.02*swellN;
  float slope=depth+.078*sky.z+.036*mist.x;
  vec2 low=vec2(x*6.48-.536*travel,14.73*slope);
  vec4 tide=turbulence(low+vec2(.37,2.63),t*.714);
  vec4 channel=turbulence(2.3*low+.68*tide.yw+vec2(.1*travel,.34),t*.931);
  float rush=sin(13.5*x-1.08*travel+.42*tide.g);
  float lip=slope+.039*tide.y+.015*channel.x+.014*rush;
  float breakPoint=sat(.1+1.04*rush+.68*channel.y);
  float wet=sat(.45+1.23*tide.a+.81*channel.w+.28*mist.b);
  float surf=(.45+.27*mid+.23*high+.76*bang+.1*swellN)*rolling;
  vec3 face=deep+ink*fog*.5+blue*wet*wet*surf;
  col=mix(col,face,1.-smoothstep(-.019,.031,lip));
  col+=blue*surf*falloff(lip,.051)*(.46+.91*wet);
  col+=aqua*surf*falloff(lip,.012)*(.23+.84*wet);
  col+=foam*surf*falloff(lip,.002+.3*fwidth(lip))*wet;
  col+=mix(aqua,sun,high)*surf*falloff(lip,.026)*breakPoint*(.29+.86*wet)*(.35+.33*mid+.31*high);
  if(high>.5){
    float spray=lip-.056+.058*channel.z+.068*tide.w;
    col+=aqua*surf*falloff(spray,.013)*wet;
    col+=sun*surf*wet*(falloff(spray,.003+.3*fwidth(spray))+.26*falloff(spray,.017));
  }
  float shear=world.x-.192*sin(world.y*8.68+.204*travel)+.082*sky.x+.054*mist.g;
  float deepLight=bell(world.y*3.52);
  float weight=deepLight*surf*(.43+fog)*(.55+.89*mist.a);
  col+=blue*falloff(shear,.077)*weight;
  col+=aqua*falloff(shear,.011)*weight*.54;
  col+=ink*falloff(shear-.068,.029)*deepLight*surf;
  col+=aqua*falloff(shear+.034+.051*mist.g,.013)*weight*.37;
  if(high>.5){
    float wave=world.x+.233*sin(world.y*7.82+.211*travel-.58)-.138*sky.z+.057*mist.x;
    float farGlow=deepLight*surf*echo*(.59+1.15*mist.a);
    col+=mix(ink,aqua,.49+mist.g)*falloff(wave,.042)*farGlow;
    col+=aqua*falloff(wave,.007)*farGlow*.49;
  }
  return col*(.11+.89*smoothstep(.027,.175,y))*(1.-.48*smoothstep(.923,1.,y));
}
`}var h=F(!0);var p=t+`
vec2 foldGlass(vec2 p,vec2 focus,float span,float bend){
  vec2 d=p-focus;
  float a=bend*exp2(-dot(d,d)/(span*span));
  return focus+mat2(cos(a),sin(a),-sin(a),cos(a))*d;
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float m=step(2.5,uTier),hi=step(3.5,uTier);
  float x=(uv.x-.5)*.49,y=uv.y-.5*(uCard.y+uCard.w);
  // The approaching surface bends the ray before it reaches the far curtain.
  float nearSide=1.-smoothstep(-.21,.207,y);
  float a=t-.403*nearSide;
  float sweep=a-.55*(.23+x*(1.-2.*nearSide));
  float lift=advance((a-.077)/.93);
  float unfolding=stroke(sweep,.099,.463,1.351);
  float rise=advance((sweep+.061)/.753);
  float wave=sin(1.06*a+.59*sin(.703*t)+1.72*nearSide);
  float slow=sin(.53*t-.9*nearSide);
  float level=.341+.015*nearSide-.006*slow;
  vec2 p=vec2(x,y);
  vec4 mist=turbulence(p*vec2(6.33,7.1)+vec2(.045*t,3.78),.63*t);
  vec4 highSky=turbulence(p*vec2(10.4,11.23)-mist.wz+3.2,.414*t);
  float h=abs(y)-level;
  vec2 q=vec2(x,h*(1.134-.128*nearSide));
  // T2 is a single high veil and a diffuse echo. T3 pulls the opposite
  // veil into focus. T4 bends both around a second warm image.
  float bend=.205+.702*m+.544*hi+.54*unfolding+.249*wave;
  float knot=.041+.036*slow-.125*nearSide-.097*(1.-lift);
  q=foldGlass(q,vec2(knot,.012),.118,bend*(1.-1.85*nearSide));
  q=foldGlass(q,vec2(-.177+.022*slow,.024),.123,-bend*.57);
  float slip=.107*lift+.014*a;
  vec4 wind=turbulence(q*vec2(6.92,5.31)+vec2(2.72-slip,1.31),.442*t);
  float tail=.023*sin(q.x*19.3+1.87*nearSide-.51*t)+.015*sin(q.x*26.1+.676*t);
  float dist=q.y-(.19-.36*nearSide)*q.x-tail-.069*wind.g-.035*wind.b+.071*(1.-lift);
  float rim=smoothstep(-.009,.005,dist);
  float tilt=.25+.201*q.x+.1*slow-.71*nearSide;
  float angle=q.x+q.y*tilt+.021*wind.a+.031*mist.r+.015*highSky.g;
  vec2 ray=vec2(1.87*(angle-slip),.91*dist);
  vec4 shafts=turbulence(ray*vec2(10.31,3.03)+2.13*wind.xy,.64*t);
  vec4 threads=sampleField(ray*vec2(86.6,9.11)+1.82*shafts.wz);
  float beam=sat(.451+1.19*shafts.r+.34*threads.g+.51*wind.b);
  float medium=sat(.55+.84*mist.z+.82*highSky.w);
  float lamp=rise*(.46+.31*m+.23*hi+.42*unfolding+.071*wave);
  float focus=1.-.81*(1.-m)*nearSide;
  float fibre=falloff(dist,.012);
  float skin=falloff(dist,.00127+.35*fwidth(dist));
  float core=falloff(dist-.001,.0047);
  float glow=falloff(dist,.058);
  float fine=falloff(dist+.009+.035*shafts.z,.0023+.31*fwidth(dist));
  float spill=rim*falloff(dist,.089)*(.132+1.191*beam*beam);
  vec3 aqua=vec3(.057,.895,.771), sky=vec3(.099,.309,.77);
  vec3 rose=vec3(.96,.546,.231),amethyst=vec3(.412,.244,.702);
  vec3 moon=vec3(.944,.871,.748);
  float night=sat(.49+.94*wind.z+.33*mist.b+.67*nearSide);
  vec3 edge=mix(aqua,amethyst,.16+.59*night);
  vec3 back=vec3(.009,.01,.034)+mix(vec3(.036,.067,.157),vec3(.150,.089,.176),nearSide)*medium*medium;
  float behind=bell((x+.11*y+.089*highSky.a)*6.);
  vec3 color=back+vec3(.041,.059,.116)*behind*(.07+medium);
  float caustic=bell((angle-.164*wave+.114*(1.-rise))/.054);
  float gleam=lamp*focus*caustic*(.14+.56*m+.34*unfolding);
  color+=moon*gleam*(.43*core+.23*fibre);
  color+=sky*gleam*(.15+.87*beam)*falloff(dist,.099);
  color+=aqua*gleam*.23*rim*falloff(dist,.11)*sat(.32+shafts.z+threads.g);
  color+=sky*lamp*(.47+.74*wind.r)*glow*(.35+.63*medium);
  color+=sky*lamp*(1.-focus)*falloff(dist,.05)*(.44+.46*beam);
  lamp*=focus;
  color+=edge*lamp*spill;
  color+=aqua*fibre*lamp*(.189+.47*beam);
  color+=moon*lamp*core*beam*beam;
  color+=mix(moon,aqua,night)*skin*lamp*(.27+.36*beam);
  if(m>.5){
    color+=rose*fine*lamp*(.07+.57*beam*beam);
    float reflected=falloff(dist-.035-.037*shafts.z+.048*wind.z,.004);
    color+=aqua*reflected*lamp*(.105+.153*caustic);
    float beamLight=sat(.26+.73*threads.x+.9*shafts.y);
    color+=edge*beamLight*rim*lamp*falloff(dist,.091)*.46;
    float haze=dist+.051+.154*wind.a+.045*mist.g;
    color+=sky*falloff(haze,.022)*medium*lamp*.42;
  }
  if(hi>.5){
    vec2 r=vec2(x,h)+vec2(-.113+.09*nearSide,.033+.012*wave);
    // One optical path through both sheets. The image of the far edge
    // inverts and widens as it crosses the moving caustic.
    r+=vec2(.04,-.023)*rim*falloff(dist,.065);
    r=foldGlass(r,vec2(.023,.061),.101,-1.47-.379*slow);
    vec4 far=turbulence(r*vec2(9.5,7.1)+1.09*mist.yx+vec2(.122*t,-1.3),.467*t);
    float layer=r.y+.283*r.x-.067*far.w-.024*sin(23.*r.x+1.35*slow);
    float iridescence=sat(.558+1.96*far.x+.734*mist.g);
    float lit=rise*(.441+.38*unfolding+.173*wave);
    float bank=falloff(layer,.018);
    vec3 chroma=mix(amethyst,rose,iridescence);
    color+=chroma*bank*lit*(.165+.67*iridescence);
    float spark=falloff(layer,.017)*falloff(dist,.039);
    float prism=falloff(layer-.016-.05*far.r,.0031)*iridescence;
    color+=chroma*prism*lit*(.14+.33*beam);
    color+=mix(rose,moon,beam)*spark*lit*1.24;
    color+=sky*lit*falloff(layer-.017,.052)*(.19+.61*medium)*sat(1.82*far.z+.42);
    color+=moon*falloff(layer,.00163+.28*fwidth(layer))*lit*iridescence;
  }
  // A slower wave moves through the end faces and shears the reflected ray.
  float taper=1.-smoothstep(.21,.351,abs(y));
  float face=smoothstep(-.09,.09,x)*2.-1.;
  float seam=abs(x) + y*y*.455 + .016*sin(12.*y+.67*t)
    +.013*sin(19.*y-.326*t+face)+.009*cos(8.*y+.346*t)+.053*mist.z+.016*highSky.a;
  float portal=seam-.212+.012*slow-.042*(1.-lift);
  float through=smoothstep(-.019,.008,portal);
  vec4 shaft=sampleField(vec2(88.*portal+1.31*highSky.b,3.*y-.37*t));
  float taperLight=lamp*taper*(.28+.72*m)*(.48+.86*mist.a+.09*unfolding);
  color+=mix(sky,amethyst,.27+.21*face)*falloff(portal,.046)*taperLight*(.52+shaft.x*.64);
  color+=edge*through*taperLight*(.27+.32*shaft.y+.33*shaft.w);
  float inner=portal+.021+.027*mist.g+.009*shaft.z;
  color+=aqua*falloff(inner,.0019)*taperLight*(.084+.427*max(shaft.z,0.));
  float spear=falloff(portal,.004);
  color+=sky*taperLight*spear*(.082+.92*medium*medium);
  if(hi>.5){
    float shine=bell((a-.672-.126*face+.52*y)/.31)+.21*bell((sin(.93*a+1.74*y+1.13*face))/.402);
    color+=moon*taperLight*shine*(.22*falloff(portal,.037)+.51*spear);
    color+=rose*taperLight*falloff(portal-.017+.062*wind.z,.005)*(.15+.98*shine);
  }
  float brightness=max(color.r,max(color.g,color.b));
  color=mix(color,vec3(.84,1.025,.988)*brightness,.703*smoothstep(.74,1.91,brightness));
  return color*(.17+.83*smoothstep(.013,.176,uv.y))*(1.-.41*smoothstep(.943,1.,uv.y));
}
`;function j(e){return t+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=.52*(uv.x-.5),z=1.-uv.y;
  float local=t-1.28*x;
  float eclipse=stroke(local,.097,.749,2.429);
  float push=stroke(local,.319,.983,2.614);
  float tail=stroke(local,.706,1.427,3.26);
  float drift=.221*t+.61*advance((t-.08)/2.57);
  float respiration=sin(.994*t+.39*sin(.633*t)-4.77*x);
  float beat=sin(.792*t-3.013*x+1.2*z);
  float height=.93+.077*beat;
  vec2 p=vec2(x,z);
  vec4 deep=turbulence(p*vec2(5.31,4.136)-vec2(.49*drift,.28*push),.47*t);
  vec4 haze=turbulence(p*vec2(11.4,7.21)+1.89*deep.wz-vec2(drift,.1*t),.637*t);
  float grain=sat(.43+1.118*deep.x+.82*haze.z);
  vec3 ink=vec3(.006,.013,.046),blue=vec3(.056,.186,.341);
  vec3 jade=vec3(.067,.603,.704),ice=vec3(.736,1.117,1.13);
  vec3 water=ink+blue*(.29+.34*grain);
  // Far off-axis skylight filtered through hundreds of metres of water.
  float sun=x-.074+.457*z+.013*deep.w;
  float ray=sun/(.347+z);
  vec4 beam=sampleField(vec2(8.11*ray+.16*t,.56*drift+.17*z));
  vec4 glint=sampleField(vec2(31.3*ray+.64*beam.g,.216*t+.24*haze.r));
  float caustic=sat(.431+.953*beam.z+.33*glint.y+.446*deep.z);
  float halo=bell(3.62*ray)*exp2(-4.47*z);
  float light=(.638+.209*mid+.157*high)*height;${e?`
  // T3 is lit through a narrow break overhead. Keep the dorsal
  // edge in motion across the shaft as the rest recedes into shadow.
  if(uTier==3.) light*=.42+.58*bell((ray+.079)*5.33);`:""}
  water+=blue*light*exp2(-3.73*z)*(.23+grain);
  water+=jade*light*bell(ray*1.91)*exp2(-5.73*z)*(.29+.624*grain);
  water+=ice*halo*light*(.136+.918*caustic*caustic);
  float scattered=bell((sun-.097)*4.31)*bell((z+.04)*7.42);
  water+=mix(jade,ice,caustic)*scattered*light*(.169+.416*caustic);
  // The lit dorsal boundary is only a fragment of something much larger.
  float sweep=x-.433*drift;
  float crest=.278-.218*eclipse-.034*mid-.032*high+.024*respiration;
  float vault=z-crest+.116*x+.043*sin(6.34*sweep+1.)-.048*sin(3.4*sweep+2.73);
  float shadow=vault+.047*deep.z+.024*haze.a;
  float edge=shadow+.11*deep.g-.067*haze.r;
  float gleam=falloff(edge,.019);
  float sheenTop=falloff(edge-.032*deep.r,.004+.36*fwidth(edge));
  float umbra=smoothstep(-.021,.034,shadow);
  float depth=smoothstep(-.052,.281,shadow);
  vec3 night=ink+blue*(.066+.218*grain+.082*beat);
  water=mix(water,night,umbra*(.786+.127*depth));
  float flank=falloff(shadow,.019)*(.236+.583*grain);
  water+=mix(blue,jade,grain)*flank*light*(.19+.37*eclipse);
  float skim=shadow+.007+.012*haze.g-.017*deep.b;
  float rim=falloff(skim,.002+.28*fwidth(skim));
  water+=ice*rim*light*(.162+.427*eclipse)*grain*caustic;
  float silver=light*(.12+.18*mid+.164*high+.411*eclipse);
  float scatter=bell((shadow-.046)*7.11)*caustic;
  water+=mix(blue,jade,grain)*silver*gleam*grain;
  water+=ice*silver*sheenTop*grain*grain*.51;
  water+=blue*silver*scatter*bell(ray*1.41);
  // A broad water column moves with the unseen body. Its lower margin
  // slips laterally and throws off a much slower counter-current.
  float slant=x+.091*sin(4.4*z-.45*t)-.163*z;
  float shoulder=.207+.07*sin(5.31*z-.69*t)+.041*beat;
  float shade=slant+shoulder+.18*deep.y+.071*haze.w;
  float ribs=bell(12.9*shade)*bell((z-.42)*4.361);
  water+=blue*ribs*(.436+.311*push)*(.26+.894*grain);
  float reach=bell((z-.427)*3.91);
  float veil=shade+.02+.076*haze.a;
  water+=jade*reach*falloff(veil,.026)*(.126+.37*push)*grain;
  // A portion of the water is pulled laterally into the cavity left by the
  // body. Rotate the local flow coordinates; the pressure ridge itself is not
  // a second moving waterline.
  vec2 c=vec2(-.18+.269*sin(.837*t-1.14)+.147*advance((t-.16)/1.84),.795+.025*beat);
  vec2 d=p-c;
  float influence=bell(length(d*vec2(5.14,7.13)));
  float angle=influence*(.37+.226*beat+.435*push);${e?`
  // Less water turns with the body. The pressure wave is still alive.
  if(uTier==3.) angle*=.66;`:""}
  vec2 q=c+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*d;
  float bank=q.y-.787+.41*q.x+.049*sin(5.62*q.x-.682*t)-.031*beat-.023*push;
  vec2 current=vec2(5.11*q.x-2.27*drift,14.71*bank+.07*t);
  vec4 wake=turbulence(current+.64*deep.xw,.589*t);
  vec4 flowline=turbulence(current*vec2(2.06,3.261)+1.306*wake.xy+.171*haze.zw,.83*t);
  float slip=bank+.226*deep.g+.084*wake.z+.039*flowline.w;${e?`
  if(uTier==3.) slip*=1.39;`:""}
  vec4 split=sampleField(vec2(19.89*x-4.21*drift,154.*slip)+1.147*flowline.xy);
  float fleck=sat(.527+1.211*wake.x+.792*flowline.g+.737*haze.r);
  float speed=advance((local-.21)/1.09)*(.493+.138*mid+.173*high+.146*beat)+.389*push;
  float volume=bell(6.871*slip)*(.219+.581*fleck);
  float ripple=slip+.036*wake.y+.053*deep.z+.018*split.z;
  float under=slip-.018+.011*flowline.x-.013*deep.y;
  float sheen=falloff(ripple,.003+.39*fwidth(ripple));
  float detail=wake.r+.41*flowline.z+.131*split.w;
  float refraction=falloff(detail,.063+.33*fwidth(detail));
  water+=blue*speed*bell(7.4*slip)*refraction*.45;
  water+=ice*speed*sheen*fleck*.397;
  water*=1.-.581*speed*falloff(under,.012);
  water+=blue*volume*(.113+.91*speed);
  float skin=falloff(slip,.057);
  water+=jade*speed*skin*(.097+.336*fleck);
  float glow=volume*speed*sat(.54+1.03*haze.w+.73*flowline.w);
  water+=mix(blue,jade,grain)*glow*(.37+.46*refraction);
  water+=ice*speed*falloff(slip,.007+.39*fwidth(slip))*fleck*fleck*.394;
  if(mid>.5){
    float keel=bank+.057+.119*deep.z+.099*haze.x-.051*flowline.y;
    float ghost=falloff(keel,.036)*(.16+.73*grain);
    water+=mix(blue,jade,grain)*speed*ghost*.82;
    water+=ice*speed*falloff(keel,.003+.31*fwidth(keel))*fleck*.31;
  }
  if(high>.5){
    float eddy=q.y-.869+.352*q.x-.041*sin(5.76*q.x-.641*t)-.032*tail;
    vec4 tide=turbulence(vec2(5.17*q.x-.572*t,17.1*eddy)+1.3*deep.yw+.912*haze.gb,.827*t);
    float foam=sat(.392+1.467*tide.x+.647*haze.a);
    float bend=eddy+.167*deep.w+.122*tide.y+.073*haze.b;
    float shine=advance((local-.692)/1.211)*(.64+.147*respiration)+.813*tail;
    water+=vec3(.081,.671,.544)*shine*falloff(bend,.049)*foam;
    water+=ice*shine*falloff(bend,.004+.27*fwidth(bend))*foam*foam;
    float currentEdge=flowline.w+.47*split.y-.161*deep.g;
    float breakUp=falloff(currentEdge,.064+.47*fwidth(currentEdge))*bell((bend+.027)*19.);
    water+=vec3(.134,.613,.529)*breakUp*shine*foam*.574;
    // The shadow moves across the sun before the near side starts to roll.
    float bankLight=bell((z-.174)*8.342)*(.372+.45*grain);
    float surge=stroke(local,.355,.928,1.811);
    float eclipseLight=bell((ray+.312)*8.92)*(.38+.91*caustic);
    water+=jade*bankLight*eclipseLight*(.57+.216*respiration+.702*surge);
    float flankMotion=stroke(local,.37,1.273,2.57);
    float shoulderLight=bell((z-.411)*4.391)*(.236+.89*flankMotion+.183*beat);
    float pressure=shadow+.235*x-.138-.041*haze.w+.093*deep.x;
    float glimmer=falloff(pressure,.041)*(.166+.774*grain);
    water+=mix(blue,jade,grain)*shoulderLight*glimmer;
    water+=ice*shoulderLight*falloff(pressure+.03*haze.r,.004+.33*fwidth(pressure))*grain*.236;
  }
  // Suspended matter retains its own geometry while the light passes.
  vec2 dust=(p-vec2(.052*drift,.017*t))*23.;
  vec4 speck=texture2D(uNoise,(floor(dust)+.5)/256.);
  float r=length(fract(dust)-(.16+.68*speck.xy));
  float core=bell(r*13.7);
  float cloud=bell(r*6.42);
  float response=.014+.287*halo+.536*volume*speed;
  water+=ice*response*(core+.181*cloud)*smoothstep(.77,.997,speck.z)*(.31+.69*speck.w);
  return water*(.218+.782*smoothstep(.0,.173,uv.y));
}
`}var u=j(!0);var m=`  const vec3 cobalt=vec3(.035,.258,.87);
  const vec3 pool=vec3(.053,.754,1.);
  const vec3 gleam=vec3(.68,1.01,1.13);
  const vec3 lilac=vec3(.374,.167,.93);
`,g=`  // Fold the ray twice through moving facets. Adjacent ridges compress
  // in one direction and spread out in the other as the pressure passes.
  vec2 blueNet(vec2 p,float t){
    vec4 f=dTap(p+vec2(.26*t,-.23*t));
    vec4 q=dTap(p*1.85+.96*f.xz+vec2(-.33*t,.42*t));
    vec4 m=dTap(p*.64+1.2*q.wz+vec2(-.15*t,.123*t));
    vec2 n=.58*f.xy+.32*q.zw+.1*m.xw;
    float a=dSoft((n.x+.11*n.y-.589)*27.);
    float b=dSoft((n.y-.473)*23.);
    return vec2(.56*a+.37*b+.84*a*b,m.z+.32*q.w);
  }
`,v=`  // A suspended drop is a thick lens. The optically displaced texture
  // terminates at the silhouette; an off-axis glint moves with the normal.
  vec3 dropLens(vec3 farLight,vec2 p,vec2 extent,float bank,float t,float bend,float live){
    vec2 q=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p/extent;
    float belly=1.+.18*q.x-.09*q.x*q.x;
    q.y*=belly;
    q.y+=bend*(q.x*q.x-.39)+.055*sin(5.*q.x-1.72*t);
    float h=dot(q,q);
    // At T2 the narrow silver reflection can travel by a full pixel
    // between samples. Filter before the silhouette branch, conserving
    // its integrated brightness as the lens tilts toward the camera.
    float footprint=uTier<2.5?fwidth(h):.0;
    if(h>1.31)return farLight;
    float nz=sqrt(max(.001,1.-h));
    vec2 normal=q*vec2(.54,1.);
    vec2 uv=normal*(1.32-.93*nz)+vec2(.31*t,-.23*t);
    vec2 light=blueNet(uv*1.56,.59*t);
    vec4 film=dTap(uv*vec2(3.,6.6)+.78*light);
    float rim=dLobe((h-.886-.04*film.x)*16.);
    float silver=dLobe((h-.977)*42.);
    if(uTier<2.5){
      float spread=inversesqrt(1.+309.*footprint*footprint);
      silver=spread*dLobe((h-.971)*42.*spread);
    }
    float ray=dLobe((q.y-.42-.17*q.x+.34*film.y)*6.3);
    float fire=dSpot((normal-vec2(-.17,.73))*vec2(8.,6.));
    float flare=dLobe((q.y+.64-.37*q.x)*9.)*dLobe((q.x-.15)*2.7);
    vec3 core=vec3(.002,.014,.092)+.21*lilac*film.w+.23*cobalt*light.y;
    core+=pool*(light.x*(.14+.29*nz)+.35*ray+.22*film.x*q.y*q.y);
    core+=gleam*(.14*ray*light.y+fire*1.67+flare*(.33+.61*film.x));
    core=mix(core,farLight,.17*nz)+pool*rim*(.31+.66*film.y);
    core+=gleam*silver*(.31+.59*abs(q.y));
    float feather=max(.0,.61*footprint-.029);
    return mix(farLight+pool*dLobe((h-1.)*6.)*.26,core*live,dFall(.973-feather,1.032+feather,h));
  }
`,w=`  // The wide sorcery carries a long rolling wave.
  vec3 tideEdge(vec3 base,vec2 p,Cast c,float low,float power,float late){
    // The second projection is upside down, never laterally reversed.
    // It samples the same swell a fraction later, through a deeper layer.
    float center=c.aim;
    float dx=p.x-center*uAspect;
    float t=c.t;
    float local=dx*6.6;
    float cut=dLobe(local);
    float slope=.116*(low*2.-1.);
    float push=power*(.54+.46*cut);
    vec2 n=tmSurface(p.x+.051*low,t-.22*low,.26+.44*push,c.s);
    float roll=sin(local*1.32-.63*t+.19*low)*cut;
    float bump=.049*roll+.032*cut-.017*dLobe((local+.94)*1.56);
    float h=.879+n.x*(.91-.29*low)+dx*slope*.62+bump*(.66+.39*push)*(1.-.39*low);
    float v=p.y-h;

    float dep=max(.0,-v);
    // Only the crest follows the wave velocity. Deeper caustics are in
    // water coordinates with a small, depth-dependent refractive offset.
    float surface=dLobe(dep*11.);
    float lensX=p.x-.031*n.y-.024*cut*roll-.12*center*uAspect;
    vec2 ref=vec2(lensX*8.6-.39*t,(dep-(h-.882)*(.87-.61*surface))*22.+.34*t);
    vec4 lens=dTap(ref*.82);
    float grazing=dLobe((v-.001)*132.);
    float radius=.057;
    float pinch=dLobe((dx+v*.32)/radius);
    float load=.33+.64*push+.21*late;
    vec3 scatter=pool*grazing*(.39+.8*lens.y)*load;
    scatter+=gleam*dLobe(v*518.)*(.33+.62*lens.g+.38*push);
    scatter+=pool*dLobe(v*23.)*(.12+.22*cut)*load;
    // A thin underside catches the light where the crest turns over.
    vec4 riffle=dTap(vec2(lensX*53.-.73*t,dep*43.+.25*t)+lens.wz);
    float lip=dLobe((v+.008+.009*riffle.z+.006*n.y)*351.);
    float streak=smoothstep(.37,.77,lens.b+.33*riffle.r);
    scatter+=gleam*lip*streak*(.21+.59*cut)*c.full;
    if(v<.008){
      vec2 net=blueNet(ref*.79+.55*lens.rg,.46*t);
      float rays=dLobe((dx-dep*(.46+.27*n.y))*14.);
      float lines=dTap(vec2((lensX+.4*dep)*52.-.31*t,lens.x*.7+t*.085)).x;
      vec3 underside=vec3(.004,.029,.107)+cobalt*(.24+.39*net.y)*load;
      underside+=pool*(net.x*(.34+.51*push)+.31*rays*lines+.18*cut);
      underside+=gleam*(.23+.67*pinch)*push*net.x*lines;
      underside*=1.-.59*dLobe((v+.006)*198.)*(.31+.69*streak);
      base=mix(base,underside,dFall(-.004,.003,v)*dFall(.056,.233,dep));
    }
    if(c.high>.5){
      float minor=h+.033-.026*cut*(.35+late)+.009*sin(p.x*23.+1.24*t+c.s);
      float membrane=dLobe((p.y-minor+.004*n.y)*306.);
      scatter+=(lilac*.52+pool*.81)*membrane*(.32+.84*lens.b)*(.26+late);
      scatter+=gleam*pinch*dLobe(v*34.)*late*(.34+grazing);
    }
    return base+scatter;
  }
`,y=`  // The current holds several standing folds for enchantments. Curvature
  // controls both the deflection and the narrow edge facing the light.
  vec3 pleats(vec2 p,vec3 sky,Cast c,float power){
    float seed=c.s,t=c.t;
    float y=p.y;
    // A crease runs down the sheet. Aperture follows a slower travelling
    // compression, so a bright accent can never teleport the fold.
    float flow=t-.91*(1.-y);
    float x=p.x+.048*sin(6.3*y+.79*flow+seed)+.022*sin(12.*y-.54*flow);
    float slow=.5+.5*sin(flow*.73+seed);
    float load=envelope(c.lapse-.51*(1.-y),.78,1.56)+.63*c.rest*envelope(c.cycle-.51*(1.-y),.73,1.31);
    float width=.087+.025*sin(flow*.86+seed)-.028*load;
    float bend=uB==3.?.123:.36;
    float dx=x-uAspect*bend-(1.-y)*.54;
    vec4 g=dTap(vec2(19.*dx-.29*t,y*4.+seed));
    vec4 f=dTap(vec2(57.*dx+.42*g.x+.21*t,y*7.-.34*t));
    vec4 ripple=dTap(vec2(84.*dx,17.*y+1.31*t)+.73*g.xw+.42*f.rg);
    float wave=dx+.023*(g.y-.5)+.009*(f.g-.5)+.004*(ripple.x-.5);
    float d=abs(wave);
    float first=dLobe(d*26.)+.17*dLobe(d*11.);
    float second=dLobe((wave-.11+.041*slow+.018*load)*36.)*c.full;
    float third=dLobe((wave+width)*51.)*c.high;
    float light=first+.67*second+.91*third;
    float edge=dLobe((wave+.011*f.y)*317.);
    float ray=dLobe((f.x*.54+.46*g.z-.49)*13.);
    float beam=.53*g.z+.67*f.y*f.y+.35*ray;
    float contact=dLobe((d-.02)*41.)*c.high*(c.next+c.tail);
    vec3 tint=mix(cobalt,lilac,.5+.45*sin(17.*dx+t));
    float foldShadow=dLobe((wave-.008-.008*f.b)*104.);
    float ridge=dLobe((wave-.013*g.y+.018)*402.)*smoothstep(.23,.69,f.y+.27*g.x);
    float refraction=wave+.027*(ripple.g-.5)+.036*(g.z-.5);
    float hair=dLobe((refraction+.033)*307.)*smoothstep(.25,.79,ripple.y+.29*f.z);
    float facet=.5+.5*smoothstep(.21,.73,.66*f.g+.34*ripple.b);
    sky+=tint*light*(.49+.64*beam)*(1.-.69*foldShadow)*(.64+.47*facet);
    sky+=pool*light*(.19+.61*power)*beam*(1.-.53*foldShadow);
    sky+=gleam*hair*(.15+.35*load)*c.full;
    sky+=gleam*ridge*(.21+.63*beam)*(.54+.49*load);
    sky+=gleam*(edge*(.28+.65*f.x)+.29*ray*light+.55*contact);
    if(c.high>.5){
      float turn=.039*sin(4.7*y-.81*flow+seed);
      float fold=dLobe((dx-width+turn+.013*g.y)*87.);
      float focus=dSoft((wave-turn+.044)*132.);
      sky+=pool*fold*(.33+.68*f.g)*(.48+.83*power)+gleam*focus*(.33+g.z)*(.29+power);
      float ribs=dLobe((wave+width-.009*f.z)*336.);
      sky+=(.42*gleam+.58*lilac)*ribs*(.33+.69*g.y)*(.31+.64*power);
    }
    return sky;
  }
`,b=`${c}
  // The opening and the later return share one phase. Slow down
  // through the far turn without crossfading two unrelated positions.
  float currentAt(float t,float seed){
    float u=max(.0,t-.104);
    float phase=.94*u+.71*(1.-exp2(-1.29*u))+.56*smoothstep(.0,1.6,u);
    float reach=.38-smoothstep(1.84,3.81,u)*(.088+.034*sin(.53*u+seed));
    return .5-reach*cos(phase);
  }
  // A single suspended lens cannot split and reform on the creature's
  // echo. Keep one pressure peak and let the field alpha take it away.
  Cast tideCast(){
    Cast c=readCast();
    if(uB>=4. && c.full<.5){
      float beat=c.t-c.lapse;
      float attack=uCut==4.?.12:beat*.92;
      c.first=smoothstep(-attack,.0,c.lapse)*(1.-.73*smoothstep(.0,1.36,c.lapse));
      // Carry the two quick gestures across the crest with a long
      // deceleration. Preserve mirroring and the offset of the side cast.
      if(uB==11.||uB==13.){
        float glide=smoothstep(.13,1.34,c.t);
        float aim=uB==11.?.28+.45*glide:.26+.48*glide;
        c.aim=uCut==6.?mix(aim,.19,.48):aim;
      }
    }
    return c;
  }
  vec3 renderScene(vec2 uv){
    Cast c=tideCast();
    float t=c.t;
    float seed=c.s;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(x*uAspect,uv.y);
    float top=uv.y;
    float l=.5+.5*sin(.88*t+seed+.6*sin(.63*t));
    float high=c.high,full=c.full;
    float power=c.first+.32*c.tail+.68*c.next+.19*c.rest*l;
    float answer=high*(.12+.89*c.tail+.66*c.next+.23*l);
    float lower=mix(c.source,1.-c.aim,.77);
    if(uB==1.){
      c.aim=currentAt(t,seed);
      lower=currentAt(t-.22,seed);
    }
    if(uB==.0){
      // Hold one impact point while the wave expands. The pool shares it.
      float anchor=.19+.52*fract(uSeed*5.11);
      c.aim=anchor;
      lower=anchor;
    }
    float shift=(x-lower)*uAspect;
    float focus=.027+.038*power+.016*full;

    vec2 flow=p+vec2(seed+.013*sin(.68*t),-.018*t);
    vec4 veil=dTap(flow*vec2(6.,4.));
    vec3 sky=vec3(.004,.011,.049)+vec3(.014,.048,.122)*veil.g;
    sky+=lilac*dLobe((x-.08)*3.71)*(.04+.19*veil.w)*(.26+full);
    // Fan of light follows the same aperture as the upper lens.
    float through=1.05-top;
    float ray=(p.x-uAspect*c.aim)/(.27+through);
    vec4 prism=dTap(vec2(ray*13.1+.16*t+.26*veil.g,.11*t+seed));
    float sun=dLobe((ray-(lower-c.aim)*uAspect)*3.56);
    float line=prism.y*prism.y*.7+.22*prism.w;
    sky+=cobalt*sun*(.13+.28*line+.28*power);
    sky+=pool*sun*line*(.075+.22*power+.13*full);
    float breath=.13+.46*full+.4*high+.62*c.first+.39*c.next;
    if(top<.37){
      float perspective=1./(.65+3.5*top);
      vec2 st=vec2((p.x-.21)*14.,top*21.)*perspective;
      st.x+=.37*sin(.59*t+seed+top*8.)+.61*shift+seed;
      vec2 caustic=blueNet(st+vec2(.18*t,-.29*t),t);
      float landing=dLobe((shift+.024*(caustic.y-.54))/focus);
      float spread=dLobe(shift*5.)*(.46+.54*landing);
      float catchment=envelope(c.lapse-.49-.39*abs(shift),.26,.64);
      float focusLight=spread*(.23*full+.68*catchment+.58*c.next+.31*c.tail);
      float depth=dFall(.19,.358,top);
      float glass=.41+.43*caustic.y+.7*focusLight;
      sky+=depth*(pool*(.33+.46*caustic.x)*focusLight+(.63*pool+.37*gleam)*caustic.x*glass*(.17+.33*breath));
      if(high>.5){
        float echo=dLobe((shift-.038*sin(t*1.3+top*13.))*16.);
        sky+=depth*echo*(gleam*.34+pool*.39)*answer*caustic.x;
      }
    }
`,x=`      if(top>.54)sky=pointBreak(sky,p,c);
      if(top<.36)sky+=pressureWake(p,c,veil.zw);
`,k=`      if(top>.54)sky=tideEdge(sky,p,c,.0,power,answer);
      if(high>.5&&top<.36){
        c.aim=lower;
        float shear=.018*sin(18.*top+.82*t+seed)+.018*(veil.w-.5);
        sky=mix(sky,tideEdge(sky,vec2(p.x+shear,1.-p.y),c,1.,answer,power),.58*dFall(.193,.346,top));
      }
`,z=`      sky=pleats(p,sky,c,power);
      if(high>.5&&top<.37){
        c.t-=.31;c.lapse-=.31;c.cycle-=.31;
        sky+=.42*pleats(vec2(p.x+.041*(veil.b-.5),1.-top),vec3(0.),c,answer)*dFall(.203,.37,top);
      }
`,L=`      float toss=.024*c.rise*(.5+.5*sin(.92*t+seed));
      float y=.892+.014*sin(1.19*t+seed)+toss;
      float bank=.128*sin(1.17*t+seed)+.12*c.rise;
      float width=(.073+.039*full+.026*high)*(.86+.16*l+.34*power);
      float tip=.039+.012*full+.012*high+.008*power;
      float origin=mix(c.aim,.5,.54);
      // Keep the cap in the visible headroom on a tall phone.
      y=min(y,.987-tip-.41*abs(bank)*width);
      width=min(width,uAspect*.389);
      if(top>.64){
        vec2 q=p-vec2(origin*uAspect,y);
        sky+=pool*dSpot(q*vec2(5.,11.))*(.16+.26*power);
        // Retain transmitted sky as pressure dissipates. Blackening
        // the film first leaves a dark duplicate during the final fade.
        float transmission=full>.5?breath:.58+.17*c.first;
        sky=dropLens(sky,q,vec2(width,tip),bank,t,.32+.31*l,transmission);
        if(high>.5){
          vec2 child=q-vec2(-.164*cos(.96*t+seed),-.033+.046*sin(1.92*t+seed));
          sky=dropLens(sky,child,vec2(.033,.019)*(.64+.51*answer),-.44,.86*t,.064,.84+.35*power);
        }
      }
      if(high>.5&&top<.36){
        vec2 q=p-vec2(lower*uAspect,.134-.017*cos(t+seed));
        sky=dropLens(sky,q,vec2(.086+.036*answer,.042),-bank,t+.94,-.52,.83+.52*answer);
      }
`,q=`    float glint=uB>=4.?dDust(flow,41.,.81*t,.115):sunPollen(flow*38.,.81*t);
    sky+=gleam*glint*(.15+.4*full+.38*power);
    if(full>.5)sky+=tmFilm(p,.041,t,13.8,.76,.0)*(.37+.46*answer);
    if(high>.5)sky+=tmFilm(p,.071,t+5.66,8.32,.91,.0)*(.5+.5*c.next);
    return sky*(.52+.26*full+.16*high+.24*power)
      *(.52+.48*smoothstep(.0,.143,top));
  }
`;var A=`
  float splashAge(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float splashEnergy(Cast c){
    return c.t<2.88?.69+.18*c.full+.13*c.high:c.full*(.42+.35*c.high);
  }
`,C=`  vec3 sprayFan(vec2 q,float age,float power,Cast c){
    // Invert a ballistic trajectory. Each launch velocity carries the
    // same grain through ascent, apex and descent. Clip beneath the crest.
    float flight=clamp(age+.035,.044,.88);
    vec2 v=vec2(q.x,q.y+.53*flight*flight)/flight;
    float fan=dLobe((abs(v.x)-.24)*4.3)*dLobe((v.y-.285)*8.6);
    float live=smoothstep(.0,.12,age)*dFall(.5,.83,age);
    float w=.22+.43*flight;
    vec3 beads=tmSpray(v*.173+c.s,.0,.0,1.,c.s);
    if(c.high>.5)beads+=.66*tmSpray(v*.278+1.62*c.s,.4,.0,1.,c.s);
    return beads*fan*live*power*(3.76-w)*smoothstep(-.013,.011,q.y);
  }
`,$=`  vec3 pointBreak(vec3 sky,vec2 p,Cast c){
    float age=splashAge(c);
    float energy=splashEnergy(c);
    float t=c.t;
    float dx=p.x-c.aim*uAspect;
    vec2 swell=tmSurface(p.x,t,.31,c.s);
    float sea=.894+.69*swell.x+.029*dx;
    float y=p.y-sea;
    float travel=abs(dx)*(.988+.094*sign(dx));
    float farTime=age-travel*2.72;
    // A single depression hands its volume to a rising jet and then a
    // trailing wave. The return begins when the cavity is nearly closed.
    float push=envelope(age,.201,.286)*energy;
    float rebound=envelope(age-.369,.247,.452)*energy;
    if(uCut==3.&&c.t<2.88){
      push+=.72*envelope(age-.93,.124,.227);
      rebound+=.63*envelope(age-1.274,.22,.41);
    }
    float run=max(.0,age);
    float flank=travel-.031-.202*run;
    float shoulder=dLobe(flank*38.)*envelope(age-.121,.234,.708)*energy;
    float tilt=clamp(dx*21.,-1.,1.);
    shoulder*=.85+.19*tilt;
    float ray=dLobe((dx-.009*swell.y)*27.);
    float wake=sin(11.1*farTime+.32*swell.y)*envelope(farTime-.222,.24,1.13);
    wake*=energy*(.77-.36*tilt)*dFall(.03,.39,travel);
    float offset=dx-(.032*run+.012*swell.y)*smoothstep(.097,.61,age);
    float h=-.059*push*dLobe(dx*28.)+.046*rebound*dLobe(offset*36.);
    h-=.015*rebound*dLobe((offset+.031)*31.);
    h+=.032*shoulder+.016*wake;
    vec4 foam=dTap(vec2(p.x*51.-.66*t,c.s+.43*t));
    h+=(foam.x-.5)*(.021*shoulder+.009*abs(wake)+.012*rebound*ray);
    float v=y-h;
    // Estimate sheet slope for grazing highlights and the caustic below.
    float slope=.69*swell.y+64.1*dx*push*dLobe(dx*28.)-82.65*offset*rebound*dLobe(offset*36.);
    slope-=64.*flank*shoulder*sign(dx);
    slope=1.36*slope/(.97+abs(slope));
    float steep=abs(slope)/(1.+abs(slope));
    float depth=max(.0,-v);
    float crest=shoulder+.88*abs(wake)+.52*ray*rebound;
    float pressure=dLobe((age-.18-depth*1.37)*6.4)*energy;
    float spread=.022+.39*depth;
    float shaft=dLobe((dx+.016*slope)/spread)*pressure;
    float pass=dLobe((depth-.052-.057*run)*12.)*ray*envelope(age-.32,.6,1.04);
    float activeWater=.14+.17*c.full+.12*c.high+.49*push;
    if(v<.009){
      vec2 bent=vec2((dx-.023*slope)*16.,depth*23.)+vec2(.32*t,-.41*t);
      vec2 net=blueNet(bent,.62*t);
      vec3 deep=vec3(.003,.026,.113)+cobalt*(.19+.32*net.y)*activeWater;
      deep+=pool*(.12*steep+.17*crest+.32*shaft+.17*pass*energy);
      deep+=net.x*(pool*(.21+.27*crest)+gleam*(.11+.73*shaft));
      float vein=dLobe((depth-.014-.018*steep-.013*foam.z)*108.);
      deep+=vein*(pool*.54+gleam*.19)*(.13+crest+.32*steep);
      sky=mix(sky,deep,dFall(-.005,.003,v)*dFall(.047,.232,depth));
    }
    if(c.high>.5&&depth<.164){
      // A glancing caustic on the far side lags the main wave.
      float refracted=depth-.038-.029*steep-.021*(foam.y-.5);
      float breath=dLobe((dx+.14*sin(.77*t+c.s))*13.);
      float trace=dLobe(refracted*89.)*smoothstep(.001,.023,depth);
      sky+=pool*trace*(.08+.39*breath+.35*crest)*foam.r;
    }
    float skim=dSoft(v*182.);
    float edge=dLobe(v*(496.-138.*steep));
    float lip=dLobe((v+.009+.013*foam.b+.003*slope)*287.);
    sky*=1.-.44*dLobe((v+.007)*161.)*(.44+.56*foam.w);
    sky+=gleam*lip*(.16+.41*crest)*smoothstep(.16,.67,foam.z)*c.full;
    sky+=pool*(skim*(.29+.61*foam.r+.39*crest)+dLobe(v*32.)*(.09+.26*crest));
    sky+=gleam*edge*(.19+.58*foam.z+steep+.65*crest);
    sky+=gleam*dSpot(vec2(dx*32.,v*41.))*push*1.15;
    sky+=gleam*skim*shoulder*foam.b*(.37+.91*c.high);
    if(c.full>.5&&age>.06&&age<.97){
      sky+=sprayFan(vec2(dx,y),age-.11,energy,c)*smoothstep(-.007,.007,v);
    }
    return sky;
  }
`,B=`  vec3 pressureWake(vec2 p,Cast c,vec2 veil){
    float a=splashAge(c)-.351;

    float energy=splashEnergy(c);
    vec2 q=p-vec2(c.aim*uAspect,.143);
    vec2 surface=vec2(q.x,2.46*q.y+.17*q.x);
    float radius=length(surface);
    float delay=a-2.74*radius;
    float strength=energy*envelope(a-.25,.31,1.17);
    float fold=dLobe((delay+.024*(veil.x-.5))*22.);
    vec4 broken=dTap(surface*24.+vec2(.17*c.t,-.28*c.t));
    float focus=dSpot(surface*vec2(23.,11.))*envelope(a,.115,.48);
    float flicker=smoothstep(.21,.83,broken.r+.25*veil.y);
    vec3 light=pool*fold*flicker*(.19+.41*c.full);
    if(c.high>.5){
      float back=dSoft((delay-.171-.053*broken.x)*41.);
      light+=gleam*(.14+.69*broken.y)*back*flicker;
      light+=pool*.41*dLobe(delay*6.)*broken.w;
    }
    if(uCut==3.&&c.t<2.88)focus+=.56*dSpot(surface*vec2(23.,11.))*envelope(a-.93,.112,.44);
    return (light*strength+gleam*focus*energy*.77)*dFall(.192,.348,p.y);
  }
`,o=A+C+$+B;var S=`
  ${s}
  ${r}
  ${i}
  ${n}
${m}${g}${v}  ${o}
${w}${y}${b}    if(uB==.0){
${x}    }else if(uB==1.){
${k}    }else if(uB<=3.){
${z}    }else{
${L}    }
${q}`;var xe=()=>new f(0,S,[d,h,p,u]);export{xe as create};
