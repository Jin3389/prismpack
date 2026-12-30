import{d as e}from"./response-Dx4ifRwR.js";import{m as t}from"./heat-D0didjbR.js";import{t as o}from"./tide-CYgNxkNN.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-B-yyrQOm.js";import"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C-sLOwin.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CXKgAZdm.js";import"./ProofRedraw-DtKgzPQi.js";const u=e+t+o+`
  const vec3 bronze=vec3(1.08,.576,.186);
  const vec3 pale=vec3(1.14,.95,.69);
  const vec3 blood=vec3(.83,.021,.028);
  const vec3 silk=vec3(.074,.006,.016);
  const vec3 black=vec3(.013,.006,.014);

  vec3 blade(vec3 col,vec2 p,Cast c,float heat,float pressure){
    // A heavy curved bevel with a cutaway in the spine and a central
    // lancet. All grinding marks live in the local coordinates of the steel.
    float span=uAspect*(.21+.112*c.full+.133*c.high);
    float unit=roomScale();
    float x=abs(p.x)/span;
    float y=p.y/unit;
    float broad=smoothstep(.04,.52,x);
    float edge=.004+.038*x+.043*x*x+.04*sqrt(x);
    float point=.327*x;
    float rise=y-edge;
    float back=.019+.027*broad-.031*smoothstep(.53,.98,x);
    float spear=point-.083*max(.0,x-.22);
    float plate=max(max(-rise,rise-back),.27*(x-.899)-.55*rise);
    if(c.full<.5)plate=.41;
    float centre=max(spear-y,.14*(x-.369));
    float d=min(centre,plate);
    // The two outside vanes lock against the shoulder of the cutting
    // edge before the blow. Their pronounced tips point into the strike.
    if(c.high>.5){
      float dx=x-.757-.226*(1.-smoothstep(.06,.46,c.t));
      float lip=.021+.217*abs(dx)+.031*dx;
      float fin=max(lip-y,max(.39*abs(dx-.011)-.06,y-.126));
      float raised=abs(dx+.054-y*.81);
      float cut=dFall(-pixel,pixel,fin);
      float strip=dLobe(13.*(dx+y*.49-.012));
      float shine=dLobe(145.*(y-lip-.008));
      float glint=dLobe(23.*(dx-.044*cos(2.1*c.t)-.01));
      vec3 alloy=mix(black,vec3(.58,.191,.079),.19+.71*strip+.15*glint);
      alloy+=bronze*(.21+.42*glint+.22*pressure)*edgeLight(raised,.008);
      alloy+=pale*(.31+.58*glint)*shine;
      alloy+=forgeMetal(.36+.31*heat+.26*glint,.2)*dLobe(47.*dx);
      col=mix(col,alloy,cut);
      col+=bronze*edgeLight(fin,.0016)*(.66+heat);
      col+=blood*dSoft(86.*fin)*(.26+.68*pressure);
    }
    float fire=1.-smoothstep(.06,.57,abs(y)*3.71);
    col+=blood*fire*dLobe((edge-y)*24.)*(.16+.83*pressure+.36*heat)*dFall(.87,1.32,x);
    if(d>.037)return col;
    vec4 grain=dTap(p*vec2(47.,83.)+c.s);
    vec4 grind=dTap(vec2(28.*p.x,385.*rise)+1.3*grain.rb);
    float rib=abs(y-.405*x);
    float bevel=dLobe((rise-.007)*125.);
    float nick=dLobe((rise-.019)*484.);
    float lip=dLobe((rise-.025)*390.);
    float inlay=dLobe((rise-back+.005)*465.);
    float detail=.57*grain.x+.43*grind.z;
    float moving=.49+.39*sin(1.61*c.t)+.061*sin(3.69*c.t);
    float spec=dLobe(11.*(x-moving-.72*rise));
    float reflection=.14+.51*spec+.22*detail+.13*sin(7.*x+.48*c.t);
    vec3 metal=mix(vec3(.088,.031,.047),vec3(.54,.328,.207),reflection);
    metal*=.68+.51*detail;
    metal+=pale*bevel*(reflection+.76*pressure+.19*heat);
    metal+=bronze*(.46*inlay+.41*lip+.69*bevel)*(.33+reflection);
    metal*=1.-nick*.84;
    metal+=blood*(.37+.73*heat)*dLobe((rise-back+.016)*157.);
    float ridge=dLobe((y-spear)*104.);
    float facet=step(.0,p.x);
    float streak=dLobe((y-.112-.26*p.x-.026*sin(c.t*1.6))*26.);
    float slit=abs(p.x)*1.34-abs(y)*.31;
    vec3 pommel=vec3(.14,.036,.028)*(.55+detail+.91*facet);
    pommel+=bronze*(.48+.65*streak)*ridge;
    pommel+=pale*(.13+.31*facet)*streak;
    pommel+=forgeMetal(.24+.42*heat+.23*streak,pressure)*dFall(-.008,.0,slit);
    pommel+=bronze*.83*edgeLight(slit,.0013);
    pommel+=pale*edgeLight(y-spear,.00129)*(.63+.64*pressure);
    metal=mix(metal,pommel,dFall(-pixel,pixel,centre));
    col=mix(col,metal,dFall(-pixel,pixel,d));
    col+=pale*edgeLight(d,.0016)*(.57+heat+.34*spec);
    col+=bronze*dSoft(d*166.)*(.18+.57*pressure);
    return col;
  }

  vec3 forge(vec3 bg,vec2 p,Cast c,float age,float swing){
    float slope=2.89;
    vec2 q=vec2(p.x,-p.y*slope);
    vec4 bed=dTap(q*21.+c.s);
    vec4 grit=dTap(q*96.+1.2*bed.zw);
    vec4 grain=dTap(q*250.+grit.wy);
    float x=abs(q.x);
    float r=length(q);
    float t=age-.58*x;
    float tip=impulse(c)*rankPower(c)*envelope(t,.031,.347);
    float anneal=c.full*smoothstep(.0,.11,t)*dFall(.53,1.87,t)*impulse(c);
    float idle=c.full*smoothstep(1.,2.14,c.t);
    float heat=tip+.52*anneal+idle*(.33+.09*sin(2.3*c.t-22.*x));
    float jag=.007*(grit.z-.5)+.016*(bed.x-.5);
    float track=p.y-.07*x-.53*x*x-jag*.52;
    float shelf=dFall(.042,.071,p.y+.026*(bed.a-.5));
    float cut=abs(track);
    float dent=dFall(.001,.008,cut);
    float facing=.39+.26*bed.r+.23*grain.b+.29*grit.a;
    float blacken=1.-.79*dent;
    float fill=c.full*smoothstep(.0,.165,c.t);
    vec3 stone=vec3(.144,.057,.046)*facing*blacken;
    stone+=blood*(.11+.38*heat)*facing*dSoft(15.*track);
    float scar=edgeLight(cut-.005,.0015);
    float burn=dLobe(track*96.);
    stone+=bronze*scar*facing*(.28+.91*heat);
    vec4 g=forgeFlow(vec2(13.*q.x,17.*q.y-.71*c.t)+bed.xy);
    float fire=heat*(.48+.95*g.w)*dFall(.105,.55*uAspect,x);
    stone+=forgeMetal(fire+.1,.37)*(.26*dSoft(36.*track)+burn+.44*scar);
    stone+=pale*tip*edgeLight(track,.0021);
    // Two converging side cuts only carry heat after the central strike.
    if(c.high>.5){
      float split=abs(abs(q.x)+.127*q.y-.157-.8*jag);
      float spread=impulse(c)*envelope(age-.85*r,.071,.51);
      float returnLight=smoothstep(.025,.093,x)*dFall(.21,.39,r)*smoothstep(-.03,.038,q.y);
      float after=impulse(c)*envelope(age-.193-.72*r,.05,.41);
      float ember=spread+after+.84*heat+.25*idle;
      stone+=(bronze*edgeLight(split,.0036)+blood*dLobe(split*49.))*ember*returnLight;
      stone+=pale*after*edgeLight(split,.0013)*returnLight;
    }
    stone=impression(stone,p+.002*bed.rg,c,bronze,facing,tip+.35*anneal,.91*blacken);
    vec3 col=mix(bg,stone,shelf);
    col+=blood*(.18*fill+.7*heat)*dLobe(track*32.);
    col+=pale*glint(p,.019+.028*tip)*tip;
    col+=bronze*edgeLight(track,.0018)*(.66*tip+.24*swing);
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float age=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float idle=c.full*(.28+.16*c.high+.103*sin(c.t*1.57));
    float ready=power*envelope(age-.613,.491,.21);
    float lift=smoothstep(.1,.541,age);
    float stroke=clamp((age-.59)/.306,.0,1.);
    float top=horizon()-.061*roomScale();
    float base=ground()-.047;
    float release=power*envelope(age-.853,.198,.29);
    float fall=stroke*stroke;
    float delta=mix(-.032*(1.-step(3.85,c.t)),.021,lift)*power;
    float tip=(top+delta)-(top+delta-base)*fall;
    vec4 n=billow(vec2(7.1*p.x,4.8*p.y-.16*c.t)+c.s,.152*c.t);
    float edge=abs(p.x)-shoulder();
    float glow=idle+ready;
    vec3 col=black+silk*(.39+1.36*n.z);
    col+=blood*(.082+.28*glow)*n.x*dSoft(edge*18.);
    col+=blood*(.67+.54*glow)*n.g*dLobe(9.*(p.y-top));
    float grip=c.high*smoothstep(.11,.39,c.t);
    float lock=power*envelope(age-.52,.107,.31);
    // Sequential registration. Once locked, the teeth and slots stay put.
    float local=(p.y-top)*17.;
    float y=fract(local);
    float band=dFall(.0,.057,abs(edge-.022));
    float mark=abs(edge-.021*y+.003);
    float fuel=grip*(.13+.54*lock+.13*idle);
    float wave=envelope(age-.23+.017*floor(local),.043,.33);
    float fade=smoothstep(base,base+.113,p.y)*dFall(.924,1.015,p.y);
    col+=bronze*(fuel+.47*wave*grip)*fade*edgeLight(mark,.00125)*smoothstep(.0,.57,y)*dFall(.64,.99,y);
    col+=blood*fade*band*fuel*.22;
    if(grip>.0){
      float edgeLightUp=envelope(age-.93-.49*(p.y-base),.066,.34)*impulse(c);
      float line=dLobe(117.*(edge-.001));
      col+=bronze*fade*grip*line*(.19+.29*lock+edgeLightUp);
      col+=pale*fade*grip*edgeLight(mark,.00114)*dFall(.63,.81,y)*(.52+.44*wave+edgeLightUp);
    }
    float front=p.y-tip-.016-.54*abs(p.x);
    col+=(pale*edgeLight(front,.003)+blood*dSoft(23.*front))*release*smoothstep(.44,.87,p.y+.42);
    float foot=p.y-base;
    if(foot<.143)col=mix(col,forge(col,vec2(p.x,foot),c,age-.896,release),dFall(.079,.142,foot));
    // After the blow, embers rise from the actual cut. A new edge only
    // condenses aloft once the old one has discharged, without reversing.
    float rest=smoothstep(1.17,1.93,age);
    float raised=age>1.09?top:tip;
    float presence=dFall(.862,1.006,age)+c.full*rest;

    vec2 q=p-vec2(.0,raised);
    if(q.y>-.109&&q.y<.246&&presence>.001){
      vec3 bladeLight=blade(col,q,c,glow+release,lock+.56*ready);
      col=mix(col,bladeLight,presence*dFall(.147,.24,q.y)*smoothstep(-.109,-.041,q.y));
    }
    float hit=power*envelope(age-.899,.04,.267);
    float sparks=motes(vec2(p.x,p.y-.26*c.t)*vec2(26.,23.)+c.s,1.19,.73,c.t);
    if(c.high>.5){
      float dt=age-.891;
      float wavefront=length(vec2(p.x,3.48*foot));
      float shock=power*envelope(dt-1.1*wavefront,.03,.158);
      col+=pale*shock*edgeLight(dt-1.1*wavefront,.0084)*dFall(.14,.318,wavefront);
      col+=blood*shock*dFall(.18,.44,wavefront)*(.47+.49*n.b);
      float at=abs(p.x)-.157;
      col+=bronze*glint(vec2(at,foot),.028)*envelope(dt-.073,.047,.224)*power;
    }
    col+=bronze*sparks*(.31*idle+hit*1.38)*smoothstep(-.024,.063,foot)*dFall(.25,.63,foot);
    col=strike(col,p,c,bronze,.261,n.w,hit);
    return col*(.27+.73*smoothstep(.042,.17,p.y));
  }
`;export{u as verdict};
