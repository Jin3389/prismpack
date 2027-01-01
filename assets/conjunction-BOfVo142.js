import{d as e}from"./response-Bv-IGOh-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const v=e+`
  // Sky distances use screen height. Orbits converge on a single inclined
  // ecliptic. The near horizon, air and occulting discs share the same sun.
  const vec3 emberGold=vec3(1.16,.654,.199);
  const vec3 sunMilk=vec3(1.18,1.071,.793);
  const vec3 starlight=vec3(.29,.425,.831);

  vec3 satellite(vec3 sky,vec2 delta,float radius,vec2 sunDir,float time,float seed,float flash){
    float r=length(delta);
    float h=r-radius;
    if(h>radius*.54)return sky;
    vec2 q=delta/radius;
    float z=sqrt(max(.0,1.-dot(q,q)));
    vec3 normal=vec3(q,z);
    vec2 radial=delta/max(.00001,r);
    vec3 ray=normalize(vec3(sunDir,-.54));
    float incidence=dot(normal,ray);
    float day=smoothstep(-.05,.07,incidence);
    float edge=sat(dot(radial,sunDir));
    vec2 rock=vec2(q.x+.14*q.y+.38*z+.053*time,q.y-.17*z);
    vec4 plate=dTap(rock*3.1+seed);
    vec4 detail=dTap(rock*9.1+plate.rg+seed);
    float stone=.63*plate.r+.37*detail.y;
    vec3 nightSide=vec3(.011,.016,.04)+starlight*(.019+.08*stone);
    vec3 moon=nightSide+mix(vec3(.46,.245,.137),sunMilk,stone)*day*max(.0,incidence);
    float rim=edgeLight(h,.00082+.028*radius);
    float air=dLobe(5.1*h/radius);
    vec3 glare=mix(starlight*.14,emberGold,edge*edge);
    return mix(sky,moon,dFall(-pixel,pixel,h))+glare*(.89*rim+.21*air)*(.62+.43*flash);
  }

  // The umbra moves over a single curved world. The atmosphere is lit
  // in the same coordinates as the cloud tops, down to the visible limb.
  vec3 lowerWorld(vec3 sky,vec2 p,Cast c,vec2 source,float cover,float flash,float sweep){
    float radius=.71+.18*uAspect;
    vec2 centre=vec2(-.116*uAspect,ground()-.026-radius);
    vec2 q=p-centre;
    float r=length(q);
    float h=r-radius;
    if(h>.159)return sky;
    float t=c.t;
    float toward=source.x-centre.x;
    float x=q.x-toward+.034;
    float alignment=dLobe(4.6*(x-.125*sweep));
    float shadow=1.-.68*cover*dLobe(8.7*(x+.03-.19*sweep));
    float returnLight=(.22+.78*alignment)*(.56+.44*shadow+.43*flash);
    vec3 rim=mix(vec3(.17,.315,.67),emberGold,sat(.19+.72*alignment));
    vec3 air=rim*(.31*dLobe(h*16.)+.34*dSoft(h*72.))*returnLight;
    air+=sunMilk*edgeLight(h,.00155)*(.44+1.04*returnLight);
    vec3 space=sky*(1.-.65*dLobe(31.*h));
    if(h>pixel)return mix(space+air,sky,smoothstep(.118,.159,h));
    float depth=sqrt(max(.0,(radius-r)*(radius+r)));
    // Orthographic projection on the globe shortens the weather towards
    // the skyline, without a singular texture lookup at the tangent.
    vec2 land=vec2(q.x+.12*depth-.006*t,depth*.79+.16*q.x);
    vec4 fronts=billow(land*vec2(5.4,10.7)+c.s,t*.098);
    vec4 wisps=dTap(land*vec2(43.,95.)+fronts.rb*1.65);
    float bank=.68*fronts.b+.32*fronts.y+.084*(wisps.y-.5);
    float density=smoothstep(.35,.606,bank);
    float grazing=dLobe((depth+.017)*4.35);
    float relief=smoothstep(.35,.62,fronts.z+.16*(wisps.w-.5));
    float cut=smoothstep(.41,.57,bank)*dFall(.52,.66,bank);
    float reflectance=returnLight*shadow*(.47+.53*relief);
    vec3 cloud=mix(vec3(.009,.017,.055),vec3(.172,.241,.386),density*(.31+.48*relief));
    cloud+=mix(vec3(.17,.198,.36),sunMilk,.78*alignment)*grazing*(.19+.77*cut+.58*density)*reflectance;
    cloud+=emberGold*returnLight*dSoft(h*41.)*(.32+.95*cut);
    cloud+=emberGold*flash*alignment*dLobe(h*15.)*(.42+.58*wisps.r);
    return mix(space,cloud,dFall(-pixel,pixel,h))+air;
  }

  vec3 renderScene(vec2 uv){
    pixel=fwidth(uv.y);
    Cast c=readCast();
    float t=c.t;
    float s=c.s;
    float span=1.04+.47*c.full+.13*c.high;
    float phase=t-span;
    float settle=smoothstep(.014,span,t);
    float sustain=smoothstep(.02,1.84,phase)*c.full;
    float turn=max(.0,phase);
    float bow=sin(.69*turn)*sustain;
    float pulse=envelope(phase,.18,.74);
    float after=sustain*(.5+.5*cos(1.37*turn));
    float flash=pulse+.19*after;
    // On short screens the inspection camera moves closer to the print.
    // Keep the entire conjunction above the card even at the widest tilt.
    float compact=step(.56,uAspect);
    float lean=mix(.149+.024*sin(s),.053,compact);
    float track=atan(lean);
    vec2 axis=vec2(cos(track),sin(track));
    vec2 normal=vec2(-axis.y,axis.x);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float size=mix(clamp(uAspect*.121,.042,.064),.032,compact);
    float orbitScale=1.-.38*compact;
    vec2 source=vec2(.013*sin(s)+.011*bow,mix(headroom()+.006,.949,compact));
    vec2 q=p-source;
    vec2 orbit=vec2(dot(q,axis),dot(q,normal));
    float sweep=1.-settle;
    // The foreground moon decelerates through first contact and keeps
    // a small libration. Its silhouette truly occludes the photosphere.
    vec2 offset=vec2(-.417*uAspect*sweep+.005*bow,.094*sweep*sweep+.0018*sin(1.17*turn)*sustain);
    float cover=dFall(.01,.113,length(offset));
    float glow=.37+.46*settle+.22*c.full+.13*c.high;
    float energy=(.24+.52*cover+.83*flash)*glow;
    vec2 wind=vec2(p.x+.196*(p.y-.51)+.046*sin(6.6*p.y+s),p.y);
    vec4 nebula=billow(wind*vec2(5.1,3.6)+s,.16*t);
    float cloud=.61*nebula.r+.39*nebula.w;
    float band=dLobe((wind.x+.014+.22*(nebula.g-.5))*5.8);
    float wisp=smoothstep(.292,.647,cloud);
    float skyDepth=.32+.68*dLobe(2.95*q.y);
    vec3 colour=vec3(.008,.014,.049)+vec3(.011,.019,.046)*skyDepth;
    colour+=mix(vec3(.071,.141,.34),vec3(.454,.296,.141),skyDepth*wisp)*
      band*(.078+.46*wisp)*(.48+.52*c.full);
    float dust=dDust(p+vec2(.0,s),47.,t*.37,.066);
    float stars=dDust(p+vec2(s,.0),17.,t*.61,.034);
    colour+=mix(starlight,sunMilk,nebula.y)*(.68*dust+1.36*stars)*(.6+.32*band);
    if(q.y>-.69){
      float d=length(q);
      float h=d-size;
      float md=length(q-offset);
      float limb=md-size*.965;
      vec2 radial=q/max(.00001,d);
      // Modulate rays in unit-vector space. No seam at the pole and no
      // rigid spinning texture. Filaments shorten between solar eruptions.
      vec4 spoke=dTap(radial*14.+vec2(s,.26*t)+.33*nebula.xz);
      vec4 thread=dTap(radial*54.+spoke.zx*1.74+vec2(-.19*t,3.));
      float ray=.22+.4*spoke.y+.19*thread.g+.19*nebula.z;
      float disc=dFall(-pixel,pixel,h);
      float lengthen=.83+.39*ray+.34*flash;
      float corona=dSoft(max(.0,h)*24./lengthen);
      float needles=dLobe(orbit.y*106.)*dFall(.041,.46,abs(orbit.x));
      float inner=edgeLight(orbit.y,.00074)*dLobe(3.9*orbit.x);
      float incidence=dLobe((orbit.y-.009)*14.);
      vec3 shine=mix(emberGold,sunMilk,.25+.55*ray);
      vec3 mist=emberGold*dSoft(7.3*d)*(.23+.63*cloud);
      mist+=shine*corona*(.24+.46*ray*ray);
      mist+=emberGold*incidence*dLobe(d*3.)*(.12+.35*spoke.y);
      colour+=mist*energy*(1.-disc)*smoothstep(-.69,-.41,q.y);
      colour+=sunMilk*(1.-disc)*(needles*.18+inner*.42)*(.25+.78*flash+.24*cover)*glow;
      colour=mix(colour,sunMilk*(.95+.17*nebula.g)*glow,disc);
      colour+=sunMilk*edgeLight(h,.0023)*(.52+ray)*energy;
      float stream=max(.0,h);
      vec4 plume=dTap(radial*11.+vec2(4.*stream-.24*t,s)+nebula.zx);
      float heat=.34+.42*plume.y+.24*ray;
      colour+=sunMilk*heat*dLobe(stream*(38.-21.*heat))*(1.-disc)*energy*.59;
      vec3 dark=vec3(.009,.011,.026)+vec3(.029,.046,.087)*nebula.g;
      dark+=vec3(.098,.056,.046)*dLobe(limb*97.)*cover;
      colour=mix(colour,dark,dFall(-pixel,pixel,limb));
      colour+=shine*edgeLight(limb,.0013)*(.08+1.36*cover)*glow;
      // Last exposed bead moves along the real edge of the occluder.
      vec2 last=normalize(vec2(.64+.6*bow,-.72+.42*bow));
      vec2 bead=q-offset-last*size*.965;
      float beadSize=.008+.006*flash;
      float glimmer=dSpot(bead/beadSize)+.26*dSpot(bead*49.);
      colour+=sunMilk*glimmer*(.76*cover+.95*flash);
      if(c.full>.5){
        float a=smoothstep(.03,span-.12,t);
        vec2 pos=vec2(.301*uAspect+.39*uAspect*(1.-a)-.018*bow,-.126*(1.-a)+.019*sin(.48*turn)*sustain*orbitScale);
        colour=satellite(colour,orbit-pos,(.025+.005*a)*orbitScale,normalize(-pos),t,s+.4,flash);
      }
      if(c.high>.5){
        float a=smoothstep(.16,span,t);
        vec2 pos=vec2(-.336*uAspect-.20*uAspect*(1.-a)+.009*bow,-.193*(1.-a)-.025*sin(.63*turn)*sustain*orbitScale);
        colour=satellite(colour,orbit-pos,(.013+.002*a)*orbitScale,normalize(-pos),t,17.+s,flash);
      }
    }
    float returnFlash=envelope(phase-.19,.27,.73);
    colour=lowerWorld(colour,p,c,source,cover,returnFlash,sweep);
    vec2 heel=p-vec2(.0,ground());
    colour=impression(colour,heel,c,emberGold,cloud,.26*returnFlash,.46*dFall(.7,1.28,t));
    return strike(colour,p,c,emberGold,.45,cloud,.19*after);
  }
`;export{v as conjunction};
