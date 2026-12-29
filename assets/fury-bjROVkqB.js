import{d as e}from"./response-C80Kpzje.js";import{m as t,f as o}from"./heat-D0didjbR.js";import"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-CICN-gF-.js";import"./index-CMG8OuQ1.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C9ZYMJ0m.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BNLf_9H2.js";import"./ProofRedraw-DtKgzPQi.js";const b=e+t+o+`
  const vec3 coke=vec3(.026,.009,.025);
  const vec3 soot=vec3(.118,.099,.165);
  const vec3 scarlet=vec3(.9,.085,.044);
  const vec3 copper=vec3(1.15,.364,.056);
  const vec3 straw=vec3(1.123,.855,.465);

  // The fluid is carried by a one-way jet. Integrate an extra push during
  // release. Smoke uses the same impulse, delayed and damped.
  float carry(float t){
    return .136*t+.078*smoothstep(.17,.63,t)+.292*smoothstep(.778,1.51,t);
  }
  float afterfire(float d,Cast c){
    float arrive=c.cycle-.98*d;
    return c.rest*envelope(arrive,.21,.585)*(.45+.55*c.high);
  }

  // Contact surface in the oblique frame of the moving gas.
  vec3 furnace(vec3 bg,vec2 p,Cast c){
    float t=c.t;
    float x=p.x;
    float y=p.y;
    float brace=smoothstep(.285,.857,t);

    float released=smoothstep(.825,1.137,t);
    float advance=smoothstep(.025,.53,t);
    float reach=.26*(advance-1.)+.044*brace-.017;
    float focus=envelope(t-.825,.271,.18);
    // The extra T3 head drives pressure at the bank, not a second jet beyond it.
    float pressure=reach+released*(.082*c.full+.33*c.high);
    float scorch=afterfire(x,c);
    float drive=envelope(t-.962-1.01*x,.17,.714);
    float loaded=envelope(t-.67,.53,.415);
    float feed=advance*(.081+.232*c.full+.13*c.high)+.55*drive+.27*scorch+.24*loaded;
    float flare=envelope(t-.921,.112,.396)*c.high;
    float split=smoothstep(.805,1.151,t)*c.high;
    float thrust=carry(t);

    // The underside presses against a dense cloud. Compression is local,
    // and released gas peels the soot away from the path of the flame.
    vec2 st=p;
    float dent=dLobe(y*13.);
    st.x-=(.052*brace+.011*focus+.017*scorch)*dent-.018;
    float width=split*(.037+.024*flare+.053*max(.0,x)+.011*scorch);
    st.y-=width*.57*clamp(y*13.,-1.,1.);
    vec4 coarse=billow(st*vec2(12.,8.6)+c.s-.079*t,t*.46);
    vec4 relief=dTap(spin2(.48)*st*48.+2.17*coarse.xy+c.s);
    vec4 fine=dTap(spin2(-.35)*st*119.+1.66*relief.wz+.51*coarse.ba);
    float warp=.146*(coarse.g-.5)+.034*(relief.x-.5)+.011*(fine.z-.5);
    if(c.high<.5){
      // Sample an intact surface along its tangent only. Volumetric noise
      // still shades the soot, but cannot open isolated pockets behind it.
      vec4 seam=dTap(vec2(15.8*y-.19*t,c.s+5.8*y-.046*t));
      float grain=dTap(vec2(72.*y+2.08*seam.z+.41*t,c.s+41.*y-.2*t)).w;
      warp=.049*(seam.x-.5)+.025*(grain-.5);
    }
    float front=st.x+warp+.174*st.y;
    float cut=abs(y+.43*warp)-width;
    float wall=min(front,cut+.118*(1.-split));
    float density=smoothstep(.229,.742,.58*coarse.x+.32*relief.y+.1*fine.a);
    float shade=.26+.86*density;
    float flow=max(.0,x);
    float radius=.066+.33*flow;
    float sun=dLobe(y/radius);
    float bank=smoothstep(-.028,.01,wall);
    float hot=dSoft(wall*42.);
    float touched=smoothstep(-.06,.009,pressure-x+.43*front);
    // An intact bank stops emissive fuel and cinders. Pressure can still
    // spread sideways as a delayed line of heat along the contact surface.
    float air=1.;
    float spread=.0;
    if(c.high<.5){
      air=dFall(-.012,.005,wall);
      float side=abs(y+.17*warp);
      float wave=envelope(t-1.036-2.65*side,.161,.43);
      float pulse=c.rest*envelope(c.cycle-2.65*side,.21,.585);
      spread=c.full*touched*dLobe(side*9.4)*(.86*wave+.48*pulse);
    }
    float rimheat=(.21+.65*feed+.93*focus+1.26*flare+.47*scorch)*touched*sun+.53*spread;
    vec3 cloud=mix(coke,soot,.13+.88*density);
    cloud+=scarlet*(.11+.32*rimheat)*hot*shade;
    vec3 col=mix(bg,cloud,bank);
    col+=copper*hot*rimheat*(.23+.69*relief.b)*shade;
    col+=straw*edgeLight(wall,.0023)*rimheat*(.12+.69*fine.b);
    col+=scarlet*sun*dSoft(8.*front)*(.122+.51*rimheat)*shade;

    // The hot and cool layers have different ages, but the same path.
    // The smoke lags, curls outwards and gradually rises above the current.
    float curved=y-.101*x*x;
    float wake=carry(max(.0,t-.212))*.659;
    vec2 cloudUV=vec2(x-wake,curved-.033*flow-.016*t);
    vec4 smoke=forgeFlow(cloudUV*vec2(5.6,15.)+c.s);
    float trail=curved+.128*(smoke.r-.5)+.062*(smoke.z-.5);
    float linger=smoothstep(.12,.687,t)*(.075+.104*c.full+.08*c.high);
    float roll=linger+.48*envelope(t-1.28-.94*x,.24,.98);
    float veil=dLobe(trail*11.)*(.31+.78*smoke.w)*dFall(-.02,.13,x-pressure);
    col+=roll*veil*air*(scarlet*(.26+.63*smoke.r)+copper*dLobe(33.*trail)*smoke.a);

    // Fuel narrows against resistance, then expands beyond the break.
    float throat=dLobe(x*23.);
    float beam=.018+.009*c.full+.009*c.high+.008*focus;
    float breadth=beam*(1.-.43*throat*split)+split*(.098*flow+.002);
    // The stalled flow fans out locally. Do not scale the rest of the jet.
    float pressed=spread*smoothstep(-.092,-.007,wall);
    breadth*=1.+.34*pressed;
    float swirl=.035+.2*abs(x)+.064*max(.0,x)*split;
    float peel=(.31+.69*c.high)*smoothstep(.015,.138,x);
    float expanding=.294*flow*peel+.34*max(.0,-x);
    curved*=1.-.39*pressed;
    vec2 drift=vec2(x-thrust,curved);
    vec4 flowA=forgeFlow(drift*vec2(6.5,21.)+c.s);
    vec2 fold=vec2(drift.x-.014*flowA.y,curved+swirl*(flowA.r-.5));
    vec4 flowB=dTap(fold*vec2(15.,68.)+2.13*flowA.yz);
    vec4 thin=dTap(fold*vec2(34.,176.)+2.1*flowA.yx+.84*flowB.zw);
    float dye=.53*flowA.w+.322*flowB.x+.148*thin.g;
    float flame=fold.y+swirl*(.42*(flowB.b-.5)+.193*(thin.r-.5));
    float spit=pressure-x+.077*(dye-.5)-7.53*flame*flame;
    if(c.high<.5){
      // Round the nose onto the *same* warped face that receives its light.
      float stop=-.006-wall;
      float blend=max(.0,.014-abs(stop-spit));
      spit=min(stop,spit)-(.25/.014)*blend*blend;
    }
    float nose=smoothstep(-.025,.019,spit);
    float tip=dLobe((spit-.002)*41.)*dLobe(flame*14.);
    float reachAir=dFall(-.014,.118,wall)*air;
    float n=flame/breadth;
    float filling=.84-abs(n)*.71+(dye-.5)*1.91;
    float body=smoothstep(-.13,1.21,filling);
    float core=dLobe(n*2.14)*(.29+.9*flowA.x);
    float tongues=dLobe(5.7*(filling-.49))*smoothstep(.26,.69,flowB.z);
    float line=flame+.028*(flowA.y-.5)+.009*(flowB.w-.5);
    float spine=dSoft(line*222.)*dLobe(n)*(.15+.88*thin.z);
    float occlusion=smoothstep(-.006,.013,wall);
    float aim=feed*nose*reachAir*(1.-.67*occlusion);
    float curl=fold.y+.022*(flowB.x-.5)+.005*(thin.b-.5);
    float tongue=curl-.038*(flowA.x-.42)-.009-expanding*(.24+.39*(flowB.z-.5));
    float lower=curl+.031*(flowA.b-.31)+.009+.038*flow+expanding*.31;
    float grit=.36*flowB.w+.64*thin.w;
    float flamelets=.82*dLobe(204.*tongue)+.57*dLobe(386.*lower);
    float ionised=dSoft(327.*curl);
    float corona=(dLobe(92.*tongue)+.37*dLobe(138.*lower));
    float foil=ionised*(.33+.93*flowB.z)+grit*flamelets;
    float tinder=corona*(.22+.63*flowA.g);
    float hotCore=(.46*foil+.71*flamelets+.22*tinder);
    vec3 orchid=vec3(.24,.12,.23);
    col+=orchid*aim*dLobe(19.*curl);
    col+=mix(copper,straw,.65)*tinder*.37*aim;
    vec3 jetLight=vec3(1.21,.979,.633);
    float filament=dLobe(149.*tongue)*(.38+.82*grit)+.4*dLobe(182.*lower);
    col+=jetLight*aim*(hotCore*(.84+1.77*grit)+filament*(.61+.74*drive));
    col+=scarlet*feed*dSoft(n*.68)*(.09+.12*smoke.z)*nose*air;
    col+=brFlame(aim*(.027+.55*body+.41*core+.38*spine+.35*tongues+.37*foil));
    col+=copper*tongues*aim*(.09+.59*flowB.g);
    float tongueTip=flame+.044*(flowA.z-.5)+.022*(flowB.x-.5);
    float radial=abs(tongueTip)/breadth;
    float rim=dSoft(4.41*(radial-1.33))+.38*dSoft(5.7*(radial-2.13));
    float bristle=aim*rim*(.36+1.27*grit);
    col+=mix(scarlet,straw,smoothstep(.11,.87,thin.b))*bristle;
    col+=jetLight*drive*aim*dSoft(412.*curl)*(.37+.91*thin.z);
    float plume=split*peel*nose;
    float power=plume*dLobe(10.*trail)*(.41+.53*drive);
    float ashShape=smoothstep(.29,.68,.34*relief.z+.24*coarse.y+.42*smoke.z);
    col+=mix(scarlet,copper,flowA.r)*power*(.24+.57*grit);
    col*=1.-.51*power*ashShape;
    col+=straw*power*ashShape*dLobe(119.*(trail+.12*(smoke.g-.5)))*(.46+.92*grit);
    col+=straw*tip*feed*(.49+.36*dye)*reachAir;
    col+=jetLight*flare*dSpot(p*vec2(15.,42.))*(.68+.66*thin.r);

    // Chipped material nearer the lens cuts in front of the plume.
    float charred=smoothstep(.009,.034,wall)*dSoft(21.*front);
    float crack=wall+.0045*(fine.x-.49)+.011*(relief.z-.5)*(1.-c.high);
    col=mix(col,cloud+scarlet*.124*relief.r,charred*shade*.81);
    float ion=.4+.7*feed+.82*drive+.77*scorch;
    float sideLight=ion*touched*sun*(.057+1.25*smoothstep(.37,.84,relief.z));
    col+=sideLight*(copper*dLobe((crack-.003)*144.)*.61+straw*edgeLight(crack,.00105));
    col+=straw*focus*dSpot(vec2((x-.02)*68.,y*83.))*.87*air;
    // A scatter of cooling cinders drawn out along the stream.
    vec2 wind=vec2(x-.84*thrust+c.s,curved-.021*t+.004*sin(x*21.-2.67*t));
    float spark=motes(wind.yx*vec2(64.,22.),2.38,.64,t*1.62);
    col+=straw*spark*(.87+3.76*feed)*veil*air;
    if(c.high>.5){
      vec2 slivers=vec2(x-1.42*thrust,curved-.038*t-.013*sin(12.*x-.88*t));
      float trailAsh=motes(slivers.yx*vec2(43.,10.2),2.7,.823,t*1.34);
      col+=mix(copper,straw,flowB.b)*trailAsh*sun*(.62+1.94*drive+.94*scorch)*nose;
    }
    float settle=smoothstep(1.38,2.76,t);
    col=mix(bg,col,1.-settle*(.235-.21*scorch));
    return col;
  }

  // Sliding reflected heat catches the edge of the lower ash bank. The
  // strata stay put. Only the much lighter soot and embers are entrained.
  vec3 ashBank(vec3 bg,vec2 p,Cast c){
    float t=c.t;
    float x=p.x;
    float y=p.y;
    float pressure=envelope(t-.65,.514,.48);
    float flash=envelope(t-1.09-.65*x,.16,.73)*(.31+.22*c.full+.47*c.high);
    float hit=afterfire(x+.176,c);
    float base=(.052+.167*c.full+.159*c.high)*smoothstep(.38,1.11,t);
    float heat=base+.39*pressure+.98*flash+.37*hit;
    vec2 v=vec2(x,y-.133*x+.38*x*x);
    vec4 strata=billow(v*vec2(7.7,18.)+c.s,.019*t);
    vec4 crack=dTap(spin2(.57)*v*vec2(48.,81.)+2.51*strata.yw);
    float edge=v.y+.109*(strata.x-.5)+.029*(strata.y-.5)+.012*(crack.z-.5);
    float shelter=smoothstep(-.056,.0,edge);
    float beam=.28+.72*dLobe(5.9*(x-.32*(t-1.1)));
    float glimmer=heat*(.27+.47*strata.z+.32*crack.w);
    vec3 bed=bg+soot*(.18+.71*strata.y)*shelter;
    bed+=scarlet*.43*dLobe(edge*13.)*heat*(.23+.71*strata.x);
    // Running heat goes through the ash, and is occluded by live fire.
    // The footprint shears with the strata rather than sliding with them.
    vec2 mark=v-vec2(.0,.028-.005*(crack.w-.5)-.007*(strata.y-.5));
    float wash=.44*pressure+.79*flash+.56*hit;
    vec3 hotStamp=impression(vec3(.0),mark,c,copper,.37+.66*crack.x,wash,
                   (.55+.64*strata.w)*(1.-.38*shelter));
    vec2 q=vec2(x-.62*carry(t)+c.s,v.y-.035*t);
    vec4 air=forgeFlow(q*vec2(6.1,21.));
    float drag=edge+.084*(air.r-.5);
    float smoke=dLobe(21.*drag)*(.28+.91*air.w);
    float flicker=.16+.61*air.g+.39*crack.g;
    bed+=smoke*brFlame((.24*heat+.13*air.g)*flicker)*(.28+beam);
    bed*=.32+.68*shelter;
    vec4 flint=dTap(spin2(.82)*v*173.+1.17*crack.zy);
    float coals=dSoft((edge+.003*(flint.r-.49))*166.)*smoothstep(.26,.68,.67*crack.y+.33*flint.b);
    bed+=edgeLight(edge,.0014)*copper*glimmer*(.18+.67*crack.r+.34*flash);
    bed+=mix(copper,straw,flint.r)*coals*heat*(.58+.73*flicker);
    float slit=dSoft(216.*(edge-.028*(crack.y-.5)));
    bed+=straw*heat*slit*(.13+.73*flicker)*smoothstep(.42,.77,flint.y);
    if(c.high>.5){
      vec4 vapor=dTap(q*vec2(19.,73.)+air.gb*2.31);
      float upper=v.y-.039+.16*(air.a-.5)+.033*(vapor.b-.5);
      float tail=dSoft(52.*upper)*smoothstep(.32,.69,.51*vapor.y+.49*air.g);
      bed+=mix(scarlet,straw,vapor.r)*tail*heat*(.16+.71*heat);
      float shimmer=dLobe(16.3*upper)*smoothstep(.39,.74,vapor.z);
      bed+=scarlet*.32*shimmer*heat;
    }
    if(c.full>.5){
      float ash=motes(q.yx*vec2(34.,19.),1.78,.821,t);
      bed+=copper*ash*(.49+.96*heat)*dLobe(7.2*edge);
      float tongue=drag-.042*(crack.x-.53);
      bed+=brFlame(.64*glimmer)*dLobe(tongue*57.)*shelter*(.13+.82*air.w);
    }
    bed=mix(bg,bed,.29+.71*smoothstep(.35,.89,t-.64*x));
    return bed+hotStamp*(1.-.51*shelter);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float t=c.t;
    vec2 drift=p-vec2(.021*t,.011*t);
    vec4 cloud=dTap(spin2(.54)*drift*7.6+c.s);
    float bias=dLobe((uv.x-.118-.064*cloud.x)*4.2);
    float flame=.087+.136*c.high+.42*envelope(t-.791-.55*p.x,.337,.74);
    vec3 col=coke+soot*(.3+.52*cloud.z)+scarlet*bias*flame*(.21+.43*cloud.g);
    if(c.full>.5){
      float flank=smoothstep(.224,.471,abs(uv.x-.5));
      vec2 q=p+vec2(.016*t,-.061*t);
      vec4 wisp=forgeFlow(q*vec2(8.7,6.9)+c.s);
      float shadow=dLobe(5.*(p.y-.64-.11*(wisp.z-.5)));
      float draft=smoothstep(.31,.68,.31*cloud.r+.69*wisp.z);
      float wash=.17+.46*shadow+.71*flame;
      col+=flank*wash*draft*mix(soot,scarlet,bias*.49);
      col+=copper*flank*motes(q*31.+c.s,1.88,.818,t)*(.53+.56*flame);
    }
    float crest=headroom()-.016;
    if(p.y>crest-.332){
      vec2 q=vec2(p.x+.092*uAspect,p.y-crest);
      vec2 jet=spin2(-.293)*q;
      col=mix(col,furnace(col,jet,c),smoothstep(crest-.332,crest-.136,p.y));
    }
    float foot=ground()-.028;
    if(p.y<foot+.223){
      col=mix(col,ashBank(col,p-vec2(.0,foot),c),dFall(foot+.094,foot+.223,p.y));
    }
    col+=copper*motes((drift.yx+cloud.xz*.007)*30.+c.s,1.37,.919,t*.89)*flame;
    col=strike(col,p,c,copper,.198+.33*p.x,cloud.r,flame+afterfire(p.x,c));
    return col*(.32+.68*smoothstep(.048,.147,p.y));
  }
`;export{b as fury};
