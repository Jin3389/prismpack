import{w as oe}from"./leaf-Dqvap5nD.js";import{w as le}from"./optics-CUrS9JAq.js";import{i as se}from"./ink-CA2BgJmN.js";import{c as ie}from"./clock-DJ5MFCxf.js";import{aQ as ce,F as ne,E as _,d as re,D as fe,M as pe}from"./three-CmCihHPk.js";const de=`
  float fireDust(vec2 p,float scale,float t,float radius){
    vec2 uv=p*scale;
    vec4 n=texture2D(uNoise,(floor(uv)+.5)/256.);
    vec2 c=(n.xy-.5)*.47;
    vec2 v=fract(uv)-.5-c;
    float d=dot(v,v);
    float h=d/(radius*radius*(.23+.75*n.z));
    float live=.55+.43*sin(n.y*37.1+t*(.49+.83*n.x));
    return dFall(.033,.068,d)*smoothstep(.59,.94,n.w)*live*(exp2(-h)+.14*exp2(-.21*h));
  }
`,he=`  // Rotated octaves with gently advected low frequencies. The illuminated
  // face of the haze is smooth even when the fissures reach their peak.
  vec4 gladeMist(vec2 p){
    mat2 turn=mat2(1.74,1.31,-1.31,1.74);
    vec4 n=dTap(p);
    p=turn*p+.67*n.ba;
    vec4 f=dTap(p);
    return .53*n+.301*f+.169*dTap(turn*p+.48*f.xy);
  }
`,ve=`  vec3 woodland(vec2 p,Cast c,float source,float sun){
    float t=c.t,k=c.s;
    vec2 q=p-vec2(source*uAspect,1.031);
    vec2 draught=vec2(.009*sin(5.*p.y+t*.43),.013*t);
    vec2 uv=p+draught;
    vec4 air=gladeMist(uv*vec2(6.,4.5)+k);
    vec4 bough=gladeMist(p*vec2(13.,7.)+.23*air.zw+vec2(k,.084*t));
    float depth=dLobe((p.y-.937)*3.66);
    float v=q.x/(.139-q.y)+.237;
    float a=dTap(vec2(7.3*v+.071*t,.113*t+k)).y;
    float b=dTap(vec2(15.7*v-.081*t,k+.067*t)).x;
    float slit=dLobe(v*1.35)*(.18+.72*a*a+.39*b*b);
    float rays=slit*(.19+.73*air.g+.11*bough.y);
    float glow=dSpot(q*vec2(7.4,5.8));
    float haze=.47*air.z+.53*bough.r;
    vec3 col=mix(vec3(.002,.008,.012),vec3(.032,.124,.084),haze*haze*1.47);
    col+=vec3(.009,.055,.045)*depth*air.r;
    col+=vec3(.17,.379,.063)*sun*sun*depth*haze*haze;
    col+=mix(vec3(.38,.74,.228),tipLight,.48)*sun*(.19+.48*depth)*rays;
    col+=tipLight*sun*glow*(.31+.91*air.r);
    // Veiled canopy light is behind the airborne dust. Dappled shadow
    // and soft falloff keep a bright shaft from filling with opaque discs.
    float veil=fireDust(uv+k,9.4,.71*t,.153)+.68*fireDust(uv*1.49+1.,11.7,t,.122);
    float scatter=.31+.64*bough.g+.16*air.r;
    col+=mix(newLeaf,tipLight,air.b)*veil*scatter*(.16+.63*sun)*(.35+.57*depth);
    return col;
  }
`,ue=`  vec3 forestMotes(vec2 p,Cast c,float energy){
    vec2 air=p+vec2(.013*sin(5.*p.y+.76*c.t),-.037*c.t);
    float dust=fireDust(air+c.s,35.,c.t,.092);
    vec3 col=tipLight*dust*(.36+.59*energy);
    if(c.full>.5){
      vec2 far=p+vec2(-.021*c.t,.012*c.t+.009*sin(c.t*.78+5.*p.x));
      col+=pollen*fireDust(far,18.3,c.t,.092)*(.31+.59*energy);
      if(c.high>.5)col+=newLeaf*fireDust(air+4.8,9.7,c.t,.157)*(.11+.17*energy);
    }
    return col;
  }
`,ge=de+he+ve+ue,me=`  // Keep the cruising speed of the original clock but spread the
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
      float roll=1.7*j+(.81+.62*k)*t+carried*(2.41-.9*mass);
      float wobble=.048*sin(roll*.84+key);
      vec2 d=vec2(p.x-w*(path.x+wobble),dy);
      float near=.17+.82*path.y;
      float len=(.067+.065*size)*(.64+.57*near);
      if(dot(d,d)>.47*len*len)continue;
      vec2 flow=normalize(vec2((path.x-previous.x)*w,.02967*v));
      float pitch=.74*sin(roll*.82)+.39*cos(3.8*y+j);
      vec2 axis=vec2(flow.x*cos(pitch)-flow.y*sin(pitch),flow.y*cos(pitch)+flow.x*sin(pitch));
      float light=.37+.52*near+.27*gust;
      float flex=sin(1.26*roll+.47*j);
      flyingLeaf(col,d,axis,len,2.31+j*4.17,roll,flex,light,(.59+.41*near)*smoothstep(.0,.36,t),pollen,newLeaf,tipLight);
    }
  }
`,be=`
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
`,ye=`  vec3 thermal(vec2 p,Cast c){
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
`,we=`
`+oe+be+me+ye;function b(e,r){if(!e)return r;if(e.length!==3||!e.every(Number.isFinite))throw new TypeError("Expected finite RGB triple");return"vec3("+e.map(f=>f.toFixed(7)).join(",")+")"}function xe(e={}){return`
  const vec3 pollen=${b(e.pollen,"vec3(1.08,.758,.186)")};
  const vec3 newLeaf=${b(e.newLeaf,"vec3(.559,.867,.115)")};
  const vec3 tipLight=${b(e.tipLight,"vec3(1.09,1.047,.635)")};
  const vec3 jade=${b(e.jade,"vec3(.038,.416,.209)")};
`}const ke=`  // Local coordinates follow the midrib. One side folds into shade as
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

`,Le=`  // Soft discs separated in depth. Each has its own pace and focus.
  float glints(vec2 p,float zoom,float t){
    vec2 q=p*zoom;
    vec4 n=texture2D(uNoise,(floor(q)+.5)/256.);
    vec2 h=fract(q)-.5-.54*(n.xy-.5);
    float fog=dot(h,h)/(.009+.037*n.z);
    float light=.57+.41*sin(t*(.41+.68*n.r)+28.*n.g);
    return smoothstep(.54,.986,n.w)*light*(.66*dFall(.39,1.27,fog)+.34*dLobe(fog*.63));
  }
`,ze=`  // A gap in the high leaves lights both the air and the patch below.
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
`,je=`  vec3 spores(vec2 p,Cast c,float strength){
    float t=c.t;
    vec2 air=p+vec2(.014*sin(5.*p.y+.52*t),-.038*t);
    float flecks=dDust(air+c.s,33.,t,.116);
    vec3 col=tipLight*flecks*(.22+.49*strength);
    if(c.full>.5){
      vec2 slow=p+vec2(-.021*t,.013*t+.014*sin(t*.78+7.*p.x));
      col+=pollen*dDust(slow,19.,t,.108)*(.29+.7*strength);
      if(c.high>.5)col+=newLeaf*glints(air*.91,6.7,t)*.182;
    }
    return col;
  }
`,qe=ke+Le+ze+je,Se=xe()+qe,Te=`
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
      float target=.5+side*(.14+.28*k)+.139*sin(theta+.3);
      float swing=side*.317*sin(3.14*stepUp);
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
      vec2 dir=vec2(cos(theta+.3),cos(theta*.72));
      col+=tint*dSpot((d+.007*dir)*139.)*.23*glow;
    }
    return col;
  }
`,Fe=`  // One weight-bearing rib for both the folded lamina and the droplets.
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
`,Ce=`  void moonLeaf(inout vec3 col,vec2 p,float x,float t,float bend,float centre,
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
`,Ae=`  // In the lens the treeline is inverted, the contact arc concentrates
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
`,Me=`  vec3 bower(vec2 p,Cast c){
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
`,Be=Te+Fe+Ce+Ae+Me,De=`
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
    if(u<-.17||u>1.13)return;
    float v=clamp(u,.0,1.),mid=4.*v*(1.-v);
    float arch=mid*(bend+hook*(v-.47)+.003*sin(10.2*v+id));
    float h=dot(p-a,n)-arch;
    float r=mix(start,end,v)*(.94+.082*sin(12.*v+id)+.057*cos(27.*v-id));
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
    float z=sqrt(max(.0,r*r-h*h))+front+mid*.003;
    // Recess the crotch into its parent so that the bark runs across
    // the joint. The thin side takes over as it leaves the larger limb.
    if(clock.y>.0)z-=r*.92*dFall(.0,.51,v);
    float tipFade=smoothstep(.0,.046,age);
    tree.cover=max(tree.cover,min(.0036*tipFade-.0018,r-abs(h)));
    // Blend surface orientation across the graft but keep its silhouette.
    float blend=min(.014,r*.42);
    if(z>tree.depth-blend){
      float light=dot(n,vec2(.71,.71));
      float share=smoothstep(-blend,blend,z-tree.depth);
      tree.bark=mix(tree.bark,vec4(clamp(rel,-1.,1.),s,r,light),share);
      tree.bud=mix(tree.bud,1.-smoothstep(.021,.115,age),share);
      tree.depth=max(z,tree.depth);
    }
  }
`,$e=`  // Tangential coordinates stay on the limb. Large plates establish the
  // cylindrical form, finer longitudinal fibres catch light on the raised lip.
  vec3 cambium(Heartwood a,vec2 p,float sap,float sky){
    float r=a.bark.z;
    float centre=.015*sin(9.7*p.y+.36)+.007*sin(p.y*24.+uSeed*32.31);
    float width=.072+.009*sin(15.7*p.y-.42)+dFall(.04,.266,p.y)*.068;
    float stem=clamp((p.x-centre)/width,-1.,1.);
    float graft=smoothstep(.088,.215,p.y)*dFall(.597,.72,p.y);
    float x=clamp(a.bark.x,-1.,1.);
    float z=sqrt(max(.0,1.-mix(x*x,stem*stem,graft)));
    float side=mix(x*a.bark.w,stem*.78,graft);
    float high=smoothstep(.51,.79,p.y);
    // Use one material frame where the flare, trunk and main fork meet.
    // A change in the nearest limb must not expose a new bark seed.
    float id=3.68;
    float detail=smoothstep(.005,.037,r);
    float buttress=dFall(.047,.258,p.y);
    float fork=smoothstep(.594,.958,p.y);
    // The grain bends more gently than the outer silhouette.
    float radial=p.x-(.74*centre+.003*sin(9.7*p.y+.36))*(1.-fork);
    float sideway=radial*inversesqrt(radial*radial+.0026);
    float travel=p.y-.33*radial*sideway*buttress+.21*fork*abs(radial);
    float tangent=radial/(1.+.96*fork+.64*buttress);
    vec2 s=vec2(tangent,travel);
    // A knot parts the grain instead of painting a disc on top of it.
    vec2 knot=(s-vec2(.013*sin(4.3*id),.182+.069*cos(3.2*id)))*vec2(71.,38.);
    float eye=dot(knot,knot);
    s.x+=.006*knot.x/(.53+eye);
    vec4 twist=dTap(s*vec2(24.,8.)+id);
    s.x+=.012*(twist.y-.5)+.0014*sin(35.*s.y+id);
    vec4 drift=dTap(s*vec2(68.,14.)+id*1.31);
    vec2 axis=vec2(s.x+.005*(drift.b-.5),s.y);
    vec4 scales=dTap(axis*vec2(121.,24.)+.52*drift.xy+id);
    vec4 fibres=dTap(axis*vec2(328.,39.)+.38*scales.ba);
    vec4 pores=dTap(axis*vec2(614.,171.)+.63*fibres.gr+id);
    float flake=dLobe((.68*fibres.b+.32*scales.z-.49)*11.);
    float striae=dLobe((.6*pores.b+.4*fibres.w-.51)*6.);
    float ridge=axis.x*54.+.31*scales.g+.55*drift.g+.88*twist.b+id;
    float face=fract(ridge)-.5;
    float split=dLobe(face*(8.2+5.6*detail));
    float lip=dLobe((face+.112)*(7.1+4.9*detail));
    float hollow=dLobe((face-.051)*4.9);
    float broken=smoothstep(.19,.67,.68*drift.r+.32*scales.z);
    float groove=smoothstep(.27,.62,.57*fibres.g+.43*scales.r);
    float plait=.26+.49*scales.r+.25*drift.y;
    float chips=smoothstep(.33,.71,.43*fibres.b+.37*pores.r+.2*scales.y);
    // Broad dry light wraps around the shaft. One bank of each raised
    // strip faces the canopy, the opposite bank falls into occlusion.
    float shade=sat(.55*z+.37*side+.12+.21*(twist.r-.5));
    float panel=sat(shade*(.68+.58*plait)+.11*(drift.r-.5));
    float dry=.66+.25*fibres.r+.24*pores.r+.13*chips;
    dry*=1.-.25*flake*detail-.11*striae*detail;
    float gap=.19+.81*broken;
    vec3 wood=mix(vec3(.041,.019,.014),vec3(.415,.232,.099),panel*panel);
    wood*=dry*(.71+.36*groove+.21*scales.y);
    wood*=1.-(.41*hollow+.44*split)*gap;
    wood*=1.-.72*dLobe(eye*1.67);
    wood+=vec3(.359,.211,.084)*lip*gap*(.22+.78*shade)*(.27+.73*chips);
    wood+=vec3(.015,.024,.021)*(1.28-.88*z);
    wood+=vec3(.197,.109,.052)*detail*shade*(.5*striae+.39*flake)*chips;
    // Moss takes root in the protected hollows. Its edge is irregular but
    // the mass stays together; isolated bright green texels read as noise.
    float foot=dFall(.064,.225,p.y);
    vec4 pad=gladeMist(p*vec2(17.,23.)+id+.51*twist.ba);
    float mossMass=.28*twist.b+.47*pad.b+.13*scales.a+.12*pores.z;
    float cover=smoothstep(.599,.824,mossMass+.139*foot-.105*side+.052*hollow)*detail;
    vec3 moss=mix(vec3(.016,.042,.019),vec3(.204,.327,.049),sat(.17+.58*shade+.21*chips-.26*hollow));
    wood=mix(wood,moss*(.51+.38*pores.y+.32*pad.x+.28*striae),cover*.84);
    float sun=.74+.32*sky+.19*high;
    float rim=dLobe((z-.27)*5.2)*sat(side+.22);
    wood=wood*sun+vec3(.761,.53,.211)*rim*(.14+.31*high)*(.27+.7*chips)*sky;
    // Sap illuminates a few connected fissures from inside. Its dimmer
    // shoulder carries through the larger plates without filling every pore.
    float life=smoothstep(.31,.78,twist.w*.59+drift.x*.41);
    float amber=dLobe((.71*scales.r+.29*drift.b-.483)*16.);
    float crack=(.52*split+.37*amber)*(.13+.99*life)*(.22+.78*broken);
    float vein=dLobe((fibres.r-.46)*9.)*detail*scales.b;
    float honey=.042+.106*hollow*gap+.127*vein+.083*lip*life+.09*scales.r*life;
    wood+=vec3(1.055,.528,.083)*sap*(honey+.9*crack);
    wood+=pollen*sap*crack*1.90*smoothstep(.21,.86,scales.w);
    vec3 shoot=mix(vec3(.119,.224,.027),vec3(.774,.787,.14),shade);
    return mix(wood,shoot*(.33+.5*sun+.23*sap),a.bud*(.38+.3*shade));
  }
`,Pe=`  // Low, soft ground cover. Crown foliage is a separate attached mesh.
  void foliage(inout vec3 col,vec2 p,float scale,float seed,float level,float light,float t){
    vec2 uv=mat2(.83,.56,-.56,.83)*p*scale+seed;
    vec4 leaf=texture2D(uNoise,(floor(uv)+.5)/256.);
    vec2 d=fract(uv)-.5-.246*(leaf.xy-.5);
    float a=leaf.g*5.87+.39*sin(.91*t+31.*leaf.r);
    vec2 v=vec2(cos(a),sin(a));
    float x=dot(d,v)/(.21+.147*leaf.a);
    if(abs(x)>1.)return;
    float y=dot(d,vec2(-v.y,v.x))-.041*x*x+.036*x;
    float halfBlade=(.054+.128*leaf.r)*(1.-.21*x);
    float u=y/halfBlade;
    float r=abs(u)+x*x;
    float inner=smoothstep(-.16,.04,u);
    float shine=light*(.39+.68*leaf.z)*(.81+.21*sin(t*.853+seed+19.*leaf.b));
    vec3 blade=mix(vec3(.005,.021,.009),vec3(.347,.609,.044),sat(shine*shine));
    blade*=.46+.47*inner+.12*x;
    blade+=tipLight*shine*(.22*dLobe(y*72.)+.23*dLobe((r-.85)*8.));
    col=mix(col,blade,dFall(.66,1.,r)*level);
  }
`,Oe=`  // Fine paired shoots open in the wake of the pulse. Their stems
  // follow the soil line, then only the flexible tips catch the breeze.
  void saplings(inout vec3 col,vec2 p,Cast c,float sun){
    float w=uAspect,s=c.s;
    for(int i=0;i<7;i++){
      float j=float(i),k=fract(.735*j+.14*s);
      float u=.063+.141*j+.037*sin(8.7*j+s);
      float dx=p.x-u*w;
      if(abs(dx)>.115)continue;
      float age=c.t-.63-.57*abs(u-.48)-.29*k;
      float grow=smoothstep(.0,.52,age);
      if(grow<=.01)continue;
      vec2 base=vec2(u*w,.058+.119*(u-.5)*(u-.5)-.022*k);
      float wind=.009*sin(1.79*c.t+u*9.)+.006*sin(s+.87*c.t-j);
      float tilt=.072*(k-.41);
      float len=grow*(.058+.037*k);
      float open=smoothstep(.076,.61,age);
      float side=mod(j,2.)<.5?1.:-1.;
      for(int z=0;z<3;z++){
        float f=float(z);
        vec2 tip=base+vec2(wind+tilt+(.033-.034*f)*open,len*(.68+.31*sin(j+f)+.26*(1.-abs(f-1.))))*grow;
        float glint=dLobe((c.cycle-.36*u-.113*f)*4.7)*c.rest;
        vec3 fresh=col;
        blade(fresh,p,base,tip,.011*(1.-f)+.005*side,.013*grow*(.82+.39*k),2.2*j+1.6*f,.51*sin(c.t*1.17+j),1.79*age-.12);
        col+=(fresh-col)*(.39+.18*k+.13*sun+.19*glint);
      }
    }
  }
`,Re=`  vec3 rootWake(vec2 p,Cast c){
    float w=uAspect,t=c.t,s=c.s;
    vec2 q=p-vec2(w*.5,.0);
    float x=q.x/w,y=p.y;
    float root=dFall(.08,.34,y);
    float start=t-.11;
    float pulse=smoothstep(.0,.24,start)*dFall(1.33,2.36,start);
    float growth=smoothstep(.0,.955,start);
    float crown=smoothstep(.57,1.43,t);
    float signal=.0;
    float reach=.73*y+.28*abs(x);
    float sap=dLobe((start-.28-reach)*4.7)+root*.77*envelope(t-1.2,.42,1.09);
    if(c.full>.5){
      float echo=dLobe((c.cycle-.89*reach)*4.2);
      signal=c.rest*envelope(c.cycle-.78,.71,1.29);
      sap+=c.rest*(.49+.56*c.high)*echo+root*signal*.4;
    }
    float bloom=envelope(t-1.23,.51,1.18)+signal*(.21+.51*c.high);
    float sway=.056*sin(.83*t+s)+.042*cos(1.14*t);
    float sky=.35+.17*c.full+.18*c.high+.82*bloom+sway;
    vec2 sun=vec2(.111*w,.966);
    vec2 light=q-sun;
    vec3 col=woodland(p,c,.611,.16+.34*crown+.31*bloom);
    vec2 drift=vec2(.004*sin(1.49*t+5.7*y+s),.007*cos(t*.78+7.*x));
    vec4 mist=gladeMist((p+drift)*vec2(8.,12.)+s);
    if(y>.65){
      float top=smoothstep(.67,.88,y);
      float angle=light.x/(.155+1.-y);
      vec4 rays=dTap(vec2(7.*angle+.31*sin(.58*t),.16*t+s));
      float shaft=dLobe((angle+.2)*1.63)*rays.g*rays.b;
      float haze=crown*(.4+.62*mist.b+.47*shaft)*sky;
      col+=vec3(.93,.871,.437)*haze*top*(.071+.48*dSpot(light*vec2(9.,6.)));
      col+=vec3(1.,.88,.56)*dSpot(light*29.)*sky*crown;
    }
    // Dark floor and reflected sun, before the silhouette is laid in.
    vec4 loam=gladeMist(q*vec2(13.,23.)+s);
    float bed=.049+.132*x*x+.034*(loam.y-.5);
    float soil=y-bed;
    float under=dLobe((soil-.029)*16.);
    float wake=dLobe((abs(x)-.93*start)*7.2)+.53*signal;
    col+=newLeaf*under*(.22+.83*wake)*(.41+.83*loam.x);
    col*=1.-.79*dLobe(x*3.7)*dLobe(soil*14.);
    // The silhouette comes out of the dark from below. The wood grain is stationary.
    Heartwood tree=arbor(q,c);
    if(tree.cover>-.002){
      vec3 bark=cambium(tree,q,sap*(.39+.37*c.full+.44*c.high),sky);
      float show=dFall(growth*1.41-.32,growth*1.41,y+.061*(mist.r-.5));
      col=mix(col,bark,smoothstep(-.0018,.0018,tree.cover)*show);
    }
    if(y>.669){
      vec2 branch=p+drift;
      vec4 leaf=gladeMist(branch*vec2(14.,16.)+.4*mist.wy+s);
      float cover=abs(light.x)*4.4+.43*(leaf.g-.5)+.33*(mist.y-.5)+.28*dLobe((1.-y)*17.);
      float bough=smoothstep(.68,.9,y)*crown;
      float hem=smoothstep(.16,.54,cover)*bough;
      float gold=dLobe((cover-.31)*4.64);
      vec3 canopy=mix(vec3(.001,.024,.009),vec3(.171,.392,.024),leaf.y*leaf.z*1.39);
      col=mix(col,canopy,hem*.78);
      col+=gold*newLeaf*leaf.w*hem*sky*.84;
      col+=vec3(.984,.902,.538)*bough*dSpot(light*vec2(11.,8.))*.301*sky;
      if(c.high>.5){
        // The same aperture lights the edges of the canopy and the dust.
        float a=(q.x-sun.x)/(.031+1.-y);
        float stripe=dTap(vec2(7.9*a+.49*sin(t*.66),.12*t+s)).r;
        vec3 ray=vec3(1.,.933,.557)*bough*(.31+.93*bloom+.22*sway);
        float fan=dLobe((a+.64)*1.49)*(stripe*stripe*1.09+.13)*(.21+.6*leaf.z);
        col+=ray*(fan+.14*dLobe((a+.12)*5.8));
        col+=tipLight*bough*dSpot(light*vec2(22.,24.))*(.49+1.43*bloom);
      }
      col+=tipLight*fireDust(branch+vec2(.0,-t*.046),25.,t,.097)*(.33+1.73*bloom)*bough;
    }
    if(y<.26){
      vec4 moss=gladeMist(q*vec2(59.,84.)+.81*loam.xw);
      float bank=soil-.031*loam.r-.018*smoothstep(.22,.49,abs(x))-.034*(moss.w-.47)-.017*(moss.g-.5);
      float sunfleck=sat(.41*moss.z+.54*loam.w+.19*moss.r);
      vec3 soilColor=mix(vec3(.003,.015,.011),vec3(.198,.413,.041),sunfleck*sunfleck);
      float edge=dLobe(bank*76.);
      soilColor+=mix(newLeaf,pollen,.39)*edge*moss.b*(.19+.59*wake+.33*sap);
      float travel=dLobe((abs(x)-.61*(t-.69))*7.);
      float surge=travel+.46*signal;
      if(c.high>.5){
        col+=mix(pollen,newLeaf,.61)*dLobe((bank-.02)*20.)*(.21+.82*surge)*(.17+loam.w*loam.g);
        saplings(col,p,c,surge);
      }
      col=mix(col,soilColor,dFall(-.005,.006,bank));
      if(c.full>.5)foliage(col,p+.41*drift,42.,s+1.,dFall(-.019,.031,bank),.71+.88*wake+.48*edge,t);
      col+=pollen*fireDust(p+vec2(.0,-.062*t),28.,t,.107)*under*(.24+1.4*pulse+.54*signal);
    }
    if(c.high>.5){
      // Rising seeds catch the warm light released by the root flare.
      float breath=c.rest*(.39+.61*signal);
      vec2 spores=p+vec2(.009*sin(16.*y+1.57*t),-.051*t-.092*smoothstep(.38,1.87,t));
      float up=fireDust(spores,27.,t,.071);
      col+=tipLight*up*(.29+.87*bloom+.47*breath)*(.56+.47*mist.w);
    }
    float groundLight=.19+.42*bloom+.31*pulse;
    return col+forestMotes(p,c,groundLight)*(.47+.48*mist.g+.12*bloom);
  }
`;function Ee(e){return`  Heartwood arbor(vec2 p,Cast c){
    Heartwood a=Heartwood(-1.,-.02,vec4(.0),.0);
    float y=p.y,t=c.t;
    float size=.73+.16*c.full+.11*c.high;
    vec4 split=dTap(p*vec2(61.,34.)+c.s);
    p+=.0027*(split.rg-.5);
    // Buttresses and long roots. The nearer, crossing root disappears under the bank.
    if(y<.38){
      limb(a,p,vec2(.011,.278),vec2(-.249,-.061),.067*size,.01,.037,-.094,-.012,3.2,vec2(1.,0.));
      limb(a,p,vec2(-.014,.291),vec2(.241,-.056),.076*size,.012,-.036,.102,-.012,5.6,vec2(1.,0.));
      limb(a,p,vec2(-.058,.141),vec2(-.209,-.004),.028,.009,-.004,-.038,-.002,11.1,vec2(1.,0.));
      if(c.full>.5){
        limb(a,p,vec2(.031,.243),vec2(.239,.01),.041,.005,-.008,.098,-.023,1.8,vec2(1.,0.));
        limb(a,p,vec2(-.028,.192),vec2(-.219,.022),.051,.011,.001,-.087,.028,8.3,vec2(1.,0.));
        limb(a,p,vec2(.032,.205),vec2(.203,.012),.041,.014,.013,.075,.029,1.4,vec2(1.,0.));
      }
      if(c.high>.5){
        limb(a,p,vec2(-.037,.237),vec2(-.146,.012),.036,.014,.024,-.057,.059,2.4,vec2(1.,0.));
        limb(a,p,vec2(.028,.182),vec2(.09,-.009),.042,.018,-.021,.067,.061,7.6,vec2(1.,0.));
        limb(a,p,vec2(.124,.108),vec2(.234,.032),.023,.004,.006,.038,.012,4.2,vec2(1.,0.));
      }
    }
    // The main column is continuous behind a tilted or temporarily hidden card.
    if(y<.846){
      float centre=.015*sin(9.7*y+.36)+.007*sin(y*24.+c.s);
      float spread=dFall(.04,.266,y);
      float width=(.072+.009*sin(15.7*y-.42)+spread*.068+.014*smoothstep(.58,.8,y))*size;
      width*=dFall(.637,.717,y);
      float h=p.x-centre;
      float z=sqrt(max(.0,width*width-h*h));
      if(abs(h)<width+.002&&width>.0003){
        a.cover=max(a.cover,width-abs(h));
        if(z>a.depth){
          a.depth=z;
          a.bark=vec4(h/width,y,width,.78);
          a.bud=.0;
        }
      }
    }
    if(y>.527){
      ${e}
    }
    return a;
  }

`}function He(e){return De+Ee(e)+$e+Pe+Oe+Re}function Ge(){const e=[];function r(a,t){const[,o,s,,,c,n,,p]=e[a],u=s[0]-o[0],g=s[1]-o[1],x=4*t*(1-t)*(c+n*(t-.47)+.003*Math.sin(10.2*t+p))/Math.hypot(u,g);return[o[0]+u*t-g*x,o[1]+g*t+u*x]}const f=[];function h(a,t){const[o,s]=f[a];return o+t*s}function y(a){return e[a][0]}function w(a,t){const[,,,o,s,,,,c]=e[a];return(o+(s-o)*t)*(.94+.082*Math.sin(12*t+c)+.057*Math.cos(27*t-c))}function m(a,t,o,s,c,n,p,u,g,x){const k=typeof t=="number"?r(t,o):t,L=typeof t=="number"?h(t,o)+.021:o,d=Math.hypot(s[0]-k[0],s[1]-k[1]);f.push([L,.026+.549*d]),e.push([a,k,s,c,n,p,u,g,x])}function l(a){const[t,o,s,c,n,p,u,g,x]=e[a],[k,L]=f[a],d=[c,n,p,u,g,x].map(j=>j.toFixed(5));t===2&&(d[0]+="*size");const C=t===2?"":t===3?"if(c.full>.5)":"if(c.high>.5)",P=a<2?"vec2(1.,0.)":"vec2(t-"+k.toFixed(6)+","+L.toFixed(6)+")";return C+"limb(a,p,vec2("+o+"),vec2("+s+"),"+d+","+P+");"}return{fork:m,attach:r,arrival:h,radiusAt:w,branchTier:y,group:a=>a.map(l).join(`
`)}}const Y=Ge(),{fork:i,group:H}=Y;i(2,[.001,.609],.53,[-.168,1.07],.079,.009,.014,.016,.004,1.6);i(2,[-.003,.658],.558,[.272,.973],.072,.011,-.021,.092,.008,7.1);i(2,0,.389,[-.286,.956],.039,.008,.016,.038,-.002,4.6);i(2,0,.634,[.01,1.046],.021,.004,.018,.034,-.011,5.2);i(3,1,.396,[.125,1.033],.025,.006,.006,.046,-.014,4.3);i(3,2,.462,[-.215,1.046],.018,.004,-.012,.079,-.006,2.1);i(3,1,.474,[.293,.826],.016,.006,.011,.021,-.018,1.3);i(4,0,.579,[-.075,1.031],.013,.002,.011,-.035,.002,8.1);i(4,4,.49,[.203,1.054],.011,.001,.012,.007,-.009,2.8);i(4,2,.337,[-.21,.933],.008,.001,.009,.041,0,2.2);i(2,2,.32,[-.248,.872],.018,.0024,-.007,.013,-.003,7.8);i(2,0,.522,[-.211,.978],.022,.0027,-.009,-.012,-.006,6.5);i(2,3,.067,[-.047,.954],.012,.002,.007,.006,-.009,5.8);i(2,1,.354,[.092,.893],.022,.0025,.002,.017,-.009,1.2);i(2,1,.479,[.24,.878],.018,.0024,.004,.016,-.006,3.7);i(2,1,.565,[.163,.973],.019,.0023,.001,.019,-.005,2.9);i(3,2,.224,[-.223,.821],.014,.0021,-.008,.014,-.006,9.15);i(3,4,.29,[.07,.924],.013,.002,.007,-.009,-.007,4.9);i(3,4,.404,[.176,.97],.013,.0025,.003,-.017,-.006,6.7);i(4,5,.29,[-.223,.964],.011,.002,.005,-.018,-.013,9.75);const Ie=[H([0,1]),"if(y>.69){if(p.x<.036){",H([2,3,5,7,9,10,11,12,16,19]),"}","if(p.x>.018){",H([4,6,8,13,14,15,17,18]),"}}"].join(`
`),Ne=He(Ie),Ue=`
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
`,We=`  // A waxy valve and a thin illuminated petal have very different edges.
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
`,Xe=`  vec3 springPod(vec2 p,Cast c){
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
    float rise=1.-exp2(-4.71*max(.0,beat));
    float current=dLobe((height-.92*rise)*5.6);
    float pull=.154*t+.51*rise;
    vec2 flow=vec2(a*.55+.03*sin(7.*height+t),height-pull);
    float fan=dLobe((abs(a)-.19-.045*sin(t+height*6.))*6.);
    float plume=fan*(.35*current+.6*fire+.16*after+.29*c.next);
    col+=pollen*plume*(.28*dTap(flow*vec2(26.,2.)).g+1.33*glints(flow,15.,t)+dDust(flow,33.,t,.12));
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
`,Ke=Ue+We+Xe,Ve=`
  // The narrow mouth of the cut races down the bark. Its two uneven
  // banks peel away from the same path and then draw back into shadow.
  float rakePath(float down,float slot){
    float hook=sin(3.61*down+.47);
    return .857-.683*down+.084*hook+slot*(.182+.066*down-.044*hook);
  }
`,_e=`    col*=.28+.78*canopy;
    col+=mix(vec3(.002,.013,.017),vec3(.064,.11,.027),canopy)*(.49+.31*veil.g);
`;function Qe(e){return`    float dust=.0;
    // Follow the wound from tip to heel. Long grain and fine split marks
    // are shared by the three tracks, sampled on separate channels.
    vec4 longGrain=dTap(vec2(c.s+1.7,down*27.));
    vec4 burrs=dTap(vec2(c.s+6.2,down*116.+longGrain.y));
    float pixel=max(.00039,fwidth(p.y));
    for(int i=0;i<3;i++){
      float j=float(i);
      if(j>=1.+c.full+c.high)break;
      float slot=i==0?.0:i==1?-1.:1.;
      float a=down-.034*abs(slot)+.029*slot;
      float b=1.04-down-.045*abs(slot)+.031*slot;
      float taper=smoothstep(-.04,.222,a)*smoothstep(-.02,.233,b);
      float offset=at-.298*down-.018*slot;
      float tip=envelope(offset,.063,.164);
      float entry=smoothstep(-.062,.049,offset);
      float splinter=envelope(offset-.09,.15,.51);
      float echo=c.full*envelope(c.cycle-.51*down,.328,1.08);
      float sustain=.54+.23*c.high+.078*sin(t*.97+c.s-5.8*down);
      float press=entry*(sustain+.373*splinter+.179*echo);
      float strand=i==0?longGrain.y:i==1?longGrain.g*.4+longGrain.x*.6:longGrain.z;
      float tooth=i==0?burrs.r:i==1?burrs.b:burrs.g;
      float grainRun=smoothstep(.27,.74,.65*strand+.35*grain.r);
      float flute=smoothstep(.34,.73,.56*chip.w+.44*slab.z);
      float nick=(grain.y-.5)*.009+(strand-.5)*.006+(tooth-.5)*.002;
      float track=p.x-w*rakePath(down,slot)+nick*taper;
      // Both banks remain continuous through the subpixel end of the cut.
      // The same footprint softens the rim and its tiny torn fibres.
      float aa=max(.74*pixel,.58*fwidth(track));
      float halfWidth=(.0004+.022*taper)*scale*press*(.928+.26*strand-.115*slot);
      float shoulder=(.0014+.015*taper)*(.34+.68*strand+.45*grainRun)*press;
      float gap=abs(track)-halfWidth;
      float litSide=smoothstep(-aa,aa,track);
      float exposed=smoothstep(.0,.0018+aa,halfWidth);
      float edge=dLobe((gap+.00028)/(.00061+.00072*taper+.64*aa));
      float bevel=dFall(.0,shoulder+aa,gap)*smoothstep(-aa,aa,gap)*exposed;
      float outside=smoothstep(-.6*aa,.0029+aa,gap);
      float torn=(.35+.72*tooth)*(.29+.71*strand);
      float thread=gap-shoulder*(.41+.4*tooth+.31*slab.r);
      float fiber=dLobe(thread/(.00073+.87*aa+.0017*grainRun))*outside;
      float breakaway=smoothstep(.31,.71,.64*slab.y+.36*chip.r);
      float splint=dLobe((thread-shoulder*.54)/(.0007+.93*aa))*outside*breakaway;
      float rag=dLobe((gap-shoulder*(1.14+.6*slab.r))/(.0014+aa))*outside;
      float notch=dFall(-aa,aa,gap)*entry*exposed;
      float f=sat(abs(track)/max(.00055,halfWidth));
      float gleam=(.18+.82*taper)*(.56+.91*rough);
      float pulse=tip+.63*splinter+.26*echo;
      float heat=(.16+.83*pulse+.057*sin(11.*down-t+c.s))*gleam;
      vec3 scar=${b(e.scarDark,"vec3(.002,.009,.009)")}+${b(e.scarLight,"vec3(.011,.045,.016)")}*grain.z;
      scar+=mix(jade,newLeaf,chip.z)*heat*(.09+.23*f+.34*tip);
      scar+=tipLight*dLobe(track*278.)*(tip*1.71+.44*splinter+.19*echo);
      col=mix(col,scar,notch);
      col*=1.-.37*entry*dLobe((gap-.008)*61.)*smoothstep(.0,.01,gap);
      float lit=.126+.874*litSide;
      vec3 peel=mix(${b(e.peelDark,"vec3(.104,.028,.004)")},${b(e.peelLight,"vec3(.694,.443,.165)")},lit*rough);
      peel*=.32+.45*chip.y+.36*strand+.39*flute;
      float tornRim=.49+.57*flute+.23*grainRun;
      float sliver=dLobe((gap+.51*shoulder)/(.001+.81*aa));
      col+=mix(jade,pollen,lit)*sliver*exposed*(.061+.19*tip)*(1.-.73*litSide);
      col=mix(col,peel,bevel);
      col+=pollen*fiber*lit*(.16+.76*torn)*exposed*(1.2-.91*flute);
      col+=mix(newLeaf,tipLight,slab.g)*splint*lit*(.13+.71*torn)*exposed;
      vec3 rim=mix(${b(e.rim,"vec3(.984,.789,.214)")},tipLight,tip+.27*rough);
      col+=rim*edge*(heat+.71*gleam)*entry*lit*exposed*tornRim;
      col+=rim*dLobe(gap*149.)*(.076+.2*pulse)*lit*exposed*tornRim;
      col+=mix(pollen,newLeaf,slab.r)*rag*(.11+.63*heat)*torn*exposed;
      float vapor=dLobe((gap-.009)*21.)*entry;
      vec3 amber=mix(newLeaf,pollen,slab.w)*.68;
      col+=amber*vapor*(.144+.80*pulse)*(.32+.35*veil.r)*(.27+.82*taper);
      col+=newLeaf*dLobe(track*16.)*(.26+.43*shade.y)*(.46*echo+.17*splinter);
      float flash=dLobe((gap-.013)*34.)*smoothstep(.0,.013,gap);
      col+=tipLight*flash*(.39*slab.r+.61*chip.z)*.405*tip;
      col+=tipLight*tip*dLobe(track*36.)*.93*gleam;
      dust+=vapor*(.36+1.71*pulse);
    }
`}function Je(e){return`    // Loose chips come from the two exposed ends of the actual gouges.
    // Unlike light they stay airborne after the cut and fall under gravity.
    for(int i=0;i<19;i++){
      float j=float(i);
      if(j>=4.+7.*c.full+8.*c.high)break;
      float slot=mod(j,3.);
      slot=slot<.5?.0:slot<1.5?-c.full:c.high;
      float k=fract(j*.618+.41*uSeed);
      float h=mod(j,2.)<.5?.068+.181*k:.789+.16*k;
      float age=at-.298*h-.018*slot;
      if(age<.0||age>1.68)continue;
      float kick=1.-exp(-3.4*age);
      vec2 origin=vec2(w*rakePath(h,slot),1.-h);
      vec2 pos=origin+vec2((.092+.113*k)*sin(j*4.89+1.)*kick, (.08+.124*k)*kick-.205*age*age);
      vec2 d=p-pos;
      if(dot(d,d)>.003)continue;
      float spin=j*5.39+age*(3.41+6.*k);
      vec2 a=vec2(cos(spin),sin(spin));
      float life=dFall(.81,1.61,age)*smoothstep(.0,.096,age);
      float pitch=.45+.42*sin(1.47*spin);
      vec2 local=vec2(dot(d,a),dot(d,vec2(-a.y,a.x)))/(.005+.013*k);
      vec4 tear=dTap(local*vec2(3.,7.)+j);
      float burr=abs(local.y+.21*local.x*local.x+.059*tear.z)/(.08+.17*pitch);
      float shape=dFall(.61,1.,local.x*local.x+burr+.31*(tear.r-.5));
      col+=mix(${b(e.chip,"vec3(.46,.182,.037)")},tipLight,pitch)*shape*life*(.14+.69*pitch)*(.41+.62*tear.g);
      col+=pollen*life*.128*dSpot(d*92.);
    }
`}function Ye({palette:e={},backdrop:r="woodland(p,c,.66,.37+.16*c.full+.13*rush)",haze:f=_e}={}){return`${Ve}  vec3 clawCut(vec2 p,Cast c){
    float t=c.t,w=uAspect,down=1.-p.y;
    float at=t-.289+.36*(.72-c.t+c.lapse);
    float scale=.62+.19*c.full+.19*c.high;
    float rush=envelope(at-.163,.22,.63);
    vec2 trunk=vec2(p.x+.031*sin(4.7*p.y+c.s),p.y);
    vec4 grain=inkCloud(trunk*vec2(24.,7.)+c.s);
    vec4 slab=dTap(trunk*vec2(58.,22.)+grain.rb*2.3);
    vec4 chip=dTap(trunk*vec2(238.,105.)+slab.zw*1.68);
    float rough=slab.g*.62+.26*chip.g+.12*grain.y;
    // Keep the nick map local to the cuts. Outside them the backlight
    // grazes broad fibres, without magnifying the chip map into patches.
    vec3 col=${r};
    vec2 fibre=mat2(.91,.414,-.414,.91)*vec2(p.x*1.27,p.y);
    vec4 shade=gladeMist(fibre*vec2(6.,2.8)+c.s);
    vec4 veil=gladeMist(fibre*vec2(23.,5.)+.62*shade.rg);
    float canopy=.64*shade.y+.36*veil.z;
${f}${Qe(e)}${Je(e)}    vec2 drift=p+vec2(.011*sin(7.*p.y+t),.041*t+.11*smoothstep(.26,1.31,t));
    col+=tipLight*fireDust(drift,43.,t,.083)*dust;
    col+=pollen*fireDust(drift,18.,t,.124)*dust*.23;
    return col+forestMotes(p,c,.13+.37*rush)*(.51+.36*canopy+.12*rush);
  }
`}const Ze=`${Ye()}  vec3 leafRush(vec2 p,Cast c){
    if(uHabit==1.)return thermal(p,c);
    return clawCut(p,c);
  }
`,q=6;function Q(e,r,f,h){const y=r[0]-e[0],w=r[1]-e[1],m=4*f*h*(1-h)/Math.hypot(y,w);return[e[0]+h*y-w*m,e[1]+h*w+y*m]}function J(e,r,f){return[e[0]+f*Math.cos(r),e[1]+f*Math.sin(r)]}function et(e,r,f=3917){const{attach:h,arrival:y,radiusAt:w}=r;let m=f;const l=()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296),v=[],a=[],t=[],o=[],s=[0,0];for(const c of e){for(const[n,p,u,g,x,k]of c){let L=function(z,S,T,A,M,B,D=0,$=0){v.push(...z,...S),a.push(T,A,M,l()),t.push(...d,Z,B),o.push(D,$)};const d=h(n,p),C=[u,g],P=Math.atan2(g-d[1],u-d[0]),j=Math.hypot(u-d[0],g-d[1]),G=w(n,p),I=(l()-.5)*Math.min(.027,.37*j),N=y(n,p)+.031+.023*l(),U=.043+.74*j,W=Math.min(G*.65,.0039+.033*j),Z=6.28*l();L(d,C,I,-W,N,k,U,Math.min(.31,.74*G/j));for(let z=0;z<5;z++){const S=(z+2)/q,T=Q(d,C,I,S),A=P+(z%2?1:-1)*(.63+.72*l())*(z===4?.29:1),M=x*(.87+.64*l()),B=J(T,A,M),D=(l()-.5)*.019,$=N+U*S+.014,X=.024+.92*M;L(T,B,D,-Math.min(.0022,.44*W)*(1.2-.56*S),$,k,X,.085);const O=4+Math.floor(l()*3),ee=.86+.36*l();for(let F=0;F<O;F++){const R=(q-O+1+F)/q,K=Q(T,B,D,R),V=A+(F===O-1?.31*(l()-.5):(F%2?-1:1)*ee*(.68+.71*l())),E=(c===e[0]?1.16:1)*x*(.61+.66*l())*(1.12-.14*R),te=J(K,V-.28*Math.cos(V),E),ae=E*(.154+.18*l());L(K,te,(l()-.5)*E*.39,ae,$+X*R+.006+.026*l(),k+.07*(l()-.5))}}}s.push(v.length/4)}return{endpoints:v,shape:a,origin:t,travel:o,limits:s}}const tt=`
  uniform float uSeed,uAge,uTier,uCut,uAspect,uB;
  attribute vec4 aEndpoints,aShape,aOrigin;
  attribute vec2 aTravel;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
`,at=`  // A single bending field per spray. Identical positions at a junction
  // receive exactly the same displacement even during the initial gust.
  vec2 sway(vec2 p,float t,float breath){
    vec2 d=p-aOrigin.xy;
    float arm=clamp(length(d)*8.,.0,1.36);
    float phase=1.51*t+11.*p.x+4.2*p.y-.64*arm+aOrigin.z*.31;
    float offset=(.0055+.003*breath)*arm*arm;
    return offset*vec2(sin(phase)+.32*cos(2.17*phase),.57*cos(1.17*phase)+.26*sin(2.3*t+aOrigin.z));
  }
`,ot=`  void main(){
    float t=uAge*(.905+.155*fract(uSeed*8.72))*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float onset=smoothstep(.64,1.24,t)*(1.-smoothstep(1.24,2.29,t));
    float cycle=mod(t-2.88,3.69+1.32*fract(5.11*uSeed)+.044*uB)-1.34;
    float echo=smoothstep(2.88,3.24,t)*smoothstep(.07,.78,cycle)*(1.-smoothstep(.78,2.07,cycle));
    float breath=onset+echo*(.21+.51*high)*full;
    float u=position.x,s=position.y;
    float k=aShape.w,layer=aOrigin.w;
    float blade=step(.0,aShape.y);
    float age=t-aShape.z;
    // Advance a pointed growing tip along the centreline. Every finished
    // station stays put when the next segment and its children develop.
    float progress=max(.0,age)/max(.01,aTravel.x);
    if(blade<.5)u=min(u,progress);
    float unfurl=smoothstep(-.046,.18+.158*k,age);
    vec2 axis=aEndpoints.zw-aEndpoints.xy;
    vec2 n=normalize(vec2(-axis.y,axis.x));
    float phase=1.86*t+22.*aEndpoints.z+9.*aEndpoints.w+aOrigin.z;
    float curl=sin(phase+2.81*k)*(.26+.17*breath);
    float roll=1.96*(k-.5)+curl+.54*(u-.42)*sin(24.*k);
    float flex=aShape.x*4.*u*(1.-u);
    vec2 p=mix(aEndpoints.xy,aEndpoints.zw,u)+n*flex;
    float radius=abs(aShape.y);
    float side=s;
    if(blade>.5){
      float arc=max(.0,4.*u*(1.-u));
      float profile=sqrt(arc)*(.61+.59*arc)*(.98+.31*(.54-u));
      float split=sin(14.*u+17.*k)+.49*sin(28.*u-2.14*s);
      profile*=.91+.086*split+.103*s*sin(4.42*u+phase*.12);
      radius*=profile*max(.19,cos(roll+s*.39));
      radius+=.00034*(1.-u);
      p=mix(aEndpoints.xy,p,.11+.89*unfurl);
      radius*=unfurl*(1.28-.28*unfurl);
      p+=n*length(axis)*u*u*unfurl*(.25*curl+.05*sin(2.6*t+17.*k));
    }else{
      float taper=(1.-.78*u)*(.8+.45*(1.-smoothstep(.0,.47,u)));
      radius*=taper*smoothstep(.0,.041,age-u*aTravel.x);
      n=normalize(n-normalize(axis)*4.*aShape.x*(1.-2.*u)/length(axis));
    }
    p+=sway(p,t,breath)+n*side*radius;
    // Across the blade the two surfaces have different inclinations.
    float fold=roll+s*(.56+.13*cos(u*5.));
    float transmitted=clamp(.57+.23*cos(fold*2.27)+.22*n.y+.14*sin(21.*k),.1,1.);
    float rim=max(.0,sin(fold)*n.x+.36*cos(fold));
    float q=(p.x-uAspect*.111)/(.084+max(.0,1.04-p.y));
    float sun=exp2(-1.88*q*q);
    float dapple=.5+.5*sin(19.*p.x+3.*sin(37.*p.y+.62*t)+1.16*t);
    float light=(.29+.53*layer+.45*dapple)*(.41+.80*sun+.54*breath)*(.71+.29*full);
    float ready=blade>.5?smoothstep(.0,.045,age):smoothstep(.0,aTravel.y,u);
    vBud=vec2(.0);
    if(blade<.5){
      // Carry the same sap pulse from the lit bark into the wood of the shoot.
      float reach=.73*p.y+.28*abs(p.x)/uAspect;
      float ds=(t-.39-reach-.083*u)*4.7;
      float de=(cycle-.89*reach-.12*u)*4.2;
      float pulse=exp2(-ds*ds)+full*(.49+.56*high)*smoothstep(1.86,3.14,t)*exp2(-de*de);
      vBud=vec2(pulse,smoothstep(.0,.06,age-aTravel.x*u));
      transmitted=n.y*.68+n.x*.72;
      rim=smoothstep(.0023,.0046,abs(aShape.y));
    }
    float alpha=ready*(1.-(1.-full)*smoothstep(1.75,2.30,uAge));
    vPoint=p;
    vLeaf=vec4(u,s,k,blade);
    vLight=vec4(light,transmitted,rim,alpha);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
    float mirror=uSeed>.5?-1.:1.;
    gl_Position=vec4(mirror*p.x*2./uAspect,2.*p.y-1.,centre.z/max(.001,centre.w),1.);
  }
`,lt=tt+at+ot,st=`
  uniform sampler2D uNoise;
  uniform float uAspect;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
  void main(){
    float u=vLeaf.x,v=vLeaf.y,k=vLeaf.z;
    float light=vLight.x, transmission=vLight.y;
    float a=abs(v);
    vec3 col;
    float alpha=vLight.w;
    if(vLeaf.w<.5){
      float side=transmission*v;
      float z=sqrt(max(.0,1.-v*v));
      vec4 grain=texture2D(uNoise,(vec2(v*2.2,u*9.)+k*139.)/256.);
      float face=.46+.4*z+.43*side+.25*(grain.g-.5);
      float bark=face*(.48+.43*grain.r+.28*grain.b);
      float sun=light*(.104+.55*bark);
      col=mix(vec3(.026,.021,.013),vec3(.352,.215,.062),sun);
      col+=vec3(.145,.247,.053)*u*sun;
      float barkLight=max(.0,side)*grain.a;
      col+=vec3(.49,.34,.061)*light*barkLight*vLight.z;
      float vein=smoothstep(.39,.76,grain.r*.65+grain.b*.35);
      col+=vec3(.94,.592,.115)*vBud.x*(.063+.59*vein+.47*barkLight)*(.4+.6*vLight.z)*(1.-.34*u);
      col+=vec3(.28,.4,.039)*(1.-vBud.y)*(.19+.56*sun);
    }else{
      float tissue=u-.178*a-.112*a*a+.033*v;
      vec4 speck=texture2D(uNoise,(vec2(37.*tissue,14.*v)+110.*k)/256.);
      float lane=sin(tissue*(18.+5.*k)+1.9*k+.21*speck.r);
      float veins=exp2(-28.*lane*lane)*(1.-a);
      float spine=exp2(-141.*v*v)*(1.-.55*u);
      float vein=veins*.21+spine*.54;
      float shade=.58+.21*speck.g+.16*speck.r+.19*lane*lane;
      float turn=.79+.23*smoothstep(-.12,.13,v)*sin(12.9*k);
      float power=light*transmission*shade*turn;
      vec3 hue=mix(vec3(.091,.446,.067),vec3(.604,.731,.084),smoothstep(.17,.89,k));
      vec3 dark=vec3(.003,.028,.012)+vec3(.012,.039,.013)*k;
      col=dark+hue*power*(.29+.71*power);
      col+=vec3(.376,.543,.117)*vein*light;
      float edge=smoothstep(.75,.97,a);
      float edgeLight=vLight.z*vLight.z*light;
      col+=vec3(.88,.881,.367)*edgeLight*(.083+.48*edge);
      float glint=exp2(-90.*(u-.77)*(u-.77))*vLight.z*light;
      col+=vec3(.252,.418,.086)*glint;
      float haze=vPoint.x-uAspect*.111;
      float sky=exp2(-dot(vec2(haze,.966-vPoint.y),vec2(haze,.966-vPoint.y))*313.);
      col+=vec3(.87,.729,.33)*sky*(.13+.37*power);
      alpha*=1.-smoothstep(.83,1.04,a+.09*(speck.a-.5));
    }
    float m=max(col.r,max(col.g,col.b));
    col/=1.+max(.0,m-.64)*.91;
    gl_FragColor=vec4(col,alpha);
  }
`;function it(e,r,f="Canopy"){const{endpoints:h,shape:y,origin:w,travel:m,limits:l}=r,v=new ce,a=[],t=[];for(let c=0;c<=q;c++)for(let n=0;n<3;n++){a.push(c/q,n-1,0);const p=c*3+n;c<q&&n<2&&t.push(p,p+3,p+4,p,p+4,p+1)}v.setIndex(t),v.setAttribute("position",new ne(a,3));for(const[c,n]of Object.entries({aEndpoints:h,aShape:y,aOrigin:w}))v.setAttribute(c,new _(new Float32Array(n),4));v.setAttribute("aTravel",new _(new Float32Array(m),2)),v.instanceCount=0;const o=new re({name:f,uniforms:e,vertexShader:lt,fragmentShader:st,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,side:fe});o.forceSinglePass=!0;const s=new pe(v,o);return s.visible=!1,s.renderOrder=-1,s.frustumCulled=!1,{mesh:s,limits:l}}const ct=[[[10,.52,-.236,.907,.031,.18],[10,.75,-.269,.849,.03,.32],[11,.52,-.19,.956,.032,.26],[11,.76,-.235,1.027,.032,.38],[3,.57,-.021,1.022,.031,.46],[12,.55,-.033,.934,.027,.49],[15,.26,.199,.936,.032,.21],[14,.63,.266,.87,.033,.37],[1,.84,.222,1.008,.032,.31],[15,.69,.138,.99,.034,.47],[13,.69,.087,.921,.027,.52],[2,.227,-.162,.855,.029,.48]],[[5,.55,-.26,.985,.038,.52],[11,.42,-.22,.904,.036,.57],[16,.54,-.203,.784,.036,.71],[3,.48,-.074,1.038,.034,.66],[3,.72,.068,1.048,.029,.52],[12,.34,-.063,.937,.038,.67],[18,.36,.179,.965,.037,.51],[17,.46,.076,1.014,.033,.66],[14,.45,.224,.833,.034,.75],[6,.59,.257,.938,.038,.55],[18,.72,.248,.981,.035,.67],[17,.32,.05,.898,.03,.61]],[[7,.39,-.032,.987,.039,.83],[19,.23,-.239,.947,.042,.91],[5,.69,-.1,1.014,.04,.72],[9,.32,-.131,.91,.039,.87],[3,.73,.006,.983,.033,.78],[16,.68,-.237,.823,.04,.93],[8,.44,.23,.951,.045,.88],[6,.28,.225,.801,.039,.82],[17,.61,.114,.971,.036,.83],[14,.81,.267,.9,.042,.95],[8,.58,.107,1.026,.033,.79]]];function nt(){return et(ct,Y)}function vt(e){return it(e,nt(),"PrismField/heartwood")}const ut=`
  uniform float uHabit;
  ${le}
  ${se}
  ${ie}
  ${Se}
  ${Be}
  ${Ke}
  ${we}
  ${ge}
  ${Ne}
  ${Ze}
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float dim=(.71+.16*c.full+.13*c.high)*(.51+.49*smoothstep(.0,.094,p.y));
    if(uB==0.)return dim*springPod(p,c);
    if(uB==1.||uHabit==2.)return dim*rootWake(p,c);
    if(uB<=3.)return dim*bower(p,c);
    return dim*leafRush(p,c);
  }
`;export{vt as makeCrown,ut as wildGrowth};
