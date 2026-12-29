import{f as a}from"./field-Ckg-GR_Q.js";import{c as o,d as l}from"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const s=`
  // The front sweeps out along the ground. Each bank rolls back over its
  // own upwind face, not back along the incoming path of the impact.
  vec3 bankOfDust(vec3 bg,vec2 p,Cast c,float arrival,float side){
    float x=abs(p.x);
    float edge=.43*uAspect;
    float reach=.089+.211*c.full+.243*c.high;
    float front=smoothstep(-.11,.423,arrival);
    float kick=envelope(arrival-.165,.295,.72);
    float repeatBeat=c.rest*envelope(c.cycle-.42-.54*p.y,.48,1.12);
    float top=reach*(.14+.86*front)*(.97+.061*side);
    float beam=p.y-top;
    float seed=c.s+5.13*side;
    float phase=1.26*c.t+.87*seed;
    float heel=x-edge+.036;
    float billowHeight=.066+.084*c.full+.121*c.high+.044*sin(phase)+.09*repeatBeat;
    float lift=dLobe((p.y-.027)*13.)+.74*dLobe((heel-.047)*12.)*dFall(.0,.16,p.y-billowHeight);
    float foot=(.10+.42*c.full+.059*c.high)*lift;
    float charge=kick*dFall(-.117,.114,beam)*(.32+.83*dLobe(beam*7.));
    float force=(foot+charge+.32*lift*repeatBeat)*smoothstep(-.077,.019,p.y+.029);
    force*=smoothstep(.004,.078,x);
    if(force<.002)return bg;
    // Absolute elapsed time drives advection. The evolving envelope only
    // selects how thick the passing bank looks at each height.
    float travel=.122*smoothstep(-.09,.31,c.lapse);
    float upsweep=.62*reach*smoothstep(-.03,.61,c.lapse)+.046*c.t;
    vec2 st=vec2(x-travel-.025*c.t,p.y-upsweep);
    vec2 pivot=vec2(heel,beam+.057);
    float roll=1.13*dSpot(pivot*vec2(11.,9.));
    st+=vec2(-pivot.y,pivot.x)*roll-.42*roll*roll*pivot;
    st.x+=.016*sin(14.*p.y-phase);
    vec4 dust=billow(st*vec2(9.5,8.1)+seed,c.t);
    vec4 chaff=dTap(spin2(.73)*st*54.+1.3*dust.yw);
    vec4 fleck=dTap(spin2(-.29)*st*127.+1.48*chaff.zx);
    float cloudlet=.53*dust.x+.28*chaff.y+.19*fleck.b;
    float rise=heel+.022*(cloudlet-.5)+.184*(dust.w-.5)+.092*(dust.y-.5)+.039*sin(phase*.82-12.*p.y);
    float bank=max(-rise,p.y-.018-1.15*x);
    bank=mix(bank,-rise,smoothstep(.016,.167,p.y));
    float contour=mix(p.y-.024-.063*(dust.z-.5),bank,smoothstep(.04,edge,x));
    float mass=dFall(-.069,.086,contour);
    float rim=dLobe(53.*(contour-.008));
    float flame=smoothstep(.384,.697,.46*dust.z+.54*cloudlet);
    float catchlight=rim*(.18+.84*cloudlet)*(.21+.97*flame);
    vec3 dustCol=mix(umber,clay,.29+1.07*flame);
    dustCol+=copper*(mass*.053+catchlight*.44);
    float light=charge+.37*repeatBeat+.11*c.high;
    dustCol+=mix(resin,flash,.49*dust.g)*catchlight*(.29+1.53*light);
    dustCol+=resin*mass*(.11+.41*light)*dLobe((dust.b-.46)*9.)*(.23+.79*flame);
    dustCol+=flash*edgeLight(contour+.017*(chaff.w-.5),.0021)*(.09+.79*light)*cloudlet;
    vec3 col=mix(bg,dustCol,.87*smoothstep(.0,.97,force*(.17+.91*mass)));
    col+=dustCol*force*(.11+.75*catchlight);
    // Tangential dust condenses at the head of the travelling shock.
    // The same lip sheds fine grains on the falling side, below the rim.
    float skin=beam+.069*(dust.w-.5)+.027*(chaff.z-.5)+.29*rise;
    float pressure=kick*mass*dLobe((heel-.018)*12.)*smoothstep(.036,.137,x)*smoothstep(-.088,.006,p.y);
    float scatter=.22+.78*smoothstep(.22,.69,cloudlet);
    col+=pressure*(resin*dLobe(skin*31.)*.68+flash*edgeLight(skin,.0026))*scatter;
    float sparks=fireDust(st+seed,68.,c.t,.089);
    col+=pressure*flash*sparks*dLobe((beam+.016)*5.4);
    return col;
  }

