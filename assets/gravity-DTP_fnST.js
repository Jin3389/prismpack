import{bedWithResponse as o,fragments as e}from"./body-EoDUHY3c.js";import{t}from"./tide-CYgNxkNN.js";import"./response-BiovgQX-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-CvXMGdjM.js";import"./index-Ctt4jfnT.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-CisyPsJb.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CQ6uTLZf.js";import"./ProofRedraw-DtKgzPQi.js";const c=t+`
  const vec3 umbra=vec3(.021,.009,.048);
  const vec3 violet=vec3(.408,.126,1.13);
  const vec3 arc=vec3(.963,.183,.507);
  const vec3 hotCore=vec3(1.094,.894,1.14);
  float rebound(Cast c,float distance){
    return c.high*impulse(c)*envelope(beatTime(c)-1.34-distance,.103,.39);
  }
`,s=`
    if(c.full<.5){
      col+=violet*(.74*cut+.46*bevel)*envelope(age-.16,.168,.65);
    }else{
      float back=rebound(c,.569+.86*abs(q.x-.138)+.67*q.y);
      float scar=smoothstep(.91,1.91,c.t)*(.3+.36*c.high);
      float drift=.57+.41*sin(1.86*c.t-17.*q.x-8.*q.y+shale.w);
      vec3 glow=mix(violet,arc,rough.z*.62);
      col+=glow*(.68*cut+.37*bevel+.16*berm)*(.43+.93*chip)*(scar*drift+1.54*back);
      col+=hotCore*(.72*cut+.42*bevel)*back*light;
    }`,y=o(s,c)+e+`
  vec3 compression(vec3 col,vec2 p,Cast c,vec4 fog){
    float x=abs(p.x);
    float dx=x-shoulder();
    float h=(p.y-ground())/(horizon()-ground());
    float outflow=beatTime(c)-.715-.467*h;
    float pressure=envelope(outflow,.085,.29)*rankPower(c)*impulse(c);
    float recoil=rebound(c,(1.-h)*.569)*smoothstep(-.17,.083,p.x);
    float foot=dSoft(7.*(p.y-ground()));
    float window=smoothstep(-.078,.024,h)*dFall(.91,1.04,h);
    col+=mix(iron,violet,sat(h))*(.05+.12*c.full)*fog.w*dSoft(dx*16.)*window;
    col+=sand*foot*(.12+.25*press(c))*fog.g;
    if(window>.0&&(pressure+recoil)>.001){
      vec2 wake=vec2(dx+.007*(fog.w-.5),p.y-.83*c.t);
      wake.y+=1.89*c.t*step(1.509,beatTime(c));
      vec4 n=dTap(wake*vec2(94.,22.)+fog.xy);
      float crest=dLobe((dx+.027*(n.y-.5)+.017*(fog.g-.5))*37.);
      vec3 a=mix(iron,sun,n.r)*pressure;
      vec3 b=mix(violet,hotCore,n.w*n.w)*recoil;
      col+=window*(a+b)*(.41*crest+.85*fog.x+.35*n.b)*dSoft(dx*14.);
      col+=window*(sun*pressure+arc*recoil)*fireDust(wake,54.,c.t,.115);
    }
    return col;
  }
  // Tilted, broken planes of rock. The second slip moves both halves of
  // the first fault together. Use material coordinates for the strata.
  vec3 rupture(vec3 bg,vec2 p,Cast c,float phase,float power){
    vec2 q=p;
    float run=phase-1.166-.69*abs(p.x);
    float impact=power*envelope(run,.08,.218);
    float split=c.full*smoothstep(1.113,1.291,c.t);
    float kick=c.high*power*envelope(phase-1.39,.076,.36);
    float slip=c.high*smoothstep(1.217,1.434,c.t);
    // Piecewise planar cuts. Short grain breaks up the sharp ledges
    // without moving them when the illumination changes.
    vec4 raw=dTap(p*79.+c.s);
    float u=p.y+.112;
    float fault=p.x+.51*p.y-.064+.59*abs(u-.098)-.84*abs(u-.137)
        +.28*abs(u-.155)+.014*(raw.x-.5);
    fault-=.049;
    float rail=smoothstep(-.002,.002,fault);
    float shift=(slip*.029+.018*kick);
    q.y+=shift*(rail-.39);
    q.x-=shift*.44*(rail-.39);
    vec4 ridge=texture2D(uNoise,vec2(q.x*17.+c.s,6.5)/256.);
    vec4 ledge=texture2D(uNoise,vec2(q.x*67.+.75*ridge.y,12.5)/256.);
    vec4 flint=dTap(q*148.+c.s);
    float tooth=.084*(ridge.y-.5)+.031*(ledge.r-.5)+.01*(flint.g-.5);
    float d=q.y-.208*q.x-tooth+.008;
    float across=step(.0,d);
    float halfWidth=(.006+.004*c.high)*split+.012*impact;
    float crossWidth=.006*slip+.009*kick;
    float cut=abs(d)-halfWidth*(.27+1.21*ridge.z+.51*ledge.x);
    float shear=abs(fault)-crossWidth*(.46+1.05*raw.y);
    float side=smoothstep(1.19,1.32,c.t)*c.high;
    float wall=min(cut,shear+.023*(1.-side)+.33*(1.-c.high));
    vec2 s=q-(across-.5)*vec2(.018*split+impact*.038,2.*halfWidth);
    s.x+=.28*s.y;
    vec4 rock=dTap(s*vec2(21.,8.)+c.s);
    vec4 chip=dTap(s*vec2(52.,26.)+rock.xy*.86);
    vec4 grit=dTap(s*vec2(164.,104.)+chip.zx);
    float face=.63*rock.z+.28*chip.y+.09*grit.z;
    float facets=.36*smoothstep(.29,.315,face)+.42*smoothstep(.57,.589,face)+.22*face;
    float cleft=abs(fract(s.x*18.+.67*(rock.r-.5)+.29*chip.g)-.5);
    float section=dLobe(cleft*12.);
    float textureLight=.57+.41*grit.y+.31*smoothstep(.28,.59,chip.w);
    float joint=abs(rock.x-.44+.24*(chip.z-.5)+.12*(grit.w-.5));
    float seam=dLobe(24.*joint);
    float ao=dLobe(64.*(wall-.019));
    float shade=.22+.58*facets+.16*chip.g+.14*grit.x;
    float line=wall+.007*(chip.z-.5)+.003*(grit.x-.5);
    float lip=dLobe(184.*(line-.003))*smoothstep(.28,.78,chip.r+.25*grit.z)*(.21+.79*max(impact,split));
    float bank=dSoft(31.*line)*(.29+.71*max(impact,split));
    float diffuse=.46+.43*bank+.41*impact+.12*kick;
    vec3 slab=mix(umbra,iron,.35+.44*rock.w)*shade*diffuse;
    slab*=textureLight*(1.-.48*seam-.14*ao-.32*section);
    slab+=sand*textureLight*facets*bank*(.18+.41*section)*smoothstep(.21,.66,grit.g);
    slab+=mix(iron,sand,chip.y)*(.38+.45*facets)*(.047+.86*lip+.29*seam)*diffuse;
    slab+=sand*(.048+.26*impact+.066*kick)*shade*dSoft(16.*q.y);
    // Contacted stone heats from inside. The rear plane moves in a
    // different direction behind the opening, with a visible dark lip.
    float stress=split*(.38+.113*c.high+.14*sin(23.*p.x-2.1*c.t))+.33*impact+.45*kick;
    vec4 flow=billow(vec2(17.*p.x-1.39*c.t,33.*p.y)+c.s,.32*c.t);
    vec3 hue=mix(violet,arc,.043+.358*flow.y);
    float vein=smoothstep(.34,.7,flow.z+.25*flow.x);
    float fork=dLobe((fault+.051+.24*(p.y-.04)+.049*(flint.z-.5))*359.);
    slab+=hue*stress*(.31*bank*shade+.96*seam*bank+.52*fork*c.high);
    slab+=mix(sun,hotCore,flow.x)*stress*lip*(.07+.64*chip.g);
    float sharp=max(.00092,pixel);
    float recess=dFall(-sharp,sharp,wall)*smoothstep(.0,.005,max(halfWidth,crossWidth));
    float fissure=dLobe((d+.013*(flow.b-.5)+.018*(ledge.z-.5))*407.);
    float plasma=dLobe((fault+.009*(flow.w-.5))*301.)*slip;
    float chisel=.34*chip.r+.66*flow.y;
    float fire=smoothstep(.26,.77,chisel+.18*(grit.b-.5));
    vec3 deep=umbra+hue*(.18+.38*vein+.37*fire+.32*flow.r);
    deep+=mix(violet,hotCore,fire)*fire*fire*(.13+.36*vein);
    deep+=hotCore*(fissure+.74*plasma)*(.13+.61*vein+.94*impact+kick)*(.44+fire);
    deep*=.35+.86*smoothstep(-.002,.008,-wall+.008*(grit.y-.5)+.005*(chip.g-.5));
    slab=mix(slab,deep*(.37+stress),recess);
    slab+=hue*stress*dSoft(wall*15.)*(.095+.16*flow.y);
    slab+=sun*impact*dSoft(d*11.)*(.08+.26*chip.y);
    float foot=q.y+.092+.046*(rock.y-.5)+.029*(chip.y-.5)+.006*(grit.g-.5);
    float smoke=smoothstep(-.138,-.064,foot)*dFall(-.038,.065,foot);
    float solid=smoothstep(-.005,.004,foot);
    vec3 col=mix(bg,slab,solid);
    col+=sand*smoke*(.12+.51*impact)*flow.b;
    col+=sand*(.26+.28*impact)*dLobe(134.*foot)*shade;
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float power=impulse(c)*rankPower(c);
    float phase=beatTime(c);
    vec4 fog=billow(vec2(p.x*9.,p.y*6.)+c.s,.153*c.t);
    vec3 col=umbra+mix(iron,violet,p.y)*(.083+.21*fog.w)*fog.g;
    vec2 q=vec2(p.x,(p.y-horizon())/roomScale());
    if(q.y>-.18&&c.full>.5)col=mix(col,rupture(col,q,c,phase,power),smoothstep(-.18,-.123,q.y));
    vec2 foot=p-vec2(0.,ground());
    if(foot.y<.053)col=rockBed(col,foot,c);
    col=compression(col,p,c,fog);
    float tap=power*envelope(phase-.65-.78*abs(p.x),.062,.263);
    col+=sun*dSpot(foot*vec2(6.,29.))*(.19+.79*tap+.29*press(c));
    if(foot.y>-.176&&foot.y<.189){
      col=stoneFlight(col,foot,c,.034,3.73,-.061,.181,.0);
      if(c.full>.5)col=stoneFlight(col,foot,c,.078,7.31,-.103,.197,.0);
      if(c.high>.5)col=stoneFlight(col,foot,c,.097,14.81,-.121,.267,.0);
    }
    col=strike(col,p,c,sand,.205,fog.r,.61*tap);
    return col*(.26+.74*smoothstep(.048,.156,p.y));
  }
`;export{y as gravity};
