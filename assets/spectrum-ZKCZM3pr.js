var X=Object.defineProperty;var Y=(s,n,t)=>n in s?X(s,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[n]=t;var W=(s,n,t)=>Y(s,typeof n!="symbol"?n+"":n,t);import{F as _}from"./field-DgzJDEfv.js";import{p as T}from"./clock-psd10G6V.js";import{f as $}from"./heat-D0didjbR.js";import{d as Q,D as Z,M as ee,m as te,B as ae,F as oe}from"./three-BEmFrNu2.js";import{c as le}from"./stage-ZeIMR09y.js";import"./Museum-B1lW1XHf.js";import"./index-CD9dpojG.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-B4KUif6o.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BUEoT00h.js";import"./ProofRedraw-DtKgzPQi.js";import"./spark-CUIfvYfU.js";import"./leaf-D_eMu1H4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./ink-CA2BgJmN.js";const se=`
  ${T}
`,ie=`  const vec3 sun=vec3(1.31,.875,.402);
  const vec3 white=vec3(1.18,1.09,.849);
  const vec3 ruby=vec3(1.1,.159,.025);
  const vec3 blue=vec3(.048,.473,1.01);
  const vec3 jade=vec3(.08,.631,.296);
  vec3 waterTint(float x){
    return mix(blue,uCut>.5?vec3(.32,.079,.464):jade,smoothstep(-.053,.053,x));
  }
`,re=`  // One collision launches both arms. Travel is measured along the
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
`,ce=`  // Distance is unsigned. Each incoming sheet loses its horizontal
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
`,ne=`  // Pressure curls the incoming sheets upwards. A short, bright foot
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
`,fe=`  // A reflected pressure front runs back up the original blue and green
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
`,de=`  vec3 sky(vec2 p,Spell s,Bore b){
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
`,he=`  // Fold the path at its midpoint. Coordinate 0 is the impact, 1 is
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
`,pe=`  vec3 wake(vec2 p,Spell s,Bore b0){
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
`,ve=`  vec3 renderScene(vec2 uv){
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
`,J={medium:se,waterPalette:ie,contact:re,incomingSheets:ce,liftCrown:ne,reflectedSpray:fe,leeSky:de,deflectedChannel:he,downstreamWake:pe,composeImpact:ve};function me(s={}){return Object.keys(J).map(n=>s[n]??J[n]).join("")}const j=`
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  vec4 clouds(vec2 p,float t){
    mat2 r=mat2(1.71,1.25,-1.25,1.71);
    vec4 a=dTap(p)-.5;
    vec4 b=dTap(r*p+1.46*a.xw+t*.047)-.5;
    vec2 q=r*r*p;
    vec4 d=dTap(q+1.67*b.zx-t*.046)-.5;
    vec4 f=dTap(r*q+d.rg*1.58)-.5;
    vec4 g=dTap(r*r*q+f.xy*1.26)-.5;
    return .5*a+.26*b+.137*d+.069*f+.034*g;
  }
  // Cell-local stars with finite halos. One energy arrival per star.
  vec3 lights(vec2 p,float cells,float t,float size,float key){
    vec2 f=p*cells+key;
    vec4 rnd=texture2D(uNoise,(floor(f)+.5)/256.);
    vec2 q=fract(f)-.5-.59*(rnd.xy-.5);
    float w=(.008+.037*rnd.w*rnd.w)*size;
    float r=length(q)/w;
    float s=dLobe(r)+.235*dLobe(.426*r)+.046*dLobe(.21*r);
    float boost=smoothstep(.812,.988,rnd.w);
    vec2 hair=abs(q)/w;
    float glow=(dLobe(2.52*hair.x)*dLobe(hair.y*.21)+dLobe(2.52*hair.y)*dLobe(hair.x*.21));
    vec3 c=mix(vec3(.468,.723,1.),vec3(1.16,.81,.463),rnd.b);
    float shimmer=.79+.21*sin(t*(.68+1.12*rnd.r)+6.28*rnd.g);
    return c*(s+glow*boost*.52)*shimmer*dFall(.163,.205,length(q));
  }
`,ue=j+`
  vec3 diffuse(vec2 p,Spell s,Bore b){
    float t=s.t;
    float h=b.top-p.y;
    float depth=max(.0,h);
    float x=p.x;
    float phase=.21*t;
    vec2 field=vec2(x,p.y);
    vec2 q=field-vec2(.0,b.top);
    float r=length(q);
    float age=t-b.contact;
    float full=s.full,high=s.high;
    float time=.091+(.967+.64*full)*r;
    float flash=beat(s,b.contact+time,.18,.608);
    float on=smoothstep(time-.16,time+.37,age);
    float after=smoothstep(time+.09,time+.79,age);
    vec4 form=clouds(vec2(5.*x,4.4*p.y)+vec2(13.2+phase*.14,.088*t),t);
    vec4 gas=clouds(vec2(10.*x,12.*p.y)+form.rb*2.04+vec2(7.,-.047*t),t);
    float mottled=sat(.43+form.z*1.36+gas.g*.85);
    // Fan seen in perspective from beneath the collision.
    float a=x/(.119+depth);
    vec4 da=dTap(vec2(13.72*a,.12*t+18.));
    vec4 db=dTap(vec2(47.2*a+.92*da.g,4.*depth-.157*t));
    float shafts=pow(.57*da.y+.43*db.r,3.)*smoothstep(-.003,.16,h);
    vec3 side=mix(blue,jade,smoothstep(-.16,.21,x+.14*form.z));
    vec3 c=vec3(.008,.012,.044)+vec3(.026,.036,.065)*mottled;
    float width=dLobe(a*.85);
    float wash=(.082*on+.49*flash)*width*(1.-.58*depth);
    c+=mix(side,white,.7)*wash*(.47+1.48*shafts);
    c+=sun*flash*(.76+form.y)*(.082+1.19*shafts)*width;
    // Tilted galaxy lit from its outer limbs to its central ridge.
    float far=.121+.17*x+.047*sin(x*8.+.18*sin(phase));
    float lane=p.y-far-.198*x*x-.037*gas.b;
    float ridge=lane+.068*form.b+.044*gas.x;
    float disc=dLobe(ridge*8.3);
    float dense=dLobe(ridge*31.);
    float mist=dLobe((lane+.071*form.r)*4.2);
    float donor=dLobe((abs(x)-.216-.081*form.x)*13.)*dLobe((p.y-.48)*3.1);
    float blaze=beat(s,b.contact+time+.128+.182*abs(x),.31,.92);
    float gate=(.62+.22*full+.16*high)*(.64*on+.36*after+.69*blaze);
    vec3 veil=mix(vec3(.067,.143,.379),vec3(.245,.126,.34),sat(.28+.76*mottled+form.y));
    float cloudsLit=sat(.38+form.g*1.6+.84*gas.y);
    c+=(veil*mist+side*.51*donor+side*.24*disc)*cloudsLit*(.044+.81*gate);
    vec4 dust=clouds(field*32.+form.xz*2.+gas.gb*3.7,t);
    float soot=sat(.17+1.22*gas.g+1.33*form.z+.82*dust.x);
    c*=1.-.898*disc*soot;
    float web=dLobe((gas.g+form.r*.541)*15.)*.146;
    c+=mix(white,side,.48)*disc*(.047+web*.68+.14*cloudsLit)*gate;
    c+=mix(sun,white,mottled)*(.029+.281*cloudsLit)*dense*gate*max(.0,.48+gas.x+form.z+.82*dust.r);
    // Hot hydrogen in the receiving galaxy. Light travels through
    // the same dust lanes as the existing transmitted blue and gold.
    vec3 carmine=vec3(1.05,.068,.079);
    vec3 cherry=vec3(.521,.026,.083);
    float front=beat(s,b.contact+time+.19+.10*abs(x),.236,.87);
    float glow=(.31+.41*full+.24*high)*(.69*after+.47*front+.25*blaze);
    float fold=ridge+.027+.05*form.r+.037*dust.y;
    float filaments=gas.y+.49*form.w+.47*dust.b;
    float turbulence=.62+.82*filaments;
    float veilRed=dLobe(fold*13.)*(.56+.75*cloudsLit);
    float thread=dLobe((fold+.009*filaments)*56.)*max(.03,turbulence);
    float burst=dLobe((filaments-.098)*16.)*dLobe(fold*26.);
    float shade=1.-.89*soot;
    c*=1.-vec3(.16,.55,.72)*sat(veilRed*1.24)*after;
    c+=(cherry*veilRed*.735+carmine*(.65*thread+.284*burst))*shade*glow;
    c+=sun*.25*thread*burst*glow;
    vec2 stars=field+vec2(-.0018*t,.00136*t);
    float shine=(.044+.69*on+.86*flash+.456*blaze)*(.34+disc+donor*.55);
    c+=lights(stars,41.,t,.84,71.)*shine*.53;
    if(full>.0)c+=lights(stars*1.17,76.,t,1.16,29.)*shine*(.119+.43*disc);
    // Individual suns inherit the front and relay it to the far field.
    for(int i=0;i<7;i++){
      if(i>=2&&full<.5)break;
      if(i>=4&&high<.5)break;
      float j=float(i);
      vec2 point=vec2(.163,.176);
      if(i==1)point=vec2(-.128,.071);
      if(i==2)point=vec2(-.205,.613);
      if(i==3)point=vec2(.207,.432);
      if(i==4)point=vec2(-.219,.351);
      if(i==5)point=vec2(.036,.138);
      if(i==6)point=vec2(.216,.69);
      point.x*=uAspect/.46;
      point+=vec2(.006*sin(.31*t+j),.004*sin(.41*t+3.*j));
      vec2 v=field-point;
      if(dot(v,v)>.018)continue;
      float birth=b.contact+.081+(.967+.64*full)*length(point-vec2(.0,b.top));
      float light=beat(s,birth,.108,.516);
      float lit=smoothstep(birth-.03,birth+.08,t);
      float pulse=light+.26*lit*(.83+.17*sin(j*3.+1.32*t));
      float radius=length(v);
      float l=dLobe(radius*281.)+.52*dLobe(radius*98.)+.216*dLobe(radius*34.);
      float hair=dSpot(v*vec2(32.,922.))+.85*dSpot(v*vec2(904.,36.));
      vec3 ember=mix(sun,vec3(.396,.896,1.3),mod(j,2.));
      if(i==4||i==1)ember=vec3(1.32,.213,.095);
      c+=ember*pulse*(2.17*l+.76*hair);
    }
    return c;
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(4.87);
    Bore b=collide(s);
    vec2 p=vec2(uv.x-.5,uv.y);
    vec3 c=diffuse(vec2(p.x*uAspect,p.y),s,b);
    if(p.y>.637)c+=sky(p,s,b)*smoothstep(.637,.805,p.y);
    return c;
  }
`,O=me({deflectedChannel:"",downstreamWake:"",composeImpact:ue}),be=T+j+`
  const vec3 frost=vec3(.353,.739,1.11);
  const vec3 fire=vec3(1.29,.206,.086);
  const vec3 glass=vec3(.344,.153,.699);
  const vec3 white=vec3(1.16,1.14,1.28);
  float cross2(vec2 a,vec2 b){return a.x*b.y-a.y*b.x;}
  vec3 rimTone(float n){
    return mix(frost,vec3(1.23,.325,.254),smoothstep(-.4,.74,n));
  }
  vec2 projectPoint(vec3 v){return v.xy/(1.-.14*v.z);}
  // Separate the eight faces, fold them in depth, lock the shared
  // equator and let the newly cut faces turn past the light.
  vec3 jewel(vec3 bg,vec2 p,float t,float k,float closure,float flash,float full){
    vec2 q=vec2(p.x,p.y-.881-.004*sin(.87*t))/.076;
    if(abs(q.y)>1.72||abs(q.x)>2.45)return bg;
    float yaw=.43+.376*t+.67*(1.-closure);
    float pitch=.167*sin(t*.74)+.174*(1.-closure);
    float nearest=-5.;
    vec3 normal=vec3(.0);
    vec3 weights=vec3(.0);
    float line=9.,mask=.0;
    for(int i=0;i<4;i++){
      float a=yaw+float(i)*1.570796;
      vec3 l=vec3(cos(a),.0,sin(a));
      vec3 r=vec3(-sin(a),.0,cos(a));
      for(int j=0;j<2;j++){
        float signY=j==0?1.:-1.;
        vec3 v0=l,v1=r;
        vec3 apex=vec3(.0,signY,.0);
        vec3 middle=(l+r)*.5;
        vec3 offset=middle*(1.-closure)*.62;
        offset.y+=signY*(1.-closure)*.173;
        // Rigid rotation about the shared edge v0 -> v1.
        vec3 axis=normalize(r-l);
        vec3 u=apex-middle;
        float hinge=-signY*(1.-closure)*1.63;
        apex=middle+u*cos(hinge)+cross(axis,u)*sin(hinge);
        v0+=offset;v1+=offset;apex+=offset;
        v0.yz=rot(pitch)*v0.yz;v1.yz=rot(pitch)*v1.yz;apex.yz=rot(pitch)*apex.yz;
        vec2 A=projectPoint(v0),B=projectPoint(v1),C=projectPoint(apex);
        float area=cross2(B-A,C-A);
        if(abs(area)<.001)continue;
        vec3 bc=vec3(cross2(B-q,C-q),cross2(C-q,A-q),cross2(A-q,B-q))/area;
        vec3 dist=bc*abs(area)/max(vec3(.03),vec3(length(B-C),length(C-A),length(A-B)));
        float edge=min(dist.x,min(dist.y,dist.z));
        float z=dot(bc,vec3(v0.z,v1.z,apex.z));
        if(edge<.0||z<=nearest)continue;
        nearest=z;weights=bc;
        normal=normalize(cross(v1-v0,apex-v0));
        if(normal.z<.0)normal=-normal;
        line=edge;
        mask=1.;
      }
    }
    if(nearest< -4.)return bg;
    vec2 ref=q+normal.xy*.88;
    vec4 n=inkCloud(ref*4.2+k);
    float tint=normal.x+.71*normal.y;
    vec3 col=rimTone(tint);
    float d=dot(normal,normalize(vec3(-.68,.57,.422)));
    float grazing=pow(1.-abs(normal.z),2.);
    float sheen=dLobe((d-.794)*13.);
    float grain=weights.z+.106*weights.x;
    float planes=dLobe((grain-.34)*12.)+.34*dLobe((grain-.471)*68.);
    vec3 cut=mix(glass*.15,col,.16+.29*d+.19*sheen);
    vec4 whorl=clouds(ref*5.+n.zw*2.7,t);
    float streak=dot(ref,vec2(.56,.94))-.08+.44*whorl.y;
    float fold=dLobe((streak+.132)*6.34);
    cut*=.12+1.1*n.g*n.g+.24*planes+.41*grazing;
    cut+=col*(.094+.78*fold)*max(.0,.45+.84*whorl.r+.82*whorl.z);
    cut+=lights(ref,9.,t,.84,8.)*(.17+.49*fold);
    float edge=dLobe(line*54.);
    float echo=dLobe((line-.055)*92.);
    cut+=col*(.46*edge+.13*echo*full+.18*dLobe(line*16.));
    cut+=white*(.23*sheen+.43*edge+.22*flash*dLobe(line*9.));
    cut+=mix(frost,fire,n.x)*.52*dLobe(line*4.)*grazing;
    return mix(bg,cut,mask);
  }
  vec3 galaxy(vec2 p,float t,float side){
    vec2 v=rot(.423)*(p-vec2(-.064,.142));
    vec4 gas=clouds(vec2(4.6*v.x+.018*t,8.6*v.y-.031*t),t);
    vec4 sub=clouds(v*22.+1.97*gas.wz,t);
    float plane=v.y+.127*gas.z+.046*sub.x;
    float mist=dLobe(plane*5.42);
    float ridge=dLobe(plane*16.);
    float dust=dLobe((plane+.022*sub.g)*68.);
    float density=sat(.354+1.27*gas.g+sub.x);
    float veil=sat(.18+1.54*gas.r+.79*sub.z);
    float stain=dLobe((v.y-.123)*1.74);
    vec3 tint=mix(vec3(.096,.243,.529),vec3(.603,.094,.168),smoothstep(-.22,.22,v.x*side+.096*gas.g));
    vec3 c=vec3(.006,.008,.031)+glass*.083*stain;
    c+=tint*(.19+.83*density)*mist;
    c+=mix(tint,white,.49)*ridge*(.115+.43*density);
    c+=mix(fire,frost,density)*dust*.21;
    c*=1.-veil*mist*.852;
    c+=lights(p,32.,t,.98,13.)*(.46+.47*mist);
    c+=lights(p,72.,t,.88,8.)*(.11+.54*ridge);
    return c;
  }
  // Two sweeping cuts pivot on the equator of the crystal. The
  // leading points travel by arc length. Each plane keeps a rigid
  // reflection of the same star field even as its edge is being drawn.
  vec3 cutLight(float d,float arc,float travel,float offset,float fade,
                vec3 hue,float side,float full,float high,float t){
    float age=travel-arc;
    float follow=mod(t+1.25,6.32)-1.25-.21*side-.75*arc;
    float wake=dLobe(follow*7.31)*smoothstep(4.16,5.25,t)*smoothstep(.0,.26,arc);
    float head=dLobe(age*15.);
    float body=smoothstep(-.04,.085,age);
    float tail=dLobe((age-.075)*2.86);
    float rise=.24+.53*full+.23*high;
    float sheen=.14+.86*dLobe((sin(2.4*arc-.57*t+side*.28))*2.48);
    float line=dLobe(d*867.);
    float width=.39+.61*sat(sin(clamp(arc,0.,1.4)*2.24));
    float profile=dLobe(d*239.)+.38*dLobe(d*68.)+.116*dLobe(d*21.);
    float second=dLobe((d-offset)*681.)+.24*dLobe((d-offset)*163.);
    float ridge=smoothstep(-.002,.002,d)*dFall(offset-.001,offset+.001,d);
    float bend=sat(d/max(.0001,offset));
    float edge=.22+.56*sheen+.36*tail;
    vec3 glow=hue*(profile*(.35+.53*tail+.34*sheen)+.42*second*high*edge);
    glow+=white*line*(.56+.73*tail+.57*sheen);
    glow+=mix(hue,glass,bend)*ridge*(.36-.26*bend)*edge;
    glow*=body*rise*fade*width;
    glow+=hue*head*dLobe(d*43.)*.53+white*dLobe(age*74.)*dLobe(d*174.)*1.62;
    glow+=hue*high*wake*(.48*dLobe(d*103.)+.21*second);
    return glow;
  }
  vec3 strata(vec3 sky,vec2 p,float t,float lock,float flare,float full,float high){
    vec2 q=p-vec2(.0,.881);
    float turn=.5+.5*sin(t*.56-.43);
    float drift=.5+.5*cos(t*.58+.72);
    vec2 pivot=vec2(.107+.106*turn+.049*(1.-lock),-.362-.014*turn);
    vec2 axis=vec2(-.026-.089*drift,-.396+.052*(1.-lock));
    vec2 a=q-pivot;
    vec2 b=q-axis;
    float ra=length(pivot),rb=length(axis);
    float da=length(a)-ra;
    float db=length(b)-rb;
    float ca=atan(cross2(-pivot,a),dot(-pivot,a)+.0000001);
    float cb=atan(cross2(b,-axis),dot(-axis,b)+.0000001);
    float arc=mod(ca+1.346,6.283185)-1.346;
    float run=mod(cb+1.346,6.283185)-1.346;
    // The wrap is on the unreachable continuation of each arc.
    float wa=arc*ra,wb=run*rb;
    float key=.18+.82*smoothstep(.21,1.56,t);
    float start=1.97*key-.584;
    float end=-.322+2.06*smoothstep(.356,1.894,t);
    float alpha=smoothstep(.0,.27,t);
    float beta=smoothstep(.19,.524,t);
    float first=smoothstep(-.041,.052,start-wa)*alpha;
    float last=smoothstep(-.041,.052,end-wb)*beta;
    float margin=.019+.017*sin(2.58*wa+.349*t);
    float gap=.016+.013*cos(2.86*wb-.45*t);
    float v=smoothstep(-.0016,.0016,da)*first;
    float w=smoothstep(-.0016,.0016,db)*last;
    vec3 c=sky;
    if(max(v,w)>.0){
      // An oblique bevel splits into a second plane at the crossing.
      float corner=(p.y-.129)+.49*p.x+.026*sin(t*.54);
      float hinge=step(.0,corner);
      vec2 plane=rot(.486+.412*hinge+.057*sin(.38*t))*vec2(-p.x,p.y-.22);
      vec2 flip=rot(-.592-.129*turn)*vec2(p.x,.338-p.y);
      vec2 image=mix(plane,flip,step(.0,db));
      float second=v*w;
      image.y+=.116+.072*step(.0,da)*step(.0,db);
      vec3 mirror=galaxy(image,t,-1.);
      float light=dLobe(da*18.)+.79*dLobe(db*22.);
      vec3 tint=mix(frost,fire,w);
      vec3 crystal=mirror*(.52+.39*hinge-.27*second);
      crystal+=tint*(.049+.071*light+.049*hinge);
      crystal+=frost*high*v*(1.-w)*(.34*dLobe(corner*527.)+.095*dLobe(corner*98.));
      c=mix(c,crystal,max(v,w)*(.67+.29*full));
    }
    float energy=(.55+.45*lock+.41*flare);
    float mid=1.-.83*dLobe((p.y-.52)*4.56);
    float base=(.23+.77*mid)*energy;
    vec3 cold=cutLight(da,wa,start,margin,base,frost,-1.,full,high,t);
    vec3 hot=cutLight(db,wb,end,gap,base,fire,1.,full,high,t);
    c+=cold*alpha*(1.-.6*w)+hot*beta*(1.-.48*v);
    return c;
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(6.32);
    float t=s.t*(s.full>.0?1.:1.58);
    float close=smoothstep(.118,1.528,t);
    float slow=.5+.5*cos(1.29*t);
    float phase=mod(t,6.32);
    float reopen=smoothstep(4.14,5.2,phase)*dFall(5.28,6.22,phase);
    float fold=close*(1.-.4*reopen);
    float strike=smoothstep(1.05,1.44,t)*dFall(1.5,2.24,t);
    float pulse=strike+.52*smoothstep(5.84,6.16,phase)*dFall(6.17,6.32,phase);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=p-vec2(.0,.881);
    vec2 field=vec2(p.x*.46/uAspect,p.y);
    vec3 hue=rimTone(p.x*4.5);
    vec3 c=galaxy(field,t,1.);
    c=strata(c,field,t,fold,pulse,s.full,s.high);
    float aura=dSpot(q*vec2(6.,8.41));
    c+=mix(glass,hue,.55)*aura*(.31+.42*pulse+.12*slow);
    c+=white*.72*pulse*dSpot(q*vec2(7.,314.));
    c=jewel(c,p,t,4.41,fold,pulse,s.full);
    c+=white*dSpot(q*vec2(19.,25.))*pulse*.233;
    return c*(.63+.24*s.full+.13*s.high);
  }
`,U=`
  const float crest=.235;
  const float contactTime=1.36+.052+(.871-crest)/1.023;
  float planetRadius(float dt){
    return clamp(.618*uAspect,.247,.338)*(.92+.08*smoothstep(-contactTime,.0,dt));
  }
  float compression(float dt){
    return smoothstep(.0,.136,dt)*(1.-smoothstep(.14,.91,dt));
  }
  vec2 planetCenter(float dt){
    float bump=compression(dt);
    float y=crest-clamp(.618*uAspect,.247,.338)-.009*bump;
    // The near side shears away first. Only the exposed core and the
    // free debris enter the well. Never translate the intact silhouette.
    return vec2(.007*bump,mix(y,.131,smoothstep(.565,1.61,dt)));
  }
  vec2 flattening(float dt){
    float bump=compression(dt);
    return vec2(1.-.017*bump,1.+.024*bump);
  }
`,ge=`
  vec2 foregroundWell(float t){
    return vec2(.0,-.37+nearShift(4.38));
  }

  // A launch time, transverse location and a slowly changing depth
  // follow one strand, from the distant rim right around the near limb.
  float flight(float h){
    return 2.36*(sqrt(.078+max(.0,h))-.279285)+min(.0,h)*4.225;
  }
  vec4 streamLight(vec2 p,vec2 eye,float t){
    float h=.37-p.y;
    float scale=clamp(uAspect/.462,.81,1.18);
    float lift=smoothstep(6.41,7.79,t);
    float fan=smoothstep(-.035,.215,h);
    float curve=smoothstep(.355,.599,h);
    float path=(-.14-.019*sin(10.2*h-.27))*fan*scale;
    float width=mix(.098+.055*lift,.074,smoothstep(.133,.527,h))*scale;
    float side=(p.x-path)/width;
    float lag=flight(h);
    float action=0.;
    float orbit=1.;
    float travel=h;
    float visible=1.;
    float intensity=1.;
    if(curve>.0){
      vec2 plane=diskPlane(eye);
      orbit=length(plane);
      // Increase the angle from the rear-left entry to the lower lip
      // and on to the right, unwrapping away from the visible join.
      float a=atan(-plane.x,plane.y+.00001);
      if(a<.0&&h>.548)a+=6.2831853;
      float theta=max(.12,a);
      float turn=smoothstep(.41,1.84,theta);
      float outer=1.30*exp(-3.85*(theta-.285));
      float ring=1.302-.066*turn+.192*smoothstep(1.71,3.43,theta)-.36*smoothstep(3.46,5.09,theta);
      float sink=smoothstep(9.54,11.64,t)*smoothstep(2.84,4.40,theta);
      float aim=ring+outer-.155*sink;
      float grad=3.85*outer/aim;
      // Use distance normal to the spiral. Energy is compressed by the
      // projection itself as it comes around the left edge.
      float lane=(aim-orbit)*inversesqrt(1.+grad*grad)/mix(.50,.334,turn);
      lane+=.171*smoothstep(1.82,2.69,theta)-.11*sink;
      float ripple=clamp(orbit-aim,-.58,.58);
      float shear=(.11+.48*turn)*ripple;
      float arcTime=1.221+.406*(theta-.47)+shear;
      side=mix(side,lane,curve);
      lag=mix(lag,arcTime,curve);
      action=curve*turn;
      travel=mix(h,.452+.21*(theta-.47),curve);
      float entry=dFall(-.31,-.041,eye.x);
      visible=mix(1.,dFall(4.72,5.78,theta)*smoothstep(.045,.273,a),curve);
      visible*=mix(1.,entry,smoothstep(.372,.518,h)*dFall(.58,.66,h));
      float rim=length(eye);
      visible*=diskCoverage(rim-1.,plane);
      visible*=mix(1.,smoothstep(.706,1.021,orbit),curve);
      intensity=mix(1.,.82+.32*turn,curve)*(1.-.31*sink);
    }
    if(visible<.001||abs(side)>3.||t-lag<5.65||t-lag>9.73)return vec4(.0);
    float age=t-lag-mix(.131,.031,action)*side;
    // Advect both colour and fine streaks with the same parcel.
    float fold=side+.146*sin(5.82*travel+2.06*age);
    vec2 v=vec2(p.x,-h+.18*p.x);
    float r=length(v*vec2(.76,1.26));
    float R=.052+.062*lift;
    float unwind=dFall(.017,.219,h);
    vec2 disc=rot(-.67*lift-.054/(.073+r))*v;
    vec2 flow=vec2(fold*2.27,(age-8.01)*4.11);
    vec2 uv=mix(flow,disc*17.3+vec2(.0,1.05*(t-7.6)),unwind);
    float narrow=smoothstep(.12,.58,length(fwidth(uv)));
    vec4 n=clouds(uv,t*.72);
    vec4 f=clouds(uv*2.22+1.68*n.zw+.42*travel,t*.72)*(1.-.75*narrow);
    vec4 strands=dTap(uv*vec2(12.,5.38)+5.37*f.xy+2.4*n.wz);
    float billow=.86*n.z+.48*f.w+.14*(strands.x-.5)*(1.-narrow);
    float sh=fold+.36*n.y+.18*f.z;
    float edge=(r-R)*14.07+.47*n.y+.21*f.z;
    float haze=dLobe(edge*1.06);
    float veil=dLobe(sh*1.18);
    float ridges=dLobe((sh+.29)*3.14)+.74*dLobe((sh-.37)*3.79);
    float volume=mix(.49*veil+.58*ridges,haze,unwind);
    float crease=mix(sh+.91*n.x+.28*f.y,edge,unwind)+.068*(strands.g-.5)*(1.-narrow);
    float fleck=dLobe(crease*6.76)*(1.-.88*narrow);
    float shell=dLobe(crease*2.61);
    float pulse=smoothstep(6.51,7.48,age+.21*n.y)*dFall(7.87,8.99,age+.22*f.y);
    float hot=sat(.284+billow+.21*shell+.24*fleck);
    float cold=smoothstep(-.48,.50,side+.64*n.x+.39*f.z+.29*sin(4.36*age+2.13*travel));
    vec3 red=mix(vec3(.571,.05,.035),vec3(1.47,.32,.125),hot);
    vec3 blue=mix(vec3(.042,.137,.62),vec3(.217,.712,1.53),hot);
    vec3 color=mix(red,blue,cold)+vec3(.63,.54,.69)*hot*hot*hot;
    color=mix(color,mix(vec3(1.19,.41,.183),vec3(.32,.75,1.12),cold),action*(.14+.18*hot));
    float glow=(.138+.72*hot+.29*shell+.24*fleck)*(.65+.61*hot);
    float density=smoothstep(6.41,7.13,t)*pulse*volume*dFall(1.75,2.87,abs(side))*visible;
    float occlude=sat(density*(1.08+.47*curve));
    return vec4(color*glow*density*(.797+.44*fan+.451*curve)*intensity,occlude);
  }
  vec3 mergeWells(vec3 sky,vec2 p,float t){
    float strip=smoothstep(6.41,8.46,t);
    float lose=smoothstep(7.46,8.86,t);
    // The shadow grows only after the leading gas has reached the disk.
    float feed=smoothstep(8.56,11.34,t);
    vec2 local=(p-foregroundWell(t))/(1.+.235*feed);
    vec3 c=remnant(sky,local,t-contactTime,1.,.0);
    if(t>13.14)return c;
    vec2 eye=rot(-.152)*local/nearRadius(t-contactTime,1.);
    vec4 gas=streamLight(p,eye,t);
    vec2 v=p-vec2(.0,.37);
    if(t<8.86&&length(v)<.356){
      float peel=strip*smoothstep(.034,.145,length(v));
      vec2 q=rot(-.18*strip)*v;
      q.y+=peel*(.046-.215*q.x);
      q.x*=1.-.36*peel;
      float size=1.-.73*lose;
      vec3 back=remnant(sky,q/size,t-.92,1.,1.);
      float rim=dFall(.039,.172,length(v));
      float clear=1.-smoothstep(.13,.93,lose);
      c=mix(c,back,clear*(1.-strip*.81*(1.-rim)));
      gas*=1.-clear*.96*dFall(.039*size,.056*size,length(v));
    }
    return c*(1.-gas.a*.83)+gas.rgb;
  }
`,K=`
  float nearShift(float dt){
    return -.029*smoothstep(2.26,4.38,dt);
  }
  float nearRadius(float dt,float high){
    float open=smoothstep(1.412,1.715,dt);
    float size=(.039+.005*high)*3.38;
    return open*mix(.0034,size,smoothstep(1.45,4.38,dt));
  }
`,xe=`
  vec3 condense(vec3 sky,vec2 p,float dt,float high){
    float alive=smoothstep(.862,1.29,dt)*dFall(1.65,2.54,dt);
    float r=length(p);
    if(alive<=.0||r>.267)return sky;
    float squeeze=smoothstep(.893,1.69,dt);
    float pinch=dLobe((dt-1.553)*5.1);
    vec2 v=rot(-.152)*p;
    v.y*=1.09+.34*squeeze;
    float rho=length(v);
    vec2 axis=v/max(.0003,rho);
    float edge=mix(.164,.012,squeeze);
    float width=.015+.35*edge;
    float angle=.74*dt+2.09*squeeze+1.39*log(.13+rho/(.058+edge));
    vec2 dir=rot(-angle)*axis;
    vec2 flow=dir*(.84+rho*5.74)+vec2(3.49,1.06);
    vec4 wisps=clouds(flow*2.41+vec2(.44,.61)*dt,dt*.72);
    vec4 flame=dTap(flow*9.14+wisps.wy*2.51-dt*.42);
    float thickness=sat(.348+wisps.x*1.05+.69*wisps.z+.62*flame.w);
    float stream=dir.y+.495*wisps.y+.14*(flame.x-.5);
    float front=(rho-edge)/width+.81*wisps.w+.43*(flame.w-.5);
    float mass=dLobe(front*.72);
    float arms=dLobe(stream*3.51)*(.29+.71*dLobe(front*.427));
    float fingers=dLobe((stream+.12*wisps.z)*12.9);
    float hot=dLobe(rho/(.017+.51*edge));
    vec3 jade=vec3(.071,.764,.394),honey=vec3(1.24,.866,.304);
    vec3 gas=mix(jade,honey,sat(.336+.45*dir.x+.26*squeeze+.51*wisps.x));
    float core=dLobe(r*98.)*pinch;
    float feed=mass*(.234+.36*arms)+arms*(.216+.58*fingers);
    float light=feed*thickness+.39*hot*(.54+.72*pinch);
    vec3 c=sky*(1.-.42*mass*squeeze);
    c+=gas*light*(.76+.24*high);
    c+=vec3(1.19,1.29,.924)*core;
    return mix(sky,c,alive*dFall(.182,.26,r));
  }
`,ye=K+xe+`
  // Single lens for the resident disk and the arriving material.
  // The far side bends up behind the shadow. The front is foreshortened.
  vec2 diskPlane(vec2 p){
    // Far rays follow the circular shadow almost concentrically. Near
    // rays flatten into the foreshortened disk. The projected height
    // has a continuous tangent through each shoulder, even at the limb.
    float y=p.y;
    float bend=sqrt(y*y+.149*p.x*p.x);
    return vec2(1.083*p.x,2.60*y-1.44*bend);
  }
  // Interpolate the two signed distances before testing visibility. At
  // the shoulders this keeps the occlusion edge curved as the flow crosses.
  float diskCoverage(float rim,vec2 plane){
    float depth=smoothstep(-.39,.45,-plane.y);
    float gap=mix(rim,.82*(length(plane)-1.028),depth);
    return smoothstep(-.021,.061,gap);
  }
  vec3 remnant(vec3 sky,vec2 o,float dt,float high,float upper){
    float born=smoothstep(1.23,2.18,dt);
    float R=(.039+.005*high)*(.205+.795*born);
    float intake=smoothstep(1.75,2.87,dt)*dFall(4.26,6.15,dt);
    float breath=.5+.5*sin(1.13*dt-.5);
    float energy=.65+.16*high+.44*intake+.078*breath;
    float reach=dFall(.174,.257,length(o));
    float weight=smoothstep(.0,.32,born)*reach;
    if(upper<.5){
      // Follow the actual centre revealed by the fragment cloud.
      o-=planetCenter(dt)-vec2(.0,.131);
      sky=condense(sky,o,dt,high);
      R=nearRadius(dt,high);
      weight=smoothstep(1.451,1.681,dt)*dFall(.305,.366,length(o));
      energy*=.663*smoothstep(1.489,2.347,dt);
    }
    if(weight<=.0)return sky;
    vec2 p=rot(mix(-.152,.246,upper))*o/R;
    float r=length(p),rim=r-1.;
    vec2 dir=p/max(.0001,r);
    float across=p.x;
    float aa=clamp(.67*fwidth(r),.016,.148);
    // The near rim follows the inclination of the infalling plates.
    float arch=.239+.608*dFall(.88,1.97,abs(across))*smoothstep(-.08,.45,p.y);
    vec2 plane=vec2(across,p.y/arch);
    float nearLens=(1.-upper)*high*smoothstep(2.43,4.37,dt);
    if(nearLens>.0)plane=mix(plane,diskPlane(p),nearLens);
    float crown=nearLens*smoothstep(-.07,.56,dir.y);
    float orbit=length(plane);
    vec2 axis=plane/max(.002,orbit);
    float lamp=sat(.52-.445*axis.x+.192*axis.y);
    // Cap differential winding during the long T3 hold.
    float phase=dt*.61+min(dt,5.31)*(1.56/(.53+orbit*.74)-.124)+1.8*upper;
    vec2 v=rot(-phase)*axis;
    float drift=orbit+(.093*v.x-.064*v.y+.06*sin(.84*dt))*(1.-.81*crown);
    vec4 n=clouds(v*2.05+vec2(.431,3.61)*drift,.351*dt);
    float streak=drift+(.102*n.x+.061*n.z)*(1.-.58*crown);
    vec4 f=dTap(vec2(2.75,9.7)*streak+v*4.64+2.27*n.zw+.52*dt);
    float thread=dLobe((n.g+.24*f.z-.138)*7.1);
    float density=sat(.56+1.2*n.x+.43*n.y+.61*(f.z-.5));
    float lite=(.44+.69*lamp)*energy;
    if(upper<.5)lite*=.79+.46*density;
    float bank=dLobe((streak-1.51)*2.14);
    float shroud=dLobe((streak-2.08)*.684);
    float strand=dLobe((streak-1.332)*8.41);
    // Let the highlights travel along the fold. Keep the near edge
    // locked to the shadow instead of moving its silhouette with noise.
    bank=mix(bank,dLobe((streak-1.416)*3.56),crown);
    strand=mix(strand,dLobe((streak-1.281)*13.38),crown);
    shroud*=1.-.51*crown;
    float filterWidth=smoothstep(.073,.24,fwidth(orbit));
    float dust=bank*(.36+.46*density+.28*thread)+strand*(.43+.72*density);
    dust+=shroud*(.079+.41*thread+.18*f.g)*(.31+.84*density);
    float broad=.793*dLobe((orbit-1.489)*2.09)+.209*shroud;
    dust=mix(dust,broad,filterWidth*.78);
    dust*=mix(1.,.87+.255*thread,crown);
    dust*=smoothstep(1.02,1.28,orbit)*dFall(3.84,5.8,orbit);
    vec3 jade=vec3(.027,.647,.315);
    vec3 gold=vec3(1.3,.913,.328);
    vec3 pearl=vec3(1.21,1.31,.922);
    vec3 bright=mix(jade,mix(gold,pearl,.55*strand),sat(.28+.77*lamp+.19*n.b));
    float side=smoothstep(-.84,.62,axis.x+.25*axis.y+.24*n.x);
    vec3 hot=mix(vec3(1.18,.122,.043),vec3(.05,.46,1.19),side);
    vec3 flame=mix(vec3(1.31,.605,.16),vec3(.31,.97,1.36),side);
    jade=mix(jade,hot,upper);
    bright=mix(bright,mix(hot,flame,.66*bank+.29*strand),upper);
    // Cool on the same hold as V332. Colour now travels from the far
    // corona along the projected stream, not on an unrelated phase.
    if(upper<.5&&high>.5){
      float cool=smoothstep(9.86,12.78,dt+contactTime);
      lite*=mix(1.,.592+.054*breath,cool);
    }
    vec3 band=mix(jade,bright,.26+.7*bank)*lite*dust;
    // Soft roll-off leaves texture in the lit lip of the near disk.
    if(upper<.5)band/=1.+.31*max(.0,max(band.r,band.g)-.55);
    band*=1.-.63*smoothstep(.54,1.83,p.y)*smoothstep(1.38,2.48,orbit);
    // Wrap a dim secondary image below the hole. Keep the shadow black.
    float edge=dLobe(rim/max(.028,aa));
    float haze=dLobe(rim*7.59);
    float lens=dLobe((rim-.083)*13.74)*smoothstep(.03,.47,-dir.y);
    vec3 air=mix(jade,gold,sat(.32-.44*dir.x+.22*dir.y));
    air=mix(air,hot,upper);
    vec3 c=sky*(.29+.71*smoothstep(.01,3.9,rim));
    c+=air*(.27*haze+.158*dLobe(rim*1.52))*lite;
    c=mix(vec3(.001,.002,.004),c,smoothstep(-aa,aa,rim));
    c+=bright*(.78*edge+.18*lens)*(.6+.36*dir.y)*lite;
    float cover=mix(smoothstep(-aa,aa,rim),1.,smoothstep(.0,.15,-p.y));
    c+=band*mix(cover,diskCoverage(rim,plane),nearLens);
    return mix(sky,c,weight);
  }
`,we=T+j+U+ye+ge+`
  const vec3 molten=vec3(1.16,.152,.032);
  const vec3 sunlit=vec3(1.32,.693,.218);
  const vec3 cobalt=vec3(.072,.401,1.21);
  const vec3 polar=vec3(.06,.808,.668);
  const vec3 spark=vec3(1.3,1.131,.876);
  const vec3 abyss=vec3(.004,.006,.021);
  const vec3 violet=vec3(.226,.114,.487);

  vec3 world(vec3 sky,vec2 q,float age,float side,float tier){
    float approach=sat(1.+age/1.36);
    float gap=.209*(1.-approach*(.62+.38*approach));
    float drift=smoothstep(.0,.22,age);
    float radius=(side<.0?.075:.061)*(.762+.238*approach);
    // Collision stops lateral travel. The compression front then eats
    // through the crust, starting at the point of contact.
    vec2 p=vec2(side*q.x-radius-gap+.016*drift,q.y);
    p.y-=side*.013*(1.-approach);
    float d=length(p);
    float dist=d-radius;
    if(dist>.105)return sky;
    vec2 n=p/radius;
    float z=sqrt(max(.0,1.-dot(n,n)));
    vec3 N=vec3(n,z);
    float key=sat(dot(N,vec3(-.858,.389,.337)));
    float heat=smoothstep(-.74,.02,age)+.62*smoothstep(.0,.169,age);
    float pressure=dLobe((age-.149)*6.);
    vec2 st=vec2(.934*n.x+.357*z,n.y);
    st=rot(side*.32+.13*age)*st;
    vec4 plate=clouds(st*2.3+vec2(4.61*side,.24*age),age);
    vec4 f=clouds(st*8.58+1.99*plate.xz+side*.16*age,age);
    float stone=plate.y+.57*f.w+.24*f.b;
    float fissure=dLobe(stone*32.)+.45*dLobe((plate.r+.4*f.g)*63.)*tier;
    float air=sat(.42+plate.r*1.38+.72*f.z);
    vec3 hue=side<.0?molten:cobalt;
    vec3 inner=side<.0?sunlit:polar;
    vec3 body=abyss+mix(hue,inner,air)*(.035+.53*key)*(.32+.85*air);
    body+=hue*(.097+.519*key)*fissure*(.68+air);
    body+=inner*pow(key,4.)*(.5+.43*heat)*(.43+air);
    body+=inner*fissure*pressure*1.21;
    float impact=length(q)-max(.0,age-.035)*.353;
    float breakUp=impact+.041*plate.x+.023*f.w;
    float keep=mix(1.,smoothstep(-.022,.011,breakUp),smoothstep(.0,.156,age));
    float wall=dist-(.002+.009*drift)*stone;
    float rim=dLobe(wall*595.)+.35*dLobe(wall*196.);
    float opacity=dFall(-.00085,.00086,wall)*keep;
    sky=mix(sky,body,opacity);
    sky+=(hue*.253*dLobe(wall*67.)+inner*.143*dLobe(wall*24.))*(.41+.85*key)*keep;
    sky+=mix(inner,spark,key*.61)*rim*(.17+.84*key+.44*pressure)*keep;
    sky+=inner*opacity*drift*dLobe(breakUp*77.)*(.96+stone);
    return sky;
  }

  // Only the background tears. The nearby planet receives the wave
  // independently, and stars stay on their respective sections of sky.
  vec3 brokenSky(vec2 q,float age,float t,float full,float high,float echo){
    float h=-q.y;
    float r=length(q);
    float elapsed=age-.069-r*.986;
    float stress=smoothstep(-.033,.214,elapsed);
    float shake=dLobe((elapsed-.143)*5.8);
    float cut=-.36*h-.32*max(.0,h-.18)+1.11*max(.0,h-.312)
      +.63*max(.0,h-.402)-.61*max(.0,h-.473)+.746*max(.0,h-.519)
      -1.986*max(.0,h-.594)+.55*max(.0,h-.851);
    float branch=.51*(h-.502)-.51*max(.0,h-.697)+.072;
    vec4 n=texture2D(uNoise,vec2(h*31.+.5,11.5)/256.);
    vec4 f=texture2D(uNoise,vec2(h*169.,47.5)/256.);
    float fault=q.x-cut+(.026*(n.x-.5)+.006*(f.z-.5))*smoothstep(.0,.18,h);
    float crack=q.x-branch+.021*(n.z-.5)+.007*(f.r-.5);
    float left=step(.0,fault);
    float right=step(.0,crack)*smoothstep(.547,.789,h)*high;
    float signX=left*2.-1.;
    float spread=stress*smoothstep(.0,.46,h)*(.76+.22*full+.13*echo)*dFall(.656,.766,h);
    float arc=(signX*.245-.386*right)*spread;
    vec2 panel=vec2(q.x,q.y+.71);
    panel=rot(arc)*panel-vec2(signX*.037,signX*.046-.08*right)*spread;
    panel.y-=.71;
    vec2 v=panel;
    v.y+=.274;
    vec4 a=clouds(v*4.74+vec2(.028*t,.04*t),t);
    vec4 b=clouds(v*14.68+1.92*a.xy,t);
    float mist=sat(.45+1.23*a.x+.79*b.y);
    float fold=v.x+.405*v.y+.13*a.b+.06*b.z;
    float plume=dLobe(fold*8.);
    vec3 cool=mix(cobalt,polar,sat(.42+.67*a.y+.45*b.w));
    vec3 c=abyss+(violet*.33+cool*.22)*mist*(.34+.92*plume);
    c+=lights(panel,28.,t,.99,55.)*.56;
    c+=molten*sat(.315+.83*b.x+.75*a.z)*dLobe((v.x+.172)*9.1)*.153;
    if(stress>.0&&h>.0){
      float taper=smoothstep(.0,.16,h);
      float opening=(.002+.006*h+.023*n.y+.003*f.w+.005*shake)*spread;
      float chip=.002+.017*f.z+.026*max(.0,n.g-.41);
      float sideWall=abs(fault)-(opening+chip*spread);
      float d=abs(fault)-opening;
      vec3 edgeColor=mix(molten,polar,smoothstep(-.028,.028,fault));
      float flash=dLobe((h-.509-.37*sin(.73*t))*8.6);
      float shine=(.53+.47*mist+.78*shake+.54*echo+.17*flash)*stress*taper*dFall(.602,.748,h);
      shine*=1.-.32*dLobe((h-.431)*8.1);
      float gap=dFall(-.002,.002,d);
      vec3 interior=abyss+.087*violet*mist;
      float scar=abs(fault+.042*n.z-.27*(h-.411));
      float fork=dLobe((scar-.014)*443.)*dLobe((h-.356)*12.);
      c+=mix(molten,sunlit,.49)*.34*fork*shine*high;
      float bevel=dFall(-.001,.001,sideWall);
      c=mix(c,interior+edgeColor*(.052+.284*f.r*f.r),bevel*spread);
      c+=edgeColor*shine*dLobe(706.*sideWall)*(.12+.28*f.y);
      c=mix(c,interior,gap*spread);
      shine*=.61+.54*f.y;
      c+=edgeColor*(.736*dLobe(d*493.)+.374*dLobe(d*119.)+.137*dLobe(d*31.))*shine;
      c+=spark*.43*dLobe(d*801.)*shine;
      c+=cool*(.47*dLobe(crack*492.)+.221*dLobe(crack*86.))*shine*smoothstep(.524,.672,h)*high;
    }
    float front=r-(age-.052)*1.023;
    float burst=smoothstep(.0,.21,age);
    vec3 hue=mix(molten,polar,smoothstep(-.12,.14,q.x));
    c+=(hue*.74+.163*spark)*(dLobe(front*49.)+.36*dLobe(front*12.))*burst*(.49+.62*mist);
    return c;
  }

  // A short flash drives the expanding shell. Slower folds are carried
  // around the impact, and remain visible as the glare subsides.
  vec3 eruption(vec2 q,float age,float t,float full,float high,float echo){
    float r=length(q);
    vec2 dir=q/max(r,.008);
    float wind=max(.0,age);
    float fire=smoothstep(.0,.083,age);
    float impulse=dLobe((age-.191)*4.26);
    float bloom=dLobe((age-.285)*2.64);
    float fade=smoothstep(.17,.747,age);
    float w=log(1.+2.53*wind);
    float twist=.66*w+.151*t-5.19*r;
    vec2 u=rot(twist)*q;
    float reach=.24+.76*smoothstep(.03,.692,age);
    vec2 flow=vec2(u.x,u.y*1.26)/reach;
    vec2 course=flow*14.76+rot(twist)*dir*.97;
    vec4 n=clouds(course+.133*w,t*.69);
    vec4 a=clouds(2.47*course+n.zw*1.89-.341*w,t);
    vec4 f=dTap(course*11.4+1.77*a.yx+3.87*r);
    float field=sat(.49+1.37*n.w+.677*a.x+.34*(f.z-.5));
    float rip=r+.043*n.g+.024*a.r;
    float front=.393*(1.-exp(-wind*1.636));
    float trail=dLobe((rip-front)*83.)+.383*dLobe((rip-front)*18.);
    float stripe=dLobe((n.r+.39*a.z)*23.)*(.41+.551*f.g);
    float remnants=.117+.014*sin(1.38*dir.x+.41*t)+.066*n.g+.024*a.r;
    float edge=length(flow)-remnants;
    float thin=dLobe(edge*69.);
    float dense=dLobe(edge*23.);
    float dust=sat(.45+.86*a.z+1.72*n.r+.334*(f.x-.5));
    float cloud=(.53*dLobe(edge*13.)+.32*thin+.34*stripe*dense)*field;
    float spin=(q.x+q.y*.47+.073*n.z+.039*a.g)/(.047+.59*r);
    float temp=smoothstep(-.71,.71,spin);
    vec3 tint=mix(molten,cobalt,temp);
    vec3 core=mix(sunlit,polar,temp);
    vec3 c=(tint*cloud*(.63+.31*full+.12*high+.49*echo)+core*thin*(.1+.35*field)*(.32+.68*stripe))*fade;
    c+=mix(tint,spark,.32)*fade*dense*(.196+.34*high*stripe)*dust;
    c+=mix(tint,core,.42)*trail*fire*bloom*(.353+.72*field+.56*stripe);
    c+=core*dLobe((rip-front+.025)*139.)*fire*bloom*field;
    // Ejecta stream radially while the blast front sweeps over them.
    vec4 ray=dTap(dir*29.+r*3.21);
    float cone=dLobe(dir.y*2.06)+.31;
    c+=core*ray.x*ray.x*(.48+.61*ray.y)*cone*impulse*fire*dLobe((r-front*.92)*11.);
    vec2 cut=rot(-.253-.114*sin(.48*t))*q;
    float path=cut.y-.014*sin(17.*cut.x)+.021*n.y+.012*a.b;
    float haze=dLobe(path*49.);
    float needle=dLobe(path*306.);
    float power=.23+.178*high+.52*echo+1.06*impulse;
    c+=(core*needle*.39+tint*.584*haze)*dLobe(6.2*cut.x)*power*fire;
    c+=mix(core,spark,.69)*(.95*impulse+.53*power)*fire*dLobe(r*(65.-31.*impulse));
    c+=core*.44*fire*dLobe(19.*r)*power;
    return c;
  }

  // Ejecta leave the two limbs, bend into orbit and fall behind
  // the shadow. All motion uses time since contact, including on seek.
  vec3 debris(vec3 sky,vec2 q,float age,float high){
    if(age<.094||age>5.13)return sky;
    for(int i=0;i<14;i++){
      if(i>=7&&high<.5)break;
      float j=float(i);
      vec4 seed=texture2D(uNoise,vec2(65.5+14.*j,123.5)/256.);
      float side=mod(j,2.)*2.-1.;
      float dt=age-.094-.159*seed.b;
      if(dt<.0)continue;
      float arc=side*(.09+.86*seed.x)+.61*j;
      vec2 dir=vec2(cos(arc),sin(arc));
      float drift=.079+seed.g*.174;
      float pull=sat((dt-.553-.78*seed.g)/(1.54+1.38*seed.y+.48*seed.w));
      if(pull>=1.)continue;
      float fall=pull*pull;
      vec2 pos=dir*(.054+drift*(1.-exp(-1.78*dt)))+vec2(side*.023,.0);
      pos+=vec2(-dir.y,dir.x)*.03*log(1.+1.93*dt);
      pos=rot(fall*(2.89+1.68*seed.r)+.21*dt)*pos;
      pos.y*=1.-.51*fall;
      pos*=1.-fall;
      float size=(.002+.012*seed.w*seed.w)*(1.-.87*fall);
      vec2 v=(q-pos)/size;
      if(dot(v,v)>5.12)continue;
      vec2 b=rot(arc+dt*(1.+seed.x*3.6)*side)*v;
      vec4 cracks=dTap(b*.91+j*1.16);
      float fold=max(abs(b.y+.14*b.x)*1.71,abs(b.x)*.87+.61*abs(b.y-.38*b.x));
      float dist=fold+.48*cracks.z+.17*cracks.y-1.2;
      float outline=dFall(-.17,.092,dist);
      vec3 hue=side>.0?polar:sunlit;
      float facet=.5+.5*cos(4.97*b.x+2.41*b.y+seed.z);
      float fire=.37+.63*dFall(.0,1.48,dt);
      vec3 rock=abyss+hue*fire*(.316*facet*cracks.r+.78*dLobe(dist*7.7)*sat(.41-dot(dir,v)*.69));
      float alive=smoothstep(.0,.14,dt)*dFall(.72,.982,pull);
      sky=mix(sky,rock,alive*outline);
    }
    return sky;
  }
  // Atmosphere behind the opaque plate mesh. Contact is shared with brokenSky.
  vec3 verdant(vec3 bg,vec2 q,float t,float full,float high){
    float dt=t-contactTime;
    float R=planetRadius(dt);
    float flare=dLobe((dt-.067)*10.9);
    vec2 o=(q+vec2(.0,.871)-planetCenter(dt))*flattening(dt);
    float r=length(o),edge=r-R;
    if(edge>.218)return bg;
    vec2 unit=o/max(r,.0005);
    vec2 v=unit*min(1.,r/R);
    vec3 N=vec3(v,sqrt(max(.0,1.-dot(v,v))));
    vec3 sun=normalize(vec3(-.36,.91,.33));
    float lit=sat(dot(N,sun)*.874+.143);
    float skyFacing=sat(.5+.5*unit.y);
    float ring=dLobe(edge*424.);
    float air=dLobe(edge*105.);
    float glimmer=dLobe(edge*28.);
    vec3 emerald=vec3(.032,.753,.292);
    vec3 lime=vec3(.59,1.158,.303);

    vec3 day=vec3(.568,1.12,.761);
    vec3 ash=mix(molten,cobalt,smoothstep(-.132,.136,o.x));
    // Measure travel in angle from the directly exposed pole.
    // A screen-space horizontal scan would slide over the silhouette.
    // The point of impact is just beyond the visible crest. The
    // angular front wraps down the sides before crossing the near face.
    vec3 impact=normalize(vec3(-.105,.858,-.507));
    float theta=max(.0,acos(clamp(dot(N,impact),-1.,1.))-.531);
    float wave=dt-.293*theta;
    float hit=dLobe(wave*27.);
    float swell=dLobe((wave-.042)*9.12);
    vec3 fromSky=bg;
    float remains=dFall(.495,.672,dt);
    float strength=remains*(.41+.36*full+.23*high);
    float view=.18+.79*skyFacing;
    vec3 aura=mix(emerald,day,.18+.38*lit);
    fromSky+=strength*view*(.72*aura*ring+emerald*(.334*air+.097*glimmer));
    float outside=smoothstep(-.002,.004,edge);
    if(outside>.0&&remains>.0){
      vec4 plume=clouds(unit*5.21+edge*12.5-vec2(.0,.29*t),t);
      float turbulence=(.6+plume.w+.41*plume.z)*remains;
      float lift=.019*hit+.016*swell;
      float wake=dLobe((edge-lift+.029*plume.g)*74.);
      float shell=.268+1.11*hit+.31*swell;
      fromSky+=emerald*outside*wake*shell*turbulence*view;
      fromSky+=(day+.48*ash)*outside*remains*(air+.35*glimmer)*hit*.629;
      fromSky+=spark*outside*remains*flare*.45*dLobe(o.x*18.)*glimmer*skyFacing;
    }
    if(dt>.366&&dt<3.81){
      float tau=dt-.543;
      float flash=dLobe((tau-.112)*7.36)*smoothstep(-.17,-.04,tau);
      float burst=smoothstep(-.132,.274,tau);
      float ball=dLobe(r*5.82);
      vec2 d=rot(.17*t+.4*r)*o;
      vec4 n=clouds(d*12.7+.58*unit-.54*log(1.+max(.0,tau)*7.),t);
      vec4 f=clouds(d*36.+n.xz*1.31,t);
      float ragged=r+.033*n.w+.012*f.z;
      float wavefront=.21+.526*max(.0,tau);
      float halo=dLobe((ragged-wavefront)*51.)*dFall(.093,.512,tau);
      float smoke=sat(.43+1.22*n.y+.64*f.w);
      float rem=dLobe((ragged-mix(.143,.059,smoothstep(.0,1.3,tau)))*9.9)*burst*dFall(1.12,3.81,dt);
      float rim=dLobe((n.g+.21*f.z)*13.);
      vec3 light=mix(emerald,lime,sat(.38+1.84*f.w));
      fromSky+=light*rem*(.09+.24*smoke+.14*rim)*(.84+.42*high);
      fromSky+=day*flash*ball*(.67+smoke);
      fromSky+=light*halo*burst*(.63+.72*smoke);
      fromSky+=spark*dLobe(r*29.)*flash;
      fromSky+=lime*dLobe(o.y*159.)*dLobe(o.x*6.)*flash*.56;
    }
    return fromSky;
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(6.78);
    float t=s.t*(s.full>.0?1.:1.73);
    float age=t-1.36;
    float echo=beat(s,1.66,.31,.97)*smoothstep(2.,3.,t);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-.501);
    float pull=s.high*smoothstep(6.41,8.72,t);
    vec2 source=p;
    if(pull>.0){
      // Light from the receding sky wraps around the near horizon.
      vec2 d=p-foregroundWell(t);
      float strain=pull*dFall(.09,.91,length(d));
      source+=rot(-.659*strain)*d*(1.+.27*strain)-d;
    }
    vec2 q=source-vec2(.0,.37);
    float light=(1.-.827*pull)*(1.-s.high*smoothstep(8.9,10.52,t));
    vec3 c=vec3(.0);
    if(light>.0){
      // Local lensing affects the sky. Stripped gas and the two
      // shadows are composited separately behind the card.
      float upper=step(.0,source.y);
      vec2 center=vec2(.0,mix(-.37,.37,upper));
      vec2 local=source-center;
      float born=t-mix(contactTime,.92,upper);
      float cut=s.full*step(mix(.862,1.23,upper),born);
      float arrival=s.full*smoothstep(1.27,4.12,born);
      float bend=arrival*dFall(.024,.349,length(local));
      vec2 sky=rot(-bend*(1.26+1.72*bend))*local*(1.+.34*bend)+center;
      c=brokenSky(sky-vec2(.0,.37),age,t,s.full,s.high,echo);
      c*=1.-.71*bend;
      if(q.y>-.39){
        vec2 axis=rot(-.088)*q;
        if(age<.89){
          c=world(c,axis,age,-1.,s.high);
          c=world(c,axis,age,1.,s.high);
        }
        if(age>-.088){
          float draw=s.full*smoothstep(.79,3.81,age);
          vec2 gas=rot(-1.77*draw)*axis*(1.+.71*draw);
          c+=eruption(gas,age,t,s.full,s.high,echo)*smoothstep(-.389,-.268,q.y)*(1.-.86*draw);
        }
      }
      if(s.full>.0)c=debris(c,q,age,s.high);
      if(q.y<-.412)c=mix(c,verdant(c,q,t,s.full,s.high),dFall(-.578,-.416,q.y));
      if(cut>.0&&(s.high<.5||t<=6.41)){
        local.y-=(1.-upper)*nearShift(born);
        c=remnant(c,local,born,s.high,upper);
      }
      c*=light*(1.-.718*pull*dFall(.021,.336,length(source)));
    }
    if(s.high>.0&&t>6.41){
      // As the last flare subsides, leave a faint sky in the distance.
      // The long hold doesn't run the impact, debris or fracture passes.
      if(t>8.83){
        vec2 field=p-vec2(.0,.37);
        vec4 mist=clouds(field*4.61+.033*t,t*.42);
        float dust=sat(.36+1.2*mist.b+.63*mist.g);
        float lane=dLobe((field.y-.26*field.x+.12*mist.x)*5.71);
        vec3 hue=mix(vec3(.124,.042,.066),vec3(.034,.092,.198),
                     smoothstep(-.206,.167,field.x+.124*mist.y));
        vec3 rest=abyss+hue*dust*(.227+.87*lane);
        rest+=lights(field,28.,t,.97,55.)*.284;
        c+=rest*smoothstep(8.83,10.59,t);
      }
      c=mergeWells(c,p,t);
    }
    return c*(.67+.236*s.full+.094*s.high);
  }
`,ke=`
  float bindJoint(float a,float b,float k){
    float d=max(.0,k-abs(a-b));
    return min(a,b)-.25*d*d/k;
  }
  // Signed silhouette and lit side of a tapered bone. The specular edge
  // stays on the knuckle when it swings into the foreground.
  vec2 phalanx(vec2 p,vec2 a,vec2 b,float w,float h){
    vec2 v=b-a;
    float along=sat(dot(p-a,v)/max(.00001,dot(v,v)));
    vec2 d=p-a-v*along;
    float rad=mix(w,h,along);
    vec2 n=d/max(.002,rad);
    float z=sqrt(max(.0,1.-dot(n,n)));
    float lit=sat(dot(n,vec2(-.64,.63))+.34*z)*smoothstep(.03,.43,z);
    return vec2(length(d)-rad,lit*lit);
  }
  vec2 projectClaw(vec3 p){
    return p.xy/(1.-.343*p.z);
  }
  // Three joints rotate towards the viewer, with very different
  // foreshortening at full extension and during the downward rake.
  vec3 reachDigit(vec2 p,float id,float size,float width,float spread,float grip,float open){
    float squeeze=smoothstep(.07+.14*id,.93+.115*id,grip);
    vec3 k=vec3(.252*id,.14-.104*id*id,.047*(1.-id*id));
    float s=spread*mix(.58,1.,open)*(1.-.81*squeeze);
    float a=.142+.176*id*id+.66*squeeze;
    float b=.721+.26*id+1.678*squeeze;
    float c=1.12+.19*id+1.61*squeeze;
    vec3 i=k+vec3(s*.401,cos(a)*.45,sin(a)*.45)*size;
    vec3 m=i+vec3(s*.146-.084*id,cos(b)*.307,sin(b)*.307)*size;
    vec3 nail=m+vec3(-.088*id+.043,cos(c)*.176,sin(c)*.176)*size;
    vec3 tip=nail+vec3(-.031*id-.094,cos(c+.76)*.217,sin(c+.61)*.198)*size;
    vec2 K=projectClaw(k),I=projectClaw(i),M=projectClaw(m);
    vec2 N=projectClaw(nail),T=projectClaw(tip);
    vec2 palm=phalanx(p,vec2(.154*id,-.171),K,width*1.57,width*1.097);
    vec2 base=phalanx(p,K,I,width,width*.79);
    vec2 mid=phalanx(p,I,M,width*.848,width*.598);
    vec2 end=phalanx(p,M,N,width*.646,width*.419);
    vec2 talon=phalanx(p,N,T,width*.451,.002);
    float bone=bindJoint(palm.x,base.x,.062);
    float jointDist=bindJoint(mid.x,end.x,.032);
    float finger=bindJoint(bindJoint(bone,jointDist,.047),talon.x,.014);
    float ridge=max(.42*palm.y,max(.59*base.y,max(mid.y,.73*end.y)));
    return vec3(finger,ridge,talon.x);
  }
  vec3 clawShape(vec2 p,float grip,float open){
    vec2 heel=vec2(.052,-.25);
    vec2 wrist=phalanx(p,vec2(.217,-1.284),heel,.192,.177);
    vec2 palm=phalanx(p,heel,vec2(-.014,.019),.181,.246);
    float coreHand=bindJoint(wrist.x,palm.x,.131);
    vec3 i=reachDigit(p,.878,1.012,.074,.236,grip,open);
    vec3 m=reachDigit(p,.231,1.06,.082,.073,grip,open);
    vec3 f=reachDigit(p,-.405,.934,.072,-.249,grip,open);
    vec3 l=reachDigit(p,-1.,.757,.058,-.603,grip,open);
    float digits=min(min(i.x,m.x),min(f.x,l.x));
    float relief=max(max(i.y,m.y),max(f.y,l.y));
    // Thumb has its own pivot lower on the palm.
    vec2 knuckle=vec2(.414-.078*grip,-.076+.023*open);
    vec2 joint=vec2(.69-.132*grip,.133+.04*open-.078*grip);
    vec2 tip=vec2(.743-.256*grip,.29-.144*grip+.059*open);
    vec2 point=tip+vec2(-.107-.063*grip,.105-.182*grip);
    vec2 pad=phalanx(p,heel,knuckle,.178,.091);
    vec2 base=phalanx(p,knuckle,joint,.096,.064);
    vec2 distal=phalanx(p,joint,tip,.064,.035);
    vec2 nail=phalanx(p,tip,point,.039,.002);
    float thumb=bindJoint(bindJoint(pad.x,base.x,.06),bindJoint(distal.x,nail.x,.026),.046);
    float hand=bindJoint(bindJoint(coreHand,digits,.096),thumb,.061);
    relief=max(relief,max(.64*pad.y,max(base.y,.72*distal.y)));
    relief=max(relief,.39*max(palm.y,wrist.y));
    float tipDist=min(nail.x,min(min(i.z,m.z),min(f.z,l.z)));
    return vec3(hand,relief,tipDist);
  }
  vec3 graspFire(vec3 sky,vec2 p,float t,float e,float full,float high){
    if(p.y>.395)return sky;
    float repeatStrength=t<5.77?1.:.79;
    for(int j=0;j<4;j++){
      if(j==1&&full<.5||j==2&&high<.5||j==3&&full<.5)continue;
      float id=float(j);
      float start=j==0?.176:j==1?.964:j==2?1.608:3.253;
      float life=j==0?2.37:j==1?2.03:j==2?2.91:2.46;
      float u=(e-start)/life;
      if(u<=.0||u>=1.)continue;
      float grow=smoothstep(.0,.46,u);
      float grip=smoothstep(.377,.728,u);
      float sweep=smoothstep(.506,.849,u);
      float die=smoothstep(.62,.958,u);
      float open=smoothstep(.03,.31,u);
      float side=j==0||j==2?1.:-1.;
      float x=j==0?-.314:j==1?.293:j==2?-.064:.174;
      float angle=j==0?.07:j==1?-.373:j==2?-.191:.536;
      float lean=angle+side*(.143*grip-.142*grow-.054*sin(.85*t+id));
      float size=j==0?.108:j==1?.091:j==2?.126:.114;
      size*=min(1.11,uAspect/.47)*(.599+.401*grow+.227*sweep);
      float foot=.099+.044*sin(x*3.2+.7)+.025*sin((t-.09)*.32+2.56*x);
      float advance=side*(.084*(grow-.63)-.117*sweep);
      vec2 anchor=vec2((x+advance)*uAspect,foot-.116+.133*grow-.087*sweep-(j==2?.03:.0));
      vec2 q=rot(-lean)*(p-anchor)/size;
      q.x*=side;
      if(abs(q.x)>1.19||q.y>2.42||q.y< -1.31)continue;
      float visible=smoothstep(.0,.186,u)*dFall(.698,.927,u);
      vec4 soot=clouds(vec2((q.x+.21*q.y)*2.94,q.y*2.19+.71*t),.66*t);
      vec4 fragment=dTap(15.8*q+soot.zw*2.14+.362*t);
      float noise=soot.x+.38*soot.z+.12*(fragment.w-.5);
      float vapor=dFall(-.749,-.106,q.y);
      vec2 kn=q+soot.zx*(.027+.21*vapor+.133*die);
      vec3 claw=clawShape(kn,grip,open);
      float edge=claw.x+(.027+.097*vapor+.183*die)*noise;
      float aa=clamp(.7*fwidth(edge),.005,.038);
      float shade=dFall(-aa,aa,edge);
      float curl=grip*(1.-die);
      float dark=smoothstep(-.977,-.302,q.y+.69*noise);
      float strength=dark*visible*repeatStrength;
      float wisps=sat(.52+1.91*noise);
      float light=(.36+.74*wisps)*(.61+.39*grow);
      // Draw heat around the silhouette and let a few ribbons of
      // the mantle cross the dissolving forearm.
      float lip=dLobe((edge-.014)*29.);
      float glow=dLobe(edge*8.);
      float vein=dLobe((soot.y+.21*fragment.y-.084)*24.);
      float flame=sat(.17+1.35*soot.g+.62*soot.b+.32*vein);
      vec3 obsidian=vec3(.008,.004,.011)+vec3(.261,.058,.024)*claw.y*(.37+.94*wisps);
      obsidian+=vec3(.63,.096,.028)*(.33*vein+.66*flame)*vapor;
      obsidian+=heat*.294*dLobe(claw.z*55.)*curl*light*flame;
      obsidian+=vec3(.182,.03,.014)*flame*vein*smoothstep(-.1,.29,q.y);
      sky+=heat*glow*.158*strength;
      sky=mix(sky,obsidian,shade*strength);
      sky+=(heat*.246*glow+mix(heat,ivory,.35*flame)*lip*(.24+.314*wisps))*strength*light;
      // A ragged trail follows the staggered closing motion, then burns
      // through. The fingers themselves never distort with the fire.
      float wake=smoothstep(.495,.686,u)*dFall(.71,.977,u);
      if(wake>.0){
        vec2 trail=q;
        float lift=max(.0,q.y-.316);
        trail.x-=.136*lift+.107*noise+.126*lift*lift;
        float drag=.13+.77*sweep;
        float d1=abs(trail.x+.302+.109*lift);
        float d2=abs(trail.x-.023-.043*lift);
        float d3=abs(trail.x-.274+.049*lift);
        float dist=min(d1,min(d2,d3));
        float rake=lift+.144*noise;
        float reach=drag+.06+(d2==dist?.16:d3==dist?-.083:.0);
        float score=smoothstep(.043,.193,rake)*dFall(.32*reach,reach,rake)*wake*repeatStrength;
        float w=1.+2.18*rake;
        sky*=1.-.94*score*dLobe(dist*12.3*w);
        sky+=heat*.27*score*dLobe((dist*w-.08)*49.)*(.55+vein);
      }
    }
    return sky;
  }
`,Le=T+$+j+`
  const vec3 pine=vec3(.074,.273,.188);
  const vec3 heat=vec3(.952,.117,.029);
  const vec3 gold=vec3(1.26,.69,.219);
  const vec3 core=vec3(1.316,1.17,.742);
  const vec3 ember=vec3(1.19,.321,.053);
  const vec3 whiteHot=vec3(1.284,1.244,1.16);
  const vec3 ivory=vec3(1.26,.968,.632);
  float event(float e,float phase,float width){
    return smoothstep(phase-.143,phase,e)*dFall(phase,phase+width,e);
  }
  vec3 eruption(vec2 p,float t,float e,float peak,float full,float high){
    // The eye line stays below the globe. The visible limb curves down
    // as successive columns of plasma lift the corona.
    float jump=event(e,1.736,.776);
    float swell=.165*smoothstep(.34,1.59,t)+.024*jump;
    vec2 q=vec2(p.x+.023-.018*sin(.47*t),p.y-1.292+swell);
    float r=length(q);
    vec2 n=q/max(r,.002);
    float edge=r-.294;
    vec2 st=vec2(n.x*4.71,edge*16.7);
    vec4 v=clouds(st+vec2(.098*t,-1.16*t),t);
    vec4 b=clouds(st*2.78+v.rg*2.43-t*.82,t);
    vec4 g=dTap(st*15.26+2.3*b.wy+t*.38);
    float turbulence=v.r+.38*b.x+.062*(g.r-.5);
    float surface=edge+.007*turbulence;
    float pupil=dLobe(surface*132.);
    float inner=smoothstep(-.005,.003,-surface);
    float crust=sat(.28+v.z+.75*b.g+.196*g.r);
    float energy=.237+.177*full+.083*high+.635*peak;
    float spot=dLobe((v.b+.25*b.r+.13*turbulence)*13.);
    vec3 body=brFlame((.25+.52*crust+.29*spot+.14*g.g)*energy);
    body+=heat*.29*crust*energy;
    body*=.28+.75*dLobe((edge+.012)*10.1);
    vec3 c=inner*body;
    float motion=.086*peak+.014;
    float cloud=edge-motion*(.4+.76*v.g+1.3*b.z)+.042*turbulence;
    float glow=dLobe(edge*17.);
    float flare=dLobe(cloud*44.)*(.63+.83*v.z+.24*g.b);
    c+=gold*pupil*(.48+.52*energy)+heat*glow*(.15+.28*energy);
    c+=brFlame(max(.0,flare*energy*.89))*smoothstep(-.015,.004,edge);
    c+=core*dLobe(surface*502.)*energy*(.53+g.b*.41);
    // The high-temperature rim has a compact white photosphere and
    // a flickering amber envelope. Both follow the same deformed surface.
    float edgeHeat=sat(.54+.77*v.z+.514*b.y+.182*g.b);
    float ripple=surface-.012-.026*v.g-.012*b.r;
    float plumeWidth=.94-.25*peak;
    float zone=smoothstep(-.002,.008,surface);
    float halo=dLobe((ripple-.017*b.y)*49.*plumeWidth);
    float arc=dLobe(ripple*127.*plumeWidth);
    float ringLight=dLobe((surface-.002)*316.);
    float whiteBand=dLobe((surface-.004-.002*b.z)*139.);
    float source=.414+.289*full+.178*high+.391*peak;
    float filigree=dLobe((v.y+.37*b.z+.16*b.r)*16.);
    float emission=.254+1.13*edgeHeat+.41*filigree;
    vec3 gas=ember*(.228*halo+.232*arc)+ivory*(.198*arc+.053*halo);
    c*=1.-zone*halo*(.45+.34*edgeHeat);
    c+=gas*zone*emission*source;
    float hotZone=whiteBand*(.43+.42*filigree)+ringLight*.441;
    c=mix(c,whiteHot*max(1.,energy),sat(hotZone*source*emission));
    c+=whiteHot*(.54*ringLight+.28*whiteBand)*source*emission;
    // Returning prominences are curved magnetic arches attached at both ends.
    for(int i=0;i<4;i++){
      if(i>=2&&high<.5)break;
      float j=float(i);
      float x=-.151+.091*j+.018*sin(.43*t+j*17.);
      float span=.027+.017*sin(j*4.15+.14*t);
      float u=(p.x-x)/span;
      if(abs(u)>1.3)continue;
      float kick=event(e,1.411+.169*j,.93);
      float lift=.032+.063*kick+.022*sin(t*1.48+j);
      float ring=length(vec2(u,surface/max(.012,lift)))-1.;
      float line=ring+.167*turbulence+.13*b.r;
      float plume=dLobe(line*19.)+.36*dLobe(line*5.6);
      float curtain=smoothstep(-.006,.016,surface);
      vec3 filament=mix(ivory,whiteHot,sat(.11+.74*kick+.36*edgeHeat));
      float ion=dLobe(line*3.91);
      c+=(filament*plume*(.38+.88*kick)+ember*ion*.36)*source*curtain*(.78+.61*b.x);
    }
    return c;
  }
  ${ke}
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(5.77);
    float t=s.t*(s.full>.0?1.:1.59);
    float echo=t<5.77?1.:.675;
    float e=mod(t,5.77);
    float full=s.full;
    float high=s.high;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=uv.x-.5,y=p.y;
    float burn=event(e,1.664,.924)*echo;
    float first=event(e,.333,.87)*echo;
    vec4 n=clouds(vec2(p.x*7.,y*5.-.147*t)+16.7,t);
    vec4 m=clouds(p*16.89+vec2(2.,-.418*t)+n.zw*1.44,t);

    float sky=sat(.457+n.z*1.39+.69*m.r);
    float summit=dLobe((y-.911)*5.);
    vec3 c=vec3(.016,.005,.013);
    c+=pine*(.064+.53*sky)*(.326+.694*summit)*(.574+.32*full);
    c+=vec3(.304,.038,.022)*(.54+.28*n.r)*dLobe((y-.167)*5.3);
    // The front accelerates across the scene. Light comes from the
    // ignition site, never from the edge of the card.
    float slope=1.427*y-.281*y*y;
    float arrival=.347+slope+.276*x+.227*n.x+.155*m.z;
    float advance=event(e,arrival,.486)*echo;
    float edge=abs(x)-.434+.061*sin(7.*y+.64*t)+.12*n.y;
    float flame=dLobe(edge*8.34);
    float haze=.34+.66*dLobe(edge*4.15);
    float shred=dLobe(22.*(m.b+.617*n.y));
    float front=dLobe((arrival-e)*17.)*echo;
    c+=heat*advance*haze*.32;
    float charge=advance*flame*(.29+.624*shred+.438*sky);
    c+=brFlame(charge)+core*front*(.151+.47*flame)*(.52+.43*m.r);
    c+=whiteHot*front*flame*(.29+.874*shred)*(.69+.31*high);
    // Emerald updrafts advance before ignition. As fuel burns away
    // the tongues thin and recede. Long, quiet wisps remain in the wake.
    vec3 leaf=vec3(.068,.693,.296);
    vec3 citron=vec3(.684,1.066,.377);
    float preheat=event(e,arrival-.132,.314)*echo;
    float respire=.66+.34*cos(.93*t-5.82*y);
    float loft=y-.26*x-.114*n.z;
    vec2 air=vec2(x*6.1+.52*sin(loft*7.+.63*t),loft*2.86-.58*t);
    vec4 reed=clouds(air+2.37*n.yx,t);
    vec4 bud=dTap(air*4.1+2.03*reed.zx);
    float fold=abs(x)-.409+.064*sin(y*8.17+.72*t)+.17*reed.r+.074*n.z;
    float reach=dLobe(fold*7.31);
    float flight=smoothstep(.115,.398,y)*dFall(.684,.847,y);
    float growth=dLobe(13.3*(reed.g+.273*reed.y+.087*(bud.r-.5)));
    float tongue=reach*(.46+.89*reed.z+.632*m.y+.21*bud.b);
    float sparks=dLobe((fold+.066*reed.y)*26.)*growth;
    float energy=flight*(.74+.26*full)*(.52+.36*respire+.975*preheat)*(1.-.82*advance);
    c+=leaf*(.45*tongue+.27*reach*growth+.24*sparks)*energy;
    c+=citron*(.27*sparks+.46*tongue*growth)*energy*(.34+.74*preheat);
    if(y<.387){
      float base=.109+.064*sin(7.*p.x+.7)+.034*sin(t*.32+2.56*x);
      float height=y-base;
      vec2 d=vec2(x*4.93,height*8.-.83*t);
      vec4 v=clouds(d+5.1,t);
      vec4 f=clouds(d*3.21+2.1*v.xy,t);
      float ridge=height-.134*v.x-.069*f.w;
      float mantle=sat(.49+v.y+.8*f.x);
      float pulse=first+.49*burn;
      float hot=.193+.268*full+.155*high+.671*pulse;
      float ribbon=dLobe(ridge*31.);
      float veins=dLobe((v.z+.306*f.y)*39.);
      float points=dLobe((ridge+.032)*147.);
      float heatField=.49*ribbon+.38*points+.34*veins+.225*dLobe(ridge*9.);
      vec3 lit=brFlame(heatField*hot*(.51+.83*mantle));
      lit+=heat*ribbon*(.24+.136*pulse)+gold*points*mantle*hot*.56;
      // A broken hot seam follows the ignition through the mantle.
      float molten=dLobe((ridge+.008+.012*f.w)*126.);
      float exposed=sat(.32+1.31*v.y+1.15*f.z+.52*veins);
      float sear=exposed*(.46+.22*full+.13*high+1.03*pulse);
      lit+=mix(core,whiteHot,exposed)*sear*(molten+.238*ribbon*veins);
      float incandescent=molten*sear;
      lit=mix(lit,whiteHot*(1.+.2*exposed),sat(1.19*incandescent));
      float gate=dFall(.187,.37,y);
      // The green tongues are fed by the ridge itself, even below the
      // card. The hot inner lip goes amber as the front passes through.
      float peel=height-.086*v.x-.055*f.w;
      float tip=peel-.063-.056*v.b-.027*f.r;
      float border=dLobe(27.*tip)*(.64+.68*f.y+.513*v.r);
      float reachUp=dLobe((tip-.007)*11.1)*(.43+.89*v.g+.24*f.z);
      float live=smoothstep(.009,.086,ridge)*(1.-.92*first-.38*burn);
      float lick=dLobe((v.y+.417*f.g+.151*f.w)*16.);
      lit+=live*((.44*leaf+.092*citron)*border+leaf*.36*reachUp+
             mix(leaf,citron,.33)*.37*lick*border)*(.82+.38*respire);
      float preserve=smoothstep(.0,.144,height);
      c=mix(c,c*(.39+.46*preserve)+lit,gate);
    }
    if(y>.52)c+=eruption(p,t,e,burn,full,high)*smoothstep(.52,.681,y);
    vec2 wind=p+vec2(.012*sin(y*3.23-.63*t),-.164*t);
    float flicker=dDust(wind,31.,t,.09);
    c+=gold*flicker*(.13+.69*advance+.31*first+.26*full)*(.21+.79*haze);
    c+=whiteHot*burn*(.112+.352*sky)*dLobe((y-.834)*6.);
    c=graspFire(c,p,t,e,full,high);
    return c*(.677+.229*full+.094*high);
  }
`,ze=T+j+`
  const vec3 jade=vec3(.076,.827,.458);
  const vec3 frost=vec3(.342,.719,1.);
  const vec3 ivory=vec3(1.18,1.085,.829);
  const vec3 ink=vec3(.003,.013,.027);
  vec3 meridian(vec2 q,float phase,float j,float occ,float grow,float tilt){
    vec2 v=rot(tilt)*q;
    float axis=(.116+j*.039)*grow;
    float pitch=.287+.034*j;
    vec2 a=vec2(v.x,v.y/pitch);
    float r=length(a);
    vec2 dir=a/max(r,.002);
    float z=dir.y;
    float occlusion=1.-occ*smoothstep(-.06,.05,z);
    float d=(r-axis)/max(1.,length(dir/vec2(1.,pitch)));
    float glint=.26+.74*dLobe(z*2.);
    float shade=(.61-.36*z);
    float bands=.61*dLobe(d*1306.)+.136*dLobe(d*351.)+.053*dLobe(d*79.);
    bands+=.17*dLobe((d-.0045)*1483.)*glint;
    vec3 hue=mix(ivory,frost,.4*j);
    vec3 c=hue*occlusion*bands*shade;
    vec2 moon=vec2(cos(phase),pitch*sin(phase))*axis;
    vec2 b=v-moon;
    float s=length(b)/(.0055*(1.-.26*sin(phase)));
    float disc=dFall(.74,1.12,s);
    float spark=disc+.6*dLobe(.64*s)+.27*dLobe(.29*s)+.132*dLobe(.135*s);
    float shine=dLobe(b.y*918.)*dLobe(b.x*31.);
    c+=mix(hue,ivory,.27)*(spark+.226*shine)*(1.-occ*step(.0,sin(phase)));
    return c;
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(8.);
    float t=s.t*(s.full>.0?1.:1.59);
    float phase=.78539816*t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=p-vec2(.0,.865+.005*sin(phase));
    float grow=smoothstep(.01,.94,t);
    float tide=.5+.5*cos(phase*2.);
    vec4 a=clouds(p*5.81+vec2(.034*t,1.6),t);
    vec4 b=clouds(p*17.9+1.42*a.rg+.023*t,t);
    float veil=sat(.42+1.76*a.x+.86*b.w);
    float gate=dLobe((abs(p.x)-.153-.056*sin(p.y*7.56)-.09*a.y)*11.);
    vec3 c=ink+(jade*.117+frost*.086)*veil*(.42+.83*gate);
    c+=lights(p,33.,t,.94,74.)*.48;
    float r=length(q);
    c+=jade*(.122+.195*veil)*dLobe(r*7.1);
    float column=dLobe((p.x+.062*a.y+.023*b.x)*17.);
    c+=frost*column*veil*(.092+.178*tide)*s.full;
    if(p.y>.54){
      float size=(.058+.004*s.high)*(.18+.82*grow);
      float dist=r-size;
      float occ=dFall(-.0008,.0008,dist);
      vec2 v=q/size;
      float z=sqrt(max(0.,1.-dot(v,v)));
      vec3 N=vec3(v,z);
      float lit=sat(dot(N,vec3(-.458,.776,.43))+.03);
      float rim=dLobe(3.27*z);
      vec2 globe=vec2(.848*v.x+.53*z,v.y);
      vec4 m=clouds(globe*2.31+vec2(-.192*t,3.3),t);
      vec4 f=clouds(globe*6.46+1.63*m.xz-.047*t,t);
      float strata=m.x+.279*f.w;
      float veins=dLobe(strata*22.);
      float ocean=smoothstep(-.182,.22,strata);
      float birth=dLobe((length(v)-.54-.123*m.y)*8.);
      vec3 body=ink+mix(frost*.22,jade*.88,ocean)*(.091+.824*lit);
      body+=ivory*(.429*veins+.089*birth)*(.13+lit)*(.74+f.g);
      body+=jade*rim*(.4+.41*lit);
      c=mix(c,body,occ);
      c+=(.12*jade+.11*frost)*dLobe(dist*61.);
      c+=ivory*dLobe(dist*607.)*(.21+.768*lit);
      c+=ivory*dLobe(dist*183.)*lit*.38;
      float angle=.382+.068*cos(phase);
      c+=meridian(q,phase*2.,.0,occ,.24+.76*smoothstep(.28,1.23,t),angle)*grow;
      c+=meridian(q,-phase+.52,1.,occ,.24+.76*smoothstep(.54,1.61,t),-.367)*smoothstep(.48,.99,t)*s.full;
      if(s.high>.0)c+=meridian(q,phase*3.+1.05,2.,occ,.24+.76*smoothstep(.8,1.99,t),.052)*smoothstep(.78,1.41,t);
    }
    if(p.y<.4){
      // The lower tidal surface traces the same period. Foreshortening
      // and the increasing ripple width put its near edge in the foreground.
      float y=p.y-.133;
      float depth=.316-.61*y;
      vec2 pool=vec2(p.x,y/depth);
      vec4 h=clouds(pool*vec2(6.21,19.4)+vec2(.0,t*.39),t);
      float rad=length(pool)+(.012+.065*abs(y))*h.y;
      float light=cos(rad*47.-phase*2.);
      float crest=dLobe((light-.92)*13.);
      float water=.165+.513*dLobe((p.x+.07*h.g)*18.)+.37*h.x;
      float falloff=dLobe(rad*3.77)*smoothstep(.13,1.64,t);
      c+=mix(jade,frost,.42+.32*light)*water*(.42+.327*light+.9*crest)*falloff;
      c+=ivory*falloff*(.08+.34*tide)*dLobe(rad*9.)*(1.+.92*h.z);
    }
    return c*(.66+.22*s.full+.12*s.high);
  }
`,qe=`
  vec3 terrain(vec3 N,float elapsed,float level){
    float dt=min(elapsed,.56);
    float dying=dFall(.46,.846,elapsed);
    float t=dt+2.03372;
    vec2 v=N.xy;
    vec3 sun=normalize(vec3(-.36,.91,.33));
    float lit=sat(dot(N,sun)*.874+.143);
    float high=step(3.5,level);

    vec3 emerald=vec3(.032,.753,.292);
    vec3 lime=vec3(.59,1.158,.303);
    vec3 sea=vec3(.012,.137,.108);
    vec3 day=vec3(.568,1.12,.761);
    vec3 spark=vec3(1.3,1.131,.876);
    vec3 ash=mix(vec3(1.16,.152,.032),vec3(.072,.401,1.21),smoothstep(-1.3,1.3,N.x));
    vec3 impact=normalize(vec3(-.105,.858,-.507));
    float theta=max(.0,acos(clamp(dot(N,impact),-1.,1.))-.531);
    float wave=dt-.293*theta;
    float hit=dLobe(wave*27.);
    float swell=dLobe((wave-.042)*9.12);
    float tail=smoothstep(-.01,.08,wave)*dFall(.14,.97,wave);
    float flare=dLobe((dt-.067)*10.9);
    // Planet-fixed surface and slightly faster veil, with a tilted
    // spin axis. Use z in both texture projections to keep the rim curved.
    vec3 m=N;
    m.xy=rot(-.242)*m.xy;
    m.xz=rot(.088*t+.43)*m.xz;
    vec2 e=vec2(m.x+.57*m.z,m.y-.12*m.z);
    vec4 ground=clouds(e*3.61+vec2(.36,5.15),.0);
    vec4 fine=clouds(e*12.7+1.97*ground.zx,.0);
    float slope=ground.z+.546*fine.x+.118*fine.g;
    float land=smoothstep(-.045,.025,slope);
    float lowland=sat(.517+ground.w+1.223*fine.y);
    float shore=dLobe(slope*27.);
    float plate=sat(.41+1.51*ground.g+.88*fine.g);
    vec3 surface=mix(sea*(.53+.91*lowland),
         mix(vec3(.028,.316,.064),vec3(.426,.737,.127),plate),land);
    vec4 relief=dTap(e*52.8+ground.xz*4.1+2.34*fine.yw);
    surface*=.785+.253*relief.y+.247*relief.r*land;
    surface+=emerald*.19*shore;
    vec2 layer=vec2(v.x+.27*N.z+.19*v.y,v.y+.076*N.z);
    vec4 veil=clouds(layer*vec2(4.1,9.19)+vec2(.142*t,9.16)+.52*ground.yw,t*.32);
    vec4 g=dTap(layer*23.1+2.173*veil.xy+ground.zy+t*.108);
    float haze=smoothstep(.088,.368,veil.x+.32*veil.z+.129*(g.x-.5));
    surface=mix(surface,day,haze*.61);
    vec3 night=vec3(.002,.014,.026)+sea*.19*lowland;
    vec3 body=mix(night,surface,pow(lit,.81));
    float edgeGlow=pow(max(.0,1.-abs(N.z)),2.7);
    body+=mix(emerald,day,.34)*edgeGlow*(.17+.617*lit);
    // Branching faults only light on crust already reached by the pulse.
    float seam=slope+.023*(g.x-.5);
    float split=dLobe(seam*43.)+.48*dLobe((ground.y+.34*fine.x)*52.);
    float fractured=smoothstep(.0,.064,wave)*smoothstep(.0,.34,dt);
    float relight=fractured*(.046+.12*high)*(.58+.31*sin(t+v.x*3.4));
    body+=lime*split*(tail*.31+relight*.38)*dying;
    // Two oblique, cooling cracks diverge from the same point.
    // Their initial direction is locked to the point where the shock arrived.
    float depth=1.-v.y;
    float fissure=v.x+.09-.152*N.z+.236*ground.x+.156*fine.x;
    float splitL=abs(fissure+.508*depth+.133*sin(6.8*depth));
    float splitR=abs(fissure-.61*depth+.086*sin(9.3*depth));
    float scar=min(splitL,splitR+.017*(1.-high));
    float reach=dFall(.32,1.22,depth)*smoothstep(.0,.168,dt-.17*theta);
    float cooling=(.38+.64*dFall(.36,1.47,dt)+.47*tail)*reach;
    float outline=dLobe(scar*33.);
    body*=1.-reach*.71*dLobe(scar*12.);
    vec3 ember=mix(vec3(1.21,.328,.026),vec3(.187,1.03,.753),step(splitR,splitL));
    body+=ember*(outline+.35*dLobe(scar*11.))*cooling*(.62+.74*lowland)*(.34+.66*dying);
    float front=dLobe((wave+.042*veil.b+.029*ground.r)*57.);
    body+=mix(emerald,lime,.473)*dying*hit*(.153+.289*g.r);
    body+=day*dying*front*(.27+.386*high)*(.28+lowland);
    body+=mix(emerald,ash,.32)*dying*swell*(.184+.47*haze);
    body+=spark*flare*dLobe(theta*2.36)*.85;
    return body;
  }
`;function Te(){const s=te;let n=17419;const t=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,c=[],g=[],S=126;for(let e=0;e<S;e++){const a=1-2*(e+.5)/S,i=e*2.399963,o=Math.sqrt(1-a*a);c.push(new s(o*Math.cos(i),a,o*Math.sin(i)).add(new s(t()-.5,t()-.5,t()-.5).multiplyScalar(.149)).normalize()),g.push([])}for(const e of[2,7,12,21,34,45,56,74,92,108]){const a=c[e],i=new s().crossVectors(a,new s(1,0,0)).normalize(),o=new s().crossVectors(a,i),r=e*2.41;for(const f of[r,r+1.72,r+3.943]){const p=a.clone().addScaledVector(i,.106*Math.cos(f)).addScaledVector(o,.097*Math.sin(f)).normalize();c.push(p),g.push([])}}const F=c.length,u=new s,R=new s,D=c.map((e,a)=>c.flatMap((i,o)=>o>a&&e.dot(i)>.69?[o]:[]));for(let e=0;e<F;e++)for(const a of D[e])for(const i of D[e]){if(i<=a||c[a].dot(c[i])<.69)continue;u.subVectors(c[e],c[a]).cross(R.subVectors(c[e],c[i])).normalize(),u.dot(c[e])<0&&u.negate();const o=u.dot(c[e]);if(c.some(f=>f.dot(u)>o+1e-6))continue;const r=u.clone();for(const f of[e,a,i])g[f].push(r)}const M=[],V=[],H=[],I=[],N=[];let d,B=0;const z=(e,a,i,o)=>{const r=M.length/3;return M.push(e.x,e.y,e.z),V.push(a.x,a.y,a.z),H.push(d.x,d.y,d.z),I.push(i,o,B),r};function x(e,a,i,o){const r=u.subVectors(a,e).cross(R.subVectors(i,e)).normalize();N.push(z(e,r,o,0),z(a,r,o,0),z(i,r,o,0))}function G(e,a,i){const o=e.clone().lerp(a,i).normalize(),{x:r,y:f,z:p}=o;return o.x+=.022*Math.sin(19*f+11*p),o.y+=.019*Math.sin(18*p+13*r),o.z+=.02*Math.cos(22*r+11*f),o.normalize()}for(let e=0;e<F;e++){d=c[e],B=(e+t()*.61)/F;const a=new s().crossVectors(d,new s(0,0,1)).normalize(),i=new s().crossVectors(d,a),o=l=>Math.atan2(i.dot(l),a.dot(l)),r=g[e].sort((l,v)=>o(l)-o(v)),f=.793+.127*t(),p=l=>f+.04*Math.sin(9.37*l.z+6.43*l.x-8.31*l.y),q=d.clone().multiplyScalar(f-.062),k=z(d,d,0,1),h=[];for(let l=0;l<r.length;l++){const v=r[l],m=r[(l+1)%r.length];for(let b=0;b<2;b++)h.push(G(v,m,b/2))}const w=h.map(l=>{const v=d.clone().lerp(l,.5).normalize(),m=d.clone().lerp(l,1).normalize();return[k,z(v,v,0,.5),z(m,m,0,0)]});for(let l=0;l<h.length;l++){const v=(l+1)%h.length,m=w[l],b=w[v];N.push(k,m[1],b[1]),N.push(m[1],m[2],b[2],m[1],b[2],b[1]);const A=h[l],y=h[v],L=A.clone().multiplyScalar(p(A)),C=y.clone().multiplyScalar(p(y));x(A,L,y,1),x(L,C,y,1),x(L,q,C,2)}}for(let e=0;e<936;e++){const a=new s(t()-.5,t()-.5,t()-.5);d=e%3===0?a.normalize():c[[3,8,16,40,42,48][Math.floor(e/3)%6]].clone().addScaledVector(a,.58).normalize(),B=t();const i=d.clone().multiplyScalar(.41+.38*B),o=.014+.065*t()**2.28,r=()=>i.clone().add(new s(t()-.5,t()-.5,t()-.5).multiplyScalar(o)),f=r(),p=r(),q=r(),k=r();if(o<.037)x(f,p,q,3),x(f,q,k,3),x(f,k,p,3),x(p,k,q,3);else{const h=(y,L)=>i.clone().addScaledVector(y,L*o),w=u.subVectors(p,f).normalize().clone(),l=R.subVectors(k,q).cross(w).normalize().clone(),v=new s().crossVectors(w,l),m=[h(w,.59),h(l,.386),h(w,-.441),h(l,-.334)],b=h(v,.365).addScaledVector(w,.22*o),A=h(v,-.283).addScaledVector(l,-.14*o);m.forEach((y,L)=>{const C=m[(L+1)%4];x(y,C,b,3),x(y,A,C,3)})}}const P=new ae;for(const[e,a]of Object.entries({position:M,normal:V,plate:H,features:I}))P.setAttribute(e,new oe(a,3));return P.setIndex(N),P}const E=`
  varying vec3 sourcePos,worldNormal,params;
  varying vec3 dynamics,relative;
`,je=E+`
  attribute vec3 plate,features;
  uniform float uAge,uTier,uAspect;
  ${U}
  vec3 spin(vec3 p,vec3 axis,float angle){
    return p*cos(angle)+cross(axis,p)*sin(angle)+axis*dot(axis,p)*(1.-cos(angle));
  }
  void main(){
    float dt=uAge*(uTier<2.5?1.73:1.)-contactTime;
    float r=features.z;
    float chip=step(2.5,features.x);
    float vent=fract(61.729*r+.25);
    float release=.513+.067*(1.-plate.y)+.031*sin(63.1*r)+chip*(.211*vent-.054);
    float d=max(.0,dt-release);
    if((features.x>.5&&d<=.0)||(chip>.5&&(uTier<2.5||(uTier<3.5&&r>.32)))){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    // Impulse and coast first. Delay capture with radius and speed.
    // Absolute time keeps both the explosion and infall seekable.
    float speed=fract(r*79.5+.73);
    vec3 axis=normalize(vec3(sin(r*71.37),cos(r*19.7),sin(149.6*r+1.1)));
    float fly=(1.-exp(-d*(1.86+1.29*speed+chip*1.07)));
    float coast=log(1.+d);
    float time=fly+.282*coast;
    float turn=(.54+speed*1.66+chip*2.41)*(.64*fly+.53*coast+.044*d);
    vec3 pivot=plate*mix(.931,.41+.38*r,chip);
    float scatter=(.209+1.24*speed)*time;
    vec3 lateral=cross(plate,axis);
    vec3 offset=plate*scatter+lateral*(.29+.51*r)*time;
    offset.y*=.57;
    if(chip>.5){
      // A broken fan of ejecta instead of a radial shell. Material
      // thrown high decelerates at the apex as the core begins to draw.
      float fan=sin(plate.x*4.3+1.71*plate.z+.64*axis.y);
      float outwards=coast*(.397+1.595*speed);
      vec3 jet=vec3(fan*.89+.289*axis.z,.51+.62*plate.y+.23*axis.x,plate.z);
      offset=jet*outwards+(.189+.38*vent)*lateral*time;
      offset.y-=.434*coast*coast;
    }
    // Foreground slabs pass the viewer on either side. The receding
    // hemisphere stays nearer the core, leaving gaps between silhouettes.
    float nearSide=smoothstep(.12,.94,plate.z);
    offset.x+=(.21+.46*speed)*nearSide*time*plate.x;
    offset*=1.-.291*smoothstep(.27,.97,-plate.z);
    offset.y+=.21*fly;
    float retreat=.5-.5*plate.z;
    float depth=retreat*.63+.37*speed;
    float scale=(1.-fly*(.14+.61*depth))/(1.+.146*coast);
    // The seams read at impact, then the exposed edges crumble.
    // Keep only a few larger chips in front of the spray.
    float chipSize=.143+.369*vent*vent;
    scale*=mix(mix(1.,chipSize,smoothstep(.0,.144,d)),smoothstep(.0,.039,d)*1.12,chip);
    vec3 center=pivot+offset;
    // A fixed ballistic range estimate governs the delay for each slab.
    // Ranking by instantaneous radius every frame would change arrival times.
    float distanceKey=min(2.9,length(pivot+plate*(.31+1.48*speed+chip*1.56)+lateral*(.29+.51*r)));
    float start=1.175+.298*distanceKey+.195*r;
    float lengthOfFall=1.027+.464*distanceKey+.515*fract(37.4*r);
    float u=clamp((dt-start)/lengthOfFall,.0,1.);
    if(u>=1.){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float tidal=u*u;
    float angle=tidal*(1.62+2.24*r+1.3*u*u);
    float flatten=smoothstep(.0,.84,u);
    vec3 pole=normalize(vec3(.146,-.948,.286));
    // Shed vertical motion gradually, preserving a spread in inclination.
    center-=pole*dot(center,pole)*flatten*(.68+.25*r);
    center=spin(center,pole,angle);
    center*=1.-tidal;
    scale*=1.-smoothstep(.48,1.,u)*.97;
    turn+=angle*(.72+.62*speed);
    vec3 p=center+scale*spin(position-pivot,axis,turn);
    worldNormal=spin(normal,axis,turn);
    sourcePos=position;
    params=features;
    dynamics=vec3(dt,fly,u);
    float depart=smoothstep(.57,2.17,dt);
    float angular=mix(planetRadius(dt),.134,depart);
    float perspective=1.+fly*(.253*nearSide-.217*retreat)*(1.-flatten);
    vec3 projected=p*angular*perspective;
    relative=projected;
    vec2 uv=projected.xy/flattening(dt)+planetCenter(dt);
    uv.x=uv.x/uAspect+.5;
    vec4 plane=projectionMatrix*modelViewMatrix*vec4(0.,0.,.347+.326*p.z/(1.27+abs(p.z)),1.);
    gl_Position=vec4(uv*2.-1.,plane.z/plane.w,1.);
  }
`,Se=le+T+j+E+qe+K+`
  uniform float uNearCore;
  void main(){
    float dt=dynamics.x,fly=dynamics.y;
    float shadow=(.039+.005*step(3.5,uTier));
    shadow=uNearCore>.5?nearRadius(dt,step(3.5,uTier)):shadow*smoothstep(1.23,2.18,dt);
    vec3 atWell=relative-vec3(.0,uNearCore*nearShift(dt),.0);
    if(dot(atWell,atWell)<shadow*shadow ||
       (atWell.z<.0&&length(atWell.xy)<shadow))discard;
    vec3 N=normalize(sourcePos);
    vec3 normalW=normalize(worldNormal);
    float chip=step(2.5,params.x);
    float reveal=smoothstep(-.067,.211,uReveal);
    if(uTier<2.5)reveal*=dFall(1.75,2.30,uReveal);
    float charge=smoothstep(.218,.539,dt);
    float blast=dLobe((dt-.613)*7.46);
    float cool=dFall(.62,2.42,dt);
    float rim=params.x<.5?dLobe(params.y*13.4)*(.363+.637*fly):.0;
    float heat=charge*(.177+.823*cool);
    vec3 lime=vec3(.385,1.12,.269);
    vec3 melt=vec3(1.32,.527,.079);
    vec3 light=vec3(.88,1.29,.71);
    vec3 c;
    if(params.x<.5){
      c=terrain(N,dt,uTier);
      float lit=sat(dot(normalW,normalize(vec3(.11,.71,.56)))*.61+.472);
      c=mix(c,c*(.37+.65*lit)+vec3(.062,.25,.072)*lit,fly);
      c+=mix(lime,light,.29)*heat*(.49*rim+.108*dLobe(params.y*6.));
      c+=lime*fly*.196*dLobe(normalW.z*4.);
    }else{
      float depth=1.-length(sourcePos);
      vec2 st=vec2(sourcePos.x-.72*sourcePos.z,sourcePos.y+.48*sourcePos.z);
      vec4 fault=dTap(st*10.3+depth*11.4);
      vec4 rock=dTap(st*31.3+fault.zx*1.64+depth*7.3);
      vec4 grit=dTap(st*83.19+rock.xz*2.18);
      float layers=.32*fault.x+.48*rock.r+.2*grit.b;
      float rough=.23+.48*layers+.32*smoothstep(.32,.67,layers)+.19*grit.r;
      float lit=sat(dot(normalW,normalize(vec3(.4,.62,.38)))*.59+.48);
      float hot=dLobe((depth-.234+.17*fault.w+.078*rock.x+.03*grit.g)*37.);
      float vein=dLobe((layers-.486)*22.)*smoothstep(.23,.68,fault.g);
      c=vec3(.011,.018,.023)+vec3(.139,.169,.13)*rough*lit;
      c+=mix(melt,lime,.39*rock.y)*heat*(.22*hot+.263*vein+.07*rough)*(.214+.83*lit);
      c+=lime*dLobe(depth*28.)*.37*rough;
      float embers=sat(.172+.43*lit+.23*grit.r);
      c+=chip*mix(lime,melt,.56*rock.x)*embers*rough*(.24+.493*cool);
      c*=mix(1.,.37+.52*lit,chip);
    }
    float front=sat(.42+.58*normalW.z);
    c+=blast*(.045+.126*rim+.077*front)*light*(1.-.446*chip);
    c*=mix(1.,.62+.65*front,fly);
    c*=.73+.14*step(2.5,uTier)+.13*step(3.5,uTier);
    if(dynamics.z>.0){
      // Heat and erode the tumbling faces as they join the inner disk.
      float near=smoothstep(.32,.89,dynamics.z);
      float lit=sat(.46+.54*dot(normalW,vec3(.44,.54,.71)));
      c+=mix(lime,melt,near)*near*(.09+.46*lit+.36*rim);
      c+=light*near*near*(.056+.27*lit);
    }
    float peak=max(c.r,max(c.g,c.b)),h=max(0.,peak-.76);
    c*=1.-h*h/((.24+h)*max(.001,peak));
    gl_FragColor=vec4(c,reveal);
  }
`;function Fe(s){const n=new Q({uniforms:s,vertexShader:je,fragmentShader:Se,transparent:!0,depthTest:!0,depthWrite:!0,toneMapped:!1,side:Z});n.forceSinglePass=!0;const t=new ee(Te(),n);return t.frustumCulled=!1,t.renderOrder=-1,t.name="Impact crust",t}const Ae=[["B",O],["G",be],["W",we],["U",Le],["R",ze]];class _e extends _{constructor(){super(O,"poly");W(this,"materials",[this.root.material]);W(this,"crust");W(this,"rift",!1);this.root.material.name="Quad/no-B"}setPrint(t,c=!1){var u;super.setPrint(t,c);const g=t.includes("[extract] [poly:0,0,")?1:Number(/\[poly:0,([0-4]),\d+\]$/.exec(t)?.[1]??0),[S,F]=Ae[g];this.root.material=(u=this.materials)[g]??(u[g]=this.variant("Quad/no-"+S,F)),this.rift=S==="W",this.rift&&!this.crust&&(this.crust=Fe({...this.root.material.uniforms,uNearCore:{value:1}}),this.root.add(this.crust)),this.crust&&(this.crust.visible=!1)}update(t){super.update(t),this.crust&&(this.crust.visible=this.rift&&this.root.visible&&t.age<7.18)}dispose(){this.root.material=this.materials[0],this.materials.slice(1).forEach(t=>t.dispose()),this.crust?.geometry.dispose(),this.crust?.material.dispose(),super.dispose()}}export{_e as Spectrum};