`,c=`
  vec3 bankOfDust(vec3 bg,vec2 p,Cast c,float arrival,float side){
    float x=abs(p.x);
    float flank=smoothstep(.037,.417*uAspect,x);
    float foot=smoothstep(-.072,.009,p.y);
    if(flank*foot<.001)return bg;
    float seed=c.s+side*5.13;
    float age=max(0.,arrival+.014);
    float blast=smoothstep(.0,.071,age)*dFall(.46,1.82,age);
    float wake=c.rest*envelope(c.cycle-.27-.66*p.y,.37,1.21);
    float level=.255+.48*c.full+.265*c.high;
    float drift=.023*c.t;
    float lead=1.-exp(-3.36*age);
    float spread=1.-exp(-1.8*age);
    float roll=1.-exp(-4.16*age);
    float settling=age*age/(1.+age);
    float h=(.071+.109*c.full+.112*c.high)*(.93+.096*side+.064*sin(seed));
    float crest=h*(roll-.38*settling);
    float cloudTop=(.091+.211*c.full+.293*c.high)*(lead-.082*settling);
    float veil=.051+level*(.089+.046*sin(c.t*.88+seed)+.123*wake+.09*blast);
    float centre=.369*uAspect+.056*spread;
    float dx=x-centre;
    // The low, persistent haze moves independently of the short impulse.
    float haze=dFall(veil,veil+.126,p.y);
    float gust=blast*dFall(cloudTop-.012,cloudTop+.147,p.y);
    if(haze+gust<.002)return bg;
    vec2 still=vec2(x-drift,p.y-.019*c.t);
    vec4 air=billow(still*vec2(10.1,8.7)+seed,.76*c.t);
    vec4 wisp=dTap(still*36.4+air.xy+seed);
    float floorLine=veil*.58+.098*(air.g-.5)+.039*(wisp.z-.5);
    float curl=.405*uAspect-x+.134*(air.y-.5)+.045*(air.z-.5)+.027*(wisp.r-.5);
    float ridge=max(curl,p.y-veil+.061*(air.w-.5));
    float gritline=min(ridge,p.y-.031+.12*(air.r-.5)+.02*(wisp.x-.5));
    float low=dFall(-.046,.084,p.y-floorLine);
    float glow=dLobe((p.y-floorLine)*21.)*(.19+.81*wisp.z);
    vec3 col=bg;
    vec3 earth=mix(umber,vec3(.54,.264,.115),air.b*wisp.x);
    float opacity=foot*flank*haze*level*(.53+.33*wake);
    col=mix(col,earth,opacity*low);
    col+=opacity*(resin*(.34+.45*wake)*glow+clay*.22*air.w);
    float hem=dLobe(gritline*45.);
    float tint=smoothstep(.27,.71,.65*air.z+.35*wisp.x);
    float aftershock=.29+.61*wake+.49*blast;
    col+=opacity*(resin*(.09+.87*hem)*(.35+.88*tint)+flash*edgeLight(gritline,.0016)*tint)*aftershock;
    if(gust<.001)return col;

    // Small grains lose velocity quickly but remain aloft. The pressure
    // front is visible through this haze before it reaches the cloud deck.
    vec2 fines=vec2(dx+.013*sin(18.*p.y+seed)-.028*age,p.y-cloudTop);
    vec4 high=dTap(spin2(-.74)*fines*12.4+seed);
    vec4 veilNoise=dTap(fines*43.+1.34*high.zw+seed);
    float lace=.64*high.x+.36*veilNoise.w;
    float head=fines.y+.155*(lace-.5)+.26*abs(dx);
    float mist=dFall(-.125,.069,head)*dLobe((dx+.019)*10.);
    float weight=flank*foot*gust*level;
    float cap=dLobe(head*17.)*lace;
    col=mix(col,mix(umber,clay,.39+.94*high.g),mist*weight*(.29+.31*lace));
    col+=weight*(resin*(.45*cap+.16*mist*lace)+flash*.27*cap*veilNoise.x);

    // Expand a rolling front around a moving centre of mass. Local
    // vorticity increases towards the rim, then dissipates with the lift.
    vec2 q=vec2(dx+.028*side*sin(seed),p.y-crest);
    float radius=.049+.099*spread;
    if(q.y>2.*radius)return col;
    vec2 r=q/vec2(radius*.88,radius);
    float spin=(.13+.97*roll)*exp(-.69*age)*dSpot(r*.83);
    vec2 st=spin2(spin)*q+vec2(.0,.017*age);
    vec4 dust=billow(st*vec2(8.9,8.1)+seed,age*.61);
    vec4 chaff=dTap(spin2(.73)*st*56.+1.16*dust.yw+seed);
    vec4 fine=dTap(spin2(-.29)*st*129.+1.21*chaff.zx);
    float f=.52*dust.x+.27*chaff.y+.21*fine.b;
    float uneven=1.32*(dust.g-.5)+.58*(dust.x-.5)+.29*(chaff.g-.5)+.108*(fine.x-.5);
    float rim=length(vec2(.77*r.x,max(-.18,r.y)))-.76+uneven;
    float density=dFall(-.59,.31,rim);
    float under=.35+.65*dFall(.88,2.19,-r.y);
    float bank=weight*under*dFall(1.32,1.89,r.y);
    float rough=smoothstep(.26,.72,f);
    float shadow=smoothstep(-.85,.23,r.y+uneven);
    float lip=dLobe((rim+.105)*4.18)*(.44+.56*rough);
    float scatter=(.29+.71*shadow)*(.28+.67*rough);
    vec3 loam=mix(vec3(.077,.032,.023),vec3(.67,.319,.147),scatter);
    loam+=mix(clay,resin,.64*shadow)*(.29+.66*scatter)*lip;
    col=mix(col,loam,density*bank*.92);
    col+=bank*(flash*.38*lip*scatter+resin*.19*density*rough);
    float grit=fireDust(st+seed,61.,c.t,.081);
    col+=bank*mix(resin,flash,.64)*grit*(.36+.48*lip);
    return col;
  }
