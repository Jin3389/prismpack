import{d as a}from"./response-BNQh-BH4.js";import{d as o}from"./particles-DPyuo4lO.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-DpXvvEpN.js";import"./index-SNvcTSK9.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-CFeh-QYs.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-4MhBrJGk.js";import"./ProofRedraw-DtKgzPQi.js";const l=(e="",t="")=>a+o+t+`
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
  // Raking daylight across faulted strata. Sample the same relief a little
  // closer to the light to occlude the lee side of each shelf.
  vec3 strataRelief(vec2 p,float seed){
    vec4 bed=dTap(p*vec2(47.,22.)+seed);
    vec2 joint=p+vec2(.012,.004)*(bed.zy-.5);
    vec4 lamina=dTap(spin2(.49)*joint*vec2(76.,109.)+seed);
    vec4 rough=dTap(spin2(-.62)*joint*vec2(173.,149.)+.57*lamina.yx);
    float shelf=smoothstep(.27,.64,.54*bed.g+.46*lamina.r);
    float height=.46*bed.x+.22*shelf+.18*lamina.z+.14*rough.w;
    return vec3(height,rough.g,shelf);
  }
  vec3 escarpment(vec2 p,Cast c){
    float x=p.x;
    float edge=abs(x)/uAspect;
    float sky=1.-summit();
    float y=(p.y-summit())/sky;
    float flank=.48*uAspect-abs(x);
    float lag=.664+.62*max(.0,flank);
    float time=c.lapse-lag;
    float breakage=c.high*smoothstep(.0,.17,time);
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
    // Two ranges at different depths. Use 1-D ridgeline samples so the
    // rock never changes shape with the lighting or the viewer's tilt.
    vec4 a=dTap(vec2(x*12.+.48,c.s));
    vec4 b=dTap(vec2(x*32.+c.s,5.37));
    vec4 f=dTap(vec2(x*91.,19.6+c.s));
    vec4 g=dTap(vec2(x*219.+3.1,c.s));
    float peak=.53+.16*edge+.26*(a.x-.5)+.124*(b.y-.5)+.071*(f.g-.5)+.029*(g.x-.5);
    float farMask=dFall(-.006,.012,y-peak);
    vec2 face=vec2(x+.028*y+.012*(v.x-.5),.127*y);
    vec4 folds=dTap(spin2(.57)*face*48.+c.s);
    vec4 outcrop=dTap(face*vec2(132.,95.)+.91*folds.wx);
    float strata=.39*folds.w+.31*outcrop.b+.3*veil;
    float facingSky=clamp((.037-x)*11.,-1.,1.);
    vec2 sunStep=vec2(.0037*facingSky,.00173);
    vec4 slope=dTap(spin2(.57)*(face+sunStep)*48.+c.s);
    float faceLight=smoothstep(-.06,.19,folds.w-slope.w+.18*(outcrop.g-.5));
    vec3 farRock=basalt+daylight*(vec3(.31,.178,.154)+iron*(strata+.37*light));
    farRock+=daylight*sand*(faceLight-.42)*(.14+.25*outcrop.y)*dLobe(4.8*(y-peak));
    farRock+=sand*daylight*(.45*light+.22*strata)*dLobe((y-.37)*6.);
    farRock+=sun*.21*daylight*strata*dLobe((y-peak)*21.);
    // Occlusion along the far ridge. The last pressure wave exposes
    // the upper edge, the vertical cuts underneath hold cool shadows.
    float notch=dLobe(82.*(y-peak));
    float horizon=dLobe(18.*(y-peak));
    float slant=clamp(.28+.78*faceLight+.27*outcrop.y,.0,1.);
    farRock=farRock*(.51+.35*slant)+vec3(.016,.032,.069);
    farRock+=sun*(.12+.52*glow+.48*burst+.39*echo)*slant*(.7*notch+.21*horizon);
    col+=sun*daylight*(.038+.53*burst+.17*echo)*horizon*light;
    col=mix(col,farRock,farMask);
    float mesa=.19+.71*edge+.23*(a.w-.5)+.145*(b.x-.5)+.072*(f.y-.5)+.029*(g.z-.5);
    mesa-=.043*breakage*(.18+.82*b.z);
    float under=y-mesa;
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
    // Dark oxide layers, chipped tops and warm raking sunlight.
    if(under>.008)return col;
    vec2 rock=vec2(x+.029*y*clamp(14.*x,-1.,1.),y*.167-.027*edge);
    vec3 bed=strataRelief(rock,c.s);
    vec3 raised=strataRelief(rock+sunStep,c.s);
    float rake=bed.x-raised.x;
    float facing=smoothstep(-.056,.124,rake);
    float cap=dLobe(under*14.)*(.27+.73*bed.y);
    float shadow=smoothstep(-.121,.022,rake);
    float occlusion=.22+.78*shadow;
    float grain=.51+.31*bed.y+.46*outcrop.r;
    vec3 cliff=basalt*(.84+.56*bed.y);
    cliff+=daylight*iron*(.11+.64*bed.z+.43*bed.x)*occlusion*grain;
    cliff+=daylight*sand*(.29*facing*facing+.51*cap)*grain*occlusion;
    cliff+=sand*(.53*burst+.11*echo)*dLobe(under*4.)*bed.x;
    cliff+=iron*(.09+.28*daylight)*dLobe((y+.03)*3.)*(.17+.83*veil);
    cliff+=sun*daylight*dLobe(74.*under)*(.14+.55*shadow)*grain;
    return mix(col,cliff,dFall(-.005,.007,under));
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
`,f=l(),d=f+s,F=d+c+i+r;export{l as bedWithResponse,F as body,f as faultBed,d as fracturedGround,s as fragments};
