import{Aa as w,Ba as k,Ca as P,Da as T,E as u,Ea as z,d as c,e as n,ea as m,f as d,g as p,h,i as v,wa as g,xa as b,ya as y,za as x}from"./part-FX66MCC4.js";var U=`    float a=uAspect, x=(uv.x-.5)*a, y=uv.y;
    float top=mix(uCard.w,1.,.41), low=mix(.0,uCard.y,.738);
    float depth=step(2.5,uTier), royal=step(3.5,uTier);
    float t=uAge+.85*(1.-exp(-2.5*uAge))+uSeed*17.;
    float back=sin(.69*t+uSeed), side=sin(.94*t+2.1);`,E=`    // Short independent launch, contact, then slower propagation. Only
    // envelopes are multiplied by burst energy. Phase never runs backwards.
    float delay=0.;
    float form=1.;
    if(uB==1.)delay=-.115;
    if(uB==2.){delay=.24*uv.x-.081;form=1.23;}
    if(uB==3.){delay=.19*(1.-y);x+=.018*sin(9.*y+t);}
    if(uB==4.){delay=.12*(1.-uv.x);form=.92+.17*sin(.83*t+5.*y);}
    if(uB==5.){delay=.28*(1.-y);x+=.18*(y-.72);}
    if(uB==6.)delay=.28*y;
    if(uB==7.){delay=.23*(1.-uv.x);x-=.13*a;}
    if(uB==8.){delay=.14*abs(uv.x-.5);form=1.18;}
    if(uB==9.){delay=.34*y;form=1.28;}
    if(uB==10.){delay=.23*y;x+=.034*sin(8.*y-.78*t);}
    if(uB==11.)delay=.15*smoothstep(-.08,.08,x);`,Q=`    float age=max(0.,uAge-delay);
    float strike=.51+.08*depth;
    float contact=dLobe((age-strike)/(.21+.075*royal));
    float wake=dLobe((age-strike-.36)/.43);
    float spread=smoothstep(strike-.12,strike+1.03,age);
    float settle=smoothstep(1.07,2.73,age);
    float approach=.17*dFall(.0,strike,age);
    float k=.56+.18*depth+.26*royal;
    float eb=(.57+.07*royal+.39*contact+.27*wake)*k;
    // At low tiers the two media meet once. At T4 the received impulse
    // changes the boundary again locally after the opening has settled.
    float eddy=settle*dLobe((back-.36)*2.3)*dLobe((x-.13*side)*7.);
    float answer=royal*(.79*wake+.45*eddy);`,Y=`    float x0=x/form;
    vec2 p=vec2(x0,y);
    vec4 field=dTap(vec2(x0*6.4,y*6.)+vec2(.14*t,.12*t)+uSeed*100.);
    vec4 grain=dTap(p*vec2(26.,19.)+field.xy*1.36+vec2(-.17,.025)*t);
    float rough=(field.x-.5)*.054+(grain.y-.5)*.009;
    float anchor=top+.013*back+.022*eddy*depth;
    float landing=low+.015*side-.022*answer*sin(9.*x0+t);
    vec3 c=vec3(.017,.021,.044);
    vec3 product=vec3(0.);
    vec3 fleck=vec3(.82,.77,.57);
    float debris=0.;
    vec2 adv=vec2(0.,.038);`,$=`    // A broad aftershock crosses out of the impact site and becomes
    // isolated residual fronts. It never lights the whole image in phase.
    float lane=x0-.19*a;
    float relay=royal*(wake*dLobe((abs(lane)-spread*.38)*13.)+
      settle*(.16+.58*dLobe(5.*lane+.88*sin(.74*t))));
    // Overdrive travels in the receiving medium, leaving a quieter remnant.
    float send=royal*(.84*wake+.21*settle);
    float drift=spread-.18*settle*(1.+back);
    float lift=.12+.43*contact+.45*relay;
    float halo=.18+.23*depth+.53*royal;`,L=`    float edgeX=1.-smoothstep(.0,.135,min(uv.x-uCard.x,uCard.z-uv.x));
    float freeSide=smoothstep(-.065,.02,max(uCard.y-y,y-uCard.w));
    float space=max(edgeX,freeSide);
    float vignette=.69+.31*dLobe((y-.59)*1.88);
    // Small near-field accents only for the highest tier. No smearing of
    // the inner card region when the reveal begins with a rotated card.
    float far=dDust(p-adv*(.39*t),49.,t,.112);
    float near=royal*dDust(p-adv*t+vec2(.016*back,.0),24.,t,.086);
    c+=product*(.28+.28*depth+lift+.31*royal+.23*answer);
    c+=fleck*debris*halo*(far*.79+near*1.32);
    c*=eb*mix(.27,1.,space)*vignette;
    return c/(1.+.19*max(c.x,max(c.y,c.z)))+vec3(.013,.017,.029);`;function q(e=E){return[U,e,Q,Y,$].join(`
`)}var S=`  // Sun through a small aperture. Angular sampling makes every visible
  // striation point back to that opening, including the faint far rays.
  vec3 dIvory(vec2 q,float t,float crest){
    float h=max(.081,.119-q.y);
    float a=(q.x-.32*q.y)/h;
    vec4 s=dTap(vec2(a*3.2+.14*t,25.+.14*t));
    float folds=.14+.42*s.x*s.x+.44*dTap(vec2(14.*a-.19*t,s.y+.17*t)).x;
    float beams=dLobe(a*1.12)*smoothstep(-.60,-.07,q.y)*dFall(-.046,.029,q.y)*folds;
    float bloom=dSpot(q*vec2(8.,12.));
    float core=dSpot(q*vec2(26.,47.))*(.54+.29*s.y);
    return vec3(1.,.81,.50)*(.28*bloom+.78*beams)+vec3(1.,.97,.82)*core*(.49+.49*crest);
  }`,D=`  // Near and far folds of water are refracted through one another. The
  // two highlights cross at different speeds, not a sliding noise field.
  vec3 dTide(vec2 p,float t,float crest){
    vec4 swell=dTap(p*vec2(7.,15.)+vec2(-.47,.11)*t);
    vec2 bend=(swell.yz-.5)*.055;
    vec4 shallow=dTap((p+bend)*vec2(21.,43.)+vec2(.45,.26)*t);
    vec4 deep=dTap((p-.42*bend)*vec2(12.,22.)+vec2(-.16,.22)*t);
    float hi=dSoft((shallow.x+.32*deep.y-.64)*13.);
    float foc=dSoft(10.*(deep.x-.43+.25*(swell.w-.5)));
    float body=.15+.58*swell.y+.24*foc;
    return vec3(.027,.28,.51)*body+vec3(.12,.59,.74)*(.12*hi+(.62+.28*crest)*hi*foc)
      +vec3(.37,.67,.72)*dLobe((swell.w-.5)*6.)*.16;
  }`,X=`  // Motion above hot fissures accelerates as a plume narrows.
  vec3 dBurn(vec2 p,float t,float crest){
    vec4 fuel=dTap(p*vec2(13.,5.)+vec2(.24,-.93)*t);
    vec4 tongues=dTap(p*vec2(33.,11.)+vec2(-.54,-1.65)*t+1.9*(fuel.xy-.5));
    float lift=sat(fuel.y*.68+fuel.x*.14+tongues.w*.4-.16+crest*.13);
    float a=lift*lift;
    return vec3(.95,.13,.026)*a+vec3(1.,.55,.08)*(a*a+.18*lift)
      +vec3(1.,.89,.58)*a*a*a*.72;
  }`,V=`  // New growth gets its highlights at branching junctions. The network is
  // stationary; the sap travels through it, then light crosses its canopy.
  vec3 dSap(vec2 p,float t,float crest){
    vec4 land=dTap(p*vec2(9.,5.)+.8);
    vec4 camb=dTap(p*vec2(26.,8.)+2.2*land.yz);
    vec4 leaf=dTap(p*vec2(54.,32.)+1.4*camb.xy+vec2(.23*sin(t+3.*p.y),0.));
    float vein=dSoft(16.*(camb.y-.51+.27*(land.w-.5)));
    float charge=.5+.5*sin(28.*p.y+6.*land.x-1.6*t);
    float bud=smoothstep(.47,.91,leaf.w*.55+camb.x*.45+.09*charge);
    return vec3(.017,.305,.156)*(.14+.76*land.w+.46*bud)+vec3(.32,.56,.14)*bud*bud
      +vec3(.94,.84,.37)*vein*(.066+charge*charge*(.33+.29*crest))*(.4+.6*leaf.x);
  }`,G=`  // Matte interior and a receding, flaking margin. Only the exposed
  // underlayer scatters colour, so adding black mana actually removes light.
  vec3 dChar(vec2 p,float t){
    vec4 s=dTap(p*vec2(9.,13.)+vec2(.07,.14)*t);
    vec4 f=dTap(p*vec2(45.,29.)+s.xy*2.8);
    float chip=dLobe((s.w+.21*f.x-.58)*11.);
    return vec3(.018,.009,.032)+vec3(.21,.078,.255)*chip*(.18+.45*f.z)
      +vec3(.13,.082,.17)*smoothstep(.35,.86,s.y)*(.32+.68*f.y);
  }`;var W=`  // Same dark maria, bright rim and terminator in all three images.
  vec3 inkMoon(vec2 delta,float size,float seed){
    vec2 p=delta/size;
    float r2=dot(p,p);
    float z=sqrt(max(.0,1.-r2));
    float sky=.18*exp2(-r2*.31)+.069*exp2(-r2*.073);
    vec3 c=vec3(.32,.71,1.)*sky;
    if(r2<1.13){
      vec4 craters=dTap(3.1*p+seed);
      float sea=dTap(10.3*p+craters.xy*1.8).w;
      float maria=.41*craters.w+.32*craters.z+.27*sea;
      float phase=smoothstep(-.33,.52,dot(vec3(p,z),vec3(-.67,.25,.70)));
      vec3 body=mix(vec3(.063,.105,.242),vec3(.87,1.05,1.13),phase);
      body*=.69+.39*maria+.18*smoothstep(.26,.57,maria);
      body+=vec3(.46,.82,1.)*dLobe((r2-.937)*8.2)*(.24+.38*phase);
      c+=body*dFall(.915,1.05,r2);
    }
    return c;
  }`,j=`  // On narrow screens the resting card nearly fills the water column.
  // Run the first bend across the reflection before diving beside the card.
  float inkBank(){
    return clamp(uCard.x*.74-.009,.044,.115);
  }
  float inkTrack(float depth,float origin,float seed){
    float leave=smoothstep(.0,.124,depth);
    float arrive=smoothstep(.584,.793,depth);
    float flank=.047+.008*sin(22.*depth+seed)+.006*sin(depth*9.-seed);
    if(uTier<3.5){
      leave=smoothstep(-.006,.053,depth);
      flank=.54*inkBank()+.61*(flank-.047);
    }
    return mix(mix(origin,flank,leave),.41+.104*sin(seed),arrive);
  }`,_=`    // Fall under drag. New wisps are born only after the last wake is gone.
    float returnTime=4.69+.46*cos(seed);
    float lap=mod(max(.0,t-3.15),returnTime);
    float sub=step(3.15,t);
    float age=mix(t-t1,lap-.64,sub);
    float run=max(.0,age);
    float slip=run*run/(.275+run);
    float endDepth=.117+.41*full+.232*royal;
    float front=min(endDepth,slip*(.285+.204*full+.154*royal));
    float release=smoothstep(1.31,2.21,age);
    float bleed=smoothstep(-.11,.33,age)*dFall(1.58,2.55,age);
    float stain=mix(entry*dFall(t1+1.74,t1+2.48,t),.69*bleed,sub);
    float loss=mix(pull*dFall(2.07,3.12,t),bleed*.48,sub);
    float lost=loss*(.48+.31*full+.21*royal);`,ee=`    // The waterline refracts a fixed, off-axis sky. The vertical inversion
    // uses the local water height, including its slight rocking slope.
    if(y>.744){
      vec2 sky=vec2(dx,y-.949);
      vec3 air=vec3(.012,.023,.088)+vec3(.11,.247,.428)*light;
      air+=vec3(.14,.49,.8)*dLobe((py+.009)*46.)*(.2+.58*cloud.g);
      air+=inkMoon(sky,radius,seed)*(.77+.37*royal);
      air+=blue*dLobe(sky.y*75.)*haze*(.2+.42*charge);
      float veil=smoothstep(.39,.81,cloud.z+.17*cloud.y);
      air+=dusk*veil*(.21+.42*cloud.x);
      air+=pearl*sparks*.41;
      float water=max(py,.0);
      float lens=1./(.51+water*5.4);
      vec2 ripple=vec2(dx*9.3,water*117.)*lens;
      vec4 a=dTap(ripple+vec2(seed+.238*t0,-.67*t0));
      vec4 b=dTap(ripple*vec2(2.41,3.21)+a.xy*1.22+vec2(-.47*t0,-1.34*t0));
      vec4 h=dTap(ripple*vec2(5.7,6.3)+b.wy*.82+vec2(.26*t0,-1.58*t0));
      float w=(a.x-.5)*.61+(b.y-.5)*.29+(h.z-.5)*.10;
      float spread=water*(.63+1.35*charge);
      float flicker=smoothstep(.34,.78,a.w*.48+b.z*.35+h.r*.17);
      vec2 q=vec2(dx+spread*w,py-sep+.016*(b.w-.5)+.009*w);
      float trace=dLobe(q.x*23.)*(.34+.66*dLobe((water-.05)*15.));
      float broken=dLobe((w+.059)*19.)*flicker;
      float pullZone=dFall(.015,.109,abs(dx+.015*w));
      float dragged=lost*pullZone;
      vec3 image=inkMoon(q,radius,seed)*(.52+.57*flicker);
      // A short-lived hollow in the image, with the displaced, broken
      // highlight moving along its rim. The moon itself remains fixed.
      if(royal<.5){
        float peel=smoothstep(.0,.066,front);
        float rimX=mix(origin,.54*inkBank(),peel);
        float hollow=smoothstep(-.08,.16,age)*dFall(.52,.92,age)*(1.-.64*sub);
        float ridge=py-.049-.023*peel-.016*w;
        float pocket=dLobe((x-rimX)*s*27.)*hollow;
        dragged+=.52*pocket*dLobe(ridge*52.);
        image*=1.-(.79-.36*full)*hollow*peel;
        image+=pearl*pocket*dLobe((ridge+.014)*105.)*(.64+1.32*flicker);
      }
      image+=pearl*trace*(.098+.87*broken+.26*dLobe(w*9.));
      vec3 sea=mix(vec3(.027,.098,.20),vec3(.053,.321,.511),flicker)*(.36+.62*haze);
      sea+=blue*broken*(.32+.68*haze);
      sea+=pearl*haze*dLobe((py+.0012+.003*w)*510.)*.64;
      sea*=1.-.82*dragged;
      sea+=image*(1.-lost);
      float mask=smoothstep(-.002,.002,py+.0026*w);
      c=mix(c,mix(air,sea,mask),smoothstep(.747,.812,y-.012*w));
    }`,te=`    if(y<.909&&abs(dist)<.26){
      float z=depth-front;
      float focus=dLobe(z*14.);
  

      float phase=depth*14.-t*.96+seed;
      float press=bleed*focus*(1.-.48*sub);
      float width=.027+.017*full+.012*royal+.024*press+.022*abyss;
      float curl=.014*sin(phase)+.009*sin(phase*2.17+.37*t)+.018*sin(23.*depth-1.48*t+seed)*abyss;
      if(royal<.5){
        float bank=smoothstep(.018,.09,depth);
        float channel=min(1.,inkBank()*s*16.);
        width*=mix(1.,.31+.54*channel,bank);
        curl*=mix(1.,.23+.47*channel,bank);
      }
      vec2 flow=vec2((dist+curl)*17.,(depth-.103*t0)*7.9+seed);
      // The advancing edge curls around two shoulders. A dying pocket
      // loses its spin locally without ever rewinding the stream.
      vec2 cap=vec2(dist,z)/width;
      vec2 eddy=cap-vec2(.74*sign(cap.x),-.34);
      float roll=2.36*press*exp2(-dot(eddy,eddy)*1.4);
      flow+=vec2(eddy.y*cap.x,-eddy.x*cap.x)*roll;
      vec2 fluid=flow+vec2(.13*t,.0);
      vec4 whorl=dTap(fluid*1.41);
      flow+=vec2(whorl.g-.5,.5-whorl.w)*(.41+.64*abyss);
      vec4 fold=inkCloud(flow);
      vec4 dye=dTap(2.8*flow+2.22*fold.xy);
      vec4 line=dTap(5.23*flow+2.42*fold.zy);
      float fil=(fold.y-.5)*1.02+.24*(dye.z-.5)+.11*(line.w-.5);
      float rho=abs((dist+curl)/width+fil);
      float capY=z+.084*(fold.w-.5)-.022*dye.y;
      float reach=dFall(.01,.127,capY)*smoothstep(-.061,.016,depth+.04*(dye.r-.5));
      float crown=1.-smoothstep(.66,1.23,rho);
      float veil=reach*mix(stain,1.,press)*(.63+.37*full);
      veil+=.27*rest*smoothstep(.02,.26,depth)*dFall(.56,.88,depth);
      veil*=.22+.78*smoothstep(-.02,.096,depth+.02*(fold.y-.5))+.43*lost*dFall(.02,.096,depth);
      veil*=dFall(.18,.246,abs(dist));
      float contour=dLobe((rho-.87)*4.)+.33*dLobe((rho-1.33)*7.);
      float detail=(.56+.44*line.w)*(.13+.87*dye.y);
      float shade=sat(veil)*sat(crown+contour*.46);
      c=mix(c,vec3(.003,.0017,.022)+vec3(.045,.008,.081)*detail,shade);
      c+=veil*dusk*(contour*detail*.88+.36*dLobe((fil+.13)*14.)*crown);
      c+=blue*veil*contour*dLobe((fil+.051)*12.)*detail*(.72+press);
      c+=pearl*veil*dLobe((rho-1.05)*22.)*dye.x*(.07+.18*press);
      // The image stretches and then leaves the original line of sight.
      float carry=smoothstep(.05,.40,age)*dFall(1.42,1.98,age)*(1.-sub*.60);
      carry*=1.+(1.-royal)*(.81-.47*full)*dFall(.4,.97,age);
      float ring=1.-.43*sub;
      // Elongate glints down the stream. Break them across successive
      // water facets at the bottom, keeping the same blue-white radiance.
      float span=(.076+.17*shatter)*ring;
      float axis=dist+curl*.49+.012*fil;
      vec4 flake=dTap(vec2(axis*38.,depth*134.-slip*47.)+fold.wy*1.13);
      vec4 grain=dTap(vec2(axis*95.,depth*293.-slip*136.)+flake.xy*.71);
      float dazzle=smoothstep(.29,.87,.47*flake.x+.24*dye.x+.29*grain.z);
      float halfW=(.015+.024*abyss+.009*royal+.091*shatter)*ring;
      float footprint=dLobe((axis+.021*(flake.y-.54))/halfW)*dLobe(z/span);
      float strand=dLobe((axis+.023*fil+.011*(grain.y-.5))*137.)*dLobe(z/(span*1.54));
      float streak=footprint*(.14+.92*dazzle*dazzle)+strand*(.13+.41*flake.z);
      float glints=footprint*dLobe((flake.x-.49)*17.)*(.35+.86*dazzle);
      c+=carry*(pearl*(streak+.38*glints)+blue*footprint*.45)*(.51+.38*full+.42*royal)*dFall(.152,.206,abs(dist));
      c+=pearl*press*contour*detail*dLobe(z*31.)*.58;
    }`,ae=`    if(y<.34&&full>.5){
      vec2 floorP=vec2((x-well)*s,y-.115);
      vec4 bed=inkCloud(floorP*vec2(9.,37.)+vec2(seed+.127*t,-.14*t));
      float glow=abyss*(.12+.36*plunge+.12*rest)*dFall(.27,.339,y);
      float glimmer=dLobe((bed.r+.2*bed.y-.57)*25.);
      float splinter=dDust(deep+vec2(.017*sin(.49*t+seed),-.028*t),31.,t,.163);
      c+=glow*(vec3(.032,.18,.35)+dusk*glimmer*.48)*(.43+.95*bed.w);
      c+=pearl*glow*(.47*glimmer*bed.y+.89*splinter);
      vec2 burst=vec2(floorP.x,(floorP.y+.042)*1.77);
      float radiusOut=length(burst);
      float scatter=dLobe((radiusOut-.285*release)*10.)*dFall(.237,.34,y);
      vec4 facet=dTap(vec2(burst.x*17.,burst.y*56.)-2.2*bed.zy);
      float fans=dTap(vec2(burst.x*43./(.5+abs(burst.y)*6.),.28*t+seed)).g;
      c+=plunge*(blue*(.31+.41*bed.w)+pearl*(glimmer*.54+splinter*1.73))*scatter;
      c+=plunge*scatter*vec3(.41,.81,1.)*pow(.1+.78*fans,3.)*(.27+1.38*facet.g);
      c+=pearl*royal*dDust(deep+vec2(0.,-.048*t),47.,t,.091)*abyss*(.28+plunge);
    }`;function oe(e={}){return`  vec3 inkScene(vec2 uv){
    float full=step(2.5,uTier),royal=step(3.5,uTier);
    float seed=6.283185*uSeed;
    float s=uAspect;
    float flip=(uB==5.||uSeed>.40)?-1.:1.;
    float x=.5+(uv.x-.5)*flip,y=uv.y;
    float speed=uB==1.?1.16:uB==4.?.91:1.;
    float t=uAge*speed;
    float t0=t+.21*(1.-exp(-2.4*t));
    float origin=.248+.068*sin(1.7*seed)+.087*step(10.5,uB);
    float dx=(x-origin)*s;
    float level=.896+.022*(x-origin)+.0023*sin(7.*x-1.06*t+seed);
    float py=level-y;
    float radius=.020+.007*full+.009*royal;
    float sep=.949-level;
    float depth=.842-y;
    float t1=.56+.08*sin(seed);
    float pull=smoothstep(t1,t1+.62,t);
    float charge=dLobe((t-t1)*5.8);
    float entry=smoothstep(t1-.07,t1+.48,t);
    float rest=smoothstep(2.62,3.69,t);
${e.fallUnderDrag??_}
    vec2 p=vec2(x*s,y);
    vec3 pearl=vec3(.66,.947,1.);
    vec3 blue=vec3(.067,.48,.805);
    vec3 dusk=vec3(.34,.119,.61);
    vec4 cloud=inkCloud(p*vec2(5.,10.)+vec2(.14*t0,seed+.04*t));
    float shine=.38+.35*full+.27*royal;
    float haze=dLobe(dx*5.7);
    float light=haze*(.27+.58*cloud.r);
    float sparks=dDust(p-vec2(.003*t,.016*t),44.,.61*t,.091);
    vec3 c=vec3(.008,.013,.048)+vec3(.023,.087,.15)*cloud.b;
${e.waterMirror??ee}
    // A rolling column of ink. Light is removed from the water where
    // pigment thickens. The same current carries a displaced moon fragment.
    float path=inkTrack(depth,origin,seed);
    float dist=(x-path)*s;
    float abyss=dLobe((y-.124)*6.9);
    float above=dFall(.735,.87,y);
    vec2 deep=vec2((x-.46)*s,y);
    float ang=(dx+.031)/max(.076,.98-y);
    float ray=dTap(vec2(ang*16.+.17*t,.22*t+seed)).x;
    c+=above*(vec3(.014,.102,.172)+blue*(.033+.19*ray*ray)*dLobe(ang*1.7))*(.51+.64*cloud.r);
    c+=above*dusk*abyss*(.13+.24*cloud.w)*full;
    c+=pearl*sparks*above*(.18+.24*full+.14*royal);
    float plunge=dLobe((age-1.49)*4.36)*royal*(1.-.60*sub);
    float shatter=smoothstep(1.24,1.84,age);
    float well=inkTrack(endDepth,origin,seed);
${e.pigmentDescent??te}
${e.settledLight??ae}
    return c*shine*(.67+.33*smoothstep(.0,.153,y));
  }`}var R=oe();var O=`
${x}${W}
${j}
${R}
`;var J=`
  float lilyTime(){return uAge*(uTier<2.5?1.52:uB==1.?1.096:uB==9.?.946:1.);}
  float lilySeat(){return clamp(uCard.w+.027,.799,.854);}
  float lilySpace(){return min(.20,1.-lilySeat());}
  float lilyLift(float t){return smoothstep(.97,2.41,t)*step(3.5,uTier);}
  float lilyPulse(float t){
    float a=(t-1.28)*3.24,b=(t-2.42)*3.05;
    return .63*exp2(-a*a)+step(3.5,uTier)*exp2(-b*b);
  }
`,Z=`
  // Rotate each octave. The advancing shadow breaks along its own contour,
  // leaving a thin illuminated surface on the high side.
  vec4 lilyVapour(vec2 p,float t){
    mat2 rot=mat2(1.52,-1.61,1.61,1.52);
    vec4 a=dTap(p+vec2(.057*t,.043*t))-.5;
    vec4 b=dTap(rot*p+1.59*a.zw-vec2(.016*t,.089*t))-.5;
    vec4 c=dTap(rot*rot*p+1.66*b.zw+1.74*a.zw+.102*t)-.5;
    vec4 d=dTap((p*rot+.38*a.wz)*rot*rot+c.rg*1.4-.064*t)-.5;
    return .452*a+.316*b+.173*c+.099*d;
  }
    // Light refracted through a growing fold. A fold only lights up
  // where another one meets it. Work in screen heights.
  void veilPetal(inout vec3 c,inout float load,vec2 p,vec2 tip,float bow,float width,
          float key,float power,float open,float white,float t){
    float span=max(.001,length(tip));
    vec2 axis=tip/span;
    float u=dot(p,axis)/span;
    if(u<=0.||u>=1.)return;
    float l=4.*u*(1.-u);
    float v=dot(p,vec2(-axis.y,axis.x))-bow*l;
    // Curled midline of the original pod. The outer field falls away
    // instead of ending in a fixed botanical contour.
    float wide=width*sqrt(l)*(.52+.79*u)*(.78+.22*l);
    float h=v/max(.0001,wide);
    if(abs(h)>2.)return;
    float w=.034*t;
    float z=h+l*(.14*sin(5.2*u+key+w)+.09*sin(3.*h+4.*u));
    float vein=z*8.+key+.58*sin(5.*u+z*1.72);
    vec4 n=dTap(vec2(vein,3.2*u+key-w));
    vec4 grain=dTap(vec2(vein*3.+n.x,8.4*u+key-w*2.));
    float edge=abs(z)+.098*(n.g-.5)+.034*(grain.x-.5);
    float film=dFall(.56,1.04,edge)*smoothstep(.0,.16,u)*dFall(.78,1.,u);
    float lip=dLobe((z-.48*sin(4.*u+key))*3.1);
    float fold=.49+.51*sin(4.*u+1.84*z+key);
    float groove=.5*n.y+.31*grain.y+.19*n.z;
    float side=.18+.42*fold+.17*u+.26*groove;
    float taper=smoothstep(.0,.21,u)*dFall(.72,1.,u);
    float line=dLobe((edge-.825)*21.)*taper;
    float haze=dLobe((edge-.804)*5.36)*taper;
    float light=(.18+.63*side+.09*groove)*film;
    float heat=dLobe((u-open*1.61+.14)*4.);
    vec3 shell=mix(vec3(.018,.184,.118),vec3(.309,.843,.18),fold*fold);
    vec3 silk=mix(vec3(1.,.504,.062),vec3(1.,.992,.714),smoothstep(.08,.61,u+.31*fold));
    silk=mix(silk,vec3(.224,.681,.211),.81*smoothstep(.61,.98,u));
    float contact=smoothstep(.055,.68,load);
    vec3 color=mix(shell,silk,white*(.12+.88*contact));
    float near=.17*line+.09*haze;
    vec3 inward=vec3(1.,.971,.787)*(.49*line+.17*lip*film+.18*haze+.16*grain.z*film);
    c*=1.-.25*film*min(1.,power);
    c+=power*(color*(.52*light+.45*near)+inward*(.14+1.08*contact+.35*heat)+shell*near);
    load+=power*(.54*film+.27*haze+.21*line);
  }

  vec3 openLight(vec3 c,vec2 p,float t,float full,float high,float breath){
    float a=uAspect;
    float hr=lilySpace();
    float k=uSeed*6.28;
    float release=smoothstep(.04,.99,t);
    float bloom=smoothstep(.54,1.75,t);
    float join=smoothstep(1.18,2.48,t)*high;
    float flash=lilyPulse(t);
    float force=(.42+.22*full+.24*high+.116*breath);
    if(p.y>-.38){
      vec3 sky=c;
      float charge=0.;
      vec2 q=vec2(p.x, p.y*.181/hr);
      float span=min(.567,a)*(.84+.16*full);
      for(int j=0;j<2;j++){
        float dir=j==0?-1.:1.;
        float wind=sin(.79*t+dir+k);
        float greet=smoothstep(.138+.108*dir,1.16+.11*dir,t);
        vec2 tip=vec2(dir*span*(.431+.352*greet),-.231+.324*greet+.018*wind);
        veilPetal(c,charge,q,tip,dir*-.151,.073,dir+k,force*greet,greet,.0,t);
      }
      for(int i=0;i<7;i++){
        if(i>=3&&full<.5)break;
        if(i>=5&&high<.5)break;
        float j=float(i),e=floor((j+1.)*.5)/3.;
        float dir=mod(j,2.)<.5?1.:-1.;
        float key=j*2.41+1.38;
        float wind=sin(.86*t+key+k);
        float f=smoothstep(.43+.21*(1.-e),1.36+.357*(1.-e),t);
        float ext=e*(.052+.344*f+.025*wind+.102*join);
        vec2 tip=vec2(span*dir*ext,.071+.048*f+.038*join-.106*e*e*f+.009*wind);
        veilPetal(c,charge,q,tip,dir*(.009-.046*e*f),(.047+.016*e)*(.32+.68*f),key,
          force*(.81+.217*flash+.18*join)*f,f,.18+.21*bloom+.61*join,t);
      }
      for(int j=0;j<2;j++){
        float dir=j==0?-1.:1.;
        float f=smoothstep(.52+.19*dir,1.89+.14*dir,t);
        vec2 tip=vec2(dir*span*(.28+.343*f),-.165+.194*f+.014*cos(k+t+dir));
        veilPetal(c,charge,q,tip,-dir*(.049+.076*f),.11,dir*3.7,force*f,f,.48,t);
      }
      float surge=dLobe((t-2.27)*3.45)*high;
      float bank=dLobe((q.y+.92*q.x*q.x-.010)*39.)*dLobe(q.x*6.66);
      c+=vec3(1.,.881,.52)*bank*(.44*surge+.089*join);
      float band=dLobe(q.y*196.)*dLobe(q.x*6.19);
      c+=vec3(1.,.874,.524)*band*bloom*(.037+.164*flash);
      float cradle=dSpot(q*vec2(15.,34.));
      float heart=dSpot((q-vec2(.0,.025))*vec2(35.,51.));
      c+=vec3(1.,.67,.16)*cradle*bloom*(.21+.23*flash+.106*join);
      c+=vec3(1.,.96,.72)*heart*bloom*(.34+.24*flash+.32*join);
      c=mix(sky,c,smoothstep(-.37,-.11,p.y));
    }
    return c;
  }

  vec3 lotusScene(vec2 uv){
    float t=lilyTime(),k=5.14*uSeed;
    float high=step(3.5,uTier),full=step(2.5,uTier);
    float x=(uv.x-.5)*uAspect,y=uv.y;
    float breath=.5+.5*sin(t*.96+k+.32*sin(.41*t));
    float first=smoothstep(.07,.89,t),heart=smoothstep(.54,1.51,t);
    float lift=lilyLift(t),flash=lilyPulse(t);
    float rayPower=.14*first+.26*heart+.28*lift+.4*flash+.067*breath;
    float root=lilySeat();
    float sun=root+.056;
    vec2 light=vec2(x,y-sun);
    float r=length(light);
    // Both the light and its occlusion are evaluated before the folds.
    vec3 gold=vec3(1.,.574,.204),ivory=vec3(1.,.94,.671);
    vec3 green=vec3(.074,.315,.155);
    vec2 dir=light/max(.006,r);
    float depth=sun-y;
    vec2 air=vec2(x,y)*vec2(4.6,4.27)+vec2(k+.031*t,-t*.024);
    vec4 farAir=dTap(air);
    vec4 mist=dTap(air*2.1+farAir.rg*1.12);
    vec4 wisp=dTap(air*5.46+mist.xz*.81);
    float m=farAir.w*.51+mist.r*.33+wisp.b*.16;
    float open=1.-smoothstep(.12,.74,abs(depth));
    vec3 c=vec3(.002,.023,.022)+vec3(.012,.087,.063)*m;
    c+=vec3(.025,.226,.126)*(.27+.52*open)*smoothstep(.28,.776,m);
    // Test the ray against the opaque receptacle before adding any
    // direct light. The umbra continues to the bottom of the viewport.
    float below=smoothstep(.0,.035,depth);
    float cone=abs(dir.x);
    float aperture=smoothstep(.71+.16*first,.998,cone);
    float visibility=1.-below*(1.-aperture);
    float spill=smoothstep(root-.019,root+.089,y);
    float spread=1.+4.73*max(.0,depth);
    float vault=dLobe(x*6.56/spread);
    vec2 radii=dir*vec2(11.,8.)+vec2(.18*sin(.77*t),k);
    vec4 band=dTap(radii);
    vec4 filament=dTap(3.68*radii+band.zw*.61);
    float rays=pow(.69*band.g+.31*filament.w,2.);
    float passage=vault*(.118+.29*rays)*(.58+.42*m);
    c+=mix(green,gold,.16+.39*open)*rayPower*visibility*passage*(.27+1.11*open);
    float glow=dSpot(light*vec2(6.,9.3));
    c+=mix(green,gold,.17+.48*heart)*glow*spill*(.1+rayPower*.264);
    c+=gold*rayPower*.11*spill*dLobe((y-root-.021)*24.);
    c+=ivory*rayPower*.056*spill*dSpot(light*vec2(16.,21.));
    if(y>.26){
      vec4 frond=lilyVapour(vec2(12.*x+1.62*(y-.5),10.*y+k),t);
      float s=smoothstep(.36,.72,y)*smoothstep(.059,.213,abs(x));
      float lace=smoothstep(-.25,.32,frond.w+.63*frond.y);
      c+=vec3(.049,.211,.124)*s*lace;
      c*=1.-.58*s*(.32+lace);
    }
    // A single projected path in the cloud bank below. A delayed vein
    // of warm light travels through the far folds, never over the text.
    if(y<.46){
      vec3 beneath=c;
      float a=abs(x);
      float d=.133+1.04*x*x;
      float echo=smoothstep(1.64,2.68,t)*high;
      float b=(t-2.66-1.52*a)*3.;
      float wave=exp2(-b*b)*high;
      vec2 coord=vec2(x*10.5,(y-d)*20.)+k;
      vec4 n=lilyVapour(coord,t);
      vec4 m2=lilyVapour(coord*vec2(3.36,3.13)+n.rg*2.11,t*.91);
      float base=y-d+.104*n.g+.056*m2.b+.037*mist.r-.023;
      float ridge=base+.024*m2.x+.011*n.x;
      float flank=smoothstep(-.039,.02,base);
      float crown=dLobe(ridge*36.);
      float rim=dLobe((ridge-.007)*153.);
      float surge=.19+.41*echo+.36*wave+.06*breath;
      float shine=(.089+.286*heart+.72*surge);
      float road=smoothstep(.011,.197,abs(x));
      float veil=dLobe((y-d-.042)*12.);
      vec3 depths=vec3(.003,.045,.044)+vec3(.017,.167,.095)*(.49+n.z+.47*m2.g);
      vec3 bank=vec3(.048,.271,.174)*(.73+.67*n.g+m2.b)*flank;
      float vapor=dLobe((ridge+.046)*63.)*smoothstep(-.23,.25,n.z);
      vec3 crest=mix(vec3(.198,.534,.328),gold,.19+.68*road);
      vec3 corona=crest*(crown*(.26+1.12*m2.g+.37*n.w)+rim*(.25+.72*n.z));
      vec3 sunrise=gold*road*veil*shine*(.084+.41*n.z+.154*m2.b)*(.4+.61*flank);
      c=mix(depths,c,flank)+shine*(corona+bank*.72*veil+sunrise+.45*crest*vapor);
      c+=vec3(.187,.407,.133)*shine*veil*(.59+.67*n.g)*flank;
      c*=(.31+.69*smoothstep(.008,.127,y))*(.62+.32*road);
      c=mix(c,beneath,smoothstep(.29,.45,y));
    }
    return openLight(c,vec2(x,y-root-.012),t,full,high,breath)*(.61+.23*full+.16*high);
  }
`;var le=`    float fireAt=.68;
    float rise=smoothstep(.06,.62,age);
    float ignition=tmG((age-fireAt)/.225);
    float recoil=tmG((age-1.22)/.44);
    float breathe=smoothstep(1.65,3.36,age);
    float pocket=.5+.5*cos(1.39*age+seed+1.42*sin(.496*age+seed));
    float heat=(.23+.36*full)*rise+1.06*ignition+.31*recoil+
      high*(.52*ignition+.32*recoil)+breathe*(.11+.38*high)*pocket*pocket;
    float halfW=uAspect*.5;
    float hx=origin+halfW*(.047*sin(t*1.18)+.092*breathe*sin(t*.74));
    // The ejected water keeps the position the vent had at launch.
    float emitted=origin+.047*halfW*sin((.965+seed)*1.18);
    if(uB==2.)emitted+=.15*uAspect*(sin(.9126+.19*seed)-sin(1.69*age+.19*seed));
    float dx=x-hx;
    float radius=sqrt(dx*dx+.00016);
    float shock=age-.55-radius*1.88;
    float lip=tmG(shock*7.2);
    // Distance is measured from a stable far bank. A pressure front can
    // break at the vent without carrying the entire foreground along.
    float base=uCard.y*.68;
    vec2 w=tmWave(x,t,.17+.21*lip);
    float heave=(.0019*heat+.001*ignition)*tmG(dx/.033)+.0019*lip;
    float sy=base+.22*w.x+heave;
    float h=y-sy;
    float accent=tmG(dx/(.051+.024*full+.013*high));
    float prism=smoothstep(.02,.68,abs(w.y));
    float sky=smoothstep(-.008,.005,h);`,re=`    if(h<.006){
      // Project the foreground into a horizontal plane. Ripples have
      // independent velocities in metres, and grow closer towards the vent.
      float d=base-y+.016;
      float z=.084/(.084+d);
      vec2 water=vec2(x*z,.57*(.80-z));
      vec2 delta=water-vec2(.80*mix(emitted,hx,breathe),0.);
      float r=sqrt(dot(delta,delta)+.00006);
      float travel=r*(2.21+.72*r);
      float arrive=age-.54-travel;
      float waveAge=age-2.31*r;
      float pulse=.5+.5*cos(1.39*waveAge+seed+1.42*sin(.496*waveAge+seed));
      float kick=tmG(12.25*arrive);
      float wake=tmG(5.7*(arrive-.26));
      float echo=sin(47.*r-4.25*age+seed);
      float wavelet=tmG((1.-echo)*4.8)*breathe*(.23+.77*pulse);
      vec2 radial=delta/r;
      vec2 uv=water*vec2(30.,39.);
      uv-=radial*(.39*kick-.14*wake+.091*wavelet);
      vec4 swell=dTap(uv*.34+vec2(.17,-.27)*t);
      vec4 slope=dTap(uv+vec2(-.22,-.56)*t+1.06*swell.rb);
      vec4 rip=dTap(uv*vec2(2.12,1.95)+vec2(.42,-.91)*t+.78*slope.rb);
      vec4 chop=dTap(uv*vec2(5.,4.)+vec2(-.5,-1.36)*t+1.22*rip.xy);
      vec2 n=.30*(swell.xy-.5)+.32*(slope.gb-.5)+.25*(rip.br-.5)+.15*(chop.ra-.5);
      float bend=sin(4.3*uv.y-2.16*t+4.1*swell.g+.91*slope.r+.47*uv.x);
      n.y+=.105*bend;
      n+=radial*(.23*kick-.091*wake+.039*wavelet);
      float front=kick+high*.29*wake+.43*wavelet;
      // Only the near facets need fine capillaries. Fade them out in
      // the distance before they can shimmer at sub-pixel wavelengths.
      float nearSide=smoothstep(.034,.125,d);
      float capillary=sin(11.42*uv.y+1.98*uv.x-3.64*t+4.31*slope.b+3.18*rip.g);
      float face=n.y+.045-.13*z+.049*nearSide*capillary;
      float path=dx*z+.31*n.x+.012*(chop.g-.5);
      float sun=tmG(path/(.014+.019*z+.004*heat));
      float beam=tmG((face-.075)*8.6);
      float horizon=smoothstep(-.005,.051,d);
      float facet=tmG((face-.126)*(13.+10.*horizon));
      float facing=smoothstep(-.13,.09,face);
      float spec=tmG(path/.016)*facet;
      float fresnel=clamp(.41+.47*z+.98*n.y,.06,1.);
      float twinkle=smoothstep(.21,.74,chop.g+.17*rip.z);
      vec3 lake=deep+vec3(.012,.083,.153)*(.22+.97*swell.b+.59*face);
      vec3 skyBlue=mix(vec3(.025,.23,.46),vec3(.068,.42,.76),smoothstep(.02,.71,slope.r));
      lake+=fresnel*(skyBlue*(.14+.43*beam+.32*front)+vec3(.41,.78,1.)*
        (.31*facet+.12*beam)*twinkle*(.40+.28*horizon));
      float lamp=heat/(.84+.41*heat);
      vec3 reflection=kiln*(.17+.58*beam)+vec3(1.,.53,.18)*(.52*beam+1.13*facet);
      lake*=1.-.37*lamp*sun;
      lake+=lamp*(sun*reflection*facing+white*spec*(1.01+1.54*twinkle)+kiln*.14*tmG(dx*9.)*z);
      // Aerated caps catch the source as the pressure front runs outwards.
      float foam=smoothstep(.40,.79,.61*chop.w+.39*rip.g+.14*facet);
      float comb=tmG((arrive-.093+.078*(slope.r-.5))*52.)*smoothstep(.47,.74,rip.r);
      float edge=arrive-.038+.085*(rip.z-.5)+.041*(chop.x-.5)+.047*(slope.g-.5);
      float line=tmG(edge*28.);
      float run=tmG((edge+.12)*12.6);
      float salt=tmG((h+.009+.006*(slope.g-.5))*136.);
      vec3 crest=mix(vec3(.41,.78,1.),white,tmG(dx*10.));
      float foamLift=foam*(.45+.67*full+.61*high)*(.24+.76*chop.z);
      lake*=1.-.55*run;
      lake+=crest*(foamLift*(salt*(.33+.61*lip+.68*accent*heat)+1.36*line+.30*front)+.16*line+.72*comb*high);
      lake+=blue*front*(.21+.29*rip.y)*(.48+high*.61);
      // Resolve the whitecaps only in the near field. Fine flecks cling
      // to the pressure crest, rather than blanketing the calm troughs.
      if(full>.5&&front>.025&&nearSide>0.){
        vec4 caps=dTap(uv*vec2(11.3,8.1)+vec2(.62,-2.1)*t+.92*chop.xy);
        float split=smoothstep(.49,.78,.64*caps.g+.36*chop.r);
        float streak=tmG((edge+.027*(caps.z-.5))*43.);
        float foamHead=(.19+.89*streak+.32*facet+.36*wavelet)*split;
        lake+=crest*(.78+.51*high)*nearSide*foamHead*smoothstep(.025,.8,front);
      }
      float steamToe=tmG(dx/(.024+.015*heat))*tmG((h+.002)*61.);
      lake=mix(blue*(.19+.43*salt)+kiln*lamp*accent, lake, .27+.73*horizon);
      lake+=steamToe*(kiln*.43+white*(.47+.67*foam))*heat;
      float splashMask=tmG((h+.014)*72.)*tmG(dx/(.034+.016*heat));
      lake+=splashMask*crest*heat*(.23+.87*foam);
      float ventFoam=tmG((d-.030+.005*(chop.z-.5))*130.)*tmG(dx*19.);
      lake+=ventFoam*white*(.12+.82*twinkle)*heat;
      float catchLight=tmG((face-.18)*15.)*smoothstep(.41,.8,chop.g)*smoothstep(.2,.71,rip.b);
      lake+=crest*catchLight*(.55+.41*front)*(.19+.81*horizon);
      c=lake*(.49+.51*tmCut(.09,.20,d))*(.68+.32*full);
    }`,se=`      if(full>.5){
        // Rise up the two shoulders at unequal speeds. The pressure wave
        // first pushes outwards, then curls back overhead and condenses.
        float side=2.*smoothstep(-.135,.135,x)-1.;
        float back=.73+.27*side;
        float travel=alt*(1.10+.07*side);
        float local=age-travel;
        float curlT=t-1.25*alt+.55*side;
        float top=smoothstep(.48,.87,alt);
        float wall=side*halfW*(.79+.12*cos(6.*alt+seed)-.48*top);
        float centre=mix(hx,wall,smoothstep(.00,.31,alt))+
          (.013+.037*top)*sin(9.*alt+curlT+side);
        float path=x-centre;
        float junction=1.-tmG(x*16.)*tmG((alt-.41)*4.1);
        float pressure=tmG((local-.61)*2.85)+.43*tmG((local-1.18)*3.1);
        float vapor=smoothstep(-.20,.57,local)*(.52+.21*sin(1.41*local+seed)+
          high*(.45+.32*sin(1.73*local+side+seed)))+pressure*(.78+.59*high);
        float puff=.071+.071*top+.042*high*pressure;
        vec2 loc=vec2(12.5*x+.49*sin(5.*alt+.8*t),10.3*alt-2.02*t);
        vec4 warp=dTap(loc*.73+vec2(0.,.25*t));
        loc+=1.01*(warp.xy-.5);
        vec4 v=tmCloud(loc,curlT);
        vec4 rim=dTap(loc*4.+v.zw*1.8);
        float cloud=tmG((path+.116*(v.g-.5))/puff)*junction;
        float fold=.55*v.r+.31*v.a+.14*rim.g;
        float density=cloud*smoothstep(.29,.71,fold)*vapor*.46;
        float gleam=tmG((fold-.515)*12.)*cloud*vapor;
        float inner=tmG((path+.052*side+.148*(v.g-.5))/(.032+.075*top));
        vec3 fog=vec3(.12,.23,.36)+vec3(.27,.41,.53)*v.b;
        float red=tmCut(.015,.52,alt)*(.42+.58*heat)+.32*pressure;
        fog+=vec3(.81,.187,.032)*red*(.56+v.r);
        vec3 firelight=mix(vec3(.78,.285,.095),vec3(.99,.64,.38),v.a);
        air*=1.-min(.68,density);
        air+=fog*density*(.71+.42*back)+
             gleam*(.026+.106*inner)*mix(vec3(.36,.82,1.),firelight,.83*back);
        air+=firelight*inner*(.24+.36*pressure)*density*back;
        // A colder outer edge traces the billows above the card. The lower
        // edge catches the still-hot, broken reflections from the fountain.
        float scallop=tmG((fold-.531)*18.)*tmG((v.x-.53)*6.);
        air+=mix(white,vec3(.45,.73,1.),top)*cloud*vapor*scallop*.12;
        float crown=tmG((alt-.661)*6.)*smoothstep(.45,.95,local);
        air+=vec3(.28,.051,.016)*crown*(.13+.5*rim.g)*pressure;
        air+=vec3(.10,.18,.25)*crown*(.1+.44*v.r)*high;
        // A higher, colder translucent sheet is lifted behind the plume.
        float wallHeight=.116+.041*sin(t*.96+side)+.26*pressure;
        float skirt=tmG((path+.089*(warp.x-.5))/.036)*tmCut(.04,wallHeight,alt)*junction;
        air+=blue*skirt*(.26+.63*lip+.44*pressure)*vapor;
        air+=vec3(.86,.88,.90)*skirt*tmG((rim.y-.74)*14.)*.46*pressure;
      }`,ie=`      // The water tears into two twisting, hollow lips. At the apex
      // thin cold spray escapes the hot core, falls and is reabsorbed.
      float launch=max(0.,age-.34);
      float arc=1.31*launch-1.08*launch*launch;
      float lift=tmG((launch-.51)*2.);
      float burst=high*lift+.23*full*recoil;
      float xJet=x-mix(hx,.035*hx,smoothstep(.0,.186,alt));
      float scatter=abs(xJet);
      float root=smoothstep(.0,.186,alt);
      float openWing=mix(.013,.975*halfW,root);
      float wobble=(.041*(flame.g-.5)+.016*(fire.x-.5)+.014*sin(24.*x+18.*alt+2.7*t))*
                    (.10+.90*smoothstep(.004,.076,alt));
      float arcDist=scatter-openWing+wobble;
      float jetFront=tmCut(.0,.043,max(.0,alt-arc-(flame.b-.5)*.061));
      float cusp=tmG(arcDist/(.012+.022*root));
      float shell=tmG((arcDist-.012)/(.004+.008*root));
      float edge=tmG((arcDist-.021)*545.);
      float salt=smoothstep(.27,.87,fire.y+flame.w*.29);
      vec3 splash=mix(vec3(.97,.24,.046),vec3(.015,.32,.64),smoothstep(.01,.134,alt));
      air+=burst*jetFront*((splash*cusp*(.44+salt))+
        vec3(.62,.92,1.)*(.58*shell+.61*edge)*(.16+.86*salt));
      // A translucent lip rises with each passing breaker. Keep its foot
      // in the water and use the fine turbulence to break up the rim only.
      float liftY=.006+(.009*lip+.019*accent*heat)*(.5+.54*flame.y);
      float sheet=tmCut(.0,liftY+.012,max(0.,h));
      float comb=tmG((h-liftY+.003)*143.)*salt;
      float sprayLight=(.11+.58*lip+.66*accent*heat)*(.47+.66*flame.x);
      air+=mix(vec3(.18,.65,1.),white,accent)*sprayLight*(.71*sheet+.49*comb);
      float jetBase=tmG((dx+.016*(fire.w-.5))/(.009+.018*flame.x))*tmG(h*34.);
      float rootLight=tmG((h+.001)*75.)*tmG(dx/(.023+.023*heat));
      air+=jetBase*(.38+.94*salt)*heat*mix(white,blue,smoothstep(.012,.043,h));
      float haze=tmG(h*66.)*tmG(dx*6.);
      air+=white*heat*(haze*(.17+.53*fire.y)+rootLight*(.31+.68*salt));`,fe=`    // Backlit spray at the vent. Nearer whitecaps obscure submerged gas.
    float surf=tmG(h*229.)*(.37+.63*prism);
    c+=mix(vec3(.24,.88,1.),white,accent)*surf*(.04+.26*lip+.43*accent*heat);
    if(h>0.&&full>.5){
      float airSide=smoothstep(.0,.009,h);
      // Behind the spray, hot motes rise with the steam. Every profile
      // fades to zero before the edge of its jittered cell.
      vec2 plumeUV=(p+vec2(.009,-.083)*t)*vec2(26.,22.);
      vec4 bits=texture2D(uNoise,(floor(plumeUV)+.5)/256.);
      vec2 q=fract(plumeUV)-.5-.54*(bits.xy-.5);
      float e=dot(q,q)/(.00055+.0054*bits.w*bits.w);
      float twinkle=.58+.36*sin(6.28*bits.x+t*(.63+bits.y));
      float ember=(.84*exp2(-e)+.13*exp2(-.20*e))*tmCut(4.,8.,e);
      c+=vec3(1.,.61,.28)*airSide*ember*twinkle*smoothstep(.61,.94,bits.z)
           *(.34+.66*recoil+.37*high)*(.26+.84*accent+.43*tmG(h*4.))*(1.-.48*y);
      // Fine spray stays at the lip, the larger beads leave the vent
      // ballistically and re-enter the water on their falling branch.
      if(h<.173){
        float mist=tmCut(.012,.173,h)*(.36+.45*pocket+.55*ignition)*(.36+.95*lip+.82*accent);
        c+=tmVentDrop(vec2(x+.014*sin(t+6.*h),y-.091*t)*67.,accent,.17)*mist*airSide;
      }
      float a=age-.54;
      if(high>.5&&a>0.&&a<1.56){
        float up=1.15*a-.89*a*a;
        float spray=tmG((y-base-up)*10.)*smoothstep(.0,.14,a)*tmCut(1.22,1.56,a);
        vec2 released=vec2((x-emitted)/(1.+.46*a),y-up);
        float source=tmG(released.x*9.);
        c+=tmVentDrop(released*37.,source,abs(1.15-1.78*a))*spray*(.41+1.65*source)*airSide;
      }
    }`;function ce(e={}){return`  // The upper, cool glint and warm lower bounce share a curved droplet.
  vec3 tmVentDrop(vec2 coord,float warmth,float speed){
    vec4 r=texture2D(uNoise,(floor(coord)+.5)/256.);
    vec2 q=fract(coord)-.5-.55*(r.xy-.5);
    float size=.056+.088*r.a*r.a;
    q/=size*vec2(1.,1.+.26*speed);
    float radius2=dot(q,q);
    float rim=tmG((radius2-.57)*4.)*(.39+.29*q.y);
    float glint=tmG(length(q-vec2(-.28,.39))*2.75);
    float bounce=tmG(length(q+vec2(-.11,.49))*2.3);
    vec3 color=mix(vec3(.42,.8,1.),vec3(1.,.57,.18),warmth);
    return smoothstep(.44,.86,r.z)*tmCut(.74,1.28,radius2)*
      (vec3(.89,.97,1.)*(1.48*glint+.39*rim)+color*(.71*bounce+.23*rim));
  }

  // A hot spring breaks the surface. The opening surge and slower pockets
  // of steam share a vent; the upper vapour samples its earlier flow.
  vec3 tmVent(vec2 p,float age,float t,float origin,float full,float high,float seed){
    float x=p.x, y=p.y;
${e.ventPressure??le}
    vec3 deep=vec3(.005,.025,.074);
    vec3 blue=vec3(.085,.58,.91);
    vec3 kiln=vec3(1.,.195,.037);
    vec3 white=vec3(1.,.806,.47);
    vec3 c=deep;

${e.hotReflection??re}
    if(h>-.008){
      float alt=max(y-base,0.);
      // At the lip, incandescent cavities fold up in the blue water.
      float throat=.13*rise+.8*ignition+.41*recoil+.12*full+.15*high*pocket;
      float bend=dx+.025*smoothstep(.0,.089,alt)*sin(t*1.06-12.*alt);
      
      vec2 up=vec2(14.*bend,6.7*alt-2.3*t);
      vec4 flame=dTap(up);
      vec4 fire=dTap(up*2.4+2.3*flame.rg);
      float tongues=(.56*flame.x+.44*fire.w);
      float burning=.009+throat*(.02+.12*tongues);
      float plume=tmCut(.0,burning,h)*tmG((bend+.05*(fire.z-.5))*(10.-1.8*high));
      vec3 air=vec3(.006,.012,.032);
      float low=tmG(alt*4.);
      air+=mix(blue*.117,kiln*.29,accent)*low*(.12+.53*heat);
      air+=kiln*heat*tmG((x-hx)*4.5)*tmG(alt*7.1)*.30;
      air+=plume*(kiln*(.71+fire.y)+white*(.12+.68*fire.z)*tmG(h*27.))*heat;

${e.steamShoulders??se}
${e.jetArc??ie}
      c=mix(c,air,sky);
    }
${e.sprayAndFoam??fe}
    return c;
  }`}var B=ce();var H=`
${b}${B}
`;var r=`    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float seed=6.283185*uSeed;
    float age=uAge;
    float lead=uB==1.?1.24:uB==2.?1.05:uB==11.?.93:1.;
    float local=age+(lead-1.)*(1.-exp(-1.28*age));
    float origin=(uSeed<.5?-1.:1.)*(uB==7.?.267:uB==8.?.061:.156);
    if(uB==2.)origin+=.15*sin(1.69*local+.19*seed);
    if(uB==11.)origin*=cos(.98*local);
    if(uB==5.)local*=.94;
    float t=local+.56*(1.-exp(-2.63*local))+seed;
    vec3 c;`,s=`    float opening=tmG((local-.84)*2.28);
    float presence=mix(.57,.85+.13*high,full);
    return c*(presence+.13*opening)*(.66+.34*smoothstep(.0,.153,uv.y));`,Fe=`  vec3 upwelling(vec2 uv){
${r}
    c=tmVent(p,local,t,origin*uAspect,full,high,seed);
${s}
  }`,Ie=`  vec3 focusedLight(vec2 uv){
${r}
    c=tmSanctum(p,local,t,origin*uAspect,full,high,seed);
${s}
  }`;var ne=`    float settle=smoothstep(1.67,3.51,age);
    float strike=tmG((age-.58)*4.87);
    float carry=tmG((age-1.12)*2.27);
    float slow=.5+.5*cos(1.22*t+.6*sin(t*.79+seed));
    float after=settle*tmSq(slow)*(.12+.36*high);
    float open=.38*full+.31*high+.65*strike+(.27+.65*high)*carry+after;
    float sx=.28*origin+hand*halfW*(.505+.036*sin(.63*t)+.03*cos(.43*t+seed));
    float roof=mix(uCard.w,1.,.36);
    float gap=1.-roof;
    float sun=roof+.54*gap;
    float slope=-.315*hand;
    float swell=.14+.04*full+.34*open;
    vec2 wave=tmSurface(x,t,swell,seed);
    float lid=roof+wave.x;
    float distanceDown=lid-y;
    float below=smoothstep(-.001,.0025,distanceDown);`,de=`    // Project a cone from the solar disk to one moving patch of water.
    // Within the film use the actual wave height so both sides meet
    // exactly. At depth sample the wave at entry, never at the eye.
    vec2 hit=tmSurface(sx+slope*(sun-roof),t,swell,seed);
    float plane=mix(lid,roof+hit.x,smoothstep(.0,.135,distanceDown));
    float span=max(.025,sun-roof-hit.x);
    float focus=sx+slope*span;
    float d=max(0.,plane-y);
    float travel=max(0.,sun-max(y,plane));
    float entry=travel/span;
    float bend=.193*hit.y;
    // Small-angle air-to-water refraction (n_air / n_water ~ .75).
    float axis=.74*slope+bend;
    // All incident rays are straight. Only the portion inside water
    // changes direction, even as a wave moves through a ray.
    float zoom=1./(.19+.81*entry+3.62*d);
    float u=(x-sx-slope*travel-axis*d)*zoom;
    vec2 n=tmSurface(focus+u,t,swell,seed);
    float refracted=u-.168*d*zoom*(n.y-hit.y);
    vec2 prism=tmSurface(refracted+focus,t,swell,seed);
    vec3 sea=vec3(.005,.025,.069)+vec3(.024,.143,.209)*tmG(d*2.75);
    float thickness=.04+.11*open+.045*full;
    float beam=tmG(refracted/(.034+.048*open));
    float frame=tmG(u/(.09+thickness));
    float fold=tmG((refracted-.004)*135.)+.51*tmG((refracted+.036)*225.);
    float roll=tmG((u+.061*hand+.015*prism.y)*39.);
    float mantle=.68+.32*sin(13.*u+.38*t);
    vec4 cut=dTap(vec2(66.*(refracted+.017*prism.y),1.24+.24*t));
    vec4 threads=dTap(vec2(218.*refracted-.17*t,.62*t));
    float narrow=smoothstep(.35,.89,cut.y*.69+threads.x*.31);
    float shaft=(.24+.69*cut.x+.46*narrow)*beam+.35*fold+.43*roll*full;
    // The broad fan is revealed by the swell travelling away from the spot.
    float crest=tmG(4.1*(age-.62-abs(refracted)*1.31));
    float intensity=.38+.57*open+.38*strike+.21*crest;`,pe=`    // Atmospheric scattering reveals the same bundles as the submerged
    // rays. Their common angular coordinate is continuous at the interface.
    if(distanceDown<.006){
      float warm=tmG(sourceR*9.3);
      vec4 sky=dTap(vec2(11.*x+.15*t,27.*y+.19*t));
      float corona=tmG(sourceR/(1.63*rSun));
      air+=vec3(.12,.28,.41)*sky.z*(.42+.52*warm);
      air+=cream*warm*(.08+.31*flare)+core*corona*(.14+.55*flare);
      air+=core*tmCut(.43*rSun,1.12*rSun,sourceR)*(.46+1.18*flare);
      air+=cream*tmG(source.y*352.)*tmG(source.x*12.7)*high*.15*(.54+strike);
      float reach=smoothstep(-.003,.018,sun-y)*tmG(u*5.9);
      vec3 sunbeam=mix(cream,core,.27+.45*entry);
      air+=sunbeam*intensity*reach*(.093*frame+.45*shaft+(.06+.13*full)*fold)*(.76+.31*sky.w);
    }`,he=`    if(y<uCard.y+.041){
      // A projected network of shifting caustic folds on the sand. Zoom
      // toward the horizon compresses the far ripples. Two different
      // crossing waves focus onto the same lit patch.
      float floorLine=uCard.y*.93+.015*sin(8.*x+t*.23);
      float nearZ=max(.0,floorLine-y);
      float range=1./(.49+nearZ*4.35);
      vec2 floorP=vec2((x-.10*axis)*6.9,3.97)*range;
      vec4 sand=dTap(floorP*vec2(4.2,8.7));
      vec4 rollA=dTap(floorP*.94+vec2(.28*t,-.32*t));
      vec4 rollB=dTap(floorP*1.4+vec2(-.33*t,.13*t)+.6*rollA.xy);
      vec2 warp=.55*(rollA.xy-.5)+.35*(rollB.xy-.5);
      vec2 cell=floorP+warp+vec2(.046*t,-.18*t)+vec2(.22*bend,.055*n.y);
      vec4 lens=dTap(cell*1.93);
      vec4 arcs=dTap(cell*2.62+vec2(.19*t,.33*t)-lens.xy*.63);
      vec2 q=vec2(.69*lens.r+.31*arcs.b,.55*lens.g+.45*arcs.x)-.50;
      // Widen unresolved edges at distance rather than sparkling in place.
      float width=.041+.017*range*range+.012*abs(n.y);
      vec2 cells=exp2(-q*q/(width*width));
      float net=cells.x*(.42+.46*arcs.y)+cells.y*.56+cells.x*cells.y*.73;
      float pool=.27+.58*shaft+.43*beam+.21*mantle;
      float foldlight=.21*full+.11*high+open*pool*.63;
      vec3 bed=vec3(.007,.037,.073)+ocean*(.11+.14*sand.x+.22*rollA.y);
      // The floor catches the projected axis and its two refracted flanks.
      // Its caustic details drift, but its brightest footprint cannot detach.
      float spot=tmG(refracted*47.);
      float spear=tmG(refracted*105.);
      float landing=spot*(.42+.64*shaft)+.24*splitting;
      float sweep=collect*(.08+.98*landing+.31*spear)+full*intensity*.19*landing;
      float filaments=tmG(q.x/(.014+.06*width))+tmG(q.y/(.017+.07*width));
      vec3 glint=mix(vec3(.06,.71,.88),core,min(1.,.20*beam+.32*high*shaft));
      float fall=tmCut(.14,.27,nearZ);
      bed+=glint*(.04+.34*net)*foldlight*(.44+.48*rollB.z)*fall;
      bed+=vec3(.08,.49,.68)*pool*foldlight*.26;
      bed+=mix(vec3(.12,.76,1.),core,spot)*sweep*fall*(.13+.22*net+.32*filaments);
      bed+=cream*landing*intensity*(.092+.13*net)*fall;
      bed+=vec3(.18,.82,1.)*filaments*fall*high*(.03+.12*shaft)*rollB.z;
      c=mix(c,bed,smoothstep(.0,.105,nearZ));
    }`,ve=`    if(full>.5){
      float suspended=dDust(p+vec2(.016*sin(t*.54+y*5.),-.037*t),35.,t,.11);
      float motes=dDust(p+vec2(-.012*t,-.071*t),16.,t*.7,.073);
      c+=mix(teal,core,frame)*(.16+.89*shaft)*(suspended+.81*high*motes)*below;
    }
    if(high>.5&&distanceDown>0.){
      float halo=tmCut(.0,.181,distanceDown);
      c+=tmFilm(p,.071,t,11.7,.44,.08)*(.26+.62*shaft+.35*halo)*below;
      c+=tmFilm(p,.052,t,20.,.54,.17)*(.38+.38*collect)*halo*below;
    }`;function ue(e={}){return`  vec3 tmSanctum(vec2 p,float age,float t,float origin,float full,float high,float seed){
    float x=p.x,y=p.y;
    float hand=uSeed<.5?-1.:1.;
    float halfW=uAspect*.5;
${e.incidentWave??ne}

    float px=abs(dFdy(y));

    vec2 source=p-vec2(sx,sun);
    float sourceR=length(source);
    vec3 cream=vec3(1.,.87,.55);
    vec3 core=vec3(1.,.976,.807);
    vec3 ocean=vec3(.038,.38,.60);
    vec3 teal=vec3(.08,.84,.94);
    vec3 air=vec3(.035,.057,.123);
    float flare=.25+open*.42+.19*strike;
    float rSun=min(.029,gap*.25)*(.42+.38*full+.21*high);
${e.sunFocus??de}
${e.airShaft??pe}
    vec3 light=mix(vec3(1.,.866,.566),vec3(.18,.74,.93),smoothstep(.008,.55,d));
    float distanceFade=(.13+.87*exp2(-4.88*d))*(.4+.6*full);
    float turbidity=.54+.46*dTap(3.8*p+vec2(-.084,.12)*t).x;
    sea+=light*intensity*shaft*distanceFade*turbidity;
    sea+=ocean*frame*(.23+.51*open)*distanceFade;
    // Nacre along the underside of the corrugated surface. The bright
    // ridges are where light meets the wave, not independent straight lines.
    if(d<.25){
      float film=distanceDown+(.53*wave.x+.003*prism.y);
      float thin=tmG(film*77.)+.28*tmG(film*31.);
      vec4 glass=dTap(vec2(x*23.+.46*t,distanceDown*95.-.49*t));
      float caul=tmG((film+.016*(glass.z-.5))*340.);
      float halo=tmG((x-focus)*8.3);
      float ridges=tmG((glass.x*.43+glass.z*.32+.25*cut.w-.57)*12.);
      float falloff=tmG((distanceDown-.007)*23.);
      sea+=(teal*(.22+.47*glass.w)+core*halo*intensity)*
          (thin*(.14+.74*ridges)+caul*.5+.26*falloff*ridges);
      sea+=cream*tmG((refracted-.011*wave.y)*28.)*falloff*flare;
    }
    // Overdrive: a moving swell focuses the white aperture into a
    // narrow secondary fan. After the surge only passing crests catch it.
    float collect=high*(1.03*tmG((age-.74)*4.)+.72*carry+.8*settle*tmSq(slow));
    float sheen=tmG((u+.048*hand-.046*prism.y)*52.);
    float inner=tmG((u-.037*hand+.045*prism.y)*97.);
    float pick=tmG((u+.04*cos(.72*t))*11.);
    vec3 caustic=mix(core,vec3(.43,.89,1.),smoothstep(.01,.58,d));
    sea+=caustic*collect*distanceFade*(.63*sheen+.56*inner+.23*pick)*(.34+.75*cut.b);
    // Only the overdriven crest opens a second, much wider refracted
    // lobe on the outer flank. Narrow spectral edges split with depth.
    float rimPath=refracted*hand-.028-.31*d*zoom-.008*prism.y;
    float splitting=tmG(rimPath*53.)+.46*tmG(rimPath*102.);
    vec3 corona=vec3(tmG((rimPath-.023*d)*61.),splitting,tmG((rimPath+.031*d)*56.));
    sea+=(corona*vec3(.57,.52,.59)+core*tmG(rimPath*26.)*.36)*collect*(.48+.48*cut.x)*exp2(-2.73*d);
    vec3 c=mix(air,sea,below);
    float contact=tmG(distanceDown/.009)*tmG(refracted*29.);
    c+=core*contact*(.17+.65*intensity)*(.84+.28*cut.g);
    c+=mix(teal,core,beam)*tmG(distanceDown/max(.0016,1.25*px))*(.31+.83*beam)*intensity;
${e.seabed??he}
${e.waterDust??ve}
    return c;
  }`}var F=ue();var I=`
${y}${F}

  vec3 tidalScene(vec2 uv){
${r}
    if(uA==5.)c=tmVent(p,local,t,origin*uAspect,full,high,seed);
    else c=tmSanctum(p,local,t,origin*uAspect,full,high,seed);
${s}
  }
`;var M=`
  // Coordinates in screen heights. Motions are projected into the open space
  // above / below the physical card. No passes or additional time uniforms.
  ${g}
${S}
${D}
${X}
${V}
${G}

  ${H}
  ${I}
  ${w}
  ${k}
  ${P}
  ${T}
  ${O}
  ${J}
  ${Z}
  vec3 renderScene(vec2 uv){
    if(uPrevious<.5 && uA==4.)return inkScene(uv);
    if(uPrevious<.5 && uA==3.)return lotusScene(uv);
    if(uPrevious<.5 && uA==2.)return forgeScene(uv);
    if(uPrevious<.5 && uA==8.)return loamScene(uv);
    if(uPrevious<.5 && (uA==0.||uA==5.))return tidalScene(uv);
${q()}
    if(uA<.5){
      // WU: silver shaft reflected backwards by a clear rising swell.
      float tide=anchor-.069-.29*x0+rough+.021*sin(x0*17.-t)-approach;
      float d=y-tide;
      float window=dSoft((x0-.11*a-.045*side)*8.);
      vec2 lens=vec2(x0-.17*a+.4*d,y-anchor-.037-approach);
      vec3 w=dIvory(lens,t,contact);
      vec3 u=dTide(vec2(x0,d*.72),t,contact);
      float below=dFall(-.012,.009,d);
      c+=w*(1.-below)+u*(.21+.72*dSoft(6.*d))*below;
      vec2 bounced=vec2(x0-.16*a-.75*d+rough*.9,-d-.12);
      product=dIvory(bounced,t,contact)*below*(.32+relay)+
         vec3(.48,.91,1.)*window*dLobe(d*33.)*(.23+grain.z);
      product+=vec3(.38,.82,.96)*send*dLobe((d+.27*drift-.18*x0)*14.)*below*(.18+.96*u.g);
      debris=below*dSoft(5.*d);fleck=vec3(.63,.96,1.);
    }else if(uA<1.5){
      // WB: a soft penumbra eats through the gold aperture. Dust streams
      // toward breaches instead of floating uniformly over the vignette.
      float q=x0+.10*a;
      float d=y-anchor+.041-.92*q*q+.32*q+rough*1.8+.022*side;
      float cut=smoothstep(-.009,.016,d+approach);
      vec3 black=dChar(p,t);
      vec3 ivory=dIvory(vec2(q-.02,y-anchor-.041-approach),t,contact);
      float tear=smoothstep(.28,.81,grain.z+.31*field.w);
      c+=mix(black,ivory+vec3(.12,.064,.01),cut);
      product=vec3(1.,.62,.27)*dSoft(d*54.)*(.12+.46*tear)
       +ivory*dLobe(10.*d)*tear*.47;
      product+=vec3(.97,.58,.19)*send*dLobe((d+.29*drift)*11.)*tear*tear*(.14+.8*grain.z);
      debris=dSoft((d+.04)*6.)*tear*1.58;adv=vec2(.039,-.105);fleck=vec3(1.,.66,.23);
    }else if(uA<2.5){
      // WR: a column of hot air crosses a fan of light. The sharp
      // combustion folds open into broad, pale floating cinders.
      float h=y-landing+.33*x0;
      float col=x0+.19*a+.078*sin(5.*y+.32*t)+rough;
      float volume=dSoft(col*11.);
      vec3 hot=dBurn(vec2(col,h),t,contact);
      vec3 sun=dIvory(vec2(x0-.21*a,y-anchor-.032-approach),t,contact);
      c+=hot*volume*dFall(.28,.77,h+approach)*smoothstep(-.22,.10,h)+sun;
      float collision=dSoft((h-.52-.045*side)*6.)*volume;
      product=vec3(1.,.59,.27)*collision*(.25+.71*grain.x)
        +vec3(1.,.83,.56)*smoothstep(.35,.65,h)*sun.g*field.x;
      product+=vec3(1.,.60,.25)*send*dSoft((h-.43-.25*drift)*8.)*dSoft(col*7.)*(.24+grain.z);
      debris=1.68*(collision+sun.r);adv=vec2(.023,.124);fleck=vec3(1.,.78,.49);
    }else if(uA<3.5){
      // WG: upward channels are answered by broken rays passing back down.
      vec2 arch=vec2(abs(x0+.04*back)-.39*a-.10*(y-.6),y);
      float root=dSoft(13.*arch.x)*smoothstep(.0,.51,y-approach);
      float leaf=smoothstep(.31,.76,.56*field.w+.44*grain.x);
      vec2 q=vec2(x0-.12*a,y-anchor-.077-approach);
      vec3 w=dIvory(q,t,contact);
      c+=w*(1.-.71*leaf)+dSap(arch,t,contact)*(root+.52*leaf*dSoft((y-anchor)*8.));
      float canopy=dSoft((y-anchor+.061+rough)*9.);
      product=vec3(.94,1.,.51)*(leaf*canopy*(.18+root*.81)+w.r*root*.6);
      product+=vec3(.89,1.,.61)*send*dLobe((q.y+.47*drift+.24*arch.x)*9.)*root*(.16+leaf*field.z);
      debris=(.19+w.r)*canopy*1.78;adv=vec2(-.015,-.042);
    }else if(uA<4.5){
      // UB: sediment falls across an oblique shelf; a clean window follows.
      // The tide line must first break in visible water above the print.
      // The second front is the shadow of the same descent, visible below.
      float edge=anchor-.025-.36*x0+rough*2.36+.028*back-.067*spread;
      float d=y-edge;
      float fog=dFall(-.09,.064,d+approach);
      float clear=dSoft((d-.16)*6.);
      vec3 water=dTide(vec2(x0+rough,y*.7),t,contact);
      c+=mix(water*(.21+.55*clear),dChar(p+vec2(.0,.055*t),t),fog);
      product=vec3(.24,.85,.99)*dSoft((d-.091)*12.)*(.12+.57*grain.y*field.y)
        +water*clear*(1.-fog)*.19;
      product+=vec3(.36,.69,.91)*send*dLobe((d+.21*drift)*12.)*(.12+.71*water.g)*(.48+grain.w);
      float shoal=y-landing+.22*x0+rough+.11*(spread-.82);
      float silting=dSoft(shoal*31.)*(.1+.52*grain.w)*(.31+.68*field.x);
      product+=vec3(.34,.42,.84)*silting*(.14+answer+.18*depth);
      adv=vec2(.018,-.12);fleck=vec3(.45,.68,.73);debris=1.2*fog;
    }else if(uA<5.5){
      // UR: hot spring. Curl the refracted crest before it vents upward.
      float d=y-landing-.053-.38*x0-rough+.02*back;
      float z=x0+.245*a+.10*sin(7.*d+.34*t)-rough;
      float jet=dSoft((z+.18*d)*12.);
      float wetted=dFall(-.034,.046,d);
      vec3 water=dTide(vec2(x0+.55*d,d*.72),t,contact);
      vec3 hot=dBurn(vec2(z,d),t,contact);
      c+=water*(wetted+.28*jet)+hot*jet*(1.-.75*wetted)*dFall(.24,.77,d+approach);
      float vapour=jet*smoothstep(-.03,.14,d-approach)*dFall(.52,.93,d);
      product=vec3(.87,.97,1.)*(.62*water.g+.19+.36*grain.x)*vapour
        +vec3(1.,.53,.23)*dSoft(36.*d)*(.24+.84*jet);
      product+=vec3(.97,.67,.48)*send*dSoft((z+.23*d-.10*drift)*18.)*dSoft((d-.51*drift)*5.)*(.2+grain.z);
      // The rising plume cools above the print. The luminous fold and its
      // shadow move together, as steam leaves the mouth of the vent.
      float rise=y-anchor-.009-.35*x0;
      float roll=rise+.046*sin(13.*x0-.91*t)+.072*(field.y-.5);
      float curl=dLobe((roll+.065-.13*spread)*13.)*dSoft((x0-.075*side)*6.);
      float fold=dSoft(72.*(roll+.018-.067*spread))*curl;
      float cool=depth*(.10+.10*contact)+answer;
      product+=cool*(vec3(.36,.69,.95)*curl*(.23+.71*grain.y)
                    +vec3(1.,.82,.67)*fold*(.27+field.z));
      adv=vec2(-.032,.12);debris=1.5*vapour+curl*cool;fleck=vec3(.82,.95,1.);
    }else if(uA<6.5){
      // UG: a capillary wetting front climbs the banks. Broken water
      // highlights reappear in the upper crown beyond the wetting front.
      float channel=x0+.087*sin(5.*y-.24*t)+rough*1.5;
      float wet=smoothstep(.02,.17,abs(channel));
      float h=anchor-.124+.071*side+.17*wake;
      float d=y-h+2.*rough;
      vec3 water=dTide(vec2(channel*1.38,y),t,contact);
      vec3 sap=dSap(vec2(channel,y),t,contact);
      c+=mix(water*.54,sap*.66,sat(.92*wet+.42*d));
      float front=dLobe(4.*(d+.04))+.43*dLobe(8.*(y-landing));
      product=vec3(.43,1.,.78)*(water.g+.27)*sap.g*front*1.43;
      product+=vec3(.67,1.,.65)*send*dLobe((y-.18-.73*drift-.32*channel)*9.)*(.09+.80*sap.g)*wet;
      debris=wet*front;adv=vec2(.008,.061);fleck=vec3(.53,1.,.78);
    }else if(uA<7.5){
      // BR: carbon jaws constrict a hot seam. Its exposed end spits grit.
      float py=y-landing;
      float d=x0+.31*a-.022*py+.044*sin(8.*py+.21*t)+rough*1.34;
      float h=py-.067+.056*side;
      float width=.042+.026*back+.088*dLobe(h*6.)+.064*contact;
      float gate=dFall(width*.41,width+.009,abs(d)+approach);
      vec3 hot=dBurn(vec2(d,py),t,contact);
      c+=mix(dChar(p,t),hot*(.56+.72*dSoft(3.*h)),gate);
      product=vec3(1.,.37,.095)*dSoft((abs(d)-width*.68)*65.)*grain.w*
        (.3+.64*dLobe(4.*h))+hot*.66*dLobe((h-.06)*12.)*gate;
      product+=vec3(1.,.46,.13)*send*dLobe((h+.04-.19*drift)*14.)*dSoft((d-.29*h)*17.)*(.32+1.1*grain.w);
      adv=vec2(.034,.117);debris=dSoft(6.*d)*1.89;fleck=vec3(1.,.39,.11);
    }else if(uA<8.5){
      // BG: the decomposing layer loses irregular islands of material.
      // Growth is visible only within the new breaks in that surface.
      float slope=y-anchor+.176+1.36*abs(x0)+rough*4.;
      float d=.5*field.z+.31*field.y+.19*grain.x+.19*slope-.55;
      float openZone=smoothstep(-.02,.076,d-approach);
      vec3 sap=dSap(p+vec2(.0,.022*back),t,contact);
      vec3 ash=dChar(p,t);
      c+=mix(ash*1.19,sap*.92,openZone);
      float edge=dLobe((d-.042)*19.);
      product=vec3(.71,.93,.30)*edge*(.16+.60*grain.y)*(.33+.82*field.x);
      product+=vec3(.73,.94,.28)*send*dLobe((y-.24-.54*drift+.46*x0)*8.)*openZone*(.19+sap.g);
      adv=vec2(.014,-.054);debris=edge+.34;fleck=vec3(.77,.91,.44);
    }else{
      // RG: hot front advances across the floor. Green tissue closes
      // over the cooled passage from both banks, revealing deeper coals.
      float py=y-landing;
      float d=abs(x0+.036*side)+.21*py+rough-.17*a+.055*back;
      float cooled=smoothstep(-.029,.045,d+approach);
      float bed=dSoft((py-.051+.18*x0)*5.2);
      vec3 hot=dBurn(vec2(x0,py),t,contact);
      vec3 sap=dSap(vec2(x0+.08*py,py),t,contact);
      c+=hot*bed*(1.-cooled)+sap*cooled*(.48+.47*bed);
      product=vec3(.99,.72,.13)*dLobe((d+.01)*25.)*(.2+grain.z*.58)*bed+hot*.18*cooled*bed;
      product+=vec3(1.,.57,.24)*send*dLobe((py-.27*drift+.39*abs(x0))*12.)*cooled*(.15+.69*hot.r);
      float shoot=dLobe((y-anchor+.50*abs(x0)+rough*2.-.13*spread)*12.);
      product+=vec3(1.,.87,.29)*answer*shoot*(.12+sap.g)*field.x;
      adv=vec2(-.018,.077);debris=bed*1.29;fleck=vec3(1.,.78,.30);
    }
${L}
  }
`;function N(e,i,l,C){let f=m(Uint8Array.from(atob(C),K=>K.charCodeAt(0)));if(f.length!==e*i*l)throw Error("Invalid surface dimensions");let o=new u(f,e,i,l===1?h:l===2?v:p);return o.magFilter=n,o.minFilter=d,o.generateMipmaps=!0,l===1&&(o.wrapS=o.wrapT=c),o.needsUpdate=!0,o}var A=()=>N(64,192,2,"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");function zt(){let e=new z(M,"mtg").withLeafMap(A());return e.root.material.name="Legacy",e}export{zt as previous};
