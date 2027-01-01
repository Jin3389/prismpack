import{w as e}from"./optics-Do5rthWM.js";import{t}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const a=`
float bell(float x){return exp2(-x*x);}
float falloff(float x, float w){return exp2(-abs(x)/w);}
vec4 sampleField(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.)-.5;
}
// Four independent channels of correlated density and orientation.
vec4 turbulence(vec2 p, float t){
  mat2 m=mat2(1.54,-1.39,1.39,1.54);
  vec4 a=sampleField(p+vec2(.053*t,.021*t));
  p=m*p+1.27*a.zw;
  vec4 b=sampleField(p-vec2(.037*t,.078*t));
  p=m*p+1.06*b.yz;
  vec4 c=sampleField(p+vec2(-.088*t,.047*t));
  vec4 d=sampleField(m*p+.67*c.yw);
  return .53*a+.29*b+.135*c+.067*d;
}
float advance(float x){
  float s=sat(x);
  return s*s*(6.-8.*s+3.*s*s);
}
// Compact pulses with continuous position and velocity at the cycle boundary.
// Only the local clock repeats. Flow, loading and long respiration stay continuous.
float stroke(float a,float onset,float apex,float release){
  return smoothstep(onset,apex,a)*(1.-smoothstep(apex,release,a));
}
`,r=a+e+t+`
const vec3 blue=vec3(.058,.35,.83);
const vec3 sky=vec3(.175,.742,.96);
const vec3 snow=vec3(1.08,1.21,1.27);

float arc(float a,float start){return mod(a-start,6.283185307)+start;}
float thin(float d,float w,float px){
  float s=inversesqrt(w*w+px*px);
  return w*s*dLobe(d*s);
}
struct Flow{
  float r;float a;float px;float t;float k;float surge;float phase;
};
float orbit(Flow f,float id,float trail){
  float bias=id*1.527;
  float r=.918+.066*cos(2.*f.a+.24*id)+.028*sin(f.a+.24*f.phase+bias);
  r+=.041*sin(f.a*2.-.32*f.phase+bias)*sin(f.a);
  // The inside of the turn recedes into the space behind the print.
  return r-.133*max(.0,id-1.)-.213*smoothstep(.58,2.42,trail);
}

// A smooth leading cap, a curved white core, a translucent blue skirt.
// Neither the silhouette nor the core samples the flame's noise.
vec4 meteor(Flow f,float head,float id,float span,float size){
  float trail=arc(head-f.a,-.68);
  if(trail<-.62||trail>span||f.r<.21)return vec4(.0);
  float turn=max(.0,trail);
  float u=turn/span;
  float d=f.r-orbit(f,id,turn);
  float z=.5+.5*sin(f.a+.61+.47*id);
  float taper=(1.-.74*sqrt(u+.009))*dFall(.72,1.,u);
  float forward=min(.0,trail);
  float nose=dLobe(trail*6.8);
  float skirt=size*(.022+.008*z+.011*nose)*(.95+.14*f.surge);
  float width=skirt*taper;
  float cap=length(vec2(d,forward*.48));
  float px=f.px;
  float cut=dFall(width-px,width+px,cap);
  float fade=dFall(.36,1.,u)*smoothstep(.19,.59,f.r);
  float body=thin(cap,skirt*.93,px);
  float glint=thin(cap-width*.84,.0038*size,px);
  float ridge=turn*.18*dFall(.0,.32,turn);
  float line=length(vec2(d+width*.16-ridge,forward*.48));
  float centre=thin(line,width*(.19+.12*nose),px);
  float slit=thin(cap-width*.49,.0047*size,px);
  float flare=dSpot(vec2(d*10.,trail*6.2));
  // Keep the ice-blue edge separated from the white filament.
  float hair=thin(d+.038*taper,.0029*size,px)*dFall(.0,.053,-forward);
  float taperLight=.65+.35*sqrt(taper);
  vec3 c=blue*(.152*dLobe(cap*7.)+.257*dLobe(cap*17.));
  c+=sky*(.32*body+.21*glint*cut);
  c+=snow*(.42*glint+.19*slit*cut*nose+.18*hair);
  c+=mix(blue,snow,.25+.27*z)*cut*(.25+.24*nose);
  c+=sky*.16*flare+snow*.27*nose*body;
  float whiteHot=sat(centre*1.47+body*nose*.38);
  c=mix(c,snow*(1.41+.57*nose),whiteHot*taperLight);
  float light=fade*(.77+.21*z+.18*f.surge);
  return vec4(c*light,sat(cut*fade+.41*body*fade));
}

// Integrated entrainment and its slope. Each layer is already moving
// before the meteor reaches it and keeps some slip on the far side.
vec2 drift(float gap,float spread){
  float norm=sqrt(gap*gap+spread*spread);
  return .5*vec2(gap+norm,1.+gap/norm);
}
vec3 flame(Flow f,float head,float site,float id){
  float delta=arc(head-site,-2.56);
  if(delta< -2.49||delta>3.56||f.r<.37)return vec3(0.);
  float grow=smoothstep(-2.48,-.77,delta);
  float quenched=dFall(.72,3.08,delta);
  vec2 front=drift(delta+.37,.85);
  vec2 foot=drift(delta-.50,1.06);
  float pickup=front.x-.675;
  float behind=.71*foot.x-.225;
  float tip=front.y,root=foot.y;
  float a=arc(f.a-site-behind,-2.36);
  float lag=delta-a-behind;
  float rail=orbit(f,id,max(.0,lag));
  // The tip turns before the heavier base. Share the feed velocity
  // through the full length of the flame, including the first approach.
  float reach=1.266-mix(.628,rail+.073,tip*tip);
  vec2 base=vec2(.0,root*root*reach);
  vec2 chord=vec2(pickup-behind,reach)-base;
  vec2 rel=vec2(a,1.266-f.r)-base;
  float len=length(chord);
  // Preserve axial motion when the column is foreshortened on the bend.
  float axial=sqrt(len*len+.095*(1.-root));
  float u=dot(chord,rel)/(len*axial);
  float v=dot(vec2(-chord.y,chord.x),rel)/len;
  float t=f.t,k=f.k+7.13*id;
  float end=sat(u);
  float bend=sin(3.14159*end);
  float shear=tip-root;
  v-=.052*bend*sin(t*2.37+id+end*2.9)*(.91-.63*tip);
  v-=.197*bend*shear*(1.22-.44*end);
  // Advect along the length, leaving the underside in the wake.
  if(abs(v)>.89||u< -1.02||u>1.8)return vec3(.0);
  float trail=mix(.85,.57,root);
  float x=v/trail;
  float y=u+.12*end;
  float time=1.43*t+.21*sin(t+id)+.31*max(.0,f.phase-5.85);
  vec2 gasUV=vec2(x*5.92+k,y*(2.67+1.31*root)-time-.19*front.x-1.26*root);
  vec4 gas=turbulence(gasUV,t);
  vec4 burn=turbulence(gasUV*1.93+gas.wy*1.94+vec2(.11*t,-.33*t),1.32*t);
  vec4 ash=sampleField(gasUV*vec2(6.88,5.71)+2.04*burn.xy+1.62*gas.zw);
  // Uneven shearing creates a hot edge around a translucent interior.
  // The staggered fronts share the same upstream eddies.
  float lean=x+.19*gas.x+.093*burn.z+.018*ash.y;
  float d=abs(lean);
  float extent=.282-.164*end;
  float lip=extent-d+.27*gas.w+.184*burn.x+.029*ash.y;
  float fillet=abs(lean+.066*gas.y);
  float fold=fillet-.075+.107*burn.y+.093*gas.z+.017*ash.x;
  float top=.832+.64*gas.y+.53*burn.x+.104*ash.w+.118*sin(5.*x-2.6*t);
  float gap=top-y;
  float intake=smoothstep(-.72,-.064,u)*dFall(1.17,1.57,u);
  float spread=smoothstep(-.195,.178,gap);
  float height=sat(.91-.67*end+.73*gas.z+.23*burn.y);
  float pores=smoothstep(.08,.68,.28+1.69*gas.y+.94*burn.w+.23*ash.w);
  float wall=smoothstep(-.098,.081,lip)*spread;
  float hot=sat(.38+.82*gas.g+1.19*burn.y+.26*ash.x);
  float cut=smoothstep(-.036,.051,lip-.077+.21*burn.g+.11*gas.r);
  float ridge=lip-.046+.075*burn.g-.029*ash.z;
  float tipGlow=falloff(ridge,.009+.8*f.px)*spread;
  float high=falloff(fold,.014+f.px)*spread;
  float curl=falloff(gap,.045)*smoothstep(-.048,.076,lip);
  // A cooler seam between tongues keeps a bright front readable in motion.
  float seam=smoothstep(-.04,.24,abs(lean+.23*gas.x-.092*burn.y)-.103*burn.w);
  float strength=wall*(.08+.62*pores+.24*cut)*(.37+.69*height)*(.42+.82*seam);
  float line=(.63*tipGlow+.82*high+.6*curl)*(.43+.76*hot);
  vec3 coal=vec3(.27,.025,.021);
  vec3 red=vec3(1.087,.152,.036);
  vec3 yellow=vec3(1.31,1.024,.437);
  vec3 c=coal*dLobe(d*3.14)*(.36+.63*spread)*dFall(.70,1.24,y);
  c+=red*(strength+.32*line);
  c+=yellow*(1.06*line+strength*hot*hot*2.35);
  c+=vec3(.916,.318,.062)*wall*falloff(lip-.117,.036)*pores;
  float life=grow*quenched*smoothstep(.37,.74,f.r);
  float fuel=mix(.5,1.1,f.surge);
  return c*life*fuel*intake*dFall(.59,.88,abs(v));
}
vec3 renderScene(vec2 uv){
  Passage s=readPassage();
  Flow f;f.t=s.t;f.k=s.seed;
  float e=f.t<3.85?s.event/s.pace:4.;
  f.surge=pulse3(e-.32,.97,2.11);
  float rise=smoothstep(-.71,1.52,e);
  float h=1.89+.522*(f.t-.76)+3.26*(rise-.239)+.09*sin(.7*f.t+f.k);
  // The field keeps spinning. Open the throttle while the two heads are
  // crossing fuel, then coast. This integrated phase is monotone on seeks.
  float settle=smoothstep(2.68,4.91,f.t);
  float compass=h+.355*max(.0,f.t-2.68)*smoothstep(2.68,3.73,f.t);
  float turn=compass-2.28;
  float sweep=.71*sin(turn)+.148*sin(2.*turn);
  h=mix(h,compass+sweep,settle*s.full);
  float lift=dLobe(arc(h-2.38,-3.141593)*.86);
  float returnHeat=settle*s.full*(.48+.34*s.high)*(.89+.105*sin(f.t*.86+f.k));
  f.surge+=returnHeat*lift;
  f.phase=h;
  vec2 p=2.*(uv-vec2(.5,.502));
  if(uSeed>.5)p.x=-p.x;
  vec2 q=vec2(1.068*p.x-.083*p.y,1.07*p.y+.066*p.x);
  f.r=length(q);f.a=atan(q.y,q.x+1.e-7);
  f.px=max(.0004,.48*length(fwidth(q)));
  float lower=h+2.834+.244*sin(.61*f.t+f.k);
  // The far atmosphere drifts slowly across a dark recess. A separate,
  // closer fold cuts across its lit edge. Both stay behind the meteors.
  vec2 v=q*vec2(2.74,3.36)+f.k;
  vec4 air=dTap(v+vec2(-.047,.019)*f.t)-.5;
  vec4 wisp=dTap(v*2.53+1.92*air.zy+.038*f.t)-.5;
  vec4 veil=dTap(v*6.17+1.27*wisp.xw+1.73*air.xy-.036*f.t)-.5;
  float mist=sat(.41+.65*air.y+.37*wisp.g+.19*veil.b);
  vec2 offset=q-vec2(-.119,.187);
  float radius=length(offset*vec2(.91,.768));
  float distant=dLobe((radius-.526+.17*air.r+.09*wisp.z)*4.16);
  float hollow=smoothstep(.13,.84,radius);
  float cool=dLobe(arc(f.a-h+.26,-3.141593)*1.21)+dLobe(arc(f.a-lower+.16,-3.141593)*1.21);
  float warmth=dLobe(arc(f.a-2.35,-3.141593)*1.29)+dLobe(arc(f.a-5.61,-3.141593)*1.29);
  vec3 c=vec3(.003,.006,.022)+vec3(.017,.039,.096)*mist*(.21+hollow);
  c+=vec3(.073,.142,.271)*distant*(.23+.77*mist)*(.33+.55*cool);
  // A tilted bank moves across the brighter middle distance. Fine
  // streaks share that bank's drift and stay out of the blue-white cores.
  vec2 u=vec2(q.x+.48*q.y,.91*q.y-.24*q.x)*vec2(3.84,2.4)+f.k;
  u+=vec2(.096,-.048)*f.t;
  vec4 cloud=dTap(u)-.5;
  vec4 fold=dTap(u*2.2+1.68*cloud.wy+.045*f.t)-.5;
  vec4 dust=dTap(u*5.1+1.7*fold.xy+1.52*cloud.zw)-.5;
  float wall=f.r-.968+.32*cloud.w+.179*fold.g+.088*dust.y+.08*q.x;
  float cover=smoothstep(-.19,.22,wall);
  float rim=dLobe((wall+.021)*7.21);
  float body=dLobe((wall+.12)*3.74);
  float detail=sat(.58+.71*fold.z+.47*dust.x+.31*air.g);
  vec3 reflected=vec3(.077,.157,.316)*(.25+.71*cool+.48*cool*f.surge);
  reflected+=vec3(.36,.079,.04)*warmth*(.27+.78*f.surge);
  c+=reflected*(.29+.68*detail)*(.77*body+.28*rim)*(.43+.76*mist);
  c=mix(c,vec3(.007,.009,.028)+vec3(.029,.031,.073)*detail,cover*.91);
  vec4 mainArc=meteor(f,h,.0,2.04,1.);
  vec4 second=vec4(.0);
  vec3 ember=flame(f,h,1.92,.0);
  if(s.full>.0){
    second=meteor(f,lower,1.,1.87,.9);
    ember+=flame(f,lower,5.34,1.);
  }
  vec4 echo=vec4(0.);
  if(s.high>.0){
    float inner=h-.34-.137*sin(.93*f.t);
    echo=meteor(f,inner,2.,1.23,.68)*(.12+.66*f.surge+.16*sin(f.t*.93+.64)*sin(f.t*.93+.64));
  }
  float enter=smoothstep(-.76,-.18,e);
  vec4 light=(mainArc+second+echo)*enter;
  c+=ember*(1.-.96*sat(light.a));
  c+=light.rgb;
  return c*(.69+.21*s.full+.10*s.high)*(.66+.34*smoothstep(.0,.103,uv.y));
}`;export{r as depth};
