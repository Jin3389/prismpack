import{w as l}from"./optics-Do5rthWM.js";import{t as a}from"./triadMotion-BQbb19Zr.js";import{t as o}from"./water-CQFUn7d7.js";import"./impulse-D0co8lya.js";const i=`  const vec3 pearl=vec3(1.07,1.03,.89);
  const vec3 golden=vec3(1.17,.842,.322);
  const vec3 teal=vec3(.096,.757,.753);
  const vec3 milk=vec3(.573,.859,1.);
  const vec3 sprout=vec3(.391,.833,.274);`,s=`  struct Fall{
    float t;float e;float k;float weight;float full;float high;
    float light;float spray;float bloom;float pulse;float y;float sun;
  };
  Fall blossom(Passage s){
    Fall w;
    w.t=s.t;w.e=s.event;w.k=s.seed;
    w.full=s.full;w.high=s.high;w.weight=s.weight;
    w.sun=uB==6.?.763:uB==3.?.312:.595;
    float first=dFall(2.33,3.73,w.t);
    w.light=pulse3(w.e+.254,.49,.83)*w.weight;
    w.spray=pulse3(w.e-.015,.227,.87)*w.weight;
    w.pulse=pulse3(w.e-.46,.43,1.13)*w.weight;
    float rest=.55+.132*w.full+.079*w.high;
    float motion=.054*sin(w.t*1.77+w.k)+.026*sin(w.t*2.43);
    w.bloom=(rest+motion)*mix(1.,smoothstep(-.134,.611,w.e),first)+.193*w.pulse;
    w.y=.108+.0036*sin(w.t*1.93+w.k)+.005*w.pulse;
    return w;
  }`,c=`  vec3 falls(vec2 uv,Fall w){
    float y=uv.y;
    float x=uv.x;
    vec4 bed=dTap(vec2(x*5.2,w.k+.73));
    vec4 stone=dTap(vec2(x*16.+bed.y,y*6.1+w.k));
    float height=.913+.033*bed.x+.017*bed.b-.024*bed.y;
    float drop=height-y;
    float light=w.light;
    float focus=(x-w.sun)*uAspect;
    float sun=dSoft(focus*11.8);
    float slope=smoothstep(.0,.46,drop);
    float lane=x+(x-.5)*(.127*slope-.024*sin(w.k));
    float path=lane+.013*sin(13.*lane+2.4*w.k+5.*y)+.017*(stone.x-.5);
    // Falls stretch as they descend. Use cumulative flight time at each
    // height and translate at fixed rate, even during the first surge.
    float flight=sqrt(max(.002,.012+drop));
    float time=flight-.89*w.t;
    vec4 rock=dTap(vec2(path*8.71,w.k));
    vec4 strata=dTap(vec2(path*26.1+rock.r,3.21*drop+w.k));
    float cleft=.74*rock.y+.26*strata.z;
    float source=smoothstep(.161,.548,cleft+.142*sun);
    vec4 surge=dTap(vec2(path*16.82+1.36*rock.w,1.86*time+w.k));
    float line=path+.013*(surge.r-.5)+.008*(strata.b-.5);
    vec4 churn=dTap(vec2(path*18.1+1.4*surge.x,flight*9.2-4.6*w.t));
    vec4 lace=dTap(vec2(path*84.+churn.x,flight*22.1-12.7*w.t)+churn.gb);
    line+=.009*(churn.y-.5)*smoothstep(.0,.09,drop);
    vec4 streams=dTap(vec2(line*53.+.53*surge.g,3.9*time+.31*surge.b));
    vec4 bead=dTap(vec2(line*143.+.83*streams.r,7.16*time+.27*streams.g));
    float band=.42*surge.z+.32*streams.g+.26*bead.z;
    float white=smoothstep(.268,.762,band+.12*(lace.r-.5)+.188*(churn.z-.5));
    float sparkle=smoothstep(.52,.91,.41*streams.g+.59*bead.b);
    float shock=pulse3(w.e+.41-.62*flight,.318,.547)*w.weight;
    vec3 water=mix(vec3(.018,.157,.229),vec3(.184,.716,.781),white);
    water+=milk*(.46*white*white+.47*sparkle);
    water*=.41+.42*strata.x+.22*streams.r+.31*shock;
    vec3 basalt=mix(vec3(.007,.061,.078),vec3(.049,.213,.143),stone.g*bed.b);
    vec3 c=mix(basalt,water,source);
    // Mist and the horizon share the same lower edge as the falling water.
    float top=drop+.012*(strata.z-.5)+.01*(bed.r-.5)+.007*(churn.z-.5);
    float curtain=smoothstep(-.014,.006,top);
    float foam=dLobe((top-.017+.033*(churn.z-.5))*31.)*source;
    float surf=smoothstep(.27,.83,.53*churn.r+.47*lace.y);
    c+=milk*(.57*foam+shock*.27)*surf;
    c+=pearl*(.24+.48*light)*foam*smoothstep(.51,.91,lace.r);
    c+=teal*surf*dLobe((top-.08)*9.1)*.17;
    vec4 canopy=tmCloud(vec2(x*5.2+.086*w.t,(y-.89)*24.+w.k),w.t);
    float mistLight=smoothstep(.22,.76,canopy.x);
    vec3 mist=mix(vec3(.007,.061,.065),vec3(.135,.421,.216),mistLight);
    mist+=sprout*.19*canopy.g+pearl*sun*.33;
    mist=mix(mist,vec3(.147,.497,.462)+milk*.23*bed.w,smoothstep(-.024,-.004,top));
    c=mix(mist,c,curtain);
    c+=pearl*dLobe((drop-.004)*62.)*(.079+.42*band)*source;
    float a=focus/(1.24-y);
    vec4 gap=dTap(vec2(a*9.61+.16*w.t,w.k+.093*w.t));
    float shafts=.11+.71*gap.r+.39*dTap(vec2(a*26.+gap.x,.07*w.t)).b;
    float shaft=dLobe((a+.188)*2.3)*shafts*shafts;
    c+=pearl*shaft*(.194+.157*w.high+.343*light);
    c+=golden*sun*dLobe((y-.974)*13.)*(.14+.481*light);
    c+=milk*dLobe((drop-.147)*7.6)*(.061+.246*churn.y)*(.21+.76*shock);
    c*=.23+.77*smoothstep(.21,.931,y);
    c*=.63+.27*w.full+.1*w.high;
    c+=milk*tmSpray(vec2(uv.x*uAspect,y+.25*w.t),.33,.0,light*.87+.29,w.sun*uAspect)*.47;
    return c;
  }`,f=`  float ripple(vec2 p,Fall w){
    float x=p.x;
    float h=p.y;
    float v=11.14*x+82.*h;
    vec4 f=dTap(vec2(6.26*x+.14*w.t,78.*h+.413*w.t));
    float m=sin(1.57*v+.97*w.t+f.y*3.)+.61*sin(166.*h-2.31*w.t+x*19.38);
    float d=length(vec2(x,h*3.82));
    float front=dLobe((d-.249*(w.e-.03))*9.2)*smoothstep(.0,.21,w.e)*w.weight;
    float ring=sin(d*92.3-22.98*w.e+f.x*.544)*front;
    return .0031*m+.009*(f.b-.5)+.0071*ring;
  }`,r=`  vec3 pool(vec2 p,float delta,Fall w){
    float x=p.x;
    float h=p.y+delta;
    float t=w.t;
    vec2 s=vec2(x,h);
    vec4 light=tmCloud(s*vec2(4.6,43.1)+vec2(.132*t,t*.267),t);
    vec4 froth=dTap(s*vec2(12.2,123.)+.74*light.xy-vec2(.15*t,t*.48));
    vec4 glitter=dTap(s*vec2(33.,244.)+1.3*froth.wz);
    float crests=.49*light.y+.33*froth.g+.18*glitter.x;
    float beam=dLobe((x+.058*light.x-.028)*7.);
    float peak=smoothstep(.623,.812,crests);
    float shine=dLobe((delta*173.-.857)*3.);
    float dist=length(vec2(x,h*3.82));
    float wave=dLobe((dist-.251*(w.e-.026))*17.1)*w.weight*smoothstep(.0,.31,w.e);
    vec3 c=mix(vec3(.003,.055,.085),vec3(.027,.286,.305),crests);
    c+=teal*(.28+.45*beam)*light.y*light.y;
    c+=milk*(peak+.23*shine)*(.49+.74*beam+.86*wave);
    c+=pearl*(.34+.65*beam)*wave*(.22+.84*froth.b);
    c+=golden*beam*peak*(.59+1.23*w.pulse);
    return c;
  }`,n=`  // Work from the hinge outwards. The fold, veins and transmitted edge
  // stay bound to local petal coordinates when the corolla unfolds.
  void petal(inout vec3 c,vec2 p,Fall w,float index,float layer,float side){
    float id=abs(index);
    float k=2.38*index+layer*3.93+side*.89+w.k;
    float near=step(1.5,layer);
    float leaf=step(2.5,layer);
    float low=step(.5,layer);
    float offset=layer*.083+.053*sin(k);
    float u=w.bloom-.16*offset+.028*sin(1.37*w.t+k);
    float opening=smoothstep(.0,.94,u);
    float f=id*.5;
    float len=mix(.83,.989,f)+.061*sin(k);
    float x=side*(.11+.21*f+opening*(.19+.79*f+.27*leaf));
    float y=mix(len,.914-.49*f-.109*layer,opening);
    if(id<.1){x=.043*sin(k);y=.958+.04*cos(k)-.19*opening;}
    if(id>.1&&id<.6){x*=.83;y+=.102*opening-.13*layer*opening;}
    if(leaf>.5){
      x=side*(.52+opening*(.99+.068*side));
      y=.104+.158*(1.-opening)+.019*sin(k+.976*w.t);
    }
    vec2 base=vec2(side*(.023+.056*f)*opening,.043-.046*layer);
    if(leaf>.5)base.y=-.014;
    vec2 v=vec2(x,y);
    vec2 q=p-base;
    float t=dot(q,v)/max(.002,dot(v,v));
    if(t<=.0||t>=1.)return;
    float arch=4.*t*(1.-t);
    float h=dot(q,normalize(vec2(-v.y,v.x)));
    float curvature=side*(-.089-.027*layer-.053*f);
    if(leaf>.5)curvature=.094*side;
    h-=arch*(curvature+.024*sin(k+t*3.));
    float width=(.171+.047*low+.029*cos(k)+.041*near)*(.486+.514*arch);
    width*=sqrt(arch)*(.72+.36*t);
    if(leaf>.5)width*=.452;
    float r=h/max(.001,width);
    if(abs(r)>1.2)return;
    float fold=.51+.49*sin(2.87*t+k);
    float d=abs(r);
    float vein=r*(.81+.19*arch)+.053*sin(4.8*t+k);
    vec4 pulp=dTap(vec2(vein*11.1+k,3.6*t+k));
    vec4 grain=dTap(vec2(vein*37.2+.487*pulp.y,4.09*t));
    float profile=d+.026*(grain.y-.5)+.028*(pulp.z-.5);
    float mask=dFall(.89,1.052,profile)*smoothstep(.0,.058,t)*dFall(.962,1.,t);
    float edge=dLobe((d-.844)*7.34);
    float midrib=dLobe((vein-.079)*29.);
    float lip=dLobe((r-.314*side)*3.1);
    float light=sat(.32+.4*t+.18*side*r+.19*fold+.23*pulp.b+.061*grain.z-.11*layer);
    vec3 skin=mix(vec3(.048,.322,.314),vec3(.466,.792,.763),light);
    skin=mix(skin,pearl,sat(.86*light*t+.21*lip+.14*edge+.193*w.pulse));
    skin*=.41+.57*t+.162*lip+.141*grain.x;
    skin+=milk*(.184*edge+.076*midrib+.123*pulp.r);
    float sap=dLobe((t-.09-.86*opening)*4.76)*w.pulse;
    skin+=golden*(.276*sap+.27*dLobe((t-.236)*4.)+.21*midrib)*(.26+.61*w.high);
    vec3 green=mix(vec3(.009,.153,.116),sprout,.46*light+.24*lip+.16*grain.r);
    green*=.46+.42*t+.37*pulp.y;
    green+=vec3(.796,1.,.39)*(.21*edge+.46*midrib+.24*sap);
    skin=mix(skin,green,leaf);
    skin*=.68+.32*smoothstep(.0,.62,t);
    skin+=pearl*.26*edge*t;
    c=mix(c,skin,mask);
  }`,p=`  vec3 corolla(vec3 c,vec2 p,Fall w){
    vec2 q=p/(.081+.018*w.full+.016*w.high);
    if(abs(q.x)>1.93||q.y<-.56||q.y>1.52)return c;
    q.x+=.033*sin(w.t*1.31+w.k)*q.y;
    float opening=smoothstep(.0,.87,w.bloom);
    float pulse=w.pulse;
    float glow=dSpot((q-vec2(.0,.36))*vec2(1.57,1.94));
    c+=teal*glow*(.17+.37*pulse);
    petal(c,q,w,-1.86,3.,-1.);
    petal(c,q,w,1.86,3.,1.);
    petal(c,q,w,.04,.0,.0);
    for(int i=-1;i<=1;i+=2){
      float side=float(i);
      if(w.full>.0)petal(c,q,w,side,.0,side);
      if(w.high>.0)petal(c,q,w,.27*side,.21,side);
      if(w.high>.0)petal(c,q,w,2.*side,.0,side);
      petal(c,q,w,1.52*side,1.,side);
    }
    vec2 bud=q-vec2(.0,.139);
    float cup=dSpot(bud*vec2(5.68,6.74));
    float heart=dSpot((q-vec2(.0,.234))*vec2(4.26,7.1));
    c=mix(c,vec3(.187,.341,.086),cup*.69*opening);
    // A thin spray of stamens, foreshortened towards the outside. Their
    // tips catch the same passing shaft that reveals the petal ribs.
    if(abs(q.x)<.36 && q.y<.67 && q.y>.013){
      float a=q.x/(.17+q.y);
      float id=floor(a*13.);
      vec4 seed=texture2D(uNoise,(vec2(id+31.,77.)+.5)/256.);
      float lane=fract(a*13.)-.5;
      float f=lane+.29*(seed.b-.5);
      float h=q.y-.164-(.17+.134*seed.r)*opening+.21*a*a;
      float filament=dLobe(f*5.1)*dFall(-.017,.0,h);
      float tip=dLobe(f*3.13)*dLobe(h*48.);
      // Fade before the next filament takes over; its seed can put the
      // bright tip at a very different height.
      float clutch=dFall(.38,.67,abs(a))*smoothstep(.052,.19,q.y)*dFall(.372,.5,abs(lane));
      float glowTip=.49+.51*sin(w.t*2.11+10.*seed.w);
      vec3 centre=mix(vec3(.288,.182,.026),golden,glowTip*.53+.37*pulse);
      c=mix(c,centre,filament*clutch*opening);
      c+=pearl*tip*clutch*opening*(.56+.82*glowTip+.53*pulse);
    }
    c+=golden*heart*(.23+.44*pulse)*opening;
    for(int i=-1;i<=1;i+=2){
      float side=float(i);
      if(w.full>.0)petal(c,q,w,.71*side,1.49,side);
      petal(c,q,w,1.42*side,2.,side);
      if(w.high>.0)petal(c,q,w,.57*side,2.11,side);
    }
    vec2 lower=q-vec2(.0,.033);
    c=mix(c,vec3(.159,.484,.331),.88*dSpot(lower*vec2(6.9,14.54)));
    c+=golden*(.21+.27*pulse)*dSpot((q-vec2(.0,.167))*vec2(6.1,6.2));
    c+=pearl*dSpot((q-vec2(.0,.267))*vec2(1.84,2.74))*pulse*.142;
    float fleck=dDust(q+vec2(.0,-.18*w.t),11.,w.t,.143);
    c+=golden*glow*fleck*(.35+.72*w.high)*pulse;
    return c;
  }`,d=`  vec3 renderScene(vec2 uv){
    Fall w=blossom(readPassage());
    if(uSeed>.5)uv.x=1.-uv.x;
    float y=uv.y;
    vec2 p=vec2((uv.x-.5)*uAspect,y-w.y);
    vec3 c=vec3(.0);
`,h=`    if(y>.158)c=falls(uv,w);
`,w=`    if(y<.454){
      float rippleHeight=ripple(p,w);
      float h=p.y+rippleHeight;
      float near=smoothstep(.157,.251,y);
      vec3 pond=pool(p,rippleHeight,w);
      c=mix(pond,c,near);
      vec4 fog=dTap(vec2(uv.x*4.1+.16*w.t,y*10.2+w.k));
      float veil=dLobe((y-.213+.063*(fog.x-.5))*16.37);
      c+=teal*veil*(.18+.73*w.spray)*fog.y;
      vec2 bud=p;
      float reflection=dFall(-.021,.0,h);
      bud.y=mix(p.y,-1.24*h-.012,reflection);
      bud.x+=reflection*rippleHeight*1.81;
      vec3 lily=corolla(c,bud,w);
      c=mix(lily,mix(pond,lily,.42+.16*sin(271.*h)),reflection);
      c*=.31+.69*smoothstep(.0,.101,y);
    }
    vec2 drift=vec2(uv.x*uAspect+.017*sin(w.t*.43+6.*y),y+.071*w.t);
    c+=pearl*dDust(drift,41.,w.t,.082)*(.19+.36*w.full+.61*w.spray);
`,v=`    if(w.high>.0)c+=golden*dDust(drift*1.31+vec2(.0,-.112*w.t),22.,w.t,.091)*(.31+.78*w.pulse);
    return c*(.66+.21*w.full+.13*w.high);
  }
`,u={waterOptics:l,triadMotion:a,tidalMedium:o,fallTints:i,cascadeClock:s,curtainFall:c,fallingRipples:f,catchPool:r,foldingPetal:n,openingFlower:p,contactPlane:d,waterfallDrop:h,reflectionAndBloom:w,nearPollen:v};function g(t={}){const e={...u,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
  ${e.tidalMedium}
${e.fallTints}
${e.cascadeClock}
${e.curtainFall}
${e.fallingRipples}
${e.catchPool}
${e.foldingPetal}
${e.openingFlower}
${e.contactPlane}${e.waterfallDrop}${e.reflectionAndBloom}${e.nearPollen}`}const k=g();export{k as fallBloom};
