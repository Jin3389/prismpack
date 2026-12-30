import{p as o}from"./clock-psd10G6V.js";import"./particles-DPyuo4lO.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const l=`
  ${o}
`,c=`  const vec3 ember=vec3(1.28,.116,.014);
  const vec3 forge=vec3(1.18,.527,.074);
  const vec3 cold=vec3(.123,.441,1.32);
  const vec3 plasma=vec3(.472,.891,1.52);
  const vec3 white=vec3(1.36,1.15,1.13);
  const vec3 violet=vec3(.41,.103,.83);

`,i=`  struct Charge {
    float t;float full;float high;float gain;float epoch;float hit;
    float age;float snap;float heat;float veil;
  };
  Charge charge(Spell s){
    Charge c;
    c.t=s.t;c.full=s.full;c.high=s.high;
    float clock=s.t+1.49;
    c.epoch=floor(clock/5.87);
    c.age=mod(clock,5.87)-1.49;
    c.gain=c.epoch<.5?1.:s.full*(.363+.173*s.high);
    c.hit=.91+.32*c.full;
    float phase=c.age-c.hit;
    float discharge=strike(phase,.034,.178)+.61*strike(phase-.191,.027,.093)*s.high;
    c.snap=c.gain*discharge;
    c.heat=c.gain*strike(phase-.133,.324,1.84);
    c.veil=c.gain*strike(phase-.086,.46,.841);
    return c;
  }
`,s=`  // The chipped edge of a conductor. Sample at fixed coordinates and
  // taper the displacement to zero at both contacts.
  float burr(float u,float seed){
    // Piecewise linear leaders turn at a few junctions. Fine details
    // are much smaller than the bright channel, even on short screens.
    vec2 q=vec2(u*13.47,seed);
    vec4 v=texture2D(uNoise,q/256.),n=texture2D(uNoise,q*3.73/256.);
    vec4 m=texture2D(uNoise,q*12.91/256.);
    return .062*(v.y-.5)+.016*(n.g-.5)+.0048*(m.b-.5);
  }
  vec3 arc(float x,vec3 gas,float pulse,float live,float heat,float strand){
    float r=x*strand;
    float throat=dLobe(r*639.);
    float edge=dSoft(r*277.);
    float haze=dLobe(r*78.);
    vec3 c=(white*throat*1.94+gas*(edge*.78+haze*.19))*pulse;
    c+=gas*live*(throat+edge*.68+haze*.148);
    c+=(ember*(.53*edge+.084*haze)+forge*.61*throat)*heat;
    return c;
  }
