import{w as o}from"./optics-Do5rthWM.js";import{i as a}from"./ink-CA2BgJmN.js";import{f as l}from"./heat-D0didjbR.js";import{t as s}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const r=`  const vec3 coal=vec3(.027,.014,.038);
  const vec3 scarlet=vec3(.94,.052,.017);
  const vec3 ivory=vec3(1.22,1.04,.82);`,i=`  // Ember trails stretch along the wind and its local shear. Dust is
  // advected on an independent clock so the end of the strike cannot rewind it.
  vec3 embers(vec2 uv,float phase,float nearLayer,float t,float energy){
    vec2 p=uv*vec2(10.,23.)*mix(1.89,1.,nearLayer);
    vec2 id=floor(p);
    vec4 a=texture2D(uNoise,(id+.5)/256.);
    vec2 centre=fract(p)-.5;
    vec2 d=centre-.56*(a.xy-.5);
    float feather=dFall(.30,.5,max(abs(centre.x),abs(centre.y)));
    float len=.046+.088*a.z*a.z*(.48+energy);
    float width=(.015+.031*a.w)*(.87+nearLayer*.45);
    float h=d.y-d.x*(a.w-.5)*.48;
    float head=dSpot(vec2(d.x/(.75*width),h/width));
    float tail=dLobe(d.x/len)*dLobe(h/(width*.59))*smoothstep(.0,.33,.23-4.*d.x);
    float alive=smoothstep(.48,.94,a.w)*(.71+.29*sin(phase+4.72*t+17.*a.x));
    return alive*feather*(ivory*head*(.5+energy)+mix(scarlet,vec3(1.4,.57,.12),a.y)*tail);
  }`,c=`  const vec3 pearl=vec3(1.08,1.06,1.0);
  struct Bank{float height;float light;float crest;float fibre;float base;float clump;};`,f=`  Bank carbon(vec2 p,Passage s){
    float t=s.t;
    vec2 q=p*vec2(uAspect,1.);
    vec2 wind=q+vec2(-.083,-.034)*t;
    vec4 low=dTap(5.9*wind+s.seed);
    vec2 eddy=vec2(low.y-.5,.5-low.x);
    vec2 bend=wind*14.1+1.54*eddy+vec2(.09*t,-.26*t);
    vec4 roll=dTap(bend+s.seed);
    vec2 curls=bend*2.17+1.17*(roll.wy-.5)+vec2(-.18*t,.32*t);
    vec4 curl=dTap(curls);
    vec4 fleck=dTap(wind*72.+curl.zy*1.38+.7*roll.zy+vec2(-.83*t,-.58*t));
    vec4 powder=dTap(wind*173.+vec2(-1.6*t,-.81*t)+1.1*fleck.yx);
    // Offset optical depth toward the key light at two scales. A lit
    // fold can be swallowed by the shadow of the next billow.
    vec2 ray=vec2(-.27,-.37);
    float broad=roll.y-dTap(bend+s.seed+ray).y;
    float detail=curl.x-dTap(curls+ray*.57).x;
    float lumps=.46*roll.y+.30*curl.x+.16*fleck.w+.08*powder.z;
    float grade=.29*low.g+.71*lumps;
    float rise=.86*grade+.14*(.54-abs(lumps-.52));
    Bank b;
    b.height=rise+.089*(fleck.y-.5);
    b.light=smoothstep(-.072,.41,broad+.43*detail+.18*(fleck.z-.5));
    b.crest=dLobe((lumps-.456)*11.)*(.21+.79*fleck.w);
    b.fibre=.39*fleck.x+.33*powder.g+.28*curl.y;
    b.base=.52*low.x+.48*roll.g;
    b.clump=lumps;
    return b;
  }`,n=`  const float sunY=.908;
  const float footY=.109;
  const float flight=.543;
  const float contact=1.688;
  struct Transit {
    float a;float axis;float mask;float pinch;
    float eclipse;float spark;float day;float power;float first;
  };
  // Distance of the two centres in units of solar radius. Only exposed
  // photosphere is drawn. No occluder is rendered in front of the clouds.
  float occult(float a,Passage s,float first){
    float entering=mix(smoothstep(.396,1.353,a),1.,first*s.high);
    float uncover=smoothstep(contact-.044,2.408,a);
    float minimum=1.031-.53*s.full-.501*s.high;
    float rock=.074*sin(.817*s.t+s.seed)+.031*sin(1.56*s.t);
    float stop=1.22-.38*s.high+1.38*rock;
    float offset=mix(2.1,minimum,entering);
    offset=mix(offset,stop,uncover*s.full);
    float secondary=pulse3(a-1.28,.933,1.103);
    return mix(stop-secondary*(.268+.194*s.high),offset,first);
  }
  // Fraction of the photosphere covered by an equal-radius shadow.
  float coverage(float shift){
    float c=clamp(shift*.5,.0,1.);
    return .63661977*(acos(c)-c*sqrt(max(0.,1.-c*c)));
  }
  Transit passage(Passage s){
    Transit v;
    float e=s.event/s.pace;
    v.first=1.-step(3.85,s.t);
    v.a=mix(e+.663,mix(s.t,e+.663,.52),v.first)*mix(1.23,1.,s.full);
    // Cut straight to totality. Keep a short pull on the embers.
    if(s.high*v.first>.5)v.a=1.284+s.t;
    v.axis=.5;
    v.mask=occult(v.a,s,v.first);
    v.eclipse=coverage(v.mask);
    v.day=1.-v.eclipse;
    v.spark=pulse3(v.a-contact,.064,.238);
    v.power=s.full*(.213+.787*s.high)*mix(.31,1.,v.first);
    // The pressure at the hearth is the same travelling umbra delayed
    // by the distance along the two shoulders of the card.
    float arrive=occult(min(v.a-flight,1.4),s,v.first);
    v.pinch=smoothstep(.073,.96,coverage(arrive));
    if(s.high*v.first>.5)v.pinch=.82+.18*smoothstep(0.,.272,s.t);
    if(v.first<.5)v.pinch=pulse3(v.a-flight-1.26,.779,.832);
    return v;
  }`,h=`  vec2 spin(vec2 p,float a){
    float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }
  // Shortest path to *emitting* photosphere. Projection may end on the
  // solar limb, the inner arc, or the nearer intersection of the two.
  float crescentDist(vec2 q,vec2 axis,float d,float r,float m){
    if(d>=2.)return max(0.,r-1.);
    float h=.5*d;
    float lat=dot(q,axis);
    if(r>1.&&lat>=-h*r)return r-1.;
    if(m<1.&&lat+d>=h*m)return 1.-m;
    if(r<=1.&&m>=1.)return 0.;
    return length(vec2(lat+h,abs(dot(q,vec2(-axis.y,axis.x)))-sqrt(max(0.,1.-h*h))));
  }`,p=`  vec3 transit(vec2 p,Passage s,Transit v,Bank b){
    float t=s.t,k=s.seed;
    float R=.037+.006*s.full+.005*s.high;
    vec2 q=vec2((p.x-.5)*uAspect,p.y-sunY)/R;
    float r=length(q);
    vec2 n=q/max(r,.01);
    float exiting=s.high;
    vec2 axis=vec2(.174,-.984746)*(1.-2.*exiting);
    float d=v.mask;
    float m=length(q+d*axis);
    float away=crescentDist(q,axis,d,r,m);
    float elevation=dot(q,axis)/max(1.,r);
    float along=max(0.,r-1.);
    float edge=dFall(.982,1.018,r);
    float photo=edge*smoothstep(.982,1.018,m)*smoothstep(.0,.036,d);
    float exposed=smoothstep(-.16,.18,elevation+.5*d);
    float day=sqrt(max(.0,v.day));
    float full=dFall(.018,.43,d);

    float glint=pulse3(v.a-contact,.109,.304)*v.first*s.high;
    float ashLight=smoothstep(.34,.88,day);
    // A continuous near cloud layer crosses the transit, including the
    // dark side. The air between eye and photosphere remains illuminated.
    vec2 uv=q*vec2(.61,1.36)+vec2(k-.47*t,.086*t);
    vec4 mist=dTap(uv);
    vec4 roll=dTap(uv*2.58+mist.yx*.93+.07*t);
    float soot=.38*mist.g+.27*roll.x+.22*b.clump+.13*b.base;
    float fold=.65*soot+.35*b.height;
    float billow=smoothstep(.34,.76,fold);
    float thin=.56+.44*smoothstep(.57,2.19,r);
    float transmit=1.-thin*billow*(.32+.53*smoothstep(.86,2.13,r));
    vec3 ash=vec3(.012,.008,.021)+vec3(.081,.054,.071)*fold*fold;
    ash+=vec3(.29,.152,.117)*(.29+.71*day)*(.29+b.light)*billow*(.18+.82*b.crest);
    float reach=length(q-axis*(1.-day)*.79);
    vec3 veil=vec3(.124,.076,.045)*dLobe(reach*.319)*(.374+.626*day);
    veil+=vec3(.66,.475,.253)*day*dLobe(reach*.549)*(.16+billow*(.32+roll.r));
    // Radially combed plasma follows broad magnetically bent streamers.
    vec2 wind=spin(n,.037*sin(.41*t+k)+.068*along*n.y);
    vec4 low=dTap(wind*3.1+vec2(k,.052*t));
    vec2 fine=spin(wind,(low.x-.5)*.21+.058*along*(low.z-.48));
    vec4 jets=dTap(fine*13.5+.41*low.xy+vec2(-.21*t,k));
    vec4 silk=dTap(fine*38.3+.28*jets.zx+.056*t);
    float belt=dot(n,vec2(.31,.951))+.124*(low.w-.5);
    float wings=dLobe(belt*3.65)+.52*dLobe((belt-.54)*8.72);
    float jetscale=.33+.56*low.y+.24*jets.r;
    float fibres=.32+.46*jets.y+.26*silk.z;
    float stream=exp2(-along*(3.04-1.23*low.x)/(jetscale+1.88*wings));
    float seen=mix(exposed,1.,full);
    float eff=.18+.21*day+.73*full;
    float chrome=(1.-edge)*seen*eff;
    float trace=exp2(-along*(11.5-5.8*low.b));
    vec3 corona=vec3(.97,.926,.911)*stream*fibres*(.34+.65*wings+.19*jets.w);
    corona+=pearl*trace*(.57+.84*silk.r);
    float lace=r-1.028-.041*(jets.b-.39)-.022*(silk.g-.5);
    corona+=vec3(1.18,.164,.033)*dLobe(lace*36.)*(.47+.94*low.w);
    corona+=vec3(1.15,.054,.013)*dLobe((lace-.053*low.y)*17.)*smoothstep(.489,.781,.6*jets.w+.4*silk.x);
    corona*=chrome;
    float near=exp2(-away*3.68);
    float flare=exp2(-away*11.36);
    float source=day*(.62+.38*exposed);
    vec3 glow=vec3(.91,.629,.306)*near*source;
    glow+=vec3(1.28,1.07,.615)*flare*day;
    glow+=vec3(.39,.233,.125)*day*dLobe(reach*.818);
    float fillet=dLobe((r-1.034-.013*(jets.g-.5))*15.2);
    glow+=ivory*day*fillet*seen*(.13+.28*silk.r);
    glow+=vec3(.94,.759,.585)*stream*fibres*seen*day*(.41+.4*wings)*(1.-edge);
    vec4 veilFine=dTap(uv*4.13+1.59*roll.yx+b.base+.12*t);
    float filmy=smoothstep(.361,.794,.37*roll.z+.17*mist.r+.23*b.clump+.23*veilFine.r);
    float opacity=1.-.736*filmy*(.44+.56*billow);
    vec3 photosphere=vec3(1.65,1.61,1.53)*photo*opacity*(.76+.22*mist.r);
    glow*=mix(.372,1.,1.-photo)*(.48+.52*opacity);
    glow+=pearl*.31*photo*opacity;
    vec2 contactPt=q-axis;
    float pin=dSpot(contactPt*11.4)+.37*dSpot(contactPt*3.8);
    float dazzle=3.42*pin+.592*dSpot(contactPt*vec2(.88,31.))+.39*dSpot(contactPt*1.8);
    vec3 incident=photosphere+corona+glow+pearl*glint*dazzle;
    float peak=max(incident.r,max(incident.g,incident.b));
    incident=mix(incident,vec3(1.,.969,.851)*peak,.84*smoothstep(1.04,2.41,peak));
    vec3 fog=vec3(.44,.337,.22)*filmy*exp2(-reach*1.29)*ashLight;
    return (ash+fog+(veil+incident)*transmit)*(.59+.24*s.full+.17*s.high);
  }`,d=`  // Red-hot particles, a narrow amber reaction zone and only then a
  // pale core. Smoke attenuates the rear sheet before the close folds.
  vec3 radiance(float z){
    float r=smoothstep(-.025,.607,z);
    float g=smoothstep(.295,.978,z);
    float h=smoothstep(.791,1.101,z);
    return vec3(r*.985+.27*g+.35*h,.068*r*r+.93*g+.538*h,.005*r+.081*g*g+.935*h);
  }`,u=`  vec3 outburst(vec2 p,Passage s,Transit v,Bank b){
    float x=p.x-.5,t=s.t,k=s.seed,y=p.y;
    float a=v.a-(flight+contact-1.748);
    float opening=dFall(3.03,3.71,t);
    float beat=mix(p.x,1.45*abs(x),float(uB==7.));
    float e=a-.323-(beat-.32)*.27/s.spread;
    float sweep=pulse3(e-.148,.277,.813)*opening*(1.-s.high);
    float impulse=(.35+.65*s.high)*s.full;
    float after=a-1.748;
    Hearth bedFlow=igniteBed(x,y,after,b,s,v);
    float advance=bedFlow.travel,flightUp=bedFlow.rise;
    float local=after-advance-flightUp;
    float front=smoothstep(-.062,.054,local);
    float push=pulse3(local-.072,.11,.579)*v.power;
    float heave=pulse3(local-.204,.22,.78)*v.power;
    float region=dLobe((x-.25*sin(.93*t+k))*3.8);
    float load=mix(.244+.19*s.high+.187*region,.91+.09*s.high,opening);
    float pull=load*v.pinch;
    float shutter=pull*(1.-s.full*front);
    float choke=pull*(1.-s.full*smoothstep(-.11,.04,after));
    float incoming=pulse3(a-1.332,.56,.32)*load*(1.-.82*v.first*s.high);
    float ebb=smoothstep(.15,1.,pull)*dFall(1.45,1.745,a);
    float tide=.5+.5*sin(9.2*x-1.88*t+2.43*b.base+k);
    float gust=mix(.21,1.,opening)*sweep+.7*heave+.56*push+bedFlow.gust;
    // End the converging flow in darkness, with a separate motion
    // for the expelled gas. No reversing the time on the first front.
    float ground=.076+.013*sin(9.4*x+k)+.013*(b.base-.5)+.005*(b.clump-.5);
    float root=mix(ground,footY,smoothstep(.272,.96,choke));
    float h=y-root;
    float mass=smoothstep(-.018,.108,h);
    // The combustion zone stays near the live coals. Only the exhaust
    // has the full crosswind. Slow rolls feed neighbouring tongues.
    vec4 plume=dTap(vec2(x*uAspect*10.8+.216*t+k,8.*h-.782*t));
    vec4 rootAir=dTap(vec2(x*uAspect*28.-.278*t,k-.54*t)+.63*plume.zw);
    float height=.55+.22*s.full+.125*s.high+.181*(tide-.5)+.137*gust;
    float z=h/(.83+.188*s.full);
    float bend=(x*uAspect)*(1.+.91*ebb);
    bend-=h*(.075+.42*sweep+.162*sin(8.2*x+k));
    bend+=(plume.y-.5)*(.018+.039*mass)+.011*(rootAir.x-.5);
    bend+=.0084*mass*sin(14.2*x+4.93*t+.861*plume.x+k);
    bend-=h*inversesqrt(1.+119.*h*h)*sin(6.3*x+.283*cos(t+k))*pulse3(after-.241,.277,.87)*impulse*.323;
    bend=mix(bend,x*uAspect-h*(.121+.388*sweep),.455*mass);
    bend-=.39*h*mass*bedFlow.tilt;
    float lift=.147*t+.019*sin(2.23*t+k);
    float travelZ=.746*z+.031*(z+.003)/sqrt(.00149+(z+.003)*(z+.003));
    travelZ+=.016*(plume.x-.5)+.013*(rootAir.z-.5);
    vec2 gas=vec2(bend-.019*t,travelZ-lift);
    vec4 cell=dTap(gas*vec2(17.7,10.46)+vec2(-.198*t,k+.527*t));
    vec4 turn=dTap(gas*vec2(38.2,22.5)+1.48*cell.yw+vec2(.45*t,k-.33*t));
    vec2 curl=vec2(turn.y-.5,.5-turn.x);
    vec2 uv=gas+vec2(.019,.015)*curl+(.016+.035*mass)*(cell.xz-.5);
    vec4 roll=dTap(uv*vec2(62.,36.)+vec2(k+.39*t,.467*t));
    vec4 folds=dTap(uv*vec2(123.,74.)+.94*roll.bg+vec2(-.31*t,k+.38*t));
    vec4 tongues=dTap(uv*vec2(192.,138.)+.73*folds.rg+.51*roll.yz-.31*t);
    vec4 fleck=dTap(uv*vec2(312.,213.)+.59*tongues.zy+.69*folds.xy);
    float fuel=.155*cell.r+.207*turn.g+.225*roll.z+.161*folds.g+.104*tongues.x+.057*fleck.w+.091*rootAir.y;
    vec4 vapor=dTap(vec2(x*uAspect-.046*t,h-.193*t)*vec2(46.,28.)+1.19*plume.yz+b.base);
    fuel=mix(fuel,.47*vapor.z+.31*b.fibre+.22*folds.w,.35*mass);
    float sheet=.38*turn.b+.34*roll.x+.19*folds.z+.09*tongues.g;
    float focus=.59*folds.y+.27*tongues.r+.14*fleck.z;
    float temp=(fuel-.506)*4.05+.421+.148*gust+.137*push-.156*shutter;
    temp+=.115*(cell.g-.5)+.132*(tide-.5)+.17*(plume.r-.5);
    float cool=(7.11*max(.0,z)+16.54*max(.0,-z))/height;
    float burn=temp-cool-.17*smoothstep(.073,.163,h);
    float rim=dLobe((burn-.293)*6.04)*(.18+.69*focus);
    float red=dLobe((burn-.012)*3.02);
    float fold=dLobe((sheet-.487+.028*(focus-.5))*15.);
    float backHeat=.93*(sheet-.42)+.407-abs(z-.009)*5.37+.132*gust;
    float farGlow=smoothstep(-.36,.56,backHeat);
    vec3 rear=radiance(backHeat)*(.32+.51*roll.g)*(.26+.46*farGlow);
    float blade=burn+.077*rim+.056*fold;
    vec3 hot=radiance(blade)*(.59+.73*focus);
    hot+=vec3(.56,.237,.08)*rim*(.26+.37*focus);
    hot+=vec3(.371,.126,.014)*red*rim*(.13+.81*fold);
    float gasMask=smoothstep(-.096,.271,burn);
    vec3 col=rear*(1.-.74*gasMask)+hot;
    // Diffuse firelight scatters through suspended ash beyond the
    // narrow reaction sheet. Break up isolated hard contours at the tips.
    float tonguesAir=smoothstep(-.016,.141,h);
    float veil=.29+.73*smoothstep(.25,.765,b.clump+.42*(b.fibre-.53));
    float gash=smoothstep(.25,.69,.42*roll.z+.34*folds.x+.24*fleck.g);
    col*=max(.013,1.-tonguesAir*(.936-.586*gash+.24*veil));
    col*=1.-.75*smoothstep(.073,.159,h)*(.44+.56*vapor.g);
    col+=vec3(.466,.104,.011)*dLobe((z-.033)*9.66)*(.46+cell.y)*(.18+.51*veil)*(.67+.45*gust);
    vec2 low=vec2(x*uAspect+.033*t,h-.058*t);
    vec4 ash=dTap(low*vec2(26.,42.)+k+1.25*b.base);
    vec4 grain=dTap(low*vec2(68.,92.)+1.42*ash.wz+b.fibre);
    float carbonLine=.07*(ash.z-.53)+.036*(grain.g-.46)+.02*(b.fibre-.5);
    float sill=h-carbonLine+.019;
    float soot=dFall(-.043,.024,sill)*(.52+.56*grain.x);
    float vein=dLobe((sill+.022*(b.fibre-.5))*147.)*(.16+.73*grain.r);
    col*=1.-.93*sat(soot);
    float cinder=dLobe((sill+.013)*36.)*smoothstep(.35,.9,grain.r+.33*(ash.z-.56));
    col+=vec3(1.23,.48,.051)*cinder*fleck.r*(.26+.54*gust);
    float bed=dLobe((sill+.012)*21.)*(.17+.73*grain.z);
    col+=vec3(.459,.083,.014)*bed*(.49+ash.y+.39*gust);
    col+=radiance(vein*(.37+.69*focus+.36*push))*(.52+push+.33*gust);
    col+=vec3(.298,.052,.005)*dLobe((h-.031)*10.)*(.145+.421*fuel+.12*gust);
    float lip=.756*(1.-pull)+.033;
    float irregular=.148*(b.clump-.47)+.079*(roll.x-.5)+.064*(cell.y-.54);
    float ed=lip-abs(x)-max(.0,abs(h)-.026)*.87+irregular;
    float core=pulse3(after,.129,.134)*mix(.24,1.,opening);
    float narrow=pull*smoothstep(.68,.946,pull);
    float lit=smoothstep(-.072,.047,ed)*mix(1.,.13,narrow);
    lit*=1.-.81*pull*smoothstep(1.41,1.605,a)*opening;
    float ignite=after-advance-.56*flightUp+.108*(roll.r-.5)+.078*(folds.z-.5);
    ignite-=max(0.,footY-y)*1.04;
    float risen=smoothstep(-.074,.117,ignite);
    lit=mix(lit,1.,risen*s.full);
    lit*=1.-s.high*v.first*.73*dFall(-.116,.0,after);
    if(s.high>.5) lit*=1.-.951*v.first*(1.-risen)*smoothstep(-.15,.045,after);
    float lick=dLobe(ed*17.3)*incoming*dLobe((h-.014)*13.);
    float sparkle=.117+.296*gust+.31*s.high;
    if(s.full>.0){
      vec2 path=vec2(x*uAspect-.11*t-.059*sin(9.*h+t+k),h-.16*t);
      col+=embers(path,k,0.,t,heave)*(.73+2.*gust);
      col+=vec3(1.38,.88,.32)*dDust(low,43.,t,.135)*sparkle;
      vec2 flake=vec2(x*uAspect-.067*t+.012*sin(15.*h+t),y-.164*t);
      col+=vec3(1.22,.61,.223)*dDust(flake,38.,t,.081)*(1.+heave)*smoothstep(.018,.11,h);
      if(s.high>.0){
        float age=clamp(after+.08,.0,1.);
        float toss=age*(.632-.636*age);
        vec2 sparks=vec2(x*uAspect/(1.+age*2.8)-.144*age,h-toss);
        col+=embers(sparks,k+7.3,1.,t,push)*pulse3(after-.21,.252,.629)*v.power*4.6;
      }
    }
    vec3 sootBed=vec3(.014,.008,.024)+vec3(.213,.157,.134)*b.light*b.fibre*b.crest;
    sootBed+=vec3(.27,.049,.013)*b.crest*b.light*dLobe((h-.065)*10.)*(.36+.91*gust);
    sootBed+=radiance(.697*grain.z*ash.w*shutter-.182)*dLobe(h*11.)*.75;
    col=sootBed+col*lit*(.39+.35*s.full+.26*s.high);
    col+=radiance(lick*(.52+.6*focus))*.54;
    float wickY=(y-footY-.016*(b.base-.5)-.024*(b.fibre-.5))*66.;
    float knot=dSpot(vec2(bedFlow.toe*19.,wickY));
    if(s.high*v.first>.5 && (uB==3.||uB==6.)){
      float wick=dSpot(vec2(x*19.,wickY));
      knot=mix(wick,knot,smoothstep(-.202,-.041,after));
    }
    knot*=.57+.339*grain.z+.61*folds.w;
    if(bedFlow.flash>0.) col+=radiance((.46+.65*grain.x+.26*b.base)*bedFlow.flash)*dLobe((h-.014)*21.)*lit;
    col+=radiance(knot*(.79+core)*(.49+.99*grain.r))*(.51*shutter+.67*core);
    col+=ivory*core*knot*(.18+.22*impulse)*(.31+.85*fleck.r);
    float blow=pulse3(local,.086,.146)*v.power;
    float dart=dLobe((h-.019-.031*(roll.y-.52))*39.)*smoothstep(.27,.697,folds.z);
    col+=radiance((.11+folds.r)*push)*dLobe((h-.009)*26.)*lit*.77;
    col+=ivory*blow*dart*lit*(.28+.72*fleck.r);
    return col;
  }`,v=`  // Distance down the exposed flanks, including the two short paths
  // between the midline and the outer corners. Both sides end at the coal.
  vec3 relay(vec2 p,Passage s,Transit v,Bank b){
    float y=p.y;
    float t=s.t;
    float x=p.x-.5;
    float side=abs(x)*uAspect;
    float rim=uAspect*.5-side;
    float nearTop=smoothstep(.61,.84,y);
    float nearBase=dFall(.131,.359,y);
    float progress=sat((sunY-y)/(sunY-footY));
    float arc=smoothstep(.0,.5,abs(x));
    float f=.622*progress+.189*(1.+(nearTop-nearBase)*(arc-1.));
    f+=.016*x*sin(6.*progress+.7*s.seed);
    float pathPhase=flight*f;
    float a=v.a-pathPhase;
    float z=1.-smoothstep(.131,.277,min(abs(sunY-y),abs(y-footY)));
    float elbow=.78+.22*cos(progress*6.283);
    float width=.046+.043*elbow+.033*(b.base-.5);
    float wave=dLobe((rim-.021-.031*(b.base-.5))/width);
    wave*=smoothstep(.102,.216,y)*dFall(.797,.956,y);
    float shoulderMix=smoothstep(.59,.93,arc);
    float shift=x*.041*sin(4.8*progress);
    float crown=length(vec2(side,(p.y-sunY)*1.55));
    float ground=length(vec2(side,(p.y-footY)*1.34));
    float foot=y-footY-.074*arc*arc-.044*(b.base-.48)-.032*(b.clump-.452);
    float slope=dLobe(foot*(26.-9.*arc))*(.55+.68*b.crest);
    float shoulder=mix(slope,dLobe((y-sunY+.102*arc+.046*(b.base-.45))*19.),step(.5,y));
    float wrap=max(shoulder*z,wave*dFall(.041,.19,rim));
    wrap*=smoothstep(.048,.091,crown)*smoothstep(.005,.046,ground);
    float mantle=wave*smoothstep(.115,.235,y)*dFall(.779,.934,y);
    if(wrap<.001&&mantle<.001)return vec3(0.);
    float phase=f-.299*t+shift;
    vec4 dust=dTap(vec2(21.*rim+3.2*x+1.36*b.base+s.seed,14.*phase+.755*b.fibre));
    vec4 folded=dTap(vec2(x*uAspect,y+.086*t)*36.38+1.39*dust.zw+.93*b.base);
    vec4 fine=dTap(vec2(x*uAspect+.042*t,y+.127*t)*91.45+1.34*folded.xy);
    float density=.32*dust.r+.31*b.height+.18*b.fibre+.13*folded.y+.06*fine.z;
    float stream=smoothstep(.186,.788,density);
    float plume=.18+.88*stream;
    float pearlEdge=dLobe((density-.529)*13.8)*(.19+.76*fine.g);
    float ruffle=.66+.5*folded.z+.22*fine.y;
    float clump=.18+.83*b.crest;
    float light=.24+.86*b.light;
    float travel=a+.078*(density-.473)+.033*(folded.r-.5)+shift;
    float obscured=coverage(occult(travel,s,v.first));
    float shade=smoothstep(.139,.96,obscured);
    float burn=pulse3(travel-1.048,.149,.197)*(1.-.593*nearBase);
    float open=pulse3(travel-contact,.052,.109);
    float heat=pulse3(travel-contact-.08,.119,.222);
    float early=pulse3(travel-.241,.16,.322);
    float scale=mix(.26,.95,v.first)*(.53+.31*s.full+.16*s.high);
    vec3 haze=pearl*(.075+.29*light*clump)*mantle*(1.-shade)*plume;
    haze+=vec3(.41,.096,.04)*mantle*clump*light*plume*(.3+.41*(1.-shade));
    float peak=burn*.612*(1.-v.first*s.high)+early*.255+heat*.829*s.full;
    vec3 hot=brFlame((.35+.51*stream)*peak*plume)*(.45+.71*light);
    hot+=vec3(.85,.182,.019)*peak*clump*(.28+stream);
    float catchLight=.167+.44*clump+.46*light+.232*pearlEdge;
    hot+=ivory*catchLight*open*(.12+.98*plume)*(.055+.244*s.full+.57*s.high);
    hot+=pearl*catchLight*open*open*plume*light*.62;
    hot+=ivory*pearlEdge*open*open*(.17+.78*light)*s.high;
    hot*=ruffle*(1.-.41*smoothstep(.57,.8,.5*dust.y+.5*folded.z));
    float drift=dDust(vec2(side+.16*x+.015*b.base,.34*phase-.63*y),48.,t,.114);
    hot+=ivory*drift*(.245+peak+open);
    float link=.395+.624*shoulderMix-.28*smoothstep(.86,.987,y);
    link=mix(link,.982,nearBase);
    link=max(.13,link)*(.46+.59*stream+.25*clump);
    return haze*(.53+.34*s.full)+hot*wrap*scale*link;
  }`,g=`  struct Hearth{float travel;float rise;float gust;float tilt;float toe;float flash;};
  Hearth igniteBed(float x,float y,float after,Bank b,Passage s,Transit v){
    Hearth f;
    float d=abs(x);
    float height=max(0.,y-footY);
    float spread=.466*d;
    f.rise=height*1.66;f.toe=x;f.tilt=0.;f.flash=0.;f.gust=0.;
    if(s.high*v.first>.5){
      float lift=smoothstep(.012,.135,height);
      if(uB==1.){ // Flashover. A single shallow, fast sheet across both banks.
        spread=.106*d;
        f.rise=height*.84;
        f.flash=pulse3(after-spread-f.rise-.058,.13,.26);
        f.gust=.91*f.flash;
      }else if(uB==3.){ // A raking flash from the shoulder reaches the bed obliquely.
        float band=x+.5;
        spread=.365*band;
        f.toe=x+.344;
        f.rise=height*(1.94-.43*band);
        f.tilt=.81*pulse3(after-spread-.13,.277,.664);
        f.gust=.68*f.tilt;
      }else if(uB==5.){ // Light threads through the coals before the taller layer catches.
        float fissure=.56*b.clump+.44*b.base;
        spread=d*.283+.112*fissure;
        f.rise=height*1.77+lift*(.273+.084*fissure);
        float open=pulse3(after-spread-.076,.139,.396);
        float follow=pulse3(after-spread-f.rise-.082,.128,.512);
        f.flash=open*(1.-lift);
        f.gust=(.75*follow-.38*lift*open);
      }else if(uB==6.){ // A bank gathers heat, then spills through the centre.
        f.toe=x+.231;
        float range=abs(f.toe);
        spread=.188*smoothstep(.041,.38,range)+.49*range;
        float collect=pulse3(after-.045,.16,.26)*dLobe(5.6*f.toe);
        f.gust=(1.08*collect+.42*pulse3(after-spread-.18,.239,.56));
        f.tilt=(.43*pulse3(after-spread-.22,.29,.5)-.49*collect);
      }else if(uB==7.){ // The back of the bed lights first. A broad crest rolls towards us.
        spread=.129+.135*d-.118*smoothstep(.0,.093,height);
        f.rise=.99*height;
        float bank=pulse3(after-spread-.088,.21,.624);
        f.gust=bank*(1.21-.85*d);
        f.tilt=bank*x;
      }
    }
    f.travel=spread+.044*(b.clump-.47)+.036*(b.base-.5);
    return f;
  }`,b=`
${g}
`,m=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Transit v=passage(s);
    vec2 p=vec2(mix(uv.x,1.-uv.x,step(.5,uSeed)),uv.y);
    float edge=min(p.x,1.-p.x)*uAspect;
    float y=min(p.y,1.-p.y);
    vec3 bg=vec3(.009,.006,.016);
