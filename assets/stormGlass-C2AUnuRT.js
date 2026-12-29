import{w as a}from"./optics-Do5rthWM.js";import{t as o}from"./water-CQFUn7d7.js";import{i as l}from"./ink-CA2BgJmN.js";import{t as s}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const i=`  const vec3 warm=vec3(1.11,.254,.054);
  const vec3 silk=vec3(1.06,.913,.686);
  const vec3 scarlet=vec3(.99,.072,.023);
  const vec3 ice=vec3(.29,.788,1.);
  const vec3 deep=vec3(.012,.124,.372);
  const vec3 bend=vec3(.028,.362,.781);`,r=`  float fissure(float y,float k){
    vec2 u=vec2(y*27.+k,k*.39);
    return .050*(dTap(u).y-.5)+.018*(dTap(u*3.47).z-.5)+.0045*(dTap(u*10.8).x-.5);
  }
  vec3 strikeFork(vec2 q,Passage s,float e,float flash){
    if(e<-.165||e>.52||q.y<-.004)return vec3(.0);
    float y=max(.0,q.y);
    float k=s.seed+4.*step(3.,s.t);
    float line=q.x+s.lean*y-fissure(y,k)*smoothstep(.0,.027,y);
    float hot=dSoft(line*495.)+dLobe(line*136.)*.18;
    float trace=dSoft(line*783.);
    float glow=dSoft(line*54.);
    float fork=.05+.023*fract(k);
    if(s.full>.0&&y>fork){
      float h=y-fork;
      float dx=q.x+s.lean*fork-fissure(fork,k)-h*.72-
        fissure(h,k+1.28)*smoothstep(.0,.034,h);
      hot+=dSoft(dx*883.)*dFall(.045,.099,h)*.75;
      glow+=dSoft(dx*137.)*dFall(.05,.115,h)*.54;
    }
    if(s.high>.0){
      float farLine=q.x-y*.87-fissure(y,k+4.93)*smoothstep(.0,.03,y);
      float returnStroke=pulse3(e-.108,.126,.264);
      hot+=dSoft(farLine*598.)*returnStroke;
      trace+=dSoft(farLine*854.)*returnStroke;
      glow+=dSoft(farLine*66.)*returnStroke;
    }
    float pilot=pulse3(e+.045,.089,.076)*smoothstep(-.052,.0,e+y*.42);
    float tip=pilot*.35+flash*1.87+.35*s.high*pulse3(e-.19,.052,.118);
    vec3 light=(silk*hot*1.99+scarlet*(glow*.73+hot)*.43)*tip;
    light+=vec3(1.26,1.08,.861)*trace*(.52*pilot+.78*flash);
    return light*s.weight*smoothstep(-.004,.0,q.y);
  }`,c=`  // The crest and its derivative share the travel time along the arc.
  vec2 wardProfile(float x,float dx,Passage s){
    float xx=(x-.5*uAspect)/uAspect;
    float tau=s.event-.19*s.shift-(sqrt(dx*dx+.00005)-.007)/(.46*s.spread);
    float r=31.*tau;
    float push=pulse3(tau-.092,.16,.59)*s.weight;
    vec2 wave=tmWave(x,s.t+.12*s.seed,.145+.51*push);
    float rise=.882-.264*xx*xx+.0045*sin(12.*x-.96*s.t+s.seed);
    float dip=-.029*pulse3(s.event-.058,.116,.28)*dLobe(dx*22.)*s.weight;
    return vec2(rise+wave.x+dip+.009*push*sin(r),
      wave.y-.528*xx/uAspect+.054*cos(12.*x-.96*s.t+s.seed)
      -968.*dx*dip-(.6065/s.spread)*push*(dx*inversesqrt(dx*dx+.00005))*cos(r));
  }`,f=`  // Fine illuminated vapour above the glass. Break up the filaments with
  // the moving cloud field to avoid solid red streaks after the flash.
  float lightningMist(vec2 q,float seed,float t,float dx,float h,vec4 cloud){
    vec4 smoke=inkCloud(q*vec2(24.,21.)+seed+1.42*cloud.yw);
    float sheath=dLobe((dx+.109*(smoke.z-.5))*7.);
    float filaments=.62*smoke.y+.23*cloud.z+.15*smoke.w;
    float lit=dLobe((filaments-.59)*13.)*(.12+.78*smoke.x*cloud.x)*dLobe(h*14.);
    return sheath*(lit+.68*dDust(q,33.,t,.105));
  }`,d=`  vec3 stormVault(vec2 p,Passage s,float site){
    float t=s.t,k=s.seed,e=s.event;
    float dx=p.x-site;
    vec2 roof=wardProfile(p.x,dx,s);
    float h=p.y-roof.x;
    float tau=e-.19*s.shift-(sqrt(dx*dx+.00005)-.007)/(.46*s.spread);
    float shock=s.weight*pulse3(tau-.137,.18,.62);
    float flash=pulse3(e,.037,.135)+s.high*.62*pulse3(e-.174,.028,.091);
    float boil=s.weight*pulse3(tau-.35,.392,1.02);
    float scorch=s.weight*pulse3(e-.1,.205,1.08);
    float gather=pulse3(e+.164,.41,.211)*s.weight;
    float path=dx+s.lean*h;
    vec4 over=tmCloud(p*vec2(8.,16.)+vec2(k-.126*t,.19*t),t);
    vec4 deck=inkCloud((p+.027*over.xy)*vec2(17.,32.)+vec2(k-.17*t,-.18*t));
    float w=.43*over.y+.57*deck.z;
    float front=smoothstep(.21,.79,w);
    float burn=dLobe(path*10.)*(.36+.34*s.full+.31*gather+.48*scorch);
    vec3 sky=vec3(.036,.016,.061)+vec3(.134,.024,.050)*front;
    sky+=scarlet*burn*(.054+.32*front*front)+warm*deck.z*scorch*.12;
    sky+=silk*flash*s.weight*front*dLobe(13.*path)*.18;
    if(h>-.005){
      float delay=e-.11;
      float base=wardProfile(site,0.,s).x;

      float up=max(h,.0);
      // Steam rolls off each heated section. Once airborne, it travels at
      // its own speed even while the impact and the fluid settle.
      vec2 smoke=vec2(p.x-.22*(dx*inversesqrt(dx*dx+.00041))*up,p.y-.105*t);
      vec4 rolls=tmCloud(smoke*vec2(22.,17.)+over.xw*1.25+k,t);
      float curl=.51*rolls.z+.25*deck.y+.24*rolls.x;
      // Height and opacity use different clocks so cooling steam keeps rising.
      float ascent=.013+.119*max(.0,tau-.046);
      float steam=dLobe((up-ascent-.036*(over.y-.42)-.031*(rolls.y-.51))*24.);
      float haze=dLobe((up-.013)*42.)*.13*s.full;
      float veil=smoothstep(.278,.761,curl)*(haze+1.16*boil*steam)*(.69+.55*deck.w);
      sky=mix(sky,mix(warm,silk,.56+.36*rolls.w)*(.39+.55*curl)+ice*.134,sat(veil*.83));
      float fall=delay-.14*abs(dx);
      float parabola=.35*fall-.43*fall*fall;
      float lift=dLobe((up-parabola-.022*(deck.y-.5))*32.);
      sky+=tmSpray(vec2(p.x-.18*(dx*inversesqrt(dx*dx+.00041))*max(delay,.0),up-parabola),
        .0,.21,tau>-.1?lift*pulse3(delay-.3,.34,.65)*s.full*s.weight*1.49:.0,site);
      sky+=strikeFork(vec2(dx,p.y-base),s,e,flash);
      sky+=warm*dDust(p+vec2(k,-t*.089),42.,t,.088)*(.24+.84*scorch)*s.high;
    }
    // Refraction stretches towards the normals of the struck surface.
    float depth=max(.0,-h);
    float drift=dx+roof.y*min(.085,depth)*.87;
    vec2 u=vec2(p.x+.084*drift+.024*roof.y,p.y+.015*roof.y);
    vec4 ca=dTap(u*vec2(13.,22.)+over.wy*1.17+vec2(k,.48*t));
    vec4 cb=dTap(p*vec2(28.,42.)+ca.xy*1.43+vec2(k,-.31*t));
    float net=dLobe((ca.x+.242*cb.z-.639)*18.)+.52*dLobe((ca.y-.42)*24.);
    float rays=dLobe(drift*16.)*(.38+ca.x);
    float body=dFall(.025,.398,depth);
    vec3 water=vec3(.003,.015,.063)+deep*(.24+over.x*.61+net*.12);
    water+=body*(bend*(.136+.24*ca.y)+ice*net*(.072+.19*s.full+.43*shock));
    water+=silk*rays*(.17+.82*scorch)*dFall(.04,.29,depth);
    vec3 col=mix(water,sky,smoothstep(-.002,.002,h));
    float apex=dLobe(dx*28.);
    float point=dSpot(vec2(dx*32.,h*71.));
    float flare=s.weight*flash+.58*shock;
    float heat=apex*(.53*s.full+gather+scorch)+.79*shock;
    float pearl=.43+.32*over.w+.17*s.full+.28*s.high+.43*flare;
    // Surface skin, undercut and a bent underwater image of the impact.
    float curl=.53*ca.g+.47*cb.r;
    float rimLight=.35+.65*smoothstep(.19,.81,cb.z+.19*abs(roof.y));
    float wall=.007+.01*curl+.008*shock+.003*abs(roof.y);
    float wet=dLobe((h+wall*.74)/(.58*wall));
    float edge=dLobe((h+wall)*571.);
    float net2=dLobe((cb.g+.22*ca.w-.677)*15.);
    float inner=dLobe((h+wall*1.21+.007*roof.y)*363.);
    float skin=smoothstep(.0,.023,depth)*dFall(.03,.13,depth);
    col*=1.-.39*wet;
    col+=ice*(.071+curl*.192+.19*shock)*inner*rimLight;
    col+=silk*edge*(.036+.42*shock+.28*cb.g)*rimLight;
    col+=ice*(net2*.092+.165*net*cb.w)*skin*(.73+.76*shock);
    col+=ice*dSoft((h+.003)*139.)*pearl*.54;
    col+=silk*(dSoft(h*821.)+.32*dLobe(h*227.))*pearl*(.73+.51*cb.y+.286*rimLight);
    col+=warm*dSoft(h*95.)*(1.24*heat+.12);
    col+=silk*point*(.36+2.28*flare+heat*.68);
    col+=silk*dSpot(vec2(dx*27.,h*633.))*(.36+3.1*flare+heat*.78);
    if(s.high>.0){
      float lamella=h+1.15*wall+.015*depth+.002*ca.y;
      // Cool-white rays follow the normals below the glass. A restrained
      // discharge crawls along the wet edge between the large impacts.
      float field=dFall(.007,.128,depth)*smoothstep(.0,.018,depth);
      float slope=dx/(.086+depth);
      vec4 slit=dTap(vec2(7.*slope+.138*t,k+.037*t));
      col+=silk*field*dLobe(slope*1.11)*(.08+.91*slit.g*slit.w)*(.59+heat);
      col+=silk*field*dLobe(slope*1.34)*dLobe((slit.z-.49)*11.)*(.052+.24*shock);
      float crawl=dx-.157*sin(.976*t+k);
      float hair=h-.013-.006*sin(dx*38.+t*1.76)-.46*fissure(p.x,k+.28*t);
      col+=warm*(.42*dSoft(hair*113.)+dSoft(hair*641.))*dLobe(crawl*11.)*(.58+.87*shock);
      float lift=max(.0,h);
      vec2 air=p+vec2(-.039*sin(9.*lift+.7*t),-.064*t);
      float wind=lightningMist(air,k,t,dx,lift,deck);
      col+=warm*wind*(.33+.91*boil+.6*scorch)*smoothstep(.0,.011,h);
      col+=ice*dSoft(lamella*418.)*(.149+.68*shock+.49*cb.x)*rimLight;
      col+=silk*dLobe((h+.32*dx)*350.)*dLobe(dx*24.)*flare*.54;
    }
    return col;
  }`,h=`  vec3 stormBasin(vec2 p,Passage s,float site){
    float t=s.t;
    float dx=p.x-site;
    float y=p.y;
    float depth=max(.0,.301-y);
    float tau=s.event-.206-.23*s.shift;
    vec2 q=vec2(dx,(y-.164)*2.32);
    float dist=length(q);
    float arrival=tau-dist/(.383*s.spread);
    float impact=pulse3(arrival-.151,.186,.78)*s.weight;
    float reflected=.5+.5*sin((dist+.011*(y-.163))*57.-t*3.47);
    float shoal=dLobe((dist-.113)*8.)*reflected*reflected;
    float wave=impact+shoal*(.15*s.full+.24*s.high);
    float spot=pulse3(tau-.104,.171,.91)*s.weight;
    vec2 uv=vec2(p.x,depth);
    vec4 a=dTap(uv*vec2(13.,63.)+vec2(s.seed-.29*t,.41*t));
    vec4 b=dTap(uv*vec2(37.,186.)+1.48*a.xw+vec2(s.seed+.19*t,-t*.61));
    // Ripple normals at three scales split the reflection into dim troughs
    // and brief, narrow specular peaks. Long waves still carry the image.
    vec2 micro=vec2(uv.x*58.-.44*t+s.seed,depth*233.+.41*t);
    vec4 grain=dTap(micro+1.1*b.wy+.42*a.yw);
    float facet=.62*grain.w+.38*b.y;
    float h=.55*a.y+.332*b.x+.118*grain.r;
    // The advancing pressure front raises broken crests on the same
    // surface as the slower swell; each retains its own outward motion.
    float slant=1.63*(a.g-.5)+1.12*(b.y-.5)+.52*(grain.w-.5);
    float swell=sin(dist*51.-t*3.47+slant);
    float ring=sin(arrival*35.+slant);
    float n=h+.155*(impact*ring+(wave-impact)*swell);
    float facetSlope=.62*grain.g+.38*b.z;
    float rip=dSoft((n-.61)*21.)*(.59+.74*facetSlope);
    float glitter=dLobe((n-.69)*34.)*(.34+.87*b.y);
    float facetLight=dLobe((facet-.65)*14.)*smoothstep(.46,.66,n);
    float glints=dLobe((n+.14*(grain.g-.5)-.716)*47.)*(.23+.77*facet);
    float facetShade=dFall(.22,.65,facet)*smoothstep(.44,.71,n);
    float path=dx+.088*(n-.5)+.049*(a.z-.5);
    float collimation=dLobe(path*(18.+31.*y));
    float ambient=.29+.46*s.full+.25*s.high;
    float focus=dLobe((y-.163)*11.);
    vec3 lake=vec3(.006,.024,.078)+deep*(.28+.66*h);
    lake+=bend*(.1+.43*rip+.46*glitter)*(.49+wave)*ambient;
    float crest=impact*dLobe((ring-.89)*3.1)+(wave-impact)*dLobe((swell-.89)*3.1);
    lake+=ice*crest*(.203+.86*glitter)*(.37+1.05*facetSlope);
    lake+=mix(warm,silk,rip)*collimation*(.255+1.52*spot)*(.093+1.4*glitter+.57*rip)*focus*ambient;
    if(s.full>.0){
      float ribbon=dx+.079*(a.w-.5)+.37*(y-.17);
      lake+=scarlet*dLobe(ribbon*11.)*rip*focus*(.22+.57*spot);
      lake+=silk*dSpot(q*vec2(22.,41.))*(.13+1.37*spot)*(.24+1.3*facet);
      lake*=1.-.437*facetShade;
      float lobe=focus*dLobe(path*11.);
      lake+=mix(ice,silk,lobe)*(.45*glints+.19*facetLight)*(.49+1.51*wave);
      lake+=mix(warm,silk,facet)*lobe*(.34+1.49*spot)*(glints+facetLight);
      float catchLight=dLobe((facetSlope+.15*n-.823)*18.);
      lake+=mix(ice,silk,lobe)*catchLight*(.193+.89*spot*lobe+.58*crest)*smoothstep(.43,.72,n);
      lake*=1.-.237*dFall(.15,.64,facetSlope)*smoothstep(.431,.59,n);
      lake+=warm*lobe*spot*dLobe((n-.506)*36.)*.44;
    }
    if(s.high>.0){
      float rebound=max(.0,tau);
      float plume=.16+.297*rebound-.362*rebound*rebound;
      float wing=dLobe((abs(dx)-rebound*.225)*28.);
      lake+=tmSpray(vec2(p.x-(dx*inversesqrt(dx*dx+.00041))*rebound*.17,y-plume),.11,.22,
        wing*dLobe((y-plume)*27.)*pulse3(tau-.37,.32,.56)*s.weight*1.51,site);
      float draw=path-.109*sin(.98*t+s.seed);
      float twin=dLobe(draw*19.)*focus;
      lake+=mix(warm,silk,glitter)*twin*(.065+.87*glitter+.13*rip);
      lake+=silk*glitter*.43*smoothstep(.54,.79,a.x);
      lake+=ice*tmG((n-.734)*21.)*wave*.81;
      lake+=tmFilm(p+vec2(s.seed,0.),.063,t,22.,.9,.31)*.66;
    }
    if(s.high>.0){
      // Warm glints at the edge of the reflected pressure front.
      float glint=glitter*dLobe((dist-.09)*14.);
      float sheen=smoothstep(.22,.64,a.x)*dLobe(path*8.);
      lake+=silk*(.27+1.13*spot+wave*.83)*glint*sheen;
    }
    return lake;
  }`,n=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float site=uAspect*(s.reach+.032*sin(s.t*.83+s.seed));
    vec3 col;
`,p=`    if(p.y>=.53)col=stormVault(p,s,site);
    else col=stormBasin(p,s,site);
    float mask=smoothstep(.27,.72,p.y);
    float mid=dFall(.025,.206,abs(p.y-.53));
    col=mix(col,vec3(.016,.039,.102)+deep*.18*mask,mid);
    return col*(.605+.188*s.full+.207*s.high)*(.36+.64*smoothstep(.0,.112,p.y));
  }
`,u={waterOptics:a,tidalMedium:o,inkVapour:l,triadMotion:s,stormTints:i,forkedDischarge:r,flexingFilm:c,arcMist:f,stormImpact:d,impactPool:h,contactPlane:n,transferImpact:p};function m(t={}){const e={...u,...t};return`
  ${e.waterOptics}
  ${e.tidalMedium}
  ${e.inkVapour}
  ${e.triadMotion}
${e.stormTints}

${e.forkedDischarge}
${e.flexingFilm}
${e.arcMist}
${e.stormImpact}
${e.impactPool}
${e.contactPlane}${e.transferImpact}`}const w=m();export{w as stormGlass};
