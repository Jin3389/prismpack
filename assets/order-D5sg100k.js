import{f as e}from"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const c=e+`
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

  // Openings in the haze carry clusters of smaller, more distant lights.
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
    float along=.57+.95*y;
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
      float lane=.417+.037*turn+.008*side;
      vec2 offset=vec2((x-lane)*uAspect,(y-height)*span);
      float edge=dFall(.09,.399,abs(y-height)/stepY);
      float first=.56+.942*height+.014*side;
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

  // A backlit cloud shelf. The centre is kept in shade until the last
  // front reaches it. Slant, relief and scattering all sample the same rim.
  vec3 daybreak(vec2 p,Cast c,float joined,float flare){
    float t=c.t;
    float x=abs(p.x)/uAspect;
    float k=c.s;
    float slope=.206*x*x+.012*x;
    float drift=.017;
    float inward=smoothstep(1.155,1.535,t);

    float meet=x-.47+.516*inward;
    float progress=smoothstep(-.13,.087,meet)*smoothstep(1.086,1.338,t);
    float glow=progress*max(c.high,smoothstep(.035,.319,x)*c.full);
    float axis=dLobe(4.7*x);
    float wave=.16*relay(1.47-.35*x,c)*smoothstep(.125,.417,x);
    float source=.39*glow+.27*joined+.81*flare+.37*wave*glow;
    // Keep both the occulting cloud and the light source fixed at the
    // settled height, including the very first frame.
    vec2 q=vec2(p.x,p.y-slope*.63+.029-.034*c.high);
    vec2 st=vec2(q.x*7.1+drift,q.y*13.6+drift);
    vec4 a=billow(st+k,1.23);
    vec4 b=dTap(spin2(-.44)*st*6.2+1.41*a.xy+k);
    vec4 f=dTap(spin2(.82)*st*16.7+1.05*b.yz+k);
    float detail=.73*a.g+.173*b.r+.097*f.b;
    float ridge=.071*(a.x-.5)+.023*(b.z-.5)+.006*(f.x-.5);
    float line=q.y+.46*ridge+.014;
    float h=p.y+.008;
    float mask=dLobe(6.8*h);
    float space=.19+.81*axis;
    float distanceToLight=length(vec2(p.x*.62,h));
    vec3 col=indigo+dusk*(.51+.51*mask+.33*a.y);
    col+=azure*mask*(.16+.3*detail);
    // Reduce only the T4 sky fill. The first point of light keeps its own peak.
    col+=mix(copper,amber,space)*source*dLobe(h*13.)*(.22+.59*space)*(1.-.33*c.high);
    col+=honey*glow*(.32+.44*wave)*(1.-.28*c.high)*dLobe(28.*line);
    if(c.high>.5){
      // Light fans out from the same opening that the gold rim reveals.
      // No disc and no detached light shafts.
      float path=abs(h)+.017;
      float dir=p.x/path;
      vec4 gate=dTap(vec2(dir*3.77+.434,k+.1364));
      vec4 fine=dTap(vec2(dir*17.5+.713,9.+k+.236));
      float fan=.58*gate.r+.23*gate.y+.19*fine.z;
      fan=max(.0,fan-.115*(1.-fan));
      float rays=(.019+1.48*fan*fan*fan)*dLobe(8.2*distanceToLight)*dLobe(.35*dir)*smoothstep(.001,.018,h);
      col+=mix(honey,heart,.43)*rays*(1.13*joined+1.21*flare);
      col+=amber*dLobe(distanceToLight*29.)*(.83*joined+1.21*flare);
      col+=heart*dSpot(vec2(13.6*p.x,h*172.))*(.62*joined+1.89*flare);
    }
    // A darker bank crossing in front gives the light an actual occluder.
    float edge=dFall(-.004,.001,line);
    float relief=smoothstep(.315,.62,detail);
    float under=dLobe(line*25.);
    vec3 cloud=indigo+dusk*(.11+.73*detail);
    cloud+=mix(copper,amber,relief)*source*under*(.17+.67*relief);
    col=mix(col,cloud,edge);
    float scatter=.37+.63*relief;
    col+=amber*edgeLight(line,.00135)*source*scatter;
    col+=honey*under*(.089+.28*relief)*source;
    float arc=mix(line-.004,h-.019+.23*x*x,c.high);
    float lip=edgeLight(arc+.16*ridge,.00106);
    float glowRim=dLobe(arc*52.);
    col+=amber*(.61*lip+.27*glowRim)*glow*dFall(.13,.34,x);
    // A single point of first light emerges through the cloud bank.
    float breakLight=joined*(.86+.176*wave)+1.34*flare;
    vec2 slit=vec2(p.x,h+.002);
    col+=breakLight*(heart*1.62*dSpot(slit*vec2(58.,86.))+
             amber*.65*dSpot(slit*vec2(29.,38.))+
             heart*1.09*dSpot(slit*vec2(12.,372.)));
    float lower=p.y+.065-.13*x*x+.086*(a.w-.5)+.014*(b.b-.5);
    float bank=dFall(-.023,.013,lower);
    vec3 nearCloud=indigo+.72*dusk*detail;
    nearCloud+=mix(copper,honey,detail)*source*dLobe(lower*16.)*(.13+.31*relief);
    col=mix(col,nearCloud,bank);
    col+=honey*dLobe(lower*112.)*source*(.14+.39*relief);
    float support=(1.-smoothstep(-.029,-.002,h))*dFall(.093,.23,abs(h));
    float beam=p.x/(.027+abs(h));
    float bands=dTap(vec2(beam*6.43+.744,k)).y;
    col+=amber*.27*breakLight*support*bands*bands*dLobe(1.14*beam);
    return col;
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    pixel=max(.0001,fwidth(uv.y));
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float y=p.y;
    float root=ground()+.008;
    float crest=headroom()-.002;
    float span=crest-root;
    float joined=c.high*smoothstep(1.393,1.59,t);
    float flare=c.high*envelope(t-1.594,.137,.73);
    float reply=c.high*envelope(t-1.66-.41*(crest-y),.22,.73);
    vec3 col=indigo;
    if(y<root+.167)
      col=foothills(vec2(p.x,y-root),c,joined,reply);
    if(y>root+.036&&y<crest-.042){
      vec3 sides=bank(p,c,root,span,joined,reply);
      col=mix(col,sides,smoothstep(root+.036,root+.166,y));
    }
    if(y>crest-.154){
      vec3 sky=daybreak(vec2(p.x,y-crest),c,joined,flare);
      col=mix(col,sky,smoothstep(crest-.154,crest-.043,y));
    }
    vec2 dust=vec2(p.x+.002*sin(c.s+t*.28+8.*y),y-.002*t);
    float light=smoothstep(.033,.83,t)*(.08+.23*c.full+.36*reply)*dFall(crest-.076,crest+.01,y);
    col+=amber*motes(dust*27.+c.s,1.43,.827,t)*light;
    return col*(.16+.84*smoothstep(.059,.164,y))*(.69+.31*c.full);
  }
`;export{c as order};
