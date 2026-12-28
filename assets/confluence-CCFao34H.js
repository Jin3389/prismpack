import{p as o}from"./clock-BY5WkguH.js";import"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const s=`
  ${o}
`,l=`  const vec3 sun=vec3(1.31,.875,.402);
  const vec3 white=vec3(1.18,1.09,.849);
  const vec3 ruby=vec3(1.1,.159,.025);
  const vec3 blue=vec3(.048,.473,1.01);
  const vec3 jade=vec3(.08,.631,.296);
  vec3 waterTint(float x){
    return mix(blue,uCut>.5?vec3(.32,.079,.464):jade,smoothstep(-.053,.053,x));
  }
`,c=`  // One collision launches both arms. Travel is measured along the
  // two bends of an arm, all the way down to the outgoing fan.
  struct Bore{
    float contact;float gap;float load;float rebound;float meet;
    float width;float top;float base;float bend;float run;float flight;
  };
  Bore collide(Spell s){
    Bore b;
    b.contact=.553+.181*s.full;
    float f=sat(s.t/b.contact);
    b.gap=.544*(1.-f*(.58+.42*f));
    b.load=beat(s,b.contact+.052,.09,.502);
    b.rebound=beat(s,b.contact+.237,.208,.863);
    b.meet=.014*sin(2.01*s.t+.31)*smoothstep(.05,.28,s.t);
    b.width=uAspect*min(.477,.296+.414*(uCard.z-.5));
    b.top=.857;b.base=.20;
    b.bend=.074;
    b.run=(b.top-b.base)+2.*b.width-.858407*b.bend;
    b.flight=.542+.352*s.full;
    return b;
  }
`,r=`  // Distance is unsigned. Each incoming sheet loses its horizontal
  // velocity on its own side of the contact and feeds the rising crest.
  vec3 breaker(vec2 p,Spell s,Bore b,float depth){
    float t=s.t;
    float side=p.x-b.meet,y=p.y;
    float dir=side<0.?-1.:1.;
    float d=abs(side);
    float crest=beat(s,b.contact-.64*d,.346,.62);
    float run=.506*t+.306*smoothstep(.12,b.contact,t);
    float brake=smoothstep(.01,.188,d);
    float drift=run+depth*.39+dir*(.128+.164*uSeed);
    float weight=.48+.22*s.full+.151*s.high+.289*crest;
    float shoulder=.214+.069*sin(1.73*t+.71*dir+depth);
    float shape=dLobe((d-shoulder)*3.93);
    float ridge=.813+.027*depth+.084*shape*weight;
    ridge+=.009*sin(16.*d+2.55*t+dir);
    float pile=dLobe(d*7.1);
    float surgeBack=beat(s,b.contact+.136+.888*d,.15,.54);
    ridge=mix(b.top+.021*b.load+.017*b.rebound,ridge,brake);
    ridge+=.029*surgeBack*(1.-pile);
    float zRise=.041*(b.load+.56*b.rebound)*pile;
    float z=y-ridge;
    vec2 uv=vec2((d+.037*brake)*4.76+drift*1.96,(z-zRise)*32.6);
    vec4 roll=dTap(uv*vec2(.95,.273)+vec2(.12*t,dir));
    vec4 n=dTap(uv*vec2(1.56,.49)+roll.zx*1.61);
    float h=z+.021*(n.x-.5)+.032*(roll.g-.5);
    vec2 silk=vec2(uv.x,uv.y+1.95*(n.x-.5)+1.43*(roll.g-.5));
    vec4 f=dTap(silk*vec2(3.4,2.4)+n.zy);
    vec4 g=dTap(silk*vec2(8.7,8.65)+2.1*f.xy);
    vec4 micro=dTap(silk*vec2(27.,21.2)+2.83*g.zw);
    float lip=h+.012*(f.g-.5)+.005*(g.x-.5);
    float veil=dFall(-.056,.021,lip)*smoothstep(-.139,-.011,lip);
    float blur=dLobe(17.4*lip);
    float fine=.25+.49*g.z+.26*micro.g;
    float strand=smoothstep(.47,.87,.32*f.x+.26*g.y+.29*micro.x+.13*n.r);
    float foam=dLobe(lip*139.)*(.11+.47*f.y+.87*strand);
    foam+=veil*(.086+.61*strand+.54*dLobe((f.z-.73)*10.)*fine);
    float surge=surgeBack;
    float catchFire=dLobe((lip+.042+.015*(n.z-.5))*85.);
    float seam=(.092+.46*surge+.109*s.high)*catchFire*(.31+.41*g.z+1.41*strand);
    vec3 tint=mix(waterTint(dir),sun,.44*pile);
    vec3 c=tint*(.056+.32*veil+.14*blur)*(.42+roll.g)*blur;
    c+=mix(tint,vec3(.727,.992,.988),.59*smoothstep(.0,.8,foam))*foam;
    c+=mix(ruby,sun,.51*strand)*seam;
    c+=mix(tint,white,.67)*dLobe(31.*lip)*(.51*strand+.085)*crest;
    float spray=motes(vec2(uv.x*4.,z*69.-.77*t),1.42,.68,t*3.);
    c+=spray*mix(tint,white,.7)*dLobe((z-.021)*25.)*(.51+1.47*crest);
    float tip=lip+.017+.009*n.x;
    float curveNose=sat(abs(tip)*16.);
    float nose=d-b.gap-.156*curveNose*curveNose
      *smoothstep(.0,.137,b.gap)+.077*(n.z-.47)+.019*(f.b-.5);
    float leading=smoothstep(-.079,.073,nose+.041*(roll.y-.5));
    float nearBank=smoothstep(.0,.033+.052*b.load,d);
    float rim=smoothstep(.012,.063,b.gap)*dLobe(nose*27.)*dLobe(tip*39.);
    c+=mix(tint,white,.59)*rim*(.18+.74*f.x+.29*crest);
    return c*leading*nearBank*(.431+.194*s.full+.077*s.high+.421*crest);
  }
