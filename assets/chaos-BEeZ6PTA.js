import{f as e}from"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const s=e+`
  const vec3 midnight=vec3(.015,.008,.047);
  const vec3 royal=vec3(.284,.081,.735);
  const vec3 wine=vec3(.487,.067,.337);
  const vec3 iris=vec3(.687,.327,1.156);
  const vec3 cobalt=vec3(.144,.359,.912);
  const vec3 silk=vec3(.892,.717,1.163);
  const vec3 orchid=vec3(1.069,.253,.634);
  const vec3 heart=vec3(1.037,.918,.815);

  // This is a material coordinate, not two timers. The centre of the
  // pulse, the knots of colour behind it, and all the sparks cross x=0
  // at different times. The pink wake is still entering when the pale
  // violet tip has already emerged at the opposite edge.
  vec3 comet(vec2 v,vec2 delta,float t,float k,float scale,float full){
    vec2 z=v/scale;
    float back=-z.x;
    float loose=smoothstep(.006,.157,back);
    float tail=dFall(.18,.325,back);
    float fan=smoothstep(-.034,.022,back);
    float width=.006+.015*loose+.004*dLobe(back*16.);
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
    float fade=fan*tail;
    float strand=dLobe((h+.013*roll+.006*a.y)*256.);
    float fold=dLobe((h-.021*sin(27.*back+.24*t+k)-.005*b.w)*177.);
    float drag=dLobe(26.*h)*(.23+.86*grain);
    vec3 col=royal*(near*.31+drag*fade);
    col+=iris*tissue*fade*(.26+.91*grain);
    col+=silk*strand*fade*(.24+.63*c.w)*dFall(.06,.209,back);
    col+=orchid*fold*fade*(.33+.92*grain);
    col+=silk*near*.31+heart*core*6.2;
    col+=silk*glint(r,.0076)*2.14;
    col+=heart*dSpot(vec2(r.x*49.,r.y*509.))*.57;
    col+=heart*glint(r+vec2(.034,.002),.0042)*.82;
    // Narrow filament at the leading edge and one darker trailing curl.
    float bow=r.x-.012+18.*r.y*r.y;
    float cap=dSpot(vec2(bow*254.,r.y*56.));
    col+=mix(orchid,heart,.72)*cap*.81;
    float plume=dLobe((h+.038*loose+.67*warp)*71.);
    col+=cobalt*plume*fade*full*(.14+.86*b.x);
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
                 float flash,float echo,float side,Cast c){
    float k=c.s;
    float t=c.t;
    float along=q.y;
    float len=abs(along);
    float w=.038+.049*c.full+.068*c.high;
    float window=dFall(.35*w,w*1.37,len);
    float rim=window*min(1.04,open);
    if(rim<.0005||abs(edge)>.16)return col;
    vec2 domain=vec2(along*17.+k+.027*t,edge*39.);
    vec4 a=dTap(domain);
    vec4 b=dTap(spin2(.48)*domain*3.7+a.yz);
    vec4 f=dTap(spin2(-.39)*domain*9.3+b.zy);
    float detail=.59*a.w+.29*b.y+.12*f.z;
    float ledge=.0048+.007*a.y+.006*c.high;
    float inner=dLobe((edge+.007)/ledge);
    float outer=dLobe((edge-.006)/(.027+.017*c.high));
    float shadow=dLobe((edge+.004)*95.);
    float hot=dLobe(16.*along)*flash;
    float face=smoothstep(.31,.76,detail+.12*cos(38.*along-.83*t+k));
    float fine=.0033*(f.x-.5)+.008*(b.z-.5);
    float cut=edgeLight(edge,.00105);
    float secondary=edgeLight(edge-.011*a.x+fine,.00084);
    float fringe=edgeLight(edge+.011+.009*b.w+.72*fine,.0015);
    // A glancing view through the compressed lip. Its width expands
    // as the wave passes. Far stars have a displaced, fainter image.
    float gape=.025+.028*flash+.009*sin(4.*q.y+.67*t+k);
    // Thickness follows the fold along its length. Its back face must
    // stay single-valued even when high frequency sparkles cross it.
    vec4 section=dTap(vec2(27.*along+k,.14*t));
    float thickness=.004+.004*c.full+c.high*gape*(.57+.42*section.y)*window;
    float insideEdge=edge+thickness;
    float aa=1.37*pixel;
    float hollow=dFall(-aa,aa,edge)*smoothstep(-aa,aa,insideEdge);
    float inset=dLobe(insideEdge*113.);
    vec2 other=vec2(along-.015*side-.1*edge,edge-.59*along);
    vec4 mist=dTap(spin2(.41)*other*21.+vec2(k,.14*t));
    float stars=motes(spin2(.63)*other*55.+k,1.25,.66,t);
    vec3 hidden=midnight+royal*.18*mist.x+silk*stars*.71;
    hidden+=mix(cobalt,orchid,.31+.23*mist.b)*inset*.32;
    col=mix(col,hidden,hollow*rim);
    col*=1.-.77*rim*shadow;
    vec3 iridescence=mix(orchid,cobalt,smoothstep(-.071,.042,along));
    vec3 tint=mix(iridescence,silk,.13+.71*face);
    col+=rim*(iridescence*(.13+.37*detail)*outer+royal*.19*inner);
    float accent=.54+.81*face+.89*hot+.56*echo;
    col+=rim*accent*(tint*(cut*(.45+.91*f.g)+.39*secondary)+.36*iris*fringe);
    float rimSlip=edgeLight(insideEdge,.00138);
    vec3 insetTint=mix(cobalt,heart,.17+.53*mist.z*mist.z);
    col+=rim*c.high*(insetTint*(rimSlip*(.28+.79*f.r)+.13*inset)+
                     iris*.52*edgeLight(edge-.0031,.00157));
    col+=rim*iris*(.12+.37*hot)*edgeLight(edge,.0086);
    col+=rim*(.93*hot+.36*echo)*silk*dSpot(vec2(31.*along,139.*edge));
    col+=rim*face*heart*glint(vec2(edge,along-.027*side),.0047);
    return col;
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    pixel=max(.0001,fwidth(uv.y));
    float t=c.t;
    float k=c.s;
    float top=step(.515,uv.y);
    float side=top*2.-1.;
    float mirror=mix(-1.,1.,step(.5,uSeed));
    float x=(uv.x-.5)*uAspect*mirror;
    float offset=.161+.026*sin(2.65*k);
    float mark=mix(ground()+.008,headroom()+.004,top);
    vec2 q=vec2(side*x-offset*uAspect,side*(uv.y-mark));
    float width=(.424+offset)*uAspect;
    // Algebraic quarter-turn. Both charts have the same tangent and
    // speed at the throat. Their remote ends turn around the card.
    float s=-q.x-.82*q.y;
    float bend=1.18*s/max(width,.01);
    float arc=1./sqrt(sqrt(1.+bend*bend*bend*bend));
    float d=q.x+1.18*s*arc;
    float tangent=side*d;

    float farSide=smoothstep(.005,.115,abs(uv.y-.515));
    vec2 sky=vec2(x,uv.y);
    // Arrival is shared by both lips. The wake and the reflected wave
    // are delayed by travel distance, not by an arbitrary side offset.
    float age=t-.92;
    float breath=c.rest*envelope(c.cycle,.87,1.08);
    float flash=envelope(age,.124,.414)+.28*breath;
    float follow=envelope(age-.24,.189,.64);
    float first=smoothstep(.006,.318,t)*dFall(1.68,2.31,t);
    // Only switch to the smaller reprise while both envelopes are zero.
    float now=mix(age,c.cycle,step(2.66,t));
    float size=(.59+.21*c.full+.23*c.high)*(1.-.44*c.rest);
    float speed=.284+.077*c.full+.101*c.high;
    float pos=speed*now;
    float path=-side*s;
    float late=age-.19-1.24*length(q);
    float ripple=envelope(late,.108,.59)*c.high;
    float open=smoothstep(.447,.862,t)*(.56+.35*c.full+.09*c.high);
    float hold=.45+.24*c.full+.23*c.high;
    float strength=open*(hold+.56*flash+.26*follow+.068*breath);
    // Same pattern on paired surfaces. Pull distant details into the
    // crease before it opens. Compression releases in a single recoil.
    vec4 seam=dTap(vec2(q.y*24.+k,.13*t));
    float edge=s+.021*sin(q.y*24.)+.014*(seam.x-.5)
              +.0036*(dTap(vec2(q.y*92.+k,.069*t)).z-.5);
    edge=mix(s,edge,smoothstep(.0,.037,abs(q.y)));
    float pinch=dLobe(31.*edge)*dLobe(6.2*q.y);
    float slip=dLobe(11.3*edge)*dLobe(5.8*q.y);
    float flex=(open*.016+flash*.017+.012*breath)*pinch;
    float shear=(.058*strength+.019*flash+.006*breath)*slip;
    float rim=mix(.5,smoothstep(-.002,.002,edge),dFall(.052,.173,abs(q.y)));
    vec2 pull=side*vec2(.71*flex-.031*ripple,flex-.024*ripple);
    pull+=side*(rim-.5)*shear*vec2(.98,-1.);
    sky+=pull*farSide;
    vec3 col=depth(sky,t,k,c.full);
    if(farSide<.0002)return col;
    float pathEnd=dFall(.188+.114*c.full+.069*c.high,.32+.157*c.full+.082*c.high,s);
    float warped=tangent+.024*slip*strength*sin(29.*s+.42*t+k);
    // Translucent sheets settle onto either side of the displaced stream.
    // Their bright edge travels first. The heavier folds lag behind.
    float on=smoothstep(-.26,.02,age-path/speed);
    on*=smoothstep(.0,.24,t);
    float wake=on*dFall(-.02,1.24,age-path/speed);
    float remnant=on*(.115+.281*c.full+.241*c.high);
    float stream=(remnant+.42*wake+.22*breath)*pathEnd;
    float lid=smoothstep(-.002,.003,edge);
    float smoke=dLobe(d*10.);
    if(abs(d)<.22&&stream*lid>.0001){
      float drag=t*.068;
      vec2 jet=vec2(path*7.7-drag,warped*27.);
      vec4 fold=billow(jet+k,.41*t);
      vec4 fine=dTap(spin2(.65)*jet*9.7+fold.xw*1.3);
      float grain=.55*fold.z+.28*fold.g+.17*fine.r;
      float a=.067*(fold.x-.5)+.013*(fine.y-.5);
      float sheet=warped+a+.018*sin(27.*path+k);
      float run=warped-.042-.13*path-.091*(fold.y-.5);
      float ridge=dLobe(sheet*74.);
      float tide=dLobe(run*93.);
      float light=stream*(.23+.79*grain)*dFall(.174,.22,abs(d));
      float sheen=.17+.84*smoothstep(.31,.77,grain);
      float extra=dLobe((sheet-.009*(fine.g-.36))*191.);
      vec3 tint=mix(royal,orchid,fold.w*.65);
      vec3 lift=tint*ridge*(.19+.43*sheen)+silk*.27*sheen*extra;
      lift+=cobalt*(.72*tide+.39*dLobe(run*31.))*c.high;
      lift+=mix(royal,wine,fold.w)*dLobe(sheet*18.)*(.43+grain);
      lift+=iris*.21*smoke*sheen;
      col+=lift*light*lid*farSide;
    }
    float dist=path-pos;
    float light=first+.61*breath;
    if(dist<.12&&dist>-.43&&abs(d)<.175&&light>.001){
      // Compress the bright head into the fold and let it reappear
      // with its original velocity on the other chart.
      vec2 v=vec2(dist,tangent*(1.+.38*pinch));
      float sz=-side*pos;
      float u=1.18*sz/max(width,.01);
      float x0=-1.18*sz/sqrt(sqrt(1.+u*u*u*u));
      vec2 delta=side*(q-vec2(x0,(-sz-x0)/.82));
      vec3 bead=comet(v,delta,t,k,size,c.full);
      col+=bead*farSide*lid*light*dFall(.042,.082,dist);
    }
    float closeUp=dSpot(q*vec2(12.,11.));
    col+=iris*closeUp*(.063*strength+.21*flash);
    col=glassBank(col,q,edge,strength,flash,breath,side,c);
    return col;
  }
`;export{s as chaos};
