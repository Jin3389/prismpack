import{f as R,M as le}from"./flow-DCHOxxva.js";import{d as se}from"./particles-DPyuo4lO.js";import{c as ie,s as re}from"./specimen-Cs8BscyI.js";import{a as ce}from"./leaf-D_eMu1H4.js";import{w as ne}from"./optics-Do5rthWM.js";import{i as fe}from"./ink-CA2BgJmN.js";import{a as de}from"./clock-Gm1iEBQJ.js";import{herbarium as he}from"./herbarium-CP_UuY8g.js";import{aQ as pe,F as ve,A as _,d as ue,D as ge,M as me}from"./three-BEmFrNu2.js";import"./field-CgVOaGms.js";import"./Museum-CDjAQWKi.js";import"./index-B2hwL0yk.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-ByNUkR2t.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Cc-AY2QP.js";import"./ProofRedraw-DtKgzPQi.js";import"./stage-ZeIMR09y.js";import"./spark-CUIfvYfU.js";import"./heat-D0didjbR.js";import"./velvetGrain-Drto3cGA.js";import"./sampleMap-DsSgE9cX.js";function be(e,a=!1){return R+`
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
  ${`
  // Lithic and woody strata remain attached to each bank. The exposed
  // fractures catch the first blow before the slower light from below.
  vec2 fibre=vec2(bank.x+.057*sin(band*11.2)+.063*wool.g,band+.28*bank.x);
  vec4 scar=sampleField(fibre*vec2(28.6,8.4)+.464*fold.rg);
  vec4 scale=sampleField(fibre*vec2(57.3,15.8)+.87*scar.gb+.53*wool.yx);
  vec4 grain=sampleField(fibre*vec2(127.,34.)+1.314*scale.ga+.841*scar.rb);
  float plane=.57*scar.w+.32*scale.r+.11*grain.a;
  float fracture=plane+.124*silk.w;
  float joint=fracture-.027+.097*scale.g;
  float width=max(.016,.46*min(fwidth(joint),.222));
  float cleave=.016/width*bell(joint/width);
  float shadow=smoothstep(-.19,.038,fracture);
  float ridge2=lip-.026+.068*plane+.026*silk.g;
  vec3 copper=vec3(.657,.285,.071);
  vec3 brass=vec3(1.267,.883,.317);
  vec3 mulch=mix(vec3(.019,.025,.031),vec3(.061,.094,.044),shadow);
  float barkLight=sat(.45+1.4*scar.r+.66*scale.b+.43*grain.z);
  float pitch=falloff(lip,.127)*(.57+.93*barkLight);
  float spark=stroke(tear-.149*abs(a),.024,.287,.821);
  float feed=(.49+.128*full+.176*high+.181*breath+.97*spark)*pitch;
  ${a?`
  // Once the two banks are still, the indirect light falls off first at
  // the outer seam. The loaded lip, opening and jade current are unchanged.
  float unloading=high*smoothstep(.501,1.51,tear-.35*abs(a));
  feed*=1.-unloading*(.43+.36*smoothstep(.005,.096,lip));
  `:""}
  float belt=falloff(ridge2,.033);
  wall=mix(wall,mulch*(.38+.613*barkLight+grain.a*.27),.71);
  wall+=copper*feed*(.514*shadow*belt+.086*shadow+.212*barkLight);
  wall+=mix(brass,leaf,.39)*feed*(.34+.668*belt)*cleave*field;
  wall*=1.-.66*falloff(joint+.057,.028);
  wall+=brass*feed*(.342+.739*shadow)*falloff(ridge2,.0032+.54*aa);
  wall+=brass*key*falloff(lip,.011)*(.26+.87*density)${a?"*(1.-.32*unloading)":""};
  if(high>.5){
    float seam=lip-.075+.092*scar.r+.057*fold.y;
    float indirect=feed${a?"*(1.-.78*unloading)":""};
    wall+=copper*indirect*falloff(seam,.024)*(.32+.61*barkLight);
    wall+=brass*indirect*falloff(seam,.0036+.29*aa)*barkLight*.63;
  }
  // Rapidly released pressure opens onto an uprush from deep within.
  float ascent=t*.085+.357*lift;
  float line=.32*gas.a+.231*flame.z+.187*(a+.037);
  vec4 hem=sampleField(vec2(a*39.+.98*line,(z-ascent)*6.)+1.31*gas.rg);
  vec4 strand=sampleField(vec2(a*77.,(z-ascent)*12.3)+hem.ba*1.47+1.65*gas.xy);
  float rip=z+.059*hem.z+.031*strand.r;
  float plume=sat(.34+hem.r+.49*strand.g+.69*gas.z);
  float fanout=plume*plume*(.2+.64*focus+.37*high);
  float thrust=bell(9.6*(a-.035*sin(rip*9.)+.09*gas.g));
  vec3 surge=mix(vec3(.048,.516,.409),vec3(.31,.947,.174),.58+.35*top);
  inner=mix(inner,surge*dot(inner,vec3(.38,.97,.39)),.438);
  inner+=mix(surge,brass,.24)*fanout*(.35+1.2*thrust)*(.26+.52*blaze+.29*high);
  inner+=brass*falloff(lip,.028)*key*(.26+.52*grain.g+.59*shadow);
  inner*=1.-.43*falloff(lip+.014,.012);
  sun=mix(brass,sun,.31);
  `}
  vec3 col=mix(wall,inner,latch*(1.-outside));
  col+=sun*key*(.23+1.13*density)*(.32*layer+1.31*glint);
  col+=jade*key*falloff(lip,.038)*.202;
  float brightness=dot(col,vec3(.22,.64,.14));
  col=mix(col,brightness*vec3(1.,1.,.92),.61*smoothstep(.54,1.64,brightness));
  return col*(.18+.82*smoothstep(.004,.158,uv.y))*(1.-.65*smoothstep(.874,1.,uv.y));
}
`}const we=be(!0,!0);function ye(e,a=!1){return R+`
vec2 curlWind(vec2 p,vec2 origin,float span,float theta){
  vec2 v=p-origin;
  float a=theta*exp2(-dot(v,v)/(span*span));
  return origin+mat2(cos(a),sin(a),-sin(a),cos(a))*v;
}
vec3 renderScene(vec2 uv){
  float t=uReveal, middle=step(2.5,uTier), high=step(3.5,uTier);
  vec2 pos=vec2((uv.x-.5)*uAspect,uv.y);
  float x=pos.x,y=pos.y;
  float gust=t-.647*x-.818*(1.-y);
  float awake=advance((gust+.016)/.756);
  float sweep=stroke(gust,-.03,.386,1.421);
  float breath=.5+.5*sin(1.439*t-9.*x+7.21*y+.76*sin(.831*t));
  float reach=.102+.24*middle+.23*high;
  float heave=.013*breath+.033*sweep;
  // A weaker gust at T3 parts the bank only a little, keeping the
  // distant sun mostly screened and its light on the leading crest.
  if(uTier==3.) heave+=.032-.012*sweep;
  ${a?`
  // Give the sky some of its shadow back as the first gust travels on.
  float home=smoothstep(.872,2.68,t);
  float gap=stroke(mod(t-2.37,5.63),.12,1.16,2.96);
  float screen=home*(.902-.41*gap+.091*sin(t*.86));
  heave+=screen*(.013+.019*high);
  `:""}
  float advect=.026*t+.216*advance((t-.03)/.97);
  float skyTop=uCard.w+(1.-uCard.w)*.453;
  float h=y-skyTop;
  vec2 focus=vec2(x-.043,h-.012);
  vec3 deep=vec3(.004,.026,.039), lake=vec3(.031,.195,.185);
  vec3 moss=vec3(.16,.333,.119),lime=vec3(.699,.895,.271);
  vec3 wheat=vec3(1.034,.719,.257),straw=vec3(1.22,1.09,.738);
  vec4 veil=turbulence(vec2(5.91*(x-.43*advect),5.19*y),t*.68);
  vec3 c=deep+lake*(.24+.68*y+.79*veil.r+.26*veil.z);
  // Sun warmed edges show through gaps in the cloud bank.
  if(y>.23){
    vec2 p=vec2(x,h-.038*sin(x*16.-1.73*advect+.13)-.02*x-heave+.036);
    vec2 q=curlWind(p,vec2(-.137+.026*awake,-.016),.08,1.921+.33*sin(.71*t));
    q=curlWind(q,vec2(.176,.016),.067,-1.41-.21*sweep);
    vec4 deck=turbulence(vec2(6.07*(q.x-.43*advect),14.42*q.y)+veil.zy,.52*t);
    vec4 niche=turbulence(vec2(15.3*(q.x-.75*advect),32.*q.y)+1.32*deck.xw+veil.zy,.742*t);
    vec4 shear=sampleField(vec2(23.*(q.x-advect),82.*q.y)+deck.wy*2.51+niche.rb*1.63);
    float cloud=.78*deck.r+.324*deck.b+.41*niche.y+.124*shear.w;
    float edge=q.y+.044*cloud+.048*awake-.024;
    float air=smoothstep(-.029,.038,edge);
    float radius=length(focus);
    float heat=bell(6.36*radius);
    if(uTier==3.) heat*=.813;
    float punch=awake*(.29+reach+.51*sweep+.097*breath);
    ${a?"punch*=1.-screen*(.26+.074*high);":""}
    vec3 dawn=mix(lake*1.16,vec3(.89,.431,.127),.81*heat);
    vec3 atmosphere=mix(deep,lake,.46+.76*veil.z)+dawn*(.31+.67*heat)*(.32+.54*punch);
    atmosphere+=wheat*punch*falloff(radius,.065)*.76;
    atmosphere+=straw*punch*falloff(radius,.048)*.57;
    float disk=1.-smoothstep(.0455,.0485,radius+.002*deck.g);
    float streamer=falloff(q.y-.048+.041*deck.b+.021*niche.r+.012*shear.g,.012);
    atmosphere*=1.-.36*streamer*sat(.76+deck.r+.67*niche.g);
    atmosphere+=high*disk*punch*vec3(1.197,1.286,1.257);
    atmosphere=mix(atmosphere,dawn*.19+wheat*.23,high*.276*streamer);
    atmosphere+=high*straw*falloff(radius-.047,.004)*punch*.319;
    atmosphere+=vec3(.33,.21,.118)*disk*high*(.68+4.*focus.y+1.31*deck.y+.76*niche.w);
    float base=sat(.58+.87*deck.g+.73*niche.x+.26*shear.b);
    float lit=(.216+.912*heat)*(.4+.65*base)*punch;
    vec3 storm=mix(deep,lake,.251+.61*base)+moss*base*.31;
    storm+=mix(moss,wheat,.33+.6*heat)*lit*falloff(edge,.034)*(.702+cloud+.6*niche.r);
    storm+=straw*lit*falloff(edge,.006)*(.202+.94*base);
    vec3 scape=mix(storm,atmosphere,air);
    // Fine wind-torn fringes have direction. The broad bank lags behind.
    float feather=abs(q.y+.027*deck.g+.017*niche.r+.013*shear.g+.008);
    float sail=sat(.61+1.67*niche.g+deck.b+.481*shear.g);
    scape+=mix(lime,straw,.77)*lit*sail*falloff(feather,.023)*.68;
    float spur=q.y-.021+.038*deck.x+.04*niche.b+.007*shear.r;
    scape+=middle*straw*lit*falloff(spur,.0037)*(.32+.61*sail);
    // Diffuse shafts below the leading bank.
    vec2 ray=vec2(focus.x/(.154+max(.0,-focus.y))-.11*advect,2.*y);
    vec4 beam=sampleField(ray*vec2(16.,1.)+.45*deck.zx);
    float light=bell(5.29*focus.x)*bell((h+.136)*4.13)*smoothstep(.03,.123,-h);
    scape+=wheat*light*(.233+.48*beam.r+.33*beam.a)*punch;
    c=mix(c,scape,smoothstep(.23,.74,y));
  }
  ${a?`
  // Send the same gust down from the opening in the clouds. Only the air
  // travels continuously. A blade has a fixed base, a bend and a recovery.
  if(y<.762){
    float a=y-uCard.y*.536;
    float basin=a-.26*x*x-.089*x+.042*veil.b;
    float arrival=t-.70*x-.923*(1.-y);
    float age=arrival-.13*sin(8.*x+.72);
    float next=mod(age-2.37,5.63);
    float alive=smoothstep(2.35,2.87,age);
    float breeze=stroke(next,.12,1.16,2.96)*alive;
    float bow=stroke(age,-.2,.44,1.61)+.47*breeze;
    float recoil=stroke(age,1.02,1.68,2.51)+.42*alive*stroke(next,2.31,3.17,4.35);
    float flex=(bow-.285*recoil)*(.76+.24*high);
    float broad=.016*sin(x*12.+.51*t)+.005*sin(21.*x-.48*t);
    float windward=basin+.018*flex-.033+.19*broad;
    vec2 local=vec2(x-.069*flex,windward);
    vec4 mass=turbulence(local*vec2(6.8,14.8)+.46*veil.xy,.45*t);
    float arc=windward+.045*mass.r-.025*mass.a+.47*broad;
    vec4 comb=sampleField(vec2(9.*local.x,65.*arc)+mass.bg*1.07);
    float grass=arc+.009*comb.b;
    float shade=sat(.44+1.27*mass.y+.71*comb.r);
    float daylight=awake*(.349+.64*reach+.57*bow+.071*breath);
    float hollow=bell(7.11*basin);
    vec3 wind=mix(lake,moss,shade)*hollow*(.23+.56*daylight)*(.42+.62*shade);
    float gloss=sat(.38+.81*comb.g+.66*mass.b);
    wind+=mix(vec3(.07,.37,.168),lime,shade)*falloff(grass,.042)*(.38+gloss)*daylight;
    wind+=mix(lime,straw,.46)*falloff(grass,.009)*gloss*daylight*(.62+.61*bow);
    // The rear ridge only picks up the leading edge. Avoid a second
    // permanent horizon or bright lines moving across the near fronds.
    float far=basin-.105+.052*mass.x+.024*broad;
    wind+=middle*vec3(.084,.64,.375)*falloff(far,.033)*daylight*(.28+.8*sweep+.38*breeze);
    if(high>.5){
      float foot=.021+.031*sin(8.4*x)+.015*veil.y;
      float height=y-foot;
      float root=smoothstep(.0,.153,height);
      float bend=(.014+.074*flex+.006*sin(9.*x-1.35*t))*root;
      float stalk=x-bend-.086*height-.408*height*height;
      vec4 blades=sampleField(vec2(stalk*89.,height*5.4+39.2));
      vec4 barbs=sampleField(vec2(stalk*178.+blades.y*.18,height*5.1+8.34));
      float tips=.102-.021*flex+.028*mass.y+.036*blades.g+.017*barbs.b;
      float tip=height-tips;
      float mesh=sat(.53+1.22*blades.x+.64*barbs.w+.6*mass.r);
      float cover=1.-smoothstep(-.026,.022,tip);
      float light=falloff(tip,.013)*sat(.57+blades.y+.5*barbs.r+mass.w);
      wind*=1.-cover*(.19+.51*mesh)*awake;
      wind+=mix(moss,wheat,.22+.42*bow)*light*(.15+.77*mesh)*daylight*(.35+1.06*bow+.32*recoil);
    }
    c+=wind*(1.-smoothstep(.428,.762,y));
  }
`:`
  // Long seed-silk strands turn together in the moving pressure wave. Each
  // family is rooted in a different depth plane, without a tiled sprite sheet.
  if(y<.762){
    float a=y-uCard.y*.526;
    float curl=.051*sin(10.3*x+1.34-.72*t)+.019*sin(18.*x+2.1-.95*t);
    float wake=sweep+.25*breath;
    // Let the returning wind reach the second ridge without
    // bending the entire field forward at once.
    if(uTier==3.) wake*=.49;
    float flowTime=.059*t+.17*advance((t-.486)/.942);
    float ridges=a-.35*x*x-.138*x-.032*wake+.061*veil.b;
    float lift=ridges+.41*curl;
    vec2 f=curlWind(vec2(x,lift),vec2(.112,-.043+.027*wake),.087,-1.17);
    vec4 fan=turbulence(vec2((f.x-flowTime)*4.93,f.y*17.)+.67*veil.xy,.761*t);
    float reed=f.y+.044*fan.r+.019*fan.a;
    vec4 line=turbulence(vec2((f.x-1.23*flowTime)*7.,reed*65.)+1.12*fan.zw,t*.54);
    float grass=reed+.008*line.x+.013*fan.z;
    vec4 hair=sampleField(vec2((f.x-1.78*flowTime)*15.,grass*237.)+1.43*line.rg);
    float plume=sat(.5+1.19*fan.g+.94*line.b+.47*hair.r);
    float strands=plume*(.57+.7*line.x+.914*hair.b);
    float amount=awake*(.41+reach+.37*sweep+.14*breath);
    float trail=bell(6.1*ridges);
    float swell=sat(.33+.63*plume+.17*line.x+.36*veil.x);
    vec3 wind=mix(lake,moss,swell)*trail*(.26+.71*amount)*(.42+.65*plume);
    wind+=mix(vec3(.084,.391,.163),lime,swell)*falloff(grass,.039)*(.23+strands)*amount;
    wind+=straw*falloff(grass,.005)*strands*amount*.861;
    float near=ridges+.085-.23*curl+.029*fan.b+.011*line.w;
    float far=ridges-.094+.046*fan.r+.014*line.a+.042*curl;
    wind+=high*mix(wheat,lime,.52)*falloff(near,.02)*(.17+strands)*amount;
    wind+=high*straw*falloff(near,.0031)*(.08+strands)*amount*.67;
    wind+=middle*vec3(.098,.74,.493)*falloff(far,.021)*amount*(.38+.67*line.g+fan.x);
    wind+=middle*lime*falloff(far,.005)*amount*strands*.61;
    // Fronds are anchored across the near depth plane. The same gust
    // that went through the sky reaches their tips before the roots.
    float tip=y-.029-.103*x-.019*veil.y;
    float bend=.032*sweep+.022*breath+.008*veil.w;
    float stem=x-.24*tip-4.34*tip*tip-(bend+.011)*smoothstep(.007,.189,tip);
    vec4 blades=sampleField(vec2(stem*88.,tip*6.3+38.73));
    vec4 barbs=sampleField(vec2(stem*141.,tip*7.4+3.17));
    float mass=.134+blades.b*.082+.026*fan.y+.026*barbs.g+.035*sin(x*24.+5.);
    float crown=1.-smoothstep(-.018,.037,tip-mass);
    float cover=1.-smoothstep(.015,.028,fwidth(stem));
    float mesh=sat(.56+blades.x+.57*barbs.w+.9*fan.g);
    float catchSun=falloff(tip-mass,.032)*sat(.51+blades.g+fan.x+.37*barbs.r);
    float front=high*(1.-smoothstep(.141,.254,tip))*smoothstep(.0,.112,t);
    wind*=1.-front*crown*mesh*.632*cover;
    wind+=front*(.27+amount)*mix(moss,wheat,mesh)*catchSun*mesh*.51*cover;
    c+=wind*(1.-smoothstep(.428,.762,y));
  }
`}
  return c*(.145+.855*smoothstep(.003,.149,y))*(1.-.44*smoothstep(.939,1.,y));
}
`}const xe=ye(!0,!0),ke=`
// The upper and lower strands have separate transit times. Coordinates use
// the same warped midrib for the bark, node cores and their daughter fibres.
vec3 relay(vec3 base, float t, float u, float z, float lo,
           float d, float dr, float side, float tissue, float haze, vec2 grain,
           vec3 leaf, vec3 teal, vec3 sun, vec3 ivory){
  float path=u+.026*sin(14.*u+.8*lo)+.056*z;
  float along=mix(path,-path,lo);
  float lag=mix(1.076,.457,lo)+1.29*along;
  float first=t-lag;
  float spread=advance((first+.315)/.39);
  float beat=stroke(first,-.28,.014,.503);
  float answer=t-mix(1.468,1.925,lo)+.94*u;
  float reply=stroke(answer,-.227,.005,.467);
  // A small, slower handoff passes through after the opening, with a gap
  // between impulses. A phase wrap occurs only when this pulse is zero.
  float cycle=mod(t-2.58-1.47*lag+.086*sin(t*.74),4.91);
  float send=stroke(cycle,.01,.58,1.42)*smoothstep(2.58,3.32,t);
  float returning=stroke(cycle,1.58,1.98,2.67)*smoothstep(2.58,3.32,t);
  float excite=beat+.51*send;
  float returnEnergy=reply+.38*returning;
  float heat=spread*(.32+.22*tissue+.97*excite+.19*returnEnergy);
  vec3 fibreColor=mix(leaf,sun,.19+.28*lo+.145*tissue);
  vec3 sap=mix(teal,vec3(.24,.925,.727),tissue);
  // Thin tissue carries colour between the two uneven ridges. Keep an
  // unlit interval behind the print instead of drawing another contour.
  float core=fibre(d,.0014+.00084*tissue);
  float branch=fibre(dr,.00116+.00053*haze);
  // Fine fibres share the trunk deformation. Their half-lit patches
  // are concentrated inside the sheath, not another band across the sky.
  float layer=d+.031*grain.x+.023*(tissue-.47);
  float coat=falloff(layer,.021)*(.49+1.06*haze);
  float rim=falloff(d,.063)*haze*(.18+1.45*tissue);
  // Short secondary veins run along the same sheaf, then fade into it.
  // At crossings the lower branch transfers light before the upper replies.
  float grainPath=u-.87*z*mix(-1.,1.,smoothstep(-.11,.11,u))+.071*sin(11.32*z+.72*lo);
  vec4 thread=sampleField(vec2(19.*grainPath+3.*lo,4.38*z+.035*grain.x));
  float filaments=fibre(thread.b+.26*grain.y,.045)*falloff(z,.061)*sat(.58+1.53*thread.r);
  float meeting=falloff(dr,.021)*falloff(d,.023);
  float sapGlow=falloff(dr,.021)*(.5+.76*tissue);
  vec3 c=base+fibreColor*heat*(.52*coat+.34*rim);
  c+=fibreColor*heat*(.49*core+.31*fibre(layer,.00123)*tissue);
  c+=ivory*heat*(.39+.32*excite)*core;
  c+=fibreColor*filaments*spread*(.28+.39*haze+.73*excite+.27*returnEnergy);
  float second=advance((answer+.632)/.65)*(.32+.19*tissue+.81*returnEnergy);
  c+=sap*second*(.62*sapGlow+1.14*branch);
  c+=ivory*second*meeting*(.086+1.09*returnEnergy);
  c+=ivory*branch*second*(.16+.53*returnEnergy);
  // Each fork grows directly from the trunk. The narrower shoots lag their
  // parent and fan out toward the perimeter, like axons or leaf venation.
  for(int j=0;j<3;j++){
    float i=float(j)-1.;
    float at=.147*i+.022*sin(i*2.7+lo*4.3+.63)+.015*lo;
    float dir=(j==1?-1.:1.)*side;
    float lengthScale=.109+.033*cos(i*2.17+lo*2.6);
    float depth=d*dir;
    float axis=path-at;
    float swell=smoothstep(.0,.032,depth);
    float nodeBend=axis+.014*grain.y*swell;
    float offset=nodeBend-depth*(.58*sin(i*3.75-1.4*lo+1.)+.21)
                   -.009*sin(54.*depth+i)*smoothstep(.0,.052,depth);
    float fork=offset+depth*(.73+.25*i)+.006*sin(62.*depth)*smoothstep(.0,.038,depth);
    float size=length(vec2(axis,d*(.89+.21*grain.x)));
    float r=depth/lengthScale;
    float reach=smoothstep(-.007,.004,depth)*(1.-smoothstep(.28,1.03,r));
    float spreadTime=first-.93*abs(depth);
    float current=stroke(spreadTime,-.138,.093,.39)+.53*send+.42*returnEnergy;
    float glow=spread*(.425+.107*cos(i*2.8)+1.18*current);
    float tip=abs(offset-.004*sin(i*4.1)*swell)-(.41+.18*i)*(depth-.028);
    float taper=.00148-.00081*smoothstep(.01,.091,depth)+.00137*falloff(depth,.012);
    float stem=fibre(offset,taper)+fibre(fork+.011*grain.x*swell,.73*taper)*.79;
    stem+=.73*fibre(tip,.78*taper)*smoothstep(.023,.033,depth);
    vec3 amber=mix(sun,ivory,.31+.22*lo);
    c+=amber*reach*glow*(.88*stem+(.17+.17*tissue)*falloff(offset,.008+.004*haze));
    // A luminous heart is visible only at an actual junction. The soft
    // response decays as the next branch conducts, leaving the core intact.
    float nucleus=falloff(size,.0052+.001*cos(i*3.+lo));
    float dendrite=falloff(size,.0175)*(.52+.48*tissue);
    c+=amber*glow*(.77*dendrite+1.23*nucleus);
    c+=ivory*glow*(.88*fibre(size,.00313)+.42*core*falloff(axis,.017));
  }
  return c;
}
`;function Le(e){return R+`
float fibre(float d,float radius){
  float a=max(radius,.52*min(fwidth(d),radius*5.));
  return radius/a*bell(d/a);
}
${ke}
vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=(uv.x-.5)*uAspect,y=uv.y;
  float b=sin(.91*t-.29*sin(.471*t));
  float lo=1.-smoothstep(.312,.72,y);
  float summit=uCard.w+.512*(1.-uCard.w);
  float bed=uCard.y*.563;
  float side=2.*lo-1.;
  vec2 pos=vec2(x,y-.5);
  vec4 air=turbulence(pos*vec2(6.81,5.68)+vec2(.012*t,.029*t),t*.62);
  vec4 dust=turbulence(pos*vec2(11.49,14.34)+1.49*air.zy,t*.48);
  vec3 dark=vec3(.006,.022,.035),teal=vec3(.047,.397,.322);
  vec3 leaf=vec3(.421,.654,.293),sun=vec3(1.,.615,.216),ivory=vec3(1.15,1.086,.71);
  float age=t-.197+.413*x-.343*y;
  float rise=advance(age/.513);
  float crest=stroke(age,.019,.421,1.013);
  float echo=stroke(t-.426*(1.-y)-.415*x,.801,1.147,1.949);
  float season=.43+.254*mid+.139*high+.44*crest+.129*b;
  float bark=sat(.52+.89*air.w+.922*dust.b);
  vec3 c=dark+teal*(.03+.34*bark*bark)*(.789+.22*season);
  // The upper and lower junctions are offset from each other. No hard
  // reflection plane is visible when the user slides the card off-centre.
  float u=x-.029+.066*lo+.009*sin(t*.63+2.*y);
  float h=y-mix(summit,bed,lo);
  float axial=h+.074*sin(10.*u+2.6*lo+.5*b)-.43*u*u*side-.012*side-.011*b;
  float z=axial+.057*air.x+.024*dust.w;
  float ramp=smoothstep(.046,.288,abs(pos.y));
  vec3 atmosphere=c;
  float ridge=bell(z*9.);
  float halo=bell(u*5.)*bell(h*6.);
  float root=abs(x)+.058*air.g+.039*dust.x-.226;
  float spoke=falloff(root,.066)*bell(3.5*pos.y);
  c+=teal*(ridge*.33+spoke*.48+halo*.24)*bark*season;
  float sweep=.5+.5*cos(1.212*t-6.7*y+5.31*x);
  atmosphere+=teal*spoke*bark*(.56+.36*sweep);
  atmosphere+=leaf*spoke*falloff(root,.031)*bark*bark*(.38+.285*sweep)*rise;
  c+=.72*(atmosphere-c+teal*(ridge*.33+spoke*.48+halo*.24)*bark*season);
  // Nested, longer fibres carry soft shadows beneath their bright surface.
  vec4 vein=turbulence(vec2(9.41*u,26.16*z)+air.zy*.96+2.,.32*t);
  vec4 cell=sampleField(vec2(18.*u,43.*z)+1.68*vein.rg+air.zw);
  float d=z+.034*vein.z+.016*cell.w;
  float dr=z-.078*sin(14.3*u+.48*side+.167*b)-.039*air.w+.021*vein.y;
  float node=falloff(u,.04)*falloff(z,.032);
  float receive=advance((t-.523-.684*(1.-y)-abs(u)*.63)/.54);
  float current=bell(3.8*sin(1.09*t+5.27*u+1.63*y));
  float reflow=bell(3.57*sin(.883*t-4.36*u+.73*y));
  
  if(high>.5){
    float tissue=sat(.51+1.63*vein.x+.71*cell.g+.59*dust.r);
    float atlas=sat(.54+1.42*cell.r+1.07*vein.y);
    vec3 field=relay(c,t,u,z,lo,d,dr,side,tissue,atlas,cell.zy,leaf,teal,sun,ivory);
    // Vascular sheath with a softer silhouette than the branching cores.
    float through=rise*(.19+.15*sweep+.43*crest);
    field+=leaf*ridge*through*(.14+.52*tissue)*atlas;
    // Local reflected light in the gap briefly follows the first ascent.
    float via=stroke(t-.55*y,.22,.685,1.164);
    atmosphere+=teal*(.16+.78*bark)*via*spoke*bell(7.6*(x+.16));
    c=mix(atmosphere,field,ramp);
    return c*(.168+.832*smoothstep(.0,.14,y))*(1.-.47*smoothstep(.951,1.,y));
  }
  
  float val=.71*rise*(.52+.248*mid+.198*high+.49*crest+.197*current+.094*b);
  float secondary=.8*receive*(.38+.74*echo+.47*reflow+.52*high);
  float sheath=sat(.498+vein.x+.63*vein.b+.61*dust.r+.384*cell.g);
  vec3 first=mix(leaf,sun,.29+.27*lo+.156*air.z);
  vec3 second=vec3(.107,.662,.571);
  // Curved side veins join each parent. Neighbouring branches vary length
  // and angle in material space, so the small lights cannot swim free.
  float w=z+.028*vein.y+.023*dust.x;
  float dir=mix(-1.,1.,smoothstep(-.106,.113,u));
  float along=u-.933*w*dir+.088*sin(11.32*w+.72*lo)+.018*air.g;
  vec4 branch=sampleField(vec2(19.*along+3.*lo,4.38*w+.58*dust.y));
  vec4 branchlet=sampleField(vec2(42.*along+6.7*w+.69*branch.x,9.78*w+.49*vein.w));
  float thread=branch.b+.249*branchlet.g+.31*cell.a;
  float filament=branchlet.x+.39*cell.w;
  float sustain=falloff(w,.058)*sat(.76+1.63*branch.r+.61*cell.g);
  float net=sustain*(.78*fibre(thread,.046)+.367*fibre(filament,.047));
  c+=first*val*(sustain*.16+net*1.17)*(.43+.819*current+sheath);
  c+=teal*val*ridge*sustain;
  float buds=fibre(thread,.059)*fibre(branch.r-.097,.052)*sustain;
  c+=ivory*buds*val*(.6+current+.47*high);
  float stem=falloff(d,.014);
  float rim=fibre(d,.002)+.32*fibre(d+.013*vein.y+.008*cell.g,.0012);
  c+=first*val*(stem*(.224+.372*sheath)+rim*(.24+.65*sheath));
  c+=ivory*val*rim*(.22+.56*current+.241*crest);
  if(mid>.5){
    float pulse=falloff(dr,.014);
    float fine=fibre(dr,.0021);
    c+=second*secondary*(pulse*(.24+.43*sheath)+fine*.81);
    c+=ivory*secondary*fine*(.24+.37*reflow);
    if(high>.5){
      float node2=falloff(d,.026)*falloff(dr,.021);
      float younger=dr+.061*branch.g+.037*vein.r-.054;
      c+=second*secondary*falloff(younger,.01)*(.157+.52*sheath);
      c+=(second+teal)*secondary*fibre(younger,.0015)*sheath;
      c+=ivory*(node2+.17*node)*(.56+echo+.27*current+.46*reflow);
      c+=sun*halo*(node+.149)*(.37+.83*echo);
    }
  }
  // A small number of joint lights are rooted in the branching lattice.
  // Use material distance along each branch to carry the second wave.
  if(mid>.5){
    float bend=u+.025*sin(8.21*h+lo)+.009*vein.g;
    float bridge=h+(.057*sin(11.*u+2.6*lo+.5*b)-.39*u*u*side-.012*side-.011*b)+.033*air.g;
    float joint=bridge+.031*sin(24.*bend+lo+.53*b)+.017*side;
    float rate=receive*(.52+.33*echo+.46*current+.084*b);
    float shine=(.49+.56*high)*rate*bell(h*7.3);
    c+=ivory*shine*fibre(joint,.0013)*(.51+.33*sweep);
    for(int i=-2;i<=2;i++){
      float index=float(i);
      float du=bend-.097*index-.013*sin(4.322*index-.847*lo)-.029*side;
      float knot=joint;
      float pre=length(vec2(du,knot));
      float fibreD=du+.071*knot+.014*sin(knot*34.+index)*smoothstep(.0,.043,abs(knot));
      float fork=abs(fibreD)-.37*knot-.005*sin(knot*26.);
      float width=1.+.16*sin(3.77*index+lo);
      float bud=falloff(pre,.0067*width);
      float bio=bell(18.*knot)*falloff(fibreD,.013)*.274;
      float rootlet=fibre(fibreD,.0011)*bell(knot*16.)*(1.-smoothstep(.0,.046,knot));
      float offshoot=fibre(fork,.001)*bell((knot-.026)*26.)*smoothstep(.0,.021,knot);
      float strength=shine*(.54+.58*bell(2.93*sin(1.39*t-.831*index+1.74*lo)));
      c+=vec3(.971,.512,.179)*strength*(falloff(pre,.019)*.68+bio*1.52);
      c+=vec3(1.12,.76,.294)*strength*(.75*rootlet+.54*offshoot+1.96*bud);
      c+=ivory*strength*fibre(pre,.005)*1.556;
    }
  }
  c=mix(atmosphere,c,ramp);
  return c*(.168+.832*smoothstep(.0,.14,y))*(1.-.47*smoothstep(.951,1.,y));
}
`}const ze=Le(),Fe=R+`vec3 renderScene(vec2 uv){
  float t=uReveal;
  float high=step(3.5,uTier),full=step(2.5,uTier);
  vec2 p=uv-.5*(uCard.xy+uCard.zw)+vec2(0.,.005);
  vec2 card=.5*(uCard.zw-uCard.xy);
  float narrow=smoothstep(.449,.593,1.-uAspect);
  // Leave room for the strongest outward stroke on both axes. Never resize the print.
  float rx=clamp(.245+.447*card.x,.386,.430);
  float ry=clamp(.177+.555*card.y,.311,.331);
  vec2 base=vec2(rx,ry);
  vec2 q=p/base;
  vec2 dir=q*inversesqrt(.008+dot(q,q));
  float side=abs(dir.x);
  float crossAxis=dir.x*dir.y;
  float depth=length(q);
  float slow=sin(.91*t+.32*sin(t*.53));
  float air=sin(.93*t-.41+.84*dir.y-.62*dir.x);
  float beatClock=t+.043*sin(t*1.12)-.022*sin(t*.64);
  float delay=.061*dir.y+.026*dir.x-.047*crossAxis;
  const float period=2.12;
  float a=mod(beatClock-delay,period);
  float arrival=advance((t-delay+.024)/.62);
  float first=1.-smoothstep(1.31,2.05,t);
  float drawIn=stroke(a,.325,.579,.824);
  float thrust=stroke(a,.571,.884,1.212);
  float echo=stroke(a,1.123,1.371,1.807);
  float exhale=stroke(a,.71,1.195,2.095);
  float fill=sin(6.28318531*(a+.21)/period);
  float life=.89+.11*slow;
  float impulse=life*(thrust+.43*echo);
  float recoil=.112*stroke(a,.972,1.176,1.355);
  float extension=arrival*((1.02+.12*first)*impulse-.84*drawIn-recoil+.13*fill+.14*air);
  float outward=arrival*(.59*impulse+.41*exhale);
  float pressure=arrival*(drawIn+.34*thrust+.12*echo);
  float flare=stroke(a,.474,.792,1.177)+.29*stroke(a,1.189,1.389,1.664);
  // Contraction starts low. Tangential strain and changing curvature keep the
  // membrane from turning into a rigid scaled ellipse or an inflated balloon.
  vec2 bend=vec2(.007*dir.y+.009*crossAxis,.009*dir.x);
  vec2 radius=base+vec2(.036-.013*narrow,.043)*extension
    +vec2(.004*dir.y,-.006*dir.x)*outward
    -vec2(.071,.069)*(1.-arrival)-vec2(.006,.032)*(1.-full);
  vec2 loc=(p+bend*(.7+.33*air))/radius;
`,je=`  float len=length(loc);
  float curve=len*(1.-.148*crossAxis*crossAxis);
  // Matter follows the contraction. Distant haze drifts on its own time.
  vec2 pos=loc*vec2(2.86,4.03);
  vec4 body=turbulence(pos+vec2(33.72,10.11)+vec2(.067*t,-.045*t),t*.83);
  vec4 mist=turbulence(p*vec2(8.3,12.8)+vec2(19.23,3.78)+.45*dir*slow,t);
  float spaceAtSide=1.-.45*narrow*smoothstep(.78,1.,side);
  float edge=curve-1.+spaceAtSide*(.133*body.x+.056*body.y+.024*sin(dir.x*4.1+dir.y*4.+.63*t));
  vec2 contour=vec2(.76*dir.x-.92*dir.y,.81*dir.y+.14*dir.x);
  vec4 tissue=turbulence(vec2(4.84*contour.x+1.24*body.y,edge*9.1+1.16*body.z)+vec2(.137*t,4.52),t*.9);
  float d=edge+.072*tissue.x+.041*tissue.y;
  vec2 lines=vec2(7.6*contour.x+.32*contour.y+.66*tissue.y+.93*body.y+.126*t,19.3*d+1.1*tissue.w);
  vec4 vein=sampleField(lines);
  vec4 fiber=sampleField(lines*vec2(2.78,3.15)+vein.xw);
  d+=.014*vein.x+.005*fiber.w;
  float aa=clamp(.46*fwidth(d),.0012,.029);
  float shell=smoothstep(-.045,.037,d);
  float sideLight=smoothstep(-.4,.36,crossAxis+.17*body.w);
  float heat=sat(.46+.43*dir.y-.28*dir.x+.68*tissue.a+.72*body.a+.084*air);
  float density=sat(.58+.88*tissue.z+.6*body.y+.48*vein.y);
  float weave=sat(.53+.77*vein.w+.52*fiber.g+.37*tissue.y);
  float face=sat(.47+body.y+.62*mist.b+.78*tissue.w);
  float weight=(.28+.87*sideLight)*(.49+.72*face);
  float energy=(.16+.55*arrival+.25*pressure+.32*flare+(.123+.17*first)*thrust+.092*air)*(.65+.17*full+.18*high);
  float nearOnly=mix(smoothstep(.28,.79,side),1.,full);
  vec3 jade=mix(vec3(.007,.236,.149),vec3(.32,.418,.079),heat);
  vec3 sun=mix(vec3(.31,.89,.52),vec3(1.42,.928,.382),heat);
  float outside=sat(.41+mist.x+.61*mist.g);
  vec3 farColor=vec3(.006,.017,.046)+vec3(.012,.17,.155)*outside*outside;
  vec3 inside=vec3(.003,.017,.032)+vec3(.023,.14,.123)*sat(.39+.92*body.b+.49*tissue.x);
  inside+=jade*(.09+.83*face)*falloff(d+.136,.095)*(.28+.32*pressure+.13*exhale);
  vec3 col=mix(inside,farColor,shell);
  // A soft translucent wall against a fine, discontinuous crest.
  float thickness=(.078+.016*drawIn+.025*density)*(.55+.45*spaceAtSide);
  float fog=falloff(d-.023,thickness);
  float seam=falloff(d,.009+aa);
  float glint=falloff(d+.058+.12*tissue.g+.023*vein.w,.005+aa);
  col+=energy*jade*weight*(.28*falloff(d,.31)+fog*(.54+density))*(.33+face);
  col+=energy*sun*weight*((seam*(.67+1.21*density)+.82*glint)*weave
       +falloff(d,.083)*weave*weave*(.31+.74*density));
  // A broad traveling displacement, delayed with distance from the source.
  // The two strokes overlap in time, but the base never resets with the wake.
  float lag=.147+.24*smoothstep(.89,1.46,depth);
  float localAge=mod(beatClock-delay-lag,period);
  float spent=stroke(localAge,.53,.86,1.275)+.23*stroke(localAge,1.16,1.36,1.731);
  float wave=spent*life*arrival;
  vec2 fan=dir*vec2(8.1,8.7)+.79*mist.rg+.61*body.bg-dir*(.53*wave+.27*slow);
  vec4 rays=sampleField(fan);
  vec4 silk=sampleField(fan*3.2+.95*rays.ba);
  float shaft=pow(sat(.45+.64*rays.y+.41*silk.g+.7*mist.z),3.);
  float rimMask=falloff(d-.088,.18)*smoothstep(.33,.84,depth);
  col+=sun*shaft*(.31+.69*sideLight)*(.17+.77*wave+.37*pressure)*rimMask*full;
`,Te=`  // The outermost haze drops in contrast before the glass edge.
  float space=smoothstep(.004,.079,.5-abs(p.x))*smoothstep(.007,.124,1.-uv.y);
  col=mix(farColor*.76,col,.14+.86*space);
  float lum=dot(col,vec3(.21,.68,.11));
  col=mix(col,lum*vec3(1.,1.,.91),.39*smoothstep(.46,1.48,lum));
  return mix(farColor*.48,col,nearOnly)*(.39+.61*smoothstep(.0,.154,uv.y))*
    (1.-.51*smoothstep(.883,1.,uv.y));
}
`;function Se(e){return Fe+`
  if(high>.5){
    // Soften the lighting, distant wake and echo. Main radius and timings
    // remain identical. Both variants share the entire opening stroke.
    float accent=1.-.18*smoothstep(2.12,5.2,t);
    float lag=.119+.369*smoothstep(.62,1.86,depth)+.048*dir.x;
    float age=mod(beatClock-delay-lag,period);
    float swelling=stroke(age,.486,.999,1.91);
    float intake=stroke(age,.145,.541,.946);
    float carry=arrival*life*(swelling-.45*intake)*mix(1.,accent,.67);
    // Keep the deformation afterglow longer than the light. By the end
    // of each beat only slow advection and the base fill remain.
    float send=stroke(age,.59,.93,1.47-.14*(1.-first))*life*arrival;
    float push=stroke(a,.48,.86,1.23);
    float relax=(1.-first)*stroke(a,1.02,1.61,2.12);
    float height=smoothstep(-.43,.38,p.y);
    vec2 world=p*vec2(uAspect,1.);
    vec2 crosswind=vec2(dir.y,-dir.x);
    vec2 sky=world-dir*(.037*carry+.011*slow)+crosswind*(.017*carry);
    sky.x+=.132*sky.y+.039*sin(6.4*sky.y-.4*t);
    // Far clouds keep their parallax but share one broad backlit slope.
    // Limit the fine octaves to the nearby translucent wall.
    vec4 drift=turbulence(sky*vec2(4.8,4.85)+vec2(11.26+.046*t,8.21),t*.66);
    vec2 tide=sky+.061*drift.xy+.01*vec2(drift.w,-drift.z);
    vec2 volume=tide*vec2(7.4,12.8)+vec2(24.,5.6-.074*t);
    vec4 large=sampleField(volume+vec2(.053,.021)*(.94*t));
    vec4 veil=sampleField(mat2(1.54,-1.39,1.39,1.54)*volume+1.03*large.zw-vec2(.037,.078)*(.94*t));
    vec4 eddy=sampleField(volume*vec2(2.72,2.25)+.87*veil.yx+.08*t);
    vec4 mass=.61*large+.27*veil+.104*eddy;
    float light=sat(.55+.78*mass.y+.61*drift.w);
    float haze=sat(.56+.84*drift.z+.81*mass.w);
    float topSun=bell((sky.x+.077+.157*sky.y)*5.7)*smoothstep(.12,.52,p.y);
    float bottomSun=bell((sky.x-.148+.102*sky.y)*5.9)*smoothstep(.16,.54,-p.y);
    vec3 aurora=mix(vec3(.014,.366,.289),vec3(.211,.514,.229),height);
    vec3 sourceColor=vec3(.93,.55,.211)*topSun+vec3(.063,.476,.392)*bottomSun;
    float bank=abs(tide.y-.317*tide.x-.006)+.58*tide.x*tide.x-.421+.087*mass.x+.014*eddy.g;
    float slope=smoothstep(-.065,.05,bank);
    float rift=sat(.57+.86*mass.z+.42*veil.w);
    float scatter=falloff(bank,.047)*(.58+.64*haze);
    float crest=falloff(bank,.004+.45*fwidth(bank));
    float skyForce=arrival*(.475+.122*air+accent*(.146*swelling+.53*send)+.384*first*swelling-.10*relax);
    vec3 space=vec3(.007,.018,.043)+vec3(.015,.079,.109)*haze;
    space+=(aurora*light*light*(.26+.76*haze)+sourceColor*(.23+.69*light))*(.28+.56*skyForce);
    space*=.23+.86*slope;
    space+=skyForce*(.54*aurora+sourceColor)*(.45+.98*rift)*(.894*scatter+1.32*crest*rift)*(.32+.87*light);
    space*=.83+.237*smoothstep(-.027,.035,bank);
    float lowShadow=(1.-height)*bell((sky.x+.035)*5.2);
    float shade=stroke(a,.139,.512,.868);
    space*=1.-(.25+.46*shade-.16*send)*lowShadow-.12*shade;

    // Same primary travel as V283. Release some of the tension before
    // the echo so it can still be felt without restarting the attack.
    vec2 springback=vec2(.036-.013*narrow,.043)*((.19+.22*(1.-accent))*arrival*life*echo*(1.-first));
    vec2 shape=loc*(radius/(radius-springback));
    shape.x*=1.042-.119*abs(dir.y);
    shape.y+=.094*dir.x+.049*sin(4.8*dir.x+.68*t);
    vec4 tissue=turbulence(shape*vec2(2.57,3.62)+vec2(41.8,.087*t+3.98),t*.77);
    float rim=length(shape)-1.-.23*crossAxis*crossAxis
      +.168*tissue.x+.108*tissue.g+.046*drift.a;
    float tangent=.93*dir.x-.74*dir.y+.16*tissue.z+.035*air;
    vec4 fold=turbulence(vec2(4.26*tangent+.16*t,7.3*rim+.84*tissue.g)+vec2(9.81,21.3),.93*t);
    float d=rim+.099*fold.x+.041*fold.z;
    vec2 weave=vec2(8.73*tangent+.81*fold.y+.225*t,21.7*d+.86*fold.a);
    vec4 rib=sampleField(weave);
    d+=.014*rib.g;
    float aa=clamp(.47*fwidth(d),.001,.027);
    float stress=sat(.58+.68*fold.w+.73*tissue.x+.32*rib.w);
    float breakage=sat(.52+.91*tissue.w+.74*drift.a+.48*fold.g+.51*crossAxis);
    float lace=sat(.61+.69*rib.r+.48*fold.b);
    float heat=sat(.31+.44*dir.y-.37*dir.x+.57*fold.y+.44*tissue.g);
    vec3 resin=mix(vec3(.009,.295,.194),vec3(.309,.458,.094),heat);
    vec3 solar=mix(vec3(.36,1.04,.648),vec3(1.64,1.076,.461),heat);
    float porosity=smoothstep(-.22,.076,d+.133*(.53-breakage));
    vec3 interior=vec3(.003,.013,.034)+vec3(.013,.133,.151)*sat(.36+tissue.z+.72*fold.y);
    vec3 col=mix(interior,space,porosity);
    col*=1.-.51*lowShadow*falloff(d-.175,.089);

    // Broad transmitted colour for thickness. A single, broken highlight
    // follows the edge; only the highest-pressure folds have an inner lip.
    float bolus=.125+arrival*(.533+.079*air+accent*(.183*pressure+.335*push)+.365*first*thrust+.127*first-.065*relax);
    float width=.095+.028*drawIn+.068*stress;
    float wall=falloff(d-.013,width);
    float seam=falloff(d,.008+aa);
    float split=falloff(d+.063+.127*fold.x+.031*rib.w,.006+aa);
    float flank=smoothstep(.7,1.,side);
    float strength=bolus*(.12+1.18*breakage)*(.66+.56*stress)
      *(1.-flank*(.445+.21*air));
    float gather=.83+.151*dir.y+.094*first;
    // A dark fold defines the back of the translucent wall. Its edge
    // catches the light only at the two ends of a traveling compression.
    float ridge=d-.077-.076*fold.z-.019*rib.b;
    float occlusion=falloff(ridge,.021+aa);
    float rimLight=falloff(ridge-.032,.005+aa)*smoothstep(.28,.85,stress);
    strength*=1.-.4*occlusion;
    float edge=wall*(.61+.83*lace)+.204*falloff(d,.267);
    // A reflected band of colour on the inner face keeps the mass
    // visible when the core highlight recedes behind the print.
    float inner=falloff(d+.087+.174*fold.x,.054+.034*stress);
    col+=resin*strength*(edge+.53*inner*sat(.61+.7*rib.z+.54*fold.g));
    col+=solar*strength*((1.75*seam+1.14*split*stress*(.73+.27*push)+.53*rimLight)*lace
      +falloff(d,.051)*lace*lace*.93)*gather;
    // Quiet core. Shafts are occluded on the outer side of the wall.
    vec2 path=vec2(9.6*(dir.x-.67*dir.y+.14*tissue.z+.2*drift.g),depth*2.93-.94*carry-.34*extension);
    vec4 frond=sampleField(path+.69*mass.xz);
    vec4 fibers=sampleField(path*vec2(2.64,1.61)+.73*frond.ba+.51*mass.yw);
    float filament=sat(.49+.68*frond.g+.33*fibers.r+.69*drift.w+.48*mass.r);
    float slant=sat(.39-.77*dir.x*dir.y+.91*drift.y);
    float ray=smoothstep(.21,.87,depth)*(.28+.72*slant)*(1.-.25*flank)*(1.-smoothstep(-.18,.115,d));
    vec3 beams=mix(vec3(.073,.55,.382),vec3(1.02,.79,.34),sat(.38+.71*tissue.w+.54*drift.b+.13*dir.y));
    float rayForce=ray*arrival*(.273+accent*(.136*pressure+.307*push+.23*send)+.48*first*swelling+.07*air);
    col+=beams*rayForce*filament*filament*(.54+.41*wall+.35*haze);
    col+=aurora*pow(sat(filament+.37*tissue.z),3.)*(1.-porosity)*(.17+.22*send)*smoothstep(.15,.8,depth);
    col+=vec3(.38,.67,.42)*rayForce*pow(filament,5.)*(.18+.24*push);
    float lum=dot(col,vec3(.21,.68,.11));
    col=mix(col,lum*vec3(1.,1.,.93),.61*smoothstep(.38,1.43,lum));
    return col*(.37+.63*smoothstep(.005,.147,uv.y))*(1.-.45*smoothstep(.893,1.,uv.y));
  }
`+je+Te}const qe=Se(),Ae=`  // Rotated octaves with gently advected low frequencies. The illuminated
  // face of the haze is smooth even when the fissures reach their peak.
  vec4 gladeMist(vec2 p){
    mat2 turn=mat2(1.74,1.31,-1.31,1.74);
    vec4 n=dTap(p);
    p=turn*p+.67*n.ba;
    vec4 f=dTap(p);
    return .53*n+.301*f+.169*dTap(turn*p+.48*f.xy);
  }
`,Ce=`  vec3 woodland(vec2 p,Cast c,float source,float sun){
    float t=c.t,k=c.s;
    vec2 q=p-vec2(source*uAspect,1.031);
    vec2 draught=vec2(.009*sin(5.*p.y+t*.43),.013*t);
    vec2 uv=p+draught;
    vec4 air=gladeMist(uv*vec2(6.,4.5)+k);
    vec4 bough=gladeMist(p*vec2(13.,7.)+.23*air.zw+vec2(k,.084*t));
    float depth=dLobe((p.y-.937)*3.66);
    float v=q.x/(.139-q.y)+.237;
    float a=dTap(vec2(7.3*v+.071*t,.113*t+k)).y;
    float b=dTap(vec2(15.7*v-.081*t,k+.067*t)).x;
    float slit=dLobe(v*1.35)*(.18+.72*a*a+.39*b*b);
    float rays=slit*(.19+.73*air.g+.11*bough.y);
    float glow=dSpot(q*vec2(7.4,5.8));
    float haze=.47*air.z+.53*bough.r;
    vec3 col=mix(vec3(.002,.008,.012),vec3(.032,.124,.084),haze*haze*1.47);
    col+=vec3(.009,.055,.045)*depth*air.r;
    col+=vec3(.17,.379,.063)*sun*sun*depth*haze*haze;
    col+=mix(vec3(.38,.74,.228),tipLight,.48)*sun*(.19+.48*depth)*rays;
    col+=tipLight*sun*glow*(.31+.91*air.r);
    // Veiled canopy light is behind the airborne dust. Dappled shadow
    // and soft falloff keep a bright shaft from filling with opaque discs.
    float veil=fireDust(uv+k,9.4,.71*t,.153)+.68*fireDust(uv*1.49+1.,11.7,t,.122);
    float scatter=.31+.64*bough.g+.16*air.r;
    col+=mix(newLeaf,tipLight,air.b)*veil*scatter*(.16+.63*sun)*(.35+.57*depth);
    return col;
  }
`,Me=`  vec3 forestMotes(vec2 p,Cast c,float energy){
    vec2 air=p+vec2(.013*sin(5.*p.y+.76*c.t),-.037*c.t);
    float dust=fireDust(air+c.s,35.,c.t,.092);
    vec3 col=tipLight*dust*(.36+.59*energy);
    if(c.full>.5){
      vec2 far=p+vec2(-.021*c.t,.012*c.t+.009*sin(c.t*.78+5.*p.x));
      col+=pollen*fireDust(far,18.3,c.t,.092)*(.31+.59*energy);
      if(c.high>.5)col+=newLeaf*fireDust(air+4.8,9.7,c.t,.157)*(.11+.17*energy);
    }
    return col;
  }
`,$e=se+Ae+Ce+Me,Be=ie+ce,De=`  // Keep the cruising speed of the original clock but spread the
  // acceleration over the rise of the column.
  float thermalClock(float t){return .70*liftClock(.68*t)+.059*t;}
  void liftedLeaves(inout vec3 col,vec2 p,Cast c,float lift,float gust){
    float t=c.t,w=uAspect;
    // The two travel distances are shared by all the leaves. Interpolate
    // them per blade instead of evaluating an exponential per leaf.
    float delay=min(.20,t);
    float trailing=thermalClock(t-delay)+.113264*delay;
    for(int i=0;i<13;i++){
      float j=float(i);
      if(j>=3.+5.*c.full+5.*c.high)break;
      float k=fract(.61803*j+.74*uSeed);
      // Broader vanes lag the pressure front and gain speed more slowly.
      // Both clocks progress at the same rate once the gust has passed.
      float size=fract(j*.32+.67);
      float mass=.67*size+.33*(1.-k);
      float carried=mix(lift,trailing,.105+.714*mass);
      // Bounded slip avoids progressively bunching the leaves in long holds.
      float slip=3.2*carried+3.97*j;
      float v=1.+.08*cos(slip);
      float y=fract(.159+.38197*j+carried+.025*sin(slip))*1.29-.138;
      float dy=p.y-y;
      if(abs(dy)>.126)continue;
      float layer=i%2==0?.0:1.;
      float key=c.s+.31*sin(j*8.);
      vec2 path=airPath(y,carried,key,layer);
      vec2 previous=airPath(y-.023*v*1.29,carried-.023,key,layer);
      float roll=1.7*j+(.48+.39*k)*t+carried*(1.48-.68*mass)+.31*sin(.72*t+key);
      float wobble=.048*sin(roll*.84+key);
      vec2 d=vec2(p.x-w*(path.x+wobble),dy);
      float near=.17+.82*path.y;
      float len=(.061+.053*size)*(.64+.57*near);
      if(dot(d,d)>.47*len*len)continue;
      vec2 flow=normalize(vec2((path.x-previous.x)*w,.02967*v));
      float pitch=.47*sin(roll*.82)+.33*cos(3.8*y+j);
      vec2 axis=vec2(flow.x*cos(pitch)-flow.y*sin(pitch),flow.y*cos(pitch)+flow.x*sin(pitch));
      float light=.37+.52*near+.27*gust;
      float flex=sin(1.26*roll+.47*j);
      flyingLeaf(col,d,axis,len,2.31+j*4.17,roll,flex,light,(.59+.41*near)*smoothstep(.0,.36,t),pollen,newLeaf,tipLight);
    }
  }
`,Re=`
  float loftPollen(vec2 cell,float t,float streak){
    vec4 n=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 q=fract(cell)-.5-.47*(n.xy-.5);
    float r=dot(q,q);
    float core=dot(q*vec2(1.,1.-streak),q)/(.0018+.0035*n.b);
    float light=.59+.37*sin(6.28*n.g+t*(.68+.82*n.r));
    return smoothstep(.60,.97,n.w)*light*dFall(.030,.068,r)*
      (1.05*exp2(-core)+.18*exp2(-43.*r));
  }
  float loftBokeh(vec2 cell,float t){
    vec4 n=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 q=fract(cell)-.5-.38*(n.xy-.5);
    float blur=dot(q,q)/(.016+.046*n.z);
    float flicker=.58+.38*sin(21.*n.y+t*(.43+.59*n.r));
    return smoothstep(.54,.98,n.w)*flicker*dFall(.16,1.5,blur);
  }
`,Pe=`  vec3 thermal(vec2 p,Cast c){
    float t=c.t,w=uAspect;
    float lift=thermalClock(t);
    float y=p.y;
    float gust=c.first+.42*c.tail+.41*c.next;
    float air=.5+.5*sin(c.s+.916*t);
    float wake=dLobe((y-lift*1.96+.048)*5.1);
    float sky=.406+.17*sin(c.s+.43*t);
    vec3 col=clearing(p,c,sky,.39+.19*c.full+.49*gust,.36)*vec3(.37,.83,.98);
    vec2 v=vec2(p.x+.056*sin(4.89*y-1.26*lift+c.s),y-lift);
    vec4 mist=inkCloud(v*vec2(9.,5.2));
    col+=vec3(.042,.301,.29)*mist.w*mist.x*(.69+.44*gust);
    // Fans of translucent entrained air. Veins fade into billows
    // towards their outer edges and are lit from the canopy opening.
    for(int i=0;i<2;i++){
      if(i==1&&c.full<.5)break;
      float j=float(i);
      vec2 path=airPath(y,lift,c.s,j);
      float width=.067+.042*path.y+.021*gust;
      float dx=(p.x-path.x*w)/width;
      vec2 uv=vec2(dx*1.51+c.s+5.*j,(y-lift)*5.1);
      vec4 n=dTap(uv);
      vec4 f=dTap(uv*vec2(3.51,2.11)+n.zy);
      float warp=dx+.77*(n.r-.5)+.31*(f.w-.5);
      float arc=dLobe(warp*1.22);
      float plume=dLobe((warp+.33)*2.18)*n.g;
      float cuts=dTap(vec2(warp*16.,(y-lift)*6.+j)).x;
      float rib=dLobe((warp-.17)*7.1)*cuts*cuts;
      float fold=.18+.43*path.y+.19*air+.44*gust;
      float opacity=fold*(.32+.68*mist.x)*(.27+.92*f.y);
      vec3 sun=mix(vec3(.049,.49,.296),vec3(.76,1.,.43),path.y);
      col+=sun*arc*(.14+.86*plume+.23*f.x)*opacity;
      col+=mix(jade,tipLight,n.z)*opacity*(rib+.35*plume+.17*cuts*arc);
      // The moving folds catch the sun. Keep the seed spacing independent
      // of changing plume width so the motes never scale up with a gust.
      vec2 trail=vec2(p.x-.77*path.x*w,y-lift*(1.+.084*j));
      float grains=loftPollen(trail*vec2(31.,26.)+j*5.,t,.43+.23*gust);
      float glitter=(.44+.43*gust+.16*c.high)*(.36+.81*f.x);
      col+=mix(pollen,tipLight,.56+.39*path.y)*grains*arc*glitter;
      if(c.high>.5){
        float fine=dLobe((warp+.57)*12.)*f.w*cuts;
        col+=tipLight*opacity*(.63*fine+.35*loftBokeh((v+vec2(j,.0))*16.,t)*arc);
      }
    }
    col+=tipLight*wake*dLobe((p.x-w*sky)*7.)*gust*mist.g*.49;
    // Softer, slower eddies stay behind the large leaves. Specks light up
    // in clusters under the canopy and when the pressure front reaches them.
    vec2 eddy=p+vec2(.016*sin(5.*y+.58*t),-.034*t-.13*lift);
    float pocket=(.12+.84*mist.y*mist.y+.51*wake*gust);
    col+=tipLight*loftPollen((eddy+c.s)*34.,t,.14)*pocket*(.32+.32*gust);
    if(c.full>.5){
      vec2 drift=p+vec2(-.017*t,.014*sin(.73*t+6.*p.x)-.026*t);
      col+=pollen*loftPollen(drift*18.,t,.21)*(.24+.58*pocket+.13*gust);
      if(c.high>.5)col+=newLeaf*loftBokeh(eddy*6.7,t)*.186;
    }
    liftedLeaves(col,p,c,lift,gust);
    return col;
  }
`,Ee=`
`+Be+Re+De+Pe;function b(e,a){if(!e)return a;if(e.length!==3||!e.every(Number.isFinite))throw new TypeError("Expected finite RGB triple");return"vec3("+e.map(d=>d.toFixed(7)).join(",")+")"}function Oe(e={}){return`
  const vec3 pollen=${b(e.pollen,"vec3(1.08,.758,.186)")};
  const vec3 newLeaf=${b(e.newLeaf,"vec3(.559,.867,.115)")};
  const vec3 tipLight=${b(e.tipLight,"vec3(1.09,1.047,.635)")};
  const vec3 jade=${b(e.jade,"vec3(.038,.416,.209)")};
`}const We=`  // Local coordinates follow the midrib. One side folds into shade as
  // the other transmits the sun. Keep vein spacing in leaf coordinates.
  void blade(inout vec3 col,vec2 p,vec2 root,vec2 tip,float bend,float width,float key,float turn,float sap){
    vec2 axis=tip-root;
    float len=length(axis);
    if(len<.008 || width<.0004)return;
    vec2 v=axis/len;
    vec2 d=p-root;
    float f=dot(d,v)/len;
    if(f<.0||f>1.)return;
    float a=4.*f*(1.-f);
    float arch=bend*a*(.62+.78*f)+.112*width*a*sin(key+5.74*f);
    float h=dot(d,vec2(-v.y,v.x))-arch;
    if(abs(h)>width*1.36)return;
    float fold=sin(key+2.43*f+.76*turn);
    float w=width*(.42*sqrt(a)+.58*a)*(.83+.392*(1.-f))*(1.+.11*fold);
    float ratio=h/max(.0003,w);
    float r=abs(ratio);
    if(r>1.36)return;
    float signH=smoothstep(-.08,.08,ratio);
    float vein=f-.112*r-.039*r*r+.012*sin(9.*f+key)+signH*.042;
    vec4 pulp=dTap(vec2(vein*11.+key,ratio*3.4+key));
    vec4 grain=dTap(vec2(vein*52.+.63*pulp.y,ratio*23.+key));
    float margin=r-.10*fold*ratio-.057*(pulp.g-.5)-.044*(grain.g-.5);
    float mask=dFall(.90,1.024,margin)*smoothstep(.0,.044,f)*dFall(.969,1.,f);
    float rib=dSoft(h*1040.)*(1.-.68*f);
    float veinlets=dLobe(sin(vein*32.+.51*pulp.r)*4.2)*dFall(.38,1.,r);
    float edge=dLobe((margin-.852)*11.);
    float spec=dLobe((ratio-.53*fold-.55*turn)*5.3);
    float sun=.14+.38*f+.26*signH+.18*fold+.18*turn+.29*pulp.z;
    sun+=.084*sin(13.4*vein+key)*(.28+.72*r);
    vec3 skin=mix(vec3(.009,.058,.046),vec3(.088,.421,.082),sat(sun*.77));
    skin=mix(skin,newLeaf,smoothstep(.65,1.61,sun)*.76);
    skin*=.48+.31*pulp.g+.22*grain.y+.23*sun;
    skin+=jade*(.14+.23*turn)*spec;
    skin+=mix(tipLight,newLeaf,.48)*(rib*.22+veinlets*.086+edge*.179)*(.64+.59*sun);
    float live=dLobe((f-sap)*5.6);
    skin+=pollen*live*(.16+.49*rib+.22*veinlets+.27*edge);
    col=mix(col,skin,mask)+newLeaf*.06*live*mask;
  }

`,He=`  // Soft discs separated in depth. Each has its own pace and focus.
  float glints(vec2 p,float zoom,float t){
    vec2 q=p*zoom;
    vec4 n=texture2D(uNoise,(floor(q)+.5)/256.);
    // The old halo was still visibly lit when the next seed took over.
    // Reserve more space for the softer discs without regularising small ones.
    vec2 h=fract(q)-.5-(.54-.106*n.z)*(n.xy-.5);
    float fog=dot(h,h)/(.009+.037*n.z);
    float light=.57+.41*sin(t*(.41+.68*n.r)+28.*n.g);
    return smoothstep(.54,.986,n.w)*light*dFall(.86,1.72,fog)
         *(.66*dFall(.39,1.27,fog)+.34*dLobe(fog*.63));
  }
  // Same pulse and seed channels as suspended sediment, with a compact
  // radial envelope for the airborne layer. sqrt(.055) < .5 - .52 / 2.
  float leafMote(vec2 cell,float t,float radius){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    vec2 h=fract(cell)-.5-.52*(r.xy-.5);
    float d=dot(h,h);
    float e=d/(radius*radius*(.20+r.w));
    float pulse=.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w;
    return smoothstep(.62,.98,r.z)*pulse*dFall(.025,.055,d)
         *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`,Ie=`  // A gap in the high leaves lights both the air and the patch below.
  // The sharp shafts are radial in source space rather than sliding over it.
  vec3 clearing(vec2 p,Cast c,float source,float aperture,float heat){
    float t=c.t;
    vec2 sun=vec2(source*uAspect,1.043);
    vec2 q=p-sun;
    float front=1.043-p.y;
    float angle=q.x/(.071+front);
    float axis=(.48-source)*uAspect;
    float depth=dLobe((p.y-.93)*3.39);
    float fan=dLobe((angle-axis)*2.97);
    vec2 flow=vec2(.016*t+.011*sin(3.*p.y+.72*t),-.021*t);
    vec4 vapor=inkCloud((p+flow)*vec2(6.,9.)+c.s);
    vec4 salt=dTap(vec2(6.7*angle+.143*sin(.68*t+c.s),c.s+.135*t));
    vec4 slit=dTap(vec2(21.*angle+salt.z,.16*t+c.s));
    float beam=fan*(.18+.77*salt.y*salt.r+.53*slit.b*slit.b);
    vec2 leaves=p+vec2(.009*sin(6.37*p.y+.71*t),.006*sin(7.8*p.x+.69*t));
    vec4 canopy=inkCloud((leaves+vec2(.09*c.s,.0))*vec2(12.2,16.3));
    float shelter=smoothstep(.335,.729,.71*canopy.g+.29*vapor.w);
    float clumps=glints(leaves+c.s,8.3,t)+.6*glints(leaves+3.54,14.,t);
    float gap=dSpot(q*vec2(8.,6.));
    float shade=.22+.67*depth+.49*aperture;
    vec3 moss=vec3(.004,.022,.031)+vec3(.026,.21,.132)*vapor.x*vapor.g;
    moss+=mix(jade,newLeaf,.31+.34*heat)*(.23*vapor.r*vapor.g+clumps*.37)*shade;
    moss+=mix(jade,newLeaf,.12+.63*heat)*shelter*shade*(.13+.49*depth)*canopy.r;
    vec3 light=mix(vec3(.49,.989,.527),tipLight,heat);
    float openings=(.64+.36*shelter)*(.82+.28*slit.x);
    moss+=light*aperture*(beam*(.135+.32*depth+.21*vapor.g)+gap*(.61+.44*salt.w))*openings;
    moss+=pollen*aperture*gap*heat*.254;
    moss+=tipLight*aperture*glints(leaves*1.81+4.,12.,t)*shelter*depth*.76;
    return moss;
  }
`,Ne=`  vec3 spores(vec2 p,Cast c,float strength){
    float t=c.t;
    vec2 air=p+vec2(.014*sin(5.*p.y+.52*t),-.038*t);
    float flecks=leafMote((air+c.s)*33.,t,.116);
    vec3 col=tipLight*flecks*(.22+.49*strength);
    if(c.full>.5){
      vec2 slow=p+vec2(-.021*t,.013*t+.014*sin(t*.78+7.*p.x));
      col+=pollen*leafMote(slow*19.,t,.108)*(.29+.7*strength);
      if(c.high>.5)col+=newLeaf*glints(air*.91,6.7,t)*.182;
    }
    return col;
  }
`,Ge=We+He+Ie+Ne,Ue=Oe()+Ge,Xe=`
  // Each firefly follows a drifting orbit, lighting the air before its
  // abdomen reaches full incandescence. The wake lies behind its tangent.
  vec3 fireflies(vec2 p,Cast c,float outflow){
    float t=c.t,w=uAspect;
    vec3 col=vec3(.0);
    for(int i=0;i<19;i++){
      float j=float(i);
      if(j>=4.+7.*c.full+8.*c.high)break;
      float k=fract(j*.618+.11*uSeed);
      float f=fract(.31+4.83*k);
      float side=i%2==0?1.:-1.;
      float theta=t*(.53+.68*f)+j*2.07+c.s;
      float stepUp=smoothstep(.0,1.,outflow-.32*k);
      float height=.72+.234*f+.086*sin(theta*.72);
      if(i%3==0)height=.133+.105*sin(theta*.89)+.23*f;
      // Outer orbits have less room to bank. A fixed kick used to
      // eject the same group off screen and bring it back in unison.
      float target=.5+side*(.16+.205*k)+.10*sin(theta+.3);
      float swing=side*(.27-.34*abs(target-.5))*sin(3.14159*stepUp);
      vec2 point=vec2(w*(mix(.5,target,stepUp)+swing),mix(.134,height,stepUp));
      vec2 d=p-point;
      float r=dot(d,d);
      if(r>.017)continue;
      float far=.44+.57*k;
      float flare=.16+.84*dLobe((sin(1.49*theta)-.64)*2.1);
      float hot=.36+.93*flare;
      float glow=dFall(.008,.017,r)*far*hot*stepUp;
      vec3 tint=mix(newLeaf,pollen,.36+.62*f);
      float halo=dSpot(d*(29.-12.*k));
      float bulb=dSpot(d*(253.-141.*k));
      float eye=dSpot(d*(528.-208.*k));
      col+=glow*(tipLight*eye*1.79+tint*(.24*halo+.91*bulb));
      float rise=i%3==0?.89*theta:.72*theta;
      vec2 dir=vec2(cos(theta+.3),cos(rise));
      col+=tint*dSpot((d+.007*dir)*139.)*.23*glow;
    }
    return col;
  }
`,Ve=`  // One weight-bearing rib for both the folded lamina and the droplets.
  // A short pressure wave leaves the contact point, then damps at the tip.
  float cradle(float x,float t,float tilt,float at,float age){
    float arm=x-.46, reach=abs(x-at);
    float h=.087+.25*arm*arm+tilt*arm+.013*sin(5.4*x+.91*t);
    float tip=smoothstep(.57,1.,x);
    h+=tip*(.019+.013*sin(1.41*t-4.8*x));
    float lag=max(0.,age-.54*reach);
    float roll=sin(12.7*lag)*exp(-5.3*lag);
    return h-.047*roll*(.44+.56*dLobe(reach*5.))-.007*smoothstep(-.02,.12,age)*dLobe(reach*8.);
  }
`,Ke=`  void moonLeaf(inout vec3 col,vec2 p,float x,float t,float bend,float centre,
                float event,float charge){
    float h=cradle(x,t,bend,centre,event);
    float radius=abs(x-centre);
    float u=(x+.079)/1.068;
    if(u>=1.||p.y<.001)return;
    float wave=sin(9.7*x-.82*t);
    float width=.066*sqrt(4.*u*(1.-u))*(1.23-.41*u)*(.96+.09*wave)*dFall(.72,1.12,u);
    float v=(p.y-h)/max(.0001,width);
    if(abs(v)>1.42)return;
    float bank=smoothstep(-.045,.065,v);
    v*=mix(.92+.15*sin(4.1*u+t),1.24-.16*wave,bank);
    float r=abs(v);
    // Unequal, curved secondaries dying out in a web of finer veins.
    float channel=u-(.106+.036*bank)*r-.086*r*r+.05*bank;
    float leaf=9.1*channel+.24*sin(11.*channel)+.15*sin(23.*channel);
    vec4 fleck=dTap(vec2(3.2*leaf,4.6*v));
    vec4 skin=dTap(vec2(10.3*leaf,20.2*v)+.63*fleck.xy);
    float vein=abs(sin(3.14159*(leaf+.087*(fleck.r-.5))));
    float branch=dLobe(vein*6.7)*dFall(.31,.99,r);
    float lace=dLobe(sin(31.*v+leaf*3.8+.91*skin.x)*4.3);
    float spine=dLobe(v*(17.+24.*u));
    float fold=sin(leaf*6.28+.32)*(.071+.046*r);
    float rim=r+.053*(skin.x-.5)+.096*(fleck.g-.5)+.043*sin(6.28*leaf)+.017*sin(163.*u);
    float side=.13+.7*bank+.09*wave+fold+.21*fleck.b;
    float glaze=dLobe((v-.59+.23*wave+.13*fold)*6.)*fleck.g;
    vec3 green=mix(vec3(.004,.049,.037),vec3(.045,.329,.105),sat(side));
    green=mix(green,newLeaf,.44*sat(.54*side+.43*rim-.36+.2*wave));
    green*=.42+.36*fleck.g+.27*skin.y+.17*side;
    float drift=dLobe((radius-.67*event)*16.)*dFall(.47,1.,event);
    float sun=.12+.49*drift+.64*dLobe((x-centre)*6.4)*charge;
    green+=mix(jade,tipLight,.45)*(.36*glaze+.17*lace*branch)*(.29+.86*sun);
    green+=mix(newLeaf,tipLight,.4)*(.5*spine+.32*branch+.028*lace)*(.18+.72*sun+.15*bank);
    green+=newLeaf*(.13+.63*sun)*dLobe((rim-.94)*33.)*(.44+.65*fleck.r);
    green+=mix(jade,newLeaf,.77)*sun*(.16+.52*bank+.19*fleck.x+.21*skin.g);
    // Refracted crescent, with a soft shadow under the water footprint.
    vec2 q=vec2((x-centre)*6.9,v*1.61);
    float wet=smoothstep(-.09,.04,event);
    green*=1.-.69*wet*dSpot(q*vec2(1.72,1.3));
    green+=tipLight*wet*charge*(.21+.69*skin.r)*dLobe((length(q+vec2(.0,.17))-.5)*8.)*dLobe((v+.33)*4.);
    col=mix(col,green,dFall(.956,1.022,rim)*dFall(.987,1.,u));
  }
`,Qe=`  // In the lens the treeline is inverted, the contact arc concentrates
  // the opening above it, and the two reflections curve with the surface.
  void dew(inout vec3 col,vec2 p,vec2 centre,float radius,float rock,float feed,float key){
    vec2 q=(p-centre)/max(.0003,radius);
    if(dot(q,q)>2.6||radius<.0006)return;
    q*=vec2(1.-rock,1.+rock);
    q.x*=1.+.081*q.y;
    float r=dot(q,q);
    float z=sqrt(max(.0,1.-r));
    vec2 uv=-q*(.57+.29*z);
    vec4 s=inkCloud(uv*vec2(4.,5.)+key);
    vec4 f=dTap(uv*vec2(12.,5.)+s.rg);
    float cut=uv.y-.049+.41*(s.g-.5)+.08*f.y;
    vec3 sky=mix(vec3(.023,.219,.162),vec3(.14,.609,.299),s.z);
    sky=mix(sky*.36,sky,smoothstep(-.12,.43,cut));
    sky+=newLeaf*smoothstep(.017,.56,cut)*(.41+.73*f.g);
    float edge=dLobe((r-.884)*15.1);
    float caustic=dLobe((r-.58)*8.)*dSpot((q+vec2(.03,.68))*vec2(1.63,3.69));
    vec2 a=q+vec2(.29,-.51);
    vec2 b=q-vec2(.41,.46);
    float gleam=dSpot(vec2(a.x*3.8,(a.y-.49*a.x+.74*a.x*a.x)*9.6));
    gleam+=.66*dSpot(vec2(b.x*11.,(b.y+.59*b.x)*5.4));
    gleam+=.83*dSpot((q+vec2(.54,-.26))*17.);
    sky+=vec3(.69,.95,1.)*(gleam*2.5+.69*edge*(.31+.79*abs(q.y)));
    sky+=tipLight*caustic*2.1+pollen*dSpot((uv-vec2(.19,.34))*4.25)*feed;
    col=mix(col,sky,dFall(.88,1.01,r));
    col+=tipLight*dSpot((q+vec2(.28,-.47))*2.31)*.18*feed;
  }
`,_e=`  vec3 bower(vec2 p,Cast c){
    float t=c.t,w=uAspect,x=p.x/w;
    bool attached=uB==3.;
    float outflow=(c.lapse+.31)*1.03;
    float impact=envelope(c.lapse,.24,.57);
    float charge=.63+.39*impact+.51*c.next+.19*sin(t*1.58+c.s);
    float sway=sin(1.12*t+c.s);
    float bend=.044*sway-.016*impact;
    float centre=(attached?.295:.51)+.119*sin(1.12*t+c.s+2.28)-.057*impact;
    float dark=.28+.14*c.full+.19*c.high;
    vec3 col=clearing(p,c,.49+.13*sway,dark,.12)*vec3(.19,.46,.68);
    col+=vec3(.003,.017,.046);
    if(p.y>.52){
      float y=1.-p.y;
      float dx=x-.5;
      float h=.058+.31*dx*dx+.018*sin(t*.68+c.s+x*7.);
      vec4 air=inkCloud(p*vec2(9.,21.)+vec2(.059*t,c.s));
      float veil=dLobe((y-h+.049*(air.g-.5))*13.);
      col+=mix(jade,newLeaf,air.x)*veil*air.y*(.073+.41*charge);
      col+=pollen*glints(p+vec2(.017*sin(t*.56),-.012*t),12.,t)*.49*veil;
    }
    if(p.y<.53){
      float base=cradle(centre,t,bend,centre,c.lapse);
      float radius=(.031+.014*c.full+.009*c.high)*smoothstep(.0,.41,t);
      float squash=.191*envelope(c.lapse-.058,.078,.16)-.083*envelope(c.lapse-.24,.14,.29)+.023*sin(2.6*t+c.s);
      float fall=sat(1.+c.lapse/.66);
      float y=base+radius*.98/(1.-squash)+(.149+.034*c.high)*(1.-fall*fall);
      vec2 drop=vec2(centre*w,y);
      float contact=dSpot((p-vec2(centre*w,base+.004))*vec2(9.,19.));
      col+=jade*contact*charge;
      if(c.full>.5){
        // A darker leaf underneath, with only its turned tip in focus.
        vec3 shade=col;
        blade(shade,p,vec2(w+.034,-.026),vec2(.49*w,.018+.008*sway),-.027,.036,c.s,.39*sway,.39);
        blade(shade,p,vec2(-.018,-.034),vec2(.26*w,.051-.007*sway),.017,.026,c.s+1.,.35*sway,.8);
        col+=(shade-col)*vec3(.25,.43,.47);
      }
      moonLeaf(col,p,x,t,bend,centre,c.lapse,charge);
      if(c.high>.5){
        float u=.85+.031*sin(t*1.19);
        float v=.108+.031*sin(t*.98+c.s);
        dew(col,p,vec2(u*w,cradle(u,t,bend,centre,c.lapse)+.017),.017,.031,charge,c.s+1.);
        dew(col,p,vec2(v*w,cradle(v,t,bend,centre,c.lapse)+.012),.012,.02,charge,c.s-1.);
      }
      dew(col,p,drop,radius,squash,charge,c.s);
      if(c.high>.5&&c.lapse>.0&&c.lapse<.89){
        for(int i=0;i<7;i++){
          float j=float(i),a=c.lapse-.013*j;
          float hand=i%2==0?1.:-1.;
          float k=fract(.71*c.s+j*.618);
          float life=smoothstep(.0,.09,a)*dFall(.31,.74,a);
          vec2 hit=vec2(w*centre+hand*(.034+a*(.136+.158*k)),
                        base+.006+a*(.411+.32*k)-1.04*a*a);
          col+=tipLight*dSpot((p-hit)*(239.+151.*k))*life;
          col+=pollen*dSpot((p-hit)*71.)*life*.31;
        }
      }
      col+=pollen*contact*(.41*impact+.126*charge);
    }
    col+=fireflies(p,c,outflow);
    return col+spores(p,c,.24+.36*charge);
  }
`,Je=Xe+Ve+Ke+Qe+_e,Ye=`
  // Orthographic relief of one tree, from the root flare to the fork.
  // Retain the front surface coordinates for shading once per fragment.
  struct Heartwood {
    float depth; float cover; vec4 bark; float bud;
  };
  void limb(inout Heartwood tree,vec2 p,vec2 a,vec2 b,float start,float end,
            float bend,float hook,float front,float id,vec2 clock){
    vec2 axis=b-a;
    float inv=inversesqrt(max(dot(axis,axis),.00001));
    axis*=inv;
    vec2 n=vec2(-axis.y,axis.x);
    float s=dot(p-a,axis);
    float u=s*inv;
    if(u<-.17||u>1.13||(clock.y>.0&&u<.0))return;
    float v=clamp(u,.0,1.),mid=4.*v*(1.-v);
    float arch=mid*(bend+hook*(v-.47)+.003*sin(10.2*v+id));
    float h=dot(p-a,n)-arch;
    float r=mix(start,end,v)*(.94+.082*sin(12.*v+id)+.057*cos(27.*v-id));
    if(p.y>.53)r*=1.-.32*smoothstep(.32,.86,v);
    r*=smoothstep(-.17,.0,u)*dFall(1.,1.13,u);
    // Propagate along each fork, including low and downward-facing tips.
    // Leave the roots and the resting silhouette at their full radius.
    float age=clock.x-clock.y*v;
    if(age<.0)return;
    // A curved bud at the advancing end, then thickening behind it.
    float tip=max(.0,1.-age*32.);
    r*=sqrt(max(.0,1.-tip*tip))*(.52+.48*smoothstep(.01,.092,age));
    if(abs(h)>r+.002||r<.0002)return;
    float rel=h/r;
    float edge=r-abs(h);
    float z=sqrt(max(.0,r*r-h*h))+front+mid*.003;
    if(front>.0)z-=front*dFall(.0,.21*r,edge);
    // Recess the crotch into its parent so that the bark runs across
    // the joint. The thin side takes over as it leaves the larger limb.
    if(clock.y>.0)z-=r*.79*dFall(.0,.48,v);
    float tipFade=smoothstep(.0,.046,age);
    tree.cover=max(tree.cover,min(.002*tipFade-.001,edge));
    // Blend surface orientation across the graft but keep its silhouette.
    float blend=min(.013,r*.34);
    if(z>tree.depth-blend){
      // Light comes from the clearing. The opposite faces of a fork
      // cannot both catch a right-hand rim, nor can a root be lit from below.
      vec2 source=vec2(.056-p.x,1.04-p.y);
      float light=dot(n,source)*inversesqrt(dot(source,source)+.0002);
      float share=smoothstep(-blend,blend,z-tree.depth);
      tree.bark=mix(tree.bark,vec4(clamp(rel,-1.,1.),s,r,light),share);
      tree.bud=mix(tree.bud,1.-smoothstep(.021,.115,age),share);
      tree.depth=max(z,tree.depth);
    }
  }
`,Ze=`  // Tangential coordinates stay on the limb. Large plates establish the
  // cylindrical form, finer longitudinal fibres catch light on the raised lip.
  vec3 cambium(Heartwood a,vec2 p,float sap,float sky){
    float r=a.bark.z;
    float centre=.015*sin(9.7*p.y+.36)+.007*sin(p.y*24.+uSeed*32.31);
    float width=.072+.009*sin(15.7*p.y-.42)+dFall(.04,.266,p.y)*.026;
    float stem=clamp((p.x-centre)/width,-1.,1.);
    float graft=smoothstep(.108,.226,p.y)*dFall(.59,.716,p.y);
    float x=clamp(a.bark.x,-1.,1.);
    float z=sqrt(max(.0,1.-mix(x*x,stem*stem,graft)));
    float side=mix(x*a.bark.w,stem*.58,graft);
    float high=smoothstep(.51,.79,p.y);
    // Use one material frame where the flare, trunk and main fork meet.
    // A change in the nearest limb must not expose a new bark seed.
    float id=3.68;
    float detail=smoothstep(.005,.037,r);
    float buttress=dFall(.047,.258,p.y);
    float fork=smoothstep(.594,.958,p.y);
    // The grain bends more gently than the outer silhouette.
    float radial=p.x-(.74*centre+.003*sin(9.7*p.y+.36))*(1.-fork);
    float sideway=radial*inversesqrt(radial*radial+.0026);
    float travel=p.y-.33*radial*sideway*buttress+.21*fork*abs(radial);
    float tangent=radial/(1.+.96*fork+.64*buttress);
    vec2 s=vec2(tangent,travel);
    // A knot parts the grain instead of painting a disc on top of it.
    vec2 knot=(s-vec2(.013*sin(4.3*id),.182+.069*cos(3.2*id)))*vec2(71.,38.);
    float eye=dot(knot,knot);
    s.x+=.006*knot.x/(.53+eye);
    vec4 twist=dTap(s*vec2(24.,8.)+id);
    s.x+=.012*(twist.y-.5)+.0014*sin(35.*s.y+id);
    vec4 drift=dTap(s*vec2(68.,14.)+id*1.31);
    // Widen the flutes as the wood opens over the roots. The junctions
    // and cracks stay fixed to the trunk while only the sap travels.
    vec2 axis=vec2(s.x+.0048*(drift.b-.5),s.y);
    vec4 scales=dTap(axis*vec2(113.,28.)+.62*drift.xy+id);
    vec4 fibre=dTap(axis*vec2(319.,72.)+.64*scales.ba);
    vec4 chip=dTap(axis*vec2(626.,291.)+.51*fibre.gr+id);
    vec4 grain=dTap(axis*vec2(1131.,587.)+.63*chip.br);
    float pore=.43*chip.r+.29*fibre.y+.28*grain.g;
    float grit=(.94*chip.b+.62*grain.r-.78);
    float stripe=axis.x*49.+.76*drift.g+.61*twist.b+.23*scales.g+id;
    float course=stripe+.105*(fibre.z-.5)+.044*grit;
    float face=fract(course)-.5;
    float flank=abs(face);
    // Crust splits along the grain. Unequal shoulders and narrow
    // cross fractures interrupt the long axial channels.
    float age=.65*drift.r+.35*scales.z;
    float open=smoothstep(.14,.72,age);
    float cleft=.019+.053*open+.033*(fibre.x-.5);
    float bank=flank-cleft;
    float shade=sat(.59*z+.49*side+.125+.19*(twist.r-.5));
    float foot=dFall(.044,.245,p.y);
    float broad=.54+.46*open;
    float under=dLobe(flank*4.1)*broad;
    float cavity=dFall(-.012,.034,bank)*broad;
    float bevel=dLobe((bank-.043)*22.)*broad;
    float plane=axis.y*19.+scales.w*.37-.64*stripe+1.73*drift.w+.22*fibre.w+.071*grit;
    float end=fract(plane)-.5;
    float lift=smoothstep(.26,.67,scales.b+.24*(fibre.w-.5))*dFall(.26,.48,flank);
    float crossCut=dLobe(end*37.)*lift;
    float cap=dLobe((end+.047)*28.)*lift;
    float line=fract(course*2.39+.27*scales.y+.084*chip.b)-.5;
    float splinter=dLobe(line*13.)*smoothstep(.19,.66,scales.x);
    float fine=dLobe((.52*chip.y+.48*fibre.g-.48)*11.);
    float plate=sat(.22+.72*scales.x+.42*(fibre.x-.5)+.49*grit);
    float rim=dLobe((z-.39)*4.1)*sat(side+.22);
    float sun=.78+.33*sky+.06*high;
    float worn=sat(.65*plate+.31*drift.y+.12*grit);
    vec3 wood=mix(vec3(.108,.051,.027),vec3(.438,.265,.139),worn);
    float light=.17+.95*shade*shade+.16*plate;
    light*=1.-.45*under-.27*splinter-.14*fine;
    light*=1.-.76*cavity;
    light*=1.-.78*crossCut;
    wood*=light*sun;
    // One edge catches the sky, its fellow drops into the crack.
    float lit=dFall(-.008,.008,face);
    float lip=bevel*lit*(.37+.63*plate);
    float tile=cap*(.35+.92*pore);
    wood+=vec3(.52,.344,.195)*(.15+.85*shade)*sun*(.93*lip+.62*tile)*detail;
    wood+=vec3(.14,.087,.042)*shade*detail*smoothstep(.58,.75,pore)*(1.-under);
    wood+=vec3(.013,.021,.019)*(1.29-.91*z);
    vec4 pad=gladeMist(p*vec2(21.,26.)+id+.59*twist.ba);
    float mat=.32*twist.b+.43*pad.b+.15*scales.a+.1*chip.z;
    float cover=smoothstep(.623,.761,mat+.12*foot-.103*side+.062*under+.114*grit)*detail;
    vec3 moss=mix(vec3(.014,.035,.013),vec3(.237,.349,.06),sat(.13+.31*shade+.34*plate+.29*grit-.31*under));
    wood=mix(wood,moss*(.36+.62*chip.y+.41*grain.y+.27*fine),cover*.88);
    // Small branches and buttresses have their own longitudinal grain.
    // Restore the dark return along a rounded root as it tucks behind its neighbour.
    float turned=max(high,foot)*(1.-smoothstep(.043,.08,r));
    vec2 fibreSpace=vec2(x*r,a.bark.y);
    vec4 flutes=dTap(fibreSpace*vec2(167.,39.)+.59*scales.xw);
    vec4 fibres=dTap(fibreSpace*vec2(564.,177.)+flutes.gb);
    float hew=flutes.r+.14*grit+.18*(fibres.y-.5)-.47;
    float gouge=dLobe(hew*10.);
    float band=(.64+.65*flutes.g-.38*gouge)*(.54+.66*z+.21*side);
    float block=smoothstep(.28,.64,side+.53*z)*(.28+.72*flutes.y);
    vec3 limbTone=mix(vec3(.055,.025,.012),vec3(.389,.23,.119),block)*band*sun;
    float knurl=.45+.76*fibres.b+.45*grain.r;
    float facet=dLobe((hew+.115)*21.)*(.35+.74*fibres.a);
    limbTone=limbTone*knurl+vec3(.54,.35,.187)*sun*facet*(.15+.85*block);
    wood=mix(wood,limbTone,turned*(.58+.35*(1.-detail)));
    wood*=1.-.66*turned*(1.-z);
    wood+=vec3(.761,.53,.211)*rim*(.16+.33*high)*(.31+.68*plate)*sky;
    wood+=vec3(.31,.194,.103)*turned*high*sat(.67*flutes.w+.55*chip.x-.41)*sat(.6+side)*sky;
    // Light leaks through the splits. Dry ridges keep their own values
    // even at peak emission. Cap the width of the inner thread on phones.
    float life=smoothstep(.27,.81,twist.w*.58+drift.x*.42);
    float thread=dLobe(face*(25.-6.*open));
    float seam=(.21+.93*life)*(.19+.81*open);
    float crack=(.77*thread+.16*cavity+.23*crossCut)*seam;
    crack*=.44+.88*smoothstep(.32,.67,.62*scales.r+.38*chip.b);
    crack=mix(crack,gouge*block*(.18+.47*fibres.b),turned);
    float veil=(.017+.093*under+.068*lip+.061*splinter+.034*worn)*(.48+life);
    wood+=vec3(1.12,.528,.075)*sap*(veil+crack);
    wood+=pollen*sap*(.99*crack+.128*tile*life)*smoothstep(.21,.86,scales.w);
    vec3 shoot=mix(vec3(.119,.224,.027),vec3(.774,.787,.14),shade);
    return mix(wood,shoot*(.16+.32*sun+.26*sap),a.bud*(.12+.31*shade));
  }
`,et=`  // Low, soft ground cover. Crown foliage is a separate attached mesh.
  void foliage(inout vec3 col,vec2 p,float scale,float seed,float level,float light,float t){
    vec2 uv=mat2(.83,.56,-.56,.83)*p*scale+seed;
    vec4 leaf=texture2D(uNoise,(floor(uv)+.5)/256.);
    vec2 d=fract(uv)-.5-.246*(leaf.xy-.5);
    float a=leaf.g*5.87+.39*sin(.91*t+31.*leaf.r);
    vec2 v=vec2(cos(a),sin(a));
    float x=dot(d,v)/(.21+.147*leaf.a);
    if(abs(x)>1.)return;
    float y=dot(d,vec2(-v.y,v.x))-.041*x*x+.036*x;
    float halfBlade=(.054+.128*leaf.r)*(1.-.21*x);
    float u=y/halfBlade;
    float r=abs(u)+x*x;
    float inner=smoothstep(-.16,.04,u);
    float shine=light*(.39+.68*leaf.z)*(.81+.21*sin(t*.853+seed+19.*leaf.b));
    vec3 blade=mix(vec3(.005,.021,.009),vec3(.347,.609,.044),sat(shine*shine));
    blade*=.46+.47*inner+.12*x;
    blade+=tipLight*shine*(.22*dLobe(y*72.)+.23*dLobe((r-.85)*8.));
    col=mix(col,blade,dFall(.66,1.,r)*level);
  }
`,tt=`  // Fine paired shoots open in the wake of the pulse. Their stems
  // follow the soil line, then only the flexible tips catch the breeze.
  void saplings(inout vec3 col,vec2 p,Cast c,float sun){
    float w=uAspect,s=c.s;
    for(int i=0;i<7;i++){
      float j=float(i),k=fract(.735*j+.14*s);
      float u=.063+.141*j+.037*sin(8.7*j+s);
      float dx=p.x-u*w;
      if(abs(dx)>.115)continue;
      float age=c.t-.63-.57*abs(u-.48)-.29*k;
      float grow=smoothstep(.0,.52,age);
      if(grow<=.01)continue;
      vec2 base=vec2(u*w,.058+.119*(u-.5)*(u-.5)-.022*k);
      float wind=.009*sin(1.79*c.t+u*9.)+.006*sin(s+.87*c.t-j);
      float tilt=.072*(k-.41);
      float len=grow*(.058+.037*k);
      float open=smoothstep(.076,.61,age);
      float side=mod(j,2.)<.5?1.:-1.;
      for(int z=0;z<3;z++){
        float f=float(z);
        vec2 tip=base+vec2(wind+tilt+(.033-.034*f)*open,len*(.68+.31*sin(j+f)+.26*(1.-abs(f-1.))))*grow;
        float glint=dLobe((c.cycle-.36*u-.113*f)*4.7)*c.rest;
        vec3 fresh=col;
        blade(fresh,p,base,tip,.011*(1.-f)+.005*side,.013*grow*(.82+.39*k),2.2*j+1.6*f,.51*sin(c.t*1.17+j),1.79*age-.12);
        col+=(fresh-col)*(.39+.18*k+.13*sun+.19*glint);
      }
    }
  }
`,at=`  vec3 rootWake(vec2 p,Cast c){
    float w=uAspect,t=c.t,s=c.s;
    vec2 q=p-vec2(w*.5,.0);
    float x=q.x/w,y=p.y;
    float root=dFall(.08,.34,y);
    float start=t-.11;
    float pulse=smoothstep(.0,.24,start)*dFall(1.33,2.36,start);
    float growth=smoothstep(.0,.955,start);
    float crown=smoothstep(.57,1.43,t);
    float signal=.0;
    float reach=.73*y+.28*abs(x);
    float sap=dLobe((start-.28-reach)*4.7)+root*.77*envelope(t-1.2,.42,1.09);
    if(c.full>.5){
      float echo=dLobe((c.cycle-.89*reach)*4.2);
      signal=c.rest*envelope(c.cycle-.78,.71,1.29);
      sap+=c.rest*(.49+.56*c.high)*echo+root*signal*.4;
    }
    float bloom=envelope(t-1.23,.51,1.18)+signal*(.21+.51*c.high);
    float sway=.056*sin(.83*t+s)+.042*cos(1.14*t);
    float sky=.35+.17*c.full+.18*c.high+.82*bloom+sway;
    vec2 sun=vec2(.111*w,.966);
    vec2 light=q-sun;
    vec3 col=woodland(p,c,.611,.16+.34*crown+.31*bloom);
    vec2 drift=vec2(.004*sin(1.49*t+5.7*y+s),.007*cos(t*.78+7.*x));
    vec4 mist=gladeMist((p+drift)*vec2(8.,12.)+s);
    if(y>.65){
      float top=smoothstep(.67,.88,y);
      float angle=light.x/(.155+1.-y);
      vec4 rays=dTap(vec2(7.*angle+.31*sin(.58*t),.16*t+s));
      float shaft=dLobe((angle+.2)*1.63)*rays.g*rays.b;
      float haze=crown*(.4+.62*mist.b+.47*shaft)*sky;
      col+=vec3(.93,.871,.437)*haze*top*(.071+.48*dSpot(light*vec2(9.,6.)));
      col+=vec3(1.,.88,.56)*dSpot(light*29.)*sky*crown;
    }
    // Dark floor and reflected sun, before the silhouette is laid in.
    vec4 loam=gladeMist(q*vec2(13.,23.)+s);
    float bed=.049+.132*x*x+.034*(loam.y-.5);
    float soil=y-bed;
    float under=dLobe((soil-.029)*16.);
    float wake=dLobe((abs(x)-.93*start)*7.2)+.53*signal;
    col+=newLeaf*under*(.22+.83*wake)*(.41+.83*loam.x);
    col*=1.-.79*dLobe(x*3.7)*dLobe(soil*14.);
    // The silhouette comes out of the dark from below. The wood grain is stationary.
    Heartwood tree=arbor(q,c);
    if(tree.cover>-.002){
      vec3 bark=cambium(tree,q,sap*(.39+.37*c.full+.44*c.high),sky);
      float show=dFall(growth*1.41-.32,growth*1.41,y+.061*(mist.r-.5));
      col=mix(col,bark,smoothstep(-.001,.001,tree.cover)*show);
    }
    if(y>.669){
      vec2 branch=p+drift;
      vec4 leaf=gladeMist(branch*vec2(14.,16.)+.4*mist.wy+s);
      float cover=abs(light.x)*4.4+.43*(leaf.g-.5)+.33*(mist.y-.5)+.28*dLobe((1.-y)*17.);
      float bough=smoothstep(.68,.9,y)*crown;
      float hem=smoothstep(.16,.54,cover)*bough;
      float gold=dLobe((cover-.31)*4.64);
      vec3 canopy=mix(vec3(.001,.024,.009),vec3(.171,.392,.024),leaf.y*leaf.z*1.39);
      float nearLimb=smoothstep(.0,.008,tree.bark.z)*smoothstep(-.001,.001,tree.cover)*crown;
      hem*=1.-.89*nearLimb;
      // Break the crown's shadow at the scale of a small cluster of leaves.
      col*=1.-.47*nearLimb*smoothstep(.79,.964,y)*smoothstep(.34,.59,.57*leaf.g+.43*mist.z);
      col=mix(col,canopy,hem*.78);
      col+=gold*newLeaf*leaf.w*hem*sky*.84;
      col+=vec3(.984,.902,.538)*bough*dSpot(light*vec2(11.,8.))*.301*sky*(1.-.8*nearLimb);
      if(c.high>.5){
        // The same aperture lights the edges of the canopy and the dust.
        float a=(q.x-sun.x)/(.031+1.-y);
        float stripe=dTap(vec2(7.9*a+.49*sin(t*.66),.12*t+s)).r;
        vec3 ray=vec3(1.,.933,.557)*bough*(.31+.93*bloom+.22*sway);
        float fan=dLobe((a+.64)*1.49)*(stripe*stripe*1.09+.13)*(.21+.6*leaf.z);
        col+=ray*(fan+.14*dLobe((a+.12)*5.8))*(1.-.84*nearLimb);
        col+=tipLight*bough*dSpot(light*vec2(22.,24.))*(.49+1.43*bloom)*(1.-.84*nearLimb);
      }
      col+=tipLight*fireDust(branch+vec2(.0,-t*.046),25.,t,.097)*(.33+1.73*bloom)*bough;
    }
    if(y<.26){
      vec4 moss=gladeMist(q*vec2(59.,84.)+.81*loam.xw);
      float bank=soil-.031*loam.r-.018*smoothstep(.22,.49,abs(x))-.034*(moss.w-.47)-.017*(moss.g-.5);
      float sunfleck=sat(.41*moss.z+.54*loam.w+.19*moss.r);
      vec3 soilColor=mix(vec3(.003,.015,.011),vec3(.198,.413,.041),sunfleck*sunfleck);
      float edge=dLobe(bank*76.);
      soilColor+=mix(newLeaf,pollen,.39)*edge*moss.b*(.19+.59*wake+.33*sap);
      float travel=dLobe((abs(x)-.61*(t-.69))*7.);
      float surge=travel+.46*signal;
      if(c.high>.5){
        col+=mix(pollen,newLeaf,.61)*dLobe((bank-.02)*20.)*(.21+.82*surge)*(.17+loam.w*loam.g);
        saplings(col,p,c,surge);
      }
      col=mix(col,soilColor,dFall(-.005,.006,bank));
      if(c.full>.5)foliage(col,p+.41*drift,42.,s+1.,dFall(-.019,.031,bank),.71+.88*wake+.48*edge,t);
      col+=pollen*fireDust(p+vec2(.0,-.062*t),28.,t,.107)*under*(.24+1.4*pulse+.54*signal);
    }
    if(c.high>.5){
      // Rising seeds catch the warm light released by the root flare.
      float breath=c.rest*(.39+.61*signal);
      vec2 spores=p+vec2(.009*sin(16.*y+1.57*t),-.051*t-.092*smoothstep(.38,1.87,t));
      float up=fireDust(spores,27.,t,.071);
      col+=tipLight*up*(.29+.87*bloom+.47*breath)*(.56+.47*mist.w);
    }
    float groundLight=.19+.42*bloom+.31*pulse;
    return col+forestMotes(p,c,groundLight)*(.47+.48*mist.g+.12*bloom);
  }
`;function ot(e){return`  Heartwood arbor(vec2 p,Cast c){
    Heartwood a=Heartwood(-1.,-.02,vec4(.0),.0);
    float y=p.y,t=c.t;
    float size=.73+.16*c.full+.11*c.high;
    vec4 split=dTap(p*vec2(61.,34.)+c.s);
    p+=.0043*(split.rg-.5);
    // Buttresses and long roots. The nearer, crossing root disappears under the bank.
    if(y<.38){
      limb(a,p,vec2(.011,.278),vec2(-.249,-.061),.067*size,.01,.037,-.094,-.012,3.2,vec2(1.,0.));
      limb(a,p,vec2(-.014,.291),vec2(.241,-.056),.076*size,.012,-.036,.102,-.012,5.6,vec2(1.,0.));
      limb(a,p,vec2(-.058,.141),vec2(-.209,-.004),.028,.009,-.004,-.038,-.002,11.1,vec2(1.,0.));
      if(c.full>.5){
        limb(a,p,vec2(.031,.243),vec2(.239,.01),.041,.005,-.008,.098,-.023,1.8,vec2(1.,0.));
        limb(a,p,vec2(-.031,.213),vec2(-.241,.062),.05,.009,.006,-.049,.038,8.3,vec2(1.,0.));
        limb(a,p,vec2(.032,.205),vec2(.225,.057),.042,.009,-.018,.063,.039,1.4,vec2(1.,0.));
      }
      if(c.high>.5){
        limb(a,p,vec2(-.026,.228),vec2(-.17,.038),.04,.011,.015,-.05,.061,2.4,vec2(1.,0.));
        limb(a,p,vec2(.014,.2),vec2(.072,-.009),.038,.018,-.021,.044,.072,7.6,vec2(1.,0.));
        limb(a,p,vec2(.124,.108),vec2(.234,.032),.023,.004,.006,.038,.012,4.2,vec2(1.,0.));
      }
    }
    // The main column is continuous behind a tilted or temporarily hidden card.
    if(y<.846){
      float centre=.015*sin(9.7*y+.36)+.007*sin(y*24.+c.s);
      float spread=dFall(.04,.266,y);
      float width=(.072+.009*sin(15.7*y-.42)+spread*.026+.014*smoothstep(.58,.8,y))*size;
      width*=dFall(.637,.717,y);
      float h=p.x-centre;
      float z=sqrt(max(.0,width*width-h*h));
      if(abs(h)<width+.002&&width>.0003){
        a.cover=max(a.cover,width-abs(h));
        if(z>a.depth){
          a.depth=z;
          a.bark=vec4(h/width,y,width,.78);
          a.bud=.0;
        }
      }
    }
    if(y>.527){
      ${e}
    }
    return a;
  }

`}function lt(e){return Ye+ot(e)+Ze+et+tt+at}function st(){const e=[];function a(o,t){const[,l,r,,,n,s,,f]=e[o],u=r[0]-l[0],g=r[1]-l[1],x=4*t*(1-t)*(n+s*(t-.47)+.003*Math.sin(10.2*t+f))/Math.hypot(u,g);return[l[0]+u*t-g*x,l[1]+g*t+u*x]}const d=[];function p(o,t){const[l,r]=d[o];return l+t*r}function w(o){return e[o][0]}function y(o,t){const[,,,l,r,,,,n]=e[o],s=Math.min(1,Math.max(0,(t-.32)/.54)),f=1-.32*s*s*(3-2*s);return(l+(r-l)*t)*(.94+.082*Math.sin(12*t+n)+.057*Math.cos(27*t-n))*f}function m(o,t,l,r,n,s,f,u,g,x){const k=typeof t=="number"?a(t,l):t,L=typeof t=="number"?p(t,l)+.021:l,h=Math.hypot(r[0]-k[0],r[1]-k[1]);d.push([L,.026+.549*h]),e.push([o,k,r,n,s,f,u,g,x])}function i(o){const[t,l,r,n,s,f,u,g,x]=e[o],[k,L]=d[o],h=[n,s,f,u,g,x].map(F=>F.toFixed(5));t===2&&(h[0]+="*size");const A=t===2?"":t===3?"if(c.full>.5)":"if(c.high>.5)",P=o<2?"vec2(1.,0.)":"vec2(t-"+k.toFixed(6)+","+L.toFixed(6)+")";return A+"limb(a,p,vec2("+l+"),vec2("+r+"),"+h+","+P+");"}return{fork:m,attach:a,arrival:p,radiusAt:y,branchTier:w,group:o=>o.map(i).join(`
`)}}const Z=st(),{fork:c,group:H}=Z;c(2,[.007,.596],.514,[-.224,.962],.083,.005,.009,.066,.004,1.6);c(2,[-.016,.625],.537,[.238,.934],.072,.005,-.006,-.062,.008,7.1);c(2,0,.416,[-.282,.851],.044,.005,.014,.043,-.008,4.6);c(2,0,.485,[.047,.957],.032,.002,.016,.011,.003,5.2);c(3,1,.546,[.068,.966],.022,.002,.004,.019,.004,4.3);c(3,2,.48,[-.191,1.042],.018,.003,-.011,.036,-.006,2.1);c(3,1,.435,[.289,.807],.029,.004,-.015,-.022,-.013,1.3);c(4,3,.41,[-.054,1.033],.015,.002,.009,-.019,.002,8.1);c(4,4,.53,[.126,1.019],.01,.001,.017,.021,-.002,2.8);c(4,2,.365,[-.218,.944],.013,.001,.002,.018,0,2.2);c(2,2,.361,[-.26,.928],.016,.0018,-.006,.014,-.003,7.8);c(2,0,.613,[-.138,1.005],.023,.0027,-.008,-.032,.001,6.5);c(2,3,.431,[-.008,.894],.009,.0017,-.005,.002,.005,5.8);c(2,1,.608,[.046,.868],.014,.0019,-.006,.009,.003,1.2);c(2,1,.632,[.256,.867],.016,.0024,-.009,.019,-.006,3.7);c(2,1,.703,[.153,1.007],.017,.0023,-.012,-.014,0,2.9);c(3,2,.392,[-.253,.808],.017,.0021,.004,.016,-.006,9.15);c(3,4,.319,[.09,.978],.012,.002,-.005,.011,-.001,4.9);c(3,15,.386,[.221,.967],.012,.0025,.003,-.017,-.006,6.7);c(4,5,.29,[-.235,.957],.011,.002,.005,-.018,-.009,9.75);const it=[H([0,1]),"if(y>.694){if(p.x<.061){",H([2,3,5,7,9,10,11,12,16,19]),"}","if(p.x>.018){",H([4,6,8,13,14,15,17,18]),"}}"].join(`
`),rt=lt(it),ct=`
  // Winged seeds. The first set leaves the same seam at the instant
  // the pod opens. Drag turns the launch into a slow autorotating glide.
  vec3 seedFlight(vec2 p,vec2 origin,float release,Cast c,float force){
    vec3 col=vec3(.0);
    if(release<.0||release>2.72)return col;
    float t=c.t;
    for(int i=0;i<9;i++){
      float j=float(i);
      if(j>=3.+3.*c.full+3.*c.high)break;
      float r=fract(.71*uSeed+j*.618);
      float f=release-j*.027;
      if(f<=.0)continue;
      float spin=6.28*r+f*(3.8+3.21*r);
      float sweep=1.-exp2(-5.1*f);
      float far=.958+.058*sin(c.s+j*4.19);
      float end=mix(.035,.965,fract(.042+4.11*r));
      if(i==0||i==4)end=.11;
      if(i==2||i==7)end=.89;
      float x=mix(origin.x,end*uAspect,sweep)+sign(end-.5)*uAspect*.19*(4.*sweep*(1.-sweep))+.026*sin(spin)*sweep;
      float rise=force*mix(.36,.837,r);
      if(i<3)rise=force*(far-origin.y);
      float y=origin.y+rise*sweep-.058*f*f+.046*sin(spin*.81)*sweep;
      vec2 delta=p-vec2(x,y);
      if(dot(delta,delta)>.012)continue;
      float fade=dFall(.005,.012,dot(delta,delta))*smoothstep(.0,.11,f)*dFall(1.74,2.26,f);
      float phase=.49+.49*sin(spin*1.7);
      vec2 axis=vec2(cos(spin*.69),sin(spin*.69));
      float scale=.014+.013*r+.011*c.high;
      vec2 h=vec2(dot(axis,delta),dot(vec2(-axis.y,axis.x),delta))/scale;
      float u=h.x;
      float d=h.y-.19*u*u;
      vec2 loc=vec2((u-.74)*1.31,d*(3.4+6.7*phase));
      float film=dFall(.62,1.12,dot(loc,loc))*(.73+.19*sin(26.*u+5.*d));
      float core=dSpot(h*5.4);
      float hair=dSoft(d*57.)*film;
      col+=tipLight*(.41*hair+.27*film*dLobe((u-.53)*7.))*fade;
      col+=fade*(tipLight*(core*1.73+.54*dSoft(length(h)*2.7))+pollen*film*(.63+.32*phase));
      col+=newLeaf*fade*.16*dSpot(h*.7);
      col+=pollen*fade*dSpot(h*.67)*(.114+.121*phase);
      float trail=delta.y+.16*delta.x;
      col+=tipLight*dSpot(vec2(delta.x*242.,(trail+.018)*39.))*fade*dFall(.0,.03,trail)*.21*dFall(.31,.76,f);
    }
    return col;
  }
`,nt=`  // A waxy valve and a thin illuminated petal have very different edges.
  // Use the curled midline as the material coordinate, even as it unrolls.
  void perianth(inout vec3 col,vec2 p,vec2 base,vec2 tip,float bend,float wide,
                float key,float shell,float opening,float sun){
    vec2 axis=tip-base;
    float span=max(.001,length(axis));
    axis/=span;
    vec2 d=p-base;
    float u=dot(d,axis)/span;
    if(u<=.0||u>=1.)return;
    float l=4.*u*(1.-u);
    float v=dot(d,vec2(-axis.y,axis.x))-bend*l;
    float width=wide*sqrt(l)*(.52+.79*u)*(.78+.22*l);
    float h=v/max(.0001,width);
    if(abs(h)>1.41)return;
    float curl=.14*sin(5.2*u+key)+.09*sin(3.*h+4.*u);
    float z=h+curl*l;
    float f=abs(z);
    float vein=z*13.+key+.58*sin(5.*u+z*1.72);
    vec4 n=dTap(vec2(vein,3.2*u+key));
    vec4 grain=dTap(vec2(vein*3.,u*8.4+key));
    float edge=f+.057*(n.g-.5)+.021*(grain.x-.5);
    float cover=dFall(.89,1.02,edge)*dFall(.966,1.,u);
    float line=dLobe((edge-.873)*17.);
    float lip=dLobe((z-.48*sin(4.*u+key))*4.5);
    float fold=.49+.51*sin(4.*u+1.84*z+key);
    float groove=.5*n.y+.31*grain.y+.19*n.z;
    float side=.18+.48*fold+.17*u+.26*groove;
    vec3 heart=mix(vec3(.69,.281,.011),vec3(.92,.83,.209),u);
    vec3 silk=mix(heart,vec3(.94,1.03,.796),smoothstep(.09,.67,u+.23*fold));
    silk=mix(silk,vec3(.052,.29,.096),.55*dLobe((u-.907)*6.));
    silk*=.17+.69*side+.15*groove;
    silk+=tipLight*(.22*lip+.39*line+.115*grain.z)*(.23+sun);
    vec3 hull=mix(vec3(.012,.076,.034),newLeaf,side*side*.64);
    hull*=.45+.46*n.z+.18*grain.g;
    hull+=tipLight*(.17*lip+.14*dLobe(h*31.)+.64*line)*(.21+.86*sun);
    vec3 skin=mix(silk,hull,shell);
    skin+=pollen*(1.-u)*(.06+.36*sun)*(.28+.72*opening);
    col=mix(col,skin,cover);
  }
`,ft=`  vec3 springPod(vec2 p,Cast c){
    float w=uAspect,t=c.t,beat=c.lapse;
    float fire=envelope(beat-.089,.17,.58);
    float after=envelope(beat-.74,.44,.76);
    float drift=.5+.5*sin(1.27*t+c.s);
    float open=smoothstep(-.063,.306,beat);
    float snap=fire-.43*envelope(beat-.36,.21,.38);
    float feed=.39+.15*c.full+.14*c.high+.44*fire+.18*drift+.27*c.next;
    vec2 base=vec2(.5*w,.073);
    vec2 pod=base+vec2(.0,.059);
    float dx=p.x-base.x;
    vec3 col=clearing(p,c,.5,.33+.41*after+.29*c.next,.56)*vec3(.56,.74,.69);
    // Two plumes curl out of the same cup, then the seeds glide on their own.
    float height=max(.0,p.y-base.y);
    float a=dx/(.058+height);
    // Ease into the launch without a discontinuous jump in plume speed.
    float age=max(.0,beat+.03);
    float rise=1.-exp2(-4.71*age*age/(age+.034));
    float current=dLobe((height-.92*rise)*5.6);
    float pull=.154*t+.51*rise;
    vec2 flow=vec2(a*.55+.03*sin(7.*height+t),height-pull);
    float fan=dLobe((abs(a)-.19-.045*sin(t+height*6.))*6.);
    float plume=smoothstep(.0,.052,height)*fan*(.35*current+.6*fire+.16*after+.29*c.next);
    col+=pollen*plume*(.28*dTap(flow*vec2(26.,2.)).g+1.33*glints(flow,15.,t)+leafMote(flow*33.,t,.12));
    if(p.y<.366){
      float halo=dSpot((p-pod)*vec2(8.,12.));
      col*=.34+.66*smoothstep(.03,.35,p.y);
      col+=mix(jade,pollen,.42)*halo*(.52+.81*fire+.24*drift);
      float width=min(w,.495);
      for(int j=0;j<2;j++){
        float signX=j==0?1.:-1.;
        float wind=sin(t*1.11+signX+c.s);
        vec2 foot=base-vec2(.0,.035);
        blade(col,p,foot,base+vec2(.49*width*signX,-.051+.014*wind),.047*signX,.042,c.s+signX,wind,.64);
        if(c.high>.5)blade(col,p,foot,base+vec2(.369*width*signX,.125+.008*wind),-.023*signX,.039,c.s+3.*signX,wind,open);
      }
      // Back petals catch the light first. A shorter front whorl curls away later.
      for(int i=0;i<7;i++){
        if(i>=3&&c.full<.5)break;
        if(i>=5&&c.high<.5)break;
        float j=float(i);
        float edge=floor((j+1.)*.5)/3.;
        float hand=mod(j,2.)<.5?1.:-1.;
        float key=j*2.41+1.38;
        float wind=sin(t*1.24+key+c.s)-.91*c.next;
        float lift=smoothstep(-.131+.049*edge,.313+.21*edge,beat)*(1.-.084*c.next);
        float reach=edge*(.05+.332*lift+.024*snap+.017*wind);
        vec2 tip=base+vec2(width*hand*reach,
              .115+.045*lift-.115*edge*edge*lift+.009*wind-.019*fire);
        perianth(col,p,base,tip,hand*(.004-.031*edge*lift),
          (.032+.009*edge)*(.48+.52*lift),key,.0,open,feed);
      }
      // Two halves of the seed capsule recoil about a fixed hinge.
      for(int i=0;i<2;i++){
        float hand=i==0?1.:-1.;
        float bend=sin(.97*t+c.s+.63*hand);
        float split=.34*open+.02*snap+.01*bend*open;
        vec2 tip=base+vec2(width*hand*split,.148-.125*open+.014*bend*open-.02*snap);
        perianth(col,p,base,tip,-hand*(.024+.019*open),.038,hand+.84,1.,open,feed);
      }
      vec2 q=p-pod+vec2(.0,.024*open);
      float gold=dSpot(q*vec2(27.,41.));
      col+=tipLight*(gold*(.21+1.16*fire+.38*c.next)+.41*halo*fire);
      col+=pollen*dLobe(q.x*221.)*dLobe((q.y-.012)*20.)*(1.-open);
      if(c.full>.5){
        for(int j=0;j<9;j++){
          float k=float(j)-4.;
          float y=.029+.018*fract(k*.618+.31)+.005*sin(k+t);
          float u=q.y/max(.001,y);
          float x=q.x-.014*k*(.33+.66*u*u)*open;
          float filament=dSoft(x*1160.)*smoothstep(.0,.2,u)*dFall(.94,1.,u);
          float head=dSpot(vec2(x*321.,(q.y-y)*235.));
          col=mix(col,vec3(.82,.32,.018),open*filament*.81);
          col+=open*tipLight*head*(.79+.72*drift);
        }
      }
      for(int i=0;i<5;i++){
        if(i>=3&&c.full<.5)break;
        float hand=i==0||i==3?1.:-1.;
        float s=i==2?.0:(i<2?1.:.55);
        float part=smoothstep(.012,.529+.076*s,beat);
        vec2 anchor=base+vec2(.0,.018);
        vec2 top=anchor+vec2(hand*width*.275*s*part,.091-(.161-.055*s*s)*part+.006*sin(t+hand+3.*s));
        perianth(col,p,anchor,top,hand*s*(.008-.024*part),.016+.023*part,float(i)+.5,.015,open,feed*.59);
      }
    }
    float force=.85+.084*c.full+.127*c.high;
    col+=seedFlight(p,pod,beat,c,force);
    if(c.full>.5&&t>2.88)col+=seedFlight(p,pod,c.cycle+.19,c,force*.99)*(.47+.35*c.high);
    return col+spores(p,c,.19+.37*after+fire*.52);
  }
`,dt=ct+nt+ft,ht=`
  // The narrow mouth of the cut races down the bark. Its two uneven
  // banks peel away from the same path and then draw back into shadow.
  float rakePath(float down,float slot){
    float hook=sin(3.61*down+.47);
    return .857-.683*down+.084*hook+slot*(.182+.066*down-.044*hook);
  }
`,pt=`    col*=.28+.78*canopy;
    col+=mix(vec3(.002,.013,.017),vec3(.064,.11,.027),canopy)*(.49+.31*veil.g);
`;function vt(e){return`    float dust=.0;
    // Follow the wound from tip to heel. Long grain and fine split marks
    // are shared by the three tracks, sampled on separate channels.
    vec4 longGrain=dTap(vec2(c.s+1.7,down*27.));
    vec4 burrs=dTap(vec2(c.s+6.2,down*116.+longGrain.y));
    float pixel=max(.00039,fwidth(p.y));
    for(int i=0;i<3;i++){
      float j=float(i);
      if(j>=1.+c.full+c.high)break;
      float slot=i==0?.0:i==1?-1.:1.;
      float a=down-.034*abs(slot)+.029*slot;
      float b=1.04-down-.045*abs(slot)+.031*slot;
      float taper=smoothstep(-.04,.222,a)*smoothstep(-.02,.233,b);
      float offset=at-.298*down-.018*slot;
      float tip=envelope(offset,.063,.164);
      float entry=smoothstep(-.062,.049,offset);
      float splinter=envelope(offset-.09,.15,.51);
      float echo=c.full*envelope(c.cycle-.51*down,.328,1.08);
      float sustain=.54+.23*c.high+.078*sin(t*.97+c.s-5.8*down);
      float press=entry*(sustain+.373*splinter+.179*echo);
      float strand=i==0?longGrain.y:i==1?longGrain.g*.4+longGrain.x*.6:longGrain.z;
      float tooth=i==0?burrs.r:i==1?burrs.b:burrs.g;
      float grainRun=smoothstep(.27,.74,.65*strand+.35*grain.r);
      float flute=smoothstep(.34,.73,.56*chip.w+.44*slab.z);
      float nick=(grain.y-.5)*.009+(strand-.5)*.006+(tooth-.5)*.002;
      float track=p.x-w*rakePath(down,slot)+nick*taper;
      // Both banks remain continuous through the subpixel end of the cut.
      // The same footprint softens the rim and its tiny torn fibres.
      float aa=max(.74*pixel,.58*fwidth(track));
      float halfWidth=(.0004+.022*taper)*scale*press*(.928+.26*strand-.115*slot);
      float shoulder=(.0014+.015*taper)*(.34+.68*strand+.45*grainRun)*press;
      float gap=abs(track)-halfWidth;
      float litSide=smoothstep(-aa,aa,track);
      float exposed=smoothstep(.0,.0018+aa,halfWidth);
      float edge=dLobe((gap+.00028)/(.00061+.00072*taper+.64*aa));
      float bevel=dFall(.0,shoulder+aa,gap)*smoothstep(-aa,aa,gap)*exposed;
      float outside=smoothstep(-.6*aa,.0029+aa,gap);
      float torn=(.35+.72*tooth)*(.29+.71*strand);
      float thread=gap-shoulder*(.41+.4*tooth+.31*slab.r);
      float fiber=dLobe(thread/(.00073+.87*aa+.0017*grainRun))*outside;
      float breakaway=smoothstep(.31,.71,.64*slab.y+.36*chip.r);
      float splint=dLobe((thread-shoulder*.54)/(.0007+.93*aa))*outside*breakaway;
      float rag=dLobe((gap-shoulder*(1.14+.6*slab.r))/(.0014+aa))*outside;
      float notch=dFall(-aa,aa,gap)*entry*exposed;
      float f=sat(abs(track)/max(.00055,halfWidth));
      float gleam=(.18+.82*taper)*(.56+.91*rough);
      float pulse=tip+.63*splinter+.26*echo;
      float heat=(.16+.83*pulse+.057*sin(11.*down-t+c.s))*gleam;
      vec3 scar=${b(e.scarDark,"vec3(.002,.009,.009)")}+${b(e.scarLight,"vec3(.011,.045,.016)")}*grain.z;
      scar+=mix(jade,newLeaf,chip.z)*heat*(.09+.23*f+.34*tip);
      scar+=tipLight*dLobe(track*278.)*(tip*1.71+.44*splinter+.19*echo);
      col=mix(col,scar,notch);
      col*=1.-.37*entry*dLobe((gap-.008)*61.)*smoothstep(.0,.01,gap);
      float lit=.126+.874*litSide;
      vec3 peel=mix(${b(e.peelDark,"vec3(.104,.028,.004)")},${b(e.peelLight,"vec3(.694,.443,.165)")},lit*rough);
      peel*=.32+.45*chip.y+.36*strand+.39*flute;
      float tornRim=.49+.57*flute+.23*grainRun;
      float sliver=dLobe((gap+.51*shoulder)/(.001+.81*aa));
      col+=mix(jade,pollen,lit)*sliver*exposed*(.061+.19*tip)*(1.-.73*litSide);
      col=mix(col,peel,bevel);
      col+=pollen*fiber*lit*(.16+.76*torn)*exposed*(1.2-.91*flute);
      col+=mix(newLeaf,tipLight,slab.g)*splint*lit*(.13+.71*torn)*exposed;
      vec3 rim=mix(${b(e.rim,"vec3(.984,.789,.214)")},tipLight,tip+.27*rough);
      col+=rim*edge*(heat+.71*gleam)*entry*lit*exposed*tornRim;
      col+=rim*dLobe(gap*149.)*(.076+.2*pulse)*lit*exposed*tornRim;
      col+=mix(pollen,newLeaf,slab.r)*rag*(.11+.63*heat)*torn*exposed;
      float vapor=dLobe((gap-.009)*21.)*entry;
      vec3 amber=mix(newLeaf,pollen,slab.w)*.68;
      col+=amber*vapor*(.144+.80*pulse)*(.32+.35*veil.r)*(.27+.82*taper);
      col+=newLeaf*dLobe(track*16.)*(.26+.43*shade.y)*(.46*echo+.17*splinter);
      float flash=dLobe((gap-.013)*34.)*smoothstep(.0,.013,gap);
      col+=tipLight*flash*(.39*slab.r+.61*chip.z)*.405*tip;
      col+=tipLight*tip*dLobe(track*36.)*.93*gleam;
      dust+=vapor*(.36+1.71*pulse);
    }
`}function ut(e){return`    // Loose chips come from the two exposed ends of the actual gouges.
    // Unlike light they stay airborne after the cut and fall under gravity.
    for(int i=0;i<19;i++){
      float j=float(i);
      if(j>=4.+7.*c.full+8.*c.high)break;
      float slot=mod(j,3.);
      slot=slot<.5?.0:slot<1.5?-c.full:c.high;
      float k=fract(j*.618+.41*uSeed);
      float h=mod(j,2.)<.5?.068+.181*k:.789+.16*k;
      float age=at-.298*h-.018*slot;
      if(age<.0||age>1.68)continue;
      float kick=1.-exp(-3.4*age);
      vec2 origin=vec2(w*rakePath(h,slot),1.-h);
      vec2 pos=origin+vec2((.092+.113*k)*sin(j*4.89+1.)*kick, (.08+.124*k)*kick-.205*age*age);
      vec2 d=p-pos;
      if(dot(d,d)>.003)continue;
      float spin=j*5.39+age*(3.41+6.*k);
      vec2 a=vec2(cos(spin),sin(spin));
      float life=dFall(.81,1.61,age)*smoothstep(.0,.096,age);
      float pitch=.45+.42*sin(1.47*spin);
      vec2 local=vec2(dot(d,a),dot(d,vec2(-a.y,a.x)))/(.005+.013*k);
      vec4 tear=dTap(local*vec2(3.,7.)+j);
      float burr=abs(local.y+.21*local.x*local.x+.059*tear.z)/(.08+.17*pitch);
      float shape=dFall(.61,1.,local.x*local.x+burr+.31*(tear.r-.5));
      col+=mix(${b(e.chip,"vec3(.46,.182,.037)")},tipLight,pitch)*shape*life*(.14+.69*pitch)*(.41+.62*tear.g);
      col+=pollen*life*.128*dSpot(d*92.);
    }
`}function gt({palette:e={},backdrop:a="woodland(p,c,.66,.37+.16*c.full+.13*rush)",haze:d=pt}={}){return`${ht}  vec3 clawCut(vec2 p,Cast c){
    float t=c.t,w=uAspect,down=1.-p.y;
    float at=t-.289+.36*(.72-c.t+c.lapse);
    float scale=.62+.19*c.full+.19*c.high;
    float rush=envelope(at-.163,.22,.63);
    vec2 trunk=vec2(p.x+.031*sin(4.7*p.y+c.s),p.y);
    vec4 grain=inkCloud(trunk*vec2(24.,7.)+c.s);
    vec4 slab=dTap(trunk*vec2(58.,22.)+grain.rb*2.3);
    vec4 chip=dTap(trunk*vec2(238.,105.)+slab.zw*1.68);
    float rough=slab.g*.62+.26*chip.g+.12*grain.y;
    // Keep the nick map local to the cuts. Outside them the backlight
    // grazes broad fibres, without magnifying the chip map into patches.
    vec3 col=${a};
    vec2 fibre=mat2(.91,.414,-.414,.91)*vec2(p.x*1.27,p.y);
    vec4 shade=gladeMist(fibre*vec2(6.,2.8)+c.s);
    vec4 veil=gladeMist(fibre*vec2(23.,5.)+.62*shade.rg);
    float canopy=.64*shade.y+.36*veil.z;
${d}${vt(e)}${ut(e)}    vec2 drift=p+vec2(.011*sin(7.*p.y+t),.041*t+.11*smoothstep(.26,1.31,t));
    col+=tipLight*fireDust(drift,43.,t,.083)*dust;
    col+=pollen*fireDust(drift,18.,t,.124)*dust*.23;
    return col+forestMotes(p,c,.13+.37*rush)*(.51+.36*canopy+.12*rush);
  }
`}const mt=`${gt()}  vec3 leafRush(vec2 p,Cast c){
    if(uHabit==1.)return thermal(p,c);
    return clawCut(p,c);
  }
`,j=6;function J(e,a,d,p){const w=a[0]-e[0],y=a[1]-e[1],m=4*d*p*(1-p)/Math.hypot(w,y);return[e[0]+p*w-y*m,e[1]+p*y+w*m]}function Y(e,a,d){return[e[0]+d*Math.cos(a),e[1]+d*Math.sin(a)]}function bt(e,a,d=3917){const{attach:p,arrival:w,radiusAt:y}=a;let m=d;const i=()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296),v=[],o=[],t=[],l=[],r=[0,0];for(const n of e){for(const[s,f,u,g,x,k]of n){let L=function(z,T,S,C,M,$,B=0,D=0){v.push(...z,...T),o.push(S,C,M,i()),t.push(...h,ee,$),l.push(B,D)};const h=p(s,f),A=[u,g],P=Math.atan2(g-h[1],u-h[0]),F=Math.hypot(u-h[0],g-h[1]),I=y(s,f),N=(i()-.5)*Math.min(.027,.37*F),G=w(s,f)+.016+.011*i(),U=.032+.61*F,X=Math.min(I*.52,.0035+.03*F),ee=6.28*i();L(h,A,N,-X,G,k,U,Math.min(.31,.74*I/F));for(let z=0;z<5;z++){const T=(z+2)/j,S=J(h,A,N,T),C=P+(z%2?1:-1)*(.63+.72*i())*(z===4?.29:1),M=x*(.87+.64*i()),$=Y(S,C,M),B=(i()-.5)*.019,D=G+U*T+.014,V=.019+.82*M;L(S,$,B,-Math.min(.0022,.44*X)*(1.2-.56*T),D,k,V,.085);const E=4+Math.floor(i()*3),te=.86+.36*i();for(let q=0;q<E;q++){const O=(j-E+1+q)/j,K=J(S,$,B,O),Q=C+(q===E-1?.31*(i()-.5):(q%2?-1:1)*te*(.68+.71*i())),W=(n===e[0]?1.16:1)*x*(.61+.66*i())*(1.12-.14*O),ae=Y(K,Q-.28*Math.cos(Q),W),oe=W*(.154+.18*i());L(K,ae,(i()-.5)*W*.39,oe,D+V*O+.006+.026*i(),k+.07*(i()-.5))}}}r.push(v.length/4)}return{endpoints:v,shape:o,origin:t,travel:l,limits:r}}const wt=`
  uniform float uSeed,uAge,uTier,uCut,uAspect,uB;
  attribute vec4 aEndpoints,aShape,aOrigin;
  attribute vec2 aTravel;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
`,yt=`  // A single bending field per spray. Identical positions at a junction
  // receive exactly the same displacement even during the initial gust.
  vec2 sway(vec2 p,float t,float breath){
    vec2 d=p-aOrigin.xy;
    float arm=clamp(length(d)*8.,.0,1.36);
    float phase=1.51*t+11.*p.x+4.2*p.y-.64*arm+aOrigin.z*.31;
    float offset=(.0055+.003*breath)*arm*arm;
    return offset*vec2(sin(phase)+.32*cos(2.17*phase),.57*cos(1.17*phase)+.26*sin(2.3*t+aOrigin.z));
  }
`,xt=`  void main(){
    float t=uAge*(.905+.155*fract(uSeed*8.72))*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float onset=smoothstep(.64,1.24,t)*(1.-smoothstep(1.24,2.29,t));
    float cycle=mod(t-2.88,3.69+1.32*fract(5.11*uSeed)+.044*uB)-1.34;
    float echo=smoothstep(2.88,3.24,t)*smoothstep(.07,.78,cycle)*(1.-smoothstep(.78,2.07,cycle));
    float breath=onset+echo*(.21+.51*high)*full;
    float u=position.x,s=position.y;
    float k=aShape.w,layer=aOrigin.w;
    float blade=step(.0,aShape.y);
    // Reserve the first station for the petiole. Woody shoots retain the
    // exact station fractions used to place every daughter and leaf.
    if(blade>.5)u=mix(.105,1.,clamp((u*6.-1.)*.2,.0,1.))*min(1.,u*6.);
    float age=t-aShape.z;
    // Advance a pointed growing tip along the centreline. Every finished
    // station stays put when the next segment and its children develop.
    float progress=max(.0,age)/max(.01,aTravel.x);
    if(blade<.5)u=min(u,progress);
    float unfurl=smoothstep(-.046,.18+.158*k,age);
    vec2 axis=aEndpoints.zw-aEndpoints.xy;
    vec2 n=normalize(vec2(-axis.y,axis.x));
    float phase=1.86*t+22.*aEndpoints.z+9.*aEndpoints.w+aOrigin.z;
    float curl=sin(phase+2.81*k)*(.26+.17*breath);
    float roll=1.96*(k-.5)+curl+.54*(u-.42)*sin(24.*k);
    float flex=aShape.x*4.*u*(1.-u);
    vec2 p=mix(aEndpoints.xy,aEndpoints.zw,u)+n*flex;
    float radius=abs(aShape.y);
    float side=s;
    if(blade>.5){
      float lamina=max(.0,(u-.106)/.894);
      float arc=max(.0,4.*lamina*(1.-lamina));
      float profile=sqrt(arc)*(.61+.59*arc)*(.98+.31*(.54-u));
      float split=sin(14.*u+17.*k)+.49*sin(28.*u-2.14*s);
      profile*=.91+.086*split+.103*s*sin(4.42*u+phase*.12);
      radius*=profile*max(.19,cos(roll+s*.39));
      radius+=.00072*(1.-u)*(.88+.25*k);
      p=mix(aEndpoints.xy,p,.11+.89*unfurl);
      radius*=unfurl*(1.28-.28*unfurl);
      p+=n*length(axis)*u*u*unfurl*(.25*curl+.05*sin(2.6*t+17.*k));
    }else{
      float taper=(1.-.76*u)*(.88+.36*(1.-smoothstep(.0,.43,u)));
      radius*=taper*smoothstep(.0,.041,age-u*aTravel.x);
      n=normalize(n-normalize(axis)*4.*aShape.x*(1.-2.*u)/length(axis));
    }
    p+=sway(p,t,breath)+n*side*radius;
    // Across the blade the two surfaces have different inclinations.
    float fold=roll+s*(.56+.13*cos(u*5.));
    float transmitted=clamp(.57+.23*cos(fold*2.27)+.22*n.y+.14*sin(21.*k),.1,1.);
    float rim=max(.0,sin(fold)*n.x+.36*cos(fold));
    float q=(p.x-uAspect*.111)/(.084+max(.0,1.04-p.y));
    float sun=exp2(-1.88*q*q);
    float dapple=.5+.5*sin(19.*p.x+3.*sin(37.*p.y+.62*t)+1.16*t);
    float light=(.29+.53*layer+.45*dapple)*(.41+.80*sun+.54*breath)*(.71+.29*full);
    float ready=blade>.5?smoothstep(.0,.045,age):smoothstep(.0,aTravel.y,u);
    vBud=vec2(.0);
    if(blade<.5){
      // Carry the same sap pulse from the lit bark into the wood of the shoot.
      float reach=.73*p.y+.28*abs(p.x)/uAspect;
      float ds=(t-.39-reach-.083*u)*4.7;
      float de=(cycle-.89*reach-.12*u)*4.2;
      float pulse=exp2(-ds*ds)+full*(.49+.56*high)*smoothstep(1.86,3.14,t)*exp2(-de*de);
      vBud=vec2(pulse,smoothstep(.0,.06,age-aTravel.x*u));
      transmitted=n.y*.68+n.x*.72;
      rim=smoothstep(.0023,.0046,abs(aShape.y));
    }
    float alpha=ready*(1.-(1.-full)*smoothstep(1.75,2.30,uAge));
    vPoint=p;
    vLeaf=vec4(u,s,k,blade);
    vLight=vec4(light,transmitted,rim,alpha);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
    float mirror=uSeed>.5?-1.:1.;
    gl_Position=vec4(mirror*p.x*2./uAspect,2.*p.y-1.,centre.z/max(.001,centre.w),1.);
  }
`,kt=wt+yt+xt,Lt=`
  ${re}
  uniform sampler2D uNoise;
  uniform float uAspect;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
  void main(){
    float u=vLeaf.x,v=vLeaf.y,k=vLeaf.z;
    float light=vLight.x, transmission=vLight.y;
    float a=abs(v);
    vec3 col;
    float alpha=vLight.w;
    if(vLeaf.w<.5){
      float side=transmission*v;
      float z=sqrt(max(.0,1.-v*v));
      vec4 grain=texture2D(uNoise,(vec2(v*2.2,u*9.)+k*139.)/256.);
      float face=.29+.51*z+.46*side+.23*(grain.g-.5);
      float bark=face*(.41+.53*grain.r+.37*grain.b);
      float sun=light*(.11+.65*bark);
      float root=1.-smoothstep(.04,.47,u);
      col=mix(vec3(.036,.021,.017),vec3(.393,.237,.125),sun);
      col+=vec3(.114,.203,.046)*u*u*sun;
      float barkLight=max(.0,side)*grain.a;
      col+=vec3(.45,.31,.089)*light*barkLight*vLight.z;
      col*=1.-.47*root*(.74-.49*side);
      float vein=smoothstep(.39,.76,grain.r*.65+grain.b*.35);
      col+=vec3(.94,.592,.115)*vBud.x*(.038+.39*vein+.32*barkLight)*(.4+.6*vLight.z)*(1.-.34*u);
      col+=vec3(.28,.4,.039)*(1.-vBud.y)*(.19+.56*sun);
    }else{
      float lamina=clamp((u-.105)/.895,.0,1.);
      vec2 sampleLeaf=bladeSample(lamina,v,k);
      float grain=sampleLeaf.r-.47;
      float tissue=u-.178*a-.112*a*a+.033*v;
      vec4 speck=texture2D(uNoise,(vec2(37.*tissue,14.*v)+110.*k)/256.);
      float lane=sin(tissue*(18.+5.*k)+1.9*k+.21*speck.r);
      float veins=exp2(-28.*lane*lane)*(1.-a);
      float spine=exp2(-141.*v*v)*(1.-.55*u);
      float vein=veins*.094+spine*.42;
      float shade=.835+.11*speck.g+.092*lane*lane+.59*grain;
      float turn=.79+.23*smoothstep(-.12,.13,v)*sin(12.9*k);
      float power=light*transmission*shade*turn;
      vec3 hue=mix(vec3(.091,.446,.067),vec3(.604,.731,.084),smoothstep(.17,.89,k));
      vec3 dark=vec3(.003,.028,.012)+vec3(.012,.039,.013)*k;
      col=dark+hue*power*(.29+.71*power);
      col+=vec3(.354,.489,.089)*vein*light;
      col+=vec3(.033,.085,.021)*transmission*(.76+grain);
      col*=.936+.39*grain;
      float edge=smoothstep(.75,.97,a);
      float edgeLight=vLight.z*vLight.z*light;
      col+=vec3(.88,.881,.367)*edgeLight*(.083+.48*edge);
      float glint=exp2(-90.*(u-.77)*(u-.77))*vLight.z*light;
      col+=vec3(.252,.418,.086)*glint;
      float haze=vPoint.x-uAspect*.111;
      float sky=exp2(-dot(vec2(haze,.966-vPoint.y),vec2(haze,.966-vPoint.y))*313.);
      col+=vec3(.87,.729,.33)*sky*(.13+.37*power);
      vec3 stalk=mix(vec3(.108,.063,.024),vec3(.42,.45,.123),min(1.,light*(.38+.25*v+.37*transmission)));
      col=mix(stalk,col,smoothstep(.096,.206,u));
      float shape=mix(1.,sampleLeaf.g/max(.29,sqrt(max(.0,4.*lamina*(1.-lamina)))),.6);
      float contour=mix(1.,clamp(shape,.61,1.),smoothstep(.16,.29,u));
      alpha*=1.-smoothstep(contour-.13,contour+.02,a+.048*(speck.a-.5));
    }
    float m=max(col.r,max(col.g,col.b));
    col/=1.+max(.0,m-.64)*.91;
    gl_FragColor=vec4(col,alpha);
  }
`;function zt(e,a,d="Canopy"){const{endpoints:p,shape:w,origin:y,travel:m,limits:i}=a,v=new pe,o=[],t=[];for(let n=0;n<=j;n++)for(let s=0;s<3;s++){o.push(n/j,s-1,0);const f=n*3+s;n<j&&s<2&&t.push(f,f+3,f+4,f,f+4,f+1)}v.setIndex(t),v.setAttribute("position",new ve(o,3));for(const[n,s]of Object.entries({aEndpoints:p,aShape:w,aOrigin:y}))v.setAttribute(n,new _(new Float32Array(s),4));v.setAttribute("aTravel",new _(new Float32Array(m),2)),v.instanceCount=0;const l=new ue({name:d,uniforms:e,vertexShader:kt,fragmentShader:Lt,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,side:ge});l.forceSinglePass=!0;const r=new me(v,l);return r.visible=!1,r.renderOrder=-1,r.frustumCulled=!1,{mesh:r,limits:i}}const Ft=[[[10,.52,-.236,.918,.031,.18],[10,.75,-.269,.86,.03,.32],[11,.52,-.19,.958,.032,.26],[11,.76,-.231,1.027,.032,.38],[3,.84,.036,.995,.026,.46],[12,.66,-.021,.928,.024,.49],[15,.26,.199,.936,.032,.21],[14,.63,.266,.87,.033,.37],[1,.84,.222,1.008,.032,.31],[15,.69,.138,.99,.034,.47],[13,.68,.029,.877,.022,.52],[2,.49,-.167,.877,.031,.48]],[[5,.55,-.26,.985,.038,.52],[11,.42,-.22,.904,.036,.57],[16,.41,-.209,.754,.039,.71],[3,.48,-.091,1.038,.034,.66],[3,.72,.068,1.048,.029,.52],[12,.47,-.049,.913,.029,.67],[18,.36,.151,.966,.037,.51],[17,.46,.048,1.014,.033,.66],[14,.55,.258,.833,.034,.75],[6,.59,.24,.925,.038,.55],[18,.72,.248,.981,.035,.67],[4,.56,.029,.933,.024,.61]],[[7,.39,-.032,.992,.039,.83],[19,.23,-.239,.947,.042,.91],[5,.69,-.1,1.014,.04,.72],[9,.32,-.138,.921,.039,.87],[3,.73,.006,.983,.033,.78],[16,.68,-.237,.823,.04,.93],[8,.44,.149,.945,.041,.88],[6,.54,.235,.803,.042,.82],[17,.61,.101,.979,.032,.83],[14,.81,.267,.9,.042,.95],[8,.58,.107,1.026,.033,.79]]];function jt(){return bt(Ft,Z)}function Tt(e){return zt(e,jt(),"PrismField/heartwood")}const St=`
  uniform float uHabit;
  ${ne}
  ${fe}
  ${de}
  ${Ue}
  ${Je}
  ${dt}
  ${Ee}
  ${$e}
  ${rt}
  ${mt}
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float dim=(.71+.16*c.full+.13*c.high)*(.51+.49*smoothstep(.0,.094,p.y));
    if(uB==0.)return dim*springPod(p,c);
    if(uB==1.||uHabit==2.)return dim*rootWake(p,c);
    if(uB<=3.)return dim*bower(p,c);
    return dim*leafRush(p,c);
  }
`,Yt=()=>new le(4,St,[we,xe,ze,qe],Tt).withLeafMap(he());export{Yt as create};