`,i=`  // Pressure curls the incoming sheets upwards. A short, bright foot
  // widens into a broken cap. The cap casts off drops in free flight.
  vec3 crown(vec2 q,Spell s,Bore b){
    float t=s.t;
    float x=q.x,h=q.y;
    float start=smoothstep(b.contact-.078,b.contact+.012,t);
    float burst=beat(s,b.contact+.18,.194,.579);
    float age=clamp(t-b.contact,.0,.925);
    float lift=age*(.578-.874*age);
    float width=.014+.011*b.load+.022*b.rebound;
    float current=h-.142*t-.048*smoothstep(b.contact,b.contact+.31,t);
    vec4 base=dTap(vec2(x*28.,current*23.));
    float shear=x/(.94+4.*max(.0,h))+.017*(base.z-.5);
    vec4 n=dTap(vec2(69.*shear,current*46.)+1.37*base.zx);
    vec4 f=dTap(vec2(151.*shear,current*103.)+1.4*n.gr);
    vec4 g=dTap(vec2(289.*shear,current*264.)+1.45*f.zw);
    float rim=h-.034*(base.r-.5)-.022*(n.y-.5)-.013*(f.z-.5);
    float peak=.013+.018*b.load+.063*burst;
    float extent=dLobe((x+.006*(n.y-.5))/(width+.013));
    float throwUp=peak*extent*(.61+.63*base.x+.34*(n.r-.5));
    float boundary=rim-throwUp;
    float foam=dFall(-.018,.002,boundary);
    float column=dLobe((x+.009*(base.g-.5))/(width+.362*max(h,.0)));
    float body=smoothstep(-.045,.0,h)*foam*column;
    float split=smoothstep(.39,.834,n.x*.38+f.y*.36+g.g*.26);
    float line=dLobe(boundary*184.)*(.23+.92*f.x);
    float fold=dLobe((g.g*.22+f.g*.43+n.r*.35-.64)*16.);
    float heat=beat(s,b.contact+.077,.08,.513);
    vec3 fog=mix(blue,uCut>.5?vec3(.32,.079,.464):jade,smoothstep(-.043,.043,x));
    vec3 milk=mix(sun,white,.18+.74*f.y);
    vec3 c=milk*body*(.066+split*.73+.35*fold)*(.23+.09*s.full+.46*b.load+.95*burst);
    c+=white*column*line*(.16+.44*burst)*smoothstep(-.016,.031,h);
    float bulb=dLobe((h+.017)*23.)*dLobe(x*25.);
    c+=mix(fog,sun,.32)*bulb*(.26+.45*(base.x+g.z)*split);
    c+=mix(white,fog,.36)*body*fold*split*(.37+.66*burst);
    vec2 fall=vec2((x+.034*(base.y-.5))*174.,current*141.);
    float foamDust=motes(fall,.91,.38,1.26*t);
    c+=white*foamDust*dLobe(boundary*27.)*column*burst;
    c+=mix(ruby,sun,base.z)*dLobe((h+.013)*79.)*column*(.31+.68*split)*heat;
    c+=sun*dLobe(x*17.)*dLobe(h*29.)*(.163+.233*b.load+.14*b.rebound);
    c+=white*dLobe(x*44.)*dLobe(h*54.)*(.312+.96*b.load+.17*burst);
    if(s.full>.5){
      float impulse=strike(age-.232,.254,.621);
      vec2 drop=vec2(x/(1.+age*3.31),h-lift);
      vec2 spray=vec2(x/(1.+age*1.29),h-.74*lift);
      float grain=motes(drop*vec2(121.,81.),1.23,.208,t);
      grain+=s.high*1.48*motes(spray*vec2(62.,54.)+1.73,1.42,.284,t);
      c+=milk*grain*impulse*dLobe(drop.x*21.)*dLobe((h-lift)*11.)*smoothstep(.0,.033,h)*2.18;
    }
    return c*start;
  }
