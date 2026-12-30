import{d as a}from"./response-M7EEiyak.js";import{d as o}from"./particles-DPyuo4lO.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-fTMinpuk.js";import"./index-BZtfIRdb.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DneaDREV.js";import"./three-Dt-ddIHR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Bb_GppB6.js";import"./ProofRedraw-DtKgzPQi.js";const l=(e="",t="")=>a+o+t+`
  const vec3 basalt=vec3(.043,.035,.046);
  const vec3 iron=vec3(.34,.153,.088);
  const vec3 sand=vec3(.93,.489,.202);
  const vec3 sun=vec3(1.13,.876,.564);
  float weight(Cast c){return .32+.49*c.full+.19*c.high;}
  float flightTime(vec2 p){
    return .78*length(p*vec2(1.,1.64))/(1.+2.74*max(.0,-p.y));
  }
  float press(Cast c){
    return smoothstep(.11,.608,c.t)*dFall(.616,.71,c.t);
  }
  // Pull the footprint down, then lift the leading lip. A slower, smaller
  // return stroke pushes the rock behind it back into its seat.
  vec3 rockBed(vec3 bg,vec2 foot,Cast c){
    float scale=weight(c);
    float age=c.lapse-flightTime(foot);
    float crest=envelope(age-.02,.049,.062);
    float seat=envelope(age-.093,.064,.148);
    float load=press(c)*dSpot(foot*vec2(8.,11.));
    float echo=c.rest*envelope(c.cycle-1.43*flightTime(foot),.14,.51);
    vec2 p=foot;
    p.y+=scale*(.026*load-.012*crest+.004*seat-.0019*echo);
    p.x*=1.+.075*load-.041*scale*crest;
    float z=1./(1.+2.74*max(.0,-p.y));
    vec2 q=vec2(p.x,-1.64*p.y)*z;
    vec4 shale=dTap(spin2(.48)*q*15.+c.s);
    vec4 flake=dTap(spin2(-.67)*q*43.+shale.wz*.66+c.s);
    vec4 rough=dTap(spin2(.38)*q*132.+flake.yw*.77);
    vec4 grit=dTap(q*vec2(276.,423.)+.89*rough.wy);
    // Long tensile fracture, two lateral branches and cross shear.
    // A sloping sunward face overhangs the recessed, occluded interior.
    vec2 warp=.061*(shale.xy-.5)+.024*(flake.xy-.5)+.007*(rough.xy-.5);
    vec2 r=q+warp*smoothstep(.0,.083,length(q));
    float mainCut=abs(r.x+.043*r.y+.12*sin(c.s)*r.y+.019*(flake.w-.5));
    float fork=abs(abs(r.x-.068*r.y)-.67*r.y+.041*(shale.z-.5));
    float splay=abs(r.y-.366*abs(r.x)+.11*r.x+.01*(flake.b-.5));
    float split=min(mainCut,min(fork,splay));
    float shift=abs(r.y+.28*abs(r.x)-.133-.043*(shale.w-.5));
    float seam=min(split,.002+shift+.006*flake.g);
    float open=smoothstep(-.029,.054,age)*scale;
    float width=(.006+.01*length(q)+.004*(shale.b-.5))*open;
    float wall=seam-width;
    float cut=dFall(-.001,.0013,wall)*open;
    float bevel=dLobe((wall-.003)*173.)*open;
    float berm=dLobe((wall-.014)*42.)*open;
    float facing=smoothstep(.29,.73,.58*shale.w+.42*flake.y);
    float chip=smoothstep(.33,.72,.64*rough.x+.36*grit.g);
    float albedo=(.36+.74*grit.r)*(.61+.58*flake.b);
    float overhang=dFall(-.009,-.001,wall+.003*(rough.z-.5));
    float light=(.26+.52*facing+.22*chip)*(.62+.51*albedo);
    float shade=.28+.52*shale.z+.46*rough.w;
    vec3 stone=mix(basalt,iron,.25*albedo+.69*light);
    stone+=sun*(.068+.21*berm)*chip*facing*albedo;
    stone*=.84+.37*shade-.43*seat;
    stone+=sand*bevel*(.17+.64*facing)*(.23+.87*chip)*albedo;
    vec3 recess=basalt*.52+iron*(.09+.64*chip)*shade*(1.-overhang);
    stone=mix(stone,recess,cut);
    stone*=1.-.36*load;
    float haze=dLobe((p.y+.006)*18.);
    stone+=sand*haze*(.18+.21*light+.21*load);
    stone+=sun*(.21*echo+.23*crest)*scale*(bevel+.38*chip)*light;
    // Cut into the same loaded slab, under the lifted dust and chips.
    // Broken stone interrupts the reflected gold at the open faults.
    vec2 mark=p+.0032*(flake.rg-.5)+.0013*(rough.zw-.5);
    float read=envelope(age-.046,.073,.36)+.53*echo+.35*load;
    stone=impression(stone,mark,c,sand,.22+.81*albedo,read,
        (.93+.22*light)*(1.-.96*cut));
    vec3 col=mix(bg,stone,dFall(-.009,.016,p.y+.013*(shale.w-.5)));${e}
    if(echo>.001){
      float drift=c.cycle-1.43*flightTime(foot);
      vec2 loft=q+vec2(.024*drift,.051*drift);
      vec4 silt=dTap(loft*43.+shale.xw);
      float move=echo*dLobe(34.*wall)*smoothstep(.31,.72,shale.r);
      col+=move*(sand*.47*silt.y+sun*fireDust(loft+c.s,72.,c.t,.131));
    }
    // Backlit powder peels off the crest. Let the coarse fraction fall
    // into the trough while the finer fraction hangs over the ground.
    if(age>-.099&&age<.78&&foot.y<.044){
      float lift=max(.0,age);
      vec2 eddy=spin2(.36*seat)*vec2(q.x,q.y+lift*(.32-.41*lift));
      vec4 roll=dTap(eddy*vec2(28.,43.)+c.s);
      vec4 fines=dTap(eddy*117.+roll.xy);
      float delay=age+.079*(roll.g-.5)+.03*(fines.y-.5);
      float powder=.54*roll.r+.29*fines.b+.17*grit.w;
      float line=envelope(delay-.012,.053,.077);
      float drag=envelope(delay-.062,.071,.29+.38*c.full);
      float air=scale*dFall(.003,.044,foot.y);
      col=mix(col,mix(iron,sand,powder),air*drag*(.12+.71*powder));
      col+=air*sun*(line*(.14+.82*powder)+drag*.25*powder*powder);
      col+=air*sun*fireDust(eddy+c.s,86.,c.t,.127)*(line+drag);
    }
    return col;
  }
`,s=`
  vec3 stoneFlight(vec3 bg,vec2 p,Cast c,float stepX,float seed,float bank,float height,float ridge){
    float k=weight(c);
    float spread=1.+(.19-.41*ridge)*smoothstep(.0,.91,c.lapse-.14-.56*ridge)*k;
    float lane=p.x/(stepX*spread)+seed;
    float id=floor(lane);
    vec4 r=dTap(vec2(id+12.,floor(seed*19.+c.s*5.)));
    if(ridge>.5&&(abs((id+.5-seed)*stepX)<.269*uAspect||r.w<.29))return bg;
    if(ridge<.5&&stepX<.036&&r.z<.22)return bg;
    float offset=(.49-.22*r.z)*(r.x-.5);
    float x=(id+.5+offset-seed)*stepX;
    float scatter=mix(stepX<.036?.107:.085,.039,ridge);
    float base=bank+scatter*(r.y-.5);
    float lag=mix(flightTime(vec2(x,base)),.664+.62*max(.0,.48*uAspect-abs(x)),ridge);
    float age=max(.0,c.lapse-lag);
    float life=(.405+.371*r.w+.111*c.high)*(.68+.32*k);
    float hop=clamp(age/life,.0,1.);
    float bounce=clamp((age-life)/(.216*life),.0,1.);
    float power=height*k*life*life;
    float fall=4.*power*hop*(1.-hop);
    float lift=fall+.18*power*bounce*(1.-bounce);
    // The overhead throw converges. Leave room for a full turn even at
    // maximum convergence, when the available strip is only 78% as wide.
    float radius=(.074+.166*r.z)*stepX*(.72+.28*k)*(1.-.22*ridge);
    float tap=c.rest*envelope(c.cycle-1.45*lag,.097,.16)*smoothstep(.51,.93,r.w);
    float tail=envelope(age-life,.02,.31);
    vec2 q=vec2(p.x-x*spread,p.y-base);
    // Shadow and landing dust can spread much further than their caster.
    // Dissolve both before the sampling boundary of the next fragment.
    float rolloff=dFall(.29,.498,abs(fract(lane)-.5));
    float shadow=dSpot((q+vec2(.0,.46*radius+.28*lift))/vec2(1.33*radius+.21*lift,.49*radius+.09*lift));
    vec3 col=bg*(1.-.79*shadow*rolloff*dSoft(19.*lift)*(1.-ridge));
    if(tail>.001&&abs(q.y)<stepX){
      float landing=max(.0,age-life);
      vec2 puff=q/stepX-vec2(.0,.84*landing);
      float density=dTap(puff*5.8+seed+r.xy).x;
      col+=sand*rolloff*tail*(.17+.41*density)*dSpot(puff*vec2(2.2,4.7));
    }
    q.y-=lift+.46*radius*tap;
    if(max(abs(q.x),abs(q.y))>1.41*radius)return col;
    float turn=(r.w-.41)*(4.97*hop+.48*bounce)*k;
    mat2 spin=spin2((r.z-.5)*1.34+turn);
    vec2 n=spin*q/radius;
    n.y*=1.26+.58*r.x+.13*sin(turn*2.);
    vec4 a=dTap(n*1.61+13.*r.xy);
    vec4 b=dTap(spin2(.85)*n*5.8+a.xy*.51+seed);
    vec4 ash=dTap(n*15.4+.65*b.zw);
    float dist=length(n)+.36*(a.r-.5)+.17*(b.x-.5)+.073*(ash.a-.5);
    float mask=dFall(.94-pixel/radius,.94+pixel/radius,dist);
    vec2 light=spin*normalize(vec2(-.49*sign(x),1.-1.86*ridge));
    float slope=dot(n,light)+.79*(a.g-.5)+.34*(b.w-.5);
    float facet=smoothstep(.17,.58,slope);
    float glinting=smoothstep(.59,.93,slope+.19*(ash.r-.5));
    float albedo=.35+.54*b.b+.37*ash.g;
    vec3 shade=mix(basalt*.62,iron,.28*a.b*albedo);
    shade+=albedo*(sand*facet*(.36+.3*fall)+sun*.51*glinting);
    shade+=iron*.31*(1.-ridge)*dLobe(8.*base)*a.y;
    return mix(col,shade,mask*dFall(.459,.499,abs(fract(lane)-.5)));
  }
`,c=`
  float summit(){
    return clamp(uCard.w-.012,.755,.902);
  }
  // An asymmetric ridge with a descending prow. The signed distance also
  // measures relief into the screen, so the silhouette and each sunlit
  // facet come from one continuous, stationary piece of rock.
  vec3 spur(vec2 p,float rake,float left,float right){
    float q=p.x+rake*p.y;
    return vec3(-p.y-max(-q*left,q*right),q,p.y);
  }
  vec3 higherSpur(vec3 a,vec3 b){
    return a.x>b.x?a:b;
  }
  // Each subsidiary arête forks downhill from its parent crest. Analytic
  // slopes stay continuous at phone resolution and do not depend on 2x2
  // derivative groups. The fragments of exposed bedding only tint them.
  float slopeLight(vec3 rock,float side,vec4 fold,vec4 flake,vec4 grain){
    float q=rock.y;
    float drop=max(.0,-rock.z);
    float axis=.013*(flake.y-.5)+.025*(fold.x-.5)+.004*(grain.z-.5);
    float stride=q+axis;
    float major=smoothstep(-.009,.009,stride)*2.-1.;
    float lean=abs(stride)+.023*(fold.w-.5)+.008*(flake.r-.5);
    float joint=lean-(.24+.08*fold.b)*drop;
    float hollow=lean-(.166+.07*fold.b)*drop;
    float spurLight=smoothstep(-.008,.008,hollow)-smoothstep(-.005,.005,joint);
    float rib=lean-.443*drop+.026*(fold.y-.5);
    float bench=smoothstep(-.019,.004,rib)-smoothstep(-.001,.008,rib);
    float fissure=smoothstep(.19,.74,.63*flake.z+.37*grain.x);
    float normal=major*(.73-1.19*spurLight-.76*bench);
    return .325+.53*side*normal+.26*(fissure-.5)+.22*(fold.y-.5);
  }
  vec3 escarpment(vec2 p,Cast c){
    float x=p.x;
    float edge=abs(x)/uAspect;
    float sky=1.-summit();
    float y=(p.y-summit())/sky;
    float flank=.48*uAspect-abs(x);
    float lag=.664+.62*max(.0,flank);
    float time=c.lapse-lag;
    float burst=c.high*envelope(time-.088,.125,.53);
    float glow=c.high*smoothstep(-.067,.34,time);
    float echo=c.rest*c.high*envelope(c.cycle-1.41*lag,.34,.95);
    vec2 st=vec2(x,y*.184);
    vec4 v=dTap(st*vec2(8.,48.)+c.s);
    vec4 wisps=dTap(st*vec2(23.,103.)+v.zy*.74+c.s);
    float veil=.68*v.z+.32*wisps.g;
    float daylight=.129+.156*c.full+.395*glow+.43*burst+.113*echo;
    float axis=x-.08*uAspect-.21*st.y;
    float light=dLobe(5.7*axis);
    float strip=dLobe((y-.56+.037*veil)*3.6);
    vec3 col=mix(vec3(.027,.048,.099),vec3(.213,.203,.242),veil*daylight);
    col+=daylight*(sand*(.25+.49*veil+.41*light)+sun*.72*light)*strip;
    col+=daylight*iron*(.31+.69*veil)*dLobe((y-.46)*1.76);
    // The axis of the low sun crosses the far saddle. A distant third
    // silhouette through the dust separates the peaks from the sky.
    float u=x/uAspect;
    float seed=c.s;
    float side=clamp((.082-u)*5.,-1.,1.);
    float aa=.83*pixel/sky;
    vec2 world=vec2(u,.437*y);
    vec4 a=dTap(world*vec2(18.,10.)+seed);
    vec4 b=dTap(spin2(.47)*world*46.+.63*a.zy+seed);
    vec4 f=dTap(spin2(-.68)*world*106.+.37*b.xy);
    vec4 g=dTap(spin2(.25)*world*213.+.19*f.zw);
    // Sample the outline only along x. Every screen column is solid
    // beneath the skyline, even at the steepest overhang. Relief inside
    // that outline uses the full two-dimensional bedding sampled above.
    vec4 mass=dTap(vec2(u*13.+seed,27.2));
    vec4 dent=dTap(vec2(u*36.+1.21,seed+8.6));
    vec4 chipLine=dTap(vec2(u*88.+seed,48.67));
    vec4 gritLine=dTap(vec2(u*193.+17.,seed));
    vec4 trace=.128*(mass-.5)+.068*(dent-.5)+.038*(chipLine-.5)+.017*(gritLine-.5);
    float haze=.541+.206*edge+trace.b+.069*(dent.w-.5);
    vec3 mist=mix(vec3(.054,.068,.125),vec3(.585,.374,.336),daylight);
    col=mix(col,mist+.295*col,.82*dFall(-aa,aa,y-haze));

    vec2 r=vec2(u+.13*trace.w,y+trace.x);
    vec3 alps=higherSpur(spur(r-vec2(-.423,.592),-.206,1.28,2.34),
                  spur(r-vec2(-.233,.742),.113,1.59,2.12));
    alps=higherSpur(alps,spur(r-vec2(-.129,.626),.198,1.95,1.56));
    alps=higherSpur(alps,spur(r-vec2(.008,.433),-.211,1.69,1.88));
    alps=higherSpur(alps,spur(r-vec2(.211,.671),-.117,1.83,2.47));
    alps=higherSpur(alps,spur(r-vec2(.374,.757),-.184,1.78,1.41));
    float far=alps.x;
    alps.y+=.026*(a.b-.5)+.008*(b.a-.5);
    float slant=slopeLight(alps,side,a,b,f);
    float sunward=smoothstep(.24,.752,slant);
    float warmth=daylight*(.36+.29*g.z+.31*f.g+.27*b.r);
    vec3 farRock=vec3(.047,.06,.102)+daylight*vec3(.195,.109,.125);
    farRock+=warmth*mix(iron,sand,.44+.32*slant)*(.16+.63*sunward);
    farRock+=sun*sunward*daylight*dFall(.0,.16,far)*(.14+.34*f.b);
    float air=smoothstep(.018,.39,far);
    farRock=mix(farRock,mist*(.93+.54*light)+sand*.14*daylight,.71*air);
    col=mix(col,farRock,smoothstep(-aa,aa,far));

    // Closer outcrops occlude the low saddle. Intersect the hard spurs
    // with cross-bedding, rather than painting a stripe down each crest.
    vec4 joint=dTap(spin2(-.33)*world*vec2(14.,22.)+seed);
    vec4 chip=dTap(spin2(.58)*world*vec2(51.,37.)+joint.rg*.68);
    vec4 shale=dTap(spin2(-.52)*world*vec2(78.,137.)+chip.ba*.39);
    vec4 grit=dTap(spin2(.81)*world*vec2(199.,221.)+.38*shale.wz+seed);
    vec2 n=vec2(u+.16*trace.b,y+1.14*trace.w+.04*(mass.y-.5));
    vec3 massif=higherSpur(spur(n-vec2(-.502,.528),-.23,1.21,1.21),
                   spur(n-vec2(-.317,.376),-.087,2.34,1.57));
    massif=higherSpur(massif,spur(n-vec2(-.191,.254),.234,1.54,1.33));
    massif=higherSpur(massif,spur(n-vec2(-.093,.201),.235,1.81,1.03));
    massif=higherSpur(massif,spur(n-vec2(.189,.323),-.18,1.14,2.07));
    massif=higherSpur(massif,spur(n-vec2(.344,.318),.217,1.87,1.28));
    massif=higherSpur(massif,spur(n-vec2(.497,.56),-.165,1.78,1.41));
    float beds=.34*joint.y+.35*chip.w+.21*shale.b+.1*grit.g;
    float shelf=smoothstep(.36,.61,beds);
    float rock=massif.x;
    massif.y+=.038*(joint.w-.5)+.017*(chip.y-.5)+.005*(shale.z-.5);
    float facing=slopeLight(massif,side,joint,chip,shale);
    float under=-rock;
    float shoulder=smoothstep(.123,.356,edge);
    if(c.high>.5&&shoulder>.0){
      float debris=smoothstep(-.02,.11,time)*dFall(.68,1.18,time);
      if(debris>.001){
        vec2 source=vec2(x,(y-.112-.66*edge)*sky);
        vec3 rocks=stoneFlight(col,source,c,.029,9.04,.0,.602*sky,1.);
        col=mix(col,rocks,debris*shoulder);
      }
      float age=max(.0,time);
      float drift=1.-exp(-2.96*age);
      float rise=(.26+.13*edge)*drift-.071*min(age,2.6)+.051*echo;
      vec2 curl=vec2(x+sign(x)*.031*drift,(y-.62*edge-rise)*sky);
      vec4 puff=dTap(spin2(.52)*curl*32.+c.s);
      vec4 silt=dTap(curl*82.+puff.xy*1.14);
      float density=.7*puff.w+.3*silt.z;
      float puffHeight=under-rise+.21*(density-.5);
      float sheet=dLobe(6.2*puffHeight)*(.37+.63*density);
      float scatter=shoulder*envelope(time-.26,.27,1.26)*sheet;
      col+=sun*(.67*scatter+.23*echo*sheet*shoulder)*density;
      col*=1.-1.03*scatter*fireDust(curl+c.s,89.,c.t,.152);
    }
    if(under>aa)return col;
    float oxide=.42*chip.x+.31*shale.r+.27*grit.w;
    float contact=smoothstep(.04,.34,rock);
    float catches=smoothstep(.28,.67,facing)*(.45+.68*shelf);
    float grain=.47+.76*oxide+.16*grit.z;
    float weather=grain*(.25+.69*shelf);
    vec3 cliff=basalt*(.89+.49*weather)+vec3(.016,.016,.038);
    cliff+=iron*daylight*(.09+.76*weather)*(.72+.25*facing);
    vec3 quartz=mix(iron,sand,.48+.41*oxide);
    float flankLight=.25+.75*dFall(.0,.29,rock);
    cliff+=quartz*daylight*catches*grain*flankLight;
    cliff+=sun*(.49*burst+.12*echo)*flankLight*grain*(.29+.57*catches);
    cliff+=sun*daylight*catches*grain*dFall(.0,.066,rock)*.34;
    cliff*=1.-.23*contact;
    cliff+=iron*(.05+.24*daylight)*dLobe((y+.03)*3.)*(.17+.83*veil);
    return mix(col,cliff,smoothstep(-aa,aa,rock));
  }
`,i=`
  vec3 surge(vec3 bg,vec2 p,Cast c){
    float x=abs(p.x);
    float side=p.x<.0?-1.:1.;
    float edge=x/uAspect;
    float wall=smoothstep(.16,.424,edge);
    float start=.78*x;
    float climb=summit()+.52*(1.-summit())-ground();
    float altitude=sat(p.y/climb);
    float lag=mix(start,.664,altitude);
    float age=c.lapse-lag;
    float k=weight(c);
    float height=.044+.214*c.full+.57*c.high;
    float reach=dFall(height*.54,height,p.y)*smoothstep(-.091,-.007,p.y);
    if(reach*wall<.001)return bg;
    float echo=c.rest*envelope(c.cycle-1.41*lag,.21,.78);
    float a=max(.0,c.lapse-start);
    float throwUp=1.-exp(-4.74*a);
    float drift=1.-exp(-2.21*a);
    float h=(.064+.126*c.full)*throwUp-.119*a*a/(1.+a);
    float centre=.367*uAspect+.052*throwUp+.014*side;
    vec2 local=vec2(x-centre,p.y-h);
    float spool=dSpot(local*vec2(9.,7.3))*(1.46*throwUp-.67*drift);
    vec2 point=spin2(-spool)*local;
    float seed=c.s+4.61*side;
    float roll=envelope(c.lapse-start-.19,.209,1.18);
    vec3 col=bg;
    if(p.y<.42&&roll>.001){
      vec4 air=billow(point*vec2(11.,8.9)+seed,.6*a);
      vec4 silt=dTap(point*62.+1.2*air.xz);
      vec4 clay=dTap(point*141.+1.28*silt.yw);
      float grain=.61*air.y+.26*silt.r+.13*clay.z;
      float fold=local.y+.24*(air.r-.5)+.108*(silt.x-.5)+.037*(clay.x-.5);
      float curl=length(vec2(.79*local.x,max(-.018,fold)))-(.043+.069*drift);
      float dense=dFall(-.061,.052,curl);
      float raking=dLobe((curl+.016)*22.)*(.13+.87*grain);
      float light=smoothstep(-.084,.107,fold+.054*(grain-.5));
      vec3 sediment=mix(iron*.36,sand,(.11+.86*light)*grain);
      sediment+=sun*raking*(.13+.71*grain);
      float plume=wall*reach*roll*k;
      col=mix(col,sediment,dense*plume);
      col+=sand*plume*.41*raking;
      col+=sun*plume*fireDust(point+seed,53.,c.t,.094)*dense;
    }
    // A brief jet crosses each shoulder. Air flows around the relief,
    // expanding with height. Heavy grains go dark against the leading edge.
    vec2 cliff=vec2(x-.026*sin(8.*p.y+seed),p.y);
    vec4 rib=dTap(cliff*vec2(33.,8.)+seed);
    vec4 face=dTap(cliff*vec2(94.,49.)+.87*rib.yz);
    float gouge=.73*rib.x+.27*face.z;
    float lip=.046*(rib.y-.5)+.021*(face.x-.5);
    float compression=envelope(age+lip-.028,.061,.156);
    float wake=envelope(age+lip-.17,.192,.49);
    float flash=compression+.32*wake+.13*echo;
    float tint=smoothstep(.24,.79,gouge);
    float ledge=dLobe(16.*(x-.446*uAspect+lip));
    float rock=c.full*wall*reach*(.12+.34*tint);
    col+=rock*iron*(.26+.86*ledge)*(.47+.89*face.r);
    col+=k*wall*reach*ledge*flash*(sand*(.16+.94*tint)+sun*.25*face.z);
    if(c.full>.5){
      float driftY=.014*c.t+.064*drift+.33*throwUp;
      vec2 dust=vec2(x-.037*drift+.008*sin(c.t+14.*p.y),p.y-driftY);
      float dry=fireDust(dust+seed,38.,c.t,.062);
      float grit=fireDust(dust*.91+seed,73.,c.t,.087);
      col+=wall*reach*sun*(dry+.53*grit)*(.15+.43*echo+.71*wake);
      float chips=fireDust(vec2(x-.017*throwUp,p.y-.61*throwUp)+seed,27.,c.t,.148);
      col*=1.-.84*chips*wall*reach*(compression+.38*wake);
    }
    return col;
  }
`,r=`
  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 foot=p-vec2(0.,ground());
    float x=abs(p.x);
    float k=weight(c);
    float contact=envelope(c.lapse,.063,.245);
    float gather=press(c);
    float arrival=c.lapse-.78*x;
    float tap=c.rest*envelope(c.cycle-1.18*x,.17,.46);
    vec3 col=basalt;
    if(p.y>.52){
      float fade=smoothstep(.52,summit(),p.y);
      col=mix(col,escarpment(p,c),fade);
    }
    col+=iron*dLobe(foot.y*9.)*(.29+.41*c.full+.23*contact);
    if(foot.y<.053)col=rockBed(col,foot,c);
    if(foot.y>-.091&&x>.16*uAspect)col=surge(col,foot,c);
    if(abs(foot.y)<.16){
      float crush=.025*gather*dLobe(8.*x)*k;
      vec2 spot=foot+vec2(.0,crush);
      float impact=envelope(arrival,.045,.166);
      float shadow=dSpot(spot*vec2(7.,43.));
      float light=dSpot(spot*vec2(9.,33.));
      vec4 grain=dTap(foot*vec2(43.,83.)+c.s);
      float lip=dLobe((spot.y+.002+.012*(grain.w-.5))*131.);
      col*=1.-.61*gather*shadow;
      col+=sun*light*(.11+.23*gather+.93*contact+.12*tap)*k;
      col+=sand*lip*(.41+.89*grain.x)*(.33*gather*shadow+.56*impact+.12*tap)*k;
      col+=sun*contact*dSpot(spot*vec2(24.,87.))*k;
      if(gather>.0){
        vec2 inward=vec2(x+.041*gather,spot.y+.054*x);
        col+=gather*sun*fireDust(inward+c.s,59.,c.t,.116)*dSpot(inward*vec2(6.,26.));
      }
    }
    // Ordered from back to front. Each layer has a different size, takeoff
    // depth and throw. Keep the grounded silhouettes after they settle.
    if(foot.y>-.151&&foot.y<.159)
      col=stoneFlight(col,foot,c,.034,3.73,-.061,.181,.0);
    if(c.full>.5){
      if(foot.y>-.207&&foot.y<.124)
        col=stoneFlight(col,foot,c,.077,7.31,-.113,.187,.0);
      if(foot.y>-.241&&foot.y<.047)
        col=stoneFlight(col,foot,c,.101,14.81,-.169,.129,.0);
      if(foot.y>-.218&&foot.y<.132)
        col=stoneFlight(col,foot,c,.024,28.46,-.132,.232,.0);
    }
    float shade=smoothstep(-.009,.146,p.y)*dFall(.928,1.063,p.y);
    float seam=dTap(vec2(p.x*22.+c.s,p.y*31.)).z;
    col=strike(col,p,c,sand,.69,seam,tap+.67*envelope(arrival-.13,.17,.34));
    return col*(.38+.62*shade);
  }
`,f=l(),n=f+s,q=n+c+i+r;export{l as bedWithResponse,q as body,f as faultBed,n as fracturedGround,s as fragments};
