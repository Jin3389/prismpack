import{m as o}from"./heat-D0didjbR.js";import{l as a}from"./leaf-D_eMu1H4.js";const l=`  float wgBell(float x){return exp2(-x*x);}
  float wgTime(){return uAge*(uB==1.?1.14:uB==9.?.90:1.);}
  float wgSide(){return uSeed>.51?-1.:1.;}
  vec4 wgContact(float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float seed=uSeed*6.283;
    float relay=uB==11.?1.:0.;
    float start=.375+.06*cos(seed)-.084*relay;
    float spread=smoothstep(.65,1.64,t);
    float impact=wgBell((t-.86)*5.16);
    float recovery=wgBell((t-1.42)*4.35);
    float settle=smoothstep(1.63,2.94,t);
    float phase=t*.88+.47*sin(.79*t+seed);
    float x=start+(.139+.139*relay)*spread;
    x+=settle*(.18*sin(phase+seed)+.066*sin(.67*t-seed));
    float load=impact*(.52+.26*full+.22*high);
    load+=relay*.44*wgBell((t-1.23)*6.)*high;
    load+=full*settle*(.29+.18*cos(phase*2.+2.*seed)+.068*sin(2.2*t));
    float recoil=recovery*(.21+.31*full+.48*high);
    float y=.919+.139*(1.-smoothstep(-.06,.69,t))-.064*load+.052*recoil;
    y+=settle*.009*sin(1.48*t+seed);
    return vec4(x,y,load,recoil);
  }`,s=`  float wgWeight(float x,vec4 contact){
    float w=.19+.086*step(3.5,uTier);
    return contact.z*wgBell((x-contact.x)/w);
  }`,i=`    // The opening warms as the light comes down. Transmitted shafts spread
    // out from this point and are occluded under the loaded branches.
    vec2 shadow=mat2(.8,.6,-.6,.8)*vec2(p.x+.017*sin(y*6.+seed),y+.044*local-.019*send);
    vec4 mist=dTap(shadow*vec2(5.2,4.4)+vec2(.061*t,seed-.035*t));
    vec4 glade=dTap(mat2(.92,-.392,.392,.92)*shadow*12.7+mist.xy*1.03);
    vec4 grove=dTap(shadow*27.5+1.21*glade.zw);
    vec4 canopy=dTap(shadow*63.+.86*grove.zy);
    float holes=smoothstep(.33,.83,.42*glade.y+.36*grove.z+.22*canopy.x);
    float depth=dLobe((y-.884)*4.8);
    vec3 leaf=vec3(.217,.572,.128);
    vec3 gold=vec3(1.,.74,.287);
    vec3 milk=vec3(1.,.986,.77);
    vec3 c=vec3(.005,.025,.026)+vec3(.036,.152,.102)*mist.z*(.31+.75*glade.x);
    c+=vec3(.059,.211,.061)*holes*(.62+grove.w)*(.76+.51*depth);
    c+=leaf*holes*holes*(.12+depth*.38);
    float angle=d.x/(.127+abs(d.y));
    vec4 band=dTap(vec2(10.61*angle+.19*t,seed+.24*t));
    float shafts=dLobe((angle+.26)*1.37)*(.31+.69*band.y*band.y);
    shafts+=.34*dLobe((angle-.38)*4.56)*(.47+.53*band.x);
    float shade=1.-.75*local*smoothstep(.017,.11,-d.y);
    float sun=shafts*shade*(.39+.4*glade.g+.24*mist.w);
    float incident=.42+.34*full+.24*high+.41*send;
    c+=gold*sun*depth*incident*(.17+.38*holes+.25*send);
    c+=milk*sun*incident*(.112+.47*scatter)*dFall(-.094,.03,d.y)*(.39+.61*depth);`,r=`    // At contact the luminous body spreads laterally, between the leaves.
    // On release it divides into smaller shafts and follows the gaps up.
    float squash=.58*load;
    vec2 lens=d*vec2(1.-.34*load,1.+squash);
    vec4 silk=dTap(lens*vec2(23.,31.)+vec2(.23*t,.56*t)+seed);
    vec4 prism=dTap(lens*vec2(56.,61.)+silk.rg*1.19+vec2(.12,-.55)*t);
    float radius=.017+.005*full+.008*high+.006*send;
    float inside=length(lens)/radius;
    float warmth=.31+.54*full+.26*high;
    float core=dLobe(inside*(1.08+.28*silk.x));
    float ring=dLobe((inside+.26*silk.g+.1*prism.z-.93)*5.);
    float bloom=dLobe(inside*.42);
    c+=vec3(1.,.56,.122)*bloom*warmth*(.49+.49*silk.w+.36*scatter);
    c+=milk*warmth*(core*(1.82+1.21*prism.r)+ring*.63*prism.w);
    c+=gold*dLobe(d.y*(46.+73.*load))*dLobe(d.x*6.)*(.38+1.12*load)*silk.x;
    float split=dLobe((d.x+.19*d.y)*39.)*dLobe(d.y*12.);
    float axis=dLobe(d.x*(68.-29.*load))*dLobe(d.y*19.);
    c+=milk*(.19*split+.34*axis)*(.19+.88*send+.46*high)*silk.g;
    float glitter=dDust(p+vec2(.021*sin(.93*t+5.*y),-.029*t),38.,t,.078);
    float distant=dDust(p+vec2(-.01*t,-.012*t),16.,t,.094);
    float drift=t*.048+.12*smoothstep(.98,1.91,t);
    float motes=dDust(p-vec2(.008*sin(1.7*t),drift),61.,t,.091);
    c+=milk*(.18+.63*depth+.74*spill)*glitter*(.31+.62*full);
    c+=gold*(.51*distant+.87*motes)*(.22+.57*depth+high*scatter)*(.4+sun+.34*high);`,f=`    // Broken pools of reflected light drift between the lower boughs.
    if(y<.39){
      float foot=dLobe((y-.129)*7.7);
      vec4 later=wgContact(t-.31);
      float transmitted=dLobe((x-later.x)*2.53);
      float through=(.136+.665*spill+.27*later.w+.15*high*dwell)*full;
      vec2 bank=mat2(.73,.68,-.68,.73)*p*12.5+.42*mist.yw;
      vec4 blur=dTap(bank+vec2(.15*t,seed));
      vec4 scatterLeaf=dTap(bank*2.35+1.27*blur.xy);
      float dapple=smoothstep(.31,.872,.45*blur.w+.3*scatterLeaf.r+.25*glade.g);
      float air=transmitted*(.31+.51*holes+.35*dapple)+.39*dapple;
      c+=vec3(.91,.94,.36)*foot*air*through;
      c+=gold*foot*through*(.36+air)*(.65*distant+.85*glitter+1.32*motes);
      c+=leaf*foot*(.11+.19*full)*dapple;
      float grain=dDust(p-vec2(.0,.039*t),26.,t,.093);
      float trail=(.24+.76*later.w)*transmitted*foot;
      c+=milk*grain*(.34+.81*trail)*full;
      float proj=(x-later.x)/max(.43,1.-y);
      float fan=dTap(vec2(14.*proj,seed+.285*t)).r;
      float aperture=dTap(vec2(4.1*proj+.048*t,seed-.19*t)).w;
      float shaft=smoothstep(.26,.93,.31*fan+.69*aperture);
      c+=vec3(.94,.93,.55)*shaft*foot*(.54+.65*through)*(.29+.46*spill)*full;
      c+=vec3(.97,.84,.46)*foot*transmitted*through*fan*fan*.36;
    }`;function n(e={}){return`  vec3 canopyScene(vec2 uv){
    float x=.5+(uv.x-.5)*wgSide(),y=uv.y,s=uAspect;
    float t=wgTime(),seed=uSeed*6.283;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec4 source=wgContact(t);
    float load=source.z;
    float send=source.w;
    float dwell=smoothstep(1.89,3.3,t);
    float local=wgWeight(x,source);
    float spill=high*dLobe((t-1.73)*3.24);
    float scatter=dLobe((t-1.24)*3.79);
    vec2 p=vec2(x*s,y);
    vec2 d=vec2((x-source.x)*s,y-source.y);
${e.firstLight??i}
${e.reflectedRays??r}
${e.lowerBoughs??f}
    return c*(.46+.34*full+.2*high)*(.43+.57*smoothstep(.0,.14,y));
  }`}const c=n(),R=`
${l}
${s}
`,q=`
${c}
`,d=`  float fg(float a){return exp2(-a*a);}
  float forgeSign(){return (uB==9.||uB==5.||uCut==2.||uSeed>.69)?-1.:1.;}
  float forgeTime(){return uAge*(uB==1.?1.14:uB==9.?.88:1.);}
  float forgeSeed(){return uSeed*19.+uCut*2.3;}
  float forgeFoot(float y,float t){
    float low=1.-smoothstep(.12,.79,y);
    float turn=smoothstep(.715,.924,y);
    // Pin the source in the pool. Both bends propagate towards the shoulder.
    float sway=.014*sin(y*13.-t*3.61+forgeSeed())+.01*cos(y*6.-t*1.78);
    return .047+turn*.134+low*low*(uB==9.?.42:.23)+sway*smoothstep(.078,.32,y);
  }`,h=`  // A slug leaves the vent before it reaches the shoulder. The leading
  // edge and the slower recovery pass through the sheet only once per load.
  float forgeLoad(float t){
    if(uTier<3.5||t<2.9)return 0.;
    float period=4.58+.56*uSeed;
    float phase=mod(t-3.23-.47*uSeed,period)-1.7;
    return smoothstep(-.32,.014,phase)*(1.-smoothstep(.014,.7,phase));
  }
  float forgeStrain(float x,float t){
    float run=max(0.,x-.165);
    return forgeLoad(t-run*(1.12+.18*run))*fg((x-.204)*1.31);
  }`,p=`  float forgeCrest(float x,float t){
    float z=x-.166;
    float sweep=uB==2.||uCut==1.?1.:0.;
    float bow=uB==9.?.136:.086;
    float h=.873+z*(.163-.063*sweep)-bow*2.8*z*z;
    h+=.012*sin(10.*x-1.8*t+forgeSeed())+.008*sin(19.*x-2.71*t+.72);
    h-=.048*sweep*z+.056*step(1.5,uCut)*z;
    if(uTier>3.5&&t>3.)
      h+=.049*forgeStrain(x,t)-.014*forgeStrain(x,t-.39);
    return h;
  }
  float forgeCatch(float t){return .5+.5*cos(1.72*t+.65*sin(.91*t+forgeSeed()));}`,u=`    // A pool seen edge-on. The outgoing compression reaches the lips in order.
    if(y<.36){
      float floorY=.128+.041*x+.026*sin(x*4.+seed);
      float depth=floorY-y;
      float perspective=1./(.51+max(-.071,depth)*3.7);
      vec2 q=vec2((x-.24)*s*7.,.94)*perspective;
      vec4 ash=forgeFlow(q+vec2(-.19*t,.11*t));
      vec4 rock=dTap(q*vec2(6.,14.)+ash.ba*2.9);
      lipY+=.018*(ash.z-.5)+.008*(rock.y-.5)+.009*sin(vent*29.+seed);
      float seam=ash.y+.128*(rock.z-.5)-.53;
      float vein=fg(seam*24.)*.57+fg(seam*12.)*.43;
      float warmth=.46+.41*smoke.y+.38*sin(5.*x-.88*t+seed);
      float pressure=fg((t-.13-.34*abs(x-source))*5.4)+peak*fg((t-1.11-.35*abs(x-source))*5.8);
      pressure+=.64*charge*fg(vent*10.);
      float heat=vein*(.22+.49*warmth+pressure*.58)+.086*rock.y;
      vec3 basalt=vec3(.095,.035,.039)*(.41+.91*rock.r)+forgeMetal(heat,ash.w)*glow;
      c+=ember*fg(depth*21.)*(.06+.29*pressure+.29*ash.z)*glow;
      c=mix(c,basalt,smoothstep(-.051,.025,depth+.059*(ash.z-.5)));
      float crack=fg(vent*9.4)*fg(lipY*37.);
      float pool=fg(vent*(14.4-2.2*heavy))*fg(lipY*61.);
      float depthHeat=.63+.25*pressure+.15*ignite+.12*breathe;
      float sourceHeat=depthHeat*(.48*crack+.87*pool+.36*vein*crack);
      c+=forgeMetal(sourceHeat,.29*rock.x)*glow*(.83+.45*ash.x);
    }`,g=`    // Free plume at the outer shoulder. The leading lip travels upwards.
    if(x<.68||y<.32){
      float lift=rise*(.92-.24*sweep);
      float distanceUp=max(.0,above);
      float travel=t-distanceUp*.38;
      float feed=smoothstep(.08,.31,travel)*(1.-smoothstep(.95,1.47,travel));
      float flowPulse=full*forgeCatch(t-distanceUp*1.64)*rest;
      float arrived=1.-smoothstep(lift+.013,lift+.166,y-.19*sweep);
      float base=fg((y-.185)*8.);
      float taper=1.-smoothstep(.77,.94,y);
      float slug=forgeLoad(t+1.36*(1.-smoothstep(.07,.87,y)));
      float shape=.017+.022*base+.008*full+.012*heavy+.01*feed+.017*slug;
      float advect=y-flow*.427;
      vec2 gas=vec2(d*17.+.71*sin(6.4*advect+seed),advect*6.);
      vec4 n=forgeFlow(gas+vec2(seed,.0));
      float strip=(d+.056*(n.y-.5)+.032*(n.z-.5))/shape;
      float heat=fg(strip*1.13)*(.12+1.22*n.x+.39*n.z);
      float thread=fg((strip+.45-.77*n.w)*5.4)*(.2+.8*n.x);
      float root=smoothstep(-.012,.014,lipY+.006*(n.w-.5));
      float coreTemp=mix(.86*fg(d*(24.-4.*heavy)),heat+thread*.53,smoothstep(.009,.072,lipY));
      float jet=coreTemp*taper*arrived*(.69+.57*feed+.13*heavy+.11*flowPulse+.54*slug)*root;
      float bed=fg(lipY*25.)*fg(d*12.2)*arrived;
      c+=bed*fg(d*24.)*gold*(.14+.34*feed+.13*flowPulse)*glow;
      c+=bed*(ember*(.18+.26*n.z)+gold*(.09+.28*feed+.11*flowPulse)*n.x);
      c+=forgeMetal(jet,thread)*glow+ember*fg(d*9.)*taper*arrived*glow*n.y*.29*root;
    }`,v=`    if(y>.46){
      float h=.009+.013*full+.016*burst+.008*peak*wake+.008*strain;
      float advance=.39*t+.26*(1.-exp(-3.8*t))+.33*smoothstep(.86,1.62,t);
      vec2 along=vec2((x-advance)*5.+seed,edge*33.);
      vec4 q=forgeFlow(along);
      vec4 l=dTap(vec2(7.*(x-advance),edge*117.+2.4*q.y));
      float warp=(q.x-.5)*(.051-.034*burst-.026*strain)+.013*(l.z-.5);
      float core=(edge+warp)/h;
      float sheet=fg(core*1.67)*(.26+.74*q.w);
      float curls=fg((core+.47+.37*sin(x*10.-t*2.7)+.47*q.y)*5.8);
      float sparks=smoothstep(.38,.76,l.r*.58+q.w*.42);
      float rim=fg((core-.18)*10.)*(.18+.92*sparks);
      float molten=sheet+.39*curls+.19*rim+.16*fg(core*.68);
      vec3 forgeSheet=forgeMetal(molten*(.66+.49*drive),rim)*.82;
      forgeSheet+=argent*(rim+.43*curls)*(.15+.91*burst+.43*peak*wake);
      // The compressed lip whitens only on the face towards the light.
      if(strain>.001){
        float fold=fg((core-.58-.16*q.b)*5.1);
        forgeSheet+=argent*strain*(.41+1.18*sparks)*fold;
        c+=argent*strain*fg((edge-.037)*19.)*(.12+.38*smoke.w)*window;
      }
      // Rays originate in one broad white opening. The dark gaps linger.
      float fall=max(.015,.13-ray.y);
      float angle=(ray.x-.86*ray.y)/fall;
      float pressure=(.16+.43*full+.24*peak+.54*ignite+.33*breathe);
      vec4 silk=dTap(vec2(angle*5.3+.23*t,.34*t+seed));
      float light=fg((angle+.46)*1.53)*fg(ray.y*3.3);
      float curtain=light*(.22+.58*silk.z*silk.z+.17*dTap(vec2(47.*angle,t*.27)).w);
      float ceiling=smoothstep(-.067,.023,edge+warp);
      c+=argent*pressure*curtain*(.09+.84*ceiling)*(.42+.58*smoke.w);
      c+=argent*glow*fg(length(ray)*10.)*(.33+.33*meet);
      c+=forgeSheet*window*drive+gold*window*fg(core*.59)*(.23+.31*burst)*dusk;
      c+=ember*fg((edge+.053)*11.)*window*drive*.27;
      float flash=(.75*meet+peak*clampDown+.26*breathe+.14*full);
      c+=argent*(hotSpot*1.57+pinch*fg(edge*32.)*.74)*flash;
      c+=gold*fg((edge-.018)*56.)*fg(z*18.)*flash;
    }`;function m(e={}){return`  vec3 forgeScene(vec2 uv){
    float hand=forgeSign();
    float x=(uv.x-.5)*hand+.5,y=uv.y,s=uAspect,t=forgeTime();
    float full=step(2.5,uTier),peak=step(3.5,uTier);
    float seed=forgeSeed();
    float sweep=uB==2.||uCut==1.?1.:0.;
    float heavy=uB==9.?1.:0.;
    float keen=step(1.5,uCut);
    float rise=smoothstep(.03,.50,t);
    float meet=fg((t-.59)*5.5);
    float clampDown=fg((t-.895)*11.2);
    float rest=smoothstep(1.66,2.68,t);
    float wave=forgeCatch(t);
    float breathe=rest*wave*wave;
    float charge=forgeLoad(t+1.36);
    float strain=peak>.5&&t>3.?forgeStrain(x,t):.0;
    float ignite=smoothstep(.19,.53,t)*(1.-smoothstep(.93,1.43,t));
    float glow=.27+.34*full+.22*peak+.46*meet+.27*breathe;
    float flow=t+.42*(1.-exp(-3.8*t));
    vec3 gold=vec3(1.,.621,.235);
    vec3 argent=vec3(1.,.923,.755);
    vec3 ember=vec3(1.,.108,.019);
    float d=(x-forgeFoot(y,t))*s;
    float source=.047+(heavy>.5?.42:.23);
    float baseY=.093+.013*sin(source*4.+seed);
    float above=y-baseY;
    float path=forgeCrest(x,t);
    float edge=y-path;
    float z=(x-.165)*s;
    vec2 p=vec2(s*x,y);
    float haze=fg(length(vec2(.89*z,y-.857))*4.66);
    float foot=fg((y-.13)*6.2);
    vec4 smoke=forgeFlow(p*vec2(6.,4.)+vec2(.1,-.26)*flow+seed);
    float dusk=.17+1.23*smoke.x*smoke.y;
    vec3 c=vec3(.022,.012,.026)+vec3(.14,.032,.026)*dusk;
    c+=vec3(.13,.104,.108)*fg((x-.91)*2.7)*smoothstep(.12,.91,y)*dusk;
    c+=vec3(.27,.056,.01)*haze*(.27+.8*dusk)*(glow+peak*clampDown);
    c+=ember*foot*glow*dusk*(.27+.27*heavy);
    // Keep the molten opening fixed in the crust. A small hot seam
    // spreads along the vent lip under the column, even at low pressure.
    float vent=(x-source)*s;
    float lipY=above;
${e.moltenPool??u}
${e.plumeRise??g}
    // Incandescent air bends down into the droplet fan. Local pressure
    // tightens loose eddies into long, thin, hot laminae at the hit.
    // One travelling front. The impact changes the leading lip's speed
    // without replacing its position. The wake cools from near to far.
    float launched=smoothstep(.28,.86,t);
    float push=smoothstep(.85,1.79-.14*keen,t);
    float end=.23+.28*full;
    float front=mix(.12+(end-.12)*launched,.105+.19*launched+.99*push,peak);
    float local=t-max(.0,x-.165)*(.57-.13*keen);
    float burst=peak*smoothstep(.829,.959,local)*(1.-smoothstep(1.36,2.07,local));
    float breath=rest*forgeCatch(t-.95*x);
    float wake=breath*breath;
    float drive=.23*full+.28*peak+burst+.36*wake+.31*meet+.52*strain;
    float reach=rise*(1.-smoothstep(front-.105,front+.123,x));
    float cool=peak*smoothstep(1.36,2.07,local);
    reach*=1.-cool*smoothstep(.49,1.12,x)*(.94-.39*wake-.62*strain);
    reach*=mix(.16+.36*full,1.,smoothstep(.77,1.03,t));
    float window=reach*smoothstep(.012,.165,x);
    float pinch=(.62+.38*peak)*fg((z+.013)*10.);
    vec2 ray=vec2((x-.82)*s,y-.998);

    float hotSpot=fg(length(vec2(z,y-.873))*23.);
${e.loadedFold??v}
    float fleck=dDust(p-vec2(.018,.06)*flow,37.,flow,.117);
    c+=gold*fleck*(.13+.53*full+.5*peak)*(foot+.21+haze);
    return c*(.65+.26*full+.12*peak)*(.61+.39*smoothstep(.0,.127,y));
  }`}const w=m(),C=`
${d}
${h}
${p}
`,F=`
${o}${w}
`,y=`  float leafSign(){return uB==5.||uB==1.||uSeed<.42?-1.:1.;}
  float leafTime(){return uTier<2.5?uAge:uAge*(uB==1.?1.18:uB==9.?.89:1.);}
  float leafPulse(float t){return .5+.5*sin(1.43*t+uSeed*6.28+.67*sin(.93*t));}
  float leafRoot(float t){return .076+.021*sin(uSeed*27.);}
  float leafLanding(){return 1.12;}
  float leafSwell(float t){
    return smoothstep(leafLanding(),2.34,t)+.097*exp2(-pow(abs(t-2.19)*3.35,2.));
  }`,x=`  // Both generations read the same blade coordinates, including the scar.
  vec3 lamina(vec3 bg,vec2 p,float t,float young,float full,float high,float sprout,float life,float tilt,float lag){
    float seed=6.283*uSeed;
    float lateral=uB==2.?1.:0.;
    float hanging=uB==5.?1.:0.;
    float sway=.014*sin(t*.88+seed)+.007*sin(1.73*t+seed);
    float l0=leafRoot(t);
    float unfold=sat(sprout);
    float stem=mix(-.062,l0,young);
    float span=mix(.89+.055*sin(seed),.27+(.35+.21*high)*sprout,young);
    float l=(p.x-stem)/span;
    if(l<-.02||l>1.025)return bg;
    float a=sat(l);
    float arch=sin(3.141593*a);
    float curl=.012*sin(7.2*a+seed)*arch+.005*cos(17.*a+seed)*arch;
    float bend=sway*a*a+.006*sin(7.*a-.86*t)*a;
    float old=.954-(.131+.039*hanging-.059*lateral)*a+.018*arch;
    float archY=.109+(.057+.031*unfold)*a+.025*arch+.018*(1.-unfold)*arch;
    // Keep the support of the primary vein. Only the distal tip flexes.
    float blade=archY+curl*.62+.0038*lag*smoothstep(.68,1.,a);
    float openFold=1.-smoothstep(.06,.52,unfold-a*.51);
    float spine=mix(old+bend+curl,blade,young);
    float width=mix(.081-.008*hanging,(.069+.005*high)*(.25+.75*unfold),young);
    float side=(p.y-spine)/width;
    float roll=1.-young*(.71*openFold+.032*tilt);
    float v=side/roll;
    if(abs(v)>1.56)return bg;

    vec4 macro=dTap(vec2(a*7.3,v*2.36)+seed);
    vec4 tissue=dTap(vec2(a*28.,v*7.3)+macro.xy*.86+seed);
    vec4 fine=dTap(vec2(a*86.,v*21.)+tissue.wz*2.1);
    float vane=v+.068*(tissue.x-.5)+.039*(macro.r-.5);
    float ribs=9.6+1.57*cos(seed);
    vec4 veins=leafRibs(vec2(a,vane),tissue,fine,ribs);
    float tooth=fract(a*32.+.43*step(.0,v)+tissue.y*.32);
    float lobes=.033*(1.-abs(tooth*2.-1.))+.081*(macro.x-.5)+.046*(fine.z-.5);
    float profile=pow(max(.0001,arch),.72)*(1.19-.47*a+lobes+.06*veins.a);
    float outer=profile-abs(vane)*(.94+.139*sin(v*2.+seed+4.*a));
    float edgeWidth=fwidth(outer);
    float aa=max(.54*edgeWidth,.018+young*(.036*(1.-unfold)+.012*openFold));
    float alpha=smoothstep(-aa,aa,outer)*smoothstep(.0,.036,a)*(1.-smoothstep(.971,1.,a));
    // Spread subpixel silhouette highlights while conserving their intensity.
    float coverage=inversesqrt(1.+75.*edgeWidth*edgeWidth);
    float rim=coverage*leafLobe(outer*(25.*coverage));
    // The supply moves from blade tissue into the standing skeleton.
    float scar=.33*macro.z+.37*tissue.w+.13*fine.y+.07*macro.r+.11*abs(vane);
    float dissolve=smoothstep(.16,.97,t);
    float scab=scar+.36*veins.x+.087*veins.y+.045*veins.a;
    float progress=.129+(.248+.079*full+.108*high)*dissolve;
    progress+=.049*life*sin(12.*a-1.18*t+seed)+.045*(a-.42);
    float solid=smoothstep(-.085,.078,scab-progress);
    float lip=leafLobe((scab-progress)*16.);
    float xylem=veins.x+.23*veins.y;
    float relief=.27*veins.z+.09*veins.a+.2*(fine.w-.43);
    float sun=leafLobe((a-.42-.27*sin(t*.54+seed))*3.2);
    float warmth=.29+.41*sun+.14*macro.b+.154*tissue.x;
    float shade=sat(.43+.34*vane+.16*sin(11.*a-1.04*t)+relief);
    float glint=leafLobe((vane+.34+.23*sin(7.*a-.96*t))*4.8);
    if(young>.5){
      // Specular motion follows the lit fold of the turning blade.
      shade=sat(.445+.34*vane+.12*sin(9.*a+seed)+.067*tilt+relief);
      glint=leafLobe((vane+.32+.19*sin(6.*a+seed)+.15*tilt)*4.8);
    }
    vec3 col;
    if(young<.5){
      float shed=leafLobe((t-.58-a*.24)*5.1);
      vec3 dry=mix(vec3(.089,.026,.061),vec3(.64,.255,.079),shade*warmth);
      dry+=vec3(.41,.197,.055)*(xylem*.77+glint*.17)*warmth;
      col=dry*mix(.51,1.12,tissue.g)+vec3(.55,.39,.16)*rim*(.31+sun);
      col+=vec3(1.,.53,.15)*(lip+.38*xylem)*(.074+shed*(.5+.56*high)+life*(.16+.23*sun));
      col+=vec3(.97,.37,.162)*veins.x*life*(.19+.29*sun);
      alpha*=max(solid,sat(veins.x*1.55+.42*veins.y));
    }else{
      // Reveal the live margin as a fold. Fine vein noise lights up inside
      // the blade but cannot punch single-pixel holes through the growing tip.
      float edge=1.4*unfold-.104-.94*a-.09*abs(vane);
      float receive=smoothstep(-.104,.084,edge+.043*(macro.z-.5)+.035*veins.x);
      float wave=leafLobe((edge-.047+.04*veins.x)*6.5)*(1.-smoothstep(.70,.84,unfold));
      float feed=leafLobe((a-.49-.51*sin(.86*t+seed))*6.)*life;
      float sheen=leafLobe((vane+.13-.26*sin(3.7*a+seed)-.23*tilt)*6.8);
      float fleck=smoothstep(.36,.87,tissue.w+.11*fine.g);
      vec3 jade=mix(vec3(.008,.071,.066),vec3(.105,.375,.201),shade);
      float green=sat(.43*macro.b+.24*tissue.g+.31*sun+.22*vane-.18);
      jade=mix(jade,vec3(.55,.77,.142),green*green)*(.71+.33*warmth);
      col=jade*(.7+.39*tissue.r+.24*veins.z)+vec3(.15,.365,.133)*xylem;
      col+=vec3(.78,.92,.46)*(.49*rim+.32*glint*shade)*warmth;
      col+=vec3(.84,1.,.30)*(wave*(.21+.65*xylem)+feed*xylem*.58)*(.38+.71*high);
      col+=vec3(.24,.423,.089)*smoothstep(.06,.86,vane)*(.13+sun*.53);
      col+=vec3(.69,.91,.84)*sheen*(.06+.24*fleck)*(.45+.55*sun)*full;
      col+=vec3(1.,.82,.23)*xylem*leafLobe((a-.41-.44*sin(t*.71+seed))*9.)*high*(.36+fleck*.43);
      // A rolled shoot is only a few pixels wide. Resolve its smooth midrib
      // first and expose the smaller veins as the blade opens.
      float detail=smoothstep(.14,.55,unfold-.09*openFold);
      vec3 bud=mix(vec3(.054,.24,.116),vec3(.73,.96,.27),leafLobe((vane-.15)*1.69));
      col=mix(bud*(.78+.23*wave),col,detail);
      alpha*=mix(smoothstep(-.132,.104,edge),receive,detail)*smoothstep(.0,.22,unfold);
    }
    return mix(bg,col,alpha);
  }`,b=`  // A brief load, then a much smaller spring return and a quiet interval.
  // The smaller blade leans into the same air from the opposite side.
  vec3 shoot(vec3 c,vec2 p,float t,float full,float high,float sprout,float life,float twin){
    if(sprout<=.0)return c;
    float seed=uSeed*6.283;
    float clock=t-.31*twin;
    float draft=.68*sin(1.14*clock+seed)+.32*sin(1.87*clock+1.38*seed);
    float load=smoothstep(-.17,.96,draft);
    float settle=clock-2.14;
    float spread=leafLobe(settle*4.34)-.26*leafLobe((settle-.37)*5.9);
    float tilt=full*spread+life*(load-.33+.11*sin(.67*clock+seed))*(1.-1.91*twin);
    float lag=life*.57*cos(1.14*clock+seed)*load+full*leafLobe((settle-.24)*6.);
    float angle=(.046+.008*twin)*tilt;
    float cs=cos(angle),sn=sin(angle);
    float root=leafRoot(t);
    vec2 anchor=vec2(root,.109-.01*twin);
    vec2 unit=vec2(uAspect,1.);
    vec2 d=(p-anchor)*unit;
    // Invert one rotation about the petiole in physical screen space.
    vec2 r=vec2(dot(d,vec2(cs,sn)),dot(d,vec2(-sn,cs)))/unit;
    // The back shoot follows a lower arch into the gap below the front
    // blade. Keep the petiole fixed and avoid adding a second sway.
    if(twin>.5){
      float reach=smoothstep(.015,.41,r.x);
      r.y=(r.y+.031*r.x+.056*reach-.019*smoothstep(.33,.49,r.x))/.62;
      r.x*=1.14;
    }
    vec2 blade=r+vec2(root,.109);
    if(abs(d.x)<.043 && d.y<.028){
      float k=sat((d.y+.054)/.069);
      float axis=d.x+.013*(1.-k)-.005*k*k+.002*sin(4.3*k);
      float radius=.0048-.0022*k;
      float section=axis/radius;
      float end=mix(-.023,.016,smoothstep(.0,.18,sprout));
      float base=smoothstep(-.055,-.016,d.y)*(1.-smoothstep(end-.014,end,d.y));
      float skin=1.-smoothstep(.51,1.39,abs(section));
      float shine=leafLobe((section+.37)*2.45);
      vec3 sap=mix(vec3(.035,.088,.035),vec3(.55,.89,.20),(.27+.61*shine)*(.4+.6*k));
      c=mix(c,sap,skin*base*smoothstep(.0,.21,sprout));
    }
    return lamina(c,blade,t,1.,full,high,sprout,life,tilt,lag);
  }`,k=`  vec3 loamScene(vec2 uv){
    float x=.5+(uv.x-.5)*leafSign(),y=uv.y;
    float t=leafTime(),seed=uSeed*6.283;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float life=full*smoothstep(1.81,3.46,t);
    float shed=leafLobe((t-.7)*4.2);
    float sprout=full>.5?leafSwell(t):.91*smoothstep(leafLanding(),1.65,t);
    float pulse=leafPulse(t);
    float flourish=leafLobe((t-2.16)*2.64);
    float hit=leafLobe((t-leafLanding())*9.6);
    vec2 p=vec2(x,y);
    vec2 world=vec2(x*uAspect,y);
    float soil=.089+.012*sin(5.46*x+seed)+.016*sin(13.*x-1.9);
    float near=leafLobe((y-soil)*8.5);
    float source=leafLobe(length(vec2((x-.16)*uAspect,y-.89))*5.);
    float receive=leafLobe((x-leafRoot(t)) * 6.);
    float light=.24+.23*full+.22*high;
    vec4 fog=dTap(world*vec2(6.,5.)+vec2(.093*t+seed,.086*t));
    vec4 moss=dTap(world*vec2(27.,17.)+fog.xy*2.17);
    vec4 motes=dTap(world*vec2(69.,39.)+moss.yw*1.51);
    float pool=leafLobe((y-.164)*6.4);
    float sun=leafLobe((x-.48-.28*sin(.56*t+seed))*3.);
    vec3 gold=vec3(1.,.655,.21);
    vec3 mint=vec3(.37,.99,.47);
    vec3 c=vec3(.019,.012,.037)+vec3(.126,.049,.176)*fog.g*(.5+.56*moss.x);
    float ray=(x-.063)*uAspect/max(.125,1.14-y);
    float shafts=dTap(vec2(ray*8.+.14*t,t*.19)).w;
    float gleam=(.29+.71*shafts*shafts)*leafLobe((ray-.58)*1.23);
    float drop=.15+.29*life+.24*high*life*pulse+.74*shed;
    float twilight=leafLobe((y-.932)*4.7);
    c+=vec3(.47,.205,.47)*(gleam+.35*source)*twilight*(.52+drop)*(.33+.89*fog.x);
    c+=gold*source*(.11+.34*shed+.12*life*sun);
    float germ=hit*.86+.43*sprout+.17*pulse*life;
    float bank=light*(.41+.41*fog.x+.43*sun);
    c+=vec3(.033,.224,.153)*(1.37-y)*fog.r*bank*(.23+sprout);
    c+=mint*pool*(.16+sun*.14)*germ*bank;
    c+=vec3(.58,1.,.17)*receive*near*light*(.14+germ*.64);
    // The rising bend of a second, smaller shoot catches the transmitted light.
    if(y<.38){
      // The soil is dry and fixed. Drifting fog modulates the light only.
      vec2 soilUV=mat2(.8,.6,-.6,.8)*world;
      vec4 mound=dTap(soilUV*17.3+seed);
      vec4 humus=dTap(mat2(.6,-.8,.8,.6)*world*47.+mound.yz*.74);
      vec4 grit=dTap(soilUV*133.+.64*humus.xw);
      float delta=y-soil+.028*(mound.r-.5)+.015*(humus.z-.5)+.007*(grit.w-.5);
      float ground=1.-smoothstep(-.026,.022,delta);
      float mantle=leafLobe(delta*42.);
      float groundLight=(.12+.46*germ)*(.54+.46*sun);
      vec3 bed=mix(vec3(.01,.012,.023),vec3(.087,.060,.071),.51*mound.w+.49*humus.g);
      bed*=.73+.46*grit.z;
      bed+=vec3(.12,.28,.069)*mantle*(.21+.79*humus.y)*groundLight;
      float flecks=dDust(soilUV+seed,46.,t*.42,.115);
      float bokeh=dDust(soilUV.yx-1.4,19.,t*.31,.167);
      bed+=mix(gold,mint,mound.x)*(.18+germ*.44)*(.79*flecks+.42*bokeh);
      c+=vec3(.16,.42,.078)*mantle*groundLight*(.41+.59*grit.y);
      c=mix(c,bed,ground);
      float front=x-.06-.98*sprout;
      c+=vec3(.7,1.,.18)*leafLobe(front*4.6)*pool*(.19+.31*mound.x)*flourish*high;
      float kernel=leafLobe(length(vec2((x-leafRoot(t))*uAspect,y-.109))*37.);
      c+=mint*near*receive*(hit+.15*life*pulse)*(.51+.30*humus.x);
      c+=gold*kernel*(hit*1.31+.24*life*pulse);
      c+=gold*kernel*leafLobe((t-1.24)*6.)*high;
      c+=mint*pool*leafLobe((x-.78)*5.)*flourish*high*(.22+.24*mound.w);
      if(high>.5){
        float twin=.84*smoothstep(1.58,2.69,t);
        vec3 shade=vec3(.68,.83,.94);
        c=shade*shoot(c/shade,vec2(1.-x,y),t,full,.0,twin,life,1.);
      }
      float openLeaf=full>.5?smoothstep(leafLanding(),2.25,t):sprout;
      c=shoot(c,p,t,full,high,openLeaf,life,.0);
    }
    if(y>.62)c=lamina(c,p,t,0.,full,high,sprout,life,.0,.0);
    float dust=dDust(world+vec2(.013*sin(t*.7+5.*y),t*.046),42.,t,.108);
    float pollen=dDust(world-vec2(.017*t,t*.028),31.,t,.101);
    c+=gold*dust*(.23+twilight+.41*shed)*(.31+.57*full);
    c+=mint*pollen*(.32+.36*sun)*pool*sprout*(.66+.48*high);
    c+=gold*gleam*twilight*(.23*high*shed+.066*life)*motes.w;
    return c*(.65+.34*full+.08*high)*(.49+.51*smoothstep(.0,.135,y));
  }`,Y=`
${y}
`,P=`
${a}${x}
${b}
${k}
`,S=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,L=`// Fixed points in the moving plane. Light falls off over the head and
// extends back along the ray, with individual lengths and scattering lobes.
float pwStars(vec2 p,vec2 dir,float slide,float zoom,float cut){
 vec4 v=texture2D(uNoise,(floor(p)+.5)/256.);
 vec2 q=fract(p)-.5-.53*(v.zy-.5);
 float along=dot(q,dir);
 float across=dot(q,vec2(dir.y,-dir.x));
 float r=(.015+.054*v.x*v.x)*zoom;
 float tail=along/(r+.007+.16*slide*(.31+v.z));
 float ray=pwSoft(across/r)*pwSoft(tail);
 return smoothstep(cut,.998,v.w)*(.74+.25*sin(uReveal*(1.13+v.x)+v.y*39.))
  *(ray+.125*pwDisc(.32*q/r))*(1.-smoothstep(.264,.47,abs(along)));
}`,T=`vec3 throughSpark(vec2 uv){
 vec2 q=uv;
 vec3 emitted=vec3(0.);
 float transmission=1.;
 if(uIgnition>.5&&(uReveal<2.22+max(.0,uAspect-.58)||abs(uv.x-.5)>.16)){
   float full=step(2.5,uTier),high=step(3.5,uTier);
   float t=uReveal,key=uSeed*57.13;
   float age=(t-pwStart())*pwRate();
   vec2 d=vec2((uv.x-.5)*uAspect,uv.y-pwOrigin());
   float radius=length(d);
   vec2 shift=vec2(0.);
   vec3 white=vec3(1.12,1.07,.949);
   vec3 ice=vec3(.28,.51,.99);
   vec3 gold=vec3(1.14,.59,.172);
   vec3 tint=mix(uSpark,white,.266);
   float residual=full*smoothstep(.91,1.72,age);
   vec2 dir=d/max(radius,.0001);
   float axis=d.x-pwAxis(d.y);
   vec2 p=vec2(axis,d.y);
   vec4 cloud=pwNoise(vec2(13.,11.)*p+vec2(.152*t+key,-.241*t));
   vec4 shear=pwNoise(p*vec2(31.,29.)+cloud.yz*1.91+vec2(-.38*t,key));
   vec4 crystal=pwNoise(p*vec2(96.,117.)+shear.wx*1.94+vec2(.691*t,.84*t));
   float ripple=.59*(cloud.x-.5)+.29*(shear.g-.5)+.12*(crystal.g-.5);
   float side=axis/sqrt(.000061+axis*axis);
   float grit=(.22+.78*cloud.z)*(.49+.82*crystal.w);
   vec3 prism=mix(ice,gold,smoothstep(.14,.87,shear.z+.19*side));
   vec3 fringe=mix(prism,uSpark,.52);
   if(age<1.73+max(.0,uAspect-.58)){
     float lead=age-pwDelay(d);
     float charge=smoothstep(.0,pwStart(),t);
     float impact=pwSoft(age*9.33);
     float flight=smoothstep(-.064,.219,age);
     float escape=smoothstep(.31,1.39,age);
     // The high pass folds out first. The fold then travels down to the
     // lower verge. It never reverses when the ignition dissipates.
     float scar=lead+ripple*(.193-.098*(1.-full))*smoothstep(.002,.084,radius);
     float mouth=smoothstep(-.018,.053,scar);
     float edge=pwSoft(12.7*scar);
     float veil=pwSoft(6.41*scar);
     float trail=pwSoft((scar-.054)*20.4);
     float iris=smoothstep(-.087,.056,age);
     float stepIn=flight*(1.-escape)*(.24+.46*full+.30*high);
     // Distant pinpoints approach the camera in perspective. The two
     // scales retain their individual positions and velocities.
     float drift=.042*t+.331*flight+.47*smoothstep(.03,1.16,age);
     float warp=1.-.35*flight;
     vec2 at=d*warp*exp2(-drift*.48);
     float scatter=pwStars(at*49.+key,dir,stepIn,1.,.53)
                 +.54*pwStars(at*89.+4.73+key,dir,stepIn,1.23,.37);
     float veilLight=.21+.41*charge+.66*impact;
     float surf=abs(axis+.083*ripple);
     float nerve=pwSoft(16.*surf)*pwSoft(d.y*3.1);
     float filament=pwSoft((surf-.01)*98.);
     vec3 beyond=vec3(.006,.008,.033)+vec3(.053,.046,.128)*cloud.r*shear.z;
     beyond+=fringe*nerve*(.087+.56*filament)*grit*veilLight;
     beyond+=mix(ice,white,.36)*scatter*(.23+.89*high+.48*impact);
     // Matter aligns in the shear before the planes part. The light is
     // confined to the two folded lips. Fine caustics follow the same relief.
     float bundle=scar+(.012+.017*high)*(shear.z-.51)+.012*(crystal.r-.51);
     float seam=pwSoft(bundle*128.);
     float caustic=pwSoft((bundle-.009-.024*shear.g)*131.);
     float filament2=pwSoft((bundle+.015+.044*cloud.z)*84.);
     float torn=.29+.62*shear.b+.16*crystal.a+.28*cloud.w;
     float swelling=iris*(.41+.32*full+.29*high);
     float light=swelling*torn;
     vec3 lip=fringe*(.42*veil+.56*edge+.46*trail*crystal.b);
     lip+=mix(white,tint,.43)*seam*(.86+.63*crystal.b);
     lip+=mix(tint,prism,.61)*(caustic*.64+filament2*.52)*full;
     lip+=tint*edge*shear.x*crystal.r*high;
     float stage=1.-mouth;
     emitted=beyond*stage+lip*light;
     transmission=mouth*(1.-.47*trail);
     // Short focal collapse then a single crossing. Perspective stretches
     // the luminous residue towards the flanks instead of a circular wipe.
     float source=charge*(1.-smoothstep(.005,.206,age));
     float pin=pwDisc(d*vec2(202.,236.));
     float glint=pwDisc(d*vec2(12.,453.))+.48*pwDisc(p*vec2(489.,18.));
     float spill=pwDisc(d*vec2(17.,23.));
     emitted+=white*(pin*3.48+.58*glint)*(source+.54*impact);
     emitted+=mix(tint,white,.34)*spill*(.34*source+.91*impact);
     if(high>.5){
       vec2 ray=dir+.071*(shear.rg-.5);
       vec4 streak=pwNoise(ray*27.+key-.39*t);
       float shard=pow(max(.001,streak.b),5.)*(.51+.44*streak.r);
       float rays=smoothstep(-.128,.03,age)*pwSoft((age-radius*.88)*5.8)*pwSoft(radius*3.34);
       emitted+=mix(tint,prism,.47)*shard*rays*1.43;
       emitted+=white*scatter*pwSoft((lead-.139)*4.86)*1.69;
     }
     vec2 normal=vec2(side,-.29*side+.29*dir.y);
     shift=normal*(.017+.012*high)*trail+dir*.036*impact*pwSoft(radius*6.);
   }
   // One irregular, refracting remnant at opposite outer flanks, never
   // an outline around the card. A travelling glint catches it in repose.
   if(residual>.0){
     float turn=cos(key)<.0?-1.:1.;
     float x=d.x*turn/uAspect,y=uv.y;
     float shearSide=2.*smoothstep(.26,.82,y)-1.;
     float bank=x*shearSide;
     float local=y+.17*sin(x*4.9+.39*t+key);
     float run=.5+.5*cos(5.7*local-1.49*t+key);
     float caust=.453+.026*sin(13.*y+key+.59*t)+.084*ripple-bank;
     float broken=.28+.72*shear.w;
     float trim=smoothstep(.16,.35,bank)*residual*(.18+.29*high);
     float fold=pwSoft(caust*14.)*trim*(.16+run);
     float witness=fold*broken*pwSoft((caust+.021*(crystal.b-.5))*69.);
     float sparks=pwStars((uv+vec2(.014,-.022)*t)*vec2(14.,38.)+key,dir,.16,1.41,.59);
     emitted+=mix(fringe,tint,.65)*fold*grit*.51+prism*witness;
     emitted+=white*sparks*(.11+.47*high)*residual*smoothstep(.24,.47,bank);
     shift+=vec2(turn*shearSide*.015,.006)*fold;
     transmission*=1.-.34*fold;
   }
   q=clamp(uv-shift/vec2(uAspect,1.),vec2(.0001),vec2(.9999));
 }
 return renderScene(q)*transmission+emitted;
}`,z=`float pwOrigin(){return clamp(uCard.w+.104,.846,.899);}
float pwStart(){return uTier<2.5?.229:uTier<3.5?.365:.471;}
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,A=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,B=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`,t=`
${z}
${A}
`,I=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${t}
${B}
`,j=`
uniform vec3 uSpark;
uniform float uIgnition;
${t}
${S}
${L}
${T}
`;export{q as a,I as b,R as c,C as f,P as i,Y as l,j as s,F as t};
