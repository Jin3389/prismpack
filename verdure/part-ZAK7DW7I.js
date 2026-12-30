import{a as e,b as t,c as a}from"./part-MYZUOXDH.js";import"./part-K4CUX6EG.js";var o=`
  if(high>.5){
    // Clock the far medium independently at each distance. Leave a long return
    // after the pressure front; the outer body must not repeat the full attack.
    float lag=.119+.369*smoothstep(.62,1.86,depth)+.048*dir.x;
    float age=mod(beatClock-delay-lag,period);
    float swelling=stroke(age,.486,.999,1.91);
    float intake=stroke(age,.145,.541,.946);
    float carry=arrival*life*(swelling-.45*intake);
    float send=stroke(age,.591,.883,1.47)*arrival*life;
    float height=smoothstep(-.43,.38,p.y);
    float skyForce=arrival*(.55+.19*air+.35*swelling+.17*send+.41*first*swelling);
    // Broad shear across the whole display. Lift strata by advection, never
    // by radially fading them out at the sides of a phone.
    vec2 world=p*vec2(uAspect,1.);
    vec2 crosswind=vec2(dir.y,-dir.x);
    vec2 sky=world-dir*(.037*carry+.011*slow)+crosswind*(.017*carry);
    sky.x+=.132*sky.y+.039*sin(6.4*sky.y-.4*t);
    vec4 drift=turbulence(sky*vec2(4.8,4.85)+vec2(11.26+.046*t,8.21),t*.66);
    vec2 tide=sky+.083*drift.xy+.015*vec2(drift.w,-drift.z);
    vec4 mass=turbulence(tide*vec2(7.4,12.8)+vec2(24.,5.6-.074*t),.94*t);
    vec2 wind=tide*vec2(21.6,40.)+mass.yx*1.14+vec2(.026*t,-.083*t);
    vec4 cloud=sampleField(wind);
    vec4 wisps=sampleField(wind*2.42+.79*cloud.zw);
    float light=sat(.55+.85*mass.y+.71*drift.w+.26*cloud.x+.14*wisps.z);
    float haze=sat(.56+.93*drift.z+.83*mass.w);
    float topSun=bell((sky.x+.077+.157*sky.y)*5.7)*smoothstep(.12,.52,p.y);
    float bottomSun=bell((sky.x-.148+.102*sky.y)*5.9)*smoothstep(.16,.54,-p.y);
    vec3 aurora=mix(vec3(.013,.415,.293),vec3(.298,.59,.229),height);
    vec3 sourceColor=vec3(1.06,.594,.19)*topSun+vec3(.063,.51,.366)*bottomSun;
    vec3 space=vec3(.007,.017,.044)+vec3(.016,.09,.12)*haze;
    space+=(aurora*light*light*(.22+.96*haze)+sourceColor*(.21+.69*light))*(.34+.66*skyForce);
    // Oblique banks extend beyond the frame. Give the backlit edge finer
    // structure than the interior of each rolling cloud.
    float bank=abs(tide.y-.317*tide.x-.006)+.58*tide.x*tide.x-.421
      +.097*mass.x+.024*cloud.z+.007*wisps.g;
    float lee=falloff(bank,.043)*(.49+.86*haze);
    float contour=falloff(bank,.004+.38*fwidth(bank));
    float rift=sat(.49+.84*mass.z+.56*cloud.w+.41*wisps.w);
    float shelf=falloff(bank-.045-.073*mass.y-.018*cloud.x,.011+.57*fwidth(bank));
    float farPower=skyForce*(.16+1.16*rift+.44*send);
    space*=.17+.91*smoothstep(-.049,.026,bank);
    space+=farPower*(.51*aurora+sourceColor)*(1.08*lee+1.67*contour+.83*shelf*rift)*(.23+.96*light);
    // Draw light out in long filaments across the slope. The back of the
    // atmosphere catches the slower return after the bright crest has passed.
    float vein=bank-.021-.086*mass.z-.018*cloud.g+.012*wisps.x;
    float threads=falloff(vein,.0025+.46*fwidth(vein))+.41*falloff(vein-.012-.009*wisps.y,.005);
    space+=mix(vec3(.28,.9,.57),vec3(.99,.88,.43),height)
        *threads*rift*rift*(.27+.74*light)*(.49+.68*swelling);

    // The low clouds give up their light on the intake. At the crest,
    // preserve a pocket of shadow between the forward wall and the bank.
    float lowShadow=(1.-height)*bell((sky.x+.035)*5.2);
    float shade=stroke(a,.139,.512,.868);
    space*=1.-(.25+.46*shade-.16*send)*lowShadow-.12*shade;
    // The upper and lower shoulders sit at different depths. A continuous
    // dark mass occupies the center, also when the card slides out of view.
    vec2 shape=loc;
    shape.x*=1.042-.119*abs(dir.y);
    shape.y+=.094*dir.x+.049*sin(4.8*dir.x+.68*t);
    vec4 tissue=turbulence(shape*vec2(2.57,3.62)+vec2(41.8,.087*t+3.98),t*.77);
    float rim=length(shape)-1.-.23*crossAxis*crossAxis
      +.182*tissue.x+.116*tissue.g+.053*drift.a;
    float tangent=.93*dir.x-.74*dir.y+.197*tissue.z+.035*air;
    vec4 fold=turbulence(vec2(4.26*tangent+.16*t,7.3*rim+.84*tissue.g)+vec2(9.81,21.3),.93*t);
    float d=rim+.114*fold.x+.042*fold.z;
    vec2 weave=vec2(8.73*tangent+.81*fold.y+.225*t,21.7*d+.86*fold.a);
    vec4 rib=sampleField(weave);
    vec4 silk=sampleField(weave*vec2(2.62,3.4)+1.04*rib.xw);
    d+=.018*rib.g+.007*silk.z;
    float aa=clamp(.47*fwidth(d),.001,.027);
    float stress=sat(.58+.81*fold.w+.78*tissue.x+.52*rib.w);
    float breakage=sat(.53+.91*tissue.w+.74*drift.a+.54*fold.g+.51*crossAxis);
    float lace=sat(.59+.78*rib.r+.58*silk.y+.45*fold.b);
    float heat=sat(.31+.47*dir.y-.41*dir.x+.96*fold.y+.52*tissue.g);
    vec3 resin=mix(vec3(.012,.241,.121),vec3(.295,.48,.061),heat);
    vec3 solar=mix(vec3(.31,1.08,.555),vec3(1.56,1.106,.368),heat);
    float porosity=smoothstep(-.22,.076,d+.133*(.53-breakage));
    vec3 interior=vec3(.003,.013,.034)+vec3(.014,.133,.138)*sat(.33+tissue.z+.93*fold.y);
    vec3 col=mix(interior,space,porosity);
    col*=1.-.51*lowShadow*falloff(d-.175,.089);
    // Compression stores light in the thin part of the membrane, then pulls
    // it apart along a few directions instead of closing into a smooth rim.
    float bolus=.14+arrival*(.62+.13*air+.25*pressure+.26*flare+.29*impulse+.36*first*thrust);
    float width=.083+.042*drawIn+.062*stress;
    float wall=falloff(d-.013,width);
    float seam=falloff(d,.012+aa);
    float split=falloff(d+.063+.137*fold.x+.037*rib.w,.004+aa);
    float crack=falloff(d-.084+.23*fold.x-.028*rib.z,.006+aa);
    float flank=smoothstep(.7,1.,side);
    float strength=bolus*(.093+1.21*breakage)*(.57+.66*stress)
      *(1.-flank*(.43+.27*air))*(1.-.23*first*thrust);
    col+=resin*strength*(wall*(.31+lace)+.23*falloff(d,.287));
    col+=solar*strength*((1.51*seam+.91*split+.63*crack)*lace+falloff(d,.063)*lace*lace*.94);
    // Under the surface, partially lit strands of magic lift in the wake.
    vec2 path=vec2(11.6*(dir.x-.67*dir.y+.14*tissue.z+.24*drift.g),depth*2.93-.94*carry-.34*extension);
    vec4 frond=sampleField(path+.79*mass.xz);
    vec4 line=sampleField(path*vec2(3.03,1.96)+.81*frond.ba+.51*mass.yw);
    float filament=sat(.49+.71*frond.g+.49*line.r+.84*drift.w+.51*mass.r);
    float slant=sat(.39-.77*dir.x*dir.y+.91*drift.y);
    float ray=smoothstep(.23,.92,depth)*(.28+.72*slant);
    vec3 beams=mix(vec3(.07,.61,.357),vec3(1.13,.84,.34),sat(.38+.81*tissue.w+.62*drift.b+.13*dir.y));
    float rayForce=ray*arrival*(.27+.21*pressure+.30*impulse+.60*send+.4*first*swelling+.11*air);
    col+=beams*rayForce*filament*filament*(.23+.79*wall+.34*haze);
    col+=vec3(.8,.98,.65)*rayForce*pow(filament,6.)*(.33+.57*lace);
    // Pull some of the cloud light into the hollow after the front passes.
    col+=aurora*pow(sat(filament+.42*tissue.z),3.)*(1.-porosity)*(.18+.42*send)*smoothstep(.15,.8,depth);
    float lum=dot(col,vec3(.21,.68,.11));
    col=mix(col,lum*vec3(1.,1.,.93),.6*smoothstep(.38,1.43,lum));
    return col*(.37+.63*smoothstep(.005,.147,uv.y))*(1.-.45*smoothstep(.893,1.,uv.y));
  }
`,r=e+o+t+a;export{r as previous};
