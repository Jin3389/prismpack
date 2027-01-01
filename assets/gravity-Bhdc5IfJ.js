import{a as e}from"./air-CWBKj6JX.js";import{l as t}from"./electric-DJ6Rompv.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const f=e+t+`
  const vec3 ultraviolet=vec3(.235,.143,.93);
  const vec3 wine=vec3(.79,.048,.149);
  const vec3 lilac=vec3(.782,.750,1.17);
  float thread(float d,float bolt,float gain){
    // One fixed discharge channel for each strike, including its afterimage.
    float w=clamp(.44*fwidth(d),.00058,.00158);
    return gain*(1.55*dLobe(d/w)+.671*dSoft(357.*d)+.294*dSoft(82.*d))*bolt;
  }
  // A broad channel from the electric material, fractured with linearly
  // interpolated steps. The fork samples its parent's actual attachment.
  float vein(float x,float k){
    vec4 a=texture2D(uNoise,(vec2(34.*x+k,k)+.5)/256.);
    vec4 b=texture2D(uNoise,(vec2(131.*x,k)+.5)/256.);
    return .61*channelOffset(.81*x,k)+.034*(a.y-.5)+.007*(b.w-.5);
  }
  float forked(vec2 p,float k,float discharge){
    float along=p.x+.011*sin(47.*p.y+k);
    float tip=p.y-vein(along,k);
    float trunk=thread(tip,discharge,.96);
    float z=along-.071;
    float branch=p.y-vein(.071,k)-.73*z-.48*(vein(z,17.+k)-vein(.0,17.+k));
    return trunk+thread(branch,discharge,.47)*smoothstep(-.002,.006,z)*dFall(.042,.127,z);
  }
  float pullAt(Cast c,float y,float bankSide);
  // A dark shelf advances over the summit. The opposite banks share a load,
  // but their depth, billows and electric channels are independent.
  vec3 overhang(vec2 p,Cast c,float hit,float charge,float bolt){
    float a=abs(p.x),t=c.t;
    float take=pullAt(c,1.,p.x);
    float pocketWidth=dLobe((a-.146)*9.);
    float draw=.032*smoothstep(.34,1.06,t)+.022*take;
    float sag=.037*smoothstep(.4,.94,t)+.011*hit-.029*take*pocketWidth;
    float y=p.y+sag-.055;
    vec2 q=vec2(p.x+.62*draw*(p.x/(.059+a)),y+.62*a*a);
    vec4 back=inkCloud(vec2(7.8*q.x+.12*t,12.7*q.y-.16*t)+c.s);
    vec4 n=bank(q*vec2(10.3,15.6)+back.zw*.49,t,c.s+.7);
    float fold=(.099*(n.z-.5)+.054*(n.x-.5)+.046*(back.y-.5));
    float edge=q.y+fold+.048*sin(12.2*p.x+.3*t+c.s)*.36;
    float opening=-q.y+.154*(back.w-.5)+.076*(n.w-.5)+.072;
    float inCloud=smoothstep(-.013,.009,edge);
    float surface=.49+.38*smoothstep(.28,.72,n.g);
    vec3 hue=mix(ultraviolet,wine,.087+.63*back.g*back.g);
    vec3 color=mix(vec3(.009,.005,.026),hue*.38,smoothstep(.11,.92,back.w));
    float backlight=(.135+.75*charge+.11*c.high+.23*take)*dSoft(16.*(q.y+.015));
    color+=hue*backlight*(.37+1.46*n.z*n.z);
    color*=.23+.77*smoothstep(-.064,.056,opening);
    float lobe=dSoft(edge*74.);
    vec3 mass=vec3(.009,.004,.026)+vec3(.092,.035,.165)*n.r*n.r;
    color=mix(color,mass,inCloud*(.77+.22*smoothstep(.006,.068,edge)));
    color+=hue*(.23+.39*charge+.76*bolt)*surface*(lobe+.24*dSoft(edge*26.));
    color+=lilac*(.20+.61*bolt)*dSoft(297.*edge)*smoothstep(.31,.63,n.b);
    if(bolt>.001){
      float arc=q.y+.034+.16*p.x+.55*p.x*p.x;
      float thunder=forked(vec2(p.x,arc),c.s+floor(max(.0,t-2.88)/(3.69+1.32*fract(5.11*uSeed))),bolt);
      float pocket=dFall(.067,.219,abs(p.x+.013));
      color+=mix(lilac,wine,.09)*thunder*pocket*(1.-.74*inCloud)*smoothstep(-.03,.04,opening);
      color+=vec3(.215,.34,.71)*bolt*pocket*dSoft(arc*34.)*surface;
      color+=lilac*bolt*dSpot(vec2((p.x+.051)*12.,(q.y+.026)*24.))*(.32+.59*n.z)*(1.-.79*inCloud);
    }
    return color;
  }
  // Ground and dust share the same pressure source under the monster.
  // Crevices remain locked to the soil, while vapour leaves their lips.
  vec3 riven(vec2 p,Cast c,float lift,float hit,float heat){
    float t=c.t,a=abs(p.x);
    float tension=pullAt(c,.0,p.x);
    float y=p.y+.021*sin(11.*p.x+1.4)+.049*a;
    vec4 seam=inkCloud(vec2(p.x*14.,y*37.)+c.s);
    vec4 grain=dTap(vec2(p.x*98.,y*210.)+.74*seam.rg);
    float crack=y+.041*(seam.w-.5)+.012*(grain.x-.5);
    vec3 basalt=vec3(.034,.019,.066)+vec3(.113,.052,.127)*seam.y*grain.w;
    float fold=smoothstep(.25,.61,seam.y)*(.34+.83*grain.b);
    vec3 blood=mix(wine,lilac,.37*seam.z);
    float line=dSoft(373.*crack)*fold;
    float splinter=crack+.041+(.058+.014*grain.w)*(seam.g-.53);
    float wave=envelope(c.lapse-.14-.68*a,.129,.32);
    float cut=dSoft(splinter*463.)*smoothstep(.28,.65,seam.g);
    vec3 bed=basalt+blood*(.28+heat)*(line+.22*dSoft(38.*crack));
    bed+=lilac*cut*(.11+.69*wave)*c.high;
    bed+=ultraviolet*dSoft(splinter*83.)*wave*c.high;
    vec2 f=vec2(p.x*(1.+.52*p.y),p.y-lift*.173-.041*t);
    vec4 gas=bank(f*vec2(11.4,6.2),t,c.s);
    float vapour=sat(.54+2.59*(gas.r-.47)+.94*(gas.g-.5));
    float glow=dSoft(10.*(p.y-.013-.132*(gas.z-.50)-.046*tension));
    vec3 mist=(.24*ultraviolet+.181*blood)*glow*vapour*(.53+1.3*heat);
    mist+=blood*dSoft(20.*p.y)*(.24+.57*hit+.23*tension);
    vec3 col=mix(bed,mist,smoothstep(-.012,.006,crack));
    col+=blood*(.39+.68*heat)*line;
    col+=lilac*.86*hit*dLobe(crack*149.)*seam.g;
    if(c.high>.5){
      // The existing fissure is the far edge. As the dark field lifts
      // stone, the foot separates and reveals the depth beneath its crust.
      float load=c.lapse-.34*a;
      float open=smoothstep(-.26,.18,load);
      float release=envelope(load-.083,.137,.541);
      float pull=tension*c.rest;
      float width=(.067+.021*seam.w+.041*release+.014*pull)*open*(.28+.72*dLobe(a*4.9));
      float lip=crack-.018*(seam.x-.45)-.006*(grain.w-.47);
      float rim=lip+width;
      float abyss=smoothstep(-.018,.007,rim)*dFall(-.012,.001,crack);
      float depth=clamp(-crack/max(.042,width),.0,1.);
      vec4 cliffs=dTap(vec2(61.*p.x-3.*crack,198.*crack)+1.6*seam.rg+c.s);
      vec4 face=dTap(vec2(167.*p.x-46.*crack,330.*crack)+1.36*cliffs.gb);
      float darkWall=smoothstep(.08,.67,cliffs.r*.61+.39*face.z);
      float vent=dLobe((depth-.126)*6.1)*darkWall;
      float foldLine=abs(.32*cliffs.g+.68*face.y-.47);
      float facet=dSoft(46.*foldLine)*(.37+.63*grain.r);
      float reflected=dSoft(rim*79.)*(.24+.84*grain.w);
      vec3 well=vec3(.007,.003,.026)+mix(wine,ultraviolet,.67)*vent*(.13+.63*heat+facet);
      well+=wine*reflected*(.24+.32*pull);
      well+=lilac*dSoft(crack*161.)*(.57+.77*release)*darkWall;
      well+=ultraviolet*(.096+.21*pull+.28*release)*dLobe((depth-.65)*4.6)*(.41+.66*seam.w);
      col=mix(col,well,abyss*open);
      col+=mix(wine,lilac,.23+.43*cliffs.z)*open*(.49+.84*release+.24*pull)*dSoft(rim*151.)*(.33+.59*grain.r);
      col+=wine*open*dLobe((rim+.008)*28.)*(.19+.63*release)*fold;
    }
    return col*dFall(.14,.285,p.y);
  }

  // The disturbance travels in screen-height units, from the lip to
  // the overhang. Renewals move one bank at a time with a quiet interval.
  float pullAt(Cast c,float y,float bankSide){
    float through=sat(y)*.66;
    float first=envelope(c.lapse+.18-through,.27,.63);
    float sideBias=.5+.5*sin(c.s+1.77*c.t);
    float local=mix(1.-sideBias,sideBias,smoothstep(-.08,.08,bankSide));
    float echo=envelope(c.cycle+.25-through,.43,.84)*c.rest;
    return first+echo*(.16+.77*local)*(.55+.45*c.high);
  }

  // One fixed launch point and one rigid local frame per shard. No grid
  // scrolling through the scene, even on a long inspection.
  vec3 basaltFlight(vec3 scene,vec2 p,Cast c,float ceiling,float bolt){
    float side=p.x<0.?-1.:1.;
    float t=c.t;
    float activeDepth=.70+.18*c.full+.12*c.high;
    for(int i=0;i<5;i++){
      if(i>=2&&c.full<.5)break;
      if(i>=4&&c.high<.5)break;
      float rank=float(i);
      vec2 id=vec2(13.*rank+43.*side,51.+floor(c.s*81.));
      vec4 seed=texture2D(uNoise,(id+.5)/256.);
      // Keep the first row on the bank. A smaller, deeper fragment drifts
      // behind the card and is visible when the print is moved aside.
      float far=i==3?1.:0.;
      float near=i==4?1.:0.;
      float course=i==0?.28:i==1?.67:i==2?.89:i==3?.53:.45;
      course=activeDepth*(course+.16*(seed.x-.5));
      float fromX=side*uAspect*(.275+.145*seed.y-.13*far);
      float fromY=-.021*sin(11.*fromX+1.4)-.049*abs(fromX)-.013;
      float local=t-.17-.18*seed.z-.074*near;
      float lag=.61+.38*course+.12*seed.x;
      float rise=smoothstep(.0,lag,local);
      float easeBack=smoothstep(lag-.05,lag+.52,local);
      float hover=sin(1.51*t+seed.w*12.+rank);
      float tug=pullAt(c,course,side);
      float drift=rise*(.011+.009*near)*hover;
      float altitude=fromY+ceiling*course*(1.07*rise-.07*easeBack);
      altitude+=drift+(.022+.035*near)*tug*rise;
      float radius=(.005+.0048*seed.z+.004*seed.y)*(.96-.32*far+.53*near);
      float dy=p.y-altitude;
      if(abs(dy)>radius*1.2)continue;
      float toX=side*uAspect*(.434+.048*(seed.y-.5)-.212*far-.012*near);
      float arc=sin(3.14159*rise)*(.019+.012*seed.x);
      float centre=mix(fromX,toX,rise)+side*(arc-.016*tug*rise+.007*hover*rise);
      vec2 delta=vec2(p.x-centre,dy);
      if(dot(delta,delta)>1.33*radius*radius)continue;
      float turn=seed.x*6.28+side*((.62+1.83*seed.g)*rise+.32*hover+.28*tug);
      vec2 q=spin2(turn)*delta/radius;
      q.y*=1.16+.47*seed.g;
      vec4 rock=dTap(q*2.18+id);
      float cut=length(q)-.905+.21*(rock.b-.5);
      float face=max(cut,max(q.x*.78-q.y*.74-.655,-q.x*.56+q.y*.93-.59));
      float cover=dFall(-.092,.075,face)*smoothstep(.008,.133,local);
      float bevel=smoothstep(-.26,.01,face);
      vec2 normal=delta/max(.0001,length(delta));
      float lit=.5-.49*dot(normal,vec2(.41*side,.91));
      float facet=smoothstep(-.6,.55,q.x-.29*q.y+rock.w-.5);
      vec3 stone=vec3(.014,.008,.027)+vec3(.12,.09,.21)*rock.g*facet;
      // Warm bounce below from the opening, cool glancing light above.
      stone+=mix(wine,lilac,.23)*lit*bevel*(.25+.51*tug+.15*near)*(.42+rock.g);
      stone+=lilac*(1.-lit)*bevel*(.07+.68*bolt)*(.53+.58*facet);
      float visibility=smoothstep(-.014,.026,p.y-fromY)*dFall(.91,1.05,p.y/ceiling);
      scene=mix(scene,stone,cover*visibility*(1.-.32*far));
    }
    return scene;
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t,dt=c.lapse;
    float lift=smoothstep(.23,.97,t);
    float hit=envelope(dt,.117,.46);
    float charge=envelope(dt+.14,.343,.49);
    // The fissure leads. The cloud answers when the lifted air reaches it.
    float bolt=envelope(dt-.407,.094,.192)+c.high*.47*envelope(dt-.57,.042,.217);
    float flicker=envelope(c.cycle-.41,.12,.32);
    bolt+=c.rest*(.106+.174*c.high)*flicker;
    float heat=.15+.21*c.full+.13*c.high+.54*charge+.36*hit+.34*c.next;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-contact());
    float x=abs(p.x),side=sign(p.x);
    float ceiling=summit()-contact();
    vec3 col=vec3(.012,.005,.026);
    if(p.y>ceiling-.41){
      vec3 vault=overhang(vec2(p.x,p.y-ceiling),c,hit,charge,bolt);
      col=mix(col,vault,smoothstep(ceiling-.39,ceiling-.085,p.y)*(.68+.32*c.full));
    }
    if(p.y<.285)col+=riven(p,c,lift,hit,heat);
    float distanceToEdge=.5*uAspect-x;
    float curve=smoothstep(-.04,.48,p.y);
    float draw=pullAt(c,p.y/ceiling,p.x);
    float upward=.021*t+.214*lift+.023*draw;
    vec2 airFlow=vec2(p.x*(.93+.26*curve),p.y-upward);
    vec4 cloud=inkCloud(airFlow*vec2(13.2,5.42)+c.s);
    float coil=.043*sin(p.y*7.+side*1.7-.41*t)+.075*(cloud.b-.5);
    float rim=distanceToEdge+.32*(p.y-.33)*(p.y-.33)-.036-coil-.034*draw;
    float reach=smoothstep(-.03,.26,p.y)*dFall(ceiling-.09,ceiling+.064,p.y);
    float wrap=dSoft(23.*rim)*reach;
    float edgeLight=smoothstep(.19,.73,cloud.x)*wrap;
    col+=mix(ultraviolet,wine,.50*cloud.w)*edgeLight*(.11+.45*heat+.18*bolt+.32*draw);
    col+=lilac*bolt*wrap*.17;
    // At full force an arc races down the outside of the displaced air.
    if(c.high>.5 && bolt>.004 && t<1.53 && reach>0.){
      float drop=ceiling-p.y;
      float dominant=step(.0,side*(uSeed-.5));
      float slant=mix(.184,-.203,dominant);
      float shape=distanceToEdge-.041+slant*(drop-.21)-.035*sin(16.*drop+side);
      float span=mix(smoothstep(.19,.34,drop),dFall(.16,.49,drop),dominant);
      float spark=forked(vec2(drop,shape),c.s+27.*side,bolt)*reach;
      col+=mix(ultraviolet,lilac,.71)*spark*span*(.69+.47*dominant);
    }
    // Reverse gravity draws fractured vapour out of the chasm. It curls
    // in the edge light and discharges into the storm shelf overhead.
    if(c.high>.5&&x>.19*uAspect){
      float strength=smoothstep(.23,.4,x/uAspect);
      float pressure=draw;
      float launch=.18*smoothstep(.26,1.31,t);
      vec2 flow=vec2(distanceToEdge-.049-.026*pressure,p.y-.056*t-launch-.031*pressure);
      float theta=8.42*p.y+.69*t+.54*side+c.s;
      flow.x+=.036*sin(theta)+.021*cos(theta*1.65+.37*t);
      vec4 drift=inkCloud(flow*vec2(15.,4.1)+side*7.+c.s);
      vec4 shreds=dTap(flow*vec2(52.,15.)+drift.rg*1.32);
      vec4 wisps=dTap(flow*vec2(151.,35.)+1.07*shreds.zx+.72*drift.yz);
      float fold=flow.x+.139*(drift.g-.48)+.049*(shreds.r-.51)+.014*(wisps.z-.5);
      float fog=dLobe((fold-.024)*21.);
      float smoke=smoothstep(.19,.77,.4*shreds.z+.36*drift.g+.24*wisps.w);
      float light=(.32+.71*pressure+.36*bolt)*smoke;
      float tail=dLobe(fold*51.)+.63*dSoft(fold*197.);
      vec3 gas=mix(wine,ultraviolet,smoothstep(.0,.41,p.y)+.16*(drift.r-.54));
      float curtain=strength*smoothstep(-.007,.081,p.y)*dFall(ceiling-.21,ceiling+.068,p.y);
      col*=1.-.59*curtain*fog;
      col+=curtain*gas*light*(.33*fog+.76*tail);
      col+=curtain*lilac*light*tail*(.16+.29*bolt)*wisps.r;
    }
    float cloudFade=smoothstep(-.018,.084,p.y)*dFall(ceiling-.123,ceiling+.008,p.y);
    float ash=motes(vec2(p.x,p.y-.028*t-.161*lift)*vec2(19.,17.)+c.s,1.36,.59,t*1.67);
    col+=mix(wine,lilac,cloud.z)*ash*cloudFade*(.18+.39*heat+.18*draw);
    if(p.y>-.068&&p.y<ceiling*1.06)
      col=basaltFlight(col,p,c,ceiling,bolt);
    return col*(.41+.59*smoothstep(.0,.204,uv.y))*(.73+.27*c.full);
  }
`;export{f as gravity};
