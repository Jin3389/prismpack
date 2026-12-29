import{l as e,t}from"./particles-DPyuo4lO.js";const a=`  const vec3 milk=vec3(1.03,.966,.807);
  const vec3 honey=vec3(1.05,.58,.166);
  const vec3 opal=vec3(.476,.718,.949);
  const vec3 dawn=vec3(.93,.348,.105);

`,l=`  // Angular coordinates keep the halo, rays and warm dust on a single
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
`,i=`  // The opening spreads away from the sun. Foreground clouds cross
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

`,s=`
${e}${t}  // A light opening, with a slower following fold at each edge.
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
`,r=`  vec3 renderScene(vec2 uv){
    Cast c=veilCast();
    float t=c.t;
    float x=uSeed>.5?1.-uv.x:uv.x;
    vec2 p=vec2(x*uAspect,uv.y);
    float y=p.y;
    float dim=(.73+.14*c.full+.13*c.high)*(.58+.42*smoothstep(.0,.111,y));
`,f=`    float event=c.first+.27*c.tail+.74*c.next;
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
`;export{l as a,i as b,r as c,f as d,s as o,a as s};
