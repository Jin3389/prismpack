import{a as i,b as o,c as n}from"./part-SVDVCBTJ.js";import"./part-LT3KCEND.js";import"./part-O6XFWC5A.js";import{e as s,h as f,i as c}from"./part-STTRKBDT.js";import"./part-SXXYK5FG.js";import"./part-K4CUX6EG.js";function L(a){return o+`
const bool recurring=${a?"true":"false"};
float ramp(float p,float a,float b){return clamp((p-a)/(b-a),0.,1.);}
// Interpolating the raw field without the cubic filter keeps the bends angular.
vec4 forkNoise(float p){
  vec4 a=texture2D(uNoise,vec2((p*19.+.5)/256.,.287109375))-.5;
  vec4 b=texture2D(uNoise,vec2((p*48.+.5)/256.,.423828125))-.5;
  vec4 c=texture2D(uNoise,vec2((p*109.+.5)/256.,.724609375))-.5;
  vec4 d=texture2D(uNoise,vec2((p*258.+.5)/256.,.818359375))-.5;
  return .101*a+.053*b+.028*c+.015*d;
}
float pathToGround(float y){
  return -.071-.11*ramp(y,-.013,.039)+.252*ramp(y,.039,.097)-.074*ramp(y,.097,.127)
    +.169*ramp(y,.127,.169)+.088*ramp(y,.169,.176)+.161*ramp(y,.176,.25)
    +.02*ramp(y,.25,.335)-.173*ramp(y,.335,.427)+.076*ramp(y,.427,.443)
    -.377*ramp(y,.443,.538)-.287*ramp(y,.538,.661)-.074*ramp(y,.661,.734)
    +.191*ramp(y,.734,.783)-.046*ramp(y,.783,.82)+.202*ramp(y,.82,.851)
    -.021*ramp(y,.851,.892);
}
float channel(float d,float w){
  float aa=.5*fwidth(d);
  float r=max(w,aa);
  return min(1.,w/r)*bell(d/r);
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier), high=step(3.5,uTier);
  float x=uv.x-.5,y=1.-uv.y;
  float beat=sin(1.47*t+.43*sin(.67*t));
  float leader=advance((t-.119-.252*y)/.095);
  float strike=stroke(t-.113*(1.-y),.328,.404,.694);
  float roll=advance((t-.39-.25*y)/.643);
  float tail=advance((t-.702)/1.204);
  float hot=stroke(t,.288,.525,1.317);
  float contact=stroke(t,.357,.459,.914);
  float spread=stroke(t,.42,.80,1.506);
  // Local clocks are deterministic for a paused scrub. Adjacent event windows
  // never overlap. Only change the geometry when the channel carries no light.
  float gap=4.81-.98*high;
  float first=4.09-.97*high;
  float eventNo=max(0.,floor((t-first+1.023)/gap));
  float wait=.553*sin(2.021*eventNo)+.167*sin(4.4*eventNo);
  float age=t-first-eventNo*gap-wait;
  float salt=fract(.381966*eventNo+.273);
  float scale=.694+.172*high+.122*sin(1.79*eventNo+.51);
  float fall=age-(.144+.037*salt)*y;
  float up=age-.053*(1.-y);
  float old=1.,live=0.,whip=0.,bankGlow=0.,charge=0.;
  if(recurring&&mid>.5){
    old=1.-smoothstep(1.38,2.39,t);
    live=step(2.39,t);
    float lead=advance((fall+.106)/.062);
    float residual=1.-smoothstep(.22,1.21+.23*salt,age);
    float returnHit=stroke(up,.048,.109,.306);
    float flick=stroke(fall,-.06,.026,.216);
    whip=lead*returnHit*scale;
    bankGlow=stroke(age,.076,.176,.677)*scale;
    charge=stroke(age,-.298,.034,.277)*scale;
    strike+=whip;
    hot+=scale*stroke(age,-.092,.158,.824);
    contact+=bankGlow;
    spread+=high*stroke(age,.121,.326,1.048)*scale;
    leader=leader*old+scale*lead*residual*(.57+.34*flick+.41*returnHit);
  }
  float power=.665+.24*mid+.095*high;
  float sky=1.-smoothstep(.095,.426,y);
  float floorLayer=smoothstep(.612,.881,y);
  vec2 p=vec2(x*uAspect,y);
  vec4 drift=turbulence(p*vec2(5.75,6.37)+vec2(.063*t,3.96),.48*t);
  float kick=roll*(.043+.054*high);
  vec2 q=p+.096*drift.zw;
  q+=vec2(.021*t+.06*kick,-.029*t)+vec2(-x,y-.51)*kick;
  vec4 weather=turbulence(q*vec2(8.19,12.71)+vec2(.37,2.01),.596*t);
  vec4 scud=turbulence(q*vec2(19.63,27.57)+1.3*weather.xy+drift.wz,.78*t);
  vec4 grit=sampleField(q*vec2(57.17,81.86)+1.2*scud.zy+1.34*weather.wy);
  float cloud=sat(.49+1.26*weather.w+.87*scud.b+.52*drift.x+.18*grit.a);
  float density=sat(.52+1.07*drift.b+.96*weather.x+.51*scud.a);
  float canopy=y-.126-.099*x+.128*drift.y+.128*weather.r+.042*scud.g+.009*grit.z;
  float crater=y-.878+.095*abs(x)+.093*drift.a+.101*weather.z+.037*scud.r+.011*grit.g;
  float canopyCut=1.-smoothstep(-.053,.044,canopy);
  float bank=smoothstep(-.049,.056,crater);
  vec3 night=vec3(.009,.009,.028);
  vec3 slate=vec3(.246,.32,.473);
  vec3 coal=vec3(.28,.037,.041);
  vec3 copper=vec3(.917,.205,.058);
  vec3 gold=vec3(1.301,.788,.332);
  vec3 heart=vec3(1.21,1.112,.922);
  vec3 col=night+slate*(.29+.71*(canopyCut+bank))*cloud*cloud;
  col+=coal*density*(.176+.779*(sky+floorLayer))*(.38+hot*.35);
  // Cloud motion stays in screen space. A different bolt, never a mirrored
  // picture of the scene, leads the return stroke to a fresh contact point.
  float seed=live*(salt*16.24+1.9);
  float flip=1.-2.*live*(1.-mod(eventNo,2.));
  float yaw=live*(.202*sin(2.46*eventNo+1.47)-.122*y);
  // Compress only the shoulders of the later arcs into the portrait view.
  float rim=max(0.,abs(x)-.31);
  x=(x+live*sign(x)*rim*rim*8.7-yaw)*flip;
  // Perturb the longitudinal coordinate too so shallow forks remain stepped.
  vec4 sidelong=forkNoise(.41+x+seed);
  float scan=y;
  y+=.074*sidelong.r+.037*sidelong.g;
  vec4 n=forkNoise(scan+seed);
  y+=live*(.009*sin(27.*scan+seed)+.008*sin(43.*scan-seed));
  x+=live*(.046*sin(13.41*scan+seed)+.037*cos(9.91*scan-1.67*seed)+.19*n.b);
  float jitter=.0031*sin(47.*y+.92*t);
  float mainX=pathToGround(y)+n.r+jitter;

  float sisterX=mix(mainX,-.075-.221*ramp(y,.059,.112)+.017*ramp(y,.112,.142)-.153*ramp(y,.142,.216)
    +.108*ramp(y,.216,.371)-.102*ramp(y,.371,.399)+.224*ramp(y,.399,.596)+n.g,
    ramp(y,.059,.066));
  float d=x-mainX;
  float e=x-sisterX;
  float end=1.-smoothstep(.868,.924,y+.034*scud.y+.027*weather.x);
  float under=smoothstep(.056,.067,y)*(1.-smoothstep(.334,.546,y+.048*weather.y));
  float third=high*under*(1.-.454*smoothstep(.241,.439,y))*(1.-.21*tail);
  float intensity=leader*power*(.947+1.13*strike+.17*hot-.203*tail+.111*beat+.063*sin(14.33*y-2.15*t));
  float pen=(.0034+.0011*strike+.00087*high)*(1.+live*rim*3.);
  float core=channel(d,pen*(.93+2.2*n.g))*end;
  float twin=channel(e,pen*(.62+1.46*n.b))*third;
  float bloom=falloff(d+.76*n.r,.056)*end+.55*third*falloff(e+.52*n.g,.048);
  float veil=falloff(d+n.r,.19)+.48*third*falloff(e+n.g,.16);
  float focus=bell((y-.113)*9.)+.93*bell((y-.852)*10.);
  float ion=.57+.21*sin(17.21*y-1.77*t+.41*sin(2.31*t))+.22*cloud;
  float echo=mid*roll*(.164+.34*ion);
  float light=power*(.157+.51*hot+.26*strike+echo);
  float surround=light;
  if(recurring&&mid>.5){
    light=old*light+live*leader*(.437+.41*hot+.42*strike);
    float preload=charge*bell((scan-.093)*8.37)*bell((x+.128)*4.41);
    float kickGlow=bankGlow*bell((scan-.856)*10.5)*bell((x+.125)*5.4);
    col+=copper*(preload+.98*kickGlow)*(.14+.87*cloud);
    col+=heart*kickGlow*kickGlow*(.09+.52*density)*.48;
    // Reflected light travels out from the point of impact.
    float wake=stroke(age-.45*abs(x+.114),.071,.229,.751)*scale;
    col+=gold*wake*falloff(crater+.017-.028*weather.z,.017)*(.15+.81*density);
    // Leave a dim, storm-lit horizon during the quiet interval.
    col+=coal*(1.-old)*(.21+.44*ion)*(.35+1.23*density)*(sky+floorLayer);
    col+=slate*(1.-old)*(.13+.42*high)*falloff(canopy+.035,.045)*(.29+.68*cloud);
  }
  col+=coal*veil*light*(.24+.54*density+.42*cloud);
  col+=copper*light*veil*(.32+.62*cloud)*focus*cloud;
  col+=copper*intensity*bloom*(.127+.42*cloud);
  col+=gold*intensity*(falloff(d,.006)*end+.71*third*falloff(e,.004))*.51;
  col+=heart*intensity*(core+twin)*1.41;
  // Branches peel away from the same path at the terminal.
  if(mid>.5){
    float a=mix(d,x-.038-.211*ramp(y,.092,.131)+.03*ramp(y,.131,.155)-.311*ramp(y,.155,.202)+n.w,
      ramp(y,.092,.101));
    float b=mix(d,x+.045+.191*ramp(y,.128,.184)+.029*ramp(y,.184,.205)-.128*ramp(y,.205,.247)+n.g,
      ramp(y,.127,.144));
    float c=mix(d,x+.301-.271*ramp(y,.783,.812)-.029*ramp(y,.812,.823)-.317*ramp(y,.823,.869)+1.31*n.b,
      ramp(y,.784,.801));
    float f=mix(d,x+.149+.153*ramp(y,.845,.866)+.26*ramp(y,.866,.938)+n.w,ramp(y,.845,.861));
    float g=mix(d,x-.436+.182*ramp(y,.252,.284)-.023*ramp(y,.284,.32)+.163*ramp(y,.32,.463)+n.a,
      ramp(y,.256,.273));
    float filaments=channel(a,.0041)*stroke(y,.089,.106,.221)
      +channel(b,.0029)*stroke(y,.126,.146,.231)
      +channel(c,.0051)*stroke(y,.781,.806,.879)
      +channel(f,.0046)*stroke(y,.841,.865,.919)*high
      +channel(g,.0029)*stroke(y,.251,.292,.37);
    float twig=mix(e,x+.408-.149*ramp(y,.213,.248)-n.r,ramp(y,.213,.227));
    filaments+=high*channel(twig,.0021)*stroke(y,.206,.226,.27);
    float twigA=mix(a,x-.319+.079*ramp(y,.158,.178)-n.b,ramp(y,.167,.172));
    float twigB=mix(c,x-.161+.036*ramp(y,.841,.869)-n.g,ramp(y,.839,.855));
    float tips=channel(twigA,.00191)*stroke(y,.164,.172,.199)
       +channel(twigB,.00215)*stroke(y,.838,.854,.891);
    col+=mix(gold,heart,.56)*(filaments*(1.-.323*tail)+tips*high*(1.-.55*tail))*intensity*(.727+.32*strike);
    col+=copper*(falloff(a,.018)*stroke(y,.092,.12,.216)+falloff(c,.022)*stroke(y,.784,.835,.923))*intensity*.286;
  }
  y=scan;
  float response=power*(.31+.398*mid+.29*high)*(.549+hot+.132*beat)*(leader+.64*(1.-old));
  float fringe=falloff(canopy,.012)*(.16+.93*cloud)+falloff(crater,.022)*(.22+.72*density);
  col+=copper*fringe*response*.67;
  col+=gold*response*cloud*cloud*(falloff(canopy,.0018+.23*fwidth(canopy))+falloff(crater,.0016+.23*fwidth(crater)));
  float flash=bell((x+.123)*7.36)*bell((y-.867)*28.)*contact;
  col+=gold*flash*(.13+.49*cloud);
  if(high>.5){
    float weatherFront=canopy+.017+.141*drift.r+.079*scud.z+.018*grit.y;
    float shaft=falloff(weatherFront,.046)*(.43+.86*cloud);
    col+=slate*shaft*(.49+1.16*spread+.18*beat)*leader;
    col+=heart*shaft*falloff(weatherFront,.004)*spread*.57;
  }
  // Delayed, sideways sheet discharge within the bottom bank of cloud.
  if(high>.5){

    float dx=abs(x+.118);
    float field=y-.878+dx*.173-.045*bell((x-.246)*14.2);
    float distal=field+.142*sidelong.x+.061*sidelong.w+.024*weather.b;
    float lateral=stroke(t-.407*dx,.403,.589,1.097)+roll*(.16+.077*sin(2.01*t-.42*dx)+.111*cloud);
    lateral=old*lateral+live*stroke(age-.264*dx,.086,.217,.796)*scale;
    float wall=sat(.41+1.18*scud.r+.62*weather.b);
    col+=coal*lateral*falloff(field,.064)*(.36+1.64*wall);
    col+=copper*lateral*falloff(distal,.026)*(.18+.316*wall);
    col+=gold*lateral*channel(distal,.00146)*(.19+.34*wall);
  }
  // Partially mask the ionized fringes behind moving cloud banks.
  float frontEdge=canopy+.013+.074*weather.a+.032*scud.z+.037*drift.x;
  float blocked=1.-smoothstep(-.062,.009,frontEdge);
  blocked+=smoothstep(.001,.072,crater-.037*weather.a+.043*scud.z);
  vec3 occluder=night+slate*cloud*(.19+.39*density)+coal*surround*(.32+1.23*density);
  col=mix(col,occluder,blocked*(.21+.58*cloud-.18*strike));
  if(high>.5){
    float secondary=weather.b+.72*scud.x+.23*grit.b;
    float jets=falloff(crater+.033+.038*secondary,.022);
    float sail=bell((crater+.079+.047*secondary)*17.5);
    col+=roll*slate*(sail*.82+jets*.54)*(.31+.64*cloud);
    col+=gold*jets*roll*falloff(crater+.035+.028*secondary,.003)*(.22+.33*density);
  }
  float Y=dot(col,vec3(.29,.58,.13));
  col=mix(col,vec3(1.1,.964,.825)*Y,.78*smoothstep(.51,1.48,Y));
  return col*(.095+.905*smoothstep(.0,.139,uv.y))*(1.-.53*smoothstep(.927,1.,uv.y));
}
`}var d=L(!0);var h=o+`
vec2 roller(vec2 p, vec2 centre, float radius, float turn){
  vec2 d=p-centre;
  float s=turn*exp2(-dot(d,d)/(radius*radius));
  float a=cos(s),b=sin(s);
  return centre+mat2(a,b,-b,a)*d;
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=(uv.x-.5)*.5;
  float y=uv.y-uCard.w-.071;
  float lower=1.-smoothstep(.23,.67,uv.y);
  float age=t-.362*lower;
  float load=stroke(t,.0,.326,.491);
  float hit=stroke(age,.316,.74,1.386);
  float crash=stroke(age,.61,.97,1.74);
  float roll=smoothstep(.298,1.096,age);
  float settle=smoothstep(.948,1.87,age);
  float pull=advance((age-.361)/.791);
  float wind=sin(1.46*t+.53*sin(.76*t)+1.7*lower);
  float travel=.308*pull+.048*t+.059*smoothstep(.793,1.674,age)+.021*wind;
  vec2 p=vec2(x,y);
  vec4 mist=turbulence(p*vec2(4.1,5.26)+vec2(.033*t,.12),t*.51);
  vec4 dust=turbulence(p*vec2(8.54,11.3)+mist.xy*1.83+vec2(.73-.072*t,.42),.72*t);
  float ash=sat(.47+1.05*mist.g+.75*dust.z);
  vec3 dark=vec3(.014,.009,.032);
  vec3 cold=vec3(.182,.243,.342);
  vec3 coal=vec3(.283,.052,.04);
  vec3 fire=vec3(1.11,.244,.037);
  vec3 sun=vec3(1.19,1.02,.577);
  vec3 color=mix(dark,cold,.81*ash*ash);
  float front=age-.335-.945*(x+.25);
  float strike=stroke(front,-.107,.156,.467);
  float spread=advance((front+.158)/.34);
  float strength=spread*(.286+.157*mid+.14*high+.062*wind+.55*strike);
  // Rolling billow, tilted into the prevailing wind. The tail flows
  // through the camera frame as the head advances then settles.
  float summit=-.335+.397*roll+.049*high+.018*wind-.069*settle;
  float shear=.012*sin(6.87*x-.728*t)-.012*load+.093*mist.r+.052*dust.z;
  float span=.056+.01*mid+.009*high;
  vec2 q=vec2(x-.096*dust.g-.341*y,y-.085*x-shear+.006*high);
  float torque=(.24+1.22*roll+.33*mid+.921*high+.46*crash+.284*wind);
  q=roller(q,vec2(summit,-.004),span,torque);
  q=roller(q,vec2(summit-.22,.032),.077,-.326*torque);
  // The pressure wave reaches the closer ash last.
  float base=uv.y-uCard.y+.075-.097*x+.37*x*x+.044*dust.z+.056*mist.w;
  vec2 low=roller(vec2(x,base),vec2(summit-.166,-.014),.067,-.391*crash-1.16*roll);
  vec2 flow=mix(q,vec2(low.x,-low.y),lower);
  vec2 stream=flow-vec2(travel,0.);
  vec4 gas=turbulence(stream*vec2(4.92,13.76)+vec2(1.73,3.56)+mist.xw*.42,.67*t);
  vec4 flame=turbulence(stream*vec2(10.9,31.52)+1.32*gas.xy+.593*dust.ba,.97*t);
  vec4 lace=sampleField(stream*vec2(28.1,71.1)+gas.rb*3.4+flame.rg*2.1);
  float hot=sat(.56+1.19*gas.y+.72*flame.r+.31*lace.b);
  float fold=.127*gas.x+.061*flame.b+.019*lace.x;
  float slope=flow.y+fold+.029*mist.a;
  vec2 lining=(p-vec2(.5*travel,.0))*vec2(7.93,24.8)+vec2(1.23,4.61)+.92*mist.xz;
  vec4 edge=turbulence(lining+.74*dust.yw, .787*t);
  float fiber=sampleField(vec2(2.8,3.9)*lining+edge.rb*2.1).r;
  slope+=.045*edge.z+.022*fiber;
  float fall=1.-smoothstep(.094,.34,-flow.y);
  float marrow=sat(.42+.89*edge.g+1.44*mist.r+.67*dust.x);
  // Thin independent wisps cut across the bulk flow.
  vec2 skim=vec2(x-1.26*travel-.039*t,y-.241*x+.052*edge.a+.063*dust.r);
  vec4 veil=turbulence(skim*vec2(11.14,61.5)+edge.gr*.81,.82*t);
  vec4 streak=sampleField(skim*vec2(39.,232.)+veil.ba*3.41);
  float wisp=veil.r+.32*streak.a;
  float curl=sat(.45+1.5*veil.g+.69*fiber);
  slope+=.068*wisp+.042*edge.g;
  float band=bell(slope*17.);
  float socket=falloff(slope,.017);
  float lip=falloff(slope,.0014+.17*fwidth(slope));
  float rising=1.-smoothstep(.0,.041,slope);
  float bank=sat(.41+.99*gas.z+.83*flame.y+.38*lace.w);
  float force=strength*(1.-(.57-.164*mid-.161*high)*lower);
  float ribbon=y+.331-.16*x-.156*mist.a-.096*dust.z-.061*edge.w;
  float middle=falloff(ribbon,.132);
  color+=middle*spread*(cold*bank+.51*coal*marrow)*(.29+.22*high+.61*strike);
  float flash=falloff(front-.127+.094*dust.x+.079*edge.y,.046);
  color+=flash*(.11+high*.56)*(.19*sun*marrow+.61*fire*ash);
  color+=coal*spread*marrow*(.24+.34*mid+.39*hit)*fall;
  float pressure=bell((slope+.04+.13*gas.z+.073*flame.z+.016*lace.g)*12.);
  float firebox=bell((slope+.014+.093*gas.w+.053*flame.a+.019*lace.b)*28.);
  color+=coal*pressure*force*(.47+1.21*bank);
  color+=fire*firebox*force*bank*bank*.97;
  color+=sun*firebox*firebox*force*hot*hot*.67;
  float shade=bell((slope-.047)*14.);
  color+=cold*shade*bank*spread*(.77+.689*mid+.41*strike);
  color*=1.-.26*band;
  color+=coal*(.16+.57*band+.94*rising*socket+.25*shade)*force;
  color+=fire*(.27*band+.61*socket)*force*(.19+1.12*hot+.55*veil.z);
  color+=sun*(lip*(.051+.63*hot)+socket*hot*hot*.76)*force;
  if(mid>.5){
    float tongue=slope+.038+.089*gas.a+.035*flame.g+.019*lace.y;
    float braid=falloff(tongue,.003+.32*fwidth(tongue));
    color+=fire*force*(.24*falloff(tongue,.019)+.67*braid)*rising*bank;
    color+=sun*force*braid*hot*hot*rising*.66;
  }
  if(high>.5){
    // Backlit smoke is peeled off a faster, closer sheet of wind.
    vec2 drift=vec2(x-1.61*travel,base);
    vec4 scud=turbulence(drift*vec2(6.73,29.1)+.87*dust.ra,.92*t);
    float eddy=base+.061+.59*x*x-.073*x+.148*scud.z+.044*edge.b+.013*fiber;
    float steam=falloff(eddy+.027,.032);
    float push=stroke(front,.055,.313,.691);
    float gleam=sat(.42+1.21*scud.y+.31*fiber);
    float closeLight=spread*(.84+.57*push+.19*wind);
    color=mix(color,.63*dark+cold*.62*ash,(.35+.29*gleam)*steam*closeLight);
    color+=cold*falloff(eddy,.022)*gleam*closeLight*1.48;
    color+=fire*falloff(eddy+.014+.032*scud.r,.009)*gleam*gleam*closeLight*1.19;
    float swell=flow.y-.091-.021*wind+.115*gas.w+.054*flame.r+.023*lace.g+.088*wisp;
    color+=cold*falloff(swell,.029)*spread*(.21+.73*hot);
    color+=sun*falloff(swell,.009)*bank*bank*force*.48;
    color+=fire*falloff(swell+.022,.013)*hot*force*.32;
  }
  float soot=falloff(slope+.057-.189*edge.w-.051*fiber,.032);
  float backlight=sat(.37+1.26*edge.a+.61*fiber);
  color*=1.-soot*backlight*.76;
  color+=fire*force*falloff(slope+.037-.189*edge.w-.043*fiber,.006)*backlight*.37;
  float rift=bell((y-.23*x-.019+.095*veil.b+.016*streak.r+.067*dust.g)*36.);
  color+=rift*fire*force*(.21+1.02*curl+.58*veil.r);
  float tear=smoothstep(.016,.298,wisp-.26*edge.r)*band;
  color=mix(color,dark+cold*ash,tear*.59);
  color+=fire*force*falloff(flow.y-.086*veil.z,.034)*curl*curl;
  color*=.92+.144*fiber+.193*veil.a;
  color+=coal*bell((x+.243)*12.)*load*(.51+ash);
  float lum=dot(color,vec3(.33,.51,.16));
  color=mix(color,lum*vec3(1.09,.97,.759),.82*smoothstep(.458,1.33,lum));
  return color*(.16+.84*smoothstep(.0,.167,uv.y))*(1.-.51*smoothstep(.901,1.,uv.y));
}
`;var p=a=>o+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  vec2 xy=(uv-.5*(uCard.xy+uCard.zw))*vec2(uAspect,1.);
  float turn=.154*t+.049*sin(.82*t);
  float swell=sin(1.17*t+.21*sin(.84*t));
  float start=advance((t-.027)/.71);
  float surge=stroke(t,.21,.68,1.42);
  float circuit=advance((t-.382)/1.042);
  float ignite=stroke(t,.61,1.13,1.94);
  float pressure=start*(.62+.43*surge+.156*high+.058*swell);
  vec3 coal=vec3(.012,.007,.028);
  vec3 oxide=vec3(.285,.056,.075);
  vec3 flame=vec3(1.17,.37,.11);
  vec3 gold=vec3(1.268,.925,.527);
  vec4 cloud=turbulence(xy*vec2(5.51,6.16)+vec2(1.7,.36),.59*t);
  vec4 smoke=turbulence(xy*vec2(13.,9.)+1.56*cloud.yw,.74*t);
  float haze=sat(.52+cloud.r+1.21*smoke.y);
  vec3 col=coal+vec3(.068,.063,.156)*(.08+.7*haze*haze);
  // Sheared orbit. Follow its near and far sides without wrapping a texture.
  float sx=clamp(.478/uAspect,.74,1.21);
  vec2 arc=vec2(xy.x*sx-.085*xy.y,(xy.y+.008)*.635);
  float rho=length(arc);
  vec2 unit=arc/max(.016,rho);
  float a=turn+.48*start+.61*circuit;
  vec2 rot=mat2(cos(a),sin(a),-sin(a),cos(a))*unit;
  vec4 field=turbulence(vec2(8.4*rot.x-2.7*rot.y,32.*rho)+.82*smoke.wy,.69*t);
  float run=t-.245-.82*(.5-.5*unit.y)-.19*unit.x;
  float spread=advance((run+.061)/.56);
  float rush=stroke(run,-.067,.244,.68);
  float lane=rho-.219+.038*cloud.z+.024*field.b;
  float tint=sat(.38+.94*field.r+.75*smoke.a);
  float energy=mid*(.378*spread+.549*rush)*(.53+.39*high);
  col+=(oxide+.084*vec3(.76,.34,.49))*energy*falloff(lane,.068)*(.14+.91*haze);
  col+=flame*tint*energy*(.31*falloff(lane,.014)+.62*falloff(lane+.033*field.a,.004));
  col+=gold*energy*falloff(lane+.021*field.z,.0017)*sat(1.24*field.r+.29*smoke.x);
  // An opaque cooling surface with a moving, oblique terminator.
  float headroom=clamp(1.-uCard.w,.15,.26);
  float radius=min(.40*headroom,.052+.012*mid+.013*high);
  vec2 body=vec2(xy.x+.026,uv.y-uCard.w-.46*headroom);
  float r=length(body);
  vec2 n=body/max(r,.001);
  float d=r-radius;
  float lit=sat(.53+.5*dot(n,vec2(.771,-.635)));
  float gate=advance((t-.173*(1.-n.x)-.053)/.45);
  vec2 spin=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*n;
  vec4 cor=turbulence(spin*4.71+vec2(d*31.,d*11.)+.53*smoke.xy,.86*t);
  float radiance=gate*(.413+.592*lit+.45*surge+.08*swell);
  float corona=d+.028*cor.y+.014*smoke.b;
  col+=oxide*radiance*falloff(d,.092)*(.125+.861*haze);
  col+=radiance*flame*(.21*falloff(d,.021)+.68*falloff(corona,.007)*sat(.45+cor.a));
  if(mid>.5){
    float curl=d-.016-.018*lit+.074*cor.z+.019*field.g;
    float lace=falloff(curl,.004+.32*fwidth(curl));
    col+=radiance*(flame+.16*gold)*lace*sat(.35+1.52*cor.g)*lit*(.74+.26*high);
  }
  if(high>.5){
    // Heated magnetic arcs traverse the sky tangentially to the rim.
    vec2 q=mat2(.952,-.306,.306,.952)*(body*vec2(max(1.,.456/uAspect),max(1.,.20/headroom)));
    float loopX=q.x+.018*sin(.6*t);
    float lens=q.y+.139*loopX*loopX;
    float path=length(vec2(loopX,lens*2.3))-.18;
    float plait=path+.023*cor.b+.038*smoke.a;
    float bend=plait+.034*field.r;
    float beam=advance((t-.19-.8*loopX)/.681);
    float bright=beam*(.57+.41*surge+.1*swell)*sat(.57+cor.x+smoke.z);
    float live=.165*falloff(plait,.019)+.11*falloff(bend,.038);
    float contour=plait+.014*cor.y+.013*field.b;
    vec3 arcLight=mix(flame,gold,lit)*bright;
    col+=arcLight*(live+.48*falloff(plait,.003+.36*fwidth(plait))+
        .51*falloff(contour,.0015+.35*fwidth(contour))*sat(.37+field.r+2.19*cor.y));
    col+=oxide*bright*falloff(path,.071);
  }
