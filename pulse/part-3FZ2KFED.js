import"./part-K4CUX6EG.js";var t=`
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
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float x=uv.x-.5;
  float y=uv.y-.5*(uCard.w+uCard.y);
  vec2 p=vec2(x*mix(.517,uAspect,.39),y);
  float h=length(p);
  vec2 dir=p*inversesqrt(.001+dot(p,p));

  float side=abs(dir.x);
  // The impulse reaches the sides first. A slow return has no second attack.
  float lag=.055*dir.x+.046*dir.y+.092*(1.-side);
  float age=t-lag;
  float load=smoothstep(.0,.33,t)*(1.-smoothstep(.32,.58,t));
  float force=advance((age-.32)/.76);
  float press=force*(1.-.32*smoothstep(.93,2.1,age));
  float peak=bell((age-.80)*2.8)*force;
  // T4 displaces a second layer. Its lag belongs to the burst alone.
  float after=high*advance((age-.56)/.95);
  float swell=after*(1.-.4*smoothstep(1.3,2.45,age));
  float sustain=smoothstep(1.,2.,t);
  float breathe=sin(t*1.19+.31*sin(t*.62))+.22*sin(t*2.38-.9);
  float pulse=breathe*sustain;
  float travel=.21*force+.34*press+.088*pulse;
  vec2 source=p+vec2(.034*sin(4.*y),-.02*x);
  vec4 ambient=turbulence(source*vec2(7.8,6.3)-dir*travel+vec2(77.1,4.71),t);
  vec4 mist=turbulence(source*vec2(18.,13.3)+1.45*ambient.zw-dir*(travel*.72),t*.8);
  float density=sat(.48+ambient.r+.74*mist.g);
  float depth=(.11+.32*force+.1*peak+.16*swell)*(.34+.66*full);
  vec3 col=vec3(.004,.012,.034)+vec3(.016,.084,.144)*depth*(.4+ambient.a);
  col+=vec3(.1,.42,.19)*density*density*depth;
  // Radial, stretched fibers in the pressurized air.
  vec2 tangent=dir*vec2(8.6,7.5)+1.27*ambient.rg+.53*mist.ba;
  vec4 rays=sampleField(tangent+vec2(.04*t,.0));
  vec4 glint=sampleField(tangent*3.84+1.3*rays.ba);
  float shaft=pow(sat(.42+.68*rays.r+.46*glint.a+.48*ambient.r),3.);
  col+=vec3(.38,.51,.21)*shaft*(.08+.52*peak+.42*press+.19*pulse)*(.09+.64*full+.27*high)*smoothstep(.12,.31,h);
  // Deep layer moves less, and remains visible when the near mass relaxes.
  if(high>.5){
    float reach=.31+.077*swell+.011*pulse;
    float dr=length(vec2(p.x*1.37+.073,p.y-.024)) -reach -.048*side+.092*ambient.g+.036*mist.r;
    vec4 wake=turbulence(vec2(8.1*x-2.*y+ambient.r,37.*dr+.64*ambient.b),t);
    dr+=.052*wake.x;
    float smolder=after*(.54+.18*sin(t*1.12+dir.x*3.)+.68*bell((age-1.15)*2.4));
    float ridge=falloff(dr,.012)*(.86+wake.g+mist.g);
    col+=vec3(.041,.29,.27)*smolder*(ridge+falloff(dr,.06))*(1.+wake.a);
    col+=vec3(.44,.84,.56)*smolder*falloff(dr,.002+fwidth(dr)*.32)*max(0.,.45+1.84*wake.z);
  }
  // Massive, asymmetric front. The luminous wake sits beyond its shadow.
  float extent=.218+.025*full-.022*load+(.038+.037*full)*press+.021*force+.016*high+.009*pulse;
  float shear=x*.088+.057*sin(9.*y+.28)+.012*sin(t*.78+y*7.);
  vec2 a=vec2(p.x*1.39-.72*shear,y+.127*x-.041*sin(x*4.5));
  float l=length(a);
  float edge=l-extent-(.018+.063*full)*side+.074*ambient.x+.023*mist.w+.019*sin(9.*x+2.8*y)+.041*dir.y*dir.x;
  float s=dot(a,vec2(.9,-.38))+.094*ambient.g;
  vec4 warp=turbulence(vec2(s*13.,edge*16.)+vec2(.25,3.4),t*.84);
  float d=edge+.042*warp.x+.022*warp.y;
  vec2 stria=vec2((s+warp.g*.045)*21.,d*62.+1.26*warp.w+.51*mist.x);
  vec4 fil=sampleField(stria);
  vec4 thread=sampleField(stria*vec2(2.73,3.9)+fil.zw);
  d+=.0044*fil.x+.0021*thread.y;
  float aa=max(fwidth(d)*.5,.0005);
  float rim=falloff(d,.0025+aa);
  float body=falloff(d-.016,.03);
  float ratio=sat(.52+.73*warp.w+.64*ambient.g+.44*fil.g);
  float pockets=sat(.52+ambient.g+.79*mist.b+.61*warp.z);
  float shade=smoothstep(-.046,.013,d)*(.48+.52*full);
  float heat=sat(.28+.48*dir.y+.99*ambient.w-.36*dir.x+.055*peak);
  vec3 jade=mix(vec3(.003,.156,.12),vec3(.29,.34,.041),heat);
  vec3 gold=mix(vec3(.29,.95,.51),vec3(1.72,.96,.39),heat);
  float weight=(.11+.64*force+.14*pulse+.77*peak+.12*load)*(.52+.37*full+.11*high);
  // Keep the front open at opposite corners, even when the card is hidden.
  float gap=sat(.62+1.33*dir.y*dir.x+.61*mist.a-.68*ambient.w-.26*side);
  float opening=smoothstep(.06,.79,gap);
  float local=mix(smoothstep(.24,.69,side),1.,full);
  weight*=(.19+.97*opening)*local;
  float str=pow(sat(.52+.87*fil.w+.49*thread.g+.45*warp.r),3.);

  float spark=falloff(d+.015+.018*warp.b+.007*fil.w,.0015+aa);
  float contrast=sat(.57+.32*fil.a+.41*thread.z+.34*mist.g);
  vec3 under=vec3(.005,.012,.028)+vec3(.008,.087,.108)*(.33+density)*(.32+.39*force);
  under+=jade*falloff(d+.026,.032)*(.13+ratio*.45)*weight;
  under+=jade*sat(.11+mist.b+ambient.w)*(.12+.22*force+.15*pulse)*full;
  col=mix(under,col,shade);
  col+=jade*weight*(body*(.34+ratio)+.18*falloff(d,.082))*(.25+pockets);
  col+=gold*weight*(rim*(.47+1.38*ratio)+(.68+.62*peak)*spark)*(.37+ratio)*contrast;
  col+=gold*falloff(d,.016)*weight*pow(contrast,4.);
  col+=gold*weight*falloff(d,.026)*str*(.48+ratio);
  // A deeper layer erupts from the dark mass through a pair of offset shoulders.
  vec2 vane=vec2(.85*dir.x-.73*dir.y,.19*dir.x+.69*dir.y);
  float bias=.25*sin(7.*h-1.5)-.62*dir.y*dir.x;
  vec2 fan=vec2(6.*(vane.x+bias),vane.y*2.4+6.*h-1.54*travel);
  fan+=1.22*ambient.xy+.31*warp.xy;
  vec4 grain=ambient;
  if(full>.5) grain=turbulence(fan+vec2(1.5,5.7),t*.95);
  float cap=falloff(d+.06,.053)*(.66+.52*grain.b);
  float angle=smoothstep(-.28,.34,dir.x*dir.y+.22*grain.a);
  float pressure=(.21+.79*full)*local*(.14+.74*press+.235*peak+.11*pulse);
  float buds=sat(.36+grain.x+.73*grain.y+.75*ambient.a);
  col+=mix(vec3(.012,.49,.26),vec3(.97,.82,.21),buds*buds)*buds*cap*pressure;
  if(high>.5){
    float run=advance((age-.37)*1.79);
    float rad=l-.13*run-.08*press-.066*swell;
    float reach=bell((rad-.15)*8.)*smoothstep(.09,.24,h);
    vec2 fl=vec2(15.*(vane.x+bias+.23*ambient.z+.12*grain.x),rad*4.);
    vec4 split=sampleField(fl+.31*mist.zw);
    vec4 streak=sampleField(fl*vec2(2.85,2.4)+.88*split.zw);
    float crest=sat(.46+grain.b+.56*split.g+.34*streak.a*(1.-smoothstep(.6,1.9,fwidth(fl.x)*2.85))+.47*ambient.y);
    float ember=sat(.35+.24*fl.y+.63*warp.g-.42*dir.x);
    vec3 glintColor=mix(vec3(.023,.53,.22),vec3(1.,.61,.119),ember);
    float shaftLight=run*(.46+.82*bell((age-1.08)*2.54)+.22*sin(t*1.43+dir.x*2.));
    col+=glintColor*crest*crest*reach*shaftLight*(.18+angle)*(.28+buds*buds);
    col+=vec3(.91,1.,.62)*pow(crest,6.)*shaftLight*reach*(.16+angle)*.74;
    // The near layer parts, disclosing folds in the darker body. The phase
    // runs out of the mass, leading the much slower wake on its far side.
    vec2 silk=vec2(9.1*(vane.x+.79*bias+.149*grain.g),9.8*h-1.4*run-.32*pulse-.065*t);
    vec4 fold=sampleField(silk+vec2(2.6,4.)+.91*grain.rg+.85*ambient.zw);
    vec4 fiber=sampleField(silk*vec2(2.78,1.84)+fold.rb+1.4*ambient.zw+.6*mist.rg);
    float seam=fold.x+.51*fold.w+.29*fiber.z+.17*grain.a;
    float slope=clamp(fwidth(seam),.012,.42);
    float spine=falloff(seam,.049+.37*slope)*.12/(.094+slope);
    float thin=falloff(seam-.154,.021+.35*slope)*.047/(.045+slope);
    float veil=bell((d+.078)*10.1)*smoothstep(.16,.34,l)*run;
    float flex=sat(.45+.72*fold.g+.61*grain.r+.37*mist.r+.21*dir.x);
    float lit=veil*(.63+.82*fiber.a)*(.35+flex+peak*.53)*(.78+.28*sin(t*1.48+dir.y));
    col+=mix(vec3(.018,.42,.31),vec3(.89,.78,.19),flex*flex)*lit*
      ((.10+flex*.11)*flex+(.09+.77*flex*flex)*(spine+.85*thin));
  }
  // Let warmer light break through only the thinnest part of the front.
  col+=vec3(1.31,.73,.13)*weight*falloff(d+.039+.11*warp.r,.012)*
       pow(sat(.29+1.33*grain.a+.84*fil.g+.5*ambient.w-.36*dir.x),3.)*(.32+.68*full);
  float lum=dot(col,vec3(.21,.68,.11));
  col=mix(col,lum*vec3(1.,1.,.91),.38*smoothstep(.48,1.62,lum));
  return col*(.32+.68*smoothstep(.005,.147,uv.y))*(1.-.43*smoothstep(.89,1.,uv.y));
}
`;export{t as primal};
