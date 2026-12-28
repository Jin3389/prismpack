import{r as l}from"./optics-3n-PN87n.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const o=`float lobe(float d,float w){return dLobe(d/w);}
float dotGlow(vec2 d,vec2 spread){return dSpot(d/spread);}
struct Run {
  float t; float deep; float high; float med;
  float send; float arrive; float trip; float live;
  float pixel; float phase; float echo; float period;
  vec3 body; vec3 glow; vec3 white; vec3 air;
};`,s=(e,t)=>`Run readRun(float pixel){
  Run s;
  s.t=uAge;
  s.deep=step(2.5,uTier);
  s.high=step(3.5,uTier);
  s.med=${e};
  s.send=s.t-(.514+.25*s.deep+.141*s.high);
  s.trip=.506+.168*s.deep+.043*s.high;
  s.arrive=s.send-s.trip;
  s.live=s.deep*smoothstep(.02,1.18,s.send);
  s.pixel=pixel;
  s.phase=uSeed*6.283;
  s.period=5.94+.47*sin(s.phase);
  s.echo=s.high*.42;
${t}
  return s;
}`,a=`// A secondary current can follow the same path, never restarting the oil
// or the fine particles. The two shoulders receive the impulse together.
float eventAt(Run s,float a,float attack,float decay){
 float near=mod(a+1.33,s.period)-1.33;
 return strike(a,attack,decay)+s.echo*step(s.period-1.33,a)*strike(near,attack,decay);
}
float burn(Run s,float dt){
 return .132*s.t+.224*smoothstep(-.08,.91,dt)+.079*smoothstep(.53,1.86,dt)*s.high;
}`,r="1.-step(.5,abs(floor(uB/16.)-1.))",i=`  float dye=mod(uB,16.);
  s.white=vec3(1.24,1.16,.93);
  s.air=vec3(.057,.019,.041);
  s.body=vec3(1.01,.341,.082);
  s.glow=vec3(1.23,.912,.491);
  if(dye==1.){
    s.body=vec3(.61,.5,.348);s.glow=vec3(1.14,1.06,.76);
    s.air=vec3(.036,.03,.065);
  }else if(dye==2.){
    s.body=vec3(.058,.298,.896);s.glow=vec3(.194,.913,1.14);
    s.white=vec3(1.04,1.23,1.39);s.air=vec3(.024,.03,.132);
  }else if(dye==3.){
    s.body=vec3(.341,.063,.621);s.glow=vec3(.87,.428,1.04);
    s.white=vec3(1.27,1.056,1.31);s.air=vec3(.051,.018,.092);
  }else if(dye==4.){
    s.body=vec3(.89,.027,.078);s.glow=vec3(1.28,.411,.075);
  }else if(dye==5.){
    s.body=vec3(.029,.62,.315);s.glow=vec3(.591,1.11,.265);
    s.air=vec3(.009,.056,.067);
  }`,c=`