${a}  col+=radiance*mix(flame,gold,lit)*falloff(d,.00131+.0022*lit)*2.;
  col+=gold*pressure*falloff(d,.00131)*bell((n.x-.787)*4.)*lit;
  float pathstar=bell(length(body-radius*vec2(.802,-.597))*53.);
  col+=gold*pathstar*pressure*(.29+.42*surge);
  // A near, foreshortened mantle. Heat is carried sideways through a broad
  // band and caught by its raised lip, then cools without a second burst.
  float b=uv.y-uCard.y+.053+1.45*xy.x*xy.x-.197*xy.x;
  float shift=.363*circuit+.103*t;
  vec2 q=vec2(xy.x*7.44+shift,b*28.17+.14*sin(7.4*xy.x+turn));
  vec4 pool=turbulence(q+cloud.zy*.75,.664*t);
  vec4 scale=sampleField(q*3.86+pool.xz*2.41);
  float front=b+.016*pool.x+.005*scale.r;
  float light=circuit*(.32+.33*mid+.17*high+.53*ignite+.054*sin(1.21*t));
  light*=mix(.52*bell(9.*xy.x),1.,mid);
  float hot=sat(.56+1.35*pool.g+.64*scale.z);
  float rock=front+.034+.069*pool.a+.011*scale.a;
  float under=falloff(rock,.008);
  float cut=falloff(rock,.0018+.39*fwidth(rock));
  vec3 mantle=coal+vec3(.152,.12,.178)*sat(.41+1.28*pool.b+.53*scale.g);
  mantle+=light*oxide*falloff(front,.058)*(.29+1.08*hot)*sat(.36+1.3*pool.y+.53*scale.r);
  mantle+=mid*light*hot*falloff(front,.059)*(.25*oxide+flame*(.34*under+.66*cut));
  if(high>.5){
    float ridge=front+.069+.132*pool.b+.018*scale.a+.018*sin(13.*xy.x+turn);
    float goldHeat=sat(.31+1.15*pool.y+.4*scale.a+.3*sin(18.*xy.x-turn));
    mantle+=light*goldHeat*(.16*oxide+.258*flame*falloff(ridge,.011)+.88*gold*falloff(ridge,.00163+.27*fwidth(ridge)));
  }
  col=mix(mantle,col,smoothstep(-.0018,.002,front));
  col+=light*oxide*falloff(front,.058)*(.22+.47*haze);
  col+=light*flame*falloff(front,.013)*(.17+.23*hot);
  col+=light*mix(flame,gold,hot)*falloff(front,.0016+.31*fwidth(front))*(.66+1.06*hot);
  float peak=max(col.r,max(col.g,col.b));
  col=mix(col,peak*vec3(1.,.82,.62),.922*smoothstep(.86,2.15,peak));
  return col*(.205+.795*smoothstep(.012,.17,uv.y))*(1.-.34*smoothstep(.92,1.,uv.y));
}
`;var u=p(`  // Relate the limb and each frequency band to the actual pixel footprint.
  float pixel=max(length(vec2(dFdx(d),dFdy(d))),.00001);
  float aa=max(.00062,.81*pixel);
  if(d<aa){
    vec2 disk=body/radius;
    float z=sqrt(max(0.,1.-dot(disk,disk)));
    vec2 basis=vec2(dot(disk,vec2(.765,-.644)),dot(disk,vec2(.644,.765)));
    // The compressed long axis rolls behind the limb. Its tangent is aligned
    // with the oblique terminator rather than the screen grid.
    vec2 skin=vec2(.89*basis.x-.38*z,basis.y+.39*turn+.13*z*sin(turn));
    float footprint=pixel/radius;
    float detail=smoothstep(.085,.29,z)*(1.-smoothstep(.012,.041,footprint));
    vec4 belts=sampleField(skin*vec2(3.25,1.34)+vec2(-.3,.57));
    vec2 coord=skin+vec2(.135,.287)*belts.zy;
    vec4 strata=sampleField(coord*vec2(8.4,3.3)+.46*belts.wy+.019*t);
    vec2 veinUV=coord*vec2(17.8,7.4)+1.72*strata.zw+.62*belts.xz;
    vec4 veins=sampleField(veinUV+.031*t);
    float textureMix=detail*(1.-smoothstep(.009,.024,footprint));
    vec4 thread=sampleField(mat2(1.98,-1.31,1.31,1.98)*veinUV+1.52*veins.xw);
    float clouds=.474*belts.x+.314*strata.w+.204*veins.g*detail+.081*thread.r*textureMix;
    float twist=.143*belts.w+.164*strata.b+.104*veins.a*detail+.026*thread.b*textureMix;
    float sun=basis.x-.654*z+twist;
    float edge=1.-z;
    float glancing=edge*edge;
    vec3 night=coal*.58+vec3(.06,.059,.089)*(.203+.91*edge+.35*z+1.63*clouds);
    night+=vec3(.147,.133,.193)*glancing*(.74-.34*basis.x);
    night+=vec3(.059,.058,.097)*(.42+.33*basis.y+.19*clouds)*smoothstep(-1.35,-.29,sun);
    // Thin folds catch reflected light on the cooler face.
    float layer=.42*skin.x+.036*belts.b+.037*strata.r+.027*veins.b*detail+.014*thread.g*textureMix;
    float fold=falloff(layer+.213,.044)+.72*falloff(layer+.077,.023);
    night+=vec3(.038,.044,.069)*fold*(.34+.77*z+.62*clouds);
    float penumbra=smoothstep(-.54,.48,sun);
    vec3 shell=night+pressure*oxide*penumbra*(.656+.57*clouds);
    float blaze=smoothstep(-.01,.61,sun+.072*clouds);
    float border=falloff(sun-.101,.084+.137*surge+.55*footprint);
    shell+=pressure*flame*(blaze*.36+border*(.27+.163*clouds+.092*surge));
    shell+=pressure*mix(flame,gold,.42)*falloff(sun-.066-.05*veins.g*detail,.013+.86*footprint)*(.23+.22*clouds);
    float scatter=.048*belts.y+.071*strata.g+.058*veins.g*detail+.036*thread.g*textureMix;
    float lip=falloff(sun+.132+scatter,.022+footprint);
    float specks=sat(.226+.39*strata.y+.42*veins.w*detail+.37*thread.x*textureMix);
    shell+=pressure*flame*lip*specks*.44;
    shell+=pressure*flame*lit*falloff(d,.0046);
    col=mix(shell,col,smoothstep(-aa,aa,d));
  }
