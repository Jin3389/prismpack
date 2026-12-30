import{a,b as n}from"./part-T7RD6Q2P.js";import{a as r,b as f}from"./part-6ZLVZS3S.js";import{a as s,b as i}from"./part-SVDVCBTJ.js";import"./part-LT3KCEND.js";import"./part-O6XFWC5A.js";import"./part-STTRKBDT.js";import"./part-SXXYK5FG.js";import"./part-K4CUX6EG.js";var c=a+`
const vec3 silver=vec3(.777,.886,1.117);
const vec3 white=vec3(1.092,1.076,1.047);
const vec3 warm=vec3(1.183,.762,.43);

vec3 renderScene(vec2 uv){
  float t=uReveal;
  float s=17.43*uSeed;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float strength=.72+.16*mid+.12*high;
  vec2 centre=.5*(uCard.xy+uCard.zw);
  vec2 p=uv-centre;
  p.x*=uAspect*(uSeed>.5?-1.:1.);
  float r=length(p);
  float duration=.83+.49*mid;
  float age=t-duration;
  float a=max(0.,age);
  vec3 c=vec3(0.);
  // Keep the head in the open sky. It picks up speed only as it
  // disappears behind the print, and leaves a narrowing tail there.
  if(age<.19){
    vec2 entry=vec2((.381+.054*fract(s))*uAspect,.49);
    vec2 axis=normalize(entry);
    float along=dot(p,axis);
    float crossTrack=dot(p,vec2(axis.y,-axis.x));
    float q=sat((t-.145)/(duration-.145));
    float q3=q*q*q;
    float range=length(entry)*(1.-.441*q-.559*q3*q3);
    float behind=along-range;
    vec2 tip=vec2(crossTrack,behind);
    float wake=max(0.,behind);
    float width=.00148+.038*wake;
    float life=smoothstep(.15,.28,t)*(1.-smoothstep(.0,.167,age+.205*max(0.,along)));
    float train=smoothstep(-.009,.004,behind)*(1.-smoothstep(.0,.24+.32*q,wake));
    float plume=falloff(crossTrack,width);
    float braid=falloff(abs(crossTrack)-(.0021+.032*wake),.0006+.013*wake);
    float spine=falloff(crossTrack,.00086+.0036*wake);
    vec3 tail=silver*plume*.663+warm*braid*.196+white*spine*1.7;
    float size=.0068+.0017*q;
    float head=bell(length(tip*vec2(1.,behind>0.?.39:1.))/size);
    float halo=falloff(length(tip),.011+.005*q);
    float glint=falloff(behind+.48*crossTrack,.00086)*bell(crossTrack/.043);
    glint*=.76+.26*bell((q-.492)/.114);
    c=life*strength*(tail*train+white*(2.37*head+.86*glint)+silver*halo*1.22);
  }
  if(age<=0.)return c;
  // One radius. The early impulse reaches the exposed sides before
  // the train vanishes. The front then advances gradually across the sky.
  float air=breath(.71*t+s);
  float rest=smoothstep(2.12,3.29,a);
  float farthest=length(vec2(.5*uAspect,max(centre.y,1.-centre.y)));
  float run=min(1.,a/3.01);
  float coast=run*(1.26+.48*run-.74*run*run);
  float impulse=.191*(1.-exp2(-27.8*a));
  float radius=impulse+(.09+.076*mid)*(1.-exp2(-a*(2.17-.87*mid)));
  radius+=(.006+.002*mid)*air*smoothstep(.31,1.97,a);
  if(high>.5) radius=impulse+(farthest+.049-.191)*coast;
  // Matte pearl. No clouds or angular noise are visible through it.
  float incident=stroke(age,0.,.08,.39);
  float crest=stroke(a,.017,.421,2.31);
  float light=.796+.221*mid+.188*high+.207*crest-.057*rest+.031*air;
  float facing=dot(p,vec2(.55,-.881));
  vec3 paper=vec3(1.,.999,.995)*light;
  paper+=vec3(-.055,-.023,.046)*facing;
  paper+=white*(.146*bell(r/.326)+.652*incident*bell(r/.123));
  // The wave has fully left the viewport. No texture fetches in T4 idle.
  if(high>.5 && a>=3.01)return paper;
  vec2 unit=p*inversesqrt(.000013+dot(p,p));
  vec4 swell=cloud(unit*1.88+vec2(s+.053*t,.051*t-s));
  vec4 fold=cloud(unit*5.67+.39*swell.xy+s-.036*t);
  vec4 ripple=cloud(unit*14.32+.47*fold.yz+.39*swell.wz+.043*t+s);
  float front=.095*swell.y+.033*fold.z+.009*ripple.r;
  front+=.018*(unit.x*unit.x-unit.y*unit.y)*unit.y;
  float gain=smoothstep(.004,.265,radius)*(1.-smoothstep(2.34,3.01,a)*high);
  float d=r-radius-gain*front;
  float edge=max(.00069,.81*fwidth(d));
  float inside=1.-smoothstep(-.0014-edge,.0014+edge,d);
  float intensity=sat(.47+.87*swell.r+.62*fold.y+.26*ripple.z);
  float balance=sat(.45+.91*swell.z+.66*fold.w);
  vec3 tint=mix(vec3(.35,.567,1.056),vec3(1.24,.743,.317),balance);
  float shine=falloff(d,.010+.006*intensity)*(.151+.35*intensity);
  float lip=falloff(d,.00187+edge);
  float foldLine=d-(.003+.018*fold.x+.016*swell.w+.004*ripple.z)*gain;
  float thin=falloff(foldLine,.00073+edge)*.61*intensity;
  vec3 rim=tint*(shine+thin)+white*lip*1.109;
  float onset=smoothstep(.0,.027,age);
  paper+=tint*falloff(d,.008)*(.15+.58*intensity);
  return mix(c,mix(c+strength*rim,paper,inside),onset);
}
`;var h=a+`
const vec3 ivory=vec3(1.19,1.078,.885);
const vec3 amber=vec3(1.06,.619,.269);
const vec3 saffron=vec3(1.04,.815,.523);
const vec3 night=vec3(.031,.042,.102);
const vec3 cobalt=vec3(.084,.136,.264);
const vec3 slate=vec3(.334,.376,.535);

vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float idle=breath(.73*t);
  float power=.56+.25*mid+.19*high;
  float offset=(uSeed-.5)*.052;
  float x=(uv.x-.5)*uAspect;
  float y=uv.y;
  // A narrow opening in an indigo bank. The rim below actually masks
  // the moving source, so the sun comes into view on the far side.
  float reveal=smoothstep(.055,1.168,t);
  float flare=stroke(t,.31,.89,1.94);
  float source=power*(.167+.815*reveal+.56*flare+.052*idle);
  float rise=.768+(.059+.013*mid+.032*high)*reveal;
  vec2 toSun=vec2(x-offset,y-rise);
  float r=length(toSun);
  float disc=.033+.009*mid+.013*high;
  float dist=r-disc;
  float aa=max(.00061,.75*fwidth(dist));
  vec2 sky=vec2(x,y);
  vec4 a=atmosphere(sky*vec2(5.,9.)+vec2(17.*uSeed,3.),t*.38);
  vec4 b=atmosphere(sky*vec2(9.,18.)+vec2(3.7,11.*uSeed)+a.zw*.92,t*.62);
  vec4 fine=cloud(vec2(x*44.,y*87.)+b.zy*1.3+.044*t);

  float height=y-.831-.46*x*x-.029*x-.079*a.x-.047*b.y-.008*fine.g;
  float halo=falloff(dist,.046);
  vec3 c=night+cobalt*(.51+.77*a.y)+slate*(.2+.22*b.x);
  c+=source*(amber*(.42*halo+.24*falloff(dist,.118))+saffron*.274*falloff(dist,.016));
  vec2 rays=toSun/max(.013,r);
  vec4 shafts=cloud(6.7*rays+vec2(.042*t,uSeed*23.13));
  float beam=.52+shafts.x+.55*cloud(15.4*rays+vec2(-.051*t,4.)).y;
  c+=ivory*source*(.066+.096*beam)*bell(r/.159);
  c=mix(c,mix(vec3(1.18,1.15,1.04),saffron,sat(.208+.37*toSun.y/disc+.26*r/disc))*(1.64+flare*.78),
        smoothstep(-aa,aa,-dist));
  c+=ivory*source*.33*falloff(dist,.006);
  c+=ivory*.266*source*bell((dist+.001)/.00165)*(.94+.71*b.g);
  c+=saffron*(.213+.107*flare)*bell((toSun.y+.032)/.015)*bell(toSun.x/.116);
  // A lit crest casts a penumbra. Broader low-frequency cloud shadows
  // stay blue even during the full release.
  float cap=smoothstep(-.006,.012,-height);
  float rim=falloff(height,.009);
  float light=source*(.28+.8*bell((x-offset)/.122));
  vec3 mass=night+cobalt*(.63+.83*a.g)+slate*max(0.,.17+.48*b.z+.28*a.z);
  mass+=light*(amber*falloff(height,.039)*.534+saffron*rim*.562);
  c=mix(c,mass,cap);
  c+=light*ivory*.644*falloff(height,max(.00145,fwidth(height)))*(1.+b.x);

  // Crepuscular rays are sampled by direction. A second bank hides the
  // bottom of the shafts as they cross the near field.
  float below=max(0.,.863-y);
  float k=(x-offset)/(.077+below);
  vec4 stria=cloud(vec2(5.91*k+.092*t,6.3+uSeed*12.));
  float ray=sat(.42+.94*stria.g+.38*cloud(vec2(18.2*k-.046*t,7.)).g+.51*a.g);
  float divergence=bell(k/.94);
  float path=pow(sat((below+.91*x*x+.041*a.y+.037*b.g)/.786),.79);
  float age=t-(.54+1.19*path);
  float wake=smoothstep(-.23,.19,age);
  float front=stroke(age,-.231,.02,.428)*smoothstep(.007,.095,below);
  float beams=source*smoothstep(.003,.1,below)*divergence;
  // The core is hidden in a normal portrait composition. Make the same
  // moving front rake across the outer folds before the nearer bank catches.
  float rake=smoothstep(.083,.227,abs(x))*smoothstep(.018,.099,below);
  float crest=bell((age+.013+.064*b.x)/.107);
  c+=saffron*power*rake*(.19*front+.36*crest)*sat(.49+ray*.38+a.z+b.g);
  c+=amber*rake*source*(.04+.2*max(0.,a.g+stria.x))*divergence;
  float occlude=smoothstep(.02,.17,below)*smoothstep(.041,.211,abs(x)-.163*a.g-.071*b.x);
  float passing=1.-occlude*.77;
  c+=mix(slate,saffron,.54+high*.32)*beams*(.143+.65*ray)*passing*(.137+wake*.451+.421*front);
  c+=ivory*(.101+.464*ray)*power*front*(.86+1.42*b.g)*(.45+passing*.55);
  float span=abs(x);
  float lip=.124+1.15*x*x+.076*x;
  vec2 sea=vec2(x*5.57,(y-lip)*14.7)+vec2(5.7*uSeed,2.);
  vec4 curl=atmosphere(sea+a.yx*1.02,t*.65);
  vec4 detail=atmosphere(sea*2.42+curl.zw*1.28,t*.76);
  float h=y-lip-.086*curl.x-.069*a.z-.034*detail.y-.008*fine.y;
  float bank=1.-smoothstep(-.011,.011,h);
  float shade=sat(.42+curl.z+detail.g*.72);
  float after=high*stroke(t,1.61,2.16,3.19);
  float nearLight=power*(wake*(.39+.082*idle+.246*high)+.438*front+.29*after);
  float channel=bell((x-offset+.067*curl.y)/.146);
  vec3 low=night+cobalt*(.67+curl.g)+slate*.37*shade;
  low+=nearLight*(amber*(.18+.55*shade)+saffron*.54*channel)*falloff(h,.022);
  c+=nearLight*amber*(.135+.28*channel)*falloff(h,.062);
  c=mix(c,low,bank);
  c+=nearLight*(saffron*.34+ivory*.475*channel)*falloff(h,.008+.004*shade);
  c+=nearLight*ivory*.71*falloff(h,max(.0018,fwidth(h)))*(.31+shade);
  // On T4 the passage reaches a lower deck and reflects from it once.
  float floorH=y-.070-.965*x*x+.157*x+.072*curl.y-.033*detail.x+.012*fine.g;
  float cover=smoothstep(-.005,.013,-floorH)*high;
  vec3 closeCloud=night+cobalt*(.41+.46*shade)+slate*.43*sat(.2+.96*detail.g+.54*curl.z);
  c=mix(c,closeCloud,.84*cover);
  float returnLight=high*(.476*wake+.97*after)*(.38+.81*bell((x-.12+.27*smoothstep(1.69,2.75,t))/.122));
  c+=returnLight*(ivory*.47+amber*shade)*falloff(floorH,.018)*sat(.61+detail.y+.63*curl.z);
  c*=1.-.39*smoothstep(.141,.296,span)*(1.-front);
  return c*(.81+.19*power)*smoothstep(.001,.113,y)*(1.-.65*smoothstep(.93,1.04,y));
}
`;var d=a+`
const vec3 flax=vec3(1.12,.711,.294);
const vec3 chalk=vec3(1.18,1.09,.882);
const vec3 silk=vec3(.674,.811,1.063);
const vec3 skyBlue=vec3(.129,.229,.448);
const vec3 blueBlack=vec3(.012,.018,.057);

vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier), high=step(3.5,uTier);
  float narrow=step(2.5,uB);
  float amp=.52+.27*mid+.21*high;
  float s=13.19*uSeed;
  float air=breath(.791*t+s);
  float y=uv.y;
  float x=(uv.x-.5)*uAspect;
  float w=clamp(uAspect,.42,.61);
  float ax=abs(x)/w;
  float down=1.-y;
  vec4 haze=atmosphere(vec2(x*6.5+s,y*7.3),t*.32);
  vec3 room=blueBlack+skyBlue*(.19+.26*haze.r+.17*haze.y);

  // The distance down a fold determines both its settling time and the
  // arrival of the first light. A later ray travels behind the first.
  float span=1.-.098*narrow;
  float foot=.112+.036*bell(x/.175)+.006*haze.y;
  float clearance=y-foot;
  float v=abs(clearance);
  float distanceDown=clamp(1.-v/(1.-foot),0.,1.);
  float open=smoothstep(.016,.778,t-.438*distanceDown);
  float arrived=t-.078-.964*distanceDown;
  float strike=stroke(arrived,-.144,.055,.496);
  float held=smoothstep(-.126,.014,arrived);
  float linger=stroke(t,.616,1.33,2.48);
  float second=high*stroke(t-.21*distanceDown,.84,1.46,2.50);
  float angle=(x/w)*.44/(down+.105);
  vec4 ray=cloud(vec2(angle*3.84+.056*t,s+3.1));
  vec4 threads=cloud(vec2(angle*17.4+.28*ray.x-.059*t,s));
  float shafts=sat(.39+1.27*ray.g+.81*threads.b);
  float sunlight=bell(angle*1.91);
  float light=.65+.071*air+.32*linger;
  float crown=down-.129+1.97*x*x;
  float echo=high*smoothstep(.882,1.61,t);
  float delayed=echo*(.45+.43*second+.049*air);
  // Wider penumbra behind the filaments. Reflected glints below the
  // contact sample the same surface, foreshortened and diffused.
  float mirror=1.-smoothstep(-.004,.004,clearance);
  vec4 bed=atmosphere(vec2(5.3*x,22.*clearance)+haze.zw*.63+s,t*.56);
  float q=ax+mirror*(bed.y*.036+.041*clearance);
  float phase=.119*sin(s+x*9.1)+.16*air;
  float billow=sin(3.12*distanceDown+.35);
  float halfWidth=span*(.293+.102*billow+.068*distanceDown-.04*(1.-mid));
  float arc=halfWidth*open+.018*strike;
  float d=q-arc;
  float lightThrough=1.-smoothstep(-.016,.044,d);
  vec3 beams=mix(flax,chalk,.38+ray.x*.31);
  vec3 inside=beams*sunlight*open*light*(.33+1.02*shafts)*falloff(down,.145);
  inside+=silk*(.056+.128*shafts)*held*mid*bell((x+.015)/.18);
  inside+=flax*open*.256*bell(x/.10)*bell(down/.211);
  room+=inside*lightThrough*(1.-mirror);
  room+=skyBlue*(.28+haze.g*.21)*held*falloff(d,.15);
  vec3 curtain=vec3(0.);
  float footlight=0.;
  for(int i=0;i<3;i++){
    float j=float(i);
    if(j>mid+high)break;
    float layerTime=arrived-j*.126;
    if(i==2)layerTime-=.31;
    float present=smoothstep(-.148,.04,layerTime);
    float ridge=stroke(layerTime,-.127,.083,.44);
    // A fixed pleat turns in the light. Its outer silhouette stays put.
    float sweep=sin(t*.853+phase+s*.73+3.92*distanceDown+j*1.82+x*4.9);
    float spacing=j==0.?0.:(j==1.?.079:-.083);
    float l=d-spacing*(.71+.29*open)+.009*phase+.006*j*sin(5.3*y+j*2.93+s);
    float z=l/(.058+.017*billow+.008*sweep);
    vec4 g=cloud(vec2(1.47*z+.028*t,1.06*y+.39*j+s));
    vec4 fine=cloud(vec2(z*6.23-.047*t,y*.83-.055*t+s*3.3));
    float lit=bell((y-.53-.46*cos(t*.74+phase+j*1.9+x*6.))/.311);
    float edge=z-.036*g.x;
    float width=max(.014,.67*fwidth(edge));
    float knife=falloff(edge,width+.012);
    float satin=bell((z-.58)/.62);
    float gleam=bell((z-.44-.22*sweep-.135*g.b)/(.082+width));
    float rib=sat(.36+1.18*g.a+.81*fine.y);
    float tint=.5+.34*sweep+.16*g.x;
    vec3 face=mix(skyBlue,silk,.32+.43*tint);
    vec3 border=mix(flax,chalk,.25+.58*lit);
    if(i==1){border=silk;face*=.74;}
    if(i==2){border=mix(silk,chalk,.5);face=mix(flax,silk,.49);}
    float shade=1.-.78*bell((z-.17)/.17);
    float brightness=(.35+.46*lit+.74*ridge+.079*air)*(1.-.167*j);
    float amount=present*amp*brightness;
    vec3 cloth=face*satin*(.16+.48*rib)*shade;
    float weft=bell((g.x+.27*fine.x-.07)/.052);
    cloth+=mix(silk,border,.27)*(.22*weft+.11*sat(.36+fine.b*1.7))*rib*bell(z/.72);
    cloth+=border*(.43*falloff(edge,.184)+knife*(.46+.62*rib));
    cloth+=mix(chalk,face,.56)*gleam*(.135+.76*rib);
    cloth+=flax*ridge*bell(z/.77)*.419;
    curtain+=cloth*amount;
    footlight+=amount*(satin*.42+falloff(z,.122)+.56*gleam);
  }
  room+=curtain*(1.-mirror*(.69+.261*bed.g))*mix(1.,falloff(v,.041),mirror);
  // The deeper sheet refracts the opening. Its rim answers at a
  // different depth only after the front curtain has reached the floor.
  float seam=crown-.005*haze.y;
  float aperture=delayed*bell(x/.132);
  float shade=1.-smoothstep(-.012,.006,seam);
  float vault=bell((seam+.018)/.049);
  float refract=sat(.28+1.61*threads.y+.84*ray.b);
  float fascia=falloff(seam,.0041)*(.23+refract);
  float overhead=bell(x/.143);
  room*=1.-.61*echo*shade*overhead*(.74+.31*vault);
  room+=silk*aperture*(.22+.61*refract)*vault*shade;
  room+=chalk*aperture*(fascia+.29*falloff(seam,.019));
  room+=beams*aperture*bell((seam-.027)/.072)*(.08+.67*shafts);
  room+=silk*delayed*.45*falloff(d+.07,.038)*held*(1.-mirror);
  float contact=clearance+.006*bed.z;
  float caustic=falloff(contact,.009);
  float hit=stroke(t-.24*ax,.86,1.212,1.89);
  float shelf=held*amp*(.236+.21*echo+.58*hit);
  float echoLine=clearance-.015-.115*ax*ax+.014*bed.x;
  float density=sat(.475+bed.g+.52*haze.y);
  float rise=bell((clearance-.018)/.058);
  room+=flax*shelf*rise*(.19+.52*density+.34*footlight);
  room+=mix(chalk,flax,.42)*shelf*(.21+footlight)*caustic;
  room+=chalk*shelf*(.21+.89*density)*falloff(contact,.00138);
  room+=silk*delayed*(.16+.46*footlight+.36*density)*falloff(echoLine,.0042);
  room+=silk*held*rise*bed.g*.184;
  return room*smoothstep(.002,.114,y)*(1.-.39*smoothstep(.93,1.042,y));
}
`;var p=i+`
const vec3 indigo=vec3(.025,.038,.097);
const vec3 slate=vec3(.193,.317,.537);
const vec3 pearl=vec3(1.01,1.037,1.11);
const vec3 amber=vec3(1.128,.544,.18);
const vec3 bone=vec3(1.026,.836,.568);

float illumination(float t){
  return .53+.295*sin(.91*t+.247*sin(.44*t))+.158*sin(.619*t+.27);
}

// The soft source and the fine shadows share a polar coordinate system.
// The sine of the angle is never tiled around the frame or below the card.
vec3 mantle(vec3 sky,vec2 q,float t,float mid,float high,float seed,float hand){
  float r=length(q);
  float a=atan(q.x,max(-.24,q.y)+.0001);
  float attack=advance((t-.064)/.876);
  float reach=advance((t-.126)/1.13);
  float hinge=advance((t-.508)/.984);
  float breath=illumination(t-.33*hand);
  float crest=stroke(t,.132,.737,1.793);
  float echo=high*stroke(t,.616,1.318,2.564);
  float span=.32+.36*attack+.256*mid*reach+.307*high*hinge+.084*crest;
  float shoulder=1.09-.458*attack+.053*hand-.193*mid*reach-.094*high*hinge;
  // Curvature follows height. Long silver ridges are further apart than
  // the transmitted threads, and turn before their tips catch the sun.
  float theta=a-.36*(r-.17)+.063*sin(16.*r+hand*.29);
  float f=(theta-shoulder)/span;
  float advanceR=.092+.111*attack+.043*mid*reach+.028*high*hinge+.013*crest+.006*hand;
  float u=r/advanceR;
  float opening=advance((t-.088-.144*sat(f))/.727);
  float rise=stroke(t-.33*u-.21*f,-.162,.42,1.101);
  float sweep=bell(5.21*(f-.056-.83*breath));
  float sun=.158+.54*rise+.284*sweep+.12*crest;
  float spread=bell(1.68*(f-.43))*bell(1.44*(u-.77));
  vec4 haze=sampleField(vec2(9.2*theta+seed,2.37*r-.042*t));
  float scattering=sat(.544+.69*haze.x+.41*haze.b);
  vec3 c=sky+mix(slate,bone,sun)*spread*scattering*opening*(.28+.45*sun);
  if(high>.5){
    // A second exposure *behind* the shoulders opens the high vault.
    float arc=a+.23*r+.07*hinge+.017*breath;
    vec4 ribs=sampleField(vec2(36.4*arc+seed,r*4.1-.039*t));
    float aperture=bell(3.19*(a-.41-.301*hinge))*smoothstep(.061,.253,r);
    float visibility=sat(.51+.86*haze.x+.63*ribs.g+.34*ribs.z);
    float shaft=aperture*(.24+.75*visibility)*hinge;
    c+=mix(slate,pearl,.24+.23*breath)*shaft*(.61+.68*echo);
    c+=amber*shaft*bell(5.1*(a-.43))*(.59+.24*echo);
  }
  if(f<-.26||f>1.3||u>1.51||r<.012)return c;

  vec4 bulk=sampleField(vec2(7.5*f+seed,3.74*u+.133*hand));
  float curv=f+.021*bulk.y+.014*haze.z+.154*(u-.57)*(u-.57);
  vec4 strokeA=sampleField(vec2(curv*23.6+seed,3.21*u+.17*bulk.a));
  float ribs=curv+.011*strokeA.b+.018*bulk.x;
  vec4 grain=sampleField(vec2(84.*ribs+.16*strokeA.y+seed,3.04*u+.124*bulk.w));
  vec4 comb=sampleField(vec2(183.*ribs+seed+.33*grain.y,6.2*u+.26*bulk.x));
  float ridge=(3.92+mid+1.31*high)*ribs+.35*bulk.b+.113*hand;
  float lobe=cos(6.283185*ridge);
  float crestEdge=.074*lobe+.081*bulk.a+.063*strokeA.y+.054*grain.b+.036*comb.a;
  float envelope=1.003-.145*f-.226*f*f+.084*sin(4.1*f+.13*hand)+crestEdge;
  float lip=envelope-u;
  float angleMask=smoothstep(-.138,.067,f+.059*strokeA.z)*
                  (1.-smoothstep(.721,1.112,f-.096*bulk.g));
  float soft=smoothstep(-.154,.126,lip);
  float root=smoothstep(.026,.139,r)*opening;
  float silhouette=angleMask*root*(1.-smoothstep(1.09,1.505,u));
  float density=sat(.6+.192*lobe+.52*bulk.z+.54*grain.r+.32*comb.y+.42*strokeA.x);
  float normal=sat(.56+.58*sin(6.283185*ridge)+.28*bulk.r+.13*grain.a);
  float vane=sat(.115+.72*normal+.23*strokeA.x);
  float seam=falloff(lobe+.88,.31);
  float streak=falloff(grain.g+.21*comb.r,.115)*(.42+.58*vane);
  float silk=(.13+.77*density+.07*comb.g)*(.82+.35*normal-.24*seam);
  float band=bell((u-.67-.14*normal-.073*breath)*6.2);
  vec3 fibre=mix(slate,bone,sat(.29+.59*vane+.27*bulk.x+.29*rise));
  vec3 light=fibre*(.37+.57*silk+.17*sun)+pearl*silk*(.26+.32*sun);
  light+=mix(amber,pearl,.74)*band*(.14+.25*sun+.14*streak);
  light+=bone*streak*(.126+.217*sun);
  float edge=falloff(lip,.076)*silhouette;
  c=mix(c,light,soft*silhouette*(.58+.35*density));
  c+=mix(amber,bone,.58)*edge*(.105+.24*density+.29*sun);
  c+=bone*silhouette*falloff(lip-.03,.211)*(.13+.31*sun)*silk;
  return c;
}

vec3 renderScene(vec2 uv){
  float x=(uv.x-.5)*.5,y=uv.y,t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float top=uCard.w,base=uCard.y;
  float signX=smoothstep(-.084,.084,x)*2.-1.;
  float seed=9.17*uSeed;
  float sway=illumination(t-.19);
  float first=stroke(t,.049,.736,1.831);
  float open=advance((t+.012)/.858);
  float vault=high*advance((t-.536)/1.05);
  float follow=high*stroke(t,.563,1.346,2.72);
  float a=abs(x);
  vec4 air=turbulence(vec2(5.7*x+seed,6.72*y-.019*t),.247*t);
  float ambient=sat(.472+1.43*air.x+.62*air.z);
  vec3 c=indigo*(.54+.774*ambient)+slate*(.044+.119*ambient);
  float pole=top-.117;
  float strength=.16+.24*open+.165*mid+.142*vault+.231*first+.123*sway;
  float heart=bell((y-pole)*8.23)*bell(x*9.6);
  float throat=bell((y-pole+.06)*4.75)*bell(6.8*x);
  c+=mix(slate,bone,.19+.27*ambient)*throat*strength;
  c+=pearl*heart*strength*(.49+.32*first+.47*follow);
  // One uninterrupted light source shows through when the card is moved.
  float beam=(x-.029+.052*(y-pole))/(1.195-y);
  vec4 rays=sampleField(vec2(28.72*beam+seed+.19*sway,3.7+1.8*y));
  float column=bell((beam+.028)*5.87)*bell((y-.512)*2.93);
  float shaft=sat(.42+.66*rays.x+.68*air.z);
  c+=mix(slate,bone,.35)*strength*column*(.137+.468*shaft);
  if(y>pole-.23){
    // The rear exposure reaches the zenith through the gap in the mantle.
    float altitude=y-top;
    float v=bell((x+.015)*17.)*bell((altitude-.077)*9.7);
    float g=(x+.006)/(1.12-y);
    vec4 light=sampleField(vec2(g*20.+seed+.09*sway,2.6*y));
    float transmitted=sat(.47+.7*light.g+.52*light.z+.48*air.w);
    c+=mix(slate,pearl,.39+.53*transmitted)*v*vault*(.46+.19*sway+.44*follow);
    c+=bone*falloff(x+.014,.023)*bell((altitude-.064)*17.)*vault*(.71+.61*follow);
    vec2 q=vec2(a,y-pole);
    vec3 fans=mantle(c,q,t-.032*signX,mid,high,seed+signX*.943,signX);
    c=mix(c,fans,smoothstep(.001,.039,a)*smoothstep(pole-.21,pole-.046,y));
  }
  if(y<base+.22){
    // The floor catches the light off-axis. The uneven near bank masks a
    // portion of that reflection, leaving open dark sides at the card base.
    float z=y-.535*base;
    float lift=stroke(t-.4*x,.286,1.01,1.876);
    float echo=stroke(t-.68*x,.894,1.58,2.675)*high;
    float angle=x+.052-.032*sway+.128*z;
    float inc=bell(angle*7.42);
    vec2 terrain=vec2(12.42*x+seed-.081*t,27.*z+2.7*x);
    vec4 bank=turbulence(terrain+.91*air.zy,.112*t);
    vec4 fine=sampleField(terrain*vec2(3.81,2.59)+bank.xz*1.7);
    float far=z-.103*x+.019*sin(10.7*x)+.115*bank.g+.033*fine.w+.062*air.z;
    float near=z+.058+.147*x+.129*bank.r+.041*fine.b+.047*air.g;
    float opening=advance((t-.186)/1.026);
    float sky=opening*(.116+.129*mid+.286*vault+.119*lift+.152*echo+.079*sway);
    float veil=bell(9.4*far)*(.61+.39*inc)*sky;
    vec3 cloud=mix(slate,bone,.34+.29*air.y)*veil*sat(.54+.97*bank.b+.31*fine.w);
    float rim=falloff(far,.011)*sat(.49+bank.a+.54*fine.z);
    float reach=sky*(.197+.73*inc+.34*lift+.44*echo);
    cloud+=mix(amber,pearl,.45)*reach*(.44*bell(far*14.)+rim*1.29);
    cloud+=slate*column*shaft*sky*.36;
    float shade=1.-smoothstep(-.013,.011,near);
    cloud=mix(cloud,indigo+slate*sky*(.21+.41*bank.a),shade*(.53+.43*mid));
    cloud+=mix(slate,bone,.3+.53*inc)*falloff(near,.012)*reach*(.23+.44*vault)*sat(.81+bank.z+fine.g);
    c+=cloud*(1.-smoothstep(base+.048,base+.214,y));
  }
  return c*smoothstep(.0,.147,y)*(1.-.46*smoothstep(.925,1.,y));
}
`;var g=`  const vec3 milk=vec3(1.03,.966,.807);
  const vec3 honey=vec3(1.05,.58,.166);
  const vec3 opal=vec3(.476,.718,.949);
  const vec3 dawn=vec3(.93,.348,.105);

`,m=`  // Angular coordinates keep the halo, rays and warm dust on a single
  // light source. Occlusion is evaluated along the projected pencil.
  vec3 sunRay(vec2 q,Cast c,float width,float heat){
    float depth=max(.0,-q.y);
    float k=q.x/(.075+depth);
    float axis=k-.17;
    vec4 cut=dTap(vec2(axis*6.7+.13*c.t,c.s+.076*c.t));
    vec4 n=dTap(vec2(axis*21.+.85*cut.x-.17*c.t,c.s+.09*c.t));
    float beam=dLobe(axis/width);
    float thread=.19+.64*cut.x*cut.x+.36*n.y*n.y;
    float open=dFall(.0,.034,q.y);
    vec3 shaft=(milk*thread+.23*honey)*beam;
    return heat*open*shaft*(.46+.66*exp2(-3.15*depth));
  }
`,u=`  // The opening spreads away from the sun. Foreground clouds cross
  // the disk at a different speed from their more distant rim.
  vec3 sunrise(vec2 p,Cast c,float power){
    float t=c.t;
    float sx=uAspect*(.39+.109*sin(c.s+.39*t));
    float x=p.x-sx;
    float a=reachTime(c);
    float event=envelope(a+.19-1.21*abs(x),.51,.96)*reachForce(c);
    float gap=.017*c.full+.022*c.high+.055*event;
    float sy=.861+.065*smoothstep(.15,1.28,t)+.006*sin(t*.74+c.s);
    vec2 q=vec2(x,p.y-sy);
    float radius=.023+.011*c.full+.009*c.high;
    float d=length(q);
    vec3 light=honey*.48*dLobe(d*7.)+dawn*(.13+.45*event)*dLobe(d*4.);
    float cosA=q.x/(.047+abs(q.y));
    float flash=dLobe((cosA-.69)*3.1)*.38+dLobe((cosA+.58)*5.)*.49;
    light+=milk*dLobe(d*16.)*(.37+.66*power+flash);
    light+=vec3(1.,1.07,1.13)*dFall(radius-.0018,radius+.002,d)*1.35;
    light+=honey*dSoft((d-radius)*302.)*.43;
    vec2 wind=vec2(p.x-.024*t,c.s+p.y-.011*t);
    vec4 f=inkCloud(wind*vec2(8.,16.));
    float rim=p.y-.904+.038*x+.124*(f.x-.5)+gap;
    float cover=dFall(-.003,.003,rim);
    vec3 clouds=mix(vec3(.046,.038,.096),vec3(.35,.124,.052),f.z);
    clouds+=honey*(.12+.66*f.w)*dLobe((rim+.006)*39.);
    clouds+=milk*dSoft(rim*277.)*(.53+event)*dLobe(x*5.);
    light=mix(light,clouds,cover*.89);
    if(c.full>.5){
      float crest=dLobe((rim+.006)*78.)*dLobe(x*9.);
      light+=milk*crest*f.g*(.36+.92*event);
      if(c.high>.5){
        vec4 nearBank=inkCloud(wind*vec2(16.,24.)+vec2(-.31*t,1.9));
        float bank=p.y-.837+.09*(nearBank.w-.49)-.04*x+.028*event;
        light*=.49+.51*smoothstep(-.014,.006,bank);
        light+=honey*dLobe(bank*136.)*(.35+.81*nearBank.g)*(.26+power);
      }
    }
    return light*smoothstep(.638,.825,p.y);
  }

`,v=`
${r}${f}  // A light opening, with a slower following fold at each edge.
  // Evaluate both sides from the same aperture down to the lit floor.
  vec3 organza(vec2 p,Cast c){
    float t=c.t;
    float y=p.y;
    float down=1.-y;
    float full=c.full,high=c.high;
    bool attached=uB==3.;
    // Opposing leading edges share one centreline at every height.
    // The pull settles once. A slower travelling wave survives in the fabric.
    float wait=.263*down;
    float at=c.lapse;
    float pressure=.68+.18*full+.14*high;
    float open=smoothstep(.093,1.13,t-wait);
    float peak=envelope(at-.19-wait,.51,.97)*pressure;
    float settle=smoothstep(1.08,2.24,t-wait);
    float after=max(.0,t-1.31);
    float driftTime=.72*t+.37*(1.-exp2(-2.4*t));
    float sway=.82*t+c.s-3.25*down;
    float turn=.5+.5*sin(1.16*t+c.s-2.16*down);
    float arc=sin(sway+.63*sin(sway*.81));
    float breeze=sin(1.27*t+c.s-4.82*down);
    float part=open*(.675+.195*full+.108*high)+.091*peak;
    float w=uAspect;
    float x=p.x-.5*w;
    float tension=sin(3.44*down+.165);
    float spread=attached?.212:.267;
    float halfGap=w*part*(spread+.082*tension+.035*down+
                  settle*(.012*breeze+.006*arc)*(.52+.61*down));
    vec2 wind=p+vec2(.018*driftTime,-.023*driftTime)+c.s;
    vec4 air=inkCloud(wind*vec2(7.,10.));
    float low=.12+.007*sin(19.*abs(x)-.92*t+c.s)+.009*(air.w-.46);
    float altitude=y-low;
    float visible=smoothstep(-.022,.012,altitude);
    float arrive=smoothstep(-.22,.083,driftTime-.678*down);
    vec3 room=vec3(.012,.016,.052)+vec3(.1,.09,.168)*air.g*air.z;
    float mainGap=x;
    float slit=dFall(halfGap-.022,halfGap+.021,abs(mainGap));
    vec3 curtain=vec3(.0);
    float reflectance=.0;
    float lightOnDust=.0;
    float layers=1.+full+high;
    for(int i=0;i<6;i++){
      if(float(i)>=2.*layers)break;
      float j=floor(float(i)*.5);
      float hand=mod(float(i),2.)<.5?1.:-1.;
      float lag=.253*j;
      float swing=sway-.82*j+.63*hand;
      float bow=sin(swing);
      float drift=.5+.5*sin(swing+1.38*hand);
      float pulse=envelope(at-.122-lag*.69-wait,.49,.93)*pressure;
      float pleat=.012*bow+.006*sin(swing*1.51+1.36*j);
      float plane=hand*mainGap-halfGap-j*w*(.094+.012*turn);
      float offset=plane+j*(pleat*.48+.019*(peak-pulse));
      float breadth=(.033+.008*bow+.007*peak)*(.85+.34*w);
      float f=offset/breadth;
      // Thin lit turn, a recessed seam, then a backlit face. Widths
      // are fractions of the moving fold so the cloth never swims.
      float silk=dLobe(f-.72);
      float thin=dSoft(f*8.4);
      vec4 g=dTap(vec2(offset*144.+c.s+.127*driftTime+j*8.,1.87*y+.221*driftTime+j*1.61));
      float ridges=f+.16*(g.x-.5)+.08*bow;
      float twist=dLobe((ridges-.61-.22*turn)*5.2);
      float lane=.105+.27*g.z*g.z+.26*twist;
      float ridge=dLobe((f-.021-.066*g.w)*21.);
      float glint=dLobe((ridges-.37-.24*turn-.13*g.w)*18.);
      float valley=dLobe((ridges-.30)*4.8);
      float light=dLobe((y-.51-.43*cos(swing*.37+lag+.68*after))*4.27);
      float strength=.42+.28*light+.51*pulse;
      strength+=settle*(.106+.083*sin(13.*y+hand*j-1.68*t+c.s));
      vec3 satin=mix(opal,milk,.22+.53*drift);
      vec3 fabric=satin*silk*lane*strength*(1.-.66*valley);
      float skimming=.32+.57*light+.51*pulse;
      fabric+=mix(honey,milk,.24*g.g)*thin*skimming;
      fabric+=milk*ridge*skimming*(.27+.71*g.y);
      fabric+=mix(honey,milk,.76*light)*glint*(.07+.78*g.w*g.w)*strength;
      // An oblique return briefly catches the outside of a turning pleat.
      fabric+=satin*dLobe((ridges-1.12-.27*drift)*12.)*g.y*g.y*(.33+.55*light);
      float seam=(ridges-.83-.14*bow)*8.6+1.34*(g.w-.5);
      float curl=dLobe(seam)*(.19+.81*g.z);
      fabric+=mix(opal,milk,drift)*curl*(.16+.39*pulse+.28*light);
      float fold=(1.-.25*j)*(.84+.16*drift);
      curtain+=fabric*fold;
      reflectance+=(.44*silk+.61*thin)*fold*strength;
      lightOnDust+=fold*silk*(.37+.71*light+.38*pulse);
    }
    // A slit reveals a higher, distant source. Shaft angles fan out
    // below it. Only light admitted by the opening reaches the floor.
    // A common source just above the frame. Slow angular occlusion
    // resolves shafts within the warm wash, fading with optical depth.
    float slope=x/(.094+down);
    float az=slope+.014*sin(.72*t+c.s);
    vec4 ray=dTap(vec2(az*9.+.48*sin(.33*t),c.s+.17*driftTime));
    vec4 gauze=dTap(vec2(az*32.+.44*ray.x,c.s+.11*driftTime));
    float shine=dLobe(slope*2.78);
    float windows=smoothstep(.23,.78,.72*ray.y+.28*gauze.r);
    float pencil=smoothstep(.46,.89,gauze.g)*(.27+.73*windows);
    float beam=slit*part*(.093+.52*windows+.38*shine);
    float reach=dLobe(down*3.32)*(.64+.51*air.w);
    float column=dLobe(slope*1.47);
    float aperture=slit*part*reach*column;
    float source=dSpot(vec2(x*24.,down*22.));
    vec3 glory=mix(honey,milk,ray.x)*beam*(.185+.18*air.g);
    glory+=aperture*(.63+.32*full+.33*high+.37*peak)*
       (honey*(.14+.26*windows)+milk*(.095+.26*shine+.20*pencil+.13*gauze.r*ray.x));
    glory+=milk*source*slit*part*(.59+.68*peak);
    glory+=honey*dSpot(vec2(mainGap*7.4,down*6.))*part*.18;
    room+=visible*arrive*(curtain+glory);
    // Dust descends in the shafts. The brighter foil flecks ride the
    // slower rising air. A fold crossing either layer relights it.
    vec2 dust=p+vec2(.009*arc+.004*breeze,.038*driftTime);
    float shafts=smoothstep(.34,.68,.74*ray.y+.26*air.w);
    float lit=.05+.11*peak+.59*lightOnDust+beam*(.12+1.11*shafts);
    // At rest, slowly travelling pockets of suspended dust concentrate
    // along bright lanes. Leave the channels between them in shadow.
    float pocket=smoothstep(.34,.64,.72*air.x+.28*air.y);
    float suspended=mix(1.,.22+1.13*pocket,settle);
    float clearAir=visible*arrive;
    room+=milk*sunPollen(dust*32.,driftTime)*lit*clearAir*suspended;
    if(full>.5){
      vec2 motes=p-vec2(.017*arc+.004*breeze,.046*driftTime);
      room+=sunLeaf(motes*18.,driftTime,honey,milk)*clearAir*lit*(.86+.42*high+.32*peak);
    }
    if(y<.42){
      float glow=dLobe(altitude*24.);
      vec4 fog=dTap(wind*vec2(16.,36.)+air.xw*2.07);
      float contact=dSoft((altitude+.008*(fog.y-.56))*210.);
      float pooled=reflectance+.51*beam+.14*dLobe(mainGap*9.);
      vec3 floorLight=mix(opal,honey,.38+.59*turn);
      vec4 ripple=dTap(vec2(41.*x+.48*driftTime+fog.y,altitude*76.+.28*driftTime+c.s));
      float fringe=altitude+.012*(fog.y-.56)+.004*(ripple.r-.5);
      float caught=smoothstep(.34,.79,.31*fog.x+.69*ripple.g);
      float glancing=dLobe(fringe*613.)*(.07+.88*caught+.47*reflectance);
      float returnLight=dLobe((altitude+.025*ripple.w)*81.)*ripple.x*ripple.x;
      room+=arrive*pooled*(floorLight*glow*(.23+.39*air.y)+
         milk*contact*(.17+.17*peak)+mix(honey,milk,.71)*glancing+
         (.24+.47*high)*returnLight*floorLight);
      if(high>.5){
        float skirt=dLobe((altitude+.017)*13.)*dLobe(mainGap*6.);
        float lift=dLobe((altitude-.048+.039*air.w)*21.);
        room+=honey*skirt*part*fog.g*.33;
        vec2 loft=p+vec2(.009*arc,-.037*driftTime);
        room+=milk*sunPollen(loft*43.,driftTime)*lift*arrive*(.24+.77*pooled+.57*peak);
        room+=opal*lift*pooled*.33*fog.w;
      }
    }
    return room;
  }
`,b=`  vec3 renderScene(vec2 uv){
    Cast c=veilCast();
    float t=c.t;
    float x=uSeed>.5?1.-uv.x:uv.x;
    vec2 p=vec2(x*uAspect,uv.y);
    float y=p.y;
    float dim=(.73+.14*c.full+.13*c.high)*(.58+.42*smoothstep(.0,.111,y));
`,y=`    float event=c.first+.27*c.tail+.74*c.next;
    float power=event+.14*c.rest*(.5+.5*sin(.66*t+c.s));
    float full=c.full,high=c.high;
    float origin=.39+.109*sin(c.s+.39*t);
    float sx=uAspect*origin;
    float dx=p.x-sx;
    vec2 flow=p+vec2(c.s-.025*t,-.013*t);
    vec4 air=dTap(flow*vec2(7.3,9.1));
    vec4 light=dTap(flow*vec2(15.,11.)+air.yz*1.38);
    float veil=air.r*.49+light.b*.51;
    float fill=.17+.28*full+.21*high+.57*event;
    vec3 sky=vec3(.015,.023,.066)+vec3(.083,.069,.109)*veil;
    sky+=vec3(.41,.236,.094)*fill*dLobe((dx+.124*air.z)*6.)*veil;
    float altitude=.861+.065*smoothstep(.15,1.28,t)+.006*sin(t*.74+c.s);
    vec2 q=vec2(dx,y-altitude);
    vec3 rays=sunRay(q,c,.43,fill)*(.11+.54*veil);
    if(y>.62)sky+=sunrise(p,c,power);
    rays*=.38+.93*fill;
    if(y<.41){
      float sweep=envelope(reachTime(c)-.41-.74*abs(dx),.29,.73)*reachForce(c);
      float veilY=dFall(.19,.39,y);
      vec4 fog=inkCloud(flow*vec2(12.,21.)+light.yz*.34);
      float run=dx-.17*(altitude-y);
      float ground=y-.128+.106*(fog.w-.49)+.093*run;
      float spot=dLobe(run*9.1);
      float fogbank=dLobe(ground*31.)*fog.z;
      vec3 floorLight=mix(opal,honey,.25+.74*spot);
      sky+=floorLight*fogbank*veilY*(.43+.47*full+.72*sweep);
      rays*=mix(1.,.32+.34*spot+.25*fog.b,veilY);
      if(high>.5){
        sky+=milk*dSoft(ground*158.)*spot*(.4+.68*sweep)*fog.g;
        sky+=honey*chips(vec2(p.x+t*.029,y-.031*t)+.018*fog.xy,24.,t,.59)*spot*veilY;
      }
    }
    sky+=rays;
    vec2 drift=p+vec2(.013*sin(t*.89+8.*y),-.038*t);
    sky+=milk*dDust(drift,39.,t,.126)*(.19+.43*full+.53*event);
    if(high>.5)sky+=honey*chips(drift+.71*air.xy*.019,19.,.96*t,.65)*(.52+.61*power);
    return sky*(.57+.24*full+.18*high+.16*power)*(.51+.49*smoothstep(.0,.115,y));
  }
`;var w=`
  vec3 glancing(vec2 q,float age,float energy,float side,Cast c){
    float a=max(.0,age);
    float dx=q.x*side;
    float speed=side>.0?.66:.43;
    float z=dx/max(.034,a*speed);
    float tip=a*speed/(1.+.83*a);
    float trail=dx-tip;
    float loft=.64-.24*side;
    float h=q.y-loft*dx+1.26*dx*dx+.108*a*a;
    float spread=.008+.25*max(.0,dx);
    float f=h/spread;
    float mask=smoothstep(-.007,.008,dx)*smoothstep(-.01,.04,age)*dFall(.26,.89,age);
    vec4 silk=dTap(vec2(f*5.+side*19.,c.s+.24*a));
    float streak=dLobe((trail+.013)*22.)*dLobe(f*1.07);
    float thin=dSoft((f+.36)*19.)*silk.z;
    vec3 flash=(milk*thin+honey*(.18+.79*silk.w*silk.w))*streak;
    if(c.full>.5){
      vec2 cluster=vec2((trail+.04*f)/.124,f*1.8)*2.62;
      flash+=mix(milk,honey,silk.y)*chips(cluster,1.,c.t,.48)*dLobe(f*.58)*dLobe((z-.69)*2.27)*2.51;
    }
    return flash*mask*energy;
  }
`,k=`  vec3 bulwark(vec2 p,Cast c){
    float t=c.t;
    float at=reachTime(c);
    float energy=reachForce(c);
    float x=p.x-.5*uAspect;
    float center=uAspect*(-.16+.13*fract(c.s));
    float dx=x-center;
    float width=max(.39,uAspect);
    float lip=.884+.008*sin(t*.88+c.s);
    float farLip=lip-.109*pow(abs(2.*x/width),2.);
    float hitH=lip-.109*pow(abs(2.*center/width),2.);
    float strike=energy*envelope(at,.068,.18);
    float relax=energy*envelope(at-.155,.11,.29);
    float bend=.044*strike-.016*relax;
    float local=dLobe(dx*22.);
    float sag=p.y-farLip+bend*local;
    float y=p.y;
    vec2 wind=vec2(p.x-.028*t,y-.017*t);
    vec4 gas=inkCloud(vec2(6.,9.)*wind+c.s);
    float sweep=.178*sin(1.12*t+c.s);
    vec3 col=vec3(.012,.015,.046)+vec3(.062,.106,.173)*gas.b*gas.g;
    float charge=c.first+.62*c.next;
    if(y>.5){
      // Distance down the curved skin, not a ring in screen UV.
      float depth=sqrt(max(.0,-sag)*.21+.000004);
      float dist=length(vec2(dx,depth));
      float tau=at-.037-2.12*dist;
      float roll=energy*envelope(tau,.13,.27);
      float shell=dFall(-.004,.002,sag);
      vec4 glass=dTap(vec2(12.*x+depth*3.-t*.37,c.s+depth*18.+t*.28));
      float facing=dLobe((dx-sweep-.69*depth)*13.);
      float iris=.44+.39*sin(depth*35.-x*21.+glass.z*1.43+.84*t);
      vec3 nacre=mix(vec3(.24,.48,.82),vec3(1.08,.83,.51),iris);
      float strength=.44+.34*c.full+.22*c.high;
      float band=dLobe((depth-.038-.17*abs(dx))*23.);
      float horizon=dSoft(sag*389.);
      float line=dLobe((depth-.04+.012*glass.w)*132.);
      vec3 surface=nacre*shell*band*(.26+.43*facing+.37*glass.g);
      surface+=honey*shell*line*.52*glass.w;
      surface+=milk*horizon*(.46+.55*glass.y+facing+1.56*roll);
      surface+=nacre*dLobe(sag*32.)*(.18+.31*facing+.51*charge);
      surface+=milk*shell*roll*(.16+.49*glass.b+.49*dSoft(tau*38.));
      if(c.full>.5){
        float angle=(x-sweep+.155*depth)*27.;
        surface+=opal*shell*dSoft(angle)*(.25+.38*glass.x)*dLobe(depth*6.);
        surface+=honey*shell*roll*chips(vec2(x,depth)+.023*gas.zw,52.,t,.59);
        float recoil=energy*envelope(tau-.284,.135,.29);
        surface+=opal*shell*recoil*dLobe((depth-.094)*22.)*(.22+.56*glass.w);
      }
      float travel=max(.0,-at)*.677;
      vec2 q=vec2(dx,p.y-hitH);
      vec2 path=vec2(q.x+.52*q.y,q.y-travel);
      float lead=envelope(at+.073,.22,.102)*energy;
      float beam=dLobe(path.x*167.)+.22*dLobe(path.x*40.);
      float head=dSpot(path*vec2(42.,48.));
      vec3 bolt=(milk*head*2.1+honey*beam*smoothstep(-.018,.013,path.y))*lead;
      bolt+=milk*dSpot(vec2(dx,q.y+bend)*vec2(17.,24.))*strike*1.82;
      bolt+=honey*dSpot(vec2(dx,q.y+bend)*vec2(8.,13.))*relax*.52;
      if(c.high>.5){
        bolt+=glancing(q,at,energy,1.,c)+glancing(q,at,energy,-1.,c);
        float flare=dSoft((q.y-.12*dx)*196.)*dLobe(dx*8.);
        bolt+=milk*flare*strike;
      }
      col+=(bolt+surface*strength)*smoothstep(.56,.78,y);
    }
    // Attenuated, inverted caustics sweep the floor after the strike.
    if(y<.42){
      float arrival=energy*envelope(at-.48-abs(dx)*1.18,.29,.79);
      vec2 film=vec2((dx+.35*y)*10.-.55*t,y*32.+.33*t);
      vec4 rip=dTap(film+.85*gas.gb);
      float line=y-.136+.106*x+.063*(gas.x-.48)+.024*(rip.y-.5);
      float falloff=dLobe((dx-.079+.34*y)*7.);
      float bank=dLobe(line*21.)*(.22+.78*rip.z);
      vec3 base=mix(opal,milk,.66*gas.y)*falloff*bank;
      base+=honey*dSoft(line*153.)*rip.w*gas.x;
      if(c.high>.5){
        float facet=smoothstep(.57,.89,rip.w)*dSoft((gas.w-.4)*8.);
        base+=milk*facet*falloff*dLobe(line*15.)*(.27+arrival);
        base+=honey*chips(wind-.045*gas.zw,21.,t,.62)*dLobe(line*12.);
      }
      col+=base*dFall(.23,.39,y)*(.13+.38*c.full+.21*c.high+arrival);
    }
    col+=milk*dDust(wind+.011*gas.xy,32.,t,.112)*(.26+.28*c.full+.36*charge);
    return col;
  }
`,o=w+k;var z=`
  vec3 quill(vec3 base,vec2 rel,vec2 span,float arc,float breadth,float phase,float glaze,float turn,float flightFeather){
    float len=length(span);
    vec2 tangent=span/max(.001,len);
    float f=dot(rel,tangent)/max(.001,len);
    if(f<.0||f>1.)return base;
    float h=dot(rel,vec2(-tangent.y,tangent.x));
    float arch=4.*f*(1.-f);
    float spine=arc*arch*(.66+.71*f)+.0051*arch*sin(phase+6.*f);
    float lateral=h-spine;
    float halfW=breadth*sqrt(max(.0,arch))*(1.19-.36*f)*(.81+.19*turn);
    halfW*=1.-flightFeather*.45*smoothstep(.39,.97,f);
    if(abs(lateral)>halfW*1.52+.001)return base;
    float r=lateral/max(.0006,halfW);
    float s=abs(r);
    float along=f-.094*s-.046*r*r;
    vec4 ridges=dTap(vec2(along*26.,phase+3.42)+vec2(.0,r*.24));
    vec4 tooth=dTap(vec2(along*78.+ridges.r*1.38,phase*3.63));
    float split=.23*smoothstep(.672,.947,ridges.g)*smoothstep(.26,.8,s);
    float margin=s+split-.166*(tooth.z-.5)-.13*r;
    float taper=dFall(.74,1.052,margin)*smoothstep(.0,.062,f)*dFall(.954,1.,f);
    float groove=dSoft(lateral*852.)*dFall(.58,.96,f);
    float glint=dLobe((f-.64-.29*sin(phase*.59+.36*r))*6.);
    float fold=.42+.29*r+.21*turn+.12*ridges.w;
    vec3 ink=mix(vec3(.225,.264,.405),vec3(.975,.843,.673),sat(fold));
    ink=mix(ink,opal,.31*smoothstep(.0,.72,-r));
    ink+=milk*(.21*tooth.z+.32*groove+.41*glint);
    ink+=honey*dLobe((margin-.76)*9.)*(.19+.37*glaze);
    ink*=.24+.36*f+.28*glaze+.16*turn;
    ink*=.59+.41*smoothstep(-.65,.31,r);
    ink+=milk*.22*dLobe((margin-.48)*4.)*glint;
    float rim=dLobe((r-.71)*2.16)*smoothstep(.0,.17,f)*dFall(.81,1.,f);
    return mix(base,ink,taper*.943)+milk*glaze*rim*.19;
  }
`,L=`  // Each wing has one leading edge. The roots follow the shoulder
  // from the wrist back to the arm. Lower primaries trail the stroke.
  vec3 flight(vec3 col,vec2 p,Cast c){
    float t=c.t;
    float span=.5*uAspect;
    float left=p.x<span?1.:0.;
    float side=1.-2.*left;
    vec2 q=vec2(abs(p.x-span),p.y);
    float x=q.x/span;
    if(x<.057||q.y<.383)return col;
    float offset=side*(c.aim-.5);
    float beat=reachTime(c)-.051*left;
    float gust=reachForce(c);
    float lift=envelope(beat-.09,.54,.82)*gust;
    float sway=.94*t+.71*c.s+.33*left;
    float delay=.043*left;
    float unfurl=smoothstep(.033,.737,t-delay);
    float rise=.008*c.rise+.015*offset;
    float wristY=uCard.w+.014+rise+.009*sin(sway)+.022*lift;
    vec2 wrist=vec2(.194+.027*offset+.026*unfurl,wristY-.038);
    float wind=dSpot(vec2((x-.644)*2.87,(p.y-.824)*8.14));
    vec3 sky=col;
    vec3 light=mix(opal,honey,.5+.34*sin(sway+9.7*q.y));
    col+=light*wind*(.11+.13*c.full+.26*lift)*unfurl;

    float count=3.+3.*c.full+2.*c.high;
    float tipRise=.886+.033*c.full+.024*c.high+rise;
    float opening=.32+.68*unfurl;
    // On very tall phones the card can cover 90% of the frame.
    // Shift the elbow into the remaining strip, keeping the tips inside.
    float narrow=dFall(.077,.149,uCard.x);
    float flank=1.-clamp(uCard.x,.082,.163);
    float edge=max(.0,x-.921);
    q.x+=span*edge*edge*(3.3+10.8*narrow);
    for(int i=7;i>=0;i--){
      float j=float(i);
      if(j>=count)continue;
      float s=j/7.;
      float order=sin(j*3.77+uSeed*3.1+.41*left);
      float lag=.262*s+.022*order;
      float flex=sin(sway-1.56*s+.24*sin(.67*t+3.*s));
      float drive=envelope(beat-.124-lag,.558,.78)*gust;
      float fan=smoothstep(.04+.39*lag,.76+lag,t-delay);
      float outer=smoothstep(.33,1.,s);
      // A continuous arc of tips, from the raised point above the
      // corner of the card into the wake behind the trailing edge.
      float reach=.776+.136*sin(3.44*s)+.081*s+.021*order;
      reach+=.022*flex+.021*offset+.006*drive;
      reach=mix(reach,flank+.015*flex+.019*drive-.042,outer*outer);
      reach-=.042*smoothstep(.57,.82,s);
      reach+=.048*narrow*outer;
      float high=min(.974,tipRise+.012*flex+.024*drive-.004*left);
      float low=.529+.026*flex-.033*drive+.008*left;
      float height=mix(high,low,.468*s+.532*s*s)+.005*order;
      height+=.013*drive*sin(s*5.1);
      vec2 point=vec2(reach,height);
      vec2 joint=wrist+vec2(.353*s,.139*s-.162*s*s);
      joint.x+=(.067+.128*narrow)*smoothstep(.44,.73,s);
      joint.y+=.019*outer;
      vec2 tip=mix(vec2(.467+.164*s,.773-.11*s),point,fan);
      joint.y-=.069*(1.-unfurl);
      joint.x*=span;tip.x*=span;
      vec2 v=tip-joint;
      if(q.y>max(joint.y,tip.y)+.081||q.y<min(joint.y,tip.y)-.052)continue;
      float bow=mix(-.011,.029,smoothstep(.0,.67,s))+.003*flex+.003*order;
      bow-=outer*(.004+.012*narrow);
      float width=.026+.011*sin(3.9*s)-.002*s+.0015*order;
      width*=1.-.29*narrow*outer;
      float roll=.68+.16*cos(sway*.72-4.1*s);
      float flash=dLobe((s-.36-.52*sin(sway-.61))*4.3);
      float shine=.289+.39*drive+.21*flash-.13*s;
      vec3 ink=quill(col,q-joint,v,bow*opening,width*opening,.24*sway+.46*j,shine,roll,1.);
      col=mix(col,ink,1.-.19*s-.06*flash);
    }
    if(p.y>.669 && x<.895){
      // A continuous bent shoulder covers the bases of the flight feathers.
      float reach=.669+.038*lift+.036*sin(sway-.29);
      float s=(x-.104)/reach;
      float camber=.684+.342*s-.15*s*s+rise+.009*sin(sway-.38*s)+.022*lift;
      float d=(p.y-camber+.072*(1.-unfurl));
      float arch=4.*s*(1.-s);
      float edge=smoothstep(.0,.32,s)*dFall(.6,.98,s)*smoothstep(.67,.754,p.y);
      vec4 micro=dTap(vec2(s*14.7+d*17.,d*42.+.18*t)+c.s);
      float spread=.064*(.57+.43*arch);
      float v=d/max(.001,spread);
      float soft=sin(31.*s+v*1.9+.79*micro.r);
      float pillow=dLobe((v+.11*soft)*1.31)*edge;
      float sparkle=dLobe((v-.22+.23*(micro.z-.5))*3.61);
      float glow=dLobe((s-.5-.32*sin(sway))*5.);
      vec3 warm=mix(opal,milk,.37+.48*micro.g);
      col+=warm*pillow*(.15+.22*micro.r+.12*lift+.15*glow);
      col+=honey*edge*sparkle*(.103+.186*glow);
    }
    return mix(sky,col,smoothstep(.058,.203,x)*smoothstep(.383,.449,p.y));
  }
`,T=`  // Detached down falls through the near plane. A curled vane briefly
  // shows its narrow edge on each turn; the drift speeds are independent.
  vec3 downFeather(vec3 col,vec2 p,Cast c,float j){
    float t=c.t;
    float delayed=t-.34-.53*j;
    float period=3.26+.93*j+.53*fract(c.s+j*.39);
    float f=fract(max(.0,delayed)/period);
    float angle=1.53+1.18*j+6.283185*f+.45*c.s;
    float hand=j<.5?-1.:1.;
    float horizontal=.27+.49*j+.122*sin(angle+.36*j)+hand*.079*f;
    float height=.299-.374*f+.034*cos(2.*angle);
    vec2 d=p-vec2(horizontal*uAspect,height);
    float roll=sin(angle*1.6+.54*j);
    float phi=.84*sin(angle)+j*1.66+.51;
    vec2 span=vec2(cos(phi),sin(phi))*(.094+.026*j)*(.87+.16*roll);
    float fader=smoothstep(.0,.14,f)*dFall(.81,1.,f);
    vec3 layer=quill(col,d+.5*span,span,.011+.008*roll,.012+.004*j,angle+j,.54+.34*roll,.56+.47*roll,.0);
    return mix(col,layer,fader);
  }
`,q=`  vec3 takeWing(vec2 p,Cast c){
    float t=c.t;
    float force=c.first+.37*c.tail+.63*c.next;
    vec2 wind=p+vec2(.016*sin(6.*p.y+t),-.042*t);
    vec4 w=inkCloud(wind*vec2(8.,9.)+c.s);
    float x=p.x/uAspect;
    float foot=dLobe((p.y-.167-.081*(w.w-.5))*9.);
    float deflect=abs(x-.5)-.33+.061*sin(13.*p.y+t);
    float mist=dLobe(deflect*6.)*foot;
    vec3 col=vec3(.019,.024,.076)+vec3(.123,.103,.172)*w.x;
    col+=mix(opal,honey,w.g)*mist*(.11+.38*c.full+.46*force)*w.z;
    if(p.y>.348)col=flight(col,p,c);
    if(p.y<.44&&c.full>.5){
      col=downFeather(col,p,c,.0);
      if(c.high>.5)col=downFeather(col,p,c,1.);
    }
    if(p.y<.4&&c.high>.5){
      float lift=reachForce(c)*envelope(reachTime(c)-.38,.43,1.12);
      vec2 ray=vec2((x-.5)*(.7+p.y),.19-p.y);
      float lobe=abs(ray.x)-.076-1.05*ray.y+.092*(w.g-.5);
      vec3 flare=mix(opal,honey,w.r)*dLobe(lobe*17.)*(.14+.52*lift)*w.y;
      col+=flare*dLobe((p.y-.14)*11.);
    }
    float up=dLobe((p.y-.24-.17*(.5+.5*sin(t+c.s)))*4.);
    col+=milk*dDust(wind+.024*w.xy,32.,t,.12)*(.17+.27*c.full+.54*force);
    if(c.high>.5)col+=honey*chips(wind+.018*w.yx,20.,t,.62)*(.44+.55*force+.4*up);
    return col;
  }
`,l=z+L+T+q;var x=`
  ${n}
${g}${m}  ${o}
  ${l}
${u}${v}${b}    if(uB==.0)return dim*bulwark(p,c);
    if(uB>3.)return dim*takeWing(p,c);
    if(uB>=2.)return dim*organza(p,c);
${y}`;var xe=()=>new s(2,x,[c,h,d,p]);export{xe as create};
