import{f as s,g as c,h as r}from"./part-SMSQW62K.js";var f=`
vec3 loftedCinders(vec2 flow,float t,vec3 ember,vec3 incandescent){
 vec4 r=texture2D(uNoise,(floor(flow)+.5)/256.);
 vec2 d=fract(flow)-.5-(r.xy-.5)*.56;
 float fire=.5+.5*sin(6.283*r.x+t*(.51+.82*r.y));
 float reach=r.w*r.w;
 float width=.037+.026*r.w;
 float pixel=max(fwidth(flow.y),.001);
 float spread=width*width+.135*pixel*pixel;
 vec2 q=vec2(d.x-.19*d.y,d.y);
 float tail=max(0.,-q.y);
 q.y+=tail*(.19+.38*reach);
 float k=dot(q,q)/spread;
 float core=exp2(-k)*width*width/spread;
 float halo=.102*exp2(-.21*k);
 float burn=smoothstep(.62,.98,r.z)*(.31+.64*fire+.16*reach);
 float feather=1.-smoothstep(.024,.047,dot(d,d));
 return (mix(ember,incandescent,.56+.44*fire)*core+ember*halo)*burn*feather;
}`;var i=`  const vec3 hotAsh=vec3(1.,.315,.037);
  const vec3 ruby=vec3(.97,.045,.009);
  const vec3 sunCore=vec3(1.07,.92,.62);
`,n=`  // The advancing front cuts a channel in fixed rock. Broad planes near
  // the eye carry fine branching hot edges, with a dark brittle core.
  vec3 magma(vec2 p,Cast c,float vent,float strength,float sweep){
    float y=p.y,t=c.t;
    vec2 stoneUV=vec2(p.x*9.,y*18.)/(.69+2.42*y);
    stoneUV.x+=c.s;
    vec4 rock=forgeFlow(stoneUV);
    vec4 fill=dTap(stoneUV*3.11+vec2(.37*t,-.25*t)+1.36*rock.xz);
    float crust=abs(rock.x*.67+rock.w*.33-.485);
    float cracks=dSoft(crust*66.);
    float channels=dLobe((crust-.047)*31.);
    float halo=dSpot(vec2((p.x-vent)*5.1,(p.y-.145)*6.1));
    float vein=dLobe((p.x-vent+.093*(rock.y-.5))*18.);
    float scan=dLobe((p.y-.164+.067*(rock.z-.5))*31.);
    float near=mix(vein,scan,sweep);
    if(uB==.0){
      float crease=p.x-vent+.112*(rock.z-.5)-.67*(y-.159);
      near=dLobe(crease*59.)*(.23+.86*scan);
    }else if(uB==2.||uB==3.){
      near=cracks*(.15+.31*strength);
    }
    float heat=.101+.183*halo+.08*c.full+.142*c.high;
    heat+=(.19+.68*strength)*near*(.51+.49*halo);
    float glow=heat*(.52+.63*fill.r+.47*rock.g);
    float strike=glow*(.8+.67*near);
    float stone=.128*channels*glow+.053*rock.w;
    vec3 bed=vec3(.088,.027,.033)*rock.z+stone*ruby;
    bed+=forgeMetal(min(1.41,strike),fill.g)*(.35*channels+.92*cracks);
    bed+=brFlame(min(1.1,glow))*(.19+.55*cracks+.33*near)*(.18+.96*channels);
    if(uB==.0){
      float diff=p.x-vent-.67*(y-.159)+.047*(rock.y-.49);
      float spark=dLobe(diff*276.)+dSoft(diff*53.)*.38;
      bed+=brFlame(.23+.84*strength)*spark;
      bed+=sunCore*dSpot(vec2(diff*59.,(y-.15)*78.))*strength*c.full;
    }else if(uB==2.||uB==3.){
      float fracture=dLobe((rock.w-.42)*56.);
      float cooling=dLobe((rock.y-.54)*82.);
      bed+=brFlame(.52+.28*strength)*(.41+.76*halo)*(fracture+c.full*.61*cooling);
    }
    return bed*dFall(.189,.389,y)*(.49+.36*c.full+.15*c.high);
  }
`,h=`${f}
  // The vent is fixed in the rock. A pressure change is seen first at its
  // foot, then at the crown and finally on the spreading outer lip.
  float ventPressure(Cast c,float delay){
    float a=c.lapse-delay;
    float load=envelope(a,.49,1.15);
    float residual=envelope(a-.57,.49,.97)*c.full;
    if(uB==11.||uB==13.||uCut==11.)residual+=.37*envelope(a-.51,.24,.61);
    float refill=envelope(c.cycle-delay,.63,1.36)*c.rest;
    return .89*load+.32*residual+(.21+.67*c.high)*refill;
  }
  vec3 plume(vec2 p,Cast c,float vent,float late,float echo){
    float x=p.x/uAspect;
    float t=c.t;
    float lean=(c.aim-.5)*.192+.043*sin(.89*t+c.s);
    float center=vent/uAspect+lean*(.82+.28*echo);
    float span=.292+.144*c.full+.141*c.high;
    float dx=(x-center)/span;
    float w=dx+.074*echo;
    float distance=sqrt(w*w+.0225);
    float charge=ventPressure(c,.133+.17*distance+.209*echo);
    float crest=.853+.074*charge+.014*c.rise+.015*sin(1.33*t+c.s)-.055*echo;
    float path=crest-(.157-.048*charge)*w*w+.038*w*(1.-2.*echo);
    float dy=p.y-path;
    // Both shoulders peel outwards. Do not transport the whole arc sideways.
    vec2 dir=vec2(.94*distance-.38*t+echo*3.,dy*7.6-.69*t+.38*w);
    vec4 f=forgeFlow(dir*2.23+vec2(c.s+.14*w,0.));
    vec4 q=dTap(dir*vec2(6.,8.)+1.81*f.xz);
    float d=dy-.085*(f.y-.55)-.021*(q.x-.5);
    float e=dLobe(w*1.32);
    float reach=.61+.27*e+.18*charge;
    float thread=dLobe(d*(66.+64.*q.w));
    float neck=dLobe((d+.009)*32.)*smoothstep(.233,.596,f.x+.22*q.g);
    float heat=reach*(.19+.51*f.z+.29*q.b+.23*charge);
    float curl=dLobe((d-.026-.035*(q.g-.5))*79.)*smoothstep(.39,.71,f.z);
    vec3 ribbon=brFlame(heat)*(.54*neck+thread*1.14)+ruby*dLobe(d*14.)*.29;
    ribbon+=hotAsh*curl*(.22+.45*charge)*c.full;
    // Thin hot filaments follow the ascending gas. Recessed channels
    // between them stay dark even at maximum pressure.
    vec4 coal=dTap(dir*vec2(18.,11.)+.83*q.xy+.56*f.yz);
    float ridge=d+.012*(q.x-.5)+.006*(coal.r-.5);
    float vein=dLobe((ridge-.007)*379.)*smoothstep(.18,.74,coal.z+.31*f.z);
    float furrow=dLobe((ridge+.011)*181.)*(.22+.55*coal.x);
    ribbon*=1.-.56*furrow;
    ribbon+=sunCore*vein*(.24+.34*charge+.24*c.full);
    ribbon+=forgeMetal(heat,q.w)*dLobe((d+.038)*61.)*c.full*.86;
    if(c.high>.5)ribbon+=hotAsh*dSoft((d-.047-.054*f.w)*62.)*late*(.28+.94*q.r);
    return ribbon*e*smoothstep(.544,.742,p.y);
  }
`,d=`  float lipHeight(float x,float seed){
    vec4 ridge=dTap(vec2(x*11.+seed,-.81));
    float chip=dTap(vec2(x*39.+seed+.88*ridge.b,.23)).g;
    return .885+.092*(ridge.x-.46)+.025*(chip-.5)+.015*sin(x*31.+seed);
  }
  vec3 moltenRoof(vec2 p,Cast c,float strength,float after){
    float t=c.t;
    vec2 plate=vec2(p.x*11.+c.s,(p.y-1.)*7.);
    vec4 g=forgeFlow(plate);
    float side=uB==3.?1.-smoothstep(.114,.358,p.x):1.;
    float h=lipHeight(p.x,c.s);
    float y=p.y-h;
    float dx=p.x-c.aim*uAspect;
    float front=dLobe((dx+.032*(g.y-.5))*9.);
    float charge=.34+.52*strength+.33*front;
    float edge=dLobe(y*121.);
    float crack=dSoft((g.y-.47)*62.);
    vec3 color=forgeMetal(charge*(.52+g.w),edge)*(edge+crack*smoothstep(-.011,.036,y)*c.full);
    color+=ruby*dLobe(y*21.)*(.21+.48*charge);
    float rim=dLobe((y+.002)*416.)*(.34+.61*g.b);
    color+=mix(hotAsh,sunCore,.53*g.y)*rim*(.43+.63*charge);
    float strand=p.x*18.+c.s;
    vec4 r=texture2D(uNoise,(vec2(floor(strand),.0)+.5)/256.);
    // Sample the same rock section at the fragment and its fixed outlet.
    float firstOutlet=floor((uB==3.?.21:.48)*uAspect*18.+c.s);
    if(c.full>.5||floor(strand)==firstOutlet){
      // Undo the seeded cell offset when converting back to world x.
      float origin=(floor(strand)-c.s+.5+.41*(r.y-.5))/18.;
      float lip=lipHeight(origin,c.s);
      float rate=c.full>.5?.39+.17*r.z:.54;
      float age=c.full>.5?fract(t*rate+r.g):min(1.,t*rate);
      float swell=smoothstep(.02,.4,age);
      float free=max(.0,age-.39)/rate;
      float below=lip-p.y;
      float head=below-.014*swell-.037*free-.36*free*free;
      float path=p.x-origin-.006*(r.w-.5)*free;
      float size=(.0035+.0022*r.x)*(.54+.54*swell);
      vec2 beadUV=vec2(path/size,head/(size*(1.41+1.22*free)));
      float bead=dSpot(beadUV);
      float thread=dLobe(path/(.0013+.0022*dFall(.33,.53,age)));
      thread*=smoothstep(-.003,.006,below)*smoothstep(-.002,.005,-head)*dFall(.421,.561,age);
      float cap=dSpot(vec2((path+.27*size)/(.48*size),(head+.001)/(.69*size)));
      float mask=smoothstep(.012,.18,age)*dFall(.75,.985,age)*dFall(.19,.273,below)
        *dFall(.381,.499,abs(fract(strand)-.5));
      float tail=dSpot(vec2(path*517.,(head-.016-.022*free)*135.))*smoothstep(.51,.69,age);
      vec3 melt=brFlame(.79+.16*strength)*(.81*bead+.53*thread)+sunCore*.83*cap;
      color+=(melt+hotAsh*(.8*tail*c.high+.15*dSpot(.4*beadUV)))*mask;
    }
    if(c.high>.5)color+=brFlame(.68+.28*after)*dSoft((g.w-.46)*109.)*smoothstep(-.019,.053,y)*front;
    return color*side*smoothstep(.581,.706,p.y);
  }
`,p=`  // One row per launch direction. An ejected coal loses
  // vertical speed until the coals reverse under gravity. The height falls off towards the outer
  // edges of the plume and a faster ember leaves a longer streak.
  vec3 ejecta(vec2 p,Cast c,float vent,float load){
    float x=p.x-vent;
    float radius=abs(x);
    float spacing=61.;
    float cell=floor(x*spacing);
    vec4 r=texture2D(uNoise,(vec2(cell,13.+floor(c.s))+.5)/256.);
    float launch=(cell+.23+.52*r.x)/spacing;
    float side=abs(launch);

    float flight=fract(c.t*(.52+.29*r.z)-.115-.38*r.x);

    float high=(.118+.196*r.z)*dFall(.0,.27,side);
    float y=.079+4.*high*flight*(1.-flight)-.039*flight;
    float v=(2.-4.*flight)*high;
    float dx=(fract(x*spacing)-.23-.52*r.x)/spacing;
    float width=.00092+.00133*r.y;
    vec2 delta=vec2(dx/width,(p.y-y)/(.0018+.014*abs(v)));
    float glitter=dSpot(delta)+.23*dSpot(delta*.28);
    float core=(.44+1.12*r.g)*smoothstep(.0,.16,flight)*dFall(.71,1.,flight);
    return mix(hotAsh,sunCore,r.w)*core*glitter*dFall(.088,.242,radius)*(.31+1.61*load);
  }
`,u=`  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(uAspect*x,uv.y);
`,g=`    float y=p.y;
    float fire=.5+.5*sin(c.s+1.09*t);
    float strength=c.first+.63*c.next+.17*c.rest*fire;
    float back=c.tail+c.next*.71+.16*c.rest*(1.-fire);
    float vent=uAspect*(uB<4.?c.aim:.41+.18*fract(c.s*.71));
    if(uB>=4.)strength=ventPressure(c,.0)+.13*c.rest*fire;

    float dx=p.x-vent;
    vec2 lift=vec2(p.x+c.s,y-.059*t);
    vec4 haze=dTap(lift*6.31);
    vec4 smoke=dTap(lift*12.2+2.5*haze.xy);
    float axis=dx;
    if(uB>=4.)axis-=uAspect*((c.aim-.5)*.192+.043*sin(.89*t+c.s))*smoothstep(.13,.84,y);
    float pillar=dLobe((axis+.118*(haze.x-.51))*7.2);
    float glow=.16+.22*c.full+.13*c.high+.5*strength+.32*back;
    vec3 sky=vec3(.022,.003,.011)+vec3(.109,.023,.026)*haze.z;
    sky+=vec3(.54,.043,.015)*pillar*glow*(.16+1.23*smoke.y*smoke.w);
    if(y>.53){
      if(uB<=3.)sky+=moltenRoof(p,c,strength,back);
      else{
        sky+=plume(p,c,vent,back,.0);
        if(c.high>.5)sky+=plume(p,c,vent,strength,1.)*(.26+.65*back);
      }
    }
    if(y<.49){
      sky+=magma(p,c,vent,.83*strength+.62*back,.0);
      float distance=abs(dx);
      float reach=dLobe(distance*(uB<=3.?17.:10.8));
      float jet=.131+.086*c.full+.058*c.high+.121*strength+.042*back;
      float height=y/max(.09,jet);
      vec4 tongues=forgeFlow(lift*vec2(19.,8.1)+vec2(.0,-1.21*t));
      float wave=1.-abs(height-.64)+.67*(tongues.x-.53);
      float fuel=reach*(.54+.84*tongues.z)*smoothstep(.015,.59,height);
      float burn=fuel*max(.0,wave)*(.32+.61*glow);
      vec3 gas=brFlame(burn)+ruby*.27*fuel;
      if(uB>=4.){
        vec4 jets=dTap(lift*vec2(54.,16.)+vec2(.0,-1.97*t)+tongues.rb*.73);
        float filament=dLobe((tongues.y+.19*jets.x-.614)*17.);
        gas*=.77+.29*jets.b;
        gas+=hotAsh*filament*fuel*(.44+.62*strength)*(.42+jets.y);
      }
      float gasAmount=uB<=3.?.113:.84;
      sky+=gas*dFall(.19,.46,y)*gasAmount;
      if(c.high>.5){
        float impact=back+.39*strength;
        sky+=ejecta(p,c,vent,impact)*dFall(.29,.44,y);
        // The second incident follows the material instead of tinting
        // the whole field: a travelling ignition edge, not a second cast.
        float burnAt=dx+.144*(tongues.y-.5)+.59*(y-.13);
        if(uB==2.||uB==3.){
          // The receiving rock stays put while nearby fractures heat up.
          vec4 bed=dTap(vec2(p.x*16.+c.s,y*21.));
          burnAt=.31*(bed.w+.23*bed.y-.61);
        }
        float since=c.t<2.88?c.lapse-.18:c.cycle+.32;
        float distanceToFront=abs(burnAt)-.021-.131*max(.0,since);
        float fold=dLobe(distanceToFront*78.)*dFall(.147,.289,y)*smoothstep(.013,.107,y);
        fold*=smoothstep(.23,.64,tongues.x+.18*tongues.y)*envelope(since-.39,.47,1.41);
        if(uB<=3.)fold*=.54;
        sky+=brFlame(.63+.39*impact)*fold*(.12+.82*tongues.g)*impact;
      }
    }
    if(c.high>.5&&y>.594){
      float overturn=back+.24*strength;
      float flare=dLobe((axis+.12*(smoke.y-.51))*12.);
      float spark=dLobe((haze.y+.32*smoke.z-.67)*11.);
      sky+=hotAsh*flare*spark*overturn*smoothstep(.63,.83,y)*.65;
    }
    sky+=loftedCinders(lift*36.,t,hotAsh,sunCore)*(.31+.85*c.full+.91*strength);
    if(c.high>.5){
      vec2 wake=p+vec2(.032*sin(y*6.+t),-.113*t);
      sky+=loftedCinders(wake*54.,t,hotAsh,sunCore)*(.25+1.51*back);
    }
    return sky*(.49+.26*c.full+.22*c.high+.17*strength)*(.56+.44*smoothstep(.0,.133,y));
  }
`;var b=`
  vec3 windCloud(vec2 p,Cast c,float age,float force){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    float transport=.156*t;
    // Small buoyant roll at the head, with the warmer skin drawn out
    // behind it. Relative coordinates do not control the noise clock.
    float height=.846+.079*x+.01*sin(13.*p.x-.74*t+c.s);
    float v=y-height;
    float behind=age-.044*x-.08*v;
    float core=behind-.072;
    vec2 rel=vec2(.46*core,v);
    float wheel=dSpot((rel-vec2(.028,.02))*vec2(9.,12.));
    vec2 lift=vec2(p.x-transport+c.s,y-.043*t);
    vec4 air=dTap(lift*vec2(6.,9.));
    vec2 fold=lift+vec2(-v,rel.x)*(.44*wheel*force);
    vec2 scroll=vec2(fold.x*8.7,fold.y*14.);
    vec4 g=forgeFlow(scroll+air.wz*.64);
    vec4 f=dTap(scroll*vec2(3.1,5.4)+g.yx*2.4);
    float filaments=.69*g.x+.31*f.y;
    float crest=v+.132*(g.y-.5)+.041*(f.x-.5)-.023*wheel*force;
    crest+=.048*(air.x-.5);
    float wisps=smoothstep(.33,.68,.41*f.z+.59*g.w);
    float bow=behind-.32*(air.b-.5)-.286*(g.y-.5)-.094*(f.w-.5);
    bow-=6.1*v*v-.33*v;
    float wind=smoothstep(-.162,.018,bow)*dFall(.086,.686,bow)*force;
    float rim=dLobe((bow+.024)*16.)*force;
    float wake=envelope(behind-.26,.22,.744)*force;
    float thickness=1./(.063+.021*wind);
    float shape=dLobe(crest*thickness);
    float seam=crest+.17*(filaments-.48);
    float fire=dSoft(seam*55.);
    float fringe=dLobe((seam-.045*(f.w-.43))*87.);
    float fuel=smoothstep(.2,.66,.52*g.g+.48*f.z);
    float smoke=smoothstep(.19,.69,.41*g.w+.59*air.g);
    float glowing=.073+.12*c.full+.057*c.high+.31*smoke;
    vec3 light=ruby*shape*(.27*glowing+.33*wind+.12*wake)*smoke;
    light+=brFlame((glowing+.55*wind+.36*rim)*(.52+.87*f.y))*
      (shape*(.072+.32*fire)+fire*(.18+.62*filaments));
    light+=hotAsh*(rim+.38*wind)*shape*(.15+fire)*(.18+.74*wheel);
    light+=sunCore*(fringe*.28+shape*.62)*rim*fuel;
    light+=brFlame(.39+.31*f.r+.22*wind)*shape*wind*(.13+.66*wisps);
    if(c.full>.5){
      // A second, slower layer rolls up and cools in the wake.
      float second=v-.073+.12*(g.x-.54)+.062*(f.w-.53)-.06*(air.r-.47);
      float edgeGlow=dLobe(second*43.)+.33*dSoft(second*13.);
      light+=brFlame(.085+.46*filaments+.27*wind+.24*wake)*edgeGlow*(.11+.52*smoke);
    }
    if(c.high>.5){
      float rake=dLobe((v+.027+.148*(g.z-.5)+.054*(f.y-.5))*98.);
      float splinter=smoothstep(.35,.73,.51*f.y+.49*g.b);
      light+=sunCore*rake*wind*(.11+.48*splinter);
      light+=hotAsh*.36*wheel*rim*dLobe(v*11.);
      vec4 row=dTap(vec2(lift.x*10.,lift.y*82.+.72*g.b));
      float streak=dLobe((row.z-.51)*12.)*smoothstep(.31,.79,row.g);
      light+=hotAsh*wake*streak*dLobe((v-.032)*14.)*(.42+.56*air.y);
    }
    return light*smoothstep(.627,.78,y);
  }
`,y=`  vec3 gustScene(vec2 p,Cast c){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    // Time since arrival, increasing left to right with a small
    // ground lag. The reset occurs well outside the viewport.
    float at=1.024*(x-.5);
    float age=c.lapse-at;
    float force=.69+.18*c.full+.13*c.high;
    if(t>2.88){
      age=c.cycle-at*1.38;
      force=c.full*(.36+.41*c.high);
    }
    float pulse=envelope(age-.087,.253,.76)*force;
    if(uCut==3.&&t<=2.88){
      pulse+=.57*envelope(age-1.017,.21,.76);
    }
    float groundTime=age-.102+.19*(y-.16);
    float heat=envelope(groundTime-.068,.172,.66)*force;
    float after=envelope(groundTime-.314,.282,.862)*force;
    if(uCut==7.)after*=.51;
    vec2 lift=p+vec2(c.s-.141*t,-.047*t);
    vec4 distant=dTap(lift*vec2(5.4,9.1));
    vec4 coals=dTap(lift*vec2(13.,28.)+1.25*distant.xy);
    float haze=.21+.39*distant.z+.4*coals.y;
    vec3 sky=vec3(.035,.006,.019)+vec3(.157,.023,.02)*distant.w;
    sky+=ruby*haze*haze*(.06+.13*c.full+.34*pulse+.19*after);
    if(y>.61)sky+=windCloud(p,c,age,force);
    if(y<.46){
      // The strata stay fixed while a moving hot spot lights their edges.
      float imprint=heat+.53*after;
      sky+=magma(p,c,.46*uAspect,imprint,1.)*(.79+.33*heat);
      vec2 drift=vec2(p.x-.208*t+c.s,(y-.087)-.073*t);
      vec4 gas=forgeFlow(drift*vec2(8.2,21.)+1.24*coals.zw);
      float river=y-.153+.113*(gas.z-.52)-.037*x;
      float brush=dLobe((river-.084*(coals.x-.46))*29.);
      float smoke=dLobe((river-.064)*15.)*(.43+.55*gas.x);
      float body=.11+.17*c.full+.102*c.high+.49*heat+.28*after;
      vec3 fire=brFlame(body*(.53+.83*gas.g))*(.68*brush+.24*smoke);
      fire+=hotAsh*imprint*brush*gas.w;
      float crack=dLobe((gas.r-.51)*16.)*smoothstep(.35,.74,coals.x);
      fire+=hotAsh*heat*crack*smoke;
      if(c.high>.5){
        float rake=dSoft((river+.06+.085*(gas.y-.5))*69.);
        fire+=brFlame(.36+.51*gas.w)*rake*(.21+after);
      }
      sky+=fire*dFall(.278,.442,y);
    }
    vec2 sparks=vec2(lift.x*.58,lift.y-.012*distant.x+.007*sin(13.*lift.x+t));
    sky+=hotAsh*dDust(sparks,56.,t,.11)*(.37+.52*c.full+1.74*pulse);
    if(c.high>.5){
      vec2 gust=vec2((p.x-.323*t)*.26,y-.084*t-.017*distant.y);
      sky+=sunCore*dDust(gust,61.,t,.069)*(.39+1.64*pulse);
    }
    return sky*(.62+.23*c.full+.15*c.high)*(.53+.47*smoothstep(.0,.135,y));
  }
`,o=b+y;var v=`  float channelOffset(float d,float seed){
    vec2 uv=vec2(d*16.+seed,seed*.53);
    vec4 a=dTap(uv),b=dTap(uv*3.89),f=dTap(uv*12.76);
    return .096*(a.x-.5)+.029*(b.y-.5)+.011*(f.w-.5);
  }
`;var w=`  vec3 conductor(vec2 p,float ground,float seed,Cast c,float age,float charge){
    float d=1.-p.y;
    float forkSeed=seed+.41;
    float bend=.147+.075*fract(seed);
    float offset=channelOffset(d,seed)*smoothstep(.0,.104,abs(p.y-.146));
    float axis=ground-bend*(p.y-.146);
    float x=p.x-axis-offset;
    float leader=smoothstep(-.011,.006,age+.079-.082*d);
    float stroke=envelope(age-.014*p.y,.021,.124);
    float ember=envelope(age-.048,.065,.203);
    float core=dLobe(x*(517.-117.*stroke));
    float haze=dSoft(75.*x);
    vec3 arc=vec3(.98,1.06,1.32)*core*(.09+3.04*stroke);
    arc+=hotAsh*dSoft(179.*x)*(.07+.82*stroke+.13*ember);
    arc+=ruby*(.075+.48*stroke+.35*ember)*(haze+dLobe(24.*x)*.51);
    if(c.full>.5&&p.y>.57){
      float a=d-.058;
      float branch=p.x-ground+bend*(p.y-.146)-channelOffset(.058,seed);
      branch+=.67*a-(channelOffset(a,forkSeed)-channelOffset(.0,forkSeed))*.59;
      float l=smoothstep(-.002,.004,a)*dFall(.082,.18,a);
      float glow=dSoft(branch*119.);
      arc+=l*(hotAsh*glow+.82*sunCore*dLobe(branch*647.))*(.065+1.32*stroke);
      if(c.high>.5){
        float b=d-.124;
        float right=p.x-ground+bend*(p.y-.146)-channelOffset(.124,seed);
        right-=1.13*b+.84*(channelOffset(b,seed+2.4)-channelOffset(.0,seed+2.4));
        float fork=smoothstep(-.002,.005,b)*dFall(.075,.164,b);
        arc+=fork*(sunCore*dLobe(right*573.)+hotAsh*.88*dSoft(right*86.))*(.07+1.6*stroke);
      }
    }
    return arc*leader*charge*dFall(.105,.216,age)*smoothstep(.127,.145,p.y);
  }
`,k=`  vec3 strikeScene(vec2 p,Cast c){
    float seed=c.s;
    float y=p.y,t=c.t;
    float gap=3.69+1.32*fract(5.11*uSeed);
    float age=c.lapse;
    float charge=.64+.17*c.full+.19*c.high;
    if(t>=2.88){
      float index=floor((t-2.88)/gap);
      seed+=index*1.27+4.59;
      age=c.cycle-.115*sin(seed*6.);
      charge=c.full*(.28+.37*c.high)*(.82+.18*sin(seed));
    }
    if(uCut==3.&&t<2.88&&age>.79){
      age-=.93;
      charge*=.73;
    }
    float vent=uAspect*(.539+.19*fract(3.14*c.s));
    float dx=p.x-vent;
    float snap=envelope(age-.014,.023,.141)*charge;
    float scorch=envelope(age-.069,.092,uCut==7.?.51:uCut==3.?.71:1.08)*charge;
    float pilot=envelope(age+.068,.126,.062)*charge;
    vec2 flow=p+vec2(c.s,-.077*t);
    vec4 n=dTap(flow*vec2(6.,8.));
    vec4 smoke=dTap(flow*vec2(14.,16.)+n.yw*1.7);
    float cloud=.28*n.r+.42*smoke.z+.3*n.b;
    float path=dx+.19*(y-.146)+.121*(n.y-.5);
    float vault=dLobe(path*6.)*smoothstep(.65,.93,y);
    float air=.18+.26*c.full+.16*c.high;
    vec3 sky=vec3(.041,.005,.014)+vec3(.106,.014,.018)*n.z*air;
    sky+=ruby*cloud*cloud*(.13+air*.36+vault*(air*.58+.47*scorch));
    sky+=hotAsh*vault*(.12*cloud+.43*pilot+.66*snap)*cloud;
    if(y<.43){
      float groundHeat=.37+.13*c.high+.19*(n.r+.53*smoke.x);
      float impact=dSpot(vec2(dx*19.,(y-.15)*35.));
      float lift=dSpot(vec2((dx+.12*(n.y-.5))*12.,(y-.183)*9.));
      sky+=magma(p,c,vent,scorch,.0);
      sky+=hotAsh*lift*(groundHeat*.29+scorch)*smoke.x;
      sky+=sunCore*impact*(1.97*snap+.5*scorch);
      if(c.full>.5){
        float travel=max(.0,age);
        float front=.265*travel;
        float pulse=dLobe((abs(dx)-front-.014*(smoke.x-.5))*46.);
        float falling=.146+.29*travel-.344*travel*travel;
        float scatter=dLobe((y-falling+.058*(n.x-.5))*28.);
        float flint=pulse*scatter*envelope(age-.162,.172,.68);
        sky+=brFlame(.56+.48*smoke.y)*flint*charge*(.48+.74*c.high);
        if(c.high>.5){
          // Charge spreads through a fixed seam and leaves the coarse
          // mineral veining visible after the strike.
          vec4 cleft=dTap(vec2(dx*21.+c.s,y*15.));
          float fissure=y-.118+.12*dx+.071*(cleft.z-.5)+.023*(cleft.y-.5);
          float spread=envelope(age-.098-1.29*abs(dx),.12,.5)*charge;
          float coals=dSoft(fissure*247.)+.32*dLobe(fissure*46.);
          sky+=brFlame(.27+.23*n.r+.62*spread)*coals*(.36+.87*cleft.g);
          sky+=ejecta(p,c,vent,scorch)*dFall(.284,.407,y);
        }
      }
    }
    if(age>-.11&&age<.23&&y>.125)sky+=conductor(p,vent,seed,c,age,charge);
    sky+=hotAsh*dDust(flow,39.,t,.109)*(.32+.64*c.full+scorch);
    if(c.high>.5){
      vec2 draft=flow+vec2(.021*sin(13.*y+t),-.055*t);
      sky+=sunCore*dDust(draft,58.,.92*t,.079)*(.26+.73*scorch);
    }
    return sky*(.58+.27*c.full+.15*c.high)*(.52+.48*smoothstep(.0,.119,y));
  }
`,a=`
`+v+w+k;var C=`
  struct Cast {
    float t; float s; float full; float high;
    float source; float aim; float rise; float tail;
    float cycle; float rest; float first; float next; float lapse;
  };
  float envelope(float t,float attack,float decay){
    return smoothstep(-attack,.0,t)*dFall(.0,decay,t);
  }
`,S=`  Cast readCast(){
    Cast c;
    c.full=step(2.5,uTier);c.high=step(3.5,uTier);c.s=uSeed*32.31;
    float speed=.905+.155*fract(uSeed*8.72);
    c.t=uAge*speed*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float seed=fract(5.11*uSeed);
    c.source=.167+.18*seed;
    float beat=.55,duration=.71;
    float x=c.source;
    float swing=.5+.5*sin(c.t*.86+c.s);
    c.rise=.0;
`,B=`    if(uB==.0){ // Instant, a fast local pinch
      beat=.39;duration=.49;
      x+=.105*smoothstep(.25,.69,c.t);
    }else if(uB==1.){ // Sorcery, a long lateral sweep
      beat=.91;duration=1.12;
      x=.09+.83*smoothstep(.22,1.89,c.t);
      x=mix(x,.13+.74*swing,smoothstep(2.,4.1,c.t));
    }else if(uB<=3.){ // Enchantment, a held layer or one attached to a flank
      beat=.82;duration=1.32;
      x=uB==3.?.119+.061*seed:.46+.148*sin(c.s+.54*c.t);
    }else{
      float open=smoothstep(.12,1.14,c.t);
      beat=.77;duration=.97;
      if(uB==4.){x=.49+.112*sin(c.s);beat=.64;}
      if(uB==5.){x=.63-.32*open;duration=1.22;}
      if(uB==6.){x+=.52*smoothstep(.57,1.27,c.t);beat=.86;}
      if(uB==7.){x=.17+.55*open;c.rise=.89;beat=.61;}
      if(uB==8.){x=.5;beat=1.03;}
      if(uB==9.){x=.09+.39*open;beat=.48;}
      if(uB==10.){x=.43;beat=1.02;c.rise=-1.;}
      if(uB==11.){x=.28+.45*smoothstep(.49,.87,c.t);duration=.52;}
      if(uB==12.){x=.63-.28*open;beat=.94;c.rise=-.44;}
      if(uB==13.){x=.26+.48*smoothstep(.6,1.,c.t);beat=.49;}
      if(uB==14.){x=.35;duration=1.42;c.rise=-.52;}
      if(uB==15.){x=.76;beat=.93;}
      if(uB==16.){x=.52+.24*cos(3.9*c.t);c.rise=.55;}
    }
`,L=`    if(uCut==1.)c.rise=1.;
    if(uCut==5.)x+=.132*smoothstep(.51,1.12,c.t);
    if(uCut==6.)x=mix(x,.19,.48);
    if(uCut==7.){x-=.176*smoothstep(beat,beat+.69,c.t);duration*=.74;}
    if(uCut==8.){x=mix(x,.144,.73);duration*=1.23;}
    if(uCut==9.)x+=.1*sin(2.3*c.t+c.s);
    if(uCut==10.)beat+=.16;
`,z=`    c.rest=smoothstep(1.86,3.14,c.t)*c.full;
    c.lapse=c.t-beat;
    c.first=envelope(c.lapse,uCut==4.?.12:beat*.92,duration);
    if(uCut==11.||uCut==3.||uB==11.||uB==13.){
      float echo=uCut==3.?.93:.5;
      c.first=max(c.first,.83*envelope(c.lapse-echo,.18,.62));
    }
    c.tail=envelope(c.lapse-(uCut==10.?.79:.57),.43,uCut==7.?.69:1.24)*c.full;
    float gap=3.69+1.32*seed+.44*uB*.1;
    float phase=mod(c.t-2.88,gap)-1.34;
    c.cycle=phase;
    float push=envelope(phase,.64,1.22);
    c.next=c.rest*(.22+.78*c.high)*push;
    c.aim=mix(x,.12+.76*swing,c.rest*(uB==3.||uCut==8.?.1:.64));
    c.aim=clamp(c.aim,.084,.916);
    return c;
  }
`;function F(m=B,x=L){return C+S+m+x+z}var l=F();var pe=`
  ${s}
  ${c}
  ${r}
  ${l}
${i}${n}${h}${d}${p}  ${a}
  ${o}
${u}    if(uB==.0)return strikeScene(p,c);
    if(uB==1.)return gustScene(p,c);
${g}`;export{pe as heatFront};