`,e=a+o+l+`
  const vec3 copper=vec3(.85,.247,.061);
  const vec3 resin=vec3(1.12,.589,.213);
  const vec3 flash=vec3(1.17,1.02,.767);
  const vec3 clay=vec3(.232,.104,.063);
  const vec3 umber=vec3(.037,.027,.045);

  // A stationary, dry, broken surface. Sample along the bedding and shear
  // the plate across a branching fault. Only the contact wave moves.
  vec3 impactBed(vec3 bg,vec2 p,Cast c,float pulse,float load){
    float depth=-p.y;
    float zoom=1./(.63+3.4*max(.0,depth));
    vec2 q=vec2(p.x,depth*1.83)*zoom;
    float d=length(q);
    float stop=envelope(c.lapse-.69*d,.066,.33);
    float recharge=c.rest*envelope(c.cycle-.81*d,.33,.82);
    vec4 rock=dTap(spin2(.71)*q*12.+c.s);
    vec4 chip=dTap(spin2(-.34)*q*39.+1.04*rock.zw);
    vec4 flint=dTap(spin2(1.19)*q*107.+.71*chip.xy);
    float h=.55*rock.w+.29*chip.y+.16*flint.x;
    float twist=.061*(rock.x-.5)+.019*(chip.y-.5)+.006*(flint.z-.5);
    float gap=abs(q.x+twist);
    float thrust=gap-.65*q.y+.054*(rock.z-.5);
    float fan=q.y-.39*gap+.031*(chip.x-.5);
    float hair=min(abs(thrust),abs(fan));
    float spur=abs(q.x+.17*q.y+twist*1.7);
    hair=min(hair,spur+.065*(1.-c.high));
    float seam=min(hair,abs(.46-h)*.23+.021);
    float cracked=smoothstep(.008,.03,d)*dFall(.12,.55,d);
    float ridge=dSoft(126.*(hair-.011-.007*h));
    float grain=.36+.54*flint.g+.4*chip.w;
    vec4 gravel=dTap(spin2(.38)*q*224.+1.4*flint.yx);
    float bedding=.52*chip.x+.31*flint.z+.17*gravel.r;
    float plane=smoothstep(.433,.562,bedding);
    float cut=dSoft(54.*(bedding-.499));
    float albedo=(.16+1.27*smoothstep(.23,.75,h))*grain;
    vec3 rockFace=mix(umber,vec3(.248,.107,.053),albedo*(.19+.87*plane)*(.44+.86*gravel.w));
    rockFace+=flash*.16*cut*plane*(.07+.89*gravel.w);
    rockFace*=.33+.67*smoothstep(.006,.023,seam);
    rockFace+=clay*ridge*(.14+.7*h)*(.2+.8*plane);
    float glow=dSoft(82.*seam);
    float core=edgeLight(hair/zoom,.00134+.0012*c.high);
    float hot=(.18+.29*c.full+.44*c.high)*load+1.83*stop+.92*recharge;
    rockFace+=cracked*hot*(copper*glow*(.31+.58*gravel.x)+mix(resin,flash,h)*core*(.38+1.19*gravel.g));
    float ripple=envelope(c.lapse-.67*d+.057*(h-.5),.049,.087);
    rockFace+=resin*(.22+grain*.59)*(.25+.83*plane)*(ripple+.3*stop+.25*recharge)*dFall(.16,.47,d);
    rockFace+=copper*(.15+.63*gravel.z)*dLobe(depth*24.)*(.55+pulse);
    float horizon=smoothstep(-.032,.042,depth+.033*(h-.5));
    return mix(bg,rockFace,horizon);
  }