`,n=`  // A reflected pressure front runs back up the original blue and green
  // crests. Only foam moves outwards. The underlying current still feeds in.
  vec3 spindrift(vec2 q,Spell s,Bore b){
    float d=abs(q.x),t=s.t;
    float side=q.x<0.?-1.:1.;
    float blast=beat(s,b.contact+.165+d*1.51,.153,.69);
    float high=.036+d*(.77-3.25*d+.078*side);
    float z=q.y-high+.008*sin(t*2.4+d*17.+side);
    vec2 path=vec2(14.*d-3.48*t,z*23.);
    vec4 n=dTap(path+side);
    vec4 f=dTap(path*vec2(3.6,4.64)+1.46*n.wz);
    float edge=z+.025*(n.g-.5)+.008*(f.b-.5);
    float film=dLobe(68.*edge)*(.133+.62*n.z*f.r);
    float heat=dLobe(139.*(edge+.008))*(.14+.61*f.g);
    float dust=motes(path.yx*vec2(2.6,2.),1.39,.49,1.97*t);
    vec3 c=white*(film+1.24*dust*dLobe(29.*edge))+.72*mix(ruby,sun,n.g)*heat;
    return c*blast*smoothstep(.0,.034,d)*dFall(.139,.249,d);
  }
`,f=`  vec3 sky(vec2 p,Spell s,Bore b){
    float x=p.x,y=p.y,t=s.t;
    float h=y-b.top;
    vec2 q=vec2((x-b.meet)*uAspect,h);
    vec4 air=inkCloud(vec2(q.x*9.6-.19*t,h*14.+.174*t));
    float mist=.25+air.x*air.g*2.;
    vec3 c=vec3(.014,.025,.042)*mist;
    c+=waterTint(x)*mist*dLobe(h*11.)*.119;
    float load=(.189*s.full+.138*s.high+.47*b.load+.59*b.rebound)*smoothstep(b.contact-.01,b.contact+.176,t);
    float axis=q.x/(.054+max(h,.0)*1.08);
    vec4 beams=dTap(vec2(axis*9.4+.22*t,h*5.8-.604*t));
    vec4 rays=dTap(vec2(axis*38.+1.1*beams.x,h*9.5-.91*t));
    float fan=dLobe(axis*.94)*smoothstep(.027,.112,h);
    c+=sun*fan*load*(.04+.72*beams.y*beams.y+.53*rays.x*rays.r)*mist;
    if(s.full>.5)c+=.42*breaker(p,s,b,1.)*smoothstep(.017,.144,abs(x));
    c+=breaker(p,s,b,0.);
    c+=crown(q,s,b);
    if(s.high>.5){
      c+=spindrift(q,s,b);
      c+=white*load*fan*dDust(q-vec2(.0,.109*t),93.,t,.085);
    }
    if(uCut>.5){
      // The lee side loses its light from the point of contact outwards.
      float sweep=beat(s,b.contact+.064+max(.0,q.x)*1.84,.13,.73);
      float sink=smoothstep(-.021,.071,q.x)*dLobe((h-.015)*10.);
      float pool=sink*(.34+.54*sweep+.09*sin(2.*t+21.*q.x));
      c*=1.-pool;
      c+=vec3(.62,.216,.84)*dLobe((h+.018*air.g-.028)*127.)*sink*(.21+.71*sweep);
    }
    return c*(.644+.201*s.full+.155*s.high);
  }
