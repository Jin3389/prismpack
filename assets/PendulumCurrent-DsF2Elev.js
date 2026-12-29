var u=Object.defineProperty;var v=(o,e,t)=>e in o?u(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var l=(o,e,t)=>v(o,typeof e!="symbol"?e+"":e,t);import{aM as g}from"./three-BGhJ2h_g.js";import{m as x,a as b}from"./stage-DZKCGp9i.js";import{w}from"./optics-Do5rthWM.js";import{l as m,w as y,g as L}from"./particles-DPyuo4lO.js";const k=`
const vec3 frostBlue=vec3(.47,.91,1.24);
const vec3 polar=vec3(.048,.65,1.14);
const vec3 steel=vec3(.41,.53,.72);
const vec3 silver=vec3(.94,1.02,1.12);

void clipCut(vec3 o,vec3 v,vec3 n,float d,inout vec4 nearHit,inout vec4 farHit){
  float r=dot(v,n);
  float t=(d-dot(o,n))/(abs(r)>.00001?r:(r<0.?-.00001:.00001));
  if(r<0. && t>nearHit.w)nearHit=vec4(n,t);
  if(r>=0. && t<farHit.w)farHit=vec4(n,t);
}

// Cut the pavilion out of the same six faces as the shaft. The dividing
// edge follows the real front depth even when looking up into the point.
vec4 cutQuartz(vec3 o,vec3 v,out vec4 farHit){
  vec4 front=vec4(0.,0.,0.,-1.e4);
  farHit=vec4(0.,0.,0.,1.e4);
  vec2 n=vec2(0.,1.);
  for(int i=0;i<6;i++){
    clipCut(o,v,vec3(n.x,0.,n.y),.8660254,front,farHit);
    clipCut(o,v,vec3(n.x,-.71,n.y),2.201,front,farHit);
    n=mat2(.5,.8660254,-.8660254,.5)*n;
  }
  clipCut(o,v,vec3(0.,1.,0.),1.92,front,farHit);
  return front;
}

// Softboxes in the two banks, cool skylight and one narrow white kicker.
vec3 prismLight(vec3 ray,float side,float surge){
  float k=ray.x+.23*ray.y;
  float a=dLobe(5.5*(k+.59))+.43*dLobe(12.*(k-.84));
  float b=dLobe(18.*(k-.22))+.31*dLobe(25.*(k+.12));
  float sky=smoothstep(-.32,.78,ray.y);
  vec3 light=vec3(.024,.066,.16)+frostBlue*(a*.62+.67*sky);
  light+=mix(ice,whiteGold,side)*(.95*b+.27*dLobe(6.*ray.y));
  return light*(.89+.4*surge);
}

vec3 quartz(vec2 q,vec3 bg,float yaw,float tilt,float side,float surge,float aa){
  mat2 turn=spin2(yaw),incline=spin2(tilt);
  vec3 o=vec3(q,5.);
  vec3 v=vec3(0.,0.,-1.);
  o.yz=incline*o.yz;v.yz=incline*v.yz;
  o.xz=turn*o.xz;v.xz=turn*v.xz;
  vec4 back;
  vec4 f=cutQuartz(o,v,back);
  float depth=back.w-f.w;
  if(depth<=0.)return bg;
  vec3 p=o+v*f.w;
  vec3 n=normalize(f.xyz);
  vec3 through=refract(v,n,.662);
  vec4 exitHit;
  cutQuartz(p,through,exitHit);
  vec3 e=normalize(exitHit.xyz);
  vec3 exitP=p+through*exitHit.w;
  vec3 next=refract(through,-e,1.51);
  // Fade into total internal reflection as the exit approaches grazing.
  float trapped=1.-smoothstep(.747,.804,dot(through,e));
  vec3 reflected=reflect(through,e);
  vec3 outRay=mix(next,reflected,trapped);
  outRay.xz=transpose(turn)*outRay.xz;
  outRay.yz=transpose(incline)*outRay.yz;
  vec3 spec=reflect(v,n);
  spec.xz=transpose(turn)*spec.xz;
  spec.yz=transpose(incline)*spec.yz;
  float face=sat(dot(-v,n));
  float inner=abs(dot(through,e));
  float along=dot(p.xz,vec2(n.z,-n.x));
  float backFace=dot(exitP.xz,vec2(e.z,-e.x));
  float caustic=backFace+.064*exitP.y-.14*spec.x;
  float flash=dLobe(14.*(caustic-.21))+.43*dLobe(7.3*(caustic+.16));
  float bevel=dLobe((.5-abs(along))*30.);
  float glintLine=dLobe(24.*(along-.23-.032*p.y+.28*spec.x));
  float glintBand=dLobe(7.*(q.x+.36-.27*spec.x+.045*q.y));
  vec3 refracted=prismLight(outRay,side,surge);
  vec3 outside=prismLight(spec,side,surge);
  float sideLight=.5+.5*spec.x;
  float clear=face*face;
  float shaft=smoothstep(-1.87,-.64,q.y);
  float lit=.09+.31*sideLight+.46*clear;
  vec3 deepGlass=vec3(.009,.059,.123);
  vec3 tint=mix(vec3(.026,.29,.51),vec3(.48,.95,1.04),clear*clear);
  vec3 color=deepGlass+tint*lit*(.6+.26*shaft+.12*surge);
  color+=refracted*vec3(.21,.34,.46)*(.22+.66*inner);
  color=mix(color,deepGlass+vec3(.013,.11,.19)*refracted,.72*trapped);
  color*=.55+.45*smoothstep(.24,1.68,depth);
  color*=.66+.34*dLobe((q.y+.13)*.77);
  // The gate reaches the back of the crystal through a different
  // path in each facet. See it bend and split across the shoulders.
  float path=exitP.y+.21+.27*backFace+.46*outRay.x+.73*spec.x;
  float band=dLobe(3.8*path)+.25*dLobe(17.*(path-.29));
  float edge=1.-smoothstep(.03,.63,depth);
  vec3 bankGlow=mix(vec3(.42,.85,1.09),vec3(1.13,.74,.47),side);
  color+=bankGlow*(.22*band+.17*dLobe(path*.88))*(.61+.48*surge)*(.24+.9*clear);
  color+=mix(frostBlue,silver,.6)*flash*(.16+.37*clear);
  // A thinner shaft of light reads through the moving prism. The hard
  // glints are confined to the actual face, never drawn across the gate.
  float key=along+.26+.13*spec.x+.035*exitP.y;
  float facet=dLobe(6.2*key)+.32*dLobe(19.*(key-.244));
  float causticEdge=dLobe((q.y+1.5+.39*spec.x+.17*along)*8.);
  float longLight=dLobe((q.y+.1+.44*spec.y)*.87);
  color*=vec3(.80,.90,.94)*(.73+.25*sideLight+.11*clear);
  color+=vec3(.63,.88,.81)*facet*(.22+.35*clear+.26*longLight)*(.4+.6*shaft);
  color+=vec3(.14,.32,.24)*glintBand*shaft;
  color+=vec3(.85,1.,.99)*causticEdge*(.25+.53*longLight)*clear;
  color+=vec3(.47,.65,.51)*clear*band*surge*.63;
  color+=outside*(.073+.44*edge+.15*(1.-face));
  color+=silver*(.51*bevel+.52*glintLine+.29*glintBand);
  color+=mix(bankGlow,silver,.54)*.63*dLobe((q.x-.91*sign(q.x))*27.)*shaft;
  float seam=dLobe((p.y+1.880)*16.);
  float tip=smoothstep(.1,.44,-n.y);
  color*=1.-.38*tip;
  color+=tip*(.24+1.17*sideLight*sideLight)*mix(polar,silver,sideLight)*(.37+.59*flash);
  color+=mix(silver,frostBlue,.29)*(.29*seam+.29*edge);
  color*=1.-.73*smoothstep(.58,1.44,q.y);
  color+=vec3(.19,.29,.31)*dLobe(7.*(path+.78))*clear;
  return mix(bg,color,smoothstep(.0,aa*2.3,depth));
}

vec3 burnish(float nx,float ny,float angle){
  float u=nx+.34*ny+.37*angle;
  float box=dLobe((u+.33)*4.4)+.79*dLobe((u-.71)*8.3);
  float rim=dLobe((u+.93)*13.)+.57*dLobe((u-.33)*12.);
  return vec3(.033,.052,.096)+steel*(.19+.18*ny)+silver*(box+.76*rim);
}

// Polished yoke. Two tapered, offset tines follow the rounded upper socket.
// Their edges darken as they wrap away behind the transparent shaft.
vec3 socket(vec3 c,vec2 q,float twist,float tilt,float aa){
  float x=q.x,y=q.y;
  float z=sqrt(max(.0,1.-x*x));
  float h=y-.95+.12*z;
  float curve=abs(x)-.88+.36*smoothstep(.77,1.53,h);
  float cap=max(curve,abs(h-.80)-.59);
  float turn=x-.21*twist;
  vec3 metal=burnish(turn,.32*cos(h*3.2),twist*.47);
  metal*=.57+.37*smoothstep(.4,.98,h);
  metal+=silver*(.43*dLobe((h-1.31)*28.)+.33*dLobe((h-.99)*19.));
  c=mix(c,metal,dFall(-aa,aa,cap));
  for(int i=0;i<2;i++){
    float side=i==0?-1.:1.;
    float s=side*x;
    float y0=.49+.18*side+.14*twist*side;
    float t=sat((y-y0)/1.78);
    float r=.86-.54*t*t+.105*twist*(1.-t)*side;
    float w=(.09+.16*t)*smoothstep(-.03,.46,t);
    float k=s-r;
    float edge=max(abs(k)-w,max(y0-y,y-2.22));
    float v=clamp(k/max(.09,w),-1.,1.);
    vec3 tine=burnish(.61*v*side,t-.2,twist);
    tine+=silver*.63*dLobe((v+.86)*9.);
    c*=1.-.57*dFall(-aa,.18,edge)*smoothstep(.0,.2,t);
    c=mix(c,tine,dFall(-aa,aa,edge));
  }
  float bow=y-1.36-.61*x*x-.15*twist*x+.22*tilt;
  float span=max(abs(bow)-.175,abs(x)-.984);
  vec3 rail=burnish(x*.64,bow*4.,twist*.6)*(.66+.31*smoothstep(-.16,.115,bow));
  rail+=silver*(.56*dLobe(28.*(bow-.119))+.28*dLobe(39.*(bow+.137)));
  c=mix(c,rail,dFall(-aa,aa,span));
  vec2 loop=vec2(x*(1.14+.37*twist*twist),y-2.66);
  float ring=length(loop)-.356;
  float bead=max(abs(x)-.47,abs(y-2.245)-.155);
  c=mix(c,burnish(loop.x*2.,ring*6.,twist),dFall(.094-aa,.094+aa,abs(ring)));
  c=mix(c,burnish(x*2.1,(y-2.245)*6.,twist)+silver*.6*dLobe(34.*(y-2.33)),dFall(-aa,aa,bead));
  return c;
}

vec3 weight(vec3 c,vec2 p,float angle,float radius,float swing,float surge,float full,float high,float px){
  vec2 g=spin2(-angle)*p+vec2(0.,radius);
  float size=.028+.005*full+.0045*high;
  vec2 q=g/size;
  float aa=max(.014,.61*px/size);
  if(abs(q.x)>3.4||q.y< -4.72)return c;
  float rise=smoothstep(2.85,3.04,q.y);
  float twist=sin(uSwing.x-.68);
  float yaw=.16+.35*twist+.09*sin(uAge*1.31);
  float tilt=.10+.087*cos(uSwing.x-.41);
  float x=q.x;
  float plait=sin(11.*q.y+yaw);
  float d=abs(x)-.072-.009*plait;
  c=mix(c,silver*.17+burnish(8.*x,.48*plait,swing)*.79,rise*dFall(-aa,aa,d));
  c+=ice*.17*rise*dLobe(x*3.4);
  if(q.y>3.6)return c;
  c+=frostBlue*dSpot(q*vec2(.74,.51))*(.18+.24*surge)*dFall(2.8,3.56,q.y);
  if(abs(x)<1.36&&abs(q.y)<3.3){
    c=quartz(q,c,yaw,tilt,smoothstep(-.7,.7,swing),surge,aa);
    if(q.y>.08)c=socket(c,q,twist,tilt,aa);
  }
  c+=silver*glint(g-size*vec2(-.66,1.68),.008)*(.41+.37*twist)*dFall(2.5,3.3,abs(x));
  c+=frostBlue*glint(g-size*vec2(0.,-3.095*cos(tilt)),.011)*(.29+1.15*surge)*dFall(2.24,3.38,abs(x))*smoothstep(-4.66,-4.18,q.y);
  return c;
}
`,z=`
${w}
${m}
${y}
${L}
uniform vec4 uSwing;
uniform vec3 uSpark;
const vec3 deep=vec3(.012,.035,.125);
const vec3 blue=vec3(.035,.36,1.16);
const vec3 ice=vec3(.34,.82,1.22);
const vec3 milk=vec3(.94,1.12,1.03);
const vec3 gold=vec3(1.24,.71,.22);
const vec3 whiteGold=vec3(1.21,1.05,.68);
const vec3 jade=vec3(.032,1.18,.67);
const vec3 pine=vec3(.007,.32,.287);
const vec3 flame=vec3(1.25,.102,.052);
${k}

vec3 folds(vec2 q){
  vec3 n=dTap(q).rgb-.5;
  vec3 m=dTap(q*2.31+.94*n.zx).rgb-.5;
  return n+.48*m+.22*(dTap(4.77*q+.87*m.xy).rgb-.5);
}
float lineGlow(float d,float width){
  float w=width*fwidth(d);
  float k=inversesqrt(1.+.21*w*w);
  return k*dLobe(k*width*d);
}

// Luminous wake of the previous part of the arc. The extremities keep
// their stored colour after the bob has left them.
vec3 trail(vec2 rel,vec2 bob,float radius,float speed,float t,float full,float high,float hit){
  float d=length(rel)-radius;
  float x=rel.x;
  float dx=x-bob.x;
  float wake=dLobe(dx*4.75)*smoothstep(-.07,.08,-dx*speed);
  float live=.23+.36*full+.21*high;
  float side=smoothstep(-.21,.21,x);
  vec3 dye=mix(blue,flame,side);
  vec3 m=folds(vec2(9.5*x-.8*t,43.*d-2.1*x));
  float spread=.019+.047*abs(dx);
  float f=d+(.015+.67*spread)*m.z;
  float slit=lineGlow(f-.006*m.y,269.);
  float strand=lineGlow(d-.002*m.x,562.);
  float edge=lineGlow(f+.021+.016*m.z,347.);
  float light=.28+.38*m.x+.22*sin(31.*x-3.5*t+m.y*3.);
  float drive=wake*(.4+.66*abs(speed))+.24*hit;
  float cap=dFall(.295,.448,abs(x));
  vec3 c=(whiteGold*.37*strand+gold*.32*dLobe(84.*d))*(.6+drive);
  c+=mix(jade,dye,.47)*(.18*dLobe(20.*f)+.16*slit)*(live+drive);
  c+=(gold*.44*edge+whiteGold*slit*.48+dye*.52*dLobe(f/spread))*drive;
  c+=mix(dye,whiteGold,.42)*light*live*(slit*.42+.26*dLobe(29.*f));
  c+=whiteGold*dLobe((d-.021-.013*m.z)*186.)*light*high*drive;
  return c*cap;
}

// Each bank takes the impulse from its own extremum and leads it down
// to the foot of the gate. The travelling focus is carried by the fold.
vec3 bank(vec2 p,float y,float age,float a,float flow,float hit,float full,float high,float open){
  float r=abs(p.x);
  float right=step(0.,p.x);
  float signX=2.*right-1.;
  float dy=(.92-y);
  float x=r-.336-.093*sin(3.98*dy+.19);
  float ripple=.037*sin(dy*9.1-.73*flow+signX);
  x+=.023*sin(7.9*dy+2.4)+ripple*smoothstep(.0,.33,dy);
  float pressure=age+1.14-.76*right;
  float travel=pressure-dy*(1.215-.95*right);
  float on=smoothstep(-.22,.082,travel);
  float follow=smoothstep(.16,1.05,age);
  float wave=.5+.5*signX*cos(a-3.7*dy);
  float pulse=wave*wave*wave;
  float fire=dLobe(7.52*travel)+follow*.72*pulse;
  float shift=.034*sin(6.3*dy-.61*flow+.92*signX);
  x-=open*(.023-.014*dy)+shift*full;
  vec2 f=vec2(16.*x+shift*6.,5.41*dy-1.16*flow+signX);
  vec3 n=folds(f);
  vec3 m=folds(f*vec2(2.17,1.12)+1.57*n.xy);
  float h=x+.037*n.y+.012*m.z;
  float a0=h-.009-.006*m.x;
  float b=h+.048+.029*m.y;
  float lens=dLobe(h*24.);
  float haze=dLobe(h*9.1);
  float crest=lineGlow(a0,169.)+.53*lineGlow(a0+.009*m.z+.007,361.);
  float strand=lineGlow(b,139.)+.7*lineGlow(b+.008+.005*n.z,223.);
  float flick=.47+.39*sin(35.*x+21.*n.x+2.2*flow)+.24*m.y;
  float w=.56+.29*n.y+.45*m.x;
  float rim=dLobe(h*48.);
  float shear=x-.071*n.x+.021*sin(28.*m.x+x);
  float gate=smoothstep(.095,.328,r)*smoothstep(.02,.21,y);
  vec3 tint=mix(vec3(.065,.32,.83),vec3(.86,.111,.075),right);
  vec3 light=mix(ice,vec3(1.32,.52,.16),right);
  float swirl=h-.07*sin(dy*14.-flow*.77+signX)-.021*m.x;
  float filament=lineGlow(swirl,245.)+.39*lineGlow(swirl-.007+.009*n.z,413.);
  float streak=lineGlow(h+.019+.008*n.x,372.);
  float frost=pow(sat(.52+.57*m.y+.34*n.y),3.);
  vec3 c=tint*(.19*haze+.49*lens+.34*rim)*(.42+.53*n.x+.48*m.z);
  c+=mix(light,whiteGold,.39)*(.29*filament+.31*streak)*frost*full;
  c+=tint*dLobe(23.*swirl)*(.09+.26*frost)*full;
  c+=light*(.31*crest+.12*lens+.48*rim*flick)*w;
  c+=mix(light,milk,.53)*crest*.43*flick;
  c+=light*strand*(.14+.29*flick)*full;
  c+=mix(jade,light,.42)*dLobe(b*19.)*(.08+.31*m.z+.29*w)*open;
  c+=tint*dLobe(19.*shear)*(.14+.11*high)*w;
  c+=light*dLobe((x+.043)*35.)*fire*high*.42;
  c+=milk*crest*fire*.29;
  c+=light*motes(vec2(26.*x,19.*dy-3.4*flow),2.57,.6,uAge)*haze*.68;
  float facet=.64+.36*sin(10.6*dy+signX-1.5*flow+2.4*n.x);
  c*=.63+.37*facet;
  return c*gate*(.08+on*(.24+.18*full+.13*high+1.05*fire+.43*hit));
}

// Below the card, a bowed caustic splits into two lips. Long rays in
// between follow the focus refracted by the weight at the opposite end.
vec3 passage(vec2 p,float y,float age,float flow,float focus,float beat,float hit,float full,float high,float open){
  float x=p.x;
  float h=(y-.153)/uAspect;
  float strip=h-.34*x*x;
  float move=focus*.86;
  float u=x-move;
  float local=dLobe(6.*u);
  float approach=.363-abs(x);
  float launch=dLobe(9.*(age+.185-.52*approach));
  float wake=smoothstep(-.68,-.04,age);
  float heat=hit+.66*launch+.42*beat;
  float difference=(.011+.024*full+.036*high+.037*hit)*open;
  float tilt=x+.14*h*sin(flow*.83);
  vec3 low=folds(vec2(tilt*7.6+flow*.82,strip*21.+.97*flow));
  vec3 g=folds(vec2(18.*tilt+low.y,47.*strip+low.z+flow*1.4));
  float d=strip-.011*low.z-.006*g.y;
  float cut=abs(d)-difference*(1.-4.92*x*x);
  float fil=lineGlow(cut+.006*g.z,296.);
  float ray=lineGlow(cut+.013*g.z-.009,168.);
  float edge=dLobe(cut*48.);
  float field=dLobe(d*11.);
  float gust=.51+.34*g.y+.42*low.x;
  float ink=.52+.45*sin(13.*low.y-.7*flow);
  float caustic=lineGlow(d-.035*low.y+.017,168.)*ink;
  vec3 dye=mix(blue,flame,smoothstep(-.35,.41,x));
  vec3 hue=mix(dye,jade,open*dFall(.15,.46,abs(x))*.95);
  vec3 c=hue*(.26*field+.26*edge+.24*fil+.13*ray)*gust;
  c+=mix(whiteGold,milk,open)*(.32*edge+.58*fil+.18*ray)*(.31+.47*ink);
  c+=mix(ice,gold,smoothstep(-.27,.27,x))*caustic*(.32+.55*heat);
  c*=.12+wake*(.59+.39*full+.45*high)+1.23*launch+hit*.91;
  if(full>.5){
    float base=.026*low.z+.014*g.x+.021*focus;
    float v=x/(1.+.67*max(.0,h));
    float warp=.017*sin(7.51*v+flow)+.013*low.x;
    vec3 n=folds(vec2((v+warp)*32.+flow*.29,h*2.3-1.86*flow));
    vec3 m=folds(vec2((v+.004*n.y)*99.-flow*.51,h*4.27-2.9*flow));
    float ribs=pow(sat(.54+.61*n.y+.24*m.x),4.);
    float highRay=dLobe((n.z-.22)*9.);
    float window=dFall(.18,.43,abs(x))*smoothstep(-.11,.02,d);
    float beam=dLobe(4.*(v-.62*move-.022*g.z));
    float depth=dLobe(3.2*(d-base));
    float veil=depth*(.39+.91*beam+.75*heat)*window;
    float opening=smoothstep(-.075,.012,difference-d*.19);
    c+=jade*veil*(.11+.44*ribs+.094*highRay+high*.09)*open;
    c+=milk*ribs*beam*depth*.29*window*open*(.4+.73*hit);
    c+=uSpark*veil*.23*(.28+ribs)*high*open;
    c+=pine*field*local*opening*(.35+.43*m.x)*open;
    float fine=dLobe((cut+.043+.01*low.z)*129.);
    c+=mix(jade,whiteGold,.39)*fine*(.09+.47*local)*high*open;
    c+=mix(whiteGold,milk,.59)*motes(vec2(v*32.,h*16.-3.1*flow),2.8,.55,uAge)*veil*.72;
  }
  c+=milk*dSpot(vec2((x-move*.8)*21.,d*62.))*(.21+.72*hit+.31*beat)*open;
  c+=gold*local*dLobe(33.*cut)*open*(.32+.17*beat);
  if(high>.5){
    float q=-d-difference*(1.-4.92*x*x);
    float spread=smoothstep(.004,.13,q);
    vec3 chisel=folds(vec2(22.*x+q*4.4+flow*.43, q*5.7+flow*.77));
    float ripple=q-.011*chisel.x-.006*g.z;
    float slash=lineGlow(ripple-.017-.023*low.x,246.);
    float shell=dLobe(33.*ripple)*(.43+.42*chisel.z);
    c+=mix(ice,jade,.64)*(shell+.36*slash)*open*(.36+.55*local);
    float emboss=dFall(.0,.169,q);
    float iris=dLobe((u+chisel.x*.024)*24.);
    float gleam=dLobe((u+chisel.y*.032)*91.);
    c+=whiteGold*(.32*iris+.62*gleam)*emboss*spread*open;
    // A second, dispersive front peels out of the bottom edge. Its
    // trailing caustic follows the actual x coordinate of the stone.
    float pass=max(.0,age);
    float slide=1.-exp(-2.84*pass);
    float outburst=smoothstep(-.04,.125,age)*dFall(.30,1.01,age);
    float aperture=dFall(.24,.46,abs(x));
    float bow=-q+.12*slide*aperture+.008*low.y;
    float split=.005+.018*slide;
    // Keep the light on the inside of the gate. No second wave travelling
    // back up against the falling blue and red currents.
    float caul=dLobe(10.*d)*aperture*hit;
    c+=mix(jade,ice,.42)*caul*(.17+.51*gust+.64*ink*local);
    c+=milk*edge*caul*(.21+.45*gust);
    float v1=lineGlow(bow,201.)+.38*lineGlow(bow-.006*chisel.z,357.);
    float v2=lineGlow(bow+split+.004*g.y,173.);
    float fire=pow(sat(.59+.42*chisel.x+.31*low.z),3.);
    float rayFan=dLobe(bow*13.)*fire;
    c+=outburst*aperture*((whiteGold*v1+ice*v2)*(.19+.83*fire)+jade*rayFan*1.43);
    float center=dLobe((u+.023*chisel.z)*30.);
    float nearEdge=dLobe(q*23.);
    float star=dSpot(vec2(u*8.1,ripple*266.))+.63*dSpot(vec2(u*214.,q*12.));
    float scale=.56+.38*beat;
    c+=open*(whiteGold*(star*.58+center*nearEdge)+gold*local*nearEdge*.83)*scale;
    c+=gold*local*lineGlow(ripple+.006*g.x,294.)*1.11*open;
    c+=mix(blue,jade,.55)*iris*dLobe(d*9.)*open*.51;
  }
  return c*dFall(.33,.53,abs(x))*dFall(.41,.56,y)*smoothstep(.028,.114,y);
}

vec3 renderScene(vec2 uv){
  float a=uSwing.x;
  float swing=-cos(a)*uSwing.y;
  float speed=sin(a);
  float age=uSwing.z;
  float flow=uSwing.w;
  float full=step(2.5,uTier);
  float high=step(3.5,uTier);
  // The weight lights the arc. A single impulse follows both banks down,
  // meeting in the aperture just after the weight crosses the centre.
  float hit=smoothstep(-.117-.049*high,.0,age)*dFall(.046,.58,age);
  float breathe=smoothstep(.33,1.27,age)*full;
  float beat=breathe*dLobe(4.2*swing);
  float open=smoothstep(-.095,.27,age)*(.53+.14*full+.13*high+.21*beat+.217*hit);
  float px=fwidth(uv.x);
  float y=uv.y;
  float x=uv.x-.5;
  vec2 p=vec2(x,(y-.5)/uAspect);
  float shortCam=step(.56,uAspect);
  float h=.876+.029*shortCam;
  float radius=.683+.17*shortCam;
  float arc=mix(.515,.405,shortCam);
  float angle=swing*arc;
  vec2 rel=vec2(x,(y-h)/uAspect-radius);
  vec2 bob=radius*vec2(sin(angle),-cos(angle));
  float gap=length(rel-bob);
  float tip=dLobe((abs(cos(a))-1.)*10.);
  float sky=.5+.5*cos(a-3.76*(.86-y));
  vec3 haze=folds(p*vec2(4.24,2.63)+vec2(.29*flow,-.37*flow));
  float bright=.60+.59*haze.x+.34*haze.y;
  vec3 tint=mix(blue,flame,smoothstep(-.35,.35,x));
  vec3 c=vec3(.003,.008,.019)+deep*.068;
  c+=mix(pine,tint,.245)*(.115+.17*sky)*bright;
  c+=uSpark*.074*bright*(.29+sky);
  c+=whiteGold*sunPollen(p*19.+vec2(-.16*flow,.33*flow),uAge)*(.26+.17*full);
  float descent=sat((.906-y)*1.36);
  float bankPulse=dLobe((age-.20*descent)*7.1);
  float bankHit=hit+high*(.72*bankPulse-.28*hit);
  if(abs(x)>.089)c+=bank(p,y,age,a,flow,bankHit,full,high,open);
  if(y<.56){
    float lag=age-.148*high;
    float bloom=smoothstep(-.165,.0,lag)*dFall(.062,.61,lag);
    float aperture=smoothstep(-.11,.26,lag)*(.8+.21*beat+.217*bloom);
    c+=passage(p,y,lag,flow,bob.x,beat,mix(hit,bloom,high),full,high,mix(open,aperture,high));
  }
  if(high>.5){
    float d=(.923+.043*haze.x+.086*x*x-y)/uAspect;
    vec2 u=vec2(x/(1.+.29*max(.0,d)),d);
    vec3 n=folds(vec2(24.*u.x+1.1*haze.x,u.y*2.-flow));
    float ray=pow(sat(.49+.66*n.z+.29*haze.y),5.);
    float fall=dLobe(1.34*d)*(.47+.59*bright);
    float wash=dLobe((x-.05*n.z)*2.9)*dFall(.09,.43,abs(x));
    c+=mix(jade,milk,.33)*ray*(hit+.23*beat)*fall*1.6;
    c+=mix(ice,jade,.29)*bankPulse*fall*wash*(.14+.63*ray);
    c+=mix(whiteGold,jade,.34)*motes(vec2(u.x*27.,p.y*13.-4.2*flow),2.05,.61,uAge)*(.11+.39*hit);
  }
  if(y>h-.42*uAspect){
    float fade=smoothstep(-.421,-.22,(y-h)/uAspect);
    vec3 wake=trail(rel,bob,radius,speed,flow,full,high,hit);
    float charge=.38+.55*tip+.21*beat;
    float spark=dLobe(10.*gap);
    float glow=dLobe(4.4*gap);
    float color=smoothstep(-.225,.225,bob.x);
    vec3 shade=mix(blue,flame,color);
    c+=(wake+shade*(.37*spark+.29*glow)*charge)*fade;
    c+=(jade*.28+whiteGold*.31)*hit*glow*fade*(.57+.22*full+.21*high);
    if(high>.5){
      float after=max(.0,age);
      float offset=1.-exp(-3.7*after);
      float v=length(rel)-radius;
      float fan=v+.169*offset+.014*haze.x;
      float front=lineGlow(fan,153.)+.31*lineGlow(fan+.023*haze.z,294.);
      float echo=smoothstep(-.058,.046,age)*dFall(.16,.81,age);
      echo*=dFall(.19,.35,abs(x))*(1.-.69*dLobe(11.*gap));
      float veins=pow(sat(.5+.54*haze.z+.23*sin(47.*x)),3.);
      c+=(jade*dLobe(fan*17.)*.43+whiteGold*front*.63)*echo*(.34+veins)*fade;
      float plume=x-.41*v*clamp(x*5.,-1.,1.);
      float halo=dLobe(v*7.8);
      vec3 n=folds(vec2(plume*35.-flow,v*3.4+flow*.51));
      float r=pow(sat(.5+.68*n.x+.24*n.y),3.);
      float wide=dLobe(v*6.1);
      float gust=.15+.88*hit+.23*beat;
      c+=mix(shade,jade,.57)*halo*r*gust*wide*fade;
      float edge=lineGlow(v+.029+.014*n.x,342.);
      float moving=dLobe((x-bob.x)*7.);
      c+=mix(whiteGold,jade,.56)*edge*(.68+.61*moving)*r*fade;
    }
    c=weight(c,rel,angle,radius,swing,hit+.58*tip+.21*beat,full,high,px);
  }
  return c;
}
`,n={LIGHT:[1,.84,.43],DARK:[.54,.22,1],FIRE:[1,.3,.092],EARTH:[1,.6,.16],WATER:[.064,.53,.99],WIND:[.073,.93,.7]},G=o=>o===2?1.01:1.37,h=o=>{const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)};function q(o,e,t,s){const a=1.37/G(t),i=e*a-1.37,c=Math.max(0,i),f=Math.PI/.76,r=1.63+.068*s,d=1.5*Math.PI+f*Math.min(0,i)+r*c+(f-r)*.48*-Math.expm1(-c/.48),p=1-(t===4?.19:.32)*h(c/2.15);return o.set(d,p,i,e+.67*h((i+.15)/.94))}class j{constructor(){l(this,"u",{...x(),uSwing:{value:new g}});l(this,"root",b(z,this.u,"Pendulum / twin scales"));l(this,"tier",1);l(this,"scale",4)}setPrint(e){const t=/\[scale:(\d|1[0-3]),(LIGHT|DARK|WIND|EARTH|FIRE|WATER)\]$/.exec(e);this.scale=t?Number(t[1]):4,this.u.uSpark.value.fromArray(t?n[t[2]]:n.LIGHT)}trigger(e){this.clear(),this.tier=e,this.u.uTier.value=e}update({age:e,visHalfW:t,visHalfH:s}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const a=this.u;a.uAge.value=a.uReveal.value=e,a.uAspect.value=t/Math.max(1e-4,s),q(a.uSwing.value,e,this.tier,this.scale),this.root.visible=!0}clear(){this.tier=1,this.u.uSwing.value.set(0,0,0,0),this.root.visible=!1}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{j as PendulumCurrent,G as crossingTime,q as swingState};
