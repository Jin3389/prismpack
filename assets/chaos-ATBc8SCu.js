import{f as e}from"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const i=e+`
  const vec3 midnight=vec3(.015,.008,.047);
  const vec3 royal=vec3(.284,.081,.735);
  const vec3 wine=vec3(.487,.067,.337);
  const vec3 iris=vec3(.687,.327,1.156);
  const vec3 cobalt=vec3(.144,.359,.912);
  const vec3 silk=vec3(.892,.717,1.163);
  const vec3 orchid=vec3(1.069,.253,.634);
  const vec3 heart=vec3(1.037,.918,.815);

  // The moving core and the longer, cooler wake sample the same local
  // path. Fine highlights stay on that path as it bends around the card.
  vec3 comet(vec2 v,vec2 delta,float t,float k,float scale,float full){
    vec2 z=v/scale;
    float back=-z.x;
    float loose=smoothstep(.006,.157,back);
    float tail=dFall(.18,.325,back);
    float fan=smoothstep(-.034,.022,back);
    float width=.004+.009*loose+.004*dLobe(back*16.);
    vec2 loc=vec2(back*16.,z.y*52.);
    vec4 a=dTap(spin2(.32)*loc+vec2(k,2.3*t));
    vec4 b=dTap(spin2(-.44)*loc*3.62+.96*a.xy+k);
    vec4 c=dTap(spin2(.58)*loc*8.8+1.38*b.zy+k);
    float grain=.61*a.x+.26*b.z+.13*c.y;
    float roll=sin(38.*back-.46*t+k);
    float warp=.031*(grain-.5)+.006*(b.y-.5)+.0018*(c.x-.5);
    float h=z.y+warp*(.38+.84*loose)+.022*loose*roll;
    vec2 r=delta/scale;
    float core=dSpot(r*135.);
    float near=dSpot(vec2(z.x*23.,z.y*37.));
    float tissue=dLobe(h/width);
    float firm=dLobe(63.*z.y)*(.4+.6*grain);
    float fade=fan*tail;
    float strand=dLobe((h+.013*roll+.006*a.y)*256.);
    float fold=dLobe((h-.021*sin(27.*back+.24*t+k)-.005*b.w)*177.);
    float drag=dLobe(30.*h)*(.23+.86*grain);
    vec3 col=royal*(near*.39+drag*fade*.54);
    col+=iris*tissue*fade*(.16+.59*grain);
    col+=silk*strand*fade*(.24+.63*c.w)*dFall(.06,.209,back);
    col+=orchid*fold*fade*(.33+.92*grain);
    col+=silk*(near*.16+firm*.096*fade)+heart*core*7.9;
    float shaft=z.y-.002*sin(61.*back+.35*k);
    col+=heart*(.79+.56*grain)*dLobe(shaft*338.)*fade*dFall(.014,.184,back);
    float looseEnd=smoothstep(.003,.146,back);
    float scallop=looseEnd*(.007+.022*sin(37.*back+.7*t+k));
    float pressure=dLobe((z.y+scallop+.0021*(c.y-.5))*314.);
    col+=mix(iris,silk,grain)*pressure*fade*(.166+.712*a.z);
    col+=silk*glint(r,.0108)*4.96;
    col+=heart*dSpot(vec2(r.x*49.,r.y*509.))*.57;
    col+=heart*glint(r+vec2(.034,.002),.0042)*1.36;
    // Narrow filament at the leading edge and one darker trailing curl.
    float bow=r.x-.012+18.*r.y*r.y;
    float cap=dSpot(vec2(bow*414.,r.y*86.));
    col+=mix(orchid,heart,.72)*cap*.81;
    float plume=dLobe((h+.038*loose+.67*warp)*71.);
    col+=cobalt*plume*fade*full*(.08+.49*b.x);
    col+=silk*full*fade*dLobe(19.*z.y)*motes(z.yx*32.+k,2.4,.53,t);
    return col;
  }

  // Separate stellar material on either side of the fold. A star's
  // position depends on the bend of the sky, never on its brightness.
  vec3 depth(vec2 q,float t,float k,float full){
    vec2 gas=spin2(.61)*q*vec2(4.7,9.2);
    vec4 a=dTap(gas+k+.016*t);
    vec4 b=dTap(spin2(.52)*gas*3.42+1.15*a.zy+k);
    vec4 f=dTap(spin2(-.37)*gas*11.2+1.31*b.zw+k);
    float d=.52*a.x+.29*b.w+.19*f.z;
    float haze=smoothstep(.139,.93,d);
    float glow=.12+.88*haze*haze;
    vec3 col=midnight+mix(royal,wine,.73*a.y)*glow*.33;
    vec2 drift=spin2(-.17)*q+vec2(k-.0013*t,.0024*t);
    col+=silk*motes(drift*36.,1.24,.78,t*.57)*(.12+.48*full);
    col+=iris*dDust(q,77.,.43*t,.059)*(.17+.29*full);
    return col;
  }

  // Near bank of the fold. Moving strands cross it at grazing incidence.
  // Retain the dark lip: the stream needs a real occluder to go behind.
  vec3 glassBank(vec3 col,vec2 q,float edge,float open,
                 float flash,float echo,Cast c){
    float k=c.s;
    float t=c.t;
    float along=q.y;
    float len=abs(along);
    float w=.042+.034*c.full+.041*c.high;
    float window=dFall(.35*w,w*1.37,len);
    float rim=window*min(1.04,open)*(.74+.28*dLobe(14.*along));
    if(rim<.0005||abs(edge)>.16)return col;
    vec2 domain=vec2(along*17.+k+.027*t,edge*39.);
    vec4 a=dTap(domain);
    vec4 b=dTap(spin2(.48)*domain*3.7+a.yz);
    vec4 f=dTap(spin2(-.39)*domain*9.3+b.zy);
    float detail=.59*a.w+.29*b.y+.12*f.z;
    float ledge=.0048+.007*a.y+.006*c.high;
    float inner=dLobe((edge+.007)/ledge);
    float outer=dLobe((edge-.006)/(.022+.014*c.high));
    float shadow=dLobe((edge+.008)*85.);
    float hot=dLobe(16.*along)*flash;
    float face=smoothstep(.31,.76,detail+.12*cos(38.*along-.83*t+k));
    float fine=.0033*(f.x-.5)+.008*(b.z-.5);
    float cut=edgeLight(edge,.00105);
    float secondary=edgeLight(edge-.011*a.x+fine,.00084);
    float fringe=edgeLight(edge+.011+.009*b.w+.72*fine,.0015);
    // A glancing view through the compressed lip. Its width expands
    // as the wave passes. Far stars have a displaced, fainter image.
    float gape=.013+.011*flash+.007*sin(4.*q.y+.67*t+k);
    // Thickness follows the fold along its length. Its back face must
    // stay single-valued even when high frequency sparkles cross it.
    vec4 section=dTap(vec2(27.*along+k,.14*t));
    float thickness=.005+.005*c.full+c.high*gape*(.35+.75*section.y)*window;
    float chroma=smoothstep(-.144,.182,along);
    vec2 vein=vec2(19.*along,107.*edge)+vec2(-.78*t,k);
    vec4 stray=dTap(spin2(.58)*vein+a.zy);
    float frost=dLobe((edge-.033*stray.x+.009)*137.);
    float chrome=(.41*face+.36*stray.z)*frost;
    float insideEdge=edge+thickness;
    float aa=1.37*pixel;
    float hollow=dFall(-aa,aa,edge)*smoothstep(-aa,aa,insideEdge);
    float inset=dLobe(insideEdge*113.);
    vec2 other=vec2(along-.015-.1*edge,edge-.59*along);
    vec4 mist=dTap(spin2(.41)*other*21.+vec2(k,.14*t));
    float stars=motes(spin2(.63)*other*55.+k,1.25,.66,t);
    vec3 hidden=midnight+royal*.18*mist.x+silk*stars*.71;
    hidden+=mix(cobalt,orchid,.31+.23*mist.b)*inset*.32;
    hidden+=mix(orchid,cobalt,chroma)*(.06+.4*chrome+.18*b.y);
    col=mix(col,hidden,hollow*rim);
    col*=1.-.77*rim*shadow;
    vec3 iridescence=mix(orchid,cobalt,smoothstep(-.071,.042,along));
    vec3 tint=mix(iridescence,silk,.13+.71*face);
    col+=rim*(iridescence*(.08+.29*detail)*outer+royal*.19*inner);
    float accent=.42+1.11*face+.67*hot+.56*echo;
    col+=rim*accent*(tint*(cut*(.45+.91*f.g)+.39*secondary)+.36*iris*fringe);
    float rimSlip=edgeLight(insideEdge,.00138);
    vec3 insetTint=mix(cobalt,heart,.17+.53*mist.z*mist.z);
    col+=rim*c.high*(insetTint*(rimSlip*(.28+.79*f.r)+.13*inset)+
                     iris*.52*edgeLight(edge-.0031,.00157));
    col+=rim*iris*(.071+.29*hot)*edgeLight(edge,.0086);
    col+=rim*chrome*mix(iris,silk,detail)*.77;
    float etch=abs(along)-(.022+.095*flash);
    col+=rim*silk*edgeLight(insideEdge,.0022)*dLobe(112.*etch)*.96;
    col+=rim*(.93*hot+.36*echo)*silk*dSpot(vec2(31.*along,139.*edge));
    col+=rim*face*heart*glint(vec2(edge,along-.027),.0047);
    return col;
  }

  // The mouth tilts with height. The trajectory is continuous *inside*
  // the cross section too, even when the star vanishes under its rim.
  float throat(float h){
    return .43*h+.023*sin(25.*h);
  }
  // A traveller leaves the crease on a different tangent, curls towards
  // the exposed shoulder, and dissolves into a wave before the turn.
  float corner(float z,float width){
    float r=z/max(.01,width);
    float p=r*r; p*=p;
    return z*inversesqrt(sqrt(sqrt(1.+p*p)));
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    pixel=max(.0001,fwidth(uv.y));
    float t=c.t;
    float k=c.s;
    float mirror=mix(-1.,1.,step(.5,uSeed));
    float x=(uv.x-.5)*uAspect*mirror;
    float gate=uAspect*(-.033+.047*sin(k));
    float a=t-.78;
    float crossing=.106+.045*c.full+.054*c.high;
    float peak=envelope(a-.5*crossing,.149,.387);
    float arrival=envelope(a,.16,.193);
    float leave=envelope(a-crossing,.073,.271);
    float echo=c.rest*envelope(c.cycle,.67,1.06);
    float fold=smoothstep(.489,.813,t);
    float cut=.021+.027*c.full+.026*c.high;
    // Keep the crossing above the card even where the short-phone
    // camera comes closer. Only the overhang is foreshortened.
    float room=clamp(5.*(1.-uCard.w),.694,1.);
    float mark=1.-min(.105*room,.55*(1.-uCard.w));
    vec2 q=vec2(x-gate,(uv.y-mark)/mix(1.,room,smoothstep(.55,.847,uv.y)));
    // Centre the wake in the usable margin, including on short phones.
    float width=(.5-clamp(.46*uCard.x,.028,.071))*uAspect-gate;
    float y=q.y+.5*cut;
    float edge=q.x-throat(q.y);
    vec4 seam=dTap(vec2(q.y*34.+k,.113*t));
    edge+=(.015*(seam.x-.5)+.006*(dTap(vec2(q.y*95.+k,.091*t)).w-.5))
           *smoothstep(.0,.049,abs(q.y)-.5*cut);
    float pinch=dLobe(edge*34.)*dLobe(10.*q.y);
    float slip=dLobe(edge*12.)*dLobe(7.*q.y);
    float local=smoothstep(.393,.752,t)*dLobe((y+.03)*13.);
    float strength=(.35+.29*c.full+.15*c.high)*max(.55*local,fold)
                     +.51*peak+.144*echo;
    float lens=slip*(.053*strength+.058*peak);
    vec2 sky=vec2(x,uv.y)+lens*vec2(-.63,smoothstep(-.006,.006,edge)-.5);
    // Both branches meet the *same* lip. The exiting knot cannot light up
    // before the incoming knot meets it.
    float tx=throat(.5*cut);
    float ex=q.x-tx;
    float ey=y-cut;
    float span=width-tx;
    float heel=mark+.5*cut-ground()+.058;
    float side=smoothstep(.34,.57,uv.y);
    // One monotonically increasing path coordinate. The coordinate
    // frame turns from overhead to side, then unwinds below the card.
    float arc=mix(2.*span-ex,ex,side)-ey;
    float bottom=arc-(span+heel);
    float rolled=.5*(bottom+sqrt(.012+bottom*bottom));
    float thickness=.005+.005*c.full+.013*c.high;
    float d0=q.x+tx+thickness;
    float s0=d0-y;
    float aim=.784+.032*cos(k);
    float d1=d0-aim*s0;
    float d2=ex-mix(span-rolled,corner(.926*arc,span),side);
    float pathGate=dFall(.07,.195,abs(q.y));
    float outSide=max(step(.0,edge),step(.195,abs(q.y)));
    float path=mix(s0,arc,outSide);
    float d=mix(d1,d2,outSide);
    float after=max(.0,a-crossing);
    // Accelerate out of the fold, then coast. The head stays readable
    // for the length of the exposed side before it fans out at the foot.
    float reach=.278*after+.95*after*after/(1.+1.33*after);
    float travel=max(.15,uAspect*.44)*a;
    float pos=mix(travel,reach,outSide);
    float dist=path-pos;
    float spark=smoothstep(.007,.132,t)*dFall(.084+.09*c.full,.177+.145*c.full,reach);
    float head=smoothstep(.0,.188,t)*mix(1.,smoothstep(-.031,.013,a-crossing),outSide);
    float under=dFall(.07,.44,abs(uv.y-ground()));
    // T2 dies at the opening, T3 sustains the upper shoulder. Only
    // T4 carries enough momentum to catch the far bank.
    float range=mix(.176+.552*c.full,heel+.354+span*1.66,c.high);
    float track=dFall(.67*range,range,path);
    float arrivalPath=pos-path-.047*sin(26.*d-7.*path+k)*under;
    float pass=smoothstep(-.034-.132*under,.038+.086*under,arrivalPath);
    float front=pass*dFall(.016,.156+.142*under,arrivalPath);
    float fracture=smoothstep(.093,.392,path);
    float pulse=(.094+.251*c.full+.160*c.high)*pass+(.22+.16*c.full+.59*fracture)*front;
    // A slow pressure variation travels through the remaining mist.
    // No looping star, duplicated gate or second source below the card.
    float echoTravel=c.rest*envelope(c.cycle-.57*clamp(path,-.66,1.61),.58,.91);
    float modulation=.72+.28*sin(1.64*t+k+path*1.38);
    float modulate=1.+.33*under-.11*(1.-under)*c.rest;
    float wake=(pulse+.265*echoTravel*modulation)*modulate*head*track;
    vec2 drag=vec2(d*.23,-.012*front)*dLobe(13.*d)*pass;
    sky+=drag*head*track;
    vec3 col=depth(sky,t,k,c.full);
    float lid=mix(dFall(-thickness-.002,-thickness+.002,edge)*pathGate,
                      mix(1.,smoothstep(.0,.003,edge),pathGate),outSide);
    if(abs(d)<.176 && wake>.0001 && lid>.0001){
      float flow=path-.061*t;
      vec2 coords=vec2(flow*7.3,d*26.);
      vec4 swathe=billow(coords+k,.41*t);
      vec4 fine=dTap(spin2(.65)*coords*9.7+swathe.xw*1.3);
      float grain=.55*swathe.z+.28*swathe.g+.17*fine.r;
      float flare=.019*leave+.053*under;
      float rise=.013*sin(27.*flow+k);
      float flank=smoothstep(.055,.19,-ey)*smoothstep(.012,.145,uv.y-ground());
      float constrain=mix(1.,.33,flank);
      float sheet=d+constrain*(.092*(swathe.x-.5)+.016*(fine.y-.5)+rise);
      float lilt=.010*sin(19.*flow-5.*d+k);
      float pulseCore=sheet+.013*swathe.x-.007;
      float run=d+constrain*(.029+flare+.078*(swathe.y-.5)-rise);
      float ridge=dLobe(sheet*67.);
      float tide=dLobe(run*81.);
      float light=wake*(.27+.86*grain)*dFall(.114,.176,abs(d));
      light*=1.-.32*dLobe(28.*d)*dFall(.12,.21,abs(dist));
      float sheen=.17+.84*smoothstep(.31,.77,grain);
      float extra=dLobe((sheet-.009*(fine.g-.36))*241.);
      vec3 tint=mix(royal,orchid,swathe.w*.59);
      vec3 lift=tint*ridge*(.19+.43*sheen)+silk*.27*sheen*extra;
      lift+=cobalt*(.83*tide+.39*dLobe(run*31.))*c.high;
      lift+=mix(royal,wine,swathe.w)*dLobe(sheet*18.)*(.43+grain);
      lift+=iris*.21*dLobe(11.*d)*sheen;
      lift+=mix(orchid,cobalt,swathe.y)*c.high*front*dLobe((d+rise)*25.)*1.21;
      lift+=mix(silk,orchid,swathe.x)*(.26+.92*front)*dLobe(pulseCore*287.);
      lift+=c.high*silk*(.56+front+.56*echoTravel)*dLobe((d+lilt)*22.)
              *motes(vec2(flow*47.,(d+lilt)*85.)+k,1.37,.57,t);
      float runout=c.high*front*dLobe(9.*d);
      vec2 grainPath=vec2(71.*(path-.37*t),34.*d);
      lift+=silk*runout*.89*motes(grainPath,1.29,.41,t);
      float starlight=front*.68+.43*echoTravel;
      float needle=smoothstep(.49,.83,grain)*dLobe(118.*run);
      lift+=silk*needle*starlight*c.full;
      // A single focus carried by the bent sheet connects the two
      // visible corners. No detached satellite and no moving the print.
      float turn=smoothstep(.044,.146,-ey)*dFall(.01,.16,ground()-uv.y);
      float slipFront=dLobe((arrivalPath-.042)*17.);
      float crest=edgeLight(pulseCore,.0035)+.29*dLobe(49.*sheet);
      lift+=mix(cobalt,silk,.63)*crest*turn*(1.18*slipFront+.66*echoTravel)*c.full;
      col+=lift*light*lid;
    }
    if(spark*head*lid>.0001 && dist>-.42 && dist<.1 && abs(d)<.16){
      float x0=corner(.926*reach,span);
      vec2 delta=mix(vec2(d0,y)-vec2(aim,aim-1.)*travel,
                     vec2(ex,ey)-vec2(x0,x0-reach),outSide);
      float size=.49+.148*c.full+.149*c.high;
      float taper=1.31+.63*pinch+.71*dFall(.015,.06,-dist);
      float sparkLine=d-.015*dist*sin(6.*k);
      vec3 bead=comet(vec2(dist,sparkLine*taper),delta,t,k,size,c.full);
      bead=mix(bead,bead*vec3(.92,.87,.97),outSide);
      col+=bead*head*lid*spark*dFall(.032,.071,dist);
    }
    col=glassBank(col,q,edge,strength,peak,echo,c);
    float stepIn=clamp(a/crossing,0.,1.);
    float shift=mix(stepIn,smoothstep(0.,1.,stepIn),.61);
    float at=mix(-.5*cut,.5*cut,shift);
    vec2 inside=vec2(edge+thickness*(1.-shift),q.y-at);
    float flash=envelope(a-.5*crossing,.5*crossing+.033,.5*crossing+.045);
    col+=heart*flash*glint(inside,.005+.004*c.full)*3.71;
    float caustic=dLobe((edge+.003*sin(83.*y))*154.);
    float sweeps=dLobe((abs(q.y)-.179*max(a,.0))*31.);
    col+=silk*peak*caustic*sweeps*(.3+.91*seam.z);
    col+=silk*flash*dSpot(inside*vec2(84.,32.))*.84;
    col+=iris*(.047*strength+peak*(.08+.14*c.high))*dSpot(q*vec2(13.,14.));
    col+=orchid*arrival*dSpot((q+vec2(tx+thickness,.5*cut))*vec2(42.,58.))*.61;
    col+=cobalt*leave*dSpot((q-vec2(tx,.5*cut))*vec2(24.,48.))*.55;
    return col;
  }
`;export{i as chaos};
