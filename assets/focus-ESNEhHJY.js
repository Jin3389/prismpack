import{d as e}from"./response-zsHsq_94.js";import{s as a}from"./sky-B-BaR0YR.js";import{f as t,m as o}from"./heat-D0didjbR.js";import{t as l}from"./tide-CYgNxkNN.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-By9umZnZ.js";import"./index-CmYpL1P1.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-D0fGbD-1.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D4So9bZV.js";import"./ProofRedraw-DtKgzPQi.js";const k=e+a+t+o+l+`
  const vec3 cobalt=vec3(.042,.232,.84);
  const vec3 cyan=vec3(.228,.819,1.12);
  const vec3 white=vec3(1.12,1.029,.96);
  const vec3 flame=vec3(1.13,.115,.032);
  const vec3 ember=vec3(1.17,.52,.143);
  const vec3 ink=vec3(.009,.008,.052);

  // Distance is measured OUT from the focus. The advancing head
  // and every eddy in its wake move down this distance coordinate.
  vec3 converge(vec2 p,Cast c,float arm,float age,float gain){
    float t=c.t;
    float k=c.s+7.8*arm;
    float d=p.x;
    float f=d/uAspect;
    float end=arm<.5?.48:arm<1.5?.38:.41;
    float rise=arm<.5?.026:arm<1.5?.069:arm<2.5?-.118:.125;
    float slope=arm<.5?.24:arm<1.5?-.21:arm<2.5?.407:-.48;
    float roll=arm<.5?-.021:arm<1.5?.013:arm<2.5?.017:-.015;
    float line=slope*d+rise*f*f+.55*roll*sin(f*7.1);
    float plume=smoothstep(.0,.31,f);
    line+=plume*(.009*sin(1.47*t+6.1*f+k)+.004*sin(2.13*t+14.3*f+k));
    if(arm>1.5){
      // The cold paths curl into the common tangent near the focus.
      line*=smoothstep(.0,.27,f);
    }
    float y=p.y-line;
    float scale=arm<.5?1.:arm<1.5?.74:.53;
    float charge=envelope(age+.13,.4,.46);
    float width=scale*(.006+.035*plume+.009*charge);
    if(abs(y)>.108)return vec3(.0);
    float advance=.187*t+.124*smoothstep(.27,.92,t);
    vec2 uv=vec2((d+advance)*17.+k,y*62.);
    vec4 flameflow=forgeFlow(uv);
    vec4 fleck=dTap(uv*vec2(4.41,3.68)+2.*flameflow.zw);
    float swish=.013*(flameflow.b-.5)*plume;
    float fold=y/width+(.28+1.17*plume)*(flameflow.g-.5)+.21*(fleck.r-.5);
    float tangle=.68*flameflow.a+.32*fleck.y;
    float body=dLobe(fold*(1.42+1.07*plume));
    float heat=body*(.25+.86*tangle)+.23*dLobe(6.*fold);
    float wrap=abs(fold)-(.34+.54*tangle);
    float curl=dLobe(wrap*5.)*plume*tangle;
    float delay=age+d*(arm<1.5?1.34+.28*arm:1.19);
    float tip=delay+.029*(fleck.g-.5);
    float head=envelope(tip,.089,.168);
    float fill=smoothstep(-.025,.042,tip);
    float tail=dFall(end*.59,end*1.54,f);
    float retain=(.19+.13*c.full+.21*c.high)*smoothstep(.43,.96,t);
    if(arm>1.5)retain*=.61+.23*sin(2.27*t+f*15.+arm);
    float stream=retain+gain*fill*envelope(age,.82,.51);
    float pressure=stream+head*gain;
    float blade=edgeLight(y+swish,.00092+.0012*(1.-plume));
    vec3 fire=brFlame(heat*.824)*stream;
    fire+=flame*(.27*dSoft(fold)+.76*curl)*stream;
    fire+=mix(ember,white,.44*head)*(.53*blade+.29*body)*pressure;
    fire+=white*head*body*gain*(.34+.71*tangle);
    // The cooler return light is strongest as the turbulent envelope
    // tightens into the core. No hard boundary is drawn around it.
    float tight=dLobe(9.*f);
    fire+=cyan*pressure*tight*(.93*blade+.37*dLobe(1.26*fold));
    float sparks=motes(vec2(d+advance*1.32,y)*vec2(22.,36.)+k,1.11,.8,t);
    fire+=ember*sparks*dSoft(y*19.)*stream*.78;
    if(arm>1.5)fire=mix(cobalt*fire.r+cyan*fire.g+white*fire.b,fire,dLobe(f*5.));
    return fire*scale*tail*dFall(.067,.108,abs(y));
  }

  vec3 ignition(vec3 bg,vec2 p,Cast c,float ready,float charge,float shot,float age,float power){
    float t=c.t;
    p.x*=mix(-1.,1.,step(.5,uSeed));
    float x=abs(p.x);
    float side=step(.0,p.x);
    vec4 smoke=billow(vec2(8.*p.x,22.*p.y)+c.s,.38*t);
    float hot=charge+.6*shot;
    vec3 sky=mix(cobalt,flame,smoothstep(.2,.89,smoke.w+.18*smoothstep(-.046,.046,p.x)));
    bg+=sky*(.10+.41*hot)*ready*dLobe(p.y*10.)*smoke.b;
    vec2 flank=vec2(x,p.y);
    if(c.full>.5||side>.5){
      bg+=converge(flank,c,1.-side,age,power);
      if(c.high>.5)bg+=converge(flank,c,2.+side,age,power)*1.14;
    }
    vec2 q=p*vec2(.84,1.);
    float target=power*envelope(age+.29,.34,.36);
    vec2 g=q*vec2(16.,35.);
    bg+=cobalt*dSpot(g)*(.24*ready+.63*target);
    bg+=cyan*dSpot(q*vec2(68.,97.))*(.41*ready+.62*hot);
    bg+=white*glint(q,.011+.013*shot)*(.52*ready+.95*hot);
    bg+=cyan*edgeLight(q.y,.00061)*dLobe(x*11.)*(.26*ready+.57*hot);
    bg+=cyan*(.072*ready+.25*shot)*dSpot(q*vec2(67.,13.));
    return bg;
  }

  // Each lane has its own trigger history. Vectors hold successive shots,
  // never frame samples. The late starts change hands across the volley.
  vec3 triggerTimes(float i,float hand,float high){
    if(high<.5){
      if(i<.5)return mix(vec3(.0,.324,4.),vec3(.081,.486,4.),hand);
      return mix(vec3(.139,.368,4.),vec3(.207,.273,4.),hand);
    }
    if(i<.5)return mix(vec3(.0,.322,1.088),vec3(.198,.667,1.019),hand);
    if(i<1.5)return mix(vec3(.135,.495,.85),vec3(.042,.502,.84),hand);
    if(i<2.5)return mix(vec3(.039,.397,.739),vec3(.291,.592,1.16),hand);
    return mix(vec3(.229,.581,1.18),vec3(.112,.448,.94),hand);
  }
  // Group the light at the muzzle and the impact into broad, uneven beats.
  // The shimmer in the pool lasts longer than a single projectile.
  float cadence(float t,float high,float decay){
    float start=envelope(t-.028,.08,decay);
    if(high<.5)return max(start,max(envelope(t-.196,.083,decay),envelope(t-.37,.09,decay+.083)));
    float surge=max(.87*envelope(t-.205,.086,decay),.6*envelope(t-.381,.092,decay));
    float flurry=max(envelope(t-.591,.094,decay),.68*envelope(t-.733,.078,decay));
    float end=max(.76*envelope(t-.969,.07,decay),envelope(t-1.143,.109,decay));
    return max(max(start,surge),max(flurry,end));
  }
  vec3 salvo(vec2 p,Cast c,float dt,float power){
    float span=horizon()-(ground()-.046);
    float v=(horizon()-p.y)/span;
    if(v<=.0||v>=1.||dt<-.03||dt>2.23||power<.001)return vec3(.0);
    float side=step(.0,p.x);
    float k=c.s+4.4*side;
    float x=abs(p.x);
    float border=uAspect*.5;
    float room=max(.049,uCard.x*uAspect);
    // Allocate travel time to both bends, including the horizontal distance
    // at the shoulder and the foot. Otherwise the tips teleport at the ends.
    float launch=pow(1.-v,19.);
    float land=pow(v,14.);
    float fan=1.-launch-land;
    float outSlope=19.*pow(1.-v,18.);
    float inSlope=14.*pow(v,13.);
    float pace=.659*v+.176*(1.-launch)+.165*land;
    float rate=.659+.176*outSlope+.165*inSlope;
    float sway=sin(3.141593*v);
    if(x<(border-room)*fan-.08||x>border*fan+.077)return vec3(.0);
    vec3 lit=vec3(.0);
    // Mirror the hand that initiates the next breath without moving a
    // live bolt. Preserve a deterministic pattern on replay.
    float hand=abs(side-step(3.85,c.t));
    float mid=4.*v*(1.-v);
    for(int i=0;i<4;i++){
      if(i>=2&&c.high<.5)break;
      float lane=float(i);
      float seed=k+5.477*lane;
      vec3 start=triggerTimes(lane,hand,c.high);
      // Different flight times allow a fast follower to catch the lead.
      // Evaluate only the packet crossing this pixel, even at T4.
      float key=fract(.73*lane+.32*hand+.131);
      vec3 duration=.699+.122*fract(key+vec3(.0,.521,.281));
      vec3 lapse=vec3(dt)-start-duration*pace;
      float bank=step(-.04,lapse.y)+step(-.04,lapse.z);
      float tau=bank<.5?lapse.x:bank<1.5?lapse.y:lapse.z;
      float flight=bank<.5?duration.x:bank<1.5?duration.y:duration.z;
      if(tau<-.040||tau>.184)continue;
      float n=fract(.651*lane+.373*bank+.143*side);
      float belt=mix(.27+.36*lane,.161+.20*lane,c.high);
      // The shoulders spread in different arcs, then turn in to strike.
      float wave=sin(5.3*v+seed+bank*2.)+.27*sin(11.9*v-seed-bank);
      float skew=sin(2.43*bank+seed);
      float bend=(.114*wave+.063*skew)*mid*(1.-.76*dLobe((v-.52)*7.));
      float fanShape=fan*(1.-.32*skew*(launch-land));
      float width=border-room*clamp(belt+bend,.094,.825);
      float slope=width*((outSlope-inSlope)*(1.-.32*skew*(launch-land))+.32*skew*fan*(outSlope+inSlope))/span;
      float scale=inversesqrt(1.+slope*slope);
      float r=(x-width*fanShape)*scale;
      if(abs(r)>.043)continue;
      // Signed distance along the curved track. Keep the nose compact,
      // then taper an incandescent core into two twisting exhaust edges.
      float d=tau*span/(flight*rate*scale)-r*slope;
      float tail=max(.0,d);
      float life=tail/(.104+.042*n);
      float hot=envelope(d,.009,.021+.009*n);
      float trail=envelope(d,.005,.108+.039*n);
      float pressure=.84+.23*n+.11*c.high;
      float size=pressure*(.00047+.00082*trail+.00193*hot);
      float lick=sin(122.*tail+seed+bank*8.-c.t*21.);
      float axis=r+.00161*lick*life;
      float filament=edgeLight(axis,size);
      float shell=dLobe((abs(axis)-size*(1.8+.32*lick))/(.0007+.54*pixel));
      float warm=mod(lane+side+bank+step(2.5,lane),2.);
      vec3 hue=mix(cyan,ember,warm);
      vec3 corona=mix(cobalt,flame,warm);
      // The bow light extends ahead of the incandescent point, while the
      // inner flame contracts into a thin streak of escaping hot gas.
      float cap=dSpot(vec2(r*268.,d*148.));
      float glow=dSpot(vec2(r*94.,d*59.));
      float burn=dSpot(vec2(axis*(172.+120.*life),min(.0,d)*127.+tail*11.));
      float wisp=dLobe((axis+.004*life*sin(123.*d-seed))*637.);
      vec3 light=corona*(.57*burn+.39*glow)+hue*(.61*burn+.21*glow);
      light+=hue*trail*(.7*filament+.27*shell+.22*wisp);
      light+=white*(4.9*cap+hot*filament*1.51+.62*trail*filament);
      light+=hue*.17*dSpot(vec2(r*63.,d*416.));
      lit+=light*smoothstep(-.04,-.018,tau)*dFall(.12,.184,tau);
    }
    return lit*power*smoothstep(.0,.019,v)*dFall(.974,1.,v)*(.78+.22*sway);
  }

  vec3 impact(vec3 bg,vec2 p,Cast c,float lag,float power){
    float ready=smoothstep(1.32,1.71,c.t)*c.full;
    float lock=power*envelope(lag+.94,.51,.977);
    float pinpoint=power*envelope(lag+.94,.34,.67);
    bg+=cyan*glint(p,.009+.013*pinpoint)*(.47*lock+.77*pinpoint);
    bg+=cobalt*dSpot(p*vec2(17.,33.))*(.44*lock+.3*pinpoint);
    vec2 plane=vec2(p.x,p.y*2.87);
    float r=length(plane);
    float arrive=lag-r*1.17;
    float hit=power*cadence(lag-.019,c.high,.158);
    float swell=power*cadence(arrive,c.high,.217);
    vec4 a=dTap(plane*14.+c.s);
    vec4 b=dTap(plane*48.+a.zx*1.04+c.s);
    float grit=.64*a.x+.36*b.y;
    float humid=.33+.4*grit+.09*sin(c.t*1.41+5.*a.g);
    bg+=cobalt*dLobe(p.y*16.)*humid*(.27+.49*ready);
    bg+=flame*hit*dSpot(p*vec2(8.,17.))*.74;
    float loop=arrive+.042*(a.b-.5)+.014*(b.w-.5);
    // The crest follows each impact outwards. The pool itself accumulates
    // heat over the volley, independent of the faster surface flashes.
    float front=min(abs(loop-.006),min(abs(loop-.204),abs(loop-.38)));
    if(c.high>.5)front=min(front,min(abs(loop-.59),min(abs(loop-.95),abs(loop-1.145))));
    bg+=cyan*edgeLight(front,.0054)*power*(.22+.57*grit)*dFall(.12,.31,r);
    if(ready>.0){
      // A heated pool in a cold refractory bed. The outgoing compression
      // crest leaves behind a torn incandescent rim only on the high tier.
      float weight=.6+.4*c.high;
      float hotBed=smoothstep(-.06,.28,lag)*dFall(.39+.81*c.high,1.18+.81*c.high,lag);
      float charge=.52*power*hotBed+.28*hit;
      float radius=.044+.079*c.high+.037*charge;
      vec2 dir=plane*inversesqrt(dot(plane,plane)+.00123);
      float warp=.046*(a.g-.5)+.022*(b.y-.5);
      float travel=r-.087*c.t-.056*smoothstep(1.514,1.994,c.t);
      vec4 flow=dTap(dir*2.8+vec2(22.*travel,c.s)+a.wy);
      vec4 fine=dTap(dir*7.34+vec2(67.*travel,flow.b*1.9)+1.1*flow.xy);
      float rim=r-radius+warp+.025*(flow.r-.5);
      float heat=.46*flow.b+.28*fine.x+.26*b.x;
      float reach=dFall(-.03,.04,rim)*(.31+.57*heat)*weight;
      float trough=abs(rim+.025+.03*(fine.z-.5));
      float hotFront=edgeLight(rim,.003)+.44*edgeLight(trough,.0035);
      float halo=dSoft(57.*rim);
      float bed=dSoft(r*21.)*(.21+.56*heat);
      vec3 glass=mix(cobalt,cyan,heat*.81)*(.24+.65*heat);
      bg+=glass*(.19+.57*c.high)*dLobe(rim*17.)*humid;
      float flux=reach*(.64+.79*charge);
      float slag=smoothstep(.26,.71,heat+.18*(a.x-.5));
      bg+=brFlame(.17+.67*slag)*flux;
      bg+=mix(ember,white,heat)*(.14+.47*charge)*dSpot(plane*vec2(33.,27.));
      bg+=cyan*flux*edgeLight(heat-.52,.037)*(.11+.37*grit);
      bg+=ember*bed*(.52+.26*hit);
      bg+=mix(flame,ember,grit)*(.54*halo+hotFront)*heat*(.53+.46*c.high+.61*charge);
      bg+=white*glint(p,.012+.021*hit)*(.46+hit*1.37);
      bg+=cyan*dLobe(175.*p.y)*dSoft(18.*p.x)*(.16+.47*hit);
      bg+=ember*motes(vec2(p.x,p.y-.057*c.t)*vec2(39.,23.)+c.s,2.,.82,c.t)
          *dLobe(6.*p.x)*smoothstep(.0,.065,p.y)*(.23*c.high+.94*swell);
    }
    return impression(bg,p-vec2(.0,.046),c,ember,humid,.44*swell+.47*hit,.61);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float phase=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float shot=phase-.85;
    float ready=smoothstep(.19,.73,c.t);
    float charge=power*envelope(shot+.037,.483,.284);
    float flash=power*(c.full>.5?cadence(shot,c.high,.142):envelope(shot,.073,.226));
    vec4 n=billow(p*vec2(8.,13.)+c.s,.12*c.t);
    vec3 col=ink+night(p,.54*c.t,c.s,cyan,white)*.46;
    col+=cobalt*(.056+.15*n.x)*dSoft((abs(p.x)-shoulder())*18.);
    col+=flame*(.21*charge+.12*ready)*n.w*dSoft(7.*(p.y-horizon()));
    vec2 high=vec2(p.x,(p.y-horizon())/roomScale());
    if(abs(high.y)<.18)col=mix(col,ignition(col,high,c,ready,charge,flash,shot,power),dFall(.11,.18,abs(high.y)));
    vec2 low=p-vec2(.0,ground()-.046);
    if(abs(low.y)<.18)col=mix(col,impact(col,low,c,shot-.748,power*c.full),dFall(.098,.18,abs(low.y)));
    col+=salvo(p,c,shot,power*c.full);
    col=strike(col,p,c,cyan,.196,n.g,charge*.57);
    return col*(.18+.82*smoothstep(.049,.16,p.y));
  }
`;export{k as focus};
