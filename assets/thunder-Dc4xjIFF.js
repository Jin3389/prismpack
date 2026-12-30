import{d as e}from"./response-Dx4ifRwR.js";import{t}from"./tide-CYgNxkNN.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-B-yyrQOm.js";import"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C-sLOwin.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CXKgAZdm.js";import"./ProofRedraw-DtKgzPQi.js";const b=e+t+`
  const vec3 core=vec3(.86,1.08,1.24);
  const vec3 arc=vec3(.19,.59,1.29);

  // Each octave contributes straight segments, not interpolated curves.
  // The finest turns are deliberately smaller than the luminous channel.
  float leader(float t,float seed){
    vec2 p=vec2(12.68*t+seed,seed*.314);
    float coarse=texture2D(uNoise,(p+.5)/256.).g;
    float turn=texture2D(uNoise,(p*3.16+.5)/256.).a;
    float tip=texture2D(uNoise,(p*10.39+.5)/256.).r;
    return .093*(coarse-.5)+.025*(turn-.5)+.008*(tip-.5);
  }

  // The leader, stepped return stroke and diverging branches share a
  // continuous trunk. Hide the fork at its join and taper to its tip.
  vec3 discharge(vec2 p,float k,float flash,float rank,float side){
    float y=p.y;
    float trunk=leader(y*1.19,k)*(.94-.34*side);
    float d=p.x-trunk;
    float power=flash*(1.05+.54*rank);
    float taper=1.-smoothstep(.086,.16,y);
    float w=.00117+.00113*rank-.00074*side;
    vec3 light=vec3(2.2,1.98,1.55)*edgeLight(d,w)+vec3(.36,.72,1.)*(.77*dSoft(147.*d)+.19*dLobe(32.*d));
    if(side<.5){
      for(int i=0;i<3;i++){
        float j=float(i),b=-.019+.053*j;
        float z=b-y,s=mod(j,2.)*2.-1.;
        float fork=leader(b*1.19,k)*.94+z*(.61+.19*j)*s;
        float bend=leader(z*1.54,k+4.7+j)*smoothstep(.0,.046,z);
        float gap=p.x-fork-.66*bend;
        float branch=smoothstep(-.002,.002,z)*dFall(.04,.158,z);
        light+=branch*smoothstep(.4,.88,rank)*(vec3(1.54,1.44,1.13)*edgeLight(gap,.00094)+arc*.24*dSoft(gap*172.));
      }
    }
    return light*mix(taper,1.,side)*power;
  }
  vec3 storm(vec2 p,Cast c,float load,float flash,float sheet,vec3 tint){
    float scl=roomScale(),t=c.t;
    vec2 q=vec2(p.x,(p.y-horizon())/scl);
    // A cloud shelf seen from below. The break between two banks
    // narrows under load, then opens after the pressure wave has passed.
    float rank=rankPower(c);
    float answer=impulse(c)*envelope(beatTime(c)-.86,.21,1.12);
    float split=c.high*smoothstep(.61,1.17,c.t);
    float width=.035+.017*rank+.013*split+.038*answer-.018*load;
    float drift=.031*sin(.86*t+c.s);
    vec2 v=vec2((q.x-drift)*5.7,q.y*7.4)+vec2(c.s-.054*t,.036*t-.088*load);
    vec4 front=billow(v,.38*t);
    vec4 bank=billow(v*1.91+.42*front.xw+vec2(.035*t,.024*t),.27*t);
    vec4 fray=dTap(v*18.+1.17*bank.zy+front.wx);
    vec2 litPos=vec2(q.x-.36*q.y-drift*.41,q.y-.009);
    float tear=.158*(front.r-.49)+.092*(bank.g-.53)+.008*(fray.z-.43);
    float gap=length(litPos*vec2(.61,1.02))-.024-width+tear;
    float ceiling=q.y-.05+.18*q.x+.24*(front.b-.49)+.086*(bank.x-.53)+.021*load;
    float lit=dSpot(litPos*vec2(7.6,10.7));
    float ember=.52+.31*sin(.96*t+c.s)+.15*sin(t*1.83+c.s+q.x*8.);
    float air=.18+.27*load+.41*sheet+.23*flash+.17*ember+.10*split;
    float rim=dLobe((gap+.013)*28.);
    float lip=dLobe(ceiling*26.);
    float haze=.17+.73*front.w+.49*bank.z;
    vec3 sky=vec3(.035,.056,.123)+tint*air*lit*haze+vec3(.12,.13,.31)*front.w;
    sky+=arc*(.16*rim+.12*lip)*air;
    sky+=core*lit*air*(.17+.34*lip)*(.39+.64*fray.x);
    vec3 shadow=vec3(.012,.016,.045)+vec3(.095,.13,.232)*(.68*bank.g+.56*front.z);
    // Overlapping ridges turn away from the discharge and cast shadows
    // across the next bank. Their bright faces are on the inside.
    float cover=smoothstep(-.03,.019,gap);
    float slope=smoothstep(.21,.68,bank.z+.22*(front.g-.5));
    float silver=(.15+.83*air)*(.16+.86*slope)*(.42+.67*fray.y);
    vec3 wall=shadow+silver*(.42*rim*arc+.65*core*dLobe((gap+.003)*45.));
    wall+=vec3(.51,.32,.29)*dLobe((gap-.062)*29.)*(.094+.26*front.g);
    sky=mix(sky,wall,cover);
    float close=smoothstep(-.018,.031,ceiling);
    vec3 roof=shadow*(.31+.73*front.z)+silver*lip*tint*.91;
    sky=mix(sky,roof,.85*close);
    if(flash>.002){
      float phase=c.s+step(1.25,beatTime(c))*3.4;
      vec2 pos=vec2(q.x-.28*q.y-.019*sin(phase),q.y+.012);
      float travel=smoothstep(-.035,.0,q.y+.13*smoothstep(.55,.622,beatTime(c))+.03);
      sky+=discharge(pos,phase,flash,rank,.0)*travel*(1.-.64*close)*(.985-.47*cover);
    }
    // Strands in the foreground sit between the viewer and the discharge.
    float fog=dLobe(18.*(q.y+.113+.137*(bank.r-.43)));
    return sky+fog*(.11+.11*air)*haze*vec3(.48,.57,.93);
  }

  // Project a stress fan onto the floor. Its facets and sunken internal
  // reflection never scroll. Only light and raised dust are mobile.
  vec3 fault(vec3 air,vec2 p,Cast c,float pulse,float strikePower,float flash,vec3 tint){
    float z=max(.0,-p.y);
    float scale=1./(1.+z*3.6);
    vec2 uv=vec2(p.x,-2.23*p.y)*scale;
    float r=length(uv);
    float reach=.123+.091*c.full+.101*c.high;
    vec4 plates=dTap(uv*17.+c.s);
    vec4 flaws=dTap(uv*71.+.85*plates.xy);
    vec4 grit=dTap(uv*vec2(207.,162.)+.86*flaws.rb);
    // Broken planes have corners. Interpolate linearly at fracture scale
    // instead of moving a smooth projected ribbon across the floor.
    vec4 corners=texture2D(uNoise,(uv*24.+c.s+.5)/256.);
    vec4 small=texture2D(uNoise,(uv*84.+c.s+.5)/256.);
    vec2 distortion=.036*(corners.rg-.5)+.011*(small.gb-.5)+.003*(grit.zw-.5);
    vec2 q=uv+distortion;
    float angle=atan(max(.00001,q.y),q.x);
    float fan=angle*3.69+.52+.18*sin(c.s);
    float d=sin(fan)*r*.27;
    float a=abs(d),h=.78*pixel+.0007;
    float slope=.36*plates.z+.33*flaws.a+.2*grit.x+.11*grit.b;
    float wall=dFall(.0,.008+h,a);
    float line=edgeLight(d,.00094);
    float crack=edgeLight(d-.0024-.0035*flaws.r,.00085);
    float splinter=d-.41*(r-.112-.065*plates.r)+.028*(corners.a-.5);
    float branch=dFall(.007,.038,a)*smoothstep(.08,.167,r)*edgeLight(splinter,.00077);
    float side=smoothstep(-h,h,d);
    float deep=dSoft(57.*d);
    float layer=abs(d+.011+.027*(plates.y-.4)+.011*(flaws.r-.42));
    float offset=dLobe(layer*128.);
    float dt=pulse-.68-r*1.46;
    float cleave=envelope(dt,.076,.43)*strikePower;
    float rest=c.full*(.17+.14*c.high+.09*sin(1.94*c.t-18.*r+plates.a));
    float awake=smoothstep(.59,.81,c.t-1.46*r)*dFall(reach-.045,reach+.029,r);
    float glow=awake*(.12+rest+cleave+.41*flash);
    // Stone shelves are stationary in the same projected coordinates
    // as the fissures. Only the chipped side facing a hot fissure glints.
    float seam=uv.y+uv.x*.29+.085*(plates.a-.49)+.012*(flaws.r-.5);
    vec4 ledge=dTap(vec2(uv.x*35.,108.*seam)+c.s);
    float relief=.61*corners.b+.31*ledge.r+.08*grit.r;
    float face=smoothstep(.42,.51,relief)*(.21+.79*ledge.a);
    float bevel=dLobe(67.*(relief-.461))*(.23+.77*grit.x);
    vec3 floorTone=vec3(.042,.034,.054);
    vec3 col=floorTone*(.46+.79*slope)+mix(tint,vec3(.99,.56,.315),.53)
      *(.037+.121*slope*slope+.057*face+.06*bevel+.038*grit.r);
    col+=glow*(.13*face+.29*bevel)*deep*vec3(1.,.65,.36);
    col*=1.-awake*(.6*wall+.29*deep);
    vec3 vein=mix(vec3(1.19,.53,.134),vec3(.275,.69,1.27),sat(1.44*cleave+flash));
    col+=vein*glow*(.23*deep+.62*line+.77*side*wall+.18*offset+.66*branch);
    col+=core*glow*(.97*line+.69*crack*(.24+grit.g)+.18*wall*flaws.x+.89*branch);
    col+=tint*(.05+.19*flash+.4*cleave)*(.32+slope)*dLobe(14.*uv.x);
    col+=tint*strikePower*envelope(dt,.037,.166)*(.12+.33*flaws.w+.18*grit.w);
    return mix(air,col,smoothstep(-.019,.002,z+.003*(plates.z-.5)-max(.0,p.y)));
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float t=c.t,s=c.s,beat=beatTime(c),rank=rankPower(c),amp=impulse(c)*rank;
    float load=amp*envelope(beat-.52,.48,.34);
    float first=envelope(beat-.622,.074,.221);
    float roll=c.high*envelope(beat-1.58,.103,.349);
    float flash=amp*(first+.53*roll);
    float sheet=amp*(.58*envelope(beat-.384,.16,.16)+.44*envelope(beat-.921,.081,.35)+roll);
    vec3 tint=vec3(.413,.699,1.05);
    float contact=ground()-.029;
    vec2 foot=p-vec2(.0,contact);
    float x=abs(p.x),flank=shoulder();
    // A veil of low cloud connecting the thunderhead to the point of contact.
    vec2 flow=p*vec2(6.2,11.)+vec2(s-.15*t,.24*t);
    vec4 mist=billow(flow,.27*t);
    float sweep=mist.g*.62+.38*mist.w;
    float column=dLobe((x-flank+.047*(sweep-.46))*25.);
    float low=dLobe(10.*(foot.y-.061+.154*(sweep-.5)));
    float middle=smoothstep(.0,.15,foot.y)*dFall(-.23,-.072,p.y-horizon());
    vec3 col=vec3(.01,.018,.053)+tint*(.013+.14*sweep*sweep+.14*column*sweep);
    col+=mix(vec3(.94,.544,.25),tint,.28+.64*flash)*(.26+.41*flash+.19*sheet)*low*sweep;
    if(p.y>horizon()-.26){
      col=mix(col,storm(p,c,load,flash,sheet,tint),smoothstep(-.26,-.115,p.y-horizon()));
    }
    float lag=(horizon()-p.y)*.185;
    float cascade=amp*(envelope(beat-.622-lag,.084,.263)+.47*roll);
    col+=arc*column*sweep*middle*(.12+.34*cascade+.23*sheet);
    if(c.full>.5&&cascade>.004){
      float right=step(.0,p.x);
      float edge=mix(.083,.032,c.high)+.067*sin(p.y*7.9+s+1.9*right);
      float path=flank-.075*edge-.16*abs(edge)-.93*max(.0,.117-foot.y)-.52*max(.0,p.y-horizon()+.176);
      vec2 q=vec2(x-path,foot.y-.413);
      float gate=smoothstep(.022,.18,foot.y)*dFall(horizon()-.211,horizon()-.096,p.y);
      col+=discharge(q,s+2.3*right,cascade,rank,1.)*gate*mix(.23+.7*right,1.,c.high);
    }
    if(foot.y<.032)col=fault(col,foot,c,beat,amp,flash,tint);
    float push=amp*envelope(beat-.793-x*1.01,.13,.694);
    if(abs(foot.y)<.22){
      vec2 sprayUV=vec2(x-.34*t,foot.y*3.2-.08*t+.14*x);
      float spray=billow(sprayUV*vec2(3.9,9.1)+s,.42*t).z;
      float bed=dLobe(30.*(foot.y+.024+.043*(sweep-.52)-(.14*spray-.028)*push));
      vec3 dust=mix(vec3(.88,.535,.325),tint,.86*flash);
      col+=dust*bed*(.14+.21*flash+.69*push)*(.17+spray);
      col=impression(col,p-vec2(.0,ground()),c,tint,mist.r,push,.81);
      if(c.full>.5){
        // Dust belongs to the impact and falls out before the next one.
        float age=clamp(beat-.75,.0,1.12);
        vec2 grit=vec2(x-.22*age,foot.y-.32*age*(1.13-age));
        float gritLight=motes(grit*34.+s,1.08,.61,2.7*t);
        col+=vec3(1.1,.69,.33)*gritLight*amp*envelope(age-.26,.26,.86)
             *dLobe(24.*grit.y)*smoothstep(.02,.17,x);
      }
    }
    col=strike(col,p,c,tint,.19,mist.g,.73*cascade);
    return col*(.26+.74*smoothstep(.045,.154,p.y));
  }
`;export{b as thunder};
