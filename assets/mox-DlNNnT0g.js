import{r as t}from"./relicJewel-B_yRAlQn.js";import{r as a}from"./optics-3n-PN87n.js";import{t as l}from"./water-CQFUn7d7.js";import{m as s,f as i}from"./heat-D0didjbR.js";import"./crystal-D3xROT7Y.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const o=`float G(float x,float w){return dLobe(x/w);}
float P(float age, float attack, float decay, float high){
  float later=mod(age+1.,5.34)-1.;
  return strike(age,attack,decay)+high*.46*step(4.34,age)*strike(later,attack,decay);
}`,f=`vec3 spout(vec2 p,float a,float dur,float t,Spell s,float keep){
 float side=sign(p.x),x=abs(p.x);
 float depth=.908-p.y;
 float q=sat((depth+.005)/.752);
 float u=sqrt(q+.027)-.16432;
 float life=u/.849;
 float travel=dur*life;
 float age=a-travel;
 float head=P(age,.143,.48,s.high);
 float tail=P(age-.185,.19,.73,s.high);
 float f=.64*head+.36*tail;
 float time=(t-travel)*1.86+.375*side;
 float path=.027+(uAspect*.458-.027)*(1.-exp2(-life*11.8));
 path-=.065*smoothstep(.73,1.,life);
 float scatter=smoothstep(.064,.34,life)*dFall(.85,1.15,life);
#ifdef GLASSBLOOD
 path-=.017*scatter*sin(life*12.83+side*.63-.62*t);
#else
 path+=.012*scatter*sin(life*13.+.82*side-.81*t);
#endif
 float sway=.013*sin(3.3*time+2.2*side)+.0071*sin(6.8*time+.73*side);
 float d=x-path+sway*scatter;
 float strength=.75+.25*side;
 float cap=smoothstep(-.021,.008,depth)*dFall(.744,.793,depth);
 float width=(.013+.013*life)*(.76+.54*tail+.47*s.high*head);
 float stay=(.072+.12*s.high+.062*sin(2.4*time+side))*keep;
 float energy=(f+.71*stay)*(.71+.29*s.high)*mix(strength,1.,s.high);
 if(cap<.001||abs(d)>.169)return vec3(0.);
 vec2 pos=vec2(d*21.+1.3*side,life*6.-(time+travel*1.86)*3.35);
 vec4 n=inkCloud(pos);
 vec4 m=dTap(pos*vec2(2.58,3.64)+1.6*n.wz);
 vec4 fine=dTap(pos*vec2(6.9,4.5)+n.yw+1.92*m.zw);
 float distort=(n.g-.5)*.080+.020*(m.z-.5)+.009*(fine.x-.5);
 float v=d+distort*(.18+.68*scatter+.28*q);
 float shape=.49*n.x+.32*m.y+.19*fine.z;
 float mass=G(v,width*(.42+1.02*shape));
 float envelope=G(d,.053)*(.49+n.r);
 float edge=G(v+.013*n.w,width*.153)*smoothstep(.18,.68,shape);
 float halo=G(d,.071)*(.11+.32*n.y);
 vec3 c=dye*(envelope*.52+halo)*energy;
#ifdef GLASSBLOOD
 float slug=G(v-.006,.014)*(shape+.25);
 c+=brFlame(.39+.72*shape)*(slug+.41*mass)*energy*1.5;
 c+=white*edge*energy*1.29;
 c+=lit*G(v,.009)*(.28+fine.y)*head;
 c+=white*G(d,.018)*G(age,.046)*(.23+.87*m.z);
 c+=lit*motes(pos*vec2(1.36,2.4),2.,.62,t)*halo*(tail+.75*stay);
#else
 float layer=G(v+.021*(m.w-.41),width*1.13);
 float caustic=G(v+.008+.017*(m.w-.41),.0021);
 c+=mix(dye,lit,.29+.86*shape)*(mass*.49+layer*.36+.23*m.b*envelope)*energy;
 c+=white*(1.22*edge+.51*caustic*layer+.49*mass*G(shape-.62,.049))*energy;
 c+=vec3(.045,.94,.85)*G(v,.023)*G(age,.104)*(.31+fine.z);
 c+=lit*motes(pos*vec2(1.03,2.3),1.68,.61,t)*envelope*(tail+.68*stay);
#endif
 return c*cap;
}`,c=`vec3 scatterShot(vec2 p,float a,float site,float high,float t){
 if(p.y<.124||p.y>.44||high<.5)return vec3(0.);
 float x=abs(p.x),side=sign(p.x);
 vec3 acc=vec3(0.);
 float b=mod(a+1.,5.34)-1.;
 float size=a>4.34?.55:1.;
 if(b<-.03||b>1.47)return acc;
 for(int i=0;i<12;i++){
  float fi=float(i);
  float r=fract(.831*fi+.34+.051*side);
  float m=fract(.321*fi+.079+.156*side);
  float c=fract(3.92*r+2.17*m);
  float second=i<7?0.:1.;
  float dt=b-.079*r-.157*m-second*2.22*site;
  float vx=mix(.59*(m-.47),.183+.37*r,second);
  float vy=(.43+.406*c+.093*m)*mix(1.,1.23,second)*size;
  vec2 center=vec2((1.-second)*site+dt*vx,.161+dt*(vy-1.67*dt));
  vec2 v=vec2(vx,vy-3.34*dt);
  vec2 d=vec2(x,p.y)-center;
  float rr=(.00184+.00362*r*r)*size;
  vec2 vel=normalize(v+vec2(.0001));
  vec2 q=vec2(dot(d,vec2(vel.y,-vel.x)),dot(d,vel)/(1.+2.9*length(v)))/rr;
  float h=dot(q,q);
  float mask=smoothstep(-.016,.044,dt)*smoothstep(.145,.178,center.y)*dFall(.78,.89,dt);
#ifdef GLASSBLOOD
  vec3 gl=white*exp2(-1.62*h)+lit*exp2(-.53*h)+dye*.31*exp2(-.052*h);
#else
  vec3 gl=lit*exp2(-.89*h)+white*(.42*G(h-.74,.48)+dSpot((q-vec2(.26,.43))*2.6));
#endif
  acc+=mask*gl;
 }
 return acc;
}`,r=` float t=s.t;
 float dur=.48+.243*s.full;
 float a=t-(.51+.303*s.full);
 float age=a-dur;
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 float flare=P(a,.167,.51,s.high);
 float first=smoothstep(.01,.71,t);
 float strength=.54+.22*s.full+.24*s.high;
 float keep=s.full*(.68+.32*s.high)*smoothstep(-.24,.82,age);
 float backlight=P(age-.31,.18,.79,s.high);`,h=`#ifdef GLASSBLOOD
 c+=corona(p,t,first,flare,backlight,s);
 c+=spout(p,a,dur,t,s,keep)*strength;
