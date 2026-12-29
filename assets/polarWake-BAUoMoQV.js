import{w as o}from"./optics-Do5rthWM.js";import{t as a}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const s=`  const vec3 ion=vec3(.215,.687,1.);
  const vec3 flash=vec3(.89,1.09,1.14);
  const vec3 corona=vec3(.106,.744,.953);
  const vec3 hot=vec3(1.28,.059,.017);
  const float shelf=.148;
  const float port=.921;`,r=`  struct Strike{
    float x;float src;float time;float shock;float stroke;float after;float key;
    float gather;float loss;float recovery;float strength;
  };
  Strike lightning(Passage s){
    Strike z;
    float e=s.event/s.pace;
    z.time=e;
    z.x=mix(.69,.822,fract(3.77*uSeed));
    z.src=.376+.188*fract(.461*s.seed);
    if(uB==2.){z.src=.247;z.x=.82;}
    if(uB==3.)z.src=.349;
    if(uB==7.){z.src=.514;z.x=.693;}
    if(uB==9.){z.src=.61;z.x=.522;}
    float first=dFall(2.46,3.74,s.t);
    float power=mix(.332+.258*s.high,.79+.14*s.full+.07*s.high,first);
    z.strength=power;
    z.gather=pulse3(e+.054,.553,.245)*mix(.54+.29*s.high,1.,first);
    z.loss=pulse3(e-.046,.094,1.317)*mix(.41+.33*s.high,1.,first);
    z.recovery=pulse3(e-.984,.618,1.18)*power;
    float peak=pulse3(e,.062,.146);
    float continuing=pulse3(e-.114,.042,.239);
    float flick=pulse3(e-.078,.024,.056);
    z.shock=power*(.94*peak+.54*continuing+.32*flick);
    z.stroke=power*(.95*peak+.58*flick+.61*continuing);
    z.after=power*pulse3(e-.104,.13,1.33);
    z.key=s.seed+4.11*floor((s.t-3.85)/(4.94+fract(3.81*uSeed))+1.);
    return z;
  }`,l=`  // Inverse map the curtain through a local squeeze. Its tip stays
  // registered to the root of the main leader at every viewport aspect.
  float pinch(vec2 p,Strike z){
    float v=p.y-port;
    return (p.x-z.src-.25*v)*uAspect;
  }`,c=`  // The lower edge of an optically thin sheet is brightest where the
  // sight-line grazes a fold. Rays above it converge towards the zenith.
  vec3 curtain(vec2 p,Passage s,Strike z,float plane){
    float t=s.t*(.76+.24*plane);
    float k=.251*s.seed+3.09*plane;
    float h=p.y-.848;
    float side=pinch(p,z);
    float reach=z.gather*dLobe(side*5.56);
    float x=p.x+(p.x-.38)*h*.88+.211*h;
    x+=reach*side*(.63+.34*s.high)*dLobe((p.y-port)*14.)/uAspect;
    float a=6.32*x+.44*t+k;
    float wave=z.recovery*dLobe((abs(side)-.042-.061*z.recovery)*9.);
    vec4 n=dTap(vec2(3.34*x+.057*t,k+.114*t));
    float root=.864+.052*plane+.035*sin(a+.71*sin(10.21*x-.282*t+k))+.058*(n.x-.5);
    root+=.014*sin(14.7*x-.721*t+.6*n.y+k)+.069*(x-.5)*(.66-plane);
    root=mix(root,port+.071*(1.-dLobe(side*15.))+.014*plane,reach*(.52+.48*dLobe(side*9.)));
    root+=z.loss*.062*dLobe(side*6.38)-.023*wave;
    float y=p.y-root;
    float rise=1.+.32*s.high+.31*wave;
    float spread=7.13+3.26*plane;
    float drift=6.82*x+.82*sin(a)+.62*(n.z-.5);
    vec4 v=dTap(vec2(drift*1.74+.16*t,1.44*y+k));
    vec4 f=dTap(vec2(7.89*drift-.53*t+v.g,1.07*y+.184*t+k));
    vec4 g=dTap(vec2(24.6*drift+.73*t+.26*v.r,3.*y+k));
    float rib=.47*v.y+.31*f.x+.16*g.z+.06*n.r;
    float harp=.084+.73*rib+.73*rib*rib;
    float sun=.63+.21*sin(11.9*x-.93*t+k)+.22*sin(drift*3.8+.775*t);
    float shell=.019+.019*v.z+.014*wave;
    float dy=y+.005*(f.y-.5);
    float start=smoothstep(-shell,.006,dy);
    float fade=exp2(-max(.0,dy)*spread/rise);
    float tail=dLobe((dy-.016)*10.6);
    float fringe=dLobe((dy+.003)*67.)*(.49+.6*g.g);
    vec3 green=mix(vec3(.144,.987,.544),vec3(.045,.665,.78),smoothstep(.018,.129,dy));
    green=mix(green,vec3(.233,.247,.702),smoothstep(.103,.239,dy));
    float local=sun*(.407+.229*s.full+.201*s.high)+wave*(.43+.31*s.high)*(.48+.75*sun);
    float empty=z.loss*dLobe(side*5.62);
    float focus=dLobe(side*(11.5+6.8*reach))*reach;
    float jet=.006+.48*max(.0,p.y-port);
    float focusRay=smoothstep(.37,.96,reach)*dLobe(side/jet)*dLobe((p.y-port)*12.6);
    focusRay*=.41+smoothstep(.28,.76,rib)*.67;
    green=mix(green,vec3(.53,1.08,.931),sat(focusRay));
    vec3 rays=green*start*fade*harp*(.51+.61*sun);
    rays+=vec3(.239,.988,.767)*fringe*(.063+.11*wave)*f.r*(1.-.5*focusRay);
    rays+=vec3(.041,.315,.201)*tail*(.39+.61*v.r);
    rays*=local*(1.-.24*reach+.58*focus);
    rays+=corona*focusRay*start*harp*(.16+.15*s.high);
    return rays*(1.-.978*empty);
  }`,i=`  vec3 charge(vec2 p,Passage s,Strike z){
    float d=pinch(p,z),h=p.y-port;
    float light=smoothstep(.34,.93,z.gather)*dFall(-.021,.102,z.time);
    float wire=d/(.0026+.312*max(.0,h));
    float n=dTap(vec2(wire*3.-s.t*.38,6.*h+s.seed)).z;
    float column=dLobe(wire)*smoothstep(-.004,.014,h)*dLobe(h*14.);
    float knot=dSpot(vec2(d*38.,h*39.));
    float glint=dLobe(h*338.)*dSoft(d*38.);
    vec3 c=corona*(1.12*column*(.12+1.23*n*n)+.23*dSoft(d*46.)*dLobe(h*24.)+.12*knot);
    c+=flash*(.31*glint+3.53*dSpot(vec2(d*172.,h*194.)))*light;
    return c*light*(.69+.31*s.high);
  }`,f=`  float rag(float u,float k){
    vec4 a=texture2D(uNoise,vec2(u*6.+.5,k+.5)/256.);
    vec4 b=texture2D(uNoise,vec2(u*24.+.5,k+2.5)/256.);
    vec4 c=texture2D(uNoise,vec2(u*87.+.5,k+5.5)/256.);
    vec4 f=texture2D(uNoise,vec2(u*256.+.5,k+9.5)/256.);
    return .53*(a.r-.5)+.287*(b.g-.5)+.13*(c.b-.5)+.053*(f.a-.5);
  }`,n=`  float track(float y,Passage s,Strike z){
    float f=sat((port-y)/.178);
    float down=sat((.325-y)/(.325-shelf));
    float lean=uB==9.?.841:.932;
    float reach=mix(z.src,lean,f);
    reach-=.121*dLobe((y-.524)*7.1)*f;
    reach+=.028*sin(y*29.+s.seed)*f;
    float delta=rag(1.-y,z.key*9.3);
    float jag=smoothstep(shelf,shelf+.056,y)*smoothstep(.0,.274,f);
    return mix(reach,z.x,down)+delta*.366*jag;
  }`,h=`  vec3 current(float d,float fine,float watt){
    float x=d/max(.001, fine);
    vec3 wire=flash*(2.12*dLobe(x*602.)+1.17*dLobe(x*316.));
    vec3 halo=corona*(.94*dLobe(x*235.)+.39*dLobe(x*96.)+.18*dSoft(x*32.));
    return wire*watt*watt+halo*watt;
  }`,p=`  vec3 twig(vec2 p,Passage s,Strike z,float y,float span,float reach,float key){
    // Round the attachment as well as the lead. Outside a segment the
    // distance is to its endpoint, not to a wire clipped by a scanline.
    float cap=max(0.,p.y-y);
    if(cap>=.036||p.y<=y-span)return vec3(0.);
    float u=max(0.,(y-p.y)/span);
    float start=track(y,s,z);
    float x=start+reach*(u+.6*rag(.421*u,key)*smoothstep(.0,.207,u));
    float d=length(vec2((p.x-x)*uAspect,cap));
    return current(d,.71-.48*u,z.stroke*(.86-.56*u))*dFall(.67,1.,u)*dFall(.0,.036,cap);
  }`,d=`  vec3 leader(vec2 p,Passage s,Strike z){
    float y=p.y;
    // Only the wire stops at the port. Its diffuse corona wraps up into
    // the curtain, so a bright return stroke cannot expose a flat cutoff.
    float cap=max(0.,y-port);
    if(y<shelf-.003||cap>=.075||z.stroke<.001)return vec3(0.);
    float d=length(vec2((p.x-track(min(y,port),s,z))*uAspect,cap));
    float reveal=smoothstep(-.032,.0,z.time+.064*(y-shelf));
    float energy=z.stroke*reveal*(1.-.78*dLobe((y-.521)*6.3));
    vec3 c=current(d,.69+.166*s.full+.21*s.high,energy);
    c+=corona*dSoft(d*24.)*(.193+.119*s.high)*energy;
    if(s.full>.0){
      c+=twig(p,s,z,.896,.102,-.283,z.key+8.);
      c+=twig(p,s,z,.847,.096,.197,z.key+2.);
      c+=twig(p,s,z,.225,.069,-.275,z.key+9.);
    }
    if(s.high>.0){
      // The second branch breaks away at the same node, disappears
      // behind the print and discharges into the same point on the ice.
      float u=sat((.902-y)/.192);
      float lower=sat((.325-y)/(.325-shelf));
      float opposite=mix(track(.902,s,z),.168,u);
      opposite=mix(opposite,z.x,lower);
      opposite+=.42*rag(1.1-y,z.key+31.)*smoothstep(.0,.143,u)*smoothstep(shelf,.207,y);
      float split=max(.0,y-.902);
      float power=energy*(.79-.12*u)*dFall(.0,.036,split);
      c+=current(length(vec2((p.x-opposite)*uAspect,split)),.67,power);
      c+=twig(p,s,z,.861,.049,-.253,z.key+1.);
      c+=twig(p,s,z,.898,.077,.355,z.key+7.);
      c+=twig(p,s,z,.211,.047,.116,z.key+5.);
    }
    return c*smoothstep(shelf-.003,shelf+.001,y)*dFall(.0,.075,cap);
  }`,g=`  // One fixed fracture gives a blue lip, a slightly displaced seam
  // below that lip and a much wider glow diffusing through the ice.
  vec3 fracture(vec2 q,float slope,float k,float parallax){
    float u=q.x;
    float fault=rag(1.54*u,k);
    float y=slope*u+.065*fault*smoothstep(.0,.034,u);
    float d=q.y-y;
    float gain=smoothstep(-.004,.002,u);
    float lip=dLobe(d*584.)+.105*dLobe(d*119.);
    float seam=d-parallax*(.52+.48*smoothstep(.0,.14,u));
    float aperture=.79+.47*smoothstep(-.17,.163,fault)-.3*smoothstep(.04,.31,u);
    float core=dLobe(271.*seam/aperture);
    float scatter=dSoft(112.*seam/aperture);
    return vec3(lip,core,scatter)*gain;
  }`,u=`  vec3 floe(vec2 p,Passage s,Strike z,float light){
    float t=s.t,k=s.seed;
    float x=p.x,h=max(0.,shelf-p.y);
    vec2 q=vec2((x-z.x)*uAspect,h);
    vec2 ground=vec2(q.x,h*1.66)/(.54+6.31*h);
    vec4 ridge=dTap(ground*vec2(5.2,11.)+k);
    vec4 fiss=dTap(ground*vec2(18.,32.)+.64*ridge.zw+k);
    vec4 fleck=dTap(ground*vec2(57.,72.)+fiss.rg*1.12);
    vec4 fine=dTap(ground*148.+1.36*fleck.zx);
    float pat=.48*fiss.z+.29*fleck.g+.23*fine.b;
    float shelfLight=.33+.67*ridge.x;
    float facing=.17+.83*smoothstep(.283,.823,pat);
    vec3 blue=mix(vec3(.006,.018,.063),vec3(.054,.28,.491),facing*shelfLight);
    float ice=dLobe((.45*ridge.w+.32*fiss.g+.23*fleck.r-.49)*23.);
    blue+=vec3(.119,.391,.65)*ice*(.14+.51*facing)*fine.r;
    vec2 r=vec2(-q.x+.007*(pat-.5),h+.0016*(fine.r-.5));
    float under=.0034+.0063*h+.0038*(fleck.x-.5);
    vec3 l=fracture(r,.297,k+1.2,under);
    l+=fracture(r,.069,k+3.6,under)*.77;
    if(s.full>.0){
      l+=fracture(r.yx,.89,k+1.8,-.83*under);
      l+=fracture(vec2(-r.x,r.y),.89,k+5.4,under);
    }
    if(s.high>.0){
      l+=fracture(r.yx,-.34,k+4.1,.63*under)*.79;
      l+=fracture(r,.614,k+7.3,under)*.67;
    }
    // The cold front reaches each fragment first. Heat escapes behind
    // that front, brightest where the old vein is visible through ice.
    float travel=length(q*vec2(1.,1.12));
    float age=z.time-travel*.98;
    float strike=pulse3(z.time-travel*.56-.033,.034,.217)*z.strength;
    float pulse=pulse3(age-.146,.103,.52+.41*s.high)*z.strength;
    float chill=pulse3(age-.682,.371,1.13)*z.strength;
    float power=pulse*(.51+.21*s.full+.28*s.high);
    vec3 frost=blue*(.59+.48*light+.43*strike);
    float edge1=dLobe((fiss.x-.56+.086*fine.b)*34.)*fleck.y;
    float edge2=dLobe((fleck.g-.43+.21*fiss.y)*19.)*facing;
    frost+=vec3(.36,.67,.91)*(.26*edge1+.25*edge2)*(.43+light*.26+power*.45);
    frost-=frost*.33*smoothstep(.48,.54,fiss.x)*ridge.x;
    float plane=dLobe((fiss.x+.66*ridge.y-.74)*15.);
    frost+=ion*(.096*plane+.047*fleck.g)*shelfLight;
    float scatter=.38+.62*facing;
    float thickness=.43+.38*ridge.y+.19*fiss.z;
    float pocket=.5+.5*sin(31.*q.x+26.*h+4.*ridge.g+1.18*t+k);
    float dormant=(.14+.43*pocket*pocket)*(.61+.23*s.full+.16*s.high);
    float seed=smoothstep(.013,.077,travel)*dFall(.298,.43,travel);
    float vein=(.27*l.y+.66*l.z)*dormant*seed*thickness;
    float front=dLobe((age-.111)*12.)*z.strength*smoothstep(.042,.099,age);
    // Overlapping cracks share one heat source. Keep blue facets and
    // fine cold rims visible over the embers, including at the impact.
    float transmit=(.25+.75*scatter)*(.29+.71*smoothstep(.19,.81,fiss.y+.41*fleck.z-.11*ridge.x));
    float hotCore=1.-exp2(-1.91*l.y);
    float ember=1.-exp2(-1.14*l.z);
    float lightBelow=(.51*hotCore+1.08*ember)*power*transmit;
    float bleed=dSpot(q*vec2(18.,27.))*pulse;
    float red=vein*(1.-.86*strike)*(1.-.76*power)+lightBelow+.188*bleed*transmit;
    frost*=1.-.79*sat(1.49*red+vein);
    frost+=hot*red;
    frost+=vec3(1.07,.6,.116)*hotCore*(.77*front+.58*power*power)*transmit;
    frost+=ion*l.x*(.11+.126*light+.4*chill)*(.24+.76*pat)*(1.-.58*power);
    frost+=flash*(l.x*.96+l.z*.235)*strike*scatter;
    float mirror=sin(x*10.3-.56*t+2.31*ridge.x)+.72*sin(x*17.6+.62*t+k);
    float band=dLobe((h-.076-.026*mirror)*18.);
    frost+=vec3(.11,.751,.529)*light*band*(.15+.65*facing)*ridge.g;
    float reflection=dLobe((x-z.src)*9.3)*z.gather*dFall(-.04,.0,z.time);
    frost+=corona*reflection*(.019+.38*edge1+.26*edge2)*shelfLight*band;
    return frost*(.23+.77*smoothstep(.0,.093,p.y));
  }`,v=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Strike z=lightning(s);
    vec2 p=vec2(mix(uv.x,1.-uv.x,step(.5,uSeed)),uv.y);
    float y=p.y,t=s.t,k=s.seed;
    float change=(.67*z.recovery-.53*z.loss)*dLobe((p.x-z.src)*2.8);
    float light=(.297+.279*s.full+.137*s.high)+.631*change;
    float dx=(p.x-z.x)*uAspect;
    vec4 mist=dTap(vec2(p.x*3.4-.09*t,y*6.3)+k);
    vec4 cloud=dTap(vec2(p.x*8.2-.14*t,y*13.)+1.52*mist.xy);
    float air=.53*mist.z+.47*cloud.w;
    vec3 c=vec3(.004,.011,.035)+vec3(.024,.118,.236)*air*air;
    c+=vec3(.084,.184,.279)*dLobe((y-.803)*11.)*air*light;
