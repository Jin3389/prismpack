import{l as e}from"./cinders-Ib2SXoRB.js";const a=`  const vec3 hotAsh=vec3(1.,.315,.037);
  const vec3 ruby=vec3(.97,.045,.009);
  const vec3 sunCore=vec3(1.07,.92,.62);
`,o=`  // The advancing front cuts a channel in fixed rock. Broad planes near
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
`,l=`${e}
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
`,c=`  float lipHeight(float x,float seed){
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
`,s=`  // One row per launch direction. An ejected coal loses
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
`,r=`  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(uAspect*x,uv.y);
`,f=`    float y=p.y;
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
`;export{c as a,r as b,s as e,a as h,o as m,l as p,f as v};
