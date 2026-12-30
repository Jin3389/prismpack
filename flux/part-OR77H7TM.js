import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var o=e+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  vec2 center=(uCard.xy+uCard.zw)*.5;
  float x=2.*(uv.x-center.x);
  float y=uv.y-center.y;
  float height=clamp(.5*(uCard.w-uCard.y),.245,.286);
  float still=t*.295+.128*sin(.397*t);
  float inhale=.52+.48*sin(.97*t+.18*sin(.37*t));
  float phase=t-.092;
  float wake=advance((phase+.11)/.84);
  float meet=stroke(t,.632,1.089,1.871);

  // The distant atmosphere remains continuous when the card is dragged away.
  vec2 p=vec2(x*uAspect*.5,y);
  vec4 cloud=turbulence(p*vec2(4.86,5.9)+vec2(.493,4.039),.69*t);
  vec4 wash=turbulence(p*vec2(11.83,8.86)+1.68*cloud.zx+vec2(.04*t,1.42),.74*t);
  float vapour=sat(.48+1.3*cloud.b+.78*wash.b+.38*wash.g);
  float centerLight=bell(3.53*(p.x-.17*sin(y*7.+.42*still)+.09*cloud.a));
  vec3 ink=vec3(.003,.013,.037);
  vec3 air=mix(vec3(.007,.079,.136),vec3(.037,.169,.098),smoothstep(-.34,.46,y));
  vec3 col=ink+air*(.12+vapour*vapour)*(.32+.74*centerLight)*(.59+.57*wake);
  float backlight=bell((p.x+.032*sin(14.*y)+.08*cloud.r)*8.);
  col+=vec3(.076,.452,.246)*(.13+.19*meet)*backlight*(.14+vapour);
  // From right to left below, from left to right above. Different delays
  // and footprints give the foreground a slower, wider turn.
  float sky=smoothstep(-.137,.161,y);
  float hand=sky*2.-1.;
  float r=y*hand;
  float along=x*hand;
  float nearTime=phase-.206*sky-.32*(along+1.);
  float lit=advance((nearTime+.08)/.487);
  float sweep=stroke(nearTime,-.058,.19,.748);
  float unfurl=advance((nearTime+.031)/.956);
  float turn=.135*sin(.74*still);
  float arc=along+.047*sin(4.65*along+.94*still)+.024*sin(6.8*along-1.2*still);
  float crestAt=.36+.096*sin(.81*still);
  float bough=bell(2.66*(arc-crestAt));
  float lift=height+.037+.027*unfurl;
  float crown=lift-.068*arc*arc+.04*bough+.013*sin(6.2*arc+.59*still)+.008*sin(1.78*still+3.1*arc);
  float swell=lift+.017-.018*arc-.091*arc*arc+.022*sin(4.32*arc+.92*still+1.26)+.023*bell((arc+.43+turn)*3.72);
  float curve=mix(swell,crown,sky);
  float twist=(.032*cloud.y+.014*wash.g)*(.71+.29*sky);
  float d=r-curve+twist;
  float width=.018+.026*mid+.006*high;
  // View the distant sheet more nearly edge-on and the nearer one obliquely.
  float lean=mix(3.3-1.98*along,-1.36*along+.71,sky);
  float rel=along+(lean+(2.28-1.08*sky)*sin(4.5*along+still+8.*d))*d+.045*cloud.x+.055*wash.z;
  vec2 map=vec2(rel*4.64-.524*still-.54*lit,d*9.18);
  vec4 fold=turbulence(map+vec2(6.42,7.51),.56*t);
  vec4 grain=sampleField(vec2(12.7*rel-.43*still,48.*d)+1.53*fold.xy+.84*wash.xz);
  float ripple=d+.012*fold.y+.0027*grain.r;
  float xRay=rel+.068*fold.x;
  vec4 silk=sampleField(vec2(21.*xRay-1.46*still-1.53*lit,d*8.1+.4*still));
  vec4 fine=sampleField(vec2(56.*xRay-3.84*still-3.94*lit,d*12.2+1.6*fold.b));
  float lanes=sat(.464+.66*silk.y+.34*fine.z+1.046*fold.a+.77*cloud.a);
  float body=smoothstep(-.022,.016,ripple)*falloff(ripple,width*1.74);
  float waves=sat(.58+1.35*fold.b+.56*grain.g+.58*wash.r);
  float core=falloff(ripple,.00186+.36*fwidth(ripple));
  float bloom=falloff(ripple,.015+.009*high);
  float glow=falloff(ripple,.079);
  float shade=bell((ripple+.036)*21.);
  float weight=bell(1.78*(along-.059-.23*sin(still*.68)));
  float living=.16*sin(3.764*along-1.82*still+.46*fold.x);
  float power=lit*(.384+.186*mid+.088*high+.064*inhale+.642*sweep+.213*meet+living);
  // A veil curves past each side. Energy from the lower return travels
  // upward on the left and the canopy sends the answering wave down the right.
  float east=smoothstep(-.54,.54,x);
  float speed=1.-2.*east;
  float stepTime=t-.36-.42*east-(y*speed+.23)*.846;
  float relay=advance((stepTime+.172)/.72);
  float surge=stroke(stepTime,-.066,.183,.648);
  float side=abs(x)-.84+1.57*y*y+.108*sin(y*8.2+.56*still+east*2.51)+.145*cloud.r;
  vec4 drift=sampleField(vec2(3.61*side,5.33*y-.436*speed*still)+1.39*wash.yx);
  float stream=side+.071*drift.y+.056*wash.a;
  float bend=bell(4.4*stream);
  float thread=falloff(stream-.124*wash.y,.037);
  float window=(1.-smoothstep(.197,.32,abs(y)))*smoothstep(.27,.73,abs(x));
  float flank=window*mid*(.46+.24*high)*(.72*relay+.64*surge)*(.62+.44*vapour);
  col+=mix(vec3(.04,.492,.248),vec3(.014,.366,.393),east)*flank*
       (.31*bend+.328*thread+.181*falloff(stream+.145+.136*cloud.a,.113))*(.72+.71*drift.z);
  col+=vec3(.14,.49,.254)*window*surge*mid*bell(stream*2.1)*.241;
  vec3 jade=mix(vec3(.014,.681,.462),vec3(.163,.727,.191),sky);
  vec3 lemon=mix(vec3(.54,1.027,.63),vec3(1.27,.992,.438),sky);
  vec3 far=mix(vec3(.034,.342,.488),vec3(.012,.54,.489),sky);
  vec3 color=mix(jade,lemon,sat(.035+.91*weight+.684*fold.z));
  vec3 curtain=far*glow*(.124+.34*waves);
  curtain+=mix(jade,far,smoothstep(.011,.119,ripple))*body*(.081+2.18*lanes*lanes)*(.51+weight)*(.18+.82*mid);
  curtain+=color*(.243+1.132*waves)*(1.339*core+.327*bloom);
  curtain+=jade*.62*falloff(ripple-.021+.045*fold.w,.014)*lanes;
  float split=.052*bell(2.4*(arc+.36+.29*sky+turn));
  float curl=ripple+split+.034*fold.z+.018*fold.g;
  vec3 lip=lemon*(.4+.84*waves)*(.35+.86*weight);
  curtain*=1.-.53*mid*falloff(curl-.014,.016);
  curtain+=lip*mid*(.29*falloff(curl,.006)+.139*falloff(curl,.022));
  float sheaf=ripple+.06*fold.b-.042*fold.r;
  float pearl=falloff(sheaf,.009+.43*fwidth(sheaf));
  curtain+=color*(.154+.362*lanes)*pearl*mid;
  if(high>.5){
    float otherTime=t-.286-.34*(1.-along);
    float second=advance((otherTime+.11)/.64);
    float crest=stroke(otherTime,.018,.398,.936);
    float backTop=height+.071-.083*arc*arc-.047*sin(3.44*arc-.289*sin(still)+.96);
    float backLow=height+.066-.028*arc-.039*cos(3.6*arc-.31*sin(still)+.168)-.031*arc*arc;
    float seam=r-mix(backLow,backTop,sky)+.023*(1.-second)+.034*cloud.b;
    vec4 haze=turbulence(vec2(5.82*along+.384*still,21.*seam)+vec2(.74,2.18),.61*t);
    seam+=.015*haze.a+.005*grain.x;
    float braid=falloff(seam,.0023+.413*fwidth(seam));
    float loop=falloff(seam,.017);
    float depth=sat(.5+haze.g+.84*haze.b+.77*cloud.g);
    float over=smoothstep(-.16,.27,-along);
    float contact=bell((seam-ripple)*21.)*meet;
    vec3 cool=mix(vec3(1.,.825,.247),vec3(.072,.83,.79),sky);
    vec3 flux=cool*second*(.553+.371*crest+.26*contact+.082*cos(4.08*arc+still))*(.26+depth);
    vec3 rear=flux*(.93*braid+.51*loop+.37*falloff(seam-.065*haze.z,.041));
    rear+=flux*falloff(seam+.017+.057*haze.r,.007)*.72;
    float under=seam+.029-.035*haze.z+.013*grain.g;
    rear*=1.-.67*falloff(under,.011);
    rear+=flux*falloff(under+.009,.002+.46*fwidth(under))*(.23+.44*waves);
    rear*=1.-.91*(1.-over)*shade;
    curtain*=1.-.83*over*falloff(seam+.021,.034)*second;
    col+=rear;
    col+=color*contact*bell(ripple*14.)*.266;
    // A reflected streak travels across a fold instead of lighting the whole sky.
    float streak=(along+.73-1.84*advance((t-.61)/1.266))*.7;
    float highlight=bell(streak*4.85)*stroke(t,.586,1.096,1.935);
    col+=lemon*highlight*(.13*glow+.36*core+.485*bloom)*(.44+waves);
  }
  col*=1.-.48*lit*shade;
  col+=power*curtain;
  col+=jade*weight*glow*(.117+.176*mid)*lit;
  float intensity=dot(col,vec3(.22,.64,.14));
  col=mix(col,intensity*vec3(1.,1.,.92),.66*smoothstep(.55,1.58,intensity));
  return col*(.21+.79*smoothstep(.005,.155,uv.y))*(1.-.63*smoothstep(.88,1.,uv.y));
}
`;export{o as bloom};
