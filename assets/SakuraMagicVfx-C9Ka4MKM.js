var G=Object.defineProperty;var Q=(n,e,t)=>e in n?G(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var l=(n,e,t)=>Q(n,typeof e!="symbol"?e+"":e,t);import{j as F,V as U,M as m,P as f,d as u,aQ as O,ay as A,A as S,c as h,E as Y,D as q,aP as X,I as z,a as $,C as M}from"./three-Dt-ddIHR.js";import{dH as r}from"./index-DUimglN_.js";import{e as H,U as T,G as K}from"./vfxGlslShared-D5Awqc-U.js";import{m as Z}from"./spiritFeathers-xGoIfvuE.js";import{E as J}from"./echoTrack-LtHQ_qFj.js";import{c as ee}from"./VfxTextures-CjdRMiNA.js";import"./BgmPlayer-B3KQUpjw.js";const te=`
// The seal opens from below. Silk is lit along the fold and dissolves
// through its thickness, with the second current passing behind the first.
vec3 slipstream(vec2 p){
  vec3 c=vec3(.084,.019,.076);
  float h=p.y+.11*sin(p.x*4.+drift*.65);
  float air=fbm3(p*vec2(6.,2.)-vec2(0.,drift*.61));
  c+=vec3(.57,.11,.29)*air*air;
  for(int i=0;i<3;i++){
    float k=float(i),sg=i==1?-1.:1.;
    vec2 q=vec2(p.x*sg/A,h);
    float y=h+sin(q.x*1.8+drift*.77+k)*.22;
    float lift=smoothstep(.05+.17*k,1.29+.24*k,t);
    float curve=q.x-.95*sin(3.35*y-drift*1.29+k*1.02);
    float dx=curve+.23*sin(8.*y-drift*1.9+k);
    float sheet=exp(-abs(dx)*3.9)*smoothstep(-.13,.28,dx);
    float rim=exp(-abs(dx)*34.);
    float shine=.32+.68*sq(sin(y*4.2-drift*1.36+k*2.));
    float fil=noise(vec2(dx*29.,y*3.+drift*.48));
    float front=h+1.2-2.53*lift;
    vec3 silk=mix(vec3(1.,.135,.34),vec3(1.,.74,.47),shine);
    float light=(sheet*(.36+.87*fil)+rim*.42)*(.69+shine);
    c+=silk*light*(1.-smoothstep(-.12,.28,front))*(i==0?1.:i==1?full:royal*.66);
    c+=rose*.75*exp(-sq(front*6.)-sq(dx*2.))*crest;
  }
  return c;
}

// A rack focus between two layers of lavender light with a fleeting lens reflection.
vec3 focus(vec2 p){
  vec2 ray=p-vec2(-.70*A,.71);
  float lens=length(ray);
  float rack=.5+.5*cos(drift*1.96+.4);
  float flash=gauss(t-.84,.14)+.28*gauss(t-1.14,.17)*royal;
  float glimmer=gauss(ray.y-.52*ray.x+.049,.03+.15*rack);
  float cloud=fbm3(p*3.7+.12*drift);
  vec3 c=vec3(.043,.038,.117)+vec3(.27,.21,.52)*cloud*cloud;
  c+=vec3(.77,.62,1.)*exp(-lens*2.7)*(.4+flash*1.5+.7*cloud);
  c+=cream*glimmer*(.1+.73*flash)*exp(-abs(ray.x)*2.7);
  float glass=length(p-vec2(.2,-.4)+.052*vec2(cos(drift),sin(drift*.62)));
  c+=vec3(.35,.29,.56)*gauss(glass-.48,.058+.045*rack)*(.18+.46*cloud);
  c+=vec3(.59,.83,1.)*gauss(glass-.5,.013+.02*rack)*.12*full;
  float sweep=p.x+.47*p.y+.93-1.96*smoothstep(.21,1.31,t);
  return c+vec3(.94,.82,1.)*crest*gauss(sweep,.19)*(.21+.62*cloud);
}

// Sword stroke. The charge travels down a crooked channel, then returns
// up a different branch. One softer discharge repeats at long intervals.
vec3 jade(vec2 p){
  vec2 q=vec2(p.x/A,p.y);
  float split=.5+.5*cos(t*1.33);
  float beat=pow(max(.001,split),18.);
  float strike=gauss(t-.54,.15)+gauss(t-1.18,.22)*royal;
  float ion=fbm3(p*vec2(3.,5.)+vec2(.57*drift,.11*t));
  vec3 c=vec3(.008,.07,.078)+vec3(.18,.63,.48)*sq(ion);
  c+=vec3(.0,.51,.38)*sq(ion)*gauss(q.x+.74*q.y,.73)*(1.+strike);
  float field=(q.x+q.y*1.07-.05)+.27*(ion-.38);
  c+=vec3(.31,.94,.78)*gauss(field,.074)*(.12+strike*.56);
  for(int i=0;i<2;i++){
    float side=i==0?1.:-1.;
    float y=side*q.y, x=q.x*side;
    float a=fbm3(vec2(9.*y,.22*t+side*7.))+.101*noise(vec2(95.*y,.28*t));
    float bend=x+y*.65+.28+(a-.49)*.56;
    float spark=sq(1.-smoothstep(.0,.047,abs(bend)));
    float ghost=abs(bend-.43*(y-.60)-.053*sin(46.*y+2.*t));
    float edge=gauss(bend,.010)+.15*gauss(ghost,.007);
    float launch=t-(i==0?0.:.55);
    float k=gauss(y-1.32+2.33*smoothstep(.26,.94,launch),.50)*gauss(launch-.62,.39);
    float sideBeat=i==0?beat:pow(max(.001,1.-split),22.);
    float amp=(.016+.68*sideBeat+strike*.51+k*1.31)*(i==0?1.:full);
    c+=(cream*(spark*.55+edge*1.5)+gold*.59*exp(-abs(bend)*8.))*amp;
  }
  return c;
}

// The horizon, viewing rays and the wave field stay still during the
// reveal. Distance from shore controls wave spacing, never animation speed.
vec3 twilight(vec2 p){
  const float horizon=-.174;
  float h=p.y-horizon;
  float dx=p.x+.763*A;
  float openingSun=gauss(t-.61,.31);
  float after=smoothstep(1.38,3.87,t);
  float air=fbm3(vec2(3.3*p.x-.021*t,4.1*h+.026*t));
  vec3 twilightBlue=mix(vec3(.065,.154,.288),vec3(.016,.047,.134),after);
  vec3 c=mix(twilightBlue,vec3(.018,.034,.088),smoothstep(.09,1.02,h));
  c+=vec3(.13,.26,.44)*air*air;
  float veil=gauss(h-.057-.085*air,.098);
  float farGlow=exp(-abs(h)*5.7)*(.79+.31*air);
  float dusk=.58+.57*openingSun-.25*after;
  c+=vec3(1.,.45,.24)*(farGlow+.43*veil)*dusk*(.50+.50*gauss(dx,.39));
  vec2 sun=vec2(dx,h-.037);
  float r=length(sun);
  c+=vec3(1.,.64,.32)*exp(-r*10.)*(.62+1.58*openingSun);
  c+=cream*(gauss(r,.018)*1.65+gauss(sun.y,.0045)*gauss(dx,.26)*openingSun);
  c+=vec3(.77,.89,1.)*gauss(h,.005)*(.29+.39*openingSun);

  if(h<.004){
    float d=max(-h,0.);
    // Foreshortening at the horizon. Only the local slope changes.
    float z=log(1.+d*5.3);
    vec2 water=vec2(dx*13.6/(.50+d),z*43.);
    float bank=noise(water*vec2(.37,.23));
    float waves=noise(water+vec2(2.5*bank,.24*sin(6.4*bank+.83*t)));
    float fine=noise(water*vec2(2.16,1.98)+vec2(waves*1.4,.29*sin(t*1.26+waves*5.)));
    float glint=waves*.69+fine*.31+.088*sin(t*(1.17+bank)+12.*bank+fine*4.);
    float bits=smoothstep(.49,.87,glint);
    float soft=smoothstep(.28,.78,glint);
    float width=.032+d*.184;
    float ray=dx-.087*d*d;
    float band=gauss(ray+.055*d*(bank-.5),width);
    float skim=gauss(ray,width*1.81);
    // A single widening path from the horizon out into the foreground.
    float arrive=.37+1.02*sqrt(d+.0004);
    float front=gauss(t-arrive,.235);
    float lit=smoothstep(arrive-.14,arrive+.12,t)*(1.-smoothstep(1.52,3.02,t));
    float breath=.33+.13*cos(.79*t+bank*3.6);
    float hot=(2.17*front+.84*lit)*(.54+.27*full+.19*royal);
    float presence=.078+(.16+.68*breath)*smoothstep(.39,1.45,t)+hot;
    vec3 sea=vec3(.014,.046,.088)+vec3(.069,.15,.219)*(.42*bank+.53*soft);
    sea+=vec3(.13,.23,.34)*exp(-d*3.6)*(.43+.63*soft);
    sea+=vec3(.72,.31,.174)*exp(-d*7.4)*dusk;
    sea+=vec3(.20,.41,.63)*bits*(.33+.45*bank);
    sea+=vec3(1.,.43,.13)*skim*(.08+.24*soft)*presence;
    sea+=vec3(1.,.72,.39)*band*(.084+.57*soft+1.89*bits)*presence;
    sea+=cream*bits*skim*(.11+.81*front+lit*.58);
    c=mix(c,sea,1.-smoothstep(-.009,.004,h));
  }
  float guide=smoothstep(1.26,2.86,t);
  vec2 soul=vec2(.763*A+.036*sin(.87*t),.038+.33*guide+.126*sin(.69*t));
  float dist=length(p-soul);
  c+=vec3(.48,.85,1.)*guide*(.38*exp(-dist*19.)+gauss(dist,.008));
  return c;
}

// The visible crescent, bevel and penumbra use one signed distance.
// Open sky is retained on the concave side, even at peak luminance.
vec3 chime(vec2 p){
  vec2 q=p-bellOrigin();
  float d=length(q);
  float wave=0.;
  for(int i=0;i<3;i++){
    float k=float(i),phase=fract((t-.28-k*.43)/5.3);
    float f=d-.116-3.3*phase;
    float s=smoothstep(.0,.038,phase)*(1.-smoothstep(.20,.65,phase));
    wave+=s*(gauss(f,.019)*.37+gauss(f+.043,.088)*.46)*(i==0?1.:i==1?full:royal);
  }
  vec2 smoke=p*vec2(6.,2.2)+vec2(-.82*wave,.29*drift);
  float mist=fbm3(smoke+fbm3(smoke*.71)*1.68);
  vec3 c=vec3(.093,.018,.043)+vec3(.72,.11,.095)*sq(mist);
  c+=gold*wave*(.28+.81*mist)*smoothstep(.02,.32,-q.y);
  vec2 offset=vec2(.047,.017+.004*sin(.8*drift));
  float sd=max(d-.113,.118-length(q-offset));
  float aa=max(.0014,.75*fwidth(sd));
  float shape=1.-smoothstep(-aa,aa,sd);
  float rim=gauss(sd,.0033+aa*.41);
  float shimmer=.45+.55*gauss(q.y-.079*sin(.98*drift),.047);
  // The max of two signed distances overestimates glow beyond the
  // horns. Let only the lit half scatter into the surrounding air.
  float spill=1.-smoothstep(.001,.029,sd);
  float sunward=1.-smoothstep(-.10,.058,q.x+q.y*.36);
  c+=gold*(.25*spill+.30*sunward*exp(-abs(d-.112)*13.)+.12*exp(-d*5.));
  c+=shape*mix(gold,cream,shimmer*.77)*(1.34+.45*mist+.42*crest);
  c+=cream*(rim*(.66+.65*shimmer)+.25*spill*exp(-abs(sd)*56.));
  c+=vec3(.99,.24,.14)*exp(-abs(p.x+.76*A+.068*mist)*14.)*mist*mist;
  return c;
}

vec3 sunrise(vec2 p){
  vec2 q=p-vec2(0.,.36+.17*smoothstep(.07,1.29,t));
  float d=length(q);
  vec2 n=q/max(.001,d);
  float knot=fbm3(n*6.2+vec2(.56*drift,-d*9.));
  float plume=noise(n*20.+knot*3.+d*13.-t*.67);
  float r=d-.258-.043*crest;
  float veil=exp(-abs(r)*5.2);
  float fire=knot*(.55+plume);
  float rim=exp(-abs(r-.023*fire)*50.);
  vec3 c=vec3(.083,.022,.029)+vec3(.78,.19,.03)*veil;
  c+=vec3(1.,.36,.039)*fire*veil*1.83*smoothstep(-.075,.03,r);
  c+=gold*(.49+1.28*fire)*rim+cream*.68*gauss(r,.009);
  c+=vec3(.87,.19,.025)*sq(fbm3(vec2(p.x*5.,p.y*2.4-drift)))*gauss(p.y+.70,.4);
  return c;
}
`,se=`
// Two banks of ruby silk catching light on opposite beats, no wing cutouts.
vec3 ruby(vec2 p){
  float side=sign(p.x);
  float wing=sin(drift*2.29+side*.39+p.y*2.21);
  float unfold=smoothstep(.13,1.13,t);
  vec2 q=vec2(abs(p.x)/A,p.y);
  float v=q.y-.023-.22*q.x;
  float ridge=q.x*(1.12-.14*wing)+.32*v*v+.13*sin(6.*v+.42*drift);
  float f=fbm3(vec2(2.35*ridge-.27*drift,v*4.));
  float fluting=noise(vec2(ridge*34.+f*3.,v*1.7-.34*drift));
  float arc=ridge-.46-.41*unfold+.069*f;
  float face=gauss(arc,.26)*(.62+.38*wing);
  float edge=gauss(arc,.022)*fluting+.34*gauss(arc+.085,.013);
  float split=gauss(v-.26*q.x,.43)+.68*gauss(v+.61,.27);
  vec3 c=vec3(.053,.008,.055)+vec3(.57,.016,.088)*sq(f);
  vec3 irid=mix(vec3(1.,.062,.115),vec3(.87,.19,.57),fluting);
  c+=irid*face*(.58+fluting*fluting*1.6)*split;
  c+=mix(rose,gold,wing*.37+.48)*edge*split*(.69+crest*1.2);
  c+=vec3(.48,.02,.14)*gauss(q.y-.67,.47)*f;
  return c;
}

// The second guardian draws its light downwards. Shimmer is absorbed
// as it reaches the limb, with a travelling blue-green interference fringe.
vec3 reverseSun(vec2 p){
  vec2 q=p-vec2(-.09*A,-.435-.136*smoothstep(.1,1.39,t));
  float d=length(q);
  vec2 n=q/max(.001,d);
  float edge=d-.266+.053*crest;
  float shift=dot(n,vec2(cos(.93*drift),sin(.93*drift)));
  float shaft=fbm3(vec2(5.*n.x+drift*.37,n.y*2.2+d*4.));
  float curtain=fbm3(vec2(p.x*12.+sin(3.*p.y+t*.41)*.79,p.y*2.1+drift*.72));
  vec3 c=vec3(.003,.022,.05)+vec3(.024,.49,.38)*sq(curtain)*smoothstep(-.6,.91,p.y);
  vec3 shine=mix(vec3(.13,.4,1.),vec3(.19,1.,.66),.5+.5*shift);
  float lens=gauss(edge-.065*shaft,.015+.019*shaft);
  c+=shine*(lens*.68+exp(-abs(edge)*7.)*(.18+sq(shaft)*1.75))*(1.+.6*shift);
  c+=shine*gauss(p.x-.35*p.y+.14,.20)*sq(curtain)*.56;
  c*=smoothstep(-.05,.014,edge);
  c+=vec3(.022,.071,.108)*gauss(edge+.041,.056)*(.34+.65*shaft);
  c+=vec3(.53,1.,.89)*gauss(edge,.005)*(.35+.74*shift*shift);
  return c;
}

// A rotating stellar disk seen obliquely, a small wandering planet
// disappearing behind it on the far side of its orbit.
vec3 observatory(vec2 p){
  vec2 q=turn(-inclination)*(p-stellarCentre()*vec2(A,1.));
  vec2 v=vec2(q.x,q.y*3.1);
  float d=length(v);
  vec2 spiral=turn(d*6.7-.62*drift)*v;
  float dust=fbm3(spiral*13.);
  float arm=gauss(spiral.y+.02,.087)*exp(-d*2.4);
  float disc=exp(-d*2.82)*(.31+.96*sq(dust));
  vec3 c=vec3(.018,.014,.081);
  c+=vec3(.31,.16,.58)*sq(fbm3(p*vec2(5.,2.3)+vec2(t*.17,drift*.19)));
  c+=vec3(.31,.47,1.)*(disc+.37*arm)*1.94;
  c+=vec3(.91,.52,1.)*arm*(.38+1.61*dust);
  c+=cream*exp(-length(q)*25.)*(1.86+crest);
  float phase=drift*.85-2.75;
  vec2 planet=q-min(.302,.73*A)*vec2(cos(phase),.32*sin(phase));
  float r=length(planet);
  float lit=smoothstep(.013,.061,length(planet+vec2(.029,.014)));
  vec3 occlusion=mix(vec3(.061,.014,.10),gold,lit);
  c=mix(c,occlusion,(1.-smoothstep(.046,.05,r))*(.71-.28*sin(phase)));
  c+=gold*exp(-abs(r-.048)*92.)*lit;
  float nebulaDust=noise(p*8.+drift*.36);
  float echo=gauss(p.y+.73-.43*p.x,.12);
  c+=vec3(.39,.37,.93)*echo*sq(nebulaDust)*full;
  return c;
}

// Light and shadow meet as two huge, counter-moving limbs close on
// opposite corners. The warm and cool penumbras trade places in the haze.
vec3 covenant(vec2 p){
  float breathe=sin(.77*drift);
  float merge=.32*exp(-2.27*t);
  float fog=fbm3(vec2(p.x*3.6,p.y*4.2)+drift*.09);
  vec3 c=vec3(.019,.011,.043)+vec3(.114,.101,.247)*sq(fog);
  for(int i=0;i<2;i++){
    float s=i==0?1.:-1.;
    vec2 q=p*s-vec2(-.50*A+.058*s*breathe,.48+merge);
    float r=length(q)-.285;
    float driftEdge=dot(q,vec2(cos(.62*drift),sin(.62*drift)))*s;
    float gate=smoothstep(-.14,.15,q.y-q.x*.43);
    float streak=noise(vec2(q.x*14.-t*.34,r*12.));
    vec3 tint=i==0?gold:vec3(.50,.72,1.);
    float rim=exp(-abs(r)*178.);
    float glow=exp(-abs(r)*12.)*(.46+.43*streak);
    c+=tint*(1.12+driftEdge)*(rim*1.63+glow)*gate;
    c+=tint*.48*gauss(q.y-.19+.64*q.x,.21)*sq(fog);
    c+=cream*exp(-abs(r)*44.)*gauss(driftEdge,.079)*gate*(.62+crest);
  }
  return c;
}

// The Star Wand leaves a curved wake. Embers from the first wish
// gather into a star, followed by much fainter travelling glints.
vec3 wish(vec2 p){
  float nebula=fbm3(p*3.4+vec2(.18*t,.16*drift));
  vec3 c=vec3(.069,.035,.17)+vec3(.66,.19,.44)*sq(nebula);
  float x=p.x/A;
  float track=p.y-.767+.172*sq(x-.31)-.030*sin(1.8*x+t*.94);
  float s=-1.42+1.79*smoothstep(.02,.94,t)+.18*sin(.74*t);
  float dx=(x-s)*A;
  float r=length(vec2(dx,track));
  float trail=gauss(track,.033+.065*abs(dx))*smoothstep(-.1,.08,-dx);
  float rain=fbm3(vec2(x*4.,track*57.+.84*drift));
  c+=mix(rose,cream,rain)*(trail*.85+gauss(track,.21)*.26)*(.18+2.35*sq(rain));
  float glint=exp(-39.*r)+.39*exp(-r*6.);
  float star=gauss(dx,.008)*gauss(track,.119)+gauss(track,.008)*gauss(dx,.16);
  vec2 ray=turn(.71)*vec2(dx,track);
  star+=.41*gauss(ray.x,.006)*gauss(ray.y,.092)+.41*gauss(ray.y,.006)*gauss(ray.x,.078);
  c+=cream*(star+glint)*(1.41+crest*1.59);
  c+=rose*sq(nebula)*gauss(p.y+.67+p.x*.72,.22);
  return c;
}
`,B=`
  precision highp float;
  uniform float uBookmark, t, drift, crest, full, royal, opening, A;
  const vec3 rose=vec3(1.,.39,.58), cream=vec3(1.,.88,.67), gold=vec3(1.,.56,.17);
  vec2 bellOrigin(){return vec2(.624*A+.006*sin(.84*drift),.828);}
  // Common projected centre and inclination for the core, satellite and orbiting dust.
  vec2 stellarCentre(){return vec2(0.,.786);}
  const float inclination=.34;
  mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
`,ae=`
  ${B}
  varying vec2 vUv;
  ${H}
  float gauss(float d,float w){return exp(-sq(d/w));}
  ${te}
  ${se}
  vec3 sceneAt(vec2 p){
    if(uBookmark==3.)return slipstream(p);
    if(uBookmark==4.)return focus(p);
    if(uBookmark==5.)return jade(p);
    if(uBookmark==6.)return twilight(p);
    if(uBookmark==7.)return chime(p);
    if(uBookmark==8.)return sunrise(p);
    if(uBookmark==9.)return ruby(p);
    if(uBookmark==10.)return reverseSun(p);
    if(uBookmark==11.)return observatory(p);
    if(uBookmark==12.)return covenant(p);
    return wish(p);
  }
  void main(){
    vec2 p=2.16*(vUv-.5)*vec2(A,1.);
    vec3 light=sceneAt(p)*(.64+.35*full+.18*royal+.31*crest);
    vec3 color=softShoulder(light,.50)+(hash21(gl_FragCoord.xy)-.5)/255.;
    gl_FragColor=vec4(color,opening);
  }
`,oe=`
  ${B}
  uniform vec2 halfView;
  attribute vec4 aSeed;
  varying vec2 vLight;
  varying vec4 vTint;
  varying float vFocus;
  void main(){
    float id=aSeed.x, b=aSeed.y,c=aSeed.z,h=aSeed.w;
    float phase=h*6.283;
    float sg=mod(id,2.)<.5?-1.:1.;
    float closeUp=step(76.,id)*royal;
    float life=fract(b+drift*(.051+.094*c));
    float fall=life*2.34-1.17;
    float twinkle=.5+.5*sin(phase*7.+t*(.9+c*2.12));
    float scale=(.011+.024*c*c)*(1.+closeUp*.92);
    float theta=phase+t*.28;
    float stretch=1.,power=.38+.60*twinkle;
    vFocus=0.;
    vec2 p=vec2(sg*(.56+.37*h+.064*sin(phase+fall*4.)),-fall);
    vec3 hue=cream;
    if(uBookmark==3.){
      p.y=fall;
      p.x=sg*(.64+.28*h+.19*sin(fall*4.4-drift+phase));
      theta=fall*5.7+phase+t*1.53;
      scale*=1.28; stretch=.25+.58*abs(cos(theta*1.42));
      hue=mix(rose,cream,b);
    }else if(uBookmark==4.){
      vFocus=.5+.5*cos(drift*1.96+.4+3.14*step(.6,h));
      p=vec2(sg*(.59+.31*h)+sin(t*.53+phase)*.14,(2.*b-1.)*.96+.063*sin(t*.6+phase));
      scale*=.94+(3.6+.99*c)*vFocus;
      hue=mix(vec3(.67,.75,1.),vec3(1.,.66,.91),h);
      power*=1.-.78*vFocus;
    }else if(uBookmark==5.){
      p.x+=.19*fall;
      stretch=.19;theta=-.46;hue=mix(gold,cream,h);
    }else if(uBookmark==6.){
      p.y=-.21+life*(.64+.32*h)+.04*sin(phase+t*.93);
      power*=.71*smoothstep(1.47,2.71,t)*smoothstep(.23,.61,h);
      p.x+=.046*sin(.74*t+phase*4.);
      hue=mix(vec3(.46,.94,1.),cream,c);
      power*=twinkle;
    }else if(uBookmark==7.){
      float d=length(p*vec2(A,1.)-bellOrigin());
      float ripple=cos(d*13.-8.09*t);
      p.x+=.051*ripple;
      hue=mix(gold,cream,c);power*=.66+.31*ripple;
    }else if(uBookmark==8.){
      p.y=fall;
      p.x+=.17*sin(3.*fall+t+phase);
      theta=phase-.87*t;
      hue=mix(vec3(1.,.22,.037),gold,c);stretch=.36;
    }else if(uBookmark==9.||uBookmark==10.){
      float r=uBookmark==9.?1.:-1.;
      p.y=fall*r;
      p.x+=.12*sin(6.*fall+drift*.92+phase);
      theta=fall*4.3+phase+t*r;
      stretch=.23+.61*abs(sin(theta*1.61));
      hue=r>0.?mix(rose,gold,c):mix(vec3(.14,.83,1.),vec3(.45,1.,.67),h);
      scale*=1.36;
    }else if(uBookmark==11.){
      vec2 m=vec2(cos(phase+drift*(.23+.52*b)),.32*sin(phase+drift*(.23+.52*b)));
      p=stellarCentre()+(turn(inclination)*m)*(.07+min(.46,.92*A)*c)/vec2(A,1.);
      if(id<31.)p=vec2(2.*b-1.,1.9*h-.95);
      hue=mix(vec3(.55,.61,1.),cream,h);
    }else if(uBookmark==12.){
      p.y=sg*fall;
      hue=mix(vec3(.61,.82,1.),gold,smoothstep(-.46,.46,p.y));
    }else{
      if(id<54.){
        p.x=2.44*fract(b+.089*drift)-1.22;
        p.y=.767-.172*(p.x-.31)*(p.x-.31)+.030*sin(1.8*p.x+t*.94)+.25*(h-.5);
      }
      hue=mix(vec3(.9,.63,1.),cream,c);
      power*=.57+.71*twinkle;
    }
    float fade=smoothstep(0.,.089,life)*(1.-smoothstep(.91,1.,life));
    if(uBookmark==11.||uBookmark==4.||(uBookmark==13.&&id<54.))fade=1.;
    vec2 xy=p*halfView*(1.-.15*closeUp);
    vec2 local=turn(theta)*(position.xy*vec2(stretch,1.))*scale*halfView.y;
    vLight=position.xy*2.;
    vTint=vec4(hue,power*fade*opening*(.78+.32*crest));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(xy+local,mix(-.82,.58,closeUp),1.);
  }
`,ie=`
  ${B}
  varying vec2 vLight;
  varying vec4 vTint;
  varying float vFocus;
  void main(){
    vec2 p=vLight;
    float d=length(p);
    float a=exp(-d*d*4.9);
    if(uBookmark==3.||uBookmark==9.||uBookmark==10.){
      float x=p.x+.21*sin(3.*p.y);
      float width=.57*(1.-p.y*p.y)*(.91+.36*p.y);
      a=smoothstep(-.08,.16,width-abs(x))*(.68+.32*exp(-abs(x)*5.));
    }else if(uBookmark==4.){
      float rim=exp(-abs(d-.71)*19.);
      a+=vFocus*(rim*.58+.32*(1.-smoothstep(.6,.81,d)));
    }else if(uBookmark==11.||uBookmark==12.||uBookmark==13.){
      a+=exp(-abs(p.x*p.y)*63.)*(1.-smoothstep(.17,1.,d));
    }
    gl_FragColor=vec4(vTint.rgb,min(1.,vTint.a*a));
  }
`;class le{constructor(){l(this,"root",new F);l(this,"u",{uBookmark:{value:0},t:{value:0},drift:{value:0},crest:{value:0},A:{value:.46},halfView:{value:new U},full:{value:0},royal:{value:0},opening:{value:0}});l(this,"sky",new m(new f(1,1),new u({uniforms:this.u,vertexShader:T,fragmentShader:ae,transparent:!0,depthWrite:!1})));l(this,"specks",new O);l(this,"glow",new u({uniforms:this.u,vertexShader:oe,fragmentShader:ie,transparent:!0,depthWrite:!1,blending:A}));this.root.visible=!1,this.sky.position.z=-.85,this.specks.setIndex(this.sky.geometry.index),this.specks.setAttribute("position",this.sky.geometry.attributes.position);const e=new Float32Array(88*4);for(let s=0;s<88;s++)e.set([s,r(s*9.31+.92),r(s*5.79+.13),r(s*7.6+5.24)],s*4);this.specks.setAttribute("aSeed",new S(e,4));const t=new m(this.specks,this.glow);t.frustumCulled=!1,this.root.add(this.sky,t)}update(e,t){const s=this.u,a=e.age;this.root.visible=!0,s.t.value=a,s.uBookmark.value=t,s.A.value=e.visHalfW/e.visHalfH,s.halfView.value.set(e.visHalfW,e.visHalfH),s.drift.value=.52*a+1.52*(1-Math.exp(-1.89*a)),s.full.value=+(e.level>=3),s.royal.value=+(e.level===4),s.crest.value=Math.exp(-(((a-.92)*2.65)**2))*s.royal.value,s.opening.value=e.level===2?e.burstEnvelope*.81:e.easeRise*.998,this.sky.scale.set(e.visHalfW*2.16,e.visHalfH*2.16,1),this.specks.instanceCount=e.level===4?88:e.level===3?52:21}reset(){this.root.visible=!1,this.u.opening.value=0}dispose(){this.specks.dispose(),this.glow.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose()}}function re(n){const e=h.smoothstep(n,.35,1.5),t=h.smoothstep(n,2.2,3.7);return e*(1-t*(.43-.39*Math.cos((n-2.2)*.68)))}const ne=`
precision highp float;
varying vec2 vUv;
uniform float uAge,uAspect,uMoon,uOpening,uLight,uCrest;
${H}
void main(){
  vec2 p=2.16*(vUv-.5);
  float age=uAge;
  vec2 sky=p*vec2(uAspect,1.);
  float night=uMoon;
  float gust=1.-exp(-2.4*age);
  vec2 wind=vec2(.048*age+.28*gust,.036*age);
  float farAir=fbm3(vec2(sky.x*4.,p.y*9.)+wind);
  float haze=noise(vec2(3.6*sky.x,19.*p.y)+wind*2.3+farAir*.54)*.62+
    noise(vec2(8.1*sky.x,37.*p.y)-wind*.7)*.31;
  float veil=smoothstep(.24,.72,haze);
  vec2 sun=sky-vec2(-uAspect*.74,.86);
  float west=exp(-length(sun)*4.);
  float beam=(sun.x+.44*sun.y)/max(.23,.12-sun.y);
  float silk=noise(vec2(beam*8.+.21*age,.12*age));
  float ray=exp(-sq(beam*1.36))*(.16+silk*silk);
  vec3 afternoon=vec3(.081,.043,.091)+vec3(.41,.21,.24)*farAir*farAir;
  afternoon+=vec3(1.,.74,.52)*(west*1.38+ray*.6)*(.64+veil);
  afternoon+=vec3(.96,.63,.43)*exp(-sq((p.y+.78+.16*p.x)*5.))*.22*veil;

  // A pearl moon behind scrolling cirrus. Both limbs are computed in the
  // same aspect-correct plane, with a narrow lit crescent at first light.
  vec2 m=sky-vec2(.39*uAspect,.794-.08*(1.-night));
  float r=length(m);
  float rad=.140;
  float disc=1.-smoothstep(rad-.003,rad+.003,r);
  float limb=exp(-abs(r-rad)*78.);
  float shade=length(m+vec2(.047+.086*night,-.012));
  float lit=smoothstep(.097,.177,shade);
  float pearl=disc*(.071+lit*(.6+.47*farAir))+.34*limb*lit;
  float vapor=veil*exp(-sq((m.y+.088-.021*p.x)*26.));
  vec3 cool=vec3(.53,.80,1.),silver=vec3(.92,.94,1.);
  vec3 midnight=vec3(.009,.018,.070)+vec3(.065,.116,.23)*farAir*farAir;
  midnight+=cool*(.55*exp(-r*5.)+.37*vapor)*(.64+.66*lit);
  midnight+=silver*pearl*(1.-.9*vapor);
  float trail=sky.x-.43*p.y+.17;
  midnight+=cool*exp(-sq(trail*4.))*sq(haze)*.48;
  float low=exp(-sq((p.y+.75+.106*p.x)*6.2));
  midnight+=mix(cool,vec3(.71,.42,.92),farAir)*low*(.07+.51*sq(haze));
  vec2 q=sky*29.;
  vec2 k=floor(q);
  float h=hash21(k);
  float pin=length(fract(q)-.50+.58*(vec2(h,hash21(k+12.))-.5));
  float twinkle=.50+.45*cos(age*(1.42+2.9*h)+138.*h);
  midnight+=silver*twinkle*exp(-sq(pin*12.))*smoothstep(.77,.97,h)*(1.-disc);
  vec3 col=mix(afternoon,midnight,night);
  float wave=p.y-.10*p.x-1.20+1.84*smoothstep(.44,1.61,age);
  col+=uCrest*silver*exp(-sq(wave*6.))*(.17+.72*sq(veil));
  col=softShoulder(col*uLight,.57)+(hash21(gl_FragCoord.xy)-.50)/255.;
  gl_FragColor=vec4(col,uOpening*(1.-smoothstep(1.,1.08,max(abs(p.x),abs(p.y)))));
}
`,ce=`
  uniform float uAge,uFull,uRoyal,uAspect;
  uniform vec2 uHalf;
  attribute vec4 aFlight,aShape;
  varying vec2 vUv;
  varying vec4 vTurn;
  varying vec2 vAtlas;
  void main(){
    float i=aFlight.x,h=aFlight.y,k=aFlight.z,s=aFlight.w;
    float prime=1.-step(5.5,i);
    float duration=mix(6.98,8.36,k);
    float start=mix(.97+h*4.08,.038+.085*mod(i*2.5,6.),prime);
    float age=max(0.,uAge-start);
    float cycle=floor(age/duration);
    float first=prime*(1.-step(.5,cycle));
    float t=age-cycle*duration;
    float tier=mod(floor(i*.5)+step(.0,-s),3.);
    float span=mix(duration,4.76+.43*h+.61*tier,first);
    float life=clamp(t/span,0.,1.);
    float join=mix(2.68+.51*h,1.13+.32*h+.13*tier,first);
    float nightAtTurn=.57+.39*cos((start+cycle*duration+join-2.2)*.68);
    float rising=uFull*step(.44,mix(nightAtTurn,1.,first))*step(.17,k);
    float wing=smoothstep(join-.40,join+.53,t)*rising;
    float down=min(1.,t/join);
    float fall=down*(2.-down);
    float lift=smoothstep(join+.12,span,t);
    float dip=mix(.79+.82*k,.61+.389*tier+.052*k,first);
    float y=mix(1.05,.84,first)-dip*fall+lift*mix(-1.56,dip+.26,rising);
    float spin=t*(.95+.37*k)+i*2.40+cycle*1.76;
    float front=max(step(.76,h),first*(1.-step(1.5,i)))*uRoyal;
    float lane=.750+.058*sin(spin+.16)+.031*sin(spin*1.67+3.*k);
    float x=s*(lane+.033*(h-.5));
    float phase=t*(1.28+.44*h)+i*2.68+cycle*.86;
    float side=aShape.x;
    // The root changes course before the tip. All phases use local time,
    // so a slow frame cannot inject angular velocity into the next one.
    float u=uv.y;
    float z=u-.5;
    float lag=phase-(.34+.21*k)*u*u;
    float roll=sin(.89*lag+.63*u+1.58*h);
    float tilt=side*(.43*sin(phase)+.29*sin(spin*.73+1.41));
    float lay=aShape.w+.19*sin(spin+.41);
    float angle=tilt+mix(s*.87*k,lay,wing);

    // Quadratic bow, optional reversed lower curve and lifted tip.
    // Derivative supplies the local direction across the vane.
    float bow=side*(aShape.y+.24*sin(lag+.36));
    float twist=aShape.z;
    float curl=side*(.25+.19*cos(lag));
    float tip=max(0.,u-.68);
    float bend=bow*(z*z-.10)+twist*z*(z*z-.15)+curl*tip*tip;
    float slope=2.*bow*z+twist*(3.*z*z-.15)+2.*curl*tip;
    vec2 normal=normalize(vec2(1.,-slope*wing));
    float yaw=roll*(.77+.38*k)+.46*z;
    float breadth=mix(.130,.331,wing)*(1.-.36*sin(wing*3.14159));
    float height=mix(.172,.686-.073*k,wing);
    float turn=position.x*breadth;
    vec2 path=vec2(bend*height*wing,z*height);
    path+=normal*turn*mix(.91,max(.21,cos(yaw)),wing);
    float depth=wing*(turn*sin(yaw)+.03*roll*z);
    float compact=smoothstep(.37,.53,uAspect);
    float size=(.78+.18*h+.18*front)*mix(.77,1.,compact);
    vec3 pos=vec3(path,depth)*size;
    pos.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*pos.xy;
    pos.z+=mix(-.88,.675,front);
    // Leave a little overlap at the gold border, and space for long
    // diagonal tips on the screen edge. Compensate continuously for roll.
    float diagonal=sin(angle);
    x-=s*wing*front*(.015+.049*diagonal*diagonal);
    pos.xy+=vec2(x,y)*uHalf*mix(1.,.82,front);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    vUv=vec2(side>.0?uv.x:1.-uv.x,u);
    // Resolve quadrants once per vertex. Each hand gets a mixture
    // of vanes rather than alternating two identical silhouettes.
    float cell=mod(i+floor(i*.5)+cycle,4.);
    vAtlas=(vec2(mod(cell,2.),floor(cell*.5))+mix(vec2(.01),vec2(.99),vUv))*.5;
    float fade=smoothstep(.0,.13,life)*(1.-smoothstep(.76,1.,life));
    vTurn=vec4(wing,roll*side,fade*(.75+.18*h+.06*front),k);
  }
`,pe=`
  precision highp float;
  uniform sampler2D uQuill;
  uniform float uOpening;
  varying vec2 vUv;
  varying vec4 vTurn;
  varying vec2 vAtlas;
  void main(){
    float wing=vTurn.x;
    float leaf=vUv.y;
    float x=2.*vUv.x-1.+.125*sin(leaf*6.28+vTurn.w*4.);
    float d=sin(leaf*3.14159)*(.72+.27*leaf)-abs(x)-.19*exp(-abs(x)*10.)*smoothstep(.6,1.,leaf);
    float petal=smoothstep(.0,.095,d);
    float quill=texture2D(uQuill,vAtlas).a;
    float feather=quill*(1.22-.22*quill);
    float a=mix(petal,feather,wing)*vTurn.z*uOpening;
    vec3 rose=mix(vec3(1.,.43,.59),vec3(1.,.91,.82),leaf)+.15*exp(-abs(d)*13.);
    float across=2.*vUv.x-1.;
    float ridge=exp(-abs(across)*36.);
    float glint=.50+.5*vTurn.y;
    float cool=smoothstep(-.63,.59,across+.42*vTurn.y);
    vec3 plume=mix(vec3(.38,.52,.75),vec3(.83,.89,1.),cool);
    float silk=exp(-abs(across+.33*vTurn.y)*5.);
    plume+=vec3(.26,.21,.16)*(.55*quill+1.76*ridge+.60*glint+.47*silk);
    gl_FragColor=vec4(mix(rose,plume,wing),a);
  }
`;class he{constructor(){l(this,"root",new F);l(this,"u",{uAge:{value:0},uAspect:{value:.46},uMoon:{value:0},uOpening:{value:0},uHalf:{value:new U},uLight:{value:0},uCrest:{value:0},uFull:{value:0},uRoyal:{value:0},uQuill:{value:null}});l(this,"sky",new m(new f(1,1),new u({uniforms:this.u,vertexShader:T,fragmentShader:ne,transparent:!0,depthWrite:!1})));l(this,"drift",new O);l(this,"paper",new u({uniforms:this.u,vertexShader:ce,fragmentShader:pe,transparent:!0,depthWrite:!1}));this.root.visible=!1,this.sky.position.z=-.85;const e=new f(1,1,3,12);this.drift.setIndex(e.index),this.drift.setAttribute("position",e.attributes.position),this.drift.setAttribute("uv",e.attributes.uv);const t=new Float32Array([1,.88,.09,-.29,-1,.65,.24,.37,-1,.22,1.57,-.18,1,.39,-1.46,-.74,-1,.99,.08,.77,1,.61,.42,-.19,-1,.77,-.2,-.61,1,.3,1.32,.73,1,.74,-.51,-.55,-1,.97,-.12,.18,-1,.28,-1.56,.54,1,.64,.68,-.99]);this.drift.setAttribute("aShape",new S(t,4));const s=new Float32Array(t.length);for(let i=0;i<s.length/4;i++)s.set([i,r(12.52*i+.73),r(6.73*i+7.53),i%2===0?1:-1],i*4);this.drift.setAttribute("aFlight",new S(s,4));const a=new m(this.drift,this.paper);a.frustumCulled=!1,this.root.add(this.sky,a)}prepare(e){var s;const t=(s=this.u.uQuill).value??(s.value=Z());e?.initTexture(t)}update(e){const t=this.u;this.root.visible=!0,t.uQuill.value||this.prepare(),t.uAge.value=e.age,t.uAspect.value=e.visHalfW/e.visHalfH,t.uHalf.value.set(e.visHalfW,e.visHalfH),t.uFull.value=+(e.level>=3),t.uRoyal.value=+(e.level===4),t.uCrest.value=Math.exp(-(((e.age-1.02)*2.9)**2))*t.uRoyal.value,t.uMoon.value=re(e.age)*(.68+.32*t.uRoyal.value),t.uOpening.value=e.level===2?e.burstEnvelope*.79:e.easeRise*.99,t.uLight.value=(e.level===4?1.25:e.level===3?1:.74)*(1-.22*e.breathBlend),this.sky.scale.set(e.visHalfW*2.16,e.visHalfH*2.16,1),this.drift.instanceCount=e.level===4?12:e.level===3?8:4}reset(){this.root.visible=!1,this.u.uOpening.value=0}dispose(){this.sky.material.dispose(),this.sky.geometry.dispose(),this.u.uQuill.value?.dispose(),this.u.uQuill.value=null,this.drift.dispose(),this.paper.dispose()}}const fe=`
precision highp float;
uniform sampler2D uPrint;
uniform vec4 uPose;
uniform float uAge, uPower, uTier, uPage, uFace, uAspect;
varying vec2 vUv;
${K}
void main(){
  // The sheet overfills by 9%. Keep the optical centre clear for the card.
  vec2 p=(vUv-.5)*2.18;
  float x=abs(p.x), y=p.y-.065;
  float right=step(0.,p.x);
  float s=right*2.-1.;
  float farSide=mix(.5,abs(right-uPage),smoothstep(.0,.21,x));
  float t=max(0.,uAge-farSide*mix(.212,.168,uPage));
  vec2 pose=mix(uPose.xy,uPose.zw,farSide);
  float full=step(2.5,uTier), royal=step(3.5,uTier);
  float part=smoothstep(.025,.59,t);
  float flash=exp(-sq((t-.64)*4.));
  float roll=sin(t*1.16+.3)*.58 + .31*sin(.56*t+1.2);
  float turn=pose.x*s;
  float height=y+.27*pose.y-.04*roll;
  float bend=.32*sq(height)+.063*height*s;
  float width=.20+.023*roll+.14*turn;
  float hinge=.82-.38*sq(1.-part)+.068*turn-.018*roll;
  float u=(x-hinge+bend*.28)/max(.115,width);
  float surface=u+.20*u*abs(u)+bend*1.6;
  float gate=1.-smoothstep(.43,.96,abs(height));
  float relay=smoothstep(.10,.48,t)*mix(1.,mix(.24,.85,royal),farSide);
  vec3 sky=mix(vec3(.014,.035,.067),vec3(.055,.027,.084),uPage);
  vec3 glass=mix(vec3(.32,.78,.82),vec3(.96,.54,.74),uPage);
  vec3 pearl=mix(vec3(1.,.83,.58),vec3(.64,.89,1.),uPage);
  vec3 col=sky*(.52+.5*noise(p*3.+vec2(t*.08,.15)));
  // Two offset reflections of the same moving window on the silver backing.
  float scan=height+.36*(x-.76)+.61*roll+.34*turn-1.1*sq(1.-part);
  float shade=exp(-sq(scan*4.5))+.31*exp(-sq((scan-.21)*8.));
  float fleck=exp(-sq(scan*18.));
  float light=shade+.24*fleck;
  float pane=exp(-sq(surface*.80));
  col+=glass*(.18+.41*light)*pane*gate;
  col+=pearl*exp(-sq((surface+.56)*2.4))*(.036+.17*light)*gate;
  // Only the illustration between the engraved borders. No reflected
  // lettering. The echo catches the opposite side of the moving print.
  if(uFace>.001 && full>.5 && gate>.001 && abs(u)<1.55){
    // Use the print's real proportions even when a facet turns edge-on.
    float local=x-.81+.043*roll+.164*turn*(1.-2.*farSide)+.13*sq(height);
    vec2 art=vec2(.50-s*local*uAspect*1.22,
      .608+height*.50+.008*u*u+.056*pose.y);
    float mask=(1.-smoothstep(.75,1.53,abs(u)))*(1.-smoothstep(.18,.30,abs(art.x-.5)))*
      smoothstep(.26,.44,art.y)*(1.-smoothstep(.77,.812,art.y));
    vec3 ink=texture2D(uPrint,clamp(art,vec2(.2,.26),vec2(.80,.815)),.64).rgb;
    float silver=sqrt(max(0.,dot(ink,vec3(.245,.65,.105))));
    vec3 image=mix(glass,pearl,.33+.32*light)*silver*smoothstep(.13,.89,silver);
    float parallax=min(1.,length(uPose.xy-uPose.zw)*1.6);
    float exposure=.36+.26*flash+.30*shade+.19*abs(turn)+.14*parallax;
    col=mix(col, image*exposure+col*.61, mask*gate*uFace*relay);
  }
  // Let the returning image dissolve into the glass. Only the upper
  // and lower arcs carry the sharp reflection, outside the portrait.
  float fold=abs(y)-.78+.29*x*x-.052*roll-.11*pose.y+.29*sq(1.-part);
  float sweep=x-.53-.37*sin(1.64*t+.44)-turn*.3;
  float glint=exp(-sq(sweep*5.2));
  col+=mix(glass,pearl,glint)*(.15+glint*.95)*royal*
    (exp(-abs(fold)*132.)+.26*exp(-abs(fold)*19.))*smoothstep(.02,.46,x)*smoothstep(.42,.63,abs(y));
  // Counter-travelling patch of light. T2 gets only this one pass.
  float sweepY=y-1.32+2.6*smoothstep(.06,1.38,t)+.46*(x-.65);
  col+=mix(glass,pearl,.52)*(.43*exp(-sq(6.*sweepY))+.16*exp(-sq(sweepY*22.)))
    *smoothstep(.30,.84,x);
  float edge=1.-smoothstep(.975,1.09,max(x,abs(p.y)));
  col+=glass*flash*.12*smoothstep(.02,.44,x);
  gl_FragColor=vec4(softShoulder(col,.49), edge*uPower);
}
`;class ue{constructor(){l(this,"track",new J);l(this,"uniforms",{uPrint:{value:null},uPose:{value:this.track.pose},uAge:{value:0},uPower:{value:0},uTier:{value:0},uPage:{value:0},uFace:{value:0},uAspect:{value:.46}});l(this,"mesh",new m(new f(1,1),new u({vertexShader:T,fragmentShader:fe,uniforms:this.uniforms,transparent:!0,depthWrite:!1})));this.mesh.position.z=-.85,this.mesh.visible=!1}reset(){this.track.clear(),this.mesh.visible=!1,this.uniforms.uPrint.value=null,this.uniforms.uPower.value=this.uniforms.uFace.value=0}update(e){const t=this.uniforms;this.mesh.visible=!0,this.mesh.scale.set(e.visHalfW*2.18,e.visHalfH*2.18,1),t.uAspect.value=e.visHalfW/e.visHalfH,t.uPage.value=e.profile?.series==="sakura"?1:0,t.uAge.value=e.age,t.uTier.value=e.level,t.uPower.value=e.level===2?.69*e.burstEnvelope:e.easeRise*(.96-(e.level===4?.1:.21)*e.breathBlend)}follow(e,t,s){const a=this.uniforms;a.uPrint.value=s;const i=Math.cos(t.y)*Math.cos(t.x);a.uFace.value=s?h.smoothstep(i,.06,.82):0,this.track.move(e,Math.sin(t.y),Math.sin(t.x),a.uPage.value?.168:.212)}dispose(){this.reset(),this.mesh.material.dispose(),this.mesh.geometry.dispose()}}const ve={mirror:1,shield:2,twin:3,libra:4,maze:5,loop:6,through:7,lock:8},me=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,de=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uOpacity, uSurge, uAspect, uFacet, uPage, uTravel;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = p * 2.03 + vec2(3.7, 1.9); a *= 0.48; }
    return v;
  }
  // Soft photographic out-of-focus cherry-blossom bokeh disc (strictly ascending smoothstep)
  float bokehDisc(vec2 p, vec2 c, float rad) {
    float d = length(p - c);
    return (1.0 - smoothstep(rad * 0.52, rad, d)) * (0.72 + 0.28 * smoothstep(rad * 0.45, rad * 0.85, d));
  }

  void main() {
    if (uFacet > 0.5) {
      vec2 q = (vUv-0.5)*2.0;
      float t = uTravel;
      float x = abs(q.x), y = q.y;
      float edge = 1.0 - smoothstep(0.86,1.0,max(x,abs(y)));
      float side = q.x < 0.0 ? -1.0 : 1.0;
      float gleam, v, power;
      if (uFacet < 2.5) {
        // Convex meniscus expands to absorb the impact, then slowly relaxes.
        v = length(q*vec2(1.0,0.75))-0.70 + 0.31*exp(-t*3.9) + 0.026*cos(t*1.6+y*4.0);
        gleam = y-0.57*sin(t+side*0.83);
        power = 0.96;
      } else if (uFacet < 4.5) {
        // Synchronous twins and alternating weights on the balance.
        float phase = uFacet < 3.5 ? 1.0 : side;
        gleam = y - phase * 0.53*sin(t*2.05);
        v = x - 0.67 + 0.19*gleam*gleam - 0.04*sin(t*4.0);
        power = 1.0;
      } else {
        float depth = uFacet < 5.5 ? max(x,abs(y)*0.87) : length(q*vec2(1.0,0.83));
        if (uFacet > 6.5) depth = abs(q.x + 0.42*y);
        v = depth-0.66 + 0.17*sin(t*1.8+1.2*y);
        gleam = y + 0.46*sin(t+side*2.1);
        power = 0.88;
      }
      float gem = exp(-ppSq(gleam*3.18));
      float core = exp(-abs(v)*98.0) + 0.25*exp(-abs(v)*16.0);
      float echo = exp(-abs(v-0.062)*30.0) * smoothstep(-0.5,0.62,side*y+0.27);
      float spread = exp(-abs(v+0.022)*7.5);
      vec3 tint = mix(vec3(0.41,0.80,0.95),vec3(1.0,0.52,0.74),uPage);
      vec3 glint = mix(vec3(1.0,0.84,0.50),vec3(0.54,0.95,1.0),uPage);
      vec3 c = tint*spread*(0.28+gem*0.55) + glint*echo*0.62
        + mix(glint,vec3(1.0),gem)*core*(0.46+1.15*gem);
      gl_FragColor = vec4(c/(0.8+0.38*max(c.r,max(c.g,c.b))), edge*uOpacity*power);
      return;
    }
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.68, 2.68);
    float r = length(p * vec2(1.0, 0.78));

    // Delicate dappled spring light shafts slanting through cherry boughs from upper right
    float slant = (p.x * 0.74 + p.y * 0.44) * 4.4;
    float shaftNoise = fbm(p * 1.85 + vec2(-uTime * 0.12, uTime * 0.08));
    float shaft = pow(max(0.0001, sin(slant + uTime * 0.34 + shaftNoise * 2.1) * 0.5 + 0.5), 3.4);
    float upperLight = smoothstep(-0.85, 1.15, p.y) * (1.0 - smoothstep(0.24, 1.48, r));

    // Layered out-of-focus blossom bough bokeh framing top-left, top-right & lower corners
    float sway = sin(uTime * 0.55) * 0.04;
    float boughBokeh =
        bokehDisc(p, vec2(-0.82 + sway, 1.12), 0.42) * 0.46
      + bokehDisc(p, vec2(-0.46 + sway * 0.7, 1.24), 0.34) * 0.38
      + bokehDisc(p, vec2(0.84 - sway, 1.16), 0.46) * 0.50
      + bokehDisc(p, vec2(0.42 - sway * 0.6, 1.28), 0.32) * 0.36
      + bokehDisc(p, vec2(-0.88 - sway * 0.5, -1.16), 0.38) * 0.30
      + bokehDisc(p, vec2(0.86 + sway * 0.5, -1.12), 0.40) * 0.32;

    float boughCloud = fbm(p * 2.3 + vec2(uTime * 0.09, -uTime * 0.06));
    float topBough = smoothstep(0.42, 1.28, p.y + (boughCloud - 0.5) * 0.40) * smoothstep(0.32, 0.80, boughCloud) * 0.40;
    float breeze = (1.0 / (1.0 + ppSq((p.y - sin(p.x * 1.45 - uTime * 0.55) * 0.48 - 0.12) * 4.8))) * (0.35 + 0.65 * shaftNoise) * 0.24;

    float intensity = shaft * upperLight * (0.48 + uSurge * 0.22) + topBough + boughBokeh * (0.58 + 0.36 * boughCloud) + breeze;
    float alpha = clamp(intensity * uOpacity * 0.68, 0.0, 0.62);
    if (alpha < 0.008) discard;

    vec3 col = mix(vec3(0.94, 0.48, 0.68), vec3(1.0, 0.80, 0.90), clamp(topBough + boughBokeh * 0.75, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.94, 0.78), clamp(shaft * upperLight * 0.82 + breeze * 0.4, 0.0, 1.0));
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(col * 1.04, alpha);
  }
