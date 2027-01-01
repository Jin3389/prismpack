import{d as t}from"./response-CJBImqjX.js";import{d as l}from"./particles-DPyuo4lO.js";const o=(e="",a="")=>t+l+a+`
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
`,r=o(),c=r+s;export{c as a,o as b,s as f};
