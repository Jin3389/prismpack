const e=`
float textBlock(vec2 uv,float seed){
  // Break the ink into uneven clusters along the writing line.
  vec2 xy=uv*vec2(17.,8.)+vec2(seed,.46);
  vec2 q=fract(xy)-.5;
  vec4 r=texture2D(uNoise,(floor(xy)+.5)/256.);
  // A broad nib, a second hairline, occasional ascenders and spaces.
  float y=q.y+.048*sin(q.x*5.+r.z*3.)-.064*r.x;
  float x=q.x-.26*y;
  float ink=dLobe((x+.22)*11.)*dLobe((y-.013)*(4.6+2.1*r.g));
  ink+=dLobe((x-.173)*12.3)*dLobe((y-.035)*(5.1+3.*r.y))*.92;
  ink+=.63*dLobe(12.1*(y-.09-.071*x))*dLobe(x*2.33);
  ink+=.48*dLobe(13.6*(y+.12+.29*x))*dLobe(x*2.6)*step(.33,r.b);
  float skip=smoothstep(.081,.224,r.a);
  float ends=dFall(.781,.809,uv.x+.157*step(.76,uv.y));
  return min(.94,ink)*(.58+.26*r.x)*skip*ends*smoothstep(.12,.15,uv.x)*smoothstep(.115,.14,uv.y)*dFall(.807,.84,uv.y);
}
vec3 parchment(vec2 uv,float t,float lit,float seed,float facing){
  vec4 fibre=dTap(uv*vec2(52.,43.)+seed);
  float gild=dLobe((uv.x-.059)*96.)+dLobe((uv.x-.932)*128.);
  float inlay=dLobe((abs(uv.y-.5)-.42)*68.);
  float line=min(1.,gild+inlay);
  float ink=textBlock(uv,seed);
  vec2 center=(uv-vec2(.49,.54))*vec2(1.,.87);
  float radial=length(center);
  vec2 z=center/max(.001,radial);
  for(int i=0;i<2;i++)z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y);
  float star=dLobe((radial-.09-.042*z.x)*84.)+.74*dLobe((radial-.177)*102.);
  if(seed<1.5){
    float moon=dFall(.092,.113,radial)*smoothstep(.084,.097,length(center-vec2(.045,.028)));
    star=moon+.63*dLobe((radial-.159)*93.)+glint(center-vec2(.054,.033),.045);
  }else{
    star+=.61*dLobe((radial-.074+.042*z.x)*79.);
  }
  if(seed>3.5){
    float phase=seed>5.?1.:-1.;
    float valley=length(center-vec2(.06*phase,.035));
    float sun=dLobe((radial-.066)*112.)+.82*dLobe(29.*radial);
    float longRay=dLobe((radial-.113-.032*z.x)*71.);
    star=phase<.0?sun+.73*longRay:.84*dLobe((valley-.083)*94.)+.8*dLobe((radial-.12)*108.);
  }
  float hatch=smoothstep(.173,.207,radial);
  ink=ink*hatch+star;
  float fillet=abs(abs(uv.x-.5)-.415)+abs(abs(uv.y-.5)-.39);
  line+=dLobe((fillet-.072)*79.);
  float along=uv.x*.89-uv.y*.34;
  float moving=.44+.46*sin(1.72*t+seed)+.093*sin(3.21*t);
  float flick=dLobe((along-moving)*8.7);
  float curl=uv.x;
  float gutter=1.-.82*dLobe(curl*12.)-.21*dLobe(curl*4.5);
  float raking=dLobe((curl-.272)*4.6);
  float worn=dLobe(min(min(uv.y,1.-uv.y),1.-uv.x)*21.);
  vec4 pulp=dTap(uv*vec2(6.,9.)+seed);
  float grain=.052*(fibre.r-.5)+.09*(pulp.y-.5)+.043*(fibre.z-.5);
  float face=.66+.21*raking+.097*facing+.049*uv.y+grain-.166*worn;
  vec3 paper=mix(vec3(1.09,.82,.485),vec3(1.,.941,.77),.29+.29*pulp.z+.22*raking);
  vec3 page=paper*face;
  page*=1.-.74*clamp(ink+.62*line,0.,1.);
  float filigree=dLobe((abs(uv.y-.5)-.392)*103.)+dLobe((abs(uv.x-.5)-.412)*152.);
  page+=vec3(.21,.11,.023)*filigree*(.53+.44*fibre.g);
  page=mix(page,vec3(.017,.072,.076)+jade*(.16+.18*fibre.g+.18*star),.98*dFall(.158,.176,radial));
  page+=honey*(.74+.14*facing+.17*fibre.r)*star;
  page+=honey*(.32+.42*fibre.r)*dLobe((radial-.172)*94.);
  page*=1.-.26*dLobe((radial-.195)*100.);
  page+=whiteMint*dLobe(34.*radial)*(.36+.35*lit);
  page+=(.39+.52*lit)*flick*(line*.58+star*.7+ink*.22+.055)*honey;
  page+=whiteMint*lit*(.67*star+.32*ink+.24*line+.05)*(.78+.26*fibre.z);
  page+=aqua*(.065+.16*lit)*smoothstep(.69,1.,uv.y);
  page*=max(.093,gutter);
  page+=honey*.17*dLobe((uv.y-.008)*76.)*gutter;
  return page;
}
`,a=`
float coverLift(float t,float light){return sin(1.6*t)*.005+sin(2.72*t+.3)*.002+.004*light-.002;}
// Match both inspection camera distances in RevealFraming. Fit the
// complete turn inside the clearance above the card, with no Y squash.
float coverWidth(float full,float high,float tight,float aspect){
  float tier=.226+.058*full+.032*high;
  return tier*min(1.,mix(.146,.076,tight)/(.316*aspect));
}
float crownAt(float tight){return mix(.898,.947,tight);}
`;export{a as p,e as s};
