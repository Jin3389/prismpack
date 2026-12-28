import{v as e}from"./veilMotion-BKcIzuuN.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";import"./clock-DJ5MFCxf.js";const t=`  const vec3 milk=vec3(1.03,.966,.807);
  const vec3 honey=vec3(1.05,.58,.166);
  const vec3 opal=vec3(.476,.718,.949);
  const vec3 dawn=vec3(.93,.348,.105);

`,a=`  // Angular coordinates keep the halo, rays and warm dust on a single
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
`,l=`  // The opening spreads away from the sun. Foreground clouds cross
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

`,o=`
  // Keep the entire scatter kernel inside the cell, even at maximum
  // sway. Far motes lose contrast and spread, close ones resolve a core.
  float sunPollen(vec2 cell,float t){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    float slip=sin(6.28*r.x+t*(.56+.53*r.w));
    vec2 q=fract(cell)-.5-.51*(r.xy-.5)-vec2(.037*slip,.026*slip*(2.*r.w-1.));
    float dd=dot(q,q);
    float roll=dFall(.019,.041,dd);
    float scatter=.038+.046*r.w*r.w;
    float e=(dd+.39*q.x*q.y*slip)/(scatter*scatter);
    float grain=(.93-.55*r.w)*exp2(-e)+.15*exp2(-.17*e);
    return roll*grain*smoothstep(.61,.95,r.z)*(.72+.28*slip);
  }

  // A thin curl of gold leaf rotates through the light. The glint
  // travels across its bend and the brass back stays visibly darker.
  vec3 sunLeaf(vec2 cell,float t){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    float angle=6.28*r.x+t*(.34+.75*r.z);
    float pitch=sin(1.72*angle+7.8*r.y);
    vec2 axis=vec2(cos(angle),sin(angle));
    vec2 q=fract(cell)-.5-.47*(r.xy-.5)-vec2(.056*axis.y,.052*pitch);
    float dd=dot(q,q);
    float focus=smoothstep(.55,.94,r.w)*dFall(.014,.041,dd);
    float x=dot(axis,q)/(.058+.055*r.z);
    float bend=.017*x*x*pitch;
    float y=(dot(vec2(-axis.y,axis.x),q)+bend)/(.019+.023*abs(pitch));
    float plane=dSpot(vec2(1.13*x,1.26*y));
    float flash=dLobe((pitch-.37*x)*3.);
    float face=.22+.28*abs(pitch)+.48*flash;
    vec3 colour=mix(honey,milk,.27+.65*flash);
    return focus*(plane*face*colour+(.071+.16*flash)*honey*exp2(-dd*118.));
  }

  // A light opening, with a slower following fold at each edge.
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
      room+=sunLeaf(motes*18.,driftTime)*clearAir*lit*(.86+.42*high+.32*peak);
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
`,i=`  vec3 renderScene(vec2 uv){
    Cast c=veilCast();
    float t=c.t;
    float x=uSeed>.5?1.-uv.x:uv.x;
    vec2 p=vec2(x*uAspect,uv.y);
    float y=p.y;
    float dim=(.73+.14*c.full+.13*c.high)*(.58+.42*smoothstep(.0,.111,y));
`,s=`    float event=c.first+.27*c.tail+.74*c.next;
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
`,r=`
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
`,f=`  vec3 bulwark(vec2 p,Cast c){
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
`,c=r+f,n=`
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
`,d=`  // Each wing has one leading edge. The roots follow the shoulder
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
`,h=`  // Detached down falls through the near plane. A curled vane briefly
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
`,p=`  vec3 takeWing(vec2 p,Cast c){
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
`,g=n+d+h+p,w=`
  ${e}
${t}${a}  ${c}
  ${g}
${l}${o}${i}    if(uB==.0)return dim*bulwark(p,c);
    if(uB>3.)return dim*takeWing(p,c);
    if(uB>=2.)return dim*organza(p,c);
${s}`;export{w as sunWard};
