import{bamboo as e}from"./calm-CnI2BNmc.js";import{s as l}from"./sky-B-BaR0YR.js";import{t}from"./tide-CYgNxkNN.js";import"./response-Bv-IGOh-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const w=e+l+t+`
  const vec3 lapis=vec3(.069,.244,.856);
  const vec3 ice=vec3(.27,.741,1.18);
  const vec3 gleam=vec3(1.05,1.14,1.18);
  const vec3 blueNight=vec3(.005,.018,.069);

  // Inclined, dusty star cluster. Windings via the double angle to keep
  // the poles and both sides of the reflection continuous.
  vec3 cluster(vec2 p,Cast c,float burst){
    vec2 q=spin2(-.31-.11*sin(c.s))*p;
    q.y*=1.88;
    float r=length(q);
    float turn=.081*c.t-3.56*sqrt(r+.013);
    vec2 whorl=spin2(turn)*q;
    vec2 z=whorl/max(.009,r);
    vec4 dust=dTap(whorl*9.+c.s);
    vec4 fine=dTap(whorl*33.+dust.zw*1.72);
    float arc=.5+.46*(z.x*z.x-z.y*z.y);
    float streak=smoothstep(.31,.93,.51*arc+.26*dust.r+.38*fine.w);
    float veil=(.48+.44*dust.g+.21*fine.z)*dSoft(2.38*r);
    float plane=dSoft(q.y*9.);
    float nebula=veil*(.21+1.48*streak*streak);
    vec3 cloud=mix(lapis,ice,arc*.68+.21*dust.b)*nebula;
    cloud+=night(whorl*.33,.55*c.t,c.s,ice,gleam)*(.14+.93*veil);
    cloud+=gleam*dSoft(34.*r)*(.66+burst)+silk*glint(q,.042+.033*burst)*1.26;
    return cloud+ice*plane*dSoft(5.*q.x)*(.24+.55*burst);
  }

  vec3 beadSky(vec3 col,vec2 p,vec2 lens,Cast c,float load,float returning){
    vec2 d=p-lens;
    float radius=roomScale()*(.034+.012*c.full+.017*c.high);
    float release=.078*load-.044*returning;
    radius*=.69+.31*smoothstep(.27,.86,c.t)+release;
    vec2 q=d/radius;
    float l=length(q);
    float veil=dSoft(l*.58);
    float t=c.t;
    vec4 curl=billow(vec2(p.x*9.+c.s,p.y*19.),.27*t);
    float rays=smoothstep(.32,.81,.52*curl.r+.48*curl.w);
    col+=moss*(.15+veil)*(.31+.58*rays)*(.6+.4*c.full);
    col+=ice*(.26+.61*load+.55*returning)*veil*(.14+.53*rays);
    if(l<1.18){
      float e=pixel/radius;
      float depth=sqrt(max(.0,1.-dot(q,q)));
      vec3 normal=vec3(q,depth);
      vec3 refraction=refract(vec3(.0,.0,-1.),normal,.752);
      vec2 focus=q+refraction.xy*(.72+depth*.46);
      float fres=1.-depth;
      float roll=dot(normal,vec3(-.52,.73,.442));
      float spec=smoothstep(.949,1.,roll);
      float crown=edgeLight(l-1.,.015+e*.35);
      float film=edgeLight(l-.894,.016+.16*e)*dLobe((q.y+.76)*5.);
      float luster=dSoft(18.*(l-.92))*(.33+.66*abs(roll));
      float flare=smoothstep(.28,.88,t);
      vec3 lensCol=mix(blueNight,moss,.12+.21*depth)+lapis*.06;
      lensCol+=cluster(focus,c,load+.69*returning)*(.14+.32*c.full+.39*c.high)*flare;
      lensCol+=ice*(.08+.19*c.full)*fres*fres;
      lensCol+=celadon*(.23+.69*spec)*luster+silk*film*.79;
      lensCol+=gleam*(.82*spec+.47*crown)+jade*.25*veil*load;
      lensCol+=jade*dSpot((q-vec2(.21,-.57))*vec2(2.1,4.4))*(.33+.58*returning);
      float appear=smoothstep(.14,.64,t);
      col=mix(col,lensCol,appear*dFall(1.-e,1.+e,l));
      col+=gleam*appear*crown*(.17+.57*load+.24*returning);
    }
    float shine=glint(d,.006+.009*load);
    col+=gleam*shine*(.61*load+.72*returning);
    // Reflected green light stays attached to the underside of the glass.
    col+=ice*dSpot(d*vec2(7.,199.))*(.057+.36*load+.22*returning);
    col+=jade*dLobe(110.*(d.y+.81*radius))*dSoft(d.x*11.)*(.04+.17*returning);
    return col;
  }

  // The same radial travelling slope both displaces and lights the image.
  vec3 pool(vec2 p,Cast c,float phase,float hitX,float sourceX,float light){
    float h=ground()-.042;
    vec2 local=vec2(p.x,p.y-h);
    float z=.205/max(.072,.205-local.y);
    vec2 plane=vec2(p.x,local.y*2.87)*z;
    vec2 offset=plane-vec2(hitX,.0);
    float dist=length(offset);
    vec4 wash=dTap(plane*vec2(8.,26.)+vec2(c.s,.247*c.t));
    vec4 fine=dTap(plane*vec2(29.,89.)+.82*wash.yz+vec2(.075*c.t,.41*c.t));
    float slope=(wash.x-.5)+.41*(fine.g-.5);
    float time=phase-dist*1.63;
    float power=impulse(c)*rankPower(c);
    float wake=envelope(time-.063,.084,.54)*smoothstep(.0,.031,phase)*power;
    float wave=sin(43.*time+1.24*slope)*wake;
    float caustic=dLobe((time-.037)*37.)+.47*dLobe((time-.181)*40.);
    float shimmer=.66+.63*wash.y;
    vec2 r=vec2(p.x-sourceX,local.y*3.2);
    r+=vec2(.009,.043)*slope+vec2(.011,.036)*wave;
    float core=dLobe(length(r)*16.);
    float spread=smoothstep(.0,.31,time)*dFall(.68,1.52,time)*power;
    float opened=smoothstep(1.24,1.85,c.t)*c.high;
    float resolve=.11+.16*c.full+.58*spread+.51*opened;
    float lens=dSoft(r.x*15.);
    vec3 col=mix(deep,blueNight,.48+.27*wash.g)+moss*(.051+.11*wash.w+.079*abs(slope));
    col+=jade*lens*(.11+.54*abs(slope))*(.31+.42*light+.26*opened);
    col+=ice*(.13+.61*spread)*core;
    if(abs(local.y)<.125){
      vec2 image=r*vec2(2.85,-2.9);
      col+=cluster(image,c,spread)*resolve*shimmer*dFall(.088,.125,abs(local.y));
    }
    // Refraction breaks the reflected caustic into highlights, tied to
    // the slope of the water rather than to the screen.
    float basin=length(r)+.026*slope;
    float band=edgeLight(basin-.146,.0032)+.34*edgeLight(basin-.126,.002);
    float bright=smoothstep(.42,.85,fine.y+.29*slope+.23*wave);
    col+=mix(ice,jade,bright)*band*(.09+.51*bright)*opened;
    col+=gleam*bright*dDust(r*vec2(1.,2.),51.,c.t,.12)*resolve*dLobe(6.*basin);
    float rough=.16+.74*fine.x+.24*wash.g;
    col+=mix(jade,gleam,.31+.35*caustic)*wake*(.23+1.04*caustic)*rough;
    col+=ice*glint(plane-vec2(hitX,.0),.027)*envelope(phase,.06,.22)*power;
    return impression(col,vec2(p.x,p.y-ground()+.007*slope+.012*wave),c,
      jade,.34+.61*fine.g,.47*wake+.21*light,.89-.72*core);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    float beat=beatTime(c);
    float k=c.s;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    p.x*=mix(-1.,1.,step(.5,uSeed));
    float drop=beat-1.33;
    float power=impulse(c)*rankPower(c);
    float load=power*envelope(beat-.61,.38,.59);
    float reply=power*envelope(drop-.56,.17,.64);
    float high=horizon();
    vec2 lens=vec2(.031*uAspect*sin(k),high);
    float hit=-shoulder();
    float impact=ground()-.042;
    float tip=high-.061*roomScale();
    float fall=sat((beat-.55)/.78);
    float ball=tip-(tip-impact)*fall*fall;
    float yolk=smoothstep(.17,.6,beat)*dFall(1.319,1.36,beat);
    float receive=power*envelope(drop-.64+.59*(high-p.y),.18,.53);
    vec4 n=dTap(vec2(19.*p.x+k,p.y*12.-.097*t));
    vec3 col=blueNight+moss*(.047+.145*n.g);
    col+=night(p,.57*t,k,ice,gleam)*(.18+.19*c.full);
    float side=abs(p.x)-abs(hit);
    float beam=dSoft(side*61.);
    col+=jade*(.24+n.g)*beam*(.093+.51*receive);
    if(p.y>high-.31){
      vec3 sky=beadSky(col,p,lens,c,load,reply);
      vec2 a=vec2(.5*uAspect-abs(p.x),p.y-1.);
      if(a.x<.19&&p.y>tip-.186&&c.full>.5){
        float right=step(.0,p.x);
        vec2 branch=a+vec2(.016+.023*right,.035*right);
        vec3 leaves=shoot(sky,branch,k+right*3.7,t,.63+.84*load+.68*reply);
        sky=mix(sky,leaves,dFall(.139,.19,a.x)*dFall(.108,.185,tip-p.y));
      }
      vec2 stem=vec2(-.52*uAspect,tip+.097);
      sky=blade(sky,p,stem,vec2(hit,tip),.012,.009,k,.58+load);
      col=mix(col,sky,smoothstep(high-.31,high-.145,p.y));
    }
    if(p.y<ground()+.095){
      vec3 water=pool(p,c,drop,hit,lens.x,load+reply);
      col=mix(col,water,dFall(ground()+.039,ground()+.095,p.y));
    }
    // A hanging highlight stretches under gravity. It is extinguished at
    // the first contact, including on the quieter subsequent drops.
    if(yolk>.0){
      vec2 q=vec2(p.x-hit,(p.y-ball)/(1.+1.48*fall));
      float size=.004+.0024*c.high;
      float d=length(q);
      float shell=edgeLight(d-size,.00083)*.83+dLobe(790.*d)*.42;
      col+=yolk*(celadon*shell+gleam*glint(q-vec2(-.002,.002),.0036)+ice*dSpot(q*59.)*.59);
    }
    col+=ice*beam*dLobe(15.*(p.y-ball))*yolk*.24;
    col=strike(col,p,c,jade,.247,n.x,receive);
    return col*(.21+.79*smoothstep(.04,.16,p.y));
  }
`;export{w as dew};