`);var g=o+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=(uv.x-.5)*.5;
  float y=uv.y-.5*(uCard.y+uCard.w);
  float side=smoothstep(-.092,.12,x);
  float h=y+.367;
  float inhale=stroke(t,.0,.234,.405);
  float punch=advance((t-.302-.077*side)/.695);
  float wake=advance((t-.602)/.71);
  float relax=advance((t-.86)/1.48);
  float wind=sin(1.84*t+.52*side+.36*sin(t*.91));
  float drive=.223*t+.524*punch+.147*wake;
  float u=h-.083*side;
  float contact=t-.24-.568*h-(.126*high+.051)*side;
  float open=advance((contact+.093)/.206);
  float hit=stroke(contact,-.041,.093,.393);
  float lift=stroke(contact,.04,.29,.56);
  float spread=smoothstep(-.023,.274,h);
  vec2 q=vec2(x,h);
  vec4 sky=turbulence(q*vec2(6.42,5.75)+vec2(2.71,.051*t),t*.48);
  vec4 cloud=turbulence(q*vec2(13.1,10.3)+1.53*sky.yw+vec2(.03*t,.142*t+.47*wake),t*.71);
  float veil=sat(.44+1.05*sky.x+.78*cloud.y);
  vec3 cold=mix(vec3(.009,.006,.021),vec3(.185,.195,.287),veil*veil);
  vec3 ember=vec3(.273,.045,.05);
  vec3 red=vec3(1.082,.217,.046);
  vec3 gold=vec3(1.36,1.02,.552);
  vec3 col=cold*(.69+.48*mid);
  // Upper flames lean with the wind. Bottom third of the print hides
  // the ignition point, so the pushed-out front is visible even in profile.
  float bend=.021*sin(13.2*h-2.11*t)+.019*sin(7.6*h+1.27*t);
  float lean=smoothstep(.395,.926,h);
  float foot=bell((h+.01)*14.);
  float axis=x+.018-bend-.112*lean+.033*sky.g;
  float a=sqrt(axis*axis+.00062);
  float outflow=.166+.007*side+.018*wind+.005*hit;
  float path=outflow*(.26+.74*spread)-lean*(-.048+.188*side);
  float dx=a-path;
  vec2 flow=vec2((x-bend*1.31-.084*lean)-.095*(side-.5)*spread,u-drive);
  vec4 gas=turbulence(flow*vec2(11.73,4.39)+vec2(1.704,2.46)+.53*sky.zw,t*.62);
  vec4 burn=turbulence(flow*vec2(25.14,8.65)+1.62*gas.yx+.52*cloud.rb,t*.96);
  vec4 smoke=sampleField(flow*vec2(56.15,22.82)+1.85*burn.yz+1.63*gas.xy);
  float foam=.102*gas.x+.055*burn.z+.016*smoke.x;
  float ridge=dx+foam;
  float hot=sat(.55+1.27*gas.y+.73*burn.r+.21*smoke.b);
  float feed=(.62+.38*mid)*(1.-(.73-.73*high)*side);
  float rip=bell(12.8*dx);
  float core=bell((axis+.085*gas.z)*8.4);
  float body=.139*core+.31*rip;
  float press=bell((h+.016)*26.)*(.63+.58*core);
  float height=.451+.139*mid+.103*high+.084*wind+.225*hit+.36*gas.a+.22*burn.g-.047*side;
  float breaks=1.-smoothstep(.0,.252,h-height);
  float flash=open*breaks*(.24+.296*mid+.096*high+.57*hit);
  float strength=flash*feed*(.665+.309*hot-.192*relax);
  float base=press*(.34+inhale+.6*hit+.157*wind);
  col+=ember*base*(.42+.926*hot)+gold*base*hot*hot*.72;
  col+=ember*open*body*(.62+.66*hot+.53*hit)*breaks;
  float back=bell((ridge+.047+.059*gas.b)*14.);
  col+=ember*back*strength*(.37+.48*hot);
  float width=.012+.003*hit+.006*mid+.004*high;
  float tongues=width-abs(ridge)+.046*burn.x+.032*gas.a+.012*smoke.a;
  float flame=smoothstep(-.027,.052,tongues);
  float trace=tongues-.023+.024*gas.r-.016*burn.z;
  col+=red*strength*flame*(.369+1.01*hot);
  col+=gold*strength*flame*flame*hot*hot*1.5;
  col+=gold*strength*falloff(trace,.0019+.29*fwidth(trace))*hot*.82;
  if(mid>.5){
    float tip=falloff(ridge-.014+.057*burn.b+.026*smoke.a,.008);
    col+=red*tip*strength*(.17+.45*hot);
    float fold=dx-.056+.10*sky.b+.041*cloud.x;
    col+=vec3(.327,.311,.427)*falloff(fold,.038)*(.52+.64*lift)*veil*open;
    col+=ember*falloff(fold-.018,.022)*(.28+.9*lift)*open;
  }
  if(high>.5){
    float deep=axis+.048*gas.x+.074*sky.w+.043*cloud.z-.034;
    float pulse=stroke(t,.49+.43*h,.67+.43*h,1.18+.43*h);
    float far=wake*(.146+.063*wind)+.42*pulse;
    col+=ember*far*bell(deep*10.2)*(.34+1.32*hot);
    float coreHeight=y-.279;
    float cord=deep+.057*gas.a+.032*burn.z-.039*lean;
    float flamelet=bell((cord+.022)*20.)*smoothstep(-.162,.119,coreHeight)*(.27+.91*hot);
    float summit=stroke(t,.625,.949,1.501)+wake*(.505+.137*wind);
    col+=red*flamelet*summit*1.43;
    col+=gold*flamelet*summit*falloff(cord+.011*smoke.b,.006)*1.62;
    float split=h+.061+.108*cloud.b+.037*burn.z+.021*smoke.w-1.83*x*x;
    float edge=falloff(split,.004+.21*fwidth(split));
    col+=vec3(.43,.45,.61)*falloff(split,.019)*(.39+.32*veil)*wake*(1.-.31*relax);
    col+=gold*edge*wake*hot*(1.-.54*relax);
    float flume=bell((dx+.071+.062*gas.y+.025*burn.a)*24.);
    col+=red*flume*strength*(.07+.36*hot)*(.52+lift);
  }
  float fuel=h+.037+.092*cloud.r+.066*burn.b+.022*smoke.w-.96*x*x+.09*sky.a;
  col+=gold*falloff(fuel,.0023+.21*fwidth(fuel))*(base+.089)*(.17+hot*hot);
  col+=red*falloff(fuel,.025)*base*.88;
  float swash=fuel+.017+.076*gas.r-.039*burn.r+.014*smoke.y;
  col+=red*falloff(swash,.012)*foot*(.102+.42*hot);
  col=mix(cold,col,smoothstep(-.11,-.001,fuel));
  if(high>.5){
    float recoil=stroke(t,.492,.82,1.52)+wake*(.43+.14*wind);
    float wave=h+.074+1.07*x*x+.077*cloud.g+.039*sky.x+.021*smoke.z-.034*lift;
    col+=vec3(.211,.249,.334)*recoil*falloff(wave,.025)*(.56+.48*veil);
    col+=ember*recoil*falloff(wave,.018)*(.16+.51*hot);
  }
  float tail=axis+.024+.037*sky.y+.061*gas.z+.049*burn.a+.018*smoke.w;
  float distant=bell(tail*11.9)*(1.-smoothstep(.09,.256,abs(y-.288)));
  col+=cold*2.18*distant*(.37+.65*open);
  col+=vec3(.165,.192,.225)*falloff(tail-.049,.011)*distant*(.39+.43*lift)*veil;
  // The second stroke shoots clear of the first and tapers into hot filaments.
  float lash=x-(side-.5)*.26-.045*h+.049*gas.x+.037*burn.b+.009*smoke.r;
  float spike=hit*mid*feed*(.57+.38*high);
  float curl=bell((lash-.033)*28.);
  col+=red*spike*curl*hot;
  col+=gold*spike*falloff(lash-.016-.036*gas.a,.0033+.3*fwidth(lash))*(.4+hot);
  col+=ember*open*curl*(.16+.37*hot);
  // After the kick the heat is banked behind cool smoke. Leave the tip speed alone.
  float rest=relax*(.073+.096*foot+.056*body);
  col=mix(col,cold*.78,rest);
  float value=dot(col,vec3(.31,.55,.14));
  col=mix(col,vec3(1.07,.964,.813)*value,.73*smoothstep(.39,1.51,value));
  return col*(.11+.89*smoothstep(.016,.156,uv.y))*(1.-.54*smoothstep(.923,1.,uv.y));
}
`;var v=`
vec3 loftedCinders(vec2 flow,float t,vec3 ember,vec3 incandescent){
 vec4 r=texture2D(uNoise,(floor(flow)+.5)/256.);
 vec2 d=fract(flow)-.5-(r.xy-.5)*.56;
 float fire=.5+.5*sin(6.283*r.x+t*(.51+.82*r.y));
 float reach=r.w*r.w;
 float width=.037+.026*r.w;
 float pixel=max(fwidth(flow.y),.001);
 float spread=width*width+.135*pixel*pixel;
 vec2 q=vec2(d.x-.19*d.y,d.y);
 float tail=max(0.,-q.y);
 q.y+=tail*(.19+.38*reach);
 float k=dot(q,q)/spread;
 float core=exp2(-k)*width*width/spread;
 float halo=.102*exp2(-.21*k);
 float burn=smoothstep(.62,.98,r.z)*(.31+.64*fire+.16*reach);
 float feather=1.-smoothstep(.024,.047,dot(d,d));
 return (mix(ember,incandescent,.56+.44*fire)*core+ember*halo)*burn*feather;
}`;var m=`  const vec3 hotAsh=vec3(1.,.315,.037);
  const vec3 ruby=vec3(.97,.045,.009);
  const vec3 sunCore=vec3(1.07,.92,.62);
`,y=`  // The advancing front cuts a channel in fixed rock. Broad planes near
  // the eye carry fine branching hot edges, with a dark brittle core.
  vec3 magma(vec2 p,Cast c,float vent,float strength,float sweep){
    float y=p.y,t=c.t;
    vec2 stoneUV=vec2(p.x*9.,y*18.)/(.69+2.42*y);
    stoneUV.x+=c.s;
    vec4 rock=forgeFlow(stoneUV);
    vec4 fill=dTap(stoneUV*3.11+vec2(.37*t,-.25*t)+1.36*rock.xz);
    float crust=abs(rock.x*.67+rock.w*.33-.485);
    float cracks=dSoft(crust*66.);
    float channels=dLobe((crust-.047)*31.);
    float halo=dSpot(vec2((p.x-vent)*5.1,(p.y-.145)*6.1));
    float vein=dLobe((p.x-vent+.093*(rock.y-.5))*18.);
    float scan=dLobe((p.y-.164+.067*(rock.z-.5))*31.);
    float near=mix(vein,scan,sweep);
    if(uB==.0){
      float crease=p.x-vent+.112*(rock.z-.5)-.67*(y-.159);
      near=dLobe(crease*59.)*(.23+.86*scan);
    }else if(uB==2.||uB==3.){
      near=cracks*(.15+.31*strength);
    }
    float heat=.101+.183*halo+.08*c.full+.142*c.high;
    heat+=(.19+.68*strength)*near*(.51+.49*halo);
    float glow=heat*(.52+.63*fill.r+.47*rock.g);
    float strike=glow*(.8+.67*near);
    float stone=.128*channels*glow+.053*rock.w;
    vec3 bed=vec3(.088,.027,.033)*rock.z+stone*ruby;
    bed+=forgeMetal(min(1.41,strike),fill.g)*(.35*channels+.92*cracks);
    bed+=brFlame(min(1.1,glow))*(.19+.55*cracks+.33*near)*(.18+.96*channels);
    if(uB==.0){
      float diff=p.x-vent-.67*(y-.159)+.047*(rock.y-.49);
      float spark=dLobe(diff*276.)+dSoft(diff*53.)*.38;
      bed+=brFlame(.23+.84*strength)*spark;
      bed+=sunCore*dSpot(vec2(diff*59.,(y-.15)*78.))*strength*c.full;
    }else if(uB==2.||uB==3.){
      float fracture=dLobe((rock.w-.42)*56.);
      float cooling=dLobe((rock.y-.54)*82.);
      bed+=brFlame(.52+.28*strength)*(.41+.76*halo)*(fracture+c.full*.61*cooling);
    }
    return bed*dFall(.189,.389,y)*(.49+.36*c.full+.15*c.high);
  }
`,b=`${v}
  // The vent is fixed in the rock. A pressure change is seen first at its
  // foot, then at the crown and finally on the spreading outer lip.
  float ventPressure(Cast c,float delay){
    float a=c.lapse-delay;
    float load=envelope(a,.49,1.15);
    float residual=envelope(a-.57,.49,.97)*c.full;
    if(uB==11.||uB==13.||uCut==11.)residual+=.37*envelope(a-.51,.24,.61);
    float refill=envelope(c.cycle-delay,.63,1.36)*c.rest;
    return .89*load+.32*residual+(.21+.67*c.high)*refill;
  }
  vec3 plume(vec2 p,Cast c,float vent,float late,float echo){
    float x=p.x/uAspect;
    float t=c.t;
    float lean=(c.aim-.5)*.192+.043*sin(.89*t+c.s);
    float center=vent/uAspect+lean*(.82+.28*echo);
    float span=.292+.144*c.full+.141*c.high;
    float dx=(x-center)/span;
    float w=dx+.074*echo;
    float distance=sqrt(w*w+.0225);
    float charge=ventPressure(c,.133+.17*distance+.209*echo);
    float crest=.853+.074*charge+.014*c.rise+.015*sin(1.33*t+c.s)-.055*echo;
    float path=crest-(.157-.048*charge)*w*w+.038*w*(1.-2.*echo);
    float dy=p.y-path;
    // Both shoulders peel outwards. Do not transport the whole arc sideways.
    vec2 dir=vec2(.94*distance-.38*t+echo*3.,dy*7.6-.69*t+.38*w);
    vec4 f=forgeFlow(dir*2.23+vec2(c.s+.14*w,0.));
    vec4 q=dTap(dir*vec2(6.,8.)+1.81*f.xz);
    float d=dy-.085*(f.y-.55)-.021*(q.x-.5);
    float e=dLobe(w*1.32);
    float reach=.61+.27*e+.18*charge;
    float thread=dLobe(d*(66.+64.*q.w));
    float neck=dLobe((d+.009)*32.)*smoothstep(.233,.596,f.x+.22*q.g);
    float heat=reach*(.19+.51*f.z+.29*q.b+.23*charge);
    float curl=dLobe((d-.026-.035*(q.g-.5))*79.)*smoothstep(.39,.71,f.z);
    vec3 ribbon=brFlame(heat)*(.54*neck+thread*1.14)+ruby*dLobe(d*14.)*.29;
    ribbon+=hotAsh*curl*(.22+.45*charge)*c.full;
    // Thin hot filaments follow the ascending gas. Recessed channels
    // between them stay dark even at maximum pressure.
    vec4 coal=dTap(dir*vec2(18.,11.)+.83*q.xy+.56*f.yz);
    float ridge=d+.012*(q.x-.5)+.006*(coal.r-.5);
    float vein=dLobe((ridge-.007)*379.)*smoothstep(.18,.74,coal.z+.31*f.z);
    float furrow=dLobe((ridge+.011)*181.)*(.22+.55*coal.x);
    ribbon*=1.-.56*furrow;
    ribbon+=sunCore*vein*(.24+.34*charge+.24*c.full);
    ribbon+=forgeMetal(heat,q.w)*dLobe((d+.038)*61.)*c.full*.86;
    if(c.high>.5)ribbon+=hotAsh*dSoft((d-.047-.054*f.w)*62.)*late*(.28+.94*q.r);
    return ribbon*e*smoothstep(.544,.742,p.y);
  }
`,x=`  float lipHeight(float x,float seed){
    vec4 ridge=dTap(vec2(x*11.+seed,-.81));
    float chip=dTap(vec2(x*39.+seed+.88*ridge.b,.23)).g;
    return .885+.092*(ridge.x-.46)+.025*(chip-.5)+.015*sin(x*31.+seed);
  }
  vec3 moltenRoof(vec2 p,Cast c,float strength,float after){
    float t=c.t;
    vec2 plate=vec2(p.x*11.+c.s,(p.y-1.)*7.);
    vec4 g=forgeFlow(plate);
    float side=uB==3.?1.-smoothstep(.114,.358,p.x):1.;
    float h=lipHeight(p.x,c.s);
    float y=p.y-h;
    float dx=p.x-c.aim*uAspect;
    float front=dLobe((dx+.032*(g.y-.5))*9.);
    float charge=.34+.52*strength+.33*front;
    float edge=dLobe(y*121.);
    float crack=dSoft((g.y-.47)*62.);
    vec3 color=forgeMetal(charge*(.52+g.w),edge)*(edge+crack*smoothstep(-.011,.036,y)*c.full);
    color+=ruby*dLobe(y*21.)*(.21+.48*charge);
    float rim=dLobe((y+.002)*416.)*(.34+.61*g.b);
    color+=mix(hotAsh,sunCore,.53*g.y)*rim*(.43+.63*charge);
    float strand=p.x*18.+c.s;
    vec4 r=texture2D(uNoise,(vec2(floor(strand),.0)+.5)/256.);
    // Sample the same rock section at the fragment and its fixed outlet.
    float firstOutlet=floor((uB==3.?.21:.48)*uAspect*18.+c.s);
    if(c.full>.5||floor(strand)==firstOutlet){
      // Undo the seeded cell offset when converting back to world x.
      float origin=(floor(strand)-c.s+.5+.41*(r.y-.5))/18.;
      float lip=lipHeight(origin,c.s);
      float rate=c.full>.5?.39+.17*r.z:.54;
      float age=c.full>.5?fract(t*rate+r.g):min(1.,t*rate);
      float swell=smoothstep(.02,.4,age);
      float free=max(.0,age-.39)/rate;
      float below=lip-p.y;
      float head=below-.014*swell-.037*free-.36*free*free;
      float path=p.x-origin-.006*(r.w-.5)*free;
      float size=(.0035+.0022*r.x)*(.54+.54*swell);
      vec2 beadUV=vec2(path/size,head/(size*(1.41+1.22*free)));
      float bead=dSpot(beadUV);
      float thread=dLobe(path/(.0013+.0022*dFall(.33,.53,age)));
      thread*=smoothstep(-.003,.006,below)*smoothstep(-.002,.005,-head)*dFall(.421,.561,age);
      float cap=dSpot(vec2((path+.27*size)/(.48*size),(head+.001)/(.69*size)));
      float mask=smoothstep(.012,.18,age)*dFall(.75,.985,age)*dFall(.19,.273,below)
        *dFall(.381,.499,abs(fract(strand)-.5));
      float tail=dSpot(vec2(path*517.,(head-.016-.022*free)*135.))*smoothstep(.51,.69,age);
      vec3 melt=brFlame(.79+.16*strength)*(.81*bead+.53*thread)+sunCore*.83*cap;
      color+=(melt+hotAsh*(.8*tail*c.high+.15*dSpot(.4*beadUV)))*mask;
    }
    if(c.high>.5)color+=brFlame(.68+.28*after)*dSoft((g.w-.46)*109.)*smoothstep(-.019,.053,y)*front;
    return color*side*smoothstep(.581,.706,p.y);
  }
`,w=`  // One row per launch direction. An ejected coal loses
  // vertical speed until the coals reverse under gravity. The height falls off towards the outer
  // edges of the plume and a faster ember leaves a longer streak.
  vec3 ejecta(vec2 p,Cast c,float vent,float load){
    float x=p.x-vent;
    float radius=abs(x);
    float spacing=61.;
    float cell=floor(x*spacing);
    vec4 r=texture2D(uNoise,(vec2(cell,13.+floor(c.s))+.5)/256.);
    float launch=(cell+.23+.52*r.x)/spacing;
    float side=abs(launch);

    float flight=fract(c.t*(.52+.29*r.z)-.115-.38*r.x);

    float high=(.118+.196*r.z)*dFall(.0,.27,side);
    float y=.079+4.*high*flight*(1.-flight)-.039*flight;
    float v=(2.-4.*flight)*high;
    float dx=(fract(x*spacing)-.23-.52*r.x)/spacing;
    float width=.00092+.00133*r.y;
    vec2 delta=vec2(dx/width,(p.y-y)/(.0018+.014*abs(v)));
    float glitter=dSpot(delta)+.23*dSpot(delta*.28);
    float core=(.44+1.12*r.g)*smoothstep(.0,.16,flight)*dFall(.71,1.,flight);
    return mix(hotAsh,sunCore,r.w)*core*glitter*dFall(.088,.242,radius)*(.31+1.61*load);
  }
`,k=`  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float x=uSeed<.5?uv.x:1.-uv.x;
    vec2 p=vec2(uAspect*x,uv.y);
`,z=`    float y=p.y;
    float fire=.5+.5*sin(c.s+1.09*t);
    float strength=c.first+.63*c.next+.17*c.rest*fire;
    float back=c.tail+c.next*.71+.16*c.rest*(1.-fire);
    float vent=uAspect*(uB<4.?c.aim:.41+.18*fract(c.s*.71));
    if(uB>=4.)strength=ventPressure(c,.0)+.13*c.rest*fire;

    float dx=p.x-vent;
    vec2 lift=vec2(p.x+c.s,y-.059*t);
    vec4 haze=dTap(lift*6.31);
    vec4 smoke=dTap(lift*12.2+2.5*haze.xy);
    float axis=dx;
    if(uB>=4.)axis-=uAspect*((c.aim-.5)*.192+.043*sin(.89*t+c.s))*smoothstep(.13,.84,y);
    float pillar=dLobe((axis+.118*(haze.x-.51))*7.2);
    float glow=.16+.22*c.full+.13*c.high+.5*strength+.32*back;
    vec3 sky=vec3(.022,.003,.011)+vec3(.109,.023,.026)*haze.z;
    sky+=vec3(.54,.043,.015)*pillar*glow*(.16+1.23*smoke.y*smoke.w);
    if(y>.53){
      if(uB<=3.)sky+=moltenRoof(p,c,strength,back);
      else{
        sky+=plume(p,c,vent,back,.0);
        if(c.high>.5)sky+=plume(p,c,vent,strength,1.)*(.26+.65*back);
      }
    }
    if(y<.49){
      sky+=magma(p,c,vent,.83*strength+.62*back,.0);
      float distance=abs(dx);
      float reach=dLobe(distance*(uB<=3.?17.:10.8));
      float jet=.131+.086*c.full+.058*c.high+.121*strength+.042*back;
      float height=y/max(.09,jet);
      vec4 tongues=forgeFlow(lift*vec2(19.,8.1)+vec2(.0,-1.21*t));
      float wave=1.-abs(height-.64)+.67*(tongues.x-.53);
      float fuel=reach*(.54+.84*tongues.z)*smoothstep(.015,.59,height);
      float burn=fuel*max(.0,wave)*(.32+.61*glow);
      vec3 gas=brFlame(burn)+ruby*.27*fuel;
      if(uB>=4.){
        vec4 jets=dTap(lift*vec2(54.,16.)+vec2(.0,-1.97*t)+tongues.rb*.73);
        float filament=dLobe((tongues.y+.19*jets.x-.614)*17.);
        gas*=.77+.29*jets.b;
        gas+=hotAsh*filament*fuel*(.44+.62*strength)*(.42+jets.y);
      }
      float gasAmount=uB<=3.?.113:.84;
      sky+=gas*dFall(.19,.46,y)*gasAmount;
      if(c.high>.5){
        float impact=back+.39*strength;
        sky+=ejecta(p,c,vent,impact)*dFall(.29,.44,y);
        // The second incident follows the material instead of tinting
        // the whole field: a travelling ignition edge, not a second cast.
        float burnAt=dx+.144*(tongues.y-.5)+.59*(y-.13);
        if(uB==2.||uB==3.){
          // The receiving rock stays put while nearby fractures heat up.
          vec4 bed=dTap(vec2(p.x*16.+c.s,y*21.));
          burnAt=.31*(bed.w+.23*bed.y-.61);
        }
        float since=c.t<2.88?c.lapse-.18:c.cycle+.32;
        float distanceToFront=abs(burnAt)-.021-.131*max(.0,since);
        float fold=dLobe(distanceToFront*78.)*dFall(.147,.289,y)*smoothstep(.013,.107,y);
        fold*=smoothstep(.23,.64,tongues.x+.18*tongues.y)*envelope(since-.39,.47,1.41);
        if(uB<=3.)fold*=.54;
        sky+=brFlame(.63+.39*impact)*fold*(.12+.82*tongues.g)*impact;
      }
    }
    if(c.high>.5&&y>.594){
      float overturn=back+.24*strength;
      float flare=dLobe((axis+.12*(smoke.y-.51))*12.);
      float spark=dLobe((haze.y+.32*smoke.z-.67)*11.);
      sky+=hotAsh*flare*spark*overturn*smoothstep(.63,.83,y)*.65;
    }
    sky+=loftedCinders(lift*36.,t,hotAsh,sunCore)*(.31+.85*c.full+.91*strength);
    if(c.high>.5){
      vec2 wake=p+vec2(.032*sin(y*6.+t),-.113*t);
      sky+=loftedCinders(wake*54.,t,hotAsh,sunCore)*(.25+1.51*back);
    }
    return sky*(.49+.26*c.full+.22*c.high+.17*strength)*(.56+.44*smoothstep(.0,.133,y));
  }
`;var A=`
  vec3 windCloud(vec2 p,Cast c,float age,float force){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    float transport=.156*t;
    // Small buoyant roll at the head, with the warmer skin drawn out
    // behind it. Relative coordinates do not control the noise clock.
    float height=.846+.079*x+.01*sin(13.*p.x-.74*t+c.s);
    float v=y-height;
    float behind=age-.044*x-.08*v;
    float core=behind-.072;
    vec2 rel=vec2(.46*core,v);
    float wheel=dSpot((rel-vec2(.028,.02))*vec2(9.,12.));
    vec2 lift=vec2(p.x-transport+c.s,y-.043*t);
    vec4 air=dTap(lift*vec2(6.,9.));
    vec2 fold=lift+vec2(-v,rel.x)*(.44*wheel*force);
    vec2 scroll=vec2(fold.x*8.7,fold.y*14.);
    vec4 g=forgeFlow(scroll+air.wz*.64);
    vec4 f=dTap(scroll*vec2(3.1,5.4)+g.yx*2.4);
    float filaments=.69*g.x+.31*f.y;
    float crest=v+.132*(g.y-.5)+.041*(f.x-.5)-.023*wheel*force;
    crest+=.048*(air.x-.5);
    float wisps=smoothstep(.33,.68,.41*f.z+.59*g.w);
    float bow=behind-.32*(air.b-.5)-.286*(g.y-.5)-.094*(f.w-.5);
    bow-=6.1*v*v-.33*v;
    float wind=smoothstep(-.162,.018,bow)*dFall(.086,.686,bow)*force;
    float rim=dLobe((bow+.024)*16.)*force;
    float wake=envelope(behind-.26,.22,.744)*force;
    float thickness=1./(.063+.021*wind);
    float shape=dLobe(crest*thickness);
    float seam=crest+.17*(filaments-.48);
    float fire=dSoft(seam*55.);
    float fringe=dLobe((seam-.045*(f.w-.43))*87.);
    float fuel=smoothstep(.2,.66,.52*g.g+.48*f.z);
    float smoke=smoothstep(.19,.69,.41*g.w+.59*air.g);
    float glowing=.073+.12*c.full+.057*c.high+.31*smoke;
    vec3 light=ruby*shape*(.27*glowing+.33*wind+.12*wake)*smoke;
    light+=brFlame((glowing+.55*wind+.36*rim)*(.52+.87*f.y))*
      (shape*(.072+.32*fire)+fire*(.18+.62*filaments));
    light+=hotAsh*(rim+.38*wind)*shape*(.15+fire)*(.18+.74*wheel);
    light+=sunCore*(fringe*.28+shape*.62)*rim*fuel;
    light+=brFlame(.39+.31*f.r+.22*wind)*shape*wind*(.13+.66*wisps);
    if(c.full>.5){
      // A second, slower layer rolls up and cools in the wake.
      float second=v-.073+.12*(g.x-.54)+.062*(f.w-.53)-.06*(air.r-.47);
      float edgeGlow=dLobe(second*43.)+.33*dSoft(second*13.);
      light+=brFlame(.085+.46*filaments+.27*wind+.24*wake)*edgeGlow*(.11+.52*smoke);
    }
    if(c.high>.5){
      float rake=dLobe((v+.027+.148*(g.z-.5)+.054*(f.y-.5))*98.);
      float splinter=smoothstep(.35,.73,.51*f.y+.49*g.b);
      light+=sunCore*rake*wind*(.11+.48*splinter);
      light+=hotAsh*.36*wheel*rim*dLobe(v*11.);
      vec4 row=dTap(vec2(lift.x*10.,lift.y*82.+.72*g.b));
      float streak=dLobe((row.z-.51)*12.)*smoothstep(.31,.79,row.g);
      light+=hotAsh*wake*streak*dLobe((v-.032)*14.)*(.42+.56*air.y);
    }
    return light*smoothstep(.627,.78,y);
  }
`,S=`  vec3 gustScene(vec2 p,Cast c){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    // Time since arrival, increasing left to right with a small
    // ground lag. The reset occurs well outside the viewport.
    float at=1.024*(x-.5);
    float age=c.lapse-at;
    float force=.69+.18*c.full+.13*c.high;
    if(t>2.88){
      age=c.cycle-at*1.38;
      force=c.full*(.36+.41*c.high);
    }
    float pulse=envelope(age-.087,.253,.76)*force;
    if(uCut==3.&&t<=2.88){
      pulse+=.57*envelope(age-1.017,.21,.76);
    }
    float groundTime=age-.102+.19*(y-.16);
    float heat=envelope(groundTime-.068,.172,.66)*force;
    float after=envelope(groundTime-.314,.282,.862)*force;
    if(uCut==7.)after*=.51;
    vec2 lift=p+vec2(c.s-.141*t,-.047*t);
    vec4 distant=dTap(lift*vec2(5.4,9.1));
    vec4 coals=dTap(lift*vec2(13.,28.)+1.25*distant.xy);
    float haze=.21+.39*distant.z+.4*coals.y;
    vec3 sky=vec3(.035,.006,.019)+vec3(.157,.023,.02)*distant.w;
    sky+=ruby*haze*haze*(.06+.13*c.full+.34*pulse+.19*after);
    if(y>.61)sky+=windCloud(p,c,age,force);
    if(y<.46){
      // The strata stay fixed while a moving hot spot lights their edges.
      float imprint=heat+.53*after;
      sky+=magma(p,c,.46*uAspect,imprint,1.)*(.79+.33*heat);
      vec2 drift=vec2(p.x-.208*t+c.s,(y-.087)-.073*t);
      vec4 gas=forgeFlow(drift*vec2(8.2,21.)+1.24*coals.zw);
      float river=y-.153+.113*(gas.z-.52)-.037*x;
      float brush=dLobe((river-.084*(coals.x-.46))*29.);
      float smoke=dLobe((river-.064)*15.)*(.43+.55*gas.x);
      float body=.11+.17*c.full+.102*c.high+.49*heat+.28*after;
      vec3 fire=brFlame(body*(.53+.83*gas.g))*(.68*brush+.24*smoke);
      fire+=hotAsh*imprint*brush*gas.w;
      float crack=dLobe((gas.r-.51)*16.)*smoothstep(.35,.74,coals.x);
      fire+=hotAsh*heat*crack*smoke;
      if(c.high>.5){
        float rake=dSoft((river+.06+.085*(gas.y-.5))*69.);
        fire+=brFlame(.36+.51*gas.w)*rake*(.21+after);
      }
      sky+=fire*dFall(.278,.442,y);
    }
    vec2 sparks=vec2(lift.x*.58,lift.y-.012*distant.x+.007*sin(13.*lift.x+t));
    sky+=hotAsh*dDust(sparks,56.,t,.11)*(.37+.52*c.full+1.74*pulse);
    if(c.high>.5){
      vec2 gust=vec2((p.x-.323*t)*.26,y-.084*t-.017*distant.y);
      sky+=sunCore*dDust(gust,61.,t,.069)*(.39+1.64*pulse);
    }
    return sky*(.62+.23*c.full+.15*c.high)*(.53+.47*smoothstep(.0,.135,y));
  }
`,l=A+S;var F=`  float channelOffset(float d,float seed){
    vec2 uv=vec2(d*16.+seed,seed*.53);
    vec4 a=dTap(uv),b=dTap(uv*3.89),f=dTap(uv*12.76);
    return .096*(a.x-.5)+.029*(b.y-.5)+.011*(f.w-.5);
  }
`;var T=`  vec3 conductor(vec2 p,float ground,float seed,Cast c,float age,float charge){
    float d=1.-p.y;
    float forkSeed=seed+.41;
    float bend=.147+.075*fract(seed);
    float offset=channelOffset(d,seed)*smoothstep(.0,.104,abs(p.y-.146));
    float axis=ground-bend*(p.y-.146);
    float x=p.x-axis-offset;
    float leader=smoothstep(-.011,.006,age+.079-.082*d);
    float stroke=envelope(age-.014*p.y,.021,.124);
    float ember=envelope(age-.048,.065,.203);
    float core=dLobe(x*(517.-117.*stroke));
    float haze=dSoft(75.*x);
    vec3 arc=vec3(.98,1.06,1.32)*core*(.09+3.04*stroke);
    arc+=hotAsh*dSoft(179.*x)*(.07+.82*stroke+.13*ember);
    arc+=ruby*(.075+.48*stroke+.35*ember)*(haze+dLobe(24.*x)*.51);
    if(c.full>.5&&p.y>.57){
      float a=d-.058;
      float branch=p.x-ground+bend*(p.y-.146)-channelOffset(.058,seed);
      branch+=.67*a-(channelOffset(a,forkSeed)-channelOffset(.0,forkSeed))*.59;
      float l=smoothstep(-.002,.004,a)*dFall(.082,.18,a);
      float glow=dSoft(branch*119.);
      arc+=l*(hotAsh*glow+.82*sunCore*dLobe(branch*647.))*(.065+1.32*stroke);
      if(c.high>.5){
        float b=d-.124;
        float right=p.x-ground+bend*(p.y-.146)-channelOffset(.124,seed);
        right-=1.13*b+.84*(channelOffset(b,seed+2.4)-channelOffset(.0,seed+2.4));
        float fork=smoothstep(-.002,.005,b)*dFall(.075,.164,b);
        arc+=fork*(sunCore*dLobe(right*573.)+hotAsh*.88*dSoft(right*86.))*(.07+1.6*stroke);
      }
    }
    return arc*leader*charge*dFall(.105,.216,age)*smoothstep(.127,.145,p.y);
  }
`,q=`  vec3 strikeScene(vec2 p,Cast c){
    float seed=c.s;
    float y=p.y,t=c.t;
    float gap=3.69+1.32*fract(5.11*uSeed);
    float age=c.lapse;
    float charge=.64+.17*c.full+.19*c.high;
    if(t>=2.88){
      float index=floor((t-2.88)/gap);
      seed+=index*1.27+4.59;
      age=c.cycle-.115*sin(seed*6.);
      charge=c.full*(.28+.37*c.high)*(.82+.18*sin(seed));
    }
    if(uCut==3.&&t<2.88&&age>.79){
      age-=.93;
      charge*=.73;
    }
    float vent=uAspect*(.539+.19*fract(3.14*c.s));
    float dx=p.x-vent;
    float snap=envelope(age-.014,.023,.141)*charge;
    float scorch=envelope(age-.069,.092,uCut==7.?.51:uCut==3.?.71:1.08)*charge;
    float pilot=envelope(age+.068,.126,.062)*charge;
    vec2 flow=p+vec2(c.s,-.077*t);
    vec4 n=dTap(flow*vec2(6.,8.));
    vec4 smoke=dTap(flow*vec2(14.,16.)+n.yw*1.7);
    float cloud=.28*n.r+.42*smoke.z+.3*n.b;
    float path=dx+.19*(y-.146)+.121*(n.y-.5);
    float vault=dLobe(path*6.)*smoothstep(.65,.93,y);
    float air=.18+.26*c.full+.16*c.high;
    vec3 sky=vec3(.041,.005,.014)+vec3(.106,.014,.018)*n.z*air;
    sky+=ruby*cloud*cloud*(.13+air*.36+vault*(air*.58+.47*scorch));
    sky+=hotAsh*vault*(.12*cloud+.43*pilot+.66*snap)*cloud;
    if(y<.43){
      float groundHeat=.37+.13*c.high+.19*(n.r+.53*smoke.x);
      float impact=dSpot(vec2(dx*19.,(y-.15)*35.));
      float lift=dSpot(vec2((dx+.12*(n.y-.5))*12.,(y-.183)*9.));
      sky+=magma(p,c,vent,scorch,.0);
      sky+=hotAsh*lift*(groundHeat*.29+scorch)*smoke.x;
      sky+=sunCore*impact*(1.97*snap+.5*scorch);
      if(c.full>.5){
        float travel=max(.0,age);
        float front=.265*travel;
        float pulse=dLobe((abs(dx)-front-.014*(smoke.x-.5))*46.);
        float falling=.146+.29*travel-.344*travel*travel;
        float scatter=dLobe((y-falling+.058*(n.x-.5))*28.);
        float flint=pulse*scatter*envelope(age-.162,.172,.68);
        sky+=brFlame(.56+.48*smoke.y)*flint*charge*(.48+.74*c.high);
        if(c.high>.5){
          // Charge spreads through a fixed seam and leaves the coarse
          // mineral veining visible after the strike.
          vec4 cleft=dTap(vec2(dx*21.+c.s,y*15.));
          float fissure=y-.118+.12*dx+.071*(cleft.z-.5)+.023*(cleft.y-.5);
          float spread=envelope(age-.098-1.29*abs(dx),.12,.5)*charge;
          float coals=dSoft(fissure*247.)+.32*dLobe(fissure*46.);
          sky+=brFlame(.27+.23*n.r+.62*spread)*coals*(.36+.87*cleft.g);
          sky+=ejecta(p,c,vent,scorch)*dFall(.284,.407,y);
        }
      }
    }
    if(age>-.11&&age<.23&&y>.125)sky+=conductor(p,vent,seed,c,age,charge);
    sky+=hotAsh*dDust(flow,39.,t,.109)*(.32+.64*c.full+scorch);
    if(c.high>.5){
      vec2 draft=flow+vec2(.021*sin(13.*y+t),-.055*t);
      sky+=sunCore*dDust(draft,58.,.92*t,.079)*(.26+.73*scorch);
    }
    return sky*(.58+.27*c.full+.15*c.high)*(.52+.48*smoothstep(.0,.119,y));
  }
`,r=`
`+F+T+q;var C=`
  ${s}
  ${f}
  ${c}
  ${n}
${m}${y}${b}${x}${w}  ${r}
  ${l}
${k}    if(uB==.0)return strikeScene(p,c);
    if(uB==1.)return gustScene(p,c);
${z}`;var De=()=>new i(1,C,[d,h,u,g]);export{De as create};