`,r=`  // A broad, shallow basin in the lower quarter of the viewport.
  // Differential lighting on the crags catches each strike from below.
  vec3 crucible(vec2 p,Charge c){
    float t=c.t;
    float x=p.x, y=p.y;
    float d=abs(x);
    vec2 uv=vec2(x*1.42,y+.37*d+.019*sin(35.*x));
    vec4 a=dTap(uv*9.18);
    vec4 b=dTap(uv*18.14+(a.zw-.5)*1.36);
    vec4 chip=dTap(uv*47.8+.98*b.zw);
    vec4 mica=dTap(uv*134.+chip.xy*1.41);
    vec4 grit=dTap(uv*289.+mica.zy*1.35);
    float surface=.49*a.r+.263*b.b+.147*chip.r+.068*mica.b+.032*grit.x;
    float fault=surface-.474+.041*sin(x*15.);
    float fissure=dLobe(fault*37.);
    float seam=dLobe(fault*98.);
    float level=y-.184-.15*d-(surface-.5)*.106;
    float cover=dFall(-.011,.014,level);
    float signal=strike(c.age-.277-2.1*d,.19,.82)*c.gain;
    float wave=strike(c.age-c.hit-.096-.95*abs(level),.105,.441)*c.gain;
    float contact=dLobe((y-.184)*16.);
    vec4 magma=inkCloud(uv*vec2(14.,7.)-vec2(.04,.64)*t);
    float fire=.31+.269*sin(3.11*t+11.*x+6.97*magma.x);
    float vein=smoothstep(.32,.67,.51*chip.z+.49*b.r-.153*abs(sin(17.*x)));
    float lith=surface*.488+.32*mica.z+.19*grit.x;
    vec3 base=mix(vec3(.034,.016,.046),vec3(.082,.108,.167),lith*lith);
    float incision=dLobe((fault-.068)*28.);
    base*=.32+1.31*smoothstep(.328,.76,lith);
    base+=plasma*incision*grit.r*grit.g*(.193+.38*c.snap);
    base+=cold*dLobe((level+.019)*47.)*(.36+.46*signal)*mica.b;
    float energy=(.11+.38*fire+.803*signal+.72*c.heat+wave)*(.357+1.04*vein);
    vec3 coals=mix(ember,forge,magma.g*.47+.39*wave);
    base+=energy*(coals*(.089+fissure*.89+dLobe(fault*12.)*.23)+white*seam*.32)*(.14+.86*contact);
    float core=dLobe((y-.191)*28.)*dLobe(x*12.);
    vec3 light=forge*core*(.17+signal+.38*wave);
    float root=dLobe((y-.185-.189*d+.038*(chip.g-.5)+.013*(mica.z-.5))*189.);
    light+=root*mix(ember,forge,chip.b)*(.125+.91*magma.y)*(.41+wave*1.72+signal);
    vec2 flow=vec2(x*1.1-.04*sin(11.*y-1.28*t),y-.078*t-.22*smoothstep(.16,.93,t));
    float sparks=motes(flow*24.,1.91,.54,t*2.4);
    light+=forge*sparks*(.41+wave+signal)*dLobe((y-.24)*9.);
    if(c.high>.5){
      // The full return strikes the bed. Steam and hot grains leave
      // the conductive seam in the direction of decreasing pressure.
      float delay=c.age-c.hit-.057;
      float front=strike(delay-.23-.87*d,.224,.768)*c.gain;
      float toss=clamp(delay,.0,1.);
      vec2 local=vec2(x/(1.+toss*2.6),level-toss*(.53-.86*toss));
      float spark=motes(local*vec2(84.,54.),1.89,.424,t);
      light+=mix(forge,white,mica.b)*spark*front*(.73+1.09*chip.r)*dLobe(local.y*11.);
      float z=level+.062-.021*chip.y;
      float ridge=dLobe(z*25.)+dLobe((z+.03)*19.)*vein;
      float melt=dLobe((fault-.019)*18.)*(.19+1.07*mica.g);
      float distanceToArc=abs(.76*x)+.083*surface;
      float line=strike(delay-.066-1.7*distanceToArc,.111,.291)*c.gain;
      light+=mix(ember,forge,chip.g)*ridge*front*(.066+.543*melt);
      light+=white*line*ridge*melt*(.15+.68*grit.g);
      light+=plasma*line*incision*dLobe((z+.027)*13.)*(.19+.73*chip.g);
      vec2 shard=vec2(x*43.,y*37.-3.77*t);
      float eject=motes(shard,2.7,.471,t*3.7);
      float scorch=dLobe((level-.018)*18.);
      light+=mix(ember,white,chip.r)*scorch*eject*(.28+1.87*signal+2.72*wave);
      light+=forge*scorch*(.21+.81*wave)*vein*mica.g*grit.b;
    }
    return (base*cover+light)*smoothstep(.012,.149,y)*dFall(.329,.426,y);
  }
`,f=`  vec3 storm(vec2 p,Charge c){
    float t=c.t;
    vec2 v=vec2(p.x,p.y-.891);
    float radius=length(v);
    float along=abs(p.x);
    vec2 wind=vec2(along+.013*t,p.y-.034*t);
    vec4 bank=inkCloud(wind*vec2(6.1,9.71)+sign(p.x)*smoothstep(.0,.091,along)*.49);
    vec4 n=inkCloud(p*17.+1.21*bank.gb+vec2(.07,-.133)*t);
    vec4 lace=dTap(p*66.+1.67*n.xy+bank.xy);
    float gas=.58*bank.r+.31*n.g+.11*lace.b;
    float cloud=smoothstep(.42,.667,gas);
    float halo=dLobe(radius*7.54);
    float rim=dLobe((gas-.49)*14.);
    float swell=strike(c.age-.72,.421,.614)*c.gain;
    float depth=dLobe((p.y-.847)*5.);
    vec3 sky=mix(vec3(.052,.112,.231),vec3(.022,.009,.062),cloud);
    vec3 cinder=mix(violet,plasma,n.b);
    sky+=cold*rim*(.26+.21*c.veil)*(.23+lace.g);
    sky+=cinder*halo*(.119+.21*rim+.46*swell+.38*c.veil);
    sky+=plasma*halo*(.15+.61*c.snap)*(.31+gas);
    sky+=ember*dLobe((v.y-.449*along+.084)*17.)*(.357+.54*c.heat)*rim*n.r;
    return sky*depth*(.17+.116*c.full+.053*c.high);
  }
