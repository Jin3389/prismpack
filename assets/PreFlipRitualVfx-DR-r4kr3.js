var F=Object.defineProperty;var R=(s,e,a)=>e in s?F(s,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):s[e]=a;var f=(s,e,a)=>R(s,typeof e!="symbol"?e+"":e,a);import{d as S,D as A}from"./Museum-BZ8p8pPH.js";import{aQ as C,P as g,z as d,d as y,M as b,j as D,C as x,V as z,aM as B,aP as P,c as m}from"./three-BGhJ2h_g.js";import{g as q}from"./engravedSigilAtlas-CRAvrb1S.js";import"./index-DfrEm_h6.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-BbVRBNiK.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CzZzCI_K.js";import"./ProofRedraw-DtKgzPQi.js";const G=S+`
  vec4 catchBack(float t,float border){
    vec2 p=((vUv-.5)*uPlane-uFrame.xy)/max(.01,uFrame.z);
    float x=abs(p.x);
    float h=uFrame.w/max(.01,uFrame.z);
    float a=max(.001,fwidth(p.y));
    float profile=max(x-1.,abs(p.y)-h);
    float vertical=clamp(.5-.5*p.y/h,.0,1.);
    float heel=p.y+h;
    float top=p.y-h;
    vec3 ink=vec3(.005,.012,.031);
    vec3 brass=vec3(1.,.661,.247);
    vec3 pearl=vec3(1.14,1.04,.823);
    vec3 dye=sqrt(max(vec3(.0),uColor));
    float seat=smoothstep(.0,.69,t);
    float lock=smoothstep(.67,.966,t);
    float travel=t-.135-.565*vertical;
    float running=falloff(14.*travel);
    float high=falloff(9.*(t-.197));
    float shade=paperField(4.6*p);
    float vein=paperField(p*vec2(17.,29.)+shade*2.);
    float light=.37+.34*vein+.37*shade;
    float edge=falloff(max(profile,.0)*4.1);
    vec3 col=ink+dye*.048*edge*light;
    // Concave bronze facets above the far shoulder. The cast shadow and
    // bevel stay still, while the grazing light moves over the metal.
    float ridge=top-.305+.256*x-.11*max(.0,x-.55);
    float reach=1.-smoothstep(.55,1.59,x);
    float front=falloff(11.*(t-.121-.204*x));
    float depth=smoothstep(-.232,-.018,ridge)*(1.-smoothstep(-a,a,ridge));
    col+=reach*depth*(.25+.63*light)*mix(ink,dye,.21+.41*front)*(.74+.3*high);
    float burn=.16+.79*front+.18*high;
    float chisel=falloff(117.*ridge)+.57*falloff(188.*(ridge+.037));
    col+=reach*burn*(brass*light*chisel+mix(brass,dye,.68)*falloff(ridge*13.)*.41);
    col+=pearl*falloff(54.*x)*falloff(ridge*11.)*(.24+high);
    // Nearer shoulders occlude the trailing light, no lines on the face.
    float wall=x-1.-.074-.063*vertical-.31*max(.0,top+.1);
    float height=smoothstep(-.16,.32,heel)*(1.-smoothstep(.0,.27,top));
    float heat=.148+.96*running+.24*seat;
    float bevel=falloff(89.*wall)*(.15+.61*vein)+.29*falloff(31.*(wall+.051));
    col+=height*heat*(mix(brass,dye,.52)*bevel+dye*falloff(7.9*wall)*light*.54);
    col+=height*running*falloff(38.*(x-1.))*pearl*.86;
    // The same cut, seen foreshortened. Light closes from the tips.
    vec2 q=vec2(p.x/1.17,(heel+.267)/.393);
    vec3 cut=splitCut(q,max(.01,2.47*a),1.);
    float pinch=falloff(16.*(t-.968+.25*min(1.,x)));
    float land=falloff(4.65*(heel+.32));
    float load=lock+.88*pinch;
    col+=load*land*dye*(.16+.39*falloff(x*3.9))*light;
    col+=mix(brass,pearl,lock)*(.61*cut.r+.49*cut.g)*(.12*seat+load)*light;
    col+=lock*pearl*falloff(13.*x)*falloff(32.*(heel+.412));
    float mask=1.-smoothstep(.36,1.11,profile);
    float body=smoothstep(-.13,-.018,profile);
    float peak=max(max(col.r,col.g),col.b);
    col/=1.+.68*max(.0,peak-.77);
    return vec4(col,body*mask*border*uAlpha);
  }
`,T=`
  uniform vec4 uFrame;
  uniform vec2 uPlane;
  uniform float uProgress;
  uniform float uAlpha;
  attribute vec4 aStart;
  attribute vec4 aBody;
  varying vec2 vCoord;
  varying vec4 vTint;
  varying vec3 vShape;
  void main(){
    float t=uProgress;
    float side=aStart.z;
    float x0=aStart.x;
    float lightness=aBody.x;
    float chip=aBody.w;
    float phase=aBody.y*6.2832;
    float age=max(0.,t-aStart.w);
    // A pressure step travels across the stationary bed of grit.
    // Integrate an impulse with finite rise followed by exponential drag.
    float drag=1.05+1.68*lightness;
    float liftOff=1.-exp(-9.*age);
    float drift=(1.-exp(-drag*age))*liftOff;
    float travel=(1.94+1.55*aBody.z)*drift;
    float x=x0+travel;
    float roll=phase*.45+drift*4.5;
    float kick=(.18+.66*lightness)*liftOff;
    float rise=kick*(.46+.41*sin(roll)+.31*sin(2.*age+phase))*(side>0.?1.03:.68);
    float fall=age*age*(1.08-.76*lightness);
    float y=side*(uFrame.w/uFrame.z+aStart.y+rise)-fall;
    float tip=smoothstep(.36,1.45,x);
    y+=tip*(.21+.25*lightness)*sin(phase+3.7*age);
    float margin=(uPlane.y/2.48-side*(uFrame.y-.05)-uFrame.w)/uFrame.z;
    float base=side*uFrame.w/uFrame.z;
    y=base+(y-base)*clamp(margin/.91,.32,1.);
    float tilt=phase+age*(4.+aBody.z*4.8)+roll*.35;
    float angle=chip*(.84*sin(tilt)+.6*cos(roll))+.35*side*cos(roll)-.31*age;
    float face=sin(tilt+1.2);
    float z=-.96+.45*sin(phase+drift*3.3)+chip*.27;
    float speed=lightness*liftOff*exp(-age*2.3);
    float len=mix(.008+.014*aBody.z+.035*speed,.046+.054*aBody.z,chip);
    float wid=mix(.006+.006*aBody.z,.013+.017*abs(face),chip);
    vCoord=uv*2.-1.;
    vec2 offset=vCoord*vec2(len,wid);
    offset=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*offset;
    float lit=.5+.5*cos(roll+.75*tilt);
    vec3 ochre=mix(vec3(.70,.28,.115),vec3(1.,.90,.61),lit);
    vec3 flake=mix(vec3(.47,.092,.037),vec3(1.,.61,.23),lit);
    float a=(.24+.76*smoothstep(.0,.16,age))*(1.-smoothstep(.62,1.,t));
    vTint=vec4(mix(ochre,flake,chip),a*uAlpha);
    vShape=vec3(chip,face,aBody.z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(uFrame.xy+(vec2(x,y)+offset)*uFrame.z,z,1.);
  }
`,V=`
  precision highp float;
  varying vec2 vCoord;
  varying vec4 vTint;
  varying vec3 vShape;
  void main(){
    vec2 p=vCoord;
    float chip=vShape.x;
    float curve=(p.x*p.x-.48)*vShape.y;
    float y=p.y-curve;
    float width=(1.-p.x*p.x)*(.47+.20*p.x)+.055;
    float dry=1.-smoothstep(width*.47,width+.13,abs(y));
    float dust=exp(-3.75*dot(p,p));
    vec3 col=vTint.rgb*(1.+chip*(.41*smoothstep(-.21,.21,y)+.23*vShape.z));
    gl_FragColor=vec4(col,vTint.a*mix(dust,dry,chip));
  }
`;function L(s){const a=new C,r=new g(1,1);a.setIndex(r.index),a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv),a.instanceCount=144;const o=new Float32Array(4*144),l=new Float32Array(4*144);let i=77913;const t=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;for(let c=0;c<144;c++){const u=t()>.56?1:-1,n=c<12,v=-1.64+1.87*t(),k=t(),w=(n?.14:.06)+k*(n?.56:.91),M=.045+.17*(v+1.64)+(u>0?.09:0)+t()*.15;o.set([v,.025+.3*t()**2,u,M],c*4),l.set([w,t(),t(),n?1:0],c*4)}a.setAttribute("aStart",new d(o,4)),a.setAttribute("aBody",new d(l,4));const p=new y({vertexShader:T,fragmentShader:V,uniforms:{uPlane:s.uPlane,uFrame:s.uFrame,uProgress:s.uProgress,uAlpha:s.uAlpha},transparent:!0,depthWrite:!1}),h=new b(a,p);return h.frustumCulled=!1,h.visible=!1,h}const W=`
  vec3 manaWells(vec2 p,float h,float d,float t) {
    float top=step(0.,p.y);
    float y=abs(p.y)-h;
    float x=p.x*smoothstep(-.91,.91,p.y)*2.-p.x;
    vec3 hue=mix(uColor2,uColor,smoothstep(-h*.75,h*.75,p.y));
    float monochrome=1.-step(.5,uVariant);
    float focus=smoothstep(.22,.82,t);
    float surge=falloff((t-.79)*8.);
    float wake=.19+.81*smoothstep(.02,.45,t);
    float eyeX=mix(.54,.24,focus)+.048*sin(4.*t+smoothstep(-.7,.7,p.y));
    float eye=x-eyeX;
    float excess=max(0.,y);
    float w=.068+(.62-.38*focus)*excess+.155*(1.-focus);
    // Liquid folds accelerate into a small caustic, then break up along
    // the lip. The edge remains a second light source after the fold goes.
    float clock=t*.92+.40*focus;
    float bend=mix(1.,-1.,top);
    float b=sin(excess*3.8+clock*2.9+top);
    float axis=eye+excess*(.83+.43*b*bend);
    vec2 flux=vec2(axis*2.1,(y+clock)*2.2+top*9.);
    float strata=paperField(flux);
    float pool=paperField(flux*2.28+1.2*strata);
    float path=axis+(pool-.5)*(.09+excess*.48)+.052*sin(7.*y+clock*6.);
    float ray=falloff(path/w);
    float drift=smoothstep(-.10,.10,y)*(1.-smoothstep(.52,1.12,y));
    float lip=abs(path)-w*(.8+.47*strata);
    float lace=falloff(lip*57.)*smoothstep(.24,.89,pool);
    float core=falloff((path-.12*w)*42.)*(.16+.84*strata);
    float glow=falloff(length(vec2(eye,y))*5.4);
    float heart=falloff(eye*17.)*falloff(y*35.);
    float line=falloff(d*26.)*(.30+1.32*falloff(eye*2.9)+surge*.75);
    float fleck=dustWake(flux*2.43,1.);
    float intensity=(.32+1.1*strata)*ray;
    // Steel catches in two finer opposing highlights on colorless prints.
    float spec=falloff((path+.52*w)*62.)*monochrome;
    float glint=(lace*1.3+core*1.1+spec)*(.45+.8*ray);
    vec3 tone=mix(hue,vec3(1.,.91,.72),.27*step(2.5,uVariant)*pool);
    vec3 pearl=mix(tone,vec3(1.),.56);
    vec3 mist=hue*(.32*falloff(d*5.)+line);
    vec3 flow=tone*intensity+pearl*(glint+fleck*ray*2.8);
    vec3 col=mist*wake+flow*drift*wake*(1.25-.88*smoothstep(.76,1.,t));
    col+=(tone*glow*1.6+pearl*heart*2.)*(.37+2.5*surge);
    return col;
  }
`,E=`
  uniform vec4 uFrame;
  uniform vec2 uPlane;

  float paperField(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.0-2.0*f);
    return mix(mix(hash21(i), hash21(i+vec2(1,0)),f.x),
               mix(hash21(i+vec2(0,1)), hash21(i+vec2(1)),f.x),f.y);
  }
  float falloff(float v){ return 1.0/(1.0+v*v); }

  // Local dust carried with the air. Each grain owns its position, focus
  // and brightness for the entire pass. A soft margin masks cell seams.
  float dustWake(vec2 uv, float stretch){
    vec2 id=floor(uv);
    float h=hash21(id), j=hash21(id+19.4);
    vec2 q=fract(uv)-.5-.52*(vec2(h,j)-.5);
    q.x/=stretch;
    float m=dot(q,q);
    float s=.00038+.0017*j*j;
    return (.72*exp(-m/s)+.18*exp(-m/(7.0*s)))*smoothstep(.32,.95,h);
  }

  // The first touch wicks along the left paper edge, then curls over the
  // upper corners. The thin gold meniscus rides the blue-violet wash.
  vec3 paperInk(vec2 p, float h, float d, float t){
    float front=-h-.61+(2.0*h+2.64)*t;
    float path=max(-h,p.y)+.86*max(0.0,p.x+.81)+.22*max(0.0,p.y-h);
    float touch=smoothstep(-.45,.15,front-path);
    float linger=falloff((front-path-.36)*.90);
    vec2 stream=vec2(p.x*2.1,p.y*2.3-t*.99);
    float a=paperField(stream);
    float b=paperField(stream*2.63+vec2(2.7*a,-.48*t));
    float c=paperField(stream*6.9+vec2(b,1.6*a));
    float wet=.22+.55*a+.23*b;
    float gate=touch*(.13+.87*linger);
    float spread=(.075+.54*wet*wet)*smoothstep(-.36,1.18,front-path);
    float lip=d-spread+.059*(.5-b)+.028*(.5-c);
    float pool=(1.0-smoothstep(-.12,.09,lip))*(.58+.42*c);
    float edge=falloff(lip*49.0)*(.14+.86*b);
    float loose=falloff((lip-.10+.11*b)*76.)*smoothstep(.48,.87,a);
    float thread=falloff((lip+.055+.065*c)*92.)*smoothstep(.25,.81,b);
    vec3 dye=mix(vec3(.035,.70,.78),vec3(.42,.20,.88),smoothstep(-.84,1.36,path+.42*b));
    vec3 glint=mix(vec3(.38,.85,1.),vec3(1.,.76,.40),smoothstep(.26,.8,b));
    vec3 ink=dye*(.68*pool+wet*falloff(lip*4.6)*.54)+glint*(1.16*edge+.73*thread+.55*loose);
    ink+=vec3(.85,.75,1.)*dustWake((p-vec2(.05,.42)*t)*6.3,1.0)*falloff((lip-.08)*4.)*1.9;
    // The drier edge catches a much shorter tail near the original contact.
    float tail=falloff((p.x+.85-1.72*t)*1.75)*smoothstep(.0,.5,t);
    ink=ink*gate+tail*vec3(.09,.32,.44)*falloff((d-.14*wet)*12.)*(1.-smoothstep(-h,-h+.25,p.y));
    return ink;
  }

  // Roll up the leeward wake at the two free corners. Shear falls off
  // with height. Eddies turn locally as the last grit loses momentum.
  vec3 battleAir(vec2 p,float h,float d,float t){
    float side=sign(p.y);
    float clock=t-.125*smoothstep(-.86,.86,p.y);
    float age=max(0.,clock-.07);
    float push=1.-exp(-3.1*age);
    float height=abs(p.y)-h;
    float upper=step(0.,p.y);
    float x=p.x;
    float load=falloff((clock-.29)*6.6);
    float toe=falloff((p.x+.97)*6.5);
    float shoulder=falloff((p.x-.99)*7.);
    float impact=load*toe*falloff((p.y+.58)*1.08);
    float recoil=shoulder*falloff((t-.725)*7.)*falloff((p.y-.86)*1.4);
    vec3 rim=vec3(1.,.71,.37)*(impact+recoil)*(2.6*falloff(d*11.)+1.6*falloff(d*3.));
    if(height<-.45)return rim;
    float base=mix(.18,.13,upper);
    float skid=(1.-upper)*(.085*sin(3.8*x-4.55*age)-.11*x);
    vec2 v=vec2(x,(height-base+skid)*mix(1.27,1.,upper));
    // A small separated vortex, deformed before sampling finer dust.
    float front=-1.21+2.65*pow(max(push,.001),1.53);
    vec2 centre=vec2(front-.14, .045+.23*push);
    vec2 local=v-centre;
    local.x*=mix(.62,.87,upper);
    float spin=mix(.82,-2.57,upper)*push*(1.-.44*smoothstep(.49,.90,age))*falloff(dot(local,local)*7.6);
    float sn=sin(spin),cs=cos(spin);
    vec2 a=mat2(cs,sn,-sn,cs)*local+centre;
    a.x+=.14*sin(5.3*v.y+age*3.);
    a.x-=push*(2.12-.83*min(.91,abs(a.y)));
    a.y+=.094*sin(2.5*a.x+.47*sin(age*6.))-.16*age;
    float cloud=paperField(a*vec2(2.9,5.8)+side*14.);
    float wisp=paperField(a*vec2(4.6,14.1)+2.5*cloud+vec2(-.72*age,0.));
    float grit=paperField(a*vec2(15.,28.)+1.7*wisp);
    float puff=falloff((v.x-front+.30)*1.72)*falloff((v.y-.16*push)*3.3);
    float density=(.12+.89*cloud+.43*wisp)*(.34+grit*.97);
    float roll=falloff((a.y+.20*cloud-.12)*9.)*smoothstep(.27,.78,wisp);
    float settle=smoothstep(.0,.32,clock)*(1.-smoothstep(.62,1.,t));
    float bed=falloff((height-.06)*5.4)*(.21+wisp)*(.4+.6*cloud)*falloff((x-front)*1.2);
    vec3 ochre=mix(vec3(.45,.14,.047),vec3(1.,.67,.30),wisp*wisp);
    vec3 haze=ochre*(density*puff*1.37+.68*bed+roll*.85*falloff((x-front)*.97));
    return rim+haze*settle*smoothstep(-.45,.025,height);
  }

  vec3 manaWells(vec2 p,float h,float d,float t);
  vec4 handPrelude(float t,float edgeFade){
    vec2 p=((vUv-.5)*uPlane-uFrame.xy)/uFrame.z;
    float h=uFrame.w/uFrame.z;
    vec2 q=abs(p)-vec2(1.,h)+.10;
    float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.10;
    // Leave the table dark beyond the working area, and skip the hidden core.
    if(d < -.10 || d > 1.22) return vec4(0.);
    float r=max(0.,d);
    // The short-screen camera moves closer. Measure the free space on
    // each side separately, so the crest stays inside the top margin.
    if(uMode>7.5 && abs(p.y)>h){
      float margin=(uPlane.y/2.48-sign(p.y)*(uFrame.y-.05)-uFrame.w)/uFrame.z;
      float scale=clamp(margin/.91,.32,1.);
      p.y=sign(p.y)*(h+(abs(p.y)-h)/scale);
    }
    vec3 col;
    float peak=falloff((t-.82)*7.4);
    if(uMode>8.5){
      col=manaWells(p,h,r,t);
    }else if(uMode>7.5){
      col=battleAir(p,h,r,t)+vec3(1.,.75,.39)*falloff(r*34.)*(.15+.88*peak);
    }else{
      float rise=smoothstep(.0,.48,t);
      float settle=smoothstep(.74,.985,t);
      float sweep=falloff((p.y+.65*p.x+1.82-3.88*t)*2.75);
      float counter=falloff((p.y-.55*p.x-1.92+3.46*t)*2.35);
      float light=.09+.11*rise+.20*settle+.87*sweep+.26*counter;
      col=vec3(1.,.81,.54)*light*(.67*falloff(r*5.7)+1.27*falloff(r*36.));
      col+=vec3(1.,.95,.83)*(.25+peak)*falloff(r*73.);
      if(uMode<6.5){
        float flecks=dustWake((p-vec2(.07,.27)*t)*5.1,1.);
        col+=vec3(1.,.89,.71)*flecks*(.38+1.4*sweep)*falloff((r-.14)*4.);
      }else{
        col+=paperInk(p,h,r,t)*1.26;
      }
    }
    col=col/(1.+max(col.r,max(col.g,col.b))*.65);
    float border=(1.-smoothstep(.74,1.22,d))*smoothstep(-.1,-.03,d)*edgeFade;
    float opacity=.64*falloff(r*3.4)+.91*max(col.r,max(col.b,col.g));
    return vec4(col+(hash21(gl_FragCoord.xy)-.5)/255.,min(1.,opacity)*border*uAlpha);
  }
`,I=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform sampler2D uSigil;
  uniform float uProgress;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uMode;
  uniform float uVariant;
  uniform vec3 uColor;
  uniform vec3 uColor2;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  ${E}
  ${G}
  ${W}

  float sdHex(vec2 p, float r) {
    const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
    p = abs(p);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
    return length(p) * sign(p.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float r = length(p);
    float t = clamp(uProgress, 0.0, 1.0);
    float ease = 1.0 - pow(max(0.0001, 1.0 - t), 2.4);
    float climax = smoothstep(0.72, 1.0, t);

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    if(uMode>9.5){gl_FragColor=catchBack(t,edgeFade);return;}
    if(uMode>5.5){ gl_FragColor=handPrelude(t,edgeFade); return; }
    vec3 col = vec3(0.004, 0.006, 0.012);
    float lum = 0.0;

    if (uMode < 0.5) {
      // Mode 0: Pokemon T4 — Approved Prismatic Card-Edge Peek + Twin 4-Point Shiny Sparkles (100% untouched!)
      vec2 cp = p - vec2(0.0, 0.06);
      float hw = min(uAspect * 0.58, 0.36);
      float hh = hw / 0.716;
      vec2 qBox = abs(cp) - vec2(hw - 0.04, hh - 0.04);
      float cardDist = length(max(qBox, 0.0)) + min(max(qBox.x, qBox.y), 0.0) - 0.04;

      float edgeBand = (1.0 / (1.0 + ppSq(max(cardDist, 0.0) / 0.042))) * smoothstep(-0.04, 0.01, cardDist);
      float outerMist = exp(-ppSq(max(cardDist, 0.0) / 0.16)) * smoothstep(-0.02, 0.04, cardDist) * 0.46;
      float diagSweep = exp(-ppSq((cp.x * 0.72 + cp.y * 0.69) - mix(-0.78, 0.78, ease)) / 0.048);
      vec3 prism = 0.56 + 0.44 * cos(6.28318 * (cp.x * 0.85 + cp.y * 0.55 - t * 0.75 + vec3(0.0, 0.33, 0.67)));
      vec3 holoCol = mix(prism, mix(uColor, vec3(1.0, 0.98, 0.92), 0.42), 0.38);

      vec2 sp1 = cp - vec2(hw * 1.06, hh * 0.84);
      float pop1 = smoothstep(0.36, 0.58, t) * (1.0 - smoothstep(0.88, 1.0, t) * 0.35);
      float star1 = (exp(-abs(sp1.x) * 44.0) * exp(-abs(sp1.y) * 7.5) + exp(-abs(sp1.y) * 44.0) * exp(-abs(sp1.x) * 7.5) + exp(-length(sp1) * 18.0) * 0.75) * pop1;

      vec2 sp2 = cp - vec2(-hw * 1.04, -hh * 0.68);
      float pop2 = smoothstep(0.54, 0.76, t);
      float star2 = (exp(-abs(sp2.x) * 52.0) * exp(-abs(sp2.y) * 9.5) + exp(-abs(sp2.y) * 52.0) * exp(-abs(sp2.x) * 9.5) + exp(-length(sp2) * 22.0) * 0.70) * pop2;

      float rimEnergy = (edgeBand * (0.55 + diagSweep * 0.95) + outerMist) * (0.38 + 0.62 * ease);
      float stars = clamp(star1 + star2 * 0.88, 0.0, 1.6);
      col += holoCol * rimEnergy * 1.08 + vec3(1.0, 0.99, 0.94) * (stars * 1.25 + edgeBand * climax * 0.55);
      lum = rimEnergy * 0.92 + stars;
    } else {
      // Modes 1/2/3: High-Resolution 1024x1024 Engraved Filigree Ritual Engine (Clow / MTG / Yu-Gi-Oh!)
      vec2 sp = p - vec2(0.0, 0.04);
      float maxR = min(uAspect * 0.94, 0.68);
      float scaleMul = uMode < 1.5
        ? mix(0.76, 1.04, ease)   // Clow: graceful ceremonial unfurl
        : mix(1.14, 0.94, ease);  // MTG & Yu-Gi-Oh!: clockwork / seal lock-in convergence
      float sigR = maxR * scaleMul;

      float ang = uMode < 1.5 ? -ease * 0.62 : (uMode < 2.5 ? ease * 0.72 : -ease * 0.42);
      float ca = cos(ang), sa = sin(ang);
      vec2 lp = (mat2(ca, -sa, sa, ca) * sp) / max(sigR, 0.01);
      float lr = length(lp);

      vec4 sig = vec4(0.0);
      if (uMode < 4.5 && lr < 1.0) {
        sig = texture2D(uSigil, lp * 0.5 + 0.5);
      }

      float core = sig.r;
      float bevel = sig.g;
      float runes = sig.b;

      // Traveling radial + angular rune ignition wave (zero atan seam)
      vec2 rn = lp / max(lr, 1e-4);
      float sweepWave = 0.5 + 0.5 * sin(rn.x * 2.8 + rn.y * 2.6 - t * 6.5);
      float outerReveal = smoothstep(0.0, 0.34, t);
      float runeReveal = smoothstep(0.18, 0.66, t) * (0.68 + 0.58 * ppSq(sweepWave) + 0.45 * climax);
      float auraHalo = exp(-ppSq(r / (maxR * 0.92))) * (0.28 + 0.32 * ease);

      if (uMode < 1.5) {
        // Mode 1: Clow / Sakura — Rose-Gold & Champagne Celestial Filigree + Soft Sakura Halo
        vec3 roseGold = mix(vec3(1.00, 0.82, 0.54), vec3(1.00, 0.74, 0.86), 0.38);
        vec3 champagne = vec3(1.00, 0.94, 0.78);
        vec3 hotWhite = vec3(1.00, 0.99, 0.96);
        vec3 baseTint = mix(roseGold, mix(uColor, roseGold, 0.55), 0.35);

        col += baseTint * (auraHalo * 0.45 + bevel * 0.58 * outerReveal);
        col += mix(champagne, hotWhite, 0.35 + 0.42 * climax) * core * outerReveal * 1.24;
        col += mix(roseGold, hotWhite, 0.45 * ppSq(sweepWave) + 0.35 * climax) * runes * runeReveal * 1.32;
        lum = (core * 1.12 + runes * 1.25 + bevel * 0.52) * outerReveal + auraHalo * 0.42;
      } else if (uMode < 2.5) {
        // Mode 2: MTG — Antique Brass Planeswalker Astrolabe + 5-Vertex Mana Jewel Lock
        vec3 antiqueBrass = vec3(0.94, 0.76, 0.38);
        vec3 warmGold = vec3(1.00, 0.90, 0.62);
        vec3 jewelTint = mix(uColor, vec3(1.00, 0.96, 0.84), 0.45);
        vec3 hotWhite = vec3(1.00, 0.98, 0.90);

        col += antiqueBrass * (auraHalo * 0.42 + bevel * 0.56 * outerReveal);
        col += mix(antiqueBrass, warmGold, 0.48 + 0.35 * climax) * core * outerReveal * 1.22;
        col += mix(jewelTint, hotWhite, 0.36 + 0.45 * climax) * runes * runeReveal * 1.36;
        lum = (core * 1.10 + runes * 1.28 + bevel * 0.54) * outerReveal + auraHalo * 0.40;
      } else if (uMode < 3.5) {
        // Mode 3: Yu-Gi-Oh! — Millennium Light Pillar + Engraved Egyptian Gold Seal
        float pillar = exp(-ppSq(nx / mix(0.58, 0.24, ease))) * smoothstep(0.0, 0.35, t) * 0.54;
        vec3 millGold = mix(vec3(1.00, 0.80, 0.28), uColor, 0.28);
        vec3 hotGold = vec3(1.00, 0.96, 0.82);

        col += millGold * (pillar * 0.92 + auraHalo * 0.42 + bevel * 0.56 * outerReveal);
        col += mix(millGold, hotGold, 0.42 + 0.40 * climax) * core * outerReveal * 1.24;
        col += mix(hotGold, vec3(1.0, 0.99, 0.95), 0.44 * climax) * runes * runeReveal * 1.34;
        lum = pillar * 0.72 + (core * 1.12 + runes * 1.26 + bevel * 0.52) * outerReveal + auraHalo * 0.38;
      } else if (uMode < 4.5) {
        // Mode 4: Riftbound — Domain-faithful converging silhouette + dual-domain tint (zero forced teal wash)
        vec3 domA = uColor;
        vec3 domB = uColor2;
        vec3 hotIvory = vec3(0.99, 0.97, 0.94);
        float sw2 = sweepWave * sweepWave;
        vec2 hp = sp / max(maxR, 0.01);
        float hr = length(hp);
        float lockR = mix(1.12, 0.76, ease);
        float shockT = smoothstep(0.46, 1.0, t);
        float shockR = mix(0.40, 1.24, shockT);
        float sigMask = 0.0;
        float lockDist = 0.0;
        float shockDist = 0.0;
        float accent = 0.0;

        if (uVariant < 0.5) {
          float d1 = abs(hp.x * 0.76 - hp.y * 0.65);
          float d2 = abs(hp.x * 0.65 + hp.y * 0.76);
          lockDist = min(abs(d1 - (1.0 - ease) * 0.46), abs(d2 - (1.0 - ease) * 0.54)) * 1.25;
          shockDist = abs(hr - shockR);
          float span = 1.0 - smoothstep(0.48, 1.12, hr);
          accent = exp(-(d1 * d1) / mix(0.0007, 0.00014, climax)) * span * smoothstep(0.20, 0.82, t) * 1.35;
          sigMask = 0.22;
        } else if (uVariant < 1.5) {
          float rca = cos(ease * 0.9), rsa = sin(ease * 0.9);
          vec2 rp = mat2(rca, -rsa, rsa, rca) * hp;
          lockDist = abs(hr - lockR);
          shockDist = abs(hr - shockR);
          float arcFade = smoothstep(0.14, 0.62, abs(rp.y) / max(0.08, hr));
          lockDist += (1.0 - arcFade) * 0.35;
          float ad = rp.y - sin(rp.x * 3.1) * 0.18;
          accent = exp(-(ad * ad) / 0.0018) * (1.0 - smoothstep(0.55, 1.08, abs(rp.x))) * smoothstep(0.22, 0.80, t);
          sigMask = 0.24;
        } else if (uVariant > 2.5 && uVariant < 3.5) {
          float dia = abs(hp.x) * 1.22 + abs(hp.y) * 0.78;
          lockDist = abs(dia - lockR * 1.04);
          shockDist = abs(dia - shockR * 1.06);
          float slitX = hp.x / mix(0.20, 0.05, climax);
          float slit = exp(-(slitX * slitX)) * (1.0 - smoothstep(0.35, 1.16, abs(hp.y)));
          accent = slit * smoothstep(0.14, 0.76, t) * 1.15;
          sigMask = 0.45;
        } else if (uVariant > 3.5 && uVariant < 4.5) {
          float rca = cos(-ease * 1.15), rsa = sin(-ease * 1.15);
          vec2 rp = mat2(rca, -rsa, rsa, rca) * hp;
          float skew = sin(rp.y * 9.5 + t * 5.0) * 0.045;
          lockDist = abs(max(abs(rp.x) * 1.38 + abs(rp.y) * 0.42, abs(rp.y) * 1.12 - rp.x * 0.38) - lockR * 0.84);
          shockDist = abs(hr - shockR + skew);
          float riftD = rp.x * 0.88 - rp.y * 0.46 + skew;
          float rift = exp(-(riftD * riftD) / mix(0.0005, 0.00012, climax)) * (1.0 - smoothstep(0.45, 1.08, hr));
          accent = rift * smoothstep(0.24, 0.84, t) * 1.32;
          sigMask = 0.26;
        } else if (uVariant > 4.5 && uVariant < 5.5) {
          vec2 ap = abs(hp);
          float oct = max(max(ap.x, ap.y), (ap.x + ap.y) * 0.7071);
          lockDist = abs(oct - lockR * 0.86);
          shockDist = abs(oct - shockR * 0.88);
          float span = smoothstep(0.16, 0.34, hr) * (1.0 - smoothstep(0.76, 1.10, hr));
          float crossD = min(abs(hp.y), abs(abs(hp.x) - abs(hp.y) * 1.25));
          accent = exp(-(crossD * crossD) / 0.00032) * span * smoothstep(0.26, 0.84, t) * 1.22;
          sigMask = 0.32;
        } else {
          lockDist = abs(sdHex(hp, lockR));
          shockDist = abs(sdHex(hp, shockR));
          float crackSpan = smoothstep(0.14, 0.30, hr) * (1.0 - smoothstep(0.76, 1.08, hr));
          float mAxis = min(abs(hp.x), min(abs(dot(hp, vec2(0.5, 0.8660254))), abs(dot(hp, vec2(-0.5, 0.8660254)))));
          accent = exp(-(mAxis * mAxis) / mix(0.00022, 0.00008, climax)) * crackSpan * smoothstep(0.28, 0.84, t) * 1.28;
          sigMask = 0.92;
        }

        float lockLine = exp(-(lockDist * lockDist) / 0.00048) * smoothstep(0.08, 0.46, t);
        float shockLine = exp(-(shockDist * shockDist) / 0.00095) * shockT * (1.0 - shockT) * 2.5;
        vec3 haloMix = mix(domA, domB, smoothstep(-0.6, 0.6, hp.x * 0.72 - hp.y * 0.48) * 0.65);

        col += haloMix * (auraHalo * 0.48 + bevel * 0.56 * outerReveal * sigMask);
        col += mix(domA, hotIvory, 0.36 + 0.40 * climax) * (core * outerReveal * 1.12 * sigMask + lockLine * 0.98);
        col += mix(domB, hotIvory, 0.32 * sw2 + 0.44 * climax) * (runes * runeReveal * 1.24 * sigMask + accent + shockLine * 0.96);
        lum = (core * 1.05 + runes * 1.18 + bevel * 0.48) * outerReveal * sigMask + (lockLine + accent + shockLine) * 0.88 + auraHalo * 0.44;
      } else {
        // Mode 5: Digimon — Dual-Color Digivice Reticle + Scan Sweep + ACE Brackets / X-Antibody Prism Lock
        vec2 hp = sp / max(maxR, 0.01);
        float hr = length(hp);
        float splitMix = smoothstep(-0.55, 0.55, hp.x * 0.82 - hp.y * 0.34);
        vec3 digiA = uColor;
        vec3 digiB = uColor2;
        vec3 digiMix = mix(digiA, digiB, splitMix);
        vec3 hotCyan = vec3(0.95, 0.99, 1.0);
        float outerR = mix(1.06, 0.82, ease);
        float innerR = mix(0.54, 0.68, ease);
        float ringOuter = exp(-ppSq((hr - outerR) / 0.022)) * outerReveal;
        float ringInner = exp(-ppSq((hr - innerR) / 0.016)) * smoothstep(0.10, 0.45, t);
        float rca = cos(ease * 1.25), rsa = sin(ease * 1.25);
        vec2 rp = mat2(rca, -rsa, rsa, rca) * hp;
        vec2 ap = abs(rp);
        float tickAxis = min(min(ap.x, ap.y), abs(ap.x - ap.y) * 0.7071);
        float tickBand = smoothstep(innerR - 0.02, innerR + 0.04, hr) * (1.0 - smoothstep(outerR - 0.02, outerR + 0.05, hr));
        float ticks = exp(-ppSq(tickAxis / 0.024)) * tickBand * runeReveal;
        float scanY = mix(1.12, -1.12, fract(t * 1.65));
        float scanBeam = exp(-ppSq((hp.y - scanY) / 0.042)) * (1.0 - smoothstep(0.42, 1.02, abs(hp.x)));
        float scanLines = 0.84 + 0.16 * sin(hp.y * 56.0 - t * 14.0);
        float varGlow = 0.0;
        if (uVariant > 1.5) {
          float xd1 = abs(hp.x * 0.78 - hp.y * 0.62);
          float xd2 = abs(hp.x * 0.78 + hp.y * 0.62);
          float xSpan = 1.0 - smoothstep(0.28, 1.06, hr);
          varGlow = (exp(-ppSq(xd1 / mix(0.030, 0.012, climax))) + exp(-ppSq(xd2 / mix(0.030, 0.012, climax)))) * xSpan * smoothstep(0.18, 0.72, t) * 1.15;
        } else if (uVariant > 0.5) {
          float bSz = mix(0.94, 0.64, ease);
          vec2 bp = abs(hp) - vec2(bSz * 0.78, bSz);
          float cornerGate = step(bSz * 0.36, abs(hp.x)) * step(bSz * 0.48, abs(hp.y));
          float bFrame = exp(-ppSq(min(abs(bp.x), abs(bp.y)) / 0.020)) * cornerGate * (1.0 - smoothstep(bSz + 0.04, bSz + 0.10, max(abs(hp.x) / 0.78, abs(hp.y))));
          varGlow = bFrame * smoothstep(0.14, 0.56, t) * (1.05 + 0.45 * climax);
        } else {
          float sqDist = abs(max(abs(hp.x) * 1.18, abs(hp.y) * 0.88) - mix(0.96, 0.72, ease));
          varGlow = exp(-ppSq(sqDist / 0.020)) * smoothstep(0.16, 0.58, t) * 0.88;
        }
        float hudLines = (ringOuter + ringInner * 0.82 + ticks * 0.92) * scanLines;
        col += digiMix * (auraHalo * 0.46 + hudLines * 1.08);
        col += mix(digiB, hotCyan, 0.36 + 0.42 * climax) * (scanBeam * 0.95 + varGlow);
        col += hotCyan * (ringOuter * climax * 0.48 + scanBeam * 0.32);
        lum = hudLines * 0.95 + scanBeam * 0.82 + varGlow * 0.90 + auraHalo * 0.40;
      }
    }

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.40);
    float alpha = clamp((0.46 * ease + lum * 0.92) * edgeFade * uAlpha, 0.0, 0.95);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class K{constructor(){f(this,"root",new D);f(this,"dust");f(this,"mesh");f(this,"mat");f(this,"active",!1);f(this,"age",0);f(this,"duration",.82);this.root.visible=!1,this.mat=new y({vertexShader:A,fragmentShader:I,transparent:!0,depthWrite:!1,blending:P,uniforms:{uSigil:{value:null},uProgress:{value:0},uAlpha:{value:0},uAspect:{value:.46},uMode:{value:0},uFrame:{value:new B(0,.25,1.2,1.67)},uPlane:{value:new z(3.4,7.35)},uVariant:{value:6},uColor:{value:new x("#FFD878")},uColor2:{value:new x("#E6D09E")}}}),this.mesh=new b(new g(1,1),this.mat),this.mesh.position.z=-.84,this.dust=L(this.mat.uniforms),this.root.add(this.mesh,this.dust)}seal(e){const a=e==="clow"?"clow_ritual":e==="yugioh"?"ygo_ritual":e==="riftbound"?"riftbound_ritual":e==="mtg"?"mtg_ritual":null;return a?q(a):null}warm(e){for(const a of new Set(e))this.seal(a)}trigger(e,a,r=.82,o,l=6,i=!1){this.active=!0,this.age=0,this.duration=Math.max(.2,r),this.dust.visible=e==="sgs";const t=i&&e==="riftbound"?10:e==="mana"?9:e==="neutral"?6:e==="lorcana"?7:e==="sgs"?8:e==="pokemon"?0:e==="clow"?1:e==="mtg"?2:e==="yugioh"?3:e==="digimon"?5:4;this.mat.uniforms.uMode.value=t,this.mat.uniforms.uVariant.value=l,this.mat.uniforms.uSigil.value=t===10?null:this.seal(e),this.mat.uniforms.uProgress.value=0,this.mat.uniforms.uAlpha.value=0,this.mat.uniforms.uColor.value.set(a),this.mat.uniforms.uColor2.value.set(o??a),this.root.visible=!0}update(e,a,r){if(!this.active)return;this.age+=Math.min(e,.05);const o=m.clamp(this.age/this.duration,0,1),l=Math.max(2.4,a*2.48),i=Math.max(4.4,r*2.48);this.mesh.scale.set(l,i,1),this.mat.uniforms.uPlane.value.set(l,i),this.mat.uniforms.uAspect.value=l/Math.max(.01,i),this.mat.uniforms.uProgress.value=o;const t=m.clamp(o/.14,0,1),p=1-m.clamp((this.age-this.duration)/.18,0,1);this.mat.uniforms.uAlpha.value=t*p,p<=.004&&this.clear()}follow(e,a,r){if(!this.active||this.mat.uniforms.uMode.value<6)return;const o=e.position,{position:l,scale:i}=a.group,t=(o.z-r-this.mesh.position.z)/Math.max(.5,o.z-l.z);this.mat.uniforms.uFrame.value.set(o.x+(l.x-o.x)*t,o.y+(l.y-o.y)*t,.5*a.dims.width*i.x*t,.5*a.dims.height*i.y*t)}clear(){this.active=!1,this.age=0,this.mat.uniforms.uAlpha.value=0,this.dust.visible=!1,this.root.visible=!1}dispose(){this.mesh.geometry.dispose(),this.dust.geometry.dispose(),this.dust.material.dispose(),this.mat.dispose()}}export{K as PreFlipRitualVfx};
