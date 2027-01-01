import{d as e}from"./response-C4sBKj7k.js";import{m as t}from"./heat-D0didjbR.js";import{t as a}from"./tide-CYgNxkNN.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-B1lW1XHf.js";import"./index-CD9dpojG.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-B4KUif6o.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BUEoT00h.js";import"./ProofRedraw-DtKgzPQi.js";const x=e+t+a+`
  const vec3 coal=vec3(.023,.005,.019);
  const vec3 carmine=vec3(.844,.026,.054);
  const vec3 copper=vec3(1.06,.317,.068);
  const vec3 electrum=vec3(1.16,.818,.416);
  const vec3 sunfire=vec3(1.33,1.13,.879);

  // Round the two changes of tangent. The shared normal is also the
  // direction the cloud banks are displaced when the pressure breaks.
  float turn(float a,float b,float k){
    float w=max(.0,k-abs(a-b));
    return max(a,b)+.25*w*w/k;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    float at=beatTime(c);
    float power=rankPower(c)*impulse(c);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float top=horizon()+.003;
    float base=ground()-.048;
    float x=p.x;
    float y=p.y;
    float depth=sat((top-y)/(top-base));
    float wing=smoothstep(.22,.84,depth);
    float width=roomScale();
    float crown=(y-top)/width-.247*x+.693*x*x;
    float heel=base-y-.236*x+.28*x*x;
    float side=-x-shoulder()-.026+.17*(depth-.51)*(depth-.51);
    float d=turn(turn(crown,side,.117),heel,.142);
    float path=(top-y)+(wing-.5)*x*1.26+.153;
    float age=at-.62-.47*path;
    float contact=power*envelope(age,.052,.143);
    float flare=power*envelope(age-.105,.135,.713);
    float gate=power*envelope(at-.534,.433,.142);
    float struck=smoothstep(-.025,.132,t-.62-.47*path);
    float rest=c.full*struck*(.35+.65*c.high);
    float breath=.5+.5*sin(1.84*t-4.2*path+c.s);
    float drift=rest*(.46+.37*breath);
    float wake=power*envelope(age-.21,.196,1.57);
    float entry=dLobe((x-.103)*9.)*dLobe((y-top)*9.);
    float foot=p.y-ground();
    float end=power*envelope(at-1.086,.097,.483);
    float range=dFall(.059,.253,x);
    float face=range*(.7+.3*dLobe(d*11.));
    vec4 air=billow(vec2(x+.008*t,y-.011*t)*vec2(11.,8.)+c.s,.29*t);
    vec3 col=coal*(.53+.75*air.z);
    col+=carmine*(.26+.64*gate+.036*drift)*(.087+.87*air.g*air.g)*dSoft(5.*d);
    // The far shore receives a low red bounce that stays behind the card.
    float bounce=dLobe(3.59*(y-.509))*smoothstep(.06,.31,x);
    col+=bounce*copper*(.037+.57*air.x*air.z)*(.31+.43*rest+.76*flare);
    // The far bank is visible only inside the cut. Heat and cinders
    // stream along it. The near bank shears outwards, across that flow.
    float grain=air.b;
    if(abs(d)<.226){
      float spread=(.012+.02*c.high)*wake+(.014+.027*c.high)*drift;
      float dist=abs(d);
      float normal=mix(-1.,1.,smoothstep(-.002,.002,d));
      float crownHeat=smoothstep(.36,.91,y);
      spread*=(.71+.25*cos(9.*path-1.29))*(.68+.57*air.y);
      float motion=normal*spread;
      vec2 q=vec2(path,d-motion);
      vec4 a=billow(q*vec2(12.,24.)-vec2(.087*t,.0)+c.s,.32*t);
      vec4 b=forgeFlow(q*vec2(39.,75.)+vec2(.0,-.08*t)+1.46*a.xz);
      grain=.73*a.r+.27*b.z;
      float grain2=.72*a.g+.28*b.x;
      float bank=dist-spread*(.46+1.09*grain)
        +(.036*(grain-.5)+.017*(grain2-.5))*(.13+smoothstep(.0,.035,dist));
      float opening=dFall(-.021,.014,bank);
      float edge=dLobe(73.*(bank-.006));
      float smoke=dLobe(16.*(bank-.016));
      float shade=smoothstep(.28,.67,grain2);
      float flux=.37+.26*rest+.39*flare+.24*drift+.23*gate;
      float rays=.17+.83*smoothstep(.33,.83,grain+.1*(a.z-.5));
      float heat=flux*(.25+.75*rays)*(.53*smoke+.87*edge);
      vec3 umber=vec3(.35,.032,.047);
      vec3 red=mix(umber,carmine,smoothstep(.14,.59,heat));
      vec3 banks=red*heat*(.18+.96*shade);
      banks+=mix(copper,electrum,.55*crownHeat)*edge*(.12+.91*shade)*heat*heat;
      // Hot ridges face into the fissure. The outer flanks cool to violet.
      float ridge=dLobe(128.*(bank-.011-.022*(b.w-.5)))*edge;
      banks+=mix(carmine,electrum,rays)*ridge*heat*.64*shade;
      banks+=vec3(.122,.056,.085)*grain*smoke*(.56+.81*air.b);
      // Freshly exposed volume. Its hottest depth is behind the rear
      // edge, leaving the nearer lip in shadow for a sense of parallax.
      float inlet=rest*.71+.47*wake+.44*flare;
      vec4 fire=forgeFlow(vec2(9.*path-.66*t,d*63.+c.s)+air.zw*.83);
      float plume=(.29+.82*fire.x)*(.36+.64*fire.g);
      float trench=sat(dist/(.004+spread));
      vec3 well=mix(vec3(.023,.009,.031),carmine,
         smoothstep(.3,.92,trench)*(.42+.59*plume));
      float gleam=edgeLight(bank+.004,.0022)*(.51+.85*shade);
      well+=mix(copper,electrum,.53*crownHeat)*gleam*(.43+.81*plume);
      float thread=d+.412*spread+.003*(fire.g-.5);
      // A few filaments of molten ash, at depth below the sheared face.
      if(c.high>.5 && dist<.095){
        float twinkle=motes(vec2(path*57.-1.22*t,d*48.+.37*t)+c.s,1.32,.57,t);
        float debris=dDust(vec2(path-.037*t,d+.012*t),81.,2.2*t,.083);
        well+=electrum*(1.41*twinkle+.86*debris)*dFall(.043,.095,dist);
        well+=copper*.38*dLobe((d+.96*spread)*39.)*plume;
      }
      well+=mix(electrum,sunfire,crownHeat)*edgeLight(thread,.00078)*
            smoothstep(.17,.61,plume)*(.16+.46*drift);
      float seam=bank+.002;
      float silver=edgeLight(seam,.00141)*smoothstep(.29,.67,b.y+.24*a.r);
      vec3 charred=mix(banks,well*inlet,opening*sat(1.85*inlet));
      charred+=mix(copper,electrum,shade)*silver*inlet*(.41+.55*grain);
      col+=face*charred*dFall(.16,.226,dist);
      float seat=x-.063+.026*breath;
      float pin=d+.52*spread;
      vec2 tip=vec2(seat,pin);
      col+=face*inlet*sunfire*(dSpot(tip*vec2(137.,302.))
          +.47*dSpot(tip*vec2(28.,615.))+.21*dSpot(tip*vec2(34.,84.)))
          *(.63+.45*drift)*c.high*crownHeat;

      // Upper layers first gather into register. Only the advancing
      // portion stays white. Dissipating trails have no independent clock.
      float gather=(1.-smoothstep(.224,.559,at))*.051;
      float lock=gate*smoothstep(.55,.88,y);
      float fold=gather*(.59+.54*air.y);
      col+=lock*(dSoft(32.*d)*carmine*.56+electrum*1.19*
           (edgeLight(dist-fold,.00102)+edgeLight(dist-1.6*fold,.00053)));
      vec2 point=vec2(x-.113,d);
      col+=electrum*entry*gate*(.53*dSoft(37.*d)+1.5*dSpot(point*vec2(63.,157.))
          +.75*dSpot(point*vec2(13.,814.)));
      float feed=motes(vec2(x+.091*t,d-fold*normal)*34.+c.s,.91,.43,t);
      col+=lock*feed*electrum*dLobe(29.*(dist-fold));
      float front=contact+.41*flare;
      float body=dSoft(73.*d);
      float column=edgeLight(d,.0026+.0021*contact);
      col+=face*(front*(1.31*electrum*body+2.66*sunfire*column)
        +carmine*(.52*contact+.19*flare)*dLobe(18.*d));
      float rake=power*envelope(age-.077,.11,.408);
      float scratch=edgeLight(dist-.026*rake*(.87+.23*grain),.00072);
      col+=face*rake*electrum*scratch*(.48+.45*shade);
      // Hot filings detach from the turning front. Their paths fan out
      // and lose speed, in contrast with the single fast flash.
      float release=sat(age*1.26);
      float travel=release*(2.-release);
      vec2 fly=vec2(path-.093*travel,d-.093*travel*normal);
      float flecks=motes(fly*vec2(25.,51.)+c.s,1.24,.39,t*3.);
      col+=electrum*face*flecks*power*envelope(age-.18,.17,.71)
           *dLobe(21.*(dist-.093*travel))*3.09;
    }

    // Embedded heat in the heel of the cut, underneath a fountain
    // of incandescent ash. Small follow-up breaths only stoke this bed.
    float lip=-heel;
    if(abs(lip)<.223){
      float bed=c.high*rest*(.17+.34*breath)+end;
      float broad=dLobe((x+.052)*7.);
      vec2 h=vec2(x-.22*lip,lip);
      vec4 f=forgeFlow(vec2(25.*x+c.s,18.*lip-.483*t)+air.xz);
      float stems=lip-.056*(f.b-.42);
      col+=broad*bed*copper*dLobe(stems*22.)*(.15+.58*f.r);
      col+=broad*(end+.51*bed)*electrum*edgeLight(stems,.0014)*f.a;
      float sparks=motes(h*vec2(49.,28.)-vec2(.49,1.12)*t+c.s,1.97,.44,t);
      col+=2.34*sparks*broad*(end+1.13*bed)*electrum*dLobe((lip-.052)*12.);
    }
    col+=copper*end*dSoft(8.*foot)*(.11+.53*air.x);
    col=impression(col,vec2(x,foot),c,copper,grain,end+.27*drift,.76);
    col=col/(1.+.24*max(vec3(.0),col-.71));
    col=strike(col,p,c,copper,.21,grain,contact+.41*end);
    return col*(.23+.77*smoothstep(.04,.155,y));
  }
`;export{x as verdict};