${o}
${s(r,i)}
${a}
`,n=`vec3 wellAt(vec2 p,vec3 sky,Run s){
 if(p.y>.331)return sky;
 float a=s.send;
 float prime=smoothstep(-.72-.13*s.high,-.086,a);
 float pulse=eventAt(s,a,.122,.39);
 float rest=.45+.22*s.high+.19*sin(s.t*1.42+s.phase)+.115*sin(2.85*s.t);
 float refill=s.live*rest;
 float squeeze=eventAt(s,a+.075,.53,.219);
 float drain=eventAt(s,a-.169,.21,.66);
 float held=prime*dFall(.0,.174,a)+refill*(.61-.31*drain)+squeeze*.26;
 float weight=.56+.22*s.deep+.22*s.high;
 float tilt=.39+.046*cos(.71*s.t+s.phase)-.084*squeeze;
 float height=.137+.012*squeeze+.004*s.live*sin(s.t*1.52);
 vec2 q=p-vec2(0.,height);
 q.y+=q.x*(.064*sin(.61*s.t+s.phase)+.21*q.x);
 vec2 f=vec2(q.x,q.y/tilt);
 float r=length(f);
 vec2 u=f/max(r,.00001);
 float clock=burn(s,a);
 
 float body=.159+.029*s.high-.064*squeeze-.032*drain;
 float delay=a-.019-1.22*r;
 float wave=eventAt(s,delay,.069,.27);
 float arc=1.44*clock+2.69/(1.+12.*r)+.73*s.phase+.86*smoothstep(-.58,.18,a);
 vec2 arm=spin2(arc)*u;
 vec2 v=spin2(arc*.69)*f;
 vec4 open=dTap(v*7.8+vec2(2.,1.37));
 vec4 cloud=dTap(v*17.12+1.63*open.wy+vec2(.0,-.15*s.t));
 vec4 frost=dTap(v*42.31+cloud.xw+open.yx);
 vec4 mist=dTap(v*103.+1.76*frost.zx);
 vec4 sand=dTap(v*197.+mist.xy+.46*cloud.zx);
 float dustMap=.41*frost.y+.33*mist.w+.26*sand.y;
 float gas=.44*open.w+.26*cloud.g+.174*frost.z+.094*mist.x+.032*sand.g;
 float density=.42*open.y+.34*cloud.z+.16*frost.b+.08*mist.g;
 float radial=r+.024*(gas-.50)+.011*(frost.y-.5);
 float cut=1.-smoothstep(.268,.409,r);
 float coreR=.005+.023*held*weight+.006*squeeze;
 float torus=.024+.047*held+.027*squeeze+.019*drain;
 float radius=radial-torus;
 float edge=lobe(radius,.008+.003*prime);
 float bed=lobe(radial-body*.59,body*.53);
 float outside=smoothstep(coreR*.42,coreR+.009,r);
 float band=lobe(arm.y-.28*arm.x+.23*(cloud.y-.51),.257);
 float spiral=band*(.43+.79*density)+.43*lobe(arm.x-.13,.11);
 float curve=radial*67.+1.39*arm.y+1.12*(cloud.y-.53)+.068*s.t;
 float silk=.57*lobe(sin(curve),.216)+.19*lobe(sin(curve*1.97),.116);
 float beam=lobe(.067*arm.y+.11*(density-.5)-.44*radius,.014);
 float feeding=.18+1.12*held+.79*pulse+.25*wave+.36*s.live;
 float heat=(.15+.46*gas+.51*spiral+.37*silk)*bed;
 float lane=lobe(sin(curve-.45*mist.x+.17*sand.y),.121);
 float thread=lobe(gas+.24*arm.y+.026*(dustMap-.5)-.53,.021);
 float clump=smoothstep(.34,.71,dustMap);
 float starDust=.47*thread+.31*motes(v*87.,1.19,.21,s.t)+.31*lane+.33*clump;
 float eddy=lobe(sin(100.*r+arm.x*3.+2.7*(gas-.5)+.86*(mist.y-.5)),.115);

 float filigree=lobe(gas+.096*arm.y-.532,.028);
 float wind=(.13+.44*spiral+.37*silk+.13*frost.g)*bed;
 vec3 ring=s.body*(.27+heat)*heat;
 ring+=s.glow*(wind*.57+beam*.32+filigree*wind*.56);
 ring+=s.white*(.52*edge+.79*silk*spiral*bed+.35*filigree*beam)*(.16+.75*gas);
 ring+=s.glow*(.15+.82*spiral)*edge;
 ring+=s.glow*wave*(beam*.59+wind*.34);
 ring*=.29+.56*clump;
 ring+=s.glow*(starDust*wind+eddy*.21)*(.36+.79*spiral);
 ring+=s.white*(thread*.97+edge*.74+lane*.47)*bed*(.16+.82*spiral);
 ring+=s.white*(.13+spiral)*starDust*starDust*bed;
 ring*=outside*cut*feeding*weight*.63;
 // Near and far lobes are separated by the compressed luminous core.
 float front=smoothstep(-.005,.007,-q.y);
 float hot=lobe(length(q),coreR+.0025)*held;
 float dust=motes(v*42.,1.37,.58,s.t)*(.13+heat)*cut;
 vec3 c=sky+s.body*dotGlow(q,vec2(.21,.116))*(.19+.41*held+.25*pulse)*(.31+gas);
 c+=s.white*dust*(.29+held)*(.51+.61*s.high);
 c+=ring*(1.-front);
 c+=s.glow*dotGlow(q,vec2(.095,.036))*(.24*held+.57*pulse);
 // Concentration is visible in the core size and the amount of the
 // dark equator exposed underneath it. No uniformly bright fuzzy blob.
 float lamp=length(q)/max(.002,coreR);
 vec2 disk=q/max(.002,coreR);
 float collared=1.-smoothstep(.42,.99,lamp);
 float grain=.61*cloud.g+.23*frost.x+.16*mist.z;
 float relief=.29*grain+.113*frost.w+.09*mist.y+.031*sand.z;
 float rim=lobe(lamp+.74*(relief-.23)-.956,.119);
 rim*=smoothstep(.09,.89,.76*disk.x-.51*disk.y+.51*(frost.y-.5));
 float pearly=lobe(disk.y-.076*disk.x+.096,.097)*lobe(disk.x,1.16);
 vec3 plasma=s.body*(.41+1.08*relief)+s.glow*(.137+1.08*grain);
 plasma+=s.white*(rim+pearly+1.13*lobe(lamp,.31));
 plasma*=.37+1.37*grain;
 c=mix(c,plasma,collared*smoothstep(.006,.039,held));
 c+=s.white*rim*held*(.23+.74*mist.y)+s.white*hot*hot*.38;
 c+=s.glow*dotGlow(q,vec2(.106,.0027))*.43*held;
 c+=s.white*hot*.26+s.white*glint(q,.023+.009*s.deep)*pulse*1.52;
 c+=ring*front;
 c+=s.glow*dotGlow(q,vec2(.118,.018))*pulse*(.23+.31*cloud.b);
 float outgo=eventAt(s,a-.875*radial,.032,.20)*(.21+.82*outside)*cut;
 c+=(s.white*.27*filigree+s.body*.17+s.glow*.34*silk)*outgo;
 return mix(sky,c,dFall(.243,.33,p.y));
}`,f=`
${n}
`,d=`vec3 transmit(vec2 p,Run s){
 float y=p.y;
 if(y<.084||y>.942)return vec3(0.);
 float side=sign(p.x),x=abs(p.x);
 float channel=.5*uAspect-clamp((.5*uAspect-.192)*.48,.009,.038);
 float foot=.14,top=.892;
 float z=clamp((y-foot)/(top-foot),0.,1.);
 float enter=sqrt(max(.0001,z/.129));
 float exit=sqrt(max(.0001,(1.-z)/.132));
 float start=smoothstep(.0,1.,min(1.,enter));
 float end=smoothstep(.0,1.,min(1.,exit));
 // A quasi-elliptical bend places the two legs inside the portrait gutters.
 float radial=sqrt(max(.0,1.-pow(max(.0,1.-z/.14),2.)));
 radial*=sqrt(max(.0,1.-pow(max(.0,1.-(1.-z)/.141),2.)));
 float axle=channel*radial;
 float u=clamp(z*.655+.171*start+.174*(1.-end),0.,1.);
 float d=x-axle;
 if(abs(d)>.158)return vec3(0.);
 float age=s.send-s.trip*u;
 float surge=eventAt(s,age,.091,.278);
 float tail=eventAt(s,age-.092,.164,.493);
 float late=eventAt(s,age-.283,.118,.577)*s.high;
 float rest=s.live*smoothstep(-.06,.17,age)*(.047+s.high*.116)*(.63+.37*sin(s.t*2.21+side*1.86-7.9*u));
 float force=.67*surge+.38*tail+.21*late+rest;
 if(force<.0004)return vec3(0.);
 float margin=smoothstep(.128,.169,y)*dFall(.855,.913,y);
 float t=s.t;
 float speed=.38*t+.412*smoothstep(-.06,1.24,s.send);
 float shear=.011*sin(14.*u+2.73*side-5.42*speed)+.006*sin(21.*u-3.5*speed+side);
 vec2 v=vec2((d+shear)*21.+side*2.1,(u-speed)*5.91);
 vec4 clouds=dTap(v+vec2(.31,2.1));
 vec4 billow=dTap(v*2.36+1.61*clouds.yz+vec2(.0,.46*speed));
 vec4 curls=dTap(v*6.13+1.23*billow.xz+1.14*clouds.zx);
 float fire=.49*clouds.x+.32*billow.z+.19*curls.y;
 float off=d+shear*radial+.043*(clouds.g-.5)+.019*(billow.g-.5)+.009*(curls.g-.5);
 float width=.007+.009*tail+.008*s.deep+.004*s.high;
 float halo=lobe(d,.071)*(.41+.64*fire);
 float body=lobe(off,width*(.57+.86*fire));
 float edge=lobe(off+.019*(billow.y-.5),.0024+s.pixel);
 float hot=lobe(fire-.508,.082)*body;
 float steam=lobe(fire+.14*curls.g-.621,.032)*lobe(d,.042);
 vec4 vapor=dTap(v*vec2(11.73,7.52)+1.53*curls.zw+billow.yx);
 float grit=motes(vec2(d*31.+3.1*side,(u-speed)*14.),1.38,.39,t);
 vec3 c=s.body*(.42*halo+body*(.45+.46*fire));
 c+=s.glow*(edge*(.68+.61*curls.g)+.44*hot+.56*body*fire);
 c+=s.white*(.51*edge*hot+.31*grit+hot*.18);
 c*=force*(.42+.71*vapor.x);
 c+=s.white*steam*(.19+.82*vapor.y)*force;
 c+=s.glow*edge*force*steam*.61;
 c+=s.white*(.46+.51*billow.x)*lobe(off,.011)*eventAt(s,age,.039,.073);
 return .86*c*margin*(.71+.18*s.deep+.11*s.high);
}`,v=`vec3 returnLight(vec2 p,Run s){
 if(s.high<.5||s.arrive<-.061)return vec3(0.);
 float z=clamp((.896-p.y)/.765,0.,1.);
 float x=abs(p.x);
 float side=sign(p.x);
 float leg=.5*uAspect-clamp((.5*uAspect-.192)*.53,.014,.061);
 float a=s.arrive-.218-.791*z;
 float strikeNow=eventAt(s,a,.182,.512);
 float impact=eventAt(s,a-.17,.127,.83);
 float u=smoothstep(.0,.16,z);
 float d=x-leg*(.03+.97*sqrt(u));
 float bank=smoothstep(.0,.21,z);
 float rate=.46*s.t+.37*smoothstep(.0,1.33,s.arrive);
 float swing=.024*sin(9.*z+side*1.76-2.28*rate)+.018*sin(z*16.3-3.5*rate+side*.32);
 float along=abs(p.x)+swing;
 float offset=d+swing*bank;
 vec2 uv=vec2((along+.27*offset)*11.91+4.53*side,1.38*z-.79*rate);
 vec4 gas=dTap(uv);
 vec4 veil=dTap(uv*vec2(3.47,2.51)+1.42*gas.yw-.48*rate);
 vec4 grain=dTap(uv*vec2(9.2,5.32)+1.36*veil.zw+1.75*gas.zy-rate);
 float incidence=.091+.91*smoothstep(.27,.79,.47*gas.y+.32*veil.z+.21*grain.x);
 float stay=.128+.079*sin(2.09*s.t+side-13.*z+.8*sin(s.t));
 float calm=stay*smoothstep(.21,.83,a);
 float sheen=lobe(offset,.053);
 float strands=lobe(offset+.031*(gas.y-.53)+.019*(veil.z-.5),.006+.01*gas.r);
 float sweep=lobe(offset,.118)*(.41*strikeNow+.46*calm)*(.43+.61*gas.g);
 vec3 c=s.body*sweep;
 c+=s.glow*(.61*sheen+.84*strands)*incidence*(strikeNow+calm);
 float silver=lobe(.72*veil.y+.28*grain.w-.51,.041);
 c+=s.white*.49*sheen*silver*incidence*strikeNow;
 vec2 frost=vec2((p.x+.68*swing)*32.,(p.y+.37*rate)*26.);
 float spark=motes(frost,1.96,.45,s.t*2.28)+.58*motes(frost*1.94+vec2(.0,-2.26*s.t),1.49,.53,s.t);
 c+=s.white*spark*incidence*sheen*(2.46*strikeNow+1.16*impact+1.42*calm);
 c*=smoothstep(.073,.151,p.y)*dFall(.837,.912,p.y)*smoothstep(.01,.11,x);
 if(p.y<.25){
  float r=length(vec2(x-leg,.0)+vec2(.0,(p.y-.134)*2.74));
  float after=eventAt(s,s.arrive-1.02-1.26*r,.147,.41);
  vec4 roll=inkCloud(vec2(13.2*p.x,47.2*p.y-.56*s.t));
  float swell=p.y-.136+.022*(roll.y-.48)+.017*sin(24.*p.x-3.5*s.t);
  float shimmer=after*lobe(swell,.036)*(.24+.82*roll.g);
  float ripple=lobe(swell+.068*(roll.b-.5),.009);
  float wave=lobe(roll.g-.51,.042);
  c+=s.glow*shimmer*(.28+.29*roll.x+.32*ripple);
  c+=s.white*wave*shimmer*.57;
 }
 return c;
}`,p=`
${d}
`,g=`
${v}
`,h=`vec3 exhaust(vec2 p,float age,Run s,float flare){
 float a=age-.063;
 float stretch=1.+.44*smoothstep(-.15,.75,a);
 vec2 u=vec2(p.x*.803,p.y*1.23);
 float r=length(u);
 float at=a-1.69*r;
 float run=burn(s,a);
 vec2 q=u*8.21/stretch;
 vec4 low=dTap(q+vec2(-.37,.11)*run+s.phase);
 vec2 coord=q*2.27+1.18*(low.zw-.5)+vec2(-.28,-.83)*run;
 vec4 mid=dTap(coord);
 vec4 small=dTap(coord*2.37+1.46*mid.yw+vec2(.12,-1.61)*run);
 vec4 micro=dTap(coord*5.08+1.26*small.yw+.97*mid.wz-2.83*run);
 float deep=.47*low.z+.292*mid.x+.151*small.r+.087*micro.y;
 float wisp=.38*low.g+.355*mid.g+.168*small.g+.097*micro.x;
 float path=at+.181*(deep-.5)+.066*(small.g-.5)+.019*(micro.x-.5);
 float blaze=eventAt(s,path,.052,.111);
 float crest=eventAt(s,path-.011,.012,.029);
 float plume=eventAt(s,at-.094,.097,.514)+s.live*(.11+.11*s.high)*(.72+.28*sin(s.t*1.74+s.phase+14.*p.x));
 float shock=eventAt(s,at+.08,.042,.382);
 float slip=lobe(wisp-.47,.033);
 float strand=lobe(deep-.508,.024);
 float gas=smoothstep(.278,.753,deep);
 float fold=slip+.51*strand;
 vec2 rd=u/(r+.009);
 vec4 rays=dTap(rd*6.1+vec2(.13,.41)*run);
 vec4 hair=dTap(rd*25.14+.59*rays.zw+run*.12);
 float light=.56*rays.y+.44*hair.g;
 float heating=.12+.49*light+.21*gas+.43*lobe(light-.62,.109);
 float hot=max(.0,heating)*smoothstep(.009,.057,r);
 float dust=motes(u*41./stretch,1.18,.35,s.t)+.79*motes(u*72./stretch,1.07,.41,s.t);
 vec3 col=s.body*(.14+.39*gas+.16*hot)*shock;
 col+=(s.glow*(.09+.22*fold+.37*hot)+s.body*gas*.29)*plume;
 col+=s.glow*(.21+gas*.46+.69*strand)*blaze;
 col+=s.white*crest*(.18+.92*fold+.46*micro.w);
 col+=mix(s.white,s.glow,.4)*dust*(1.34*plume+.89*shock);
 col+=s.glow*fold*(.17+.54*hot)*plume*(.56+.69*micro.b);
 col+=s.body*flare*gas*hot*.31;
 col+=s.glow*lobe(light-.69,.065)*hot*(.21*plume+.24*shock);
 col+=s.white*slip*crest*(.21+.54*micro.z);
 return col*dFall(.141+.052*s.deep,.247+.05*s.deep,r)*(.74+.26*s.deep);
}`,u=`vec3 auroral(vec2 p,float age,Run s,float fan){
 float z=p.y;
 float x=p.x;
 float t=s.t;
 float height=smoothstep(-.032,.02,z);
 float flare=.63+.38*fan;
 float depth=max(.0,z);
 float shear=.022*sin(12.3*x-.68*t+s.phase)+.013*cos(32.*x+.71*t);
 float fold=1./(1.+4.13*depth*flare);
 float longX=(x+shear-.213*z)*fold;
 float run=burn(s,age);
 vec2 q=vec2(longX*13.6+.59*run,depth*3.16-run*1.27);
 vec4 layer=dTap(q);
 vec4 fil=dTap(q*vec2(4.38,1.31)+1.79*layer.xy-.73*run);
 vec4 g=dTap(q*vec2(13.2,3.38)+2.34*layer.zy+.78*fil.yx);
 vec4 flute=dTap(q*vec2(29.,3.27)+.74*fil.zx+1.37*layer.yz);
 float shaft=.412*layer.y+.295*fil.w+.182*g.r+.111*flute.x;
 float base=z-.016-.016*sin(26.*longX-1.57*t)-.033*(layer.g-.51);
 float lip=lobe(base,.0029+.0017*fil.y);
 float ribbon=exp2(-max(base,0.)*12.82)*smoothstep(-.018,.006,base);
 float range=lobe(longX,.152+.29*depth);
 float light=eventAt(s,age-.153-1.83*depth,.146,.62);
 float energy=(.86*light+.47*fan+.27*s.live*smoothstep(-.05,.64,age))*range;
 float ray=smoothstep(.34,.84,shaft);
 float split=lobe(shaft-.683,.071);
 vec3 c=s.body*(.26+.66*ray)*ribbon;
 c+=s.glow*(.42*lip+.86*ray+.47*split+.44*g.x*fil.z)*ribbon;
 c+=mix(s.glow,s.white,.53)*lip*(.29+.58*fil.g);
 c+=s.white*split*ray*.67*ribbon;
 c+=s.glow*ribbon*flute.y*lobe(g.x-.48,.207)*.43;
 c+=s.glow*motes(q*vec2(3.1,6.),1.64,.45,t)*s.high*.94;
 return c*energy*height;
}`,y=`vec3 receive(vec2 p,vec3 back,Run s){
 if(p.y<.668)return back;
 float t=s.t,x=p.x;
 float a=s.arrive;
 float impact=eventAt(s,a,.129,.41);
 float wake=eventAt(s,a-.241,.16,.85);
 float open=eventAt(s,a-.168,.241,.87)+s.live*(.17+.27*s.high);
 float load=eventAt(s,a+.026,.29,.352);
 float still=.69+.17*sin(1.043*t+6.*x+s.phase)+.14*cos(.947*t-11.7*x);
 float curve=.873+.006*open-.72*x*x;
 float r=p.y-curve;
 float l=abs(x);
 vec2 q=vec2(x,r);
 float arrival=a+.64*l;
 float entry=eventAt(s,arrival,.103,.371);
 float survive=s.live*smoothstep(-.1,.71,a)*(.26+.49*s.high);
 float fan=.76*wake+survive*still;
 float pass=s.med;
 vec4 grain=inkCloud(q*vec2(14.,31.)+vec2(-.18,.41)*t);
 float wide=lobe(l,.172);
 float air=lobe(r,.108)*(.37+.67*grain.w);
 vec3 c=back+s.body*air*wide*(.042+.53*load+.39*fan);
 if(pass>.5)c+=auroral(q,a,s,fan);
 else c+=exhaust(q,a,s,fan);
 // Both contacts send one wave toward the centre. Its thickness
 // falls as it concentrates, leaving a substantially darker throat.
 float fire=eventAt(s,a-.089+1.19*l,.081,.211);
 float run=burn(s,a);
 vec2 path=vec2(l*19.+.62*run,r*57.-.79*run);
 vec4 ice=dTap(path+1.478*grain.wz);
 vec4 lace=dTap(path*2.81+1.52*ice.zx+grain.xz);
 float bend=r+.023*(grain.x-.5)+.012*(ice.y-.5)+.005*(lace.w-.5);
 float spot=lobe(bend,.013+.023*fire)*(.26+.84*grain.y);
 float rim=lobe(bend+.012*(lace.y-.51),.0014+s.pixel);
 float edge=lobe(.56*ice.y+.29*lace.y+.15*grain.y-.512,.053);
 float activeHeat=.71*entry+.57*fire+.27*fan;
 c+=s.body*air*activeHeat*.42;
 c+=s.glow*spot*activeHeat*(.24+.61*edge+.81*rim);
 c+=s.white*rim*fire*(.16+.84*ice.y);
 c+=s.glow*dotGlow(q,vec2(.036,.023))*impact;
 c+=s.white*glint(q,.029)*impact*1.32;
 c+=s.white*motes(vec2(x,r-.071*t)*29.,1.24,.5,t)*air*(.26*fan+.35*wake);
 if(pass>.5) c=pupil(c,q,load,fan,s);
 return mix(back,c,smoothstep(.668,.791,p.y));
}`,m=`
${h}
`,b=`vec2 doubleAngle(vec2 v){ return vec2(v.x*v.x-v.y*v.y,2.*v.x*v.y); }
vec3 pupil(vec3 c,vec2 point,float focus,float opened,Run s){
 float t=s.t;
 float rise=smoothstep(-.48,.21,s.arrive);
 float span=.039+.011*s.deep+.008*s.high;
 float opening=.73+.198*rise+.093*opened;
 vec2 p=point;
 p.y-=.017+.006*rise+.0034*sin(1.29*t)*s.live;
 float turn=.118*cos(.69*t+s.phase)+.19*(1.-rise)-.096*focus;
 mat2 spin=spin2(turn);
 vec2 q=spin*p/(span*vec2(1.03,opening));
 float r=length(q);
 if(r>1.98)return c;
 float aa=.66*s.pixel/span;
 vec2 ring=q/max(.00001,r);
 float k=sin(.87*t+.36*s.phase);
 float place=dot(ring,vec2(.82,-.54));
 vec2 angle4=doubleAngle(doubleAngle(ring));
 vec2 angle8=doubleAngle(angle4);
 vec2 angle16=doubleAngle(angle8);
 float ridge=angle16.x*.5+.5;
 float cutout=smoothstep(.24,.91,ridge);
 float thin=lobe(r-1.037,.045);
 float bevel=clamp((r-1.146-.008*angle8.x)/.159,-1.,1.);
 float cut=sqrt(max(.00001,1.-bevel*bevel));
 float groove=lobe(bevel-.018,.48);
 float bright=dot(vec3(ring*bevel,cut),vec3(.64,-.45,.625))+.103*k+.31*groove*angle16.y;
 float jewelry=lobe(bright-.45,.092)+.74*lobe(bright+.291,.118);
 float notch=lobe(bevel+.59,.14)+.72*lobe(bevel-.83,.117);
 vec4 brushing=dTap(ring*76.+vec2(35.,12.)*bevel);
 vec3 alloy=vec3(.124,.058,.047)*(.34+.38*cut);
 alloy+=vec3(.95,.56,.164)*(.33*cut+.59*brushing.g)*(.33+.86*jewelry);
 alloy+=vec3(1.11,.91,.67)*(.94*jewelry+.54*notch)*(.28+.34*cut);
 alloy*=1.-.76*groove*(.34+.66*cutout);
 alloy+=vec3(1.05,.84,.54)*groove*lobe(angle16.y-.511,.22)*(.57+.43*brushing.y);
 alloy*=.847+.19*ring.y;
 alloy+=s.glow*focus*(.27+.88*thin);
 float outline=r-.009*angle8.x;
 float mount=1.-smoothstep(1.29-aa,1.296+aa,outline);
 float stage=smoothstep(.09,.56,s.t);
 vec3 scene=mix(c,alloy,mount*stage);
 if(r<1.+aa){
   float z=sqrt(max(.0001,1.-r*r));
   vec3 n=normalize(vec3(q,.78*z));
   vec3 eye=normalize(vec3(.083*sin(t*.63),-.024*k,-1.));
   vec3 internal=refract(eye,n,.641);
   vec3 exitN=2.*dot(n,internal)*internal-n;
   vec3 v=refract(internal,exitN,1.56);
   vec3 rr=reflect(eye,n);
   vec2 uv=v.xy;
   uv=spin2(.18*t+.49*s.phase)*uv;
   vec4 velvet=inkCloud(uv*2.12+vec2(.26,-.119)*t);
   vec4 ink=dTap(uv*8.72+1.22*velvet.xz+.21*t);
   float turnIn=.57*velvet.x+.43*ink.z;
   float ray=lobe(v.y+.184*v.x-.43*(velvet.b-.5),.112);
   float prong=dot(angle8,vec2(cos(.4*t),sin(.4*t)));
   float cutLine=lobe(prong-.61,.152)*smoothstep(.09,.81,r);
   float facet=dot(angle4,vec2(.69,.58));
   float fanlight=smoothstep(-.17,.76,facet+.38*prong+.49*k);
   float interior=lobe(r+.111*prong-.69,.169);
   float flux=lobe(turnIn+.114*prong-.51,.061);
   float sweep=lobe(v.y-.09-.51*v.x-.49*k,.103);
   float cairn=lobe(v.y+.29*v.x+.51+.13*sin(.82*t),.24);
   float hair=lobe(turnIn+.22*v.y-.57,.043);
   vec3 crystal=s.air*(.69+.67*velvet.b);
   crystal+=s.body*(.16+.37*ray+.39*hair+.52*turnIn*turnIn);
   crystal+=s.glow*(.12*ink.w+.63*sweep+.71*cairn+.49*ray*hair)*(.42+.62*turnIn);
   crystal*=.213+.49*smoothstep(.04,.83,abs(v.y-.22)+.48*turnIn);
   crystal+=s.body*interior*(.27+.53*fanlight+.39*flux);
   crystal+=s.glow*(.16*interior+.68*cutLine+.34*flux)*fanlight*r;
   crystal+=s.white*cutLine*interior*(.36+.64*ink.g);
   crystal+=s.glow*lobe(q.y-.38*q.x+.57*k,.133)*flux*.57;
   crystal+=s.white*lobe(q.y-.47*q.x+.51*k,.027)*(.11+.52*turnIn)*fanlight;
   crystal+=s.glow*lobe(r-.82,.121)*(.32+.53*ink.y)*(.65-.57*q.y);
   float rim=lobe(z-.39,.071)*(.67-.41*ring.x);
   float flicker=lobe(rr.y+.43*rr.x-.38-.27*k,.163);
   float band=lobe(rr.y-.46*rr.x-.61,.074);
   float flag=smoothstep(.1,.7,rr.y-.68*rr.x);
   vec3 reflection=s.white*(.69*flicker+.23*band)*(.14+.64*flag);
   reflection+=s.glow*rim*.49;
   reflection+=s.white*dotGlow(rr.xy-vec2(-.51,.72),vec2(.18,.117))*1.14;
   float pin=dotGlow(v.xy,vec2(.104,.041));
   float well=lobe(length(v.xy),.35);
   float conduction=focus+.35*opened;
   crystal+=s.white*pin*(.36+1.09*conduction)+s.glow*ray*well*conduction;
   crystal+=s.glow*well*focus*.62;
   crystal+=s.glow*dotGlow(q,vec2(.28,.36))*(.37+.24*k+.19*opened);
   crystal+=s.white*glint(q,.176)*(.34+.97*focus+.33*opened);
   crystal+=s.white*flux*cutLine*focus;
   crystal+=reflection;
   scene=mix(scene,crystal,dFall(.975-aa,.991+aa,r)*stage);
 }
 float flash=lobe(r-1.31,.109)*(.45+.39*place)*(.18+.43*opened);
 scene+=s.glow*flash*stage;
 scene+=s.white*glint(q-vec2(-.79,.919),.174)*(.29+.51*focus+.44*opened)*stage;
 scene+=s.white*glint(q-vec2(.72,-.99),.121)*(.27+.74*opened)*stage;
 return mix(c,scene,dFall(1.38,1.98,r));
}`,w=`
${b}
`,x=`
${u}
${y}
`,R=`
${l}
${c}
${f}
${p}
${g}
${m}
${w}
${x}
vec3 renderScene(vec2 uv){
 Run s=readRun(max(.0001,fwidth(uv.y)));
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 float t=s.t;
 float pulse=eventAt(s,s.send,.24,.82);
 float ember=eventAt(s,s.arrive,.194,1.03);
 vec4 fog=inkCloud(p*vec2(6.1,5.7)+vec2(.128,-.383)*t);
 vec3 c=s.air*(.21+.76*fog.x*fog.w);
 c+=s.body*fog.z*fog.w*(.048+.23*pulse+.21*ember);
 c=wellAt(p,c,s);
 // The existing mechanical receiver closes after discharge, never before.
 if(uB==32. && p.y<.3){
   float lock=smoothstep(.024,.31,s.send);
   float settle=eventAt(s,s.send-.306,.082,.43);
   vec2 q=vec2(abs(p.x)-.159-.039*(1.-lock),p.y-.127);
   float edge=max(abs(q.x)-.033,abs(q.y)-.026+.051*sin(q.x*8.));
   edge=max(edge,.012-length(q));
   float bolt=length(q);
   c+=s.glow*lobe(bolt-.007,.002)*(.46+settle);
   float ramp=.2+.64*lobe(q.x-.009,.005)+.27*lobe(q.x+.019,.002);
   vec3 steel=mix(vec3(.44,.49,.61),s.glow,.27+.43*settle)*ramp;
   c=mix(c,steel,dFall(-.001,.001,edge));
   c+=s.glow*lobe(edge+.005,.0013)*(.21+settle);
 }
 c+=transmit(p,s);
 c+=returnLight(p,s);
 c=receive(p,c,s);
 c+=drift(p,vec2(-.013,.071),t,mix(s.glow,s.white,.54),(.016+.32*s.live+.38*ember)*(.23+.94*fog.r));
 return c;
}
`;export{R as reserve};
