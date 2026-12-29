import{w as t}from"./optics-Do5rthWM.js";import{i as o}from"./ink-CA2BgJmN.js";import{t as l}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const r=`  const vec3 pollen=vec3(1.08,.789,.325);
  const vec3 bone=vec3(1.29,1.168,.793);
  const vec3 gum=vec3(.95,.327,.051);
  const vec3 malachite=vec3(.103,.462,.294);
  const vec3 bark=vec3(.062,.029,.027);`,s=`  // Produce a bent, tapering split. Several radial branches shear off
  // the same wound. The pockets and desiccated rim remain still in time.
  // One cleft, with two unequal forks. Both branches start at their
  // parent fracture and share its fine displacement and advancing front.
  vec3 scar(vec2 q,vec4 rough,vec4 pores,float k,float h,float spread){
    float inward=1.-h;
    float tilt=.258+.064*sin(k);
    float bend=.013*sin(17.*h+k)+.006*sin(41.*h+.3*k);
    float hand=2.*smoothstep(-.14,.14,q.y)-1.;
    float u=q.x+.041*sin(2.*k)+tilt*inward*hand+bend;
    u+=.023*(rough.z-.5)+.006*(pores.r-.5);
    float d=abs(u);
    float leader=1.-smoothstep(.25,.59,inward);
    float fork=h-.811;
    float other=h-.925;
    float branch=abs(u+hand*fork*(.37+.037*sin(k)));
    float twig=abs(u+hand*other*.301);
    float a=smoothstep(-.006,.021,fork)*dFall(.092,.197,fork);
    float b=dFall(-.041,.008,other)*smoothstep(-.26,-.021,other);
    float width=.0027+.005*rough.g+.009*pores.z*rough.w;
    width*=.65+.37*spread;
    float knot=1.+.36*sin(35.*h+2.*k);
    float cut=d/(width*knot);
    float gap=dFall(.72,1.06,cut);
    float shadow=dLobe(cut*.339);
    float rim=dLobe((cut-.83)*5.3);
    if(spread>.5){
      float small=min(branch/(.38*width*a+.00016),twig/(.22*width*b+.00019));
      gap=max(gap,dFall(.36,1.33,small)*smoothstep(.01,.42,max(a,b)));
      shadow=max(shadow,dLobe(small*.34));
      rim=max(rim,dLobe((small-.72)*2.36)*max(a,b)*.79);
    }
    return vec3(gap,shadow,rim)*leader*smoothstep(.105,.24,abs(q.y));
  }`,i=`  // A small number of golden motes drift in against the radial grain.
  vec3 souls(vec2 q,float t,float scale,float size,float weight){
    vec2 cell=floor(q*scale);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 centre=fract(q*scale)-.5;
    vec2 d=(centre-.52*(r.xy-.5))/size;
    // Extinguish the large defocused aureole before its cell boundary.
    float feather=dFall(.30,.5,max(abs(centre.x),abs(centre.y)));
    float rad=dot(d,d);
    float pulse=.52+.48*sin(t*(.85+r.z)+14.*r.x);
    float strength=smoothstep(.58,.945,r.w)*(.21+.79*pulse*pulse)*weight*feather;
    return (bone*exp2(-rad*2.1)*1.74+pollen*exp2(-rad*.283)*.62+gum*exp2(-rad*.072)*.15)*strength;
  }`,n=`  vec3 resin(vec2 p,Passage s){
    float t=s.t,k=s.seed;
    float full=s.full,high=s.high;
    vec2 q=p-vec2(uAspect*(.37+.23*s.reach),.48+.057*(s.reach-.5));
    float z=q.y;
    // Oblique end grain, offset pith, knots, then progressively finer fibres.
    vec4 knot=dTap(5.4*q+vec2(.37*k,k));
    vec4 rough=inkCloud(q*vec2(18.,15.)+1.49*knot.yw+k);
    vec4 pores=dTap(q*102.+1.9*rough.xy+k);
    vec4 dust=dTap(q*261.+1.34*pores.wy+k);
    vec2 root=q*vec2(1.38,.896);
    root.x+=.033*sin(z*9.+k)+.061*(knot.y-.5);
    float radius=length(root);
    float radial=radius+.031*(knot.x-.5)+.012*(rough.g-.5)+.0015*(pores.g-.5);
    float h=radial/.418;
    float age=radial*23.+k+.22*sin(37.*radial+1.57*knot.w)+.198*rough.z;
    vec4 fibre=dTap(vec2(age*3.48,7.*q.x+1.69*rough.g));
    float ridges=.5+.5*sin(6.283*age+.49*fibre.g);
    float ringPhase=30.1*age+1.88*pores.y;
    float hair=.5+.5*sin(ringPhase)*dFall(1.78,3.14,fwidth(ringPhase));
    float grain=.32*ridges+.17*hair+.33*fibre.y+.18*pores.b;
    float seam=dLobe((ridges-.79)*7.)*(.17+.83*pores.r);
    float density=.37*pores.y+.31*rough.g+.32*dust.r;
    float old=smoothstep(.80,1.14,h+.147*(rough.y-.5));
    vec3 gap=scar(q,rough,pores,k,h,full);
    // Reprints share the direction of propagation. Low and lateral prints
    // start at the root and the perimeter respectively.
    float reach=(1.-h)*1.54;
    if(uB==10.)reach=(.23-abs(q.x))*1.89;
    if(uB==4.)reach+=.127*sin(7.*q.x+k);
    if(uB==7.)reach=.84*reach+.067*abs(q.x);
    float lag=uB==11.?p.y*.395:uB==3.?(1.-p.y)*.321:s.shift*.84;
    if(uB==2.)lag=p.x*.69;
    if(uB==6.)lag=.41*abs(p.x-.19*uAspect);
    float along=s.event*(1.32-.32*full)-max(-.1,reach)-lag+.048*(knot.w-.53);
    float front=pulse3(along-.087,.204,.272)*s.weight;
    float charge=pulse3(along-.245,.274,1.08)*s.weight;
    float follow=pulse3(along-.547,.182,.50)*s.weight*high;
    float ebb=.5+.5*sin(3.46*h+.87*t+k+q.x*9.8);
    float rest=.34+.66*ebb*ebb;
    float vein=gap.x;
    float surround=gap.y;
    float darkening=pulse3(along+.15,.39,.18)*s.weight;
    float living=.52+.13*full+.35*high;
    // Anisotropic end grain. Only a narrow broken fibre faces the light.
    float light=.5+.5*sin(3.9*radial+10.2*q.x-.64*t+k);
    float facet=dLobe((grain-.694+.14*light)*16.)*fibre.z;
    vec3 wood=mix(vec3(.024,.013,.029),vec3(.33,.163,.078),grain*grain);
    wood*=.41+.76*rough.r+.31*seam;
    wood+=pollen*(.059*hair+.28*facet)*density*grain;
    float moss=smoothstep(.381,.71,.217*rough.x+.12*pores.g+.48*knot.z+.12*dust.w+.17*old);
    vec3 livingWood=mix(vec3(.008,.028,.039),vec3(.074,.293,.132),density*density*1.43);
    livingWood+=malachite*(.17*seam+.18*grain)+vec3(.211,.333,.106)*dLobe((density-.763)*18.);
    wood=mix(wood,livingWood,moss*.93);
    float bevel=dLobe((ridges-.62)*6.)*fibre.w;
    vec3 face=wood*(.29+.76*living+.32*light)*(1.-.51*darkening);
    // Each incision stays optically black until the advancing meniscus
    // wets it. Later breaths retrace the inlay without tearing it open.
    float healed=s.t>=3.85?1.:smoothstep(-.176,.12,along);
    float wake=.22+.31*rest+.20*light;
    float fill=wake*(.57+.19*full+.24*high)*healed*(1.-.33*darkening)+.71*front+.35*charge+.39*follow;
    float under=.49+.51*sin(29.*radial+rough.r*3.+.77*t);
    float lens=dLobe((pores.x+.21*dust.w+.08*under-.736)*14.);
    vec3 amber=mix(vec3(.68,.165,.018),pollen,.29+.49*rough.w+.22*under);
    amber*=fill*(.64+.53*pores.y+.52*under);
    amber+=bone*(.11+.82*lens)*fill*fill;
    face*=1.-.71*surround;
    face=mix(face,bark*.184+amber,sat(vein));
    float fire=sin(12.*h+1.63*t+k+.47*rough.z);
    float catchLight=dLobe((fire-.51)*4.5);
    float wave=.5+.5*cos(16.*h+2.87*t+1.7*q.x+k);
    face+=pollen*gap.z*(.15+1.16*fill)*(.19+.83*rough.g);
    face+=bone*vein*(.19+.83*lens)*fill*(.24+1.32*catchLight);
    face+=pollen*surround*fill*(.36*wave+.16*catchLight);
    face+=bone*surround*front*(.32+1.39*vein)*(1.-moss*.43);
    face+=gum*surround*(.023+.31*front+.168*charge+.135*high*rest*healed);
    // Ray cells and the sunlit ridge are lit in succession from the fracture.
    float local=front*(.126+.96*surround)+.36*charge;
    float track=.5+.5*cos(33.*radial-2.01*t+k+.31*rough.z);
    float capillary=smoothstep(.11,.89,track)*(.27+.73*rough.r)*seam;
    face+=pollen*(.13*capillary+local*(.056+.36*bevel+.176*hair*grain));
    face+=bone*(.29*front+.17*follow)*dLobe((grain-.68)*19.)*rough.z*track;
    face+=malachite*(.21+.79*moss)*(.044+.31*charge+.19*rest*track);
    float edge=h+.017*(rough.x-.53)+.005*(pores.g-.49);
    float rim=dLobe((edge-.984)*34.);
    float edgeGlow=dLobe((edge-.984)*9.);
    float lit=.24+.52*light+.61*front+.54*follow;
    float ray=(q.x+.13*abs(q.y))/(.628-abs(q.y));
    vec4 mist=dTap(vec2(4.3*ray+.147*t,k+.113*t));
    float scatter=.24+.76*mist.x*mist.g;
    vec3 shade=vec3(.004,.014,.031)+malachite*(.063+.31*rough.z)*light;
    shade+=vec3(.296,.624,.394)*scatter*(.19+.67*charge+.34*light)*dLobe((ray+.031)*1.16);
    face=mix(face,shade,smoothstep(.966,1.013,edge));
    face+=pollen*rim*(.036+.371*grain*lit);
    face+=malachite*edgeGlow*(.063+.46*lit)*rough.x;
    vec2 dir=vec2(.17,sign(q.y));
    if(full>.0){
      // The growth ring catches the material which reaches it. Light
      // spreads along a small part of the cambium instead of a full hoop.
      float chase=abs(q.x+.052*sin(k*2.))/.48;
      float roll=pulse3(s.event-chase-lag-.56,.24,.55)*s.weight;
      float halo=dLobe((edge-.942-.016*rough.y)*31.);
      float embers=halo*(.49+.61*rough.w)*smoothstep(.24,.71,fibre.g);
      face+=pollen*embers*(.103+.39*rest+.94*roll);
      face+=bone*lens*rim*(.16+.27*rest+.94*roll);
      vec2 drifting=q+dir*(.061*t+.015*sin(3.*q.x+t));
      face+=souls(drifting,t,23.,.077,.7+.72*charge)*(.23+.83*edgeGlow)*smoothstep(.04,.22,abs(q.y));
    }
    if(high>.0){
      // Luminous pollen caught in the backlight. The pale arcs have
      // uneven spacing, angular extent and a moving point of contact.
      float film=(fibre.r+.32*rough.y);
      float band=dLobe((h-.854+.082*sin(11.*q.x+.68*t+k))*21.);
      float pool=band*smoothstep(.57,.929,film);
      float bead=dLobe((density-.56)*15.)*grain;
      float glint=pool*(.26+.52*light+1.36*follow);
      // Luminescent dust in the left and right margins settles toward
      // the warm sap. The backlit field passes behind the foremost beads.
      float sun=.5+.5*cos(10.*q.x+2.*t+4.*h+k);
      float haze=(.12+.62*follow+.37*wave)*sun*sun;
      face+=vec3(.439,.763,.364)*edgeGlow*haze*scatter;
      face+=pollen*.46*edgeGlow*wave*wave*lit*surround;
      face+=bone*.56*surround*catchLight*lit;
      face+=pollen*glint*(.164+.63*bead+.38*seam);
      face+=bone*(surround*.48+pool)*bead*(.11+1.58*follow+.71*front);
      vec2 wind=q+vec2(.012*cos(6.*z+t*.46),-.03*t);
      face+=souls(wind,t,13.,.085,.53+.96*follow);
      face+=souls(wind*.76+5.83,t*.81,9.,.089,.35+.38*charge);
      // The initial migration stops at the wound. The quiet current above
      // continues independently and never runs backward when a loop ends.
      float arrival=clamp((s.event+.318-lag)/.89,0.,1.);
      vec2 call=q+q/max(.1,length(q))*.128*arrival+vec2(.018*sin(15.*h+k+t),.0);
      float gather=pulse3(s.event-.12-lag,.41,.65)*s.weight;
      face+=souls(call,t,27.,.109,1.34*gather)*smoothstep(.63,.928,h);
    }
    return face*living;
  }`,c=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    vec3 dim=vec3(.006,.018,.023);
    float gap=min(p.y,1.-p.y);
    float edge=min(p.x,uAspect-p.x);
    float light=max(dFall(.199,.36,gap),dFall(.0,.095,edge));
    vec3 col=dim;
`,h=`    if(light>.0)col=mix(dim,resin(p,s),light);
    col+=pollen*dDust(p+vec2(.008*sin(s.t),.026*s.t),40.,s.t,.087)*(.26+.45*s.full);
    return col*(.55+.45*smoothstep(.0,.075,p.y));
  }
`,f={waterOptics:t,inkVapour:o,triadMotion:l,resinTints:r,grainSplit:s,inwardGrains:i,capillaryResin:n,contactPlane:c,inlayResponse:h};function d(a={}){const e={...f,...a};return`
  ${e.waterOptics}
  ${e.inkVapour}
  ${e.triadMotion}
${e.resinTints}
${e.grainSplit}
${e.inwardGrains}
${e.capillaryResin}
${e.contactPlane}${e.inlayResponse}`}const v=d();export{v as kinAmber};
