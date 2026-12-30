var u=`
  float dSoft(float x){return 1./(1.+x*x);}
  float dLobe(float x){return exp2(-x*x);}
  float dSpot(vec2 q){return exp2(-dot(q,q));}
  float dFall(float low,float high,float x){return 1.-smoothstep(low,high,x);}
  vec4 dTap(vec2 q){
    vec2 k=fract(q);
    return texture2D(uNoise,(floor(q)+.5+k*k*(3.-2.*k))/256.);
  }
  // Patches of far luminous sediment. Each cell carries one seed; analytic
  // soft profile, no floor edges. Advection is separate from the caustics.
  float dDust(vec2 q,float scale,float t,float radius){
    vec2 f=q*scale;
    vec4 r=texture2D(uNoise,(floor(f)+.5)/256.);
    // Leave room for the core before the cell boundary. Ease out the
    // outer halo to zero on *both* sides before changing seeds.
    vec2 cell=fract(f)-.5;
    vec2 delta=cell-(r.xy-.5)*clamp(1.-4.4*radius,.4,.68);
    float fade=1.-smoothstep(.42,.5,max(abs(cell.x),abs(cell.y)));
    float e=dot(delta,delta)/(radius*radius*(.20+r.w));
    return fade*smoothstep(.62,.98,r.z)*(.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w)
      *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`;var l=`  float fg(float a){return exp2(-a*a);}
  float forgeSign(){return (uB==9.||uB==5.||uCut==2.||uSeed>.69)?-1.:1.;}
  float forgeTime(){return uAge*(uB==1.?1.14:uB==9.?.88:1.);}
  float forgeSeed(){return uSeed*19.+uCut*2.3;}
  float forgeFoot(float y,float t){
    float low=1.-smoothstep(.12,.79,y);
    float turn=smoothstep(.715,.924,y);
    // Pin the source in the pool. Both bends propagate towards the shoulder.
    float sway=.014*sin(y*13.-t*3.61+forgeSeed())+.01*cos(y*6.-t*1.78);
    return .047+turn*.134+low*low*(uB==9.?.42:.23)+sway*smoothstep(.078,.32,y);
  }`,s=`  // A slug leaves the vent before it reaches the shoulder. The leading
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
  }`,f=`  float forgeCrest(float x,float t){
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
  float forgeCatch(float t){return .5+.5*cos(1.72*t+.65*sin(.91*t+forgeSeed()));}`,v=`    // A pool seen edge-on. The outgoing compression reaches the lips in order.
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
    }`,m=`    if(y>.46){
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
    }`;function x(o={}){return`  vec3 forgeScene(vec2 uv){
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
${o.moltenPool??v}
${o.plumeRise??g}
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
${o.loadedFold??m}
    float fleck=dDust(p-vec2(.018,.06)*flow,37.,flow,.117);
    c+=gold*fleck*(.13+.53*full+.5*peak)*(foot+.21+haze);
    return c*(.65+.26*full+.12*peak)*(.61+.39*smoothstep(.0,.127,y));
  }`}var r=x();var b=`  float tmSq(float x){return x*x;}
  float tmG(float x){return exp2(-x*x);}
  float tmCut(float a,float b,float x){return 1.-smoothstep(a,b,x);}
`,y=`  vec4 tmCloud(vec2 p,float t){
    vec4 v=dTap(p);
    mat2 r=mat2(1.65,1.28,-1.28,1.65);
    p=r*p+vec2(5.3,t*.063);
    v+=.52*dTap(p);
    p=r*p+vec2(t*.12,-.19*t);
    v+=.27*dTap(p);
    return .516*(v+.147*dTap(r*p));
  }
  // Height and derivative of the same three crests. Fine ripples are
  // optically significant even when their displacement is sub-pixel.
  vec2 tmWave(float x,float t,float push){
    vec3 w=vec3(20.2,43.,79.);
    vec3 a=vec3(.006,.0034,.0019)*(.56+push);
    vec3 phi=x*w+vec3(1.21,-1.73,2.08)*t+vec3(.0,1.57,.88);
    return vec2(dot(sin(phi),a),dot(cos(phi),w*a));
  }
`,w=`  // Distinct sizes and flight times. Points travel on a rising or a
  // falling branch of a ballistic arc; sparkles are restricted to its wake.
  vec3 tmSpray(vec2 p,float k,float hot,float drive,float side){
    float scale=48.+k*27.;
    vec2 v=p*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 q=fract(v)-.5-.61*(r.xy-.5);
    float size=.034+.094*r.w*r.w;
    float e=dot(q,q)/tmSq(size);
    float a=tmCut(.26,1.18,e);
    float front=tmG((p.x-side)*11.);
    vec3 col=mix(vec3(.36,.86,1.),vec3(1.,.67,.32),hot);
    float glint=exp2(-dot(q+size*vec2(.37,.43),q+size*vec2(.37,.43))*8./tmSq(size));
    return (col*(a*(.24+.92*tmG((e-.52)*5.))+.083*exp2(-e*.21))
       +vec3(1.,.92,.79)*1.64*glint)*smoothstep(.53,.92,r.z)*drive*(.4+.61*front);
  }

`,k=`  // Light scattered by curved liquid films, with two off-axis glints.
  // Cell motion is vertical, never tied to the amplitude of a pulse.
  vec3 tmFilm(vec2 p,float speed,float phase,float size,float threshold,float heat){
    vec2 coord=(p+vec2(.007*sin(8.*p.y+phase),-speed*phase))*size;
    vec2 cell=floor(coord);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 q=(fract(coord)-.5-.48*(r.xy-.5))/(.061+.143*r.z*r.z);
    float rad=dot(q,q);
    float nz=sqrt(max(0.,1.-rad));
    float light=tmG((rad-.78)*5.)*(.47+.43*q.y-.23*q.x);
    float catchSun=tmG(length(q-vec2(-.34,.46))*4.6);
    float bounce=tmG(length(q+vec2(-.24,.67))*3.8);
    vec3 film=mix(vec3(.31,.79,1.),vec3(1.,.45,.065),heat);
    float scatter=smoothstep(threshold,.99,r.w)*tmCut(.88,1.12,rad);
    return scatter*(film*(light*.72+.16*nz+1.3*bounce)+vec3(1.,.94,.83)*catchSun);
  }

`,L=b+y+w+k,T=`  // Use the derivative of the *visible* surface, including the long swell.
  vec2 tmSurface(float x,float t,float swell,float seed){
    float a=10.*x+.71*t+seed;
    return tmWave(x,t,swell)+vec2(.015*sin(a),.15*cos(a));
  }
`;var a=`  // Turbulent convection, not synchronous opacity changes.
  vec4 forgeFlow(vec2 flow){
    vec4 a=dTap(flow);
    vec4 b=dTap(flow*2.27+1.68*(a.gb-.5));
    vec4 f=dTap(flow*5.91+1.52*(b.xy-.5));
    return .51*a+.32*b+.17*f;
  }
  vec3 forgeMetal(float k,float rim){
    vec3 col=vec3(.58,.034,.008)*k+vec3(.97,.327,.022)*k*k;
    vec3 hot=mix(vec3(1.,.41,.033),vec3(1.,.96,.67),smoothstep(.79,1.38,k));
    return mix(col,hot*(1.+.57*rim),smoothstep(.47,1.06,k));
  }
`,z=`  vec3 brFlame(float density){
    float warm=clamp(density,.0,1.06);
    float hot=warm*warm;
    return vec3(.91,.044,.008)*warm+vec3(.92,.389,.017)*hot
      +vec3(.59,1.13,.69)*hot*hot*1.24;
  }
`;var S=`  vec4 inkCloud(vec2 p){
    vec4 a=dTap(p);
    vec4 b=dTap(p*2.41+1.37*(a.yz-.5));
    vec4 c=dTap(p*5.8+1.61*(b.wx-.5));
    return .54*a+.31*b+.15*c;
  }
`;var i=`    vec4 flake=dTap(grain);
    vec4 thin=dTap(2.32*grain+1.31*flake.xy);
    vec4 dust=dTap(5.16*grain+thin.wx*1.56);
    vec4 leaf=dTap(12.6*grain+dust.xz*1.26);
    float rag=.53*(flake.y-.5)+.287*(thin.z-.5)+.13*(dust.y-.5)+.053*(leaf.x-.5);
`,E=`  float wbTime(){return uAge*(uB==1.?1.13:uB==4.?.95:1.);}
  float wbHand(){return uSeed>.5?-1.:1.;}
  float wbPeak(float x){return exp2(-x*x);}
  float wbBeat(float x){
    float side=uB==7.?-.19:uB==2.?.33:.148;
    float late=uB==11.?.24*smoothstep(.48,.74,x):.0;
    return 1.14+side*(x-.5)+late+.056*sin(6.283*uSeed+5.4*x);
  }
  float wbContour(float x,float t,float bank){
    float seed=6.28*uSeed+bank*2.14;
    float arch=.025*sin(5.72*x+seed+.29*sin(t*.873))
               +.008*sin(12.4*x+seed+.64*t);
    return .886+.061*(x-.5)+arch+.003*sin(18.*x-.39*t);
  }`,I=`  float wbAmount(float x,float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float dt=t-wbBeat(x);
    float count=smoothstep(-.58,.48,dt);
    float snap=smoothstep(-.182,.229,dt);
    float payment=mix(count,.27*count+.73*snap,high);
    float hold=smoothstep(.81,2.18,dt);
    float phase=1.031*t+5.2*uSeed;
    float pocket=wbPeak((x-.46-.36*sin(phase))*(4.1+.47*cos(.91*t)));
    float small=wbPeak((x-.54-.4*cos(.713*t+6.17*uSeed))*9.4);
    float exchange=.88-.36*pocket-.14*small+.036*sin(7.5*x-1.33*t);
    return mix(payment,exchange,hold*full);
  }
  float wbCut(float x,float t,float bank){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float center=.46+.093*sin(7.6*uSeed);
    float extent=wbPeak((x-center)*(4.98-2.11*full-1.06*high));
    float cost=(.027+.031*full+.033*high)*extent;
    float given=wbAmount(x,t);
    float debit=mix(1.-given,given,bank);
    return .0007+cost*debit;
  }`,J=`  // The in-plane gilding remains fixed to its folds. Only a thin zone
  // actually curls out of the plane, reversing the facing of the foil.
  vec3 wbLeaf(vec3 dark,float x,float y,float bank,float t,float full,float high){
    float s=uAspect;
    float seed=6.28*uSeed+bank*2.14;
    float dt=t-wbBeat(x);
    float paid=wbAmount(x,t);
    float progress=mix(1.-paid,paid,bank);
    float axis=wbContour(x,t,bank);
    float gap=wbCut(x,t,bank);
    float moment=dLobe(dt*5.);
    float after=dLobe((dt-.32)*3.8);
    float charge=.45+.28*full+.27*high;
    vec2 paper=vec2(x*s,y-axis);
    vec2 grain=paper*vec2(18.,28.)+vec2(seed,17.*bank);
${i}    float z=paper.y+.026*rag;
    float flank=sign(z);
    float tear=.014*(.18+.82*progress)*(thin.y-.48)+.0052*(dust.x-.5);
    float dist=abs(z)-gap+tear;
    float shadow=dFall(-.006,.0,dist);
    float covered=smoothstep(-.0016,.0018,dist);
    float lip=.008+.005*flake.x+.013*moment+.008*high*progress;
    float curl=dist/lip;
    float edge=dLobe(curl*.81);
    float facing=dLobe((curl-.46-.17*flank-.21*rag)*3.74);
    float back=dLobe((curl-.96-.34*rag)*4.6);
    float burnish=dLobe((dist+.0008)*443.);
    // A broad ivory satin undertone and much tighter, moving reflections.
    float fold=x+.67*z+.036*sin(10.*x+seed-.37*t)+.042*flake.w;
    float sheen=.5+.5*sin(11.24*fold+.87*sin(.79*t+seed)-1.84*paid+seed);
    float reflect=dLobe((sheen-.815)*12.);
    float crest=dLobe((fold-.44-.26*sin(.89*t+seed))*10.3);
    float deposit=1.-progress;
    float filigree=.43*flake.x+.28*thin.z+.18*dust.w+.11*leaf.x;
    float flecks=dLobe((filigree-.534)*34.);
    float worn=smoothstep(.24,.53,filigree+.068*sheen);
    float depth=dLobe((abs(z)-gap)*13.);
    float face=.14+.39*sheen+.087*reflect+.22*crest+.14*filigree;
    vec3 honey=vec3(.953,.54,.128),metal=vec3(1.,.796,.363);
    vec3 ivory=vec3(1.,.956,.86),cold=vec3(.571,.545,.703);
    vec3 light=mix(cold,ivory,.23+.65*sheen+.12*flake.w);
    vec3 silk=light*face*(.26+.74*deposit)*(.51+.49*depth);
    silk+=ivory*(.35*deposit+.297*moment+.19*after)*depth*(.36+.64*sheen);
    float foil=smoothstep(.42,.73,filigree+.23*sheen+.21*edge);
    vec3 leafFace=honey*(.2+.52*flake.x+.29*thin.z)*(.29+.79*sheen);
    leafFace+=metal*(.16*dust.z+.42*reflect+.41*crest+.246*flecks)*worn;
    leafFace+=ivory*pow(max(.001,leaf.z),6.)*(.068+.56*reflect+.62*crest);
    silk=mix(silk,leafFace,(.16+.67*edge+.13*bank)*foil);
    silk*=1.-.71*back;
    float recess=dLobe((curl+1.41)*.82);
    vec3 voidColor=dark*(.69+.31*shadow)+vec3(.125,.071,.144)*recess*(.37+.39*light.g);
    vec3 c=mix(voidColor,silk,covered);
    // A dark underside is visible just before the gold turns over.
    c+=vec3(.344,.152,.047)*dLobe((curl+.22)*6.)*(.39+.41*flake.y);
    float gold=.45+.32*flake.x+.28*leaf.y+.28*moment;
    c+=metal*edge*(.076+.28*worn)*gold;
    c+=ivory*(.33+.57*sheen+.22*moment)*facing*gold*(.34+.76*worn);
    c+=metal*burnish*(.71+.67*flecks+.66*moment);
    c+=honey*(.23+.38*moment)*dLobe(dist*24.);
    float fire=dLobe((dist-.004)*135.)*dLobe((x-.32-.29*sin(.986*t+seed))*8.);
    c+=ivory*fire*(.2+.97*moment+.32*after)*charge;
    // As the last section seats, light spills down from that exact seam.
    float join=(1.-bank)*dLobe((dt-.18)*5.06)*dLobe((x-.57)*3.5);
    c+=ivory*join*dLobe(z*22.)*(.16+.47*high)*(.52+.51*deposit);
    float size=mix(dLobe((x-.46)*5.1),1.,full);
    float projection=dFall(.088,.187,abs(paper.y))*(.14+.86*dLobe((x-.5)*1.72));
    return mix(dark,c,charge*projection*size);
  }`,Q=`  vec3 titheScene(vec2 uv){
    float x=.5+(uv.x-.5)*wbHand(),y=uv.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wbTime();
    vec2 p=vec2(x*uAspect,y);
    vec4 veil=dTap(vec2(p.x*6.+uSeed*47.,p.y*4.+t*.128));
    vec4 waves=dTap(p*vec2(15.,8.)+1.24*veil.xz-vec2(.09,.14)*t);
    float time=t-wbBeat(x);
    float wink=dLobe((time-.19)*4.7);
    float depth=dLobe((y-.55)*2.82);
    vec3 c=vec3(.014,.008,.029)+vec3(.112,.065,.166)*(.21+.64*waves.z)*veil.y;
    c+=vec3(.138,.084,.112)*depth*(.23+veil.z*.57);
    vec3 dark=c;
    if(y>.592)c=mix(c,wbLeaf(dark,x,y,.0,t,full,high),smoothstep(.592,.775,y));
    if(y<.43)c=mix(c,wbLeaf(dark,x,1.048-y,1.,t,full,high),dFall(.294,.43,y));
    float ray=(p.x-.54*uAspect)/max(.129,1.07-y);
    vec4 spread=dTap(vec2(ray*7.13+.11*t,uSeed+.077*t));
    float lance=dTap(vec2(ray*16.96-.051*t,spread.z+.109*t)).y;
    float beam=(.12+.61*spread.r*spread.r+.32*lance*lance)*(.29+.67*veil.y);
    float open=dFall(.73,.894,y)*smoothstep(.139,.818,y);
    c+=vec3(.789,.613,.39)*open*beam*(.12+full*.25+high*.59*wink);
    float drift=.026*t+.091*smoothstep(.81,1.53,t);
    float mote=dDust(p-vec2(.013*sin(1.46*t+4.*y),drift),35.,t,.111);
    float ash=dDust(p+vec2(.008,-.016)*t,64.,t,.074);
    c+=vec3(1.,.813,.48)*(.72*mote+.31*ash)*(.26+.36*full+.27*high+.61*wink);
    return c*(.35+.65*smoothstep(.0,.118,y));
  }`;var ne=`
${l}
${s}
${f}
`,ce=`
${a}${r}
`;var n=`  float leafSign(){return uB==5.||uB==1.||uSeed<.42?-1.:1.;}
  float leafTime(){return uTier<2.5?uAge:uAge*(uB==1.?1.18:uB==9.?.89:1.);}
  float leafPulse(float t){return .5+.5*sin(1.43*t+uSeed*6.28+.67*sin(.93*t));}
  float leafRoot(float t){return .076+.021*sin(uSeed*27.);}
  float leafLanding(){return 1.12;}
  float leafSwell(float t){
    return smoothstep(leafLanding(),2.34,t)+.097*exp2(-pow(abs(t-2.19)*3.35,2.));
  }`,c=`  // Both generations read the same blade coordinates, including the scar.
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
  }`,d=`  // A brief load, then a much smaller spring return and a quiet interval.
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
  }`,h=`  vec3 loamScene(vec2 uv){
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
  }`;var q=`  // Advection shared by the sheets, specks and leaf centres. The
  // velocity peaks once during lift-off, then remains strictly positive.
  float liftClock(float t){
    float a=max(.0,t-.14);
    return .114*t+.704*(1.-(1.+3.65*a)*exp(-3.65*a));
  }
  vec2 airPath(float y,float lift,float key,float layer){
    float theta=6.73*y-3.46*lift+.48*sin(2.14*y-1.76*lift+key)+key+layer*2.48;
    float neck=.91-.24*dLobe((y-.49)*4.7);
    float x=.5+.087*sin(4.7*y-.84*lift+key)+(.451-.046*layer)*neck*sin(theta);
    return vec2(x,.5+.5*cos(theta));
  }
`,me=`  // Projected midrib, asymmetric vanes and a narrow petiole. The tip
  // twists later than the stem. Project each half separately so that a
  // rolled leaf foreshortens without collapsing into a straight line.
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 local=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=local.x+.44;
    if(u<-.15||u>1.)return;
    float k=fract(.743*key+.27);
    float type=fract(key*.38197+.18);
    float phi=roll+.97*(u-.3)*flex+.43*sin(u*3.+key);
    float s=sin(phi),c=cos(phi);
    float bow=(.067+.092*k)*flex+.036*sin(key);
    float arch=4.*u*(1.-u);
    float spine=arch*(bow+.046*sin(key+4.91*u))+.036*s*u*u;
    float y=local.y-spine;
    float shaft=dLobe(y/(.005+.0055*(1.-u)));
    if(u<.0){
      col=mix(col,mix(vec3(.239,.123,.034),pollen,.68*sun),shaft*opacity*smoothstep(-.15,-.082,u));
      return;
    }
    float hand=y>.0?1.:-1.;
    float tilt=.33+.24*sin(3.*u+key);
    float proj=abs(c* .94+hand*s*tilt);
    float breadth=.254;
    float body=sqrt(arch)*(.51+.76*(1.-u));
    float lobe=.0;
    if(type<.33){
      // Long, bowed lance with a taper carried almost to the tip.
      breadth=.137;body=arch*(1.11-.54*u);
    }else if(type<.69){
      // Lobed leaf. The two banks do not share the same cuts.
      float scallop=sin(26.2*u-1.6*u*u+.71*hand);
      lobe=.112*scallop-.137*dLobe((scallop+.91)*4.2);
      body=sqrt(arch)*(.66+.52*u+lobe);
    }else{
      // Broad, heart-shaped base and a pointed, folded apex.
      breadth=.318;body*=1.08-.35*u+.086*sin(7.1*u);
    }
    float wide=max(.0001,breadth*body*(.215+.778*proj)*(.95+.09*hand*sin(5.*u+key)));
    float r=abs(y)/wide;
    if(r>1.38&&shaft<.001)return;
    float v=u-.17*r+.046*hand-.098*r*r;
    float lane=v*(type<.33?12.:8.3)+.26*sin(v*6.3+key);
    vec4 cells=dTap(vec2(lane*3.1+key,5.67*r));
    vec4 flecks=dTap(vec2(lane*9.73,14.6*r+key)+cells.rg*.74);
    float edge=r+.047*(cells.y-.5)+.026*(flecks.r-.5)+.017*sin(v*114.);
    float mask=dFall(.887,1.023,edge)*dFall(.973,1.,u);
    float vein=dLobe(sin(lane*3.14159)*5.13)*dFall(.32,.94,r);
    float thread=dLobe((edge-.864)*18.);
    float fold=cos(phi+hand*(tilt+.24*r));
    float ridge=clamp(.48+.36*fold+.35*hand*s+.16*sin(4.9*u+key)+.19*sun,.0,1.);
    float grazing=dLobe((fold-.47+.12*sin(lane*3.14))*6.);
    float back=smoothstep(-.47,.93,-c);
    vec3 dark=mix(vec3(.002,.034,.024),vec3(.067,.105,.019),k*k);
    vec3 hue=mix(vec3(.182,.768,.062),vec3(.93,.702,.067),k*k*.57);
    vec3 color=mix(dark,hue,ridge*ridge*(.41+.54*sun));
    color*=.61+.32*cells.y+.27*flecks.r+.17*fold;
    color+=vec3(.17,.46,.27)*(.27*back+.43*grazing)*sun;
    color+=mix(newLeaf,tipLight,k)*(.16*vein+.32*shaft+.20*thread)*(.28+sun);
    float clear=dLobe((u-.72-.13*flex)*3.9)*smoothstep(.04,.75,r+.31*hand);
    color+=hue*clear*(.15+.37*sun)*(.43+.71*flecks.g);
    color+=vec3(.72,.944,.29)*clamp(.51*back+.23,.0,1.)*smoothstep(.76,1.,edge)*sun;
    color+=pollen*(.09+.28*sun)*dLobe((u-.84)*5.)*back;
    col=mix(col,color,opacity*max(mask,.78*shaft)*dFall(.982,1.,u));
  }
${q}`,p=`  float leafLobe(float a){return exp2(-a*a);}
  // Two staggered branch systems grow out of the midrib. Every segment
  // tapers and has a convex face toward the skylight and a dark underside.
  vec4 leafRibs(vec2 st,vec4 grain,vec4 grain2,float density){
    float l=st.x, v=abs(st.y),flip=step(.0,st.y);
    float along=(l-.133*v-.061*v*v+.018*(grain.g-.5))*density+.51*flip;
    float local=fract(along+.5)-.5;
    float ridge=smoothstep(.025,.68,v);
    float slope=local+.056*sin(7.*v+floor(along+.5)*2.)+.069*(grain2.g-.5);
    float bias=.025+.049*(1.-clamp(v,.0,1.));
    float rib=leafLobe(slope/bias);
    float minor=fract(v*8.4+.092*sin(l*43.)-.85*abs(slope)+.34*grain2.z)-.5;
    float off=leafLobe(minor*11.4)*leafLobe(2.4*slope)*ridge;
    float mid=leafLobe(st.y/(.019+.044*(1.-l)));
    float main=max(mid,rib*(1.-.56*ridge));
    float shade=.68*leafLobe((slope-.086)*10.)+.78*leafLobe((st.y-.059)*20.);
    float hat=leafLobe((slope+.045)*12.)+.66*leafLobe((st.y+.03)*22.);
    return vec4(main,off,hat-shade,cos(6.28*local));
  }
`;var Le=`
${n}
`,Te=`
${p}${c}
${d}
${h}
`;export{E as a,I as b,J as c,Q as d,u as e,L as f,T as g,a as h,z as i,S as j,ne as k,ce as l,q as m,Le as n,Te as o};
