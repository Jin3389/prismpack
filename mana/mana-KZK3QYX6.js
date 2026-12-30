import{a as de,b as tt}from"./part-N4JE4MQL.js";import{A as Bt,B as qt,C as Ht,D as ta,E as Vt,F as zt,G as aa,a as H1,b as At,c as V1,d as z1,e as G1,f as N1,g as $e,h as U1,i as et,k as It,l as Q1,m as O1,n as K1,o as j1,p as Z1,q as X1,r as W1,s as Y1,t as J1,v as _1,w as at,x as $1,y as ea,z as Dt}from"./part-ZUDLCE6G.js";import{a as ra,c as oa,e as ia,f as sa,g as na}from"./part-NMWUKUB5.js";import{A as ne,B as qe,C as E1,D as ve,E as Y,F as Ft,G as L1,H as F1,I as R1,J as C1,K as fe,L as A1,M as I1,O as He,P as D1,Q as Rt,R as Ct,S as B1,T as q1,a as g1,b as v1,c as b1,e as X,f as se,g as Lt,h as y1,i as Je,j as x1,k as Ee,l as N,m as _,n as k1,o as F,p as w1,q as T1,r as W,s as te,t as S1,u as M1,v as ge,w as _e,x as C,y as G,z as P1}from"./part-LFO5RIDC.js";import{a as u}from"./part-K4CUX6EG.js";var la=`
uniform sampler2D uMetal;
uniform vec2 uAngle, uSpan;
uniform float uCentre,uLift,uExit,uTear,uPhase;
varying vec2 vUv;
float dust(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 spectrum(float k){return .5+.5*cos(k+vec3(.0,2.1,4.2));}
void main(){
  vec2 p=vec2(vUv.x,1.-vUv.y);
  vec2 q=(p-vec2(.5,uCentre))/uSpan;
  float a=uAngle.x;
  float vignette=1.-smoothstep(.1,1.,length(q*vec2(.84,.64)));
  vec3 c=vec3(.024,.029,.042)+vec3(.09,.088,.092)*vignette;
  float light=exp(-9.*length((p-vec2(.075,.065))*vec2(1.,1.6)));
  c+=light*vec3(.32,.226,.16);
  vec2 lampUV=vec2(p.x*.91,p.y*.94);
  vec3 lamp=texture2D(uMetal,vec2(lampUV.x,1.-lampUV.y)).rgb;
  float lampMask=(1.-smoothstep(.32,.42,lampUV.x))*(1.-smoothstep(.101,.153,lampUV.y));
  c=mix(c,lamp,lampMask);
  float s=q.y-q.x*(.62+.18*a)-.025+.09*uAngle.y+.005*sin(q.x*18.);
  float beam=exp(-240.*s*s)+.31*exp(-29.*s*s)+.3*exp(-1300.*pow(abs(s-.032),2.));
  float caustic=exp(-50.*s*s)+.5*exp(-155.*pow(abs(s+.12),2.));
  c+=vec3(.39,.37,.35)*beam*(1.-smoothstep(-.5,-.12,q.x));
  c+=caustic*smoothstep(.08,.6,q.x)*(.024+.24*spectrum(s*17.+1.8*a+3.));

  float grain=dust(gl_FragCoord.xy)-.5;
  c+=vec3(.32,.32,.34)*exp(-96.*s*s)*smoothstep(.17,.72,q.x)*.23;
  c+=grain*.019;
  c+=uTear*.38*exp(-13.*abs(q.y+.41))*(.4+.6*spectrum(q.x*7.+uPhase*2.));
  gl_FragColor=vec4(c,1.-smoothstep(.02,.82,uExit));
}`;var rt=class{constructor(t){u(this,"target",new w1(1,1,{depthBuffer:!1,minFilter:X}));u(this,"scene",new ve);u(this,"plate");u(this,"dirty",!0);u(this,"texture",this.target.texture);u(this,"screen");let a="varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",r=new ne(2,2);this.plate=new C(r,new G({uniforms:{...t,uAngle:{value:new _},uLift:{value:1},uExit:{value:0},uTear:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:a,fragmentShader:la})),this.plate.frustumCulled=!1,this.scene.add(this.plate),this.screen=new C(r,new G({uniforms:{...t,uPlate:{value:this.texture}},depthWrite:!1,depthTest:!1,vertexShader:a,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPlate,uMetal;
        uniform vec2 uSpan,uAngle;
        uniform float uCentre,uTear,uLift;
        void main(){
          vec2 q=(vec2(vUv.x,1.-vUv.y)-vec2(.5,uCentre))/uSpan;
          vec3 c=texture2D(uPlate,vUv).rgb;
          float a=uAngle.x;
          float dx=max(0.,abs(q.x+a*.035)-.41+.21*a*a);
          float dy=q.y-.506+.024*uAngle.y-.14*min(1.,uLift);
          c*=1.-.82*exp(-53.*dx*dx-300.*dy*dy);
          if(dy>.005&&dy<.27&&abs(q.x)<.54){
            vec2 r=vec2(.50+q.x*.78,.263+(dy-.021)*.54);
            vec3 ref=texture2D(uMetal,r,3.5).rgb;
            float shine=(1.-min(1.,uLift))*exp(-19.*dy)*smoothstep(.005,.04,dy)*(1.-smoothstep(.38,.54,abs(q.x)));
            c+=shine*(ref*.54+.09+.09*cos(q.x*7.+a*2.+vec3(0.,2.1,4.2)))*(.85+.15*sin(q.x*95.));
          }
          c+=uTear*(1.-smoothstep(.0,.8,uLift))*vec3(.31,.26,.2)*exp(-16.*abs(q.y+.41));
          gl_FragColor=vec4(c,1.);
        }`})),this.screen.frustumCulled=!1,this.screen.renderOrder=-10}invalidate(){this.dirty=!0}bake(t,a,r,i){if(!this.dirty||r<1||i<1)return;let o=Math.min(1.6,1060/i,800/r);this.target.setSize(Math.max(1,Math.round(r*o)),Math.max(1,Math.round(i*o)));let s=t.getRenderTarget();try{t.setRenderTarget(this.target),t.render(this.scene,a)}finally{t.setRenderTarget(s)}this.dirty=!1}dispose(){this.target.dispose(),this.screen.geometry.dispose(),this.plate.material.dispose(),this.screen.material.dispose()}};var ca=`
  bool ice=uSeries==0.&&uSerial==114.;
  bool night=uSeries==1.&&uSerial==107.;
  bool emerald=uSeries==3.&&uSerial==98.;
  bool primal=uSeries==3.&&(uSerial==96.||uSerial==97.);
  bool surf=uSeries==4.&&uSerial==111.;
  bool registeredLight=hand&&(birds||night||emerald||primal||surf);
  if(registeredLight&&birds){
    // The mosaic carries through onto the edge of the stock. Give the
    // existing pieces different normals using their hue, not a second grid.
    float frame=1.-smoothstep(23.,26.,lining);
    float wing=aperture*relief;
    float mosaic=max(frame,aperture-wing);
    float cold=art.b-art.r,leaf=art.g-.5*(art.r+art.b);
    float slope=(.73*cold+.75*leaf-.21*(artLuma-.7));
    float incidence=.68*turn-.07+.53*(pos.x-.5)+.47*(metric.y-.31)+slope;
    float flare=pkPeak(incidence,7.1);
    float shoulder=pkPeak(incidence+.09,3.4);
    float blueEdge=pkPeak(incidence-.19,10.);
    vec3 opal=mix(vec3(.6,.88,1.),vec3(1.,.91,.68),smoothstep(-.3,.2,side+cold));
    vec3 glintColor=mix(opal,prismSpectrum(.42+1.16*slope-.44*side),.35);
    vec3 shaded=art*(.79+.15*shoulder)+.16*(art-artLuma);
    vec3 lit=shaded+(1.-shaded)*glintColor*(.15*shoulder+.67*flare+.26*blueEdge);
    base=mosaic*(lit-art)*(.91+.09*ink);
    if(ice){
      // Feather blue, shadow and the pale pigment reflect at different
      // angles. No mirrored beams or travelling strip across the wings.
      float vane=smoothstep(.028,.19,cold);
      float blue=art.b-art.g;
      float hue=1.29*blue-.33*cold+.29*(artLuma-.65);
      float shift=.27*turn+.43*side+.41*(pos.x-.47);
      float sheen=pkPeak(hue+shift-.075,4.9);
      float pearl=pkPeak(shift-hue+.06,6.8);
      vec3 cobalt=art*vec3(.80,.89,.99);
      vec3 frost=mix(vec3(.45,.96,1.),vec3(.85,.83,1.),pearl);
      vec3 feather=cobalt+(1.-cobalt)*frost*(.075+.26*sheen+.105*pearl);
      accent=wing*vane*(feather-art);
    }else{
      // Red flame or yellow enamel, confined to the original pigment.
      bool fire=uSerial==115.;
      float warm=smoothstep(.14,.48,art.r-art.b)*smoothstep(.47,.85,art.r);
      float heat=fire?art.g-.64:artLuma-.8;
      float crest=pkPeak(.54*side+.26*(pos.x-.5)+.54*heat-.08,7.7);
      vec3 amber=art*(fire?vec3(.99,.78,.64):vec3(.96,.78,.51));
      vec3 pearl=fire?vec3(.99,.75,.22):vec3(1.,.99,.36);
      accent=wing*warm*(amber-art+(1.-amber)*pearl*(.07+.72*crest));
      pkTint=pearl;
    }
    pkZone=mosaic;
  }else if(registeredLight&&night){
    float sky=aperture*(1.-relief);
    // Bring back the two scales of the cosmos stock. The printed spots
    // and the smaller foil discs flare at different tilts.
    float band=pkPeak(local.x-.33*local.y+.52*turn-.23,4.2);
    vec3 orbs=pkFlecks(metric,8.,2.,uCardSeed,turn,eye.y);
    orbs+=pkFlecks(metric,22.,2.,uCardSeed+.453,turn,eye.y)*.79;
    float spots=smoothstep(.49,.74,artLuma);
    vec3 starlight=mix(vec3(.30,.85,1.),vec3(.97,.84,.56),smoothstep(-.51,.54,side+local.x));
    base=sky*((1.-art*.72)*(orbs*(.53+.47*band)+starlight*band*(.052+spots*.41))
       -art*(.14-.13*band));
    base-=sky*spots*(1.-starlight)*.23*(1.-band);
    // Preserve deep blacks. A narrow blue reflection crosses the black
    // lacquer at a different angle to the raised gold rings.
    float ring=smoothstep(.046,.21,art.r-art.b)*smoothstep(.17,.42,art.g)
                *(1.-smoothstep(.19,.36,art.r-art.g));
    float arm=length((paper-vec2(189.,236.))*vec2(1.,.96));
    float loops=length((paper-vec2(393.,347.))*vec2(.43,1.));
    ring*=1.-smoothstep(32.,39.,min(arm,loops));
    float gild=pkPeak(pos.x-.56-.51*side+.12*local.y,6.4);
    float k=local.x-.52*local.y+.41*turn-.18+.31*(artLuma-.22);
    float satin=pkPeak(k,10.)+.44*pkPeak(k+.091,31.);
    float edge=smoothstep(.21,.61,artLuma);
    float crest=smoothstep(.09,.19,art.r-art.g);
    vec3 dark=art*vec3(.72,.75,.87);
    vec3 lacquer=dark+(1.-dark)*vec3(.55,.79,1.)*satin*(.136+.32*edge);
    lacquer+=edge*(1.-lacquer)*(.05+.49*pkPeak(k-.095,16.));
    vec3 enamel=mix(lacquer,art*vec3(1.14,.91,.85),crest);
    vec3 brass=art*vec3(1.05,.79,.43)+vec3(1.,.83,.37)*(.086+.39*gild);
    float fore=(1.-smoothstep(49.,54.,paper.x))*smoothstep(176.,195.,paper.y);
    accent=max(aperture,fore)*relief*(mix(enamel,brass,ring)-art);
    pkZone=sky;
    pkTint=gold;
  }else if(registeredLight&&(emerald||primal)){
    // Black ink and metallic type have distinct reflection directions. A
    // shadow, warm midtone and short silver lip can all move over yellow ink.
    float brass=smoothstep(.06,.42,min(art.r,art.g)-art.b)*smoothstep(.31,.87,art.r);
    float jade=smoothstep(.055,.33,art.g-art.r)*smoothstep(.0,.17,art.g-art.b);
    float darkBlue=smoothstep(.01,.16,art.b-art.r)*smoothstep(.025,.14,art.g)
                    *(1.-smoothstep(.29,.7,artLuma));
    float z=metric.x+.7*metric.y;
    float axisK=z-.78+.42*side-.3*turn+.057*sin(z*7.+metric.x*4.5);
    float onyx=pkPeak(axisK,6.);
    float comb=axisK*254.+sin(9.*metric.x+metric.y*8.)*2.3+artLuma*6.;
    float depth=cos(comb)*(1.-smoothstep(1.5,3.25,fwidth(comb)));
    vec3 graphite=art*vec3(.61,.81,.81)+vec3(.15,.67,.72)*onyx*(.24+.105*depth);
    graphite+=vec3(.47,.96,1.)*pkPeak(axisK+.115,23.)*.14;
    float flare=pkPeak(metric.x-.66*metric.y-.14+.45*turn+.22*side,7.);
    vec3 gem=art*vec3(.54,.73,.83)+vec3(.56,.98,.75)*flare*(.43+.11*depth);
    gem+=vec3(.17,.23,.20)*pkPeak(axisK-.09,13.);
    base=mix((graphite-art)*darkBlue,(gem-art),jade)*(1.-brass);
    if(primal){
      bool sea=uSerial==96.;
      float blue=smoothstep(.015,.29,art.b-art.r);
      float red=smoothstep(.035,.37,art.r-max(art.g,art.b));
      float enamel=sea?blue:red;
      float wave=sea?metric.y+.035*sin(metric.x*14.+2.*side):metric.x-.47*metric.y;
      float pitch=wave-.48*side-(sea?.59:.14);
      float reflection=pkPeak(pitch,6.)+.26*pkPeak(pitch-.12,19.);
      vec3 tint=sea?vec3(.16,.81,1.):vec3(1.,.38,.13);
      base=(art*(-.14+.17*reflection)+tint*(1.-art)*(.45+.11*depth)*reflection)
         *enamel*(1.-brass)*ink;
    }
    float rollGold=.89*metric.x+.34*metric.y+.67*turn-.77+.09*sin(8.7*metric.y+side*3.);
    float shoulder=pkPeak(rollGold,4.);
    float crest=pkPeak(rollGold-.065,15.);
    float rear=pkPeak(rollGold+.21,19.);
    float stripe=pkPeak(rollGold+.46,6.3);
    float shadow=pkPeak(rollGold+.087,16.);
    vec3 bronze=art*vec3(.94,.76,.49)+vec3(.035,.014,0.);
    float reflectivity=smoothstep(.34,.95,artLuma);
    bronze*=1.-shadow*.23;
    vec3 reflection=mix(bronze,vec3(1.,.92,.43),reflectivity*(.59*shoulder+.49*stripe));
    reflection=mix(reflection,vec3(1.,1.,.91),(.27+.66*reflectivity)*(.96*crest+.76*rear));
    accent=brass*(reflection-art)*(.56+.44*smoothstep(.35,.81,artLuma));
    pkZone=max(brass,max(darkBlue,jade));
    pkTint=gold;
  }else if(registeredLight&&surf){
    // White ink against sky, blue ink inside the curls. The crests turn
    // together while the bubbles reflect on a shorter radius.
    float whiteWater=aperture*smoothstep(.12,.39,art.r)*smoothstep(.69,.94,art.b)*smoothstep(.009,.029,art.b-art.r);
    float pool=metric.x-.35*metric.y+.37*turn-.26+.068*sin(14.*metric.y+.96);
    float sea=pkPeak(pool,7.8);
    vec3 nacre=mix(vec3(.44,.83,1.),vec3(.97,.71,1.),.5+.5*sin(pool*9.+side*5.));
    vec3 wave=art*mix(vec3(.72,.88,.98),vec3(.94,.98,1.),sea);
    wave+=nacre*(.28*sea+.25*pkPeak(pool-.14,22.));
    base=whiteWater*(wave-art)+art*(.019*grain);
    // Resolve the two tones of the pink board in its own coordinates.
    // In the clearcoat the long key reflection moves across the camber,
    // the more concentrated highlight travels along the length.
    float board=aperture*relief*smoothstep(.067,.137,art.r-art.g);
    vec2 d=(paper-vec2(338.,342.))/150.;
    float along=dot(d,vec2(.928,-.372));
    float across=dot(d,vec2(.372,.928))+.034*along*along;
    float bend=across+.073*side+.023*turn+.023;
    float lengthwise=along-.73*turn+.24*side;
    float shine=pkPeak(bend,28.)*pkPeak(lengthwise,1.64);
    float tip=pkPeak(lengthwise+.21,5.7);
    float lower=smoothstep(.20,.31,art.r-art.g);
    vec3 resin=art*mix(vec3(1.02,.76,.93),vec3(.89,.66,.85),lower);
    resin+=vec3(.06,.10,.09)*pkPeak(lengthwise,2.);
    vec3 coat=mix(resin,vec3(1.,.985,.99),min(1.,1.17*shine+tip*.64));
    accent=board*(coat-art);
    pkZone=max(board,whiteWater);
  }
`;var fa=`
  vec2 mm=(pos-.5)*vec2(.716,1.);
  vec2 gaze=tilt*vec2(.96,1.);
  float travel=length(gaze);
  float ink=dot(art,vec3(.252,.661,.087));
  vec2 normal=(registration.rg*255.-128.)/127.;
  float relief=length(normal);
  vec3 primary=vec3(0.),accent=vec3(0.);
  if(uSurface.x>3.5){
    // Registered lacquer and gold, including the deliberate gap at the spire.
    float a=registration.b;
    float ring=smoothstep(.10,.32,art.r-art.b)*smoothstep(.045,.19,art.g-art.b)*smoothstep(.25,.59,art.g);
    float fur=smoothstep(.50,.85,a)*(1.-ring);
    if(fur>0.){
      vec2 p=gaze*.89+mm*.26;
      vec2 v=p+normal*1.24;
      float ct=inversesqrt(1.+dot(v,v));
      float view=smoothstep(.115,.52,travel);
      float lift=smoothstep(.045,.39,relief);
      float rim=exp2(-foilSq((ct-.761)/.049));
      float glint=exp2(-foilSq((ct-.819)/.019));
      float lip=exp2(-foilSq((ct-.796)/.010));
      float thickness=.05*sin(mm.x*15.+mm.y*9.)+.14*normal.x-.11*normal.y;
      float delay=(1.-ct)*2.24+.31*gaze.y-.21*gaze.x+thickness;
      vec3 sheen=.5+.5*cos(6.283185*(delay+vec3(.32,.0,-.235)));
      sheen=mix(sheen,vec3(.32,.81,.97),.19);
      float dark=1.-smoothstep(.06,.47,ink);
      float lobe=view*(.18+.82*lift);
      float fresnel=(.17+.53*rim)*rim;
      float peak=glint*(.115+.12*lift)+.36*lip;
      vec3 light=(sheen*fresnel+peak*vec3(.78,.93,1.))*lobe*(1.-.21*dark);
      float edge=exp2(-foilSq((ct-.715)/.041));
      float foot=max(0.,-dot(normal,p))*.22*view+lobe*edge*.23;
      vec3 base=art*(1.-foot);
      vec3 c=base+(1.-base)*light+.18*light*ink;
      primary=(clamp(c,0.,1.)-art)*a*mix(.90,1.,dark)*fur;
    }
    if(a>.003&&ring>0.){
      vec2 v=tilt*vec2(.95,1.)+(pos-.5)*.88+normal*1.59;
      vec2 r=vec2(v.x+.32*v.y,v.y-.47*v.x);
      float bar=exp2(-foilSq((r.x-.11)/.26));
      float edge=exp2(-foilSq((r.x-.01)/.057));
      float bounce=exp2(-foilSq((r.y+.29)/.18));
      float dark=exp2(-foilSq((r.x+.31)/.29))+.58*exp2(-foilSq((r.y-.34)/.26));
      vec3 c=art*(vec3(.93,.89,.82)-dark*vec3(.17,.24,.22));
      vec3 gold=mix(vec3(1.,.83,.54),vec3(1.,.96,.78),.82);
      vec3 light=gold*(.53*bar+.43*bounce)+vec3(1.,.94,.80)*.73*edge;
      vec3 alloy=c+(1.-c)*(1.-exp2(-2.18*light))*vec3(.98,.95,.83);
      accent=(alloy-art)*(a*ring*.94);
    }
    pkZone=a;
    color=art+(uCompare==2?accent:uCompare==1?primary:primary+accent);
  }else{
    float protect=smoothstep(.04,.265,ink)*(1.-.72*smoothstep(.78,.988,ink))*stroke;
    // The regular two-channel plate holds ink density and coating coverage,
    // unlike the high-resolution normals on the lacquer edition.
    float tooth=smoothstep(.04,.36,abs(die.r-.5));
    vec2 key=gaze+vec2(.37*(die.r-.5),.22*(die.g-.9));
    protect*=.47+.53*die.g;
    // Silky, lightly inked planes retain the broad reflection. Fine ridges
    // fall away progressively there so eyes and pale fur remain legible.
    float ridges=(1.-.63*smoothstep(.45,.79,ink))*(.72+.28*tooth);
    float grazing=dot(vec2(dFdx(ink),dFdy(ink)),gaze/(.24+travel));
    float bevel=clamp(4.*grazing,-.42,.42);
    if(uSurface.x<1.5){
      // VMAX. A fluid diffraction field and an independently lit ridged die.
      vec2 flow=mm+vec2(.042*sin(13.*mm.y),.054*sin(9.*mm.x+3.*mm.y));
      float arc=length(flow+vec2(.29,.18))+.14*flow.y;
      float pitch=arc*62.+.22*sin(16.*flow.y)+.63*die.r;
      float aa=1.-smoothstep(.21,.49,fwidth(pitch));
      float sweep=arc*9.+flow.x*3.5+6.*key.x-3.*key.y;
      float hue=flow.x*.94+arc*.79-.57*key.x+.38*key.y;
      vec3 spectrum=.5+.5*cos(6.283185*(hue+vec3(.0,.33,.64)));
      float crest=.5+.5*cos(sweep);
      primary=(spectrum*(.079+.238*crest)-art*(.065+.113*crest))*(.74+.29*tooth);
      float line=cos(6.283185*pitch+gaze.y*3.8-gaze.x*1.7);
      float graze=.5+.5*cos(arc*12.-gaze.y*6.5+gaze.x*2.1);
      accent=white*(line*.059*aa*ridges*(.24+.92*graze)+bevel*.33)+
        (.042+.087*tooth)*graze*(1.-art)*mix(white,spectrum,.24);
    }else if(uSurface.x<2.5){
      // VSTAR. Fixed facets exchange a cool reflection at different angles.
      // Only the lemon / ochre ink and the relief crests get a warm return.
      vec2 cut=vec2(mm.x*.88+mm.y*.48,mm.x*.48-mm.y*.88);
      vec2 uv=vec2(cut.x+.4*abs(cut.y),cut.y-.43*abs(cut.x));
      vec2 facet=abs(fract(uv*vec2(8.,5.)+.3)-.5);
      float normalX=smoothstep(.32,.68,facet.x+facet.y)*2.-1.;
      float facetTilt=key.x*.82+key.y*.42+cut.x*.94+normalX*.155+.21*cut.y;
      float flash=pkPeak(facetTilt-.05,4.7);
      float returnLight=pkPeak(facetTilt+.36,5.4);
      vec3 silver=mix(vec3(.55,.70,.91),vec3(.98,.99,1.),flash);
      primary=(silver*(.065+.228*flash+.09*returnLight)-art*(.127+.06*returnLight))*(.82+.26*tooth);
      float gold=smoothstep(.06,.31,art.r-art.b)*smoothstep(.04,.23,art.g-art.b);
      float flute=(uv.x-.32*abs(uv.y))*74.;
      float fine=1.-smoothstep(.18,.49,fwidth(flute));
      float line=cos(flute*6.283185+3.*gaze.y);
      float fire=pkPeak(gaze.y-.35*gaze.x+normalX*.28+cut.y,5.4);
      vec3 alloy=vec3(1.,.78,.34);
      accent=mix(white,alloy,.6+.4*gold)*(.078*line*fine*ridges*(.31+fire)+bevel*.47)+
        gold*(alloy*(.13+.30*fire)-art*.19)*(1.-.43*smoothstep(.46,.80,ink));
    }else{
      // Full-art supporters. Soft anisotropic satin on the coat and backdrop,
      // with a much smaller weave on exposed skin and fine printed strokes.
      float flesh=smoothstep(.01,.115,art.r-art.b)*smoothstep(.08,.32,ink)*
        (1.-smoothstep(.12,.28,art.r-art.g));
      float cloth=(1.-.83*flesh)*(.95-.48*smoothstep(.46,.92,ink));
      float fold=mm.x+.155*sin(mm.y*7.+mm.x*3.)+.08*sin(mm.x*19.);
      float warp=fold+.72*key.x-.19*key.y;
      float sheen=pkPeak(warp-.12,3.5)+.59*pkPeak(warp+.41,6.2);
      float valley=pkPeak(warp+.15,5.);
      vec3 silk=mix(vec3(.72,.82,1.),vec3(1.,.84,.70),smoothstep(-.41,.49,key.y+mm.y));
      primary=cloth*(silk*(.035+.30*sheen)-art*(.07+.155*valley));
      vec2 thread=vec2(mm.x+mm.y*.51,mm.x-mm.y*.51)*73.+vec2(.62*fold,-.38*fold)+.19*die.r;
      vec2 aa=1.-smoothstep(vec2(.21),vec2(.49),fwidth(thread));
      float face=sin(mm.x*89.)*sin(mm.y*49.);
      vec2 yarn=cos(6.283185*thread+vec2(1.,-1.)*key.y*4.);
      float weave=mix(yarn.x*aa.x,yarn.y*aa.y,smoothstep(-.18,.18,face));
      float glint=pkPeak(key.y+.38*mm.y+.23*face,4.);
      accent=cloth*(silk*(.075*weave*(.27+glint)+.088*glint+bevel*.32)-art*.043);
    }
    pkZone=protect;
    vec3 deposit=uCompare==2?accent:uCompare==1?primary:primary+accent;
    color=art+protect*(min(deposit,vec3(0.))+max(deposit,vec3(0.))*min(vec3(1.),(1.-art)*1.52));
  }
`;var so={"2_A":[73,110,526,428],"4_A":[73,110,526,428],"15_A1":[73,110,526,428],"15_A2":[66,186,537,465],"15_A3":[73,110,526,428],"73_A":[66,186,537,465],"8_A":[73,110,526,428],"24_A":[73,99,526,428],"20_A":[73,110,526,428],"66_A":[73,110,526,428],"86_A":[67,129,532,410],"9_A":[53,87,546,399],"88_A":[53,87,546,399],"93_A":[53,87,546,399],"17_A":[53,87,546,391],"15_A4":[51,100,549,425],"109_A":[51,98,548,427],"145_A":[51,98,548,427],"107_A":[48,82,551,415]},no={sm115:[69],sm12:[250,252,253,254,256,259,260,262],swsh7:[204,206,207,208,210,213,214,216,217,219,221,222,223,224,225],swsh8:[265,267,272,273,274,275,276,277,278,279],swsh11:[197,199,200,201,202,204,205,207,208,209,210]},lo={sma:[87,88,89,90],sm12:[263,268,269],swsh7:[230,232,234],swsh8:[282],swsh11:[215]},co={sm12:[264,265,267],swsh7:[229,231,233],swsh11:[212,214,216]},fo={swsh7:[220],swsh8:[271],swsh11:[186],sv8pt5:[151,154,157,158,162,168,173]};function Gt(e,t){let a=e.split(":")[2]??e,[r,i]=a.split("-");if(!r||!i||!["sm115","sma","sm12","cel25","cel25c","swsh7","swsh8","swsh11","swsh12pt5","swsh12pt5gg","sv8pt5"].includes(r))return;let o=Number(i.replace(/^(SV|GG)/,"")),{process:s,layout:l}=t;if(r==="cel25c"){let n=so[i];return n?{kind:3,bounds:n}:void 0}if(l===0||l===3){if(![3,4,5,6,7,8,17,21,23].includes(s)||a==="cel25-23")return;let n=t.selected!=="regular",c=t.era===3;return{kind:n?1:2,bounds:l===3?n?[43,114,557,441]:s===17?[48,120,545,433]:[48,120,551,434]:n?[42,76,558,424]:c?[47,83,551,396]:[48,83,552,396]}}if(l===1){if(r==="sma"&&s===10){if([47,49,52,59,61,63,64,67,69,70,74,78].includes(o))return{kind:4,layers:["\u58A8\u8272\u504F\u5149","\u8F6E\u5ED3\u4EAE\u91C9"]};if([46,50,54,55,60,68,71,72,75].includes(o))return{kind:5,layers:["\u5F02\u8272\u7F0E\u5149","\u661F\u7EB9\u70EB\u91D1"]}}if(s===13&&no[r]?.includes(o))return{kind:(r==="swsh7"?o>=221:r==="swsh8"?o>=273:r==="swsh11"&&o>=204)?7:6,layers:["\u8679\u5F69\u538B\u7EB9","\u94F6\u7802\u7EC6\u95EA"]};if(s===14){if(r==="sma"&&o>=91||r==="sv8pt5")return{kind:8,layers:["\u7EC6\u7EB9\u91D1\u7B94","\u5F69\u91C9\u5957\u5370"]};if(r==="swsh12pt5gg")return{kind:9,layers:["\u6DF1\u91D1\u8680\u523B","\u91D1\u7EBF\u629B\u5149"]};if(lo[r]?.includes(o))return{kind:10,layers:["\u666F\u7269\u538B\u7EB9","\u8F6E\u5ED3\u938F\u91D1"]};if(co[r]?.includes(o))return{kind:11,layers:["\u7802\u9762\u91D1\u7B94","\u5668\u7269\u4EAE\u91C9"]}}if(a==="swsh8-266")return{kind:14,layers:["\u6DF1\u84DD\u538B\u7EB9","\u6C34\u7EBF\u51B7\u5149"]};if(fo[r]?.includes(o))return{kind:12,layers:["\u6697\u8272\u538B\u7EB9","\u504F\u5149\u4EAE\u91C9"]};if(r==="cel25"&&(o===7||o===9))return{kind:13,layers:["\u5F69\u58A8\u538B\u7EB9","\u5929\u84DD\u73E0\u5149"]}}}var da=`
    vec2 q=pos-.5;
    float lum=artLuma;
    float top=max(max(art.r,art.g),art.b);
    vec3 chroma=art/max(top,.073);
    vec2 slope=clamp(vec2(dFdx(lum),dFdy(lum)),vec2(-.14),vec2(.14));
    float relief=dot(slope,vec2(.65,-.58)+tilt*.7);
    float nongray=smoothstep(.07,.44,artSat);
    float base=smoothstep(.042,.23,lum)*(1.-smoothstep(.86,1.,lum));
    float midtone=base*(.38+.62*stroke);
    float seat=title*(1.-smoothstep(.86,.97,pos.y));
    float x=.53*q.x+.33*q.y+.52*tilt.x+.25*tilt.y;
    float alloy=smoothstep(.08,.36,art.r-art.b)*smoothstep(.17,.52,art.g);
    float brass=alloy*(1.-smoothstep(.045,.18,art.g-art.r));
    float enamel=nongray*(1.-brass);
    vec3 champagne=vec3(1.,.78,.34);
    vec3 steel=vec3(.64,.88,1.);
    float cut=x+.23*(die.r-.5)+.19*(lum-.51)+.09*(art.r-art.b);
    float flare=pkPeak(cut,8.);
    float glint=pkPeak(.39*q.x-.55*q.y-.44*tilt.y+.23*tilt.x+.18*(art.g-art.r)+.11,9.);
    float rake=pkPeak(cut+.136,12.);
    float rib=dot(pos,vec2(47.,68.))+1.7*(die.r-.5)+.24*sin(pos.x*17.+pos.y*12.);
    float line=sin(6.283185*fract(rib))*(1.-smoothstep(.18,.49,fwidth(rib)));
    float grainGain=1.-smoothstep(.57,1.14,fwidth(pos.x)*346.);
    float fleck=grain*grainGain;
    float seatLight=(.25+.75*seat)*(.32+.68*die.g);
    vec3 first=vec3(0.);
    vec3 second=vec3(0.);
    pkZone=midtone*seatLight;
    if(uModern<=5.){
      // Pale Shiny Vault stock. The gold stars already exist in the scan.
      // Polished outlines and the body respond on different axes.
      float dark=1.-smoothstep(.24,.58,lum);
      float tint=smoothstep(.06,.28,art.b-art.r)*smoothstep(.18,.64,art.b);
      float gloss=pkPeak(cut+.16*(art.r-art.g),6.);
      vec3 pearl=mix(chroma,steel,.29);
      float ink=base*seatLight*(.23+.77*stroke);
      float edge=clamp(tint+.24*dark,0.,1.);
      float star=smoothstep(.057,.20,art.g-art.b)*smoothstep(.68,.87,art.g)*smoothstep(.74,.94,art.r);
      float rollInk=pkPeak(x+.17*(art.b-art.r)-.19,10.);
      vec3 lacquer=mix(steel,vec3(.77,.56,1.),smoothstep(-.45,.45,tilt.y));
      float scratch=pkPeak(cut+.32*(art.g-art.b)+.10,19.);
      float edgeInk=smoothstep(.06,.28,art.b-art.r)*smoothstep(.35,.73,art.b);
      if(uModern==4.){
        first=ink*(pearl*(.17*gloss+.073*rake+.061*gloss*line)-art*.085+
           dark*vec3(.22,.51,.84)*(.21*gloss+.032));
        second=base*seat*(edge*steel*(.36*glint+.54*relief)+brass*champagne*.22*glint);
      }else{
        first=ink*(pearl*(.215*gloss+.094*rake+.066*line*gloss)-art*.094+chroma*.31*relief);
        second=seat*base*(brass*champagne*(.51*glint+.16*rake)+edge*steel*.25*glint);
      }
      first+=ink*lacquer*(.20*scratch+.08*rollInk)*(.34+.66*edgeInk);
      second+=seat*star*(champagne*.41*glint-vec3(.014,.116,.23)*(.65+.43*rake));
    }else if(uModern<=7.){
      // Follow the printed rainbow. Hue travels with its existing pigment
      // rather than being replaced with a second, moving white rainbow.
      float inset=uModern==7.?.82:1.;
      float phase=x+.31*(die.r-.5)+.14*(art.r-art.b);
      float silk=pkPeak(phase,5.1);
      vec3 dye=mix(chroma,white,.18);
      float ink=base*seatLight*inset;
      float shade=pkPeak(phase+.18,7.);
      float groove=pkPeak(phase-.13,15.);
      first=ink*(dye*(.20*silk+.16*groove+.085*line*silk+.21*relief)-art*(.068+.155*shade));
      vec2 sand=flakeHash22(floor(metric*216.)+uCardSeed);
      float spark=smoothstep(.85,1.,sand.x)*pkPeak(sand.y-.49+.38*tilt.x-.49*tilt.y,7.);
      float aa=1.-smoothstep(.60,1.24,fwidth(metric.x)*216.);
      second=midtone*seatLight*mix(dye,white,.56)*(.105*glint+.71*spark*aa+.078*fleck*glint);
    }else if(uModern<=11.){
      float gold=brass;
      float polish=pkPeak(x+.12*lum+.06*(die.r-.5),7.);
      float brush=sin(6.283185*fract(dot(pos,vec2(18.,137.))))*(1.-smoothstep(.24,.5,fwidth(pos.y)*137.));
      vec3 foil=mix(vec3(1.,.64,.11),vec3(1.,.88,.49),flare);
      if(uModern==8.){
        // The coloured silhouette is a second plate. The ochre field is a
        // very bright solid pigment, so turn it through shadow before light.
        float ground=smoothstep(.10,.24,art.r-art.g)*(1.-smoothstep(.30,.46,art.r-art.g));
        ground*=smoothstep(.48,.72,art.g)*smoothstep(.45,.64,art.g-art.b);
        gold=ground*base;
        float reverse=pkPeak(x-.19,4.);
        first=gold*(foil*(.29*polish+.092*line*polish+.092*brush*flare)
               -art*vec3(.15,.26,.39)*(.37+.72*reverse)+.085*champagne*rake);
        float pigment=(1.-ground)*nongray*base;
        second=pigment*(mix(chroma,white,.32)*(.30*glint+.102*rake+.36*relief)-art*.12);
        pkZone=max(gold,pigment);
      }else if(uModern==9.||uModern==10.){
        // Preserve the penumbra on the four linked paintings. Catch warm ink
        // at the printed ridges, not in empty patches of sky or deep black.
        float copper=smoothstep(.09,.41,art.r-art.b)*smoothstep(.18,.67,lum);
        float vein=max(brass,copper)*base;
        float etch=clamp(length(slope)*5.+.32*smoothstep(.28,.73,lum),0.,1.);
        float accent=pkPeak(.44*q.x-.52*q.y-.45*tilt.y+.22*tilt.x+.31*(lum-.57),6.);
        float middle=uModern==9.?1.:.87;
        first=seatLight*midtone*middle*(chroma*(.21*flare+.16*relief+.048*line*flare)-art*.078);
        second=vein*etch*(champagne*(.23*glint+.54*accent+.22*polish+.20*fleck*accent)
              +white*.46*relief);
        if(uModern==9.){
          float gem=smoothstep(.046,.27,art.b-art.g)*smoothstep(.135,.52,lum);
          first+=steel*gem*(.26*rake+.19*glint+.25*relief);
          second+=vein*vec3(1.,.70,.25)*pkPeak(.16-cut-.29*(art.r-art.g),18.)*.19;
        }
        pkZone=max(vein*etch,midtone*.35);
      }else{
        float field=brass*base;
        first=field*(foil*(.26*polish+.09*flare+.052*brush*flare+.13*fleck*polish)-art*(.15+.15*rake));
        second=midtone*(1.-brass*.82)*(mix(chroma,white,.27)*(.27*glint+.16*rake+.39*relief)-art*.07);
      }
    }else if(uModern==14.){
      // Fusion Strike 266. Keep the violet silhouette and crimson clouds
      // out of the water's cyan and the silver threads of spray.
      float sea=smoothstep(.045,.31,art.b-art.r)*smoothstep(.14,.58,art.g);
      float crest=smoothstep(.37,.74,art.g)*smoothstep(.036,.21,art.b-art.r);
      float water=pkPeak(q.y+.54*q.x-.37*tilt.x+.62*tilt.y+.18*(art.g-.4),12.);
      first=seatLight*base*(chroma*(.21*flare+.15*rake+.069*line*flare)-art*.096);
      second=seat*base*(steel*(sea*.22*glint+crest*(.47*water+.27*relief))+
        vec3(1.,.22,.47)*smoothstep(.17,.55,art.r-art.g)*.16*rake);
    }else{
      // Dark illustrations and two bright anniversary skies. Saturated
      // blues carry the second plate on the latter, leaving yellow ink clear.
      float night=uModern==12.?1.:0.;
      float ink=base*(.17+.83*seat)*(.40+.60*die.g);
      float lobe=pkPeak(cut+.19*(art.b-art.g),5.);
      float pigment=night>.5?enamel+.64*brass:smoothstep(.06,.4,art.b-art.r);
      vec3 dye=mix(chroma,night>.5?vec3(.69,.62,1.):steel,.24);
      first=ink*(dye*(.195*lobe+.092*rake+.057*line*lobe+.25*relief)-art*(.074+.055*rake));
      second=base*pigment*(mix(chroma,white,.32)*(.33*glint+.15*rake+.28*relief+.14*glint*fleck));
    }
    // Use remaining headroom only. Very pale substrate keeps its real white
    // point without a global tone curve turning unprinted white into grey.
    vec3 delta=uCompare==1?first:uCompare==2?second:first+second;
    color=art+min(delta,vec3(0.))+max(delta,vec3(0.))*(1.-.84*art);
`;var pa=`
  float pkPeak(float x, float w) { return exp(-foilSq(x*w)); }
  // Pre-cut stars, scattered circles and anniversary confetti use a single
  // deterministic grid. A different phase per deposit makes them catch in turn.
  vec3 pkFlecks(vec2 uv,float count,float press,float seed,float turn,float lift) {
    vec2 p=uv*count+seed*29.;
    vec2 id=floor(p);
    vec2 rnd=flakeHash22(id+seed);
    float h=fract(dot(rnd,vec2(11.37,41.21)));
    vec2 d=fract(p)-.5+(rnd-.5)*.37;
    float radius=length(d);
    float aa=clamp(fwidth(p.x)*.7,.016,.16);
    float w=.038+h*h*.174;
    float phase=(rnd.x-.5)*1.9+lift*(.7-rnd.y)*1.35;
    float catchLight=pkPeak(turn-phase,4.4);
    float strength;
    if(press<1.5) {
      vec2 axis=abs(d);
      float ray=min(axis.x,axis.y)*(1.+radius*19.);
      float crossRay=(1.-smoothstep(.01,.035+aa,ray))*(1.-smoothstep(.0,.23+.11*h,radius));
      strength=(pkPeak(radius,16.)+.23*pkPeak(radius,7.)+crossRay*1.4)*smoothstep(.12,.68,h);
    }else if(press<2.5){
      float disc=1.-smoothstep(w-aa,w+aa,radius);
      float lip=1.-smoothstep(.005,.014+aa,abs(radius-w*.92));
      strength=disc*(.65+.24*d.y/w)+lip*.38;
    }else{
      // Small, irregular facets in a fixed silver laminate.
      vec2 t=vec2(d.x+.4*d.y,d.y-.34*d.x*(h-.35));
      strength=1.-smoothstep(.095,.113+aa,max(abs(t.x)*(.53+h),abs(t.y)*(.38+rnd.y)));
    }
    vec3 hue=prismSpectrum(phase*.37+turn*.41+lift*.32+h*.57);
    return mix(hue,vec3(1.),.18+.55*catchLight)*strength*(.122+.98*catchLight);
  }
  // Miniature reverse sheets: transparent centre, brushed band and two rings.
  float pkBall(vec2 pos,float master) {
    vec2 p=pos*mix(4.05,3.40,master);
    p.x+=.5*mod(floor(p.y),2.);
    p=fract(p)-.5;
    float aa=clamp(max(fwidth(pos.x),fwidth(pos.y))*3.2,.006,.05);
    float r=length(p);
    float disk=1.-smoothstep(.302-aa,.302+aa,r);
    float rim=1.-smoothstep(.013,.013+aa,abs(r-.300));
    float line=(1.-smoothstep(.018,.019+aa,abs(p.y)))*smoothstep(.08,.094,r);
    float button=1.-smoothstep(.013,.014+aa,abs(r-.082));
    float centre=1.-smoothstep(.033,.034+aa,r);
    float shell=.14+.19*(1.-smoothstep(-.04,.025,p.y));
    float mark=0.;
    if(master>.5) {
      vec2 a=vec2(abs(p.x),p.y+.158);
      float stem=max(abs(a.x-.080)-.016,abs(a.y)-.064);
      float bridge=max(abs(a.y-.033+1.07*a.x)-.021,a.x-.082);
      float arch=1.-smoothstep(-aa,aa,min(stem,bridge));
      float ear=1.-smoothstep(.069-aa,.070+aa,length(a-vec2(.217,-.02)));
      mark=max(arch,ear*.92);
    }
    return max(rim,disk*max(max(line,button),max(mark,max(centre,shell))));
  }
`,Le=`
  float era=uPress.x;
  float finish=uPress.y;
  float layoutID=uPress.z;
  vec2 pos=vec2(artUv.x,1.-artUv.y);
  vec2 metric=pos*vec2(1.,invAspect);
  vec2 tilt=clamp(liveTilt*vec2(3.12,2.85),-1.30,1.30);
  float angle=tilt.x+tilt.y*.38;
  float grip=clamp(.56+length(tilt)*.72,.56,1.);
  float grain=flakeHash22(floor(pos*vec2(447.,620.))).x-.5;
  vec2 inside=min(pos-uWindow.xy,uWindow.zw-pos);
  #ifdef EPOCH_PRINT
    float windowMask=aperture;
  #else
    float windowMask=smoothstep(-.0025,.004,min(inside.x,inside.y));
    if(uModern>=1.&&uModern<=3.){
      vec2 paper=pos*vec2(600.,838.);
      vec2 cut=min(paper-uModernWindow.xy,uModernWindow.zw-paper);
      float aa=clamp(.63*fwidth(paper.x),.8,3.5);
      windowMask=smoothstep(-aa,aa,min(cut.x,cut.y));
    }
  #endif
  float margin=1.-smoothstep(.03,.043,physEdge);
  float title=smoothstep(.067,.151,pos.y);
  float lower=1.-smoothstep(.514,.64,pos.y);
  float stroke=1.-.64*smoothstep(.072,.31,fwidth(artLuma));
  float body=smoothstep(.053,.215,artLuma)*(1.-.76*smoothstep(.78,.993,artLuma));
  float contrast=mix(.095,1.,body)*stroke;
  float txt=title*(.24+.76*lower)*(1.-smoothstep(.828,.93,pos.y));
  vec3 pkTint=mix(uFoilTint,uSecondaryTint,smoothstep(.12,.85,pos.x));
  pkTint=sqrt(max(pkTint,vec3(.0)));
  vec4 registration=vec4(.5,.95,.5,.5);
  #ifndef GENERAL_PRINT
  if(uPaper.y>.5) registration=texture2D(uBookPlate,pos);
  #endif
  vec2 die=registration.rg;
  float pkZone=windowMask;
  float diagonal=dot(pos-.5,vec2(.79,.62));
  float roll=diagonal+.59*angle;
  float broad=pkPeak(roll,3.3);
  float edgeLight=pkPeak(roll+.16,13.);
  float specular=pkPeak(roll-.17,22.);
  vec3 white=era<1.5?vec3(1.,.963,.865):vec3(.946,.975,1.);
  vec3 film=diffractionSpectrum(diagonal*.85-angle*.58+.26);
  float edgeResponse=.08+.52*broad+.27*edgeLight;
  float foilEdge=era>=5.&&era<=6.?1.:.18;
  if(uSurface.x>.5){
    ${fa}
  }else{
  if(uModern>=4.){
    ${da}
  }else{
  // A comparatively dry, warm stock on the original yellow borders.
  color=art*(.995+grain*(era<1.5?.031:.017));
  color+=white*(.023*broad+.015*coatGlint+.018*edgeLight)*(.6+.4*contrast);
  if(finish==0.) {
    color+=vec3(.014,.009,.002)*broad;
    color+=foilEdge*margin*(film*.14+white*.10)*edgeResponse;
  }else if(finish==21.){
    // Dark Neo silhouettes and the much paler Shiny Vault inks have different reserves.
    float coat=windowMask*die.g*stroke;
    float phase=diagonal+.48*angle+.09*(die.r-.5)+.137;
    float rim=pkPeak(phase,8.);
    vec3 ink=mix(film,white,.24);
    color+=coat*(ink*(.083+.29*rim)+white*.16*pkPeak(phase-.063,19.));
    if(era==3.)color+=pkFlecks(metric,15.,1.,uCardSeed,angle,tilt.y)*windowMask*(1.-die.g)*.55;
    pkZone=coat;
  }else if(finish==23.){
    // A crossed diffraction mesh around the illustration. Derivative filtering
    // rolls off both ridges together as the card shrinks to album size.
    vec2 cell=vec2(metric.x+metric.y,metric.x-metric.y)*9.;
    vec2 ridge=abs(fract(cell+.5)-.5);
    float aa=max(.012,max(fwidth(cell.x),fwidth(cell.y)));
    float hatch=(1.-smoothstep(.014,.042+aa,min(ridge.x,ridge.y)))*(1.-smoothstep(.06,.23,aa));
    float sheen=pkPeak(roll+(ridge.x-ridge.y)*.21,5.);
    float ground=(1.-windowMask)*(1.-margin)*contrast*title;
    color+=ground*(.43*sheen+.12*broad)*(.47+.68*hatch)*mix(film,white,.38);
    color+=windowMask*die.g*contrast*(.11*film*broad+.16*white*edgeLight);
    pkZone=ground;
  }else if(finish==24.){
    // BREAK cards are printed sideways. The silver rules run along the right edge.
    float metal=smoothstep(.035,.29,art.r-art.b)*smoothstep(.15,.55,art.g);
    float path=pos.y-.46+.44*tilt.y+.19*tilt.x+.13*(die.r-.5);
    float inset=smoothstep(.09,.21,pos.x)*(1.-smoothstep(.60,.79,pos.x));
    pkZone=inset*stroke*metal;
    color+=pkZone*(vec3(1.,.74,.24)*.37*pkPeak(path,5.)+.29*white*pkPeak(path+.08,18.));
    color+=inset*contrast*(1.-metal)*film*.12*broad;
  }else if(finish<=2.||finish==22.){
    // WOTC: reflective foil is behind the opaque illustration, never across
    // the moves. Preserve printed pinpoints even when the scan already has stars.
    float ground=die.g*mix(.52,die.g,.70);
    float reserve=1.-smoothstep(.40,.75,artLuma);
    float bodyInk=ground*(.23+.77*reserve);
    float halo=.38+.62*pkPeak(diagonal+.16+.54*angle,2.9);
    float sheet=finish==22.?2.:finish;
    vec3 flakes=pkFlecks(metric,finish==1.?9.:8.,sheet,uCardSeed,angle,tilt.y);
    flakes+=pkFlecks(metric,finish==1.?18.:22.,sheet,uCardSeed+.453,angle,tilt.y)*.71;
    // Sparse spiral of stamped dots on the Cosmos sheet.
    if(finish==22.){
      float silver=1.-smoothstep(.031,.043,physEdge);
      color+=silver*(mix(film,white,.72)*.41*edgeResponse+.66*flakes*halo);
      pkZone=max(pkZone,silver);
    }
    if(finish==2.){
      vec2 centre=vec2(mix(.22,.76,step(.45,uCardSeed)),.304+.076*fract(17.*uCardSeed));
      vec2 d=(pos-centre)*vec2(1.,invAspect);
      float r=length(d);
      if(r<.115){
        float a=atan(d.y,d.x+.000001);
        float spiral=pkPeak(sin(a*.5-65.*r),3.6);
        float dots=pkPeak(sin(280.*r+a),1.6);
        flakes+=mix(white,film,.54)*spiral*dots*pkPeak(r,12.)*(.12+1.45*broad);
      }
    }
    float pin=smoothstep(.59,.98,artLuma)*smoothstep(.38,.68,die.g);
    color=mix(color,color*(.88+.19*halo),windowMask*bodyInk);
    color+=windowMask*(bodyInk*(film*.16*broad+flakes*halo*1.78)+pin*white*edgeLight*.39);
  }else if(finish>=6.&&finish<=8.){
    float hit=1.-windowMask;
    if(layoutID==2.)hit=smoothstep(.59,.65,pos.y);
    float reverse=hit*(1.-margin)*stroke*smoothstep(.16,.45,artLuma)*(1.-.52*smoothstep(.026,.20,fwidth(artLuma)));
    if(finish>6.)reverse*=smoothstep(.477,.502,pos.y);
    pkZone=hit;
    vec2 q=metric;
    float stamp=0.;
    if(finish==6.) {
      // Alternating etched hatches run across the ink outside the art box.
      float line=cos((q.x+.5*q.y)*268.)*(1.-smoothstep(.22,.5,fwidth(q.x)*44.));
      float cells=abs(fract((q.x+q.y)*8.)-.5)+abs(fract((q.x-q.y)*8.)-.5);
      float hatch=1.-smoothstep(.012,.045,abs(cells-.5));
      stamp=.09+.031*line+.095*hatch;
      if(era==2.)stamp=.15+.048*line+.20*hatch;
      if(era==3.)stamp=.205+.081*cos(87.*length(pos-vec2(.45,.64)))+.029*line;
      if(era==4.)stamp=.20+.063*sin(75.*q.y+18.*q.x)+.083*hatch;
      if(era>=5.){
        // A faint dry emboss under the mirror finish, with the original ink hue.
        stamp+=.106+.061*sin(46.*q.y+31.*q.x);
      }
      stamp*=.58+.42*broad;
    }else stamp=pkBall(q,step(7.5,finish));
    float ribbon=pkPeak(pos.x-.52+.43*angle+.19*pos.y,5.3);

    vec3 foilPaper=art*(.81+.115*ribbon-.105*stamp);
    foilPaper+=film*.095*broad+pkTint*.084*edgeLight;
    float reflect=clamp(.20+.64*ribbon+.26*broad+.11*edgeLight,0.,1.);
    vec3 metal=mix(.39*art,mix(film,white,.42),reflect);
    if(finish==6.)metal=mix(metal,pkTint,.18);
    if(finish==8.)metal=mix(metal,vec3(.70,.51,.96),.21*reflect);
    metal+=.17*white*edgeLight;
    color=mix(color,mix(foilPaper,metal,clamp(stamp*.70,0.,1.)),reverse);
    color+=foilEdge*margin*white*edgeResponse*.23;
  }else if(finish<=5.||finish==17.){
    bool vertical=finish==4.;
    vec2 v=vertical?pos.xy:pos.yx;
    float s=(v.x-.46)+.18*(v.y-.5)+.48*(vertical?angle:tilt.y+.56*angle);
    float stripes=cos(110.*v.x+.55*sin(v.y*12.));
    vec3 spectrum=prismSpectrum(s*1.52+.38*tilt.x+.06*stripes);
    float mirror=pkPeak(s,3.2);
    if(finish==5.) {
      mirror=.94*broad;
      stripes=grain*.5;
      spectrum=mix(film,white,.31);
    }
    if(finish==17.)spectrum=mix(film,vec3(.98,.21,.68),.58);
    if(uPress.w==4.)pkZone=title*(.12+.88*lower);
    if(uPress.w==2.)pkZone*=1.-smoothstep(.44,.55,pos.y);
    float face=contrast*pkZone*grip;
    color*=1.-.075*face;
    color+=face*spectrum*(.049+mirror*(.25+.064*stripes)+edgeLight*.18);
    color+=margin*foilEdge*edgeResponse*mix(spectrum,white,.36)*.49;
    if(finish==17.)color+=.23*contrast*edgeLight*vec3(1.,.24,.76);
  }else if(finish==16.){
    float field=layoutID==1.?txt:layoutID==2.?title*(.22+.74*lower):windowMask;
    if(uModern!=3.&&uPress.w==1.)field=max(field,.57*title*lower);
    vec3 chip=pkFlecks(metric,21.,3.,uCardSeed,angle,tilt.y);
    chip+=.52*pkFlecks(metric,38.,3.,uCardSeed+.09,angle,tilt.y);
    float stamp=smoothstep(.73,.80,pos.x)*smoothstep(.27,.41,pos.y)*(1.-smoothstep(.51,.59,pos.y))*smoothstep(.23,.56,art.g-art.b);
    pkZone=max(field,stamp);
    float silver=(.12+.88*field)*contrast*(.2+.8*die.g);
    if(uModern==3.)silver=field*(1.-stamp)*contrast*(.2+.8*die.g);
    color+=silver*grip*(film*.173*broad+chip*(.35+.88*broad));
    color+=white*.39*stamp*edgeLight;
  }else if(finish==15.) {
    // The Tera prints already contain their own cuts. Their fixed normals,
    // pigment and specular roll determine which surfaces return the light.
    float horizontal=pos.x-.5;
    float vertical=pos.y-.39;
    float pane=die.r-.5;
    float inkGuard=smoothstep(.075,.275,artLuma)*(1.-smoothstep(.862,1.,artLuma));
    float deposit=die.g*inkGuard*stroke;
    if(uPaper.w==5.){
      // Vaporeon: tall glass, suspended jewels, ruff and tail. Hard facets
      // meet at the original leading. The plate is bare over eyes and rules.
      float lean=registration.b-.5;
      float bevel=registration.a*2.-1.;
      float normal=pane+.13*horizontal+.105*vertical;
      float phase=normal+.65*tilt.x+(.24+.52*lean)*tilt.y;
      float flash=pkPeak(phase,10.7);
      float fall=pkPeak(phase-.055,5.1);
      float catchEdge=pkPeak(phase+.041*bevel,13.);
      float light=pkPeak(horizontal+.36*vertical+.79*angle+.31*pane,5.);
      float bright=flash*(.71+.29*light);
      float shade=1.-fall;
      // Transmission tints the reflected sky with the pane's actual colour.
      // White is reserved for a short glint at the bevel or a cut gemstone.
      vec3 transmitted=mix(art,vec3(.47,.936,1.),.34);
      vec3 pearl=mix(vec3(.33,.81,1.),vec3(1.,.79,.42),smoothstep(-.32,.36,lean+tilt.y*.46));
      vec3 chroma=art-vec3(artLuma);
      vec3 exposed=art*(1.-.172*shade-.093*pkPeak(phase-.127,13.));
      exposed+=chroma*(.10*shade+.21*fall);
      vec3 sheen=transmitted*(.19*fall+.12*bright);
      sheen+=mix(pearl,white,.24)*(.25*bright+.27*catchEdge*abs(bevel));
      // Leave headroom on the cream panes and keep the saturated inlays lit.
      exposed+=sheen*(1.12-.70*smoothstep(.50,1.,artLuma));
      exposed+=.077*bevel*fall*transmitted;
      float gain=deposit*(.84+.16*grip);
      gain*=1.-.78*smoothstep(.55,.67,pos.y);
      color=mix(color,exposed,gain);
      // The reflected water at the foot of the print is a softer second light.
      float pool=smoothstep(.791,.823,pos.y)*(1.-smoothstep(.850,.869,pos.y));
      float ripple=pkPeak(horizontal+.62*angle+.11*(art.g-art.b),7.4);
      float blue=smoothstep(.03,.20,art.b-art.r);
      color+=pool*blue*vec3(.26,.82,1.)*ripple*stroke*.29;
      pkZone=max(die.g,pool*blue);
    }else{
      // Follow the direction of the printed colour breaks, without inventing
      // triangles across the face, the silver text block or a flat sky.
      float tint=(art.r-art.b)*.18+(art.g-art.r)*.12;
      float phase=.70*angle+.49*horizontal+.31*vertical+pane*.65+tint;
      float slope=artLuma-.56;
      float fire=pkPeak(phase+.21*slope,8.);
      float flare=pkPeak(phase-.105-.09*slope,15.);
      float shoulder=pkPeak(phase,3.3);
      vec3 opal=mix(pastelPrismSpectrum(.61-1.07*phase+.29*tilt.y+tint),white,.27);
      float light=deposit*title*(.15+.85*lower)*(.69+.31*grip);
      color*=1.-light*(.14-.079*shoulder);
      color+=light*(mix(art,opal,.78)*(.33*fire+.092*shoulder)+white*.16*flare);
      pkZone=title*(.14+.86*lower)*die.g;
      if(uPaper.w==4.){
        // Umbreon's lunar gold and the colder outer register catch separately.
        vec2 d=vec2(pos.x-.51,(pos.y-.305)*invAspect);
        float radius=length(d);
        float corona=pkPeak(radius-.276,15.);
        float gilding=smoothstep(.082,.33,art.r-art.b)*smoothstep(.23,.64,art.g);
        float arc=pkPeak(d.x+.52*tilt.x+.27*tilt.y+d.y*(.22+tilt.y*.62),9.);
        float moon=corona*gilding*stroke*(.052+.46*arc+.13*broad);
        color+=moon*vec3(1.,.784,.335);
      }
    }
    color+=margin*edgeResponse*mix(white,film,.34)*.43;
  }else{
    pkZone=title*(.24+.76*lower);
    if(layoutID==1.)pkZone=title*(.33+.67*lower);
    float coat=contrast*(.16+.84*txt)*grip;
    float slope=die.r-.5;
    float offset=roll+slope*.29;
    float ridge=pkPeak(offset,5.8);
    float groove=pkPeak(offset-.174,16.);
    float ridgeShadow=pkPeak(offset+.11,15.);
    vec3 spectrum=pastelPrismSpectrum(offset*1.81+.63*tilt.y);
    float shine=coat*(.12+.88*die.g);
    float foil=0.;
    if(finish==9.||finish==20.) {
      // EX / GX / V have three different optical directions.
      float path=era==2.?pos.x-.47+.45*angle:
        era==3.?diagonal+.43*angle+.058*sin(21.*pos.y):pos.x-pos.y*.55-.23+.49*angle;
      vec3 wash=prismSpectrum(path*1.59+.08*tilt.y);
      float band=pkPeak(path,4.);
      color+=coat*(mix(wash,white,.29)*band*.32+wash*.23*pkPeak(path-.18,18.));
      if(finish==20.)color+=pkFlecks(metric,10.,1.,uCardSeed,angle,tilt.y)*coat*(.14+.67*band);
      foil=.23;
    }else{
      // Directional engraving on flat, illustrated, opalescent and metal plates.
      // Roll off the micro-lines before they alias on a small phone.
      bool narrative=finish==11.||finish==12.||finish==19.;
      float fine;
      if(narrative) {
        // No striped overlay on the sky or the subject. A restrained satin
        // reflection follows the registered relief, with flecks close to the light.
        fine=grain*.37*ridge;
      }else{
        float wave=diagonal*69.+die.r*8.+.52*sin(20.*pos.y)+.22*sin(31.*pos.x);
        float aa=1.-smoothstep(.17,.44,fwidth(wave));
        fine=cos(wave*6.28318)*aa*(.10+.59*ridge);
      }
      float glint=(.31+.69*ridge)*(.70+.30*fine);
      float lip=pkPeak(offset+.065,24.)*(.38+.29*fine);
      vec3 thread=mix(spectrum,white,.37);
      if(finish==14.||finish==18.) {
        // Brass is only deposited on the original gilding of the primal cards.
        float yellow=smoothstep(.06,.29,art.r-art.b)*smoothstep(.12,.46,art.g);
        float metal=finish==18.?yellow:mix(.32,1.,yellow);
        float cut=pkPeak(roll+.12,7.);
        float brushed=(pos.y*.86+pos.x*.14)*123.5;
        float brush=sin(brushed*6.28318+grain*1.4)*(1.-smoothstep(.23,.48,fwidth(brushed)));
        vec3 brass=mix(vec3(.72,.32,.054),vec3(1.,.827,.32),glint);
        float strength=metal*contrast*(.37+.62*grip);
        color*=1.-strength*(.22+.19*ridgeShadow);
        color+=strength*(brass*(.40*glint+.27*ridge+.093*brush*cut)+white*(.51*groove+.29*cut));
        color+=coat*film*.13*ridge*(1.-metal);
        foil=.50;
      }else if(finish==13.){
        // The rainbow is already in the original print. Preserve its hue bands.
        color*=1.-coat*(.146+.11*ridgeShadow);
        color+=shine*(spectrum*(.31*glint+.15*ridge)+.37*white*groove+.026*fine);
        foil=.33;
      }else {
        // Character and narrative illustrations keep their local colour values.
        float ink=narrative?smoothstep(.065,.31,artLuma):1.;
        float amount=finish==11.?.64:narrative?.89:1.;
        vec3 hue=narrative?mix(thread,art,.42):mix(film,spectrum,.61);
        color*=1.-amount*shine*(.107+.117*ridgeShadow);
        color+=shine*amount*ink*(hue*(.21*glint+.17*ridge)+thread*(.21*groove+.20*lip)+.036*fine*ridge);
        // The night print, sunset and abyss each have a separate colour separation.
        if(uPaper.w==1.) {
          float sea=smoothstep(.45,.51,pos.y)*(1.-smoothstep(.60,.66,pos.y));
          float aqua=smoothstep(.036,.29,art.g-art.r)*smoothstep(.18,.49,art.b);
          float reflection=pkPeak(pos.x-.42+.57*angle+.09*slope,11.);
          float ripple=.61+.39*smoothstep(.32,.81,artLuma);
          color+=vec3(.36,.89,1.)*aqua*stroke*(.24*sea*ripple*reflection+.106*lip);
          float ring=smoothstep(.18,.50,art.r-art.b)*smoothstep(.11,.38,art.g-art.b);
          color+=vec3(1.,.77,.25)*.36*ring*edgeLight*txt;
        }else if(uPaper.w==2.) {
          float altitude=smoothstep(.12,.22,pos.y)*(1.-smoothstep(.45,.64,pos.y));
          float sky=smoothstep(.47,.88,artLuma)*altitude;
          color+=sky*vec3(1.,.79,.53)*(.095*ridge+.16*lip);
        }else if(uPaper.w==3.){
          float shaft=pkPeak(pos.x+.39*pos.y-.52+.42*angle,10.);
          color+=vec3(.19,.71,1.)*shine*shaft*lower*.29;
        }
        foil=narrative?.24:.39;
      }
    }
    color+=margin*foil*edgeResponse*mix(white,film,.34);
  }
  }
  color+=white*rimGlint*.18;
  }

`;var ua={"ex6-1":[53.5,87.3,546.9,391.7,1],"ex6-2":[54.3,87.1,546.5,391.2,1],"ex6-3":[54.1,87.1,546.7,391.2,1],"ex6-4":[54.6,87.2,546.9,391.3,0],"ex6-5":[54.3,87.5,546.8,391.4,1],"ex6-6":[53.7,87.1,546.3,391.4,0],"ex6-7":[53.5,87.2,546.7,391.6,1],"ex6-8":[53.7,87.5,546.9,391.4,1],"ex6-9":[53.6,87.3,546.6,391.7,1],"ex6-10":[53.9,87.4,546.2,391.4,1],"ex6-11":[53.7,87.3,546.9,391.3,1],"ex6-12":[53.9,87,546.7,391.4,1],"ex6-13":[54.2,87.2,546.6,391.4,1],"ex6-14":[53.8,87.3,547.1,391.5,1],"ex6-15":[53.9,87.2,546.5,391.2,0],"ex6-16":[53.6,87.4,546.9,391.8,0],"ex6-17":[53.6,87,546.7,391.3,1],"ex6-104":[53.8,87.7,547.5,392,1],"ex6-105":[53.5,87.3,547.3,391.9,1],"ex6-106":[54,87.9,547.1,392.2,1],"ex6-107":[53.8,87.6,547.4,392.2,1],"ex6-108":[54.3,87.4,547.1,391.9,1],"ex6-109":[53.9,87.6,547.1,392.4,1],"ex6-110":[54.2,87.7,547.3,392.1,0],"ex6-111":[53.9,87.6,547.3,392.2,0],"ex6-112":[53.6,87.5,547.1,392.2,1],"ex6-113":[53.6,87.9,547.6,392,0],"ex6-114":[54.5,87.8,546.8,392,0],"ex6-115":[54.1,87.7,547.6,392.7,0],"ex6-116":[54.2,87.6,547.8,392.4,0],"ex8-1":[42.4,78.1,555.2,390.2,1,-.8,-1.1,-1.9,-.2],"ex8-2":[42.8,76,555.9,388.8,1,.2,-2.4,.5,-1.5],"ex8-3":[43.3,76.2,555.6,388.1,1,0,-1.9,-.2,-.7],"ex8-4":[43,77.5,557.8,390.4,1,-.9,-1.3,-.7,2.2],"ex8-5":[44.3,75.2,554.2,387.4,1,.8,-1.4,-.1,-.4],"ex8-6":[42.2,76.9,554.6,389,1,.9,-1.5,.3,-2],"ex8-7":[42.1,75,554.5,390.5,1,.4,-1.3,0,0],"ex8-8":[42.6,77.2,554.1,387.9,1,.7,-2.3,.7,-1.9],"ex8-9":[43,76.4,556.1,388.3,0,-.2,-1.4,0,-.7],"ex8-10":[45,77.5,556.4,390.3,1,-.4,-1.3,.6,0],"ex8-11":[42.3,77.9,557.2,389.5,1,-.4,-1,.3,1.3],"ex8-12":[43.1,76.1,555.6,388.7,1,.3,-1.8,-.3,-1.5],"ex8-13":[42.3,77.6,555.6,391.2,1,-.5,-.6,-.2,0],"ex8-14":[44.3,75.1,556.4,387.3,1,-.2,-.5,-1.2,0],"ex8-15":[42.7,74.8,557.2,389.6,1,-.3,-1.5,.2,0],"ex8-96":[43.9,79.2,555.1,391.6,1,.3,-1.2,-.1,1.5],"ex8-97":[41.5,78.1,556,390,0,-1.4,-1.2,-2.3,-.6],"ex8-98":[45,78.3,555.5,390.4,0,1.4,-2.1,-.3,-1.4],"ex8-99":[44.2,77.9,555.4,390.1,0,1.3,-2.3,.7,-.9],"ex8-100":[43.2,77.3,555.8,389.9,1,0,-1.3,-1,-1.3],"ex8-101":[43.4,78,555.8,389.7,1,0,-1,-.2,1.4],"ex8-102":[43.8,79.3,556.2,392.3,0,-.6,.1,-1.5,0],"ex8-103":[41.9,77.5,554.8,389.6,1,0,-.7,-.7,-.6],"ex8-104":[42.2,79.1,556.2,391.6,1,-.3,-.1,-2.3,2.3],"ex8-105":[42.3,78.4,556,393.1,0,-1.2,.6,-.1,1.2],"ex8-106":[43.4,78,556,392.7,0,1.2,-.3,-.2,.4],"ex8-107":[43.4,79,558,394,0,0,-1.9,0,.3],"ex8-108":[43.1,78.7,555.3,389.6,0,.7,-1.6,-.5,-2],"bw9-1":[52.2,88,547,414,0],"bw9-2":[52.2,88,547,414,2],"bw9-3":[52.2,88,547,414,2],"bw9-4":[52.3,88,546.9,414,0],"bw9-5":[52.2,88,547.1,414,2],"bw9-6":[52.2,88,547.1,414,0],"bw9-7":[52.2,88,546.8,414,2],"bw9-8":[52.2,88,546.8,414,2],"bw9-9":[52.5,88,546.8,414,0],"bw9-10":[52.1,88,546.9,414,2],"bw9-11":[52.3,88,547,414,6],"bw9-12":[52.2,88,547,414,6],"bw9-14":[52.2,88,547.1,414,0],"bw9-15":[52.3,88,546.5,414,2],"bw9-16":[52.3,88,547.1,414,6],"bw9-17":[52.3,88,547,414,0],"bw9-18":[52.3,88,546.8,414,0],"bw9-19":[52.3,88,547,414,2],"bw9-20":[52.4,88,547,414,6],"bw9-21":[52.1,88,547.1,414,0],"bw9-22":[52.3,88,547.1,414,2],"bw9-23":[52.4,88,546.7,414,6],"bw9-24":[52.2,88,547.2,414,0],"bw9-25":[52.2,88,547.1,414,2],"bw9-26":[52.4,88,546.9,414,6],"bw9-27":[52.2,88,547,414,0],"bw9-28":[52.2,88,547.1,414,2],"bw9-29":[52.3,88,546.9,414,6],"bw9-30":[52.3,88,547.1,414,4],"bw9-31":[52.3,88,547,414,4],"bw9-32":[52.3,88,547,414,0],"bw9-33":[52.2,88,547.1,414,2],"bw9-34":[52.1,88,546.9,414,6],"bw9-35":[52.1,88,547.1,414,0],"bw9-36":[52.1,88,547.1,414,2],"bw9-37":[52.3,88,547.1,414,0],"bw9-39":[52.2,88,547.2,414,0],"bw9-40":[52.3,88,546.8,414,0],"bw9-41":[52.3,88,546.9,414,2],"bw9-42":[52.2,88,547.1,414,2],"bw9-43":[52.2,88,547.1,414,0],"bw9-44":[52.4,88,547,414,2],"bw9-45":[52.1,88,547,414,0],"bw9-46":[52.2,88,547,414,6],"bw9-47":[52.6,88,547.1,414,0],"bw9-48":[52.2,88,547,414,6],"bw9-49":[52.1,88,547.1,414,4],"bw9-50":[52.3,88,547.1,414,0],"bw9-51":[52.2,88,547,414,2],"bw9-52":[52.2,88,547.1,414,6],"bw9-54":[52.2,88,547,414,0],"bw9-55":[52.1,88,547.1,414,0],"bw9-56":[52.2,88,547,414,6],"bw9-57":[52.2,88,547.1,414,6],"bw9-58":[52.2,88,547,414,2],"bw9-59":[52.4,88,546.5,414,0],"bw9-60":[52.3,88,546.9,414,2],"bw9-61":[52.4,88,546.9,414,0],"bw9-62":[52.3,88,546.6,414,0],"bw9-63":[52.2,88,547,414,2],"bw9-64":[52.2,88,547,414,6],"bw9-65":[52.2,88,547.1,414,0],"bw9-66":[52.1,88,547.1,414,6],"bw9-67":[52.3,88,546.9,414,4],"bw9-68":[52.2,88,547.1,414,0],"bw9-69":[52.4,88,546.7,414,2],"bw9-70":[52.3,88,547,414,6],"bw9-71":[52.4,88,546.9,414,0],"bw9-72":[52.2,88,547.1,414,0],"bw9-73":[52.1,88,547,414,6],"bw9-74":[52.2,88,547.1,414,6],"bw9-75":[52.2,88,546.6,414,0],"bw9-76":[52.2,88,547.1,414,0],"bw9-77":[52.1,88,547.1,414,2],"bw9-78":[52.3,88,547,414,6],"bw9-79":[52.2,88,547,414,6],"bw9-80":[52.3,88,547,414,0],"bw9-81":[52.2,88,547.1,414,0],"bw9-82":[52.2,88,546.8,414,2],"bw9-83":[52.2,88,547.1,414,2],"bw9-84":[52.1,88,547.1,414,2],"bw9-87":[52.3,88,547.1,414,0],"bw9-88":[52.2,88,546.9,414,6],"bw9-89":[52.2,88,547.1,414,0],"bw9-90":[52.2,88,546.9,414,0],"bw9-91":[52.2,88,546.9,414,0],"bw9-92":[52.2,88,547,414,2],"bw9-93":[52.2,88,547.1,414,0],"bw9-94":[52.3,88,547,414,0],"bw9-95":[52.2,88,547,414,0],"bw9-96":[52.1,88,547.1,414,2],"bw9-97":[52.3,88,547,414,2],"bw9-99":[61.5,134.7,538.4,428.8,0],"bw9-100":[61.8,135.4,537.6,428.4,0],"bw9-101":[61.6,134.6,538.1,428.7,0],"bw9-102":[61.6,135.5,537.7,428.5,0],"bw9-103":[61.6,135.1,537.9,428.6,0],"bw9-104":[61.6,135.3,538.1,428.5,0],"bw9-105":[61.8,135.3,538.1,428.7,0],"bw9-106":[24.3,79.6,575.3,529.4,0],"bw9-107":[61.4,134.6,532.3,423.5,0],"bw9-108":[61.2,134.5,532.3,424.1,0],"bw9-117":[52.2,88,547.2,414,2],"bw9-118":[52.2,88,547.2,414,0],"bw9-119":[52.2,88,547.1,414,2],"bw9-120":[52.2,88,547.2,414,2],"bw9-121":[61.7,134.6,537.6,428.6,0],"bw9-122":[61.9,134.8,537.8,428.6,0],"xy7-1":[52.1,88,547.2,414,0],"xy7-2":[52.2,88,547.1,414,2],"xy7-3":[52.4,88,546.8,414,2],"xy7-4":[52.2,88,546.9,414,2],"xy7-5":[52.3,88,546.9,414,0],"xy7-6":[52.1,88,547.1,414,2],"xy7-9":[52.1,88,547.1,414,0],"xy7-10":[52.1,88,546.9,414,2],"xy7-12":[52.2,88,547,414,0],"xy7-13":[52,88,547.1,414,2],"xy7-14":[52.1,88,546.9,414,0],"xy7-16":[52.1,88,547.1,414,0],"xy7-17":[52.1,88,547,414,2],"xy7-19":[52.2,88,547,414,0],"xy7-20":[52.2,88,546.6,414,2],"xy7-22":[52,88,547.1,414,2],"xy7-23":[52.2,88,546.7,414,0],"xy7-24":[52.1,88,547.1,414,0],"xy7-26":[52.2,88,547,414,2],"xy7-29":[52.1,88,547,414,0],"xy7-30":[52.3,88,546.8,414,0],"xy7-31":[52.1,88,547,414,0],"xy7-33":[52.1,88,547.1,414,2],"xy7-34":[52.1,88,546.9,414,0],"xy7-38":[52.1,88,547,414,0],"xy7-39":[52,88,547,414,2],"xy7-40":[52.1,88,547,414,0],"xy7-41":[52.6,88,546.6,414,2],"xy7-44":[52.1,88,547,414,0],"xy7-45":[52.1,88,546.7,414,0],"xy7-46":[52.1,88,547,414,2],"xy7-47":[52.1,88,547,414,0],"xy7-48":[52.1,88,547.1,414,2],"xy7-49":[52.1,88,547,414,2],"xy7-51":[52.1,88,547.1,414,0],"xy7-52":[52.1,88,547.2,414,0],"xy7-53":[52.2,88,546.9,414,2],"xy7-54":[52.1,88,547,414,2],"xy7-55":[52.2,88,546.9,414,0],"xy7-56":[52.1,88,547,414,2],"xy7-59":[52.2,88,547,414,2],"xy7-60":[52.2,88,546.6,414,2],"xy7-61":[52.1,88,546.7,414,0],"xy7-62":[52.2,88,547.1,414,2],"xy7-63":[52.1,88,546.9,414,0],"xy7-64":[52.3,88,546.9,414,0],"xy7-65":[52.1,88,547.1,414,2],"xy7-66":[52.1,88,546.8,414,2],"xy7-69":[61.7,134.9,538.3,428.6,0],"xy7-70":[61.6,134.8,538.1,428.7,0],"xy7-71":[61.6,135,537.9,428.5,0],"xy7-72":[61.6,134.6,538.5,428.1,0],"xy7-73":[61.6,134.5,537.8,428.6,0],"xy7-74":[61.3,134.7,538.3,428.6,0],"xy7-75":[61.6,134.6,537.8,428.6,0],"xy7-76":[61.8,134.6,538.1,428.7,0],"xy7-77":[61.7,135.1,537.8,428.8,0],"xy7-78":[61.6,134.8,538.3,428.6,0],"xy7-79":[61.6,135.2,537.8,428.6,0],"xy7-80":[61.7,134.9,538.1,428.8,0],"xy7-81":[61.7,134.7,538.1,428.8,0],"xy7-82":[25.8,79.7,573.6,529.5,0],"xy7-83":[25.8,80,573.6,529.2,0],"xy7-99":[61.8,134.4,537.9,428.5,0],"xy7-100":[61.8,135,537.5,428.6,0],"xy12-3":[67.2,118.7,529.3,441.9,0],"xy12-4":[67.5,118.7,529.4,442.2,3],"xy12-5":[67.3,118.7,529.1,441.9,0],"xy12-6":[67.4,118.8,529.4,442.1,3],"xy12-7":[67.5,118.8,529.1,442,3],"xy12-8":[67.5,118.8,529.3,442.1,0],"xy12-9":[67.3,118.6,529.2,442,0],"xy12-10":[67.3,118.5,529.4,441.9,3],"xy12-11":[67.5,118.9,529.2,442,3],"xy12-14":[67.5,118.6,529.5,442.3,0],"xy12-15":[67.3,118.7,529.3,442.1,3],"xy12-17":[67.3,118.6,529.4,442.3,0],"xy12-18":[67.3,118.6,529.4,442.2,3],"xy12-19":[67.3,118.7,529.3,442.1,0],"xy12-20":[67.5,118.6,529.3,442.2,0],"xy12-23":[67.1,118.5,529.4,442,0],"xy12-24":[67.1,118.6,529.3,441.9,3],"xy12-25":[67.3,118.7,529.3,442,3],"xy12-28":[67.2,118.7,529.4,442,0],"xy12-29":[67.2,118.9,529.3,442.1,3],"xy12-30":[67.6,118.8,529.1,441.7,0],"xy12-31":[67.4,118.6,529.3,442.1,3],"xy12-33":[67.2,118.8,529.2,441.9,0],"xy12-34":[67.4,118.8,529.3,441.9,3],"xy12-35":[67.3,118.7,529.2,442.1,0],"xy12-36":[67.4,118.9,529.3,441.9,3],"xy12-37":[67.5,118.8,529.4,442.1,0],"xy12-38":[67.1,118.9,529.2,442.1,3],"xy12-39":[67.4,118.5,529.4,442.4,0],"xy12-40":[67.5,118.8,529.3,442,3],"xy12-41":[67.3,118.6,529.5,442.3,0],"xy12-42":[67.4,118.7,529.4,442.2,0],"xy12-43":[67.3,118.7,529.4,442,0],"xy12-44":[67.5,118.8,529.2,441.8,3],"xy12-45":[67.3,118.8,529.3,441.8,3],"xy12-47":[67.4,118.8,529.3,442.2,0],"xy12-48":[67.5,118.6,529.3,442.2,3],"xy12-49":[67.5,118.6,529.4,442.3,0],"xy12-50":[67.3,118.9,529.3,442,0],"xy12-51":[67.4,118.6,529.4,442.1,0],"xy12-53":[67.2,118.6,529.2,442,0],"xy12-54":[67.2,118.5,529.3,442,0],"xy12-55":[67.2,118.6,529.4,442.1,0],"xy12-56":[67.2,118.5,529.3,442.2,3],"xy12-57":[67.1,118.7,529.4,442,0],"xy12-58":[67.4,118.6,529.4,442.3,3],"xy12-59":[67.2,118.9,529.2,441.9,3],"xy12-61":[67.6,118.6,529.2,441.6,0],"xy12-62":[67.1,118.7,529.4,442,0],"xy12-63":[67.1,118.6,529.4,442.1,0],"xy12-66":[67.3,118.7,529.2,442.1,0],"xy12-67":[67.1,118.5,529.3,442,3],"xy12-68":[67.3,118.6,529.4,442,0],"xy12-69":[67.2,118.5,529.3,442.1,0],"xy12-70":[67.1,118.6,529.2,442.1,0],"xy12-71":[67.2,118.5,529.4,442,0],"xy12-73":[58.4,196.7,541.7,467.5,0],"xy12-74":[58.4,197,541.5,467.6,0],"xy12-75":[58.5,196.8,541.5,467.5,0],"xy12-76":[58.5,196.5,541.7,467.8,0],"xy12-77":[58.5,196.9,541.6,467.6,0],"xy12-78":[58.5,196.8,541.5,467.6,0],"xy12-79":[58.5,196.9,541.6,467.8,0],"xy12-80":[58.4,196.4,541.6,467.8,0],"xy12-81":[58.5,196.8,541.5,467.7,0],"xy12-82":[58.4,196.3,541.6,467.8,0],"xy12-83":[58.3,196.2,541.8,467.5,0],"xy12-84":[58.4,196.5,542.1,467.9,0],"xy12-85":[58.4,196.4,541.7,467.9,0],"xy12-86":[58.3,196.3,541.5,467.8,0],"xy12-87":[58.5,196.7,541.6,467.7,0],"xy12-88":[58.4,196.9,541.6,467.7,0],"xy12-89":[58.5,196.8,541.6,467.6,0],"xy12-109":[67.4,118.8,529.3,441.9,3],"xy12-110":[67.2,118.5,529.4,442,0],"xy12-111":[67.2,118.5,529.4,442,0],"xy12-112":[67.2,118.5,529.4,442,0],"xy12-113":[58.6,196.8,541.4,467.6,0]};var ma={"ex6-104":[126,102,-.33,1,[27,84,46,85,55,74,72,69,95,72,121,58,143,57,158,42,185,40,184,54,196,52,193,45,210,39,240,39,212,70,217,98,240,111,254,120,247,127,258,137,256,147,247,139,243,158,232,144,203,151,206,165,180,179,163,169,117,178,112,199,75,199,66,165,65,144,44,137,27,122]],"ex6-105":[186,98,.43,1.06,[122,42,147,42,158,56,164,45,194,50,206,60,223,64,234,78,240,93,271,98,262,110,271,116,261,141,219,129,171,158,185,191,175,198,154,196,159,172,147,201,63,200,45,181,61,155,87,138,122,126,128,110,137,111,150,130,171,138,203,118,215,108,198,86,189,91,185,78,167,74,159,85,142,75,119,72],[152,127,165,107,184,104,194,96,203,108,175,131]],"ex6-112":[167,94,-.47,.97,[51,201,70,166,60,149,78,124,55,134,70,118,67,105,100,98,86,83,87,61,120,54,137,55,129,43,156,43,183,50,211,42,246,49,261,60,258,91,272,94,272,141,259,140,273,172,273,202]],"ex6-113":[129,111,.23,.89,[109,79,120,60,140,54,157,60,166,88,157,119,198,130,193,140,170,145,190,173,206,171,220,148,205,141,222,92,235,132,226,151,222,171,192,187,191,201,168,201,162,191,140,189,137,201,113,199,111,181,130,159,130,142,107,146,96,133,128,118,107,107]],"ex6-114":[145,118,-.22,1.1,[45.5,43,96,43,98.5,60.5,108.5,81.5,128,100.5,141.5,105,151.5,87.5,158.5,103.5,176.5,97,171,109.5,192,75.5,203,43.5,252,43.5,247.5,55.5,236,64,241.5,65.5,232.5,74,235.5,77,223.5,86.5,229,88,220,95.5,210,97,216,100.5,208,108,200,107.5,204,113,196.5,117.5,192,117,193.5,122,188.5,124.5,182.5,123,185,128.5,178,131.5,170,128,174,134.5,170,140,165.5,136.5,167.5,148,174.5,160.5,177.5,151.5,189,151,198,158.5,189,163,177,186.5,170,180,172.5,171.5,162.5,170.5,153,163,140.5,167.5,129,183.5,126,195,118,179.5,109.5,167.5,114.5,163,125,161.5,129.5,143,120.5,138,115.5,133,107.5,136.5,101.5,127,95.5,130.5,90.5,122,84.5,123,78.5,116,83,113,74,114.5,71.5,108.5,78,106.5,66.5,105,65.5,99.5,73.5,97.5,57.5,93.5,55,87.5,66,86,51.5,78,59,76,47,69,51,62.5,43.5,57.5,49.5,55],[96,43.5,141,43.5,154,48,160.5,56,163.5,68.5,160.5,80,149.5,93,136.5,102.5,115.5,92,127.5,75.5,131,62.5,126.5,54.5,98.5,51]],"ex6-115":[153,116,.28,1.04,[30,47,57,60,78,48,93,55,118,48,144,64,155,54,172,66,173,87,215,68,238,48,272,42,275,103,241,122,189,128,175,140,185,149,172,147,171,179,148,183,136,192,127,155,98,140,67,126,29,121]],"ex6-116":[109,125,-.48,1.03,[53,42,97,44,117,75,123,47,136,85,153,57,150,86,178,60,171,91,202,85,185,103,276,81,249,100,278,94,278,111,244,123,278,122,210,144,225,156,166,150,163,170,128,168,116,157,90,183,103,142]],"ex8-105":[135,118,.29,1.08,[2,132,91,122,106,112,120,110,145,90,165,85,230,37,176,98,183,111,221,116,213,72,235,88,246,106,264,107,280,123,291,156,277,163,257,166,263,175,206,164,162,179,152,189,132,192,118,176,101,169,76,196,85,170,100,158,90,132,3,136]],"ex8-106":[172,75,-.35,1.02,[10,170,30,135,49,121,76,117,88,82,105,98,105,129,145,124,159,117,142,80,101,35,185,70,205,67,225,82,248,58,281,46,298,50,279,61,276,75,251,88,230,91,236,111,223,140,213,148,229,168,228,201,213,196,211,159,194,180,173,199,155,200,167,178,167,158,101,178,58,185,22,183]],"ex8-107":[93,131,.43,1.14,[21.5,56.5,29.5,63.5,50.5,58,68.5,52.5,69,38.5,146.5,38.5,154.5,48.5,160.5,38.5,165,38.5,158,55,163.5,60.5,225.5,46,222,52,165.5,69.5,169.5,81,164,89.5,158,101,149.5,106.5,150,93.5,148,84.5,143.5,86,128.5,100.5,146.5,75.5,145,71.5,123.5,67,146.5,68,145,56.5,134,49,122.5,49,115.5,54,114,63,101.5,79,95.5,95.5,106,119,110,132,117,116,148.5,133,157.5,159.5,177.5,162.5,203,163,225.5,155,235,151.5,226,133.5,245,121,267.5,125,277,131.5,280,146,279,164.5,252.5,192.5,245,179.5,225.5,188.5,212.5,195.5,189.5,203,160.5,199.5,146.5,196,132.5,191,102.5,188,94.5,181.5,74,156.5,90,153,79.5,139.5,73,126.5,75,112,65,124.5,67.5,138.5,78,160,77,171.5,70,179.5,59.5,181,50.5,172,47,164,50.5,160,35.5,146.5,27,131,28.5,145.5,17,145.5,5.5,136,4,122,9.5,99.5,28.5,94,42,92.5,58.5,74,36.5,75,22.5,87.5,19,84,27,70.5],[174,138,189.5,125.5,202,106.5,214.5,95,238.5,81,251.5,70.5,263,70,266,79.5,276.5,84.5,283,99.5,280,135.5,267,126.5,268.5,105.5,258,98.5,239,100.5,234.5,92,218.5,99.5,209,110.5,195.5,133.5,187.5,150.5,181.5,149]],"ex8-108":[153,120,-.27,.93,[38,199,69,164,96,143,81,125,86,99,97,83,94,68,120,66,128,47,146,51,158,40,172,42,186,61,198,46,213,45,215,61,228,62,235,79,223,101,222,117,244,134,258,167,280,199,231,200,206,161,177,157,167,181,155,159,149,181,137,161,108,174,90,201]],"xy12-11":[175,148,.32,1.07,[38,145,45,123,63,109,90,129,102,154,121,163,143,153,106,138,107,125,120,130,114,79,166,121,192,123,204,87,194,62,250,81,265,148,242,120,216,124,211,135,225,149,214,157,235,183,227,190,257,195,256,211,234,217,145,217,147,200,129,198,106,183,95,188,77,177,53,195,32,192],[129,92,162,123,128,129]],"bw9-117":[214,86,-.43,1,[22,144,43,120,79,102,79,92,121,96,123,71,146,87,166,83,193,64,202,41,211,41,209,75,230,48,219,77,247,54,263,51,231,92,278,130,267,148,234,109,215,112,209,127,216,162,208,183,234,191,229,204,201,193,192,212,121,212,90,197,65,210,43,210,81,190,97,167,78,174,67,159,22,159]],"bw9-118":[176,128,.36,.91,[91,126,104,99,115,103,128,85,162,80,167,70,175,61,188,60,198,75,184,90,194,120,182,145,201,141,213,165,200,158,201,176,186,164,184,181,162,155,146,165,118,158,111,132]],"bw9-119":[161,105,-.28,.93,[33,70,85,79,90,98,110,73,128,60,118,44,159,44,150,63,181,71,200,56,226,54,241,94,233,120,250,123,227,140,253,153,275,210,128,210,100,182,79,164,75,155,61,149,74,139,81,126,67,114,70,98,39,88]],"bw9-120":[198,104,.44,1.13,[24,185,48,155,26,167,24,130,44,122,79,128,90,110,67,111,40,60,70,54,104,67,138,97,169,82,195,68,172,45,207,44,233,75,258,107,252,117,210,106,208,126,240,131,275,175,243,155,176,160,217,190,190,205,209,211,25,211]],"bw9-121":[167,107,.21,.94,[119,135,127,112,152,85,174,73,194,78,209,96,202,162,172,210,121,195]],"bw9-122":[130,128,-.19,1.12,[98,126,106,106,125,92,143,89,162,91,180,100,193,115,199,138,194,162,178,181,159,189,137,189,119,180,106,164,98,147]],"xy7-92":[164,143,.44,.91],"xy7-93":[195,137,-.49,1.04],"xy7-94":[63,155,.35,.93],"xy7-96":[98,150,-.33,1.06],"xy7-97":[187,140,.58,.98],"xy7-98":[131,131,-.65,1.04],"xy7-99":[86,133,.34,1.12,[56,139,66,115,75,107,69,96,93,83,107,95,129,68,139,68,118,100,142,112,152,144,163,171,138,169,118,188,91,192,66,204,73,180,57,166],[173,103,190,90,213,95,225,70,225,96,243,117,226,127,205,151,185,150,169,122]],"xy7-100":[188,127,-.31,.92,[81,184,89,163,124,145,123,106,135,87,210,74,233,74,249,87,248,108,240,122,173,168,140,202,119,209,92,202]],"xy12-109":[168,138,.35,.93,[32.5,57.5,106.5,57.5,114.5,66,82,72.5,114,89.5,116.5,117,85.5,108.5,57,107,33.5,119],[102.5,74.5,157,77,119,56,235.5,56,215.5,84.5,248,75,264,80.5,221,110,256,111,267,130,233.5,124,206,139,172.5,131.5,159,145.5,154,122,143,116,121.5,116,129,108.5,147.5,105,133,94,105,82]],"xy12-110":[146,85,-.22,1.17,[81,108,84.5,96.5,93,89.5,96,80,103,72.5,113,69,123.5,72.5,129,78.5,136,69.5,148.5,65,158.5,68,166,78,177.5,69.5,188.5,70,198,75.5,201,88,210.5,96,214.5,108,210.5,121.5,200,129,192.5,129,186,124,181,108.5,175,104,169.5,120.5,166.5,136,158,136,149.5,129,140.5,137,132.5,138,121,134.5,113.5,123.5,102,128,93.5,125.5,99,117.5,94,111.5]],"xy12-111":[190,162,.44,1.16,[95.5,202.5,100.5,197,115,185.5,142,172.5,169,160,202.5,150,228.5,143,238.5,143,240,146.5,233,154.5,218,163.5,196,174.5,166.5,187,146,194.5,125.5,202,115.5,214.5,112,217.5,106.5,216,106,206,96.5,206]],"xy12-112":[115,159,-.26,.91,[95.5,75,122.5,83.5,134.5,83,133,89,106,102.5,96.5,99,120.5,90,102,85],[195,88.5,221.5,91.5,235,93.5,223,98,214,98,227.5,106.5,222.5,109,204.5,100,193.5,92]],"xy12-113":[70,136,.42,1.2,[40,99,113,99,91,112,94,140,88,145,104,184,83,176,78,157,64,150,56,176,28,174],[67,108,78,110,84,122,80,136,58,141]]},ha={"xy12-15":[150,125,.27,0,[83,169,71,158,64,141,67,123,77,112,81,94,97,84,105,74,122,68,136,70,150,85,165,89,175,74,203,64,196,70,229,66,205,79,224,85,231,105,208,89,199,89,209,102,207,122,200,103,196,93,203,122,196,171,214,176,225,188,227,203,217,188,194,182,194,201,214,220,178,215,134,219,108,216,94,208,80,205,71,199,69,182]],"xy12-25":[150,125,.27,0,[71,128,71,113,81,100,105,91,110,70,120,65,136,75,158,74,169,65,185,65,195,89,220,98,231,110,233,130,209,157,203,159,192,174,193,193,217,213,218,222,191,220,175,210,174,197,162,183,134,181,117,197,116,210,100,218,75,220,77,204,100,193,110,172,95,151,78,160,65,157,64,142]],"xy12-34":[150,125,.27,0,[82,131,79,122,91,116,82,106,93,109,117,72,109,98,127,94,144,83,176,80,201,67,200,80,212,73,205,87,218,113,220,143,206,169,168,185,153,192,145,211,131,212,126,196,139,173,122,144,105,159,99,175,82,170,89,145,104,134],[145,194,162,188,178,195,202,194,210,188,224,194,239,187,256,193,254,209,237,211,223,210,197,211,161,211,147,213],[92,174,94,185,92,193,87,197,82,195,81,189,85,194,91,191,91,183,89,174],[111,155,114,173,114,191,117,198,125,201,129,199,128,203,122,204,115,202,111,190,111,173,109,157]],"xy12-36":[150,125,.27,0,[108,176,109,157,135,181,131,162,120,147,120,134,111,125,113,107,125,98,138,76,164,63,144,88,159,87,171,94,185,84,222,76,203,96,211,108,193,112,193,135,209,131,226,127,242,135,248,151,240,174,215,191,199,197,198,216,185,217,184,199,141,194,125,212,102,207,57,166],[154,176,178,174,183,194,146,189],[191,156,204,140,221,133,237,137,241,157,234,174,200,191]],"xy12-38":[150,125,.27,0,[131,63,147,83,154,83,170,63,180,68,167,85,173,93,191,77,198,84,178,107,171,126,181,125,232,108,239,114,203,136,209,154,222,156,220,169,205,170,199,176,214,207,178,216,171,176,156,162,155,139,145,139,140,164,125,177,128,190,118,215,86,208,101,176,91,168,80,169,77,158,90,154,95,136,60,115,67,108,110,130,128,125,127,102,102,85,109,77,128,90,136,84,120,69]],"xy12-42":[150,125,.27,0,[46,84,99,94,84,70,127,101,118,74,132,95,162,77,150,97,204,71,185,93,261,69,227,98,249,93,200,122,231,120,181,139,203,162,176,160,201,174,172,172,186,202,164,190,168,210,154,195,147,216,137,195,124,215,130,188,110,197,121,177,106,163,81,158,98,150,81,146,107,134,80,114,94,117]],"xy12-45":[150,125,.27,0,[84,168,79,151,93,132,91,109,71,85,89,92,88,63,105,71,119,92,134,71,143,84,165,69,180,70,180,89,197,85,184,104,209,107,221,117,212,133,227,134,219,147,231,187,214,214,184,221,169,210,95,214,88,204,66,188,57,153]],"xy12-53":[150,125,.27,0,[102,127,112,118,117,108,139,111,150,117,168,109,187,112,194,124,215,120,208,127,197,131,195,151,176,168,174,160,184,143,163,145,152,149,140,144,129,148,110,139,106,131],[111,91,118,87,129,91,140,98,154,101,184,99,205,100,216,105,220,114,216,122,210,121,216,116,215,109,206,104,190,102,161,103,140,105,123,102]],"xy12-59":[150,125,.27,0,[69,112,72,91,83,83,105,97,96,111,127,107,144,94,172,102,162,77,157,71,177,60,191,65,201,81,218,104,213,123,192,127,203,158,196,171,198,186,186,206,200,212,197,221,167,221,167,203,157,192,145,197,151,219,118,220,120,212,132,207,124,194,123,178,101,175,88,165,94,137,80,132]],"xy12-62":[150,125,.27,0,[90,104,123,108,121,84,136,66,141,89,148,61,160,63,160,86,171,74,173,92,179,95,176,108,209,111,184,131,203,158,197,163,183,155,168,170,174,199,191,220,170,221,157,173,134,168,117,180,119,195,101,210,96,207,109,190,108,177,123,157,116,151,95,164,94,156,104,144,103,129,109,119]],"xy12-63":[150,125,.27,0,[75,86,108,80,123,71,154,72,204,71,190,108,209,104,207,123,224,130,234,152,232,171,221,188,194,197,176,214,153,203,111,194,95,207,101,185,86,170,87,145,95,120]],"xy12-70":[150,125,.27,0,[77,97,113,87,134,66,153,62,175,67,200,87,235,98,228,107,237,116,216,119,228,127,215,128,220,152,239,141,233,160,206,196,190,207,199,217,182,217,170,210,125,210,92,215,103,204,85,182,79,164,87,127,79,126,90,116,71,115,86,106]]};var po=["ex6","ex8","bw9","xy7","xy12"];function be(e){let t=/^pokemon:(?:EX6|EX8|BW9|XY12):([a-z0-9]+-\d+):en::$/.exec(e)?.[1]??e,[a,r]=t.split("-"),i=po.indexOf(a);if(i<0)return;let o=parseInt(r,10);return{key:t,series:i,number:o,frame:ua[t],entry:ma[t],reserve:ha[t]}}function Ve(e,t){return t===6||e.key==="xy12-112"||!e.reserve&&(!e.entry||t===10)}var uo=`
  vec2 pos=vec2(artUv.x,1.-artUv.y);
  vec2 paper=pos*vec2(600.,838.);
  vec2 metric=paper/600.;
  vec2 eye=clamp(liveTilt*vec2(3.12,2.85),-1.26,1.26);
  float turn=eye.x+.32*eye.y;
  float side=.46*eye.x-.91*eye.y;
  float mode=uPress.y;
  bool goldStar=uSeries==1.&&uSerial>=105.&&uSerial<=107.;
  bool birds=uSeries==0.&&uSerial>=114.;
  bool hand=uHeritage.w>0.&&mode!=6.;

  float roll=dot(pos-.5,vec2(.94,.58))+.62*turn-.17;
  float gleam=pkPeak(roll,4.9);
  float grain=flakeHash22(floor(paper*.69)).y-.5;
  float lining=min(min(paper.x,600.-paper.x),min(paper.y,838.-paper.y));
  float rim=1.-smoothstep(22.,26.,lining);
  vec2 die=uPaper.y>.5?texture2D(uBookPlate,pos).rg:vec2(.5,.72);
  bool restored=uSeries==4.&&mode==2.&&!hand&&uPaper.y>.5;
  float relief=(hand||restored)?die.r:0.;
  vec2 local=(paper-2.*uHeritage.xy)/600.;
  float rake=uHeritage.z;
  float axis=dot(local,vec2(1.,rake));
  float strength=hand?uHeritage.w:1.;
  float catchAt=pkPeak(axis-.48*side+.09,8.);
  float pulse=pkPeak(length(local)-.10-.37*side,9.);
  float ink=1.-.69*smoothstep(.10,.46,fwidth(artLuma));
  float white=1.-.85*smoothstep(.71,.99,artLuma);
  float body=smoothstep(.024,.255,artLuma);
  float gloss=(.28+.72*body)*(.46+.54*white)*ink;
  float metal=smoothstep(.025,.26,min(art.r,art.g)-art.b)*smoothstep(.54,.89,art.r);
  vec3 gold=vec3(1.,.78,.36),silver=vec3(.81,.91,1.);
  vec3 pkTint=silver;
  vec3 rainbow=prismSpectrum(.75*axis-.64*turn+.35*side+uCardSeed*.47);
  vec3 film=mix(rainbow,silver,.29);
  vec3 base=vec3(0.),accent=vec3(0.);
  float pkZone=0.;
  ${ca}
  else if(mode==0.){
    // Keep the original paper below the clear spot varnish.
    pkTint=vec3(1.,.95,.85);
    float sheet=pkPeak(dot(pos-.5,vec2(.79,.62))+.59*(eye.x+.38*eye.y),3.3);
    base=art*(.017*grain-.005)+pkTint*gloss*(.015+.052*sheet+.015*coatGlint);
    if(uSerial==110.){
      // Project the moving window reflection onto each printed balloon.
      // Centres and radii are from the 600 \xD7 838 face, in draw order.
      vec3 bulb=paper.x<232.?vec3(199.,217.,37.):paper.x<300.?vec3(266.,236.,37.):
                paper.x<362.?vec3(336.,236.,37.):vec3(390.,220.,37.);
      // The upper balloons overlap the lower row along curved outlines.
      vec3 front=paper.x<258.?vec3(224.,177.,37.):vec3(364.,178.,37.);
      if(length((paper-front.xy)/vec2(37.,40.))<1.)bulb=front;
      if(length((paper-vec2(295.,169.))/vec2(37.,40.))<1.)bulb=vec3(295.,169.,37.);
      vec2 d=(paper-bulb.xy)/vec2(bulb.z,bulb.z+3.);
      float radius=length(d);
      float shift=(bulb.x-291.)*.004;
      vec2 normal=d+vec2(.38,.33)-vec2(.46*turn+.27*shift,.36*side);
      float light=pkPeak(length(normal*vec2(1.31,.81)),3.25)*(.23+.62*pkPeak(turn+shift,2.35));
      pkZone=aperture*relief*(1.-smoothstep(.83,.99,radius))*
         smoothstep(.35,.66,art.r)*(1.-smoothstep(.23,.46,art.b-art.r));
      accent=pkZone*ink*(mix(silver,rainbow,.17)*(.035+.83*light)-.108*art*radius);
    }else{
      bool leaf=uSerial==109.;
      float pigment=leaf?art.g-max(art.r,art.b):art.r-art.g;
      pkZone=aperture*relief*smoothstep(.052,.19,pigment);
      float shine=pkPeak(axis-.42*side+.13+.24*pigment,8.);
      vec3 glossInk=leaf?vec3(.66,1.,.84):vec3(1.,.68,.53);
      accent=pkZone*gloss*(glossInk*(.054+.35*shine+.16*catchAt)-.13*art);
    }
  }else if(uSeries<=1.||mode==2.){
    // Preserve the two disc sizes and the responsive EX border. Keep all
    // stamped stars behind the illustration on registered opaque silhouettes.
    float field=aperture*(1.-relief);
    float silverEdge=mode==22.?1.-smoothstep(uSeries==1.?17.:22.,uSeries==1.?21.:26.,lining):0.;
    pkZone=max(field,silverEdge);
    float sweep=dot(pos-.5,vec2(.79,.62))+.54*(eye.x+.38*eye.y);
    float halo=.38+.62*pkPeak(sweep+.16,2.9);
    float incidence=pkPeak(sweep,3.3);
    vec3 specks=pkFlecks(metric,8.,2.,uCardSeed,turn,eye.y)
        +.71*pkFlecks(metric,22.,2.,uCardSeed+.453,turn,eye.y);
    vec3 stock=mix(film,silver,.38);
    vec3 rimGlow=stock*(.039+.235*incidence+.12*pkPeak(sweep+.16,13.));
    float printed=smoothstep(.48,.82,artLuma);
    vec3 star=halo*specks*(.74+.28*(1.-printed));
    vec3 fieldFoil=stock*(.038+.138*incidence)+.18*printed*pkPeak(sweep+.16,13.)*silver;
    base=silverEdge*(rimGlow+.64*star)+field*fieldFoil*ink;
    if(restored){
      // On pale reprints preserve the silhouette and the pearl absorption.
      float pearl=field*smoothstep(.49,.87,artLuma)*ink;
      base-=pearl*(1.-film)*(.041+.101*pkPeak(axis+.58*turn-.21,5.3));
      accent=field*star+pearl*(specks-.18)*.25;
    }else{
      base+=field*star;
      float face=relief*(goldStar?1.:aperture);
      float sheen=pkPeak(axis+.47*side+.18*(artLuma-.53),7.);
      vec3 tint=mix(silver,art,.36);
      if(goldStar){
        bool amber=uSerial==105.;
        float chrome=amber?art.g-art.b:art.b-art.r;
        face*=smoothstep(.045,.24,chrome);
        tint=amber?gold:vec3(.41,.88,1.);
      }else if(uSeries==0.&&uSerial==113.){
        face*=smoothstep(.62,.71,pos.x)*smoothstep(.12,.44,art.r-art.b);
        tint=vec3(1.,.67,.23);
      }else if(uSeries==4.){
        // Evolutions stamp sits above the art in this scan.
        face*=1.-smoothstep(368.,385.,paper.y)*smoothstep(286.,322.,paper.x);
        face*=smoothstep(.12,.48,art.r-art.b);
        tint=vec3(1.,.6,.18);
      }else if(uSeries==1.){
        face*=smoothstep(.26,.63,artLuma);
        tint=vec3(.65,.86,1.);
      }else{
        face*=smoothstep(.14,.44,artLuma);
        tint=uSerial==104.?vec3(.41,.87,1.):uSerial==105.?vec3(1.,.61,.27):vec3(.55,1.,.69);
      }
      accent=face*ink*(tint*(.019+.26*sheen+.091*pulse+.085*catchAt)-.14*art)
          +silverEdge*silver*gloss*pkPeak(axis-.48*side+.09,10.)*.17;
    }
  }else if(mode==14.){
    // Gold-bordered numbered sheets. The label and art are separate from
    // the metal edge. Equipment glints on the bowl, bottle or enamel.
    bool item=uPress.z==3.;
    float rail=max(rim,metal*(1.-aperture));
    float field=aperture*(1.-relief);
    pkTint=gold;
    pkZone=max(rail,aperture);
    float brush=sin(paper.y*.77+grain*.56);
    brush*=1.-smoothstep(1.1,3.15,fwidth(paper.y)*.77);
    base=gold*rail*ink*(.059+.33*gleam+.062*brush*gleam);
    base+=field*gloss*(item?gold:film)*(.053+.124*pkPeak(roll+.29,5.)+.075*grain);
    vec2 normal=local*vec2(1.,1.28)+vec2(.12*eye.x,.17*eye.y);
    float polish=item?pkPeak(length(normal)-.089,25.):catchAt;
    if(uSerial==118.)polish=pulse;
    if(uSerial==120.)polish=pkPeak(local.x-.55*local.y+.52*side,13.);
    vec3 tint=item?mix(silver,gold,.26):mix(silver,rainbow,.22);
    accent=relief*tint*ink*(.052+.218*polish+.091*pkPeak(axis-.43*side+.08,18.));
    accent+=field*gloss*film*(.021+.128*pkPeak(axis+.26*turn-.37*side,7.));
  }
  vec3 deposit=uCompare==1?base:uCompare==2?accent:base+accent;
  color=art+(registeredLight?deposit:deposit*(1.-art*.86));
`,ga=`
  float aperture=0.;
  if(uWindow.z>1.){
    vec2 paper=vec2(artUv.x,1.-artUv.y)*vec2(600.,838.);
    vec2 drift=(paper-vec2(300.,260.))/vec2(470.,330.);
    vec4 box=uWindow+uWindowSlope*drift.yxyx;
    vec2 edge=min(paper-box.xy,box.zw-paper);
    float dist=min(edge.x,edge.y);
    float aa=clamp(.56*max(fwidth(paper.x),fwidth(paper.y)),.6,1.6);
    float badge=mod(uCorner,4.);
    if(badge==1.){
      vec2 centre=box.xw+vec2(14.,22.);
      dist=min(dist,length((paper-centre)*vec2(1.,1.16))-44.);
    }else if(badge==2.){
      dist=min(dist,length((paper-vec2(65.,90.))*vec2(1.,1.22))-49.);
      dist=min(dist,max(paper.y-95.,paper.x+paper.y-437.));
    }else if(badge==3.){
      dist=min(dist,max(paper.x+paper.y-222.,paper.y-143.));
    }
    if(uCorner>=4.)dist=min(dist,max(405.-paper.x,paper.y-103.));
    if(uSeries==2.&&uPress.z==3.&&uSerial>=100.&&uSerial<=105.)
      dist=min(dist,max(395.-paper.x,paper.y-153.));
    aperture=smoothstep(-aa,aa,dist);
  }
  vec3 epochTint;
  float epochZone;
  if(uOriginalStock>.5){
    ${Le}
    epochTint=pkTint;
    epochZone=pkZone;
  }else{
    ${uo}
    epochTint=pkTint;
    epochZone=pkZone;
  }
  vec3 pkTint=epochTint;
  float pkZone=epochZone;
`;var va={"base1-1":[64,99.5,538.7,434.1,0,-.4,-.1,-.7,1],"base1-2":[63.5,98.3,538,432.8,-.1,.9,-.3,.6,1],"base1-3":[62.8,101,536,433.8,.1,.9,.5,1.5,0],"base1-4":[64.9,99,538.4,433.1,-.7,.2,-.7,.2,1],"base1-5":[63.8,99.9,537,434.3,-.3,.1,0,-.1,0],"base1-6":[65,99.9,535.9,432.9,.8,.6,1.6,.7,1],"base1-7":[63.5,99.2,535.5,433.8,0,-.6,.7,-.1,0],"base1-8":[64.3,99,538,433,.2,1.1,.1,1.9,1],"base1-9":[62.1,100,535.9,432.7,-.4,1.2,-.6,1.2,1],"base1-10":[65.4,98,537.5,432.1,0,-1.6,.4,-1.2,0],"base1-11":[65.9,101.6,539.1,435,-.8,1.4,-1,1.8,1],"base1-12":[63.2,100.8,535.6,433.9,-.1,.7,.4,1.1,1],"base1-13":[64.4,101.3,538.9,435.7,-.1,.6,-.2,.8,1],"base1-14":[61.5,100.1,536.8,434.2,-.7,1,-.1,1.1,1],"base1-15":[63.9,99.7,536.9,432.5,-1.2,2.2,-1.1,2.9,1],"base1-16":[63.7,97,537.6,430.9,-.8,1,-.7,.9,0],"base3-1":[60.6,93.9,539.1,429.9,-.3,-.8,.1,-.2,1],"base3-2":[60.5,92.2,540.1,428.5,-.7,1.6,-.8,1.8,0],"base3-3":[60,92.7,537.7,428.9,-.2,.6,1,.8,0],"base3-4":[61.8,94.3,539.6,428.9,-1,.8,-1.1,1.1,1],"base3-5":[60.7,91.9,539.9,428.4,.5,.3,0,.4,1],"base3-6":[59.9,93.9,539,430.7,.8,.8,.7,1.1,1],"base3-7":[61.6,95.7,540.7,429.5,-.3,1.5,-1,1.4,0],"base3-8":[59.1,94.8,539.5,430.3,.2,.6,.6,.5,1],"base3-9":[62,92.4,538.7,428,1.6,.4,.5,.3,1],"base3-10":[61.5,94.4,539.4,428.8,-.5,.1,-.3,.2,0],"base3-11":[61.5,94.7,537.9,427.6,-.4,1.8,-1,1.9,1],"base3-12":[60.2,92.6,537.8,428.1,.7,.9,.9,1,0],"base3-13":[61.8,95.1,542.2,430.4,-.8,.5,-.6,.8,1],"base3-14":[62,92.8,537.8,427.5,-.5,1.2,-.4,1.5,1],"base3-15":[60.7,93.2,537.9,426.1,-.3,1.3,-.4,1.7,0],"base5-1":[62.9,95.4,537.2,429.2,.2,-1.1,-.5,-.9,1],"base5-2":[64.6,94.9,535.7,428.2,1,.5,-2.1,.6,1],"base5-3":[63.2,94.8,536.1,428.1,-.3,1.9,.1,1.4,1],"base5-4":[64.6,96.4,534.7,429.3,-.1,-.2,.1,-.8,1],"base5-5":[66.3,95.2,535.1,427.3,-.7,1.3,-.6,1.6,1],"base5-6":[65.4,97,533.8,429,.7,.7,.8,.6,1],"base5-7":[65.8,99,536.9,431.5,0,.1,0,0,1],"base5-8":[66.1,96.1,537.2,429.5,.8,1,.7,0,1],"base5-9":[63.4,95.5,534.4,428.6,.2,1.4,.4,1,1],"base5-10":[64.7,96,535.5,428.7,-.9,.5,-.7,.1,1],"base5-11":[65.9,99.2,534.8,429.6,0,1.9,-1,1.9,1],"base5-12":[64.1,97,536.8,428.8,-.6,1.9,-.6,1.8,1],"base5-13":[65.1,97.7,535.6,429.6,1,-.2,-.7,-.3,1],"base5-14":[63.1,96.3,536.3,429,.4,.8,.6,.8,1],"base5-15":[55.3,189.1,556.5,466.7,.2,1.9,.4,1.5,0],"base5-16":[54.1,188.8,557.4,467.5,.1,.6,.1,.3,0],"base5-17":[18.1,121,582,617.1,-.6,1.1,.1,1,0],"base5-83":[63.8,94.6,536.2,427.7,-.2,2.6,-.3,1.8,1],"neo1-1":[65.9,98,531.9,428.1,-.6,-.1,-.8,.7,2],"neo1-2":[64,96.8,532.8,427.3,.5,0,.3,0,2],"neo1-3":[65.2,96.2,535.2,427.6,-.1,.8,.8,.7,2],"neo1-4":[66.7,96.8,534.6,427.7,.1,.1,.1,0,2],"neo1-5":[66.2,98.8,531.9,428.6,.4,-.1,.5,-.3,2],"neo1-6":[66.2,100.6,532.4,430.3,-.4,.8,0,.9,0],"neo1-7":[68.6,100.2,536.1,429.5,.1,-.3,.8,-.1,2],"neo1-8":[66.7,98.2,533,428.4,.4,-.6,.4,.4,2],"neo1-9":[66.3,100.1,533.1,429.2,.8,-.2,-.2,.8,0],"neo1-10":[65.5,97.3,533.9,427.9,-.9,-.8,-.1,-1.4,2],"neo1-11":[64.9,97.9,533.8,428.8,-.1,.9,0,1.4,2],"neo1-12":[63,97.3,535.5,429.4,-.5,.8,.7,.9,0],"neo1-13":[67.8,99.1,535.4,430.6,-.7,-.2,-.7,-.1,0],"neo1-14":[66.6,98,534.9,428.5,.4,.3,-.1,.3,2],"neo1-15":[63.2,94.7,535.2,428.1,-.1,1.3,-.2,1.4,2],"neo1-16":[68.1,97.3,535.1,427.7,.4,-.2,.7,-.4,2],"neo1-17":[65.6,96.7,532.7,427.7,.3,-.2,.8,-.4,2],"neo1-18":[65.1,97.4,534.7,428.3,.1,1.3,0,.7,2],"neo1-19":[23.2,116.3,579.2,606.1,-.5,.3,-.6,.4,0],"neo4-1":[61.7,96.2,535.4,430,.1,1.6,.2,.8,2],"neo4-2":[64.6,96.1,537.3,431.6,-1.9,2.6,0,.9,2],"neo4-3":[62.6,98.6,536.5,432.1,-.8,.8,0,1,2],"neo4-4":[59.8,96.6,533.8,429.9,1,1.5,-.6,1.5,2],"neo4-5":[61.2,96.6,534.5,432.4,-.5,0,-3.8,-.4,2],"neo4-6":[62.6,96.3,534.1,431,1.2,.9,1.9,.9,2],"neo4-7":[64.1,96.8,536.8,429.8,0,.2,.3,1.6,2],"neo4-8":[63,97.4,534.1,430.5,.4,.2,2.7,.6,2],"neo4-9":[63.9,97,534.3,430.2,-.5,.1,.1,.1,2],"neo4-10":[64.3,98.9,535.8,430.6,-.5,2.4,-1.1,1.6,2],"neo4-11":[64.4,99,534.6,431.7,-.7,1.6,-1.7,1.8,2],"neo4-12":[64.3,98.5,535.1,430.8,-.2,1,.6,1,2],"neo4-13":[63.2,97.7,534.4,431.5,3.1,.5,.9,0,2],"neo4-14":[62.3,98.8,533.7,432.3,-.2,1.8,-.3,1.3,2],"neo4-15":[63.8,98.1,535.4,431.1,.1,-.3,-3.1,.1,2],"neo4-16":[18.4,119.6,578.5,614.9,-.1,1.7,.3,1.8,0],"neo4-106":[66,97.3,535.7,429.4,-.4,1.1,.1,1.7,0],"neo4-107":[66.2,96.6,536.5,430.6,1,1.4,-.9,.9,0],"neo4-108":[64.6,98.9,537.1,431.5,-.7,.8,0,1.3,0],"neo4-109":[65.3,98.3,534.7,431.8,.1,1.1,-.3,2,0],"neo4-110":[64.2,97.5,535.6,432.7,.3,.1,-.8,2.5,0],"neo4-111":[63.5,99.4,535.1,430.7,-.4,1.7,-.2,1.8,0],"neo4-112":[65.5,96.7,535.1,430.4,-.7,.4,-.3,.5,0],"neo4-113":[65,97.8,536.5,430.9,-.8,.2,-.7,3.6,0]};var mo={"base1-1":[23,123,-.29,.86,[70,6,108,38,132,37,172,10,145,55,161,73,144,85,164,95,177,98,191,132,201,141,194,158,176,155,177,168,143,169,137,137,122,114,104,116,93,134,102,154,68,166,41,161,37,151,52,142,61,108,70,104,80,78,73,65,89,51]],"base1-2":[208,40,.34,1.04,[51,40,67,19,94,17,117,19,123,31,150,48,156,30,168,24,179,35,187,89,183,113,184,137,194,150,173,155,164,167,137,162,118,151,94,165,66,163,78,149,71,132,70,105,49,102,45,92,61,66]],"base1-4":[145,21,-.38,1.02,[74,20,141,74,161,65,178,13,168,5,218,27,232,58,235,93,217,70,197,64,175,79,194,96,183,108,205,127,211,144,200,151,201,164,192,163,177,160,175,155,166,146,135,144,128,158,111,167,116,155,90,151,72,139,54,123,73,104,86,113,80,130,110,138,114,117,89,130,78,120,94,116,112,106,69,83,82,73,83,41],[88,37,91,71,125,78]],"base1-10":[41,25,.25,.88,[92.5,9,99.5,9.5,108,17.5,122,14.5,129,10.5,137,10,132,32,134,40.5,141,50.5,143.5,67,147.5,75,161,82.5,171.5,82.5,180,84.5,185.5,96.5,186,109.5,180,128,170,138,160,143.5,165,153,170,163.5,158.5,163.5,154.5,167,146,164,141,158.5,147.5,146,143.5,142.5,131,142.5,118,138,116,148.5,122,153,112.5,157.5,93.5,163,82.5,161.5,81,156,88,150.5,105,149,109.5,144.5,99,125.5,97.5,114,102,98,81.5,91.5,70.5,95.5,70,73.5,78.5,79,87,78.5,88.5,89,101.5,90,109.5,77,110.5,64.5,102,62.5,92.5,65,91.5,54,87.5,46.5,89,36,92,25.5],[157.5,135,157.5,116.5,162.5,96,168.5,89,176,89,179.5,100.5,176,117.5,164.5,131.5]],"base1-15":[14,78,.44,1.06,[0,159,42,103,6,106,27,78,48,69,46,47,64,25,104,8,128,18,152,9,201,30,207,73,190,91,223,111,238,164,201,165,171,166,149,163,126,167,101,164,74,156,60,153,38,159]],"base1-16":[37,98,-.19,.8,[4,29,75,40,50,14,96,51,100,9,111,50,147,19,132,47,177,15,162,39,233,14,175,63,205,68,151,84,176,103,144,109,148,139,121,121,129,146,119,137,117,163,112,141,97,159,105,135,85,141,99,120,82,144,85,116,52,99,76,90,47,90,77,77]],"base3-2":[26,116,.27,.97,[4,4,40,19,78,78,72,24,82,40,105,8,106,42,133,33,114,64,124,78,158,49,179,14,232,1,228,26,219,43,191,59,207,60,196,70,155,81,174,87,149,98,161,109,208,95,231,101,230,123,194,142,160,145,176,163,153,157,140,146,151,159,147,162,137,158,127,149,121,144,69,137,50,153,55,167,42,156,47,135,71,128,92,126,75,99,65,107,57,86,26,90,45,78,11,54,24,53]],"base3-4":[181,70,-.34,.76,[36,106,37,73,73,41,77,66,99,45,101,30,79,29,64,17,68,14,82,24,114,22,110,13,122,8,119,16,130,26,144,54,137,68,150,77,155,112,174,107,176,118,196,127,201,144,196,151,181,158,172,159,180,150,180,145,168,142,149,142,132,158,116,164,71,158,58,139,67,116,86,94,77,89,64,98,48,87]],"base3-5":[200,113,.17,1.05,[71,1,95,25,99,15,100,24,125,23,130,31,185,4,168,33,179,24,170,41,183,43,173,63,178,65,172,79,176,108,166,149,154,167,138,166,132,147,97,140,83,145,80,133,70,114,55,120,57,87,67,62,73,41]],"base3-12":[174,134,-.24,.87,[27,13,54,5,77,8,97,40,95,15,111,42,132,11,118,61,126,81,155,33,161,4,207,4,199,47,182,71,165,84,138,103,143,124,156,136,154,149,147,166,86,166,81,155,81,140,117,144,97,113,92,91,53,62]],"base3-15":[104,146,.32,1.14,[1,29,71,44,33,8,96,53,99,8,112,51,146,14,133,44,182,10,157,40,239,6,177,68,210,65,154,85,199,111,161,102,177,122,143,130,136,113,118,136,126,153,114,143,97,165,97,145,76,155,91,127,58,139,81,113,30,98,63,85,34,70,66,78]],"base5-3":[53,14,.19,1.02,[44,60,56,38,96,39,121,20,138,0,156,3,138,30,164,37,175,64,164,108,204,131,150,120,133,138,127,155,116,155,111,161,90,165,88,149,87,124,65,130,89,112,75,84,53,80]],"base5-4":[88,18,-.41,1.15,[12,175,5,154,2,136,11,109,40,73,43,53,68,43,90,35,109,15,119,17,138,2,153,3,126,34,148,27,140,59,134,80,154,97,166,86,174,65,156,58,146,70,136,62,159,44,180,9,178,34,200,20,182,44,196,82,196,116,213,104,227,91,225,113,240,112,240,155,204,136,184,130,204,175,100,175,106,147,119,137,139,122,152,119,125,120,122,107,150,110,128,97,106,101,97,79,79,72,48,83,31,108,29,145,55,175]],"base5-5":[184,53,.37,1.04,[13,31,93,6,85,40,91,54,108,24,123,17,140,21,149,0,147,23,174,54,159,48,146,74,178,64,189,111,164,93,137,94,155,108,195,113,222,87,226,106,213,129,167,145,174,158,161,166,126,146,95,139,85,165,68,163,70,137,63,111,68,94,56,83,69,65,50,51]],"base5-83":[203,134,-.21,.83,[33,4,59,53,82,33,107,32,118,0,134,0,135,19,155,26,145,53,166,77,200,98,231,142,168,110,148,130,108,155,94,152,90,131,76,126,85,155,31,123,9,102,54,123,48,105,65,111,51,88]],"neo1-4":[37,62,.41,.94,[44,174,39,174,28,164,22,164,15,150,30,133,29,116,41,133,51,124,54,151,70,110,67,81,88,75,68,55,85,59,72,13,110,34,116,20,133,48,146,43,143,27,161,38,160,4,181,34,186,22,190,64,208,58,214,72,202,93,181,102,202,116,214,139,212,149,205,151,203,141,191,120,175,112,155,104,151,129,158,138,171,147,169,163,163,174]],"neo1-9":[117,154,-.32,1.02,[8,24,10.5,18.5,19.5,13.5,25,13,31,5.5,36,3,51.5,1.5,66.5,7.5,93,19,102,11,103.5,25,112,27.5,125,15.5,134,10.5,148.5,10,158,14,166,25.5,172,40.5,178,44,189.5,37.5,199,31,199,23.5,195,17.5,182,10.5,167,6,163.5,1.5,201,.5,210.5,10,216,19.5,218,33,215,48,201.5,66,213.5,89,220,108.5,222.5,121,223,138,228,152,226,157.5,217.5,165.5,218,175,171.5,175,166.5,168,165,156.5,162.5,151,167,139.5,180,138,186,126.5,188.5,103.5,185.5,87,177,77.5,176.5,93.5,173.5,103,169.5,108.5,168.5,119.5,163,124,152.5,121.5,151.5,106.5,141,101,127.5,117.5,120,115,114,109,123.5,95.5,118.5,88.5,119.5,77,127,56.5,131,53,125.5,47,121.5,47,116.5,52.5,110.5,79.5,107,90.5,98,88,95.5,93.5,86.5,88,81,77.5,77.5,61.5,71,48,53.5,50.5,40,50.5,20.5,57,15,52,13.5,43,21.5,39.5,12.5,32],[95,85.5,99.5,75.5,105.5,64.5,107.5,75.5,105,86.5,99,83.5]],"neo1-10":[76,43,.33,.95,[51,127,95,101,118,74,93,65,82,35,87,4,87,25,121,0,94,30,114,27,151,59,172,51,193,93,181,138,171,151,164,157,149,154,135,158,132,167,125,174,116,174,109,163,104,145,102,150,98,164,91,164,81,158,77,132]],"neo1-12":[220,61,-.45,.96,[74,60,97,4,119,64,136,57,144,37,184,32,159,86,147,87,148,112,138,128,157,128,166,151,148,158,134,140,133,149,140,159,140,165,136,167,126,164,118,154,104,155,94,163,83,164,86,150,85,125,71,118,81,107,72,88,82,68]],"neo1-15":[86,126,.29,1.2,[19,78,37,45,76,22,93,28,98,24,104,43,115,32,138,35,148,46,178,11,188,17,169,51,184,77,215,85,195,95,208,99,218,130,203,157,192,165,198,128,185,102,151,100,166,87,148,77,125,108,134,78,102,78,81,94,67,99,32,94]],"neo1-17":[199,107,-.28,.84,[41,166,54,153,59,139,72,117,43,132,64,95,60,107,67,82,82,57,51,40,90,31,74,5,161,3,157,24,177,4,166,46,183,33,165,73,176,83,171,99,151,96,142,107,163,132,150,156,159,167,144,165,122,148,102,146,82,151,62,165]],"neo4-106":[142,61,.41,.97,[22,175,30,164,43,154,62,149,68,145,75,131,78,122,85,115,69,104,62,93,46,89,56,86,47,79,61,79,99,100,90,81,91,66,102,44,114,33,121,11,126,0,137,0,125,22,161,0,198,0,197,35,189,62,206,41,217,17,212,41,204,59,192,72,180,81,161,105,128,119,146,124,164,139,150,141,132,136,134,144,122,141,113,131,108,154,110,161,117,163,124,175,106,175,96,167,92,159,91,142,82,146,74,153,79,162,81,175]],"neo4-107":[119,64,-.22,1.12,[17,88,19,56,27,36,52,17,57,30,74,36,93,41,100,49,117,42,119,34,137,18,133,0,200,0,219,11,222,17,196,8,178,9,175,18,147,21,127,42,181,48,207,60,224,77,230,97,226,114,215,130,198,140,165,151,151,154,149,150,183,142,200,125,208,103,204,89,180,78,170,77,176,95,167,97,172,109,155,103,154,96,126,100,120,120,107,115,88,115,82,109,88,98,75,86,62,88,51,111,43,116,40,104,39,78,47,84,55,75,55,84,85,61,95,56,84,44,70,51,45,47,32,52,23,67,19,90]],"neo4-108":[119,76,.26,1.1,[42,48,56.5,36.5,77.5,25.5,90.5,22,96,15.5,130,10,151,11,173,21,165.5,30,124.5,47,132,52,142,53.5,149.5,63.5,165,69,175,45.5,184.5,20,188,19,200,25,204.5,73,193.5,106,179,135,184,100.5,185,45.5,170.5,73,160.5,85,165.5,96,158.5,95,167.5,114,160,112,165.5,123,166,132,181,140.5,184.5,157.5,174.5,152,162.5,148.5,131.5,153,122,158.5,127.5,136,125,126,116,113,101.5,141,97.5,174,84.5,174,87,149,85,144.5,88,143,90,116,85.5,115,94,100.5,91.5,96.5,49.5,92.5,55,103,50.5,124,52,169,42.5,150.5,34.5,125.5,32.5,94.5,37,84.5,44,78.5,67,90,86.5,91.5,95,70,84.5,85,78.5,84,75,56,66.5,56,77,46],[133,114.5,141,107,142,115.5,137,133,134.5,133.5]],"neo4-109":[165,64,-.42,.97,[66,105.5,64.5,82,67,61.5,73.5,45.5,83.5,33,90,30,95.5,31,98,37.5,96,56,79,90,76.5,107,95.5,108.5,114,112.5,132,111.5,148.5,107.5,150.5,103,133.5,104.5,128.5,102,126,92,121.5,89.5,121,81.5,122.5,65,126,56.5,140,35.5,146,22,152.5,21,161,27.5,177,6,186,7,192,10.5,191,37.5,194.5,59.5,204,63,212,70.5,216,81.5,215.5,94.5,212,104.5,206.5,111,214.5,112.5,220.5,119,221.5,124.5,241,154.5,241,175.5,226,175.5,223.5,159,218,145.5,211,137,206.5,136,199,143.5,197.5,153.5,200.5,162,213,175.5,142.5,175.5,154.5,162.5,160.5,152,158,139.5,149,131.5,147.5,120.5,109.5,124,85.5,131.5,91,142.5,104,157.5,131,175.5,107.5,175.5,88.5,156,74,131.5,64.5,131.5,53,140.5,38.5,137,27.5,135,24.5,128,24.5,121.5,21.5,117.5,22.5,108.5,27.5,100.5,35,95.5,46,95,55,98],[193.5,73,200,75.5,203,81.5,204,90.5,201,99.5,196,103.5]],"neo4-110":[165,93,.16,.83,[56,90,62,38,72,0,84,0,85,9,99,10,103,7,90,52,86,72,96,60,116,45,133,36,151,33,152,0,210,0,207,37,220,44,241,66,241,104,221,140,241,163,241,176,99,176,113,157,96,146,82,127,76,104]],"neo4-111":[82,99,.39,.97,[0,41,12,53,19,42,30,33,30,0,38,0,44,15,48,15,57,1,65,1,52,33,70,46,101,45,99,55,82,60,110,70,122,38,142,10,157,5,172,5,181,9,185,17,183,24,133,57,119,82,127,111,158,132,154,87,241,159,241,166,201,158,169,145,169,174,153,174,132,144,122,124,110,82,106,108,119,120,116,159,110,169,91,168,104,130,100,121,76,120,34,137,24,131,32,122,49,121,40,100,27,97,30,85,15,77,3,67],[128,52,150,17,171,10,179,16,176,24]],"neo4-112":[97,71,-.27,.89,[15,42,26,24,57,29,72,18,94,12,115,0,141,0,154,10,180,0,213,0,166,30,166,34,185,41,190,59,187,76,195,97,191,111,213,131,208,135,183,119,173,137,176,156,185,158,203,175,139,175,145,151,139,146,139,135,144,110,119,132,97,141,65,144,43,133,26,111,20,81,26,56]],"neo4-113":[122,94,.32,.9,[17,175,19,169,32,164,44,155,52,142,59,121,39,130,56,102,31,114,56,90,32,86,28,75,37,77,66,63,48,60,68,39,60,40,92,11,95,17,99,11,104,36,129,61,154,72,161,66,157,78,151,84,157,96,149,93,152,109,163,120,169,132,168,146,164,149,161,160,149,175]]},ho=["base1","base3","base5","neo1","neo4"];function ye(e){let t=/^pokemon:(?:BASE[35]|NEO4):([a-z0-9]+-\d+):en::$/.exec(e)?.[1]??e,a=ho.indexOf(t.split("-")[0]);if(!(a<0||!/^([a-z]+\d)-\d+$/.test(t)))return{series:a,entry:mo[t],frame:va[t]}}function Nt(e,t=240,a=180){let r=new Uint8Array(t*a),i=[];for(let s=0;s<a;s++){let l=s+.5;i.length=0;for(let n=4;n<e.length;n++){let c=e[n];for(let d=0,f=c.length-2;d<c.length;f=d,d+=2){let p=c[d+1],m=c[f+1];p>l!=m>l&&i.push(c[d]+(l-p)*(c[f]-c[d])/(m-p))}}i.sort((n,c)=>n-c);for(let n=1;n<i.length;n+=2)r.fill(255,s*t+Math.round(i[n-1]),s*t+Math.round(i[n]))}let o=new Uint8Array(t*a*2);for(let s=0;s<r.length;s++){let l=s%t,n=r[s],c=l>0?r[s-1]:n,d=l+1<t?r[s+1]:n,f=r[s-t]??n,p=r[s+t]??n;o[2*s]=(n*3+c+d+f+p)/7,o[2*s+1]=128+(d-c+f-p)*.24}return{w:t,h:a,out:o}}var ba=`
  vec2 pos=vec2(artUv.x,1.-artUv.y);
  vec2 eye=clamp(liveTilt*vec2(3.12,2.85),-1.26,1.26);
  vec2 paper=pos*vec2(600.,838.);
  vec2 xy=(paper-vec2(60.,90.))*.5;
  bool hand=uHeritage.w>0.;
  bool shine=uPress.y==21.;
  bool star=uPress.y==1.;
  bool rocket=uSeries==2.;
  float rake=hand?uHeritage.z:.31;
  float gain=hand?uHeritage.w:1.;
  vec2 focus=hand?uHeritage.xy:vec2(120.,90.);
  vec2 delta=(xy-focus)/240.;
  vec2 dir=vec2(1.,rake);
  float turn=eye.x+.38*eye.y;
  float axis=dot(delta,dir);
  float ink=1.-.58*smoothstep(.09,.5,fwidth(artLuma));
  vec3 pkTint=star?vec3(1.,.92,.79):vec3(.83,.93,1.);
  // Register the varnish to each edge without moving the art or the ink die.
  vec2 drift=(paper-vec2(300.,260.))/vec2(470.,330.);
  vec4 box=uWindow+uWindowSlope*drift.yxyx;
  vec2 q=paper-box.xy;
  vec2 edge=min(q,box.zw-paper);
  float dist=min(edge.x,edge.y);
  float aa=clamp(.55*max(fwidth(paper.x),fwidth(paper.y)),.6,1.6);
  if(uCorner==1.){
    // Sawtooth lower lip of the original evolution stamp.
    float x=q.x;
    float lip=x<9.?43.-.42*x:x<18.?39.+(x-9.):x<27.?48.-.84*(x-18.):
      x<34.?40.44+.35*(x-27.):42.89-1.19*(x-34.);
    dist=min(dist,(q.y-lip)*.72);
  }else if(uCorner==2.){
    dist=min(dist,length(q+vec2(11.,23.))-55.);
  }
  float windowMask=smoothstep(-aa,aa,dist);
  vec2 uv=hand?xy/vec2(240.,180.):pos;
  vec2 die=uPaper.y>.5?texture2D(uBookPlate,uv).rg:vec2(.5,.8);
  // Baked plates store the foil response. The hand-drawn red channel
  // records the subject, which is itself silver only on Shining cards.
  float response=hand?(shine?die.r:1.-die.r):die.g;
  // A little registration softness at the inks, but no glints in lettering.
  float pkZone=windowMask*response;
  float tooth=flakeHash22(floor(paper*.63)).y-.5;
  float coat=pkPeak(dot(pos-.5,vec2(.7,-.56))-.67*turn-.19,4.);
  float gloss=(.30+.7*ink)*(.22+.78*artLuma);
  vec3 base=vec3(0.),accent=vec3(0.);
  if(uPress.y==0.){
    base=art*(tooth*.036+.009*eye.y)+vec3(1.,.91,.74)*gloss*pkPeak(pos.x+.37*pos.y-.47+.68*turn,3.5)*.038;
    accent=vec3(1.,.98,.93)*(.067*coat+.046*coatGlint)*gloss;
  }else{
    float light=axis+.72*turn;
    float gleam=pkPeak(light-.11,4.2);
    float angle=.72*eye.x-.65*eye.y;
    vec3 rainbow=prismSpectrum(axis*.81-angle*.59+uCardSeed*.72);
    if(shine){
      // The dark ink sits on mirror silver. Lines are attached to the foil,
      // with a thinner second reflection that crosses at a different angle.
      float brush=dot(xy,vec2(.87*rake,1.))*1.68;
      float line=sin(brush)*(.5+.5*tooth)*(1.-smoothstep(1.1,3.2,fwidth(brush)));
      float facet=pkPeak(dot(delta,vec2(-.35,.93))-.47*angle+.07,6.);
      float bevel=(die.g-.5)*eye.x;
      float mask=pkZone*gain*(.55+.42*smoothstep(.025,.19,artLuma))*(1.-.69*smoothstep(.5,.86,artLuma));
      base=mask*pkTint*(.016+.147*gleam+.135*pkPeak(light-.069,18.)+.18*bevel)*(.48+.52*ink);
      accent=mask*(mix(rainbow,pkTint,.19)*(.023+facet*(.128+.092*line))+
        rainbow*(.048+.048*line)*gleam);
    }else{
      // Shift broad diffraction and tiny deposits independently. The latter
      // catch at their printed positions, also when the broad lobe has left.
      float background=pkZone*gain;
      float roll=dot(pos-.5,vec2(.92,.74*rake))+.47*turn+.12;
      float veil=pkPeak(roll,4.1);
      float cool=uSeries==1.?.46:uSeries==3.?.38:rocket?.12:.24;
      vec3 sheen=mix(rainbow,pkTint,cool);
      vec3 silver=pkTint*pkPeak(roll-.095,10.);
      float bright=smoothstep(.21,.78,artLuma)*(1.-.62*artSat);
      base=(sheen*(.034+.169*veil)+.049*silver)*background*(.45+.55*ink)*(rocket?.78:1.);
      vec2 metric=paper/600.;
      vec3 scatter=pkFlecks(metric,star?11.5:16.5,star?1.:2.,uCardSeed,angle-.12,eye.y);
      float match=pkPeak(angle+dot(delta,vec2(.71,-.63))-.25,4.8);
      float spot=pkPeak(length(delta),18.)*pkPeak(angle-.26,4.);
      vec3 glints=mix(prismSpectrum(angle*.39+delta.y-.14),vec3(1.),.51);
      accent=background*(scatter*(star?.31:.39)+glints*bright*(.064+.31*match)+spot*pkTint*.16);
    }
    base+=pkTint*(.015*coat*gloss*windowMask);
  }
  vec3 deposit=uCompare==1?base:uCompare==2?accent:base+accent;
  color=art+deposit*(1.-art*.86);
`;var go="pokemon-sv3pt5";function ze(e,t){if(e&&e!==go)return;let a=Number(/^sv3pt5-([1-9]\d{0,2})$/.exec(t)?.[1]);return a<=207?a:void 0}var ya=`
  vec2 pos=vec2(artUv.x,1.-artUv.y);
  vec2 paper=(pos-.5)*vec2(.716,1.);
  vec2 eye=clamp(liveTilt*vec2(3.12,2.85),-1.26,1.26);
  vec2 v=paper+eye*.57;
  float turn=eye.x+.37*eye.y;
  float ink=artLuma;
  float key=smoothstep(.05,.29,ink)*(1.-.72*smoothstep(.77,.99,ink));
  // Fine print has high local contrast. Feather it on the ink, wherever it occurs.
  float keep=key*(1.-.76*smoothstep(.09,.39,fwidth(ink)));
  float gold=smoothstep(.075,.34,art.r-art.b)*smoothstep(.105,.49,art.g);
  float blue=smoothstep(.035,.34,art.b-art.r)*smoothstep(.16,.52,art.g);
  vec3 frost=vec3(.82,.94,1.);
  vec3 amber=vec3(1.,.75,.32);
  vec3 ivory=vec3(1.,.957,.83);
  vec3 pkTint=sqrt(max(uFoilTint,vec3(0.)));
  float pkZone=1.;
  vec2 die=vec2(.5,.86);
  if(uPaper.y>.5)die=texture2D(uBookPlate,pos).rg;
  float slope=die.r-.5;
  float tissue=mix(.58,1.,die.g);
  vec2 reflected=v+vec2(.25,-.17)*slope;
  float pool=exp2(-10.*dot(reflected,reflected));
  vec2 bounce=paper-eye*.46+vec2(.18,-.21);
  float rim=exp2(-20.*dot(bounce,bounce));
  vec3 film=diffractionSpectrum(.82*paper.x-.47*paper.y+turn*.50+.17*slope);
  int n=uNumber151;
  float kind=uPress.y;
  float grain=flakeHash22(floor(paper*543.)+uCardSeed*13.).x-.5;
  // Filter the fibre texture before its grains become subpixel on tilt.
  // The approved mirror, Mew and Alakazam use their original surface.
  if(uPress.z!=2.&&n!=201&&n!=205)
    grain*=1.-.78*smoothstep(.54,1.70,543.*fwidth(paper.x));
  float wave=(pos.y+.18*pos.x)*77.+1.35*sin(9.*pos.x+6.*pos.y)+2.7*slope;
  float lines=sin(wave*6.283185)*(1.-smoothstep(.18,.48,fwidth(wave)));
  vec2 grazing=eye+vec2(.19,.11);
  float relief=dot(vec2(dFdx(ink),dFdy(ink)),grazing/max(length(grazing),.012));
  float cut=clamp(relief*5.,-.74,.74);
  vec3 bevel=mix(frost,ivory,.55)*(cut*.36+.031*grain)*(.48+.82*pool+.36*rim);
  vec3 base=vec3(0.), accent=vec3(0.);
  // The broad reflector and the grazing light are not parallel. A vertical
  // roll can also separate them on a phone. Only glitter stocks need facets.
  float lean=eye.x+.46*eye.y;
  float pitch=eye.x-.64*eye.y;
  float incidence=.18+.82*smoothstep(.00,.43,lean);
  float rake=pkPeak(pitch+.28,4.);
  float speck=0., incidenceStar=0.;
  if(uPress.z==2.||kind==5.||kind==11.||n==202||n==205){
    vec2 cell=paper*133.;
    vec2 f=flakeHash22(floor(cell)+uCardSeed*47.);
    // Independent facet orientations. A small left turn reveals the dense
    // field. Sparse grains still hand off on the far side of the reflection.
    incidenceStar=.36+.64*rake+.41*pkPeak(pitch-.91,3.6);
    // Don't use the incidence seed as the grain position. Otherwise all
    // facets catching the same light align in columns.
    vec2 scattered=fract(vec2(f.x*17.1+f.y*4.7,f.y*13.7-f.x*3.3));
    float size=mix(6.6,3.8,scattered.y);
    vec2 delta=fract(cell)-.5+(scattered-.5)*.55;
    speck=pkPeak(length(delta),size)*smoothstep(.22,.65,f.y);
    speck*=1.-smoothstep(.216,.31,length(delta));
    speck*=pkPeak(f.x-.5+.32*pitch,14.)*incidenceStar;
    speck*=1.-smoothstep(.30,.76,fwidth(cell.x));
  }
  if(uPress.z==2.||n==205){
    // Double Rare ex, including #38. The straight silver reflection bends
    // only on the low relief of the gold Mew.
    float track=dot(paper,vec2(.75,.42))+.63*lean-.345;
    if(n==205)track+=.052*slope+.072*paper.y*paper.y;
    float stripe=incidence*(.73*pkPeak(track,21.)+.27*pkPeak(track,8.));
    float shade=incidence*pkPeak(track+.094,11.);
    // Reserve contrast for glints, including where the two finishes cross.
    float pearl=pkPeak(eye.y+.32*eye.x-.24,3.6);
    if(n!=205){
      vec3 foil=mix(frost,film,.22);
      base=foil*(.334*stripe+.07*rim+.016)+mix(pkTint,film,.72)*(.044*pool)-art*.17*shade;
      accent=ivory*(speck*1.32+grain*(.023+.046*incidenceStar))+film*(.045*rim+.013*pearl);
    }else{
      // The scan already has printed stars. Keep the foil on ochre ink,
      // including the outline, without gilding the pink body or the eyes.
      float gilt=gold*smoothstep(-.045,.11,art.g-art.b);
      float pink=smoothstep(.025,.19,art.b-art.g)*smoothstep(.45,.83,art.r);
      base=gilt*(amber*(.031+.112*stripe+.058*rim)+ivory*(.23*stripe+1.22*speck+.051*grain)-art*.20*shade);
      vec3 nacre=mix(vec3(.75,.87,1.),vec3(1.,.71,.86),smoothstep(-.36,.30,eye.y+paper.y));
      float arc=pkPeak(paper.y+.36*paper.x+.46*eye.y-.24*eye.x+.08,6.);
      accent=pink*(nacre*(.027+.16*arc+.09*pearl*rim)-art*.072*pkPeak(paper.y+.5*eye.y-.24,5.));
    }
  }else if(uPress.z==0.||uPress.z==3.){
    // Only framed cards use a window. Inset the rolloff into the printed rails.
    vec2 d=min(pos-uWindow.xy,uWindow.zw-pos);
    float windowZone=smoothstep(-.009,.013,min(d.x,d.y));
    float border=1.-smoothstep(.019,.032,min(min(pos.x,1.-pos.x)*.716,min(pos.y,1.-pos.y)));
    bool reverse=kind!=5.;
    pkZone=reverse?(1.-windowZone):windowZone;
    float field=pkZone*(1.-border);
    float rail=paper.y-.28*paper.x+.72*pitch+.20;
    float polish=pkPeak(rail,12.);
    float flare=incidence*pkPeak(paper.x-.24*paper.y+.51*lean-.30,5.);
    if(!reverse){
      // Holo is confined to the picture. A dispersed spectrum shows
      // through the window before the narrow silver rail catches light.
      base=field*(film*(.056+.26*flare+.12*rim)+frost*.71*speck-art*.06*polish);
    }else if(uPress.z==3.){
      base=field*(mix(ivory,film,.34)*(.03+.155*flare+.065*rim)-art*.065*polish);
    }else{
      base=field*(mix(pkTint,film,.72)*(.052+.24*flare+.13*rim)-art*(.10*polish+.029));
    }
    accent=border*(frost*(.058+.34*polish+.11*rim+.066*lines)-art*.17*pkPeak(rail+.12,8.));
    if(uPress.z==3.)accent+=field*(.027+.105*rake+.054*polish)*lines*ivory;
  }else if(n<198){
    if(kind==11.){
      // Illustration Rare. The soft nacre pool follows the printed die.
      // The low-angle sand is finer and never travels with the pool.
      vec2 lobe=paper+vec2(.51*lean-.28,.43*eye.y+.10)+vec2(.28,-.14)*slope;
      float bloom=exp2(-dot(lobe*lobe,vec2(12.,6.)))*incidence;
      vec3 nacre=mix(mix(frost,ivory,.54),film,.37);
      base=(nacre*(.017+.203*bloom+.058*rim)-art*.05*pkPeak(lobe.x+.29,6.)*incidence)*tissue;
      accent=(bevel*(.24+.34*rake)+frost*(.78*speck+grain*(.021+.075*rake)))*tissue;
    }else{
      // Ultra Rare. Satin bends across the width of the card. The grooves
      // pick up a separate grazing reflection along the etched curves.
      float roll=paper.x+.33*paper.y+.57*lean-.31+.39*paper.y*paper.y+.155*slope;
      float sheen=incidence*(.092*pkPeak(roll,12.)+.172*pkPeak(roll,4.8));
      float arc=pkPeak(paper.y+.18*paper.x+.068*slope+.77*pitch+.23,5.6);
      float thread=.12*rake+(.33+.55*rake)*arc;
      float stock=tissue;
      // Trainer portraits have more pale, low-chroma ink than metallic ex.
      if(n>=194){
        stock*=1.-.52*smoothstep(.43,.82,ink)*(1.-smoothstep(.14,.52,artSat));
        thread*=.67;
      }
      base=stock*(mix(frost,film,.29)*(.021+sheen+.061*rim)-art*.143*incidence*pkPeak(roll+.18,6.));
      accent=stock*(bevel*(.29+.37*thread)+mix(film,ivory,.65)*lines*(.010+.082*thread));
    }
  }else if(n==198){
    // Separate magenta petals from the orange foliage in the same print.
    float pink=smoothstep(.03,.23,art.r-art.g)*smoothstep(-.07,.10,art.b-art.g);
    float leaf=smoothstep(.01,.17,art.g-art.r);
    float petal=pkPeak(paper.x+.35*paper.y+.22*slope+.55*lean-.19,5.);
    float vein=pkPeak(paper.y-.28*paper.x+.16*slope+.61*pitch+.21,6.);
    base=pink*(mix(vec3(1.,.64,.80),frost,.25+.22*film.b)*(.032+.29*petal*incidence+.12*rim));
    accent=leaf*(bevel*(.35+.63*rake)+vec3(.63,1.,.65)*(.025+.12*vein+.055*rake));
  }else if(n==199){
    // The cloud bank catches a broad horizontal sunset. Gold fires on
    // the warm volcanic seams at a different angle from the pastel sky.
    float sky=smoothstep(.42,.81,ink)*smoothstep(.065,.21,pos.y)*(1.-smoothstep(.43,.68,pos.y));
    float horizon=pos.y-.49+.084*slope+.08*paper.x+.26*eye.x+.35*eye.y;
    vec3 sunset=mix(vec3(1.,.57,.50),ivory,film.r);
    base=sky*tissue*(sunset*(.03+.21*pkPeak(horizon,7.)*incidence+.078*rim));
    float lava=smoothstep(.085,.32,art.r-art.g)*smoothstep(.20,.52,pos.y);
    float seam=paper.x+.19*paper.y+.16*slope+.61*pitch+.23;
    accent=lava*(amber*(.033+.13*rake)+ivory*.30*pkPeak(seam,13.)+.46*bevel
                -art*.11*pkPeak(seam+.085,9.))+gold*amber*(.025+.115*rim);
  }else if(n==200){
    // The widening shaft loses light with depth. Only cyan highlights
    // and air bubbles pick up the opposing ripple, not the abyss.
    float ray=paper.x+.34*paper.y-.19+.46*lean+.095*slope;
    float depth=1.-smoothstep(.12,.83,pos.y);
    float shaft=pkPeak(ray,9.-4.*pos.y)*incidence;
    base=blue*tissue*depth*(vec3(.22,.75,1.)*(.26*shaft+.093*rim+.022)
                          -art*.11*incidence*pkPeak(ray+.175,6.));
    float ripple=pkPeak(paper.y-.18*paper.x+.093*slope+.49*pitch+.27,9.);
    accent=blue*smoothstep(.26,.64,art.g)*(bevel*(.38+.54*rake)
           +frost*(.024+.21*ripple+.062*rake+.045*lines*ripple));
  }else if(n==201){
    float silk=dot(reflected,vec2(.75,.42));
    float hot=pkPeak(silk-.085,13.);
    float trough=pkPeak(silk+.112,6.);
    vec3 silver=frost*(.54*hot+.18*rim+.022)-art*.27*trough;
    vec3 brass=amber*(.39*pool+.10*rim+.042)+ivory*.40*hot-art*.31*trough;
    base=gold*tissue*(.58*brass+.78*bevel+.042*lines*ivory);
    accent=blue*(.72*silver+.25*frost*(pool+.22));
    // The flask is on its side. Work on the original 600 x 838 print, not
    // the screen or the colour of the liquid. Leave the artwork's meniscus.
    vec2 p=pos*vec2(600.,838.);
    if(p.x>253.&&p.x<400.&&p.y>534.&&p.y<606.){
      vec2 q=(p-vec2(310.,572.))/vec2(34.5,28.5);
      float r=length(q);
      float bowl=1.-smoothstep(.916,1.035,r);
      float foot=length((p-vec2(267.,576.))/vec2(9.8,19.5));
      float endcap=1.-smoothstep(.88,1.08,foot);
      float barrel=(1.-smoothstep(15.,17.,abs(p.y-575.)))*
                   (1.-smoothstep(10.,12.,abs(p.x-277.)));
      float lip=1.-smoothstep(4.2,6.1,abs(p.x-383.));
      float tube=(p.y-572.)/(7.7+3.8*lip);
      float neck=(1.-smoothstep(.80,1.1,abs(tube)))*
                 (1.-smoothstep(28.,30.,abs(p.x-366.)));
      float loop=length((p-vec2(353.,557.))/vec2(23.,14.));
      float handle=(1.-smoothstep(.12,.31,abs(loop-1.)))*
                   (1.-smoothstep(560.,564.,p.y));
      float glass=max(max(bowl,handle),max(neck,max(endcap,barrel)));
      // Specular highlights turn across the curved wall, with a thinner
      // light on the glass rim. The bowl transmits the colour below it.
      float lift=.43*eye.y-.24*eye.x;
      float glint=pkPeak(q.y+.45+lift-.32*q.x*q.x,9.)*pkPeak(q.x-.45+.54*eye.x,2.15);
      float edge=pkPeak(r-.89,17.)*(.49-.31*q.y-.18*q.x);
      float stem=pkPeak(tube+.47+lift,5.)+.69*lip*pkPeak(tube-.48+lift,6.);
      float arch=pkPeak(loop-.95-.12*eye.y,9.)*pkPeak((p.x-348.)*.052+.79*eye.x,1.9);
      float shine=max(bowl*(glint+edge),max(neck*stem,handle*arch));
      shine=max(shine,max(endcap,barrel)*pkPeak((p.y-565.)*.39+2.*lift,1.));
      base*=1.-glass;
      // The attack lettering overlaps the glass. Preserve its dark strokes
      // and paper-white outline without cutting a hole across the flask.
      shine*=smoothstep(.48,.68,ink)*(1.-smoothstep(.85,.98,ink));
      accent=mix(accent,frost*(.038+.066*rim+.042*pool),glass)+frost*(.36*shine);
    }
  }else if(n==202){
    float cloud=pkPeak(paper.y-.22*paper.x+.15*slope+.38*eye.y-.19*eye.x,4.);
    base=blue*(mix(frost,film,.20)*(.027+.10*cloud+.058*rim)+frost*.92*speck);
    float fold=paper.x-.39*paper.y+.24*slope+.59*lean-.35;
    float flash=incidence*pkPeak(fold,16.);
    accent=gold*(amber*(.04+.11*rim+.098*incidence*pkPeak(fold,5.))
             +ivory*.32*flash+bevel*(.31+.38*flash)-art*.16*incidence*pkPeak(fold+.09,10.));
  }else if(n==203){
    // Dry paper fibres and the coloured leaves catch light independently.
    float bloom=smoothstep(.02,.21,max(art.g-art.r,art.b-art.g));
    float fibre=pkPeak(.63*paper.x+paper.y+.56*pitch+.16,3.5);
    base=(bevel*(.20+.31*rake)+ivory*grain*(.021+.073*fibre))*tissue;
    float petal=pkPeak(paper.x-.55*paper.y+.56*lean-.23+.13*slope,4.6);
    accent=bloom*mix(ivory,film,.33)*(.025+.21*petal*incidence+.089*rim);
  }else if(n==204){
    float shadow=1.-smoothstep(.10,.34,ink);
    float fold=paper.x+.31*paper.y+.26*slope+.48*pitch+.12;
    float velvet=pkPeak(fold,6.)*(.27+.73*rake);
    base=shadow*(vec3(.64,.66,.82)*(.021+.093*rim+.207*velvet+.034*lines*velvet)
                 -art*.24*pkPeak(fold-.13,9.));
    // Limit gilding to lamp and window light, away from skin and fur.
    float lamp=gold*smoothstep(.023,.21,art.g-art.b)*smoothstep(.43,.68,art.g);
    float lightAtLamp=pkPeak(paper.y+.30*paper.x+.55*lean-.095,8.);
    accent=lamp*(amber*(.041+.152*rim+.113*incidence)+ivory*.24*lightAtLamp*incidence);
    keep=max(keep,.46*smoothstep(.017,.132,ink)*shadow);
  }else if(n==206){
    // Two different sphere sizes on Switch. Use print-space radii,
    // not screen-space circles. Red enamel is not part of the gold die.
    vec2 ball=(pos-vec2(.674,.373))*vec2(.716,1.)/.165;
    vec2 farBall=(pos-vec2(.231,.281))*vec2(.716,1.)/.067;
    vec2 q=dot(farBall,farBall)<dot(ball,ball)?farBall:ball;
    float shell=1.-smoothstep(.91,1.025,length(q));
    float gilt=gold*smoothstep(.01,.16,art.g-art.b);
    float r=length(paper);
    float spin=sin(r*515.)*(1.-smoothstep(.002,.006,fwidth(r)));
    vec2 radial=paper/max(r,.018);
    float glint=pkPeak(dot(radial,vec2(.67+.44*eye.y,.15+.81*eye.x)),4.6);
    base=gilt*(amber*(.046+.079*rim+.115*glint)+ivory*(.128*glint+.09*spin*(.25+glint))
             -art*.14*pkPeak(r-.31+.16*pitch,13.));
    vec2 lightPos=q-vec2(.49,-.46)+.73*eye;
    float reflection=exp2(-dot(lightPos,lightPos)*20.);
    float lip=pkPeak(length(q)-.90,12.)*smoothstep(-.23,.75,dot(q,vec2(-.76,.55)+.53*eye));
    accent=(1.-gilt)*shell*(frost*(.024+.35*reflection+.155*lip+.061*rim)-art*.08*pkPeak(q.y-.36,3.));
  }else{
    // The brushed frame reflects from its long edges. A polarised pearl
    // follows the printed Psychic orb, with a counter-light on the rim.
    float roll=paper.x-.14*paper.y+.71*lean-.36;
    float edge=incidence*pkPeak(roll,8.);
    base=gold*(amber*(.037+.11*rim+.133*edge)+ivory*(.19*edge+lines*(.03+.079*edge))
             -art*.17*incidence*pkPeak(roll+.13,8.));
    vec2 orb=(pos-vec2(.50,.526))*vec2(.716,1.);
    float r=length(orb);
    vec2 bounceOrb=orb+vec2(.065,-.085)+.19*vec2(pitch,eye.y);
    float halo=pkPeak(r-.163,27.)*smoothstep(-.08,.135,dot(orb,vec2(.55,-.74)-eye));
    vec3 opal=mix(vec3(.62,.73,1.),vec3(1.,.68,.86),smoothstep(-.40,.35,pitch+orb.y));
    accent=(1.-gold)*(opal*(.022+.07*rim+.216*exp2(-130.*dot(bounceOrb,bounceOrb)))+ivory*.19*halo);
  }
  // The regular common is still uncoated in a pack. Only the proof dial
  // may preview its reverse without changing the selected collectible.
  int passID=kind==0.?0:(uProof151<0?4:uProof151);
  vec3 deposit=(passID==1||passID==4?base:vec3(0.))+(passID==2||passID==4?accent:vec3(0.));
  // Roll off the foil near paper white so lettering and printed highlights survive.
  vec3 light=max(deposit,vec3(0.));
  color=art+keep*(min(deposit,vec3(0.))+light*min(vec3(1.),(1.-art)*1.82));
`;var vo={sm115:[18],sma:[3,7,10,12,18,22,28,29,31,35,37,39,40],sm12:[16,20,69,82,85,102,115,124,139,142,145,152,163,176],swsh7:[4,16,34,50,73,103,109,115,131],cel25:[14,15,21],swsh8:[3,53,57,64,107,108,130,139,161,178,189],swsh11:[3,8,13,17,20,26,29,37,45,66,76,84,88,107,134],swsh12pt5:[89],sv8pt5:[5,8,13,22,25,29,33,37,40,59,70,78,80],sv3pt5:[15,26,34,45,68,85,94,101,105,110,121,130,134,135,136,139,141,142,149]};function bo(e){let[t="",a=""]=e.split("-");return vo[t]?.includes(Number(a.replace(/^SV/,"")))?t.startsWith("sv")?3:t.startsWith("sm")?1:2:0}function Ut(e,t,a,r=!1){let i=e.split(":")[2]??e,s={family:0,badge:t.layout===0&&t.selected==="regular"?bo(i):0,accent:0};if(ye(e)||ze("",e))return s;let l=be(e);if(l){let c=t.process===0?1:[2,3,6].includes(t.process)?2:[10,24].includes(t.process)?3:5;return{...s,accent:Ve(l,t.process)?c:0}}if(i==="swsh7-215"&&r)return{...s,family:4};let n=a==="paper"?1:a==="engraving"||a==="etched"||a==="gilt"?3:a==="satin"||a==="nacre"?2:a==="prism"||a==="glass"?4:5;return t.specialty?{...s,accent:n,...H1[t.specialty]}:{...s,accent:n}}var xo=["paper","nacre","nacre","satin","satin","silver","satin","satin","satin","enamel","engraving","nacre","etched","engraving","gilt","glass","prism","enamel","gilt","etched","nacre","enamel","silver","prism","gilt"],ko={T1:"paper",T2:"satin",T3:"engraving",T4:"nacre"},wo=["sakura-clow","sakura-cards"];var Ge=e=>wo.includes(e);function Qt(e,t,a){let r=et(e),i=z1(t),o=!r||r==="lorcana"?G1(t):void 0,s=a==="riftbound_hex"||r==="riftbound"?N1(t):void 0,l=a==="mtg_alpha"||r==="mtg"?$e(t):void 0,n=a==="yugioh_ocg"||r==="yugioh"?Q1(t):void 0,c=a==="digimon_dcg"||r==="digimon"?K1(t,e||void 0):void 0,d=!o&&!s&&!l&&!c&&!n&&(!e||r==="pokemon")?At(t.id,t.subtitle??"",t.parallel):void 0,f=t.edition??(Ge(e)?t.rarity:l?.key??n?.key??d?.selected??"regular"),p=Ge(e);return{stock:i?.stock??o?.stock??s?.stock??l?.stock??n?.stock??c?.stock??(d?xo[d.process]:p?ko[t.rarity]:void 0),registration:i?"silk":o?"ink":s?"rift":l?"mana":n?"duel":c?"press":d?"english":p?"book":"native",key:O1(e,t.id,f),finish:f,general:i,ink:o,english:d,digital:c,duel:n,mana:l,rift:s,family:i?"sgs":o?"lorcana":s?"riftbound":l?"mtg":n?"yugioh":c?"digimon":d?"pokemon":Ge(e)?e:a??"paper",label:t.editionLabel??i?.label??o?.label??s?.label??l?.label??n?.label??c?.label??d?.label??(p?(e==="sakura-cards"?Z1:j1)[t.rarity]:void 0),process:i?.kind??o?.kind??s?.process??l?.process??n?.code??c?.stock??d?.process??(Ge(e)?t.rarity:a)}}function xa(e){return e==="soloA"?1:e==="soloB"?2:4}var To={"ogn-304-sig-298":[214,270,[[1.65,82,160,107,141,124,129,141,115,154,102,165,85],[1.65,87,157,122,136,145,124,180,108,190,111,205,102]]],"ogn-308-sig-298":[210,320,[[1.44,139,128,168,116,197,106,229,95,269,84,304,75],[1.32,138,111,158,103,178,95,196,87]]],"sfd-224-sig-221":[54,63,[[1.53,47,92,41,124,33,150,22,180,15,194],[1.48,22,84,26,75,35,66,43,64,48,67,49,77],[1.72,44,110,49,77,54,68,64,56,67,57,54,104],[1.65,72,58,71,94,74,95,83,82,86,68,89,66,92,67,91,75,94,80],[1.52,17,145,34,130,52,118,87,95,120,75,147,59,186,40],[1.42,118,31,111,37,95,61,105,58,109,60,97,78,104,77,116,61],[1.5,113,66,117,52,126,57,132,55,137,44,132,58,140,35,137,26,133,25,125,31],[1.74,152,13,144,36,136,59,146,45,158,34,159,42,167,43,180,33]]],"sfd-227-sig-221":[350,157,[[1.54,74,78,71,64,67,53,60,47,53,44,46,44,38,46,28,54,22,62,18,73,18,87,20,100,25,111,36,125,57,147,75,163,92,183,104,201],[1.55,69,72,74,64,90,45,106,32,122,21,133,16,140,16,142,21,139,31,130,46,119,64,109,81,100,101,88,129,82,159,81,181,82,200],[1.49,33,150,52,134,72,119,97,103,120,91,146,80],[1.5,64,70,61,102,61,124,62,143,56,137,48,129,55,119,64,106],[1.37,81,186,82,201,85,211,93,219,100,217,105,207,112,188],[1.42,92,67,90,91,88,105,88,117]]],"sfd-230-sig-221":[0,150,[[2.3,73,78,73,97,70,121,68,139,66,152,68,171],[1.65,79,76,89,75,99,74,115,76,136,77],[2.6,135,85,140,91,137,119,135,143],[4.6,135,141,134,158,132,169,119,169,106,168],[2.45,107,169,89,171,68,172],[1.85,81,121,82,107,87,90,91,85,87,106,98,90,102,84,97,113,93,121],[1.53,107,94,102,109,107,109,112,105,116,91,113,86,110,86],[1.6,83,130,81,142,84,142,94,127,79,162],[1.45,88,155,98,133,102,130,99,150,95,154,112,135],[1.86,114,132,108,151,126,135,126,111,129,135]]],"sfd-235-sig-221":[290,140,[[1.12,85,16,79,54,73,89,63,133,54,182,50,220],[1.12,22,165,57,142,86,128,107,121,116,121,118,125,105,155,97,169,93,170,92,165,96,145,102,123],[1.12,149,155,158,134],[1.12,159,161,165,142,171,131]]],"sfd-237-sig-221":[290,220,[[1.38,20,148,70,77,51,113],[1.12,51,111,67,85,70,76,51,111,44,134,38,154],[1.4,120,92,121,96,139,91,145,91,140,98,128,108],[1.28,155,80,148,108,145,128,155,119,164,123,181,124]]],"sfd-239-sig-221":[240,140,[[1.84,46,196,72,166,92,137,105,110,111,86],[1.75,88,146,115,121,122,112,126,118,134,105,140,110,159,94],[1.65,145,105,153,73,154,79,161,83,170,82,181,77,201,61,224,39]]]};function ka(e,t){let a=To[e];if(!a)return;let[r,i,o]=a;if(e==="sfd-230-sig-221")for(let s=0;s<t.length;s+=4)t[s]=0;for(let s of o){let l=s[0];for(let n=1;n+3<s.length;n+=2){let c=r+s[n],d=i+s[n+1],f=r+s[n+2],p=i+s[n+3],m=f-c,h=p-d,g=1/Math.max(m*m+h*h,.01),x=Math.ceil(l)+1,k=Math.min(376,(Math.max(d,p)+x)/2),w=Math.min(270,(Math.max(c,f)+x)/2);for(let T=Math.max(0,Math.floor((Math.min(d,p)-x)/2));T<k;T++)for(let y=Math.max(0,Math.floor((Math.min(c,f)-x)/2));y<w;y++){let D=2*y+1-c,S=2*T+1-d,M=Math.max(0,Math.min(1,(m*D+h*S)*g)),B=Math.hypot(D-m*M,S-h*M),E=Math.min(1,Math.max(0,(l+.93-B)*.55)),K=(T*270+y)*4;t[K]=Math.max(t[K],Math.round(255*E*E*(3-2*E)))}}}}var wa={"ogn-007a-298":[3,[[80,90,50,48]],[[85,93,84,99]],[]],"ogn-027a-298":[1,[[85,68,24,38],[116,82,19,20]],[[32,100,31,20]],[[87,34,14,17]]],"ogn-030a-298":[2,[[-9,24,100,60,60,75,56],[105,96,20,24]],[[133,47,21,27]],[[85,27,15,17]]],"ogn-039a-298":[7,[[32,67,21,43],[125,55,26,26]],[[85,86,23,36]],[[79,39,16,20]]],"ogn-041a-298":[5,[[-7,101,43,91,74,104,114],[124,71,28,33]],[[46,42,39,44]],[[60,41,14,14]]],"ogn-042a-298":[4,[[80,88,48,49]],[[85,152,57,57]],[]],"ogn-066a-298":[7,[[40,63,32,31]],[[63,95,25,21]],[[119,54,14,18]]],"ogn-076a-298":[1,[[-7,94,81,131,49,156,32],[131,107,23,20]],[[47,55,42,34]],[[96,38,12,18]]],"ogn-078a-298":[1,[[-16,76,88,105,105,155,55]],[[101,83,40,18]],[[70,39,14,17]]],"ogn-079a-298":[1,[[78,85,22,17],[-7,39,91,80,126,124,106]],[[80,36,41,24]],[[78,43,14,18]]],"ogn-089a-298":[7,[[80,90,52,48]],[[79,90,77,62]],[]],"ogn-112a-298":[3,[[47,44,38,25],[134,98,21,21]],[[66,81,32,29]],[[112,56,17,17]]],"ogn-117a-298":[2,[[83,39,35,32],[119,84,26,20]],[[34,54,23,31]],[]],"ogn-119a-298":[4,[[36,57,35,36]],[[57,104,41,17]],[[95,80,11,14]]],"ogn-121a-298":[5,[[61,50,29,25],[117,80,34,31]],[[55,100,22,16]],[]],"ogn-126a-298":[1,[[80,88,52,52]],[[80,91,81,72]],[]],"ogn-151a-298":[1,[[124,62,17,25],[62,66,22,18]],[[44,60,21,29]],[[76,39,17,17]]],"ogn-158a-298":[3,[[-10,32,78,98,59,146,71],[113,38,21,16]],[[34,75,32,26]],[]],"ogn-162a-298":[2,[[75,92,23,27],[109,57,22,33]],[[32,93,28,22]],[[64,42,15,18]]],"ogn-164a-298":[1,[[64,53,38,36]],[[-13,59,88,121,124,155,145]],[[104,69,13,16]]],"ogn-166a-298":[4,[[80,88,47,46]],[[79,90,73,72]],[]],"ogn-193a-298":[7,[[31,53,32,25],[84,81,23,11]],[[112,35,32,29]],[[109,69,11,12]]],"ogn-197a-298":[1,[[100,45,54,26],[41,24,18,20]],[[72,99,52,19]],[]],"ogn-202a-298":[1,[[-8,113,86,138,119,149,167],[78,24,22,16]],[[108,101,20,35]],[[68,49,15,18]]],"ogn-205a-298":[3,[[-5,14,103,63,79,93,39],[104,76,25,28]],[[30,75,32,30]],[[85,34,11,14]]],"ogn-214a-298":[1,[[80,90,52,48]],[[79,88,79,76]],[]],"ogn-238a-298":[2,[[73,82,29,28],[47,68,21,20]],[[137,56,30,54]],[[89,34,15,17]]],"ogn-240a-298":[3,[[98,44,34,33],[121,115,24,20]],[[34,58,29,42]],[[90,76,16,17]]],"ogn-243a-298":[5,[[47,69,31,24],[110,55,30,21]],[[77,103,37,44]],[[77,40,12,13]]],"ogn-246a-298":[1,[[82,43,24,23],[-13,108,116,131,63]],[[140,99,21,21]],[]],"ogn-247-298":[7,[[57,50,16,25],[147,76,13,31]],[[82,110,33,23]],[[107,45,13,17]]],"ogn-249-298":[2,[[51,99,14,54],[96,105,14,48]],[],[[84,39,22,25]]],"ogn-251-298":[1,[[53,137,32,14],[79,82,15,24]],[],[[85,36,15,18]]],"ogn-253-298":[2,[[119,70,32,29],[84,119,38,22]],[],[[74,44,14,17]]],"ogn-255-298":[1,[[78,129,21,16]],[[131,51,31,54]],[[73,51,14,17]]],"ogn-257-298":[1,[[80,54,20,13],[108,130,22,24]],[],[[81,72,14,10]]],"ogn-259-298":[2,[[-6,121,114,158,78]],[[56,86,54,26]],[[81,59,13,15]]],"ogn-261-298":[1,[[71,92,46,34],[-5,90,151,148,107]],[],[[82,39,14,16]]],"ogn-263-298":[1,[[73,56,40,16],[76,140,25,11]],[],[[78,90,38,24]]],"ogn-265-298":[2,[[79,76,47,31]],[[69,25,38,22]],[]],"ogn-267-298":[1,[[-9,31,6,43,68],[98,138,28,16]],[],[[98,51,13,17]]],"ogn-269-298":[1,[[58,91,31,22],[116,85,24,24]],[],[[73,40,12,15]]],"ogn-275-298":[8,[[84,76,66,78,87]],[],[]],"ogn-276-298":[2,[[52,70,88,72,74]],[],[]],"ogn-277-298":[1,[[59,88,60,68,91]],[],[]],"ogn-278-298":[4,[[64,87,91,93,69]],[],[]],"ogn-279-298":[3,[[61,92,69,78,90]],[],[]],"ogn-280-298":[4,[[41,66,94,44,60]],[],[]],"ogn-281-298":[7,[[92,84,102,79,86]],[],[]],"ogn-282-298":[3,[[85,72,109,64,71]],[],[]],"ogn-283-298":[3,[[88,67,98,87,109]],[],[]],"ogn-284-298":[7,[[61,87,101,97,63]],[],[]],"ogn-285-298":[1,[[68,83,111,82,60]],[],[]],"ogn-286-298":[3,[[103,90,96,99,60]],[],[]],"ogn-287-298":[7,[[54,74,78,92,68]],[],[]],"ogn-288-298":[8,[[65,71,62,57,67]],[],[]],"ogn-289-298":[4,[[62,87,101,89,58]],[],[]],"ogn-290-298":[1,[[98,82,96,102,93]],[],[]],"ogn-291-298":[1,[[48,72,97,90,47]],[],[]],"ogn-292-298":[4,[[53,96,71,95,59]],[],[]],"ogn-293-298":[8,[[79,89,77,57,71]],[],[]],"ogn-294-298":[3,[[68,87,99,111,83]],[],[]],"ogn-295-298":[5,[[58,65,98,83,51]],[],[]],"ogn-296-298":[4,[[55,76,91,97,91]],[],[]],"ogn-297-298":[8,[[56,101,71,83,63]],[],[]],"ogn-298-298":[1,[[95,99,86,103,90]],[],[]],"ogn-299-298":[2,[[66,88,35,19],[110,53,34,11]],[[-6,35,53,63,72,5,63],[-6,116,106,149,85],[-5,29,33,84,5]],[[71,60,10,12]]],"ogn-300-298":[4,[[72,86,46,20],[-9,52,72,89,81,139,59]],[[139,104,28,35],[17,36,26,43]],[[83,64,19,12]]],"ogn-301-298":[3,[[129,47,14,35],[31,83,27,23]],[[-6,15,112,35,117,65,16,104,11],[100,95,17,9]],[[87,48,16,18]]],"ogn-302-298":[5,[[115,35,34,27],[52,62,18,27],[127,119,16,32]],[[104,120,23,15]],[[64,39,16,23],[98,117,17,19]]],"ogn-303-298":[4,[[96,78,19,24],[-4,88,61,123,36,134,42]],[[-7,19,126,79,104,52,138],[116,130,40,36]],[[58,80,18,23]]],"ogn-304-298":[1,[[-6,18,58,43,32,88,13,134,28,150,43],[47,97,26,25]],[[99,111,15,64],[99,176,25,13]],[[80,94,10,12]]],"ogn-305-298":[2,[[-9,2,110,46,143,97,181,153,144],[-5,107,60,125,66,150,94]],[[77,78,47,21],[32,122,21,23]],[[82,51,15,19]]],"ogn-306-298":[2,[[69,59,24,16],[87,86,40,9],[110,25,21,16],[-8,79,120,94,134,122,126]],[[65,142,54,8]],[[107,52,10,12]]],"ogn-307-298":[1,[[-9,68,29,95,19,136,48,147,58],[43,128,11,20]],[[131,23,22,31],[83,121,33,13],[106,156,26,18]],[[92,80,44,31]]],"ogn-308-298":[3,[[81,83,51,35]],[[-6,115,37,117,9,146,36],[124,141,18,19]],[[110,64,10,15]]],"ogn-309-298":[1,[[-10,9,92,68,62,104,75,120,90],[134,41,12,16]],[[34,50,37,15],[46,104,28,21]],[[99,52,17,17]]],"ogn-310-298":[1,[[-7,36,53,56,69,65,88],[-8,126,38,110,70,99,83],[89,146,23,15]],[[28,87,9,45],[136,106,16,40]],[[86,43,17,21],[81,109,25,35]]],"rad-020a-167":[2,[[76,76,56,42],[65,32,23,24]],[[68,71,25,30]],[]],"rad-021a-167":[2,[[-7,32,88,51,61,82,77,153,22]],[[61,84,18,19]],[[60,49,13,17]]],"rad-023a-167":[1,[[69,47,45,21],[-6,43,97,112,69]],[[125,64,21,22]],[]],"rad-042a-167":[2,[[26,77,18,19],[132,105,16,22]],[[99,26,26,17]],[[93,55,13,14]]],"rad-043a-167":[1,[[-9,8,43,57,95,94,111],[129,67,21,30]],[[84,52,30,20]],[[83,62,13,13]]],"rad-045a-167":[1,[[47,69,19,18],[116,64,23,28]],[[74,88,29,19]],[[80,40,15,15]]],"rad-061a-167":[7,[[-7,53,121,95,14],[117,128,19,17]],[[31,92,16,30]],[[55,59,14,15]]],"rad-065a-167":[8,[[72,86,27,25]],[[102,42,28,15]],[[112,62,14,12]]],"rad-068a-167":[2,[[43,87,27,16],[115,84,33,16]],[[119,30,31,26]],[[69,89,13,15]]],"rad-086a-167":[7,[[124,106,32,28],[77,68,25,27]],[[58,45,50,29]],[]],"rad-090a-167":[1,[[126,75,19,33],[60,70,25,21]],[[55,101,44,21]],[[84,36,16,16]]],"rad-091a-167":[1,[[-6,108,25,148,82],[81,110,24,15]],[[102,71,37,24]],[[72,52,13,15]]],"rad-109a-167":[5,[[72,46,41,16],[119,85,28,25]],[[30,90,23,30]],[[89,82,13,14]]],"rad-112a-167":[7,[[104,51,44,22]],[[91,92,31,20]],[]],"rad-114a-167":[1,[[85,66,21,32],[67,108,23,11]],[[127,65,21,22]],[[66,34,12,12]]],"rad-133a-167":[2,[[113,83,36,33],[77,48,32,42]],[[84,62,26,24]],[]],"rad-137a-167":[1,[[78,70,33,37],[96,116,28,19]],[[33,65,21,31]],[]],"rad-138a-167":[1,[[-6,93,68,112,107],[116,102,17,23]],[[58,72,30,52]],[[88,47,15,17]]],"rad-139-167":[1,[[24,107,34,19],[-5,38,15,151,69]],[],[[87,42,14,15]]],"rad-141-167":[7,[[120,73,24,34],[52,37,23,30]],[],[]],"rad-143-167":[2,[[74,96,41,28],[127,115,23,27]],[[83,64,15,22]],[]],"rad-145-167":[2,[[101,78,29,25],[53,129,42,23]],[],[[85,25,14,16]]],"rad-147-167":[1,[[74,68,31,33],[130,100,11,32]],[],[[111,29,12,15]]],"rad-149-167":[5,[[32,96,24,47],[111,61,15,19]],[],[[94,36,14,17]]],"rad-151-167":[1,[[-9,105,52,155,30]],[[100,94,39,21]],[[65,34,13,15]]],"rad-153-167":[3,[[115,59,15,15],[44,125,23,16]],[],[[89,32,14,15]]],"rad-155-167":[1,[[96,86,48,37],[86,31,25,17]],[],[[82,41,11,11]]],"rad-157-167":[4,[[53,69,91,83,52]],[],[]],"rad-158-167":[1,[[62,92,102,81,47]],[],[]],"rad-159-167":[2,[[104,94,89,110,84]],[],[]],"rad-160-167":[7,[[90,90,107,103,78]],[],[]],"rad-161-167":[8,[[91,98,99,97,95]],[],[]],"rad-162-167":[4,[[70,92,79,79,65]],[],[]],"rad-163-167":[3,[[62,104,107,102,57]],[],[]],"rad-164-167":[7,[[87,94,96,94,73]],[],[]],"rad-165-167":[7,[[78,105,99,104,65]],[],[]],"rad-166-167":[4,[[96,73,84,106,91]],[],[]],"rad-168-167":[2,[[-8,77,55,145,17],[96,90,9,18],[26,104,13,17]],[[52,32,17,16],[131,89,21,23]],[[63,65,11,16]]],"rad-169-167":[4,[[-11,3,49,65,85,98,82,158,54],[78,55,8,22],[83,141,21,13]],[[86,120,44,24]],[]],"rad-170-167":[1,[[70,45,20,23],[116,94,17,23]],[[61,86,34,19],[87,127,36,18]],[]],"rad-171-167":[2,[[56,50,21,18],[97,83,24,27],[40,102,14,18],[143,79,19,32]],[[76,128,27,19]],[[104,61,10,11]]],"rad-172-167":[1,[[37,89,10,23],[-5,11,19,47,56,28,75,7,44],[139,44,12,23]],[[98,103,27,11]],[[87,65,24,32]]],"rad-173-167":[4,[[49,104,12,34],[99,105,30,20]],[[104,42,30,18],[72,163,27,29]],[[91,69,17,17]]],"rad-174-167":[1,[[53,100,15,17],[103,106,13,22],[66,128,26,11]],[[117,69,30,25],[30,34,19,22]],[[55,91,12,13]]],"rad-175-167":[4,[[95,86,12,17],[98,119,12,26]],[[55,26,30,21],[96,63,43,21]],[[79,39,11,11]]],"rad-176-167":[1,[[114,41,32,24],[82,75,20,23],[135,91,15,24],[26,92,13,18]],[[54,31,15,17]],[[78,38,10,14]]],"rad-177-167":[2,[[107,51,19,15],[74,106,39,16]],[[117,81,22,25],[52,54,27,18]],[[74,68,13,15]]],"rad-178-167":[1,[[67,85,9,15],[121,61,16,24],[29,91,20,21]],[[114,100,32,13],[33,57,21,19]],[[70,44,15,20]]],"rad-179-167":[2,[[61,53,12,15],[116,74,11,17],[99,97,17,11]],[[77,29,29,17],[127,48,14,11]],[[76,54,14,17]]],"rad-180-167":[7,[[54,95,18,14],[121,73,9,13]],[[41,70,17,14],[101,78,15,17]],[[86,45,15,19]]],"rad-181-167":[2,[[89,51,25,8],[53,128,18,13]],[[42,86,35,20],[123,92,21,20]],[[83,48,17,18]]],"rad-182-167":[1,[[59,95,20,11],[94,80,7,17],[52,41,16,10]],[[129,50,22,12],[76,116,29,10]],[[70,54,16,20]]],"rad-183-167":[3,[[37,59,19,18],[90,86,26,14]],[[140,98,14,31],[72,157,28,20]],[[81,49,14,18]]],"rad-184-167":[7,[[68,86,84,92,75]],[],[]],"rad-r01a":[3,[[80,83,48,49]],[[-9,36,117,134,29]],[]],"rad-r02a":[1,[[80,83,47,50]],[[80,92,75,73]],[]],"rad-r03a":[2,[[80,82,48,46]],[[42,52,32,57]],[]],"rad-r04a":[7,[[80,78,46,49]],[[95,95,65,68]],[]],"rad-r05a":[7,[[80,78,46,48]],[[34,81,25,41],[128,81,24,40]],[]],"rad-r06a":[1,[[80,78,48,48]],[[79,33,80,34]],[]],"rad-sp1-005":[4,[[82,79,26,17],[104,63,13,14]],[[128,108,20,44],[67,39,10,20]],[[78,38,12,17]]],"rad-sp2-005":[2,[[-8,8,91,57,51,68,44],[94,113,17,15],[119,95,12,19]],[[97,30,23,23],[53,123,17,16]],[[79,49,14,17]]],"rad-sp3-005":[4,[[65,103,34,16],[124,60,20,27]],[[32,80,17,25],[83,31,23,17]],[[83,50,18,17]]],"rad-sp4-005":[7,[[131,55,21,19],[34,89,20,10],[86,104,18,14]],[[56,77,23,20],[67,126,26,12]],[[88,50,13,16]]],"rad-sp5-005":[4,[[92,98,18,16],[31,57,15,11],[113,49,12,15]],[[56,24,18,25],[142,102,15,23]],[[80,52,11,17]]],"sfd-020a-221":[2,[[108,49,41,25],[133,92,21,22]],[[41,62,26,38]],[[73,27,13,15]]],"sfd-026a-221":[2,[[80,41,28,29],[111,105,32,9]],[[39,78,20,26]],[]],"sfd-028a-221":[2,[[-8,55,68,106,56,151,31]],[[61,99,32,23]],[[67,38,13,16]]],"sfd-029a-221":[4,[[110,78,38,28]],[[-10,34,19,85,28,130,55]],[]],"sfd-050a-221":[7,[[-8,13,50,55,75,75,112],[85,63,19,27]],[[114,79,22,43]],[]],"sfd-054a-221":[1,[[-10,49,98,25,49,40,24,101,19,132,45,105,90]],[[88,111,21,32]],[[81,76,13,17]]],"sfd-057a-221":[1,[[-6,77,60,130,69,149,33],[61,98,24,27]],[[138,92,19,30]],[[51,35,14,16]]],"sfd-058a-221":[7,[[75,71,28,37]],[[111,114,30,31]],[]],"sfd-082a-221":[1,[[26,108,19,20],[110,73,32,23]],[[70,18,25,18]],[[64,41,15,16]]],"sfd-085a-221":[2,[[83,40,28,37]],[[45,56,28,34]],[]],"sfd-088a-221":[5,[[91,58,22,23],[64,92,23,21]],[[127,61,19,51]],[[97,40,12,13]]],"sfd-089a-221":[2,[[51,90,33,33],[141,83,27,35]],[[34,33,21,14]],[[90,42,31,23]]],"sfd-110a-221":[2,[[-6,4,92,53,67],[99,85,14,21]],[[49,48,39,24]],[[103,52,14,15]]],"sfd-113a-221":[5,[[55,66,39,27],[92,94,26,28]],[[129,103,19,38]],[[88,37,15,15]]],"sfd-119a-221":[2,[[93,79,36,35],[141,65,15,37]],[[120,135,31,32]],[]],"sfd-120a-221":[1,[[90,104,27,22],[65,59,22,22]],[[105,34,36,14]],[[116,68,13,16]]],"sfd-141a-221":[1,[[-6,35,24,53,49,86,24],[45,102,24,16]],[[-6,99,65,101,164]],[[57,55,15,18]]],"sfd-143a-221":[5,[[116,75,39,24],[52,81,24,14]],[[44,48,22,40]],[[79,35,13,18]]],"sfd-148a-221":[7,[[128,94,37,20],[59,79,24,23]],[[111,61,36,26]],[[67,33,19,17]]],"sfd-149a-221":[6,[[67,89,20,21],[121,91,16,33]],[[41,54,33,22]],[[92,34,22,24]]],"sfd-170a-221":[5,[[92,56,35,38],[135,89,16,31]],[[78,101,23,24]],[]],"sfd-171a-221":[1,[[101,63,23,22],[44,64,19,14]],[[126,56,30,32]],[[70,32,12,15]]],"sfd-177a-221":[3,[[61,86,26,32],[111,87,26,30]],[[85,33,14,23]],[]],"sfd-180a-221":[2,[[99,119,28,27],[141,100,19,29]],[[42,88,22,23]],[[75,58,18,20]]],"sfd-181-221":[2,[[119,64,23,34],[102,124,35,15]],[],[[72,90,27,19]]],"sfd-183-221":[8,[[83,88,39,29],[132,84,25,20]],[],[[76,36,13,15]]],"sfd-185-221":[1,[[116,113,33,31],[81,128,25,15]],[],[[100,60,13,16]]],"sfd-187-221":[7,[[102,69,39,35],[91,131,30,26]],[],[]],"sfd-189-221":[1,[[93,126,49,19],[113,43,22,27]],[[70,68,32,16]],[]],"sfd-193-221":[2,[[105,94,19,20],[74,43,23,22]],[],[]],"sfd-195-221":[2,[[89,96,38,23]],[],[[74,36,14,18]]],"sfd-197-221":[1,[[114,104,42,31],[78,52,16,27]],[],[]],"sfd-199-221":[1,[[139,76,21,17]],[[102,109,46,12]],[[66,58,17,17]]],"sfd-201-221":[1,[[53,40,20,22],[112,101,17,25]],[],[[86,43,14,11]]],"sfd-203-221":[1,[[107,78,16,16],[77,35,15,11]],[],[[79,55,14,14]]],"sfd-205-221":[2,[[55,83,41,18],[-7,69,124,129,95]],[],[[86,57,12,14]]],"sfd-207-221":[1,[[53,81,105,90,56]],[],[]],"sfd-208-221":[3,[[98,81,84,90,91]],[],[]],"sfd-209-221":[7,[[101,104,66,85,50]],[],[]],"sfd-210-221":[1,[[102,101,84,95,108]],[],[]],"sfd-211-221":[7,[[92,77,61,100,79]],[],[]],"sfd-212-221":[1,[[64,84,104,79,93]],[],[]],"sfd-213-221":[3,[[69,84,90,78,60]],[],[]],"sfd-214-221":[7,[[85,102,64,97,100]],[],[]],"sfd-215-221":[3,[[88,64,84,71,82]],[],[]],"sfd-216-221":[4,[[78,56,54,90,101]],[],[]],"sfd-217-221":[1,[[100,87,66,91,83]],[],[]],"sfd-218-221":[2,[[66,83,112,99,61]],[],[]],"sfd-219-221":[4,[[97,74,70,62,90]],[],[]],"sfd-220-221":[1,[[88,93,78,93,99]],[],[]],"sfd-221-221":[7,[[55,96,88,56,52]],[],[]],"sfd-222-221":[3,[[77,83,34,29],[-9,17,62,52,85,86,96,105,113]],[[59,156,20,45]],[[39,50,28,11]]],"sfd-223-221":[1,[[139,61,19,30],[79,72,16,26],[86,106,20,12]],[[56,40,39,31],[40,114,30,20],[125,135,28,27]],[[101,42,12,16],[103,79,9,12]]],"sfd-224-221":[8,[[82,59,20,21],[99,36,25,17],[-5,37,111,63,97,96,82]],[[85,149,38,22],[41,62,17,21]],[[113,74,21,22],[55,80,10,12]]],"sfd-225-221":[2,[[43,86,34,14],[87,100,11,27],[137,95,17,22]],[[82,26,17,18],[103,65,39,21]],[[79,57,14,19]]],"sfd-226-221":[4,[[80,80,35,37]],[[50,40,15,21],[90,103,28,14]],[[119,47,34,26]]],"sfd-227-221":[7,[[108,103,25,24],[68,34,20,19]],[[29,85,30,51],[128,42,22,28]],[[93,64,24,18]]],"sfd-228-221":[1,[[46,51,33,24],[123,98,15,11],[113,142,13,12]],[[74,95,38,41],[121,77,14,14]],[[44,40,15,13]]],"sfd-229-221":[4,[[80,84,48,39]],[[-4,23,90,51,48,65,68,85,14],[-4,74,66,134,48,145,81],[106,116,21,12]],[[35,113,16,25],[126,97,15,18]]],"sfd-230-221":[1,[[-6,74,51,105,44,134,54,142,84],[83,104,23,10]],[[119,89,23,23],[49,80,14,18]],[[94,76,26,15]]],"sfd-231-221":[7,[[71,83,38,39],[93,101,18,19]],[[42,110,38,32],[91,47,36,18]],[]],"sfd-232-221":[1,[[80,61,8,12],[100,86,13,12],[51,63,7,7]],[[65,39,51,32],[118,113,32,29]],[[104,61,13,15]]],"sfd-233-221":[7,[[99,108,30,15],[-8,31,40,74,57,100,95]],[[66,66,57,28],[81,148,55,16]],[[83,35,12,16]]],"sfd-234-221":[4,[[66,76,37,38]],[[77,120,44,21],[37,53,11,26]],[[99,35,38,17]]],"sfd-235-221":[4,[[-11,37,70,89,106,119,95,131,75],[79,113,34,16]],[[99,57,25,37],[94,151,27,33]],[[74,45,15,20],[60,93,29,16]]],"sfd-236-221":[1,[[120,69,26,28],[94,89,17,19],[46,68,8,24]],[[68,89,23,14],[103,41,47,28]],[[77,56,16,20]]],"sfd-237-221":[1,[[83,35,9,15],[45,63,12,11],[134,58,13,12],[117,176,9,11]],[[110,85,21,20],[89,121,35,21],[36,90,23,19]],[[69,62,24,20]]],"sfd-238-221":[1,[[84,77,41,37]],[[83,106,53,13],[120,42,25,21]],[]],"sfd-239-221":[8,[[-9,125,39,144,70,121,83,132,167],[96,98,23,21]],[[46,70,41,27],[62,136,43,29]],[[82,57,13,16]]],"sfd-240-221":[3,[[83,80,36,21],[37,38,21,30],[15,99,15,23]],[[108,51,22,18],[110,149,37,32]],[[114,43,10,9]]],"sfd-241-221":[1,[[37,84,30,22],[129,66,24,24],[74,74,18,23]],[[-8,123,95,151,160],[67,111,30,25]],[[79,28,18,21]]],"sfd-242-221":[5,[[79,106,32,20],[-7,4,92,63,116,133,164]],[[89,64,31,21],[95,89,20,8]],[[127,55,13,17]]],"sfd-243-221":[2,[[67,51,32,28],[97,74,24,19],[132,113,12,35]],[[36,77,27,21],[82,100,28,22]],[]],"sfd-244-221":[4,[[80,23,24,21],[129,85,29,21]],[[81,67,41,20],[94,120,46,26]],[]],"sfd-245-221":[1,[[116,82,31,14],[26,88,23,13],[77,85,10,13]],[[113,36,36,31],[84,118,33,27]],[[63,72,13,14]]],"sfd-246-221":[2,[[-9,65,62,132,21],[45,80,19,20],[68,97,7,27]],[[97,85,34,21],[129,103,25,29]],[[80,30,14,19]]],"sfd-247-221":[1,[[74,76,18,37],[105,59,29,16],[61,127,28,10]],[[97,29,46,29],[35,84,23,36]],[]],"sfd-248-221":[2,[[72,107,32,15],[109,87,21,16]],[[111,118,36,19],[48,86,24,17]],[[113,47,14,15]]],"sfd-249-221":[1,[[-6,36,88,76,58,103,78,129,59],[106,140,10,35]],[[30,99,18,27],[126,42,27,23]],[[82,38,11,16]]],"sfd-250-221":[1,[[85,69,22,18],[118,89,24,16],[107,128,10,19]],[[93,15,43,16],[122,56,32,21]],[[60,64,12,19]]],"sfd-251-221":[2,[[-11,66,151,113,82,150,42],[32,91,24,24]],[[109,57,47,26],[39,52,22,24]],[[75,65,14,18]]],"unl-022a-219":[2,[[41,73,27,27]],[[80,44,16,38]],[]],"unl-024a-219":[7,[[76,76,39,30]],[[80,38,37,26]],[]],"unl-028a-219":[3,[[-9,93,19,150,90],[70,74,23,36]],[[120,97,36,36]],[]],"unl-029a-219":[1,[[114,102,34,29]],[[72,34,28,21]],[]],"unl-030a-219":[3,[[74,111,40,22],[138,156,21,26]],[[49,75,28,25]],[[98,71,14,18]]],"unl-051a-219":[2,[[82,42,51,24]],[[79,86,47,29]],[]],"unl-055a-219":[7,[[82,55,55,22]],[[64,113,48,19]],[[86,95,35,17]]],"unl-058a-219":[8,[[85,43,35,19],[-5,35,60,83,130]],[[36,31,21,22]],[[85,67,17,13]]],"unl-059a-219":[7,[[79,65,37,41]],[[84,96,26,19]],[]],"unl-060a-219":[2,[[-10,17,51,55,87,127,38]],[[84,56,27,27]],[]],"unl-079a-219":[2,[[-5,86,155,130,33],[84,94,43,15]],[[105,96,31,31]],[[93,56,13,12]]],"unl-082a-219":[7,[[138,83,23,22],[73,89,20,25]],[[40,49,34,26]],[[82,47,14,14]]],"unl-087a-219":[4,[[71,68,28,30]],[[114,53,30,23]],[]],"unl-089a-219":[5,[[58,91,43,24],[105,37,16,21]],[[84,47,18,24]],[]],"unl-090a-219":[1,[[89,27,24,18],[-6,20,105,75,76,150,101]],[[118,74,33,17]],[[75,48,15,16]]],"unl-113a-219":[1,[[-6,77,123,157,88],[65,51,21,19]],[[98,69,22,19]],[]],"unl-116a-219":[2,[[93,39,34,23]],[[32,110,22,22]],[[81,67,22,21]]],"unl-118a-219":[4,[[-9,80,54,96,94,153,152]],[[91,62,23,20]],[]],"unl-119a-219":[2,[[55,72,24,27],[-6,92,119,143,88]],[[67,37,50,32]],[]],"unl-120a-219":[2,[[70,25,32,24],[119,121,29,30]],[[83,85,29,24]],[]],"unl-143a-219":[7,[[62,65,32,36]],[[99,55,28,37]],[]],"unl-145a-219":[2,[[81,42,34,32],[77,99,36,22]],[[28,76,38,26],[118,82,33,24]],[]],"unl-147a-219":[5,[[74,70,23,28]],[[110,103,32,52]],[]],"unl-149a-219":[3,[[-7,109,121,147,56]],[[83,20,39,21]],[[96,60,14,17]]],"unl-150a-219":[7,[[95,51,42,20]],[[35,71,27,31]],[[89,96,40,16]]],"unl-172a-219":[1,[[37,68,12,32],[108,56,29,32]],[[88,104,22,21]],[[56,53,16,19]]],"unl-176a-219":[5,[[26,104,25,17],[141,91,22,19]],[[83,60,22,15]],[[79,31,16,15]]],"unl-177a-219":[2,[[-12,50,14,86,49,143,69]],[[85,77,26,25]],[]],"unl-178a-219":[1,[[90,22,35,12],[103,106,31,12]],[[44,64,20,41]],[[79,78,33,19]]],"unl-179a-219":[7,[[86,87,50,27]],[[93,43,58,25]],[]],"unl-181-219":[1,[[33,112,14,35],[133,110,9,40]],[],[[85,34,13,16]]],"unl-183-219":[2,[[110,44,38,31],[76,128,26,20]],[[79,65,23,19]],[]],"unl-185-219":[2,[[62,103,31,31],[-6,47,48,135,20,159,45]],[],[[102,66,13,19]]],"unl-187-219":[1,[[121,86,35,39],[35,93,27,23]],[],[[78,43,14,18]]],"unl-189-219":[6,[[-5,19,139,135,14]],[[114,71,38,41]],[[75,48,12,13]]],"unl-191-219":[1,[[-6,15,97,154,158],[89,65,28,30]],[],[]],"unl-193-219":[7,[[54,34,24,21]],[[91,91,35,29]],[[78,119,22,18]]],"unl-195-219":[1,[[92,45,54,25],[91,128,43,13]],[],[]],"unl-197-219":[2,[[69,75,22,27],[-6,15,137,73,99]],[],[[86,30,12,13]]],"unl-199-219":[1,[[68,90,18,21]],[[122,50,34,45]],[[60,52,12,14]]],"unl-201-219":[7,[[79,65,43,31],[91,122,56,14]],[],[]],"unl-203-219":[2,[[38,109,33,28],[-5,78,125,143,98]],[],[[96,91,23,15]]],"unl-205-219":[2,[[61,89,96,83,60]],[],[]],"unl-206-219":[3,[[97,81,59,95,65]],[],[]],"unl-207-219":[7,[[97,85,91,105,94]],[],[]],"unl-208-219":[3,[[57,83,77,74,45]],[],[]],"unl-209-219":[5,[[39,84,65,103,47]],[],[]],"unl-210-219":[2,[[44,86,110,84,45]],[],[]],"unl-211-219":[4,[[96,83,94,109,86]],[],[]],"unl-212-219":[2,[[108,75,104,81,89]],[],[]],"unl-213-219":[4,[[64,98,101,94,94]],[],[]],"unl-214-219":[2,[[64,70,111,86,67]],[],[]],"unl-215-219":[7,[[84,97,91,99,62]],[],[]],"unl-216-219":[1,[[70,81,86,72,58]],[],[]],"unl-217-219":[4,[[52,76,89,92,74]],[],[]],"unl-218-219":[1,[[79,94,77,44,95]],[],[]],"unl-219-219":[7,[[71,88,95,83,110]],[],[]],"unl-220-219":[8,[[80,81,24,19],[66,68,13,12]],[[75,102,34,11],[84,158,19,18]],[[74,77,19,14]]],"unl-221-219":[7,[[72,72,37,24],[30,125,18,27]],[[114,112,23,20],[113,163,30,22]],[[78,74,22,21]]],"unl-222-219":[1,[[45,45,16,20],[96,57,25,21],[131,121,19,18]],[[59,108,28,21],[92,116,25,19]],[[89,89,27,23]]],"unl-223-219":[4,[[86,96,23,26],[40,86,10,12],[85,39,36,12]],[[89,118,48,16],[129,169,13,19]],[[71,71,26,16]]],"unl-224-219":[1,[[90,83,16,13],[60,101,12,14],[75,26,32,20]],[[63,62,37,24],[134,169,19,23]],[[77,56,28,19]]],"unl-225-219":[3,[[86,102,20,25],[52,111,19,9],[82,54,22,9]],[[43,79,24,40],[124,166,16,21]],[[82,78,26,14]]],"unl-226-219":[1,[[-7,9,110,17,57,17,21],[86,61,7,15],[121,90,10,31]],[[92,104,26,24]],[[95,58,17,19]]],"unl-227-219":[4,[[61,74,9,7],[98,71,9,8],[125,72,12,25]],[[74,45,53,20],[136,122,24,32]],[[79,98,22,19]]],"unl-228-219":[5,[[43,66,35,31],[127,66,24,33],[105,112,21,16]],[[111,56,26,19],[74,98,18,30]],[[77,40,13,11]]],"unl-229-219":[2,[[58,60,32,27],[134,47,20,32],[91,82,23,11]],[[-6,3,92,41,75,18,112],[63,113,8,11]],[[104,43,9,13]]],"unl-230-219":[1,[[93,40,12,14],[84,51,25,11],[79,113,18,8]],[[81,74,31,14],[41,130,19,29]],[[92,82,12,13]]],"unl-231-219":[1,[[85,75,17,21],[-7,91,103,127,121,140,82],[29,141,21,36]],[[81,119,31,24],[48,38,24,29]],[[114,49,14,14]]],"unl-232-219":[4,[[57,107,16,16],[112,112,16,19]],[[88,51,43,14],[73,147,54,20]],[[85,74,34,15]]],"unl-233-219":[1,[[67,49,18,13],[24,96,16,28],[141,99,12,31]],[[95,68,41,21],[75,119,40,25]],[[93,96,18,20]]],"unl-234-219":[2,[[-6,23,160,82,117,158,68],[99,77,9,11],[92,132,21,11]],[[56,53,44,24],[122,122,22,25]],[[63,91,12,13]]],"unl-235-219":[1,[[63,81,10,9],[94,136,8,18],[118,99,11,12]],[[76,54,22,17],[103,77,18,19]],[[74,99,12,24],[49,124,16,18],[96,80,10,21]]],"unl-236-219":[7,[[87,81,16,29],[106,66,13,25],[-7,41,77,91,100,115,70]],[[39,74,25,19],[116,30,15,29]],[]],"unl-237-219":[1,[[94,94,22,17],[65,103,12,14],[125,66,10,10]],[[-8,23,132,103,106,157,71],[68,46,36,23]],[[114,75,14,14]]],"unl-238-219":[2,[[-5,48,80,55,84,61,97],[-5,89,62,94,70,91,83],[-4,83,46,100,33,111,18],[-4,24,107,28,94,37,96],[-5,134,62,146,49,155,56]],[[43,24,24,13],[117,103,21,22]],[[70,61,13,15],[49,134,51,10],[77,174,74,25]]],"ven-019a-166":[6,[[-8,6,59,54,48,87,20]],[[94,68,44,36]],[]],"ven-021a-166":[3,[[-5,38,23,128,61,97,146]],[[65,94,31,26]],[[107,63,13,15]]],"ven-023a-166":[2,[[94,52,29,30],[39,74,39,28]],[[116,89,35,25]],[]],"ven-038a-166":[8,[[-6,29,118,93,94,128,56]],[[90,118,29,16]],[[82,55,19,9]]],"ven-042a-166":[7,[[81,50,24,30]],[[-5,37,91,55,109,108,109,141,68]],[]],"ven-046a-166":[1,[[93,85,54,31],[133,53,28,23]],[[57,67,39,16]],[[89,31,19,19]]],"ven-063a-166":[1,[[-7,39,114,42,71,130,33]],[[110,74,41,26]],[[82,35,19,16]]],"ven-068a-166":[2,[[52,71,42,30],[93,93,31,22]],[[137,85,24,28]],[[99,36,18,17]]],"ven-069a-166":[1,[[-6,46,102,54,55,88,86]],[[127,48,25,21]],[[75,34,11,15]]],"ven-084a-166":[5,[[99,89,31,28],[37,98,18,26]],[[-6,68,46,119,67]],[[84,32,16,17]]],"ven-088a-166":[1,[[-6,38,110,86,75,134,37]],[[124,87,23,38]],[[66,35,15,18]]],"ven-092a-166":[2,[[25,80,26,27],[63,37,25,19]],[[101,20,32,15]],[]],"ven-110a-166":[1,[[108,84,16,29],[87,61,15,24]],[[77,107,26,17]],[[79,37,18,22]]],"ven-112a-166":[2,[[74,50,31,33],[121,72,26,34]],[[66,97,22,15]],[]],"ven-113a-166":[1,[[80,75,58,30]],[[69,32,49,20]],[]],"ven-135a-166":[7,[[70,69,51,37],[112,44,18,24]],[[78,94,25,18]],[[71,45,28,11]]],"ven-136a-166":[1,[[74,98,20,23],[121,60,24,30]],[[73,28,31,13]],[[76,53,16,21]]],"ven-138a-166":[2,[[55,59,37,27],[95,99,29,29]],[[112,69,25,27]],[]],"ven-139-166":[2,[[-8,55,139,120,128,155,106]],[],[[83,47,12,15]]],"ven-141-166":[5,[[78,32,45,18],[132,95,23,22]],[],[]],"ven-143-166":[2,[[-8,28,112,145,89],[103,64,18,21]],[],[]],"ven-145-166":[1,[[83,73,48,25],[109,41,16,30]],[],[]],"ven-147-166":[2,[[81,42,17,22],[91,84,25,17]],[[109,25,24,26]],[]],"ven-149-166":[2,[[-6,10,125,145,61],[136,44,17,37]],[],[[77,33,14,17]]],"ven-151-166":[1,[[80,77,31,24],[120,65,18,14]],[],[[96,44,12,15]]],"ven-153-166":[1,[[80,58,32,45],[-5,31,117,96,122,158,80]],[],[]],"ven-155-166":[2,[[-6,44,81,120,49,143,84]],[[94,64,28,23]],[]],"ven-157-166":[7,[[101,104,72,95,79]],[],[]],"ven-158-166":[4,[[84,98,69,86,91]],[],[]],"ven-159-166":[3,[[63,81,98,74,83]],[],[]],"ven-160-166":[1,[[101,99,84,81,102]],[],[]],"ven-161-166":[1,[[86,95,68,85,64]],[],[]],"ven-162-166":[1,[[79,85,76,80,87]],[],[]],"ven-163-166":[7,[[75,84,99,75,82]],[],[]],"ven-164-166":[1,[[52,92,89,107,71]],[],[]],"ven-165-166":[2,[[95,80,72,96,81]],[],[]],"ven-166-166":[7,[[88,96,101,79,54]],[],[]],"ven-167-166":[1,[[40,81,26,30],[128,54,18,24]],[[-6,117,10,145,53,139,89,118,103]],[[85,44,16,17]]],"ven-170-166":[2,[[27,98,19,14],[120,87,30,23],[74,98,24,12]],[[-5,3,53,32,32,85,23,136,26],[33,54,10,32]],[[77,62,15,19]]],"ven-171-166":[1,[[-6,51,73,91,95,132,105],[85,68,16,17]],[[23,45,20,32],[132,53,20,32]],[[78,39,13,18]]],"ven-172-166":[1,[[38,87,18,16],[77,77,19,18],[106,100,13,19]],[[-5,17,115,88,103,149,89],[-4,83,52,148,1]],[[61,37,18,19]]],"ven-173-166":[5,[[60,79,30,16],[115,69,15,22]],[[-5,100,36,128,55,142,74],[-6,30,93,97,117,128,134]],[[76,42,14,18]]],"ven-174-166":[2,[[-4,9,77,18,43,45,28,92,30,129,45],[-5,21,136,55,158,88,185,124,200],[91,128,9,12]],[[82,92,28,13],[-5,104,70,137,67,155,56]],[[70,61,13,14]]],"ven-175-166":[1,[[124,64,26,17],[59,95,18,21]],[[-6,8,80,25,48,61,12],[-6,85,110,125,95,142,66]],[[83,56,15,18]]],"ven-176-166":[1,[[98,76,14,17],[-4,38,40,52,88,54,121],[132,51,14,9]],[[80,12,19,13],[-6,85,13,138,46,157,76]],[[99,38,11,13]]],"ven-177-166":[2,[[-6,26,68,46,35,84,16],[80,74,23,26],[125,105,14,21]],[[92,92,23,12],[49,60,19,13]],[[104,78,15,15]]],"ven-178-166":[1,[[64,89,21,23],[109,106,15,12],[49,58,14,13]],[[-7,87,79,111,58,149,46],[120,66,19,18]],[[36,61,13,15]]],"ven-179-166":[2,[[115,58,25,24],[58,89,26,14],[-6,67,4,38,40,17,68]],[[123,49,19,30],[-5,137,68,114,118,41,167]],[[118,67,15,16]]],"ven-180-166":[7,[[70,63,20,28],[122,102,26,18]],[[-6,16,90,53,27,92,3],[119,53,29,25]],[[45,82,16,15]]],"ven-183-166":[2,[[-4,14,91,86,91,149,87],[101,84,25,10]],[[49,30,24,18],[-7,53,124,121,82,151,73]],[[120,55,14,16]]],"ven-184-166":[1,[[24,96,23,33],[81,95,22,25],[142,95,14,12]],[[-4,24,96,112,72,158,53],[-5,30,95,107,109,154,106]],[[61,51,15,18]]],"ven-185-166":[1,[[66,73,32,13],[51,91,15,19],[99,84,16,9]],[[-6,68,23,99,36,154,58],[93,45,30,21]],[[52,36,15,14]]],"ven-186-166":[5,[[102,98,22,16],[89,141,17,13]],[[56,86,19,14],[132,121,15,21],[-6,4,27,39,62,78,74]],[[95,64,14,18]]],"ven-187-166":[1,[[58,76,23,31],[92,89,20,14],[126,153,13,28]],[[-6,40,6,106,36,148,57],[120,104,15,23]],[[103,37,17,19]]],"ven-188-166":[1,[[63,102,20,20],[108,77,19,12],[84,91,12,16]],[[-6,19,11,14,51,35,93,95,115],[120,55,24,32]],[[58,50,13,18]]],"ven-168-166":[1,[[-6,6,110,56,99,81,78],[58,111,12,8],[132,106,21,12]],[[26,98,23,30],[115,54,30,17]],[[79,55,10,12]]],"ven-169-166":[2,[[64,65,20,16],[47,90,8,18],[106,36,23,14]],[[97,92,24,26],[121,135,22,27]],[[85,38,10,17]]],"ven-181-166":[1,[[97,81,27,24],[49,82,14,17]],[[-15,64,101,27,75,47,44,91,23,139,29]],[[91,81,10,10]]],"ven-182-166":[1,[[49,95,23,32],[18,164,13,24]],[[94,139,45,24],[42,42,24,24]],[[61,56,11,10]]],"ven-189-166":[3,[[86,113,22,10],[133,67,13,14]],[[50,75,26,38],[105,44,35,10]],[[85,47,11,18]]],"ven-190-166":[2,[[66,57,42,22],[90,81,17,18],[25,88,17,18]],[[90,102,18,18]],[]],"ven-191-166":[2,[[114,61,39,22],[35,43,30,20],[90,99,26,20]],[[105,115,17,25],[54,61,20,11]],[]],"ven-192-166":[1,[[-8,28,18,151,16],[101,32,6,22],[65,71,23,15]],[[73,120,36,18],[115,90,18,25]],[]],"ven-193-166":[2,[[82,70,20,21],[51,76,19,15],[91,117,12,14]],[[125,53,18,31],[66,20,15,22]],[[84,51,12,11]]],"ven-194-166":[1,[[88,27,58,17],[118,100,35,16]],[],[[73,73,17,20]]],"ven-195-166":[1,[[80,84,42,15],[51,109,9,20],[104,97,13,17]],[[77,131,31,18]],[[74,39,18,22]]],"ven-196-166":[1,[[79,109,21,16],[47,59,20,13],[106,71,21,25]],[[55,122,34,26],[129,85,15,27]],[]],"ven-197-166":[8,[[79,60,43,28],[113,87,14,13]],[[74,92,34,26],[60,129,41,12]],[]],"ven-sp1-006":[2,[[43,54,29,17],[138,49,16,13],[73,105,17,15]],[[73,61,29,23],[54,140,31,24]],[[111,69,17,16]]],"ven-sp2-006":[1,[[94,138,26,17],[39,81,11,12],[130,50,12,11]],[[74,79,25,23],[120,138,25,18]],[[84,39,13,13]]],"ven-sp3-006":[7,[[78,96,21,19],[124,74,17,14]],[[69,47,16,24],[112,110,26,30]],[[83,53,14,16]]],"ven-sp4-006":[1,[[66,83,13,11],[-6,84,130,113,95,132,71]],[[93,36,46,22],[47,103,26,22]],[[80,45,16,21]]],"ven-sp5-006":[2,[[71,55,20,13],[126,115,24,15],[28,96,10,10]],[[85,83,24,30],[50,96,26,17]],[[82,32,11,15]]],"ven-sp6-006":[7,[[83,84,13,23],[123,136,31,12]],[[62,47,23,10],[79,138,35,20]],[[94,33,13,13]]]};function So(e){if(!e)return;let t;try{t=atob(e)}catch{return}let a=270,r=376,i=new Uint8Array(a*r),o=0;for(let l=0;l<t.length;l++){let n=t.charCodeAt(l);if(n<128)o+=1+n;else{let c=o+1+(n>>4&7);i.fill((n&15)*17,o,c),o=c}if(o>i.length)return}if(o!==i.length)return;let s=new Y(i,a,r,y1);return s.magFilter=X,s.minFilter=se,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Ot(e,t,a,r,i){let o=i[0]<0,s=t/160,l=a/224;for(let n=o?1:0;n+3<i.length;n+=2){let c=i[n],d=i[n+1],f=o?-i[0]:i[2],p=o?f:i[3],m=o?i[n+2]:c,h=o?i[n+3]:d,g=m-c,x=h-d,k=1/Math.max(.001,g*g+x*x),w=Math.max(0,Math.floor((Math.min(c,m)-f*1.2)*s)),T=Math.min(t,Math.ceil((Math.max(c,m)+f*1.2)*s)),y=Math.max(0,Math.floor((Math.min(d,h)-p*1.2)*l)),D=Math.min(a,Math.ceil((Math.max(d,h)+p*1.2)*l));for(let S=y;S<D;S++){let M=(S+.5)/l-d;for(let B=w;B<T;B++){let E=(B+.5)/s-c,K=o?Math.min(1,Math.max(0,(E*g+M*x)*k)):0,L=(E-g*K)/f,q=(M-x*K)/p,H=Math.min(1,Math.max(0,(1.17-Math.sqrt(L*L+q*q))/(r===3?.56:.97))),R=(S*t+B)*4+r;e[R]=Math.max(e[R],Math.round(255*H*H*(3-2*H)))}}}}function Ta(e,t,a=!1,r=!1){let i=wa[e.replace("-sig-","-")];if(!i)return;let[o,s,l,n]=i,c=t?So(t):void 0,d=a?5:c?270:135,f=a?1:c?376:188,p=new Uint8Array(d*f*4),m;if(a)for(let g=0;g<5;g++)p[g*4+1]=Math.round(s[0][g]*255/160);else{if(c){let g=c.image.data;for(let y=0;y<g.length;y++)p[4*y]=g[y];c.dispose(),r||ka(e,p);let x=d,k=0,w=f,T=0;for(let y=0;y<g.length;y++)if(p[4*y]>=96){let D=y%d,S=Math.floor(y/d);x=Math.min(x,D),k=Math.max(k,D+1),w=Math.min(w,S),T=Math.max(T,S+1)}k>x&&T>w&&(m=[(x+k)/(2*d),(w+T)/(2*f),d/(k-x),f/(T-w)])}for(let g of s)Ot(p,d,f,1,g);for(let g of l)Ot(p,d,f,2,g);for(let g of n)Ot(p,d,f,3,g)}let h=new Y(p,d,f);return h.magFilter=X,h.minFilter=a?X:se,h.generateMipmaps=!a,h.needsUpdate=!0,{material:o,texture:h,nib:m}}var Sa="EqAISWF0viU5Fnol934YlaFhKSUMJMKfsiziieWjmYptkgCFXZXYnISmCaCRobuUpzqYGp48726qkyFnYkcCQeFFhmJUWZN8yoT4FbQoGH9oMAtzTG4KWGgV3HpfbnGAcKNbMgR7DFdWGPYUl09qlwRMonf2O8hBPUy+Tlp9IyozN2mo9hhDU/2e/laKjDUydoakneRV2IrAMj0wTxiTYglYnmI0fNc4KFjiVr2AnUtkJNhNyEzNJRiV1EIAeAp4IkD+PHler0pRf71c4CrcP2pX+xyBdPRLH3TYUX1k2229RwmnxzeMOYBWsZ/1eTI/ZXnZqtsyRJ8EHt2YCYkAIXNY52soYcxaFTIMlodjboyROq5VP4/PVh6H7UN1heqHHijQJ3UsJVb+I+tk/5msK1xOOlc/Woc8HDqCXFZ5lha+PaopT2gYo5RELoxfNspH6T6FSvGoDX0kI0J4NmC3M/od0EaAboAa3n7EaL84CYSrJHoflGdiUh2RrJJ+lThveXAsnm6BsjFKSIEcWKimbTGEVz0VVNYyvmoBLDWGQFOocMUzVjB6FfR6nh8gbWlfaqkXG3VfOVLBZZZ24CFxkKhB4p5/YhYZ+KJYJbuaSqjZTbprwmYoS1xagKlJMYMeED0MMiBVuEgzn/A8q07Yf1mKa3iNFhWkC4/sqWVVKyulqCupnByiLdpG1lRjQB9QoGupkuFhyjr5TqZerW3iRd6hDncIWmtDF5xlHOypRlVhImlt9TNKZtMUDJX9ehuKDF7Klh9xL25mBmYGZgaauZq5ZgaauZq5",Ma="lYuUcWmSISeSAiGSixiUGgKSaRqSdjpRihKUClWVVQoHPHZRPH6VPJWTdjyTY4uVVWOVKCpBWCECYmlxGlwCXBppIHaTchhLinJLgAqVOpBRkDobYDxRkGBRYJCEiGNVhiood1xpJjkzgSYzgVgCWIEzWxx7Ult7W1IGDVsUHFsNFpOSJxaSjU4QDY0QjQ0UHTkwOR0zDx0wHQ9ULFgzWCwhToIQgoYQOnAbcFIbfSCTbIqUbHKKGGyUcmwYak8ST3GSlE+SEk+Uaj8fP4pLij8SP2oSNGJxYi1QNC1iLTR/BDRxNAR/OXgwLXhQeCZQeDkmIz9LPyMfGCNLgHMKfnOVc4CVCgsHC14HXggHiAh8CFUHCIhVkEOEhEOPQxePA4SPA2CEX4h8Wl98X1oOiF9jXw5jYgxpDHdpDGJQdwxQd0hcgUgmJkhQSHdQXEgCSIECWxMUE1sGjI0UjYxKSownjBYnHVMzUx1UUywzHg95Dx5UODp2OHA6IDh2cDggUkIGcEJSWQRxT1lxWU9qeGUwZQ8wZS1/ZXgtAWofAVlqWQEEBFd/V2V/ehiLeiMYI3ouZC5GZCMuKm1BbR55Hm0qJANePCR+YCQ8AyRgCwleCSRecwkKCQsKCXN+JAl+RwheRwOPA0deCEd8QxEXHBF7JZAbJUOQUiUbJVJ7ESV7JRFDRSIOYyKLDiJjLmdGRWcuWjIOMkUOMmdFN0AoQBEcL1p8Ry98Fy+PL0ePL5FaVhMWjFYWE1YUVowUU0ksjUlOSY1KLEkhIUknSUonTB4qHkyChkwqgkyGHoNUgx6Cg1NUPXAgPUJwFo6Tjn2TZlcEV2ZoAWYEaGYfZgEfV01lZU0PO2RGI2EfZGEjYWgfMW15bTF1EW4Xbi8XbkA3QG4RkW43bpEvAEUuACJFIgCLAHqLegAuQHQohnQQdIYodA0QdBwNdEAcRElTg0RTSURORIJORIOCQm8Gb44WbxMGE28WhVdohU1XO4VoOylkKWFkKTtoYSloazJakWtaFWtBa5E3ayhBazcoGRU2MhlnaxkyGWsVbV1BXRVBXW11FV02NV11XTU2PQVCfQUgBT0gh4U7hzV1NYc7hYlNiTF5h4mFD4l5TYkPMYl1iYd1KztGKzU7ZytGNSs2GStnKxk2Pm9CBT5Cbz6Ojj59PgV9",Pa="2LabaPUz++/Z4Vtbu67ZzF8qiDzGYCHBz7oNJBElc/DBKLlC8qe9Y1zpJ+xXGKwNkgy3BnJO3TkqSc54uNwqnahQadkLL2C0v9xQYVB0XxCvg1zD1h6lIip2OEd3NZ9of0Js8RFo6e/ThMrDtGg95Z6kseGefz0LdYip83qNLWPYTreRpFtaV4oxL4H5BMLSkEHDl+DR3BrE8s0ir4KUhgifPpz6slS47zcEe6lBiJhU1ltOTjMmnppWdDY8HyqxQoosG8LYMxx+d2ykSLDDDWFQnUTY7lQOTzZyq/mwUD9tdgRHtiBSRp5aJqUPqZ500GC/EHq7EUabSsQ+q3VOzfXEaC47sOBAplAanVo50q180TRvH3EyNDYOmOEOTSwE3l7JRlBkvt9htqFB0+ijRLnW3i0jv3PJZ975u6r6LzKazsvLHGA14e7wqrQEmNW4n1uhXsf7bPBzyHcyUc1SBZ4R3IdjZrE6GBEX2qSGcGZt0ENPZJLFqyD6rfNoVkC7XmcZdV7JI0bVQS5cb5eU6Ta5x+lq80bKrcUU2JjQvxUM1OMlrsvQL2KiPIna2nvG9l52lkmVKYo5RaYhznhTqHMv1UDQGxJOv7EaC+sjK8jid5PmG8/Tm3GTkz+AdRqoxUOfQNTdIxt4mWzsP19HRLWOJ6khWKyarYX6TDkTlQqie1HkO1jNv/iqNEe5FwymBNCBB3tlEcMpQWImWWGuQTokQYIq1VrFWHHhem/k7aWl1PM0uOlKd1s2lKyD83paYlTGU4WzcOvB9X05RGbc7Hh5dZH74sFBz/Hb3w+i1pAxFLP4iwlwG5+kdDcd+9GRgxzafqt5QUqDu200wmuppoTvreq2HoHGr/tEWad+hpuVvE9boa+d9QSP9oPZbFOnGHEZQkjjIrywo6Kq1yDQbgnCzsBFiXDUS3WxvulqRUGlDddWmjnZb5U3NK6R3DExcvD229YxhJ4nsLHMt8qA2k8lWKkmCzXT3+4MSyU2YUBDw9Ph2XLHBaFKZ2zo9TfXet1RZ9V09U26C+8Jp9asp9X14x98vS5av3YHtBLZ1fmuEV5g3DiIX4+iza/CeVhME31ILqbHXu1VNm3eNxDDShHA4vnVC956GJacIzBbV+IqxWtAWz7cr9qYGqFxHtRvO+/qL46pyXqn0yZyhcOlML6s";var Fe=(e,t,a)=>(t[0]-e[0])*(a[1]-e[1])-(t[1]-e[1])*(a[0]-e[0]);function Kt(e,t,a){let r=[],i=e[e.length-1],o=Fe(t,a,i);for(let s of e){let l=Fe(t,a,s);if(l<0!=o<0){let n=o/(o-l);r.push([i[0]+n*(s[0]-i[0]),i[1]+n*(s[1]-i[1])])}l>=0&&r.push(s),i=s,o=l}return r}var Ea=new WeakMap;function La(e,t){let a=t?1:0,r=Ea.get(e)??[];if(r[a])return r[a];let i=e.getAttribute("uv"),o=e.getAttribute("position"),s=Array.from({length:i.count},(S,M)=>[i.getX(M),i.getY(M)]);s.sort((S,M)=>Math.atan2(S[1]-.5,S[0]-.5)-Math.atan2(M[1]-.5,M[0]-.5));let l=o.getX(0)/(i.getX(0)-.5),n=o.getY(0)/(i.getY(0)-.5),c=atob(Sa),d=atob(Ma),f=atob(Pa),p=S=>((c.charCodeAt(S+1)<<8)+c.charCodeAt(S)-8192)/32768,m=Array.from({length:c.length/4},(S,M)=>[t?1-p(4*M):p(4*M),1-p(4*M+2)]),h=[],g=new Map;for(let S=0;S<d.length;S+=3){let M=[d.charCodeAt(S),d.charCodeAt(S+1),d.charCodeAt(S+2)];t||M.reverse(),h.push(M);for(let B=0;B<3;B++)g.set(M[B]*256+M[(B+1)%3],S)}let x=[],k=[],w=[],T=[],y=[[],[],[],[]];for(let[S,M]of h.entries()){let B=m[M[0]],E=m[M[1]],K=m[M[2]],L=Kt(s,B,E);if(L.length>=3&&(L=Kt(L,E,K)),L.length>=3&&(L=Kt(L,K,B)),L.length<3)continue;let q=Fe(B,E,K),H=[3*S];for(let R=0;R<3;R++)H.push(g.get(M[(R+2)%3]*256+M[(R+1)%3])??3*S);for(let R=2;R<L.length;R++)for(let Pe of[L[0],L[R-1],L[R]]){x.push((Pe[0]-.5)*l,(Pe[1]-.5)*n,0),w.push(0,0,1),k.push(...Pe),T.push(Fe(E,K,Pe)/q,Fe(K,B,Pe)/q,Fe(B,E,Pe)/q);for(let Ye=0;Ye<4;Ye++){let Et=H[Ye];y[Ye].push(f.charCodeAt(Et),f.charCodeAt(Et+1),f.charCodeAt(Et+2))}}}let D=new _e;return D.setAttribute("position",new ge(x,3)),D.setAttribute("normal",new ge(w,3)),D.setAttribute("uv",new ge(k,2)),D.setAttribute("aBary",new ge(T,3)),y.forEach((S,M)=>D.setAttribute("aFacet"+M,new M1(S,3,!0))),r[a]=D,Ea.set(e,r),D}function jt(e,t,a){let r=new Y(e,t,a);return r.minFilter=r.magFilter=X,r.needsUpdate=!0,r}function Mo(e){if(e.length>66250*3)return;let i;try{i=atob(e)}catch{return}let o=new Uint8Array(66250*4),s=0;for(let l=0;l<i.length;){let n=i.charCodeAt(l++),c=1+(n&127),d=n>=128;if(l+(d?1:c)>i.length||s+c*4>o.length)return;for(let f=0;f<c;f++){let p=i.charCodeAt(d?l:l+f);o[s++]=Math.round((p>>5)*255/7),o[s++]=Math.round((p>>2&7)*255/7),o[s++]=(p&3)*85,o[s++]=255}l+=d?1:c}if(s===o.length)return jt(o,265,250)}function Po(e){if(!(!e||e.length>36160*2))try{let i=Uint8Array.from(atob(e),c=>c.charCodeAt(0)),o=de(i,{out:new Uint8Array(36161)});if(o.length!==36160)return;let s=new Uint8Array(36160*4),l=1,n=0;for(let c=0;c<36160;c++){let d=o[c];l=(l+d)%65521,n=(n+l)%65521,s[4*c]=Math.round((d>>5)*255/7),s[4*c+1]=Math.round((d>>2&7)*255/7),s[4*c+2]=(d&3)*85,s[4*c+3]=255}return n*65536+l!==new DataView(i.buffer).getUint32(i.length-4)?void 0:jt(s,160,226)}catch{return}}function Fa(e){if(!e)return;if(e.startsWith("S3:"))return Po(e.slice(3));if(e.startsWith("S2:"))return Mo(e.slice(3));let t;try{t=atob(e)}catch{return}let[a,r]=t.length===4480?[40,56]:[56,78];if(t.length!==2*a*r)return;let i=new Uint8Array(t.length*2);for(let o=0;o<t.length;o++){let s=t.charCodeAt(o);i[o*2]=(s>>4)*17,i[o*2+1]=(s&15)*17}return jt(i,a,r)}function Eo(e){return Math.round(e*1e4)/1e4}function Re(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function Ra(e){return e.tier==="archive"?"ARCHIVE":e.tier==="black"?"BLACK LABEL":e.tier==="gold"?e.totalGrade>=10?"PRISTINE":"GEM MINT":e.totalGrade>=9?"MINT":e.totalGrade>=8.5?"NM-MT+":e.totalGrade>=8?"NM-MT":"NM+"}var Lo={offsetX:0,offsetY:0,cornerWear:0,edgeWear:0,surfaceWear:0,seed:.5};function Zt(e,t){let a=Math.max(0,Math.min(1,(10-e)/2.5));return Eo(Math.pow(a,1.15)*t)}function Xt(e,t=!1){return!e||t?Lo:{offsetX:e.centering>=10?0:e.centeringX,offsetY:e.centering>=10?0:e.centeringY,cornerWear:Zt(e.corners,.56),edgeWear:Zt(e.edges,.48),surfaceWear:Zt(e.surface,.62),seed:e.seed}}function Ca(e,t){let i=document.createElement("canvas");i.width=512*2,i.height=112*2;let o=i.getContext("2d");o.scale(2,2);let s=t.tier==="black",l=t.tier==="gold",n=o.createLinearGradient(0,0,512,112);t.tier==="archive"?(n.addColorStop(0,"#112d2c"),n.addColorStop(.54,"#224842"),n.addColorStop(1,"#0c2324")):s?(n.addColorStop(0,"#141316"),n.addColorStop(.5,"#262328"),n.addColorStop(1,"#100F12")):l?(n.addColorStop(0,"#3C2D14"),n.addColorStop(.5,"#6B5022"),n.addColorStop(1,"#332510")):(n.addColorStop(0,"#262C36"),n.addColorStop(.5,"#3E4756"),n.addColorStop(1,"#222730")),o.fillStyle=n,o.fillRect(0,0,512,112);let c=t.tier==="archive"?"#d6b57d":s?"#F4D47C":l?"#FCE19A":"#D2DCE8";if(o.strokeStyle=c,o.lineWidth=3,o.strokeRect(6,6,500,100),t.tier==="archive"){let f=o.createLinearGradient(12,0,477,0);["#b89254","#ffe4a9","#ceb27a","#ffe2a2"].forEach((h,g)=>f.addColorStop(g/3,h)),o.fillStyle=f,o.strokeStyle=f,o.lineWidth=1,o.strokeRect(11,11,490,90),o.font="bold 23px Georgia, serif",o.fillText(e.name,24,39,360),o.font="600 17px serif",o.fillStyle="#f6edd5",o.fillText(t.label+"  \xB7  "+e.serial,24,65,360),o.font="500 15px monospace";let p=t.source==="crafted"?"\u5408\u6210":t.packNumber?(t.source==="hot_pack"?"\u70ED\u5305 ":"")+"#"+t.packNumber:"\u5178\u85CF",m=t.pulledAt?new Date(t.pulledAt).toLocaleDateString("zh-CN"):"";if(o.fillText([t.serial,m,p].filter(Boolean).join("  /  "),24,89,360),o.beginPath(),o.moveTo(397,18),o.lineTo(397,94),o.stroke(),!t.marked){o.save(),o.translate(448,56),o.rotate(Math.PI/4);for(let h of[24,21,15])o.strokeRect(-h,-h,h*2,h*2);o.beginPath(),o.moveTo(-15,-15),o.lineTo(15,15),o.lineTo(-15,15),o.closePath(),o.stroke(),o.restore()}}else{o.fillStyle=c,o.font="700 17px Georgia, serif",o.textAlign="left",o.fillText(e.name.slice(0,22),20,36,t.marked?282:364),o.fillStyle="rgba(248, 240, 224, 0.85)",o.font='500 13px "SF Mono", Menlo, monospace',o.fillText(`${t.serial} \xB7 ${e.releaseYear} \xB7 ${e.serial}`,20,62,t.marked?282:364);let f=t.subgrades;o.fillStyle="rgba(235, 226, 206, 0.78)",o.font='500 12px "SF Mono", Menlo, monospace',o.fillText(`C:${Re(f.centering)}  CN:${Re(f.corners)}  E:${Re(f.edges)}  S:${Re(f.surface)}`,20,88,t.marked?282:364),o.fillStyle=s?"rgba(244, 212, 124, 0.14)":"rgba(255, 255, 255, 0.08)",o.fillRect(396,16,98,80),o.strokeStyle=c,o.lineWidth=1.5,o.strokeRect(396,16,98,80),o.textAlign="center",o.fillStyle=c,o.font="700 34px Georgia, serif",o.fillText(Re(t.totalGrade),445,58),o.font='700 11px "SF Mono", Menlo, monospace',o.fillText(Ra(t),445,82)}if(t.marked){o.save();let f=t.tier!=="archive";o.translate(f?344:448,56),f&&o.scale(.81,.81),o.rotate(-.042),o.fillStyle="#a62e21",o.fillRect(-36,-36,72,72),o.lineWidth=2,o.strokeStyle=o.fillStyle="#ffe9b3",o.strokeRect(-33,-33,66,66),o.strokeRect(-29,-29,58,58),o.textAlign="center",o.font="bold 32px serif",o.fillText("\u5168",0,-2,46),o.fillText("\u5370",0,24,46),o.restore()}let d=new fe(i);return d.colorSpace=Ee,d.anisotropy=4,d.needsUpdate=!0,d}var Jn=["regular","plain","soloA","soloB","duplex","reverse","poke","master","T1","T2","T3","T4","foil","etched",...Object.keys(It)],_n={...It,plain:"\u7D20\u5370",soloA:"\u5E95\u5370",soloB:"\u538B\u5370",duplex:"\u5408\u5370",foil:"\u4F20\u7EDF\u95EA",etched:"\u8680\u523B\u95EA",regular:"\u539F\u5370",reverse:"\u9006\u95EA",poke:"\u7CBE\u7075\u7403",master:"\u5927\u5E08\u7403",T1:"\u7D20\u5370",T2:"\u95EA\u5370",T3:"\u8680\u523B",T4:"\u661F\u7B94"};function Aa(e,t=!0){let a=new fe(e);return a.anisotropy=8,a.minFilter=se,a.magFilter=X,t&&(a.colorSpace=Ee),a.needsUpdate=!0,a}function Ia(e){let r=document.createElement("canvas");r.width=512,r.height=714;let i=r.getContext("2d"),o=i.createLinearGradient(0,0,512,714);o.addColorStop(0,"#142038"),o.addColorStop(.5,"#223862"),o.addColorStop(1,"#10192D"),i.fillStyle=o,i.fillRect(0,0,512,714),i.strokeStyle="#E8C36A",i.lineWidth=5,i.strokeRect(18,18,476,678),i.textAlign="center",i.fillStyle="#FFF5DC",i.font='700 30px Georgia, "Songti SC", serif',i.fillText(e.name,512*.5,360);let s=W1[e.rarity];i.fillStyle="#E8C36A",i.font='500 14px "SF Mono", Menlo, monospace',i.fillText(`${e.serial} \xB7 ${e.artist} \xB7 ${s.craft}`,512*.5,420);let l=document.createElement("canvas");l.width=64,l.height=64;let n=l.getContext("2d");return n.fillStyle="#FFFFFF",n.fillRect(0,0,64,64),{artMap:Aa(r,!0),maskMap:Aa(l,!1)}}var Fo={};function Da(e){switch(e){case"T4":return 4;case"T3":return 3;case"T2":return 2;default:return 1}}function Ro(e){let t=e.split("\xB7").map(o=>o.trim()),a=t.findIndex(o=>o==="riftbound"),r=a>=0&&t[a+1]?t[a+1]:e,i=r.split("/")[0]?.trim()??r;return/怒焰|\bfury\b|rb_fury/.test(i)?"rb_fury":/谧林|\bcalm\b|rb_calm/.test(i)?"rb_calm":/智识|\bmind\b|rb_mind/.test(i)?"rb_mind":/秩序|\border\b|rb_order/.test(i)?"rb_order":/混沌|\bchaos\b|rb_chaos/.test(i)?"rb_chaos":/体魄|\bbody\b|rb_body/.test(i)?"rb_body":(/无域|\bcolorless\b|\bhextech\b|海克斯|rb_hex/.test(i),"rb_hex")}var Co={w:"\u767D",u:"\u84DD",b:"\u9ED1",r:"\u7EA2",g:"\u7EFF"},Ba=/dual land|双色法力|双色老地|多色|multicolor|guild/;function ot(e){let t=e.toLowerCase(),a=t.search(/\bmtg\s*·/);return a>=0?t.slice(a):t}function Ao(e,t){let a=/\{([wubrgp2/]+)\}/g,r;for(;(r=a.exec(e))!==null;){let i=r[1].split("/");if(i.every(o=>/^[wubrgp2]$/.test(o)))for(let o of i){let s=Co[o];s&&t.add(s)}}}function qa(e){let t=ot(e).split("//")[0]??"",a=new Set;return Ao(t,a),a.size}function it(e){let t=e.toLowerCase();if(!/\bmtg\s*·|无色|\{c\}/.test(t))return null;let a=ot(e);return/鹏洛客|planeswalker|无色神器|神器|artifact/.test(a)||Ba.test(a)||/[白蓝黑红绿]法力/.test(a)||qa(a)>0?null:/无色地|(?:^|·\s*)地(?:\s*·|$)/.test(a)?"land":/无色|\{c\}/.test(a)||/\bmtg\s*·/.test(t)?"void":null}function Io(e){if(e=ot(e),/鹏洛客|planeswalker/.test(e))return"mtg_planeswalker";if(Ba.test(e)||qa(e)>=2)return"mtg_mana";let t=ot(e).split("//")[0]??e;return/白法力|\{w\}/.test(t)?"mtg_white_sanctuary":/蓝法力|\{u\}/.test(t)?"mtg_blue_arcane":/黑法力|\{b\}/.test(t)?"mtg_black_swamp":/红法力|\{r\}/.test(t)?"mtg_red_mountain":/绿法力|\{g\}/.test(t)?"mtg_green_forest":/无色神器|神器|artifact/.test(e)?"mtg_artifact":"mtg_mana"}function Do(e){return/驯兽师|\btamer\b/.test(e)?"digimon_tamer":/选项卡|\boption\b/.test(e)?"digimon_option":/圣白|合体进化|皇家骑士|jogress|omnimon|奥米加兽|双色进化|\bwhite\b/.test(e)?"digimon_fusion":"digivolve"}function Bo(e){let t=e.search(/(?:^|·\s*)[暗光地水风炎火神]\s*·/);return t>=0&&(e=e.slice(t)),/陷阱|ygo_trap/.test(e)?"ygo_trap":/魔法(?!师)|ygo_spell/.test(e)?"ygo_spell":/(?:^|·\s*)同调(?!士|解除)|\bsynchro\b|ygo_synchro/.test(e)?"ygo_synchro":/超量|\bxyz\b|ygo_xyz/.test(e)?"ygo_xyz":/灵摆|pendulum|ygo_pendulum/.test(e)?"ygo_pendulum":/连接怪兽|·\s*连接\s*·|^连接\s*·|\blink monster\b|\blink-\d|ygo_link/.test(e)?"ygo_link":/仪式|ritual|ygo_ritual/.test(e)?"ygo_ritual":/融合|fusion|ygo_fusion/.test(e)?"ygo_fusion":/幻神兽|(?:^|·\s*)神\s*·/.test(e)?"divine":/(?:^|·\s*)暗\s*·/.test(e)?"abyss":/(?:^|·\s*)光\s*·/.test(e)?"vortex":/(?:^|·\s*)(?:炎|火)\s*·/.test(e)?"ygo_dark_dragon":/(?:^|·\s*)水\s*·/.test(e)?"ygo_water":/(?:^|·\s*)风\s*·/.test(e)?"ygo_wind":/(?:^|·\s*)地\s*·/.test(e)?"ygo_warrior":/divine|sovereign|arceus/.test(e)?"divine":/暗黑龙|暗恶魔|艾克佐迪亚|被封印|封印部件|秘印封印|exodia|forbidden one|dark magician|abyss|necromancy/.test(e)?"abyss":/青眼白龙|blue-eyes|vortex/.test(e)?"vortex":/炎族|ygo_dark_dragon/.test(e)?"ygo_dark_dragon":/水族|鱼族|海龙族|ygo_water/.test(e)?"ygo_water":/鸟兽族|ygo_wind/.test(e)?"ygo_wind":/雷族/.test(e)?"lightning":/机械族|ygo_machine/.test(e)?"ygo_machine":/战士族|岩石族|兽族|兽战士|恐龙族|昆虫族|ygo_warrior/.test(e)?"ygo_warrior":"abyss"}var qo={\u7425\u73C0:"light",\u7D2B\u6676:"psychic",\u7FE1\u7FE0:"grass",\u7EA2\u5B9D\u77F3:"fire",\u84DD\u5B9D\u77F3:"water",\u94A2\u94C1:"steel",\u9B4F:"water",\u8700:"grass",\u5434:"fire",\u7FA4:"darkness",\u795E:"lightning",\u91CE:"earth"};function Ho(e){let t=/(?:^|·\s*)(洛卡纳|三国杀)\s*·\s*([^·]+)/.exec(e);if(!t)return[];let a=t[2].trim();return(t[1]==="\u6D1B\u5361\u7EB3"?a.split("/"):[...a]).flatMap(i=>qo[i.trim()]??[])}var Ha=/\b(?:clow|sakura)\b|库洛|小樱/;function xe(e="",t){if(t){let s=Fo[t];return s||t}let a=e.toLowerCase(),r=Ho(a)[0];if(r)return r;if(a.includes("riftbound \xB7")||/\bhextech\b|海克斯|rb_(?:fury|calm|mind|order|chaos|body|hex)/.test(a))return Ro(a);let i=Ha.test(a),o=a.trim();if(i&&a.includes("\u89D2\u8272\u4E66\u7B7E")||i&&/映心之镜|守护结界|双生镜像|辨真之秤|无限回廊|回环空间|穿壁灵巧|秘锁封缄/.test(a))return"sakura";if(o==="sakura_hope"||i&&(a.includes("\u5E0C\u671B\u724C")||a.includes("the hope")))return"sakura_hope";if(i&&(a.includes("nameless")||a.includes("\u5C0F\u6A31\u81EA\u521B \xB7 \u7231\u724C"))||a.includes("\u65E0\u540D\u4E4B\u5FC3")||a.includes("\u7231\u4E0E\u5E0C\u671B\u4E4B\u5FC3")||o==="nameless")return"nameless";if(i&&(a.includes("void")||a.includes("nothing"))||a.includes("\u8D1F\u9B54\u529B")||o==="void")return"void";if(a.includes("mtg \xB7")||/power nine|dual land|alpha legend|planeswalker|鹏洛客|白法力|蓝法力|黑法力|红法力|绿法力|双色法力|无色神器/.test(a))return Io(a);if(!/训练家|支援者|道具卡|竞技场|\b(?:trainer|supporter|stadium)\b/.test(a)&&/数码进化|究极进化|驯兽师|选项卡|digivolve|jogress|lv\.\d|(?:^|·\s*)(?:赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白)(?:\s*[·/／]|$)/.test(a))return Do(a);if(!i&&/幻神兽|^神\s*·|融合|仪式|魔法|陷阱|同调|超量|灵摆|连接怪兽|·\s*连接\s*·|^连接\s*·|电子界族|念动力族|植物族|爬虫类族|幻龙族|幻想魔族|幼龙|qcsr|scr\/ur|魔法师族|恶魔族|龙族|战士族|机械族|不死族|兽族|兽战士|岩石族|炎族|水族|鱼族|海龙族|鸟兽族|天使族|昆虫族|恐龙族|雷族|封印部件|秘印封印|艾克佐迪亚|青眼白龙|黑魔术师|真红眼黑龙|恶魔召唤|人造人|破坏剑士|精灵剑士|暗黑骑士|ygo_|divine|abyss|vortex/.test(a))return Bo(a);if(!i){if(/训练家|支援者|道具卡|竞技场|\btrainer\b(?!\s+gallery\b)|\bsupporter\b|\bitem card\b|\bstadium\b/.test(a))return"pokemon_trainer";if(/(?:^|·\s*)dragon\s*·|^dragon\b|龙属性|龙系/.test(a))return"pokemon_dragon";if(/(?:^|·\s*)lightning\s*·/.test(a))return"lightning";if(/(?:^|·\s*)(?:metal|钢)\s*·/.test(a))return"pokemon_metal";if(/(?:^|·\s*)colorless\s*·/.test(a))return"prism";if(/(?:^|·\s*)fire\s*·/.test(a))return"fire";if(/(?:^|·\s*)water\s*·/.test(a))return"water";if(/(?:^|·\s*)grass\s*·/.test(a))return"grass";if(/(?:^|·\s*)fighting\s*·/.test(a))return"fighting";if(/(?:^|·\s*)(?:psychic|fairy)\s*·/.test(a))return"psychic";if(/(?:^|·\s*)darkness\s*·/.test(a))return"darkness"}return/地花|庆典魔力|the flower|blossom/.test(a)?"grass":/冻|雪|霜|寒|\bfreeze\b|\bsnow\b|\bice\b|\bfrost\b|\bglacier\b/.test(a)?"ice":/^风\s*·|风属|四大元素 · 风|暴风|疾风|轻风|羽翼|\bwind\b|\bstorm\b|\bfly\b|\bfloat\b|\bdash\b|\bgale\b/.test(a)?"wind":/fighting|格斗|武道斗魂|无双神力|fight|power/.test(a)?"fighting":/破魔之刃|流光箭雨|锁定狙击|\bsword\b|\barrow\b|\bshot\b/.test(a)?"pokemon_metal":/\bsteel\b/.test(a)?"steel":/metal/.test(a)?"pokemon_metal":/^地\s*·|地属|四大元素 · 地|流沙|守护结界|无限回廊|秘锁|映心之镜|回环空间|辨真之秤|earth|sand|shield|maze/.test(a)?"earth":/lightning|thunder|雷|电/.test(a)?"lightning":/^光\s*·|光属|太阳主牌|· 光|light|glow|return|create|sweet|little|big/.test(a)?"light":a.includes("grass")||a.includes("\u8349")||a.includes("\u6811")||a.includes("\u85E4")?"grass":a.includes("fire")||a.includes("\u706B")?"fire":/^水\s*·/.test(a)||a.includes("water")||a.includes("\u6C34\u5C5E")||a.includes("\xB7 \u6C34")?"water":a.includes("psychic")||a.includes("fairy")?"psychic":i&&(a.includes("darkness")||a.includes("\u6697\u5C5E")||a.includes("\u6708\u4E4B\u4E3B\u724C")||a.includes("\xB7 \u6697"))?"sakura_dark":/^暗\s*·/.test(a)||a.includes("darkness")||a.includes("\u6697\u5C5E")||a.includes("\u6708\u4E4B\u4E3B\u724C")||a.includes("\xB7 \u6697")?"darkness":i?"sakura":"prism"}function Va(e=""){let t=e.toLowerCase();return Ha.test(t)||t.includes("\u5854\u7F57")?"slim_tarot":"standard_tcg"}var za=[{key:"fury",element:"rb_fury",variant:0,slot:0,re:/怒焰|\bfury\b|rb_fury/i,primary:"#FF5A36",companion:"#FFB357",alloy:"#D46E42",deepBg:"#120301",edges:["#2E1410","#6E2618","#FF5A36","#FFB357"]},{key:"calm",element:"rb_calm",variant:1,slot:2,re:/谧林|\bcalm\b|rb_calm/i,primary:"#2FD695",companion:"#A7F3D0",alloy:"#9BD9C4",deepBg:"#020D09",edges:["#112A22","#1F634C","#2FD695","#A7F3D0"]},{key:"mind",element:"rb_mind",variant:2,slot:3,re:/智识|\bmind\b|rb_mind/i,primary:"#38BDF8",companion:"#D8EEFF",alloy:"#B8D7EE",deepBg:"#030C16",edges:["#112433","#1D557A","#38BDF8","#C8E8FF"]},{key:"order",element:"rb_order",variant:3,slot:1,re:/秩序|\border\b|rb_order/i,primary:"#F4C95D",companion:"#FFF4CE",alloy:"#EED89E",deepBg:"#0E0A03",edges:["#2B2412","#705A22","#F4C95D","#FFF0B8"]},{key:"chaos",element:"rb_chaos",variant:4,slot:4,re:/混沌|\bchaos\b|rb_chaos/i,primary:"#BD72FF",companion:"#F0ABFC",alloy:"#C1B0DE",deepBg:"#07010E",edges:["#221130","#5B258A","#BD72FF","#F0ABFC"]},{key:"body",element:"rb_body",variant:5,slot:5,re:/体魄|\bbody\b|rb_body/i,primary:"#EB8A2F",companion:"#F6C97E",alloy:"#C48347",deepBg:"#0E0702",edges:["#2A1A0D","#6B3E17","#EB8A2F","#F4BE6A"]}],Ne={key:"hex",element:"rb_hex",variant:6,slot:-1,re:/无域|\bcolorless\b|\bhextech\b|海克斯|rb_hex/i,primary:"#9EB7B5",companion:"#E6D09E",alloy:"#C9BFA2",deepBg:"#080D10",edges:["#1D282A","#475E61","#9EB7B5","#E8D29C"]},Vo=new Map([...za,Ne].map(e=>[e.element,e]));function zo(e){let t=(e??"").toLowerCase(),a=t.split("\xB7").map(i=>i.trim()),r=a.findIndex(i=>i==="riftbound");return r>=0&&a[r+1]?a[r+1]:t}function Ce(e){let a=zo(e).split("/").map(o=>o.trim()).filter(Boolean),r=[],i=new Set;for(let o of a){let s=za.find(l=>l.re.test(o));s&&!i.has(s.key)&&(i.add(s.key),r.push(s))}return r}function Ga(e="",t){let a=Ce(e),r=(t?Vo.get(t):void 0)??Ne,i=a[0]??r,o=a[1]??null,s=o!==null,l=[0,0,0,0,0,0];return a.length===0&&i.slot<0?l.fill(1):(i.slot>=0&&(l[i.slot]=1),o&&o.slot>=0&&(l[o.slot]=1)),{primary:i,secondary:o,isDual:s,colA:i.primary,colB:o?o.primary:i.companion,deepBg:i.deepBg,alloy:i.alloy,slots:l}}function Na(e,t){let a=Ce(e)[0]??Ne,r=t==="T4"?3:t==="T3"?2:t==="T2"?1:0;return a.edges[r]}var Go=.015;function Wt(e,t,a=new W){let r=Math.max(-.011,Math.min(.011,e*.32)),i=Math.max(-.011,Math.min(.011,t*.32)),o=.5-Go-Math.max(Math.abs(r),Math.abs(i));return a.set(r,i,o/(.5-J1))}var Ua=`
  uniform vec3 uSilkWindow; // centering offset and isotropic scale
  uniform vec4 uSilk; // ink, level, angle, landscape source
  uniform vec4 uReserve; // head, inlay metal, overprint pigment
  float silkPeak(float x,float width){return exp2(-foilSq(x/width));}
  vec3 silkDye(float k){
    if(k==1.)return vec3(1.,.735,.334);
    if(k==2.)return vec3(.72,.89,1.);
    if(k==3.)return vec3(1.,.411,.207);
    if(k==4.)return vec3(.318,.97,.735);
    if(k==5.)return vec3(.732,.494,1.);
    if(k==6.||k==8.)return vec3(1.,.958,.854);
    return vec3(.51,.59,.85);
  }
  // Sparse mineral flakes. The phase belongs to the grain rather than a
  // sweeping band. Fade the smallest flecks before they become subpixel.
  float silkDust(vec2 q,vec2 eye){
    vec2 v=q*57.+uCardSeed*107.;
    vec2 h=flakeHash22(floor(v));
    float footprint=length(fwidth(v));
    vec2 d=fract(v)-.5+.59*(h-.5);
    float w=clamp(.32*footprint,.025,.24);
    float r=.045+.095*h.y*h.y;
    float dotInk=1.-smoothstep(r-w,r+w,length(d));
    float phase=eye.x*(.7-h.y)+eye.y*(.39+h.x*.4)+h.x-.51;
    return dotInk*silkPeak(phase,.13)*smoothstep(.19,.67,h.y)*(1.-smoothstep(.41,.79,footprint));
  }
`,Yt=`
  vec2 p=vec2(artUv.x,1.-artUv.y);
  vec2 mm=(p-.5)*vec2(safeAspect,1.);
  vec2 look=clamp(liveTilt*vec2(3.12,2.85),-1.35,1.35);
  if(uSilk.w>.5){mm=vec2(-mm.y,mm.x);look=vec2(-look.y,look.x);}
  float k=uSilk.x,level=uSilk.y;
  vec2 warp=vec2(cos(uSilk.z),sin(uSilk.z));
  vec2 weft=vec2(-warp.y,warp.x);
  vec2 q=vec2(dot(mm,warp),dot(mm,weft));
  vec2 eye=vec2(dot(look,warp),dot(look,weft));
  float l=artLuma;
  vec2 slope=vec2(dFdx(l),dFdy(l));
  float detail=length(slope);
  float cut=smoothstep(.008,.115,detail);
  float ink=smoothstep(.013,.18,l)*(1.-.86*smoothstep(.82,1.,l));
  float gold=smoothstep(.022,.216,art.r-art.b)*smoothstep(-.026,.12,art.g-art.b);
  float red=smoothstep(.03,.244,art.r-max(art.g,art.b));
  float cool=smoothstep(-.027,.14,max(art.b,art.g)-art.r);
  float green=smoothstep(.007,.15,art.g-min(art.r,art.b));
  float violet=smoothstep(.01,.165,min(art.r,art.b)-art.g);
  float grey=1.-smoothstep(.06,.29,artSat);
  float skin=gold*(1.-smoothstep(.14,.38,art.r-art.g))*smoothstep(.31,.60,art.g);
  vec3 die=vec3(0.);
  bool localDie=uPaper.y>.5 && level<4. && uCompare!=7 && uCompare!=9 && uCompare!=10;
  if(localDie||(level==4.&&uPaper.y>.5)){
    die=texture2D(uBookPlate,p).rgb;
    // No overprint means no glaze, flakes or footprint on the ground.
    if(level==4.&&uReserve.w==0.)die.g=0.;
  }
  if(level==3.&&!localDie)die.b=1.-smoothstep(.052,.134,length((p-uReserve.xy)*vec2(.79,1.)));
  float guard=ink*(1.-.93*die.b);
  float baseGuard=1.-.79*skin;
  float bevel=clamp(dot(slope,normalize(look+warp*.19+vec2(.0001)))*5.,-1.,1.);
  // Fixed in the paper. The two directions of sheen move independently.
  float bias=uCardSeed*6.28;
  float pleat=.084*sin(10.4*q.y+3.1*q.x+bias)+.066*sin(6.7*q.x-7.*q.y);
  float fold=pleat+(l-.46)*.204;
  float grain=q.x*486.+q.y*86.+4.*sin(13.*q.y+bias);
  float weave=cos(grain)*(1.-smoothstep(1.12,2.9,fwidth(grain)));
  float along=.81*eye.x+.34*eye.y+.94*q.x+.51*fold;
  float across=.85*eye.y-.46*eye.x-.97*q.y+.38*fold;
  float satin=silkPeak(along-.16,.27);
  float cross=silkPeak(across+.23,.24);
  float line=smoothstep(.009,.104,detail);
  vec3 pigment=silkDye(k);
  vec3 silk=mix(vec3(1.,.912,.76),pigment,.49);
  vec3 metal=vec3(0.),lacquer=vec3(0.);
  // Thin-film return. Vary optical path in two axes, with smooth curvature
  // rather than a white stripe. A dark reflection precedes its highlight.
  float path=4.36*along-3.4*across+2.56*pleat+1.35*(l-.48)+bias;
  vec3 prism=.5+.5*cos(path+vec3(.03,2.04,4.26));
  vec3 luminous=prism*prism;
  // Copper, cold inlay and jewel inks use different interference windows.
  vec3 biasTint=k==1.||k==3.?vec3(1.09,.88,.68):
                k==2.||k==4.?vec3(.61,.93,1.12):vec3(.94,.72,1.08);
  vec3 opal=mix(luminous*biasTint,pigment,.25);
  opal*=.64+.48*art+.16*pigment;
  float underprint=.51+.43*smoothstep(.24,.86,l)-.31*artSat;
  float depth=level==4.?1.:level==3.?.79:level==2.?.59:.39;
  float veil=.12+.49*satin+.34*cross+.16*(1.-cos(path*.96));
  float trough=silkPeak(along+.23,.21)+.58*silkPeak(across-.18,.18);
  vec3 ground=(opal*(.16+.55*veil)+silk*(.127*satin+.053*cross+.033*weave*satin)
    -art*(.182+.24*trough+.07*veil))*(.83-.24*line)*depth*baseGuard*underprint;
  ground*=1.-.48*max(die.r,die.g);
  bool fresh=level<4.&&uCompare!=7&&uCompare!=9&&uCompare!=10;
  if(fresh){
    // Silk takes its colour from the printed fibres. Preserve paper white,
    // colour saturation and dark values even when both passes coincide.
    float tooth=smoothstep(.009,.12,detail);
    float mid=smoothstep(.06,.39,l);
    float roll=smoothstep(.5,.91,l);
    vec3 thread=mix(art,art*(.77+prism*.65),.71);
    float foldLight=silkPeak(across+.31*fold-.28,.225);
    float fabric=die.g*(1.-die.r);
    float size=.32+.68*mid;
    float cloth=(.31*foldLight+.17*cross+.094*weave*foldLight+.11*tooth*satin);
    ground=(thread*(cloth*.48+.19*satin)+.049*prism*(satin+.41*cross)
      -art*(.043+.106*trough))*baseGuard*depth*size*(.95-.66*die.r);
    ground+=fabric*(thread*(cloth+.13*cross)+silk*(.14*foldLight+.08*satin)
      -art*(.11+.19*trough))*(.8+.28*tooth);
    if(localDie){
      // Gold follows convex bosses; silver has a sharper, oblique return.
      // Glazes follow the local colour without bleaching it into silver.
      float chroma=k==1.?gold:k==2.?max(cool,grey):k==3.?max(red,.51*gold):
        k==4.?max(green,.5*cool):k==5.?max(violet,.38*cool):
        k==6.?grey:1.-smoothstep(.23,.57,l);
      float fit=mix(.105,1.,chroma);
      float coat=die.r*max(fit,.39*tooth)*(.26+.42*mid+.32*tooth);
      // Keep black engraving and the gaps between scales optically deep.
      coat*=.26+.74*smoothstep(.07,.39,l);
      float relief=.53*(l-.45)+.048*bevel;
      float ridge=across+.52*q.x+relief+.08*sin(q.y*9.+bias);
      float edge=along-.62*q.y-.79*relief;
      float breadth=k==1.?.154:k==2.?.109:k==6.?.247:.136;
      float hit=silkPeak(ridge,breadth);
      float hem=silkPeak(edge,breadth*.52);
      float shadow=silkPeak(ridge-.18,breadth*.83);
      float strength=level==1.?.65:level==2.?.99:1.21;
      vec3 dye=art/max(.1,max(art.r,max(art.g,art.b)));
      vec3 bright=k==1.?vec3(1.,.644,.166):k==2.?vec3(.69,.857,1.):
        mix(pigment,dye,.41);
      vec3 rim=k==1.?vec3(1.,.959,.626):k==2.?vec3(.975,1.,1.):
        mix(bright,vec3(1.),k==6.?.51:.32);
      float chase=(k<=2.?.105:.036)*weave*hit;
      float peak=.072+hit*.94+hem*.76+chase;
      vec3 reflected=mix(bright,rim,.18+.53*hem+.23*hit)*peak;
      if(k>2.)reflected=mix(reflected,prism*(.23+.39*bright)*peak,k==6.?.34:.15);
      metal=strength*coat*(reflected+bevel*(.065+.18*hit)
        -art*(.14+.47*shadow)*(1.-.7*roll));
    }else if(level==1.){
      // Unregistered paper receives only a clear varnish along ink strokes.
      float polish=silkPeak(.49*eye.x-.77*eye.y-q.y+.36*l-.17,.21);
      metal=(.37*polish+.095*cross+.017)*(.21+.79*art)*line*(1.-.46*l)*baseGuard;
    }
  }else if(level==1.){
    float polish=silkPeak(.49*eye.x-.77*eye.y-q.y+.22*l-.11,.24);
    metal=(.36*polish+.11*cross+.065)*(.48+.52*art)*line*(1.-.45*l)*baseGuard;
  }else if(level==3.&&uCompare!=7&&uCompare!=9){
    // Burnished relief. Lock reflections to the ink's modelling. Large
    // neutral areas (mist, a scroll or shadows) are not polished silver.
    float mid=smoothstep(.095,.48,l);
    float roll=smoothstep(.36,.8,l);
    float steel=max(cool,grey*(.13+.48*roll+.28*cut));
    // Pearl, violet and black prints need a fine return on ornament
    // even where the local pigment is too dark to carry a wide highlight.
    float fit=k==1.?gold:k==2.?steel:k==3.?max(red,.48*gold):
      k==4.?max(green,.57*cool):k==5.?max(violet,.72*cool):
      k==6.?grey*(.42+.48*roll):(1.-smoothstep(.27,.54,l));
    float edgeFit=max(fit,cut*(.34+.31*grey));
    float relief=baseGuard*mix(.06,1.,edgeFit)*(.19+.45*cut+.36*mid);
    float brushed=mix(1.,.61,roll)*(k==2.?1.-.38*gold:1.);
    // A light return and a darker shoulder follow different facets as the
    // card turns. Retain the local ink hue and the original black point.
    float facet=across+.53*q.x+.48*(l-.46)+.055*bevel;
    float glint=silkPeak(facet,.123);
    float rim=silkPeak(along-.61*q.y-.45*(l-.43)-.05*bevel,.076);
    float returnShade=silkPeak(facet-.168,.11);
    vec3 tint=mix(pigment,art/max(.18,max(art.r,max(art.g,art.b))),.38);
    vec3 spec=mix(tint,vec3(1.),.14+.4*rim+.16*roll);
    float polish=(.04+1.05*glint+.84*rim+.1*weave*glint)*(.35+.65*mid)*brushed;
    metal=relief*(spec*polish+bevel*(.06+.16*glint)
      -art*(.09+.41*returnShade)*(1.-.73*roll));
    ground*=mix(.19,.77,mid)*(1.-.72*relief);
  }else{
    float alloyId=level==4.?uReserve.z:k;
    float fit=alloyId==1.?gold:alloyId==2.?max(cool,grey*.82):
      alloyId==3.?max(red,.6*gold):alloyId==4.?max(green,cool*.53):
      alloyId==5.?max(violet,cool*.61):alloyId==6.?grey:1.-smoothstep(.18,.48,l);
    float coverage=(.16+.64*fit+.2*cut)*baseGuard;
    if(level==4.)coverage=die.r*(.15+.74*fit+.11*cut);
    float strength=level==2.?.55:level==3.?.84:1.22;
    // Chased metal is bright at the crest, deep on the return, with a
    // second narrow reflection sweeping across the first at an angle.
    float ridge=across+q.x*.62+l*.29-.16;
    float hit=silkPeak(ridge,.193);
    float edge=silkPeak(along-.63*q.y-.32*l+.19,.097);
    float dark=silkPeak(ridge-.263,.126);
    float polish=.44+.56*cut;
    vec3 alloy=mix(silkDye(alloyId),vec3(1.),.28*hit+.39*edge);
    if(alloyId==1.)alloy=mix(vec3(1.,.625,.158),vec3(1.,.95,.58),.51*hit+.46*edge);
    if(k==3.&&alloyId==1.)alloy=mix(alloy,vec3(1.,.36,.15),.48*red);
    vec3 spec=alloy*(.165+.91*hit+.65*edge*polish+.11*weave*hit);
    metal=strength*coverage*(spec+bevel*(.089+.13*hit)
      -art*(.22+.35*dark+.17*cross)*(1.-.57*smoothstep(.53,.89,l)));
    if(level==4.&&uReserve.w>0.){
      float tone=uReserve.w;
      float density=tone==1.?gold:tone==3.?red:tone==4.?max(green,cool*.67):
                    tone==5.?max(cool*.57,violet):tone==2.?max(grey,cool):max(grey,.64*l);
      float glaze=silkPeak(.54*eye.x+.63*eye.y-.85*q.y+.41*q.x+.48*fold-.21,.238);
      float flare=silkPeak(.38*eye.y-.76*eye.x+.98*q.x-.24*l+.17,.174);
      vec3 nacre=.51+.49*cos(2.3*pleat-.78*path+vec3(1.,3.1,5.15));
      vec3 pearl=.28+.63*nacre;
      vec3 enamel=silkDye(tone);
      if(tone==6.&&k==2.)enamel=vec3(.58,.82,1.);
      vec3 iridescence=mix(enamel,pearl,tone==6.?.48:tone==8.?.6:.28);
      float deposit=die.g*(1.-.87*die.r)*(.21+.71*density+.08*cut);
      lacquer=deposit*(iridescence*(.15+.55*glaze+.45*flare)+
              pearl*(.07+.11*cut)-art*(.27+.20*satin+.19*cross));
    }
  }
  // The embedded mica stays fixed to the card as it turns. No time input.
  float flecks=silkDust(mm,eye);
  vec3 sparkle=mix(vec3(1.),prism,.44)*(flecks*(.34+.96*depth)*(.22+.78*veil)*(.27+.73*line));
  ground+=sparkle*depth*(fresh?.11+.46*die.g:1.)*(1.-max(die.r,die.g))*(1.-.78*skin);
  if(level==4.)lacquer+=sparkle*die.g*(1.-die.r);
  metal+=sparkle*die.r;
  if(level==4.&&uCompare!=7&&uCompare!=9&&uCompare!=10){
    // Preserve the established T4 chasing. The base flash must leave depth
    // beneath a gold boss, especially on green robes and black horsehair.
    float crest=smoothstep(.08,.44,l);
    ground*=mix(.21,.64,crest)*(1.-.46*max(die.r,die.g));
    metal*=.34+.64*crest;
    lacquer*=.49+.49*crest;
  }
  vec3 change=uCompare==1?ground:uCompare==2?metal:uCompare==3?lacquer:ground+metal+lacquer;
  vec3 shine=max(change,vec3(0.));
  // Fit inside the per-channel headroom. No channel can overshoot white.
  vec3 room=max(vec3(.001),1.-art);
  // Trim only reflected light. Only the edition 20 proof (pass 7) predates this trim.
  float reflection=uCompare==7?1.:.92;
  color=art+guard*(min(change,vec3(0.))*min(vec3(1.),2.25*art)
      +reflection*room*(shine/(shine+.86*room+.025)));
  float pkZone=guard;
  vec3 pkTint=silk;
`;var Qa=`
  uniform vec4 uInk;   // wash, density, ink number, dual
  uniform vec4 uPage;  // landscape, opened, epic, song
  uniform vec2 uLeaf;  // brush angle, spot foil separation
  uniform vec3 uKeepA,uKeepB;
  float inkPeak(float t,float w){return exp2(-foilSq(t/w));}
  float inkReserve(vec2 mm,vec3 head){
    vec2 d=(mm-head.xy)*vec2(1.,1.15);
    return head.z>0.?1.-smoothstep(head.z*.46,head.z*1.08,length(d)):0.;
  }
  // Fixed mica in the paper. Individual deposits respond to different
  // normals. Fade below the subpixel limit instead of flashing on zoom.
  float inkMica(vec2 q,float phase,float size){
    vec2 field=q*size+uCardSeed*19.;
    vec2 key=floor(field);
    vec2 rnd=flakeHash22(key);
    float footprint=max(fwidth(field.x),fwidth(field.y));
    float w=max(.036,footprint*.61);
    float radius=length(fract(field)-.5+(rnd-.5)*.56);
    float point=1.-smoothstep(.077-w,.077+w,radius);
    float activeGrain=inkPeak(phase-.62*(rnd.x-.5)-.81*(rnd.y-.5),.145);
    return point*smoothstep(.32,.84,rnd.x)*activeGrain*(1.-smoothstep(.21,.56,footprint));
  }
`,Jt=`
  vec2 p=vec2(artUv.x,1.-artUv.y);
  vec2 mm=(p-.5)*vec2(safeAspect,1.);
  vec2 tilt=clamp(liveTilt*vec2(3.12,2.85),-1.32,1.32);
  float kind=uInk.x,amount=uInk.y;
  bool opened=uPage.y>.5;
  bool wide=uPage.x>.5;
  bool epic=uPage.z>.5;
  float hue=uInk.z;
  float theta=uLeaf.x+.073*hue+(uCardSeed-.5)*.29;
  vec2 axis=vec2(cos(theta),sin(theta)),tangent=vec2(-axis.y,axis.x);
  vec2 q=vec2(dot(mm,axis),dot(mm,tangent));
  vec2 eye=vec2(dot(tilt,axis),dot(tilt,tangent));
  vec2 slope=vec2(dFdx(artLuma),dFdy(artLuma));
  float density=length(slope);
  float fine=1.-smoothstep(.053,.285,density);
  float paper=smoothstep(.028,.22,artLuma)*(1.-.90*smoothstep(.765,.992,artLuma));
  float reserve=max(inkReserve(p,uKeepA),inkReserve(p,uKeepB));
  float peach=smoothstep(.075,.28,art.r-art.b)*(1.-smoothstep(.22,.40,art.r-art.g))*smoothstep(.33,.66,art.g);
  vec2 halfPage=wide?vec2(1.-p.y,p.x):p;
  float down=halfPage.y;
  // Wide cards print their rules along the right edge in the stored scan.
  // Each zone feathers into the next. The wash continues behind knockout type.
  float paperLine=wide?.684:.64;
  float panel=1.-smoothstep(paperLine-.15,paperLine+.08,down);
  float rule=smoothstep(wide?.516:.55,wide?.82:.84,down);
  float coverage=opened?1.-rule*(.21+.65*(1.-fine)):
    mix(.075,1.,panel)+.19*inkPeak(down-(wide?.55:.548),.07);
  if(epic)coverage=mix(coverage,1.-.77*rule,.33);
  float border=smoothstep(.014,opened||epic?.032:.048,physEdge);
  float crest=1.-smoothstep(.048,.10,length((p-vec2(.1,.077))*vec2(.716,1.)));
  float bottom=1.-smoothstep(.893,.98,down);
  float dry=coverage*border*bottom*(1.-.84*crest);
  float contours=1.-smoothstep(.06,.29,density);
  float lowerInk=1.-.82*rule*(1.-contours);
  dry*=lowerInk;
  float guard=dry*paper*(.52+.48*fine)*(1.-.87*reserve);
  guard*=1.-peach*(opened?.32:.43)*(1.-.87*reserve);
  vec3 first=sqrt(max(uFoilTint,vec3(0.)));
  vec3 second=sqrt(max(uSecondaryTint,vec3(0.)));
  // Double inks use the printed hues to decide which of two independent
  // glazes is visible. There is no diagonal or rectangular split in the art.
  vec3 rgb=art-vec3((art.r+art.g+art.b)/3.);
  vec3 diff=second-first;
  float split=uInk.w*smoothstep(-.057,.067,dot(rgb,diff)/max(.16,length(diff)));
  vec3 pigment=mix(first,second,split);
  vec3 silver=vec3(.77,.923,1.);
  vec3 warm=vec3(1.,.82,.49);
  vec3 pearl=mix(vec3(1.,.852,.915),silver,.5+.5*sin(5.6*q.x-3.9*eye.y));
  float gold=smoothstep(.065,.37,art.r-art.b)*smoothstep(.015,.22,art.g-art.b)*smoothstep(.26,.66,art.g);
  float cool=smoothstep(.035,.29,art.b-art.r)*smoothstep(.25,.68,art.b);
  float raised=clamp(dot(slope,(tilt+vec2(.16,-.24))*inversesqrt(.23+dot(tilt,tilt)))*2.4,-.43,.43)*(.30+.7*fine);
  float shade=0.;
  if(kind>2.5){
    // One coarser sample of the same scan provides brush-sized topography.
    // The high resolution art is never replaced by that mip.
    float lod=clamp(log2(float(textureSize(uArtMap,0).y)*.0125),1.,5.);
    vec3 ground=textureLod(uArtMap,artUv,lod).rgb;
    float mass=dot(ground,vec3(.28,.61,.11));
    shade=clamp(artLuma-sqrt(max(.0,mass)),-.17,.17)*(.48+.52*fine);
  }
  float flow=.083*sin(q.y*8.+.55*sin(q.x*11.)+uCardSeed*3.)+.55*shade;
  float run=eye.x*.72+q.x*1.34+flow;
  float crossLight=eye.y*.67+q.y*1.19-.58*flow;
  float a=inkPeak(run-.17,.30),b=inkPeak(crossLight+.25,.238);
  float soft=mix(a,b,split);
  float edge=inkPeak(run+.044,.074);
  float hollow=inkPeak(run+.23,.27);
  float kiss=inkPeak(crossLight-.095,.126);
  float brush=(q.y+.025*sin(q.x*12.)+.042*shade)*133.;
  float rib=cos(brush*6.283185)*(1.-smoothstep(.23,.51,fwidth(brush)));
  float veins=.51*raised+.46*shade;
  vec3 pigmentLight=mix(pearl,pigment,.34+.16*artSat);
  vec3 crystal=mix(silver,vec3(1.,.98,.91),gold);
  float turn=eye.x*.59-eye.y*.48;
  float mica=inkMica(mm,turn,kind==13.?37.:53.);
  vec3 base=vec3(0.),detail=vec3(0.),leaf=vec3(0.);
  if(kind<=3.){
    // Ordinary stock, screen-printed satin and the stronger silk pass.
    float sheen=inkPeak(run-.06,.39);
    base=pigmentLight*(.032+.245*mix(sheen,b,split))-art*(.055+.15*hollow);
    detail=crystal*(.32*raised+.076*kiss+.03*rib*soft);
    if(kind==1.){
      base=(pigmentLight-art*.65)*(.014+.149*mix(sheen,b,split))-art*.037*hollow;
      detail=(.15*raised+.072*kiss)*mix(art,pearl,.69);
    }else if(kind==2.){
      detail+=.57*mica*crystal;
    }else{
      base+=.072*edge*pearl;
      detail+=silver*(.07*rib*(.4+.6*b)+.094*kiss+.31*shade);
    }
  }else if(kind==4.||kind==5.){
    vec3 glint=kind==5.?mix(crystal,pigment,.26):pigmentLight;
    base=glint*(.044+.27*soft+.081*edge+.069*b)-art*(.089+.18*hollow);
    detail=crystal*(.72*veins+.14*kiss+.04*rib*soft);
    if(kind==5.)base+=.14*(prismSpectrum(.53*run+.17*crossLight+.37)-.39)*(.68+.32*soft);
  }else if(kind==9.){
    // Sepia pencil drawings keep a dry paper white. Metallic ink collects
    // in the printed strokes, including those crossing the lower panel.
    float line=smoothstep(.014,.12,-shade)+.22*(1.-fine);
    vec3 bronze=vec3(1.,.665,.34);
    base=(pearl*(.096*b+.06*rib*soft-.39*veins)-art*.105*hollow);
    detail=(bronze*(.59*soft+.22*edge)+vec3(.94,.77,.55)*kiss*.47-art*(.09+.28*hollow))*
      (.085+.73*line+.23*smoothstep(.24,.79,1.-artLuma));
    guard=dry*paper*(.53+.47*fine)*(1.-.5*rule);
  }else if(kind==7.){
    // Black lacquer. An illustration's own bright lines pick up the second ink.
    float inkLine=smoothstep(.023,.19,shade);
    base=art*(.41*soft-.21*hollow)+pigmentLight*(.116*edge+.118*b-.048);
    detail=(crystal*.53+pigment*.47)*((.11+.39*kiss+.26*edge)*inkLine+.49*veins+.56*mica);
  }else if(kind==10.||kind==12.){
    float gilt=gold*(1.-.69*peach);
    float gleam=inkPeak(run+.065,.102)+.65*b;
    vec3 metal=warm*(.52*gleam+.17*soft)-art*(.12+.29*hollow);
    vec3 enamel=pigmentLight*(.036+.28*soft+.079*edge)-art*(.07+.16*hollow);
    vec3 goldInk=metal*(.14+.84*gilt)+warm*.33*veins;
    if(kind==10.){
      base=enamel*(1.-.46*gilt);
      detail=goldInk;
    }else{
      base=goldInk;
      detail=enamel*.69+crystal*.68*veins;
    }
  }else if(kind==13.){
    float ice=inkPeak(run+.71*crossLight-.08,.16);
    base=crystal*(.027+.291*soft+.21*ice)-art*(.128+.205*hollow);
    detail=pearl*(.79*veins+.84*mica+.053*rib*kiss);
  }else if(kind==8.||kind==14.){
    vec3 film=prismSpectrum(.51*run+.27*crossLight+.46*art.b+.19*art.g+uCardSeed);
    float pigmentMask=.37+.63*smoothstep(.03,.42,artSat);
    base=(film-.40)*(.149+.141*soft)*pigmentMask+crystal*(.148*soft+.098*b)-art*(.064+.139*hollow);
    detail=kind==8.?pearl*(-.70*veins+.063*kiss+.038*rib*soft):
      (art*.28+pearl*.72)*(.67*veins+.194*kiss+.072*edge);
  }else{
    float ripple=inkPeak(run+.103*sin(14.*q.y+q.x*8.)+.06,.16);
    vec3 silk=mix(pearl,pigmentLight,.44);
    base=silk*(.043+.25*soft+.084*b)-art*(.071+.152*hollow);
    if(kind==11.)base+=.166*(prismSpectrum(.4*run+.19*crossLight+art.r*.3)-.46)+silk*.115*ripple;
    detail=crystal*(.70*mica+.53*veins+.118*kiss);
  }
  if(uPage.w>.5){
    float groove=length(mm-vec2(-.12,.19))*91.;
    float amplitude=1.-smoothstep(.23,.5,fwidth(groove));
    detail+=pearl*.061*amplitude*cos(6.283185*groove)*b;
  }
  if(uLeaf.y>.5){
    // Third foil occupies existing pigment and fine brush edges only.
    float silverInk=max(cool,.68*smoothstep(.61,.91,artLuma));
    float copper=smoothstep(.09,.40,art.r-art.g)*smoothstep(.28,.65,art.r);
    float mask=uLeaf.y==2.?silverInk:uLeaf.y==3.?copper:gold;
    vec3 tint=uLeaf.y==2.?silver:uLeaf.y==3.?vec3(1.,.61,.42):warm;
    float polish=inkPeak(.44*eye.x-.6*eye.y+.95*q.y+shade+.09,.134);
    leaf=mask*(tint*(.41*polish+.18*edge+.117*kiss)-art*(.08+.15*b)+tint*.55*veins);
    base*=1.-.29*mask;
  }
  vec3 delta=(uCompare==1?base:uCompare==2?detail:uCompare==3?leaf:base+detail+leaf)*amount*guard;
  // Bound coverage by the local ink instead of whitening dark colours or
  // sharpening the print. Reduce only the part that would bleach saturation.
  float saturationGuard=1.-.43*smoothstep(.31,.81,artSat);
  vec3 positive=max(delta,vec3(0.))*mix(vec3(1.),.52+.72*art,vec3(.58));
  color=art+min(delta,vec3(0.))*min(vec3(1.),art*1.65)
    +positive*min(vec3(1.),(1.-art)*1.57)*saturationGuard;
  float pkZone=guard;
  vec3 pkTint=pigmentLight;
`;var Oa=`
#ifdef DIGITAL_PRINT
float dPeak(float x,float width){return exp2(-foilSq(x/width));}
vec3 dCoat(vec3 b,vec3 light){return b+(1.-b)*light;}
vec3 dGold(vec3 b,vec2 v,float tint){
  vec2 r=vec2(v.x+.32*v.y,v.y-.47*v.x);
  float bar=dPeak(r.x-.11,.26);
  float edge=dPeak(r.x-.01,.057);
  float bounce=dPeak(r.y+.29,.18);
  float dark=dPeak(r.x+.31,.29)+.58*dPeak(r.y-.34,.26);
  vec3 base=b*(vec3(.93,.89,.82)-dark*vec3(.17,.24,.22));
  vec3 light=mix(vec3(1.,.83,.54),vec3(1.,.96,.78),tint)*(.53*bar+.43*bounce)+vec3(1.,.94,.8)*.73*edge;
  return dCoat(base,(1.-exp2(-2.18*light))*vec3(.98,.95,.83));
}
float dInk(vec3 b){
  return smoothstep(.10,.32,b.r-b.b)*smoothstep(.045,.19,b.g-b.b)*smoothstep(.25,.59,b.g);
}
float dStroke(vec2 p,vec2 a,vec2 b,float r){
  vec2 dir=b-a,d=p-a;
  return 1.-smoothstep(r*.65,r,length(d-dir*clamp(dot(d,dir)/dot(dir,dir),0.,1.)));
}
float dSignature(vec2 p,vec3 b){
  float ink=dStroke(p,vec2(111,280),vec2(307,250),16.);
  ink=max(ink,dStroke(p,vec2(128,324),vec2(252,290),19.));
  ink=max(ink,dStroke(p,vec2(226,327),vec2(324,324),13.));
  ink=max(ink,dStroke(p,vec2(77,347),vec2(376,302),6.));
  ink=max(ink,dStroke(p,vec2(100,337),vec2(151,294),8.));
  ink=max(ink,dStroke(p,vec2(170,334),vec2(212,285),10.));
  ink=max(ink,dStroke(p,vec2(264,310),vec2(299,266),8.));
  return ink*dInk(b)*smoothstep(.42,.77,b.r);
}
// The approved full resolution BT9-016 P2 die has signed tangent channels,
// not the two packed low-frequency slopes used on the other sheets.
vec3 dArmor(vec3 b,vec3 reg,vec2 uv,vec2 tilt){
  vec2 t=uv*vec2(430.,600.);
  vec2 p=uv-.5;
  vec2 n=(reg.rg*255.-128.)/127.;
  vec2 eye=tilt*vec2(.96,1.);
  bool blade=t.y>=335.&&(t.x>=81.||t.y>=353.)&&(t.x<266.||t.y>=388.);
  vec3 c=b;
  if(blade||reg.b>.003){
    float y=dot(b,vec3(.252,.661,.087));
    float ink=smoothstep(.024,.23,y);
    float reserve=mix(.16+.84*smoothstep(.022,.35,y),1.,.42);
    vec3 broad=textureLod(uBookPlate,uv,2.2).rgb;
    float slope=length(n-(broad.rg*255.-128.)/127.);
    float rim=smoothstep(.054,.28,slope+.40*(1.-broad.b));
    if(uCompare!=2&&uCompare!=3){
      vec2 plane=(textureLod(uBookPlate,uv,2.1).rg*255.-128.)/127.;
      vec2 axis=blade?vec2(.17,-.24)+n*.32:mix(plane,n,.22);
      vec2 v=eye+p*vec2(.716,1.)*.66+axis*1.58;
      float sky=v.y-.34*v.x+.12;
      float soft=dPeak(sky+.33,.34)*smoothstep(-1.58,-.4,v.x);
      float gate=dPeak(v.x+.27*v.y-.36,.21)*smoothstep(-.97,.05,v.y);
      float shade=dPeak(sky-.115,.21)+.47*dPeak(v.x+.66,.28);
      float line=dPeak(sky+.024,.072)+.6*dPeak(v.x+.27*v.y-.125,.062);
      vec3 env=soft*vec3(.68,.83,1.)*.73+gate*vec3(1.,.94,.80)*.98+line*.6;
      vec3 base=b*(.90-.29*shade+.086*soft);
      vec3 metal=mix(vec3(.85,.91,1.),vec3(1.,.73,.32),smoothstep(.025,.26,b.r-b.b));
      vec3 worn=mix(base+(.84-base*.74)*metal*env+.037*metal,b,.12+.11*smoothstep(.64,.94,y));
      c+=(clamp(worn,0.,1.)-b)*reserve*reg.b*(.48+.5*ink)*(blade?.66:.86-.61*rim);
    }
    if(uCompare!=1&&uCompare!=3){
      vec2 light=eye*1.85+vec2(-.53,-.43);
      float side=dot(n,light)*inversesqrt(.61+dot(light,light));
      float lit=smoothstep(-.04,.38,side), shade=smoothstep(.025,.47,-side);
      vec2 h=n-(eye*.63+vec2(-.20,-.15));
      float glint=exp2(-dot(h,h)*34.);
      vec3 raised=dCoat(b*(1.-.50*shade),(.57*lit+.54*glint)*vec3(1.,.9724,.908));
      raised+=(.16*glint+.084*lit)*smoothstep(.04,.46,length(n));
      float a=blade?smoothstep(.035,.52,length(n)):reg.b;
      c+=(clamp(raised,0.,1.)-b)*a*reserve*(.58+.42*ink)*(blade?.72:.14+.61*rim);
    }
  }
  if(uCompare>=3&&uv.y>.37&&uv.y<.61&&uv.x>.12&&uv.x<.93){
    vec2 v=vec2(.71*tilt.x-.46*tilt.y,.45*tilt.x+.82*tilt.y)+p*vec2(1.73,1.22);
    c=mix(c,dGold(b,v,.88),dSignature(t,b));
  }
  return c;
}
#endif
`,Ka=`
  vec4 plate=texture2D(uBookPlate,p);
  float kind=uDigi.x;
  vec2 turn=clamp(liveTilt*vec2(3.12,2.85),-1.32,1.32);
  if(kind==14.){
    digiZone=plate.b;
    color=dArmor(art,plate.rgb,p,turn);
  }else{
    vec2 n=plate.rg*2.-1.;
    vec2 mm=(p-.5)*vec2(.716,1.);
    vec2 eye=turn*vec2(.96,1.);
    vec2 ray=vec2(cos(uWindow.z),sin(uWindow.z));
    vec2 ortho=vec2(-ray.y,ray.x);
    vec2 slope=vec2(dFdx(artLuma),dFdy(artLuma));
    float density=length(slope);
    float fine=1.-smoothstep(.055,.32,density);
    float readInk=smoothstep(.02,.19,artLuma)*(1.-.84*smoothstep(.8,.99,artLuma));
    float clear=smoothstep(.07,.19,distance(p*vec2(.716,1.),vec2(.079,.08)));
    clear*=1.-smoothstep(.59,.83,p.x)*(1.-smoothstep(.07,.157,p.y));
    float under=smoothstep(.35,.86,p.y);
    float safe=clear*readInk*(.42+.58*fine)*(1.-under*(.26+.7*(1.-fine)));
    // The plate's coverage falls off near the rules. Recover only the
    // illustrated substrate that actually continues behind those letters.
    float coat=safe*mix(.38+.62*plate.b,.64+.36*plate.b,under);
    vec2 light=eye+mm*1.03+n*.48;
    float run=dot(light,ray),crossing=dot(light,ortho);
    float side=dot(n,eye+vec2(.28,-.31))*inversesqrt(.46+dot(eye,eye));
    float crest=clamp(dot(slope,eye+vec2(.25,-.22))*5.5,-.47,.47);
    float bevel=.22*side+.47*crest;
    float relief=.16+.84*smoothstep(.18,.88,plate.a);
    float gleam=dPeak(run-.16,.24);
    float polish=dPeak(crossing+.22,.19);
    float dark=dPeak(run+.18,.24);
    float fillet=dPeak(run-.026,.047);
    vec3 cool=vec3(.69,.87,1.);
    vec3 warm=vec3(1.,.79,.42);
    vec3 alloy=mix(cool,warm,smoothstep(.04,.38,art.r-art.b));
    vec3 shimmer=mix(cool,vec3(1.,.78,.91),.5+.5*sin(5.4*crossing+mm.x*4.));
    float yellow=dInk(art);
    float skin=smoothstep(.018,.14,art.r-art.b)*(1.-smoothstep(.15,.33,art.r-art.g))*smoothstep(.27,.65,art.g);
    float striae=dot(mm,ortho)*126.+n.x*.79;
    float brush=sin(6.283185*striae)*(1.-smoothstep(.18,.49,fwidth(striae)));
    vec3 basePass=vec3(0.),edge=vec3(0.);
    float strength=uDigi.y;
    if(kind<=2.){
      // Hard steel reverses from bright to dark as each plane turns.
      float panel=run+.18*dot(n,ray);
      float sky=dPeak(panel-.21,.29)+.54*dPeak(crossing+.31,.26);
      float shadow=dPeak(panel+.13,.20);
      float stripe=dPeak(panel-.03,.053);
      vec3 lightInk=alloy*(.058+.30*sky+.29*stripe)+cool*.063*polish;
      basePass=(lightInk-art*(.11+.35*shadow))*(.42+.63*relief);
      if(kind==1.){
        vec2 h=n-eye*.71-vec2(-.17,-.18);
        float lip=exp2(-dot(h,h)*26.);
        edge=alloy*(bevel*.76+lip*.24*relief+brush*.036*gleam);
      }else{
        float notch=dot(mm,ray)*84.+.74*n.y;
        float cut=cos(notch*6.283185)*(1.-smoothstep(.18,.49,fwidth(notch)));
        basePass=basePass*.78+brush*(.044+.068*gleam)*cool;
        edge=alloy*(cut*(.024+.10*polish)-bevel*.82+.182*dPeak(crossing-.06,.073)*relief);
      }
    }else if(kind==3.||kind==4.||kind==13.){
      // On dark outline prints only the printed gold catches the light.
      // No glow in the reserved blacks, overprinted whites or type gaps.
      float foil=yellow;
      if(kind==13.){
        vec2 q=p*vec2(360.,502.);
        if(uDigi.z>.5){
          float ring=abs(length((q-vec2(241.,203.))/vec2(85.,23.))-1.);
          float pen=1.-smoothstep(.33,.65,ring);
          pen=max(pen,dStroke(q,vec2(210,167),vec2(208,275),10.));
          pen=max(pen,dStroke(q,vec2(174,334),vec2(291,119),13.));
          pen=max(pen,dStroke(q,vec2(215,310),vec2(284,253),21.));
          pen=max(pen,dStroke(q,vec2(231,243),vec2(267,303),15.));
          foil*=pen;
        }else{
          float pen=dStroke(q,vec2(52,199),vec2(188,175),26.);
          pen=max(pen,dStroke(q,vec2(129,191),vec2(227,216),12.));
          pen=max(pen,dStroke(q,vec2(59,220),vec2(90,168),19.));
          foil*=pen;
        }
      }
      vec3 gilt=dGold(art,eye+mm*1.37+.37*n,.57)-art;
      float thin=kind==13.?1.:.87;
      float metal=clear*foil*(1.-under*(.1+.84*(1.-fine)));
      basePass=kind==4.?gilt*metal:coat*(1.-foil*.8)*
        (alloy*(.055+.24*gleam+.19*bevel+.13*fillet)-art*(.105+.21*dark))*(.5+.5*relief);
      edge=kind==4.?safe*(1.-foil)*(shimmer*(.07*polish+.09*fillet)-art*.06):
        gilt*metal*thin;
      coat=1.;
    }else if(kind==5.||kind==6.||kind==12.){
      // Colour follows the ink colours on the dual-ink and line art plates.
      float pigment=smoothstep(.035,.33,artSat);
      float pearl=.5+.5*cos(5.*run-3.*crossing+mm.x*5.);
      float fold=dPeak(dot(mm,ray)+.51*eye.y-.22*eye.x-.11,.24);
      if(kind==5.){
        float selectInk=smoothstep(-.17,.15,art.r-art.b);
        float peak=mix(polish,gleam,selectInk);
        basePass=(mix(cool,warm,selectInk)*(.083+.43*peak)-art*(.15+.19*(1.-peak)))*(.24+.85*pigment);
        edge=(shimmer*bevel*.67+yellow*(dGold(art,light,.89)-art)*.52);
      }else if(kind==6.){
        basePass=(art*.41+warm*.67)*(.42*fold+.18*polish+.095*fillet)-art*(.13+.28*dark);
        edge=vec3(1.,.82,.59)*(.88*bevel+.13*plate.a*polish+.049*brush);
      }else{
        vec3 spectral=.5+.5*cos(6.283185*(vec3(.04,.69,.39)+.48*run+.35*crossing+.23*art.b));
        basePass=(spectral-.44)*(.146+.222*pearl)+.123*fold-art*.049;
        edge=shimmer*(-.63*bevel+.077*plate.a*polish+.032*brush);
      }
      coat=safe*(.8+.2*plate.b);
    }else if(kind==7.||kind==8.||kind==15.){
      float portrait=kind==8.?1.:.25;
      if(kind==8.)coat=mix(coat,safe,.27);
      coat*=1.-.84*portrait*skin;
      float bloom=dPeak(run-.10,.37)+.39*dPeak(crossing+.28,.32);
      basePass=shimmer*(.062+.269*bloom)-art*(.069+.17*dark);
      if(kind==7.){
        basePass+=(shimmer-vec3(.78))*(.19+.21*polish);
        edge=bevel*.68+.122*relief*dPeak(side-.18,.09)*cool;
      }else{
        edge=shimmer*((.02+.057*polish)*brush+.66*bevel+.154*fillet*relief);
        if(kind==15.)basePass*=.65;
      }
    }else if(kind==9.||kind==10.){
      float split=smoothstep(-.32,.31,crossing+.63*(art.b-art.r));
      vec3 duo=mix(sqrt(max(cyberTint,vec3(.0))),mix(cool,warm,split),.36);
      if(kind==10.){
        vec3 shift=mix(duo,prismSpectrum(.33*run+.11*crossing+.67),split);
        basePass=shift*(.103+.32*gleam+.17*polish)-art*(.12+.19*dark);
        edge=cool*(bevel*.73+.16*fillet*relief-.035*brush);
      }else{
        basePass=art*(.22*polish-.25*dark)+shimmer*(.14*gleam+.11*fillet);
        edge=(.68*bevel+.28*dPeak(side-.24,.077)*relief)*mix(duo,vec3(1.),.65);
      }
    }else if(kind==11.||kind==17.){
      vec2 grid=p*(kind==11.?vec2(40.,56.):vec2(30.,42.))+uCardSeed;
      vec2 d=abs(fract(grid)-.5);
      float width=max(.032,.58*fwidth(grid.x));
      vec2 h=flakeHash22(floor(grid));
      float fire=dPeak(.62*eye.x-.49*eye.y+h.x-.48,.17);
      float dotMask=1.-smoothstep(.072-width,.072+width,length(d));
      float cell=1.-smoothstep(.35-width,.35+width,max(d.x,d.y));
      float pulse=step(.34,h.y)*fire*(1.-smoothstep(.19,.48,width));
      float star=(1.-smoothstep(.014-width,.014+width,min(d.x,d.y)))*(1.-smoothstep(.04,.22,max(d.x,d.y)));
      vec3 fleck=mix(shimmer,prismSpectrum(h.x*.51+.26*eye.y+uCardSeed),.32);
      if(kind==11.){
        basePass=cell*pulse*fleck*.44+.157*cool*gleam-art*.095*dark;
        edge=cool*(bevel*.73+.14*polish*relief);
      }else{
        basePass=shimmer*(.043+.24*gleam)-art*(.084+.14*dark);
        edge=(dotMask+.67*star)*pulse*fleck*1.14+.065*polish*relief;
      }
    }else{
      #ifdef FACET_DIE
        vec3 d=vBary/max(fwidth(vBary),vec3(.000001));
        float border=min(d.x,min(d.y,d.z));
        float incidence=dot(mm,ray)-dot(eye,vec2(.42,.28))+.08;
        float phase=incidence*1.36+mm.y*.27+uCardSeed*.42;
        vec4 reflected=facetLight(vFacet,incidence,phase,gleam,cyberTint,uWindow.x);
        if(border<1.18){
          vec3 across=d.x<=min(d.y,d.z)?vNear0:(d.y<=d.z?vNear1:vNear2);
          vec4 nextLight=facetLight(across,incidence,phase,gleam,cyberTint,uWindow.x);
          reflected=mix(nextLight,reflected,smoothstep(-1.18,1.18,border));
        }
        basePass=reflected.rgb*.76-art*reflected.a*.66;
      #else
        basePass=shimmer*.21*gleam;
      #endif
      edge=cool*(bevel*.63+brush*.047+.08*polish);
    }
    digiZone=(kind==3.||kind==4.||kind==13.)?
      clear*max(yellow,readInk*.44)*(1.-.73*under*(1.-fine)):coat;
    vec3 delta=(uCompare==1?basePass:uCompare==2?edge:basePass+edge)*coat*strength;
    color=art+min(delta,vec3(0.))*min(vec3(1.),art*2.1)
      +max(delta,vec3(0.))*min(vec3(1.),(1.-art)*1.66);
  }
`;var ja=`
    if(uAccent>0. && uCompare>0){
      vec2 eye=clamp(liveTilt*vec2(3.12,2.85),-1.26,1.26);
      vec2 q=artUv-.5;
      float tilt=eye.x-.56*eye.y;
      float pitch=dot(q,vec2(.65,.81))+.52*tilt-.11;
      float glaze=exp(-foilSq(pitch*4.9));
      float warm=exp(-foilSq((q.x-.44*q.y-.66*eye.x+.09)*3.5));
      vec2 slope=clamp(vec2(dFdx(artLuma),dFdy(artLuma)),vec2(-.23),vec2(.23));
      float relief=dot(slope,vec2(.5,-.74)+eye*.84);
      float body=smoothstep(.025,.24,artLuma)*(1.-.74*smoothstep(.72,.98,artLuma));
      float safe=body*(1.-.64*smoothstep(.06,.27,length(slope)));
      vec2 speck=flakeHash22(floor(artUv*vec2(260.,359.))+uCardSeed);
      vec3 silver=vec3(.91,.965,1.);
      vec3 metal=vec3(1.,.77,.37);
      vec3 pigment=sqrt(mix(uFoilTint,uSecondaryTint,smoothstep(-.36,.36,q.x)));
      vec3 native=color-art;
      vec3 extra;
      if(uAccent==1.){
        extra=silver*safe*(.015+.093*glaze+.034*coatGlint);
      }else if(uAccent==2.){
        extra=silver*body*(.34*relief+glaze*(.037+.29*relief+.058*(speck.x-.5)));
      }else if(uAccent==3.){
        extra=mix(silver,pigment,.36)*safe*(.016+.125*glaze)*(.93+.34*(speck.y-.45));
      }else if(uAccent==4.){
        float lip=1.-smoothstep(.004,.014,abs(physEdge-.024));
        extra=silver*(.16*isBorder+.48*lip)*(.10+.78*glaze+.39*coatGlint);
      }else if(uAccent==7.){
        float weave=sin(artUv.y*1300.)*(1.-smoothstep(1.2,3.,fwidth(artUv.y)*1300.));
        native=mix(pigment,vec3(1.,.92,.78),.58)*safe*(.025+warm*(.13+.027*weave));
        float gild=smoothstep(.01,.27,art.r-art.b)*smoothstep(.23,.59,art.g);
        extra=metal*body*(gild*(.03+.18*glaze)+relief*(.24+.56*gild));
      }else{
        if(uAccent==6.)native=mix(pigment,silver,.22)*safe*(.043+.198*warm)*(.57+artSat);
        float fleck=smoothstep(.91,1.,speck.y)*exp(-foilSq((speck.x-.5-.54*tilt)*6.));
        extra=mix(silver,pigment,.4)*safe*(glaze*.079+fleck*.39);
      }
      extra*=1.-art*.69;
      // Preserve chroma in the shoulder where the two materials meet.
      float existing=max(max(native.x,native.y),native.z);
      color=art+(uCompare==2?extra:uCompare==1?native:native+extra*(1.-.69*smoothstep(.05,.35,existing)));
    }
`;var Za=`
      float turn=clamp(dot(uTilt,vec2(2.74,1.42)),-1.18,1.18);
      float thickness=printMask.b;
      float phase=printMask.g/max(.005,thickness);
      float cut=phase*1.6-.80-turn;
      float soft=exp(-foilSq(cut*3.5));
      float bevel=exp(-foilSq((cut+.055)*14.));
      float second=exp(-foilSq((cut-.39)*8.));
      float contact=thickness*(.48+.52*secret);
      float preserve=smoothstep(.16,.57,artLuma)*(1.-.58*quiet);
      // Terminate transparent accents at the printed pigment boundary.
      // The paper's engraved red channel stays visible in negative space.
      float stock=mix(bookField,bookField*smoothstep(.25,.41,art.r-art.g),star);
      float strength=contact*preserve*(1.-stock);
      // Translucent red enamel has little green luminance. Keep its colour and original ink.
      if(uFinishStyle==7. && y>410. && y<503.)
        strength=max(strength,contact*.68*smoothstep(.26,.57,art.r-art.g));
      vec3 oldGold=vec3(1.,.795,.412);
      vec3 nacre=mix(vec3(.71,.84,1.),vec3(1.,.76,.87),smoothstep(-.15,.28,cut));
      vec3 reflection=mix(oldGold,nacre,star);
      vec3 tintShadow=mix(vec3(.66,.49,.39),vec3(.70,.44,.67),star);
      if(uFinishStyle==1.||uFinishStyle==2.){
        reflection=nacre;
        tintShadow=vec3(.50,.46,.69);
      }
      vec3 shade=art*tintShadow;
      vec3 base=mix(shade,art,.62+.34*soft);
      base+=reflection*(.16*soft+.29*bevel+.084*second)+(.042*soft+.029)*gr;
      color=mix(color,base,strength);

      if(uFinishStyle==7. && y>407. && y<504. && contact>.005) {
        // Convex lacquer on the original heart. The hands mask the lower facets.
        vec2 heart=(xy-vec2(239.,451.))/vec2(58.,52.);
        float red=smoothstep(.27,.56,art.r-max(art.g,art.b));
        vec2 crown=vec2((abs(heart.x)-.49)*1.83,heart.y+.32);
        vec2 arc=crown-vec2(.34*turn*sign(heart.x),-.16+.44*uTilt.y);
        float hot=exp(-dot(arc,arc*vec2(12.,34.)));
        float lip=exp(-foilSq((heart.y-.52+.24*turn+.11*heart.x)*5.));
        vec3 lacquer=art*vec3(.99,.80,.81)*(.84+.14*soft);
        lacquer+=vec3(.14,.044,.016)*lip+vec3(.19,.075,.039)*soft;
        lacquer+=vec3(.46,.40,.36)*hot+vec3(.114,.08,.056)*bevel;
        color=mix(color,lacquer,contact*red);
      }
      if(uFinishStyle==4. && thickness>.01 && y<562.){
        // A silvered lens inset behind the hair. Reflection has a dark side,
        // a broad diffused window and a thin return along the bevel.
        bool inset=y<310. && star<.5 && xy.x>211. && xy.x<262. && y>247.;
        vec2 centre=inset?vec2(237.,274.):mix(vec2(230.,494.),vec2(236.,495.),star);
        vec2 disk=(xy-centre)/(inset?vec2(22.,23.):mix(vec2(65.,64.),vec2(60.,59.),star));
        float r2=dot(disk,disk);
        if(r2<1.21){
          float radius=sqrt(r2);
          float bevelWeight=smoothstep(.87,1.,radius);
          float slide=dot(disk,vec2(.66,.75))+turn*1.24-.13*r2;
          float sash=smoothstep(-.52,-.105,slide)*(1.-smoothstep(.03,.49,slide));
          float edge=exp(-foilSq((slide+.235)*18.));
          float rimLight=exp(-foilSq((dot(disk,vec2(.75,-.57))-.86*turn)*3.));
          float age=(.04+.22*bevelWeight)*gr;
          vec3 cool=mix(vec3(.24,.258,.32),vec3(.32,.245,.344),star);
          vec3 silver=mix(cool,vec3(.83,.808,.75)+star*vec3(.03,.008,.084),
                          .16+.36*smoothstep(-1.,.58,slide)+.16*(1.-r2));
          silver+=vec3(.35,.37,.405)*sash+.068*edge+age;
          silver+=vec3(.073,.041,.006)*(1.-star);
          silver+=.029*gr+.047*exp(-foilSq((slide+.53)*39.));
          silver+=vec3(.17,.15,.117)*exp(-foilSq((slide-.82)*4.8));
          silver*=1.-.32*bevelWeight;
          silver+=vec3(.8,.73,.56)*rimLight*exp(-foilSq((radius-.946)*42.));
          // Preserve the original oblique hatching in both silverings.
          float glass=contact*smoothstep(.28,.65,artLuma)*(1.-.34*quiet);
          color=mix(color,silver*.72+.28*art,glass);
        }
      }else if((uFinishStyle==2. || uFinishStyle==6.) && thickness>.01){
        bool midnight=uFinishStyle==2.;
        vec2 seat=midnight?vec2(239.,236.):mix(vec2(176.,458.),vec2(167.,463.),star);
        vec2 pos=(xy-seat)/(midnight?vec2(11.8,15.6):vec2(30.2,30.4));
        float q=dot(pos,pos);
        if(q<1.04){
          float dome=sqrt(max(0.,1.-q));
          vec2 light=vec2(-.28+.65*turn,-.38+uTilt.y*.84);
          vec2 h=pos-light;
          float spec=exp(-dot(h,h)*46.);
          float window=exp(-dot(h,h)*5.);
          vec2 backlight=pos+1.42*light;
          float caustic=exp(-foilSq((q-.63)*4.6)-dot(backlight,backlight)*2.9);
          vec3 body=midnight?vec3(.07,.14,.37):mix(vec3(.408,.364,.48),vec3(.655,.198,.131),star);
          vec3 gem=body*(.29+.89*dome)+art*.23;
          gem-=vec3(.076,.044,.023)*exp(-foilSq((q-.82)*12.));
          float fleck=exp(-dot(h*vec2(1.3,1.9),h*vec2(1.3,1.9))*88.);
          if(midnight){
            float sideCut=abs(abs(pos.x)*.82+abs(pos.y)*.64-.72);
            gem+=vec3(.11,.23,.345)*exp(-sideCut*23.)*(.5+.49*turn);
          }
          gem+=vec3(.80,.94,1.)*(.47*window+.57*spec+.57*fleck);
          gem+=mix(vec3(.34,.53,.81),vec3(.5,.39,.168),star)*caustic;
          gem+=.24*exp(-foilSq((q-.91)*24.))*(1.-dome);
          color=mix(color,gem,contact*.92);
        }
      }else if(uFinishStyle==1. && thickness>.01 && y>328. && y<580. && xy.x<313.){
        // Chamfer and subsurface return on the printed stone only.
        vec2 heart=(xy-vec2(230.,410.))/vec2(81.,122.);
        vec2 h=heart-vec2(-.54+.73*turn,-.36+uTilt.y*.56);
        float reflectionLine=dot(heart,vec2(.68,.66))-.88*turn;
        float glint=exp(-foilSq(reflectionLine*6.));
        float internal=exp(-foilSq((heart.y-.55+.35*turn)*3.));
        vec3 ruby=art*vec3(.96,.68,.76)+vec3(.045,-.013,.023);
        ruby+=vec3(.12,.063,.031)*internal+vec3(.21,.144,.083)*glint;
        ruby+=vec3(.47,.53,.51)*exp(-dot(h,h)*17.);
        float stone=smoothstep(.21,.38,art.r-art.g);
        color=mix(color,ruby,contact*stone*.9);
      }
`;var Xa=`
  vec2 uv = vec2(artUv.x,1.-artUv.y);
  float star = step(0.5,uCraftVariant);
  vec2 xy = uv * vec2(480.,1058.);
  vec2 t = uv - .5;
  float x = abs(xy.x - 240.);
  float y = xy.y;
  float side = 240.-x;
  vec2 cut = abs(xy-vec2(240.,529.))-vec2(211.,500.);
  float rim = 29.-length(max(vec2(0.),cut));
  float aa = max(.8,fwidth(rim));
  float hair = 1.-smoothstep(.42,1.22+aa*.55,min(abs(rim-8.),abs(rim-13.)*1.65));
  vec2 sb = abs(xy-vec2(240.,529.))-vec2(170.,485.);
  float clowFrame = smoothstep(23.5,26.,length(max(vec2(0.),sb)));
  // On Sakura prints the white rail does not have a constant width. A
  // narrow, straight clipping rectangle used to cut the gold half-sun.
  float metalInset=clowFrame;
  bool pinkStock=star>.5&&uFinishStyle!=8.;
  float celestial=0.;
  if(pinkStock){
    float shoulder=1.-smoothstep(25.,115.,side);
    float ends=1.-smoothstep(10.,60.,min(y,1058.-y));
    clowFrame=max(shoulder,ends);
    hair=0.;
    celestial=(1.-smoothstep(111.,124.,side))*(1.-smoothstep(72.,104.,abs(y-520.)));
  }
  float ink = smoothstep(.18,.58,artLuma);
  float gr = fract(52.982*fract(dot(floor(xy),vec2(.06711056,.00583715))))-.5;
  vec2 slant=clamp(uTilt*vec2(2.046,3.18),-1.15,1.15);
  float shift=dot(slant,vec2(.61,.25));
  float z=dot(t,vec2(.73,.59))-shift;
  float bounce=exp(-foilSq((dot(t,vec2(.66,-.70))-dot(slant,vec2(-.34,.48)))*6.3));
  float goldPigment=smoothstep(.20,.40,art.r-art.b)*smoothstep(.066,.20,art.g-art.b);
  float corners=1.-smoothstep(30.,40.,abs(y-515.));
  float rail=1.-smoothstep(101.,130.,side);
  float insignia=max(1.-smoothstep(135.,200.,y),smoothstep(846.,893.,y));
  float gild=goldPigment*max(rail,insignia);
  if(star<.5){
    gild=max(gild,smoothstep(916.,947.,y)*(1.-smoothstep(980.,1004.,y))*smoothstep(.14,.29,art.r-art.b));
  }
  gild*=1.-metalInset*(1.-celestial);
  if(pinkStock){
    // The original ochre ink is darker than the title star, especially
    // near the outer edge of the disc. Respect the fine dark ink outlines.
    float amber=smoothstep(.08,.27,art.r-art.b)*smoothstep(.012,.115,art.g-art.b);
    gild=max(gild,celestial*amber);
    clowFrame*=1.-gild;
  }
  float bookField=mix(smoothstep(.01,.075,art.b-art.g)*smoothstep(.04,.12,art.r-art.g),
    smoothstep(.23,.47,art.r-art.g)*smoothstep(.04,.125,art.b-art.g),star);
  float aperture=smoothstep(97.,103.,side)*smoothstep(71.,102.,y)*(1.-smoothstep(865.,908.,y));
  if(pinkStock)aperture=smoothstep(89.,117.,side)*smoothstep(71.,102.,y)*(1.-smoothstep(865.,908.,y));
  float pigment=bookField*aperture*ink;
  float parchmentGuard=ink*(.22+.68*max(pigment,gild));
  vec3 roseGold=mix(vec3(1.,.78,.32),vec3(1.,.84,.77),star);
  if(uFoilMode==4){
    color=art*(.983+.018*ndotv)+(.013*exp(-foilSq(4.*z))+.005*bounce)*ink;
  }else{
    float enamel=step(5.5,float(uFoilMode));
    float secret=step(6.5,float(uFoilMode));
    float high=exp(-foilSq((z-.022)*20.));
    float beam=.13+.65*exp(-foilSq(z*5.4))+.55*high+.29*exp(-foilSq((z+.21)*38.))+.2*exp(-foilSq((z-.57)*9.));
    float silk=.13+.49*exp(-foilSq(z*3.85))+.41*exp(-foilSq((z-.046)*10.))+.22*exp(-foilSq((z+.15)*12.));
    vec3 opal=(vec3(.27,.32,.62)+vec3(.95,.93,.53)*(.5+.5*cos(13.5*z+vec3(-2.2,1.75,.05))))*silk;
    vec3 edgeTone=mix(art*vec3(.77,.73,.67)+vec3(.31,.32,.28*beam)*beam,
                      art*vec3(.84,.80,.93)+.34*opal+.13*high,star)+.075*bounce+gr*.032;
    float focal=max(corners*rail,insignia);
    vec2 polar=vec2(x-163.*corners,y-mix(mix(33.,891.,step(760.,y)),516.,corners));
    float phi=atan(polar.y,polar.x+.0001);
    float facet=z+focal*(.16*sin(3.*phi+.27)+.06*cos(7.*phi))+.012*gr;
    float lobe=.13+.66*exp(-foilSq(facet*5.45))+.67*exp(-foilSq((facet-.022)*21.))+.25*exp(-foilSq((facet+.21)*42.));
    vec3 metal=mix(vec3(.72,.43,.11),vec3(.79,.52,.22),star)*clamp((artLuma-.12)*1.19,0.,1.);
    metal+=vec3(.49,.54,.44*lobe)*lobe+vec3(.14,.10,.06)*bounce+.039*gr;
    vec3 paper=mix(art*vec3(.944,.923,.89)+.124*silk,art*vec3(.86,.87,.92)+.29*opal+.046*high,star)+.035*bounce;
    float paperBand=(1.-smoothstep(84.,96.,side))*(1.-clowFrame);
    if(pinkStock){
      // One continuous pearlescent coat with a soft falloff into the well.
      // No horizontal cuts at the title, no pair of narrow specular rails.
      paperBand=1.-smoothstep(51.,131.,side);
      vec3 pearl=art*(.974+.012*gr)+.125*opal+.028*high+.014*bounce;
      paper=pearl;
      edgeTone=pearl+.017*opal;
      float sheen=exp(-foilSq((z+.046*sin((y-520.)*.034))*6.));
      vec3 minted=art*(.96+.056*bounce)+vec3(1.,.884,.57)*(.047+.181*sheen+.092*high);
      metal=mix(metal,minted,celestial);
    }
    color=mix(art*.99,paper,paperBand*ink*(.4+.6*enamel));
    color=mix(color,edgeTone,clowFrame*ink);
    color=mix(color,metal,ink*gild*(.62+.38*enamel));
    color=mix(color,mix(roseGold*.7,vec3(1.,.96,.82),min(1.,beam)),hair*.82);
    if(uFinishStyle==8.){
      // The manga inserts have a narrower rail and their own printed seals.
      // Register to actual edge pigments. Never stamp a new symbol on a face.
      float strip=1.-smoothstep(21.,32.,side);
      float crest=max(1.-smoothstep(87.,132.,y),smoothstep(875.,950.,y));
      float satin=smoothstep(.08,.20,art.r-art.g)*smoothstep(.025,.085,art.b-art.g);
      float pink=star*satin*max(strip,crest);
      float gold=goldPigment*max(max(crest,strip),rail*corners);
      vec3 vellum=mix(art*.965+vec3(.046,.037,.025)*silk,art*.958+.084*opal,star);
      color=mix(art,vellum,ink);
      color=mix(color,edgeTone,max(strip,pink)*ink*.63);
      color=mix(color,metal,gold*ink*.78);
      color+=roseGold*(high*.11+bounce*.046)*max(gold,pink)*ink;
      vec2 registerGB=texture2D(uBookPlate,artUv).gb;
      float depth=registerGB.y;
      float slope=registerGB.x/max(.005,depth)-.5;
      float local=slope*1.47-.11-dot(slant,vec2(.87,.35));
      float curved=exp(-foilSq(local*3.35));
      float returnLine=exp(-foilSq((local+.036)*12.));
      float baseLuma=max(artLuma,art.r*.66);
      float printed=smoothstep(.115,.48,baseLuma)*(1.-.54*smoothstep(.13,.39,fwidth(artLuma)));
      vec3 alloy=mix(vec3(1.,.816,.497),vec3(.88,.87,1.),star);
      float darken=.17+.075*sin(4.8*local);
      vec3 localShade=art*(1.-darken+.18*curved);
      localShade+=mix(alloy,vec3(1.,.985,.945),returnLine)*(.14*curved+.32*returnLine);
      localShade+=vec3(.03,.051,.07)*exp(-foilSq((local-.4)*5.));
      color=mix(color,localShade,depth*printed);
    }else if(enamel>.5){
      vec3 printMask=texture2D(uBookPlate,artUv).rgb;
      float etch=printMask.r*paperBand*ink*(pinkStock?1.-smoothstep(86.,96.,side):1.);
      vec3 carving=mix(vec3(.57,.31,.08),vec3(.63,.36,.60),star);
      color=mix(color,carving+beam*.72,etch*(.35+.29*secret));
      float relief=abs(dFdx(artLuma)+dFdy(artLuma));
      float flow=z+.06*sin(10.5*uv.y+3.5*t.x)+.036*cos(24.*uv.y+5.*t.x);
      float wash=exp(-foilSq(flow*6.));
      float sparkle=smoothstep(.488,.4999,gr)*(.31+.69*wash);
      vec3 ground=art*mix(vec3(.80,.81,.90),vec3(.83,.87,.94),star);
      ground+=mix(vec3(.087,.071,.082)*wash,.152*opal,star)+.024*bounce;
      ground+=sparkle*roseGold*.69*secret;
      if(uFinishStyle==2.)ground=mix(ground,ground*vec3(.61,.63,.95),.83);
      color=mix(color,ground,pigment*(.54+.46*secret));
      // The negative space in each print owns the engraved lines. Protect black ink, faces and folds.
      float quiet=smoothstep(.1,.45,relief);
      float satin=smoothstep(39.,92.,x)*exp(-foilSq((y-233.)/161.));
      float luster=(.08+.76*satin)*(1.-quiet)*ink*aperture*(1.-bookField)*(1.-gild);
      vec3 enamelTone=mix(art*vec3(.91,.90,.875)+(.22*silk+.062*high+.05*bounce),
                           art*vec3(.86,.88,.935)+.31*opal+.096*high,star);
      color=mix(color,enamelTone,luster*(.50+.50*secret));
      float d=z+.057*sin(11.*uv.y+2.*t.x)+.023*cos(17.*uv.x-4.*uv.y)-.071*exp(-foilSq((uv.y-.66)*13.89));
      float flash=exp(-foilSq((d-.023)*18.))+.62*exp(-foilSq((d+.32)*25.))+.53*exp(-foilSq((d-.56)*15.));
      float gleam=.7*exp(-foilSq(d*5.55))+.47*exp(-foilSq((d+.34)*10.))+.38*exp(-foilSq((d-.57)*5.26));
      vec3 gold=vec3(.824,.647,.392)+vec3(.223,.298,.282)*gleam+vec3(.31,.28,.48)*flash;
      vec3 pearl=vec3(.92,.69,.84)+.32*opal+vec3(.18,.41,.27)*flash;
      float tint=clamp(.255+.56*gleam+.54*flash,0.,1.);
      float thread=max(0.,printMask.r-printMask.b)*pigment*(1.-.92*quiet)*(.26+.74*secret);
      if(uFinishStyle==2.||uFinishStyle==1.)thread*=.38;
      color=mix(color,min(mix(gold,pearl,star),vec3(1.,.988,.95)),thread*tint);
      ${Za}
    }
  }
`;var Wa=`
#ifdef FACET_DIE
  vec4 facetLight(vec3 facet, float incidence, float phase, float sheen, vec3 tint, float die) {
    vec2 slope=facet.xy*2.-1.;
    float w=incidence*.84+dot(slope,vec2(.24,.12)+uTilt*.42);
    float glint=exp(-foilSq(w*8.));
    float bevel=exp(-foilSq((w-.023)*23.));
    vec3 hue=prismSpectrum(phase*.69+facet.z*.89+dot(slope,uTilt)*.53);
    hue=mix(hue,tint,die==3.?.46:.13);
    if(die==7.)hue=mix(hue,vec3(.33,.88,.97),.29);
    vec3 bounce=(.035+.08*sheen+.61*glint)*hue+.19*bevel*vec3(.96,.98,1.);
    return vec4(bounce,(.04+.16*sheen)*(1.-glint));
  }
#endif
`,Ya=`
  vec2 p=vec2(artUv.x,1.-artUv.y);
  float dualMix=smoothstep(.13,.86,p.x*.79+p.y*.31-.03);
  vec3 cyberTint=mix(uFoilTint,uSecondaryTint,dualMix);
  float endY=uPaper.w>2.5?.72:uPaper.w>.5?.53:.58;
  float artField=1.-smoothstep(endY,endY+.073,p.y);
  float digiZone=artField*inkProtect;
  if(nativeDigital){
    ${Ka}
  }else{
  color=art*(.982+.022*ndotv);
  if(uFoilMode==12&&(uCompare==1||uCompare==8)){
    // Fine mica tiles, fixed to the sheet. Fade at the sampling limit.
    vec2 grid=p*vec2(54.,76.);
    vec2 roll=clamp(liveTilt*2.8,-1.,1.);
    float phase=dot(p-.5,vec2(.85,-.47))+.53*roll.x+.37*roll.y;
    float tiltLight=exp(-foilSq(phase*4.3))*(.23+.77*min(1.,length(roll)));
    vec2 aa=fwidth(grid);
    vec2 cell=cos(grid*6.28318)*(1.-smoothstep(vec2(.21),vec2(.54),aa));
    float tooth=.61+.24*cell.x+.15*cell.y;
    color+=mix(cyberTint,vec3(.8,.94,1.),.6)*tooth*tiltLight*
      (.043+.16*digiZone)*(1.-.76*art);
  }
  if(uFoilMode>12) {
    float die=uWindow.x, warmth=uWindow.y;
    vec4 reg=uPaper.y>.5?texture2D(uBookPlate,p):vec4(.5,.5,.57*artField,.44);
    vec2 n=reg.xy*2.-1.;
    // Dense rules ink, printed stats and paper whites remain readable.
    float detail=max(abs(dFdx(artLuma)),abs(dFdy(artLuma)));
    float ink=smoothstep(.045,.245,artLuma)*(1.-.92*smoothstep(.78,.998,artLuma));
    float mask=reg.z*ink*(.88+.12*artField)*(1.-.63*smoothstep(.12,.42,detail));
    digiZone=mask;
    vec2 axis=vec2(cos(uWindow.z),sin(uWindow.z));
    vec2 pos=(p-vec2(.5,.36))*vec2(.716,1.);
    float shift=dot(liveTilt,vec2(1.18,.73));
    float incidence=dot(pos,axis)-shift+.056;
    float sheen=exp(-foilSq(incidence*3.8));
    float filament=exp(-foilSq((incidence-.10)*20.));
    float phase=incidence*1.47+dot(pos,vec2(-.19,.45))+uCardSeed*.5;
    vec3 spectrum=prismSpectrum(phase);
    vec3 pale=mix(vec3(.74,.89,1.),vec3(1.,.81,.42),max(0.,warmth));
    vec3 metal=mix(pale,vec3(.92,.96,1.),.29+.28*filament);
    if(die==3.)spectrum=mix(spectrum,mix(uFoilTint,uSecondaryTint,smoothstep(-.15,.15,incidence)),.55);
    if(die==8.)spectrum=mix(spectrum,pale,.69);
    // Lenticular pearl layer, broad colour roll with a fine second reflection.
    float lustre=(.14+.89*sheen+.31*filament)*uPress.z;
    vec3 light=(.24+.22*tiltMag)*lustre*mix(spectrum,pale,.26);
    float valley=0.;
    #ifdef FACET_DIE
      // Half-width follows the projected pixel footprint, including oblique views.
      vec3 d=vBary/max(fwidth(vBary),vec3(.000001));
      float edge=min(d.x,min(d.y,d.z));
      vec4 response=facetLight(vFacet,incidence,phase,sheen,cyberTint,die);
      if(edge<1.02){
        vec3 other=d.x<=min(d.y,d.z)?vNear0:(d.y<=d.z?vNear1:vNear2);
        vec4 reflected=facetLight(other,incidence,phase,sheen,cyberTint,die);
        // A narrow polish appears only on cuts with a large change of light.
        float contrast=abs(reflected.a-response.a);
        response=mix(reflected,response,smoothstep(-1.02,1.02,edge));
        if(die==2.)response.rgb+=.085*vec3(1.,.98,.92)*smoothstep(.085,.18,contrast)*
          (1.-smoothstep(.02,.92,abs(edge)));
      }
      float strength=uPress.x*(die==7.?.71:1.);
      light+=strength*response.rgb;
      valley+=strength*response.a;
    #endif
    if(die==1.||die==7.) {
      // Registered square pixels for the digital set and punched stars for BT01.
      // Widen only unresolved highlights, attenuating their energy at a distance.
      vec2 q=p*(die==7.?vec2(67.,94.):vec2(31.,43.))+uCardSeed;
      vec2 pixel=fwidth(q);
      float aa=max(.018,.55*max(pixel.x,pixel.y));
      vec2 hash=flakeHash22(floor(q));
      vec2 d=abs(fract(q)-.5-(die==7.?vec2(0.):(hash-.5)*.48));
      float spark=exp(-foilSq((incidence+(hash.x-.5)*.67)*9.));
      if(die==7.){
        float pixelFace=1.-smoothstep(.31-aa,.31+aa,max(d.x,d.y));
        float fade=1.-smoothstep(.12,.32,aa);
        light+=pixelFace*fade*spark*step(.50,hash.y)*(.13+.22*uPress.x)*mix(spectrum,vec3(.58,.92,1.),.54);
      }else{
        float core=(1.-smoothstep(.065-aa,.065+aa,length(d)))*min(1.,.083/aa);
        float star=(1.-smoothstep(.02-aa,.02+aa,min(d.x,d.y)))*(1.-smoothstep(.02,.255,max(d.x,d.y)));
        light+=(core+.46*star)*spark*mix(spectrum,vec3(1.),.77)*step(.44,hash.y)*uPress.z*2.1;
      }
    }
    // The normal field follows the drawn contours. No second silhouette.
    vec2 rake=axis+vec2(-liveTilt.y,liveTilt.x)*1.5;
    float ridge=dot(n,rake);
    float band=incidence+.16*ridge;
    float flare=exp(-foilSq(band*6.2));
    float lip=exp(-foilSq((band+.058)*31.));
    if(die==4.) {
      float crossLight=dot(pos,vec2(axis.x,-axis.y))+shift*.85;
      flare+=.68*exp(-foilSq(crossLight*9.));
      lip+=.68*exp(-foilSq((crossLight-.042)*32.));
    }
    if(die==6.)lip+=.48*exp(-foilSq((band-.094)*24.));
    float emboss=reg.w*uPress.w*uWindow.w;
    float glaze=(.05+.62*flare+.42*lip)*reg.w*uPress.y;
    float face=max(ridge,0.);
    float back=max(-ridge,0.);
    light+=metal*(glaze+emboss*(.45*face+.38*lip+.25*min(.75,detail*5.)*sheen));
    valley+=emboss*(.36*back+.17*(1.-flare))+.095*uPress.y;
    // Retain dark reflection on the trailing side of the stamped foil.
    float density=mask*(.79+.48*tiltMag);
    color*=1.-min(.33,valley*density);
    // Selective loss of reflectance between long bright strips on polished steel.
    if(die==6.||die==5.||die==8.) {
      float dip=exp(-foilSq((band-.125)*12.));
      color*=1.-dip*mask*reg.w*uPress.y*.46;
    }
    color+=light*density*(1.-color*.89);
    color+=.045*reg.w*lip*mask;
  }
  color=softScreen(color,vec3(.97,.97,1.),coatGlint*(.042+.054*tiltMag)+rimGlint*.28);
  }
`;var Ja=`
  float foilSq(float x) { return x * x; }
  vec3 prismSpectrum(float t) {
    vec3 a = vec3(0.54, 0.53, 0.59);
    vec3 b = vec3(0.46, 0.45, 0.43);
    return clamp(a + b * cos(6.28318 * (t + vec3(0.00, 0.33, 0.67))), 0.0, 1.0);
  }

  vec3 diffractionSpectrum(float opd) {
    vec3 a = vec3(0.50, 0.49, 0.55);
    vec3 b = vec3(0.46, 0.44, 0.42);
    return clamp(a + b * cos(6.28318 * (opd + vec3(0.05, 0.36, 0.70))), 0.0, 1.0);
  }

  vec3 pastelPrismSpectrum(float t) {
    vec3 a = vec3(0.76, 0.75, 0.80);
    vec3 b = vec3(0.24, 0.23, 0.22);
    return clamp(a + b * cos(6.28318 * (t + vec3(0.00, 0.31, 0.64))), 0.0, 1.0);
  }

  vec3 linearToSrgb(vec3 lin) {
    vec3 c = max(lin, vec3(0.0));
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.00001)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
  }

  vec3 softShoulder(vec3 c, float k) {
    float maxC = max(max(c.r, c.g), c.b);
    float headroom = clamp(k * 0.45, 0.04, 0.28);
    float knee = 1.0 - headroom;
    if (maxC <= knee) return c;
    float over = maxC - knee;
    float mapped = knee + headroom * (over / (over + headroom));
    return c * (mapped / max(maxC, 0.0001));
  }

  vec3 softScreen(vec3 base, vec3 light, float strength) {
    vec3 screened = 1.0 - (1.0 - base) * (1.0 - clamp(light, 0.0, 1.0));
    return mix(base, screened, clamp(strength, 0.0, 1.0));
  }

  vec3 softColorDodge(vec3 base, vec3 light, float strength) {
    vec3 dodged = min(vec3(1.0), base / max(vec3(0.18), 1.0 - clamp(light, 0.0, 0.82)));
    return mix(base, dodged, clamp(strength, 0.0, 1.0));
  }

  vec3 spotlightContrast(vec3 base, float spotMask, float depth) {
    float curve = mix(1.0 - depth, 1.0 + depth * 0.52, smoothstep(0.08, 0.92, clamp(spotMask, 0.0, 1.0)));
    return clamp(base * curve, 0.0, 1.0);
  }

  vec3 metallicContrast(vec3 base, float barMask, float amount) {
    float trough = mix(0.82, 1.18, clamp(barMask, 0.0, 1.0));
    return mix(base, base * trough, clamp(amount, 0.0, 1.0));
  }

  vec2 mirrorUv(vec2 uv) {
    return clamp(abs(fract(uv * 0.5 + 0.5) * 2.0 - 1.0), 0.002, 0.998);
  }

  vec2 flakeHash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float clearcoatStrip(vec2 uv, vec2 tilt, float ndotv, float invAspect) {
    vec2 cp = (uv - 0.5) * vec2(1.0, invAspect / 1.3945) + 0.5;
    float diag = cp.x * 0.72 + cp.y * 0.69 - (0.68 + tilt.x * 0.96 - tilt.y * 0.62);
    float primary = exp(-diag * diag * 38.0);
    return primary * (0.40 + 0.60 * ndotv);
  }

  float dieCutRimGlint(vec2 uv, vec2 tilt, float fresnel, float invAspect) {
    float visX = max(0.0, min(uv.x - 0.01, 0.99 - uv.x));
    float visY = max(0.0, min(uv.y - 0.01, 0.99 - uv.y)) * invAspect;
    float edgeDist = min(visX, visY);
    float hairline = (1.0 - smoothstep(0.003, 0.016, edgeDist)) * smoothstep(0.000, 0.0028, edgeDist);
    float py = (uv.y - 0.5) * invAspect;
    float sweep = pow(max(0.0001, sin((uv.x * 2.4 - py * 1.45) * 3.2 + tilt.x * 5.4 + tilt.y * 3.8) * 0.5 + 0.5), 3.4);
    return hairline * (0.30 + 0.90 * sweep + 0.45 * fresnel);
  }

  // Analytical pinpoint Retina diamond sparkle
  float microFlakeGlitter(vec2 uv, vec2 tilt, float density, float seed) {
    vec2 p1 = uv * vec2(density, density * 1.40) + vec2(seed * 17.3, seed * 29.1) + tilt * 1.65;
    vec2 cell1 = floor(p1);
    vec2 f1 = fract(p1) - 0.5;
    vec2 h1 = flakeHash22(cell1);
    float d1 = length(f1 - (h1 - 0.5) * 0.60);
    vec2 a1 = (flakeHash22(cell1 + 71.7) - 0.5) * 2.5;
    float align1 = exp(-dot(tilt * 3.2 - a1, tilt * 3.2 - a1) * 5.8);
    return clamp((1.0 - smoothstep(0.03, 0.18, d1)) * align1 * step(0.46, h1.x) * 1.45, 0.0, 1.45);
  }

  // [1] POKEMON VINTAGE: Clean big bokeh cosmos galaxy discs & twinkling 4-point star crosses
  vec3 vintageCosmosOrbs(vec2 uv, vec2 tilt, float seed) {
    vec3 acc = vec3(0.0);
    for (int layer = 0; layer < 2; layer++) {
      float lf = float(layer);
      float sc = mix(6.2, 10.5, lf);
      vec2 shift = tilt * mix(0.32, -0.24, lf) + vec2(seed * 11.7 + lf * 5.3, seed * 7.9 + lf * 3.1);
      vec2 g = uv * vec2(sc, sc * 1.40) + shift;
      vec2 id = floor(g);
      vec2 f = fract(g) - 0.5;
      for (int oy = -1; oy <= 1; oy++) {
        for (int ox = -1; ox <= 1; ox++) {
          vec2 nb = vec2(float(ox), float(oy));
          vec2 cid = id + nb;
          vec2 h = flakeHash22(cid);
          if (h.x < 0.36) continue;
          vec2 center = nb + (h - 0.5) * 0.68;
          vec2 d = f - center;
          float dist = length(d);
          float rad = mix(0.26, 0.44, h.y) * mix(1.0, 0.68, lf);
          vec2 prefTilt = (flakeHash22(cid + 43.1) - 0.5) * 1.9;
          float wink = exp(-dot(tilt * 2.3 - prefTilt, tilt * 2.3 - prefTilt) * 2.8);
          float disc = (1.0 - smoothstep(rad * 0.42, rad, dist)) * (0.48 + 0.52 * smoothstep(0.0, rad * 0.78, dist));
          float ring = exp(-foilSq((dist - rad * 0.76) / max(rad * 0.14, 0.001))) * 0.55;
          float crossStar = (exp(-abs(d.x) * 34.0) * exp(-abs(d.y) * 9.0)
                          + exp(-abs(d.y) * 34.0) * exp(-abs(d.x) * 9.0)) * step(0.76, h.x) * 1.15;
          vec3 orbCol = prismSpectrum(h.y * 0.9 + tilt.x * 0.7 - tilt.y * 0.5 + lf * 0.25);
          acc += orbCol * (disc * 0.42 + ring * 0.38) * wink;
          acc += mix(vec3(1.0), orbCol, 0.30) * crossStar * wink;
        }
      }
    }
    return clamp(acc, 0.0, 1.25);
  }

  // [2] POKEMON MODERN SAR ONLY: Delicate silk micro-ridge sheen (strictly gated by light cone)
  vec2 sarMicroTexture(vec2 uv, vec3 N, vec3 V, vec3 L, float seed) {
    float phase = seed * 6.28318;
    float warp = sin(uv.x * 11.0 + phase) * 1.1 + cos(uv.y * 13.0 - phase * 0.7) * 0.9;
    float a = (uv.x * 1.1 - uv.y * 0.85) * 145.0 + warp;
    vec3 Np = normalize(N + vec3(cos(a) * 0.22, -cos(a) * 0.18, 0.0) + vec3(0.0, 0.0, 1e-5));
    float spec = pow(max(0.0001, dot(Np, normalize(L + V + vec3(0.0, 0.0, 1e-5)))), 58.0);
    return vec2(spec, sin(a) * 0.5 + 0.5);
  }

  // [3] DIGIMON DCG: Analytical 3x3 Voronoi Cracked-Ice angular prism shards
  // Returns vec3(facetFlash, seamEdge, cellHue)
  vec3 crackedIceVoronoi(vec2 uv, vec2 tilt, float scale, float seed) {
    vec2 g = uv * vec2(scale, scale * 1.40) + vec2(seed * 9.1, seed * 15.7);
    vec2 id = floor(g);
    vec2 f = fract(g);
    float d1 = 8.0;
    float d2 = 8.0;
    vec2 bestId = id;
    for (int oy = -1; oy <= 1; oy++) {
      for (int ox = -1; ox <= 1; ox++) {
        vec2 nb = vec2(float(ox), float(oy));
        vec2 cid = id + nb;
        vec2 pt = nb + 0.14 + 0.72 * flakeHash22(cid);
        float dist = length(f - pt);
        if (dist < d1) {
          d2 = d1;
          d1 = dist;
          bestId = cid;
        } else if (dist < d2) {
          d2 = dist;
        }
      }
    }
    vec2 ch = flakeHash22(bestId + 19.3);
    vec2 facetNormal = (flakeHash22(bestId + 87.6) - 0.5) * 2.1;
    // Sharp discrete crystal catchlight: individual shards snap bright independently on tilt
    float align = dot(normalize(vec3(facetNormal, 1.35)), normalize(vec3(tilt * 2.1, 1.0)));
    float facetFlash = smoothstep(0.68, 0.96, align) * (0.55 + 0.45 * ch.x);
    float facetHot = smoothstep(0.90, 0.992, align);
    float seam = 1.0 - smoothstep(0.012, 0.052, d2 - d1);
    return vec3(clamp(facetFlash + facetHot * 0.85, 0.0, 1.4), seam, ch.y);
  }

  // [4] CARDCAPTOR SAKURA: Smooth nacreous mother-of-pearl glaze + flowing silk gold vein
  float sakuraGoldVein(vec2 uv, vec2 tilt, float seed, float invAspect) {
    vec2 p = uv * vec2(2.6, 2.6 * invAspect) + vec2(seed * 4.3, seed * 6.1);
    float w = sin(p.x * 1.4 + sin(p.y * 1.2 + tilt.x * 1.3)) + cos(p.y * 1.7 - sin(p.x * 1.1 - tilt.y * 1.1));
    float ribbon = exp(-foilSq(w * 2.8));
    float hairline = 1.0 / (1.0 + foilSq(w / 0.048));
    return clamp(ribbon * 0.24 + hairline * 0.78, 0.0, 1.0);
  }

  // [5] MTG MUSEUM: Tasteful Balatro-style Polychrome hue-glaze preserving deep oil-painting blacks
  vec3 balatroPolychrome(vec3 base, vec2 uv, vec2 tilt, float amount) {
    float luma = dot(base, vec3(0.299, 0.587, 0.114));
    float phase = uv.x * 1.35 - uv.y * 0.95 + tilt.x * 2.35 + tilt.y * 1.55 + luma * 0.85;
    vec3 oilFilm = 0.56 + 0.44 * cos(6.28318 * (phase + vec3(0.02, 0.34, 0.68)));
    vec3 jewel = mix(base, base * (0.58 + oilFilm * 1.16), 0.82);
    // Keep shadow depths dark and preserve white parchment highlights
    float midGate = smoothstep(0.06, 0.28, luma) * (1.0 - smoothstep(0.82, 0.98, luma) * 0.55);
    return mix(base, clamp(jewel, 0.0, 1.0), clamp(amount * midGate, 0.0, 1.0));
  }

  float magicCircleFiligree(vec2 uv, float angle, float invAspect) {
    vec2 p = (uv - vec2(0.5, 0.505)) * vec2(1.0, invAspect);
    float r = length(p);
    float cs = cos(angle), sn = sin(angle);
    vec2 q = abs(mat2(cs, -sn, sn, cs) * p);
    const vec2 n30 = vec2(-0.5, 0.8660254);
    q -= 2.0 * max(0.0, dot(q, n30)) * n30;
    q.y = abs(q.y);
    float outerRing = 1.0 / (1.0 + foilSq((r - 0.335) / 0.0038));
    float innerRing = 1.0 / (1.0 + foilSq((r - 0.230) / 0.0034));
    float hexStar = 1.0 / (1.0 + foilSq((dot(q, vec2(0.8660254, 0.5)) - 0.278) / 0.0040));
    float edgeFade = 1.0 - smoothstep(0.355, 0.415, r);
    return clamp((outerRing + innerRing * 0.80 + hexStar * 0.65) * edgeFade, 0.0, 1.0);
  }

  float pentagramFiligree(vec2 uv, float angle) {
    vec2 p = (uv - vec2(0.5, 0.54)) * vec2(1.0, 1.38);
    float r = length(p);
    float cs = cos(angle), sn = sin(angle);
    vec2 q = mat2(cs, -sn, sn, cs) * p;
    const vec2 n72 = vec2(-0.309017, 0.9510565);
    const vec2 n36 = vec2(0.809017, 0.5877852);
    q.x = abs(q.x);
    q -= 2.0 * min(0.0, dot(q, n72)) * n72;
    q.x = abs(q.x);
    q -= 2.0 * min(0.0, dot(q, n36)) * n36;
    q.x = abs(q.x);
    float ring = 1.0 / (1.0 + foilSq((r - 0.34) / 0.0048));
    float spokeMask = smoothstep(0.13, 0.22, r) * (1.0 - smoothstep(0.33, 0.37, r));
    float rays = (1.0 / (1.0 + foilSq(q.x / 0.0054))) * spokeMask;
    return clamp(ring + rays * 0.78, 0.0, 1.0);
  }
`;var _a=`
  float process=uPress.x;
  float layoutId=uPress.y;
  vec2 p=vec2(artUv.x,1.-artUv.y);
  vec2 q=p*vec2(1.,invAspect);
  float aa=clamp(fwidth(p.x)*.76,.0008,.009);
  vec2 inset=min(p-uWindow.xy,uWindow.zw-p)*vec2(1.,invAspect);
  float aperture=min(inset.x,inset.y);
  float windowInk=smoothstep(.0,.013+aa,aperture);
  float outer=smoothstep(.012,.038,physEdge)*(1.-smoothstep(.048,.079,physEdge));
  float lip=1.-smoothstep(.003,.013+aa,abs(aperture+.006));
  float frameTop=smoothstep(.031,.046,p.y)*(1.-smoothstep(.09,.123,p.y));
  float middle=1.-smoothstep(.017,.041,abs(p.y-uWindow.w-.031));
  if(layoutId==3.)middle=1.-smoothstep(.013,.035,abs(p.y-.875));
  if(layoutId==10.){
    // Full-art lands. The name plate and type line sit on top of the
    // landscape. Reserve the left mana seal where it protrudes into the art.
    float medallion=length((p-vec2(.098,.872))*vec2(1.,invAspect));
    windowInk*=smoothstep(.054,.069+aa,medallion);
  }else if(layoutId==11.||layoutId==12.){
    // NEO's name is set vertically. No horizontal frame or foil seam.
    float endY=layoutId==12.?.558:.416;
    float x=(p.x-.205)/.13;
    float stamp=(1.-smoothstep(.90,1.08,abs(x)))
      *smoothstep(.052,.078,p.y)*(1.-smoothstep(endY-.022,endY+.008,p.y+.019*x*x));
    windowInk*=1.-.86*stamp;
    frameTop=0.;middle=0.;
  }
  float ink=smoothstep(.042,.215,artLuma)*(1.-smoothstep(.727,.99,artLuma)*.79);
  float goldInk=smoothstep(.015,.193,art.r-art.b)*smoothstep(.24,.58,art.g);
  // Floating type over continuous ink. Only the fine print itself should
  // go quiet, never a rectangular half of the scene.
  float letter=0.;
  if(layoutId==9.||layoutId>=13.){
    letter=smoothstep(.065,.37,fwidth(artLuma));
    float low=smoothstep(.505,.735,p.y);
    if(layoutId==9.){
      // LTR posters interweave lettering and imagery, including the title.
      windowInk*=.97-(.22+.23*low)*letter;
      frameTop=0.;middle=0.;
    }else if(layoutId==13.){
      // MH3 borderless prints have translucent rule boxes. Diffuse the
      // sheen behind text, keeping art through the sides and lower corners.
      float panel=low*smoothstep(.033,.161,min(p.x,1.-p.x));
      windowInk*=1.-panel*(.41+.39*letter);
      middle=1.-smoothstep(.011,.04,abs(p.y-.578));
    }else if(layoutId==14.){
      // Eldrazi concepts use a solid panel and unprinted stock above it.
      windowInk*=smoothstep(.037,.19,artSat)+.10*(1.-smoothstep(.3,.77,artLuma));
    }else{
      // The one gold chocobo is printed over its entire sheet.
      windowInk*=1.-.38*letter;
      frameTop=0.;middle=0.;
    }
  }
  // The traditional window describes only the opaque frame. Borderless
  // variants continue under translucent text and between the type rails.
  // Gate individual strokes, never cut a horizontal slot into the scene.
  if(layoutId==2.||(uPress.z>.5&&(layoutId==3.||layoutId==4.))){
    letter=smoothstep(.064,.36,fwidth(artLuma));
    float panel=smoothstep(.45,.75,p.y)*smoothstep(.012,.128,min(p.x,1.-p.x));
    float base=smoothstep(.013,.11,p.y)*(1.-smoothstep(.879,.931,p.y));
    float translucent=1.-panel*(.34+.34*letter+.17*(1.-smoothstep(.028,.18,artSat)));
    windowInk=base*translucent*(1.-.17*letter);
    lip=0.;middle=0.;
  }
  if(layoutId==8.){
    // The black and red Japanese woodcuts bleed under the vertical title.
    float label=(1.-smoothstep(.065,.102,abs(p.x-.153)))*(1.-smoothstep(.27,.345,p.y));
    windowInk=smoothstep(.004,.037,physEdge)*(1.-smoothstep(.53,.638,p.y))*(1.-label*.86);
    frameTop=label;lip=0.;
  }
  float rail=max(middle,frameTop);
  float mtgBevel=max(outer*(1.-uPress.z),lip*(1.-uPress.z*.88));
  float frame=max(mtgBevel,rail*(1.-windowInk)*.67)*smoothstep(.013,.042,physEdge);
  if(layoutId==9.)frame=goldInk*.34*(1.-.56*letter);
  if(layoutId==15.)frame=goldInk*.5*windowInk;
  float mtgMask=clamp(max(windowInk,frame)*ink+.046,0.,1.);
  vec3 antiqueGold=vec3(1.,.816,.48);
  vec3 pewter=vec3(.834,.918,1.);
  float skew=liveTilt.x*2.9-liveTilt.y*1.71;
  float ray=dot(q,vec2(.831,.55))-.702-skew*.66;
  float bloom=exp(-foilSq(ray*4.08));
  float core=exp(-foilSq((ray-.094)*15.));
  float grain=flakeHash22(floor(q*492.)).x-.5;
  // The original paper has a soft varnish only, including the Power Nine.
  color=art*(.998+.012*grain)+ink*(.014*bloom+.011*coatGlint+.018*rimGlint);
  if(process>.5){
    float basePass=uCompare==2?0.:1.;
    float detailPass=uCompare==1?0.:1.;
    vec2 eye=liveTilt*vec2(3.12,2.85);
    float area=smoothstep(.008,.035,physEdge)*(1.-smoothstep(.905,.951,p.y));
    float lightInk=ink*(1.-.53*smoothstep(.46,.89,artLuma));
    float film=lightInk*area*max(windowInk,frame*.58);
    float beam=ray+.064*(artLuma-.43)+.045*(art.g-.34);
    float crossRay=.43*q.x-.78*q.y+.29+.59*eye.y+.24*eye.x;
    float focus=exp(-foilSq(beam*4.64));
    float counter=exp(-foilSq(crossRay*6.2));
    float pin=exp(-foilSq((crossRay-.077)*23.));
    float phase=beam*1.38+.34*eye.y+.19*p.y;
    float lineInk=smoothstep(.028,.215,fwidth(artLuma));
    vec3 rainbow=prismSpectrum(phase);
    vec3 steel=mix(pewter,vec3(1.,.97,.85),.46);
    // A foil replaces some of the diffuse response. Reserve the highlights
    // of the scan and the black letterpress even under both reflections.
    vec3 diffuse=vec3(0.);
    vec3 glints=vec3(0.);
    vec3 reserve=vec3(1.)-.72*art;
    float polish=frame*lightInk*area;
    float typeReserve=1.-smoothstep(.479,.706,p.y)*lineInk*
      smoothstep(.017,.105,min(p.x,1.-p.x))*.89;
    if(layoutId==9.||layoutId==10.||layoutId==11.||layoutId==12.||layoutId==15.)typeReserve=1.;
    color=art;
    if(process==2.&&uPaper.y>.5){
      // STA 27. Same normal field and deposit as the registered master.
      vec3 stamp=texture2D(uBookPlate,p).rgb;
      vec2 n=(stamp.rg*255.-128.)/127.;
      vec2 uvmm=(p-.5)*vec2(.716,1.);
      vec2 sun=(p*vec2(672.,936.)-vec2(337.,141.))/vec2(114.,112.);
      float disc=1.-smoothstep(.86,1.02,length(sun));
      float trim=max(1.-smoothstep(.09,.125,p.y),smoothstep(.50,.56,p.y));
      trim=max(trim,1.-smoothstep(.045,.091,min(p.x,1.-p.x)));
      float gild=max(trim,disc)*smoothstep(.08,.28,art.r-art.b)*smoothstep(.22,.48,art.g);
      vec2 axis=vec2(.60,-.65)+eye.yx*vec2(1.37,-1.30);
      float side=dot(n,axis)*inversesqrt(dot(axis,axis)+.065);
      float rake=exp(-foilSq((.56*eye.x-.37*eye.y+side-.15+.19*sin(uvmm.x*15.+uvmm.y*7.))*5.05));
      float wave=(dot(uvmm,vec2(.73,-.51))+.048*sin(uvmm.y*7.+uvmm.x*3.))*147.;
      float ruled=.5+.5*cos(wave*6.283185);
      float cuts=(ruled*ruled-.35)*(1.-smoothstep(.24,.58,fwidth(wave)));
      float pit=exp(-foilSq((grain+.40*eye.x-.26*eye.y+.36*side)*7.75));
      pit=mix(pit,.24,smoothstep(.0015,.0037,aa));
      float powder=.045+(.107+.13*rake)*pit+.21*smoothstep(.07,.48,-side)+.12*cuts+.22*rake*(.75-cuts);
      vec3 ore=mix(vec3(.84,.79,.67),vec3(1.,.70,.32),.35+.57*smoothstep(.025,.26,art.r-art.b));
      vec3 incised=art*(.78-.23*side-.18*cuts+.125*rake)+ore*powder*(1.-art*.51);
      incised*=1.-.33*smoothstep(.08,.55,side);
      diffuse=(incised-art)*stamp.b*(.95-.86*gild)*(.29+.71*ink)*(.51+.49*smoothstep(.022,.35,artLuma));
      vec2 v=eye+(p-.5)*vec2(1.03,.86)+.98*n+.42*disc*sun;
      float bar=v.x+.32*v.y;
      float ret=v.y-.47*v.x;
      float dark=exp(-foilSq((bar+.31)/.29))+.58*exp(-foilSq((ret-.34)/.26));
      vec3 shade=art*(vec3(.93,.89,.82)-dark*vec3(.17,.24,.22));
      vec3 light=vec3(1.,.899,.667)*(.53*exp(-foilSq((bar-.11)/.26))+.43*exp(-foilSq((ret+.29)/.18)))+
        vec3(.73,.715,.664)*exp(-foilSq((bar-.01)/.057));
      glints=(shade+(1.-shade)*(1.-exp2(-2.18*light))*vec3(.98,.95,.83)-art)*(stamp.b*gild);
    }else if(process==2.||process==6.||process==8.){
      // Two opposing oblique samples plus the screen-space gradient describe
      // the rim. No rectangular highlights or guessed silhouette masks.
      vec2 off=vec2(max(.0024,aa),max(.00172,aa/invAspect));
      vec3 grad=texture2D(uArtMap,artUv+off).rgb-texture2D(uArtMap,artUv-off).rgb;
      float slope=clamp(dot(grad,vec3(.24,.62,.14)),-.43,.43);
      float raisedEdge=smoothstep(.024,.27,abs(slope)+.19*lineInk);
      float ridge=exp(-foilSq((crossRay+.74*slope)*9.));
      float valley=exp(-foilSq((crossRay+.74*slope-.14)*8.));
      if(process==2.){
        float relief=area*lightInk*max(frame*.95,windowInk*(.37+.36*raisedEdge));
        vec3 metal=mix(pewter,antiqueGold,.18+.73*goldInk);
        if(layoutId==5.||layoutId==8.){
          // Two very different Mystical Archive frames. Preserve the black
          // woodblock and red pigment instead of outlining a fictitious box.
          float xEdge=min(p.x,1.-p.x);
          float ornament=max(1.-smoothstep(.05,.125,xEdge),1.-smoothstep(.06,.148,p.y));
          ornament=max(ornament,1.-smoothstep(.009,.067,abs(p.y-.591)));
          if(layoutId==8.){
            ornament=max(ornament*.42,frameTop);
            relief=area*max(ornament*ink*(.25+.69*lineInk),windowInk*ink*(.16+.40*lineInk));
          }else relief=area*max(goldInk*max(ornament,.46*lineInk)*ink,.154*lightInk*lineInk*windowInk);
          metal=mix(antiqueGold,steel,.24);
        }
        float grit=grain*(1.-smoothstep(.0015,.0045,aa));
        diffuse=relief*(metal*reserve*(.16+.25*grit+.16*focus)-art*(.21+.08*raisedEdge));
        glints=relief*(reserve*metal*(.23+.58*raisedEdge)*ridge-art*.26*valley*raisedEdge);
      }else if(process==6.){
        // Gold folio: the warm ornamental filigree and inked outline stand
        // proud, with opposing light on the two sides of each embossed edge.
        float metal=area*ink*typeReserve*max(max(.195*lineInk,raisedEdge*.57)*windowInk,
          max(goldInk*(.28+.65*raisedEdge)*windowInk,frame*.86));
        vec3 leaf=mix(vec3(.98,.56,.125),vec3(1.,.92,.55),focus);
        diffuse=metal*(leaf*reserve*(.27+.42*focus)-art*vec3(.13,.22,.37));
        glints=metal*(vec3(1.,.90,.63)*reserve*(ridge*.76+pin*.19)-art*.36*valley);
      }else{
        // Undulating engraved lines remain fixed on the print. Fade the
        // fine ruling before a reduced-size view can alias.
        float path=(q.x*.81-q.y*.37+.062*sin(q.y*9.+q.x*3.)+.034*sin(q.x*12.))*101.;
        float groove=cos(path*6.28318)*(1.-smoothstep(.24,.53,fwidth(path)));
        float glimmer=exp(-foilSq((beam+slope*.29+.079*groove)*7.));
        diffuse=film*(mix(rainbow,pewter,.46)*reserve*(.092+.28*glimmer+.08*groove)-art*.12);
        glints=film*typeReserve*(reserve*pewter*(.12+.58*raisedEdge)*ridge-art*.29*raisedEdge*valley);
      }
    }else if(process==9.){
      float pigment=smoothstep(.16,.58,artSat)*ink*area*max(windowInk,frame*.72);
      float grazing=exp(-foilSq((crossRay+.12*artSat)*5.));
      diffuse=pigment*((art-vec3(artLuma))*(.135+.27*focus)+art*(.17*focus-.09));
      glints=pigment*typeReserve*(reserve*mix(art,vec3(1.),.52)*(.36*grazing+.44*pin)+.24*lineInk*grazing);
    }else if(process==7.){
      vec2 tile=mat2(.8,.6,-.6,.8)*q*33.;
      vec2 seed=flakeHash22(floor(tile));
      vec2 st=fract(tile)-.5+(seed-.5)*.39;
      vec2 axis=vec2(cos(seed.x*6.28318),sin(seed.x*6.28318));
      vec2 dist=abs(vec2(dot(st,axis),dot(st,vec2(-axis.y,axis.x))));
      float cut=max(dist.x-.126-.112*seed.y,dist.y-.069-.056*seed.x);
      float flake=(1.-smoothstep(-.045,.038+aa*14.,cut))*(1.-smoothstep(.003,.008,aa));
      // Different facet normals return light at different angles even if
      // the large sheet's reflection is completely off the card.
      float moment=exp(-foilSq((dot(eye,axis)*.64+seed.y-.52+.14*crossRay)*6.1));
      vec3 facet=mix(prismSpectrum(seed.x+skew*.23),pewter,.24+.28*moment);
      diffuse=film*(reserve*mix(rainbow,pewter,.28)*(.046+.244*focus)-art*.074);
      glints=film*typeReserve*flake*(facet*reserve*(.28+1.13*moment)-art*.14);
      // Narrow the near-normal return inside the illustration only.
      // The film, the frame and the tipped card retain the original response.
      float normalReturn = .155+.455*moment*moment*moment;
      glints *= 1. - uConfettiFront*windowInk*(1.-normalReturn);
    }else{
      // Reflection from the substrate and the polished return travel on
      // independent axes, so neither layer has to peak at the same angle.
      vec3 foil=mix(rainbow,pewter,.29);
      float strength=.34;
      float accent=.11*counter+.16*pin;
      vec3 tint=steel;
      if(layoutId==15.){
        foil=mix(vec3(1.,.62,.19),vec3(1.,.94,.65),focus);
        tint=antiqueGold;
        accent+=goldInk*(.16*counter+.26*pin);
      }else if(process==3.){
        foil=mix(pewter,vec3(1.,.949,.856),.44+.33*sin(phase*5.));
        float trim=area*lightInk*max(outer,rail);
        film=max(film*.51,trim);
        strength=.325;
        accent=.11*counter+.31*pin+.08*core;
        tint=pewter;
      }else if(process==4.||process==5.){
        bool surge=process==4.;
        float wave=surge?q.x*.59+q.y+.148*sin(q.x*6.78+q.y*1.54)+.041*sin(q.y*11.):
          length((q-vec2(.44,.469))*vec2(.88,1.24))+.009*sin(q.x*16.-q.y*10.);
        float path=wave*(surge?34.:74.)+dot(eye,surge?vec2(-4.,3.):vec2(3.,4.));
        float ridge=sin(path+.49*sin(path*.42));
        float fade=1.-smoothstep(.48,1.73,fwidth(path));
        float peak=foilSq(foilSq(.5+.5*ridge));
        if(!surge)peak*=.44+.33*sin(6.*q.x+3.*q.y+eye.y*3.)+.23*lineInk;
        accent=fade*peak*(.12+.33*counter+.13*focus);
        tint=mix(pewter,prismSpectrum(wave*.88+.28*eye.y),surge?.47:.18);
        foil=mix(foil,pewter,surge?.13:.54);
        strength=.27;
      }else if(process==10.){
        float arc=crossRay+.11*sin(q.y*3.7+q.x);
        accent=.055+.403*exp(-foilSq(arc*6.5));
        tint=mix(prismSpectrum(.53-arc*1.94+eye.x*.29),pewter,.13);
        foil=mix(pewter,prismSpectrum(phase*1.58),.89);
        strength=.415;
      }else if(process==11.){
        vec2 track=mat2(.80,.60,-.60,.80)*q*5.9;
        float odd=mod(floor(track.y),2.);
        vec2 toe=fract(track)-vec2(.38+.24*odd,.445);
        vec2 b=vec2(abs(toe.x),toe.y);
        float mark=min(length(toe*vec2(1.38,.62))-.092,length(vec2(b.x*.79+b.y*.61-.052,b.y*.79-b.x*.61)*vec2(1.28,.62))-.079);
        float stepInk=1.-smoothstep(-.008,.017+aa*5.,mark);
        accent=typeReserve*stepInk*(.10+counter*.58+.14*focus);
        tint=vec3(1.,.82,.37);
        strength=.225;
      }
      float mask=1.-.36*letter;
      diffuse=film*(reserve*foil*(.056+strength*focus)-art*(.075+.069*exp(-foilSq((beam+.154)*11.))));
      glints=mask*reserve*(film*tint*accent+polish*steel*(.035+.106*core));
      if(uPaper.w==1.){
        // Local coordinates along the band. The outside is a convex reflector
        // while the inner wall returns light in the opposite direction. Leave
        // the tongue of fire seen through the opening on the background foil.
        vec2 px=p*vec2(672.,936.)-vec2(357.,290.);
        float along=dot(px,vec2(.707107))/149.;
        float depth=dot(px,vec2(-.707107,.707107))-.032*along*149.;
        float arc=sqrt(max(0.,1.-along*along));
        float height=arc*53.;
        float edge=1.-smoothstep(.87,1.01,abs(along));
        float band=edge*smoothstep(height-2.,height+5.,depth)*
          (1.-smoothstep(62.+42.*arc,64.+55.*arc,depth));
        float inner=edge*smoothstep(-height+1.,-height+10.,depth)*
          (1.-smoothstep(6.+13.*along*along,17.+13.*along*along,depth));
        float metal=max(inner,band);
        float normal=along+.0016*(depth-height)+.12*(artLuma-.52);
        float key=mix(normal-.47,normal+.52,band)+mix(-1.42,1.42,band)*eye.x+eye.y*.55;
        float broad=exp(-foilSq(key*3.7));
        float sharp=exp(-foilSq((key-.106)*14.));
        float shadow=exp(-foilSq((key+.324)*4.));
        diffuse*=1.-.75*metal;
        vec3 gold=reserve*(vec3(1.,.77,.32)*(.08+.54*broad)+vec3(1.,.92,.66)*sharp*.61);
        glints=mix(glints,gold-art*(.032+.26*shadow),metal);
      }
    }
    color=art+basePass*diffuse+detailPass*glints;
    // A soft knee on the added energy alone. Never turn paper white to grey.
    vec3 span=max(vec3(.001),1.-art)*.52;
    vec3 excess=max(color-1.+span,vec3(0.));
    color-=excess*excess/(span+excess);
  }
`;var No=`
  if(coating==5.&&uPaper.y>.5&&(duplex||uCompare==3)){
    // Rake across the autograph, not the full card. A small wrist turn
    // takes the bright return from one end of the nib to the other.
    vec2 nib=(p-uNib.xy)*uNib.zw;
    float pen=.84*nib.x+.33*nib.y;
    float offset=pen-1.32*hand.x+.67*hand.y+.11;
    float fold=abs(offset);
    float glint=1.-smoothstep(.009,.106,fold);
    float shoulder=1.-smoothstep(.016,.285,abs(offset+.057));
    float returnRay=1.-smoothstep(.004,.078,abs(pen+.64*hand.x+1.14*hand.y-.265));
    float bevel=clamp(dot(vec2(dFdx(die.r),dFdy(die.r)),
                          vec2(-.78,.56)+hand*.64)*1.75,-1.,1.);
    float shape=clamp(.56+.32*sin(8.7*offset+.3)+.19*bevel+.12*hand.y,.0,1.);
    bool amethyst=uPress.w==2., platinum=uPress.w==1.;
    vec3 shade=amethyst?vec3(.345,.047,.205):platinum?vec3(.36,.235,.125):vec3(.48,.208,.023);
    vec3 leaf=amethyst?vec3(.972,.417,.742):platinum?vec3(.959,.839,.624):vec3(1.,.77,.222);
    vec3 crest=amethyst?vec3(1.,.76,.533):platinum?vec3(.89,.945,1.):vec3(1.,.936,.583);
    vec3 face=mix(shade,leaf,shape);
    face=mix(face,crest,clamp(.66*shoulder+.45*returnRay+.08*bevel,0.,1.));
    face=mix(face,vec3(1.,.994,.927),min(1.,glint+.56*returnRay));
    float opacity=smoothstep(.056,.82,die.r);
    // Exclude coloured pigment between fine strokes of white printed ink.
    if(!amethyst)opacity*=mix(.27,1.,smoothstep(.46,.823,artLuma));
    color=mix(color,face,opacity*.99);
  }
`,$a=`
  float coating=uPress.x;
  bool legend=uPress.y==1., rune=uPress.y==2., field=uPress.y==3.;
  bool prestige=coating==4.||coating==5.||coating==6.;
  bool duplex=uCompare==8||(uCompare==4&&coating>0.);
  bool basePass=duplex||uCompare==1;
  bool finishPass=duplex||uCompare==2;
  vec2 p=vec2(artUv.x,1.-artUv.y);
  vec2 sheet=field?vec2(p.y,1.-p.x):p;
  vec2 q=(sheet-.5)*(field?vec2(invAspect,1.):vec2(1.,invAspect));
  vec2 hand=(field?vec2(liveTilt.y,-liveTilt.x):liveTilt)*vec2(3.12,2.85);
  float angle=clamp(length(hand),0.,1.);
  float show=.31+.69*smoothstep(.0,.76,angle);
  float metal=uPaper.w;
  vec4 die=vec4(0.);
  if(uPaper.y>.5)die=texture2D(uBookPlate,field?vec2(.1+.8*sheet.x,.5):p);
  float margin=smoothstep(.009,.032,physEdge);
  float copy=field?smoothstep(.19,.34,abs(sheet.y-.49)):
     smoothstep(legend?.53:.35,legend?.88:.82,sheet.y);
  float pigment=smoothstep(.028,.31,artSat);
  float clearInk=1.-smoothstep(.68,.97,artLuma)*(.98-.39*pigment);
  vec2 grad=vec2(dFdx(artLuma),dFdy(artLuma));
  float detail=smoothstep(.03,.23,length(grad));
  float letters=detail*(1.-.72*pigment);
  float printGuard=margin*(1.-letters*(.31+.66*copy))*(1.-.97*die.a);
  float ground=smoothstep(.031,.21,artLuma);
  float picture=printGuard*ground*clearInk*(1.-copy*(uFrameKind==2.?.28:.53));
  float weight=picture*(.46+.54*pigment);
  float gold=smoothstep(.04,.30,art.r-art.b)*smoothstep(.18,.61,art.g);
  float chrome=(1.-smoothstep(.07,.43,artSat))*smoothstep(.18,.60,artLuma);
  float trim=1.-smoothstep(.034,.102,physEdge);
  if(!field&&!rune)trim=max(trim,1.-smoothstep(.11,.30,length(vec2(min(p.x,1.-p.x),p.y*invAspect))));
  float rbBevel=(.81*gold+.39*ground*clearInk)*trim*printGuard;
  float rbMask=clamp(picture+.46*rbBevel,0.,1.);
  vec3 first=sqrt(max(vec3(0.),uFoilTint));
  vec3 other=sqrt(max(vec3(0.),uSecondaryTint));
  float split=smoothstep(.13,.88,p.x*.84+p.y*.16);
  vec3 domainTint=mix(vec3(.97,.93,.86),mix(first,other,split*uPress.z),.79);
  vec3 silver=vec3(.86,.942,1.);
  vec3 brass=vec3(1.,.76,.35);
  vec3 opal=vec3(.99,.918,.846);
  vec3 space=max(vec3(.0),1.-art);
  // In the shadows only exposed foil should approach neutral white.
  // Retain the local ink colour on the wide, diffuse return.
  float shadow=smoothstep(.086,.34,artLuma);
  vec3 diffuse=space*(.54+.46*shadow)*(.75+.38*art);
  vec3 brightMetal=space*(.83+.17*shadow);
  color=art;
  if(field){
    // Rolling the card to landscape also rotates the rake. The register is
    // interpolated between scene-specific silhouettes, never a hard skyline.
    float hill=die.g;
    float depth=smoothstep(-.156,.154,sheet.y-hill+.066*(artLuma-.45));
    float air=1.-smoothstep(.236,.331,abs(sheet.y-.49));
    float dist=q.x+.21*q.y-.84*hand.x+.34*hand.y+.09;
    float veil=1.-smoothstep(.005,.55,abs(dist));
    float nearLobe=1.-smoothstep(.0,.289,abs(q.x*.54-q.y+.47*hand.x+.61*hand.y-.105));
    vec3 wash=metal==1.?brass:metal==3.?vec3(1.,.44,.18):metal==4.?vec3(.49,1.,.71):
              metal==7.?vec3(.33,.79,1.):metal==5.?vec3(.79,.58,1.):metal==8.?opal:silver;
    float light=picture*air*show;
    if(basePass){
      vec3 sky=mix(wash,silver,.32);
      color+=diffuse*sky*light*(.95-.73*depth)*veil*(prestige?.50:.34);
    }
    if(finishPass){
      float ridge=clamp(dot(grad,vec2(.81+hand.x,-.65+hand.y)),-.16,.24);
      float pool=light*(.16+.84*depth);
      color+=mix(wash,silver,.23)*pool*(nearLobe*(.15+.25*detail)*diffuse+ridge*(.46+.32*nearLobe));
      color+=wash*rbBevel*nearLobe*show*.22*space;
      if(prestige){
        float pane=q.x*.46+q.y-.47*hand.x-.74*hand.y;
        float stage=1.-smoothstep(.01,.18,abs(pane+.04));
        vec3 glass=mix(silver,diffractionSpectrum(.38+.8*pane+.35*q.x),.72);
        color+=glass*space*light*stage*(.38+.27*pigment);
      }
    }
  }else if(basePass||finishPass){
    // Six rake angles. The second domain returns light from the other
    // side, graded across the illustration instead of a centre split.
    vec2 dir=vec2(.80,-.60);
    if(uCraftVariant==1.)dir=vec2(.33,.944);
    else if(uCraftVariant==2.)dir=vec2(.93,.37);
    else if(uCraftVariant==3.)dir=vec2(.16,-.987);
    else if(uCraftVariant==4.)dir=vec2(-.69,.72);
    else if(uCraftVariant==5.)dir=vec2(.93,-.37);
    else if(uCraftVariant>5.)dir=vec2(.61,.79);
    vec2 side=vec2(-dir.y,dir.x);
    float axis=dot(q,dir), bend=dot(q,side);
    float crest=axis+.054*sin(bend*7.3+axis*2.2+uCraftVariant*.71);
    if(coating==7.)crest+=.047*sin(16.*bend)+.05*sin(q.x*12.-q.y*5.);
    if(rune)crest=length(q+vec2(0.,.156))+.012*sin(14.*q.x);
    float path=crest+.104-dot(hand,dir)*.86-.18*hand.x;
    float rake=1.-smoothstep(.016,.438,abs(path));
    float echo=1.-smoothstep(.008,.345,abs(bend+.29*axis+.71*dot(hand,side)-.137));
    float sideMix=uPress.z*split;
    float body=mix(rake,echo,sideMix);
    float hair=crest*86.;
    float weave=.5+.5*cos(6.283185*hair)*(1.-smoothstep(.22,.65,fwidth(hair)));
    float depth=.5+.5*sin(crest*42.+.77*sin(28.*bend)-4.*dot(hand,dir));
    vec3 spectrum=diffractionSpectrum(.71+.92*path+.19*bend+.1*depth);
    vec3 tone=mix(domainTint,silver,.28);
    vec3 whiteFoil=mix(tone,spectrum,prestige?.58:.21);
    float slope=clamp(dot(grad,dir*(.42+.35*angle)+hand*.65),-.21,.24);
    if(basePass){
      float coverage=weight*show*(1.-.39*die.g);
      float strength=coating==0.?.22:coating==1.?.194:prestige?.324:.266;
      vec3 film=mix(tone,whiteFoil,coating==0.?.0:.87);
      vec3 returnTint=mix(first,other,sideMix);
      color+=diffuse*coverage*strength*(film*(.91*body+.17*echo)+.17*returnTint*rake);
      color*=1.-coverage*(1.-body)*.057;
      // A narrow return between the broad sweeps keeps the foil legible
      // at arm's length. Use the old diagonal rake on the ordinary run.
      float oldArc=dot(q,vec2(.88,.43))+.048*q.y*q.y-liveTilt.x*1.68+liveTilt.y*.94+.081;
      float slit=1.-smoothstep(.006,.07,abs(oldArc));
      float streak=coating==0.?.087:coating==1.?.064:.124;
      color+=brightMetal*film*coverage*slit*streak;
    }
    if(finishPass){
      float trimLight=1.-smoothstep(.006,.16,abs(q.x*.67+q.y*.45-hand.x*.7+hand.y*.32-.09));
      float rim=show*(trimLight*.9+.25*echo+.25*rake);
      color+=mix(brass,silver,.7*(1.-gold))*brightMetal*rbBevel*rim*(coating==0.?.33:.51);
      float relief=picture*(.28+.72*show);
      float ridge=1.-smoothstep(.006,.117,abs(path-.146+.052*depth));
      if(coating==0.){
        color+=tone*relief*(slope*(.31+.41*echo)+diffuse*.108*echo*(.34+.66*detail));
      }else if(coating==1.){
        color+=silver*relief*(brightMetal*.148*ridge+diffuse*.067*echo*(.45+.55*weave)+.53*slope*echo);
      }else if(coating==2.||coating==7.){
        float engraving=depth*(.32+.68*weave);
        vec3 foil=coating==2.?mix(brass,opal,.27):silver;
        color+=foil*relief*(diffuse*.29*engraving*echo+brightMetal*.2*ridge*(.3+gold)+.69*slope*body);
      }else if(coating==3.){
        float satin=1.-smoothstep(.017,.255,abs(bend+.06*depth-.69*dot(hand,side)-.11));
        color+=mix(opal,tone,.49)*relief*(diffuse*satin*(.125+.124*weave+.086*depth)+brightMetal*.084*ridge*weave+.51*slope*satin);
      }else{
        float pearl=.44+.39*depth+.17*weave;
        color+=mix(opal,spectrum,.5)*relief*(diffuse*.172*echo*pearl+brightMetal*.124*ridge+.6*slope*(.29+.71*echo));
        if(coating==6.){
          float facet=1.-smoothstep(.01,.117,abs(q.x*.5-q.y*.79+.68*hand.x+.29*hand.y));
          color+=mix(silver,spectrum,.52)*brightMetal*relief*facet*.205;
        }
      }
      if(rune){
        // The white rune is the die itself. Return a coloured edge on a
        // sideways tilt without making the white ink brighter than paper.
        float stamp=printGuard*(1.-copy)*smoothstep(.78,.985,artLuma)*(1.-pigment);
        color*=1.-stamp*show*(1.-body)*(.28-.25*domainTint);
      }
      if(uPaper.y>.5){
        // Hand-registered zones are preferences, not solid spotlights.
        // Pigment, engraved detail and the underlying drawing break them up.
        float facet=.37*detail+.23*ground+.23*smoothstep(.16,.64,artLuma);
        float response=metal==1.?gold:metal==2.?chrome:metal==3.||metal==4.?pigment:
                       metal==5.?1.-smoothstep(.13,.53,artLuma):metal==6.?weave:depth;
        vec3 ink=metal==1.?brass:metal==2.?silver:metal==3.?mix(domainTint,art,.46):
                 metal==4.?mix(tone,spectrum,.45):metal==5.?mix(silver,domainTint,.38):
                 metal==6.?opal:metal==7.?mix(silver,spectrum,.68):mix(opal,silver,.3);
        float glossy=dot(q,vec2(.76,.54))-.72*hand.x-.51*hand.y+.178;
        float edge=1.-smoothstep(.0,metal==6.?.28:.121,abs(glossy+.067*(artLuma-.5)+.051*depth));
        float reflection=.12*body+.83*edge+.25*echo;
        // Polished edges reverse from dark to bright across the engraved
        // line. Wire this to drawn detail instead of a solid shape mask.
        float facetLight=clamp(1.24*detail+.51*response+.11,0.,1.);
        float trapped=1.-smoothstep(.01,.073,abs(glossy-.084+.09*artLuma));
        float inlay=die.g*printGuard*clearInk*show*smoothstep(.016,.14,artLuma)*
                    min(1.,facet+.52*response)*(.92-.48*copy);
        color+=ink*inlay*(brightMetal*(reflection*(prestige?.76:.6)+trapped*facetLight*.28)+slope*1.06);
        color-=art*inlay*(1.-edge)*(.104+.096*depth);
        float aura=die.b*weight*show*(.58*echo+.42*ridge)*(.18+.35*pigment);
        color+=diffuse*mix(spectrum,tone,.48)*aura;
      }
    }
  }
  ${No}
`;var er=`
  float process=uPress.x;
  float isPendulum=uPress.z;
  vec2 page=vec2(artUv.x,1.-artUv.y);
  vec2 q=page*vec2(1.,invAspect);
  vec2 turn=clamp(liveTilt*vec2(2.8,2.4),-1.25,1.25);
  float aa=clamp(.57*fwidth(page.x),.0006,.006);
  vec2 gap=min(page-uWindow.xy,uWindow.zw-page);
  float inset=min(gap.x,gap.y*invAspect);
  float ygoArtBox=smoothstep(-aa,aa,inset);
  // Link frames overlap the four corners of the square by 9 to 15 px.
  // Protect their diagonal rims by geometry, regardless of arrow color.
  float cutCorner=smoothstep(.034-aa,.034+aa,gap.x+gap.y*invAspect);
  float clearCorners=mix(1.,cutCorner,uPress.w);
  ygoArtBox*=clearCorners;
  float ygoTextBox=smoothstep(.726,.736,page.y);
  float ygoTitleStrip=smoothstep(.049,.055,page.y)*(1.-smoothstep(.100,.105,page.y))
    *smoothstep(.060,.068,page.x)*(1.-smoothstep(.814,.823,page.x));
  vec3 ocgGold=vec3(1.,.734,.262);
  vec3 silver=vec3(.857,.937,1.);
  bool full=uCompare==4||uCompare<0;
  bool gold=process==3.||process==5.||process==9.;
  color=art;
  if(process>0.&&process!=2.&&(full||uCompare==1)){
    // Negative type on Xyz, Links, spells and traps. The metal has a dark
    // foot on light paper. A narrow glint travels along the actual letters.
    float ink=mix(1.-smoothstep(.108,.352,artLuma),smoothstep(.693,.94,artLuma),uPress.y);
    float line=page.x-.384-.66*turn.x+.19*turn.y+2.3*(page.y-.079);
    float fine=exp(-foilSq(13.*line))+.47*exp(-foilSq(27.*(line-.101)));
    float broad=exp(-foilSq(3.9*(line+.03)));
    vec3 metal=gold?ocgGold:silver;
    if(!gold&&process>3.)metal=mix(silver,pastelPrismSpectrum(1.8*line+.41*turn.y),.87);
    float level=mix(.285,.787,uPress.y)+(.247-.042*uPress.y)*broad+.605*fine;
    if(process==1.)level=mix(.315,.68,uPress.y)+.275*broad+.636*fine;
    vec3 typeColor=metal*level+.18*fine;
    color=mix(color,typeColor,ink*ygoTitleStrip*(.88+.08*uPress.y));
  }
  if(process>=2.&&uCompare!=0&&(uCompare!=1||process==2.)){
    float picture=(full||uCompare==2||process==2.)?ygoArtBox:0.;
    float rim=(full||uCompare==3)?1.:0.;
    vec2 die=uPaper.y>.5?texture2D(uBookPlate,page).rg:vec2(.5,.61);
    float depth=die.r-.5;
    float pigment=smoothstep(.024,.21,artLuma)*(1.-.62*smoothstep(.79,.983,artLuma));
    float coat=picture*pigment*(.30+.72*die.g);
    float a=turn.x-.45*turn.y;
    float b=turn.y+.34*turn.x;
    vec2 p=q-vec2(.5,.635);
    float cut=.74*p.x+.49*p.y-.62*a+.23*depth;
    float wave=exp(-foilSq(cut*4.));
    float narrow=exp(-foilSq((cut+.053)*14.));
    vec3 spectrum=diffractionSpectrum(cut*1.63+b*.47+.19*depth);
    // The outer paper, name, levels, pendulum scales, link arrows, serial
    // and effect copy do not belong to the framed picture or engraved rails.
    float lip=1.-smoothstep(.005,.011+aa,abs(inset+.008));
    float rail=1.-smoothstep(.005,.013+aa,abs(physEdge-.039));
    float openBand=smoothstep(.028,.047,physEdge)*(1.-smoothstep(.705,.72,page.y));
    float body=openBand*
      (1.-smoothstep(.039,.05,page.y)*(1.-smoothstep(.111,.121,page.y)))*
      (1.-smoothstep(.12,.13,page.y)*(1.-smoothstep(.162,.172,page.y)));
    float border=clearCorners*rim*(1.-ygoArtBox)*(1.-ygoTitleStrip)*(1.-ygoTextBox)*
      (1.-isPendulum*smoothstep(.619,.628,page.y))*mix(.47,1.,pigment);
    float surround=border*max(.63*body,max(lip,.85*rail));
    vec3 gain=vec3(0.);
    float shade=0.;
    if(process==2.||process==3.){
      // Undivided foil below the ink, no grating on these early finishes.
      float sky=exp(-foilSq((.75*p.y-.32*p.x+.4*b-.21*depth-.18)*4.6));
      vec3 iridescence=mix(spectrum,silver,.34);
      shade=coat*(.105+.088*sky);
      gain=coat*(iridescence*(.08+.36*wave)+silver*.208*narrow+
                 diffractionSpectrum(.35+cut-.64*b)*.158*sky);
    }else if(process==6.){
      // Silver negative at grazing angles. Both sides share one fixed
      // outline and one continuous transition back to the original pigment.
      float phase=.73*turn.x+.38*turn.y+.4*depth+.32*p.x-.11*p.y;
      float reveal=exp(-foilSq(phase*3.93));
      float edge=exp(-foilSq((phase+.17)*12.));
      float reverse=smoothstep(-.32,.27,phase);
      float value=mix(.156+.784*artLuma,.978-.76*artLuma,reverse);
      vec3 cold=mix(vec3(.746,.862,1.),vec3(1.,.954,.866),reverse);
      vec3 plate=value*cold+.089*depth+.11*edge;
      vec3 restored=mix(vec3(artLuma)*silver,art,.78);
      color=mix(art,mix(plate,restored,.062+.82*reveal),picture*.977);
      gain=picture*die.y*(.072*wave+.096*edge)*mix(silver,spectrum,.35);
    }else if(process==5.||process==7.){
      // The broad relief comes from the die. A smaller opposing pair of
      // samples follows ink detail instead of upscaling the coarse field.
      bool collector=process==7.;
      vec2 delta=vec2(.016,.011);
      float slope=uPaper.y>.5?(texture2D(uBookPlate,page+delta).r
                             -texture2D(uBookPlate,page-delta).r):0.;
      vec2 tap=vec2(.00245,-.0016);
      float facet=dot(texture2D(uArtMap,artUv+tap).rgb-texture2D(uArtMap,artUv-tap).rgb,
                      vec3(.27,.56,.17));
      float ridge=clamp(1.35*slope+.51*facet,-.68,.68);
      float crest=.26*p.x-.34*p.y-.505*a+.32*b+ridge+.126*(artLuma-.5);
      // Collector etching reflects on curved parallel cuts. Ultimate
      // relief alternates light and shade on opposite sides of ink ridges.
      float scallop=sin(14.*q.y-6.*q.x);
      if(collector)crest=.42*p.x+.35*p.y+.22*ridge-.48*b-.21*a+.112*scallop;
      float edge=exp(-foilSq((crest-.052)*14.));
      float valley=exp(-foilSq((crest+.081)*10.));
      float metal=exp(-foilSq(crest*5.));
      float curl=q.x*31.+q.y*86.+3.4*die.x;
      if(collector)curl=length(vec2(p.x-.46,p.y+.53))*62.+3.*sin(q.x*11.-q.y*7.);
      float scratch=sin(6.283185*curl)*(1.-smoothstep(.21,.51,fwidth(curl)));
      vec3 alloy=collector?mix(diffractionSpectrum(crest*1.46+.41*a+.21*scallop),silver,.29):mix(ocgGold,silver,.66);
      float bevel=abs(ridge)*(.96+.42*wave);
      shade=coat*(.132+.198*valley+.23*bevel-.049*scratch);
      gain=coat*(alloy*(.082+.25*metal+.19*edge+.26*bevel)+silver*(.19*edge+.085*metal*scratch));
      float relief=collector?surround:border*(.98*lip+.49*rail);
      float chase=sin(6.283185*(15.*q.x+18.*q.y+2.*scallop));
      if(collector){
        gain+=coat*(.084+.1*scratch)*alloy*(.45+.55*metal);
        relief*=1.22;
      }
      shade+=relief*(.117-.076*chase);
      gain+=relief*(alloy*(.11+.26*wave+.12*chase)+silver*narrow*.128);
    }else{
      // Thin segmented foil, locked to the card in physical coordinates.
      // The two ruling directions light at different tilts. Suppress
      // undersampled grooves in small slots and preserve the sheet color.
      bool quarter=process==9., star=process==10., platinum=process==8.;
      bool crossed=quarter||star||process==11.;
      vec2 axis=crossed?q:vec2(q.x+q.y,q.x-q.y)*.707107;
      vec2 cell=axis*(quarter?38.:star?46.:platinum?54.:process==11.?31.:43.);
      vec2 footprint=fwidth(cell);
      vec2 keep=1.-smoothstep(vec2(.22),vec2(.48),footprint);
      vec2 thread=abs(fract(cell)-.5);
      vec2 bars=(1.-smoothstep(vec2(.022),vec2(.102)+.52*footprint,thread))*keep;
      vec2 facet=flakeHash22(floor(cell)+vec2(.5,1.5));
      float path=cut+.38*(facet.x-.5);
      float crossPath=.53*p.x-.72*p.y+.64*b+.39*(facet.y-.5);
      float first=exp(-foilSq(path*6.2));
      float second=exp(-foilSq(crossPath*6.4));
      // Intermittent flashes on broken lengths of ruling. A continuous
      // bright mesh reads like wire laid over the illustration.
      float sliver=.32+.68*smoothstep(.12,.78,facet.y);
      float lines=bars.x*(.083+.626*first)*sliver;
      if(crossed)lines+=bars.y*(.048+.48*second)*(.27+.73*facet.x)+bars.x*bars.y*(.21+.26*wave);
      vec3 rainbow=prismSpectrum(axis.x*1.58+.76*a-.31*b+.32*facet.x);
      vec3 hue=mix(rainbow,silver,.195);
      vec3 glint=quarter?mix(hue,ocgGold,.43):platinum?mix(hue,silver,.66):hue;
      float framing=star||quarter?surround:platinum?border*max(lip,.47*rail):0.;
      float deposit=coat+framing*.88;
      // A soft film on high-key inks. Preserve outlines inside pastel art.
      if(crossed)lines*=.79;
      float detail=1.-.42*smoothstep(.57,.94,artLuma)*picture;
      lines*=detail;
      shade=deposit*(.093+.04*wave);
      gain=deposit*(glint*(.064+.162*wave+.072*first+lines)+silver*(.084*narrow+.155*lines*first));
      if(star)gain+=deposit*bars.y*second*prismSpectrum(1.37*axis.y-.8*b)*.169*sliver;
      gain+=framing*mix(silver,ocgGold,quarter?.83:0.)*(.053+.13*wave+.074*narrow);
    }
    // Preserve chroma on pastel illustrations. Light reflects less from
    // already luminous ink, including white clothes and pale faces.
    color=color*(1.-shade)+gain*(1.-.66*color);
  }
`;var tr=`
  #ifdef FACET_DIE
    varying vec3 vBary;
    varying vec3 vFacet;
    varying vec3 vNear0;
    varying vec3 vNear1;
    varying vec3 vNear2;
  #endif
`,Uo=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  ${tr}
  #ifdef FACET_DIE
    attribute vec3 aBary, aFacet0, aFacet1, aFacet2, aFacet3;
  #endif
  void main() {
    #ifdef FACET_DIE
      vBary=aBary;
      vFacet=aFacet0;
      vNear0=aFacet1;
      vNear1=aFacet2;
      vNear2=aFacet3;
    #endif
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;function pe(e,t=!1,a=!1){return`
  precision highp float;

  uniform sampler2D uArtMap;
  uniform sampler2D uBookPlate;
  ${tr}
  uniform int uFoilMode;
  uniform int uCompare;
  uniform float uAccent;
  uniform vec3 uDigi;
  uniform vec2 uSurface;
  uniform float uModern;
  uniform vec4 uModernWindow;
  uniform float uSeries;
  uniform vec4 uHeritage;
  #ifdef EPOCH_PRINT
  uniform float uSerial,uOriginalStock;
  #endif
  #if defined(HERITAGE_PRINT) || defined(EPOCH_PRINT)
  uniform vec4 uWindowSlope;
  uniform float uCorner;
  #endif
  #ifdef KANTO_PRINT
  uniform int uNumber151, uProof151;
  #endif
  uniform float uCraftVariant;
  uniform float uFrameKind;
  uniform float uFinishStyle;
  uniform vec4 uPress;
  uniform vec4 uWindow;
  uniform vec4 uPaper;
  #ifdef RIFT_PRINT
    uniform vec4 uNib;
  #endif
  uniform vec3 uFoilTint;
  uniform vec3 uSecondaryTint;
  uniform float uCardSeed;
  uniform float uCardAspect;
  uniform vec2 uTilt;
  #ifdef MANA_PRINT
    uniform float uConfettiFront;
  #endif
  uniform float uBurstGlow;
  uniform vec2 uCenterOffset;
  uniform vec4 uWearParams;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  ${Ja}
  ${Wa}
  ${Oa}
  ${t?Qa:a?Ua:""}
  #ifdef ENGLISH_PRINT
  ${pa}
  #endif

  float wearHash11(float p) {
    float x = fract(p * 0.1031);
    x *= x + 33.33;
    x *= x + x;
    return fract(x);
  }

  vec3 applyFactoryCondition(vec3 baseCol, vec2 uv, vec2 rawTilt, vec4 wp, float invAspect) {
    float cornerStr = wp.x;
    float edgeStr = wp.y;
    float surfStr = wp.z;
    float seed = wp.w;
    vec3 outCol = baseCol;

    // 1) Asymmetric micro corner whitening strictly inside outer rounded-corner rim
    if (cornerStr > 0.001) {
      float cMask = 0.0;
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        vec2 cPos = vec2(mod(fi, 2.0), floor(fi * 0.5));
        float wWeight = smoothstep(0.24, 0.88, wearHash11(seed * 73.1 + fi * 19.7));
        float d = length((uv - cPos) * vec2(1.0, invAspect));
        float notch = (1.0 - smoothstep(0.010, 0.030, d)) * wWeight;
        float grain = 0.68 + 0.32 * wearHash11(floor(uv.x * 160.0) + floor(uv.y * 220.0) + fi * 31.0);
        cMask = max(cMask, notch * grain);
      }
      vec3 paperCore = vec3(0.86, 0.85, 0.82);
      outCol = mix(outCol, paperCore, clamp(cMask * cornerStr * 0.72, 0.0, 0.54));
    }

    // 2) Subtle outer-perimeter cardstock micro-flecks (edge whitening)
    if (edgeStr > 0.001) {
      float dX = min(uv.x, 1.0 - uv.x);
      float dY = min(uv.y, 1.0 - uv.y) * invAspect;
      float edgeDist = min(dX, dY);
      float along = dX < dY
        ? uv.y * (135.0 * invAspect) + (uv.x > 0.5 ? 41.0 : 13.0)
        : uv.x * 135.0 + (uv.y > 0.5 ? 97.0 : 59.0);
      float cell = floor(along);
      float cluster = smoothstep(0.46, 0.88, sin(along * 0.14 + seed * 37.0) * 0.5 + 0.5);
      float fleck = smoothstep(0.68, 0.96, wearHash11(cell + seed * 149.3)) * cluster;
      float band = 1.0 - smoothstep(0.0015, 0.0095 + fleck * 0.0055, edgeDist);
      vec3 edgeCore = vec3(0.84, 0.83, 0.80);
      outCol = mix(outCol, edgeCore, clamp(band * fleck * edgeStr * 0.74, 0.0, 0.48));
    }

    // 3) Viewing-angle-gated micro print line & hairline foil scratch (invisible flat-on!)
    if (surfStr > 0.001) {
      float tiltMagRaw = length(rawTilt);
      float tiltGate = smoothstep(0.15, 0.42, tiltMagRaw);
      if (tiltGate > 0.001) {
        vec2 targetDir = normalize(vec2(cos(seed * 6.2831), sin(seed * 6.2831)));
        vec2 curDir = rawTilt / max(tiltMagRaw, 0.0001);
        float angleMatch = pow(max(0.0001, abs(dot(curDir, targetDir))), 3.0);

        float isVert = step(0.45, wearHash11(seed * 29.4));
        float linePos = 0.24 + 0.52 * wearHash11(seed * 53.7);
        float lineCoord = mix(uv.y, uv.x, isVert);
        float printLine = exp(-foilSq((lineCoord - linePos) * 420.0)) * 0.48;

        float scAngle = (wearHash11(seed * 89.2) - 0.5) * 1.4;
        vec2 scOrigin = vec2(0.28 + 0.44 * wearHash11(seed * 113.1), 0.30 + 0.42 * wearHash11(seed * 131.7));
        vec2 rel = uv - scOrigin;
        float ca = cos(scAngle);
        float sa = sin(scAngle);
        vec2 rotRel = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
        float scLen = 0.08 + 0.14 * wearHash11(seed * 173.9);
        float alongMask = 1.0 - smoothstep(scLen * 0.5, scLen, abs(rotRel.x));
        float curveOff = sin(rotRel.x * 26.0 + seed * 12.0) * 0.0022;
        float hairline = exp(-foilSq((rotRel.y - curveOff) * 520.0)) * alongMask * 0.92;

        float glint = (printLine + hairline) * tiltGate * (0.28 + 0.72 * angleMatch) * surfStr;
        outCol = softScreen(outCol, vec3(0.95, 0.97, 1.0), clamp(glint * 0.46, 0.0, 0.34));
      }
    }
    return outCol;
  }

  void main() {
    #ifdef GENERAL_PRINT
    // The ink and both inlay channels share the same safe window, even
    // on an unfoiled copy or an off-centre cut.
    vec2 artUv = (vUv - .5) * uSilkWindow.z + .5 + uSilkWindow.xy;
    #else
    vec2 artUv = clamp(vUv + uCenterOffset, 0.002, 0.998);
    #endif
    vec2 scanUv=artUv;
    #ifdef GENERAL_PRINT
    // \u5341\u5E38\u4F8D is already horizontal on the CDN. Turn only the texture lookup.
    if(uSilk.w>.5)scanUv=vec2(artUv.y,1.-artUv.x);
    #endif
    // Preserve fine ink on small prints. Keep trilinear filtering and
    // ease back to the ordinary mip chain as the card turns edge-on.
    float inkBias = -.42*smoothstep(.48,.95,abs(vNormalView.z));
    vec3 art = linearToSrgb(texture2D(uArtMap, scanUv, inkBias).rgb);
    float artLuma = dot(art, vec3(0.299, 0.587, 0.114));
    float artSat = max(max(art.r, art.g), art.b) - min(min(art.r, art.g), art.b);

    vec3 N = normalize(vNormalView + vec3(0.0, 0.0, 1e-5));
    vec3 V = normalize(vViewDir + vec3(0.0, 0.0, 1e-5));
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(0.0001, 1.0 - ndotv), 2.4);

    // The stage already moves the physical card for gyro / auto tilt.
    vec2 liveTilt = uTilt;
    float tiltMag = clamp(length(uTilt) * 1.65 + 0.34, 0.34, 1.0);
    float inkProtect = smoothstep(0.08, 0.28, artLuma);
    float safeAspect = clamp(uCardAspect, 0.25, 2.0);
    float invAspect = 1.0 / safeAspect;
    vec2 parallaxScale = vec2(1.0, safeAspect / 0.7171);
    vec2 deepUv = clamp(artUv - liveTilt * 0.022 * parallaxScale, 0.005, 0.995);
    vec2 topUv = clamp(artUv + liveTilt * 0.009 * parallaxScale, 0.005, 0.995);

    vec2 glareCenter = vec2(0.5 + liveTilt.x * 0.64, 0.5 - liveTilt.y * 0.58);
    float glareDist = length((vUv - glareCenter) * vec2(1.0, invAspect));
    float glareSpot = exp(-glareDist * glareDist * 4.2);

    vec3 L = normalize(vec3(liveTilt.x * 1.45 + 0.18, liveTilt.y * 1.45 + 0.30, 1.0));
    vec3 H = normalize(L + V);
    float spec = pow(max(0.0001, dot(N, H)), 34.0);

    // Independent laminated clearcoat & die-cut beveled metallic edge catchlight
    float coatGlint = clearcoatStrip(vUv, liveTilt, ndotv, invAspect);
    float rimGlint = dieCutRimGlint(vUv, liveTilt, fresnel, invAspect);

    // Calibrated printed-border mask registered with artUv (aspect-normalized per frame layout)
    float physEdge = min(min(artUv.x, 1.0 - artUv.x), min(artUv.y, 1.0 - artUv.y) * invAspect);
    float bIn = uFrameKind < 0.5 ? 0.034 : (uFrameKind < 1.5 ? 0.028 : 0.014);
    float bOut = uFrameKind < 0.5 ? 0.062 : (uFrameKind < 1.5 ? 0.052 : 0.032);
    float bScale = (uFrameKind >= 1.5 && uFrameKind < 2.5) ? 0.55 : 1.0;
    float isBorder = (1.0 - smoothstep(bIn, bOut, physEdge)) * bScale;
    float textBoxProtect = 1.0 - 0.38 * (smoothstep(0.08, 0.13, artUv.y) * (1.0 - smoothstep(0.41, 0.47, artUv.y)) * (1.0 - isBorder));
    float brightFaceProtect = 1.0 - smoothstep(0.74, 0.96, artLuma) * (0.42 - artSat * 0.24);
    float foilWeight = clamp(max(isBorder * 0.98, textBoxProtect * brightFaceProtect), 0.32, 1.0);

    vec3 color = art * (0.96 + 0.06 * ndotv);

    bool nativeDigital=uDigi.x>.5&&uCompare!=5;
    // Use the same print registration for the reveal as for the foil itself.
    float flashFrame = isBorder;
    float flashMask;
    vec3 flashTint;
    #if defined(ENGLISH_PRINT) || defined(INK_PRINT) || defined(GENERAL_PRINT)
    {
      ${e}
      flashMask = pkZone;
      flashTint = pkTint;
    }
    #elif defined(DIGITAL_PRINT)
    {
      ${Ya}
      flashMask = digiZone;
      flashTint = cyberTint;
    }
    #elif defined(MANA_PRINT)
    {
      ${_a}
      flashFrame = mtgBevel;
      flashMask = mtgMask;
      flashTint = antiqueGold;
    }
    #elif !defined(RIFT_PRINT) && !defined(DUEL_PRINT)
    {
      ${Xa}
      flashFrame = clowFrame;
      flashMask = parchmentGuard;
      flashTint = roseGold;
    }
    #elif defined(DUEL_PRINT)
    {
      ${er}
      flashMask = brightFaceProtect * (1.0 - 0.64 * max(ygoTitleStrip, ygoTextBox));
      flashTint = ocgGold;
    }
    #else
    {
      ${$a}
      flashFrame = rbBevel;
      flashMask = rbMask;
      flashTint = domainTint;
    }
    #endif
    #if !defined(RIFT_PRINT) && !defined(KANTO_PRINT) && !defined(HERITAGE_PRINT) && !defined(INK_PRINT) && !defined(GENERAL_PRINT) && !defined(DUEL_PRINT)
    if(!nativeDigital&&uModern<4.&&uSurface.x<.5){
      ${ja}
    }
    #endif
    if(uPaper.z>.5) color=art;
    if (uWearParams.x + uWearParams.y + uWearParams.z > 0.001) {
      color = applyFactoryCondition(color, vUv, uTilt, uWearParams, invAspect);
    }

    if (uBurstGlow > 0.001) {
      // Let the frame carry the full impact while ink and illustration clear first.
      float faceGain = 0.14 * smoothstep(0.0, 1.20, uBurstGlow) * flashMask * mix(0.20, 1.0, inkProtect);
      float flashGain = mix(faceGain, 0.48, flashFrame);
      vec3 revealLight = mix(vec3(1.0, 0.91, 0.66), flashTint, 0.32 * (1.0 - flashFrame));
      color = softScreen(color, revealLight, uBurstGlow * flashGain);
    }

    #ifdef EPOCH_PRINT
    if(uOriginalStock>.5){
      color=softShoulder(color,0.22);
      if(uPress.y==6.)color=mix(art,color,flashMask);
    }else if(uBurstGlow>.001)color=softShoulder(color,0.22);
    #elif defined(INK_PRINT) || defined(GENERAL_PRINT) || defined(DUEL_PRINT) || defined(RIFT_PRINT)
    if(uCompare==5||uBurstGlow>.001)color = softShoulder(color, 0.22);
    #elif defined(MANA_PRINT)
    if(uPress.x<.5||uCompare==5||uBurstGlow>.001)color=softShoulder(color,0.22);
    #elif defined(KANTO_PRINT) || defined(HERITAGE_PRINT)
    if(uBurstGlow>.001)color = softShoulder(color, 0.22);
    #else
    if((!nativeDigital&&uModern<4.&&uSurface.x<.5)||uBurstGlow>.001)color = softShoulder(color, 0.22);
    if(uModern==1.)color=mix(art,color,flashMask);
    #endif
    // Cut around the actual evolution tab, after both layers. Never crop
    // through the entire window to avoid the small portrait.
    if(uSurface.y>.5 && uBurstGlow<.001){
      vec2 q=vec2(artUv.x,1.-artUv.y)*vec2(600.,838.);
      float aa=clamp(.6*fwidth(q.x),.9,3.5);
      float badge;
      float rule;
      if(uSurface.y<1.5){
        vec2 d=abs(q-vec2(58.,98.));
        badge=max(max(d.x,d.y)-37.,(d.x+d.y-56.)*.707);
        rule=max(q.y-96.,(q.x+q.y-431.)*.707);
      }else if(uSurface.y<2.5){
        vec2 d=abs(q-vec2(58.,97.));
        badge=length(max(d-vec2(22.,20.),0.))-16.;
        rule=max(q.y-101.,(q.x+q.y-425.)*.707);
      }else{
        vec2 d=q-vec2(58.,105.);
        badge=length(vec2(d.x+.24*d.y,d.y*1.03))-49.;
        rule=max(q.y-97.,(q.x+q.y-491.)*.707);
      }
      color=mix(art,color,smoothstep(-aa,aa,min(rule,badge)));
    }
    // The proof viewer can switch to the original without replacing the mesh.
    if(uPaper.z>.5&&uBurstGlow<=.001){
      color=art;
      if(uPaper.z>1.5&&uWearParams.x+uWearParams.y+uWearParams.z>.001)
        color=applyFactoryCondition(color,vUv,uTilt,uWearParams,invAspect);
    }
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`}var Qo=pe(Jt,!0),Oo;function Ko(e){return e?Oo??(Oo=pe(`float pkZone; vec3 pkTint;
    if(uCompare==5){
      ${Le}
      flashMask=pkZone; flashTint=pkTint;
    }else{
      ${Jt}
      flashMask=pkZone; flashTint=pkTint;
    }
    pkZone=flashMask; pkTint=flashTint;`,!0)):Qo}var jo=pe(Yt,!1,!0),Zo;function Xo(e){return e?Zo??(Zo=pe(`float pkZone; vec3 pkTint;
    if(uCompare==5){
      ${Le}
      flashMask=pkZone;flashTint=pkTint;
    }else{
      ${Yt}
      flashMask=pkZone;flashTint=pkTint;
    }
    pkZone=flashMask;pkTint=flashTint;`,!1,!0)):jo}var Wo=pe(Le),Yo=pe(ga),Jo=pe(ba),_o=pe(ya);function st(e,t,a,r,i=2.18/3.04,o=!1,s=!1){let l=Xt(r,!1),n=a?.foilTint??new te("#F7EBBE"),c=a?.ink,d=a?.general,f=a?.digital,p=f?.surface?.kind,m=f&&f.weights[0]>0&&(!p||p===16||o&&p!==14),h=a?.epoch,g=h?.frame,x=a?.heritage?.frame,k=a?.print,w=a?.duel,T=a?.mana,y=a?.rift,D=k?.process??[0,6,3,10][d?d.previous-1:t]??0;return new G({defines:w||t>=8&&t<=11?{DUEL_PRINT:1}:d?s?{GENERAL_PRINT:1,ENGLISH_PRINT:1}:{GENERAL_PRINT:1}:c?s?{INK_PRINT:1,ENGLISH_PRINT:1}:{INK_PRINT:1}:h?{ENGLISH_PRINT:1,EPOCH_PRINT:1}:a?.heritage?{ENGLISH_PRINT:1,HERITAGE_PRINT:1}:a?.number151?{ENGLISH_PRINT:1,KANTO_PRINT:1}:t>=20&&t<=23?{RIFT_PRINT:1}:t>=16&&t<=19?{MANA_PRINT:1}:t<=3?{ENGLISH_PRINT:1}:t>=12&&t<=15?m?{DIGITAL_PRINT:1,FACET_DIE:1}:{DIGITAL_PRINT:1}:{},vertexShader:Uo,fragmentShader:d?Xo(s):c?Ko(s):h?Yo:a?.heritage?Jo:a?.number151?_o:Wo,uniforms:{...y?{uNib:{value:new F(0,0,1,1)}}:{},uModern:{value:a?.modern?.kind??0},uModernWindow:{value:new F(...a?.modern?.bounds??[0,0,0,0])},...d?{uSilkWindow:{value:Wt(l.offsetX,l.offsetY)},uSilk:{value:new F(d.kind,d.level,d.angle,Number(d.wide))},uReserve:{value:new F(d.x,d.y,d.alloy,d.glaze)}}:{},...c?{uInk:{value:new F(c.kind,c.gain,c.ink,Number(c.dual))},uPage:{value:new F(Number(c.wide),Number(c.opened),Number(c.epic),Number(c.song))},uLeaf:{value:new _(c.angle,c.foil)},uKeepA:{value:new W().fromArray(c.face)},uKeepB:{value:new W().fromArray(c.face,3)}}:{},uCompare:{value:a?.print||a?.digital||c||d||w||y||T?4:-1},uAccent:{value:a?.surface?.accent??a?.digital?.accent??0},uDigi:{value:new W(a?.digital?.surface?.kind??0,a?.digital?.power??0,a?.digital?.signature??0)},uSurface:{value:new _(a?.surface?.family??0,a?.surface?.badge??0)},...h?{uSeries:{value:h.series},uSerial:{value:h.number},uOriginalStock:{value:Number(Ve(h,D))},uHeritage:{value:new F().fromArray(h.entry?.slice(0,4)??[150,125,.27,0])},uWindowSlope:{value:new F(g?.[5]??0,g?.[6]??0,g?.[7]??0,g?.[8]??0)},uCorner:{value:g?.[4]??0}}:{},...a?.heritage?{uSeries:{value:a.heritage.series},uWindowSlope:{value:x?new F().fromArray(x,4):new F(0,0,0,0)},uCorner:{value:x?.[8]??0},uHeritage:{value:new F().fromArray(a.heritage.entry?.slice(0,4)??[0,0,0,0])}}:{},...a?.number151?{uProof151:{value:-1},uNumber151:{value:a.number151}}:{},uArtMap:{value:e},uFoilMode:{value:t},uCraftVariant:{value:a?.craftVariant??0},uFrameKind:{value:a?.frameKind??0},uFinishStyle:{value:a?.finishStyle??0},uFoilTint:{value:n},uSecondaryTint:{value:a?.secondaryTint??n.clone()},uCardSeed:{value:a?.cardSeed??.5},uCardAspect:{value:i},uTilt:{value:new _(0,0)},...T?{uConfettiFront:{value:1}}:{},uBookPlate:{value:null},uPress:{value:y?new F(y.process,y.kind,Number(y.dual),y.edition):T?new F(T.process,T.frame,Number(T.open),Number(T.back)):t>=16&&t<=19?new F(0,1,0,0):w?new F(w.process,Number(w.lightTitle),Number(w.pendulum),Number(w.link)):a?.digital?new F(...a.digital.weights):new F(k?.era??4,D,k?.layout??0,k?.detail??0)},uWindow:{value:g?new F(g[0],g[1],g[2],g[3]):x?new F().fromArray(x):a?.digital?new F(...a.digital.die):new F(...T?.window??w?.window??k?.window??[.085,.1,.915,.49])},uPaper:{value:new F(k?.type??0,0,0,a?.digital?.role??0)},uBurstGlow:{value:0},uCenterOffset:{value:new _(l.offsetX,l.offsetY)},uWearParams:{value:new F(l.cornerWear,l.edgeWear,l.surfaceWear,l.seed)}}})}function _t(e,t,a=!1){let r=Xt(t,a);e.uniforms.uSilkWindow&&Wt(r.offsetX,r.offsetY,e.uniforms.uSilkWindow.value),e.uniforms.uCenterOffset.value.set(r.offsetX,r.offsetY),e.uniforms.uWearParams.value.set(r.cornerWear,r.edgeWear,r.surfaceWear,r.seed)}function ar(e){return new He({map:e,roughness:.3,metalness:.2})}function rr(e){return new He({color:new te(e),roughness:.14,metalness:.96})}function $o(e){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%1e3/1e3}function nt(e){return e.split("\xB7").map(t=>t.trim()).filter(Boolean)}function ei(e){return/\bfire\b|炎|火/i.test(e)?"#FFB27A":/\bwater\b|\bice\b|水|冰/i.test(e)?"#7AD4FF":/\bgrass\b|草/i.test(e)?"#8AE8A8":/\blightning\b|\belectric\b|雷|电/i.test(e)?"#FFE57A":/\bpsychic\b|超能/i.test(e)?"#DFA0FF":/\bdarkness\b|\bdark\b|恶/i.test(e)?"#B496E8":/\bmetal\b|\bsteel\b|钢/i.test(e)?"#D2E0EE":/\bfighting\b|斗/i.test(e)?"#F4AF76":/\bdragon\b|龙/i.test(e)?"#F5D684":/\bfairy\b|妖精/i.test(e)?"#F7A8D8":/支援者|\bsupporter\b/i.test(e)?"#FFE2D4":null}function ti(e,t){let a=nt(t),r=[];for(let p of a){let m=ei(p);m&&!r.includes(m)&&r.push(m)}let i=/ace\s*spec|王牌规格/i.test(t),o=i?"#FF4DA6":r[0]??"#F7EBBE",s=i?"#FFB3DA":r[1]??o,l=0;/\bsv\d|pokemon-sv|terastal|prismatic|太晶/i.test(e)||/terastal|prismatic|太晶/i.test(t)?l=3:/classic collection|经典复刻|臻稀复刻/i.test(t)?l=0:/\bsm\d|swsh|\balt\s*art\b/i.test(e)||/\b(?:vmax|vstar|sar|sir|ir)\b|\balt\s*art\b|rare ultra|ultra rare|rare rainbow|rare secret|gold hyper/i.test(t)?l=2:(/\b(?:ex|bw|xy)\d|radiant/i.test(e)||/\b(?:ex|gx|v)\b|double rare|radiant/i.test(t))&&(l=1);let n=/\b(?:ir|sir|hr)\b|illustration rare|special illustration|gold hyper|ultra rare|rare ultra|rare rainbow|rare secret|rare holo vmax|rare holo vstar|double rare|rare holo v\b/i.test(t),c=/base\d|neo\d|cel25|classic collection|经典复刻|臻稀复刻/i.test(`${e} ${t}`),d=n?2:c?0:1,f=0;return/rare rainbow|彩虹/i.test(t)?f=1:/gold hyper|\bhr\b|rare secret|金卡/i.test(t)?f=2:(i||/\b(?:ir|sir)\b|illustration rare|special illustration/i.test(t))&&(f=3),{variant:l,frameKind:d,finishStyle:f,tint:o,secondary:s}}function ai(e,t,a,r){if(U1(e))return t==="sakura-cards"||!t&&/^sakura card/i.test(r)?{variant:1,frameKind:0,finishStyle:8,tint:"#F9C9D6",secondary:"#FFE0A3"}:{variant:0,frameKind:0,finishStyle:8,tint:"#E9B64D",secondary:"#FFE0A4"};if(e==="sakura-hope")return{variant:1,frameKind:0,finishStyle:7,tint:"#FFCECF",secondary:"#FFEAA2"};if(e==="sakura-nameless"||/无名之心|\bnameless\b/i.test(`${a} ${r}`))return{variant:1,frameKind:0,finishStyle:1,tint:"#FFBDC8",secondary:"#FFE7AE"};if(e==="clow-nothing")return{variant:0,frameKind:0,finishStyle:2,tint:"#FFD982",secondary:"#B6C8FF"};let i=e.split("-")[1],o=i==="time"?3:i==="mirror"?4:i==="libra"?5:i==="shield"?6:0;return t==="sakura-cards"||!t&&/^sakura card|小樱牌/i.test(r)?{variant:1,frameKind:0,finishStyle:o,tint:"#FFBDC8",secondary:"#FFE3B0"}:{variant:0,frameKind:0,finishStyle:o,tint:"#FFD982",secondary:"#FFF0C2"}}function ri(e,t){let a=nt(t),r=a[a.length-1]??"",i=0;return/^hr$/i.test(r)?i=1:/^(?:scr|ser|scr\/ur)$/i.test(r)&&(i=2),/魔法(?!师)|\bspell\b(?!caster)/i.test(t)?{variant:1,frameKind:0,finishStyle:i,tint:"#6CE8BC"}:/陷阱|\btrap\b/i.test(t)?{variant:1,frameKind:0,finishStyle:i,tint:"#F584C2"}:/dm25|ra01/i.test(e)||/\bqcsr\b|25th|quarter/i.test(t)?{variant:3,frameKind:0,finishStyle:0,tint:"#FFE38A"}:/·\s*同调|同调怪兽|^同调/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#B6F5DC"}:/·\s*超量|超量怪兽|^超量/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#F7D77E"}:/·\s*灵摆|灵摆怪兽|^灵摆|\bpendulum\b/i.test(t)?{variant:2,frameKind:3,finishStyle:i,tint:"#4FE3BE",secondary:"#E8A85A"}:/·\s*连接|连接怪兽|^连接/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#8CC8FF"}:/tdgs|csoc|ltgy|prio|duea|cotd|flod|pote|utr/i.test(e)||/同调|超量|连接|\butr\b/i.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#B6E4FF"}:{variant:0,frameKind:0,finishStyle:i,tint:"#F5D17A"}}function or(e){return/赤红|红莲|红|\bred\b/i.test(e)?"#FF8A65":/苍蓝|蓝|\bblue\b/i.test(e)?"#60C5FF":/玄黑|黑|\bblack\b/i.test(e)?"#B8C7D9":/圣白|白|holy|\bwhite\b/i.test(e)?"#E6F2FF":/暗紫|紫|\bpurple\b/i.test(e)?"#C084FC":/圣黄|黄|\byellow\b|\bgold\b/i.test(e)?"#FDE047":/翠绿|绿|\bgreen\b/i.test(e)?"#6EE7B7":null}function oi(e,t,a,r){let o=nt(a).find(g=>/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/.test(g))??"",s=o?o.split("/").map(g=>or(g.trim())).filter(g=>!!g):[],l=s[0]??or(a)??"#5EEAD4",n=/\bace\b/i.test(a),c=/x抗体|\bx[\s-]*antibody\b/i.test(`${t} ${a}`),d=s[1]??(n?"#FFE47A":c?"#7CF7FF":l),f=r.alt>0,p=r.alt===2||/\bsec\b/i.test(a)?1:0,m=f?2:/ex01/i.test(e)?0:1;return{variant:f?3:r.role===1||r.role===2?1:/ex01/i.test(e)?0:2,frameKind:m,finishStyle:p,tint:l,secondary:d}}var $t={\u767D:"#FFF3BF",\u84DD:"#74C0FC",\u9ED1:"#B197FC",\u7EA2:"#FF8787",\u7EFF:"#8CE99A"},e1={W:"#FFF3BF",U:"#74C0FC",B:"#B197FC",R:"#FF8787",G:"#8CE99A"};function ii(e,t){let a=nt(t),r=/neo|神河/i.test(e),i=/精灵语唯一版/.test(t),o=a.find(f=>/法力|无色/.test(f))??"",s="#D6D0C4",l,n=0;if(i)s="#FFD86B",l="#FFF0A8",n=2;else if(/无色/.test(o))s=r?"#5EEAD4":/Power Nine/i.test(t)?"#E8CF96":"#D6D0C4";else if(o){let f=Array.from(new Set(o.match(/[白蓝黑红绿]/g)??[]));f.length===1?s=$t[f[0]]??s:f.length===2?(s=$t[f[0]]??s,l=$t[f[1]]??s,n=1):f.length>=3&&(s="#F4CA64",l="#9CE8D4",n=1)}else{let f=t.split("//")[0]??t,p=Array.from(new Set((f.match(/\{([WUBRG])\}/gi)??[]).map(m=>m[1].toUpperCase())));p.length===1?s=e1[p[0]]??s:p.length===2?(s=e1[p[0]]??s,l=e1[p[1]]??s,n=1):p.length>=3?(s="#F4CA64",l="#9CE8D4",n=1):s=r?"#5EEAD4":"#F2CA6B"}let c=/alpha|lea|usg/i.test(e)?0:1;i||/无框异画|全图异画|海报异画|日系异画|扩画版|卷轴展示框/.test(t)?c=2:/传记/.test(t)?c=3:/鹏洛客/.test(t)?c=4:/和风展示框|林地展示框|龙族展示框/.test(t)&&(c=5);let d=0;return r?d=2:/woe|blb|tdm|fin|艾卓|斑隆洛|鞑契|最终幻想/i.test(e)?d=3:/rav|roe|isd|war|stx|ltr|2x2|mh3/i.test(e)&&(d=1),{variant:d,frameKind:c,finishStyle:n,tint:s,secondary:l}}function si(e,t){let a=Ce(t),r=a[0]??Ne,i=a[1],o=r.primary,s=i?i.primary:o,l=r.variant,n=e.kind===3?3:e.open?2:1,c=e.sign?3:[4,6,7].includes(e.process)?2:i?1:0;return{variant:l,frameKind:n,finishStyle:c,tint:o,secondary:s}}function t1(e,t,a=""){let r=X1(e.variantType,t,e.rarity),i=e.subtitle??"",o=$o(e.id),s=et(a),l,n=Qt(a,e,t),{english:c,digital:d,duel:f,mana:p,rift:m}=n,h=d?.surface?.kind===14&&!e.lacquerPlate?{...d,surface:void 0}:d;if(t==="clow_parchment")l=ai(e.id,a,e.name,i);else if(t==="yugioh_ocg")l=ri(a,i);else if(t==="digimon_dcg")l=oi(a,e.name,i,h);else if(t==="mtg_alpha")l=ii(a,i);else if(t==="riftbound_hex")l=si(m,i);else if(s==="sgs"||n.ink){let g={Amber:"#edb85b",Amethyst:"#c096ee",Emerald:"#77d8af",Sapphire:"#68b9ef",Ruby:"#ed7270",Steel:"#b5c3d5",\u9B4F:"#97bbdc",\u8700:"#98c693",\u5434:"#eb8370",\u795E:"#f4c755",\u7FA4:"#c2accc",\u91CE:"#dea06d"},x=s==="sgs",[k,w]=x?Array.from(e.sgsGroup??""):e.inks??[];l={variant:0,frameKind:x?2:1,finishStyle:0,tint:g[k??""]??(x?"#c1d9af":"#dbc4ff"),secondary:g[w??""]??(x?"#ffcb80":"#ffe4a7")}}else if(l=ti(a,i),c){let{layout:g,process:x,era:k}=c;l.frameKind=g===1||g===2?2:k<=1||k===8?0:1,l.finishStyle=x===13?1:x===14?2:[11,12,17,19].includes(x)||x===15&&g===1?3:0}return{foilMode:r,print:c,digital:h,duel:f,mana:p,rift:m,general:n.general,ink:n.ink,surface:c?Ut(e.id,c,n.stock,!!e.lacquerPlate):void 0,modern:c?Gt(e.id,c):void 0,epoch:c?be(e.id):void 0,heritage:c?ye(e.id):void 0,number151:c?ze(a,e.id):void 0,craftVariant:l.variant,frameKind:l.frameKind,finishStyle:l.finishStyle,foilTint:new te(l.tint),secondaryTint:new te(l.secondary??l.tint),cardSeed:o}}function ir(e,t,a){let r=atob(e);if(r.length!==t*a)return;let i=new Uint8Array(t*a*2);for(let o=0;o<r.length;o++){let s=r.charCodeAt(o);i[o*2]=(s>>4)*17,i[o*2+1]=(s&15)*17}return new Y(i,t,a,Je)}function ni(e){let t=atob(e),a=300,r=419,i=256;if(t.length<i*4+2||t.length&1)return;let o=new Uint8Array(a*r),s=0;for(let n=i*4;n<t.length;n+=2){let c=s+t.charCodeAt(n);if(c<=s||c>o.length)return;o.fill(t.charCodeAt(n+1),s,c),s=c}if(s!==a*r)return;let l=new Uint8Array(a*r*4);for(let n=0;n<a*r;n++){let c=o[n];if(!c){l[4*n]=l[4*n+2]=128;continue}l[4*n]=t.charCodeAt(c*4),l[4*n+1]=t.charCodeAt(c*4+1),l[4*n+2]=t.charCodeAt(c*4+2),l[4*n+3]=o[n-1]!==c||o[n-a]!==c?255:o[n+1]!==c||o[n+a]!==c?0:128}return new Y(l,a,r,Lt)}var sr=new Map;function a1(e,t=473,a=660){let r=sr.get(e);if(!r){let o=de(Uint8Array.from(atob(e),s=>s.charCodeAt(0))).slice();if(o.length!==t*a*4)throw new Error("Invalid lacquer dimensions");sr.set(e,o),r=o}let i=new Y(r,t,a,Lt);return i.generateMipmaps=!0,i.minFilter=se,i.magFilter=X,i.needsUpdate=!0,i}var li=["swsh7-215","sv3pt5-199","sv3pt5-200","sv8pt5-161"];function lt(e,t){if(e.id==="mtg:STX:sta-27:en::"&&e.lacquerPlate)return{texture:a1(e.lacquerPlate,474,660),scene:8};if(e.id==="swsh7-215"&&e.lacquerPlate)return{texture:a1(e.lacquerPlate),scene:6};if(e.id==="bt9-016-p2"&&e.lacquerPlate)return{texture:a1(e.lacquerPlate,430,600),scene:7};let a=li.indexOf(e.id)+1,r,i=ye(e.id)?.entry;if(i){let{out:l,w:n,h:c}=Nt(i);r=new Y(l,n,c,Je)}let o=t!==6?be(e.id):void 0,s=o?.entry??o?.reserve;if(s&&s.length>4){let{out:l,w:n,h:c}=Nt(s,300,419);r=new Y(l,n,c,Je)}if(t===15&&e.prismPlate&&(e.id==="sv8pt5-149"?(r=ni(e.prismPlate),r&&(a=5)):r=ir(e.prismPlate,48,66)),!r&&e.foilPlate?.length===1880&&(r=ir(e.foilPlate,32,44)),!!r)return r.minFilter=r.magFilter=X,r.needsUpdate=!0,{texture:r,scene:a}}var ct=e=>"rgb(0,"+Math.round(255*e)+",255)",Ae=class{constructor(t,a){this.ctx=t;this.star=a}ramp(t,a,r,i,o=.08,s=.92){let l=this.ctx.createLinearGradient(t,a,r,i);return l.addColorStop(0,ct(o)),l.addColorStop(1,ct(s)),l}draw(t,a,r=0,i=1){let o=this.ctx,s=typeof t=="string"?new Path2D(t):t;o.globalAlpha=i,o.strokeStyle=o.fillStyle=typeof a=="number"?ct(a):a,r?(o.lineWidth=r,o.stroke(s)):o.fill(s),o.globalAlpha=1}ellipse(t,a,r,i,o,s=0,l=1,n=0){let c=new Path2D;c.ellipse(t,a,r,i,n,0,Math.PI*2),this.draw(c,o,s,l)}glint(t,a,r,i){this.wash(t,a,r*1.06,r*1.06,i,i+.03,.98)}line(t,a,r=3,i=.8){this.draw(t,this.ramp(...a),r,i)}silk(t,a,r=.72){let i=this.ctx.createLinearGradient(...a);for(let[o,s]of[[0,.11],[.22,.65],[.34,.78],[.56,.25],[.72,.36],[1,.91]])i.addColorStop(o,ct(s));this.draw(t,i,0,r)}stone(t,a,r,i=r,o=.98){this.ellipse(t,a,r,i,this.ramp(t-r,a-i*.35,t+r,a+i*.35,.17,.83),0,o)}wash(t,a,r,i,o,s,l=.76,n=0){let c=this.ctx;c.save(),c.translate(t,a),c.rotate(n),c.scale(r,i);let d=c.createRadialGradient(0,0,0,0,0,1);for(let f of[0,.32,.69,1]){let p=Math.round((o+(s-o)*f)*255);d.addColorStop(f,"rgba(0,"+p+",255,"+(1-f*f*(3-2*f))+")")}this.ellipse(0,0,1,1,d,0,l),c.restore()}};var ci={"clow-character-sakura":e=>{e.stone(150.6,323,6.9,6.1),e.wash(122,330,10,9,.12,.8,.73,-.5),e.line("M129 326Q138 297 185 297 M166 325Q174 320 184 320",[132,312,170,324],2.6,.69),e.ellipse(119.5,311,9,10,e.ramp(110,306,130,317),3.9,.78),e.ellipse(142.5,373,11.4,12.5,e.ramp(130,370,155,379),3.7,.82),e.ellipse(169,406,7,11,e.ramp(162,400,179,411),3,.79),e.wash(84,259,25,5,.2,.84,.42,.46),e.wash(210,256,24,5,.82,.22,.42,-.45)},"clow-character-tomoyo":e=>{e.wash(96,430,37,32,.1,.87,.69,-.52),e.wash(78,475,22,29,.6,.32,.57),e.wash(113,477,28,25,.11,.68,.59),e.line("M113 156Q150 128 190 151Q211 161 216 187",[122,148,196,167],3.8,.45),e.silk("M150 320L166 324L177 377L174 397L162 388Z M148 297Q151 290 171 287L168 321L153 317Z",[151,328,170,327],.36)},"clow-character-syaoran":e=>{e.stone(83.6,230,7.6,12.7,.95),e.stone(117.4,432,13.7,14.7,.9),e.stone(182.6,423.1,5.8,5.8),e.stone(76.4,299,4.6,5.4,.7),e.line("M144 402Q157 390 170 397Q193 404 199 394 M148 431Q150 408 163 405",[151,405,189,401],3.2,.78),e.silk("M185 440L194 439L239 494L239 504Z M200 432L201 424L239 468L239 478Z",[197,458,214,445],.49)},"clow-character-touya":e=>{e.silk("M158 322Q163 301 167 297Q184 311 171 338L166 358L161 351L149 355Z M148 346L142 365L154 365Z",[146,335,174,341],.5),e.wash(165,308,7,9,.14,.86,.59),e.stone(140,446,3.3,3.2,.68),e.stone(139,489,3.1,3.3,.68),e.stone(137,526,3.1,3.5,.68),e.line("M142 302Q121 333 95 356L105 375L86 378L81 415 M195 361L204 377Q177 402 146 423L134 434",[106,332,157,407],2.6,.47)},"clow-character-kaho":e=>{e.draw("M217 310C172 319 167 385 189 409C148 400 133 341 158 317Q181 290 217 310Z",e.ramp(151,328,186,356),0,.84),e.ellipse(162,344,13,19,e.ramp(154,322,165,361),2.8,.75,.15),e.wash(200,308,15,5,.17,.81,.8),e.stone(89,411,6,7),e.stone(87.5,488,6.6,8),e.wash(94,220,19,9,.23,.71,.6,-.52)},"clow-character-kerberos":e=>{e.draw("M138 309C111 290 132 276 139 290C152 277 164 292 138 309Z",e.ramp(126,285,150,303),0,.95),e.wash(132,290,4,5,.56,.72,.79),e.wash(89,269,33,8,.14,.81,.5,.69),e.wash(209,261,37,8,.2,.83,.52,-.63),e.wash(206,538,23,17,.14,.83,.58,-.76)},"sakura-character-yukito":e=>{e.ellipse(162,306,11.1,11.7,e.ramp(150,302,174,310),0,.95),e.silk("M154 319L161 321L155 355L149 349L142 353Z M163 321L174 315L186 351L178 343L175 355Z",[146,334,180,328],.59),e.line("M121 284L92 333L119 344 M182 292L210 325L203 337L224 353 M86 374L137 428",[102,309,171,402],1.6,.38),e.stone(139,454,2.6,2.9,.65),e.stone(136,486,2.5,2.7,.65),e.stone(132,527,2.6,3.1,.65)},"sakura-character-nakuru":e=>{e.wash(203,154,8,6,.12,.86,.88,.52),e.line("M183 131Q187 144 199 149 M208 161Q212 168 222 171",[186,139,217,168],2.1,.78),e.wash(198,393,13,60,.19,.81,.42,.08),e.wash(106,410,13,42,.16,.77,.37,.08),e.line("M135 359L148 440L131 510L117 563",[127,376,141,495],2,.32)},"sakura-character-spinel-sun":e=>{e.wash(102,303,50,11,.16,.8,.45,.622),e.wash(106,336,34,3.2,.2,.73,.25,.05),e.wash(106,356,35,9,.18,.82,.42,-.39),e.wash(213,313,11,2.7,.18,.72,.39,-.79),e.draw("M195 344C187 341 174 339 175 331Q175 323 187 324Q195 313 201 320C205 325 200 336 195 344Z",e.ramp(176,332,202,322,.12,.86),0,.95),e.wash(181,331,3.4,5.5,.38,.73,.8,-.31)},"sakura-character-eriol":e=>{e.ellipse(181,397,37,46,e.ramp(145,370,210,430),0,.68,.17),e.ellipse(181,397,39,48,e.ramp(197,354,164,445),2.4,.72,.17),e.line("M165 303L189 302 M170 328L195 326 M191 448L193 457",[166,304,197,436],3,.67),e.wash(195,469,8,12,.21,.68,.59),e.line("M187 510L188 489Q193 475 203 485Q206 488 207 508",[185,493,207,500],3.4,.65)},"sakura-character-clow":e=>{e.line("M117 309C82 319 56 380 87 437 M190 323C244 351 230 439 174 459",[82,321,217,416],6.1,.84),e.silk("M148 273L163 280L159 351L141 349L139 320Z",[143,309,162,314],.5),e.line("M143 283L169 285 M140 313L167 316 M143 354L169 356",[140,283,167,353],2.3,.83),e.wash(194,371,5,16,.78,.25,.6,.45)},"sakura-character-sakura":e=>{e.ellipse(152.5,330,29.2,29.4,e.ramp(127,311,178,348),2.8,.85),e.silk("M152 305L160 322L177 325L164 337L167 351L152 345L139 351L141 336L129 326L146 322Z",[137,311,165,340],.95),e.line("M151 442V537",[147,446,153,446],3.3,.57),e.wash(116,317,9.5,6,.12,.77,.56,.36),e.wash(191,316,10,6,.13,.74,.56,-.34)}};function nr(e,t,a){let r=ci[t];return r?(e.save(),e.scale(480/300,1058/696),r(new Ae(e,a)),e.restore(),!0):!1}var lr={rays:"M65 203L240 490L410 203 M55 408L240 490L425 408 M72 805L240 490L408 805 M73 627L240 490L407 627 M160 80L240 490L320 80",veil:"M77 220Q366 109 360 440T88 833 M404 224Q111 133 119 452T398 818 M96 350Q240 803 390 350",tide:"M47 215Q210 296 278 183T435 205 M43 533Q210 607 278 490T433 522 M77 754Q165 838 243 749T410 776",arc:"M80 347Q240 36 401 347 M59 568Q240 208 427 568 M64 840Q240 430 418 840 M101 873Q240 663 375 873",orbit:"M80 387Q405 187 380 466T81 710 M409 314Q75 316 126 694T389 678 M56 567Q170 148 391 144",spire:"M76 303L240 108L404 303 M76 659L240 465L404 659 M82 884L240 710L398 884 M80 804L240 140L400 804",shards:"M80 283L196 190L133 340L355 158L271 325L413 221 M49 693L211 555L142 721L352 560L274 724L403 631 M90 870L390 759",vine:"M103 881C350 637 69 470 129 238Q169 153 285 141 M411 782C120 499 456 331 287 118 M75 342C160 422 190 760 390 841",ribbon:"M60 260C408 5 440 340 216 470S60 988 415 755 M420 293C69 53 51 414 240 507S388 998 77 763",ring:"M63 362A177 177 0 1 1 417 362A177 177 0 1 1 63 362 M62 637A178 178 0 1 1 418 637A178 178 0 1 1 62 637",steps:"M79 214H185V324H294V220H401 M82 446H157V537H324V452H398 M85 777H160V661H320V778H411",fall:"M87 388L203 87 M124 693L369 87 M303 621L417 346 M67 890L291 317 M212 900L410 419 M329 896L409 708"},cr={windy:["veil","M3 14H24C34 14 33 1 23 4L20 7 M7 21H31Q42 20 36 12 M3 28H20Q28 28 23 36L18 37"],watery:["tide","M20 2C15 11 9 16 11 22Q20 34 29 22C31 16 25 11 20 2Z M6 22Q-7 32 20 35Q47 32 34 22"],firey:["rays","M20 2Q23 16 9 14L8 9Q-4 26 16 37Q12 26 22 22Q29 24 24 37Q48 27 30 10L28 17Q29 8 20 2Z"],earthy:["spire","M2 34L17 6L25 22L30 14L39 34Z M11 18L17 22L21 16 M16 34L25 22"],light:["rays"],dark:["veil"],fly:["arc"],sword:["spire"],time:["ring"],mirror:["veil"],nothing:["orbit"],nameless:["ribbon"],hope:["arc"],flower:["vine","M20 12C5 -4 35 -4 20 12C32 -4 48 21 27 19C47 22 32 46 24 26C31 45 5 43 15 25C5 43 -8 17 12 19C-8 15 10 -3 20 12Z"],return:["orbit"],erase:["fall"],storm:["orbit"],shield:["spire"],shadow:["veil"],illusion:["ring"],freeze:["spire","M20 1L34 15L20 39L6 15Z M6 15H34 M20 1L15 15L20 39L25 15Z"],create:["vine"],dream:["veil"],wood:["vine","M5 35Q0 7 37 3Q38 39 5 35Z M2 39L29 12 M16 25V15M16 25H26"],thunder:["shards","M29 0L4 23H17L10 40L36 15H23Z"],snow:["arc","M20 0V40 M3 10L37 30 M3 30L37 10 M14 4L20 10L26 4 M14 36L20 30L26 36 M4 17L11 15L9 8 M36 23L29 25L31 32"],arrow:["fall"],song:["tide"],glow:["rays"],twin:["ribbon"],silent:["veil"],shot:["rays"],rain:["fall","M20 1C17 10 7 16 7 25A13 13 0 1 0 33 25C33 16 23 10 20 1Z M13 23Q11 30 18 32"],power:["rays"],mist:["tide","M2 12Q11 5 20 12T38 12 M7 20Q15 14 23 20T37 20 M2 28Q11 21 20 28T38 28"],maze:["steps"],jump:["arc"],fight:["shards"],cloud:["arc"],sleep:["veil"],through:["steps"],sand:["tide","M1 27L16 10L33 29 M19 16L24 10L39 27M1 34Q12 28 21 34T39 34"],dash:["fall"],voice:["tide"],wave:["tide","M0 32C21 33 10 2 34 10C13 13 36 35 40 30 M9 36Q19 36 23 25Q25 33 34 36"],sweet:["ribbon"],move:["steps"],loop:["ribbon","M20 20C-4 -16 -4 56 20 20C44 -16 44 56 20 20Z"],lock:["spire"],little:["ring"],float:["arc"],change:["ribbon"],bubbles:["orbit","M3 25A12 12 0 1 0 27 25A12 12 0 1 0 3 25 M23 9A7 7 0 1 0 37 9A7 7 0 1 0 23 9 M8 24Q9 19 14 19"],big:["rays"],libra:["spire"]};var fi=[[110,318,354,354,354,354],[120,305,365,374,374,374],[150,278,330,374,374,374],[180,259,308,371,374,374],[210,249,296,355,374,374],[240,246,291,341,374,374],[300,255,293,333,374,374],[330,259,296,333,374,374],[360,258,297,333,374,374],[390,245,290,329,374,374],[420,221,270,319,367,374],[450,183,228,291,350,374],[480,155,194,252,319,374],[510,142,176,224,287,353],[540,138,169,211,264,325],[570,137,166,207,250,299],[600,135,165,205,243,285],[630,129,164,205,242,276],[660,111,157,203,243,269],[678,95,144,198,240,267],[690,95,132,191,237,266],[720,95,98,164,220,262],[750,95,95,126,189,248],[780,95,95,100,156,224],[810,95,95,95,135,188],[840,95,95,95,126,172],[874,95,95,95,121,167],[892,114,114,114,119,165]],di=[[128,289,342,376,376,376],[150,269,321,375,375,375],[180,257,306,354,375,375],[210,252,298,341,375,375],[240,253,295,332,375,375],[270,258,297,330,375,375],[300,264,299,330,375,375],[330,261,300,331,375,375],[360,251,293,330,375,375],[390,227,275,321,374,375],[420,190,232,297,358,375],[450,162,203,262,333,375],[480,149,188,237,292,359],[510,143,179,219,268,332],[540,144,175,212,255,306],[570,145,176,210,247,290],[600,138,174,209,245,282],[630,121,163,211,245,274],[650,101,150,205,244,271],[660,101,143,202,244,269],[690,101,111,175,230,267],[720,101,101,139,204,254],[750,101,101,113,168,229],[780,101,101,102,145,202],[810,101,101,101,133,181],[840,101,101,101,130,171],[864,101,101,101,130,169]];function pi(e,t){let a=e?fi:di,r=0;if(t<a[0][0]||t>a[a.length-1][0])return;for(;a[r+1][0]<t;)r++;let i=a[Math.max(0,r-1)],o=a[r],s=a[r+1],l=a[Math.min(r+2,a.length-1)],n=s[0]-o[0],c=(t-o[0])/n,d=[];for(let f=1;f<=5;f++){let p=(s[f]-i[f])/(s[0]-i[0]),m=(l[f]-o[f])/(l[0]-o[0]),h=o[f]+(s[f]-o[f])*c*c*(3-2*c)+n*c*(1-c)*((1-c)*p-c*m);d.push(Math.max(d[f-2]??0,Math.min(Math.max(o[f],s[f]),Math.max(Math.min(o[f],s[f]),h))))}return d}var fr=new Map,ft=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function dr(e){let t=e.star,a=t?1078:1058,r=fr.get(t);if(!r){r=document.createElement("canvas"),r.width=148,r.height=400;let i=r.getContext("2d");if(!i)return;let o=i.createImageData(r.width,r.height);for(let s=0;s<r.height;s++){let l=101+s*2,n=pi(t,l);if(!n)continue;let c=ft((l-(t?110:128))/45)*ft(((t?892:864)-l)/28);for(let d=0;d<4;d++){let f=n[d],p=n[d+1];if(!(p-f<7))for(let m=Math.ceil((f-89)/2);m<r.width;m++){let h=89+2*m;if(h>=p)break;let g=(h-f)/(p-f),x=.16+.125*d+.25*g+.067*(l/a-.5),k=c*ft((Math.min(h-f,p-h)-1.5)/6)*ft((p-f-7)/18),w=(s*r.width+m)*4;o.data[w+1]=255*x,o.data[w+2]=255,o.data[w+3]=k*160}}}i.putImageData(o,0,0),fr.set(t,r)}e.ctx.drawImage(r,88,100*1058/a,296,800*1058/a)}function pr(e){e.draw("M182 444C180 409 214 405 237 445C260 400 293 405 296 445Q275 463 275 487L250 497L223 493L199 488L191 470L201 446Z",e.ramp(193,410,279,494,.15,.87),0,.83),e.wash(207,426,21,11,.13,.53,.8,-.42),e.wash(269,428,14,10,.46,.81,.71,.28),e.silk("M109 112Q133 148 192 163L222 206L203 222L165 199Q121 174 109 112Z M367 111Q347 153 275 167L254 206L276 220L317 199Q357 169 367 111Z",[148,139,171,208],.49),e.line("M186 455Q150 496 169 572 M157 501Q156 608 222 674 M176 553Q203 631 259 684 M313 443Q328 409 287 342 M327 433Q346 403 305 355",[145,511,314,374],3.5,.53),e.draw("M238 251L245 261L258 263L249 271L251 283L238 278L225 282L228 270L219 263L232 261Z",e.ramp(222,254,255,283),0,.81),e.line("M140 154Q159 182 187 187 M134 165Q158 196 184 200 M337 156Q314 182 289 190 M344 166Q327 190 296 200",[138,161,333,195],2.8,.49),e.wash(141,201,32,10,.13,.62,.39,.52),e.wash(336,201,32,10,.14,.65,.39,-.52),e.stone(239,410,6,6,.76)}var ur={mirror:e=>{let t=e.star,a=t?"M190 457 Q208 436 236 437 Q267 437 285 459 L296 515 Q280 553 236 554 Q195 553 179 518 Q187 493 190 457Z":"M184 450 Q205 430 229 430 Q255 430 274 451 Q274 504 286 523 Q266 558 231 558 Q194 558 172 522 Q179 493 184 450Z";e.draw(a,.5),e.line(t?"M191 450 Q231 414 283 450 M177 524 Q196 558 236 558 Q279 558 298 523":"M184 446 Q227 409 275 447 M172 528 Q194 562 232 562 Q265 562 286 528",[177,449,278,547],t?3.1:1.8),t?(e.draw("M240 256L248 274L240 287L232 274Z",e.ramp(232,256,248,286)),e.line("M165 315L192 371 M192 322L166 369 M316 318L289 374 M286 319L314 375 M154 416L183 473 M190 416L151 475 M287 423L326 477 M319 420L289 475",[161,305,307,472],4.2,.82),e.silk("M119 135L157 212L166 303L148 354L126 257Z M364 121L358 244L337 308L318 284L326 206Z",[134,206,331,259],.54)):(e.stone(237,274,21,22),e.line("M115 102L147 176L159 241 M360 117L329 201L318 269 M127 140L132 160L137 139 M297 160L300 184",[100,245,357,130],4),e.line("M183 566L181 589 M233 649L232 661 M205 701L203 714 M217 739L215 767 M320 643L322 668 M311 580L313 596",[179,570,285,785],4)),e.wash(t?240:231,699,59,160,.24,.82,.53,.02)},shield:e=>{let t=e.star,a=t?[["M114 465C108 412 155 388 199 346Q293 260 325 127Q326 89 344 116Q376 244 248 343Q146 410 114 465Z",[254,249,304,280]],["M153 417Q190 389 248 348Q330 284 355 205Q386 150 363 294Q323 371 237 397Q201 401 200 394Q167 399 153 417Z",[275,300,326,358]],["M205 403Q284 407 353 334Q389 282 380 338Q357 402 238 430Q221 415 184 422Z",[272,373,292,423]],["M210 427Q288 449 366 395Q382 392 351 443L297 481Q269 465 220 451Z",[266,421,270,469]],["M220 454Q264 460 294 483Q316 499 363 480Q348 520 304 528Q263 525 221 487Z",[273,467,245,516]],["M213 493Q286 547 328 524Q362 547 321 569Q268 596 220 542Z",[280,527,265,574]],["M193 506Q217 509 227 554Q252 599 276 594Q263 576 294 581Q312 625 284 633Q237 645 218 574Z",[233,542,294,616]],["M153 512Q193 509 208 582C238 703 292 760 239 783Q256 764 231 751Q239 634 153 512Z",[196,648,253,628]]]:[["M127 473C117 330 287 307 327 139Q335 104 341 98C373 201 287 310 210 363Q144 406 127 473Z",[260,260,304,289]],["M151 425Q205 373 262 328Q318 275 363 184Q386 306 289 365Q239 404 216 391Q184 398 151 425Z",[277,291,327,346]],["M189 417Q208 392 247 399Q318 380 367 315Q374 401 291 419Q264 433 231 419L209 422Z",[281,370,302,423]],["M207 425C275 449 333 406 365 391Q354 433 299 477Q252 451 220 448Z",[281,416,282,469]],["M223 452Q264 460 302 482Q325 491 352 478Q308 570 218 481Z",[275,468,254,514]],["M214 487Q285 541 324 521C362 513 344 574 295 569Q248 560 230 536Z",[266,517,256,559]],["M190 509Q220 504 233 549Q284 629 282 585Q319 572 292 623Q236 657 207 538Z",[235,558,278,615]],["M157 509Q197 506 218 580C247 701 287 758 236 778Q251 754 228 748Q227 628 157 509Z",[194,641,242,622]]];for(let[s,l]of a)e.silk(s,l,.76);let r=t?167:176,i=t?463:458;e.ellipse(r,i,36,36,e.ramp(r-34,i+32,r+25,i-27),6,.82),e.stone(r,i,30.2,30.4);let o=t?"M96 84L211 399 M96 300L159 367 M157 614L375 263 M160 604L378 822 M96 687L315 639L377 662 M97 847L186 766 M254 793L304 884":"M112 87L221 396 M104 285L171 367 M171 607L371 261 M174 596L375 806 M102 688L207 658 M315 624L371 648 M107 856L187 737 M267 796L301 882";e.draw(o,0,9),e.line(o,[176,111,281,839],4.2,.94)},nothing:e=>{e.silk("M102 82Q145 111 202 136Q217 169 231 181Q196 171 163 206L152 198L166 192Q136 187 126 165L151 167Q118 158 113 124L153 145Q114 130 102 82Z",[174,112,140,193],.85),e.silk("M373 80Q363 126 326 145L364 125Q355 153 326 165L351 163Q350 180 313 190L326 197L312 204Q283 174 250 181Q271 168 276 137Z",[301,129,333,202],.85),e.stone(239,236,11.8,15.6),e.stone(240,375,12,14,.75),e.silk("M145 360Q183 359 199 349L224 361L222 377Q197 390 177 373Z M255 359L278 349Q310 360 332 360Q299 386 260 379Z",[158,372,328,360],.85),e.silk("M201 387L235 394Q228 548 220 600L202 616L193 573Q196 656 170 616L168 556L144 577Q180 489 201 449Z M244 395L277 390L280 448L332 581L316 583L315 621L291 614L282 553L276 616L262 606Z",[171,460,315,463],.6),e.silk("M138 686L167 628L188 814L164 875L105 850L107 770Z M225 613L240 676L258 613L280 625L306 862Q229 840 175 866Z M309 644L342 690L341 614L377 851L320 855Z",[139,741,322,718],.53),e.wash(144,526,23,55,.35,.8,.55,.52),e.wash(340,534,30,64,.25,.86,.49,-.5)},hope:pr,nameless:e=>{e.draw("M159 405C130 333 208 301 230 365C251 301 335 344 303 410C265 470 242 511 232 566Q219 480 181 443Q215 405 201 393Q192 379 159 405Z",.52),e.silk("M159 188Q174 164 222 171L237 214L245 179Q315 204 370 304L332 276L319 259L328 290Q251 223 166 201Z",[273,174,214,247],.9),e.silk("M336 275L373 312L373 456L351 481L347 428L338 482L302 528Q342 437 334 378L314 403Q332 330 320 312Z M352 485Q313 590 264 634Q276 577 319 477Z M355 509Q311 619 268 711Q251 651 355 509Z",[301,414,369,439],.82),e.silk("M110 478Q173 377 200 394Q212 407 179 438L172 457L144 522L141 474L125 514Z M123 519C95 663 170 718 180 767L139 691L121 651L118 697Q99 585 123 519Z M148 516Q151 688 250 782L273 829Q141 712 136 575Z M166 505Q179 685 323 800Q153 704 166 505Z",[123,520,209,497],.88),e.draw("M201 285L216 302L232 274L247 302L259 287L254 318H208Z",e.ramp(202,286,263,310),0,.84),e.stone(196,277,5),e.stone(232,265,5),e.stone(263,278,5)},light:e=>{let t=e.star?402:395,a=e.star?344:343,r=e.star?671:674;e.ellipse(238,t,11,11,e.ramp(231,t-8,247,t+7,.29,.54),0),e.glint(234,t-4,6,.42),e.draw(e.star?"M130 677 Q132 644 171 655 Q185 666 172 674 M164 696 Q143 675 162 665":"M129 680 Q130 652 160 660 Q187 670 166 683 M161 703 Q139 692 159 673",e.ramp(128,664,183,702,.04,.28),3.7),e.ellipse(a,r,15,15,e.ramp(a-14,r-4,a+13,r+13,.72,.98),0),e.glint(a-5,r-4,11,.89),e.ellipse(a,r,15,15,e.ramp(a-16,r,a+16,r),1.9,.86)},dark:e=>{let t=e.star?409:403,a=e.star?152:149;e.wash(a,665,23,23,.09,.41,.94),e.glint(a,665,9,.11),e.ellipse(238,t,5,15,e.ramp(238,t-13,238,t+13,.4,.6),0,.92);for(let r of[-46,-26,26,46])e.stone(238+r,Math.abs(r)===46?t-29:t-11,3,5,.86);e.draw(e.star?"M309 662 Q320 636 346 649 Q324 645 323 668Z M327 685 Q351 696 362 680 Q354 698 335 698Z":"M300 660 Q312 637 341 646 Q320 645 315 667Z M319 685 Q340 696 354 679 Q346 697 330 697Z",e.ramp(299,673,361,653,.75,.94),0,.82)},fly:e=>{let t=e.star,a=t?"M184 827 C250 778 336 690 362 621 M138 783 C215 735 311 618 353 519 M183 669 C248 620 345 492 351 307":"M193 821 Q290 747 356 597 M147 783 Q235 727 347 524 M186 666 Q334 529 346 291";e.draw(a,e.ramp(0,831,0,363,.03,.6),4,.92),e.draw(t?"M209 290 Q243 248 282 221 M188 284Q213 237 218 205 M165 302Q175 221 149 166":"M227 261 Q266 208 300 189 M205 268Q225 223 224 184 M174 312 Q166 206 143 131",e.ramp(0,317,0,129,.73,.98),3.7),e.glint(t?191:195,t?370:358,5,.68)},jump:e=>{let t=e.star,a=236,r=t?833:825;e.ellipse(a,r,9.4,9.4,e.ramp(227,r-7,244,r+9,.04,.16),0,.91),e.glint(a-3,r-4,4.4,.076),e.draw(t?"M248 826 L302 790 Q311 781 298 779":"M281 797L310 782 Q323 774 309 771",e.ramp(245,824,312,778,.095,.17),t?2.85:1.25,.9),e.draw(t?"M298 779 C249 777 164 794 136 785 Q119 783 147 766":"M309 771 C268 764 201 785 133 787 Q128 785 154 767",e.ramp(305,781,137,781,.17,.29),3.65),e.draw(t?"M147 766 C218 719 317 700 344 665 Q380 616 301 566":"M154 767 C218 724 340 687 355 654 Q370 611 299 561",e.ramp(161,763,317,567,.29,.53),5.1),e.draw(t?"M170 379 Q143 321 111 291 M146 395 Q126 384 111 366 M293 398 Q326 327 354 289 M314 413 L358 361":"M182 380 Q153 325 119 287 M156 387 L116 352 M301 384 Q328 312 355 270 M329 366 L361 341",e.ramp(0,430,0,270,.51,.72),3.45,.87),e.draw(t?"M219 304 Q169 197 113 129 M254 310 Q321 175 364 120":"M222 299 Q173 187 110 104 M259 306 Q310 165 371 101",e.ramp(0,305,0,101,.69,.965),3.5,.9),e.glint(t?207:213,t?341:332,3.8,.77)},windy:e=>{let t=e.star;e.stone(t?237:242,t?250:213,t?5:4,t?10:13),e.line(t?"M133 826 C90 654 146 452 278 309 M295 329 Q397 237 352 153 M335 816 C380 642 322 461 213 355":"M174 792 C83 562 147 411 299 243 M298 242 Q336 149 355 125 M318 802 C407 525 346 420 202 282",[216,812,300,140],3.8,.82),e.wash(219,t?598:573,60,224,.08,.71,.79,-.54),e.wash(286,t?470:448,45,129,.25,.79,.65,.47),e.wash(152,t?217:186,38,93,.56,.95,.68,-.59),e.wash(323,t?211:176,32,95,.6,.93,.72,.55)},watery:e=>{let t=e.star;t?e.stone(239,230,13,13):(e.stone(239,205,6,9),e.stone(218,220,4,7),e.stone(260,220,5,7)),e.wash(t?250:248,t?700:693,60,150,.66,.08,.92,-.18),e.wash(t?274:268,t?421:398,41,130,.26,.74,.85,.56),e.wash(240,t?802:797,100,42,.5,.07,.75,-.27),e.line(t?"M127 258Q181 143 225 218 M250 217Q297 143 358 259":"M140 173Q163 106 207 162 M268 161Q334 109 351 185",[143,178,354,229],2.3,.64)},firey:e=>{let t=e.star;e.stone(t?240:239,t?273:219,6,10),e.wash(191,t?535:500,56,242,.32,.83,.85,.3),e.wash(294,t?526:476,62,200,.13,.78,.85,.28),e.wash(240,t?765:725,57,110,.17,.52,.9,.09),e.line(t?"M111 291Q126 351 169 411 M196 474Q142 611 178 690 M302 480Q253 574 277 650":"M125 302Q135 329 163 362 M180 470Q134 598 162 663 M280 427Q227 537 239 616",[206,699,285,304],3.7,.7)},earthy:e=>{e.star?(e.wash(239,199,43,33,.6,.94,.98),e.wash(239,448,119,64,.69,.93,.81)):(e.wash(239,352,35,32,.78,.4,.88),e.stone(240,349,6));for(let t of[147,336])e.wash(t,e.star?335:340,55,52,.18,.8,.9),e.wash(t,e.star?636:627,30,183,.1,.75,.84);e.wash(239,e.star?698:710,51,185,.39,.9,.62)},bubbles:e=>{let t=e.star?[[242,373,21],[280,599,14],[196,663,23],[321,738,29],[362,708,12],[291,777,11],[293,833,14]]:[[239,358,17],[337,153,20],[351,193,12],[278,579,12],[196,650,21],[311,721,27],[286,760,10],[285,819,11],[353,690,8]];for(let[a,r,i]of t){let o=.87-(r-120)/1020;e.ellipse(a,r,i-1,i-1,e.ramp(a-i,r-i,a+i,r+i,o-.11,o+.11),Math.min(3,i*.24),.86),e.wash(a-i*.31,r-i*.37,i*.58,i*.49,o,o+.08,.92)}e.wash(245,e.star?692:673,48,104,.14,.46,.68,.19)},wood:e=>{let t=e.star?[[142,710],[204,675],[183,601],[250,596],[315,524],[339,403],[182,441],[134,336],[317,225]]:[[139,751],[209,670],[169,606],[244,590],[305,548],[338,407],[186,455],[141,351],[322,203]];for(let[a,r]of t){let i=.9-r/1e3;e.wash(a,r,13,32,i,i+.19,.95,.46)}e.wash(236,e.star?253:251,33,19,.6,.92,.82),e.wash(239,542,84,197,.74,.38,.55,.39)},sword:e=>{let t=e.star;e.stone(t?239:240,t?365:357,6.8,6.8),e.line(t?"M241 382L238 481 M239 524L237 608 M238 648L238 821 M167 368L222 366 M256 366L309 368":"M239 372L239 472 M239 508V558 M239 624L239 816 M160 356Q195 372 216 357 M264 354L306 364",[235,827,240,264],4.4),e.wash(t?222:221,t?317:312,22,42,.45,.83,.99)},time:e=>{let t=e.star,a=t?171:175,r=t?362:346,i=t?547:538;e.ellipse(a,r,41,7,e.ramp(133,r,214,r),3.5,.96),e.ellipse(a,i,39,6,e.ramp(136,i,214,i),2.4,.81);for(let o of[-1,1]){let s=a+o*(t?30:31);e.line("M"+s+" "+(r+14)+"V"+(i-11),[s,r,s,i],3.4)}e.silk(t?"M155 378H189L177 450L188 539H155L168 455Z":"M157 362H193Q193 426 179 437Q195 471 193 529H157Q153 464 171 441Q153 427 157 362Z",[154,442,192,446],.91),e.wash(314,680,37,159,.2,.7,.59,-.11)},libra:e=>{let t=e.star,a=t?545:535,r=t?181:188;e.line(t?"M236 212V286 M169 338V480 M303 338V644":"M237 199V277 M172 351V469 M305 321V631",[180,232,302,644],1.95),e.stone(236,t?318:304,13),e.ellipse(305,t?695:688,39,40,e.ramp(272,658,335,722,.53,.95),0,.89),e.ellipse(305,t?695:688,42,42,e.ramp(263,679,342,698),2.5),e.wash(r-47,a,13,36,.12,.38,.96),e.line(t?"M222 502C170 452 94 554 164 593Q193 614 224 566":"M227 495C149 454 103 568 180 589Q216 594 227 573",[127,517,208,552],2.7,.78)},return:e=>{e.star?(e.silk("M299 372H326L318 455L326 536H298L306 454Z",[299,397,326,403],.91),e.line("M277 378V536 M343 377V535 M277 458H341",[300,531,313,388],3.2),e.wash(151,654,51,184,.71,.2,.73,.14)):(e.ellipse(315,414,39,95,e.ramp(276,374,360,430),0,.88,.097),e.ellipse(315,414,44,100,e.ramp(318,312,315,516),2.5,.96,.097),e.wash(165,607,53,192,.8,.16,.68,.14))},create:e=>{let t=e.star;e.line(t?"M174 245L324 218V767L175 785Z M342 213V770":"M169 315L303 227V637L169 718Z M321 221V642",[156,742,334,230],3.4),e.silk(t?"M236 389L247 487L309 497L245 518L235 715L227 520L169 508L226 488Z":"M227 342L238 456L296 425L234 477L222 660L218 486L173 511L217 462Z",[197,415,251,433],.97),e.wash(t?238:227,t?500:465,69,69,.7,.47,.72)},dream:e=>{let t=e.star;e.wash(238,t?214:198,65,46,.85,.56,.81),e.wash(240,t?408:417,103,24,.41,.08,.79),e.wash(237,t?654:660,68,195,.51,.89,.69)},flower:e=>{let t=e.star,a=t?246:241,r=t?744:725;e.wash(a,r,46,47,.18,.36,.98);for(let i=0;i<7;i++){let o=(i+.18)*Math.PI*2/7;e.wash(a+75*Math.cos(o),r+71*Math.sin(o),46,26,.32+.053*i,.2,.75,o)}e.wash(t?244:232,t?270:280,23,15,.85,.68,.95),e.wash(242,t?454:447,73,36,.88,.32,.66)},erase:e=>{e.star?(e.stone(300,422,9,12),e.stone(185,779,22),e.stone(276,819,15),e.wash(203,196,98,33,.1,.84,.57,.65),e.wash(211,630,104,62,.3,.83,.68,.5)):(e.stone(294,410,7),e.stone(126,667,10),e.stone(309,780,10),e.wash(208,223,84,38,.11,.8,.73,.66),e.wash(289,530,41,118,.8,.22,.72,.14),e.wash(214,680,91,29,.11,.61,.82,.74))},storm:e=>{let t=e.star;e.stone(237,t?458:465,8),e.stone(238,t?678:684,7),e.wash(248,t?231:222,87,62,.63,.87,.71),e.wash(174,t?702:714,49,66,.19,.55,.8),e.wash(303,t?701:714,49,66,.43,.79,.8),t||(e.stone(159,714,15),e.stone(312,717,15))},shadow:e=>{let t=e.star;e.wash(240,t?226:207,65,33,.69,.92,.91),e.wash(155,t?421:414,24,107,.22,.74,.96,-.04),e.wash(321,t?436:414,24,123,.78,.13,.92,.09),e.wash(189,802,34,93,.2,.43,.82,-.28),e.wash(283,802,32,94,.24,.41,.87,.26)},illusion:e=>{let t=e.star;e.wash(238,t?343:331,35,36,.84,.59,1),e.wash(237,t?535:521,74,72,.54,.08,.81),e.wash(239,t?827:819,38,41,.19,.55,.93);for(let a of[155,322])e.wash(a,t?177:166,54,39,.3,.83,.62),e.wash(a,t?610:608,47,39,.68,.22,.64)},freeze:e=>{let t=e.star;e.silk(t?"M193 584L278 458L218 659L135 717Z M295 486L291 652L168 777Z M321 556L350 684L273 814Z":"M200 537L282 434L194 623L152 641Z M281 509L281 638L191 787Z M323 562L342 692L270 808Z",[183,558,331,614],.82),e.wash(198,t?199:195,44,15,.81,.93,.85,-.17),e.wash(308,t?209:208,72,23,.13,.35,.84,-.52)},thunder:e=>{let t=e.star;e.wash(201,t?444:436,69,110,.31,.61,.85,-.31),e.wash(217,t?655:646,97,64,.22,.91,.81,-.59),e.wash(279,t?236:215,86,14,.5,.9,.97,-.71),e.glint(t?181:185,t?712:705,9,.87)},snow:e=>{let t=e.star;e.stone(240,t?250:227,t?9:7,t?12:14),e.stone(240,t?395:370,5,8),e.wash(241,t?689:655,53,169,.73,.09,.84,-.11);for(let a of[176,304])e.wash(a,t?286:272,39,47,.38,.76,.8)},arrow:e=>{let t=e.star;e.stone(t?239:240,t?376:366,11),t&&e.stone(237,220,20),e.wash(240,t?686:670,14,136,.51,.91,.88),e.wash(t?171:170,t?538:527,39,10,.16,.57,.96,-.51),e.wash(t?304:302,t?539:527,37,10,.36,.77,.96,.52),e.wash(240,t?773:752,24,22,.17,.37,.91)},song:e=>{let t=e.star;e.wash(t?220:222,t?267:295,26,21,.81,.41,.97),e.wash(237,t?622:614,62,206,.08,.7,.8),e.wash(t?144:143,t?374:395,27,105,.45,.83,.64,.2),t||e.wash(283,167,110,26,.65,.14,.85,-.45)},glow:e=>{e.star?(e.wash(301,218,44,44,.91,.38,1),e.wash(339,613,92,85,.6,.13,.98),e.wash(204,695,26,96,.18,.41,.68,.47)):(e.wash(344,145,40,41,.93,.46,1),e.wash(321,429,88,81,.62,.11,.99),e.wash(208,644,22,140,.17,.38,.65,.31))},twin:e=>{let t=e.star;for(let[a,r]of t?[[114,196],[350,243],[121,749],[367,802]]:[[108,207],[342,246],[138,777],[363,822]])e.stone(a,r,11);e.wash(t?244:212,339,32,71,.16,.5,.94,-.13),e.wash(t?227:264,680,34,83,.91,.54,.94,.15)},silent:e=>{let t=e.star;e.stone(239,t?247:226,8),e.stone(239,t?500:456,10),e.wash(240,t?347:323,98,48,.19,.65,.8,.04),e.wash(t?198:206,753,51,129,.45,.88,.66,-.17)},shot:e=>{let t=e.star;e.wash(t?178:159,256,54,87,.29,.78,.76,-.4),e.wash(264,t?641:639,30,127,.2,.73,.85,.21),e.wash(t?239:215,t?804:817,52,27,.6,.92,.85,-.41),e.stone(t?324:328,t?508:491,18)},rain:e=>{let t=e.star;e.stone(238,t?316:309,6,11),e.wash(239,t?600:591,23,38,.62,.19,.98),e.wash(232,740,79,23,.29,.7,.69),e.wash(t?168:162,527,32,99,.19,.68,.65),e.wash(t?309:308,527,32,99,.72,.33,.65)},power:e=>{let t=e.star,a=t?243:238,r=t?304:317;for(let i of[-30,0,30])e.stone(a+i,r,i?7:13);e.stone(a,t?465:477,9),e.wash(238,t?571:581,75,23,.53,.22,.94),e.wash(239,722,99,52,.17,.73,.83)},mist:e=>{let t=e.star;if(e.stone(239,t?245:236,6,9),e.wash(188,t?559:542,32,138,.13,.78,.92,-.26),e.wash(290,t?515:519,28,156,.81,.21,.82,.32),t)for(let[a,r]of[[149,579],[330,605],[211,682],[310,755],[141,734],[242,791]])e.stone(a,r,11);else e.wash(274,692,49,111,.13,.53,.83,.21)},maze:e=>{let t=e.star;e.wash(239,t?790:796,113,22,.07,.39,.91),e.wash(t?326:153,t?625:697,18,83,.31,.72,.93),e.wash(236,t?497:515,106,18,.71,.35,.89),e.wash(t?323:317,t?224:271,54,14,.45,.91,.84)},fight:e=>{let t=e.star,a=t?238:245,r=t?498:420;e.draw("M"+a+" "+(r-22)+"l10 22 -10 22 -10 -22Z",e.ramp(a-8,r+7,a+8,r-5),0,.95);for(let i of t?[138,337]:[171,321])e.wash(i,t?593:497,27,22,.17,.65,.88);e.wash(a,t?702:719,36,107,.13,.59,.76)},cloud:e=>{let t=e.star;e.wash(239,t?316:311,31,16,.84,.33,.99),e.wash(239,t?232:225,100,47,.45,.83,.86),e.wash(236,592,88,52,.64,.11,.87),e.wash(175,t?815:800,51,32,.21,.56,.78),e.wash(314,t?818:811,51,32,.36,.63,.73)},sleep:e=>{let t=e.star;if(e.wash(t?300:321,t?212:201,19,90,.87,.39,.88,.44),e.wash(t?232:230,383,22,20,.84,.59,.93),e.wash(248,t?562:571,29,101,.39,.68,.76),e.wash(t?321:322,t?526:510,21,19,.12,.68,.84),t)for(let[a,r]of[[139,612],[175,682],[150,772],[285,711],[317,592]])e.wash(a,r,12,15,.25,.76,.94)},through:e=>{let t=e.star;e.wash(t?228:231,t?285:272,8,8,.81,.24,.94),e.wash(t?284:265,t?725:717,30,115,.6,.18,.83,-.24),e.wash(t?180:187,t?533:507,72,37,.21,.84,.84,.53),e.wash(306,t?225:221,24,16,.22,.57,.76,.36)},sand:e=>{let t=e.star;e.stone(t?237:243,t?246:230,7,10),e.wash(193,t?561:526,64,24,.88,.4,.81),e.wash(311,t?653:676,107,48,.2,.72,.89,-.49),e.wash(243,t?784:756,33,85,.8,.29,.67)},dash:e=>{let t=e.star;e.wash(t?227:220,t?633:606,10,16,.35,.73,.99),e.wash(t?198:205,t?775:764,15,80,.28,.09,.9,t?.18:.47),e.wash(281,t?480:473,22,76,.5,.8,.87,.26),e.draw(t?"M212 207C116 200 130 303 221 303Q325 313 277 382":"M193 147C117 205 209 233 281 258Q371 273 312 366",e.ramp(185,211,317,322,.92,.55),5,.71)},voice:e=>{let t=e.star;t?e.stone(238,380,12):e.wash(233,344,48,16,.41,.82,.91),e.wash(291,t?470:463,84,48,.13,.83,.81,-.44),e.wash(221,t?679:692,32,122,.91,.41,.89,-.22),e.wash(301,634,20,123,.71,.31,.8,-.61)},wave:dr,sweet:e=>{let t=e.star;e.stone(t?236:238,t?264:251,7),e.wash(t?175:178,t?719:706,19,19,.86,.15,.96),e.wash(242,t?622:578,58,33,.2,.76,.84),e.wash(228,t?752:761,85,66,.6,.18,.65)},move:e=>{let t=e.star;e.stone(t?235:243,t?724:728,12,8),e.line(t?"M155 690Q113 654 161 492 M317 690Q374 640 311 470 M167 693H303":"M194 681Q120 571 178 468 M289 671Q359 562 303 455 M187 707H301",[141,630,338,695],3.2);for(let a of[168,312])e.wash(a,t?375:384,45,103,.23,.79,.89);e.wash(243,t?776:789,23,26,.36,.91,.86)},loop:e=>{let t=e.star;e.draw(t?"M193 772 C282 717 244 576 241 506 M221 444 C181 226 243 226 284 224":"M190 770 C291 733 266 584 256 489 M240 417 C214 309 255 252 306 232",e.ramp(188,740,292,214),13,.7),e.draw(t?"M167 770C75 582 408 390 316 248":"M154 757C108 528 404 391 333 227",e.ramp(330,216,149,758),7,.87)},lock:e=>{let t=e.star,a=t?240:234;e.line(t?"M171 426V342 C171 231 310 231 310 348V425":"M167 404V329 C167 223 301 223 301 327V407",[165,349,298,398],8,.92),e.ellipse(a,t?545:544,t?39:38,t?80:77,e.ramp(a-40,488,a+40,578),6,.81),e.wash(a,656,80,42,.87,.3,.76)},little:e=>{let t=e.star;e.stone(t?238:248,t?508:500,t?13:10),e.wash(147,t?361:327,35,148,.61,.94,.79),e.wash(279,702,79,68,.88,.08,.77),e.wash(300,t?214:211,30,75,.23,.74,.8,.46)},float:e=>{let t=e.star;e.wash(240,t?323:319,141,139,.25,.93,.95),e.wash(239,t?751:750,67,44,.65,.08,.87),e.line(t?"M233 223Q174 317 236 465 M270 222Q335 354 262 457":"M233 200Q141 325 226 452 M269 205Q350 320 262 459",[140,279,331,414],2.7,.76)},change:e=>{let t=e.star;e.stone(t?170:177,t?366:375,t?10:5),e.wash(t?217:202,t?297:309,56,122,.45,.91,.86,.88),e.draw(t?"M339 423C380 619 272 814 174 816Q95 799 148 736":"M342 402 C388 658 274 854 170 825 Q111 807 154 748",e.ramp(181,813,355,429),3.3,.78)},big:e=>{let t=e.star;e.stone(t?238:248,t?406:348,t?12:7,t?14:10),e.stone(t?237:236,t?665:617,10,12,.88),e.wash(308,t?696:694,42,155,.66,.12,.87,.07),e.wash(178,t?647:500,28,162,.23,.8,.8,t?-.27:.41)}},L0=Object.keys(ur);function mr(e,t,a){let r=ur[t];r&&(e.save(),r(new Ae(e,a)),e.restore())}var hr={windy:"M89 248C165 74 327 304 394 116 M92 649C170 491 282 631 393 449 M98 762C148 606 339 776 382 599 M92 835C152 885 338 797 393 704",watery:"M70 189Q154 128 213 177T408 153 M82 300Q114 340 140 300T210 300T290 300T366 300T431 300 M84 725Q132 681 180 725T276 725T372 725T468 725 M70 838Q148 771 227 827T401 790",firey:"M85 479Q150 431 113 352T156 168Q125 228 156 259T213 100 M375 575Q324 508 370 427T347 275Q363 318 335 355T314 163 M114 877Q146 817 118 777T140 591Q121 643 156 682T174 527 M349 892Q318 834 361 753T345 611Q347 680 323 677T302 575",earthy:"M81 302L142 201L165 232L242 87L327 218L362 182L407 292 M75 598L140 485L165 521L259 332L342 493L378 454L423 531 M78 811L145 712L201 755L263 631L388 803 M74 876L144 812L178 827L254 737L320 816L356 765L399 812"};function r1(e,t){if(typeof document>"u")return null;let a=e.replace(/^(clow|sakura)-/,""),r=cr[a],i=a.startsWith("character-");if(!i&&!r&&!hr[a])return null;let o=document.createElement("canvas");o.width=384,o.height=864;let s=o.getContext("2d",{alpha:!1});if(!s)return null;if(s.scale(o.width/480,o.height/1058),s.fillStyle="black",s.fillRect(0,0,480,1058),s.lineJoin="round",s.lineCap="round",i){if(!nr(s,e,t))return null}else{let n=(f,p=2)=>{s.lineWidth=p,s.stroke(new Path2D(f))},c=(f,p,m)=>{s.beginPath(),t?(s.moveTo(f,p-m*1.75),s.quadraticCurveTo(f,p,f+m,p),s.quadraticCurveTo(f,p,f,p+m*1.75),s.quadraticCurveTo(f,p,f-m,p),s.quadraticCurveTo(f,p,f,p-m*1.75)):s.arc(f,p,m,0,2*Math.PI),s.fill()};s.save(),s.beginPath(),s.rect(95,82,290,810),s.clip(),s.fillStyle=s.strokeStyle="#f00";let d=a==="nothing"?"M95 174Q183 294 120 440T107 805 M385 174Q297 294 360 440T373 805":a==="hope"?"M107 250Q124 220 147 211 M370 250Q355 226 336 219":a==="nameless"?"M122 742Q90 434 174 293 M345 739Q402 571 367 317":hr[a]??(r&&lr[r[0]]);if(d){for(let f=0;f<3;f++)s.save(),a==="windy"?s.translate(0,f*8):a==="watery"?s.translate(0,f*10):a==="firey"?(s.translate(240,532),s.scale(1-f*.052,1-f*.035),s.translate(-240,-532)):a!=="earthy"?(s.translate(240,500),s.rotate((t?-1:1)*f*.024),s.scale(1-f*.049,1-f*.048),s.translate(-240,-500)):s.translate(0,f*13),n(d,f===0?2.5:1.4),s.restore();if(a==="watery")for(let[f,p,m]of[[128,221,21],[357,669,18],[134,807,14],[339,265,13]])for(let h of[1,.65])s.beginPath(),s.ellipse(f,p,m*h,m*h*.41,-.13,0,Math.PI*2),s.stroke()}s.restore(),s.fillStyle=s.strokeStyle="#f00";for(let f=0;f<2;f++){s.save(),f&&(s.translate(480,1058),s.rotate(Math.PI));for(let p=0;p<2;p++)s.save(),p&&(s.translate(0,1042),s.scale(1,-1)),t&&s.translate(0,-14),s.save(),s.beginPath(),s.rect(0,0,152,283),s.rect(0,337,152,120),s.clip(),a==="windy"?(n("M71 176 C107 232 37 278 66 329 C78 349 94 325 82 315 C76 310 67 318 74 323",2.8),n("M77 224 C61 264 44 316 72 364 Q87 392 72 425 M60 274 C78 234 73 216 65 206 M61 336 Q78 384 61 407",1.65)):a==="watery"?n("M66 182 Q97 215 67 277 T71 396 M63 209 Q78 229 63 262 M74 303 C98 381 40 375 74 303Z"):a==="firey"?n("M71 175 C108 237 32 247 74 321 Q95 347 67 410 C29 350 74 330 55 291 M82 273 Q62 233 71 192 M70 329 Q54 363 68 386"):a==="earthy"?n("M51 321 L68 204 L87 321 L69 417Z M55 252L68 180L81 252 M61 344L69 270L77 344L69 375Z"):r&&n(t?"M68 180 Q49 233 65 281Q75 255 69 236 M68 341Q86 385 68 418Q59 394 69 372":"M68 180L57 244L68 279L79 244Z M68 222V260 M68 341L59 371L68 418L77 371Z M68 358V384",2.5),s.restore(),r&&(s.save(),s.translate(66,310),f&&s.scale(-1,-1),p&&s.scale(1,-1),s.scale(.92,.92),s.translate(-20,-20),r[1]?n(r[1],3.1):t?(n("M20 0Q22 16 34 20Q22 24 20 40Q18 24 6 20Q18 16 20 0Z",2.35),c(20,20,2.1)):n("M20 1L31 20L20 39L9 20Z M20 9L25 20L20 31L15 20Z",2.25),s.restore()),c(67,165,4.5),c(61,197,1.8),c(68,436,3),c(76,453,1.6),s.restore();s.restore()}mr(s,a,t)}let l=new fe(o);return l.name="book:"+e,l.minFilter=se,l}function ui(e){switch(e){case"T4":return"#F7D884";case"T3":return"#E4B862";case"T2":return"#D2DCE6";default:return"#A8B2BE"}}function mi(){let t=document.createElement("canvas");t.width=128,t.height=128;let a=t.getContext("2d"),r=a.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);r.addColorStop(0,"rgba(4, 6, 12, 0.65)"),r.addColorStop(.6,"rgba(4, 6, 12, 0.28)"),r.addColorStop(1,"rgba(4, 6, 12, 0)"),a.fillStyle=r,a.fillRect(0,0,128,128);let i=new fe(t);return i.needsUpdate=!0,i}var o1=null,dt=class{constructor(t,a,r,i,o,s,l=!1,n=!1){u(this,"record");u(this,"dims");u(this,"group",new qe);u(this,"mesh");u(this,"shadowMesh");u(this,"readingRoll");u(this,"frontMat");u(this,"backMat");u(this,"edgeMat");u(this,"ownedArtTex");u(this,"slabGroup",null);u(this,"slabPlaqueTex",null);u(this,"proofRevision",0);this.record=t;let c=t.cardSpec??i??Y1,d=_1(c);this.dims=d.dims,o1||(o1=mi());let f;if(r)f=r,this.ownedArtTex=null;else{let y=Ia(t);f=y.artMap,y.maskMap.dispose(),this.ownedArtTex=y.artMap}this.readingRoll=V1(t.subtitle);let p=t1(t,o,s);if(this.frontMat=st(f,p.foilMode,p,void 0,this.dims.width/Math.max(.01,this.dims.height),l,n),o==="clow_parchment"&&p.foilMode>=6&&(this.frontMat.uniforms.uBookPlate.value=r1(t.id,p.craftVariant===1)),p.mana&&/^mtg:LTR:(380|697|791):en::$/.test(t.id)&&(this.frontMat.uniforms.uPaper.value.w=1),p.rift){let y=Ta(t.id,t.riftInk,p.rift.kind===3);y&&(this.frontMat.uniforms.uBookPlate.value=y.texture,this.frontMat.uniforms.uPaper.value.w=y.material,y.nib&&this.frontMat.uniforms.uNib.value.fromArray(y.nib),this.frontMat.uniforms.uPaper.value.y=1)}if(p.digital||p.general||p.mana&&t.lacquerPlate){let y=t.lacquerPlate?lt(t,0)?.texture:Fa(t.pressPlate);this.frontMat.uniforms.uPaper.value.y=y?1:0,y&&(this.frontMat.uniforms.uBookPlate.value=y)}if(p.print||p.duel){let y=lt(t,p.print?.process??0);y&&(this.frontMat.uniforms.uPaper.value.w=y.scene,this.frontMat.uniforms.uPaper.value.y=1,this.frontMat.uniforms.uBookPlate.value=y.texture)}this.backMat=p.mana&&t.backUrl&&a.image?st(a,p.foilMode,{...p,mana:$e(t,!0)},void 0,this.dims.width/this.dims.height):ar(a),this.applyEdition(t);let m=o==="clow_parchment"?t.rarity==="T4"?"#f6d57a":t.rarity==="T3"?"#e2b153":"#b8833e":o==="yugioh_ocg"?t.rarity==="T4"?"#fae084":t.rarity==="T3"?"#dca946":t.rarity==="T2"?"#b8c8dc":"#7a7e8a":o==="digimon_dcg"?t.rarity==="T4"?"#67e8f9":t.rarity==="T3"?"#38bdf8":t.rarity==="T2"?"#93c5fd":"#475569":o==="mtg_alpha"?t.rarity==="T4"?"#f4c762":t.rarity==="T3"?"#d9a441":t.rarity==="T2"?"#b88248":"#6c5a46":o==="riftbound_hex"?Na(t.subtitle??"",t.rarity):ui(t.rarity);this.edgeMat=rr(m);let h=new C(d.rimGeo,this.edgeMat),g=this.dims.depth*.5+.0046,x=this.frontMat.defines.FACET_DIE?La(d.frontGeo,Math.floor(p.cardSeed*8)%2===1):d.frontGeo;this.mesh=new C(x,this.frontMat),this.mesh.position.z=g;let k=new C(d.backGeo,this.backMat);k.position.z=-g,this.group.add(h,this.mesh,k);let w=new ne(this.dims.width*1.24,this.dims.height*1.18),T=new S1({map:o1,transparent:!0,depthWrite:!1,opacity:.45});this.shadowMesh=new C(w,T)}setSlab(t){if(this.slabGroup&&(this.group.remove(this.slabGroup),this.slabGroup.traverse(E=>{(E instanceof C||E instanceof R1)&&(E.geometry.dispose(),Array.isArray(E.material)?E.material.forEach(K=>K.dispose()):E.material.dispose())}),this.slabGroup=null),this.slabPlaqueTex&&(this.slabPlaqueTex.dispose(),this.slabPlaqueTex=null),!t)return;let a=new qe,r=.15,i=.15,o=.52,s=this.dims.width+r*2,l=this.dims.height+i+o+.11,n=this.dims.depth+.032,c=(o-i)*.5,p=((E,K,L)=>{let q=E*.5,H=K*.5,R=new A1;return R.moveTo(-q+L,-H),R.lineTo(q-L,-H),R.quadraticCurveTo(q,-H,q,-H+L),R.lineTo(q,H-L),R.quadraticCurveTo(q,H,q-L,H),R.lineTo(-q+L,H),R.quadraticCurveTo(-q,H,-q,H-L),R.lineTo(-q,-H+L),R.quadraticCurveTo(-q,-H,-q+L,-H),R})(s,l,.14),m=new I1(p,{depth:n,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:3,curveSegments:12});m.translate(0,c,-n*.5);let h=t.tier==="black"?"#F5E5B8":t.tier==="gold"?"#F2E8D0":"#E2ECFA",g=new D1({color:new te(h),roughness:.04,metalness:.06,ior:1.49,reflectivity:.92,envMapIntensity:1.35,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.21,depthWrite:!1}),x=new C(m,g),k=p.getPoints(36),w=new _e().setFromPoints(k.map(E=>new W(E.x,E.y+c,n*.5+.011))),T=t.tier==="black"?"#F4D47C":t.tier==="gold"?"#E6C26E":"#C8D6E6",y=new F1({color:new te(T),transparent:!0,opacity:t.tier==="black"?.75:.42}),D=new C1(w,y);this.slabPlaqueTex=Ca(this.record,t);let S=new ne(s-.18,o-.09),M=new He({map:this.slabPlaqueTex,roughness:.26,metalness:.45}),B=new C(S,M);B.position.set(0,this.dims.height*.5+o*.5+.04,n*.5+.0065),a.add(x,D,B),this.slabGroup=a,this.group.add(a)}updateOpticalState(t,a,r,i=0,o=this.group.rotation.z){if(o&&this.readingRoll){let l=Math.cos(o),n=Math.sin(o),c=t;t=l*c-n*a,a=n*c+l*a}this.frontMat.uniforms.uTilt.value.set(t,a);let s=this.frontMat.uniforms;s.uConfettiFront&&s.uPress.value.x===7&&(s.uConfettiFront.value=N.smoothstep(Math.cos(t)*Math.cos(a),Math.cos(.245),Math.cos(.021))),this.frontMat.uniforms.uBurstGlow.value=i,this.backMat instanceof G&&this.backMat.uniforms.uTilt.value.set(t,a)}setEdgePeekGlow(t,a=0){let r=N.clamp(t,0,1);if(r<.01||this.record.rarity==="T1"){this.edgeMat.emissiveIntensity=0;return}if(this.record.rarity==="T4"){let i=.78+.22*Math.sin(a*7.5);this.edgeMat.emissive.setHex(16769412),this.edgeMat.emissiveIntensity=r*1.45*i}else this.record.rarity==="T3"?(this.edgeMat.emissive.setHex(15908178),this.edgeMat.emissiveIntensity=r*1.05):(this.edgeMat.emissive.setHex(12113134),this.edgeMat.emissiveIntensity=r*.42)}syncShadow(t){let a=Math.max(.1,this.group.position.z-t),r=this.group.rotation.y,i=this.group.rotation.x;this.shadowMesh.position.set(this.group.position.x+Math.sin(r)*.22+a*.08,this.group.position.y-Math.sin(i)*.22-a*.12,t+.015),this.shadowMesh.rotation.z=this.group.rotation.z;let o=1+a*.12,s=Math.max(.28,Math.abs(Math.cos(r)));this.shadowMesh.scale.set(this.group.scale.x*o*s,this.group.scale.y*o,1);let l=this.shadowMesh.material;l.opacity=N.clamp(.56-a*.09,.14,.56),this.shadowMesh.visible=this.group.visible}setCondition(t,a=!0){_t(this.frontMat,void 0,!0),this.backMat instanceof G&&_t(this.backMat,void 0,!0)}setProofSurface(t,a){this.frontMat.defines.ENGLISH_PRINT&&(this.frontMat.uniforms.uPress.value.y=t);let r=this.frontMat.uniforms.uFoilMode.value;this.backMat instanceof G&&(this.backMat.uniforms.uPaper.value.z=a?1:0,this.backMat.uniforms.uPress.value.x=t),(r>=8&&r<=11||r>=16&&r<=19)&&(this.frontMat.uniforms.uPress.value.x=t),this.frontMat.uniforms.uPaper.value.z=a?1:0,this.proofRevision++}applyEdition(t){let a=this.frontMat.uniforms,r=t.edition==="duplex"?8:xa(t.edition);(r!==4||a.uCompare.value>0)&&(a.uCompare.value=r),a.uProof151&&(a.uProof151.value=r),this.original(!1)}drawProofLayers(t,a,r){let i=this.frontMat.uniforms,o=i.uBurstGlow.value;t&&this.original(!0),a&&(i.uBurstGlow.value=0);try{r()}finally{t&&this.original(!1),i.uBurstGlow.value=o}}original(t){let a=t?1:this.record.edition==="plain"?2:0;this.frontMat.uniforms.uPaper.value.z=a,this.backMat instanceof G&&(this.backMat.uniforms.uPaper.value.z=a),this.proofRevision++}showEdition(t,a,r){if(t.id!==this.record.id)return;let i=t1(t,r,a),o=this.frontMat.uniforms;if((i.duel||i.mana)&&this.setProofSurface((i.duel??i.mana).process,!1),r==="clow_parchment")i.foilMode>=6&&!o.uBookPlate.value&&(o.uBookPlate.value=r1(t.id,i.craftVariant===1)),o.uFoilMode.value=i.foilMode;else if(i.print&&this.record.parallel!==t.parallel){let s=st(o.uArtMap.value,i.foilMode,i,void 0,this.dims.width/this.dims.height);for(let l of["uFoilMode","uPress","uWindow","uSurface","uAccent","uModern","uModernWindow","uOriginalStock"])s.uniforms[l]&&o[l]&&(o[l].value=s.uniforms[l].value);if(i.epoch&&(o.uPress.value.y===6||this.record.parallel==="reverse"||t.parallel==="reverse")){let l=lt(t,i.print.process);o.uBookPlate.value?.dispose(),o.uBookPlate.value=l?.texture??null,o.uPaper.value.y=l?1:0,o.uPaper.value.w=l?.scene??0}o.uPaper.value.x=i.print.type,s.dispose()}this.record=t,this.applyEdition(t)}get frontTexture(){return this.frontMat.uniforms.uArtMap.value}setFrontTexture(t){this.proofRevision++,this.frontMat.uniforms.uArtMap.value=t,this.frontMat.needsUpdate=!1,this.ownedArtTex&&this.ownedArtTex!==t&&(this.ownedArtTex.dispose(),this.ownedArtTex=null)}dispose(){this.setSlab(void 0),this.frontMat.uniforms.uBookPlate.value?.dispose(),this.frontMat.dispose(),this.backMat.dispose(),this.edgeMat.dispose(),this.ownedArtTex&&this.ownedArtTex.dispose(),this.shadowMesh.geometry.dispose(),this.shadowMesh.material.dispose()}};var gr=`
  vec3 splitCut(vec2 q,float aa,float rank){
    float x=abs(q.x);
    float under=q.y+.48-.87*x;
    float wing=under+.52*max(0.,x-.32)-.84*max(0.,x-.74);
    float breadth=.066*(1.-smoothstep(.19,1.02,x));
    float heel=abs(q.y+.345)*.39+.064;
    float mouth=x-heel;
    // Two chisel cuts, with a grazing lit face and a worn lip.
    float run=max(abs(wing)-breadth,max(-2.1*mouth,x-.99));
    float barb=max(abs(under+.136)-.047+.061*x,
                   max(.051-x,x-.61-.31*under));
    float notch=max(abs(q.y+.363)-.176+3.02*x,x-.058);
    float sd=min(min(run,barb+.135*(1.-rank)),notch);
    float f=1.-smoothstep(-aa,aa,sd);
    float bevel=1.-smoothstep(.0,.064+aa,abs(sd));
    float ridge=.28+.72*smoothstep(-.03,.068,wing);
    return vec3(f*(.14+.86*ridge),bevel,sd);
  }
`;var pt=class{constructor(t){this.urls=t;u(this,"ready",new Map);u(this,"pending",new Map);u(this,"current")}select(t){this.current=t}get(t){return this.ready.get(t)}load(t){let a=this.get(t);if(a)return Promise.resolve(a);let r=this.pending.get(t);if(r)return r;let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let s=new Promise((l,n)=>{i.onload=()=>{i.decode?i.decode().then(l,l):l()},i.onerror=n}).then(()=>{if(this.pending.get(t)!==s)throw new Error("Room unloaded");let l=new k1(i);if(l.colorSpace=x1,l.anisotropy=2,l.needsUpdate=!0,this.ready.size>=2){for(let[n,c]of this.ready)if(n!==this.current){this.ready.delete(n),c.dispose();break}}return this.ready.set(t,l),l}).finally(()=>{this.pending.get(t)===s&&this.pending.delete(t)});return this.pending.set(t,s),i.src=this.urls[t],s}clear(){this.current=void 0,this.pending.clear();for(let t of this.ready.values())t.dispose();this.ready.clear()}};var i1={fly:["lea-186","lea-189","lea-215","mtg:NEO:478:en::","mtg:RAV:153:en::","mtg:USG:259:en::","neo-200","neo-411"],tree:["isd-191","lea-203","ltr-162","ltr-166","ltr-169","ltr-183","ltr-415","ltr-419","mh3-169","mh3-370","mtg:LTR:613:en::","mtg:LTR:617:en::","mtg:LTR:620:en::","mtg:LTR:634:en::","mtg:MH3:430:en::","mtg:MH3:484:en::","mtg:STX:133:en::","mtg:STX:319:en::","mtg:USG:238:en::","mtg:USG:245:en::","mtg:USG:278:en::","mtg:WOE:322:en::","mtg:WOE:374:en::"]};var b3=new Set(i1.fly),y3=new Set(i1.tree);var br=["pilot_blue","pilot_red","pilot_white","pilot_black","pilot_green"];function gi(e){return Dt.some(t=>t===e)||e==="pilot_duet"||Ht.some(t=>t===e)||Vt.some(t=>t.element===e)||zt.some(t=>t===e)||br.some(t=>t===e)}var vi=["pilot_duet","pilot_tamer","pilot_refract"];var bi=["pilot_duel_light","pilot_duel_dark","pilot_duel_earth","pilot_duel_water","pilot_duel_wind","pilot_duel_fire"];function Ue(e){let t=at(e)??$1(e);if(t)return t.element;let a=/\[arrival:([0-5]),\d+\]$/.exec(e);if(a)return bi[Number(a[1])];let r=Bt.exec(e);if(r)return Dt[Number(r[1])];let i=qt.exec(e);if(i)return Ht[Number(i[1])];let o=ta.exec(e);if(o)return Vt[Number(o[1])]?.element;let s=aa.exec(e);if(s)return zt[Number(s[1])];let l=/\[mono:([0-4]),\d+,\d+,\d+\]$/.exec(e);if(l)return br[Number(l[1])];let n=/\[field:([012]),\d+,-?\d+,\d+\]$/.exec(e);return n?vi[Number(n[1])]:void 0}function yr(e,t){let a=Ue(e);if(a)return t!=="T1"?0:a.startsWith("pilot_duel_")||a.startsWith("pilot_rift_")||a.startsWith("pilot_pair_")||gi(a)?9:a==="pilot_tamer"?10:11}var I={W:[.44,.34,.18],U:[.035,.22,.45],B:[.19,.066,.28],R:[.48,.105,.04],G:[.036,.31,.14]},yi=["WU","WB","WR","WG","UB","UR","UG","BR","BG","RG"],vr={fury:[.57,.091,.036],calm:[.035,.37,.184],mind:[.031,.24,.51],body:[.54,.218,.038],order:[.51,.37,.095],chaos:[.32,.074,.52],hex:[.17,.21,.26]};function xr(e){if(e.includes("[origin:rb]")){if(e.includes("[domain:body,"))return[[.26,.053,.019],[.65,.193,.038]];if(e.includes("[domain:order,"))return[[.65,.51,.21],[.15,.21,.34]];let[o,s]=Ce(e);if(o)return[vr[o.key],vr[(s??o).key]]}let t=Ue(e);if(t==="pilot_duel_light")return[[.26,.31,.42],[.56,.365,.133]];if(t==="pilot_duel_dark")return[[.099,.045,.218],[.28,.041,.139]];if(t==="pilot_duel_earth")return[[.25,.118,.047],[.49,.32,.148]];if(t==="pilot_duel_water")return[[.029,.127,.32],[.021,.332,.475]];if(t==="pilot_duel_wind")return[[.096,.365,.19],[.025,.255,.26]];if(t==="pilot_duel_fire")return[[.28,.034,.02],[.57,.157,.009]];let a=Bt.exec(e);if(a){let o=Number(a[2]),s=n=>[I.W,I.U,I.B,I.R,I.G][n-1];if(t==="pilot_land"){let n=s(Number(a[2][0])),c=s(o%10);return[n??[.19,.23,.21],c??[.33,.24,.156]]}if(t==="pilot_space"||t==="pilot_aether")return[[.17,.21,.26],[.24,.21,.27]];if(t==="pilot_ring")return[I.W,I.B];let l=s(o%16);return[l??[.28,.165,.067],l??[.099,.165,.227]]}if(e.includes("[extract] [poly:"))return[[.092,.169,.315],[.31,.106,.202]];if(t==="pilot_lotus")return[[.23,.062,.321],[.064,.29,.268]];if(t==="pilot_sapphire")return[[.019,.125,.441],[.068,.354,.496]];if(t==="pilot_vault")return[[.399,.204,.086],[.136,.142,.186]];let r=qt.exec(e);if(r){let o=Number(r[2])%16,s=["","WW","UU","BB","RR","GG"][o];return s?[I[s[0]],I[s[1]]]:[[.28,.165,.067],[.099,.165,.227]]}if(t==="pilot_confluence")return[[.085,.261,.268],[.372,.217,.09]];if(t==="pilot_sundering")return[[.272,.094,.231],[.188,.124,.349]];if(t==="pilot_skycoil")return[[.147,.155,.416],[.042,.312,.306]];if(t==="pilot_songflight")return[[.046,.279,.218],[.391,.271,.052]];if(t==="pilot_conduit")return[[.076,.183,.454],[.463,.072,.043]];if(t==="pilot_wur")return[[.285,.299,.285],[.302,.123,.194]];if(t==="pilot_ubg")return[[.074,.157,.408],[.082,.237,.182]];if(t==="pilot_wbr")return[[.374,.136,.099],[.26,.075,.119]];if(t==="pilot_wbg")return[[.29,.245,.116],[.061,.21,.133]];if(t==="pilot_urg")return[[.052,.32,.284],[.247,.123,.254]];if(t==="pilot_wub")return[[.173,.236,.367],[.068,.071,.162]];if(t==="pilot_ubr")return[[.31,.068,.077],[.054,.098,.253]];if(t==="pilot_wrg")return[[.47,.247,.109],[.121,.291,.089]];if(t==="pilot_brg")return[[.042,.209,.089],[.335,.071,.033]];if(t==="pilot_wug")return[[.164,.356,.365],[.103,.273,.153]];if(t==="pilot_blue")return[I.U,I.U];if(t==="pilot_white")return[I.W,I.W];if(t==="pilot_black")return[I.B,I.B];if(t==="pilot_green")return[I.G,I.G];if(t==="pilot_red")return[I.R,I.R];let i=yi[Number(/\[field:0,(\d+),/.exec(e)?.[1])]??"WU";return[I[i[0]],I[i[1]]]}var xi=/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/;function s1(e,t){return/赤红|红莲|战斗暴龙|火|crimson|gallant|\bred\b/.test(e)?{primary:"#FF542E",crest:"#FFC95C",isDual:!1,isRetro:t}:/苍蓝|加布|钢铁加鲁鲁|蓝|\bblue\b|garuru/.test(e)?{primary:"#2ED8FF",crest:"#FFE082",isDual:!1,isRetro:t}:/圣黄|天使|天女|巴达|\byellow\b|seraph|angel/.test(e)?{primary:"#FFD644",crest:"#FFF4C2",isDual:!1,isRetro:t}:/暗紫|吸血|堕落|紫|\bpurple\b|lilith|beelze/.test(e)?{primary:"#B25CFF",crest:"#F4A2FF",isDual:!1,isRetro:t}:/翠绿|比多|虫|绿|\bgreen\b|hercules|terrier/.test(e)?{primary:"#2CE882",crest:"#B8FFE0",isDual:!1,isRetro:t}:/玄黑|机械|无限|暗黑|黑|\bblack\b|machinedra|alpha/.test(e)?{primary:"#9FB2C8",crest:"#F4CC60",isDual:!1,isRetro:t}:/圣白|奥米加|皇骑|\bwhite\b|omnimon/.test(e)?{primary:"#D8EEFF",crest:"#FFF5CC",isDual:!1,isRetro:t}:null}function kr(e){for(let t of e.toLowerCase().split("\xB7")){let a=t.trim();if(xi.test(a))return a}return null}function Qe(e,t,a){let r=a?2:t?1:0,i=e.isDual?e.crest:t?"#FFE97D":a?"#7CF7FF":e.crest;return{...e,crest:i,isAce:t,isXAntibody:a,ritualVariant:r}}function Oe(e=""){let t=e.toLowerCase(),a=/ex01|classic collection|复古|初代/i.test(t),r=/\bace\b/i.test(t),i=/x抗体|\bx[\s-]*antibody\b/i.test(t),o=kr(t);if(o){let l=o.split("/").map(c=>c.trim()).filter(Boolean),n=s1(l[0]??o,a);if(n){let c=l[1]?s1(l[1],a):null;return c&&c.primary!==n.primary?Qe({primary:n.primary,crest:c.primary,secondary:c.primary,isDual:!0,isRetro:a},r,i):Qe(n,r,i)}}let s=s1(t,a);return Qe(s||(a?{primary:"#44F29E",crest:"#C8FFE4",isDual:!1,isRetro:!0}:{primary:"#2ED8FF",crest:"#FFE082",isDual:!1,isRetro:!1}),r,i)}function wr(e=""){let t=kr(e);if(!t)return null;let a=(t.split("/")[0]??t).trim();return a.includes("\u8D64\u7EA2")?1:a.includes("\u82CD\u84DD")?2:a.includes("\u6697\u7D2B")?4:a.includes("\u7FE0\u7EFF")?5:a.includes("\u5723\u9EC4")||a.includes("\u5723\u767D")?6:a.includes("\u7384\u9ED1")?8:null}var ki={0:"./assets/backdrops/pokemon.webp?v=403",1:"./assets/backdrops/clow.webp?v=403",2:"./assets/backdrops/sakura.webp?v=403",3:"./assets/backdrops/yugioh.webp?v=403",4:"./assets/backdrops/digimon.webp?v=403",5:"./assets/backdrops/mtg.webp?v=403",6:"./assets/backdrops/riftbound.webp"};function wi(e=""){let t=xe(e);if(t==="digivolve"||t==="digimon_option"||t==="digimon_tamer"||t==="digimon_fusion"){let a=wr(e);if(a!==null)return a}if(t==="mtg_mana"&&it(e)!==null)return 8;switch(t){case"fire":case"mtg_red_mountain":case"rb_fury":case"ygo_dark_dragon":return 1;case"water":case"ice":case"vortex":case"ygo_ritual":case"ygo_water":case"ygo_machine":case"ygo_link":case"digivolve":case"digimon_option":case"mtg_blue_arcane":case"rb_mind":return 2;case"lightning":return 3;case"void":case"psychic":case"darkness":case"sakura_dark":case"abyss":case"ygo_fusion":case"ygo_xyz":case"ygo_trap":case"mtg_mana":case"mtg_planeswalker":case"mtg_black_swamp":case"rb_chaos":return 4;case"grass":case"mtg_green_forest":case"rb_calm":case"wind":case"ygo_spell":case"ygo_pendulum":case"ygo_wind":return 5;case"light":case"earth":case"divine":case"pokemon_dragon":case"pokemon_trainer":case"ygo_warrior":case"sakura_hope":case"nameless":case"mtg_artifact":case"mtg_white_sanctuary":case"rb_order":case"digimon_fusion":case"digimon_tamer":case"prism":return 6;case"fighting":case"rb_body":return 7;case"steel":case"pokemon_metal":case"ygo_synchro":case"rb_hex":return 8;default:return 0}}var Ti=`
  uniform int uTheme;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = uTheme < 0 ? vec4(position.xy * 2., .9999, 1.) : projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Si=`
  precision highp float;

  uniform float uTime;
  uniform int uMode;
  uniform vec3 uDyeA,uDyeB;
  uniform float uRelief;
  ${gr}
  uniform int uTheme;
  uniform float uIntensity;
  uniform float uClimax;
  uniform vec2 uParallax;
  uniform float uAspect;
  uniform float uStormFlash;
  uniform float uStrikeX;
  uniform sampler2D uBackdropTex;
  uniform float uHasBackdrop;

  varying vec2 vUv;

  float safePow(float x, float p) {
    return pow(max(0.0001, x), p);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(13.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  float caustics(vec2 p, float t) {
    vec2 q = p * 3.2;
    float a = sin(q.x + sin(q.y * 1.15 + t * 1.2) * 1.35 + t * 0.7);
    float b = sin(q.y - cos(q.x * 1.2 - t * 1.0) * 1.35 - t * 0.6);
    float c = sin((q.x + q.y) * 0.85 + sin(q.x - q.y + t * 1.1) * 1.1);
    float ridge = clamp(1.0 - abs(a + b + c) / 3.0, 0.0, 1.0);
    return safePow(ridge, 3.8);
  }

  vec3 studioFallback(vec2 p) {
    float spot = exp(-dot(p - vec2(0.0, 0.08), p - vec2(0.0, 0.08)) * 1.35);
    if (uTheme == 1) return mix(vec3(0.056, 0.026, 0.054), vec3(0.155, 0.068, 0.105), spot);
    if (uTheme == 2) return mix(vec3(0.062, 0.030, 0.074), vec3(0.175, 0.078, 0.155), spot);
    if (uTheme == 3) return mix(vec3(0.042, 0.032, 0.076), vec3(0.118, 0.088, 0.182), spot);
    if (uTheme == 4) return mix(vec3(0.028, 0.054, 0.110), vec3(0.068, 0.156, 0.278), spot);
    if (uTheme == 5) return mix(vec3(0.048, 0.032, 0.062), vec3(0.128, 0.084, 0.148), spot);
    if (uTheme == 6) return mix(vec3(0.022, 0.056, 0.062), vec3(0.068, 0.168, 0.162), spot);
    return mix(vec3(0.036, 0.054, 0.102), vec3(0.094, 0.142, 0.238), spot);
  }

  vec3 studioBase(vec2 p, vec2 uv) {
    if (uTheme < 0) return texture2D(uBackdropTex,uv).rgb;
    vec3 velvet = studioFallback(p);
    float vig = 1.0 - smoothstep(0.48, 1.38, length((uv - 0.5) * vec2(1.02, 1.18)));
    vec3 ambientFloor = velvet * (0.68 + 0.32 * vig);
    if (uHasBackdrop < 0.5) {
      return ambientFloor;
    }

    // Cover-fit 9:16 museum architecture with subtle parallax, lifted over the velvet ambient floor
    // so Dark/Void/Shadow VFX always have a rich luminous dark-velvet canvas to contrast against.
    float texAspect = 9.0 / 16.0;
    vec2 buv = uv - 0.5;
    if (uAspect > texAspect) {
      buv.y *= texAspect / max(0.25, uAspect);
    } else {
      buv.x *= uAspect / texAspect;
    }
    buv = buv * 0.94 + 0.5 - uParallax * 0.024;
    buv = clamp(buv, 0.002, 0.998);

    vec3 art = texture2D(uBackdropTex, buv).rgb;
    // Museum darkroom chiaroscuro grade: preserve Retina architectural detail while keeping
    // the central backdrop calm and moody so 3D cards and VFX command the foreground.
    vec3 gradedArt = pow(max(art, vec3(0.0001)), vec3(1.16)) * 0.78;
    float centerPocket = 1.0 - 0.16 * exp(-dot(p * vec2(1.15, 0.78), p * vec2(1.15, 0.78)) * 1.85);
    float breath = 0.975 + 0.025 * sin(uTime * 0.55);
    vec3 composed = ambientFloor * 0.34 + gradedArt * centerPocket * breath * (0.60 + 0.40 * vig);
    return mix(ambientFloor, composed, uHasBackdrop);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect * 2.0, 2.0);
    vec3 col = studioBase(p, uv);

    if(uTheme<0 && uIntensity<.005){gl_FragColor=vec4(col,1.);return;}
    if (uIntensity > 0.005) {
      vec3 fx = vec3(0.0);

      if (uMode >= 9) {
        // A stationary wash at T1. No travelling event and no extra draw.
        vec3 dye=uMode==9?mix(uDyeA,uDyeB,smoothstep(.24,.76,uv.x)):uMode==10?vec3(.085,.18,.40):vec3(.28,.275,.34);
        fx=dye*max(0.,1.-.56*dot(p,p));
        // T1 is a small, stationary impression in the table wash.
        if(uRelief>.5){
          float r=min(.13,.215*uAspect);
          float heel=mix(.185,.142,smoothstep(.5,.595,uAspect));
          vec2 q=vec2(p.x*.5,uv.y-heel)/vec2(r,.34*r);
          vec3 stamp=splitCut(q,clamp(.76*fwidth(q.y),.016,.14),0.);
          float glint=.47*stamp.r+.29*stamp.g;
          fx+=mix(dye,vec3(.92,.75,.48),.52)*glint;
        }
      } else if (uMode == 1) {
        vec2 fp = vec2(p.x * 1.55 - uParallax.x * 0.12, uv.y * 2.15);
        vec2 warp = vec2(
          fbm(fp * 1.6 + vec2(0.0, -uTime * 1.65)),
          fbm(fp * 1.6 + vec2(4.7, -uTime * 2.0))
        );
        float n = fbm(fp * 2.1 + warp * 1.5 + vec2(0.0, -uTime * 2.5));
        float reach = mix(0.62, 1.05, uClimax);
        float heightFade = smoothstep(reach, 0.05, uv.y);
        float sideFlame = 0.62 + 0.55 * smoothstep(0.14, 0.65, abs(p.x));
        float fire = clamp((n * 1.45 - 0.30) * heightFade * sideFlame * (0.75 + uClimax * 0.95), 0.0, 1.0);

        vec3 fCol = mix(vec3(0.45, 0.04, 0.01), vec3(1.0, 0.34, 0.02), smoothstep(0.05, 0.5, fire));
        fCol = mix(fCol, vec3(1.0, 0.86, 0.42), smoothstep(0.48, 0.9, fire));
        vec3 hearth = vec3(0.36, 0.08, 0.02) * (1.0 - smoothstep(0.0, 0.85, uv.y)) * 0.5;
        fx = hearth + fCol * fire * 1.15;
      } else if (uMode == 2) {
        float c1 = caustics(p * 0.95 + uParallax * 0.06, uTime);
        float c2 = caustics(p * 1.45 - vec2(0.4, 0.2) - uParallax * 0.04, -uTime * 0.72);
        float causticNet = c1 * 0.68 + c2 * 0.40;
        float shaftAngle = p.x * 3.8 + (1.0 - uv.y) * 1.6;
        float shafts = safePow(sin(shaftAngle * 2.4 + uTime * 0.55) * 0.5 + 0.5, 4.2) * smoothstep(0.12, 1.0, uv.y);

        vec3 oceanGrad = mix(vec3(0.01, 0.12, 0.26), vec3(0.03, 0.28, 0.48), uv.y);
        vec3 cyanCaustic = vec3(0.34, 0.86, 1.0) * causticNet * (0.48 + uClimax * 0.55);
        vec3 sunBeam = vec3(0.52, 0.92, 1.0) * shafts * 0.35;
        fx = oceanGrad * 0.78 + cyanCaustic + sunBeam;
      } else if (uMode == 3) {
        vec2 cp = vec2(p.x * 1.25 - uParallax.x * 0.09, uv.y * 2.35);
        float c1 = fbm(cp * 1.65 + vec2(uTime * 0.12, -uTime * 0.04));
        float c2 = fbm(cp * 3.15 - vec2(uTime * 0.19, uTime * 0.07) + c1 * 1.15);
        float c3 = fbm(cp * 5.4 + vec2(uTime * 0.25, -uTime * 0.11) - c2 * 0.75);

        float cloudEdge = uv.y + (c1 - 0.5) * 0.26 + (c2 - 0.5) * 0.14;
        float cloudBand = smoothstep(0.50, 0.82, cloudEdge);
        float cloudVolume = clamp(cloudBand * smoothstep(0.24, 0.78, c1 * 0.55 + c2 * 0.45), 0.0, 1.0);

        float ridge = smoothstep(0.46, 0.84, c2 * 0.65 + c3 * 0.35) * cloudBand;
        float bellyEdge = smoothstep(0.50, 0.68, cloudEdge) * (1.0 - smoothstep(0.72, 0.92, cloudEdge));

        float autoPulse = safePow(sin(uTime * 3.7 + sin(uTime * 1.3) * 2.4) * 0.5 + 0.5, 6.0) * 0.38;
        float autoPocket = exp(-((p.x - sin(uTime * 0.7) * 0.65) * 1.9) * ((p.x - sin(uTime * 0.7) * 0.65) * 1.9));
        float strikePocket = exp(-((p.x - uStrikeX * 0.52) * 1.65) * ((p.x - uStrikeX * 0.52) * 1.65));
        float sheetPulse = (
          (uStormFlash * 1.45 + uClimax * 0.65) * strikePocket +
          autoPulse * autoPocket
        ) * smoothstep(0.48, 0.94, cloudEdge);

        vec3 skyGrad = mix(vec3(0.015, 0.03, 0.09), vec3(0.05, 0.09, 0.22), uv.y);
        vec3 darkBelly = vec3(0.018, 0.024, 0.065);
        vec3 cloudSculpt = mix(darkBelly, vec3(0.19, 0.28, 0.50), ridge * 0.95);
        cloudSculpt += vec3(0.32, 0.48, 0.78) * bellyEdge * (0.28 + c3 * 0.42);

        vec3 cloudLit = vec3(0.64, 0.88, 1.0) * sheetPulse * (0.65 + c2 * 1.15);
        vec3 coreAura = vec3(0.28, 0.58, 1.0) * exp(-dot(p, p) * 1.8) * (0.16 + uClimax * 0.44 + uStormFlash * 0.34);

        vec2 rainUv = vec2(p.x * 5.2 + uv.y * 3.1, uv.y * 6.5 + uTime * 3.2);
        float stormMist = fbm(rainUv) * (1.0 - cloudVolume * 0.7) * (0.16 + uStormFlash * 0.38 + uClimax * 0.22);
        vec3 mistCol = vec3(0.22, 0.46, 0.88) * stormMist;

        float lowBand = 1.0 - smoothstep(0.0, 0.56, uv.y);
        float fieldWave = fbm(vec2(p.x * 2.6 - uTime * 0.35, uv.y * 4.4 + uTime * 0.45));
        float fieldRib = safePow(sin(p.x * 5.5 + fieldWave * 5.0 - uTime * 1.8) * 0.5 + 0.5, 2.6);
        vec3 ionizedFloor = mix(vec3(0.06, 0.18, 0.48), vec3(0.42, 0.78, 1.0), fieldRib * (0.45 + uStormFlash * 0.85))
          * lowBand * (0.34 + fieldWave * 0.32 + uStormFlash * 0.52 + uClimax * 0.28);

        fx = mix(skyGrad, cloudSculpt, cloudVolume * 0.96) + cloudLit + coreAura + mistCol + ionizedFloor;
      } else if (uMode == 4) {
        float r = length(p);
        float a = (abs(p.x) + abs(p.y) > 1e-5) ? atan(p.y, p.x) : 0.0;
        vec2 swirl = vec2(cos(a + r * 1.8 - uTime * 0.32), sin(a + r * 1.8 - uTime * 0.32)) * r;
        float n1 = fbm(swirl * 2.2 + uTime * 0.18);
        float n2 = fbm(swirl * 3.3 - vec2(n1 * 1.4) - uTime * 0.24);
        vec3 neb = mix(vec3(0.16, 0.04, 0.36), vec3(0.68, 0.22, 0.72), n2);
        neb = mix(neb, vec3(0.98, 0.80, 0.42), safePow(n1 * n2, 2.2) * 1.8);
        fx = neb * n1 * (0.62 + uClimax * 0.48);
      } else if (uMode == 5) {
        float beam = safePow(sin((p.x * 2.6 + p.y * 0.9) * 2.4 + uTime * 0.42) * 0.5 + 0.5, 3.4);
        float foliage = fbm(p * 2.3 + vec2(-uTime * 0.2, uTime * 0.15));
        vec3 canopy = mix(vec3(0.03, 0.18, 0.12), vec3(0.14, 0.46, 0.28), foliage);
        vec3 sun = vec3(0.84, 0.96, 0.62) * beam * smoothstep(0.0, 0.95, uv.y) * 0.45;
        fx = canopy * 0.8 + sun;
      } else if (uMode == 6) {
        float r = length(p - uParallax * 0.05);
        float ang = (abs(p.x) + abs(p.y) > 1e-5) ? atan(p.y, p.x) : 0.0;
        float veil = fbm(p * 2.0 + vec2(uTime * 0.08, -uTime * 0.11));
        float rays = safePow(sin(ang * 9.0 + uTime * 0.25) * 0.5 + 0.5, 3.0) * (1.0 - smoothstep(0.15, 1.35, r));
        vec3 warmSky = mix(vec3(0.14, 0.08, 0.03), vec3(0.42, 0.26, 0.09), veil * 0.7 + (1.0 - smoothstep(0.0, 1.1, r)) * 0.5);
        vec3 goldGlow = vec3(1.0, 0.86, 0.48) * (exp(-r * r * 2.1) * 0.52 + rays * 0.34) * (0.65 + uClimax * 0.55);
        fx = warmSky * 0.85 + goldGlow;
      } else if (uMode == 7) {
        vec2 fp = vec2(p.x * 1.45 - uParallax.x * 0.08, uv.y * 1.85);
        float c1 = fbm(fp * 1.65 + vec2(uTime * 0.08, -uTime * 0.34));
        float c2 = fbm(fp * 3.10 + c1 * 1.25 + vec2(-uTime * 0.12, -uTime * 0.56));
        float haze = clamp(c1 * 0.55 + c2 * 0.45, 0.0, 1.0);
        vec3 baseTone = mix(vec3(0.16, 0.036, 0.024), vec3(0.54, 0.16, 0.055), haze * 0.82 + (1.0 - uv.y) * 0.32);
        vec3 amberRim = vec3(1.0, 0.62, 0.20) * safePow(haze, 2.2) * (0.34 + uClimax * 0.62);
        fx = baseTone * 0.88 + amberRim;
      } else if (uMode == 8) {
        float brushed = 0.82 + 0.18 * noise(vec2(p.x * 52.0 + p.y * 10.0, uv.y * 14.0));
        float wave = fbm(vec2(p.x * 1.9 + uTime * 0.12, uv.y * 2.2 - uTime * 0.10));
        float sheen = safePow(0.5 + 0.5 * sin((p.x * 0.72 + uv.y * 1.25) * 4.2 - uTime * 0.55 + wave * 2.0), 3.6);
        vec3 vault = mix(vec3(0.055, 0.075, 0.115), vec3(0.22, 0.30, 0.42), wave * 0.75 + uv.y * 0.25) * brushed;
        vec3 silverGlint = vec3(0.76, 0.88, 1.0) * sheen * (0.36 + uClimax * 0.52);
        fx = vault * 0.90 + silverGlint;
      }

      col = mix(col, col * 0.42 + fx, clamp(uIntensity, 0.0, 1.0));
    }

    float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + col * (uTheme<0 ? .25*uIntensity : .25)) + dither;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`,n1=new Y(new Uint8Array([8,12,23,255]),1,1);n1.needsUpdate=!0;var ut=class{constructor(t){u(this,"mesh");u(this,"mat");u(this,"zDepth");u(this,"art",new pt(ki));u(this,"activeTheme",null);u(this,"targetIntensity",0);u(this,"currentIntensity",0);u(this,"climax",0);this.zDepth=t,this.mat=new G({vertexShader:Ti,fragmentShader:Si,uniforms:{uTime:{value:0},uMode:{value:0},uRelief:{value:0},uDyeA:{value:new W},uDyeB:{value:new W},uTheme:{value:0},uIntensity:{value:0},uClimax:{value:0},uParallax:{value:new _(0,0)},uAspect:{value:.5},uStormFlash:{value:0},uStrikeX:{value:0},uBackdropTex:{value:n1},uHasBackdrop:{value:0}},depthWrite:!1}),this.mesh=new C(new ne(1,1),this.mat),this.mesh.position.set(0,0,t),this.syncViewport(38,.5,7.6)}useTable(t){this.activeTheme=null,this.art.clear(),this.mat.uniforms.uTheme.value=-1,this.mat.uniforms.uBackdropTex.value=t,this.clearElement(!0)}syncViewport(t,a,r){let o=2*Math.max(1,r-this.zDepth)*Math.tan(N.degToRad(t*.5)),s=o*a;this.mesh.scale.set(s*1.06,o*1.06,1),this.mat.uniforms.uAspect.value=a}triggerForCard(t,a=""){let r=yr(a,t);if(r!==void 0){if(this.clearElement(!0),r===9){let[o,s]=xr(a);this.mat.uniforms.uRelief.value=at(a)&&!a.includes("[rift:256]")?1:0,this.mat.uniforms.uDyeA.value.fromArray(o),this.mat.uniforms.uDyeB.value.fromArray(s)}this.mat.uniforms.uMode.value=r,this.targetIntensity=r===0?0:.14;return}let i=wi(a);if(i===0){this.targetIntensity=0,this.climax=0;return}if(this.activeTheme===null&&(t==="T1"||t==="T2")){this.clearElement(!1);return}switch(this.mat.uniforms.uMode.value=i,t){case"T1":this.targetIntensity=.14,this.climax=0;break;case"T2":this.targetIntensity=.34,this.climax=.25;break;case"T3":this.targetIntensity=this.activeTheme===null?.44:.68,this.climax=.72;break;case"T4":this.targetIntensity=.95,this.climax=1;break}}get proofBackdropId(){return this.mat.uniforms.uBackdropTex.value?.id??-1}setTheme(t){this.activeTheme=t,this.art.select(t),this.mat.uniforms.uTheme.value=t;let a=this.art.get(t);if(a){this.mat.uniforms.uBackdropTex.value=a,this.mat.uniforms.uHasBackdrop.value=1;return}this.mat.uniforms.uBackdropTex.value=n1,this.mat.uniforms.uHasBackdrop.value=0,this.art.load(t).then(r=>{this.activeTheme===t&&this.art.get(t)===r&&(this.mat.uniforms.uBackdropTex.value=r,this.mat.uniforms.uHasBackdrop.value=1)}).catch(()=>{})}async ensureThemeLoaded(t=this.activeTheme??0){let a=this.art.get(t);if(a){this.activeTheme===t&&(this.mat.uniforms.uBackdropTex.value=a,this.mat.uniforms.uHasBackdrop.value=1);return}try{let r=await this.art.load(t);this.activeTheme===t&&this.art.get(t)===r&&(this.mat.uniforms.uBackdropTex.value=r,this.mat.uniforms.uHasBackdrop.value=1)}catch{}}clearElement(t=!1){this.targetIntensity=0,this.climax=0,t&&(this.currentIntensity=0,this.mat.uniforms.uIntensity.value=0,this.mat.uniforms.uRelief.value=0,this.mat.uniforms.uClimax.value=0,this.mat.uniforms.uMode.value=0)}setStormFlash(t,a){this.mat.uniforms.uStormFlash.value=t,this.mat.uniforms.uStrikeX.value=a}update(t,a,r,i){this.currentIntensity=N.lerp(this.currentIntensity,this.targetIntensity,Math.min(1,t*(this.activeTheme===null&&!this.targetIntensity?13:5))),this.climax>0&&(this.climax=Math.max(0,this.climax-t*1.25)),this.mat.uniforms.uTime.value=a,this.mat.uniforms.uIntensity.value=this.currentIntensity,this.mat.uniforms.uClimax.value=this.climax,this.mat.uniforms.uParallax.value.set(r,i)}dispose(){this.activeTheme=null,this.art.clear(),this.mesh.geometry.dispose(),this.mat.dispose()}};function Tr({element:e,hint:t}){return e==="pilot_land"&&t.includes("[forge:1,")||e==="pilot_green"&&t.includes("[mono:4,")||e==="pilot_duet"&&t.includes("[field:0,9,")}var mt=class{constructor(){u(this,"held");u(this,"weight");u(this,"hidden",[]);u(this,"age",0);u(this,"z",0)}get active(){return!!this.held}hold(t){let a=t.root;if(this.held||!a.visible||!(a instanceof C))return!1;let r=a.material;if(!(r instanceof G)||!r.visible||!r.uniforms.uHandoff)return!1;this.held=t,this.z=a.position.z;let i=a.userData.handoffReach??0;a.position.z=Math.min(this.z,-.65-(a.parent?.position.z??0)-i),this.weight=r.uniforms.uHandoff,this.age=0;for(let o of a.children)o.visible&&!o.userData.boundToSurface&&(this.hidden.push(o),o.visible=!1);return!0}step(t){return this.weight?(this.age+=t,this.weight.value=1-N.smoothstep(this.age,0,.15),this.age<.15?!0:(this.reset(),!1)):!1}reset(){for(let t of this.hidden)t.visible=!0;this.hidden.length=0,this.weight&&(this.weight.value=1),this.held&&(this.held.root.position.z=this.z,this.held.clear(!0)),this.weight=this.held=void 0}};function ht(e){e.root.traverse?.(t=>{t instanceof L1&&t.dispose()}),e.dispose()}var Mi={...ea,pilot_duel_earth:"#F0B961",pilot_duel_water:"#48D9FF",pilot_duel_wind:"#76F4BD",pilot_duel_fire:"#FF6321",pilot_duel_light:"#FFEBAD",pilot_duel_dark:"#BC78FC",pilot_green:"#4ADE80",pilot_white:"#FFF0B8",pilot_black:"#A855F7",pilot_blue:"#38BDF8",pilot_red:"#FF6A2B",pilot_wur:"#FFE0B0",pilot_ubg:"#66EAC9",pilot_wbr:"#FFA16A",pilot_wbg:"#F6D993",pilot_urg:"#6CFFD1",pilot_wub:"#A0C9F9",pilot_ubr:"#EA765C",pilot_wrg:"#FFE095",pilot_brg:"#EE9147",pilot_wug:"#AAEDDA",pilot_aether:"#BFE4FF",pilot_land:"#FDE49C",pilot_space:"#C6BFEC",pilot_ring:"#FFD47C",pilot_ignite:"#9AE5EF",pilot_charge:"#FFCCA1",pilot_seal:"#FFE898",pilot_azure:"#8BCAFF",pilot_ruby:"#FF7349",pilot_confluence:"#FDE6A1",pilot_sundering:"#FFD6C9",pilot_skycoil:"#8DE2FF",pilot_songflight:"#FFE594",pilot_conduit:"#A5DBFF",pilot_anima:"#9AE5EF",pilot_facet:"#B3C8FF",pilot_reserve:"#FFD88F",pilot_unseal:"#EBC494",pilot_armour:"#B9DAEF",pilot_drive:"#8EDAFF",pilot_lotus:"#C5A8FF",pilot_sapphire:"#7CCAFF",pilot_vault:"#FFC37F",pilot_duet:"#E9C685",pilot_tamer:"#5AC6FA",pilot_refract:"#F5E2CA",fire:"#FF7226",water:"#4CD8FF",ice:"#A8F0FF",wind:"#7AF5D4",earth:"#E5A24C",fighting:"#FF6A2B",steel:"#B2EAFF",pokemon_metal:"#D4E4F7",pokemon_dragon:"#E8C458",pokemon_trainer:"#FFD699",lightning:"#7AC8FF",light:"#FFE58F",psychic:"#D27CFF",darkness:"#9E62FF",sakura_dark:"#A6C4FF",grass:"#74EB7B",sakura:"#FFB6CE",void:"#9B4DFF",nameless:"#FF92C8",sakura_hope:"#FFD5A2",divine:"#FFD966",abyss:"#C8429A",vortex:"#52D2FF",ygo_dark_dragon:"#FF2E3B",ygo_warrior:"#F59E0B",ygo_water:"#4CD8FF",ygo_machine:"#B8D4EE",ygo_spell:"#2AF5C2",ygo_spell_legacy:"#2AF5C2",ygo_trap:"#FF2E88",ygo_trap_legacy:"#FF2E88",ygo_ritual:"#4DA3FF",ygo_ritual_legacy:"#4DA3FF",ygo_fusion:"#B45CFF",ygo_fusion_legacy:"#B45CFF",ygo_synchro:"#72FFD4",ygo_synchro_legacy:"#72FFD4",ygo_xyz:"#FFC84A",ygo_xyz_legacy:"#FFC84A",ygo_link:"#3FA8FF",ygo_link_legacy:"#3FA8FF",ygo_pendulum:"#36E5B8",ygo_pendulum_legacy:"#36E5B8",ygo_wind:"#48F2C8",digivolve:"#38D4FF",digimon_fusion:"#FFF3C4",digimon_tamer:"#FFAE42",digimon_option:"#38F5E0",mtg_mana:"#E8C36A",mtg_artifact:"#FFE6A0",mtg_blue_arcane:"#38BDF8",mtg_black_swamp:"#A855F7",mtg_white_sanctuary:"#FFF0B8",mtg_red_mountain:"#FF6A2B",mtg_green_forest:"#4ADE80",mtg_planeswalker:"#FFE8A3",rb_fury:"#FF5A36",rb_calm:"#2FD695",rb_mind:"#38BDF8",rb_order:"#F4C95D",rb_chaos:"#BD72FF",rb_body:"#EB8A2F",rb_hex:"#9EB7B5",prism:"#FFD878"};function l1(e,t){if(e==="digivolve"||e==="digimon_tamer"||e==="digimon_option"){if(/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/.test(t)){let a=Oe(t);return{primary:a.primary,secondary:a.isDual?a.secondary:a.isAce||a.isXAntibody?a.crest:void 0}}}else if(e==="digimon_fusion"&&/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑/.test(t)&&!/圣白|奥米加|omnimon/i.test(t)){let a=Oe(t);return{primary:a.primary,secondary:a.isDual?a.secondary:a.isAce||a.isXAntibody?a.crest:void 0}}else{if(e==="psychic"&&/\bfairy\b|妖精/i.test(t))return{primary:"#FF8AD4",secondary:"#FFE4F6"};if(e==="pokemon_trainer"&&/ace\s*spec|王牌规格/i.test(t))return{primary:"#FF4DA6",secondary:"#FFB3DA"};if(e==="mtg_mana"){let a=it(t);if(a==="void")return{primary:"#C8D4EA",secondary:"#C5B4E3"};if(a==="land")return{primary:"#D6D4CE",secondary:"#B8BDC6"}}}return{primary:Mi[e]}}var Pi=.78,Sr=C.prototype.onBeforeRender,Mr=C.prototype.onAfterRender,gt=class{constructor(){u(this,"axis",new W);u(this,"inverse",new T1);u(this,"bound",[]);u(this,"owner");u(this,"low",0);u(this,"high",1);u(this,"before",t=>t.getContext().depthRange(this.low,this.high));u(this,"after",t=>t.getContext().depthRange(0,1))}reset(){if(this.owner){for(let t of this.bound)t.onBeforeRender=Sr,t.onAfterRender=Mr;this.bound.length=0,this.owner=void 0}}align(t,a,r){if(!a?.dims)return this.reset();let{group:i,dims:o}=a,s=this.axis.set(0,0,1).applyQuaternion(t.quaternion),n=s.dot(t.position)-s.dot(i.position),{x:c,y:d,z:f,w:p}=t.quaternion,m=t.projectionMatrix.elements,h=2*(Math.abs(c*f-d*p)/m[0]+Math.abs(d*f+c*p)/m[5]),g=(t.position.z-r+Pi)/(s.z+h);s.applyQuaternion(this.inverse.copy(i.quaternion).invert());let x=.5*(Math.abs(s.x*i.scale.x)*o.width+Math.abs(s.y*i.scale.y)*o.height+Math.abs(s.z*i.scale.z)*(o.depth+.01)),k=n-x,w=n+x;if(w<=g||k>=g||k<=t.near)return this.reset();let T=(1/k-1/g)/(1/k-1/w);if(this.low=(1-T)*(1-t.near/k)/(1-t.near/t.far),this.high=this.low+T,this.owner!==i){this.reset(),this.owner=i;for(let y of i.children)!(y instanceof C)||y.material.transparent||!y.material.depthWrite||y.onBeforeRender!==Sr||y.onAfterRender!==Mr||(y.onBeforeRender=this.before,y.onAfterRender=this.after,this.bound.push(y))}}};var Pr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Er=`
  precision highp float;
  uniform float uProgress;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float radius = mix(0.06, 0.95, uProgress);
    float width = mix(0.16, 0.035, uProgress);
    float ring = exp(-((r - radius) / max(width, 0.01)) * ((r - radius) / max(width, 0.01)));
    float fade = (1.0 - uProgress) * (1.0 - uProgress);
    float alpha = ring * fade * 0.52;
    if (alpha < 0.01) discard;
    vec3 col = mix(uColor, vec3(1.0), ring * 0.55);
    gl_FragColor = vec4(col * 1.04, alpha);
  }
`;var Lr={\u767D:"#ffeaa1",\u84DD:"#57bfff",\u9ED1:"#bb79ef",\u7EA2:"#ff5933",\u7EFF:"#49dd85"};function Fr(e){let t=e.split(/MTG\s*·/i)[1]?.split("\xB7")[0]??"",a=Array.from(new Set(t.match(/[白蓝黑红绿]/g)??[])),r=Lr[a[0]??""];return{primary:r??"#bfd6e9",secondary:Lr[a[1]??""]??r??"#ffe1a3",ritualVariant:a.length}}var Ei=new Map([["clow/\u6728\u4E4B\u672C\u6A31",["sakura",3]],["clow/\u5927\u9053\u5BFA\u77E5\u4E16",["tomoyo",4]],["clow/\u674E\u5C0F\u72FC",["syaoran",5]],["clow/\u6728\u4E4B\u672C\u6843\u77E2",["touya",6]],["clow/\u89C2\u6708\u6B4C\u5E06",["kaho",7]],["clow/\u53EF\u9C81\u8D1D\u6D1B\u65AF",["kerberos",8]],["sakura/\u79CB\u6708\u5948\u4E45\u7559",["nakuru",9]],["sakura/\u65AF\u6BD4\u5948\u9C81\xB7\u592A\u9633",["spinel",10]],["sakura/\u67CA\u6CFD\u827E\u5229\u6B27",["eriol",11]],["sakura/\u5E93\u6D1B\xB7\u91CC\u591A",["clow",12]],["sakura/\u6728\u4E4B\u672C\u6A31",["sakura",13]]]);function Rr(e){let t=/(?:^|·\s*)(Clow|Sakura) Card\s*·/i.exec(e);if(t){if(/^月城雪兔\s*·\s*Sakura Card\s*·\s*角色书签(?:\s*·|$)/i.test(e))return{series:"sakura",subject:"yukito"};let r=t[1].toLowerCase()==="clow"?"clow":"sakura";if(/^\s*角色书签(?:\s*·|$)/.test(e.slice(t.index+t[0].length))){let o=Ei.get(r+"/"+e.slice(0,t.index).trim());if(o)return{series:r,subject:o[0],bookmark:o[1]}}let i=/^THE ([A-Z]+)\s*·/i.exec(e)?.[1]?.toLowerCase();return{series:r,subject:i??""}}if(/(?:^|·\s*)(?:洛卡纳|三国杀|MTG|Riftbound)\s*·/i.test(e))return;let a=/(?:^|·\s*)(Grass|Fire|Water|Lightning|Fighting|Psychic|Darkness|Metal|Colorless|Fairy|Dragon|Energy|Trainer)\s*·/i.exec(e);if(a)return{series:"pokemon",subject:a[1].toLowerCase()}}var Cr={pilot_green:async()=>{let[e,t,a]=await Promise.all([import("./part-K633M6UJ.js"),import("./part-7WDQMR3Y.js"),import("./part-ZPIM6BZZ.js")]);return new t.MaterialField(a.wildGrowth,"mono",a.makeCrown).withLeafMap(e.herbarium())},pilot_red:async()=>{let[e,t]=await Promise.all([import("./part-3KIGK4K3.js"),import("./part-XHCK2I7B.js")]);return new e.Field(t.heatFront,"mono")},pilot_duet:async()=>{let[e,t]=await Promise.all([import("./part-7WDQMR3Y.js"),import("./part-VPF66FWS.js")]);return new e.MaterialField(t.duet,"mtg")}},$={pilot_green:["pilot_green"],pilot_red:["pilot_red"],pilot_duet:["pilot_duet"]};var vt=class{constructor(t){this.readMusic=t;u(this,"group",new qe);u(this,"heldDepth",new gt);u(this,"instances",new Map);u(this,"pending",new Map);u(this,"shockMesh");u(this,"shockMat");u(this,"element","prism");u(this,"profile");u(this,"cardAspect","standard_tcg");u(this,"level",1);u(this,"active",!1);u(this,"age",99);u(this,"elapsed",0);u(this,"playSeq",0);u(this,"lifetime",0);u(this,"compiled",new Set);u(this,"playingKeys",[]);u(this,"visHalfW",1.45);u(this,"visHalfH",3.05);u(this,"disposed",!1);u(this,"warmedElements",new Set);u(this,"warmQueue",[]);u(this,"warmRenderer",null);u(this,"warmCamera",null);u(this,"warmRafId",null);u(this,"undoPreview");u(this,"outgoing",new mt);this.group.position.set(0,0,1.42),this.shockMat=new G({vertexShader:Pr,fragmentShader:Er,uniforms:{uProgress:{value:1},uColor:{value:new te("#FFD878")}},transparent:!0,blending:v1,depthWrite:!1}),this.shockMesh=new C(new ne(5,5),this.shockMat),this.shockMesh.position.z=-.85,this.shockMesh.visible=!1,this.group.add(this.shockMesh),this.group.visible=!1}touch(t){for(let a of t){let r=this.instances.get(a);r&&(this.instances.delete(a),this.instances.set(a,r))}}ensureModule(t){let a=this.instances.get(t);if(a)return Promise.resolve(a);let r=this.pending.get(t);if(!r){let i=this.lifetime;r=Cr[t]().then(o=>{if(this.disposed||i!==this.lifetime)throw ht(o),new Error("Inactive reveal");return this.pending.delete(t),o.root.visible=!1,this.instances.set(t,o),this.group.add(o.root),o}).catch(o=>{throw this.pending.get(t)===r&&this.pending.delete(t),o}),this.pending.set(t,r)}return r}scheduleWarmPump(){this.disposed||this.warmRafId!==null||this.warmQueue.length===0||typeof requestAnimationFrame=="function"&&(this.warmRafId=requestAnimationFrame(()=>{if(this.warmRafId=null,this.disposed||!this.warmRenderer||!this.warmCamera)return;let t=this.warmQueue.findIndex(r=>$[r].every(i=>this.instances.has(i)));if(t<0)return;let[a]=this.warmQueue.splice(t,1);if(a){let r=$[a].filter(o=>!this.compiled.has(o));this.instances.has("preFlipRitual")&&!this.compiled.has("preFlipRitual")&&r.unshift("preFlipRitual");let i=r.shift();if(r.length&&this.warmQueue.unshift(a),i){let o=this.instances.get(i);try{this.warmRenderer.compile(o.root,this.warmCamera,this.group.parent instanceof ve?this.group.parent:void 0),this.compiled.add(i)}catch{r.length&&this.warmQueue.shift()}}}this.scheduleWarmPump()}))}releaseIdle(t=0){if(!(this.active||this.disposed)){this.outgoing.reset(),this.restorePreview(),this.lifetime++,this.pending.clear(),this.warmRafId!==null&&cancelAnimationFrame(this.warmRafId),this.warmRafId=null,this.warmQueue.length=0,this.warmedElements.clear();for(let[a,r]of this.instances){if(this.instances.size<=t)break;this.instances.delete(a),this.compiled.delete(a),this.group.remove(r.root),ht(r)}}}syncViewport(t,a,r){let o=Math.max(2,r-.57)*Math.tan(N.degToRad(t*.5));this.visHalfH=o,this.visHalfW=o*Math.max(.35,a)}prepareReveal(t,a,r="",i){if(this.disposed)return;let o=this.warmQueue.indexOf(t);o>0&&(this.warmQueue.splice(o,1),this.warmQueue.unshift(t));let s=$[t].filter(d=>!this.instances.has(d));a&&!this.instances.has("preFlipRitual")&&s.unshift("preFlipRitual");let l=this.lifetime,n=()=>{if(!r||i==="T1"||this.disposed||this.lifetime!==l)return;let d=this.instances.get(t);if(!d||!("preparePrint"in d)||typeof d.preparePrint!="function")return;let f=d.preparePrint(r);if(f)return new Promise(p=>{let m=setTimeout(p,i==="T2"?450:1600),h=()=>{clearTimeout(m),p()};f.then(h,h)})};if(!s.length)return n();let c=async d=>{try{await this.ensureModule(d)}catch{!this.disposed&&this.lifetime===l&&await this.ensureModule(d)}};return Promise.allSettled(s.map(c)).then(n)}async prepareElements(t,a){if(this.disposed)return;let i=[...new Set(t.flatMap(l=>$[l]))].filter(l=>!this.instances.has(l)).map(l=>this.ensureModule(l));if(!i.length)return;let o=Promise.allSettled(i);if(a===void 0){await o;return}let s;try{await Promise.race([o,new Promise(l=>{s=setTimeout(l,a)})])}finally{clearTimeout(s)}}warmBookArt(t,a){if(this.disposed||!a.some(i=>i.id==="sakura-character-yukito"))return;let r=this.lifetime;this.ensureModule("sakura").then(i=>{this.disposed||r!==this.lifetime||this.instances.get("sakura")!==i||i.snowRabbit.prepare(t)}).catch(()=>{})}async warmVenues(t,a,r="current"){if(this.disposed||!a.some(o=>r==="current"?/\[motion:/.test(o):xe(o)==="pokemon_trainer"))return;let i=this.lifetime;try{let o=await this.ensureModule("pokemonTrainer");if(this.lifetime!==i||this.instances.get("pokemonTrainer")!==o)return;await o.warmVenues(t,a,r)&&this.lifetime===i&&this.instances.get("pokemonTrainer")===o&&this.compiled.delete("pokemonTrainer")&&this.warmCamera&&(this.warmQueue.includes("pokemon_trainer")||this.warmQueue.push("pokemon_trainer"),this.scheduleWarmPump())}catch(o){if(r!=="current")throw o}}warmColourless(t,a,r){this.disposed||!r.some(i=>/\[forge:2,[456],/.test(i))||this.ensureModule("pilot_space").then(i=>{if(this.instances.get("pilot_space")===i)return i.warm(t,a,r,this.group.parent instanceof ve?this.group.parent:void 0)}).catch(()=>{})}warmUpForHints(t,a,r){this.warmVenues(t,r),this.warmColourless(t,a,r),this.warmElements(t,a,r.map(i=>Ue(i)??xe(i)),!0)}warmElements(t,a,r,i,o=[]){if(this.disposed)return;let s=this.lifetime;this.warmRenderer=t,this.warmCamera=a,i&&this.ensureModule("preFlipRitual").then(l=>{this.lifetime!==s||this.disposed||(l.warm?.(o),!this.compiled.has("preFlipRitual")&&(!this.warmQueue.length&&r.length&&this.warmQueue.push(r[0]),this.scheduleWarmPump()))}).catch(()=>{});for(let l of r){if(this.touch($[l]),this.warmedElements.has(l))continue;this.warmedElements.add(l),this.warmQueue.push(l);let n=$[l];n.every(c=>this.instances.has(c))?this.scheduleWarmPump():Promise.all(n.map(c=>this.ensureModule(c))).then(()=>this.scheduleWarmPump()).catch(()=>{if(s!==this.lifetime)return;this.warmedElements.delete(l);let c=this.warmQueue.indexOf(l);c>=0&&this.warmQueue.splice(c,1)})}}triggerPreFlipRitual(t,a="",r=.82){let i=xe(a);this.clear(!0),this.group.visible=!0;let o=t==="riftbound"?Ga(a,i):null,s=t==="digimon"?Oe(a):null,l=t==="mana"?Fr(a):null,n=l??(o||s?null:l1(i,a)),c=o?.colA??s?.primary??n.primary,d=o?.colB??s?.secondary??s?.crest??n.secondary,f=o?.primary.variant??s?.ritualVariant??l?.ritualVariant;this.instances.get("preFlipRitual")?.trigger(t,c,r,d,f)}fireLoadedElement(t,a,r,i="current"){this.playingKeys=$[t],this.touch(this.playingKeys);let o=n=>this.instances.get(n),s=()=>this.instances.get("fire").trigger(a),l=n=>this.instances.get("particles").trigger(n,this.elapsed);if(t.startsWith("pilot_")){let n=this.instances.get(t);n.setPrint(r,i==="v81"),n.trigger(a);return}switch(t){case"ygo_synchro":case"ygo_xyz":case"ygo_link":case"ygo_pendulum":case"ygo_ritual":case"ygo_trap":case"ygo_spell":{let n=o($[t][0]);n.setPrint(r),n.trigger(a,t,this.elapsed);break}case"void":o("voidEclipse").trigger(a,"void",this.elapsed),l("darkness");break;case"sakura_hope":o("light").trigger(a,"light",this.elapsed),o("sakura").trigger(a,"sakura",this.elapsed);break;case"nameless":o("namelessHeart").trigger(a,"nameless",this.elapsed),o("sakura").trigger(a,"sakura",this.elapsed);break;case"fire":case"ygo_dark_dragon":s(),l("fire");break;case"grass":o("grass").trigger(a,t,this.elapsed),l("grass");break;case"divine":{let n=o("divine");n.setGodPalette(r),n.trigger(a,t,this.elapsed);break}case"digivolve":{let n=o("digivolve");n.setPaletteFromHint(r,i),n.trigger(a,t,this.elapsed);break}case"digimon_fusion":{let n=o("digimonFusion");n.setFusionPalette(r),n.trigger(a,t,this.elapsed);break}case"digimon_tamer":{let n=o("digimonTamer");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"digimon_option":{let n=o("digimonOption");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"mtg_mana":{let n=o("mtgMana");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"mtg_planeswalker":{let n=o("mtgPlaneswalker");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"rb_fury":case"rb_calm":case"rb_mind":case"rb_order":case"rb_chaos":case"rb_body":case"rb_hex":{let n=$[t][0],c=o(n);c.setPaletteFromHint(r),c.trigger(a,t,this.elapsed);break}case"psychic":{let n=o("psychicWave");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"pokemon_trainer":{let n=o("pokemonTrainer");n.setPaletteFromHint(r,i),n.trigger(a,t,this.elapsed);break}case"pokemon_dragon":{let n=o("pokemonDragon");n.setPaletteFromHint(r),n.trigger(a,t,this.elapsed);break}case"mtg_artifact":{let n=o("mtgArtifact");n.setRelicPalette(r),n.trigger(a,t,this.elapsed);break}case"ygo_warrior":o("earth").trigger(a,"earth",this.elapsed);break;case"ygo_water":o("water").trigger(a,"water",this.elapsed);break;case"ygo_machine":o("pokemonMetal").trigger(a,"pokemon_metal",this.elapsed);break;case"ygo_wind":o("wind").trigger(a,"wind",this.elapsed);break;default:{let n=$[t][0];n&&o(n).trigger(a,t,this.elapsed)}}}trigger(t,a="",r,i="current",o=!1){let s=Da(t),l=xe(a,r??Ue(a));if(o&&s>1&&Tr({element:l,hint:a})){let p=this.prepareReveal(l,!1,a,t);if(p){this.clear(!0);let m=this.playSeq,h=this.lifetime;p.then(()=>{!this.disposed&&h===this.lifetime&&m===this.playSeq&&this.trigger(t,a,l,i)});return}}if(this.level=s,this.element=l,this.cardAspect=Va(a),this.profile=Rr(a),this.clear(!0),s===1)return;let n=this.playSeq;this.active=!0,this.age=0,this.group.visible=!0,this.shockMat.uniforms.uColor.value.set(l1(l,a).primary);let c=l.startsWith("pilot_")||l==="ygo_fusion"||l==="ygo_synchro"||l==="ygo_xyz"||l==="ygo_link"||l==="ygo_pendulum"||l==="ygo_ritual"||l==="ygo_trap"||l==="ygo_spell";this.shockMesh.visible=s>=3&&l!=="ice"&&!c,this.shockMat.uniforms.uProgress.value=0;let d=$[l];if(d.every(p=>this.instances.has(p))){this.fireLoadedElement(l,s,a,i);return}this.shockMesh.visible=!c;let f=performance.now();Promise.all(d.map(p=>this.ensureModule(p))).then(()=>{this.disposed||n!==this.playSeq||!this.active||this.age>.05||performance.now()-f>50||(this.shockMesh.visible=s>=3&&l!=="ice"&&!c,this.fireLoadedElement(l,s,a,i))}).catch(()=>{})}previewMaterial(t){let a=this.playingKeys[0],r=a&&this.instances.get(a);!this.active||!a||!r||(this.restorePreview(),this.undoPreview=t(a,r.root))}restorePreview(){this.undoPreview?.(),this.undoPreview=void 0}clear(t=!1,a=!1){this.outgoing.reset(),a||this.restorePreview(),this.heldDepth.reset(),this.playSeq+=1,this.active=!1,this.age=99,this.playingKeys=[],this.shockMesh.visible=!1;for(let[r,i]of this.instances)r==="preFlipRitual"?i.clear():(!a||!this.outgoing.hold(i))&&i.clear(t);t&&(this.group.visible=this.outgoing.active),this.outgoing.active||this.restorePreview()}update(t){let a=Math.min(Math.max(t,0),.05);this.elapsed+=a;let r=this.instances.get("preFlipRitual");if(r?.update(a,this.visHalfW,this.visHalfH),!this.active){this.group.visible=this.outgoing.step(a)||!!r?.root.visible,this.undoPreview&&!this.outgoing.active&&this.restorePreview();return}this.age+=a;let i=this.element==="void"||this.element==="nameless"||this.element==="sakura_hope",o=this.level>=3||i;if(!o&&this.age>2.55){this.clear(!0);return}let s=this.level===2?.18:.22,l=this.level===2?1.05:this.level===3?1.15:1.45,n=this.level===2||this.level===3?1.35:1.6,c=N.clamp(this.age/s,0,1),d=1-Math.pow(1-c,3),f=N.clamp((this.age-l)/n,0,1),p=d*Math.pow(1-f,o?1.75:2.25),m=o?N.clamp((this.age-(l+n*.15))/(n*.8),0,1):0,h=m*m*(3-2*m),g=o?1-h:1,x={dt:a,elapsed:this.elapsed,age:this.age,level:this.level,readMusic:this.readMusic,rise:c,easeRise:d,burstEnvelope:p,inBreathMode:o&&h>.5,breathBlend:h,nonKeeperFade:g,breathFloor:o?this.level===4?.36:this.level===3?.28:.22:0,profile:this.profile,cardAspect:this.cardAspect,visHalfW:this.visHalfW,visHalfH:this.visHalfH};if(this.shockMesh.visible){let k=N.clamp((this.age-.04)/.6,0,1);k>=1?this.shockMesh.visible=!1:this.shockMat.uniforms.uProgress.value=1-Math.pow(1-k,3)}for(let k of this.playingKeys){let w=this.instances.get(k);if(w)if(k==="particles"){let T=this.instances.get("lightning");w.update(x,T?.dischargeAge??99)}else w.update(x)}}alignCardEffects(t,a,r){if(this.heldDepth.align(t,this.active?r:void 0,this.group.position.z),!this.active&&this.group.visible&&r){let o=this.instances.get("preFlipRitual");o?.root.visible&&o.follow?.(t,r,this.group.position.z)}if(this.active&&this.element==="pokemon_trainer"&&r&&this.instances.get("pokemonTrainer")?.contact.follow(t,r,this.group.position.z-.85,this.visHalfH,this.age),this.active&&this.element==="sakura"&&this.profile?.subject==="mirror"&&r&&this.instances.get("sakura")?.mirror.follow(this.age,r.group.rotation,r.frontTexture),!this.active||this.element!=="void")return;this.instances.get("voidEclipse")?.alignToCard(t,a,this.group.position.z)}catchJustClosed(){return!this.active||this.element!=="pokemon_trainer"?!1:!!this.instances.get("pokemonTrainer")?.justClosed}getStormFlashState(){let t=this.instances.get("lightning");return t?{flash:t.cloudFlash,strikeX:t.strikeOriginX}:{flash:0,strikeX:0}}dispose(){this.heldDepth.reset(),this.outgoing.reset(),this.restorePreview(),this.disposed=!0,this.playSeq+=1,this.warmRafId!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.warmRafId),this.warmRafId=null),this.warmQueue.length=0;for(let t of this.instances.values())ht(t);this.instances.clear(),this.shockMesh.geometry.dispose(),this.shockMat.dispose()}};var c1=e=>e<.56?8.3:7.5,Ar=(e,t,a=c1(e))=>e<.56&&t>=.58?a+1.15:a;function Li(e){switch(e.phase){case"CARD_INSPECT":return e.cardMeshes[e.currentCardIndex];case"SETTLEMENT_ZOOM":return e.cardMeshes[e.zoomedCardIndex];case"SINGLE_INSPECT":return e.cardMeshes[0];default:return}}function Ir(e,t,a,r){let i=Li(t);if(!i||e==="both")return r();if(e==="effect")return i.drawProofLayers(!0,!1,r);let{burst:o,backdrop:s,rimLight:l,baseRimColor:n}=a,c=o.group.visible,d=l.intensity,f=l.color.r,p=l.color.g,m=l.color.b,h=s.mesh.material.uniforms.uIntensity,g=h.value;h.value=0,o.group.visible=!1,l.intensity=.72,l.color.copy(n);try{i.drawProofLayers(e==="art",!0,r)}finally{h.value=g,o.group.visible=c,l.intensity=d,l.color.setRGB(f,p,m)}}var Fi=`
  ${ra}
  uniform sampler2D uNoise;
  uniform float uAspect;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
  void main(){
    float u=vLeaf.x,v=vLeaf.y,k=vLeaf.z;
    float light=vLight.x, transmission=vLight.y;
    float a=abs(v);
    vec3 col;
    float alpha=vLight.w;
    if(vLeaf.w<.5){
      float side=transmission*v;
      float z=sqrt(max(.0,1.-v*v));
      vec4 grain=texture2D(uNoise,(vec2(v*2.2,u*9.)+k*139.)/256.);
      float face=.29+.51*z+.46*side+.23*(grain.g-.5);
      float bark=face*(.41+.53*grain.r+.37*grain.b);
      float sun=light*(.11+.65*bark);
      float root=1.-smoothstep(.04,.47,u);
      col=mix(vec3(.036,.021,.017),vec3(.393,.237,.125),sun);
      col+=vec3(.114,.203,.046)*u*u*sun;
      float barkLight=max(.0,side)*grain.a;
      col+=vec3(.45,.31,.089)*light*barkLight*vLight.z;
      col*=1.-.47*root*(.74-.49*side);
      float vein=smoothstep(.39,.76,grain.r*.65+grain.b*.35);
      col+=vec3(.94,.592,.115)*vBud.x*(.038+.39*vein+.32*barkLight)*(.4+.6*vLight.z)*(1.-.34*u);
      col+=vec3(.28,.4,.039)*(1.-vBud.y)*(.19+.56*sun);
    }else{
      float lamina=clamp((u-.105)/.895,.0,1.);
      vec2 sampleLeaf=bladeSample(lamina,v,k);
      float grain=sampleLeaf.r-.47;
      float tissue=u-.178*a-.112*a*a+.033*v;
      vec4 speck=texture2D(uNoise,(vec2(37.*tissue,14.*v)+110.*k)/256.);
      float lane=sin(tissue*(18.+5.*k)+1.9*k+.21*speck.r);
      float veins=exp2(-28.*lane*lane)*(1.-a);
      float spine=exp2(-141.*v*v)*(1.-.55*u);
      float vein=veins*.094+spine*.42;
      float shade=.835+.11*speck.g+.092*lane*lane+.59*grain;
      float turn=.79+.23*smoothstep(-.12,.13,v)*sin(12.9*k);
      float power=light*transmission*shade*turn;
      vec3 hue=mix(vec3(.091,.446,.067),vec3(.604,.731,.084),smoothstep(.17,.89,k));
      vec3 dark=vec3(.003,.028,.012)+vec3(.012,.039,.013)*k;
      col=dark+hue*power*(.29+.71*power);
      col+=vec3(.354,.489,.089)*vein*light;
      col+=vec3(.033,.085,.021)*transmission*(.76+grain);
      col*=.936+.39*grain;
      float edge=smoothstep(.75,.97,a);
      float edgeLight=vLight.z*vLight.z*light;
      col+=vec3(.88,.881,.367)*edgeLight*(.083+.48*edge);
      float glint=exp2(-90.*(u-.77)*(u-.77))*vLight.z*light;
      col+=vec3(.252,.418,.086)*glint;
      float haze=vPoint.x-uAspect*.111;
      float sky=exp2(-dot(vec2(haze,.966-vPoint.y),vec2(haze,.966-vPoint.y))*313.);
      col+=vec3(.87,.729,.33)*sky*(.13+.37*power);
      vec3 stalk=mix(vec3(.108,.063,.024),vec3(.42,.45,.123),min(1.,light*(.38+.25*v+.37*transmission)));
      col=mix(stalk,col,smoothstep(.096,.206,u));
      float shape=mix(1.,sampleLeaf.g/max(.29,sqrt(max(.0,4.*lamina*(1.-lamina)))),.6);
      float contour=mix(1.,clamp(shape,.61,1.),smoothstep(.16,.29,u));
      alpha*=1.-smoothstep(contour-.13,contour+.02,a+.048*(speck.a-.5));
    }
    float m=max(col.r,max(col.g,col.b));
    col/=1.+max(.0,m-.64)*.91;
    gl_FragColor=vec4(col,alpha);
  }
`;function Dr(e,t,a="Canopy"){let{endpoints:r,shape:i,origin:o,travel:s,limits:l}=t,n=new q1,c=[],d=[];for(let m=0;m<=6;m++)for(let h=0;h<3;h++){c.push(m/6,h-1,0);let g=m*3+h;m<6&&h<2&&d.push(g,g+3,g+4,g,g+4,g+1)}n.setIndex(d),n.setAttribute("position",new ge(c,3));for(let[m,h]of Object.entries({aEndpoints:r,aShape:i,aOrigin:o}))n.setAttribute(m,new Ft(new Float32Array(h),4));n.setAttribute("aTravel",new Ft(new Float32Array(s),2)),n.instanceCount=0;let f=new G({name:a,uniforms:e,vertexShader:ia,fragmentShader:Fi,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,side:g1});f.forceSinglePass=!0;let p=new C(n,f);return p.visible=!1,p.renderOrder=-1,p.frustumCulled=!1,{mesh:p,limits:l}}var Ri="eNrsveuO68iVJvoqhH94xCAVKd7JvYsuVNntbgPutuGyZzAYDxqUREmspEhtksqUslzvfvCtFUEGKVWVT+P8OmgbtTNTivtlxbp+64dfXaq6Hf6zLpr9rz798KvNrz79n+Za1+6v/t5cunJX9VXbWKfqeLpYh7oths9/b65NdWi7s9UX50tddv7vrOt/tFVfGl9RUev6b0Wzbw8H9/qX8q0savf62+vgXv/clW9Ve+3d6zf9pdwN7vWbY+le/1qVnXv9riz37vUb9/qt0dxbuQut62+Lbv/5781b0d2r5ogPfevtb2+f/95wd30xrPi3m/1DVw7XrrF2dXG+rG7uRrqetD//qMueiv7keytq42L/8PfGQnuB9SU/dMVuWF3k7X4T+GglvU3gudLzgjhzpRckaWLbn1Hji5Pv22H1xf0i7x83x8ukl/E3qndua/VF3pwv8m6LL/ID34+jaLBs/nIUvnXQo5i1NpS34dqV/u9WvN4uZtt2q4vtyMg5iINYBXLtS3Gw7Rc/iqUtb9wb/m9Z+j/ue/9de3hcL0++rDzp3MSNFmss/Md2Wz4ULm8Xf7V+KPvdpR14Tl8WRdVq2fPyvy/qWrVdt++u2qDqeHIfR7fuz207nPqhvKxQmIrp/umY7P9aXMbe8ala01e1pl94TX9xVb/Qqr6KV72qr3pVqT51+PJi/bkYdqeyt9qDdSg6q76eq6a99lZf7qtz2QzS+pdid7J2ZV1bu6LrKpRtSqsvy/1nq2iK+j5UO9VY3x4G69K1h6ouXatpLRqKVe6PZS+tb/Zv5W7AfazQ/qXoiqG0Dl17toZTae2Kaz9Uu14aS/u7a6+3Qi1mvyvqUv0+qJ9dsa+u/Wy1DvkXQUU/jx+GVpf/1GIdsFjm8tB0/lgWb6XVte3ZOrQdD7LtSmtbHvCD/sa6bNtrsy+6O9aqL632OuC7sZn2OpSddSrq1hpa66PsWqttLLFth5Ow+mpf9rrF3alojqANWF1eCDUf9KMOwMFey+iz8d2+rIciR4n1qpO3+1pGtmDC4cl1KEPBC+TK0JVxqifIa3co9mU+P5cy9F0Zuefitiq2/QoNy5vtjr/fbXveRklkhIbh0r/2y4q7VD2LlfQ3Tiff7cXhRe/C7Dr2XZmlbic/bLGSYeDIIBZ91axi6aeikzdnECsZOR1G4UhPoFFu0rLESqaJ4Kta4ttA/SG9VJT2ePCNI1E1r7+t2+t+RsPUd0VOd/Fim2doqz4Uvgw9x5NBIlaFvH9g0WcFd7pgJFPHk7EnVlv5fjPLqUWQUSgKRwae2DrSi8TOHGc/dNfdYH13Kev6B3XsP6utu9b154naqF/7S9GoX8vdqf38I7VG9a2uLPb0myJXl7Kr2r2eNJfpP/dyyPGkqVH2Eh3ltD++jPihs8cv0TV/GTx+icHk3Mv4GUaVc6M4F2HkSD+KBbe0WJp+olVqdkNXvY6UXN3/Qv3c6pno2tPBWhd4Qm+2YGotN+4WZHfR+rYshpVaBt1211VvRf1TPamPj2Xey2GtCs8ux+VU9GV+bver4lg6nvRcXhZ77UlvMVueXHEs3cLd2g6vlaAJcCXUcYtjaQtVllqn0jOq/hcwLmcijJVVNHs0XRavVl02x+HUS+t/XP4HqHBR40jcraohanboinNptQfVCj46t28gSIe6fZfWN7eqqKmtYXfCxzUoZE8Fh65o+rey60urrz5K61Ddyr1By8/tUPbqmrnjZqIh9dfuOoDXUmd8Rs2Hqi7nLMUvUvTLI0XndyRHY2sZrWWUiVUn73QlZ1v2nsuNlzhyE8eikx/4T33/5SVHK6t391w1K+n5vvsu1DQWRBEvhWavlqd6Opdq0jLLMhekTKxkHDsyCInoDU4QS9HJo20LTeRWTNLQPEjcJh5pXCzow/GMB1nmyjBLRkqOmUuarjv+Sa/FnDSei8G3+kvV+OqeFfPT3ucYW2G7u3zX9qtiMTtUX+3c3l337u7hih3rqlFP+l4fg+qjnG13ke9fMGa52Ww2nkvfz/tgHq0QvrRpsfTftDnSj10vkHgf/MVXXiRdGeKbTTZ+I6PQGCax0fuuOgz6sNKP96rZj2wHlRmqRjMg+7Lp51P4kl/WqCIGfXLkzcGx8mljvViKi7w7nkzFgNFs+JXzU3x+W3sy9MQwP1BFzlfoi/AySANB4MrYcwfhy2Becpsz47T64vCCbIJEDK7c+KEYbNsNE+n66NnFEV/yk1UziFXhyCgWW1vQ1KbTQTM/V03ZFfoRebUtzLw6rF7z3JO2aodkD09uUlcmceTKwOdV5nL+vJzcpLErwyR0ZTYrFyzKhWjPC2NXRpFZLnzo13elD7lnEyVGuWjZb4ZVjENXBqFvlIsf2sNdCl0IU/ZnIrHVYSDGz/q23d9dqzhvy866Nvuys3bt+dKVPWTPvzfWfAIJ+otcmQSekqVeXqy/nkprXx2robeKrrTabl925d76X3/79i//Kq1v67LZW8X++7ZqQHV3bd1eu96qGnCPRH374lxSS7tr1xHb/pfyUJe7odxbdXU8DWA5C6trd69K7u0VP4umwP2j77rdFbX1VlaNVFtdt/tJbqJ9VqJxbnJtXuDKNFEPanVYXb/9ytuMK6iPy/Xb2fdmgdvKOFNtt5KeuH5r267+FM/n9VsXjdrudd7MRqqbx2czN+uYrXFtPuyzjh863+jeXXOSm8iVYepef2pYZtkIbGyEsugPdAXiRNHssep4HIrGuldlvbeK5q43oT/R3jel1V6Kuux3ZTNY53JfXc/S+iO2htshKaHE9hPhqYY7XdrpFT5Xw7Tv79VwgkRyqN5K663shgp7vC06ki9ozXZtW+fmOvhymmMkbdxMR/oJkahQBuLmkJ5D+KlaUWrmvejOs2Y8o5kQzXgZMeV4NWLpiRtXXmwGRuOiLfc6VQ+oOl5GX7Awv7quZRjZIuQhEHVSzPKfr3Vf0mFlXm5Xt7vXz+PZ7YeiG6Y/u7LYnaY/67bYT39tu7IYjG/3xXsz/XUp+n7667W8YyCjPodIwLUrVzwezecwv62ekvwkaTjOXpzkOBK1IieJwYgVsaUnSdNwB1d6KT3sme3IMBDqC2KfxbyoI8ONK30vdmXs62Xi0fRDVwzFX6tzuaLxqDGid1U9n6SFSPqRI1NP0LbbXOi1vOd8DGJfegl/iAHnMkrpuOiRgdUnycYcKpenyefSD3xHel42q8IlaFFyGcV4zf1Fm5vMf9Iob1puFoWkEWAM3qy8PRM+/cT1ZBKTPk9NEjs87pGxQyeJk5DPlptLY73RjheYh/s0KbKeqB//UtZVefhMNDe0Olzv7+jbue7jAs7/B75uvjXsmBdlSR/8hYxcucHDl2Wp7a5Q3NHf3l9kkJjf2y+B1Hc3tHqTkebhuMPOnAGKrXrZHTVrBkGmsN1ebukXUy+oFEUjg/CDpte/yZlgqzY30uiACuPtNajqP/6h/mbKfP32BZ9OXxkfb0Y6YAhuVXN8evvmF2yxi7PNFnvoTANXBlHgSN+bn8CR8qg3vG+v3a6EZLUt6/adSHJXnaX13bl9hSqprnvrepmUXsOpI4mjGk7UyLlt2gFPQKGVZdL6xmqKrmvfrUPR4KU+tYNVfl/uhsI6tHXdvvfWtqjrCtoz61JAvlOvd9ldL2hjRX/1r3d3YmkDq+hP7nxx+lOxLxfkiSc7uK85XXmXlAHmGrinKl/eQa5+z/mouBd5tw2a2lb1s5sDgSt17uBnoa/OUlemsVGvrt7KXHqRo2+4WMkkICafeGcpBufVNiqUTdkd7znqOZAKHBmkgglHkohTZQsM5bO+UNe3/LKmK3UXdxFIMI/TDbnU13OZz/RFq+ubvAkvkM6re32Td+F5cj0IT248e6q4rbBHz2oGvnSoWVSVic+N+AEa8WUQqy9vwpeeP59aj/OUy9gXXKajuXFXcms8bqR/y+XG9xx0Ao3axvOEpq9KKCv6HBIhRgWiGooVdQDZ0JFeJu60wkEqxX3tST+AGPHCbU+tvLW0RDOKmoHbdakxRwbZWoahOBa9I31fj7YzprUvL8Mp54ZM0ryWGy916R+cJUjJeGJ4NycOZNcWdZ8rjp3OUOLKTRBMJY5tvR8L4IB5kEz8qQAN9beKH1IyQsKtQJbwbbfoT0L6IU+KKuo6Ipd+6sgs1FO7m986OQ1P8KkUK7nxHVpLVfg2/mIrFucu/Fhisn7qGL293mlwuM66bZcWDvcBjFog+CKb5+VSdK84B4p1xrr9Rka//rXedvsr6UfMSL+8WP/atdeLQXYglpCss68OhxIChlU11VCRtFC3u2qooOH/l7eyu3NfqqFT0VtFYxWX8kZ6qGNXvFXDXVr/0dLZLGrrvbpA4rHqtr2UezBr1z3zsXVBBJCUB223Ao/7fb75/P1XwefvHUdx/UoXmvPz8b1i8Cdd6EibSDFqfLkf6GUZ1pr6eNlabrJEHFzSz5ll33LpE/+wycSpcuQm9OhGHAQu/6wo3cf/nb+J/bCWQZqK/SD2g1nivdpDE+A5e+iyvdBz5CYKxUE1Q7Soy0cysZabMEErpDjwpDg4rzauwZq7mvV+KOo6V/ofSMmZ7+6HOZezwb2gT1U5HzximLrjUTAHcuyKquHBdPL2snqv9g4UCbbbyfsLVAsYvo9p6np81pwcY1FKFmrFFpMOcBXLUNCn8oaWhOcH0jkIHzKDJyNcy8gNZCgG5zBpZ34cD/ShrnavZZdf2vfVyJCoC3S0XV8ah//7csiV0EC0J9RUc2sLT0b+dN9WYSrXni/xOBgNXCAg8UwuSpGUSDfzlPTTv96Xl9uTcSC+L2mDvchRowXDnopZQ5l0A7QzNQQSBduHog7coi0wBjaJjLN0qCh6mWhKFjq+9ITucGyVJaui7l1UcmWc2II3CsQ0dE6VCGXqLYbBerDrm6v0SJ7vyk2a2S7rwEjCk1loy04wBeKBGFxd/3rXPJJmQuqqKReK4GpfMk+yv6tfjrCOKu5kxpGQsf2/wIy8t+0+14wphNpD1ZXjBxBP+7IY/4YE3EB+Hj+BBPp+KovpE888YycSOagAdn+NM4n/0IuLvm1Sw/Zlwe3a5vlqL2XzXVnkfVlQZVQyvn6v6j2xUmiHq0/FzNez6oeiGXKje90nDYyHMDVi8yIYLdxy2op7fuG3S7Hzt1xuwowJEGxpr0aVrjrnMtv4UGJyEZlksxKgrv87l2mYOqQAxQDwWyBo0UA+YkEDIsoiMKap9rnqurYjTfOr/ZXcfL325CdPjlzbGxMnaE13N6FdMu5r6tXkOq9dD34WcptYySAi4Zm5wSjFhV9K/bnBZ6YR8UGklBeezLwFO3btjmUuN7GjahB/EqaCeh2Zi6Lq6CLilNMBlz6bY/UXRdXxxZKBT5wTqBMdHyGD2OBSrg2Vp0ZMdiaB6XYT2i6MiuNu8+7z3VY1+2ujekrCFAqe2JWpH6lTL2SQTRwsPckLBhb8ayJj53UtNwlUycT/xhJvoxgM9ve96i9P6nqRTKD+zgS1Lo9r6UWBGNwwk+KNVOOB/m5rLvVuyGWcqG/A9gYCXbCJRjO99/65gOF5vsM2sNUbaD+eSD+BuK60zmr/i+a1z99gHNmE0ZrOKl5HXA5YFTapWO2GtQxN8WR3HfIFy5qQgt2l5szTsiuGoezUm0TfioA5vcCRmccTupk3u7iTNo+OGHhoOnAOXl++RNPJUNyhYl19DCEi9x/bLaoO71HkyCASukno1RJHJqHYDdMBO1f9MJ5InBUZ4plUdYxXpR/4rYK+R++Wek5xImKZTk9Kf8XN8+LQkWHCU7DVa/jGr2EqfdfzZWY/cLpqPrgWGx+iQBLZzv5eCumF+giBnRe76zB/9cYZ+IFNL6TngKf3HBl6MUmBOC8kTfDltYXaoOXAAwcC17Nxgx0IMpMdUJfSD1y2HSSpzTqop9MOpJvq6i8v1jfN8VoXnbW9Nnto6snMOur5rWNxca12t6uv+3Jvbe8WFBVWf93tYHOAywo0SHJ6NE/lUORv8qZUN15CvN6bvMP05KXGQTsUTU7FIf+C343E4Egv1KRPxoHD33syVJyvuub7Mh99l1aHonFfUX8kBspjjESKeUERyiQjIoxG5BaXxmdZXnbGrTkVhyFfSd9zZOQJbsnmOjf1g+RK+tUgB9uyOPc5VZ8veywzFwd0wR9vQhb39BrNDzC1pk5DGuuLGEGfQAeJ/FYSZzfY86f85cX6bdt15W4gZ6JL2dFLVb2Vn/TDbXUVPKWsE3a7Pxd1XXaudSiqBg5Eh2JXDj23BFGqsPpT2+GbfteVZbPuL8WOLABvZa2a3JXUWWEdq7cStr1zaVFrb0U9nY9TVdc9uAa8WIoXWcNjhUjLGlcbz4hJH/syl8kmhMom1FUcuUmy8U33Aqq0lhs/G590ZRul1eeHXdyETGFrjwI6Yq84eLa7uq/Ric0n1ktcGqPxrHSkoTY0pV/cjcmPfeQoYZ4fUgiW+agXPEFJC+oeeIn4cGic2PKbPbsPu7Lnpo5wPAocmcSC/za5v+KjzOG/KZNkjaf3Yw1Dh2JqPE8vkfGCQ8s3o9R06kCuk5hJNZQMMHFM6o2uODJBRGUMJ3RogLbbv96V64DvgZC7GBHVRCUnX80oYRDaDs1hq1xEAxgUfOI2bEFN4oRD4vUTRRXpjPMaGu0yZfSz8UHKJup/E9DT0i34MKqAaKvOYff16TFQDeMF9NSchLoVy5cArbjUQKENgXTmfiOV/gIXBM6hLh91MACwmm6L3Sv5OYKO7tv3pie1K1n2rV3X9j153vGd0u1s62LPpjaqpS6VtL7tyLg2VJfeaso3XE8+ZNtWUepL0UOfzk58P62+eFRguPuqw2X0pSDNt5Zlp7K4C7lMo3BNrPMBZ5f9Cm4iloFzAIdKbMKr7ewrumMbL9ONLOV6L46kuLleGkhxt41SoZo+k2uqwQ4FXibFnRVNymkBfnm+DG331V4MlmzKOYa8vkNG8BOx4mblh+F5w/0dr/1gPA5oeC1TKAFe3SSSghojAZ5kkYA6tpdd9qeybMyLLrM4woXktUrFbVEBB05xY9SDCMLlmmOnZ0X8IGWOzSeuQE3paM4nsA6w8Zq3PMpwy6FZDviWQ/3oQe+UjgqgaRpVU46Ki2s/gEmOAlsopSC4tkB3/DFVRp/OKGcw8xbZgpqjy026x9iRnu+Nl9uLBS3bshncVugwMoe+FjIIRhkniGzdXhA6NMIt+zHymG7LxjS1gBtcwP05mufCAj8tjoc2yFiSmhEXTxEX0uqPXZmkgtpx50w56zDwL+2jPjtauwTdaNWVEzFhIbNsBr4skDLd+7qrzlrb9XrPRzsLc6rNQDt7UlL2TDvIztG5J/EsJGQK9+UmEHMlYl+3lzJHSxKXJmTT+6st6KPbqJ8LrR2ekaXFUL+tKy4uVK9r6UeCmh6fWpus8r5Dn9quJ2fDICOWNuKseTizAru2GYrdMH9U1+QbF6QuVRe+9Mn4u8JQZbeG/9V8TSBrU1nyDiC2i8YN7tSsF8yrtdfuJ8xISeCgUTCW8BoIXJkFqW2uWjcnNFEo1dKC0HhSXIjxyVIxzMdaF29FTgPC6xVnLDihNdlNzqUZFKq+i0ZmtUl9hLui1k3IyDetWTByR7Fq72g7mCJfLnBjrKtIPa2rUDRmW/RFPZhEBlLtxscxD2yXZSRYfcOQeFNYKHQfym1UteEsdBDZJiHyBOnRh0ohtgXN/UiOuxCg9LsfZkLNadEitwSHBY/EYd+zBSvJsJTCg+5RRoFmzMtmUBKVL93Il+NRmbXnSfAqcN3yNqlqj5qjf1Yy82npnleFajkjTy6oQDH8x85T6XphMroLmTSFW3NpHYrpez3TLIBKARuA5X5oOJBuCI8VYq9I5mR50Dwl5/Y6nPJlVT+UrheF5pim1chwwl0ZJNCxX+kseb5DJBNbHtES62Nq+iR9R/J8fWcXxg6KKM3s1O172VlvkELYXlMeDpBe4LuEe0a26+vxxA2x+3DbDOCwCtKgfLbei4G84eAWbLVNfbe6EjJqubcubdUM2kzel4VVl29lLTV7f2iPC6URe0ZC3+RB3RQmzIKkrCzp7Jn6pq8a/XDe1zKF39EmDMTq0B7pEbVtMq3N9AR4LOlBDj3SE0Q+q/xYXqc2cewjuj5oqNPsp2LupzdDEXHaR5mG67u5vR8fRFE30qUCprHlqpSZ4K8usLbIJHY+PkQqbdfPwP4cEd308QH1mW0StK66MDm7vrEJm9xD09gmOXpmIaqLV83SXd84jKGrLrI7EteoPGg9Fz6ovi0GWzs/K110MZehZBan648P4cvkkairLWCrcgJ36+oit7T+L2T/lGEsPj7mJPZYt30/syLjSoGCRJng0RPlQVtHkxDSaZuJVCCBEGu8YOS1HOnHQg3Dj4T5QlN95jouhb5DNBrhyYAOhRc55n1VNZReLSXZEAtE5wd/eoLqP3bAK0MHQAQbcDIyivisPZIcqrdkY0Cb6V8+ReOlrg4r2Atm0tAfiztuIOsVdOAVR1JpF0IXIW4t3NVIuYAydV3cpPWnpr7rdshjBSIP+y4qQkGu0UoKIjJQloOl4qXeT20NnURZwurzTBjynwhDNca7sOiO31WHIZdJ7K/lJooEFV3LTWBoLjbBpHFYCiKr+xot4PxFCZ4eL+Q2lsz3e3GfHULyFPajTLGN89JYghxvNIklGcQWD1pqXD7iXsl9IiBxJvHE4Dzrsrs+dShbSy/hIZKr+w2KzJi0iov627LZ59Bf+aHAgMitPBUdcdER641h1xSY20wY1HRndcPjGZLGh0fooFFbaH6SxVL1FZl9mS9lTzz6XPTVsVndHmzOARuYb7a9WEGiXzghMzb2+vYo99JDQrcCxeXWpR8Fm9fmRdmRRCZRCO1lSiPnYZNihip2mEFAS7Xce0TbGUSOWlsekGpffnfVzwwEkng53mNxgd8A80lcnLaQFJTd4nRSJE1O7FmQzgalJMkZaQNJZJcYGIjUh+A7Nwn8VMKMrUYkoLL8RFNeiKfDe3Uc3z5uJIaDOvzw/TjRlqcpZhDDcHJUYwFUNaoaR2epwzMRMo6cY3GxFWWMJj1SnApaYXvUKo4tP1gcVuS5BK2ueodXMospdEdd/MBTmyl4vsfi8lwS7Fw6PostAs2ommPOyxQlep9o4WKHn3mWMuNEjMpcQ3UAlyf1ztG5XkOsxnMXM7vBz53wDI3CjOWgqUaeLdRQBFrEvCGgp9OiBXrRVjJbQ0qYkxBYDeC5X4P/urR1XVKY7dAVF3jVbMvhvSyZXkOHte+l9YeB41z6qQlyFNe+iXU1WE1ZkgUCb8Jb0VT9iaJVT9CZoUxTFl3ZWV37rqJV8f58n+ebX/8a+zG9QiOtwcl+L7q99rVTmk8vscdYGTyVqpS8I2pmE8SzGzGJgJiniovRVUSQSDglYFVdDrCZ6plc88YD10xe/XCvQFOk6iAZS627h5WGZv86aUZ+NLdxZhIISSemL56XOHr3wswwD5hWgUnxMC5Orn0tokmLDlEuI1uNWFjs+0vbgZ0jR42LS2/xQIfKk8p8Mo6Ty+JsBUST1OjUyMDkxMbw1MXNYFCp96NpyiKG/XLtrBOFLuMUbNthaM9at4pQ5h7a176miIe2g2vgrmhaaZpA6zKXkbeG+6ayGXi+qfNlBWTRvD6qN9Y3/SJBs+fSjQOjn8SkElWOBfYL9WLPDQMkpMw42CTzIVSkAp0prp519PCiM6kuEVgEu8CnUEnWIMKhN1WqEe2eU1WHGcNNkJJanpo/KjOgjHxBQyH1t1KCoRGqv6SEtqqsfygrWMBNoElIK0kq2NK/VJlTm2SGViLr5JwDn0EQ2EzM/JnJGfm76tiUex2/o5U9pA2n6E4ywkjru1OxpxhR5YxMmvLy0vbVYJVvJbelCdAFLj29JG9pkgjZXlWjgS/XohkQznIqO3KiJuHUZC3/9j+1a/O23KP3/6ofkXYgIk8X95ZfWKmmlPhkDchHi79h50Gw83P/okPbDvnoUee7kFpIWabvdq8UiCKRnvPq3kUEi/R40lW0eW84DqtPhC9j35FZIgp5fzfcMvT3MQyO0AKIrbzdpwLHrhrGNjyZ+nAN88VOdsep0IGUzFwoCqXn+DIQqCnfPxbmNjLUwCSUUKQ6dD546CIq7ihDX2P47pB+gK1nCDvdmN+0Qy69JAbn6AlecfUDLTEn/eogUPI28zbqFx7GoOKhl/JaM4U6tN1ruYdW4cyGHUWm8FjBOFAfXMTJIXJZubWSwaaDUFI0e25mX/V4OguKsxtafjlP7bXekzLjYBiE2MVJzs2jq/sak7SFTOK5Z0m+kmEYr3mytnZZYr9szPoOZsF5dXD2OMJ1E6ZzlAQIxJFrOtXv2q4Bc8y6WrlJwzXOL4ayRqczd0bI5lDS4lsiC/aa6wv+8SKDwBj0rit2rzlqOVDHQ/JKIH/3pS1oi03qWtzz1Y65HiE3m9RZ0WE66g8Cw68NT/smwxnYRL6YXDndrXy3XRWfgtCK95YNVta+6jgsgqhQgchwhLq112HXtRdp/a0vrW3XFnvrUheNYlyGU9VwQ1somfqJxSF3itFUXjX9UBZ7wkLpiiPgT9ZfrsXe2peI64et3thliqC6nnldEArOa7GWHq4JiTrknXTnd3u15UUxKUa9z1UrtOVwSKPL8m46L+yJECnsj7be2/NW+uuWCshozVZVGwKwuXtgyIFQgFJsuV7D0AvbfSa25X5p7Z4Jbh60v37s6laWvhJ4DBOfwUFwTMxz9lre/0heS0o5kghl2Z1d4IDljTDjuRfk3bFT77BuwskpzJv57G0JtwJoZDI5b8yDp43vbpU5THsQ7oq5PgkiTurKOFOEjoxWIF1KIW5oynKIAVTqJiDdUKlCyDA1tqDctc0+p/k7pHcCVYvFtNq2kiHCkK/NVLdqcG25Kl0rrrRdyzCzmSasdhyl/9lw6Kl2r03Z9zkHwEAf2Q4zYjAKJbppmIj5Kr7Dz8O2xdjKy/ssyuYyqwpdU2gLD/5JjvqCJ4xGA98WvpfNGKy2e1UtcDkRxGwqxSFIA7GT7zPXiUp7wq1oMRzQEFtE0HU/nBR40808L9jCyvVpvMKfjYatrzhdTG9d8tLwoREOg0CAa/S9wH6BYXUWwktmIz8OXOUAtIcggjVU95iUw9Oxn/uCQqQcwz9P7t74+lhX53PZ5RJKeRW45Al4Na+9jfTF3nl1AkggD04mFP9kWIsCz1GNCfVz9FFFoI9qM5BiPzqWUYwaGPiuJIIyRgmPFBFMDav3mUeE3l5jg+zg0KA9kBRyCGkN2QuNSlVdP1jVmdg85vIo5rwa+rI+KE6uK3dtVZsPZnttdmX+GMGqLXoIq/EDukN7G16ziGwwlqY4QPWLMAoyyFHEF+Jw1F6Q1oU7mYdGwVsa9mjA+Gxhag2J9JDbC98V86B2UK+l431TkTnokEjFwm1oWCixfVcikChIueWb6qwg2eCB+Ozq8jA83OHAFp43xW1qNyKtFEJ8ZwiKHGd032Boz5jqDr16WvAFnG4in8fxsfDl1hRXuTakngD9JBwmKt9pGzzfNq3XYJeknOokHp4V8k7QrY1FnIUDNHwIuuoMMQmqrzgVtJe2UYFdEGAt8CNB912VEdgSNTujPBqm9ny2J3NZRZGuW5HBK2mcJmb3pHJCajhV19xHwqiIXN7D+VcxFAouvxB0OGKHhmsvZk8zxxLAy5qmljI14d5WdXURMvZIYUvnwOYDZjqoF81O21cwJy/cLKglsL4SdwcgrcUp8pNJHaXCm8qq6XO8Gg7vup/Ow1wFiDrHdBdVRzeAhzCJvTCM007xDoE6meckATWHJXv2MkQJPvX5bUMTy+MBJUjkT/fYyzStgy9E1fRkQZ5q0/bJNNU1CBLHWH4yENM6C3X/6RCZXqZMntWasR8AWa09z4iXntknL9p52UUZjbkS+USBnVd3DdpFQeXLY616ozMQUSSrOgPQHN7oX/Nwai2P6oFMQLFvMwAlLdgKXruJNy0YE0N1GuFKxSdSPwj/VgLMo9lWUNRoQX9/BQ0Hew1NdcchbUxjDTsvQvtAnRnlSbP/ZYm37+cjqqHPRZi8y1aJx5BqfSyLS7vcCQoiiVi12ilLri/tn6YvmS3UqAS1p/R0CdR6AAAgkzDbc0cPVbIxjfpJAH9s0sQWGhQNXys4n1DLqfCIW+PgjeAB1BJUk9/BLzdHJSD3mKo7CEusvBzLuR5ARvBaBJLbcmQciUUpAWlejQ/q00SNDoEMKfkfBHjyxrGYxI26pQcMrgExP5Z6iVYyThwfMHq0OtAqeOrl/BkqFtuqjDBfj4yuLujrnAStKX4QcdO2kGG2HJ9q6UxsjMtkhh5okB57pNcjZhq7wkKlliQPgY5Bovi3H5XeqCuB0PPdrtQxaNc3E/8iN3ExzLgojsSMxo29aG3OCAL7Ng9yL5p9ruKpY/aT9DZSoJRDqqcJxAagCNJGBYfCTMVKIQfGOKlcmM/6SG339zInaB7UMqKbyV3LtOdg/2ArjCHxBLYrE0NVudOMwziWN3n/jYzjwN7lOlDv4t7c8TqdzJJfydTzTOwdQmNA7LRWzj2pa1k7GqEu6+7cuWYD4mDm8XKORm2NhjuGErbV3joXVbMysG93pP2YbfDf3pRxbIT+USIhFd3JzuWfR3eno4w0t6edNM5QK/M3OwG/3JM4vazI/+lkizH09DyrXdSX01zmJBwWDSTMRbGMgEv8ypeRzVXEAorTk0nk+jLYzGvunHylEICP9X/+viuOv23bbg/l35pR7yKiM9b4bd1SRHG42rnckcY2prvxq//7o6uAlLvyv3GU/3+Mo/zfCMr/jaD83wjK/42g/P8JgjIUStdue62BB7JrG3U4cW4Hq783u1PX0lVoL8UOdj2FXCfHq3pou2P5+7p95yMKlNlnEMz0+RMU5oPyL4f1K04BxHzcPgAxH4yyESK3AfkANR7v8wMYs0dgzD6ZuBJxWCCD0oj/vRwm+Et31J0YQwcWTa3YqwhuOgGcHOCs/OooR2HyrSaXaN8Wr+L1s1H51BoO3R4wSz1ldB4/yWICcZhxT0kGXNDUCMIxsPV2be2eWkIOIE8XDHhWO0yYU3x9gpQdWNvu93Vx1k+A8hqcA8MSACBfG+1VKDfU5vy0Y3YoK/DPfKBqbTzyn1YrhlJ60WBXTTPlL3JqB31w1fdRRshrUO3T1/QfgrvNCRmw2r8t+sGazWH4rKWzz5YBs23Yf2dTYcAv/XVRnT8bhkr9+1BUc0zo3X1Xj9/CWWLsC+pT/UdT3sbf6+KiYVgNNrNsgL5z0ZuiqXkxDMXudcSm3RX3nwPG5sJy4w4GOjbVcgfjpaOlgs4Xv6x0g/TpTk1u9xwpfPccI3wne4UfGADxa76sl7LcA1YCsAtRJJhuc+lUJr499siAIIIqiBUYS4DLfg255xP/FeIvz/80xraMVptyrx6ECCGaE7YhNcw7m0svTsgRi57rGcouBXNEkbu/dgRUlMtkPotbrpuZd/wOFcmk/9/JQcg0dnayn7onQzfDNbFT1fXbPJcb+wdQ3T80ZHZ2rcI6YAMYt/VSNbuTvhA8uiD7PI0uHCMALSgvENs9M69EuDbuTo7+Uj+WkIlV357kvr9ru13ZAfDWqltAgMM5Gajg72V5mfeeeVPv2IKp+1xuMrIFzQbgw11rNgIUBe26uRQGloSCFs8kW750Q+lRpSfj/goIwjTuf2nw+gzgyDD2ExyYyYUO/kmEuIeLcCr3YDEKGP+a1/l0Ut+cTmBOBwsUyK8pTk5u4AdclvtPMozZ+5R3uXcQGbxc39E9bnJInGPr+hSnPF8VHlCSGLubJeO3asdCaf9ww7YT7oUehP2ZK8fh5x8XFSKuEAdrvH8YiTlh33+oEKOCk5OG1kS/JUCNhIes1i5+qJxwbwCfiCLuTR/7NNOD9B6qpVwt4hKe3AQPRTIugiMWZNwyNxemD2WheqFVCsYGfT2OtScfy3tcHir7cH6BwoxQkGnW075Ej8vm+dNC+6k5wCwc+5bh4wZBZUadxwQuM2P7XE+aCx5mj7XVgQgic1vDabpPx6oORRLrIT6utxerPfFJhY2YxkBmfNL1lkaRrvbjRNKIPnvSVoUY1cf8LpI2kapgccCg0/J8806MVWJpTzQjI+fOZRE6eWtyPzKbxfxc/OOMdFCvk8hlMm7H2A4fRd0X+JUkMOsA/uOhUqampEy/MIcPJumf1gVKQYwGb9D0LpT9DGbGkymUvYpAiN2InEuliW3Id3JYo6XpmQabkY/cgyrnju8lnktUEIQfp+bzOEBP/uMf/GuA377VH+mTOqdslPdDF/9aZsGnUQibxsTqOPrdxfuwHOMarbiEdaQQjY0jtZPgtB7mtZ4W9GuZZJ9klADSOnD1afhaxtknggCar9/kxR8g1BM0nwg7Geau3wrp/USmDyy4L9PUhQP82pNBOC49sX45FZ1XvvanaeSc1kPGIQipwe2AJcz5EEAiZJ/PnYIyRhNjyaI6jyfTJ3MHv5y6Mr9Yev9S7PknGYe2PWuBmXn6nXzKXJl5y4QBs3Q1u7bph1GG+aY/5aPAEngRIVwoFeZUsLtu7/kkFG1CginOHsr11+a3cGzR7tsJwRviHHxW2hO4GxT7t6LZkT8qmal2V4Dqk+jZlPXSd/Vb01cM/oFG6pPyXpLC5k4+ksrmioYJgBcaGZcRJAprX3Sv1rarhqFmDYccBcZzcTwX2k2V2WVXW13HBBJIIQJUKncMQCkvc9mKHVWx+YOpuSDzx9/+54iBJjLp3oWXSgQ4xZnjw7w2gjqo0rBd7WQ/U+zAv3OSxlXBuRwN1Al2FOVvgdTiKWsnJZigiLoBRqNAYaTcPhZJUSjuenREuwmYm9gvAcgCcEyKljUA25GzrpKqizhecPJqb/vJXeLaDwSbaYtgyfZDi5RPGsoVIcdhK2wRSc9dAVgTuDCAWfAWahpYnEd7pKoGV69AeW3dVaxHuhQ1doVRD+3HBJ2TqHqcPepxrDiQSg9QNS5acfloPIoFc1q760rQommMYACNviiaBb5PXjRFkXF32miPBkSUSe2vDqyj3QiLOpcNfEX1TaJPjfHuadAxT+hzviDcZnS8twHuVBoIbBShdew0gHzoK1qnap/odSQ/Fwoq0o0L9A0ll8eRF0XdzteV7GQchU5MSxwInG44/oSJ6XhlzfNOae8QOKok1MuyFLxxpOenQp9JBIC+M7zR5No56lTKvTbBpVAS+QqumIt+OGzcBH1UteBWkxsqKDaShp7L4wOeY11zjEEQjWOgIA7eCttsSKt0uBWPzHS2chwCT85VyImV5qojQuKx5V88iMALHo/h7NQxrMV4b0LjHBqQxeo4ohnhJzFcEIkS0AcRWZCD1BCLjFnxqQ2NY0EtzgurN0UYBIGbzqTLI7VFgiwXYzNzFuEXr8HoFk3Oc5oI8FFYU4iboTGfAh1bBETMSoO2hLZIjajIxXwjBSgwzneF2G7ydMANECs9CoenAB8jobpaXEj1tG/LvVYJUc4JqN4IfRsyZRBPNzPSTMgiU1DdHoZy/9sKJtl+0vHOEymVyJzDv1bNrmj2nPpEZzr4WasDTuzc8MAKfa3px/dI9jWp9WUUm96jXWloYqAiDyYdOSLBfNFpQ7SRLiTv5DsU5yZG6x4Bp5sgYTzT2ZeX6lbWxNseqByNS95tAqKZBXNBwZZTGUH/QgUfCarP/y5R1PZwS/AysZd3dz/zQCBeWBmx11/UV18QUIdv1C0PUkETMr22x6xlLzyehV8xGwRebWEM86EkvbKAHdH2A9+bYcJur91czTE3WwBUOmYkWIImWo7xABfYsluaXTiUMExcsqa4+1l+GYJA47NmHjNXh0Zz0Bs5wVEpdWswUqH6YyvqyGq+EQ56rxhKFQ3PfOU3Y/YXZfRgi13ZKA9ZeH5z4OXLC4UOuajcWIzWiKiV94ZiFw5VU9T1XXvh8jqDCWWbWF1dDGsfBvRn7XY84zX3ZV0stPVFruUj+nL2kFEal1EaKeCdD4l7wZt1ZV/tr4UhcRVrKH9IE5IlC2lqUqCMIqIWPzxKG8aNwdM/EbMWPZecnGJv2T2xpIa4R8IVT8eVMaA34ZrEIs/CzJNmApMkS8/YNYfVAV1WiVTcxcIERO5wv8TRQy3qToLvfOkp3uxFuT3M5mQy+GNgeJOzCMb0C3BNhGZCWMtpJmbqA3VRSyDfEYCU7gZx2Y3y/fVTQYNa6NyLBs7Q8JqF4+nIdXlzrksdqFsOLCzqB4RCY+uPoT17wvwIqaN5TRVuk/dfumH1Lt4Jvi56YOmBqDw70DvKxEJWOd0GsHizJ3PZkZpEpsBrxCC4OYcc9ljZhN8j5SsfBGoNGVLiYcQUL0VNrsHJJuSGqNq0Bc8AMfsaH+FxPHsS39YXhdTLttNv2+FkhJRdyrLGrUYMcy+t37VkRqVECJe2Gww4jaLbkdX7vbjPTNwADmRxLAvHJSJ4tMGhTKKBdPd3wDavEfsyMNLAwlg6CYFADvTBRXGaIeivvVC8u1MaNa7zhaVCFFewqm4qIQWmnjg8iID7fA9Y5RQ+nMTUQBpBwB/cYx5ScWqO6R3Ryf7y/lNmKDhK+4koyUrDmzK/Uid6VBUjKVZxLJ04lOKLYUzX4tZOM5wrim7JbNimllEoAZBoYveg4Ga/LGUFkmPY1VWx0liHDwqy/QKEPD/Qh2d+aK9dPXZP0I6IcoqwMCqGKFnGOwG3M/HcwwT/xxqVarttm5EzpJhgggsVmKLDKyJgVrAdSBdCL45HXtq+NhRxO07OqhyBASq1UxiN539G5OllrBpSkRwq9A6UJ44MphNc4NGlB+xY9MhSqPCgtEQxNmMgFpwBWXBnJQsCivFKnotbdb6ex2dWmqmX26JenElPO2dDqfhF3u4EtHaQ98XpJATefM9A9fpEcn5OSp8w+WE+VQpQdURMQfPwsFvQWiahS+18cMyZXPR/uDI+stEcBYFBqeCxLO6zbIZGRoBF3ijyHqR5USuLTdSiDsar8NuCiTL6muLbi2qGtIlz5OLaCOOSBKktYgxNCxVpPD34/HAABWJxlFiKo2Megp4i/wkajnHd8Haq2JosFF9kt9A4qtnO/V4i0r8DdU9jFBoeZnV1+bcSfsmLzNHQ5s4cTtT+j8CABDPpoJgLHLFljt+Tht1ShYOMCzvwBKe2AGftB7Ytj0sGBCkFgJrDu4yTFsYEqgPIw1N1USdPvVI3aIeo7WWu2nNbD2Xzl7Y9POVJFqpFji/44ad4Dm4BGzCpFLECO9mzagw7ncgZ/T8abwZVXfAVQAZXBtIFv+55SLwaIanTzf40mn+0B+60axd5cx+YHH5TH9gSygQBdkk8Y7AY/kGfX/AoAeIiteouk0/5EIJghJVTLSbpRKip+WtFh0flkvH8pTqP46jV0acuoaGMfTkj3jty1jWuHY+BVVVHBEajG1usCCiCo2sWeQcYXxai+vxOU9NObpD8O2XcUXgSE1OzoInnEUyPAkltEXoqXQEjUx5HIEndBWQtvuquojsu4CqO8H7lcC94psXPH0L44Df7nM5eSmfvl3wQGUqeVAJcGaL1U49EhhGZgr85I67yqlTSlw7+JgEMeXFZwGuvQ10OcnaaIMz9iT5XuQhX2hXA9z4RsIw6hHomtkkcVRauf/xjNvQ8N5qdNEkvL9bfmr0CIihLQP+T72R7OPTlYL1DfCQnvG7QcNdwZXhvu3pv3eTCzaCrjlWTz9dszT4KFJiIzOgM1OelcqGeQojwdDe5KfN6jgcHZGSc5dcUEeIlSKf+SUbhojAi1KeyrL4ZBJpwkAD9k4oH4Y8edIWE2DVXBcBZszg+FEWki4ZJKPBYBxlS2Q3lohxj39bVZa1y4VgzDm/PiLVrjgFC92tKs43m19CN4Rf6Z1GXhAnQKF63NfMWHbSBkf2sAtKfE6wbUtZQGHeHwENCfwdLx7BQYyWi4Nuy2I9WoQL6meqjdDHslxV+FaQ1RnSPT10aENqTd9NemUm4sWWBGVtNfVAgRKDGqHPQg1kOaB+MLhQDukiXQlgCm5hhg+0FTdsQanPkrjGJ0VEt5CAy79lG74rL3M5DOA2UxfijhHmMHHM+StsFY0P8vsdWM/74YUnORf+6AEfwyRRNsAhqRMixmqXR7DO4IfhJoCY2YlFZ4yIhC2GYZe4E9KBvpOGgapl6PWNihFUZIQMJzQMnEoKD3lnhBZFcpLiARiXO5ovGvERZD5NCGVk5gAtuKJSBjEWLhVw9tIu2oxlLiu2f4Nf0U7BCo47i+1bA44L6kTlDUh3zXGQo1EGzEVbTv35euotMzKRqeRyoSgapI331A/tOLJXwNgtGHEsEH9IIwf2zZ1ybtNE+QcHNlw37lGziBYv58mL9qcFL8o6sHlZdXJvdaUIqkdY3DedrBcVui9qq277Uur8xIzd5MFrXZqhq5Sdf1AjCB3ZuqfLKj9kToX08lRy5XyCnbHs4WENLqgOqTdpB1QWZqjVijYrlpPwh8B0sO9a/KwBC5dWHpCJDVxavkx2bM87+otqrLfZPdF1k/pkzFZyYlHFSlnoomO/zeMEPsgM/vVc3oQrZ/xRjgJou0rRybbxUj7yBVtth83Kq4micLtDbF9XjI2uLKXA1hfZkQO0S+gnfaHh5KhtNhicQQJReRNqZjgW5GfMLj1kwyBQZHlOFyTsXznUjMpXBDwNk1wklxW4K7p3x3DjTk0JGHVM4GektVz7iHNR3tniq7uN5TGuPsOb1z66PNopsNqSz3HgBrCv3x9ALNmXcXqgCCxp3mx+UlLV2hAq/DJs41hUn0iIKwoETpF4xPhA6x5phXetKwmBCGgKM/viYIDN29VJoug6XM/3ho3P9gtdFTAWZEoQa4rh3sPMCG15F3LCtwwMTTVdnoiqT8KpUI38iPk/73z8XYCco1z0lYyPBFf8I4Jt8foysuL7Z7nYEgw4kcjsexr89f4x9nARXQrYpRs2InyGW4q6lVQ9qvfdRSTKJqYj3v+6GtptDth0JgMuYzZy0FEetRVeCwg9zXaInDfZswp+BK3euXLW8hdc2kHq9MGHkMvXaGp7fij+mxc7nS89L+XhYNiG93MpzJF4c0uJW9TlPc43exVTw8yOhROk19740A+zLLn8i6G1iPOQEsA29qi/2D9IUckVPFhXSUHmhgEMRNK/wEAsXalc8CcsqiEvfAG7R3wRPbhRzgjexAi+y9rxECu7aXjrgfJRKCEZKl9tM+C06HZScpRyNQnpfvksAYXYCJBhUDauaRbdbKJa8BBjMtgLySH1VgQOaMLdZVZKHUTRit1pVNohUWbHCmBVyhR9Sy4BsfSLK/frXF4RQR8nSA6DIwZlF6ZLNZiAP7DwfEWdxRNbzI4gmXPO4WqoJh7IiFuvVvHzh6uvw2NL0FaaTLYW8/BkDHrrF9A6liv1dcqjkXsMbwYMTnpcZbgu06LVQRFN5yGCTtDMG50XkqjHlYSBA3Ei5YM42f8EaTmizeoWx8J4/iZuTWgOP8z+/8h5yfs9W3uI21jmls9mSt8li/bdUBW54T9Z//Mp+GByBaD2XgLbTBkDY8OLQ3ZoN0OqivljNF5QGK6IkkLZmx6Gm5I3iL9NYrTVF1D2s9I/PnESKbieYOillzij2ADjD92L3ATbOg6OTF0YLRlohGsGTyQBo0MzmnPRT9M6kGfopJ8lnLrw/FfNj6iGmeKulJhCee0jco82j2dw6Wh1Ww29yOP8uKQCcYG5aS8T+wfYLHITH5aXzkFM5BK0lTmheSx4Ym7jBOpJamN5204FIDVMp41mJHkwGbbb/eulYeelDPXp3B/LXvx6+wih//eviWP5GJtk0IzwIFAow7xZu8sEz1z7Kn6Q1YUijl9HK8U4ElMJT9ot3Yv8TkkPfFJfH1wwvGfLBIHnHEyNgv2u73WlZDYH8m8w3HMEjHTUGFV7iffIkIhCfNEhoCbP24NCZMlgiofLMa42+T/lltKe6ANJMJnxqYswaI1zVMKfOyvRnvOiLch4SxMBDrpF3mEuTxRtNSXwhJjfk50gRFa8lGaJEI7ePFm9ox72MHfbINIF8YatmAiOctre41oOhCqIMZTPvnogS1NwXV63qcvIo9A1Xsnh+n8aktjq3kecqRB4YLzUwA6HhE4x4aotGfoii0vj6hH5NLzytgPqX0opRksUgdmj4YkV/Riknp6XzMq46NaJopipNSLpoi2A76Tg4Mo4FjqfN30wk4f4VslctCAI/O//GgXoJ8SajViTDQnekZuFtui0f2ep8QeYt03HxBnyh0W0xmFLEzJNnmEox2mN/3FUbLD+3kAZkDTGoE6HWkzf7xd1xmjNeJlchyFjLpSLMo9U0T5iWHbW0el7zivrF4tlBeM0SWlJy0eOa84dfMV6PDz8DSxuq3ievLBmDpB9Hgks/lCAcQ239AJO/v9lrqsY89ErNghcvNCnxhA9A6NYQOmIS/rmrtQzCUP3+U73PE0Wv7mvVFvyJU2ya6tdPn/VbV82Q0wR0QmMxp38enO48pAw3MjzonZjcSsdgs9cS5htqV4xGqZAREE3/z59ny0gn9VuqrtzZxlRS0EmRqYWgm6GkUloppRDr+nLRjoYsg1GbwGCqvtrWJlgZ8xPSrKeSmhPA4mi83d9gCiND591MrzRf04qcDXJcEFLN+IL9nIDSigbZvZ4Ti6hPTHI5928mBfriScrSNSF5q7OG98QlNArzMZn7Che1jo9QwxM+eGZybVOwLerzxflc7jQySvoBvw9IdE0DtMnVoOd8GECH4FkdnzSkVIQL6jCyqz7ih8JNMj0DZjYF6yE8EFwH1pn4j6+kH/z61/ffSM+PbOptUihcVHfQHuxw0925VdEkSQyIQk7IQSbdAeJ7NubxHN3e5qTm+VFm/VWHrNRoT+P+KexyAK/encF22alssJ8TOh4PteJGKXAdfDEAUznTmH1JsCB8c/abMfzxbPnJE4dspXNcRItCa+FlGtrWBEbgTFpVs59Sry3VvZNO5oBY8J9xbWR4/V9wcBw93HLpRfGYBAS2WqTAtrbX9k7Jsdu61hZaGDpU8BW5xRXdGSrrVyCEd8V7A/234UlE6UqqAe5GNcF4w8O+21dNMZS9tWdPO6Q36FpWvhMgk8WghHPXLhIaZQpSjoxmuPzTfoNfBTF84pH5lt/XXHuhjsLYcqVgCZEfapOKt0ftChcEw+ibHGVX1srlL4xJSeK+zft9P5WlNheturIek65QvIltM++YSRdBybbZNPEK2glkPe4SU8g1eaDOOVcCcgY9pWdf867ZollCPUcJvi/rN7crazZohqGg4Qo+V7M4tx22n4eDFuQNOBAu/Xo3k+s8eKRwTfB68v1DIMTxCTgMF+IxB9JzIxnazlHeb5TUeK5e1F5tOeGHwwmQHLnuTxxQ3xwKXdbuJXDbJf3ojWOwKPvUNGHtQYGqAJdE2ioM+9ErEikPF+jCwDyhTCTsahhhaO/zWtv2fTxGGBXa3vJI/DQeR4lHKJxrcS3UXeex9MSbeFvD+eVtMaBmP1dXEG+BDFVb2HJHjRFAa9KYPzQn/eBpsqWoKcKJhDDxWPa9MJWael4QvgAumiD75mOlCTgdMGdAZuRkExj/Qmt6Ki7lFAzXDxNc+hJGpDizczDpBVbj+VgboedGtAm/1KglomhhfTp0VTN6EFEZ3LNIbUYY2LZIk2Wdazn3fPAJJZ3wneWRKP+DlyHLj0vgfEjDIZx53un84HgcH+PmiJVFhl1OJcLvzSZKRtkFYX5o3xTg2BBGUhgtLGUPE6o5cqbihHWeL7Cv9qyFmhMAaDZlNVaLIlUN4abVWb91aYLraNtCP7gr3ecm8YkrolAPB/+qkLYYn6l9G8mV6ldbrrvqPKZms8dpeJFjZktKFAlbtKFf+xXvMGxSDreA8GXyiMI+Pp8w+c0QjenI4dgcAH5XObLjmFKhPvUwmnkRfaMSFrgEBU8W6zvl8IIh+XohvhthYWPae2zJwn9IpTx4W49HYXUkQhVSXglf048A5CRmWtORv9tCIoVx+l/r0eVV4UKHgeTkGfq20Kca+dx6tkgb+FOG8bSPxBDx+UBCRDpWujeV5ytSShD7Z3wNflj6NL2OF/SNwLRVgsHjyPpHoXZth0NhKh8DGyFBzY05EtjtSN1HvuJ3ils1vOoeDhKGMW4+u+7pZh/qaF0vkqjRa4PjptIWjqjWlhEK/m6IRYx1LLyNdOnXOyIQHZn4NLyHqZHTwBS3+E6L4pFaYeG5DleKzEWR40+NGHsmuEntcYwDB3sQOarD/4f8uHG67s/ZYzaCzyPNOP3Hg+YZCex/Ue/8/4a/hTN8dS6tvkJ2GUo5VtQughwRXQ1xFaIUnPRI+67BBHqwvWMLrD2x6uKo0imU8PZrd7tr11vv5AB4HeAMQFf1rSrfwaXNuFYFaxOK1SMrYai718WwNKQCAAtJzj0jCjt4ovCe67tNTXUB/DUjRJcbHdXTkCnHAKOnUeGsgVlIyWmCXKyACo7nz/xCfb1QxFNbwCtK5poQ5AJMGJF8snfPRsG7gN1kXt3b+JNyNH4S/zG2P9VcKwUxKVziZ+wJp7F4WjWAetOHxS3Fi/F0zom0GdoeifUeWPlJ77ymoC7gNSAEe87Eq4xWS0Y+kqGbGXgIY5xFvyyJFOc+x//4kc7np9OSzY3A5HQcZGOhD8DVU6Omj8hM/UspLljdm43q3yhR2n+4JuvG3h/0v+iT/1HZNYPxUAeh4LMxpWEwlLe/QeghtTMJxhelaZiJKkrTG8+e27+yEqoYCg5jYQ3X+6mCmso6t28aUqS/tAPTK1J4VRr29UHvi0RlBF9A+mEa7k9pafEiamKlarrs8A3nvoAzJS6cRynLwCT5SX+TskRLimEg4dOrL4bFw3EsejN6rBuPRCp9F27mOBJ6gz/eH7yFK2T3JeU1OAovECuECH1Qsip2rr09WM+BmjMGy7xRJmgywlIfHFJhjxmBrCUHvKgZQ9qIpMZNjSKBATxo3rft/p7Tq2vaATf+yAEDc4J2R/skzp0sSQzQfAsaI4sYRSahvyNZYGOkfr32J2JeZkwKpcotx0dS7SqXpgbel46wHHbAc0WBTr3JSysN8SAcnzSfttkfwWaMUQev5T9phme+iT0zab0duoMUB4gxKXYpzuaabOp5YoRjCqajSdrMA1HkwuzGGipFugzE5msVJNJ+haHvLrkFVjIAH0KlaVR8D8Bbme9ZU0jYSM/gzpaMih+VEWKwf1rlyI27UcxKR0onD6tPNEpRHqQHIkP/hN4RzEo+AdjIwMeFFBCA73wJyEKRjCO+/6wCEs25sUdjU9mDApjL48WInukekZzSD35C9xiwOW2ZliFa6h5/NjnDCDSaTwCkv6BVvDG26Fcy+hpZGD55co2fszAnXj9tlr5NKRxmiCZjoonJL+Hi7hblKICdyk1cpFHKcE941AiYSKC9g8TuE2mdx3DlChqNI2cIDUwRIdJQGDnvdRKK3WvOqGgOFxeU7ZWMrIwDNk9G/NRcf/32q1B+TSFVnwhRBFmIlU9rjwbt2WL8BsCT44iXEdwbWz285oh/3uz/qI0cdZBRtmBf2Lls5EhiGXg/ZTnnhCy+RFbUiPiCBy6FXPf2t4fZkZPetED/RHT+wv8lcGUaLs3hl6quRwCmFfrAM5iy9xkJ1x5igKX/BMxIejHpBh64dDpaU9SaL3AmfoK58snDCHyU50229WxkrmKbl+nDJHIKeDnUqcdgeuaZCIWW5MV4+LUh+65+vs85rMgwj0/IrczNTAGOYGnGgMatzrtH/5thqaqxMVLDaI/aMtDxTxopn9UZe1NhcjGl45l3/WC5AhNoeMs8s5wT+O24LzHvy2xwC7QEZRBcMk0UA69BkrioUKv3tZfIT95Gpg9i+vcljC0AWdmksaHESycHBN8zhrcJZ+dmYQ25v7CNPXO/L5c84dA2x2tp8oWGpJDBs8UbE2a5a8o2NDwM9714I4R9LAH3uYYen5A6VqoHuh/BQ7AXlKM6FB/xUngXVYWPhSMv4AmjzOUOHng+4NWgNZXxxcWYRrOhR0d9EUsDdnjk8q5do0LtoZUydH0mWTGOLy3e98ghuBTEtJePsWgZhDhHz6vbCsIhffAHUIoxTWB0+TsJPegLaxh7YIKTGRd2LHp4diXkvUAFt/NvR1ZH90EzJIsOW5JNSCrfoSbuT/g17a3Xf3Nur3iC+BxDGPgk03DOwGBURoBVSPGuY91/ki1VXjRbyowXZONIl94QS9M215tM2xhAODdsa9GPdJdQ+lR7xJSaWdLPwM6uitrMPDxUDeI3Z+1M0B+Uve0TEh9PadOrY1NR+CpleSdbZqG73RX9IB9cYq9d883A/l1hOF0hZaSKlFojWBDKn4I4MybblbuyIoGW42qH4t5bl+ugxF2gyG3vUypRUpVY18ujdwaQ8SYlJEUCx9o5A6Lk3PtATQhKciQHhgHDD5CDElOaYINmZ22K4WlIIcW+jl9rXZj00k9Kh+WYWN9LuvzX9vfkRETJtmkYDGeC9fM0saA+njn5jqlrF80R5tx4ukPophh6bU6x4PC49KdAoyJ/yJsbuiOhJAZu3HN7UoXRMNcEKkK5IELv4QTQq8xdmCG8S08S2NWCTOhbQhVWBESb+mPXR1sV+OmHdLy55PoRZeFSHd8ifg60mW+wHz7e4DGZ8wS/p3grX7tv3RVv5fny51AImRG7ExulnCcBaWjPleim6Ee9Mu6g0EOdK6PBCVIYooyjuYxF7cwB9OgZCEiCnAccacy0NBpf8+wRbfNnxEmypl70oxL4KhF9LNmDBdqYpQfLfGikq8fj9GxoPjz3I2/GNj2TJAEraPiC+pNKxUtmj4iCbHsQK4O5WGnkDQus63cK/nGRnOwPinySHKI48fc/UXD2apE/jFKPgbog5AdOIK5Ms8xIJ3Z5/w6pLqd6Y4K3r6XvZ5/4z4CC4ePokwwTz6z8l2Ion9X1ZGDWVekszJrf3KpehYYpmDcjQhGA7J4nlbf7Vxv59dqTGm5DbwCCXZFkiBPWq5xBd5FJOIlIP2Imz490tjaOY2bz+YrLIsSSc3TgQqzx4fTnLOHZ5f13AGljIX9vDpizdDO3K29rNbO9xmAco9BCL2EfOXm3Ha5EQe0x267VNzYdIvU1/9CZ0MYNe5YEbZ7XbBxz1e/GJG0Pac0u7oXTmtEDdnmnCFQzp9uTlG7/5YxuPIuXF+v3pE2+tBVwlpS9VumUCdVaWn9chAmDDo1OVDD2UjvlbSiRA5ZgIwrK7EFohsVd+VlVzb56I5g8q6Z72JOhWHmWkjGr3ZK22rwKvbalaYAyHelXV3vtRfbRtmcd5Hc1YD/f8p9dlyXm55iyjwA/oRlfvcmP0ftSJ2ZsgatKAJf7qjO/4YPHXykg2E7e3TV+3GYIoDlJC2zpfZM3/GcLzGIBvkmdvaw60hVyKH3N1yzwnDf5MWu0uOfqMPJIXjpbqA/QmHlcDLK3uw6uzLLUfePM3klIWbLp6nGyRdwKL3AwRudN3gFRZNPdFauuAO/vR0IdbbxrX1466J8XQD1+HBJPgHtFs7JnSVWV+y4R2JniTm3M9W3MOVqeEQ+rYI83ZhJq8jA7V33PeSl0olFNnokJ0JP6ygcOluKuFEFayyi1//EPDFEla7V/A9uceummZE7LBEXu0/RERqUh14krX8u7ylkUJdILzEIweq6G9fgCYPeYnn/WGVKBS8sqWz3AWfbY9fTszLpXofJ861Z7s73+NKrFNnL6IgC/PYxI+ZRChuDyR5RlRtvd6dTx8AYEKEQ2+/4I/lS3EZJ0DOulWQTSCoH98OvqUr9IQBzPp6CRQsnsa56sDHHViW/4549Qhnt6cnTmvY2Gyp0r5+ZvhNGC0u6ilDv7KlShMCaFJqslXimheSAv8sXgvJZ3oNqHhlaC1YgnoJvrFlT+78CTLkxNDrUv7x/CQ7o5dnMkFEacn1k7u+7eD0W9bCmLMRr4cFNH8h3xYFmohhZnMN6SKmNxUKrLpYY+OYPvOcaggrQRo80tHfkDsL6qb/7IbIZRDW5V/0IInVj5Tew5+ETgn1nhY1cN+ZSKgnr90BDRKWDHuZd389Rcuqrn9BTVrnRxzGaJ6HDW0sTlEX+QeoLQDswmlKsc2qDWXHUAYSzkYuxB/pUnk+AZpRgZ4Cm+mkz7mjWZ4jxn8X9zlnO87e6wKK4UC5qkH0uRySBYFFIAEfM4T5Ba35ujsyhfqX4Hp8SFGw2Yw1lhJYuDqlGCdhIJe0qqSdYD9iPBh4w5zKoE+EG/N3BGGTNvoiX2EHsru2MprT8AIxPsg4Il6Rl1CozCqITYg4Jf4FgtZ4Pvd0WXY5UdPqaEjRlQxANbIYBTthBwKeQ1DTVYwnw1zu11OC0D4lOGdUFny8UDNpvaDuAaiCdl3sqq1mVi+KU8KTN0xVRohQIEX2gLfzO5CutD0FX9YoTwXNlE8ZPdRYk/NLkB28H7bSuwRvi2sbPCRsxibV5erN+xkQ8p4BQrWFwuXYu8s5wY9lx2BdjDS9nRFajeSj4Gw3s7NUP5XgE6MxTMSladyfdd2p72mDk/KA121VAtN5rdB0hnDIRZOC6yW9eDIRAAzd6zpXgvugthWQbRHK6ESXsx5HtkhbwocHF2NTDcbRfhU5oVLQYRZpKIOjhRXnDAekBzbOqT1P8IXsuonGbSCUFOHlqAiiVInpymP3K8AKHreSPYZhwvNB9qvNfuQJIP6yc2wKKnu7JouCm7t+ksx1Kg4sgtwiE+kN6S1Gjt73hyr90BN2buoqjSUtzJuZOtQuRts0k5M4WyCuGOyQ3kX89PVbSj7ISi2LoxbsfJldMrDRu+N2nC6KtqSLbAIyLG5VpW1++E4i0A6a3j2VSSh0wox4tUq5yMu/HvVNQq6urYjCISjdRMQ6xSAF2KTtFHOnZW1U8N7doGiYD2ikbi6hAVLfdAxOul9XukCdJJmE3QW0YaLOuqPMzvyvba7OsyBxVxCE/MIZu9sp6r5STllEKk1c8pu3Asjg880dX2csPCMyMDNSwajW88B1wS+AKAD4ECjRkFAId58idOkb+o7iiBCLjhmgVIw2Xtoe0IYZxtAtTNlo3RalYFucxwC++Lyb2ztjsHTVWZLeDJzYqibE4RdbArPa6qokDvs2MOGEN1NGGWoANIB5OANUFvidaPo5u8cevqwseSjySYYCQUswW59a+QzJMs9D9dkaow4wIFtVipbUGAijOusgA3Iwx4ZW4AlWmQahFvY0+didw0visQTTy5pgdTf6flML5kggo5dXURM3I7k8moPj1MoOS0NuY9++4ElPIDpSLdtTWp0VVSAyjZjzWlNejxq7T+PL1D5N1AKdSntnBpxkTqLDyUM3wzSs/Zm3aTwtpV3e5aF531Xl3KBfPByVx10OoybQQBVTCOjr04RJeqyZV4vGfm3N/40vWDWC6LHjngdlYY4dQh8tTYRJ3Ul4rND1PEXaUPDfWwny8bStCpUVRtoJPTGRSrS9WIgKJxo1TQUEBBaN70ji0I41h9PI2avIZIlFOxd24odAuZt2yhOqwezWoclFbc833VqbhYPqPdcR4Gy2IUu4tr6acr7sJP6IGGFcLUOE9ROd0+v7TvK+boN5T5CDh1W9tlzz1K+hQqt3HZPTTRFfcFT+ZRLByDVOpHlNyCVep1uBCLSKbjl+rzAGs1Nf+4oup+A+SXBi7Qt/CQa/SxFm+jftj0MGpCdPSCzBahTAFmKOMREuRHkylq2u5cqAg5SEuQW1luIvq4N13kld6Aq+BFRhJWvC/88NDVdoCdTopgFYs/n/wYScyDUBiIVdeVR9xBF9k5oI4jW2B5bsCdUnpbYiIVQKG6xi5LFbqhgsI3azymBTu/Mw/b7ZFXxTB80im3dgURD6sCxIrVlZe2V7e/Oqy04uE3Rmoq9RjBagTNOGTyr+TG1IkbXmSINERRw+UfuprFhcUR/w5isy/nyQJgIYC34XrZ8rZoXvObGGsuni5Q0fzOdg9C/w4lZ7MlncSCXnTXRjmRYT6RTATVX3vwRH1WgR6bXIaUHsOPjXjl1/JOCvQBDEcaKv5zjdEuxg9koIbz4Cb6NX9fikrVeR5lFgPu20Vr9ph1RUVOPX/DyUSqTh6NmiM/BsaQ9mKnuzZL4aEaKMKPjI48zPE6URPKZjG+zo+ep4bprx+lh9X1TdvHvNAlhFUbLpcj+EoAr3ctGmCulJlNGhn2ZiSCWQ/FPMSRspISKwwiRsRDqMn8BNHnEeoQIM03jgs7O4mswKWln1EBh0kGWyb1aRTsDrPZxDysZ/wAZxsIQqMA04IvKm3o9W1NPbyYbpbwo3LVMkKjp37Psizjt+3HSc9tuoN+IbI0du6oldDWnLe22lvngkx2E+QggX/MldN/e6MuSffMC6G0CSr1bOfyT2RK3c5KnHQyrfN6jBLZ0SKcxOllRUL6yRbjw3Se1S7qy6lYaI8QcKI0y1wU+m5t9LO5iljkuPKAMOzLYDOvuXPy1anoT763Otb/+fuuOP4WEe7waFyzqSRiAjR+C5B5PMKrncsdXf+taPbt4UCK/V/93x/dXxGozX/ur+Xwq08//Grzq0//p7nWtfurvzeXrtxV2AfSMl14joZptSeU9c7/ncWGm0erq+pMz4IgmNzrn7vyrWqvvTvqxb85lqyRd0nv7l6/ca/ffp6ZdkOL7LKf/968Fd2dUEDwIL79DVYHdZWLRxsfH9Kbu5E4k5OdTy2jYbjj0zTal+TtfhPaOxJxbJ4XIHbWC5I0UZv+xdFZ1OT94+Z4mfSymQGT20KGEQe52cQXjtEdR0EIBP5yFEv74X/dgEiu0Mr3GngsBh5C1SDcHrlX2Beul9a/t0rv05XWpWsVmHHVKEkYGcwJt7dUzRXb9q20XhhEneXr070nnGN+x/+jJdUkcIk7q9jvSa9U1NaAeDm1t6xXmq7Q/qmpFoHcnnS0rXYszMAnP2vXnRrWgEjWlyeGXaTCm5cnvxz9UutshrgJ7uPozMuLwlRM988hV9rPCb0bLs+vaqu/LBBYf2qzv9Bmv4pXvdmvtglxrLGq/6z4pfZgHYpuErP6cl9B6pTWv0BvSLkFkP64QtmGcw58toqmqO9DtVON9e1hwIk4VDW5nlk0FBW4ZH2zf1OZFSj73aUAzj5Ql86KpWNViZHBjqMReDHcUYtXl2PGSNMkNlutQ/5FUNFfgoRWmSOfZof4I+CGrK5tzwhUVLBDXWkqimhdtmBLi+6OteqJmZ205i8virlF/kDoij7KrkX+PrFth5Mg80qvW6TkgCBZWN1ZMi+Gu+YslqDhj6DJKGEktmR65gHHORTaahaa2E4aj2pfLhMnhgAZopcP6kc0LG+2O/5+XwIvl0TdaBguwy6/aMFA/YAridMZKbY03SsWoOrzxI+Iu1K+J0jGOeXidDp25/CQWXNU1kLXkigtcMmRBSrfpJeKch5hAhXFtTGgpijO1iou5JZVAqadRBd+vLAn5+K17JFxqrtrYCl97IeuKuhgk7p9TLYxnEjGKYFFRYG+9ZVyXZHKokBJXLlO522jd2X/h7e2u8/PvD7nhCsxD0A+KUSzlB6ebMzsaSDNct4qGPPl3X45zeIfDK/KQgSSkv2JwfUjyb8tNppMR4AuY8RAeRPkQBiGYmrHC6UoKAnp4LI7MfyR7THYZkwocdYZugvkHvMXmPzxhvAQXXoOmcSuWce88TP+lEYzb7Vu27OCt/miow1nWDYmQrFZzI+lq6Fl4RkOYXlaSnVax+T1WO1oQ6aYVFCnZO+kSSmlOIohf306wRXDBhpmgndxRoT/A+pnyu9ZdNo+d7DeC9JUd6WWnqFsVucVJLhoWqQhJQW1TlT/3tLLo+JGScNmqcTLZQeHY0os0I9+wXVFJ5IRjsid2DiKf6325Ryf++lJ5KNEOVfoGCh9ViJdhE9qizfcVhHnNsyQfAiAe0WV5f2Dg2Y2UTQ7pKeirjUKwepCwLxKzvI96RI4hAI9guIutpcxzGV50ZWRY1kYDUAh5/vTID0CjLGXEVenSgcrqsEQzo8v0DQ5FcNLPlhCsbQ7VcvbSLGisohBDcgnR82ZUHXsJTIPRZRGpLtTS0POrId29+RAcqJw9tmwBSrrYB2fnTSS0GaAylPlqPi8VJ1CcarQ6khBVc0gcWUMXAR/TO5mDJfwPKUXz44w84SK1eN8fxTl1VvFblfWZUfMZIGUEpx0oimQlc6kfN9eu+afPW4UymGeNrhsjKcN8u1aZsHyKOj4E7NioHw99BGIQgRRQAIfHE9mYoWu1Ku6yA4BrRnJEihxF0g8woUFSKR2bH4XMsTJchg4yPCk1xSaHHnxz7PdzYDqrAOuiom4RJDIU1usClGQDzcaWGwk0arMhYODKOj/UgGGTZTnHWgG78PJOpbwGRx6k4CMmOQgEt9fG2LfejaJNeXw3navyihGzyA9gkV3/6zsXJfRm0DTrUqnNmaDGhGokrvdFU17uRvn4TvNCP/ycaiRIczc1YxPg0znEAXFeTsr5qvspL70BdowMkByu2VxmFWATzOSgDoewAmK8xbJI9WZ4yi/wSHot7ttZkY1c0OOdtoV1Sdvc0KnWdEInlEEjTY9hob6KfXhxJKHfcORXVKt7XWGwkUUOPNczAmHMoocnoCQISUfXGRfm9MYIGIEsIx4UUzkJKRc8jxkMo9tr3ttEA5AeWAODpExe4//FhQmI49pMpPrFJSbOHaUSWaEE0WCX18/mcQROjIWNIPb/Aklu65FkDdV26mUNghA2RPzdaiLV2biumPVSOtPTX2nQ1reoCHeq1YosQ4DICnde0/pf66da/UtiaZIplaDwTsXTWEhdIUycnfluQU2KZ1r4xAD2nRxiufv5vLYetN7tkl4CYdnIHXaahQpN7Ne3u7Cl+mznJSKhFMkDGXhJZ8nM1BhsdkwgVCoZ+DrPQUcygYB835EAKTVRalqw4ggxRYbTCSLUgIkj7ACaexSrIkKmEsJoWuJPalW6/zdlwfB/SZupgQ+nP/1n5Tth/Nvr1ppUKj92P6CmF6427mEPpxnaJjPdvVN7ZFe3nMx+FaX48cKjwucRFKKcERei3g0hV3yTvscRjJwBwFQunH3gVXji3nLRg28Lb7LrLdZx08WdbTXfOTFArBVXqhKdOJiz68VZ/Wj67QvgVhENlqVPYocGZD3q2SSrJ0e2ExA+iHVTHuhtFb13erhGnaodrAAUfZe7TNWdXAWu9TFrqRsi9ARXLfrS3UrazkqvIbz/yreykXeVv0uXK79ydiGwHpnrxV/I33wiW6SzZNrFnOvlgBhy4CS4ZgSas4sfjlV+U2867fV97CD/w9t79rkOHJlCf4VfqolQBBJvIGqYslU3aOZ3lV3y1Sl1nZ/GUOQiCAVDIIJghFkdml/+9o51x1wdyBL6hkbmSkrMwL+gMMf1+8995wiCWIexL1GwwQRZe/Lcrq44iVuytjBL4ejF9RegH8jTsN/f/i1M/6Ach3PO9H9E6SVQKDoG7uGiz8IwEvOWfgV6kV3JJsUdkFViyKKVme5xMef8DM4XCDZ8J2EN9RHQ4y9745y4Wh5OA+kb4Lzffvp0umEDb0CXrXnq9XfYw9qj2CEkTqaDXDPbNMyXL0izmveCt63l/+K9+Z96r2xcgDeJQcgp47lfUpYT03FcAP5UpBdduGHP0avTBcHfH+fuCNRE9Ax42RzQZQvghBK481IzWKrIkUHx8PcgbXaK6NB6hjNuVWqGImYczDLk9hDWtVE/ercbw0/5YrSjnKSwKBPEy+Y+6Hnl6HxUs6kXe7aE2xMQR2Cjhhv0JCGx8+IZAAyTTld/DCOvBE8Z1yFwcJZMWCdajyCJaaX8BkRNsO0UWd9JIJ8rutGsljUEd3sF08P6KW/E3v1+XbcA5r0dtWcwB8tUl0opiTDJLcOOLrhvntrtVNSy++pEPSiP474LrqB+tu+keVDHhRzRfzueHqzFwSv2nprOtTXcSl8GTyYh665HoB4HsnCLD8mmYm3yyEXT7HMKPOPtXrBmi358i+PepXfTXyHInaH6v6mTJ7I3c2vKKX7JhVxWYHuUC8rqrTlIAVJoe32hUp1rtLfsJSsX5y/bAkwV2G1KATgYnLjAoaLM7ADEqIgFIN2YUHhhc8wp2Nqujt2ENzcP93OLKxyJz6vNRgf0VBQQ6Vh7l7Fb8gHNgvpeyJCqHnheZBJs9Ywpp65iIXa0FrEcFRs8swLTL4tG6VqLI5xkoRVJWJyaqspYT1ElI9zlu0AiURv/KWgiEMQnka5f/4C6RtfXs70V8EoTzxfD5a76nDru10uTReQEVQhLnAmgXJbgcOlVmJzwGimluW+ay9aLlktmH9rzv0/dq2643FCBQPg922QKOfctlXZv3oQyKz89cPAmLlZ9usHQkZKKrida/xfPfL503bcRCPMVKapSj9nVC3j+fkONISeyXhqDZkwX4gsQfEaV/7EmSt7/NwUhvsnqcBuFhbZ3z2HIyrNslQyozo+TmJEBEp7DsPEiUovkI/lTj/z2pnyFOPWruZtkYoBrF7d4OaV5uCzqAohWYmwwfDFiXgBs+9KFFkhw6gmMTP88St3yv5Wcel1Yv409asgBoF3rncK9a5c9Pjhi6ihKircS7t7bXrt32ifgcqv34a5TVYiVsdVsXivL+1NRQyUU6Opu9OR0Kb2w5389mkx8uhr80lJaY+patPQoin4aDCSBl8hlwIrQl460/DqpLGAlNvMwNLZCyqlQyYtAHFSo/cpjGNnynXNrj2exiehLO19ClOHPB3foz9YzfNylMDymXRAPoYBbUKqiw+gKpWyIoYkQLOUVvnwY2+GjFNg4okkUIBu+dqAZyv39SuSX1neYaVnJkVUwShtPhWrp7yVehUFvklKBb6RPqv/OJSXp+c/D6RRQ0BP/fK+lY+/4mNwjqRy8IM/NSphdFWxrxuVX8DPawQvMbG1zrBEEl6b5iKzX6duCEksblsHJP9qwdvQFn8UaLDqEHsivUKzy7DKMxlp6ZlNhBaH3gBSAhXcQJLFD1VFIFBCPhcVCYk7A40+5bP0jycyYPf14T4nHkzrYX8XCZbNxuVhvR7a3avQtWaZBnNGYVk6FsaF05ZPm+xaQ1rNroGl+NbU8G7vJXxNLk8IzSB+A1AVoIkXxXMmlj/cm6MGBTYirV7B8YehirgxQuwPHSNszv0R5duuUby/zLYNbVK3a7MVJgJ6oM0j72Orrst3kgwW9P6cjpfJmngXSflIM1VuNtEwzT1a/Pv7J8n4kMdOx4s9uI8tOiKE5OF9xTrtVraP9dXekRAYUMfZ/g7DEX5Q5BwoAqookVXkbAPMFrR2LEoWMT79MTADDD17fbjKiaVohtl3e0aJtDcA5lmMP4rUeujpdNM5spsSBFElPKrWI6/H03k7HJIRvPebMRdomo0bhCV23NR+ZLdFfwYuPICrvyf+zqSS/YNAbyScPM4R4nDqxaHtjl/ac49MLUn9/6Nyyxzq98aoBpQdF2Drzr2RxQXcz1vTd8014ImIIAFSZa+4FhnQe8xeh5N2z7mwBnGEChKNv/uyBZAUH7tMV3uHapbblAAQ7/4XmBiI6G/WXzyXk5aIBz6uFEzKjQ9rRW02weEeqM2RbniXJk3tFQ5oYSW5re7TSjms85cxM7eK2O/cZ8jmrcigs3TtCHiNvGW/fZGHYp4wzgPCbe2cb6rU3Bln/mrCkvZ63L1yaYHTMPOlg1MqtVcxDIESXsozUM2Y1NbsDu0WDadF6HfrlFXqpmfe89SoaxryFneHlnh1zx9PSZzARWGziQ75Avtjfdrym3zq7N/d3uWrq9DdJoRs01j+9r7eSnEa0T4GAfTW5I7HmRn5qncOMZ0Rvb69+2Gik6ujAsD5wpuwG19BkaQLDFdCeF8RHunFnpCYaffkUuofL0NTEoWSnPwqGwLZqKhCsJy4AjY2rWd3aJ2KsjBIjUgm3JOJ6k4cA71tcFrqRIEtMkhVePeuOL+gByONvjypnHFclY6X8KlTKeMZtG3bS9jVViaHIavN6RImPskMYtw7+1UaRmpUXoSTSN6McGWwIIwVncMHTIZNxnD9+OPV+IHjRH1g+a78wmrFWF/Y9L+hwIq2HC5YUihNdJnvjG1xiBCBpmyBy0J/XZwbHPmS2Ce0lkh4XfyuFsL9N2K/jmejGtSg6bwM4NgD9gAg12+QqmK2p/J1q/VDThVnYz3rvAI7bzZF3mUWTBai7uKDnyLi5oGPgbB2yeFeJ3DH4bMk+ls8rRIEk/GtXyZDWO+aLT4MZGiQh+J/wV8rX3fMH5p0tzZREMXzSeSfSZjMBEZMoZeZGXRVrhoU/ESMPUpUbHCTCk/5dNbV6kqNjgI9lMG3OdnQ1cnomgU4qbNoOoz89Ga9ESLxABysAOxQtXkzxZCgaOcWIShWBahmyizW7MY3xsnp+Wx5Mo2b67k5KVA9Ex/TAsNSQcoVEu50GLtn2Mfx/HqyJw71DdJAPgFhWvjoXxzeyhOZupvmoqMbEbPwwTWXJURAxSuqcnJVPzFdxH4/zSv7I4yn0aVAAwuZ0mmuvAoiiABXQ5F7gWvhFVGgdgtjqNE7ZBRzTPylakWFp9OEiCzJDKUXWb0D8jAKujP8Mc97SVEdjDgJMVDS89W4wcG4IWzma18bX4Mk/J+WYZkyvXvCpQ9G6+eTQGC3sBPRz4IoH7ZmYDsS+lbkvsl3oKY4e2e/vEq7KHx0AJLpztDwx1D+9se2fZmaK5010uzgZdlEYGVL9St7K/aQKEAa6JB/9Y3ZAecKUT2glbxcxcMqvhUmCQLrw7umfQ3qbmeST9CCdPa357a2Lft0Q98pwgCcph/KBSQTNnUHRIP73p6U60EZNJsKmU1FqQ+1TnJ8MleFBgCJIg1QfzenTLQdKkxKRVbPJWOoubGbd/2DYjhGZ7Y4pLSxn8zdjafKQJ3aA5eSgQyIZBRPt7NrfVLbE7h5NxX+yK2GAU7LQ2cuiiad4eIbFoXK/VSfPdpMhYPxoX4P9BP+gsWRkX1X7m15pDPWGTIqcvl2X+Ymbpb53WTOCk5qqRvxl3hDBQbJeYElZkCuj7LM4M/OfYwoCTHUaofNIT8rYh/Tws4pU83hUiclRD4AhgE+K/EJaamsBZM39NOnxR+ba3t6bxQX67FvuAZa2AyKU0DMBiIqJSqO5fd6XexOBp8rDITWXiZ8+2DRwVAG5rw+A29yfm167RbY1ae3RU881biCjs9Lpe71zTd8mR+ww37zjT6af9hMGYXRZ9uAjKIwMVmY8ziA6UZDtIrlQ94fU+5SqE319tKtOJ0oolpfrliwiZoJ3Ux5Sf01ZvsGgCiW/KLUlJM5VeO2fvsf4OoBfQypH6Qm2fNlM0/ywSSkKlZv1GJNuLAoKSghs3ewaXQbNlsJTq8yMIKTM9TF9Bb/3DaGiyOmHZMpA8Yfl23s+bl5bvPcxep8UgdaxQMNS0FtzdzaZREEfDxYULO3SIZTypnpuj/+Uvb2NFFngMTPsILb+s3z2LupTFl9PfxzfX0d9xpgkwpsouP7MYYe5a6Bptof6hBEl6iHKNYO1bjTLNwLv2u1XQfF02SD4dLXjy96f9sM3YDsuduyrsbX76vJZ9VhN/fGPNB+P0YclfFXKlUYa7JHmAxiSdm/EcOFNydvdpsbW8Fpn9FykFmlPnoZTT/nbnsStRNAyrNIh1WA2Io3wV5JxgyUGFNBu8MPdIS5/Lk4SRB/fazhwbE8JzjuxdV0Ol6YzFCf980Vs2+xq9/FZ0QWqdtFb4GYuuLUcQ56oEFrks6L9z0sDa96OvjeYYcNKiLchi1HunXbpNcXXId2TuWmrAIsmcF5vsnXURz6+NlQje1iUFRxyGNAzUEeFngcPpuJG+AZ1BxqC724v6O+p/wKwrErVMACYTe5Wmlk8pJUOHxIEitQS/gxR0Av0pubaiWjiSBBzCFTdbllCLvWIJVNoKoIDmoXwruCxBIh467RCwvY9XUUlrYnVsOnjp0FoOLVIIknhk77wRWEU9xggUHx1bjFhVFUBLIvxVUg+5rnK82ImNpWtkXN4izAbYQvgdgAfE2ZvBRaLHB8hcnGLsfBUPsg4oiU7QR5rLlBAJjIsZDaDoApjbvj9OQ1D1jYCMipuF0GdqDrob2dQI+M+/7t3HwGi5bkY0gccrABPgwPrQC4wNRGfFszWs8KSb27dSfF1AoyV83jCoKifXO+GpJhFqWfzU2wpgoP/7ib9AS2eAzYrgAnvBoUBa6flLZaFEbYpuXJ6bEthAZwhDqe0mHvvXWnn7f9mqpx9amn/NZ8q+3FtjtKsgVa63v0TILuE2e6DqtB9gzCte11mXNTEI8mQS19e5lWgVnZycF8uAeo0L6obgIAPtC6tzI5xMjPvqJsGerldlRJi3zX1fxA0W9yX0urk99qQD5MaUzQu4h4yd3n1K9B2e6nYTRTr5ppcrIJPwSZh+KwxNUFat7jbxjYs1jExvO5vrSd7eSINwQHsKgW4Y2VKjo2d/5CxtkaIhVhxV1CMY4DXKkfB3OJOLq9le69NtkcrgjDof78DHXiSLhn+vYi4iVylKhKvrOM4hhzc6tzgzIouqcVO5PJ1wpLv/eCaBMm6lDYxBYzjez9pKwTrY52BwGOlWJlBXza0jRZoMEVFDkjf4liNh7FQBRr2PGp3QWcM5NnKJitG01DkAp/IMQ5M43JeSpgxBqaLhGhwOq6+AkD5/l6es0rFWBFvsN1m0T+O7i6IvCDvIUvU3GE5nw99o8tG7Wto4rmEerzfE4lP0zzSQUvp9Gz1572SJjIlIis1Mmik2LH87npzJfcQOGXFDjU6B1elxz3mCMZF6czrsniuX3ZjilVZPfLB1g8QJQROQP9d0sJRUMh9sOZS02ZWOwRpVZbqvsrpvzMjHxuX7SmEjM8yRcJxduu2QtI+d2+Tg2SggKVG6/3RO4jZrmpMu1vqypKQYRJ6QXvYW3WUx873tDfEGzKy0B9Q+eR1fa5ffHV7+QcDZU4kL22IQxzEja0DWP+QFvg83i+A3eN6YEY3oDKSLa+km5ZPyIVKW9Dkg/D6A0ds8SKFCxoB6q+TuVm48qJ82vXiM/q6SiqLJLNNvINkQkQyCCrMpbWvEN0gPXH02kNHLQixjEcf9cx4f0ZyjT18Tw9nwGVby/WjE8g0Vjq3f1dCRz5eTgZmJGJTjl2REsaw8qjx1gyvmoJiQPTPaJrPzTaB4dJjvPBFYlE5VWmNnu3JyObNBzr4tNmrUqjPJMNw5ub+UYFEcQcmHhiFKdxjMlvcdzpr4ufCUyRX5lcMacbLyvXQ9MwuwD5coAON4ejIpWiURjOWQ2SBgGZz1wcfQpyU+VycBMBOLd+FQbh2PXWRlRWerOXHQjMWgM6bpMGY5uyW8xsxRwgWs6sXquRJeIfS1NjHbjbozG2JdYcUAwbT9UjmMTjG5C0yBwlwxLyuyav91dH1lZQRn1Td1dFBvKB/zOD4SVYHIQBU8gx1V2yvjR3K1h2PPObAbFXPxTFsSwq4PiQSB0o8QKYuEfQAdZP17aDuo/rkQeUSbP0MDJvErTpuP1uG+EEk6ch/Vyqv6v/TJy2z+pLqhJMup0KxTzdumu/paGBIsQnku1crrbO0/f/u+m397WyKqFr7B/ugatnUuZiWLqeGYUYBv4FFU3cyG3bb79Sl/MogJB/xr0SPRFFoarIxFoOUM8k1t8+PZ0IHoLzW+6tilQcXiC5Smp3eJRK7mIa+vdVVIo9Be5leMJmCHdpNuMeUW0cImjk6RTzo1F3O+C0tmpU1vqVVtLVqfTd71RehroWU7dQEYRj26u73Vq92JNKT8+jSau721W2a9X8J03firA7xm3y0Q4AHKgoBYtQUZa2yAY+tE05X5BxCKdcHHl+lmbhbGTAsrcKXo7krruSt/rAfduN1tFRZ1gPYDKIKeo4ButgzSDRM0+dYB0MlSR1vo5sV1gVvh50f7mUhnwMn+jDXd2rkzRGWpBYqS4iK/7QqFADxsMT8rewzMU/anutrN3/dLwQ8nqV1BBoAZJ6aIAHg0/h/2maC9G7z23bW0gp8fcLL8N5v7gJp6kgAvpb93Q7NYjz962C+Knbf3d8Y2wgnG4m/w4fTg66300lWzfC3GZsg3wniMzJ93rMTKXGmMCslOH1QO19B+/rIbLDWj+/SbDXJzjf69PU+9vVD/GFCsI1K1UcJnf7Sk/y4MOa8faoQx2xgcwIN2mPz9iUALz5ekKc0b49zWhX/ggEpLiH7+a28zEY94yJQaZW9Um7c5I0nNssDZ8vXfOR5xeZ5eWOyZSYuF5uvqLqEeJV5SqsUpmS4qMaTTMc3M6qiWXvmX4tqthKj/N8dHPnritNXFfiU1fC9gwvJ752bg1vpwTC8tJdMDt+ol1Qg8/81dXF/vRp8WO9ez0d1YwwIawhWUyazgyHPV13cGddb09vkAzYQ8zRQq+S41z51pDFrFSw88QnzFM3vzNnDvahspybObfumVBpWmNiBiXW9PzOcIBvwm++mfjt1BlynIHZSEb0wdpbfhxtR45HQCvlrQXVBXYZlX/GK0FTv4WL/0b2IMWQZVQEHqTrwA5l8EvxbtE+czf6y1Flu5GFyXJa03L907+ZiWIV+HPKZCSlBNdBHIeOl/rp2F+/rqwk1U4zapycGv2cZNWk/hK1uo6MSSIlOR8R8thAOolFPtR/voZfCbPSZoSShkgKlScr/usxPTPfnhrINJXpLDlUvAE5lLK+UxBCBIYrbrcaobp5hEu056sJ4rPiASRi8VhFTKdih77YagJkUuYeqcMcSTFGzHOq0sqkHfxwB/jNPUW2XfoPaxIyuCzLURQ2ayNOw7+ATAH09vX+CkYLdaXFojWqGfKBmaaN061r1s25V/Jgcui1OlXbzig2o9CH78OoSKbaqm+wygZPCIkBsNlhNHKSCEhsh57eEXsuv60yWc5lrEbGvGruVlsnmWx5H63NHhwZB4/64FDK8fy8CNWWIeQE6Jj+ol+L5NYa2msKyQ5ilDU3k/r7CODPyYvfIF4RZSDFKiuQsMxEz8GRzQNHIm/r28Uj8GKiaZgGtZ6pwHQi1TwPas91YnbNqamvjRaYuq8VMNojOyJuczWG5Dbj4Vbk6OiNriUk+OerQ64f85MiDKQ4wfh4ayTIl8hql3NdqPqR5KOoxL2vjbwtCLlzySE+fVr8SRlfU14CX9Gz+TrNyyVfo6CdINYMZoGf5OGvkAvw8a+mXdVbYAHvK1gsEkRwWBrHRAxWNFB8RELoUnsA1DEQYVEA6HT7+rzrb2//BzPGpgljB3DqkGb1+zCz+bD/jhSma9P3Jze1qwgSCItNUrvANvDajPliZCdJw7Jwk3i77mFmlQESFQOfbdeGgKMJo4+pPZMPeVLVXGpY/cy0W3bbl3R4qHirUGCSWzGG8bq8RbKXUuKJlPAIZjffaLUkIiPP1P7OF1ixJbvHd1Bn+0PO13k/RKiyTTYKcMIwIhd3wjfj8TD3Ll3bPosOm0iUUtUmcRKiXmqq6uBZuzO38xY/5J3jpb64Y3tptuswQUS+HoDZxhIResCNzuJJUh/DZKUlId9oXG7Dmgiukwza03EvfUEZh0JQo6r/EW7K03G/fjgMg5gGDsYXXkhAd8yy3hDLVVGju+iN/m7/WIotYfRd7Y4XSTu53qFr68w+PvFHLdCntjkruadDOGPM/ylA5uWk33ZGglBVwEm3sTOE2l1Tn3X0PUH2Ly5UG+uZvhEJAKYrCd9SZSc0GRH8hPhnJPXGDkGZiCVDthdf0mfgIqrUFLfnHTLsGTIASeNLffHptJVYx7BO4shaS0YmU42gtUEJe23BwLk/XkmniV9pMVOCTTVHYjhU9OcjXYhyJz+9DRd0oWnizFM0xqBzAgOrImB9a5p+qKW517v+9KCXct9c8BBTepUh9N7AxEJI9qGJIpTJ1Twak7T1cOyNeX69r7h6CMflsvN+ZeYzZ4tr+HTcB1wDh2MfTr2CiTObndl4qc+KIjTOAt3wmlVN6AqRRKk7iYL2ctOuVPZs7WSmq+C/egTtEEckD7t0sRi5rZT4NGmHaB6Iwfno5GOcJD+BoHVdUzqmPnbrvl2LUaq1JdrzYnn+n/WxW3xanP+n/O7/WyAf3rpzUikyLFJJeFgZ6SXwFp1OsBWOzIbraE131KSpyes1ZoVc2k5YQ86YQDIPh1rI49tcoVspUZ9AuI5If8gJJGRhI/tsVz+sTkI/dgsya40B46CtEmglOTPltl3e19f7Wr6bDCu5Tvz9qEM7pvsYdg6++Or2K5Nw4B3d3sBgWPp7Vugvz+GDc+hhUSxIaubYwFB8xaZmGxJ/Y1NPcy/zatAXw5U/ShOg2yrl/5ghOugPx90rxR7oA4ginjxMVjFVk5xkkaGTA3wxLVnQ5b7t6jcxUW54ErAr1dwMSa5idtBV4+ghRSg5CQnYM3+9kvBPHGehe45rJ/FtBb8zj1wBkHKsgVE2EuDURas+w/LSAECt5nHjDmxTye1uvcEAnIOT0OxUVAzNgK8hJQnp6C0SMrRDh3ulUU0M177x6uD/BaXAhE1YGEC3E3K4KtjdemYzE9uG6kFSmERuQnf9zGR+XKYrH2XuvNpIvZ5O/shIFMy7NMbTnAoqcPXUtTW4d88SUIICgXAK8QzClDV1ZuqP+mEcUZe2t1au4Orx0ZDsJuZsHq9hUgyDglz5JHKGA9yFApSg5zAr1PRNSm1N4uRk9cZ+1b+118uh6Y47U3xbXuI6srSJMNtVJ2UMHrmhIrJQYzSOHdzDb2ASUwzYu0ENAOOza8/98XwDR7w69Ui6SDaNwb1mnkhO4vJI8SKJ9mIuQQ/VTbF8fRizCor1dwJB+yAuIE4jPHdT13bXnmuzalx588SHbeL6ag1QBzKPIsRAH+EXDc6IISv55pSh9cZfULyQZj8tJNCSdI0vHVApSFmmfufUgQeVLySVrpHIR/6m+k27KUfmTzlfCTsyviiEHjONxlY/ugMlU0iM3GfSJtitZTpNXN8IhrgGMxLWopIH+kNqvvlZOIkX3c7cT+k7RrcCRmp5+UkzObuc3qsi/jDrfbaPMa0Sn5sty3KVIzyS02UnlB0CGFqGRc7hx0f7cFzVStPPAsHQ2s5zcJMOYSzEIQoYxokTxYLFnCGr0pu9dSDlcyswhoFzPg3L0t+PPKUm9nqQmXo67rnGMxFx5QxPwlKTOK4pccubbT+Spl+berXVaBc9YBwa3+yQP9RvluNVQYZUge0zORo9q/C4qfxLvQO/Db0kZLcBKyrNHOVg2bVdd3th7pdFpPPUoYvjnnKE8AMtqI9D02kVTdja18GWFipyk4RAW1vMkLoam8r3uE04GwnZtsztZgUyOV/uiwxrDWeY61M+HAXeQoqsAvrauIQPPzH1LmVHejnVV/Oku/txIt603rLB/SqDo3Z2e6pv6kRHGypcxXo14jpJp4QF0I7YKoAzTSnktSaTBczhluekyjtzPFT1PslW44wn5YfQTUVT5AI8u+3zs4qoGW+F7aDw8MpjEc6vJe6ZKhM0LXxp7kNth+j6OGftOP8Sn0BzCQM9iP57K4yRD/9NnPuqN/p3dsPjDmiZWpFk+cM4QlbdUAc30UlA61/fm46Mg98uan29lDOfI63QJ4w0DeoQimNjqEMsjsW1Aea67h6wJcLFb5+181yIpZgdpoPNQpiqsiaPjgnRnoAWE/gIUjMVGpe2BDA5SPJnThv9SWHpT9xWrqnUNOfRkExLGpLUUxgNySwOXYNkwE/e1oQuK/MzNczPqnBKXTTxhDQljqqC1t+U7lKpz/LcwImhEGsJrUBE+FxgQVYaO7JMAiWVqgbN3g/pMePbU8qVb0QsDnrpqUhMIUviyXBIDNe8Vs+Os3wx+vxwi5NvHSzebrvD4uO4H++hhlF1ap8aFTMxJQ7Dxb+oCQPPaVefRCFHsugkZki3Q+jwxf0BaPChFf0N4xLuOHU1Y1qP/jqOJ+B07IHEkluP1OZDjFR2MOOH0SZ2aUlpVPHraHwYnlwzCr6X1LVgaCEwn8HlJsIzmaGRKvuGMpXko8P1lFGxQO0cZo9iSg7gkqQ/M1MzEQyj3e+pEzgGYnzvUOlgdjGe3dQBvYKuGMi5r3eKh8jY7z4hiCo2zzjm8Xjb2ik7TpVX0fY8M3c7SQaPpZcvTjgb26YYSirZ3O2AFo9DRn+c+Zc7TQsE7stEJagPbY2h7cf3ig6KSEWLMei3hlyXpu8Hqx10+bgpyVrSEiRKHBsU74v/aNs3K2sVKSgKmMfsNNwaCBFUOyalbYRxKFz8/NGOGiRGNVoCmJbAVXbcRauFxHhzwZKgu89NFkeE+vfIoR7Yr5jmrQIqJa4LvR/Gk2MSiZ3/oXxiwVDLemIfdPDhiA8mrVYs5adhkjkxcNbwhyHQFkYbH84XQGWrIAmrwvNZk3O5GQQLpLwicw/joAwLzyWMaU+n31pPh5VmqIHFElDep58r9qNVLApTbWUmCW7lkcQTct6Mfztlh2Eeg/BkqgcUQYz6yY9ukN8hnP3DCjXoWBcNJYox9YNQh8ixwPWcgb/CeYVTc1YGF+r0I5jp9hN1tzOfiKFvorh7oEDE9/TWqAf8+GGeTCAMKtO58vmQJDSg1vAJFwD56QvvIvzpHSiHjRmA/zO8hYvbuZOc8L3azY3LgpXNLUzbmPTH84J8587M/jju+wN8WJH4YDh95E+hTYEvwR0rGfWrIoD+7H/+tGQ9Pv/0pougp2IYbES57SImjPd7eCv5xcNHfoF+aPhZkbh5hW172vKqR2Aermsj9UYc+eKPmjAInPZyO6MigSR5qvgZowyoFZ/Lvmg+SUibjkKmQuCPIvFWcscRbBoi/xTFIB2dTFwbMvEzNcMhTWfC9se9kUzRBBjjovLRGgJMolEcGpX9E8042Tj3TV8fT1cwnz8D/Q82oP6q7kUwH4AoBBkp+QBx8UGJyd4Gp5LtnPTTIpyhjKk757FoM4WBQqODVDSXtlcfO0/lS3l06Q0Ht9vAB0jxxhMX3o6q9FV9cvVGH7wVoc3jzRRrTz313eS6RjF7uaZ8Du8DuU+uZ+pKfvP4pJWoi8kc5lwQMlyDUCZnMhF49+VUfWMKGZzGIw8MTWp59bmLjwaoRCmcFwE3/fG5J9BYslkFM0tS/wxagWE2C4gVZonsjl/k9mHXMEbkQJKQQ0kck32sJIxzu4QBmyQ7Dk1jviO+qefzQ7EllVkRx+iYJIDrEXfeQy5P6isZ3w4OmJi+Fnm1r3QffhNJ1hlbkB6oPL5NwtRKGWs9HBOc4VOzn0S0Npka+Gne+lcAe9fblc6D/VYUI4cTJxqC/lm6eoArPJCbTO8FSRaSFjNyJwLxe3ZNBGfz8GIioRdEeQh1DrX9mGAx27Kj12XAJ1d6OJZDjyXBH0PGZuG1PrUf04R9jTUyDUSL08PyFGgwe1RGk1i3AeEhZ/0F7xAFPVSwkMyWKl0pySeJ9ZaeMA+gtTvo1pPFQR/ESHPMUkFXCQw2KbXh7olHYOYt56A+EsY+7uuT6D4rEkCLIl/l6y9vkhTl+YNa8LvLn43ps+VEi8NMhIQ9SrDKD5Phhw6UpdlvgTZMojLziYixkSMvzRbKxDZyAawkoMCNwt8gdvKt0OH+Jgo3Gf8eReFvwipxQTVDavRqiSrWigN73dwvS+rFgHfRud4LbmS7dMA6nk8O3iL8TRjnBRstw98gjvQtVZwmVL0Kf0Km3oGMV/JvBzpeuxAu9FLK3/Kij+PBzAVTz2Whxx/727BKbY/oVjWQ5eN7xsxjYj2eCaaSC51R9W9Z9U6h0ZYXSUQL+kB1Sk8FYqGIgjJfojldmwUKa3jVf7H8iALS12qdSl2mBCaVLnVtc0V+gKTXUCMm404r+CzDW6zXgr/UZficaor0HjmPH3fvzBKZ9l9RU3p+0eJHjlBS7deWUNJz2700Px1foKCulUDwIavwl1/kg/7yC0S6MW9++YUT74cwrzyNE3Or+vn41oxVYbXI5OTqiGR1VOFvwrL8Vslv2z1pmr1RHP8EzcsKXQB5/aTA79pW6zw9XIWmkZXC0b3l4VoFj4nP3uIKDAtkvlRxOj4ICIuCnSjyM/UvHOzh4kfgTHDNucLGvNTwnFskupoZwsbGf9SP7YBjfUBgct37SZhHK2NMmFhFJ9vDz/EAAJeu0NMmLVb4G8QH0xU4NciroQc9jb/FPXmFFu0ZhazhJA4etijRbxfX0+1FoMQjC7CGrR9VKKlx3k2yZ5t6r/ivdOZsrRH0wrkPULSg5OvriJCQmpC5SS9qi0sVKPdPbb0PnW//+7beL51vjs0CO/v3SZj98kv/fRxWnhqdjb0BXyAgt9+mhJpn+cx+T52V7Vu7X/brJIyTNdlLqUcvhUGgUXxVEGHNrKlNlAYi2MJtz/ZzpkFYqN8aI2+uB4RIzi5S1Z7goI9TeBy4JUaRMa29PIxVv+5uZ5J2xFSS7BAp9Z9f6M+IiVwYou9uT/4BXtFf78iXLdvPXaxgc9nKwaO3Em4G3zrf46n92OqJGiX5t+GmzB1m8bAsktUXGlnJGoppYhB766f2A4wW/hdfW56H1ZamHI83IHZJbtO7K2pTyhMVnogF1As1VF3Leksvutjd4CTNcl+BXLMAL+MNLeqZ90MC863/IQmHdAB2Jq1885Peg95bc9U7P11D38P+gof5L4Ir7Tj/B7G3EQ9bCB5WDnnQ8Nrvz+3XAFr/rBLb6Cp914AmXF6vj/Pu0LUUjG8v9e7YPzT2KRzk8mQ/PrUfS+0v+7DkXOrBRfVhIUuexp8T5AvYeOkva8VJPKeJyGezsCKVZewvnxzd1lH4DpqpSew/kff02cFbs8f/3PT1aWlLm0Fh5D8duS7lvUaSu+jHlZ7/uhrTJhMkXW4gKvzqv5p2zKF1QtOgkQDH/qixUuXUGLJuSNQSSsrg1X0rCaKcoAzmE+WfFZRECRyKS3BgDaWdl561sg04uGEWfGdjyEfzW4JEWfDYwhIJrhohHvRbwxT423b5BYyAf9MuNybu/9r+AqmCh95hpr9+ReTMXtp/Qz8lgTZ44DyGmPcWO2q/RoTDz1zJIfL5EsqsniqrjAGz2IXkXXsHVZ8HMSg6nBaJsjY2hH5ee4UkdHiWf8ypzhrnBGk2J9D9+nje4mP9oDe437gb2rfhZqolYw9bVJH2tp8ehxW4K1L8yhVDAswffsdEg83j2L+Q/THN/TemjcaFJp13IM3gJCNZyXDpSEjtY8WOXgDlG7O/wJgcJzZUG0N07g2wNuhhCgfPLQlooyoEJSiiykGWbBnd18brAy/sX2ew5Vvac0tO3B/CbLDfvnN1QZBbLDERkSaW4mAGmt5iSHWylfSjf7fNHUQdjbP+7s40pqQ/1njuO/vcXyrDY3gN88J+9e+uqc1M1+cXrVOlpB0q/wvSt8qsEIm23MVbtrK0HiAxQ9wlts6G61v7qmYxTyElnJsbXPlhFFD2wMe8mBmc/e36ukV4L6LKMyoM7+q/DzvYqBGrsebDiweqIJh1m0T9zEedYzxwFM2NwG4Q4RRRBlhFgglHRRdVV1HwmK+HR05GSj7sx0wFxkIp+bQHxEn7scJS8Yd9xwhOSlojxtXHgyykaogLn/POuPkwWx72+Vt76pvzoKb1fLw3e30R2nW3aw9VnCtQ3CLK1dRvQyXXC3GeBujoXafrE32kYEen29uApeYVbmAyC22h7XNPVLTKMbu6Gj//vuV8N3CUvKrhSDlzPq/bs9IGu/UvLWOjKrwJ0Ld5vwGfCd6y7cYLHKOw2Cr/cyZm+e/bMIpLoZEhaaX4KO/uuhzpsy5YgCy6nhDrNx0PV6iPMFSZRSsY/XRUBiwK5rZiPupF+z71/KtfUP7P8436nDjb9WCsoVFBjkG2KJqLPu5exSr7PCw4cMms6ushfKr92EQR4pPQMoeBdz0MlNobaEu2u9fwoX8gZGz4wIjFzw4YJtYWtQAjGusaWCVIkyYMs0eeuSjlxyS7yYqV/gFJxsI0+W4KX0WMLs3JV6p2AsHqClfcfQ0wYD/bwYF9Tx31UQJuGob1hjkLEyH1ZI3KY1EYRWu4YSfPGQRvuurVlszLoqP+/CIDFs0gyyCIpgTYid+qfHm3kWQPyXigLEKQGF/CicjVZBlR257IHfEPqigjhFlFUhBhotGwRsMBPtKHx03GdCir/edlyfnrx0L7AQRoXA00RPwH54pbgQ4tsGeBDWglDxUSwFAz7m2VMeGmaL0OrJd6+Kow5aaMyYpcV28uEKofBn9suo7DWO2XY8l8Ks/A3vwPfApksRPrMbxlpNKhG5ElsIwZ2y5gBUNVRMj4fANCVNE75jHya/PnVjTA+DZjdQHJ0PH17jLKQLQkEgy/HsYUohFO9zuogZMPQMPDBfg06wbi/i7Q+uvidjE1AY7Py/v3YV7+8gt20tjdScnDBNvbX4ZVvGYUk3d+d2RV8ONPF4344Mb/FY2nfj0+74dJ6UYIceGwbP2SdJ9SesZyBb9JWujfTwKOp/bjD9R8YvjUtNXNfkAyGYR/135WdGrveDGFbgrcTfK3KM9hPcF/PzdA1I/T1lNJwZTJ4AD26PpKi4IEB1M2mtPtZXJlmLq4hIjo4c0QI9UXWLiM/AIdQlk5HARaFU6tKPo98UUEJIF23fHZw1mxfazpFgjTuLAPwZf6Ksfg3o+KkKnbwiuR+lJUNu9A/uHnLhz4bByIL/VVjkQUCcLN9L16yD4t9+IrYgKVnGjQWjqr/ecT335ui8Z5hBogspiopGQmNlNLJ6n8symwMIpL13t+XJbFsl1DdeuMTRfHCzZ9WIVnk6hnnjVsrczZKA14WIvIxFmx7EyTMJqfm7eLBDrKnHu5D+avdRrqDZHixyrBx8fdz4bfVwhLxmzMm2H92eo2fE5PJXAGUsy8outDpkaU6NkSRf6w4JjajBnjkWRrwifOQeNmjZQs6T101DzdjLlxPjV7eYLGA66MCtKMa6nuxND09LRD+aUceQirE/aMr7lSVYG9KC51VZFZlfXd7D38L00fyNhKi6vxUKWSiz1q3NrPgPdwvx+GZNzX/8kkfEeOpcQz9u3HWZH9gYpBVJ4F/vx7hMIGg2SoqCcU5nxdnNr2CoKbvagN9i1pGQLi8oVI51S/Hc/1cJAcBpg0EbqNmZRFynw5W45vl3rXDzmYvX3c/F9XodweKtLKm10DLBZhWf11UEgNFbPha0PJa8XeSW2PvgXG0bp3CCegc0ggtajM3UszuLytx0ocFkVFuTo4nSa3bKTFInkjLqfZjCJuxtUWxatlA2AwUkh0h4iqWAksR36yCqvKRyfoZ/NmYtD9Wp2Y+hKPkCVVv9A9x9tAukMaq9Y7geC3yqqBDNo+BnA0BDEOAxXrnfFQiYPKOhtBB3N3nV2vzVYKKBPJvr9TnVFzMHII6Sdit5VCCPLrkki5jUAUTPeV43tDhpRYHfabcPzXhK7wr7DVkuDuuUjj9jQZJHcQBqcusqFw6qKU70irUPX9jk9SpWuRiXxlnqHqtlOLTIx8ED0GH4RzmCPLYOJi+zie9+3HVmqZsJVFOcjiHfA/ODfB18e7EKcWry9faJJ45hVEiT0+xqtoGXv+FcZKVZUuK8Oh7X+6iKPH9A6JZ6hIPCsxBffvHyAs5qJjtpoMLhnMidxXs4DAeXwcJSW4Ke05YJgVsMy2GPaeu7XrQlwBdWqtAyC28jjonWs4vR3D+6uKcTTT8ggoDJUkrt3x2bA7WIMLmjVSlIrQN2qWGiNYO3GYUl9+qt7ZXbYA5tGXT1FeIKZSGaW1uCtkjsk4Lk9ivMyYAFvR8kGV3qfDLG3h8wsTP2DkFhpzVKBnH1OKze50pTGDAivyDCaFcp1ApaKnl4wpSJ+Zz2Leiwc2hO71amcclwTUncIOF93V55CW4jS16m1oWmnAbHgpxXldxb5UPAWSwSG2VQyGCXKUu9OV23B3fKM8lX5/wADti7X40GWQxmNdqlT4j7TyubN5AeI8fliOJM5j6dVWXNTQKnsjMpe9YOcz3s7V/E+TcfpP0LIDuH/POxvToc5XHYxXgP+djWogmNGkBpN58wMpFf9zllR+HOOsxKnjfw6f8CVt5YHpu0nNml0qKvUHIajSJq6yS6BB+vuo0kzpIM34Uyq3zofnyz44S3z8R3BECFqICdJn0pRIRrkkjSl/qFgS+7p7BfMO6KfPLxNhHGJQ5diNKMexBjHE5JJFEoztEr/Dtpn78tQnC6zp+JrkAEiHIzBVoZIsHfwLSaL9C24q9vH0amwqbN7PwoSpVADZpy4P0XhPB8Ybo8xCiMwATQDq8ucXvsDDT6apjLtbB2b0rQbVxsKVj36EX9R/GLodOwVlYrYBXGZceN7MFtIcTxNNzk3O+GwSjHuVaVKr6TJ4w1TPlF1epr6q1GD019Nmphra2eMR1tWPYSeBul2S0P6Y2vSc7WoaypqX24H6ybCLZPS6wUpM1Lq2AgS2d00rreFjAMhn1Y8xnPgr4AReIl+OVpIdP+BJqKaPiDMaeDZzDJbqKMc0KFa0GNAbOezobkWKIxszS/N9jeWKTRgpZfjZF6HGN8v81Q73NXBGC6J3rbHBCMKpmE8A6jr+BTJERihEWkVxzVmvF1CmrJsl4iRIdFgh0DIF8IW5ymSVHIdYFwOOC2eCi+CL6RaZh++dmvrZBuUNWDxi6RQS7/swjWeAeCjt4PAIiYrD7DdA5H3rwvLKEZZXubA8VMZb6FeQJkruBQRlAtcDgJYacwI6SRgxcCr844jaM+rbIM1/oyRkpDIIMbmFfy9Q9vHtYCS7D/2EzF4XHDbFaFn1BXGYpAF51yqd6n+B7fV0XUIBJqoQYkmyIA5/7cP9vn1q/ib6EsctpKL6+uWFXK9CsLm4Pq5983ZdvCBtFNdVlYn/dtx3xydNLHttXt5Ugh1u2rjiSx7LgcxDhO/czYNacHWvD0nMx5O1HFFDyv+I4+EHOj5dBR5y7QPJiccxavw1DizRFwdzub2CwmrxToa1K/iDgufT8bLV0//au5BtMZGXJ1w8E/99TRqcd/9dGJ2XbFOrnKo2yW+AamcutcJXy0pXEg9y0ByIZU+EHvMyePdmePAUdJnor+MZxvb7SphzhxagDYDslkr1Nba0YNVN91iDsyjORE0b1wmRd34Pwg1SLFzIydN2mFDsyCfU4ABOjue2U6/77pcgpNhUgns7UUsTAXWGkliDR3eV6uGXybiAEGBoklXjxEg9f/gh7hNSk+TqO53ZGz3uVW4PLmJpytc9eZ5LYnQU9OIb2M+OT8J9m+VS+SS9HWQcQIcNjchbgUwjlxN2BR5S49c9HLAbnJfxJnRRCP3WqYhJ70KXQOZeuyJ4cUHfFDq7P1bFEm8StM/PwaHu1+xpIHJjsYbK2+BagoVfmjO0lakXAx+eQeRzgtb8SMlzdblNrzvllFLy3XChLSVU9xJY/KGaNfTR3s4vv04aeunam378dHweeEePp+Gn9Yu91sesiRkI7Ql0afVpOyRFTFBZ9fkFppqcbzMP2Ojo3g/LUmmKITVwlA/rZ+Acp812OG0cL9vtzHvIte6X8tIu2qkRlhvsQ3Fw2gQcvDnOPXq+McUzOQwllgAQBWiuRhZEXw3uTEWn7RIKMWjUM4nyjs/L0/e4iv/yy+mHCBuHxjI/vdibJ1/E4aCpO9D8HM/LJIzSKKsSv3bcVLfuNKJkizD2axlEJIgeRH2VQFJY3MZvpjR+BJTXwFoiWqC2yJo3lt4biJDVFgNNsSpL17CzkPmaVL6aBVyovpozHquLymmT+AHAFZsKfEFZIcwD8kWlVJzpV8DZEYXr4ZdjXSai5Xq7gOdPH7aX7vgGdg9EUA0qQMbqTov+eIGheW9sinsu2C37Rqk/n86xzSZBIuWLTRoOVvugnqaX/A6D44bQcvIlyBusax9CNM40PCoGSdCfUd4T7Qfs0Nx0k7xjkX4pI2GSUF8gQHuVfPqBqjwjdYYawtmFABL95SV8rNkX7xNbmDLcReGapUXwQb+wxMawxdi1vlPC8RNKjusBB9m79wMZuM21YODA3upd15q3WL8Ik+Ad6SO5t3I4CdNFf7xeb431fFyGwTtKeStWxozyMp+WhR6IVbLMURJAhpXUG3588ePQ+WLvoPyEZQOcs3pOi+cklb+URruJ/dAdn67bKgRXWFZwaU56hCl73Vom3LIO0KAXSEsBOo2j1jEkekw5bTfhgiY61Mpgex9e6AF+ITeO8NTAsEkSLjbay6jNj6EpS6B9GenX0i+aUr/j3FheRe3LoG7CFsa34sbYRAGWlhcAnc8UhorpGPWKjTOvmO8eussKqIStqpFd42DQo46IncIZ+bH4Yldp6NfeFPf4Z66ZZ07sJet0Ntta3DlZ6g+Pk1JtpWf8RoXH1TqSCLdeAy5H9elyqC33RV0HdR1IwxPt4wTU8FNUQhHJNmNg+H4i/A60gJfjvTnB4XNob03fNzQDeD24wp91gu1xvjbdu7I3jt1IXOiQGL03HVIjj+f3prs2188dOOtXRRaOQzH+zZ3Rb1tdwWhs8TX9ZZyFvv6l+RI/qx379FD0qozVicEkk3SMVAJdQZPp+gpl+PZsp17t6m5Lbwyn5hd6mvXClXguZuiDyelqVTI2O8wjlzOOzBA24DkHs7Mb5bvu6idoV3UDVOdKGrOyUP94CP+SmtPu8njpSH8axTgCYzDkbIpKux42SsXZ1/1RpXU5lY0C+07sJ+hkU/xVW1HS9rJeGy5yjUACVbftWKPaZFEGeKe1bsTl976Yprb1IMVs7SyDx6l52w6DEid6TJwo3enYPAMZrn6N2FOlR2wVxmp/+ViHqQOaBvX52B2+5lr0jnUOuTg5/cSF5WtAYFwJIPB2pg9M5gayTLJUT6D7zN0FZhqo2nAJw/xhbIDfIJJvsAHx6kpezYXBgwZh7LUUB69VnBgmV5WTgSsdgyIIkmEPsvLpuRc0O/J+vrVkOH5uRQxTXPriqNcWUS8i4rLIBl+2+U6U8x1eKh6Ej4cJlRc84513W3ztvRT3OHE6Yy2gBYWhYL7fX+1EHeetv59hEUDkfmywZxCi9omQtUIQrHLfPUzyibIirjugPJziMYO2apxxFVRewFFR6Mqxrn330Kht5P9EFaHbCL1xtvthUayEcoLp9FJ89Iu2p+2+e/iSUBxJXFjNsxeNO0cPkgrxWtzN34RCyuCtZzWGyk0GFDp6QM2VpPTZEwYDi3SFUVKSZEoTYcUdQ+ILmHMWz+pYtWRDgWA+jz29tfm6bEU8p9UrnnY+z09uLwFmlC4XhVAOSmO9BYxkEcjqNufzH8mFq6YvqLfr7uWouLgxl0NR0EE9izPUjxbquLtdFLu3pVCpr+DgdlEcLpcbXXRHRB/WcoAe2lNjZ6/Cc8cz83gJZyT9ojBVpjRgBOkaymE1NGsmZ8q4z+2ao32orCV7AAyiyrefJtq+0pDqRB8e92no970x5r/ysyPOukmHMn7OuLCLBtxQXkDZMN4cbtLeVysIZ4orGJdBva/Cn48ZMRMrPk/2AsCmFXg+CQu9GawZk+JmkE8jwBIJsALAOaGIxukeyen+4iz4v2BTM1Y8k3hAOLMx2GRBX54UGUhnIrXk3S68dEwpkx1/PCHi4YBQzDo4QuKYOydDzkM1Q0fwl2Bc44BkRmnsBWzB55+eUmVOksnOg73jL0KSWDASoZrv2Bd1dA65K3ivnCHJxJMNYW6JI1+8igNG+QBUkTh3Evuyhcl4zGxigxxtKlIlGw/6uO/MW4mYqip70ApTyVc7Y1ZqepEichTgjSrBHZ8iKWtTVo6JnBOYpe3+KMGmCCTibD15xYwbUjtwPmpIeirxIU9p18Pdczt7JkbL3WBLqoirYfTthRGtod2rlWoivTAQl1bEOkm+koCUYb6oHBbcicHJe2hbShwzPF8vnpuPBbelK5kqw8UfhamMSDcZERVIMCXpjt1VQgLN/dIqHQ1m7zSdXCc1mbjshyTGDF1cO+iwbLM3Ja2y3uo21XjXcRILbntztYFPhjIA0bDYikQyZOPCC+y9Yc3zC/Ql9knECp9uOL+KkocVJhmolE6B9HV6+hzvS3uHRQYXtlkqjwZqF9bF3TtYrD003izZDfvzwvbZnsuz8NQdm2eSHFDK7QyKWhCO6u9wvSi6d9Ym8ZvPt2MjbPLdey0CV/pypErJBzs19flq3IjgXQawc6C2by9EQTYLMw6UyOwSj/Ju3qH8X3QifxzPBk2DPPb9Ntx4FiOQ5VceQ4qJk0WLrKOehKio10EBQjCAopf0Dkepz+e1EanFEpAtIb+IiAKZ+o/b2rnrRAWnIlvw5nSwWB9ihanjoyNEe4yNCI9vCqlqHm7G5Yi/WoeAqRgM7KMjXrIIpEZlkqGjayILInXY5oX5znKQR6QA+Dg6mM5T/bJlNdqp5I6Yj+qF+m3aTRjN7v1NwVbg4xF8HRvlYW1/xSvJhPi4F1zP9FbLv1yZq37Gky/QuvPu0HaCrcNzWLMVYAPWm0qm+/nYy4M6Uz2yQYr77fKylgo9H09/Z8Ci3xs4iM/Nomt7RmyQSnsTxPKl6Y/tiaigy+Fxhbbi4rrDuYwgwc4SC1J9hTrmnstqubsG17PnBcaP1tdzsLt6nvfJ7gbJ1+vdq9r69ZWtXginClxk40p/qS+ijiWwLeBVh4rkIjd6wPUbSDInN5j39rhf1Ht6TzQPMsMxY+YOhniGpm2iMCAopzQKOtMa7cLHdtlJWC3yO/o/EPlD6TXlkS37LSGPHmrwPoV5bFRzB352WHF/NQZbnPLdyp4enu1P3od373uY0Itvvlnsw8f34Fp23+mVltxS6Haz1PtE4RoXrwXJIRJSEjEZhetXkHxsMnBCYCnIzpOGif86paHdH2/wom7SEmXi2H+dJDySk2OLZj7J864C6nmvw1Y0haJ8qi4fqIDXbIaQk0WXgQkvyoM9gJbOZYDgc+SJgNd1PwMxvb4ez240g3fXpKJupHqdmdQguNXNrYbPrbglxmGauaoU9cW0IJiWWJKnI/MMsxk393jjBUqrD4rTR7EIKeLwOqOOfK0vAd6C2UmTIz9yR9I+81VIdqcCMdhtTH4xOSV5PjK8isCqQ9Vxauu3X2HquEP8cOTjGEFDipLD5V8bYEHBr56t/2vkeXgRdTKZmPcyCpIwnWRFTF0wBXw6rrORY7RVZJC/GXE9YJqoIv+rQB4Ij04TMZCBN8KZelf8rr11x+vB6lVMX0qMxDw7an3srees1mHE594MEYJBgyCky213Usqt94GB7uH6W4+I0TLArLxqGVgv7oNfTTsQEyE5cgwGZLAYXX2sUSGS/7I5NcPxSRN7L+wOI98ikPgVE5JdyhJxVIzN3dfGqe0t/IVrKWhqYPFiDuQemG1WnK19kTAbh2xIM88GXgdoyYhzIWAGsyNe9dZqPQ+jgrgIgwhqIM/tCyJ8cRgVTinyg7rtVmEALa4VKg0fH/BQOfE9Jgibgx5GOc2k9Nfc0HdoPq8BF6EFlxnukiT8NboSbG5xZD3xdtRcJfTEVVUQpoU3y2ABQhZJ+UuKwQtABydYa6MCyMn2JXwZfIF8bycfBOkdeIFNngzzRGjtoxj5TlHqCgmSbdQUWYFqcBnSm94D2htVgPY6LnBk/C/pfEcSJ6tQ/zEgSqhKpGWjCV0KMte2BMTHEgHhxZ43btrAF0kbhGrgwcGy9B9Hma7Wl62SGDuXiSVVXt4Cx03GgQcRhxYp01wVujqMa7xCvzQ6uKw44ncXnqpoXYT8OpEe0tcukRxXoPSl6d62h2PP0DVjudxOCafma5oeOG0CnF8HLDZy+tNIuiLlb+fJW25glsW8sANejCynAgpSKNX5qE9wyjbIhvS5QFsj5YkOZXpkotTz0WuWc1vKCJqgc1xtND42N193N0pXLGts1spg7o6UHgAyAvGMUdNjuF3TmDYpwvuuPl9FSttKb1CEH6UVSOGVuz2e4InZd6KpTjs6XPxjpxQXntuXxVu7vwHcYmRN0HMTWrlCqOlP/7Z9q3tw4gRhHqxDOLA8n5uQDdh/a29aX0DKIcM5ccgo+OTh9nZTy02qRr3IWAzCXFUN7vEVawwfX4jOdmSRumNvt5VAFilPfVYe3j+mfAenvt7KoQNYTukvpf5OOamhVCaFByaQAgDKoygXTV2qfF/bplyreEwcB2xvkp0jOonDquVDfjpVRJLaf881Lrkhac756ImcGv5pBS4GqnrD+owGPiBN8IagLpzHG7qRvQAOcRmFD6b2yPu/WLTd/jYsEmkfY/FllplbydnhHqLI95UbtdCVPjzfeKk5F7nmv5YvKidoKpzXKfxf0eQbPLWvzcEqFT5geKRBVLFcgvBWXnhTanPsYmBr7wN5/7vKrJJ1mzJPHWFsdoxBHzZmJReod88D9m9TlMO7G2+qdq+skuF7eLN85FJgEjlgii3PsjVojmXnmnahkO2oNA4eFgVzlTfsbJUkm+rX1VamaeGMDHTduTl91QQzLSnTFMN91rNpSvT2yv1Rb5bLw7FnAHU85zivcZZs9Ar2JpkY0iuWJjsoz0ujiq8VMM3jSHuJ7Ne2TgHLDsJXZUK+OVwqPShO9eoZ2x6J06f5ZvBRbJHAY91LshJkepWZqTm4PeEyULEAbJCJqaYtc0hCvOIg3X0SsK+oV4ZrWPmBYpIONwGal1ueSQfzV/vTwzX++6Z+Hq46v5KiEONm8607K7eqM8ElMFmsdcXSg3AzZdp//BDmsbfbDrdVVLD52k2VcKMJZ1qvtgOeIgMlfzJEN1ZZ6GNQfHgEvSCNhZB/49JmI6pxNusaUngKsQnhlwmSSBWPXAMJXRFzQxtXAtI4NHstqATCCCNfaZyCaBrPxATkMLLDeSlvrxMxSyv+pNulcWcadHGiBShIWwIg+fG58YT6fzBqndyhgd1wwO9QkIjx06kW+EzuEA/p4/n1H07tbS8ug8scA+tljn71As8KkiqTAtyrjy8T7tWdfjALS3C0RuBd/bjP8q6m5F2NyLua+Tsr2vETAhBMPnmru2MdKNUUYMGEI7rpMBX7FoizBVjkwG8Bvofa4JtN8Kb/3LZneVEe6joAcfyiYw40hGwRAT75Cc/YN5h4C//rJbh4DrkhAW2KIiEK113sZiW8PrbATkmKTxdTwVhSQcYfGeoR1vULQSbi9ChJO/olu/h7MsD8p2WB7Tpgo5UZl4SRf/kaMZo8Em3CxL+sVDFccqOwHG9Vo4XUHestlop+8oNREv2vL+QDvDa1m3N6mLgMcR3IYrqy+YKX4Isyg9YhEjCRZVNsPFfj5andWyibPBF9kDBGnFvFjElewNtk4inW7NHGaPcPf0tOmKTy+UKkuLYIOoCkLgL+0i453NnyQexkr66SMa54BTwmMcHQqRAe2K2D3QUd2P+uPp3AtJxJV7vY+3XtC0VxMghLMmYg9wPwYYhWW7enG+f0gKrOSSuqgmxLiBJ16O+PN5WgzYgurzs1hddUfbCrGLhQBO7747vciyj5SuJFCKyN2WzH8+uP9fl16eTPSc6SqLHdcU9YKxqfNDUsxr9a9fwMHrKlwYIWmJIWM6t1yKdz4JRMnUwV46GTFtA5MJkwg8RuUSVzj1PgaatwL4oHPI5DXxjjhhQT8a4JQV0Vrl1tDM01Py7USZcxOrifZE43FroLyMzWI03H9JK/ICbn6+FkAv716NXn14ANewEt32iTGskoMjKud/l4fv0V5/KsF7hrH/Xpf0tDZWCJdr4FOLOGHFdRmUg3g8rEr3i9UXTO303yn1GYJcqZ45pCiyVyq+wp6+KziP2LzZYpv6ZiSTrRt1eyLAqHO4SdC19PorJQpPEbDNqPjv10h+dM6pgwmDZgqwvLKheStPFBBpMG3CfuX5t8Ngfq8tiylrUDntXRpngjl25lemxAC/WoT85HvUDPpVqzJrv3JC0NyzR2GuijLWTlQrWyZjrGCTYukz4KekCAYtdxr+ip9/o20UcW54cOfPXdw64O1KisMp1wZrvk2lATDBLrPgCKQ9gewkq77+qXcPEvzcfi43i9iNT1U9udFfJmEAA+1VchKYIv6KU923S1snoRg9mmPKrSfJLFoWPyFwpPKLMD+hNRBhCKrsB1JD/pVRlNAh/A5lOsat1Hwam+rIFXvd6enCFRKhJgTnxxq8fyhHREdzt/QvgsW3Wut7E57/9R5kIESr9Ui/3FSTwzozSP1XmpywVoBAcspHLijbaFgadmcTc3tjk1jvGB2ynuR9H0BZ5ODqPjOowiaEbyUXVsq0thls0MAEkqMIicZ6pAD3O5SDHHYplkAYSU2Nh0gE+IQaAKTHxVA+mgEmJ5vYDlfFQ0Vxb6SderksNNhtGN1OjMhZvAsWQZndDw00IGOdISqBJgPfJ0uunLLwkzUtyANzbLOVmylfnKEx/qdpF9V8AVZDvcRRQVdxYGTNFVXNyp328YilwJ7N0NECAKLKpimX7dYmYukUxcdof93c9GV7wZYjLIsbPSZ/fCbpLO2Q3+sIE9YkPiE0TZei9IU8RbIv6kiubjKcL5juB7Wup4igTj4QYEXk1af7Kd1DToTgAoK5FHwpbhRQ6Qlb2mVOX19SH0MgCjEGUiSTfH9jxUNkiZM+lYGYqHBqNgphATEig+aPC+MkUGGdCh6Rko0tS6gcS87Ah+5U4Cr7RyLPn62A2RJXGDMho/RJZArY/QSBrDc2a5JetjN/j3UhFNLAdD/PJYiU5zmoeKz3L4kIbvlHXom+H19RHIQSdyXnAvCpuUtWhUKUx91RrG+eEXcEHpiUN3pBxF3pRZ2sY+AoRfRoF0Tvhr5O8Pp0kSrqO4ctyiCT54dx7kylVkR36YRhNEN5LcsH1fHoaDZjQjzteBNZzPkhXU5igTDWf9cf0qTAJ5FDRiHuVxHaZwuWNKuZEUFVt+iZWNC5/fb1y+8CezmIrEAhqUIIa5quWSGseaeDwtWFdE7qFJZYdpZVlYBDlSN5/CD6RtapngOFcVZaVdkRrC7bJWJiUYW5ZPQtwKoszVUvFG+2G0mTCNEdgnIwUVenhQsq9MlOfTcffadPZcwQ2lDGrykZWrp/CLj7TxA3jKoq/Que/vK2nX/wguj/W1uQgOAP6YkT/9Y4b8eKd3ys/hnUR6cHmlpDpQ64xvAuiP50dZOAUJde0rfHTq4ZVQK5BOS72d6yO4nU7/0SJNVu7Gwne1EQTQ/i4xoI9JOzC4XoARaa+9r+uwdxr6g4a1/tld6Vks3j7plQOgvh7arl8jTWSPFA5g5JSAAWsNyBaqk76p3bwP1Lsb9Qwpk8hDJEyOqgbYWrvjm+zUb217xk+a0/Oia0AScVXBQcN5ze3o+znv9aVpTu79d5Pnwj5pkaXpfMr/d2vcDK27ZYDKpmXk/d2cPsRwTOsIXh1A/vkjknRAW3g0VFxulQtoN5D+gWsKGiaQzP+YPH5pd69Nr2fUfY1XgFIBqH986ZtRRs2L1RbUnVJUzVw262dmWG8hX5PsmktyripeTF0xO+Y+rndbq3apHrMVKmkQX8ZqT7Ha4+kcG9z7VoVcfyQUK8nULvOJpFHSyAfg/y64ralNxxgVP6pSkGwaMp9AfSpCYDEizw47IxkEoAo1+aoWqFCdddK+cnrn5dxz0nGegdY5HAm1gQ9+afKahXlqluSQh2Xsq+9l1ypfhXww7bWfxmuvr67/BJbEJg6k8Tg39zYd0cOf9bELrk0doApHTQs2RxnFMFoApPrwppT2klchGiDwqwEscDy/hgvGFHGj6xokHO9H6LxYVx+HxiA+vhxJzgR+490rciUEIACv9+7WddRXg0cG0vHj9iIbxXNXs3A4EeYZfGjiPVPre0bC5nilJAoKue6E+ukBHNSISpKwXDWnEKRWfQE0JRncLaA0NLcGbBiSgK4ucK0GmxP39yTyBAq0KXDnKF0kELBDFucgEoJpNEGWIB5QUENCLSjm0Ed/iLlTSQfh6iL2VpzbRKYIA2f98Mm/J+/N+kMoDEnsM0/d28BQPa0zjplW29bPflhpPzvHPlOdE47v4SKb2kan+rSn23n0bdQvDQLpMHLBVSEF1Ga78Se3wuuh7nvbnECkNYiQXjW5wwI4Oc6i4do9M5EE5FJtqm++4SF9vPbe95BNciDRX0SEYs2zyDV12t1NT7UvPvRgvpMw1VwEQbyrUQpu17DKTSVgi95yK1dk1i3DAm1G8wwyCU6wWYpmwKgowBGFLy0Vpkdxq/Ebz9DQjrxD4u8fdWn4byIGhTLAE6oZ+pAT5UPGpxwy6p02fvXMJwrLRs/jTlm57mPDQXYGcuCNbsdgOO/9q5laj/9xYCTXiel3EWlBVfkA7VpxbrDYDA+DbDItvvLwXy0zlaprsj1g8pCOxgMyKZDdC6CFBEa4X4SVE8FS12FhMsZeTO1YUtkuagI2Fj2I85TMyBVaU/sHHpTz2qjn1OIqzIvu5XiW+/DpMRDBN+9UoQUZ5sCp1XdN/WbjsXa12urwKsEXm9xGPdPs94/trtZOA6AHAcTe1ZfwDiX6JJ3KLpxOWzDSyDxUkUKEzVBXgD8AX7TLfaykJ/ht+PBZfbDmv+7yL+wZRjqi+hq3437L4srxIi4N5yr1cWi7k5bXvB33aD2abZ5Pkt4uCLO1/OtDqwDlqUx1p3aybQ3+IFMDVD2wfygmHei4srEYmz8Tt+8Pl/l64N3JiBuWx1P1+JcJj+7z8bRd8ndyqQOXFvfm5f7RaOhZFCETXggjJqin7tCSy9CY0DIRVs9mMqFakPXl37dgoyhTX5r9EFEqbDZo8fHdXMLMcEMSdlDUYuUZkhNRkjq0rJF6g25WnKODyqSTf5GDoTxOgu7QzroxhAKeyZDweQLjdBGWDl5usdnZfK8otSIJBwn8bUrFADFXJU6mrxEIsZbuVkYfyJb4nqJ03hm2XzW+cuwbX9IjMJWXRD165uNuA+oZbKdxmgfD6TYlNT/37a3T53J3aEE+j2NZON+Nn0chEqWLGaknpsQuGQRJAZk6N7JKYEmUhcyDGVUcxaiBDns+/sbvuFJd8mFtTWxf7XqEr20TKR1a7XtMs0B5JcsI3Jnol5uxTlTb8aQUAHVb8iwp97BTqbd+BpaTHP/QQWHv7Eg47C/WNtRjFNxkkfAr6tqXYRGLCJlVi1hU0ilztOGYiFn8AW1GWJUM9Ds1qGOENw1u64LtVRrkZ1PTXJF6n7irwOa/Wnzmekl3dnwpJLR7YwcQUmAHqnK8JF9vT36YG1st68HtaIVfi0UIra2Ini65m6pZmpI3qJ66kZAKzPsVMdlP5jv/NzggwE/OPHwl22KcbIsfu6Z+xU/eNDbgetvtIHf4btJfyL0GBLLwQ0uS41Pb9+1bAKXcy3BgClXlrVkLBzp8MFAgCCd8/OftUgh+oeEkhitYSs4vsyl0epP1iYCC5fZ8PDknyglaIMbF4X68+kkZBsqaTNJwzZhSKjke2IUfIqvkwpoR3HEqqjJdUVwlqqIoyVET2iUjXBFNFn395cvJhiBAGQWOf3xdKcmDh7OXSQjCbDsRdTrUp+c/b+kvE3uVp6oRoQXZUfSrQwnCauSND84VvJkwLC+lL9hDU8/7xMb0DekLKShndK0gDO3UBIIsmtaRpuiVbdmPAEgdKlyiRiTKpHN6WdB/HvqqNJWq2JfBVP/xVtIBtX8ivMg3mIybTHyjPr35yOCveb2iR1voOctct2DuPrJMl7IJLaWPBP5I9eqSOTaCpEQNptUKZqm6bgwLOoILLd7MnjvDjifmoLMD63tUElG2spyiOL8Pk/SbbxR81InZkKn4D8N9HRdBpb9iwbvFO9/YZlrb/UHc6sh6KnTsTvz8UYwrOoWMpkcoVZuHy7OgKuW2y5QVGAvDwMCplSTVVGTu5XR8e2uGc/ip2ZO1xMdfMNGQD5qFU/WPE1kRVCgPzorVCCRlclVa6YsZElxjqLkMuNI8sUHNVEPU2S4xM2jDJPNWPCtVD+G7pwWcrKBahP59zHxcpayYFkM5vglTfnSvHZe/KC6x+/I5wnug/0aOuBjmbFHMpxP/6w3pSsSRi0qAO1Q7cSHoI1YXQhpa5qsgu5Iu0B8LCWWJpQgo+zEOC2MbZXsgcCrCQP7+II8/tTLx2jNmen2+ztSQJgxdrbBsVE1EkyP9YfQOvVjDzZnmL5UvKJFUJvksK7Wqh08Hujc1+BhKaAypcZmpUv3GH6m8SoFvgqwyjGi/4j0CCa7EhZBLcHTMQOUwJ8TJ407VTYiJmXJipgUnJiLOgzsqLlfSoa8ADCW5GUZ7MVEp2jBZ6+vqAx8vP47k+XeHwv4OSa6/mg87UgOOtkA6aAtUG1db4OPlp+PeLCvAryyyRA3kdvryD+25Bzepw+n/v5Oz/Ktp0F1zqh8CIItmian7uuu3IIEi+eiA41nz2sfScxQg1mUMMNE8dQE7Imy3VZ8BydEgN8+Qg+vm24Id82E8CROU3sNslp3E8hTmSRBD2tPNk6ZLToi2sVNxvyyqWXDZfctRWOFQroRNlS/uKXoS9fB9tVWEJ8tQecnYysgNmA+sJf3a0pcxiFhkWFRkbxDaUNnC+nlSlWzZCWQU+ebQxMkkCUUel7R13UNkl0YlP6h2863icADzKXwfdrHem34Q3qHlu6ig/gDWcbIHFCn7NqwiNXbLSWJbHggoDbMqT4WIJdxkOD/RlKrpMYzv4KA0fY8zZPX34BGQbUjqmSB2P17+TMSI3gRE+GEnS9Beeh9bZjkh63p+rektSQqHX4Zvcl/rn929Tx9z6QwJmPfay+PvJ0HQW4qChAbzeFMsrv8TVAgioiSp9OOO1c+xCvGhIbFPr9Lz8Bs783lP773NrFAFSZgE/Zyk4/D57oFKN3YZw0+nLTNU9mOOVpGQ7zSdENWaFoJO5krCovp7QGcg1dGGp3qzuxif6l8PJ1lXqWiRaHVgHpMg+659a+RKGy5+NhJ0JQFcbbBDZXDxqjjdETqfx7MSPumaRbsDDKrZK3SnoKXq/SDDMlC7C+bpUEMdcSYjl292Eb4X2Skffq7E6oOHyF7wiyg6m+Zss3W/IVgnGbVsQyNY4iCFKLwyWgk4Q51rsjo63AYvpLgxEnurGB5nsPPxjwpii1J7FIfFCm0KyGaT2BV1jPsZvYmLMIP6cOSzkfDLhw3y49q0SuRICC6Rtdq+N4aFNyANGkeVL5EEuzRWTTx4UVDFubtLKy7hgOCOx1BmCbo+gxRW+FOQUqfYAeEVywqY73H5K2QKBejnysIhUzi9jk9UZR4Y9rYD/stEdh4pyYMDDsyTvPtFm9jzOf5flFFaZOq979PM+gx8NVEkTLM+x86n4qaMDn2JcKhkkW85O3cr5pCqErpcFK/En4Hs9Rm2rn14/4SnipVQIj3sWfZU6zxzyXPcAAappN6iSs1PIbf05okelONAisRUh0sKnZYH2GyNvHP1H12FFF5tgf4ya1jjLfwUKgC8T1Gvi0Xvc5IxcJYVmSxFR98UmMwoWO9dPSJwc4wEE2TPhImTqu/1Iomo+JYfjvV23h33zbnfUiZuSOpTLBOSkNic9y63w+0sX9HX5fHNCroT+AlXYZxZGwhTF0+vLGmWYd56oe8p+toGBkYwxiaKyokvkzszBxiIXh/UsiveIAJ0uzJLSu2wV63qcnoEi6em/wDNmVJffh92TslrUjfIxbFnttFeK0CPzAvcusmYYNBPUzjxdrG52j/fIEsH+B72avOIIb5R0bPgUydiKQVRuJJS9vk8iByinEIgJiHu/3rLFbVDMLDMCEZcuuP1za0gy8MgRwXULOyAMYgqHW/DhgyqZzcLQedgRIUobugcjFJNFWYfjXNFzy/KbahbPXrg2VxgNlG5ivGqSZibxq8h4CprS6qGGbopV0JEc3oN7xNZqvOLXs5SYiX0vKdXLIvI5wAhqlYlU5Kgp1PbvtntGSTzO5OeGttmHHs+iygyWZUTm1bS3odk66q57qwMXYKSibCYYjnMpH+dt8Kb+GGeqJ98TPKJBVQePvxlmoerIgk5rzxv+M3dFzRygoxYMLHg12rYHJPrdBz8sGSIiyqfSxFcQkZLUeySKdIhPrS3zMtwHVeTnjwIwnRGYEkOdTTNnQhVeYqVoCw5tZiDovSJ+AFdzvl+dKQNXjQl0UdxP5XbDS9aRS9aKc6Kopzikupzb1clPI2BQLJ6L4hy5elIXdae43O/Zf54Kezyps4FiGGqyLWEFXuTg+Yfk7N6L2C1HtZtYCP6jfGDlmGikgIZ2Ift7PlqZPTxFbtZ5Zw/S57N8uKM+bFPntY5LVS1kiqu92vQ0ZETOkmt6yIkwwjYI73UFYEqldKpOWpkmOwtmbSQTyAnv9oUNpWL5oEz28KGVQhrFm7knUhz424DCtYZoLE2zkdcJ0vC+I8t5mVVQgjUQbtC0GKeyUAz5UNKfjCVXC4t4sK2mJfFWQrkjFjBIA3OS1jqEH5OPP+CpSVU8jy2Hx+O5/uEgC92ddSit+5MmTYu8Fx9LpI2DIUgMUSDufBRm4Vb0AEiguwtExguRBimaSalsKf5Rv10eWs78WVCOXnstsZ4a5qDSFsNSeZLox4zo+XvUzYTMF7DQEhI99X2fn3sfPVVpuqseED9UmCm9ZEzN8+M6Z7pRSIgWZn7Zl20UlmXUFpFlQ6A2p3U7DwM09nrOaBgUu8Fsd45kpnJyDg8MreLXE8mzzcHDZ2waUlOrxKYU/j4MvJZjzPpBj2Wv2yNGS5oxzQBW8Ccj9u0o9PQR3FtPpe83oUuiB4Cnz3EnQ0ZZB607V9W4iVW90OY4t40wZ9m1tbNha+AG47graYBrhuZodvBzMDTMGJYl/5sYEXKMz0XPOU9A0+SbJM2ObopEIHM7FRPNvNb6Hn1XJ/5/zDJv+LiRr6+aWGPrBkJd1fX5526Lm/e3boGPoBZDxMSvP/QNe/H9nb9PsxAD3v7LZKINWP1kEJ9ezeTwmfKJEMZ06P1N4vFQzGRh/77SpVDqZFB9FcLLVFqg9Tr3yIF29PF++O+PrnlteSg5iBa3Lej/60OFnPko60wtApnwAeZk9LIC3A+KSG6QH73wGZdzt31XTfc4m8no0teN7ciI4E78/FTz1N6xVEROhx4EI6gN7rSosZeIBp3YvVABN3QdAOlCdJJFsfzvrlgNp2RwAutkEBfphSr+1XO40vXXuoXkkiLvOBQUXN+b5CFJxnGb7dTf7ycjvBLPSQSuIBg6MsjXPwBrunFWUCMt/OV/YbUr61KuGcUwwldPLfd23bIgcd8YLjGk4cZFrZ/F4fef8ovcY+Vj70po+9URXHy3V+t55Px+Ujc2g/vuzt0p5T7vwr9x6r3nGKpUSwWsbR3XOjZTFjFAh6hlshgeTpVZEZPS7NlCEE+1lCPc0rk+r1R4GG/d2HUlhgduq+3QFHWTlWl0f+Uei56XeiRikqnSDUWSVL/MYyo+xwisEZXHjKaiaCTy9DHqyFY6BYbvipMmUmKz6YM7jPJ4vUd8UeskjULu8nQ3fG12RLssCnFhnVulJzzJqpdynifJCKyKbLZpO4PInrcUsja8T5NNbwm8TT9eBQH8tcVfJwz2dwzwbBNEcSwGScP15dL1wKdibmnMYaq/unTr0J6EJX6xhDnMxnLzRNwgQVV5RSWJ6l8NWw0eTES3sD/LX4ZErkfofRNhsqPdvHW7I/14q1pwCO5a0I89XOq2F7I+rZHMBE8bUNFwG+/KOTbE+DUEDqtX2oDID3SGWhnPGTFZdT2oa2MuH/o0JPGaNS7V34xGMND9i4YhMFWAVWYYqIWcP1ouq1KdkCoEW+/gj1MGLQdcdxs75+wSOZiDxsr9AB5zuZkei3vG3DwBvDRm0nocDPA06POg80mdPziAz5M5bHD2MRte8UGxJme5PpKK/jLGXeP3HBUGckn3WTpygROMYDnjA71Dfr2IqTyGF/JWsDgzKy+k3DFbYGJZnIlRl2gxzLSegO+b1b9VyiB+QYRGX1sAoGu3d92ill4YzMHiOKSomqKRaUoK9yT/Kk7XsfjSBQc9u9bjXkIN+Phr4RR2novM/J6aHevC4IWmyvDO0qcTgLDC0qYwJP41DBSNNRyvLYwzfeg/Tjub/VJ6Ceu4eKfenWCKiUwpnQdqORA4Cj1HOqrzeJxgnrrfUNju56BDKiJjEk8+KyfrksU89Yqb5fu6ygJvdWYGKcD5Dkz26VkFvonamCVihW6oIPdVMP81/em24PfBzedd2j/qExW2QKwfLFP3N4COmhFzYHaMUx/eDvXTroZo5B6NZapWo3w+bCLc54Zeas1g/vqPaJwhak6IYnvt8Ksmoz7XZrNwCUO9andSgrV4H7JEmszxRn32+8dVcM//+lbeHjftXPZcJIMFhKsqXqxOzV1p8mBr3ApOKjVHiafrD+E36s14Jr3zYoLeTW4we4b2JDr3lvrs8K99G8fa9Q1yVI6I6y4/6l97pdLTqiIUnBppnbKMnTAYHR0q60MGw1Y9lJ/HzzWQzeTYuiGk0n6sd3/03vbPegzDvpAR/Ptp27b/c+IoOsdde/DZpp7XOt/w4YfggzkfECqknWL/KDtxEe91U2z1Ma+vHse+vBk8teOP6e9nXfN3njlHCNUZP5evoIfVsEaEy8e29OblHpbVYfxBtKS5L0KXGU1Jj0tFLCrpAoYgF3ynbSj1U8UsCtZTZC7qmV9zU1KkQCrkB/ZnLU/ebnnEc+VwyVz3ygsve4XZn2V+zfT26O2TnlExi3DuH1n7ru5KGWNnC4USVQLJXJXyo/fggu7fUaW+fn29tTVi6buHTVDiIBqz0C4gPdFYcmvplpii3W1eGL2CGM81x46w+2zzBKssNv5iHP79FgAHMPK348vZ2gPO+vu8/a+AYWZX88sJJno8HpEa6CEP/ufyVX4WU2IKCzleLxOV9zu1ruJxZXKp1l9ZdE8nXAd3P/Doe6Wl8BdLEfMMD3ROEk/M2HFWI9pNK7Hr6+iHjINln+mJLBQTTEBEdFw+HBofu9LdjFgV1YjM/QGoqTQJtzd+unaGMUDYuqqqRm197OUs1uRX6Nb3rA2VmxDzeJog9nHJ/wwLb62BuDqyUAmUE3XQCVrwPNxS5Ga+IcgwMspMl6tAbVjkjZIEF0sBmaP7wZjAo5BYJPBXWQsEb5zHhi6AOYSid0l8kcskTEb/NDS4ToYITXcefiFcMRLoveh7i5GHbv27el21Qq7+yuNaomC0rgJFpcawkt6nezgRuhchb3D9rFWlh3xnPfNJGXpJMumwqGwKUqlFeI/uDwgKmz5clXOF16tUSO6a0/8FPYcPyAs8OOtE6JVPBTMz2ShK7idrfWATTuO/No6ouJfXxK71fbQ9r70bYAdlzQpD+NCta+zMfEVwcFD8GQ6NqcjSJL01Dmswyw2T1pMImnv60uFeIzC84facApkVKKQmXofl8piNYpAwm+a24KBSKrPswDvcDuHL2pp37+yiDhnITiU6TU0vEUKadRMr6My1AsZn1JyHOJ09bV1FIH0YTm8DgYOWfDGEgJ5E0gC3BUE+c+R+clcQYm7gv77t4vbhaeDyhwW15ZcRZRjS8JaXf24Li71VcQaIHJGqJdlEEDgTDoHkxrzfZPySuQB8gTbINrQz5N702wCysjJ+EAtB3URjGa7ibMIc3VyGgx8pM+T6A1oDbJc78/M9tMTYpa+h4ZMbK+J4m+bbZ+/slbEuMI0RO+81f6n+rLEy5kmD8XPViBNYdRFzaDHoHZXTql+NLzLfhQI2Gil3P1V+JWjBREDrpkI8tJoUWoT4wZ98cMy8lYfYefLv/KvmlFlxaoAgjJPkM/AiqXKjiK+Rn9QBNQ7FVbKVxJl4reZLgHGwj/CztP9i8LCOETWpCtaM8tiZrKnzmT/04/fLq7N/kj6j+caXL0qyQ6nxNPp+PmG86E5PX+n7h9ndQvQ6JfQyV/EtUHyEt9geSlmX+bwHc+L9+P1+HTSLCSknRAxP+QkuVUpAT9efcFl0stZhcbVPZrJfPvmumvOfTBUTotzTsl6mLtxRmIdfTOC4ycXtQ9xBkH63cKDm/Ycqprkrb2MF4pKTJk5A01LgcJ20jaBKFXl7iEmBGnWzUY6GyCP72unEKwrzeyFG0uW+WzNC5RBuBrDkBkid6BxfG5fvrYoIJNTZpBj0vv0ktK4OiNW7K6sUNvHQ03bh3muSH/YDa57NAexpK9eQgRCHlbR1ACLBgNsbL2IfDYRvnhCNil9+ZhmKrf1yTRK4ti4GyMfUDsFynhS9njqCSLiGLAmSW1jAk0W+7pNDa8o9Qn59btWKoIgVG2W6sWOlINmdMkaxHrjORcBKIA7pHmZQt60Ag98N5yYoBh4mdkKMncr+OO3tBZFuDdc/MOtO2kabrA7NvvFDjlwmov7iPz7M8XoPzQJt71Q1ECDmi0B/NG/b9aDJ4Ir7TuXngXnY5xmMAijjeYK3jNk2nvrOXvwL40+IZdfZMw8E5E0cskItkMvUoz+Js2D/d+x7LCK9r/iVpgzOr8E+6+tUbU+pUcErf2l6b0VDMi/NL06GjNffj8msaW0Jr++q7zXFxAAoAr7xpgwkLwfT2uLHy0xh8Be/EgCrsi3ShSvXmUr0YjJB5PBl6bnTEkQfSGJRb5QQr+J4qQvU773r13DhM7VNiG/iHuNZpPeC0YrErtTNmwSmeLdnJiTtszWBVb0YkeMknsk8bkBU/pM38J5D4oWoy51KL2xaPvS9IemC5AJAJ/Cm5m5/9be+oM+vf5/9t61yXEkuxL8KzR9aCNA0JN4A1XJaqvuVj9sWlJblzSzaztjYwgSEQEFg2SCYJAMZf/3tXOuO+BwMLJLUs9+WcnUWZkR7g6Hwx/X7z33nLd67ybtt82pXltGFoSB43R6dyIZCwrDnLTkFFdLKiYj6ycH7YTsxnfYQUgWZHIoDwRxZqmEPLgJiq/Xt1x9CIH1V4/J+YeoBcvmkfJNi2FhH6We5+Opk5vOYafplOYqFC+KWTV6K5xOkQ21ipzjIpX2xdM13HHss8j+v8VI9D7LPVKxSAKkMb7ubL1LnVIbWVtsqleAEACgc9+7sYUy/cDHlbnb8O94ga+ARkGgC9sA5dhoBW12zeuDDoVV+5eTMgg7rs17RI+ggKuOSNw0Xvbz8Vi3wrUye6hvByGYGD/I5ZLQfE28vhR5f1FfCny+d2Sl01137fKrhDmzyXWTExv+ubfSQuwSK6gmErAbSozxjkH2jGS38dlwfy/Xz0TsqxDNow9cAtVxzTuJXeuDCiOjS6UJFHh9OGxAhAJ336XuCOHbevd1u2QRJsrX7iEhiJGfFgpXQ32Oeh/t08RtBZSgmvd7NO79p+qIqzo1vkKVxB/ttZkog2Xp2OACprJYqjw2nt84MmRacmUBMeRCFSt5kIdXda8rl7qTDtiXdAbywb9tr5K0f4s7qyR3Vsmv/vwdiEkeDvvZv1aXEwL4CHBvulklRgypQ/7QnZADfDjVW7C9I4usO1EU0Jnfx9tgrkwmGCZ9LHGOKPKPOklKoxjwzyi010CcTGY0mUWR1gyx8NO9uIqwvyH9AlyROmJamJjaM8O/zKfU889FGlad4T8UwjSkeQvZEz3GTJDxPvIYO6bLNjh+c6oPruXgWSB1mRUaiZX/7HkBevQNJ25MUtC0P2Ckg0vd+azw/AyHt7aq/WEHn6uYjF39qnn2xHSyCIEhxZ7pKwL68Q0nFeRzQAxkT3uyVDFWauyLZGRfRKX/PBByAKEf+pMrh+3VJeN83p8XVggJvv/SdVWBizsM762Cwl0Fv/tOGH8RPj4eaMzsqhuiw0Ik17b103mHrf+E2U0I9it2iKba2bft37WHS/eMO7a5Q1MlArxz+tDY1xe5xetgLfONWnAEuMQ5AINZUY8wz4CmzXxxf5l1kqjJOlOpcXpYwYMb/cPa0uTf+QBkp3w/VaQjbfOUiyvPbPP3g73evhpHcj35+IRAXs+dEIteIdXpmdk0chaUUWD65p4A9EqY6+1SU2N87KLKQw2BXXk+qurYe7bqTR2jxxv91etnHgt8Oiomm36UgGTHuKkg3b0ST615DUnIkE3/7uU0gQcqTfopX5OJOE5GGz7gFgBxD4gNznV7gv/5d3InFeNHGBbrk60RRV4RNftdy/yB5nQ615ByONW2fd6H72Ca1Vu6bAGWYLLtw6F7FmMqmLX1W12RTxe8FpSrqnanf89h0Tt5Y9npPR4Px5tMexMBh+/lzv1XuudOYOpUpd+4+YEBR29PPGkAc9NB2lRF397sr6uPdvs7lpCYf/7x9o0TAnsx5GBxjZX38TBTfPm7VgNJcpT50BNbBop5rwMaC6ZRKNQ59o3Op2Y21Fp5BJADgY95sOhYp7t+Clm3ZDzvMXJR75uFZ172K32O9N0HuVVW+s+HTrV3PEx2RorZAtOVs/lFanzTipT3jd7iGo7UFoOFetaO4kivwEksZuQMhqmVD4cPPk2oovJefCR2xTaHTer/clkZtaYjCFyJGNXaahoT/S6oU0e+rK3rn4hJHhNGMPc4AIRTA6qXt+CmG7x4E8WTjcA92avAtDkuZaL0Wl0vtPY2cv+rwoZs/YTMTurVLTmSs2qzoWOLZ+DjQbYOXKjg/QKeUc3+EQmhdQVP2ezw2DdFbNd+j40D8aO2fkIQ9fJcG3wTtpfZQ/0ETn0S9lez9tAR6rUZnGgm76JPY1tW2zdmwJJcpxTWpwFBIuXxBmubm0eqdT2TlBiW4FENokSST4rMygDTU0+4euCXEhDTTlZEaICfUaynolWVs8mXOeYDCOXPHxFmz8vFXiLd8ZAx6a/rBxJ2gkYrVAE/quebr+aQcHwCMAsHP776Rl0D+e8t2OCC3qesU79GYICllTKhMRwaKfQT6K6/H34qA3f+w9O+Qbj7e9TQm/zln0iyOFD92BqCF+rVwXcLVoWyJIjZVPwJBDMWRRAF9yKV/lJFUfldr7/3SxVn6XcqyUO78p+rrr5XN1SxXRepm5puyNT88dqcNPnJTaxE47re1mtQw4ShEnk77/NK2Tp1+mGSSauiVYwIvBxgoIcoVeRBVSSVLKEoDXQehThWND2flA1jZUCpofKW+OHwT3wWq8O/AZBJa6HaHZbTfS1J/delfrMhv99ItiY4S3Xm/0Iq4dRBhk1a9r/x6OfXv5b/SDesD4aj89vcUX2fm9Om16kdlTRSrCwuWdeXfzw0p9qWtRVyuzX96VrU1uSt1FfglaLfzM+spRnT5kdvodLFo//oz2O1jJT/6HmfolRccH/5n3uIvkGbQ+hCeiSlVvc4Aopp1AAkvHd4fBzsoWdAnqr9lu3U167GHYGBbNEF4aZV3bS4CGin3wSOKrnckgavE/94+Tg8MJ3eXgonPQCBfOmmDXqJtq0RvX0/HF6DHvFkhiqZva2/OS7DSJhotRnZpUqXAF/O39R77/7U0wtvRuXcL8G2ae3fyMSTX2kC7VbdgiX+o08z7X7taS7TxH9TV/zP8/EWQxmS6fJhn+YtFQsXAAPytSVK9GY8jIOqgJ6M0pNPrefrH6Axe7pYR+jm3CE+VwRvmmAjEeIFLL0/88DBqgjjBfq4eFM35m9z7frztsIFK0p9PbWJS/vUep7L7KQioLMS8d3xrTyznrm1agQeN9hRUpr+MOc3/ZXiWa3zbG1I9igL90Tgi2xOuPia7fkHlf7iF+alPoNse6H1//SGtIQ5+PWrncbyA6Kr+tL8H2JI6vOy5LHBS33T5EtprsLYLoRMlHm37E8AfD3Zz6XUiFyozz8zSWlIQVsOx87o8Zp3QTMobO32Ts9AKGs0+vCLeEZ6W2PghaD5XeHC1YNgBA64Mdp5QCulISO91u9tqhloVgBRBMkKq0jXUBfxOpfTNeBzQaOdjV9BI9k1dZmdDQ/Qah5ZqSlmp1hveeRomSS1WvUC6jbRwPiMsFrQSRYoFYx+ZdT+7B0a8ZOAsL5jn0kNJY+X+hbgShwONDGSTv0Mc8u0oNMsQMgZIc1Ci6e9+8jzN2kWEBnD/Bm1s2lvp67auS2VSNiAj2nBB6nLFU0lumtZSUW/wuKuMfEjZmvjAJxrXTahio9Kfy4tPWnu+Mif62fLj+xmaDNg3D5RShwjDwwNeYZJyWAXhj91PTdM6FpCzkjBF9Dklqdc7FkjlCSYNs2mDjDNRuI3mGtFHkiP38XvAzPfbuIRR44IhbK1QE9AlZr52TwiKesziMLu7RS9L61HSm3XSOIypslwQR3Juo6vQf1qt/xAI1JEs6U/1VCoi51CjyL26FyJ4JcJyxGTtr6LnTbVcZKND+NwVFjHN7Gr0dlhcJxnDciRsCajmczyNHkYQr59wA+HliQD9K1un2or/wR3mRZOxv520+htGsQZp+ZYdT2zzkDM1iKFfrvQ6ndwI8WAk0jeI1PpHXQb/XdFoqXSnNFgNNUZO1540zjAw9zBo8qXfA4Qi/l3ylBSQJfJyHw0LSP5+brQHAXE2+VHK0v+Qk8CXLqdLEZcUtLsztdFiT/s1zInJAGY39uEzBNDIRmvRkQb+Eq/ERaD2bHZa1PQuIu0Tvpr3VZMD6pbLoHmrZZp0F0OQzOnTbWrETOElgJqNq1t98HJjG8slh8yfzdN17gfWlJs4M70cXOEM5evJDRP9udFzCe8NxSXqj2SBAtKqiPRTUFVdust2HKORoYETySl8ffulCMdjDFFq85PSsVNHZaoDLjg/uJ7cWIyEVmVi1ItEmwnkxYAPI3zO7OJxvdaxDJDLbNI+ULZH5z+nttH3nw0XXkR+7JWnIb3dfs2zOVM+ajYW4vg1omHdO9BUqQCzm+Yuef2cUm/Wmnl7UgSAePCPUdcZvQY4ri/cKexIGhIT2cUqXy9Y5vGpJ3FWvZqn91G2LAA/xkAqNIlRHqazu+Hy61uzgltWyBX07AaS7S/KA1XWaHH1V4b/8Cis2rXPO37KxJ7asBMBHzgsgQ8b2tgH1pEbWhoc9g/Nvt6q/dIprRiFyWfzfGkZr8F8HFTAT2/OWmI5IBUbOtdUz+O18rDeb9Fau+mahdUoBVmRk0MoYcToBZPVAX6Q7vlD53pU1ev5vNKw34YWd/WwGTZv34eSEmNNgFxvzYUgAEJ1QezKHKqL/SFKEkGE6BI3NrdoYXsfEkCInnMA69F5q0qOp60Zpnzckh4AwgPe6rW7okjQ6VRjndEW0nZVPTx9NE0h0q4nppzxOgpDYOJKQEL5JNgr+97N+h27ZqjDvxzSsIIDpDw7eMTIAsxIwvTNyqyihguRArP9WeBMOGiH2Uf1syIlIQNoLKEgGQQr/2TWpsvbSB+fiKlIA9M8ztzD5NF5rPQAqoRo+12dCdjfa1jlmt+GWudCanEI1WcAdKvjqdaDIxqhuDkrpY8FOIL/zScQ4PcydDWiMtPLg+1ztoykR/EbOzErWq2adoN452XpteFNmMgHLey/05ut6TBpNDBU+05k+jY7Nf6eqwZ+6JVpIII2hpOUWotOIXDSAVJGisCOwpz0dZmflKUKgiLSUPCd+s0lOOhVlH9ARdrzkF/fmz2fsz4SqplH7CD8L15jjkbY1+9n41me0VoBB0glZBvWihDt4XmcY7JNtJv0NLMUEhsWsHv6F2sfRrh0PQ1SsQ0zO0H0odRzgN6Ke7uoXxPDNRu16CuF4t+FQbShnrwAgkPIf4FhIb8uJ00gbSNsU0WRjzcRAXH7Gu4CojZCWZxxNKK/pf65/FIJ+3OiOr1neRkIWq30HU8jbE47mc0B5vpxk7ylGNqLBZkIc167PRfbKNof2hfq51cenFbCohV0HSHpU9nVt9b8RtIFX+uGR1Dw0jEpb3YNq1PR7AmMh+/fA8DlE6QPrMeMAeBAQ7DMaiztmeM09OIrHEbgWLPTkKvvFWYhpB8cO6YRWAU9GjDtluI58lthWFazvLZphKtpAaMNrO2BuJHmRugcTz8oFbOhQ+eNHrGcSf/rFa2T9xi6waHIYp+Mp6aEV1QPy3rqmV0C8TrDm1VEQU3b+m2TOq3q9/XdI4u0mLfegKZq5+okoFJ+iSc/aI978EqrlKSwKcq1yTOoeiGTCvwsFmrJI0FcmQQpDeUpQOdIFLoAtD+XKK3Tv9FWJvBotyc5hf3qtS8jm6rYQYpEtFi9M2nMcqjd89wYkv1zGOvBY+DlgX/0J737uWh6fYQ3ySgU2sGm+XEJnTMoj+dRQEoK9VkG4Y8an97mJ/fFiOIA7g+O02qHSYKVJJefzXAu4bU20jL+5uumB7aeAD6jh2mKYxNjJuHr1/mg01fC7gKHV1i7MZ+YEczURy4IxlM7gJaJBFzfJiNvuier1aZdOuePSCayaAz6wvIXvBlraNlb0s+4RMfYNZPqLzAIAGR7yt/L8uylLPtL4Of26Y6+9Iz4PHhCz0SJprzdmi2M6iVz2WZa4IQnBJj5/S/vGkd6pU5S7U3YS2RxVZHGJ+CjXoYlXg2REOvS5Vr9+aGg/DsP3+a85L+7Pn9wfQ6ql3tjs+Vq4wehYH2LEtR+LtN0M+TKr4Tew9VngaRilfjmpvFev5cnZ6jcP60+9+/baunXx8OLaUolxIqSWUD6n+7O7RraitsAnnQ+ffVfnt4fKRj/+/+V/B34d999//8Heo4AdMfn2pxkge99xou8eD8q+D8Y3D+9bnT2rkfBFpNz78fBWiTGaOr/xWF/f9hFLaGllG9/RPu4NKbza6RoOkoBgTyFP1oPW52VAV11NWEVHyVBvzJzefZOImuWGEbPSHvBW9cf/A0BCeKlWHRO2ENW2PVUueXXXz7I07k752fJ7O3fxiEm8wvtPfo93VlFlJ/Gj7p2VU58efKr0ZKRcK+CE3fvqCmb/v6VWjnvn7FQgVV3tevWscoK72RkJHV1M/VTCoKVzNJelLXW0c2CUjHBbqA9MtJhd8eDiYofwvuKiiBxcW5xoFGIi9dYXfaeXaxHCdbGVmKYJ8+zf5k/EK87hgvEZiL1exXxAgyOm6YEMeXUSPuPKYluoDFzghyc1kuOz9WWbiwxoR+HZptYPladkzodZRo1CrJFzyfVRgnCxCqkHfFDHoSfYc0qwWeOHawEtcVmRflIJOl6rQ7P9mJSchFsjL7DC3K6N3EKVZXAD7qhih1rSVKDVekEROSyINNzXJ6FuI3MKrsNzVc0VQxUc63/+Oh2rqqWf3BGKv069fuc6RKsxE4XJHHum0O23Wi0oK+HE62O4JRr4ftvFvGKorpzZATTCrDWM/Hn2B0X0QGEExAEVmfehMQvsr1bydKRfLtccPa92JFdyc4jHptcICNLkudWTGMVbdsz3uG+SNCP2ESe/7jE2nsInCOhD3ptduTXyOp89sdeV/z+dkYinep6+NauDbNVnJXduzhcFmbiRrG2XdAnY2Js9aqyOPFO815xIOy2Gfr3vIBmi6q8N9941J+JidnJBeWlfKvy1BBN8pZUYY2HaxxywjZYN1C9YHr2fNyTRZiPsZ/15kZYl2lNGC8/olm5v0QA3/Q/RCrPlLAziSlb3/Sa9BB+ypM3J/CoeF8wef7XwTX2WH+mz2gv94hWo7XyVJNah8678/td3xugFNgfBr0hwA3cX0EfFZJdOcEQG3nAOhtIhwF37nnQTGcB6V7HqCxP4Hh8YNX1GJgsaGypcrVAkprPYW/N2nwz8NxYbVH+V7DeiaNRfm0N38UMPfwdlhIbqGfLoPEYL8+ppvDqD2Y6ZCrg/JtrkNVcF3BLOqWETmGYtyHIzXheU4QMzju6t+0h6N+bLM1z+XvWw13mjfbBe7uYlb6NOlVuALRRxjnDDcCH6TCMM7K3n3YLoh0aoNW3S7X90VYojvODiPtt+p6vb0vWnV7f794fqveb5ertZvQvnk97Lra7GidyK+1+63eUXAvDYZLtQF+1a8PdTvebBB/WXcL/gaG8LKlyo6KHI7lh7rq1qoo7kkcRtDJpR7ofuvIWmw7s6fiQUtWcDHGEFhjwDVL2MKY5++1Op3WYuCGdx5wXasQYiTYAfjbxbbz2ea0p//3WuVxLjmVKDsWVzsf1xQKiuUxF0eFT1pYzM/HJbrkbyFP200g16PXxaA5HJ/n/RrFfPzxaY4/0Z/Usox+29b1bNsejjtoawP03+zPNfGE9OQzlRrY6B1To/dDwIu5G8B22AhpLWUumMJt8/hYtzA+OETI7dgc2i3Vug8capoXwtG/GdNa0u33Y7fGS1Gc3LCpR/Lh3yH0O37bp7Y52qagbiLQ/13QD7WSj3HlkOnTHXPWG8Qh0Y7PMxfWHGSJ9ANj/dFdARpAD6zj9hpYRrX3/YSskxUYD4xJXyMTQPoCugkc8HBbx+xEC/ENcyhGkfKvC1k0Vi7RoKUYza8BvE+3AI8K8Cqeu5g37fn1YWd2aBoyekUHw312vG5ftM9HCq+Ule9sr03hTs/Ikln4rboiBSnRSpzqGpwmaP4r67A20N25BBkBzHR8KXEZvHjWR+ol7l78Ui1a9Q5CAJH+ptcXxAELxM4Sp6egE+0PFbHiSN/nYydcWuI/0rVrUO/H8KUiR7q33RtdMFTLe694k2EpgaFacSDemWfu83nI+6Q/X4WrMnjRkgV56A/tj7+ube27brEemLJd8y9wFv1hL6vrD78Z0Qi3a+sEwhnjDNN/QGsyAoIEUZFDO54bzXsdPFZbOEN3XaDjgcFztd8GyEF0k0DaF1798JgUvN+WUgB/OwpJGfp/a8m5iTtkGloPOpXVRAbl3JL9fh2pPOdcUmXkUiI2rwJHqwLcLSpYpuWiVTBhszAwTUDBE4+bMHUdDqd6rSdQFLRTpXjuQtzPWVa3I3YrUs9bSwNvhpFe60MZPQtafptAjl+3C/wkdnGasN+ug6+ztvwM7vtQUMA+jNV1qbvMc318qtuLD4MYci+OM7+l/AKi/dCnV+/BKEgww6yxt3StYyD/geGVBnifyS2t3iOXN+faZYFxk77uRMDFlmprXkzzqv+Evi7k6pxGKk2D6qMvvTmc990a15dFFCtBMCSFMqAP9FOGyaKsM70y055tBI3VNtbQGn5nYkhWcYrt9eJTnme1ClcizoSNc6gi62wtQoHhCDoww0ociK9nUCXdQ/p3yBD8PU2wRBiPW+Tnpql1XPICKnMJhLKJup/naRDWwyVjMpG62uwzURpMqEg3t82uXscQUQnBRWVFobAhNFs6DcXVTcolCsNAbSmbrDAtkV0yGmUBmUxk6bner0cm/kKvPnwKKj3LQIQYkAkFlXY8NFfI0orp+WmONvU/AvFJ4DVhbSOanwR8Pe8TXj4hbgbLPNiNEuwtJ7N2ceXcQMZfFDuCOdnlmG5Hh5HZBkZlgAvKJwW59odL5YerkenUxYeekjIjVZ7tKZkuwLS0fVqcAxEWWTcZhdEKmadqAQ8BlxfW2bC8EBVl1fsLiDoRq4Rb1g3/wz+R6jEazX7xrJLxmhEN7nkCqGDKaUAro3CXEimlxUcOKwV1Fyq2dbtkgaEcbiIAQmdjJTloEpVFqAdwnL3ZPM4xIJ/xRsNh+LT733/SIE5ZEYCy8P9tHlWxJ8btiaO93nXVen48nJacKzr4aTzuPLAnhh8vVCZ5AQ2MLIKqeV3zp4xssDCx/gPavz/WsZBRXPO6njhmXmBGz7GkmYGDDFVEuAM27OuPNurA5dlgJt5rP1blAhUD8y8fH2tU/vD4eKq7tcHCQk3hgqReU4aO/rWU+tS3LA1OGrsc2p3JCTkeTuOkEBlP/NjmcGKVxbpCAFyeoq5L9NkHmZzONqiaV3UL8OfV83Wp20gLud53bY2kz38FCuuw/4eqa5ur/3rY1rv/3tQX/W9OkpUK5P+HbzuZSOyWBkipHiwRKS+QR6n3T31kVP/k4tmThat3FAiynmFJ0+mIiTxVjMaq2X2SQWYKQKsG98TfBYxgHtt6Q9JYuiKOMkW+/5tGaZxgp46ParLIqR1uCFaHJw7upv1aP7D/Zl/UdYk1hG/s6BlUT/rqtfyirjLGcYCiIWitxl+ND+2a4/qL/kGHiNlijVZ8U8cRiIGbqGuOQdcc3XvSW9/Pq38nsv3jgOseBbbr/ds3otpWLQniD02Yp73fMfAf1+Jge8E7yD6Pt3IPySfEjUxJeMXpMCAzw7j4ZsiOD0m6Dn4l1F48+qoovcU4eb70fKRpDtPBVYctSa7v+ebZYNSAOoZd455ltG82L2tVpAyhYqv7om5+qhZmLC7i03Qsjabe1G54LMVhG8fM4fvCeC3/cmXL+IGPZ5Hn1hoFHMOamCESyspVrhEUCLaRsibyxvdfpJtFYcBXsw60jb/mj4BVrDcixD18CgS450zZjwp2Z3z+3MMt1Pu3YaH/r+Dvor8OWBCggoEt/Oq/gAr/BVT4L6DC6Kj7FXRb7xyBQ2qG9fN49vZjc/dc/JOw7DgAhsvTr4Y4ykfp9kPhnws7KFdumOnyBBibgzn4QaXhKL7FNxvEge+GP/+9fi7jU6q36yGAFd/RXdJ6d3dipuYemiOlIqO7kpq+S4FkTrSHptJyYOsPVZa4ItM6K1F/BqghA1OcIk3a6aFE8a2SITyffqLi9K+r02VxEIFfynm6XIBBpS4sQKIQBYiqLVpv/L4chQUUlkvtIKb2zZia+7pYD0pUEvXlU6RFDJ/sTAggdsuRMrLxu1XbtUY44wJPCTydVRKNEKkouVizEz4Q5vbQgOUWmgzWFVGKS76z6SGcSaQpOkkv/UiBvbLvq7xApCLfvc3ggzS7tfkumuAbuXXsalKMumr8yqoM9dg5V2+4lUmc2nmeuJjZXbWCB4OP0i3d+vFFgpCJzhbOJxsc0Akc0AEaC6SdCezg8vQ/amwlPehA7iOaTGq09C5rkg2vCh2dn6w1c9pKZfXef5Pr0vzs6n26TIOrl6ffV6fn+4HVvRVY7SVX4yGyCh62MASD2qqMckRZiyGuupe46j7Yq8v77bqIQitgMI6r7tXterkt9urKuOpevd+u1/+0794wBF/WQpXRbD9ZDFOmheu62S7bwwXsU2NJy8Nh2/tQ6NdyBTetm2/wNvzjNo4d6AFutgtcAYHlNz8Ks1wt2sPlPxdNMG5Dc0Y4Wmx7vkSkcJ+dt4dL4A6BpdGLtif9IZhprUMM8ntZQ/hJrn9yh4Fp9PvRrw8809fo2w/INlArYCMc9cTTsdoDlw9NziT2MW64/EfQTEGPmUDs40nDrag9XGBuSNUU7vZVnkjV66gUNXP1EwpwAESTUnztH/rWEJ0OY1MMXY4+HNFXcWs3W8TIcobHJWCWet6ncKXceyVjXnDyF2gT7uwqwOxzjwEZt8ULvSFAvO8d+eNTvVYF+VWLQnpKgZLEHqYhuKCKjKiQ3J+zLLIrsQVG2Uib0owY0E38CySC5Vkls9Zj/XXev6852VYx0ydL3QNL17YfU11/VcSCOLLqqzAB3XFW9p8ce7I91H8ZR4lBbwbub600uIr1qz/JkYdXB/dg6vPp9trEzWQ92DzdKOh3bOvTCcLtVoGl7WYdUbUMhsR1aWrC4RSpLHaPL2q3rvtSl+kh3B8M18AUczEf++0aAVBA+5LId8Qat83puKs2NbOcccKl5lCLc193oFduB2/gfozJoFYPgu6hKJdyPB88f24+Q6y8z2KvLV0np4Rw8X0ZUXrxFmiNx2WswiRMS/+FwDSxRmAS+i+DYK49S0avwesSeurP9Rss8U7ecDrbxae4V3S92V4xg8A7GDp2JtlaGQtD1xemq+w7jJSh794n+GD35s7i2HX4XBwBHvywDzjyZtCBmOT7OUdJ1zXdeVuvVbRKF2DLFraPJOYgNdsrsMHhZG9/AsYm1aZSGvvN9rrgx7r4qSq9JQZ3svarpl2L9QIiFikPSEC+BDiSX0c/F8Asv9ORWxd21NY1wwRZ6FdNy7xhJlzK6/ljKziBFRy6VnCFVNg1x15QvWYcFni3JeAkHFCB/jjzdiE9mDgMyTS8IOlCK0ywZWTrOsclh8RZlYhIQ98Up0EcW6Ezm5nansSVY/s3u+fDmWSLVk7mSrNPe9AjWSisvsGdM1SBD3ABXellZSguGLQET5XfK8JxqVQL+CNaF1hDGYM54RLIsYTOnKG9jnK7NiL2CaUxt476cHdpTuCvKcQyR50Ee0vF709HBHqjQSOVHwMz4toK4FSudmsOp//mW6/I5heW8IHIhOKKTXeuUBRJ25gW3lI3xp7Ij4LK+sfC/H6oMnLunrr61RDxBmCNXK3iBEIMqyjCjkmJXCrTyooZ1zbC1D0t1c1baMnGbS2dNTEecF+8jg7sT59mfyS0ayCeNkKcJ0y1Z9LOVXsy9Iqs76WtK9BgOlme/aaI5j+rdPaLX8zmc85ksoC16voZfKVfv84xqfkzs9PFyqOd4/3Ngl5kZlvy5XF2Do6bgP900g2a/abZYuvWR6MOfLW4uZbKIe18qo6mXFvd1NUS1zAEQeCa5nMu/lN1RE52Suwvr3sM2/O377558J0jpR+JvnPSFFll4tFFNo+BSV2FhFFnueVXRkfMbjSnZZik6NJd1thD29T7TjAzdLLF4saIVOJz1i5CxW1hEatctjuwUqW+9Q0MIPR00gEOq1Ge/+wTWSDMe5FL1gp30Jcl37wK3jhbA2v5ik9Lft83wVYDPDaw3g5uLsOVlpPABXA1zL7xyfZ/Jrg2j5R/VFcTVltS5ld7uAL+7rYM1c+MtBnX3F8Ptv2c+NlHrvbRLwVJ1ka/mQmP4/f/n7gdP7pAV2t5Gi+w+q83Tg7zr/egNX+9TO94eLaCk+Mif313NMM5p9hvhZQKoLb0P2+cV+Zf43qQEYIplNMjjXL2znzWpM4Uggwilflv3qKIVeyPjPvH5qGtp7SZ57eBK3OYpLvd6Q7DZgTJj/MbFyibw3QYVTcwpn0HySn4zt+wW8QpJIdQ4WKFqw0EdpwITv75PNBtWCfIH/Zd/dQywQpEps22bR4GxtJjc613kFaq5AylkXtiHtLyYKQ3QflTV7g+MEoBGqb9yWQ3XdrqeGw0uSl9cLNDS4qUJyExJTFqtXvrWa305eJtjWySR1oQ8zc3Elq3T7d1sxdSNJDmgbV4VWb+9s3fOqX17iCVnLSANyoA+PK7IS9gGMaH03peiUQti0M2IPbf/DfJepHxh/2XqXSRKN+x+MSi02+B1iZXKLqT/vnw5+aBX1Z8VSjJ5Awd3n3zvMknrqq1bDtZTGJwxgrTUGwu5z0u9cOEUhyKohXpyhdVFYx6Ys0PoM3FI1DtdGwDUJzmCHp/DP8MyMXZYqbCBKwwyGTTOWH6e+LZpO6pHwIVQrLHTiEUDb17fcY0Wsu343F2qR8ETZQl+ls4R3e1qZmMQLDumHAEbGFh8CZEjGJYpqpYtJTdcgyA+vS8BimQQk4RPy8SlsrE5wJm+Db3+TA7ag7qfk3VBQmBEMHbVRr1/F0IR0dhICQG3MWudnVIPA/KqAz9hjlsvra6WNz0YRhYHCjaoga6CdsXLuox/fzs3Tiob8WVhWAMcnSrKPOgmhFwL/R8vjxIbXPRhLbQMyAsr3aCqJE/5gokJnTLCNkceOcEiIhmhnpa9SgRJCBEiuf4tj5wf6CVAJGbaLuoTJ5JJpyFbjeLdLtDixwWvZLjVMl0QHibokk03n3cBBctbiGMc69i3LmSSHrr2ft93yAIEs3bkAiPb0MNnJwVSPgb8qVlMtwslvVQLUm+rtJw9EPciHYHc6zJh9gE1ufIRDSAQvMm0g+ljqzAREpSTz6P5l4rw76Lpe4ikZClmGj88qNrgvV6K3QeWMnm1fP1oXiRRpyczuqFm4uhaNioJ4/8DKbNT7hLapJPlF5SWNPNDzocq03T3dYOCSH0iD4Eq+g6U8BKVgSRispRTb1ma1523B0uh6xQoV1zYeLTGoXVNj4E7wEdTCd0y74xc0boh1jQD2NA07+AeXlCjvEvb5qS+W9hr06sVRsaF/0cq/QvtDI/sjG/YUQ6xqcmsDCwDWZyBuc/tfVbczifBtjHFA8iUJC7II8746kNtmrKGy8XlasZnh7AoKk5LDJ42Qd7znJ1vXF84z53D+l6OoVPnyxfFpqd/Iu6vV/tlL1xYAmYHuJ5vkgSQd+LPYYtcnvhctL/x0npeYZMkk+3dxn2Q0VpBzfmL1odPw8fsP3peOjkbb7c4eP/EnwZZ4qKRFof35nmJtq9s5cuCrOYeT4nyPaftTIOnm6Z6i96NL84Yb+PxvMLx/PFfzHj+eLZ9rbJ2v+Tprk6PEIbZGDHMwLeavb3sHVwEMCL0jYou6+JRPh+Vu2r3a1rNrqx0+ERbtvDY7Org9n+IEpKNKRPavbj9k32AWiCnepjRYOceknioxGGSytxXyRHZDCCnnx1ZxI9u8BmMh+N1uP6i8+i4/jhR4P16DD/236n9nB47RVbNrD2LX5Pjgu9F1V7w1idyEE2kB1DKYqcZBAwQfrhe90eZof9zIdGlM+7RH+NgBDiE3YFjK65KQgeqN7t9AR4hJH8/QQ+jRJLhMaI6vVlywjVMlGJb8jOExy3rj25nUD6aGKTsIiimvVup65e0P/95jk2ac0NhN0IBIr9yfC56f8A0kUPpxuzxok/AphExDS2muw7pk3cu1yRBUE8xaIVWFVIJLzxJsELaTKikV0XxvofOCDrcTL0MMnOfwUPFA94oMjFA52fcDhM8UClpMDn6k7e+/nJTlR/d7aYd//decIf9rvabHQPQxo6iNBXqcQWwlzD6haRiv0HT4uBOU/FtXQ+XjkPDvtJ9bSeGwBRpKLvIho8D+OPFlHXHCwXYQrP8lMPIoUcgJVhn4y3mutttsZbVnsexzoFV8gzg9n7bD1rzDV9q/n4gtmFPxYnmoivqn6rxEi+Hr/9SncRAMchDP8BBKBad8y7fRgvFvCcr80HjDE3cW3OcmdBMPNXaJHxJH+oEfpM4UtKp8bxfHqeFM5yKV3mE9jOaUTvHqlViKBQUN1DRplP3wUPDnbgWNsMf6N8j0EIfSBQuFNgi5sbhwXLMqfjl5Tri34MdHmUBM7p1LEACZuZ44VeUP5MXh//5B8uHgxx3jM8s0nZjxFGvySJpbewm0a2WhRCC5w0gtIyVMz1/6auoZ2QvZoQMci/3+q9pJmI6Otrs29ez6+zbd02b5WmmK1up74lMVDf6lmNmryz1jNK3hyr8wnHRneBouCpA3ug4wjSjok1ZAoyidlzHEl2Xoz2yJAE55OP3eflq1VQId2rB9+Zxhd6hs3J8mHfOmJMH4C4sWuWiT9J3g+j1HObW8rXNKo1eSHj7E0nkw3kwjwI8DV7Z0zA+TNBdJ2ffgLZ6qtLI3N/nb+tr0uzVz64TEcFmJMN0CxVhcYgL0hM/SY4hwf+JVzp0ybHPwvEdCPlP/RHjFRBkVJF/huycYcdD+B79xKY5MHbvVcj2lC/2puA1Y7n1+P4pUSLwMXYJWFInsg0cFyAh3P3CPfxuA8JtQnfJuxP5JOAjuQZ0aeFpmFG2HZJHIn83FvoVinMHC5JTcNf3e681u/HGDzniwUDGcFHb3z3MxpLZb8fC1kiCglXizsObfPwcNhLXD5U/tsSjCl+t0iVj2cvYpX47hzpZ9s1wD656D/RW8BeSk0iOKQjvjzFtSlAhLXZnF/PiKjODseuAXE1g4w88Uih2rPYHvbG9OM11HiKN+cW9BVKN/jPhvqC7MOvMJ81YQYs9cO5o0MarT/Uz40OeTK0j5TZPdhF2qdGHNm8tJ+fftvsXuew9DtDWt4F1j9f621zfh1+Epke/8t/D1xFA63ENSD9+898q1t3ClT7l0BzNAP+828TcDNhzdqYIWEPm1nECkKD+5eFpXRtHIPtocKhrCeNxURqgBFQzFxLOeBwYyrMS7uczsJmDGgUavuTRwhqLUMwHzuFLq59cBpCHRalNEmt1A8aqtrNeq6l6LG2Plm4M+jKtJvPa7X6+rVqNz8g2jwKHltopard+PNILat24+IP0YftWq1KmM5hYV6TiQrtBmi20u6XfDztyjCcGB2CM4H85f0S6EZdX3s3cXilOQipwgRPWtIE1SMSFv70u/SgMPN4dRXPdxxKPeeB1YtVdIxUBwYM3yJXBZ8dqiK8C/9mKq0cAuwliyyBFeycaMDj4QA7C+6tE1iJRdNu1h6gd9fstVbD6dwSZICFOxinmrd6d2OZ8/50Ph4PLaxaquNA+/KkZn/S7z9jCyCaPvEM53V5zElzPq4T5fOrh3e++g4012vBc5HLZWwvZBTERK1JEOAKhE8S+b3ZA9J6H0MtqLIz6AjY/CTuhpI4QFIzxUIISYRqiX7wBsIZZ/5ndtvmlcKeV+EywvfwN+ej8EWj9qXueqo1eIM5lRzYHz72tmZ4um1eh/Wz/QwE5dev2x9UmJb3Vs9rdXq5w5aLsfHFjwPRMD1a/qXu7oS54MsmJio3PbeHzyw5T7P4xCWacWI+6+0nGzPERSjc3ILcaTck5sbkDN4AFwtpzjIdeYSrPBx2azqMWNvwSIPNLOB+1nmT4KxVHtEDCKkXoU9KyuvFqJTlfheMshpYnQLJdv1MFaLDLn6Bd1Ijsql3F4gNwm1g0Ob89dMgIMaqF60f5s+1KvskDkgVku1Cc+Dttg465jTVABbVplWUB6jr2hIYCPngERi1V4lrRDzUu91tzairNqpDtZwL/PtNUNv8m7OoHg5bhGw5QfEUH1PuHpRnU695h4/lu1Kw5LzfMiZj5pMDScYuRyWQNFXLMFH+fUCrpuwXnydqeUMKSv9w0RDnSy5wHE7G9LHaQBdFGmNSJb/cA90q4hMS0iQtE+9G8anthbfUOsnS3lLlIP8OXXYkEblwipaU584dqxo8mXkSsAsPdD3Y62KIBOvGWI7bU6q7+s6xlhmPy3vugbTJna+b82mNj0l3Eyg4zGCzNrbICRZBcD/yXH6oJEuddiEOozuGEuTB8PyytN2Ov6r32x4LjVNDRCesY2dzbt/w83OLSNj3mvvM9jme95vDK3tcb+VkMhxq8DHuAXfYb0mL12x2NBYRoznQvQslzvEBtKv3/WAUkW/mBCLEh52VrqNNxAVAiCdf70ZJrBf5bQktLdnqz/ttsNTZngIxDZNhOo+Cuv8KD6UVSDSSkUlswohxGTCeHOdewHBtWuhdyOZ6aEhb4bnNIf04JlO+bm2VZ4GOTKK5hExs4+ZEcnT7ZDeU8NxQZdIHN6OQP0HLCPQy1jyZqdt6f6r7iRbRu2FWJcK0x9Ezq4fToX3QseYUin65KASxGV1SjHeGFqW8SR1ruukPB8QgLIe8lzXXszPMPL9w0QNw8zuzOIzl7JNV5fmxC2XfVreJKiGFG4oskMHlAJmJom0Dl/ODcEH9ZHkUYp7m/BEbXhb5E91yfjT0Y9d0izW+vs/RFqwiUPlhbkYc+G/T7CrX+zEmsLvROm1hQHzzhj6pQZhvLh0eVaK+kv7cq1QYki71g6fL9q1MHsQdiQl6KM9eW7vsgkk01nQZHqYrwpMtAj4LwR3bdZNSD5vLMVhDhB1qK2SMIabd3YvLNDDDD4S7nGUpTcfxmUCvpbP5xSFBxPoDen4axVOil82LqSadvMi3DVfOyZDFFPh03mQYCRzF/kY7rYCIK/J+vD2tUA97zdrbWVlDO4SWoCw8/dHRMUyhlGZP39D9x5rjwR+GFBZitOiB+XenF+taJ0oeUY1oBcshBKdk39qYbTGenZ9+LTv9XKAxh10wuqnzKj6+ncPhaIUvR+mLcIKstcO9C6a3ufP6qCzXzfQWLhn1sNl7V8tR0dkyKbuvWiRH9S6Ys7hgbFPUXHRNj5ZQhBw1NXgZNHyA7qybuc3a1C+aMwXHFbokXR3tu7um66WlA9lfDV5p1Apv52PdZFImnXc7IKa13wXOFu1hQYXgSwCYbaj0YMjN26pu9LA+rP5x7W8+cfXhE/9qhz+ubVkMWnJ8gTrq5n0SKUL5uhNAettbimfc4oAXDyNPeyEH4+i/1fVxVuGDdLt69lq/HtqbMW3kBg7VUgkqjSRoxXfWt9OHnU0ygS36xoVsnHH1vmtay27qyDM/9t737RsH/HkaR6GmMB2n/RycsI0mYTC05X3gL0EMYwz8KyGN7T6zw5WImc5pKsN4YfrkYMdCZMdCRcn2wJCRlhOXL3ddsvY70/QDmnbJIAQqic8YebkZSp68EHhJmnOiOE18S2ZOUMW7c7O1KmnJI1WkQQy6mIV8z+sNRPOOC4CEznq+SLF3HolskzKWMQ8INzOiPRze6rW4+FNwE530U1qw3wgKDy083ePa7Q8hNLJUYWjzD3KfQFKHgdtklI3AeRFYuMc8llMkCt0VcLjoB3CEwUmeLXnt6q1ikgrp/t58pGxgGHyV8C7HPnr36PSR6Tv1pelThWT1qQqd0EUE7cK4DM4e4mXOBbZDfZcoNwtkrS77HdYzxuQZV8wIjBDJiMxgc9iZ0xUqG2AVR6aIPMDXUQdw92SFf7zDqU1FQHkE0AkYOA+XDI6bnhaePVn5QOgBwvKTye+zmUWoIvkbj38tHgZ2CI7qqD4Roherh8hLzrNRD/sHdXQE6DcRfxDjepMGWZBPY0P+MBfw3XENScuJoWANYIQBLAJaRlL37OPqLH/X5DNRIuZDQVuN709D1W23Z0DY+bLvL3ZN5xgYT81uJyJaOpXgb0FwAke+wDGCKyLP8/ObYa/TUIuxUt5H+WUjI6Cu9C4jO0yqoiBTnvF1RfCWjRmC+qpU7rbrhqkKUGpxqiu9M6WaHI93loDilI7bbVuTNdBuJy5VEKXsRAPPma/KcKk7VPpdsHIx+qc1bJMl0h5NsqwgHxkNjpY3Nwfzdlr3ULJ5rvyTJELBGUaodwE1Ps9JRGGe31ANSQMnBunBvd/gBuyppzt5KXovgcxMxgmWC385hCnxBy+zaJx/jLbMLbYoA9kG+wWA5au86DHl0IgOedeNEk9f2UBpUle4ckQxBXYHc18DwdHswmwtxD0BWC59K+h1G8z+lFrPN//mZjXst4fLybqy4ASNVpk8kUKksS8fl56kEJeSwePTg8KJvExwU08SZIuyWY0sz9OhIxRaKe9Qrrweuvq0FjSczhnUSnoUCwwiHini9S1Kd5c8tEPlXmowQwgZJ1gXpLQdATmY9DwBwRi25TIWh7bPrnD8pGFvyNrTMvLh6AWax/ntB/hADCR8uJdsgp5aXIxJ3j9YOXBIh1SeBQMN9WAS/+IXt8+gDupTEbUr/SJMjrAmliRIh28gsZh5OUu0jNDa7hLrijU9dMchrtsEumbAG6R2I2OKxmlwGx+kdAtFwbAj/OVOdhZ4M+JYD6CeAc5O7Bt0PGiLstAlRgxXRT9AE4Tb5lDtvo1xC4lxS4Bxi2MX5Ibq92FuyR1420Nrw9veHHjbm//mjUv/VPeA54cWsdEB4hbmkcRZjJCohm1IOR/umnFbvz7szq97V+ErGLc+NoTe6rUBb+ShaRnmp2vyHMaeK9grcZq6smCEVI1T0jJ5B2kaoQbwdCAiKj9wN26kFgkIL1e/VFkafaeSIgb9QFjqOrj6l4bTCfATvIa30Jz+4MCLEkQn+l9NY6DYAUxZKohF8O+YdqJYa4eFkYiHZf2vYtG9iTPl3yg8Jr8Zzcd8RbfezbEmmPIt31t/iwAjE2BwvQVDgXMl9MXyI0LBOCBjHCEggZoRj/z4ZD4j8kr7xx/bw74LZsAbku5r9kxcSqAbANRQcBiPZ4MxZDunBgpinQn/bqrz0zNRf/UAOnxo/x66ZvO/PrnuWUBTLmFtDa3yYGLeVvt1gggd/NlTwbHd4XAkE4e+cgKQCRJN1PPuCtikxULj47IiEi4Y3W9nghxtdYyoDE21FGQ0cV+LFLkuaQH5+cnCU8BhtorMogoxJ6Y1KhG2DvA68uulNDJ2HxupBGjY6t4AHRzGufMONtasAr1s0FN+p9J+UC172QTHpt00kIZ19Ib0J27GX/eeKRv81U8ufV2TNF+TYUXBhIFiIKe/NzH0GIcK5D6J4WobRsLZuZquqXZaIiXREgaBVu8NR/IOvZhRt9TVlioiz8Y4pxhZ3lubEaDq6hEhAAoYJbxVHownsfm+YMcFUiPT3SbwY3jU6Jx8Bme51gXG05zL+WkAPrpXYIAt1ihhuEBKQsYxfQqG9YTAHQ9g5giL4kSckN6FUbhAa+P9Xmi75y2jW2ALCTP618XF4KM5oxIj/xBiEbgn+CiVJneEaZxtsj/ZbnC5mb0zT6b0yEmALnreQjrmxFhdbCAMbdGndzn0YYSXMpxDBtnh4kvOKASJGHqRo7nDxYlvmUe227NVt88qin/xC+NO7CcI5SIf64t495l9AlmnE3ZdgGqNR+9w7p4O1GSvTgKrvTw3u9pqhpv1DuA4bvq9y88S0nwVZ1/1cHgzbrsBvozpobOR1YXJBSSGXFHy4d2iGcYMiMMFa/iqXGX9b67re9+HYeL+Yy9I4iWDFYtAUJhZNCH3vk0YBXza9OvkMWMR8ltPBzPCQmQ59ORLQPeIbC4S3DjW57BJxpRztNjhB2vPYBzMhENiScBZMPmyYK96HmiZLQuU2+pD+1t8ovkQ8my6m2uJta+akEP/PiDkYuVQiD4fujXK+vjj++nbMHK7wr1ltSo8lloMRNNxQdLt3POfD12P6dXhVIwpcqizkr/m/0IVJSPj4ydkbWlAmIDBDo+cnRrv3R2OavZrEM/V7bI9gFdk/yT+QwTwZ5VuZwBw7m6z6rSpBUS2PQBxNnuBl1vAY7ummx1359d69tacmoddb4pgWP+EX0iA5/RycwI8Py+6Y/Y3+KWJwOxzSWK4Qx8cAshzVzvT3bu7IcJZwdL9zBqbJOdXEL2NJjUSx8u0cC1ioTVCGFYsUznuuJzYCKPPfT8Bo3w4aQkD7wcVJdnXr7fPYJ35+pVxjc+8Nv6gkij3DJvy6eXmZOXvuzW+Pq7ksSDT6utxvhSWUpccyUgtDCQ+S+jF6U7ADy1YrhI7522J1t3omZwX/HWIBPEReFHAW7vDWbvLT53xOQG/ToYarHoHsBVhUR0NN/ThvCXMKpC/2ggrHeB7fDSt+6EqoXtTRlhA2mnAN8BmxieOH1RvtzcdQDs/PspzQDmNf7yPSr4BCAkWXuEIQus499HAKFXvYJBq1FmVWtTrnHQoCicdSoSmjvUTxDx0fSg++Wha3XqoWxjfxbqRBIwNFFgGfQNpQjIhdb0tpKH3cSCkOR21A401tNcwU0GYqdiDmxmwwXan2ifStLmsX3rzW8Mrqz8az1sOpWRayXOFmFL6Igy7bPaJgER0wzHamIVoBES4phYRPrDZbgWBlxT+8Ak9QnzODixuqx1ibNAP1aqYMDVAWwBgDvb/RuAZG22H/uOgwt2VQ2D1/yZJCXyB1kk1wlnN1iEcHPnSAf5JxgvrTSIXfNKOYZ8hgAtJoU/QexSuji2UrfJ7hYn2e6i3VBleqCLx8ajRjKi5l5hb42S/pL4byziSn7vm0fxi/CHlLqt/dZteGXVjS/nvxblsIb18Lk0sEZLVf4Ub3HN5FNfU2SJBI+AjmV8t+afL13dsD0/kagS+PoxSf87P+i5TCDjwuUx5PafSYjTrJrhy8aiZnsErLH8X4TXneHhFnpnx0RqRucLzC1X08afbUhrwbPFKfT962ju40SKmLkdg3qpHBq+gtJCscus3LkKYNui6edr7+HwTw8Ugl3R9pgp4TBtC8Ulr5u7m2oVZ0PWdimIwbhcTUvS23tWI5I7fjcZRmgZ6bvStwOwp4v7Hbmz+tV7rvpBkXbc9fcfHut8d5jeZU34KWN54usBocbxpAcg64TvVHQKkL4vdby1f8R8A4javn8TiDsDtHke6/lcW/VXP3EozlYPtJBUeHLlIh3c88PC+OhZ6iD4mkfUtEsYY4okjB6BPYn0HDvjU9vHqYq8HN6qagQecwzK8uSG8RGnfDENIzpkssEwf706YhmiApOh34KjsN+Aw0fvvuE8bysEA/6U/KzdB3MNDD7e+MDPAqdyQzjjj1ry+Ahqga5tVn2jQra9ASp3oh483q8NmswOPq0bLhZR8zHz5FPhOudCQOltys8NdSiWZvOY7DzHZkIQmH0/CkVnKKXNxuUd7tJk0tVRpFkpgB+53eA30EX4ZxZxwebUDPgyhr5LYBLKiFfg3kOAeIe5CKSF237cBf2ilj4kjaMVpFq1SLQSI/i2A2JfO6f94GkuWZOOPMGqtABcStgtegEz9equT5DF3iLwssGgnjKxv1leUORBhWOJIjV/AxAxQfjSZ0xww2PEpavePAZQI3ANx7PnDzOOnFxpVmUz3KscIf0ekNik9X7rLjEVOcrEmRl/rtbmCe5F+zpdbgLYCdnqUeyyliJrVsxGOI1GZ4DR0jszHzn1rQnQnRwkQO5lzkNzZTpu2XvNIWXAT9h8ngt/Pdd25S5PYyJKzFZtOGuqV7e4Im5eTtl3SpF8rid4SbsOWcBXEO03KO+RlaGJkLiHYWfauCypKJLmhc8IUHn/G/ng8HQ+dXuw81Dkgi+dD5zIEYlSatjYEW3m24DhIMB4vw3fzyJCm2x3zVVhgHjNoEBPNXPL5EexHl0zK3PNjl7awBdPfVjswGBAt9U3jiavS2D9xbqxiIfNJXR5qODrxhr60uJAXxa0LveZeNgL6wCXxWu12kjCwO4MEiTwKLajsnqojstfq6mV2Ps52BMXB0bY7PDgJ6Je22b/s6tNaQS+6HGeQxXEaqCLQe40E85vdiyNEUO2f6vUzlbhULBlLplVPwpp3vsUzGbT5+UTIRO9xcheRd4ZmNd75Docth+dZOLMRaUvIrbZ5Ga11Lp7fn+G4ED+U9LXvHfG7jzZU29Qw20uZBSomoVycelLUcLkV7rE3roldjxkFTPTQo4MhRt4KFtrTRzVjUtehOjZ/+86l8sTz8eb3ayLWkcCiAxbADLq4vyFvxEH98EXpPUPiVBh7vrnZ5Hwa92BrZQpdOba8aWtmpMEk58vmRbOP31fqyCr1+e3H+y0yBKUhH7aT87vhi2DPX5Wh9HPomAF3J/fb1qOLgQVd4Qoie9ZpI4fA3AhFsydiucEnhkk9tQ4Fvmoi3zliGnNtS0MO2tP2vWXyjTsTYX5Q+sXpjA3PtKKoOLGkhYB2oBvGemh/X1ctGEUZ1Br7BX+WP/AKOHdAr6DtvZEMwAnaasBGwRww8ja9Nq326ADGD88IGxk7W56b48n6pR+pPFqgBqBRyDAcu6qablS6gF3LNlT75EOueVScOSND6TAH8yPaUO9Xyjq6l1nQV1koKJ1P4BO7WRhxuVxNsFAgIOyqOzVjlQShWuimfZXnnud4N0Q0AXz5uDGX/lwX1ndoZEpK8/oHqwx6h90Jh0qSuUwg1QaQ5vVtyWbHNsoDEbDjVElYqqskMBWdA1fAMWvGzvBNYFLDquCIw3lT5j77gr9nkV+dnnn5v5PAyV1MN+hH2cfZcaYrVB2HC3UiAIyTUsfJVmpKOEueWWjDV517ESRRS80CwActdSuhi7kTuh/pEJr0E4RyggNpGBnC1buybhFsqw76qvvRcv2slKcuQfcr60ehciF4SDUYV3HcP02nCXeMz+NH8nUA51p6C3au/9WvIFkDc764QyDEq5eOSuXKvy4ips0LY7qhlbpCyMLvJnoVYIxcE3aMdJoRF1GSBLFale41mBEe9lw6OV51hGwhQ+25gSG3KhdiDsRxbzMXwjAA/A8f79kxIMvRhzgxtL3suzpyBkPrql5AyC4t3D6+NPvtrtY0OWhsitcwE1NzFYzF3LjfgulNb+y8ciWlPk51s/w2lFZGCFDjh1O9nG4WBg8Nye1H+jWGOB4kXZwQSTyB5knYc/GGABwK62omXGqyeG+0kGW5evo2U3LJ3u6YopJ1JPZcVuo+Xr3Frjn6qhCWpfGiJobWlw73KOVqN5gEjBMuLHODpzByPdCogJPzVHMJjVrQJzc2q4JAUfOcO2OK4zvLdIfHiZti1RPId6h2wSbgljhJNeQ61DRTWGMAsMc0vbj0DSDaUUvsq1yJb1AlnA8/YgnihsFmeyoEGLfGZMMbRfxYudEi5MUMMYvIZwb76C2HxAPdjmVxUYgDX/RJxnQ8eyw7YhOwcjBkwuOGbuEIrbn2fwDqPeASXbD3EIT+Btw7uDmS7+1fwYHDQcPDGfcFFk1UGGQ4UPW/JPIZLAmwc0JKj4cnp3ahoiDMAQY/HDp1vcD0MOjcgIn9E4JyccMx77/3N+Z3fIESHh1cqbDke0K9HuRsMqJjs/yjYfnzh7IHGBddVvrsqcCmHw9PA+6oR/yGSIamGOGqjOhWwgbBwhAiYr/Y8bFRAROLCOOqac0QQJ14FScEKCcCMS4Sl4ehndYDtHKVEdicZLpeNOlogWIZfA0CC49pd/Be9Vi18KhYTqnN2sTKN8ERwII76F4r0c4uPsCIb94HuGBgnD+DsRz1tOWN59wp2sN55yoJiUa61Ab+Da9BFk+QvWH8MbL38vBzuCuJ600nWrYP90G9dzC9l4c/1dXLz9XXffhVbXMYj/2I23ptmDFVWLJ7kfqliuPv4HmcouAMGyUi3SNcdUEWiKv3nVqNxxZ33IVQC3AzobaRSOMZIlFDMAUWoOtUSvTh18Kd/RGPGbJM7zNX6XaZ7hapMJkqwZExRxiI8si/MszfW2HQsM1jz3MptmaGEWc/D6F1Y6qR4eUu1x2YVuTt8VQa0VK9gEmHLKTuznv/SMVE97X/Fps9QYV6ZrhyW1R4HF1I0kKis24wYV8dxwXp046iclL0WN3IvymnPGQgGXjH3xZQIkFTwfQi/wyampHoPIgRw2lXJE0yJB4axHLRHYDu8bB5qbu1Xjz4HEm2NHy2wo/o+TiC6B8F4BpOw85llDnBvWe3kiZLlUj5HOiFRYYzRLCVUINy9tj6SlphyFkWfLz0i/lKbHsQWs9VKgZ/PJlXzF6VQQ1MiwGGy0pnG6+hc/ez189/bE5tqDQkQlDgPJI3yPRIOGPQUTyrH0Spy+EviyUZbdGJJQBnYtG7k5R6bis4lla9PjLkOgU/Kg8Ywy1BILruF9U1mAANHhqZoKFasnAgf9pZ7ANb4ypfoBM+q91hHQRpWbNfHsFTiNw8wskMgdljcwWn7kFIxg677UkJQVlFYY3Z+2Ff63Zwu6l2uxsRMGQXBMKNujYkbpy1oAM7mexo4eoxRR4PzW7Ap10e/lhXj+KEwmUqGM+H27+bicCkwt1FlP2sPfgb+9Cxarbf+Fw9yEF/MRQP+McdsoNrc1oPx8h9lgOqtHGZ3P/964E7mHY/dJOYnASbTHACMQxeUIqJ86bF2k9SJnrq8PPI5BSjGnnwxn4+Bbcl3sGb+v5YTvv7ChVEhUmkJBoLHoMJCcPjjunG911/1HXRQK84EhYS4RlhtTFNQzLbnk/ahoe6vC6ONtQFvrx07Cjc1ZXGtIXQtpLSaEJd4VaMskkQB1LH/lwerSFRUZH7cz5CA1rC2J+zkZsBuMT+HI+6Q1v2LgMmsKYMQR3Xcbx/WZ+ap/3cCa11kAQjK1IvZzxEC6U7PZ8SwFPSo2kHelfYu7d8qo6LzlUw1cgGuQIu9T2C3LzeNKI75l8lyRpDGzghJzUIexCa2VVqPqdQqMrcFquGt2nzblMhTrT7aYgCTCJ4KOQjtfMee5nhADu3Ozl9SRFQ7V8IG2yrJ32ld4jWBsIZqVlmzDxg+cR1GD+c230z0BKhv3gxoI+TJLaJvX7UuOHmDaQVJ0CDQV1Ztx0UFUDI9XrePM86XAjqNpi9Ht5kExeOl8N+HLIjp56AIt+HMzxcKW0fMtpINkVRNXxxZecQHtlb/N5haJjgSI2DHyEZS2NRkauR+Njx7hBr6j72ubJoeamKMPX8iU78iAgIT1uqJFkS2oEnFv0TiZyNJ/A8+Frh5Ls7Zx6bXfMEJmwykZs5FxW+rGARr8VSEaS8LFuXFhORcdM/3R6Ar4nnxy5x3eXQjmFFSDZO48DUgy1eMBC1v4cztNgLZIF6d8S6KnAFggEgLqWlBfXa9Zjzyssx1WJe8uCRR/Kwrw0xRZmCqTVBekEBLpvOuBERNswZ6Bxktlmb03UoU6Zk7fKCDeafiXKGaBSJuqvYYc6Bx0PM8N02YFsBJZ7AQS4vE/bTcwyoARRHKLUwBHBiZAtkveg5QERMSPflCAdEiMyaT6KwqSmPa1bebz1haeKQrKzjx1ly71vBrFm7Chm5/ZGj2LxMFI4CrDIIdfX4W3xFfgi8COOgw/Qs9fT0dBA8L8fdMA0s1vxgDMrKNH6nIFY/FZLQTIUoQfASU9nzMUknLckAWQLLYcDV8O4F4kJdQWY5zYbGMz3P7IEWBE2zewlMy4FgYbNcR+8BzodJ4GMU7aq+oZzDhuvsJhtYWtYeTOg2pLei0cCCzVokrWBfarIQpKgKOKcnAEi1TytEAr60rh0usdZCG+LwtpKcaT7gG+ojcLSj47myiZOEuzmZNI3Zv55PnS0V8wTuX1GWRDvK8WfFyFkJqVeX9BQe8u4KWf7yTeLSSNDBQHEMSnKswtCLo9HWx896419l9g++NJlOpCkj8yELYbp4/tPACLqxllNM/JuZ7JFu0fPlxGUtEbYDJQpbcp+mD0ytMgdwAacp/fW6NSsGYlZMTB0E8zQrKBe5WzJhU9ZpDDMlwb6a9nQouEbH0dL4XVRZZMOhU9gMDvLeGoUDZMywg8Q9kkGMbGtanET7oTrhXiI87whEngLZD2enY7PTvFSGiYq31GojgdLROf+vh2a/JrMyl5Fl8YeE6sHBO7xWCnjSYAX2r4BWdLF3PxIaOazTJNdXWKGfTMN+e3UQgO8SMxmelGQeiYPgFbU5bfr7kpZ9MyDVFehpwiInSlWbxZ4htyky+x08MIlE3h0fBO+Rm0BG3B8e4qODbtyia7rn+huBCyfqYDyi45jDfy7GYTy0/w6+moF0xlDS+ZlBHSS5Co7q5idq0fk8wh0errf6NCGswR0tlFQhMJW8G0c7hRc9N7jLjISPLsmXZv8yBtuHlF/Jv2Hc4JqUeqCxjj6IX0i2noT0+vgFowApILOZgRFmic83xEEpxDmT8EVcMMwAv3k0HO1RLEQ77/4YHCJ+ifVmRFaSllHPVqJdGJx11+Dmhg5GPCUpMgzzPB0zldw+g6D1fnvgnS6WNzes0MfjQGqbxIGboQ3aK2EDShOXDShi0n2+dEJfEpwcJhWoqXLB1YaG/gh8NvkkZrWjLM24ZpjxSgShgy6QtmlaS9DMWTkPAH4IuQ14S6R02/+F+ygfIn8aEyjL9Se+A+M3VO3IWigTl3KFiOkitBIJ++mRI/8zo1Bu6YnU0IMEuMNIZw5E6YI3UsZmGtcpI0lIvMszHWVMxFKA8TedJACAM2fC3qP98UQsQlL55mnIbBCnDHqFbg76EGTraXxWRaBJersg0zG24Tq7WdiiuhCjKZjtEJHFh4YSMI/asI6zsXeIn8seASt2BZztWENIQlXfIKFp/4rM2ioZYlXJhIOmvS+0lt2LVrVPv6p7RcaPo1VAzj5XLXi0D+d2U8+2TavPaqP2VzUtr+WUeqjrreSiqtkf9jOo982glluf+ozeQ7tt9lUHCm3ySc7emvoC5QeduHIKjD34fGib98O+q3az16ZtDwD7qdEbtHX93qu1mVPLZKvSZIHnvxd+80QlijMqi/xuOfzGdc23T3/Qemojyc6+ddlZkFw43lpWRcQE6XR5T/unffrpueoFOduqd+7yRZxH6C+EvQTiG6I2rkuCiSa/0/wfD09uTLHnCcI+Bt41eJe0FB3OzCzRp2apPCuCVsALdF0MlG933uVYtS/u40YCvr0MX8rL33UqwyIkPoX6pQDRxKhJv7u6rv0E15A8inzWEgSdvEGqBmGpe1+xq9u3ajcsilQg0IYsZvxGu4P5OM3WvJGWP2t7/vgZZIQ55SEGShXKWUtxYFio+9np0DKfvaKsGZcFAIbK+R4r3NOL1BdiBRUW6aLZ+ioLC+F6jwfZwmY7wEW9O2+JTeOfHn+7s3SlTJBgeA+b5sZ8PP3KzfYuqK9bsvRwTDfbH0iRkgaJSgPHpvO+fp18ebbj0KLAQd4tU2oyF6XfbOlmNDpUzXZRqHvRKTwN77m2P+p4lrDtz3D4/pIP/g70KvwhPnhgWiD75XQQ/9z0hFxbM3rdwZHeejH0C92n7nAU9gWnFyM12btMD+3T73aHi2Hgcige9ANu47bll1/WF/9yl88BEPgwMbwNl0V/pKWESyWe/8WgyZCgWWY84iPP/+J/ce4D7dNvm1bzJezJCPW3QEZb1ImyTTk28zNwuF39encamunqMgBRDaa/EenJDFZIGwbUW2gI9tHCZL37FzJynfVezZb3YoDNElXkbgZ3e7Y8tFI2jjJcLBPHKNneLD+7LpohRSaahFeIWByLnQexZLM6Wpi7EwgfJnTUv/hF90MCKNS/jVlc6E92tgpYQgO9ijQpojXSV8JWYxWVQyELAPRvAwLj8dDOG+TUrMPvm8/r5PtmsbB/bwG4uzX/Om+GNvuHLyYfExXkc0bm/j55B5YBE7bd4l/MX/9yhykJkFiIFOFr04iWj0m/Dr8VlewwXxbsl6/SeMoNLLoI+hgKc7VQhUQSMvOzUC3JpjCJ+bxRw7Jc4GtrJamy8KVbvRCNIYuM4jvZFJsdUgUAheoWqkxs8o3Yvp98+jT79bmlaB4TPXoaIZhtoEGaVZfqJv4VUJQ3h33V3mDDbV5mD1X7YgssPx8691b+7I31mR67NShh5FqNyZsCyG9TXecqWLL343QF5jtr2aTHsYKTzXMBvY/DYweSiVKyZdTN3NWh/gTP/BSUuNsanos8MfXB2YXcs/aJDitp6+peCU3gNVwhuqirFqLpot6dDQlMeWvYmLpjvD2YBLcwL6UWiBhIDYqArBNrOpx3W8A1VnAhhomeEiIhNgFAStK5qxWSlUmAjhDGohm/nr1Ppm1nFzvsn87DjifVynxJN+i07jTuYjDpb7XOYNIOy0iPgTCO812dSyoDl6wondAAakKwJfMaly0M2Ji2lpBrfYTy6X32Juxb/SgfDZtqqLGwwOYhKXQBNufj5eWfSQSteVrNdHD93TwPF0xQM/46pNTH2bAOxOHd3kTaEatt01abl3o7Ox62osx+wuVoX7f0Yp5Ia0XWo+0b7vaDJLrARXABF+m8t1oRwfJ8hl8UpF2nevc23KRQ+rU+yZVLDYDNz0SKjulfL4fDdrqWZd2CKTfJTY6STQebIJCr1yJa8Jxfwk/U/9KPVBIhmy6FN3unLlen+IBTYPFM5VBKSyBi2b5YpDEDTuBZxCXnbE/ro4Gkc84aV5P2k+tI/7sV6b8TFX/3QyCTnQJHJpbt13zG1RdOgjKRToEPwESVbk7Fx0akBwyBhbTDO00slOIRXbhs6Mmh2QVljBFbygMDVx48fWWfIom8eN02ALISQ5Bo7dDmQ71dmEXCSS6U0FAz09nKWebrDnv+MBwq91wi34d6G2wCB9FQCJja5n7b9A9kpEQ/Ff1LzRf9gGFtMyIP+6dztzw8LqnIQ9OS57xMcu3KBkxLyIXlegVmu021PxxvksxbnYzO16dPwG5QSvLvq83zDBiC1wPWzKXpnnUA4iY3N3CZnjpoTAaz/aEbStSvD3V7GrseDi/1s7gGvgSWGpolBxPNHjVp3pfxabbu6iuSY6LfzM//eGhOdYCrwKGdf/EWKvU+RWk2FkzZrh+XKl2CUI4z2lcOCLitts35tAZBEE4NMETeHITN9tDNt8HW+zSXwr78x7m7jPKZExLUtpQokM0uTUQoCXDPbCnHIP7JkCwurVlG4sjJjeJ3cAnN794j8IWDXv5K2ESrpr1zn/jURwKm94p178r5SMNh3i0jWpERyJimh6l4Vta9V8lNzHo+tDsSkCGbuVvkONqvi5MTXcSOxlyUkXB4HkRIpuq8CaIMUcefnuEuNc7KUvt4ZGNDg0w79NmB0SED22C22dUVHGOSwH5CBjuXRLN7PpzrDvLKcoyIkDiAJYfLnudI3xQc7fWpY8QVmFVqJ+8OpzrQa0CwNjzVanL0UbfeoBslNDySCTou+hfTwDdfPM6r0VLQRK88Ar5omxEZ/5GjMPBanU6jUlGsAqinwYwzTLsuyxiFKsbVslAFOQI9sJjRqLq+00bTLVzG1t+DoZIzfUNgKSyRvQtjUB5gPXZKTmbalbAyHyj0LLoqkTYPYJqbxC4sD+TRwene6vX2p+NBXJPaQQg+xghxEKRJrbLljZiiOPemdP1rZsr2s6zgJHOG+8UJZmQqWqBucPJVAdlkYeumM9IZdeSEjStHUDxgdVx4mfSDRxDvl0Z6ZrvRmxdcmY3DFK5S/TQHJVUBhqRHl8dzXMpfW6ZFsjvO6J52DqkiwmFFHEhjjtfpvJfzg4q2Mc8y1KccKJ/zpP/j+dJnl+Ztb/YffqYkEWyfvDNhX2T2scuURQ7l+sHXG6l7PEV914SP5LnZ39cSNKiALfymWrltgrF1cTtZFuh5TDO8voExrCzkmnmrvTv4yb58mKI87sGxXzUuL/IjdqvxrSUWWWyCI/ujJkc45g5gkiSw9a3W0c68hEihtS9CMbpu6alt9mZX1MbxSZhCtamAvQ3IbTJV8IJ8fjg213onm5xyhEv/B4WNo1L5j9Qlnk/7VlXrBoqBp5qSuKESKj9dt//LRBN1XVX+CIuRQq5yjmdVlfdtJZBYE258qOwhGhilaFeYUdPb341zR+9GcopLDqs1poNCB5KLJfUNoWr5kCaLVG9vcmvDjiYwrWjRKz4CDjeJRIPTjMQO6FvbvA5AXumfJNfJfIoMi4ir/zj0sKDIF4FMmWfUK2PavZiJV14vMX8/aiIUjSUQX8RF7PnC5KvCLOWtULatb9TmRqJS2Oj2ks7KBD5EUL318X7s05DuBeAGPXXa1NkKtGeB7OME1srEegtQsx9np/pYtVWH0BtzELY1TbJ6a5nOfYNMwNieZg/1c2NF7E4MZoBSGgy9XbV5ljwI22yQk8xZFdv6sja28Bc/iRQ3mv44JkvweL9u2g34c4ZKUaiVuWT6APaY3wvNluAES4DlmW/ri7n4cJ7yobplz1YYxcY3kColIb/8hxLXRFiAfwxKKCP7mzRdR1DOJv7UrmGq9egMRHzojz2qnlQp2n5ALmxp3bGE/JI30nHRpFSIVcNSKXPfNGi5p0a4dCzivsyFFgYaFQ4Ks7yvoqtV7eDi0Vt0WPh94M0lrRqDOfMkplBBFow5vSRMUFftr/tdCTfVVLjdzL0gF5yjungOn/QKcJCIObADE6U8AfwEXp/9v/hg6WvICHtA+SWIwoUESk/PqefqHY5X7nFyNl00X0+/16TUFscoTZNpi0wgEypJSs3n5qNJe86VkC8TdVQhPwAvbj1gOi18AJCjACFWo9QwQfVWr1Vb/c2zyR0oVztWCwtMfODnArF6Q2M0UzLcdhJwbU5ToE/n/eg6RsTTKrpzHaNpowE8kRtlDzPI0UerwkHwILt9LGIW5L2GGXSoOrBLyz0R0ft0AuQR02BsnYSy+9zuYV9lEpMLikdsWPQK2cwRIbNVUo4xUJGm7XTZFJrdbhTRuX1WWfj1q+bjHjnwErnHjVFsiZJMe6QgYHLf3nv+5h6/5CcWg4u1X/3oDF2cqCCWqxLQ0rgzXi9gK7WyaQcfMMSzRm+IUzAvA6kIQFlMALd+Et3hhRzJbmM7GGzWBYITwc+5WsLI7wIuW/JqyAtBvdpTD04z7j1EmgkLBSM+JCaLQySNWhpvQ3DxoR4yNapHKkIDnZCUbpcJ3kJ5g8BjysTLSf40ItdNJ3+OPGZmApGTMZHkf3/OgfFVWiw4tD5gnr5MTeyFcCPG2HTuNBXCmI7zVDcl9eXPvoFQcujvNwC2kQIuSDCHEPfV11sJOysvEjAbz3tvSNHnZxnak9mscWOrgukzooU2dgFqNOEd+QvLXTsCEJLQ4DaVGzNeJlAK0KkEdxI8SYGdaqB7Rlh9PdDl/WVkdCE+tiF7/2yPRE5EJ3cn5jyp2R8wN071SaOUq5O2oYRB8HDu1ER3BTwzjNOVY8bANIiEcccRJG1abAS5ZBcVinT3UEw0KJBo7B88H3td5gUrB7clnjumD4OWuYYaY1Wcza6RqyChJ2WVyoqccEe3T8Mt9hWRTZhIV28pIPwMZu0dgmeL4pjJ2HnhQ4I6A9PbhGuJCjTWyRAyOJ4aHhmZgnfMwhysXGFMXpxHqsoDdUcfAHrtyWwf3l29+/Y/pmc8XOwl+VXzWDfKCTMpSI5aAmkR85fH+Xxz+wm38T8Y9B0YjtPEn1JkpJk3TGlCMWwNwHsQ2ITMTbb4n57HIonRnGYVY2AMIYlvm6nKVfeMKwO0wyShS83+5VT3V4q+KTBlPuEnW1wHjrtqUwPcf+ohgN3lQB8dIlv/WDeEQkkGdE3ND+AIxheHlqphaxUhYmevblAJ5NaSEEd6s69/PD0Ps7wXisllcQBTay0OqLAQZ7vUDxrrMNCdbzeWJJptwgfUrujbEkgcT50b7IXExwSOfadVC7kh0FPdXxygRJuW4US1DIEylpXe4OAWYKobXt3tgOUd42LjgiqWRlnI84JIqofuUkTi1aR6mJnqnReEKw2kvXvtShFRxu9or5JyaMHe07Jn4Fy4dxGDHdacjgWMRHz7lYPDrkQ8i9dkc7rIm/pITmKnfTrr5ypMmQYmh07IQ+cO1FZnpTlQ2xhWG/EUsY2nsOnINDZL4hQ1UpTuWt2ANf4IFK5BtllZE+c3awGjVNmXsu34SbGsLzaoBA+FenXhyvkVe3zeN4+H9lX6fSY66vvhp1ov5Q9a/+971NDz6fJPbfPU7Ac8pMDNzr+uWqpohCAkKoARK8qSIGBT8SdgAS1wscH6/RLcIt/JP2P8M87S71SSh3blP1ddfa9uqGK7LtwvGqhsav54bU5jqJzFkgN+D6AGBS/4eaUM0hnleiAwCamjVezfhgzgm1+qyPMAZZc7RZQG5pLBDyASG3MpG8bKgsIu8cOxGLLV4d8AoSrzZ2t3WNSlmWZOuXh5s20fFe2hrmHuS6Gbt9CS1ITAi5mlf+NxHutfy3+kG9YHOzx2fwXg3fe5OW16oPOoJOKGx+DosbggdS4MWtq46FG0UxyHZpl8EOqE1yZdPPqPBir56A2Bz7/8z/2nT7Pfko7jeGhw0hh0gyR7k2RDzf5IAwz3Z6CaHumnYbHnutrCp8V2eqcXEE0DJhchBQlvNftt89Zsz9Vutqv3T92z9of1DLM9E7S9FE4mnClfujEKiKdds631398Ph9fAoF06M1TJ7G39zXGxQsA6nmZGFmFgki+8qfdeFkRPL7wZw7xfgm3T2r+RiSe/4hGwxc0nWG6bXvVMG6truosRlkn8N3XF/zwfbzGUIb8jH/Zp3hJsQeZzvrb4j9+MJNwQzNKTUXryqfV8/YNe6XIaf96cOxwTRfAmFIx5Is4sLL0/1281EnyBtF+gj4s3dfPjUgkrlA+nq4is6KkNP8uXT613R8MvSyg7jXXFt/LMerbVjwV+ap8J+sOc3/RXimf1a9N1BsWhyVb1kIF1/LU5nWB8y+aEI8Bsz7z+mJf6HMFprqFXvU5WWnhfv6KLxnfzA0Ql9OH0H/II9Ury8tjgpb5pjd8UKU92IQhVzrtlfwLg68l+LqU0RkGCkYMUvfYWwbO0HI6d0eM1bkFW3Xxrt3caguI9ca3w5TyDlnZw1iORCyZ7aRdqNrVhjS5IaqrK0e+f+qz8UGhPcf/OI7tI12hmLDldAz4X0YVs/Ar1iVvHmolR9swq4UnOI0tt0+wU6y2PHHl7eI5W4ahNMuM4Z4TVgr7toVQw+pWRP7N3aEhCBzilfJMPFabQPHypb5AFSyz+RYnfPoNTxbRgnEGhCiIYw5qWH7wwZWjk1WiNvtS3UTub9nYCa4LTUgmRL6GDxIOEkKZMdNeykghO2NnORGmOx11NcuW5Jc1Gn9JcWtJoMEhc6WfLj+xmaDNg3D4xPoeRX2XhAj/xLSofYzo3YLMCDX1uZMbejV5EgSx/ecrFnjXHtjm9cto0mzrANAtcit0iD6TH7+RXQJ88uwkdICWXGFoL9AQcBLsg3/dUfw5VHt/bKXoXSu9Q266rp3ppTJMBtTdiPxobz/1qH65iRnDp9Vhtun5Lf6r9EmIk40KPOkY9Qo1hq43C0tafNV6e06Y61q7bFcbhqLBxzzRPgnEUli7SbxFVL/DIR3IIPNf7XueUKeQS0Bpaooj97K1un2o6dcTT019bL2wAMTejor3FDn5E6poadf60qdo1Rnkh05S3/HiIl/MWNM6+XK0iycAdo7D6VMjzWF1tKbHXVRoHeJg7eHCR6c8RQtD8ThnGc3SZjPeoaZmurYZCcxRA9mri+dFqyKYwk6BtTq4kGOM+2Z2vixJ/2K8fdYwEnjd+b0/LDSfGHxKvRv4QfKXf6PjjsdlrU7A6HtsDXBb4OJvqtW4rmIfHuuUSaAxKtrschmYEdwszoxJTsmltu4+5/OAOouX3Vu8Om6Zr3A9t8loTbKAqJv2Wji2OvRgrxMrCe0NBsUlyYqe6svm90PN26y3FG7XckBbSTQp3RMU2XRtTtOr8pFTc1GGJyoAHvMDHU6JMXG5Abz1ULkq1SLCdTFqI6E6+M5v+qMElofCpcA/hpV/2B6e/5/aRNx/sssAcxb6sFafhPZAb/VzOlI+KvbW4hZFnpXn0ZEYVSeD6mXtuH7FiPL8cWCoMyvZ22PdAW0ZoCGWNewEqrDERsQNvgN72W1/v2KYxaWex1hgIdpt+7lxkUnSXPB+HiN8Pl1vdnBPatoizXtdCR6+LUmcZJ4UeV3tt/AOLzqpd87QfMC7oqU2pwsvSaXasWr0/it+6OQ0NbQ57uKz6oD/8edhF6y34yU5q9ttmj7V2PnXNhrsuIOs99Latd039OF4rD2eSxGMXWZCueEGHk2bR0MO5hLSPeNj6Q7tdWno/tiyC/rzSsB9G1rc1sTv2r58HUhJo5RJ4qkR/xCdkMYTqg1kUOdUX+kIE9TVjAhSJW7sDwZVk5Ef6MQ+8Fpm3qhaWVqnzcpd6h/ycNfZUHU9BWFh8VeV4RxwBwHRFvxuYiwyf1HHdw3MSCUBzYgrZELLpsdf3vevlNlFTpqVMSRjBYFfwfE1xD97cLP5WRVYRw0VB+2yuP4uPTON+lH1YM3Z8WBpAZSHakUG89k9q7RDxkMv6BH7ZJQ9M8ztzD5NF5rMQqfhH2+3oTsb6Eq5HoKathni9ZMAjPf0RiXEIC+2q46kWA6NCmvnTrp7xYov89NmfhnMIWid1B9TM0BYBs+fXZn84n/TlobZ12IXtEKv51MGLcXicVYTNnHdVO7s0fR6xGQOm5a811Yt7u6VoSbTKRhr1xrUMokq5Hm81qnYVqSCCbJdT9GnXcH+1C4eRCpI0Vp6IUOlfajM/KUoVDMnKTozbaSjHQ62i+gMu1pyDUHDZI6cSPFuFz65gB+F78xxzNsa+ej8bzfaaeBLLoYPaNy2UodvC3RxHns/wZWybVhLp9S72/7L3tj2O41iW8F8xGtiGJctMUe+qLGWjX3Z2GtvzTKFrenaB3cVAYSvCynDYTll22NFV//3BuZeUSEqRWT0z+2kbqMqIsCmS4jvvPfec7smKMlHXqB7ewOH2QyjYnDZok1d6YeEdum1lEY1xHuLBC1hVkWjcEl993E2yILizzfxMYgkx9b7eRHFiX6sYAFEU7IvTX6rPY7TVmP20RdX8hvuPKu6jbPjG45mnuBv1xqargQPzGqBwCq4F0kdkpX76Z/NQdDh2L8y/Fy1xWwoUJdW2ofWRjFlDbdluwI9gR4avG/sLbzw0tVfbtvPJEMz97rz8EHzBlUBEyqFZtF3XPGEOgtuXzHGKOviA06mhmMMa0moaB3yr0BnVB3y7x2Zad8eLguBtYHpf/FbdVihUk0Y5o+wbBKRgc+/AOKVmf/u41IaHTyJ0Lnwk6w3LOO7k34vQtIkbUKCtuJG4mhFWYRA6jeyXdfcjrs2RsAUM4SGAe2Xt5gwCrurmD086WxfFbN85KpCiZBNRkseWbBLOetFdNPUm3icVuU/PI6p2/gHabMDvFjOXLNEKxMK/Iy0Z0ClCt0jU+ZPowpz6d8dnMH4qvVZlp3CvSu3LJPAyTpmg2Nddo8Cs83s4BaWqkUe1JrkSv1cg2GzVjZ6uAbzfH0D5h0d9ruYwnSgL5bMYdmcsTJ6flWKyDNfd83m4PSwvV42Rkgm4ckCl13sjqoiAQPpqgHdFVDOsZvOLLh891OEhA1QYFaajMBYxWjx89TLvLPpcQxW1NrCvDQ3rcokmucUNzavAipcMjPFxNPoKDw0+uMeRvM86DzDnYpwYCXgt+KLIGS7XNZXwgcOa1fyRwgt0FE8o9e9lWZa8t/082rlNT+MXWpaGwleqJbQ3B/SKCxCUL3maa/RZfVvaxum/XBX0LNR7qbImUNqN6AL++RRsxIOVYkcpQhG8rEWuzJsbaoSdv/uwpEv6zvOHjenFerren3b1RM9VBsqyzEktWhh+hAqw4qRy4GHi0H5ys6qWu/q8i+Tyaf9v/9DVT78HhxBgKmt2laS8AA3fgukSm/ByE3BBF8Acj4+PZNj/1f8JfpX86rv/9Ss84zhMf/vUsJE8GKzXJHVz+V1w+e1H5vB4x8eqK/3R8s0mC3Ks/t0B+/+gA5bEE5rtD7h+c202+1bRyZjun+9HuhzVbqZDBc+IAXvrizSgT+4+bYsTx4rhsVEDcs5v45qCZ6I/Q/AUy2Kwv2qcRN2BH0P5aLROrfFpTE4dxLF/tKnNLk+/RIWnBLNZ5BKbXeaJzdLyp5+0Ts6E4OzyxBpjyhPruLXf/DenhD8e9o12lz8MqcnYD+56TcXEJICRiP0HYrVP/QenVGiWOCRMDzZ4e18/Me8VNHsiEX0XCWA1H2zkB+ltLPt1LGTqrff1Ew04Zi8L8wGjNDDd6Pjp231R4S3rA7YTMmhu2zNfEIPF26Iy8Vx85gwWr/SxCi55rXtFvctL2NMPl5fT119p1vvI3BBfA6TXVU8b7cMM7Y/uwBgRRcuakYMOWLvf7Nj0R6KB4xMSDxBU12XNOe8mibOcU5du/kSZY6k2hoCnlUE9p3Oju74PHmbYGMdTLIvaWCk+N73BMD+TYNvVr0rQEqFxFMZEboXV0AYqPVKuKiLuIY8kSwVGMfE4UmgXvz7ROpoq7trSdthWaCVC+Oo2QuuXdFHzVmbWkrUNPzc9HZU5589Nr/834Ih/5DG3Z4PGCZT0l66BgfvaHBbnU9Ns4YU5L17aQ/tyeVlsm6691sqMUt/HICa21V+bBcSDFzVjGQnWcaov52bx0PSvDfLscUJ2ApbIm7Ah9h1SxMlKbkcy6BcOQyaM+JPOfgRvvvK61WuTwElnvlIjbOmwP0KwAwecOKhJ6jvxkRf982H5SAzpMko9N7s196ZGZuSFUn2cDqaREixZYhwE6M1A5xPQ+Jmwx12efoRB4eU9HSJ7nl+r21qvlQ/zqlphqcCUxcC6COPrlak7HugXGSqZsRx/EuIyEv7DGB3E9tr2sCxF5F/XRLnTj0R/rrcFF4Dr3KsRf6p6tSuTC5wuLw6pG/vb7NPoWiRS0l0oDa7OfL70jwhCteuQUAzrdapJVPBBBsWK20qZGmGaIUVa9bm3UrkSzF4CWl3yV/eZ1/rHxmD6m/RYMDCeNe+98Ww36pC4w8FWMOFA02k7dO3Dw/FQaea+6zrCUg6hL7BnNatYJL47RobRRnI+3mroomtAteQnKUSaK+JzKfN0qaM25nunCjnypcYTvtRRQNM9WCQzBwotWqpa0DlQXP2rZ6f+cRT444jI8VAh84gj6LV5Qk0UTucLGaZ2Xr+nYISlLQk1dLjKfcJjp6dLLnXOsSik1YftoT/ahgzEv8ZpGsxRClsBgcDcMgsAsgYOBzYXqeM/3Qw6wMz52JOL34gsjb4TSRF7YH8s1TPMjoxGAb+p36/wGsSolqg7Q5QALTh85XBy7+Gdlfp+EcVi3YNxQA75RDGtmnegxNeQUM6Gr2JmcoszgMDBesffWCtNHhIlyn2Gcl31t+oLVhVF43orVAsTnmLV+SPafKlB7JMbDmEabQDicHjWeAtUjjnCWgcLnPCImlNx5gYqAxzuyEBGTGR8qqN8zu1BRRA/Ho9kJSPkZNs14zFP62l/e3DNHfamGtDq3Bfmk/iWU32oElFmZNCfkrbsj8dTBepOtcviCBzmXoDnXE5QkJmKKC1W6kSSEVFupjlB3AFyYiUOPIYAJ6kfS+EhHJhEvKA3PEB6Nb2AqoToTwuiD4/0pJIYE9MnajaXB3gd/nrNmdgnu0tHpHsVLGOqNglC1OLceQdzd6+Dvj0FLLIWiDTl/IN6rbObiBO3MDgNfctERJoi1u7dOcxg8M0uV1QuFK2jQjmiwAjvM9RK3x0Yqo0lxXYnWj9wbAln5Wr7tt5zj4RJwA8HyiYog064AZYka6ceW4sI/H8ONwXuzVuD7xbVtbxASICRyUMysAex7l/StJbE9EXVXhML4FDUzxP9cGVtRGkfJ7Fj+qj51MxETCGFAtGkJVEvYfgUFDHBJlMU8AFMFJQUO6Kdzb0SMpIr5Gav94+P56avwDm1Jj8P6WBIqc5tPrJbdeINinv8x5Id+jH/6Ys0cWKPZ5bJYWe74zig1858EskRySRAFT1vxRWbUoI4T4Q5e70meF8En4SWP5Q4HirScIZ+GSKCdGQNzEv0lvkYcgffi7h/L6J4JmiRiJkem1fcaDbPA9kmFKXpGqNRGsdL/3QkT0995ovM667dN0Y2yhf8ohb9Actm+IpfmLaTlNmFHTbJUCWGjSPKnXagmGwZNOyNEGCMgFiuFNSoDLPhm1s11z+Eaxg6ewzFoj0TLnuZGZx6c30jI8XiP+mdPMbSqr4leFhOkcKdUiJDOYkA/EqWwh/Q6xNGObKDLy0gsiGXTsXivqEGHJD0ATN9uD37Gym+wxTy3GghxS/1Z1iW9d2pNdjfwPPGzb9s1b0FznKflm8wUEqKTyK9JRmDjlmG5ShU0q0Ir98FnXh9u91XMhVR4uwEKvtO3G+3N7T829urh6Z6u98mIi/sKvhv7cD5P14XuLb1YWtcHKw3wcm8UlagiXWDx2VFd5U3sk4g1ipMfeQo3rwV/XSo31XT8LMTXuVjDevP7O2krrbQpIzWQsrRuPDfm+YEldau3jSd1hTQpoH20NfPTbCoN5tm3xBXipqEXFSAK88kbvdLVa/5e2cVq8GwF/tfGEL8xf+CQ2/iLqrDHY3uOQHdxeiCQyrTPGG4YfyUZGowNmBa/uIqCkEL/MkZt65uLxzDlQv9ACN4FlFgA6Ia89QUXHmgVesOceYkXt8/ch6+zQMFA0gEIoeP788uMu4PHmRMJM7KHICOB2vYwRUT9NP+3/54YBvFH//g/YcEhdTEM6dmu5LC4SjeBKeuuU6Um7DDNDguWzwPcCdN4vacIHUMV4s4w/KFj2eiohBBOyE8qA+N2mdZ0imxmUEPx9fKnL4sgxt0NKgmLKKA/dnJ1+TVfe+Zyew23ahoq+pwfBW3+0c0WcX5488hmh6SV6S8LDG0mXzy1Tc85tyEBl0GGAqKTLtLIThDiz6ksgLstZ0wmF91n1A13hQ8LlM7gjarMNGysqToDaHZn5tJP40Wg2kjqzNyH3RmJ5ntqlNwk1rJvt1STjNw4InMiDUkUU3BfvWiLIgGKVAt6c20dkStnWaT1rYbzN4dhwCU/XGznsyB7RCI03bWjFGhZZ8oXiKUv9m23Yftdyo2ZyJSwJn8cKtQ2RX4AghpC2mLQdoKnqNKg67F7e5Hwixw13RERL+ikn2do7/EcwIB3x7dulQECqUS94B/3jySOfMp7Q33/9gxcG2dYAeQfcUBTEdmhO7grsYDM87qKAAbufWYdn1V1Ne+7gqfcliSBzEqNbIztVAhHDTTHPquqUbBtn+q+669+S/HbbP/17Z5VX/TISIUAf83dsDT/t9+UI3KHnA0pML2iQHngwB5Lkm8fRic+uqTV89UtFDv41eWM9MoZmCL+Pl/H34VkE/91DWbllxPeL8Tt/rHf4/z8L2N45HORsggwD9uGH7XVGyTg1Xy0SOqRv4gwd9jWzlwAV12gCwQcViwx43G3HgABIAg/VsBBL8NLr/7O4Dg7wCCvwMIxtmeLK4/QpIiuP7LpTsE1//eHrbTFeH64/P9499V0v6ukvZ3lbS/q6T9XSXt/wmVNOXDfPgliDFa5VN3kdcqxa5jd2aNf334oamfv7nG68S/G926N2fQkK1G4dGELKl6kfiNiOPvhHQkG8gTojFgOKFalpcCRvDg5n030EEOG7xMVnwe4gh45LMiIAEb5qNC8VuuUpH4t8k0eH34/fHQHy/de+gB3P/t12qabZURCSflixR+JKRt3q+7za4imSIGf+QR1BFIMHewD4sij71pOKqxnkaos3osM5gmbYRJJvXbo1SyqOnl2L+Z8TXWe//25Xg5TEAT/xm0quRYmpeC3qBMOygHinxJEWxdr+jBpmGHcDko5qJykvRU3wn1RiRxKADWAp9+W4k89pFVMJUM2yHiwFHijYScVoXxbJJ84oBzRDNO2tNx89xAuZsmDyudk+LUiGDz/GUiGL6PUz4CrXrPJT19AQOzkQtRBXL6XOJckmGL5ZXO80tX1q+5baBY0VSiKKh4rtca2lmU93hfyEXq3yCPFk/GFXEtcKMGOscAzWUwmNlz6NL/4vnz7xtTGzr9V3RpCMtYvUE2t+YTwZHZFfwsNX9ZrAlHikqAJy9jo4M7SM9gugjhbEGfs4ECWyv7ELkA2+UG2F41TKqb68rdNg8tD1Ap1pQ44H9N++KIkQrB0XjufXps4mnZ1y/toYY9d3LscDwtWxxjpfbHameLJMFzSezwMi0zcr1keTnnbbm/3t7gXBqJ9Fxvy+12h7fl7f7K3pb7m+NtYVUX3GlUdWuEiAb2CVm1PN1/6XsvOBOUiv+Y+Pyj5cbHafrsn8Q9wL+3FT65u2VfDohawfsPjaWGZh1YOLjulwh5TiihNTfK8XL647Zi0qp2+2EiC4fzU7tdx8JXaa2vDxfyemtGV6R2ic2b/R5JDpfeofAGQLXu+u/luJtbjmu6zlbqzKYKn6zXExHJ2YSKxUS54N1lsmtOTd3/gwrGZvRUMIqVckW8tftY33QYzgq5ULKThSLg2PVMtu0ZaVJCAwwHMIL96KycdZ4F8vhetIWxugB013H8P9SUHe5CuqYIF14NquuqRcgFrs7VmXAXqZYi10WsWBrVyqEUKxFoV060qG4VlxfcK9Rh0rv//Phom2cR4BVHacAvPeHr7iuRD3cAVWlgD6VeBbAEqYwdMRy6SlfuACK4dhgoOFlAE3Lk5R5Y3k4WV/fh0s+wF9ORkF/3e3e4DqKt39taqirg9LG7tGiQ8+J42N8RaU5R6JfTtqsfe7H4U9MjMBTrKUIW6y3KIgo8KyvScKi7ZwhJMFKAY06PNQiNR5aIvn5AGPvxpVE8x4a4qxIcbV8enPEnBsosx+f1J3B0WbBC1pSxu9CFK6h5xonWI9+RAiNwO/LpV8gw96lKa/47SnxGMNC/xnN3xp3U5yYg8l3gk8F+Rw974InN3nmSO14Cb09lsNaUeru15m5S527Jj5s1pgHEkxxRlUkW6Ic98lepg/L0QR6BZTYUZnzHA0/K6Xe2w8siBxKpujOIBO4zIDYsJ9s4m7rurnh61npxmaSqH3EyUZ1Fj0xzQjUpUP2FNrUY9LCKLKcQtk9roaBBalVAhQMHMBKD+z1k/lY9hqwMVhUtOmOpvprw04oBmqhGsfkKKwrVJaAWuUBQZDFpptu6Ug2pZEKBMvOR56QgEq3Fuy9joFgkWgC5+dR8BJTBpWpm/lyO9/qwubPfmI5hyIut2XRCQAZ+JIpVMmlKY7SrxTkgJvAV6ujrrNcU0sT58L9LKHQh5MN54TtaNpa6OWktNanFnahzG0AP/yZ0tVT70g5njRXYTQnG2uPEDZATw1yHRe5fiENUST0OZBtfLnVHxDfdxl7rDBoNdmcFTNOxb3pmuX4lpTwsmTgYQQz59QCrVCPmVrGKaCLQ39wBOV9kl1IUMWkoEeBO9+cdULhJs+xIPMZcRNJ8ZQadWwtFXkhyV40DOUB4EhcPldvjeQlVN6vQyAvQ+N5k6eLjN8KFYAeczI2A6jZ5llYfCprmUCOZa49lZsexLxbjDmr7RhPJEiCTxUGtXvxGxD7w0dXptlax+2pgDQMGEPbRFMek9VJk+DMpeAa6+8ptVeEl/eFhhJEz4NNbqQ/B8jQ8YKz19CAIDshyAZyBziUCGTUmLg5TY2F8UCCZG4apq/SpyAk7GBvDYrbBQHMHRIT9FqpB+Alfdaatw5rkAdj1cTINzNOoQwMPOqddTUrB3bEHAIo0vxU+6uX4QlNPOyaAs7Sjpur9C1izCPCk1kwp1svajwS54offvBlX7PSpQkT6MfWraxQg+DhtGzKRcJkRFLAkxwQ0OwDBXgsCP9w9v3aRyE0NpTYGBod55HP9EfQPIsdjRwEmRUbrNgZ5pgbSqxfMRMQBrc55aRKrTrwB4A9PQUbDceaxx7r7HzgaW9jTNMB531gEkblfCYLM5b56Rn2n3gPIVC0UZH5tsEhgAK5YegTq2dQmNF0pzsAGeTwgwI8bxCfHP45EUc5JARUlzohV7de0YvgidCJGFDBY1+5KaxKq4a2QNw5YqU/XN1pnVOOrLPjhVcWloRBqUIUyzsi1kihbR+LXq5g3OLdHUPaUcDWDAk9eGuIg4wH71792D+gql8khNZ0cUocRgF+ALC45PA0dz7kYusu603CpmwN8Exsbd2kSGcAdbIWUF03EB8UBtdg2J4g00A0AS76meNvvIesAArDFQ6PJ2Opuo+Yt1k1qHspSda4IEzl0sdLN7phIVb+AXmywPhmPYvTRzj8eNgjoDOofdVHpGgA1zkM8ZlNvsdfiNKfkmBcvFyJtbEn6nNyf/J5iyPGf8Z70/vQts3sii/XxIBjlSZ6lC45XoM8h5PSR0ZyHuuuOr3TlslavQ7N5dkKcwAXlxnU+HLf3ipAfMEenqRKyH+ed51996j03puR3bX2u+PxU8B0+4YBlqCQqoLSjroYxMDODfJXbTDl1t6mQp0Se+ieLoese5fkqQ8dE2r9CnRPTUtvmk9yvVzmm1tsKxwusHx5PXOxutW1dxAUCjbNCrX20JszuK8rWmtZ8iqdf1Sl+HEL2gifFajo86Z3XosxTPuwbJ1HGMzT7vq4G0xrt2Cvc/5lohXKmlolTL+BqTERlLVndiazZioqYCMBaKrSGPvRQux+f70wpye8TnC+HgM4Bx/12JdLcZ5vejI4pSVbSwRJGmxU88YdLb522qfWUlhzCE2a2eYZRVCoy6Iqwm8BsPbQXf4vMCOke8EwPhqE3JAYKgxMfLn1ASw12rMCY+6ZV0kHZcxMCgzeKy61Fqj6eGCtPTbP/b8f9f5KpUjsMXc27EMf1gu52N8cGdniuNNg5M9vMMN904vWTSCUiAdaOqegBlrZ5xw8QNP36gXo1Ksk14RrCVLhT/dTMsA6wvyDLXMO6irMyTU94YMb2dGq69ritYlEUK8kHAwMlqsLZKJYJ5aw4OZ1t+FdEZhr7GhVrkSFkWWBHcf3sGFnVqY/Lcv3UxIzoEkSzpNLcA6cOnO7seSFMveFHMAyao3tzSMT3LnreWQ2IfF4d65LMaJ+BmLMhst7mdlquIxhkJrZcuvSSRWDbw58ts1UCRz1dNHAEm4TA0QEMvLocbir8eoVc+C7/NpEE5KuYOlplubM4I6KRTAK+OirHLt/FnhqFPUNDeFoWwyA8wnG1z+bU78ghgXLp9uNEfGO6VnwrHAhKtZOIzgcgKhCxdDXHcRwn0mviB8gyNoT0LeR505SFunlADBoPuYj8ehUJaUUrsdDIvn5ulNxAzUKWzKS/vPpUlk9vwhsaCkF+eCWPwxUmNv4TX3fZpiPVjV+80XPb3k/s+AG12Rk+nvYUUJ08Hw3kEHfAsGlE0UXwRmJgjfx0mfC3/Qo4blmC2oBbwjHp07URQ3w9DuchoyRSkVGx5Kxufo6c8LV5XqNakj3l9cCxY8ydASL0fXsiF4MVYbYgUrLD05DHue/ak1j8tld2mlPT8RmPjcpd15xPxwMd/agwiOP1/Z4gbCQcpo5m/ELratv7297n6xXs/DJNFInepCk3x0vXNl1F+AMzztS6URmKG47Ke0iYs2jixulBjNM7K8eo6KuaHlVUwdaDhQ3BM8Wanw9UkV6g6umOMmJFhBMAa813ohzCI5Xtu70t6TcowdSH5zXB2McrsM5+9M+Q3Wa+NGVlsBbXiPRJ40ivrpPYuwQG0KT0VY5wSxH0wL0bKKeutRXEZaA2KxUl6Lv67mVKJ4gAS8Tffm5RcyKg9UyfXWiWz5xbKNSFiEL/lnMLuQD0XzzHcYzRQKJgyqJuDAkeCeoPGr849Khc7r8gFqo2oiGC6/jH/eN/HErQbr8WaKU86IaPHV50e8n7MjnpjvNjVEb7Ug3HuXYbUIcaYoUqOcx70M0ZvdTvpx1iIsB0/58WE/Hl3YCIpnMDIprODoigISne/pPiIdzggSF0QJ0I9ffn+uW0b7roDwsWi/r4HwNSDytS13wT9fb+eOUiabSqX+/BF/3rW9DpX1+nzlVuxVtAjmr+wxnn9Qa2M/7KOZTt2kNTceWXnA5iCjDWRrl/9fzchQi5VK2QZC45LvJqC7HzwWIizcVqO77Mxarzs1QEVz+GNfKLX+TC0OoauJ/3OKq+l01cIhsZxsgnE6svvpuJyfHO+hgRBQ3w23p0XKKqDuFdk0hF3dj1pu3vo4N7nKt/tcLbSA7JCNCjoOSUJCKHwDQ4e+HPSbzAsY9xYBvywHGOvWh8nYWFq31heQw0iulboqcMpckSDEo55EaW1MfsYMHTMqHsSFeyJKIxfntDOlq/KdQjyZJKCV6/EgoIBApNlOFKOLBBNS/Ywxo2UrrqPVE+Go6cmwSNqBXh4BRyHMfy1HQVqBJoRcYIVpTT0vQcDRIbh7PCNdU+/MQr0Np1HlHUXwFwK/wrkWkl0/YYCJr0TKHsaMMrRGyT2sicqItrJ+Rxh71GaUonJO0ScaSiUqDOIl+Ln0hVgacxCzxtdG5M8jXQt0BPKnELeFfQv1Gpc4KDk8bJ7d2cCoh5xRgmMJRwRpkcB0hBTgKVXwxLdDuJkmVR1HG8SzQB3lGGsY5JLRNEqUIMO5KZx2uqOXwpo/Nze6hYrZRZW7JkeJV8+ipIPshsxxEFvWYRtWic+i/tFs62HIxX8Ebn3Dpx7r7DGEiKtgmQa6AH7XRKMAABfVwSv4WuX6kLVOXRVJ3Jp31cYucQN5NonC8Df24f9g1kgDl+frxRkB/JUDDQ6giLeqFY1KGutZ04XcmTRqW9Td3iwBLQd/ePcyAH1qPRw30lijDFJJFwHslwxjN77psXIz2Ap7JUZ+488WsY3XKR42Jee9PHoZ5c4cEs9j4sa3QUqDHiVM3KQvX/faZgRP5rzGIChbEIxIyQRax7Zl78Auuxb/jOQhnUuDJ63tybdG2tX4VzB3gfcFlnrkMPIEvMuT6av7styDpNf0oB2TxnozSv9Yft8VUXi4t4TOg1siZDQmAG5oMT+z+1t4rmKZzS5jqE4qYTzZU8olt6nNg7YiJJqn7y0OO+3TzrKqJia/aSlegimWFsJCIzC6N5fdy318ZcICCjkZQlSyEHWgE8hnMeyNI89rB4IPimyPyZV2BRwuuxuxsbXpoF8FlN0m2OuFbrdQJa5Ano5SG27iZ9wgYyQsHxXECVDxwmSygc0ojmls+1HMMkR6wmPJV03ljaUjaM8B5OUjZqy6EFhEeC5efXuawqemty3+K+ju08ImtPW5O3cpi6HBqN/iIEBI9Hkr2I3quwUQo3FraoHEudVMLv2FEoT09V0gafsFpcB3PHmscSTotYsZhsDY4tWMvPi8uhb/ds5NjVHdBz5N1GpN7+PFnHYOIb54WEQLwMDeEqR1hlXIRiVofXUyjz/GbwnZqgefTt/3cBaDvl4dwcFNAR3AjX0W7nmET2l00DaJFSGcrVOS0qaPqwyDd1tZ6pk/FBjaLvgGVMuzrOBbG34vGn1biHIaLo7VXR/lB5s4bIVA8VahOiK6KTLipGc5W2+OlDo1Q5JCnCPKO3SMyBlarRRMNhkg0vf3uXFUBG2Pvz2F4slbxSr3QOLm0fDKMwoEymeZP2HuFDonRoWIb58IQoh/rJYQpIniNGZuO2T78F+7YPeGeeHFKznBEJNqxnPA+o3wM+G5QBaqhq/8uz/HnG6H9tzzgT2Ha3AhPyfXoF9cyUYSFLpgwL9Oof4EBUzgXSNMCHWt+Afn8K+OeD561FKT1f5PLduH9uTn21f6HA10A1kefr6rnmsgL6lHpzNNkBfg5+dWr3x/7f6GD4q+/++qvwV9/9rwOOar/634f3rAFfues7ZgIlZqD5AoLL7y99cPmha67t8XIeiQcMLgKLg2CWXcCiZrj+BZgRjcWZaohzcN9N21mGyHkl02AGOtB8GfSrxe1Ohpp4YMBS1FdxXmjy7S8rpVT9RdzfbgjFkKUVZK7OTV/EbfUFUJcvvNUOtTig2SK3Fq4++b9foJwujCo8ZdI1OnxltLNsZ2XYpSBSPje8cPun40PzC0MRtz+ejiru+suMaPuX4Itnp/+Heghlhwd49KMG09qZQx2JKdlgFMLI2f5LfRpKN2yFz6qZvzhW1/ca+gs1tBUOappDdHz9D0oL6fhI8cSDhNq52bbAr4nFfwXAcwNEDGCHLdIe+CrycVEf6v29bzcqs/PxER7F42O7b4LF4bigqtA14iwWv91eVfB+i/xPNXGGDZcbLYNoBNlv/3A5664IhuPqvnFiw5TYq9laj9UXn5La1tj3GuvRkYfnY8yfKOa6Ox5fBroBOpwY8H5qlwdgZurujrY6EwfhqIj74YMSrtrV+yNwuG9NdwS0xgc9gU+u8CFggCLksFxQWLcw3gflqAHwCBv4FMCBFGvgjpjvitcSKdaJSLQfT2C/Kbwpa4/rsYgCkdKqj2UYGYubFwy/311cYUMrC1UjYKjHB22BUT9AMrIyEWd6zQGBj3U3igJRFuStUFf/eIzAJRAQMfWvOib6YFi53jmho5grSpqGLo3qD1yfGptqUA2J9vD8e4hHOjwL9F1d0Vw8WUbIB/WhH+GoJ3HWW9bi/maivdi+rhOmAjgBxNY+iFcLFabj9FJA8mDdg70g9Tdu2Pa57y6bfvH7+twvbGjGR31y/Wh4Mj4ahLO2jZdINPTXdfvy0QiB+mhwDNv+wftmP3wLN9NHM0z/44AGuw2/k5Ajv4RhGG8O0P89uRoedd/Xm+dAX2Q39d2l0jC8bSoxoog8nxdeBJDhqcCMTaamAmYIvwwmdvp0o088YpZ7dyNm/T4bcVa033EkYumgCRDJLUoEeclUUyoMJOEDGmAj+opi7ekBf4kDBgWySxHJ7/ivRGimH1c/otGWjRRRKla46kYotUohM+b1PLthxYSoAaHxyIucSwfPo7NxwBoUiDaIaGwE4s2z1Uacx+IphM6EziAAH2Ytpq8gpelgUS8e0QFMpH1qD5vdgIKh2sXlx7F2SWmCzgm45kJ+szLYiN7ipdNlwxJP0M9jt2m6O8omOgxE9UMsgzz4dumlHEtHFxhsrSKEMn1sVwBmxsKqgQ64uQV0xwJoHY0XWB7dIBGSHpqp9/dVrOr9Xw/YCnoKnF7Ui12z3y729b3pFseOtl+aCDtWFq7ZC26/ThGZrxObr4MGisVvhCSMciZptHxHEdEwfnMvn0kC1G1fx9g/Ia+XhAVI7FbhCuW50btlbtpBmW7C++utIlkgKSNdCe8jP5wlmipzeCDlB7J4DSwpamK+cBRNHgC9JIZSapvH0hwe+ZyrrNoumzycc2kwfaQpl6aHfVHqSsrJYwU/lnIKRP5PkpScJGSxRsqZs0uKSVrYW6mV4iHDSNdjrdk3zPSS00NyMbEnUILQCPXWBlf6tNlkNDZ0VJgVLJOhbJFMO0jGqnAG8Fq7PK54RoMn5fRpNSDi1OzWZHzd2bqqQZFnuorT9paZ6pOITAWAZcWi5JGuuzRNP9q3cDxL67MUnkpkOf/ou1R4tFTFzgCTjI8x5sTwSCa8cc0oA0OQfkhCI2+NoZeZ2eL9AoZB6nVQtxMCH4buGPLhoajLQgxZHpvPADo3eahUr6S0I2I0k7n0j+0SCo9qgz1o3BccoSdi9I/1AuHzFjykpmNDtREM7xy3aWIDGk4PKl0w7JfYLvGAD++zzdNvVlCKn37iX2PB8mb8kR6p9srWbHbHSieHyMl3w5l7rBPrPtLvAfYHt45r5BKQAT6LXEbtjSA1h8kzY4P+RuTldyLNPSiFB3o0/EZk5XeIgnDaTxk+61MVw1uLNd9nwpck8S+/84Wc4SIBThUNHomiCJ7qE1Rn42Roejr6VZR0Kvc11Jy+J/8H1t3xVIAjYcWDABeACFZ8n89Xno8shpR1+zKMTCTL1M6pH+YdS/dfgT7/TmSJ51k58JWHfg8gRRuIUmbOWXtytt4cD+eezSmn437fHLThE+a1HJwystDSnWPSQ/P6p6Z+1ObxlOLMcvLuT9L27YkN/zpjUrmAWzSLp6k/4z6mzMBg1yAXRaS9GbiUKrn0kcnu8bjXkSov7bZrHwQFulPcOod6QB0FSthbxIyofIgtn2nDWCW1Z2Ti+aJDQuDbRmAB2e/bA7FvmAWLAchCJs4lDAf9gJlQvBz8ozseOZwArRGMgN3AQLKq3yGHO4KA9a2/PlnX+/rWnqu+Pa2RscuSq+l2kchYB/bN4XuEoCx++okLxF9hosjCzAv1tcKjH/aN9em2mimOKVO3wdUzkiM86nsR/vTT4ycp7Pw1ygeMqWT6dKgTiO4JLePXMLfznIF1AociBuHWtBhDdhksZr6TwU5XiBh8r+IeXMHmv0bGY/Vwl995nzhDKeJsrpYUA6fLikgaj+amGdiq+q/inGA6YOcqlNjSggMMESUQl5F6XXKnkOgAxUc40PG+PVY7jRUL4+DVSUBgEEpmykZ8eu8Vzu3T4R8dMDwQE0Vg5TFCQ6rHNTV1B92a0u/8jmXOWTLNfyRp7BVli0DX6KNF578/VYP5jqAhRPKBEU3F+bFIKAPLUPDUgZPOeS6NBDzgPvIU+vEoFtbjCvVSd0TMAsoFVoSm1GuSpFhSBk+wOoDCMfGXVBx/4mRzfq7UlboMSYgnCThvz5UNCZMkeBwu4GVGPOOPExWzim20O1+GSShGP9rjtN2Bd6jYSoumpjaI0Qap5Dbo4FGOhjLjAkU6gEwKqeJMllzztSjSyBsZJI0r+0anVK2VxtR4hA+gEe6nIp7GLIEnDkiYR3Io0kCgGzfHJMFNj7AC+Fyp2hpvcb4cEPFfJFqaLPHxjtSd2BxZE92kB1comNFZHhLQGDtSCEZ39WGBPQIutbCIvABehfPl4It81NwcsiFAi9q5LD92lgYwUCG+Ch6dzHzSr0j3JlbdwGKpPIbuFKVwvhyM5KvqM3Nyc1C5akk0t5WIFJzUvjhUiaAVy6598HFY0KMCkbLZCl3rC5mX7IUkwt/z5eBC+65D/z+usWf4qbDeBhKS2OR9JGU5eCJnAFIninxdJsGMUKThHtMeQoULqs/P3krV3Af/F+WIj80TBpkgHkkfczPavLdDBKqyroONRrMmnOpNw/Sex83FNIaT//asDJVqX3w7Hl9cxj02l1cnH1+aC82h+qqvYGL+hhf/uN+y5fq1Pi/OfbvfK1/kHd7axStYIJiU9MZGqkV/PD4TXc4Yfvrn5tx0V0TEdw0dKJrBng6PQdOp9nlt+x2OEArL1BK0idjmYPOw7OG7wRuyFul6ySijMPMPZDg+KCu4s5090d64C3beB5pO4GLL6ZE5hGiqo1ZAsTjoIxxE562iQviHEZY3w9Kc4vRZZMEBTBZMW6BWLlJoyKPg8fhkUjZiWGfD6layTQJpCJSj/FfHJx+wKNuD8yO0jAjAT8OGOgHWowNUjdBrl/OpOWxBoqx8OgG19KIGLdGp3vQqI+Jp3w92WpNi+eHYHRq2QIkFbfCQaPYW3y9EulgvRBotPiwiY7DirPhPx17zazdDfOG7PpuvuWfw/HSIWgOBkmAswL4zuEEcHQbd/a734pvuCjPq6xd6Jd4fG6aPg7IcLNmwaoYw0joj4xd5NVQsEviolA4PbloLIg4+86A+Mye2y5t9gg+Q492FyudfKBy+7k7497Fnumw1QHArYDpunssW+/C+pSAlLACLthejUN6+qUGhrdcvtsUHpmNCOwROTYdREIysa25A6kb05hjAvsyxypTPEHlMIjx2wEV1Wo8blhYePh56JdhzcgDzTF/yRdywYORyRWmdEzuuIqCWXXPpQ+jLTAyg2ptOiForYwLzlROVWJ2Kyl7TJcaPIKJtx+odX/mdiW+gxylV6shHEm7JI7/3SGhXjrycHNRQn45dNXi+lqcVcvM4fCMTAai4DRsPY+/rfW+cUSEwzIHiJNpEbOcZ1IbxXEDWYyA2e88F8JuZRFKoTJA7uD/oTZCFG9pZv1SPCEMnMqk89+mBO//oVji7IW/xoH7YukQ0AarTSjWXUkLN4LrjlkIDgcVE85kWxAIJ6KjzApv6cDzdjabjvHXOsCKeEeKm2lJGIgpkJmJvSsLYO6DQOE4RCQCmDelzOXTYKn3qLuFchDb7y8vpXKkzgaoGSi9EHCCaLfPt72JsSTIRbtwzDEaMeFDxO4UIMjGpMKwSZMLJch0FmpS+nqrmqfUFUg76xJoEYHsHmE16K/Uh4GQRq7R56uVu6qfmYEEefEjEaXI8IMaSdkMNSo9i9Vynn19xuyDk1POp1t/IEeamLFY5qn7hBxVSLin5fT3dKZ35svshhpFfDlb1EnSoKWSGhhOuiY0bPSft4QkrB+kjZrpwujBHBB2ksTwgBfkN+Cih292HGfiFapoSpYbqmkjqBvFWTzWigTNJdkCaMK+e5+vyrczV2XjIHY9SXIGIhqhKTqnfzEhrjjaICMlVIgIZYcANDUvVww3DoQlmiQ5TV+98OnbNeX6z6Duy73xjU6jbbpzzMlEUHTzjU702xoXfuwGl0JeshvPLsm47WpL8OBYIYJWjTVGbusbm4KeVtTMp/aGuo7GCjbYWrwBvYljRVYXVqk34T17bE031nRdgGDkZCo10OxkvNrriyA+Bz1RnMJUy01M+qZOqFQ4LqBVlpi82qlfrtvNFKYNMgJXAB4P2rDzk5rh37atwZuKKA03kx/1dGSvPi5rjc+ms0D20fcBzqVWaBTieKFBM22uTZf2wBacWS17D8HkBXc9hUx+2zRko2EbQweUV0dj7lnA1u/awpbuVosIbTyRco/adUaZk42cGWfBa2Tv8MAycCM5HUPgeoMcXfmy/l+XHdrVy/QyfVQhpa/XG509VItDPPFhA7ajs5iC3eXbCkTQy7DPJN6wm8IDRVqnEHmLMzSL2n90UxMvR/peoqkKblmMUkWz6uqLDbsxYZG/12Y8EeKbF2c2tb05/OTkipYCActOS33ZSBRUWLiDEFsUJ7CxhwRszFe5b3KhQhfgvcVWFnn5OxjHT3BhPFKVHxoiRtRKcSITKorF3XuwA9No35zOjvfojUZgIhPa3t2a7eG43z4vLma63Rh4NQmf5HotLGJHkgsdgcd4Ao0oH7IeOzOc9sb/i7Hw5tOfjwdGVVcHyI6EoLBNQ+3zGiT8c32Zlxn+YEA0t5pSvdRQH50mAIyvknfvFCrmKFqcjEPO0+rz6S6WzoULw1QMrKshjdLOMk0DFZauvnQxhLqdM3eA5ZaDeWr3YfaKgyM3x0LeHS+OO3BqM7Qlx/rijn0D+FbVXoS/KS1bZSUqf2sxbw1kEbYXJaDsCd5IRQRBl5HxPZEL6dkaWY5kHnQfqKn937FVT2sFrfaviRvQhg1fmgOH70Wj9HMmZ90d1Btv6y6gUa8lwTVf08rJ/MNKlsVjLRM6lbO7NmDCNCrGOwsJOSMs8a/MOu1dzB49mXq56jhSIEh91W0FhAIV700DIM9YLTMDfgNWVWvs7unrgN2dAtJ1Szjqex7FMTEnEfOrUjerAL7Ek9rvch36iL2OQeWA6o/bf2oYG2mfmNoBnueNwlAeybwz3YdhvQdJI4frDzXjbHU8wCIrhes1s0aeuOZ8vHbYaWjjois340ENfb3qeTooldVu/nAYCt749GWaSTVdv9807kgeIVhlAcsFAf+QEjHcvFYlEBLwtVixl5J43wWxU5BQpUXcv+H+F7OmXgfmClE1WrCcxpcNxMTPBcDTd0YEQtGmEKFK5ga7U79eJKPyb5wrSP5HzPBRQMYM4hU+VdzwImulXRiL39/UTFBNOy3UqYvrLPkTu4N9QBKhLXiwytRxQ3mCRJSr23Lf9QREJZ5OouZncEnTicP3j8YAJ/Y6j8x3ditHLqahzp4QXatJeYZpTSXdYee2e3lVqtBADE7JVGdKD3hwHE48FTmYnuFRLKHHlpfcB6hWFAZf4VAEXcYJgdxjKOa8aBn3FHrEcwjBF5A4YpiYSoCQia2Ei/Au5fy7s/4viNRHJ41RakhKHj0wH906uOGUujqeoItvJzhs8hDKgojzbtXn1PgErNFd3piazBgAE9cIsDYbgrquvonsjwuMyBZD0L6veI1EBMD1RfWfYsthDeTXM6H85NF8u9T5YbC7dlaywmyPg4jifbik4BKOpPSzqxWvzQED8FkyOFFpuMS4qq251WS9ZwAsSLMzqA39lkSl/ZeobRMijPbYqhfRVHhwmpVSv1Gfe8LZRPH5oEzmA83G04MQiogtHkIjMd0gfyO00JpUhZi3SRqGI/KtH927KcOD2sByxaEbz1IKrJR0Gc3/Jj3V0tPFmedx4JpMbMRP56DaUFHrbucvRpjGcj7EU/nWF4vxYFLQe4mUQcZdMXIIn0Gao0nxIJawiDHZX0Uy70inXjPx9MH+wVZFZ0qbsGtSXsb/k0hW7aJnp939SnygDHNmikb/HbLrUu1mMykzJ9xihSuNkmH0r9mFSaCfyf3B4Feu3wbt2XYu0pDM1PQibNBNtZsJTTz+ZtyOXGYAtQwkxJw2BvzQRY5jAZJgqXyZoxQbGmSET+s3wG8Kw0cPpQhxjzNbbvqzpxBXxymJlAqdmRFYXVVfmFXhmpya13baZ4RsbPMZYXdewhfHaSwoeeowltDnOLMrsPmbDAOVHvAYqz2GZ9jMBaBdtAGadDevVYFcSCbGVxjD21W8NVR2D2edZoO/8uD+NvlIjN92CRoYUGezTsCaLEueECPmCsva0ETZCnrRimIugylzbD9iGlpGXWG+vS+qaMiGLiqf26ixVXdF577z00Ns5THuXg7ojpZEaxBTiSasJ812gM5+MZfjPDd1+4RzryFowusEobAlGv+Pr4gIlcjqpvQIrvng8HvtT1yrDweBGYK4rs9PK4OrDi+4yhjl0YeTET+zhocYkoSNK/7XR515lkZW8Hcae0zTDuR1P8IDxma06K/n9u6HNFSTqizaIIbgexyEiLhlSIVKaKAzn/N486TTmI80IIhIFXfsyIkEKGvsXxyn1x4PiLj7wIbnvmmbfHhrEgbWHa9P1zTawjs91t8Hv1LqAmpmYNbZcKs0VGI70YR107DDpcJDZmfdb7mMGtnWPmiiPznPb5vVrmDV1ujIPVPqP4xCw8ogI0AG45rjglyc9PgxEk3J8jgcWHVT4KRLZTz/x1wRNcxBNX/xKDYc1VUCKFX7qnL6IGxEAg1jc/+L4sTod+2mPzjeXRb6zGSEv12r9RckVRKX/Zm/wox/kcuWRmoggFR6BWqxjA58DdCoYhZHsLLonx6tx6avLFd6xEIEAoNU+D9tc4T8Ob6XwMXdzS4li+BWwe2SR3lIowhpTLipLLziPnn797Pn57os4C87Pd1sCAJzlSRxsLr0BpLmPK5tl1QLPTZpRYoUUyGP/UTy9D0/q1qIoEg8MRdJVXqIwSCNhWqhJypfhYQ7HFM2nfU0iiwMgf+0erCudPCqDNUiTzG8fqi9r/jaRAXjinR0ffrcxHHZZixtORAEC3tbk/8FiC04XsFvjfFSKbFyl8PiqIljDmMeDuAGOFSwfyBBf+g94LhXJ5Lkidt84hdxPlHkeOMOsXuHeRshzCSyT5y8pFz9C4FJWEpbHJ8MnOKFxtPxihjFSHsNyqnoA9qKVsqqrilyuqrkwzOLEI0xa6vmPY7iVjRS66/WyAF4tlME4wZSRQ5XpvGlUBMRrCqMVSDcIYaYLGb0kD2AYtc3XXzVYB7fqJG4ftNXk4XjcD5FEKizI9lKxpbbS4PQVVYbCWCwiREKRTCH6Asyjae6Mb9qoEE9CAS/8LIuwEGJ8pdmCemi6FKYnWps76zubBUCu1E8TEBMwgR2RdE0Oci5mogTZNdVSN8BvRFSm32GKwIRe+nYRqwiiQgyqnMkMUmAcZyMTbbXHi7DZ3nUUDGCIU7AJOOYppsoGyAf2CE+H8yMoJDPDdmnc6FN0zBZJQgSOO8pJ3D9B5cvxNYCwzkA4DFW/wYCUukbJClhDAv5tb/72RtIe2gmVUbesiA3XNPIl5HUbtoUTL02lCCIpPL1sgXQ1MJ38Fp+HWvbua5w5k9KH74m3AJj+hGMknJwOkfqGxmv3Pn6/0xUrpr1EGVVm3WbK0TU6DHP9rmlGnkJJLkPlzySio2aIk/3ZbPnvRRq7LU8U2sp6o44VtglHzZh3CPCw1kv2AuqhFYblEErhgHMTGfQTF8GXS33eVUKWchqlokClxLiUYYjPhbLQXCaiPjhTQkWzHYnMnoGjxR62u7oH1ltl8UFkmZuMpQpXCnYlyuID0YFQbb0V9m8C6SXDuxKGvN7vffzjehy640lZmKlV/dfg7haoDphqV1ue1nZ6qg1up3pbLUUA8mhn0BDGVWVlX9Xec/Eq6zGmNzihEUlBN41DU/c7dREhNRJyVV66A1xNLSG5RhyoSSdFiAxt6FZxlhSFQd8EfIZdvlLrEQqIIcPY6kv/FctGofShX+s744RyJh0iDEtc8npkAJTeKQJzoyBfeqJLiDIqIZXK3EolqIUqogJWRF6YqjIssTZqYC5ivTnu9UIIaByoA02yriG0b7DMYtc9Bbf52RW4C4Dl954o/F0qUaQs3Ku3I1nOsBAhOLkw04mysKfEgq4aXDdqoYv/Gqjl4PLOSrBiklDVarFUlVeN95W8r2Pe16/kHVHegOZERtZrM+uheccSMMXUDSbgWWo8PN+wv/61KvaTCIffv4dP1mxxy1We257yOW95UFfj8iVj//PHaWqStJ33Zk+d5wS7EucVO9G9mZT79tEhYApwm68t42LukABqlGo7+Fa5L7QaWhgnq5rMJIi+Tgv46GY8BMP8U+tTRg8lkoV0nhG2FyZ+7Ttlz54xT+tdi3tKBMZcmbID0cfbTZ+1j7/qyRwHbKT3RyYEa7z8PLfD6uUS1R5OfTLKnG35Z+OUMyI0cE7SiIyPrq9vpcBCdJiKGE1lZmqjUSA51GwVwwoz1SGAE3z6piOPHPrnpn7RjruWaQwMS8TpuCVrxFks/tDVT7Rs88NMBc9hdzUhexb1pT+SSBxsF097LabEi3nTbJVgsmmAUMKdmnhj3yDM0gKpPILewDA6zMJQSMmEHqaYNPX7pwhACsdhOgemsqfm3wZiiQWUxtSZJf4qiKUz5iGhVyYzUYNY1AusP/vYsyzR3+9BOvEOhoA0PxivvSLyqWIVk6LIFE4xypNE8DbKqcueAAklzsdhOjImfIaAYTlxxh+2SucOEM8SQmj8pmESrRKgdTrPRrRUVfjTT21VJR7dZKR0vo3o25y/LUqnPFP1VdwCxBLq6x+9GoevLRuQmY5E/T5uK/DTURpmZaPU3iioQVoflvqFBQSg0ciaE+AuLOI86OwX+z72jJTLx7pbq3repydD/c0Kj3CpdFT1HwkUlIx18kUh3XoZzEjqkHczT4PK7mZyFn2iXfFdBMq2GYEgKe+dbg6To7iUY5icxN4QiSgLJqOJY7HpHpiU41tJkTsnXMKaDxgKfvUMhq2hIQz7j0HwSjrbiMjCVtkxVty6mQ7BFJQ53gtFqdei9+SzHj4V94B+3Dz92h9Mpq3x+LSbUIBvqx0sR7L0L/7FLnp/3Cij+mUtcljGsJ9uMVGTFeDm1EiTl3ts9y+6XzItRHLsl/vjJtgfN8TMiuufus9HmfAvq1T4W296M+g0aGZH9qgJSqftVEDj1k8hA4OyXcyK2mppk8MTzJre7l+0if2CSEOw6XtAEW0bOwPiwxoBOUvSzZP0Bmnic+nKlL+DbSj3PG2iokKWbFaJJq1loTqpFPiw9euaA83csynhkCjLyfmDcSQjqYpwAYIdSA2UKhnRiyrhsncayrAMqoR+lEQiWFJGZHTwQO2vWmvkfIL5k9IACyStI5gxw76OC/rt4rW+3RdXSLiSF6EmGcVFuycaPIrUOzV9vWd84LXp7ott+/jYdBB2ZVY7ldVfzooP7tLtmy3i8MnBoRUa4UpqrbD9gDUWKfBvcTkAtmIE1EMprD70u6/5J0gq56sx9e9jTcYgexais0DpweCunI+5f3DpIFjIU9Npm9H3uh8onr5COjeifpLZReED6fkPxiPApmCD/+kngqjMgTv2lQE0cZAjZli8vYx5awq4388gWF5JiB4+kr2mTM5Lhq3kBYWM7l2c1fUb2JQdYVNmcTUYPAgwVmCsyL9wuLkINX+6v1slE4f+W7Vb4VHnDR4JQvE2A614gyUNWVOMvgLGX1ZvWGkizw4ZtePSg3io1bdj2GMRXPzCCXk3XCHYxRGifhhcPJHU8em3SfTehgS/tTmdODQiksM04tAz9j460ZwDQGNJkqeiyGPLg6DTnXSyt7VQPFhobK6+n0zjSfdb3rRTOSaWQKG+mS4w5UzpjscrqIV8whjEcgyiliViUOcwGgUxJ6nQ8ty/UMw552SalHdN3ZlRKPCDRAViwqUcdBcinMiYSmRsIr5+tPtnpcNVd/2g04AWjiH8m3lWtDjcaVkeXBhSbWpcDhnhFw3qAHc4MB0h8kFw/bgRlmFOiBHzeZ9JtuDBJiiHTO0XRhpro8UcbE/kS9gTaEHSI2jbNw4SWhngh1GCw/AckhkkB8s1bFhDhDzNffwD9LCGOkJetWLidoo2pph/xalgpLGqCFQGqig12mPnxzCIs6zFgTAVcNvbOA2bA4CalHUpsGLPBrXzugerQsYhRQBdDOQCanV/N6SdJpg3icOBn+KH4/ZrXqbRv8T+JuLeUuYZe8q0XTO6iZAM1ma4bOFAdZhJSZfZTZ0ngPsEBkmBic8ZaQoRPj3nG3IZ6yCOGQciDjOqteNpOtQnMkKsiVHfrkmswthil1CVyCBBOA8qT+0J0hZsisJCljRuFAooypXvy/LN4k6g/J5kTs3tUNbTccvG8wHREaZOMOmW3H20xQ4HsHd8UEBesZeEmp3c/VwneLa1ERbKCuiBrDRpAl6Pi9P+8tIQ4mJPaEbF9E9GlM3lpIDQWsLkzAYQJTDdduA9EDOyjAqXAMgnvYOzpNbVluJy02LFDxiVIiJesr8Y9hjNL1AT3wBf9MB1/PnycmIhxQuMPmDnFK7mrKoLM66FsQvWI0I4ZTFIYMOonxr8/2FZPzVkhPdcqEOHU6TecpRuoyghF3NuLOKKIfgch4M08dlb2rXnZj4iuPZJ/DOMVTirz5kDvaqKQV7vxx0/nJcImZAlYWPZqK1amFZr35XUonabmEbTSBWHo/uBtXjUWyM8VU2CbDLgLEenWtmoBFrKfDpk4GWV3FwmoDPniSdQnsXakYcEgUzhrVsNIXH0lA7jGwnZtN8uzjLXsmWEZiwRzrL1hiBZ8CJatyaftQiyzLYCxKQCdTItHLbrUoeHJJFH4RbqnFlI1URRwuuEe9XiEypo9V/hQ06N75XJ7nMVfvz8ffTxs21NH6mR/mf1edY4PgrRVIPrQ5LZ6H+6ng0ee8ejElEdF6M4nTqO2ImA1IGxdMEhRfRRVABcSanydqIGHim0qO9gMyMXCP+J7wNjd544db5WbJzZ5QoZpewS42LXysvJ5cYllRsL3yjaVGA3zN4fPix+h2AvujueFxuiV6B1CNOB7c1Cx5IAYwhWgcXr7tjtaQk9L+rX+s5ktcLt1HdcJDCvfapieFiw5XyPl7fMrDoJOWTQPnNJ3rXn2gd3IuVYfoYjygcrRzwdPOR8Ab3gZ0xP6LO+M8qem3v1eWDTLr4+CiO6TNAYhP6EvW1arhoHdinJgZ4wEgiB5DGhROmvBw4nB/wSBE32KmTqhyO8RiGJQlJXxtETG3gIMP2hPjHwmoaPO0UQQjMOPh535AOibCcXdZxiV7T8ooQ1HWqpaPpHlQrcdgszbgjwa9tZGimDCYFHP1kLYCjQjqcwWZPPcsjQ9jth5Yq4DL5kLYkHKo1UWlgQREgzIHi0gk3NaYCzwQ7mlfNwJCB6mvp0vuybRddsju0eUE7alTnWcgcHzTvDPnKHvenp+8pSRpAgYqko1bGQw/5ru6e0OQM8FYiixNuhd4fO9clSQBy4v7R/KTdAJwqAClOdp0zGvNa6iF/Sf2vdgRHZc5kyGItkXFDfIgySomy/0jMDF8rpuDXOjxG/sbvRkIqlhUiOchEkUkxD9vSVR4lWRpjTUu/1caHn1orNo/ujM2otnyOdRoBqjYAe0tfGL4QOBUAq0pRydp3fw1/Ym2LpboqGP5jWvs/eOpnzF98rEUYlo6HYj/Oswq5BcUHS6ESZuOrnfMiX6ou4j1K497k0N/DNrGmEPOPUFNOZ4gKrkzPwDCN4/UKHSTIQA2CZoXGcExnCqQZbSWKZSuwI7Hproj5vfhwBsImWv3t+FKfCm7iZh6uk0nCLEMlBKBOPRqKv60i+mqmjmdIM4wdVgImNVUmd08+co9leJdJ/x+boLCTkYYvfW07OSBP9RoTfLdvvI6QSaTonZdg5UumwNKQ0fMBxa105RzvrYbM7du7dzsYk8JJzPFWcmNPRwsArj4jy1D/7qAAsLxIBYxngOBA/9M8efbMaKG96giPQ4cb7yhrEhQX9Ue0iZ9pHijWtHMiRMCUZw8OobH2OWAlymaXjquSLtPy65hU5CRUGpzBAlXRbNnxXNH4MF/opOB231LTBJmAP+Qz7xq9/3X8C67E3/7jiPoZxTufii5LYB5OcBFCVL/vraATEw8a5uuJgrfOBy7RRCe8oUsMG9eNGWb/ZIoDD7I+UYjmQ3T71u1cwpambKimCTgMSdNzCqzq7gX5Wu9vLyCdTcCw9x8Bw1vaHFcLImF7ZKJJCBrygO776SUFxbytOo2qxlqRj5UcjqGiqWaRfMzgdzx+YWwq8MSXd6bons6nIM/K4R8jku2G4bOEnf0MwtJHBLDwHrRmjjYOBA+Y2OkECS/Q5MKiiA5MLOrDIni3PyeU6+lWVYyP4ijvCpBLW28blCqh9kpi+EMiwwhky7wsZgU1JzB0c5SYr+vem7Kxar5q+Pe4HazlFYlx8wl+iSbwPvPHaB2tCFxbmVmJuB4bWJ2jvwpJC/iJvJEXIyUwZqLJ9rQ835Ga92s8TruT3HD6nXVuhS1eouQ9rs8w9X5TpalSjVbZ92y5TwbV+2rVecKYTI36dwstRNlY/0mhubiMiNhGldhkocQ3D162PENSy5KujDYfwGHc35H6PM2i60v6g+eqSE2JDKgYkbrlSCzOt6vjAzvR+atSweG4Q+FLIkgRj5qK3meYDqNCoKANX2TrPAuTmTZ5sBi5o3LGKnAVlTTeBcoTdiX8a7u1oNlL7WhknJaS0Vqfzrmn6ylwSL8E1mLSPEiNjEzoRU3cbhhFLEKUgBD2grMQTXB3zsdyqGmkWqOwc7mm3/qNil1M/zkjGQz7TCrsBxaVYlRRPrNiTE9f791gfYNavMMKjhALBc01cHRc+XwnIs0biXd0aQaMfZ8LKebiTNLOEWsgz+Akp9jr2VSHT8cdy6lzdROQ6avzsRMN2U25oDA0VZpowGfLZYUx8NaKN44wva4hN1FcBRdecAwjhjGBw7TiqZmuRk8bGxpkSu/bALqfC5DI2rB3myKdATPdtEEvGGx9Rg0baYxfF6gbIkkyXg9oxLf/OzuD7J4KZlDjzSu9r4dMyorAQIIPzRHv4Mngk8liHTz+P3ErK6dUYsdOIvOIwUlzFxkhqRNNu7AdV3CRPIUJ+7y5NsKSzDdiEnu/4n5zh9KyPJh38U/ywXxHNA0jgjVFITk08YyfW4S0yxtqTEzsDTl7b5pVOXmMpk4j5MWiu9HxYaIf7jrTuO0NJ81HQSucY7lf9Ul37YlJdm8+PNH+XhsLCqG4w4xZKA14bb0glmvKbVETdejmwOcyxKmeJKnv0mBYcnesrb8SUQd9kcadg3DBD0Jlvhe2O7WA5AbkqWqGVuKwdctlBwBHUsM128XBnmw4W0HNArOrPZ0LSsFYEQZ0ZZauygAsNuS9OTf0MJclNs9heiJKHDF0QYGVnUde81O3hTCLsm35/x3m07dtrY7IMt4/97/fHzfPS4cDWDiLVTjCgJa7qnpTkSsnDhJZWRKrEiEOvFc2M+sP2iBKv4A91v1MlahgNajIRsCC+ZCcgjwjUMsSH3tcxfMhsy1N4gwi7/X0tIbNAXxD+A6c3ygtm0sLq7wMIOUQp1+Qm0LFTIikxTpzIuxv5R0GgwQeV3L+vgVYYC4IiOW6JqBbV3Uf+I/mY04QKVsle14HVydZZ1Lqoj/0PNMLfJYQGLWH9bBFCH/49hNBfJoTQSf4OI/g7UdGMBDTj7xEareoXfGHycA6fiQHneJinD+er38DMcRBPxBINIfAiIh7xr/CHZ2EgynyGPjyMYQ3ICkxqfUSGqEyqSKFReY82HOWMjMWAL/7Z7pDfHZ+b3bQ//m90QVy80wUP+8vYCx+WynzA0AqXmLPdPDddJSgqUU0XKQhO0yut0LT8VrsyLzu3q8pRt6zE0pgGqJG97JEYDoH7uovipIeLWFu0GacMcB9WosXDBYc4aE9qEVgwV242zb5haSrmxsaTcOHqXDbH/eXlYKxt4NR+qffO8qYXrzz0x8WPqJdx3UBo5ceRsAopmi2p2J7fQRJa4QTGIvZ0Ofe/hPtSUYWDeqHv6muzh2u9rw+bhinDx40CLP7MAoHqiMUfD33TnY5wcg1Z9bvmBUYnNnVQyAXa8fi4aK71/sLBEzWpMR8PzaEHpPKk4umEfXjc13fyjYoodCmPCTaKI7PVxP2aHqLg3zgCMQv+nKfyjP/WKIh0iIJIfxGVJyzKYex/puh6h8wT3sXuWIOm5FofQO1eM2fqQErH/kRsw081SThhtLL4wv74ur8LMysQ4NHIPeOy9IQ8dMgLwTdIpJn2aXyEcUFyFaf6fB5gEqNP+a0ZyUhjoot2vQkv9flcgToHieFEo913wgPKWtMcOUHjUvcaHW9B2p3ghHK22wVCzAju2benRY05ML5Ue23298UDgCCaZFaF+0DaCuKgO2hluW8EWCBAj6o+qxgepM9u5LIi3qBNEI9MoxlUv0raFnDt9j+vdJ4g/mfYPx4F9D0q4bIsXPj8vQIW5m6OL9xQt3fvE0Kp3gteoL1cR8KJ8LsJrSt8sOQTUzGMnwf2u9EaWPe7Sp997oGqOrkB+ajgJO+aa3sEBZ1+hN3pV3o5/Th9NpeHQQAoBZqKvY9xiVtprxsOIwdutazgoTDUnxgozcvqYJ84PjxQMIQ6bxFboCgSO60CJ9PmDwDVq7/E64vbip/3gu0k50ODkCC6R0Y+pXbj7KFMBmieZFYvDP9BzCb38fw0PCXYep9wfmFm58O0g0foz+GItax9Y8mNparxWncEouJf6WaZ5QZV22AnafvNrhJJbjZL5NH8ZInMwr+vPr8bj4IqiBslpay8NX1yp+z4k0B9MqZZqafGNG611FkqzsnzjDYitBxWoQkNbHNTrBBRRiyQK7zNZzPHwXKMDZANsUCrB+DY4OCtPFBm4OYWUNnBkg5ydEeuu4lLLc6CfrBluvdIKwhhhFSqXedvoO1wjpePvbNzeY550VWxQHNVSqiSrrSsPcmkCCaCQguDd5bg8xkUeNmE4rF+bka2BtTKl8zlCBmnCa0NjCQiATBVUStQvklsaVPMIBPBocJoynJwASUljQA0v0YmwlQAeHNZeLaSn57EmHSZuvgUJd2xInXHIs0KfgUL1P7SnvuRzOI6EAKkIvLm2DgSOD1DSRQJPh4Wr/zjhmlekp2LzlXj2ekf6gMjIyDBuL9sKK4EnFctCABAYLH4V1jGKP6M8YwPLRGoj2em42vdbc8aSUms1hSawhEtXUNCTY8daK1xziQVAx3qIeaONw7IgmMO5fvO03ePP3MbB+3loBj4PI9nEyEkzMNEL6Jsu5yZ8NtbRYszr3P+q/eBMrALHzwvN5DJSAJ+pML/HKghaw1UO+bhcnU+d1isYgj7RkJKb3UQb9Odpu5OFWhTcrp9dhzhEEt/+ShejWuQ4cxQswlP+qaSqg2zVFMOqZitLYL93h/h5waZ1tkIyeBsMzG+eiZWnz1vEqRHwn1jIew4yYX0fORI/7hrL0VCkLksHrpNlj7Fv6lB/9FVDicjU/XIQBE6KhZqthBmPSdr4aOwt+WYSBQN6D4oJBPi9xok8XIycYkk9gKui4MvgYmt7jZKo67IGFzK0QwoXFXtHbTmqFqH8AJtK1uSnS9OdV4y58aqu411QMVd6eV4xQGUlVlHbOCouzrApEbt1W1DEl4cfq7yOj6S5f4JKRi5TBNgcWbM88sR2rCHBpdNis9cXE6a8BAdIqyJwnF7w4kHo1ZPLLU0smwnPPGfJ9s0xT+cK8PKQ/mpiSJFEGUCQgEpQW/JSB5bS6GhcdcD9c+kkAknIpTwQABDpJ4Ax47SKEYfqa14NOWmGR0b1UjgSA3qF1+V9QvZQB6NMCKee3A8kIn5Ubzas8KFQw2jhChvmVkz9UcTzPLKAI7PrB2ESdp79tj5ecqOMNI/1s+NP0hL4bh6fr5TiCk1H8+qJ5AWjRvPj6S7F9CFkDaMLeiIz31915oZjJvvnsYb+49s3mUQ6+U05NUeIEd07pvubNBnqo0Gm9CgEujcULWOB679Jr1ms8VNZzXKW6kQNY5XU8otiQ+rbuyb27ZaJ4+b56avlsS1WiT8/nf1g7Dz1GLm+LMb1BjHS9RF6b8kDBxPPJ9LUOtWHFlZfUXihYNURo0XmbPGS6IuLdB6yVjchRh7/P4djZexfpSlLwuqWkRuC+AC00LVkZjF7Jn2vtrLOCLx1v6o9pLZ7nfLrsTQoA1v7GZJ72vCjMFAf7ice1vRkpaqb2kF0sZ+8s2w829YKy/Xd2yVm2owTPoiye3DI1/aL1cyYm5mxASvI2n4IL88IyYIruWUTJozgqUUrKE4nA/i7se5kGzRLMkpeTC0flSbDrbgmG3BW/tiAjnyMtHGYwidsi145xGaQKkHRtLfOUStfwZBCSybm54sI7RdQDVnf1/U5PyBRMLxdfHYNV8uzWHTKu+OGTKt8oIvSRs3d/Ubkb1yJTnyeVgUHltaE868HKhzLNxDmiAlAff0tvmndhgreii81H1EtCsVfmOKBeINWNO/+HsunHUwz5wqPOyfSNbsIB7qGdbSk+s3SmP/sMJBHzQUMis5IkVnhHjNgdB8vPS9Ho/bfX3Yflv+0Ai7Ni+Dz9UosDPAd98RPYxtls9tV1+U/ryhf6e0sHqfTkqsNOWSv55W6lmzXXA9HDtEH4czESBCdvVsNfjD8fK0M1IrRkAZiyAXLMqDS87bK6+JzwEdMHpnmsyJJ+ZAJ2SZG+XNUo0yLtcg+EQBuRszNpyIcxH7V0AxSWpLktTWs+c5l+cHk8Q+Fbl/XRPFbh+AOT3LUdvhDD0YDfsBwiFFnBqk2bVf04HkwX9wJRvu5wpP+uxaz7lpnkjPidrRjX9jcRoTl52LJEhF4TQfZh+ZdqipSS2R8+vcm7dJ0A60FiveDGy6YUxaGQn1khcgX5/+kQYtm8VPWbKeKQIZPKX+hkp007TAFMU50mcx83vjf35kKMh8bKxrXHBUYhQVnkllXgw84SXNS6Xjh4ae3faRmBVxiCi2lFxX47r+r027p/AFOtrwQag9myemQSt3iyP24g/16YQnmFx8yId0ekE6DhZD6EU949xfQysKWZLkKl/ZH9s9jN6KIPBUf7k0LJYsHBTOvhr208t19RyUIiEpSYzsNPZYrGtMgS4rwcInJXZ5dGvkGGw2NR3FqS0ARaAh88Qhe24fzsIokOpBcXGq3BRpuyaEXxLALVWSku8fHLRiG4C1PUL55jXbmkPTPdkk3LYKYGypAOa4VajTZE6/2qsOrGZDkykZwCBORYD1WIRl9L4OIJ5VV5W09FW9vn1ABK2UJQHIJUmy2K2GpXsjWAgw/ZoQ4FDzx7oLJGRBh2qrAT6p2dfOhlZDJKIISpFzjjJVvDB07bVz/CXygP/c9bvjU1efdu0GNGdt84hzw/HARPHBaLvqjkel97VQgb2Px+5ZU7D8uelrJXzM1wsFaDFIV86k+YTJSLIrcGqdKP6ufnrR2oDnvrts+sU/ggsBu/bir5Ot6KNJSfFR7XR19/xxEOpSRM0fDVfsy4NywY450+uZlC61YnYZIBEDhh4sYg54ecL4sjseB1p6NID6vVWYaHLyTRldHta1TeZ8uFZEyn9uBnL4gRCKscsgNwmlRe7i4xnz9KAUmR1ss73C0BH6tK45WwfxfPbHHDXcOWe4s4x/+mlJrwOi4/DXvyYw8zyGlIF5Fw1Wf2m3gAxfyenonN0JT/zSbqGqetiu0Jw+sIdJToE9StWK1GtW7dabHPzVyxy8NXJykCaEnqP+RIddSfgIAVxF5CuJK86VOVHgI4ly4V/X7dabMDvHXsdqEXFknfuxPRfZeCXpfCcIEoDBMQiIcC0yHtFgHz4sfuiOp/oJLt+afKJ0JMcsCyC0ub/QxCE+w8N2sT2+HmB8Xj+ynapvT3pf+vBhQffDYd6eB5kGrOEEomj3u+Ol6VFWr479pOjJ96ZJBD53+G2tOt43Bkf9BG5DewAQv5OSXHq4bLVPu95e6wPVFv2geQkABCFViUEwVLj6Z6NIAkL740iYrWyrKEAMrSdPLodyw9loRQHRMkySY1NyIOB2w+innzrSgJhFRnfNvtp96KZQ1W7NmXxF5KHzu/UOFz/WMl9hvGNwj/Wgzz+J0HtbV/S7QboFvkQm3TGFVTbADDBA5thr3ksQGZ9qYsoii6Rqf6yTi+5yOKtYFRP7sfgM1Ty+UBIRF9hXFn39jPBR2DGZLctg6SQDVUerqxh312FlwCt0PiibxldICvfO3renfwAK1yUwSDLqIpUWi7VgEiI05fhnQDCTMIx8ldGaEOvUSkYz/W7f4NSn9qRj1zaHnvFA3BAMr+hw8gOEiE6EaMNxmggbOMW8kgc61wSdD+Dp2Ilvn6iCtF2tKe141MDcpHPm5gjSjtE1pPxu3AHHEwEuG7rIk5OqpoXAyGVTHw7HnjUU2ZBdL+gESzGqAOQGi8OxQzp8g937wXBHPTRw/9oiyHSX1TfVNFufxA032mR9mlJEsnMYy+4h4Ac939y58I26WquvVzylXIJEYJSslZIaLOB/39ZjS45P0mcYy4wA1n9hp02WvOd0zV6HQAXnoGN/MqINajPklR+9bI18LtvAhq7jKIgLakrjcTYHviJjYL4F0/qOHujx8FHjojLvhDYSVcPvS7wLySXSO4oQ54AZz3NgkceOsCCmYczGOD45EUdIVOg1212UXUGKIE6EZ/JOnFYV4tehjIb0onsyHGqYapceuOOz8oHSRkZ7EI9sePJh+6Zp16rvcKuqT6emtozYpAI8TCpwhBTjPKIzXa15t0G2Bbh64Wle9CiB5EqYSbSUAjwFvPrHOb4pE1YWAKtaoKGmoRldaxdBQcHwdcmBaT2RxJcBai0KKVVFRHSpyYCVilQZqch+YRlQA5CJHN8jpPcIExQSwSSgP2AJdfo9wk1SzpfwXki224Bgb4xgjVIvh1iGkFoP8jSgXV0rm0RZMD1HIEUxX+bMe1H2Mjb6B7lmxISeBspaEWbBWivTFQGuTb8oe7aNRAi8UJUHYX2YEoV7Eg1tJouAGadAKCJFMp/7z9/ySU3eLcqU/UN9wKzxBZUe8NBE+O2a3zSD5zr5pW9GY06/V5jTgAKLHLWQZv/HChWCmQsJ8vfG2iRzsiZBnn7o80QFCLKgEwsFhtlQWBQk700W20emva24EzK4FqYag/VJHfVqCrWD0btb9M3L6djVXbu/L3btdtscgEPcWitAkUxYgpSSDFrY17KoCKjNPNYtxmd3n+Jjp0oZjBUeuIXR1lk2Fa5gdAS1/2gIIHsk4P6Rt+J8wImdMb2E5REoAlEEdxICfxvRYxypN/DnAkSTy3xa+I54xPg1na/s0yVnSP/yKdOFKu687+lbOuT++tf0+ycSRjOHd20ctNTvnLU63zp8P2+farXfWYQO6sPq7aP9KW3btIntGDMS3Dn3QOQO839NW7MIv0I+MIq/kOhO/t7+EGIoBKFIS63EsQ5FFCVBKEqsQSF0V8KQl3AkTsOQfpb8M8vU30mIS0aGO7g7D5xlIYTzNAhFFullKRRRXKBEEB2GGExuiXgozNQvWaTKLMIwyIWcK5NfPCsT7690Qb19T1veX+dqU0apjGWWp1kW51Li3fMkC8syyuKwjOPUbJoiCkJRpJIqmiQzTSMT/pnEuuKoZ2K2Tb8ORZYkWSaDUMgkKcNsvqWkTGScJbFMiiwNqVvyLM+zNEvjosyLLJZDG4YJOrLE4h5isTKrplpMqt6SUrUgqpiKyKlZFhUpvpdZlKRSt+e4WU6rWYZxIpMoT/IoTsowRj2LJIzjPC2KOJJxUXpGakmnZx5esjDqsjYqF2dmx0dmP6OWeZxGNI5klmdRMtZSb0zTjk7LJEvLMo6KMI8hwIeeTMM0jcKsiBOZm7VEyCO8VjHXUo/7yBj/VNvS+KKYVDINkzRFJaM4j4tfUEmZ5TLO0qiIkyROogTDLc+TNEpkUURFHJZ5YgxHSfMm4XkjY1UXaVd2aOKQGtLp7lwWaSq5jjKJ3hmIWRaVZSaTLCzKMI1UtaIkj6K0SMIkjaRRLfRLiY1fDbpxJMrC6FQ9W9a6/3NRuJXLyzyiyiVFGr5TuVQWYSbTLJRZViaSpmhYpmEY5WFcRCWddofUMane4VAUYju35kluTNm1mkZDk2YidWZKmaUl1S6O0zJ/Z7VL0zKOS4lmS8Ms5mFXlGFURmmcJEVqdCgOkqEoSu5QjDKj6XTl3LGY0ix2Wy6Niwz9EKZFJrNfMovzKI+yNIxDKWWUldTFWYquyvMiLfIwNro4jamVVR/nukpy3A70gjN0dykwjcw6RlGSJbTkx7Eaet+YHnlcSBklMs9LmUY5t2VRZFmalbFMQmuxjlNjRZRyptnWenqs9aQuMWnNShZhUlBBYVEmBS+HP1M9T+L2iThw/vrVpsXwCLM0loUMszLOElq28iKXWRwVMi0wn/JxHc9oTmcZj8/IqbVu2dL4OxGxOzCjsKTFMQ5xbv1G52MTLONUyjIJwySKCtrl8jRNZBlmeZhhlI47DZgX0C7crpFZk7VeK9e67mu9MMlJJbOkoB6ScVyU5bd6H5WM4zLDkiOjOCxovyvQenlWRmVY5HGWDJWUEWkBy5I7P7SXRj1gI6n7PqK10Z1ERRTSgUCGiQznlh/s33mWY2FL0ViZpFqhUkVUFGWRxFGeGps0eqXI1LSxzg+ytJdGfcYKufXcZTvMYzoQhKVMi2S+amkSZXlWljKXaR7RSa+QUVTIMkyiJCySeBx3UcpVy2dW7SgxZogefUNdY5G7q3bMOxOmjMzn65bHRZwUSZLLLM9DnspxVGZhlhRZXiayGOsm05jW7HxYbYy6xWqQDaMtsba70j03hJnakqMoDr89NWSYx0UZZmGahZnkU1aRxGEWF3mSShnmiTF5MTPKXHWvOXfNlVsOo07S7HWrmCZpntOow4LxC6qYJ0mZpmFZZlkoc9oAy1DKQmZlXBZRlubR2M+RpPUld+qYOsew3OzibNLFZVHEtL3kYZTw8Pv55zn/am16V3H/rQ9PKkrS9IESyvOoNLlhOV/8iXCepz193Zz7+mHfnndG/Ormvm8P267d1HsYgV8CwsN2ZFpre3iF8EX7ABgXW4IZHKFK6er2DORYexpFrzb1y0N7eVkaxsbARgLWw2/PLpFVxbc4hzV/7h5Onn7rJn4SfBensEo4cmI5R38zc9Mm6BHu2s5lHbZpunjbVs++eVHux+V4fVZhCtoy7GgE1DZvKSwjsOuoIlSxgPflMjM5hXWAv+Lf4sa5zRYy0fyG4fnm3wLU18c/AdXDcxycJEnAaVX+r/wIjAv8hO0QbZ921ruk0GYpzVor3RR4+geFlMcOQaevu6Zj3yG5+4NF310Oz2TNJYMOHBGLF9D2mM4+oOERJUMPkpX33NMIX7wgbBW+CkQOn5tFDdYu9kWdXbbvdlvFIiscBBoCpmwPEVnSTI0r7fxn4/No0QGLSVpMuwsvYbdQieh0O6kyYxFunZz9Z47kVajMflfz63LgzzvOInhU6z0ZccAHpjUIB6e2OVGUxuqxe572P5SXOS/L0aI+4h9k2ckmEdfXZk/BqwgoVOlVjr5uMWLkRcFEGcWJnHx4QVN1+EARCWVGzzBGSeVkM0WxO0k9G3BdPNNL/IyRAb7CwQkHEaAx+PxUtwcOPSfsFa1qxxO+GfzEVBLyqZbntQ03SkTst6CxlgUWlKxUAZURPtU6szncHIUzVZs781Ag3wD/DKwx4kYukMzHpwR5TONVc28s8GX/igA2cqacFW9rIoJCeMAZ2DnJyF9ScnFXUiwalR6nwj+Lu/EI5c1QdjPvDJzoCWVO2l1GC/+PdquxvvsLthgli0SrPikoGpwIo5/m8+VAbDNnCze36WpEIdAmxoTBCgvES8Trrt03LKXLIewnNfrOwkW+MHqWQgMRD8xYevGABgjO4wxkxxSg5iqcivAubAUDkDUqSMpD8ZSK26StaF90H41lKYI8UiognL14qK0HNzto0tjPZUR4X5J8SAqK+IeuEU+dW6YhyGNVV4ogLQh6m8U+8hcPnRs9gS00Ud8yMT+XciduK1vrRG9cLeItykRlSc3BCbu1YVQdmF7aU1MxJMhPSkFQPG69p5XIpM9D8YHwwappnlbt1mFpuXTnpuLMViAF8Jdczzc1hBF51rW9w5a20QwFnIE3Sp/rQOL68EzEb0hrjOLfd9hEyON4VuiYYbUQi78cmi+Xeg9O98v/39q39rhuZNf+FcEfcsUSVUd8ivSxPJjxJDcDOJiBPcl8uAkCtsRWc1ot6VBiq9Vj//dgrV1FFh9tx8DNID5qifVgPXbt2o+1DjukwmCxHou6duI+xdHP5hnxXgEDo27OEhrBKos3qmsGRm0UBANMIhmpmklEZnTef5HkhLzd69CNZjBjeCjBmrJCgCxy0g02NTAZZCjHNEzwiG44RkuW7s8s0cxA+43gwndDZ0gan1CAF42UYTrk8DQ8XbszE5pVnIzPzAcgX2x0EpN/x8FDNmFj8Nya0Gt2EkndnmKp/psXr0g/lPaWhgIoin283tTzDyUOMBOCjofgJETyJRLAxo+fD8XRrPC7Aoafmaeb0tGaKH5m3YLbz0zojRBqMu43CUsfLV/EfMjqZQujxTsEvod9EGRNVr6QTcLMLbNQW6USD8aZz0EbLBIs2u8aG9EO0PJoLQzA18GYtgxaJUEHY0DzZVOPkpTL3YYqZJJ3uLYr+m5QfylPRu+JXYi9Y9pDdeA066fBBCCqSu27D4IP3Xw+YAuwobvkb4hMXTKCPAhGZCfF1azxMGRIv22AqfXuxpFM9bq6eh8B1b0vQbAuixRVymYZhWI3xw355qJIoPZWqXIiJyy0RX2UbqVIQy2uJdONZW0hHzfsdaXNSnFhBQWAEJ5cYyWLgKuEK0ia+Miq8Hw0M4l3BeiLPFEUAfJfhnuwJ59t3hhioxm5GCeKe3XJKTezCZQ25keOn0esNrfsxE+ZskvU/IjXUpuDDervRPifjyUD5eSOapmen+8+I60eS2TWz8Bxfum4g6hv6P4LXzvBwSFbZb57WHSEchQbSpI6AGKRRjIgI6zXcrMtziYePg8VDmHPeRubJQEytQjCMcglqSRZ6MwMus12yCNhG0sRkHYAPR4vLxO1BczkWDNCwTMzJw+PnMfrxGefBGoXMzfVPUSimVCAIOezALLJA/XeU07OxW6cExTaNOFqx9B0owMUQ3xDwIGEnYbAjPMdPgXtaVgsdCAb+n2CQrAHs4YYg3Ua+C8F2cgVTqGlDngvwgpepaEs1AXxArmD+gPKjfRyulx6jHKMYiDmeWQ3Ugj3esTIEjDqYacCIReQNbJbotju21DEhgDUcrDd0WZD+OCjWZNmkDoizOEWJPvssfSE3U0B8NxJAn4BKNdDDVx3Eyv10IVOPZnwXeHn6pt6pH4nBPRyPZkL+44BnsYgJSrNrDa4TAy0kiDOawMtvg23RaZ6tX96ODV1P/K2qY9AgSre5pB4JPGRRdi7i8dYd8DE6938KIp/PBc2ovBN1b6xXfS1e7mWiLrcFTJKc7rWPhhoBe3UyPrbWMP/oHxCPPM1dG5pRu8HmV9PJWDZ+VPNBE3MPSH8pLKLXMqWXXqq5eVo9vYMeypvKljpka622wjCUJoo2zrR+FiW8clCWfXOy/fFQVm2Yaanbd9IgQCwNPZleySRencoBk0T994hAwPMX0/H0t0fzAkLk152WQQiQOzHAJ4ENuypBwLoDmB5n48kSgUJ4zpVZowgCyzxYz3S+R2itRsBWQWW3kjcdWxracVN22v7QbHVhZHDMVm9NCznFLtsoxPI0vvJPWvr82VpEyaWqjwWtUgWr7fd5ZRLU2ULBHr5PiV9Icd0Ao7PIBDAWsm2iiLVYicETASTMwi6xEQ1CJMLcoZlRZ5tFBUo0S7WdppvC9B5Uuq8LUFpax5YcBk5tbcBxweCvl6fauSSyeHL65Se/bG+z+qKsDXPBgPDyB0A/5WdCUBYk69MEJ6VL9XlUp2OevZdIbgZAoFh0o6r45FWBYIxno6z89PpWF4GZ/ljP/AbeOdZ4Mv5coNxc2Hu9Qqm3wF2tIRuyXUDO34eJnqZaqHRGShxZfGyEZ5PntCP3H64eWVBj3bHat2AsJ4DiEOakeBZ6kC8F1udx1Oo2SbjoRT4SYFsko2SQ4AYnbYKay2UPKJhuxUIJDA++ZQTspwtIvK63XGeWcMjSPADAtWgEK7yyB6fqzQTvYSg+EbjIzOiok4pBFMcl/GiJK+7Thh8uk6w0M4KJMOHBbvZL2GhlKlQ5bniIzjdMypEZux7kx4wccZe0gYI3biYOkoyrhUhk2A7JXmN/NM1VKkgZoB2J0fNUdjuf9Znd2YI4UFW30tx9nyGmykBrrB6wSBF//vTzZfc0T1PVVFq9Oy7Gpvl8XSoij1z7YvZpTwXRG8srlcAbexmL+XlqSMZNw9/gAw6hmOApbwl1XgtD76j/0+AxzKDnHn5ROZKEFgLAlFgWBvshgWqdA9SAHn+dgyHXR+oQYdxqubEBJ1AnC02/GWvEp2tmYotvGCBui6iQCv+Wk+hiMFsW3g+Hi+8oefF8HkAwxZbPCBoX/HYHSgmAPLN+4Cv495jKH/Vd/+V3OTkmHhTsFJGqXobZHYfHv8ARRr7DSc51rh5AeELCAP1Nsysu39qy03QHTTe4m3QDOXoIJUsZWTxgIvg8lTxxBTaY1zoU9MfaglZYLQMkPnpLIk4/4sgN6P+4PV2HkFgeznpib1drPJWa4B7JWXoNmKzeIlGLxT/21bIuiAYU0owvhEV/jf3ATcZnJWQXlrk+12JtTaMVIcynyUeoDKn4NRZoW9Da1PhDVDcOP0d/S/VsYSLoWaeOFPlcBxYPxawauyBdm4Ol5LG8aqmf/FiwTZOvLryRAWjHgwiJrmtNYUD1LB6OJRM03OApx7qsnwvO7FwKSCc9/8rxOARWEVHBX1xACt+kbtyCB/nd8w1UQIIXHgihhHJDYDikFASB3hkZZC2M4KFjp42RMiNuo2gU98AnRokH0GnMvFQX5c6jUA1Qc9UQ8vQEre05xEQ1uk2zCNLeoZXtozHvoHd9QNAz477uSFoJzTEANbThjg18g+C7kP1PA4UPyJi2fqtkfyG5PFG8QpjGb8upGbBm41w+IR5ZrUO1fyZat0EjileQAn1Msd+1IuRCZr86mnQHwrXs/wLVKF2+bxvVp/fv4k+v09xQD6aBfT+q9Sbx90C77gggI5AST0Kt55PFnVCtFsk3MWjx/MZ0pROgSV4Dz0giZ1uI8Y3sg/bq4bhECN5CdhZggjtAJZfbTV80/2ORkDVuTxtbJa8S5zLX1wWSES2iKO2JR3clYLiYuYGzkbi5SIOVYGrNVWPPnxGFkIAHDiLv3s+10ixL0Eg4w1BzKTp5fZ08IxIDzL1TFgpqi5BLpTL02kYHXYDrv5/K57L38Ijf/kQ8waK+Sj9jMSJn27+GAC1dn0LGaww/pB2B6nZGxKtDlm3L6PM0DD2+XyXSB1FAJFNzdcD39jpdn0aVpEnydTDW2hx/ZgAkHjE0RDDHJRRxaHLTHApakkuQV+dKBz9gp2Rnu0vdZgtWU6W5gJjpXDtaPnur8BKBTcMAsPyX4axMG6K7dNptAuyXLXtOOvMvInsiK7Rttga1keEsYcOX+ClOC9sEQHKSjqIQLQuryF1Kx1P0Yc9HE6nl03/LaGnoq0g8xamsOhzSTAg/DOjiYiIFlkWaF3XxcUT/FKoiwEOr+sEEi6JvdZdMmRmqid8NHu2QN29OIbGYCroIAhwLOQd/BEfEEP8l2VnLmmBSVr4KbISpkgH4/0jVlxxFHdsdQAcBXeShY2KzYES5+q6YOLRQrAgBK5AIEnWWr15YxTdzto7P8t9uk+k3h3ZJp1ktKRAdtmz3OKeno1TlYrj/mBUUIGCSpJFoJf3AZgr0ZZcKCjFgh2CuAAN4s6NGZ1IGX5s5bwpGQK4HeBFqFvv5Z+HYSYVsJg45li3NNu+WEv2WrFa13LSg0jKI19n6wAAmmtPQJGupzPpggIBOCIWlKjfFqw41d4QIMbcqDl+Okm9Xrkw1+yALIzPw5S6P8K6y+sYzcV1+XgQVDjQW80eykdrBnbQHSpQFFS7WWsxlqveqXhx1sWXDhksjNwFYf2vUGqw0YMotNehWM1Rix5f8qAEb0Cxt/vQPTzHM0tSbQFx82NwaxGiwBxTRuqvNZDRk8jIFxcIycLlsCUlLsIsIuAkLRwB/2Sv35xbg/Fk5eZq8aYiaAnyB/qpEFnTjwhzBljy+KGsm3sCbfBOjj0LMNrGxDYxfgaxNUVt2SD6sDQbSQ//0tGlVY8O5sG3TPntoRdFDKfb2LBOYtt88cUIEwkXTovfHVthCnjv8d4CrBkPVjk7gVUVAOzEd/7272JJmr+M4gkG9zCk5ffuriumYK8Cv3sfeL9OtwFqkRFFaT5AaRKHycYIsr5coQGjW9XyqFna8APAwaUNJOntPr6piIsKS86IMJyWAoUrFo29AZKOzJubeK0ws7dSCjsVrPWwasHi68nQzNe5f/d6e73zSrz0Y0hSH2ZvM1ysbJIn3Jz6eGxJIrVYp/EAxFkA1HpXezqd497VPoCsi/KQv3g+X/9uzAkIMcunOBi+r14eRkgeq8xvIRpgivj15dAfkafyRXZolivbSJ+PBdZog4ByO/6fiwF8a4lUiL9MCI0LfW4GLxdfGXRdZ+kaD/m6bapnqwRGXp5Cge2bd2OfgcGJsTvtuWa4RN6nN4ZMgo936+W9Uo6RwL3FhUWFN4UncTLoLJ48njJErwI3MIkys0LGR1IQMATRU0TQRHW0U2Xty3q/CshsBSAChYtzWcNYKMqPOPQF/d7yKnUwxJSMLvJ1ZxIEzzz0Jv1GEqooGOgMg9A1V3HIAegY59aqhWQi2JWoNeh6eMWri3t3/ubAb00AnyaDZXAHI6MAwvYEJXDcjcfi2J5OiB/0COfnqbn0zwQXKajrODA9o8Sm1hY3vOTVxV3NH4sjbS1dxSD7JZykmaN4YpKGIIofTHsYaj+MNSGRCDwYm7f8pbp/7q2ytokWik6ka0uSvrwqZP14fig446ucwHRRJFFWpjlXcv3sJvaHaU/Ox+LUH2koSa79DHGu8NvIQX4biVoEyRn9IjJP1UR/6LsdQoLXi4LhiSVijlYRmxWvPYGIlm/2E5wBl+YI9etZwn7iQPFJIHzG0uaN93N+Ww9x9E/V4bvT4VT3pHAkMBGwLrRSOM98HTOwA5ggtk1lPww7RSAqWUMYBrVOnZOobbUPGdmSQeeeEGWyyw+qJRmF/iThT8WIW8kElw+0NagGMNvlHpHQRyNX78uNlGQkYU+T+1j0DHHmW+LUNGhpOk10YOipcKXt1gPMG9qkz2+9kNmRSdq7m6k1vlpYbSk1uSU65k47qn4XlpQIbAbjGT9AYrH+HzbFsBEqNH4cav8CbNAuOpJwKIHUhus4vYsyKXHGKfOvvwJDee72KaNqrh4ipwk9ulp7ncIcQzgo2l24kGVmxqrZxPwgEsUQ9JVlj1zhVtQvJiWpLg9lcenISztQyQH1F0hOrk+dlYHujGDQH3s3R3DUpUMatdbXFKD1AQ5lwRlNAqDWr/IBbh/SpDOArY/M3OcOgVTa8MO1CLd1MBjwVj42ULnDnBZec5LEayWvw5AP8YGIDupNmUbEtfi9CezLhQZXaooCmZsRVuvCRWfFynUqodRfc60IGQFdL47BoY8ISpAmRk7PXk5N58/fNkhlARoZkAdbODk9+xNO/ttp1oDuwma/YbFeZueyPMyKG5IFLM4ZFQcQQlit4AiI7BtJoyXuT7Q3h4yxLp5Lh/UVzVsPyOE0IEoEbuRGGNvTQO1oXungkS2KeJYgDjiLzAOIdUXBBeqjp525Iil/XjKWHT8PYcW3h+L2XXP9DVxSPiqEgjm0kRY0f4YZrmqpAoXaEn6DrT4U50s5wgYGi1oa9miZ+HEUl1o3l6fOylbAxAr8I5x9adQzNzGBwyVsMraY2GQnkafpPAjdkkSHlqWJdXTJLus+cJikchwKg+ntPJxk2kcs98IEED0gIPmDZAy3jQgGrFUCg8WheNDvN9iABvkOtVy88PtecdDCVMIu9iYsl8F63fW+ZYE5Vtvn2Utxnh1OyLy0EakNImb+3FwFHhGcmbIVts8UcW09+7p4Ly8SM29i1HwiScNU8FLsj9Xj3XIhoj9sihvgLPGx+pfNiKnPoFYX1C1SmO9xFJ4JBMhhvQqAG4b/6jwwZsCzBkFTuB5Nr2QUdEoYK2sR58H7Pppfxp9MlggjkHdJsg4r1vV+YH+XiykD9PkAc+IIYd3GkvKGJhFvmZIC07jkgqFOzSloI0VWKSKrbIi1FDdKMWQrW9pPAFG3ln54jDtv740xICLaqjNWyFNZHvTsewReirEHQg4xoBJrNXsp6mcno6rH0co0qqe6RDIVsqx8yEoCmIPz24aTDJJTjDXvuP+/Xc6RxEtoaBFrShwVrnXfLvzQ1PVl8HSqQ3k6CFK9aOvU90G4xbl6Kw8GkXUFJLVHxn0htbd7sudz/m2MrQGQuriif4GrFZJ6UxlKTTCk/W4Z6DG3ZrExIjyK6Y/hgQFWs1zh4/DmsCHapZX6Sa8I5OG4yBV34H50BhOTw9AvhqYOYNRFkf8wctc+Pl7K6wbSOcwze+jgujLRXnXu5LkUNJh2gWvosQkr1/o+6FyKbRHnvpQd46GZ1I5BG1CbADYOD82oFfibZMYmPEiJnMK+jkLi0WTj28AF0OGSVoTQOuOKWa0ze63P15Azy0TL4Iyo2Zjxy5dVc1MdTJ6RE+kWrHO6pkatg/xvJyvJWfKypLovQODkbIk3pdOvuz/fh5OEAZc6udF0LfXJHw9fy7/7KR6vH5rjKCIS4W1poqSrjFY156Q3ouFsrn1/KQxTa8Z/yZl3o/1XTsuRAa9CzKM5D4WSZ7XKF3Np136RLuZ8Pft3OL4Qbp83woTVKm5cAbKR0Irirvk8JEIWnbEuDWpgixXYC1ltHih/kIzlaKZ6QPNGLRPh6ue6Igby4xWJrsL7/UKpjLD3a3W8z66n+mgO6MElpChEzK1jxUZ9OKaMtON7jq4MiO36mwULXK2AMR6G8rqeRN0prlbERuIQQ+yhGd4AKRSH03XCIs+cRtYI0jwALJgaMcEM87JrwwZh/wCCB7Y0XGTFmQZu6f6y7e8I3ff6Y9VHZV4WhV8U/tUN+WxFABP7d2PTb5AtisJvW/kFc8V8X5wFITijFXAlXL0rhMLwbZmqWxSjITfJgRZi2g4X2t0X574Mllfg16bLQ1Esel1fZqaqKPAyYW4rHe33GuzCDGYPFbeHZ26B68DMzaiMhC/vi/PSdtm4qGKpQbyh2KnjfV49tJ40qUdGDCC/2VoVBVPI191S8JR5sc/jW/Yz7md9oRHQ6U89DO2LGiYZydMHhp1D6Uz3QjqJzWSuaVrF9NmuqLbxIQVmsXfWhDM6ATkjUzsoUnMQL9xahzINkOg2X8ydfR4W02vgkRa9bpN8sqpOkjgreUyeKCHmiNLOwm6D4r6fB4oSbHRwMb7lynwx97AKU55VI59QQV69lF5MY6MBXwGNHYEWxUEYdT3F/gysjtui3vQYhnJx+Sxs4hRhZGmBTA1bo3O2objDxWmtb5Lq5Sl0D+7wXMg8Gd9wdcnYpXzH0iLLlzHz4RqJqnNA9wc0cOGQ6s7u4dHdM79ti9rnNPd+NxQNazPTznqCQ8pTaaBHfNKrYGpzI+EQKFvYWrEygrE/sDBz9DI54xarObZXjxRJHXFMRS3xfGQlDtYEalEbshrGSZtPFqXdwZ9L8seE9PmhetlIJI5JEBGST7P/R7pz9dp54il3EZhm9pnZVrSw98Rtn4rV2GAPSMmTCu12UoZnPcg5/+JiWEd26KanES/vP5QOOMjQkvlQ1iaXEztgnaorExfaRgMdMtuRrz/R6xFDktgEPLPQbN0RZXav7v5kI4G4m2v63dZMnkLyQVs5N3W4Hs6xOHyqFzG0z7Fn2B53qxVL6Il9LTO54wpk9vbFWQVxTkv3ap0udCiCwfv1SiYM6UawqrrYG06hNOK+9ljFB/LytTif3NUkANWS4cUX6o9f8YLDa8IBwdZvnurgf0xPWUKxGfIGI71mZd/T0IAmcnmvLX1xK4L7VVmnqit8EBaAUqkQQYrlgVYBEcNCmm6k0VjlLi5P/ZeHyw+g+WPxEvXly8Cxhppo6TYHHA3eVrrqeJVgO31QGJLTfacI74QTt38MwJix2NiRjFJYCIxJ2RtFG31/AlgTOnBhkEtnw4W116yFGUGRjCIOZA3kpyJtyeGi+ffjoXo2TmI8dxf8mJatrQAbbmtjpsUEbnohAtjXzLqa5EoP8t9kWIg1IuSMbSHT6tfMCxIVHbkeNHyN/yBOWq++5sdAJ79bSq1f90ywbcakCan/u9Ipk7gCRfizMdB3Lw4bSVsITgzU89cQMbT1PU+EyFvDwdOE1aDl5/npp2Jffkv76AfR9s+4/wV6Wb6d58tIx6oXLU5r4qmu9pUJhHSud09ytwOe2dOQgP502Ugp8c5AQYDhOojUsydB3irWGZzSnkIP/BmihGGajfEEvgIJQoLeTPRotzkvz6eL+76SybPzgGweffSyl3N13IATO8oXqHkeQfdOtRtML2BFXfoRykgGEj+NFYXH0t5DMsSxmoD7kRzI06lA/HMFVZV5tXFooz0heKrjoEu0R0u35F0Lz3fTlwpQfiF9SY7yZMHI9OdBEOa1LGqxALI+A4wkVvtRWgIsFhIYhWeZ2w7POj6/2X+hjOYK1ep3tpxRcvK9JkI4z+1gpRgsf1gbmuQdaM4qx0FmrrU3TonwRUw45xSWthVbY+ah4Z1Pc9Mtc+WCRxSN7D+gfEZJpndJaMVO5R0D1c+jmN2O8lBcKGtD9ipcGupK+pUBTgwpc6/eNCV264U0LuJInJDI5YNEd8sMHb9SwlBUB2EsJZQOo1/3IQpCwlqcCrjKBHIRpNmczpPO3dB5xRDl8kNzeZp2i4FM7l+Lh+q62bSZeBD99UtxQKNDGkrjYmt/Mb5K0cRKnBA/bsujSWxoXm0z0ugGt1F8nPd8ImfZO3MK4W+Z8bJsXvXb1/iP13L5Nq9D/KNdhRse7id9r4uNfZchQjjScMfHvmsdxyD8YbNZtQOwq17UBaaq/V9OO3cYzJOB/uknO2xhr1Sb2TEs9M0m6j34AKr5iRHGb+2U9Ye5OVaAG5XBbn48g2Sx+9b4yP+0P1aIZf2MEkaS3f5MiT/3/tFNI3gAvwOdB8JicEHKsGeBh/z5567gj4jx7co1f63K+psQh2EY5l/LnxH+jNLkax2vA7fwD8W1nCqLaEWnLNKZ4SlwSv7+rboY77IBO3WSo5hKEGhzZn+z0q6rwTRGg8ZchysmfyBXVGhHch0i2i5MxIgQJr5ZXR4nYUGe0bk8G0QWFhWwR0t82f1p0Lhth/9YHoq7LPqd22FhM6Ok3um3pXmzXbv2rAM8DiSbDr8spBBuULFQptpfPEbBmZ/lH+mGM2Gnx6sZubd26IXj/A3Jr26fq8u2pRDvPUnyRv/s8XEBqbkx+dhlHBd3pgXg4utY8fFByvIZceKLR/WI030ZavXodfnLP//nkemfwDA8g/nuYnM+X06v8MsS40sb7AQopFBzHzusxCfgGhTHHesp365UhBnF0MHT1cVdfL6z6rirXqsd1ONDedxfnwTxxTDzCq/jA5Vmdyu0TLsy01Xdxj0g4cxAyp5OL+bjtrnaoYpnr5tfHBcnk9tkd9mRZRZ3Eqn5q35vg/vN8sKbMVX6i7+ravcXWXjyk6gmVa3v/hL/mKQUm+iMkxFKSRKrV/2mKHTxFt0zxHtlY5/mpGQURzdfWwI1X/V7r9LivjGLUXryqfaU+YKgHs5ycYTztrn6Os8z/xUXTxj6FzoU+OLmh/K1RAYSWDoX6OPiVd8VsGi4d9W8LngIJsosbQAKfPlUe2OEnBBu53jNWEO+lWf3M0Wr8W9QwPYOMjMxzauZpQiYG9druRMrnkGcaf0ux4tB5NiIcMI5YMXztzr5p3+yL/VNiNQIA0JsBNJSJ5n3009MsX0VBLVvNfgU5EQ1t93mcNjwnUKd+BSpni9Yw/gyar/87BS6bkyz/nN534hIS9Y6iNyHcI+ZX5ftCYDZE3kuTxll3xzcpoO9o3rZHTu95oXQdCO7br5z67s8tSlWLXqPQLM9VdfSAb8I9Grt6zzO3YeqrXmEqDwAbst7vzMi39ZhAsSDdeg+coXtHFqsnK4+2yWsdf8VygtFx4Y+VndlkWKmBy5pJcVmxyNH3p6kwUGvToKwDs4IpwajI5F3uPdTDCrjZrdxJTQTh3BKKav6BgmCsJ/Lu0+mN9VqtiauBHcPW8PZYrICWhUhQ6hf35FlkAeWjzvK1BXrp1fPtr5froBW7teUp+gN7jFsSN8Q3pLHpmtpTl72LO46ZZEBQRe/wQE4lz4YHMEwV3OpyeR/ALDXtO2GBjs6A8btE+GZic+fBgsCwTpUyz3sVmIZZkpafbcRKVmobCs3d9Wc6+oiNshqW/pYZv4QbzRb+9Ljd9phiQnkVvGII0fgHVibbxagTuz6NIYDBG9PSYrW6GLT0ovdBlnMVjXpjBvmaHoCyv3AQdjudid+1YBevJyL7bUV6ftS5TqKBg89Ss7lIL4B0RdB3rthG2fjZYtL58DTBeWw97DxIEOqzc4FEGNPh50keD1W9cUw5OJLw18sAMcmKvJkcfulpgO07tlrWe9LBErOECJZz+pS4LuBtC46R2XENCCuL9UZVAC613n6bjDKC1mmjM5G/nyeSSZ6czh4A1MDfTxZ7IsMGIwGYzsHY0d+xCSiT2U4ePDUmukIQk2k0OEzjP0yz6Swck08c62L7qE5HkBgbsxw7Xi4COrqMugh8RKTdGJ28cSfjptHg38COxbn25OwZhhz5b4WrZSbSsy8yupyLY4wwRyNKlicz/WpMPHL2+KlrAuoh+ey5haoXktDlHw7ddUIghHUjEJUyap29T4y+gJRm5of4mS21bUaTrSYEJjDfEXQPRwaeCVJUXWnF1QhwdRQ3Ir6LO6vxBS2v4tF67rZKTyjjPaNFhVQNT4Plxx0041VRYsr4aIh1KGJyoDDcgNOdJe3z/wfA8idwlmuFzHEyagGZH5H64nVZIKgEcMfwxYOGULEPJEPg/429SNvPpCyCOqNlOyVQcXHsn7t1nKqkRvw2GqLOyh5OhiKmupQvAD8vl25Tf2IHeOpvAOON5mY5f103LWO1tQ3OKVR1Dpak0gYrmFT8ozYr5WR2LYyqWexEVmt2G24eQCclAB5T7rkEbFQtcM1LG7PCaNbRCkDUTCz2BmIGMiVRFzFmRlXd2/8Gx+dFYdqf2yvSOypm3DMyxIpx418FGN/dekq2p6OCITsEONvJ0pRoSa5aIHi2RbN5VptLz1QHQTz1OWhKh/7e+WhOe4O5YaOZVwqELUdrC3enhlOhKAhfs89tOulG8fmQMSZ6ZWKVRA6c2tjVNm/dh3Ik3R5IcIvNpO49xTg3j9YReGg+MJciJCaa1WALB6WZpQJg0oYQYtmHsQSZd6qYCaq1HAbvNytPCC1ZQOZaoyeUWgkYpj3JaKLLGwL0gHYW+ZA2DVLcw6LNQHhsDBxVFDeUta3vevCHgFEJ5CMXJJQgpFWL1h6AE9JBSD/44IsIooLk3/mZloU4DbbUVbQZviOvQpQWPyvMohvbUu1C+zcYZPsS0hTHpj2N3sPk02m+NDiUJ1VT9z27mQsL87weC1j4+6zH59ONXDYt+QLOjDuXxSMYoasmkPZUmbr2V+6cwgRjCXjxbu6iGffvABC6mIuD+XseroV9e5ieV0QauewbBSzbVVvm0NRz27VuRwoH0IML/J3jP+KdKdwJSfRYBHBy2KuxzsTBr5CMiL8k4NHBb2n/3AQaj9OIg1LVJzZi7ZR8+Ms17BsDyu6nKvDYVjRWpANvMEELjZcg2p+ro4qAgYiQvwEU0cZ/nqeYwPB2BZvV6MVrzECCqrDgbF5ytaQB8Maqsf5OMWN5zNsGbuqFhB6I8XqfgaiuUZd4blsbz/IIw3XPKABbK6cSMLO61LvNufTzRAQrQJf6gCaZKJbAzYB8vF1PaqC0B19MDoGukTi6rJyDVcBUTuJesxEVvuj+T7CWHXVj0fU7G/g2LPjxPRArm00UUqm0R5sthtQmJeEToeTMSVGSG5L/+wqRccTPBCGlQTGNSKMGUT4XNGY1fZW7AZSRFmwzSA0Bw+39mJX1YqGYJn3wcu3aZnSCYOOXtV1ucce9IHtAXMcDIN1+XKEdkpgLyqRlnBItrEvtwpbUXHEr8CgmxUCUik6bL3Ts9+b2wokumy4Foy9AtLgrC7h1df2BmgND9/q1eDCB0saLeO4k3+jV4Pw+xaYUb8RxPaTtdTcN7DVDDYsljjDTUM99IvpLPTv3nJYM3N831RbcnB00UF6l8CN6jh/U7HOGT9Fm8RAXtQA+E8WOiGSDrB1WH5pwHbGBXjYwFMbwX4vpv4gQrLhc3kX+HRPkspE/1yit4P+16fn8rix0M3GTjG8KlVjEIgoMSwZdmoMMOz0GQ79yuoa7DWhTNS1hSeum+Pw8lBdjwinR1El3Wy3E6swPov2dBYiizTXIzGMXJf29jBvXhcdpT3h8zxlgYiAzgECpvZqgHcl0IhO8mmhK6qHUR7SxFPsMFVhCDEKD2Ve5gOhLz00kU6x1Rvbge2tRDHgPjj8HCIFFobfqqmP3WpUJo97lUq3pvQBE6AYOw+ILPhieOSa1yVb+CRQhGb/BNoQHIpFz3zOc8MryjqMndt1j36hWGobX5iRsN4cQk8i7H4u21xyzhj83jdO//uriWdc2bPUWBP47FbXvvy797ctoGgb3FK8zVfafwGfhPyy5SA8qadPc17SnzzVHkwvvdLF4fxUjJDgAt9YluVR2Lut08+TImzAKRaASyHU0apfcrvYzJ+Ky1MYzPeH//6Xuth/B8pG/XaHNwSukkQEUPsrcvfJYr/1paHmX4vj7vT4SMP+V//lfxV89fX/+wplBg5T2L/95vf7UkzlfvNdc/VbQ/Yf2ExxvdbVQ3Mt5aAv/vm4E8OEX/yIWAa/EFP3+OFwVvyVIp4/vRY1cwzFIcRgu9fukuj8Gs5e/4IGJr7/QyPLk2RtRhMFFR6eeKzKww5WkdnlXBd3PfvTDpSX27614zorWjoxU1Ndbksor+Vbsb22bGEvJexf50OxLaHAC9z4rqltmmQFIxkCzCyOiFjxb9YVanGTLSCyybr+Rw+t+Lw0g6ffBjm4tWWMbH0FKtM+eRqjAafe+QkgoQHiZq8LOIeRMxsj+hKpM0hUqF8Wtp13paM+sKHJ+KLunAgToM0QL+oX/H/fSS/PK6OdHOds3uMVDmdWyDgbfkcMGgN+Z7+TNJPqOA81IPLabrng1kMJ4Dhvfs8bXo44oiBJlEF7phsn02v4t+dYw4hM+F2gw+Br+SvW1tM+4P75bT4kO2JHDFgPPwm89WHsjxkp+HWow9wJqDEnN3LSGGV3XYZAYIt0itAzXIX5WglCc8TRL/fx5g9QPqK4TwSFjDenQVOVdKaPu4rgYJ/Njt2C68wP8Yj8PKTaIv4BX3uB9jooRDmmnGutBeW1W06/+Zfuj/4if96IBNE3/1DcgXZlVsNtwDxBLjEjaU0Rlxbzh/ICe5TcJmEWt5hmCNEUk1B5rU6HUs/+djrt7hZcuTOOdqQCkAFdcaq9kBvNRYxFlAeQBfV9tiua/RPtUccdI410G/LCLuM61VA/ACcdjJOGA7ZRqQZ4rAKYJna056kXxtj5jRoC0OHGf12at353yCp3r8VxCwJTSuNyR3xRSqfq7Lj9heETKrie/TP7/Vgdq8tTuWursq+LSNjL7NxcO1/AsXyDNWpPEWgz1bZP1WFXQxyWzLDs8Sic69OeOZDGUYOrmMlaCXxzHnSId3asvjFjdZw3vq1hgFZ+fATXxyC7laF2kAWZenatzx23Y3de6ffb0vnrrYepeTRXqOrduBGXwtnmCzmhNy1yM4BChqFWbiuLvPf3rRNy/f3P17ECdBEix+HZBn8HLUzHAEDgcNgEYDoFInPiLVAJbQLEog4lijWMndBR654q3+xuww1ENcLfNIhFw2LtDZHfGz6/8RZHhbo+D0llGwn0Ge5Oxw15+TzeHoNo6UPxUh0Lu3LwSsEq9T7pLB+lExf11j4XayUF+Ury0Rvn5Z4eQa5FP2hRbzHQSAxBhJH8lQvWMyhdlo03lVt25XQFGL1FsMYYt3hfYaZVswwHCOWmUbWB81ivspSh+4i5BK2UgbSIQ9UsuAZUD3bZ3M43thK+bZD7OFCxDhYXBZikYQHSwRKzm/MLE2bGQBIn5nZqos8+rx5ZrmSnjTsi3zO5JQM+yOjB82JzVEZfoXdZNfifKYY+yHJdJUYDwO6RgWwDWMvDpfzHVFr73JC/ta8UpWPrH0y3fuN5486zklEsZMyo6GWjRoJp1pMIx2X3Wd4s1qrdTuhGqFXjfXJffhCTe15sqBye/atvtvbiSKOOkj46ol3YQQnlgZ3Suijg6CHqDRm5dtXjY1lDMFfH7QGU7jiqdJ9K87DbmMUi6X+IED1d5o1KtDeiZsadjKZkOah0spYs+NNlzhttqMO1xOGRUswQA4cBZtDXwYhhnOlJsknxIOrw1BHR2QjdNbUOuvFlQ450cwlRgDiWAO540TKVr+LleQQFAVRkcSIGwKT6or4MAmYLE1IB6wo3ci6qcqSF39iERjMA21sERPydIjiUZNokUlRamCAndbe4ritBRE9iB2sJkbog0IVvfAjVvbtvrEj83WiJJjzXvu5/b9frvSPewOXIQjRPHa8uONZ3RV07Fx1wIzPxpkurAUAIWdFb+kPhaH40PrfT6TpIUO8gx8+6Ax0/A0jRTOaQi+GCKCsd5YI6vqSXtCH4+PDJcjMfYIfD1isPh5OJrMadfFG7i7dgqFKLDi46a09Hz1I/QqzK1bN+aPAfOkkK7diydn84SfQ3LFshotzzw91XR31HStmCqA3rrudD69pqBTf0CvpN71SdxOgSewSXEUVRG4Khpo0Nv3dcI3LT3thULl7LxZbQ+Bf/WbhL2ofFBc6fhevHeTe/rl7E/NAHS6L6iUPs7yV16X8rrnX1pl5Ou/LwH1V5M3+zUo6lUYn7ZI9VXZ/qTRsk3zPw7g///RdzwZC+ydPY2yrUrbU35PZeQg1nn/T7p9bAY765eW3LP//n8Sv/KwtFZs0mAoJTh3+cNRipH7eFmD0EDRhj9SOfmLcEGfvr0w3hrm5kqvkDxtx/9LU70P8hKjbWyjKfBHmoaMqNgj6nIbKZZLsnizTSyjUXsEkZRx8kEHGmF2GsF/KM6QWGAreQsBvtcRCzfU3/fLqI9Y8shsg58XS9d/MgJgaJzqDPE4YnRyD8/7QLfWQ5aDasWL/5r+bT3X82n94nRLx0QL/5fbep+XpgqqHi++oNkPY/j7eoKX7rhLP04PbNWBWmytyz0b4O5Ny76LLtobh8Va/eIK9KMNHGsdecyFec577QwTyrANHEPUatHlO6nHkBqbxT64uKlIFomcIkJQi4cOHxVEwiCxXDRB75/DCBZNrSRjHpN1GoaPgYeTxG3J+0izfjpG4T6RKlLSdti8IVAUufhKxBmBDUdAojH5Sv8CtLqIzotZdRLjs6KiKyVXpAfyhvWkxVC3wDIFysstwTd71qK1Fmubx/nkKEroU7bh0vLbX6cIhey6oP3xPlYLj1zSQonSYG4+5B6SiZfO2cocKhLzyZ2GZQd/UqyujBQhM0/LWd9gyZQdt5k3IfxaqZbAEOW1LkCkvwkm3cLSEi6DS6GZm6HJgro7Ws4MaY8MaY9M8Ra5+lbOIp54prqcV/9UcLTXZQVwzhOvF6BIR1uTTlBq2vM1UAPydUBeCgV1HkbFzxlJ8B1PvBnoQSKrX5uGe+eosgWEG9ntyZ5JYnLhWLqHmQ6UXCi2mgc5DzgGQN7Y3BUjB3F6Mm4faKuvgfmYfCm0hStWpVEAdaQdzI5CaJO7nO6mMbCilnCxYHceY4+XJXbnRGGhTb2f2CyKhtl3hN50wMBx6eX70WmI9BJABSBv1XsYgEIYZjZBNAQKyRNj1RKwTYDjGfEetPTY+FjhiGMEGt0laepCuiXHFPg4XOdZmCqCT3n70BADM4GjYu7jKDGIKwg0JhLmkuHNJO1jXEGwovnppS8WU6oB/+ObnjIlDWxkCJoNTBHPUjhdyHVxH5lIVur++3g/RJRYIM0E50Dh7qaHrKGLzbszwnvs7XfjGFx/S9exq/t0Ll4/6CyCTLwBaQrgVB+ntzmKyyqIUoHuPlQAmWtZ2vNI1p67Vn//X+Fw2HIGSPGbSM2A7WOMX4IirM4II73BPP902XjEa5gLLk+VmaCu7G3Trxg6eiwAUKcIcHPoAw9xG/LpD7Nq92sF4Eo+daHJ57WDKZwfcjDYM5wvDeIEAOI883VuyW91EsT69swV073gRFB1vzCaPjHup5KgFdjTedt42igfYdCb03+Y257ypI01ZCz/N1OqbeOF5PTW2rlrOFrfmSHz7Y1+hh3uvgpL/XVIsYIN98RvyCj2MiztRcZF/h5pb37nnGr306WM/26QDf9ung0GVuT4dPAK00L/2yJCeAzoPurjT0GZ8O7rUN957/+vnn/wE54pHX",Br;function qr(e,t){Br??(Br=JSON.parse(tt(de(Uint8Array.from(atob(Ri),o=>o.charCodeAt(0))))));let a=Br[e];if(!a)throw Error("No V270 program for "+e);let r=[t,...t.children],i=Object.entries(a).map(([o,[s,l]])=>{let n=r[Number(o)].material,{vertexShader:c,fragmentShader:d}=n;return s&&(n.vertexShader=s),n.fragmentShader=l,n.needsUpdate=!0,()=>{n.vertexShader=c,n.fragmentShader=d,n.needsUpdate=!0}});return()=>i.forEach(o=>o())}function d1(e){let t=(s,l)=>{let n=Math.min(1,Math.max(0,(e-s)/(l-s)));return n*n*(3-2*n)},a=t(2.6,4.2),r=t(4.6,6.3),i=t(6.6,8.2),o=t(8.4,10);return[.16*a-.34*r+.18*i+.07*o*Math.sin(e*.64),-.26*a+.54*r-.28*i+.12*o*Math.sin(e*.9)]}var Qr=new _,P=e=>document.getElementById(e),ee=document.querySelector("canvas"),p1=document.querySelector("main"),Ci=e=>["magma","wildfire","tree","claw","pod","dew","flight"][e],Ai=e=>["\u7194\u6EF4","\u6797\u706B","\u53E4\u6811","\u6495\u88C2","\u79CD\u835A","\u9732\u73E0","\u98DE\u53F6"][e],wt=new URLSearchParams(location.search),Tt=JSON.parse(tt(de(Uint8Array.from(atob(window.ledger),e=>e.charCodeAt(0)))));delete window.ledger;var Or=[...document.querySelectorAll("#tiers button")],ue=P("library"),we=P("range"),Te=new Map;for(let[e,t]of Tt.entries())Te.has(t.k)||Te.set(t.k,[]),Te.get(t.k).push(e);var Ii=[0,1,2,3,4,5,6];for(let e of Ii){let t=Ai(e),a=new Option(t,String(e));a.label=t,we.add(a)}var Vr=(wt.get("card")||"").toLowerCase(),Di=wt.get("mana"),Bi="magma",zr=Tt.findIndex(e=>Vr?[e.card.id,e.card.serial].some(t=>t.toLowerCase()===Vr):Ci(e.k)===(Di??Bi)),qi=zr<0?4:zr,je=!1;function Kr(){if(ue.disabled=we.disabled=!1,we.value=String(V.k),ue.dataset.k!==we.value){ue.dataset.k=we.value,ue.replaceChildren();for(let t of Te.get(V.k)){let{name:a,serial:r,rarity:i}=Tt[t].card,o=a.split(" \xB7 ")[0].split(" [")[0];ue.add(new Option(o+" \xB7 "+i+" \xB7 "+r,String(t)))}}ue.value=String(Mt);let e=Te.get(V.k);P("next").hidden=e.length===1,P("credit").textContent=V.card.serial+" \xB7 "+V.finish+" \xB7 "+(je?"\u9501\u5B9A"+Z+" \xB7 \u6062\u590D":"\u539F\u751F"+Z),P("credit").disabled=!je}function u1(e){if(!z||Mt===e){V&&Kr();return}let t={tier:je?Z:void 0,layer:St,playing:ie,n:ie?0:Q},a=()=>m1(e,t).catch(r=>h1(r,a));a()}we.onchange=()=>u1(Te.get(+we.value)[0]);ue.onchange=()=>u1(+ue.value);P("next").onclick=()=>{if(!z)return;let e=Te.get(V.k);u1(e[(e.indexOf(Mt)+1)%e.length])};P("credit").onclick=()=>{if(!z)return;je=!1;let e=()=>{Z=V.card.rarity,Pt(0,!he,!0)};V.card.rarity!=="T1"?to(e):e()};var J=new E1({canvas:ee,antialias:!0,alpha:!0,preserveDrawingBuffer:location.hash==="#qa"});J.toneMapping=b1;var Ze=new ve,Se=new P1(38,1,.1,40),U=new vt,me=new ut(-1.35),jr=new Ct("#fff5e4",1.05),xt=new Ct("#7aa8ff",.72);jr.position.set(2.4,3.8,5.2);xt.position.set(-3.2,-1.5,3.6);Ze.add(me.mesh,U.group,jr,xt,new B1(16777215,.46));var Hi=new Rt().loadAsync("../prism/silver.webp").then(e=>{let t=new rt({uMetal:{value:e},uSpan:{value:new _(.704,.588)},uCentre:{value:.46},uPhase:{value:0}});t.bake(J,Se,390,844),me.useTable(t.texture)}),Vi={burst:U,backdrop:me,rimLight:xt,baseRimColor:xt.color.clone()},Zr={phase:"CARD_INSPECT",currentCardIndex:0,cardMeshes:[]};function Xr(e,t){let a=qr(e,t),r=t.children[0];if(e!=="pilot_green"||!r?.visible)return a;let{mesh:i,limits:o}=Dr(t.material.uniforms,na(sa,oa)),s=r.geometry;return i.geometry.instanceCount=o[t.material.uniforms.uTier.value],r.geometry=i.geometry,()=>{r.geometry=s,i.geometry.dispose(),i.material.dispose(),a()}}var Be={value:1},Gr=J.getContext().getParameter(J.getContext().MAX_VIEWPORT_DIMS),Wr=1,Yr=.5,Jr=.143,he=location.hash==="#qa"||window.QA,Me=!0,V,A,ke,Z,Q=0,j=0,O=0,Xe=0,Ie=1,ie=!1,bt=0,z=!1,St="both",le=!1,re=0,Nr=720,Ke=N.clamp;function _r(){if(!A)return;let{clientWidth:e,clientHeight:t}=p1,a=e,r=t,i=a/r;ee.style.width=a+"px",ee.style.height=r+"px";let o=he?devicePixelRatio:Math.min(devicePixelRatio,1.85,Math.sqrt(105e4/(a*r))),s=J.getSize(Qr);(s.x!==a||s.y!==r||J.getPixelRatio()!==o)&&J.setDrawingBufferSize(a,r,o);let l=Ar(i,V.cardSpec.aspectRatio);Se.aspect=i,Se.position.set(0,.05,l),Se.updateProjectionMatrix(),U.syncViewport(38,i,l),me.syncViewport(38,i,c1(i)+1.35)}function $r(){let e=V.plan;U.elapsed=0,me.clearElement(!0),me.triggerForCard(Z,e.hint),U.trigger(Z,e.hint,e.element),Z!=="T1"&&!Be.value&&U.previewMaterial(Xr),U.update(0),Q=0,bt=0,j=0,O=0,A.group.position.y=.22}function ce(e=Q){if(!z)return;if(e<Q){let n=j,c=O;$r(),Me?[j,O]=d1(0):(j=n,O=c)}for(;Q<e;){if(Q++,U.update(1/60),Me){let c=Q/60;[j,O]=d1(c),A.group.position.y=.22}let n=U.getStormFlashState();me.setStormFlash(n.flash,n.strikeX),me.update(1/60,Q/60,0,0)}A.group.position.set(re,.22-Math.abs(re)*.11,1.42),A.group.rotation.set(j,O,-re*.08),A.updateOpticalState(O,j,Q/60,Z=="T4"||Z=="T3"?Math.max(0,1-1.35*Q/60):0),U.alignCardEffects(Se,A.group.position,A);let t=J.getSize(Qr),a=t.x,r=t.y,i=Math.min(Wr,Gr[1]/ee.height,Gr[0]/ee.width),o=Math.min(0,Math.max(1-i,.5-Yr*i)),s=Math.min(0,Math.max(1-i,.5-(1-Jr)*i));J.setViewport(a*o,r*s,a*i,r*i);let l=A.group.visible;le&&(A.group.visible=!1);try{Ir(St,Zr,Vi,()=>J.render(Ze,Se))}finally{A.group.visible=l}P("time").textContent=(Q/60).toFixed(2)+" s",P("seek").value=String(Math.min(Q,Nr)),P("seek").style.setProperty("--done",Math.min(Q,Nr)/7.2+"%"),J.setViewport(0,0,a,r)}var Mt=0;function eo(){U.clear(!0)}function We(){P("play").setAttribute("aria-label",ie?"\u6682\u505C":"\u7EE7\u7EED"),Or.forEach(e=>e.setAttribute("aria-pressed",String(e.textContent===Z))),document.querySelectorAll("[data-study]").forEach(e=>e.setAttribute("aria-pressed",String(+e.dataset.study===Be.value))),P("hide").setAttribute("aria-pressed",String(le)),P("hide").querySelector("span").textContent=le?"\u770B\u5361":"\u9690\u5361",Kr()}async function m1(e,t={}){let a=++Xe;z=!1,ie=!1,P("load").textContent="\u6B63\u5728\u51C6\u5907\u5361\u9762";let r=Tt[e];Be.value=t.version??Be.value;let i=new Rt().loadAsync(r.image),[o]=await Promise.all([i,Hi,U.prepareReveal(r.plan.element,!1,r.plan.hint,t.tier??r.card.rarity)]).catch(s=>{throw i.then(l=>l.dispose(),()=>{}),s});if(Xe!==a){o.dispose();return}A&&(Ze.remove(A.group),A.dispose(),ke.dispose()),V=r,Mt=e,Z=t.tier??V.card.rarity,ke=o,ke.colorSpace=Ee,ke.anisotropy=2,A=new dt(V.card,ke,ke,V.cardSpec,V.foilProfile,V.setId),Zr.cardMeshes[0]=A,Ze.add(A.group),A.group.position.set(0,.22,1.42),A.group.scale.set(.94,.94,1),St=t.layer??"both",_r(),Pt(t.n??0,t.playing??!he),P("load").textContent=""}function Pt(e=0,t=!0,a=!1){let r=a&&!Me,i=j,o=O;eo(),De=0,Me=!r,$r(),z=!0,ie=t,r?(j=i,O=o):re=0,We(),ce(e)}function zi(e){Wr=e?3:1,Yr=e===1?.27:e===2?.73:.5,Jr=.154,ce()}async function to(e){let t=++Xe;z=!1;try{await U.prepareReveal(V.plan.element,!1,V.plan.hint,"T4"),Xe===t&&(z=!0,De=0,e())}catch(a){h1(a)}}function ao(e){!z||e===Be.value||(Be.value=e,Z!=="T1"&&U.previewMaterial(e?()=>()=>{}:Xr),We(),ce())}function h1(e,t=()=>location.reload()){console.error(e),P("load").textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8F7B\u89E6\u91CD\u8BD5",P("load").onclick=()=>{P("load").onclick=null,t()}}document.querySelectorAll("[data-study]").forEach(e=>e.onclick=()=>ao(+e.dataset.study));Or.forEach(e=>e.onclick=()=>{if(!z)return;let t=()=>{je=!0,Z=e.textContent,Pt(0,!he,!0)};e.textContent!=="T1"?to(t):t()});P("play").onclick=()=>{z&&(ie=!ie,We())};P("again").onclick=()=>{z&&Pt(0,!he,!0)};P("speed").onclick=()=>{Ie=Ie===1?.5:Ie===.5?.25:1,P("speed").textContent=Ie===1?"1\xD7":Ie===.25?"\xBC\xD7":"\xBD\xD7"};P("seek").oninput=()=>{z&&(ie=!1,We(),ce(+P("seek").value))};P("focus").onclick=()=>{let e=document.body.classList.toggle("clean");P("focus").setAttribute("aria-label",e?"\u663E\u793A\u63A7\u4EF6":"\u9690\u85CF\u63A7\u4EF6")};P("hide").onclick=()=>{z&&(le=!le,We(),ce())};var oe={id:-1,time:0,sx:0,sy:0,rx:0,ry:0,move:0,mode:""};ee.oncontextmenu=e=>e.preventDefault();ee.onpointerdown=e=>{!z||oe.id!==-1||le||(Object.assign(oe,{id:e.pointerId,sx:e.clientX,sy:e.clientY,time:e.timeStamp,rx:j,ry:O,move:re,mode:""}),ee.setPointerCapture(e.pointerId))};var kt=!1;function ro(e){if(oe.id!==e.pointerId||!z)return;let t=oe,a=e.clientX-t.sx,r=e.clientY-t.sy;if(!t.mode){if(Math.hypot(a,r)<4)return;t.mode=e.timeStamp-t.time>225||Math.abs(r)>Math.abs(a)?"tilt":"slide",Me=!1}if(t.mode==="tilt")O=Ke(t.ry+a*1.25/p1.clientWidth,-.6,.6),j=Ke(t.rx+r*1.1/p1.clientHeight,-.5,.5);else{let i=A.dims.width*.5,o=Math.atanh(Ke(t.move/i,-.999,.999));re=i*Math.tanh(o+a*.011/i),O=Ke(t.ry+a*.0024,-.26,.26)}kt=!0}ee.onpointermove=ro;ee.onpointerup=e=>{oe.id===e.pointerId&&(ro(e),oe.mode?oe.mode==="slide"&&Math.abs(re)<.04&&(re=0,O=0):(re=0,Me=!0,[j,O]=d1(Q/60)),oe.id=-1,ee.releasePointerCapture(e.pointerId),ce(),kt=!1)};ee.onlostpointercapture=e=>{e.pointerId===oe.id&&(oe.id=-1)};window.onresize=()=>{z&&(_r(),U.update(0),ce())};window.addEventListener("pagehide",e=>{e.persisted||(z=!1,++Xe,eo(),U.dispose(),A?.dispose(),ke?.dispose(),J.dispose())});var De=0;function oo(e){if(z&&!document.hidden){ie&&De&&(bt+=Math.min(4,(e-De)*.06)*Ie);let t=Math.floor(bt);(t>0||kt)&&(bt-=t,ce(Q+t),kt=!1)}De=e,requestAnimationFrame(oo)}document.addEventListener("visibilitychange",()=>De=0);he&&(window.slidePlace=e=>{re=e,Me=e===0,O=Ke(e*.25,-.26,.26),j=0});he?window.lab={select:m1,draw:ce,switchTo:ao,inspect:zi,read:()=>({sc:Ze,camera:Se,r:J,cm:A,n:Q,rec:V,x:j,y:O,ready:z,burst:U,layer:St,tier:Z,slide:re,hidden:le,playing:ie})}:requestAnimationFrame(oo);le=wt.has("scene");function Gi(){return wt.has("old")?0:1}function io(){return m1(qi,{version:Gi()}).then(()=>{!le&&!he&&document.body.classList.add("on")}).catch(e=>h1(e,io))}io();
