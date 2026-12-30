import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var a=e+`
const vec3 pitch=vec3(.009,.004,.021);
const vec3 velvet=vec3(.118,.058,.183);
const vec3 violet=vec3(.294,.174,.598);
const vec3 lilac=vec3(.662,.619,1.01);
const vec3 silver=vec3(.954,.965,1.105);
const vec3 wine=vec3(.816,.078,.19);

float pressure(float t){
  return sin(.916*t+.23*sin(.72*t))*.65+.35*sin(1.37*t-.872);
}
// x coordinates where each front intercepts the distant source. A lower
// tier never casts the second, closer shadow all the way across the source.
vec2 windowAt(float t,float mid,float high){
  float draw=advance((t-.115)/1.08);
  float over=stroke(t,.368,.974,2.277);
  float late=advance((t-.453)/1.011);
  float settle=stroke(t,.734,1.306,2.26);
  float left=-.351+draw*(.273+.033*mid+.017*high+.012*pressure(t))+.014*over;
  float right=.361-late*mid*(.242+.096*high+.017*pressure(t-1.07))-.011*settle*mid;
  return vec2(left,right);
}

// Each front has a broad, heavy side and a narrow torn penumbra. The
// striations are in the moving shadow's coordinates, never the sky's.
vec3 occlude(vec3 sky,float d,float h,float lean,float seed,float t,
             float energy,float close,float fade){
  if(d>.162||fade<=0.)return sky;
  vec2 local=vec2(d*16.,(h+lean*d)*25.72+seed);
  local.x+=.36*sin(h*74.+lean*4.);
  vec4 wave=turbulence(local,.36*t);
  float fold=d+(.034*wave.x+.019*wave.a)*(.93-.49*close);
  float skew=h+lean*fold;
  vec4 tear=sampleField(vec2(129.*skew+seed-.1*t,11.*fold+wave.b));
  fold+=(.0062-.0031*close)*tear.z;
  vec4 stria=sampleField(vec2(129.*fold+wave.g,19.45*skew+seed+.19*wave.r-.056*t));
  vec4 wisps=sampleField(vec2(331.*fold+.54*stria.y,48.*h+.37*wave.z+seed));
  float boundary=fold+.004*stria.z+.0023*wisps.x;
  float shadow=1.-smoothstep(-.0019,.0023,boundary);
  float light=falloff(boundary,.0017);
  float sheen=sat(.585+1.36*wave.b+.68*stria.x+.36*wisps.y);
  float groove=sat(.4+.69*wave.x+.41*wave.g-.57*stria.g+.13*wisps.b);
  vec3 hue=mix(violet,wine,.92*close);
  vec3 gleam=mix(lilac,vec3(1.16,.44,.395),close);
  vec3 mass=pitch+velvet*(.039+.24*groove)*(.58+.5*wave.y);
  mass+=hue*energy*(.4*sheen+.22*groove)*falloff(fold,.036-.011*close);
  mass+=gleam*energy*falloff(fold+.008,.0042)*groove*(.2+.44*sheen);
  vec3 c=mix(sky,mass,shadow);
  c+=energy*(gleam*light*(.57+1.23*sheen)+hue*falloff(boundary,.013)*(.144+.176*sheen));
  return mix(sky,c,fade*(1.-smoothstep(.109,.161,d)));
}

vec3 renderScene(vec2 uv){
  float x=(uv.x-.5)*.5,y=uv.y,t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float seed=11.7*uSeed;
  float top=uCard.w,base=uCard.y;
  float h=y-top-.087;
  float crest=stroke(t,.116,.613,1.57);
  float answer=stroke(t,.71,1.196,2.17);
  float pulse=pressure(t);
  float shine=.606+.097*pulse+.38*crest+.094*mid;
  vec2 p=vec2(x,y);
  vec2 gap=windowAt(t,mid,high);
  // A far light would continue down behind the print if nothing intercepted it.
  vec4 dust=turbulence(p*vec2(8.,12.)+vec2(.022*t,seed),.25*t);
  vec4 detail=sampleField(p*vec2(19.,37.)+1.17*dust.yx+seed);
  float silk=sat(.48+1.23*dust.z+.51*dust.x+.24*detail.w);
  float origin=-.011+.017*(uSeed-.5);
  float diff=x-origin-.147*h;
  float halo=bell(diff*7.41)*bell((h-.006)*9.83);
  float sun=bell(diff*37.)*bell((h-.003)*33.);
  vec4 lightVeil=sampleField(vec2(24.*diff+seed+.148*t,33.*h+1.7*dust.y));
  float litFold=sat(.49+1.43*lightVeil.x+.53*lightVeil.w+.49*dust.x);
  float spill=bell(diff*6.6)*bell((h+.175)*3.19);
  vec3 c=pitch+velvet*(.13+.24*silk+.31*spill);
  c+=violet*(.36+.69*silk)*shine*(.36*spill+.81*halo);
  c+=lilac*shine*halo*(.038+.36*litFold);
  c+=silver*sun*shine*(.38+.79*litFold+.24*high+.44*crest);
  float rays=(x-origin-.082*h)/(1.12-y);
  float mist=sat(.48+sampleField(vec2(rays*12.+seed,1.23*y+.084*t)).r+.64*dust.b);
  c+=lilac*shine*bell(5.51*rays)*(.082+.22*mist)*bell((h+.121)*3.41);

  float along=smoothstep(-.644,-.303,h);
  if(along>0.){
    // One long oblique crest and one blunter overhang, at different depths.
    float horn=h-.029;
    float left=gap.x+.318*horn-5.76*horn*horn+.02*sin(h*25.+.36*pulse);
    float right=gap.y+.38*h+4.15*h*h+.007*sin(h*26.+.76+.28*pressure(t-.48));
    float lobe=bell(8.3*horn);
    float back=(.35+.76*lobe+.34*crest)*(.79+.12*pulse);
    float front=(.26+.58*bell(8.7*(h+.036))+.36*answer)*(.83+.15*pressure(t-.38));
    c=occlude(c,x-left,h,-.7,seed+2.4,t,back,0.,along);
    float red=high*advance((t-.686)/.86)*bell(13.7*(h+.017));
    if(mid>.5)c=occlude(c,right-x,h,.33,seed+8.1,t,front,red,along);
  }

  if(y<base+.23){
    // Glints on a raked, uneven plane catch only the surviving sector.
    float z=y-.51*base;
    float delay=.298-.71*z;
    vec2 sector=windowAt(t-delay,mid,high);
    float reach=stroke(t-delay,.136,.651,1.572);
    float hot=stroke(t-delay,.784,1.253,2.219);
    vec2 slope=vec2(13.1*x+seed,106.*z+4.51*x);
    vec4 facets=turbulence(slope+.84*dust.zy,.16*t);
    vec4 micro=sampleField(slope*vec2(4.4,3.17)+facets.gb*1.9);
    float rough=.051*facets.x+.014*micro.w+.041*dust.z;
    float foot=(x+.057-.51*z+rough)/(1.37-2.02*z);
    float lit=smoothstep(-.009,.017,foot-sector.x)*(1.-smoothstep(-.016,.015,foot-sector.y));
    float axis=bell((foot-origin)*12.2);
    float plane=bell(14.86*z+.49*facets.b-.28*dust.a);
    float spec=sat(.372+1.64*facets.g+.42*micro.x+.5*facets.a);
    float gleam=spec*spec*spec*spec;
    vec3 low=velvet*(.16+.32*silk)*plane;
    low+=violet*(.038+spec*.23)*plane*(.23+.77*lit);
    low+=mix(lilac,silver,.87)*plane*axis*(.075+1.28*gleam)*lit*(.73+reach*.25+.081*pulse);
    low+=wine*high*plane*falloff(foot-sector.y,.009)*(.14+.611*gleam)*(.49+.66*hot);
    c+=low*(1.-smoothstep(base+.012,base+.214,y));
  }
  return c*(.2+.8*smoothstep(.005,.137,y))*(1.-.41*smoothstep(.934,1.,y));
}
`;export{a as umbra};