`,b=`  // Fold the path at its midpoint. Coordinate 0 is the impact, 1 is
  // the downstream confluence. Coordinates stay continuous through
  // both quarter turns, including on narrow displays.
  vec3 channel(vec2 p,Spell s,Bore b){
    float t=s.t;
    float halfH=.5*(b.top-b.base);
    float y=p.y-.5*(b.top+b.base);
    float upper=smoothstep(-.041,.041,y);
    float x=p.x-b.meet*upper;
    float ax=abs(x)*uAspect;
    float straight=b.width-b.bend;
    vec2 h=vec2(ax-straight,abs(y)-halfH+b.bend);
    vec2 corner=max(h,vec2(.0));
    float bend=corner.x/max(.0001,corner.x+corner.y);
    float turn=bend+.33*bend*(1.-bend)*(2.*bend-1.);
    float sec=min(ax,straight)+1.570796*b.bend*turn+max(.0,-h.y);
    float run=mix(b.run-sec,sec,upper);
    float u=sat(run/b.run);
    float arc=length(corner)+min(max(h.x,h.y),.0)-b.bend;
    float dir=smoothstep(-.101,.101,x)*2.-1.;
    float lift=dLobe((ax-.101)*18.)*smoothstep(.0,.066,ax);
    arc-=lift*mix(-.019,.018,upper);
    arc+=.009*sin(11.66*run+dir+.73*t)*smoothstep(.0,.092,ax);
    float route=u+.053*sin(3.141593*u);
    float arrival=b.contact+.079+b.flight*route;
    float pulse=beat(s,arrival,.102,.258);
    float trail=beat(s,arrival+.118,.167,.465);
    float tail=beat(s,arrival+.245,.212,.53);
    if(abs(arc)>.09 || t<arrival-.097)return vec3(0.);
    float adv=run-.183*t-.73*smoothstep(b.contact+.025,b.contact+b.flight+.247,t);
    vec4 a=dTap(vec2(adv*11.+dir,arc*33.));
    float h1=arc+.021*(a.g-.5)+.005*sin(run*33.-1.93*t+dir);
    vec4 n=dTap(vec2(adv*19.,h1*97.)+.81*a.gb);
    vec4 f=dTap(vec2(adv*66.,h1*212.)+1.44*n.zw);
    float h2=h1+.011*(n.r-.5)+.004*(f.z-.5);
    vec4 beads=dTap(vec2(adv*113.,h2*413.)+2.75*f.xz);
    float flank=dLobe((u-.51)*3.83);
    float width=.007+.005*s.high+.004*trail;
    float foam=dLobe((h2+.003)/width);
    float froth=smoothstep(.355,.769,.26*n.y+.26*f.x+.21*a.z+.27*beads.g);
    float fire=dLobe((h2-.004)*133.)*(.16+.94*f.z);
    float striae=dLobe((h2+.012)*157.)*(.21+.69*f.g);
    float head=beat(s,arrival+.021*(n.z-.5)+.037*abs(h2)*36.,.061,.112);
    vec3 tint=waterTint(x);
    vec3 c=tint*foam*(.097*s.full+.427*tail+.27*trail)*(.48+froth);
    c+=mix(ruby,sun,.37+.62*n.x)*fire*(.19*tail+.55*trail+.038*s.high);
    c+=white*(.067+.97*froth)*foam*(.51*pulse+.72*head);
    c+=mix(tint,white,.59)*dLobe(h2*39.)*pulse*smoothstep(.58,.887,.49*f.g+.51*beads.r);
    c+=sun*striae*(.51*pulse+.37*trail);
    c+=sun*dLobe(h2*22.)*(.081*trail+.123*head)*(.42+a.x);
    if(s.high>.5)c+=white*trail*motes(vec2(arc*38.,adv*37.),1.81,.52,t*2.31)*dLobe(h2*29.);
    float reveal=smoothstep(arrival-.097,arrival+.02,t);
    return c*reveal*(.64+.36*s.full)*mix(.80,1.19,flank)*dFall(.042,.09,abs(arc));
  }
