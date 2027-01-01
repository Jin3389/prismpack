import{w as e}from"./optics-Do5rthWM.js";import{t}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const a=`
  float currentTime(){
    float base=uAge*(.98+.045*fract(17.*uSeed))*(uTier<2.5?1.57:1.);
    return base+.06*sin(uB)*smoothstep(.0,.5,base);
  }
  float lap(){return 5.77+.78*uSeed;}
  float wake(float x,float a,float b){
    return smoothstep(-a,.0,x)*(1.-smoothstep(.0,b,x));
  }
`,f=e+t+a+`
  const vec3 silver=vec3(.68,.9,1.23);
  const vec3 sapphire=vec3(.027,.31,.85);
  const vec3 ghost=vec3(.57,.13,1.);
  const vec3 spore=vec3(.037,1.,.516);

  // Seen from underneath. The growing spacing between adjacent wavelets
  // and the rays use a common vanishing point.
  vec3 ocean(vec2 p,float t,float k,float sky,float renewed,float high){
    float h=1.-p.y;
    float x=p.x+.048+.018*sin(k);
    float a=x/(.249+h);
    vec4 gap=dTap(vec2(4.51*a-.103*t,k+.074*t));
    vec4 slit=dTap(vec2(22.6*a+.32*gap.r,k+.15*t));
    vec4 pin=dTap(vec2(61.2*a-.42*gap.b,k-.24*t));
    float ray=pow(.57*gap.b+.31*slit.x+.12*pin.x,2.)*dLobe(a*1.34);
    float fan=dLobe((a-.13)*3.27)+.43*dLobe((a+.47)*5.);
    vec3 c=mix(vec3(.007,.007,.03),vec3(.011,.12,.248),dLobe(h*3.87)*sky);
    c+=vec3(.017,.084,.16)*dSoft(x*6.7)*dLobe(h*2.3)*sky;
    c+=mix(sapphire,vec3(.055,.81,.68),renewed)*ray*(.34+.37*fan)*dLobe(h*3.2)*sky;
    if(h<.395){
      vec3 depthLight=c;
      vec2 u=vec2(x*9.,h*16.)/(.43+1.6*h);
      u+=vec2(.116*t,k-.126*t);
      vec4 d=dTap(u)-.5;
      vec4 b=dTap(u*2.3+d.zy*1.4+.054*t)-.5;
      vec4 n=dTap(u*4.13+b.xw*1.13+d.xy*1.38-.058*t)-.5;
      vec4 f=dTap(u*9.02+n.xy+b.xy*2.13)-.5;
      float pool=h-.08+.056*d.r+.021*b.x+.014*n.r;
      float v=dLobe((pool+.06)*9.02);
      float w=.59*d.x+.27*b.r+.108*n.g+.032*f.z;
      float r=.7*d.b+.28*b.g+.128*n.x+.037*f.r;
      float film=dLobe(20.*w)+.55*dLobe(27.*r);
      float lace=dLobe(64.*w)+.69*dLobe(57.*r);
      float face=dLobe(x*6.79);
      vec3 water=mix(vec3(.044,.38,.74),vec3(.039,.85,.54),renewed);
      c+=v*sky*(.32+.68*face)*water*(.43+.55*d.y+.65*film+.26*lace);
      c+=silver*sky*(.05+.7*face)*v*(.11+.31*film+.54*lace+.3*high*fan);
      c*=.79-.26*renewed;
      c+=spore*renewed*.48*dLobe((pool-.045)*14.6)*(.36+.32*n.r+.39*film);
      c=mix(depthLight,c,dFall(.139,.386,h));
    }
    return c;
  }
  // One continuous descent. The current bends into the same mouth as
  // the accretion shelf. Lost light and its wake use this path together.
  vec2 downflow(float u,float bank,float mouth,float bow){
    float h=1.-u;
    float l=u*u;
    float x=mix(bank,mouth,l*l*u)+bow*(4.*u*h);
    return vec2(uAspect*x,.117+.813*h*(1.-.89*l));
  }
  vec3 fallout(vec2 p,float age,float k,float power,float full){
    if(age>1.65)return vec3(.0);
    vec3 c=vec3(.0);
    for(int i=0;i<9;i++){
      if(i>=5&&full<.5)break;
      if(i>=7&&uTier<3.5)break;
      float j=float(i);
      vec4 r=texture2D(uNoise,(vec2(53.+j,7.+floor(k*6.))+.5)/256.);
      float side=mod(j,2.)>.5?1.:-1.;
      float start=.024+j*.036+.067*r.x;
      float span=1.04+.092*r.y-.013*j;
      float phase=(age-start)/span;
      if(phase<=.0||phase>1.08)continue;
      float u=clamp(phase,.0,1.);
      float bank=side*(i<7?.345+.096*r.z:.11+.109*r.z);
      float bow=side*(.012+.043*r.w);
      float mouth=side*(.009+.046*r.x);
      vec2 head=downflow(u,bank,mouth,bow);
      if(abs(head.y-p.y)>.144||abs(head.x-p.x)>.144)continue;
      vec2 v=p-head;
      vec2 vel=head-downflow(u-.015,bank,mouth,bow);
      vec2 tangent=normalize(vel);
      float ahead=dot(v,tangent);
      float d=abs(dot(v,vec2(tangent.y,-tangent.x)));
      float focus=.77+.4*r.w;
      float core=dSpot(vec2(d/.0023,ahead/.0058)/focus);
      float glow=dSpot(v*83./focus);
      // Sample the actual earlier position along the curve. A straight
      // extrapolation would point the wake out of the trench on arrival.
      float dt=clamp(-ahead*.015/max(.002,length(vel)),.0,.104);
      vec2 back=downflow(u-dt,bank,mouth,bow);
      float tail=dSpot((p-back)*353./focus)*dLobe(dt*27.)*dFall(.09,.104,dt);
      float fade=smoothstep(.0,.105,u)*dFall(.916,1.015,phase);
      vec3 tint=mix(silver,ghost,smoothstep(.16,.95,u));
      c+=tint*(1.31*core+.195*glow+.38*tail)*fade*power*(i<7?1.:.54);
    }
    return c;
  }
  // A foreshortened accretion shelf. The two edges of the dark hollow
  // overlap only near the source, so there is no horizontal reflection seam.
  vec3 trench(vec2 p,float t,float k,float feed,float split,float full){
    vec2 q=vec2(p.x,(p.y-.117-.029*p.x)*2.96);
    float r=length(q);
    vec2 u=q*vec2(1.,.88);
    float a=.55*t+.43*sin(.53*t+k)-2.55*log(.035+r);
    u=mat2(cos(a),sin(a),-sin(a),cos(a))*u;
    u*=vec2(9.,10.);
    vec4 d=dTap(u+k)-.5;
    vec4 b=dTap(u*2.13+1.36*d.rg+k)-.5;
    vec4 n=dTap(u*4.7+b.rb*1.77+d.wz*1.38+k+.077*t)-.5;
    vec4 f=dTap(u*10.3+n.xy*1.98+b.xy*1.28)-.5;
    float m=.6*d.r+.25*b.g+.12*n.x+.055*f.w;
    float lip=r+.139*m+.017*b.r;
    float ring=dLobe((lip-.084-.025*feed)*22.);
    float swath=dLobe((lip-.143)*8.3);
    float vein=dLobe((m+.19*b.x)*14.);
    float fire=dLobe((m+.22*f.y)*23.);
    vec3 c=vec3(.079,.017,.204)*swath*(.47+1.48*feed+.36*full);
    c+=vec3(.51,.105,.81)*ring*(.23+.95*feed)*(.47+.56*vein+.22*fire+.36*d.x);
    c+=vec3(.89,.301,.73)*dLobe((lip-.076)*85.)*(.32+.66*feed);
    c+=ghost*swath*(.18*vein+.09*fire)*(.26+feed);
    c+=vec3(.113,.047,.277)*dSoft(r*6.3)*(.61+.65*d.x);
    c*=smoothstep(.016,.071,lip);
    c+=(ghost+vec3(.49,.37,.72))*dLobe(r*16.)*feed;
    c+=(spore+.22*silver)*dLobe(r*19.)*split;
    return c;
  }
  vec3 renderScene(vec2 uv){
    float t=currentTime(),age=mod(t,lap());
    float k=17.24*uSeed;
    float high=step(3.5,uTier), full=step(2.5,uTier);
    float power=t<lap()?1.:.64;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float y=p.y;
    float dim=wake(age-.97,.86,1.68)*power;
    float feed=wake(age-1.19,.46,.63)*power;
    float split=wake(age-1.47,.31,.83)*power;
    float renewed=high*wake(age-2.93,.58,1.73)*power;
    vec3 c=ocean(p,t,k,1.-.88*dim,renewed,high);
    c+=fallout(p,age,k,power,full);
    float sink=sat((age-.151)/1.07);
    vec2 drain=downflow(sink,.398,.033,.024);
    float fall=dLobe((y-drain.y)*5.61);
    float dx=(abs(p.x)-drain.x)/uAspect;
    vec4 salt=dTap(vec2(dx*17.,y*6.+2.17*sink)+k)-.5;
    c+=mix(sapphire,ghost,sink)*fall*dLobe((dx+.052*salt.x)*9.7)
        *(.18+.16*salt.g)*dim*smoothstep(.0,.31,age)*dFall(1.18,1.56,age);
    if(y<.426)c+=trench(p,t,k,feed,split,full)*dFall(.296,.418,y);
    float z=y-.113;
    float surge=wake(age-1.41-z*1.72,.42,.97)*smoothstep(.0,.151,z);
    vec2 a=vec2(p.x*8.2+sin(5.*y+.26*t+k),y*2.4-.33*t);
    vec4 f=dTap(a+k)-.5;
    vec4 u=dTap(a*2.72+f.xy*1.48)-.5;
    float shade=dLobe((abs(p.x)-.154+.087*f.x+.038*u.y)*11.6);
    // Loose curtains of bioluminescence light the water behind the forks.
    float band=(p.x+.024*sin(13.*y+k)+.016*u.g)*27.;
    vec4 gauze=dTap(vec2(band+.56*f.y,k+.13*t+y*2.7));
    vec4 lines=dTap(vec2(band*4.3+1.35*gauze.r,k-.15*t+y*7.));
    float after=smoothstep(1.32,2.81,t)*(.57+.25*sin(.91*t+k+.73*y*5.));
    float aurora=(.17+.84*gauze.b*gauze.b+.31*lines.g)*dLobe((abs(p.x)-.173+.038*f.y)*11.);
    float current=dLobe((y-.53+.103*u.x)*2.51)*smoothstep(.104,.25,y);
    c+=vec3(.04,.318,.266)*aurora*current*(.43*after+surge)*(.3+.7*full);
    c+=vec3(.036,.246,.197)*shade*(.7+.6*f.b+.41*u.r)*(.21+.82*surge)*smoothstep(.06,.24,y);
    vec2 d=p+vec2(.011*sin(3.*y+.41*t),.018*t);
    c+=silver*dDust(d,33.,t,.068)*(.18+.17*full);
    return c*(.64+.22*full+.14*high);
  }
`;export{f as abyss,a as migration};
