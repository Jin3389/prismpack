import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var i=e+`
// Small-scale detail comes from the displacement already in the parent fold.
vec4 wisp(vec2 p,float t){
  vec4 a=sampleField(p+vec2(.053*t,.021*t));
  vec2 v=mat2(1.54,-1.39,1.39,1.54)*p+1.27*a.zw;
  vec4 b=sampleField(v-vec2(.037*t,.078*t));
  return .556*a+.318*b;
}
vec3 renderScene(vec2 uv){
  float x=.52*(uv.x-.5),z=1.-uv.y,t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float a=t-.51*z-.38*x;
  float first=stroke(a,.02,.768,2.62);
  float last=stroke(a,.397,1.167,3.03);
  float move=advance(a/1.47);
  float beat=sin(.932*a+.29*sin(.37*t)-.87);
  float drift=.161*t+.427*move;
  float pressure=.14+.43*move+.39*first+.10*beat;
  float following=.11+.43*advance((a-.34)/1.35)+.46*last+.139*sin(.932*a-1.62);
  vec3 ink=vec3(.008,.005,.017),indigo=vec3(.151,.124,.369);
  vec3 bruise=vec3(.559,.237,.707),silver=vec3(.91,.924,1.12);
  vec3 garnet=vec3(.846,.095,.279),ember=vec3(1.14,.522,.38);

  // Pale light behind a break in the cloud. Fine wisps ride the larger field.
  vec2 p=vec2(x,z);
  vec4 body=turbulence(p*vec2(4.43,5.7)+vec2(-.45*drift,.34*drift),.45*t);
  vec4 gauze=wisp(p*vec2(11.4,12.23)+1.65*body.xw+vec2(.71*drift,.15*drift),.63*t);
  float wool=sat(.457+1.51*body.r+.97*gauze.w);
  float slant=x-.047+.32*z+.017*body.y;
  float beam=slant/(z+.474);
  vec4 rays=sampleField(vec2(beam*15.8+.342*drift,.49*z-.19*drift));
  float halo=bell(8.23*beam)*bell((z-.138)*5.8);
  float flux=.655+.235*mid+.156*high+.089*beat;
  vec3 c=ink+indigo*(.049+.136*wool);
  c+=mix(indigo,silver,.56+.39*wool)*halo*flux*(.513+.88*rays.g+.791*gauze.z);
  float line=z-.133+.163*x-.412*x*x+.062*body.g+.026*gauze.r;
  float lamp=bell((x-.038)*7.42)*(.624+.673*rays.g+.81*gauze.z);
  c+=mix(bruise,silver,.63+.33*wool)*lamp*flux*falloff(line,.012)*.914;
  float seam=line+.026*gauze.a-.024*body.r;
  vec4 curtain=sampleField(vec2(11.7*x+.27*drift,seam*89.34+gauze.r));
  float split=seam+.022*curtain.z;
  float splitLight=bell((x-.048)*18.4)*flux*(.563+.879*gauze.a+.712*curtain.x);
  c+=silver*(.16*falloff(line,.047)+falloff(split,.007+.24*fwidth(split)))*splitLight;
  c+=mix(bruise,silver,.34)*lamp*falloff(seam-.055*curtain.g,.01)*flux*.487;

  // Below the card the reflected silver goes dark after the sky.
  float shimmer=bell((x+.013+.033*body.z)*9.11);
  float weight=.017*pressure+.043*following*high;
  float water=z-.796-.57*x*x+.092*x+.012*sin(.69*t+13.1*x);
  water-=weight*(.49+.51*shimmer);
  float trail=x-.14+.129*following-.064*body.w;
  float umbra=bell(9.16*trail)*high*following;
  vec4 wake=wisp(vec2(6.33*x-.699*drift,32.4*water-.267*drift)+body.wz,.66*t);
  float thread=water+.061*body.y+.048*wake.g+.019*gauze.a;
  vec4 grain=sampleField(vec2(18.94*x+.79*drift,168.*thread)+1.416*wake.xz);
  float pool=bell(10.15*thread)*sat(.623+1.141*wake.r+.471*grain.b);
  float aperture=flux*(1.223-.843*pressure)*(1.-.786*umbra);
  c+=mix(indigo,bruise,wool)*(.36+.67*shimmer)*pool*aperture;
  c+=silver*(.29+.71*shimmer)*falloff(thread,.016)*aperture*sat(.75+1.66*wake.a+grain.r);

  float vein=thread+.063*wake.b+.013*grain.y;
  float spray=falloff(vein,.002+.344*fwidth(vein))*aperture*pool;
  c+=silver*spray*(.303+1.24*shimmer);
  // Long penumbras connect both sources through the entire stage, including
  // the part uncovered on a swipe. A passing edge lifts a little silver.
  float arc=.208-.723*(z-.451)*(z-.451);
  float swell=.036*sin(10.43*z-.457*t+.321);
  float left=x+arc+.052-.059*pressure+swell+.032*body.b;
  float right=-x+arc+.052-.044*pressure+.042*sin(8.33*z+.44*t+.5)+.053*body.w;
  float wing=min(left,right);
  vec4 silk=wisp(vec2(25.32*wing+.374*drift,5.471*z+drift)+1.316*body.yw,.41*t);
  float cut=wing+.091*gauze.r+.031*silk.z;
  float side=smoothstep(.107,.321,z)*(1.-smoothstep(.57,.841,z))*(.38+.62*mid);
  float flank=falloff(cut,.044)*side;
  float fringe=falloff(cut,.006+.4*fwidth(cut))*side;
  c+=indigo*falloff(cut+.41*silk.g,.044)*side*.521;
  c+=indigo*flank*(.36+.644*wool);
  c+=bruise*fringe*(.071+.24*wool+.24*first);
  float mask=(1.-smoothstep(-.074,.007,cut))*side;
  c=mix(c,ink+indigo*(.022+.133*wool),mask*.946);

  // The first occluder rises out of the left wall and breaks the cold light.
  float head=z-.251+.11*pressure-.122*x+.38*x*x+.057*bell((x+.127-.045*first)*16.3);
  head+=.021*sin(x*12.7+.61*t)+.053*body.g;
  vec4 fold=turbulence(vec2(7.33*x-.993*drift,20.37*head)+1.32*body.yz,.519*t);
  float tip=head+.088*fold.z+.026*gauze.g;
  vec4 wick=wisp(vec2(12.3*x-1.65*drift,48.1*tip)+1.615*fold.yw,.85*t);
  float ridge=tip+.032*wick.a+.021*fold.g;
  float ridges=falloff(ridge,.008+.524*fwidth(ridge));
  float backlight=1.-smoothstep(.212,.398,z);
  float shade=smoothstep(-.004,.004,ridge)*backlight;
  float flare=falloff(ridge,.044)*sat(.36+1.51*wick.g+1.041*gauze.b);
  float highlight=falloff(tip,.017)*(.31+1.136*fold.g+.32*gauze.a);
  float trim=falloff(tip,.002+.43*fwidth(tip));
  vec3 night=ink+indigo*(.039+.139*wool+.156*fold.g);
  c=mix(c,night,shade*.965);
  c+=indigo*highlight*1.12;
  c+=bruise*flare*.44;
  c+=bruise*ridges*(.136+.756*wool);
  c+=indigo*falloff(ridge-.071-.316*wick.z,.051)*(.51+1.21*fold.y)*backlight;
  float slip=tip-.021+.073*wick.x;
  c+=mix(indigo,bruise,wool)*falloff(slip,.016)*backlight*(.188+.751*fold.w);
  c+=mix(bruise,silver,lamp)*trim*sat(.537+.996*fold.g+.726*gauze.a)*.66;

  // A vaulted blade of shade reaches over the bright seam from below.
  float origin=.218-.141*pressure+.047*(1.-mid)+.011*sin(.757*t+1.67);
  float foldZ=z-origin;
  float bend=x+.142-.106*pressure+.037*(1.-mid);
  float rise=foldZ+.05*gauze.g+.024*silk.g;
  float span=.097+.084*pressure;
  float scythe=bend+span*(1.-exp2(-13.*max(-.011,rise)))+.023*gauze.r;
  float fang=1.-smoothstep(.153,.333,foldZ);
  float lipDist=rise+.172*bend-.637*bend*bend;
  float edge=max(scythe*.49,-lipDist);
  vec4 dart=sampleField(vec2(15.2*(z-x)+.82*drift,101.*edge)+silk.rg*1.351);
  float bead=edge+.008*dart.z+.012*silk.r;
  float density=1.-smoothstep(-.004,.004,bead);
  float returnLine=falloff(edge,.0014+.49*fwidth(edge));
  vec3 coal=ink+indigo*(.022+.075*silk.x+.046*wool);
  c=mix(c,coal,density*.992*fang);
  float strength=fang*(.43+.57*mid)*(.722+.839*silk.g+.731*body.w);
  c+=silver*returnLine*strength*(.17+.53*wool);
  c+=bruise*falloff(edge,.011)*strength*(.392+.781*silk.w);
  c+=indigo*falloff(edge+.086*silk.z,.021)*strength*.61;
  float pierce=falloff(bead,.00093+.398*fwidth(bead))*strength;
  c+=mix(bruise,silver,sat(.76+wool*.61+dart.w))*pierce*(.754+.742*dart.r+.892*silk.g);
  c+=indigo*falloff(bead+.011+.021*dart.r,.002+.37*fwidth(bead))*strength*.781;
  // A nearby warm edge moves over the remaining light at the highest tier.
  if(high>.5){
    float notch=x-.127+.081*last+.427*(z-.124)+.023*gauze.r+.016*body.z;
    float face=z+.007-.109*following-.213*x+.248*x*x-.044*body.x;
    face-=.074*exp2(-sqrt(notch*notch+.000016)/.034);
    vec4 wave=wisp(vec2(5.7*x+drift,22.7*face)+1.641*body.zy,.57*t);
    float hot=face+.082*wave.a+.027*gauze.g;
    vec4 ash=wisp(vec2(10.4*x+1.62*drift,50.7*hot)+1.52*wave.xy,.791*t);
    float silkEdge=hot-.029*ash.b+.043*wave.r;
    vec4 scorch=sampleField(vec2(19.579*x+1.83*drift,94.76*silkEdge)+wave.zw*1.64);
    float fibre=silkEdge+.008*scorch.x+.013*ash.w;
    float tail=hot+.046+.171*wave.x+.053*ash.g;
    float ribbon=falloff(tail,.013+.38*fwidth(tail));
    float lip=falloff(hot,.003+.332*fwidth(hot));
    float energy=sat(.526+1.327*wave.g+.612*gauze.z)*(.484+.621*following);
    float contour=falloff(hot,.023);
    float cover=1.-smoothstep(-.003,.003,fibre);
    c=mix(c,ink+bruise*(.014+.033*wool+.039*wave.w),cover*.987);
    c+=garnet*contour*energy*.472;
    c+=bruise*falloff(silkEdge,.022)*energy*.243;
    c+=ember*falloff(silkEdge,.003+.386*fwidth(silkEdge))*energy*.771;
    c+=garnet*ribbon*energy*.438;
    c+=ember*lip*energy*.45;
    float boiling=falloff(fibre,.0017+.413*fwidth(fibre));
    c+=mix(ember,silver,.416)*boiling*energy*(.788+.886*scorch.y+.467*ash.z);
    float nearSide=right+.091*gauze.g-.016*following-.096*silk.r;
    float heat=falloff(nearSide,.034)*side*energy;
    c+=mix(garnet,bruise,.33)*heat*.71;
    c+=ember*falloff(nearSide,.003+.371*fwidth(nearSide))*side*energy*.371;
    float tie=thread-.023-.117*x+.039*wake.r;
    c+=garnet*(.099+.794*following)*(1.-.674*umbra)*falloff(tie,.043)*pool;
    c+=ember*falloff(tie,.003+.427*fwidth(tie))*pool*following*.711*(1.-.896*umbra);
  }
  return c*(.14+.86*smoothstep(.0,.143,uv.y));
}
`;export{i as eclipse};