`,d=`  vec3 wake(vec2 p,Spell s,Bore b0){
    float t=s.t,x=p.x,y=p.y;
    float start=b0.contact+.079+b0.flight;
    if(t<start-.11)return vec3(0.);
    float z=max(.0,b0.base-y);
    float depth=log(1.+11.2*z);
    float width=.045+z*1.16;
    float u=x*uAspect/(width*(.67+.212*s.full+.118*s.high));
    float delay=uB==0.?(.272+.157*s.full)*depth:.0;
    float advance=beat(s,start+delay,.123,.833);
    float speed=.235*t+.041*sin(1.74*t)+.734*smoothstep(start-.112,start+.685,t);
    float v=depth-speed+min(.0,b0.base-y)*6.;
    vec4 wave=dTap(vec2(1.82*u,v*3.62));
    vec4 a=dTap(vec2(4.67*u+.38*wave.g,v*6.27)+wave.xz*.86);
    float wobble=.073*(a.g-.5)+.136*(wave.r-.5);
    float b=u+wobble;
    vec4 n=dTap(vec2(b*16.,v*9.)+.643*a.wz);
    vec4 f=dTap(vec2(b*42.,v*15.)+n.zx*1.467);
    vec4 g=dTap(vec2(b*89.,v*46.)+2.13*f.xy);
    float ripple=smoothstep(.426,.876,.34*n.z+.34*f.y+.32*g.x);
    float flank=abs(b);
    float path=dLobe(2.4*b);
    float crest=dLobe((flank-.69+.19*(a.x-.5))*6.73);
    float slip=.046+.81*ripple+.67*dLobe((n.r-.65)*8.23)*g.x;
    float strength=.34*s.full+.21*s.high+(.55+.18*s.full)*advance;
    vec3 c=waterTint(x)*(.116+.154*wave.y+.31*slip)*(.114+.64*crest);
    c+=mix(waterTint(x),white,.61)*crest*slip*(.61+.37*advance);
    c+=mix(ruby,sun,ripple)*dLobe((flank-.455)*16.)*slip*(.49+.74*advance);
    c+=sun*path*(.083+.56*slip+.31*a.y);
    c+=white*path*path*(.65*slip+.061)*(.37+.91*advance);
    c+=sun*dLobe(b*3.)*smoothstep(.62,.87,.67*f.x+.33*g.g);
    float spray=motes(vec2(u*9.,v*11.),2.38,.73,t*3.);
    c+=mix(sun,white,.71)*spray*(.441+1.26*advance);
    if(s.high>.5){
      float wash=beat(s,start+.087+delay+.072*flank,.163,1.24);
      float roll=dLobe((flank-1.146+.32*(wave.y-.5)-.18*wash)*5.7);
      c+=(waterTint(x)*.71+white*ripple)*roll*(.38+1.57*wash)*(.32+f.w);
      float rush=motes(vec2(u*4.7+1.6,v*4.6),3.15,.66,4.6*t);
      c+=mix(ruby,white,wave.g)*rush*(.76+1.43*advance);
    }
    float front=beat(s,start+delay+.046*min(2.,flank)+.057*(a.z-.5),.081,.175);
    c=(c*strength+white*front*dLobe(.93*b)*(.16+.97*ripple))*dFall(b0.base-.017,b0.base+.019,y);
    c+=sun*advance*dLobe(33.*(b0.base-y))*dLobe(10.*x)*(.55+.45*wave.r);
    return c*smoothstep(start+delay-.11,start+delay+.032,t)*dFall(b0.base,b0.base+.041,y)*smoothstep(.0,.145,y);
  }
`,h=`  vec3 renderScene(vec2 uv){
    Spell s=readSpell(4.87);
    vec2 p=vec2(uv.x-.5,uv.y);
    vec3 c=vec3(.009,.014,.026);
    Bore b=collide(s);
    if(p.y>.664)c+=sky(p,s,b)*smoothstep(.664,.81,p.y);
    if(p.y>.097&&p.y<.99&&(abs(p.x)>.231||p.y<.33||p.y>.715))c+=channel(p,s,b);
    if(p.y<b.base+.043)c+=wake(p,s,b);
    if(uCut>.5 && p.y<b.base+.043){
      float pull=beat(s,b.contact+b.flight+.32,.2,.74);
      float shadow=dSpot(vec2((p.x-.12)*4.6,(p.y-b.base+.084)*14.));
      c*=1.-shadow*(.29+.6*pull);
    }
    return c;
  }
`,e={medium:s,waterPalette:l,contact:c,incomingSheets:r,liftCrown:i,reflectedSpray:n,leeSky:f,deflectedChannel:b,downstreamWake:d,composeImpact:h};function p(a={}){return Object.keys(e).map(t=>a[t]??e[t]).join("")}const g=p();export{g as confluence};
