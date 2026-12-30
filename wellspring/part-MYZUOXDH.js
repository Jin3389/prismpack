var a=`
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
vec3 renderScene(vec2 uv){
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
`,o=`  float len=length(loc);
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
`,s=`  // The outermost haze drops in contrast before the glass edge.
  float space=smoothstep(.004,.079,.5-abs(p.x))*smoothstep(.007,.124,1.-uv.y);
  col=mix(farColor*.76,col,.14+.86*space);
  float lum=dot(col,vec3(.21,.68,.11));
  col=mix(col,lum*vec3(1.,1.,.91),.39*smoothstep(.46,1.48,lum));
  return mix(farColor*.48,col,nearOnly)*(.39+.61*smoothstep(.0,.154,uv.y))*
    (1.-.51*smoothstep(.883,1.,uv.y));
}
`;export{a,o as b,s as c};
