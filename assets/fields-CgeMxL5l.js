const t=`
  float drop(vec2 p,vec2 centre,float time){
    float phase=fract(time);
    float d=length((p-centre)*vec2(asp,2.65));
    float crest=d-.026-.39*phase;
    return smoothstep(.0,.08,phase)*(1.-smoothstep(.28,1.,phase))*
      (exp(-abs(crest)*165.)+.43*exp(-abs(crest+.052)*160.));
  }
`,o=`
  vec2 glints(vec2 uv,float flow){
    float wave=noise(uv+vec2(.29*t,flow*.67));
    float r=noise(uv*vec2(3.5,4.)+vec2(-.8*t,4.*wave-flow));
    float gleam=exp(-abs(r-.48+.1*sin(uv.x+flow))*15.)*smoothstep(.26,.66,wave);
    return vec2(wave,gleam);
  }
`,s=`
  float spindrift(float height,float haze,float impact){
    return exp(-sq((height+.20*(haze-.5))*8.))*(.31+.5*impact);
  }
`,l=`
  vec3 dispersed(float sweep){
    return vec3(exp(-sq((sweep-.06)*19.)),exp(-sq(sweep*19.)),exp(-sq((sweep+.05)*19.)));
  }
`,r=`
  // Branches grow from the same channel, never from a translating noise
  // field. Later flashes strike under the deck and don't restart the burst.
  float fork(vec2 p,float seed,float start){
    float y=1.01-p.y;
    float path=.24+.64*smoothstep(.0,.49,y)
      +.21*(noise(vec2(y*12.,seed))-.5)+.125*(noise(vec2(y*43.,seed))-.5)
      +.052*(noise(vec2(y*157.,seed))-.5);
    float g=p.x-path;
    float d=abs(g)*asp;
    float tail=smoothstep(-.02,.17,y)*(1.-smoothstep(.49,.83,y));
    float branch=abs(g+max(0.,y-.175)*1.52+.058*(noise(vec2(y*74.,.32))-.5))*asp;
    float feather=smoothstep(.176,.227,y)*(1.-smoothstep(.246,.39,y));
    float strike=exp(-d*350.)*4.+exp(-d*59.)+.26*exp(-d*9.);
    strike+=feather*(1.45*exp(-branch*299.)+.41*exp(-branch*48.));
    return strike*tail*smoothstep(start-.1,start,t-.09*y);
  }
`,f=`
  // A change of illumination travels across each ridge even long after
  // the original sunrise. The local shadow is never applied to the sky.
  float gapAt(vec2 p){
    float s=2.86*p.x-1.05*p.y-.967*t+.73*sin(.63*t+2.1*p.y);
    float m=sin(s)+.52*sin(2.62*s+.71*t)+.32*cos(4.6*p.x+.82*t);
    return smoothstep(-.41,1.29,m);
  }
`,e=`
  float arrival(vec2 p){
    float below=max(0.,.874-p.y);
    // Give the short visible stretch above the card more time than
    // the valley hidden by the print. The cloud echo follows it.
    return .403+.53*below+1.43*min(.35,below)+.37*abs(p.x+.1)-.111*p.x;
  }
`,i=`
  float daylightFan(vec2 v){
    float a=v.x*asp/max(.065,v.y);
    float f=noise(vec2(12.4*a+.26*t,1.14))+.36*noise(vec2(31.*a-.34*t,4.7));
    float cut=smoothstep(.04,.201,v.y)*exp(-sq((a-.48)*2.55))*exp(-.48*max(.0,v.y));
    return cut*(.12+.76*sq(f));
  }
`,n=`
  // A gas parcel gets a finite impulse. The extra distance never decreases.
  float exhaust(float age, float force){
    float a=max(age,0.);
    return a*1.31+force*(1.-exp(-3.8*a*a));
  }
`,c=`
  vec4 eddies(float roll,float h,float phase,float side){
    vec2 q=vec2(roll*3.4,3.15*h-phase);
    float billow=fbm3(q*1.57+side*5.);
    float lean=(billow-.42)*(.45+.37*h);
    float curls=fbm3(q*vec2(4.76,2.76)+lean*5.7);
    float ribs=noise(vec2(24.*(roll+.61*lean+.058*curls),9.*h-phase*3.));
    float core=roll+.77*lean+.21*(curls-.5);
    return vec4(billow,curls,ribs,core);
  }
`,a=`
  float fromCard(float x,float d){
    float reach=length(vec2(.61*(x+.16),d*.81));
    return .111+.93*reach+.061*x+.037*sin(5.4*x-4.*d);
  }
  float acrossPitch(float x,float d){
    return 1.353+.34*d-.421*x+.051*sin(4.*d+3.*x);
  }
`,d=a+`
  // signed deflection, load, dew on the leading edge and recovery shadow
  vec4 swath(float x,float d){
    float a=t-fromCard(x,d);
    float b=t-acrossPitch(x,d);
    float outflow=(.77+.19*full+.17*royal)*exp(-sq(a*6.42));
    float counter=royal*exp(-sq(b*5.52));
    float recoil=.31*exp(-sq((a-.291)*8.2))-.27*royal*exp(-sq((b-.35)*6.6));
    float axis=x+.16+.11*d;
    float direction=axis*inversesqrt(axis*axis+.052);
    float run=3.9*x+3.5*d-2.17*t+.75*sin(2.8*d+.71*t);
    float lane=.5+.5*sin(run);
    float reed=.5+.5*sin(6.6*d-3.2*x-1.6*t+1.11*sin(run*.8));
    float wave=sq(sq(lane))*(.55+.45*reed);
    float hold=smoothstep(1.61,2.94,t)*full;
    float wind=hold*(.35*wave+.124*reed+royal*.289*wave*reed);
    float sway=outflow*direction-counter+wind-.106*hold-recoil*direction;
    float load=max(outflow,counter)+wind;
    float tilt=exp(-sq((a+.081)*10.))*(.79+.09*full+.12*royal);
    float back=royal*exp(-sq((b+.091)*10.));
    float spark=max(tilt,back)+wind*(.53+.62*royal);
    float dark=max(.75*exp(-sq((a-.105)*9.)),royal*.7*exp(-sq((b-.136)*8.)));
    return vec4(sway,load,spark,dark);
  }
`,p=`
  float contact(float distanceAlong){
    float strike=pulse(.17+.71*distanceAlong,.118);
    float loop=mod(t+.52,5.3);
    float echo=exp(-sq((loop-.21-1.63*distanceAlong)*4.9));
    return strike+.51*echo*full*smoothstep(2.4,3.2,t);
  }
`,h=`
  vec2 airTear(vec2 dir,float r,float axisAlign,float progress,float force,float c2){
    float angNoise = fbm(dir * 6.8 + vec2(1.4, -2.6)) * 0.42 + fbm(dir * 15.0 - vec2(2.7, 1.9)) * 0.22;
    float jaggedRad = mix(0.16, 1.62, progress) * (0.76 + 0.44 * axisAlign) + (angNoise - 0.30) * 0.58;
    float dTear = r - jaggedRad;
    // Hard leading edge + shredded turbulent wake only where angular break mask > threshold
    float breakMask = smoothstep(0.24, 0.64, axisAlign * 0.65 + fbm(dir * 5.4 + vec2(-1.2, 2.8)) * 0.55);
    float tearFront = exp(-ppSq(dTear / (0.032 + 0.035 * axisAlign))) * breakMask * force * (1.0 - smoothstep(1.05, 1.68, r));
    float tearWake = exp(-ppSq((dTear + 0.14) / 0.16)) * breakMask * (0.45 + 0.85 * c2) * force * (1.0 - smoothstep(1.05, 1.68, r));
    return vec2(tearFront,tearWake);
  }
`,v=`
  float heightAt(float f,float speed,float gravity){
    return f*(speed-gravity*f);
  }
`,x=e+`
  float ledgeHeight(float x,float shift,float teeth){
    return .847-.277*sq(x+.16)+.091*(shift-.4)+.045*(teeth-.51)
      +.014*(noise(vec2(x*94.,8.))-.51);
  }
  float detachment(float x,float shift){
    return arrival(vec2(x,.87+.058*(shift-.51)))-.11;
  }
`,m=`
  vec3 caustic(vec2 p,vec2 source,vec2 target,float width,float delay,float strength){
    vec2 axis=(target-source)*vec2(asp,1.);
    vec2 v=(p-source)*vec2(asp,1.);
    float f=dot(v,axis)/max(.0001,dot(axis,axis));
    float z=dot(v,vec2(-axis.y,axis.x))/max(.001,length(axis));
    float dist=length(v),w=width*(.47+2.41*max(0.,f));
    float angle=sin(t*1.62+delay*7.17+.74*sin(t*.79));
    float dir=z+.051*f*(1.-f)*angle;
    float moving=pulse(delay+.241*f,.147);
    float wash=full*(.064+.6*sq(sq(.5+.5*angle)))*smoothstep(1.53,2.34,t);
    float visible=smoothstep(-.09,.06,f)*(1.-smoothstep(.91,1.24,f));
    float shine=pool(dir,w)+.47*pool(dir+.66*w,.23*w);
    vec3 spectral=dispersed(.174*dir/w);
    vec3 lamp=vec3(1.,.932,.71),blue=vec3(.19,.441,1.);
    vec3 beam=blue*shine+.74*spectral+lamp*pool(dir,.24*w);
    vec3 star=lamp*(pool(dist,.023)+.34*pool(v.y,.0031)*pool(v.x,.117));
    return strength*((moving+wash)*beam*visible+.68*lamp*pool(dist,.084)*moving+star*(2.26*moving+wash));
  }
`,g=`
  vec3 innerSkin(float x,float edge,float leaf,float moving,float high,vec3 cyan){
    float ribbon=pool(edge+.103+.048*leaf+.038*sin(4.6*x+.74*t),.022);
    float fresnel=pool(edge+.039,.041)*sq(leaf+.13);
    vec3 tint=mix(vec3(.25,.982,.61),vec3(1.,.676,.323),moving);
    return tint*fresnel*(.43+.86*high)+cyan*ribbon*(.14+.39*leaf)*high;
  }
`;export{h as A,r as B,f as C,l as D,n as E,v as F,g as I,e as L,d as P,i as R,o as S,a as T,t as a,s as b,c,m as d,p as e,x as f};
