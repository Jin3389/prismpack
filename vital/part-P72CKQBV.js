import{Aa as we,Ba as ke,Ca as Le,Da as Pe,E as be,F as N,S as xe,a as ne,d as ce,e as fe,f as pe,g as de,ga as ye,h as he,i as ve,v as ue,x as me,y as ge}from"./part-D5F7APL4.js";import"./part-K4CUX6EG.js";var ze=`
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
`;var Ae=`  // Rotated octaves with gently advected low frequencies. The illuminated
  // face of the haze is smooth even when the fissures reach their peak.
  vec4 gladeMist(vec2 p){
    mat2 turn=mat2(1.74,1.31,-1.31,1.74);
    vec4 n=dTap(p);
    p=turn*p+.67*n.ba;
    vec4 f=dTap(p);
    return .53*n+.301*f+.169*dTap(turn*p+.48*f.xy);
  }
`,Qe=`  vec3 woodland(vec2 p,Cast c,float source,float sun){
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
`,Ye=`  vec3 forestMotes(vec2 p,Cast c,float energy){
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
`,I=ze+Ae+Qe+Ye;var G=`
  uniform sampler2D uLeafScan;
  vec2 bladeSample(float lengthwise,float across,float key){
    float row=floor(4.*fract(.7192*key+.31));
    vec2 pos=vec2(.5+63.*clamp(lengthwise,.0,1.),row*48.+24.+clamp(across,-1.,1.)*21.);
    return texture2D(uLeafScan,pos/vec2(64.,192.)).rg;
  }
`,qe=G+`
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 uv=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=uv.x+.44;
    if(u<-.14||u>1.)return;
    float k=fract(.743*key+.27);
    if(u<.0){
      float petiole=dLobe((uv.y-u*.034*flex)/.012)*smoothstep(-.14,-.08,u);
      col=mix(col,mix(vec3(.162,.099,.032),pollen,.37*sun),petiole*opacity);
      return;
    }
    float arch=4.*u*(1.-u);
    float phi=roll+flex*(u-.17)*.95+.19*sin(3.*u+key);
    float c=cos(phi),s=sin(phi);
    float bend=arch*(.041*flex+.023*sin(4.9*u+key))+.061*s*u*u;
    float y=uv.y-bend,hand=sign(y);
    float tilt=.35+.14*sin(3.*u+key);
    float fold=c*cos(tilt)+hand*s*sin(tilt);
    float type=fract(key*.38197+.18);
    float width=mix(.127,.289,smoothstep(.17,.76,type));
    float wide=width*(.13+.87*abs(fold));
    if(abs(y)>wide*1.22)return;
    float v=y/max(.001,wide);
    vec2 sheet=bladeSample(u,v,key);
    float profile=mix(sqrt(arch)*(1.17-.31*u),sheet.g,.79);
    float r=abs(v)/max(.056,profile);
    if(r>1.22)return;
    vec2 cell=bladeSample(u,v/max(.13,profile),key);
    float spine=dLobe(v*(19.+9.*u))*(1.-.64*u);
    float fanning=u-.124*r-.079*r*r+.038*hand+.021*(cell.r-.45);
    float channels=sin((7.7+1.45*k)*3.141593*fanning+key);
    float veins=dLobe(4.7*channels)*dFall(.47,1.,r);
    float rib=.87*spine+.44*veins;
    float dew=dLobe((v-.36*hand)*4.)*dLobe((fold-.57)*2.8);
    float back=1.-smoothstep(-.7,.19,c);
    float thin=.17+.83*sun;
    float edge=smoothstep(.72,1.,r);
    float sky=clamp(.43+.28*fold+.23*hand*s+.18*sun,.0,1.);
    vec3 shade=vec3(.008,.054,.029);
    vec3 green=mix(vec3(.129,.467,.074),vec3(.636,.739,.105),k*k);
    vec3 hue=mix(green,.59*green+.41*newLeaf,.42*back);
    vec3 surface=mix(shade,hue,(.19+.59*sky*sky+.22*back)*thin);
    surface*=.96+.92*(cell.r-.45)+.17*back;
    surface+=vec3(.137,.275,.069)*(dew+.35*back)*thin;
    float rim=dLobe((r-.9)*12.)*dFall(.91,1.,u);
    surface+=mix(newLeaf,tipLight,.31)*(.18+.42*back)*rim*sun;
    surface+=mix(tipLight,hue,.34)*thin*(.58*rib+.115*edge*(.38+back));
    surface+=pollen*sun*(.077+.164*back)*dLobe((u-.83)*4.)*max(.0,fold);
    float mask=dFall(.87,1.061,r)*dFall(.956,1.,u);
    col=mix(col,surface,opacity*mask);
  }
`;var $e=qe+Le,_e=`  // Keep the cruising speed of the original clock but spread the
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
`,et=`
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
`,tt=`  vec3 thermal(vec2 p,Cast c){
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
`,K=`
`+$e+et+_e+tt;var at=`
  struct Cast {
    float t; float s; float full; float high;
    float source; float aim; float rise; float tail;
    float cycle; float rest; float first; float next; float lapse;
  };
  float envelope(float t,float attack,float decay){
    return smoothstep(-attack,.0,t)*dFall(.0,decay,t);
  }
`,ot=`  Cast readCast(){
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
`,lt=`    if(uB==.0){ // Instant, a fast local pinch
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
`,st=`    if(uCut==1.)c.rise=1.;
    if(uCut==5.)x+=.132*smoothstep(.51,1.12,c.t);
    if(uCut==6.)x=mix(x,.19,.48);
    if(uCut==7.){x-=.176*smoothstep(beat,beat+.69,c.t);duration*=.74;}
    if(uCut==8.){x=mix(x,.144,.73);duration*=1.23;}
    if(uCut==9.)x+=.1*sin(2.3*c.t+c.s);
    if(uCut==10.)beat+=.16;
`,it=`    c.rest=smoothstep(1.86,3.14,c.t)*c.full;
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
`;function rt(e=lt,l=st){return at+ot+e+l+it}var U=rt();function k(e,l){if(!e)return l;if(e.length!==3||!e.every(Number.isFinite))throw new TypeError("Expected finite RGB triple");return"vec3("+e.map(s=>s.toFixed(7)).join(",")+")"}function Te(e={}){return`
  const vec3 pollen=${k(e.pollen,"vec3(1.08,.758,.186)")};
  const vec3 newLeaf=${k(e.newLeaf,"vec3(.559,.867,.115)")};
  const vec3 tipLight=${k(e.tipLight,"vec3(1.09,1.047,.635)")};
  const vec3 jade=${k(e.jade,"vec3(.038,.416,.209)")};
`}var nt=`  // Local coordinates follow the midrib. One side folds into shade as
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

`,ct=`  // Soft discs separated in depth. Each has its own pace and focus.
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
`,ft=`  // A gap in the high leaves lights both the air and the patch below.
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
`,pt=`  vec3 spores(vec2 p,Cast c,float strength){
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
`,Se=nt+ct+ft+pt;var je=Te()+Se;var dt=`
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
`,ht=`  // One weight-bearing rib for both the folded lamina and the droplets.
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
`,vt=`  void moonLeaf(inout vec3 col,vec2 p,float x,float t,float bend,float centre,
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
`,ut=`  // In the lens the treeline is inverted, the contact arc concentrates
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
`,mt=`  vec3 bower(vec2 p,Cast c){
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
`,A=dt+ht+vt+ut+mt;var gt=`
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
`,bt=`  // Tangential coordinates stay on the limb. Large plates establish the
  // cylindrical form, finer longitudinal fibres catch light on the raised lip.
  vec3 cambium(Heartwood a,vec2 p,float sap,float sky){
    float r=a.bark.z;
    float centre=.015*sin(9.7*p.y+.36)+.007*sin(p.y*24.+uSeed*32.31);
    float width=.072+.009*sin(15.7*p.y-.42)+dFall(.04,.266,p.y)*.026;
    float stem=clamp((p.x-centre)/width,-1.,1.);
    float graft=smoothstep(.108,.226,p.y)*dFall(.59,.716,p.y);
    float x=clamp(a.bark.x,-1.,1.);
    float z=sqrt(max(.0,1.-mix(x*x,stem*stem,graft)));
    float side=mix(x*a.bark.w,stem*.58,graft);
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
    // Widen the flutes as the wood opens over the roots. The junctions
    // and cracks stay fixed to the trunk while only the sap travels.
    vec2 axis=vec2(s.x+.0048*(drift.b-.5),s.y);
    vec4 scales=dTap(axis*vec2(113.,28.)+.62*drift.xy+id);
    vec4 fibre=dTap(axis*vec2(319.,72.)+.64*scales.ba);
    vec4 chip=dTap(axis*vec2(626.,291.)+.51*fibre.gr+id);
    vec4 grain=dTap(axis*vec2(1131.,587.)+.63*chip.br);
    float pore=.43*chip.r+.29*fibre.y+.28*grain.g;
    float grit=(.94*chip.b+.62*grain.r-.78);
    float stripe=axis.x*49.+.76*drift.g+.61*twist.b+.23*scales.g+id;
    float course=stripe+.105*(fibre.z-.5)+.044*grit;
    float face=fract(course)-.5;
    float flank=abs(face);
    // Crust splits along the grain. Unequal shoulders and narrow
    // cross fractures interrupt the long axial channels.
    float age=.65*drift.r+.35*scales.z;
    float open=smoothstep(.14,.72,age);
    float cleft=.019+.053*open+.033*(fibre.x-.5);
    float bank=flank-cleft;
    float shade=sat(.59*z+.49*side+.125+.19*(twist.r-.5));
    float foot=dFall(.044,.245,p.y);
    float broad=.54+.46*open;
    float under=dLobe(flank*4.1)*broad;
    float cavity=dFall(-.012,.034,bank)*broad;
    float bevel=dLobe((bank-.043)*22.)*broad;
    float plane=axis.y*19.+scales.w*.37-.64*stripe+1.73*drift.w+.22*fibre.w+.071*grit;
    float end=fract(plane)-.5;
    float lift=smoothstep(.26,.67,scales.b+.24*(fibre.w-.5))*dFall(.26,.48,flank);
    float crossCut=dLobe(end*37.)*lift;
    float cap=dLobe((end+.047)*28.)*lift;
    float line=fract(course*2.39+.27*scales.y+.084*chip.b)-.5;
    float splinter=dLobe(line*13.)*smoothstep(.19,.66,scales.x);
    float fine=dLobe((.52*chip.y+.48*fibre.g-.48)*11.);
    float plate=sat(.22+.72*scales.x+.42*(fibre.x-.5)+.49*grit);
    float rim=dLobe((z-.39)*4.1)*sat(side+.22);
    float sun=.78+.33*sky+.06*high;
    float worn=sat(.65*plate+.31*drift.y+.12*grit);
    vec3 wood=mix(vec3(.108,.051,.027),vec3(.438,.265,.139),worn);
    float light=.17+.95*shade*shade+.16*plate;
    light*=1.-.45*under-.27*splinter-.14*fine;
    light*=1.-.76*cavity;
    light*=1.-.78*crossCut;
    wood*=light*sun;
    // One edge catches the sky, its fellow drops into the crack.
    float lit=dFall(-.008,.008,face);
    float lip=bevel*lit*(.37+.63*plate);
    float tile=cap*(.35+.92*pore);
    wood+=vec3(.52,.344,.195)*(.15+.85*shade)*sun*(.93*lip+.62*tile)*detail;
    wood+=vec3(.14,.087,.042)*shade*detail*smoothstep(.58,.75,pore)*(1.-under);
    wood+=vec3(.013,.021,.019)*(1.29-.91*z);
    vec4 pad=gladeMist(p*vec2(21.,26.)+id+.59*twist.ba);
    float mat=.32*twist.b+.43*pad.b+.15*scales.a+.1*chip.z;
    float cover=smoothstep(.623,.761,mat+.12*foot-.103*side+.062*under+.114*grit)*detail;
    vec3 moss=mix(vec3(.014,.035,.013),vec3(.237,.349,.06),sat(.13+.31*shade+.34*plate+.29*grit-.31*under));
    wood=mix(wood,moss*(.36+.62*chip.y+.41*grain.y+.27*fine),cover*.88);
    // Small branches and buttresses have their own longitudinal grain.
    // Restore the dark return along a rounded root as it tucks behind its neighbour.
    float turned=max(high,foot)*(1.-smoothstep(.043,.08,r));
    vec2 fibreSpace=vec2(x*r,a.bark.y);
    vec4 flutes=dTap(fibreSpace*vec2(167.,39.)+.59*scales.xw);
    vec4 fibres=dTap(fibreSpace*vec2(564.,177.)+flutes.gb);
    float hew=flutes.r+.14*grit+.18*(fibres.y-.5)-.47;
    float gouge=dLobe(hew*10.);
    float band=(.64+.65*flutes.g-.38*gouge)*(.54+.66*z+.21*side);
    float block=smoothstep(.28,.64,side+.53*z)*(.28+.72*flutes.y);
    vec3 limbTone=mix(vec3(.055,.025,.012),vec3(.389,.23,.119),block)*band*sun;
    float knurl=.45+.76*fibres.b+.45*grain.r;
    float facet=dLobe((hew+.115)*21.)*(.35+.74*fibres.a);
    limbTone=limbTone*knurl+vec3(.54,.35,.187)*sun*facet*(.15+.85*block);
    wood=mix(wood,limbTone,turned*(.58+.35*(1.-detail)));
    wood*=1.-.66*turned*(1.-z);
    wood+=vec3(.761,.53,.211)*rim*(.16+.33*high)*(.31+.68*plate)*sky;
    wood+=vec3(.31,.194,.103)*turned*high*sat(.67*flutes.w+.55*chip.x-.41)*sat(.6+side)*sky;
    // Light leaks through the splits. Dry ridges keep their own values
    // even at peak emission. Cap the width of the inner thread on phones.
    float life=smoothstep(.27,.81,twist.w*.58+drift.x*.42);
    float thread=dLobe(face*(25.-6.*open));
    float seam=(.21+.93*life)*(.19+.81*open);
    float crack=(.77*thread+.16*cavity+.23*crossCut)*seam;
    crack*=.44+.88*smoothstep(.32,.67,.62*scales.r+.38*chip.b);
    crack=mix(crack,gouge*block*(.18+.47*fibres.b),turned);
    float veil=(.017+.093*under+.068*lip+.061*splinter+.034*worn)*(.48+life);
    wood+=vec3(1.12,.528,.075)*sap*(veil+crack);
    wood+=pollen*sap*(.99*crack+.128*tile*life)*smoothstep(.21,.86,scales.w);
    vec3 shoot=mix(vec3(.119,.224,.027),vec3(.774,.787,.14),shade);
    return mix(wood,shoot*(.16+.32*sun+.26*sap),a.bud*(.12+.31*shade));
  }
`,xt=`  // Low, soft ground cover. Crown foliage is a separate attached mesh.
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
`,yt=`  // Fine paired shoots open in the wake of the pulse. Their stems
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
`,wt=`  vec3 rootWake(vec2 p,Cast c){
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
      col=mix(col,bark,smoothstep(-.001,.001,tree.cover)*show);
    }
    if(y>.669){
      vec2 branch=p+drift;
      vec4 leaf=gladeMist(branch*vec2(14.,16.)+.4*mist.wy+s);
      float cover=abs(light.x)*4.4+.43*(leaf.g-.5)+.33*(mist.y-.5)+.28*dLobe((1.-y)*17.);
      float bough=smoothstep(.68,.9,y)*crown;
      float hem=smoothstep(.16,.54,cover)*bough;
      float gold=dLobe((cover-.31)*4.64);
      vec3 canopy=mix(vec3(.001,.024,.009),vec3(.171,.392,.024),leaf.y*leaf.z*1.39);
      float nearLimb=smoothstep(.0,.008,tree.bark.z)*smoothstep(-.001,.001,tree.cover)*crown;
      hem*=1.-.89*nearLimb;
      // Break the crown's shadow at the scale of a small cluster of leaves.
      col*=1.-.47*nearLimb*smoothstep(.79,.964,y)*smoothstep(.34,.59,.57*leaf.g+.43*mist.z);
      col=mix(col,canopy,hem*.78);
      col+=gold*newLeaf*leaf.w*hem*sky*.84;
      col+=vec3(.984,.902,.538)*bough*dSpot(light*vec2(11.,8.))*.301*sky*(1.-.8*nearLimb);
      if(c.high>.5){
        // The same aperture lights the edges of the canopy and the dust.
        float a=(q.x-sun.x)/(.031+1.-y);
        float stripe=dTap(vec2(7.9*a+.49*sin(t*.66),.12*t+s)).r;
        vec3 ray=vec3(1.,.933,.557)*bough*(.31+.93*bloom+.22*sway);
        float fan=dLobe((a+.64)*1.49)*(stripe*stripe*1.09+.13)*(.21+.6*leaf.z);
        col+=ray*(fan+.14*dLobe((a+.12)*5.8))*(1.-.84*nearLimb);
        col+=tipLight*bough*dSpot(light*vec2(22.,24.))*(.49+1.43*bloom)*(1.-.84*nearLimb);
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
`;function kt(e){return`  Heartwood arbor(vec2 p,Cast c){
    Heartwood a=Heartwood(-1.,-.02,vec4(.0),.0);
    float y=p.y,t=c.t;
    float size=.73+.16*c.full+.11*c.high;
    vec4 split=dTap(p*vec2(61.,34.)+c.s);
    p+=.0043*(split.rg-.5);
    // Buttresses and long roots. The nearer, crossing root disappears under the bank.
    if(y<.38){
      limb(a,p,vec2(.011,.278),vec2(-.249,-.061),.067*size,.01,.037,-.094,-.012,3.2,vec2(1.,0.));
      limb(a,p,vec2(-.014,.291),vec2(.241,-.056),.076*size,.012,-.036,.102,-.012,5.6,vec2(1.,0.));
      limb(a,p,vec2(-.058,.141),vec2(-.209,-.004),.028,.009,-.004,-.038,-.002,11.1,vec2(1.,0.));
      if(c.full>.5){
        limb(a,p,vec2(.031,.243),vec2(.239,.01),.041,.005,-.008,.098,-.023,1.8,vec2(1.,0.));
        limb(a,p,vec2(-.031,.213),vec2(-.241,.062),.05,.009,.006,-.049,.038,8.3,vec2(1.,0.));
        limb(a,p,vec2(.032,.205),vec2(.225,.057),.042,.009,-.018,.063,.039,1.4,vec2(1.,0.));
      }
      if(c.high>.5){
        limb(a,p,vec2(-.026,.228),vec2(-.17,.038),.04,.011,.015,-.05,.061,2.4,vec2(1.,0.));
        limb(a,p,vec2(.014,.2),vec2(.072,-.009),.038,.018,-.021,.044,.072,7.6,vec2(1.,0.));
        limb(a,p,vec2(.124,.108),vec2(.234,.032),.023,.004,.006,.038,.012,4.2,vec2(1.,0.));
      }
    }
    // The main column is continuous behind a tilted or temporarily hidden card.
    if(y<.846){
      float centre=.015*sin(9.7*y+.36)+.007*sin(y*24.+c.s);
      float spread=dFall(.04,.266,y);
      float width=(.072+.009*sin(15.7*y-.42)+spread*.026+.014*smoothstep(.58,.8,y))*size;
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

`}function Xe(e){return gt+kt(e)+bt+xt+yt+wt}function De(){let e=[];function l(i,o){let[,r,c,,,v,f,,d]=e[i],y=c[0]-r[0],w=c[1]-r[1],L=4*o*(1-o)*(v+f*(o-.47)+.003*Math.sin(10.2*o+d))/Math.hypot(y,w);return[r[0]+y*o-w*L,r[1]+w*o+y*L]}let s=[];function u(i,o){let[r,c]=s[i];return r+o*c}function m(i){return e[i][0]}function h(i,o){let[,,,r,c,,,,v]=e[i],f=Math.min(1,Math.max(0,(o-.32)/.54)),d=1-.32*f*f*(3-2*f);return(r+(c-r)*o)*(.94+.082*Math.sin(12*o+v)+.057*Math.cos(27*o-v))*d}function g(i,o,r,c,v,f,d,y,w,L){let P=typeof o=="number"?l(o,r):o,z=typeof o=="number"?u(o,r)+.021:r,b=Math.hypot(c[0]-P[0],c[1]-P[1]);s.push([z,.026+.549*b]),e.push([i,P,c,v,f,d,y,w,L])}function n(i){let[o,r,c,v,f,d,y,w,L]=e[i],[P,z]=s[i],b=[v,f,d,y,w,L].map(T=>T.toFixed(5));o===2&&(b[0]+="*size");let R=o===2?"":o===3?"if(c.full>.5)":"if(c.high>.5)",C=i<2?"vec2(1.,0.)":"vec2(t-"+P.toFixed(6)+","+z.toFixed(6)+")";return R+"limb(a,p,vec2("+r+"),vec2("+c+"),"+b+","+C+");"}return{fork:g,attach:l,arrival:u,radiusAt:h,branchTier:m,group:i=>i.map(n).join(`
`)}}var D=De(),{fork:p,group:Q}=D;p(2,[.007,.596],.514,[-.224,.962],.083,.005,.009,.066,.004,1.6);p(2,[-.016,.625],.537,[.238,.934],.072,.005,-.006,-.062,.008,7.1);p(2,0,.416,[-.282,.851],.044,.005,.014,.043,-.008,4.6);p(2,0,.485,[.047,.957],.032,.002,.016,.011,.003,5.2);p(3,1,.546,[.068,.966],.022,.002,.004,.019,.004,4.3);p(3,2,.48,[-.191,1.042],.018,.003,-.011,.036,-.006,2.1);p(3,1,.435,[.289,.807],.029,.004,-.015,-.022,-.013,1.3);p(4,3,.41,[-.054,1.033],.015,.002,.009,-.019,.002,8.1);p(4,4,.53,[.126,1.019],.01,.001,.017,.021,-.002,2.8);p(4,2,.365,[-.218,.944],.013,.001,.002,.018,0,2.2);p(2,2,.361,[-.26,.928],.016,.0018,-.006,.014,-.003,7.8);p(2,0,.613,[-.138,1.005],.023,.0027,-.008,-.032,.001,6.5);p(2,3,.431,[-.008,.894],.009,.0017,-.005,.002,.005,5.8);p(2,1,.608,[.046,.868],.014,.0019,-.006,.009,.003,1.2);p(2,1,.632,[.256,.867],.016,.0024,-.009,.019,-.006,3.7);p(2,1,.703,[.153,1.007],.017,.0023,-.012,-.014,0,2.9);p(3,2,.392,[-.253,.808],.017,.0021,.004,.016,-.006,9.15);p(3,4,.319,[.09,.978],.012,.002,-.005,.011,-.001,4.9);p(3,15,.386,[.221,.967],.012,.0025,.003,-.017,-.006,6.7);p(4,5,.29,[-.235,.957],.011,.002,.005,-.018,-.009,9.75);var Y=[Q([0,1]),"if(y>.694){if(p.x<.061){",Q([2,3,5,7,9,10,11,12,16,19]),"}","if(p.x>.018){",Q([4,6,8,13,14,15,17,18]),"}}"].join(`
`);var{attach:Ja,arrival:Ca,branchTier:Ma,radiusAt:Za}=D;var Re=Xe(Y);var Lt=`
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
`,Pt=`  // A waxy valve and a thin illuminated petal have very different edges.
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
`,zt=`  vec3 springPod(vec2 p,Cast c){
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
`,$=Lt+Pt+zt;var qt=`
  // The narrow mouth of the cut races down the bark. Its two uneven
  // banks peel away from the same path and then draw back into shadow.
  float rakePath(float down,float slot){
    float hook=sin(3.61*down+.47);
    return .857-.683*down+.084*hook+slot*(.182+.066*down-.044*hook);
  }
`,Tt=`    col*=.28+.78*canopy;
    col+=mix(vec3(.002,.013,.017),vec3(.064,.11,.027),canopy)*(.49+.31*veil.g);
`;function St(e){return`    float dust=.0;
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
      vec3 scar=${k(e.scarDark,"vec3(.002,.009,.009)")}+${k(e.scarLight,"vec3(.011,.045,.016)")}*grain.z;
      scar+=mix(jade,newLeaf,chip.z)*heat*(.09+.23*f+.34*tip);
      scar+=tipLight*dLobe(track*278.)*(tip*1.71+.44*splinter+.19*echo);
      col=mix(col,scar,notch);
      col*=1.-.37*entry*dLobe((gap-.008)*61.)*smoothstep(.0,.01,gap);
      float lit=.126+.874*litSide;
      vec3 peel=mix(${k(e.peelDark,"vec3(.104,.028,.004)")},${k(e.peelLight,"vec3(.694,.443,.165)")},lit*rough);
      peel*=.32+.45*chip.y+.36*strand+.39*flute;
      float tornRim=.49+.57*flute+.23*grainRun;
      float sliver=dLobe((gap+.51*shoulder)/(.001+.81*aa));
      col+=mix(jade,pollen,lit)*sliver*exposed*(.061+.19*tip)*(1.-.73*litSide);
      col=mix(col,peel,bevel);
      col+=pollen*fiber*lit*(.16+.76*torn)*exposed*(1.2-.91*flute);
      col+=mix(newLeaf,tipLight,slab.g)*splint*lit*(.13+.71*torn)*exposed;
      vec3 rim=mix(${k(e.rim,"vec3(.984,.789,.214)")},tipLight,tip+.27*rough);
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
`}function jt(e){return`    // Loose chips come from the two exposed ends of the actual gouges.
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
      col+=mix(${k(e.chip,"vec3(.46,.182,.037)")},tipLight,pitch)*shape*life*(.14+.69*pitch)*(.41+.62*tear.g);
      col+=pollen*life*.128*dSpot(d*92.);
    }
`}function Ve({palette:e={},backdrop:l="woodland(p,c,.66,.37+.16*c.full+.13*rush)",haze:s=Tt}={}){return`${qt}  vec3 clawCut(vec2 p,Cast c){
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
    vec3 col=${l};
    vec2 fibre=mat2(.91,.414,-.414,.91)*vec2(p.x*1.27,p.y);
    vec4 shade=gladeMist(fibre*vec2(6.,2.8)+c.s);
    vec4 veil=gladeMist(fibre*vec2(23.,5.)+.62*shade.rg);
    float canopy=.64*shade.y+.36*veil.z;
${s}${St(e)}${jt(e)}    vec2 drift=p+vec2(.011*sin(7.*p.y+t),.041*t+.11*smoothstep(.26,1.31,t));
    col+=tipLight*fireDust(drift,43.,t,.083)*dust;
    col+=pollen*fireDust(drift,18.,t,.124)*dust*.23;
    return col+forestMotes(p,c,.13+.37*rush)*(.51+.36*canopy+.12*rush);
  }
`}var Oe=`${Ve()}  vec3 leafRush(vec2 p,Cast c){
    if(uHabit==1.)return thermal(p,c);
    return clawCut(p,c);
  }
`;function Be(e,l,s,u){let m=l[0]-e[0],h=l[1]-e[1],g=4*s*u*(1-u)/Math.hypot(m,h);return[e[0]+u*m-h*g,e[1]+u*h+m*g]}function He(e,l,s){return[e[0]+s*Math.cos(l),e[1]+s*Math.sin(l)]}function Fe(e,l,s=3917){let{attach:u,arrival:m,radiusAt:h}=l,g=s,n=()=>(g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296),x=[],i=[],o=[],r=[],c=[0,0];for(let f of e){for(let[d,y,w,L,P,z]of f){let V=function(q,S,j,O,B,H,F=0,W=0){x.push(...q,...S),i.push(j,O,B,n()),o.push(...b,Ie,H),r.push(F,W)};var v=V;let b=u(d,y),R=[w,L],C=Math.atan2(L-b[1],w-b[0]),T=Math.hypot(w-b[0],L-b[1]),ee=h(d,y),te=(n()-.5)*Math.min(.027,.37*T),ae=m(d,y)+.016+.011*n(),oe=.032+.61*T,le=Math.min(ee*.52,.0035+.03*T),Ie=6.28*n();V(b,R,te,-le,ae,z,oe,Math.min(.31,.74*ee/T));for(let q=0;q<5;q++){let S=(q+2)/6,j=Be(b,R,te,S),O=C+(q%2?1:-1)*(.63+.72*n())*(q===4?.29:1),B=P*(.87+.64*n()),H=He(j,O,B),F=(n()-.5)*.019,W=ae+oe*S+.014,se=.019+.82*B;V(j,H,F,-Math.min(.0022,.44*le)*(1.2-.56*S),W,z,se,.085);let M=4+Math.floor(n()*3),Ge=.86+.36*n();for(let X=0;X<M;X++){let Z=(6-M+1+X)/6,ie=Be(j,H,F,Z),re=O+(X===M-1?.31*(n()-.5):(X%2?-1:1)*Ge*(.68+.71*n())),E=(f===e[0]?1.16:1)*P*(.61+.66*n())*(1.12-.14*Z),Ke=He(ie,re-.28*Math.cos(re),E),Ue=E*(.154+.18*n());V(ie,Ke,(n()-.5)*E*.39,Ue,W+se*Z+.006+.026*n(),z+.07*(n()-.5))}}}c.push(x.length/4)}return{endpoints:x,shape:i,origin:o,travel:r,limits:c}}var Xt=`
  uniform float uSeed,uAge,uTier,uCut,uAspect,uB;
  attribute vec4 aEndpoints,aShape,aOrigin;
  attribute vec2 aTravel;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
`,Dt=`  // A single bending field per spray. Identical positions at a junction
  // receive exactly the same displacement even during the initial gust.
  vec2 sway(vec2 p,float t,float breath){
    vec2 d=p-aOrigin.xy;
    float arm=clamp(length(d)*8.,.0,1.36);
    float phase=1.51*t+11.*p.x+4.2*p.y-.64*arm+aOrigin.z*.31;
    float offset=(.0055+.003*breath)*arm*arm;
    return offset*vec2(sin(phase)+.32*cos(2.17*phase),.57*cos(1.17*phase)+.26*sin(2.3*t+aOrigin.z));
  }
`,Rt=`  void main(){
    float t=uAge*(.905+.155*fract(uSeed*8.72))*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float onset=smoothstep(.64,1.24,t)*(1.-smoothstep(1.24,2.29,t));
    float cycle=mod(t-2.88,3.69+1.32*fract(5.11*uSeed)+.044*uB)-1.34;
    float echo=smoothstep(2.88,3.24,t)*smoothstep(.07,.78,cycle)*(1.-smoothstep(.78,2.07,cycle));
    float breath=onset+echo*(.21+.51*high)*full;
    float u=position.x,s=position.y;
    float k=aShape.w,layer=aOrigin.w;
    float blade=step(.0,aShape.y);
    // Reserve the first station for the petiole. Woody shoots retain the
    // exact station fractions used to place every daughter and leaf.
    if(blade>.5)u=mix(.105,1.,clamp((u*6.-1.)*.2,.0,1.))*min(1.,u*6.);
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
      float lamina=max(.0,(u-.106)/.894);
      float arc=max(.0,4.*lamina*(1.-lamina));
      float profile=sqrt(arc)*(.61+.59*arc)*(.98+.31*(.54-u));
      float split=sin(14.*u+17.*k)+.49*sin(28.*u-2.14*s);
      profile*=.91+.086*split+.103*s*sin(4.42*u+phase*.12);
      radius*=profile*max(.19,cos(roll+s*.39));
      radius+=.00072*(1.-u)*(.88+.25*k);
      p=mix(aEndpoints.xy,p,.11+.89*unfurl);
      radius*=unfurl*(1.28-.28*unfurl);
      p+=n*length(axis)*u*u*unfurl*(.25*curl+.05*sin(2.6*t+17.*k));
    }else{
      float taper=(1.-.76*u)*(.88+.36*(1.-smoothstep(.0,.43,u)));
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
`,We=Xt+Dt+Rt;var Vt=`
  ${G}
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
      float face=.29+.51*z+.46*side+.23*(grain.g-.5);
      float bark=face*(.41+.53*grain.r+.37*grain.b);
      float sun=light*(.11+.65*bark);
      float root=1.-smoothstep(.04,.47,u);
      col=mix(vec3(.036,.021,.017),vec3(.393,.237,.125),sun);
      col+=vec3(.114,.203,.046)*u*u*sun;
      float barkLight=max(.0,side)*grain.a;
      col+=vec3(.45,.31,.089)*light*barkLight*vLight.z;
      col*=1.-.47*root*(.74-.49*side);
      float vein=smoothstep(.39,.76,grain.r*.65+grain.b*.35);
      col+=vec3(.94,.592,.115)*vBud.x*(.038+.39*vein+.32*barkLight)*(.4+.6*vLight.z)*(1.-.34*u);
      col+=vec3(.28,.4,.039)*(1.-vBud.y)*(.19+.56*sun);
    }else{
      float lamina=clamp((u-.105)/.895,.0,1.);
      vec2 sampleLeaf=bladeSample(lamina,v,k);
      float grain=sampleLeaf.r-.47;
      float tissue=u-.178*a-.112*a*a+.033*v;
      vec4 speck=texture2D(uNoise,(vec2(37.*tissue,14.*v)+110.*k)/256.);
      float lane=sin(tissue*(18.+5.*k)+1.9*k+.21*speck.r);
      float veins=exp2(-28.*lane*lane)*(1.-a);
      float spine=exp2(-141.*v*v)*(1.-.55*u);
      float vein=veins*.094+spine*.42;
      float shade=.835+.11*speck.g+.092*lane*lane+.59*grain;
      float turn=.79+.23*smoothstep(-.12,.13,v)*sin(12.9*k);
      float power=light*transmission*shade*turn;
      vec3 hue=mix(vec3(.091,.446,.067),vec3(.604,.731,.084),smoothstep(.17,.89,k));
      vec3 dark=vec3(.003,.028,.012)+vec3(.012,.039,.013)*k;
      col=dark+hue*power*(.29+.71*power);
      col+=vec3(.354,.489,.089)*vein*light;
      col+=vec3(.033,.085,.021)*transmission*(.76+grain);
      col*=.936+.39*grain;
      float edge=smoothstep(.75,.97,a);
      float edgeLight=vLight.z*vLight.z*light;
      col+=vec3(.88,.881,.367)*edgeLight*(.083+.48*edge);
      float glint=exp2(-90.*(u-.77)*(u-.77))*vLight.z*light;
      col+=vec3(.252,.418,.086)*glint;
      float haze=vPoint.x-uAspect*.111;
      float sky=exp2(-dot(vec2(haze,.966-vPoint.y),vec2(haze,.966-vPoint.y))*313.);
      col+=vec3(.87,.729,.33)*sky*(.13+.37*power);
      vec3 stalk=mix(vec3(.108,.063,.024),vec3(.42,.45,.123),min(1.,light*(.38+.25*v+.37*transmission)));
      col=mix(stalk,col,smoothstep(.096,.206,u));
      float shape=mix(1.,sampleLeaf.g/max(.29,sqrt(max(.0,4.*lamina*(1.-lamina)))),.6);
      float contour=mix(1.,clamp(shape,.61,1.),smoothstep(.16,.29,u));
      alpha*=1.-smoothstep(contour-.13,contour+.02,a+.048*(speck.a-.5));
    }
    float m=max(col.r,max(col.g,col.b));
    col/=1.+max(.0,m-.64)*.91;
    gl_FragColor=vec4(col,alpha);
  }
`;function Je(e,l,s="Canopy"){let{endpoints:u,shape:m,origin:h,travel:g,limits:n}=l,x=new xe,i=[],o=[];for(let v=0;v<=6;v++)for(let f=0;f<3;f++){i.push(v/6,f-1,0);let d=v*3+f;v<6&&f<2&&o.push(d,d+3,d+4,d,d+4,d+1)}x.setIndex(o),x.setAttribute("position",new ue(i,3));for(let[v,f]of Object.entries({aEndpoints:u,aShape:m,aOrigin:h}))x.setAttribute(v,new N(new Float32Array(f),4));x.setAttribute("aTravel",new N(new Float32Array(g),2)),x.instanceCount=0;let r=new ge({name:s,uniforms:e,vertexShader:We,fragmentShader:Vt,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,side:ne});r.forceSinglePass=!0;let c=new me(x,r);return c.visible=!1,c.renderOrder=-1,c.frustumCulled=!1,{mesh:c,limits:n}}var Ce=[[[10,.52,-.236,.918,.031,.18],[10,.75,-.269,.86,.03,.32],[11,.52,-.19,.958,.032,.26],[11,.76,-.231,1.027,.032,.38],[3,.84,.036,.995,.026,.46],[12,.66,-.021,.928,.024,.49],[15,.26,.199,.936,.032,.21],[14,.63,.266,.87,.033,.37],[1,.84,.222,1.008,.032,.31],[15,.69,.138,.99,.034,.47],[13,.68,.029,.877,.022,.52],[2,.49,-.167,.877,.031,.48]],[[5,.55,-.26,.985,.038,.52],[11,.42,-.22,.904,.036,.57],[16,.41,-.209,.754,.039,.71],[3,.48,-.091,1.038,.034,.66],[3,.72,.068,1.048,.029,.52],[12,.47,-.049,.913,.029,.67],[18,.36,.151,.966,.037,.51],[17,.46,.048,1.014,.033,.66],[14,.55,.258,.833,.034,.75],[6,.59,.24,.925,.038,.55],[18,.72,.248,.981,.035,.67],[4,.56,.029,.933,.024,.61]],[[7,.39,-.032,.992,.039,.83],[19,.23,-.239,.947,.042,.91],[5,.69,-.1,1.014,.04,.72],[9,.32,-.138,.921,.039,.87],[3,.73,.006,.983,.033,.78],[16,.68,-.237,.823,.04,.93],[8,.44,.149,.945,.041,.88],[6,.54,.235,.803,.042,.82],[17,.61,.101,.979,.032,.83],[14,.81,.267,.9,.042,.95],[8,.58,.107,1.026,.033,.79]]];function Me(){return Fe(Ce,D)}function _(e){return Je(e,Me(),"PrismField/heartwood")}var Ze=`
  uniform float uHabit;
  ${we}
  ${ke}
  ${U}
  ${je}
  ${A}
  ${$}
  ${K}
  ${I}
  ${Re}
  ${Oe}
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float dim=(.71+.16*c.full+.13*c.high)*(.51+.49*smoothstep(.0,.094,p.y));
    if(uB==0.)return dim*springPod(p,c);
    if(uB==1.||uHabit==2.)return dim*rootWake(p,c);
    if(uB<=3.)return dim*bower(p,c);
    return dim*leafRush(p,c);
  }
`;function Ee(e,l,s,u){let m=ye(Uint8Array.from(atob(u),g=>g.charCodeAt(0)));if(m.length!==e*l*s)throw Error("Invalid surface dimensions");let h=new be(m,e,l,s===1?he:s===2?ve:de);return h.magFilter=fe,h.minFilter=pe,h.generateMipmaps=!0,s===1&&(h.wrapS=h.wrapT=ce),h.needsUpdate=!0,h}var Ne=()=>Ee(64,192,2,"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");function vl(){return new Pe(Ze,"mono",_).withLeafMap(Ne())}export{vl as makeOriginal};
