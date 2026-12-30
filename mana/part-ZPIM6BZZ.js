import{a as c,b as E,c as n,d as G,f as p,g as U}from"./part-NMWUKUB5.js";import{a as D}from"./part-XM75MKU7.js";import{a as f}from"./part-R5KVU4ZU.js";import{F as g,T as P,a as T,v as F,x as C,y as A}from"./part-LFO5RIDC.js";import{a as H}from"./part-M4S23AO4.js";import{e as R,j as B}from"./part-TSWE62BF.js";import"./part-K4CUX6EG.js";var le=E+f,m=`  // Keep the cruising speed of the original clock but spread the
  // acceleration over the rise of the column.
  float thermalClock(float t){return .70*liftClock(.68*t)+.059*t;}
  void liftedLeaves(inout vec3 col,vec2 p,Cast c,float lift,float gust){
    float t=c.t,w=uAspect;
    // The two travel distances are shared by all the leaves. Interpolate
    // them per blade instead of evaluating an exponential per leaf.
    float delay=min(.20,t);
    float trailing=thermalClock(t-delay)+.113264*delay;
    for(int i=0;i<13;i++){
      float j=float(i);
      if(j>=3.+5.*c.full+5.*c.high)break;
      float k=fract(.61803*j+.74*uSeed);
      // Broader vanes lag the pressure front and gain speed more slowly.
      // Both clocks progress at the same rate once the gust has passed.
      float size=fract(j*.32+.67);
      float mass=.67*size+.33*(1.-k);
      float carried=mix(lift,trailing,.105+.714*mass);
      // Bounded slip avoids progressively bunching the leaves in long holds.
      float slip=3.2*carried+3.97*j;
      float v=1.+.08*cos(slip);
      float y=fract(.159+.38197*j+carried+.025*sin(slip))*1.29-.138;
      float dy=p.y-y;
      if(abs(dy)>.126)continue;
      float layer=i%2==0?.0:1.;
      float key=c.s+.31*sin(j*8.);
      vec2 path=airPath(y,carried,key,layer);
      vec2 previous=airPath(y-.023*v*1.29,carried-.023,key,layer);
      float roll=1.7*j+(.48+.39*k)*t+carried*(1.48-.68*mass)+.31*sin(.72*t+key);
      float wobble=.048*sin(roll*.84+key);
      vec2 d=vec2(p.x-w*(path.x+wobble),dy);
      float near=.17+.82*path.y;
      float len=(.061+.053*size)*(.64+.57*near);
      if(dot(d,d)>.47*len*len)continue;
      vec2 flow=normalize(vec2((path.x-previous.x)*w,.02967*v));
      float pitch=.47*sin(roll*.82)+.33*cos(3.8*y+j);
      vec2 axis=vec2(flow.x*cos(pitch)-flow.y*sin(pitch),flow.y*cos(pitch)+flow.x*sin(pitch));
      float light=.37+.52*near+.27*gust;
      float flex=sin(1.26*roll+.47*j);
      flyingLeaf(col,d,axis,len,2.31+j*4.17,roll,flex,light,(.59+.41*near)*smoothstep(.0,.36,t),pollen,newLeaf,tipLight);
    }
  }
`,ie=`
  float loftPollen(vec2 cell,float t,float streak){
    vec4 n=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 q=fract(cell)-.5-.47*(n.xy-.5);
    float r=dot(q,q);
    float core=dot(q*vec2(1.,1.-streak),q)/(.0018+.0035*n.b);
    float light=.59+.37*sin(6.28*n.g+t*(.68+.82*n.r));
    return smoothstep(.60,.97,n.w)*light*dFall(.030,.068,r)*
      (1.05*exp2(-core)+.18*exp2(-43.*r));
  }
  float loftBokeh(vec2 cell,float t){
    vec4 n=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 q=fract(cell)-.5-.38*(n.xy-.5);
    float blur=dot(q,q)/(.016+.046*n.z);
    float flicker=.58+.38*sin(21.*n.y+t*(.43+.59*n.r));
    return smoothstep(.54,.98,n.w)*flicker*dFall(.16,1.5,blur);
  }
`,se=`  vec3 thermal(vec2 p,Cast c){
    float t=c.t,w=uAspect;
    float lift=thermalClock(t);
    float y=p.y;
    float gust=c.first+.42*c.tail+.41*c.next;
    float air=.5+.5*sin(c.s+.916*t);
    float wake=dLobe((y-lift*1.96+.048)*5.1);
    float sky=.406+.17*sin(c.s+.43*t);
    vec3 col=clearing(p,c,sky,.39+.19*c.full+.49*gust,.36)*vec3(.37,.83,.98);
    vec2 v=vec2(p.x+.056*sin(4.89*y-1.26*lift+c.s),y-lift);
    vec4 mist=inkCloud(v*vec2(9.,5.2));
    col+=vec3(.042,.301,.29)*mist.w*mist.x*(.69+.44*gust);
    // Fans of translucent entrained air. Veins fade into billows
    // towards their outer edges and are lit from the canopy opening.
    for(int i=0;i<2;i++){
      if(i==1&&c.full<.5)break;
      float j=float(i);
      vec2 path=airPath(y,lift,c.s,j);
      float width=.067+.042*path.y+.021*gust;
      float dx=(p.x-path.x*w)/width;
      vec2 uv=vec2(dx*1.51+c.s+5.*j,(y-lift)*5.1);
      vec4 n=dTap(uv);
      vec4 f=dTap(uv*vec2(3.51,2.11)+n.zy);
      float warp=dx+.77*(n.r-.5)+.31*(f.w-.5);
      float arc=dLobe(warp*1.22);
      float plume=dLobe((warp+.33)*2.18)*n.g;
      float cuts=dTap(vec2(warp*16.,(y-lift)*6.+j)).x;
      float rib=dLobe((warp-.17)*7.1)*cuts*cuts;
      float fold=.18+.43*path.y+.19*air+.44*gust;
      float opacity=fold*(.32+.68*mist.x)*(.27+.92*f.y);
      vec3 sun=mix(vec3(.049,.49,.296),vec3(.76,1.,.43),path.y);
      col+=sun*arc*(.14+.86*plume+.23*f.x)*opacity;
      col+=mix(jade,tipLight,n.z)*opacity*(rib+.35*plume+.17*cuts*arc);
      // The moving folds catch the sun. Keep the seed spacing independent
      // of changing plume width so the motes never scale up with a gust.
      vec2 trail=vec2(p.x-.77*path.x*w,y-lift*(1.+.084*j));
      float grains=loftPollen(trail*vec2(31.,26.)+j*5.,t,.43+.23*gust);
      float glitter=(.44+.43*gust+.16*c.high)*(.36+.81*f.x);
      col+=mix(pollen,tipLight,.56+.39*path.y)*grains*arc*glitter;
      if(c.high>.5){
        float fine=dLobe((warp+.57)*12.)*f.w*cuts;
        col+=tipLight*opacity*(.63*fine+.35*loftBokeh((v+vec2(j,.0))*16.,t)*arc);
      }
    }
    col+=tipLight*wake*dLobe((p.x-w*sky)*7.)*gust*mist.g*.49;
    // Softer, slower eddies stay behind the large leaves. Specks light up
    // in clusters under the canopy and when the pressure front reaches them.
    vec2 eddy=p+vec2(.016*sin(5.*y+.58*t),-.034*t-.13*lift);
    float pocket=(.12+.84*mist.y*mist.y+.51*wake*gust);
    col+=tipLight*loftPollen((eddy+c.s)*34.,t,.14)*pocket*(.32+.32*gust);
    if(c.full>.5){
      vec2 drift=p+vec2(-.017*t,.014*sin(.73*t+6.*p.x)-.026*t);
      col+=pollen*loftPollen(drift*18.,t,.21)*(.24+.58*pocket+.13*gust);
      if(c.high>.5)col+=newLeaf*loftBokeh(eddy*6.7,t)*.186;
    }
    liftedLeaves(col,p,c,lift,gust);
    return col;
  }
`,Le=`
`+le+ie+m+se;var ce=c+`
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 uv=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float pixel=grovePixel/len;
    float u=uv.x+.44;
    if(u<-.14||u>1.)return;
    float k=fract(.743*key+.27);
    if(u<.0){
      float stalk=dLobe((uv.y-u*.034*flex)/(.009+.53*pixel))*smoothstep(-.14,-.08,u);
      col=mix(col,mix(vec3(.162,.099,.032),pollen,.37*sun),stalk*opacity);
      return;
    }
    float arch=4.*u*(1.-u);
    float phi=roll+flex*(u-.17)*.95+.19*sin(3.*u+key);
    float c=cos(phi),s=sin(phi);
    float bend=arch*(.041*flex+.023*sin(4.9*u+key))+.061*s*u*u;
    float y=uv.y-bend;
    float hand=smoothstep(-pixel,pixel,y)*2.-1.;
    float tilt=.35+.14*sin(3.*u+key);
    float fold=c*cos(tilt)+hand*s*sin(tilt);
    float type=fract(key*.38197+.18);
    float width=mix(.147,.289,smoothstep(.17,.76,type));
    float wide=width*(.16+.84*abs(fold));
    if(abs(y)>wide*1.31+pixel)return;
    vec2 sheet=bladeSample(u,.0,key);
    float profile=mix(sqrt(arch)*(1.17-.31*u),sheet.g,.74);
    float span=wide*max(.018,profile);
    float mask=dFall(-.86*pixel,.86*pixel,abs(y)-span)*smoothstep(.0,pixel,span);
    float v=clamp(y/max(.01,span),-1.,1.);
    float r=abs(v);
    vec2 cell=bladeSample(u,v,key);
    float spine=dLobe(y/(.006*(1.-u)+.64*pixel))*(1.-.64*u);
    float fanning=u-.124*r-.079*r*r+.038*hand+.021*(cell.r-.45);
    float channels=sin((7.7+1.45*k)*3.141593*fanning+key);
    float veins=dLobe(3.67*channels)*dFall(.47,1.,r)*smoothstep(2.,7.,span/pixel);
    float dew=dLobe((v-.36*hand)*4.)*dLobe((fold-.57)*2.8);
    float back=1.-smoothstep(-.7,.19,c);
    float thin=.21+.79*sun;
    float sky=sat(.43+.28*fold+.23*hand*s+.18*sun);
    vec3 green=mix(vec3(.129,.467,.074),vec3(.636,.739,.105),k*k);
    vec3 hue=mix(green,newLeaf,.22*back);
    vec3 surface=mix(vec3(.008,.054,.029),hue,(.19+.59*sky*sky+.22*back)*thin);
    surface*=.96+.82*(cell.r-.45)+.17*back;
    surface+=vec3(.137,.275,.069)*(dew+.35*back)*thin;
    float rim=dLobe((abs(y)-.87*span)/(.006+.69*pixel))*dFall(.91,1.,u);
    surface+=mix(newLeaf,tipLight,.31)*(.18+.37*back)*rim*sun;
    surface+=mix(tipLight,hue,.34)*thin*(.367*spine+.21*veins);
    surface+=pollen*sun*(.077+.164*back)*dLobe((u-.83)*4.)*max(.0,fold);
    col=mix(col,surface,opacity*mask*dFall(.982,1.,u));
  }
`,X=ce+f+m+`
  vec3 thermal(vec2 p,Cast c){
    float t=c.t,w=uAspect;
    float lift=thermalClock(t);
    float gust=c.first+.39*c.tail+.31*c.next;
    float wake=dLobe((p.y-lift*1.96+.048)*5.1);
    float cool=.37+.137*sin(.46*t+c.s);
    vec3 col=slantLight(p,c,.0,cool,.51*gust)*vec3(.526,.821,.788);
    vec2 v=p+vec2(.021*sin(4.89*p.y-1.26*lift+c.s),-lift);
    vec4 mist=inkCloud(v*vec2(9.,5.2));
    col+=vec3(.029,.176,.16)*mist.w*mist.x*(.62+.48*gust);
    // The two wakes rise along the trajectories of the actual leaves.
    // A passing wake lights up nearby seeds without shearing their shape.
    for(int i=0;i<2;i++){
      if(i==1&&c.full<.5)break;
      float j=float(i);
      vec2 path=airPath(p.y,lift,c.s,j);
      float width=.067+.042*path.y+.021*gust;
      float dx=(p.x-path.x*w)/width;
      vec2 uv=vec2(dx*1.51+c.s+5.*j,(p.y-lift)*5.1);
      vec4 n=dTap(uv);
      vec4 f=dTap(uv*vec2(3.51,2.11)+n.zy);
      float warp=dx+.46*(n.r-.5)+.17*(f.w-.5);
      float arc=dLobe(warp*1.22);
      float plume=dLobe((warp+.33)*2.18)*n.g;
      float stripe=dTap(vec2(warp*13.,(p.y-lift)*6.+j)).x;
      float rib=dLobe((warp-.17)*7.1)*stripe*stripe;
      float fold=.23+.48*path.y+.39*gust;
      float opacity=fold*(.32+.68*mist.x)*(.36+.76*f.y);
      vec3 sun=mix(vec3(.049,.49,.296),vec3(.76,1.,.43),path.y);
      col+=sun*arc*(.14+.86*plume+.23*f.x)*opacity;
      col+=mix(jade,tipLight,n.z)*opacity*(rib+.35*plume+.17*stripe*arc);
      vec2 trail=p+vec2(.017*sin(4.23*lift+4.1*p.y+j),-lift*(1.+.084*j));
      float grains=sunPollen(trail*29.+j*5.,t);
      float glitter=(.44+.43*gust+.16*c.high)*(.36+.81*f.x);
      col+=mix(pollen,tipLight,.56+.39*path.y)*grains*arc*glitter;
      if(c.high>.5){
        float fine=dLobe((warp+.57)*12.)*f.w*stripe;
        col+=tipLight*opacity*(.63*fine+.35*glints(trail+vec2(j,.0),16.,t)*arc);
      }
    }
    col+=tipLight*wake*dLobe((p.x-w*.58)*7.)*gust*mist.g*.41;
    float pocket=.16+.84*mist.y*mist.y+.51*wake*gust;
    col+=pollenCloud(p,c,pocket);
    liftedLeaves(col,p,c,lift,gust);
    return col;
  }
`;function d(a,h){if(!a)return h;if(a.length!==3||!a.every(Number.isFinite))throw new TypeError("Expected finite RGB triple");return"vec3("+a.map(v=>v.toFixed(7)).join(",")+")"}function $(a={}){return`
  const vec3 pollen=${d(a.pollen,"vec3(1.08,.758,.186)")};
  const vec3 newLeaf=${d(a.newLeaf,"vec3(.559,.867,.115)")};
  const vec3 tipLight=${d(a.tipLight,"vec3(1.09,1.047,.635)")};
  const vec3 jade=${d(a.jade,"vec3(.038,.416,.209)")};
`}var b=`  // Local coordinates follow the midrib. One side folds into shade as
  // the other transmits the sun. Keep vein spacing in leaf coordinates.
  void blade(inout vec3 col,vec2 p,vec2 root,vec2 tip,float bend,float width,float key,float turn,float sap){
    vec2 axis=tip-root;
    float len=length(axis);
    if(len<.008 || width<.0004)return;
    vec2 v=axis/len;
    vec2 d=p-root;
    float f=dot(d,v)/len;
    if(f<.0||f>1.)return;
    float a=4.*f*(1.-f);
    float arch=bend*a*(.62+.78*f)+.112*width*a*sin(key+5.74*f);
    float h=dot(d,vec2(-v.y,v.x))-arch;
    if(abs(h)>width*1.36)return;
    float fold=sin(key+2.43*f+.76*turn);
    float w=width*(.42*sqrt(a)+.58*a)*(.83+.392*(1.-f))*(1.+.11*fold);
    float ratio=h/max(.0003,w);
    float r=abs(ratio);
    if(r>1.36)return;
    float signH=smoothstep(-.08,.08,ratio);
    float vein=f-.112*r-.039*r*r+.012*sin(9.*f+key)+signH*.042;
    vec4 pulp=dTap(vec2(vein*11.+key,ratio*3.4+key));
    vec4 grain=dTap(vec2(vein*52.+.63*pulp.y,ratio*23.+key));
    float margin=r-.10*fold*ratio-.057*(pulp.g-.5)-.044*(grain.g-.5);
    float mask=dFall(.90,1.024,margin)*smoothstep(.0,.044,f)*dFall(.969,1.,f);
    float rib=dSoft(h*1040.)*(1.-.68*f);
    float veinlets=dLobe(sin(vein*32.+.51*pulp.r)*4.2)*dFall(.38,1.,r);
    float edge=dLobe((margin-.852)*11.);
    float spec=dLobe((ratio-.53*fold-.55*turn)*5.3);
    float sun=.14+.38*f+.26*signH+.18*fold+.18*turn+.29*pulp.z;
    sun+=.084*sin(13.4*vein+key)*(.28+.72*r);
    vec3 skin=mix(vec3(.009,.058,.046),vec3(.088,.421,.082),sat(sun*.77));
    skin=mix(skin,newLeaf,smoothstep(.65,1.61,sun)*.76);
    skin*=.48+.31*pulp.g+.22*grain.y+.23*sun;
    skin+=jade*(.14+.23*turn)*spec;
    skin+=mix(tipLight,newLeaf,.48)*(rib*.22+veinlets*.086+edge*.179)*(.64+.59*sun);
    float live=dLobe((f-sap)*5.6);
    skin+=pollen*live*(.16+.49*rib+.22*veinlets+.27*edge);
    col=mix(col,skin,mask)+newLeaf*.06*live*mask;
  }

`,x=`  // Soft discs separated in depth. Each has its own pace and focus.
  float glints(vec2 p,float zoom,float t){
    vec2 q=p*zoom;
    vec4 n=texture2D(uNoise,(floor(q)+.5)/256.);
    // The old halo was still visibly lit when the next seed took over.
    // Reserve more space for the softer discs without regularising small ones.
    vec2 h=fract(q)-.5-(.54-.106*n.z)*(n.xy-.5);
    float fog=dot(h,h)/(.009+.037*n.z);
    float light=.57+.41*sin(t*(.41+.68*n.r)+28.*n.g);
    return smoothstep(.54,.986,n.w)*light*dFall(.86,1.72,fog)
         *(.66*dFall(.39,1.27,fog)+.34*dLobe(fog*.63));
  }
  // Same pulse and seed channels as suspended sediment, with a compact
  // radial envelope for the airborne layer. sqrt(.055) < .5 - .52 / 2.
  float leafMote(vec2 cell,float t,float radius){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 h=fract(cell)-.5-.52*(r.xy-.5);
    float d=dot(h,h);
    float e=d/(radius*radius*(.20+r.w));
    float pulse=.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w;
    return smoothstep(.62,.98,r.z)*pulse*dFall(.025,.055,d)
         *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`,re=`  // A gap in the high leaves lights both the air and the patch below.
  // The sharp shafts are radial in source space rather than sliding over it.
  vec3 clearing(vec2 p,Cast c,float source,float aperture,float heat){
    float t=c.t;
    vec2 sun=vec2(source*uAspect,1.043);
    vec2 q=p-sun;
    float front=1.043-p.y;
    float angle=q.x/(.071+front);
    float axis=(.48-source)*uAspect;
    float depth=dLobe((p.y-.93)*3.39);
    float fan=dLobe((angle-axis)*2.97);
    vec2 flow=vec2(.016*t+.011*sin(3.*p.y+.72*t),-.021*t);
    vec4 vapor=inkCloud((p+flow)*vec2(6.,9.)+c.s);
    vec4 salt=dTap(vec2(6.7*angle+.143*sin(.68*t+c.s),c.s+.135*t));
    vec4 slit=dTap(vec2(21.*angle+salt.z,.16*t+c.s));
    float beam=fan*(.18+.77*salt.y*salt.r+.53*slit.b*slit.b);
    vec2 leaves=p+vec2(.009*sin(6.37*p.y+.71*t),.006*sin(7.8*p.x+.69*t));
    vec4 canopy=inkCloud((leaves+vec2(.09*c.s,.0))*vec2(12.2,16.3));
    float shelter=smoothstep(.335,.729,.71*canopy.g+.29*vapor.w);
    float clumps=glints(leaves+c.s,8.3,t)+.6*glints(leaves+3.54,14.,t);
    float gap=dSpot(q*vec2(8.,6.));
    float shade=.22+.67*depth+.49*aperture;
    vec3 moss=vec3(.004,.022,.031)+vec3(.026,.21,.132)*vapor.x*vapor.g;
    moss+=mix(jade,newLeaf,.31+.34*heat)*(.23*vapor.r*vapor.g+clumps*.37)*shade;
    moss+=mix(jade,newLeaf,.12+.63*heat)*shelter*shade*(.13+.49*depth)*canopy.r;
    vec3 light=mix(vec3(.49,.989,.527),tipLight,heat);
    float openings=(.64+.36*shelter)*(.82+.28*slit.x);
    moss+=light*aperture*(beam*(.135+.32*depth+.21*vapor.g)+gap*(.61+.44*salt.w))*openings;
    moss+=pollen*aperture*gap*heat*.254;
    moss+=tipLight*aperture*glints(leaves*1.81+4.,12.,t)*shelter*depth*.76;
    return moss;
  }
`,fe=`  vec3 spores(vec2 p,Cast c,float strength){
    float t=c.t;
    vec2 air=p+vec2(.014*sin(5.*p.y+.52*t),-.038*t);
    float flecks=leafMote((air+c.s)*33.,t,.116);
    vec3 col=tipLight*flecks*(.22+.49*strength);
    if(c.full>.5){
      vec2 slow=p+vec2(-.021*t,.013*t+.014*sin(t*.78+7.*p.x));
      col+=pollen*leafMote(slow*19.,t,.108)*(.29+.7*strength);
      if(c.high>.5)col+=newLeaf*glints(air*.91,6.7,t)*.182;
    }
    return col;
  }
`,Ee=b+x+re+fe;var M=$()+b+x;var w=`
  // Each firefly follows a drifting orbit, lighting the air before its
  // abdomen reaches full incandescence. The wake lies behind its tangent.
  vec3 fireflies(vec2 p,Cast c,float outflow){
    float t=c.t,w=uAspect;
    vec3 col=vec3(.0);
    for(int i=0;i<19;i++){
      float j=float(i);
      if(j>=4.+7.*c.full+8.*c.high)break;
      float k=fract(j*.618+.11*uSeed);
      float f=fract(.31+4.83*k);
      float side=i%2==0?1.:-1.;
      float theta=t*(.53+.68*f)+j*2.07+c.s;
      float stepUp=smoothstep(.0,1.,outflow-.32*k);
      float height=.72+.234*f+.086*sin(theta*.72);
      if(i%3==0)height=.133+.105*sin(theta*.89)+.23*f;
      // Outer orbits have less room to bank. A fixed kick used to
      // eject the same group off screen and bring it back in unison.
      float target=.5+side*(.16+.205*k)+.10*sin(theta+.3);
      float swing=side*(.27-.34*abs(target-.5))*sin(3.14159*stepUp);
      vec2 point=vec2(w*(mix(.5,target,stepUp)+swing),mix(.134,height,stepUp));
      vec2 d=p-point;
      float r=dot(d,d);
      if(r>.017)continue;
      float far=.44+.57*k;
      float flare=.16+.84*dLobe((sin(1.49*theta)-.64)*2.1);
      float hot=.36+.93*flare;
      float glow=dFall(.008,.017,r)*far*hot*stepUp;
      vec3 tint=mix(newLeaf,pollen,.36+.62*f);
      float halo=dSpot(d*(29.-12.*k));
      float bulb=dSpot(d*(253.-141.*k));
      float eye=dSpot(d*(528.-208.*k));
      col+=glow*(tipLight*eye*1.79+tint*(.24*halo+.91*bulb));
      float rise=i%3==0?.89*theta:.72*theta;
      vec2 dir=vec2(cos(theta+.3),cos(rise));
      col+=tint*dSpot((d+.007*dir)*139.)*.23*glow;
    }
    return col;
  }
`,y=`  // One weight-bearing rib for both the folded lamina and the droplets.
  // A short pressure wave leaves the contact point, then damps at the tip.
  float cradle(float x,float t,float tilt,float at,float age){
    float arm=x-.46, reach=abs(x-at);
    float h=.087+.25*arm*arm+tilt*arm+.013*sin(5.4*x+.91*t);
    float tip=smoothstep(.57,1.,x);
    h+=tip*(.019+.013*sin(1.41*t-4.8*x));
    float lag=max(0.,age-.54*reach);
    float roll=sin(12.7*lag)*exp(-5.3*lag);
    return h-.047*roll*(.44+.56*dLobe(reach*5.))-.007*smoothstep(-.02,.12,age)*dLobe(reach*8.);
  }
`,k=`  void moonLeaf(inout vec3 col,vec2 p,float x,float t,float bend,float centre,
                float event,float charge){
    float h=cradle(x,t,bend,centre,event);
    float radius=abs(x-centre);
    float u=(x+.079)/1.068;
    if(u>=1.||p.y<.001)return;
    float wave=sin(9.7*x-.82*t);
    float width=.066*sqrt(4.*u*(1.-u))*(1.23-.41*u)*(.96+.09*wave)*dFall(.72,1.12,u);
    float v=(p.y-h)/max(.0001,width);
    if(abs(v)>1.42)return;
    float bank=smoothstep(-.045,.065,v);
    v*=mix(.92+.15*sin(4.1*u+t),1.24-.16*wave,bank);
    float r=abs(v);
    // Unequal, curved secondaries dying out in a web of finer veins.
    float channel=u-(.106+.036*bank)*r-.086*r*r+.05*bank;
    float leaf=9.1*channel+.24*sin(11.*channel)+.15*sin(23.*channel);
    vec4 fleck=dTap(vec2(3.2*leaf,4.6*v));
    vec4 skin=dTap(vec2(10.3*leaf,20.2*v)+.63*fleck.xy);
    float vein=abs(sin(3.14159*(leaf+.087*(fleck.r-.5))));
    float branch=dLobe(vein*6.7)*dFall(.31,.99,r);
    float lace=dLobe(sin(31.*v+leaf*3.8+.91*skin.x)*4.3);
    float spine=dLobe(v*(17.+24.*u));
    float fold=sin(leaf*6.28+.32)*(.071+.046*r);
    float rim=r+.053*(skin.x-.5)+.096*(fleck.g-.5)+.043*sin(6.28*leaf)+.017*sin(163.*u);
    float side=.13+.7*bank+.09*wave+fold+.21*fleck.b;
    float glaze=dLobe((v-.59+.23*wave+.13*fold)*6.)*fleck.g;
    vec3 green=mix(vec3(.004,.049,.037),vec3(.045,.329,.105),sat(side));
    green=mix(green,newLeaf,.44*sat(.54*side+.43*rim-.36+.2*wave));
    green*=.42+.36*fleck.g+.27*skin.y+.17*side;
    float drift=dLobe((radius-.67*event)*16.)*dFall(.47,1.,event);
    float sun=.12+.49*drift+.64*dLobe((x-centre)*6.4)*charge;
    green+=mix(jade,tipLight,.45)*(.36*glaze+.17*lace*branch)*(.29+.86*sun);
    green+=mix(newLeaf,tipLight,.4)*(.5*spine+.32*branch+.028*lace)*(.18+.72*sun+.15*bank);
    green+=newLeaf*(.13+.63*sun)*dLobe((rim-.94)*33.)*(.44+.65*fleck.r);
    green+=mix(jade,newLeaf,.77)*sun*(.16+.52*bank+.19*fleck.x+.21*skin.g);
    // Refracted crescent, with a soft shadow under the water footprint.
    vec2 q=vec2((x-centre)*6.9,v*1.61);
    float wet=smoothstep(-.09,.04,event);
    green*=1.-.69*wet*dSpot(q*vec2(1.72,1.3));
    green+=tipLight*wet*charge*(.21+.69*skin.r)*dLobe((length(q+vec2(.0,.17))-.5)*8.)*dLobe((v+.33)*4.);
    col=mix(col,green,dFall(.956,1.022,rim)*dFall(.987,1.,u));
  }
`,ne=`  // In the lens the treeline is inverted, the contact arc concentrates
  // the opening above it, and the two reflections curve with the surface.
  void dew(inout vec3 col,vec2 p,vec2 centre,float radius,float rock,float feed,float key){
    vec2 q=(p-centre)/max(.0003,radius);
    if(dot(q,q)>2.6||radius<.0006)return;
    q*=vec2(1.-rock,1.+rock);
    q.x*=1.+.081*q.y;
    float r=dot(q,q);
    float z=sqrt(max(.0,1.-r));
    vec2 uv=-q*(.57+.29*z);
    vec4 s=inkCloud(uv*vec2(4.,5.)+key);
    vec4 f=dTap(uv*vec2(12.,5.)+s.rg);
    float cut=uv.y-.049+.41*(s.g-.5)+.08*f.y;
    vec3 sky=mix(vec3(.023,.219,.162),vec3(.14,.609,.299),s.z);
    sky=mix(sky*.36,sky,smoothstep(-.12,.43,cut));
    sky+=newLeaf*smoothstep(.017,.56,cut)*(.41+.73*f.g);
    float edge=dLobe((r-.884)*15.1);
    float caustic=dLobe((r-.58)*8.)*dSpot((q+vec2(.03,.68))*vec2(1.63,3.69));
    vec2 a=q+vec2(.29,-.51);
    vec2 b=q-vec2(.41,.46);
    float gleam=dSpot(vec2(a.x*3.8,(a.y-.49*a.x+.74*a.x*a.x)*9.6));
    gleam+=.66*dSpot(vec2(b.x*11.,(b.y+.59*b.x)*5.4));
    gleam+=.83*dSpot((q+vec2(.54,-.26))*17.);
    sky+=vec3(.69,.95,1.)*(gleam*2.5+.69*edge*(.31+.79*abs(q.y)));
    sky+=tipLight*caustic*2.1+pollen*dSpot((uv-vec2(.19,.34))*4.25)*feed;
    col=mix(col,sky,dFall(.88,1.01,r));
    col+=tipLight*dSpot((q+vec2(.28,-.47))*2.31)*.18*feed;
  }
`,pe=`  vec3 bower(vec2 p,Cast c){
    float t=c.t,w=uAspect,x=p.x/w;
    bool attached=uB==3.;
    float outflow=(c.lapse+.31)*1.03;
    float impact=envelope(c.lapse,.24,.57);
    float charge=.63+.39*impact+.51*c.next+.19*sin(t*1.58+c.s);
    float sway=sin(1.12*t+c.s);
    float bend=.044*sway-.016*impact;
    float centre=(attached?.295:.51)+.119*sin(1.12*t+c.s+2.28)-.057*impact;
    float dark=.28+.14*c.full+.19*c.high;
    vec3 col=clearing(p,c,.49+.13*sway,dark,.12)*vec3(.19,.46,.68);
    col+=vec3(.003,.017,.046);
    if(p.y>.52){
      float y=1.-p.y;
      float dx=x-.5;
      float h=.058+.31*dx*dx+.018*sin(t*.68+c.s+x*7.);
      vec4 air=inkCloud(p*vec2(9.,21.)+vec2(.059*t,c.s));
      float veil=dLobe((y-h+.049*(air.g-.5))*13.);
      col+=mix(jade,newLeaf,air.x)*veil*air.y*(.073+.41*charge);
      col+=pollen*glints(p+vec2(.017*sin(t*.56),-.012*t),12.,t)*.49*veil;
    }
    if(p.y<.53){
      float base=cradle(centre,t,bend,centre,c.lapse);
      float radius=(.031+.014*c.full+.009*c.high)*smoothstep(.0,.41,t);
      float squash=.191*envelope(c.lapse-.058,.078,.16)-.083*envelope(c.lapse-.24,.14,.29)+.023*sin(2.6*t+c.s);
      float fall=sat(1.+c.lapse/.66);
      float y=base+radius*.98/(1.-squash)+(.149+.034*c.high)*(1.-fall*fall);
      vec2 drop=vec2(centre*w,y);
      float contact=dSpot((p-vec2(centre*w,base+.004))*vec2(9.,19.));
      col+=jade*contact*charge;
      if(c.full>.5){
        // A darker leaf underneath, with only its turned tip in focus.
        vec3 shade=col;
        blade(shade,p,vec2(w+.034,-.026),vec2(.49*w,.018+.008*sway),-.027,.036,c.s,.39*sway,.39);
        blade(shade,p,vec2(-.018,-.034),vec2(.26*w,.051-.007*sway),.017,.026,c.s+1.,.35*sway,.8);
        col+=(shade-col)*vec3(.25,.43,.47);
      }
      moonLeaf(col,p,x,t,bend,centre,c.lapse,charge);
      if(c.high>.5){
        float u=.85+.031*sin(t*1.19);
        float v=.108+.031*sin(t*.98+c.s);
        dew(col,p,vec2(u*w,cradle(u,t,bend,centre,c.lapse)+.017),.017,.031,charge,c.s+1.);
        dew(col,p,vec2(v*w,cradle(v,t,bend,centre,c.lapse)+.012),.012,.02,charge,c.s-1.);
      }
      dew(col,p,drop,radius,squash,charge,c.s);
      if(c.high>.5&&c.lapse>.0&&c.lapse<.89){
        for(int i=0;i<7;i++){
          float j=float(i),a=c.lapse-.013*j;
          float hand=i%2==0?1.:-1.;
          float k=fract(.71*c.s+j*.618);
          float life=smoothstep(.0,.09,a)*dFall(.31,.74,a);
          vec2 hit=vec2(w*centre+hand*(.034+a*(.136+.158*k)),
                        base+.006+a*(.411+.32*k)-1.04*a*a);
          col+=tipLight*dSpot((p-hit)*(239.+151.*k))*life;
          col+=pollen*dSpot((p-hit)*71.)*life*.31;
        }
      }
      col+=pollen*contact*(.41*impact+.126*charge);
    }
    col+=fireflies(p,c,outflow);
    return col+spores(p,c,.24+.36*charge);
  }
`,Ve=w+y+k+ne+pe;var O=w+y+k+`  // In the lens the treeline is inverted, the contact arc concentrates
  // the opening above it, and the two reflections curve with the surface.
  void dew(inout vec3 col,vec2 p,vec2 centre,float radius,float rock,float feed,float key){
    vec2 q=(p-centre)/max(.0003,radius);
    if(dot(q,q)>2.6||radius<.0006)return;
    q*=vec2(1.-rock,1.+rock);
    q.x*=1.+.081*q.y;
    float r=dot(q,q);
    float z=sqrt(max(.0,1.-r));
    vec2 uv=-q*(.57+.29*z);
    vec4 s=inkCloud(uv*vec2(4.,5.)+key);
    vec4 f=dTap(uv*vec2(12.,5.)+s.rg);
    float cut=uv.y-.049+.41*(s.g-.5)+.08*f.y;
    vec3 sky=mix(vec3(.023,.219,.162),vec3(.14,.609,.299),s.z);
    sky=mix(sky*.36,sky,smoothstep(-.12,.43,cut));
    sky+=newLeaf*smoothstep(.017,.56,cut)*(.41+.73*f.g);
    if(uGroveReady>.5){
      vec2 tc=groveUV(vec2(.019,.57)+uv*vec2(.337,.426));
      vec3 image=texture2D(uGrove,tc,.57).rgb;
      float depth=texture2D(uGroveDepth,tc,.57).r;
      sky=sky*(.384+.63*depth)+image*vec3(.567,.97,.818);
    }
    float edge=dLobe((r-.884)*15.1);
    float caustic=dLobe((r-.58)*8.)*dSpot((q+vec2(.03,.68))*vec2(1.63,3.69));
    vec2 a=q+vec2(.29,-.51);
    vec2 b=q-vec2(.41,.46);
    float gleam=dSpot(vec2(a.x*3.8,(a.y-.49*a.x+.74*a.x*a.x)*9.6));
    gleam+=.66*dSpot(vec2(b.x*11.,(b.y+.59*b.x)*5.4));
    gleam+=.83*dSpot((q+vec2(.54,-.26))*17.);
    sky+=vec3(.69,.95,1.)*(gleam*2.5+.69*edge*(.31+.79*abs(q.y)));
    sky+=tipLight*caustic*2.1+pollen*dSpot((uv-vec2(.19,.34))*4.25)*feed;
    col=mix(col,sky,dFall(.88,1.01,r));
    col+=tipLight*dSpot((q+vec2(.28,-.47))*2.31)*.18*feed;
  }
  vec3 bower(vec2 p,Cast c){
    float t=c.t,w=uAspect,x=p.x/w;
    bool attached=uB==3.;
    float outflow=(c.lapse+.31)*1.03;
    float impact=envelope(c.lapse,.24,.57);
    float charge=.63+.39*impact+.51*c.next+.19*sin(t*1.58+c.s);
    float sway=sin(1.12*t+c.s);
    float bend=.044*sway-.016*impact;
    float centre=(attached?.313:.508)+.087*sin(.879*t+c.s+2.28)-.043*impact;
    float dark=.26+.12*c.full+.19*c.high;
    vec3 col=slantLight(p,c,.19,.943,dark*.177+.3*impact)*vec3(.52,.618,.739);
    col+=vec3(.002,.009,.026);
    if(p.y>.52){
      float y=1.-p.y;
      float dx=x-.5;
      float h=.058+.31*dx*dx+.018*sin(t*.68+c.s+x*7.);
      vec4 air=inkCloud(p*vec2(9.,21.)+vec2(.059*t,c.s));
      float veil=dLobe((y-h+.027*(air.g-.5))*16.)*dFall(.31,.466,y);
      col+=mix(jade,newLeaf,air.x)*veil*air.y*(.057+.203*charge);
      col+=pollen*glints(p+vec2(.017*sin(t*.56),-.012*t),12.,t)*.49*veil;
    }
    if(p.y<.53){
      float base=cradle(centre,t,bend,centre,c.lapse);
      float radius=(.031+.014*c.full+.009*c.high)*smoothstep(.0,.41,t);
      float squash=.191*envelope(c.lapse-.058,.078,.16)-.083*envelope(c.lapse-.24,.14,.29)+.023*sin(2.6*t+c.s);
      float fall=sat(1.+c.lapse/.66);
      float y=base+radius*.953/(1.+squash)+(.149+.034*c.high)*(1.-fall*fall);
      vec2 drop=vec2(centre*w,y);
      float contact=dSpot((p-vec2(centre*w,base+.004))*vec2(9.,19.));
      col+=jade*contact*charge;
      if(c.full>.5){
        // A darker leaf underneath, with only its turned tip in focus.
        vec3 shade=col;
        blade(shade,p,vec2(w+.034,-.026),vec2(.49*w,.018+.008*sway),-.027,.036,c.s,.39*sway,.39);
        blade(shade,p,vec2(-.018,-.034),vec2(.26*w,.051-.007*sway),.017,.026,c.s+1.,.35*sway,.8);
        col+=(shade-col)*vec3(.25,.43,.47);
      }
      moonLeaf(col,p,x,t,bend,centre,c.lapse,charge);
      if(c.high>.5){
        float u=.85+.031*sin(t*1.19);
        float v=.108+.031*sin(t*.98+c.s);
        dew(col,p,vec2(u*w,cradle(u,t,bend,centre,c.lapse)+.017),.017,.031,charge,c.s+1.);
        dew(col,p,vec2(v*w,cradle(v,t,bend,centre,c.lapse)+.012),.012,.02,charge,c.s-1.);
      }
      dew(col,p,drop,radius,squash,charge,c.s);
      if(c.high>.5&&c.lapse>.0&&c.lapse<.89){
        for(int i=0;i<7;i++){
          float j=float(i),a=c.lapse-.013*j;
          float hand=i%2==0?1.:-1.;
          float k=fract(.71*c.s+j*.618);
          float life=smoothstep(.0,.09,a)*dFall(.31,.74,a);
          vec2 hit=vec2(w*centre+hand*(.034+a*(.136+.158*k)),
                        base+.006+a*(.411+.32*k)-1.04*a*a);
          col+=tipLight*dSpot((p-hit)*(239.+151.*k))*life;
          col+=pollen*dSpot((p-hit)*71.)*life*.31;
        }
      }
      col+=pollen*contact*(.41*impact+.126*charge);
    }
    col+=fireflies(p,c,outflow)*(.694+.176*impact+.147*c.next);
    return col+pollenCloud(p,c,.18+.22*charge)*.83;
  }
`;var N=`
  // Orthographic relief of one tree, from the root flare to the fork.
  // Retain the front surface coordinates for shading once per fragment.
  struct Heartwood {
    float depth; float cover; vec4 bark; float bud;
  };
  void limb(inout Heartwood tree,vec2 p,vec2 a,vec2 b,float start,float end,
            float bend,float hook,float front,float id,vec2 clock){
    vec2 axis=b-a;
    float inv=inversesqrt(max(dot(axis,axis),.00001));
    axis*=inv;
    vec2 n=vec2(-axis.y,axis.x);
    float s=dot(p-a,axis);
    float u=s*inv;
    if(u<-.17||u>1.13||(clock.y>.0&&u<.0))return;
    float v=clamp(u,.0,1.),mid=4.*v*(1.-v);
    float arch=mid*(bend+hook*(v-.47)+.003*sin(10.2*v+id));
    float h=dot(p-a,n)-arch;
    float r=mix(start,end,v)*(.94+.082*sin(12.*v+id)+.057*cos(27.*v-id));
    if(p.y>.53)r*=1.-.32*smoothstep(.32,.86,v);
    r*=smoothstep(-.17,.0,u)*dFall(1.,1.13,u);
    // Propagate along each fork, including low and downward-facing tips.
    // Leave the roots and the resting silhouette at their full radius.
    float age=clock.x-clock.y*v;
    if(age<.0)return;
    // A curved bud at the advancing end, then thickening behind it.
    float tip=max(.0,1.-age*32.);
    r*=sqrt(max(.0,1.-tip*tip))*(.52+.48*smoothstep(.01,.092,age));
    if(abs(h)>r+.002||r<.0002)return;
    float rel=h/r;
    float edge=r-abs(h);
    float z=sqrt(max(.0,r*r-h*h))+front+mid*.003;
    if(front>.0)z-=front*dFall(.0,.21*r,edge);
    // Recess the crotch into its parent so that the bark runs across
    // the joint. The thin side takes over as it leaves the larger limb.
    if(clock.y>.0)z-=r*.79*dFall(.0,.48,v);
    float tipFade=smoothstep(.0,.046,age);
    tree.cover=max(tree.cover,min(.002*tipFade-.001,edge));
    // Blend surface orientation across the graft but keep its silhouette.
    float blend=min(.013,r*.34);
    if(z>tree.depth-blend){
      // Light comes from the clearing. The opposite faces of a fork
      // cannot both catch a right-hand rim, nor can a root be lit from below.
      vec2 source=vec2(.056-p.x,1.04-p.y);
      float light=dot(n,source)*inversesqrt(dot(source,source)+.0002);
      float share=smoothstep(-blend,blend,z-tree.depth);
      tree.bark=mix(tree.bark,vec4(clamp(rel,-1.,1.),s,r,light),share);
      tree.bud=mix(tree.bud,1.-smoothstep(.021,.115,age),share);
      tree.depth=max(z,tree.depth);
    }
  }
`;var de=n.group([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),he=`
  float trunkAxis(float y,float s){
    float tilt=.014*sin(9.7*y+.36)+.006*sin(y*24.+s);
    return mix(tilt,-.004,smoothstep(.447,.649,y));
  }
  Heartwood ancient(vec2 p,Cast c){
    Heartwood a=Heartwood(-1.,-.02,vec4(.0),.0);
    float y=p.y,t=c.t;
    float size=.73+.16*c.full+.11*c.high;
    if(y<.38){
      // The oldest roots embrace the soil. Younger ones cross in front.
      limb(a,p,vec2(.011,.278),vec2(-.238,.018),.071*size,.008,.033,-.082,-.014,3.2,vec2(1.,0.));
      limb(a,p,vec2(-.014,.291),vec2(.26,.002),.074*size,.012,-.036,.102,-.012,5.6,vec2(1.,0.));
      limb(a,p,vec2(-.048,.168),vec2(-.172,.004),.028,.008,-.004,-.038,.006,11.1,vec2(1.,0.));
      if(c.full>.5){
        limb(a,p,vec2(.031,.243),vec2(.218,.019),.041,.005,-.008,.098,-.023,1.8,vec2(1.,0.));
        limb(a,p,vec2(-.031,.213),vec2(-.271,.081),.049,.005,.004,-.053,.038,8.3,vec2(1.,0.));
        limb(a,p,vec2(.032,.205),vec2(.247,.057),.042,.005,-.018,.063,.039,1.4,vec2(1.,0.));
      }
      if(c.high>.5){
        limb(a,p,vec2(-.026,.228),vec2(-.137,.022),.036,.008,.015,-.05,.061,2.4,vec2(1.,0.));
        limb(a,p,vec2(.014,.2),vec2(.072,-.02),.038,.018,-.021,.044,.072,7.6,vec2(1.,0.));
        limb(a,p,vec2(.124,.108),vec2(.253,.068),.023,.004,.006,.038,.012,4.2,vec2(1.,0.));
      }
    }
    if(y<.73){
      float centre=trunkAxis(y,c.s);
      float buttress=dFall(.038,.266,y);
      float width=(.071+.007*sin(15.7*y-.42)+buttress*.039+.003*smoothstep(.517,.652,y))*size;
      float flare=smoothstep(.051,.183,y);
      // The short cast has no foreground shoots to cover the foot.
      // Keep the bole behind the two rear roots below the soil line.
      width*=dFall(.666,.728,y)*mix(max(.66,flare),flare,c.full);
      float h=p.x-centre;
      vec4 ridge=dTap(p*vec2(38.,19.)+c.s);
      h+=.008*(ridge.x-.5);
      float z=sqrt(max(.0,width*width-h*h))*(.54+.46*flare);
      if(abs(h)<width+.002&&width>.0003){
        a.cover=max(a.cover,width-abs(h));
        if(z>a.depth-.019){
          float take=smoothstep(-.019,.019,z-a.depth);
          a.depth=max(a.depth,z);
          a.bark=mix(a.bark,vec4(clamp(h/width,-1.,1.),y,width,.78),take);
          a.bud=.0;
        }
      }
    }
    if(y>.51){
      // Recess the undersides of the two leaders into the common
      // cylinder. They have reached full width before their first fork.
      size*=.814+.186*smoothstep(.631,.716,y);
      ${de}
    }
    return a;
  }
`,ve=`
  vec3 bole(Heartwood a,vec2 p,Cast c,float sap,float sky){
    float y=p.y,r=a.bark.z;
    float x=clamp(a.bark.x,-1.,1.);
    float branch=smoothstep(.62,.82,y);
    float foot=dFall(.037,.245,y);
    float limb=max(branch,foot);
    float graft=smoothstep(.126,.236,y)*dFall(.57,.735,y);
    float axis=p.x-trunkAxis(y,c.s);
    float side=mix(x*a.bark.w,axis*7.5,graft);
    float facing=sqrt(max(.0,1.-x*x));
    float sun=sat(.13+.46*facing+.48*side);
    float rim=smoothstep(.51,1.,abs(x))*sat(.29+.91*side);
    float warp=1.+1.136*branch+1.11*foot;
    float travel=y+(.23*branch-.41*foot)*abs(axis);
    vec2 uv=vec2(axis/warp,travel);
    vec4 wrinkle=dTap(uv*vec2(21.,7.)+c.s);
    uv.x+=.014*(wrinkle.r-.5)+.002*sin(34.*travel);
    // The same bark runs right through the crotch. A second sample,
    // parameterised along the local tangent, takes over at the tips.
    vec2 tc=barkUV(uv*vec2(1.92,.965)+vec2(.462,.021));
    vec2 turn=barkUV(vec2(.47+x*r*4.27,a.bark.y*1.78+.27));
    vec3 wood=vec3(.351,.27,.14),normal=vec3(.5,.5,.7);
    if(uGroveReady>.5){
      float along=limb*(1.-smoothstep(.033,.091,r))*.69;
      wood=mix(texture2D(uGrove,tc,-.68).rgb,texture2D(uGrove,turn,-.45).rgb,along);
      normal=mix(texture2D(uGroveDepth,tc,-.68).rgb,texture2D(uGroveDepth,turn,-.45).rgb,along);
    }
    vec4 ridges=dTap(uv*vec2(115.,24.)+wrinkle.yw*.69);
    float wet=1.-normal.b;
    float relief=(normal.x-.5)*1.26+(normal.y-.5)*.712;
    float scatter=sat(sun+.72*relief);
    float detail=smoothstep(.003,.024,r);
    float high=smoothstep(.719,.96,y);
    float ambient=.31+.18*sky;
    float cavity=smoothstep(.158,.362,wood.g);
    float moss=smoothstep(.112,.197,wood.g-wood.b+.041*foot-.021*side);
    vec3 lime=mix(vec3(.073,.185,.046),newLeaf,scatter*.62);
    vec3 col=wood*vec3(1.,.764,.596);
    col=mix(col,lime*(.276+.59*wood.g),moss*.78);
    col*=ambient*(.39+.36*facing)+scatter*scatter*(.58+.29*sky)*(.57+.72*cavity);
    float groove=smoothstep(.14,.67,wood.g);
    vec4 fleck=dTap(uv*vec2(373.,182.)+ridges.zy);
    float fine=.26*(fleck.g-.52)+.41*(ridges.y-.5);
    col*=.84+.48*groove+fine;
    col+=vec3(.015,.028,.026)*(.54+.52*branch);
    col+=vec3(.831,.607,.271)*rim*(.17+.34*high)*(.47+.85*scatter)*sky;
    col+=vec3(.138,.161,.078)*wet*scatter;
    float run=uv.x*36.+.55*wrinkle.b+.157*ridges.x;
    float cleft=fract(run)-.5;
    float seam=dLobe(cleft*13.)*(.36+.87*wrinkle.a);
    float deep=(1.-cavity)*(.18+.83*ridges.y);
    float glint=dLobe(cleft*4.32);
    float line=detail*(.61*seam+.17*glint+.32*deep)+.23*(1.-detail)*wet;
    col+=mix(pollen,tipLight,.47)*sap*(line+.066*sun+.31*rim);
    col+=jade*sap*(.079+.27*moss);
    float flux=.116+.19*c.high+.09*sin(.97*c.t+c.s+11.*y);
    col+=mix(pollen,tipLight,.29)*flux*line*(.33+.78*rim);
    col+=pollen*seam*detail*flux*wet;
    return mix(col,newLeaf*(.16+.29*sky+.28*sap),a.bud*(.21+.36*sun));
  }
`,ue=`
  // Deep-set clusters with staggered emergence. A leaf turns about
  // the point where the stem actually passes behind the moss.
  void youngGrowth(inout vec3 col,vec2 p,Cast c,float surge){
    for(int i=0;i<8;i++){
      if(i>=5&&c.high<.5)break;
      float j=float(i);
      vec4 shoot=texture2D(uNoise,(vec2(8.+j,floor(c.s*1.7))+.5)/256.);
      float k=shoot.r;
      float pos=fract(.4217*j+.048+.138*(shoot.g-.5));
      float side=pos-.5;
      vec2 base=vec2(pos*uAspect,.036+.053*side*side+.027*shoot.g);
      if(abs(p.x-base.x)>.139)continue;
      float age=c.t-.536-.42*abs(side)-.36*k;
      float open=smoothstep(.017,.621,age);
      if(open<.01)continue;
      float wind=.009*sin(1.59*c.t+pos*7.86)+.007*sin(c.s+.83*c.t-j);
      float size=.069+.052*k;
      for(int z=0;z<4;z++){
        if(z==3&&shoot.b<.43)break;
        float f=float(z),spread=f-1.41+.35*sin(j*1.71+f*3.91);
        float pitch=.37*sin(1.31*c.t+1.73*f+j)+.57*surge;
        float height=size*(1.09-.19*abs(spread)+.146*sin(14.21*j+f*1.26));
        vec2 tip=base+vec2(wind+.041*spread*open+.083*(shoot.a-.5),height)*open;
        float bow=(spread*.009+.012*(shoot.b-.5))*open;
        float width=(.006+.009*shoot.b)*open;
        float rise=1.86*age-.147+.11*spread;
        vec3 leaf=col;
        blade(leaf,p,base,tip,bow,width,2.19*j+1.63*f,pitch,rise);
        col=mix(col,leaf,.71+.25*k);
      }
    }
  }
`,V=N+he+ve+ue+`
  vec3 rootWake(vec2 p,Cast c){
    float t=c.t;
    vec2 q=p-vec2(.5*uAspect,.0);
    float y=q.y,x=q.x/uAspect;
    float foot=dFall(.091,.296,y);
    float root=dLobe((y-.103)*12.);
    float reach=.73*y+.28*abs(x);
    float sap=dLobe((t-.39-reach)*4.7);
    float wake=dLobe((abs(x)-.63*(t-.49))*7.5);
    float pulse=envelope(t-1.24,.58,1.05);
    float breath=c.rest*envelope(c.cycle-.78,.71,1.29)*(.21+.51*c.high);
    float echo=c.rest*dLobe((c.cycle-.89*reach)*4.2);
    float power=.47+.14*c.full+.19*c.high+.59*pulse+.35*breath+.075*sin(t*1.127+c.s);
    sap+=echo*(.29+.48*c.high)+foot*(.65*pulse+.35*breath);
    float tier=.52+.24*c.full+.24*c.high;
    vec3 col=slantLight(p,c,.84,.0,.54*pulse+.59*breath)*vec3(.83,.872,.86);
    float start=smoothstep(.023,1.114,t);
    vec4 loam=dTap(q*vec2(11.,8.)+c.s);
    vec4 moss=dTap(q*vec2(54.,78.)+.64*loam.xy);
    float bank=.076+.047*x*x+.029*(loam.g-.5)+.023*(moss.w-.47);
    vec3 ground=col;
    col+=newLeaf*root*(.053+.38*wake)*(.61+.41*loam.b);
    col*=1.-.68*dLobe(x*3.7)*dLobe((y-bank)*14.);
    Heartwood tree=ancient(q,c);
    float silhouette=smoothstep(-.0011,.0011,tree.cover);
    float reveal=dFall(start*1.32-.227,start*1.32,y+.072*(loam.w-.5));
    if(tree.cover>-.002){
      vec3 bark=bole(tree,q,c,tier*sap,power);
      float canopyShadow=smoothstep(.779,.956,y)*smoothstep(.34,.62,.57*loam.g+.43*moss.z);
      bark*=1.-.41*canopyShadow;
      col=mix(col,bark,reveal*silhouette);
    }
    if(y<.32){
      float soil=y-bank;
      float edge=dLobe(soil*49.);
      float surge=wake+.58*breath+.42*echo;
      vec3 bed=ground*(.67+.46*loam.g);
      bed+=vec3(.267,.478,.091)*moss.y*edge*(.31+.78*surge);
      if(c.full>.5)youngGrowth(col,p,c,surge);
      col*=1.-.58*dLobe((soil-.004)*38.);
      col=mix(col,bed,dFall(-.013,.011,soil));
      col+=mix(pollen,newLeaf,.69)*root*(.064+.34*surge)*(.21+loam.w*loam.g);
    }
    if(c.high>.5){
      vec2 plume=p+vec2(.007*sin(9.*y+1.38*t),-.046*t-.089*smoothstep(.42,2.03,t));
      col+=tipLight*sunPollen(plume*28.,t)*(.33+.73*pulse+.37*breath);
    }
    return col+pollenCloud(p,c,.29+.63*pulse+.62*breath)*(.67+.37*loam.g);
  }
`;var L=`
  // Winged seeds. The first set leaves the same seam at the instant
  // the pod opens. Drag turns the launch into a slow autorotating glide.
  vec3 seedFlight(vec2 p,vec2 origin,float release,Cast c,float force){
    vec3 col=vec3(.0);
    if(release<.0||release>2.72)return col;
    float t=c.t;
    for(int i=0;i<9;i++){
      float j=float(i);
      if(j>=3.+3.*c.full+3.*c.high)break;
      float r=fract(.71*uSeed+j*.618);
      float f=release-j*.027;
      if(f<=.0)continue;
      float spin=6.28*r+f*(3.8+3.21*r);
      float sweep=1.-exp2(-5.1*f);
      float far=.958+.058*sin(c.s+j*4.19);
      float end=mix(.035,.965,fract(.042+4.11*r));
      if(i==0||i==4)end=.11;
      if(i==2||i==7)end=.89;
      float x=mix(origin.x,end*uAspect,sweep)+sign(end-.5)*uAspect*.19*(4.*sweep*(1.-sweep))+.026*sin(spin)*sweep;
      float rise=force*mix(.36,.837,r);
      if(i<3)rise=force*(far-origin.y);
      float y=origin.y+rise*sweep-.058*f*f+.046*sin(spin*.81)*sweep;
      vec2 delta=p-vec2(x,y);
      if(dot(delta,delta)>.012)continue;
      float fade=dFall(.005,.012,dot(delta,delta))*smoothstep(.0,.11,f)*dFall(1.74,2.26,f);
      float phase=.49+.49*sin(spin*1.7);
      vec2 axis=vec2(cos(spin*.69),sin(spin*.69));
      float scale=.014+.013*r+.011*c.high;
      vec2 h=vec2(dot(axis,delta),dot(vec2(-axis.y,axis.x),delta))/scale;
      float u=h.x;
      float d=h.y-.19*u*u;
      vec2 loc=vec2((u-.74)*1.31,d*(3.4+6.7*phase));
      float film=dFall(.62,1.12,dot(loc,loc))*(.73+.19*sin(26.*u+5.*d));
      float core=dSpot(h*5.4);
      float hair=dSoft(d*57.)*film;
      col+=tipLight*(.41*hair+.27*film*dLobe((u-.53)*7.))*fade;
      col+=fade*(tipLight*(core*1.73+.54*dSoft(length(h)*2.7))+pollen*film*(.63+.32*phase));
      col+=newLeaf*fade*.16*dSpot(h*.7);
      col+=pollen*fade*dSpot(h*.67)*(.114+.121*phase);
      float trail=delta.y+.16*delta.x;
      col+=tipLight*dSpot(vec2(delta.x*242.,(trail+.018)*39.))*fade*dFall(.0,.03,trail)*.21*dFall(.31,.76,f);
    }
    return col;
  }
`,q=`  // A waxy valve and a thin illuminated petal have very different edges.
  // Use the curled midline as the material coordinate, even as it unrolls.
  void perianth(inout vec3 col,vec2 p,vec2 base,vec2 tip,float bend,float wide,
                float key,float shell,float opening,float sun){
    vec2 axis=tip-base;
    float span=max(.001,length(axis));
    axis/=span;
    vec2 d=p-base;
    float u=dot(d,axis)/span;
    if(u<=.0||u>=1.)return;
    float l=4.*u*(1.-u);
    float v=dot(d,vec2(-axis.y,axis.x))-bend*l;
    float width=wide*sqrt(l)*(.52+.79*u)*(.78+.22*l);
    float h=v/max(.0001,width);
    if(abs(h)>1.41)return;
    float curl=.14*sin(5.2*u+key)+.09*sin(3.*h+4.*u);
    float z=h+curl*l;
    float f=abs(z);
    float vein=z*13.+key+.58*sin(5.*u+z*1.72);
    vec4 n=dTap(vec2(vein,3.2*u+key));
    vec4 grain=dTap(vec2(vein*3.,u*8.4+key));
    float edge=f+.057*(n.g-.5)+.021*(grain.x-.5);
    float cover=dFall(.89,1.02,edge)*dFall(.966,1.,u);
    float line=dLobe((edge-.873)*17.);
    float lip=dLobe((z-.48*sin(4.*u+key))*4.5);
    float fold=.49+.51*sin(4.*u+1.84*z+key);
    float groove=.5*n.y+.31*grain.y+.19*n.z;
    float side=.18+.48*fold+.17*u+.26*groove;
    vec3 heart=mix(vec3(.69,.281,.011),vec3(.92,.83,.209),u);
    vec3 silk=mix(heart,vec3(.94,1.03,.796),smoothstep(.09,.67,u+.23*fold));
    silk=mix(silk,vec3(.052,.29,.096),.55*dLobe((u-.907)*6.));
    silk*=.17+.69*side+.15*groove;
    silk+=tipLight*(.22*lip+.39*line+.115*grain.z)*(.23+sun);
    vec3 hull=mix(vec3(.012,.076,.034),newLeaf,side*side*.64);
    hull*=.45+.46*n.z+.18*grain.g;
    hull+=tipLight*(.17*lip+.14*dLobe(h*31.)+.64*line)*(.21+.86*sun);
    vec3 skin=mix(silk,hull,shell);
    skin+=pollen*(1.-u)*(.06+.36*sun)*(.28+.72*opening);
    col=mix(col,skin,cover);
  }
`,ge=`  vec3 springPod(vec2 p,Cast c){
    float w=uAspect,t=c.t,beat=c.lapse;
    float fire=envelope(beat-.089,.17,.58);
    float after=envelope(beat-.74,.44,.76);
    float drift=.5+.5*sin(1.27*t+c.s);
    float open=smoothstep(-.063,.306,beat);
    float snap=fire-.43*envelope(beat-.36,.21,.38);
    float feed=.39+.15*c.full+.14*c.high+.44*fire+.18*drift+.27*c.next;
    vec2 base=vec2(.5*w,.073);
    vec2 pod=base+vec2(.0,.059);
    float dx=p.x-base.x;
    vec3 col=clearing(p,c,.5,.33+.41*after+.29*c.next,.56)*vec3(.56,.74,.69);
    // Two plumes curl out of the same cup, then the seeds glide on their own.
    float height=max(.0,p.y-base.y);
    float a=dx/(.058+height);
    // Ease into the launch without a discontinuous jump in plume speed.
    float age=max(.0,beat+.03);
    float rise=1.-exp2(-4.71*age*age/(age+.034));
    float current=dLobe((height-.92*rise)*5.6);
    float pull=.154*t+.51*rise;
    vec2 flow=vec2(a*.55+.03*sin(7.*height+t),height-pull);
    float fan=dLobe((abs(a)-.19-.045*sin(t+height*6.))*6.);
    float plume=smoothstep(.0,.052,height)*fan*(.35*current+.6*fire+.16*after+.29*c.next);
    col+=pollen*plume*(.28*dTap(flow*vec2(26.,2.)).g+1.33*glints(flow,15.,t)+leafMote(flow*33.,t,.12));
    if(p.y<.366){
      float halo=dSpot((p-pod)*vec2(8.,12.));
      col*=.34+.66*smoothstep(.03,.35,p.y);
      col+=mix(jade,pollen,.42)*halo*(.52+.81*fire+.24*drift);
      float width=min(w,.495);
      for(int j=0;j<2;j++){
        float signX=j==0?1.:-1.;
        float wind=sin(t*1.11+signX+c.s);
        vec2 foot=base-vec2(.0,.035);
        blade(col,p,foot,base+vec2(.49*width*signX,-.051+.014*wind),.047*signX,.042,c.s+signX,wind,.64);
        if(c.high>.5)blade(col,p,foot,base+vec2(.369*width*signX,.125+.008*wind),-.023*signX,.039,c.s+3.*signX,wind,open);
      }
      // Back petals catch the light first. A shorter front whorl curls away later.
      for(int i=0;i<7;i++){
        if(i>=3&&c.full<.5)break;
        if(i>=5&&c.high<.5)break;
        float j=float(i);
        float edge=floor((j+1.)*.5)/3.;
        float hand=mod(j,2.)<.5?1.:-1.;
        float key=j*2.41+1.38;
        float wind=sin(t*1.24+key+c.s)-.91*c.next;
        float lift=smoothstep(-.131+.049*edge,.313+.21*edge,beat)*(1.-.084*c.next);
        float reach=edge*(.05+.332*lift+.024*snap+.017*wind);
        vec2 tip=base+vec2(width*hand*reach,
              .115+.045*lift-.115*edge*edge*lift+.009*wind-.019*fire);
        perianth(col,p,base,tip,hand*(.004-.031*edge*lift),
          (.032+.009*edge)*(.48+.52*lift),key,.0,open,feed);
      }
      // Two halves of the seed capsule recoil about a fixed hinge.
      for(int i=0;i<2;i++){
        float hand=i==0?1.:-1.;
        float bend=sin(.97*t+c.s+.63*hand);
        float split=.34*open+.02*snap+.01*bend*open;
        vec2 tip=base+vec2(width*hand*split,.148-.125*open+.014*bend*open-.02*snap);
        perianth(col,p,base,tip,-hand*(.024+.019*open),.038,hand+.84,1.,open,feed);
      }
      vec2 q=p-pod+vec2(.0,.024*open);
      float gold=dSpot(q*vec2(27.,41.));
      col+=tipLight*(gold*(.21+1.16*fire+.38*c.next)+.41*halo*fire);
      col+=pollen*dLobe(q.x*221.)*dLobe((q.y-.012)*20.)*(1.-open);
      if(c.full>.5){
        for(int j=0;j<9;j++){
          float k=float(j)-4.;
          float y=.029+.018*fract(k*.618+.31)+.005*sin(k+t);
          float u=q.y/max(.001,y);
          float x=q.x-.014*k*(.33+.66*u*u)*open;
          float filament=dSoft(x*1160.)*smoothstep(.0,.2,u)*dFall(.94,1.,u);
          float head=dSpot(vec2(x*321.,(q.y-y)*235.));
          col=mix(col,vec3(.82,.32,.018),open*filament*.81);
          col+=open*tipLight*head*(.79+.72*drift);
        }
      }
      for(int i=0;i<5;i++){
        if(i>=3&&c.full<.5)break;
        float hand=i==0||i==3?1.:-1.;
        float s=i==2?.0:(i<2?1.:.55);
        float part=smoothstep(.012,.529+.076*s,beat);
        vec2 anchor=base+vec2(.0,.018);
        vec2 top=anchor+vec2(hand*width*.275*s*part,.091-(.161-.055*s*s)*part+.006*sin(t+hand+3.*s));
        perianth(col,p,anchor,top,hand*s*(.008-.024*part),.016+.023*part,float(i)+.5,.015,open,feed*.59);
      }
    }
    float force=.85+.084*c.full+.127*c.high;
    col+=seedFlight(p,pod,beat,c,force);
    if(c.full>.5&&t>2.88)col+=seedFlight(p,pod,c.cycle+.19,c,force*.99)*(.47+.35*c.high);
    return col+spores(p,c,.19+.37*after+fire*.52);
  }
`,ct=L+q+ge;var I=L+q+`  vec3 springPod(vec2 p,Cast c){
    float w=uAspect,t=c.t,beat=c.lapse;
    float fire=envelope(beat-.089,.17,.58);
    float after=envelope(beat-.74,.44,.76);
    float drift=.5+.5*sin(1.27*t+c.s);
    float open=smoothstep(-.063,.306,beat);
    float snap=fire-.43*envelope(beat-.36,.21,.38)+.176*c.next;
    float feed=.321+.132*c.full+.107*c.high+.39*fire+.167*drift+.24*c.next;
    vec2 base=vec2(.5*w,.073);
    vec2 pod=base+vec2(.0,.059);
    float dx=p.x-base.x;
    vec3 col=slantLight(p,c,.97,.0,.267*fire+.38*after+.34*c.next);
    // Two plumes curl out of the same cup, then the seeds glide on their own.
    float height=max(.0,p.y-base.y);
    float a=dx/(.058+height);
    // Ease into the launch without a discontinuous jump in plume speed.
    float age=max(.0,beat+.03);
    float rise=1.-exp2(-4.71*age*age/(age+.034));
    float current=dLobe((height-.92*rise)*5.6);
    float pull=.109*t+.51*rise;
    vec2 flow=p+vec2(.009*sin(4.6*height+t),-pull);
    float fan=dLobe((abs(a)-.19-.045*sin(t+height*6.))*6.);
    float plume=smoothstep(.0,.052,height)*fan*(.35*current+.6*fire+.16*after+.29*c.next);
    col+=pollen*plume*(.39*dTap(flow*vec2(22.,4.)).g+.98*glints(flow,18.,t)+sunPollen(flow*31.,t));
    if(p.y<.41){
      float halo=dSpot((p-pod)*vec2(8.,12.));
      col*=.34+.66*smoothstep(.03,.35,p.y);
      col+=mix(jade,pollen,.42)*halo*(.52+.81*fire+.24*drift);
      float width=min(w,.495);
      for(int j=0;j<2;j++){
        float signX=j==0?1.:-1.;
        float wind=sin(t*1.11+signX+c.s);
        vec2 foot=base-vec2(.0,.035);
        blade(col,p,foot,base+vec2(.49*width*signX,-.051+.014*wind),.047*signX,.042,c.s+signX,wind,.64);
        if(c.high>.5)blade(col,p,foot,base+vec2(.369*width*signX,.125+.008*wind),-.023*signX,.039,c.s+3.*signX,wind,open);
      }
      // Back petals catch the light first. A shorter front whorl curls away later.
      for(int i=0;i<7;i++){
        if(i>=3&&c.full<.5)break;
        if(i>=5&&c.high<.5)break;
        float j=float(i);
        float edge=floor((j+1.)*.5)/3.;
        float hand=mod(j,2.)<.5?1.:-1.;
        float key=j*2.41+1.38;
        float wind=sin(t*1.24+key+c.s)-.91*c.next;
        float lift=smoothstep(-.131+.049*edge,.313+.21*edge,beat)*(1.-.084*c.next);
        float reach=edge*(.05+.332*lift+.024*snap+.017*wind);
        vec2 tip=base+vec2(width*hand*reach,
              .115+.045*lift-.115*edge*edge*lift+.009*wind-.019*fire);
        perianth(col,p,base,tip,hand*(.004-.031*edge*lift),
          (.032+.009*edge)*(.48+.52*lift),key,.0,open,feed);
      }
      // Two halves of the seed capsule recoil about a fixed hinge.
      for(int i=0;i<2;i++){
        float hand=i==0?1.:-1.;
        float bend=sin(.97*t+c.s+.63*hand);
        float split=.34*open+.02*snap+.01*bend*open;
        vec2 tip=base+vec2(width*hand*split,.148-.125*open+.014*bend*open-.02*snap);
        perianth(col,p,base,tip,-hand*(.024+.019*open),.038,hand+.84,1.,open,feed);
      }
      vec2 q=p-pod+vec2(.0,.024*open);
      float gold=dSpot(q*vec2(27.,41.));
      col+=tipLight*(gold*(.21+1.16*fire+.38*c.next)+.41*halo*fire);
      col+=pollen*dLobe(q.x*221.)*dLobe((q.y-.012)*20.)*(1.-open);
      if(c.full>.5){
        for(int j=0;j<9;j++){
          float k=float(j)-4.;
          float y=.029+.018*fract(k*.618+.31)+.005*sin(k+t);
          float u=q.y/max(.001,y);
          float x=q.x-.014*k*(.33+.66*u*u)*open;
          float filament=dSoft(x*1160.)*smoothstep(.0,.2,u)*dFall(.94,1.,u);
          float head=dSpot(vec2(x*321.,(q.y-y)*235.));
          col=mix(col,vec3(.82,.32,.018),open*filament*.81);
          col+=open*tipLight*head*(.79+.72*drift);
        }
      }
      for(int i=0;i<5;i++){
        if(i>=3&&c.full<.5)break;
        float hand=i==0||i==3?1.:-1.;
        float s=i==2?.0:(i<2?1.:.55);
        float part=smoothstep(.012,.529+.076*s,beat);
        vec2 anchor=base+vec2(.0,.018);
        vec2 top=anchor+vec2(hand*width*.275*s*part,.091-(.161-.055*s*s)*part+.006*sin(t+hand+3.*s));
        perianth(col,p,anchor,top,hand*s*(.008-.024*part),.016+.023*part,float(i)+.5,.015,open,feed*.59);
      }
    }
    float force=.83+.086*c.full+.107*c.high;
    col+=seedFlight(p,pod,beat,c,force);
    if(c.high>.5&&t>2.88)col+=seedFlight(p,pod,c.cycle+.19,c,force*.99)*(.47+.35*c.high);
    return col+pollenCloud(p,c,.19+.37*after+fire*.52);
  }
`;var W=`
  float talon(float h,float rank){
    float hook=sin(3.51*h+.34);
    float curl=rank*(.151+.076*h-.052*hook)+abs(rank)*.022*sin(7.1*h+.71);
    return .798-.631*h+.116*hook+curl;
  }
  vec3 slashedBark(vec2 p,Cast c){
    float w=uAspect,t=c.t;
    float h=1.-p.y;
    float clock=t-.24+.31*(.77-t+c.lapse);
    float rush=envelope(clock-.26,.22,.58);
    float side=p.x-.5*w;
    float bank=p.x/w-.5;
    float pulse=energy(h).x;
    vec3 grove=slantLight(p,c,.26,.07,.53*rush);
    // A grazing wash breaks over the foreground ridges. The near plane
    // leaves space above and below the diagonal strike for the far trees.
    vec2 near=vec2(side-.091*(p.y-.5)+.029*sin(5.1*p.y+c.s),p.y);
    vec2 tc=barkUV(near*vec2(1.06,.925)+vec2(.493,.032));
    vec3 bark=vec3(.26,.19,.131),map=vec3(.5,.5,.8);
    if(uGroveReady>.5){
      bark=texture2D(uGrove,tc).rgb;
      map=texture2D(uGroveDepth,tc).rgb;
    }
    vec2 n=(map.xy-.5)*2.;
    float plane=bank-.64*(p.y-.48);
    float path=1.-smoothstep(.239,.71,abs(plane));
    float light=sat(.36+.71*dot(n,vec2(.81,.56))+.26*sin(9.*side-4.*p.y));
    float moss=smoothstep(.03,.128,bark.g-bark.b);
    float glimmer=.5+.5*sin(t*1.07+5.*p.y+c.s);
    vec3 wood=bark*mix(vec3(.221,.273,.119),vec3(.57,.792,.367),light*light);
    wood+=jade*(.12+.13*glimmer)*moss*light;
    vec3 col=mix(grove*.8,wood+.097*grove,path*.93);
    float pixel=max(.00028,fwidth(p.y));
    float dust=.0;
    for(int i=0;i<3;i++){
      if(i>=1&&c.full<.5)break;
      if(i==2&&c.high<.5)break;
      float rank=i==0?.0:i==1?-1.:1.;
      float travel=clock-.485*h-.055*rank;
      float entry=smoothstep(-.018,.026,travel);
      float tip=envelope(travel,.053,.109);
      float peel=envelope(travel-.074,.086,.33);
      float returnLight=c.high*energy(h).y;
      float breathe=.5+.5*sin(t*.93-5.7*h+rank*.84+c.s);
      float shine=.286+.29*breathe+.66*peel+.43*returnLight;
      float reach=smoothstep(-.037,.183,h-.038*abs(rank)+.041*rank)
        *dFall(.798,1.08,h+.06*abs(rank)-.063*rank);
      float taper=pow(reach,.711);
      vec4 rind=dTap(vec2(9.61*rank+c.s,h*16.));
      vec4 split=dTap(vec2(12.72*rank+c.s,h*49.1+.49*rind.g));
      float track=p.x-w*talon(h,rank)+taper*(.0046*(rind.z-.5)+.0011*(split.b-.5));
      float aa=max(.73*pixel,.61*fwidth(track));
      float width=entry*taper*(.011+.004*c.full+.003*c.high)*(.81-.103*rank+.26*peel+.043*breathe);
      width*=.77+.31*rind.y+.155*split.g;
      float exposure=smoothstep(.0,.0017+aa,width);
      float rimSide=smoothstep(-aa,aa,track);
      // A flake rooted outside the cut can hide part of the seam. The
      // tip throws light over it, leaving a darker notch as the bark cools.
      float flap=smoothstep(.44,.72,.54*rind.z+.46*split.x);
      float lift=flap*rimSide*(1.-.39*peel);
      float gap=abs(track)-width*(1.-.23*lift);
      float catchLight=smoothstep(.31,.68,.45*rind.g+.36*split.b+.18*bark.g+.12*n.y);
      float lit=mix(.097+.93*catchLight,1.,max(tip,peel))*(1.-.54*lift);
      float layer=sat((gap+.001)/(.001+.56*width));
      float outer=smoothstep(-aa,aa,gap);
      float dark=1.-outer;
      float wall=dFall(.0,.001+(.57+.46*lift)*width+aa,gap)*outer;
      float flute=dLobe((gap-.35*width)/(.001+aa+.12*width));
      float splinter=.23*(split.g-.5)+.092*n.x+.19*lift;
      float shoulder=gap-width*(.42+.36*rind.y+splinter);
      float ridge=dLobe(shoulder/(.001+.81*aa));
      float grain=.62+.36*rind.x+.21*n.y+.34*split.x;
      float heat=(.74+.26*rimSide)*shine*grain;
      // The dark side recedes, with reflected green light well below
      // the torn lip. Luminous filaments have pixel-integrated widths.
      float core=dLobe(track/(.0013+.12*width+aa));
      float cavity=dLobe((gap+.31*width)/(.0014+.17*width+aa));
      vec3 hollow=vec3(.002,.011,.011)+grove*(.049+.079*rind.g);
      float grainShadow=.51+.47*split.g+.37*n.y;
      hollow+=jade*heat*(.037+.29*cavity*(1.-rimSide));
      hollow+=vec3(.21,.084,.026)*cavity*rimSide*(.38+.65*lift)*grainShadow;
      hollow+=newLeaf*core*(.083*shine+.41*peel);
      float fringe=dLobe(gap/(.00093+.46*aa+.00031*reach));
      float spark=dLobe((gap+.0017)/(.00058+.88*aa));
      float amber=.16+.43*rimSide+.37*rind.g;
      vec3 tint=mix(vec3(.273,.965,.436),pollen,amber);
      vec3 lip=mix(vec3(.062,.027,.016),vec3(.57,.279,.078),amber);
      lip*=grain*(.18+.47*layer+.34*flute+.71*n.y+.37*split.b);
      lip=mix(lip,bark*vec3(.71,.56,.39)*grainShadow,lift*.88);
      float sliver=dLobe((gap-.142*width-.31*shoulder)/(.001+.73*aa));
      col*=1.-.39*dLobe((gap-.73*width)*93.)*exposure;
      col=mix(col,hollow,dark*exposure);
      col=mix(col,lip,wall*exposure);
      col+=exposure*tint*heat*(.24*wall*lit+ridge*.27*rimSide+flute*amber*.32*lit);
      col+=vec3(.926,.546,.251)*sliver*grainShadow*lift*outer*exposure*.56;
      col+=tint*fringe*exposure*lit*(.42+2.26*heat+.67*peel)*(.21+.79*rimSide);
      col+=tipLight*spark*exposure*lit*(.79*heat+.76*peel)*rimSide;
      float spread=dLobe(gap*67.)+.41*dLobe(gap*24.);
      float torn=dLobe((shoulder+.002*split.z)/(.001+.66*aa));
      col+=tipLight*exposure*heat*torn*outer*rimSide*smoothstep(.38,.86,split.b);
      col+=tint*spread*exposure*(.037+.28*tip);
      col+=tint*spread*heat*exposure*(.12+.32*rimSide)*(.32+.68*lit)*(.46+.54*outer);
      float spray=dLobe((track-.004)*37.)*tip;
      col+=tipLight*spray*(.72+.79*core+.52*grain)*taper;
      dust+=exposure*(.16+.88*peel+.48*returnLight)*dLobe(track*22.);
    }
    // Broken fibres are free to tumble after the tip has passed.
    for(int i=0;i<19;i++){
      float j=float(i);
      if(j>=5.+6.*c.full+8.*c.high)break;
      float rank=i%3==0?.0:i%3==1?-c.full:c.high;
      float k=fract(j*.618+.41*uSeed);
      float z=i%2==0?.055+.177*k:.74+.18*k;
      float age=clock-.485*z-.055*rank;
      if(age<.0||age>1.68)continue;
      float kick=1.-exp(-3.4*age);
      vec2 origin=vec2(w*talon(z,rank),1.-z);
      vec2 pos=origin+vec2((.092+.113*k)*sin(j*4.89+1.)*kick,(.08+.124*k)*kick-.205*age*age);
      vec2 d=p-pos;
      if(dot(d,d)>.003)continue;
      float spin=j*5.39+age*(3.41+6.*k);
      vec2 axis=vec2(cos(spin),sin(spin));
      float life=dFall(.81,1.61,age)*smoothstep(.0,.071,age);
      float turn=.45+.42*sin(1.47*spin);
      vec2 local=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/(.007+.014*k);
      float burr=abs(local.y+.13*local.x*local.x)/(.09+.17*turn);
      float shape=dFall(.39,1.06,local.x*local.x+burr);
      col+=mix(vec3(.49,.186,.023),tipLight,turn)*shape*life*(.34+.86*turn);
      col+=pollen*life*.172*dSpot(d*92.);
    }
    vec2 drift=p+vec2(.012*sin(5.6*p.y+t),.047*t+.114*smoothstep(.26,1.31,t));
    col+=tipLight*sunPollen(drift*41.,t)*dust;
    return col+pollenCloud(p,c,.29+.47*rush+.25*pulse)*(.74+.28*rush);
  }
  vec3 leafRush(vec2 p,Cast c){
    if(uHabit==1.)return thermal(p,c);
    return slashedBark(p,c);
  }
`;var K=`
float luminanceOf(vec3 rgb){return dot(rgb,vec3(.237,.667,.096));}
float thirdLight(float d){
 // Timed inside the short reveal too. Let it subside before the return.
 return peak(moment()-(1.17+.48*d),.326,.636)*scale();
}
float windowLight(vec2 v,float age){
 float spread=max(.041,-v.y);
 float ray=v.x/spread;
 vec4 broken=dTap(vec2(6.47*ray+.095*age,4.7));
 return (.16+broken.r*broken.r)*bell(ray*1.28)*smoothstep(.008,.136,-v.y);
}
float solarPath(vec2 p,vec2 lamp,float sky,float pool,float shine){
 vec2 a=p-lamp;
 float zenith=dSpot(a*vec2(6.2,8.3))+.47*windowLight(a,uAge);
 float gleam=bell((a.x+.025*sin(31.*p.y))*10.1)*shine;
 return sky*zenith+pool*gleam;
}
`;var _=`  // Keep the entire scatter kernel inside the cell, even at maximum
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

`;var Y=D+K+_+`
  uniform sampler2D uGrove,uGroveDepth;
  uniform float uGroveReady;

  vec2 groveUV(vec2 p){
    return vec2(.5+1.6*p.x,clamp(p.y,.004,.996)*(1216./1840.));
  }
  vec2 barkUV(vec2 p){
    return vec2(clamp(p.x,.003,.997),(1232.+608.*clamp(p.y,.004,.996))/1840.);
  }
  vec3 slantLight(vec2 p,Cast c,float warm,float moon,float strength){
    vec2 q=p-vec2(uAspect*.5,.0);
    // Reframe the clearing for each spell without moving the scene when
    // the player lifts the card. Preserve the whole crown on a wide screen.
    float zoom=.819+.144*warm+.027*sin(c.s);
    float scaleX=min(zoom,.551/uAspect);
    vec2 tc=vec2(q.x*scaleX+.034*moon,.982-(1.-q.y)*zoom);
    vec2 light=vec2((.044-.034*moon)/scaleX,1.-.087/zoom);
    vec2 v=q-light;
    float t=c.t;
    vec2 sky=groveUV(tc);
    vec3 base=vec3(.026,.092,.063),map=vec3(.29,.24,.4);
    if(uGroveReady>.5){
      base=texture2D(uGrove,sky).rgb;
      map=texture2D(uGroveDepth,sky).rgb;
    }
    float d=map.r;
    float far=smoothstep(.178,.631,d);
    float leaf=smoothstep(.568,.805,map.b);
    float aperture=smoothstep(.616,.94,d);
    float sun=dSpot(v*vec2(8.7,9.2));
    float height=smoothstep(.34,.95,q.y);
    float floorLight=dLobe((q.y-.117)*8.);
    vec3 e=energy(.12+.74*q.y+.14*far);
    float lift=e.x+.62*e.y+.39*e.z;
    float surge=energy(.976).x+.73*energy(.976).y;
    float air=.5+.5*sin(.913*t+c.s);
    float lightPower=(.324+.27*c.full+.177*c.high+.21*air)*(.736+.71*strength+.49*surge);
    vec4 cloud=dTap(q*vec2(7.,9.)+vec2(c.s+.17*t,.16*t));
    vec4 veil=dTap(q*vec2(18.,24.)+cloud.yx+vec2(.17*t,-.34*t));
    vec3 gold=mix(vec3(.773,.989,.596),vec3(1.,.883,.415),warm);
    vec3 cool=mix(vec3(.12,.48,.397),vec3(.066,.323,.522),moon);
    gold=mix(gold,vec3(.423,.893,1.),moon);
    float lit=.41+.37*cloud.r+.29*veil.g+.23*lift;
    vec3 bark=base*mix(vec3(.653,.877,.827),vec3(.34,.711,.817),moon)*lit;
    // Absorption increases with distance. Light still catches the leaves
    // on the far trees and individual tiny flowers along the lower bank.
    float pad=smoothstep(.017,.325,base.g-base.b);
    float moss=(.47+.53*leaf)*pad;
    float bud=smoothstep(.82,.946,map.b)*base.r;
    bark+=mix(jade,newLeaf,.33+.37*warm)*moss*(.048+.316*lift+.11*air)*lit;
    bark+=pollen*bud*(.36+.36*air+.68*lift);
    vec3 mist=cool*(.501+.226*cloud.r+.15*height)+gold*sun*(.22+.361*lightPower);
    vec3 col=mix(bark,mist,.78*far);
    col+=cool*far*dLobe((p.y-.416)*10.)*(.179+.13*veil.r);
    col+=gold*(.28+.61*lightPower)*sun*(.154+.36*far+.61*aperture);
    float gap=smoothstep(.043,.354,d);
    float slope=v.x/max(.047,-v.y);
    float shaft=windowLight(v,t)*(.21+.74*gap);
    float slit=dTap(vec2(21.6*slope+.041*t,c.s+.067*t)).g;
    float fan=dLobe((slope+.451)*3.)+.36*dLobe((slope-.21)*4.2);
    col+=gold*shaft*(.33+fan)*(.41+.46*slit)*lightPower*(.41+.84*cloud.g);
    col+=mix(gold,vec3(1.),.51)*lightPower*(dSpot(v*30.)+.8*dSpot(v*73.))*(.124+.97*gap);
    col+=mix(cool,newLeaf,.48)*floorLight*lift*(.067+.24*pad)*(.58+.76*veil.x);
    return col+.016*cool;
  }
  // Light and air have independent coordinates. Every seed stays round,
  // including in the strongest updraught and at the edges of a shaft.
  vec3 pollenCloud(vec2 p,Cast c,float power){
    float t=c.t;
    vec2 slow=p+vec2(.011*sin(.81*t+3.87*p.y+c.s),-.031*t);
    vec3 col=tipLight*sunPollen(slow*29.+c.s,t)*(.32+.52*power);
    if(c.full>.5){
      vec2 near=p+vec2(-.016*t,.014*t+.007*sin(.74*t+4.83*p.x));
      col+=pollen*sunPollen(near*15.3,t)*(.37+.44*power);
      if(c.high>.5)col+=newLeaf*glints(slow*.96,7.4,t)*(.068+.097*power);
    }
    return col;
  }
`;var J=`
  float canopyFlow(vec2 p){
    float slow=.53*sin(3.1*p.x-1.48*t+1.6*p.y)+.34*sin(7.*p.y+2.13*t+.9*p.x);
    float outbound=exp(-sq((t-.76-.205*(1.-p.x))/.23))*full;
    float reply=exp(-sq((t-1.42-.29*p.x)/.216))*royal;
    float curl=royal*smoothstep(2.13,3.26,t)*exp(-sq((mod(t-.37*p.x,4.37)-1.62)/.412));
    return slow*.36+reply-outbound+curl*.43;
  }
`,Q=`
  float rustle(float x){
    float front=.99*t+.34*sin(1.23*t)+1.53*x-1.03;
    float crest=.5+.5*cos(front);
    return smoothstep(2.52,3.51,t)*full*sq(sq(sq(crest)));
  }
`;var me=[[...p[0]],[...p[1],[6,.51,.211,.774,.036,.57],[16,.75,-.243,.719,.034,.64]],[...p[2],[11,.32,-.164,.873,.032,.78],[14,.43,.182,.818,.037,.83],[16,.54,-.182,.789,.036,.86],[6,.67,.251,.731,.042,.92]]];function ee(){return U(me,n)}var be=G+c+`
  uniform float uHandoff,uReveal;
  float t,full,royal;
  float sq(float x){return x*x;}
  ${J}
  ${Q}
  void main(){
    t=uAge*(.905+.155*fract(uSeed*8.72))*(uCut==2.?1.21:uCut==4.?1.12:1.);
    full=step(2.5,uTier);
    royal=step(3.5,uTier);
    float cycle=mod(t-2.88,3.69+1.32*fract(5.11*uSeed)+.044*uB)-1.34;
    float pulse=smoothstep(.66,1.24,t)*(1.-smoothstep(1.24,2.29,t));
    float returnLight=smoothstep(2.88,3.24,t)*smoothstep(.07,.78,cycle)*(1.-smoothstep(.78,2.07,cycle));
    float breath=pulse+returnLight*(.21+.51*royal)*full;
    float u=position.x,s=position.y,k=aShape.w;
    float age=t-aShape.z;
    bool leaf=aShape.y>.0;
    float growth=smoothstep(.0,.21+.16*k,age);
    if(!leaf)u=min(u,max(.0,age)/max(.01,aTravel.x));
    vec2 axis=aEndpoints.zw-aEndpoints.xy;
    float reach=length(axis);
    vec2 n=normalize(vec2(-axis.y,axis.x));
    float phase=1.73*t+21.*aEndpoints.z+9.*aEndpoints.w+aOrigin.z;
    float curl=sin(phase+2.81*k)*(.29+.17*breath);
    float roll=1.89*(k-.5)+curl+.56*(u-.42)*sin(24.*k);
    float bow=aShape.x*4.*u*(1.-u);
    vec2 p=mix(aEndpoints.xy,aEndpoints.zw,u)+n*bow;
    float radius=abs(aShape.y);
    if(leaf){
      // The first segment is a petiole. Read the measured width before
      // foreshortening, so the silhouette turns with the real midrib.
      float blade=max(.0,(u-.086)/.914);
      float arc=4.*blade*(1.-blade);
      float profile=mix(sqrt(max(.0,arc))*(1.14-.36*blade),bladeSample(blade,.0,k).g,.72);
      profile*=smoothstep(.073,.177,u)*(1.-smoothstep(.927,1.,u));
      profile*=.98+.07*sin(18.*u+21.*k+s*.74);
      radius*=profile*max(.19,cos(roll+s*.364));
      radius+=.00076*(1.-u)*(.94+.21*k);
      p=mix(aEndpoints.xy,p,.09+.91*growth);
      radius*=growth*(1.28-.28*growth);
      p+=n*reach*u*u*growth*(.23*curl+.056*sin(2.6*t+17.*k));
    }else{
      float taper=(1.-.73*u)*(.88+.33*(1.-smoothstep(.0,.43,u)));
      radius*=taper*smoothstep(.0,.033,age-u*aTravel.x);
      n=normalize(n-normalize(axis)*4.*aShape.x*(1.-2.*u)/reach);
    }
    // Every woody node and daughter uses the exact same rest position.
    // Wind pressure vanishes at the graft to the fixed relief.
    float arm=min(1.34,8.31*distance(p,aOrigin.xy));
    vec2 windUV=vec2(.5+p.x/uAspect,p.y);
    float air=canopyFlow(windUV)+.59*rustle(windUV.x);
    float wave=1.42*t+10.83*p.x+4.74*p.y-.54*arm+.36*aOrigin.z;
    float offset=(.0046+.002*breath)*arm*arm;
    p+=offset*vec2(sin(wave)+1.42*air,.61*cos(1.1*wave)-.36*air);
    p+=n*s*radius;
    float fold=roll+s*(.56+.13*cos(u*5.));
    float through=clamp(.54+.23*cos(fold*2.27)+.24*n.y+.16*sin(21.*k),.1,1.);
    float rim=max(.0,sin(fold)*n.x+.36*cos(fold));
    float slope=(p.x-.047)/(.116+max(.0,.957-p.y));
    float sun=exp2(-1.74*sq(slope));
    float dapple=.5+.5*sin(19.*p.x+3.*sin(37.*p.y+.49*t)+.85*t);
    float light=(.39+.46*aOrigin.w+.47*dapple)*(.51+.76*sun+.42*breath)*(.78+.22*full);
    float ready=leaf?smoothstep(.0,.045,age):.67+.33*smoothstep(.0,aTravel.y,u);
    vBud=vec2(.0);
    if(!leaf){
      float distanceToRoot=.73*p.y+.28*abs(p.x)/uAspect;
      float first=exp2(-sq((t-.39-distanceToRoot-.083*u)*4.7));
      float echo=exp2(-sq((cycle-.89*distanceToRoot-.12*u)*4.2));
      vBud=vec2(first+full*(.29+.48*royal)*smoothstep(1.86,3.14,t)*echo,smoothstep(.0,.06,age-aTravel.x*u));
      through=n.y*.68+n.x*.72;
      rim=smoothstep(.0023,.0046,abs(aShape.y));
    }
    float alpha=ready*(1.-(1.-full)*smoothstep(1.75,2.30,uReveal))*uHandoff;
    vPoint=p;
    vLeaf=vec4(u,s,k,leaf?1.:.0);
    vLight=vec4(light,through,rim,alpha);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
    float mirror=uSeed>.5?-1.:1.;
    gl_Position=vec4(mirror*p.x*2./uAspect,2.*p.y-1.,centre.z/max(.001,centre.w),1.);
  }
`,xe=c+`
  uniform sampler2D uNoise;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint,vBud;
  void main(){
    float u=vLeaf.x,v=vLeaf.y,k=vLeaf.z;
    float light=vLight.x,through=vLight.y;
    float a=abs(v);
    float alpha=vLight.w;
    vec3 col;
    if(vLeaf.w<.5){
      float side=through*v;
      float z=sqrt(max(.0,1.-v*v));
      vec4 grain=texture2D(uNoise,(vec2(v*2.2,u*9.)+k*139.)/256.);
      float face=.29+.51*z+.46*side+.23*(grain.g-.5);
      float bark=face*(.41+.53*grain.r+.37*grain.b);
      float sun=light*(.11+.65*bark);
      float root=1.-smoothstep(.04,.47,u);
      col=mix(vec3(.036,.021,.017),vec3(.38,.229,.115),sun);
      col+=vec3(.114,.203,.046)*u*u*sun;
      float edge=max(.0,side)*grain.a;
      col+=vec3(.45,.31,.089)*light*edge*vLight.z;
      col*=1.-.4*root*(.74-.49*side);
      float vein=smoothstep(.39,.76,grain.r*.65+grain.b*.35);
      col+=vec3(.94,.592,.115)*vBud.x*(.038+.39*vein+.32*edge)*(.4+.6*vLight.z)*(1.-.34*u);
      col+=vec3(.28,.4,.039)*(1.-vBud.y)*(.19+.56*sun);
    }else{
      float blade=clamp((u-.086)/.914,.0,1.);
      vec2 tissue=bladeSample(blade,v,k);
      float speck=tissue.r-.47;
      float uv=blade-.149*a-.09*a*a+.021*v;
      float lane=sin(uv*(18.+5.*k)+1.9*k+.24*speck);
      float pixel=clamp(fwidth(v),.03,.87);
      float vein=exp2(-21.*lane*lane)*(1.-a)*.097;
      float spine=exp2(-v*v/(.004+.17*pixel*pixel))*(1.-.73*u);
      float fold=.83+.24*smoothstep(-.17,.17,v)*sin(12.9*k);
      float power=light*through*fold*(.91+.089*lane*lane+.68*speck);
      vec3 hue=mix(vec3(.083,.454,.096),vec3(.652,.768,.127),smoothstep(.23,.91,k));
      vec3 shadow=vec3(.004,.039,.026)+vec3(.027,.052,.017)*k;
      col=shadow+hue*power*(.32+.64*power);
      col+=vec3(.614,.758,.166)*(vein+.29*spine)*light;
      col+=vec3(.037,.078,.024)*through*(.73+speck);
      float edge=smoothstep(.74,.97,a);
      col+=vec3(.88,.881,.367)*vLight.z*light*(.054+.41*edge);
      vec2 relative=vPoint-vec2(.047,.914);
      col+=vec3(.87,.729,.33)*exp2(-dot(relative,relative)*234.)*(.11+.27*power);
      vec3 stalk=mix(vec3(.138,.087,.026),vec3(.42,.53,.142),min(1.,light*(.42+.25*v+.37*through)));
      col=mix(stalk,col,smoothstep(.081,.183,u));
      alpha*=1.-smoothstep(1.-.76*pixel,1.09,a);
    }
    float m=max(col.r,max(col.g,col.b));
    col/=1.+max(.0,m-.64)*.91;
    gl_FragColor=vec4(col,alpha);
  }
`;function we(a){let{endpoints:h,shape:v,origin:te,travel:ae,limits:oe}=ee(),i=new P,z=[],j=[],u=2*6;for(let o=0;o<=u;o++)for(let l=0;l<3;l++){z.push(o/u,l-1,0);let s=o*3+l;o<u&&l<2&&j.push(s,s+3,s+4,s,s+4,s+1)}i.setIndex(j),i.setAttribute("position",new F(z,3));for(let[o,l]of Object.entries({aEndpoints:h,aShape:v,aOrigin:te}))i.setAttribute(o,new g(new Float32Array(l),4));i.setAttribute("aTravel",new g(new Float32Array(ae),2)),i.instanceCount=0;let S=new A({name:"PrismField/heartwood",uniforms:a,vertexShader:be,fragmentShader:xe,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,side:T});S.forceSinglePass=!0;let r=new C(i,S);return r.visible=!1,r.renderOrder=-1,r.frustumCulled=!1,{mesh:r,limits:oe}}var la=`
  uniform float uHabit;
  float grovePixel;
  ${R}
  ${B}
  ${H}
  ${M}
  ${Y}
  ${O}
  ${I}
  ${X}
  ${V}
  ${W}
  vec3 renderScene(vec2 uv){
    grovePixel=max(.00001,abs(dFdy(vUv.y)));
    Cast c=readCast();
    // The portal keeps its own light and transmission. Sample the grove
    // in the same frame as its projected crown and independent seeds.
    vec2 p=vec2((uSeed>.5?1.-vUv.x:vUv.x)*uAspect,vUv.y);
    float dim=(.73+.16*c.full+.11*c.high)*(.59+.41*smoothstep(.0,.09,p.y));
    if(uB==0.)return dim*springPod(p,c);
    if(uB==1.||uHabit==2.)return dim*rootWake(p,c);
    if(uB<=3.)return dim*bower(p,c);
    return dim*leafRush(p,c);
  }
`;export{we as makeCrown,la as wildGrowth};
