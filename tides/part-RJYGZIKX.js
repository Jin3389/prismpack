import{a as r}from"./part-UKJP4T3P.js";import{f as a,g as l,h as s}from"./part-4DCZ4OXU.js";var c=`  // Keep the entire scatter kernel inside the cell, even at maximum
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

`;var i=`  const vec3 cobalt=vec3(.035,.258,.87);
  const vec3 pool=vec3(.053,.754,1.);
  const vec3 gleam=vec3(.68,1.01,1.13);
  const vec3 lilac=vec3(.374,.167,.93);
`,f=`  // Fold the ray twice through moving facets. Adjacent ridges compress
  // in one direction and spread out in the other as the pressure passes.
  vec2 blueNet(vec2 p,float t){
    vec4 f=dTap(p+vec2(.26*t,-.23*t));
    vec4 q=dTap(p*1.85+.96*f.xz+vec2(-.33*t,.42*t));
    vec4 m=dTap(p*.64+1.2*q.wz+vec2(-.15*t,.123*t));
    vec2 n=.58*f.xy+.32*q.zw+.1*m.xw;
    float a=dSoft((n.x+.11*n.y-.589)*27.);
    float b=dSoft((n.y-.473)*23.);
    return vec2(.56*a+.37*b+.84*a*b,m.z+.32*q.w);
  }
`,n=`  // A suspended drop is a thick lens. The optically displaced texture
  // terminates at the silhouette; an off-axis glint moves with the normal.
  vec3 dropLens(vec3 farLight,vec2 p,vec2 extent,float bank,float t,float bend,float live){
    vec2 q=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p/extent;
    float belly=1.+.18*q.x-.09*q.x*q.x;
    q.y*=belly;
    q.y+=bend*(q.x*q.x-.39)+.055*sin(5.*q.x-1.72*t);
    float h=dot(q,q);
    // At T2 the narrow silver reflection can travel by a full pixel
    // between samples. Filter before the silhouette branch, conserving
    // its integrated brightness as the lens tilts toward the camera.
    float footprint=uTier<2.5?fwidth(h):.0;
    if(h>1.31)return farLight;
    float nz=sqrt(max(.001,1.-h));
    vec2 normal=q*vec2(.54,1.);
    vec2 uv=normal*(1.32-.93*nz)+vec2(.31*t,-.23*t);
    vec2 light=blueNet(uv*1.56,.59*t);
    vec4 film=dTap(uv*vec2(3.,6.6)+.78*light);
    float rim=dLobe((h-.886-.04*film.x)*16.);
    float silver=dLobe((h-.977)*42.);
    if(uTier<2.5){
      float spread=inversesqrt(1.+309.*footprint*footprint);
      silver=spread*dLobe((h-.971)*42.*spread);
    }
    float ray=dLobe((q.y-.42-.17*q.x+.34*film.y)*6.3);
    float fire=dSpot((normal-vec2(-.17,.73))*vec2(8.,6.));
    float flare=dLobe((q.y+.64-.37*q.x)*9.)*dLobe((q.x-.15)*2.7);
    vec3 core=vec3(.002,.014,.092)+.21*lilac*film.w+.23*cobalt*light.y;
    core+=pool*(light.x*(.14+.29*nz)+.35*ray+.22*film.x*q.y*q.y);
    core+=gleam*(.14*ray*light.y+fire*1.67+flare*(.33+.61*film.x));
    core=mix(core,farLight,.17*nz)+pool*rim*(.31+.66*film.y);
    core+=gleam*silver*(.31+.59*abs(q.y));
    float feather=max(.0,.61*footprint-.029);
    return mix(farLight+pool*dLobe((h-1.)*6.)*.26,core*live,dFall(.973-feather,1.032+feather,h));
  }
`,p=`  // The wide sorcery carries a long rolling wave.
  vec3 tideEdge(vec3 base,vec2 p,Cast c,float low,float power,float late){
    // The second projection is upside down, never laterally reversed.
    // It samples the same swell a fraction later, through a deeper layer.
    float center=c.aim;
    float dx=p.x-center*uAspect;
    float t=c.t;
    float local=dx*6.6;
    float cut=dLobe(local);
    float slope=.116*(low*2.-1.);
    float push=power*(.54+.46*cut);
    vec2 n=tmSurface(p.x+.051*low,t-.22*low,.26+.44*push,c.s);
    float roll=sin(local*1.32-.63*t+.19*low)*cut;
    float bump=.049*roll+.032*cut-.017*dLobe((local+.94)*1.56);
    float h=.879+n.x*(.91-.29*low)+dx*slope*.62+bump*(.66+.39*push)*(1.-.39*low);
    float v=p.y-h;

    float dep=max(.0,-v);
    // Only the crest follows the wave velocity. Deeper caustics are in
    // water coordinates with a small, depth-dependent refractive offset.
    float surface=dLobe(dep*11.);
    float lensX=p.x-.031*n.y-.024*cut*roll-.12*center*uAspect;
    vec2 ref=vec2(lensX*8.6-.39*t,(dep-(h-.882)*(.87-.61*surface))*22.+.34*t);
    vec4 lens=dTap(ref*.82);
    float grazing=dLobe((v-.001)*132.);
    float radius=.057;
    float pinch=dLobe((dx+v*.32)/radius);
    float load=.33+.64*push+.21*late;
    vec3 scatter=pool*grazing*(.39+.8*lens.y)*load;
    scatter+=gleam*dLobe(v*518.)*(.33+.62*lens.g+.38*push);
    scatter+=pool*dLobe(v*23.)*(.12+.22*cut)*load;
    // A thin underside catches the light where the crest turns over.
    vec4 riffle=dTap(vec2(lensX*53.-.73*t,dep*43.+.25*t)+lens.wz);
    float lip=dLobe((v+.008+.009*riffle.z+.006*n.y)*351.);
    float streak=smoothstep(.37,.77,lens.b+.33*riffle.r);
    scatter+=gleam*lip*streak*(.21+.59*cut)*c.full;
    if(v<.008){
      vec2 net=blueNet(ref*.79+.55*lens.rg,.46*t);
      float rays=dLobe((dx-dep*(.46+.27*n.y))*14.);
      float lines=dTap(vec2((lensX+.4*dep)*52.-.31*t,lens.x*.7+t*.085)).x;
      vec3 underside=vec3(.004,.029,.107)+cobalt*(.24+.39*net.y)*load;
      underside+=pool*(net.x*(.34+.51*push)+.31*rays*lines+.18*cut);
      underside+=gleam*(.23+.67*pinch)*push*net.x*lines;
      underside*=1.-.59*dLobe((v+.006)*198.)*(.31+.69*streak);
      base=mix(base,underside,dFall(-.004,.003,v)*dFall(.056,.233,dep));
    }
    if(c.high>.5){
      float minor=h+.033-.026*cut*(.35+late)+.009*sin(p.x*23.+1.24*t+c.s);
      float membrane=dLobe((p.y-minor+.004*n.y)*306.);
      scatter+=(lilac*.52+pool*.81)*membrane*(.32+.84*lens.b)*(.26+late);
      scatter+=gleam*pinch*dLobe(v*34.)*late*(.34+grazing);
    }
    return base+scatter;
  }
`,d=`  // The current holds several standing folds for enchantments. Curvature
  // controls both the deflection and the narrow edge facing the light.
  vec3 pleats(vec2 p,vec3 sky,Cast c,float power){
    float seed=c.s,t=c.t;
    float y=p.y;
    // A crease runs down the sheet. Aperture follows a slower travelling
    // compression, so a bright accent can never teleport the fold.
    float flow=t-.91*(1.-y);
    float x=p.x+.048*sin(6.3*y+.79*flow+seed)+.022*sin(12.*y-.54*flow);
    float slow=.5+.5*sin(flow*.73+seed);
    float load=envelope(c.lapse-.51*(1.-y),.78,1.56)+.63*c.rest*envelope(c.cycle-.51*(1.-y),.73,1.31);
    float width=.087+.025*sin(flow*.86+seed)-.028*load;
    float bend=uB==3.?.123:.36;
    float dx=x-uAspect*bend-(1.-y)*.54;
    vec4 g=dTap(vec2(19.*dx-.29*t,y*4.+seed));
    vec4 f=dTap(vec2(57.*dx+.42*g.x+.21*t,y*7.-.34*t));
    vec4 ripple=dTap(vec2(84.*dx,17.*y+1.31*t)+.73*g.xw+.42*f.rg);
    float wave=dx+.023*(g.y-.5)+.009*(f.g-.5)+.004*(ripple.x-.5);
    float d=abs(wave);
    float first=dLobe(d*26.)+.17*dLobe(d*11.);
    float second=dLobe((wave-.11+.041*slow+.018*load)*36.)*c.full;
    float third=dLobe((wave+width)*51.)*c.high;
    float light=first+.67*second+.91*third;
    float edge=dLobe((wave+.011*f.y)*317.);
    float ray=dLobe((f.x*.54+.46*g.z-.49)*13.);
    float beam=.53*g.z+.67*f.y*f.y+.35*ray;
    float contact=dLobe((d-.02)*41.)*c.high*(c.next+c.tail);
    vec3 tint=mix(cobalt,lilac,.5+.45*sin(17.*dx+t));
    float foldShadow=dLobe((wave-.008-.008*f.b)*104.);
    float ridge=dLobe((wave-.013*g.y+.018)*402.)*smoothstep(.23,.69,f.y+.27*g.x);
    float refraction=wave+.027*(ripple.g-.5)+.036*(g.z-.5);
    float hair=dLobe((refraction+.033)*307.)*smoothstep(.25,.79,ripple.y+.29*f.z);
    float facet=.5+.5*smoothstep(.21,.73,.66*f.g+.34*ripple.b);
    sky+=tint*light*(.49+.64*beam)*(1.-.69*foldShadow)*(.64+.47*facet);
    sky+=pool*light*(.19+.61*power)*beam*(1.-.53*foldShadow);
    sky+=gleam*hair*(.15+.35*load)*c.full;
    sky+=gleam*ridge*(.21+.63*beam)*(.54+.49*load);
    sky+=gleam*(edge*(.28+.65*f.x)+.29*ray*light+.55*contact);
    if(c.high>.5){
      float turn=.039*sin(4.7*y-.81*flow+seed);
      float fold=dLobe((dx-width+turn+.013*g.y)*87.);
      float focus=dSoft((wave-turn+.044)*132.);
      sky+=pool*fold*(.33+.68*f.g)*(.48+.83*power)+gleam*focus*(.33+g.z)*(.29+power);
      float ribs=dLobe((wave+width-.009*f.z)*336.);
      sky+=(.42*gleam+.58*lilac)*ribs*(.33+.69*g.y)*(.31+.64*power);
    }
    return sky;
  }
`,h=`${c}
  // The opening and the later return share one phase. Slow down
  // through the far turn without crossfading two unrelated positions.
  float currentAt(float t,float seed){
    float u=max(.0,t-.104);
    float phase=.94*u+.71*(1.-exp2(-1.29*u))+.56*smoothstep(.0,1.6,u);
    float reach=.38-smoothstep(1.84,3.81,u)*(.088+.034*sin(.53*u+seed));
    return .5-reach*cos(phase);
  }
  // A single suspended lens cannot split and reform on the creature's
  // echo. Keep one pressure peak and let the field alpha take it away.
  Cast tideCast(){
    Cast c=readCast();
    if(uB>=4. && c.full<.5){
      float beat=c.t-c.lapse;
      float attack=uCut==4.?.12:beat*.92;
      c.first=smoothstep(-attack,.0,c.lapse)*(1.-.73*smoothstep(.0,1.36,c.lapse));
      // Carry the two quick gestures across the crest with a long
      // deceleration. Preserve mirroring and the offset of the side cast.
      if(uB==11.||uB==13.){
        float glide=smoothstep(.13,1.34,c.t);
        float aim=uB==11.?.28+.45*glide:.26+.48*glide;
        c.aim=uCut==6.?mix(aim,.19,.48):aim;
      }
    }
    return c;
  }
  vec3 renderScene(vec2 uv){
    Cast c=tideCast();
    float t=c.t;
    float seed=c.s;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(x*uAspect,uv.y);
    float top=uv.y;
    float l=.5+.5*sin(.88*t+seed+.6*sin(.63*t));
    float high=c.high,full=c.full;
    float power=c.first+.32*c.tail+.68*c.next+.19*c.rest*l;
    float answer=high*(.12+.89*c.tail+.66*c.next+.23*l);
    float lower=mix(c.source,1.-c.aim,.77);
    if(uB==1.){
      c.aim=currentAt(t,seed);
      lower=currentAt(t-.22,seed);
    }
    if(uB==.0){
      // Hold one impact point while the wave expands. The pool shares it.
      float anchor=.19+.52*fract(uSeed*5.11);
      c.aim=anchor;
      lower=anchor;
    }
    float shift=(x-lower)*uAspect;
    float focus=.027+.038*power+.016*full;

    vec2 flow=p+vec2(seed+.013*sin(.68*t),-.018*t);
    vec4 veil=dTap(flow*vec2(6.,4.));
    vec3 sky=vec3(.004,.011,.049)+vec3(.014,.048,.122)*veil.g;
    sky+=lilac*dLobe((x-.08)*3.71)*(.04+.19*veil.w)*(.26+full);
    // Fan of light follows the same aperture as the upper lens.
    float through=1.05-top;
    float ray=(p.x-uAspect*c.aim)/(.27+through);
    vec4 prism=dTap(vec2(ray*13.1+.16*t+.26*veil.g,.11*t+seed));
    float sun=dLobe((ray-(lower-c.aim)*uAspect)*3.56);
    float line=prism.y*prism.y*.7+.22*prism.w;
    sky+=cobalt*sun*(.13+.28*line+.28*power);
    sky+=pool*sun*line*(.075+.22*power+.13*full);
    float breath=.13+.46*full+.4*high+.62*c.first+.39*c.next;
    if(top<.37){
      float perspective=1./(.65+3.5*top);
      vec2 st=vec2((p.x-.21)*14.,top*21.)*perspective;
      st.x+=.37*sin(.59*t+seed+top*8.)+.61*shift+seed;
      vec2 caustic=blueNet(st+vec2(.18*t,-.29*t),t);
      float landing=dLobe((shift+.024*(caustic.y-.54))/focus);
      float spread=dLobe(shift*5.)*(.46+.54*landing);
      float catchment=envelope(c.lapse-.49-.39*abs(shift),.26,.64);
      float focusLight=spread*(.23*full+.68*catchment+.58*c.next+.31*c.tail);
      float depth=dFall(.19,.358,top);
      float glass=.41+.43*caustic.y+.7*focusLight;
      sky+=depth*(pool*(.33+.46*caustic.x)*focusLight+(.63*pool+.37*gleam)*caustic.x*glass*(.17+.33*breath));
      if(high>.5){
        float echo=dLobe((shift-.038*sin(t*1.3+top*13.))*16.);
        sky+=depth*echo*(gleam*.34+pool*.39)*answer*caustic.x;
      }
    }
`,v=`      if(top>.54)sky=pointBreak(sky,p,c);
      if(top<.36)sky+=pressureWake(p,c,veil.zw);
`,u=`      if(top>.54)sky=tideEdge(sky,p,c,.0,power,answer);
      if(high>.5&&top<.36){
        c.aim=lower;
        float shear=.018*sin(18.*top+.82*t+seed)+.018*(veil.w-.5);
        sky=mix(sky,tideEdge(sky,vec2(p.x+shear,1.-p.y),c,1.,answer,power),.58*dFall(.193,.346,top));
      }
`,g=`      sky=pleats(p,sky,c,power);
      if(high>.5&&top<.37){
        c.t-=.31;c.lapse-=.31;c.cycle-=.31;
        sky+=.42*pleats(vec2(p.x+.041*(veil.b-.5),1.-top),vec3(0.),c,answer)*dFall(.203,.37,top);
      }
`,m=`      float toss=.024*c.rise*(.5+.5*sin(.92*t+seed));
      float y=.892+.014*sin(1.19*t+seed)+toss;
      float bank=.128*sin(1.17*t+seed)+.12*c.rise;
      float width=(.073+.039*full+.026*high)*(.86+.16*l+.34*power);
      float tip=.039+.012*full+.012*high+.008*power;
      float origin=mix(c.aim,.5,.54);
      // Keep the cap in the visible headroom on a tall phone.
      y=min(y,.987-tip-.41*abs(bank)*width);
      width=min(width,uAspect*.389);
      if(top>.64){
        vec2 q=p-vec2(origin*uAspect,y);
        sky+=pool*dSpot(q*vec2(5.,11.))*(.16+.26*power);
        // Retain transmitted sky as pressure dissipates. Blackening
        // the film first leaves a dark duplicate during the final fade.
        float transmission=full>.5?breath:.58+.17*c.first;
        sky=dropLens(sky,q,vec2(width,tip),bank,t,.32+.31*l,transmission);
        if(high>.5){
          vec2 child=q-vec2(-.164*cos(.96*t+seed),-.033+.046*sin(1.92*t+seed));
          sky=dropLens(sky,child,vec2(.033,.019)*(.64+.51*answer),-.44,.86*t,.064,.84+.35*power);
        }
      }
      if(high>.5&&top<.36){
        vec2 q=p-vec2(lower*uAspect,.134-.017*cos(t+seed));
        sky=dropLens(sky,q,vec2(.086+.036*answer,.042),-bank,t+.94,-.52,.83+.52*answer);
      }
`,y=`    float glint=uB>=4.?dDust(flow,41.,.81*t,.115):sunPollen(flow*38.,.81*t);
    sky+=gleam*glint*(.15+.4*full+.38*power);
    if(full>.5)sky+=tmFilm(p,.041,t,13.8,.76,.0)*(.37+.46*answer);
    if(high>.5)sky+=tmFilm(p,.071,t+5.66,8.32,.91,.0)*(.5+.5*c.next);
    return sky*(.52+.26*full+.16*high+.24*power)
      *(.52+.48*smoothstep(.0,.143,top));
  }
`;var x=`
  float splashAge(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float splashEnergy(Cast c){
    return c.t<2.88?.69+.18*c.full+.13*c.high:c.full*(.42+.35*c.high);
  }
`,b=`  vec3 sprayFan(vec2 q,float age,float power,Cast c){
    // Invert a ballistic trajectory. Each launch velocity carries the
    // same grain through ascent, apex and descent. Clip beneath the crest.
    float flight=clamp(age+.035,.044,.88);
    vec2 v=vec2(q.x,q.y+.53*flight*flight)/flight;
    float fan=dLobe((abs(v.x)-.24)*4.3)*dLobe((v.y-.285)*8.6);
    float live=smoothstep(.0,.12,age)*dFall(.5,.83,age);
    float w=.22+.43*flight;
    vec3 beads=tmSpray(v*.173+c.s,.0,.0,1.,c.s);
    if(c.high>.5)beads+=.66*tmSpray(v*.278+1.62*c.s,.4,.0,1.,c.s);
    return beads*fan*live*power*(3.76-w)*smoothstep(-.013,.011,q.y);
  }
`,w=`  vec3 pointBreak(vec3 sky,vec2 p,Cast c){
    float age=splashAge(c);
    float energy=splashEnergy(c);
    float t=c.t;
    float dx=p.x-c.aim*uAspect;
    vec2 swell=tmSurface(p.x,t,.31,c.s);
    float sea=.894+.69*swell.x+.029*dx;
    float y=p.y-sea;
    float travel=abs(dx)*(.988+.094*sign(dx));
    float farTime=age-travel*2.72;
    // A single depression hands its volume to a rising jet and then a
    // trailing wave. The return begins when the cavity is nearly closed.
    float push=envelope(age,.201,.286)*energy;
    float rebound=envelope(age-.369,.247,.452)*energy;
    if(uCut==3.&&c.t<2.88){
      push+=.72*envelope(age-.93,.124,.227);
      rebound+=.63*envelope(age-1.274,.22,.41);
    }
    float run=max(.0,age);
    float flank=travel-.031-.202*run;
    float shoulder=dLobe(flank*38.)*envelope(age-.121,.234,.708)*energy;
    float tilt=clamp(dx*21.,-1.,1.);
    shoulder*=.85+.19*tilt;
    float ray=dLobe((dx-.009*swell.y)*27.);
    float wake=sin(11.1*farTime+.32*swell.y)*envelope(farTime-.222,.24,1.13);
    wake*=energy*(.77-.36*tilt)*dFall(.03,.39,travel);
    float offset=dx-(.032*run+.012*swell.y)*smoothstep(.097,.61,age);
    float h=-.059*push*dLobe(dx*28.)+.046*rebound*dLobe(offset*36.);
    h-=.015*rebound*dLobe((offset+.031)*31.);
    h+=.032*shoulder+.016*wake;
    vec4 foam=dTap(vec2(p.x*51.-.66*t,c.s+.43*t));
    h+=(foam.x-.5)*(.021*shoulder+.009*abs(wake)+.012*rebound*ray);
    float v=y-h;
    // Estimate sheet slope for grazing highlights and the caustic below.
    float slope=.69*swell.y+64.1*dx*push*dLobe(dx*28.)-82.65*offset*rebound*dLobe(offset*36.);
    slope-=64.*flank*shoulder*sign(dx);
    slope=1.36*slope/(.97+abs(slope));
    float steep=abs(slope)/(1.+abs(slope));
    float depth=max(.0,-v);
    float crest=shoulder+.88*abs(wake)+.52*ray*rebound;
    float pressure=dLobe((age-.18-depth*1.37)*6.4)*energy;
    float spread=.022+.39*depth;
    float shaft=dLobe((dx+.016*slope)/spread)*pressure;
    float pass=dLobe((depth-.052-.057*run)*12.)*ray*envelope(age-.32,.6,1.04);
    float activeWater=.14+.17*c.full+.12*c.high+.49*push;
    if(v<.009){
      vec2 bent=vec2((dx-.023*slope)*16.,depth*23.)+vec2(.32*t,-.41*t);
      vec2 net=blueNet(bent,.62*t);
      vec3 deep=vec3(.003,.026,.113)+cobalt*(.19+.32*net.y)*activeWater;
      deep+=pool*(.12*steep+.17*crest+.32*shaft+.17*pass*energy);
      deep+=net.x*(pool*(.21+.27*crest)+gleam*(.11+.73*shaft));
      float vein=dLobe((depth-.014-.018*steep-.013*foam.z)*108.);
      deep+=vein*(pool*.54+gleam*.19)*(.13+crest+.32*steep);
      sky=mix(sky,deep,dFall(-.005,.003,v)*dFall(.047,.232,depth));
    }
    if(c.high>.5&&depth<.164){
      // A glancing caustic on the far side lags the main wave.
      float refracted=depth-.038-.029*steep-.021*(foam.y-.5);
      float breath=dLobe((dx+.14*sin(.77*t+c.s))*13.);
      float trace=dLobe(refracted*89.)*smoothstep(.001,.023,depth);
      sky+=pool*trace*(.08+.39*breath+.35*crest)*foam.r;
    }
    float skim=dSoft(v*182.);
    float edge=dLobe(v*(496.-138.*steep));
    float lip=dLobe((v+.009+.013*foam.b+.003*slope)*287.);
    sky*=1.-.44*dLobe((v+.007)*161.)*(.44+.56*foam.w);
    sky+=gleam*lip*(.16+.41*crest)*smoothstep(.16,.67,foam.z)*c.full;
    sky+=pool*(skim*(.29+.61*foam.r+.39*crest)+dLobe(v*32.)*(.09+.26*crest));
    sky+=gleam*edge*(.19+.58*foam.z+steep+.65*crest);
    sky+=gleam*dSpot(vec2(dx*32.,v*41.))*push*1.15;
    sky+=gleam*skim*shoulder*foam.b*(.37+.91*c.high);
    if(c.full>.5&&age>.06&&age<.97){
      sky+=sprayFan(vec2(dx,y),age-.11,energy,c)*smoothstep(-.007,.007,v);
    }
    return sky;
  }
`,k=`  vec3 pressureWake(vec2 p,Cast c,vec2 veil){
    float a=splashAge(c)-.351;

    float energy=splashEnergy(c);
    vec2 q=p-vec2(c.aim*uAspect,.143);
    vec2 surface=vec2(q.x,2.46*q.y+.17*q.x);
    float radius=length(surface);
    float delay=a-2.74*radius;
    float strength=energy*envelope(a-.25,.31,1.17);
    float fold=dLobe((delay+.024*(veil.x-.5))*22.);
    vec4 broken=dTap(surface*24.+vec2(.17*c.t,-.28*c.t));
    float focus=dSpot(surface*vec2(23.,11.))*envelope(a,.115,.48);
    float flicker=smoothstep(.21,.83,broken.r+.25*veil.y);
    vec3 light=pool*fold*flicker*(.19+.41*c.full);
    if(c.high>.5){
      float back=dSoft((delay-.171-.053*broken.x)*41.);
      light+=gleam*(.14+.69*broken.y)*back*flicker;
      light+=pool*.41*dLobe(delay*6.)*broken.w;
    }
    if(uCut==3.&&c.t<2.88)focus+=.56*dSpot(surface*vec2(23.,11.))*envelope(a-.93,.112,.44);
    return (light*strength+gleam*focus*energy*.77)*dFall(.192,.348,p.y);
  }
`,o=x+b+w+k;var M=`
  ${a}
  ${l}
  ${s}
  ${r}
${i}${f}${n}  ${o}
${p}${d}${h}    if(uB==.0){
${v}    }else if(uB==1.){
${u}    }else if(uB<=3.){
${g}    }else{
${m}    }
${y}`;export{M as tideLens};
