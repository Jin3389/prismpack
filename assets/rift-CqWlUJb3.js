import{d as e}from"./response-CJbuFSBV.js";import{s as t}from"./sky-B-BaR0YR.js";import{f as o,m as l}from"./heat-D0didjbR.js";import{t as a}from"./tide-CYgNxkNN.js";import"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-uUPTyiLT.js";import"./index-B_9a-xoV.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DIBVbYyP.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CKsHilxR.js";import"./ProofRedraw-DtKgzPQi.js";const k=e+t+o+l+a+`
  const vec3 plum=vec3(.088,.014,.114);
  const vec3 violet=vec3(.458,.123,.979);
  const vec3 fuchsia=vec3(.994,.174,.574);
  const vec3 flame=vec3(1.11,.152,.032);
  const vec3 molten=vec3(1.16,.527,.13);
  const vec3 hot=vec3(1.12,.891,.708);
  const vec3 frost=vec3(.779,.596,1.18);

  // Turbulence is measured in the moving gas. No growth or movement of
  // the jet can reverse the flow. Cooler smoke is carried at a lower speed.
  vec3 fire(vec2 q,Cast c,float radius,float drive,float nose,float handed){
    float time=c.t;
    float axis=q.y;
    float wind=q.x;
    float advance=.143*time+.127*smoothstep(.35,.91,time)+.18*smoothstep(1.54,2.07,time);
    float flow=wind-advance;
    vec2 st=vec2(10.*flow+c.s,axis*24.+3.*handed);
    vec4 sky=dTap(st+vec2(.15*time,.21*time));
    vec2 uv=vec2(18.*flow,axis*58.)+2.43*(sky.ga-.5);
    vec4 rolls=dTap(uv+vec2(.0,-.38*time));
    vec4 thin=dTap(uv*2.26+rolls.xw*1.73+c.s);
    vec4 flake=dTap(uv*vec2(5.27,3.95)+.96*thin.rg+c.s);
    float bend=1.23*(sky.w-.5)+.68*(rolls.b-.5)+.21*(thin.r-.5);
    float transverse=axis/radius+bend;
    float leading=nose-wind-.046*transverse*transverse+.096*(sky.z-.5)+.041*(thin.r-.5);
    float inside=smoothstep(-.015,.027,leading);
    float grain=.18*sky.z+.37*rolls.g+.29*thin.g+.16*flake.z;
    float smoke=dLobe(.92*transverse)*(.13+1.65*grain);
    float flameFront=.74-.65*abs(transverse)+1.63*(grain-.52);
    float tongues=smoothstep(.02,.87,flameFront);
    float fold=abs(.43*transverse+.51*(rolls.w-.5)+.32*(thin.x-.5)+.14*(flake.g-.5));
    float sheet=dSoft(13.*fold)+.66*dLobe(25.*(fold-.18));
    float peak=dSoft(39.*leading)*smoke;
    float burn=tongues*(.21+.92*grain)+sheet*(.21+.54*thin.z)+.23*peak;
    float fuel=inside*drive;
    vec3 glow=brFlame(burn*(.67+.16*sat(drive)))*fuel;
    glow+=molten*fuel*(.17*sheet+.31*peak)*smoothstep(.26,.68,grain);
    glow+=flame*fuel*smoke*.24;
    glow+=flame*drive*inside*dSoft(axis*14.)*(.09+.18*sky.z);
    float ash=motes(vec2(wind-advance*1.26,axis)*vec2(17.,32.)+c.s,1.77,.78,time);
    return glow+mix(molten,hot,thin.w)*ash*drive*smoke*smoothstep(-.12,.0,leading);
  }

  // A torn plane, seen along its normal and its inclined tangent. The
  // opposing faces see different light. Fire cannot bleed through the far
  // face. The material of the opening stays still while its rim heats up.
  vec3 fault(vec3 col,vec2 q,Cast c,float load,float spark,float size,float reverse){
    float time=c.t;
    float tangent=q.y;
    vec2 u=vec2(q.x*16.,tangent*37.)+c.s+reverse*13.;
    vec4 stone=dTap(u);
    vec4 hair=dTap(u*3.31+stone.ga*1.12);
    float vein=.67*stone.b+.33*hair.b;
    float heat=load*(.67+.62*vein);
    float lengthwise=dLobe(tangent*size);
    float pressure=lengthwise*(.006+.025*load+.008*c.full);
    float grain=.008*(hair.w-.5)+.016*(stone.y-.5)+.003*(dTap(3.2*u+hair.xw).r-.5);
    float edge=q.x-grain;
    float a=edge+pressure*(.8+.41*stone.z);
    float b=edge-pressure*(.72+.38*hair.y);
    float throat=smoothstep(-.003,.002,a)*dFall(-.003,.001,b);
    float depth=sat((edge+pressure)/max(.001,2.*pressure));
    float lobe=dSoft(19.*tangent);
    float awake=.22+.78*smoothstep(.29,.83,time);
    float shear=dLobe(49.*b)*(1.-throat);
    vec4 cloud=dTap(vec2(edge*21.,tangent*38.-.53*time)+.45*stone.xy);
    vec3 nightfall=mix(plum*.23,violet*.33,depth*depth);
    nightfall+=violet*(.35*cloud.g+.31*hot.x*heat)*depth*depth;
    nightfall+=fuchsia*(.19+.63*cloud.w)*heat*dLobe(73.*(a-.008));
    float temper=lengthwise*awake;
    col=mix(col,nightfall,throat*temper);
    float metal=edgeLight(b,.00136)+.43*edgeLight(b-.006,.00079);
    float cut=edgeLight(a,.00197)+.38*edgeLight(a+.004,.00065);
    float brittle=.32+.73*vein;
    col+=temper*(frost*metal+violet*shear*.43)*brittle*(.34+.82*heat+.55*c.full);
    col+=temper*mix(violet,molten,sat(.19+heat))*cut*(.3+1.62*heat)*brittle;
    col+=temper*violet*(.14+.79*load)*dSoft(25.*b)*(.39+.71*cloud.z);
    col+=temper*fuchsia*(.19+.93*spark)*lobe*dSoft(43.*a);
    col+=temper*hot*(.59*heat+spark)*dSpot(q*vec2(49.,77.));
    return col;
  }

  vec3 collision(vec3 col,vec2 p,Cast c,float phase,float power){
    float t=c.t;
    float tier=rankPower(c);
    float held=power*envelope(phase-.91,.17,.46);
    float breakTime=phase-1.02;
    float recoil=power*envelope(breakTime,.079,.41);
    float inlet=smoothstep(.25,.83,t);
    float draft=power*envelope(phase-.76,.4,.77);
    float rest=.14+.11*c.full+.22*c.high;
    float drive=rest*inlet+.79*draft+.32*held;
    float lean=.034*held*dLobe(17.*p.y);
    float angle=p.y-.039;
    float plane=p.x+.47*p.y-.035*uAspect-lean-.069*abs(angle);
    float y=p.y+.018*sin(p.x*14.+.33*c.s)+.023-.028*dLobe(6.*p.x);
    float radius=(.031+.012*c.full+.006*c.high+.013*held)*(.54+.46*smoothstep(-.025,.19,-plane));
    float nose=uAspect*mix(-.76,.13,smoothstep(.24,.89,t));
    float cut=dFall(-.024-.013*held,-.001-.011*held,plane);
    if(plane<.0){
      vec2 track=vec2(p.x,y-.07*p.x);
      col+=cut*fire(track,c,radius,drive,nose,.0);
      col+=flame*dLobe(44.*plane)*dLobe(13.*y)*drive*.48;
    }
    // Bunched shock front and roll-up on the resisting side.
    float funnel=.44*inlet*c.full+.67*held+.28*recoil;
    col=fault(col,vec2(plane,p.y),c,funnel,recoil,8.3,.0);
    float contact=dSpot(vec2(25.*plane,17.*y));
    col+=hot*contact*(.63*held+.45*recoil);
    col+=molten*contact*(.48*drive+.21*inlet);
    float reflect=smoothstep(.0,.062,plane);
    vec2 sc=vec2(plane-.09*breakTime,y-.027*breakTime);
    if(plane>.0){
      vec4 swathe=billow(vec2(9.*plane,25.*y)+c.s,t*.19);
      float smoke=.48*swathe.g+.52*swathe.r;
      col+=reflect*dSoft(11.*y)*smoke*smoke*violet*(.17+.48*c.full+.75*recoil);
      col+=frost*reflect*motes(sc*38.+c.s,1.3,.72,t)*recoil*dLobe(6.8*y);
      col+=fuchsia*reflect*dSoft(112.*(y-.37*plane+.025*(smoke-.5)))*recoil*.74;
    }
    return col;
  }

  vec3 returnFire(vec3 col,vec2 p,Cast c,float phase,float power,float side){
    float t=c.t;
    float age=phase-1.585;
    float conduct=smoothstep(1.37,1.74,t);
    float spark=power*envelope(age-.074,.16,.426);
    float pressure=power*envelope(age-.245,.30,.83);
    float x=p.x;
    float y=p.y;
    float exitX=uAspect*.263;
    float wind=exitX-x;
    float crest=y+.082*wind-.031*sin(15.*wind)+.012*sin(26.*wind-1.18*t)*smoothstep(.0,.16,wind);
    float fold=-wind+.53*y+.065*abs(y);
    float feed=(.19*c.full+.39*c.high)*conduct;
    float exposed=feed+.84*pressure;
    float across=smoothstep(-.03,.094,wind);
    vec4 vapor=forgeFlow(vec2(7.*x,22.*y)+vec2(c.s+.38*t,-.29*t));
    col+=violet*(.11+.71*pressure+.29*feed)*dLobe(17.*crest)*vapor.z;
    col=impression(col,p-vec2(.0,.04),c,fuchsia,.36+.62*vapor.x,
       .33*pressure+.22*side,.95-.66*feed*across);
    float ramp=c.full*smoothstep(1.23,1.57,t);
    if(ramp>.0){
      float eject=sat((t-1.535)/.693);
      float reach=mix(.402,.29+.74*(1.-(1.-eject)*(1.-eject)),c.high);
      float tip=uAspect*reach-.105*(1.-smoothstep(1.47,1.84,t));
      float radius=(.023+.013*c.high+.017*pressure)*(.58+.67*across);
      float jet=(.34+.27*c.high)*conduct+(.87+.03*c.high)*pressure;
      if(fold<.0){
        vec3 arc=fire(vec2(wind,crest),c,radius,jet,tip,1.);
        float travel=dLobe(13.*(wind-.42*(age-.03)));
        float bright=pressure*travel;
        float edge=dFall(-.024,-.006,fold);
        vec3 bound=mix(fuchsia,violet,smoothstep(.0,.109,wind));
        col+=edge*ramp*mix(bound*dot(arc,vec3(.9,.6,.2)),arc,.24+.76*smoothstep(.0,.073,wind));
        col+=molten*edge*ramp*bright*dLobe(32.*crest)*c.high;
        float dust=motes(vec2(wind-.18*t,crest-.031*t)*24.+c.s,1.38,.8,t);
        col+=ramp*dust*hot*exposed*dSoft(12.*y)*dFall(tip,tip+.071,wind);
      }
      vec3 lip=fault(col,vec2(fold,y),c,exposed,spark,10.7,1.);
      col=mix(col,lip,ramp);
    }
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    float beat=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float top=horizon();
    float low=ground()-.04;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    p.x*=mix(-1.,1.,step(.5,uSeed));
    float x=p.x;
    float y=p.y;
    float depth=sat((top-y)/(top-low));
    float travel=beat-1.012-.57*depth;
    float front=envelope(travel,.116,.32)*power;
    float flow=smoothstep(.2,.86,depth)*dFall(.87,1.,depth);
    vec4 cloud=billow(p*vec2(6.,7.)+c.s,.174*t);
    float warp=.03*(cloud.g-.5)+.013*(cloud.z-.5);
    float track=x-shoulder()+warp+.017*sin(5.8*depth+.23*t);
    float path=dSoft(37.*track);
    vec3 col=plum*(.68+.67*cloud.x)+night(p,.73*t,c.s,violet,frost)*.25;
    col+=violet*flow*path*(.14*c.full+.76*front)*cloud.y;
    col+=fuchsia*flow*path*front*(.53+.86*cloud.b);
    col+=molten*flow*dLobe(144.*track)*front*cloud.z;
    col+=flame*dSoft(8.*(y-top))*smoothstep(.0,.41,-x/uAspect)*cloud.w*.23;
    if(y>top-.26)col=mix(col,collision(col,vec2(x,(y-top)/roomScale()),c,beat,power),
        smoothstep(top-.26,top-.134,y));
    if(y<low+.204)col=mix(col,returnFire(col,vec2(x,y-low),c,beat,power,front),
        dFall(low+.107,low+.204,y));
    col=strike(col,p,c,fuchsia,.21,cloud.b,front);
    return col*(.14+.86*smoothstep(.033,.16,y));
  }
`;export{k as rift};