`,n=`  // A pair of rising leaders. Pressure is injected at the bed, not the
  // screen edge. Curvature is constrained by the exposed side of the card.
  float path(float h,float side){
    float foot=1.-dLobe(h*11.17);
    float neck=dLobe((1.-h)*11.64);
    float flank=uAspect*min(.461,.50-uCard.x+.062);
    float trunk=flank*foot*(1.-neck);
    float jitter=burr(h,side*24.41+7.81);
    float hold=smoothstep(.0,.041,h)*dFall(.944,1.,h);
    return trunk+hold*jitter*(.681+.419*neck)+.012*sin(16.*h+side)*hold;
  }
  vec3 leader(vec2 p,Charge c,float side){
    float y=p.y;
    float h=(y-.185)/.706;
    if(h<-.082||h>1.092||p.x*side<-.038)return vec3(.0);
    float x=p.x*side;
    // Reparameterise the two near-horizontal stretches by distance
    // from the contact, so their fine structure turns with the path.
    float tip=smoothstep(.732,.955,h);
    float foot=dFall(.031,.27,h);
    float ends=foot+tip;
    float shift=burr(x*1.64,side*7.34+51.5)*smoothstep(.0,.048,x);
    float u=sat(h+ends*shift*1.24);
    float trunk=path(u,side);
    float k=.54+.46*smoothstep(.012,.18,min(u,1.-u));
    float d=(x-trunk)*k;
    float detail=smoothstep(.01,.266,x);
    float fog=dot(dTap(vec2(41.*x,38.*y)),vec4(.23,.46,.21,.10));
    float afterglow=1.-.78*smoothstep(.212,.82,fog);
    float lock=smoothstep(-.011,.017,h+ends*shift*1.24)*dFall(.983,1.013,h+ends*shift*1.24);
    float launch=.189+(side+1.)*.089*c.full;
    float time=launch+(.465+.227*c.full)*u;
    float age=c.age-time;
    float live=.62*strike(age,.041,.197);
    float snap=strike(age-.044,.022,.146);
    float ret=c.age-c.hit-.062*(1.-u);
    float back=strike(ret,.039,.179)+c.high*.67*strike(ret-.177,.047,.129);
    float heat=strike(age-.207,.214,1.057)+.68*strike(ret-.185,.136,1.423);
    float glow=.279+.19*sin(2.16*c.t+14.*u+side);
    float armed=smoothstep(time-.091,time+.018,c.t);
    float ignition=(snap+.983*back)*c.gain;
    float sustain=(.066+glow)*c.full*armed*afterglow;
    vec3 gas=mix(cold,plasma,.37+.34*side);
    vec3 col=arc(d,gas,ignition,(live+.167*back)*c.gain,sustain+c.gain*heat*afterglow,1.04);
    float density=.019*armed+.437*ignition+.16*heat*c.gain;
    col+=gas*dSoft(28.*d)*density*(.22+.51*c.full);
    if(c.full>.5){
      float curl=smoothstep(.011,.15,u)*dFall(.86,.994,u);
      float alt=d+curl*(.027*sin(u*11.+side)+.47*burr(u,12.41+side))+.037*(fog-.5)*ends;
      col+=arc(alt,ember,.369*ignition,sustain*.15,heat*c.gain*.337+.48*sustain,1.31);
    }
    if(c.high>.5&&u>.31&&u<.982){
      float b=u-.681;
      float fork=x-path(.681,side)+b*.306-.76*burr(b,6.11+side)*smoothstep(.0,.031,b);
      float hot=ignition*smoothstep(.0,.012,b)*dFall(.141,.292,b);
      col+=arc(fork,plasma,.552*hot,.381*hot,.0,1.31);
    }
    if(c.high>.5){
      float slag=dLobe((d+.058*(fog-.5))*32.);
      vec4 mica=dTap(vec2(x*143.,y*157.)+1.68*fog);
      float chip=smoothstep(.41,.889,mica.z*.42+mica.r*.58);
      float linger=.43*sustain+.414*c.gain*heat;
      col+=slag*chip*detail*mix(ember,plasma,ignition)*(.21+mica.b)*(linger+1.74*ignition);
    }
    return col*lock;
  }
