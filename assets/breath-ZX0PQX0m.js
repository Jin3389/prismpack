import{bamboo as e}from"./calm-CMkfrDTE.js";import{c as t}from"./specimen-Cs8BscyI.js";import{a}from"./leaf-D_eMu1H4.js";import{t as o}from"./tide-CYgNxkNN.js";import"./response-zsHsq_94.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-By9umZnZ.js";import"./index-CmYpL1P1.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-D0fGbD-1.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D4So9bZV.js";import"./ProofRedraw-DtKgzPQi.js";const l=t+a,L=e+l+o+`
  const vec3 ochre=vec3(1.18,.577,.078);
  const vec3 straw=vec3(1.14,.93,.476);
  const vec3 riverGreen=vec3(.036,.501,.415);

  // Horizontal profiles keep the skyline independent of the drifting
  // mist. Broken shoulders, a distant saddle, and a low wooded shore.
  float summit(float x,float crest,float left,float right,float altitude){
    float delta=x-crest;
    float flank=max(-delta*left,delta*right);
    return altitude-flank*(.63+.37*dSoft(flank*12.));
  }

  float foothill(float x,float datum,float size,float seed){
    // Separate scales for the tree line and individual wind-bent tips.
    float u=x*(seed<70.?97.:54.)+seed+.33*sin(64.*x+seed);
    vec4 rand=dTap(vec2(floor(u),seed));
    float v=fract(u)-.5;
    float sway=.243*(rand.w-.5);
    float tip=dFall(.0,.51,abs(v+sway));
    return datum+size*(.068+.86*rand.g*rand.g)*tip;
  }

  vec3 passLight(vec2 q,Cast c,float gust,float flash){
    float x=q.x/uAspect;
    float y=q.y;
    float aa=clamp(pixel/roomScale(),.0006,.003);
    vec2 pos=q-vec2(-.018*c.t,.023*q.x);
    vec4 clouds=billow(pos*vec2(4.8,21.)+c.s,c.t*.22);
    float vapour=clouds.b+.41*clouds.r-.73;
    float fork=q.x+.09*uAspect;
    float haze=dLobe(fork*8.2)*dLobe((y+.022+vapour*.018)*11.);
    vec3 sky=mix(pine,riverGreen,.24+.47*clouds.g);
    sky+=mix(jade,straw,.82)*haze*(.57+.67*vapour-.26*flash);
    sky+=ochre*dSoft(31.*length(vec2(fork,y+.017)))*(.54+.15*flash);
    sky+=silk*haze*smoothstep(.12,.37,vapour)*.32;
    float reveal=c.high*smoothstep(.75,1.48,c.t);
    if(c.high>.5){
      // Sunlight only grazes the air beyond the mountains.
      float beam=fork-.71*(y+.017)+.005*sin(.83*c.t);
      vec4 rays=dTap(vec2(beam*58.,.13*c.t)+clouds.w*.4);
      float radiance=dLobe(beam*14.)*(.38+.62*rays.r*rays.r);
      float warmth=dLobe(fork*18.)*dLobe((y+.019+vapour*.012)*27.);
      sky+=reveal*(.42*ochre*radiance+straw*.37*warmth)*(1.-.69*flash);
    }
    if(y>.073)return sky;

    // Use a 1-D broken contour for each range. Highlights on the rock
    // are driven by the folds which actually cut that contour.
    vec4 w=dTap(vec2(24.*x,29.))-.5;
    vec4 g=dTap(vec2(79.*x,73.))-.5;
    vec4 f=dTap(vec2(193.*x,81.))-.5;
    vec3 chips=.017*w.xyz+.0091*g.xyz+.0047*f.xyz;
    float farRim=max(summit(x,-.214,.55,.62,-.022),summit(x,.053,.53,.68,-.009));
    farRim=max(farRim,summit(x,.099,.46,.55,-.023));
    farRim=max(farRim,summit(x,-.041,.42,.65,-.054));
    float farDepth=farRim+chips.x-y;
    vec3 distant=mix(vec3(.044,.195,.181),vec3(.72,.65,.32),.83*haze);
    distant+=straw*.061*smoothstep(-.38,.38,w.x)*dLobe(42.*farDepth);
    sky=mix(sky,distant,smoothstep(-1.68*aa,1.68*aa,farDepth)*.83);

    float high=max(summit(x,.249,.72,.58,.044),summit(x,.201,.78,.43,.023));
    high=max(high,summit(x,.337,.61,.47,.019));
    high=max(high,summit(x,.122,.42,.64,-.024));
    high=max(high,summit(x,-.384,.56,.59,.009));
    high=max(high,summit(x,-.289,.37,.46,-.025));
    float depth=high+chips.y-y;
    if(depth> -aa){
      // Ridgelines fan down from the loaded corner of each peak.
      // Use the difference between two slopes to split facing rock
      // from its shadow. Keep the broad plane flat and the cuts fine.
      float side=sign(fork);
      float drop=.044-y;
      float lip=x+side*(.45*drop+.022*w.y+.006*g.x);
      vec4 grain=dTap(vec2(42.*lip,26.*y+74.));
      vec4 fine=dTap(vec2(186.*lip,89.*y)+.83*grain.rb);
      float notch=(.32*grain.z+.31*fine.g+.24*grain.g+.13*fine.b)-.49;
      float split=side>.0?.249-.433*drop-x:-.384+.63*drop-x;
      float face=smoothstep(-.004,.004,split*side+.027*notch+.006*w.w);
      float fold=abs(fract(16.*lip+.27*grain.x)-.5);
      float cuts=smoothstep(.27,.36,fold+.26*notch);
      float rim=dLobe(87.*depth)*(.39+.61*smoothstep(-.14,.11,notch));
      float stone=.044+.066*grain.b+.031*fine.y;
      vec3 rock=vec3(.014,.091,.104)+riverGreen*stone;
      float bounce=face*(.83+.15*notch-.58*cuts);
      rock+=mix(jade,straw,.57)*(.061*bounce+.018*rim);
      rock+=mix(riverGreen,straw,.49)*haze*.29;
      rock+=mix(pine,vec3(.51,.59,.41),.42)*smoothstep(.006,.1,high-y)*.49;
      sky=mix(sky,rock,smoothstep(-aa,aa,depth));
    }

    // Thin valley fog is occluded by both nearer ranges.
    float bank=y+.054+.008*sin(14.*x)+.036*vapour;
    float mist=dLobe(bank*56.)+.74*dLobe(34.*(bank+.034));
    sky+=mix(riverGreen,straw,.49)*mist*(.23+.27*gust)*(.63+vapour);
    float slope=max(summit(x,-.43,.3,.285,-.028),summit(x,.421,.324,.27,-.011));
    float lip=slope+chips.z*.93+.0031*g.b;
    float tree=foothill(x,lip,.014,57.);
    float scale=smoothstep(-.014,.076,slope-y);
    vec3 nearRock=mix(vec3(.004,.061,.062),vec3(.044,.205,.153),scale);
    sky=mix(sky,nearRock,smoothstep(-aa,aa,tree-y));
    float base=max(summit(x,-.484,.32,.32,-.068),summit(x,.49,.31,.32,-.052));
    base+=chips.x+.014*w.w;
    float border=foothill(x,base,.019,89.);
    vec3 shade=pine*.41+riverGreen*(.021+.006*f.w);
    return mix(sky,shade,smoothstep(-aa,aa,border-y));
  }

  // Curvilinear brush coordinates. A tuft bends on the upswing; its dry
  // ends shed separate strands. Cap the stroke well before it can close.
  vec3 kick(vec3 base,vec2 p,Cast c,float t,float power){
    float height=.5*(horizon()-ground()+.014);
    vec2 q=p-vec2(-.015,ground()+height-.027);
    q.x+=.091*q.y;
    q/=vec2(.528*uAspect,height);
    float r=length(q);
    if(r<.52||r>1.58)return base;
    float a=atan(q.y,q.x);
    float u=(a+1.48)/4.47;
    if(u<.0)return base;
    float age=t-.477-.44*u;
    float rise=smoothstep(-.09,.04,age);
    float extent=.59+.205*c.full+.205*c.high;
    float taper=smoothstep(.0,.18,u)*dFall(extent-.24,extent,u);
    float sweep=smoothstep(.52,.62,r)*dFall(1.45,1.58,r)*power*rise*dFall(.015,.44+.58*c.high+.22*c.full,age)*taper;
    if(sweep<.001)return base;
    float dry=1.-dFall(.01,.57,age);
    float h=r-1.-.046*sin(7.*u)-.052*dry-.043*sin(11.*u+.6);
    float lash=smoothstep(.49,.94,u);
    h-=.224*lash*sin(10.3*u+.25)*c.high;
    float slip=.14*c.t+.09*rise;
    vec2 paper=vec2(u-slip,h);
    vec4 ink=dTap(paper*vec2(5.,17.)+c.s);
    float v=h+.049*(ink.r-.5);
    vec4 fur=dTap(vec2(14.*(u-slip),v*72.)+.41*ink.yz);
    vec4 silkInk=dTap(vec2(35.*(u-slip),v*157.)+.28*fur.wx);
    float filaments=.44*fur.x+.56*silkInk.g;
    float line=v+.016*(fur.b-.49);
    float gather=dLobe((u-.6)*6.);
    float width=(.024+.051*taper+.022*dry)*(.69+.66*gather)*(.66+.34*c.high);
    // The leading tuft leaves ink on the shadow side; the wake opens
    // into a much wider plume at full strength, never a second ring.
    float cut=line+.038+.044*gather+.042*(ink.g-.5);
    float shade=dLobe(10.*cut)*(.78+.22*filaments);
    base*=1.-sweep*shade*.98;
    float band=dLobe(v/width);
    float thin=dLobe((line-.013)*39.);
    float hairs=smoothstep(.39,.76,filaments+.21*ink.b-.1);
    vec3 light=riverGreen*dLobe(6.5*h)*(.36+.56*ink.w);
    light+=ochre*band*(.21+1.73*hairs);
    light+=silk*(.53+1.26*hairs)*thin;
    light+=straw*edgeLight(line+.033,.0048)*(.12+1.06*fur.y);
    light+=jade*dLobe((line+.143+.049*ink.z)*13.)*(.13+.53*hairs)*c.full;
    light+=straw*dLobe((line+.196)*48.)*c.high*(.19+.69*ink.y);
    if(c.high>.5){
      float tuft=line+.09+.086*ink.g+.025*fur.z+.15*lash;
      float arc=dLobe(12.*tuft)*gather;
      float tip=smoothstep(.39,.69,filaments);
      light+=mix(jade,straw,ink.r)*arc*tip*(.19+.88*ink.b);
      light+=straw*dLobe((tuft-.009)*62.)*gather*.51;
      float tail=line-.13-.064*sin(16.*u+.6)+.037*(ink.w-.5);
      float outer=dLobe(tail*14.)*(.31+tip)*ink.w;
      light+=ochre*outer*gather*.94;
      light+=silk*edgeLight(tail,.006)*ink.y;
      // Little dry flecks sheared off the brush. Co-move with the ink.
      light+=straw*dDust(paper*vec2(1.,.23),91.,c.t,.116)*gather*dLobe(h*4.)*.88;
    }
    return base+light*sweep*(1.-.42*dry);
  }

  vec3 water(vec2 q,Cast c,float t,float power){
    // Project onto the pool. The approaching swell folds up at the
    // support point. Its two shoulders roll away under their own weight.
    float z=1./max(.6,1.-4.55*q.y);
    vec2 plane=vec2(q.x,-q.y*3.18)*z;
    float radius=length(plane);
    float age=t-.478;
    float gather=envelope(age+.057,.37,.094);
    float speed=.72;
    float lag=age-radius/speed;
    float wake=envelope(lag,.064,.48);
    float rebound=c.high*envelope(lag-.305,.054,.61);
    float breakage=power*(wake+.44*rebound);
    vec4 a=dTap(plane*vec2(13.,50.)+vec2(c.s,.44*c.t));
    vec4 b=dTap(plane*vec2(45.,135.)+.79*a.bg+vec2(c.s,.86*c.t));
    vec4 d=dTap(plane*vec2(93.,249.)+b.xy+.92*a.zw+.64*c.t);
    float rough=.41*(a.x-.5)+.37*(b.y-.5)+.22*(d.g-.5);
    float swell=radius+.041*rough;
    float wave=swell-age*speed;
    float echo=wave+.305*speed;
    float crease=swell-.049-.28*max(.0,-age);
    float slope=sin(86.*swell-2.75*c.t+.56*b.r);
    float residual=c.high*smoothstep(.81,1.68,c.t);
    float shimmer=envelope(lag-.72,.46,.79)*residual*power;
    float x=plane.x-.031*plane.y+.124*rough+.013*slope;
    float caught=dLobe((x+.028)*12.);
    float spec=smoothstep(.51,.94,.41*a.x+.35*b.z+.24*d.b+.15*slope);
    vec3 col=mix(deep,pine,sat(.77+.38*slope));
    col+=riverGreen*(.072+.25*spec+.12*caught);
    col+=mix(jade,straw,.72)*caught*(.12+.44*spec)*(.45+.28*c.full+.25*c.high);
    col+=silk*caught*spec*spec*(.52+.61*c.high);
    float glitter=smoothstep(.6,.93,.48*a.r+.31*d.g+.21*b.w+.15*slope);
    col+=straw*caught*(.83*glitter+.22*spec+.06)*(residual+.56*shimmer);
    float edge=dLobe(wave*48.)+.41*c.high*dLobe(echo*49.);
    float lift=dLobe(wave*17.)+.43*c.high*dLobe(echo*23.);
    float foam=smoothstep(.31,.83,.27*a.g+.28*b.r+.45*d.w);
    col*=1.-.62*breakage*dLobe((wave+.048)*28.);
    col+=power*(jade*lift*(.26+.43*foam)+silk*edge*(.26+.98*foam));
    col+=power*(straw*edgeLight(wave,.0039)+jade*dLobe(63.*crease)*gather);
    col+=power*straw*glint(q,.034)*envelope(age,.093,.32);
    return impression(col,q+.0018*b.rg,c,ochre,.36+.74*spec,breakage,.67);
  }

  vec3 spray(vec2 p,Cast c,float t,float power){
    // Rim of the lake throws two distinct fans of spray. Steeper, faster
    // droplets on the loaded right side feed into the ascending stroke.
    float a=t-.492;
    float lead=step(.0,p.x);
    float lift=(.071+lead*.186)*(.43+.57*c.high);
    float age=sat(a/(.56+.53*lead));
    float crest=4.*age*(1.-age);
    float reach=.042+(.23-.068*lead)*(1.-exp(-6.2*age));
    float x=abs(p.x);
    float y=p.y-lift*crest;
    float spread=.036+.088*age;
    float xv=x-reach-.34*y;
    vec2 q=vec2(xv/spread,y/(spread*1.21));
    float plume=dSpot(q*vec2(1.,1.24))*envelope(a-.23,.25,.51+.42*lead);
    if(plume<.003)return vec3(.0);
    vec4 f=billow(q*1.8+c.s,age);
    float lace=smoothstep(.42,.7,f.g+.21*(f.b-.47));
    float drops=dDust(q*vec2(.8,.53),7.,c.t,.14);
    vec3 mist=mix(riverGreen,straw,.24)*(.23+.65*lace);
    mist+=silk*(.43*lace*lace+2.88*drops);
    return mist*plume*power*dFall(.37,.46,p.y)*smoothstep(.0,.041,x);
  }

  vec3 lakeMist(vec2 q,Cast c,float t,float power){
    // Low ribbons of backlit spray cling to the water well past impact.
    float x=abs(q.x);
    float phase=.47*c.t+q.x;
    float age=t-.53-.26*x;
    float split=power*envelope(age-.12,.24,.82);
    float y=q.y+.021+.012*sin(phase+q.x*23.)-split*x*.32;
    vec4 f=billow(vec2(x*5.4-.32*c.t,y*31.)+c.s,.51*c.t);
    float fold=y+.078*(f.r-.5);
    float billows=dLobe(fold*35.)*(.26+.81*f.g);
    float glow=dLobe(fold*74.)*smoothstep(.27,.77,f.b);
    float mist=split+.51*c.high*smoothstep(.8,1.6,c.t)*(.78+.22*sin(1.4*phase));
    vec3 col=mix(riverGreen,straw,.48)*billows+silk*.41*glow;
    return col*mist*smoothstep(.009,.151,x)*dFall(.09,.17,q.y);
  }

  vec3 windfall(vec3 col,vec2 p,Cast c,float t,float power){
    // Leaves already in the pass are picked up in sequence. The short
    // impulse gives way to a long flutter. No looping of their centres.
    for(int i=0;i<8;i++){
      if(i>=4&&c.high<.5)break;
      float j=float(i);
      float n=fract(.619*j+.172*c.s);
      float k=fract(.394*j+.73);
      float seed=2.71*j+c.s;
      float phase=.81*c.t+seed;
      float len=.021+.029*n*n;
      bool upper=i==1||i==3||i==6;
      float age=t-(upper?.69:.45)-.19*k;
      float release=(1.-exp(-6.4*max(.0,age)))*dFall(.24,2.59+n,age);
      float lift=power*release;
      // Momentum persists after the pressure front. The return path
      // follows a slower downward drift instead of reversing the launch.
      float flight=max(.0,age);
      float carry=power*(1.-exp(-4.1*flight));
      float x=(k-.47)*uAspect*.94;
      float y=ground()-.027;
      float opacity=envelope(age-.79,.84,1.76);
      if(upper){
        x=.17*sin(.76*phase)-.157*lift;
        y=horizon()+roomScale()*(.044*sin(phase*1.59)+.064*lift-.014);
        opacity=.93;
      }else{
        x=sign(x)*(.071+.072*n+.143*carry);
        y+=(.105+.334*k+.19*c.high)*carry-.067*flight*flight;
      }
      vec2 d=p-vec2(x+.023*cos(phase*2.1),y+.014*sin(phase*2.84));
      if(dot(d,d)>len*len||opacity<.002)continue;
      float angle=seed+.51*sin(phase*1.87)+(upper?-lift:sign(x)*carry)*2.31;
      flyingLeaf(col,d,vec2(cos(angle),sin(angle)),len,(floor(seed*.38197)+.15)/.38197,
        1.09*sin(1.6*phase)+.79*lift,.87*cos(phase),.24+.52*lift,
        opacity,straw,moss,jade);
    }
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float t=beatTime(c);
    float power=impulse(c)*rankPower(c);
    float slam=power*envelope(t-.48,.067,.38);
    float gust=power*envelope(t-.86,.28,1.39);
    float light=power*envelope(t-.81,.09,.63);
    vec4 air=billow(p*vec2(8.,4.)+vec2(c.s,-.24*c.t-.15*gust),.19*c.t);
    vec3 col=deep+riverGreen*(.06+.26*air.x);
    float y=(p.y-horizon())/roomScale();
    if(y>-.235){
      vec2 q=vec2(p.x,y);
      vec3 sky=passLight(q,c,gust,light);
      col=mix(col,sky,smoothstep(-.235,-.084,y));
    }
    vec2 q=p-vec2(.0,ground()-.025);
    if(q.y<.055)col=mix(col,water(q,c,t,power),dFall(.006,.053,q.y));
    if(c.full>.5&&q.y<.46)col+=spray(q,c,t,power);
    if(c.full>.5&&q.y<.17)col+=lakeMist(q,c,t,power);
    col=kick(col,p,c,t,power);
    if(c.full>.5){
      if(y>-.25)col=shoot(col,vec2(p.x+.52*uAspect,y-.087),2.3,c.t+gust,.67+light);
      col=windfall(col,p,c,t,power);
    }
    col=strike(col,p,c,jade,.25,air.x,slam);
    return col*(.29+.71*smoothstep(.03,.14,p.y));
  }
`;export{L as breath};