`,ge=`
  varying vec2 vUv;
  varying vec3 vNormal, vViewPos, vInstColor;
  void main() {
    vUv = uv;
    vInstColor = instanceColor;
    vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,ye=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormal, vViewPos, vInstColor;

  void main() {
    vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    float baseTaper = smoothstep(0.0, 0.34, p.y);
    float widthEnv = sin(clamp(p.y, 0.0, 1.0) * 3.14159) * (0.68 + 0.42 * baseTaper);
    float notch = exp(-abs(p.x) * 9.5) * smoothstep(0.76, 1.0, p.y) * 0.24;
    float edgeDist = widthEnv - abs(p.x) - notch;
    if (edgeDist < 0.0) discard;

    float veins = pow(max(0.0001, sin((abs(p.x) * 8.0 - p.y * 2.4) * 3.14159) * 0.5 + 0.5), 10.0) * 0.22;
    vec3 n = normalize(vNormal + vec3(1e-5));
    vec3 v = normalize(vViewPos + vec3(1e-5));
    float sss = pow(max(0.0001, 1.0 - abs(dot(n, v))), 1.5);
    float topLit = clamp(dot(n, normalize(vec3(0.45, 0.82, 0.42))) * 0.5 + 0.5, 0.0, 1.0);
    float rimSheen = 1.0 / (1.0 + ppSq(edgeDist * 14.0)) * 0.32;

    vec3 baseRose = vInstColor * vec3(0.92, 0.64, 0.76);
    vec3 tipPearl = mix(vInstColor, vec3(1.0, 0.96, 0.98), 0.58);
    vec3 col = mix(baseRose, tipPearl, smoothstep(0.10, 0.88, p.y));
    col = mix(col * 0.88, col * vec3(1.08, 1.04, 1.0), clamp(topLit * 0.6 + sss * 0.55, 0.0, 1.0));
    col += vec3(1.0, 0.95, 0.92) * (sss * 0.28 + veins * 0.16 + rimSheen);

    float alpha = clamp(smoothstep(0.0, 0.14, edgeDist) * uOpacity, 0.0, 0.94);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,v=46,b=34;function xe(){const n=new f(.22,.28,3,4),e=n.attributes.position;for(let t=0;t<e.count;t++){const s=e.getX(t),a=e.getY(t),i=s/.11,p=a/.14;e.setZ(t,(1-p*p*.65)*.042-i*i*.028)}return n.computeVertexNormals(),n}class Te{constructor(){l(this,"root",new F);l(this,"bookmarks",new le);l(this,"snowRabbit",new he);l(this,"mirror",new ue);l(this,"canopyMesh");l(this,"canopyMat");l(this,"petalMesh");l(this,"petalMat");l(this,"pollenMesh");l(this,"pollenMat");l(this,"pollenTex");l(this,"petals",[]);l(this,"pollens",[]);l(this,"dummy",new Y);l(this,"active",!1);this.canopyMat=new u({vertexShader:me,fragmentShader:de,uniforms:{uTime:{value:0},uOpacity:{value:0},uSurge:{value:0},uAspect:{value:.46},uTravel:{value:0},uFacet:{value:0},uPage:{value:0}},transparent:!0,blending:A,depthWrite:!1,side:q}),this.canopyMesh=new m(new f(1,1),this.canopyMat),this.canopyMesh.position.set(0,0,-.92),this.petalMat=new u({vertexShader:ge,fragmentShader:ye,uniforms:{uOpacity:{value:0}},transparent:!0,blending:X,depthWrite:!1,side:q}),this.petalMesh=new z(xe(),this.petalMat,v),this.petalMesh.frustumCulled=!1,this.pollenTex=ee(),this.pollenMat=new $({map:this.pollenTex,color:"#FFEEC2",transparent:!0,opacity:0,blending:A,depthWrite:!1,side:q}),this.pollenMesh=new z(new f(.13,.13),this.pollenMat,b),this.pollenMesh.frustumCulled=!1;const e=[new M("#FF9EC4"),new M("#FFC6DD"),new M("#FFE6F0"),new M("#FFB0CF")];for(let t=0;t<v;t++){this.petalMesh.setColorAt(t,e[t%e.length]);const s=t%2===0?-1:1;this.petals.push({x:0,baseX:s*1.62,side:s,y:0,z:-.82,vx:-.18,vy:-.32,flutterFreq:1.3+r(t*4.9)*.9,flutterAmp:.24+r(t*7.7)*.22,spinPhase:r(t*11.3)*Math.PI*2,scale:.85,phase:r(t*19.3)*Math.PI*2,delay:0,isForeground:t%6===0,keepInBreath:t%2===0})}this.petalMesh.instanceColor&&(this.petalMesh.instanceColor.needsUpdate=!0);for(let t=0;t<b;t++)this.pollens.push({x:0,y:0,z:-.78,vy:.26,scale:.55,phase:r(t*15.7)*Math.PI*2,keepInBreath:t%2===0});this.root.add(this.bookmarks.root,this.snowRabbit.root,this.mirror.mesh,this.canopyMesh,this.pollenMesh,this.petalMesh),this.root.visible=!1}resetSubLayers(){this.bookmarks.reset(),this.snowRabbit.reset(),this.mirror.reset(),this.canopyMesh.visible=!0,this.canopyMat.uniforms.uOpacity.value=0,this.canopyMat.uniforms.uSurge.value=0,this.petalMat.uniforms.uOpacity.value=0,this.pollenMat.opacity=0,this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix();for(let e=0;e<v;e++)this.petalMesh.setMatrixAt(e,this.dummy.matrix);for(let e=0;e<b;e++)this.pollenMesh.setMatrixAt(e,this.dummy.matrix);this.petalMesh.instanceMatrix.needsUpdate=!0,this.pollenMesh.instanceMatrix.needsUpdate=!0}trigger(e,t,s){this.resetSubLayers(),this.active=!0,this.root.visible=!0;for(let a=0;a<v;a++){const i=this.petals[a],p=a%2===0?-1:1,d=a%3,k=d===0?1.85:d===1?.1:-1.65;i.side=p,i.baseX=p*(1.58+r(a*4.7+s)*.72),i.x=i.isForeground?i.baseX:(r(a*5.3+s)-.5)*4.8,i.y=k+(r(a*6.7+s)-.5)*1.45,i.z=i.isForeground?.58+r(a*9.3)*.14:-.84+r(a*8.9)*.1,i.vx=-.14-r(a*2.9)*.26,i.vy=-.24-r(a*3.7)*.24,i.scale=i.isForeground?.78+r(a*11.1)*.42:.64+r(a*11.1)*.66,i.delay=r(a*4.1)*.22}for(let a=0;a<b;a++){const i=this.pollens[a],p=a%2===0?-1:1;i.x=p*(1.02+r(a*7.3+s)*1.5),i.y=-3.1+r(a*9.1+s)*6.2,i.z=-.78+r(a*11.9)*.08,i.vy=.2+r(a*13.7)*.3,i.scale=.45+r(a*17.1)*.78}}update(e){if(!this.active)return;if(e.profile?.series==="sakura"&&e.profile.subject==="yukito"){this.canopyMesh.visible=this.petalMesh.visible=this.pollenMesh.visible=!1,this.snowRabbit.update(e);return}if(e.profile?.bookmark){this.canopyMesh.visible=this.petalMesh.visible=this.pollenMesh.visible=!1,this.bookmarks.update(e,e.profile.bookmark);return}const t=e.level===4,s=e.level===3,a=t?1:s?.78:.48,i=t||s?e.breathFloor*e.breathBlend*(.88+.12*Math.sin(e.elapsed*1.2)):0,p=Math.max(e.burstEnvelope,i)*a,d=Math.max(2.4,e.visHalfW*2.48),k=Math.max(4.4,e.visHalfH*2.48);this.canopyMesh.scale.set(d,k,1),this.canopyMat.uniforms.uAspect.value=d/k;const w=ve[e.profile?.subject??""]??0,P=e.profile?.series==="sakura";if(this.canopyMat.uniforms.uFacet.value=w,this.petalMesh.visible=this.pollenMesh.visible=!w,w===1){this.canopyMesh.visible=!1,this.mirror.update(e);return}if(w){const c=e.age*.68+1.52*(1-Math.exp(-e.age*2.05));this.canopyMat.uniforms.uTravel.value=P?.75+c*1.15:c,this.canopyMat.uniforms.uPage.value=P?1:0,this.canopyMat.uniforms.uOpacity.value=Math.min(.94,p*1.12);return}this.canopyMat.uniforms.uTime.value=e.elapsed,this.canopyMat.uniforms.uSurge.value=e.burstEnvelope,this.canopyMat.uniforms.uOpacity.value=h.clamp(p*(t?.86:s?.68:.42),0,.86),this.petalMat.uniforms.uOpacity.value=h.clamp(p*.96,0,.96);const R=t?v:s?28:10,C=h.lerp(.95,.5,e.breathBlend),L=e.cardAspect==="standard_tcg"?1.44:1.28;for(let c=0;c<v;c++){const o=this.petals[c],g=e.age-o.delay,y=o.keepInBreath?1:e.nonKeeperFade;if(c>=R||o.isForeground&&!t||g<=0||y<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.petalMesh.setMatrixAt(c,this.dummy.matrix);continue}const E=h.clamp(g/.24,0,1),x=e.elapsed*o.flutterFreq+o.phase,D=Math.cos(x)*o.flutterAmp,N=1-.32*Math.abs(Math.cos(x));if(o.y+=o.vy*N*C*e.dt,o.isForeground){const j=o.side*Math.max(L+.14,Math.abs(o.baseX));o.x=j+Math.sin(x)*.12,o.y<-3.5&&(o.y=3.55)}else o.x+=(o.vx+D)*C*e.dt,o.y<-3.5&&(o.y=3.55,o.x=(r(c*5.3+e.elapsed)-.5)*4.8),o.x<-2.75?o.x=2.68:o.x>2.75&&(o.x=-2.68);const V=-Math.sin(x)*.62-.18,I=Math.cos(x*1.15+o.spinPhase)*.68,W=e.elapsed*.42*(c%2===0?1:-1)+o.spinPhase;this.dummy.position.set(o.x,o.y,o.z),this.dummy.rotation.set(I,W,V),this.dummy.scale.setScalar(o.scale*E*y),this.dummy.updateMatrix(),this.petalMesh.setMatrixAt(c,this.dummy.matrix)}this.petalMesh.instanceMatrix.needsUpdate=!0,this.pollenMat.opacity=h.clamp(p*.84,0,.86);const _=h.lerp(1,.55,e.breathBlend);for(let c=0;c<b;c++){const o=this.pollens[c],g=o.keepInBreath?1:e.nonKeeperFade;if(g<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.pollenMesh.setMatrixAt(c,this.dummy.matrix);continue}o.y+=o.vy*_*e.dt,o.y>3.3&&(o.y=-3.1);const y=o.scale*(.42+.58*Math.sin(e.elapsed*3.1+o.phase))*e.easeRise*g;this.dummy.position.set(o.x+Math.sin(e.elapsed*1.3+o.phase)*.14,o.y,o.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(y,y,1),this.dummy.updateMatrix(),this.pollenMesh.setMatrixAt(c,this.dummy.matrix)}this.pollenMesh.instanceMatrix.needsUpdate=!0}clear(e){this.active=!1,e||(this.mirror.reset(),this.snowRabbit.reset(),this.bookmarks.reset()),e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bookmarks.dispose(),this.snowRabbit.dispose(),this.mirror.dispose(),this.canopyMesh.geometry.dispose(),this.canopyMat.dispose(),this.petalMesh.geometry.dispose(),this.petalMat.dispose(),this.pollenMesh.geometry.dispose(),this.pollenMat.dispose(),this.pollenTex.dispose()}}export{Te as SakuraMagicVfx};
