import{d as e}from"./response-Dx4ifRwR.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-B-yyrQOm.js";import"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C-sLOwin.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CXKgAZdm.js";import"./ProofRedraw-DtKgzPQi.js";const t=`
  const vec3 indigo=vec3(.012,.022,.063);
  const vec3 dusk=vec3(.048,.116,.225);
  const vec3 azure=vec3(.219,.446,.683);
  const vec3 copper=vec3(.866,.367,.073);
  const vec3 honey=vec3(1.075,.724,.221);
  const vec3 amber=vec3(1.17,.982,.51);
  const vec3 heart=vec3(1.05,1.03,.928);

  // A local response at a fixed wick. An answered flame stays lit.
  // A continuous periodic clock keeps the transfer smooth across wrap.
  float relay(float distanceAlong,Cast c){
    float phase=(c.t-3.88-distanceAlong*2.14)*.96+.23*sin(c.s);
    return c.rest*dLobe((1.-cos(phase))*4.7);
  }

  // A small anchored flame. The base is broad and still, with vertical
  // shear in the tip and a thin pool of scattered light in the vapour.
  vec3 wick(vec2 v,float scale,float k,float heat,float t){
    vec2 q=v/scale;
    // The wide glow is below one code value at this radius.
    if(dot(q,q)>780.||heat<.001)return vec3(0.);
    float h=max(.0,q.y);
    float sway=.092*sin(2.45*t+k)+.058*sin(3.54*t+1.71*k);
    float tilt=h*(.12+sway+.061*sin(1.9*h-4.57*t+k));
    float x=q.x-tilt;
    float life=.9+.054*sin(2.14*t+k)+.047*sin(3.49*t-.7*k);
    float stem=dSpot(vec2(x*(1.71+.62*h),q.y/(life+.46)));
    float foot=dSpot(vec2(q.x*.97,3.4*(q.y+.13)));
    float glimmer=glint(v,(.28+.17*smoothstep(.0048,.0068,scale))*scale);
    float pool=dSpot(q*vec2(.195,1.53)+vec2(0.,.48));
    float smoke=dSpot(vec2(.29*x,.167*(q.y-1.)));
    float shine=dSpot(vec2(.11*q.x,.215*q.y));
    return heat*((honey*smoke*.47+copper*shine*.24+honey*.39*pool)*life
         +heart*(2.55*stem+.41*foot+1.28*glimmer)+amber*.64*stem);
  }

`,y=e+t+`  // Openings in the haze carry clusters of smaller, more distant lights.
  // Lights keep their position and vary in intensity independently.
  vec3 farFires(vec2 pos,float k,float t,float glow){
    vec2 grid=spin2(.29)*pos*vec2(71.,85.);
    vec2 key=floor(grid);
    vec4 n=texture2D(uNoise,(key+.5+k)/256.);
    vec2 d=fract(grid)-.5-.61*(n.xy-.5);
    float f=smoothstep(.34,.93,n.w);
    float w=.026+.067*n.z*n.z;
    float aa=pixel*32.;
    float m=w*w+aa*aa;
    float d2=dot(d*vec2(1.,.82),d*vec2(1.,.82));
    float kern=w*w/m*exp2(-d2/m);
    float live=.8+.2*sin(t*(.62+.8*n.a)+8.*n.g);
    return glow*f*live*(mix(honey,heart,n.b)*kern*1.45+
       copper*.34*exp2(-32.*d2))*dFall(.011,.025,d2);
  }

  // Light the fold that the embers rest on. The nearest bands come into
  // relief again under backlight when the two distant fronts have met.
  vec3 foothills(vec2 p,Cast c,float joined,float reply){
    float t=c.t;
    float u=p.x/uAspect;
    float x=abs(u);
    vec2 slope=vec2(p.x,p.y-.035*x*x);
    vec2 v=vec2(p.x*6.9,slope.y*23.);
    vec4 a=billow(v+c.s,.63);
    vec4 b=dTap(spin2(.71)*v*6.7+1.8*a.wz+c.s);
    vec4 f=dTap(v*16.4+.8*b.xy+c.s);
    float edge=.072*(a.z-.5)+.019*(b.g-.5)+.004*(f.r-.5);
    float pass=slope.y+.016+edge;
    float ledge=slope.y+.075+.066*(a.x-.5)+.014*(b.b-.5)+.003*(f.b-.5);
    float key=u+.25;
    float travel=abs(key);
    float send=smoothstep(.022,.29,t);
    float bright=envelope(t-.303,.241,.359);
    float give=relay(0.,c);
    float take=relay(.34,c);
    float speed=.63*travel;
    float arrived=smoothstep(.188,.513,t-speed);
    float front=envelope(t-.445-speed,.19,.24);
    float exchange=relay(.75*travel,c);
    float pulse=front+.16*exchange;
    float start=send*(.57+1.03*bright-.17*give-.18*envelope(t-.598,.172,.43));
    float next=smoothstep(.28,.55,t)*(.62+.68*envelope(t-.574,.205,.32)+.35*give-.18*take);
    float glow=.21*start*dLobe(6.*key)+arrived*(.31+.12*c.full+.04*c.high)+.68*pulse;
    float bridging=dLobe((u+.107)*5.1)*envelope(t-.53,.21,.28);
    glow+=.78*bridging;
    float vapour=dLobe(pass*16.);
    float dirt=.24+.42*a.x+.21*b.w+.13*f.w;
    float back=joined*.26+reply*.84;
    vec3 col=indigo+dusk*(.26+1.2*a.w)*smoothstep(-.08,.12,slope.y);
    col+=azure*.13*dLobe((pass-.052)*12.)*a.y;
    col+=mix(copper,amber,smoothstep(.41,.77,dirt))*(glow+.44*back)*vapour*dirt*.88;
    col+=honey*dLobe((pass-.003)*65.)*(.24*glow+.22*pulse+.21*back)*(.46+.71*b.z);
    float shade=dFall(-.021,.01,pass);
    col=mix(col,indigo+dusk*(.31+.29*back)*dirt,shade*.95);
    col+=amber*edgeLight(pass,.00123)*(.41+.31*b.r)*(.42*glow+.51*back);
    if(c.full>.5){
      float remote=dLobe((pass-.016)*48.)*(.3+1.56*smoothstep(.34,.68,a.r));
      col+=farFires(p,c.s,t,remote*(glow+.24*back));
      float lee=dLobe(ledge*25.);
      col+=copper*lee*(.18+.67*a.r)*(.48*arrived+.42*pulse+.34*back);
      col+=honey*edgeLight(ledge,.0015)*(.22+.51*f.g)*(reply+.37*glow);
      col*=.33+.67*smoothstep(-.017,.016,ledge);
      if(c.high>.5)col+=farFires(slope*1.42,c.s+8.,t,dLobe((ledge-.016)*46.)*glow*.8);
    }
    // The nearest stones take the answering light from the high brazier.
    // The glint walks along the same bank as the lit wicks.
    float salute=relay(.11+.31*u,c);
    float reflect=.83*reply+.38*front+.47*salute;
    col=impression(col,slope+vec2(0.,.008+.0025*(b.w-.5)),c,honey,
        .28+.74*f.x,reflect,.63+.48*b.g);
    // Different depths, widths and ignition times prevent a row of dots.
    vec2 q=vec2((u+.248)*uAspect,p.y+.019+.007*sin(c.s));
    col+=wick(q,.0067,c.s,start,t);
    q=vec2((u-.054)*uAspect,p.y+.01);
    col+=wick(q,.0059,13.+c.s,next,t);
    if(c.full>.5){
      float gain=smoothstep(.403,.613,t)*(.72+.75*envelope(t-.613,.14,.32)+.29*take-.15*relay(.66,c));
      col+=wick(vec2((u-.328)*uAspect,p.y+.022),.0071,6.31+c.s,gain,t);
      col+=wick(vec2((u+.414)*uAspect,p.y-.022),.0049,8.77+c.s,smoothstep(.49,.698,t)*(.69+.36*relay(.54,c)),t);
      if(c.high>.5){
        col+=wick(vec2((u+.089)*uAspect,p.y+.066),.0053,3.74+c.s,smoothstep(.226,.41,t)*(.51+.3*reply+.3*relay(.24,c)),t);
        col+=wick(vec2((u-.227)*uAspect,p.y+.049),.0032,27.+c.s,smoothstep(.376,.535,t)*(.71+.31*relay(.39,c)),t);
      }
    }
    return col;
  }
  // Each bank has its own progression of fixed lights. Distances are
  // measured from the card's resting edges. Only illumination propagates.
  vec3 bank(vec2 p,Cast c,float root,float span,float joined,float reply){
    float t=c.t;
    float x=abs(p.x)/uAspect;
    if(x<=.064)return indigo;
    float side=sign(p.x);
    float k=c.s+side*3.67;
    float u=(p.y-root)/span;
    float y=u+.017*side;
    float along=.57+.81*y;
    float rise=smoothstep(-.1,.12,t-along);
    float passing=envelope(t-along-.06,.117,.23);
    float response=relay(.64+.72*y,c);
    float amount=rise*(.243+.142*c.high+.079*response)+.443*passing;
    vec2 st=vec2(p.x*10.,p.y*5.2-.367);
    vec4 a=billow(st+k,1.29);
    vec4 n=dTap(spin2(.43)*st*8.56+k+.91*a.wy);
    float ridges=.55*a.b+.23*a.g+.22*n.y;
    float dx=(x-.48+.041*sin(9.*u+k))*uAspect;
    float r=dx+.061*(a.x-.5)+.019*(n.w-.5);
    float sheet=dLobe(15.*r);
    float depth=.76+.22*sin(16.68*y+2.17*k)+.18*cos(23.*y+k);
    float layer=smoothstep(.29,.68,ridges)*depth;
    float glow=amount*c.full;
    float scatter=(.43+.68*layer)*sheet;
    vec3 col=indigo+dusk*(.14+.48*sheet+.23*a.x);
    col+=azure*.25*sheet*layer;
    col+=copper*glow*(.61*scatter+.54*layer);
    col+=amber*dLobe(44.*r)*.61*layer*glow;
    col+=honey*sheet*(joined*.12+.62*reply)*smoothstep(.15,.9,u);
    // The intervening mist receives the dawn once and settles.
    float wash=dLobe((r-.009)*34.)*(.25+.75*layer);
    col+=amber*wash*(.39*passing*c.full+.37*reply);
    if(c.full>.5&&x>.28){
      float count=3.+2.*c.high;
      float stepY=.687/count;
      float index=clamp(floor((y-.128)/stepY),0.,count-1.);
      float depthPhase=sin(index*2.31+k);
      float height=.128+(index+.5+.097*depthPhase)*stepY;
      // Recess the more distant lamps and give opposing ranks a small
      // offset. Each wick and its halo fit entirely inside its own cell.
      float turn=.5+.5*sin(3.93*index+2.19*k);
      float lane=max(.417+.037*turn+.008*side,.5-uCard.x*.57);
      vec2 offset=vec2((x-lane)*uAspect,(y-height)*span);
      float edge=dFall(.09,.399,abs(y-height)/stepY);
      float first=.56+.826*height+.014*side;
      float lit=smoothstep(first-.122,first+.024,t);
      float crest=envelope(t-first-.044,.091,.221);
      float answer=relay(.64+.79*height+.031*side,c);
      float power=lit*(.67+.25*turn+.33*answer+.15*reply)+1.03*crest;
      float radius=(.0053-.0023*height)*(.85+.28*turn+.076*depthPhase);
      col+=edge*wick(offset,radius,k+index*3.11,power,t);
      // A few distant lights answer each beacon inside its own veil.
      vec2 within=offset*vec2(42.,58.);
      float pocket=edge*dSpot(within);
      float cluster=smoothstep(.396,.702,.51*a.w+.49*n.r)*smoothstep(.31,.4,x);
      col+=copper*pocket*power*(.036+.231*ridges);
      col+=farFires(p*1.25,k+7.9,t,pocket*lit*1.49);
      col+=farFires(p,k,t,(glow*1.55+.37*rise)*cluster*sheet);
    }
    return mix(indigo,col,smoothstep(.064,.321,x));
  }

  // The rows are fixed in the stone. A relay enters on each flank and
  // climbs from the closest rank to the last one, just under the brazier.
  vec3 ranks(vec2 p,Cast c,float joined,float flare,float nearRank){
    float u=p.x/uAspect;
    float x=abs(u);
    float k=c.s+12.*nearRank;
    float edge=.54*x*x+.21*x;
    float ledge=-.054-.037*nearRank+(.137+.086*nearRank)*edge;
    float scale=.013+.013*nearRank+.008*edge;
    float y=p.y-ledge+.022*(.56-dTap(vec2(21.*p.x,k)).b);
    float d=y/scale;
    if(abs(d)>.69)return vec3(0.);
    float spacing=(.014+.014*nearRank);
    float z=p.x/spacing;
    float slot=floor(z+.5);
    float offset=z-slot;
    vec4 random=dTap(vec2(slot+77.73,k+3.));
    float distanceAlong=1.-clamp(2.*x,.0,1.);
    float first=1.133+.426*distanceAlong+.095*(1.-nearRank)+.042*random.a;
    float send=smoothstep(first-.052,first+.05,c.t);
    float response=envelope(c.t-first-.042,.071,.313)+.35*relay(1.18+.32*distanceAlong,c);
    float beat=.81+.13*sin(2.37*c.t+11.*random.b)+.06*sin(4.71*c.t+8.*random.r);
    float heat=(.63+1.32*response+.59*flare+.17*joined)*beat*(.46+.81*random.w);
    float wind=.022*sin(14.*random.y+c.t*1.49);
    vec2 q=vec2(offset+.151*(random.x-.5)-max(d,.0)*(.08+wind),d-.135*(random.y-.5));
    float sw=.045+.033*random.w;
    float aa=pixel/spacing*.55;
    float width=sqrt(sw*sw+aa*aa);
    float fine=dLobe((q.x/width)*(1.+1.5*max(.0,q.y)))*dLobe((q.y-.047)*(5.2+1.43*random.b))*sw/width;
    float base=dSpot(q*vec2(5.1,21.)+vec2(.0,.7));
    float fringe=dSpot(q*vec2(3.4,3.2))*dFall(.31,.5,abs(offset));
    float zone=smoothstep(.109-.075*nearRank,.17-.067*nearRank,x);
    float visibility=mix(.29+.46*random.g,.71+.36*random.b,nearRank);
    float level=visibility*send*heat*zone*dFall(.44,.68,abs(d));
    vec3 shine=heart*fine*4.1+amber*base*.82+copper*fringe*1.08;
    // Light on the stone is continuous across sockets. Individual lamps
    // have finite support, so their gain can never draw a cell boundary.
    float wash=smoothstep(-.079,.071,c.t-1.145-.426*distanceAlong-.095*(1.-nearRank));
    vec3 diffuse=honey*(.075+.076*nearRank)*wash*zone*dLobe(4.8*d)*(.69+flare+.19*joined);
    shine+=honey*(.13+.19*nearRank)*dLobe(4.8*d);
    // Break up the near glow with a low bank of shadow below the wick.
    float ledgeShadow=.57+.43*smoothstep(-.19,.03,d+.27*(random.b-.5));
    return diffuse+shine*level*ledgeShadow*dFall(.153,.5,abs(offset));
  }

  // A fluted bronze dish on a narrow neck, seen just above its rim.
  // Light catches the turned lip in two places, with a dark band below.
  vec3 vessel(vec3 bg,vec2 p,Cast c,float heat,float beat){
    if(abs(p.x)>.064||p.y>-.003||p.y<-.108)return bg;
    vec2 q=vec2(p.x,p.y+.024);
    float u=q.x/.039;
    float a=abs(u);
    float h=-q.y;
    float crest=sqrt(max(.0001,1.-u*u));
    float y=h-.0054*crest;
    float power=.21+.56*heat+.22*beat;
    float aa=max(.0008,pixel);
    float rim=dFall(-aa,aa,a*.039-.039);
    float dish=rim*smoothstep(-aa,aa,y)*dFall(-aa,aa,y+.018*u*u-.022);
    float x=abs(q.x);
    float foot=.012+.0018*dLobe(340.*(y-.026))+.43*max(.0,y-.037);
    float support=dFall(-aa,aa,x-foot)*smoothstep(.014,.021,y);
    float v=q.x/foot;
    vec4 n=dTap(vec2(p.x*152.,p.y*247.)+c.s);
    float sheen=dLobe((a-.67)*8.)+.49*dLobe(11.*(u+.36));
    float rib=.5+.5*cos(29.*(u+.38*u*u*u));
    float grit=.56+.44*n.y;
    float under=dLobe((y-.005)*182.);
    float recess=dLobe((y-.014)*134.);
    vec3 metal=indigo*.69+dusk*(.26+.25*n.b);
    metal+=mix(copper,amber,sheen*.53)*power*grit*(.63*under+.04+.31*sheen+.17*rib*rib);
    metal*=1.-.77*recess;
    metal+=amber*power*edgeLight(y-.001,.00091)*(.55+.42*sheen);
    metal+=honey*power*edgeLight(y-.006,.00083)*(.17+.72*sheen);
    metal+=honey*power*edgeLight(y-.021+.018*u*u,.0007)*(.34+.48*sheen);
    vec3 neck=indigo*.51+power*grit*(copper*(.11+.14*abs(v))+
      honey*(.51*dLobe(11.*(abs(v)-.83))+.12*dLobe(13.*v)+.3*dLobe(380.*(y-.027))));
    float inside=rim*dFall(-aa,aa,y)*smoothstep(-aa,aa,h+.0054*crest);
    bg=mix(bg,copper*power*1.36+amber*edgeLight(h+.005*crest,.00117)*power,inside);
    bg=mix(bg,neck,support*dFall(.056,.068,h));
    float plinth=q.y+.063+.003*crest;
    float slice=dFall(.037,.041,x);
    float base=smoothstep(-.01,-.004,plinth)*dFall(-aa,aa,plinth)*slice;
    bg=mix(bg,indigo*.78+honey*power*(.07+.14*sheen),base);
    bg+=slice*power*(.3+.4*grit)*amber*(edgeLight(plinth,.00094)+.36*edgeLight(plinth+.0045,.00062));
    bg+=slice*power*copper*dLobe(143.*plinth)*.17;
    return mix(bg,metal,dish);
  }

  // A single flame fixed to a dark lip. The foot holds while the hotter
  // interior rises inside the copper envelope. Light also hits the rim.
  vec3 beacon(vec2 p,Cast c,float settle,float flare,float answer){
    float heat=settle*(.81+.19*answer);
    float kindled=heat+.47*flare;
    vec2 q=vec2(p.x,p.y+.023);
    float lift=.013+.054*heat+.016*flare+.003*sin(c.t*2.1+c.s);
    vec2 v=vec2(q.x/(.021+.007*flare),q.y/lift);
    float h=max(.0,v.y);
    vec2 plume=vec2(1.86*v.x,2.91*v.y-1.32*c.t);
    vec4 a=dTap(plume+c.s);
    vec4 b=dTap(2.41*plume+.61*a.xy+vec2(c.s,-.39*c.t));
    vec4 f=dTap(6.2*plume+.84*b.xy+vec2(.0,-.72*c.t));
    float curl=a.x*.51+.31*b.x+.18*f.y-.5;
    float sway=h*(.28*sin(c.t*1.27+c.s)+.47*curl)+.08*curl;
    float flame=abs(v.x-sway)+h*(.99-.67*curl)-.99+.89*curl;
    float weave=h*dLobe(.7*h);
    flame+=weave*.19*sin(15.*v.x+3.1*h-2.1*c.t+2.*a.b);
    float base=smoothstep(-.08,.061,v.y);
    float body=dFall(-.42,.07,flame)*base;
    float filament=dLobe(11.*(flame+.16-1.3*curl))*base*dFall(.28,1.12,h);
    float white=dSpot(vec2((v.x-.39*sway+.41*curl)*3.96,(v.y-.23)*2.98))*base;
    float foot=dSpot(q*vec2(33.,269.));
    float bounce=.087+.29*heat+.54*flare;
    vec3 col=copper*foot*(bounce+.35*answer);
    float threads=dLobe(9.*(abs(v.x-.16*sway)+.54*h-.55+.39*curl))*
                  base*dFall(.23,1.1,h)*smoothstep(.17,.69,b.g);
    col+=mix(copper,honey,f.b)*threads*kindled*1.68;
    col+=kindled*(body*mix(copper,amber,.28+.54*b.a)*2.01+heart*white*4.37+honey*.69*filament);
    col+=honey*dSpot(q*vec2(20.,29.)-vec2(.0,.48))*kindled*(.18+.09*b.b);
    col+=amber*(.21*kindled+.65*flare)*dSpot(q*vec2(10.,189.));
    col+=honey*dSpot(vec2(51.*p.x,157.*q.y))*heat*.61;
    return col;
  }

  vec3 vigil(vec2 p,Cast c,float joined,float flare){
    float t=c.t;
    float x=abs(p.x)/uAspect;
    float k=c.s;
    vec2 uv=vec2(p.x,p.y-.109*x*x);
    vec4 a=billow(uv*vec2(6.,12.)+k,1.53);
    vec4 b=dTap(uv*vec2(31.,81.)+1.32*a.xy+k);
    vec4 f=dTap(uv*vec2(98.,236.)+.93*b.zy+k);
    float grain=.54*a.w+.32*b.r+.14*f.g;
    float first=1.155+.446*(1.-2.*x);
    float on=c.full*smoothstep(first-.142,first+.063,t);
    float surge=c.full*envelope(t-first-.033,.091,.32);
    float echo=relay(1.58-.71*x,c);
    float glow=.51*on+.42*surge+.18*echo+.27*flare;
    float axis=dLobe(6.3*x);
    float heat=joined*(.83+.17*relay(1.68,c));
    float spill=.42*heat+.64*flare;
    float air=dLobe((p.y+.012)*17.);
    float gold=glow*dLobe((uv.y+.04)*25.);
    vec3 col=indigo*.65+dusk*(.22+.37*grain+.49*air);
    float vapor=smoothstep(.26,.72,a.x*.61+b.x*.28+.11*f.y);
    col+=mix(azure,honey,axis*heat)*vapor*(.09+.32*spill)*dLobe((uv.y-.032)*24.);
    col+=amber*glow*dLobe(36.*(p.y-.022-.19*x*x))*vapor*.26;
    col+=azure*.149*grain*air;
    col+=honey*axis*(.28+.47*grain)*spill*air;
    if(c.high>.5){
      // Corrugated light in the haze above the flame, never a moving sun.
      float coeff=.061+.32*max(.0,p.y);
      float dir=p.x/coeff;
      vec4 gate=dTap(vec2(dir*11.+.861,k));
      float rays=dLobe(2.36*dir)*(.07+.53*gate.g*gate.g+.12*gate.b);
      col+=amber*spill*rays*.83*smoothstep(-.012,.039,p.y);
      col+=copper*(.23+.56*grain)*spill*dLobe(7.6*x);
    }
    // Receding tiers of torchlight, separated by bands of unlit masonry.
    float distant=uv.y+.017-.14*x*x-.014*(a.b-.5)-.004*(f.y-.5);
    float shelf=dFall(-.007,.008,distant);
    float lamp=gold*(.38+1.46*smoothstep(.33,.66,grain));
    vec3 far=indigo+dusk*.42*grain+mix(copper,honey,b.x)*(.46*lamp+.21*air*axis*spill);
    far+=amber*edgeLight(distant,.00087)*glow*(.29+.79*grain);
    if(c.full>.5){
      far+=farFires(p*1.74,k,t,lamp*2.1);
      far+=farFires(uv*2.69,k+7.,t,1.89*glow*air);
    }
    col=mix(col,far,shelf);
    float stepLine=uv.y+.049-.042*x-.003*(b.r-.5);
    float shade=dFall(-.0017,.0012,stepLine);
    col=mix(col,indigo*.61+dusk*.33*grain,shade*.86);
    col+=copper*(lamp*.46+.22*glow)*dLobe(stepLine*57.);
    float nearLine=uv.y+.084-.061*x-.003*(b.z-.5);
    col=mix(col,indigo*.47+dusk*.41*grain,dFall(-.002,.002,nearLine)*.92);
    col+=mix(honey,copper,.57)*dLobe(nearLine*82.)*(.21+.57*grain)*glow;
    if(c.full>.5){
      col+=ranks(p,c,joined,flare,.0);
      col+=ranks(p,c,joined,flare,1.);
    }
    if(c.high>.5){
      col=vessel(col,p,c,joined,flare);
      col+=honey*spill*dLobe(6.*p.x)*dLobe(63.*(p.y+.098))*grain;
      // The bowl stays anchored. Light reaches farther into the cloud
      // on the last relay, then just grazes the edge of the bronze.
      float lift=relay(1.61,c);
      float lit=joined*(.16+.53*lift+.67*flare);
      float spread=.038+.61*max(.0,p.y);
      col+=honey*lit*dLobe(p.x/spread)*smoothstep(-.013,.072,p.y)*(.13+.31*a.g);
      col+=beacon(p,c,joined,flare,lift);
    }
    return col;
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    pixel=max(.0001,fwidth(uv.y));
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float y=p.y;
    float root=ground()+.008;
    float room=clamp((1.-uCard.w)*5.,.416,1.18);
    float crest=1.-room*.103;
    float span=crest-root;
    float joined=c.high*smoothstep(1.535,1.79,t);
    float flare=c.high*envelope(t-1.803,.109,.62);
    float reply=c.high*envelope(t-1.824-.52*(crest-y),.22,.73);
    vec3 col=indigo;
    if(y<root+.167)
      col=foothills(vec2(p.x,y-root),c,joined,reply);
    if(y>root+.036&&y<crest-.042*room){
      vec3 sides=bank(p,c,root,span,joined,reply);
      col=mix(col,sides,smoothstep(root+.036,root+.166,y));
    }
    if(y>crest-.154*room){
      vec3 sky=vigil(vec2(p.x,(y-crest)/room),c,joined,flare);
      col=mix(col,sky,smoothstep(crest-.154*room,crest-.081*room,y));
    }
    vec2 dust=vec2(p.x+.002*sin(c.s+t*.28+8.*y),y-.002*t);
    float light=smoothstep(.033,.83,t)*(.04+.17*c.full+.24*reply)*dFall(crest-.076,crest+.01,y);
    col+=amber*motes(dust*27.+c.s,1.43,.827,t)*light;
    float bankRun=sat((y-root)/span);
    float request=relay(.64+.78*bankRun,c);
    float flank=dTap(vec2(17.*p.x,y*53.)+c.s).r;
    col=strike(col,p,c,honey,.66,flank,.65*request+.91*reply);
    return col*(.16+.84*smoothstep(.059,.164,y))*(.69+.31*c.full);
  }
`;export{y as order,t as stations};