`,t=`
  // A roof of compressed dust tears outwards. Its underside, transmission
  // and sunbeams share the same aperture rather than separate moving lights.
  vec3 breach(vec2 p,Cast c,float release){
    float t=c.t;
    float spread=smoothstep(.966,1.326,t);
    float burst=envelope(t-1.228,.216,.64);
    float beat=c.rest*envelope(c.cycle-.76,.43,.91);
    vec2 q=p-vec2(.0,headroom()-.018);
    q.y+=.046*p.x+.011*sin(.93*t+c.s);
    vec2 r=q*vec2(.84,1.39);
    float distanceToCore=length(r);
    float lifted=c.high*spread;
    vec2 away=r*inversesqrt(dot(r,r)+.002);
    vec2 st=q-vec2(.013*t,.004*t)-.056*lifted*away;
    vec4 v=billow(st*vec2(6.2,11.3)+c.s,t*.72);
    vec4 wisps=dTap(spin2(.6)*q*32.+c.s+1.83*v.yw-.1*t);
    vec4 sand=dTap(spin2(-.8)*q*91.+1.28*wisps.xy+v.wz);
    float rim=distanceToCore+.197*(v.g-.5)+.127*(v.x-.5)+.038*(wisps.w-.5)+.011*(sand.y-.5);
    float aperture=lifted*(.116+.035*burst+.017*beat+.009*sin(t*.81+c.s));
    float wall=rim-aperture;
    float cloud=dFall(-.48,-.07,q.y);
    vec3 smoke=mix(umber,vec3(.34,.153,.082),v.z*v.z*(.49+.76*c.full+.71*release));
    float angled=q.y-.44*q.x+.021*(v.x-.5);
    smoke+=clay*dLobe(angled*8.)*(.23+.64*v.y)*(.31+.53*c.full+release);
    vec3 col=mix(smoke,umber,cloud);
    float powder=smoothstep(.31,.78,.6*v.x+.25*wisps.r+.15*sand.x);
    col+=resin*(.078+.45*release)*powder*dLobe(angled*13.);
    col+=vec3(.064,.091,.15)*dLobe((angled-.092)*16.)*v.b;
    if(c.high>.5){
      float clearAir=dFall(-.028,.009,wall);
      float edge=edgeLight(wall,.0049);
      float back=.62+.29*burst+.36*beat;
      float a=(q.x+.019)/(.12+max(.0,-q.y));
      vec4 sun=dTap(vec2(7.2*a+.18*t,c.s+.085*t));
      float shaft=.1+.26*sun.y+.83*sun.b*sun.b;
      float path=dLobe(a*1.41)*dFall(.042,.51,-q.y);
      vec3 eye=mix(vec3(.023,.033,.089),vec3(.287,.198,.162),v.y*powder);
      float horizon=q.y+.042+.027*(wisps.b-.5)+.037*(v.x-.5);
      eye+=resin*(.107+.514*powder+.24*burst)*dLobe(horizon*19.);
      eye+=flash*(.24+.97*burst+.24*beat)*dSpot((q+vec2(.014,.029))*vec2(17.,41.))*(.42+.78*powder);
      eye+=resin*.157*shaft*path;
      col=mix(col,eye,lifted*clearAir);
      float scat=.48*powder+.31*wisps.z+.21*sand.w;
      float outer=dLobe(wall*23.)*(.077+.71*scat);
      col+=lifted*back*(copper*outer+flash*edge*(.11+1.06*scat));
      col+=resin*lifted*dLobe((wall-.014)*39.)*(.16+.31*powder)*back;
      col+=lifted*path*shaft*smoothstep(.014,.125,-q.y)*(resin*.29+flash*.31*burst);
      col+=resin*burst*.58*dLobe((rim-.054-.245*smoothstep(1.01,1.595,t))*31.)*(.21+.73*v.w);
    }
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 foot=p-vec2(0.,ground());
    float x=abs(p.x);
    float side=p.x<0.?-1.:1.;
    float strike=envelope(c.lapse,.085,.36);
    float returnBeat=c.rest*envelope(c.cycle,.325,.64);
    float load=smoothstep(.12,.66,t)*(.44+.3*c.full+.24*c.high);
    float arrival=c.lapse-.76*x;
    float lag=envelope(arrival-.092,.16,.29);
    vec3 col=umber;
    if(p.y>.42)col=mix(col,breach(p,c,lag),smoothstep(.42,.715,p.y));
    float push=.5+.5*sin(1.79*t+c.s);
    float light=(.47+.26*c.high*push+strike+.37*returnBeat);
    col+=copper*dLobe(foot.y*9.)*light*.21;
    if(foot.y<.064)col=impactBed(col,foot,c,strike,load);
    float flank=smoothstep(.16,.46,x/uAspect);
    if(foot.y>-.118&&foot.y<.716)
      col=bankOfDust(col,foot,c,arrival,side);
    float flashAge=c.lapse-.81*x;
    vec4 fleck=dTap(vec2(p.x*44.+c.s,foot.y*61.));
    float sheet=edgeLight(foot.y+.003+.009*(fleck.x-.5),.00257);
    col+=flash*sheet*(envelope(flashAge,.083,.196)+.33*returnBeat)*dFall(.131,.292,x);
    col+=resin*dSpot(foot*vec2(9.,61.))*(.125*load+.41*strike+.082*returnBeat);
    if(c.full>.5){
      vec2 eddy=vec2(p.x+.012*sin(t*.78-11.*p.y),foot.y-.047*t);
      float ash=fireDust(eddy+c.s,36.,t,.062)+.29*fireDust(eddy*.78,79.,t,.05);
      col+=mix(copper,flash,.39)*ash*(.21+.75*flank+.42*lag)*dFall(.42,.85,foot.y);
      // A single ballistic lift. Chips decelerate, turn and land. They do
      // not reset in mid-flight when inspection begins.
      float age=max(.0,c.lapse-.031);
      float height=age*(.98+.48*c.high-1.31*age);
      float cloud=dLobe((foot.y-height)*6.7)*envelope(age-.29,.32,.85);
      float grit=chips(vec2(p.x-side*.163*age,foot.y-height)+c.s,24.,t,.43);
      col+=mix(resin,flash,.47)*grit*cloud*(.68+.68*c.high)*flank;
    }
    float vignette=smoothstep(.014,.173,p.y)*dFall(.942,1.067,p.y);
    return col*(.33+.67*vignette);
  }
`,h=e+c+t,n=e+s+t;export{h as body,n as body246};
