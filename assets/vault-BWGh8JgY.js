import{r as e}from"./optics-3n-PN87n.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const l=`
  const float pitch=.402;
  const vec3 eyeV=vec3(0.,-.91563,pitch);
  const vec3 alloy=vec3(.87,.516,.205);
  const vec3 nickel=vec3(.37,.535,.735);
  float cover(float sd){return dFall(-.0011,.0011,sd);}
  vec2 radial(vec2 p){return p/max(.00001,length(p));}
  vec2 cut16(vec2 n){
    vec2 v=sector(n);
    return abs(v.y)>.198912*v.x?
        vec2(.92388*v.x+.38268*abs(v.y),.38268*v.x-.92388*abs(v.y)):vec2(v.x,abs(v.y));
  }
  vec3 machine(vec2 uv,vec3 n,vec3 metal,float heat,float ao){
    // Brushed bands stay fixed to their own part. Highlights move with
    // the face normal in a stationary cool skylight and warm strip box.
    vec4 grain=dTap(uv*vec2(138.,716.));
    vec4 scuff=dTap(uv*vec2(56.,97.));
    float patina=.63+.32*scuff.x+.18*grain.y;
    vec3 v=normalize(n+vec3(grain.x-.5,scuff.b-.5,grain.r-.5)*.028);
    vec3 d=reflect(-eyeV,v);
    float l=dot(d,vec3(.863,.278,-.267));
    float silver=bevel(l-.62,.14)+.62*bevel(l-.686,.04);
    float fill=bevel(l+.45,.235)+.82*bevel(l+.311,.047);
    float horizon=bevel(d.z+.054,.151);
    float strip=bevel(d.y+.568,.084)+.53*bevel(d.z-.59,.071);
    float fres=1.-sat(dot(v,eyeV));
    vec3 spec=mix(metal,vec3(.936,.94,.991),.14+.35*fres*fres);
    float day=.103+.23*sat(dot(v,vec3(-.58,-.37,.847)));
    vec3 sky=vec3(.61,.789,1.11)*silver+vec3(1.04,.837,.584)*fill;
    vec3 c=metal*day+spec*(sky*.87+strip*.64+.33*horizon);
    c+=heat*vec3(1.,.31,.066)*(.19+1.08*horizon+.52*strip);
    return c*patina*ao;
  }
  // The fixed skirt carries the weight. A shorter sleeve above it
  // rises off its seat and exposes the hot gap between the castings.
  vec3 barrel(vec2 p,float deck,float lift,Engine k,vec3 env){
    float x=p.x;
    float r=.189;
    float nearY=-sqrt(max(.0,r*r-x*x));
    float h=deck+pitch*nearY-p.y;
    vec2 dir=radial(vec2(x,nearY));
    float rise=lift+.012;
    vec2 post=sector(spin2(.205)*dir);
    float flute=abs(post.y);
    float rib=dFall(.093,.109,flute);
    float edge=bevel(flute-.097,.024);
    float relief=.8*edge-.56*bevel(flute-.14,.03);
    vec2 normal=spin2(relief*sign(post.y))*dir;
    float slot=bevel(h-rise-.021,.012);
    float seam=bevel(h-rise-.046,.002);
    vec2 grain=vec2(x,h-rise);
    float tall=smoothstep(.006,.031,h-rise);
    vec3 c=machine(grain,vec3(normal,.1+seam),mix(nickel*.56,alloy,.13+.24*rib),
      k.coal*.14*slot,(.49+.44*rib)*(.86-.54*tall));
    c+=alloy*edge*.24;
    c+=slot*hot*(.07+.58*k.charge)*bevel(flute-.175,.043);
    float underside=bevel(h-rise-.007,.006);
    c+=underside*brass*.24;
    c+=seam*brass*.46;
    c+=nickel*bevel(h-rise-.038,.003)*rib*.18;
    // Separate toothed bronze drive wheel with a polished rolled edge.
    float band=dFall(.0,.002,h-.015);
    vec2 shaft=spin2(-k.spin)*dir;
    vec2 tooth=cut16(shaft);
    float tip=bevel(tooth.y-.105,.018);
    float gap=smoothstep(.101,.122,tooth.y);
    float chip=bevel(h-.012,.002);
    float turn=bevel(h,.003)-.96*bevel(h-.015,.003);
    vec3 neck=machine(vec2(shaft.x,h),vec3(dir,turn+.23*tip),alloy,.08*k.coal,
                      (.82-.49*gap)*(.93-.55*chip));
    float sep=smoothstep(.015,.02,h)*dFall(rise+.003,rise+.007,h);
    float light=bevel(h-.5*(rise+.019),.003+.31*lift);
    c=mix(c,vec3(.027,.021,.034)+hot*light*(.13+.92*k.charge)*(.15+.28*gap+.57*tip)
      +nickel*.36*bevel(h-rise-.003,.002)*(.24+.6*tip),sep);
    c=mix(c,neck,band);
    float width=dFall(r-.001,r+.001,abs(x));
    return mix(env,c,width*smoothstep(-.003,.0,h));
  }
  vec3 ringFace(vec2 q,Engine k){
    float r=length(q);
    vec2 dir=radial(q);
    vec2 local=spin2(-k.spin)*dir;
    vec2 part=sector(local)*r;
    float slope=clamp((r-.184)/.005,0.,1.)-.86*bevel(r-.121,.005)
        +.44*bevel(r-.135,.0028)-.39*bevel(r-.166,.003);
    float groove=bevel(r-.142,.002)+.81*bevel(r-.172,.0018);
    float core=dFall(.13,.156,r);
    vec3 face=mix(alloy,nickel*.67,smoothstep(.141,.145,r)*dFall(.168,.173,r));
    vec3 normal=vec3(dir*slope,1.-.51*abs(slope));
    float ao=.72-.59*groove+.13*dir.y;
    vec3 c=machine(vec2(local.x*.16,r),normal,face,.34*k.coal*core,ao);
    c+=alloy*(.68*bevel(r-.18,.002)+.46*bevel(r-.147,.0017));
    // Steel collars sunk around socket heads in the rotating track.
    float bolt=length(part-vec2(.156,.0));
    float ring=bevel(bolt-.011,.0015);
    vec2 socket=part-vec2(.156,.0);
    float well=dFall(.011,.016,bolt);
    vec3 stud=iron*.17+nickel*(.33+.64*bevel(socket.y+.003,.003));
    stud*=smoothstep(.003,.006,sector(socket).x);
    c=mix(c,stud*dFall(.008,.011,bolt),well);
    c+=brass*ring*(.51+.43*dir.y);
    float split=abs(part.y)-.278*r;
    c*=1.-.76*bevel(split,.0024);
    c+=brass*bevel(split-.003,.0017)*.37;
    c+=hot*bevel(r-.126,.002)*(.11+.67*k.coal);
    return c;
  }
  // A view into the cylinder shows the *far* wall of the bore. The
  // front edge of the brass lip clips the iris and the sunken furnace.
  vec3 insideWell(vec2 p,float deck,float r,float depth,float spin,Engine k){
    float farY=sqrt(max(.0,r*r-p.x*p.x));
    float h=deck+pitch*farY-p.y;
    vec2 side=radial(vec2(p.x,farY));
    vec2 twist=spin2(spin)*side;
    float tooth=cut16(twist).y;
    float u=h/max(.001,depth);
    float groove=bevel(tooth-.123,.026);
    float gl=bevel(u-.66,.11);
    float joint=bevel(u-.34,.08);
    float cut=bevel(tooth-.068,.052);
    vec3 normal=vec3(-side,.47*gl-.4*joint);
    float warm=(.19+.7*k.gate)*k.coal;
    vec3 c=machine(vec2(twist.x*.11,h),normal,mix(nickel*.51,alloy,.21+.41*gl),
        warm*(.29+gl*.57),.66-.31*groove-.28*joint);
    c+=hot*warm*(.19+.88*cut)*gl;
    c*=.39+.61*smoothstep(.0,.48,u);
    return c;
  }
  vec3 shutter(vec2 p,float plane,Engine k){
    vec2 q=vec2(p.x,(p.y-plane)/pitch);
    float r=length(q);
    vec2 dir=radial(q);
    float a=.013+(.062+.016*k.full+.012*k.high)*k.gate;
    vec2 turn=spin2(-.32*k.spin+.41*k.gate+2.73*(r-a))*q;
    vec2 l=abs(turn);
    if(turn.x*turn.y<0.)l=l.yx;
    if(l.x<l.y)l=spin2(-.78539816)*l;
    float lap=smoothstep(.0,.022,l.y);
    float edge=bevel(l.y-.003,.0026);
    float bend=l.y/max(.009,r);
    float lip=bevel(r-a-.002,.004);
    float wave=-.53+.93*bend-.63*lip;
    vec3 normal=vec3(dir*wave+vec2(-dir.y,dir.x)*(.32-bend*.61+.49*edge),1.);
    vec3 blade=machine(vec2(l.x-a,l.y),normal,nickel*.9,.093*k.coal,
       (.39+.54*lap)*(.47+.53*dFall(.071,.122,r)));
    blade+=nickel*edge*(.39+.42*dir.x)+brass*bevel(l.y-.008,.0016);
    blade+=hot*k.coal*(.57*lip+.04*lap);
    if(r<a+.002){
      vec2 below=q+vec2(.0,.012+.047*k.gate);
      vec2 uv=spin2(-.47*k.t)*below*vec2(19.,14.);
      vec4 flame=inkCloud(uv-vec2(.0,1.27*k.t));
      float f=smoothstep(.26,.77,flame.x+.13*flame.w);
      vec3 fire=mix(vec3(.61,.092,.019),hot,f)+white*f*f*(.63+k.pulse);
      vec3 bore=insideWell(p,plane,a,.00482+.018894*k.gate,k.spin,k);
      vec3 well=mix(bore,fire,cover(length(below)-a));
      well+=hot*(.28+.34*k.pulse+.38*k.coal);
      blade=mix(blade,well,cover(r-a));
    }
    return blade;
  }
  // Opposed locks are solid sliding blocks. Their lower faces pass
  // over the rim, casting contact shadows across the cooler aperture.
  vec3 pawls(vec2 p,float deck,Engine k,vec3 c){
    float y=p.y-deck;
    float x=abs(p.x)-.081-.077*k.pawl;
    float side=.016-.32*max(.0,.031-x);
    float u=abs(y-.034);
    float cap=max(-x,u-side);
    float front=max(-x,abs(y-.022)-.012-side);
    float shade=max(-x-.012,abs(y+.004)-.018-side);
    c*=.26+.74*smoothstep(-.009,.018,shade);
    if(front>.002)return c;
    float stepX=bevel(x-.039,.006);
    float end=bevel(x,.009);
    float dy=y-.034+side;
    float outer=smoothstep(.049,.053,x);
    vec3 normal=vec3(-sign(p.x)*(.56*end+.27*stepX),-1.,
      .65*bevel(dy,.006)-.73*bevel(dy+.022,.006));
    float rib=bevel(x-.044,.002)+.85*bevel(x-.051,.002);
    vec3 block=machine(vec2(x,y),normal,mix(alloy,nickel,.54+.31*outer),.096*k.coal,.93-.56*rib);
    float piston=bevel(dy+.012,.006)*outer;
    block*=1.-.78*piston;
    block+=alloy*bevel(dy+.006,.002)*.37;
    block+=hot*k.charge*.54*piston;
    block+=brass*(.18*stepX+.16*end);
    block*=.17+.83*smoothstep(-.025,-.018,dy);
    c=mix(c,block,cover(front));
    float e=bevel(cap+.004,.003);
    vec3 head=machine(vec2(x,u),vec3(-.46*sign(p.x)*end,sign(y-.034)*e,1.),
      mix(alloy,nickel,.76*outer),.041*k.coal,.92-.71*rib);
    head+=alloy*e*.32;
    float stud=length(vec2(x-.021,y-.034));
    head=mix(head,iron*.31+nickel*.75*bevel(stud-.005,.0015),dFall(.008,.009,stud));
    head+=nickel*bevel(u-.005,.002)*outer*.21;
    c=mix(c,head,cover(cap));
    return c;
  }
  vec3 spindle(vec2 p,Engine k,vec3 env){
    float lift=.005+.016*k.gate+.004*k.pulse;
    float deck=.133+lift;
    vec2 q=vec2(p.x,(p.y-deck)/pitch);
    float r=length(q);
    float drop=.014+.008*k.gate;
    vec3 c=barrel(p,deck,lift,k,env);
    if(r<.191){
      vec3 cap=ringFace(q,k);
      if(r<.122){
        vec2 low=q+vec2(.0,drop/pitch);
        vec3 back=insideWell(p,deck,.12,drop,-k.spin,k);
        vec3 iris=shutter(p,deck-drop,k);
        vec3 open=mix(back,iris,cover(length(low)-.12));
        cap=mix(cap,open,cover(r-.12));
      }
      c=mix(c,cap,cover(r-.189));
    }
    return pawls(p,deck,k,c);
  }
