import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var l=e+`
// The two sides retain the same fracture profile in material coordinates.
float fault(float z,float t){
  vec4 f=sampleField(vec2(13.5*z+3.6,14.31+t*.036));
  vec4 g=sampleField(vec2(36.5*z+.54*f.y,2.35+t*.066));
  vec4 h=sampleField(vec2(123.*z+.73*g.z,8.41+t*.083));
  return .022*sin(16.*z-.43)+.014*sin(31.*z+.11*t)
         +.074*f.x+.031*g.w+.012*h.z;
}
// Two octaves suffice where large-scale motion comes from the parent field.
vec4 detail(vec2 p,float t){
  vec4 a=sampleField(p+vec2(.053*t,.021*t));
  p=mat2(1.54,-1.39,1.39,1.54)*p+1.27*a.zw;
  return .55*a+.31*sampleField(p-vec2(.037*t,.078*t));
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float full=step(2.5,uTier), high=step(3.5,uTier);
  vec2 xy=(uv-.5*(uCard.xy+uCard.zw))*vec2(uAspect,1.);
  float a=xy.x-.179*xy.y, z=xy.y+.124*xy.x;
  float r=sqrt(z*z+.00022);
  float drift=t*.44+.079*sin(.73*t);
  float breath=sin(.94*t+.22*sin(.35*t));
  // A hairline races out from the grip before the load breaks through.
  float latch=advance((t-.024-.358*r)/.206);
  float brace=stroke(t,.135,.366,.551);
  float tear=t-.301-.432*r-.026*sin(z*16.+1.)-.038*z;
  float start=advance((tear+.09)/.13);
  float recoil=stroke(tear,.041,.239,.68);
  float pull=advance(tear/.338);
  float lag=advance((tear-.063)/.317);
  float catch2=stroke(tear,.122,.278,.72);
  float force=stroke(tear,-.059,.146,.528);
  float blaze=stroke(tear,.014,.242,.744);
  float open=.51*pull+.49*lag;
  float life=smoothstep(.82,1.94,t);
  float rem=.786-.128*(1.-high)+.023*life*breath;
  float size=(.063+.074*full+.072*high)*clamp(uAspect/.48,.84,1.15);
  float mantle=1.-smoothstep(.188,.507,r);
  float slack=mantle*(.98+.074*sin(z*20.+.16*drift));
  float left=(rem*pull+.26*recoil)*slack;
  float right=(rem*lag+.29*catch2)*mantle*(.98+.072*sin(17.*z-1.3-.19*drift));
  float pinch=.0014*latch+.0028*brace+.005*start+.012*force;
  // A little tearing remains tangent to the break. It follows part of
  // each bank's motion, so the stretched edge never goes ruler-straight.
  vec4 tugL=sampleField(vec2(50.*(z-.024*left),18.57+.064*drift));
  vec4 tugR=sampleField(vec2(50.*(z+.027*right),18.57+.064*drift));
  float slide=min(.072,size*.37);
  float giveL=fault(z-slide*left,drift)+.025*tugL.a;
  float giveR=fault(z+.84*slide*right,drift)+.025*tugR.a;
  float edgeL=giveL-pinch-left*size, edgeR=giveR+pinch+right*size;
  float dl=edgeL-a, dr=a-edgeR;
  float d=max(dl,dr);
  float side=smoothstep(-.036,.036,dr-dl);
  float across=2.*side-1.;
  float rise=mix(-slide*left,.84*slide*right,side);
  // The rim carries the same material out and up on the left, down on the right.
  float travel=mix(-left,right,side)*size;
  float band=z+rise;
  float traction=bell(6.7*d)*(.031*brace+.025*force);
  vec2 bank=vec2(a-travel-traction*across,band);
  vec4 wool=turbulence(bank*vec2(7.41,5.62)+vec2(.8,1.31-.038*drift),.67*t);
  vec4 fold=detail(bank*vec2(14.4,9.23)+1.46*wool.yx+vec2(4.2,.027*t),.86*t);
  vec4 silk=sampleField(bank*vec2(41.,30.)+2.8*fold.wz+2.72*wool.xy);
  float gristle=.061*wool.g+.029*fold.b+.009*silk.w;
  float contact=smoothstep(.003,.044,pinch+.62*size*(left+right));
  float lip=d+gristle*contact*smoothstep(-.07,-.01,d);
  float aa=.0008+.46*min(fwidth(lip),.014);
  float outside=smoothstep(-aa,aa,lip);
  float density=sat(.61+wool.x+.73*fold.w+.21*silk.b);
  float top=smoothstep(-.35,.33,z);
  vec3 dark=mix(vec3(.003,.028,.042),vec3(.014,.049,.028),top);
  vec3 leaf=mix(vec3(.014,.315,.357),vec3(.19,.399,.133),top);
  vec3 sun=mix(vec3(.194,1.02,.808),vec3(1.095,.936,.361),top);
  float key=latch*(.4+.26*brace+.48*force+.126*high+.039*breath);
  float field=sat(.33+.63*wool.b+fold.x+.29*silk.y);
  float ridge=lip+.034*fold.w+.025*wool.a+.009*silk.r;
  vec3 wall=dark+leaf*(.033+.29*density*density+.108*field);
  wall*=.24+.76*sat(.69+1.59*wool.a+.42*fold.y);
  float returnLight=falloff(ridge,.046+.03*force)*(.24+density);
  wall+=leaf*key*returnLight*(.54+field);
  wall+=sun*key*(.165*returnLight+.43*falloff(ridge-.005,.009)*density);
  wall*=1.-.74*falloff(ridge-.047,.018)*field;
  // The bank curls back into darkness. A displaced fold catches stray light.
  float wisp=lip-.037+.116*wool.z+.055*fold.z+.017*silk.a;
  wall+=leaf*key*falloff(wisp,.012)*(.12+.86*field)*density;
  wall+=sun*key*falloff(wisp,.003+.38*aa)*.25*field;
  float stretch=mix(tugL.y,tugR.y,side);
  float rim=lip-.017+.033*wool.r+.023*fold.y+.014*stretch;
  wall*=1.-.59*falloff(rim+.008,.008)*contact;
  wall+=sun*key*falloff(rim,.005+.26*aa)*(.15+.49*field)*contact;
  wall+=leaf*key*falloff(rim,.039)*.22*density;
  // Behind both banks a single continuous field is exposed. No hard seam
  // where the nearest edge changes, including during inspection without a card.
  float lift=advance((t-.287)/.596);
  vec2 p=vec2(a-.035*sin(8.*z-.43*drift),z-.124*lift-.026*t);
  vec4 gas=turbulence(p*vec2(7.32,3.67)+vec2(-4.8,1.24),.65*t);
  vec4 flame=detail(p*vec2(15.3,4.61)+1.237*gas.yw,.68*t);
  float vein=sat(.49+1.46*gas.b+1.12*flame.x);
  float stream=bell((p.x+.131*gas.r+.045*flame.g)*9.);
  float swell=.36+.28*blaze+.144*high+.058*breath;
  vec3 jade=mix(vec3(.018,.808,.599),vec3(.242,.85,.168),top);
  float cleft=bell((a+.022+.086*gas.r-.053*flame.b)*19.);
  float haze=sat(.53+1.18*gas.x+flame.g+.49*flame.b);
  float veil=falloff(a-.106*gas.a+.08*flame.z-.04*sin(14.*z-.29*t),.034);
  float focus=bell((z-.321)*10.)+.77*bell((z+.347)*11.3);
  vec3 inner=dark*.76+leaf*(.12+vein*vein)*swell;
  inner+=jade*stream*swell*(.16+.748*vein*vein);
  inner+=sun*(.225*vein+.427*blaze)*cleft*(.23+.895*vein);
  if(high>.5){
    // Upward and downward sheaves are revealed through the opening.
    vec2 fan=vec2(a+.016,z+.06);
    float ang=fan.x*inversesqrt(dot(fan,fan)+.018);
    vec4 shaft=sampleField(vec2(ang*18.+gas.w*1.73,length(fan)*3.-.043*t));
    vec4 ray=sampleField(vec2(ang*46.+1.37*shaft.x+3.66*gas.w,z*8.68-.093*t));
    float rays=sat(.42+shaft.y+.29*ray.w+.84*flame.y+.65*gas.r);
    float flare=bell((a+.017+.044*gas.w)*13.);
    inner+=sun*(.33+.96*blaze)*rays*rays*open*stream*(.061+focus+.22*smoothstep(.1,.29,r));
    inner+=sun*(.13+.38*blaze)*flare*focus;
    inner+=jade*(.1+.19*blaze)*vein*falloff(.104-abs(p.x+.066*flame.b),.011);
  }
  inner*=.56+.57*haze;
  inner+=jade*veil*(.16+.36*blaze)*(.29+vein*vein)*open;
  // Reflect light off the underside of the torn mantle.
  float pool=falloff(lip+.011,.024+.012*force);
  inner*=1.-.45*pool;
  inner+=jade*pool*key*(.19+.52*field);
  // Under tension the outer bank throws a short shadow into the gap.
  float curl=lip+.028+.063*fold.r+.016*stretch;
  float facing=sat(.5+.98*wool.r+fold.y);
  inner*=1.-.61*falloff(curl,.017)*contact*facing*smoothstep(-.09,-.023,lip);
  float layer=falloff(lip,.012+.009*force);
  float glint=falloff(lip,.00128+.49*aa);
  vec3 col=mix(wall,inner,latch*(1.-outside));
  col+=sun*key*(.23+1.13*density)*(.32*layer+1.31*glint);
  col+=jade*key*falloff(lip,.038)*.202;
  float brightness=dot(col,vec3(.22,.64,.14));
  col=mix(col,brightness*vec3(1.,1.,.92),.61*smoothstep(.54,1.64,brightness));
  return col*(.18+.82*smoothstep(.004,.158,uv.y))*(1.-.65*smoothstep(.874,1.,uv.y));
}
`;export{l as previous};
