import{w as e}from"./optics-Do5rthWM.js";import{t}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const c=e+t+`
const vec3 frost=vec3(.256,.714,1.08);
const vec3 boreal=vec3(.034,.96,.603);
const vec3 heat=vec3(1.28,.115,.026);
const vec3 arcWhite=vec3(.791,1.147,1.29);
struct Storm{
  vec2 eye;vec2 strike;
  float t;float k;float e;float power;float charge;float peel;
  float impact;float high;float full;float beat;float key;float aa;
};
mat2 spin(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
Storm readStorm(Passage s){
  Storm z;
  z.t=s.t;z.e=s.event/s.pace;z.k=s.seed;
  z.high=s.high;z.full=s.full;
  z.eye=vec2((.425+.116*sin(.71*s.seed))*uAspect,.872+.014*sin(s.seed));
  z.strike=vec2((.571+.102*sin(s.seed+.2))*uAspect,.131);
  z.power=s.weight;
  float e=z.e;
  z.charge=pulse3(e+.05,.65,.24)*s.weight;
  z.peel=pulse3(e-.49,.51,1.62)*s.weight;
  z.impact=pulse3(e-.54,.286,1.01)*s.weight;
  z.beat=(pulse3(e-.205,.133,.236)+.81*s.high*pulse3(e-.503,.074,.227))*s.weight;
  z.key=z.k+13.73*floor((z.t-3.85)/(4.94+fract(3.81*uSeed))+1.);
  return z;
}
// The sampling plane follows the cloud, not the camera. An angular twist
// in Cartesian coordinates keeps both sides of the vortex continuous.
vec3 cyclone(vec2 p,Storm z){
  vec2 d=p-z.eye;
  d=vec2(d.x,(d.y+.124*d.x)*1.73);
  float focus=.084-.021*z.charge+.044*z.peel;
  float rad=length(d), r=rad/focus;
  float t=z.t;
  float roll=.259*t-.24*z.peel+.46*z.charge;
  vec2 q=spin(roll-1.63*log(.32+r))*d;
  vec2 f=q*9.8+z.k;
  vec4 a=dTap(f+vec2(.028*t,.07*t))-.5;
  vec4 b=dTap(f*2.19+a.yz*1.59+vec2(.0,-.061*t))-.5;
  vec4 c=dTap(4.61*f+1.36*a.xy+1.21*b.zw)-.5;
  vec4 w=dTap(9.27*f+1.72*b.xy+1.81*c.zy)-.5;
  vec4 e=dTap(21.31*f+1.31*c.xy+1.72*w.wx)-.5;
  vec4 cloud=.51*a+.261*b+.139*c+.068*w+.031*e;
  float mass=cloud.g+.38*cloud.x;
  float rf=r-1.+.74*cloud.w+.24*c.x+.113*w.g;
  float form=atan(q.y,q.x+.000001);
  float arms=sin(3.*form+2.41*cloud.b+.65*b.w);
  float rib=sin(6.*form+2.3*cloud.b+3.7*cloud.r+1.05*rf);
  float billow=.49+mass+.145*arms+.054*rib;
  // Soft occlusion in the inner wall. The far thunderhead is
  // visible through gaps and lit from inside, not a coloured disc.
  vec2 v=d*32.+z.k;
  vec4 m=dTap(v+1.36*b.zy+vec2(.0,.21*t))-.5;
  vec4 n=dTap(v*2.54+2.61*m.xy+1.74*c.xz)-.5;
  vec4 fine=dTap(v*6.41+2.02*n.zx+1.25*w.zy)-.5;
  float vapor=.46*m.y+.27*n.x+.122*fine.z+.056*e.x;
  float density=sat(.43+1.97*mass+.197*arms+.52*vapor);
  float serrated=rf+.341*vapor+.126*e.b;
  float wall=smoothstep(-.23,.16,serrated);
  float scallop=dLobe((serrated+.031)*6.1);
  float throat=dLobe(r*1.38);
  float start=.56+.24*z.full+.2*z.high;
  float plasma=.89*z.charge+.76*z.beat+.22*z.peel;
  float layer=dLobe((serrated+.339)*4.3);
  float opening=sat(.43+1.3*vapor+.54*cloud.z+.23*arms);
  float fire=layer*(.06+.39*opening)+.22*scallop;
  fire+=dLobe((r+.37*vapor-.67)*2.93)*opening*opening*.65;
  vec3 redLight=vec3(.033,.009,.046)+vec3(.134,.022,.049)*opening;
  redLight+=vec3(1.11,.146,.026)*fire*(.71+.56*plasma);
  redLight+=vec3(1.29,.535,.166)*scallop*(opening+.45*plasma);
  // Charge moves towards the axis before the descending leader leaves.
  redLight+=vec3(.82,.164,.065)*throat*(.17+.86*plasma)*(.31+1.22*opening);
  redLight+=vec3(1.36,1.03,.63)*dLobe(r*4.)*(plasma+.026);
  float rim=dLobe((rf-.27)*1.36);
  float outer=dLobe((rf-.79)*.55);
  float light=sat(.16+.69*density+.14*arms+.25*rim+.34*vapor);
  float ridge=dLobe((billow+.17*vapor-.53)*8.7);
  float fold=smoothstep(.38,.74,light);
  float inside=smoothstep(.12,.42,light);
  vec3 fog=mix(vec3(.005,.019,.065),vec3(.071,.178,.296),inside);
  vec3 ice=mix(vec3(.072,.38,.811),vec3(.021,.836,.411),sat(.68+.26*arms+.44*cloud.z-.137*rf));
  float shine=.63+z.charge*.54+.28*z.peel+.14*sin(z.k+1.16*t);
  float turbulence=sat(.5+.97*e.y+.66*n.z+vapor);
  fog+=ice*(.12+.38*outer+.23*rim)*fold*(.79+.26*turbulence)*shine;
  fog+=ice*ridge*(.067+.45*rim+.24*outer)*(.17+.85*light)*shine;
  fog+=frost*light*light*.224*(.21+.87*outer)*(.64+.81*turbulence);
  fog+=arcWhite*rim*ridge*(.11+.28*plasma)*(.36+.76*turbulence);
  fog*=.49+.51*dFall(.31,.57,rad);
  fog+=vec3(.64,.514,.48)*scallop*(.35+.7*plasma)*sat(.54+cloud.g*1.34);
  vec3 sky=mix(redLight,fog,wall);
  sky+=vec3(1.08,.739,.435)*dLobe((serrated+.084)*17.)*(.21+.41*plasma)*(.41+.84*opening);
  sky+=arcWhite*dLobe(r*7.1)*z.beat*2.7;
  return sky*start;
}
// Use the same endpoint phases as thunder(). Peak of the downward
// leader at x=1, followed by the return stroke travelling back upwards.
vec3 outflow(vec2 p,Storm z){
  vec2 d=p-z.strike;
  float h=abs(d.x);
  float t=z.t;
  float contact=z.e-(.10+.187);
  float back=z.e-.43;
  float flash=(pulse3(contact,.047,.144)+z.high*.64*pulse3(back,.039,.162))*z.power;
  float residual=pulse3(contact-.095,.101,.82)*z.power;
  // Pressure propagates along the sloped bank, while the fibres stay
  // attached to it. A single shallow depression relaxes in place.
  float bank=.099*d.x+1.37*h*h;
  float distanceAlong=length(vec2(d.x,bank));
  float delay=distanceAlong*1.54;
  float age=contact-delay;
  float kick=pulse3(age-.126,.126,.43)*z.power;
  float echo=pulse3(back-delay-.125,.125,.464)*z.power*z.high;
  float curve=d.y-bank;
  float pressure=pulse3(contact-.101,.101,.49)*z.power;
  float indent=.007*pressure*dLobe(h*14.);
  float lift=.0075*kick*smoothstep(.0,.082,h);
  float height=curve+indent-lift;
  vec2 u=vec2(d.x*9.,height*16.);
  u.y-=.38*sin(2.13*u.x+.41*t+z.k);
  u+=z.k+vec2(-.143*t,.081*t);
  vec4 a=dTap(u)-.5;
  vec4 b=dTap(2.07*u+1.63*a.rb+vec2(.0,-.1*t))-.5;
  vec4 c=dTap(4.31*u+1.73*b.xy+1.79*a.yw)-.5;
  vec4 w=dTap(9.25*u+2.04*c.zy+1.39*b.xw)-.5;
  vec4 g=dTap(20.22*u+1.22*w.xz+1.73*c.yz)-.5;
  vec4 field=.46*a+.265*b+.149*c+.082*w+.044*g;
  float ledge=height+smoothstep(.0,.071,h)*.104*field.r;
  float dist=abs(ledge);
  float crest=dLobe(dist*26.);
  float edge=dLobe((dist-.011)*48.);
  float fire=dLobe((ledge+.003)*74.);
  float vapor=sat(.36+1.68*field.w+.76*field.x);
  float heatSource=.20+.12*z.full+.14*z.high+.73*kick+.24*echo;
  float core=dLobe((field.y+.067)*8.73);
  float rim=dLobe((field.y+.6*field.x+.012)*17.);
  float fracture=.45+.42*core+.28*rim;
  vec3 deck=mix(vec3(.004,.017,.057),vec3(.036,.115,.219),vapor);
  deck+=mix(frost,boreal,.43)*dLobe((dist-.062)*17.)*(.04+.23*vapor+.12*core)*(.86+.5*kick);
  deck+=frost*(.07+.19*edge+.08*echo)*vapor*rim;
  deck*=.38+.62*smoothstep(-.139,-.012,ledge);
  deck+=heat*(.72*crest+.36*edge)*heatSource*(.16+.68*vapor+.14*core);
  deck+=vec3(1.24,.285,.052)*fire*heatSource*fracture;
  deck+=vec3(1.22,.78,.52)*dLobe(ledge*256.)*heatSource*(.21+.91*kick+.38*echo);
  deck+=vec3(1.08,.489,.164)*dSpot(vec2(d.x*17.,ledge*35.))*residual*(.52+.62*vapor);
  float backlash=dLobe(316.*(ledge-.034*field.g-.014*field.w));
  deck+=vec3(1.39,1.06,.73)*backlash*(.48*kick+.62*echo)*fracture;
  deck+=arcWhite*dSpot(d*vec2(36.,79.))*flash*1.92;
  return deck;
}
// A channel is a continuous polyline. Use metric distance to its
// neighbouring segments even at tight turns, independent of screen rows.
vec2 joint(float j,Storm z){
  float u=j/38.;
  vec4 jag=dTap(vec2(j,z.key))-.5;
  vec4 stepper=dTap(vec2(u*12.73,z.key+4.7))-.5;
  float bow=-.079*sin(6.28*u+.36*z.k)+.021*sin(15.1*u-.58);
  float k=bow+.068*stepper.g+.032*jag.x;
  return mix(z.eye,z.strike,u)+vec2(k*smoothstep(.0,.155,u)*dFall(.833,1.,u),.0);
}
float dist2(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  vec2 q=p-a-v*sat(dot(p-a,v)/dot(v,v));
  return dot(q,q);
}
vec3 filament(float d,float w,float aa){
  float spread=sqrt(w*w+aa*aa);
  float core=dLobe(d/spread)*w/spread;
  return frost*(.34*dLobe(d*122.)+.53*dLobe(d*297.))+arcWhite*core*2.47;
}
vec3 thunder(vec2 p,Storm z){
  float u=(z.eye.y-p.y)/(z.eye.y-z.strike.y);
  float x=sat(u);
  float e=z.e;
  float gate=z.power*(pulse3(e-.154,.36,.39)+.61*z.high*pulse3(e-.511,.12,.44));
  if(gate<.0003||u<-.082||u>1.09)return vec3(.0);
  float fade=smoothstep(-.079,.014,u)*dFall(1.,1.088,u);
  // Match the final leader to the travelling stroke. The search glow
  // must not appear to touch the bank ahead of the contact flash.
  float arrival=.10+.187*x;
  float reach=smoothstep(-.083,-.021,e-arrival);
  fade*=mix(1.,reach,smoothstep(.69,.982,x));
  float light=pulse3(e-.10-.187*x,.101,.258)+.97*z.high*pulse3(e-.43-.075*(1.-x),.091,.192);
  float charge=pulse3(e+.063-.21*x,.14,.36);
  float j=clamp(floor(x*38.),1.,36.);
  vec2 a=joint(j-1.,z),b=joint(j,z),c=joint(j+1.,z),d=joint(j+2.,z);
  vec2 grain=dTap(vec2(u*89.,z.key+2.)).xy-.5;
  vec2 noise=dTap(vec2(u*211.,z.key+5.8)).xy-.5;
  vec2 target=p+(.0062*grain+.0021*noise)*smoothstep(.0,.032,x)*dFall(.968,1.,x);
  float gap=sqrt(min(dist2(target,a,b),min(dist2(target,b,c),dist2(target,c,d))));
  float thin=.00094+.00051*z.high;
  vec3 bolt=filament(gap,thin,z.aa)*(.37*charge+light);
  float corona=p.x-mix(z.eye.x,z.strike.x,x)+.067*sin(6.28*x+.36*z.k)*sin(3.14159*x);
  bolt+=frost*.18*dLobe(corona*15.)*light;
  if(z.full>.0){
    for(int i=0;i<6;i++){
      float id=float(i);
      float root=1.+6.*id;
      float h=u-root/38.;
      float len=.087+.122*fract(z.key+7.13*id);
      if(h<.0||h>len)continue;
      float l=h/len;
      float dir=mod(id,2.)<.5?-1.:1.;
      vec2 start=joint(root,z);
      vec2 f=dTap(vec2(h*51.,z.key+2.37*id)).xy-.5;
      float branch=dir*h*(.72+.33*sin(z.key+3.*id))+.024*f.x*smoothstep(.0,.19,l);
      float dist=abs(target.x-start.x-branch);
      float spark=pulse3(e-.093-.181*root/38.-.066*l,.102,.196)+.44*z.high*light;
      bolt+=filament(dist,.00058,z.aa)*spark*dFall(.04,.96,l)*.49;
    }
  }
  return bolt*(.29+.34*z.full+.32*z.high)*fade*z.power;
}
vec3 renderScene(vec2 uv){
  Passage s=readPassage();
  Storm z=readStorm(s);
  if(uSeed>.5)uv.x=1.-uv.x;
  vec2 p=vec2(uv.x*uAspect,uv.y);
  z.aa=max(.00032,.67*fwidth(p.x));
  float y=p.y;
  vec3 c=vec3(.007,.023,.058);
  if(y>.265){
    vec3 wall=cyclone(p,z);
    c=mix(c,wall,smoothstep(.266,.73,y));
  }
  if(y<.547){
    vec3 deck=outflow(p,z);
    c=mix(c,deck,dFall(.217,.544,y));
  }
  // Wind-blown vapour on the flanks carries the pressure into the base.
  vec2 d=p-z.eye;
  float reach=sat(-d.y/.74);
  float shock=pulse3(z.e-.053-.342*reach,.174,.379)*z.power;
  vec2 a=vec2(d.x+sin(6.13*d.y+.84*z.t)*.042,d.y);
  float turn=.33*sin(2.7*reach+.52*z.t+z.k);
  vec2 uvw=spin(turn)*vec2(a.x*11.3,a.y*6.4)+vec2(.0,.37*z.t)+z.k;
  vec4 cloud=dTap(uvw);
  vec4 mist=dTap(uvw*2.61+2.6*cloud.zw+.17*z.t);
  vec4 vapour=dTap(uvw*7.53+1.61*mist.zy+1.36*cloud.yw);
  float stream=smoothstep(.36,.83,.32*cloud.y+.41*mist.b+.27*vapour.x);
  float gust=dLobe((abs(a.x)-.163-.062*shock-.043*(.5-reach)+.113*(cloud.b-.5))*10.);
  c+=mix(frost,boreal,.37)*stream*gust*dLobe((y-.49)*4.9)*(.086+.374*shock);
  c+=thunder(p,z);
  return c*(.73+.18*z.full+.09*z.high);
}`;export{c as contact};
