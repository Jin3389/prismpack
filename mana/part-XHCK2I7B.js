import{a as c}from"./part-M4S23AO4.js";import{e as l,h as r,i as s}from"./part-TSWE62BF.js";import"./part-K4CUX6EG.js";var f=`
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
`,d=`  // The advancing front cuts a channel in fixed rock. Broad planes near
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
`,n=`${f}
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
`,h=`  float lipHeight(float x,float seed){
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
`,g=`  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(uAspect*x,uv.y);
`,v=`    float y=p.y;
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
`;var u=`
  const vec3 ironRed=vec3(.91,.173,.052);
  const vec3 fireGold=vec3(1.12,.51,.092);
  const vec3 whiteGold=vec3(1.19,1.03,.695);

  vec3 incandescent(float heat){
    float h=sat(heat);
    vec3 color=mix(vec3(.27,.042,.027),ironRed,smoothstep(.04,.48,h));
    color=mix(color,fireGold,smoothstep(.38,.77,h));
    return mix(color,whiteGold,smoothstep(.69,1.,h));
  }

  // Leave the high frequencies linear to keep the chipped profile angular.
  vec4 gritTap(vec2 uv){return texture2D(uNoise,(uv+.5)/256.);}
  float overhang(float x,float seed){
    vec4 a=gritTap(vec2(13.*x+seed,.13));
    vec4 b=gritTap(vec2(53.*x+seed,.25));
    vec4 c=gritTap(vec2(195.*x+seed,.85));
    return .907+.071*(a.r-.5)+.026*(b.g-.5)+.011*(c.b-.5)
      +.008*abs(2.*c.r-1.)-.021*dLobe((x-.23)*14.);
  }
  float conduit(float x,float seed){
    return .127-.025*clamp(3.9*x-.88,-1.,1.)+.018*sin(14.*x+seed)+.008*sin(33.*x+.43*seed);
  }

  // Per-tile relief comes from the nearest block. Only the *gap* uses
  // the second nearest. A heat front opens gaps without sliding the rock.
  struct Slab{float gap;float relief;float chip;float face;float seam;};
  Slab spall(vec2 uv){
    vec4 strata=gritTap(uv*1.48);
    vec4 chip=gritTap(uv*5.81+strata.br*.67);
    vec4 pores=gritTap(uv*18.+chip.ga*.65);
    vec4 pits=gritTap(uv*39.+pores.ga);
    vec2 tile=uv+.34*strata.rg+.154*chip.gr+.067*pores.rb+.03*pits.gr;
    vec2 id=floor(tile),f=fract(tile);
    float first=9.,second=9.;
    vec2 hit=vec2(.0);
    float value=.0;
    for(int j=-1;j<=1;j++){
      for(int i=-1;i<=1;i++){
        vec2 offset=vec2(float(i),float(j));
        vec4 pick=gritTap(id+offset);
        vec2 d=f-offset-(.117+.766*pick.rg);
        float dist=dot(d,d);
        if(dist<first){hit=d;value=pick.a;}
        second=min(second,max(dist,first));
        first=min(first,dist);
      }
    }
    Slab rock;
    rock.gap=sqrt(second)-sqrt(first)+.18*(chip.y-.5)+.053*(pores.z-.5)+.18*(value-.5);
    rock.chip=.46*strata.a+.26*chip.r+.28*pores.y;
    float cut=.67*chip.a+.33*pores.r-.5;
    rock.relief=.53+1.09*cut+.49*(pits.a-.5);
    float thin=abs(strata.g-.56+.42*cut+.14*(pits.g-.5));
    rock.seam=dFall(.014,.13,thin)*smoothstep(.33,.8,chip.b);
    float cleave=smoothstep(.0,.074,abs(cut+.093*(pits.a-.5)));
    rock.face=sat(.37*value+.68*hit.y+.22*hit.x+.34*strata.z+.39*rock.relief-.03);
    rock.face*=.42+.58*cleave;
    return rock;
  }

  vec3 slag(Slab r,float heat,float thin,float light){
    float seam=dFall(.003,.067,r.gap);
    float edge=dLobe((r.gap-.093)*21.);
    float face=(.18+.82*r.face)*(.11+1.54*r.relief);
    vec3 c=vec3(.082,.072,.094)*(.22+.42*r.chip);
    c+=vec3(.202,.181,.186)*face*(.49+.55*light);
    c*=.36+.64*smoothstep(.018,.25,r.gap);
    c+=ironRed*(.28*face+.26*edge)*light;
    float cut=heat*(.23+1.24*r.chip+.3*r.relief);
    float hot=dFall(.0,.033+.095*cut,r.gap)*smoothstep(.23,.76,cut);
    c=mix(c,incandescent(.66*cut+.22*seam),hot*thin);
    c+=ironRed*cut*(.056+.15*edge*thin+.26*r.seam);
    return c;
  }

  struct Fall {
    vec2 mouth;vec2 foot;
    float age;float since;float radius;float gather;float load;float impulse;
  };
  Fall releaseMelt(float x,float side,float time,float strength,Cast c){
    Fall f;
    f.mouth=vec2(x,overhang(x,c.s)-.018);
    f.foot=vec2(x+.0027*side,conduit(x+.0027*side,c.s));
    float scale=clamp(uAspect*uCard.x*29.,.66,1.);
    f.radius=(.0095+.0016*c.full+.0018*c.high)*scale*strength;
    f.age=time-(.646+.134*c.full+.064*c.high+.046*fract(c.s));
    float distance=f.mouth.y-f.foot.y-.052-1.31*f.radius;
    // dz/dt is .18 on both sides of the break. Only gravity acts in flight.
    float flight=(sqrt(.18*.18+5.48*distance)-.18)/2.74;
    f.since=f.age-flight;
    f.gather=smoothstep(-.722,.0,f.age);
    f.load=f.gather*dFall(.0,.24,f.age)*strength;
    f.impulse=envelope(f.since-.052,.052,.47)*strength;
    return f;
  }

  // Arch of dark basalt above a wedge of exposed material. The feed
  // moves obliquely down into the mouth, independent of the slab UV.
  vec3 crownMelt(vec3 air,vec2 p,Cast c,Fall a,Fall b){
    vec2 dx=p.x-vec2(a.mouth.x,b.mouth.x);
    float fullRoof=uB==2.?1.:.0;
    vec2 distance=abs(dx);
    float edge=overhang(p.x,c.s)-.018*dLobe(57.*dx.x)-.018*dLobe(58.*dx.y)*fullRoof;
    edge=mix(edge,a.mouth.y,dLobe(109.*dx.x));
    edge=mix(edge,b.mouth.y,dLobe(132.*dx.y)*fullRoof);
    float h=p.y-edge;
    float drain=a.load*dLobe(8.4*dx.x)+b.load*dLobe(8.4*dx.y);
    float furnace=.86*dLobe(dx.x*8.6)+fullRoof*.62*dLobe(dx.y*9.3);
    float glow=.5+.5*sin(.93*c.t+14.*p.x+c.s);
    float warmth=.18+.39*furnace+.84*drain+.144*glow;
    float reach=dLobe(h*15.);
    air+=ironRed*dLobe((p.y-.902)*13.)*(.036+.14*warmth);
    if(h<-.003)return air;
    vec2 world=vec2(p.x,1.-p.y);
    vec2 plate=mat2(.96,.28,-.28,.96)*world*vec2(16.,17.)+c.s;
    Slab r=spall(plate);
    float x=dx.x;
    float y=p.y-a.mouth.y;
    float v=.54*x+.84*y;
    float route=y-.36*x-.017*sin(x*29.)-.013*(r.chip-.5);
    float feed=dLobe(route*32.)*dFall(.064,.31,distance.x);
    float veinHeight=.914+.023*sin(17.*x+c.s)+.017*sin(49.*x);
    float bridge=dLobe((p.y-veinHeight)*25.)*(.24+.38*glow)*fullRoof;
    float arch=feed+.39*dLobe((h-.018)*27.)*furnace;
    float fire=warmth*(.46+.24*c.full+.19*c.high)+.21*feed+.44*bridge;
    vec3 rock=slag(r,fire*(.26+.42*reach+.89*arch+.49*bridge),.92,fire*reach+.39*feed);
    vec2 st=vec2(v*38.+c.t*1.23,route*102.)+c.s;
    vec4 flow=dTap(st),skin=gritTap(st*3.46+1.42*flow.zy);
    float rim=dLobe((h-.004)*208.);
    float tear=arch*(.94+.56*drain+.21*flow.y)+.32*rim;
    float choke=.55*smoothstep(.051,.14,distance.x)*smoothstep(.26,.68,r.gap);
    float expose=tear+.36*(r.relief-.49)-1.18*r.gap+.39*(skin.z-.5)-choke;
    float lava=smoothstep(.54,.93,expose)*(.48+.52*reach);
    float heat=.24+.22*tear+.21*flow.x+.147*drain+.23*(skin.g-.5)+.12*glow;
    vec3 vein=incandescent(heat);
    rock=mix(rock,vein,lava);
    float heel=dLobe(h*316.)*smoothstep(.32,.78,furnace*.41+.33*r.chip+.28*r.relief);
    rock+=incandescent(.29+.39*warmth)*heel*(.39+.31*drain);
    return mix(air,rock,smoothstep(-.001,.001,h));
  }

  // Moving glass below a fixed, overhanging bank. Transverse coordinates
  // follow the channel. Only the skin of the melt is carried downstream.
  vec3 bedMelt(vec3 air,vec2 p,Cast c,Fall a,Fall b,float cool){
    float y=p.y,t=c.t;
    float channel=conduit(p.x,c.s);
    float d=y-channel;
    vec2 dx=p.x-vec2(a.foot.x,b.foot.x);
    vec2 age=vec2(a.since,b.since);
    vec2 strength=vec2(a.radius,b.radius)/.0129;
    float impact=dot(vec2(a.impulse,b.impulse),vec2(dLobe(12.*dx.x),dLobe(13.*dx.y)));
    float aura=dLobe(11.*d);
    float breathe=.5+.5*sin(c.s+1.53*t);
    air+=ironRed*aura*(.071+.24*impact+.042*breathe);
    if(y>.31)return air;
    vec4 slope=gritTap(vec2(p.x*9.7+c.s,1.54));
    vec4 dome=gritTap(vec2(36.*p.x+c.s,.076));
    vec4 rim=gritTap(vec2(105.*p.x+c.s,.129));
    vec4 grit=gritTap(vec2(391.*p.x+c.s,.834));
    float edge=.011*(rim.r-.54)+.006*(grit.y-.46);
    float ridge=.193+.057*(slope.r-.46)+.032*(dome.g-.5)+.013*sin(p.x*17.+c.s);
    ridge=max(ridge,channel+.027+.017*rim.b)+edge;
    float base=smoothstep(-.0014,.0011,ridge-y);
    if(base<=.0)return air;
    vec2 plate=vec2(p.x-.5*uAspect,y*2.06)/(.78+2.47*y);
    plate=mat2(.949,-.315,.315,.949)*plate*13.+vec2(c.s,26.);
    Slab r=spall(plate);
    float along=1.61*abs(d)+.023*(r.chip-.5);
    vec2 since=age-2.09*abs(dx)-3.25*max(.0,along);
    float lead=envelope(since.x-.093,.093,.48)*strength.x+envelope(since.y-.093,.093,.48)*strength.y;
    float trail=envelope(since.x-.37,.37,1.14)*strength.x+envelope(since.y-.37,.37,1.14)*strength.y;
    // On wide screens the front can still be travelling when the next
    // cycle begins. Cool even the farthest seams continuously before wrap.
    float burn=(lead+.43*trail)*(.47+.27*c.full+.26*c.high)*cool;
    float dist=abs(d);
    float bank=dist+.041*(r.chip-.49)+.019*(r.relief-.49);
    float ash=dLobe(bank*13.);
    float hot=(.35+.12*c.full+.097*c.high+.1*breathe+.84*burn)*ash;
    vec3 rock=slag(r,hot,.94,.31*ash+.43*burn+.27*impact);
    // Submerged clinker and lava travel along the same bed at two speeds.
    vec2 uv=vec2(p.x*16.-.52*t,d*47.)+c.s;
    vec4 body=dTap(uv);
    vec4 crust=gritTap(vec2(p.x*42.-.53*t,d*137.)+.59*body.xy);
    vec4 fine=gritTap(uv*8.44+.87*crust.xy);
    float split=.55*body.b+.27*crust.g+.18*fine.a;
    float broken=dFall(.35,.52,split-.132*burn);
    float stream=dFall(.0,.037,bank-.014*impact);
    float exposed=dFall(.045,.32,r.gap-.21*stream);
    float layer=stream*smoothstep(.23,.73,.18*r.face+.69*stream+.31*exposed);
    layer*=1.-.78*smoothstep(.27,.68,r.gap)*dFall(.0,.48,r.chip);
    float heat=.22+.33*body.x+.31*crust.b+.18*fine.r+.091*breathe+.24*burn;
    vec3 liquid=incandescent(heat);
    liquid=mix(liquid,vec3(.164,.087,.077)*(.58+.81*crust.w)+ironRed*.07,broken);
    vec3 bed=mix(rock,liquid,layer);
    bed+=ironRed*dLobe(bank*18.)*(.076+.18*burn);
    float ridgeGlow=dLobe((ridge-y)*119.);
    bed*=.61+.39*smoothstep(.0,.051,ridge-y);
    bed+=ironRed*ridgeGlow*(.036+.097*r.relief)*(.69+.31*breathe+.32*burn);
    bed*=.56+.44*smoothstep(.0,.067,y);
    return mix(air,bed,base);
  }

  // The tip pulls the lower thread with it. The upper stub retracts towards
  // the stone, while a thinner tail remains in the wake of the falling mass.
  vec3 pendant(vec3 col,vec2 p,Fall f,float key){
    float t=f.age;
    float size=f.radius*f.gather;
    if(size<.0001||f.since>.038||abs(p.x-f.mouth.x)>.125)return col;
    float flight=max(.0,min(t,t-f.since));
    float speed=.18+2.74*flight;
    float stretch=sat(1.+1.5*t);
    float reach=.012*f.gather+.04*stretch*stretch*stretch+flight*(.18+1.37*flight);
    float x=p.x-mix(f.mouth.x,f.foot.x,sat(flight/(t-f.since)));
    float y=p.y-f.mouth.y+reach+.012*smoothstep(.0,.032,f.since);
    float steam=dSpot(vec2(x,y)*vec2(24.,19.));
    col+=ironRed*steam*.29*dFall(.0,.036,f.since)*f.gather;
    float down=f.mouth.y-p.y;
    if(t<.16&&down>-.017&&y>-.004){
      float pinch=smoothstep(-.25,.018,t);
      float width=size*(.41-.28*pinch+.71*dLobe(112.*down)+.39*dLobe(48.*y));
      float cut=.025-.022*smoothstep(.0,.154,t);
      width*=1.-.74*smoothstep(-.038,.0,t)*dLobe((down-cut)*144.);
      float field=abs(x)-width+.00043*sin(203.*down+t*31.);
      float core=1.-sat(abs(x)/max(.0002,width));
      float neck=dFall(.0,.0013,field)*smoothstep(-.011,.0,down);
      float hold=1.-smoothstep(.0,.162,t);
      float split=dFall(-.002,.002,down-cut);
      float heat=.46+.41*core+.081*sin(173.*down-19.*t);
      col=mix(col,incandescent(heat),neck*mix(1.,hold*split,smoothstep(-.011,.033,t))*f.gather);
    }
    if(abs(y)>.13)return col;
    float release=smoothstep(.0,.127,t);
    float pull=1.-smoothstep(.11,.61,t);
    float squash=smoothstep(.0,.032,f.since);
    float ry=size*(1.31-.72*squash);
    float u=y/ry;
    float tail=smoothstep(.0,1.53,u);
    // As the severed thread gathers into the head, a little momentum
    // remains in the tip. The leading edge still follows the ballistic arc.
    float tip=1.+tail*(.59+.55*pull)*(1.-squash)*(.59+.41*release);
    float taper=1.+tail*(1.17+1.49*pull);
    float bend=.16*tail*release*sin(7.1*t+.64*min(2.,u)+key);
    vec2 q=vec2((x/size+bend)*taper/(1.+1.5*squash),u/tip);
    vec4 film=gritTap(q*1.87+vec2(key+.36*t,.76*t));
    vec4 scale=gritTap(q*4.15+film.rg+key);
    float h=length(q)+.067*(film.w-.5)+.053*(scale.y-.5);
    float cover=dFall(.92,1.067,h)*dFall(.0,.032,f.since);
    float heat=.77+.19*film.b+.23*dSpot((q+vec2(.31,.27))*1.48)-.42*h*h+.19*(scale.b-.5);
    float scaled=film.r+.21*film.g+.18*sat(q.y)+.47*(scale.x-.5);
    float shell=smoothstep(.94,1.24,scaled)*smoothstep(-.68,.0,q.y);
    vec3 coal=mix(incandescent(heat),vec3(.42,.086,.049),shell);
    float rim=dLobe((h-.87)*8.)*sat(q.x+.12)*smoothstep(-.82,.0,-q.y);
    coal+=fireGold*rim*.57;
    float blur=dSpot(vec2(x/size,y/(.011+.013*speed)))*smoothstep(.0,.021,y);
    float chip=dSpot(vec2((x-.22*size)/(.23*size),(u-1.57-1.11*speed)*3.73));
    col+=(fireGold*.28*blur+fireGold*.69*chip)*release*dFall(.0,.036,f.since);
    return mix(col,coal,cover);
  }

  vec3 landing(vec3 col,vec2 p,Fall f,Cast c){
    float age=f.since;
    vec2 d=p-f.foot;
    if(f.radius<=.0||age<.0||age>1.03||abs(d.x)>.38||d.y>.31)return col;
    float scale=f.radius/.0129;
    float power=scale*envelope(age-.039,.039,.48);
    float light=dSpot(d*vec2(22.,58.));
    col+=ironRed*dSpot(d*vec2(8.,14.))*.33*power;
    col=mix(col,whiteGold,light*power);
    col+=fireGold*dSpot(d*vec2(9.,223.))*power*.69;
    float x=abs(d.x);
    float up=max(.0,age*(.49-1.25*age));
    vec4 fume=gritTap(d*vec2(134.,97.)-vec2(.0,6.43*age));
    float edge=d.y-up*(.38+1.14*smoothstep(.0,.09,x))-.026*(fume.b-.5);
    float fan=dLobe(edge*139.)*dFall(.0,.034+.31*age,x);
    float steam=dSpot(vec2(d.x*14.,(d.y-.166*age)*19.))*envelope(age-.22,.22,.78);
    col+=ironRed*steam*scale*(.072+.33*fume.a);
    col+=whiteGold*fan*power*(.42+.91*fume.g);
    for(int i=0;i<6;i++){
      if((i>=2&&c.full<.5)||(i>=4&&c.high<.5))break;
      float j=float(i);
      vec4 seed=gritTap(vec2(j+floor(c.s),47.));
      float life=age-.066*seed.a;
      float vx=(.071+.32*seed.g)*(i==0||i==3?-1.:1.)*(f.foot.x<uAspect*.5?1.:-1.);
      float vy=.44+.42*seed.r;
      vec2 delta=d-vec2(vx,vy-1.43*life)*life;
      vec2 axis=normalize(vec2(vx,vy-2.86*life));
      float h=dot(delta,axis);
      float off=dot(delta,vec2(-axis.y,axis.x));
      float dist=length(vec2(off,h*(.39+.25*seed.b)));
      float flash=smoothstep(.0,.026,life)*dFall(.38,.84,life)*smoothstep(-.024,.0,d.y);
      col+=incandescent(1.04-life)*flash*scale*(1.55*dLobe(dist/(.0015+.0018*seed.g))+.17*dLobe(137.*dist));
    }
    return col;
  }

  vec3 meltScene(vec2 p,Cast c){
    float t=c.t;
    float margin=uCard.x*uAspect;
    // Use the resting card's clearance. Moving or tilting the card never
    // changes a release already in flight. An attached aura has one mouth.
    float x=max(.5*uAspect-.36,clamp(.49*margin,.014,.071));
    float other=uB==2.?uAspect-x:x;
    float period=4.76+.73*fract(c.s);
    float time=mod(t,period);
    // Only T4 gets a smaller follow-up and later, lighter releases.
    float mainSize=t<period?1.:.74*c.high;
    Fall a=releaseMelt(x,1.,time,mainSize,c);
    Fall b=releaseMelt(other,-1.,time-1.43,(t<period?.74:.60)*c.high,c);
    vec2 drift=vec2(p.x*9.+c.s,p.y*6.-.217*t);
    vec4 wind=dTap(drift);
    vec4 smoke=dTap(drift*2.42+1.73*wind.xy-vec2(.049,.23)*t);
    vec4 soot=dTap(drift*6.45+2.3*smoke.rg-.67*t);
    float dust=.42*wind.b+.34*smoke.a+.24*soot.x;
    float gas=.48*smoke.b+.31*wind.g+.21*soot.a;
    float rise=.5+.5*sin(1.28*t+c.s-7.*p.x);
    vec3 air=mix(vec3(.028,.021,.039),vec3(.18,.138,.19),dust*dust);
    float up=dLobe((p.y-.183)*5.8),down=dLobe((p.y-.868)*8.6);
    float lit=smoothstep(.29,.82,gas)*(.31+.56*rise);
    air+=(ironRed*.17+vec3(.37,.13,.052)*lit)*(up+.48*down);
    air+=fireGold*up*lit*.24*smoothstep(.47,.83,dust);
    // Worn columns on the far side of the cavern. Their slanted joint
    // system stays put as ash and furnace light pass up the rock.
    if(p.y>.58||p.y<.38){
      float farSide=step(.5,p.y);
      float z=mix(p.y,1.-p.y,farSide);
      float key=c.s+19.6*farSide;
      float u=p.x-(.36+.19*farSide)*z;
      vec4 mass=gritTap(vec2(p.x*10.+key,4.21));
      vec4 plane=gritTap(vec2(u*32.+key,z*13.));
      vec4 flake=gritTap(vec2(u*123.+key,39.*z)+1.8*plane.ag);
      vec4 chip=gritTap(vec2(234.*u+key,122.*z)+1.43*flake.rg);
      float slope=.249-.059*farSide+.081*(mass.x-.5)+.037*(plane.r-.5);
      float rim=slope+.016*(flake.x-.5)+.007*(chip.x-.5);
      float crest=rim-z;
      float face=.25+.56*plane.b+.43*flake.b+.17*chip.g;
      float split=abs(plane.r-.49+.26*(flake.y-.5)+.19*(chip.g-.5));
      vec3 basalt=vec3(.136,.101,.138)*face*(.67+.57*split);
      float depth=dLobe(crest*14.);
      float crack=dLobe(split*24.);
      float charge=.43+.31*gas+.46*rise;
      basalt+=ironRed*(.087+.17*plane.r+.23*crack*flake.r)*depth*charge;
      air=mix(air,basalt,.76*smoothstep(-.002,.004,crest));
      air+=fireGold*dLobe(crest*81.)*(.073+.22*flake.y*gas)*rise;
    }
    if(c.full>.5&&p.y<.57){
      vec2 loft=p+vec2(.014*sin(12.*p.y-.7*t),-.074*t);
      float flake=dDust(loft,17.,1.21*t,.036)*dLobe((p.y-.267)*8.);
      air+=fireGold*flake*(.49+.43*c.high);
    }
    if(p.y>.68)air=crownMelt(air,p,c,a,b);
    if(p.y<.56)air=bedMelt(air,p,c,a,b,dFall(period-.59,period,time));
    air=pendant(air,p,a,c.s);
    air=landing(air,p,a,c);
    if(c.high>.5){
      air=pendant(air,p,b,c.s+11.);
      air=landing(air,p,b,c);
    }
    return air*(.77+.148*c.full+.082*c.high);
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
`,x=`  vec3 gustScene(vec2 p,Cast c){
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
`,a=b+x;var m=`  float channelOffset(float d,float seed){
    vec2 uv=vec2(d*16.+seed,seed*.53);
    vec4 a=dTap(uv),b=dTap(uv*3.89),f=dTap(uv*12.76);
    return .096*(a.x-.5)+.029*(b.y-.5)+.011*(f.w-.5);
  }
`;var y=`  vec3 conductor(vec2 p,float ground,float seed,Cast c,float age,float charge){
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
`,o=`
`+m+y+k;var oe=`
  ${l}
  ${r}
  ${s}
  ${c}
${i}${d}${n}${h}${p}  ${o}
  ${a}
  ${u}
${g}    if(uB==.0)return strikeScene(p,c);
    if(uB==1.)return gustScene(p,c);
    if(uB==2.||uB==3.)return meltScene(p,c);
${v}`;export{oe as heatFront};
