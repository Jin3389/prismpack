var D=Object.defineProperty;var F=(o,i,e)=>i in o?D(o,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[i]=e;var u=(o,i,e)=>F(o,typeof i!="symbol"?i+"":i,e);import{aQ as N,F as C,A as k,d as G,D as M,ay as R,M as L,k as j,U as E}from"./three-BEmFrNu2.js";import{F as P,m as W,a as O,c as I,s as H}from"./field-jGeb2a8l.js";import{b as U}from"./stage-ZeIMR09y.js";import{v as V}from"./velvetGrain-Drto3cGA.js";import{w as q}from"./optics-Do5rthWM.js";import{b as $,l as Y}from"./spark-CUIfvYfU.js";import{l as J}from"./leaf-D_eMu1H4.js";import{f as K}from"./heat-D0didjbR.js";import"./Museum-BPfblZbb.js";import"./index-CFIlgG70.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-GOPfVuUR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D0FU5uqu.js";import"./ProofRedraw-DtKgzPQi.js";const _=`  // Both generations read the same blade coordinates, including the scar.
  vec3 lamina(vec3 bg,vec2 p,float t,float young,float full,float high,float sprout,float life,float tilt,float lag,float rear,inout float under){
    float seed=6.283*uSeed+1.46*rear;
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
    progress+=.011*life*sin(12.*a-1.18*t+seed)+.045*(a-.42);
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
      // Warmth travels out to the tip once. The husk remains visible,
      // but later pulses belong to the new shoot, not the spent veins.
      float spent=smoothstep(.74+.19*a,1.62+.29*a,t);
      vec3 dry=mix(vec3(.089,.026,.061),vec3(.64,.255,.079),shade*warmth);
      dry+=vec3(.41,.197,.055)*(xylem*.77+glint*.17)*warmth;
      col=dry*mix(.51,1.12,tissue.g)+vec3(.55,.39,.16)*rim*(.31+sun);
      col+=vec3(1.,.53,.15)*(lip+.38*xylem)*(.074+shed*(.5+.56*high)+life*(.035+.04*sun));
      col+=vec3(.97,.37,.162)*veins.x*life*(.045+.04*sun);
      col=mix(col,col*vec3(.61,.63,.71)+vec3(.039,.016,.031)*tissue.r,spent);
      col+=vec3(.18,.072,.032)*xylem*leafLobe((t-.86-a*.23)*6.);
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
      float opening=mix(smoothstep(-.132,.104,edge),receive,detail)*smoothstep(.0,.22,unfold);
      alpha*=opening;
      // Use the actual rear coverage, then shade only the overlap from
      // the lower silhouette of the moving front blade.
      if(rear>.5){
        under=alpha;
        col*=vec3(.64,.79,.90);
        col+=vec3(.036,.134,.12)*rim*warmth;
      }else{
        float underside=1.-smoothstep(-.13,.05,vane);
        float contact=smoothstep(-.36,.016,outer)*underside*opening*smoothstep(.09,.26,arch);
        bg*=1.-vec3(.68,.58,.44)*under*contact;
        float backlit=smoothstep(.12,.9,vane)*(.51+.48*sun)*smoothstep(.21,.81,unfold);
        col*=mix(vec3(.78,.85,.91),vec3(1.),smoothstep(-.84,.33,vane));
        col+=vec3(.19,.184,.032)*backlit*(.53+.54*tissue.y)*(1.-.61*veins.x);
      }
    }
    return mix(bg,col,alpha);
  }`,X=`  // A brief load, then a much smaller spring return and a quiet interval.
  // The smaller blade leans into the same air from the opposite side.
  vec3 shoot(vec3 c,vec2 p,float t,float full,float high,float sprout,float life,float twin,inout float under){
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
      r.y=(r.y+.036*r.x+.052*reach-.011*smoothstep(.33,.49,r.x))/.61;
      r.x*=1.23;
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
    return lamina(c,blade,t,1.,full,high,sprout,life,tilt,lag,twin,under);
  }`,Z=`  vec3 loamScene(vec2 uv){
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
    // One receding bank of shadow crosses both generations. Rotate each
    // octave into the next so enlarged value noise never reads as tiles.
    mat2 turn=mat2(.8,.6,-.6,.8);
    vec2 air=turn*(world*vec2(4.6,4.12))+vec2(seed+.034*t,-.048*t);
    vec4 fog=dTap(air);
    vec4 moss=dTap(turn*air*2.86+.89*fog.xy+vec2(.041,-.013)*t);
    vec4 motes=dTap(turn*turn*air*8.68+1.13*moss.yw+.51*fog.gb);
    vec4 silk=dTap(turn*air*23.4+1.7*motes.yw+.87*moss.zx);
    float depth=dot(vec4(fog.g,moss.y,motes.x,silk.z)-.5,vec4(.66,.29,.137,.063));
    float pith=.41*moss.g+.36*motes.b+.23*silk.x;
    float pool=leafLobe((y-.164)*6.4);
    float sun=leafLobe((x-.48-.28*sin(.56*t+seed))*3.);
    vec3 gold=vec3(1.,.655,.21);
    vec3 mint=vec3(.37,.99,.47);
    float drop=.15+.15*life+.084*high*life*pulse+.74*shed;
    float twilight=leafLobe((y-.932)*4.7);
    float germ=hit*.86+.43*sprout+.17*pulse*life;
    float bank=light*(.41+.41*fog.x+.43*sun);

    // Light through a break behind the decaying leaf. The shaft stays
    // straight in screen space while shadows cross it at different depths.
    float ray=(x-.035)*uAspect/(1.17-y);
    vec4 sky=dTap(vec2(8.7*ray+.108*t,seed+.05*t));
    vec4 streak=dTap(vec2(29.*ray-.047*t,seed+.43));
    float shaft=.42*sky.y+.33*streak.w+.25*sky.r;
    float gleam=(.12+2.26*shaft*shaft)*leafLobe((ray-.373)*2.67);
    float farGlow=smoothstep(.16,.97,y);
    float canopy=y-.574-.289*x+.271*depth+.051*(pith-.5);
    float window=smoothstep(-.084,.21,canopy);
    float fringe=leafLobe((canopy-.042)*13.);
    float haze=smoothstep(.09,.85,.57*pith+.43*fog.g+.18*depth);
    float channel=leafLobe((ray-.352-.022*sin(.25*t+seed))*9.8);
    float wisps=smoothstep(.19,.77,.49*moss.b+.31*motes.g+.20*silk.z);
    float slit=channel*(.2+.79*streak.r+.24*sky.a)*(.18+.74*wisps);
    vec3 c=vec3(.009,.008,.021)+vec3(.034,.022,.059)*haze;
    c+=vec3(.133,.046,.166)*(.42+.58*window)*farGlow*(.39+.61*twilight);
    c+=vec3(.64,.347,.125)*source*(.28+.55*shed+.075*life*sun);
    c+=mix(vec3(.36,.184,.396),vec3(.79,.49,.26),.55*source)*gleam*farGlow
      *(.36+drop)*(.047+.79*window+.16*haze+.08*fringe);
    c+=vec3(.192,.087,.176)*fringe*haze*farGlow*(.45+.67*shed);
    // Stray light slips through to the humid bank at the opposite edge.
    // Its hue changes with the medium, not with the height of the print.
    vec3 transmitted=mix(vec3(.32,.643,.354),vec3(.95,.584,.324),
      smoothstep(.0,.81,y-.173*sprout));
    c+=transmitted*slit*(.16+.63*farGlow)*(.45+.39*full+.16*high)
      *(.72+.18*drop+.28*leafLobe((t-.87)*3.6));
    c+=vec3(.276,.139,.293)*leafLobe((canopy+.035)*10.4)*wisps*wisps*farGlow;

    // Follow the first actual falling chip. It lights only the vapour
    // around its position, then leaves a short afterglow above the soil.
    vec4 first=vec4(.42,.93,.53,.66);
    float depart=.39+.29*first.z;
    vec2 chip=crumble((t-depart)/(leafLanding()-depart),first,0.);
    float trail=leafLobe((x-chip.x)*uAspect*11.3)*leafLobe((y-chip.y-.031)*6.2);
    c+=gold*trail*(.11+.69*haze)*smoothstep(.45,.65,t)*dFall(1.10,1.34,t);
    // After contact the near bank lights from below. The dark gap stays
    // open behind the print and the two banks overlap when it slides away.
    float bankY=y-.186-.247*x*x-.117*depth+.024*(pith-.5);
    float ember=leafLobe((bankY+.047)*16.)*wisps*(.34+.66*haze);
    float nearMist=smoothstep(-.037,.148,bankY);
    float reach=leafLobe((y-.176-.31*x*x+.114*depth)*4.1);
    float returnLight=leafLobe((bankY+.018)*6.21);
    float rim=leafLobe((bankY+.002)*27.);
    float rising=smoothstep(.93,1.63,t)*dFall(.12,.55,y-.32*sprout);
    float leafLight=(.26+.19*haze+.16*sun+.1*life*pulse)*(.66+.34*high);
    c+=vec3(.021,.095,.078)*(1.24-y)*(.19+haze)*bank*(.19+sprout);
    c+=mix(vec3(.042,.068,.121),vec3(.128,.327,.137),rising)*leafLight
      *(returnLight*(.34+.48*haze)+.19*rim*haze)*(.35+.65*full);
    c+=vec3(.021,.182,.135)*leafLight*rising*reach*(.26+.78*nearMist)
       *(.37+.79*smoothstep(.21,.69,pith+.47*depth));
    c+=gold*(.13+.32*gleam)*trail*haze*leafLobe((t-.87)*4.9);
    c+=vec3(.22,.508,.195)*ember*leafLight*rising*(.53+.74*channel);
    c+=mint*pool*(.101+sun*.081)*germ*bank;
    c+=vec3(.58,1.,.17)*receive*near*light*(.14+germ*.54);
    // The rising bend of a second, smaller shoot catches the transmitted light.
    float under=0.;
    if(y<.38){
      // Keep support inside the shaded tile. Taper only the airborne
      // light; leaf width, soil contrast and attachment points are intact.
      float fade=dFall(.224,.38,y);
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
      c+=vec3(.7,1.,.18)*leafLobe(front*4.6)*pool*(.19+.31*mound.x)*flourish*fade*high;
      // Catch the falling ember in a furrow. Warm reflected light
      // hugs the soil and gives way to sap moving up the petiole.
      float dx=(x-leafRoot(t))*uAspect;
      float dy=y-mix(.106,soil,.62)+.007*(humus.x-.5);
      float kernel=leafLobe(dx*24.)*leafLobe(dy*91.)*(.37+.74*humus.g);
      float sap=leafLobe((dx+.003)*107.)*leafLobe((y-.108-.029*smoothstep(1.09,1.46,t))*59.);
      c+=mint*near*receive*(hit*.36+.12*life*pulse)*(.51+.30*humus.x)*fade;
      c+=gold*kernel*(hit*.71+.16*life*pulse);
      c+=(gold*kernel*.22+mint*sap*.46)*leafLobe((t-1.24)*6.)*high;
      c+=mint*pool*leafLobe((x-.78)*5.)*flourish*fade*high*(.22+.24*mound.w);
      if(high>.5){
        float twin=.84*smoothstep(1.58,2.69,t);
        c=shoot(c,vec2(1.-x,y),t,full,.0,twin,life,1.,under);
      }
      float openLeaf=full>.5?smoothstep(leafLanding(),2.25,t):sprout;
      c=shoot(c,p,t,full,high,openLeaf,life,.0,under);
    }
    if(y>.62)c=lamina(c,p,t,0.,full,high,sprout,life,.0,.0,.0,under);
    float dust=dDust(world+vec2(.004*t,t*.027),34.,t,.092);
    float pollen=dDust(world-vec2(.009*t,t*.018),24.,t,.091);
    c+=gold*dust*(.08+.54*twilight+.19*shed+.35*trail*dFall(1.14,1.38,t))*(.31+.57*full);
    c+=mint*pollen*(.19+.23*sun)*pool*sprout*(.66+.48*high);
    c+=gold*gleam*twilight*(.23*high*shed+.066*life)*motes.w;
    return c*(.65+.34*full+.08*high)*(.49+.51*smoothstep(.0,.135,y));
  }`,Q=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
  // continuously ascending domain keep the unlit plume visible.
  vec3 brPlume(vec3 sky,vec2 p,float b,float t,float full,float high){
    float y=p.y,seed=7.*uSeed+3.62*b;
    float route=brColumn(y,t,b);
    float offset=(p.x-route)*uAspect;
    float summit=smoothstep(.721,.958,y);
    float blade=.043+.023*full+.029*summit-.013*b;
    if(abs(offset)>.246||y<.067||(full<.5&&y>.427))return sky;
    float vent=t*1.12+.36*(1.-exp(-1.48*t));
    vec2 st=vec2((p.x*uAspect-.25*offset)*10.+seed,9.34*y-vent);
    float u=sin(6.34*y-1.6*t+seed);
    vec4 cloud=dTap(st+vec2(-.24*vent,.11*seed));
    vec2 warp=vec2(cloud.w-.5,cloud.x-.5);
    vec4 puff=dTap(st*1.93+1.92*warp+vec2(seed,-.53*vent));
    vec2 eddy=vec2(puff.w-.5,.5-puff.z);
    vec2 vortex=st+.43*warp+.31*eddy;
    vec4 roll=dTap(2.71*vortex+.67*warp+vec2(seed,-.21*vent));
    vec4 turn=dTap(4.51*vortex+1.41*roll.yw+vec2(.113*t,seed));
    vec4 curl=dTap(8.62*vortex+1.54*turn.xy+roll.yz);
    vec4 wisp=dTap(vortex*vec2(16.,16.3)+1.27*curl.rg+turn.w);
    float density=.28*cloud.w+.34*puff.g+.22*roll.y+.088*turn.x+.052*curl.g+.02*wisp.z;
    float outer=offset/blade+2.92*(density-.5)+.48*(puff.w-.5)+.27*u;
    float bed=dLobe(outer*1.08);
    float thick=.32*cloud.y+.26*puff.r+.22*roll.w+.127*turn.w+.052*curl.y+.021*wisp.r;
    float drift=thick-.162*outer*outer+.12*(density-.52);
    float dark=smoothstep(.132,.48,drift);
    float depth=smoothstep(.29,.607,drift);
    float body=bed*(.16+.84*dark);
    vec4 event=brEvent(t,b);
    float time=event.x;
    float life=event.z;
    float height=event.y;
    float span=event.x-event.w;
    float a=sat((height-y)/(height-.123));
    float at=time-span*(1.16*a-.16*a*a);
    float progress=at+.125*(turn.z-.5)+.055*(curl.r-.5)+.258*(density-.5);
    float wet=dFall(height-.003,height+.095,y);
    float match=dLobe((time-.018)*8.8)*dLobe((y-height)*19.);
    float ign=smoothstep(-.083,.018,progress)*dFall(.046,.407,progress)*wet;
    float front=ign*life;
    float hot=dLobe((progress-.051)*8.)*life*wet;
    float initial=smoothstep(.0,.16,t)*dFall(.236,.684,t);
    float release=smoothstep(-.091,.055,event.w)*dFall(.13,.83,event.w);
    float flame=initial*.88+release*life;
    float feed=dLobe((y-.123)*5.37);
    float plume=smoothstep(.11,.205,y)*dFall(.39,.63,y);
    float heightMask=dFall(.243+full*.55,.427+full*.62,y);
    float open=smoothstep(.0,.69,t)*(.75+.14*full+.11*high);
    float shadow=smoothstep(.139,.42,t)*dFall(.48,.813,t);
    float slip=.49+.26*full+.25*high;
    float smoke=smoothstep(.067,.15,y)*heightMask;
    smoke*=dFall(.193,.246,abs(offset));
    float light=.19+.48*roll.w+.29*turn.w+.14*curl.y;
    float scattering=dLobe((drift-.341)*11.16)*(.28+.72*light);
    float shimmer=dLobe((density-.47)*18.)*.56+.44*curl.w;
    float occlude=body*(.135+.26*shadow+.117*depth);
    float billow=.46*roll.z+.27*turn.z+.18*curl.x+.09*wisp.w;
    float silk=dLobe((billow-.561)*15.)*(.38+.57*curl.w);
    vec3 soot=vec3(.031,.025,.043)+vec3(.201,.162,.211)*(1.-depth)*light;
    soot+=vec3(.168,.139,.205)*(.52*silk+.81*billow*billow)*(.62+.46*light);
    soot+=vec3(.182,.036,.017)*billow*bed*exp2(-abs(y-.148)*5.);
    float silver=dLobe((drift-.261)*32.)*light;
    float cover=smoothstep(.057,.34,drift);
    soot+=vec3(.254,.242,.33)*scattering*(.13+.18*shimmer);
    soot+=vec3(.322,.269,.19)*silver*(.09+.29*wisp.r);
    vec3 mixAir=mix(sky,soot,cover*open);
    mixAir*=1.-occlude*(.4+.47*shadow);
    float after=smoothstep(.0,.27,progress)*dFall(.19,.67,progress)*wet*life;
    float fire=front+flame*feed;
    float sheet=dLobe((drift-.367)*19.)*(.49+.51*curl.y);
    float licks=bed*(.54*roll.z+.49*turn.y+.14*curl.x+.16*wisp.z);
    float vein=bed*smoothstep(.21,.49,drift)*(.21+.47*light+.52*shimmer);
    float hotspot=body*(match*life+hot);
    float core=fire*(vein*.76+sheet*1.35+.54*licks)+.71*hotspot;
    float edge=dLobe((drift-.396)*62.);
    float ridge=dLobe((drift-.497)*36.);
    float ragged=clamp(.37+.91*roll.g+.46*curl.r-.37*cloud.y,0.,1.51);
    float heat=core*ragged+fire*(.53*edge+.27*ridge);
    // Small translucent internal gaps break up large hot lobes.
    float wrinkles=.22+.98*smoothstep(.335,.8,billow)+.29*silk;
    float orange=heat*(.31+.21*wrinkles)+.19*hotspot;
    float hair=sheet*(.29+.52*silk)+.48*edge+.32*ridge;
    float flash=fire*hair*(.36+.46*thick);
    vec3 flameHue=brFlame(orange*wrinkles+.56*flash);
    flameHue+=vec3(.96,.306,.035)*flash*(.32+.68*light);
    flameHue+=vec3(.57,.076,.007)*heat*(.22+.22*turn.g);
    flameHue+=vec3(.32,.027,.005)*dLobe(outer*.74)*fire;
    flameHue+=vec3(1.,.413,.089)*hotspot*(.24+1.14*edge);
    flameHue+=vec3(.91,.048,.013)*bed*(.167*fire+.18*match*life+.061*after);
    flameHue+=brFlame((.71*flame*plume+.52*after)*licks*sheet);
    // Preserve the ascending smoke and the descending ignition front.
    // Only redistribute heat as the two columns hit the bed. Their own
    // moving folds break the broad red sheet into soot, embers and hot gas.
    float landing=full*smoothstep(-.24,.016,event.w)*dFall(.28,.71,event.w);
    float foot=landing*dFall(.195,.446,y)*smoothstep(.088,.158,y);
    float pocket=.34*roll.x+.3*turn.y+.20*curl.y+.16*wisp.z;
    float occlusion=1.-smoothstep(.33,.62,pocket+.08*silk);
    float glowEdge=smoothstep(.31,.66,pocket+.26*sheet+.13*silk);
    float pores=smoothstep(.23,.78,ragged)*(.22+.78*glowEdge);
    vec3 heatLine=vec3(1.,.53,.136)*(.32+.68*silk)*pores*fire*(.23+sheet+.64*edge);
    float fireLight=smoothstep(.12,1.28,flameHue.r);
    flameHue*=1.-foot*(.095+.62*occlusion);
    flameHue+=foot*(heatLine+vec3(.025,.16,.033)*fireLight*glowEdge);
    mixAir+=flameHue*slip;
    mixAir+=vec3(.96,.22,.091)*bed*match*life*(.27+.84*sheet);
    mixAir+=vec3(.37,.098,.039)*scattering*cover*(.18+.36*flame+.26*feed+.21*high);
    float flare=brPulse(7.86*(event.w-.27))*life*high;
    mixAir+=vec3(.26,.073,.039)*scattering*flare;
    return mix(sky,mixAir,smoke);
  }`,ee=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    vec2 grain=vec2(x*uAspect,y)*vec2(15.,32.)+uSeed*18.;
    vec4 rock=dTap(grain);
    vec4 chips=dTap(grain*2.72+rock.yz*1.36);
    vec4 pits=dTap(grain*8.19+chips.rg*1.57);
    vec4 ash=dTap(grain*17.77+pits.zx*1.6);
    float profile=dTap(vec2(grain.x*.73,18.+uSeed*7.)).g;
    float strata=dTap(vec2(grain.x*3.4,1.+profile*.77)).r;
    float slope=.133+.059*(profile-.5)+.029*(strata-.5)+.006*(pits.r-.46);
    float fracture=y-slope;
    float above=smoothstep(-.005,.004,fracture);
    float channel=.59*rock.z+.251*chips.w+.097*pits.w+.062*ash.z-.5;
    float seam=dLobe(channel*26.);
    float lip=dLobe((fracture+.003)*101.);
    float seat=brSeat(0.);
    float dist=abs(x-seat);
    float opposite=abs(1.-x-brSeat(1.));
    float first=dLobe(dist*4.53),other=high*dLobe(opposite*5.89);
    float tA=brEvent(t,0.).w,tB=brEvent(t,1.).w;
    float lit=brEvent(t,0.).z;
    float hit=first*dLobe((tA-.056)*4.9)+other*dLobe((tB-.07)*5.8);
    float rest=.56+.29*sin(7.*x+2.81*t)+.15*sin(17.*x-1.3*t);
    float breathe=.21*rest*smoothstep(2.44,3.09,t);
    float warm=first+other;
    float power=lit*hit*1.09+(.29+.33*dFall(.18,.57,t)+breathe)*warm;
    float dark=1.-.86*smoothstep(.14,.51,t)*dFall(.85,1.58,t);
    float kindle=power*dark;
    float tail=fracture*(1.-.32*high);
    vec3 halo=vec3(.82,.049,.013)*power*dLobe(tail*16.)*(.47+.5*chips.y);
    c+=halo*(.13+kindle);
    vec3 coal=vec3(.009,.006,.012)+vec3(.147,.068,.06)*(.43*rock.y+.54*pits.w)*(.4+.49*ash.y);
    float heat=(seam*(.31+.69*chips.x)+lip*.82+.21*dLobe(channel*11.))*kindle;
    coal+=brFlame(heat)+vec3(.91,.098,.012)*lip*(.08+.75*power);
    coal+=vec3(.35,.08,.029)*kindle*dLobe(tail*16.)*(.18+.66*chips.z);
    vec3 ridge=mix(coal,c,above);
    float contact=sat(hit*lit);
    float slag=smoothstep(.19,.83,.52*chips.z+.48*pits.x);
    ridge*=1.-.29*contact*slag*(1.-above);
    ridge+=vec3(1.,.58,.13)*contact*seam*lip*(.33+.67*ash.g);
    float split=brPulse((tA-.42)*3.74)*high*lit;
    float spread=brPulse((x-.17-.927*tA)*5.96)*split;
    ridge+=vec3(1.08,.28,.067)*spread*(.54+1.42*seam)*dLobe(tail*14.);
    ridge+=brFlame((.7+.53*ash.g)*lip*kindle);
    return mix(c,ridge,dFall(.26,.34,y));
  }`,te=`  vec3 coalScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=coalTime(),x=.5+(uv.x-.5)*coalHand(),y=uv.y;
    vec2 p=vec2(x,y);
    vec2 air=vec2(x*uAspect,y);
    vec4 soot=dTap(air*vec2(4.1,6.5)+vec2(4.*uSeed,-.109*t));
    vec4 fog=dTap(air*vec2(8.2,17.)+soot.xw*1.5-vec2(.0,.31*t));
    float weight=.49+.34*full+.17*high;
    float summit=dLobe((y-.89)*6.4);
    vec3 c=vec3(.013,.006,.022)+vec3(.113,.047,.06)*(.28+.69*soot.y+.23*fog.x);
    c+=vec3(.143,.071,.092)*(.64+.4*fog.r)*summit*full;
    float ash=dDust(air-vec2(.004,.034)*t,24.,t,.084);
    float far=dDust(air-vec2(.012,.062)*t,46.,t,.082);
    c+=vec3(.812,.61,.424)*(.32*ash+.22*far)*weight;
    c=brPlume(c,p,.0,t,full,high);
    if(high>.5)c=brPlume(c,vec2(1.-x,y),1.,t,full,high);
    if(y<.34)c=brHearth(c,p,t,full,high);
    return c*(.41+.59*weight)*(.37+.63*smoothstep(.0,.113,y));
  }`,A=`
float falloff(float x){return exp2(-x*x);}
float silk(float d,float w,float px){
  float f=inversesqrt(px*px+w*w);
  return w*f*falloff(d*f);
}
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec4 cloudSample(vec2 q){
  vec2 f=fract(q);
  return texture2D(uNoise,(floor(q)+f*f*(3.-2.*f)+.5)/256.)-.5;
}
vec4 spiral(vec2 q){
  mat2 m=mat2(1.59,1.4,-1.4,1.59);
  vec4 n=cloudSample(q);
  q=m*q+2.91;
  vec4 o=cloudSample(q);
  q=m*q+3.17;
  vec4 p=cloudSample(q);
  q=m*q;
  vec4 r=cloudSample(q);
  return .68*n+.4*o+.24*p+.16*r+.094*cloudSample(m*q);
}
// Star positions are independent of the dust field. Energy-preserving
// filtering keeps the dimmest stars from blinking at a fractional pixel.
vec3 stars(vec2 p,float scale,float px,float t,float threshold){
  vec2 h=scale*p;
  vec4 seed=texture2D(uNoise,(floor(h)+.5)/256.);
  vec2 d=fract(h)-.5-.71*(seed.xy-.5);
  float b=seed.z*seed.z;
  float r=.007+.029*b;
  float rr=r*r+.24*px*px*scale*scale;
  float d2=dot(d,d);
  float glow=exp2(-d2/rr)*(r*r/rr)+.092*b*exp2(-d2*118.);
  vec3 tint=mix(vec3(.35,.64,1.),vec3(1.,.88,.64),seed.w);
  return tint*glow*smoothstep(threshold,1.,seed.z)*(.91+.17*sin(t*1.56+seed.x*40.));
}
vec3 beacon(vec2 d,float px,float light,float rest){
  float r=length(d);
  vec2 k=turn(.32)*d;
  float l=falloff(r*92.)+.24*falloff(r*36.);
  float hor=(silk(k.y,.00064,px)+.19*silk(k.y,.0023,px))*exp2(-abs(k.x)*mix(31.,49.,rest));
  float ver=(silk(k.x,.00048,px)+.11*silk(k.x,.0024,px))*exp2(-abs(k.y)*mix(45.,68.,rest));
  return light*(vec3(1.,.57,.21)*l+vec3(1.,.90,.66)*(hor*2.82+ver*2.47)+
    vec3(1.,1.,.99)*(5.8*falloff(r*171.)+11.*falloff(r*372.)));
}
float seal(float t,float end){
  float q=clamp((end-t)/.69,0.,1.);
  return q*q*(3.-2.*q);
}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*(1.48-.48*mid);
  // Only the celestial field holds at the instant of full alignment.
  // The foil, card gesture and the spark timeline keep their own clocks.
  t-=hi*clamp(t-2.26,0.,.15);
  float seed=uSeed*6.28318;
  float px=max(.00028,fwidth(uv.y)*.56);
  vec2 p=vec2((uv.x-.5)*.47,uv.y-.507);
  float phase=max(0.,t-2.26);
  float drift=.021*t+.159*(1.-exp(-1.72*t));
  float breathe=sin(.83*phase);
  // Smooth curved joins keep the seams off the horizontal screen axes.
  float top=seal(t,.84),side=seal(t,1.55),base=seal(t,2.26);
  float a=falloff((t-.84)*8.2),b=falloff((t-1.55)*8.2),c=falloff((t-2.26)*6.7);
  float open=smoothstep(.01,.58,t);

  float y=p.y+.158*p.x;
  vec2 q=vec2((p.x+.054*y)/.218,y/.375);
  float seamA=q.y-.455+.085*q.x-.29*q.x*q.x;
  float seamB=q.y+.46-.096*q.x+.235*q.x*q.x;
  float cap=smoothstep(-.099,.099,seamA);
  float front=1.-smoothstep(-.099,.099,seamB);
  float waist=1.-cap-front;
  float partial=smoothstep(-.12,.42,seamB);
  float arc=mix(.08+.92*smoothstep(-.16,.27,seamA),mix(.039+.961*partial,1.,hi),mid);
  // Let the two separated images fade away at their optical edges.
  // Do not stretch the filament across a moving gap.
  float gap=abs(top-side)+.59*side;
  float splitA=1.-smoothstep(.0,.22,abs(seamA));
  float splitB=1.-smoothstep(.0,.22,abs(seamB));
  float aperture=1.-max(splitA*sat(gap*3.),splitB*sat(base*3.));
  arc*=aperture;
  float lockLight=a*cap+.84*b*waist*mid+hi*c;
  float offset=cap*top*(.161-.32*q.x)
              +waist*side*(-.215+.118*q.y)
              +front*base*(.173+.26*q.x);
  float bend=cap*top*.56-waist*side*.42+front*base*.32;
  float r=max(.01,length(q));
  vec2 unit=q/r;
  arc*=smoothstep(.34,.64,r);
  float d=(r-1.+offset)*.255;
  float dd=clamp(.52*fwidth(d),.00031,.0026);
  float meridian=atan(q.x,q.y+1.e-5);
  float polar=abs(meridian);
  float wave=falloff((polar-.16-5.31*phase)*2.68)*smoothstep(2.26,2.36,t)*hi;
  // A quiet pulse travelling along the now stationary trajectory.
  float transit=falloff((polar-3.9+4.6*cos(.69*phase))*3.8)*hi*smoothstep(3.,6.,t);
  wave+=.21*transit;
  // The three optical surfaces take different slices out of one sky.
  float rimA=seamA;
  float rimB=seamB;
  float lensA=falloff(rimA*4.8);
  float lensB=falloff(rimB*4.2);
  float lens=.21*lensA+.26*lensB;
  vec2 sky=turn(.042*drift+.052*bend)*(p*(1.+lens*.13)+vec2(.024*bend,offset*.073));
  vec4 mist=spiral(sky*vec2(4.5,6.6)+seed+vec2(0.,.18*drift));
  vec4 fleck=spiral(turn(.8)*sky*22.+1.13*mist.wy+seed);
  float fog=sat(.46+.84*mist.x+.44*mist.w+.38*fleck.x);
  vec3 col=vec3(.003,.008,.034)+vec3(.018,.049,.13)*fog;
  col+=vec3(.057,.058,.186)*fog*fog*(.63+mist.z);
  col+=vec3(.14,.36,.69)*lens*(.48+.47*fog);
  col*=.68+.38*smoothstep(.17,.87,r);
  col+=stars(sky,37.,px,t,.67)*1.42+stars(sky.yx+14.4,89.,px,t,.8)*.54;
  float prism=silk(rimA,.004,px*3.)*side+silk(rimB,.006,px*3.)*base;
  col+=vec3(.32,.64,.91)*prism*.31;
  // A narrow blue caustic remains as each part of the arc turns into place.
  float guide=(r-1.)*.255;
  col+=vec3(.08,.41,.93)*(.16*falloff(guide*44.)+.33*silk(guide,.00095,px))*
    (.07+top*cap+side*waist+base*front)*arc;
  // Warped stellar dust. A rotation of the entire sampling direction avoids
  // an angular seam and keeps the density travelling along the band.
  vec2 ring=turn(drift+.37*bend)*unit;
  vec4 gas=spiral(ring*(3.84+26.*d)+vec2(5.3,1.4)+seed);
  vec4 fold=spiral(ring*(12.1+123.*d)+gas.wx*1.57-3.2*drift);
  vec4 fine=spiral(ring*(38.7+510.*d)+1.32*fold.zy+seed);
  float strand=d+.037*gas.g+.014*fold.g+.005*fine.y;
  float den=sat(.51+.76*gas.z+.62*fold.x+.44*fine.w);
  float gaps=smoothstep(.13,.81,.49+gas.x+.53*fold.z+.32*fine.x);
  float granule=texture2D(uNoise,sky*1.52).x;
  float starDust=pow(granule,6.)*(.45+.78*den);
  float body=falloff(strand*29.);
  float lane=falloff(strand*82.);
  float veil=falloff((d+.025*fold.r+.018*gas.r)*13.);
  float gold=sat(.42+.22*unit.y+.62*gas.a+.39*fold.g);
  vec3 lapis=mix(vec3(.034,.164,.52),vec3(.14,.47,.86),gaps);
  vec3 pearl=mix(vec3(.32,.69,1.),vec3(1.,.77,.424),gold);
  vec3 galaxy=lapis*(.115+.69*den)*veil*(.31+.64*gaps);
  galaxy+=pearl*body*(.077+den*den*.57+starDust*.91)*(.28+gaps);
  galaxy+=vec3(1.,.872,.66)*lane*(.15+.72*den)*(.53+starDust)*gaps;
  galaxy+=stars(sky+2.25,128.,px,t,.59)*1.08*body;
  // Thin spectral caustics converge on the white star, off centre at the
  // crest. Their distance varies with viewing angle as on a tilted lens.
  float sun=.281;
  float j=unit.x*cos(sun)-unit.y*sin(sun);
  float split=.070*j+.036*(1.-cos(meridian-sun));
  float ghost=d-.023*j+.52*split;
  float layer=smoothstep(-.003,.0015,ghost);
  vec3 skyGlass=mix(vec3(.41,.59,.87),vec3(1.),layer);
  galaxy*=skyGlass*(.68-.39*falloff((meridian-sun)*3.64));
  galaxy+=vec3(.045,.155,.48)*falloff(ghost*35.)*(1.-layer)*.54;
  float lead=d-.023*j;
  float seam=ghost;
  float glint=.77+.29*cos(meridian*5.-drift*8.)+.21*breathe;
  float pulse=.92+.77*lockLight+1.42*wave;
  float caustic=silk(lead,.00074,dd)+.15*falloff(lead*178.);
  float foil=silk(seam,.00057,dd)+.117*falloff(seam*150.);
  float thin=silk(lead-split*.74,.00032,dd);
  galaxy+=vec3(.22,.67,1.)*foil*(.56+.54*den);
  galaxy+=vec3(.44,.74,1.)*thin*(.27+.29*gaps);
  galaxy+=vec3(1.,.85,.58)*caustic*(.97+.68*glint)*pulse;
  float focus=falloff((meridian-sun)*2.62);
  galaxy+=vec3(1.,.585,.204)*falloff(lead*45.)*focus*(.19+.39*lockLight+.67*wave);
  float pass=falloff((cos(meridian-drift*7.)-.52)*6.6);
  galaxy+=vec3(1.,.968,.81)*falloff(lead*148.)*(.18+.37*pass+.45*wave);
  // Grazing rays catch the suspended dust. A wider glow moves with the
  // caustic but the stars retain their own depth and angular velocity.
  float dustLine=falloff((lead+.013*fold.z+.006*fine.r)*72.);
  galaxy+=vec3(1.,.85,.62)*dustLine*(.034+.12*den+.21*pass+.25*wave)*(.68+.51*gaps);
  galaxy+=vec3(.45,.59,.85)*falloff(lead*29.)*.11*den;
  float settled=1.-top*cap-side*waist-base*front;
  col+=galaxy*arc*(.49+.38*settled+.08*breathe+.35*lockLight+.32*wave);
  float m=sun-.27*top;
  vec2 h=vec2(sin(m),cos(m));
  h*=(1.-top*.161+.09*sin(m-sun))/(1.-.32*top*h.x);
  float sy=h.y*.375;
  float sx=h.x*.218-.054*sy;
  vec2 focusPoint=vec2(sx,sy-.158*sx);
  col+=beacon(p-focusPoint,px,(.61+mid*.59+hi*.49+.88*a+hi*1.05*c+.35*wave+.13*breathe),smoothstep(2.61,3.42,t));
  float bloom=falloff((d+.002)*10.)*c*hi;
  col+=vec3(.25,.38,.45)*bloom*.53;
  col*=.77+.23*smoothstep(.025,.168,uv.y);
  return col*open*(.62+.22*mid+.16*hi);
}
`,ae=`
vec4 dropInk(vec2 p){return texture2D(uNoise,p*.021)-.5;}
vec4 inkPaper(vec2 p,float t){
  mat2 r=mat2(1.74,-1.31,1.31,1.74);
  vec4 a=dropInk(p+vec2(.042*t,.016*t));
  p=r*p+1.27*a.ba;
  vec4 b=dropInk(p+vec2(-.038*t,.127*t));
  p=r*p+.88*b.rg;
  vec4 c=dropInk(p-.071*t);
  vec4 d=dropInk(r*p+.79*c.ra+.085*t);
  return a*.6+b*.291+c*.174+d*.082;
}
vec2 inkTurn(vec2 p,vec2 anchor,float scale,float angle){
  vec2 q=(p-anchor)/scale;
  float f=angle*exp2(-dot(q,q)*1.38);
  float c=cos(f),s=sin(f);
  return anchor+scale*mat2(c,s,-s,c)*q;
}
float inkBell(float d){return exp2(-d*d);}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*mix(1.56,1.,mid);
  float seed=uSeed*2.54;
  float arrive=smoothstep(.04,.96,t);
  float clash=inkBell((t-1.47)*1.93);
  float counter=inkBell((t-2.38)*2.23);
  float settle=smoothstep(2.38,4.18,t);
  float power=.43+.29*mid+.28*hi;
  float flow=.84*t+.174*sin(t*.87)+.42*seed;
  float tide=sin(flow);
  float reply=sin(.765*t+.38*seed+1.88);
  float retreat=clash-.68*counter;
  float pulse=power*(.043*tide+.054*retreat);
  float ceiling=clamp(uCard.w+.085,.86,.919);
  float foot=clamp(uCard.y-.069,.15,.221);
  vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
  float y=p.y;
  float arc=.023*sin(6.12*y-.91*flow+seed)+.013*sin(13.4*y+.33*t);
  float tilt=(.51-y)*(.23+.11*mid+.148*hi);
  p.x-=.76*tilt*(1.-arrive)+arc*(.45+.55*power);
  p.x-=pulse*sin((y-.502)*4.5);
  p.x+=.017*power*reply;
  float turn=arrive*power;
  float m=.32+.86*mid+2.22*hi;
  vec2 q=p;
  float inkEdge=hi*turn;
  vec2 upper=vec2(-.038+.044*tide,ceiling+.037*reply);
  vec2 lower=vec2(.045+.035*reply,foot+.034*tide);
  q=inkTurn(q,upper+vec2(.076,-.042),.067,inkEdge*(-2.03+.57*reply));
  q=inkTurn(q,lower+vec2(-.091,.032),.078,inkEdge*(2.26+.61*tide));
  q=inkTurn(q,vec2(-.019+.032*reply,ceiling-.014*tide),.119,turn*(m+1.53*clash+.713*tide-.58*counter));
  q=inkTurn(q,vec2(.022+.019*tide,foot+.026*reply),.123,turn*(-m-.804*reply-1.69*counter+.49*clash));
  q=inkTurn(q,vec2(.028*reply,.53+.073*tide),.217,turn*(.86+1.14*tide+.39*retreat));
  q=inkTurn(q,vec2(-.034-.025*reply,.656+.021*tide),.098,turn*hi*(-1.54+.73*reply));
  q=inkTurn(q,vec2(.064+.013*tide,.333+.03*reply),.117,turn*hi*(1.69+.69*tide));
  q=inkTurn(q,vec2(.042*sin(flow),ceiling+.067),.073,inkEdge*(-1.67+.56*tide));
  q=inkTurn(q,vec2(.021+.04*reply,foot-.057),.072,inkEdge*(1.45-.47*tide));
  vec4 broad=inkPaper(4.77*q+seed,.59*t);
  vec2 u=q+(.058+.061*power)*broad.rg;
  vec4 lace=inkPaper(13.3*u+seed+1.13*broad.ab,.37*t);
  vec4 wisp=inkPaper(47.*u+1.74*lace.zw+.49*broad.gb,.49*t);
  float thick=power*(.72+.28*arrive);
  float wet=.74+.251*hi+.23*clash-.18*settle;
  float edge=u.x+thick*wet*(.081*lace.b+.025*wisp.g)+.026*sin(u.y*12.6+flow*.86);
  float brush=inkBell(edge*15.)*inkEdge;
  vec4 eddy=dropInk(21.*u+2.6*lace.zy+3.5*broad.ar+.054*t);
  edge+=brush*.022*eddy.g;
  float fiber=thick*(.0086*wisp.b+.003*lace.r);
  float soft=max(.00091,.625*fwidth(edge));
  float area=smoothstep(-soft,soft,edge);

  // Keep the deep pools quiet. Pigment, liquid meniscus and diluted wash
  // are all derived from the same boundary in progressively longer scales.
  float rim=inkBell((edge+fiber*.11)/(.0018+soft));
  float inner=inkBell((edge+fiber*1.3)/(.009+.004*power));
  float wash=inkBell((edge+.015*lace.g)/(.032+.011*power));
  float roll=inkBell((u.x+.041*lace.b+.028*sin(12.6*u.y+.86*flow)+.012*broad.b)*15.);
  float veil=sat(.52+.88*lace.y+1.32*wisp.z);
  float pearl=inkBell((abs(edge)-.008+.02*lace.w+fiber)/(.002+soft));
  vec3 dark=vec3(.004,.005,.008);
  vec3 ivory=vec3(.976,.976,.96);
  vec3 smoke=vec3(.208,.238,.271);
  float thread=inkBell((edge+.03*lace.z+.017*wisp.w+.012*broad.x+fiber)/(.0024+soft));
  float relief=roll*(.097+.41*veil)+wash*(.18+.4*veil)+inner*.33+
               .61*thread*inkEdge;
  vec3 left=dark+smoke*(relief+.37*inner+.17*pearl);
  vec3 right=ivory-vec3(.24,.235,.217)*relief;
  vec3 c=mix(left,right,area);
  c+=vec3(.166,.167,.165)*rim*(.37+.84*veil);
  c+=vec3(.174,.175,.178)*pearl*inner*veil;
  c-=area*brush*inkBell((edge-.022+.032*wisp.z+.014*eddy.b)/(.002+soft))*.162;
  return c*mix(.38,1.,smoothstep(.04,.54,t));
}
`;function oe(o=4,i=".0695+.0155*(1.-hi)"){return`
uniform float uLand[${9*(o*2+1)}];
float bell(float x){return exp2(-x*x);}
vec4 haze(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.)-.5;
}
vec4 pyre(vec2 p,float t){
  mat2 m=mat2(1.53,-1.32,1.32,1.53);
  vec4 a=haze(p+vec2(.039,-.29)*t);
  vec4 b=haze(m*p+1.38*a.xw+.16*t);
  vec4 c=haze(m*m*p+1.52*b.yz-.22*t);
  vec4 d=haze(m*m*m*p+.82*c.zw+.31*t);
  return .61*a+.32*b+.155*c+.085*d;
}
float glint(float x,float w,float aa){
  float h=inversesqrt(w*w+aa*aa);
  return w*h*bell(x*h);
}
// Columns share a vanishing point. Once a core arrives its coordinates no
// longer depend on time. Flame and the light it casts can still change.
vec3 rankFire(float slot,float distance,float index,float aa,
              vec4 f,vec4 w,float t,float beat,float front,float seed){
  float col=floor(slot+.5);
  int address=int(index)*${o*2+1}+int(clamp(col,-${o}.,${o}.))+${o};
  float arrival=uLand[address];
  if(arrival>3.||abs(col)>${o}.)return vec3(0.);
  float age=t-arrival;
  float landed=smoothstep(-.031,.044,age);
  float impact=bell((age-.041)*14.);
  float x=slot-col;
  float entropy=hash21(vec2(col+seed,index+.2));
  float z=distance-.023*col*col;
  float gate=1.-smoothstep(.33,.497,abs(x));
  float rise=max(0.,z);
  float jitter=rise*(.38*f.g+.21*w.y+.047*sin(z*18.+5.*f.r));
  float dx=x-jitter;
  float turbulence=sat(.45+.82*f.z+.86*w.r+.54*f.r);
  float width=.67+.41*front+.35*beat+.28*impact;
  float hot=glint(x,.016*width,aa);
  float tail=smoothstep(-.021,.092,z)*(1.-smoothstep(.21,.64,z));
  float blaze=exp2(-rise*4.21)*tail;
  float plume=glint(dx,max(.012,(.036+.086*turbulence+.023*beat)*(.89-.71*rise)),aa);
  float thread=glint(dx,.012+.01*turbulence,aa);
  float blade=bell((z+.007)*7.2)*hot;
  float star=glint(x,.034*width,aa)*bell(z*19.);
  float wings=bell(x*6.7)*glint(z,.007,.71*aa);
  float flare=bell(x*16.)*bell(z*8.8);
  float halo=bell(x*5.8)*bell(z*6.2);
  float flick=sin(z*22.+5.*w.a+4.*f.g);
  float tongues=glint(abs(dx)-.047-rise*.04*flick,.016+.033*turbulence,aa);
  float rim=sat(.26+.38*flick+turbulence);
  vec3 c=vec3(1.,.062,.015)*blaze*(.63+.28*impact)*(.49*bell(dx*5.5)+1.27*plume+1.06*tongues*rim)*(.23+1.02*turbulence);
  c+=vec3(1.,.416,.079)*blaze*(.44*plume+1.31*thread+.39*tongues);
  c+=vec3(1.,.595,.22)*(.57*halo+.62*flare);
  c+=vec3(1.,.79,.47)*(tail*exp2(-rise*4.8)*thread*1.29+.48*flare);
  c+=vec3(1.,.94,.73)*(.48*flare+blaze*plume*.71);
  c+=vec3(1.,1.,.987)*(blade*6.41+star*3.24+wings*(.38+.6*beat));
  c+=vec3(1.,.975,.894)*hot*.53*blaze;
  c+=vec3(1.,.51,.145)*impact*(.93*halo+.31*bell(x*4.)*bell(z*4.));
  return c*landed*gate*(.45+.26*entropy+.59*front+.46*beat)*smoothstep(-.317,-.212,z);
}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*(1.62-.62*mid);
  float seed=5.8*uSeed;
  vec2 p=vec2((uv.x-.5)*.47,uv.y);
  float ease=smoothstep(.09,1.94,t);
  float rest=smoothstep(1.44,2.28,t);
  float run=smoothstep(.15,.78,t)*(1.-smoothstep(1.39,2.07,t));
  float salute=bell((t-2.16)*7.3);
  float idle=max(0.,t-2.38);
  float beat=salute+.49*bell((fract(idle/6.48)-.54)*12.3);
  float tier=.51+.28*mid+.21*hi;
  float dive=1.-ease;
  float depth=1.64-p.y;
  float pitch=${i};
  // Normalized spacing keeps both outer files visible on narrow displays.
  float slot=p.x/(depth*pitch);
  float stepSize=mix(.18,.09,hi);
  float order=log(depth/.745)/stepSize;
  float count=4.+4.*hi;
  float nearest=floor(order+.67);
  float aa=fwidth(slot)*.43;
  float wind=t*.43+ease*1.42;
  vec2 q=vec2(p.x-.12*p.y*dive,p.y);
  vec4 a=pyre(q*vec2(4.9,3.31)+seed,wind);
  vec4 f=pyre(q*vec2(12.6,7.62)+1.54*a.yz+seed,wind*1.51);
  vec4 w=pyre(q*vec2(35.,22.)+1.68*f.xy+seed,wind*1.93);
  float dusk=sat(.34+1.21*a.g+.94*f.w+.67*w.g);
  float heat=sat(.4+1.32*a.r+.94*f.z+.38*w.x);
  float dawn=bell((p.y-.90+.042*a.x+.026*f.g)*9.);
  float cover=smoothstep(-.18,.44,count-order+.61)*smoothstep(.23,1.7,t);
  float across=sat(.27+abs(p.x)*2.5+.51*a.b+.18*f.x);
  float blaze=.19+.53*cover+.46*beat+.52*run;
  vec3 c=mix(vec3(.009,.008,.031),vec3(.194,.154,.233),dusk);
  c+=vec3(.334,.041,.047)*heat*heat*(.26+across)*blaze;
  c+=vec3(.53,.137,.054)*pow(heat,4.)*(.19+run*.51+beat*.62)*across;
  c+=mix(vec3(.24,.136,.174),vec3(1.,.68,.34),dusk)*dawn*(.24+.63*blaze)*(.08+.49*dusk);
  vec3 fires=vec3(0.);
  for(int i=0;i<3;i++){
    float index=nearest+float(i);
    if(index>=0.&&index<=count){
      float z=(index-order)*stepSize/.09;
      fires+=rankFire(slot,z,index,aa,f,w,t,beat,index/count,seed);
    }
  }
  float front=rest*bell((order-count)*1.34*stepSize/.09);
  c+=vec3(1.,.36,.085)*(.18+.46*dusk)*front*(.25+.43*run+.38*beat);
  float level=order+.023*slot*slot;
  float cloud=sat(.43+a.y+f.g+.72*w.r);
  float crest=sin(3.141593*(level+.121*f.z+.047*w.w));
  float band=bell(crest*3.1)+.42*glint(crest,.061,.35*fwidth(crest));
  float wash=smoothstep(.06,.68,cloud)*cover*smoothstep(-.7,.08,level);
  c+=vec3(.83,.175,.044)*band*wash*(.109+.62*beat)*rest;
  c+=vec3(.64,.124,.062)*wash*heat*(.17+.21*run);
  float flanks=bell((abs(p.x)-.194+.071*a.z)*12.);
  vec3 aura=vec3(.53,.19,.08)*(.3+heat)+vec3(.47,.37,.34)*pow(dusk,3.);
  c+=aura*flanks*rest*wash*(.26+.3*beat);
  c+=fires*(.75+.41*dusk+.25*heat);
  return c*tier*(.21+.79*smoothstep(0.,.112,uv.y))*(.06+.94*smoothstep(.0,.4,t));
}
`}function T(o){const i=o?8:4,e=o?.0695:.085,c=[];let t=7181;const a=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;for(let n=0;n<=i;n++){const d=[],f=n/i;for(let l=-4;l<=4;l++){const r=.745*Math.exp(.72*f-.00207*l*l),m=e*l*r,g=1.64-r;if(Math.abs(m)>.235)continue;const b=1.04+.46*a()+.28*f,p=.2+(.39+a()*.39)*Math.min(1,(m+.235)*4.5);d.push({row:n,col:l,x:m,y:g,when:0,speed:b,slope:p,bend:(a()-.5)*.19,size:.71+.23*a()+.32*f,salt:a()})}const s=d.map((l,r)=>r);for(let l=s.length-1;l>0;l--){const r=Math.floor(a()*(l+1));[s[l],s[r]]=[s[r],s[l]]}for(let l=0;l<d.length;l++){const r=d[l],m=(s[l]+.15+.7*a())/d.length,g=.45+(1.04-r.y)/r.speed+.069;if(r.when=Math.max(g,.656+.63*f+(.93-.26*f)*m+.087*a()),n===0&&r.col===2)Object.assign(r,{speed:.78,slope:1.12,bend:-.04,when:.442,size:1.29});else if(n===i){const b=o?[1.529,1.838,2.02,1.674,1.291]:[1.697,2.02,1.378];r.when=b[l],r.speed=1.12+a()*.24}c.push(r)}}return c}const le=`
uniform float uAge,uAspect,uSeed,uTier,uHandoff;
${$}
attribute vec4 fall;
attribute vec4 track;
varying vec4 local;
varying vec4 energy;
// Distance still to travel. Constant-speed entry joins a constant
// deceleration segment with a continuous velocity, reaching zero on time.
float remaining(float s){
  float brake=.149;
  float v=clamp(s,0.,brake);
  return max(s-brake,0.)+.5*v*v/brake;
}
void main(){
  float t=uAge*(uTier<2.5?1.62:1.);
  float left=fall.z-t;
  float duration=.176+.045*track.w;
  float head=fall.w*remaining(left);
  float reach=fall.w*remaining(left+duration)-head;
  float size=track.z;
  float fade=1.-smoothstep(-.02,.062,-left);
  if(left < -duration || head+fall.y>1.072){
    gl_Position=vec4(2.,2.,0.,1.);
    local=vec4(0.);
    energy=vec4(0.);
    return;
  }
  // Each cross section of the trail lies on the same trajectory as its
  // head at an earlier instant, including the braking portion.
  float along=position.y<0.?position.y*.031*size:position.y*(reach+.019*size);
  float d=head+along;
  float slope=track.x*(.935+.13*uSeed);
  vec2 p=fall.xy+vec2(-d*(slope+d*track.y),d);
  float offset=position.x*.023*size;
  p.x+=offset*sqrt(1.+slope*slope);
  vec2 clip=vec2(2.*p.x/.47,2.*p.y-1.);
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(clip,centre.z/max(.001,centre.w),1.);
  float alpha=uHandoff*smoothstep(.0,.21,uReveal)*enteredPlane(clip);
  local=vec4(offset/size,along/size,reach/size,track.w);
  energy=vec4(alpha,fade,1.-smoothstep(.0,duration,-left),size);
}
`,se=`
uniform sampler2D uNoise;
uniform float uAge;
varying vec4 local;
varying vec4 energy;
float bell(float d){return exp2(-d*d);}
float stroke(float x,float w,float aa){
  float h=inversesqrt(w*w+aa*aa);
  return w*h*bell(x*h);
}
void main(){
  float x=local.x,y=local.y;
  float z=clamp(y/max(.004,local.z),0.,1.);
  float aa=.43*fwidth(x);
  vec2 tc=vec2(86.*y-16.*uAge,local.w*137.+x*116.);
  vec4 noise=texture2D(uNoise,tc/256.)-.5;
  float filament=x+z*(.0013*noise.x+.0007*sin(tc.x*.81));
  float hot=stroke(filament,.00117,aa);
  float flame=stroke(filament,.0035+.0014*noise.a,aa);
  float tail=smoothstep(-.006,.009,y)*(1.-smoothstep(.11,1.,z))*energy.z;
  float head=energy.y;
  float tip=bell(y*159.)*stroke(x,.0026,aa);
  float nimbus=bell(y*64.)*bell(x*87.);
  float light=bell(x*175.)*bell(y*107.);
  vec3 c=vec3(1.,.076,.018)*(.67*bell(x*96.)+flame*.77)*(.83+.63*noise.y)*tail;
  c+=vec3(1.,.346,.057)*(flame*.74+hot*.89)*tail*(1.-z);
  c+=vec3(1.,.89,.58)*hot*tail*1.34*bell(z*3.3);
  c+=head*(vec3(1.,.305,.063)*(.76*nimbus+.85*light)+
     vec3(1.,.949,.794)*(3.2*tip+hot*bell(y*64.)*.76));
  float scale=energy.w*energy.x*(.51+.49*smoothstep(0.,.105,local.z));
  gl_FragColor=vec4(c*scale,1.);
}
`;function ie(o,i=T,e=4){const c=e*2+1,t=new N,a=[],n=[],d=16;for(let v=-1;v<=d;v++){const x=v<0?-1:v/d;a.push(-1,x,0,1,x,0);const h=(v+1)*2;v<d&&n.push(h,h+1,h+2,h+2,h+1,h+3)}t.setAttribute("position",new C(a,3)),t.setIndex(n);const f=o.root.material.uniforms,s=new Float32Array(c*9);f.uLand={value:s};const l=i(!0),r=i(!1),m=new k(new Float32Array(4*l.length),4),g=new k(new Float32Array(4*l.length),4);t.setAttribute("fall",m),t.setAttribute("track",g);const b=new G({name:"Comet ribbons",uniforms:f,vertexShader:le,fragmentShader:se,blending:R,transparent:!0,side:M,depthTest:!0,depthWrite:!1,toneMapped:!1});b.forceSinglePass=!0;const p=new L(t,b);p.frustumCulled=!1,p.position.z=.008,p.renderOrder=-1,p.visible=!1,o.root.add(p);let w;return{begin(v){p.visible=!0;const x=v?l:r;x!==w&&(w=x,s.fill(10),x.forEach((h,y)=>{m.setXYZW(y,h.x,h.y,h.when,h.speed),g.setXYZW(y,h.slope,h.bend,h.size,h.salt),s[c*h.row+h.col+e]=h.when}),m.needsUpdate=g.needsUpdate=!0,t.instanceCount=x.length)},update(){const v=f.uAge.value*(f.uTier.value<2.5?1.62:1);p.visible=o.root.visible&&v<2.33},clear(){p.visible=!1},dispose(){o.root.remove(p),t.dispose(),b.dispose()}}}const S=.06818,B=.0816,re=oe(5,`mix(${B},${S},hi)`);function ce(o){const i=T(o),e=o?S:B,c=o?8:4;for(const t of i)t.x=e*t.col*(1.64-t.y);for(let t=0;t<=c;t++){const a=i.filter(s=>s.row===t),d=a[a.length-1].col+1,f=.745*Math.exp(.72*t/c-.09*.023*d*d);if(!(e*(d-.48)*f>.235))for(const s of[-1,1]){const l=s>0,r=t/c;i.push({row:t,col:s*d,x:e*s*d*f,y:1.64-f,when:(l?1.08:.91)+r*.84+.052*Math.sin(8*t+s),speed:1.32+.28*r,slope:l?.87:.27,bend:l?-.045:.026,size:.8+.38*r,salt:(t*.313+(l?.65:.29))%1})}}return i}const ne=`
float mhBell(float x){return exp2(-x*x);}
float mhSpot(vec2 xy){return exp2(-dot(xy,xy));}
vec4 mhSample(vec2 p){
  return texture2D(uNoise,p*.022)-.5;
}
vec4 mhCloud(vec2 p,float t){
  mat2 turn=mat2(1.55,-1.41,1.41,1.55);
  vec4 a=mhSample(p+vec2(.032*t,.073*t));
  p=turn*p+1.29*a.ab;
  vec4 b=mhSample(p+vec2(.038*t,-.092*t));
  p=turn*p+1.02*b.zw;
  vec4 c=mhSample(p-.087*t);
  vec4 d=mhSample(turn*p+.83*c.yw+.12*t);
  return a*.565+b*.314+c*.166+d*.083;
}
const vec3 mGold=vec3(1.,.765,.425);
const vec3 mDay=vec3(1.,.982,.89);
const vec3 mMint=vec3(.67,1.,.532);
const vec3 mJade=vec3(.067,.487,.337);


uniform sampler2D uGrove;
vec3 arborLight(vec3 c,vec2 uv,float t,float strike,float seed,float crown,float high,float breath,vec4 mist,vec4 mass){
  float x=uv.x-.5,y=uv.y,ax=abs(x);
  float arch=clamp(uCard.w-.799,-.042,.036);
  float top=smoothstep(.51,.78,y);
  float low=1.-smoothstep(.29,.52,y);
  float h=y-low*(strike-.205)-top*arch*(1.-smoothstep(.82,1.,y));
  float flare=.09+.08*mhBell((h-.244)*9.2)+.144*mhBell((h-.73)*8.);
  float breadth=(1.-smoothstep(.038,.331,ax))*smoothstep(.171,.249,h)*(1.-smoothstep(.75,.875,h));
  vec2 st=vec2(.5+x*(.974-flare*breadth-.009*crown),h);
  vec3 map=texture2D(uGrove,st).rgb;
  vec2 nearLight=texture2D(uGrove,st,2.15).rg;
  vec2 farLight=texture2D(uGrove,st,4.53).rg;
  float trunk=smoothstep(.189,.285,h)*(1.-smoothstep(.74,.84,h));
  float foot=1.-smoothstep(.21,.28,h);
  float branch=smoothstep(.727,.879,h);
  float dist=length(vec2(.5*x,h-.201));
  float run=1.19+1.96*max(h-.201,.0);
  float distanceTime=run+max(0.,ax-.076)*1.91;
  float arrive=1.+3.6*map.b;
  float age=mix(max(arrive,distanceTime-.12),run,.82*trunk);
  age=mix(age,1.21+4.8*dist+.072*mist.x,foot);
  float mid=step(2.5,uTier);
  float size=.37+.31*mid+.32*high;
  float grade=1.-(1.-high)*smoothstep(.059+.083*mid,.227+.15*mid,ax);
  float limit=3.04+.53*mid+2.43*high;
  float dt=min(t,limit)-age;
  float on=smoothstep(-.069,.153,dt)*grade*smoothstep(1.057,1.213,t);
  float veil=mhBell((h-.213)*15.4);
  float tips=(.16+.84*(1.-smoothstep(.038,.212,dist)));
  float buried=foot*(1.-tips);
  float surge=mhBell((dt-.097)*5.1);
  float mistOn=smoothstep(-.18,.31,min(t,limit)-mix(distanceTime,1.26+5.12*dist,foot))*smoothstep(1.057,1.321,t);
  // Successive lines of gold run uphill. No geometry wobbles in the wind.
  float heart=.48+.26*sin(8.2*h-1.24*t+seed*.4)+.19*sin(21.*h-1.73*t+seed);
  float sweep=mhBell((t-1.47-2.3*max(.0,h-.19)-2.38*ax)*3.36);
  float textureLight=clamp(.52+.97*mist.r+.93*mass.a,.05,.99);
  float wood=map.r*on*(1.-.56*buried);
  float shade=smoothstep(.074,.71,map.r);
  float etch=.53+.36*sin(h*12.+seed)+.24*mass.x;
  float current=mhBell((h-t*.163+.093*mist.x-.29+.035*sin(seed))*9.26);
  float spiral=.52+.36*sin(64.*x-13.*h+1.76*mass.z+.66*sin(t*1.31+seed))+.14*mass.y;
  float fibre=.245+1.28*map.r*map.r+.39*textureLight+.16*etch;
  float gleam=(.48+.27*heart+.36*sweep+.39*surge+.21*spiral+.174*current);
  vec3 ochre=vec3(.61,.271,.048);
  vec3 honey=vec3(1.,.764,.315);
  vec3 white=vec3(1.,.984,.841);
  vec3 rim=mix(ochre,honey,shade);
  vec3 fine=mix(rim,white,.87*smoothstep(.49,1.,map.r)*(.44+.56*gleam));
  // Only the outer crown carries leaf sprays. Their density, distance from
  // the fork and light through the near cloud shelf control their emergence.
  vec4 billow=mhSample(vec2(7.16*x+seed+mass.r,12.*h+mist.z));
  float twigTime=2.64+(.98+.99*high)*ax+(1.41+.56*high)*abs(h-.84);
  float bud=max(age+.151,twigTime)+.16*billow.g;
  float swell=smoothstep(-.037,.502,min(t,limit)-bud)*grade;
  float flush=mhBell((t-bud-.345)*3.69);
  float wave=.5+.5*sin(1.24*t-4.33*age-7.2*ax+.4*seed);
  float sap=wave*wave*wave;
  float touch=clamp(.52+mist.b*1.18+.96*mass.g+1.66*billow.g,.0,1.);
  float tip=map.g*swell;
  float speck=smoothstep(.52,.99,map.g);
  float glint=clamp(.54+.32*heart+.39*mist.a,.0,1.);
  float volume=sat(.094+.24*speck+.46*touch+.64*billow.x+.15*nearLight.y+.15*mist.y);
  vec3 leaf=mix(vec3(.043,.463,.178),vec3(1.,.787,.261),smoothstep(.23,.73,volume));
  leaf=mix(leaf,white,.76*speck*glint);
  float leaves=tip*(.31+.48*touch+.776*speck)*mid*(.74+.26*high);
  float aura=grade*mistOn*size;
  vec2 field=nearLight*.72+farLight*.47;
  float heartGlow=field.x*(.136+.16*heart+.164*sweep);
  float budGlow=field.y*smoothstep(2.89+.88*ax,3.96+.88*ax,t)*(.048+.16*high)*mid;
  float glow=mhBell((h-.823)*6.4);
  float drape=mhBell((x+.08*sin(h*5.19+seed))*(4.75-1.9*trunk));
  float bend=h+.034*sin(x*9.8+seed)+.048*mass.g;
  float canopyShade=smoothstep(.67,.96,h);
  vec3 deep=mix(vec3(.028,.217,.205),vec3(.226,.295,.121),glow);
  c+=deep*mistOn*grade*(.21+.59*textureLight+.26*heart)*drape;
  c+=mMint*foot*mhBell((h-.212)*24.)*mistOn*(.023+.077*drape)*size;
  float offfork=x+.039*sin(h*10.+.512);
  float halo=mhBell(offfork*7.9)*(.063+.09*textureLight+.124*sweep);
  c+=mGold*halo*mistOn*trunk*size;
  c*=1.-.791*sat(wood*1.53+leaves*.876)*(1.-.42*foot);
  c+=fine*wood*fibre*gleam*(.53+.47*size)*(1.-.286*foot);
  vec3 rootHue=mix(mMint,mGold,1.-smoothstep(.0,.124,dist));
  c+=rootHue*(.196+.32*surge+.161*heart)*wood*foot*(.58+.42*size);
  c+=rootHue*aura*veil*(.072+.081*heart)*tips;
  c+=mDay*wood*trunk*(.124+.214*heart)*spiral*spiral;
  c+=leaf*leaves*(.786+.271*glint+.49*flush+.176*sap);
  c+=white*wood*branch*(.067+.11*sap);
  c+=mMint*leaves*flush*(.12+.21*speck);
  c+=aura*(honey*heartGlow*(1.-.58*foot)+mix(mJade,honey,volume)*budGlow);
  c+=aura*vec3(.94,.54,.123)*farLight.x*(.135+.278*sweep);
  // Transmitted light from the crown, scattered in the humid air below it.
  float cone=(1.-smoothstep(.767,.934,h))*smoothstep(.178,.78,bend);
  float slope=(x-.08)/(1.47-.74*h);
  vec4 ray=mhSample(vec2(16.*slope+seed,.34*h+.047*t));
  vec4 fineRay=mhSample(vec2(86.*slope+seed,.36*h+.12*t));
  float shaft=clamp(.37+1.43*ray.x+.39*ray.z+.62*fineRay.y,.0,1.);
  c+=vec3(.91,.784,.382)*grade*cone*crown*shaft*shaft*(.177+.193*breath)*(.34+.66*textureLight)*(1.-.85*wood);
  c+=vec3(.997,.733,.315)*grade*glow*crown*drape*(.025+.13*heart)*(.41+.59*touch);
  c+=vec3(.46,.79,.461)*crown*canopyShade*grade*farLight.y*(.064+.19*touch);
  c+=mDay*smoothstep(2.14,2.85,t)*mhSpot(vec2(x*8.,(h-.812)*16.))*(.052+.092*heart);
  return c;
}

vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float t=uAge*mix(1.93,1.,mid);
  float seed=uSeed*16.83;
  float phase=sin(t*.93+seed*.38)+.46*sin(t*1.51+uSeed);
  float breath=.5+.32*phase;
  float wake=smoothstep(.05,.91,t);
  float dawn=smoothstep(1.64,3.13,t)*high;
  float full=.42+.32*mid+.26*high;
  float sweep=mhBell((t-.84)*3.16);
  float answer=high*mhBell((t-2.7)*2.37);
  float lift=high*(.52*dawn+.48*answer);
  float open=.08+.446*wake+.138*breath+.249*sweep+.14*answer;
  float x=(uv.x-.5)*uAspect,y=uv.y;
  float ax=abs(x);
  float hand=x>0.?1.:-1.;
  float side=2.*ax/uAspect;
  float zenith=clamp(uCard.w+.096,.869,.922);
  float strike=clamp(uCard.y-.056,.167,.225);
  float below=zenith-y;
  float distanceToGround=y-strike;
  float reach=smoothstep(.0,.359,t-.097-.844*max(.0,below));
  float arrival=t-1.057;
  float response=arrival-1.01*side;
  float surge=mhBell((response-.21)*4.13);
  float flourish=smoothstep(-.08,.54,response);
  float power=full*(.18+.82*wake);
  float mirror=(uSeed-.5)*.026;
  // High cloud deck. The back rim is lit through the aperture and the
  // nearer shelf occludes its sides. The distant folds scarcely drift.
  vec2 coord=vec2(x,y);
  vec2 sky=coord*vec2(4.5,5.2)+seed+vec2(.021*t,.0);
  vec4 mass=mhCloud(sky,.52*t);
  vec3 c=vec3(.003,.017,.022)+vec3(.012,.095,.09)*(.58+mass.g+.51*mass.r);
  float upper=smoothstep(.38,.97,y);
  float lower=1.-smoothstep(.13,.53,y);
  float release=1.-smoothstep(2.8,4.62,t);
  vec4 mist=mhCloud(vec2(x*8.+.39*mass.w,y*6.34+.58*mass.r)+seed,t*.41);
  float haze=clamp(.61+1.07*mass.r+.83*mist.g,.0,1.);
  c+=vec3(.037,.161,.093)*haze*(.23+.81*upper+.64*lower);
  c+=vec3(.018,.163,.104)*(.32+.68*haze)*(.12+.33*dawn)*(.56+.44*breath);
  vec2 aperture=vec2(x,y-zenith);
  float eye=mhSpot(aperture*vec2(7.,13.));
  float occlusion=1.;
  if(y>.52){
    float h=y-zenith-.009+.005*side-.027*sin(15.*x+seed)*smoothstep(.0,.123,ax)-.019*lift;
    h+=.022*sin(7.*x+seed*.5);
    vec2 q=vec2(x*8.71,h*14.5)+vec2(seed,8.);
    q.x-=hand*(.55*wake+.27*dawn)*smoothstep(.0,.084,ax);
    vec4 bank=mhCloud(q+.51*mist.zw,.58*t);
    vec4 wisp=mhCloud(q*3.71+1.58*bank.xz+.46*mist.wz,.68*t);
    float edge=h+.174*bank.x+.073*wisp.g+.05*mist.r;
    float ridge=mhBell((edge-.011)*36.);
    float face=smoothstep(-.027,.043,edge);
    float veil=clamp(.52+bank.z+1.35*wisp.r,.0,1.);
    float throat=.008+.032*open*full+.018*dawn;
    float shade=smoothstep(.0,.065,ax-throat+.081*bank.y);
    float hole=1.-shade;
    float cut=mhBell((ax-throat+.075*bank.y)*28.);
    float halo=eye*(.42+1.62*veil)*(.24+.76*ridge);
    float swell=lift*(.4+.6*breath);
    float back=mhBell((edge+.03+.027*mist.g)*28.);
    float bright=clamp(.42+2.4*wisp.g+.9*bank.x,.0,1.);
    float through=1.-smoothstep(.004,.263,ax);
    vec3 clouds=vec3(.006,.017,.034)+vec3(.074,.14,.141)*haze*(.58+1.32*bank.y+1.15*wisp.w);
    vec3 glow=mix(vec3(.092,.177,.253)+swell*mJade,mGold,through);
    clouds+=glow*power*ridge*(.15+.95*bright)*(.56+.61*cut);
    clouds+=glow*power*(.8*back+.46*mhBell(edge*98.))*(.32+bright);
    float front=face*(.985-.67*hole);
    c+=glow*back*(.243+.83*bright)*(.16+.65*power)*(.43+.6*through);
    c=mix(c,clouds,front);
    c+=mGold*(halo*.24+eye*.16)*open*full*(1.-.73*shade);
    c+=mDay*ridge*cut*power*(.087+.42*bright);
    c+=mGold*eye*power*(.12+.3*open)*hole;
    c+=mMint*lift*(.25+.76*bright)*back*ridge*(.19+.42*shade);
    occlusion=1.-face*shade*.973;
  }
  // The distance travelled by the front sets the lit portion of the
  // column. Its width grows with distance and fluctuates across rays.
  float crown=(.31+.69*mid)*smoothstep(2.2,3.64,t);
  float risen=(.57+.43*mid)*smoothstep(1.25,2.98,t);
  c*=1.-crown*(.108+.527*smoothstep(.69,.88,y));
  float depth=.5*(below+sqrt(below*below+.007));
  float origin=x-mirror*(y-strike);
  float mag=.124+.334*depth;
  float ray=origin/mag;
  float widening=.28+.48*open+.105*dawn+.125*answer;
  float radiance=full*reach*(.695+.18*breath+.42*sweep+.23*answer+.07*release);
  vec4 fluting=mhSample(vec2(12.*ray+seed+.18*phase,1.04*y+.142*t));
  vec4 lines=mhSample(vec2(47.*ray+.6*fluting.x+seed,2.4*y+.37*t));
  float flake=sat(.43+1.23*fluting.x+.82*lines.g);
  float taper=smoothstep(-.022,.004,distanceToGround);
  float section=occlusion*taper*radiance;
  float transfer=smoothstep(1.15,2.34,t-.49*smoothstep(.21,.85,y));
  section*=1.-transfer;
  float column=ray/widening;
  float outer=mhBell(1.56*column);
  float stream=mhBell(7.21*column);
  float core=mhBell(29.*column);
  float path=mhBell(2.65*column)*(.23+1.29*flake);
  float cloudShade=clamp(.89+.6*mist.z+.42*mass.g,.34,1.13);
  c+=mGold*section*outer*(.074+.17*haze)*cloudShade;
  c+=mix(mGold,mDay,.43*flake)*section*(path*(.092+.84*flake*flake)+.42*stream);
  c+=vec3(1.,1.,1.04)*section*cloudShade*core*(1.55+.42*flake);
  // The rising green response travels beyond the card silhouette and
  // reaches the high cloud deck only on the second beat.
  if(y>.064 && y<zenith+.03 && mid>.0 && t>1.0){
    float bend=(y-strike)/.76;
    float billow=.022*sin(8.*bend+seed+hand*2.)*sin(3.14*bend);
    float root=.5*min(.53,uAspect);
    float bank=clamp(bend,.0,1.);
    float centre=root*(.237+.764*sin(bank*2.54+.235)+.273*bank)+billow;
    float edge=ax-centre;
    float dt=t-(1.42+1.26*bank+.14*hand*sin(seed));
    float gust=mhBell((dt-.052)*3.65)*smoothstep(1.,1.32,t);
    float stage=smoothstep(-.27,.22,dt);
    float responsePower=(1.-.65*risen)*high*(.42*gust+stage*(.076+.094*breath+.037*release));
    responsePower+=mid*(.097*stage+.255*gust)*mhBell(bank*3.34);
    vec2 warp=vec2(edge*14.,bank*2.65-.221*t)+seed+hand;
    vec4 rootNoise=mhCloud(warp+mass.ba*.74,.5*t);
    vec4 fibre=mhSample(vec2(edge*69.+5.91*rootNoise.x,bank*3.87-.453*t));
    float d=edge+.151*rootNoise.x+.07*mist.x+.018*fibre.y;
    float tissue=mhBell(d*17.)*max(.0,.46+1.13*rootNoise.b+.93*fibre.z);
    float rib=mhBell(d*105.)*max(.0,.52+fibre.w+rootNoise.r);
    c+=responsePower*(mJade*(2.23*tissue+.17*mhBell(d*9.))+mMint*(1.52*rib*tissue+tissue*tissue*.62))*smoothstep(.07,.25,y)*(1.-smoothstep(zenith-.07,zenith+.03,y));
  }
  // A shallow arc stretching past both sides of the viewport. The actual
  // lens is wider than the visible chord. Veins belong to the surface.
  if(y<.50){
    radiance*=1.-.91*risen;
    float base=strike-.58*x*x;
    float angle=y-base;
    vec4 edgeAir=mhCloud(vec2(x*9.,angle*32.)+seed,.34*t);
    float limb=angle+.015*edgeAir.g+.008*mist.y;
    float floorMask=1.-smoothstep(-.006,.004,limb);
    float local=arrival-2.2*ax;
    float blast=mhBell((local-.108)*3.8);
    float life=(1.-.46*risen)*full*(.078+.41*flourish+.42*surge+.27*blast+.134*breath*flourish);
    float rim=mhBell(limb*177.);
    float bank=mhBell(limb*24.);
    float cloud=mhBell((limb-.017+.041*edgeAir.x)*26.);
    c+=mJade*life*(.39*bank+cloud*(.68+1.32*edgeAir.z+.61*mist.b));
    c+=mGold*radiance*mhSpot(vec2(x*9.4,limb*14.3))*(.44+.45*blast);
    if(floorMask>.0){
      float fore=max(.0,-angle);
      float radius=sqrt(.006+fore);
      vec2 p=vec2(x/(.219+radius),radius);
      vec4 broad=mhCloud(p*vec2(3.7,8.15)+seed,t*.12);
      vec2 strata=p*vec2(8.,13.)+1.55*broad.rg;
      vec4 relief=mhCloud(strata+seed,t*.21);
      vec4 fine=mhCloud(strata*3.84+1.31*relief.xy+.96*broad.zw,t*.27);
      float ground=.53*broad.y+.265*relief.w+.157*fine.x;
      float cleft=ground+.12*sin(15.*p.x+5.*p.y+seed);
      float branch=mhBell(cleft*54.);
      float veins=mhBell((relief.x+.124*fine.x-.043)*41.);
      float system=mhBell(cleft*12.);
      float dist=length(vec2(x,fore*1.42));
      float pathAge=t-1.039-4.09*dist+.19*ground;
      float arrive=smoothstep(-.074,.31,pathAge);
      float beat=mhBell((pathAge-.03)*4.);
      float pulse=.5+.38*sin(t*1.54-26.*dist+seed*.19);
      float area=.084+.077*mid+.261*high;
      float region=1.-smoothstep(area*.54,area,dist);
      float fed=(1.-.46*risen)*(.641*arrive+.66*beat+.238*pulse*arrive)*region*full;
      vec3 surface=vec3(.002,.033,.026)+vec3(.032,.139,.078)*sat(.51+1.13*broad.x+1.34*relief.w+.72*fine.r);
      surface+=mJade*fed*(.201+ground+.31*fine.y+.149*veins);
      surface+=mix(mMint,mDay,.23*pulse)*fed*(.151*system+.32*branch+.74*veins*system);
      surface+=mGold*fed*(.23+.64*pulse)*branch*(.19+veins);
      surface+=mGold*radiance*mhSpot(vec2(x*15.,fore*23.))*(.48+.42*blast);
      c=mix(c,surface,floorMask);
    }
    c+=mix(mGold,mMint,flourish)*life*(.81*rim+.147*bank);
    c+=mDay*reach*mhSpot(vec2(x*22.,limb*49.))*(.19+1.06*blast+.31*high)*(1.-.93*risen);
  }
  if(t>1.057){
    vec3 grown=arborLight(c,uv,t,strike,seed,crown,high,breath,mist,mass);
    c=mix(c,grown,.59+.41*mid);
  }
  return c*(.31+.69*smoothstep(.0,.131,y));
}
`,fe=`
float soft(float x){return exp2(-x*x);}
float stroke(float x,float w){
  float a=.48*fwidth(x);
  float h=inversesqrt(w*w+a*a);
  return w*h*soft(x*h);
}
vec4 mist(vec2 p){return texture2D(uNoise,p*.028)-.5;}
vec4 ink(vec2 p,float t){
  mat2 m=mat2(1.53,-1.32,1.32,1.53);
  vec4 a=mist(p+vec2(.062,-.078)*t);
  vec4 b=mist(m*p+.73*a.wy-.115*t);
  vec4 c=mist(m*m*p+.91*b.xy+.131*t);
  return a*.66+b*.31+c*.157;
}
vec2 curl(vec2 p,vec2 origin,float force,float width){
  vec2 d=p-origin;
  float a=force*exp2(-dot(d,d)*width);
  return origin+mat2(cos(a),sin(a),-sin(a),cos(a))*d;
}
float stars(vec2 p,float t){
  vec2 id=floor(p),f=fract(p);
  float n=hash21(id+vec2(9.2,7.1));
  vec2 pos=vec2(hash21(id+78.1),hash21(id+38.4))*.72+.14;
  float r=length(f-pos);
  float w=.014+.028*pow(n,9.);
  float aa=fwidth(p.x)*.42;
  float d=w*w+aa*aa;
  return smoothstep(.69,.99,n)*(.76+.24*sin(1.35*t+43.*n))*(exp2(-r*r/d)*w*w/d+.094*soft(r*8.));
}
// A rigid iris on a sphere. Only rotate the local frame when the gaze
// moves. Pigment follows the iris, reflections stay on the cornea.
vec3 iris(vec2 g,float angle,float aperture,float alight,float seed,float time){
  float radius=.173;
  float z=sqrt(max(.000001,radius*radius-dot(g,g)));
  vec2 p=vec2(g.x*cos(angle)-z*sin(angle),g.y+.003);
  float r=max(.0001,length(p));
  vec2 n=p/r;
  vec2 tangent=vec2(-n.y,n.x);
  vec2 radial=n+tangent*(.89*r+.025*sin(13.*n.x));
  vec4 v=mist(radial*2.47+seed+6.6*r);
  vec4 h=mist(radial*7.85+seed+9.2*r+.29*v.xy);
  vec4 d=mist(radial*14.4+seed+19.*r+.22*h.rg);
  // Break radial fibres into overlapping bundles. In pupil coordinates
  // the small scallops stay attached to the contracting inner rim.
  vec4 tuft=mist(n*4.19+seed+.41*v.xy);
  float pupil=.031-.006*aperture+.0019*tuft.w+.00077*h.x;
  float radialDistance=(r-pupil)/(.077-pupil);
  vec4 interlace=mist(radial*5.12+vec2(radialDistance*4.3,seed)+v.yx);
  float tuftStart=.09+.42*tuft.x+.23*h.y;
  float tuftEnd=.78+.38*tuft.z+.26*v.r;
  float through=smoothstep(tuftStart-.13,tuftStart+.13,radialDistance)
               *(1.-smoothstep(tuftEnd-.15,tuftEnd+.12,radialDistance));
  float breaks=smoothstep(-.18,.19,interlace.g+.39*tuft.z);
  float bundle=through*(.31+.69*breaks);
  float band=smoothstep(pupil-.001,pupil+.002,r)*(1.-smoothstep(.063,.081,r));
  float light=sat(.46-.51*n.y+.21*n.x+.35*v.r);
  float fibre=sat(.46+.95*v.b+.79*h.g+.47*d.x)*(.57+.64*bundle);
  float dust=sat(.46+v.x+h.b+d.g);
  float spoke=sat(.44+.83*h.w+.85*d.r)*(.58+.56*bundle);
  float rays=soft((r-.042-v.z*.013)*52.);
  float fringe=stroke(r-pupil-.011-.013*v.b-.004*h.g,.00124);
  float inner=stroke(r-pupil,.00114+.0012*tuft.z)*(.52+.61*breaks);
  float edge=stroke(r-.074,.00131);
  vec3 indigo=vec3(.084,.072,.357);
  vec3 sea=vec3(.011,.232,.535);
  vec3 ice=vec3(.12,.777,1.);
  vec3 c=mix(indigo,sea,dust)*(.171+.81*fibre)*(.72+.41*rays);
  c+=mix(sea,ice,spoke)*(.13+.74*light)*fibre*rays;
  c+=ice*(fringe*.35+spoke*spoke*.46)*light*dust;
  c+=vec3(.26,.58,1.)*soft((r-pupil-.004)*159.)*(.22+spoke*.62);
  float fringe2=stroke(radialDistance-.38-.36*tuft.y-.22*h.a,.049);
  c+=mix(sea,ice,light)*fringe2*bundle*(.12+.53*dust);
  c=c*band*(.47+.74*light)+ice*edge*(.037+.18*light);
  c+=vec3(.56,.86,1.)*inner*(.17+.58*light);
  // Broken silver reflection of the sky at the top of the lens.
  // A separate sheen in corneal coordinates. The cloud reflection
  // stays high on the globe even while the iris turns underneath it.
  vec2 spec=g+vec2(.031+.0016*sin(time*.39+seed),-.021);
  vec4 reflection=mist(vec2(g.x*6.2+seed+.069*time,g.y*16.4-.048*time));
  float film=soft((spec.y+.42*spec.x+4.7*spec.x*spec.x+.009*reflection.r)*88.)
             *soft(spec.x*23.);
  c+=vec3(.18,.46,.84)*film*(.14+.23*reflection.g)*alight;
  float arc=spec.y+.006*sin(73.*spec.x);
  float gleam=soft(arc*183.)*soft(spec.x*39.);
  float glint=soft(length(spec)*327.);
  c+=vec3(.71,.896,1.)*(glint*1.08+gleam*.29)*(.49+.51*alight);
  return c*(1.-smoothstep(.108,.144,abs(g.x)));
}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*(1.57-.57*mid), seed=5.9*uSeed;
  vec2 p=vec2((uv.x-.5)*mix(.48,uAspect,.67),uv.y-.52);
  float travel=smoothstep(.09,1.81,t);
  float lift=smoothstep(.63,1.96,t);
  float throb=sin(t*.89+.27*sin(t*1.33));
  float clock=max(0.,t-2.3);
  float shift=.5+.5*sin(.76*clock-1.57+.48*sin(.55*clock));
  // A first deliberate turn toward the viewer. Holds between rare glances.
  float phase=mod(clock,11.8);
  float aim=smoothstep(1.92,2.58,t);
  // Complete the glance behind the cloud, then look back after a hold.
  float aside=smoothstep(5.80,6.29,phase)-smoothstep(8.47,9.21,phase);
  float direction=mix(-1.,1.,step(.5,uSeed));
  float angle=direction*(.228*(1.-aim)-.135*aside);
  float wake=soft((t-1.92)*2.7);
  float power=.52+.31*mid+.17*hi;
  float cover=smoothstep(4.60,5.81,phase)-smoothstep(6.38,7.48,phase);
  float breath=lift*(1.-.71*cover);
  float centre=clamp(uCard.w+.084,.860,.886);
  vec2 g=vec2((uv.x-.5)*uAspect,uv.y-centre);
  float glance=sin(.85*clock+.55*sin(.74*clock));
  vec2 q=curl(p,vec2(.035,-.034),1.24+.19*throb,14.);
  q=curl(q,vec2(-.11+.043*glance,-.39),-1.08+.28*throb,34.);
  vec4 cloud=ink(q*3.81+seed,t*.54);
  vec4 vapour=ink(q*8.79+.96*cloud.wy+seed,t*.76);
  vec4 dust=ink(q*21.+1.26*vapour.zx+1.08*cloud.xz,t);
  float wisp=sat(.55+cloud.x+vapour.g+1.14*dust.z);
  float bank=sat(.46+1.34*cloud.z+.87*vapour.a+.38*dust.g);
  vec3 deep=vec3(.008,.031,.139);
  vec3 marine=vec3(.018,.192,.528);
  vec3 cyan=vec3(.075,.658,.93);
  vec3 frost=vec3(.504,.885,1.);
  vec3 violet=vec3(.216,.116,.528);

  // A glancing beam sweeps through both banks of fog. The stars stay fixed.
  float line=p.y+.72*p.x+.064*cloud.z;
  float light=soft((line-mix(-.72,.54,travel))*6.1)*(1.-lift);
  float scan=soft((line-.41*cos(.81*clock+seed))*5.1);
  float beam=light*1.13+lift*(.18+.42*scan+.17*wake);
  float rayA=q.y-.156*sin(5.22*q.x-.63*t+seed)-.089*cloud.g-.045*vapour.r;
  float fold=q.x+.31*q.y+.127*sin(8.1*q.y+.39*t+seed)+.089*cloud.b+.037*vapour.r;
  float seam=fold+.017*dust.a+.021*vapour.b;
  float back=soft(rayA*6.8);
  float fog=soft(fold*12.2);
  float knife=stroke(seam,.0036)+.54*stroke(seam+.018+.012*dust.x,.00183);
  float tint=sat(.48+.38*sin(q.y*7.1+.84*t)+vapour.a);
  vec3 c=vec3(.001,.003,.014)+deep*(.33+bank)*(.24+.73*beam);
  c+=mix(violet,marine,tint)*(.11+bank)*(.28+wisp)*(.11+beam)*(.17+back+.39*fog);
  c+=marine*soft((fold+.055*cloud.g)*17.)*(.15+beam)*wisp;
  c+=mix(marine,cyan,tint)*fog*(.07+.66*beam)*(.24+.74*wisp);
  c+=mix(cyan,frost,tint)*knife*(.14+beam)*wisp;
  c+=violet*stroke(rayA+.021*dust.a,.009)*(.38+beam)*back;
  // The lower cloud bank occludes a slowly turning reach of the same night.
  float low=p.y+.374+.066*sin(p.x*9.+.35*t+seed)+.068*cloud.y+.022*vapour.z;
  float strand=low+.013*dust.x+.024*vapour.r;
  float trough=soft(low*14.);
  float curlLight=stroke(strand,.0022)+.49*stroke(strand+.012+.01*dust.w,.00145);
  float foam=soft((strand+.023*cloud.y)*32.)*sat(.44+vapour.b+1.34*dust.y);
  float glow=(.13+.39*lift+.23*throb*throb+.59*light+.36*scan*lift);
  c=mix(c,c*.19,smoothstep(.0,.057,-low)*trough);
  c+=mix(violet,marine,tint)*(trough*.63+foam*.41)*glow*(.21+bank);
  c+=cyan*(curlLight*.52+foam*.74)*wisp*glow;
  float points=stars(p*33.+seed,t)+.45*stars(p*59.-seed,t);
  if(hi>.5){
    // A second, submerged edge comes into focus only under grazing light.
    float reveal=soft((line+.36-.16*glance)*5.)*(.21+.82*breath)+light;
    float bright=stroke(strand+.041+.062*cloud.x+.008*dust.z,.00156);
    float haze=soft((low+.035+.02*cloud.x)*18.);
    vec3 midnight=mix(violet,frost,.5+.43*bank);
    c+=midnight*reveal*((bright*.52+foam*.24)*wisp+haze*(.092+.14*bank));
    c+=mix(marine,cyan,tint)*points*haze*reveal;
  }
  c+=mix(cyan,frost,wisp)*points*(.29+beam+.19*lift+.81*trough)*(.37+.8*bank);

  // The night opens in front of the globe. The silhouettes, stray vapour
  // and scattered blue light are separate from the geometry of the iris.
  float across=abs(g.x);
  float shape=exp2(-65.*g.x*g.x);
  float mask=1.-smoothstep(.09,.256,across);
  float aperture=smoothstep(.73,1.81,t)*(.64+.36*hi)*(1.-.68*cover);
  float width=.003+.063*aperture;
  float high=width*shape;
  float lowArc=width*.9*shape;
  float upper=g.y-high;
  float lower=-g.y-lowArc;
  float edge=max(upper,lower);
  vec4 lace=mist(vec2(3.9*g.x+.52*cloud.g,edge*10.3+.51*dust.x)+.072*t);
  float gather=.29+.92*smoothstep(.03,.17,across);
  float fogEdge=edge+(.044*cloud.r+.014*vapour.x+.008*dust.a+.004*lace.g)*gather;
  float part=1.-smoothstep(-.017,.021,fogEdge);
  // The foreground crosses from one side with a soft uneven leading edge.
  // This occludes the eye without squeezing the pupil or changing its UVs.
  float bankEdge=smoothstep(4.89,5.83,phase)-smoothstep(6.31,7.32,phase);
  float pass=bankEdge*1.64-.56+direction*g.x*2.4+.43*cloud.g+.16*vapour.x+.09*lace.b;
  float veil=smoothstep(.11,.73,pass)*mask;
  part*=1.-veil*.965;
  float awake=.21+.66*breath+.28*wake+.12*shift;
  float lightLevel=.26+.53*aperture+.19*aim+.13*shift;
  float pupil=smoothstep(2.21,2.65,t)*.78+.14*aside;
  vec2 sight=g-vec2(sin(angle)*.17,-.003);
  float fromIris=length(sight);
  float beyond=smoothstep(.036,.122,fromIris);
  float starsBehind=points*smoothstep(.063,.097,fromIris);
  // Borrow colour from the original night around the limbus. A softly
  // lit film of mist crosses the rim, leaving the central void untouched.
  float filament=g.y+.012*lace.a+.018*vapour.x+.027*cloud.z;
  vec3 cavern=vec3(.001,.002,.009)+marine*soft(edge*37.)*(.081+.22*bank);
  cavern+=beyond*(c*(.18+.37*wisp)+violet*(.037+.1*bank)*soft(filament*42.));
  cavern+=marine*soft((fromIris-.077)*37.)*(.051+.31*wisp)*lightLevel;

  vec3 globe=iris(g,angle,pupil,lightLevel,seed,t);
  float shadow=smoothstep(-.004,.045,-upper)*.48+.52;
  cavern+=globe*lightLevel*shadow*(.74+.37*hi);
  cavern+=frost*starsBehind*.36;
  float trace=stroke(filament+.026*dust.x,.00255)+.34*soft(filament*54.);
  cavern+=mix(marine,cyan,wisp)*beyond*trace*(.16+.34*bank)*lightLevel;
  c=mix(c,cavern,mask*part*smoothstep(.46,1.31,t));
  vec3 hiddenSky=c;
  float mistLine=fogEdge+.011*lace.w-.009*vapour.z;
  float rim=stroke(mistLine,.0024)+.45*stroke(mistLine-.008-.006*lace.r,.0011);
  float reflected=soft(length(g-vec2(sin(angle)*.16,-.016))*8.4);
  float incoming=mask*awake*(.21+.93*reflected)*(.41+.76*bank);
  float wash=soft((fogEdge-.012)*31.)*smoothstep(-.021,.01,fogEdge);
  float crown=soft((fogEdge-.033-.028*cloud.z)*41.);
  float shade=sat(.51+.68*lace.g+.91*dust.r+.33*wisp);
  c+=incoming*(mix(marine,cyan,shade)*rim*(.12+.67*wisp)+marine*wash*(.51+shade));
  float wick=soft((fogEdge+.013+.011*lace.b)*64.)*(.18+shade);
  float lum=soft((sight.x+.008)*12.)*aperture;
  c+=mix(violet,cyan,bank)*wick*lum*(.22+.27*wisp);
  c+=mix(marine,frost,shade)*rim*lum*(.12+.36*shade);
  c+=mask*crown*mix(violet,marine,shade)*wisp*(.22+.53*awake);
  c+=cyan*soft(mistLine*89.)*mask*(.27*beam+.32*wake)*shade;
  c=mix(c,hiddenSky,veil*.81);
  return c*power*(.37+.63*smoothstep(0.,.132,uv.y))*(.085+.915*smoothstep(0.,.55,t));
}
`,de=`
float bell(float x){return exp2(-x*x);}
float lineAA(float x,float w){
  float a=fwidth(x);
  float h=inversesqrt(w*w+.218*a*a);
  return sqrt(w*h)*bell(x*h);
}
vec4 tide(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.)-.5;
}
vec4 stratus(vec2 p,float age){
  mat2 m=mat2(1.53,-1.286,1.286,1.53);
  vec4 a=tide(p+vec2(.078,-.19)*age);
  p=m*p+1.23*a.zx;
  vec4 b=tide(p-vec2(.125,.033)*age);
  p=m*p+.83*b.yw;
  vec4 c=tide(p+.105*age);
  vec4 d=tide(m*p+.75*c.wy-.162*age);
  return a*.573+b*.294+c*.147+d*.078;
}
// Piecewise-linear electric leaders. Their high frequencies trail the
// pressure wave independently of the slower luminous gas.
vec4 lead(float s,float key,float phase){
  vec2 k=vec2(.5,17.23+key*3.81);
  vec4 a=texture2D(uNoise,(vec2(21.*s,.43*phase)+k)/256.)-.5;
  vec4 b=texture2D(uNoise,(vec2(47.*s,51.3+.57*phase)+k)/256.)-.5;
  vec4 c=texture2D(uNoise,(vec2(116.*s,94.7+.83*phase)+k)/256.)-.5;
  vec4 d=texture2D(uNoise,(vec2(261.*s,142.1+1.37*phase)+k)/256.)-.5;
  return a*.048+b*.027+c*.013+d*.0067;
}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*mix(1.77,1.,mid);
  float seed=4.6*uSeed;
  vec2 p=vec2((uv.x-.5)*mix(.465,uAspect,.25),uv.y-.519);
  float spread=.49+.242*mid+.268*hi;
  float awake=smoothstep(.01,.66,t);
  float yaw=.178+.199*sin(t*.69+.65*seed)+.078*sin(1.13*t+seed);
  float rhythm=.48*sin(1.27*t)+.21*sin(2.1*t+.31*seed);
  vec2 axis=vec2(sin(yaw),cos(yaw));
  float s=dot(p,axis);
  float drive=.94*t+.22*sin(t*1.73);
  float slow=.44*t+.12*sin(.99*t);
  vec4 clouds=stratus(4.5*p+seed,slow);
  float bend=.078*sin(7.49*s+.61*t+seed)+.031*sin(.84*t-11.1*s+seed);
  // Relax the outer turn so a diagonal surge can continue past the print.
  bend*=1.-.52*smoothstep(.25,.48,abs(p.y));
  float crossDist=dot(p,vec2(axis.y,-axis.x))-bend-.034*rhythm;
  s+=.065*clouds.x;
  vec4 flow=stratus(vec2(crossDist*9.1,s*4.29)+1.4*clouds.zy+vec2(seed,.44*slow),slow);
  vec4 mist=stratus(p*22.+1.84*flow.xy+1.04*clouds.wz+seed,drive);
  float energy=sat(.44+1.13*clouds.x+.92*flow.b+.76*mist.w);
  float textureWeight=sat(.49+.86*mist.x+.93*flow.g+.42*clouds.r);
  float d=crossDist+.152*clouds.b+.052*flow.r+.014*mist.y;
  s+=.023*flow.y;
  // Instability runs from end to end. Secondary events alternate direction
  // and strength. We hold the geometry through the quiet interval.
  float repeatBeat=step(2.97,t);
  float cycle=mod(max(t-2.97,0.),12.64);
  float event=cycle<4.52?cycle-1.93:(cycle<8.31?cycle-6.14:cycle-10.68);
  float dir=cycle<4.52?-1.:(cycle<8.31?1.:-1.);
  float delta=mix(t-1.246,event,repeatBeat);
  float load=mix(1.,.475+.189*sin(.84*t+seed),repeatBeat);
  float age=delta+mix(1.,dir,repeatBeat)*(.85*s+.065*clouds.r);
  float pinch=smoothstep(-.917,-.078,age)*(1.-smoothstep(-.06,.119,age))*load;
  float tear=smoothstep(-.061,.11,age)*(1.-smoothstep(.25,1.05,age))*load;
  float leader=bell((age-.052)*8.6)*load;
  float recoil=bell((age-.403)*7.2)*load;
  float charge=(.22+.78*awake)+.17*rhythm;
  float pressure=.71*pinch+leader+.47*recoil;
  float pulse=tear*(.29+.71*hi);
  float asym=1.+.36*sin(12.*s-1.77*t+seed)+.94*clouds.g;
  float width=((.042+.015*hi)*(1.-.59*pinch)+.059*(1.-awake)+.124*pulse)*asym;
  float fracture=.038*flow.x+.02*mist.z;
  float bore=d+.15*fracture;
  float edge=abs(bore)-width;
  float front=edge+fracture*(.55+2.77*pulse);
  float drift=d*.36+s-.21*t;
  float train=sin(17.*drift+seed+2.37*flow.x);
  float flowWave=.48+.52*sin(7.31*drift+seed+.71*clouds.x);
  float shimmer=sat(.67+.37*flowWave+flow.g+.49*mist.a);
  float phaseLane=front+.008*train+.008*flow.y;
  float skin=lineAA(front,.00235)+.47*lineAA(phaseLane,.0011);
  float contour=front-.031-.023*sin(s*8.3+.72*t)+.027*flow.z;
  float plates=hi*(lineAA(contour,.0023)+.39*lineAA(contour-.009-.003*train,.00118));
  float fan=(.23+.77*hi)*bell((front-.041)*12.6)*smoothstep(-.03,.044,front);
  float fibre=sin(118.*(front+.052*flow.g+.016*mist.x)+5.14*drift);
  float drape=bell((front+.015*flow.b)*28.);
  float pierce=(1.-.81*pulse)*(.39+.61*awake)*spread;
  vec3 blue=vec3(.018,.195,.82);
  vec3 cyan=vec3(.091,.733,1.);
  vec3 ice=vec3(.721,.943,1.);
  vec3 red=vec3(1.,.045,.027);
  vec3 coral=vec3(1.,.31,.071);
  vec3 light=vec3(1.,.884,.67);
  vec3 c=vec3(.003,.009,.039)+vec3(.016,.052,.155)*energy;
  c+=blue*(.08*energy+.084*textureWeight)*spread*bell(edge*5.);
  c+=vec3(.205,.012,.042)*bell(bore*9.)*(.17+.73*energy);
  vec3 curtain=blue*(drape*(.31+.77*energy)+fan*(.04+.27*energy+.13*fibre));
  curtain+=cyan*(fan*(.09+.15*textureWeight+.088*fibre)+plates*.62*shimmer);
  curtain+=mix(cyan,ice,shimmer)*skin*(.51+.88*textureWeight);
  curtain+=cyan*.31*hi*bell(contour*48.)*shimmer;
  float curl=flowWave*.55+.36+.59*pinch;
  vec3 scatter=mix(vec3(.34,.28,.73),cyan,sat(.23+clouds.g+flowWave*.78));
  float fine=lineAA(front+.017+.018*mist.r+.049*clouds.x,.00132);
  curtain+=scatter*(fine*(.24+.97*textureWeight)+drape*shimmer*(.09+.16*fibre));
  c+=curtain*pierce*curl*(.61+.68*energy);

  float flush=smoothstep(.38,1.,t+.37*s);
  float charged=charge*flush*(.58+.37*textureWeight);
  vec4 arc=lead(s,seed,drive);
  float roll=sin(11.*s+.68*t+2.13*clouds.b);
  float trunk=bore+(.022*roll+.048*flow.g)*(.78-.47*pinch+1.41*pulse);
  float centre=trunk+arc.x*(.66-.36*pinch+.68*pulse);
  float molten=centre+.011*mist.y+.008*flow.w;
  float density=bell((trunk+.025*mist.x)/(.011+.009*energy+.018*pulse));
  float hot=bell((centre+.009*flow.z)*119.);
  float tension=.57+.64*pinch+1.21*leader+.38*recoil;
  float fire=spread*(charged+tension*flush)*(.33+.63*energy);
  c+=red*fire*(density*.68+bell(trunk*19.)*(.098+.16*energy));
  c+=coral*fire*(hot*.5+lineAA(molten,.0023)*.72);
  c+=light*lineAA(centre,.00206)*fire*(.76+1.06*pressure);
  float breakLine=centre+.018*flow.y+.009*mist.g+.052*pulse*roll;
  c+=coral*fire*lineAA(breakLine,.0012)*(.32+.9*pulse);
  // A stress crack can vault outside the confinement surfaces, with
  // branches rooting in the same channel. Restrict T3 to the first leap.
  float root=sin(6.75*s+seed-.69*t+1.45*clouds.z+.73*flow.y);
  float leap=bore+(.111*root+.069*flow.a)*(.22*mid+1.21*hi)*(.44+tear);
  float leaderD=leap+arc.z+.49*arc.g;
  float sideD=leaderD+.57*arc.a+.073*sin(s*19.-seed)*sin(s*11.+seed);
  float strike=bell(leaderD*34.)*shimmer*.76;
  float voltage=spread*(.16*pinch+1.02*leader+.54*tear+.67*recoil*hi);
  c+=voltage*(red*bell(leap*32.)*.63+coral*bell(leaderD*172.)*1.45);
  c+=voltage*(light*lineAA(leaderD,.00194)*2.29+ice*lineAA(sideD,.00114)*1.22*hi);
  // Brightest just where a leader crosses the surface, wherever that may be.
  c+=mix(ice,light,shimmer)*strike*(bell(front*26.)+skin*.59)*voltage;
  c+=ice*leader*spread*.41*bell(front*59.);
  return c*(.36+.64*smoothstep(0.,.138,uv.y))*(.14+.86*smoothstep(.02,.38,t));
}
`,he=`
float glint(float x){return exp2(-x*x);}
// Integrate thin tracery across its pixel footprint in the tight turns.
float silkLine(float x){
  float w=fwidth(x);
  float aa=inversesqrt(1.+.33*w*w);
  return glint(x*aa)*aa;
}
vec4 tideNoise(vec2 p){return texture2D(uNoise,p*.028)-.5;}
vec4 shoal(vec2 p,float t){
  mat2 r=mat2(1.65,-1.17,1.17,1.65);
  vec4 a=tideNoise(p+vec2(.084*t,-.131*t));
  vec4 b=tideNoise(r*p+.84*a.xy-.085*t);
  vec4 c=tideNoise(r*r*p+1.34*b.zw+.127*t);
  return .65*a+.31*b+.15*c;
}
vec2 eddy(vec2 p,vec2 origin,float turn,float scale){
  vec2 d=(p-origin)*vec2(1.,1.86);
  float theta=turn*exp2(-dot(d,d)*scale);
  float s=sin(theta), c=cos(theta);
  return origin+mat2(c,s,-s,c)*d*vec2(1.,.53763);
}
vec4 sail(vec2 q,vec4 fog,float tick,float crest,float flip){
  float r=max(.001,length(q));
  vec2 n=q/r;
  float ca=cos(tick),sa=sin(tick);
  float drift=dot(n,vec2(ca,sa));
  float lilt=sin(4.8*n.x+1.4*n.y+1.14*tick);
  float twist=sin(3.9*n.y+2.5*n.x-1.88*tick);
  float arc=r-crest+.085*drift+.064*twist+.097*lilt;
  float expand=.5+.5*cos(tick*2.025+3.08*n.x-1.8*n.y+flip);
  float gate=smoothstep(.03,.80,expand);
  float swell=sin(7.2*n.x-4.7*n.y+2.5*tick+.85*twist);
  float vein=sin(10.*n.x+6.4*n.y+2.62*drift-2.06*tick);
  vec4 flow=shoal(q*1.78+.33*fog.gb+vec2(.49*ca,-.41*sa),tick*2.4);
  float shell=arc+.053*swell+.037*vein+.129*flow.r+.042*fog.x;
  float furrow=sin(21.*n.x-18.*n.y-4.5*arc+3.22*tick+1.75*flow.r);
  float flank=shell+gate*(.023*furrow+.098*sin(11.*n.x+4.*n.y-5.*arc+1.71*tick));
  // Striations live in membrane coordinates and open with the pleats.
  vec2 tissue=vec2(1.6*n.x+1.1*n.y+.21*drift+1.33*flank,flank*6.45+.54*twist);
  float filterWeight=inversesqrt(1.+169.*dot(fwidth(tissue),fwidth(tissue)));
  vec4 cell=tideNoise(tissue*1.92+flow.ag+.31*tick)*(.31+.69*filterWeight);
  vec4 fuzz=tideNoise(tissue*5.73+.82*cell.yx-.23*tick)*filterWeight;
  float veins=silkLine((cell.g+.56*fuzz.g+.33*flow.a)*18.);
  float offset=flank+.020*flow.a+.024*cell.b;
  float edge=silkLine(offset*64.);
  float gleam=silkLine(flank*23.);
  float mist=glint(flank*8.);
  float rear=flank+.088+.064*gate+.024*flow.g;
  float inner=silkLine(rear*36.);
  float veil=smoothstep(-.33,-.082,flank)*(1.-smoothstep(-.07,.007,flank));
  float strut=29.*n.x-18.*n.y+4.7*arc+4.2*twist+3.1*flow.g+2.*tick+1.67*cell.r;
  // A grazing glint travels across a pleat as the neighbouring tissue opens.
  float grazing=glint((.51*twist-.43*drift+.41*vein+.19*flow.y)*3.1)*gate;
  float thread=silkLine(sin(strut)*3.3)*(.61+.39*gate);
  float rays=.52+.32*cos(2.*strut)+.16*cos(4.*strut+.7);
  float filament=silkLine((flank+.039+.024*sin(strut*.38)+.047*flow.z)*98.);
  float pearls=sat(.49+.30*swell+.82*flow.b+.25*cos(strut*.55));
  float tint=sat(.49+.43*n.x*flip+.26*twist+.19*lilt);
  vec3 ink=mix(vec3(.018,.147,.53),vec3(.013,.491,.214),tint);
  vec3 light=mix(vec3(.086,.661,1.),vec3(.38,1.,.55),tint);
  vec3 rim=mix(vec3(.44,.70,1.),vec3(.92,1.,.53),tint);
  vec3 opal=mix(vec3(.63,.38,.99),vec3(.53,1.,.88),.55+.45*vein);
  float fuel=(.51+.37*gate+.24*flow.y+.33*cell.w+.26*fuzz.z);
  vec3 c=ink*(.17+.66*pearls)*mist;
  c+=light*(.17+.36*pearls)*gleam+mix(rim,vec3(.91,.82,1.),.54*grazing)*edge*(.31+1.29*pearls+.54*grazing);
  c+=veil*((ink+.28*light)*(.23+.37*rays)+light*gate*(.29*thread+.41*filament));
  c+=opal*(inner*(.10+.52*pearls)*(.44+.55*gate)+filament*(.10+.31*pearls+.65*grazing));
  c+=light*silkLine((shell-.016+.057*flow.a)*78.)*gate*.42;
  float pulse=silkLine((flank+.101+.12*sin(4.85*n.x+3.17*n.y-3.2*tick)+.083*cell.b)*49.);
  float flare=smoothstep(.17,.49,cell.z+.58*fuzz.r+.63*flow.x);
  float detail=gate*(.32+.68*pearls);
  c+=vec3(.58,.98,.815)*detail*(pulse*.63+mist*veins*.49);
  c+=mix(opal,vec3(.91,1.,.63),tint)*mist*(2.31*flare+.32*silkLine((cell.b+.14)*27.)*detail);
  c+=ink*glint((flank+.24+flow.z*.32)*7.)*detail*(.41+fuzz.x);
  // Fresnel threads trace the inflecting edge; only the grazing arc catches light.
  float fillet=offset+.018*flow.b+.013*furrow+.008*cell.g;
  float lips=silkLine(fillet*205.)+.48*silkLine((fillet-.014-.01*vein)*292.);
  c+=mix(opal,vec3(.89,1.,.79),tint)*lips*(.22+.52*pearls+.31*grazing);
  float thickness=mist*.37+veil*(.45+.23*rays)+.44*gleam+.26*edge;
  return vec4(fuel*c,sat(thickness*(.51+.61*fuel)));
}
vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float time=uAge*(1.62-.62*mid);
  float seed=3.6*uSeed;
  float lift=smoothstep(.015,1.04,time);
  float roll=glint((time-1.17)*2.82);
  float grow=smoothstep(.51,1.65,time);
  float driftTime=.275*time+.068*(sin(.63*time+seed)-sin(seed));
  float tick=driftTime+.687*lift+.30*grow+seed*.37;
  float tide=sin(tick*1.74+.53*sin(tick*1.31));
  float bias=.5*(uCard.w+uCard.y);
  float yy=(uv.y-bias);
  vec2 p=vec2((uv.x-.5)*1.96,yy*2.29);
  p.y+=sign(p.y)*.27*smoothstep(.71,1.18,abs(p.y));
  p.x+=sign(p.x)*.105*smoothstep(.77,1.15,abs(p.x));
  float r=length(p);
  float crown=glint((uv.y-uCard.w-.087)*8.05);
  float base=glint((uv.y-uCard.y+.081)*7.73);
  float span=smoothstep(.49,.93,abs(p.x));
  float bed=.29+.52*crown+.36*base+.36*span;
  vec4 a=shoal(p*.92+seed,time*.27);
  vec4 b=shoal(p*2.07+.59*a.ga+seed,time*.33);
  float water=sat(.44+1.33*a.b+.92*b.g+.58*a.g);
  float iridescence=sat(.48+.37*sin(2.61*p.x+1.39*p.y-tick)+a.x);
  vec3 sea=mix(vec3(.017,.090,.281),vec3(.006,.26,.178),iridescence);
  vec3 color=vec3(.002,.018,.054)+bed*sea*(.14+.96*water)*(.49+.51*mid);
  float onset=.47+.53*lift;
  vec2 q=p/(onset+.026*roll);
  q.y+=.061*tide+.038*sin(3.*p.x-.52*time);
  vec2 v=eddy(q,vec2(.43*sin(.79*tick+seed),.79+.057*tide),1.57+.88*sin(tick*1.85),4.8);
  v=eddy(v,vec2(-.41*cos(.97*tick),-.771-.052*tide),-1.68-.57*tide,5.3);
  v=eddy(v,vec2(.847,.46*sin(tick)),-.99+.66*sin(1.41*tick),6.3);
  v=eddy(v,vec2(-.87,-.49*sin(1.21*tick)),.96+.55*tide,6.2);
  float mantle=.863+.042*mid+.025*hi+.021*tide;
  float influence=bed*(.76+.11*mid+.13*hi);
  float woke=.53+.47*lift+.17*roll;
  float spread=.49+.31*mid+.20*hi;
  vec4 mainVeil=sail(v,a,tick,mantle,1.);
  color+=mainVeil.rgb*woke*spread*(.55+.41*influence)*(.67+.33*hi+.27*crown*(1.-hi));
  if(hi>.5){
    vec2 opposite=eddy(q,vec2(-.22*cos(1.46*tick),-.811+.066*tide),1.81+.54*tide,5.88);
    opposite.y-=.095*tide;
    vec3 returnVeil=sail(-opposite.yx,b,-tick*.84+1.39,.96-.089*tide,-1.).rgb;
    // Occlusion follows the front fold even where its pigment is dark.
    vec3 transmittance=1.-mainVeil.a*vec3(.90,.72,.55);
    color+=returnVeil*grow*(.24+.51*base+.23*span)*transmittance;
  }
  float caustic=glint((r-.9-.146*sin(2.7*p.x-1.16*tick)-.22*a.y-.09*b.x)*6.);
  color+=vec3(.023,.31,.25)*caustic*(.21+water)*influence*spread;
  // Slow eddies continue behind the print and stay deep when it is moved.
  vec2 deep=eddy(p,vec2(.19*cos(tick),-.06),2.42+.76*tide,2.63);
  vec4 s=shoal(deep*1.28+.78*a.xz+.68*seed,time*.53);
  float thread=deep.y-.31*sin(3.82*deep.x+tick)-.44*s.g-.116*b.z;
  float farFold=glint(thread*7.)+.46*glint((thread-.10-.09*b.g)*33.);
  color+=mix(vec3(.036,.21,.52),vec3(.021,.45,.287),water)*(.15+.38*water)*lift*
         (farFold+.18*glint((thread-.12)*3.4))*(1.-smoothstep(.58,1.12,r));
  color+=sea*.74*glint((r-.91)*2.6)*roll;
  return color*(.20+.80*smoothstep(.0,.154,uv.y))*(.29+.71*smoothstep(.0,.42,time));
}
`,pe=`
uniform sampler2D uNerve,uRelay;
float bell(float a){return exp2(-a*a);}
vec4 velvet(vec2 q){return texture2D(uNoise,q*.026)-.5;}
vec4 weave(vec2 p,float t){
  mat2 r=mat2(1.64,-1.29,1.29,1.64);
  vec4 a=velvet(p+vec2(t*.037,-t*.071));
  p=r*p+.97*a.zw;
  vec4 b=velvet(p-vec2(t*.063,t*.014));
  p=r*p+.83*b.xw;
  vec4 c=velvet(p+t*.056);
  vec4 d=velvet(r*p+.78*c.xy-.12*t);
  return a*.58+b*.313+c*.164+d*.085;
}
// Each event starts with a long pull. The release front runs faster than
// the take-up, leaving enough time for a smaller second stroke.
vec2 cycleAt(float time){
  float u=time;
  float gain=1.;
  if(time>=2.94){
    float phase=mod(time-2.94,7.64);
    gain=phase<2.32?.49:(phase<5.09?.395:.657);
    u=phase<2.32?phase:(phase<5.09?phase-2.32:phase-5.09);
    u*=.852;
  }else if(time>=1.45){
    u=(time-1.45)*1.013;
    gain=.882;
  }
  return vec2(u,gain);
}
vec4 motion(vec2 cycle){
  float u=cycle.x;
  float draw=smoothstep(.065,.58,u)*(1.-smoothstep(.61,.817,u));
  float strike=smoothstep(.61,.823,u)*(1.-smoothstep(.835,1.115,u));
  float recoil=bell((u-1.016)*12.);
  float echo=bell((u-1.173)*10.);
  return vec4(draw,strike,recoil,echo)*cycle.y*(1.-smoothstep(1.26,1.426,u));
}
float displacement(vec4 b){
  return -.92*b.x+.93*b.y-.29*b.z+.233*b.w;
}
// Sharp leading edge, slower cooling tail.
float spark(float x,float width){
  return bell(x*(x<0.?2.62:1.)/width);
}
// Squared distance and conduction time for the nearest junction. Locations
// use the same 800 x 1600 coordinates as the original axon bake.
vec2 nearer(vec2 prev,vec2 at,float x,float y,float delay){
  vec2 d=at-vec2(x,y);
  float e=dot(d,d);
  return e<prev.x?vec2(e,delay):prev;
}
vec2 ganglion(vec2 st){
  vec2 at=st*vec2(800.,1600.);
  vec2 a=vec2(4.e6,0.);
  if(st.x<.5){
    a=nearer(a,at,121.,158.,.132);
    a=nearer(a,at,43.,427.,.254);
    a=nearer(a,at,39.,806.,.405);
    a=nearer(a,at,133.,1264.,.607);
    a=nearer(a,at,157.,751.,.347);
  }else{
    a=nearer(a,at,667.,232.,.168);
    a=nearer(a,at,771.,590.,.324);
    a=nearer(a,at,731.,1030.,.533);
    a=nearer(a,at,553.,1315.,.660);
    a=nearer(a,at,691.,1417.,.761);
    a=nearer(a,at,556.,730.,.392);
  }
  a=nearer(a,at,352.,1361.,.723);
  return vec2(sqrt(a.x),a.y);
}

vec3 renderScene(vec2 uv){
  float mid=step(2.5,uTier),hi=step(3.5,uTier);
  float t=uAge*mix(1.72,1.,mid),seed=uSeed*4.4;
  float power=.52+.244*mid+.236*hi;
  float seat=clamp(uCard.w+.089,.857,.907);
  float y=uv.y-(seat-.883)*smoothstep(.57,.80,uv.y);
  vec2 orig=vec2(uv.x,1.-y);
  vec2 v=(orig-vec2(.5,.117))*vec2(.5,1.);
  float dist=length(v);
  vec2 now=cycleAt(t);
  vec4 heart=motion(now);
  float breathe=sin(1.103*t+.51*sin(t*.43)+.4*seed);
  float low=bell((uv.y-uCard.y+.066)*8.2);
  float side=smoothstep(.085,.225,abs(v.x));
  float shoulder=bell((y-.878)*7.);
  float wide=.38+.33*shoulder+.56*low+.24*side;
  vec2 sky=vec2(v.x*5.1,v.y*3.15)+seed;
  vec4 air=weave(sky,t*.46);
  vec4 silk=weave(sky*2.88+.95*air.ba,t*.379);
  float tissue=sat(.52+air.x+1.24*silk.z+.59*air.b);

  // A tightening wave and a faster return travel through the near layer.
  // Short lateral flex is strongest in the loose segments between nodes.
  float delay=.79*dist+.22*abs(v.x)+.12*v.x+.095*max(v.y,0.);
  vec4 local=motion(cycleAt(t-delay));
  float pull=local.x;
  float after=(local.z+.42*local.w)*(.67+.33*now.y);
  float travel=displacement(local);
  vec2 anchor=smoothstep(vec2(0.),vec2(.084,.074),min(orig,1.-orig));
  vec2 along=v*inversesqrt(.0057+dot(v,v));
  vec2 stepOut=along*vec2(.041,.014);
  stepOut.x*=1.-.48*smoothstep(.11,.41,v.y);
  stepOut.y+=.0065*sin(17.*v.x-7.*v.y)*shoulder;
  vec2 flex=vec2(-along.y,along.x)*vec2(.009,.005);
  float twitch=sin(47.*dist-11.*t+4.*air.r)*(.25*pull+.71*local.y+after);
  vec2 st=orig-anchor*power*(stepOut*travel+flex*(twitch+silk.x*.6));
  vec3 nerve=texture2D(uNerve,st).rgb;
  vec3 halo=texture2D(uNerve,st,2.14).rgb;
  vec3 bloom=texture2D(uNerve,st,4.07).rgb;
  float farLayer=texture2D(uNerve,orig,.93).b;
  float link=smoothstep(.0,.30,t-.30*delay)*(.40+.40*mid+.20*hi);
  vec3 emerald=vec3(.043,.619,.342);
  vec3 mint=vec3(.524,1.,.567);
  vec3 rose=vec3(1.,.058,.042);
  vec3 ember=vec3(1.,.313,.092);
  vec3 pearl=vec3(1.,.854,.572);
  vec3 c=vec3(.004,.014,.024)+vec3(.014,.089,.10)*(.39+.7*tissue)*wide;
  float root=sat(.42+air.z+.96*silk.r+.23*breathe);
  c+=emerald*(.042+.32*tissue*root)*wide*(.34+.51*link+.56*after);
  c+=vec3(.29,.014,.035)*bell(dist*5.8)*(.24+.64*tissue);
  float nearLayer=shoulder+low+side*.53;
  float footing=(.41+.59*sat(nearLayer))*(1.-.54*(1.-hi)*sat(low+.63*side));
  float edge=link*footing*(.70+.36*tissue);
  float node=nerve.g+.93*halo.g;
  float vessel=.54*nerve.r+.41*halo.r+.32*bloom.r;
  vec3 relay=texture2D(uRelay,st,-.55).rgb;
  // Flight time follows arc length. The dim precursor runs into the core.
  vec2 phase=cycleAt(t-relay.r);
  float elapsed=phase.x-.741;
  float strength=phase.y*(.68+.32*phase.y);
  float heat=strength*(spark(elapsed,.202)+.36*spark(elapsed-.272,.103));
  float front=strength*(spark(elapsed,.062)+.48*spark(elapsed-.251,.058));
  float rising=spark(now.x-.573+relay.r*.86,.072)*now.y;
  float drift=.5+.5*sin(32.*relay.r-4.59*t+seed+air.y*3.);
  c+=vec3(.068,.32,.265)*link*farLayer*(.36+.60*hi);
  c+=edge*emerald*(halo.r+.74*bloom.r)*(.35+.42*pull+.45*after);
  c+=edge*mix(emerald,mint,.11+.22*pull+.33*after)*vessel*(.63+.33*pull+.27*drift)*(1.-.92*heat);
  c+=edge*(rose*(halo.r+bloom.r)*2.83+ember*nerve.r*1.8)*heat;
  c+=edge*(pearl*front*2.29+mint*(.24*drift+1.91*rising))*(nerve.r+.48*halo.r);
  c+=edge*mint*(node*(.40+.38*pull)+nerve.r*nerve.r*(.23+after));
  c+=(rose*heat*.09+emerald*after*.134)*wide*link*(.18+tissue);
  c+=low*hi*link*emerald*(.026+.095*root+.18*after)*(.35+tissue);

  vec2 j=ganglion(st);
  if(j.x<164.){
    // Only one near junction gets the discharge per slot. Its onset falls
    // in [0.20, 0.35) of a 0.65 s slot, so intervals stay in [0.50,0.80].
    // Heartbeat compression and T2 star hand-off never accelerate this clock.
    float seconds=uTier<2.5?max(0.,uReveal-.08):uAge;
    float slot=floor(seconds/.65);
    float dice=hash21(vec2(slot+.823,seed+.237));
    float elapsedSlot=seconds-slot*.65-.20-.15*dice;
    float index=mod(slot+floor(uSeed*9.),9.);
    float target=index<3.?(index<1.?.132:(index<2.?.533:.607)):
                 index<6.?(index<4.?.168:(index<5.?.405:.66)):
                          (index<7.?.254:(index<8.?.324:.723));
    float on=1.-step(.0001,abs(j.y-target));
    float dt=elapsedSlot-.00087*j.x;
    float excite=on*smoothstep(0.,.027,dt)*(1.-smoothstep(.064,.245,dt))
       *(.63+.16*pull+.12*heat+.09*dice);
    float blast=excite*sat(heat*2.4);
    float mask=1.-smoothstep(103.,160.,j.x);
    float socket=bell(j.x*.078);
    float corona=bell(j.x*.027);
    vec2 flicker=texture2D(uNoise,st*5.3+vec2(.69,-.49)*t).rg-.5;
    vec2 branches=texture2D(uRelay,st+flicker*vec2(.0038,.0019)*sat(j.x*.022),-.61).gb;
    vec2 aura=texture2D(uRelay,st,1.96).gb;
    vec2 gate=mix(vec2(.13,1.),vec2(1.,.13),smoothstep(.34,.66,dice))*excite;
    float arcs=dot(branches*4.7+aura*3.8,gate);
    vec3 flame=mix(vec3(.70,1.,.83),pearl,sat(blast*2.2));
    vec3 auraColor=mix(vec3(.033,.953,.483),vec3(1.,.24,.047),sat(blast*2.1));
    float hotSpot=excite;
    c+=mask*edge*power*(flame*(arcs+(nerve.r+.17*halo.r)*excite*1.14)
        +(flame*(node*1.67+socket*.67)+auraColor*(corona*.27+halo.r*.67))*hotSpot);
  }

  // A beating knot of two curling streams. Outer wisps, the nearer fold and
  // the fire between them turn at different rates and meet in the tail.
  vec2 p=vec2((uv.x-.5)*uAspect,uv.y-seat);
  float birth=smoothstep(.0,.327,t);
  float size=(.037+.011*mid+.0104*hi)*(.56+.44*birth);
  if(abs(p.y)<.154 && abs(p.x)<.188){
    vec2 q=p/size;
    vec4 late=motion(cycleAt(t-.090));
    float lower=1.-smoothstep(-.98,.73,q.y);
    float tension=mix(displacement(heart),displacement(late),lower);
    float surge=heart.y+.41*heart.w;
    q.y=(q.y+.051*late.y-.038*heart.x)/(1.+.082*tension+.016*breathe);
    q.x=(q.x+.165*q.y+.119*heart.x*q.y-.065*late.y-.10*lower)/(1.+.183*tension+.022*breathe);
    q.y+=.089*q.x;
    vec4 gas=weave(1.73*q+seed+vec2(.23*t,-.34*t),t*.73);
    vec4 dust=weave(4.3*q+gas.yx*1.15+vec2(.32*t,-.73*t),.89*t);
    vec2 w=q+.15*gas.ba+.058*dust.xz;
    float notch=bell((w.x+.094*sin(3.*w.y)+.044)*3.63);
    float sideCut=smoothstep(.3,1.2,abs(w.x));
    float arch=smoothstep(-.35,.60,w.y);
    float tip=1.-smoothstep(-1.14,.31,w.y);
    vec2 curved=vec2(w.x/(1.04-.59*tip),w.y+.065+.322*notch*arch-.094*sideCut);
    float r=length(curved);
    float phi=atan(curved.y,curved.x+.0001);
    float spiral=phi+2.4*r-1.15*t+.40*gas.g;
    float plume=sin(2.*spiral)+.43*sin(3.*phi-2.5*r+1.31*t);
    float layer=r+.115*gas.x+.054*dust.b+.049*plume;
    float lanes=layer+.119*gas.a+.061*dust.x;
    float inside=1.-smoothstep(.48,1.08,r);
    float rim=bell((layer-.859)*7.9);
    float lace=bell((lanes-.937)*32.)+.42*bell((lanes-1.12)*41.);
    float glint=bell((lanes-.99+.036*dust.z)*53.);
    float f=sat(.54+1.17*gas.r+1.42*dust.w+.30*plume);
    float sweep=layer-.493-.069*plume+.120*cos(2.*phi+2.7*layer-1.4*t)+.09*gas.b;
    float groove=bell(sweep*8.3);
    float plumeEdge=bell((sweep-.12+.092*dust.y)*22.);
    float thread=bell((sweep+.042*gas.x)*33.);
    float wind=4.49*w.y+1.75*t+1.17*gas.y;
    float vein=w.x-.19*sin(wind)-.132*gas.z+.063*dust.y;
    float glow=bell(vein*4.71)*bell((w.y+.095)*2.76);
    float fissure=bell((vein+.037*gas.y)*23.)*bell((w.y+.108)*2.65);
    float ripples=bell((sin(19.*lanes+1.77*plume+1.36*t)+.39*dust.b)*3.82);
    float glimmer=bell((dust.y+.46*gas.r+.061)*17.);
    float ribbon=bell((w.x+.286*sin(3.07*w.y+.98*t)+.18*gas.y+.11*dust.z)*22.);
    float surgeLight=1.+.22*surge+.14*heart.x;
    vec3 fire=vec3(.099,.005,.046)+vec3(.33,.014,.055)*(f*.54+.22*groove);
    fire+=vec3(.94,.066,.050)*(.31*groove+.43*plumeEdge+.22*rim);
    fire+=mix(rose,vec3(1.,.69,.397),f)*(.94*thread+.83*ribbon+.41*plumeEdge);
    fire+=vec3(1.,.45,.208)*glow*(.79+.66*heart.x+.33*surge);
    fire+=vec3(1.,.95,.69)*fissure*(1.06+1.17*heart.x+.84*surge);
    fire+=mix(rose,pearl,f)*(.26*glimmer*(.26+f)+ripples*(.13+.49*groove));
    fire+=vec3(.84,.048,.064)*bell((r-.70+.12*dust.x)*8.)*(.31+.36*f);
    fire+=pearl*bell(length(vec2(vein,w.y+.086))*8.8)*(.89+1.08*heart.x);
    c+=birth*power*vec3(.87,.034,.058)*bell((layer-1.)*2.63)*(.18+.21*surge);
    c=mix(c,fire*surgeLight,birth*inside);
    c+=birth*power*surgeLight*(vec3(1.,.11,.09)*(.31+.46*f)*rim
      +mix(rose,vec3(1.,.531,.263),f)*lace*(.43+1.07*f)+pearl*glint*(.23+.57*f));
  }
  return c*(.38+.62*smoothstep(.0,.146,y));
}
`,ue=q+Y+H+J+_+X+Z+`
vec3 renderScene(vec2 uv){return loamScene(uv);}`,ve=q+I+K+Q+ee+te+`
vec3 renderScene(vec2 uv){return coalScene(uv);}`,me=[A,ae,re,ne,fe,de,he,ve,ue,pe],ge=["WU","WB","WR","WG","UB","UR","UG","BR","BG","RG"],be=new Set([1,3,4,6,9]),z=o=>Number(/\[field:0,(\d),-?\d+,\d+\]$/.exec(o)?.[1]??0),xe={3:{uGrove:new URL(""+new URL("sap-NI54v8jc.webp",import.meta.url).href,import.meta.url).href},9:{uNerve:new URL(""+new URL("nerve-ONnvs0Re.webp",import.meta.url).href,import.meta.url).href,uRelay:new URL(""+new URL("relay-JjIdIvX0.webp",import.meta.url).href,import.meta.url).href}};class je extends P{constructor(){super(A,"mono");u(this,"first",this.root.material);u(this,"recent",new Map);u(this,"pending",new Map);u(this,"warmed",new WeakSet);u(this,"velvet");u(this,"comets");u(this,"seeds");u(this,"coals");u(this,"slot",0);u(this,"disposed",!1);this.first.name="Duet/WU";for(const e of["uGrove","uNerve","uRelay"])this.first.uniforms[e]={value:null}}preparePrint(e){return this.loadMaps(z(e))}loadMaps(e){const c=xe[e];if(!c||this.disposed||typeof document>"u")return;const t=[];for(const[a,n]of Object.entries(c)){const d=this.first.uniforms[a];if(d.value)continue;let f=this.pending.get(a);f||(f=new j().loadAsync(n).then(s=>{if(this.disposed){s.dispose();return}s.flipY=!1,s.minFilter=E,s.generateMipmaps=!0,d.value=s}).finally(()=>this.pending.delete(a)),this.pending.set(a,f)),t.push(f)}if(t.length)return Promise.all(t).then(()=>{})}setPrint(e,c=!1){super.setPrint(e,c),this.slot=c?0:z(e);const t=this.slot;let a=t===0?this.first:this.recent.get(t);if(a||(a=this.variant("Duet/"+ge[t],me[t],!0),be.has(t)&&(this.velvet||(this.velvet=U(),V(this.velvet.image.data),this.velvet.needsUpdate=!0),a.uniforms={...a.uniforms,uNoise:{value:this.velvet}})),this.root.material=a,t!==0&&(this.recent.delete(t),this.recent.set(t,a),this.recent.size>2)){const n=this.recent.keys().next().value;this.recent.get(n).dispose(),this.recent.delete(n)}}warmPrint(e,c,t,a){if(this.root.visible)return;this.setPrint(e);const n=this.root.material;if(!this.warmed.has(n))try{c.compile(new L(this.root.geometry,n),t,a),this.warmed.add(n)}catch{}}hideDetails(){this.comets?.clear(),this.seeds&&(this.seeds.visible=!1),this.coals&&(this.coals.visible=!1)}trigger(e){if(this.hideDetails(),super.trigger(e),e<=1)return;this.loadMaps(this.slot)?.catch(()=>{});const c=this.root.material.uniforms;this.slot===2?(this.comets??(this.comets=ie(this,ce,5)),this.comets.begin(e===4)):this.slot===7?(this.coals||this.root.add(this.coals=W(c)),this.coals.visible=!0,this.coals.geometry.instanceCount=[0,0,11,35,78][e]):this.slot===8&&(this.seeds||this.root.add(this.seeds=O(c)),this.seeds.visible=!0,this.seeds.geometry.instanceCount=[0,0,5,15,38][e])}update(e){super.update(e),this.slot===2&&this.comets?.update()}clear(){this.hideDetails(),super.clear()}dispose(){this.disposed=!0,this.comets?.dispose();for(const e of[this.seeds,this.coals])e?.geometry.dispose(),e?.material.dispose();for(const e of this.recent.values())e.dispose();this.recent.clear();for(const e of["uGrove","uNerve","uRelay"])this.first.uniforms[e].value?.dispose();this.velvet?.dispose(),this.root.material=this.first,super.dispose()}}export{je as DuetField};