`,y=`    if(y>.681){
      vec2 pt=vec2(p.x*uAspect,y);
      vec3 stars=vec3(.701,.927,1.)*dDust(pt,41.,t,.084)*(.52+.71*s.full);
      vec3 silk=curtain(p,s,z,.0);
      if(s.full>.0)silk+=curtain(p,s,z,1.)*(.33+.31*s.high);
      c+=(stars+silk+charge(p,s,z))*smoothstep(.681,.743,y);
    }
`,k=`    if(y>shelf){
      float haze=smoothstep(shelf,shelf+.039,y)*dSoft((p.x-.882)*7.)*z.stroke;
      c+=corona*haze*(.09+.38*air)*(.31+.19*s.high);
    }
    c+=leader(p,s,z);
`,x=`    // Dry, immobile horizon. Keep spindrift low and moving across
    // the plate. No floating discs, concentric rings or radial splash.
    if(y<.243){
      vec4 rock=dTap(vec2(p.x*6.4,k+.3));
      float ridge=.016*rock.b+.019*rock.g+.009*rag(p.x,k+9.);
      float lift=smoothstep(.0,.142,abs(dx));
      float y0=y-shelf;
      float hill=smoothstep(-.001,.001,ridge*lift-y0);
      vec3 shadow=vec3(.024,.09,.162)*(.37+.49*rock.x);
      c+=vec3(.05,.22,.37)*dLobe(y0*24.)*(.34+.73*air)*dFall(.205,.243,y);
      c=mix(c,shadow,hill*dFall(.17,.205,y));
      if(y<shelf+.001)c=mix(floe(p,s,z,light),c,smoothstep(-.001,.001,y0));
      c+=ion*dLobe(y0*205.)*(.10+.22*light)*(.16+.72*cloud.g);
      vec4 drift=dTap(vec2(p.x*3.7-.33*t,212.*y0+k));
      float wind=dLobe((y0-.006*rock.y)*96.)*drift.y*cloud.g;
      c+=ion*wind*(.27+.31*s.full+.23*z.after);
    }
    vec2 contact=vec2((p.x-z.src)*uAspect,y-port);
    c+=corona*dSpot(contact*21.)*(.47*z.stroke+.082*z.after);
    c+=flash*dSpot(contact*85.)*z.stroke*1.37;
    vec2 hit=vec2(dx,y-shelf);
    float impact=z.shock+.081*z.after;
    c+=flash*impact*(1.03*dSpot(hit*vec2(24.,118.))+1.7*dSpot(hit*61.));
    c+=corona*impact*(.46*dSpot(hit*19.)+.38*dLobe(hit.y*94.)*dLobe(dx*8.));
    return c*(.63+.224*s.full+.146*s.high);
  }
`,m={waterOptics:o,triadMotion:a,strikeTints:s,dischargeState:r,fieldPinch:l,auroraCurtain:c,ionPocket:i,jaggedNoise:f,strikePath:n,ionFilament:h,lightningBranch:p,lightningLeader:d,iceCrack:g,iceImpact:u,contactPlane:v,polarActivity:y,returnBranches:k,groundFracture:x};function z(t={}){const e={...m,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
${e.strikeTints}
${e.dischargeState}
${e.fieldPinch}
${e.auroraCurtain}
${e.ionPocket}
${e.jaggedNoise}
${e.strikePath}
${e.ionFilament}
${e.lightningBranch}
${e.lightningLeader}
${e.iceCrack}
${e.iceImpact}
${e.contactPlane}${e.polarActivity}${e.returnBranches}${e.groundFracture}`}const S=z();export{S as polarWake};