`,r=`
  ${e}
  const vec3 iron=vec3(.162,.175,.204);
  const vec3 brass=vec3(.649,.328,.123);
  const vec3 copper=vec3(1.23,.274,.037);
  const vec3 hot=vec3(1.25,.704,.212);
  const vec3 white=vec3(1.21,1.06,.793);
  const vec3 steel=vec3(.47,.586,.711);
  struct Engine{
    float t;float a;float full;float high;float spin;float pawl;float gate;
    float charge;float vent;float pulse;float bleed;float coal;
  };
  Engine readEngine(Spell s){
    Engine k;
    float t=s.t;
    k.t=t;k.full=s.full;k.high=s.high;
    k.a=t-(.893+.41*s.full);
    float a=k.a;
    float wind=smoothstep(-1.23,-.63,a);
    float engage=smoothstep(-.68,-.43,a);
    float release=smoothstep(-.194,.081,a);
    float reset=smoothstep(.52,1.83,a);
    float age=mod(t+1.1,6.54)-1.1-1.26;
    k.bleed=s.echo*strike(age,.44,1.21);
    k.pulse=strike(a,.068,.49)+s.high*.48*strike(a-.337,.086,.38);
    k.spin=.43*wind+.17*engage-.076*strike(a+.502,.064,.109)
      +.94*release-.48*reset+.032*k.bleed;
    k.pawl=smoothstep(-.514,-.268,a)-.59*reset+.046*k.bleed;
    k.gate=release*(1.-.71*reset)+.067*k.bleed;
    k.charge=.092+.42*wind+.4*engage-.68*reset+.47*k.bleed;
    k.vent=strike(a-.14,.217,.97)+.49*k.bleed;
    k.coal=.13+.62*wind+.59*release-.89*reset+.12*sin(2.2*t)*reset+.39*k.bleed;
    return k;
  }
  float bevel(float d,float radius){
    return dLobe(d/radius);
  }
  // Nearest radial tooth. Fold into the first octant before selecting a
  // wedge so no angular seam can run down the centre of polished metal.
  vec2 sector(vec2 p){
    vec2 a=abs(p);
    vec2 b=vec2(max(a.x,a.y),min(a.x,a.y));
    return b.y>.41421356*b.x?vec2(b.x+b.y,b.y-b.x)*.70710678:b;
  }
  // Fine scratches stay attached to the rotating part. A pair of soft
  // boxes and the exposed chamber are reflected by different bevels.
  vec3 finish(vec2 uv,float normal,float slope,float amber,float heat,float occlusion){
    vec4 grain=dTap(uv*vec2(79.,464.));
    vec4 wear=dTap(uv*vec2(19.,38.));
    float brush=(grain.x-.5)*.148+(wear.z-.5)*.154;
    float n=normal+brush*.44;
    float soft=dLobe((n+.375)*3.4)+.47*dLobe((n-.57)*7.6);
    float line=dLobe((n-.29)*15.)+.62*dLobe((n+.46)*23.);
    vec3 body=mix(iron,brass,amber);
    vec3 c=body*(.163+.318*soft+brush+.14*wear.y);
    c+=mix(steel,white,amber)*(.68*line+.24*soft)*(.27+.71*abs(slope));
    c+=heat*(copper*(.035+.116*soft)+mix(copper,hot,amber)*(.53*line+.076)*max(.0,slope));
    return c*occlusion;
  }
  ${l}
  // Two banks of counter-sliding, ribbed iron. The broad lugs get out
  // of the way before the pressure reaches the overhead baffle.
  vec3 lintel(vec2 p,Engine k,vec3 sky,float plume){
    float topmask=smoothstep(.762,.846,p.y);
    // The inner drum is proud of the dark chamber but recessed behind
    // the teeth. It turns only after the retaining shoes slide aside.
    float dr=p.y-.915+.68*p.x*p.x+.023*k.gate;
    float radius=abs(dr);
    float wheel=p.x-.138*k.spin-.014*k.bleed;
    float notch=abs(fract((wheel+.22*dr)*21.31)-.5);
    float lit=smoothstep(.19,.23,notch);
    float channel=bevel(radius-.039,.004);
    float bevel1=bevel(notch-.22,.086);
    float arc=bevel(dr+.013,.012);
    vec3 drum=finish(vec2(wheel,dr),12.*dr+.44*bevel1+.14,arc+.61*bevel1,.46,k.coal,.35+.65*lit);
    drum+=brass*(.31+.44*arc)*lit;
    drum+=white*channel*.34;
    drum+=copper*(.24+.54*k.charge)*bevel(notch,.127)*dFall(.021,.03,radius);
    float casing=bevel(radius-.052,.003);
    drum+=steel*casing;
    vec3 well=vec3(.018,.011,.012)+copper*bevel(radius-.057,.007)*(.29+.38*k.charge);
    well=mix(well,drum,dFall(.048,.053,radius));
    float inside=dFall(.03+.036*k.pawl+.064*k.gate,.048+.036*k.pawl+.064*k.gate,abs(p.x));
    float behind=topmask*k.high*smoothstep(.0,.43,k.pawl)*inside;
    sky=mix(sky,well,behind);
    sky+=plume*hot*(.17+.21*arc+.32*channel)+bevel(radius-.072,.01)*behind*copper*k.bleed;

    vec2 q=vec2(abs(p.x),p.y);
    q.y+=.035*k.gate;
    float gap=.001+.044*k.pawl+(.045+.031*k.high)*k.gate;
    q.x-=gap;
    float crown=q.y-.845-.79*q.x*q.x-.24*q.x;
    float step0=max(-q.x+.13*max(.0,.036-crown),-crown);
    float h=step0;
    float dusk=dFall(.0,.038,h);
    sky*=1.-.63*dusk;
    float band=bevel(crown-.021,.006);
    float top=bevel(crown-.091,.006);
    float plate=bevel(q.x-.028,.016)*smoothstep(.034,.052,crown);
    float key=bevel(q.x-.011,.004);
    float inset=smoothstep(.05,.054,q.x)*dFall(.084,.092,q.x);
    float bevel0=bevel(h+.006,.003);
    float gloss=.23*sin(24.*crown)+.56*sin(34.*q.x+sign(p.x)*.31);
    vec3 shell=finish(vec2(q.x,crown),gloss-.58*band-.41*key,.54*plate+.69*bevel0+band,
      .28+.61*band+.56*key,k.charge+plume,.86-.63*inset);
    shell+=brass*(band+.47*top+.52*key+plate*.26);
    shell+=mix(copper,white,.4)*bevel0*(.32+.33*plume);
    vec2 socket=q-vec2(.03,.919);
    float r=length(socket);
    vec2 nut=sector(spin2(1.8*k.spin)*socket);
    float chamfer=bevel(r-.019,.002);
    vec3 hub=iron*(.51+.71*nut.x*42.)+brass*chamfer+.21*white*bevel(r-.011,.002);
    hub+=copper*k.charge*dFall(.002,.003,abs(nut.y))*.21;
    hub=mix(hub,iron*.52+steel*.71*bevel(nut.y-.003,.0015),dFall(.007,.009,r));
    float rib=bevel(q.x-.052,.006)+bevel(q.x-.084,.006);
    shell+=steel*rib*.46*smoothstep(.009,.04,crown);
    shell*=.56+.44*smoothstep(.004,.029,h*-1.);
    shell+=hot*bevel(q.x-.071,.002)*smoothstep(.028,.049,crown)*.54*k.coal;
    shell=mix(shell,hub,dFall(.012,.015,r));
    shell+=brass*.46*bevel(length(socket-vec2(.0,.048))-.007,.002);
    float slot=bevel(crown-.039,.002)*smoothstep(.006,.028,q.x);
    shell+=hot*slot*(.43+k.charge)*dFall(.062,.116,q.x);
    float cover=dFall(-.001,.001,h);
    vec3 c=mix(sky,shell,cover);
    c+=hot*bevel(h,.005)*(.093+.34*k.charge+.33*plume);
    c+=copper*plume*bevel(h,.049)*.5;
    return mix(sky,c,.35+.65*k.full);
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(6.54);
    Engine k=readEngine(s);
    float t=s.t,a=k.a;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float y=p.y,x=p.x,d=abs(x);
    float run=sat((y-.132)*1.33);
    float packet=a-.41*run;
    float impact=strike(packet,.083,.51)+k.high*.53*strike(packet-.337,.061,.32);
    float wave=strike(packet-.12,.24,1.18)+k.bleed*.81;
    float time=t+.74*(1.-exp2(-max(.0,a)*3.8));
    float h=run*3.14159;
    float tube=.199*pow(max(.0001,sin(h)),.56)+.013;
    vec2 channel=vec2(d-tube,y);
    vec2 wind=vec2(x,1.26*y-.29*time);
    vec4 haze=inkCloud(wind*6.3);
    vec4 smoke=inkCloud(channel*vec2(27.,10.)+vec2(clamp(x*13.,-1.,1.)*4.,-4.16*time)+haze.yw*2.65);
    float jet=channel.x+.044*(smoke.x-.5)+.023*(haze.w-.5);
    float pipe=dLobe(jet*(17.-5.*run));
    float steam=pipe*smoothstep(.21,.74,smoke.b+.18*smoke.w)*(.48+.7*haze.z);
    float sun=dSpot(vec2(x*8.,(y-.882)*10.));
    float shine=strike(a-.49,.131,.56)+k.bleed*.41;
    vec3 c=vec3(.008,.009,.016)+iron*.23*haze.x;
    c+=steel*(.14+.51*wave)*haze.y*haze.y;
    c+=sun*(hot*(.19+.43*k.coal)+white*shine)*(.4+.67*haze.b);
    if(y<.32){
      float mask=dFall(.244,.306,y);
      c=mix(c,spindle(p,k,c),mask);
    }
    float h0=smoothstep(.124,.196,y);
    float intensity=(wave+.12*k.coal)*h0;
    c+=(copper*.59*pipe+hot*steam*.87)*intensity;
    c+=white*impact*(.78*steam+.56*dLobe(jet*58.))*h0;
    c+=iron*steam*h0*(.39+.36*k.full);
    if(y>.746)c=lintel(p,k,c,shine);
    float core=dSpot(vec2(x*8.,(y-.153)*12.));
    float flame=dSpot(vec2(x*15.,(y-.207)*7.));
    float fold=dLobe((x+.057*(smoke.x-.5)+.019*(haze.y-.5))*24.);
    float vent=fold*smoothstep(.13,.188,y)*dFall(.216,.394,y);
    c+=hot*core*(.068*k.charge+.25*k.pulse);
    vec4 detail=dTap(vec2(p.x*88.,y*37.-time*8.4)+smoke.wy*4.);
    float exhaust=vent*(.13+.68*smoke.y+.71*detail.r);
    c+=k.vent*(flame*hot*.42+white*exhaust*exhaust)*1.09;
    c+=white*glint((p-vec2(.0,.147))*vec2(.47,2.4),.066)*k.pulse*.73;
    c+=drift(p,vec2(.01,.135),time,hot,steam*(.54+wave)+.14*k.full);
    vec2 sparks=vec2(channel.x,y-.51*time+clamp(x*10.,-1.,1.)*.282);
    c+=motes(sparks*26.,3.,.29,5.*t)*white*pipe*(.24*k.full+wave+impact)*h0;
    vec2 embers=vec2(x+.024*sin(21.*y-3.8*time),y-.205*time);
    c+=motes(embers*14.,2.7,.47,2.5*t)*hot*h0*(.28*k.full+.31*k.high+wave+1.1*impact);
    float cooling=strike(a-1.25,.69,1.9)+.29*k.bleed;
    c+=k.high*steam*h0*steel*(.39+.32*smoke.b)*cooling;
    c+=sun*white*shine*(.33+.39*smoke.r)*smoothstep(.76,.84,y);
    // Heat bleeds through the retaining seam after the main burst, but
    // the shutters don't reset themselves or silently fire again.
    float leak=bevel(d-(.076+.077*k.pawl),.018)*bevel(y-.15-.016*k.gate,.012);
    c+=hot*leak*(.062+.097*smoke.g+.57*k.bleed)*s.full;
    c+=white*glint(vec2(x,y-.899)*vec2(.7,3.4),.048)*(shine+.38*k.bleed)*k.high;

    return c;
  }
`;export{r as vault};
