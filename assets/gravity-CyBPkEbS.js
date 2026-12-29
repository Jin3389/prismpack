import{a as e}from"./air-DCgKqfgS.js";import{l as t}from"./electric-DJ6Rompv.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const n=e+t+`
  const vec3 ultraviolet=vec3(.235,.143,.93);
  const vec3 wine=vec3(.79,.048,.149);
  const vec3 lilac=vec3(.782,.750,1.17);
  float thread(float d,float bolt,float gain){
    // One fixed discharge channel for each strike, including its afterimage.
    float w=clamp(.44*fwidth(d),.00058,.00158);
    return gain*(1.55*dLobe(d/w)+.671*dSoft(357.*d)+.294*dSoft(82.*d))*bolt;
  }
  // A broad channel from the electric material, fractured with linearly
  // interpolated steps. The fork samples its parent's actual attachment.
  float vein(float x,float k){
    vec4 a=texture2D(uNoise,(vec2(34.*x+k,k)+.5)/256.);
    vec4 b=texture2D(uNoise,(vec2(131.*x,k)+.5)/256.);
    return .61*channelOffset(.81*x,k)+.034*(a.y-.5)+.007*(b.w-.5);
  }
  float forked(vec2 p,float k,float discharge){
    float along=p.x+.011*sin(47.*p.y+k);
    float tip=p.y-vein(along,k);
    float trunk=thread(tip,discharge,.96);
    float z=along-.071;
    float branch=p.y-vein(.071,k)-.73*z-.48*(vein(z,17.+k)-vein(.0,17.+k));
    return trunk+thread(branch,discharge,.47)*smoothstep(-.002,.006,z)*dFall(.042,.127,z);
  }
  // A dark shelf advances over the summit. The opposite banks share a load,
  // but their depth, billows and electric channels are independent.
  vec3 overhang(vec2 p,Cast c,float hit,float charge,float bolt){
    float a=abs(p.x),t=c.t;
    float draw=.039*smoothstep(.18,.777,t);
    float sag=.037*smoothstep(.32,.84,t)+.016*hit+.011*c.next;
    float y=p.y+sag-.055;
    vec2 q=vec2(p.x+.62*draw*(p.x/(.059+a)),y+.62*a*a);
    vec4 back=inkCloud(vec2(7.8*q.x+.12*t,12.7*q.y-.16*t)+c.s);
    vec4 n=bank(q*vec2(10.3,15.6)+back.zw*.49,t,c.s+.7);
    float fold=(.099*(n.z-.5)+.054*(n.x-.5)+.046*(back.y-.5));
    float edge=q.y+fold+.048*sin(12.2*p.x+.3*t+c.s)*.36;
    float opening=-q.y+.154*(back.w-.5)+.076*(n.w-.5)+.072;
    float inCloud=smoothstep(-.013,.009,edge);
    float surface=.49+.38*smoothstep(.28,.72,n.g);
    vec3 hue=mix(ultraviolet,wine,.087+.63*back.g*back.g);
    vec3 color=mix(vec3(.009,.005,.026),hue*.38,smoothstep(.11,.92,back.w));
    float backlight=(.135+.75*charge+.11*c.high+.19*c.next)*dSoft(16.*(q.y+.015));
    color+=hue*backlight*(.37+1.46*n.z*n.z);
    color*=.23+.77*smoothstep(-.064,.056,opening);
    float lobe=dSoft(edge*74.);
    vec3 mass=vec3(.009,.004,.026)+vec3(.092,.035,.165)*n.r*n.r;
    color=mix(color,mass,inCloud*(.77+.22*smoothstep(.006,.068,edge)));
    color+=hue*(.23+.39*charge+.76*bolt)*surface*(lobe+.24*dSoft(edge*26.));
    color+=lilac*(.20+.61*bolt)*dSoft(297.*edge)*smoothstep(.31,.63,n.b);
    if(bolt>.001){
      float arc=q.y+.034+.16*p.x+.55*p.x*p.x;
      float thunder=forked(vec2(p.x,arc),c.s+floor(max(.0,t-2.88)/(3.69+1.32*fract(5.11*uSeed))),bolt);
      float pocket=dFall(.067,.219,abs(p.x+.013));
      color+=mix(lilac,wine,.09)*thunder*pocket*(1.-.74*inCloud)*smoothstep(-.03,.04,opening);
      color+=vec3(.215,.34,.71)*bolt*pocket*dSoft(arc*34.)*surface;
      color+=lilac*bolt*dSpot(vec2((p.x+.051)*12.,(q.y+.026)*24.))*(.32+.59*n.z)*(1.-.79*inCloud);
    }
    return color;
  }
  // Ground and dust share the same pressure source under the monster.
  // Crevices remain locked to the soil, while vapour leaves their lips.
  vec3 riven(vec2 p,Cast c,float lift,float hit,float heat){
    float t=c.t,a=abs(p.x);
    float y=p.y+.021*sin(11.*p.x+1.4)+.049*a;
    vec4 seam=inkCloud(vec2(p.x*14.,y*37.)+c.s);
    vec4 grain=dTap(vec2(p.x*98.,y*210.)+.74*seam.rg);
    float crack=y+.041*(seam.w-.5)+.012*(grain.x-.5);
    vec3 basalt=vec3(.034,.019,.066)+vec3(.113,.052,.127)*seam.y*grain.w;
    float fold=smoothstep(.25,.61,seam.y)*(.34+.83*grain.b);
    vec3 blood=mix(wine,lilac,.37*seam.z);
    float line=dSoft(373.*crack)*fold;
    float splinter=crack+.041+(.058+.014*grain.w)*(seam.g-.53);
    float wave=envelope(c.lapse-.14-.68*a,.129,.32);
    float cut=dSoft(splinter*463.)*smoothstep(.28,.65,seam.g);
    vec3 bed=basalt+blood*(.28+heat)*(line+.22*dSoft(38.*crack));
    bed+=lilac*cut*(.11+.69*wave)*c.high;
    bed+=ultraviolet*dSoft(splinter*83.)*wave*c.high;
    vec2 f=vec2(p.x*(1.+.52*p.y),p.y-lift*.173-.041*t);
    vec4 gas=bank(f*vec2(11.4,6.2),t,c.s);
    float vapour=sat(.54+2.59*(gas.r-.47)+.94*(gas.g-.5));
    float glow=dSoft(10.*(p.y-.013-.132*(gas.z-.50)));
    vec3 mist=(.24*ultraviolet+.181*blood)*glow*vapour*(.53+1.3*heat);
    mist+=blood*dSoft(20.*p.y)*(.27+.64*hit);
    vec3 col=mix(bed,mist,smoothstep(-.012,.006,crack));
    col+=blood*(.39+.68*heat)*line;
    col+=lilac*.86*hit*dLobe(crack*149.)*seam.g;
    return col*dFall(.14,.285,p.y);
  }

  // Irregular pieces of the same basalt bank. Stable identity per rock.
  // The outline is cut by two planes, its broken surface shares the edge light.
  vec4 shale(vec2 q,float scale,float t,float s,float lift,float peak){
    vec2 id=floor(q*scale);
    vec4 r=texture2D(uNoise,(id+.5)/256.);
    vec2 d=fract(q*scale)-.5-(r.yw-.5)*.287;
    d+=vec2(.038*cos(t*.82+r.w*17.),.14*(r.w-.5)*lift+.042*sin(t*1.09+r.x*22.));
    float radius=.058+.159*r.x*r.x;
    if(r.z<.38||dot(d,d)>radius*radius*1.43)return vec4(0.);
    float turn=s+r.w*9.3+(.14+.19*r.g)*t+(.35+.77*r.w)*lift;
    vec2 p=spin2(turn)*d/radius;
    p.y*=1.17+.78*r.g;
    vec4 rock=dTap(p*2.18+id);
    float side=length(p)-.905+.21*(rock.b-.5);
    float face=max(side,max(p.x*.78-p.y*.74-.655,-p.x*.56+p.y*.93-.59));
    float cover=dFall(-.082,.071,face);
    float bevel=smoothstep(-.25,.01,face);
    float lit=.5-.49*dot(d/max(.0001,length(d)),vec2(.46,.88));
    float glancing=smoothstep(-.6,.55,p.x-.29*p.y+rock.w-.5);
    vec3 stone=vec3(.014,.008,.027)+vec3(.155,.132,.225)*(rock.g*glancing);
    stone+=mix(wine,lilac,peak)*lit*(.22+.87*peak)*bevel*(.42+rock.g);
    return vec4(stone,cover);
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t,dt=c.lapse;
    float lift=smoothstep(.14,.81,t);
    float crush=smoothstep(-.039,.27,dt);
    float hit=envelope(dt,.117,.46);
    float charge=envelope(dt+.14,.343,.49);
    float bolt=envelope(dt,.078,.192)+c.high*.58*envelope(dt-.167,.031,.203);
    float flicker=envelope(c.cycle,.083,.28)+.47*envelope(c.cycle-.21,.045,.33);
    bolt+=c.rest*(.106+.174*c.high)*flicker;
    float heat=.15+.21*c.full+.13*c.high+.54*charge+.36*hit+.34*c.next;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-contact());
    float x=abs(p.x),side=sign(p.x);
    float ceiling=summit()-contact();
    vec3 col=vec3(.012,.005,.026);
    if(p.y>ceiling-.41){
      vec3 vault=overhang(vec2(p.x,p.y-ceiling),c,hit,charge,bolt);
      col=mix(col,vault,smoothstep(ceiling-.39,ceiling-.085,p.y)*(.54+.46*c.full));
    }
    if(p.y<.285)col+=riven(p,c,lift,hit,heat);
    float distanceToEdge=.5*uAspect-x;
    float curve=smoothstep(-.04,.48,p.y);
    float upward=.034*t+.149*lift+.061*crush;
    vec2 airFlow=vec2(p.x*(.93+.26*curve),p.y-upward);
    vec4 cloud=inkCloud(airFlow*vec2(13.2,5.42)+c.s);
    float coil=.043*sin(p.y*7.+side*1.7-.41*t)+.075*(cloud.b-.5);
    float rim=distanceToEdge+.32*(p.y-.33)*(p.y-.33)-.036-coil;
    float reach=smoothstep(-.03,.26,p.y)*dFall(ceiling-.09,ceiling+.064,p.y);
    float wrap=dSoft(23.*rim)*reach;
    float edgeLight=smoothstep(.19,.73,cloud.x)*wrap;
    col+=mix(ultraviolet,wine,.50*cloud.w)*edgeLight*(.15+.57*heat+.21*bolt);
    col+=lilac*bolt*wrap*.17;
    // At full force an arc races down the outside of the displaced air.
    if(c.high>.5 && bolt>.004 && t<1.34 && reach>0.){
      float drop=ceiling-p.y;
      float dominant=step(.0,side*(uSeed-.5));
      float slant=mix(.184,-.203,dominant);
      float shape=distanceToEdge-.041+slant*(drop-.21)-.035*sin(16.*drop+side);
      float span=mix(smoothstep(.19,.34,drop),dFall(.16,.49,drop),dominant);
      float spark=forked(vec2(drop,shape),c.s+27.*side,bolt)*reach;
      col+=mix(ultraviolet,lilac,.71)*spark*span*(.69+.47*dominant);
    }
    float cloudFade=smoothstep(-.018,.084,p.y)*dFall(ceiling-.123,ceiling+.008,p.y);
    float ash=motes(airFlow*vec2(28.,24.)+c.s,1.36,.59,t*1.67);
    col+=mix(wine,lilac,cloud.z)*ash*cloudFade*(.36+.54*heat);
    if(c.full>.5&&cloudFade>.0){
      // Initial upward impulse, a short deceleration and residual hovering.
      float farRise=.186*lift-.015*crush+.010*t;
      float rise=.244*smoothstep(.19,.78,t)-.046*crush+.012*t;
      vec2 rock=vec2(p.x+.013*sin(7.2*p.y+.63*t+c.s),p.y-rise-.009*cos(18.*p.x+1.63*t));
      vec4 far=shale(rock+vec2(c.s,rise-farRise),15.3,t,c.s,lift,hit);
      col=mix(col,far.rgb,.72*far.a*cloudFade);
      if(c.high>.5){
        vec4 nearRock=shale(rock+vec2(11.,.012*sin(11.*p.x-.86*t)),8.4,t,c.s,lift,hit+.32*bolt);
        col=mix(col,nearRock.rgb,nearRock.a*cloudFade);
      }
    }
    return col*(.41+.59*smoothstep(.0,.204,uv.y))*(.65+.35*c.full);
  }
`;export{n as gravity};