#else
 c+=dye*G(y-.91,.137)*(.23+.48*fog.z)*(.29+.68*first);
 c+=vec3(.085,.089,.39)*fog.y*G(y-.87,.31);
 if(y>.69){
   vec2 b=(p-vec2(.0,.902))*vec2(6.,13.);
   b*=spin2(.34*t);
   vec4 sky=inkCloud(b+vec2(.13*t,-.07*t));
   vec4 silk=dTap(b*3.16+1.74*sky.xz);
   float seam=sky.g*.64+silk.z*.36-.52;
   float weight=G(y-.902,.116)*(.53+backlight+.21*keep);
   c*=.51+.58*sky.x;
   c+=weight*(vec3(.21,.174,.68)*G(seam,.086)*.51+lit*G(seam,.02)*silk.w*.25);
   c+=white*motes(b*5.,1.07,.76,t)*weight*.61;
   c=lens(c,p,t,a,keep,s);
  }
 c=rain(c,p,a,dur,t,s,keep);
#endif
 if(y<.43){
#ifdef GLASSBLOOD
  c=rupture(p,age,keep,s,c);
#else
  c=tide(p,age,keep,s,c);
#endif
  c+=scatterShot(p,age,.458*uAspect-.065,s.high,t);
  c*=mix(strength,1.,smoothstep(.31,.428,y));
 }`,n=` // Backscatter reaches the setting only once the surface has taken the load.
 if(s.high>.5){
  float height=sat((y-.152)/.738);
  float sweep=P(age-.36-.67*height,.12,.52,s.high);
  float taper=smoothstep(.65,1.,height);
  float climb=abs(x)-mix(uAspect*.455,.009,taper);
  vec2 v=vec2(climb*24.+side*.43,31.*(height-1.21*t));
#ifdef GLASSBLOOD
  float shellLight=G(climb,.074)*sweep;
  float sparks=motes(v*.72,2.84,.48,t)+.23*motes(v*1.54+11.,1.82,.63,t);
  c+=shellLight*(lit*(.098+.23*fog.x)+white*sparks*2.9);
#else
  float shellLight=G(climb,.057)*sweep;
  float flecks=motes(v*.54,1.28,.66,t)+.61*motes(v+6.,1.04,.52,t);
  c+=shellLight*(vec3(.14,.76,.89)*(.12+.12*fog.y)+white*flecks*1.76);
#endif
  c+=white*glint(p-vec2(.01,.858),.022)*P(age-1.01,.11,.53,s.high)*1.21;
 }`,p=`// The cooler outer layer has its own lower velocity. The gem sees the