`,h=`  // The closing gap lights the entire branch at once, with only a
  // few hundredths of a second between pilot discharge and white core.
  vec3 branches(vec2 p,Charge c,float side){
    float x=side*p.x;
    if(x<.0)return vec3(.0);
    float d=x/uAspect;
    float span=smoothstep(.0,.036,d);
    float forkSeed=26.73+side*4.61;
    float origin=.891;
    float height=origin+.065*sin(d*6.71)-.114*d+.056*side*d;
    float ridge=height+burr(d,forkSeed)*span;
    float gap=p.y-ridge;
    float time=c.age-c.hit;
    float echo=strike(time-.196-.048*d,.034,.118)*c.high;
    float bolt=strike(time-.067*d,.04,.157);
    float front=strike(time+.073-.138*d,.058,.138);
    float after=strike(time-.194-1.09*d,.401,1.37);
    float ready=smoothstep(c.hit-.136,c.hit+.139,c.t);
    float breath=ready*c.full*(.31+.19*sin(c.t*2.71-21.*d+side));
    vec4 crag=dTap(vec2(27.4*d+side,44.6*p.y));
    float carry=(c.gain*after+.7*breath)*(.144+1.18*crag.y*crag.x);
    float power=c.gain*(bolt+echo);
    vec3 tint=side>.0?plasma:cold;
    vec3 col=arc(gap,tint,power,c.gain*front+.17*breath,carry,1.);
    float halo=dLobe(gap*33.);
    col+=tint*halo*(power*.206+front*.131*c.gain+.063*breath);
    if(c.high>.5){
      // Pulse along the fused, still-hot rail in the quiet interval.
      float leak=c.age-3.18-.31*side-.571*d;
      float flicker=strike(leak,.113,.271);
      vec4 crystal=dTap(vec2(131.*d,131.*gap)+crag.xz);
      float patchLight=smoothstep(.451,.836,.58*crystal.w+.42*crag.b);
      float branchHeat=dLobe((gap+.036*(crag.y-.5))*39.);
      col+=mix(ember,plasma,flicker)*branchHeat*patchLight*(.91*carry+.54*flicker+.45*power);
      col+=arc(gap,plasma,.31*flicker,.291*flicker,.0,1.16);
    }
    if(c.full>.5){
      for(int i=0;i<4;i++){
        float k=float(i);
        float seed=forkSeed+4.19*k;
        float j=.046+k*.107+.019*side+.016*sin(2.13*k+side);
        float start=origin+.065*sin(j*6.71)-.114*j+.056*side*j+burr(j,forkSeed)*smoothstep(.0,.036,j);
        float u=d-j;
        if(u<.0||u>.274)continue;
        float direction=(mod(k,2.)==.0?1.:-1.)*(.86+.39*sin(k*4.1+side*2.5));
        float delta=p.y-start-u*(direction*.647-.11*side);
        float reach=smoothstep(.0,.027,u);
        delta-=burr(u,seed)*reach;
        float fork=smoothstep(.0,.01,u)*dFall(.086,.268,u);
        col+=arc(delta,tint,.543*power,.332*c.gain*front+.039*breath,.41*carry,1.23)*fork;
        if(c.high>.5){
          float twig=u-.043;
          float branch=delta+twig*direction*.907-.63*burr(twig,seed+c.epoch+2.24)*smoothstep(.0,.029,twig);
          float visible=smoothstep(.0,.019,twig)*dFall(.068,.155,twig);
          col+=arc(branch,violet,.338*power,.19*c.gain*front,.0,1.42)*visible;
        }
      }
    }
    return col*span;
  }
