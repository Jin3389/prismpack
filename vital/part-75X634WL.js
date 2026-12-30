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
`;var s=a+`vec3 renderScene(vec2 uv){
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
`,l=`  // The outermost haze drops in contrast before the glass edge.
  float space=smoothstep(.004,.079,.5-abs(p.x))*smoothstep(.007,.124,1.-uv.y);
  col=mix(farColor*.76,col,.14+.86*space);
  float lum=dot(col,vec3(.21,.68,.11));
  col=mix(col,lum*vec3(1.,1.,.91),.39*smoothstep(.46,1.48,lum));
  return mix(farColor*.48,col,nearOnly)*(.39+.61*smoothstep(.0,.154,uv.y))*
    (1.-.51*smoothstep(.883,1.,uv.y));
}
`;function m(r){return s+`
  if(high>.5){
    // Soften the lighting, distant wake and echo. Main radius and timings
    // remain identical. Both variants share the entire opening stroke.
    float accent=${r?"1.-.18*smoothstep(2.12,5.2,t)":"1."};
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
`+o+l}export{m as a};
