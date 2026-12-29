import{d as e}from"./response-D8Er_AZL.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-D_rG7Lfl.js";import"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-VzZSoJ5B.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D6Rap6bt.js";import"./ProofRedraw-DtKgzPQi.js";const o=e+`
  const vec3 moss=vec3(.029,.47,.32);
  const vec3 jade=vec3(.158,.925,.636);
  const vec3 celadon=vec3(.724,1.028,.821);
  const vec3 silk=vec3(1.056,1.014,.769);
  const vec3 pine=vec3(.004,.046,.066);
  const vec3 deep=vec3(.006,.020,.047);
  float disk(vec2 p,float r){return dFall(r-pixel,r+pixel,length(p));}

  // Attached leaves. The taper, arch and surface lighting have a common
  // midrib; the stalk end stays fixed even when a blade turns.
  vec3 blade(vec3 col,vec2 p,vec2 stalk,vec2 tip,float bow,float breadth,float k,float lit){
    vec2 v=tip-stalk;
    float l=inversesqrt(max(dot(v,v),.00001));
    vec2 d=p-stalk;
    float x=dot(v,d)*l*l;
    if(x<.0||x>1.)return col;
    float arch=4.*x*(1.-x);
    float h=dot(d,vec2(-v.y,v.x))*l-arch*bow*(.65+.58*x);
    float w=breadth*arch*(1.25-.49*x);
    if(abs(h)>w+pixel)return col;
    float a=h/max(w,.0001);
    float u=x-.116*abs(a)+.027*a;
    float vein=dLobe(5.1*sin(33.*u+k));
    float rib=edgeLight(h,.00042);
    float side=smoothstep(-.12,.048,a)*(.5+.3*x);
    float rim=edgeLight(w-abs(h),.00054);
    float gloss=dLobe(6.*(x-.64-.19*sin(k)-a*.27));
    vec3 leaf=pine*.53+moss*(.04+.29*side+.12*gloss)*lit;
    leaf+=jade*lit*(.047*vein+.15*rib+.31*rim*(.49+.47*a)+.15*gloss*side);
    return mix(col,leaf,dFall(w-pixel*.72,w+pixel*.72,abs(h)));
  }
  vec3 shoot(vec3 col,vec2 p,float k,float t,float lit){
    // A receding twig enters from an upper corner.
    float a=.099+.019*sin(k);
    float sway=.0038*sin(t*.86+k);
    float u=p.x/a;
    float h=p.y+.38*p.x+.041*u*u;
    float stem=dFall(.0,pixel+.0021*(1.-sat(u)),abs(h))*dFall(.91,1.,u);
    col=mix(col,vec3(.009,.078,.063),stem);
    for(int j=0;j<5;j++){
      float i=float(j);
      float f=.11+.189*i;
      vec2 b=vec2(f*a,-.38*f*a-.041*f*f);
      float phi=k+2.57*i;
      float hand=mod(i,2.)*2.-1.;
      vec2 v=vec2(.049+.027*sin(phi)+hand*.033,-.064+.046*hand+.023*cos(phi)+sway);
      col=blade(col,p,b,b+v,.017+.01*cos(phi),.008+.0027*sin(phi),phi,lit*(.7+.26*cos(phi)));
    }
    return col;
  }

`,x=o+`  vec3 canopy(vec2 p,vec2 moon,Cast c,float bloom){
    vec2 q=p-moon;
    vec4 fog=billow(vec2(6.*p.x,14.*p.y)+vec2(c.s,.0),.22*c.t);
    float dist=length(q);
    float veil=smoothstep(.35,.84,fog.r+.14*fog.g);
    float halo=dSoft(dist*11.46);
    vec3 col=mix(deep,vec3(.008,.163,.157),(.24+.87*fog.z)*(.36+.64*halo));
    col+=moss*(.34+.78*halo)*veil*(.41+.4*bloom);
    col+=jade*halo*(.25+.37*bloom)*(.47+.53*veil);
    float sun=(.042+.003*sin(c.s))*clamp(6.17*(1.-uCard.w),.81,1.);
    float clear=smoothstep(1.02,1.99,c.t)*c.high;
    float local=dist/sun;
    float pass=dFall(.18,.92,fog.g+.5*veil-.22*clear);
    float sheen=.11*c.full+.89*clear;
    if(local<1.2){
      vec4 face=billow(q*41.+c.s,.0);
      float maria=smoothstep(.27,.65,.63*face.w+.37*face.y+.074*face.x);
      float rim=edgeLight(dist-sun,.00146);
      float limb=sqrt(max(.0,1.-local*local));
      float angle=.48*limb+.34+.16*q.y/sun-.13*q.x/sun;
      vec3 pearl=mix(vec3(.21,.56,.47),silk,.23+.52*maria+.36*angle);
      pearl+=silk*rim*(.61-.25*q.x/sun);
      col=mix(col,pearl,disk(q,sun)*sheen*(.68+.32*pass));
    }
    col+=silk*(.089*halo+.27*dSoft(86.*(dist-sun)))*clear;
    col+=celadon*(.044+.17*sheen)*dSpot(q*vec2(8.,33.))*(.56+.44*pass);
    float ray= q.x/(.35-q.y);
    vec4 shafts=dTap(vec2(13.*ray+c.s+.067*c.t,.23*ray));
    float beams=.48*shafts.y+.52*dTap(vec2(39.*ray-.031*c.t,c.s)).r;
    col+=jade*beams*beams*dLobe(ray*1.96)*smoothstep(.0,.23,-q.y)*(.21+.84*clear);
    // Distant forested banks occlude the mist. The trunks never scroll.
    float slope=abs(p.x)/uAspect;
    vec4 cliff=dTap(vec2(p.x*35.+c.s,1.1));
    float cut=.676+.38*slope*slope+.061*(cliff.z-.56)+.013*(dTap(vec2(141.*p.x,c.s)).r-.5);
    float rim=dFall(cut-.006,cut+.006,p.y);
    col=mix(col,pine*.84+moss*(.09+.12*fog.y),rim*.83);
    col+=celadon*.15*dLobe(38.*(p.y-cut-.017))*veil;
    return col;
  }

  vec3 mirrorWater(vec2 p,float z,float pond,vec2 point,float age,Cast c){
    float k=c.s;
    float calm=smoothstep(.05,.91,age);
    // The background swell settles after the first wave. New drops disturb
    // a smaller area. The trees and reflected light stay in the same place.
    float depth=max(.041,pond-p.y+.074);
    float zoom=.158/depth;
    vec2 s=vec2(p.x*zoom,zoom*.24);
    vec2 hit=vec2(point.x,.24)*(.158/(pond-point.y+.074));
    float dist=length(s-hit);
    float elapsed=age;
    if(c.t>3.1)elapsed=mod(c.t-3.10,5.85+.51*sin(k))-.98;
    float wd=dist-.664*elapsed;
    float wake=dLobe((wd+.036)*11.)*smoothstep(.0,.15,elapsed)*dFall(.7,1.39,elapsed);
    float power=(c.t<3.1?1.:.48)*(.56+.23*c.full+.21*c.high);
    vec2 rc=s*vec2(13.,64.)+k;
    vec4 n=dTap(rc+vec2(.026*c.t,.22*c.t));
    vec4 micro=dTap(rc*vec2(4.1,3.51)+.61*n.wy+vec2(.21*c.t,-.32*c.t));
    float ripple=(n.z-.5)+.33*(micro.x-.5);
    float wave=sin(119.*wd+2.2*(n.z-.5)) * wake * power;
    float tilt=(.106-.049*calm)*ripple+.031*wave;
    float axis=p.x-z+.44*tilt;
    float pool=point.y-.019;
    float y=(p.y-pool)*2.4+tilt;
    float g=dSoft(axis*12.)*dLobe(y*6.3);
    float shine=dFall(.034,.047,length(vec2(axis,y)));
    float path=dSoft(axis*24.)*smoothstep(.04,.49,abs(ripple)+.25*wave);
    float open=smoothstep(.04,.69,age-.34*dist);
    float crest=edgeLight(wd+.0017*ripple,.0023)+.33*edgeLight(wd+.033,.002);
    float lines=(.69+.44*n.w)*dLobe(wd*37.)+.275*dLobe((wd+.069)*41.);
    float relief=crest*(.82+.47*n.x)+.68*lines+.28*abs(wave);
    float foam=(.17+.83*n.x)*(.41+.59*micro.y);
    vec3 col=mix(deep,pine,.34+.65*n.r)+moss*(.064+.105*n.g+.088*ripple);
    col+=jade*(.14*g+.087*path+.19*abs(tilt)*5.)*(.3+.7*c.full);
    // A clouded sky casts a broken reflection at the lower tiers.
    // A resolved moon below requires the actual disk to be clear above.
    float mirror=c.high*smoothstep(1.02,1.99,c.t);
    float image=shine*mix(.085+.27*abs(ripple),1.,mirror);
    col+=mix(jade,silk,.71*image)*(.34+.63*mirror)*open*(.46*g+.95*path+.98*image);
    col+=mix(jade,celadon,.34+.42*n.g)*relief*wake*power*(.22+1.31*foam);
    col+=silk*smoothstep(.51,.72,foam+.18*g)*(.22*path+.7*shine+.84*power*wake)*open;
    // Refract the impression by the exact slope used for the moon.
    // Leave a dark channel under its specular path, including the ripple.
    float kick=.56*relief*wake+.44*dLobe(7.*wd)*smoothstep(.0,.08,elapsed);
    vec2 caustic=p-vec2(-.21*tilt,ground()-.28*tilt);
    col=impression(col,caustic,c,jade,.27+.82*n.y,kick,
        (.87+.28*micro.g)*(1.-.76*open*shine));
    float drop=abs(elapsed);
    vec2 impact=vec2(p.x-point.x,(p.y-point.y)*2.74);
    float touch=dLobe(11.*drop);
    float ring=length(impact)-.195*max(elapsed,.0);
    col+=jade*dSpot(impact*30.)*touch*.89;
    col+=silk*(edgeLight(ring,.0021)*(.46+.54*micro.x)+
          dSpot(impact*137.)*.91)*touch*1.64;
    return col;
  }
  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    p.x*=mix(-1.,1.,step(.5,uSeed));
    vec2 moon=vec2(.058*uAspect*sin(c.s),max(headroom()+.011,.5*(1.+uCard.w)));
    float bank=ground();
    vec2 hit=vec2(-(.5-.51*uCard.x)*uAspect,bank-.028);
    float age=t-1.11;
    float waveTime=age;
    if(t>3.1)waveTime=mod(t-3.1,5.85+.51*sin(c.s))-.98;
    float answer=envelope(waveTime-.47,.38,.97);
    float glow=(.24+.34*c.full+.42*c.high)*(.52+.42*answer+.16*c.first);
    vec3 col=pine*(.27+.78*glow);
    vec4 mist=dTap(vec2(7.3*p.x+c.s,p.y*15.-.13*t));
    float shore=bank+.075;
    float stems=dTap(vec2(99.*p.x+c.s,.5)).b;
    col+=moss*(.17+.27*glow)*(.14+.58*mist.g+.16*stems);
    float lit=waveTime-.56*(p.y-hit.y)-.35*abs(p.x-hit.x);
    col+=jade*(.29+.72*c.high)*dLobe(5.7*lit)*dLobe(5.*(abs(p.x)-.51*uAspect))*(.13+.87*mist.y)*(.47+stems);
    if(uv.y>.42)col=mix(col,canopy(p,moon,c,glow),smoothstep(.42,.72,p.y)*(.53+.47*c.full));
    if(uv.y<shore)col=mix(col,mirrorWater(p,moon.x,shore,hit,age,c),dFall(shore-.058,shore,p.y));
    float tip=moon.y-.078;
    if(p.y>tip-.128){
      vec2 a=vec2(.5*uAspect-abs(p.x),p.y-.994);
      float right=step(.0,p.x);
      if(a.x<.224 && c.full>.5){
        vec2 branch=vec2(a.x+.019+.028*right,a.y+.058*right);
        vec3 leaves=shoot(col,branch,c.s+right*2.8,t,glow);
        col=mix(col,leaves,dFall(.175,.224,a.x)*dFall(.0,.19,-p.y+tip));
      }
      vec2 end=vec2(hit.x,tip);
      vec2 stem=vec2(-.5*uAspect-.009,tip+.105);
      vec2 base=mix(stem,end,.38)+vec2(.006,.008);
      col=blade(col,p,stem,base,.008,.004,c.s,glow);
      col=blade(col,p,base,end,.009,.010,c.s+3.,.69+glow);
      col=blade(col,p,base,base+vec2(.063,-.037),.011,.008,c.s+1.,glow);
    }
    // Brief refraction in the release droplet, then a single impact.
    if(waveTime<.02){
      float progress=sat(1.+waveTime/.69);
      vec2 d=p-vec2(hit.x,mix(tip-.004,hit.y,progress*progress));
      float envelopeDrop=smoothstep(-.976,-.66,waveTime)*dFall(-.021,.012,waveTime);
      d.y/=1.+1.49*progress;
      float l=length(d);
      vec3 pearl=celadon*(.73*edgeLight(l-.0034,.00072)+.22*dLobe(l*366.));
      pearl+=silk*glint(d+vec2(.001,-.001),.003)*1.71+jade*.58*dSpot(d*75.);
      col+=pearl*envelopeDrop;
    }
    float dust=motes(p*vec2(19.,18.)+vec2(.037*t+c.s,-.132*t),1.1,.835,1.47*t);
    col+=silk*dust*c.full*(.24+.54*glow)*smoothstep(.21,.57,uv.y);
    col=strike(col,p,c,jade,.422,mist.g,.38*answer);
    return col*(.23+.77*smoothstep(.027,.162,uv.y));
  }
`;export{o as bamboo,x as calm};
