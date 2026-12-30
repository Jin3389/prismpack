import{bamboo as e}from"./calm-C4CUz-Op.js";import{w as t}from"./leaf-D_eMu1H4.js";import{t as a}from"./tide-CYgNxkNN.js";import"./response-Dx4ifRwR.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-B-yyrQOm.js";import"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C-sLOwin.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CXKgAZdm.js";import"./ProofRedraw-DtKgzPQi.js";const y=e+t+a+`
  const vec3 sun=vec3(1.08,.671,.184);
  const vec3 warm=vec3(1.12,.969,.699);
  const vec3 reed=vec3(.519,.777,.104);
  float forceWave(Cast c,float t){
    return impulse(c)*rankPower(c)*envelope(t-.858,.059,.41);
  }
  // An open brush stroke curls into the still centre. A second,
  // oblique eddy at T4 peels off as the breath leaves the canopy.
  vec3 vortex(vec2 q,Cast c,float time,float energy,float release){
    float r=length(q);
    float arm=smoothstep(.021,.104,r);
    float drift=.23*c.t+.41*sin(.84*c.t);
    float turn=.62*drift-3.08*atan(r*13.)+.81*energy-.91*release;
    vec2 uv=spin2(turn)*q;
    vec4 wind=billow(uv*vec2(11.,18.)+c.s,c.t*.22);
    vec4 detail=dTap(uv*vec2(28.,83.)+1.68*wind.rg);
    float thread=uv.y+.037*(wind.w-.5)+.0093*(detail.x-.5);
    float arch=abs(thread)-.008-.012*(wind.x-.5);
    float wisps=dLobe(54.*thread)*(.23+.62*wind.x+.28*detail.w);
    float edge=dLobe(372.*arch)*(.17+.61*detail.r);
    float clear=dLobe(r*7.);
    float pulse=.22+.42*c.full+.19*c.high+.49*energy;
    float radius=.019+.009*c.full+.004*c.high-.007*energy;
    float mask=dFall(radius-pixel,radius+pixel,r);
    float rim=edgeLight(r-radius,.00134);
    vec3 col=pine+moss*clear*(.19+.43*wind.w);
    col+=jade*wisps*clear*pulse;
    float fibres=wind.g*.46+.54*detail.g;
    float trail=dLobe(45.*(abs(thread)-.018-.053*(fibres-.53)));
    col+=reed*trail*(.12+.41*fibres)*clear*pulse;
    col+=celadon*edgeLight(thread-.012*fibres,.0011)*arm*(.32+.58*energy)*clear;
    col+=warm*edge*arm*clear*(.21+energy);
    col+=sun*dSoft(r*24.)*(.49+.78*energy);
    if(c.high>.5){
      float path=length(q*vec2(.63,1.))-.059-.022*release;
      float cut=path+.024*(wind.g-.5)+.004*(detail.w-.5);
      float sweep=.27+.66*dLobe((uv.x-.043)*13.);
      col+=reed*dLobe(75.*cut)*sweep*(.47+.47*release);
      col+=sun*edgeLight(cut,.00108)*sweep*(.62+energy+release);
    }
    float face=.64+.19*wind.r+.13*detail.r-.12*dLobe(44.*(q.y+.016));
    col=mix(col,mix(sun,warm,.72)*face,mask);
    col+=warm*rim*(.67+.49*energy);
    col+=sun*glint(q,.021+.023*energy)*(.26+energy);
    return col;
  }
  // The same front is tracked around the visible edge of the print.
  // It narrows as it approaches the water and vanishes on contact.
  vec3 impulsePath(vec2 p,Cast c,float t){
    float y=horizon()-p.y;
    float span=horizon()-ground()+.047;
    float v=y/span;
    if(v<.0||v>1.)return vec3(.0);
    float s=step(.0,p.x);
    float gain=impulse(c)*rankPower(c)*envelope(t-.493-.358*v,.054,.209);
    float bank=(1.-pow(1.-v,16.))*(1.-pow(v,15.));
    float dx=abs(p.x)-bank*(shoulder()+.011*sin(9.*v+.41+s));
    float thread=dx+.0024*sin(33.*v-5.*t)+.009*sin(v*13.+s*2.1);
    float tail=dLobe(dx*38.)+.28*dLobe(thread*94.);
    vec3 trace=warm*edgeLight(dx,.00144)+jade*edgeLight(thread,.00228);
    return gain*(tail*mix(jade,sun,.64)+trace)*smoothstep(.0,.06,v)*dFall(.91,1.,v);
  }
  vec3 pool(vec2 q,Cast c,float t){
    float z=1./(1.-2.6*q.y);
    vec2 plane=vec2(q.x,-q.y*3.35)*z;
    float radius=length(plane);
    float reach=rankPower(c)*impulse(c);
    float age=t-.853;
    float echo=c.high*envelope(age-.324-1.28*radius,.06,.71);
    float front=envelope(age-1.12*radius,.062,.54);
    float push=reach*(front+.52*echo);
    float gap=radius-age*.89;
    vec4 a=dTap(plane*vec2(12.,43.)+vec2(c.s,.267*c.t));
    vec4 b=dTap(plane*vec2(31.,87.)+vec2(c.s,.62*c.t)+.72*a.gb);
    float drift=.024*(a.y-.51)+.01*(b.w-.5);
    float slice=.017*sin(73.*radius-c.t*2.84)+drift;
    float bed=plane.x+(.73+push)*slice;
    float shimmer=dLobe((bed+.029*(b.y-.5))*24.);
    float poolLight=(.38+.38*a.z+.61*b.w);
    float flash=forceWave(c,t);
    vec3 color=deep+moss*poolLight*(.11+.19*dLobe(radius*5.));
    color+=sun*shimmer*(.27+.63*c.high)*poolLight*poolLight*dFall(.087,.38,radius);
    color+=jade*dLobe(bed*8.)*(.25+flash)*poolLight;
    color+=warm*push*dLobe((gap+drift)*61.)*(.39+.6*b.r);
    color+=jade*push*edgeLight(gap+drift,.0053);
    color+=sun*echo*reach*edgeLight(radius-.78*(age-.324)+drift,.006);
    color+=warm*flash*glint(q,.046);
    color+=moss*dLobe((q.y-.031)*82.)*(.22+.43*flash);
    return impression(color,q+.0014*b.rg,c,sun,poolLight,flash+.64*push,.77);
  }
  // Leaves spend a moment caught at the surface, rise in the wake
  // and settle with drag. Every leaf has its own axis, flex and mass.
  vec3 driftLeaves(vec3 col,vec2 p,Cast c,float t){
    float side=sign(p.x);
    float k=c.s+1.07*side;
    for(int i=0;i<6;i++){
      if(i>=3&&c.high<.5)break;
      float j=float(i);
      float seed=2.49*j+k;
      float n=fract(.614*j+.13*k);
      float u=fract(.672*j+.16*k);
      float age=t-.86-.23*u;
      float time=max(.0,age);
      float rise=(1.-exp(-3.41*time))*exp(-.58*time*time);
      float spin=.79*c.t+seed;
      float pulse=impulse(c)*rise;
      float lift=.075+.35*n+.18*c.high;
      float h=ground()-.014+lift*pulse;
      float x=uAspect*(.18+.14*u+.18*rise);
      float fade=envelope(age-.65,.73,1.29);
      if(i==1||i==4){
        h=horizon()-.015+.048*cos(.82*spin)-.066*pulse;
        x=.122+.057*sin(spin)+.077*pulse;
        fade=.86*smoothstep(.16,.63,c.t);
      }
      vec2 pos=vec2(side*x+.018*sin(2.48*spin),h+.024*sin(1.7*spin));
      float len=.031+.038*n;
      vec2 d=p-pos;
      if(dot(d,d)>len*len||fade<.001)continue;
      float theta=side*(seed+.39*sin(1.41*spin)+2.17*pulse);
      flyingLeaf(col,d,vec2(cos(theta),sin(theta)),len,seed,
        .79*sin(1.8*spin)+.8*pulse,.67*sin(spin),.68+.44*pulse,
        fade,warm,moss,reed);
    }
    return col;
  }
  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float t=beatTime(c);
    float charge=rankPower(c)*impulse(c)*envelope(t-.47,.42,.24);
    float press=forceWave(c,t);
    float give=impulse(c)*envelope(t-.61,.135,.34);
    vec4 air=billow(p*vec2(5.9,9.1)+c.s,.144*c.t);
    float y=(p.y-horizon())/roomScale();
    vec3 col=deep+moss*(.084+.27*air.x);
    col+=reed*(.12+.29*charge)*air.g*dLobe((abs(p.x)-shoulder())*13.);
    if(y>-.261)col=mix(col,vortex(vec2(p.x,y),c,t,charge,give),smoothstep(-.261,-.113,y));
    vec2 q=p-vec2(.0,ground()-.047);
    if(q.y<.074)col=mix(col,pool(q,c,t),dFall(.029,.073,q.y));
    col+=impulsePath(p,c,t);
    if(c.full>.5)col=driftLeaves(col,p,c,t);
    col=strike(col,p,c,reed,.239,air.x,press);
    return col*(.26+.74*smoothstep(.04,.162,p.y));
  }
`;export{y as breath};
