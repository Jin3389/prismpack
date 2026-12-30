import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var t=e+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float x=(uv.x-.5)*.5, y=uv.y;
  float h=1.-y;
  float tick=t-.47*y-.116*x;
  float push=stroke(tick,.085,.362,.961);
  float rise=advance((tick-.056)/.68);
  float surge=stroke(t-.231*x,.44,.803,1.64);
  float inhale=sin(1.36*t+.34*sin(.61*t)+6.*x);
  float roll=sin(1.12*t+.406*sin(.49*t)+7.*y);
  float hand=advance((t-.036)/.64);
  vec3 dark=vec3(.004,.009,.033);
  vec3 indigo=vec3(.05,.123,.289);
  vec3 surf=vec3(.079,.418,.65);
  vec3 foam=vec3(.867,1.166,1.146);
  vec3 life=vec3(.114,.887,.745);
  vec4 sea=turbulence(vec2(5.63*x+.098*t,5.75*y+.414*rise),.57*t);
  vec3 color=dark+indigo*(.18+.37*y+.21*sea.w);
  // A bright window in a compressed, moving roof of water.
  float uplift=.049*surge+.009*inhale;
  float v=h-.157*x+uplift+.027*sea.z;
  float lens=.099+max(v+.075,.029);
  vec2 roof=vec2((x+.042)/lens,1.84*log(lens));
  float shift=.148*t+.361*rise;
  vec4 rip=turbulence(roof*vec2(3.23,4.32)+vec2(shift,-.27*shift)+.93*sea.xy,.82*t);
  vec4 lace=turbulence(roof*vec2(7.51,11.29)+1.83*rip.xy+.57*sea.zw,t);
  float wrack=v+.046*rip.z+.023*lace.y;
  float cap=1.-smoothstep(.078,.228+.041*hi,wrack);
  float sun=x+.048+.11*h+.021*roll+.024*sea.y;
  float slit=bell(sun*8.51)*bell((wrack-.105)*12.);
  float luma=sat(.53+1.44*rip.x+.86*lace.w+.57*sea.x);
  float veil=hand*(.39+.176*mid+.146*hi+.476*surge+.073*inhale);
  float refraction=falloff(rip.y+.29*lace.x-.137,.058);
  color+=surf*cap*veil*(.089+.361*luma+.37*refraction)*(.39+.77*slit);
  color+=foam*cap*veil*slit*(.097+1.276*luma*luma+.33*refraction);
  // Oblique shafts diverge from the incandescence under the surface.
  float ray=(sun-.432*h+.019*sea.b)/(.211+h);
  vec4 shaft=sampleField(vec2(ray*17.2+.27*t, .44*shift+.17*h));
  vec4 caustic=sampleField(vec2(ray*47.3+.71*shaft.y,.72*t+.13*sea.r));
  float fan=bell(ray*2.41)*exp2(-4.78*h);
  float illum=sat(.35+.843*shaft.z+.475*caustic.y+.46*sea.r);
  color+=mix(surf,foam,.31)*fan*veil*(.096+.84*illum*illum)*smoothstep(.012,.153,wrack);
  float sheen=bell((wrack-.063)*12.)*bell((x+.06)*7.);
  float mirror=falloff(rip.z+.069-.286*lace.r,.041);
  color+=vec3(.82,.81,.76)*sheen*veil*mirror*(.31+1.31*luma)*(.31+.69*hi);
  // Reflected caustics ripple along the contact between warm and cold water.
  float shelf=wrack-.139+.009*lace.b+.046*rip.g+.022*sea.w;
  color+=surf*veil*falloff(shelf,.028)*(.14+.226*luma);
  color+=foam*veil*falloff(shelf,.004+.21*fwidth(shelf))*luma*luma*(.193+.286*mid);
  float crossing=bell((x-.07-.125*sea.g)*5.7)*bell((y-.64-.14*sea.w)*7.);
  color+=surf*crossing*veil*(.148+.176*sea.b);
  color*=1.-.7*smoothstep(.0,.32,h-.28+.062*sea.w-.28*x);
  // Swell rising from below. The far pressure wave arrives before the
  // displaced water rolls off the shoulders of the current.
  float offset=x+.036*sin(8.*y-1.18*t)+.013*inhale;
  float width=abs(offset);
  float arch=1.31*width*width+(.181+.081*mid+.073*hi)*smoothstep(.124,.304,width);
  float apex=y-.124-.035*rise-.067*push-.027*inhale-.261*x-arch;
  vec2 flow=vec2(x*6.7+.34*roll,(apex-.14*t-.17*rise)*6.7);
  vec4 crest=turbulence(flow+.77*sea.yw,t*.717);
  vec4 swirl=turbulence(vec2(2.18,2.87)*flow+1.56*crest.rg+.76*sea.zw,.96*t);
  vec4 fizz=sampleField(flow*vec2(5.34,7.44)+2.22*swirl.rg+1.46*crest.yx);
  float front=apex+.133*crest.w+.126*sea.y+.057*swirl.z+.016*fizz.w;
  float density=sat(.47+1.41*crest.x+.75*swirl.y+.42*fizz.w);
  float charge=hand*(.393+.236*mid+.112*hi+.615*push+.101*roll);
  float glow=bell(front*7.8)*(.36+.87*density);
  float lip=falloff(front,.008)*(.21+1.39*density);
  color+=indigo*glow*.687;
  color+=surf*charge*(glow*.51+lip*.65);
  color+=foam*charge*falloff(front,.003+.57*fwidth(front))*density*density;
  float inside=1.-smoothstep(-.023,.013,front);
  color=mix(color,dark+indigo*(.086+.36*density),inside*.794);
  float edge=front-.056+.061*swirl.w+.046*sea.z-.123*crest.y;
  float skin=falloff(edge,.035);
  color+=life*charge*(.227*skin+.671*falloff(edge,.012))*density;
  if(mid>.5){
    float thread=front+.037+.074*crest.z+.055*swirl.x+.021*fizz.y;
    float tone=sat(.41+1.24*swirl.w+.62*crest.z+.26*fizz.b);
    color+=mix(indigo,life,tone)*charge*falloff(thread,.037)*.33;
    color+=foam*charge*falloff(thread,.004+.56*fwidth(thread))*tone*.518;
  }
  if(hi>.5){
    float flare=stroke(t,.61,1.071,1.79);
    float lift=.028*roll+.036*flare;
    float wake=y-.119-.396*x-.034*sin(.983*t+15.*x)-1.64*x*x-lift;
    vec4 boil=turbulence(vec2(9.31*x-.298*t,wake*24.)+1.17*sea.xy,t*.63);
    vec4 skim=sampleField(vec2(44.*x-.43*t,99.*wake)+1.73*boil.wz+1.66*sea.xy);
    wake+=.009*skim.y+.059*boil.w+.078*sea.x;
    float spill=sat(.43+1.38*boil.g+.712*sea.x+.33*skim.y);
    float echo=advance((t-.461)/.81)*(.8+.151*inhale)+.85*flare;
    float edge2=wake+.025+.046*boil.r+.011*skim.z;
    float body=bell((wake+.021)*27.);
    color*=1.-.74*body;
    color+=surf*echo*body*(.14+.47*spill);
    color+=mix(indigo,foam,spill)*echo*falloff(edge2,.006)*spill*.75;
    color+=life*echo*falloff(wake,.024)*spill*.87;
    color+=foam*echo*falloff(wake,.002+.46*fwidth(wake))*spill*spill;
  }
  return color*(.106+.894*smoothstep(.0,.143,y))*(1.-.48*smoothstep(.923,1.,y));
}
`;export{t as undertow};
