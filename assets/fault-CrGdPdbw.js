import{a as e}from"./air-CWBKj6JX.js";import{f as t}from"./particles-DPyuo4lO.js";import"./optics-Do5rthWM.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const p=e+t+`
  const vec3 amber=vec3(1.08,.58,.184);
  const vec3 ochre=vec3(.48,.212,.069);
  const vec3 sun=vec3(1.1,.928,.65);

  // A thrust fault has a broken upper lip, a lit set of cut faces and strata
  // exposed along the fault. All three depend on the same displaced edge.
  vec3 crag(vec3 bg,vec2 p,float k,float depth,float load,float light,float pressure){
    if(p.y>.133)return bg;
    // Finer, quieter relief on the far wall. Bed, fractures and the
    // contour stay in the same rest frame even during the impact.
    p*=1.+.79*depth;
    vec2 q=vec2(p.x,k+.32*p.x);
    vec4 wide=dTap(q*14.);
    vec4 chip=dTap(q*66.+wide.zy*.85);
    vec4 grit=dTap(q*193.+chip.xy*.64);
    float line=.104*(wide.x-.52)+.031*(chip.y-.47)+.008*(grit.x-.57);
    float d=p.y-line;
    if(d>.064)return bg;
    vec2 st=vec2(p.x+.26*p.y+k,p.y-.33*p.x+.37*k);
    vec4 face=dTap(st*vec2(30.,7.));
    vec4 broken=dTap(st*vec2(77.,21.)+.91*face.wy);
    vec4 grain=dTap(st*vec2(204.,92.)+1.13*broken.xz);
    float ledge=st.y+(.044*face.r+.012*broken.z+.005*grain.g);
    vec4 bed=dTap(vec2(st.x*20.,ledge*187.));
    float fracture=abs(.63*face.y+.26*broken.w+.11*grain.b-.53);
    float split=dFall(.007,.043,fracture);
    float lit=smoothstep(.24,.81,.54*chip.x+.46*face.b+.67*(broken.x-.5));
    float textureValue=(.41+.73*bed.x+.34*grain.z)*(.47+1.18*face.z);
    float edge=dSoft(d*192.);
    float rim=lit*(.27+.84*broken.w)*(.32+.95*grain.x);
    vec3 stone=mix(vec3(.029,.023,.035),vec3(.235,.121,.057),lit)*textureValue;
    stone+=ochre*(.31*bed.z+.63*rim)*dLobe(d*23.)*(.26+light);
    stone*=1.-split*.71;
    stone+=mix(amber,sun,rim*.67)*edge*(.18+rim)*(.52+light);
    // The mineral seam is inside the exposed face. Its peak stops at
    // the same chipped lip that occludes the drifting powder.
    float cut=dSoft(77.*fracture)*(.51+grain.g)*dLobe(d*14.);
    stone+=amber*load*cut;
    stone+=sun*load*.42*dSoft(189.*fracture)*dLobe((d+.018)*23.)*broken.x;
    // T4 only. Stress travels through the exposed crystal veins. The
    // branching face, its contact shadow and the hot edge never separate.
    if(pressure>.001){
      float quartz=abs(.67*face.y+.28*broken.w+.05*grain.b-.53);
      float band=dSoft(quartz*19.);
      float trace=dSoft(quartz*98.);
      float inset=dFall(.081,.207,-d);
      float chiplight=(.42+.94*broken.r)*(.53+.65*grain.x);
      float facets=.05*lit+.172*band+.63*trace+.28*edge;
      stone+=mix(amber,sun,.53*trace)*facets*chiplight*pressure*inset;
      stone+=ochre*pressure*(.08+.32*bed.y)*dLobe(d*13.);
    }
    stone=mix(stone,vec3(.365,.237,.18)+amber*.16*light,depth);
    return mix(bg,stone,dFall(-.0014,.0014,d))+amber*.13*light*dLobe(d*57.);
  }

  // Two oblique spurs overlap at different depths. Their chipped
  // edges are static in rock space. Only the light crosses the gap.
  vec3 spur(vec3 sky,vec2 p,float seed,float depth,float light){
    if(p.y>.105)return sky;
    vec4 face=dTap(p*vec2(37.,8.)+seed);
    vec4 fold=dTap(p*vec2(88.,34.)+.61*face.xy+seed);
    float y=p.y-.109*(face.b-.51)-.041*(fold.x-.5);
    if(y>.02)return sky;
    float slab=p.y-.19*p.x+.028*face.w+.014*fold.g;
    vec4 bed=dTap(vec2(p.x*51.,slab*175.)+seed);
    float e=y-.01*(bed.b-.5);
    float tilt=smoothstep(.15,.79,.67*face.y+.33*fold.z);
    float split=dSoft(31.*(.71*face.y+.29*fold.z-.54));
    vec3 wall=mix(vec3(.026,.018,.024),vec3(.295,.147,.062),tilt);
    wall*=(.46+.99*bed.x)*(.44+.97*fold.r)*(1.-.74*split);
    wall+=ochre*light*dLobe(e*16.)*(.29+.8*tilt)*bed.y;
    wall=mix(wall,vec3(.331,.172,.11),depth);
    wall+=amber*dSoft(e*237.)*(.12+.59*tilt)*light;
    return mix(sky,wall,dFall(-.0017,.0017,e));
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t,k=c.s,dt=c.lapse;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=abs(p.x),a=x/uAspect;
    float hit=envelope(dt,.092,.49);
    // Rock is already in the pass when the card turns. Only the last
    // short slip travels. The nearer lip stops before the far rim.
    float thrust=smoothstep(.29,.87,t)-.08*smoothstep(.87,1.19,t);
    float heave=.61+.25*thrust;
    float rimLift=.785+.055*smoothstep(.49,1.12,t);
    float seat=.42+.42*smoothstep(.29,.72,t);
    float quake=.83*hit+.38*c.next;
    // The fracture starts below the card, propagates up both faces and
    // reaches the high ridge last. Afterward sunlight rakes the relief.
    float high=c.high*smoothstep(.28,.58,t);
    float pathY=max(.0,p.y-.154);
    float shock=envelope(dt+.044-.51*pathY-.34*x,.119,.46);
    float catchSun=.5+.5*sin(1.28*t+13.*p.x-6.*p.y+k);
    float pressure=high*(.16+1.36*shock+.37*catchSun+.43*c.next);
    float sunY=summit()+.063;
    float w=p.x+.072;
    float shaft=dLobe((p.x+.07+.13*sin(.63*t+.085*k)+.21*(p.y-.68))*11.)*c.rest;
    vec4 mist=inkCloud(vec2(p.x*5.+k-.14*t,p.y*9.+.09*t));
    vec3 bg=mix(vec3(.015,.013,.022),vec3(.116,.072,.072),p.y);
    vec3 distant=bg;
    if(p.y>.42){
      vec2 sky=vec2(w,p.y-sunY);
      float haze=dLobe(7.6*sky.y);
      vec4 cloud=bank(sky*vec2(4.,11.)+vec2(.18*t,0.),t,k);
      float light=haze*(.54+cloud.g+.33*hit+.14*c.next);
      bg+=mix(vec3(.277,.166,.136),amber,smoothstep(.59,.81,cloud.r))*light;
      bg+=sun*(.62*dSpot(sky*vec2(8.,16.))+.83*dSoft(66.*length(sky)))*light;
      if(high>.0){
        float rift=envelope(dt-.409,.23,.83);
        float angle=(p.x+.072)/(.067+max(.0,-sky.y));
        vec4 shaftNoise=dTap(vec2(4.6*angle-.21*t,k+.12*t));
        float glint=dSpot(vec2((p.x+.072)*12.,sky.y*16.));
        float spill=smoothstep(.002,.094,-sky.y)*dLobe(.92*angle);
        bg+=sun*(glint*.65+shaftNoise.b*shaftNoise.b*.37*haze*spill)*(.57+.96*rift+.28*c.next)*high;
      }
      float r=p.y-sunY+.052;
      bg=crag(bg,vec2(p.x,r+.093-1.31*x*x),k+1.7,.61,.0,.34,.0);
      bg=crag(bg,vec2(p.x,r+.14-2.54*x*x-.067*rimLift),k+4.6,.29,.19*quake,.47+.32*hit+.24*shaft,.48*pressure);
      float shade=dTap(vec2((w/(.12+abs(sky.y))+.026*t)*6.,4.+k)).x;
      bg+=amber*.105*shade*dFall(-.15,.005,sky.y)*light;
    }
    bg=mix(distant,bg,smoothstep(.42,.67,p.y));
    if(p.y>.15&&p.y<.78){
      float wash=.44+.29*shaft+.31*quake;
      vec3 pass=spur(bg,vec2(p.x,p.y-.482+.46*p.x),k+21.,.38,wash);
      pass=spur(pass,vec2(-p.x,p.y-.391-.71*p.x),k+26.,.18,wash);
      bg=mix(bg,pass,smoothstep(.15,.24,p.y)*dFall(.69,.78,p.y));
    }
    // The card drops into a saddle between two opposed ledges.
    float mass=.104+.088*c.full+.119*c.high;
    float rise=mass*heave;
    float slip=.57+.27*smoothstep(.37,.91,t);
    float ground=contact()-.052;
    float y=p.y-ground;
    float cliff=smoothstep(.09,.62,a+.043*sin(12.*p.x+k));
    float flash=.26+.76*quake+.24*c.tail+.29*shaft;
    vec2 wall=vec2(p.x-(smoothstep(-.103,.103,p.x)*.032-.016)*heave,y-.046-(.19+rise)*cliff);
    bg=crag(bg,wall,k+14.,.064,.51*quake,flash,pressure);
    if(c.full>.5)
      bg=crag(bg,vec2(p.x+.032*slip,y+.046-(.133+.76*mass*slip)*cliff),k+7.,.0,.71*quake,.69*flash,pressure*.82);

    // The front advances in perspective. Uneven bright rock, a rolling
    // curtain of dust and coarser grains all trail the same wave.
    float v=y-.052*cliff;
    float path=length(vec2(p.x*.76,v*1.7));
    float impulse=dt-path*.97;
    float wake=envelope(impulse-.17,.24,.94);
    float burst=envelope(impulse,.082,.28);
    float swell=envelope(c.cycle-.7*path,.42,.94)*c.rest;
    float dust=.0;
    float ledge=.139+1.03*x*x+.046*seat;
    if(v<.4){
      float roll=.91*smoothstep(.59,1.49,t);
      vec4 sheet=bank(vec2(p.x*9.,v*15.-.16*t)-vec2(p.x*2.4,1.)*roll,t,k);
      // Dust starts at the break and rolls along the banks. Its shadow
      // stays below it and is covered by the near ledge, never added on top.
      float toe=p.y-ledge+.044;
      float height=.021+.051*wake+.038*cliff;
      float suspension=toe-height+.094*(sheet.g-.48);
      float body=dLobe(suspension*(20.-6.*wake))*smoothstep(-.044,.031,toe);
      dust=body*(.07+.11*c.full+.67*wake+.12*swell)*(.14+1.07*sheet.r);
      vec3 powder=mix(ochre,sun,.12+.52*sheet.z);
      bg*=1.-.28*wake*dLobe((toe-.01)*27.);
      bg=mix(bg,powder*(.53+.28*burst+.17*swell),min(.63,dust));
      // A short travelling edge catches the fracture on successive rock
      // faces. Distance to the viewer changes the scale, not the elevation.
      float phase=dt-.016-.79*x;
      float snap=envelope(phase,.091,.39);
      float glitter=dLobe((x-.141-.081*sin(t*.72+k))*18.);
      float seam=.076+.47*snap+.12*swell+.18*c.rest*glitter;
      float load=(.39+.47*c.full+.48*c.high)*seam;
      bg=crag(bg,vec2(p.x,toe),k+27.,.0,load,.21+.23*flash+.63*snap+.12*glitter,pressure*.66);
      float spray=envelope(dt-.229,.31,.67);
      vec2 puffs=vec2(p.x/(1.+.41*roll),toe-.112*roll);
      bg+=amber*spray*motes(puffs*vec2(37.,49.),.92,.48,t)*dLobe((toe-.11)*12.);
    }
    float plumes=dLobe((x-.215)*10.)*(.11+.94*c.tail+.41*c.next);
    bg+=amber*shaft*.094*(.26+mist.g)*dLobe(3.72*(p.y-.59));
    bg+=ochre*plumes*(.24+.87*mist.r)*dLobe((y-.29)*4.6);
    vec2 soil=vec2(p.x-.07*p.x*heave,p.y-.093*heave);
    float above=smoothstep(-.011,.054,p.y-ledge+.044);
    bg+=drift(soil,vec2(-.009,.031),t,sun,(.29*mist.x+.52*dust+.38*plumes)*above);
    if(c.high>.5){
      float age=clamp(dt+.084,.0,1.5);
      vec2 debris=vec2(p.x/(1.+.93*min(age,1.3)),v-.58*age+.49*age*age);
      float fly=envelope(dt-.34,.45,1.04);
      bg+=sun*(.92+1.47*fly)*above*motes(debris*vec2(33.,39.),1.,.43,t)*fly*dLobe(debris.y*11.);
      bg+=sun*.47*above*dDust(soil+vec2(-.008*t,.021*t),24.,t,.047)*(.32+dust);
    }
    return bg*(.49+.51*smoothstep(.03,.196,p.y))*(.75+.25*c.full);
  }
`;export{p as fault};