`,d=`  vec3 nexus(vec2 p,Charge c){
    vec2 axis=p-vec2(.0,.891);
    float r=length(axis);
    float t=c.t;
    float live=smoothstep(.547,1.24,t);
    float breakage=c.age-c.hit;
    float inhale=strike(breakage+.113,.548,.121)*c.gain;
    float focus=.344+.112*sin(3.74*t)+.076*sin(t*5.71);
    float power=.019+.015*c.full+.018*c.high;
    float puff=power*(.76+.46*focus-.219*inhale+.408*c.snap+.59*c.veil);
    vec2 q=axis/max(.001,puff);
    float radius=length(q);
    vec2 p0=q*vec2(1.,1.12);
    vec2 dir=p0/max(.06,length(p0));
    float angle=.531*t-.667*radius+.37*inhale;
    vec2 swirl=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p0;
    vec4 a=dTap(1.64*swirl+vec2(-.157*t,.28*t));
    vec4 f=dTap(4.11*swirl+1.27*a.bg+vec2(-.41*t,-.34*t));
    vec4 n=dTap(swirl*11.7+1.32*f.yw);
    vec4 fine=dTap(31.*swirl+1.69*n.xy);
    float feather=.51*a.b+.28*f.g+.14*n.z+.07*fine.r;
    float edge=length(p0)-.89-.107*dir.x-.23*dir.x*dir.y;
    float gas=edge-(feather-.5)*.894;
    float flame=dLobe(gas*5.1)*(.23+1.18*f.g);
    float crack=dLobe((gas-.082)*24.)*(.27+.94*n.b);
    float hot=live*(.69+.393*focus)+.71*inhale+1.21*c.snap+.64*c.heat;
    vec3 ion=mix(cold,plasma,.27+.7*n.b);
    float curl=dLobe((feather-.566)*21.);
    float dust=smoothstep(.406,.752,.427*n.y+.294*f.b+.279*fine.z);
    float outline=dLobe((gas-.22)*2.61);
    vec3 col=ion*flame*(.246+1.03*curl)*hot;
    col+=mix(ion,white,feather)*hot*(.78*crack+.47*outline*dust);
    col+=ion*outline*(.23*live+.53*c.snap+.53*inhale);
    col+=mix(ember,forge,feather)*hot*dLobe((gas+.18)*10.)*(.16+.67*dust);
    float throat=dLobe(length(q)*2.62);
    float crystal=dLobe((gas+.46)*5.6)*curl;
    col+=mix(ember,forge,fine.z)*crystal*(.186+.489*dust)*hot;
    col+=mix(ember,violet,n.z)*throat*hot*(.08+.52*curl);
    col+=mix(plasma,white,c.snap)*throat*hot*(.31+c.snap+.627*inhale);
    col+=mix(plasma,white,.64)*dLobe(axis.y*399.)*dLobe(axis.x*15.)*(.173+.524*c.snap)*hot;
    float vapor=motes(p*38.+vec2(.0,-2.23*t),1.41,.62,t*1.87);
    return col+plasma*vapor*(.221+hot)*dLobe(r*7.);
  }
`,g=`  vec3 renderScene(vec2 uv){
    Spell s=readSpell(5.87);
    Charge c=charge(s);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec3 col=vec3(.021,.009,.034);
    
    if(p.y>.472)col+=storm(p,c)*smoothstep(.472,.654,p.y);
    if(p.y<.426)col+=crucible(p,c);
    if(p.y<.397||p.y>.619||abs(uv.x-.5)>.217){
      col+=leader(p,c,1.)+leader(p,c,-1.);
    }
    if(p.y>.598){
      col+=(branches(p,c,1.)+branches(p,c,-1.))*smoothstep(.598,.731,p.y);
      float hole=dLobe(length(p-vec2(.0,.891))*18.);
      col*=1.-.949*hole*smoothstep(.67,1.13,c.t);
      col+=nexus(p,c)*smoothstep(.665,.809,p.y);
    }
    return col;
  }
`,t={medium:l,ionPalette:c,chargeCycle:i,channelProfile:s,conductorBed:r,stormDeck:f,leaderPath:n,returnStroke:h,arcContact:d,composeDischarge:g};function p(a={}){return Object.keys(t).map(e=>a[e]??t[e]).join("")}const k=p();export{k as conduit};