// hot patch under its table, not a second independently pulsing spotlight.
vec3 corona(vec2 p,float t,float ready,float fire,float backlight,Spell s){
  vec2 h=vec2(p.x,p.y-.908);
  float r=length(h);
  float side=sign(h.x);
  float flow=t+.51*ready+.48*smoothstep(.86,1.93,t);
  vec2 pos=vec2(h.x,h.y*1.35);
  vec2 v=spin2(.26*flow+.79*G(r-.067,.11))*pos;
  vec4 cloud=inkCloud(v*9.6+vec2(.12,.08)*flow);
  vec4 lace=dTap(v*23.+cloud.zy*2.7);
  vec4 wisps=dTap(v*62.+3.4*lace.zw+.83*cloud.xw);
  float density=.52*cloud.b+.32*lace.g+.16*wisps.r;
  float drift=length(pos)-.111-.093*(density-.5)-.056*(lace.y-.46)-.011*(wisps.g-.5);
  float space=G(r-.105,.16);
  float high=G(drift,.053)*smoothstep(.24,.78,density);
  float curl=G(drift,.011)*smoothstep(.30,.80,.62*lace.g+.38*wisps.b);
  vec3 c=ink*(.46+.51*cloud.z)*space;
  c+=dye*(cloud.y*cloud.y*space*.36+high*.65+curl*.48)*(.26+.35*s.full+.35*s.high+.5*fire);
  c+=lit*(high*.22+curl*.75)*(.31+.48*fire+.3*backlight);
  c+=lit*G(r,.108)*(.31*ready+.51*fire+.21*backlight)*(.56+.66*lace.g);
  float rim=drift-.006+.011*(wisps.y-.5);
  c+=white*s.high*G(rim,.0035)*(.22+.37*fire)*smoothstep(.37,.8,density);
  c+=s.high*lit*motes(v*31.+vec2(.45,.13)*t,1.08,.45,t)*space*(.4+high);
  float outflow=smoothstep(.54,.98,t);
  float island=(.54+.46*smoothstep(.057,.13,r))*(.31+.26*outflow+.31*fire);
  c*=island;
  float edge=G(drift-.013,.006)*(.39+.73*lace.w);
#ifdef GLASSBLOOD
  c+=vec3(.288,.047,.105)*space*cloud.g*(.24+.51*backlight);
  c+=gold*edge*high*(.31+.46*fire);
#else
  c+=vec3(.168,.094,.397)*space*cloud.g*(.55+.43*backlight);
  c+=vec3(.05,.96,.82)*edge*high*(.35+.71*fire);
#endif
  c+=white*G(drift,.003)*curl*fire*.89;
  return c*smoothstep(.62,.82,p.y);
}`,d=`// A pair of impinging streams sends a pair of crests towards the centre.
// The optical ripples below them use the same arrival times.
vec3 tide(vec2 p,float a,float keep,Spell s,vec3 c){
 float t=s.t,x=p.x,y=p.y;
 float site=uAspect*.458-.065;
 float dist=abs(x)-site;
 float rad=abs(dist);
 float travel=2.22*rad;
 float wave=P(a-travel,.114,.38,s.high);
 float follow=P(a-travel-.19,.13,.67,s.high);
 float jump=P(a-2.22*site-.034,.129,.59,s.high)*s.high;
 float left=2.16*sqrt((x+site)*(x+site)+.00038)-.033;
 float right=2.29*sqrt((x-site)*(x-site)+.00027)-.035;
 float l=P(a-left,.132,.31,s.high);
 float r=P(a-right,.146,.34,s.high);
 float frothL=P(a-left-.056,.12,.23,s.high);
 float frothR=P(a-right-.072,.11,.25,s.high);
 float impact=P(a,.11,.59,s.high);
 float focus=G(x-.009-.018*sin(4.*a),.037+.008*sin(7.*t))*jump;
 float shoulder=G(rad,.041)*impact;
 float energy=.20+.18*s.full+.17*keep+.32*wave+.36*focus;
 vec2 rip=tmWave(x,t,.17+.44*wave+.33*keep);
 float swell=.013*sin(13.8*x+.73*t)*keep;
 float mass=(.014+.012*s.full)*(.92*l+1.06*r)-.01*follow+.039*focus+.021*shoulder;
 mass+=.009*(frothL+.76*frothR)*sin(x*67.-5.*t);
 vec2 v0=vec2(x*17.,-t);
 vec4 turbulent=inkCloud(v0);
 vec4 detail=dTap(v0*4.8+turbulent.zw+vec2(.0,-1.14*t));
 float lip=.158+rip.x+swell+mass*(.56+.51*turbulent.g+.34*detail.z);
 float h=y-lip;
 float z=max(-h,0.);
 float gust=.16+.72*impact+.81*jump+.53*keep;
 if(h<.01){
   float dep=(.158-y)*4.7;
   float view=1./max(.44,.86+dep);
   vec2 q=vec2(28.*x,13.1)*view+vec2(0.,mass*1.12);
   vec4 b=dTap(q+vec2(.27*t,-.56*t));
   vec4 m=dTap(q*vec2(2.14,3.23)+1.46*b.zx+vec2(-.31*t,.49*t));
   vec4 f=dTap(q*vec2(4.37,7.21)+2.09*m.zx+vec2(.19*t,.92*t));
   float h0=.56*b.x+.29*m.z+.15*f.w-.51;
   float bend=x+h0*(.24+.23*z)+.022*(f.x-.5);
   float arrival=a-2.22*length(vec2(rad,z*1.89));
   float line=P(arrival,.11,.49,s.high);
   float whitecap=G(h0-.124,.043)*(.11+.71*f.b+.23*m.w);
   float reflection=G(bend,.057+.34*z)+.51*G(abs(bend)-site,.038);
   float caustic=G(h0-.082,.021)*G(m.y-.49,.28);
   float edge=G(h+.024+.014*(f.x-.5),.006);
   float lens=G(h+.046+.041*wave,.037)*(.47+.53*m.r);
   float ray=G(x+.25*h+.047*(m.x-.5),.039);
   vec3 basin=ink*.51+dye*(.086+.28*b.x+.23*line+.21*ray);
   float roll=sin(185.*z+8.*h0+2.12*t);
   float filament=G(roll-.75,.25)*G(h0-.04,.16);
   float displaced=G(2.8*z+.9*abs(dist)+h0*.18-.68*(a-.19),.029);
   basin+=lit*(.41*filament+.16*reflection+.82*displaced);
   basin+=white*(.54*whitecap+.31*filament)*(.21+.4*line+reflection*.68);
   basin+=vec3(.31,.126,.76)*G(h0+.03,.09)*(.34+.24*line);
   basin+=vec3(.013,.67,.66)*lens*(.49+.68*line);
   basin+=lit*(.63*whitecap+caustic*.44+.051+.56*ray+.32*reflection)*(.46+.54*keep+.84*line);
   basin+=white*(.31*edge+.56*caustic+.77*whitecap)*reflection*gust;
   basin+=mix(dye,lit,.61)*lens*(.76+.57*line);
   basin+=white*G(h+.011,.008)*(.15+.69*f.x)*(.49+.53*wave);
   c=mix(c,basin*energy*dFall(.15,.282,z),dFall(-.002,.003,h));
 }
 float skim=G(h,.0019);
 float wind=G(h+.007,.014)*(.41+.78*wave+.72*focus);
 c+=white*wind*(.11+.9*smoothstep(.39,.88,detail.x*.72+turbulent.z*.28));
 c+=vec3(.041,.92,.78)*G(h+.028,.032)*(.43*shoulder+.37*focus+.43*wave);
 c+=white*G(h-.005,.004)*(.23+turbulent.z)*wind;
 c+=lit*G(h,.038)*(.13+.26*gust+.11*turbulent.g);
 c+=white*skim*(.20+.64*turbulent.r)*(.31+.74*energy);
 float arch=.024*(frothL-frothR);
 float spray=G(h-.006-arch+.012*(detail.x-.5),.008);
 c+=white*spray*(.25+.77*detail.g)*(.76*frothL+.71*frothR);
 c+=lit*G(h-.017,.035)*(.42*wave+.19*jump)*turbulent.r;
 float foam=(.13+1.05*wave+.85*jump+.13*keep)*G(h,.011+.016*wave);
 c+=tmSpray(p+vec2(0.,-.84*mass-.02*t),.46,.0,foam*1.34,x);
 c+=lit*G(h,.12)*(.32*focus+.28*shoulder+.13*wave);
 return c;
}`,v=`// The meniscus swells around the stone. When it breaks, beads leave
// its two ends with different launch speeds and a common acceleration.
vec3 lens(vec3 bg,vec2 p,float t,float a,float keep, Spell s){
 vec2 q=p-vec2(.0,.905);
 float first=smoothstep(-.82,-.06,a);
 float tear=smoothstep(-.11,.32,a);
 float rest=.73+.11*sin(1.72*t)+.07*cos(2.37*t);
 float wide=(.078+.063*first+.076*tear)*(.65+.35*s.full);
 float h=.052+.032*first-.019*tear;
 vec2 radial=q/vec2(wide,h);
 vec4 w=dTap(vec2(q.x*16.+t*.27,q.y*19.-t*.33));
 vec4 n=dTap(radial*vec2(4.,3.)+w.zx+t*.22);
 float l=length(radial)+.24*(w.x-.5)+.079*(n.w-.51)+.13*radial.x*radial.y;
 float edge=G(l-.98,.033),lip=G(l-.88,.12);
 vec2 norm=radial*(1.+.2*(w.yz-.5));
 float band=G(norm.y-.59+.43*norm.x,.22);
 float sun=G(norm.y-.77-.29*norm.x,.044)+G(norm.y+.76-.36*norm.x,.061);
 float frost=G(l-.98,.15)*G(norm.x+.62,.31);
 float fire=P(a,.22,.52,s.high);
 float mass=(1.-tear)*first;
 float fall=1.-smoothstep(.76,1.21,abs(radial.x));
 float edgeL=(.09+.81*w.z*w.z)*(.36+.89*mass+.6*fire);
 vec3 skin=mix(bg*.66,ink,.32);
 skin+=dye*(.094+.36*band+.3*lip+.12*n.w);
 skin+=vec3(.046,.68,.83)*(.56*lip+.26*sun);
 skin+=white*(sun*.34+frost*.82)*mass;
 vec3 c=mix(bg,skin,mass*dFall(.95,1.04,l));
 c+=edgeL*(white*.86*edge+lit*lip*.38)*(mass+.34*fire);
 c+=vec3(.056,.85,.92)*G(l-.85,.12)*sun*(.61+.42*w.y)*mass;
 c+=dye*G(l-1.03,.25)*(.21*mass+.31*fire);
 // Secondary pulses bend into the top corners while the gem cools.
 vec2 uv=vec2(q.x,q.y+.53*q.x*q.x);
 float film=uv.y-.026*sin(11.*q.x+.87*t)-.019*(w.y-.5);
 float fold=G(film,.022)*(.12+.72*G(film-.006,.0041)+.46*w.z);
 c+=mix(lit,white,n.w)*fold*(.22*keep*rest+.34*fire)*G(abs(q.x)-.113,.137);
 c+=white*glint(q-vec2(-.112-.029*sin(t*1.22),.024+.019*cos(1.77*t)),.013)*(.13*keep+.53*mass);
 return c;
}`,m=`vec3 rain(vec3 c,vec2 p,float a,float dur,float t,Spell s,float keep){
 float side=sign(p.x),x=abs(p.x);
 float z=(.905-p.y)/.75;
 if(z<-.081||z>1.19)return c;

 float fall=.5*(sqrt(.09+5.2*sat(z))-.30)/1.;
 float u=a-dur*fall;
 float rush=P(u,.113,.341,s.high);
 float rho=1.-exp2(-11.*fall);
 float curl=.011*sin(11.*fall-1.7*t+side);
 float end=.458*uAspect-.065;
 float trail=mix(.064,uAspect*.462,rho)-.065*smoothstep(.772,1.,fall);
 float broad=x-trail+.61*curl;
 vec2 flow=vec2(broad*19.+side,fall*8.-t*9.);
 vec4 k=inkCloud(flow);
 vec4 m=dTap(3.15*flow+2.19*k.wz);
 float shaped=broad+(.82*k.z+.18*m.y-.5)*.093;
 float speed=G(shaped,.019)*(.21+1.06*m.z);
 float fillet=G(shaped+.023*(m.y-.61),.0038);
 float strength=(rush+.39*P(u-.18,.091,.44,s.high))*(.49+.32*s.full+.24*s.high);
 float flowing=G(broad,.058);
 float cap=smoothstep(-.041,.007,z)*dFall(.93,1.029,z)*(.56+.19*s.full+.25*s.high);
 c+=cap*(lit*(.21*flowing+.54*speed)+white*(.59*fillet+.33*speed*speed))*strength;
 c+=dye*cap*flowing*(.12*keep+strength*.23)*(.53+.47*k.x);
 if(x<.061)return c;
 for(int i=0;i<9;i++){
  float j=float(i),jitter=fract(j*.778+side*.161);
  float w=fract(j*.372-.269*side);

  float b=a-.026-.62*jitter+.081*side;
  float per=1.54+.88*w;
  float since=mod(b,per);
  float count=step(per,b);
  float stepTime=since/(dur*(.91+.69*w));
  if(stepTime>1.046||b<0.)continue;
  float level=i<3?1.:i<6?s.full:s.high;
  float body=level*mix(.54+.46*s.high,keep*(.36+.53*s.high),count);
  float f=stepTime;
  float flight=.3*f+.70*f*f;
  float path=mix(.059,uAspect*(.412+.064*w),1.-exp2(-13.*f));
  path+=.01*sin(f*13.+2.1*j+side)+.016*(jitter-.5);
  path-=.043*smoothstep(.78,1.,f);
  vec2 off=vec2(x-path,p.y-.904+.745*flight);
  float rr=(.0047+.0105*w*w)*(.79+.21*s.high)*(.86+.31*sin(1.76*j+4.25*f));
  float mask=body*smoothstep(.0,.15,f)*dFall(.916,1.04,f);
  vec2 d=spin2(.29*sin(7.*f+j*2.74)-.5*G(f-.85,.107)+.76*G(f-.094,.072))*off;
  vec2 q=d/(rr*vec2(.92,1.46+.52*f+.46*sin(f*11.+j)));
  q.x*=clamp(1.+.24*q.y,.73,1.4);
  float r=dot(q,q);
  if(r>5.)continue;
  vec3 glass=c*.44+vec3(.014,.118,.335);
  glass+=lit*(.27*G(q.y+.45,.37)+.54*G(r-.75,.17));
  glass+=white*(1.43*dSpot((q-vec2(-.28,.43))*vec2(4.,5.))+.47*G(r-.92,.085));
  c=mix(c,glass,mask*dFall(.867,1.12,r));
  c+=lit*exp2(-1.5*r)*.24*mask;
 }
 return c;
}`,g=`// The reflected heat travels on the crust. The basalt itself never scrolls.
vec3 rupture(vec2 p,float a,float keep,Spell s,vec3 c){
 float t=s.t,x=p.x,y=p.y;
 float site=uAspect*.458-.065;
 float rad=abs(abs(x)-site);
 float strikeAt=a-2.24*rad;
 float arrival=P(strikeAt,.12,.94,s.high);
 float front=P(strikeAt-.038,.078,.31,s.high);
 float collide=P(a-2.24*site-.015,.148,1.03,s.high)*s.high;
 float ram=G(x,.073)*collide;
 float heat=.046+.031*s.full+(.29+.14*s.high)*keep+(.24+.25*s.full)*arrival+.49*ram;
 float breath=.5+.5*sin(t*1.37+1.24*sin(.71*t));
 vec2 uv=vec2(x*8.6,y*19.)/(.724+1.54*y)+vec2(4.,1.);
 vec4 rock=forgeFlow(uv);
 vec4 grit=dTap(uv*7.92+1.51*rock.yw);
 float lip=.157+.082*(rock.b-.51)+.014*(grit.x-.5);
 float h=y-lip;
 if(h<.009){
  vec4 melt=forgeFlow(uv*vec2(1.3,1.88)+vec2(-.27*t,.24*t)+1.41*rock.zw);
  float crack=.67*rock.y+.33*rock.r-.496;
  float delay=a-2.24*length(vec2(rad,1.37*h));
  float breakage=P(delay,.13,.86,s.high);
  float vitality=.18+.4*melt.w+.38*melt.y+.18*sin(2.3*t-13.*length(p-vec2(.09,.125)));
  float size=.006+.027*(.18*s.full+vitality*keep)+.023*breakage;
  float seam=G(crack+.008*(grit.r-.5),size);
  float split=G(rock.a-.497,.012)*G(crack,.12);
  float k=heat*(.58+.52*vitality);
  vec3 basalt=vec3(.068,.049,.086)*(.42+.54*rock.z+.35*grit.x);
  basalt+=dye*.19*G(crack,.18)*k;
  basalt+=brFlame(.25+.62*k)*(.21*split+.53*seam)*(.19+.81*sat(heat*2.));
  basalt+=forgeMetal(min(1.35,k*.8),melt.g)*(.42*seam+.31*split)*(.7+.53*breakage);
  float hotcore=G(crack+.005*(melt.y-.5),.45*size);
  float branch=G(.51*rock.w+.49*rock.b-.46,.012);
  basalt+=lit*hotcore*(.41+.48*melt.y)*k+white*breakage*hotcore*.43;
  basalt+=brFlame(.62*k)*branch*(.2+.51*rock.z);
  basalt*=.45+.55*smoothstep(-.16,-.018,h);
  c=mix(c,basalt,dFall(-.002,.002,h));
 }
 float z=max(0.,h);
 float rate=1.32*t+1.08*smoothstep(.0,1.,a);
 vec2 plume=vec2(17.*x,7.*z-rate);
 plume.x+=.4*sin(x*33.-t*3.6-z*14.)*smoothstep(.0,.11,z);
 vec4 smoke=forgeFlow(plume);
 vec4 fire=dTap(plume*3.5+2.6*smoke.xw);
 vec4 fine=dTap(plume*7.3+1.73*fire.zy);
 float air=.53*smoke.b+.31*fire.w+.16*fine.r;
 float lift=.008+.034*keep*(.35+.64*breath+G(rad,.05))+.087*arrival+.124*ram;
 float v=z/max(lift,.01);
 float gas=smoothstep(.34,.77,air+.17-.43*v);
 float hot=G(z-.006,.017)*(.54*front+.23*keep)+gas*heat;
 hot*=.58+.78*fire.g+.18*fine.r;
 float fly=G(z-.023,.033)*(.31+.56*fire.g)*(.67*ram+.48*front);
 c+=smoothstep(-.009,.016,h)*(lit*(.83*fly+gas*heat*.24)+white*fly*.89);
 c+=dye*G(h,.086)*(.22*heat+.17*arrival)*(.42+.5*smoke.z)*smoothstep(-.092,.014,h);
 c+=smoothstep(-.018,.003,h)*(brFlame(hot)*(.71+.31*fire.y)+dye*gas*.33);
 c+=smoothstep(-.04,.012,h)*lit*motes(vec2(x*46.,z*24.-5.75*t),2.4,.66,t*2.7)*G(z,.16)*(.29+.81*heat);
 return c;
}`,u=`
${f}
${g}
${d}
// Ballistic droplets launched from the lip. The two ejections have
// different widths and weights; gravity brings them back onto the surface.
`,e=`
${a}
${t}
${l}
${s}
${i}
${o}
#ifdef GLASSBLOOD
 const vec3 ink=vec3(.079,.016,.071),dye=vec3(.89,.041,.032),lit=vec3(1.33,.63,.104),white=vec3(1.39,1.1,.68);