`,x=`    if(y>.376&&edge>.19)return bg;
    Bank b=carbon(p,s);
    vec3 c=bg;
`,y=`    if(p.y>.62)c=mix(c,transit(p,s,v,b),dFall(.174,.38,y));
    if(p.y<.36)c=mix(c,outburst(p,s,v,b),dFall(.205,.36,y));
    c+=relay(p,s,v,b);
    vec2 wind=vec2(p.x*uAspect-.036*s.t,p.y-.044*s.t+.011*sin(s.t+p.x*7.));
    float clearSky=smoothstep(.053,.119,length(vec2((p.x-.5)*uAspect,p.y-sunY)));
    c+=mix(vec3(.94,.49,.16),ivory,p.y)*dDust(wind,37.,s.t,.093)*(.09+.26*s.full)*(.38+.62*v.day)*clearSky;
    return c*(.64+.36*smoothstep(0.,.062,p.y));
  }
`,w={waterOptics:o,inkVapour:a,flameSpectrum:l,triadMotion:s,emberTints:r,windblownSparks:i,shadowTints:c,sootBank:f,occultation:n,crescentEdge:h,shadowTransit:p,emberSpectrum:d,hearthMotion:b,rekindledField:u,heatRelay:v,contactPlane:m,shadowExposure:x,rekindleSurface:y};function k(t={}){const e={...w,...t};return`
  ${e.waterOptics}
  ${e.inkVapour}
  ${e.flameSpectrum}
  ${e.triadMotion}
${e.emberTints}
${e.windblownSparks}
${e.shadowTints}
${e.sootBank}
${e.occultation}
${e.crescentEdge}
${e.shadowTransit}
${e.emberSpectrum}
  ${e.hearthMotion}
${e.rekindledField}
${e.heatRelay}
${e.contactPlane}${e.shadowExposure}${e.rekindleSurface}`}const F=k();export{F as ashCharge};
