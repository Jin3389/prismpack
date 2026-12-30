import{l as e}from"./electric-DJ6Rompv.js";import{bedWithResponse as o,fragments as t}from"./body-DebDfl0j.js";import{t as l}from"./tide-CYgNxkNN.js";import"./response-M7EEiyak.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-fTMinpuk.js";import"./index-BZtfIRdb.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DneaDREV.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Bb_GppB6.js";import"./ProofRedraw-DtKgzPQi.js";const c=l+e+`
  const vec3 indigo=vec3(.064,.109,.252);
  const vec3 cobalt=vec3(.102,.326,1.12);
  const vec3 ice=vec3(.351,.826,1.18);
  const vec3 white=vec3(1.18,1.07,1.02);
  float groundHit(Cast c){
    return impulse(c)*rankPower(c)*envelope(beatTime(c)-.67,.025,.48);
  }
  float returnHit(Cast c){
    return impulse(c)*c.high*envelope(beatTime(c)-.933,.042,.63);
  }
`,a=`
    float radius=length(q);
    float tick=beatTime(c)-.66-radius*1.27;
    float surge=rankPower(c)*impulse(c)*envelope(tick,.032,.42);
    float recoil=c.high*impulse(c)*envelope(tick-.267,.037,.64);
    float cool=c.full*smoothstep(.72,1.54,c.t)*(.19+.11*c.high+.109*sin(2.2*c.t-27.*radius));
    float ember=c.high*envelope(beatTime(c)-2.06-radius*1.73,.16,.48);
    float burn=surge+.8*recoil+.54*cool+.58*ember;
    float inside=dFall(-.005,.014,p.y);
    vec3 discharge=ice*(.44+.62*albedo)+white*.41*bevel;
    col*=mix(vec3(1.),vec3(.44,.57,.89),inside);
    col+=discharge*inside*(bevel+cut*.83+berm*.28)*burn;
    float lip=abs(radius-.031-.009*(flake.w-.5));
    col+=inside*(ice*edgeLight(lip,.0038)+cobalt*dSoft(36.*lip))*burn;
    col+=ice*inside*chip*(.4*berm+.7*cut)*envelope(tick,.046,.095);
`,S=o(a,c)+t+`
  vec3 thunderhead(vec2 p,Cast c,float build,float flash){
    float y=(p.y-horizon())/roomScale();
    float x=p.x;
    vec2 uv=vec2(4.8*x-.059*c.t,9.4*y-.052*c.t)+c.s;
    vec4 w=billow(uv,.16*c.t);
    vec4 cloud=billow(1.74*uv+.81*w.rg,c.t*.26);
    vec4 lace=dTap(uv*21.+1.94*cloud.zx);
    // A torn window between two banks of rolling cloud. The upper lip
    // catches the colder light and the nearer one occludes the forks.
    float dent=.32*(w.x-.5)+.18*(cloud.w-.49)+.043*(lace.y-.51);
    float bed=y+.046+.058*sin(15.*x+.3*c.t)+dent*.69;
    float veil=y-.064+.10*x+.193*(cloud.x-.5)+.163*(w.b-.5)+.047*(lace.w-.5);
    float opening=smoothstep(-.079,.032,bed)*dFall(-.05,.066,veil);
    float core=dSpot(vec2(7.8*x+w.r-.47,17.*(y-.094*x)));
    float lip=.82*dLobe((veil+.005)*29.)+.55*dLobe(bed*39.);
    float distant=dLobe((veil-.051)*39.);
    float pulse=beatTime(c);
    float sheet=c.high*(envelope(pulse-1.87,.11,.22)+.65*envelope(pulse-2.21,.061,.28));
    float glow=.49*build+flash*.33+.21*sheet;
    float rim=(.47+.43*lace.y+.38*cloud.x)*lip;
    vec3 col=vec3(.005,.009,.029)+indigo*(.05+.6*w.g+.11*cloud.x);
    col+=vec3(.433,.503,.729)*(.077+.27*glow)*rim;
    col+=vec3(.672,.31,.174)*(.21+.34*flash)*distant*(.49+cloud.z);
    col+=opening*(indigo+.34*cobalt*cloud.g)*(.31*core+.29+glow*.57);
    col+=ice*(.093+glow*.49)*core*opening*(.34+cloud.r);
    col+=white*opening*core*core*(.08*build+.29*flash+.061*sheet);
    if(c.high>.5){
      float event=step(1.34,pulse)+step(2.06,pulse);
      float key=c.s+5.84*event;
      float d=y-.095*x-.018*sin(24.*x+key)-.83*channelOffset(x*.84,key);
      float heat=1.13*sheet+flash+.68*envelope(pulse-.549,.13,.26);
      // The gap breathes across cloud banks even between return strokes.
      // Shade each bank separately so the light stays behind its lip.
      float glimmer=.23+.13*sin(2.41*c.t+9.*x)+.06*sin(5.3*c.t-x*23.);
      float inside=dLobe((bed-.037)*26.)*dLobe((veil+.016)*12.);
      col+=(ice*inside+cobalt*rim*.41)*glimmer*(.46+.81*cloud.g);
      float fork=d+.068*sin(11.*x)*smoothstep(.0,.14,abs(x));
      col+=(white*edgeLight(d,.00163)+cobalt*.39*dSoft(88.*d)+ice*.79*edgeLight(fork,.00085))
        *heat*(.29+.71*opening)*dLobe(x*5.);
    }
    return col;
  }
  // The leader forks at fixed points on the same bolt. A shorter branch
  // cannot float free even when the main stem changes between discharges.
  vec3 leader(vec2 p,Cast c,float side,float lag,float seed){
    float local=beatTime(c)-lag;
    if(local<-.22||local>.43)return vec3(.0);
    float h=ground()-.024;
    float span=1.022-h;
    float v=(1.022-p.y)/span;
    if(v<=.0||v>=1.)return vec3(.0);
    float hand=side*p.x;
    float contact=local+.15*(1.-v);
    float starter=envelope(contact,.018,.081);
    float reply=envelope(local-.027*(1.-v),.016,.17);
    float after=envelope(local-.139,.027,.247);
    float intensity=.26*starter+reply+.23*after;
    float crown=smoothstep(.065,.272,v);
    float foot=dFall(.879,1.014,v);
    float line=mix(.034+.024*sin(seed),shoulder(),crown)*foot;
    float room=.33+.84*(1.-crown*foot);
    if(abs(hand-line)>.21)return vec3(.0);
    float drift=channelOffset(v,seed)*room;
    float arc=hand-line-drift;
    float heat=1.-.31*cos(v*46.+seed);
    float thread=edgeLight(arc,.0021*heat);
    float corona=dSoft(74.*arc);
    vec3 col=white*(1.63*thread+.49*dLobe(322.*arc))+ice*corona*.94+cobalt*dSoft(21.*arc)*.56;
    // Forks at different scales in the billows and near the ground.
    for(int i=0;i<3;i++){
      float j=float(i);
      float start=i==0?.053:i==1?.157:.864;
      float len=i==0?.154:i==1?.101:.106;
      float f=(v-start)/len;
      if(f<=.0||f>=1.)continue;
      float spread=(i==0?.139:i==1?-.189:.134)*f;
      float branch=arc-spread-.63*channelOffset(v*1.21,seed+3.2+j)*smoothstep(.0,.21,f);
      col+=(ice*edgeLight(branch,.00084)+cobalt*.42*dSoft(branch*166.))*dFall(.29,1.,f);
    }
    return col*(.51+.88*intensity)*intensity*dFall(.98,1.,v);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float tick=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float a=groundHit(c),b=returnHit(c);
    float build=power*envelope(tick-.531,.48,.34);
    float light=c.full*(.26+.19*c.high+.1*sin(2.03*c.t));
    vec3 col=vec3(.009,.016,.049);
    vec4 mist=billow(p*vec2(6.4,3.9)+c.s, .29*c.t);
    col+=indigo*(.06+.55*mist.z)+cobalt*(light*.26+build*.46)*mist.x;
    float top=smoothstep(horizon()-.275,horizon()-.055,p.y);
    if(top>.0)col=mix(col,thunderhead(p,c,build+light,a+b),top);
    vec2 base=p-vec2(.0,ground());
    if(base.y<.053)col=rockBed(col,base,c);
    float side=uSeed<.5?-1.:1.;
    float seed=c.s+step(3.85,c.t)*7.91;
    col+=power*1.37*leader(p,c,side,.665,seed);
    if(c.high>.5)col+=power*1.37*leader(p,c,-side,.927,seed+3.64);
    float spray=a+b;
    col+=ice*glint(base+vec2(.0,.021),.018+.027*spray)*spray;
    col+=ice*dSpot(base*vec2(5.8,38.))*(.127*light+.93*spray);
    if(c.full>.5&&base.y>-.135&&base.y<.28){
      col=stoneFlight(col,base,c,.079,16.2,-.071,.154,.0);
      if(c.high>.5)col=stoneFlight(col,base,c,.048,3.5,-.107,.279,.0);
    }
    // A thin rain curtain picks up only grazing light under the cloud.
    vec2 rain=vec2(p.x-.115*p.y,p.y+.73*c.t);
    float drops=motes(rain*vec2(49.,6.4)+c.s,1.23,.67,.93*c.t);
    col+=ice*drops*(.056+.28*light+.51*spray)*smoothstep(.0,.16,base.y)*dFall(.67,.923,p.y);
    col=strike(col,p,c,ice,.158,mist.y,spray);
    return col*(.25+.75*smoothstep(.045,.164,p.y));
  }
`;export{S as thunder};