#else
 const vec3 ink=vec3(.018,.024,.133),dye=vec3(.031,.283,.98),lit=vec3(.095,.88,1.15),white=vec3(.94,1.21,1.35);
#endif
${p}
// Each stream is ejected along one facet, then gravity draws it down.
// The sides have the same launch instant and distinct lateral disturbances.
${u}
${c}
${v}
${m}

vec3 renderScene(vec2 uv){
 Spell s=readSpell(5.34);
${r}
 float side=sign(p.x);
 float x=p.x,y=p.y;
 vec4 fog=inkCloud(vec2(x*7.,y*4.)+vec2(.18,-.32)*t);
 vec3 c=ink*(.083+.43*fog.z*fog.x);
 c+=dye*G(y-.161,.22)*(.04+.31*keep)*fog.y*fog.r;
${h}
 if(y>.72){
  float ready=first*(1.-.53*strike(a-.37,.34,.82));
  float lift=.011*first-.011*strike(a-.073,.116,.44)+.004*sin(t*1.47)*keep;
  float bank=.136*(1.-first)+.049*sin(1.24*t)-.11*flare;
  vec2 center=vec2(0.,.895+lift);
  float span=.047+.012*s.full+.009*s.high;
  vec2 q=spin2(bank)*(p-center)/span;
  #ifdef GLASSBLOOD
  q*=vec2(1.04,1.085);
#else
  q*=vec2(.888,1.27);
  q.y-=.052;
#endif
  vec2 plane;
  float r=silhouette(q,plane);
  if(r<1.26){
   vec3 mount=seat((r-1.067)*11.,plane,q,t,flare);
#ifndef GLASSBLOOD
   mount=mix(mount,vec3(dot(mount,vec3(.47,.39,.14)))*vec3(.96,1.12,1.41),.82);
#endif
   c=mix(c,mount,dFall(1.134,1.173,r));
   if(r<1.02){
    vec3 gem=jewel(q,r,plane,t,ready,flare,.061*sin(1.63*t)+.16*flare);
#ifdef GLASSBLOOD
    gem=vec3(.84*gem.b+.58*gem.g+.003,.022*gem.b+.51*gem.g+.82*gem.r,.112*gem.b+.69*gem.r);
#endif
    float focal=G(q.x+.12*q.y,.34)*G(q.y+.44,.38);
    gem+=white*G(q.y+.37*q.x+.78-1.57*first,.11)*G(t-.49,.38)*.69;
    gem+=white*G(q.x,.28)*G(q.y+.64,.34)*flare;
    gem+=lit*focal*(.31+1.07*flare+.47*backlight);
    c=mix(c,gem,dFall(.969,1.002,r));
   }
  }
  c+=white*glint(q-vec2(-.495,.616),.12)*(.41+.55*first+.63*backlight);
  c+=lit*G(r-1.03,.077)*(.23+.42*flare+.15*sin(t*1.36+q.x*2.));
  c+=white*glint(q-vec2(.03,-.96),.29)*flare*1.28;
  float gleam=G(q.y+.91,.017)*G(q.x,1.95);
  c+=white*(.46*gleam+.26*G(q.y+.91,.087)*G(q.x,2.3))*flare;
  float pz=G(q.y-.512,.45)*G(r-1.11,.079);
  c+=white*pz*(.29+.87*backlight)*G(q.x-.65*sin(t*1.38),.33);
 }
${n}
 c+=drift(p,vec2(.017,.049),t,mix(lit,white,.44),(.11+.47*keep+.47*flare)*(.15+fog.x));
 return c;
}
`,L=`#define GLASSBLOOD
`+e,T=e;export{L as ruby,T as sapphireFlow};
