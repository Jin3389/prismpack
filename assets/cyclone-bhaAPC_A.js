import{a as e}from"./air-CWBKj6JX.js";import{c as t}from"./specimen-Cs8BscyI.js";import{a as o}from"./leaf-D_eMu1H4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const l=t+o,p=e+l+`
  const vec3 jade=vec3(.027,.558,.365);
  const vec3 mint=vec3(.514,1.043,.792);
  const vec3 straw=vec3(.961,.944,.43);
  vec3 iris(vec2 p,Cast c,float turn,float gust,float opening){
    float t=c.t;
    vec2 z=vec2(p.x-.037*sin(.68*t),p.y*2.17-.29*p.x);
    float r=length(z);
    float well=.027+.025*c.full+.021*c.high+.029*gust+.041*opening;
    // Curled cloud banks shear continuously towards the eye. The spiral
    // geometry stays bounded even when inspected for several minutes.
    vec2 q=spin2(-turn+2.54/(.57+5.61*r))*z;
    vec4 billowA=inkCloud(q*vec2(6.8,12.4)+c.s);
    vec2 b=spin2(.53+.57*r+.19*(billowA.y-.43))*q;
    vec4 billowB=bank(b*vec2(8.3,19.5),t,c.s);
    vec4 silk=dTap(b*vec2(17.,67.)+.91*billowA.zw);
    float lip=r-well+.061*(billowA.w-.53)+.035*(billowB.z-.5);
    float lit=smoothstep(.19,.82,.52*billowB.x+.48*billowA.y-.48*z.x);
    float line=lip+.028*(silk.y-.51);
    float arc=dLobe(line*92.)*(.17+lit);
    float tail=b.y+.068*(billowA.z-.5)+.012*(silk.g-.5);
    float unroll=dSoft(tail*50.)*smoothstep(.025,.13,r);
    float cloud=.32*billowA.x+.43*billowB.r+.25*silk.z;
    float cover=smoothstep(-.023,.026,lip);
    vec3 deep=vec3(.008,.032,.064)+vec3(.024,.142,.19)*(.42+cloud);
    vec3 cap=mix(deep,vec3(.022,.347,.286),lit)*(.41+.98*cloud);
    cap+=jade*cloud*dLobe(7.*lip)*(.36+.57*gust);
    cap+=mint*lit*(.16+.65*gust)*dLobe(19.*line);
    cap+=mint*.31*unroll*(.38+silk.w);
    vec3 sky=mix(deep*.45,cap,cover);
    sky+=mint*(.21+.52*gust+.22*c.high)*arc;
    sky+=straw*.39*dLobe(lip*32.)*dLobe((z.y+.05)*15.)*lit;
    if(c.high>.5){
      // The funnel opens onto a higher bank. The distant sky barely
      // moves while the nearby rim carries its shadow around the eye.
      vec4 cirrus=dTap(z*vec2(9.,31.)+vec2(c.s+.13*t,.32*t)+.31*billowA.zx);
      vec4 froth=dTap(b*vec2(38.,69.)+2.*billowB.xy+.65*silk.yz);
      float relief=.053*(billowB.y-.46)+.022*(silk.b-.51)+.009*(froth.w-.48);
      float ridge=lip+relief;
      float inner=dFall(-.024,.012,ridge);
      float haze=dSpot(vec2((z.x+.029)*9.2,(z.y+.046)*13.));
      float sun=haze*(.61+.61*cirrus.x);
      vec3 clear=mix(vec3(.023,.27,.36),vec3(.42,.84,.83),.39+.32*cirrus.y-.87*z.y);
      clear+=vec3(1.,.864,.49)*sun*(.21+.38*opening);
      float split=smoothstep(.03,.48,opening);
      float turnLight=.53-.38*sin(4.1*b.x-.63*t+2.86*b.y)-1.17*z.x;
      float catchLight=smoothstep(.28,.78,.54*turnLight+.51*billowB.r+.23*froth.g);
      float ridgeLight=dLobe(ridge*34.)*(.35+.79*froth.b)+.45*dSoft((ridge-.012)*149.);
      float shadow=dLobe((ridge-.022)*19.)*(.52+.21*silk.b);
      vec3 roof=mix(sky*(1.-shadow),clear,inner);
      roof+=vec3(1.,.917,.627)*catchLight*ridgeLight*(.19+.48*opening);
      roof+=mint*dLobe((ridge-.034)*16.)*catchLight*(.24+.31*opening)*silk.w;
      roof+=vec3(.84,.77,.47)*haze*(.073+.19*opening);
      sky=mix(sky,roof,split);
    }
    return sky;
  }
  // Particle and streak coordinates share the same bent streamlines.
  float bend(float y,float t,float k){
    return .076*sin(7.42*y-1.19*t+k)+.043*sin(11.3*y-.62*t+.28*k);
  }
  vec3 jet(vec2 p,float k,float lift,float gust,float rate){
    float v=p.y;
    float taper=.058+.065*(.56+.44*sin(v*11.+k));
    vec2 flow=vec2(p.x,v-lift*rate);
    vec4 a=inkCloud(flow*vec2(21.,3.3)+k);
    vec4 b=dTap(flow*vec2(71.,6.7)+a.zy);
    vec4 f=dTap(flow*vec2(207.,11.8)+.73*b.yx);
    float d=p.x-.074*(a.r-.5)-.027*(b.w-.5);
    float feather=.49*a.w+.31*b.r+.20*f.b;
    float lobe=dLobe(d/taper);
    float silk=smoothstep(.28,.77,feather);
    float streak=dSoft((d+.038*(f.g-.47))*218.)*silk;
    float glimmer=dSoft(181.*(d+.012*(f.x-.48)))*silk;
    vec3 col=jade*lobe*(.14+.49*silk);
    col+=mint*(.18*dLobe(d*57.)*feather+.49*glimmer+.19*streak+.11*lobe*b.z);
    col+=straw*motes(flow*vec2(44.,14.),1.4,.67,2.*lift)*lobe*.73;
    return col*(.43+.64*gust);
  }
  void leaves(inout vec3 col,vec2 p,float k,float lift,float gust,float depth,float t){
    // Vary flight times and tumble independently. Fade outside each
    // cell before the next vane arrives, so no leaf teleports on screen.
    float lengthY=.164+.109*depth;
    float rise=.42+.29*depth;
    float pos=(p.y-lift*rise)/lengthY+k;
    float id=floor(pos),key=id*4.491+k;
    vec4 r=texture2D(uNoise,(vec2(id,k*26.)+.5)/256.);
    float v=fract(pos)-.5;
    float age=p.y-v*lengthY;
    // Follow the tangent of bend(), including its drift in time.
    float ageT=max(.0,t-.14);
    float vy=rise*(.114+.704*3.65*3.65*ageT*exp(-3.65*ageT));
    float vx=.076*(7.42*vy-1.19)*cos(7.42*age-1.19*t+k)
      +.043*(11.3*vy-.62)*cos(11.3*age-.62*t+.28*k);
    float x=p.x-bend(age,t,k)+.092*(r.b-.5);
    float len=(.012+.024*depth)*(.72+.52*r.r);
    if(abs(x)>len||abs(v)*lengthY>len)return;
    float wobble=1.15*t+key+1.31*lift;
    float angle=atan(vy,vx)+.31*sin(wobble)+.19*cos(.68*wobble+key);
    float roll=key+(.39+.44*r.y)*t+1.09*lift;
    vec2 axis=vec2(cos(angle),sin(angle));
    float fade=dFall(.39,.496,abs(v))*smoothstep(.054,.243,age)*dFall(.82,1.035,age);
    flyingLeaf(col,vec2(x,v*lengthY),axis,len,key,roll,.86*sin(wobble+1.1),
      .41+.39*gust,fade*(.39+.45*depth),straw,jade,mint);
  }
  // The same off-axis hollow admits sunlight. Its moving lip casts
  // shafts through the updraft, widening with distance from the opening.
  vec3 spill(vec2 p,Cast c,float opening){
    float h=-p.y;
    if(h<.0||h>.58)return vec3(.0);
    float x=p.x-.037*sin(.68*c.t)+.029;
    float slope=x/(h+.088);
    float q=slope+.19*sin(c.t*.9)+.21;
    vec4 a=dTap(vec2(q*4.6+c.s,.31*c.t));
    vec4 b=dTap(vec2(q*13.2+c.s+.4*a.w,.49*c.t));
    float sun=dLobe(q*1.42)*(.12+.71*a.z+.25*b.x);
    float mask=smoothstep(.014,.089,h)*dFall(.14,.57,h);
    return vec3(.92,.994,.63)*opening*mask*sun*(.24+.44*opening);
  }
  // Close bank of vapour entrained from the foot. It rises in a broad
  // curl, folds over at the shoulders and joins the upper cloud deck.
  vec3 gustFront(vec2 p,Cast c,float s,float lift,float wake,float drive){
    float y=p.y;
    float v=y-contact()+.043;
    float angle=7.7*v-3.1*lift+1.27*s+.31*sin(c.s);
    float arc=.024*sin(angle)+.019*sin(1.65*angle-1.31*s);
    float path=.404-.078*dLobe((v-.3)*5.1)-.102*smoothstep(.49,.75,v);
    float x=abs(p.x)-path*uAspect-arc;
    float nearMask=smoothstep(.23,.412,abs(p.x)/uAspect);
    float mask=nearMask*smoothstep(-.107,.018,v)*dFall(.71,.853,v);
    if(mask<.001||abs(x)>.186)return vec3(.0);
    vec2 uv=vec2(x,v-.88*lift);
    vec4 drift=dTap(uv*vec2(16.,5.)+s+c.s);
    vec4 fold=dTap(uv*vec2(39.,10.)+1.47*drift.wy);
    vec4 grain=dTap(uv*vec2(115.,23.)+fold.wx+drift.zw);
    float d=x+.089*(drift.r-.5)+.034*(fold.b-.5)+.008*(grain.r-.5);
    float side=dLobe(d*17.);
    float rip=.49*drift.w+.34*fold.x+.17*grain.b;
    float striation=smoothstep(.29,.78,rip);
    float thread=dSoft((d+.016*(grain.z-.53))*178.)*(.32+.77*grain.g);
    float mist=side*(.21+.63*striation);
    float rim=dLobe((d+.017)*47.)*striation;
    vec3 layer=jade*mist+.67*mint*rim;
    layer+=vec3(.858,1.,.635)*(.59*thread+.48*rim)*(.26+.83*striation);
    return layer*mask*(.08+.22*drive+.65*wake);
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float lift=liftClock(t);
    float turn=.41*t+1.79*smoothstep(.22,1.16,t);
    float gust=envelope(c.lapse-.046,.41,.68)+.39*c.next;
    float release=envelope(c.lapse-.239,.386,.864);
    float openSky=c.high*(.93*release+smoothstep(.91,1.85,t)*(.39+.37*c.next+.058*sin(1.87*t)));
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float a=abs(p.x);
    float y=p.y-summit()+.004;
    vec3 col=vec3(.006,.028,.039)+jade*.059;
    if(y>-.41){
      col=mix(col,iris(vec2(p.x,y),c,turn,gust,openSky),smoothstep(-.38,-.023,y));
    }
    if(openSky>.001)col+=spill(vec2(p.x,y),c,openSky);
    float k=c.s;
    float waft=.51+.34*c.full+.15*c.high;
    float slide=.17*t+.74*smoothstep(.21,1.44,t);
    float foot=p.y-contact()+.031-.54*p.x*p.x;
    vec4 haze=inkCloud(vec2(p.x*9.-slide*2.3,foot*22.-.33*t)+k);
    float wedge=foot+.082*(haze.x-.51)-.22*p.x;
    vec4 shear=dTap(vec2((p.x-slide*.17)*19.,(wedge+.013*haze.b)*79.));
    float dust=wedge+.012*(shear.g-.5);
    vec3 footLight=mint*(.14+.29*gust)*dLobe(dust*144.)*(.27+.83*shear.r);
    footLight+=straw*motes(vec2((p.x-.24*slide)*16.,wedge*61.),.56,.63,t)
      *dLobe(wedge*14.)*(.34+.84*gust);
    footLight+=jade*dLobe(11.*wedge)*(.41+gust)*haze.w;
    footLight+=mint*dLobe(56.*wedge)*haze.z*(.25+.49*gust);
    col+=footLight*(1.-.43*c.high);
    if(c.high>.5){
      // A low bank winds into the two side currents. Its leading edge
      // is closer to the viewer and passes below the heel of the card.
      float travel=.137*t+.466*smoothstep(.26,1.22,t);
      float draw=envelope(c.lapse+.163,.26,.53)+.53*c.next;
      float y0=foot+.022+.044*sin(10.7*p.x-4.8*travel+.28*k)-1.15*p.x*p.x;
      vec2 st=vec2(p.x-.66*travel,y0);
      vec4 tuft=dTap(st*vec2(7.,25.)+k);
      vec4 ribbon=dTap(st*vec2(23.,66.)+tuft.yz*1.32);
      float eddy=y0+.071*(tuft.w-.5)+.017*(ribbon.g-.5);
      float band=dLobe(eddy*22.);
      float strand=dSoft((eddy+.011*(ribbon.r-.55))*143.);
      vec3 curl=jade*band*(.32+.63*tuft.r)+mint*(.61*strand+.29*band)*ribbon.z;
      col+=curl*(.23+.52*draw+.12*openSky);
      if(a>.18*uAspect){
        float pulse=envelope(c.lapse+.21-.52*p.y,.234,.443);
        float wake=pulse+.48*c.rest*envelope(c.cycle+.23-.52*p.y,.51,.86);
        col+=gustFront(p,c,sign(p.x),lift,wake,openSky);
      }
    }
    float mask=smoothstep(.047,.197,p.y)*dFall(.792,.97,p.y);
    for(int i=0;i<2;++i){
      float s=i==0?-1.:1.;
      float seed=k+2.37*s;
      float center=s*(.406-.106*dLobe(6.*(p.y-.46)))*uAspect;
      float x=p.x-center;
      if(abs(x)>.36)continue;
      float dx=x-bend(p.y,t,seed);
      float push=envelope(c.lapse+.36-.57*p.y,.37,.62)+.36*c.next;
      col+=jet(vec2(dx,p.y),seed,lift,push,.75)*waft*mask;
      if(c.full>.5){
        col+=.59*jet(vec2(dx*.83+.055*s,p.y),seed+6.,lift,push,.47)*mask;
        leaves(col,vec2(x,p.y),seed,lift,push,.32,t);
      }
      if(c.high>.5||i==0)leaves(col,vec2(x,p.y),seed,lift,push,.81,t);
    }
    return col*(.45+.55*smoothstep(.014,.18,p.y))*(.66+.34*c.full);
  }
`;export{p as cyclone};
