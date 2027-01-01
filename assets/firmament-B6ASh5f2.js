import{d as e}from"./response-Bv-IGOh-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const m=e+`

  // A single pressure front. First it closes on the viewer. Resistance
  // holds it still, then lifts a hanging shelf and rolls back the flanks.
  const vec3 copper=vec3(1.12,.388,.078);
  const vec3 honey=vec3(1.17,.727,.307);
  const vec3 ivory=vec3(1.13,.964,.762);

  // Signed displacement, velocity highlight, and local time since impact.
  // Distant banks see the acceleration later than the near ones.
  vec3 pressure(Cast c,float delay){
    float t=c.t*(1.31-.31*c.full);
    float local=t-.735-delay;
    float advance=smoothstep(.04,.665,t);
    float thrust=smoothstep(.0,.55,local);
    float recoil=envelope(local-.59,.24,.69);
    float air=sin(1.17*local-1.22)+.19*sin(2.34*local+.4);
    float hold=(.721+.16*c.full+.119*c.high);
    float depth=.49*(1.-advance)+hold*(thrust+.081*recoil+.077*c.rest*air);
    float push=envelope(local-.314,.27,.44)+c.rest*(.085+.083*cos(1.17*local-1.22));
    return vec3(depth,push,local);
  }

  // Keep fine condensation independent of the large roll. A fully
  // recursive domain warp would turn the edge into stretched streaks.
  vec4 weather(vec2 p,float t){
    vec4 a=dTap(spin2(.73)*p+vec2(.09*t,.07*t));
    vec2 v=p+.26*(a.zw-.5);
    vec4 b=dTap(spin2(-.45)*v*2.28+vec2(.073*t,-.12*t));
    v+=.096*(b.yw-.5);
    vec4 cloud=dTap(spin2(.32)*v*5.16-vec2(.19*t,.063*t));
    vec4 vapour=dTap(spin2(.98)*v*11.36+.26*cloud.yw);
    vec4 frost=dTap(spin2(-.42)*v*24.49+.27*vapour.yw);
    return .391*a+.28*b+.175*cloud+.101*vapour+.053*frost;
  }

  // Signed density increases into shadow. Broad lobes turn over at the
  // lip, while the fine detail is transported in material coordinates.
  vec3 cumulus(vec3 behind,vec2 q,vec2 sun,float h,float depth,vec3 force,Cast c,float key){
    if(h<-.218)return behind;
    float t=.28*c.t;
    vec2 toward=normalize(sun-q+vec2(.0001,.0));
    vec2 a=q*vec2(9.1,11.5)*(1.34-.58*depth)+key;
    vec2 uv=a+vec2(.093*t,.0)+.17*toward*dLobe(12.*h)*force.x;
    vec4 form=weather(uv,t);
    vec2 curl=spin2(.56)*uv*7.42+form.rg*1.12;
    vec4 w=dTap(curl);
    vec4 small=dTap(2.57*spin2(.82)*curl+w.gb+.6*form.ga);
    float ridge=.61*form.r+.27*form.b+.12*form.w;
    float thickness=h+.327*(ridge-.5)+.019*(w.y-.5)+.006*(small.a-.5);
    float coverage=smoothstep(-.04,.013,thickness);
    if(coverage<.001)return behind;
    vec4 shade=weather(uv+toward*(.087+.08*depth),t);
    float relief=(form.r-shade.r)*.77+(form.z-shade.z)*.23;
    float vein=smoothstep(-.092,.118,relief+.047*(w.g-.5)+.019*(small.a-.5));
    float lit=exp2(-max(.0,thickness+.013)*24.);
    float edge=dLobe(61.*(thickness+.013));
    float body=dSoft(max(.0,thickness)*10.);
    float transmission=.21+.79*dLobe(2.3*(q.x-sun.x));
    float warmth=transmission*(.19+.17*c.full+.13*c.high+.53*force.y);
    float internal=(.33+.67*vein)*(.42+.58*form.a);
    vec3 dark=mix(vec3(.073,.116,.179),vec3(.025,.021,.055),depth);
    dark+=vec3(.14,.16,.195)*internal*(.82+.28*body);
    vec3 soft=mix(vec3(.111,.093,.121),vec3(.578,.288,.151),lit);
    vec3 cloud=dark+soft*internal*(.36+.98*body);
    cloud+=warmth*(copper*(.52*lit+.38*internal*body)+honey*edge*(.27+1.17*vein));
    cloud+=ivory*(.27+.64*force.y)*vein*vein*lit;
    return mix(behind,cloud,coverage);
  }

  vec3 renderScene(vec2 uv){
    pixel=fwidth(uv.y);
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=p-vec2(.0,.54);
    // The closer short-screen camera leaves a narrow slit of sky. Shift
    // the opening and the light source together, preserving the foot.
    q.y-=.068*step(.56,uAspect)*smoothstep(.0,.358,q.y);
    float t=c.t;
    float k=c.s;
    float tilt=.103+.048*sin(k);
    vec3 centre=pressure(c,.0);
    vec2 sun=vec2(-.068,.295+.037*centre.x);
    vec2 ray=q-sun;
    float y=ray.y+tilt*ray.x;
    vec4 haze=weather(q*vec2(4.9,10.1)+vec2(.035*t,k),.123*t);
    float sky=.19+.47*centre.x+.21*c.high;
    float light=dSoft(7.2*length(ray));
    float distanceLight=dLobe(8.1*y);
    vec3 colour=mix(vec3(.025,.098,.228),vec3(.203,.305,.44),haze.g*sky);
    vec3 dusk=mix(vec3(.364,.19,.194),vec3(.985,.434,.162),haze.b);
    colour+=dusk*(.09+distanceLight*(.24+.19*sky));
    float windows=smoothstep(.23,.67,haze.x+.14*haze.g);
    vec2 dir=ray/max(length(ray),.0001);
    float rays=.56*dTap(dir*5.7+k).w+.44*dTap(dir*18.1+k).b;
    float beams=(.36+.64*rays*rays)*(.41+.59*windows);
    colour+=mix(honey,ivory,light)*light*sky*(.34+1.7*beams+.4*centre.y);
    colour+=ivory*dSpot(ray*vec2(7.5,18.))*(.32+.42*c.high+.52*centre.y);

    // Behind the card the same winds travel from foreground to horizon.
    // Distant folds remain visible as the nearer wall parts.
    vec3 deep=pressure(c,.36+.12*abs(q.x));
    vec2 far=q+vec2(.016*deep.x,.082*deep.x);
    float ledge=-far.y+.12-.16*far.x+.038*sin(14.*far.x-.6);
    colour=cumulus(colour,far,sun,ledge,.09,deep,c,k+14.);
    vec3 top=pressure(c,.17+.56*max(.0,q.y-.15)+.24*abs(q.x));
    vec2 high=q-vec2(-.049,.205)*top.x;
    float shelf=high.y-.193+.089*high.x+.043*sin(14.6*high.x+.9);
    colour=cumulus(colour,high,sun,shelf,.58,top,c,k+7.);
    vec3 mainForce=pressure(c,.025+.34*abs(q.y)+.19*abs(q.x));
    vec2 bank=q+vec2(.034,.209)*mainForce.x;
    float wall=-bank.y-.139-.18*bank.x+.048*sin(9.2*bank.x);
    colour=cumulus(colour,bank,sun,wall,.97,mainForce,c,k-3.);
    // A nearer oblique buttress, broad at the foot. The projecting crest
    // narrows higher up and breaks at different heights on either side.
    if(c.full>.5){
      vec3 side=pressure(c,.04+.36*abs(q.y));
      vec2 flank=q*vec2(1.+.42*side.x,1.+.21*side.x);
      float face=abs(flank.x-.034*sin(8.8*flank.y))-.097-.222*side.x;
      face-=.056*flank.y+.042*cos(13.*flank.y+1.1);
      colour=cumulus(colour,flank,sun,face,.83,side,c,k+39.);
    }
    float lightFoot=envelope(centre.z-.26,.23,.52);
    colour=impression(colour,p-vec2(.0,ground()),c,honey,haze.g,.33*lightFoot,.52*dFall(.68,1.43,t));
    return strike(colour,p,c,copper,.35,haze.g,.11*centre.y);
  }
`;export{m as firmament};
