import{s as e,a as t}from"./sky-B-BaR0YR.js";import{bedWithResponse as a,fragments as o}from"./body-DcqTQzdR.js";import{t as l}from"./tide-CYgNxkNN.js";import"./response-B1Iv2Z_Y.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-OGy_41yg.js";import"./index-CyVuGN49.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-EGROzDiX.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-_sNh0HBS.js";import"./ProofRedraw-DtKgzPQi.js";const c=l+`
  const vec3 umbra=vec3(.021,.009,.048);
  const vec3 violet=vec3(.408,.126,1.13);
  const vec3 arc=vec3(.963,.183,.507);
  const vec3 hotCore=vec3(1.094,.894,1.14);
  float rebound(Cast c,float distance){
    return c.high*impulse(c)*envelope(beatTime(c)-1.34-distance,.103,.39);
  }
`,r=`
    if(c.full<.5){
      col+=violet*(.74*cut+.46*bevel)*envelope(age-.16,.168,.65);
    }else{
      float back=rebound(c,.569+.86*abs(q.x-.138)+.67*q.y);
      float scar=smoothstep(1.69,2.14,c.t)*(.36+.44*c.high);
      float drift=.57+.41*sin(1.86*c.t-17.*q.x-8.*q.y+shale.w);
      vec3 glow=mix(violet,arc,rough.z*.62);
      col+=glow*(.68*cut+.37*bevel+.16*berm)*(.43+.93*chip)*(scar*drift+1.54*back);
      col+=hotCore*(.72*cut+.42*bevel)*back*light;
    }`,L=a(r,c)+o+e+t+`
  // Shock and countershock use the same corridor from the loaded bed to
  // the underside of the falling mass. They do not animate the camera.
  vec3 counterblow(vec3 col,vec2 p,Cast c,float phase,float strength){
    float h=(p.y-ground())/(horizon()-.049*roomScale()-ground());
    if(h<-.09||h>1.108)return col;
    float v=sat(h);
    float path=shoulder()*(1.-pow(v,6.))*(1.-pow(1.-v,12.));
    float d=abs(p.x)-path;
    float s=sign(p.x);
    float reach=phase-.693-.477*v-.061*abs(d);
    float impact=envelope(reach,.08,.18)*strength;
    float wake=envelope(reach-.049,.13,.371)*strength;
    float falling=rebound(c,.574*(1.-v))*(.34+.66*step(.0,s));
    float w=smoothstep(-.081,.0,h)*dFall(.993,1.042,h);
    if(impact+wake+falling<.001)return col;
    vec2 a=vec2(d,p.y-1.18*c.t);
    vec4 f=dTap(a*vec2(38.,9.)+s*c.s);
    vec4 r=dTap(a*vec2(129.,22.)+f.xy);
    float thrust=dSoft((d+.046*(f.x-.5)+.017*(r.y-.5))*38.);
    float center=dLobe((d+.018*(r.w-.5))*98.);
    vec3 dust=mix(iron,sand,r.y);
    col+=w*(dust*wake*(.36+.81*f.g)+sun*impact*(.53+center+.66*r.b))*thrust;
    vec4 sandstorm=dTap(a*vec2(211.,97.)+2.41*f.xy);
    float stream=dLobe((d+.016*(f.r-.5)+.007*(sandstorm.w-.5))*126.);
    col+=w*sun*(.54*impact+.95*wake)*stream*(.22+.83*sandstorm.w);
    col+=w*sun*wake*fireDust(a,49.,c.t,.109);
    col+=w*sand*wake*fireDust(a+.118,27.,c.t,.16);
    if(falling>.001){
      vec4 v1=dTap(vec2(d*36.,19.*(p.y+c.t))+.61*r.xy);
      float streak=dLobe((d+.027*(v1.x-.5))*47.);
      vec2 up=vec2(d,p.y+1.11*c.t);
      float whip=dLobe((d+.022*(v1.y-.5))*161.);
      col+=w*falling*(arc*fireDust(up,57.,c.t,.167)+hotCore*whip*(.19+.91*v1.w));
      col+=w*falling*(violet*(.59+.87*streak)*v1.b+hotCore*streak*streak*r.g);
    }
    return col;
  }
  // A few large, tumbling pieces sheared off the same limb. The angular
  // sectors grow apart, then orbit slowly in the disturbed field.
  vec3 spall(vec3 col,vec2 q,Cast c,float fracture,float kick){
    vec2 v=vec2(q.x,q.y*1.61);
    float r=length(v);
    if(r<.061||r>.314||fracture<.001)return col;
    float t=max(.0,c.t-1.168);
    float lane=atan(v.y,v.x)*3.819719+.216*t+c.s;
    float id=mod(floor(lane),24.);
    vec4 key=dTap(vec2(id+7.,floor(c.s*7.)));
    float drift=.5+.5*sin(.71*t+key.x*15.);
    float rad=.079+fracture*(.017+.089*key.y+.023*drift)+kick*(.015+.068*key.z);
    float size=mix(.0021,.0122,key.z*key.z)*fracture*rankPower(c);
    vec2 uv=vec2((fract(lane)-.5)*.24*r,r-rad);
    vec2 a=spin2(8.*key.g+(.62+key.w)*t+1.14*kick)*uv;
    float face=max(dot(a,vec2(.79,.51)),max(-a.x-.27*a.y,abs(a.y)*.61-.31*a.x));
    float edge=face-.58*size;
    float alpha=dFall(-pixel,pixel,edge)*smoothstep(.24,.46,key.x)*dFall(.33,.48,abs(fract(lane)-.5));
    float rim=dLobe((edge+.001)*430.);
    vec3 light=mix(sun,arc,key.r);
    vec3 shard=mix(umbra,violet,.26*step(a.y,.58*a.x))+
      light*(rim*.36+.86*dLobe((uv.y+.54*size)*368.))*(.49+kick);
    return mix(col,shard,alpha);
  }

  // Angular fault paths defined in the object's own coordinates.
  float fractureLine(float x,float seed){
    vec3 n=texture2D(uNoise,vec2(38.*x+seed,13.5)/256.).xyz;
    float grain=texture2D(uNoise,vec2(138.*x,29.5+floor(seed))/256.).r;
    return .029*(n.r-.5)+.009*(grain-.5)+.011*(n.z-.5);
  }
  vec3 collision(vec3 base,vec2 point,Cast c,float phase,float strength){
    float x=abs(point.x);
    float k=rankPower(c);
    float beat=phase-1.219;
    float impact=strength*envelope(beat,.081,.294);
    float jolt=strength*envelope(beat-.083,.105,.47);
    float push=strength*envelope(beat-.03,.177,.194);
    float split=smoothstep(1.196,1.425,c.t);
    float leak=smoothstep(1.16,1.27,c.t);
    float pulse=split*(.52+.47*sin(1.99*c.t-8.*point.y));
    float radius=.059+.016*c.high;
    // The plunging body brakes on contact and kicks back up. Only its
    // pieces separate. The card, distant stars and camera remain steady.
    float elevation=.004+.061*dFall(.11,1.224,c.t)-.014*push+.03*jolt;
    elevation+=.0036*split*sin(1.47*c.t);
    vec2 q=point-vec2(.0,elevation);
    float flight=beat-length(q*vec2(1.,.63))*1.27;
    float wave=strength*envelope(flight-.018,.062,.203);
    float wake=strength*envelope(beat-.74*x,.116,.69);
    vec2 sky=point*(1.-wave*.247);
    vec2 galaxy=spin2(.31)*sky+vec2(.017,.006);
    vec3 blue=vec3(.214,.317,1.132);
    vec3 storm=night(sky,c.t,c.s,vec3(.57,.454,1.),hotCore);
    storm+=river(galaxy,c.t,c.s,pulse,leak,impact,arc,hotCore)*(.36+.39*c.full+.32*pulse+.4*wave);
    base+=storm+blue*dLobe(q.y*13.)*.063;
    vec4 gas=billow(spin2(.43)*q*vec2(10.,21.)+c.s,.46*c.t);
    base+=mix(violet,arc,gas.z)*dSoft((galaxy.y+.026*(gas.x-.5))*22.)*(.11+split*.23+wave)*gas.y;
    if(c.full<.5){
      // A compact star echoes the contact, leaving no split or second hit.
      return base+hotCore*lance(q,.009+.007*impact)*(.47+impact);
    }
    // Oblique through-crack under tension. A second, splayed shear
    // detaches the near quadrant on a full T4 strike.
    float line=q.x-.267*q.y+fractureLine(q.y,c.s);
    float crosscut=q.y+.426*q.x-.018+fractureLine(q.x,c.s+3.2);
    float side=sign(line);
    float plate=sign(crosscut);
    float breathe=split*(.84+.17*pulse);
    float gap=(.007+.009*c.high)*breathe+(.023+.018*c.high)*jolt;
    float shear=c.high*(.007*breathe+.019*jolt);
    float branch=abs(crosscut)-shear;
    float mainCut=abs(line)-gap;
    float openWall=min(mainCut,branch+.17*(1.-c.high));
    vec2 v=q;
    v-=side*gap*vec2(1.,.26)+plate*shear*vec2(.331,1.);
    v=spin2(-side*(.145*breathe+.42*jolt))*v;
    float distanceToLimb=length(v)-radius;
    float radial=length(q);
    float nearLimb=dSoft((distanceToLimb-.006)*23.);
    vec2 normal=v/radius;
    float z=sqrt(max(.0,1.-dot(normal,normal)));
    float terminator=dot(vec3(normal,z),vec3(-.698,.607,-.356));
    float floorLight=smoothstep(.027,.903,-normal.y-.34*z);
    vec2 rock=v*(1.2-.27*z)+vec2(.004*split,.0);
    vec4 soil=dTap(rock*39.+c.s);
    vec4 grain=dTap(rock*125.+soil.xw*1.24);
    vec4 fleck=dTap(rock*276.+grain.yw);
    float body=.5*soil.y+.31*grain.x+.19*fleck.z;
    float wall=openWall+.0037*(grain.g-.5)+.0022*(fleck.y-.5);
    float surface=distanceToLimb+leak*.004*(grain.w-.5);
    float coverage=dFall(-pixel,pixel,surface);
    float fracture=leak*smoothstep(-pixel,pixel,-wall);
    float light=smoothstep(-.29,.71,terminator+.32*(body-.5));
    float atmosphere=dSoft(395.*surface);
    vec3 moon=mix(umbra,vec3(.44,.477,.88),light*body);
    moon+=violet*(.06+.21*light)*body;
    moon+=vec3(.34,.128,.093)*leak*body*body*(.54+fleck.r);
    moon+=blue*dSoft(surface*91.)*(.26+.37*light);
    moon+=mix(sand,sun,body)*floorLight*(.34+.8*impact)*(.38+.74*body);
    float fold=abs(body-.49+.06*(fleck.y-.5));
    float crack=dLobe(fold*29.)*smoothstep(.44,.8,soil.r+.21*grain.y);
    float fire=dSoft(91.*wall);
    float heat=(.26+.54*pulse+.77*wave)*leak;
    vec3 burn=mix(sun,arc,smoothstep(-.069,.014,q.y));
    moon+=burn*heat*(.68*crack+.78*fire)*(.42+.77*body);
    moon+=hotCore*heat*dLobe((wall-.0016)*361.)*(.3+.65*grain.y);
    moon+=mix(vec3(.46,.63,1.),hotCore,light)*atmosphere*(.41+.64*light);
    moon+=sand*atmosphere*(floorLight+.72*push);
    // The tear exposes a deep stellar stream; the near lit lip shadows
    // it while the distant sky can still be seen between the pieces.
    vec3 edgeColor=mix(violet,arc,gas.r);
    float shadow=leak*dSoft(wall*114.);
    base+=nearLimb*(violet+.17*arc)*(.21+.66*leak*gas.x+.55*wave);
    base+=hotCore*(.19+.51*light)*atmosphere*(1.-fracture);
    base+=mix(blue,arc,gas.b)*heat*dSoft(39.*line)*(.56+.97*gas.w);
    base+=hotCore*fireDust(sky+.029*vec2(.0,c.t),82.,c.t,.124)*leak*dSoft(29.*line);
    base*=1.-.63*shadow;
    vec3 col=mix(base,moon,coverage*(1.-fracture));
    // Vented hot plasma has an outward velocity, distinct from the
    // returning violet front on the lower right.
    vec2 n=q/max(.0001,radial);
    float phi=atan(n.y,n.x+.000001);
    vec2 jet=vec2(radial-.56*beat,phi);
    float lane=fract(phi*4.774648+.5);
    float angle=dLobe((lane-.5)*6.);
    vec4 jets=dTap(jet*vec2(26.,7.32113)+gas.xy);
    float rays=smoothstep(.45,.91,jets.y)*(.14+.86*gas.b)*(.26+.96*angle);
    float rim=smoothstep(.017,.081,radial);
    float plume=dLobe((flight-.076+.058*(gas.r-.5))*19.);
    float leading=dSoft(32.*(radial-max(.0,beat)*.91));
    float dust=fireDust(jet,35.,c.t,.171);
    float trail=dSoft((radial-.078)*16.);
    col+=mix(sand,arc,gas.x)*wake*rays*trail*(.46+1.12*wave)*rim;
    col+=mix(sand,sun,gas.x)*wave*plume*(.15+.48*gas.y)*rim;
    col+=sun*strength*wake*leading*rim*(.33+1.27*jets.g*jets.g);
    col+=hotCore*wake*dust*rim*(.63+angle);
    col+=sun*wave*trail*(.09+.37*jets.w)*(.58+.42*rim);
    col+=sun*push*lance(point+vec2(.0,.039),.033);
    col+=hotCore*dSpot(q*vec2(16.,26.))*impact*(.55+.6*gas.g);
    col+=edgeColor*leak*fire*(.13+.68*gas.r)*nearLimb;
    col+=burn*shadow*.31*nearLimb;
    if(c.high>.5)col=spall(col,q,c,split,jolt);
    return col;
  }
  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float power=impulse(c)*rankPower(c);
    float phase=beatTime(c);
    vec4 fog=billow(vec2(p.x*9.,p.y*6.)+c.s,.153*c.t);
    vec3 col=umbra+mix(iron,violet,p.y)*(.083+.21*fog.w)*fog.g;
    vec2 q=vec2(p.x,(p.y-horizon())/roomScale());
    if(q.y>-.23)col=mix(col,collision(col,q,c,phase,power),smoothstep(-.23,-.126,q.y));
    vec2 foot=p-vec2(0.,ground());
    if(foot.y<.053)col=rockBed(col,foot,c);
    col=counterblow(col,p,c,phase,power);
    float tap=power*envelope(phase-.65-.78*abs(p.x),.062,.263);
    col+=sun*dSpot(foot*vec2(6.,29.))*(.19+1.35*tap+.29*press(c));
    if(foot.y>-.176&&foot.y<.189){
      col=stoneFlight(col,foot,c,.034,3.73,-.061,.181,.0);
      if(c.full>.5)col=stoneFlight(col,foot,c,.078,7.31,-.103,.197,.0);
      if(c.high>.5)col=stoneFlight(col,foot,c,.097,14.81,-.121,.267,.0);
    }
    col=strike(col,p,c,sand,.205,fog.r,.61*tap);
    return col*(.26+.74*smoothstep(.048,.156,p.y));
  }
`;export{L as gravity};
