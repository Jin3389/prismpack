import{a as e}from"./air-DCgKqfgS.js";import{w as t}from"./leaf-Dqvap5nD.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const p=e+t+`
  const vec3 jade=vec3(.027,.558,.365);
  const vec3 mint=vec3(.514,1.043,.792);
  const vec3 straw=vec3(.961,.944,.43);
  vec3 iris(vec2 p,Cast c,float turn,float gust){
    float t=c.t;
    vec2 z=vec2(p.x-.037*sin(.68*t),p.y*2.17-.29*p.x);
    float r=length(z);
    float well=.027+.025*c.full+.021*c.high+.029*gust;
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
    float lengthY=.13+.093*depth;
    float pos=(p.y-lift*(.51+.21*depth))/lengthY+k;
    float id=floor(pos),key=id*4.491+k;
    vec4 r=texture2D(uNoise,(vec2(id,k*26.)+.5)/256.);
    float v=fract(pos)-.5;
    float age=p.y-v*lengthY;
    float vx=.29*cos(7.42*age-1.19*t+k)+.24*cos(11.3*age-.62*t+.28*k);
    float x=p.x-bend(age,t,k)+.092*(r.b-.5);
    float len=(.017+.043*depth)*(.72+.56*r.r);
    if(abs(x)>len||abs(v)*lengthY>len)return;
    float wobble=1.64*t+key+1.63*lift;
    float angle=1.2-vx+.86*sin(wobble)+.57*cos(.68*wobble+key);
    float roll=key+(.69+.93*r.y)*t+1.7*lift;
    vec2 axis=vec2(cos(angle),sin(angle));
    float fade=dFall(.39,.496,abs(v))*smoothstep(.054,.243,age)*dFall(.82,1.035,age);
    flyingLeaf(col,vec2(x,v*lengthY),axis,len,key,roll,.86*sin(wobble+1.1),
      .55+.42*gust,fade*(.48+.52*depth),straw,jade,mint);
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float lift=liftClock(t);
    float turn=.41*t+1.79*smoothstep(.22,1.16,t);
    float gust=envelope(c.lapse-.046,.41,.68)+.39*c.next;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float a=abs(p.x);
    float y=p.y-summit()+.004;
    vec3 col=vec3(.006,.028,.039)+jade*.059;
    if(y>-.41){
      col=mix(col,iris(vec2(p.x,y),c,turn,gust),smoothstep(-.38,-.023,y));
    }
    float k=c.s;
    float waft=.51+.34*c.full+.15*c.high;
    float slide=.17*t+.74*smoothstep(.21,1.44,t);
    float foot=p.y-contact()+.031-.54*p.x*p.x;
    vec4 haze=inkCloud(vec2(p.x*9.-slide*2.3,foot*22.-.33*t)+k);
    float wedge=foot+.082*(haze.x-.51)-.22*p.x;
    vec4 shear=dTap(vec2((p.x-slide*.17)*19.,(wedge+.013*haze.b)*79.));
    float dust=wedge+.012*(shear.g-.5);
    col+=mint*(.14+.29*gust)*dLobe(dust*144.)*(.27+.83*shear.r);
    col+=straw*motes(vec2((p.x-.24*slide)*16.,wedge*61.),.56,.63,t)
      *dLobe(wedge*14.)*(.34+.84*gust);
    col+=jade*dLobe(11.*wedge)*(.41+gust)*haze.w;
    col+=mint*dLobe(56.*wedge)*haze.z*(.25+.49*gust);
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
      if(c.high>.5||i==0)leaves(col,vec2(x,p.y),seed,lift,push,.97,t);
    }
    return col*(.45+.55*smoothstep(.014,.18,p.y))*(.66+.34*c.full);
  }
`;export{p as cyclone};
