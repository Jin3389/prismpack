var f=Object.defineProperty;var n=(a,e,t)=>e in a?f(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var i=(a,e,t)=>n(a,typeof e!="symbol"?e+"":e,t);import{aM as h}from"./three-Dt-ddIHR.js";import{m as d,a as p}from"./stage-CAXHsQx8.js";import{w as v}from"./optics-Do5rthWM.js";import{w as u,l as x}from"./particles-DPyuo4lO.js";const m=`
${v}
${u}
${x}
uniform vec4 uBeat;
uniform vec3 uSpark;
const vec3 ice=vec3(.81,.97,1.);
const vec3 jade=vec3(.065,1.,.62);
const vec3 deep=vec3(.018,.47,.52);

float beam(float x,float k){
  float aa=fwidth(x)*k;
  float gain=inversesqrt(1.+.22*aa*aa);
  return gain*dLobe(x*k*gain);
}
float crest(float d,float rise,float tail){
  return smoothstep(-rise,0.,d)*dFall(0.,tail,d);
}
vec3 silk(vec2 coord){
  vec3 a=dTap(coord).xyz-.5;
  vec3 b=dTap(coord*vec2(2.53,1.68)+.77*a.yx).xyz-.5;
  return a+.52*b+.235*(dTap(coord*vec2(5.51,3.12)+.85*b.zx).xyz-.5);
}
// A curved refracting sheet. Only the grazing parts carry a bright edge.
// Flow follows the surface even as its apparent inclination changes.
vec3 glass(vec2 xy,float time,float pulse,float pitch,vec3 hue,float code){
  vec2 q=vec2(xy.x,xy.y/pitch);
  float r=length(q);
  vec2 n=q/max(.001,r);
  float nearFace=smoothstep(-.95,.59,-n.y);
  float rad=r-1.;
  float flow=dot(n,vec2(.85,.43))+.085*rad;
  vec2 uv=vec2(flow*6.71+time*1.09+code,rad*6.2-.65*time);
  vec3 silkN=silk(uv);
  float rim=rad+.027*silkN.z;
  float wide=.68+.32*nearFace+.26*pulse;
  float slit=beam(rim,72./wide);
  float foil=beam(rim+.051+.034*silkN.x,47.);
  float ray=beam(rim-.087+.06*silkN.z,31.);
  float scatter=dLobe(7.1*rim);
  float scatter2=dLobe(3.38*rim);
  float beamlet=dLobe(5.*(silkN.y+.14));
  float glancing=.54+.35*n.x*n.x+.28*sin(4.8*flow+code+time);
  float drift=.5+.5*sin(n.x*4.2+time*1.73+code+1.5*n.y);
  float ink=.09+.35*nearFace+.41*glancing+.29*silkN.r+.11*drift;
  vec3 c=hue*(scatter*(.28+.26*silkN.x)+.113*scatter2);
  c+=mix(hue,ice,.49)*(slit*(.59+.52*beamlet)+foil*(.41+.51*silkN.z));
  c+=hue*ray*(.25+.35*silkN.x+.2*beamlet);
  return c*ink*(.49+.95*pulse)*smoothstep(.02,.38,r);
}
// One refracted point per level. Projecting to the nearest point on the
// arc avoids a loop over stars and keeps the cost fixed even at level 12.
vec3 stars(vec2 p,float t,float angle,float intensity,float snap,float pitch){
  float count=max(1.,uA);
  float along=clamp((p.x*.5+.5)*count,.01,count-.01);
  float id=floor(along);
  float axis=((id+.5)/count-.5)*2.;
  float entropy=fract(id*.618+.17);
  float move=sin(t*(.76+.28*entropy)+19.*entropy+1.16*axis);
  float xx=axis+(.21*move+.12*(entropy-.5))*(1.-.79*snap)/count;
  float sag=sqrt(max(.001,1.-xx*xx));
  float lift=.013*(1.-snap)*sin(19.23*entropy+t*2.63);
  vec2 delta=p-vec2(xx,xx*angle-pitch*sag+lift);
  float size=(.021+.012*entropy+.009*intensity+.01*snap)*min(1.,9./count);
  vec2 g=delta/size;
  float gleam=.56+.44*sin(5.1*xx+2.1*t+12.*entropy);
  g=mat2(1.,.14*move,-.14*move,1.)*g;
  g*=1.15-.37*gleam;
  float dotStar=dSpot(g*1.88)+.34*dSpot(g*.78);
  float spikes=dSpot(g*vec2(.45,8.6))+.61*dSpot(g*vec2(9.,.43));
  float soft=dSpot(g*.36);
  float window=dFall(.74,1.,abs(p.x-axis)*count);
  float accent=mix(gleam,1.,.51*intensity);
  vec3 c=(1.+.9*accent)*ice*(dotStar+.43*spikes);
  c+=vec3(1.,.83,.54)*dSpot(g*2.4);
  c+=mix(uSpark,ice,.33)*soft*.19;
  return c*window*(.74+.59*intensity+.35*snap)*step(1.,uA);
}
vec3 crown(vec2 p,float t,float f,float high,float hit,float drive){
  float settle=uBeat.z;
  float loose=1.-settle;
  float strike=uBeat.w;
  float swell=.052*(uBeat.x-.52);
  float wide=(.31+.045*f+.032*high)*uAspect;
  float rad=wide*(.95+swell+.068*hit);
  float lift=.887+.004*sin(.92*t)*settle;
  vec2 q=vec2(p.x,p.y-lift)/vec2(rad,min(rad,.182));
  float tilt=loose*(.195+.052*sin(2.2*t))+.027*settle*sin(.88*t);
  float tilt2=loose*(-.116+.024*sin(3.1*t))+.027*settle*sin(.88*t);
  float a=loose*(.081+.14*uBeat.x);
  float b=loose*(-.038-.123*uBeat.y);
  float pitch=.218+.052*drive+.033*hit;
  vec2 pa=vec2(q.x,q.y-a-q.x*tilt);
  vec2 pb=vec2(q.x,q.y-b-q.x*tilt2);
  vec3 light=mix(ice,uSpark,.79);
  vec3 c=glass(pa,t,uBeat.x,pitch,jade,.0)*(1.-.36*settle);
  c+=glass(pb,t,uBeat.y,pitch,light,14.4)*(.82-.32*settle);
  c+=stars(q-vec2(0.,b),t,tilt2,uBeat.y,hit,pitch);
  float dist=q.y+.057;
  float inside=dSpot(q*vec2(1.3,4.9));
  float blaze=.048+.21*hit+.16*drive;
  c+=mix(jade,ice,.55)*inside*blaze;
  c+=ice*dSpot(vec2(q.x*1.46,dist*68.))*(.33+.41*f)*hit;
  c+=ice*dSpot(vec2(q.x*7.7,dist*12.))*(1.4+high*.96)*hit;
  // High tier pressure peels off a second, larger refracting wave.
  float front=1.-exp(-4.8*max(0.,strike));
  float ring=crest(strike-.12,.14,.88);
  if(high>.5 && strike>-.02 && strike<1.01){
    vec2 arc=vec2(q.x/(1.+.47*front),(q.y-.15*front));
    c+=glass(arc,t,drive,pitch+.17*front,ice,27.)*.91*ring;
    float spark=crest(strike-.25,.26,.62);
    float ripple=length(vec2(q.x/1.26,(q.y-.13*front)/.52));
    vec3 bloom=mix(uSpark,jade,.45);
    c+=bloom*beam(ripple-.38-.59*front,13.)*spark*.41;
    // The flash tears open into bright fans on the same beat.
    vec2 fan=vec2(q.x,.84*q.y);
    float outflow=1.-exp(-3.65*max(0.,strike));
    vec2 angular=fan/max(.053,length(fan));
    vec2 grain=angular*vec2(16.,11.)+fan*3.-angular*outflow*2.1;
    float splinters=pow(.12+.88*dTap(grain).y,4.);
    float rim=length(fan);
    float jet=dLobe((rim-.94*outflow)*3.4)*smoothstep(.12,.29,rim);
    c+=mix(bloom,ice,.48)*jet*spark*splinters*.85;
    c+=ice*jet*spark*sunPollen(fan*15./(.61+.69*outflow),t)*.71;
  }
  float seed=loose*(.53-.56*uBeat.y);
  vec2 gem=vec2(q.x-seed,dist);
  float wake=.04+.28*drive+1.38*hit;
  c+=mix(ice,vec3(1.,.85,.54),.37)*wake*(
    dSpot(gem*vec2(22.,6.))+dSpot(gem*vec2(96.,3.64))*.57);
  return c;
}
vec3 rays(vec2 p,float t,float f,float high,float hit,float drive){
  float y=p.y-.865;
  if(y<-.052)return vec3(0.);
  float x=p.x/uAspect;
  float k=uBeat.z;
  float fan=x/(1.+1.92*y+.17*sin(13.*y+.16*t));
  fan+=.011*sin(10.*x+6.*y-t);
  float phase=t*.62;
  vec2 z=vec2(fan*31.+.69*sin(phase+fan*9.),y*3.7-phase);
  vec3 n=silk(z);
  float spire=pow(max(.001,.43+.57*n.x),3.);
  float threads=dLobe((n.z-.3)*6.);
  float cone=dLobe(fan*3.3);
  float side=dLobe((abs(fan)-.262)*12.);
  float opening=smoothstep(-.044,.044,y);
  float fall=.83+.17*sin(3.6*y+.6*t);
  float core=drive+.31*hit;
  vec3 c=mix(jade,ice,.47)*(.027+.65*spire+.046*threads)*(cone+.61*side)*fall;
  c*=opening*(.14+.29*f+.31*high+.77*core);
  c+=uSpark*spire*(.47+.53*side)*opening*(.54+.41*high);
  c+=mix(uSpark,ice,.41)*motes(vec2(fan*39.,y*11.-.63*t),2.4,.53,t)*(.41+core)*opening;
  float flare=dLobe((fan+.013*n.y)*12.)*opening;
  c+=mix(ice,uSpark,.59)*(.33+.62*n.x)*flare*(.12+.13*f+.42*high)*core;
  // The outer wave draws two trails of diffracted dust into the crown.
  float ridge=abs(fan)+.022*sin(y*20.+1.02*t)-.261;
  float sheet=dLobe((ridge+.035*n.x)*16.);
  float gold=beam(ridge+.016*n.y,135.);
  c+=high*(sheet*(.22+.24*n.x)+.34*gold)*mix(ice,jade,.36)*opening*(.21+core);
  return c*k;
}
vec3 pillars(vec2 p,float t,float f,float high,float hit,float drive){
  float x=p.x/uAspect;
  float y=p.y-.50;
  float edge=abs(x);
  float side=smoothstep(.23,.40,edge);
  float lane=edge-.414+.022*cos(y*8.)-.014*sin(t*.94+3.*y);
  float flow=t*.32+(max(.0,uBeat.w)*1.68)/(1.+2.3*max(.0,uBeat.w));
  vec2 uv=vec2(x*42.+sin(11.*y-.43*flow)*.51,(y-.14*flow)*4.5);
  vec3 n=silk(uv);
  float d=lane+.018*n.x;
  float field=dLobe(d*14.5);
  float thread=beam(d+.024*n.z,98.);
  float spark=motes(vec2(33.*x+.45*n.z,y*8.-flow),2.8,.61,t);
  float flare=dLobe((d-.042)*29.);
  float hot=dLobe((n.x-.26)*3.84);
  vec3 c=mix(jade,uSpark,.44+.24*n.x)*field*(.265+.31*n.z+.24*hot);
  c+=ice*thread*(.069+.25*hot+.25*hit);
  c+=uSpark*flare*(.16+.25*n.y);
  c+=mix(ice,uSpark,.27)*spark*(.32+.68*field);
  float shiver=sin(y*23.+6.1*n.z+1.45*t);
  float sweep=crest(uBeat.w-.8*(y+.41),.18,.48);
  float strength=.255*f+.19*high+(.22+.13*high)*hit+(.19*f+.22*high)*drive;
  c*=strength+.105*f*shiver+.51*high*sweep;
  return c*side*dFall(.309,.431,abs(y))*(.14+.86*uBeat.z);
}
// The lower horizon is a thin layer of resonating dust. Close crests are
// further apart, the finest oscillations disappear towards the horizon.
vec3 ground(vec2 p,float t,float f,float high,float hit,float drive){
  float x=p.x/uAspect;
  float v=p.y-.173;
  float phase=.56*t;
  float local=uBeat.w;
  float kick=crest(local,.17,.88);
  float pulse=uBeat.y;
  float drift=1.-exp(-3.13*max(0.,local));
  float shoulder=dLobe((abs(x)-.395)*11.);
  vec2 uv=vec2(x*10.2+phase,v*21.+.31*sin(x*9.3+phase));
  vec3 n=silk(uv);
  float mode=sin(x*8.1)*sin(3.8*t)+.43*sin(x*15.+.41)*sin(t*2.1);
  float lower=.020*cos(6.25*x+.14*sin(t))-.015;
  float flex=.008+.006*drive+.008*kick;
  float base=v+lower+mode*flex+.004*n.x;
  float light=.24+.42*f+.19*high+.19*pulse;
  vec3 hue=mix(uSpark,jade,.065+.21*drive);
  vec3 tone=mix(hue,ice,.24);
  float h=base-.012*drive;
  float form=h+.012*mode+.008*n.z;
  float ridge=beam(base,415.)+.29*dLobe(base*119.);
  float shoulderWave=beam(form,264.);
  float body=dLobe(base*27.);
  vec3 c=hue*(body*(.15+.21*n.z)+ridge*(.18+.16*pulse+.14*kick));
  c+=mix(hue,ice,.35)*shoulderWave*(.07+.08*pulse+.15*drive);
  c+=tone*body*shoulder*(.21+.21*pulse+.26*hit);
  if(f>.5){
    float wave=v+.043+.018*mode+.011*n.x-.026*x*x;
    float film=beam(wave,141.)+.28*dLobe(wave*54.);
    float film2=beam(wave+.012*n.z+.01,198.);
    c+=hue*(film+.57*film2)*(.088+.13*n.x+.09*drive);
    // Wave propagates out of the standing mode. Vary its width and
    // curvature, letting the crests dissolve into suspended grains.
    float z=v-.018+.128*drift-.18*x*x+.008*n.y;
    float wavelet=beam(z,215.)+.36*dLobe(z*59.);
    float fringe=beam(z+.018*n.x+.014,169.);
    c+=mix(hue,ice,.42)*(wavelet+.41*fringe)*kick*high*(.47+.44*n.y);
    vec2 grain=vec2(x*52.+.23*sin(16.*x+4.*h+t),v*43.-phase-.72*drive);
    float dust=motes(grain,1.29,.16,t)+.5*sunPollen(grain*1.41,t);
    float beads=dDust(uv+vec2(.0,-phase),8.,t,.074);
    c+=ice*(dust+.46*beads)*dLobe(h*27.)*(.51+.48*high+.52*drive);
    float jets=silk(vec2(x*48.+n.x,v*5.-t)).x;
    c+=mix(hue,jade,.4)*body*shoulder*(.23+jets*.42)*drive;
    float fan=abs(x)/(1.-.91*v)-.32;
    float rise=beam(fan+.038*n.z+.029*sin(12.*v+phase),23.);
    c+=tone*rise*(.28+.27*jets)*dLobe(v*15.)*(.15+drive)*high;
  }
  c+=ice*dSpot(vec2(x*4.3,base*206.))*hit;
  return c*light;
}
vec3 renderScene(vec2 uv){
  float t=uAge, f=step(2.5,uTier),high=step(3.5,uTier);
  vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
  float sky=smoothstep(.29,.94,p.y);
  float drive=uBeat.z*(.055+.14*f+(.945-.14*f)*uBeat.x);
  float hit=crest(uBeat.w,.14,.44);
  float dusk=.36+.64*smoothstep(0.,.26,t);
  vec3 haze=dTap(p*vec2(5.,6.)+vec2(.12,-.17)*t).xyz;
  vec3 c=vec3(.007,.012,.035)+uSpark*(.018+.079*sky)*(.4+haze.x);
  c+=deep*(.024+.14*sky)*haze.y;
  c+=mix(uSpark,jade,sky)*sunPollen(p*42.+vec2(.43,-.28)*t,t)*(.19+.17*f+.18*high);
  // StageChoreography pulls back only on narrow portraits. With the
  // closer camera the top of a full-size print occupies 91% of the view.
  // Fit both tracks in the available headroom, without moving the card.
  float closeUp=step(.56,uAspect);
  vec2 top=vec2(p.x*(1.+.13*closeUp),1.-(1.-p.y)*(1.+1.12*closeUp));
  if(top.y>.68){
    c+=(crown(top,t,f,high,hit,drive)+rays(top,t,f,high,hit,drive))*smoothstep(.68,.796,top.y);
  }
  vec2 side=vec2(p.x*(1.-.092*closeUp),.5+(p.y-.5)*(1.-.15*closeUp));
  if(abs(uv.x-.5)>.225&&abs(side.y-.5)<.44)c+=pillars(side,t,f,high,hit,drive);
  vec2 bed=vec2(p.x,p.y+.045*closeUp);
  if(bed.y<.32)c+=ground(bed,t,f,high,hit,drive)*dFall(.21,.32,bed.y);
  return c*dusk;
}
`,s={WIND:[.24,.61,1],DARK:[.82,.135,.27],LIGHT:[1,.67,.21],WATER:[.085,.29,.92],EARTH:[.83,.39,.08],FIRE:[1,.19,.031]},l=a=>a===2?1.07:1.42;function r(a,e,t){const o=1.42*(a/l(e)-1);return o<0?1.02*o-(t-1.02)*o*o/2.84:.235*o+.785*.36*-Math.expm1(-o/.36)}function c(a){return((1+Math.cos(2*Math.PI*a))*.5)**3}function g(a,e,t){const o=Math.min(1,Math.max(0,(e/l(t)-.27)/.73));return a.set(c(r(e,t,2.43)),c(r(e,t,.76)),o*o*(3-2*o),e-l(t))}class S{constructor(){i(this,"u",{...d(),uBeat:{value:new h}});i(this,"root",p(m,this.u,"Synchro / resonance"));i(this,"tier",1)}setPrint(e){const t=/\[tuning:([2-9]|1[0-2]),(WIND|DARK|LIGHT|WATER|EARTH|FIRE)\]$/.exec(e);this.u.uA.value=t?Number(t[1]):0;const o=t?s[t[2]]:s.WIND;this.u.uSpark.value.fromArray(o)}trigger(e){this.clear(),this.tier=e,this.u.uTier.value=e}update({age:e,visHalfH:t,visHalfW:o}){if(this.tier!==1){if(this.tier===2&&e>=2.3){this.clear();return}g(this.u.uBeat.value,e,this.tier),this.u.uAge.value=this.u.uReveal.value=e,this.u.uAspect.value=o/Math.max(.001,t),this.root.visible=!0}}clear(){this.tier=1,this.root.visible=!1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uBeat.value.set(0,0,0,0)}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{S as SynchroCurrent,r as cycles,l as lockTime,g as score};
