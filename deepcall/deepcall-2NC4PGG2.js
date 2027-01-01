import{A as _o,B as ne,C as it,D as qo,E as we,F as j,G as zo,H as Bo,I as Do,J as Io,K as Te,L as va,M as Mt,N as Pt,O as Ho,P as st,Q as Go,R as ba,S as ya,T as Uo,U as Ne,V as Oe,W as Vo,a as v,b as Ct,c as ke,d as So,e as Ro,f as K,g as ge,h as ga,i as Lo,j as Et,k as Co,l as Ue,m as G,n as ae,o as Eo,p as B,q as Mo,r as Po,s as O,t as le,u as Fo,v as Ao,w as Z,x as Ve,y as E,z as q}from"./part-M7V7R7IP.js";var No=`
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
}`;var Ft=class{constructor(t){v(this,"target",new Mo(1,1,{depthBuffer:!1,minFilter:K}));v(this,"scene",new we);v(this,"plate");v(this,"dirty",!0);v(this,"texture",this.target.texture);v(this,"screen");let a="varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",o=new ne(2,2);this.plate=new E(o,new q({uniforms:{...t,uAngle:{value:new ae},uLift:{value:1},uExit:{value:0},uTear:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:a,fragmentShader:No})),this.plate.frustumCulled=!1,this.scene.add(this.plate),this.screen=new E(o,new q({uniforms:{...t,uPlate:{value:this.texture}},depthWrite:!1,depthTest:!1,vertexShader:a,fragmentShader:`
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
        }`})),this.screen.frustumCulled=!1,this.screen.renderOrder=-10}invalidate(){this.dirty=!0}bake(t,a,o,i){if(!this.dirty||o<1||i<1)return;let r=Math.min(1.6,1060/i,800/o);this.target.setSize(Math.max(1,Math.round(o*r)),Math.max(1,Math.round(i*r)));let s=t.getRenderTarget();try{t.setRenderTarget(this.target),t.render(this.scene,a)}finally{t.setRenderTarget(s)}this.dirty=!1}dispose(){this.target.dispose(),this.screen.geometry.dispose(),this.plate.material.dispose(),this.screen.material.dispose()}};var Oo=["\u7D20\u9762\u5370\u5237","\u521D\u4EE3\u661F\u8292","\u5B87\u5B99\u5168\u606F","\u6A2A\u7EB9\u5168\u606F","\u7EB5\u7EB9\u5168\u606F","\u94F6\u8FB9\u5168\u606F","\u9006\u95EA","\u7CBE\u7075\u7403\u7EB9","\u5927\u5E08\u7403\u7EB9","\u7834\u6846\u4EAE\u7B94","\u5168\u56FE\u538B\u7EB9","\u63D2\u753B\u7EC6\u95EA","\u5F02\u753B\u538B\u7EB9","\u5F69\u8679\u6D6E\u96D5","\u8680\u91D1","\u592A\u6676\u5207\u9762","\u5468\u5E74\u788E\u95EA","\u738B\u724C\u7B94","\u5F02\u8272\u91D1\u8FB9","\u7279\u7ED8\u8680\u523B","\u661F\u7B94 ex","\u5F02\u8272\u5C40\u90E8\u7B94","\u661F\u5C18\u94F6\u6846","\u4EA4\u7EC7\u83F1\u5149","\u91D1\u8272\u6A2A\u7248"],js=["base1","neo1","xy7","sm12","swsh7","sv3pt5","sv8pt5","cel25","cel25c"],Wo=["Colorless","Fire","Water","Grass","Lightning","Psychic","Fighting","Metal","Darkness","Dragon","Fairy"],Xs=[167,175,180,182,184,186,189,192,194,196,198],Ys=[205,209,212,215,218,220],Js=[6,12,14,17,23,26,27,28,30,34,41,58,60,73,75,92],el=[144,145,146,148,149,150,152,153,155,156,160,161,165,167,169],tl=["143a","211","215","221","224","226","227"];function Qo(e,t,a){return t===1?[.03,.045,.97,.91]:t===2?[.036,.1,.964,.595]:t===4?[.042,.14,.958,.74]:t===3?e<=1||e===8&&["15_A2","73_A"].includes(a)?[.112,.228,.888,.58]:[.102,.147,.898,.526]:e===0?[.102,.128,.898,.519]:e===1?[.105,.119,.896,.52]:e===8?["2_A","4_A","15_A1","15_A3","8_A","24_A","20_A","66_A"].includes(a)?[.11,.128,.89,.52]:[.067,.1,.933,.539]:e===2?[.084,.1,.916,.507]:[.085,.1,.915,.49]}var al={base3:[0,62],base5:[1,83],neo4:[1,113],ex6:[1,116],ex8:[1,108],bw9:[2,122],xy12:[2,113],sm115:[3,69],swsh8:[4,284],swsh11:[4,217],swsh12pt5:[4,160]},ol={bw9:[106,[13,38,53,85,86,98]],xy12:[99,[1,2,12,13,16,21,22,26,27,32,46,52,60,64,65,72]],sm115:[65,[6,9,14,16,20,31,36,42,44]],swsh8:[244,[6,21,22,23,26,39,40,43,44,45,73,76,78,79,86,103,104,113,114,146,156,157,158,185,201,217,218]],swsh11:[171,[27,48,49,56,57,58,69,82,92,93,118,119,123,124,129,130,131,135,136,137,146,147]]};function rl(e,t,a){let o=/^pokemon:([A-Z0-9]+):([a-z0-9]+)-(SV|GG)?(0?[1-9]|[1-9]\d+):en::$/.exec(e);if(!o)return;let[,i,r,s,n]=o,l=i.toLowerCase(),c=al[l],d=Number(n);if(!c||n!==String(d).padStart(s==="GG"?2:1,"0")||(s==="SV"?l!=="sm115"||r!=="sma"||d>94:s==="GG"?l!=="swsh12pt5"||r!=="swsh12pt5gg"||d>70:r!==l||d>c[1]))return;let f=c[0],p=t.split(" \xB7 "),u=p[p.length-1],g=p.includes("Trainer"),b=p.includes("Energy"),y=g?3:b?4:0,x=0,w="";s==="GG"?(y=1,x=d<=34?11:d<=66?19:14):s==="SV"?(y=d<=45?0:1,x=d<=45?21:d<=86?10:14):l==="base3"||l==="base5"||l==="neo4"?((u==="Rare Holo"||l==="base5"&&d===83)&&(x=f===0?1:2),u==="Rare Shining"&&(x=21)):l==="ex6"||l==="ex8"?u==="Rare Holo EX"||l==="ex6"&&d>=114||l==="ex8"&&d===108?x=22:u==="Rare Holo Star"?(x=2,y=2,w="\u91D1\u661F\u5168\u606F"):(u==="Rare Holo"||u==="Rare Secret")&&(x=2):l==="swsh8"&&[245,251,253,255,257,269,270,271].includes(d)||l==="swsh11"&&[177,180,184,186].includes(d)?(y=1,x=12):l==="swsh12pt5"&&d===160?(y=1,x=11):u==="Rare Secret"?l==="bw9"?(x=14,y=g?3:0):l!=="xy12"&&(x=14,y=1):u==="Rare BREAK"?(x=24,y=1):u==="Radiant Rare"?x=23:u==="ACE SPEC"?x=17:u==="Rare Rainbow"?(x=13,y=1):u==="Rare Ultra"||u==="Rare Holo VMAX"||u==="Rare Holo VSTAR"?(x=10,y=1):u==="Rare Holo EX"||u==="Rare Holo GX"||u==="Rare Holo V"?(x=9,y=2,w=f===2?"EX \u7834\u6846":f===3?"GX \u4EAE\u7B94":"V \u955C\u9762"):u==="Rare Holo"&&(x=l==="xy12"?2:f===4?4:3);let S=["regular"],k=ol[l];!s&&k&&d<=k[0]&&!k[1].includes(d)&&S.push("reverse");let L=S.includes(a)?a:"regular";L==="reverse"&&(x=6,w="");let T=Qo(f,y,n);return y===0&&((l==="ex6"||l==="ex8")&&(T=[.087,.103,.914,.466]),l==="xy12"&&(T=[.099,.123,.901,.521]),l==="bw9"&&(T=[.081,.101,.919,.49])),{era:f,process:x,label:w||Oo[x],layout:y,window:T,parallels:S,type:Math.max(0,Wo.indexOf(p[0]??"")),detail:0,selected:L}}var xa={vmax:{family:1,label:"\u8679\u6D41\u538B\u7EB9",layers:["\u8679\u6D41\u7B94","\u6DA1\u7EB9\u538B\u5370"]},vstar:{family:2,label:"\u94C2\u94F6\u938F\u91D1",layers:["\u94C2\u94F6\u5207\u9762","\u938F\u91D1\u68F1\u7EBF"]},supporter:{family:3,label:"\u4E1D\u7F0E\u7EC7\u9526",layers:["\u4E1D\u7F0E\u67D4\u5149","\u7EC7\u9526\u7EC6\u7EB9"]}};function At(e,t,a="regular"){let o=il(e,t,a);if(o){if(e==="swsh7-215"&&(o.label="\u6CB9\u5F69\u91D1\u73AF"),o.layout===1&&o.process===10&&[3,4,6,7].includes(o.era)){let i=t.split(" \xB7 ").pop();i==="Rare Holo VMAX"&&o.era!==7?o.specialty="vmax":i==="Rare Holo VSTAR"?o.specialty="vstar":t.startsWith("Trainer \xB7 ")&&(o.specialty="supporter"),o.specialty&&(o.label=xa[o.specialty].label)}return o}}function il(e,t,a){if(e.startsWith("pokemon:"))return rl(e,t,a);let[o,i]=e.split("-");if(!o||!i)return;let r=js.indexOf(o);if(r<0)return;let s=parseInt(i,10),n=t.split(" \xB7 "),l=n[n.length-1],c=n.includes("Trainer"),d=n.includes("Energy")||l==="Basic Energy",f=Math.max(0,Wo.indexOf(n[0]??"")),p=c?3:d?4:0,u=0,g=0,b=["regular"];r===0||r===1?s<=(r===0?16:19)&&(u=r===0?1:2):r===8?(u=16,["113_A","114_A"].includes(i)?p=1:["54_A","97_A","76_A","60_A"].includes(i)?p=2:["109_A","145_A","88_A","93_A","17_A","9_A","107_A"].includes(i)&&(g=1)):r===7?s===25?(p=1,u=14):s===5||s===24||l==="Rare Holo VMAX"?(p=1,u=10):l==="Rare Holo V"?(p=2,u=9):(u=4,s===23&&(g=2)):r===2&&s>=96&&s<=98?(p=1,u=18):l==="Gold Hyper Rare"||l==="Rare Secret"?(p=1,u=14):r===4&&(Xs.includes(s)||Ys.includes(s))||r===3&&tl.includes(i)?(p=1,u=12):l==="Rare Rainbow"?(p=1,u=13):l==="Special Illustration Rare"?(p=1,u=r===6&&el.includes(s)?15:19,g=3):l==="Illustration Rare"?(p=1,u=11):l==="Rare Ultra"||l==="Ultra Rare"||l==="Rare Holo VMAX"?(p=1,u=10):l==="Rare Holo EX"||l==="Rare Holo GX"||l==="Rare Holo V"?(p=2,u=9):l==="Double Rare"?(p=2,u=r===6&&Js.includes(s)?15:20):l==="ACE SPEC Rare"?u=17:(l==="Rare Holo"&&(u=r===4?4:3),r>=5&&l==="Rare"&&(u=5),(!d||r===2||r===3||r===4)&&(b.push("reverse"),r===6&&(b.push("poke"),!c&&s<=92&&b.push("master")))),r===2&&s>=99&&(p=3),r===2&&[11,15,18,21,32,35,50,58,67].includes(s)&&(p=2,g=4);let y=b.includes(a)?a:"regular";y!=="regular"&&(u=y==="master"?8:y==="poke"?7:6);let x=u===9?["EX \u7834\u6846","GX \u4EAE\u7B94","V \u955C\u9762"][r-2]??"V \u955C\u9762":u===12&&r===3?"\u8054\u753B\u538B\u7EB9":u===15&&e==="sv8pt5-149"?"\u5F69\u7A97\u7279\u7ED8":u===15&&g===3?"\u592A\u6676\u7279\u7ED8":u===11&&r===3?"\u89D2\u8272\u63D2\u753B":Oo[u];return{era:r,process:u,label:x,window:Qo(r,p,i),layout:p,parallels:b,type:f,detail:g,selected:y}}var $o=`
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
`;var Ko=`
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
`;var sl={"2_A":[73,110,526,428],"4_A":[73,110,526,428],"15_A1":[73,110,526,428],"15_A2":[66,186,537,465],"15_A3":[73,110,526,428],"73_A":[66,186,537,465],"8_A":[73,110,526,428],"24_A":[73,99,526,428],"20_A":[73,110,526,428],"66_A":[73,110,526,428],"86_A":[67,129,532,410],"9_A":[53,87,546,399],"88_A":[53,87,546,399],"93_A":[53,87,546,399],"17_A":[53,87,546,391],"15_A4":[51,100,549,425],"109_A":[51,98,548,427],"145_A":[51,98,548,427],"107_A":[48,82,551,415]},ll={sm115:[69],sm12:[250,252,253,254,256,259,260,262],swsh7:[204,206,207,208,210,213,214,216,217,219,221,222,223,224,225],swsh8:[265,267,272,273,274,275,276,277,278,279],swsh11:[197,199,200,201,202,204,205,207,208,209,210]},nl={sma:[87,88,89,90],sm12:[263,268,269],swsh7:[230,232,234],swsh8:[282],swsh11:[215]},cl={sm12:[264,265,267],swsh7:[229,231,233],swsh11:[212,214,216]},fl={swsh7:[220],swsh8:[271],swsh11:[186],sv8pt5:[151,154,157,158,162,168,173]};function ka(e,t){let a=e.split(":")[2]??e,[o,i]=a.split("-");if(!o||!i||!["sm115","sma","sm12","cel25","cel25c","swsh7","swsh8","swsh11","swsh12pt5","swsh12pt5gg","sv8pt5"].includes(o))return;let r=Number(i.replace(/^(SV|GG)/,"")),{process:s,layout:n}=t;if(o==="cel25c"){let l=sl[i];return l?{kind:3,bounds:l}:void 0}if(n===0||n===3){if(![3,4,5,6,7,8,17,21,23].includes(s)||a==="cel25-23")return;let l=t.selected!=="regular",c=t.era===3;return{kind:l?1:2,bounds:n===3?l?[43,114,557,441]:s===17?[48,120,545,433]:[48,120,551,434]:l?[42,76,558,424]:c?[47,83,551,396]:[48,83,552,396]}}if(n===1){if(o==="sma"&&s===10){if([47,49,52,59,61,63,64,67,69,70,74,78].includes(r))return{kind:4,layers:["\u58A8\u8272\u504F\u5149","\u8F6E\u5ED3\u4EAE\u91C9"]};if([46,50,54,55,60,68,71,72,75].includes(r))return{kind:5,layers:["\u5F02\u8272\u7F0E\u5149","\u661F\u7EB9\u70EB\u91D1"]}}if(s===13&&ll[o]?.includes(r))return{kind:(o==="swsh7"?r>=221:o==="swsh8"?r>=273:o==="swsh11"&&r>=204)?7:6,layers:["\u8679\u5F69\u538B\u7EB9","\u94F6\u7802\u7EC6\u95EA"]};if(s===14){if(o==="sma"&&r>=91||o==="sv8pt5")return{kind:8,layers:["\u7EC6\u7EB9\u91D1\u7B94","\u5F69\u91C9\u5957\u5370"]};if(o==="swsh12pt5gg")return{kind:9,layers:["\u6DF1\u91D1\u8680\u523B","\u91D1\u7EBF\u629B\u5149"]};if(nl[o]?.includes(r))return{kind:10,layers:["\u666F\u7269\u538B\u7EB9","\u8F6E\u5ED3\u938F\u91D1"]};if(cl[o]?.includes(r))return{kind:11,layers:["\u7802\u9762\u91D1\u7B94","\u5668\u7269\u4EAE\u91C9"]}}if(a==="swsh8-266")return{kind:14,layers:["\u6DF1\u84DD\u538B\u7EB9","\u6C34\u7EBF\u51B7\u5149"]};if(fl[o]?.includes(r))return{kind:12,layers:["\u6697\u8272\u538B\u7EB9","\u504F\u5149\u4EAE\u91C9"]};if(o==="cel25"&&(r===7||r===9))return{kind:13,layers:["\u5F69\u58A8\u538B\u7EB9","\u5929\u84DD\u73E0\u5149"]}}}var Zo=`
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
`;var jo=`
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
`,We=`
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
    ${Ko}
  }else{
  if(uModern>=4.){
    ${Zo}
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

`;var Xo={"ex6-1":[53.5,87.3,546.9,391.7,1],"ex6-2":[54.3,87.1,546.5,391.2,1],"ex6-3":[54.1,87.1,546.7,391.2,1],"ex6-4":[54.6,87.2,546.9,391.3,0],"ex6-5":[54.3,87.5,546.8,391.4,1],"ex6-6":[53.7,87.1,546.3,391.4,0],"ex6-7":[53.5,87.2,546.7,391.6,1],"ex6-8":[53.7,87.5,546.9,391.4,1],"ex6-9":[53.6,87.3,546.6,391.7,1],"ex6-10":[53.9,87.4,546.2,391.4,1],"ex6-11":[53.7,87.3,546.9,391.3,1],"ex6-12":[53.9,87,546.7,391.4,1],"ex6-13":[54.2,87.2,546.6,391.4,1],"ex6-14":[53.8,87.3,547.1,391.5,1],"ex6-15":[53.9,87.2,546.5,391.2,0],"ex6-16":[53.6,87.4,546.9,391.8,0],"ex6-17":[53.6,87,546.7,391.3,1],"ex6-104":[53.8,87.7,547.5,392,1],"ex6-105":[53.5,87.3,547.3,391.9,1],"ex6-106":[54,87.9,547.1,392.2,1],"ex6-107":[53.8,87.6,547.4,392.2,1],"ex6-108":[54.3,87.4,547.1,391.9,1],"ex6-109":[53.9,87.6,547.1,392.4,1],"ex6-110":[54.2,87.7,547.3,392.1,0],"ex6-111":[53.9,87.6,547.3,392.2,0],"ex6-112":[53.6,87.5,547.1,392.2,1],"ex6-113":[53.6,87.9,547.6,392,0],"ex6-114":[54.5,87.8,546.8,392,0],"ex6-115":[54.1,87.7,547.6,392.7,0],"ex6-116":[54.2,87.6,547.8,392.4,0],"ex8-1":[42.4,78.1,555.2,390.2,1,-.8,-1.1,-1.9,-.2],"ex8-2":[42.8,76,555.9,388.8,1,.2,-2.4,.5,-1.5],"ex8-3":[43.3,76.2,555.6,388.1,1,0,-1.9,-.2,-.7],"ex8-4":[43,77.5,557.8,390.4,1,-.9,-1.3,-.7,2.2],"ex8-5":[44.3,75.2,554.2,387.4,1,.8,-1.4,-.1,-.4],"ex8-6":[42.2,76.9,554.6,389,1,.9,-1.5,.3,-2],"ex8-7":[42.1,75,554.5,390.5,1,.4,-1.3,0,0],"ex8-8":[42.6,77.2,554.1,387.9,1,.7,-2.3,.7,-1.9],"ex8-9":[43,76.4,556.1,388.3,0,-.2,-1.4,0,-.7],"ex8-10":[45,77.5,556.4,390.3,1,-.4,-1.3,.6,0],"ex8-11":[42.3,77.9,557.2,389.5,1,-.4,-1,.3,1.3],"ex8-12":[43.1,76.1,555.6,388.7,1,.3,-1.8,-.3,-1.5],"ex8-13":[42.3,77.6,555.6,391.2,1,-.5,-.6,-.2,0],"ex8-14":[44.3,75.1,556.4,387.3,1,-.2,-.5,-1.2,0],"ex8-15":[42.7,74.8,557.2,389.6,1,-.3,-1.5,.2,0],"ex8-96":[43.9,79.2,555.1,391.6,1,.3,-1.2,-.1,1.5],"ex8-97":[41.5,78.1,556,390,0,-1.4,-1.2,-2.3,-.6],"ex8-98":[45,78.3,555.5,390.4,0,1.4,-2.1,-.3,-1.4],"ex8-99":[44.2,77.9,555.4,390.1,0,1.3,-2.3,.7,-.9],"ex8-100":[43.2,77.3,555.8,389.9,1,0,-1.3,-1,-1.3],"ex8-101":[43.4,78,555.8,389.7,1,0,-1,-.2,1.4],"ex8-102":[43.8,79.3,556.2,392.3,0,-.6,.1,-1.5,0],"ex8-103":[41.9,77.5,554.8,389.6,1,0,-.7,-.7,-.6],"ex8-104":[42.2,79.1,556.2,391.6,1,-.3,-.1,-2.3,2.3],"ex8-105":[42.3,78.4,556,393.1,0,-1.2,.6,-.1,1.2],"ex8-106":[43.4,78,556,392.7,0,1.2,-.3,-.2,.4],"ex8-107":[43.4,79,558,394,0,0,-1.9,0,.3],"ex8-108":[43.1,78.7,555.3,389.6,0,.7,-1.6,-.5,-2],"bw9-1":[52.2,88,547,414,0],"bw9-2":[52.2,88,547,414,2],"bw9-3":[52.2,88,547,414,2],"bw9-4":[52.3,88,546.9,414,0],"bw9-5":[52.2,88,547.1,414,2],"bw9-6":[52.2,88,547.1,414,0],"bw9-7":[52.2,88,546.8,414,2],"bw9-8":[52.2,88,546.8,414,2],"bw9-9":[52.5,88,546.8,414,0],"bw9-10":[52.1,88,546.9,414,2],"bw9-11":[52.3,88,547,414,6],"bw9-12":[52.2,88,547,414,6],"bw9-14":[52.2,88,547.1,414,0],"bw9-15":[52.3,88,546.5,414,2],"bw9-16":[52.3,88,547.1,414,6],"bw9-17":[52.3,88,547,414,0],"bw9-18":[52.3,88,546.8,414,0],"bw9-19":[52.3,88,547,414,2],"bw9-20":[52.4,88,547,414,6],"bw9-21":[52.1,88,547.1,414,0],"bw9-22":[52.3,88,547.1,414,2],"bw9-23":[52.4,88,546.7,414,6],"bw9-24":[52.2,88,547.2,414,0],"bw9-25":[52.2,88,547.1,414,2],"bw9-26":[52.4,88,546.9,414,6],"bw9-27":[52.2,88,547,414,0],"bw9-28":[52.2,88,547.1,414,2],"bw9-29":[52.3,88,546.9,414,6],"bw9-30":[52.3,88,547.1,414,4],"bw9-31":[52.3,88,547,414,4],"bw9-32":[52.3,88,547,414,0],"bw9-33":[52.2,88,547.1,414,2],"bw9-34":[52.1,88,546.9,414,6],"bw9-35":[52.1,88,547.1,414,0],"bw9-36":[52.1,88,547.1,414,2],"bw9-37":[52.3,88,547.1,414,0],"bw9-39":[52.2,88,547.2,414,0],"bw9-40":[52.3,88,546.8,414,0],"bw9-41":[52.3,88,546.9,414,2],"bw9-42":[52.2,88,547.1,414,2],"bw9-43":[52.2,88,547.1,414,0],"bw9-44":[52.4,88,547,414,2],"bw9-45":[52.1,88,547,414,0],"bw9-46":[52.2,88,547,414,6],"bw9-47":[52.6,88,547.1,414,0],"bw9-48":[52.2,88,547,414,6],"bw9-49":[52.1,88,547.1,414,4],"bw9-50":[52.3,88,547.1,414,0],"bw9-51":[52.2,88,547,414,2],"bw9-52":[52.2,88,547.1,414,6],"bw9-54":[52.2,88,547,414,0],"bw9-55":[52.1,88,547.1,414,0],"bw9-56":[52.2,88,547,414,6],"bw9-57":[52.2,88,547.1,414,6],"bw9-58":[52.2,88,547,414,2],"bw9-59":[52.4,88,546.5,414,0],"bw9-60":[52.3,88,546.9,414,2],"bw9-61":[52.4,88,546.9,414,0],"bw9-62":[52.3,88,546.6,414,0],"bw9-63":[52.2,88,547,414,2],"bw9-64":[52.2,88,547,414,6],"bw9-65":[52.2,88,547.1,414,0],"bw9-66":[52.1,88,547.1,414,6],"bw9-67":[52.3,88,546.9,414,4],"bw9-68":[52.2,88,547.1,414,0],"bw9-69":[52.4,88,546.7,414,2],"bw9-70":[52.3,88,547,414,6],"bw9-71":[52.4,88,546.9,414,0],"bw9-72":[52.2,88,547.1,414,0],"bw9-73":[52.1,88,547,414,6],"bw9-74":[52.2,88,547.1,414,6],"bw9-75":[52.2,88,546.6,414,0],"bw9-76":[52.2,88,547.1,414,0],"bw9-77":[52.1,88,547.1,414,2],"bw9-78":[52.3,88,547,414,6],"bw9-79":[52.2,88,547,414,6],"bw9-80":[52.3,88,547,414,0],"bw9-81":[52.2,88,547.1,414,0],"bw9-82":[52.2,88,546.8,414,2],"bw9-83":[52.2,88,547.1,414,2],"bw9-84":[52.1,88,547.1,414,2],"bw9-87":[52.3,88,547.1,414,0],"bw9-88":[52.2,88,546.9,414,6],"bw9-89":[52.2,88,547.1,414,0],"bw9-90":[52.2,88,546.9,414,0],"bw9-91":[52.2,88,546.9,414,0],"bw9-92":[52.2,88,547,414,2],"bw9-93":[52.2,88,547.1,414,0],"bw9-94":[52.3,88,547,414,0],"bw9-95":[52.2,88,547,414,0],"bw9-96":[52.1,88,547.1,414,2],"bw9-97":[52.3,88,547,414,2],"bw9-99":[61.5,134.7,538.4,428.8,0],"bw9-100":[61.8,135.4,537.6,428.4,0],"bw9-101":[61.6,134.6,538.1,428.7,0],"bw9-102":[61.6,135.5,537.7,428.5,0],"bw9-103":[61.6,135.1,537.9,428.6,0],"bw9-104":[61.6,135.3,538.1,428.5,0],"bw9-105":[61.8,135.3,538.1,428.7,0],"bw9-106":[24.3,79.6,575.3,529.4,0],"bw9-107":[61.4,134.6,532.3,423.5,0],"bw9-108":[61.2,134.5,532.3,424.1,0],"bw9-117":[52.2,88,547.2,414,2],"bw9-118":[52.2,88,547.2,414,0],"bw9-119":[52.2,88,547.1,414,2],"bw9-120":[52.2,88,547.2,414,2],"bw9-121":[61.7,134.6,537.6,428.6,0],"bw9-122":[61.9,134.8,537.8,428.6,0],"xy7-1":[52.1,88,547.2,414,0],"xy7-2":[52.2,88,547.1,414,2],"xy7-3":[52.4,88,546.8,414,2],"xy7-4":[52.2,88,546.9,414,2],"xy7-5":[52.3,88,546.9,414,0],"xy7-6":[52.1,88,547.1,414,2],"xy7-9":[52.1,88,547.1,414,0],"xy7-10":[52.1,88,546.9,414,2],"xy7-12":[52.2,88,547,414,0],"xy7-13":[52,88,547.1,414,2],"xy7-14":[52.1,88,546.9,414,0],"xy7-16":[52.1,88,547.1,414,0],"xy7-17":[52.1,88,547,414,2],"xy7-19":[52.2,88,547,414,0],"xy7-20":[52.2,88,546.6,414,2],"xy7-22":[52,88,547.1,414,2],"xy7-23":[52.2,88,546.7,414,0],"xy7-24":[52.1,88,547.1,414,0],"xy7-26":[52.2,88,547,414,2],"xy7-29":[52.1,88,547,414,0],"xy7-30":[52.3,88,546.8,414,0],"xy7-31":[52.1,88,547,414,0],"xy7-33":[52.1,88,547.1,414,2],"xy7-34":[52.1,88,546.9,414,0],"xy7-38":[52.1,88,547,414,0],"xy7-39":[52,88,547,414,2],"xy7-40":[52.1,88,547,414,0],"xy7-41":[52.6,88,546.6,414,2],"xy7-44":[52.1,88,547,414,0],"xy7-45":[52.1,88,546.7,414,0],"xy7-46":[52.1,88,547,414,2],"xy7-47":[52.1,88,547,414,0],"xy7-48":[52.1,88,547.1,414,2],"xy7-49":[52.1,88,547,414,2],"xy7-51":[52.1,88,547.1,414,0],"xy7-52":[52.1,88,547.2,414,0],"xy7-53":[52.2,88,546.9,414,2],"xy7-54":[52.1,88,547,414,2],"xy7-55":[52.2,88,546.9,414,0],"xy7-56":[52.1,88,547,414,2],"xy7-59":[52.2,88,547,414,2],"xy7-60":[52.2,88,546.6,414,2],"xy7-61":[52.1,88,546.7,414,0],"xy7-62":[52.2,88,547.1,414,2],"xy7-63":[52.1,88,546.9,414,0],"xy7-64":[52.3,88,546.9,414,0],"xy7-65":[52.1,88,547.1,414,2],"xy7-66":[52.1,88,546.8,414,2],"xy7-69":[61.7,134.9,538.3,428.6,0],"xy7-70":[61.6,134.8,538.1,428.7,0],"xy7-71":[61.6,135,537.9,428.5,0],"xy7-72":[61.6,134.6,538.5,428.1,0],"xy7-73":[61.6,134.5,537.8,428.6,0],"xy7-74":[61.3,134.7,538.3,428.6,0],"xy7-75":[61.6,134.6,537.8,428.6,0],"xy7-76":[61.8,134.6,538.1,428.7,0],"xy7-77":[61.7,135.1,537.8,428.8,0],"xy7-78":[61.6,134.8,538.3,428.6,0],"xy7-79":[61.6,135.2,537.8,428.6,0],"xy7-80":[61.7,134.9,538.1,428.8,0],"xy7-81":[61.7,134.7,538.1,428.8,0],"xy7-82":[25.8,79.7,573.6,529.5,0],"xy7-83":[25.8,80,573.6,529.2,0],"xy7-99":[61.8,134.4,537.9,428.5,0],"xy7-100":[61.8,135,537.5,428.6,0],"xy12-3":[67.2,118.7,529.3,441.9,0],"xy12-4":[67.5,118.7,529.4,442.2,3],"xy12-5":[67.3,118.7,529.1,441.9,0],"xy12-6":[67.4,118.8,529.4,442.1,3],"xy12-7":[67.5,118.8,529.1,442,3],"xy12-8":[67.5,118.8,529.3,442.1,0],"xy12-9":[67.3,118.6,529.2,442,0],"xy12-10":[67.3,118.5,529.4,441.9,3],"xy12-11":[67.5,118.9,529.2,442,3],"xy12-14":[67.5,118.6,529.5,442.3,0],"xy12-15":[67.3,118.7,529.3,442.1,3],"xy12-17":[67.3,118.6,529.4,442.3,0],"xy12-18":[67.3,118.6,529.4,442.2,3],"xy12-19":[67.3,118.7,529.3,442.1,0],"xy12-20":[67.5,118.6,529.3,442.2,0],"xy12-23":[67.1,118.5,529.4,442,0],"xy12-24":[67.1,118.6,529.3,441.9,3],"xy12-25":[67.3,118.7,529.3,442,3],"xy12-28":[67.2,118.7,529.4,442,0],"xy12-29":[67.2,118.9,529.3,442.1,3],"xy12-30":[67.6,118.8,529.1,441.7,0],"xy12-31":[67.4,118.6,529.3,442.1,3],"xy12-33":[67.2,118.8,529.2,441.9,0],"xy12-34":[67.4,118.8,529.3,441.9,3],"xy12-35":[67.3,118.7,529.2,442.1,0],"xy12-36":[67.4,118.9,529.3,441.9,3],"xy12-37":[67.5,118.8,529.4,442.1,0],"xy12-38":[67.1,118.9,529.2,442.1,3],"xy12-39":[67.4,118.5,529.4,442.4,0],"xy12-40":[67.5,118.8,529.3,442,3],"xy12-41":[67.3,118.6,529.5,442.3,0],"xy12-42":[67.4,118.7,529.4,442.2,0],"xy12-43":[67.3,118.7,529.4,442,0],"xy12-44":[67.5,118.8,529.2,441.8,3],"xy12-45":[67.3,118.8,529.3,441.8,3],"xy12-47":[67.4,118.8,529.3,442.2,0],"xy12-48":[67.5,118.6,529.3,442.2,3],"xy12-49":[67.5,118.6,529.4,442.3,0],"xy12-50":[67.3,118.9,529.3,442,0],"xy12-51":[67.4,118.6,529.4,442.1,0],"xy12-53":[67.2,118.6,529.2,442,0],"xy12-54":[67.2,118.5,529.3,442,0],"xy12-55":[67.2,118.6,529.4,442.1,0],"xy12-56":[67.2,118.5,529.3,442.2,3],"xy12-57":[67.1,118.7,529.4,442,0],"xy12-58":[67.4,118.6,529.4,442.3,3],"xy12-59":[67.2,118.9,529.2,441.9,3],"xy12-61":[67.6,118.6,529.2,441.6,0],"xy12-62":[67.1,118.7,529.4,442,0],"xy12-63":[67.1,118.6,529.4,442.1,0],"xy12-66":[67.3,118.7,529.2,442.1,0],"xy12-67":[67.1,118.5,529.3,442,3],"xy12-68":[67.3,118.6,529.4,442,0],"xy12-69":[67.2,118.5,529.3,442.1,0],"xy12-70":[67.1,118.6,529.2,442.1,0],"xy12-71":[67.2,118.5,529.4,442,0],"xy12-73":[58.4,196.7,541.7,467.5,0],"xy12-74":[58.4,197,541.5,467.6,0],"xy12-75":[58.5,196.8,541.5,467.5,0],"xy12-76":[58.5,196.5,541.7,467.8,0],"xy12-77":[58.5,196.9,541.6,467.6,0],"xy12-78":[58.5,196.8,541.5,467.6,0],"xy12-79":[58.5,196.9,541.6,467.8,0],"xy12-80":[58.4,196.4,541.6,467.8,0],"xy12-81":[58.5,196.8,541.5,467.7,0],"xy12-82":[58.4,196.3,541.6,467.8,0],"xy12-83":[58.3,196.2,541.8,467.5,0],"xy12-84":[58.4,196.5,542.1,467.9,0],"xy12-85":[58.4,196.4,541.7,467.9,0],"xy12-86":[58.3,196.3,541.5,467.8,0],"xy12-87":[58.5,196.7,541.6,467.7,0],"xy12-88":[58.4,196.9,541.6,467.7,0],"xy12-89":[58.5,196.8,541.6,467.6,0],"xy12-109":[67.4,118.8,529.3,441.9,3],"xy12-110":[67.2,118.5,529.4,442,0],"xy12-111":[67.2,118.5,529.4,442,0],"xy12-112":[67.2,118.5,529.4,442,0],"xy12-113":[58.6,196.8,541.4,467.6,0]};var Yo={"ex6-104":[126,102,-.33,1,[27,84,46,85,55,74,72,69,95,72,121,58,143,57,158,42,185,40,184,54,196,52,193,45,210,39,240,39,212,70,217,98,240,111,254,120,247,127,258,137,256,147,247,139,243,158,232,144,203,151,206,165,180,179,163,169,117,178,112,199,75,199,66,165,65,144,44,137,27,122]],"ex6-105":[186,98,.43,1.06,[122,42,147,42,158,56,164,45,194,50,206,60,223,64,234,78,240,93,271,98,262,110,271,116,261,141,219,129,171,158,185,191,175,198,154,196,159,172,147,201,63,200,45,181,61,155,87,138,122,126,128,110,137,111,150,130,171,138,203,118,215,108,198,86,189,91,185,78,167,74,159,85,142,75,119,72],[152,127,165,107,184,104,194,96,203,108,175,131]],"ex6-112":[167,94,-.47,.97,[51,201,70,166,60,149,78,124,55,134,70,118,67,105,100,98,86,83,87,61,120,54,137,55,129,43,156,43,183,50,211,42,246,49,261,60,258,91,272,94,272,141,259,140,273,172,273,202]],"ex6-113":[129,111,.23,.89,[109,79,120,60,140,54,157,60,166,88,157,119,198,130,193,140,170,145,190,173,206,171,220,148,205,141,222,92,235,132,226,151,222,171,192,187,191,201,168,201,162,191,140,189,137,201,113,199,111,181,130,159,130,142,107,146,96,133,128,118,107,107]],"ex6-114":[145,118,-.22,1.1,[45.5,43,96,43,98.5,60.5,108.5,81.5,128,100.5,141.5,105,151.5,87.5,158.5,103.5,176.5,97,171,109.5,192,75.5,203,43.5,252,43.5,247.5,55.5,236,64,241.5,65.5,232.5,74,235.5,77,223.5,86.5,229,88,220,95.5,210,97,216,100.5,208,108,200,107.5,204,113,196.5,117.5,192,117,193.5,122,188.5,124.5,182.5,123,185,128.5,178,131.5,170,128,174,134.5,170,140,165.5,136.5,167.5,148,174.5,160.5,177.5,151.5,189,151,198,158.5,189,163,177,186.5,170,180,172.5,171.5,162.5,170.5,153,163,140.5,167.5,129,183.5,126,195,118,179.5,109.5,167.5,114.5,163,125,161.5,129.5,143,120.5,138,115.5,133,107.5,136.5,101.5,127,95.5,130.5,90.5,122,84.5,123,78.5,116,83,113,74,114.5,71.5,108.5,78,106.5,66.5,105,65.5,99.5,73.5,97.5,57.5,93.5,55,87.5,66,86,51.5,78,59,76,47,69,51,62.5,43.5,57.5,49.5,55],[96,43.5,141,43.5,154,48,160.5,56,163.5,68.5,160.5,80,149.5,93,136.5,102.5,115.5,92,127.5,75.5,131,62.5,126.5,54.5,98.5,51]],"ex6-115":[153,116,.28,1.04,[30,47,57,60,78,48,93,55,118,48,144,64,155,54,172,66,173,87,215,68,238,48,272,42,275,103,241,122,189,128,175,140,185,149,172,147,171,179,148,183,136,192,127,155,98,140,67,126,29,121]],"ex6-116":[109,125,-.48,1.03,[53,42,97,44,117,75,123,47,136,85,153,57,150,86,178,60,171,91,202,85,185,103,276,81,249,100,278,94,278,111,244,123,278,122,210,144,225,156,166,150,163,170,128,168,116,157,90,183,103,142]],"ex8-105":[135,118,.29,1.08,[2,132,91,122,106,112,120,110,145,90,165,85,230,37,176,98,183,111,221,116,213,72,235,88,246,106,264,107,280,123,291,156,277,163,257,166,263,175,206,164,162,179,152,189,132,192,118,176,101,169,76,196,85,170,100,158,90,132,3,136]],"ex8-106":[172,75,-.35,1.02,[10,170,30,135,49,121,76,117,88,82,105,98,105,129,145,124,159,117,142,80,101,35,185,70,205,67,225,82,248,58,281,46,298,50,279,61,276,75,251,88,230,91,236,111,223,140,213,148,229,168,228,201,213,196,211,159,194,180,173,199,155,200,167,178,167,158,101,178,58,185,22,183]],"ex8-107":[93,131,.43,1.14,[21.5,56.5,29.5,63.5,50.5,58,68.5,52.5,69,38.5,146.5,38.5,154.5,48.5,160.5,38.5,165,38.5,158,55,163.5,60.5,225.5,46,222,52,165.5,69.5,169.5,81,164,89.5,158,101,149.5,106.5,150,93.5,148,84.5,143.5,86,128.5,100.5,146.5,75.5,145,71.5,123.5,67,146.5,68,145,56.5,134,49,122.5,49,115.5,54,114,63,101.5,79,95.5,95.5,106,119,110,132,117,116,148.5,133,157.5,159.5,177.5,162.5,203,163,225.5,155,235,151.5,226,133.5,245,121,267.5,125,277,131.5,280,146,279,164.5,252.5,192.5,245,179.5,225.5,188.5,212.5,195.5,189.5,203,160.5,199.5,146.5,196,132.5,191,102.5,188,94.5,181.5,74,156.5,90,153,79.5,139.5,73,126.5,75,112,65,124.5,67.5,138.5,78,160,77,171.5,70,179.5,59.5,181,50.5,172,47,164,50.5,160,35.5,146.5,27,131,28.5,145.5,17,145.5,5.5,136,4,122,9.5,99.5,28.5,94,42,92.5,58.5,74,36.5,75,22.5,87.5,19,84,27,70.5],[174,138,189.5,125.5,202,106.5,214.5,95,238.5,81,251.5,70.5,263,70,266,79.5,276.5,84.5,283,99.5,280,135.5,267,126.5,268.5,105.5,258,98.5,239,100.5,234.5,92,218.5,99.5,209,110.5,195.5,133.5,187.5,150.5,181.5,149]],"ex8-108":[153,120,-.27,.93,[38,199,69,164,96,143,81,125,86,99,97,83,94,68,120,66,128,47,146,51,158,40,172,42,186,61,198,46,213,45,215,61,228,62,235,79,223,101,222,117,244,134,258,167,280,199,231,200,206,161,177,157,167,181,155,159,149,181,137,161,108,174,90,201]],"xy12-11":[175,148,.32,1.07,[38,145,45,123,63,109,90,129,102,154,121,163,143,153,106,138,107,125,120,130,114,79,166,121,192,123,204,87,194,62,250,81,265,148,242,120,216,124,211,135,225,149,214,157,235,183,227,190,257,195,256,211,234,217,145,217,147,200,129,198,106,183,95,188,77,177,53,195,32,192],[129,92,162,123,128,129]],"bw9-117":[214,86,-.43,1,[22,144,43,120,79,102,79,92,121,96,123,71,146,87,166,83,193,64,202,41,211,41,209,75,230,48,219,77,247,54,263,51,231,92,278,130,267,148,234,109,215,112,209,127,216,162,208,183,234,191,229,204,201,193,192,212,121,212,90,197,65,210,43,210,81,190,97,167,78,174,67,159,22,159]],"bw9-118":[176,128,.36,.91,[91,126,104,99,115,103,128,85,162,80,167,70,175,61,188,60,198,75,184,90,194,120,182,145,201,141,213,165,200,158,201,176,186,164,184,181,162,155,146,165,118,158,111,132]],"bw9-119":[161,105,-.28,.93,[33,70,85,79,90,98,110,73,128,60,118,44,159,44,150,63,181,71,200,56,226,54,241,94,233,120,250,123,227,140,253,153,275,210,128,210,100,182,79,164,75,155,61,149,74,139,81,126,67,114,70,98,39,88]],"bw9-120":[198,104,.44,1.13,[24,185,48,155,26,167,24,130,44,122,79,128,90,110,67,111,40,60,70,54,104,67,138,97,169,82,195,68,172,45,207,44,233,75,258,107,252,117,210,106,208,126,240,131,275,175,243,155,176,160,217,190,190,205,209,211,25,211]],"bw9-121":[167,107,.21,.94,[119,135,127,112,152,85,174,73,194,78,209,96,202,162,172,210,121,195]],"bw9-122":[130,128,-.19,1.12,[98,126,106,106,125,92,143,89,162,91,180,100,193,115,199,138,194,162,178,181,159,189,137,189,119,180,106,164,98,147]],"xy7-92":[164,143,.44,.91],"xy7-93":[195,137,-.49,1.04],"xy7-94":[63,155,.35,.93],"xy7-96":[98,150,-.33,1.06],"xy7-97":[187,140,.58,.98],"xy7-98":[131,131,-.65,1.04],"xy7-99":[86,133,.34,1.12,[56,139,66,115,75,107,69,96,93,83,107,95,129,68,139,68,118,100,142,112,152,144,163,171,138,169,118,188,91,192,66,204,73,180,57,166],[173,103,190,90,213,95,225,70,225,96,243,117,226,127,205,151,185,150,169,122]],"xy7-100":[188,127,-.31,.92,[81,184,89,163,124,145,123,106,135,87,210,74,233,74,249,87,248,108,240,122,173,168,140,202,119,209,92,202]],"xy12-109":[168,138,.35,.93,[32.5,57.5,106.5,57.5,114.5,66,82,72.5,114,89.5,116.5,117,85.5,108.5,57,107,33.5,119],[102.5,74.5,157,77,119,56,235.5,56,215.5,84.5,248,75,264,80.5,221,110,256,111,267,130,233.5,124,206,139,172.5,131.5,159,145.5,154,122,143,116,121.5,116,129,108.5,147.5,105,133,94,105,82]],"xy12-110":[146,85,-.22,1.17,[81,108,84.5,96.5,93,89.5,96,80,103,72.5,113,69,123.5,72.5,129,78.5,136,69.5,148.5,65,158.5,68,166,78,177.5,69.5,188.5,70,198,75.5,201,88,210.5,96,214.5,108,210.5,121.5,200,129,192.5,129,186,124,181,108.5,175,104,169.5,120.5,166.5,136,158,136,149.5,129,140.5,137,132.5,138,121,134.5,113.5,123.5,102,128,93.5,125.5,99,117.5,94,111.5]],"xy12-111":[190,162,.44,1.16,[95.5,202.5,100.5,197,115,185.5,142,172.5,169,160,202.5,150,228.5,143,238.5,143,240,146.5,233,154.5,218,163.5,196,174.5,166.5,187,146,194.5,125.5,202,115.5,214.5,112,217.5,106.5,216,106,206,96.5,206]],"xy12-112":[115,159,-.26,.91,[95.5,75,122.5,83.5,134.5,83,133,89,106,102.5,96.5,99,120.5,90,102,85],[195,88.5,221.5,91.5,235,93.5,223,98,214,98,227.5,106.5,222.5,109,204.5,100,193.5,92]],"xy12-113":[70,136,.42,1.2,[40,99,113,99,91,112,94,140,88,145,104,184,83,176,78,157,64,150,56,176,28,174],[67,108,78,110,84,122,80,136,58,141]]},Jo={"xy12-15":[150,125,.27,0,[83,169,71,158,64,141,67,123,77,112,81,94,97,84,105,74,122,68,136,70,150,85,165,89,175,74,203,64,196,70,229,66,205,79,224,85,231,105,208,89,199,89,209,102,207,122,200,103,196,93,203,122,196,171,214,176,225,188,227,203,217,188,194,182,194,201,214,220,178,215,134,219,108,216,94,208,80,205,71,199,69,182]],"xy12-25":[150,125,.27,0,[71,128,71,113,81,100,105,91,110,70,120,65,136,75,158,74,169,65,185,65,195,89,220,98,231,110,233,130,209,157,203,159,192,174,193,193,217,213,218,222,191,220,175,210,174,197,162,183,134,181,117,197,116,210,100,218,75,220,77,204,100,193,110,172,95,151,78,160,65,157,64,142]],"xy12-34":[150,125,.27,0,[82,131,79,122,91,116,82,106,93,109,117,72,109,98,127,94,144,83,176,80,201,67,200,80,212,73,205,87,218,113,220,143,206,169,168,185,153,192,145,211,131,212,126,196,139,173,122,144,105,159,99,175,82,170,89,145,104,134],[145,194,162,188,178,195,202,194,210,188,224,194,239,187,256,193,254,209,237,211,223,210,197,211,161,211,147,213],[92,174,94,185,92,193,87,197,82,195,81,189,85,194,91,191,91,183,89,174],[111,155,114,173,114,191,117,198,125,201,129,199,128,203,122,204,115,202,111,190,111,173,109,157]],"xy12-36":[150,125,.27,0,[108,176,109,157,135,181,131,162,120,147,120,134,111,125,113,107,125,98,138,76,164,63,144,88,159,87,171,94,185,84,222,76,203,96,211,108,193,112,193,135,209,131,226,127,242,135,248,151,240,174,215,191,199,197,198,216,185,217,184,199,141,194,125,212,102,207,57,166],[154,176,178,174,183,194,146,189],[191,156,204,140,221,133,237,137,241,157,234,174,200,191]],"xy12-38":[150,125,.27,0,[131,63,147,83,154,83,170,63,180,68,167,85,173,93,191,77,198,84,178,107,171,126,181,125,232,108,239,114,203,136,209,154,222,156,220,169,205,170,199,176,214,207,178,216,171,176,156,162,155,139,145,139,140,164,125,177,128,190,118,215,86,208,101,176,91,168,80,169,77,158,90,154,95,136,60,115,67,108,110,130,128,125,127,102,102,85,109,77,128,90,136,84,120,69]],"xy12-42":[150,125,.27,0,[46,84,99,94,84,70,127,101,118,74,132,95,162,77,150,97,204,71,185,93,261,69,227,98,249,93,200,122,231,120,181,139,203,162,176,160,201,174,172,172,186,202,164,190,168,210,154,195,147,216,137,195,124,215,130,188,110,197,121,177,106,163,81,158,98,150,81,146,107,134,80,114,94,117]],"xy12-45":[150,125,.27,0,[84,168,79,151,93,132,91,109,71,85,89,92,88,63,105,71,119,92,134,71,143,84,165,69,180,70,180,89,197,85,184,104,209,107,221,117,212,133,227,134,219,147,231,187,214,214,184,221,169,210,95,214,88,204,66,188,57,153]],"xy12-53":[150,125,.27,0,[102,127,112,118,117,108,139,111,150,117,168,109,187,112,194,124,215,120,208,127,197,131,195,151,176,168,174,160,184,143,163,145,152,149,140,144,129,148,110,139,106,131],[111,91,118,87,129,91,140,98,154,101,184,99,205,100,216,105,220,114,216,122,210,121,216,116,215,109,206,104,190,102,161,103,140,105,123,102]],"xy12-59":[150,125,.27,0,[69,112,72,91,83,83,105,97,96,111,127,107,144,94,172,102,162,77,157,71,177,60,191,65,201,81,218,104,213,123,192,127,203,158,196,171,198,186,186,206,200,212,197,221,167,221,167,203,157,192,145,197,151,219,118,220,120,212,132,207,124,194,123,178,101,175,88,165,94,137,80,132]],"xy12-62":[150,125,.27,0,[90,104,123,108,121,84,136,66,141,89,148,61,160,63,160,86,171,74,173,92,179,95,176,108,209,111,184,131,203,158,197,163,183,155,168,170,174,199,191,220,170,221,157,173,134,168,117,180,119,195,101,210,96,207,109,190,108,177,123,157,116,151,95,164,94,156,104,144,103,129,109,119]],"xy12-63":[150,125,.27,0,[75,86,108,80,123,71,154,72,204,71,190,108,209,104,207,123,224,130,234,152,232,171,221,188,194,197,176,214,153,203,111,194,95,207,101,185,86,170,87,145,95,120]],"xy12-70":[150,125,.27,0,[77,97,113,87,134,66,153,62,175,67,200,87,235,98,228,107,237,116,216,119,228,127,215,128,220,152,239,141,233,160,206,196,190,207,199,217,182,217,170,210,125,210,92,215,103,204,85,182,79,164,87,127,79,126,90,116,71,115,86,106]]};var dl=["ex6","ex8","bw9","xy7","xy12"];function Me(e){let t=/^pokemon:(?:EX6|EX8|BW9|XY12):([a-z0-9]+-\d+):en::$/.exec(e)?.[1]??e,[a,o]=t.split("-"),i=dl.indexOf(a);if(i<0)return;let r=parseInt(o,10);return{key:t,series:i,number:r,frame:Xo[t],entry:Yo[t],reserve:Jo[t]}}function lt(e,t){return t===6||e.key==="xy12-112"||!e.reserve&&(!e.entry||t===10)}var pl=`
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
  ${$o}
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
`,er=`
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
    ${We}
    epochTint=pkTint;
    epochZone=pkZone;
  }else{
    ${pl}
    epochTint=pkTint;
    epochZone=pkZone;
  }
  vec3 pkTint=epochTint;
  float pkZone=epochZone;
`;var tr={"base1-1":[64,99.5,538.7,434.1,0,-.4,-.1,-.7,1],"base1-2":[63.5,98.3,538,432.8,-.1,.9,-.3,.6,1],"base1-3":[62.8,101,536,433.8,.1,.9,.5,1.5,0],"base1-4":[64.9,99,538.4,433.1,-.7,.2,-.7,.2,1],"base1-5":[63.8,99.9,537,434.3,-.3,.1,0,-.1,0],"base1-6":[65,99.9,535.9,432.9,.8,.6,1.6,.7,1],"base1-7":[63.5,99.2,535.5,433.8,0,-.6,.7,-.1,0],"base1-8":[64.3,99,538,433,.2,1.1,.1,1.9,1],"base1-9":[62.1,100,535.9,432.7,-.4,1.2,-.6,1.2,1],"base1-10":[65.4,98,537.5,432.1,0,-1.6,.4,-1.2,0],"base1-11":[65.9,101.6,539.1,435,-.8,1.4,-1,1.8,1],"base1-12":[63.2,100.8,535.6,433.9,-.1,.7,.4,1.1,1],"base1-13":[64.4,101.3,538.9,435.7,-.1,.6,-.2,.8,1],"base1-14":[61.5,100.1,536.8,434.2,-.7,1,-.1,1.1,1],"base1-15":[63.9,99.7,536.9,432.5,-1.2,2.2,-1.1,2.9,1],"base1-16":[63.7,97,537.6,430.9,-.8,1,-.7,.9,0],"base3-1":[60.6,93.9,539.1,429.9,-.3,-.8,.1,-.2,1],"base3-2":[60.5,92.2,540.1,428.5,-.7,1.6,-.8,1.8,0],"base3-3":[60,92.7,537.7,428.9,-.2,.6,1,.8,0],"base3-4":[61.8,94.3,539.6,428.9,-1,.8,-1.1,1.1,1],"base3-5":[60.7,91.9,539.9,428.4,.5,.3,0,.4,1],"base3-6":[59.9,93.9,539,430.7,.8,.8,.7,1.1,1],"base3-7":[61.6,95.7,540.7,429.5,-.3,1.5,-1,1.4,0],"base3-8":[59.1,94.8,539.5,430.3,.2,.6,.6,.5,1],"base3-9":[62,92.4,538.7,428,1.6,.4,.5,.3,1],"base3-10":[61.5,94.4,539.4,428.8,-.5,.1,-.3,.2,0],"base3-11":[61.5,94.7,537.9,427.6,-.4,1.8,-1,1.9,1],"base3-12":[60.2,92.6,537.8,428.1,.7,.9,.9,1,0],"base3-13":[61.8,95.1,542.2,430.4,-.8,.5,-.6,.8,1],"base3-14":[62,92.8,537.8,427.5,-.5,1.2,-.4,1.5,1],"base3-15":[60.7,93.2,537.9,426.1,-.3,1.3,-.4,1.7,0],"base5-1":[62.9,95.4,537.2,429.2,.2,-1.1,-.5,-.9,1],"base5-2":[64.6,94.9,535.7,428.2,1,.5,-2.1,.6,1],"base5-3":[63.2,94.8,536.1,428.1,-.3,1.9,.1,1.4,1],"base5-4":[64.6,96.4,534.7,429.3,-.1,-.2,.1,-.8,1],"base5-5":[66.3,95.2,535.1,427.3,-.7,1.3,-.6,1.6,1],"base5-6":[65.4,97,533.8,429,.7,.7,.8,.6,1],"base5-7":[65.8,99,536.9,431.5,0,.1,0,0,1],"base5-8":[66.1,96.1,537.2,429.5,.8,1,.7,0,1],"base5-9":[63.4,95.5,534.4,428.6,.2,1.4,.4,1,1],"base5-10":[64.7,96,535.5,428.7,-.9,.5,-.7,.1,1],"base5-11":[65.9,99.2,534.8,429.6,0,1.9,-1,1.9,1],"base5-12":[64.1,97,536.8,428.8,-.6,1.9,-.6,1.8,1],"base5-13":[65.1,97.7,535.6,429.6,1,-.2,-.7,-.3,1],"base5-14":[63.1,96.3,536.3,429,.4,.8,.6,.8,1],"base5-15":[55.3,189.1,556.5,466.7,.2,1.9,.4,1.5,0],"base5-16":[54.1,188.8,557.4,467.5,.1,.6,.1,.3,0],"base5-17":[18.1,121,582,617.1,-.6,1.1,.1,1,0],"base5-83":[63.8,94.6,536.2,427.7,-.2,2.6,-.3,1.8,1],"neo1-1":[65.9,98,531.9,428.1,-.6,-.1,-.8,.7,2],"neo1-2":[64,96.8,532.8,427.3,.5,0,.3,0,2],"neo1-3":[65.2,96.2,535.2,427.6,-.1,.8,.8,.7,2],"neo1-4":[66.7,96.8,534.6,427.7,.1,.1,.1,0,2],"neo1-5":[66.2,98.8,531.9,428.6,.4,-.1,.5,-.3,2],"neo1-6":[66.2,100.6,532.4,430.3,-.4,.8,0,.9,0],"neo1-7":[68.6,100.2,536.1,429.5,.1,-.3,.8,-.1,2],"neo1-8":[66.7,98.2,533,428.4,.4,-.6,.4,.4,2],"neo1-9":[66.3,100.1,533.1,429.2,.8,-.2,-.2,.8,0],"neo1-10":[65.5,97.3,533.9,427.9,-.9,-.8,-.1,-1.4,2],"neo1-11":[64.9,97.9,533.8,428.8,-.1,.9,0,1.4,2],"neo1-12":[63,97.3,535.5,429.4,-.5,.8,.7,.9,0],"neo1-13":[67.8,99.1,535.4,430.6,-.7,-.2,-.7,-.1,0],"neo1-14":[66.6,98,534.9,428.5,.4,.3,-.1,.3,2],"neo1-15":[63.2,94.7,535.2,428.1,-.1,1.3,-.2,1.4,2],"neo1-16":[68.1,97.3,535.1,427.7,.4,-.2,.7,-.4,2],"neo1-17":[65.6,96.7,532.7,427.7,.3,-.2,.8,-.4,2],"neo1-18":[65.1,97.4,534.7,428.3,.1,1.3,0,.7,2],"neo1-19":[23.2,116.3,579.2,606.1,-.5,.3,-.6,.4,0],"neo4-1":[61.7,96.2,535.4,430,.1,1.6,.2,.8,2],"neo4-2":[64.6,96.1,537.3,431.6,-1.9,2.6,0,.9,2],"neo4-3":[62.6,98.6,536.5,432.1,-.8,.8,0,1,2],"neo4-4":[59.8,96.6,533.8,429.9,1,1.5,-.6,1.5,2],"neo4-5":[61.2,96.6,534.5,432.4,-.5,0,-3.8,-.4,2],"neo4-6":[62.6,96.3,534.1,431,1.2,.9,1.9,.9,2],"neo4-7":[64.1,96.8,536.8,429.8,0,.2,.3,1.6,2],"neo4-8":[63,97.4,534.1,430.5,.4,.2,2.7,.6,2],"neo4-9":[63.9,97,534.3,430.2,-.5,.1,.1,.1,2],"neo4-10":[64.3,98.9,535.8,430.6,-.5,2.4,-1.1,1.6,2],"neo4-11":[64.4,99,534.6,431.7,-.7,1.6,-1.7,1.8,2],"neo4-12":[64.3,98.5,535.1,430.8,-.2,1,.6,1,2],"neo4-13":[63.2,97.7,534.4,431.5,3.1,.5,.9,0,2],"neo4-14":[62.3,98.8,533.7,432.3,-.2,1.8,-.3,1.3,2],"neo4-15":[63.8,98.1,535.4,431.1,.1,-.3,-3.1,.1,2],"neo4-16":[18.4,119.6,578.5,614.9,-.1,1.7,.3,1.8,0],"neo4-106":[66,97.3,535.7,429.4,-.4,1.1,.1,1.7,0],"neo4-107":[66.2,96.6,536.5,430.6,1,1.4,-.9,.9,0],"neo4-108":[64.6,98.9,537.1,431.5,-.7,.8,0,1.3,0],"neo4-109":[65.3,98.3,534.7,431.8,.1,1.1,-.3,2,0],"neo4-110":[64.2,97.5,535.6,432.7,.3,.1,-.8,2.5,0],"neo4-111":[63.5,99.4,535.1,430.7,-.4,1.7,-.2,1.8,0],"neo4-112":[65.5,96.7,535.1,430.4,-.7,.4,-.3,.5,0],"neo4-113":[65,97.8,536.5,430.9,-.8,.2,-.7,3.6,0]};var ul={"base1-1":[23,123,-.29,.86,[70,6,108,38,132,37,172,10,145,55,161,73,144,85,164,95,177,98,191,132,201,141,194,158,176,155,177,168,143,169,137,137,122,114,104,116,93,134,102,154,68,166,41,161,37,151,52,142,61,108,70,104,80,78,73,65,89,51]],"base1-2":[208,40,.34,1.04,[51,40,67,19,94,17,117,19,123,31,150,48,156,30,168,24,179,35,187,89,183,113,184,137,194,150,173,155,164,167,137,162,118,151,94,165,66,163,78,149,71,132,70,105,49,102,45,92,61,66]],"base1-4":[145,21,-.38,1.02,[74,20,141,74,161,65,178,13,168,5,218,27,232,58,235,93,217,70,197,64,175,79,194,96,183,108,205,127,211,144,200,151,201,164,192,163,177,160,175,155,166,146,135,144,128,158,111,167,116,155,90,151,72,139,54,123,73,104,86,113,80,130,110,138,114,117,89,130,78,120,94,116,112,106,69,83,82,73,83,41],[88,37,91,71,125,78]],"base1-10":[41,25,.25,.88,[92.5,9,99.5,9.5,108,17.5,122,14.5,129,10.5,137,10,132,32,134,40.5,141,50.5,143.5,67,147.5,75,161,82.5,171.5,82.5,180,84.5,185.5,96.5,186,109.5,180,128,170,138,160,143.5,165,153,170,163.5,158.5,163.5,154.5,167,146,164,141,158.5,147.5,146,143.5,142.5,131,142.5,118,138,116,148.5,122,153,112.5,157.5,93.5,163,82.5,161.5,81,156,88,150.5,105,149,109.5,144.5,99,125.5,97.5,114,102,98,81.5,91.5,70.5,95.5,70,73.5,78.5,79,87,78.5,88.5,89,101.5,90,109.5,77,110.5,64.5,102,62.5,92.5,65,91.5,54,87.5,46.5,89,36,92,25.5],[157.5,135,157.5,116.5,162.5,96,168.5,89,176,89,179.5,100.5,176,117.5,164.5,131.5]],"base1-15":[14,78,.44,1.06,[0,159,42,103,6,106,27,78,48,69,46,47,64,25,104,8,128,18,152,9,201,30,207,73,190,91,223,111,238,164,201,165,171,166,149,163,126,167,101,164,74,156,60,153,38,159]],"base1-16":[37,98,-.19,.8,[4,29,75,40,50,14,96,51,100,9,111,50,147,19,132,47,177,15,162,39,233,14,175,63,205,68,151,84,176,103,144,109,148,139,121,121,129,146,119,137,117,163,112,141,97,159,105,135,85,141,99,120,82,144,85,116,52,99,76,90,47,90,77,77]],"base3-2":[26,116,.27,.97,[4,4,40,19,78,78,72,24,82,40,105,8,106,42,133,33,114,64,124,78,158,49,179,14,232,1,228,26,219,43,191,59,207,60,196,70,155,81,174,87,149,98,161,109,208,95,231,101,230,123,194,142,160,145,176,163,153,157,140,146,151,159,147,162,137,158,127,149,121,144,69,137,50,153,55,167,42,156,47,135,71,128,92,126,75,99,65,107,57,86,26,90,45,78,11,54,24,53]],"base3-4":[181,70,-.34,.76,[36,106,37,73,73,41,77,66,99,45,101,30,79,29,64,17,68,14,82,24,114,22,110,13,122,8,119,16,130,26,144,54,137,68,150,77,155,112,174,107,176,118,196,127,201,144,196,151,181,158,172,159,180,150,180,145,168,142,149,142,132,158,116,164,71,158,58,139,67,116,86,94,77,89,64,98,48,87]],"base3-5":[200,113,.17,1.05,[71,1,95,25,99,15,100,24,125,23,130,31,185,4,168,33,179,24,170,41,183,43,173,63,178,65,172,79,176,108,166,149,154,167,138,166,132,147,97,140,83,145,80,133,70,114,55,120,57,87,67,62,73,41]],"base3-12":[174,134,-.24,.87,[27,13,54,5,77,8,97,40,95,15,111,42,132,11,118,61,126,81,155,33,161,4,207,4,199,47,182,71,165,84,138,103,143,124,156,136,154,149,147,166,86,166,81,155,81,140,117,144,97,113,92,91,53,62]],"base3-15":[104,146,.32,1.14,[1,29,71,44,33,8,96,53,99,8,112,51,146,14,133,44,182,10,157,40,239,6,177,68,210,65,154,85,199,111,161,102,177,122,143,130,136,113,118,136,126,153,114,143,97,165,97,145,76,155,91,127,58,139,81,113,30,98,63,85,34,70,66,78]],"base5-3":[53,14,.19,1.02,[44,60,56,38,96,39,121,20,138,0,156,3,138,30,164,37,175,64,164,108,204,131,150,120,133,138,127,155,116,155,111,161,90,165,88,149,87,124,65,130,89,112,75,84,53,80]],"base5-4":[88,18,-.41,1.15,[12,175,5,154,2,136,11,109,40,73,43,53,68,43,90,35,109,15,119,17,138,2,153,3,126,34,148,27,140,59,134,80,154,97,166,86,174,65,156,58,146,70,136,62,159,44,180,9,178,34,200,20,182,44,196,82,196,116,213,104,227,91,225,113,240,112,240,155,204,136,184,130,204,175,100,175,106,147,119,137,139,122,152,119,125,120,122,107,150,110,128,97,106,101,97,79,79,72,48,83,31,108,29,145,55,175]],"base5-5":[184,53,.37,1.04,[13,31,93,6,85,40,91,54,108,24,123,17,140,21,149,0,147,23,174,54,159,48,146,74,178,64,189,111,164,93,137,94,155,108,195,113,222,87,226,106,213,129,167,145,174,158,161,166,126,146,95,139,85,165,68,163,70,137,63,111,68,94,56,83,69,65,50,51]],"base5-83":[203,134,-.21,.83,[33,4,59,53,82,33,107,32,118,0,134,0,135,19,155,26,145,53,166,77,200,98,231,142,168,110,148,130,108,155,94,152,90,131,76,126,85,155,31,123,9,102,54,123,48,105,65,111,51,88]],"neo1-4":[37,62,.41,.94,[44,174,39,174,28,164,22,164,15,150,30,133,29,116,41,133,51,124,54,151,70,110,67,81,88,75,68,55,85,59,72,13,110,34,116,20,133,48,146,43,143,27,161,38,160,4,181,34,186,22,190,64,208,58,214,72,202,93,181,102,202,116,214,139,212,149,205,151,203,141,191,120,175,112,155,104,151,129,158,138,171,147,169,163,163,174]],"neo1-9":[117,154,-.32,1.02,[8,24,10.5,18.5,19.5,13.5,25,13,31,5.5,36,3,51.5,1.5,66.5,7.5,93,19,102,11,103.5,25,112,27.5,125,15.5,134,10.5,148.5,10,158,14,166,25.5,172,40.5,178,44,189.5,37.5,199,31,199,23.5,195,17.5,182,10.5,167,6,163.5,1.5,201,.5,210.5,10,216,19.5,218,33,215,48,201.5,66,213.5,89,220,108.5,222.5,121,223,138,228,152,226,157.5,217.5,165.5,218,175,171.5,175,166.5,168,165,156.5,162.5,151,167,139.5,180,138,186,126.5,188.5,103.5,185.5,87,177,77.5,176.5,93.5,173.5,103,169.5,108.5,168.5,119.5,163,124,152.5,121.5,151.5,106.5,141,101,127.5,117.5,120,115,114,109,123.5,95.5,118.5,88.5,119.5,77,127,56.5,131,53,125.5,47,121.5,47,116.5,52.5,110.5,79.5,107,90.5,98,88,95.5,93.5,86.5,88,81,77.5,77.5,61.5,71,48,53.5,50.5,40,50.5,20.5,57,15,52,13.5,43,21.5,39.5,12.5,32],[95,85.5,99.5,75.5,105.5,64.5,107.5,75.5,105,86.5,99,83.5]],"neo1-10":[76,43,.33,.95,[51,127,95,101,118,74,93,65,82,35,87,4,87,25,121,0,94,30,114,27,151,59,172,51,193,93,181,138,171,151,164,157,149,154,135,158,132,167,125,174,116,174,109,163,104,145,102,150,98,164,91,164,81,158,77,132]],"neo1-12":[220,61,-.45,.96,[74,60,97,4,119,64,136,57,144,37,184,32,159,86,147,87,148,112,138,128,157,128,166,151,148,158,134,140,133,149,140,159,140,165,136,167,126,164,118,154,104,155,94,163,83,164,86,150,85,125,71,118,81,107,72,88,82,68]],"neo1-15":[86,126,.29,1.2,[19,78,37,45,76,22,93,28,98,24,104,43,115,32,138,35,148,46,178,11,188,17,169,51,184,77,215,85,195,95,208,99,218,130,203,157,192,165,198,128,185,102,151,100,166,87,148,77,125,108,134,78,102,78,81,94,67,99,32,94]],"neo1-17":[199,107,-.28,.84,[41,166,54,153,59,139,72,117,43,132,64,95,60,107,67,82,82,57,51,40,90,31,74,5,161,3,157,24,177,4,166,46,183,33,165,73,176,83,171,99,151,96,142,107,163,132,150,156,159,167,144,165,122,148,102,146,82,151,62,165]],"neo4-106":[142,61,.41,.97,[22,175,30,164,43,154,62,149,68,145,75,131,78,122,85,115,69,104,62,93,46,89,56,86,47,79,61,79,99,100,90,81,91,66,102,44,114,33,121,11,126,0,137,0,125,22,161,0,198,0,197,35,189,62,206,41,217,17,212,41,204,59,192,72,180,81,161,105,128,119,146,124,164,139,150,141,132,136,134,144,122,141,113,131,108,154,110,161,117,163,124,175,106,175,96,167,92,159,91,142,82,146,74,153,79,162,81,175]],"neo4-107":[119,64,-.22,1.12,[17,88,19,56,27,36,52,17,57,30,74,36,93,41,100,49,117,42,119,34,137,18,133,0,200,0,219,11,222,17,196,8,178,9,175,18,147,21,127,42,181,48,207,60,224,77,230,97,226,114,215,130,198,140,165,151,151,154,149,150,183,142,200,125,208,103,204,89,180,78,170,77,176,95,167,97,172,109,155,103,154,96,126,100,120,120,107,115,88,115,82,109,88,98,75,86,62,88,51,111,43,116,40,104,39,78,47,84,55,75,55,84,85,61,95,56,84,44,70,51,45,47,32,52,23,67,19,90]],"neo4-108":[119,76,.26,1.1,[42,48,56.5,36.5,77.5,25.5,90.5,22,96,15.5,130,10,151,11,173,21,165.5,30,124.5,47,132,52,142,53.5,149.5,63.5,165,69,175,45.5,184.5,20,188,19,200,25,204.5,73,193.5,106,179,135,184,100.5,185,45.5,170.5,73,160.5,85,165.5,96,158.5,95,167.5,114,160,112,165.5,123,166,132,181,140.5,184.5,157.5,174.5,152,162.5,148.5,131.5,153,122,158.5,127.5,136,125,126,116,113,101.5,141,97.5,174,84.5,174,87,149,85,144.5,88,143,90,116,85.5,115,94,100.5,91.5,96.5,49.5,92.5,55,103,50.5,124,52,169,42.5,150.5,34.5,125.5,32.5,94.5,37,84.5,44,78.5,67,90,86.5,91.5,95,70,84.5,85,78.5,84,75,56,66.5,56,77,46],[133,114.5,141,107,142,115.5,137,133,134.5,133.5]],"neo4-109":[165,64,-.42,.97,[66,105.5,64.5,82,67,61.5,73.5,45.5,83.5,33,90,30,95.5,31,98,37.5,96,56,79,90,76.5,107,95.5,108.5,114,112.5,132,111.5,148.5,107.5,150.5,103,133.5,104.5,128.5,102,126,92,121.5,89.5,121,81.5,122.5,65,126,56.5,140,35.5,146,22,152.5,21,161,27.5,177,6,186,7,192,10.5,191,37.5,194.5,59.5,204,63,212,70.5,216,81.5,215.5,94.5,212,104.5,206.5,111,214.5,112.5,220.5,119,221.5,124.5,241,154.5,241,175.5,226,175.5,223.5,159,218,145.5,211,137,206.5,136,199,143.5,197.5,153.5,200.5,162,213,175.5,142.5,175.5,154.5,162.5,160.5,152,158,139.5,149,131.5,147.5,120.5,109.5,124,85.5,131.5,91,142.5,104,157.5,131,175.5,107.5,175.5,88.5,156,74,131.5,64.5,131.5,53,140.5,38.5,137,27.5,135,24.5,128,24.5,121.5,21.5,117.5,22.5,108.5,27.5,100.5,35,95.5,46,95,55,98],[193.5,73,200,75.5,203,81.5,204,90.5,201,99.5,196,103.5]],"neo4-110":[165,93,.16,.83,[56,90,62,38,72,0,84,0,85,9,99,10,103,7,90,52,86,72,96,60,116,45,133,36,151,33,152,0,210,0,207,37,220,44,241,66,241,104,221,140,241,163,241,176,99,176,113,157,96,146,82,127,76,104]],"neo4-111":[82,99,.39,.97,[0,41,12,53,19,42,30,33,30,0,38,0,44,15,48,15,57,1,65,1,52,33,70,46,101,45,99,55,82,60,110,70,122,38,142,10,157,5,172,5,181,9,185,17,183,24,133,57,119,82,127,111,158,132,154,87,241,159,241,166,201,158,169,145,169,174,153,174,132,144,122,124,110,82,106,108,119,120,116,159,110,169,91,168,104,130,100,121,76,120,34,137,24,131,32,122,49,121,40,100,27,97,30,85,15,77,3,67],[128,52,150,17,171,10,179,16,176,24]],"neo4-112":[97,71,-.27,.89,[15,42,26,24,57,29,72,18,94,12,115,0,141,0,154,10,180,0,213,0,166,30,166,34,185,41,190,59,187,76,195,97,191,111,213,131,208,135,183,119,173,137,176,156,185,158,203,175,139,175,145,151,139,146,139,135,144,110,119,132,97,141,65,144,43,133,26,111,20,81,26,56]],"neo4-113":[122,94,.32,.9,[17,175,19,169,32,164,44,155,52,142,59,121,39,130,56,102,31,114,56,90,32,86,28,75,37,77,66,63,48,60,68,39,60,40,92,11,95,17,99,11,104,36,129,61,154,72,161,66,157,78,151,84,157,96,149,93,152,109,163,120,169,132,168,146,164,149,161,160,149,175]]},hl=["base1","base3","base5","neo1","neo4"];function Pe(e){let t=/^pokemon:(?:BASE[35]|NEO4):([a-z0-9]+-\d+):en::$/.exec(e)?.[1]??e,a=hl.indexOf(t.split("-")[0]);if(!(a<0||!/^([a-z]+\d)-\d+$/.test(t)))return{series:a,entry:ul[t],frame:tr[t]}}function wa(e,t=240,a=180){let o=new Uint8Array(t*a),i=[];for(let s=0;s<a;s++){let n=s+.5;i.length=0;for(let l=4;l<e.length;l++){let c=e[l];for(let d=0,f=c.length-2;d<c.length;f=d,d+=2){let p=c[d+1],u=c[f+1];p>n!=u>n&&i.push(c[d]+(n-p)*(c[f]-c[d])/(u-p))}}i.sort((l,c)=>l-c);for(let l=1;l<i.length;l+=2)o.fill(255,s*t+Math.round(i[l-1]),s*t+Math.round(i[l]))}let r=new Uint8Array(t*a*2);for(let s=0;s<o.length;s++){let n=s%t,l=o[s],c=n>0?o[s-1]:l,d=n+1<t?o[s+1]:l,f=o[s-t]??l,p=o[s+t]??l;r[2*s]=(l*3+c+d+f+p)/7,r[2*s+1]=128+(d-c+f-p)*.24}return{w:t,h:a,out:r}}var ar=`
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
`;var ml="pokemon-sv3pt5";function nt(e,t){if(e&&e!==ml)return;let a=Number(/^sv3pt5-([1-9]\d{0,2})$/.exec(t)?.[1]);return a<=207?a:void 0}var or=`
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
`;var gl={sm115:[18],sma:[3,7,10,12,18,22,28,29,31,35,37,39,40],sm12:[16,20,69,82,85,102,115,124,139,142,145,152,163,176],swsh7:[4,16,34,50,73,103,109,115,131],cel25:[14,15,21],swsh8:[3,53,57,64,107,108,130,139,161,178,189],swsh11:[3,8,13,17,20,26,29,37,45,66,76,84,88,107,134],swsh12pt5:[89],sv8pt5:[5,8,13,22,25,29,33,37,40,59,70,78,80],sv3pt5:[15,26,34,45,68,85,94,101,105,110,121,130,134,135,136,139,141,142,149]};function vl(e){let[t="",a=""]=e.split("-");return gl[t]?.includes(Number(a.replace(/^SV/,"")))?t.startsWith("sv")?3:t.startsWith("sm")?1:2:0}function Ta(e,t,a,o=!1){let i=e.split(":")[2]??e,s={family:0,badge:t.layout===0&&t.selected==="regular"?vl(i):0,accent:0};if(Pe(e)||nt("",e))return s;let n=Me(e);if(n){let c=t.process===0?1:[2,3,6].includes(t.process)?2:[10,24].includes(t.process)?3:5;return{...s,accent:lt(n,t.process)?c:0}}if(i==="swsh7-215"&&o)return{...s,family:4};let l=a==="paper"?1:a==="engraving"||a==="etched"||a==="gilt"?3:a==="satin"||a==="nacre"?2:a==="prism"||a==="glass"?4:5;return t.specialty?{...s,accent:l,...xa[t.specialty]}:{...s,accent:l}}function bl(e){return!!e?.endsWith(" \xB7 \u6A2A\u7248\u7FA4\u50CF")}function ct(e){return e?bl(e)?1:e.includes("\u6A2A\u7248\u6218\u573A")?-1:e.startsWith("\u6D1B\u5361\u7EB3")&&e.includes("\xB7 \u5730\u70B9 \xB7")?1:0:0}function rr(e){return-ct(e)*Math.PI/2}var yl=["","\u9519\u91D1","\u51B7\u94F6","\u6731\u6F06","\u7FE0\u91C9","\u7D2B\u91C9","\u73E0\u6BCD","\u4E4C\u6F06"],xl=["paper","gilt","silver","enamel","enamel","enamel","nacre","etched"];function Sa(e){if(!e.id.startsWith("sgs:")||!e.silk)return;let[t,a,o,i,r]=e.silk,s=Number(e.rarity[1]),n=yl[t]??"\u7D20\u94F6",l=s===1?e.pressPlate?n+"\u63CF\u7EBF":"\u58A8\u7EBF\u6E05\u6F06":s===2?n+"\u6D6E\u5370":n+"\u6D6E\u96D5",c=e.gilt?.[2],d=e.gilt?["\u7EC7\u9526\u7EE2\u5149",e.gilt[1]]:[s===1?"\u751F\u5BA3\u67D4\u5149":s===2?"\u7EE2\u9762\u67D4\u5149":"\u7EC7\u9526\u7EE2\u5149",l];c&&d.push(c);let f=e.gilt?/紫晶/.test(e.gilt[1])?5:/翠釉/.test(e.gilt[1])?4:/银/.test(e.gilt[1])?2:1:t,p=e.gilt?c?/云母/.test(c)?8:/朱漆|流火|火漆/.test(c)?3:/翠釉|青玉/.test(c)?4:/紫釉/.test(c)?5:/金/.test(c)?1:/银/.test(c)?2:6:0:t;return{kind:t,level:s,alloy:f,glaze:p,angle:a*Math.PI/180,x:o*.01,y:i*.01,previous:r,stock:s===1?"paper":s===2?"satin":xl[t],wide:ct(e.subtitle)===1,layers:d,label:e.gilt?e.gilt[0]+" \xB7 "+e.gilt[1]:l}}var kl={stock:[1,"\u67D4\u5149\u7EB8","\u7EB8\u9762\u67D4\u5149","\u58A8\u7EBF\u6E05\u6F06","paper"],gloss:[2,"\u4EAE\u58A8","\u7F0E\u9762\u67D4\u5149","\u4EAE\u58A8\u7EC6\u95EA","satin"],satin:[3,"\u4E1D\u7F51\u538B\u5370","\u58A8\u8272\u4E1D\u5149","\u7EC6\u7EB9\u538B\u5370","enamel"],relief:[4,"\u73E0\u5149\u6D6E\u5370","\u73E0\u5149\u6CB9\u58A8","\u8F6E\u5ED3\u6D6E\u96D5","engraving"],epic:[5,"\u5F69\u94F6\u6D6E\u5370","\u5F69\u94F6\u5E95\u7B94","\u58A8\u7EBF\u6D6E\u96D5","silver"],pearl:[6,"\u73E0\u6BCD\u6C34\u5F69","\u73E0\u6BCD\u67D4\u5149","\u4E91\u6BCD\u7EC6\u95EA","nacre"],dusk:[7,"\u591C\u8272\u4EAE\u6F06","\u6DF1\u8272\u4EAE\u6F06","\u6D41\u5149\u7EC6\u7EBF","enamel"],prism:[8,"\u8679\u5F69\u7248\u753B","\u5206\u8272\u8679\u7B94","\u58A8\u7EBF\u538B\u5370","glass"],sketch:[9,"\u94DC\u58A8\u624B\u7A3F","\u7EB8\u7EB9\u538B\u5370","\u94DC\u58A8\u8680\u523B","etched"],frame:[10,"\u5F69\u91C9\u9576\u91D1","\u5F69\u91C9","\u91D1\u7EBF\u538B\u5370","gilt"],tide:[11,"\u6D41\u5F69\u73E0\u5149","\u6D41\u5F69\u6CB9\u58A8","\u73E0\u5149\u7EC6\u95EA","nacre"],medal:[12,"\u91D1\u7B94\u6D6E\u5370","\u91D1\u7B94\u629B\u5149","\u5F69\u58A8\u6D6E\u96D5","gilt"],frost:[13,"\u51B0\u6676\u94F6\u7B94","\u51B7\u94F6\u6298\u5149","\u6676\u7802\u538B\u7EB9","silver"],jewel:[14,"\u7409\u7483\u5957\u8272","\u7409\u7483\u504F\u5149","\u4EAE\u58A8\u538B\u5370","enamel"]},ir={"01":"pearl","02":"pearl","03":"relief","04":"dusk","05":"prism","06":"sketch","07":"frame","08":"tide","09":"medal",10:"dusk",11:"frost",12:"frame",13:"jewel",14:"tide"},wl={"01:205":"medal","01:213":"dusk","01:216":"relief","02:205":"medal","02:207":"jewel","02:208":"prism","02:214":"tide","03:205":"dusk","03:206":"medal","03:209":"dusk","03:217":"tide","04:206":"medal","04:207":"frame","04:213":"jewel","04:221":"relief","05:207":"pearl","05:210":"dusk","05:214":"pearl","05:220":"pearl","07:205":"pearl","07:210":"jewel","07:217":"medal","07:218":"frost","08:212":"medal","08:213":"frost","08:220":"prism","08:222":"medal","09:223":"pearl","09:228":"dusk","09:232":"jewel","09:233":"prism","09:236":"pearl","09:237":"tide","09:240":"frost","10:224":"medal","10:231":"frame","10:234":"medal","10:236":"frost","11:223":"tide","11:224":"pearl","11:228":"tide","11:230":"jewel","12:223":"medal","12:226":"tide","12:228":"dusk","12:239":"medal","13:227":"prism","13:230":"medal","13:234":"frame","13:235":"pearl","13:236":"pearl","13:238":"medal","13:243":"dusk","14:223":"medal","14:224":"frame","14:227":"dusk","14:228":"prism","14:233":"frame","14:236":"frost","14:239":"medal","14:240":"dusk"},Tl={"09:241":["frame","\u7425\u73C0\u91D1\u7B94",.61,.222,.143,.21,.392,.091,-.67,1],"09:242":["jewel","\u73AB\u7470\u91D1\u7B94",.42,.221,.143,.865,.34,.075,.41,1],"10:241":["pearl","\u91D1\u4E1D\u629B\u5149",.321,.184,.113,0,0,0,-.39,1],"10:242":["dusk","\u84DD\u7130\u504F\u5149",.645,.198,.112,0,0,0,.81,2],"11:241":["medal","\u7D2B\u94DC\u5957\u8272",.48,.145,.083,0,0,0,-.56,3],"11:242":["tide","\u6D41\u94F6\u538B\u7EB9",.55,.196,.171,.44,.42,.115,.54,2],"12:241":["jewel","\u8584\u91D1\u9576\u8FB9",.508,.265,.102,0,0,0,-.83,1],"12:242":["relief","\u8D64\u94DC\u7EC6\u7EBF",.45,.148,.085,0,0,0,.65,3],"13:244":["jewel","\u7425\u73C0\u4EAE\u58A8",.215,.205,.129,.687,.154,.13,-.21,1],"13:245":["tide","\u88D9\u8936\u938F\u91D1",.395,.229,.073,.572,.135,.096,.3,1],"14:241":["frame","\u6696\u91D1\u629B\u5149",.45,.268,.136,0,0,0,.79,1],"14:242":["frost","\u6708\u767D\u94F6\u7EBF",.493,.159,.088,0,0,0,-.49,2]},Sl={Common:"stock",Uncommon:"stock",Rare:"gloss",Super_rare:"satin",Legendary:"relief",Epic:"epic"},Rl={Amber:0,Amethyst:1,Emerald:2,Ruby:3,Sapphire:4,Steel:5};function Ra(e){let t=/^lorcana:(\d\d):(\d+[a-z]?):/.exec(e.id);if(!t||!ir[t[1]])return;let a=t[1],o=a+":"+t[2],i=e.sourceRarity??e.subtitle?.split("\xB7").pop()?.trim()??"",r=i==="Iconic"?Tl[o]:void 0,s=ct(e.subtitle)===1,n=i==="Enchanted"||i==="Iconic",l=i==="Epic",c=e.subtitle?.includes("\u884C\u52A8/\u6B4C\u66F2")??!1,d=e.inks?e.inks.length>1:!!e.subtitle?.split("\xB7")[1]?.includes("/"),f={T1:"stock",T2:"gloss",T3:"satin",T4:"pearl"}[e.rarity],p=r?.[0]??(n?wl[o]??ir[a]:Sl[i]??f),[u,g,b,y,x]=kl[p],w=[b,y];d&&u!==9&&(w[0]="\u53CC\u8272"+(u<=3?"\u4EAE\u58A8":u===13?"\u51B0\u7B94":"\u504F\u5149")),r&&w.push(r[1]);let S=r?r.slice(2,8):[0,0,0,0,0,0];return{kind:u,wide:s,opened:n,epic:l,song:c,dual:d,layers:w,stock:x,grade:i,face:S,chapter:a,label:(d?"\u53CC\u8272":"")+g+(r?" \xB7 "+r[1]:""),angle:r?.[8]??(s?1.27:c?-.66:.37),foil:r?.[9]??0,ink:Rl[e.inks?.[0]??""]??0,gain:r?1.05:n?1:l?.9:i==="Legendary"?.78:i==="Super_rare"?.71:i==="Rare"?.65:d?.52:.4}}var Ll=[["\u7EC6\u7EB9\u7EB8","paper"],["\u57DF\u8272\u94F6\u7B94","silver"],["\u6D6E\u96D5\u91D1\u7EBF","engraving"],["\u5F02\u753B\u7F0E\u5149","satin"],["\u8D85\u7F16\u53F7\u73E0\u5149","nacre"],["\u7B7E\u540D\u538B\u7B94","gilt"],["\u7279\u5178\u6676\u91C9","glass"],["\u5CA9\u5C42\u8680\u523B","etched"]],Cl=["ogn","sfd","unl","ven","rad"];function La(e){let t=(e.subtitle??"").split("\xB7").map(T=>T.trim()),a=t[1]??"",o=t[2]??"",i=a.includes("/"),r=t.includes("\u6A2A\u7248\u6218\u573A")||o==="\u6218\u573A",s=o==="\u7B26\u6587",n=o==="\u4F20\u5947",l=r?3:s?2:n?1:0,c=t.includes("\u7B7E\u540D\u7248 Signature"),d=t.includes("\u8D85\u7F16\u53F7 Overnumbered"),f=t.includes("\u7279\u5178 SP Promo"),p=t.includes("\u5F02\u753B\u7248 Alt Art"),u=e.sourceRarity??t.find(T=>/^(Common|Uncommon|Rare|Epic|Showcase)$/.test(T)),g=Cl.indexOf(e.id.split("-")[0]),b=/^ven-(?:16[7-9]|1[7-8]\d|19[0-7])-166$/.test(e.id),y=c?5:f?6:d?4:e.id==="unl-238-219"?7:p?3:u==="Epic"?2:u==="Rare"?1:0,[x,w]=Ll[y],S=r?d:n||s&&p||b||y>=4,k=r?d?"\u821E\u53F0\u5149\u7B94":"\u6218\u573A\u7EB8\u672C":s?p?"\u7B26\u6587\u538B\u7B94":"\u7B26\u6587\u7EB8\u672C":c&&g===2?"\u7B7E\u540D\u7D2B\u7B94":i&&y<3?"\u53CC\u57DF\u94F6\u7B94":x;return{process:y,edition:g,kind:l,dual:i,open:S,sign:c,stock:w,label:k,version:y===7?"\u7EC8\u6781":c?"\u7B7E\u540D":d?"\u8D85\u7F16\u53F7":p?"\u5F02\u753B":f?"\u7279\u5178":"\u6B63\u7F16",domain:a}}function Ca(e){let t=/^mtg:([A-Z0-9]+):/.exec(e)?.[1]?.toLowerCase()??/^(lea|isd|neo|ltr|mh3|blb|tdm|fin)-\d/.exec(e)?.[1];return t?"mtg-"+(t==="lea"?"alpha":t):void 0}var El=[["\u539F\u5370","paper"],["\u4F20\u7EDF\u95EA","prism"],["\u8680\u523B\u95EA","etched"],["\u94F6\u7B94\u95EA","silver"],["\u6D8C\u52A8\u95EA","nacre"],["\u6CE2\u7EB9\u95EA","satin"],["\u6D6E\u96D5\u91D1\u7B94","gilt"],["\u5F69\u5C51\u95EA","glass"],["\u7EB9\u7406\u95EA","engraving"],["\u9713\u8679\u6CB9\u58A8","enamel"],["\u53CC\u8679\u95EA","prism"],["\u9646\u884C\u9E1F\u8DB3\u8FF9\u95EA","gilt"]],Ml={silverfoil:3,surgefoil:4,ripplefoil:5,raisedfoil:6,confettifoil:7,textured:8,neonink:9,doublerainbow:10,chocobotrackfoil:11};function ft(e,t=!1){let a=(e.printStyle??"").split("|"),o=e.subtitle??"",i=new Set(a),r=e.printings??[],s=a.map(C=>Ml[C]).find(C=>C!==void 0)??1,n=["nonfoil","foil","etched"].filter(C=>r.includes(C)).map((C,A)=>{let D=A===0?"regular":C==="etched"?"etched":"foil",z=C==="nonfoil"?0:C==="etched"?2:s,[_,de]=El[z];return{key:D,process:z,label:_,stock:de,source:C}});n.length||n.push({key:"regular",process:0,label:"\u539F\u5370",stock:"paper",source:"nonfoil"});let l=n.find(C=>C.key===e.manaFinish)??n[0],c=e.id.includes(":sta-"),d=i.has("scroll"),f=!t&&(i.has("saga")||i.has("fandfc")||o.includes("\u4F20\u8BB0")),p=t?o.includes("// \u9E4F\u6D1B\u5BA2")||/^mtg:MH3:(46[89]|47[012]):/.test(e.id)||e.id==="isd-181":o.split("//")[0].includes("\u9E4F\u6D1B\u5BA2")||i.has("jpwalker"),u=e.id.startsWith("lea-")||e.id.startsWith("mtg:USG:"),g=i.has("borderless")||i.has("full_art")||i.has("poster"),b=i.has("extendedart"),y=c&&e.id.includes(":ja:"),x=!t&&i.has("full_art"),w=/^mtg:(?:FIN:57[2-6]|WOE:26[2-6]|LTR:7(?:1[3-9]|2[0-2])):/.test(e.id)||e.id==="mh3-309",S=x&&(o.split(" \xB7 ").includes("\u57FA\u672C\u5730")||w),k=x&&i.has("inverted"),L=x&&i.has("headliner"),T=S&&Ca(e.id)==="mtg-neo",R=T?/^neo-29[34]$/.test(e.id)?12:11:10,P=S?R:k?i.has("concept")?14:13:L?15:y?8:c?5:d?6:f?3:p?4:i.has("poster")?9:g?2:u?0:b?7:1;return{...l,options:n,frame:P,window:T?[.031,.022,.969,.924]:S?[.031,.108,.969,.844]:P===9?[.023,.02,.977,.916]:P===13?[.018,.095,.982,.889]:P===14?[.03,.095,.97,.553]:P===15?[.035,.04,.965,.898]:y?[.028,.045,.972,.584]:c?[.049,.12,.951,.552]:d?[.062,.123,.938,.553]:f?[.5,.112,.92,.839]:p?[.067,.118,.933,.495]:g?[.004,.094,.996,.555]:u?[.087,.099,.912,.531]:b?[.006,.114,.994,.555]:[.077,.114,.923,.554],open:g,archive:c,legacy:u,back:t}}var Pl={"sakura-clow":["sakura","tomoyo","syaoran","touya","kaho","kerberos"],"sakura-cards":["yukito","nakuru","spinel-sun","eriol","clow","sakura"]},Fl=Object.entries(Pl).flatMap(([e,t])=>{let a=e==="sakura-cards";return t.map((o,i)=>({setId:e,id:(a?"sakura":"clow")+"-character-"+o,serial:(a?"SAKU-":"CLOW-")+((a?55:54)+i)}))}),Al=new Set(Fl.map(e=>e.id));function sr(e){return Al.has(e)}var lr={id:"pokemon",shortName:"\u5B9D\u53EF\u68A6",accentColor:"#60a5fa",defaultAspectRatio:.716,defaultCornerRadiusRatio:.053,setPrefix:"pokemon-",audioStyle:"tcg",backdropTheme:0,totemKind:"pokeball",totemScaleMul:1.12,landingGlbUrl:"./assets/models/pokeball.glb",bgmUrl:"./assets/bgm/pokemon.mp3",packBannerPrefix:"POK\xC9MON TCG",packMidTone:"#1B3568",packCrimpTone:"#22407A",setPackToneOverrides:{"pokemon-neo1":{midTone:"#10244A",crimpTone:"#19366B"},"pokemon-xy7":{midTone:"#0C3028",crimpTone:"#144A3E"},"pokemon-sm12":{midTone:"#2E1C52",crimpTone:"#442A78"},"pokemon-swsh7":{midTone:"#0F343A",crimpTone:"#164951"},"pokemon-sv3pt5":{midTone:"#3A2449",crimpTone:"#4E3161"},"pokemon-sv8pt5":{midTone:"#241645",crimpTone:"#382269"},"pokemon-cel25":{midTone:"#11254E",crimpTone:"#19346B"}},enterLabel:"\u8FDB\u5165\u5B9D\u53EF\u68A6\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u7CBE\u7075\u7403 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},_t={pokemon:lr,sakura:{id:"sakura",shortName:"\u5E93\u6D1B",accentColor:"#e8bf72",defaultAspectRatio:.453,defaultCornerRadiusRatio:.036,setPrefix:"sakura-",audioStyle:"clow",backdropTheme:1,setBackdropOverrides:{"sakura-cards":2},totemKind:"clow_book",totemScaleMul:.9,landingGlbUrl:null,bgmUrl:"./assets/bgm/sakura.mp3",packBannerPrefix:"CARDCAPTOR SAKURA",packMidTone:"#581224",packCrimpTone:"#74182D",setPackToneOverrides:{"sakura-cards":{midTone:"#70204A",crimpTone:"#8B2B5C"}},enterLabel:"\u8F7B\u542F\u5C01\u5370\u4E4B\u4E66",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5C01\u5370\u4E4B\u4E66 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u542F\u5C01"},yugioh:{id:"yugioh",shortName:"\u6E38\u620F\u738B",accentColor:"#d9ae43",defaultAspectRatio:.686,defaultCornerRadiusRatio:.022,setPrefix:"yugioh-",audioStyle:"yugioh",backdropTheme:3,totemKind:"millennium_puzzle",totemScaleMul:1.06,landingGlbUrl:"./assets/models/millennium_puzzle.glb",bgmUrl:"./assets/bgm/yugioh.mp3",packBannerPrefix:"YU-GI-OH! OCG",packMidTone:"#2D214C",packCrimpTone:"#3B2B63",setPackToneOverrides:{"yugioh-dm25":{midTone:"#1F1733",crimpTone:"#2E224B"},"yugioh-crv":{midTone:"#1B253A",crimpTone:"#2B3A59"},"yugioh-tdgs":{midTone:"#0F2F42",crimpTone:"#16445E"},"yugioh-prio":{midTone:"#171A4A",crimpTone:"#252B6E"},"yugioh-flod":{midTone:"#3B1120",crimpTone:"#591A30"},"yugioh-pote":{midTone:"#4A141D",crimpTone:"#631B27"},"yugioh-ra01":{midTone:"#261742",crimpTone:"#3B2463"}},enterLabel:"\u8FDB\u5165\u51B3\u6597\u602A\u517D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5343\u5E74\u79EF\u6728 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},digimon:{id:"digimon",shortName:"\u6570\u7801",accentColor:"#38bdf8",defaultAspectRatio:.716,defaultCornerRadiusRatio:.048,setPrefix:"digimon-",audioStyle:"digimon",backdropTheme:4,totemKind:"digivice",totemScaleMul:1.1,landingGlbUrl:"./assets/models/digivice.glb",bgmUrl:"./assets/bgm/digimon.mp3",packBannerPrefix:"DIGIMON CARD GAME",packMidTone:"#12396A",packCrimpTone:"#184A84",setPackToneOverrides:{"digimon-bt05":{midTone:"#1A254D",crimpTone:"#25356B"},"digimon-bt08":{midTone:"#152B4D",crimpTone:"#1F3F70"},"digimon-bt09":{midTone:"#3B1626",crimpTone:"#542037"},"digimon-bt13":{midTone:"#251E4A",crimpTone:"#342B66"},"digimon-bt14":{midTone:"#3D2212",crimpTone:"#59321B"},"digimon-ex02":{midTone:"#4D1422",crimpTone:"#691C2F"},"digimon-ex06":{midTone:"#2B1342",crimpTone:"#3F1C61"}},enterLabel:"\u8FDB\u5165\u6570\u7801\u5B9D\u8D1D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u795E\u5723\u8BA1\u5212 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},mtg:{id:"mtg",shortName:"\u4E07\u667A\u724C",accentColor:"#c89d5c",defaultAspectRatio:.716,defaultCornerRadiusRatio:.056,setPrefix:"mtg-",audioStyle:"mtg",backdropTheme:5,totemKind:"mtg_grimoire",totemScaleMul:1.06,landingGlbUrl:"./assets/models/mtg_grimoire.glb",bgmUrl:"./assets/bgm/mtg.mp3",packBannerPrefix:"MAGIC: THE GATHERING",packMidTone:"#332042",packCrimpTone:"#412952",setPackToneOverrides:{"mtg-isd":{midTone:"#331738",crimpTone:"#4B2252"},"mtg-neo":{midTone:"#133042",crimpTone:"#1C465E"},"mtg-ltr":{midTone:"#3D2510",crimpTone:"#573517"},"mtg-mh3":{midTone:"#281E4A",crimpTone:"#3B2C6B"},"mtg-blb":{midTone:"#1D3B28",crimpTone:"#2A573B"},"mtg-tdm":{midTone:"#402130",crimpTone:"#5E3046"},"mtg-fin":{midTone:"#112E38",crimpTone:"#194352"}},enterLabel:"\u8FDB\u5165\u4E07\u667A\u724C\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u79D8\u6CD5\u5178\u7C4D \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},sgs:{id:"sgs",shortName:"\u4E09\u56FD\u6740",accentColor:"#92d7b3",setPrefix:"sgs-",defaultAspectRatio:.707,defaultCornerRadiusRatio:.045,audioStyle:"mtg",backdropTheme:1,totemKind:"imperial_seal",totemScaleMul:1.08,landingGlbUrl:"./assets/artifacts/seal.glb",bgmUrl:null,packBannerPrefix:"\u4E09\u56FD\u6740",packMidTone:"#16362F",packCrimpTone:"#235145",enterLabel:"\u8FDB\u5165\u4E09\u56FD\u6740\u9986",soulArtifactLabel:"\u4F20\u56FD\u7389\u73BA \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},lorcana:{id:"lorcana",shortName:"\u6D1B\u5361\u7EB3",accentColor:"#e2b8ff",setPrefix:"lorcana-",defaultAspectRatio:.717,defaultCornerRadiusRatio:.052,audioStyle:"clow",backdropTheme:5,totemKind:"quill",totemScaleMul:1.13,landingGlbUrl:"./assets/artifacts/quill.glb",bgmUrl:null,packBannerPrefix:"LORCANA",packMidTone:"#282444",packCrimpTone:"#4a3468",enterLabel:"\u8FDB\u5165\u6D1B\u5361\u7EB3\u9986",soulArtifactLabel:"\u58A8\u6C34\u4E0E\u7FBD\u7B14 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},riftbound:{id:"riftbound",shortName:"\u7B26\u6587\u6218\u573A",accentColor:"#2dd4bf",defaultAspectRatio:.716,defaultCornerRadiusRatio:.045,setPrefix:"riftbound-",audioStyle:"riftbound",backdropTheme:6,totemKind:"hextech_core",totemScaleMul:1.04,landingGlbUrl:"./assets/models/riftbound_hextech_core.glb",bgmUrl:"./assets/bgm/riftbound.mp3",packBannerPrefix:"RIFTBOUND \xB7 LOL",packMidTone:"#0D3338",packCrimpTone:"#154B52",setPackToneOverrides:{"riftbound-ogn":{midTone:"#231A3D",crimpTone:"#352759"},"riftbound-sfd":{midTone:"#0C3832",crimpTone:"#135249"},"riftbound-unl":{midTone:"#421622",crimpTone:"#5E2031"},"riftbound-ven":{midTone:"#2B1319",crimpTone:"#421D26"},"riftbound-rad":{midTone:"#2E1A47",crimpTone:"#4A2B70"}},enterLabel:"\u8FDB\u5165\u7B26\u6587\u6218\u573A\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u6D77\u514B\u65AF\u5B9D\u7BB1 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"}},_l=Object.values(_t);function Qe(e){return _l.find(t=>e===t.id||e.startsWith(t.setPrefix))?.id}function ql(e,t){let a=typeof e=="string"?"":e.franchiseId??"";if(a&&a in _t)return a;let o=typeof e=="string"?e:e.id,i=t??(typeof e=="string"?void 0:e.ritualType);return o in _t?o:i==="clow_book"?"sakura":i==="mtg_grimoire"?"mtg":i==="hextech_core"?"riftbound":Qe(o)||a||"pokemon"}function zl(e,t){let a=ql(e,t);return _t[a]??lr}function Ea(e){let t=zl(e);return{aspectRatio:t.defaultAspectRatio,cornerRadiusRatio:t.defaultCornerRadiusRatio}}var zt=[["Common","N","\u5E73\u5370","paper"],["Rare","R","\u94F6\u5B57","silver"],["Super Rare","SR","\u9762\u95EA","satin"],["Ultra Rare","UR","\u91D1\u5B57\u9762\u95EA","gilt"],["Secret Rare","SCR","\u659C\u7EB9\u788E\u95EA","prism"],["Ultimate Rare","UTR","\u6D6E\u96D5\u8680\u523B","engraving"],["Ghost Rare","HR","\u5E7B\u5F71\u5168\u606F","nacre"],["Collector's Rare","CR","\u6536\u85CF\u8680\u7EB9","etched"],["Platinum Secret Rare","PSR","\u767D\u91D1\u788E\u95EA","silver"],["Quarter Century Secret Rare","QCSR","\u5468\u5E74\u91D1\u788E","gilt"],["Starlight Rare","StR","\u661F\u5149\u788E\u95EA","glass"],["Prismatic Secret Rare","PrSR","\u68F1\u955C\u788E\u95EA","prism"]],Ma=Object.fromEntries(zt.map(([,e,t])=>[e,t])),qt=new Map(zt.map(([e],t)=>[e,t])),Bt=new Map(zt.map(([,e],t)=>[e,t]));qt.set("Short Print",0);qt.set("Super Short Print",0);Bt.set("SER",4);Bt.set("SP",0);Bt.set("SSP",0);function Pa(e){let t=e.subtitle||"",a=new Set;for(let c of e.printings??[]){let d=qt.get(c);d!==void 0&&a.add(d)}if(!a.size){let c=t.split("\xB7").pop()?.trim().split("/")[0]??"";a.add(qt.get(e.sourceRarity??"")??Bt.get(c)??0)}let o=[...a].sort((c,d)=>c-d).map((c,d)=>{let[,f,p,u]=zt[c];return{key:d===0?"regular":f,process:c,code:f,label:p,stock:u}}),i=o.find(c=>c.key===e.duelFinish)??o[0],r=t.includes("\u7075\u6446"),s=t.includes("\u8FDE\u63A5"),n=/超量|连接|魔法(?!师)|陷阱/.test(t);return{...i,options:o,pendulum:r,link:s,lightTitle:n,window:r?[.064,.179,.9345,.623]:[.118,.182,.883,.706]}}var nr={steel:["bt1-025","bt1-044","bt1-114","bt1-025-p1","bt1-025-p2","bt1-044-p1","bt5-019-p1","bt5-081-p2","bt5-087-p1","bt5-087-p2","bt5-111","bt6-016-p1","bt6-030-p1","bt6-078-p1","bt6-111","bt7-013-p1","bt7-016-p1","bt7-026-p1","bt7-040-p1","bt7-041-p1","bt7-065-p1","bt7-112-p2","bt8-032-p1","bt8-038-p1","bt8-069-p1","bt8-070-p1","bt8-070-p2","bt8-112","bt8-112-p1","bt8-038-p3","bt9-016-p1","bt9-017-p1","bt9-031-p1","bt9-044-p1","bt9-055-p1","bt9-068-p1","bt9-111","bt9-111-p1","bt10-013-p1","bt10-024-p1","bt10-024-p2","bt10-041-p1","bt10-068-p1","bt10-069-p1","bt10-086-p1","bt10-086-p2","bt13-020-p1","bt13-033-p1","bt13-058-p1","bt13-075-p2","bt13-111-p2","bt14-014-p2","bt14-026-p1","bt14-026-p2","bt14-056-p1","bt14-068-p1","bt14-081-p1","bt14-101","bt14-101-p1","bt14-014-p3","bt14-014-p4","bt14-026-p3","bt15-026-p1","bt15-026-p2","bt15-101","bt15-101-p1","bt17-028-p1","bt17-040-p1","bt17-041-p1","bt17-051-p1","bt17-076-p1","bt17-078-p1","bt17-078-p3","bt17-078-p4","ex1-073","ex1-073-p1","ex1-073-p3","ex2-011-p1","ex2-038-p1","ex2-073","ex2-073-p1","ex2-074","ex4-012-p1","ex4-021-p1","ex4-022-p1","ex4-030-p1","ex4-049-p1","ex4-051-p1","ex4-058-p1","ex4-073","ex4-073-p1","ex4-074","ex4-074-p1","ex4-074-p2","ex4-074-p3","ex4-074-p4","ex6-027-p1","ex6-043-p1","ex6-062-p1"],cut:["bt17-018-p3","bt5-081-p1","bt5-112","bt5-112-p1","bt5-112-p2","bt6-111-p1","bt6-112","bt7-063-p1","bt8-111-p1","bt9-081-p1","bt9-109-p2","bt9-112","bt9-112-p1","bt9-112-p2","bt10-057-p1","bt10-112","bt13-007-p1","bt13-091-p1","bt13-092-p1","bt14-081-p2","bt14-101-p3","bt14-101-p4","bt15-064-p1","bt15-076-p1","bt15-102","bt15-102-p1","bt17-060-p1","bt17-073-p1","bt17-101","bt17-101-p1","ex1-065-p1","ex1-073-p4","ex2-012-p1","ex2-043-p1","ex2-044-p1","ex2-074-p1","ex4-060-p1","ex4-073-p2","ex6-043-p2","ex6-054-p2","ex6-073"],gild:["bt1-063","bt1-084","bt1-084-p1","bt5-086-p2","bt6-086-p1","bt7-111-p1","bt7-112-p1","bt8-039-p1","bt8-039-p2","bt8-082-p1","bt8-038-p4","bt10-042-p2","bt13-020-p2","bt13-033-p2","bt13-040-p2","bt13-046-p1","bt13-075-p1","bt13-077-p1","bt13-111","bt13-111-p1","bt13-112","bt13-112-p1","bt14-037-p2","bt15-014-p2","bt17-017-p1","bt17-077-p1","bt17-077-p3","bt17-077-p4","bt17-101-p2","bt17-102-p2","bt17-102-p3","ex1-073-p2","ex2-024-p2","ex2-044-p2","ex2-073-p2","ex6-011-p1","ex6-030-p1","ex6-031-p1","ex6-057-p2","ex6-073-p1","ex6-074-p2"],noir:["bt6-111-p2","bt10-042-p3","bt10-057-p2","bt10-112-p2","ex6-073-p2","ex6-035-p3"],cameo:["bt1-084-p2","bt8-112-p3","bt13-112-p2","bt14-101-p2","bt15-101-p2","bt17-078-p2"],scarlet:["bt17-018-p2","bt17-041-p2"],pearl:["bt1-060-p1","bt1-060-p2","bt5-001-p2","bt5-020-p2","bt5-021-p2","bt5-033-p2","bt5-092-p2","bt6-044-p1","bt6-064-p1","bt8-008-p2","bt8-059-p2","bt8-071-p2","bt9-004-p2","bt9-082-p1","bt9-083-p1","bt10-042-p1","bt13-060-p1","bt13-060-p2","bt13-093-p2","bt13-100-p2","bt14-001-p2","bt14-007-p1","bt14-009-p2","bt14-020-p1","bt14-033-p1","bt14-033-p2","bt14-037-p1","bt14-044-p1","bt14-049-p1","bt14-102","bt14-102-p1","bt14-037-p3","bt14-049-p3","bt15-007-p1","bt15-020-p1","bt15-037-p1","bt15-038-p1","bt17-018-p1","ex2-001-p2","ex2-006-p2","ex2-019-p2","ex2-025-p2","ex6-015-p1","ex6-029-p1","ex6-035-p1"],portrait:["bt5-088-p2","bt5-090-p2","bt8-091-p2","bt8-092-p2","bt10-083-p1","bt13-095-p2","bt14-085-p2","ex2-056-p2","ex2-061-p2","ex6-074","ex6-074-p1"],enamel:["bt1-082","bt1-082-p1","bt5-007-p2","bt6-018-p1","bt6-067-p1","bt6-081-p1","bt7-079-p1","bt7-112","bt8-012-p2","bt8-013-p2","bt8-095-p2","bt8-108-p2","bt8-111","bt10-016-p1","bt10-111","bt10-111-p1","bt13-008-p2","bt13-012-p2","bt13-015-p2","bt13-018-p2","bt13-019-p2","bt13-092-p2","bt14-049-p2","bt14-071-p1","bt15-014-p1","bt15-038-p2","bt15-043-p1","bt15-049-p1","bt15-049-p2","bt15-056-p1","bt17-018-p4","bt17-030-p1","bt17-102","bt17-102-p1","bt17-102-p4","ex2-008-p2","ex2-010-p2","ex2-017-p1","ex2-039-p2","ex2-071-p2","ex4-013-p1","ex4-037-p1","ex6-054-p1","ex6-057-p1","ex6-059-p1"],twins:["bt8-057-p1","bt8-083-p1","bt8-084-p1","bt13-007-p2","bt13-110-p2","ex6-054-p3"],pixel:["bt1-114-p1","bt1-115-p2","bt5-111-p1","bt8-038-p2","bt15-102-p2","ex1-009-p1","ex1-021-p1","ex1-022-p1","ex1-029-p1","ex1-030-p1","ex1-043-p1","ex1-063-p1"],opal:["bt15-081-p1","bt17-077-p2","ex6-011-p2","ex6-027-p2","ex6-028-p2","ex6-029-p2","ex6-035-p2"],ink:["bt6-081-p2","ex2-074-p2"],armor:["bt9-016-p2"],original:["bt1-115","bt1-083-p1","bt1-114-p2","bt1-115-p1","bt5-085-p1","bt5-086-p1","bt5-111-p2","bt6-112-p1","bt7-029-p1","bt7-111","bt8-082-p2","bt10-112-p1","bt13-087-p2","bt14-014-p1","ex2-024-p1","ex2-029-p1","ex6-029-p3"]},Fa=new Map;for(let e of Object.keys(nr))for(let t of nr[e])Fa.set(t,e);var Bl={steel:[1,"\u955C\u94E0\u6D6E\u96D5","\u953B\u94A2\u955C\u9762","\u68F1\u7EBF\u6D6E\u96D5"],cut:[2,"\u4EA4\u53C9\u94F6\u523B","\u62C9\u4E1D\u51B7\u94A2","\u4EA4\u53C9\u8680\u523B"],gild:[3,"\u938F\u91D1\u6D6E\u96D5","\u94E0\u7532\u6D6E\u96D5","\u5B9E\u91D1\u629B\u5149"],noir:[4,"\u4E4C\u91D1\u7EBF\u523B","\u4E4C\u91D1\u7EBF\u523B","\u9ED1\u6F06\u4EAE\u91C9"],cameo:[5,"\u53CC\u8272\u5957\u5370","\u5206\u8272\u91D1\u5C5E","\u6D45\u538B\u5370"],scarlet:[6,"\u5F69\u7B94\u538B\u5370","\u8272\u7B94\u955C\u9762","\u7EBF\u7A3F\u538B\u5370"],pearl:[7,"\u73E0\u5149\u6D6E\u5370","\u73E0\u6BCD\u67D4\u5149","\u65E0\u7B94\u538B\u5370"],portrait:[8,"\u7EE2\u9762\u4EAE\u58A8","\u7EE2\u9762\u67D4\u5149","\u8F6E\u5ED3\u4EAE\u58A8"],enamel:[9,"\u73D0\u7405\u5957\u8272","\u5F69\u91C9","\u91C9\u9762\u6D6E\u96D5"],twins:[10,"\u53CC\u8272\u504F\u5149","\u53CC\u8272\u504F\u5149","\u8F6E\u5ED3\u94F6\u523B"],pixel:[11,"\u6570\u7801\u6676\u683C","\u7EC6\u683C\u53CD\u5149","\u8F6E\u5ED3\u538B\u5370"],opal:[12,"\u8679\u5F69\u7248\u753B","\u6B27\u6CCA\u504F\u5149","\u58A8\u7EBF\u51F9\u5370"],ink:[13,"\u7B7E\u540D\u70EB\u91D1","\u58A8\u8272\u6D6E\u96D5","\u7B7E\u540D\u70EB\u91D1"],armor:[14,"\u7B7E\u540D\u955C\u94E0","\u7532\u7247\u91D1\u5C5E","\u68F1\u7EBF\u6D6E\u96D5","\u7B7E\u540D\u70EB\u91D1"],satin:[15,"\u7F0E\u9762\u7EC6\u95EA","\u7F0E\u9762\u7EC6\u95EA","\u7EC6\u7EBF\u538B\u7EB9"],prism:[16,"\u788E\u6676\u538B\u7EB9","\u788E\u6676\u5207\u9762","\u7EC6\u7EB9\u94F6\u523B"],stars:[17,"\u661F\u7802\u73E0\u5149","\u73E0\u5F69\u4EAE\u7B94","\u661F\u7802\u7EC6\u95EA"]};function oe(e){let[t,a,...o]=Bl[e];return{kind:t,label:a,layers:o}}function cr(e,t,a,o,i,r){let s=Fa.get(e);if(s)return s==="original"?void 0:oe(s);if(!(a==="paper"||i)){if(a==="satin")return oe("satin");if(t===1)return oe("portrait");if(t===3)return oe("pearl");if(t===2)return oe(o===7?"pixel":"twins");if(o===2)return oe("prism");if(o===7)return oe("pixel");if(o===3)return oe("twins");if(o===1)return oe("stars");if(o===4)return oe("cut");if(o===6)return oe("steel");if(o===5||o===8)return oe(a==="nacre"?"pearl":r>2?"enamel":"gild")}}function fr(e){return e==="paper"?1:e==="satin"||e==="nacre"?2:e==="etched"||e==="engraving"||e==="gilt"?3:e==="prism"||e==="glass"?4:5}var dr={paper:[0,0,0,0],satin:[0,.13,.29,.12],prism:[1,.16,.22,.27],enamel:[.43,.48,.61,.41],engraving:[.08,.89,.28,1],silver:[0,1,.34,.81],gilt:[.04,.95,.12,.94],nacre:[.08,.24,.94,.35],glass:[.71,.18,.61,.33],etched:[.28,.76,.25,.92]};function pr(e,t,a){let o=dr[e],i=dr[t];return o.map((r,s)=>r+(i[s]-r)*a)}function ur(e,t,a,o="",i="",r=""){return[e,t,a,o,i,r].map(encodeURIComponent).join("/")}var Dl={"digimon-bt01":{title:"\u661F\u7802",stock:"nacre",die:[1,.28,.37,.68]},"digimon-bt05":{title:"\u788E\u94BB",stock:"prism",die:[2,.04,-.62,.78]},"digimon-bt08":{title:"\u53CC\u8272",stock:"glass",die:[3,0,.91,.71]},"digimon-bt09":{title:"\u4EA4\u53C9\u8680\u523B",stock:"etched",die:[4,-.24,-.79,1.17]},"digimon-bt13":{title:"\u938F\u91D1",stock:"gilt",die:[5,.86,.27,1.12]},"digimon-bt14":{title:"\u955C\u94E0",stock:"silver",die:[6,-.31,-.43,1.2]},"digimon-ex02":{title:"\u6676\u683C",stock:"prism",die:[7,-.14,.1,.64]},"digimon-ex06":{title:"\u4E4C\u91D1",stock:"gilt",die:[8,.72,-.31,1.1]},"digimon-bt06":{title:"\u53CC\u94BB",stock:"prism",die:[2,-.1,.72,.83]},"digimon-bt07":{title:"\u661F\u8F89",stock:"nacre",die:[1,.13,-.49,.76]},"digimon-bt10":{title:"\u4EA4\u9519",stock:"etched",die:[4,.08,.71,1.02]},"digimon-bt15":{title:"\u51B7\u94F6",stock:"silver",die:[6,-.22,.56,1.09]},"digimon-bt17":{title:"\u7130\u91D1",stock:"gilt",die:[5,.66,-.35,1.14]},"digimon-ex01":{title:"\u50CF\u7D20",stock:"enamel",die:[7,.16,-.48,.74]},"digimon-ex04":{title:"\u53CC\u8272",stock:"glass",die:[3,.12,-.82,.82]}},Aa={title:"\u7EC6\u95EA",stock:"enamel",die:[0,0,.4,.8]},Il={"bt6-016-p1":{stock:"silver",label:"\u5203\u5149\u94F6\u7B94",warmth:.08},"bt7-013-p1":{stock:"enamel",label:"\u9752\u7130\u73D0\u7405",warmth:-.18},"ex1-009-p1":{stock:"satin",label:"\u590D\u53E4\u7F0E\u5149"},"bt10-024-p2":{stock:"silver",label:"\u51B7\u94A2\u94F6\u523B",warmth:-.45},"ex4-012-p1":{stock:"engraving",label:"\u5251\u950B\u6D6E\u96D5",warmth:.38},"bt15-014-p2":{stock:"gilt",label:"\u8D64\u91D1\u6D6E\u96D5",warmth:.79},"bt17-018-p1":{stock:"nacre",label:"\u767D\u7FBD\u73E0\u5149",warmth:-.11},"bt17-018-p2":{stock:"gilt",label:"\u6731\u91D1\u538B\u5370",warmth:.83},"bt17-018-p3":{stock:"etched",label:"\u7130\u5149\u8680\u523B",warmth:.39},"bt17-018-p4":{stock:"enamel",label:"\u6731\u7EA2\u73D0\u7405",warmth:.19},"bt5-001-p2":{stock:"nacre",label:"\u67D4\u73E0\u8D1D\u5149"},"bt8-012-p1":{stock:"glass",label:"\u53CC\u8272\u6676\u7247"},"bt9-016-p2":{stock:"engraving",label:"\u4EA4\u53C9\u94F6\u523B",warmth:-.24},"bt13-112-p2":{stock:"engraving",label:"\u767D\u91D1\u6D6E\u96D5",warmth:.37},"bt14-014-p1":{stock:"prism",label:"\u788E\u6676\u94E0"},"bt14-014-p2":{stock:"silver",label:"\u955C\u94F6\u94E0"},"ex6-073-p2":{stock:"gilt",label:"\u9ED1\u91D1\u6D6E\u96D5",warmth:.94}};function _a(e){let t=/^digimon:(bt|ex)0*(\d+):/i.exec(e)??/^(bt|ex)0*(\d+)[-_]/i.exec(e);return t?"digimon-"+t[1].toLowerCase()+t[2].padStart(2,"0"):void 0}function qa(e){return(/^digimon:[^:]+:([^:]+):/i.exec(e)?.[1]??e).toLowerCase().replace(/_p(?=\d+$)/,"-p")}function Hl(e,t){let a=/^digimon:[^:]+:([^:]+):/i.exec(e)?.[1]??e,o=/[-_]p([1-9]\d*)$/i.exec(a)?.[1]??/异画\s*p(\d+)/i.exec(t)?.[1];return o?Number(o):/\bparallel\b|异画/i.test(t)?1:0}function za(e,t=_a(e.id)){let a=t&&Dl[t]||Aa,o=e.subtitle??"",i=Hl(e.id,o),r=/驯兽师|\btamer\b/i.test(o)?1:/选项卡|\boption\b/i.test(o)?2:/数码蛋|digi-egg/i.test(o)?3:0,s=e.rarity==="T4"||/\bSEC\b/i.test(o),n=t===_a(e.id)?Il[qa(e.id)]:void 0,l=a.die[0]===8,c=l&&/圣白|\bwhite\b/i.test(o)&&!n,d=c?"nacre":a.stock,f=c?"\u73E0\u6BCD":a.title,p=n?.stock??(i===1?"prism":i===2?c?"nacre":l?"gilt":"engraving":i?"enamel":e.rarity==="T1"?"paper":e.rarity==="T2"?"satin":d),u=n?.label??(p==="paper"?"\u7D20\u9762\u5370\u5237":p==="satin"?"\u7F0E\u9762\u7EC6\u95EA":i===1?d==="prism"?f+"\u68F1\u955C":f+"\u788E\u95EA":i===2?f+(c?"\u538B\u5370":"\u6D6E\u96D5"):i?f+"\u73D0\u7405":f+(s?"\u538B\u5370":"\u7B94")),g=n&&(n.stock==="silver"||e.id.startsWith("digimon:")),y=pr(p,d,p==="paper"||p==="satin"||g?0:i===1?.32:i===2?.22:0);if(!i&&!s&&p!=="satin")for(let L=0;L<4;L++)y[L]=y[L]*.73;let x=[...a.die];(c||p==="nacre")&&(x[1]=.07),n?.warmth!=null&&(x[1]=n.warmth);let w=t===_a(e.id)&&a!==Aa?cr(qa(e.id),r,p,x[0],e.rarity==="T4",i):void 0,S=e.rarity==="T4"?1:e.rarity==="T2"?.64:.86,k=qa(e.id)==="bt6-081-p2"?1:0;return{stock:p,weights:y,die:x,alt:i,role:r,surface:w,power:S,signature:k,accent:fr(p),label:w?.label??u,known:a!==Aa}}var It={T1:"\u53E4\u7C4D\u7F8A\u76AE\u539F\u5178",T2:"\u8FB9\u6846\u938F\u91D1\u53CD\u95EA",T3:"\u65E5\u6708\u6D6E\u96D5\u91C9\u5149",T4:"\u5723\u6D01\u661F\u8F89\u79D8\u5370"};var hr={T1:"\u51B3\u6597\u539F\u5178 N/R",T2:"\u94F6\u5B57\u9762\u95EA SR",T3:"\u6D6E\u96D5\u91D1\u95EA UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"};var Ba={T1:"\u661F\u4E4B\u539F\u5178",T2:"\u6A31\u6846\u938F\u91D1\u538B\u7EB9",T3:"\u6A31\u8272\u73E0\u5149\u91C9\u95EA",T4:"\u661F\u8292\u79D8\u5370\u5168\u606F"},Ae={T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R / SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR"},Dt={...Ae,T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},Fe={T1:"\u6570\u7801\u539F\u5178 C / U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u91D1\u95EA SR / \u5F02\u753B",T4:"\u7A76\u6781 SEC / SR \u5F02\u753B"},ve={T1:"\u539F\u58A8 C / U",T2:"\u58A8\u5F69\u94F6\u8FB9 Rare",T3:"\u938F\u91D1 SR / \u4F20\u5947",T4:"\u5E7B\u5F69\u5168\u56FE Enchanted"},$e={...ve,T3:"\u938F\u91D1 SR / \u4F20\u5947 / \u53F2\u8BD7",T4:"\u5E7B\u5F69 Enchanted / Iconic"},Gl={"pokemon-base3":{T1:"\u5316\u77F3\u539F\u5178 C / U",T2:"\u5316\u77F3\u539F\u5370 Rare",T3:"\u5316\u77F3\u661F\u8292\u5168\u606F",T4:"\u4F20\u8BF4\u5178\u85CF\u5168\u606F"},"pokemon-base5":{T1:"\u706B\u7BAD\u961F\u539F\u5178 C / U",T2:"\u706B\u7BAD\u961F\u539F\u5370 Rare",T3:"\u6697\u9ED1\u661F\u8292\u5168\u606F",T4:"\u6697\u9ED1\u5178\u85CF / \u79D8\u7A00"},"pokemon-neo4":{T1:"\u91D1\u94F6\u539F\u5178 C / U",T2:"\u5149\u6697\u539F\u5370 Rare",T3:"\u5149\u6697\u5B87\u5B99\u5168\u606F",T4:"\u5F02\u8272\u95EA\u8000 Shining"},"pokemon-ex6":{T1:"\u706B\u7EA2\u53F6\u7EFF C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u5178\u85CF ex / \u79D8\u7A00"},"pokemon-ex8":{T1:"\u4E30\u7F18\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u91D1\u661F \u2605 / \u79D8\u7A00"},"pokemon-bw9":{T1:"\u7B49\u79BB\u5B50\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"ACE / EX / \u5168\u56FE",T4:"\u51B0\u5C01\u91D1\u8FB9\u79D8\u7A00"},"pokemon-xy12":{T1:"\u590D\u523B\u539F\u5178 C / U",T2:"\u590D\u523B\u539F\u5370 / \u5168\u606F",T3:"BREAK / EX / \u5168\u56FE",T4:"\u590D\u523B\u5178\u85CF / \u79D8\u7A00"},"pokemon-sm115":{T1:"\u65E5\u6708\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5F02\u8272 / GX / \u5168\u56FE",T4:"\u5F02\u8272 GX / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh8":{T1:"\u878D\u5408\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"V / VMAX / \u5168\u56FE",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh11":{T1:"\u5931\u843D\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / VSTAR",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh12pt5":{T1:"\u738B\u51A0\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / \u753B\u5ECA\u7279\u7ED8",T4:"\u5168\u56FE\u79D8\u7A00 / \u9EC4\u91D1 VSTAR"},"yugioh-mrd":Ae,"yugioh-mrl":Ae,"yugioh-psv":Ae,"yugioh-mfc":Ae,"yugioh-ioc":Ae,"yugioh-tlm":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u955C\u9762\u9762\u95EA SR",T4:"\u82F1\u96C4\u70EB\u91D1\u95EA UR"},"yugioh-csoc":Dt,"yugioh-ptdn":Dt,"yugioh-ltgy":Dt,"yugioh-duea":Dt,"yugioh-ldk2":{T1:"\u4F20\u5947\u5361\u7EC4 N",T2:"\u7ECF\u5178\u738B\u724C N",T3:"\u70EB\u91D1\u95EA UR",T4:"\u5E7B\u795E UR / \u788E\u95EA SCR"},"yugioh-cotd":{...Ae,T1:"\u8FDE\u63A5\u539F\u5178 N"},"digimon-bt06":Fe,"digimon-bt07":Fe,"digimon-ex01":Fe,"digimon-bt10":Fe,"digimon-ex04":Fe,"digimon-bt15":Fe,"digimon-bt17":Fe,"mtg-usg":{T1:"\u4E4C\u5C14\u624E\u539F\u5178 Common",T2:"\u94F6\u5370 Uncommon",T3:"\u91D1\u5370 Rare",T4:"\u4F20\u5947\u91D1\u5370\u5178\u85CF Rare"},"mtg-rav":{T1:"\u516C\u4F1A\u539F\u5178 Common",T2:"\u516C\u4F1A\u94F6\u5370 Uncommon",T3:"\u516C\u4F1A\u91D1\u5370 Rare",T4:"\u62C9\u5C3C\u5361\u5178\u85CF Rare"},"mtg-roe":{T1:"\u8D5E\u8FEA\u5361\u539F\u5178 Common",T2:"\u6676\u77F3\u94F6\u5370 Uncommon",T3:"\u6676\u77F3\u91D1\u5370 Rare",T4:"\u5965\u672D\u5947\u79D8\u7A00 Mythic"},"mtg-war":{T1:"\u706B\u82B1\u539F\u5178 Common",T2:"\u706B\u82B1\u94F6\u5370 Uncommon",T3:"\u706B\u82B1\u91D1\u5370 Rare",T4:"\u706B\u82B1\u79D8\u7A00 Mythic"},"mtg-stx":{T1:"\u5B66\u9662\u539F\u5178 Common",T2:"\u5B66\u9662\u94F6\u5370 Uncommon",T3:"\u5B66\u9662\u91D1\u5370 Rare",T4:"\u5B66\u9662\u79D8\u7A00 Mythic"},"mtg-2x2":{T1:"\u53CC\u661F\u539F\u5178 Common",T2:"\u53CC\u661F\u94F6\u5370 Uncommon",T3:"\u53CC\u661F\u91D1\u5370 Rare",T4:"\u53CC\u661F\u79D8\u7A00 Mythic"},"mtg-woe":{T1:"\u827E\u5353\u539F\u5178 Common",T2:"\u4ED9\u8E2A\u94F6\u5370 Uncommon",T3:"\u4ED9\u8E2A\u91D1\u5370 Rare",T4:"\u79D8\u7A00 Mythic / \u5178\u85CF Rare"},"lorcana-01":ve,"lorcana-02":ve,"lorcana-03":ve,"lorcana-04":ve,"lorcana-05":ve,"lorcana-06":ve,"lorcana-07":ve,"lorcana-08":ve,"lorcana-09":$e,"lorcana-10":$e,"lorcana-11":$e,"lorcana-12":$e,"lorcana-13":$e,"lorcana-14":$e,"sgs-generals":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"sgs-legends":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"pokemon-base1":{T1:"\u521D\u4EE3\u539F\u5178 C/U/R",T2:"\u521D\u4EE3\u73CD\u7A00\u539F\u5370",T3:"\u521D\u4EE3\u661F\u8292\u5168\u606F",T4:"\u521D\u4EE3\u5178\u85CF\u661F\u8292"},"pokemon-neo1":{T1:"\u91D1\u94F6\u539F\u5178 C/U",T2:"\u91D1\u94F6\u73CD\u7A00\u539F\u5370",T3:"\u91D1\u94F6\u5B87\u5B99\u5168\u606F Holo",T4:"\u91D1\u94F6\u5178\u85CF\u5B87\u5B99\u95EA"},"pokemon-xy7":{T1:"XY \u539F\u5178 C/U",T2:"\u5168\u606F / EX \u95EA\u5361",T3:"\u5168\u56FE\u6D6E\u96D5 Ultra Rare",T4:"\u5F02\u8272\u91D1\u8FB9\u79D8\u7A00 / \u738B\u724C UR"},"pokemon-sm12":{T1:"\u65E5\u6708\u539F\u5178 C/U",T2:"\u5168\u606F / TAG TEAM GX",T3:"\u5168\u56FE UR / \u4EBA\u7269\u5168\u56FE CHR",T4:"\u5F02\u753B\u738B\u724C / \u8679\u95EA / \u8680\u91D1"},"pokemon-swsh7":{T1:"\u5251\u76FE\u539F\u5178 C/U",T2:"\u955C\u9762 Holo / V",T3:"\u5168\u56FE SR / VMAX",T4:"\u5F02\u753B / \u5F69\u8679 / \u8680\u91D1"},"pokemon-sv3pt5":{T1:"\u6731\u7D2B\u539F\u5178 C/U",T2:"\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE\u63D2\u753B IR / UR",T4:"\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-sv8pt5":{T1:"\u592A\u6676\u539F\u5178 C/U",T2:"\u592A\u6676\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE UR / ACE SPEC",T4:"\u5F69\u7A97\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-cel25":{T1:"25\u5468\u5E74\u5168\u606F Rare",T2:"25\u5468\u5E74\u68F1\u955C Holo",T3:"\u7ECF\u5178\u590D\u523B / V",T4:"\u5468\u5E74\u5178\u85CF / \u91D1\u5361"},"yugioh-lob":{T1:"\u521D\u4EE3\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u521D\u4EE3\u70EB\u91D1\u95EA UR",T4:"\u521D\u4EE3\u9690\u79D8\u788E\u95EA SCR/UR"},"yugioh-crv":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u9762\u95EA / \u6D6E\u96D5 SR/UTR",T4:"\u7ACB\u4F53\u6D6E\u96D5 UTR / UR"},"yugioh-dm25":hr,"yugioh-tdgs":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-prio":{T1:"\u8D85\u91CF\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-flod":{T1:"\u8FDE\u63A5\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR"},"yugioh-pote":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u955C\u9762\u9762\u95EA SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR / SER"},"yugioh-ra01":{T1:"25\u5468\u5E74\u539F\u5178 N/SR",T2:"\u6CDB\u7528\u9762\u95EA SR",T3:"\u70EB\u91D1\u6D6E\u96D5 UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"},"digimon-bt01":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0\u91D1\u95EA SR",T4:"\u7A76\u6781\u661F\u94BB SEC"},"digimon-bt05":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt08":{T1:"\u89C9\u9192\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u5408\u4F53 SR / \u5F02\u753B P1",T4:"\u5723\u9A91 SEC / \u5F02\u753B P2"},"digimon-bt09":{T1:"X\u6297\u4F53\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"X\u6297\u4F53 SR / \u5F02\u753B P1",T4:"\u738B\u9F99\u5251 SEC / \u5F02\u753B P2"},"digimon-bt13":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt14":{T1:"\u738B\u724C\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"ACE SR / \u5F02\u753B P1",T4:"\u738B\u724C SEC / \u5F02\u753B P2"},"digimon-ex02":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-ex06":{T1:"\u70BC\u72F1\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u9B54\u738B \xB7 \u5929\u4F7F ACE / P1",T4:"\u5965\u53E4\u90FD SEC / \u5F02\u753B P2"},"mtg-alpha":{T1:"\u521D\u4EE3\u539F\u5178 Common",T2:"\u521D\u4EE3\u79D8\u672F Uncommon",T3:"\u521D\u4EE3\u7A00\u6709 Rare",T4:"Power Nine / \u521D\u4EE3\u4F20\u5947"},"mtg-isd":{T1:"\u4F9D\u5C3C\u7FE0\u539F\u5178 Common",T2:"\u6708\u8680\u9540\u8FB9 Uncommon",T3:"\u54E5\u7279\u6CB9\u5F69 Rare",T4:"\u6697\u591C\u79D8\u7A00 Mythic / \u9E4F\u6D1B\u5BA2"},"mtg-neo":{T1:"\u795E\u6CB3\u539F\u5178 Common",T2:"\u9713\u8679\u9540\u8FB9 Uncommon",T3:"\u9713\u8679\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u548C\u98CE\u5F02\u753B"},"mtg-ltr":{T1:"\u4E2D\u571F\u539F\u5178 Common",T2:"\u938F\u8FB9\u79D8\u672F Uncommon",T3:"\u53E4\u5377\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u5F02\u753B\u5B64\u54C1"},"mtg-mh3":{T1:"\u65B0\u7BC7\u539F\u5178 Common",T2:"\u68F1\u955C\u9540\u8FB9 Uncommon",T3:"\u627E\u5730\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u6CF0\u5766"},"mtg-blb":{T1:"\u6797\u5730\u539F\u5178 Common",T2:"\u56DB\u5B63\u9540\u8FB9 Uncommon",T3:"\u7ED8\u672C\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u6797\u5730\u5F02\u753B"},"mtg-tdm":{T1:"\u9791\u5951\u539F\u5178 Common",T2:"\u9F99\u5C9A\u9540\u8FB9 Uncommon",T3:"\u90E8\u65CF\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u9F99\u65CF\u5F02\u753B"},"mtg-fin":{T1:"\u5E7B\u60F3\u539F\u5178 Common",T2:"\u6676\u8F89\u9540\u8FB9 Uncommon",T3:"\u6676\u5F69\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u5F02\u753B"},"sakura-clow":It,"sakura-cards":Ba,"riftbound-ogn":{T1:"\u8D77\u6E90\u539F\u5178 C/U",T2:"\u6D77\u514B\u65AF\u68F1\u95EA Rare",T3:"\u8680\u91D1\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u8D77\u6E90\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-sfd":{T1:"\u7075\u94F8\u539F\u5178 C/U",T2:"\u7FE0\u91D1\u68F1\u95EA Rare",T3:"\u7075\u94F8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u7075\u94F8\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-unl":{T1:"\u72C2\u6F6E\u539F\u5178 C/U",T2:"\u88C2\u9699\u68F1\u95EA Rare",T3:"\u88C2\u9699\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u72C2\u6F6E\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248 / \u7EC8\u6781\u7248"},"riftbound-ven":{T1:"\u5BBF\u6028\u539F\u5178 C/U",T2:"\u6697\u91D1\u68F1\u95EA Rare",T3:"\u5F71\u8680\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u5BBF\u6028\u8D85\u7F16\u53F7 / \u7279\u5178 SP"},"riftbound-rad":{T1:"\u8F89\u8000\u539F\u5178 C/U",T2:"\u661F\u8F89\u68F1\u95EA Rare",T3:"\u7480\u74A8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u8F89\u8000\u8D85\u7F16\u53F7 / K/DA \u7279\u5178 SP"}};var Ul=["paper","nacre","nacre","satin","satin","silver","satin","satin","satin","enamel","engraving","nacre","etched","engraving","gilt","glass","prism","enamel","gilt","etched","nacre","enamel","silver","prism","gilt"],Vl={T1:"paper",T2:"satin",T3:"engraving",T4:"nacre"},Nl=["sakura-clow","sakura-cards"];var dt=e=>Nl.includes(e);function Da(e,t,a){let o=Qe(e),i=Sa(t),r=!o||o==="lorcana"?Ra(t):void 0,s=a==="riftbound_hex"||o==="riftbound"?La(t):void 0,n=a==="mtg_alpha"||o==="mtg"?ft(t):void 0,l=a==="yugioh_ocg"||o==="yugioh"?Pa(t):void 0,c=a==="digimon_dcg"||o==="digimon"?za(t,e||void 0):void 0,d=!r&&!s&&!n&&!c&&!l&&(!e||o==="pokemon")?At(t.id,t.subtitle??"",t.parallel):void 0,f=t.edition??(dt(e)?t.rarity:n?.key??l?.key??d?.selected??"regular"),p=dt(e);return{stock:i?.stock??r?.stock??s?.stock??n?.stock??l?.stock??c?.stock??(d?Ul[d.process]:p?Vl[t.rarity]:void 0),registration:i?"silk":r?"ink":s?"rift":n?"mana":l?"duel":c?"press":d?"english":p?"book":"native",key:ur(e,t.id,f),finish:f,general:i,ink:r,english:d,digital:c,duel:l,mana:n,rift:s,family:i?"sgs":r?"lorcana":s?"riftbound":n?"mtg":l?"yugioh":c?"digimon":d?"pokemon":dt(e)?e:a??"paper",label:t.editionLabel??i?.label??r?.label??s?.label??n?.label??l?.label??c?.label??d?.label??(p?(e==="sakura-cards"?Ba:It)[t.rarity]:void 0),process:i?.kind??r?.kind??s?.process??n?.process??l?.code??c?.stock??d?.process??(dt(e)?t.rarity:a)}}function gr(e){return e==="soloA"?1:e==="soloB"?2:4}var Ol={"ogn-304-sig-298":[214,270,[[1.65,82,160,107,141,124,129,141,115,154,102,165,85],[1.65,87,157,122,136,145,124,180,108,190,111,205,102]]],"ogn-308-sig-298":[210,320,[[1.44,139,128,168,116,197,106,229,95,269,84,304,75],[1.32,138,111,158,103,178,95,196,87]]],"sfd-224-sig-221":[54,63,[[1.53,47,92,41,124,33,150,22,180,15,194],[1.48,22,84,26,75,35,66,43,64,48,67,49,77],[1.72,44,110,49,77,54,68,64,56,67,57,54,104],[1.65,72,58,71,94,74,95,83,82,86,68,89,66,92,67,91,75,94,80],[1.52,17,145,34,130,52,118,87,95,120,75,147,59,186,40],[1.42,118,31,111,37,95,61,105,58,109,60,97,78,104,77,116,61],[1.5,113,66,117,52,126,57,132,55,137,44,132,58,140,35,137,26,133,25,125,31],[1.74,152,13,144,36,136,59,146,45,158,34,159,42,167,43,180,33]]],"sfd-227-sig-221":[350,157,[[1.54,74,78,71,64,67,53,60,47,53,44,46,44,38,46,28,54,22,62,18,73,18,87,20,100,25,111,36,125,57,147,75,163,92,183,104,201],[1.55,69,72,74,64,90,45,106,32,122,21,133,16,140,16,142,21,139,31,130,46,119,64,109,81,100,101,88,129,82,159,81,181,82,200],[1.49,33,150,52,134,72,119,97,103,120,91,146,80],[1.5,64,70,61,102,61,124,62,143,56,137,48,129,55,119,64,106],[1.37,81,186,82,201,85,211,93,219,100,217,105,207,112,188],[1.42,92,67,90,91,88,105,88,117]]],"sfd-230-sig-221":[0,150,[[2.3,73,78,73,97,70,121,68,139,66,152,68,171],[1.65,79,76,89,75,99,74,115,76,136,77],[2.6,135,85,140,91,137,119,135,143],[4.6,135,141,134,158,132,169,119,169,106,168],[2.45,107,169,89,171,68,172],[1.85,81,121,82,107,87,90,91,85,87,106,98,90,102,84,97,113,93,121],[1.53,107,94,102,109,107,109,112,105,116,91,113,86,110,86],[1.6,83,130,81,142,84,142,94,127,79,162],[1.45,88,155,98,133,102,130,99,150,95,154,112,135],[1.86,114,132,108,151,126,135,126,111,129,135]]],"sfd-235-sig-221":[290,140,[[1.12,85,16,79,54,73,89,63,133,54,182,50,220],[1.12,22,165,57,142,86,128,107,121,116,121,118,125,105,155,97,169,93,170,92,165,96,145,102,123],[1.12,149,155,158,134],[1.12,159,161,165,142,171,131]]],"sfd-237-sig-221":[290,220,[[1.38,20,148,70,77,51,113],[1.12,51,111,67,85,70,76,51,111,44,134,38,154],[1.4,120,92,121,96,139,91,145,91,140,98,128,108],[1.28,155,80,148,108,145,128,155,119,164,123,181,124]]],"sfd-239-sig-221":[240,140,[[1.84,46,196,72,166,92,137,105,110,111,86],[1.75,88,146,115,121,122,112,126,118,134,105,140,110,159,94],[1.65,145,105,153,73,154,79,161,83,170,82,181,77,201,61,224,39]]]};function vr(e,t){let a=Ol[e];if(!a)return;let[o,i,r]=a;if(e==="sfd-230-sig-221")for(let s=0;s<t.length;s+=4)t[s]=0;for(let s of r){let n=s[0];for(let l=1;l+3<s.length;l+=2){let c=o+s[l],d=i+s[l+1],f=o+s[l+2],p=i+s[l+3],u=f-c,g=p-d,b=1/Math.max(u*u+g*g,.01),y=Math.ceil(n)+1,x=Math.min(376,(Math.max(d,p)+y)/2),w=Math.min(270,(Math.max(c,f)+y)/2);for(let S=Math.max(0,Math.floor((Math.min(d,p)-y)/2));S<x;S++)for(let k=Math.max(0,Math.floor((Math.min(c,f)-y)/2));k<w;k++){let L=2*k+1-c,T=2*S+1-d,R=Math.max(0,Math.min(1,(u*L+g*T)*b)),P=Math.hypot(L-u*R,T-g*R),F=Math.min(1,Math.max(0,(n+.93-P)*.55)),C=(S*270+k)*4;t[C]=Math.max(t[C],Math.round(255*F*F*(3-2*F)))}}}}var br={"ogn-007a-298":[3,[[80,90,50,48]],[[85,93,84,99]],[]],"ogn-027a-298":[1,[[85,68,24,38],[116,82,19,20]],[[32,100,31,20]],[[87,34,14,17]]],"ogn-030a-298":[2,[[-9,24,100,60,60,75,56],[105,96,20,24]],[[133,47,21,27]],[[85,27,15,17]]],"ogn-039a-298":[7,[[32,67,21,43],[125,55,26,26]],[[85,86,23,36]],[[79,39,16,20]]],"ogn-041a-298":[5,[[-7,101,43,91,74,104,114],[124,71,28,33]],[[46,42,39,44]],[[60,41,14,14]]],"ogn-042a-298":[4,[[80,88,48,49]],[[85,152,57,57]],[]],"ogn-066a-298":[7,[[40,63,32,31]],[[63,95,25,21]],[[119,54,14,18]]],"ogn-076a-298":[1,[[-7,94,81,131,49,156,32],[131,107,23,20]],[[47,55,42,34]],[[96,38,12,18]]],"ogn-078a-298":[1,[[-16,76,88,105,105,155,55]],[[101,83,40,18]],[[70,39,14,17]]],"ogn-079a-298":[1,[[78,85,22,17],[-7,39,91,80,126,124,106]],[[80,36,41,24]],[[78,43,14,18]]],"ogn-089a-298":[7,[[80,90,52,48]],[[79,90,77,62]],[]],"ogn-112a-298":[3,[[47,44,38,25],[134,98,21,21]],[[66,81,32,29]],[[112,56,17,17]]],"ogn-117a-298":[2,[[83,39,35,32],[119,84,26,20]],[[34,54,23,31]],[]],"ogn-119a-298":[4,[[36,57,35,36]],[[57,104,41,17]],[[95,80,11,14]]],"ogn-121a-298":[5,[[61,50,29,25],[117,80,34,31]],[[55,100,22,16]],[]],"ogn-126a-298":[1,[[80,88,52,52]],[[80,91,81,72]],[]],"ogn-151a-298":[1,[[124,62,17,25],[62,66,22,18]],[[44,60,21,29]],[[76,39,17,17]]],"ogn-158a-298":[3,[[-10,32,78,98,59,146,71],[113,38,21,16]],[[34,75,32,26]],[]],"ogn-162a-298":[2,[[75,92,23,27],[109,57,22,33]],[[32,93,28,22]],[[64,42,15,18]]],"ogn-164a-298":[1,[[64,53,38,36]],[[-13,59,88,121,124,155,145]],[[104,69,13,16]]],"ogn-166a-298":[4,[[80,88,47,46]],[[79,90,73,72]],[]],"ogn-193a-298":[7,[[31,53,32,25],[84,81,23,11]],[[112,35,32,29]],[[109,69,11,12]]],"ogn-197a-298":[1,[[100,45,54,26],[41,24,18,20]],[[72,99,52,19]],[]],"ogn-202a-298":[1,[[-8,113,86,138,119,149,167],[78,24,22,16]],[[108,101,20,35]],[[68,49,15,18]]],"ogn-205a-298":[3,[[-5,14,103,63,79,93,39],[104,76,25,28]],[[30,75,32,30]],[[85,34,11,14]]],"ogn-214a-298":[1,[[80,90,52,48]],[[79,88,79,76]],[]],"ogn-238a-298":[2,[[73,82,29,28],[47,68,21,20]],[[137,56,30,54]],[[89,34,15,17]]],"ogn-240a-298":[3,[[98,44,34,33],[121,115,24,20]],[[34,58,29,42]],[[90,76,16,17]]],"ogn-243a-298":[5,[[47,69,31,24],[110,55,30,21]],[[77,103,37,44]],[[77,40,12,13]]],"ogn-246a-298":[1,[[82,43,24,23],[-13,108,116,131,63]],[[140,99,21,21]],[]],"ogn-247-298":[7,[[57,50,16,25],[147,76,13,31]],[[82,110,33,23]],[[107,45,13,17]]],"ogn-249-298":[2,[[51,99,14,54],[96,105,14,48]],[],[[84,39,22,25]]],"ogn-251-298":[1,[[53,137,32,14],[79,82,15,24]],[],[[85,36,15,18]]],"ogn-253-298":[2,[[119,70,32,29],[84,119,38,22]],[],[[74,44,14,17]]],"ogn-255-298":[1,[[78,129,21,16]],[[131,51,31,54]],[[73,51,14,17]]],"ogn-257-298":[1,[[80,54,20,13],[108,130,22,24]],[],[[81,72,14,10]]],"ogn-259-298":[2,[[-6,121,114,158,78]],[[56,86,54,26]],[[81,59,13,15]]],"ogn-261-298":[1,[[71,92,46,34],[-5,90,151,148,107]],[],[[82,39,14,16]]],"ogn-263-298":[1,[[73,56,40,16],[76,140,25,11]],[],[[78,90,38,24]]],"ogn-265-298":[2,[[79,76,47,31]],[[69,25,38,22]],[]],"ogn-267-298":[1,[[-9,31,6,43,68],[98,138,28,16]],[],[[98,51,13,17]]],"ogn-269-298":[1,[[58,91,31,22],[116,85,24,24]],[],[[73,40,12,15]]],"ogn-275-298":[8,[[84,76,66,78,87]],[],[]],"ogn-276-298":[2,[[52,70,88,72,74]],[],[]],"ogn-277-298":[1,[[59,88,60,68,91]],[],[]],"ogn-278-298":[4,[[64,87,91,93,69]],[],[]],"ogn-279-298":[3,[[61,92,69,78,90]],[],[]],"ogn-280-298":[4,[[41,66,94,44,60]],[],[]],"ogn-281-298":[7,[[92,84,102,79,86]],[],[]],"ogn-282-298":[3,[[85,72,109,64,71]],[],[]],"ogn-283-298":[3,[[88,67,98,87,109]],[],[]],"ogn-284-298":[7,[[61,87,101,97,63]],[],[]],"ogn-285-298":[1,[[68,83,111,82,60]],[],[]],"ogn-286-298":[3,[[103,90,96,99,60]],[],[]],"ogn-287-298":[7,[[54,74,78,92,68]],[],[]],"ogn-288-298":[8,[[65,71,62,57,67]],[],[]],"ogn-289-298":[4,[[62,87,101,89,58]],[],[]],"ogn-290-298":[1,[[98,82,96,102,93]],[],[]],"ogn-291-298":[1,[[48,72,97,90,47]],[],[]],"ogn-292-298":[4,[[53,96,71,95,59]],[],[]],"ogn-293-298":[8,[[79,89,77,57,71]],[],[]],"ogn-294-298":[3,[[68,87,99,111,83]],[],[]],"ogn-295-298":[5,[[58,65,98,83,51]],[],[]],"ogn-296-298":[4,[[55,76,91,97,91]],[],[]],"ogn-297-298":[8,[[56,101,71,83,63]],[],[]],"ogn-298-298":[1,[[95,99,86,103,90]],[],[]],"ogn-299-298":[2,[[66,88,35,19],[110,53,34,11]],[[-6,35,53,63,72,5,63],[-6,116,106,149,85],[-5,29,33,84,5]],[[71,60,10,12]]],"ogn-300-298":[4,[[72,86,46,20],[-9,52,72,89,81,139,59]],[[139,104,28,35],[17,36,26,43]],[[83,64,19,12]]],"ogn-301-298":[3,[[129,47,14,35],[31,83,27,23]],[[-6,15,112,35,117,65,16,104,11],[100,95,17,9]],[[87,48,16,18]]],"ogn-302-298":[5,[[115,35,34,27],[52,62,18,27],[127,119,16,32]],[[104,120,23,15]],[[64,39,16,23],[98,117,17,19]]],"ogn-303-298":[4,[[96,78,19,24],[-4,88,61,123,36,134,42]],[[-7,19,126,79,104,52,138],[116,130,40,36]],[[58,80,18,23]]],"ogn-304-298":[1,[[-6,18,58,43,32,88,13,134,28,150,43],[47,97,26,25]],[[99,111,15,64],[99,176,25,13]],[[80,94,10,12]]],"ogn-305-298":[2,[[-9,2,110,46,143,97,181,153,144],[-5,107,60,125,66,150,94]],[[77,78,47,21],[32,122,21,23]],[[82,51,15,19]]],"ogn-306-298":[2,[[69,59,24,16],[87,86,40,9],[110,25,21,16],[-8,79,120,94,134,122,126]],[[65,142,54,8]],[[107,52,10,12]]],"ogn-307-298":[1,[[-9,68,29,95,19,136,48,147,58],[43,128,11,20]],[[131,23,22,31],[83,121,33,13],[106,156,26,18]],[[92,80,44,31]]],"ogn-308-298":[3,[[81,83,51,35]],[[-6,115,37,117,9,146,36],[124,141,18,19]],[[110,64,10,15]]],"ogn-309-298":[1,[[-10,9,92,68,62,104,75,120,90],[134,41,12,16]],[[34,50,37,15],[46,104,28,21]],[[99,52,17,17]]],"ogn-310-298":[1,[[-7,36,53,56,69,65,88],[-8,126,38,110,70,99,83],[89,146,23,15]],[[28,87,9,45],[136,106,16,40]],[[86,43,17,21],[81,109,25,35]]],"rad-020a-167":[2,[[76,76,56,42],[65,32,23,24]],[[68,71,25,30]],[]],"rad-021a-167":[2,[[-7,32,88,51,61,82,77,153,22]],[[61,84,18,19]],[[60,49,13,17]]],"rad-023a-167":[1,[[69,47,45,21],[-6,43,97,112,69]],[[125,64,21,22]],[]],"rad-042a-167":[2,[[26,77,18,19],[132,105,16,22]],[[99,26,26,17]],[[93,55,13,14]]],"rad-043a-167":[1,[[-9,8,43,57,95,94,111],[129,67,21,30]],[[84,52,30,20]],[[83,62,13,13]]],"rad-045a-167":[1,[[47,69,19,18],[116,64,23,28]],[[74,88,29,19]],[[80,40,15,15]]],"rad-061a-167":[7,[[-7,53,121,95,14],[117,128,19,17]],[[31,92,16,30]],[[55,59,14,15]]],"rad-065a-167":[8,[[72,86,27,25]],[[102,42,28,15]],[[112,62,14,12]]],"rad-068a-167":[2,[[43,87,27,16],[115,84,33,16]],[[119,30,31,26]],[[69,89,13,15]]],"rad-086a-167":[7,[[124,106,32,28],[77,68,25,27]],[[58,45,50,29]],[]],"rad-090a-167":[1,[[126,75,19,33],[60,70,25,21]],[[55,101,44,21]],[[84,36,16,16]]],"rad-091a-167":[1,[[-6,108,25,148,82],[81,110,24,15]],[[102,71,37,24]],[[72,52,13,15]]],"rad-109a-167":[5,[[72,46,41,16],[119,85,28,25]],[[30,90,23,30]],[[89,82,13,14]]],"rad-112a-167":[7,[[104,51,44,22]],[[91,92,31,20]],[]],"rad-114a-167":[1,[[85,66,21,32],[67,108,23,11]],[[127,65,21,22]],[[66,34,12,12]]],"rad-133a-167":[2,[[113,83,36,33],[77,48,32,42]],[[84,62,26,24]],[]],"rad-137a-167":[1,[[78,70,33,37],[96,116,28,19]],[[33,65,21,31]],[]],"rad-138a-167":[1,[[-6,93,68,112,107],[116,102,17,23]],[[58,72,30,52]],[[88,47,15,17]]],"rad-139-167":[1,[[24,107,34,19],[-5,38,15,151,69]],[],[[87,42,14,15]]],"rad-141-167":[7,[[120,73,24,34],[52,37,23,30]],[],[]],"rad-143-167":[2,[[74,96,41,28],[127,115,23,27]],[[83,64,15,22]],[]],"rad-145-167":[2,[[101,78,29,25],[53,129,42,23]],[],[[85,25,14,16]]],"rad-147-167":[1,[[74,68,31,33],[130,100,11,32]],[],[[111,29,12,15]]],"rad-149-167":[5,[[32,96,24,47],[111,61,15,19]],[],[[94,36,14,17]]],"rad-151-167":[1,[[-9,105,52,155,30]],[[100,94,39,21]],[[65,34,13,15]]],"rad-153-167":[3,[[115,59,15,15],[44,125,23,16]],[],[[89,32,14,15]]],"rad-155-167":[1,[[96,86,48,37],[86,31,25,17]],[],[[82,41,11,11]]],"rad-157-167":[4,[[53,69,91,83,52]],[],[]],"rad-158-167":[1,[[62,92,102,81,47]],[],[]],"rad-159-167":[2,[[104,94,89,110,84]],[],[]],"rad-160-167":[7,[[90,90,107,103,78]],[],[]],"rad-161-167":[8,[[91,98,99,97,95]],[],[]],"rad-162-167":[4,[[70,92,79,79,65]],[],[]],"rad-163-167":[3,[[62,104,107,102,57]],[],[]],"rad-164-167":[7,[[87,94,96,94,73]],[],[]],"rad-165-167":[7,[[78,105,99,104,65]],[],[]],"rad-166-167":[4,[[96,73,84,106,91]],[],[]],"rad-168-167":[2,[[-8,77,55,145,17],[96,90,9,18],[26,104,13,17]],[[52,32,17,16],[131,89,21,23]],[[63,65,11,16]]],"rad-169-167":[4,[[-11,3,49,65,85,98,82,158,54],[78,55,8,22],[83,141,21,13]],[[86,120,44,24]],[]],"rad-170-167":[1,[[70,45,20,23],[116,94,17,23]],[[61,86,34,19],[87,127,36,18]],[]],"rad-171-167":[2,[[56,50,21,18],[97,83,24,27],[40,102,14,18],[143,79,19,32]],[[76,128,27,19]],[[104,61,10,11]]],"rad-172-167":[1,[[37,89,10,23],[-5,11,19,47,56,28,75,7,44],[139,44,12,23]],[[98,103,27,11]],[[87,65,24,32]]],"rad-173-167":[4,[[49,104,12,34],[99,105,30,20]],[[104,42,30,18],[72,163,27,29]],[[91,69,17,17]]],"rad-174-167":[1,[[53,100,15,17],[103,106,13,22],[66,128,26,11]],[[117,69,30,25],[30,34,19,22]],[[55,91,12,13]]],"rad-175-167":[4,[[95,86,12,17],[98,119,12,26]],[[55,26,30,21],[96,63,43,21]],[[79,39,11,11]]],"rad-176-167":[1,[[114,41,32,24],[82,75,20,23],[135,91,15,24],[26,92,13,18]],[[54,31,15,17]],[[78,38,10,14]]],"rad-177-167":[2,[[107,51,19,15],[74,106,39,16]],[[117,81,22,25],[52,54,27,18]],[[74,68,13,15]]],"rad-178-167":[1,[[67,85,9,15],[121,61,16,24],[29,91,20,21]],[[114,100,32,13],[33,57,21,19]],[[70,44,15,20]]],"rad-179-167":[2,[[61,53,12,15],[116,74,11,17],[99,97,17,11]],[[77,29,29,17],[127,48,14,11]],[[76,54,14,17]]],"rad-180-167":[7,[[54,95,18,14],[121,73,9,13]],[[41,70,17,14],[101,78,15,17]],[[86,45,15,19]]],"rad-181-167":[2,[[89,51,25,8],[53,128,18,13]],[[42,86,35,20],[123,92,21,20]],[[83,48,17,18]]],"rad-182-167":[1,[[59,95,20,11],[94,80,7,17],[52,41,16,10]],[[129,50,22,12],[76,116,29,10]],[[70,54,16,20]]],"rad-183-167":[3,[[37,59,19,18],[90,86,26,14]],[[140,98,14,31],[72,157,28,20]],[[81,49,14,18]]],"rad-184-167":[7,[[68,86,84,92,75]],[],[]],"rad-r01a":[3,[[80,83,48,49]],[[-9,36,117,134,29]],[]],"rad-r02a":[1,[[80,83,47,50]],[[80,92,75,73]],[]],"rad-r03a":[2,[[80,82,48,46]],[[42,52,32,57]],[]],"rad-r04a":[7,[[80,78,46,49]],[[95,95,65,68]],[]],"rad-r05a":[7,[[80,78,46,48]],[[34,81,25,41],[128,81,24,40]],[]],"rad-r06a":[1,[[80,78,48,48]],[[79,33,80,34]],[]],"rad-sp1-005":[4,[[82,79,26,17],[104,63,13,14]],[[128,108,20,44],[67,39,10,20]],[[78,38,12,17]]],"rad-sp2-005":[2,[[-8,8,91,57,51,68,44],[94,113,17,15],[119,95,12,19]],[[97,30,23,23],[53,123,17,16]],[[79,49,14,17]]],"rad-sp3-005":[4,[[65,103,34,16],[124,60,20,27]],[[32,80,17,25],[83,31,23,17]],[[83,50,18,17]]],"rad-sp4-005":[7,[[131,55,21,19],[34,89,20,10],[86,104,18,14]],[[56,77,23,20],[67,126,26,12]],[[88,50,13,16]]],"rad-sp5-005":[4,[[92,98,18,16],[31,57,15,11],[113,49,12,15]],[[56,24,18,25],[142,102,15,23]],[[80,52,11,17]]],"sfd-020a-221":[2,[[108,49,41,25],[133,92,21,22]],[[41,62,26,38]],[[73,27,13,15]]],"sfd-026a-221":[2,[[80,41,28,29],[111,105,32,9]],[[39,78,20,26]],[]],"sfd-028a-221":[2,[[-8,55,68,106,56,151,31]],[[61,99,32,23]],[[67,38,13,16]]],"sfd-029a-221":[4,[[110,78,38,28]],[[-10,34,19,85,28,130,55]],[]],"sfd-050a-221":[7,[[-8,13,50,55,75,75,112],[85,63,19,27]],[[114,79,22,43]],[]],"sfd-054a-221":[1,[[-10,49,98,25,49,40,24,101,19,132,45,105,90]],[[88,111,21,32]],[[81,76,13,17]]],"sfd-057a-221":[1,[[-6,77,60,130,69,149,33],[61,98,24,27]],[[138,92,19,30]],[[51,35,14,16]]],"sfd-058a-221":[7,[[75,71,28,37]],[[111,114,30,31]],[]],"sfd-082a-221":[1,[[26,108,19,20],[110,73,32,23]],[[70,18,25,18]],[[64,41,15,16]]],"sfd-085a-221":[2,[[83,40,28,37]],[[45,56,28,34]],[]],"sfd-088a-221":[5,[[91,58,22,23],[64,92,23,21]],[[127,61,19,51]],[[97,40,12,13]]],"sfd-089a-221":[2,[[51,90,33,33],[141,83,27,35]],[[34,33,21,14]],[[90,42,31,23]]],"sfd-110a-221":[2,[[-6,4,92,53,67],[99,85,14,21]],[[49,48,39,24]],[[103,52,14,15]]],"sfd-113a-221":[5,[[55,66,39,27],[92,94,26,28]],[[129,103,19,38]],[[88,37,15,15]]],"sfd-119a-221":[2,[[93,79,36,35],[141,65,15,37]],[[120,135,31,32]],[]],"sfd-120a-221":[1,[[90,104,27,22],[65,59,22,22]],[[105,34,36,14]],[[116,68,13,16]]],"sfd-141a-221":[1,[[-6,35,24,53,49,86,24],[45,102,24,16]],[[-6,99,65,101,164]],[[57,55,15,18]]],"sfd-143a-221":[5,[[116,75,39,24],[52,81,24,14]],[[44,48,22,40]],[[79,35,13,18]]],"sfd-148a-221":[7,[[128,94,37,20],[59,79,24,23]],[[111,61,36,26]],[[67,33,19,17]]],"sfd-149a-221":[6,[[67,89,20,21],[121,91,16,33]],[[41,54,33,22]],[[92,34,22,24]]],"sfd-170a-221":[5,[[92,56,35,38],[135,89,16,31]],[[78,101,23,24]],[]],"sfd-171a-221":[1,[[101,63,23,22],[44,64,19,14]],[[126,56,30,32]],[[70,32,12,15]]],"sfd-177a-221":[3,[[61,86,26,32],[111,87,26,30]],[[85,33,14,23]],[]],"sfd-180a-221":[2,[[99,119,28,27],[141,100,19,29]],[[42,88,22,23]],[[75,58,18,20]]],"sfd-181-221":[2,[[119,64,23,34],[102,124,35,15]],[],[[72,90,27,19]]],"sfd-183-221":[8,[[83,88,39,29],[132,84,25,20]],[],[[76,36,13,15]]],"sfd-185-221":[1,[[116,113,33,31],[81,128,25,15]],[],[[100,60,13,16]]],"sfd-187-221":[7,[[102,69,39,35],[91,131,30,26]],[],[]],"sfd-189-221":[1,[[93,126,49,19],[113,43,22,27]],[[70,68,32,16]],[]],"sfd-193-221":[2,[[105,94,19,20],[74,43,23,22]],[],[]],"sfd-195-221":[2,[[89,96,38,23]],[],[[74,36,14,18]]],"sfd-197-221":[1,[[114,104,42,31],[78,52,16,27]],[],[]],"sfd-199-221":[1,[[139,76,21,17]],[[102,109,46,12]],[[66,58,17,17]]],"sfd-201-221":[1,[[53,40,20,22],[112,101,17,25]],[],[[86,43,14,11]]],"sfd-203-221":[1,[[107,78,16,16],[77,35,15,11]],[],[[79,55,14,14]]],"sfd-205-221":[2,[[55,83,41,18],[-7,69,124,129,95]],[],[[86,57,12,14]]],"sfd-207-221":[1,[[53,81,105,90,56]],[],[]],"sfd-208-221":[3,[[98,81,84,90,91]],[],[]],"sfd-209-221":[7,[[101,104,66,85,50]],[],[]],"sfd-210-221":[1,[[102,101,84,95,108]],[],[]],"sfd-211-221":[7,[[92,77,61,100,79]],[],[]],"sfd-212-221":[1,[[64,84,104,79,93]],[],[]],"sfd-213-221":[3,[[69,84,90,78,60]],[],[]],"sfd-214-221":[7,[[85,102,64,97,100]],[],[]],"sfd-215-221":[3,[[88,64,84,71,82]],[],[]],"sfd-216-221":[4,[[78,56,54,90,101]],[],[]],"sfd-217-221":[1,[[100,87,66,91,83]],[],[]],"sfd-218-221":[2,[[66,83,112,99,61]],[],[]],"sfd-219-221":[4,[[97,74,70,62,90]],[],[]],"sfd-220-221":[1,[[88,93,78,93,99]],[],[]],"sfd-221-221":[7,[[55,96,88,56,52]],[],[]],"sfd-222-221":[3,[[77,83,34,29],[-9,17,62,52,85,86,96,105,113]],[[59,156,20,45]],[[39,50,28,11]]],"sfd-223-221":[1,[[139,61,19,30],[79,72,16,26],[86,106,20,12]],[[56,40,39,31],[40,114,30,20],[125,135,28,27]],[[101,42,12,16],[103,79,9,12]]],"sfd-224-221":[8,[[82,59,20,21],[99,36,25,17],[-5,37,111,63,97,96,82]],[[85,149,38,22],[41,62,17,21]],[[113,74,21,22],[55,80,10,12]]],"sfd-225-221":[2,[[43,86,34,14],[87,100,11,27],[137,95,17,22]],[[82,26,17,18],[103,65,39,21]],[[79,57,14,19]]],"sfd-226-221":[4,[[80,80,35,37]],[[50,40,15,21],[90,103,28,14]],[[119,47,34,26]]],"sfd-227-221":[7,[[108,103,25,24],[68,34,20,19]],[[29,85,30,51],[128,42,22,28]],[[93,64,24,18]]],"sfd-228-221":[1,[[46,51,33,24],[123,98,15,11],[113,142,13,12]],[[74,95,38,41],[121,77,14,14]],[[44,40,15,13]]],"sfd-229-221":[4,[[80,84,48,39]],[[-4,23,90,51,48,65,68,85,14],[-4,74,66,134,48,145,81],[106,116,21,12]],[[35,113,16,25],[126,97,15,18]]],"sfd-230-221":[1,[[-6,74,51,105,44,134,54,142,84],[83,104,23,10]],[[119,89,23,23],[49,80,14,18]],[[94,76,26,15]]],"sfd-231-221":[7,[[71,83,38,39],[93,101,18,19]],[[42,110,38,32],[91,47,36,18]],[]],"sfd-232-221":[1,[[80,61,8,12],[100,86,13,12],[51,63,7,7]],[[65,39,51,32],[118,113,32,29]],[[104,61,13,15]]],"sfd-233-221":[7,[[99,108,30,15],[-8,31,40,74,57,100,95]],[[66,66,57,28],[81,148,55,16]],[[83,35,12,16]]],"sfd-234-221":[4,[[66,76,37,38]],[[77,120,44,21],[37,53,11,26]],[[99,35,38,17]]],"sfd-235-221":[4,[[-11,37,70,89,106,119,95,131,75],[79,113,34,16]],[[99,57,25,37],[94,151,27,33]],[[74,45,15,20],[60,93,29,16]]],"sfd-236-221":[1,[[120,69,26,28],[94,89,17,19],[46,68,8,24]],[[68,89,23,14],[103,41,47,28]],[[77,56,16,20]]],"sfd-237-221":[1,[[83,35,9,15],[45,63,12,11],[134,58,13,12],[117,176,9,11]],[[110,85,21,20],[89,121,35,21],[36,90,23,19]],[[69,62,24,20]]],"sfd-238-221":[1,[[84,77,41,37]],[[83,106,53,13],[120,42,25,21]],[]],"sfd-239-221":[8,[[-9,125,39,144,70,121,83,132,167],[96,98,23,21]],[[46,70,41,27],[62,136,43,29]],[[82,57,13,16]]],"sfd-240-221":[3,[[83,80,36,21],[37,38,21,30],[15,99,15,23]],[[108,51,22,18],[110,149,37,32]],[[114,43,10,9]]],"sfd-241-221":[1,[[37,84,30,22],[129,66,24,24],[74,74,18,23]],[[-8,123,95,151,160],[67,111,30,25]],[[79,28,18,21]]],"sfd-242-221":[5,[[79,106,32,20],[-7,4,92,63,116,133,164]],[[89,64,31,21],[95,89,20,8]],[[127,55,13,17]]],"sfd-243-221":[2,[[67,51,32,28],[97,74,24,19],[132,113,12,35]],[[36,77,27,21],[82,100,28,22]],[]],"sfd-244-221":[4,[[80,23,24,21],[129,85,29,21]],[[81,67,41,20],[94,120,46,26]],[]],"sfd-245-221":[1,[[116,82,31,14],[26,88,23,13],[77,85,10,13]],[[113,36,36,31],[84,118,33,27]],[[63,72,13,14]]],"sfd-246-221":[2,[[-9,65,62,132,21],[45,80,19,20],[68,97,7,27]],[[97,85,34,21],[129,103,25,29]],[[80,30,14,19]]],"sfd-247-221":[1,[[74,76,18,37],[105,59,29,16],[61,127,28,10]],[[97,29,46,29],[35,84,23,36]],[]],"sfd-248-221":[2,[[72,107,32,15],[109,87,21,16]],[[111,118,36,19],[48,86,24,17]],[[113,47,14,15]]],"sfd-249-221":[1,[[-6,36,88,76,58,103,78,129,59],[106,140,10,35]],[[30,99,18,27],[126,42,27,23]],[[82,38,11,16]]],"sfd-250-221":[1,[[85,69,22,18],[118,89,24,16],[107,128,10,19]],[[93,15,43,16],[122,56,32,21]],[[60,64,12,19]]],"sfd-251-221":[2,[[-11,66,151,113,82,150,42],[32,91,24,24]],[[109,57,47,26],[39,52,22,24]],[[75,65,14,18]]],"unl-022a-219":[2,[[41,73,27,27]],[[80,44,16,38]],[]],"unl-024a-219":[7,[[76,76,39,30]],[[80,38,37,26]],[]],"unl-028a-219":[3,[[-9,93,19,150,90],[70,74,23,36]],[[120,97,36,36]],[]],"unl-029a-219":[1,[[114,102,34,29]],[[72,34,28,21]],[]],"unl-030a-219":[3,[[74,111,40,22],[138,156,21,26]],[[49,75,28,25]],[[98,71,14,18]]],"unl-051a-219":[2,[[82,42,51,24]],[[79,86,47,29]],[]],"unl-055a-219":[7,[[82,55,55,22]],[[64,113,48,19]],[[86,95,35,17]]],"unl-058a-219":[8,[[85,43,35,19],[-5,35,60,83,130]],[[36,31,21,22]],[[85,67,17,13]]],"unl-059a-219":[7,[[79,65,37,41]],[[84,96,26,19]],[]],"unl-060a-219":[2,[[-10,17,51,55,87,127,38]],[[84,56,27,27]],[]],"unl-079a-219":[2,[[-5,86,155,130,33],[84,94,43,15]],[[105,96,31,31]],[[93,56,13,12]]],"unl-082a-219":[7,[[138,83,23,22],[73,89,20,25]],[[40,49,34,26]],[[82,47,14,14]]],"unl-087a-219":[4,[[71,68,28,30]],[[114,53,30,23]],[]],"unl-089a-219":[5,[[58,91,43,24],[105,37,16,21]],[[84,47,18,24]],[]],"unl-090a-219":[1,[[89,27,24,18],[-6,20,105,75,76,150,101]],[[118,74,33,17]],[[75,48,15,16]]],"unl-113a-219":[1,[[-6,77,123,157,88],[65,51,21,19]],[[98,69,22,19]],[]],"unl-116a-219":[2,[[93,39,34,23]],[[32,110,22,22]],[[81,67,22,21]]],"unl-118a-219":[4,[[-9,80,54,96,94,153,152]],[[91,62,23,20]],[]],"unl-119a-219":[2,[[55,72,24,27],[-6,92,119,143,88]],[[67,37,50,32]],[]],"unl-120a-219":[2,[[70,25,32,24],[119,121,29,30]],[[83,85,29,24]],[]],"unl-143a-219":[7,[[62,65,32,36]],[[99,55,28,37]],[]],"unl-145a-219":[2,[[81,42,34,32],[77,99,36,22]],[[28,76,38,26],[118,82,33,24]],[]],"unl-147a-219":[5,[[74,70,23,28]],[[110,103,32,52]],[]],"unl-149a-219":[3,[[-7,109,121,147,56]],[[83,20,39,21]],[[96,60,14,17]]],"unl-150a-219":[7,[[95,51,42,20]],[[35,71,27,31]],[[89,96,40,16]]],"unl-172a-219":[1,[[37,68,12,32],[108,56,29,32]],[[88,104,22,21]],[[56,53,16,19]]],"unl-176a-219":[5,[[26,104,25,17],[141,91,22,19]],[[83,60,22,15]],[[79,31,16,15]]],"unl-177a-219":[2,[[-12,50,14,86,49,143,69]],[[85,77,26,25]],[]],"unl-178a-219":[1,[[90,22,35,12],[103,106,31,12]],[[44,64,20,41]],[[79,78,33,19]]],"unl-179a-219":[7,[[86,87,50,27]],[[93,43,58,25]],[]],"unl-181-219":[1,[[33,112,14,35],[133,110,9,40]],[],[[85,34,13,16]]],"unl-183-219":[2,[[110,44,38,31],[76,128,26,20]],[[79,65,23,19]],[]],"unl-185-219":[2,[[62,103,31,31],[-6,47,48,135,20,159,45]],[],[[102,66,13,19]]],"unl-187-219":[1,[[121,86,35,39],[35,93,27,23]],[],[[78,43,14,18]]],"unl-189-219":[6,[[-5,19,139,135,14]],[[114,71,38,41]],[[75,48,12,13]]],"unl-191-219":[1,[[-6,15,97,154,158],[89,65,28,30]],[],[]],"unl-193-219":[7,[[54,34,24,21]],[[91,91,35,29]],[[78,119,22,18]]],"unl-195-219":[1,[[92,45,54,25],[91,128,43,13]],[],[]],"unl-197-219":[2,[[69,75,22,27],[-6,15,137,73,99]],[],[[86,30,12,13]]],"unl-199-219":[1,[[68,90,18,21]],[[122,50,34,45]],[[60,52,12,14]]],"unl-201-219":[7,[[79,65,43,31],[91,122,56,14]],[],[]],"unl-203-219":[2,[[38,109,33,28],[-5,78,125,143,98]],[],[[96,91,23,15]]],"unl-205-219":[2,[[61,89,96,83,60]],[],[]],"unl-206-219":[3,[[97,81,59,95,65]],[],[]],"unl-207-219":[7,[[97,85,91,105,94]],[],[]],"unl-208-219":[3,[[57,83,77,74,45]],[],[]],"unl-209-219":[5,[[39,84,65,103,47]],[],[]],"unl-210-219":[2,[[44,86,110,84,45]],[],[]],"unl-211-219":[4,[[96,83,94,109,86]],[],[]],"unl-212-219":[2,[[108,75,104,81,89]],[],[]],"unl-213-219":[4,[[64,98,101,94,94]],[],[]],"unl-214-219":[2,[[64,70,111,86,67]],[],[]],"unl-215-219":[7,[[84,97,91,99,62]],[],[]],"unl-216-219":[1,[[70,81,86,72,58]],[],[]],"unl-217-219":[4,[[52,76,89,92,74]],[],[]],"unl-218-219":[1,[[79,94,77,44,95]],[],[]],"unl-219-219":[7,[[71,88,95,83,110]],[],[]],"unl-220-219":[8,[[80,81,24,19],[66,68,13,12]],[[75,102,34,11],[84,158,19,18]],[[74,77,19,14]]],"unl-221-219":[7,[[72,72,37,24],[30,125,18,27]],[[114,112,23,20],[113,163,30,22]],[[78,74,22,21]]],"unl-222-219":[1,[[45,45,16,20],[96,57,25,21],[131,121,19,18]],[[59,108,28,21],[92,116,25,19]],[[89,89,27,23]]],"unl-223-219":[4,[[86,96,23,26],[40,86,10,12],[85,39,36,12]],[[89,118,48,16],[129,169,13,19]],[[71,71,26,16]]],"unl-224-219":[1,[[90,83,16,13],[60,101,12,14],[75,26,32,20]],[[63,62,37,24],[134,169,19,23]],[[77,56,28,19]]],"unl-225-219":[3,[[86,102,20,25],[52,111,19,9],[82,54,22,9]],[[43,79,24,40],[124,166,16,21]],[[82,78,26,14]]],"unl-226-219":[1,[[-7,9,110,17,57,17,21],[86,61,7,15],[121,90,10,31]],[[92,104,26,24]],[[95,58,17,19]]],"unl-227-219":[4,[[61,74,9,7],[98,71,9,8],[125,72,12,25]],[[74,45,53,20],[136,122,24,32]],[[79,98,22,19]]],"unl-228-219":[5,[[43,66,35,31],[127,66,24,33],[105,112,21,16]],[[111,56,26,19],[74,98,18,30]],[[77,40,13,11]]],"unl-229-219":[2,[[58,60,32,27],[134,47,20,32],[91,82,23,11]],[[-6,3,92,41,75,18,112],[63,113,8,11]],[[104,43,9,13]]],"unl-230-219":[1,[[93,40,12,14],[84,51,25,11],[79,113,18,8]],[[81,74,31,14],[41,130,19,29]],[[92,82,12,13]]],"unl-231-219":[1,[[85,75,17,21],[-7,91,103,127,121,140,82],[29,141,21,36]],[[81,119,31,24],[48,38,24,29]],[[114,49,14,14]]],"unl-232-219":[4,[[57,107,16,16],[112,112,16,19]],[[88,51,43,14],[73,147,54,20]],[[85,74,34,15]]],"unl-233-219":[1,[[67,49,18,13],[24,96,16,28],[141,99,12,31]],[[95,68,41,21],[75,119,40,25]],[[93,96,18,20]]],"unl-234-219":[2,[[-6,23,160,82,117,158,68],[99,77,9,11],[92,132,21,11]],[[56,53,44,24],[122,122,22,25]],[[63,91,12,13]]],"unl-235-219":[1,[[63,81,10,9],[94,136,8,18],[118,99,11,12]],[[76,54,22,17],[103,77,18,19]],[[74,99,12,24],[49,124,16,18],[96,80,10,21]]],"unl-236-219":[7,[[87,81,16,29],[106,66,13,25],[-7,41,77,91,100,115,70]],[[39,74,25,19],[116,30,15,29]],[]],"unl-237-219":[1,[[94,94,22,17],[65,103,12,14],[125,66,10,10]],[[-8,23,132,103,106,157,71],[68,46,36,23]],[[114,75,14,14]]],"unl-238-219":[2,[[-5,48,80,55,84,61,97],[-5,89,62,94,70,91,83],[-4,83,46,100,33,111,18],[-4,24,107,28,94,37,96],[-5,134,62,146,49,155,56]],[[43,24,24,13],[117,103,21,22]],[[70,61,13,15],[49,134,51,10],[77,174,74,25]]],"ven-019a-166":[6,[[-8,6,59,54,48,87,20]],[[94,68,44,36]],[]],"ven-021a-166":[3,[[-5,38,23,128,61,97,146]],[[65,94,31,26]],[[107,63,13,15]]],"ven-023a-166":[2,[[94,52,29,30],[39,74,39,28]],[[116,89,35,25]],[]],"ven-038a-166":[8,[[-6,29,118,93,94,128,56]],[[90,118,29,16]],[[82,55,19,9]]],"ven-042a-166":[7,[[81,50,24,30]],[[-5,37,91,55,109,108,109,141,68]],[]],"ven-046a-166":[1,[[93,85,54,31],[133,53,28,23]],[[57,67,39,16]],[[89,31,19,19]]],"ven-063a-166":[1,[[-7,39,114,42,71,130,33]],[[110,74,41,26]],[[82,35,19,16]]],"ven-068a-166":[2,[[52,71,42,30],[93,93,31,22]],[[137,85,24,28]],[[99,36,18,17]]],"ven-069a-166":[1,[[-6,46,102,54,55,88,86]],[[127,48,25,21]],[[75,34,11,15]]],"ven-084a-166":[5,[[99,89,31,28],[37,98,18,26]],[[-6,68,46,119,67]],[[84,32,16,17]]],"ven-088a-166":[1,[[-6,38,110,86,75,134,37]],[[124,87,23,38]],[[66,35,15,18]]],"ven-092a-166":[2,[[25,80,26,27],[63,37,25,19]],[[101,20,32,15]],[]],"ven-110a-166":[1,[[108,84,16,29],[87,61,15,24]],[[77,107,26,17]],[[79,37,18,22]]],"ven-112a-166":[2,[[74,50,31,33],[121,72,26,34]],[[66,97,22,15]],[]],"ven-113a-166":[1,[[80,75,58,30]],[[69,32,49,20]],[]],"ven-135a-166":[7,[[70,69,51,37],[112,44,18,24]],[[78,94,25,18]],[[71,45,28,11]]],"ven-136a-166":[1,[[74,98,20,23],[121,60,24,30]],[[73,28,31,13]],[[76,53,16,21]]],"ven-138a-166":[2,[[55,59,37,27],[95,99,29,29]],[[112,69,25,27]],[]],"ven-139-166":[2,[[-8,55,139,120,128,155,106]],[],[[83,47,12,15]]],"ven-141-166":[5,[[78,32,45,18],[132,95,23,22]],[],[]],"ven-143-166":[2,[[-8,28,112,145,89],[103,64,18,21]],[],[]],"ven-145-166":[1,[[83,73,48,25],[109,41,16,30]],[],[]],"ven-147-166":[2,[[81,42,17,22],[91,84,25,17]],[[109,25,24,26]],[]],"ven-149-166":[2,[[-6,10,125,145,61],[136,44,17,37]],[],[[77,33,14,17]]],"ven-151-166":[1,[[80,77,31,24],[120,65,18,14]],[],[[96,44,12,15]]],"ven-153-166":[1,[[80,58,32,45],[-5,31,117,96,122,158,80]],[],[]],"ven-155-166":[2,[[-6,44,81,120,49,143,84]],[[94,64,28,23]],[]],"ven-157-166":[7,[[101,104,72,95,79]],[],[]],"ven-158-166":[4,[[84,98,69,86,91]],[],[]],"ven-159-166":[3,[[63,81,98,74,83]],[],[]],"ven-160-166":[1,[[101,99,84,81,102]],[],[]],"ven-161-166":[1,[[86,95,68,85,64]],[],[]],"ven-162-166":[1,[[79,85,76,80,87]],[],[]],"ven-163-166":[7,[[75,84,99,75,82]],[],[]],"ven-164-166":[1,[[52,92,89,107,71]],[],[]],"ven-165-166":[2,[[95,80,72,96,81]],[],[]],"ven-166-166":[7,[[88,96,101,79,54]],[],[]],"ven-167-166":[1,[[40,81,26,30],[128,54,18,24]],[[-6,117,10,145,53,139,89,118,103]],[[85,44,16,17]]],"ven-170-166":[2,[[27,98,19,14],[120,87,30,23],[74,98,24,12]],[[-5,3,53,32,32,85,23,136,26],[33,54,10,32]],[[77,62,15,19]]],"ven-171-166":[1,[[-6,51,73,91,95,132,105],[85,68,16,17]],[[23,45,20,32],[132,53,20,32]],[[78,39,13,18]]],"ven-172-166":[1,[[38,87,18,16],[77,77,19,18],[106,100,13,19]],[[-5,17,115,88,103,149,89],[-4,83,52,148,1]],[[61,37,18,19]]],"ven-173-166":[5,[[60,79,30,16],[115,69,15,22]],[[-5,100,36,128,55,142,74],[-6,30,93,97,117,128,134]],[[76,42,14,18]]],"ven-174-166":[2,[[-4,9,77,18,43,45,28,92,30,129,45],[-5,21,136,55,158,88,185,124,200],[91,128,9,12]],[[82,92,28,13],[-5,104,70,137,67,155,56]],[[70,61,13,14]]],"ven-175-166":[1,[[124,64,26,17],[59,95,18,21]],[[-6,8,80,25,48,61,12],[-6,85,110,125,95,142,66]],[[83,56,15,18]]],"ven-176-166":[1,[[98,76,14,17],[-4,38,40,52,88,54,121],[132,51,14,9]],[[80,12,19,13],[-6,85,13,138,46,157,76]],[[99,38,11,13]]],"ven-177-166":[2,[[-6,26,68,46,35,84,16],[80,74,23,26],[125,105,14,21]],[[92,92,23,12],[49,60,19,13]],[[104,78,15,15]]],"ven-178-166":[1,[[64,89,21,23],[109,106,15,12],[49,58,14,13]],[[-7,87,79,111,58,149,46],[120,66,19,18]],[[36,61,13,15]]],"ven-179-166":[2,[[115,58,25,24],[58,89,26,14],[-6,67,4,38,40,17,68]],[[123,49,19,30],[-5,137,68,114,118,41,167]],[[118,67,15,16]]],"ven-180-166":[7,[[70,63,20,28],[122,102,26,18]],[[-6,16,90,53,27,92,3],[119,53,29,25]],[[45,82,16,15]]],"ven-183-166":[2,[[-4,14,91,86,91,149,87],[101,84,25,10]],[[49,30,24,18],[-7,53,124,121,82,151,73]],[[120,55,14,16]]],"ven-184-166":[1,[[24,96,23,33],[81,95,22,25],[142,95,14,12]],[[-4,24,96,112,72,158,53],[-5,30,95,107,109,154,106]],[[61,51,15,18]]],"ven-185-166":[1,[[66,73,32,13],[51,91,15,19],[99,84,16,9]],[[-6,68,23,99,36,154,58],[93,45,30,21]],[[52,36,15,14]]],"ven-186-166":[5,[[102,98,22,16],[89,141,17,13]],[[56,86,19,14],[132,121,15,21],[-6,4,27,39,62,78,74]],[[95,64,14,18]]],"ven-187-166":[1,[[58,76,23,31],[92,89,20,14],[126,153,13,28]],[[-6,40,6,106,36,148,57],[120,104,15,23]],[[103,37,17,19]]],"ven-188-166":[1,[[63,102,20,20],[108,77,19,12],[84,91,12,16]],[[-6,19,11,14,51,35,93,95,115],[120,55,24,32]],[[58,50,13,18]]],"ven-168-166":[1,[[-6,6,110,56,99,81,78],[58,111,12,8],[132,106,21,12]],[[26,98,23,30],[115,54,30,17]],[[79,55,10,12]]],"ven-169-166":[2,[[64,65,20,16],[47,90,8,18],[106,36,23,14]],[[97,92,24,26],[121,135,22,27]],[[85,38,10,17]]],"ven-181-166":[1,[[97,81,27,24],[49,82,14,17]],[[-15,64,101,27,75,47,44,91,23,139,29]],[[91,81,10,10]]],"ven-182-166":[1,[[49,95,23,32],[18,164,13,24]],[[94,139,45,24],[42,42,24,24]],[[61,56,11,10]]],"ven-189-166":[3,[[86,113,22,10],[133,67,13,14]],[[50,75,26,38],[105,44,35,10]],[[85,47,11,18]]],"ven-190-166":[2,[[66,57,42,22],[90,81,17,18],[25,88,17,18]],[[90,102,18,18]],[]],"ven-191-166":[2,[[114,61,39,22],[35,43,30,20],[90,99,26,20]],[[105,115,17,25],[54,61,20,11]],[]],"ven-192-166":[1,[[-8,28,18,151,16],[101,32,6,22],[65,71,23,15]],[[73,120,36,18],[115,90,18,25]],[]],"ven-193-166":[2,[[82,70,20,21],[51,76,19,15],[91,117,12,14]],[[125,53,18,31],[66,20,15,22]],[[84,51,12,11]]],"ven-194-166":[1,[[88,27,58,17],[118,100,35,16]],[],[[73,73,17,20]]],"ven-195-166":[1,[[80,84,42,15],[51,109,9,20],[104,97,13,17]],[[77,131,31,18]],[[74,39,18,22]]],"ven-196-166":[1,[[79,109,21,16],[47,59,20,13],[106,71,21,25]],[[55,122,34,26],[129,85,15,27]],[]],"ven-197-166":[8,[[79,60,43,28],[113,87,14,13]],[[74,92,34,26],[60,129,41,12]],[]],"ven-sp1-006":[2,[[43,54,29,17],[138,49,16,13],[73,105,17,15]],[[73,61,29,23],[54,140,31,24]],[[111,69,17,16]]],"ven-sp2-006":[1,[[94,138,26,17],[39,81,11,12],[130,50,12,11]],[[74,79,25,23],[120,138,25,18]],[[84,39,13,13]]],"ven-sp3-006":[7,[[78,96,21,19],[124,74,17,14]],[[69,47,16,24],[112,110,26,30]],[[83,53,14,16]]],"ven-sp4-006":[1,[[66,83,13,11],[-6,84,130,113,95,132,71]],[[93,36,46,22],[47,103,26,22]],[[80,45,16,21]]],"ven-sp5-006":[2,[[71,55,20,13],[126,115,24,15],[28,96,10,10]],[[85,83,24,30],[50,96,26,17]],[[82,32,11,15]]],"ven-sp6-006":[7,[[83,84,13,23],[123,136,31,12]],[[62,47,23,10],[79,138,35,20]],[[94,33,13,13]]]};function Wl(e){if(!e)return;let t;try{t=atob(e)}catch{return}let a=270,o=376,i=new Uint8Array(a*o),r=0;for(let n=0;n<t.length;n++){let l=t.charCodeAt(n);if(l<128)r+=1+l;else{let c=r+1+(l>>4&7);i.fill((l&15)*17,r,c),r=c}if(r>i.length)return}if(r!==i.length)return;let s=new j(i,a,o,Lo);return s.magFilter=K,s.minFilter=ge,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Ia(e,t,a,o,i){let r=i[0]<0,s=t/160,n=a/224;for(let l=r?1:0;l+3<i.length;l+=2){let c=i[l],d=i[l+1],f=r?-i[0]:i[2],p=r?f:i[3],u=r?i[l+2]:c,g=r?i[l+3]:d,b=u-c,y=g-d,x=1/Math.max(.001,b*b+y*y),w=Math.max(0,Math.floor((Math.min(c,u)-f*1.2)*s)),S=Math.min(t,Math.ceil((Math.max(c,u)+f*1.2)*s)),k=Math.max(0,Math.floor((Math.min(d,g)-p*1.2)*n)),L=Math.min(a,Math.ceil((Math.max(d,g)+p*1.2)*n));for(let T=k;T<L;T++){let R=(T+.5)/n-d;for(let P=w;P<S;P++){let F=(P+.5)/s-c,C=r?Math.min(1,Math.max(0,(F*b+R*y)*x)):0,A=(F-b*C)/f,D=(R-y*C)/p,z=Math.min(1,Math.max(0,(1.17-Math.sqrt(A*A+D*D))/(o===3?.56:.97))),_=(T*t+P)*4+o;e[_]=Math.max(e[_],Math.round(255*z*z*(3-2*z)))}}}}function yr(e,t,a=!1,o=!1){let i=br[e.replace("-sig-","-")];if(!i)return;let[r,s,n,l]=i,c=t?Wl(t):void 0,d=a?5:c?270:135,f=a?1:c?376:188,p=new Uint8Array(d*f*4),u;if(a)for(let b=0;b<5;b++)p[b*4+1]=Math.round(s[0][b]*255/160);else{if(c){let b=c.image.data;for(let k=0;k<b.length;k++)p[4*k]=b[k];c.dispose(),o||vr(e,p);let y=d,x=0,w=f,S=0;for(let k=0;k<b.length;k++)if(p[4*k]>=96){let L=k%d,T=Math.floor(k/d);y=Math.min(y,L),x=Math.max(x,L+1),w=Math.min(w,T),S=Math.max(S,T+1)}x>y&&S>w&&(u=[(y+x)/(2*d),(w+S)/(2*f),d/(x-y),f/(S-w)])}for(let b of s)Ia(p,d,f,1,b);for(let b of n)Ia(p,d,f,2,b);for(let b of l)Ia(p,d,f,3,b)}let g=new j(p,d,f);return g.magFilter=K,g.minFilter=a?K:ge,g.generateMipmaps=!a,g.needsUpdate=!0,{material:r,texture:g,nib:u}}var xr="EqAISWF0viU5Fnol934YlaFhKSUMJMKfsiziieWjmYptkgCFXZXYnISmCaCRobuUpzqYGp48726qkyFnYkcCQeFFhmJUWZN8yoT4FbQoGH9oMAtzTG4KWGgV3HpfbnGAcKNbMgR7DFdWGPYUl09qlwRMonf2O8hBPUy+Tlp9IyozN2mo9hhDU/2e/laKjDUydoakneRV2IrAMj0wTxiTYglYnmI0fNc4KFjiVr2AnUtkJNhNyEzNJRiV1EIAeAp4IkD+PHler0pRf71c4CrcP2pX+xyBdPRLH3TYUX1k2229RwmnxzeMOYBWsZ/1eTI/ZXnZqtsyRJ8EHt2YCYkAIXNY52soYcxaFTIMlodjboyROq5VP4/PVh6H7UN1heqHHijQJ3UsJVb+I+tk/5msK1xOOlc/Woc8HDqCXFZ5lha+PaopT2gYo5RELoxfNspH6T6FSvGoDX0kI0J4NmC3M/od0EaAboAa3n7EaL84CYSrJHoflGdiUh2RrJJ+lThveXAsnm6BsjFKSIEcWKimbTGEVz0VVNYyvmoBLDWGQFOocMUzVjB6FfR6nh8gbWlfaqkXG3VfOVLBZZZ24CFxkKhB4p5/YhYZ+KJYJbuaSqjZTbprwmYoS1xagKlJMYMeED0MMiBVuEgzn/A8q07Yf1mKa3iNFhWkC4/sqWVVKyulqCupnByiLdpG1lRjQB9QoGupkuFhyjr5TqZerW3iRd6hDncIWmtDF5xlHOypRlVhImlt9TNKZtMUDJX9ehuKDF7Klh9xL25mBmYGZgaauZq5ZgaauZq5",kr="lYuUcWmSISeSAiGSixiUGgKSaRqSdjpRihKUClWVVQoHPHZRPH6VPJWTdjyTY4uVVWOVKCpBWCECYmlxGlwCXBppIHaTchhLinJLgAqVOpBRkDobYDxRkGBRYJCEiGNVhiood1xpJjkzgSYzgVgCWIEzWxx7Ult7W1IGDVsUHFsNFpOSJxaSjU4QDY0QjQ0UHTkwOR0zDx0wHQ9ULFgzWCwhToIQgoYQOnAbcFIbfSCTbIqUbHKKGGyUcmwYak8ST3GSlE+SEk+Uaj8fP4pLij8SP2oSNGJxYi1QNC1iLTR/BDRxNAR/OXgwLXhQeCZQeDkmIz9LPyMfGCNLgHMKfnOVc4CVCgsHC14HXggHiAh8CFUHCIhVkEOEhEOPQxePA4SPA2CEX4h8Wl98X1oOiF9jXw5jYgxpDHdpDGJQdwxQd0hcgUgmJkhQSHdQXEgCSIECWxMUE1sGjI0UjYxKSownjBYnHVMzUx1UUywzHg95Dx5UODp2OHA6IDh2cDggUkIGcEJSWQRxT1lxWU9qeGUwZQ8wZS1/ZXgtAWofAVlqWQEEBFd/V2V/ehiLeiMYI3ouZC5GZCMuKm1BbR55Hm0qJANePCR+YCQ8AyRgCwleCSRecwkKCQsKCXN+JAl+RwheRwOPA0deCEd8QxEXHBF7JZAbJUOQUiUbJVJ7ESV7JRFDRSIOYyKLDiJjLmdGRWcuWjIOMkUOMmdFN0AoQBEcL1p8Ry98Fy+PL0ePL5FaVhMWjFYWE1YUVowUU0ksjUlOSY1KLEkhIUknSUonTB4qHkyChkwqgkyGHoNUgx6Cg1NUPXAgPUJwFo6Tjn2TZlcEV2ZoAWYEaGYfZgEfV01lZU0PO2RGI2EfZGEjYWgfMW15bTF1EW4Xbi8XbkA3QG4RkW43bpEvAEUuACJFIgCLAHqLegAuQHQohnQQdIYodA0QdBwNdEAcRElTg0RTSURORIJORIOCQm8Gb44WbxMGE28WhVdohU1XO4VoOylkKWFkKTtoYSloazJakWtaFWtBa5E3ayhBazcoGRU2MhlnaxkyGWsVbV1BXRVBXW11FV02NV11XTU2PQVCfQUgBT0gh4U7hzV1NYc7hYlNiTF5h4mFD4l5TYkPMYl1iYd1KztGKzU7ZytGNSs2GStnKxk2Pm9CBT5Cbz6Ojj59PgV9",wr="2LabaPUz++/Z4Vtbu67ZzF8qiDzGYCHBz7oNJBElc/DBKLlC8qe9Y1zpJ+xXGKwNkgy3BnJO3TkqSc54uNwqnahQadkLL2C0v9xQYVB0XxCvg1zD1h6lIip2OEd3NZ9of0Js8RFo6e/ThMrDtGg95Z6kseGefz0LdYip83qNLWPYTreRpFtaV4oxL4H5BMLSkEHDl+DR3BrE8s0ir4KUhgifPpz6slS47zcEe6lBiJhU1ltOTjMmnppWdDY8HyqxQoosG8LYMxx+d2ykSLDDDWFQnUTY7lQOTzZyq/mwUD9tdgRHtiBSRp5aJqUPqZ500GC/EHq7EUabSsQ+q3VOzfXEaC47sOBAplAanVo50q180TRvH3EyNDYOmOEOTSwE3l7JRlBkvt9htqFB0+ijRLnW3i0jv3PJZ975u6r6LzKazsvLHGA14e7wqrQEmNW4n1uhXsf7bPBzyHcyUc1SBZ4R3IdjZrE6GBEX2qSGcGZt0ENPZJLFqyD6rfNoVkC7XmcZdV7JI0bVQS5cb5eU6Ta5x+lq80bKrcUU2JjQvxUM1OMlrsvQL2KiPIna2nvG9l52lkmVKYo5RaYhznhTqHMv1UDQGxJOv7EaC+sjK8jid5PmG8/Tm3GTkz+AdRqoxUOfQNTdIxt4mWzsP19HRLWOJ6khWKyarYX6TDkTlQqie1HkO1jNv/iqNEe5FwymBNCBB3tlEcMpQWImWWGuQTokQYIq1VrFWHHhem/k7aWl1PM0uOlKd1s2lKyD83paYlTGU4WzcOvB9X05RGbc7Hh5dZH74sFBz/Hb3w+i1pAxFLP4iwlwG5+kdDcd+9GRgxzafqt5QUqDu200wmuppoTvreq2HoHGr/tEWad+hpuVvE9boa+d9QSP9oPZbFOnGHEZQkjjIrywo6Kq1yDQbgnCzsBFiXDUS3WxvulqRUGlDddWmjnZb5U3NK6R3DExcvD229YxhJ4nsLHMt8qA2k8lWKkmCzXT3+4MSyU2YUBDw9Ph2XLHBaFKZ2zo9TfXet1RZ9V09U26C+8Jp9asp9X14x98vS5av3YHtBLZ1fmuEV5g3DiIX4+iza/CeVhME31ILqbHXu1VNm3eNxDDShHA4vnVC956GJacIzBbV+IqxWtAWz7cr9qYGqFxHtRvO+/qL46pyXqn0yZyhcOlML6s";var Ke=(e,t,a)=>(t[0]-e[0])*(a[1]-e[1])-(t[1]-e[1])*(a[0]-e[0]);function Ha(e,t,a){let o=[],i=e[e.length-1],r=Ke(t,a,i);for(let s of e){let n=Ke(t,a,s);if(n<0!=r<0){let l=r/(r-n);o.push([i[0]+l*(s[0]-i[0]),i[1]+l*(s[1]-i[1])])}n>=0&&o.push(s),i=s,r=n}return o}var Tr=new WeakMap;function Sr(e,t){let a=t?1:0,o=Tr.get(e)??[];if(o[a])return o[a];let i=e.getAttribute("uv"),r=e.getAttribute("position"),s=Array.from({length:i.count},(T,R)=>[i.getX(R),i.getY(R)]);s.sort((T,R)=>Math.atan2(T[1]-.5,T[0]-.5)-Math.atan2(R[1]-.5,R[0]-.5));let n=r.getX(0)/(i.getX(0)-.5),l=r.getY(0)/(i.getY(0)-.5),c=atob(xr),d=atob(kr),f=atob(wr),p=T=>((c.charCodeAt(T+1)<<8)+c.charCodeAt(T)-8192)/32768,u=Array.from({length:c.length/4},(T,R)=>[t?1-p(4*R):p(4*R),1-p(4*R+2)]),g=[],b=new Map;for(let T=0;T<d.length;T+=3){let R=[d.charCodeAt(T),d.charCodeAt(T+1),d.charCodeAt(T+2)];t||R.reverse(),g.push(R);for(let P=0;P<3;P++)b.set(R[P]*256+R[(P+1)%3],T)}let y=[],x=[],w=[],S=[],k=[[],[],[],[]];for(let[T,R]of g.entries()){let P=u[R[0]],F=u[R[1]],C=u[R[2]],A=Ha(s,P,F);if(A.length>=3&&(A=Ha(A,F,C)),A.length>=3&&(A=Ha(A,C,P)),A.length<3)continue;let D=Ke(P,F,C),z=[3*T];for(let _=0;_<3;_++)z.push(b.get(R[(_+2)%3]*256+R[(_+1)%3])??3*T);for(let _=2;_<A.length;_++)for(let de of[A[0],A[_-1],A[_]]){y.push((de[0]-.5)*n,(de[1]-.5)*l,0),w.push(0,0,1),x.push(...de),S.push(Ke(F,C,de)/D,Ke(C,P,de)/D,Ke(P,F,de)/D);for(let Ee=0;Ee<4;Ee++){let xe=z[Ee];k[Ee].push(f.charCodeAt(xe),f.charCodeAt(xe+1),f.charCodeAt(xe+2))}}}let L=new Ve;return L.setAttribute("position",new Z(y,3)),L.setAttribute("normal",new Z(w,3)),L.setAttribute("uv",new Z(x,2)),L.setAttribute("aBary",new Z(S,3)),k.forEach((T,R)=>L.setAttribute("aFacet"+R,new Ao(T,3,!0))),o[a]=L,Tr.set(e,o),L}function Ga(e,t,a){let o=new j(e,t,a);return o.minFilter=o.magFilter=K,o.needsUpdate=!0,o}function Ql(e){if(e.length>66250*3)return;let i;try{i=atob(e)}catch{return}let r=new Uint8Array(66250*4),s=0;for(let n=0;n<i.length;){let l=i.charCodeAt(n++),c=1+(l&127),d=l>=128;if(n+(d?1:c)>i.length||s+c*4>r.length)return;for(let f=0;f<c;f++){let p=i.charCodeAt(d?n:n+f);r[s++]=Math.round((p>>5)*255/7),r[s++]=Math.round((p>>2&7)*255/7),r[s++]=(p&3)*85,r[s++]=255}n+=d?1:c}if(s===r.length)return Ga(r,265,250)}function $l(e){if(!(!e||e.length>36160*2))try{let i=Uint8Array.from(atob(e),c=>c.charCodeAt(0)),r=Oe(i,{out:new Uint8Array(36161)});if(r.length!==36160)return;let s=new Uint8Array(36160*4),n=1,l=0;for(let c=0;c<36160;c++){let d=r[c];n=(n+d)%65521,l=(l+n)%65521,s[4*c]=Math.round((d>>5)*255/7),s[4*c+1]=Math.round((d>>2&7)*255/7),s[4*c+2]=(d&3)*85,s[4*c+3]=255}return l*65536+n!==new DataView(i.buffer).getUint32(i.length-4)?void 0:Ga(s,160,226)}catch{return}}function Rr(e){if(!e)return;if(e.startsWith("S3:"))return $l(e.slice(3));if(e.startsWith("S2:"))return Ql(e.slice(3));let t;try{t=atob(e)}catch{return}let[a,o]=t.length===4480?[40,56]:[56,78];if(t.length!==2*a*o)return;let i=new Uint8Array(t.length*2);for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);i[r*2]=(s>>4)*17,i[r*2+1]=(s&15)*17}return Ga(i,a,o)}var Zl={standard:0,prism_holo:1,brass_etched:2,stellar_cosmos:3},jl={standard:0,digimon_common:0,rb_common:0,prism_holo:1,reverse_holo:1,ygo_sr:1,digimon_rare:1,rb_rare:1,brass_etched:2,full_art_cosmos:2,ygo_ur:2,digimon_sr:2,rb_epic:2,stellar_cosmos:3,sar_etched:3,ygo_qcsr:3,digimon_sec:3,rb_showcase:3},Xl={T1:0,T2:1,T3:2,T4:3};function Lr(e,t,a){let o=Zl[e]??jl[e],i=o!==void 0?o:a?Xl[a]:0;return t==="clow_parchment"?i+4:t==="yugioh_ocg"?i+8:t==="digimon_dcg"?i+12:t==="mtg_alpha"?i+16:t==="riftbound_hex"?i+20:i}var Cr={T1:{zh:"\u4E3B\u5F39 Rare",craft:"\u67D4\u5149\u5168\u606F"},T2:{zh:"\u5168\u606F Holo",craft:"\u68F1\u955C\u8679\u95EA"},T3:{zh:"\u7ECF\u5178\u590D\u523B / V",craft:"\u7CBE\u5DE5\u8680\u91D1"},T4:{zh:"\u521D\u4EE3\u81FB\u7A00 / VMAX",craft:"\u53CC\u5C42\u661F\u6CB3\u95EA\u7C89"}};var Se={aspectRatio:.716,cornerRadiusRatio:.053,thickness:.018,orientation:"portrait",backMode:"shared"};function Yl(e){return Math.round(e*1e4)/1e4}function Ze(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function Er(e){return e.tier==="archive"?"ARCHIVE":e.tier==="black"?"BLACK LABEL":e.tier==="gold"?e.totalGrade>=10?"PRISTINE":"GEM MINT":e.totalGrade>=9?"MINT":e.totalGrade>=8.5?"NM-MT+":e.totalGrade>=8?"NM-MT":"NM+"}var Jl={offsetX:0,offsetY:0,cornerWear:0,edgeWear:0,surfaceWear:0,seed:.5};function Ua(e,t){let a=Math.max(0,Math.min(1,(10-e)/2.5));return Yl(Math.pow(a,1.15)*t)}function Va(e,t=!1){return!e||t?Jl:{offsetX:e.centering>=10?0:e.centeringX,offsetY:e.centering>=10?0:e.centeringY,cornerWear:Ua(e.corners,.56),edgeWear:Ua(e.edges,.48),surfaceWear:Ua(e.surface,.62),seed:e.seed}}function Mr(e,t){let i=document.createElement("canvas");i.width=512*2,i.height=112*2;let r=i.getContext("2d");r.scale(2,2);let s=t.tier==="black",n=t.tier==="gold",l=r.createLinearGradient(0,0,512,112);t.tier==="archive"?(l.addColorStop(0,"#112d2c"),l.addColorStop(.54,"#224842"),l.addColorStop(1,"#0c2324")):s?(l.addColorStop(0,"#141316"),l.addColorStop(.5,"#262328"),l.addColorStop(1,"#100F12")):n?(l.addColorStop(0,"#3C2D14"),l.addColorStop(.5,"#6B5022"),l.addColorStop(1,"#332510")):(l.addColorStop(0,"#262C36"),l.addColorStop(.5,"#3E4756"),l.addColorStop(1,"#222730")),r.fillStyle=l,r.fillRect(0,0,512,112);let c=t.tier==="archive"?"#d6b57d":s?"#F4D47C":n?"#FCE19A":"#D2DCE8";if(r.strokeStyle=c,r.lineWidth=3,r.strokeRect(6,6,500,100),t.tier==="archive"){let f=r.createLinearGradient(12,0,477,0);["#b89254","#ffe4a9","#ceb27a","#ffe2a2"].forEach((g,b)=>f.addColorStop(b/3,g)),r.fillStyle=f,r.strokeStyle=f,r.lineWidth=1,r.strokeRect(11,11,490,90),r.font="bold 23px Georgia, serif",r.fillText(e.name,24,39,360),r.font="600 17px serif",r.fillStyle="#f6edd5",r.fillText(t.label+"  \xB7  "+e.serial,24,65,360),r.font="500 15px monospace";let p=t.source==="crafted"?"\u5408\u6210":t.packNumber?(t.source==="hot_pack"?"\u70ED\u5305 ":"")+"#"+t.packNumber:"\u5178\u85CF",u=t.pulledAt?new Date(t.pulledAt).toLocaleDateString("zh-CN"):"";if(r.fillText([t.serial,u,p].filter(Boolean).join("  /  "),24,89,360),r.beginPath(),r.moveTo(397,18),r.lineTo(397,94),r.stroke(),!t.marked){r.save(),r.translate(448,56),r.rotate(Math.PI/4);for(let g of[24,21,15])r.strokeRect(-g,-g,g*2,g*2);r.beginPath(),r.moveTo(-15,-15),r.lineTo(15,15),r.lineTo(-15,15),r.closePath(),r.stroke(),r.restore()}}else{r.fillStyle=c,r.font="700 17px Georgia, serif",r.textAlign="left",r.fillText(e.name.slice(0,22),20,36,t.marked?282:364),r.fillStyle="rgba(248, 240, 224, 0.85)",r.font='500 13px "SF Mono", Menlo, monospace',r.fillText(`${t.serial} \xB7 ${e.releaseYear} \xB7 ${e.serial}`,20,62,t.marked?282:364);let f=t.subgrades;r.fillStyle="rgba(235, 226, 206, 0.78)",r.font='500 12px "SF Mono", Menlo, monospace',r.fillText(`C:${Ze(f.centering)}  CN:${Ze(f.corners)}  E:${Ze(f.edges)}  S:${Ze(f.surface)}`,20,88,t.marked?282:364),r.fillStyle=s?"rgba(244, 212, 124, 0.14)":"rgba(255, 255, 255, 0.08)",r.fillRect(396,16,98,80),r.strokeStyle=c,r.lineWidth=1.5,r.strokeRect(396,16,98,80),r.textAlign="center",r.fillStyle=c,r.font="700 34px Georgia, serif",r.fillText(Ze(t.totalGrade),445,58),r.font='700 11px "SF Mono", Menlo, monospace',r.fillText(Er(t),445,82)}if(t.marked){r.save();let f=t.tier!=="archive";r.translate(f?344:448,56),f&&r.scale(.81,.81),r.rotate(-.042),r.fillStyle="#a62e21",r.fillRect(-36,-36,72,72),r.lineWidth=2,r.strokeStyle=r.fillStyle="#ffe9b3",r.strokeRect(-33,-33,66,66),r.strokeRect(-29,-29,58,58),r.textAlign="center",r.font="bold 32px serif",r.fillText("\u5168",0,-2,46),r.fillText("\u5370",0,24,46),r.restore()}let d=new Te(i);return d.colorSpace=Ue,d.anisotropy=4,d.needsUpdate=!0,d}var en=2.26,tn=3.16,pt=.01;function Ht(e=Se){let t=G.clamp(e.aspectRatio||.716,.35,1.5),a=Math.min(tn,en/t),o=a*t,i=Math.min(o,a)*G.clamp(e.cornerRadiusRatio,.015,.12),r=G.clamp(e.thickness||.018,.014,.048);return{width:o,height:a,depth:r,cornerRadius:i}}function Ar(e,t,a){let o=e*.5,i=t*.5,r=new Mt;return r.moveTo(-o+a,-i),r.lineTo(o-a,-i),r.quadraticCurveTo(o,-i,o,-i+a),r.lineTo(o,i-a),r.quadraticCurveTo(o,i,o-a,i),r.lineTo(-o+a,i),r.quadraticCurveTo(-o,i,-o,i-a),r.lineTo(-o,-i+a),r.quadraticCurveTo(-o,-i,-o+a,-i),r}var Pr=new Map;function Fr(e,t){let a=Ar(e.width,e.height,e.cornerRadius),o=new Ho(a,10),i=o.attributes.position,r=o.attributes.uv,s=1-pt*2;for(let n=0;n<i.count;n++){let l=i.getX(n)/e.width+.5,c=i.getY(n)/e.height+.5,d=pt+l*s,f=pt+c*s;r.setXY(n,d,f)}return r.needsUpdate=!0,t&&o.rotateY(Math.PI),o}function an(e){let t=Ar(e.width-.004,e.height-.004,e.cornerRadius),a=new Pt(t,{depth:e.depth,bevelEnabled:!0,bevelThickness:.004,bevelSize:.0045,bevelSegments:2,curveSegments:10});return a.translate(0,0,-e.depth*.5),a}function _r(e=Se){let t=`${e.aspectRatio.toFixed(3)}_${e.cornerRadiusRatio.toFixed(3)}_${e.thickness.toFixed(3)}`,a=Pr.get(t);if(a)return a;let o=Ht(e),i={dims:o,frontGeo:Fr(o,!1),backGeo:Fr(o,!0),rimGeo:an(o)};return Pr.set(t,i),i}var wf=["regular","plain","soloA","soloB","duplex","reverse","poke","master","T1","T2","T3","T4","foil","etched",...Object.keys(Ma)],Tf={...Ma,plain:"\u7D20\u5370",soloA:"\u5E95\u5370",soloB:"\u538B\u5370",duplex:"\u5408\u5370",foil:"\u4F20\u7EDF\u95EA",etched:"\u8680\u523B\u95EA",regular:"\u539F\u5370",reverse:"\u9006\u95EA",poke:"\u7CBE\u7075\u7403",master:"\u5927\u5E08\u7403",T1:"\u7D20\u5370",T2:"\u95EA\u5370",T3:"\u8680\u523B",T4:"\u661F\u7B94"};function qr(e,t=!0){let a=new Te(e);return a.anisotropy=8,a.minFilter=ge,a.magFilter=K,t&&(a.colorSpace=Ue),a.needsUpdate=!0,a}function zr(e){let o=document.createElement("canvas");o.width=512,o.height=714;let i=o.getContext("2d"),r=i.createLinearGradient(0,0,512,714);r.addColorStop(0,"#142038"),r.addColorStop(.5,"#223862"),r.addColorStop(1,"#10192D"),i.fillStyle=r,i.fillRect(0,0,512,714),i.strokeStyle="#E8C36A",i.lineWidth=5,i.strokeRect(18,18,476,678),i.textAlign="center",i.fillStyle="#FFF5DC",i.font='700 30px Georgia, "Songti SC", serif',i.fillText(e.name,512*.5,360);let s=Cr[e.rarity];i.fillStyle="#E8C36A",i.font='500 14px "SF Mono", Menlo, monospace',i.fillText(`${e.serial} \xB7 ${e.artist} \xB7 ${s.craft}`,512*.5,420);let n=document.createElement("canvas");n.width=64,n.height=64;let l=n.getContext("2d");return l.fillStyle="#FFFFFF",l.fillRect(0,0,64,64),{artMap:qr(o,!0),maskMap:qr(n,!1)}}var on={};function Br(e){switch(e){case"T4":return 4;case"T3":return 3;case"T2":return 2;default:return 1}}function rn(e){let t=e.split("\xB7").map(r=>r.trim()),a=t.findIndex(r=>r==="riftbound"),o=a>=0&&t[a+1]?t[a+1]:e,i=o.split("/")[0]?.trim()??o;return/怒焰|\bfury\b|rb_fury/.test(i)?"rb_fury":/谧林|\bcalm\b|rb_calm/.test(i)?"rb_calm":/智识|\bmind\b|rb_mind/.test(i)?"rb_mind":/秩序|\border\b|rb_order/.test(i)?"rb_order":/混沌|\bchaos\b|rb_chaos/.test(i)?"rb_chaos":/体魄|\bbody\b|rb_body/.test(i)?"rb_body":(/无域|\bcolorless\b|\bhextech\b|海克斯|rb_hex/.test(i),"rb_hex")}var sn={w:"\u767D",u:"\u84DD",b:"\u9ED1",r:"\u7EA2",g:"\u7EFF"},Dr=/dual land|双色法力|双色老地|多色|multicolor|guild/;function Gt(e){let t=e.toLowerCase(),a=t.search(/\bmtg\s*·/);return a>=0?t.slice(a):t}function ln(e,t){let a=/\{([wubrgp2/]+)\}/g,o;for(;(o=a.exec(e))!==null;){let i=o[1].split("/");if(i.every(r=>/^[wubrgp2]$/.test(r)))for(let r of i){let s=sn[r];s&&t.add(s)}}}function Ir(e){let t=Gt(e).split("//")[0]??"",a=new Set;return ln(t,a),a.size}function Ut(e){let t=e.toLowerCase();if(!/\bmtg\s*·|无色|\{c\}/.test(t))return null;let a=Gt(e);return/鹏洛客|planeswalker|无色神器|神器|artifact/.test(a)||Dr.test(a)||/[白蓝黑红绿]法力/.test(a)||Ir(a)>0?null:/无色地|(?:^|·\s*)地(?:\s*·|$)/.test(a)?"land":/无色|\{c\}/.test(a)||/\bmtg\s*·/.test(t)?"void":null}function nn(e){if(e=Gt(e),/鹏洛客|planeswalker/.test(e))return"mtg_planeswalker";if(Dr.test(e)||Ir(e)>=2)return"mtg_mana";let t=Gt(e).split("//")[0]??e;return/白法力|\{w\}/.test(t)?"mtg_white_sanctuary":/蓝法力|\{u\}/.test(t)?"mtg_blue_arcane":/黑法力|\{b\}/.test(t)?"mtg_black_swamp":/红法力|\{r\}/.test(t)?"mtg_red_mountain":/绿法力|\{g\}/.test(t)?"mtg_green_forest":/无色神器|神器|artifact/.test(e)?"mtg_artifact":"mtg_mana"}function cn(e){return/驯兽师|\btamer\b/.test(e)?"digimon_tamer":/选项卡|\boption\b/.test(e)?"digimon_option":/圣白|合体进化|皇家骑士|jogress|omnimon|奥米加兽|双色进化|\bwhite\b/.test(e)?"digimon_fusion":"digivolve"}function fn(e){let t=e.search(/(?:^|·\s*)[暗光地水风炎火神]\s*·/);return t>=0&&(e=e.slice(t)),/陷阱|ygo_trap/.test(e)?"ygo_trap":/魔法(?!师)|ygo_spell/.test(e)?"ygo_spell":/(?:^|·\s*)同调(?!士|解除)|\bsynchro\b|ygo_synchro/.test(e)?"ygo_synchro":/超量|\bxyz\b|ygo_xyz/.test(e)?"ygo_xyz":/灵摆|pendulum|ygo_pendulum/.test(e)?"ygo_pendulum":/连接怪兽|·\s*连接\s*·|^连接\s*·|\blink monster\b|\blink-\d|ygo_link/.test(e)?"ygo_link":/仪式|ritual|ygo_ritual/.test(e)?"ygo_ritual":/融合|fusion|ygo_fusion/.test(e)?"ygo_fusion":/幻神兽|(?:^|·\s*)神\s*·/.test(e)?"divine":/(?:^|·\s*)暗\s*·/.test(e)?"abyss":/(?:^|·\s*)光\s*·/.test(e)?"vortex":/(?:^|·\s*)(?:炎|火)\s*·/.test(e)?"ygo_dark_dragon":/(?:^|·\s*)水\s*·/.test(e)?"ygo_water":/(?:^|·\s*)风\s*·/.test(e)?"ygo_wind":/(?:^|·\s*)地\s*·/.test(e)?"ygo_warrior":/divine|sovereign|arceus/.test(e)?"divine":/暗黑龙|暗恶魔|艾克佐迪亚|被封印|封印部件|秘印封印|exodia|forbidden one|dark magician|abyss|necromancy/.test(e)?"abyss":/青眼白龙|blue-eyes|vortex/.test(e)?"vortex":/炎族|ygo_dark_dragon/.test(e)?"ygo_dark_dragon":/水族|鱼族|海龙族|ygo_water/.test(e)?"ygo_water":/鸟兽族|ygo_wind/.test(e)?"ygo_wind":/雷族/.test(e)?"lightning":/机械族|ygo_machine/.test(e)?"ygo_machine":/战士族|岩石族|兽族|兽战士|恐龙族|昆虫族|ygo_warrior/.test(e)?"ygo_warrior":"abyss"}var dn={\u7425\u73C0:"light",\u7D2B\u6676:"psychic",\u7FE1\u7FE0:"grass",\u7EA2\u5B9D\u77F3:"fire",\u84DD\u5B9D\u77F3:"water",\u94A2\u94C1:"steel",\u9B4F:"water",\u8700:"grass",\u5434:"fire",\u7FA4:"darkness",\u795E:"lightning",\u91CE:"earth"};function pn(e){let t=/(?:^|·\s*)(洛卡纳|三国杀)\s*·\s*([^·]+)/.exec(e);if(!t)return[];let a=t[2].trim();return(t[1]==="\u6D1B\u5361\u7EB3"?a.split("/"):[...a]).flatMap(i=>dn[i.trim()]??[])}var Hr=/\b(?:clow|sakura)\b|库洛|小樱/;function _e(e="",t){if(t){let s=on[t];return s||t}let a=e.toLowerCase(),o=pn(a)[0];if(o)return o;if(a.includes("riftbound \xB7")||/\bhextech\b|海克斯|rb_(?:fury|calm|mind|order|chaos|body|hex)/.test(a))return rn(a);let i=Hr.test(a),r=a.trim();if(i&&a.includes("\u89D2\u8272\u4E66\u7B7E")||i&&/映心之镜|守护结界|双生镜像|辨真之秤|无限回廊|回环空间|穿壁灵巧|秘锁封缄/.test(a))return"sakura";if(r==="sakura_hope"||i&&(a.includes("\u5E0C\u671B\u724C")||a.includes("the hope")))return"sakura_hope";if(i&&(a.includes("nameless")||a.includes("\u5C0F\u6A31\u81EA\u521B \xB7 \u7231\u724C"))||a.includes("\u65E0\u540D\u4E4B\u5FC3")||a.includes("\u7231\u4E0E\u5E0C\u671B\u4E4B\u5FC3")||r==="nameless")return"nameless";if(i&&(a.includes("void")||a.includes("nothing"))||a.includes("\u8D1F\u9B54\u529B")||r==="void")return"void";if(a.includes("mtg \xB7")||/power nine|dual land|alpha legend|planeswalker|鹏洛客|白法力|蓝法力|黑法力|红法力|绿法力|双色法力|无色神器/.test(a))return nn(a);if(!/训练家|支援者|道具卡|竞技场|\b(?:trainer|supporter|stadium)\b/.test(a)&&/数码进化|究极进化|驯兽师|选项卡|digivolve|jogress|lv\.\d|(?:^|·\s*)(?:赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白)(?:\s*[·/／]|$)/.test(a))return cn(a);if(!i&&/幻神兽|^神\s*·|融合|仪式|魔法|陷阱|同调|超量|灵摆|连接怪兽|·\s*连接\s*·|^连接\s*·|电子界族|念动力族|植物族|爬虫类族|幻龙族|幻想魔族|幼龙|qcsr|scr\/ur|魔法师族|恶魔族|龙族|战士族|机械族|不死族|兽族|兽战士|岩石族|炎族|水族|鱼族|海龙族|鸟兽族|天使族|昆虫族|恐龙族|雷族|封印部件|秘印封印|艾克佐迪亚|青眼白龙|黑魔术师|真红眼黑龙|恶魔召唤|人造人|破坏剑士|精灵剑士|暗黑骑士|ygo_|divine|abyss|vortex/.test(a))return fn(a);if(!i){if(/训练家|支援者|道具卡|竞技场|\btrainer\b(?!\s+gallery\b)|\bsupporter\b|\bitem card\b|\bstadium\b/.test(a))return"pokemon_trainer";if(/(?:^|·\s*)dragon\s*·|^dragon\b|龙属性|龙系/.test(a))return"pokemon_dragon";if(/(?:^|·\s*)lightning\s*·/.test(a))return"lightning";if(/(?:^|·\s*)(?:metal|钢)\s*·/.test(a))return"pokemon_metal";if(/(?:^|·\s*)colorless\s*·/.test(a))return"prism";if(/(?:^|·\s*)fire\s*·/.test(a))return"fire";if(/(?:^|·\s*)water\s*·/.test(a))return"water";if(/(?:^|·\s*)grass\s*·/.test(a))return"grass";if(/(?:^|·\s*)fighting\s*·/.test(a))return"fighting";if(/(?:^|·\s*)(?:psychic|fairy)\s*·/.test(a))return"psychic";if(/(?:^|·\s*)darkness\s*·/.test(a))return"darkness"}return/地花|庆典魔力|the flower|blossom/.test(a)?"grass":/冻|雪|霜|寒|\bfreeze\b|\bsnow\b|\bice\b|\bfrost\b|\bglacier\b/.test(a)?"ice":/^风\s*·|风属|四大元素 · 风|暴风|疾风|轻风|羽翼|\bwind\b|\bstorm\b|\bfly\b|\bfloat\b|\bdash\b|\bgale\b/.test(a)?"wind":/fighting|格斗|武道斗魂|无双神力|fight|power/.test(a)?"fighting":/破魔之刃|流光箭雨|锁定狙击|\bsword\b|\barrow\b|\bshot\b/.test(a)?"pokemon_metal":/\bsteel\b/.test(a)?"steel":/metal/.test(a)?"pokemon_metal":/^地\s*·|地属|四大元素 · 地|流沙|守护结界|无限回廊|秘锁|映心之镜|回环空间|辨真之秤|earth|sand|shield|maze/.test(a)?"earth":/lightning|thunder|雷|电/.test(a)?"lightning":/^光\s*·|光属|太阳主牌|· 光|light|glow|return|create|sweet|little|big/.test(a)?"light":a.includes("grass")||a.includes("\u8349")||a.includes("\u6811")||a.includes("\u85E4")?"grass":a.includes("fire")||a.includes("\u706B")?"fire":/^水\s*·/.test(a)||a.includes("water")||a.includes("\u6C34\u5C5E")||a.includes("\xB7 \u6C34")?"water":a.includes("psychic")||a.includes("fairy")?"psychic":i&&(a.includes("darkness")||a.includes("\u6697\u5C5E")||a.includes("\u6708\u4E4B\u4E3B\u724C")||a.includes("\xB7 \u6697"))?"sakura_dark":/^暗\s*·/.test(a)||a.includes("darkness")||a.includes("\u6697\u5C5E")||a.includes("\u6708\u4E4B\u4E3B\u724C")||a.includes("\xB7 \u6697")?"darkness":i?"sakura":"prism"}function Gr(e=""){let t=e.toLowerCase();return Hr.test(t)||t.includes("\u5854\u7F57")?"slim_tarot":"standard_tcg"}var Ur=[{key:"fury",element:"rb_fury",variant:0,slot:0,re:/怒焰|\bfury\b|rb_fury/i,primary:"#FF5A36",companion:"#FFB357",alloy:"#D46E42",deepBg:"#120301",edges:["#2E1410","#6E2618","#FF5A36","#FFB357"]},{key:"calm",element:"rb_calm",variant:1,slot:2,re:/谧林|\bcalm\b|rb_calm/i,primary:"#2FD695",companion:"#A7F3D0",alloy:"#9BD9C4",deepBg:"#020D09",edges:["#112A22","#1F634C","#2FD695","#A7F3D0"]},{key:"mind",element:"rb_mind",variant:2,slot:3,re:/智识|\bmind\b|rb_mind/i,primary:"#38BDF8",companion:"#D8EEFF",alloy:"#B8D7EE",deepBg:"#030C16",edges:["#112433","#1D557A","#38BDF8","#C8E8FF"]},{key:"order",element:"rb_order",variant:3,slot:1,re:/秩序|\border\b|rb_order/i,primary:"#F4C95D",companion:"#FFF4CE",alloy:"#EED89E",deepBg:"#0E0A03",edges:["#2B2412","#705A22","#F4C95D","#FFF0B8"]},{key:"chaos",element:"rb_chaos",variant:4,slot:4,re:/混沌|\bchaos\b|rb_chaos/i,primary:"#BD72FF",companion:"#F0ABFC",alloy:"#C1B0DE",deepBg:"#07010E",edges:["#221130","#5B258A","#BD72FF","#F0ABFC"]},{key:"body",element:"rb_body",variant:5,slot:5,re:/体魄|\bbody\b|rb_body/i,primary:"#EB8A2F",companion:"#F6C97E",alloy:"#C48347",deepBg:"#0E0702",edges:["#2A1A0D","#6B3E17","#EB8A2F","#F4BE6A"]}],ut={key:"hex",element:"rb_hex",variant:6,slot:-1,re:/无域|\bcolorless\b|\bhextech\b|海克斯|rb_hex/i,primary:"#9EB7B5",companion:"#E6D09E",alloy:"#C9BFA2",deepBg:"#080D10",edges:["#1D282A","#475E61","#9EB7B5","#E8D29C"]},un=new Map([...Ur,ut].map(e=>[e.element,e]));function hn(e){let t=(e??"").toLowerCase(),a=t.split("\xB7").map(i=>i.trim()),o=a.findIndex(i=>i==="riftbound");return o>=0&&a[o+1]?a[o+1]:t}function je(e){let a=hn(e).split("/").map(r=>r.trim()).filter(Boolean),o=[],i=new Set;for(let r of a){let s=Ur.find(n=>n.re.test(r));s&&!i.has(s.key)&&(i.add(s.key),o.push(s))}return o}function Vr(e="",t){let a=je(e),o=(t?un.get(t):void 0)??ut,i=a[0]??o,r=a[1]??null,s=r!==null,n=[0,0,0,0,0,0];return a.length===0&&i.slot<0?n.fill(1):(i.slot>=0&&(n[i.slot]=1),r&&r.slot>=0&&(n[r.slot]=1)),{primary:i,secondary:r,isDual:s,colA:i.primary,colB:r?r.primary:i.companion,deepBg:i.deepBg,alloy:i.alloy,slots:n}}function Nr(e,t){let a=je(e)[0]??ut,o=t==="T4"?3:t==="T3"?2:t==="T2"?1:0;return a.edges[o]}var mn=.015;function Na(e,t,a=new O){let o=Math.max(-.011,Math.min(.011,e*.32)),i=Math.max(-.011,Math.min(.011,t*.32)),r=.5-mn-Math.max(Math.abs(o),Math.abs(i));return a.set(o,i,r/(.5-pt))}var Or=`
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
`,Oa=`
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
`;var Wr=`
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
`,Wa=`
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
`;var Qr=`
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
`,$r=`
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
`;var Kr=`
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
`;var Zr=`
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
`;var jr=`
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
      ${Zr}
    }
  }
`;var Xr=`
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
`,Yr=`
  vec2 p=vec2(artUv.x,1.-artUv.y);
  float dualMix=smoothstep(.13,.86,p.x*.79+p.y*.31-.03);
  vec3 cyberTint=mix(uFoilTint,uSecondaryTint,dualMix);
  float endY=uPaper.w>2.5?.72:uPaper.w>.5?.53:.58;
  float artField=1.-smoothstep(endY,endY+.073,p.y);
  float digiZone=artField*inkProtect;
  if(nativeDigital){
    ${$r}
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
`;var Jr=`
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
`;var e1=`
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
`;var gn=`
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
`,t1=`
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
  ${gn}
`;var a1=`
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
`;var o1=`
  #ifdef FACET_DIE
    varying vec3 vBary;
    varying vec3 vFacet;
    varying vec3 vNear0;
    varying vec3 vNear1;
    varying vec3 vNear2;
  #endif
`,vn=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  ${o1}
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
`;function Re(e,t=!1,a=!1){return`
  precision highp float;

  uniform sampler2D uArtMap;
  uniform sampler2D uBookPlate;
  ${o1}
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

  ${Jr}
  ${Xr}
  ${Qr}
  ${t?Wr:a?Or:""}
  #ifdef ENGLISH_PRINT
  ${jo}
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
      ${Yr}
      flashMask = digiZone;
      flashTint = cyberTint;
    }
    #elif defined(MANA_PRINT)
    {
      ${e1}
      flashFrame = mtgBevel;
      flashMask = mtgMask;
      flashTint = antiqueGold;
    }
    #elif !defined(RIFT_PRINT) && !defined(DUEL_PRINT)
    {
      ${jr}
      flashFrame = clowFrame;
      flashMask = parchmentGuard;
      flashTint = roseGold;
    }
    #elif defined(DUEL_PRINT)
    {
      ${a1}
      flashMask = brightFaceProtect * (1.0 - 0.64 * max(ygoTitleStrip, ygoTextBox));
      flashTint = ocgGold;
    }
    #else
    {
      ${t1}
      flashFrame = rbBevel;
      flashMask = rbMask;
      flashTint = domainTint;
    }
    #endif
    #if !defined(RIFT_PRINT) && !defined(KANTO_PRINT) && !defined(HERITAGE_PRINT) && !defined(INK_PRINT) && !defined(GENERAL_PRINT) && !defined(DUEL_PRINT)
    if(!nativeDigital&&uModern<4.&&uSurface.x<.5){
      ${Kr}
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
`}var bn=Re(Wa,!0),yn;function xn(e){return e?yn??(yn=Re(`float pkZone; vec3 pkTint;
    if(uCompare==5){
      ${We}
      flashMask=pkZone; flashTint=pkTint;
    }else{
      ${Wa}
      flashMask=pkZone; flashTint=pkTint;
    }
    pkZone=flashMask; pkTint=flashTint;`,!0)):bn}var kn=Re(Oa,!1,!0),wn;function Tn(e){return e?wn??(wn=Re(`float pkZone; vec3 pkTint;
    if(uCompare==5){
      ${We}
      flashMask=pkZone;flashTint=pkTint;
    }else{
      ${Oa}
      flashMask=pkZone;flashTint=pkTint;
    }
    pkZone=flashMask;pkTint=flashTint;`,!1,!0)):kn}var Sn=Re(We),Rn=Re(er),Ln=Re(ar),Cn=Re(or);function Vt(e,t,a,o,i=2.18/3.04,r=!1,s=!1){let n=Va(o,!1),l=a?.foilTint??new le("#F7EBBE"),c=a?.ink,d=a?.general,f=a?.digital,p=f?.surface?.kind,u=f&&f.weights[0]>0&&(!p||p===16||r&&p!==14),g=a?.epoch,b=g?.frame,y=a?.heritage?.frame,x=a?.print,w=a?.duel,S=a?.mana,k=a?.rift,L=x?.process??[0,6,3,10][d?d.previous-1:t]??0;return new q({defines:w||t>=8&&t<=11?{DUEL_PRINT:1}:d?s?{GENERAL_PRINT:1,ENGLISH_PRINT:1}:{GENERAL_PRINT:1}:c?s?{INK_PRINT:1,ENGLISH_PRINT:1}:{INK_PRINT:1}:g?{ENGLISH_PRINT:1,EPOCH_PRINT:1}:a?.heritage?{ENGLISH_PRINT:1,HERITAGE_PRINT:1}:a?.number151?{ENGLISH_PRINT:1,KANTO_PRINT:1}:t>=20&&t<=23?{RIFT_PRINT:1}:t>=16&&t<=19?{MANA_PRINT:1}:t<=3?{ENGLISH_PRINT:1}:t>=12&&t<=15?u?{DIGITAL_PRINT:1,FACET_DIE:1}:{DIGITAL_PRINT:1}:{},vertexShader:vn,fragmentShader:d?Tn(s):c?xn(s):g?Rn:a?.heritage?Ln:a?.number151?Cn:Sn,uniforms:{...k?{uNib:{value:new B(0,0,1,1)}}:{},uModern:{value:a?.modern?.kind??0},uModernWindow:{value:new B(...a?.modern?.bounds??[0,0,0,0])},...d?{uSilkWindow:{value:Na(n.offsetX,n.offsetY)},uSilk:{value:new B(d.kind,d.level,d.angle,Number(d.wide))},uReserve:{value:new B(d.x,d.y,d.alloy,d.glaze)}}:{},...c?{uInk:{value:new B(c.kind,c.gain,c.ink,Number(c.dual))},uPage:{value:new B(Number(c.wide),Number(c.opened),Number(c.epic),Number(c.song))},uLeaf:{value:new ae(c.angle,c.foil)},uKeepA:{value:new O().fromArray(c.face)},uKeepB:{value:new O().fromArray(c.face,3)}}:{},uCompare:{value:a?.print||a?.digital||c||d||w||k||S?4:-1},uAccent:{value:a?.surface?.accent??a?.digital?.accent??0},uDigi:{value:new O(a?.digital?.surface?.kind??0,a?.digital?.power??0,a?.digital?.signature??0)},uSurface:{value:new ae(a?.surface?.family??0,a?.surface?.badge??0)},...g?{uSeries:{value:g.series},uSerial:{value:g.number},uOriginalStock:{value:Number(lt(g,L))},uHeritage:{value:new B().fromArray(g.entry?.slice(0,4)??[150,125,.27,0])},uWindowSlope:{value:new B(b?.[5]??0,b?.[6]??0,b?.[7]??0,b?.[8]??0)},uCorner:{value:b?.[4]??0}}:{},...a?.heritage?{uSeries:{value:a.heritage.series},uWindowSlope:{value:y?new B().fromArray(y,4):new B(0,0,0,0)},uCorner:{value:y?.[8]??0},uHeritage:{value:new B().fromArray(a.heritage.entry?.slice(0,4)??[0,0,0,0])}}:{},...a?.number151?{uProof151:{value:-1},uNumber151:{value:a.number151}}:{},uArtMap:{value:e},uFoilMode:{value:t},uCraftVariant:{value:a?.craftVariant??0},uFrameKind:{value:a?.frameKind??0},uFinishStyle:{value:a?.finishStyle??0},uFoilTint:{value:l},uSecondaryTint:{value:a?.secondaryTint??l.clone()},uCardSeed:{value:a?.cardSeed??.5},uCardAspect:{value:i},uTilt:{value:new ae(0,0)},...S?{uConfettiFront:{value:1}}:{},uBookPlate:{value:null},uPress:{value:k?new B(k.process,k.kind,Number(k.dual),k.edition):S?new B(S.process,S.frame,Number(S.open),Number(S.back)):t>=16&&t<=19?new B(0,1,0,0):w?new B(w.process,Number(w.lightTitle),Number(w.pendulum),Number(w.link)):a?.digital?new B(...a.digital.weights):new B(x?.era??4,L,x?.layout??0,x?.detail??0)},uWindow:{value:b?new B(b[0],b[1],b[2],b[3]):y?new B().fromArray(y):a?.digital?new B(...a.digital.die):new B(...S?.window??w?.window??x?.window??[.085,.1,.915,.49])},uPaper:{value:new B(x?.type??0,0,0,a?.digital?.role??0)},uBurstGlow:{value:0},uCenterOffset:{value:new ae(n.offsetX,n.offsetY)},uWearParams:{value:new B(n.cornerWear,n.edgeWear,n.surfaceWear,n.seed)}}})}function Qa(e,t,a=!1){let o=Va(t,a);e.uniforms.uSilkWindow&&Na(o.offsetX,o.offsetY,e.uniforms.uSilkWindow.value),e.uniforms.uCenterOffset.value.set(o.offsetX,o.offsetY),e.uniforms.uWearParams.value.set(o.cornerWear,o.edgeWear,o.surfaceWear,o.seed)}function r1(e){return new st({map:e,roughness:.3,metalness:.2})}function i1(e){return new st({color:new le(e),roughness:.14,metalness:.96})}function En(e){let t=2166136261;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0)%1e3/1e3}function Nt(e){return e.split("\xB7").map(t=>t.trim()).filter(Boolean)}function Mn(e){return/\bfire\b|炎|火/i.test(e)?"#FFB27A":/\bwater\b|\bice\b|水|冰/i.test(e)?"#7AD4FF":/\bgrass\b|草/i.test(e)?"#8AE8A8":/\blightning\b|\belectric\b|雷|电/i.test(e)?"#FFE57A":/\bpsychic\b|超能/i.test(e)?"#DFA0FF":/\bdarkness\b|\bdark\b|恶/i.test(e)?"#B496E8":/\bmetal\b|\bsteel\b|钢/i.test(e)?"#D2E0EE":/\bfighting\b|斗/i.test(e)?"#F4AF76":/\bdragon\b|龙/i.test(e)?"#F5D684":/\bfairy\b|妖精/i.test(e)?"#F7A8D8":/支援者|\bsupporter\b/i.test(e)?"#FFE2D4":null}function Pn(e,t){let a=Nt(t),o=[];for(let p of a){let u=Mn(p);u&&!o.includes(u)&&o.push(u)}let i=/ace\s*spec|王牌规格/i.test(t),r=i?"#FF4DA6":o[0]??"#F7EBBE",s=i?"#FFB3DA":o[1]??r,n=0;/\bsv\d|pokemon-sv|terastal|prismatic|太晶/i.test(e)||/terastal|prismatic|太晶/i.test(t)?n=3:/classic collection|经典复刻|臻稀复刻/i.test(t)?n=0:/\bsm\d|swsh|\balt\s*art\b/i.test(e)||/\b(?:vmax|vstar|sar|sir|ir)\b|\balt\s*art\b|rare ultra|ultra rare|rare rainbow|rare secret|gold hyper/i.test(t)?n=2:(/\b(?:ex|bw|xy)\d|radiant/i.test(e)||/\b(?:ex|gx|v)\b|double rare|radiant/i.test(t))&&(n=1);let l=/\b(?:ir|sir|hr)\b|illustration rare|special illustration|gold hyper|ultra rare|rare ultra|rare rainbow|rare secret|rare holo vmax|rare holo vstar|double rare|rare holo v\b/i.test(t),c=/base\d|neo\d|cel25|classic collection|经典复刻|臻稀复刻/i.test(`${e} ${t}`),d=l?2:c?0:1,f=0;return/rare rainbow|彩虹/i.test(t)?f=1:/gold hyper|\bhr\b|rare secret|金卡/i.test(t)?f=2:(i||/\b(?:ir|sir)\b|illustration rare|special illustration/i.test(t))&&(f=3),{variant:n,frameKind:d,finishStyle:f,tint:r,secondary:s}}function Fn(e,t,a,o){if(sr(e))return t==="sakura-cards"||!t&&/^sakura card/i.test(o)?{variant:1,frameKind:0,finishStyle:8,tint:"#F9C9D6",secondary:"#FFE0A3"}:{variant:0,frameKind:0,finishStyle:8,tint:"#E9B64D",secondary:"#FFE0A4"};if(e==="sakura-hope")return{variant:1,frameKind:0,finishStyle:7,tint:"#FFCECF",secondary:"#FFEAA2"};if(e==="sakura-nameless"||/无名之心|\bnameless\b/i.test(`${a} ${o}`))return{variant:1,frameKind:0,finishStyle:1,tint:"#FFBDC8",secondary:"#FFE7AE"};if(e==="clow-nothing")return{variant:0,frameKind:0,finishStyle:2,tint:"#FFD982",secondary:"#B6C8FF"};let i=e.split("-")[1],r=i==="time"?3:i==="mirror"?4:i==="libra"?5:i==="shield"?6:0;return t==="sakura-cards"||!t&&/^sakura card|小樱牌/i.test(o)?{variant:1,frameKind:0,finishStyle:r,tint:"#FFBDC8",secondary:"#FFE3B0"}:{variant:0,frameKind:0,finishStyle:r,tint:"#FFD982",secondary:"#FFF0C2"}}function An(e,t){let a=Nt(t),o=a[a.length-1]??"",i=0;return/^hr$/i.test(o)?i=1:/^(?:scr|ser|scr\/ur)$/i.test(o)&&(i=2),/魔法(?!师)|\bspell\b(?!caster)/i.test(t)?{variant:1,frameKind:0,finishStyle:i,tint:"#6CE8BC"}:/陷阱|\btrap\b/i.test(t)?{variant:1,frameKind:0,finishStyle:i,tint:"#F584C2"}:/dm25|ra01/i.test(e)||/\bqcsr\b|25th|quarter/i.test(t)?{variant:3,frameKind:0,finishStyle:0,tint:"#FFE38A"}:/·\s*同调|同调怪兽|^同调/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#B6F5DC"}:/·\s*超量|超量怪兽|^超量/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#F7D77E"}:/·\s*灵摆|灵摆怪兽|^灵摆|\bpendulum\b/i.test(t)?{variant:2,frameKind:3,finishStyle:i,tint:"#4FE3BE",secondary:"#E8A85A"}:/·\s*连接|连接怪兽|^连接/.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#8CC8FF"}:/tdgs|csoc|ltgy|prio|duea|cotd|flod|pote|utr/i.test(e)||/同调|超量|连接|\butr\b/i.test(t)?{variant:2,frameKind:0,finishStyle:i,tint:"#B6E4FF"}:{variant:0,frameKind:0,finishStyle:i,tint:"#F5D17A"}}function s1(e){return/赤红|红莲|红|\bred\b/i.test(e)?"#FF8A65":/苍蓝|蓝|\bblue\b/i.test(e)?"#60C5FF":/玄黑|黑|\bblack\b/i.test(e)?"#B8C7D9":/圣白|白|holy|\bwhite\b/i.test(e)?"#E6F2FF":/暗紫|紫|\bpurple\b/i.test(e)?"#C084FC":/圣黄|黄|\byellow\b|\bgold\b/i.test(e)?"#FDE047":/翠绿|绿|\bgreen\b/i.test(e)?"#6EE7B7":null}function _n(e,t,a,o){let r=Nt(a).find(b=>/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/.test(b))??"",s=r?r.split("/").map(b=>s1(b.trim())).filter(b=>!!b):[],n=s[0]??s1(a)??"#5EEAD4",l=/\bace\b/i.test(a),c=/x抗体|\bx[\s-]*antibody\b/i.test(`${t} ${a}`),d=s[1]??(l?"#FFE47A":c?"#7CF7FF":n),f=o.alt>0,p=o.alt===2||/\bsec\b/i.test(a)?1:0,u=f?2:/ex01/i.test(e)?0:1;return{variant:f?3:o.role===1||o.role===2?1:/ex01/i.test(e)?0:2,frameKind:u,finishStyle:p,tint:n,secondary:d}}var $a={\u767D:"#FFF3BF",\u84DD:"#74C0FC",\u9ED1:"#B197FC",\u7EA2:"#FF8787",\u7EFF:"#8CE99A"},Ka={W:"#FFF3BF",U:"#74C0FC",B:"#B197FC",R:"#FF8787",G:"#8CE99A"};function qn(e,t){let a=Nt(t),o=/neo|神河/i.test(e),i=/精灵语唯一版/.test(t),r=a.find(f=>/法力|无色/.test(f))??"",s="#D6D0C4",n,l=0;if(i)s="#FFD86B",n="#FFF0A8",l=2;else if(/无色/.test(r))s=o?"#5EEAD4":/Power Nine/i.test(t)?"#E8CF96":"#D6D0C4";else if(r){let f=Array.from(new Set(r.match(/[白蓝黑红绿]/g)??[]));f.length===1?s=$a[f[0]]??s:f.length===2?(s=$a[f[0]]??s,n=$a[f[1]]??s,l=1):f.length>=3&&(s="#F4CA64",n="#9CE8D4",l=1)}else{let f=t.split("//")[0]??t,p=Array.from(new Set((f.match(/\{([WUBRG])\}/gi)??[]).map(u=>u[1].toUpperCase())));p.length===1?s=Ka[p[0]]??s:p.length===2?(s=Ka[p[0]]??s,n=Ka[p[1]]??s,l=1):p.length>=3?(s="#F4CA64",n="#9CE8D4",l=1):s=o?"#5EEAD4":"#F2CA6B"}let c=/alpha|lea|usg/i.test(e)?0:1;i||/无框异画|全图异画|海报异画|日系异画|扩画版|卷轴展示框/.test(t)?c=2:/传记/.test(t)?c=3:/鹏洛客/.test(t)?c=4:/和风展示框|林地展示框|龙族展示框/.test(t)&&(c=5);let d=0;return o?d=2:/woe|blb|tdm|fin|艾卓|斑隆洛|鞑契|最终幻想/i.test(e)?d=3:/rav|roe|isd|war|stx|ltr|2x2|mh3/i.test(e)&&(d=1),{variant:d,frameKind:c,finishStyle:l,tint:s,secondary:n}}function zn(e,t){let a=je(t),o=a[0]??ut,i=a[1],r=o.primary,s=i?i.primary:r,n=o.variant,l=e.kind===3?3:e.open?2:1,c=e.sign?3:[4,6,7].includes(e.process)?2:i?1:0;return{variant:n,frameKind:l,finishStyle:c,tint:r,secondary:s}}function Za(e,t,a=""){let o=Lr(e.variantType,t,e.rarity),i=e.subtitle??"",r=En(e.id),s=Qe(a),n,l=Da(a,e,t),{english:c,digital:d,duel:f,mana:p,rift:u}=l,g=d?.surface?.kind===14&&!e.lacquerPlate?{...d,surface:void 0}:d;if(t==="clow_parchment")n=Fn(e.id,a,e.name,i);else if(t==="yugioh_ocg")n=An(a,i);else if(t==="digimon_dcg")n=_n(a,e.name,i,g);else if(t==="mtg_alpha")n=qn(a,i);else if(t==="riftbound_hex")n=zn(u,i);else if(s==="sgs"||l.ink){let b={Amber:"#edb85b",Amethyst:"#c096ee",Emerald:"#77d8af",Sapphire:"#68b9ef",Ruby:"#ed7270",Steel:"#b5c3d5",\u9B4F:"#97bbdc",\u8700:"#98c693",\u5434:"#eb8370",\u795E:"#f4c755",\u7FA4:"#c2accc",\u91CE:"#dea06d"},y=s==="sgs",[x,w]=y?Array.from(e.sgsGroup??""):e.inks??[];n={variant:0,frameKind:y?2:1,finishStyle:0,tint:b[x??""]??(y?"#c1d9af":"#dbc4ff"),secondary:b[w??""]??(y?"#ffcb80":"#ffe4a7")}}else if(n=Pn(a,i),c){let{layout:b,process:y,era:x}=c;n.frameKind=b===1||b===2?2:x<=1||x===8?0:1,n.finishStyle=y===13?1:y===14?2:[11,12,17,19].includes(y)||y===15&&b===1?3:0}return{foilMode:o,print:c,digital:g,duel:f,mana:p,rift:u,general:l.general,ink:l.ink,surface:c?Ta(e.id,c,l.stock,!!e.lacquerPlate):void 0,modern:c?ka(e.id,c):void 0,epoch:c?Me(e.id):void 0,heritage:c?Pe(e.id):void 0,number151:c?nt(a,e.id):void 0,craftVariant:n.variant,frameKind:n.frameKind,finishStyle:n.finishStyle,foilTint:new le(n.tint),secondaryTint:new le(n.secondary??n.tint),cardSeed:r}}function l1(e,t,a){let o=atob(e);if(o.length!==t*a)return;let i=new Uint8Array(t*a*2);for(let r=0;r<o.length;r++){let s=o.charCodeAt(r);i[r*2]=(s>>4)*17,i[r*2+1]=(s&15)*17}return new j(i,t,a,Et)}function Bn(e){let t=atob(e),a=300,o=419,i=256;if(t.length<i*4+2||t.length&1)return;let r=new Uint8Array(a*o),s=0;for(let l=i*4;l<t.length;l+=2){let c=s+t.charCodeAt(l);if(c<=s||c>r.length)return;r.fill(t.charCodeAt(l+1),s,c),s=c}if(s!==a*o)return;let n=new Uint8Array(a*o*4);for(let l=0;l<a*o;l++){let c=r[l];if(!c){n[4*l]=n[4*l+2]=128;continue}n[4*l]=t.charCodeAt(c*4),n[4*l+1]=t.charCodeAt(c*4+1),n[4*l+2]=t.charCodeAt(c*4+2),n[4*l+3]=r[l-1]!==c||r[l-a]!==c?255:r[l+1]!==c||r[l+a]!==c?0:128}return new j(n,a,o,ga)}var n1=new Map;function ja(e,t=473,a=660){let o=n1.get(e);if(!o){let r=Oe(Uint8Array.from(atob(e),s=>s.charCodeAt(0))).slice();if(r.length!==t*a*4)throw new Error("Invalid lacquer dimensions");n1.set(e,r),o=r}let i=new j(o,t,a,ga);return i.generateMipmaps=!0,i.minFilter=ge,i.magFilter=K,i.needsUpdate=!0,i}var Dn=["swsh7-215","sv3pt5-199","sv3pt5-200","sv8pt5-161"];function Ot(e,t){if(e.id==="mtg:STX:sta-27:en::"&&e.lacquerPlate)return{texture:ja(e.lacquerPlate,474,660),scene:8};if(e.id==="swsh7-215"&&e.lacquerPlate)return{texture:ja(e.lacquerPlate),scene:6};if(e.id==="bt9-016-p2"&&e.lacquerPlate)return{texture:ja(e.lacquerPlate,430,600),scene:7};let a=Dn.indexOf(e.id)+1,o,i=Pe(e.id)?.entry;if(i){let{out:n,w:l,h:c}=wa(i);o=new j(n,l,c,Et)}let r=t!==6?Me(e.id):void 0,s=r?.entry??r?.reserve;if(s&&s.length>4){let{out:n,w:l,h:c}=wa(s,300,419);o=new j(n,l,c,Et)}if(t===15&&e.prismPlate&&(e.id==="sv8pt5-149"?(o=Bn(e.prismPlate),o&&(a=5)):o=l1(e.prismPlate,48,66)),!o&&e.foilPlate?.length===1880&&(o=l1(e.foilPlate,32,44)),!!o)return o.minFilter=o.magFilter=K,o.needsUpdate=!0,{texture:o,scene:a}}var Wt=e=>"rgb(0,"+Math.round(255*e)+",255)",Xe=class{constructor(t,a){this.ctx=t;this.star=a}ramp(t,a,o,i,r=.08,s=.92){let n=this.ctx.createLinearGradient(t,a,o,i);return n.addColorStop(0,Wt(r)),n.addColorStop(1,Wt(s)),n}draw(t,a,o=0,i=1){let r=this.ctx,s=typeof t=="string"?new Path2D(t):t;r.globalAlpha=i,r.strokeStyle=r.fillStyle=typeof a=="number"?Wt(a):a,o?(r.lineWidth=o,r.stroke(s)):r.fill(s),r.globalAlpha=1}ellipse(t,a,o,i,r,s=0,n=1,l=0){let c=new Path2D;c.ellipse(t,a,o,i,l,0,Math.PI*2),this.draw(c,r,s,n)}glint(t,a,o,i){this.wash(t,a,o*1.06,o*1.06,i,i+.03,.98)}line(t,a,o=3,i=.8){this.draw(t,this.ramp(...a),o,i)}silk(t,a,o=.72){let i=this.ctx.createLinearGradient(...a);for(let[r,s]of[[0,.11],[.22,.65],[.34,.78],[.56,.25],[.72,.36],[1,.91]])i.addColorStop(r,Wt(s));this.draw(t,i,0,o)}stone(t,a,o,i=o,r=.98){this.ellipse(t,a,o,i,this.ramp(t-o,a-i*.35,t+o,a+i*.35,.17,.83),0,r)}wash(t,a,o,i,r,s,n=.76,l=0){let c=this.ctx;c.save(),c.translate(t,a),c.rotate(l),c.scale(o,i);let d=c.createRadialGradient(0,0,0,0,0,1);for(let f of[0,.32,.69,1]){let p=Math.round((r+(s-r)*f)*255);d.addColorStop(f,"rgba(0,"+p+",255,"+(1-f*f*(3-2*f))+")")}this.ellipse(0,0,1,1,d,0,n),c.restore()}};var In={"clow-character-sakura":e=>{e.stone(150.6,323,6.9,6.1),e.wash(122,330,10,9,.12,.8,.73,-.5),e.line("M129 326Q138 297 185 297 M166 325Q174 320 184 320",[132,312,170,324],2.6,.69),e.ellipse(119.5,311,9,10,e.ramp(110,306,130,317),3.9,.78),e.ellipse(142.5,373,11.4,12.5,e.ramp(130,370,155,379),3.7,.82),e.ellipse(169,406,7,11,e.ramp(162,400,179,411),3,.79),e.wash(84,259,25,5,.2,.84,.42,.46),e.wash(210,256,24,5,.82,.22,.42,-.45)},"clow-character-tomoyo":e=>{e.wash(96,430,37,32,.1,.87,.69,-.52),e.wash(78,475,22,29,.6,.32,.57),e.wash(113,477,28,25,.11,.68,.59),e.line("M113 156Q150 128 190 151Q211 161 216 187",[122,148,196,167],3.8,.45),e.silk("M150 320L166 324L177 377L174 397L162 388Z M148 297Q151 290 171 287L168 321L153 317Z",[151,328,170,327],.36)},"clow-character-syaoran":e=>{e.stone(83.6,230,7.6,12.7,.95),e.stone(117.4,432,13.7,14.7,.9),e.stone(182.6,423.1,5.8,5.8),e.stone(76.4,299,4.6,5.4,.7),e.line("M144 402Q157 390 170 397Q193 404 199 394 M148 431Q150 408 163 405",[151,405,189,401],3.2,.78),e.silk("M185 440L194 439L239 494L239 504Z M200 432L201 424L239 468L239 478Z",[197,458,214,445],.49)},"clow-character-touya":e=>{e.silk("M158 322Q163 301 167 297Q184 311 171 338L166 358L161 351L149 355Z M148 346L142 365L154 365Z",[146,335,174,341],.5),e.wash(165,308,7,9,.14,.86,.59),e.stone(140,446,3.3,3.2,.68),e.stone(139,489,3.1,3.3,.68),e.stone(137,526,3.1,3.5,.68),e.line("M142 302Q121 333 95 356L105 375L86 378L81 415 M195 361L204 377Q177 402 146 423L134 434",[106,332,157,407],2.6,.47)},"clow-character-kaho":e=>{e.draw("M217 310C172 319 167 385 189 409C148 400 133 341 158 317Q181 290 217 310Z",e.ramp(151,328,186,356),0,.84),e.ellipse(162,344,13,19,e.ramp(154,322,165,361),2.8,.75,.15),e.wash(200,308,15,5,.17,.81,.8),e.stone(89,411,6,7),e.stone(87.5,488,6.6,8),e.wash(94,220,19,9,.23,.71,.6,-.52)},"clow-character-kerberos":e=>{e.draw("M138 309C111 290 132 276 139 290C152 277 164 292 138 309Z",e.ramp(126,285,150,303),0,.95),e.wash(132,290,4,5,.56,.72,.79),e.wash(89,269,33,8,.14,.81,.5,.69),e.wash(209,261,37,8,.2,.83,.52,-.63),e.wash(206,538,23,17,.14,.83,.58,-.76)},"sakura-character-yukito":e=>{e.ellipse(162,306,11.1,11.7,e.ramp(150,302,174,310),0,.95),e.silk("M154 319L161 321L155 355L149 349L142 353Z M163 321L174 315L186 351L178 343L175 355Z",[146,334,180,328],.59),e.line("M121 284L92 333L119 344 M182 292L210 325L203 337L224 353 M86 374L137 428",[102,309,171,402],1.6,.38),e.stone(139,454,2.6,2.9,.65),e.stone(136,486,2.5,2.7,.65),e.stone(132,527,2.6,3.1,.65)},"sakura-character-nakuru":e=>{e.wash(203,154,8,6,.12,.86,.88,.52),e.line("M183 131Q187 144 199 149 M208 161Q212 168 222 171",[186,139,217,168],2.1,.78),e.wash(198,393,13,60,.19,.81,.42,.08),e.wash(106,410,13,42,.16,.77,.37,.08),e.line("M135 359L148 440L131 510L117 563",[127,376,141,495],2,.32)},"sakura-character-spinel-sun":e=>{e.wash(102,303,50,11,.16,.8,.45,.622),e.wash(106,336,34,3.2,.2,.73,.25,.05),e.wash(106,356,35,9,.18,.82,.42,-.39),e.wash(213,313,11,2.7,.18,.72,.39,-.79),e.draw("M195 344C187 341 174 339 175 331Q175 323 187 324Q195 313 201 320C205 325 200 336 195 344Z",e.ramp(176,332,202,322,.12,.86),0,.95),e.wash(181,331,3.4,5.5,.38,.73,.8,-.31)},"sakura-character-eriol":e=>{e.ellipse(181,397,37,46,e.ramp(145,370,210,430),0,.68,.17),e.ellipse(181,397,39,48,e.ramp(197,354,164,445),2.4,.72,.17),e.line("M165 303L189 302 M170 328L195 326 M191 448L193 457",[166,304,197,436],3,.67),e.wash(195,469,8,12,.21,.68,.59),e.line("M187 510L188 489Q193 475 203 485Q206 488 207 508",[185,493,207,500],3.4,.65)},"sakura-character-clow":e=>{e.line("M117 309C82 319 56 380 87 437 M190 323C244 351 230 439 174 459",[82,321,217,416],6.1,.84),e.silk("M148 273L163 280L159 351L141 349L139 320Z",[143,309,162,314],.5),e.line("M143 283L169 285 M140 313L167 316 M143 354L169 356",[140,283,167,353],2.3,.83),e.wash(194,371,5,16,.78,.25,.6,.45)},"sakura-character-sakura":e=>{e.ellipse(152.5,330,29.2,29.4,e.ramp(127,311,178,348),2.8,.85),e.silk("M152 305L160 322L177 325L164 337L167 351L152 345L139 351L141 336L129 326L146 322Z",[137,311,165,340],.95),e.line("M151 442V537",[147,446,153,446],3.3,.57),e.wash(116,317,9.5,6,.12,.77,.56,.36),e.wash(191,316,10,6,.13,.74,.56,-.34)}};function c1(e,t,a){let o=In[t];return o?(e.save(),e.scale(480/300,1058/696),o(new Xe(e,a)),e.restore(),!0):!1}var f1={rays:"M65 203L240 490L410 203 M55 408L240 490L425 408 M72 805L240 490L408 805 M73 627L240 490L407 627 M160 80L240 490L320 80",veil:"M77 220Q366 109 360 440T88 833 M404 224Q111 133 119 452T398 818 M96 350Q240 803 390 350",tide:"M47 215Q210 296 278 183T435 205 M43 533Q210 607 278 490T433 522 M77 754Q165 838 243 749T410 776",arc:"M80 347Q240 36 401 347 M59 568Q240 208 427 568 M64 840Q240 430 418 840 M101 873Q240 663 375 873",orbit:"M80 387Q405 187 380 466T81 710 M409 314Q75 316 126 694T389 678 M56 567Q170 148 391 144",spire:"M76 303L240 108L404 303 M76 659L240 465L404 659 M82 884L240 710L398 884 M80 804L240 140L400 804",shards:"M80 283L196 190L133 340L355 158L271 325L413 221 M49 693L211 555L142 721L352 560L274 724L403 631 M90 870L390 759",vine:"M103 881C350 637 69 470 129 238Q169 153 285 141 M411 782C120 499 456 331 287 118 M75 342C160 422 190 760 390 841",ribbon:"M60 260C408 5 440 340 216 470S60 988 415 755 M420 293C69 53 51 414 240 507S388 998 77 763",ring:"M63 362A177 177 0 1 1 417 362A177 177 0 1 1 63 362 M62 637A178 178 0 1 1 418 637A178 178 0 1 1 62 637",steps:"M79 214H185V324H294V220H401 M82 446H157V537H324V452H398 M85 777H160V661H320V778H411",fall:"M87 388L203 87 M124 693L369 87 M303 621L417 346 M67 890L291 317 M212 900L410 419 M329 896L409 708"},d1={windy:["veil","M3 14H24C34 14 33 1 23 4L20 7 M7 21H31Q42 20 36 12 M3 28H20Q28 28 23 36L18 37"],watery:["tide","M20 2C15 11 9 16 11 22Q20 34 29 22C31 16 25 11 20 2Z M6 22Q-7 32 20 35Q47 32 34 22"],firey:["rays","M20 2Q23 16 9 14L8 9Q-4 26 16 37Q12 26 22 22Q29 24 24 37Q48 27 30 10L28 17Q29 8 20 2Z"],earthy:["spire","M2 34L17 6L25 22L30 14L39 34Z M11 18L17 22L21 16 M16 34L25 22"],light:["rays"],dark:["veil"],fly:["arc"],sword:["spire"],time:["ring"],mirror:["veil"],nothing:["orbit"],nameless:["ribbon"],hope:["arc"],flower:["vine","M20 12C5 -4 35 -4 20 12C32 -4 48 21 27 19C47 22 32 46 24 26C31 45 5 43 15 25C5 43 -8 17 12 19C-8 15 10 -3 20 12Z"],return:["orbit"],erase:["fall"],storm:["orbit"],shield:["spire"],shadow:["veil"],illusion:["ring"],freeze:["spire","M20 1L34 15L20 39L6 15Z M6 15H34 M20 1L15 15L20 39L25 15Z"],create:["vine"],dream:["veil"],wood:["vine","M5 35Q0 7 37 3Q38 39 5 35Z M2 39L29 12 M16 25V15M16 25H26"],thunder:["shards","M29 0L4 23H17L10 40L36 15H23Z"],snow:["arc","M20 0V40 M3 10L37 30 M3 30L37 10 M14 4L20 10L26 4 M14 36L20 30L26 36 M4 17L11 15L9 8 M36 23L29 25L31 32"],arrow:["fall"],song:["tide"],glow:["rays"],twin:["ribbon"],silent:["veil"],shot:["rays"],rain:["fall","M20 1C17 10 7 16 7 25A13 13 0 1 0 33 25C33 16 23 10 20 1Z M13 23Q11 30 18 32"],power:["rays"],mist:["tide","M2 12Q11 5 20 12T38 12 M7 20Q15 14 23 20T37 20 M2 28Q11 21 20 28T38 28"],maze:["steps"],jump:["arc"],fight:["shards"],cloud:["arc"],sleep:["veil"],through:["steps"],sand:["tide","M1 27L16 10L33 29 M19 16L24 10L39 27M1 34Q12 28 21 34T39 34"],dash:["fall"],voice:["tide"],wave:["tide","M0 32C21 33 10 2 34 10C13 13 36 35 40 30 M9 36Q19 36 23 25Q25 33 34 36"],sweet:["ribbon"],move:["steps"],loop:["ribbon","M20 20C-4 -16 -4 56 20 20C44 -16 44 56 20 20Z"],lock:["spire"],little:["ring"],float:["arc"],change:["ribbon"],bubbles:["orbit","M3 25A12 12 0 1 0 27 25A12 12 0 1 0 3 25 M23 9A7 7 0 1 0 37 9A7 7 0 1 0 23 9 M8 24Q9 19 14 19"],big:["rays"],libra:["spire"]};var Hn=[[110,318,354,354,354,354],[120,305,365,374,374,374],[150,278,330,374,374,374],[180,259,308,371,374,374],[210,249,296,355,374,374],[240,246,291,341,374,374],[300,255,293,333,374,374],[330,259,296,333,374,374],[360,258,297,333,374,374],[390,245,290,329,374,374],[420,221,270,319,367,374],[450,183,228,291,350,374],[480,155,194,252,319,374],[510,142,176,224,287,353],[540,138,169,211,264,325],[570,137,166,207,250,299],[600,135,165,205,243,285],[630,129,164,205,242,276],[660,111,157,203,243,269],[678,95,144,198,240,267],[690,95,132,191,237,266],[720,95,98,164,220,262],[750,95,95,126,189,248],[780,95,95,100,156,224],[810,95,95,95,135,188],[840,95,95,95,126,172],[874,95,95,95,121,167],[892,114,114,114,119,165]],Gn=[[128,289,342,376,376,376],[150,269,321,375,375,375],[180,257,306,354,375,375],[210,252,298,341,375,375],[240,253,295,332,375,375],[270,258,297,330,375,375],[300,264,299,330,375,375],[330,261,300,331,375,375],[360,251,293,330,375,375],[390,227,275,321,374,375],[420,190,232,297,358,375],[450,162,203,262,333,375],[480,149,188,237,292,359],[510,143,179,219,268,332],[540,144,175,212,255,306],[570,145,176,210,247,290],[600,138,174,209,245,282],[630,121,163,211,245,274],[650,101,150,205,244,271],[660,101,143,202,244,269],[690,101,111,175,230,267],[720,101,101,139,204,254],[750,101,101,113,168,229],[780,101,101,102,145,202],[810,101,101,101,133,181],[840,101,101,101,130,171],[864,101,101,101,130,169]];function Un(e,t){let a=e?Hn:Gn,o=0;if(t<a[0][0]||t>a[a.length-1][0])return;for(;a[o+1][0]<t;)o++;let i=a[Math.max(0,o-1)],r=a[o],s=a[o+1],n=a[Math.min(o+2,a.length-1)],l=s[0]-r[0],c=(t-r[0])/l,d=[];for(let f=1;f<=5;f++){let p=(s[f]-i[f])/(s[0]-i[0]),u=(n[f]-r[f])/(n[0]-r[0]),g=r[f]+(s[f]-r[f])*c*c*(3-2*c)+l*c*(1-c)*((1-c)*p-c*u);d.push(Math.max(d[f-2]??0,Math.min(Math.max(r[f],s[f]),Math.max(Math.min(r[f],s[f]),g))))}return d}var p1=new Map,Qt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function u1(e){let t=e.star,a=t?1078:1058,o=p1.get(t);if(!o){o=document.createElement("canvas"),o.width=148,o.height=400;let i=o.getContext("2d");if(!i)return;let r=i.createImageData(o.width,o.height);for(let s=0;s<o.height;s++){let n=101+s*2,l=Un(t,n);if(!l)continue;let c=Qt((n-(t?110:128))/45)*Qt(((t?892:864)-n)/28);for(let d=0;d<4;d++){let f=l[d],p=l[d+1];if(!(p-f<7))for(let u=Math.ceil((f-89)/2);u<o.width;u++){let g=89+2*u;if(g>=p)break;let b=(g-f)/(p-f),y=.16+.125*d+.25*b+.067*(n/a-.5),x=c*Qt((Math.min(g-f,p-g)-1.5)/6)*Qt((p-f-7)/18),w=(s*o.width+u)*4;r.data[w+1]=255*y,r.data[w+2]=255,r.data[w+3]=x*160}}}i.putImageData(r,0,0),p1.set(t,o)}e.ctx.drawImage(o,88,100*1058/a,296,800*1058/a)}function h1(e){e.draw("M182 444C180 409 214 405 237 445C260 400 293 405 296 445Q275 463 275 487L250 497L223 493L199 488L191 470L201 446Z",e.ramp(193,410,279,494,.15,.87),0,.83),e.wash(207,426,21,11,.13,.53,.8,-.42),e.wash(269,428,14,10,.46,.81,.71,.28),e.silk("M109 112Q133 148 192 163L222 206L203 222L165 199Q121 174 109 112Z M367 111Q347 153 275 167L254 206L276 220L317 199Q357 169 367 111Z",[148,139,171,208],.49),e.line("M186 455Q150 496 169 572 M157 501Q156 608 222 674 M176 553Q203 631 259 684 M313 443Q328 409 287 342 M327 433Q346 403 305 355",[145,511,314,374],3.5,.53),e.draw("M238 251L245 261L258 263L249 271L251 283L238 278L225 282L228 270L219 263L232 261Z",e.ramp(222,254,255,283),0,.81),e.line("M140 154Q159 182 187 187 M134 165Q158 196 184 200 M337 156Q314 182 289 190 M344 166Q327 190 296 200",[138,161,333,195],2.8,.49),e.wash(141,201,32,10,.13,.62,.39,.52),e.wash(336,201,32,10,.14,.65,.39,-.52),e.stone(239,410,6,6,.76)}var m1={mirror:e=>{let t=e.star,a=t?"M190 457 Q208 436 236 437 Q267 437 285 459 L296 515 Q280 553 236 554 Q195 553 179 518 Q187 493 190 457Z":"M184 450 Q205 430 229 430 Q255 430 274 451 Q274 504 286 523 Q266 558 231 558 Q194 558 172 522 Q179 493 184 450Z";e.draw(a,.5),e.line(t?"M191 450 Q231 414 283 450 M177 524 Q196 558 236 558 Q279 558 298 523":"M184 446 Q227 409 275 447 M172 528 Q194 562 232 562 Q265 562 286 528",[177,449,278,547],t?3.1:1.8),t?(e.draw("M240 256L248 274L240 287L232 274Z",e.ramp(232,256,248,286)),e.line("M165 315L192 371 M192 322L166 369 M316 318L289 374 M286 319L314 375 M154 416L183 473 M190 416L151 475 M287 423L326 477 M319 420L289 475",[161,305,307,472],4.2,.82),e.silk("M119 135L157 212L166 303L148 354L126 257Z M364 121L358 244L337 308L318 284L326 206Z",[134,206,331,259],.54)):(e.stone(237,274,21,22),e.line("M115 102L147 176L159 241 M360 117L329 201L318 269 M127 140L132 160L137 139 M297 160L300 184",[100,245,357,130],4),e.line("M183 566L181 589 M233 649L232 661 M205 701L203 714 M217 739L215 767 M320 643L322 668 M311 580L313 596",[179,570,285,785],4)),e.wash(t?240:231,699,59,160,.24,.82,.53,.02)},shield:e=>{let t=e.star,a=t?[["M114 465C108 412 155 388 199 346Q293 260 325 127Q326 89 344 116Q376 244 248 343Q146 410 114 465Z",[254,249,304,280]],["M153 417Q190 389 248 348Q330 284 355 205Q386 150 363 294Q323 371 237 397Q201 401 200 394Q167 399 153 417Z",[275,300,326,358]],["M205 403Q284 407 353 334Q389 282 380 338Q357 402 238 430Q221 415 184 422Z",[272,373,292,423]],["M210 427Q288 449 366 395Q382 392 351 443L297 481Q269 465 220 451Z",[266,421,270,469]],["M220 454Q264 460 294 483Q316 499 363 480Q348 520 304 528Q263 525 221 487Z",[273,467,245,516]],["M213 493Q286 547 328 524Q362 547 321 569Q268 596 220 542Z",[280,527,265,574]],["M193 506Q217 509 227 554Q252 599 276 594Q263 576 294 581Q312 625 284 633Q237 645 218 574Z",[233,542,294,616]],["M153 512Q193 509 208 582C238 703 292 760 239 783Q256 764 231 751Q239 634 153 512Z",[196,648,253,628]]]:[["M127 473C117 330 287 307 327 139Q335 104 341 98C373 201 287 310 210 363Q144 406 127 473Z",[260,260,304,289]],["M151 425Q205 373 262 328Q318 275 363 184Q386 306 289 365Q239 404 216 391Q184 398 151 425Z",[277,291,327,346]],["M189 417Q208 392 247 399Q318 380 367 315Q374 401 291 419Q264 433 231 419L209 422Z",[281,370,302,423]],["M207 425C275 449 333 406 365 391Q354 433 299 477Q252 451 220 448Z",[281,416,282,469]],["M223 452Q264 460 302 482Q325 491 352 478Q308 570 218 481Z",[275,468,254,514]],["M214 487Q285 541 324 521C362 513 344 574 295 569Q248 560 230 536Z",[266,517,256,559]],["M190 509Q220 504 233 549Q284 629 282 585Q319 572 292 623Q236 657 207 538Z",[235,558,278,615]],["M157 509Q197 506 218 580C247 701 287 758 236 778Q251 754 228 748Q227 628 157 509Z",[194,641,242,622]]];for(let[s,n]of a)e.silk(s,n,.76);let o=t?167:176,i=t?463:458;e.ellipse(o,i,36,36,e.ramp(o-34,i+32,o+25,i-27),6,.82),e.stone(o,i,30.2,30.4);let r=t?"M96 84L211 399 M96 300L159 367 M157 614L375 263 M160 604L378 822 M96 687L315 639L377 662 M97 847L186 766 M254 793L304 884":"M112 87L221 396 M104 285L171 367 M171 607L371 261 M174 596L375 806 M102 688L207 658 M315 624L371 648 M107 856L187 737 M267 796L301 882";e.draw(r,0,9),e.line(r,[176,111,281,839],4.2,.94)},nothing:e=>{e.silk("M102 82Q145 111 202 136Q217 169 231 181Q196 171 163 206L152 198L166 192Q136 187 126 165L151 167Q118 158 113 124L153 145Q114 130 102 82Z",[174,112,140,193],.85),e.silk("M373 80Q363 126 326 145L364 125Q355 153 326 165L351 163Q350 180 313 190L326 197L312 204Q283 174 250 181Q271 168 276 137Z",[301,129,333,202],.85),e.stone(239,236,11.8,15.6),e.stone(240,375,12,14,.75),e.silk("M145 360Q183 359 199 349L224 361L222 377Q197 390 177 373Z M255 359L278 349Q310 360 332 360Q299 386 260 379Z",[158,372,328,360],.85),e.silk("M201 387L235 394Q228 548 220 600L202 616L193 573Q196 656 170 616L168 556L144 577Q180 489 201 449Z M244 395L277 390L280 448L332 581L316 583L315 621L291 614L282 553L276 616L262 606Z",[171,460,315,463],.6),e.silk("M138 686L167 628L188 814L164 875L105 850L107 770Z M225 613L240 676L258 613L280 625L306 862Q229 840 175 866Z M309 644L342 690L341 614L377 851L320 855Z",[139,741,322,718],.53),e.wash(144,526,23,55,.35,.8,.55,.52),e.wash(340,534,30,64,.25,.86,.49,-.5)},hope:h1,nameless:e=>{e.draw("M159 405C130 333 208 301 230 365C251 301 335 344 303 410C265 470 242 511 232 566Q219 480 181 443Q215 405 201 393Q192 379 159 405Z",.52),e.silk("M159 188Q174 164 222 171L237 214L245 179Q315 204 370 304L332 276L319 259L328 290Q251 223 166 201Z",[273,174,214,247],.9),e.silk("M336 275L373 312L373 456L351 481L347 428L338 482L302 528Q342 437 334 378L314 403Q332 330 320 312Z M352 485Q313 590 264 634Q276 577 319 477Z M355 509Q311 619 268 711Q251 651 355 509Z",[301,414,369,439],.82),e.silk("M110 478Q173 377 200 394Q212 407 179 438L172 457L144 522L141 474L125 514Z M123 519C95 663 170 718 180 767L139 691L121 651L118 697Q99 585 123 519Z M148 516Q151 688 250 782L273 829Q141 712 136 575Z M166 505Q179 685 323 800Q153 704 166 505Z",[123,520,209,497],.88),e.draw("M201 285L216 302L232 274L247 302L259 287L254 318H208Z",e.ramp(202,286,263,310),0,.84),e.stone(196,277,5),e.stone(232,265,5),e.stone(263,278,5)},light:e=>{let t=e.star?402:395,a=e.star?344:343,o=e.star?671:674;e.ellipse(238,t,11,11,e.ramp(231,t-8,247,t+7,.29,.54),0),e.glint(234,t-4,6,.42),e.draw(e.star?"M130 677 Q132 644 171 655 Q185 666 172 674 M164 696 Q143 675 162 665":"M129 680 Q130 652 160 660 Q187 670 166 683 M161 703 Q139 692 159 673",e.ramp(128,664,183,702,.04,.28),3.7),e.ellipse(a,o,15,15,e.ramp(a-14,o-4,a+13,o+13,.72,.98),0),e.glint(a-5,o-4,11,.89),e.ellipse(a,o,15,15,e.ramp(a-16,o,a+16,o),1.9,.86)},dark:e=>{let t=e.star?409:403,a=e.star?152:149;e.wash(a,665,23,23,.09,.41,.94),e.glint(a,665,9,.11),e.ellipse(238,t,5,15,e.ramp(238,t-13,238,t+13,.4,.6),0,.92);for(let o of[-46,-26,26,46])e.stone(238+o,Math.abs(o)===46?t-29:t-11,3,5,.86);e.draw(e.star?"M309 662 Q320 636 346 649 Q324 645 323 668Z M327 685 Q351 696 362 680 Q354 698 335 698Z":"M300 660 Q312 637 341 646 Q320 645 315 667Z M319 685 Q340 696 354 679 Q346 697 330 697Z",e.ramp(299,673,361,653,.75,.94),0,.82)},fly:e=>{let t=e.star,a=t?"M184 827 C250 778 336 690 362 621 M138 783 C215 735 311 618 353 519 M183 669 C248 620 345 492 351 307":"M193 821 Q290 747 356 597 M147 783 Q235 727 347 524 M186 666 Q334 529 346 291";e.draw(a,e.ramp(0,831,0,363,.03,.6),4,.92),e.draw(t?"M209 290 Q243 248 282 221 M188 284Q213 237 218 205 M165 302Q175 221 149 166":"M227 261 Q266 208 300 189 M205 268Q225 223 224 184 M174 312 Q166 206 143 131",e.ramp(0,317,0,129,.73,.98),3.7),e.glint(t?191:195,t?370:358,5,.68)},jump:e=>{let t=e.star,a=236,o=t?833:825;e.ellipse(a,o,9.4,9.4,e.ramp(227,o-7,244,o+9,.04,.16),0,.91),e.glint(a-3,o-4,4.4,.076),e.draw(t?"M248 826 L302 790 Q311 781 298 779":"M281 797L310 782 Q323 774 309 771",e.ramp(245,824,312,778,.095,.17),t?2.85:1.25,.9),e.draw(t?"M298 779 C249 777 164 794 136 785 Q119 783 147 766":"M309 771 C268 764 201 785 133 787 Q128 785 154 767",e.ramp(305,781,137,781,.17,.29),3.65),e.draw(t?"M147 766 C218 719 317 700 344 665 Q380 616 301 566":"M154 767 C218 724 340 687 355 654 Q370 611 299 561",e.ramp(161,763,317,567,.29,.53),5.1),e.draw(t?"M170 379 Q143 321 111 291 M146 395 Q126 384 111 366 M293 398 Q326 327 354 289 M314 413 L358 361":"M182 380 Q153 325 119 287 M156 387 L116 352 M301 384 Q328 312 355 270 M329 366 L361 341",e.ramp(0,430,0,270,.51,.72),3.45,.87),e.draw(t?"M219 304 Q169 197 113 129 M254 310 Q321 175 364 120":"M222 299 Q173 187 110 104 M259 306 Q310 165 371 101",e.ramp(0,305,0,101,.69,.965),3.5,.9),e.glint(t?207:213,t?341:332,3.8,.77)},windy:e=>{let t=e.star;e.stone(t?237:242,t?250:213,t?5:4,t?10:13),e.line(t?"M133 826 C90 654 146 452 278 309 M295 329 Q397 237 352 153 M335 816 C380 642 322 461 213 355":"M174 792 C83 562 147 411 299 243 M298 242 Q336 149 355 125 M318 802 C407 525 346 420 202 282",[216,812,300,140],3.8,.82),e.wash(219,t?598:573,60,224,.08,.71,.79,-.54),e.wash(286,t?470:448,45,129,.25,.79,.65,.47),e.wash(152,t?217:186,38,93,.56,.95,.68,-.59),e.wash(323,t?211:176,32,95,.6,.93,.72,.55)},watery:e=>{let t=e.star;t?e.stone(239,230,13,13):(e.stone(239,205,6,9),e.stone(218,220,4,7),e.stone(260,220,5,7)),e.wash(t?250:248,t?700:693,60,150,.66,.08,.92,-.18),e.wash(t?274:268,t?421:398,41,130,.26,.74,.85,.56),e.wash(240,t?802:797,100,42,.5,.07,.75,-.27),e.line(t?"M127 258Q181 143 225 218 M250 217Q297 143 358 259":"M140 173Q163 106 207 162 M268 161Q334 109 351 185",[143,178,354,229],2.3,.64)},firey:e=>{let t=e.star;e.stone(t?240:239,t?273:219,6,10),e.wash(191,t?535:500,56,242,.32,.83,.85,.3),e.wash(294,t?526:476,62,200,.13,.78,.85,.28),e.wash(240,t?765:725,57,110,.17,.52,.9,.09),e.line(t?"M111 291Q126 351 169 411 M196 474Q142 611 178 690 M302 480Q253 574 277 650":"M125 302Q135 329 163 362 M180 470Q134 598 162 663 M280 427Q227 537 239 616",[206,699,285,304],3.7,.7)},earthy:e=>{e.star?(e.wash(239,199,43,33,.6,.94,.98),e.wash(239,448,119,64,.69,.93,.81)):(e.wash(239,352,35,32,.78,.4,.88),e.stone(240,349,6));for(let t of[147,336])e.wash(t,e.star?335:340,55,52,.18,.8,.9),e.wash(t,e.star?636:627,30,183,.1,.75,.84);e.wash(239,e.star?698:710,51,185,.39,.9,.62)},bubbles:e=>{let t=e.star?[[242,373,21],[280,599,14],[196,663,23],[321,738,29],[362,708,12],[291,777,11],[293,833,14]]:[[239,358,17],[337,153,20],[351,193,12],[278,579,12],[196,650,21],[311,721,27],[286,760,10],[285,819,11],[353,690,8]];for(let[a,o,i]of t){let r=.87-(o-120)/1020;e.ellipse(a,o,i-1,i-1,e.ramp(a-i,o-i,a+i,o+i,r-.11,r+.11),Math.min(3,i*.24),.86),e.wash(a-i*.31,o-i*.37,i*.58,i*.49,r,r+.08,.92)}e.wash(245,e.star?692:673,48,104,.14,.46,.68,.19)},wood:e=>{let t=e.star?[[142,710],[204,675],[183,601],[250,596],[315,524],[339,403],[182,441],[134,336],[317,225]]:[[139,751],[209,670],[169,606],[244,590],[305,548],[338,407],[186,455],[141,351],[322,203]];for(let[a,o]of t){let i=.9-o/1e3;e.wash(a,o,13,32,i,i+.19,.95,.46)}e.wash(236,e.star?253:251,33,19,.6,.92,.82),e.wash(239,542,84,197,.74,.38,.55,.39)},sword:e=>{let t=e.star;e.stone(t?239:240,t?365:357,6.8,6.8),e.line(t?"M241 382L238 481 M239 524L237 608 M238 648L238 821 M167 368L222 366 M256 366L309 368":"M239 372L239 472 M239 508V558 M239 624L239 816 M160 356Q195 372 216 357 M264 354L306 364",[235,827,240,264],4.4),e.wash(t?222:221,t?317:312,22,42,.45,.83,.99)},time:e=>{let t=e.star,a=t?171:175,o=t?362:346,i=t?547:538;e.ellipse(a,o,41,7,e.ramp(133,o,214,o),3.5,.96),e.ellipse(a,i,39,6,e.ramp(136,i,214,i),2.4,.81);for(let r of[-1,1]){let s=a+r*(t?30:31);e.line("M"+s+" "+(o+14)+"V"+(i-11),[s,o,s,i],3.4)}e.silk(t?"M155 378H189L177 450L188 539H155L168 455Z":"M157 362H193Q193 426 179 437Q195 471 193 529H157Q153 464 171 441Q153 427 157 362Z",[154,442,192,446],.91),e.wash(314,680,37,159,.2,.7,.59,-.11)},libra:e=>{let t=e.star,a=t?545:535,o=t?181:188;e.line(t?"M236 212V286 M169 338V480 M303 338V644":"M237 199V277 M172 351V469 M305 321V631",[180,232,302,644],1.95),e.stone(236,t?318:304,13),e.ellipse(305,t?695:688,39,40,e.ramp(272,658,335,722,.53,.95),0,.89),e.ellipse(305,t?695:688,42,42,e.ramp(263,679,342,698),2.5),e.wash(o-47,a,13,36,.12,.38,.96),e.line(t?"M222 502C170 452 94 554 164 593Q193 614 224 566":"M227 495C149 454 103 568 180 589Q216 594 227 573",[127,517,208,552],2.7,.78)},return:e=>{e.star?(e.silk("M299 372H326L318 455L326 536H298L306 454Z",[299,397,326,403],.91),e.line("M277 378V536 M343 377V535 M277 458H341",[300,531,313,388],3.2),e.wash(151,654,51,184,.71,.2,.73,.14)):(e.ellipse(315,414,39,95,e.ramp(276,374,360,430),0,.88,.097),e.ellipse(315,414,44,100,e.ramp(318,312,315,516),2.5,.96,.097),e.wash(165,607,53,192,.8,.16,.68,.14))},create:e=>{let t=e.star;e.line(t?"M174 245L324 218V767L175 785Z M342 213V770":"M169 315L303 227V637L169 718Z M321 221V642",[156,742,334,230],3.4),e.silk(t?"M236 389L247 487L309 497L245 518L235 715L227 520L169 508L226 488Z":"M227 342L238 456L296 425L234 477L222 660L218 486L173 511L217 462Z",[197,415,251,433],.97),e.wash(t?238:227,t?500:465,69,69,.7,.47,.72)},dream:e=>{let t=e.star;e.wash(238,t?214:198,65,46,.85,.56,.81),e.wash(240,t?408:417,103,24,.41,.08,.79),e.wash(237,t?654:660,68,195,.51,.89,.69)},flower:e=>{let t=e.star,a=t?246:241,o=t?744:725;e.wash(a,o,46,47,.18,.36,.98);for(let i=0;i<7;i++){let r=(i+.18)*Math.PI*2/7;e.wash(a+75*Math.cos(r),o+71*Math.sin(r),46,26,.32+.053*i,.2,.75,r)}e.wash(t?244:232,t?270:280,23,15,.85,.68,.95),e.wash(242,t?454:447,73,36,.88,.32,.66)},erase:e=>{e.star?(e.stone(300,422,9,12),e.stone(185,779,22),e.stone(276,819,15),e.wash(203,196,98,33,.1,.84,.57,.65),e.wash(211,630,104,62,.3,.83,.68,.5)):(e.stone(294,410,7),e.stone(126,667,10),e.stone(309,780,10),e.wash(208,223,84,38,.11,.8,.73,.66),e.wash(289,530,41,118,.8,.22,.72,.14),e.wash(214,680,91,29,.11,.61,.82,.74))},storm:e=>{let t=e.star;e.stone(237,t?458:465,8),e.stone(238,t?678:684,7),e.wash(248,t?231:222,87,62,.63,.87,.71),e.wash(174,t?702:714,49,66,.19,.55,.8),e.wash(303,t?701:714,49,66,.43,.79,.8),t||(e.stone(159,714,15),e.stone(312,717,15))},shadow:e=>{let t=e.star;e.wash(240,t?226:207,65,33,.69,.92,.91),e.wash(155,t?421:414,24,107,.22,.74,.96,-.04),e.wash(321,t?436:414,24,123,.78,.13,.92,.09),e.wash(189,802,34,93,.2,.43,.82,-.28),e.wash(283,802,32,94,.24,.41,.87,.26)},illusion:e=>{let t=e.star;e.wash(238,t?343:331,35,36,.84,.59,1),e.wash(237,t?535:521,74,72,.54,.08,.81),e.wash(239,t?827:819,38,41,.19,.55,.93);for(let a of[155,322])e.wash(a,t?177:166,54,39,.3,.83,.62),e.wash(a,t?610:608,47,39,.68,.22,.64)},freeze:e=>{let t=e.star;e.silk(t?"M193 584L278 458L218 659L135 717Z M295 486L291 652L168 777Z M321 556L350 684L273 814Z":"M200 537L282 434L194 623L152 641Z M281 509L281 638L191 787Z M323 562L342 692L270 808Z",[183,558,331,614],.82),e.wash(198,t?199:195,44,15,.81,.93,.85,-.17),e.wash(308,t?209:208,72,23,.13,.35,.84,-.52)},thunder:e=>{let t=e.star;e.wash(201,t?444:436,69,110,.31,.61,.85,-.31),e.wash(217,t?655:646,97,64,.22,.91,.81,-.59),e.wash(279,t?236:215,86,14,.5,.9,.97,-.71),e.glint(t?181:185,t?712:705,9,.87)},snow:e=>{let t=e.star;e.stone(240,t?250:227,t?9:7,t?12:14),e.stone(240,t?395:370,5,8),e.wash(241,t?689:655,53,169,.73,.09,.84,-.11);for(let a of[176,304])e.wash(a,t?286:272,39,47,.38,.76,.8)},arrow:e=>{let t=e.star;e.stone(t?239:240,t?376:366,11),t&&e.stone(237,220,20),e.wash(240,t?686:670,14,136,.51,.91,.88),e.wash(t?171:170,t?538:527,39,10,.16,.57,.96,-.51),e.wash(t?304:302,t?539:527,37,10,.36,.77,.96,.52),e.wash(240,t?773:752,24,22,.17,.37,.91)},song:e=>{let t=e.star;e.wash(t?220:222,t?267:295,26,21,.81,.41,.97),e.wash(237,t?622:614,62,206,.08,.7,.8),e.wash(t?144:143,t?374:395,27,105,.45,.83,.64,.2),t||e.wash(283,167,110,26,.65,.14,.85,-.45)},glow:e=>{e.star?(e.wash(301,218,44,44,.91,.38,1),e.wash(339,613,92,85,.6,.13,.98),e.wash(204,695,26,96,.18,.41,.68,.47)):(e.wash(344,145,40,41,.93,.46,1),e.wash(321,429,88,81,.62,.11,.99),e.wash(208,644,22,140,.17,.38,.65,.31))},twin:e=>{let t=e.star;for(let[a,o]of t?[[114,196],[350,243],[121,749],[367,802]]:[[108,207],[342,246],[138,777],[363,822]])e.stone(a,o,11);e.wash(t?244:212,339,32,71,.16,.5,.94,-.13),e.wash(t?227:264,680,34,83,.91,.54,.94,.15)},silent:e=>{let t=e.star;e.stone(239,t?247:226,8),e.stone(239,t?500:456,10),e.wash(240,t?347:323,98,48,.19,.65,.8,.04),e.wash(t?198:206,753,51,129,.45,.88,.66,-.17)},shot:e=>{let t=e.star;e.wash(t?178:159,256,54,87,.29,.78,.76,-.4),e.wash(264,t?641:639,30,127,.2,.73,.85,.21),e.wash(t?239:215,t?804:817,52,27,.6,.92,.85,-.41),e.stone(t?324:328,t?508:491,18)},rain:e=>{let t=e.star;e.stone(238,t?316:309,6,11),e.wash(239,t?600:591,23,38,.62,.19,.98),e.wash(232,740,79,23,.29,.7,.69),e.wash(t?168:162,527,32,99,.19,.68,.65),e.wash(t?309:308,527,32,99,.72,.33,.65)},power:e=>{let t=e.star,a=t?243:238,o=t?304:317;for(let i of[-30,0,30])e.stone(a+i,o,i?7:13);e.stone(a,t?465:477,9),e.wash(238,t?571:581,75,23,.53,.22,.94),e.wash(239,722,99,52,.17,.73,.83)},mist:e=>{let t=e.star;if(e.stone(239,t?245:236,6,9),e.wash(188,t?559:542,32,138,.13,.78,.92,-.26),e.wash(290,t?515:519,28,156,.81,.21,.82,.32),t)for(let[a,o]of[[149,579],[330,605],[211,682],[310,755],[141,734],[242,791]])e.stone(a,o,11);else e.wash(274,692,49,111,.13,.53,.83,.21)},maze:e=>{let t=e.star;e.wash(239,t?790:796,113,22,.07,.39,.91),e.wash(t?326:153,t?625:697,18,83,.31,.72,.93),e.wash(236,t?497:515,106,18,.71,.35,.89),e.wash(t?323:317,t?224:271,54,14,.45,.91,.84)},fight:e=>{let t=e.star,a=t?238:245,o=t?498:420;e.draw("M"+a+" "+(o-22)+"l10 22 -10 22 -10 -22Z",e.ramp(a-8,o+7,a+8,o-5),0,.95);for(let i of t?[138,337]:[171,321])e.wash(i,t?593:497,27,22,.17,.65,.88);e.wash(a,t?702:719,36,107,.13,.59,.76)},cloud:e=>{let t=e.star;e.wash(239,t?316:311,31,16,.84,.33,.99),e.wash(239,t?232:225,100,47,.45,.83,.86),e.wash(236,592,88,52,.64,.11,.87),e.wash(175,t?815:800,51,32,.21,.56,.78),e.wash(314,t?818:811,51,32,.36,.63,.73)},sleep:e=>{let t=e.star;if(e.wash(t?300:321,t?212:201,19,90,.87,.39,.88,.44),e.wash(t?232:230,383,22,20,.84,.59,.93),e.wash(248,t?562:571,29,101,.39,.68,.76),e.wash(t?321:322,t?526:510,21,19,.12,.68,.84),t)for(let[a,o]of[[139,612],[175,682],[150,772],[285,711],[317,592]])e.wash(a,o,12,15,.25,.76,.94)},through:e=>{let t=e.star;e.wash(t?228:231,t?285:272,8,8,.81,.24,.94),e.wash(t?284:265,t?725:717,30,115,.6,.18,.83,-.24),e.wash(t?180:187,t?533:507,72,37,.21,.84,.84,.53),e.wash(306,t?225:221,24,16,.22,.57,.76,.36)},sand:e=>{let t=e.star;e.stone(t?237:243,t?246:230,7,10),e.wash(193,t?561:526,64,24,.88,.4,.81),e.wash(311,t?653:676,107,48,.2,.72,.89,-.49),e.wash(243,t?784:756,33,85,.8,.29,.67)},dash:e=>{let t=e.star;e.wash(t?227:220,t?633:606,10,16,.35,.73,.99),e.wash(t?198:205,t?775:764,15,80,.28,.09,.9,t?.18:.47),e.wash(281,t?480:473,22,76,.5,.8,.87,.26),e.draw(t?"M212 207C116 200 130 303 221 303Q325 313 277 382":"M193 147C117 205 209 233 281 258Q371 273 312 366",e.ramp(185,211,317,322,.92,.55),5,.71)},voice:e=>{let t=e.star;t?e.stone(238,380,12):e.wash(233,344,48,16,.41,.82,.91),e.wash(291,t?470:463,84,48,.13,.83,.81,-.44),e.wash(221,t?679:692,32,122,.91,.41,.89,-.22),e.wash(301,634,20,123,.71,.31,.8,-.61)},wave:u1,sweet:e=>{let t=e.star;e.stone(t?236:238,t?264:251,7),e.wash(t?175:178,t?719:706,19,19,.86,.15,.96),e.wash(242,t?622:578,58,33,.2,.76,.84),e.wash(228,t?752:761,85,66,.6,.18,.65)},move:e=>{let t=e.star;e.stone(t?235:243,t?724:728,12,8),e.line(t?"M155 690Q113 654 161 492 M317 690Q374 640 311 470 M167 693H303":"M194 681Q120 571 178 468 M289 671Q359 562 303 455 M187 707H301",[141,630,338,695],3.2);for(let a of[168,312])e.wash(a,t?375:384,45,103,.23,.79,.89);e.wash(243,t?776:789,23,26,.36,.91,.86)},loop:e=>{let t=e.star;e.draw(t?"M193 772 C282 717 244 576 241 506 M221 444 C181 226 243 226 284 224":"M190 770 C291 733 266 584 256 489 M240 417 C214 309 255 252 306 232",e.ramp(188,740,292,214),13,.7),e.draw(t?"M167 770C75 582 408 390 316 248":"M154 757C108 528 404 391 333 227",e.ramp(330,216,149,758),7,.87)},lock:e=>{let t=e.star,a=t?240:234;e.line(t?"M171 426V342 C171 231 310 231 310 348V425":"M167 404V329 C167 223 301 223 301 327V407",[165,349,298,398],8,.92),e.ellipse(a,t?545:544,t?39:38,t?80:77,e.ramp(a-40,488,a+40,578),6,.81),e.wash(a,656,80,42,.87,.3,.76)},little:e=>{let t=e.star;e.stone(t?238:248,t?508:500,t?13:10),e.wash(147,t?361:327,35,148,.61,.94,.79),e.wash(279,702,79,68,.88,.08,.77),e.wash(300,t?214:211,30,75,.23,.74,.8,.46)},float:e=>{let t=e.star;e.wash(240,t?323:319,141,139,.25,.93,.95),e.wash(239,t?751:750,67,44,.65,.08,.87),e.line(t?"M233 223Q174 317 236 465 M270 222Q335 354 262 457":"M233 200Q141 325 226 452 M269 205Q350 320 262 459",[140,279,331,414],2.7,.76)},change:e=>{let t=e.star;e.stone(t?170:177,t?366:375,t?10:5),e.wash(t?217:202,t?297:309,56,122,.45,.91,.86,.88),e.draw(t?"M339 423C380 619 272 814 174 816Q95 799 148 736":"M342 402 C388 658 274 854 170 825 Q111 807 154 748",e.ramp(181,813,355,429),3.3,.78)},big:e=>{let t=e.star;e.stone(t?238:248,t?406:348,t?12:7,t?14:10),e.stone(t?237:236,t?665:617,10,12,.88),e.wash(308,t?696:694,42,155,.66,.12,.87,.07),e.wash(178,t?647:500,28,162,.23,.8,.8,t?-.27:.41)}},J4=Object.keys(m1);function g1(e,t,a){let o=m1[t];o&&(e.save(),o(new Xe(e,a)),e.restore())}var v1={windy:"M89 248C165 74 327 304 394 116 M92 649C170 491 282 631 393 449 M98 762C148 606 339 776 382 599 M92 835C152 885 338 797 393 704",watery:"M70 189Q154 128 213 177T408 153 M82 300Q114 340 140 300T210 300T290 300T366 300T431 300 M84 725Q132 681 180 725T276 725T372 725T468 725 M70 838Q148 771 227 827T401 790",firey:"M85 479Q150 431 113 352T156 168Q125 228 156 259T213 100 M375 575Q324 508 370 427T347 275Q363 318 335 355T314 163 M114 877Q146 817 118 777T140 591Q121 643 156 682T174 527 M349 892Q318 834 361 753T345 611Q347 680 323 677T302 575",earthy:"M81 302L142 201L165 232L242 87L327 218L362 182L407 292 M75 598L140 485L165 521L259 332L342 493L378 454L423 531 M78 811L145 712L201 755L263 631L388 803 M74 876L144 812L178 827L254 737L320 816L356 765L399 812"};function Xa(e,t){if(typeof document>"u")return null;let a=e.replace(/^(clow|sakura)-/,""),o=d1[a],i=a.startsWith("character-");if(!i&&!o&&!v1[a])return null;let r=document.createElement("canvas");r.width=384,r.height=864;let s=r.getContext("2d",{alpha:!1});if(!s)return null;if(s.scale(r.width/480,r.height/1058),s.fillStyle="black",s.fillRect(0,0,480,1058),s.lineJoin="round",s.lineCap="round",i){if(!c1(s,e,t))return null}else{let l=(f,p=2)=>{s.lineWidth=p,s.stroke(new Path2D(f))},c=(f,p,u)=>{s.beginPath(),t?(s.moveTo(f,p-u*1.75),s.quadraticCurveTo(f,p,f+u,p),s.quadraticCurveTo(f,p,f,p+u*1.75),s.quadraticCurveTo(f,p,f-u,p),s.quadraticCurveTo(f,p,f,p-u*1.75)):s.arc(f,p,u,0,2*Math.PI),s.fill()};s.save(),s.beginPath(),s.rect(95,82,290,810),s.clip(),s.fillStyle=s.strokeStyle="#f00";let d=a==="nothing"?"M95 174Q183 294 120 440T107 805 M385 174Q297 294 360 440T373 805":a==="hope"?"M107 250Q124 220 147 211 M370 250Q355 226 336 219":a==="nameless"?"M122 742Q90 434 174 293 M345 739Q402 571 367 317":v1[a]??(o&&f1[o[0]]);if(d){for(let f=0;f<3;f++)s.save(),a==="windy"?s.translate(0,f*8):a==="watery"?s.translate(0,f*10):a==="firey"?(s.translate(240,532),s.scale(1-f*.052,1-f*.035),s.translate(-240,-532)):a!=="earthy"?(s.translate(240,500),s.rotate((t?-1:1)*f*.024),s.scale(1-f*.049,1-f*.048),s.translate(-240,-500)):s.translate(0,f*13),l(d,f===0?2.5:1.4),s.restore();if(a==="watery")for(let[f,p,u]of[[128,221,21],[357,669,18],[134,807,14],[339,265,13]])for(let g of[1,.65])s.beginPath(),s.ellipse(f,p,u*g,u*g*.41,-.13,0,Math.PI*2),s.stroke()}s.restore(),s.fillStyle=s.strokeStyle="#f00";for(let f=0;f<2;f++){s.save(),f&&(s.translate(480,1058),s.rotate(Math.PI));for(let p=0;p<2;p++)s.save(),p&&(s.translate(0,1042),s.scale(1,-1)),t&&s.translate(0,-14),s.save(),s.beginPath(),s.rect(0,0,152,283),s.rect(0,337,152,120),s.clip(),a==="windy"?(l("M71 176 C107 232 37 278 66 329 C78 349 94 325 82 315 C76 310 67 318 74 323",2.8),l("M77 224 C61 264 44 316 72 364 Q87 392 72 425 M60 274 C78 234 73 216 65 206 M61 336 Q78 384 61 407",1.65)):a==="watery"?l("M66 182 Q97 215 67 277 T71 396 M63 209 Q78 229 63 262 M74 303 C98 381 40 375 74 303Z"):a==="firey"?l("M71 175 C108 237 32 247 74 321 Q95 347 67 410 C29 350 74 330 55 291 M82 273 Q62 233 71 192 M70 329 Q54 363 68 386"):a==="earthy"?l("M51 321 L68 204 L87 321 L69 417Z M55 252L68 180L81 252 M61 344L69 270L77 344L69 375Z"):o&&l(t?"M68 180 Q49 233 65 281Q75 255 69 236 M68 341Q86 385 68 418Q59 394 69 372":"M68 180L57 244L68 279L79 244Z M68 222V260 M68 341L59 371L68 418L77 371Z M68 358V384",2.5),s.restore(),o&&(s.save(),s.translate(66,310),f&&s.scale(-1,-1),p&&s.scale(1,-1),s.scale(.92,.92),s.translate(-20,-20),o[1]?l(o[1],3.1):t?(l("M20 0Q22 16 34 20Q22 24 20 40Q18 24 6 20Q18 16 20 0Z",2.35),c(20,20,2.1)):l("M20 1L31 20L20 39L9 20Z M20 9L25 20L20 31L15 20Z",2.25),s.restore()),c(67,165,4.5),c(61,197,1.8),c(68,436,3),c(76,453,1.6),s.restore();s.restore()}g1(s,a,t)}let n=new Te(r);return n.name="book:"+e,n.minFilter=ge,n}function Vn(e){switch(e){case"T4":return"#F7D884";case"T3":return"#E4B862";case"T2":return"#D2DCE6";default:return"#A8B2BE"}}function Nn(){let t=document.createElement("canvas");t.width=128,t.height=128;let a=t.getContext("2d"),o=a.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);o.addColorStop(0,"rgba(4, 6, 12, 0.65)"),o.addColorStop(.6,"rgba(4, 6, 12, 0.28)"),o.addColorStop(1,"rgba(4, 6, 12, 0)"),a.fillStyle=o,a.fillRect(0,0,128,128);let i=new Te(t);return i.needsUpdate=!0,i}var Ya=null,$t=class{constructor(t,a,o,i,r,s,n=!1,l=!1){v(this,"record");v(this,"dims");v(this,"group",new it);v(this,"mesh");v(this,"shadowMesh");v(this,"readingRoll");v(this,"frontMat");v(this,"backMat");v(this,"edgeMat");v(this,"ownedArtTex");v(this,"slabGroup",null);v(this,"slabPlaqueTex",null);v(this,"proofRevision",0);this.record=t;let c=t.cardSpec??i??Se,d=_r(c);this.dims=d.dims,Ya||(Ya=Nn());let f;if(o)f=o,this.ownedArtTex=null;else{let k=zr(t);f=k.artMap,k.maskMap.dispose(),this.ownedArtTex=k.artMap}this.readingRoll=rr(t.subtitle);let p=Za(t,r,s);if(this.frontMat=Vt(f,p.foilMode,p,void 0,this.dims.width/Math.max(.01,this.dims.height),n,l),r==="clow_parchment"&&p.foilMode>=6&&(this.frontMat.uniforms.uBookPlate.value=Xa(t.id,p.craftVariant===1)),p.mana&&/^mtg:LTR:(380|697|791):en::$/.test(t.id)&&(this.frontMat.uniforms.uPaper.value.w=1),p.rift){let k=yr(t.id,t.riftInk,p.rift.kind===3);k&&(this.frontMat.uniforms.uBookPlate.value=k.texture,this.frontMat.uniforms.uPaper.value.w=k.material,k.nib&&this.frontMat.uniforms.uNib.value.fromArray(k.nib),this.frontMat.uniforms.uPaper.value.y=1)}if(p.digital||p.general||p.mana&&t.lacquerPlate){let k=t.lacquerPlate?Ot(t,0)?.texture:Rr(t.pressPlate);this.frontMat.uniforms.uPaper.value.y=k?1:0,k&&(this.frontMat.uniforms.uBookPlate.value=k)}if(p.print||p.duel){let k=Ot(t,p.print?.process??0);k&&(this.frontMat.uniforms.uPaper.value.w=k.scene,this.frontMat.uniforms.uPaper.value.y=1,this.frontMat.uniforms.uBookPlate.value=k.texture)}this.backMat=p.mana&&t.backUrl&&a.image?Vt(a,p.foilMode,{...p,mana:ft(t,!0)},void 0,this.dims.width/this.dims.height):r1(a),this.applyEdition(t);let u=r==="clow_parchment"?t.rarity==="T4"?"#f6d57a":t.rarity==="T3"?"#e2b153":"#b8833e":r==="yugioh_ocg"?t.rarity==="T4"?"#fae084":t.rarity==="T3"?"#dca946":t.rarity==="T2"?"#b8c8dc":"#7a7e8a":r==="digimon_dcg"?t.rarity==="T4"?"#67e8f9":t.rarity==="T3"?"#38bdf8":t.rarity==="T2"?"#93c5fd":"#475569":r==="mtg_alpha"?t.rarity==="T4"?"#f4c762":t.rarity==="T3"?"#d9a441":t.rarity==="T2"?"#b88248":"#6c5a46":r==="riftbound_hex"?Nr(t.subtitle??"",t.rarity):Vn(t.rarity);this.edgeMat=i1(u);let g=new E(d.rimGeo,this.edgeMat),b=this.dims.depth*.5+.0046,y=this.frontMat.defines.FACET_DIE?Sr(d.frontGeo,Math.floor(p.cardSeed*8)%2===1):d.frontGeo;this.mesh=new E(y,this.frontMat),this.mesh.position.z=b;let x=new E(d.backGeo,this.backMat);x.position.z=-b,this.group.add(g,this.mesh,x);let w=new ne(this.dims.width*1.24,this.dims.height*1.18),S=new Fo({map:Ya,transparent:!0,depthWrite:!1,opacity:.45});this.shadowMesh=new E(w,S)}setSlab(t){if(this.slabGroup&&(this.group.remove(this.slabGroup),this.slabGroup.traverse(F=>{(F instanceof E||F instanceof Do)&&(F.geometry.dispose(),Array.isArray(F.material)?F.material.forEach(C=>C.dispose()):F.material.dispose())}),this.slabGroup=null),this.slabPlaqueTex&&(this.slabPlaqueTex.dispose(),this.slabPlaqueTex=null),!t)return;let a=new it,o=.15,i=.15,r=.52,s=this.dims.width+o*2,n=this.dims.height+i+r+.11,l=this.dims.depth+.032,c=(r-i)*.5,p=((F,C,A)=>{let D=F*.5,z=C*.5,_=new Mt;return _.moveTo(-D+A,-z),_.lineTo(D-A,-z),_.quadraticCurveTo(D,-z,D,-z+A),_.lineTo(D,z-A),_.quadraticCurveTo(D,z,D-A,z),_.lineTo(-D+A,z),_.quadraticCurveTo(-D,z,-D,z-A),_.lineTo(-D,-z+A),_.quadraticCurveTo(-D,-z,-D+A,-z),_})(s,n,.14),u=new Pt(p,{depth:l,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:3,curveSegments:12});u.translate(0,c,-l*.5);let g=t.tier==="black"?"#F5E5B8":t.tier==="gold"?"#F2E8D0":"#E2ECFA",b=new Go({color:new le(g),roughness:.04,metalness:.06,ior:1.49,reflectivity:.92,envMapIntensity:1.35,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.21,depthWrite:!1}),y=new E(u,b),x=p.getPoints(36),w=new Ve().setFromPoints(x.map(F=>new O(F.x,F.y+c,l*.5+.011))),S=t.tier==="black"?"#F4D47C":t.tier==="gold"?"#E6C26E":"#C8D6E6",k=new Bo({color:new le(S),transparent:!0,opacity:t.tier==="black"?.75:.42}),L=new Io(w,k);this.slabPlaqueTex=Mr(this.record,t);let T=new ne(s-.18,r-.09),R=new st({map:this.slabPlaqueTex,roughness:.26,metalness:.45}),P=new E(T,R);P.position.set(0,this.dims.height*.5+r*.5+.04,l*.5+.0065),a.add(y,L,P),this.slabGroup=a,this.group.add(a)}updateOpticalState(t,a,o,i=0,r=this.group.rotation.z){if(r&&this.readingRoll){let n=Math.cos(r),l=Math.sin(r),c=t;t=n*c-l*a,a=l*c+n*a}this.frontMat.uniforms.uTilt.value.set(t,a);let s=this.frontMat.uniforms;s.uConfettiFront&&s.uPress.value.x===7&&(s.uConfettiFront.value=G.smoothstep(Math.cos(t)*Math.cos(a),Math.cos(.245),Math.cos(.021))),this.frontMat.uniforms.uBurstGlow.value=i,this.backMat instanceof q&&this.backMat.uniforms.uTilt.value.set(t,a)}setEdgePeekGlow(t,a=0){let o=G.clamp(t,0,1);if(o<.01||this.record.rarity==="T1"){this.edgeMat.emissiveIntensity=0;return}if(this.record.rarity==="T4"){let i=.78+.22*Math.sin(a*7.5);this.edgeMat.emissive.setHex(16769412),this.edgeMat.emissiveIntensity=o*1.45*i}else this.record.rarity==="T3"?(this.edgeMat.emissive.setHex(15908178),this.edgeMat.emissiveIntensity=o*1.05):(this.edgeMat.emissive.setHex(12113134),this.edgeMat.emissiveIntensity=o*.42)}syncShadow(t){let a=Math.max(.1,this.group.position.z-t),o=this.group.rotation.y,i=this.group.rotation.x;this.shadowMesh.position.set(this.group.position.x+Math.sin(o)*.22+a*.08,this.group.position.y-Math.sin(i)*.22-a*.12,t+.015),this.shadowMesh.rotation.z=this.group.rotation.z;let r=1+a*.12,s=Math.max(.28,Math.abs(Math.cos(o)));this.shadowMesh.scale.set(this.group.scale.x*r*s,this.group.scale.y*r,1);let n=this.shadowMesh.material;n.opacity=G.clamp(.56-a*.09,.14,.56),this.shadowMesh.visible=this.group.visible}setCondition(t,a=!0){Qa(this.frontMat,void 0,!0),this.backMat instanceof q&&Qa(this.backMat,void 0,!0)}setProofSurface(t,a){this.frontMat.defines.ENGLISH_PRINT&&(this.frontMat.uniforms.uPress.value.y=t);let o=this.frontMat.uniforms.uFoilMode.value;this.backMat instanceof q&&(this.backMat.uniforms.uPaper.value.z=a?1:0,this.backMat.uniforms.uPress.value.x=t),(o>=8&&o<=11||o>=16&&o<=19)&&(this.frontMat.uniforms.uPress.value.x=t),this.frontMat.uniforms.uPaper.value.z=a?1:0,this.proofRevision++}applyEdition(t){let a=this.frontMat.uniforms,o=t.edition==="duplex"?8:gr(t.edition);(o!==4||a.uCompare.value>0)&&(a.uCompare.value=o),a.uProof151&&(a.uProof151.value=o),this.original(!1)}drawProofLayers(t,a,o){let i=this.frontMat.uniforms,r=i.uBurstGlow.value;t&&this.original(!0),a&&(i.uBurstGlow.value=0);try{o()}finally{t&&this.original(!1),i.uBurstGlow.value=r}}original(t){let a=t?1:this.record.edition==="plain"?2:0;this.frontMat.uniforms.uPaper.value.z=a,this.backMat instanceof q&&(this.backMat.uniforms.uPaper.value.z=a),this.proofRevision++}showEdition(t,a,o){if(t.id!==this.record.id)return;let i=Za(t,o,a),r=this.frontMat.uniforms;if((i.duel||i.mana)&&this.setProofSurface((i.duel??i.mana).process,!1),o==="clow_parchment")i.foilMode>=6&&!r.uBookPlate.value&&(r.uBookPlate.value=Xa(t.id,i.craftVariant===1)),r.uFoilMode.value=i.foilMode;else if(i.print&&this.record.parallel!==t.parallel){let s=Vt(r.uArtMap.value,i.foilMode,i,void 0,this.dims.width/this.dims.height);for(let n of["uFoilMode","uPress","uWindow","uSurface","uAccent","uModern","uModernWindow","uOriginalStock"])s.uniforms[n]&&r[n]&&(r[n].value=s.uniforms[n].value);if(i.epoch&&(r.uPress.value.y===6||this.record.parallel==="reverse"||t.parallel==="reverse")){let n=Ot(t,i.print.process);r.uBookPlate.value?.dispose(),r.uBookPlate.value=n?.texture??null,r.uPaper.value.y=n?1:0,r.uPaper.value.w=n?.scene??0}r.uPaper.value.x=i.print.type,s.dispose()}this.record=t,this.applyEdition(t)}get frontTexture(){return this.frontMat.uniforms.uArtMap.value}setFrontTexture(t){this.proofRevision++,this.frontMat.uniforms.uArtMap.value=t,this.frontMat.needsUpdate=!1,this.ownedArtTex&&this.ownedArtTex!==t&&(this.ownedArtTex.dispose(),this.ownedArtTex=null)}dispose(){this.setSlab(void 0),this.frontMat.uniforms.uBookPlate.value?.dispose(),this.frontMat.dispose(),this.backMat.dispose(),this.edgeMat.dispose(),this.ownedArtTex&&this.ownedArtTex.dispose(),this.shadowMesh.geometry.dispose(),this.shadowMesh.material.dispose()}};var b1={calm:"pilot_rift_calm",mind:"pilot_rift_mind",body:"pilot_rift_body",order:"pilot_rift_order",fury:"pilot_rift_fury",chaos:"pilot_rift_chaos"};function On(e){return Object.prototype.hasOwnProperty.call(b1,e)}function Ye(e){let t=/\[domain:([a-z]+),(\d+)\]$/.exec(e);if(!t)return;let a=t[1];if(a&&On(a))return{element:b1[a],seed:Number(t[2])}}var Wn={thunder:"pilot_pair_thunder",verdict:"pilot_pair_verdict",breath:"pilot_pair_breath",focus:"pilot_pair_focus",gravity:"pilot_pair_gravity",lotus:"pilot_pair_lotus",dew:"pilot_pair_dew",rift:"pilot_pair_rift",vow:"pilot_pair_vow"};function Kt(e){let t=/\[pair:(dew|rift|vow|focus|gravity|lotus|thunder|verdict|breath),(\d+)\]$/.exec(e);if(t)return{element:Wn[t[1]],seed:Number(t[2])}}var y1={pilot_rift_calm:"#61F1BC",pilot_rift_mind:"#67CFFF",pilot_rift_body:"#F78429",pilot_rift_order:"#FFDD81",pilot_rift_fury:"#FF5A36",pilot_rift_chaos:"#B97AFC",pilot_pair_thunder:"#80CFFF",pilot_pair_verdict:"#FF7543",pilot_pair_breath:"#B9F286",pilot_pair_focus:"#FF9065",pilot_pair_gravity:"#C299FF",pilot_pair_lotus:"#FFDF99",pilot_pair_dew:"#71E7F5",pilot_pair_rift:"#FF806C",pilot_pair_vow:"#FFCB73"};var x1=`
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
`;var Zt=class{constructor(t){this.urls=t;v(this,"ready",new Map);v(this,"pending",new Map);v(this,"current")}select(t){this.current=t}get(t){return this.ready.get(t)}load(t){let a=this.get(t);if(a)return Promise.resolve(a);let o=this.pending.get(t);if(o)return o;let i=new Image;i.crossOrigin="anonymous",i.decoding="async";let s=new Promise((n,l)=>{i.onload=()=>{i.decode?i.decode().then(n,n):n()},i.onerror=l}).then(()=>{if(this.pending.get(t)!==s)throw new Error("Room unloaded");let n=new Eo(i);if(n.colorSpace=Co,n.anisotropy=2,n.needsUpdate=!0,this.ready.size>=2){for(let[l,c]of this.ready)if(l!==this.current){this.ready.delete(l),c.dispose();break}}return this.ready.set(t,n),n}).finally(()=>{this.pending.get(t)===s&&this.pending.delete(t)});return this.pending.set(t,s),i.src=this.urls[t],s}clear(){this.current=void 0,this.pending.clear();for(let t of this.ready.values())t.dispose();this.ready.clear()}};var Ja=["pilot_aether","pilot_land","pilot_space","pilot_ring","pilot_ignite","pilot_ignite","pilot_ignite","pilot_charge","pilot_seal","pilot_azure","pilot_ruby"],ht=/\[forge:(10|[0-9]),(\d+),(\d+)\]$/;var k1={variants:["mtg.relic~c2339ac3b8","mtg.relic~04ddcefb3f","mtg.relic~66a0412b87","mtg.relic~0e2a5f6a42","mtg.relic~f48223791d","mtg.relic~8496b6872e","mtg.relic~c0e97ef039","mtg.relic~7b662ebf0f","mtg.relic~b49b4ce92f","mtg.relic~4e83c55bdf","mtg.relic~bdb3cfd918","mtg.relic~9f2a73b84d","mtg.relic~343fd6c92f","mtg.relic~17deb7c0c7","mtg.relic~e184411013","mtg.relic~db64c49ab8","mtg.relic~cc38fd78df","mtg.relic~54a165b5b4","mtg.relic~be60a054cc","mtg.relic~4d6308bad4","mtg.relic~8a4c9543fe","mtg.relic~fc4ee21ce5","mtg.gear~fb64a18a0b","mtg.engine~ad7304b35e","mtg.engine~9c348686fb"],prints:{"blb-243":"3,0,4110791/1/1","blb-244":"6,32,1804346/1/16","blb-245":"6,0,3533873/1/21","blb-246":"6,16,8006746/2/17","blb-247":"6,0,1439030/2/11","blb-248":"7,0,5350201/2/22","blb-249":"7,48,4430719/2/22","blb-250":"8,0,658642/2/24","blb-251":"3,0,7065179/1/4","blb-395":"7,48,6433290/3/22","fin-252":"8,16,2331221/1/23","fin-253":"7,0,7265739/4/22","fin-254":"6,0,7307596/1/14","fin-255":"7,48,6102352/4/22","fin-256":"6,32,4995786/2/20","fin-257":"7,48,3309742/3/22","fin-258":"7,0,39115/3/22","fin-259":"6,32,1582319/1/14","fin-260":"3,0,7337869/1/1","fin-261":"7,0,6610941/2/22","fin-262":"6,0,4180607/1/13","fin-263":"3,0,4143155/1/10","fin-264":"7,48,5997369/3/22","fin-265":"7,0,7527853/1/22","fin-266":"3,0,3531504/2/1","fin-267":"8,0,1557707/3/23","fin-268":"3,0,3234386/2/0","fin-269":"6,48,2781459/2/11","fin-270":"6,16,5209383/1/16","fin-350":"7,0,7265739/4/22","fin-351":"7,48,6102352/4/22","fin-352":"7,48,3309742/4/22","fin-353":"7,48,5997369/4/22","fin-562":"7,0,344370/3/22","fin-563":"7,0,2221507/3/22","isd-216":"7,0,2027438/1/22","isd-217":"7,48,285596/2/22","isd-218":"6,0,6963760/2/18","isd-219":"7,32,8128056/1/22","isd-220":"3,0,2922682/3/2","isd-221":"7,32,5395273/2/22","isd-222":"3,0,4799190/2/3","isd-223":"3,0,3951310/2/2","isd-224":"6,0,6237490/1/13","isd-225":"6,0,6083941/2/12","isd-226":"6,16,8359822/4/15","isd-227":"7,0,7656408/2/22","isd-228":"3,32,5473340/3/1","isd-229":"7,32,4769551/2/22","isd-230":"3,0,7884204/1/1","isd-231":"7,0,2802516/3/22","isd-232":"7,0,1971144/2/22","isd-233":"7,48,7406360/2/22","isd-234":"6,48,1151533/1/16","isd-235":"7,48,7148971/2/22","isd-236":"4,32,4567142/3/13","isd-237":"7,0,4542643/1/22","lea-230":"6,0,5979394/3/19","lea-231":"5,0,5172975/2/17","lea-233":"6,0,7954217/2/19","lea-234":"4,48,7872871/2/11","lea-235":"6,0,5362978/4/13","lea-236":"3,0,4738619/3/0","lea-237":"6,0,74847/2/13","lea-238":"6,0,4525413/2/19","lea-239":"4,0,1884560/2/12","lea-240":"6,0,4691018/3/15","lea-241":"6,0,3530810/3/19","lea-242":"6,0,5438231/3/13","lea-243":"6,48,7851661/3/19","lea-244":"6,0,1854887/3/13","lea-245":"4,32,1816665/2/13","lea-246":"6,0,5333400/3/13","lea-247":"6,0,1877227/3/17","lea-248":"6,0,5588223/2/13","lea-249":"6,0,1386619/3/19","lea-250":"6,0,1566641/2/12","lea-251":"6,32,2876788/2/12","lea-252":"6,0,198871/3/19","lea-253":"6,0,326197/2/13","lea-254":"6,16,7464045/3/14","lea-255":"3,0,4499581/2/1","lea-256":"6,0,6428218/3/13","lea-257":"6,16,666994/2/13","lea-258":"3,16,6628051/2/1","lea-260":"6,0,1796907/3/17","lea-261":"4,21,4382941/4/11","lea-262":"4,19,6347051/4/11","lea-263":"4,17,5250659/4/11","lea-264":"4,20,2747782/4/11","lea-266":"6,0,3420407/3/13","lea-267":"3,0,2695520/2/1","lea-268":"6,0,388708/2/19","lea-269":"5,0,7410048/2/11","lea-270":"6,0,1979017/2/12","lea-271":"4,32,7369551/3/13","lea-272":"6,0,6545084/3/18","lea-273":"6,0,4019621/2/12","lea-274":"6,0,5702112/4/17","lea-275":"6,0,5744399/3/17","lea-276":"6,0,2170441/2/12","ltr-0":"6,48,1937411/4/15","ltr-236":"7,48,550054/4/22","ltr-237":"7,48,5785925/2/22","ltr-238":"6,32,6895297/2/15","ltr-239":"7,48,8194946/4/22","ltr-240":"6,0,6322905/3/18","ltr-241":"6,0,4990128/3/13","ltr-242":"5,0,8367419/1/11","ltr-243":"6,32,7855325/1/14","ltr-244":"4,32,7814500/2/14","ltr-245":"7,32,3250777/3/22","ltr-246":"6,48,1937411/4/15","ltr-247":"4,32,5655139/4/15","ltr-248":"4,0,1292685/3/14","ltr-249":"3,0,3220642/1/4","ltr-250":"7,48,4761557/3/22","ltr-251":"6,0,5504026/2/20","ltr-252":"5,0,2235476/1/14","ltr-298":"7,32,5985768/3/22","ltr-398":"7,32,134625/4/22","ltr-400":"5,0,2235476/2/14","ltr-409":"7,48,4761557/4/22","ltr-451":"6,48,1937411/4/15","ltr-746":"7,48,550054/4/22","ltr-747":"7,48,8194946/4/22","ltr-748":"6,48,1937411/4/15","ltr-749":"4,32,5655139/4/15","mh3-120":"3,0,2617715/2/1","mh3-209":"6,0,4950/3/13","mh3-210":"6,0,5285922/2/15","mh3-211":"5,0,2232217/2/11","mh3-212":"6,0,2392781/2/14","mh3-213":"6,0,1099685/3/17","mh3-291":"5,21,1245702/3/13","mh3-292":"5,19,6503077/3/13","mh3-293":"3,32,6557462/2/1","mh3-294":"5,17,1034240/3/13","mh3-295":"5,20,1462415/3/13","mh3-296":"5,18,4729472/3/13","mh3-297":"6,0,4398596/3/13","mh3-298":"5,0,6411920/2/11","mh3-345":"5,21,1245702/4/13","mh3-346":"5,19,6503077/4/13","mh3-347":"5,17,1034240/4/13","mh3-348":"5,20,1462415/4/13","mh3-349":"5,18,4729472/4/13","mtg:2X2:298:en::":"5,0,51969/3/15","mtg:2X2:299:en::":"7,48,439081/3/22","mtg:2X2:300:en::":"7,0,4802763/2/22","mtg:2X2:301:en::":"5,0,8282613/2/11","mtg:2X2:302:en::":"7,0,641037/3/22","mtg:2X2:303:en::":"6,0,7792997/4/13","mtg:2X2:304:en::":"7,32,996370/3/22","mtg:2X2:305:en::":"6,0,6849410/2/13","mtg:2X2:306:en::":"5,4,6035378/2/13","mtg:2X2:307:en::":"7,0,655619/2/22","mtg:2X2:309:en::":"7,0,4899409/3/22","mtg:2X2:310:en::":"6,0,2727284/3/13","mtg:2X2:311:en::":"5,0,5411478/3/16","mtg:2X2:312:en::":"6,0,6187742/3/13","mtg:2X2:313:en::":"6,0,8076602/3/21","mtg:2X2:314:en::":"6,0,8175549/3/14","mtg:2X2:315:en::":"6,0,1567531/3/13","mtg:2X2:316:en::":"6,48,1151533/1/16","mtg:2X2:317:en::":"6,0,1936359/3/13","mtg:2X2:391:en::":"5,0,51969/3/15","mtg:2X2:392:en::":"7,48,439081/3/22","mtg:2X2:393:en::":"6,0,7792997/4/13","mtg:2X2:395:en::":"6,0,2727284/3/13","mtg:2X2:396:en::":"5,0,5411478/3/16","mtg:2X2:397:en::":"6,0,6187742/3/13","mtg:2X2:398:en::":"6,0,8175549/3/14","mtg:2X2:399:en::":"6,0,1936359/3/13","mtg:2X2:555:en::":"5,0,51969/3/15","mtg:2X2:556:en::":"7,48,439081/3/22","mtg:2X2:557:en::":"7,0,641037/3/22","mtg:2X2:558:en::":"6,0,7792997/4/13","mtg:2X2:559:en::":"7,32,996370/3/22","mtg:2X2:561:en::":"7,0,4899409/3/22","mtg:2X2:562:en::":"6,0,2727284/3/13","mtg:2X2:563:en::":"5,0,5411478/3/16","mtg:2X2:564:en::":"6,0,6187742/3/13","mtg:2X2:565:en::":"6,0,8076602/3/21","mtg:2X2:566:en::":"6,0,8175549/3/14","mtg:2X2:567:en::":"6,0,1567531/3/13","mtg:2X2:568:en::":"6,0,1936359/3/13","mtg:LTR:375:en::":"7,48,550054/4/22","mtg:LTR:376:en::":"7,48,8194946/4/22","mtg:LTR:377:en::":"6,0,6322905/3/18","mtg:LTR:378:en::":"6,0,4990128/3/13","mtg:LTR:379:en::":"7,32,3250777/3/22","mtg:LTR:380:en::":"6,48,1937411/4/15","mtg:LTR:381:en::":"4,32,5655139/4/15","mtg:LTR:382:en::":"4,0,1292685/3/14","mtg:LTR:397:en::":"7,32,5985768/3/22","mtg:LTR:687:en::":"7,48,550054/4/22","mtg:LTR:688:en::":"7,48,5785925/2/22","mtg:LTR:689:en::":"6,32,6895297/2/15","mtg:LTR:690:en::":"7,48,8194946/4/22","mtg:LTR:691:en::":"6,0,6322905/3/18","mtg:LTR:692:en::":"6,0,4990128/3/13","mtg:LTR:693:en::":"5,0,8367419/1/11","mtg:LTR:694:en::":"6,32,7855325/1/14","mtg:LTR:695:en::":"4,32,7814500/2/14","mtg:LTR:696:en::":"7,32,3250777/3/22","mtg:LTR:697:en::":"6,48,1937411/4/15","mtg:LTR:698:en::":"4,32,5655139/4/15","mtg:LTR:699:en::":"4,0,1292685/3/14","mtg:LTR:700:en::":"3,0,3220642/1/4","mtg:LTR:701:en::":"7,48,4761557/3/22","mtg:LTR:702:en::":"6,0,5504026/2/20","mtg:LTR:703:en::":"5,0,2235476/1/14","mtg:LTR:746z:en::":"7,48,550054/4/22","mtg:LTR:747z:en::":"7,48,8194946/4/22","mtg:LTR:748z:en::":"6,48,1937411/4/15","mtg:LTR:749z:en::":"4,32,5655139/4/15","mtg:LTR:786:en::":"7,48,550054/4/22","mtg:LTR:787:en::":"7,48,8194946/4/22","mtg:LTR:788:en::":"6,0,6322905/3/18","mtg:LTR:789:en::":"6,0,4990128/3/13","mtg:LTR:790:en::":"7,32,3250777/3/22","mtg:LTR:791:en::":"6,48,1937411/4/15","mtg:LTR:792:en::":"4,32,5655139/4/15","mtg:LTR:793:en::":"4,0,1292685/3/14","mtg:MH3:461:en::":"6,0,4950/3/13","mtg:MH3:462:en::":"6,0,1099685/3/17","mtg:MH3:519:en::":"5,0,2232217/2/11","mtg:NEO:496:en::":"7,0,2859898/3/22","mtg:NEO:497:en::":"8,32,6385279/3/23","mtg:NEO:498:en::":"4,32,4758091/3/13","mtg:NEO:499:en::":"8,32,5190405/3/23","mtg:NEO:500:en::":"8,16,3486316/3/23","mtg:RAV:254:en::":"6,0,5033411/3/15","mtg:RAV:255:en::":"5,32,1577136/1/11","mtg:RAV:256:en::":"6,0,5073917/3/20","mtg:RAV:257:en::":"6,0,8229149/4/13","mtg:RAV:258:en::":"6,0,704614/3/13","mtg:RAV:259:en::":"6,0,5929443/2/13","mtg:RAV:260:en::":"5,32,4103142/1/11","mtg:RAV:261:en::":"3,0,3815950/2/1","mtg:RAV:262:en::":"5,32,4056585/1/11","mtg:RAV:263:en::":"7,48,64429/2/22","mtg:RAV:264:en::":"3,0,1794734/2/1","mtg:RAV:265:en::":"3,0,7090495/2/1","mtg:RAV:266:en::":"3,32,1944049/3/1","mtg:RAV:267:en::":"7,32,784114/3/22","mtg:RAV:268:en::":"7,32,1719524/2/22","mtg:RAV:269:en::":"6,0,7734640/3/15","mtg:RAV:270:en::":"5,32,2980242/1/11","mtg:RAV:271:en::":"5,0,5950704/2/13","mtg:RAV:272:en::":"7,0,514442/3/22","mtg:RAV:273:en::":"4,48,1239513/1/14","mtg:RAV:274:en::":"6,0,4461221/2/16","mtg:ROE:215:en::":"6,32,4459091/3/14","mtg:ROE:216:en::":"5,0,1268542/2/14","mtg:ROE:217:en::":"3,0,7477091/2/9","mtg:ROE:218:en::":"7,0,3500206/3/22","mtg:ROE:219:en::":"6,0,3769224/3/13","mtg:ROE:220:en::":"7,48,4897292/2/22","mtg:ROE:221:en::":"7,48,6559875/2/22","mtg:ROE:222:en::":"4,48,4724337/1/14","mtg:ROE:223:en::":"3,16,7874185/1/1","mtg:ROE:224:en::":"3,0,498997/2/1","mtg:ROE:225:en::":"6,0,6518899/3/15","mtg:ROE:226:en::":"7,0,808757/2/22","mtg:STX:251:en::":"3,32,4157246/1/1","mtg:STX:252:en::":"3,0,6818687/1/8","mtg:STX:253:en::":"3,0,5098452/3/6","mtg:STX:254:en::":"3,0,1461268/1/1","mtg:STX:255:en::":"3,16,4831901/1/1","mtg:STX:256:en::":"6,0,5595573/1/14","mtg:STX:257:en::":"3,0,3952235/2/1","mtg:STX:258:en::":"5,0,1995447/2/15","mtg:STX:259:en::":"6,0,1714514/3/15","mtg:STX:260:en::":"7,0,7235046/2/22","mtg:STX:261:en::":"7,32,2362782/2/22","mtg:STX:357:en::":"3,0,5098452/3/6","mtg:STX:358:en::":"6,0,1714514/3/15","mtg:USG:286:en::":"6,16,1131615/3/15","mtg:USG:287:en::":"3,0,7239523/2/4","mtg:USG:288:en::":"6,0,4095058/3/13","mtg:USG:289:en::":"6,0,1388276/3/21","mtg:USG:290:en::":"6,0,633498/2/16","mtg:USG:291:en::":"3,0,7055731/3/10","mtg:USG:292:en::":"4,0,7187259/2/16","mtg:USG:293:en::":"6,0,2754637/2/15","mtg:USG:294:en::":"6,0,7968708/2/17","mtg:USG:295:en::":"6,0,3126290/3/13","mtg:USG:296:en::":"6,0,5591639/3/14","mtg:USG:297:en::":"3,0,6302794/2/1","mtg:USG:298:en::":"3,0,6041203/4/1","mtg:USG:299:en::":"6,0,6059414/3/13","mtg:USG:300:en::":"5,0,5789374/3/15","mtg:USG:301:en::":"6,0,5766758/3/18","mtg:USG:302:en::":"6,0,5947401/3/13","mtg:USG:303:en::":"3,16,2874776/2/1","mtg:USG:304:en::":"6,0,8246893/3/13","mtg:USG:305:en::":"3,0,3009767/3/3","mtg:USG:306:en::":"6,0,1871383/3/18","mtg:USG:307:en::":"6,0,5141154/2/16","mtg:USG:308:en::":"6,0,7981000/3/19","mtg:USG:309:en::":"6,0,6718625/4/15","mtg:USG:310:en::":"6,0,7226312/3/13","mtg:USG:311:en::":"5,0,5691804/2/11","mtg:USG:312:en::":"6,0,3727992/3/12","mtg:USG:313:en::":"6,0,3555157/2/19","mtg:USG:314:en::":"5,0,4185912/2/17","mtg:USG:315:en::":"3,16,2845528/2/1","mtg:USG:316:en::":"6,0,8315863/3/13","mtg:USG:317:en::":"3,0,2130635/2/1","mtg:USG:318:en::":"5,0,6411920/2/11","mtg:WAR:237:en::":"5,4,6035378/2/13","mtg:WAR:238:en::":"6,0,4251230/2/12","mtg:WAR:239:en::":"4,0,4344814/1/14","mtg:WAR:240:en::":"3,0,6958985/1/0","mtg:WAR:241:en::":"4,48,2942499/1/11","mtg:WAR:242:en::":"3,0,2645938/1/4","mtg:WAR:243:en::":"3,32,3120216/1/1","mtg:WOE:242:en::":"6,32,2511767/4/15","mtg:WOE:243:en::":"6,32,6549561/1/14","mtg:WOE:244:en::":"5,0,4924642/2/16","mtg:WOE:245:en::":"6,32,7416033/2/17","mtg:WOE:246:en::":"3,0,1331365/1/9","mtg:WOE:247:en::":"6,0,2723757/3/14","mtg:WOE:248:en::":"5,0,4842030/3/11","mtg:WOE:249:en::":"4,48,4724337/1/14","mtg:WOE:250:en::":"3,0,4172624/1/4","mtg:WOE:251:en::":"6,0,1978659/2/20","mtg:WOE:252:en::":"3,0,996878/3/0","mtg:WOE:253:en::":"6,32,1282236/2/19","mtg:WOE:366:en::":"6,32,2511767/4/15","mtg:WOE:367:en::":"6,0,2723757/3/14","mtg:WOE:368:en::":"5,0,4842030/3/11","mtg:WOE:369:en::":"3,0,996878/3/0","neo-239":"3,0,6183407/1/4","neo-240":"7,0,1798519/2/22","neo-241":"8,0,2425325/1/23","neo-242":"3,32,5554908/2/5","neo-243":"3,0,2123833/2/6","neo-244":"3,0,4934137/1/0","neo-245":"7,0,2859898/3/22","neo-246":"6,0,6495689/1/15","neo-247":"8,16,5809681/2/23","neo-248":"3,0,6934449/1/0","neo-249":"8,32,6385279/3/23","neo-250":"4,32,4758091/3/13","neo-251":"5,0,6197592/1/17","neo-252":"7,0,6360210/1/22","neo-253":"3,0,2833236/1/5","neo-254":"3,0,509990/2/0","neo-255":"8,32,5190405/3/23","neo-256":"3,0,3239113/2/1","neo-257":"3,0,4061131/2/1","neo-258":"3,0,3309726/1/7","neo-259":"3,0,3659143/1/8","neo-260":"8,16,3486316/3/23","neo-261":"8,32,4415760/1/23","neo-262":"3,0,3975305/2/0","neo-263":"3,0,2722314/2/3","neo-401":"7,0,2859898/4/22","neo-402":"8,32,6385279/4/23","neo-403":"4,32,4758091/4/13","neo-404":"8,32,5190405/4/23","neo-405":"8,16,3486316/4/23","tdm-238":"5,32,1284002/2/18","tdm-239":"3,32,2086305/1/1","tdm-240":"7,48,900774/3/22","tdm-241":"4,0,4568321/1/15","tdm-242":"3,0,6419190/1/8","tdm-243":"3,0,1902749/1/1","tdm-244":"5,32,5079840/2/18","tdm-245":"5,32,5010749/2/18","tdm-246":"4,52,5839983/4/11","tdm-247":"5,32,710697/2/18","tdm-248":"5,32,7821480/2/18","tdm-249":"3,0,5827045/1/9","tdm-323":"3,32,2086305/2/1","tdm-324":"7,48,900774/4/22","tdm-325":"4,52,5839983/4/11","tdm-419":"4,52,5839983/4/11"}};var mt=/\[relic:([0-8]),([0-9]{1,2}),(\d+)\]$/,$n=[{element:"pilot_lotus",variant:"mtg.relic~cc38fd78df",seed:1792645,prints:["lea-232"]},{element:"pilot_sapphire",variant:"mtg.relic~9f2a73b84d",seed:3092825,prints:["lea-265"]},{element:"pilot_vault",variant:"mtg.relic~54a165b5b4",seed:6772491,prints:["lea-259","mtg:2X2:308:en::","mtg:2X2:394:en::","mtg:2X2:560:en::"]}],jt=["pilot_lotus","pilot_sapphire","pilot_vault","pilot_anima","pilot_facet","pilot_reserve","pilot_unseal","pilot_armour","pilot_drive"],Kn=k1.prints,N5=new Map(Object.entries(Kn).map(([e,t])=>[e,jt[Number(t[0])]])),Zn=new Map;$n.forEach((e,t)=>e.prints.forEach(a=>Zn.set(a,t)));var Xt=/\[poly:([0-4]),(\d+),(\d+)\]$/,Yt=[{element:"pilot_confluence",variant:"mtg.quad~96658e0f47",motion:0,seed:2167931,prints:["ltr-192","ltr-317","ltr-434","ltr-741","mtg:LTR:643:en::","mtg:LTR:741z:en::","mtg:LTR:809:en::"]},{element:"pilot_sundering",variant:"mtg.five~f7b491beec",motion:9,seed:5234432,prints:["mtg:2X2:192:en::","mtg:2X2:481:en::"]},{element:"pilot_skycoil",variant:"mtg.five~1f30264969",motion:5,seed:3864991,prints:["tdm-174","tdm-309"]},{element:"pilot_songflight",variant:"mtg.five~baa527dd2d",motion:0,seed:1884937,prints:["ltr-234","ltr-331","ltr-745","mtg:LTR:685:en::","mtg:LTR:745z:en::","mtg:LTR:823:en::"]},{element:"pilot_conduit",variant:"mtg.five~e46f54a8cd",motion:1,seed:5782064,prints:["mtg:WAR:208:en::"]}],jn=new Map;Yt.forEach((e,t)=>e.prints.forEach(a=>jn.set(a,t)));var eo=["pilot_wur","pilot_ubg","pilot_wbr","pilot_wbg","pilot_urg","pilot_wub","pilot_ubr","pilot_wrg","pilot_brg","pilot_wug"],Jt=/\[triad:(\d),(\d+),(\d+)\]$/;var to={fly:["lea-186","lea-189","lea-215","mtg:NEO:478:en::","mtg:RAV:153:en::","mtg:USG:259:en::","neo-200","neo-411"],tree:["isd-191","lea-203","ltr-162","ltr-166","ltr-169","ltr-183","ltr-415","ltr-419","mh3-169","mh3-370","mtg:LTR:613:en::","mtg:LTR:617:en::","mtg:LTR:620:en::","mtg:LTR:634:en::","mtg:MH3:430:en::","mtg:MH3:484:en::","mtg:STX:133:en::","mtg:STX:319:en::","mtg:USG:238:en::","mtg:USG:245:en::","mtg:USG:278:en::","mtg:WOE:322:en::","mtg:WOE:374:en::"]};var lp=new Set(to.fly),np=new Set(to.tree);var T1=["pilot_blue","pilot_red","pilot_white","pilot_black","pilot_green"];function Yn(e){return Ja.some(t=>t===e)||e==="pilot_duet"||jt.some(t=>t===e)||Yt.some(t=>t.element===e)||eo.some(t=>t===e)||T1.some(t=>t===e)}var Jn=["pilot_duet","pilot_tamer","pilot_refract"];var e2=["pilot_duel_light","pilot_duel_dark","pilot_duel_earth","pilot_duel_water","pilot_duel_wind","pilot_duel_fire"];function Je(e){let t=Ye(e)??Kt(e);if(t)return t.element;let a=/\[arrival:([0-5]),\d+\]$/.exec(e);if(a)return e2[Number(a[1])];let o=ht.exec(e);if(o)return Ja[Number(o[1])];let i=mt.exec(e);if(i)return jt[Number(i[1])];let r=Xt.exec(e);if(r)return Yt[Number(r[1])]?.element;let s=Jt.exec(e);if(s)return eo[Number(s[1])];let n=/\[mono:([0-4]),\d+,\d+,\d+\]$/.exec(e);if(n)return T1[Number(n[1])];let l=/\[field:([012]),\d+,-?\d+,\d+\]$/.exec(e);return l?Jn[Number(l[1])]:void 0}function S1(e,t){let a=Je(e);if(a)return t!=="T1"?0:a.startsWith("pilot_duel_")||a.startsWith("pilot_rift_")||a.startsWith("pilot_pair_")||Yn(a)?9:a==="pilot_tamer"?10:11}var U={W:[.44,.34,.18],U:[.035,.22,.45],B:[.19,.066,.28],R:[.48,.105,.04],G:[.036,.31,.14]},t2=["WU","WB","WR","WG","UB","UR","UG","BR","BG","RG"],w1={fury:[.57,.091,.036],calm:[.035,.37,.184],mind:[.031,.24,.51],body:[.54,.218,.038],order:[.51,.37,.095],chaos:[.32,.074,.52],hex:[.17,.21,.26]};function R1(e){if(e.includes("[origin:rb]")){if(e.includes("[domain:body,"))return[[.26,.053,.019],[.65,.193,.038]];if(e.includes("[domain:order,"))return[[.65,.51,.21],[.15,.21,.34]];let[r,s]=je(e);if(r)return[w1[r.key],w1[(s??r).key]]}let t=Je(e);if(t==="pilot_duel_light")return[[.26,.31,.42],[.56,.365,.133]];if(t==="pilot_duel_dark")return[[.099,.045,.218],[.28,.041,.139]];if(t==="pilot_duel_earth")return[[.25,.118,.047],[.49,.32,.148]];if(t==="pilot_duel_water")return[[.029,.127,.32],[.021,.332,.475]];if(t==="pilot_duel_wind")return[[.096,.365,.19],[.025,.255,.26]];if(t==="pilot_duel_fire")return[[.28,.034,.02],[.57,.157,.009]];let a=ht.exec(e);if(a){let r=Number(a[2]),s=l=>[U.W,U.U,U.B,U.R,U.G][l-1];if(t==="pilot_land"){let l=s(Number(a[2][0])),c=s(r%10);return[l??[.19,.23,.21],c??[.33,.24,.156]]}if(t==="pilot_space"||t==="pilot_aether")return[[.17,.21,.26],[.24,.21,.27]];if(t==="pilot_ring")return[U.W,U.B];let n=s(r%16);return[n??[.28,.165,.067],n??[.099,.165,.227]]}if(e.includes("[extract] [poly:"))return[[.092,.169,.315],[.31,.106,.202]];if(t==="pilot_lotus")return[[.23,.062,.321],[.064,.29,.268]];if(t==="pilot_sapphire")return[[.019,.125,.441],[.068,.354,.496]];if(t==="pilot_vault")return[[.399,.204,.086],[.136,.142,.186]];let o=mt.exec(e);if(o){let r=Number(o[2])%16,s=["","WW","UU","BB","RR","GG"][r];return s?[U[s[0]],U[s[1]]]:[[.28,.165,.067],[.099,.165,.227]]}if(t==="pilot_confluence")return[[.085,.261,.268],[.372,.217,.09]];if(t==="pilot_sundering")return[[.272,.094,.231],[.188,.124,.349]];if(t==="pilot_skycoil")return[[.147,.155,.416],[.042,.312,.306]];if(t==="pilot_songflight")return[[.046,.279,.218],[.391,.271,.052]];if(t==="pilot_conduit")return[[.076,.183,.454],[.463,.072,.043]];if(t==="pilot_wur")return[[.285,.299,.285],[.302,.123,.194]];if(t==="pilot_ubg")return[[.074,.157,.408],[.082,.237,.182]];if(t==="pilot_wbr")return[[.374,.136,.099],[.26,.075,.119]];if(t==="pilot_wbg")return[[.29,.245,.116],[.061,.21,.133]];if(t==="pilot_urg")return[[.052,.32,.284],[.247,.123,.254]];if(t==="pilot_wub")return[[.173,.236,.367],[.068,.071,.162]];if(t==="pilot_ubr")return[[.31,.068,.077],[.054,.098,.253]];if(t==="pilot_wrg")return[[.47,.247,.109],[.121,.291,.089]];if(t==="pilot_brg")return[[.042,.209,.089],[.335,.071,.033]];if(t==="pilot_wug")return[[.164,.356,.365],[.103,.273,.153]];if(t==="pilot_blue")return[U.U,U.U];if(t==="pilot_white")return[U.W,U.W];if(t==="pilot_black")return[U.B,U.B];if(t==="pilot_green")return[U.G,U.G];if(t==="pilot_red")return[U.R,U.R];let i=t2[Number(/\[field:0,(\d+),/.exec(e)?.[1])]??"WU";return[U[i[0]],U[i[1]]]}var a2=/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/;function ao(e,t){return/赤红|红莲|战斗暴龙|火|crimson|gallant|\bred\b/.test(e)?{primary:"#FF542E",crest:"#FFC95C",isDual:!1,isRetro:t}:/苍蓝|加布|钢铁加鲁鲁|蓝|\bblue\b|garuru/.test(e)?{primary:"#2ED8FF",crest:"#FFE082",isDual:!1,isRetro:t}:/圣黄|天使|天女|巴达|\byellow\b|seraph|angel/.test(e)?{primary:"#FFD644",crest:"#FFF4C2",isDual:!1,isRetro:t}:/暗紫|吸血|堕落|紫|\bpurple\b|lilith|beelze/.test(e)?{primary:"#B25CFF",crest:"#F4A2FF",isDual:!1,isRetro:t}:/翠绿|比多|虫|绿|\bgreen\b|hercules|terrier/.test(e)?{primary:"#2CE882",crest:"#B8FFE0",isDual:!1,isRetro:t}:/玄黑|机械|无限|暗黑|黑|\bblack\b|machinedra|alpha/.test(e)?{primary:"#9FB2C8",crest:"#F4CC60",isDual:!1,isRetro:t}:/圣白|奥米加|皇骑|\bwhite\b|omnimon/.test(e)?{primary:"#D8EEFF",crest:"#FFF5CC",isDual:!1,isRetro:t}:null}function L1(e){for(let t of e.toLowerCase().split("\xB7")){let a=t.trim();if(a2.test(a))return a}return null}function gt(e,t,a){let o=a?2:t?1:0,i=e.isDual?e.crest:t?"#FFE97D":a?"#7CF7FF":e.crest;return{...e,crest:i,isAce:t,isXAntibody:a,ritualVariant:o}}function vt(e=""){let t=e.toLowerCase(),a=/ex01|classic collection|复古|初代/i.test(t),o=/\bace\b/i.test(t),i=/x抗体|\bx[\s-]*antibody\b/i.test(t),r=L1(t);if(r){let n=r.split("/").map(c=>c.trim()).filter(Boolean),l=ao(n[0]??r,a);if(l){let c=n[1]?ao(n[1],a):null;return c&&c.primary!==l.primary?gt({primary:l.primary,crest:c.primary,secondary:c.primary,isDual:!0,isRetro:a},o,i):gt(l,o,i)}}let s=ao(t,a);return gt(s||(a?{primary:"#44F29E",crest:"#C8FFE4",isDual:!1,isRetro:!0}:{primary:"#2ED8FF",crest:"#FFE082",isDual:!1,isRetro:!1}),o,i)}function C1(e=""){let t=L1(e);if(!t)return null;let a=(t.split("/")[0]??t).trim();return a.includes("\u8D64\u7EA2")?1:a.includes("\u82CD\u84DD")?2:a.includes("\u6697\u7D2B")?4:a.includes("\u7FE0\u7EFF")?5:a.includes("\u5723\u9EC4")||a.includes("\u5723\u767D")?6:a.includes("\u7384\u9ED1")?8:null}var o2={0:"./assets/backdrops/pokemon.webp?v=403",1:"./assets/backdrops/clow.webp?v=403",2:"./assets/backdrops/sakura.webp?v=403",3:"./assets/backdrops/yugioh.webp?v=403",4:"./assets/backdrops/digimon.webp?v=403",5:"./assets/backdrops/mtg.webp?v=403",6:"./assets/backdrops/riftbound.webp"};function r2(e=""){let t=_e(e);if(t==="digivolve"||t==="digimon_option"||t==="digimon_tamer"||t==="digimon_fusion"){let a=C1(e);if(a!==null)return a}if(t==="mtg_mana"&&Ut(e)!==null)return 8;switch(t){case"fire":case"mtg_red_mountain":case"rb_fury":case"ygo_dark_dragon":return 1;case"water":case"ice":case"vortex":case"ygo_ritual":case"ygo_water":case"ygo_machine":case"ygo_link":case"digivolve":case"digimon_option":case"mtg_blue_arcane":case"rb_mind":return 2;case"lightning":return 3;case"void":case"psychic":case"darkness":case"sakura_dark":case"abyss":case"ygo_fusion":case"ygo_xyz":case"ygo_trap":case"mtg_mana":case"mtg_planeswalker":case"mtg_black_swamp":case"rb_chaos":return 4;case"grass":case"mtg_green_forest":case"rb_calm":case"wind":case"ygo_spell":case"ygo_pendulum":case"ygo_wind":return 5;case"light":case"earth":case"divine":case"pokemon_dragon":case"pokemon_trainer":case"ygo_warrior":case"sakura_hope":case"nameless":case"mtg_artifact":case"mtg_white_sanctuary":case"rb_order":case"digimon_fusion":case"digimon_tamer":case"prism":return 6;case"fighting":case"rb_body":return 7;case"steel":case"pokemon_metal":case"ygo_synchro":case"rb_hex":return 8;default:return 0}}var i2=`
  uniform int uTheme;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = uTheme < 0 ? vec4(position.xy * 2., .9999, 1.) : projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,s2=`
  precision highp float;

  uniform float uTime;
  uniform int uMode;
  uniform vec3 uDyeA,uDyeB;
  uniform float uRelief;
  ${x1}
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
`,oo=new j(new Uint8Array([8,12,23,255]),1,1);oo.needsUpdate=!0;var ea=class{constructor(t){v(this,"mesh");v(this,"mat");v(this,"zDepth");v(this,"art",new Zt(o2));v(this,"activeTheme",null);v(this,"targetIntensity",0);v(this,"currentIntensity",0);v(this,"climax",0);this.zDepth=t,this.mat=new q({vertexShader:i2,fragmentShader:s2,uniforms:{uTime:{value:0},uMode:{value:0},uRelief:{value:0},uDyeA:{value:new O},uDyeB:{value:new O},uTheme:{value:0},uIntensity:{value:0},uClimax:{value:0},uParallax:{value:new ae(0,0)},uAspect:{value:.5},uStormFlash:{value:0},uStrikeX:{value:0},uBackdropTex:{value:oo},uHasBackdrop:{value:0}},depthWrite:!1}),this.mesh=new E(new ne(1,1),this.mat),this.mesh.position.set(0,0,t),this.syncViewport(38,.5,7.6)}useTable(t){this.activeTheme=null,this.art.clear(),this.mat.uniforms.uTheme.value=-1,this.mat.uniforms.uBackdropTex.value=t,this.clearElement(!0)}syncViewport(t,a,o){let r=2*Math.max(1,o-this.zDepth)*Math.tan(G.degToRad(t*.5)),s=r*a;this.mesh.scale.set(s*1.06,r*1.06,1),this.mat.uniforms.uAspect.value=a}triggerForCard(t,a=""){let o=S1(a,t);if(o!==void 0){if(this.clearElement(!0),o===9){let[r,s]=R1(a);this.mat.uniforms.uRelief.value=Ye(a)&&!a.includes("[rift:256]")?1:0,this.mat.uniforms.uDyeA.value.fromArray(r),this.mat.uniforms.uDyeB.value.fromArray(s)}this.mat.uniforms.uMode.value=o,this.targetIntensity=o===0?0:.14;return}let i=r2(a);if(i===0){this.targetIntensity=0,this.climax=0;return}if(this.activeTheme===null&&(t==="T1"||t==="T2")){this.clearElement(!1);return}switch(this.mat.uniforms.uMode.value=i,t){case"T1":this.targetIntensity=.14,this.climax=0;break;case"T2":this.targetIntensity=.34,this.climax=.25;break;case"T3":this.targetIntensity=this.activeTheme===null?.44:.68,this.climax=.72;break;case"T4":this.targetIntensity=.95,this.climax=1;break}}get proofBackdropId(){return this.mat.uniforms.uBackdropTex.value?.id??-1}setTheme(t){this.activeTheme=t,this.art.select(t),this.mat.uniforms.uTheme.value=t;let a=this.art.get(t);if(a){this.mat.uniforms.uBackdropTex.value=a,this.mat.uniforms.uHasBackdrop.value=1;return}this.mat.uniforms.uBackdropTex.value=oo,this.mat.uniforms.uHasBackdrop.value=0,this.art.load(t).then(o=>{this.activeTheme===t&&this.art.get(t)===o&&(this.mat.uniforms.uBackdropTex.value=o,this.mat.uniforms.uHasBackdrop.value=1)}).catch(()=>{})}async ensureThemeLoaded(t=this.activeTheme??0){let a=this.art.get(t);if(a){this.activeTheme===t&&(this.mat.uniforms.uBackdropTex.value=a,this.mat.uniforms.uHasBackdrop.value=1);return}try{let o=await this.art.load(t);this.activeTheme===t&&this.art.get(t)===o&&(this.mat.uniforms.uBackdropTex.value=o,this.mat.uniforms.uHasBackdrop.value=1)}catch{}}clearElement(t=!1){this.targetIntensity=0,this.climax=0,t&&(this.currentIntensity=0,this.mat.uniforms.uIntensity.value=0,this.mat.uniforms.uRelief.value=0,this.mat.uniforms.uClimax.value=0,this.mat.uniforms.uMode.value=0)}setStormFlash(t,a){this.mat.uniforms.uStormFlash.value=t,this.mat.uniforms.uStrikeX.value=a}update(t,a,o,i){this.currentIntensity=G.lerp(this.currentIntensity,this.targetIntensity,Math.min(1,t*(this.activeTheme===null&&!this.targetIntensity?13:5))),this.climax>0&&(this.climax=Math.max(0,this.climax-t*1.25)),this.mat.uniforms.uTime.value=a,this.mat.uniforms.uIntensity.value=this.currentIntensity,this.mat.uniforms.uClimax.value=this.climax,this.mat.uniforms.uParallax.value.set(o,i)}dispose(){this.activeTheme=null,this.art.clear(),this.mesh.geometry.dispose(),this.mat.dispose()}};function E1({element:e,hint:t}){return e==="pilot_land"&&t.includes("[forge:1,")}var ta=class{constructor(){v(this,"held");v(this,"weight");v(this,"hidden",[]);v(this,"age",0);v(this,"z",0)}get active(){return!!this.held}hold(t){let a=t.root;if(this.held||!a.visible||!(a instanceof E))return!1;let o=a.material;if(!(o instanceof q)||!o.visible||!o.uniforms.uHandoff)return!1;this.held=t,this.z=a.position.z;let i=a.userData.handoffReach??0;a.position.z=Math.min(this.z,-.65-(a.parent?.position.z??0)-i),this.weight=o.uniforms.uHandoff,this.age=0;for(let r of a.children)r.visible&&!r.userData.boundToSurface&&(this.hidden.push(r),r.visible=!1);return!0}step(t){return this.weight?(this.age+=t,this.weight.value=1-G.smoothstep(this.age,0,.15),this.age<.15?!0:(this.reset(),!1)):!1}reset(){for(let t of this.hidden)t.visible=!0;this.hidden.length=0,this.weight&&(this.weight.value=1),this.held&&(this.held.root.position.z=this.z,this.held.clear(!0)),this.weight=this.held=void 0}};function aa(e){e.root.traverse?.(t=>{t instanceof zo&&t.dispose()}),e.dispose()}var l2={...y1,pilot_duel_earth:"#F0B961",pilot_duel_water:"#48D9FF",pilot_duel_wind:"#76F4BD",pilot_duel_fire:"#FF6321",pilot_duel_light:"#FFEBAD",pilot_duel_dark:"#BC78FC",pilot_green:"#4ADE80",pilot_white:"#FFF0B8",pilot_black:"#A855F7",pilot_blue:"#38BDF8",pilot_red:"#FF6A2B",pilot_wur:"#FFE0B0",pilot_ubg:"#66EAC9",pilot_wbr:"#FFA16A",pilot_wbg:"#F6D993",pilot_urg:"#6CFFD1",pilot_wub:"#A0C9F9",pilot_ubr:"#EA765C",pilot_wrg:"#FFE095",pilot_brg:"#EE9147",pilot_wug:"#AAEDDA",pilot_aether:"#BFE4FF",pilot_land:"#FDE49C",pilot_space:"#C6BFEC",pilot_ring:"#FFD47C",pilot_ignite:"#9AE5EF",pilot_charge:"#FFCCA1",pilot_seal:"#FFE898",pilot_azure:"#8BCAFF",pilot_ruby:"#FF7349",pilot_confluence:"#FDE6A1",pilot_sundering:"#FFD6C9",pilot_skycoil:"#8DE2FF",pilot_songflight:"#FFE594",pilot_conduit:"#A5DBFF",pilot_anima:"#9AE5EF",pilot_facet:"#B3C8FF",pilot_reserve:"#FFD88F",pilot_unseal:"#EBC494",pilot_armour:"#B9DAEF",pilot_drive:"#8EDAFF",pilot_lotus:"#C5A8FF",pilot_sapphire:"#7CCAFF",pilot_vault:"#FFC37F",pilot_duet:"#E9C685",pilot_tamer:"#5AC6FA",pilot_refract:"#F5E2CA",fire:"#FF7226",water:"#4CD8FF",ice:"#A8F0FF",wind:"#7AF5D4",earth:"#E5A24C",fighting:"#FF6A2B",steel:"#B2EAFF",pokemon_metal:"#D4E4F7",pokemon_dragon:"#E8C458",pokemon_trainer:"#FFD699",lightning:"#7AC8FF",light:"#FFE58F",psychic:"#D27CFF",darkness:"#9E62FF",sakura_dark:"#A6C4FF",grass:"#74EB7B",sakura:"#FFB6CE",void:"#9B4DFF",nameless:"#FF92C8",sakura_hope:"#FFD5A2",divine:"#FFD966",abyss:"#C8429A",vortex:"#52D2FF",ygo_dark_dragon:"#FF2E3B",ygo_warrior:"#F59E0B",ygo_water:"#4CD8FF",ygo_machine:"#B8D4EE",ygo_spell:"#2AF5C2",ygo_spell_legacy:"#2AF5C2",ygo_trap:"#FF2E88",ygo_trap_legacy:"#FF2E88",ygo_ritual:"#4DA3FF",ygo_ritual_legacy:"#4DA3FF",ygo_fusion:"#B45CFF",ygo_fusion_legacy:"#B45CFF",ygo_synchro:"#72FFD4",ygo_synchro_legacy:"#72FFD4",ygo_xyz:"#FFC84A",ygo_xyz_legacy:"#FFC84A",ygo_link:"#3FA8FF",ygo_link_legacy:"#3FA8FF",ygo_pendulum:"#36E5B8",ygo_pendulum_legacy:"#36E5B8",ygo_wind:"#48F2C8",digivolve:"#38D4FF",digimon_fusion:"#FFF3C4",digimon_tamer:"#FFAE42",digimon_option:"#38F5E0",mtg_mana:"#E8C36A",mtg_artifact:"#FFE6A0",mtg_blue_arcane:"#38BDF8",mtg_black_swamp:"#A855F7",mtg_white_sanctuary:"#FFF0B8",mtg_red_mountain:"#FF6A2B",mtg_green_forest:"#4ADE80",mtg_planeswalker:"#FFE8A3",rb_fury:"#FF5A36",rb_calm:"#2FD695",rb_mind:"#38BDF8",rb_order:"#F4C95D",rb_chaos:"#BD72FF",rb_body:"#EB8A2F",rb_hex:"#9EB7B5",prism:"#FFD878"};function ro(e,t){if(e==="digivolve"||e==="digimon_tamer"||e==="digimon_option"){if(/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑|圣白/.test(t)){let a=vt(t);return{primary:a.primary,secondary:a.isDual?a.secondary:a.isAce||a.isXAntibody?a.crest:void 0}}}else if(e==="digimon_fusion"&&/赤红|苍蓝|圣黄|翠绿|暗紫|玄黑/.test(t)&&!/圣白|奥米加|omnimon/i.test(t)){let a=vt(t);return{primary:a.primary,secondary:a.isDual?a.secondary:a.isAce||a.isXAntibody?a.crest:void 0}}else{if(e==="psychic"&&/\bfairy\b|妖精/i.test(t))return{primary:"#FF8AD4",secondary:"#FFE4F6"};if(e==="pokemon_trainer"&&/ace\s*spec|王牌规格/i.test(t))return{primary:"#FF4DA6",secondary:"#FFB3DA"};if(e==="mtg_mana"){let a=Ut(t);if(a==="void")return{primary:"#C8D4EA",secondary:"#C5B4E3"};if(a==="land")return{primary:"#D6D4CE",secondary:"#B8BDC6"}}}return{primary:l2[e]}}var n2=.78,M1=E.prototype.onBeforeRender,P1=E.prototype.onAfterRender,oa=class{constructor(){v(this,"axis",new O);v(this,"inverse",new Po);v(this,"bound",[]);v(this,"owner");v(this,"low",0);v(this,"high",1);v(this,"before",t=>t.getContext().depthRange(this.low,this.high));v(this,"after",t=>t.getContext().depthRange(0,1))}reset(){if(this.owner){for(let t of this.bound)t.onBeforeRender=M1,t.onAfterRender=P1;this.bound.length=0,this.owner=void 0}}align(t,a,o){if(!a?.dims)return this.reset();let{group:i,dims:r}=a,s=this.axis.set(0,0,1).applyQuaternion(t.quaternion),l=s.dot(t.position)-s.dot(i.position),{x:c,y:d,z:f,w:p}=t.quaternion,u=t.projectionMatrix.elements,g=2*(Math.abs(c*f-d*p)/u[0]+Math.abs(d*f+c*p)/u[5]),b=(t.position.z-o+n2)/(s.z+g);s.applyQuaternion(this.inverse.copy(i.quaternion).invert());let y=.5*(Math.abs(s.x*i.scale.x)*r.width+Math.abs(s.y*i.scale.y)*r.height+Math.abs(s.z*i.scale.z)*(r.depth+.01)),x=l-y,w=l+y;if(w<=b||x>=b||x<=t.near)return this.reset();let S=(1/x-1/b)/(1/x-1/w);if(this.low=(1-S)*(1-t.near/x)/(1-t.near/t.far),this.high=this.low+S,this.owner!==i){this.reset(),this.owner=i;for(let k of i.children)!(k instanceof E)||k.material.transparent||!k.material.depthWrite||k.onBeforeRender!==M1||k.onAfterRender!==P1||(k.onBeforeRender=this.before,k.onAfterRender=this.after,this.bound.push(k))}}};var F1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,A1=`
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
`;var _1={\u767D:"#ffeaa1",\u84DD:"#57bfff",\u9ED1:"#bb79ef",\u7EA2:"#ff5933",\u7EFF:"#49dd85"};function q1(e){let t=e.split(/MTG\s*·/i)[1]?.split("\xB7")[0]??"",a=Array.from(new Set(t.match(/[白蓝黑红绿]/g)??[])),o=_1[a[0]??""];return{primary:o??"#bfd6e9",secondary:_1[a[1]??""]??o??"#ffe1a3",ritualVariant:a.length}}var c2=new Map([["clow/\u6728\u4E4B\u672C\u6A31",["sakura",3]],["clow/\u5927\u9053\u5BFA\u77E5\u4E16",["tomoyo",4]],["clow/\u674E\u5C0F\u72FC",["syaoran",5]],["clow/\u6728\u4E4B\u672C\u6843\u77E2",["touya",6]],["clow/\u89C2\u6708\u6B4C\u5E06",["kaho",7]],["clow/\u53EF\u9C81\u8D1D\u6D1B\u65AF",["kerberos",8]],["sakura/\u79CB\u6708\u5948\u4E45\u7559",["nakuru",9]],["sakura/\u65AF\u6BD4\u5948\u9C81\xB7\u592A\u9633",["spinel",10]],["sakura/\u67CA\u6CFD\u827E\u5229\u6B27",["eriol",11]],["sakura/\u5E93\u6D1B\xB7\u91CC\u591A",["clow",12]],["sakura/\u6728\u4E4B\u672C\u6A31",["sakura",13]]]);function z1(e){let t=/(?:^|·\s*)(Clow|Sakura) Card\s*·/i.exec(e);if(t){if(/^月城雪兔\s*·\s*Sakura Card\s*·\s*角色书签(?:\s*·|$)/i.test(e))return{series:"sakura",subject:"yukito"};let o=t[1].toLowerCase()==="clow"?"clow":"sakura";if(/^\s*角色书签(?:\s*·|$)/.test(e.slice(t.index+t[0].length))){let r=c2.get(o+"/"+e.slice(0,t.index).trim());if(r)return{series:o,subject:r[0],bookmark:r[1]}}let i=/^THE ([A-Z]+)\s*·/i.exec(e)?.[1]?.toLowerCase();return{series:o,subject:i??""}}if(/(?:^|·\s*)(?:洛卡纳|三国杀|MTG|Riftbound)\s*·/i.test(e))return;let a=/(?:^|·\s*)(Grass|Fire|Water|Lightning|Fighting|Psychic|Darkness|Metal|Colorless|Fairy|Dragon|Energy|Trainer)\s*·/i.exec(e);if(a)return{series:"pokemon",subject:a[1].toLowerCase()}}function B1(){let e=new Uint8Array(262144),t=2084777950;for(let o=0;o<e.length;o++)t^=t<<13,t^=t>>>17,t^=t<<5,e[o]=t>>>24;let a=new j(e,256,256);return a.wrapS=a.wrapT=Ro,a.minFilter=a.magFilter=K,a.generateMipmaps=!1,a.needsUpdate=!0,a}var ra=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,ia=`
precision highp float;
uniform sampler2D uNoise;
uniform float uHandoff,uReveal,uCut,uPrevious,uAspect,uAge,uTier,uSeed,uA,uB;
uniform vec4 uCard;
varying vec2 vUv;
float sat(float x){return clamp(x,0.,1.);}
float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.).x;
}
`,bt=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function D1(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new O},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new B(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:B1()}}}function I1(e,t,a="Motion",o=bt){let i=new q({name:a,uniforms:t,vertexShader:ra,fragmentShader:ia+e+o,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),r=new E(new ne(1,1),i);return r.position.z=-.91,r.frustumCulled=!1,r.visible=!1,r.renderOrder=-2,r}var H1=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,G1=`// Fixed points in the moving plane. Light falls off over the head and
// extends back along the ray, with individual lengths and scattering lobes.
float pwStars(vec2 p,vec2 dir,float slide,float zoom,float cut){
 vec4 v=texture2D(uNoise,(floor(p)+.5)/256.);
 vec2 q=fract(p)-.5-.53*(v.zy-.5);
 float along=dot(q,dir);
 float across=dot(q,vec2(dir.y,-dir.x));
 float r=(.015+.054*v.x*v.x)*zoom;
 float tail=along/(r+.007+.16*slide*(.31+v.z));
 float ray=pwSoft(across/r)*pwSoft(tail);
 return smoothstep(cut,.998,v.w)*(.74+.25*sin(uReveal*(1.13+v.x)+v.y*39.))
  *(ray+.125*pwDisc(.32*q/r))*(1.-smoothstep(.264,.47,abs(along)));
}`,U1=`vec3 throughSpark(vec2 uv){
 vec2 q=uv;
 vec3 emitted=vec3(0.);
 float transmission=1.;
 if(uIgnition>.5&&(uReveal<2.22+max(.0,uAspect-.58)||abs(uv.x-.5)>.16)){
   float full=step(2.5,uTier),high=step(3.5,uTier);
   float t=uReveal,key=uSeed*57.13;
   float age=(t-pwStart())*pwRate();
   vec2 d=vec2((uv.x-.5)*uAspect,uv.y-pwOrigin());
   float radius=length(d);
   vec2 shift=vec2(0.);
   vec3 white=vec3(1.12,1.07,.949);
   vec3 ice=vec3(.28,.51,.99);
   vec3 gold=vec3(1.14,.59,.172);
   vec3 tint=mix(uSpark,white,.266);
   float residual=full*smoothstep(.91,1.72,age);
   vec2 dir=d/max(radius,.0001);
   float axis=d.x-pwAxis(d.y);
   vec2 p=vec2(axis,d.y);
   vec4 cloud=pwNoise(vec2(13.,11.)*p+vec2(.152*t+key,-.241*t));
   vec4 shear=pwNoise(p*vec2(31.,29.)+cloud.yz*1.91+vec2(-.38*t,key));
   vec4 crystal=pwNoise(p*vec2(96.,117.)+shear.wx*1.94+vec2(.691*t,.84*t));
   float ripple=.59*(cloud.x-.5)+.29*(shear.g-.5)+.12*(crystal.g-.5);
   float side=axis/sqrt(.000061+axis*axis);
   float grit=(.22+.78*cloud.z)*(.49+.82*crystal.w);
   vec3 prism=mix(ice,gold,smoothstep(.14,.87,shear.z+.19*side));
   vec3 fringe=mix(prism,uSpark,.52);
   if(age<1.73+max(.0,uAspect-.58)){
     float lead=age-pwDelay(d);
     float charge=smoothstep(.0,pwStart(),t);
     float impact=pwSoft(age*9.33);
     float flight=smoothstep(-.064,.219,age);
     float escape=smoothstep(.31,1.39,age);
     // The high pass folds out first. The fold then travels down to the
     // lower verge. It never reverses when the ignition dissipates.
     float scar=lead+ripple*(.193-.098*(1.-full))*smoothstep(.002,.084,radius);
     float mouth=smoothstep(-.018,.053,scar);
     float edge=pwSoft(12.7*scar);
     float veil=pwSoft(6.41*scar);
     float trail=pwSoft((scar-.054)*20.4);
     float iris=smoothstep(-.087,.056,age);
     float stepIn=flight*(1.-escape)*(.24+.46*full+.30*high);
     // Distant pinpoints approach the camera in perspective. The two
     // scales retain their individual positions and velocities.
     float drift=.042*t+.331*flight+.47*smoothstep(.03,1.16,age);
     float warp=1.-.35*flight;
     vec2 at=d*warp*exp2(-drift*.48);
     float scatter=pwStars(at*49.+key,dir,stepIn,1.,.53)
                 +.54*pwStars(at*89.+4.73+key,dir,stepIn,1.23,.37);
     float veilLight=.21+.41*charge+.66*impact;
     float surf=abs(axis+.083*ripple);
     float nerve=pwSoft(16.*surf)*pwSoft(d.y*3.1);
     float filament=pwSoft((surf-.01)*98.);
     vec3 beyond=vec3(.006,.008,.033)+vec3(.053,.046,.128)*cloud.r*shear.z;
     beyond+=fringe*nerve*(.087+.56*filament)*grit*veilLight;
     beyond+=mix(ice,white,.36)*scatter*(.23+.89*high+.48*impact);
     // Matter aligns in the shear before the planes part. The light is
     // confined to the two folded lips. Fine caustics follow the same relief.
     float bundle=scar+(.012+.017*high)*(shear.z-.51)+.012*(crystal.r-.51);
     float seam=pwSoft(bundle*128.);
     float caustic=pwSoft((bundle-.009-.024*shear.g)*131.);
     float filament2=pwSoft((bundle+.015+.044*cloud.z)*84.);
     float torn=.29+.62*shear.b+.16*crystal.a+.28*cloud.w;
     float swelling=iris*(.41+.32*full+.29*high);
     float light=swelling*torn;
     vec3 lip=fringe*(.42*veil+.56*edge+.46*trail*crystal.b);
     lip+=mix(white,tint,.43)*seam*(.86+.63*crystal.b);
     lip+=mix(tint,prism,.61)*(caustic*.64+filament2*.52)*full;
     lip+=tint*edge*shear.x*crystal.r*high;
     float stage=1.-mouth;
     emitted=beyond*stage+lip*light;
     transmission=mouth*(1.-.47*trail);
     // Short focal collapse then a single crossing. Perspective stretches
     // the luminous residue towards the flanks instead of a circular wipe.
     float source=charge*(1.-smoothstep(.005,.206,age));
     float pin=pwDisc(d*vec2(202.,236.));
     float glint=pwDisc(d*vec2(12.,453.))+.48*pwDisc(p*vec2(489.,18.));
     float spill=pwDisc(d*vec2(17.,23.));
     emitted+=white*(pin*3.48+.58*glint)*(source+.54*impact);
     emitted+=mix(tint,white,.34)*spill*(.34*source+.91*impact);
     if(high>.5){
       vec2 ray=dir+.071*(shear.rg-.5);
       vec4 streak=pwNoise(ray*27.+key-.39*t);
       float shard=pow(max(.001,streak.b),5.)*(.51+.44*streak.r);
       float rays=smoothstep(-.128,.03,age)*pwSoft((age-radius*.88)*5.8)*pwSoft(radius*3.34);
       emitted+=mix(tint,prism,.47)*shard*rays*1.43;
       emitted+=white*scatter*pwSoft((lead-.139)*4.86)*1.69;
     }
     vec2 normal=vec2(side,-.29*side+.29*dir.y);
     shift=normal*(.017+.012*high)*trail+dir*.036*impact*pwSoft(radius*6.);
   }
   // One irregular, refracting remnant at opposite outer flanks, never
   // an outline around the card. A travelling glint catches it in repose.
   if(residual>.0){
     float turn=cos(key)<.0?-1.:1.;
     float x=d.x*turn/uAspect,y=uv.y;
     float shearSide=2.*smoothstep(.26,.82,y)-1.;
     float bank=x*shearSide;
     float local=y+.17*sin(x*4.9+.39*t+key);
     float run=.5+.5*cos(5.7*local-1.49*t+key);
     float caust=.453+.026*sin(13.*y+key+.59*t)+.084*ripple-bank;
     float broken=.28+.72*shear.w;
     float trim=smoothstep(.16,.35,bank)*residual*(.18+.29*high);
     float fold=pwSoft(caust*14.)*trim*(.16+run);
     float witness=fold*broken*pwSoft((caust+.021*(crystal.b-.5))*69.);
     float sparks=pwStars((uv+vec2(.014,-.022)*t)*vec2(14.,38.)+key,dir,.16,1.41,.59);
     emitted+=mix(fringe,tint,.65)*fold*grit*.51+prism*witness;
     emitted+=white*sparks*(.11+.47*high)*residual*smoothstep(.24,.47,bank);
     shift+=vec2(turn*shearSide*.015,.006)*fold;
     transmission*=1.-.34*fold;
   }
   q=clamp(uv-shift/vec2(uAspect,1.),vec2(.0001),vec2(.9999));
 }
 return renderScene(q)*transmission+emitted;
}`;var V1=`float pwOrigin(){return clamp(uCard.w+.104,.846,.899);}
float pwStart(){return uTier<2.5?.229:uTier<3.5?.365:.471;}
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,N1=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,O1=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`;var io=`
${V1}
${N1}
`,et=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${io}
${O1}
`;var W1=`
uniform vec3 uSpark;
uniform float uIgnition;
${io}
${H1}
${G1}
${U1}
`;var Q1=`  vec4 laminaRand(float id){
    vec4 r=fract((id+17.18*uSeed)*vec4(.11138,.1089,.15961,.13679));
    r+=dot(r,r.ywxz+19.23);
    return fract((r.xxyz+r.zyww)*r.wyzx);
  }
  vec2 leafTurn(float angle,vec2 p){
    float c=cos(angle),s=sin(angle);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }`,$1=`  vec2 unfoldSeed(float id,float a,float v,vec4 r,float full,float high){
    float t=rgTime();
    float groupId=floor(id/3.);
    float part=id-3.*groupId;
    float nut=1.-step(.5,part);
    float shell=1.-nut;
    float hand=part<1.5?-1.:1.;
    float origin=rgSlot(groupId);
    float dt=rgTimeOfFlight(t,groupId);
    float flight=max(.0,dt);
    float repeatFlight=step(.1,t-rgSpark(origin)-dt);
    float terminal=mix(.93,1.24+.39*r.x+.18*r.w,full);
    float rise=rgRise(flight,terminal);
    float heat=rgBell((dt-.08)*4.1);
    float base=rgLog(origin)-.005+.013*sin(groupId*11.+uSeed*16.);
    float ceiling=.315+.52*full+.023*high+.089*r.y;
    float x=origin,y=base;
    float handOff=smoothstep(.024,.325,flight);
    float cant=.7*sin(17.*groupId+3.41*uSeed)*(1.-handOff);
    float weight=1.;
    float open=.0,tilt=.0,angle=.0;
    float slip=.0;
    if(nut>.5){
      float side=origin<.5?-1.:1.;
      if(full<.5){
        // One fruit has only a short updraft. Let it bank broadside over
        // the dark gap above the coals before the table comes back.
        float climb=rgRise(flight,.72);
        float bankLite=smoothstep(.12,.66,flight);
        float drift=max(.0,flight-.52);
        x=origin+side*.107*climb-side*.24*drift*drift;
        y=mix(base,.19+.009*r.y,climb)-.106*drift*drift;
        angle=1.57+side*1.34*bankLite-.19*side*sin(6.1*drift);
        tilt=mix(.94,-.46,bankLite)+.31*sin(5.7*drift);
        open=.96*bankLite;
        slip=.11*bankLite;
      }else{
        float edge=.5+side*(.441+.029*r.z);
        float carry=flight-terminal;
        float after=max(.0,carry);
        float slipstream=sin(3.51*flight+8.*r.w);
        x=mix(origin,edge,smoothstep(.0,.38+.105*full,flight));
        x+=.023*slipstream*handOff;
        float sail=rgRise(max(.0,carry+.18+.31*r.w),1.38+.89*r.z);
        x-=side*(.37+.47*r.y)*sail;
        float roll=sin((3.27+1.51*r.z)*after+r.x*6.28);
        float buoyancy=high*.033*roll+.021*sin(after*2.8+4.*r.w);
        y=mix(base,ceiling,rise)+sail*buoyancy-.053*after*after*(.76+.49*r.z);
        y+=.031*handOff*(1.-rise);
        float turn=smoothstep(-.44,.183,carry+.139*r.y);
        // Start tangent to the updraft. Turn through a single quarter arc
        // towards the centre, then let each wing bank at its own rate.
        float bank=.34*side*roll+.79*sin((1.83+.74*r.w)*after+r.y*5.);
        float hover=1.57+side*1.57+bank;
        tilt=mix(.781+.24*slipstream,.67*roll+.51*cos(2.37*after+r.y*5.2),turn);
        angle=mix(1.57+.62*slipstream*handOff,hover,turn);
        open=turn*(.57+.17*full+.26*high);
        weight=1.-smoothstep(1.41,2.44,carry);
        slip=.17*roll*turn;
      }
    }else{
      y+=flight*(.214+.235*r.x-(.614+.48*r.y)*flight);
      x+=hand*flight*(.11+.37*r.z)+flight*.046;
      angle=1.57+hand*(.26+.29*r.w+flight*(2.15+r.x*4.1));
      tilt=.34+.74*sin(flight*5.7+r.z*3.);
      weight=1.-smoothstep(.39,.86,flight);
    }
    weight*=mix(1.,smoothstep(-.47,-.15,dt),repeatFlight);
    // The two halves rotate away at the moment the seed lifts.
    float almond=sqrt(max(.0,1.-(a*2.-1.)*(a*2.-1.)));
    float core=sqrt(max(.0,1.-(a*8.2-1.)*(a*8.2-1.)));
    float sail=sin(3.14159*a)*(.29+.38*r.y+(.89-.56*r.y)*a);
    float breadth=mix(.0072*almond,.0078*core+.0186*sail*(.56+.48*r.w),open);
    float span=mix(.012+.017*r.z,.043+.065*r.x,open);
    float farWing=smoothstep(.25,.93,r.y);
    span*=.73+.27*farWing;
    breadth*=.68+.32*farWing;
    float fold=tilt+(.21+.43*r.y)*a+.26*open*v;
    float bend=almond*(.0019+.027*open*(r.w-.5))+a*a*slip*.081;
    float offset=breadth*v*cos(fold)+bend+.005*shell*hand*almond;
    offset+=open*(a*a*.017*(r.y-.46)+.004*sin(7.4*a+3.*r.w));
    float spread=full*smoothstep(.609,.791,y);
    if(full<.5&&nut>.5){
      spread=smoothstep(.12,.65,flight);
      span=mix(span,.079+.024*r.x,spread);
      breadth*=1.24;
    }
    float plane=.68+.42*r.w;
    // Spread the banks in depth only after the shell is well below the arc.
    y+=full*spread*open*(.041*(r.w-.5)+.016*(r.x-.5));
    weight*=1.-spread*open*.32*(1.-r.w);
    // A hard fruit remains at the leading edge as the much thinner blade banks.
    // Only the blade folds edge-on. Keep the nut round even on the narrow side.
    float neck=smoothstep(.11,.34,a);
    float body=core*.00855*(.71+.32*farWing)*v*plane;
    float tipBias=.76+.48*r.x+.46*(a-.55)*(r.z-.5);
    float vane=breadth*v*cos(fold)*tipBias*plane;
    float arc=(a-.15)*(a-.15)*(.038*(r.w-.5)+slip*.104);
    float twist=.0055*sin(5.47*a+7.*r.z+.67*tilt)+.005*r.x*a;
    float edge=body+vane*neck+arc+twist;
    offset=mix(offset,edge,spread*open);
    span*=1.+full*spread*open*(plane-.975+.105*r.z);
    vec2 delta=leafTurn(angle+cant,vec2(span*(a-.135),offset));
    float ray=rgIncident(vec2(x*uAspect,y)+delta);
    float sun=rgShaft(ray,rgBreeze(t));
    vSky=vec3(spread,sun,sin(fold+.57*angle));
    float glow=(.089+.79*heat+.93*nut*handOff*(1.-open))*(1.-.34*repeatFlight);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(open,glow,weight,cos(fold));
    vKind=vec4(nut,shell,r.y,r.w);
    return vec2(((x-.5)*uAspect+delta.x)*rgHand(),y-.5+delta.y);
  }`,K1=`  vec2 peelGold(float id,float a,float v,vec4 r,float full,float high){
    float t=wbTime();
    float x=.083+.831*r.x;
    float bank=step(.436,r.z);
    float side=r.w>.51?1.:-1.;
    float beat=wbBeat(x);
    float age=t-beat+.29-.36*r.y;
    float launch=age;
    float rest=step(2.66,t);
    float branch=.0;
    if(rest>.5){
      float period=3.88+1.43*r.w;
      launch=mod(t-2.66+period*r.z,period)-.2;
      branch=smoothstep(2.66,3.07,t);
    }
    float dt=max(.0,launch);
    float stretch=smoothstep(-.06,.238,launch);
    float price=wbCut(x,t,bank);
    float base=wbContour(x,t,bank)+side*price;
    float radius=.012+.046*r.w;
    float sweep=1.-exp(-2.96*dt);
    float turn=side*(dt*(3.16+4.21*r.z)+.26*r.x);
    float bend=1.23*sin(3.*a+turn+4.*r.z);
    float spin=turn+bend+.67*a;
    float tip=sin(a*3.141593);
    float pulse=wbPeak((launch-.163)*4.62);
    float depth=cos(spin+.29*v);
    float peel=(.57+.2*full+.23*high)*(1.-rest*.31);
    float width=(.0026+.0066*r.z)*tip*(.55+.33*stretch+.25*sin(7.2*a+2.1*r.z));
    vec2 flake=vec2((a-.5)*radius,(v*width*depth+.005*tip*sin(spin))*side);
    float flip=turn*.37+.41*side*r.z*sin(dt*4.);
    vec2 offset=leafTurn(flip,flake)*peel;
    float drift=(r.y-.47)*.236*sweep+.026*sin(6.*dt+r.w*19.)*stretch;
    float height=base-side*price*sweep+.042*sin(4.31*dt+r.x*7.)*sweep;
    // A flake thrown from the lower lip rises towards the missing
    // strip. At the upper edge the corresponding flakes settle in place.
    height-=dt*dt*mix(.024,.154,bank)*peel;
    float courier=bank*high*step(.53,r.y);
    float transit=smoothstep(.02,1.12,dt);
    float target=wbContour(x,t,.0);
    height=mix(height,mix(base,1.048-target,transit),courier);
    float flank=x<.5?.046:.954;
    drift=mix(drift,(flank-x)*sin(3.14159*transit)+.013*sin(turn),courier);
    float weight=smoothstep(-.209,.032,launch)*(1.-smoothstep(.418+.49*courier,1.29,dt));
    weight*=mix(1.-smoothstep(2.39,2.66,t),branch*smoothstep(.33,.95,r.w),rest);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(stretch,pulse,weight,depth);
    vKind=vec4(bank,side,r.y,r.w);
    return vec2(((x-.5)*uAspect+drift*uAspect+offset.x)*wbHand(),
                mix(height,1.048-height,bank)-.5+offset.y);
  }`,Z1=`  float flare(float x){return exp2(-x*x);}
  void main(){
    float a=vSheet.x,v=vSheet.y,q=vSheet.z,r=vSheet.w;
    float open=vTurn.x,heat=vTurn.y;
    float facing=vTurn.w;
    float shine=flare((facing-.356+.227*v)*7.4);
    float rim=smoothstep(.57,.92,abs(v));
    vec4 flake=texture2D(uNoise,vec2(a*17.+r*65.,v*3.29+q*87.)/256.);
    vec4 slice=texture2D(uNoise,vec2(a*39.+r*103.,v*6.+q*7.)/256.);
    float light=.24+.42*abs(facing)+.33*flake.z;
    vec3 color;
    float opacity=1.;
    if(uA==1.){
      vec3 gold=mix(vec3(.31,.115,.017),vec3(1.,.72,.184),light);
      color=gold*(.58+.31*heat+.42*rim+.47*slice.z);
      color+=vec3(1.,.934,.754)*(shine+.74*rim+.14*heat)*(.39+.72*flake.x);
      opacity=.69+.27*flake.w;
    }else{
      float nut=vKind.x;
      float membrane=open*smoothstep(.14,.27,a);
      float radius=abs(v+.46-.22*sin(a*3.51));
      float mid=flare(radius*15.);
      float veins=fract(a*(5.7+3.1*r)-.47*v-.148*v*v+.04*flake.x);
      float rib=flare((veins-.5)*8.3)*smoothstep(.17,.35,a);
      vec3 hull=vec3(.147,.052,.014)*(.42+.62*light+.41*flake.g);
      hull+=vec3(1.,.318,.036)*heat*(.23+.29*rim+.29*light+.21*slice.x);
      hull+=vec3(1.,.851,.354)*nut*(.23+.61*heat)*(.38+.38*light+.35*shine);
      vec3 green=mix(vec3(.117,.47,.103),vec3(.943,.891,.216),vKind.z);
      vec3 skin=green*(.43+.64*light+.27*slice.x);
      skin+=vec3(.932,1.,.624)*(.35*mid+.177*rib+.187*rim+.37*shine);
      color=mix(hull,skin,membrane);
      opacity=mix(.97,.39+.34*light+.29*mid+.17*rib+.12*rim,membrane);
      if(vSky.x>.0){
        // Riblets fan out from the seed instead of crossing a regular grid.
        float tilt=vSky.z;
        float beam=vSky.y;
        float edgeLight=flare((v+.805-.141*a)*10.);
        float stem=flare((v+.54-.19*sin(3.74*a))*(7.7+4.*a));
        float path=(v+.63)/(a+.37)+.135*v*v+.08*slice.y;
        float strand=fract((4.22+2.69*r)*path+.49*q-.55*sqrt(max(.001,a+.02)));
        float stria=flare((strand-.48)*9.3)*smoothstep(.28,.64,a);
        float border=smoothstep(.68,.99,abs(v));
        float window=flare((a-.53+.18*tilt)*3.3);
        float depthMix=.38+.62*smoothstep(.18,.9,vKind.z);
        float scatter=.37+.34*abs(facing)+.41*beam;
        float flick=flare((tilt-.21+.49*v+.16*a)*4.6);
        vec3 olive=mix(vec3(.105,.499,.117),vec3(.863,.678,.173),.107+.786*vKind.z);
        vec3 ivory=vec3(1.,.956,.609);
        vec3 copper=vec3(.942,.416,.047);
        vec3 gradient=mix(copper,olive,smoothstep(.13,.59,a))*(.38+.67*scatter);
        vec3 skinLight=gradient*(.45+.41*slice.z+.28*flake.x+.17*window);
        skinLight+=ivory*(.29*stem+.123*stria+.43*edgeLight+.29*flick+.24*border)*(.52+.67*scatter);
        skinLight+=vec3(.52,.77,.31)*(.17+.21*flick)*window;
        // The forward-facing rim of the fruit glows until the charcoal core cools.
        float end=flare((a-.126)*10.1);
        float glint=flare((v+.39+.26*tilt)*3.6)*end;
        float smoothNut=(.51+.49*end)*(1.-.68*v*v);
        float translucency=(.41+.37*heat+.28*beam)*(.68+.41*depthMix);
        vec3 fruit=vec3(.093,.036,.013)+copper*(.36+.68*flake.x)*translucency*smoothNut;
        fruit+=ivory*glint*(.13+.33*beam+.16*heat);
        fruit+=vec3(1.,.526,.076)*(.64*edgeLight+.5*border+.21*heat);
        float blade=smoothstep(.121,.273,a);
        vec3 lit=mix(fruit,skinLight,blade);
        float veil=.34+.25*depthMix+.24*stem+.19*border+.19*flick+.1*stria;
        color=mix(color,lit,vSky.x*smoothstep(.14,.67,open));
        opacity=mix(opacity,mix(.99,veil,blade),vSky.x*smoothstep(.14,.67,open));
      }
    }
    float visible=smoothstep(.08,.31,uAge);
    if(uTier<2.5)visible*=1.-smoothstep(1.64,2.29,uAge);
    color/=1.+max(.0,max(color.r,max(color.g,color.b))-.91)*.71;
    gl_FragColor=vec4(color,vTurn.z*min(1.,opacity)*visible*(1.-smoothstep(.81,1.,abs(v))));
  }`;var j1=`  float rgTime(){return uAge*(uB==1.?1.104:uB==4.?.943:1.);}
  float rgHand(){return uSeed>.65?-1.:1.;}
  float rgBell(float x){return exp2(-x*x);}
  // Shared source direction for the air and the seed blade. In both passes
  // coordinates are in viewport heights, before horizontal mirroring.
  float rgBreeze(float t){
    return sin(.93*t+17.*uSeed)+.38*sin(1.62*t-17.*uSeed);
  }
  float rgIncident(vec2 p){
    return (p.x-.088*uAspect)/max(.082,1.135-p.y);
  }
  float rgShaft(float ray,float breeze){
    return rgBell((ray-.82-.043*breeze)*2.27);
  }`,X1=`  float rgLog(float x){
    return .113+.071*x+.022*sin(x*6.64+uSeed*9.)+.008*sin(18.17*x+uSeed*11.);
  }
  float rgSpark(float x){
    if(uTier<2.5)return .45+.23*x;
    float delay=(uB==8.?abs(x-.5)*1.5:x);
    return .437+.722*delay+.062*sin(x*5.+uSeed*8.);
  }`,Y1=`  float rgInterval(){return 5.36+.48*uSeed;}
  float rgSlot(float id){
    // Interleave the near and far seeds rather than sorting along the slope.
    return .106+.785*fract(.185+id*.618034+.033*sin(17.*id+uSeed*18.));
  }
  float rgTimeOfFlight(float t,float id){
    float start=rgSpark(rgSlot(id));
    float first=t-start;
    if(id>mix(.5,4.5,step(3.5,uTier))||uTier<2.5)return first;
    float again=t-5.74-.89*id-.21*sin(11.*id+8.*uSeed);
    float stepTime=rgInterval();
    return again<-.48?first:mod(again+.48,stepTime)-.48;
  }
  float rgRise(float dt,float top){
    float k=clamp(dt/top,.0,1.);
    return k*k*(3.-2.*k);
  }`,J1=`  vec3 rgGlow(float y){
    float w=clamp(y,.0,1.);
    float q=w*w;
    return vec3(.927,.149,.017)*w+vec3(1.,.58,.064)*q+vec3(.946,.969,.612)*q*q;
  }`,ei=`  vec3 rgFire(vec3 night,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    float stem=rgLog(x);
    float h=y-stem;
    float first=t-rgSpark(x);
    float local=dLobe((x-rgSlot(0.))*6.4);
    float landing=mix(local,1.,full);
    float wave=dLobe((first-.067)*4.87);
    float thrust=dLobe((first-.326)*3.41);
    float dying=dLobe((first-.697)*2.26);
    float coal=smoothstep(1.6,3.16,t);
    float pulse=.0;
    if(full>.5&&t>4.89){
      float rest=rgTimeOfFlight(t,.0);
      pulse=local*dLobe(rest*3.29);
      if(high>.5){
        for(int i=1;i<=4;i++){
          float slot=float(i);
          pulse+=dLobe((x-rgSlot(slot))*6.42)*dLobe(rgTimeOfFlight(t,slot)*3.1);
        }
      }
    }
    float warmth=(wave+.67*thrust+.28*dying)*landing+pulse*.53;
    float wake=.11+.1*sin(x*17.+.8*t)+.06*sin(x*11.-1.41*t);
    float live=(.19+coal*wake+.98*warmth)*(.52+.25*full+.23*high);
    float clock=.63*t+.94*(1.-exp(-1.37*t));
    // Curling sheets of hot air lift away from stationary black bark.
    vec2 hot=vec2(x*uAspect,h);
    vec2 loft=hot*vec2(11.6,5.77)+vec2(uSeed*7.,-clock);
    vec4 plume=dTap(loft);
    vec4 roll=dTap(2.29*loft+1.59*plume.yz-vec2(.21*t,.36*t));
    vec4 fold=dTap(4.74*loft+1.37*roll.rg+.97*plume.xy);
    vec4 spin=dTap(10.82*loft+1.87*fold.zx);
    float fuel=.38*plume.y+.31*roll.g+.179*fold.r+.131*spin.w;
    float shoulder=.033+.14*warmth+.025*high;
    float flame=smoothstep(.16,.694,fuel-.36*max(.0,h)/shoulder);
    float tongue=dLobe((fuel-.397-.28*max(.0,h)/shoulder)*13.);
    float power=live*flame*(.71+.62*plume.z+.17*spin.y);
    float curl=live*tongue*(.31+.43*roll.w+.36*fold.x);
    vec3 heat=rgGlow(power+.51*curl+.07*spin.y*live);
    heat+=vec3(.82,.103,.013)*live*dLobe(h*7.)*(.37+.47*plume.g);
    vec3 c=night+heat*dFall(.055,.36,h);
    // A dry layer of cracked pod scales. Inner seams glow in advance
    // of the opening wave. The hulls themselves are in the mesh pass.
    if(h<.062){
      vec2 wood=vec2(x*uAspect,h)*vec2(21.,47.)+uSeed;
      vec4 burl=dTap(wood);
      vec4 bark=dTap(wood*2.42+1.15*burl.wx);
      vec4 dust=dTap(wood*6.78+1.46*bark.yz);
      float z=h+.038*(burl.g-.5)+.016*(bark.x-.5)+.007*(dust.z-.5);
      float edge=dLobe(z*117.);
      float pattern=burl.x*.49+.294*bark.w+.216*dust.y;
      float fissure=dLobe((pattern-.5)*34.)*(.2+.86*bark.g);
      vec3 bed=vec3(.027,.013,.009)+vec3(.197,.076,.011)*pattern*(.44+.76*dust.w);
      bed+=rgGlow(live*(.11+.21*burl.x+.66*fissure)*dLobe(z*11.7));
      c=mix(bed,c,smoothstep(-.008,.006,z));
      c+=rgGlow(edge*live*(.44+.56*bark.y));
    }
    return c;
  }`,ti=`  // Out-of-focus highlights are projected through the same canopy gaps as the
  // shafts. Each one moves with the layer that casts it, not with the embers.
  float rgBokeh(vec2 q,float focus){
    vec2 f=fract(q);
    vec4 r=texture2D(uNoise,(floor(q)+.5)/256.);
    vec2 d=f-.5-(r.yz-.5)*.48;
    float radius=.052+.141*r.y;
    float z=dot(d,d)/(radius*radius);
    return smoothstep(.34,.86,r.x)*dFall(.54*focus,2.16-.87*focus,z)*(.34+.66*r.w);
  }`,ai=`  vec3 rgGlade(vec2 p,float t,float high,float day,vec4 air){
    float x=p.x/uAspect,y=p.y;
    float s=17.*uSeed;
    float wake=dLobe((t-2.42)*2.08)*high;
    float breeze=rgBreeze(t);
    float whorl=sin(.68*t+7.31*x+s);
    float gust=.42*smoothstep(1.37,2.85,t)*high;
    vec2 leafShift=vec2(.009*breeze+.016*gust,.004*whorl);
    // A warm clearing breaks up the silhouette of the distant crown. The
    // darkest overhang is close, with tighter dry edges catching the light.
    vec2 q=p+leafShift+vec2(s*.139,.0);
    vec4 branch=dTap(q*vec2(10.,12.));
    vec4 mass=dTap(q*vec2(23.,31.)+1.34*branch.yz);
    vec4 sprays=dTap(q*vec2(61.,78.)+.94*mass.xz+.31*branch.wy);
    vec4 bud=dTap(q*vec2(147.,192.)+.82*sprays.yz);
    float density=.28*branch.w+.28*mass.x+.26*sprays.y+.18*bud.x;
    float ray=rgIncident(p);
    float eye=dSpot(vec2((ray-.69)*2.43,(1.006-y)*12.37));
    float wind=.029*breeze+.08*gust;
    vec4 mask=dTap(vec2(ray*6.2+wind,s*.893+.047*breeze));
    vec4 split=dTap(vec2(ray*21.76+wind*2.2,.31*mask.y+.052*whorl));
    float raking=rgShaft(ray,breeze);
    float cracks=.28*mask.w+.39*mask.r+.33*split.x;
    float slit=smoothstep(.38,.83,cracks);
    float sunshafts=(.063+.56*slit+.24*mask.g*mask.g)*raking;
    float thin=dLobe((ray-.44+.013*whorl)*12.)+.44*dLobe((ray-.987-.02*breeze)*22.);
    float light=sunshafts+.49*thin;
    float daylight=.23+.38*day+.39*wake;
    float gap=smoothstep(.42,.66,density+.36*eye-.098*(1.-eye));
    float dist=density+.15*eye+.063*air.z;
    float fringe=smoothstep(.33,.57,dist)*dFall(.57,.81,dist);
    float glow=eye*(.21+.79*gap);
    // Preserve thin breaks in the sunlit canopy without flashing subpixel edges.
    float rimWidth=29.*fwidth(dist);
    float aa=inversesqrt(1.+.22*rimWidth*rimWidth);
    float rim=aa*dLobe((dist-.543)*(29.*aa));
    vec3 deep=vec3(.003,.036,.035);
    vec3 c=deep+vec3(.015,.09,.069)*(.21+.74*mass.y+.49*sprays.z)*(.31+.69*gap);
    c+=vec3(.018,.143,.055)*fringe*(.18+.68*mass.w+.36*bud.z)*(.22+daylight*.86);
    c+=vec3(.11,.226,.069)*rim*(.18+.82*mass.y)*(.64*eye+.28*light)*daylight;
    c+=vec3(.089,.265,.076)*gap*(.13+.21*air.x+.43*eye)*daylight;
    c+=vec3(1.12,.837,.383)*glow*(.165+.47*mask.y)*daylight;
    c+=vec3(1.,.83,.511)*dLobe((ray-.694)*4.23)*dLobe((y-1.001)*25.)*gap*daylight;
    // The gaps face the incident light. A separate set of defocused highlights
    // extends behind the seeds and stays attached to the distant branches.
    float dew=rgBokeh(q*42.+.38*branch.yz,.69);
    float circles=rgBokeh(q*21.4+.21*mass.wy,.27);
    c+=vec3(1.,.962,.418)*(dew*(.44+.7*gap)+.38*circles)*daylight*(.23+.47*light+.41*eye);
    float fall=dFall(.014,.201,1.-y);
    vec2 over=p-1.64*leafShift+vec2(s*.35,.0);
    vec4 nearLeaf=dTap(over*vec2(14.2,19.7));
    vec4 edge=dTap(over*vec2(49.,64.)+.997*nearLeaf.xy);
    float shadow=.49*nearLeaf.w+.26*edge.z+.25*sprays.x+.39*fall-.35*eye+.18*abs(x-.5);
    float veil=smoothstep(.743,1.026,shadow);
    vec3 nearC=vec3(.007,.051,.025)*(.34+.77*edge.w)
      +vec3(.092,.24,.038)*dLobe((shadow-.86)*16.)*(.4+light)*daylight;
    c=mix(c,nearC,veil*(.91-.26*eye));
    float haze=(.31+.63*air.w+.18*mass.y)*(.65+.35*fall);
    c+=vec3(.886,.818,.449)*light*haze*daylight*(.91+.3*wake)*(1.-.62*veil);
    return c*(.68+.32*fall);
  }`,oi=`  vec3 samaraScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=.5+(uv.x-.5)*rgHand(),y=uv.y,t=rgTime();
    vec2 p=vec2(x*uAspect,y);
    float day=smoothstep(.67,2.44,t)*full;
    float sun=dLobe((t-2.45)*2.02)*high;
    float shaft=(p.x-.28*uAspect)/max(.166,1.208-y);
    vec4 air=dTap(p*vec2(5.,7.)+vec2(.073*t,9.3*uSeed-.085*t));
    float canopy=smoothstep(.31,.962,y);
    vec3 c=mix(vec3(.048,.009,.018),vec3(.006,.057,.049),smoothstep(.2,.63,y));
    float spill=.0;
    if(y<.61||full<.5){
      vec4 crown=dTap(p*vec2(14.,17.)+.84*air.yz+vec2(.111*t,uSeed*41.));
      vec4 nearAir=dTap(p*vec2(34.,38.)+.91*crown.xw-.124*t);
      float pores=smoothstep(.283,.79,crown.z*.53+.29*nearAir.g+.18*air.x);
      float leaks=dTap(vec2(shaft*7.68+.12*t,air.w*.82+uSeed*21.)).b;
      float split=dTap(vec2(shaft*18.63+.151*t,air.y+.12*t)).w;
      float lobe=dLobe((shaft+.11)*1.49);
      float beam=lobe*(.21+.61*leaks*leaks+.28*split*split);
      c+=vec3(.049,.194,.084)*(air.x*.58+pores*.72)*canopy*(.42+.83*day);
      c+=vec3(.133,.375,.084)*pores*pores*canopy*(.17+.63*day);
      c+=vec3(.91,.827,.29)*beam*canopy*(.09+.26*day+.49*sun)*(.41+.59*air.w);
      spill=beam*(.085+.5*pores);
    }
    if(y>.5&&full>.5){
      float edge=smoothstep(.5,.61,y);
      c=mix(c,rgGlade(p,t,high,day,air),edge);
      spill*=1.-edge;
    }
    // The hot column never pulls back. It loses light as seeds break out.
    float rise=.147*t+.99*smoothstep(.35,2.51,t);
    float swirl=.077*sin(8.*y-1.71*t+uSeed*12.);
    vec2 up=vec2(p.x+swirl,y-rise);
    vec4 convection=dTap(up*vec2(17.,4.)+1.05*air.xy);
    float margin=dLobe((min(x,1.-x)-.047)*6.23);
    float front=dLobe((y-.154-.478*(t-.67))*5.8);
    float lift=dLobe((t-2.17)*2.54)*high*canopy;
    c+=vec3(1.,.705,.132)*lift*(.035+.39*margin)*(.17+convection.z*convection.z);
    c+=vec3(.876,.942,.373)*lift*spill;
    c+=vec3(.862,.238,.026)*margin*front*convection.y*convection.y*(.19+.26*full+.54*high);
    if(y<.56)c=mix(c,rgFire(c,vec2(x,y),t,full,high),dFall(.414,.56,y));
    // The plume is a heat wave, not the path of each fleck. Use separate
    // integrated displacements for the two masses. Neither reverses at rest.
    float draught=.207*smoothstep(.51,2.71,t);
    vec2 fineAsh=vec2(p.x+.029*sin(7.*y-1.09*t+uSeed*12.),y-.109*t-draught);
    vec2 embers=vec2(p.x+.044*sin(5.*y-.88*t+uSeed*9.)+.012*t,y-.084*t-.63*draught);
    float coal=dDust(fineAsh,38.,t,.091);
    float spark=dDust(embers,17.,t,.07);
    float pollen=dDust(p-vec2(.038*t,.017*sin(t)),27.,t,.123);
    float green=dDust(p-vec2(.016*t,.017*t),10.,t,.117);
    c+=vec3(1.,.516,.117)*(.68*coal+spark)*(.3+.97*front+.51*margin)*(.34+.66*full);
    c+=vec3(.849,.997,.511)*canopy*(pollen*.69+green*.42)*(.15+.52*day+.41*sun);
    return c*(.36+.64*smoothstep(.0,.132,y))*(.53+.25*full+.22*high);
  }`;var sa=`
${j1}
${X1}
${Y1}
`,ri=`
${J1}
${ei}
${ti}
${ai}
${oi}
`;var ii=`    vec4 flake=dTap(grain);
    vec4 thin=dTap(2.32*grain+1.31*flake.xy);
    vec4 dust=dTap(5.16*grain+thin.wx*1.56);
    vec4 leaf=dTap(12.6*grain+dust.xz*1.26);
    float rag=.53*(flake.y-.5)+.287*(thin.z-.5)+.13*(dust.y-.5)+.053*(leaf.x-.5);
`,si=`  float wbTime(){return uAge*(uB==1.?1.13:uB==4.?.95:1.);}
  float wbHand(){return uSeed>.5?-1.:1.;}
  float wbPeak(float x){return exp2(-x*x);}
  float wbBeat(float x){
    float side=uB==7.?-.19:uB==2.?.33:.148;
    float late=uB==11.?.24*smoothstep(.48,.74,x):.0;
    return 1.14+side*(x-.5)+late+.056*sin(6.283*uSeed+5.4*x);
  }
  float wbContour(float x,float t,float bank){
    float seed=6.28*uSeed+bank*2.14;
    float arch=.025*sin(5.72*x+seed+.29*sin(t*.873))
               +.008*sin(12.4*x+seed+.64*t);
    return .886+.061*(x-.5)+arch+.003*sin(18.*x-.39*t);
  }`,li=`  float wbAmount(float x,float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float dt=t-wbBeat(x);
    float count=smoothstep(-.58,.48,dt);
    float snap=smoothstep(-.182,.229,dt);
    float payment=mix(count,.27*count+.73*snap,high);
    float hold=smoothstep(.81,2.18,dt);
    float phase=1.031*t+5.2*uSeed;
    float pocket=wbPeak((x-.46-.36*sin(phase))*(4.1+.47*cos(.91*t)));
    float small=wbPeak((x-.54-.4*cos(.713*t+6.17*uSeed))*9.4);
    float exchange=.88-.36*pocket-.14*small+.036*sin(7.5*x-1.33*t);
    return mix(payment,exchange,hold*full);
  }
  float wbCut(float x,float t,float bank){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float center=.46+.093*sin(7.6*uSeed);
    float extent=wbPeak((x-center)*(4.98-2.11*full-1.06*high));
    float cost=(.027+.031*full+.033*high)*extent;
    float given=wbAmount(x,t);
    float debit=mix(1.-given,given,bank);
    return .0007+cost*debit;
  }`,ni=`  // The in-plane gilding remains fixed to its folds. Only a thin zone
  // actually curls out of the plane, reversing the facing of the foil.
  vec3 wbLeaf(vec3 dark,float x,float y,float bank,float t,float full,float high){
    float s=uAspect;
    float seed=6.28*uSeed+bank*2.14;
    float dt=t-wbBeat(x);
    float paid=wbAmount(x,t);
    float progress=mix(1.-paid,paid,bank);
    float axis=wbContour(x,t,bank);
    float gap=wbCut(x,t,bank);
    float moment=dLobe(dt*5.);
    float after=dLobe((dt-.32)*3.8);
    float charge=.45+.28*full+.27*high;
    vec2 paper=vec2(x*s,y-axis);
    vec2 grain=paper*vec2(18.,28.)+vec2(seed,17.*bank);
${ii}    float z=paper.y+.026*rag;
    float flank=sign(z);
    float tear=.014*(.18+.82*progress)*(thin.y-.48)+.0052*(dust.x-.5);
    float dist=abs(z)-gap+tear;
    float shadow=dFall(-.006,.0,dist);
    float covered=smoothstep(-.0016,.0018,dist);
    float lip=.008+.005*flake.x+.013*moment+.008*high*progress;
    float curl=dist/lip;
    float edge=dLobe(curl*.81);
    float facing=dLobe((curl-.46-.17*flank-.21*rag)*3.74);
    float back=dLobe((curl-.96-.34*rag)*4.6);
    float burnish=dLobe((dist+.0008)*443.);
    // A broad ivory satin undertone and much tighter, moving reflections.
    float fold=x+.67*z+.036*sin(10.*x+seed-.37*t)+.042*flake.w;
    float sheen=.5+.5*sin(11.24*fold+.87*sin(.79*t+seed)-1.84*paid+seed);
    float reflect=dLobe((sheen-.815)*12.);
    float crest=dLobe((fold-.44-.26*sin(.89*t+seed))*10.3);
    float deposit=1.-progress;
    float filigree=.43*flake.x+.28*thin.z+.18*dust.w+.11*leaf.x;
    float flecks=dLobe((filigree-.534)*34.);
    float worn=smoothstep(.24,.53,filigree+.068*sheen);
    float depth=dLobe((abs(z)-gap)*13.);
    float face=.14+.39*sheen+.087*reflect+.22*crest+.14*filigree;
    vec3 honey=vec3(.953,.54,.128),metal=vec3(1.,.796,.363);
    vec3 ivory=vec3(1.,.956,.86),cold=vec3(.571,.545,.703);
    vec3 light=mix(cold,ivory,.23+.65*sheen+.12*flake.w);
    vec3 silk=light*face*(.26+.74*deposit)*(.51+.49*depth);
    silk+=ivory*(.35*deposit+.297*moment+.19*after)*depth*(.36+.64*sheen);
    float foil=smoothstep(.42,.73,filigree+.23*sheen+.21*edge);
    vec3 leafFace=honey*(.2+.52*flake.x+.29*thin.z)*(.29+.79*sheen);
    leafFace+=metal*(.16*dust.z+.42*reflect+.41*crest+.246*flecks)*worn;
    leafFace+=ivory*pow(max(.001,leaf.z),6.)*(.068+.56*reflect+.62*crest);
    silk=mix(silk,leafFace,(.16+.67*edge+.13*bank)*foil);
    silk*=1.-.71*back;
    float recess=dLobe((curl+1.41)*.82);
    vec3 voidColor=dark*(.69+.31*shadow)+vec3(.125,.071,.144)*recess*(.37+.39*light.g);
    vec3 c=mix(voidColor,silk,covered);
    // A dark underside is visible just before the gold turns over.
    c+=vec3(.344,.152,.047)*dLobe((curl+.22)*6.)*(.39+.41*flake.y);
    float gold=.45+.32*flake.x+.28*leaf.y+.28*moment;
    c+=metal*edge*(.076+.28*worn)*gold;
    c+=ivory*(.33+.57*sheen+.22*moment)*facing*gold*(.34+.76*worn);
    c+=metal*burnish*(.71+.67*flecks+.66*moment);
    c+=honey*(.23+.38*moment)*dLobe(dist*24.);
    float fire=dLobe((dist-.004)*135.)*dLobe((x-.32-.29*sin(.986*t+seed))*8.);
    c+=ivory*fire*(.2+.97*moment+.32*after)*charge;
    // As the last section seats, light spills down from that exact seam.
    float join=(1.-bank)*dLobe((dt-.18)*5.06)*dLobe((x-.57)*3.5);
    c+=ivory*join*dLobe(z*22.)*(.16+.47*high)*(.52+.51*deposit);
    float size=mix(dLobe((x-.46)*5.1),1.,full);
    float projection=dFall(.088,.187,abs(paper.y))*(.14+.86*dLobe((x-.5)*1.72));
    return mix(dark,c,charge*projection*size);
  }`,ci=`  vec3 titheScene(vec2 uv){
    float x=.5+(uv.x-.5)*wbHand(),y=uv.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wbTime();
    vec2 p=vec2(x*uAspect,y);
    vec4 veil=dTap(vec2(p.x*6.+uSeed*47.,p.y*4.+t*.128));
    vec4 waves=dTap(p*vec2(15.,8.)+1.24*veil.xz-vec2(.09,.14)*t);
    float time=t-wbBeat(x);
    float wink=dLobe((time-.19)*4.7);
    float depth=dLobe((y-.55)*2.82);
    vec3 c=vec3(.014,.008,.029)+vec3(.112,.065,.166)*(.21+.64*waves.z)*veil.y;
    c+=vec3(.138,.084,.112)*depth*(.23+veil.z*.57);
    vec3 dark=c;
    if(y>.592)c=mix(c,wbLeaf(dark,x,y,.0,t,full,high),smoothstep(.592,.775,y));
    if(y<.43)c=mix(c,wbLeaf(dark,x,1.048-y,1.,t,full,high),dFall(.294,.43,y));
    float ray=(p.x-.54*uAspect)/max(.129,1.07-y);
    vec4 spread=dTap(vec2(ray*7.13+.11*t,uSeed+.077*t));
    float lance=dTap(vec2(ray*16.96-.051*t,spread.z+.109*t)).y;
    float beam=(.12+.61*spread.r*spread.r+.32*lance*lance)*(.29+.67*veil.y);
    float open=dFall(.73,.894,y)*smoothstep(.139,.818,y);
    c+=vec3(.789,.613,.39)*open*beam*(.12+full*.25+high*.59*wink);
    float drift=.026*t+.091*smoothstep(.81,1.53,t);
    float mote=dDust(p-vec2(.013*sin(1.46*t+4.*y),drift),35.,t,.111);
    float ash=dDust(p+vec2(.008,-.016)*t,64.,t,.074);
    c+=vec3(1.,.813,.48)*(.72*mote+.31*ash)*(.26+.36*full+.27*high+.61*wink);
    return c*(.35+.65*smoothstep(.0,.118,y));
  }`;var la=`
${si}
${li}
`,fi=`
${ni}
${ci}
`;var f2=`
  uniform float uAge,uTier,uAspect,uSeed,uA,uB;
  ${et}
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
  ${sa}
  ${la}
${Q1}
${$1}
${K1}
  void main(){
    float a=position.x,v=position.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float id=float(gl_InstanceID);
    vec4 r=laminaRand(id+1.);
    vec2 q;
    vSky=vec3(.0);
    if(uA==1.)q=peelGold(id,a,v,r,full,high);
    else q=unfoldSeed(id,a,v,r,full,high);
    vec4 center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(q*vec2(2./uAspect,2.),center.z/max(.001,center.w),1.);
    vTurn.z*=enteredPlane(gl_Position.xy);
  }
`,d2=`
  precision highp float;
  uniform float uA,uTier,uAge;
  uniform sampler2D uNoise;
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
${Z1}
`;function di(e){let t=new Ne,a=[],o=[];for(let s=0;s<=18;s++)a.push(s/18,-1,0,s/18,1,0),s<18&&o.push(2*s,2*s+1,2*s+2,2*s+2,2*s+1,2*s+3);t.setIndex(o),t.setAttribute("position",new Z(a,3)),t.instanceCount=0;let i=new q({name:"ManaLaminae",uniforms:e,vertexShader:f2,fragmentShader:d2,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ct});i.forceSinglePass=!0;let r=new E(t,i);return r.position.z=.008,r.frustumCulled=!1,r.renderOrder=-1,r.visible=!1,r}var pi=`  vec4 sprayRandom(float i){
    vec4 r=fract((i+uSeed*53.)*vec4(.1031,.13271,.11369,.1098));
    r+=dot(r,r.wzxy+15.24);
    return fract((r.yxxz+r.xzzw)*r.wzyx);
  }`,ui=`  vec3 throughGill(float t,float b,vec4 rand,float lane){
    vec4 pump=ugPump(t,b);
    float travel=pump.z*(.573+.205*rand.z)+rand.x;
    float d=fract(travel);
    float throat=ugInlet(b);
    float a=d*1.22-.11;
    // Keep a tracer in view at the intake, accelerate in the throat, fan out.
    float q=a-throat;
    float x=a+.143*q/sqrt(q*q+.014);
    float y=ugHeight(x,t,b,lane,pump)+.0039*sin(rand.x*54.+t*3.)*abs(q);
    float side=ugHand()*(1.-2.*b);
    float expose=1.-smoothstep(.07,.162,abs(y-.875));
    if(b>.5){y=1.043-y;expose*=smoothstep(.43,1.24,t);}
    return vec3((x-.5)*side*uAspect,y-.5,expose);
  }`;var X=`
  float dSoft(float x){return 1./(1.+x*x);}
  float dLobe(float x){return exp2(-x*x);}
  float dSpot(vec2 q){return exp2(-dot(q,q));}
  float dFall(float low,float high,float x){return 1.-smoothstep(low,high,x);}
  vec4 dTap(vec2 q){
    vec2 k=fract(q);
    return texture2D(uNoise,(floor(q)+.5+k*k*(3.-2.*k))/256.);
  }
  // Patches of far luminous sediment. Each cell carries one seed; analytic
  // soft profile, no floor edges. Advection is separate from the caustics.
  float dDust(vec2 q,float scale,float t,float radius){
    vec2 f=q*scale;
    vec4 r=texture2D(uNoise,(floor(f)+.5)/256.);
    // Leave room for the core before the cell boundary. Ease out the
    // outer halo to zero on *both* sides before changing seeds.
    vec2 cell=fract(f)-.5;
    vec2 delta=cell-(r.xy-.5)*clamp(1.-4.4*radius,.4,.68);
    float fade=1.-smoothstep(.42,.5,max(abs(cell.x),abs(cell.y)));
    float e=dot(delta,delta)/(radius*radius*(.20+r.w));
    return fade*smoothstep(.62,.98,r.z)*(.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w)
      *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`;var hi=`  float ugTime(){return uAge*(uB==1.?1.13:uB==9.?.92:1.);}
  float ugHand(){return uSeed>.59||uB==7.?-1.:1.;}
  float ugPulse(float z){return exp2(-z*z);}
  float ugInlet(float b){return .49+.053*sin(17.*uSeed+2.3*b)+.055*b;}
  float ugPhase(float t,float b){
    float lag=(uB==11.?2.2:2.84)*b;
    return 2.11*(t-3.15)-lag+.22*sin(1.07*t+uSeed*6.4);
  }`,mi=`  // xy = expansion and discharge, z = integrated travel, w = incident water.
  vec4 ugPump(float t,float b){
    float full=step(2.5,uTier),power=step(3.5,uTier);
    float a=t-.34*b;
    float first=ugPulse(3.36*(a-.67));
    float catchment=power*ugPulse(3.1*(a-1.49));
    float push=power*ugPulse(3.67*(a-1.97));
    float rest=smoothstep(2.01,2.9,a);
    float phase=ugPhase(t,b);
    float open=.5+.5*cos(phase);
    float jet=.5+.5*sin(phase);
    float draw=first*(.57+.43*full)+catchment;
    draw+=rest*full*(.08+.23*open+.69*power*open*open);
    float send=push+.49*ugPulse((a-.99)*4.)+rest*full*(.12+.21*jet+.72*power*jet*jet*jet);
    // Integral of a pressure-driven speed. Its minimum derivative stays
    // positive even at the long pause between strokes.
    float distance=(.146+.069*full)*t+.38*smoothstep(.13,1.19,a);
    float free=max(.0,a-2.26);
    distance+=power*(.65*smoothstep(1.31,2.33,a)+.194*free*free/(free+.125));
    distance-=rest*(.015+.078*power)*cos(phase);
    return vec4(draw,send,distance,first);
  }`,gi=`  float ugStream(float x,float t,float b){
    float v=x-ugInlet(b);
    return .886+.009*sin(5.8*uSeed)+.024*v+.038*b*v+.010*sin(6.7*v+.88*t+2.*b)
      +.024*sin(9.2*v-1.87*t+uSeed*8.)*smoothstep(.03,.47,v);
  }
  float ugSpread(float v,vec4 pump){
    float mouth=1.-smoothstep(-.411,-.025,v);
    float outflow=smoothstep(.034,.57,v);
    return .008+.021*pump.x+mouth*(.128-.056*pump.x)+outflow*(.091-.049*pump.y);
  }
  float ugHeight(float x,float t,float b,float lane,vec4 pump){
    float v=x-ugInlet(b);
    float fanned=smoothstep(.003,.25,v);
    float ribbon=sin(11.*v-2.34*t+5.*lane+3.4*b);
    return ugStream(x,t,b)+ugSpread(v,pump)*lane+.013*fanned*ribbon;
  }`,vi=`  // Accumulate optical depth and local refraction before sampling the current.
  // The same stream is continuous outside and behind the transparent margin.
  void ugFilm(inout vec3 lit,inout vec3 medium,inout vec2 refractUV,
              vec2 p,float side,float layer,float t,float bank,vec4 state){
    float seed=6.283*uSeed+1.43*layer+3.6*bank+side;
    float throat=ugInlet(bank);
    float anchor=throat+.263-.24*layer+.049*side+.064*bank*side;
    float span=.689+.038*side+.032*sin(seed)-.189*layer-.051*bank*side;
    float arc=(anchor-p.x)/span;
    if(arc<=.0||arc>=1.)return;
    float bend=arc*(2.-arc);
    float delayed=.093+.318*layer+.417*arc+.089*side;
    vec2 previous=mix(state.xy,state.zw,delayed);
    float wet=smoothstep(.03,.57,t-.14*arc-.055*layer-.18*bank);
    float pressure=previous.x*(1.-.31*layer);
    float wake=previous.y;
    float und=sin(7.8*arc-1.81*t+seed);
    float tilt=sin(5.4*arc+seed-.82*t);
    // The foot remains broad and rolls into the surrounding water.
    // Only the unsupported fold lifts. Pressure rounds its free edge.
    float cup=4.*arc*(1.-arc);
    float lever=bend*(1.-.58*smoothstep(.67,1.,arc));
    float flex=(.042*pressure-.005*wake+.006*und)*lever;
    float rim=.005+.025*layer+.112*(1.-bend)+.057*arc*arc*arc;
    rim+=flex+.014*tilt*cup+.026*(1.-wet)+.008*side*(arc-.3);
    float d=side*p.y-rim;
    if(d<-.03||d>.159)return;
    float mask=smoothstep(.0,.21,arc)*dFall(.72,1.,arc)*wet;
    float width=(.064+.047*cup+.02*pressure-.018*layer)*(.61+.39*wet);
    float v=d/width;
    vec2 local=vec2(arc*4.9+seed,v*2.81+.21*tilt);
    vec4 pool=dTap(local+vec2(.093*t,.064*t));
    vec4 cell=dTap(local*2.96+1.81*pool.xw+vec2(.17*t,seed));
    vec4 grain=dTap(local*6.8+1.36*cell.yz+.56*pool.zw);
    float fold=.61*(pool.g-.5)+.29*(cell.w-.5)+.1*(grain.x-.5);
    float seam=d+.014*fold;
    float inside=smoothstep(-.0018,.0027,seam);
    float fall=dFall(.26,1.04,v);
    float belly=sqrt(max(.0,1.-(1.-2.*v)*(1.-2.*v)));
    float body=inside*fall*mask;
    float incidence=.49+.31*tilt+.16*und+.35*pressure;
    float band=seam*(55.-14.*pressure);
    float normal=dLobe(band)*(.52+.26*incidence)+.21*belly+.24*fold;
    float facing=normal+.19*pool.b+.13*cell.x+.044*grain.y;
    float convergence=dLobe((facing-.706)*14.);
    float glint=dLobe((facing-.901)*27.)*smoothstep(.32,.74,cell.b+.22*tilt);
    float web=dLobe((cell.r+.115*grain.z+.16*pool.x-.677)*18.);
    float focus=body*(.5+.52*pressure+.16*wake);
    float rimLight=dLobe(seam*465.);
    float lip=dLobe((seam-.007)*99.);
    // Bend transmitted streaks into the curved surface; leave the
    // uncompressed water in the channel and particle trajectories alone.
    float lens=body*(.82*normal+.27*fold);
    refractUV+=lens*vec2(.043*(cell.y-.48)+.026*und,-side*(.034+.014*pressure));
    vec3 jade=mix(vec3(.014,.59,.43),vec3(.39,.94,.37),.17+.58*pool.z);
    if(side<.0)jade=mix(vec3(.02,.43,.65),vec3(.076,.91,.68),.14+.61*pool.z);
    vec3 edge=mix(vec3(.42,1.,.94),vec3(.921,1.,.65),.34+.32*tilt);
    float dense=body*(.52+.49*belly+.29*lip);
    vec3 absorb=vec3(.54,.27,.43)*dense;
    medium*=1.-absorb;
    lit*=1.-absorb;
    float gap=1.-.71*dLobe((seam-.016)*83.);
    float soft=dLobe((seam-.013-.018*pool.x)*31.);
    float daylight=smoothstep(.16,.86,pool.z+.32*cell.y-.14*tilt);
    float splash=dLobe((pool.x+.146*cell.y+.064*grain.g-.67)*21.);
    lit+=jade*body*gap*(.11+.17*belly+.105*pool.x+.076*und+.043*pressure);
    lit+=jade*body*soft*daylight*(.026+.28*splash);
    lit+=edge*body*(.059+.41*web)*splash*daylight;
    lit+=jade*focus*(.21*web+.17*convergence+.092*lip);
    lit+=edge*focus*(1.13*glint+.11*convergence+.049*grain.x);
    float reflecting=.21+1.31*smoothstep(.32,.95,cell.y+.19*tilt+.15*und);
    float crest=dLobe((seam-.0031-.002*cell.y)*523.);
    float speck=dLobe((grain.w-.67)*10.)*smoothstep(.63,.87,grain.x);
    lit+=edge*mask*crest*(.27+.87*daylight)*(.28+.39*wake);
    lit+=vec3(.69,1.,.98)*body*speck*(.15+.56*daylight);
    lit+=edge*mask*rimLight*reflecting*(.62+.61*pressure);
    lit+=jade*mask*dLobe(seam*72.)*(.049+.107*reflecting);
  }`,bi=`  vec3 ugChannel(vec3 col,vec2 p,float bank,float t,float full,float high){
    vec4 pump=ugPump(t,bank);
    float u=p.x-ugInlet(bank);
    float across=p.y-ugStream(p.x,t,bank);
    float narrow=ugSpread(u,pump);
    vec4 delayed=ugPump(t-.331,bank);
    vec4 state=vec4(pump.xy,delayed.xy);
    vec2 q=vec2(p.x,across);
    vec3 lit=vec3(0.),medium=vec3(1.);
    vec2 bend=vec2(0.);
    if(full>.5)ugFilm(lit,medium,bend,q,-1.,1.,t,bank,state);
    if(high>.5)ugFilm(lit,medium,bend,q,1.,1.,t,bank,state);
    ugFilm(lit,medium,bend,q,-1.,0.,t,bank,state);
    if(full>.5)ugFilm(lit,medium,bend,q,1.,0.,t,bank,state);
    float lens=(across+bend.y)/(.012+narrow);
    float flare=dLobe((u-.03)*3.12)*pump.x;
    // Keep a little memory in the water. Discharge travels downstream
    // from the aperture instead of lighting the entire channel at once.
    float downstream=max(.0,u);
    float jet=mix(pump.y,delayed.y,smoothstep(.0,.41,downstream));
    float pressure=jet*smoothstep(-.19,.26,u);
    float tide=.19+.55*pump.w+.51*pressure+.34*flare;
    vec2 phase=vec2((u+bend.x-pump.z)*4.3,lens*4.1);
    vec4 water=dTap(phase+vec2(uSeed*14.,bank*3.));
    vec4 fluid=dTap(phase*vec2(1.85,3.81)+water.xy*1.33);
    float part=dLobe((water.z+.17*fluid.r-.53)*10.2);
    float groove=sin(6.5*lens+water.r*5.+.62*fluid.g);
    float ridge=dLobe((groove-.11)*4.);
    vec3 ray=vec3(.106,.79,.98),pale=vec3(.73,1.,.921);
    float flow=dLobe(lens*(.936-.19*pressure))*(.25+water.y*.35+part*.4+.21*ridge);
    float sweep=u-.22;
    float wake=dLobe(sweep*5.1)*smoothstep(.025,.239,u)*jet;
    float intake=smoothstep(.0,.36,pump.x-delayed.x)*dLobe((u+.242)*5.4)*high;
    col+=vec3(.12,.87,.73)*intake*flow*(.69+.68*part);
    float spray=dLobe((abs(lens)-.48-.19*water.z)*4.1);
    col+=ray*(.11*flare*spray+1.2*spray*wake*(.18+.39*ridge));
    col+=pale*wake*flow*(.47+.76*part);
    col+=ray*tide*flow*(.61+.39*full);
    col+=pale*tide*ridge*part*dLobe(lens)*(.14+.59*pressure);
    col+=vec3(.22,.88,.67)*dLobe(u*7.)*dLobe(across*24.)*(.08+.19*flare+.28*pressure);
    return col*medium+lit;
  }`,yi=`  vec3 gillScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=ugTime(),x=.5+(uv.x-.5)*ugHand(),y=uv.y;
    vec2 p=vec2(x*uAspect,y);
    vec4 sea=dTap(p*vec2(5.2,6.)+vec2(.123*t,uSeed*11.));
    vec4 veil=dTap(p*vec2(15.,11.)+sea.xy*1.35+vec2(-.14*t,.071*t));
    vec4 detail=dTap(p*vec2(39.,25.)+veil.yz*.91-vec2(.19*t,0.));
    float s=(p.x-.37*uAspect)/max(.13,1.2-y);
    float rays=dTap(vec2(7.*s+.15*t,sea.z+.089*t)).w;
    float stem=dTap(vec2(19.*s+.23*t,veil.z)).g;
    float light=dLobe(s*1.76)*(.07+.61*rays*rays+.29*stem*stem);
    vec3 deep=vec3(.003,.029,.078)+vec3(.008,.154,.224)*(.11+.68*sea.y+.23*veil.x);
    vec3 c=deep+vec3(.124,.68,.81)*(.078+.31*light)*(.25+.89*y*y);
    float windows=dLobe((sea.w+.206*veil.r+.073*detail.x-.617)*15.);
    c+=vec3(.031,.47,.444)*windows*(.17+.75*light)*(.12+.19*high);
    float motes=dDust(p-vec2(.015,.022)*t,21.,.93*t,.089);
    float spores=dDust(p+vec2(.016,-.011)*t,51.,t,.069);
    c+=vec3(.44,.887,.93)*(.61*motes+.31*spores)*(.37+.45*full+.31*high);
    if(y>.65)c=mix(c,ugChannel(c,vec2(x,y),0.,t,full,high),smoothstep(.65,.76,y));
    if(high>.5&&y<.35){
      vec2 lower=vec2(1.-x,1.-y+.046);
      vec3 through=ugChannel(c,lower,1.,t,full,high);
      c=mix(c,through,.87*dFall(.254,.35,y)*smoothstep(.42,1.2,t));
    }
    float shade=.48+.33*full+.19*high;
    return c*shade*(.39+.61*smoothstep(.0,.108,y));
  }`;var so=`
${hi}
${mi}
${gi}
`,xi=`
${vi}
${bi}
${yi}
`;var ki=`  float coalTime(){return uAge*(uB==1.?1.11:uB==4.?.933:1.);}
  float coalHand(){return uSeed>.54?-1.:1.;}
  float brPulse(float v){return exp2(-v*v);}
  float brSeat(float branch){return .172+.047*sin(13.*uSeed)+branch*.105;}
  float brColumn(float y,float t,float branch){
    float wave=uSeed*8.71+branch*3.81;
    float into=smoothstep(.112,.355,y);
    float open=smoothstep(.736+.047*branch,1.03+.018*branch,y);
    float reach=(uB==7.?.652:.483)-.219*branch+.109*sin(2.27*t+wave)+.064*sin(y*24.-2.7*t+wave);
    float tilt=.016*sin(y*23.-t*2.21+wave)+.023*cos(y*12.-t*1.6+wave)+.031*sin(36.*y-t*3.+wave)*smoothstep(.70,.86,y);
    return mix(brSeat(branch),.047,into)+tilt*(.1+.79*into)+open*reach;
  }`,wi=`  // x = ignition time relative to the front, y = start height,
  // z = local fuel, w = time since the foot caught fire.
  vec4 brEvent(float t,float branch){
    float full=step(2.5,uTier);
    float tail=step(3.07,t);
    float span=4.96+.58*uSeed;
    float loop=mod(max(.0,t-3.07),span);
    float start=.258+full*(.682-.064*branch);
    float tip=mix(start,.291+full*(.59-.034*branch),tail);
    float launch=mix(.89,1.02+branch*1.86,tail);
    float a=mix(t,loop,tail)-launch;
    float duration=.51+full*(.43+.137*branch);
    return vec4(a,tip,mix(1.,.55,tail),a-duration);
  }`,Ti=`  vec3 cinder(float t,vec4 r,float i){
    float high=step(3.5,uTier),full=step(2.5,uTier);
    float branch=high*step(.52,r.x);
    float late=step(3.07,t);
    float launch=1.44+.41*full+.137*branch;
    float initial=mix(.04,launch,step(.21,r.y));
    float dt=t-initial-.237*r.z;
    float age=dt;
    if(late>.5){
      age=mod(t-3.07,4.96+.58*uSeed)-launch-.17-1.86*branch-.31*r.z;
    }
    float heat=1.-.34*late;
    float rise=max(.0,age);
    float lift=rise*(.24+.59*r.w)*(.48+.52*high)*heat/(1.+rise*1.11);
    float y=.121+lift;
    float offset=(r.y-.47)*.16+.11*sin(6.*rise+r.z*5.)*rise+(r.z-.53)*rise*.54;
    float x=mix(brSeat(branch),brColumn(y,t,branch),.74*smoothstep(.0,.214,lift))+offset;
    float glow=smoothstep(.0,.07,age)*(1.-smoothstep(.29,.90,age));
    glow*=.64+.34*r.x+.17*sin(t*11.+r.z*72.);
    if(r.y<.23&&full>.5){
      // A few specks of hot soot stay in the outgoing gas even while
      // the flame front travels towards them from above.
      float drift=fract(r.w+t*(.139+.057*r.z));
      y=.131+drift*.906;
      x=brColumn(y,t,branch)+.16*(r.z-.53)+.029*sin(t*3.+r.x*16.);
      glow=smoothstep(.0,.12,drift)*(1.-smoothstep(.739,1.,drift))*(.27+.18*r.w+.11*sin(4.2*t+19.*r.x));
    }
    return vec3((x-.5)*uAspect*coalHand()*(1.-2.*branch),y-.5,glow*(r.y<.23&&full>.5?1.:heat));
  }`,Si=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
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
    smoke*=dFall(.193,.26,abs(offset));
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
    mixAir+=flameHue*slip;
    mixAir+=vec3(.96,.22,.091)*bed*match*life*(.27+.84*sheet);
    mixAir+=vec3(.37,.098,.039)*scattering*cover*(.18+.36*flame+.26*feed+.21*high);
    float flare=brPulse(7.86*(event.w-.27))*life*high;
    mixAir+=vec3(.26,.073,.039)*scattering*flare;
    return mix(sky,mixAir,smoke);
  }`,Ri=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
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
    float split=brPulse((tA-.42)*3.74)*high*lit;
    float spread=brPulse((x-.17-.927*tA)*5.96)*split;
    ridge+=vec3(1.08,.28,.067)*spread*(.54+1.42*seam)*dLobe(tail*14.);
    ridge+=brFlame((.7+.53*ash.g)*lip*kindle);
    return mix(c,ridge,dFall(.26,.34,y));
  }`,Li=`  vec3 coalScene(vec2 uv){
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
  }`;var p2=`  float tmSq(float x){return x*x;}
  float tmG(float x){return exp2(-x*x);}
  float tmCut(float a,float b,float x){return 1.-smoothstep(a,b,x);}
`,u2=`  vec4 tmCloud(vec2 p,float t){
    vec4 v=dTap(p);
    mat2 r=mat2(1.65,1.28,-1.28,1.65);
    p=r*p+vec2(5.3,t*.063);
    v+=.52*dTap(p);
    p=r*p+vec2(t*.12,-.19*t);
    v+=.27*dTap(p);
    return .516*(v+.147*dTap(r*p));
  }
  // Height and derivative of the same three crests. Fine ripples are
  // optically significant even when their displacement is sub-pixel.
  vec2 tmWave(float x,float t,float push){
    vec3 w=vec3(20.2,43.,79.);
    vec3 a=vec3(.006,.0034,.0019)*(.56+push);
    vec3 phi=x*w+vec3(1.21,-1.73,2.08)*t+vec3(.0,1.57,.88);
    return vec2(dot(sin(phi),a),dot(cos(phi),w*a));
  }
`,h2=`  // Distinct sizes and flight times. Points travel on a rising or a
  // falling branch of a ballistic arc; sparkles are restricted to its wake.
  vec3 tmSpray(vec2 p,float k,float hot,float drive,float side){
    float scale=48.+k*27.;
    vec2 v=p*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 q=fract(v)-.5-.61*(r.xy-.5);
    float size=.034+.094*r.w*r.w;
    float e=dot(q,q)/tmSq(size);
    float a=tmCut(.26,1.18,e);
    float front=tmG((p.x-side)*11.);
    vec3 col=mix(vec3(.36,.86,1.),vec3(1.,.67,.32),hot);
    float glint=exp2(-dot(q+size*vec2(.37,.43),q+size*vec2(.37,.43))*8./tmSq(size));
    return (col*(a*(.24+.92*tmG((e-.52)*5.))+.083*exp2(-e*.21))
       +vec3(1.,.92,.79)*1.64*glint)*smoothstep(.53,.92,r.z)*drive*(.4+.61*front);
  }

`,m2=`  // Light scattered by curved liquid films, with two off-axis glints.
  // Cell motion is vertical, never tied to the amplitude of a pulse.
  vec3 tmFilm(vec2 p,float speed,float phase,float size,float threshold,float heat){
    vec2 coord=(p+vec2(.007*sin(8.*p.y+phase),-speed*phase))*size;
    vec2 cell=floor(coord);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 q=(fract(coord)-.5-.48*(r.xy-.5))/(.061+.143*r.z*r.z);
    float rad=dot(q,q);
    float nz=sqrt(max(0.,1.-rad));
    float light=tmG((rad-.78)*5.)*(.47+.43*q.y-.23*q.x);
    float catchSun=tmG(length(q-vec2(-.34,.46))*4.6);
    float bounce=tmG(length(q+vec2(-.24,.67))*3.8);
    vec3 film=mix(vec3(.31,.79,1.),vec3(1.,.45,.065),heat);
    float scatter=smoothstep(threshold,.99,r.w)*tmCut(.88,1.12,rad);
    return scatter*(film*(light*.72+.16*nz+1.3*bounce)+vec3(1.,.94,.83)*catchSun);
  }

`,yt=p2+u2+h2+m2;var lo=`  // Turbulent convection, not synchronous opacity changes.
  vec4 forgeFlow(vec2 flow){
    vec4 a=dTap(flow);
    vec4 b=dTap(flow*2.27+1.68*(a.gb-.5));
    vec4 f=dTap(flow*5.91+1.52*(b.xy-.5));
    return .51*a+.32*b+.17*f;
  }
  vec3 forgeMetal(float k,float rim){
    vec3 col=vec3(.58,.034,.008)*k+vec3(.97,.327,.022)*k*k;
    vec3 hot=mix(vec3(1.,.41,.033),vec3(1.,.96,.67),smoothstep(.79,1.38,k));
    return mix(col,hot*(1.+.57*rim),smoothstep(.47,1.06,k));
  }
`,qe=`  vec3 brFlame(float density){
    float warm=clamp(density,.0,1.06);
    float hot=warm*warm;
    return vec3(.91,.044,.008)*warm+vec3(.92,.389,.017)*hot
      +vec3(.59,1.13,.69)*hot*hot*1.24;
  }
`;var xt=`  vec4 inkCloud(vec2 p){
    vec4 a=dTap(p);
    vec4 b=dTap(p*2.41+1.37*(a.yz-.5));
    vec4 c=dTap(p*5.8+1.61*(b.wx-.5));
    return .54*a+.31*b+.15*c;
  }
`;var no=`
${ki}
${wi}
${Ti}
`,Ci=`
${qe}${Si}
${Ri}
${Li}
`;var Ei=`
  ${X}
  ${so}
  ${xi}
  ${no}
  ${Ci}
  ${la}
  ${fi}
  ${sa}
  ${ri}
  vec3 renderScene(vec2 uv){
    if(uA==1.)return titheScene(uv);
    if(uA==9.)return samaraScene(uv);
    if(uA==6.)return gillScene(uv);
    return coalScene(uv);
  }
`,g2=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA;
  ${et}
  varying vec2 spot;
  varying vec3 radiance;
  ${so}
  ${no}
${pi}
${ui}
  void main(){
    float i=float(gl_InstanceID);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec4 r=sprayRandom(i+1.);
    vec2 loc,prev;
    float size,lifetime;
    vec3 color;
    if(uA==6.){
      float t=ugTime();
      float bank=high*step(88.,i);
      float lane=(r.y-.5)*1.74;
      vec3 now=throughGill(t,bank,r,lane);
      vec3 before=throughGill(t-.014,bank,r,lane);
      vec4 pump=ugPump(t,bank);
      loc=now.xy;prev=before.xy;
      size=.00071+.00141*r.w*r.w;
      color=mix(vec3(.33,.86,1.),vec3(.79,1.,.46),r.z*r.z);
      lifetime=now.z*(.41+.68*r.w+.21*pump.y+.31*pump.x);
    }else{
      float t=coalTime();
      vec3 now=cinder(t,r,i);
      vec3 before=cinder(t-.014,r,i);
      loc=now.xy;prev=before.xy;
      color=mix(vec3(1.14,.169,.014),vec3(1.41,.898,.27),r.w*r.w);
      size=.00072+.00156*r.w*r.w;
      lifetime=now.z;
    }
    vec2 dir=loc-prev;
    float d=length(dir);
    vec2 along=d>.000001?dir/d:vec2(0.,1.);
    float lengthPx=size+min(.006,d*.62);
    spot=position.xy*2.;
    vec2 here=loc+along*lengthPx*(spot.y-1.)*1.86+vec2(-along.y,along.x)*size*spot.x*2.23;
    float fade=smoothstep(.07,.33,uAge);
    if(uTier<2.5)fade*=1.-smoothstep(1.72,2.29,uAge);
    radiance=color*lifetime*fade*(.46+.29*full+.25*high);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(here*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    radiance*=enteredPlane(gl_Position.xy);
  }
`,v2=`
  precision highp float;
  varying vec2 spot;
  varying vec3 radiance;
  void main(){
    float f=dot(spot,spot);
    float core=exp2(-11.*f)+.24*exp2(-4.*f);
    gl_FragColor=vec4(radiance,core*(.78+.22*spot.y));
  }
`;function Mi(e){let t=new Ne;t.setAttribute("position",new Z([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),t.setIndex([0,1,2,2,1,3]),t.instanceCount=0;let a=new q({name:"ManaSuspension",vertexShader:g2,fragmentShader:v2,uniforms:e,blending:ke,depthWrite:!1,depthTest:!0,transparent:!0,toneMapped:!1}),o=new E(t,a);return o.position.z=.008,o.frustumCulled=!1,o.renderOrder=-1,o.visible=!1,o}var Pi=`  vec4 sampleDrop(float id){
    vec4 r=fract((id+13.*uSeed)*vec4(.1031,.13787,.0998,.11369));
    r+=dot(r,r.ywxz+19.19);
    return fract((r.xxyz+r.yzzw)*r.zywx);
  }`,Fi=`  vec2 molten(float t,vec4 rnd,float high,float spare,float ember){
    float part=t+ember*(.2-rnd.y*.28);
    float beat=.88;
    float start=.235+.285*rnd.x;
    float dt=max(0.,part-start);
    float speed=.24+.64*rnd.y;
    float mass=.46+.51*rnd.x;
    float x=.108+.014*rnd.x+dt*speed;
    float startY=.737+.087*rnd.z;
    float up=.47+.31*rnd.w;
    float y=startY+(up-mass*dt)*dt;
    float free=max(0.,part-beat);
    float run=free*free/(free+.085);
    // Free droplets continue falling. The rest land in the same hot fold,
    // then leave with different speeds according to mass and distance.
    float catchAt=beat+(1.-high)*(.25*rnd.z-.14);
    float grip=smoothstep(catchAt,catchAt+.18+.07*rnd.x,part)*(1.-spare);
    x+=grip*run*(.61+.61*rnd.z-.34*rnd.x);
    float ridge=forgeCrest(x,forgeTime());
    float lane=ridge+(.013+.061*rnd.w)*(1.-.52*run)-.123*run*run+.012*sin(22.*x+rnd.y*19.);
    return vec2(x,mix(y,lane,grip));
  }`,Ai=`  vec2 crumble(float phase,vec4 r,float side){
    float k=clamp(phase,0.,1.);
    float start=mix(.068+.238*r.x,.284+.139*r.x,side);
    float x=mix(start,.027+.044*r.y,smoothstep(.0,.39,k));
    x+=.017*sin(k*9.+r.z*5.)+.011*cos(k*18.+r.x*4.);
    float end=leafRoot(phase)+.041*(r.x-.42);
    x=mix(x,end,smoothstep(.875,1.,k));
    x=mix(x,1.-x,side);
    float y=mix(.922+.039*r.z-.032*r.x-.064*side,.109,k*(.29+.71*k));
    return vec2(x,y);
  }`;var _i=`  float fg(float a){return exp2(-a*a);}
  float forgeSign(){return (uB==9.||uB==5.||uCut==2.||uSeed>.69)?-1.:1.;}
  float forgeTime(){return uAge*(uB==1.?1.14:uB==9.?.88:1.);}
  float forgeSeed(){return uSeed*19.+uCut*2.3;}
  float forgeFoot(float y,float t){
    float low=1.-smoothstep(.12,.79,y);
    float turn=smoothstep(.715,.924,y);
    // Pin the source in the pool. Both bends propagate towards the shoulder.
    float sway=.014*sin(y*13.-t*3.61+forgeSeed())+.01*cos(y*6.-t*1.78);
    return .047+turn*.134+low*low*(uB==9.?.42:.23)+sway*smoothstep(.078,.32,y);
  }`,qi=`  // A slug leaves the vent before it reaches the shoulder. The leading
  // edge and the slower recovery pass through the sheet only once per load.
  float forgeLoad(float t){
    if(uTier<3.5||t<2.9)return 0.;
    float period=4.58+.56*uSeed;
    float phase=mod(t-3.23-.47*uSeed,period)-1.7;
    return smoothstep(-.32,.014,phase)*(1.-smoothstep(.014,.7,phase));
  }
  float forgeStrain(float x,float t){
    float run=max(0.,x-.165);
    return forgeLoad(t-run*(1.12+.18*run))*fg((x-.204)*1.31);
  }`,zi=`  float forgeCrest(float x,float t){
    float z=x-.166;
    float sweep=uB==2.||uCut==1.?1.:0.;
    float bow=uB==9.?.136:.086;
    float h=.873+z*(.163-.063*sweep)-bow*2.8*z*z;
    h+=.012*sin(10.*x-1.8*t+forgeSeed())+.008*sin(19.*x-2.71*t+.72);
    h-=.048*sweep*z+.056*step(1.5,uCut)*z;
    if(uTier>3.5&&t>3.)
      h+=.049*forgeStrain(x,t)-.014*forgeStrain(x,t-.39);
    return h;
  }
  float forgeCatch(float t){return .5+.5*cos(1.72*t+.65*sin(.91*t+forgeSeed()));}`,b2=`    // A pool seen edge-on. The outgoing compression reaches the lips in order.
    if(y<.36){
      float floorY=.128+.041*x+.026*sin(x*4.+seed);
      float depth=floorY-y;
      float perspective=1./(.51+max(-.071,depth)*3.7);
      vec2 q=vec2((x-.24)*s*7.,.94)*perspective;
      vec4 ash=forgeFlow(q+vec2(-.19*t,.11*t));
      vec4 rock=dTap(q*vec2(6.,14.)+ash.ba*2.9);
      lipY+=.018*(ash.z-.5)+.008*(rock.y-.5)+.009*sin(vent*29.+seed);
      float seam=ash.y+.128*(rock.z-.5)-.53;
      float vein=fg(seam*24.)*.57+fg(seam*12.)*.43;
      float warmth=.46+.41*smoke.y+.38*sin(5.*x-.88*t+seed);
      float pressure=fg((t-.13-.34*abs(x-source))*5.4)+peak*fg((t-1.11-.35*abs(x-source))*5.8);
      pressure+=.64*charge*fg(vent*10.);
      float heat=vein*(.22+.49*warmth+pressure*.58)+.086*rock.y;
      vec3 basalt=vec3(.095,.035,.039)*(.41+.91*rock.r)+forgeMetal(heat,ash.w)*glow;
      c+=ember*fg(depth*21.)*(.06+.29*pressure+.29*ash.z)*glow;
      c=mix(c,basalt,smoothstep(-.051,.025,depth+.059*(ash.z-.5)));
      float crack=fg(vent*9.4)*fg(lipY*37.);
      float pool=fg(vent*(14.4-2.2*heavy))*fg(lipY*61.);
      float depthHeat=.63+.25*pressure+.15*ignite+.12*breathe;
      float sourceHeat=depthHeat*(.48*crack+.87*pool+.36*vein*crack);
      c+=forgeMetal(sourceHeat,.29*rock.x)*glow*(.83+.45*ash.x);
    }`,y2=`    // Free plume at the outer shoulder. The leading lip travels upwards.
    if(x<.68||y<.32){
      float lift=rise*(.92-.24*sweep);
      float distanceUp=max(.0,above);
      float travel=t-distanceUp*.38;
      float feed=smoothstep(.08,.31,travel)*(1.-smoothstep(.95,1.47,travel));
      float flowPulse=full*forgeCatch(t-distanceUp*1.64)*rest;
      float arrived=1.-smoothstep(lift+.013,lift+.166,y-.19*sweep);
      float base=fg((y-.185)*8.);
      float taper=1.-smoothstep(.77,.94,y);
      float slug=forgeLoad(t+1.36*(1.-smoothstep(.07,.87,y)));
      float shape=.017+.022*base+.008*full+.012*heavy+.01*feed+.017*slug;
      float advect=y-flow*.427;
      vec2 gas=vec2(d*17.+.71*sin(6.4*advect+seed),advect*6.);
      vec4 n=forgeFlow(gas+vec2(seed,.0));
      float strip=(d+.056*(n.y-.5)+.032*(n.z-.5))/shape;
      float heat=fg(strip*1.13)*(.12+1.22*n.x+.39*n.z);
      float thread=fg((strip+.45-.77*n.w)*5.4)*(.2+.8*n.x);
      float root=smoothstep(-.012,.014,lipY+.006*(n.w-.5));
      float coreTemp=mix(.86*fg(d*(24.-4.*heavy)),heat+thread*.53,smoothstep(.009,.072,lipY));
      float jet=coreTemp*taper*arrived*(.69+.57*feed+.13*heavy+.11*flowPulse+.54*slug)*root;
      float bed=fg(lipY*25.)*fg(d*12.2)*arrived;
      c+=bed*fg(d*24.)*gold*(.14+.34*feed+.13*flowPulse)*glow;
      c+=bed*(ember*(.18+.26*n.z)+gold*(.09+.28*feed+.11*flowPulse)*n.x);
      c+=forgeMetal(jet,thread)*glow+ember*fg(d*9.)*taper*arrived*glow*n.y*.29*root;
    }`,x2=`    if(y>.46){
      float h=.009+.013*full+.016*burst+.008*peak*wake+.008*strain;
      float advance=.39*t+.26*(1.-exp(-3.8*t))+.33*smoothstep(.86,1.62,t);
      vec2 along=vec2((x-advance)*5.+seed,edge*33.);
      vec4 q=forgeFlow(along);
      vec4 l=dTap(vec2(7.*(x-advance),edge*117.+2.4*q.y));
      float warp=(q.x-.5)*(.051-.034*burst-.026*strain)+.013*(l.z-.5);
      float core=(edge+warp)/h;
      float sheet=fg(core*1.67)*(.26+.74*q.w);
      float curls=fg((core+.47+.37*sin(x*10.-t*2.7)+.47*q.y)*5.8);
      float sparks=smoothstep(.38,.76,l.r*.58+q.w*.42);
      float rim=fg((core-.18)*10.)*(.18+.92*sparks);
      float molten=sheet+.39*curls+.19*rim+.16*fg(core*.68);
      vec3 forgeSheet=forgeMetal(molten*(.66+.49*drive),rim)*.82;
      forgeSheet+=argent*(rim+.43*curls)*(.15+.91*burst+.43*peak*wake);
      // The compressed lip whitens only on the face towards the light.
      if(strain>.001){
        float fold=fg((core-.58-.16*q.b)*5.1);
        forgeSheet+=argent*strain*(.41+1.18*sparks)*fold;
        c+=argent*strain*fg((edge-.037)*19.)*(.12+.38*smoke.w)*window;
      }
      // Rays originate in one broad white opening. The dark gaps linger.
      float fall=max(.015,.13-ray.y);
      float angle=(ray.x-.86*ray.y)/fall;
      float pressure=(.16+.43*full+.24*peak+.54*ignite+.33*breathe);
      vec4 silk=dTap(vec2(angle*5.3+.23*t,.34*t+seed));
      float light=fg((angle+.46)*1.53)*fg(ray.y*3.3);
      float curtain=light*(.22+.58*silk.z*silk.z+.17*dTap(vec2(47.*angle,t*.27)).w);
      float ceiling=smoothstep(-.067,.023,edge+warp);
      c+=argent*pressure*curtain*(.09+.84*ceiling)*(.42+.58*smoke.w);
      c+=argent*glow*fg(length(ray)*10.)*(.33+.33*meet);
      c+=forgeSheet*window*drive+gold*window*fg(core*.59)*(.23+.31*burst)*dusk;
      c+=ember*fg((edge+.053)*11.)*window*drive*.27;
      float flash=(.75*meet+peak*clampDown+.26*breathe+.14*full);
      c+=argent*(hotSpot*1.57+pinch*fg(edge*32.)*.74)*flash;
      c+=gold*fg((edge-.018)*56.)*fg(z*18.)*flash;
    }`;function k2(e={}){return`  vec3 forgeScene(vec2 uv){
    float hand=forgeSign();
    float x=(uv.x-.5)*hand+.5,y=uv.y,s=uAspect,t=forgeTime();
    float full=step(2.5,uTier),peak=step(3.5,uTier);
    float seed=forgeSeed();
    float sweep=uB==2.||uCut==1.?1.:0.;
    float heavy=uB==9.?1.:0.;
    float keen=step(1.5,uCut);
    float rise=smoothstep(.03,.50,t);
    float meet=fg((t-.59)*5.5);
    float clampDown=fg((t-.895)*11.2);
    float rest=smoothstep(1.66,2.68,t);
    float wave=forgeCatch(t);
    float breathe=rest*wave*wave;
    float charge=forgeLoad(t+1.36);
    float strain=peak>.5&&t>3.?forgeStrain(x,t):.0;
    float ignite=smoothstep(.19,.53,t)*(1.-smoothstep(.93,1.43,t));
    float glow=.27+.34*full+.22*peak+.46*meet+.27*breathe;
    float flow=t+.42*(1.-exp(-3.8*t));
    vec3 gold=vec3(1.,.621,.235);
    vec3 argent=vec3(1.,.923,.755);
    vec3 ember=vec3(1.,.108,.019);
    float d=(x-forgeFoot(y,t))*s;
    float source=.047+(heavy>.5?.42:.23);
    float baseY=.093+.013*sin(source*4.+seed);
    float above=y-baseY;
    float path=forgeCrest(x,t);
    float edge=y-path;
    float z=(x-.165)*s;
    vec2 p=vec2(s*x,y);
    float haze=fg(length(vec2(.89*z,y-.857))*4.66);
    float foot=fg((y-.13)*6.2);
    vec4 smoke=forgeFlow(p*vec2(6.,4.)+vec2(.1,-.26)*flow+seed);
    float dusk=.17+1.23*smoke.x*smoke.y;
    vec3 c=vec3(.022,.012,.026)+vec3(.14,.032,.026)*dusk;
    c+=vec3(.13,.104,.108)*fg((x-.91)*2.7)*smoothstep(.12,.91,y)*dusk;
    c+=vec3(.27,.056,.01)*haze*(.27+.8*dusk)*(glow+peak*clampDown);
    c+=ember*foot*glow*dusk*(.27+.27*heavy);
    // Keep the molten opening fixed in the crust. A small hot seam
    // spreads along the vent lip under the column, even at low pressure.
    float vent=(x-source)*s;
    float lipY=above;
${e.moltenPool??b2}
${e.plumeRise??y2}
    // Incandescent air bends down into the droplet fan. Local pressure
    // tightens loose eddies into long, thin, hot laminae at the hit.
    // One travelling front. The impact changes the leading lip's speed
    // without replacing its position. The wake cools from near to far.
    float launched=smoothstep(.28,.86,t);
    float push=smoothstep(.85,1.79-.14*keen,t);
    float end=.23+.28*full;
    float front=mix(.12+(end-.12)*launched,.105+.19*launched+.99*push,peak);
    float local=t-max(.0,x-.165)*(.57-.13*keen);
    float burst=peak*smoothstep(.829,.959,local)*(1.-smoothstep(1.36,2.07,local));
    float breath=rest*forgeCatch(t-.95*x);
    float wake=breath*breath;
    float drive=.23*full+.28*peak+burst+.36*wake+.31*meet+.52*strain;
    float reach=rise*(1.-smoothstep(front-.105,front+.123,x));
    float cool=peak*smoothstep(1.36,2.07,local);
    reach*=1.-cool*smoothstep(.49,1.12,x)*(.94-.39*wake-.62*strain);
    reach*=mix(.16+.36*full,1.,smoothstep(.77,1.03,t));
    float window=reach*smoothstep(.012,.165,x);
    float pinch=(.62+.38*peak)*fg((z+.013)*10.);
    vec2 ray=vec2((x-.82)*s,y-.998);

    float hotSpot=fg(length(vec2(z,y-.873))*23.);
${e.loadedFold??x2}
    float fleck=dDust(p-vec2(.018,.06)*flow,37.,flow,.117);
    c+=gold*fleck*(.13+.53*full+.5*peak)*(foot+.21+haze);
    return c*(.65+.26*full+.12*peak)*(.61+.39*smoothstep(.0,.127,y));
  }`}var Bi=k2();var Di=`
${_i}
${qi}
${zi}
`,Jh=`
${lo}${Bi}
`;var Ii=`  float leafSign(){return uB==5.||uB==1.||uSeed<.42?-1.:1.;}
  float leafTime(){return uTier<2.5?uAge:uAge*(uB==1.?1.18:uB==9.?.89:1.);}
  float leafPulse(float t){return .5+.5*sin(1.43*t+uSeed*6.28+.67*sin(.93*t));}
  float leafRoot(float t){return .076+.021*sin(uSeed*27.);}
  float leafLanding(){return 1.12;}
  float leafSwell(float t){
    return smoothstep(leafLanding(),2.34,t)+.097*exp2(-pow(abs(t-2.19)*3.35,2.));
  }`,Hi=`  // Both generations read the same blade coordinates, including the scar.
  vec3 lamina(vec3 bg,vec2 p,float t,float young,float full,float high,float sprout,float life,float tilt,float lag){
    float seed=6.283*uSeed;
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
    progress+=.049*life*sin(12.*a-1.18*t+seed)+.045*(a-.42);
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
      vec3 dry=mix(vec3(.089,.026,.061),vec3(.64,.255,.079),shade*warmth);
      dry+=vec3(.41,.197,.055)*(xylem*.77+glint*.17)*warmth;
      col=dry*mix(.51,1.12,tissue.g)+vec3(.55,.39,.16)*rim*(.31+sun);
      col+=vec3(1.,.53,.15)*(lip+.38*xylem)*(.074+shed*(.5+.56*high)+life*(.16+.23*sun));
      col+=vec3(.97,.37,.162)*veins.x*life*(.19+.29*sun);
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
      alpha*=mix(smoothstep(-.132,.104,edge),receive,detail)*smoothstep(.0,.22,unfold);
    }
    return mix(bg,col,alpha);
  }`,Gi=`  // A brief load, then a much smaller spring return and a quiet interval.
  // The smaller blade leans into the same air from the opposite side.
  vec3 shoot(vec3 c,vec2 p,float t,float full,float high,float sprout,float life,float twin){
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
      r.y=(r.y+.031*r.x+.056*reach-.019*smoothstep(.33,.49,r.x))/.62;
      r.x*=1.14;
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
    return lamina(c,blade,t,1.,full,high,sprout,life,tilt,lag);
  }`,Ui=`  vec3 loamScene(vec2 uv){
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
    vec4 fog=dTap(world*vec2(6.,5.)+vec2(.093*t+seed,.086*t));
    vec4 moss=dTap(world*vec2(27.,17.)+fog.xy*2.17);
    vec4 motes=dTap(world*vec2(69.,39.)+moss.yw*1.51);
    float pool=leafLobe((y-.164)*6.4);
    float sun=leafLobe((x-.48-.28*sin(.56*t+seed))*3.);
    vec3 gold=vec3(1.,.655,.21);
    vec3 mint=vec3(.37,.99,.47);
    vec3 c=vec3(.019,.012,.037)+vec3(.126,.049,.176)*fog.g*(.5+.56*moss.x);
    float ray=(x-.063)*uAspect/max(.125,1.14-y);
    float shafts=dTap(vec2(ray*8.+.14*t,t*.19)).w;
    float gleam=(.29+.71*shafts*shafts)*leafLobe((ray-.58)*1.23);
    float drop=.15+.29*life+.24*high*life*pulse+.74*shed;
    float twilight=leafLobe((y-.932)*4.7);
    c+=vec3(.47,.205,.47)*(gleam+.35*source)*twilight*(.52+drop)*(.33+.89*fog.x);
    c+=gold*source*(.11+.34*shed+.12*life*sun);
    float germ=hit*.86+.43*sprout+.17*pulse*life;
    float bank=light*(.41+.41*fog.x+.43*sun);
    c+=vec3(.033,.224,.153)*(1.37-y)*fog.r*bank*(.23+sprout);
    c+=mint*pool*(.16+sun*.14)*germ*bank;
    c+=vec3(.58,1.,.17)*receive*near*light*(.14+germ*.64);
    // The rising bend of a second, smaller shoot catches the transmitted light.
    if(y<.38){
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
      c+=vec3(.7,1.,.18)*leafLobe(front*4.6)*pool*(.19+.31*mound.x)*flourish*high;
      float kernel=leafLobe(length(vec2((x-leafRoot(t))*uAspect,y-.109))*37.);
      c+=mint*near*receive*(hit+.15*life*pulse)*(.51+.30*humus.x);
      c+=gold*kernel*(hit*1.31+.24*life*pulse);
      c+=gold*kernel*leafLobe((t-1.24)*6.)*high;
      c+=mint*pool*leafLobe((x-.78)*5.)*flourish*high*(.22+.24*mound.w);
      if(high>.5){
        float twin=.84*smoothstep(1.58,2.69,t);
        vec3 shade=vec3(.68,.83,.94);
        c=shade*shoot(c/shade,vec2(1.-x,y),t,full,.0,twin,life,1.);
      }
      float openLeaf=full>.5?smoothstep(leafLanding(),2.25,t):sprout;
      c=shoot(c,p,t,full,high,openLeaf,life,.0);
    }
    if(y>.62)c=lamina(c,p,t,0.,full,high,sprout,life,.0,.0);
    float dust=dDust(world+vec2(.013*sin(t*.7+5.*y),t*.046),42.,t,.108);
    float pollen=dDust(world-vec2(.017*t,t*.028),31.,t,.101);
    c+=gold*dust*(.23+twilight+.41*shed)*(.31+.57*full);
    c+=mint*pollen*(.32+.36*sun)*pool*sprout*(.66+.48*high);
    c+=gold*gleam*twilight*(.23*high*shed+.066*life)*motes.w;
    return c*(.65+.34*full+.08*high)*(.49+.51*smoothstep(.0,.135,y));
  }`;var w2=`  // Advection shared by the sheets, specks and leaf centres. The
  // velocity peaks once during lift-off, then remains strictly positive.
  float liftClock(float t){
    float a=max(.0,t-.14);
    return .114*t+.704*(1.-(1.+3.65*a)*exp(-3.65*a));
  }
  vec2 airPath(float y,float lift,float key,float layer){
    float theta=6.73*y-3.46*lift+.48*sin(2.14*y-1.76*lift+key)+key+layer*2.48;
    float neck=.91-.24*dLobe((y-.49)*4.7);
    float x=.5+.087*sin(4.7*y-.84*lift+key)+(.451-.046*layer)*neck*sin(theta);
    return vec2(x,.5+.5*cos(theta));
  }
`,sm=`  // Projected midrib, asymmetric vanes and a narrow petiole. The tip
  // twists later than the stem. Project each half separately so that a
  // rolled leaf foreshortens without collapsing into a straight line.
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 local=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=local.x+.44;
    if(u<-.15||u>1.)return;
    float k=fract(.743*key+.27);
    float type=fract(key*.38197+.18);
    float phi=roll+.97*(u-.3)*flex+.43*sin(u*3.+key);
    float s=sin(phi),c=cos(phi);
    float bow=(.067+.092*k)*flex+.036*sin(key);
    float arch=4.*u*(1.-u);
    float spine=arch*(bow+.046*sin(key+4.91*u))+.036*s*u*u;
    float y=local.y-spine;
    float shaft=dLobe(y/(.005+.0055*(1.-u)));
    if(u<.0){
      col=mix(col,mix(vec3(.239,.123,.034),pollen,.68*sun),shaft*opacity*smoothstep(-.15,-.082,u));
      return;
    }
    float hand=y>.0?1.:-1.;
    float tilt=.33+.24*sin(3.*u+key);
    float proj=abs(c* .94+hand*s*tilt);
    float breadth=.254;
    float body=sqrt(arch)*(.51+.76*(1.-u));
    float lobe=.0;
    if(type<.33){
      // Long, bowed lance with a taper carried almost to the tip.
      breadth=.137;body=arch*(1.11-.54*u);
    }else if(type<.69){
      // Lobed leaf. The two banks do not share the same cuts.
      float scallop=sin(26.2*u-1.6*u*u+.71*hand);
      lobe=.112*scallop-.137*dLobe((scallop+.91)*4.2);
      body=sqrt(arch)*(.66+.52*u+lobe);
    }else{
      // Broad, heart-shaped base and a pointed, folded apex.
      breadth=.318;body*=1.08-.35*u+.086*sin(7.1*u);
    }
    float wide=max(.0001,breadth*body*(.215+.778*proj)*(.95+.09*hand*sin(5.*u+key)));
    float r=abs(y)/wide;
    if(r>1.38&&shaft<.001)return;
    float v=u-.17*r+.046*hand-.098*r*r;
    float lane=v*(type<.33?12.:8.3)+.26*sin(v*6.3+key);
    vec4 cells=dTap(vec2(lane*3.1+key,5.67*r));
    vec4 flecks=dTap(vec2(lane*9.73,14.6*r+key)+cells.rg*.74);
    float edge=r+.047*(cells.y-.5)+.026*(flecks.r-.5)+.017*sin(v*114.);
    float mask=dFall(.887,1.023,edge)*dFall(.973,1.,u);
    float vein=dLobe(sin(lane*3.14159)*5.13)*dFall(.32,.94,r);
    float thread=dLobe((edge-.864)*18.);
    float fold=cos(phi+hand*(tilt+.24*r));
    float ridge=clamp(.48+.36*fold+.35*hand*s+.16*sin(4.9*u+key)+.19*sun,.0,1.);
    float grazing=dLobe((fold-.47+.12*sin(lane*3.14))*6.);
    float back=smoothstep(-.47,.93,-c);
    vec3 dark=mix(vec3(.002,.034,.024),vec3(.067,.105,.019),k*k);
    vec3 hue=mix(vec3(.182,.768,.062),vec3(.93,.702,.067),k*k*.57);
    vec3 color=mix(dark,hue,ridge*ridge*(.41+.54*sun));
    color*=.61+.32*cells.y+.27*flecks.r+.17*fold;
    color+=vec3(.17,.46,.27)*(.27*back+.43*grazing)*sun;
    color+=mix(newLeaf,tipLight,k)*(.16*vein+.32*shaft+.20*thread)*(.28+sun);
    float clear=dLobe((u-.72-.13*flex)*3.9)*smoothstep(.04,.75,r+.31*hand);
    color+=hue*clear*(.15+.37*sun)*(.43+.71*flecks.g);
    color+=vec3(.72,.944,.29)*clamp(.51*back+.23,.0,1.)*smoothstep(.76,1.,edge)*sun;
    color+=pollen*(.09+.28*sun)*dLobe((u-.84)*5.)*back;
    col=mix(col,color,opacity*max(mask,.78*shaft)*dFall(.982,1.,u));
  }
${w2}`,Vi=`  float leafLobe(float a){return exp2(-a*a);}
  // Two staggered branch systems grow out of the midrib. Every segment
  // tapers and has a convex face toward the skylight and a dark underside.
  vec4 leafRibs(vec2 st,vec4 grain,vec4 grain2,float density){
    float l=st.x, v=abs(st.y),flip=step(.0,st.y);
    float along=(l-.133*v-.061*v*v+.018*(grain.g-.5))*density+.51*flip;
    float local=fract(along+.5)-.5;
    float ridge=smoothstep(.025,.68,v);
    float slope=local+.056*sin(7.*v+floor(along+.5)*2.)+.069*(grain2.g-.5);
    float bias=.025+.049*(1.-clamp(v,.0,1.));
    float rib=leafLobe(slope/bias);
    float minor=fract(v*8.4+.092*sin(l*43.)-.85*abs(slope)+.34*grain2.z)-.5;
    float off=leafLobe(minor*11.4)*leafLobe(2.4*slope)*ridge;
    float mid=leafLobe(st.y/(.019+.044*(1.-l)));
    float main=max(mid,rib*(1.-.56*ridge));
    float shade=.68*leafLobe((slope-.086)*10.)+.78*leafLobe((st.y-.059)*20.);
    float hat=leafLobe((slope+.045)*12.)+.66*leafLobe((st.y+.03)*22.);
    return vec4(main,off,hat-shade,cos(6.28*local));
  }
`;var Ni=`
${Ii}
`,pm=`
${Vi}${Hi}
${Gi}
${Ui}
`;var T2=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA,uCut;
  ${et}
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  ${Di}
  ${Ni}
${Pi}
${Fi}
${Ai}
  void main(){
    float id=float(gl_InstanceID);
    vec4 r=sampleDrop(id+1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec2 pos,prior;
    float size,fade,tilt,stretch,hand,thin;
    float spark=1.-step(5.,uA);
    if(spark>.5){
      float a=forgeTime();
      float second=step(1.89,a);
      float duration=2.77+r.z*.92;
      float time=mix(a,mod(a-1.89+r.w*2.61,duration),second);
      float loose=step(.82,r.z);
      float spare=max(loose,second*step(.54,r.y));
      pos=molten(time,r,high,spare,second);
      prior=molten(time-.014,r,high,spare,second);
      hand=forgeSign();
      float launch=.235+.285*r.x-second*(.2-r.y*.28);
      float end=mix(1.18+.36*r.w,1.41+.42*r.z,high);
      fade=smoothstep(launch,launch+.095,time)*(1.-smoothstep(end-.27,end,time));
      fade*=mix(1.,.29+.54*forgeCatch(a),second)*mix(1.,smoothstep(1.89,2.55,a),second);
      float count=(10.+23.*full+48.*high)*(1.-second*.49);
      fade*=1.-step(count,id);
      size=.00112+.00358*r.w*r.w+.00104*high*r.y;
      stretch=.39+.41*high;
      tilt=0.;
      thin=.91;
      vHeat=.48+.23*r.x+.55*(1.-spare)*fg((time-.96)*4.);
    }else{
      float t=leafTime();
      float late=step(2.25,t);
      float cycle=3.43+1.57*r.w;
      if(id<.5)r=vec4(.42,.93,.53,.66);
      float start=.39+.29*r.z;
      float when=leafLanding()+step(.5,id)*(.52*r.x+.13*r.w);
      float phase=mix((t-start)/(when-start),mod(t-2.25+r.y*3.44,cycle)/(2.24+.62*r.y),late);
      float side=step(.77,r.z)*high;
      pos=crumble(phase,r,side);
      prior=crumble(phase-.007,r,side);
      hand=leafSign();
      fade=smoothstep(.0,.084,phase)*(1.-smoothstep(.969,1.,phase));
      fade*=mix(1.,.59*smoothstep(2.25,2.89,t),late);
      fade*=1.-step((5.+10.*full+23.*high)*(1.-.49*late),id);
      size=.00151+.00485*r.y*r.y+.00054*high;
      stretch=.04;
      tilt=phase*(4.+4.5*r.w)+r.x*8.;
      thin=.21+.79*abs(sin(tilt+.3));
      vHeat=.21+.64*r.z+.62*smoothstep(.84,.981,phase);
    }
    if(fade<.001){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 delta=(pos-prior)*vec2(uAspect*hand,1.);
    float speed=length(delta);
    vec2 aim=delta/max(speed,.000001);
    if(spark<.5)aim=vec2(cos(tilt),sin(tilt));
    float tail=min(.026,speed*stretch);
    vec2 wh=vec2(size*3.9+tail,size*3.9*thin);
    vec2 offset=position.xy*wh*2.;
    vLocal=offset/vec2(size,size*thin);
    vec2 world=vec2((pos.x-.5)*uAspect*hand,pos.y-.5);
    world+=aim*(offset.x-tail*.84)+vec2(-aim.y,aim.x)*offset.y;
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(world*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    fade*=enteredPlane(gl_Position.xy);
    vMatter=vec4(fade,tail/size,spark,r.x);
  }
`,S2=`
  precision highp float;
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  uniform float uTier,uAge;
  void main(){
    vec2 q=vLocal;
    float len=vMatter.y;
    q.x-=len*.84;
    float drag=clamp(-q.x/max(.3,len*1.67),0.,1.);
    vec2 tip=q;
    tip.x+=drag*len*1.67;
    float k=dot(tip,tip);
    float env=vMatter.x*smoothstep(.0,.21,uAge);
    if(uTier<2.5)env*=1.-smoothstep(1.75,2.30,uAge);
    vec3 c;
    if(vMatter.z>.5){
      float f=exp2(-k*1.6)*(1.-drag);
      float glow=exp2(-k*.31)*(.25-.17*drag);
      c=vec3(1.,.19,.018)*(glow+f*.89)+vec3(1.,.78,.39)*f*f*vHeat;
      c+=vec3(1.,.98,.82)*exp2(-k*8.)*.74*vHeat;
    }else{
      float nick=.85+.22*sin(q.y*5.+vMatter.w*27.);
      float piece=1.-smoothstep(.59,1.33,abs(q.y)+abs(q.x+.22*q.y)*nick*.81);
      c=mix(vec3(.92,.42,.07),vec3(.79,1.,.32),smoothstep(.82,1.21,vHeat));
      c*=vHeat*(piece+.19*exp2(-k*.32))*(.69+.28*q.y);
    }
    gl_FragColor=vec4(c,env);
  }
`;function Oi(e){let t=new Ne;t.setIndex([0,1,2,2,1,3]),t.setAttribute("position",new Z([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),t.instanceCount=81;let a=new q({name:"ManaScatter",uniforms:e,vertexShader:T2,fragmentShader:S2,transparent:!0,blending:ke,depthWrite:!1,depthTest:!0,toneMapped:!1}),o=new E(t,a);return o.frustumCulled=!1,o.position.z=.008,o.renderOrder=-1,o.visible=!1,o}var Wi=W1+bt.replace("renderScene(vUv)","throughSpark(vUv)"),R2={W:[1.14,.87,.39],U:[.21,.7,1.18],B:[.54,.21,.87],R:[1.3,.28,.063],G:[.13,.94,.46],C:[.65,.82,.96]},$i=e=>Ht({...Se,...Ea(e)}),L2=$i("yugioh"),C2=$i("riftbound"),Qi=Math.tan(19*Math.PI/180),na=class{constructor(t,a,o){v(this,"uniforms",D1());v(this,"scatter");v(this,"flux");v(this,"laminae");v(this,"spray");v(this,"crown");v(this,"nativeDims");v(this,"dims");v(this,"root");v(this,"running",!1);v(this,"hasScatter",!1);v(this,"hasFlux",!1);v(this,"specimen");v(this,"wood");this.dims=this.nativeDims=Ht({...Se,...Ea(a==="relic"||a==="poly"||a==="triad"||a==="mono"?"mtg":a)});let i=["mono","mtg","triad"].includes(a)?Wi:bt;this.root=I1(t,this.uniforms,"PrismField/"+a,i),o&&(this.crown=o(this.uniforms),this.root.add(this.crown.mesh)),a==="mtg"&&(this.scatter=Oi(this.uniforms),this.flux=new E(this.root.geometry,new q({name:"ManaFlow",uniforms:this.uniforms,vertexShader:ra,fragmentShader:ia+Ei+Wi,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})),this.flux.frustumCulled=!1,this.flux.renderOrder=-2,this.flux.visible=!1,this.spray=Mi(this.uniforms),this.laminae=di(this.uniforms),this.root.add(this.scatter,this.flux,this.spray,this.laminae))}withLeafMap(t,a){return this.wood?.dispose(),this.wood=a,a?this.root.material.uniforms.uRootstock={value:a}:delete this.root.material.uniforms.uRootstock,this.specimen?.dispose(),this.specimen=t,this.root.material.uniforms.uLeafScan={value:t},this}variant(t,a){return new q({name:t,uniforms:this.uniforms,vertexShader:ra,fragmentShader:ia+a+bt,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})}setPrint(t,a=!1){this.dims=t.includes("[origin:rb]")?C2:t.includes("[origin:ygo]")?L2:this.nativeDims;let o=/\[spark:([WUBRGC]+)\] \[(?:mono|field|triad|forge):/.exec(t)?.[1],i=this.uniforms.uSpark.value.set(0,0,0);if(this.uniforms.uIgnition.value=o?1:0,o){for(let f of o){let p=R2[f];i.x+=p[0],i.y+=p[1],i.z+=p[2]}i.multiplyScalar(1/Math.max(i.x,i.y,i.z))}this.uniforms.uPrevious.value=a?1:0,this.uniforms.uHabit.value=Number(/\[growth:([1-3])\] \[mono:4,/.exec(t)?.[1]??0);let r=Ye(t)??Kt(t);if(r){this.uniforms.uSeed.value=r.seed/8388593;return}let s=/\[arrival:[0-5],(\d+)\]$/.exec(t);if(s){this.uniforms.uSeed.value=Number(s[1])/8388593;return}let n=/\[mono:([0-4]),(\d+),(\d+),(\d+)\]$/.exec(t),l=ht.exec(t)??Jt.exec(t)??Xt.exec(t)??mt.exec(t);if(l){let f=this.uniforms;f.uA.value=Number(l[1]),f.uB.value=Number(l[2]),f.uCut.value=t.includes("[extract] [poly:")?1:0,f.uSeed.value=Number(l[3])/8388593;return}if(n){let f=this.uniforms;f.uA.value=Number(n[1]),f.uB.value=Number(n[2]),f.uCut.value=Number(n[3]),f.uSeed.value=Number(n[4])/8388593;return}let c=/\[field:[012],(\d+),(-?\d+),(\d+)\]$/.exec(t),d=this.uniforms;this.hasScatter=!!this.scatter&&/\[field:0,(2|8),/.test(c?.[0]??""),this.hasFlux=!!this.flux&&/\[field:0,(1|6|7|9),/.test(c?.[0]??""),d.uCut.value=Number(/\[temper:(\d)\] \[field:/.exec(t)?.[1]??0),d.uA.value=Number(c?.[1]??0),d.uB.value=Number(c?.[2]??0),d.uSeed.value=Number(c?.[3]??0)/997}trigger(t){if(this.running=t>1,this.root.visible=!1,this.crown){let{mesh:a,limits:o}=this.crown,i=this.uniforms;a.visible=this.running&&(i.uB.value===1||i.uHabit.value===2),a.geometry.instanceCount=a.visible?o[t]:0}if(this.scatter){let a=this.uniforms.uA.value;this.scatter.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasScatter,this.scatter.geometry.instanceCount=a===2?[0,0,10,33,81][t]:[0,0,5,15,38][t]}if(this.flux&&this.spray&&this.laminae){let a=this.uniforms.uA.value,o=this.running&&!this.uniforms.uPrevious.value&&this.hasFlux;this.root.material.visible=!o,this.flux.visible=o,this.spray.visible=o&&(a===6||a===7),this.laminae.visible=o&&(a===1||a===9),this.laminae.geometry.instanceCount=(a===1?[0,0,5,17,39]:[0,0,3,15,33])[t],this.spray.geometry.instanceCount=(a===6?[0,0,26,68,156]:[0,0,11,35,78])[t]}this.uniforms.uTier.value=t,this.uniforms.uReveal.value=0,this.uniforms.uAge.value=0}update(t){if(!this.running)return;if(t.level===2&&t.age>=2.3){this.clear();return}let a=this.uniforms;a.uReveal.value=t.age;let o=t.level===2?.22:t.level===3?.38:.46;a.uAge.value=a.uIgnition.value?Math.max(0,t.age-o)*(t.level===2?1.16:1):t.age,a.uAspect.value=t.visHalfW/t.visHalfH;let r=.5/(Math.max(1,t.visHalfH/Qi-.85)*Qi),s=r/a.uAspect.value,n=Math.min(.46,s*.47*this.dims.width),l=Math.min(.355,r*.47*this.dims.height),c=.5+.17*r;a.uCard.value.set(.5-n,c-l,.5+n,c+l),this.root.visible=!0}clear(){this.running=!1,this.root.visible=!1,this.crown&&(this.crown.mesh.visible=!1,this.crown.mesh.geometry.instanceCount=0),this.scatter&&(this.scatter.visible=!1),this.root.material.visible=!0,this.flux&&(this.flux.visible=!1),this.spray&&(this.spray.visible=!1),this.laminae&&(this.laminae.visible=!1)}dispose(){this.clear(),this.uniforms.uNoise.value.dispose(),this.wood?.dispose(),this.specimen?.dispose(),this.crown?.mesh.geometry.dispose(),this.crown?.mesh.material.dispose(),this.scatter?.geometry.dispose(),this.scatter?.material.dispose(),this.flux?.material.dispose(),this.spray?.geometry.dispose(),this.spray?.material.dispose(),this.laminae?.geometry.dispose(),this.laminae?.material.dispose(),this.root.geometry.dispose(),this.root.material.dispose()}};var co=`
  uniform sampler2D uLeafScan;
  vec2 bladeSample(float lengthwise,float across,float key){
    float row=floor(4.*fract(.7192*key+.31));
    vec2 pos=vec2(.5+63.*clamp(lengthwise,.0,1.),row*48.+24.+clamp(across,-1.,1.)*21.);
    return texture2D(uLeafScan,pos/vec2(64.,192.)).rg;
  }
`,Gm=co+`
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 uv=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=uv.x+.44;
    if(u<-.14||u>1.)return;
    float k=fract(.743*key+.27);
    if(u<.0){
      float petiole=dLobe((uv.y-u*.034*flex)/.012)*smoothstep(-.14,-.08,u);
      col=mix(col,mix(vec3(.162,.099,.032),pollen,.37*sun),petiole*opacity);
      return;
    }
    float arch=4.*u*(1.-u);
    float phi=roll+flex*(u-.17)*.95+.19*sin(3.*u+key);
    float c=cos(phi),s=sin(phi);
    float bend=arch*(.041*flex+.023*sin(4.9*u+key))+.061*s*u*u;
    float y=uv.y-bend,hand=sign(y);
    float tilt=.35+.14*sin(3.*u+key);
    float fold=c*cos(tilt)+hand*s*sin(tilt);
    float type=fract(key*.38197+.18);
    float width=mix(.127,.289,smoothstep(.17,.76,type));
    float wide=width*(.13+.87*abs(fold));
    if(abs(y)>wide*1.22)return;
    float v=y/max(.001,wide);
    vec2 sheet=bladeSample(u,v,key);
    float profile=mix(sqrt(arch)*(1.17-.31*u),sheet.g,.79);
    float r=abs(v)/max(.056,profile);
    if(r>1.22)return;
    vec2 cell=bladeSample(u,v/max(.13,profile),key);
    float spine=dLobe(v*(19.+9.*u))*(1.-.64*u);
    float fanning=u-.124*r-.079*r*r+.038*hand+.021*(cell.r-.45);
    float channels=sin((7.7+1.45*k)*3.141593*fanning+key);
    float veins=dLobe(4.7*channels)*dFall(.47,1.,r);
    float rib=.87*spine+.44*veins;
    float dew=dLobe((v-.36*hand)*4.)*dLobe((fold-.57)*2.8);
    float back=1.-smoothstep(-.7,.19,c);
    float thin=.17+.83*sun;
    float edge=smoothstep(.72,1.,r);
    float sky=clamp(.43+.28*fold+.23*hand*s+.18*sun,.0,1.);
    vec3 shade=vec3(.008,.054,.029);
    vec3 green=mix(vec3(.129,.467,.074),vec3(.636,.739,.105),k*k);
    vec3 hue=mix(green,.59*green+.41*newLeaf,.42*back);
    vec3 surface=mix(shade,hue,(.19+.59*sky*sky+.22*back)*thin);
    surface*=.96+.92*(cell.r-.45)+.17*back;
    surface+=vec3(.137,.275,.069)*(dew+.35*back)*thin;
    float rim=dLobe((r-.9)*12.)*dFall(.91,1.,u);
    surface+=mix(newLeaf,tipLight,.31)*(.18+.42*back)*rim*sun;
    surface+=mix(tipLight,hue,.34)*thin*(.58*rib+.115*edge*(.38+back));
    surface+=pollen*sun*(.077+.164*back)*dLobe((u-.83)*4.)*max(.0,fold);
    float mask=dFall(.87,1.061,r)*dFall(.956,1.,u);
    col=mix(col,surface,opacity*mask);
  }
`;var fo=`  vec3 siphon(vec2 p,Passage s,vec2 hub,vec3 col){
    float side=p.x<.5*uAspect?-1.:1.;
    float y=p.y;
    float delay=sapDelay(s,side);
    if(y<.285){
      float radius=length((p-hub)*vec2(.72,1.19));
      float arrival=.011+.209*sat(radius/(uAspect*.317+.032));
      col=buriedWood(col,p,hub,s.t,uptake(s,arrival,delay),unfurl(s,arrival,delay),s.high,s.full,
                     vec2(collarX(-1.)-.09,bedRise(-1.)),vec2(.09-collarX(1.),bedRise(1.)));
    }
    float ground=y-bedRise(side);
    if(ground<.214||y>jointY(side)+.019||min(p.x,uAspect-p.x)>bankSpace()*1.87+.043)return col;
    if(side>0.&&s.full<.5)return col;
    float key=s.seed+side*2.4;
    float node=jointY(side);
    float run=runAt(y,side);
    float path=stemX(s,side,y);
    float d=(p.x-path)*side;
    if(abs(d)>.027)return col;
    float travel=.232+.569*run;
    float sap=uptake(s,travel,delay);
    float phase=sapTime(s)-travel-delay;
    float live=unfurl(s,travel-.059,delay);
    float i=nodeAt(side,y+.024);
    float joint=y-nodeY(s,side,i);
    float knuckle=dLobe(92.*(joint+.003))*smoothstep(-.03,-.021,joint);
    float collar=dFall(.222,.294,ground);
    float taper=mix(1.07,.54,smoothstep(.26,.659,y));
    float twist=sin(run*17.+key+.42*sin(s.t));
    float w=stemSize()*(taper+.104*twist+.08*sin(36.*run+key)+.36*knuckle);
    w=mix(w,.74*stemSize(),smoothstep(.62,node,y));
    w=mix(w,side<.0?.0129:.009,collar);
    // The stem bends in screen space. Pin both tissue scales to its local
    // radius and height so that the fibres move with it under water.
    float runKey=run*12.8+key;
    vec4 cuticle=dTap(vec2(key,y*48.));
    float bank=1.-2.*shootInward(side,i);
    float bearing=step(i,1.+s.full+s.high)*smoothstep(-.03,-.017,joint)*dFall(.019,.04,joint);
    float spur=dLobe((joint+.007)*82.)*bearing;
    float driftToBud=bank*spur;
    w*=1.+.08*knuckle+.224*(cuticle.x-.5)+.146*(cuticle.z-.5);
    float r=d/max(.001,w)-.143*driftToBud;
    float front=s.weight*pulse3(phase,.048,.071);
    vec3 sapHue=mix(vec3(.153,.79,.775),vec3(.685,.943,.253),smoothstep(.279,.595,y));
    vec3 halo=sapHue*(.038*sap+.061*front)*dLobe(r*.51)*smoothstep(.213,.253,ground)
         *dFall(.011,.026,abs(d))*dFall(node-.009,node+.008,y);
    // The outer contour ends before 1.14 + .5*(.208+.099) radii.
    if(abs(r)>1.31)return col+halo;
    float drift=.41*twist+.66*(cuticle.w-.5)+.31*sin(3.9*runKey);
    vec4 strand=dTap(vec2(2.71*r+drift+key,31.*y));
    vec4 skinCells=dTap(vec2(4.1*r+.63*drift,y*187.+1.2*strand.y+.8*key));
    float q=r+.208*(strand.y-.5)+.099*(skinCells.g-.5);
    float edge=abs(q);
    float skin=dFall(.79,1.14,edge)*smoothstep(.218,.244,ground)*dFall(node-.006,node+.006,y);
    // A fold of skin turns away to feed a leaf base. The contact shadow
    // sits under the lip and fades into living tissue instead of forming
    // a ring around the entire stem.
    float toward=q*bank;
    float junction=joint+.0063-.0065*toward+.0022*(strand.z-.5);
    float axil=smoothstep(-.9,.81,toward)*knuckle*bearing;
    float lip=dLobe(junction*328.)*axil;
    float scar=dLobe((junction+.0031)*304.)*axil;
    float curve=q+.23*twist+.21*(strand.w-.5)+.12*axil*bank-.15*driftToBud;
    float roundness=dLobe((curve+.24)*1.42);
    float furrow=dLobe((curve-.24-.15*(cuticle.g-.5))*5.2);
    vec4 strandlet=dTap(vec2(4.13*curve+key+strand.x*.51,y*106.+.48*strand.w));
    // Small asymmetric ridges, broken by the darker fibres across a
    // node. Mute subpixel flecks when the stem is narrow.
    float detail=smoothstep(.0033,.0069,w);
    float cleft=dot(strandlet.gb,vec2(.42,.58))+.18*(skinCells.w-.5);
    float fibre=dLobe((cleft-.49)*10.)*strandlet.r;
    float mottling=smoothstep(.52,.88,skinCells.z)*detail;
    float glints=(.7*fibre+.19*mottling)*(.5+.5*detail);
    float relief=.27*strand.x+.26*strandlet.g+.24*strandlet.a+.23*skinCells.r;
    float body=sat(.19+.38*roundness+1.48*(relief-.52)-.22*furrow+.32*lip-.52*scar+.31*glints);
    float velvet=dLobe((q+.56+drift*.34)*4.6)*(.31+.69*strandlet.b);
    vec3 dry=mix(vec3(.016,.013,.035),vec3(.132,.084,.133),body);
    vec3 shadow=mix(vec3(.042,.072,.051),vec3(.023,.116,.085),smoothstep(.23,.48,y));
    vec3 flesh=mix(vec3(.286,.338,.121),vec3(.275,.49,.139),smoothstep(.24,.64,y));
    vec3 grown=mix(shadow,flesh,body);
    grown+=vec3(.078,.135,.087)*velvet+vec3(.085,.103,.05)*lip;
    grown+=vec3(.152,.181,.07)*glints;
    grown*=(1.-.35*scar)*(.73+.51*skinCells.x);
    float wet=smoothstep(.23,.32,y)*dFall(.56,.68,y)*step(.0,side);
    grown=mix(grown,grown*vec3(.53,.86,.91)+vec3(.008,.033,.055),.73*wet);
    vec3 tissue=mix(dry,grown,live);
    tissue=mix(tissue,vec3(.068,.054,.057)+vec3(.25,.19,.133)*body,collar*.64);
    // Let light travel in the translucent parts. Opaque fibres, the
    // side facing away and the node's undercut retain their colour.
    float bundle=dLobe((curve+.16+.34*(strand.g-.5)+.22*(cuticle.b-.5))*3.75);
    // Fork a strand just before the axil. The upper part of the parent
    // stays separate from the vein that feeds the leaf.
    float feeder=dLobe((toward-.02-.65*smoothstep(-.026,.002,joint))*5.)*
                 dLobe((joint+.012)*65.)*bearing;
    bundle*=.74+.23*strand.y-.51*spur;
    float thin=dLobe((q-.61+.33*axil)*5.8)*strandlet.r;
    float window=sat(.11+.59*bundle+.23*roundness+.37*thin+1.12*(relief-.5)-.27*furrow
                     +.35*glints+.59*feeder);
    window*=.61+.46*strandlet.r+.19*skinCells.a;
    window*=1.-.54*scar;
    float reach=sap*(.065+.73*window)+front*.26*window;
    float transfer=sap*lip*.33;
    vec3 glint=mix(sapHue,vec3(.97,1.,.653),.37);
    vec3 emission=sapHue*reach+glint*(transfer+.14*front*bundle);
    tissue+=emission/(1.+.37*emission);
    col=mix(col,tissue,skin);
    col+=halo;
    return col;
  }`;var Ki=`  const vec3 lagoon=vec3(.029,.478,.61);
  const vec3 moon=vec3(.41,.954,.92);
  const vec3 plum=vec3(.41,.049,.62);
  const vec3 orchid=vec3(.944,.416,1.12);
  const vec3 spring=vec3(.68,1.06,.193);
  const vec3 fern=vec3(.084,.57,.249);`,Zi=`  // All distances run from the wet root tip, through the exposed side of
  // the card, to the leaf joint. The packet moves on this clock even when
  // the card covers part of the stem.
  float sapTime(Passage s){
    return s.event*mix(max(1.43,1.69/s.pace),1.,s.full);
  }
  float sapDelay(Passage s,float side){
    return s.shift*.28+step(.0,side)*(.092+.036*sin(s.seed));
  }
  float uptake(Passage s,float travel,float delay){
    float d=sapTime(s)-travel-delay;
    float head=pulse3(d,.107,.191);
    float after=pulse3(d-.158,.133,.297);
    float second=pulse3(d-.309,.078,.185)*s.high;
    // A low, independent trickle follows the same route in the quiet interval.
    float drift=.5+.5*cos(2.69*(s.t-travel-delay)-s.seed);
    return s.weight*(head+.31*after+.34*second)+.19*s.full*drift*drift*drift;
  }
  // Unlike a sap pulse, the first opening happens just once. The discharge
  // clock wraps at 3.85. Keep the plant alive after the first transformation.
  float unfurl(Passage s,float arrival,float lag){
    float d=sapTime(s)-arrival-lag;
    return s.t>=3.85?1.:smoothstep(-.12,.195,d);
  }`,ji=`  float jointY(float side){
    // The narrower the side gutter, the higher the visible branch needs to be.
    return (side<.0?.789:.778)+.014*dFall(.084,.177,uCard.x);
  }
  float runAt(float y,float side){return sat((y-.253)/(jointY(side)-.253));}
  // Inset is measured inside the actual free gutter in screen-height units.
  float gutter(){
    return max(.014,uAspect*(.5-(.5-uCard.x)/.94));
  }
  float stemSize(){return min(.00625,.184*gutter());}
  // The upper stem leans with the current. Side shoots and the leader
  // sample this same curve at their own insertion heights.
  float shootLean(Passage s,float side){
    return .19+.076*sin(s.seed+side*1.72+.69*s.t);
  }
  // Local coordinates for a near and far bank. Share the insertion point
  // with the stem and use the same three intervals when finding leaf axils.
  // Attach the atlas (.09 / .91) to the two banks.
  float collarX(float side){return side<.0?.172:.054;}
  float bedRise(float side){return side<.0?-.012:.023;}
  float station(float hand,float index){
    if(hand<.0)return index<.5?.281:index<1.5?.387:index<2.5?.485:.605;
    return index<.5?.305:index<1.5?.431:index<2.5?.549:.642;
  }
  float shootInward(float hand,float i){
    return hand<.0?1.-step(.5,i)+step(2.5,i):step(.5,i)-step(1.5,i);
  }
  float nodeAt(float hand,float y){
    if(hand<.0)return y<.387?0.:y<.485?1.:y<.605?2.:3.;
    return y<.431?0.:y<.549?1.:y<.642?2.:3.;
  }
  float nodeKey(Passage s,float hand,float i){return s.seed+hand*3.71+i*7.12;}
  float nodeY(Passage s,float hand,float i){
    return station(hand,i)+.014+.008*sin(nodeKey(s,hand,i)*1.35);
  }
  float bankSpace(){return min(.068,max(gutter(),uAspect*.09));}
  float stemX(Passage s,float side,float y){
    float phase=s.seed+side*2.4;
    float top=jointY(side);
    float f=(y-.254)/(top-.254);
    float gap=bankSpace();
    float flow=.56*s.t+phase;
    // The long shoot ducks behind the print once. Its neighbour grows out
    // of deeper water, inclines across it and bears a smaller terminal fork.
    float arch=side<.0?
      .31+.52*smoothstep(.299,.428,y)-.68*smoothstep(.452,.583,y):
      .86-.62*smoothstep(.296,.414,y)+.63*smoothstep(.414,.562,y);
    arch+=.107*sin(10.*f+phase+.38*sin(flow))+.094*sin(19.7*f+phase);
    arch+=side<.0?.63*dLobe((y-.475)*18.):.58*dLobe((y-.573)*19.);
    float rim=gap*arch;
    rim+=.0032*sin(24.*f+phase+.32*sin(flow))+.0011*sin(64.*f+.81*phase);
    float h=y-bedRise(side);
    float foot=collarX(side)*uAspect;
    float base=side<.0?foot-.63*(h-.231):foot+.29*(h-.231);
    rim=mix(base,rim,smoothstep(.228,side<.0?.33:.309,h));
    float flex=.491+.094*sin(phase+.63*s.t);
    float crown=gutter()*flex+shootLean(s,side)*(y-top+.049);
    rim=mix(rim,crown,smoothstep(top-.126,top,y));
    return side<.0?rim:uAspect-rim;
  }`,Xi=`  // Flatten the pool along the viewing axis. Rotate the ink in the tangent
  // direction and contract its sampling domain towards the common intake.
  vec3 inkWell(vec2 p,Passage s,vec2 hub){
    float t=s.t;
    vec2 v=(p-hub)*vec2(1.,2.51);
    float r=length(v);
    float intake=s.weight*pulse3(s.event+.091,.51,.59);
    float drive=t+.46*smoothstep(.07,.97,t);
    float a=.186/(.071+r)+drive*.54;
    vec2 u=mat2(cos(a),-sin(a),sin(a),cos(a))*v;
    u*=1.+.28*intake*dLobe((r-.115)*9.);
    vec4 f=inkCloud(u*vec2(9.,11.)+s.seed+.27*t);
    vec4 z=inkCloud(u*vec2(16.,25.)+1.7*f.wz+vec2(.16*t,s.seed));
    float dist=r+.038*(z.w-.5)+.017*(f.y-.5);
    float front=dLobe((dist-.077+.138*s.event)*16.)*pulse3(s.event,.6,.51);
    float ripple=.49+.51*sin(64.*dist+3.1*drive+f.x*3.);
    float plume=smoothstep(.24,.7,.57*f.x+.43*z.g+.071*ripple);
    float basin=dLobe(dist*4.15);
    float ridge=dLobe((dist-.088)*12.3);
    float strand=dSoft((z.y+.24*f.w-.61)*18.);
    float edge=(.16+.84*plume)*(.13+.77*ripple+.37*strand);
    vec3 bed=vec3(.012,.009,.043)+vec3(.041,.093,.23)*(.26+.71*f.y);
    bed+=lagoon*(.063+.21*edge)*(.41+f.w);
    vec3 ink=vec3(.014,.004,.032)+plum*(.064+.43*edge)*(.54+.52*z.x);
    ink+=orchid*edge*(.041+.47*front*s.weight+.203*ridge+.49*intake*strand);
    float dark=dFall(.006,.068+.022*intake,dist);
    vec3 col=mix(bed,ink,sat(basin+ridge*.18));
    col=mix(col,vec3(.016,.003,.028),.91*dark);
    float vortex=dLobe((dist-.038-.026*intake)*58.);
    col+=orchid*.62*vortex*(.21+.83*edge)*(.43+intake);
    col+=plum*front*.19*plume;
    // At intake the cold pigment pools into the roots. A little wake of
    // bare water lingers inside the spiral before the next eddy rolls in.
    float drained=pulse3(s.event-.49,.55,1.55)*s.weight;
    col*=1.-.55*drained*basin;
    return col;
  }`,Yi=`  // A submerged relief. The broken tips disappear beneath water at different
  // depths. The intake travels through vessels, leaving old wood dark.
  uniform sampler2D uRootstock;
  vec3 buriedWood(vec3 col,vec2 p,vec2 hub,float t,float pulse,float wake,float tier,float full,vec2 nearBank,vec2 farBank){
    float abscissa=p.x/uAspect;
    float back=smoothstep(.20,.80,abscissa);
    vec2 shore=mix(nearBank,farBank,back);
    float u=abscissa-shore.x;
    float y=p.y-shore.y;
    float incline=.011*sin(5.94*u)*dFall(.166,.224,y);
    vec2 uv=vec2(u,(y-.074+incline)/.18666667);
    if(uv.y<=0.||uv.y>=1.||uv.x<=.0||uv.x>=1.)return col;
    vec4 wood=texture2D(uRootstock,uv);
    float bank=min(uv.x,1.-uv.x);
    float mask=wood.a*mix(dFall(.38,.59,uv.x),1.,full);
    float depth=wood.b*(1.-back*.32);
    float bark=wood.r;
    float pores=dTap(p*vec2(413.,733.)).r;
    bark=sat(bark*(.74+.39*pores));
    float current=dTap(p*vec2(12.,39.)+vec2(t*.072,-t*.12)).x;
    float waterline=p.y+.047*(depth-.55)+.028*(current-.5)-back*.027;
    float immersion=smoothstep(.103,.173,waterline);
    float waterContact=dLobe((waterline-.148)*55.);
    float bed=texture2D(uRootstock,uv+vec2(.004,.034+.014*current)).a;
    col*=1.-bed*.4*smoothstep(.071,.129,p.y);
    col+=col*bed*waterContact*(.08+.58*current);
    float exposed=immersion*(.42+.58*depth);
    float trunk=smoothstep(.146,.226,p.y);
    // The rear crown remains below the dark water. Light catches cambium
    // ridges above the eddy, and a cooler reflected caustic catches the feet.
    float sap=wood.g*pulse*(.68+.34*tier);
    float junction=trunk*dFall(.036,.165,abs(bank-.09))*wake;
    vec3 heart=mix(vec3(.029,.014,.044),vec3(.024,.063,.072),junction);
    vec3 rim=mix(vec3(.358,.232,.21),vec3(.17,.296,.17),junction);
    vec3 grain=heart+rim*bark*(.38+.86*bark)*(.26+1.02*exposed);
    grain+=vec3(.22,.215,.157)*smoothstep(.58,.94,bark)*exposed;
    float wash=max(.0,1.-abs(p.y-hub.y)*11.);
    float furrow=smoothstep(.13,.6,bark);
    float caustic=.27+.73*current;
    grain+=vec3(.063,.126,.161)*furrow*caustic*exposed;
    vec3 tint=mix(orchid,moon,smoothstep(.131,.22,p.y));
    grain+=tint*(.39*wash*bark*caustic+.052*wood.g*wake);
    grain+=tint*sap*(.42+.84*bark);
    float wet=mask*(.05+.95*immersion)*(.48+.68*depth);
    float shadeEdge=smoothstep(.23,.56,depth);
    grain*=.65+.35*shadeEdge;
    vec3 shade=mix(col,grain,sat(wet));
    shade+=tint*tier*smoothstep(.58,1.32,pulse)*mask*(.074+.32*bark)*depth;
    shade+=col*mask*wash*furrow*.42*caustic;
    shade+=orchid*mask*waterContact*caustic*(.044+.206*furrow+.32*pulse);
    shade+=moon*mask*.27*wood.g*max(.0,pulse-.34);
    shade+=tint*(.32*sap+.125*bark*wake)*mask*(1.-immersion);
    return shade;
  }`,Ji=`  // A few pearl-like oxygen bubbles release at the bright tip itself.
  vec3 oxygen(vec2 p,vec2 tip,float phase,float size){
    float travel=max(.0,phase);
    vec2 centre=tip+vec2((.012+.011*sin(6.*travel))*travel,.122*travel+.139*travel*travel);
    vec2 d=(p-centre)/size;
    float rr=dot(d,d);
    float edge=dLobe((rr-.76)*4.1);
    float star=dSpot(4.*(d-vec2(-.27,.47)));
    float light=smoothstep(-.10,.08,phase)*dFall(.45,.73,phase);
    return (moon*(.36*edge+.16*dLobe(rr*.43))+vec3(1.31,1.17,.88)*star)*light;
  }`,es=`
${co}
  // One continuous curve from stem node through petiole to midrib. Project
  // onto the chord and bend in the normal direction. The first derivative
  // is inherited from the parent, even when the leaf folds under water.
  void frond(inout vec3 col,vec2 p,Passage s,float hand,float y,vec2 end,
             float width,float arch,float k,float stalk){
    if(p.y<y-.018)return;
    vec2 base=vec2(stemX(s,-hand,y),y);
    float mainShoot=step(jointY(-hand)-.001,y);
    float flow0=.232+.569*runAt(y,-hand);
    float delay=sapDelay(s,-hand);
    float t=s.t;
    float feed=uptake(s,flow0+.14,delay);
    float roll=sin(.84*t+k);
    float opening=unfurl(s,flow0+.059,delay);
    float bloom=unfurl(s,flow0+.245,delay);
    float bud=1.-bloom;
    float swing=shootLean(s,-hand);
    float parent=stemX(s,-hand,y-.009);
    float heading=(base.x-parent)/.009;
    end.x+=hand*(swing-.19)*.085;
    end.x+=hand*bud*(.009+.017*sin(k));
    end.y-=bud*(.012+.018*cos(k));
    end.x=mix(mix(base.x,end.x,.79),end.x,opening);
    end.y+=.009*roll+.017*feed-.024*(1.-bloom);
    end.x+=.008*cos(t*.67+k);
    if(s.high>.0){
      float phase=sapTime(s)-flow0-.405-delay;
      col+=oxygen(p,end,phase,.0054+.0014*cos(k));
      col+=oxygen(p,end+vec2(.007,.001),phase-.135,.0032);
    }
    vec2 axis=end-base;
    float len=length(axis);
    vec2 tangent=axis/len;
    vec2 d=p-base;
    float u=dot(d,tangent)/len;
    if(u<-.035||u>1.)return;
    float g=sat(u);
    float rest=1.-g;
    float startSlope=heading+hand*.173*(1.-mainShoot);
    float rate=(tangent.x-startSlope*tangent.y)/max(.45,tangent.y+startSlope*tangent.x);
    float join=len*clamp(rate,-1.63,1.63)*g*rest*rest*rest*rest;
    float f=sat((g-stalk)/(1.-stalk));
    float folded=1.-unfurl(s,flow0+.39*g,delay);
    float bow=4.*g*rest;
    float flex=arch*(.82+.18*g)+.0036*sin(g*7.23+k+.58*t)+hand*.004*feed;
    flex+=hand*(.012+.009*sin(k))*folded;
    float bend=join+flex*bow*smoothstep(.01,.37,g);
    float across=dot(d,vec2(-tangent.y,tangent.x))-bend;
    if(abs(across)>width*1.58)return;
    float clock=flow0+.365*g;
    float live=unfurl(s,clock-.028,delay);
    float core=uptake(s,clock,delay);
    float attach=smoothstep(-.025,.071,u);
    float neck=dFall(.04,.40,f);
    if(neck>.0){
      // Slightly flared leaf axil; the dark side of the rib disappears
      // beneath the blade, while its lit fibre runs through the midrib.
      float sw=stemSize()*mix(.78,.865,mainShoot);
      float thick=mix(sw,.00161,smoothstep(.0,stalk+.32,g));
      float h=across/thick;
      float line=dLobe(h*3.1);
      float rim=dLobe((h-.57*hand)*4.);
      float skin=dFall(.72,1.24,abs(h))*attach*neck;
      vec3 pale=vec3(.027,.044,.085)+vec3(.08,.095,.12)*(rim+.47*line);
      vec3 rind=fern*(.247+.118*hand*h)+spring*(.192+.13*g)*line+moon*.156*rim;
      vec3 pipe=mix(pale,rind,live)+mix(moon,spring,live)*core*(.14+.76*line+.25*rim);
      col=mix(col,pipe,skin);
      col+=spring*.117*core*neck*attach*dLobe(h*.39);
    }
    if(f<=.0)return;
    float tilt=.86+.182*sin(4.5*f+.64*t+k);
    float shoulder=.5+.5*sin(k*2.79);
    float habit=mix(.73+.54*(1.-f),.63+.61*f,shoulder);
    float shape=sqrt(4.*f*(1.-f))*smoothstep(-.034,.295,f);
    vec2 specimen=bladeSample(f,.0,k);
    shape=mix(shape,specimen.y*smoothstep(.0,.16,f)*dFall(.966,1.,f),.53);
    float span=width*shape*habit*(1.-.57*folded)*tilt+.0026*neck;
    float v=across/max(.0003,span);
    float r=abs(v);
    if(r>1.34)return;
    float side=smoothstep(-.08,.08,v);
    float fan=f-.165*r-.071*r*r+.022*sin(r*4.8+f*9.3+k)+.027*side;
    vec4 ribs=dTap(vec2(fan*16.+k,3.7*v));
    vec4 tissue=dTap(vec2(fan*43.+.59*ribs.z,21.*v+k));
    float pitch=fan*37.+.63*ribs.x;
    float lip=.019*sin(pitch*2.)+.038*(ribs.z-.5)+.022*(tissue.x-.5);
    float margin=r+lip;
    float mask=dFall(.92,1.044,margin)*smoothstep(.0,.032,f)*dFall(.96,1.,f);
    float vein=dLobe(sin(pitch)*5.1)*dFall(.5,1.,r);
    float shaft=dLobe(across*(541.+198.*f));
    float trim=dLobe((margin-.876)*12.);
    float tissueLight=bladeSample(f,v,k).x;
    float cell=.17*ribs.g+.13*tissue.y+.70*tissueLight;
    float sheen=dLobe((v-.49*roll-.38*sin(6.*f+k))*3.);
    float age=uptake(s,clock+.112*r,delay);
    float caustic=dLobe((.61*ribs.y+.39*tissue.x-.57)*9.);
    float tone=.5+.5*cos(.69*k);
    float trans=smoothstep(.24,.76,cell)*(.26+.74*f);
    float light=.15+.47*f+.37*side+.61*cell+.26*sheen;
    vec3 blade=mix(vec3(.005,.049,.073),mix(vec3(.021,.337,.249),vec3(.216,.502,.09),tone),sat(light-.32));
    blade*=.41+.51*cell+.42*f;
    blade+=mix(lagoon,fern,f)*(.06+.22*tissueLight)*side;
    blade+=vec3(.21,.33,.043)*smoothstep(.45,.95,tissueLight)*(.48+.48*f);
    blade+=moon*(.101*trim+.116*sheen+.049*caustic)*cell;
    blade+=spring*(vein*.099+shaft*.293+trim*.079)*(.33+.67*light);
    blade+=mix(fern,spring,.44+.48*f)*age*(.161+.32*trans+.764*vein+1.13*shaft+.43*trim);
    blade+=mix(moon,spring,tone)*.21*age*sheen;
    blade+=spring*age*(.17+.43*shaft)*dFall(.0,.23,f);
    // Each side of the rib gains colour in turn. Remain living and
    // translucent while the later breaths traverse the same veins.
    float start=clock+.112*r+(.5-cell)*.076;
    float life=unfurl(s,start,delay);
    float crossing=(s.t<3.85?pulse3(sapTime(s)-start-delay,.077,.099):0.);
    vec3 old=vec3(.009,.024,.043)+vec3(.073,.084,.116)*(.61*light+.34*sheen+.43*trim);
    old+=vec3(.163,.201,.235)*(.26*vein+.45*shaft+.33*trim+.37*sheen)*(.38+.76*cell);
    old+=plum*.07*ribs.z;
    blade=mix(old,blade,life);
    // The same pulse tugs on the water near the leaf. Never close a leaf
    // back into its bud while inspecting.
    blade*=1.-.19*s.weight*pulse3(s.event-.39,.71,.68);

    blade+=mix(moon,spring,life)*crossing*(.072+.49*shaft+.29*vein+.14*sheen);
    col=mix(col,blade,mask)+spring*.062*age*mask*life;
  }
  float releaseBud(Passage s,float d,float a,float b){
    return s.t>=3.85?1.:smoothstep(a,b,d);
  }
  void branch(inout vec3 col,vec2 p,Passage s,vec2 base,float dir,float k,float clock,
              float delay,float span,float height,float width,float size,float lean,float w){
    if(abs(p.x-base.x)>.083||p.y<base.y-.012||p.y>base.y+.088)return;
    float delta=sapTime(s)-clock-delay;
    float water=sin(k+.84*s.t+base.y*3.);
    float lift=cos(1.47*k+s.t*.64);
    float feed=uptake(s,clock+.151,delay);
    // First the folded tip clears the axil. The base then opens before
    // the distal tip. The second and later pulses only affect illumination.
    float stretch=releaseBud(s,delta,.052,.39);
    float opening=releaseBud(s,delta,-.089,.194);
    float swing=releaseBud(s,delta,.028,.43);
    float light=unfurl(s,clock-.017,delay);
    float wake=releaseBud(s,delta,-.144,.086);
    float second=1.-smoothstep(.7,1.,size);
    float baseW=w*(1.-.25*second);
    float side=dir*(.32+.15*wake)*baseW;
    vec2 origin=base+vec2(lean,.999)*((.0098+.0021*sin(k))*second-.0024*(1.-second));
    vec2 startPos=origin+vec2(side-.004*lean,-.004);
    float extension=min(span*.256,.0148)*size;
    float rise=(.0009+.0065*opening+(.0098+.0037*lift)*stretch)*size;
    vec2 stepOut=vec2(dir*(.00175+.00065*opening+extension*stretch)+mix(1.,.18,opening)*(rise+.0032)*lean,rise+.0032);
    vec2 elbow=startPos+stepOut;
    // The blade is also the bud. A distal fold retaining its shadow
    // early in the motion avoids a separate flower or a flying tip.
    float lengthY=size*(.0101+.0021*sin(k)+.007*opening);
    vec2 folded=vec2(dir*.0038+lean*lengthY*.72,lengthY);
    vec2 axis=mix(folded,vec2(dir*span*(.558+.041*water),
                         height*(1.+.074*lift)+.005*size),swing);
    float len=length(axis);
    vec2 t=axis/len,n=vec2(-t.y,t.x);
    float u=dot(p-elbow,t)/len;
    float v=dot(p-elbow,n);
    // One bowed leaf base. The surface runs up from the stem past
    // the axil, then turns and narrows into the central vein. Project
    // along the chord; the two Hermite slopes share the stem and blade.
    float reach=length(stepOut);
    vec2 e=stepOut/reach,acrossStem=vec2(-e.y,e.x);
    float q=dot(p-startPos,e)/reach;
    float a=sat(q),b=1.-a;
    vec2 parent=normalize(vec2(lean,1.));
    float inSlope=clamp(dot(parent,acrossStem)/max(.53,dot(e,parent)),-1.19,1.19);
    float outSlope=clamp(dot(t,acrossStem)/max(.69,dot(e,t)),-.69,.69);
    float curve=a*b*(b*inSlope-a*outSlope);
    float v0=dot(p-startPos,acrossStem)-reach*curve;
    float narrow=smoothstep(.08,.89,a);
    float collar=mix(.00296,.00129,opening)*size;
    float radius=mix(.91*baseW,collar,narrow);
    float sv=dir*v0/radius;
    float r=abs(sv);
    float flow=(.5+.5*cos(5.94*sv+.72*water+a))*.116;
    float ridge=dLobe((sv+.47-.35*a)*4.3);
    float line=dLobe((sv+.02+.15*b)*1.85);
    float shade=dLobe((sv-.43*b)*3.3)*b;
    float lipCurve=sv+.67-1.38*(a-.17);
    float sheath=dLobe((a-.32)*3.6);
    float overlap=sheath*(.226*dLobe(lipCurve*5.6)-.45*dLobe((lipCurve-.34)*4.3));
    vec3 root=mix(vec3(.028,.018,.052),vec3(.032,.137,.056),light);
    vec3 rib=mix(vec3(.102,.077,.159),vec3(.33,.442,.108),light);
    vec3 tissue=root+rib*(.21+flow+.45*line+.36*ridge-.36*shade+overlap);
    tissue+=moon*(.09*ridge+.048*line)*light;
    tissue+=spring*feed*(.10+.26*line+.17*overlap);
    // Shade only the pocket between the organs. Let stem grain run
    // through the overlapping lower lip so no connector cap is visible.
    float join=smoothstep(-.016,.42,q)*smoothstep(-.001,.0036,p.y-startPos.y);
    float shadow=dLobe((sv-.86)*4.5)*join*dFall(.39,.83,q);
    col*=1.-.38*shadow;
    float incoming=uptake(s,clock,delay);
    tissue+=mix(moon,spring,.67)*incoming*(.23+.28*ridge)*b;
    float rollShade=dLobe((a-.55)*3.4)*dLobe((sv-.93)*4.);
    tissue*=1.-.51*rollShade;
    float stalkAlpha=join*dFall(.68,1.17,r)*dFall(.97,1.10,q);
    col=mix(col,tissue,stalkAlpha*(.73+.27*a));
    if(u>=-.083&&u<1.&&abs(v)<width*1.94+.011){
      float f=sat(u);
      float expanded=releaseBud(s,delta,.116+.163*f,.422+.152*f);
      float roll=.9+.16*cos(2.34*k+.61*s.t);
      float wave=4.*f*(1.-f);
      float curl=dir*wave*smoothstep(.0,.49,f)*mix(.0016,.0013+.0029*lift+.0051*sin(k-.71*f),swing)*size;
      float across=v-curl;
      vec2 form=bladeSample(f,.0,k);
      float flank=sat(.5+dir*sign(across)*.49);
      float split=expanded*(1.-.59*flank*(1.-expanded));
      float shape=mix(sqrt(wave)*(1.18-.38*f),form.g,.70)*smoothstep(.0,.156,f);
      float breadth=mix(.0043*size*(1.22-.59*f)*(.81+.32*opening),width*roll,split);
      shape=mix(sqrt(wave)*(1.-.34*f),shape,expanded);
      float edge=max(.00042,breadth*shape*smoothstep(.0,mix(.32,.10,opening),f)+collar*dFall(.0,mix(.48,.23,opening),f));
      float xx=across/edge;
      if(abs(xx)<1.16){
        float pulp=bladeSample(f,xx,k).r;
        float live=unfurl(s,clock-.084+.211*f,delay);
        float vein=sin((f-.219*abs(xx)-.055*xx)*20.4+1.1*k);
        float veinLine=dLobe(across/(.00062+.00061*(1.-f)));
        float ribs=dLobe(vein*3.5)*(1.-abs(xx));
        float ridge=dLobe((xx-.58*dir)*3.8);
        float plane=.314+.24*dir*xx+.098*lift+.91*pulp;
        vec3 leaf=mix(vec3(.012,.114,.083),vec3(.29,.699,.134),sat(plane*.86+.26*f-.297));
        leaf+=spring*(.122*ribs+.086*f+.38*feed)*(.47+.47*plane);
        leaf*=.815+.23*roll+.75*(pulp-.5)+.16*water;
        leaf+=moon*(.138*ridge*roll+.094*smoothstep(.71,1.,abs(xx)));
        leaf+=spring*.22*dLobe((abs(xx)-.83)*11.)*roll;
        float back=step(uAspect*.5,base.x);
        leaf=mix(leaf,leaf*vec3(.54,.76,.81)+vec3(.014,.058,.081),back);
        float face=dir*xx+.34*(f-.24);
        float fold=dLobe((face-.13)*4.2);
        float lip=dLobe((face+.17)*6.);
        vec3 young=mix(vec3(.036,.13,.081),vec3(.49,.78,.145),sat(.4+.28*face+.32*f+.43*lip-.68*fold));
        young+=spring*(.24*lip+.19*feed)+moon*(.044*plane+.089*ridge);
        young*=.87+.27*pulp;
        young+=spring*incoming*dFall(.0,.54,f)*.2;
        vec3 bud=mix(vec3(.022,.021,.047)+vec3(.118,.097,.14)*sat(.45+.46*face+.4*lip-.38*fold),mix(young,leaf,expanded),live);
        vec3 veinSkin=root+rib*(.28+.55*veinLine)+spring*feed*(.11+.27*veinLine);
        bud=mix(veinSkin,bud,smoothstep(.0,.19,f));
        bud+=spring*veinLine*(.11+.12*expanded+.28*feed)*live*(1.-.67*f)*smoothstep(.0,.16,f);
        float alpha=dFall(.81,1.11,abs(xx))*smoothstep(-.082,.0,u)*dFall(.94,1.,f);
        col=mix(col,bud,alpha);
      }
    }
  }
  vec3 sideShoots(vec3 col,vec2 p,Passage s){
    float hand=p.x<uAspect*.5?-1.:1.;
    if(hand>.0&&s.full<.5)return col;
    float bank=min(p.x,uAspect-p.x);
    if(bank>bankSpace()*1.96+.051||p.y<station(hand,0.)||p.y>.747)return col;
    float idx=nodeAt(hand,p.y);
    if(idx<.0||idx>1.+s.full+s.high)return col;
    float key=nodeKey(s,hand,idx);
    float y=nodeY(s,hand,idx);
    vec2 base=vec2(stemX(s,hand,y),y);
    float delay=sapDelay(s,hand);
    float arrival=.232+.569*runAt(y,hand);

    float lean=clamp((stemX(s,hand,y+.004)-stemX(s,hand,y-.004))/.008,-.76,.76);
    float nodeWidth=stemSize()*mix(1.53,.83,smoothstep(.29,.669,y));
    float inward=shootInward(hand,idx);
    float side=mix(hand,-hand,inward);
    float gap=bankSpace();
    float scale=.947+.196*sin(key*1.92)+.048*idx;
    float room=mix(min(base.x,uAspect-base.x),gap-min(base.x,uAspect-base.x),inward);
    float span=clamp((room+.009*inward)*(.971+.15*sin(key*2.11)),.026,.069);
    float high=min(idx==2.?.042:.052,(.036+.015*cos(key+.6*hand))*scale);
    // Keep the folded tip, including its full upward tilt, in this axil's span.
    float ceiling=idx<3.?station(hand,idx+1.):.747;
    high=min(high,.91*(ceiling-y-.035));
    if(idx==3.&&hand>.0)high=.025;
    float width=(.0122+.0035*cos(key))*(1.05+.21*inward)*scale;
    if(hand>.0)width*=.875;
    if(idx==2.&&hand<.0)width*=1.34;
    branch(col,p,s,base,side,key,arrival,delay,span,high,width,1.,lean,nodeWidth);
    if(s.high>.5&&((idx==.0&&hand<.0)||(idx==1.&&hand>.0)||(idx==3.&&hand<.0))){
      branch(col,p,s,base,-side,key+2.45,arrival+.054,delay,gap*.59,.023,.0087,.69,lean,nodeWidth);
    }
    return col;
  }`,ts=`  vec3 canopyLight(vec2 p,Passage s){
    float t=s.t;
    float k=s.seed;
    float h=1.-p.y;
    vec2 u=vec2(p.x,h);
    vec4 a=dTap(u*vec2(11.,41.)+vec2(k+.22*t,t*.21));
    vec4 b=inkCloud(u*vec2(21.,59.)+.79*a.xw+vec2(-t*.35,k));
    float x=p.x-uAspect*(.53+.19*sin(k));
    float theta=(x+.17*h)/(.092+h);
    vec4 beams=dTap(vec2(5.2*theta+.057*t,.18*t+k));
    float rays=dLobe(theta*.97)*(.19+.81*beams.x*beams.z);
    float top=dFall(.0,.135,h);
    float net=dSoft((b.x+.23*a.y-.64)*24.)*top;
    float light=uptake(s,1.175,s.shift*.28);
    vec3 pool=vec3(.004,.042,.116)+vec3(.007,.132,.244)*a.z;
    pool+=lagoon*(.089+.34*top+.29*net+.21*b.x)*(.45+.44*s.full);
    pool+=moon*(.11+.76*net)*top*dLobe(x*3.8);
    pool+=moon*rays*(.45+.79*light)*dFall(.05,.49,h);
    return pool;
  }`;var as=`  struct Passage{
    float t; float seed; float event; float weight; float full; float high;
    float reach; float lean; float spread; float pace; float shift;
  };`,os=`  float pulse3(float x,float before,float after){
    return smoothstep(-before,0.,x)*dFall(0.,after,x);
  }`,rs=`  Passage readPassage(){
    Passage s;
    s.full=step(2.5,uTier);
    s.high=step(3.5,uTier);
    s.seed=17.24*uSeed;
    s.t=uAge*(.952+.093*fract(uSeed*17.));
    float beat=.76;
    s.lean=.24+.28*fract(uSeed*7.);
    s.reach=.4+.12*fract(uSeed*3.4);
    s.spread=1.;s.pace=1.;s.shift=.0;
    // 0 depth, 1 instant, 2 sweep, 3 aerial, 4 phase, 5 seep, 6 side,
    // 7 frontal, 8 delayed near field, 9 convergence.
    if(uB==1.){beat=.435;s.pace=1.32;s.reach=.53;}
    if(uB==2.){s.reach=.306;s.spread=1.37;s.lean=-.47;s.pace=.92;}
    if(uB==3.){beat=.62;s.reach=.633;s.lean=.96;}
    if(uB==4.){beat=.88;s.lean=-.36;s.shift=.18;}
    if(uB==5.){beat=.98;s.pace=.815;s.spread=1.2;s.shift=.12;}
    if(uB==6.){beat=.82;s.reach=.24;s.lean=-.575;s.spread=.86;}
    if(uB==7.){beat=.925;s.reach=.5;s.spread=1.21;}
    if(uB==8.){beat=.69;s.shift=.32;s.pace=.88;}
    if(uB==9.){beat=.91;s.reach=.5;s.spread=1.31;s.lean=.77;}
    float period=4.94+fract(3.81*uSeed);
    float e=mod(s.t-3.85,period)-1.34;
    s.event=(s.t<3.85?s.t-beat:e)*s.pace;
    s.weight=s.t<3.85?.63+.19*s.full+.18*s.high:
      s.full*(.33+.35*s.high)*(.92+.08*sin(s.t*.93+s.seed));
    return s;
  }`;var re=`
${as}
${os}
${rs}
`;var E2=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    float t=s.t,k=s.seed;
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float drift=.012*sin(t*.64+k)+.075*(s.spread-1.)*sin(t+k)+.016*(s.lean-.38);
    vec2 hub=vec2(uAspect*(.38+.26*s.reach)+drift,.126+.004*sin(.8*t+k));
    vec3 col=vec3(.012,.045,.094);
`,M2=`    if(p.y<.42){
      vec3 lake=inkWell(p,s,hub);
      col=mix(lake,col,smoothstep(.302,.414,p.y));
    }

`,P2=`    if(p.y>.48){
      vec3 sea=canopyLight(p,s);
      float w=uAspect;
      float beam=(p.x-.56*w+.31*(1.-p.y))/(1.25-p.y);
      vec4 wash=dTap(vec2(7.*beam+.24*t,k+t*.07));
      sea+=moon*(.04+.21*s.high)*dLobe(beam*2.5)*wash.g;
      sea+=lagoon*dLobe((p.y-.766)*7.)*.12;
      // The upper water catches the transmitted colour at the tip. No
      // reset of the opening silhouette on subsequent breaths.
      float x=p.x/w;
      float edge=2.*x*(1.-x);
      float lag=mix(sapDelay(s,-1.),sapDelay(s,1.),smoothstep(.28,.71,x));
      float arrive=.746+.296*sat((p.y-.725)*4.)+.163*edge+.056*wash.y;
      float transmission=unfurl(s,arrive,lag);
      vec3 cold=vec3(.042,.040,.102)+sea*vec3(.29,.156,.21);
      float breath=uptake(s,arrive,lag);
      float tension=s.weight*pulse3(s.event-.34,.61,.77);
      sea=mix(cold,sea*(1.-.38*tension)+moon*.125*breath*wash.x,.074+.926*transmission);
      col=mix(col,sea,smoothstep(.48,.719,p.y));
    }
`,F2=`    if(p.y<.811){
      col=siphon(p,s,hub,col);
      col=sideShoots(col,p,s);
    }
    if(p.y>.647){
      float w=uAspect;
      // Alternate nodes rather than a fan pinned to one point. Every tier
      // retains a terminal blade. T4 adds a lower pair of outward shoots.
      frond(col,p,s,1.,jointY(-1.),vec2(mix(.326,.162,s.full)*w,.964),.052,-.006,k+1.3,.117);
      if(s.full>.0){
        frond(col,p,s,-1.,jointY(1.),vec2(.797*w,.944),.053,.008,k+.82,.135);
        frond(col,p,s,1.,jointY(-1.)-.045,vec2(.403*w,.913),.043,-.010,k+2.6,.209);
      }
      if(s.high>.0){
        frond(col,p,s,1.,jointY(-1.)-.111,vec2(.417*w,.852),.050,-.008,k,.246);
        frond(col,p,s,-1.,jointY(1.)-.061,vec2(.566*w,.882),.054,.011,k+2.41,.219);
      }
    }
    col+=tmFilm(p,.044,t,23.,.83,.0)*(.38+.36*s.full+.29*s.high);
`,A2=`    if(s.high>.0&&p.y>.70){
      float plume=uptake(s,1.21,s.shift*.28+.06);
      float x=p.x/uAspect;
      float h=1.-p.y;
      float beam=(x-.51)/(.34+2.2*h);
      vec4 light=dTap(vec2(beam*6.+t*.21,k+.12*t));
      float streak=light.w*light.x*light.x*(.18+.82*unfurl(s,1.14,s.shift*.28));
      col+=moon*dLobe(beam*2.41)*streak*(.39+.65*plume)*smoothstep(.70,.88,p.y);
    }
    col+=moon*dDust(p+vec2(.006*sin(t+p.y*7.),-.039*t),39.,t,.089)*(.27+.47*s.full);
    return col*(.59+.21*s.full+.2*s.high)*(.48+.52*smoothstep(.0,.119,p.y));
  }
`,_2={waterOptics:X,tidalMedium:yt,inkVapour:xt,triadMotion:re,rootTints:Ki,sapTransport:Zi,stemCurve:ji,poolIntake:Xi,wetRoot:Yi,rootUptake:fo,tipOxygen:Ji,bendingFrond:es,underwaterLight:ts,rootClock:E2,intake:M2,canopyTransmission:P2,siphonResponse:F2,oxygenWake:A2};function is(e={}){let t={..._2,...e};return`
  ${t.waterOptics}
  ${t.tidalMedium}
  ${t.inkVapour}
  ${t.triadMotion}
${t.rootTints}

${t.sapTransport}
${t.stemCurve}
${t.poolIntake}
${t.wetRoot}
${t.rootUptake}
${t.tipOxygen}
${t.bendingFrond}
${t.underwaterLight}
${t.rootClock}${t.intake}${t.canopyTransmission}${t.siphonResponse}${t.oxygenWake}`}var ss=is();var ls=`  const vec3 pearl=vec3(1.07,1.03,.89);
  const vec3 golden=vec3(1.17,.842,.322);
  const vec3 teal=vec3(.096,.757,.753);
  const vec3 milk=vec3(.573,.859,1.);
  const vec3 sprout=vec3(.391,.833,.274);`,ns=`  struct Fall{
    float t;float e;float k;float weight;float full;float high;
    float light;float spray;float bloom;float pulse;float y;float sun;
  };
  Fall blossom(Passage s){
    Fall w;
    w.t=s.t;w.e=s.event;w.k=s.seed;
    w.full=s.full;w.high=s.high;w.weight=s.weight;
    w.sun=uB==6.?.763:uB==3.?.312:.595;
    float first=dFall(2.33,3.73,w.t);
    w.light=pulse3(w.e+.254,.49,.83)*w.weight;
    w.spray=pulse3(w.e-.015,.227,.87)*w.weight;
    w.pulse=pulse3(w.e-.46,.43,1.13)*w.weight;
    float rest=.55+.132*w.full+.079*w.high;
    float motion=.054*sin(w.t*1.77+w.k)+.026*sin(w.t*2.43);
    w.bloom=(rest+motion)*mix(1.,smoothstep(-.134,.611,w.e),first)+.193*w.pulse;
    w.y=.108+.0036*sin(w.t*1.93+w.k)+.005*w.pulse;
    return w;
  }`,cs=`  vec3 falls(vec2 uv,Fall w){
    float y=uv.y;
    float x=uv.x;
    vec4 bed=dTap(vec2(x*5.2,w.k+.73));
    vec4 stone=dTap(vec2(x*16.+bed.y,y*6.1+w.k));
    float height=.913+.033*bed.x+.017*bed.b-.024*bed.y;
    float drop=height-y;
    float light=w.light;
    float focus=(x-w.sun)*uAspect;
    float sun=dSoft(focus*11.8);
    float slope=smoothstep(.0,.46,drop);
    float lane=x+(x-.5)*(.127*slope-.024*sin(w.k));
    float path=lane+.013*sin(13.*lane+2.4*w.k+5.*y)+.017*(stone.x-.5);
    // Falls stretch as they descend. Use cumulative flight time at each
    // height and translate at fixed rate, even during the first surge.
    float flight=sqrt(max(.002,.012+drop));
    float time=flight-.89*w.t;
    vec4 rock=dTap(vec2(path*8.71,w.k));
    vec4 strata=dTap(vec2(path*26.1+rock.r,3.21*drop+w.k));
    float cleft=.74*rock.y+.26*strata.z;
    float source=smoothstep(.161,.548,cleft+.142*sun);
    vec4 surge=dTap(vec2(path*16.82+1.36*rock.w,1.86*time+w.k));
    float line=path+.013*(surge.r-.5)+.008*(strata.b-.5);
    vec4 churn=dTap(vec2(path*18.1+1.4*surge.x,flight*9.2-4.6*w.t));
    vec4 lace=dTap(vec2(path*84.+churn.x,flight*22.1-12.7*w.t)+churn.gb);
    line+=.009*(churn.y-.5)*smoothstep(.0,.09,drop);
    vec4 streams=dTap(vec2(line*53.+.53*surge.g,3.9*time+.31*surge.b));
    vec4 bead=dTap(vec2(line*143.+.83*streams.r,7.16*time+.27*streams.g));
    float band=.42*surge.z+.32*streams.g+.26*bead.z;
    float white=smoothstep(.268,.762,band+.12*(lace.r-.5)+.188*(churn.z-.5));
    float sparkle=smoothstep(.52,.91,.41*streams.g+.59*bead.b);
    float shock=pulse3(w.e+.41-.62*flight,.318,.547)*w.weight;
    vec3 water=mix(vec3(.018,.157,.229),vec3(.184,.716,.781),white);
    water+=milk*(.46*white*white+.47*sparkle);
    water*=.41+.42*strata.x+.22*streams.r+.31*shock;
    vec3 basalt=mix(vec3(.007,.061,.078),vec3(.049,.213,.143),stone.g*bed.b);
    vec3 c=mix(basalt,water,source);
    // Mist and the horizon share the same lower edge as the falling water.
    float top=drop+.012*(strata.z-.5)+.01*(bed.r-.5)+.007*(churn.z-.5);
    float curtain=smoothstep(-.014,.006,top);
    float foam=dLobe((top-.017+.033*(churn.z-.5))*31.)*source;
    float surf=smoothstep(.27,.83,.53*churn.r+.47*lace.y);
    c+=milk*(.57*foam+shock*.27)*surf;
    c+=pearl*(.24+.48*light)*foam*smoothstep(.51,.91,lace.r);
    c+=teal*surf*dLobe((top-.08)*9.1)*.17;
    vec4 canopy=tmCloud(vec2(x*5.2+.086*w.t,(y-.89)*24.+w.k),w.t);
    float mistLight=smoothstep(.22,.76,canopy.x);
    vec3 mist=mix(vec3(.007,.061,.065),vec3(.135,.421,.216),mistLight);
    mist+=sprout*.19*canopy.g+pearl*sun*.33;
    mist=mix(mist,vec3(.147,.497,.462)+milk*.23*bed.w,smoothstep(-.024,-.004,top));
    c=mix(mist,c,curtain);
    c+=pearl*dLobe((drop-.004)*62.)*(.079+.42*band)*source;
    float a=focus/(1.24-y);
    vec4 gap=dTap(vec2(a*9.61+.16*w.t,w.k+.093*w.t));
    float shafts=.11+.71*gap.r+.39*dTap(vec2(a*26.+gap.x,.07*w.t)).b;
    float shaft=dLobe((a+.188)*2.3)*shafts*shafts;
    c+=pearl*shaft*(.194+.157*w.high+.343*light);
    c+=golden*sun*dLobe((y-.974)*13.)*(.14+.481*light);
    c+=milk*dLobe((drop-.147)*7.6)*(.061+.246*churn.y)*(.21+.76*shock);
    c*=.23+.77*smoothstep(.21,.931,y);
    c*=.63+.27*w.full+.1*w.high;
    c+=milk*tmSpray(vec2(uv.x*uAspect,y+.25*w.t),.33,.0,light*.87+.29,w.sun*uAspect)*.47;
    return c;
  }`,fs=`  float ripple(vec2 p,Fall w){
    float x=p.x;
    float h=p.y;
    float v=11.14*x+82.*h;
    vec4 f=dTap(vec2(6.26*x+.14*w.t,78.*h+.413*w.t));
    float m=sin(1.57*v+.97*w.t+f.y*3.)+.61*sin(166.*h-2.31*w.t+x*19.38);
    float d=length(vec2(x,h*3.82));
    float front=dLobe((d-.249*(w.e-.03))*9.2)*smoothstep(.0,.21,w.e)*w.weight;
    float ring=sin(d*92.3-22.98*w.e+f.x*.544)*front;
    return .0031*m+.009*(f.b-.5)+.0071*ring;
  }`,ds=`  vec3 pool(vec2 p,float delta,Fall w){
    float x=p.x;
    float h=p.y+delta;
    float t=w.t;
    vec2 s=vec2(x,h);
    vec4 light=tmCloud(s*vec2(4.6,43.1)+vec2(.132*t,t*.267),t);
    vec4 froth=dTap(s*vec2(12.2,123.)+.74*light.xy-vec2(.15*t,t*.48));
    vec4 glitter=dTap(s*vec2(33.,244.)+1.3*froth.wz);
    float crests=.49*light.y+.33*froth.g+.18*glitter.x;
    float beam=dLobe((x+.058*light.x-.028)*7.);
    float peak=smoothstep(.623,.812,crests);
    float shine=dLobe((delta*173.-.857)*3.);
    float dist=length(vec2(x,h*3.82));
    float wave=dLobe((dist-.251*(w.e-.026))*17.1)*w.weight*smoothstep(.0,.31,w.e);
    vec3 c=mix(vec3(.003,.055,.085),vec3(.027,.286,.305),crests);
    c+=teal*(.28+.45*beam)*light.y*light.y;
    c+=milk*(peak+.23*shine)*(.49+.74*beam+.86*wave);
    c+=pearl*(.34+.65*beam)*wave*(.22+.84*froth.b);
    c+=golden*beam*peak*(.59+1.23*w.pulse);
    return c;
  }`,ps=`  // Work from the hinge outwards. The fold, veins and transmitted edge
  // stay bound to local petal coordinates when the corolla unfolds.
  void petal(inout vec3 c,vec2 p,Fall w,float index,float layer,float side){
    float id=abs(index);
    float k=2.38*index+layer*3.93+side*.89+w.k;
    float near=step(1.5,layer);
    float leaf=step(2.5,layer);
    float low=step(.5,layer);
    float offset=layer*.083+.053*sin(k);
    float u=w.bloom-.16*offset+.028*sin(1.37*w.t+k);
    float opening=smoothstep(.0,.94,u);
    float f=id*.5;
    float len=mix(.83,.989,f)+.061*sin(k);
    float x=side*(.11+.21*f+opening*(.19+.79*f+.27*leaf));
    float y=mix(len,.914-.49*f-.109*layer,opening);
    if(id<.1){x=.043*sin(k);y=.958+.04*cos(k)-.19*opening;}
    if(id>.1&&id<.6){x*=.83;y+=.102*opening-.13*layer*opening;}
    if(leaf>.5){
      x=side*(.52+opening*(.99+.068*side));
      y=.104+.158*(1.-opening)+.019*sin(k+.976*w.t);
    }
    vec2 base=vec2(side*(.023+.056*f)*opening,.043-.046*layer);
    if(leaf>.5)base.y=-.014;
    vec2 v=vec2(x,y);
    vec2 q=p-base;
    float t=dot(q,v)/max(.002,dot(v,v));
    if(t<=.0||t>=1.)return;
    float arch=4.*t*(1.-t);
    float h=dot(q,normalize(vec2(-v.y,v.x)));
    float curvature=side*(-.089-.027*layer-.053*f);
    if(leaf>.5)curvature=.094*side;
    h-=arch*(curvature+.024*sin(k+t*3.));
    float width=(.171+.047*low+.029*cos(k)+.041*near)*(.486+.514*arch);
    width*=sqrt(arch)*(.72+.36*t);
    if(leaf>.5)width*=.452;
    float r=h/max(.001,width);
    if(abs(r)>1.2)return;
    float fold=.51+.49*sin(2.87*t+k);
    float d=abs(r);
    float vein=r*(.81+.19*arch)+.053*sin(4.8*t+k);
    vec4 pulp=dTap(vec2(vein*11.1+k,3.6*t+k));
    vec4 grain=dTap(vec2(vein*37.2+.487*pulp.y,4.09*t));
    float profile=d+.026*(grain.y-.5)+.028*(pulp.z-.5);
    float mask=dFall(.89,1.052,profile)*smoothstep(.0,.058,t)*dFall(.962,1.,t);
    float edge=dLobe((d-.844)*7.34);
    float midrib=dLobe((vein-.079)*29.);
    float lip=dLobe((r-.314*side)*3.1);
    float light=sat(.32+.4*t+.18*side*r+.19*fold+.23*pulp.b+.061*grain.z-.11*layer);
    vec3 skin=mix(vec3(.048,.322,.314),vec3(.466,.792,.763),light);
    skin=mix(skin,pearl,sat(.86*light*t+.21*lip+.14*edge+.193*w.pulse));
    skin*=.41+.57*t+.162*lip+.141*grain.x;
    skin+=milk*(.184*edge+.076*midrib+.123*pulp.r);
    float sap=dLobe((t-.09-.86*opening)*4.76)*w.pulse;
    skin+=golden*(.276*sap+.27*dLobe((t-.236)*4.)+.21*midrib)*(.26+.61*w.high);
    vec3 green=mix(vec3(.009,.153,.116),sprout,.46*light+.24*lip+.16*grain.r);
    green*=.46+.42*t+.37*pulp.y;
    green+=vec3(.796,1.,.39)*(.21*edge+.46*midrib+.24*sap);
    skin=mix(skin,green,leaf);
    skin*=.68+.32*smoothstep(.0,.62,t);
    skin+=pearl*.26*edge*t;
    c=mix(c,skin,mask);
  }`,us=`  vec3 corolla(vec3 c,vec2 p,Fall w){
    vec2 q=p/(.081+.018*w.full+.016*w.high);
    if(abs(q.x)>1.93||q.y<-.56||q.y>1.52)return c;
    q.x+=.033*sin(w.t*1.31+w.k)*q.y;
    float opening=smoothstep(.0,.87,w.bloom);
    float pulse=w.pulse;
    float glow=dSpot((q-vec2(.0,.36))*vec2(1.57,1.94));
    c+=teal*glow*(.17+.37*pulse);
    petal(c,q,w,-1.86,3.,-1.);
    petal(c,q,w,1.86,3.,1.);
    petal(c,q,w,.04,.0,.0);
    for(int i=-1;i<=1;i+=2){
      float side=float(i);
      if(w.full>.0)petal(c,q,w,side,.0,side);
      if(w.high>.0)petal(c,q,w,.27*side,.21,side);
      if(w.high>.0)petal(c,q,w,2.*side,.0,side);
      petal(c,q,w,1.52*side,1.,side);
    }
    vec2 bud=q-vec2(.0,.139);
    float cup=dSpot(bud*vec2(5.68,6.74));
    float heart=dSpot((q-vec2(.0,.234))*vec2(4.26,7.1));
    c=mix(c,vec3(.187,.341,.086),cup*.69*opening);
    // A thin spray of stamens, foreshortened towards the outside. Their
    // tips catch the same passing shaft that reveals the petal ribs.
    if(abs(q.x)<.36 && q.y<.67 && q.y>.013){
      float a=q.x/(.17+q.y);
      float id=floor(a*13.);
      vec4 seed=texture2D(uNoise,(vec2(id+31.,77.)+.5)/256.);
      float lane=fract(a*13.)-.5;
      float f=lane+.29*(seed.b-.5);
      float h=q.y-.164-(.17+.134*seed.r)*opening+.21*a*a;
      float filament=dLobe(f*5.1)*dFall(-.017,.0,h);
      float tip=dLobe(f*3.13)*dLobe(h*48.);
      // Fade before the next filament takes over; its seed can put the
      // bright tip at a very different height.
      float clutch=dFall(.38,.67,abs(a))*smoothstep(.052,.19,q.y)*dFall(.372,.5,abs(lane));
      float glowTip=.49+.51*sin(w.t*2.11+10.*seed.w);
      vec3 centre=mix(vec3(.288,.182,.026),golden,glowTip*.53+.37*pulse);
      c=mix(c,centre,filament*clutch*opening);
      c+=pearl*tip*clutch*opening*(.56+.82*glowTip+.53*pulse);
    }
    c+=golden*heart*(.23+.44*pulse)*opening;
    for(int i=-1;i<=1;i+=2){
      float side=float(i);
      if(w.full>.0)petal(c,q,w,.71*side,1.49,side);
      petal(c,q,w,1.42*side,2.,side);
      if(w.high>.0)petal(c,q,w,.57*side,2.11,side);
    }
    vec2 lower=q-vec2(.0,.033);
    c=mix(c,vec3(.159,.484,.331),.88*dSpot(lower*vec2(6.9,14.54)));
    c+=golden*(.21+.27*pulse)*dSpot((q-vec2(.0,.167))*vec2(6.1,6.2));
    c+=pearl*dSpot((q-vec2(.0,.267))*vec2(1.84,2.74))*pulse*.142;
    float fleck=dDust(q+vec2(.0,-.18*w.t),11.,w.t,.143);
    c+=golden*glow*fleck*(.35+.72*w.high)*pulse;
    return c;
  }`;var q2=`  vec3 renderScene(vec2 uv){
    Fall w=blossom(readPassage());
    if(uSeed>.5)uv.x=1.-uv.x;
    float y=uv.y;
    vec2 p=vec2((uv.x-.5)*uAspect,y-w.y);
    vec3 c=vec3(.0);
`,z2=`    if(y>.158)c=falls(uv,w);
`,B2=`    if(y<.454){
      float rippleHeight=ripple(p,w);
      float h=p.y+rippleHeight;
      float near=smoothstep(.157,.251,y);
      vec3 pond=pool(p,rippleHeight,w);
      c=mix(pond,c,near);
      vec4 fog=dTap(vec2(uv.x*4.1+.16*w.t,y*10.2+w.k));
      float veil=dLobe((y-.213+.063*(fog.x-.5))*16.37);
      c+=teal*veil*(.18+.73*w.spray)*fog.y;
      vec2 bud=p;
      float reflection=dFall(-.021,.0,h);
      bud.y=mix(p.y,-1.24*h-.012,reflection);
      bud.x+=reflection*rippleHeight*1.81;
      vec3 lily=corolla(c,bud,w);
      c=mix(lily,mix(pond,lily,.42+.16*sin(271.*h)),reflection);
      c*=.31+.69*smoothstep(.0,.101,y);
    }
    vec2 drift=vec2(uv.x*uAspect+.017*sin(w.t*.43+6.*y),y+.071*w.t);
    c+=pearl*dDust(drift,41.,w.t,.082)*(.19+.36*w.full+.61*w.spray);
`,D2=`    if(w.high>.0)c+=golden*dDust(drift*1.31+vec2(.0,-.112*w.t),22.,w.t,.091)*(.31+.78*w.pulse);
    return c*(.66+.21*w.full+.13*w.high);
  }
`,I2={waterOptics:X,triadMotion:re,tidalMedium:yt,fallTints:ls,cascadeClock:ns,curtainFall:cs,fallingRipples:fs,catchPool:ds,foldingPetal:ps,openingFlower:us,contactPlane:q2,waterfallDrop:z2,reflectionAndBloom:B2,nearPollen:D2};function hs(e={}){let t={...I2,...e};return`
  ${t.waterOptics}
  ${t.triadMotion}
  ${t.tidalMedium}
${t.fallTints}
${t.cascadeClock}
${t.curtainFall}
${t.fallingRipples}
${t.catchPool}
${t.foldingPetal}
${t.openingFlower}
${t.contactPlane}${t.waterfallDrop}${t.reflectionAndBloom}${t.nearPollen}`}var ms=hs();var gs=`  struct Beast{
    float t;float e;float full;float high;float k;
    float smoulder;float underglow;float reflex;float look;
    float wake;float flare;float tail;float heat;float rise;float open;
  };
  const vec3 jade=vec3(.143,.719,.359);
  const vec3 amber=vec3(1.18,.521,.104);
  const vec3 blood=vec3(.962,.083,.016);
  Beast breath(Passage s){
    Beast b;
    b.t=s.t;b.e=s.event;b.full=s.full;b.high=s.high;b.k=s.seed;
    float e=b.e;
    float first=dFall(2.31,3.73,s.t);
    b.wake=s.weight*pulse3(e+.21,.48,.74);
    b.flare=s.weight*pulse3(e-.108,.331,.693);
    b.tail=s.weight*pulse3(e-.417,.39,1.31);
    b.rise=.5+.28*sin(2.07*s.t+.8*s.seed)+.22*sin(1.22*s.t+1.8);
    b.heat=.103+.066*b.full+.053*b.high+.144*b.rise+.88*b.flare+.44*b.tail;
    float lid=.42+.26*b.full+.088*b.high+.067*b.rise;
    float slit=smoothstep(-.483,.008,e);
    b.open=mix(lid,.08+slit*(lid-.08),first)+.224*b.wake+.074*b.flare;
    b.open-=.319*(1.-first)*pulse3(e+.61,.323,.29);
    // After the crest, a hot pocket travels under the scales. The heaviest
    // part of the smoulder crosses the lower iris before the slit reacts.
    b.smoulder=0.;b.underglow=0.;b.reflex=0.;b.look=0.;
    if(s.high>.5 && s.t>1.7){
      float cycle=4.94+fract(3.81*uSeed);
      float dt=mod(s.t-1.7,cycle);
      float side=sin(s.t*.47+.31*b.k);
      float coals=dt-.18*side;
      b.smoulder=pulse3(coals-1.08,.873,1.6);
      // Vary the crossing on subsequent cycles while the coal is dark.
      float lane=cos((s.t-1.7-dt)*.534);
      b.look=lane*(-.161+.331*smoothstep(.12,2.46,coals));
      b.underglow=pulse3(coals-1.39,.89,1.42);
      b.reflex=pulse3(coals-1.67,.51,1.24);
      b.open+=.154*b.smoulder-.114*b.reflex;
    }
    return b;
  }`,vs=`  // Scutes have fixed registration. Only the exposed depth of the join,
  // grazing highlights and pressure under the surface change with a breath.
  vec3 scutes(vec2 p,Beast b,float light,float size,float coal){
    vec2 m=p/size;
    vec4 warp=dTap(.48*m+b.k);
    vec4 n=dTap(m*1.69+1.17*warp.zx);
    vec4 f=dTap(m*5.73+1.26*n.yz);
    vec4 grain=dTap(m*16.31+f.gb+.78*n.ra);
    vec2 q=m+vec2(.63,.57)*(warp.xy-.5)+.092*(n.xy-.5)+.039*(f.rb-.5);
    q.x+=.26*sin(.88*m.y+1.3*warp.w);
    q.y-=.36*abs(m.x);
    // The nearest two faces give a narrow irregular channel. The ridge
    // is attached to the plate, not the screen or the flame texture.
    vec2 id=floor(q);
    vec2 st=fract(q);
    float d1=6.,d2=6.,tint=.0;
    vec2 local=vec2(.0);
    for(int j=-1;j<=1;j++){
      for(int i=-1;i<=1;i++){
        vec2 cell=vec2(float(i),float(j));
        vec4 a=texture2D(uNoise,(id+cell+.5)/256.);
        vec2 h=st-cell-.5-.62*(a.rg-.5);
        h.y+=.39*abs(h.x);
        float d=dot(h,h)+.28*abs(h.x*h.y);
        if(d<d1){d2=d1;d1=d;local=h;tint=a.w;}
        else d2=min(d2,d);
      }
    }
    float edge=d2-d1;
    float split=dFall(.0,.114,edge);
    float spine=dLobe((local.x+.083*local.y+.081*(n.y-.5))*11.);
    float face=smoothstep(-.042,.036,local.x+.061*local.y);
    float wear=.15+.26*n.z+.33*f.g+.26*grain.x;
    float bevel=dLobe((edge-.151)*14.)*smoothstep(-.34,.48,local.y);
    float view=.18+.82*smoothstep(-.24,.52,local.y+.21*face);
    vec3 stone=mix(vec3(.015,.026,.039),vec3(.072,.244,.166),.61*warp.x+.39*tint);
    stone*=wear*(.43+.71*face+.45*spine)*(.43+.91*view);
    stone+=jade*(.31*bevel+.112*spine+.094*view)*wear*light;
    stone*=.31+.69*light;
    float seam=split*(.25+.74*wear);
    float heat=coal*(.27+.96*warp.z);
    stone+=brFlame(heat*seam*(.31+.85*n.a))*(.42+.58*light);
    stone+=blood*heat*heat*wear*(.073+.49*bevel+.12*view);
    return stone;
  }`,bs=`  // Radius and direction travel separately. No angular wrap in the fibres.
  vec3 eye(vec2 p,Beast b){
    float pupil=.124+.126*b.rise-.168*b.flare+.093*b.wake;
    pupil=max(.049,pupil*(1.-.585*b.reflex)+.036*b.smoulder*(1.-b.reflex));
    vec2 st=p*vec2(.882,.936);
    st.x+=.053*sin(.97*b.t+.83*sin(1.9*b.t)+b.k)+.079*b.wake*sin(b.k);
    st.x-=b.underglow*b.look*1.73;
    st.y+=.134*b.underglow;
    st.y+=.046-.043*b.wake+.032*sin(1.51*b.t+.6);
    float r=max(.0003,length(st));
    vec2 dir=st/r;
    float cut=abs(st.x)/pupil+1.11*st.y*st.y;
    float rim=1.-smoothstep(.88,1.06,r);
    float iris=smoothstep(.912,1.1,cut)*rim;
    float lens=r+.039*(1.-r)*b.flare;
    vec4 weave=dTap(8.1*dir+vec2(lens*5.7,b.k));
    vec4 silk=dTap(28.2*dir+1.11*weave.rg+lens*6.);
    vec4 thread=dTap(71.*dir+silk.zx*.86+vec2(b.k,8.2*lens));
    float fibres=.42*weave.z+.35*silk.r+.23*thread.y;
    float flare=dLobe((lens-.61-.052*weave.b)*7.);
    float inner=dLobe((cut-1.17)*3.2);
    float fire=sat(.13+.9*inner+.42*dLobe(r*1.92)+.26*b.flare-.37*st.y);
    vec3 color=mix(vec3(.041,.576,.279),vec3(.692,.964,.173),sat(.47*flare+.61*weave.r-.17*st.y));
    color=mix(color,amber,fire);
    color*=.18+.68*smoothstep(.22,.771,fibres)+.24*thread.x+.32*inner;
    color*=.12+.96*dLobe((lens-.51)*2.83);
    color+=amber*(.19+.76*b.flare)*inner*(.31+.69*weave.y);
    color+=jade*dLobe((lens-.944)*29.)*(.14+.46*silk.a);
    vec3 sclera=vec3(.022,.039,.025)+vec3(.151,.092,.033)*weave.x*(.36+.64*silk.a);
    sclera*=dFall(.91,1.68,r);
    vec3 c=mix(mix(vec3(.002,.005,.007),sclera,smoothstep(.941,1.104,r)),color,iris);
    // Flame reflection foreshortens towards the lower corneal rim.
    vec2 reflectUV=vec2(p.x*2.47,(p.y+.62-.159*p.x*p.x)*7.1-b.t*2.);
    vec4 live=inkCloud(reflectUV+vec2(b.k,.0));
    float arc=dLobe((p.y+.621-.174*p.x*p.x+.116*(live.w-.5))*11.);
    c+=brFlame(b.heat*(.23+.89*live.x))*arc*(.38+.55*b.high)*rim;
    float catchLight=dLobe((p.x-b.look*3.17)*1.26)*b.underglow;
    float reflected=dLobe((p.y+.407-.114*p.x*p.x+.128*(live.z-.5))*9.7);
    float light=catchLight*(.4+.78*live.x)*rim;
    c+=light*(vec3(.969,.403,.074)*reflected+
       amber*dLobe((p.y+.41)*3.2)*(.16+.48*fibres)*iris);
    float gleam=dSpot((p-vec2(-.285,.263))*vec2(6.9,14.4));
    float pin=dSpot((p-vec2(-.094,.224))*29.);
    c+=vec3(.873,1.,.956)*(gleam+.64*pin)*(.58+.78*b.wake+.46*b.full);
    c+=vec3(.28,.501,.459)*dSpot((p-vec2(-.224,.29))*vec2(2.94,7.8))*.47;
    return c;
  }`,ys=`  vec3 gaze(vec2 p,Beast b){
    float scale=.073+.011*b.full+.008*b.high;
    vec2 v=vec2(p.x,p.y-.886);
    vec2 q=v/scale;
    vec4 n=dTap(v*19.+b.k);
    float x=q.x;
    float slope=.063*x*x-.035;
    float arch=max(.0,1.-x*x*.317);
    arch=mix(arch,sqrt(arch),.43);
    float y=q.y-slope+.044*(n.r-.5);
    float lid=(y<.0?.668:.841)*arch*b.open;
    float line=lid-abs(y)-.086*max(.0,abs(x)-1.34);
    float exposure=dLobe((abs(x)-.934)*1.43);
    vec2 shell=vec2(v.x,abs(y)*scale-.041*arch-.012*b.open);
    vec3 skin=scutes(shell,b,.42+.81*exposure,.027,.33*b.heat*exposure);
    float fold=dLobe((line+.13)*13.);
    float lower=smoothstep(.0,.3,-y);
    skin+=vec3(.147,.247,.138)*fold*(.26+.71*exposure)*n.x;
    skin+=amber*(.06+.23*lower)*b.heat*dLobe((line+.028)*23.)*(.37+.63*n.g);
    float rimHeat=dLobe((q.x-b.look*3.1)*1.17)*b.underglow;
    skin+=amber*.61*rimHeat*fold*lower;
    float mask=dFall(1.31,2.06,abs(x));
    float lip=dLobe((line+.054)*18.)*mask;
    skin*=1.-.56*mask*dLobe((line+.196)*6.9);
    skin+=lip*mix(jade,amber,.26+.57*lower)*(.21+.34*b.heat)*(.37+.63*n.y);
    if(line<-.032||abs(x)>1.78)return skin;
    vec3 pupil=eye(q,b)*(.08+.92*smoothstep(-.017,.258,line));
    return mix(skin,pupil,smoothstep(-.027,.016,line));
  }`,xs=`  vec3 hearth(vec2 p,Beast b){
    float e=b.e;
    float x=p.x;
    float y=p.y;
    float sweep=uB==2.?x*1.56:uB==14.?smoothstep(-.035,.084,x)*.241:.0;
    float shove=pulse3(e-.062-sweep,.276,.58);
    float force=b.heat*(.54+.58*shove);
    float height=.126+.29*abs(x)+.036*sin(x*15.+b.k);
    float h=y-height;
    float spread=smoothstep(.04,.219,abs(x));
    float lift=.34+.54*b.high;
    float phase=b.t*(1.06+.22*b.full);
    vec2 air=vec2(14.6*x+1.41*h,h*6.6-phase*1.39);
    vec4 curl=dTap(air*.77+b.k);
    air.x+=.93*(curl.g-.5)+.36*sin(h*14.1+x*19.5-phase*1.62);
    vec4 a=inkCloud(air+vec2(b.k,.0));
    vec4 f=dTap(air*3.04+2.1*a.ba);
    vec4 n=dTap(air*7.74+1.13*f.gr+vec2(.0,-phase*.38));
    float source=.32+.67*spread+.29*dLobe(x*12.);
    float scale=.037+.173*source*b.heat*lift;
    float billow=.54*a.x+.26*f.w+.20*n.x;
    float core=sat(.73+1.94*(billow-.486)-max(.0,h)/scale);
    float tip=smoothstep(.01,.44,core);
    float fog=dSoft(h*6.8);
    vec3 hot=brFlame(core*(.69+.397*force))*tip;
    hot+=brFlame(core*.78)*dLobe((f.z-.51)*12.)*smoothstep(.0,.08,h)*b.flare;
    hot+=blood*fog*(.21+.42*source)*force;
    hot+=amber*dLobe(h*29.)*(.11+.23*force)*a.z;
    float split=h+.048*(a.r-.5)+.019*(f.x-.5);
    // The heat follows the existing plate joints. No displacement of the
    // silhouette and no second fire wave during inspection.
    float pocket=dLobe((x-b.look+.025*(a.r-.5))*8.6)*b.smoulder;
    hot+=blood*pocket*(.8+.35*n.x)*dLobe((h-.003)*23.);
    if(split<.047){
      vec2 plate=vec2(p.x,h-.017*b.rise-.02*b.wake);
      float soak=.16*b.smoulder+.86*pocket;
      float heat=soak*(.87+.42*f.x)*dLobe((h+.046)*10.1);
      vec3 scales=scutes(plate,b,.68+force+.41*heat,.043,force*1.14+2.62*heat);
      hot=mix(scales,hot,smoothstep(-.063,.042,split));
    }
    return hot;
  }`;var H2=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();Beast b=breath(s);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    if(uSeed>.5)p.x=-p.x;
    float y=p.y;
    float heat=.36+.59*b.heat;
    vec3 c=vec3(.009,.006,.013);
`,G2=`    if(y<.84)c+=hearth(p,b)*dFall(.531,.811,y);
    if(y>.561)c=mix(c,gaze(p,b),smoothstep(.568,.786,y));
    float breathLight=heat*heat;
    float side=smoothstep(.276,.519,abs(uv.x-.5));
`,U2=`    if(y>.278){
      vec4 cloud=inkCloud(vec2(p.x*6.9+.27*sin(4.*y-b.t),y*3.86-b.t*.7)+b.k);
      float veil=cloud.r*cloud.r*side*dLobe((y-.52)*3.94);
      float warmth=b.smoulder*side*dLobe((y-.28)*4.2);
      c+=vec3(.322,.119,.052)*veil*(heat+warmth);
    }
    vec2 ember=p-vec2(.023,.218)*b.t;
    ember.x+=.036*sin(6.1*y-1.02*b.t);
    float ash=dDust(ember,29.,b.t,.084);
    if(b.full>.0)ash+=.68*dDust(ember*vec2(1.53,.77),47.,b.t,.065);
    c+=mix(blood,amber,.73)*ash*breathLight*(.46+.6*b.high)*dFall(.427,.879,y);
    return c*(.66+.22*b.full+.12*b.high);
  }
`,V2={waterOptics:X,flameSpectrum:qe,inkVapour:xt,triadMotion:re,breathingState:gs,scalePressure:vs,irisSurface:bs,pupilResponse:ys,thermalReflection:xs,contactPlane:H2,thermalRise:G2,eyeResponse:U2};function ks(e={}){let t={...V2,...e};return`
  ${t.waterOptics}
  ${t.flameSpectrum}
  ${t.inkVapour}
  ${t.triadMotion}
${t.breathingState}
${t.scalePressure}
${t.irisSurface}
${t.pupilResponse}
${t.thermalReflection}
${t.contactPlane}${t.thermalRise}${t.eyeResponse}`}var ws=ks();var po=`
  float currentTime(){
    float base=uAge*(.98+.045*fract(17.*uSeed))*(uTier<2.5?1.57:1.);
    return base+.06*sin(uB)*smoothstep(.0,.5,base);
  }
  float lap(){return 5.77+.78*uSeed;}
  float wake(float x,float a,float b){
    return smoothstep(-a,.0,x)*(1.-smoothstep(.0,b,x));
  }
`,uo=X+re+po+`
  const vec3 silver=vec3(.68,.9,1.23);
  const vec3 sapphire=vec3(.027,.31,.85);
  const vec3 ghost=vec3(.57,.13,1.);
  const vec3 spore=vec3(.037,1.,.516);

  // Seen from underneath. The growing spacing between adjacent wavelets
  // and the rays use a common vanishing point.
  vec3 ocean(vec2 p,float t,float k,float sky,float renewed,float high){
    float h=1.-p.y;
    float x=p.x+.048+.018*sin(k);
    float a=x/(.249+h);
    vec4 gap=dTap(vec2(4.51*a-.103*t,k+.074*t));
    vec4 slit=dTap(vec2(22.6*a+.32*gap.r,k+.15*t));
    vec4 pin=dTap(vec2(61.2*a-.42*gap.b,k-.24*t));
    float ray=pow(.57*gap.b+.31*slit.x+.12*pin.x,2.)*dLobe(a*1.34);
    float fan=dLobe((a-.13)*3.27)+.43*dLobe((a+.47)*5.);
    vec3 c=mix(vec3(.007,.007,.03),vec3(.011,.12,.248),dLobe(h*3.87)*sky);
    c+=vec3(.017,.084,.16)*dSoft(x*6.7)*dLobe(h*2.3)*sky;
    c+=mix(sapphire,vec3(.055,.81,.68),renewed)*ray*(.34+.37*fan)*dLobe(h*3.2)*sky;
    if(h<.395){
      vec3 depthLight=c;
      vec2 u=vec2(x*9.,h*16.)/(.43+1.6*h);
      u+=vec2(.116*t,k-.126*t);
      vec4 d=dTap(u)-.5;
      vec4 b=dTap(u*2.3+d.zy*1.4+.054*t)-.5;
      vec4 n=dTap(u*4.13+b.xw*1.13+d.xy*1.38-.058*t)-.5;
      vec4 f=dTap(u*9.02+n.xy+b.xy*2.13)-.5;
      float pool=h-.08+.056*d.r+.021*b.x+.014*n.r;
      float v=dLobe((pool+.06)*9.02);
      float w=.59*d.x+.27*b.r+.108*n.g+.032*f.z;
      float r=.7*d.b+.28*b.g+.128*n.x+.037*f.r;
      float film=dLobe(20.*w)+.55*dLobe(27.*r);
      float lace=dLobe(64.*w)+.69*dLobe(57.*r);
      float face=dLobe(x*6.79);
      vec3 water=mix(vec3(.044,.38,.74),vec3(.039,.85,.54),renewed);
      c+=v*sky*(.32+.68*face)*water*(.43+.55*d.y+.65*film+.26*lace);
      c+=silver*sky*(.05+.7*face)*v*(.11+.31*film+.54*lace+.3*high*fan);
      c*=.79-.26*renewed;
      c+=spore*renewed*.48*dLobe((pool-.045)*14.6)*(.36+.32*n.r+.39*film);
      c=mix(depthLight,c,dFall(.139,.386,h));
    }
    return c;
  }
  // Custody of the same energy passes from the surface to detached,
  // tumbling slivers and finally to the trench. No scrolling particle sheet.
  vec3 fallout(vec2 p,float age,float k,float power,float full){
    if(age>1.95)return vec3(0.);
    vec3 c=vec3(.0);
    for(int i=0;i<13;i++){
      if(i>6&&full<.5)break;
      float j=float(i);
      vec4 r=texture2D(uNoise,(vec2(53.+j,7.+floor(k*6.))+.5)/256.);
      float u=sat((age-.18*r.x-.015*j)/(1.055+.19*r.g));
      float d=smoothstep(.0,1.,u);
      float y=.988-.872*d;
      float shore=mod(j,2.)>.5?1.:-1.;
      float x=shore*(.354+.13*r.z)*uAspect+.017*sin(j*4.+d*9.);
      if(i>8)x*=.55;
      x=mix(x,.054*sin(j*3.7),pow(d,8.));
      vec2 v=p-vec2(x,y);
      if(abs(v.x)>.064||abs(v.y)>.152)continue;
      float a=sin(6.8*u+17.3*r.z);
      float w=.0021+.0026*r.w;
      vec2 q=vec2(v.x+.28*a*v.y,v.y);
      float shape=abs(q.x)/(w*(.45+.55*abs(a)))+abs(q.y)/(.004+.009*r.x);
      float tail=dLobe(q.x*319.)*dLobe(q.y*27.)*smoothstep(-.004,.009,q.y);
      float f=smoothstep(.0,.16,u)*dFall(.85,1.,u)*dFall(.045,.064,abs(v.x))*dFall(.114,.152,abs(v.y));
      vec3 tint=mix(silver,ghost,smoothstep(.21,.93,d));
      c+=tint*(1.19*dLobe(shape)+.24*dSpot(v*vec2(96.,72.))+.28*tail)*f*power;
    }
    return c;
  }
  // A foreshortened accretion shelf. The two edges of the dark hollow
  // overlap only near the source, so there is no horizontal reflection seam.
  vec3 trench(vec2 p,float t,float k,float feed,float split,float full){
    vec2 q=vec2(p.x,(p.y-.117-.029*p.x)*2.96);
    float r=length(q);
    vec2 u=q*vec2(1.,.88);
    float a=.55*t+.43*sin(.53*t+k)-2.55*log(.035+r);
    u=mat2(cos(a),sin(a),-sin(a),cos(a))*u;
    u*=vec2(9.,10.);
    vec4 d=dTap(u+k)-.5;
    vec4 b=dTap(u*2.13+1.36*d.rg+k)-.5;
    vec4 n=dTap(u*4.7+b.rb*1.77+d.wz*1.38+k+.077*t)-.5;
    vec4 f=dTap(u*10.3+n.xy*1.98+b.xy*1.28)-.5;
    float m=.6*d.r+.25*b.g+.12*n.x+.055*f.w;
    float lip=r+.139*m+.017*b.r;
    float ring=dLobe((lip-.084-.025*feed)*22.);
    float swath=dLobe((lip-.143)*8.3);
    float vein=dLobe((m+.19*b.x)*14.);
    float fire=dLobe((m+.22*f.y)*23.);
    vec3 c=vec3(.079,.017,.204)*swath*(.47+1.48*feed+.36*full);
    c+=vec3(.51,.105,.81)*ring*(.23+.95*feed)*(.47+.56*vein+.22*fire+.36*d.x);
    c+=vec3(.89,.301,.73)*dLobe((lip-.076)*85.)*(.32+.66*feed);
    c+=ghost*swath*(.18*vein+.09*fire)*(.26+feed);
    c+=vec3(.113,.047,.277)*dSoft(r*6.3)*(.61+.65*d.x);
    c*=smoothstep(.016,.071,lip);
    c+=(ghost+vec3(.49,.37,.72))*dLobe(r*16.)*feed;
    c+=(spore+.22*silver)*dLobe(r*19.)*split;
    return c;
  }
  vec3 renderScene(vec2 uv){
    float t=currentTime(),age=mod(t,lap());
    float k=17.24*uSeed;
    float high=step(3.5,uTier), full=step(2.5,uTier);
    float power=t<lap()?1.:.64;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float y=p.y;
    float dim=wake(age-.97,.86,1.68)*power;
    float feed=wake(age-1.19,.46,.63)*power;
    float split=wake(age-1.47,.31,.83)*power;
    float renewed=high*wake(age-2.93,.58,1.73)*power;
    vec3 c=ocean(p,t,k,1.-.88*dim,renewed,high);
    c+=fallout(p,age,k,power,full);
    float sink=smoothstep(.07,1.26,age);
    float drain=abs(p.x)/uAspect-.43*(1.-pow(sink,7.));
    float fall=dLobe((y-(.962-.84*sink))*5.61);
    vec4 salt=dTap(vec2(drain*17.,y*6.+2.17*sink)+k)-.5;
    c+=mix(sapphire,ghost,sink)*fall*dLobe((drain+.052*salt.x)*9.7)
        *(.25+.24*salt.g)*dim*smoothstep(.0,.31,age);
    if(y<.426)c+=trench(p,t,k,feed,split,full)*dFall(.296,.418,y);
    float z=y-.113;
    float surge=wake(age-1.41-z*1.72,.42,.97)*smoothstep(.0,.151,z);
    vec2 a=vec2(p.x*8.2+sin(5.*y+.26*t+k),y*2.4-.33*t);
    vec4 f=dTap(a+k)-.5;
    vec4 u=dTap(a*2.72+f.xy*1.48)-.5;
    float shade=dLobe((abs(p.x)-.154+.087*f.x+.038*u.y)*11.6);
    // Loose curtains of bioluminescence light the water behind the forks.
    float band=(p.x+.024*sin(13.*y+k)+.016*u.g)*27.;
    vec4 gauze=dTap(vec2(band+.56*f.y,k+.13*t+y*2.7));
    vec4 lines=dTap(vec2(band*4.3+1.35*gauze.r,k-.15*t+y*7.));
    float after=smoothstep(1.32,2.81,t)*(.57+.25*sin(.91*t+k+.73*y*5.));
    float aurora=(.17+.84*gauze.b*gauze.b+.31*lines.g)*dLobe((abs(p.x)-.173+.038*f.y)*11.);
    float current=dLobe((y-.53+.103*u.x)*2.51)*smoothstep(.104,.25,y);
    c+=vec3(.04,.318,.266)*aurora*current*(.43*after+surge)*(.3+.7*full);
    c+=vec3(.036,.246,.197)*shade*(.7+.6*f.b+.41*u.r)*(.21+.82*surge)*smoothstep(.06,.24,y);
    vec2 d=p+vec2(.011*sin(3.*y+.41*t),.018*t);
    c+=silver*dDust(d,33.,t,.068)*(.18+.17*full);
    return c*(.64+.22*full+.14*high);
  }
`;var Ts=X+re+`
  const vec3 ivory=vec3(1.16,1.025,.701);
  const vec3 ice=vec3(.394,.87,1.04);
  const vec3 gilt=vec3(1.32,.637,.147);
  struct Vault{
    float t;float k;float open;float focus;float fire;float full;float high;
    float age;float amp;float chorus;float axis;
  };
  Vault vault(){
    Passage s=readPassage();
    Vault v;
    float t=s.t*(s.full>.0?1.:1.42);
    float period=6.64+.62*uSeed;
    float e=mod(t,period)*(s.full>.0?.72:.95);
    float first=1.-step(period,t);
    float amp=.46+.54*first;
    v.k=s.seed;v.t=t;v.age=e;v.amp=amp;v.full=s.full;v.high=s.high;
    v.axis=.018*sin(2.5*s.seed);
    float wing=pulse3(e-1.45,1.17,2.68);
    v.open=.64*smoothstep(.25,1.38,t)+.36*amp*wing;
    v.focus=amp*pulse3(e-1.02,.74,.45);
    v.fire=amp*pulse3(e-1.29,.19,.89);
    v.chorus=amp*pulse3(e-.82,.88,.55);
    return v;
  }
  // Two ranges at different distances. The sunward edge is warm, the
  // underside cool. A reverse drift of the nearer range exposes dark gaps.
  vec3 cloudRange(vec3 bg,vec2 p,Vault v,float nearBank,float roof){
    float y=mix(p.y,1.-p.y,roof);
    float x=p.x;
    float a=abs(x);
    float d=a/uAspect;
    float arch=pow(.026+d,1.73);
    float slot=dLobe(x*7.3);
    float ledge=mix(.124,.078,roof)+(.22+.43*roof)*arch+.028*smoothstep(.087,.23,d);
    ledge+=.034*sin(10.*x+v.k+2.15*roof)+.026*sin(19.*x-v.k+.7*nearBank);
    ledge-=.108*nearBank+(.042+.036*roof)*slot*v.open;
    ledge-=v.open*(.076+.031*nearBank)*(1.-slot);
    ledge+=.018*nearBank*sin(25.*x+3.43*roof+v.k);
    ledge+=.019*sin(.41*v.t+.83*v.k+6.5*x);
    float rate=.026+.034*nearBank;
    vec2 q=vec2(x-.035*v.open*sin(9.*x),y*.92+.07*x)*mix(8.1,5.44,nearBank);
    q+=vec2((1.-2.3*nearBank)*v.t*rate,-.057*v.t)+v.k+12.7*roof+3.*nearBank;
    mat2 rot=mat2(1.61,1.24,-1.24,1.61);
    vec4 w=dTap(q)-.5;
    q=rot*q+.57*w.zw;
    vec4 n=dTap(q+.045*v.t)-.5;
    q=rot*q+.82*n.xy;
    vec4 f=dTap(q+.31*w.xy)-.5;
    q=rot*q+.88*f.xz;
    vec4 b=dTap(q)-.5;
    vec4 z=dTap(rot*q+1.08*b.xy)-.5;
    float fume=.5*w.g+.271*n.z+.134*f.r+.065*b.y+.03*z.w;
    float roll=.44*abs(n.w)+.31*abs(f.z)+.16*abs(b.x)+.09*abs(z.y);
    float relief=.254*fume-.109*(roll-.246)+.005*z.g;
    float level=ledge-y+relief;
    float body=smoothstep(-.019,.012,level)*dFall(.39,.52,y);
    float seam=dLobe((level-.004)*88.);
    float glow=dLobe((level+.006)*18.6);
    float sun=dLobe((x-.035)*4.4);
    float light=(.29+.54*sun+.23*v.fire+.14*v.focus)*(.52+.48*v.open);
    float billow=sat(.43+.48*w.r+.54*n.g+.35*f.y+.28*b.w+.17*z.x-.77*roll);
    vec3 shade=mix(vec3(.009,.043,.105),vec3(.052,.245,.282),.29+.61*billow);
    vec3 vellum=mix(vec3(.16,.44,.492),vec3(.582,.783,.615),billow);
    vec3 cloud=mix(shade,vellum,sat(.15*light+.76*glow+.21*billow));
    cloud+=ivory*light*(.29+.79*billow)*(.46*seam+.58*glow);
    cloud+=gilt*light*.32*seam*sun;
    cloud*=1.-nearBank*.48;
    return mix(bg,cloud,body*(.76+.23*nearBank));
  }
  // Measure perpendicular distance to bowed paths. Distant threads are
  // individually faint; each gives its light to the point of convergence.
  vec3 approach(vec2 p,Vault v,float y0,float top){
    float dx=p.x-v.axis;
    float side=sign(dx);
    float d=abs(dx);
    float l=d/uAspect*1.74;
    vec3 c=vec3(.0);
    if(v.chorus<.001||abs(p.y-y0)>.379)return c;
    for(int i=0;i<12;i++){
      if(i>=5&&v.full<.5)break;
      if(i>=9&&v.high<.5)break;
      float j=float(i);
      vec4 h=texture2D(uNoise,(vec2(j+17.*side+39.*top+17.,floor(v.k*9.))+.5)/256.);
      float pitch=(j/11.-.5)*.43+.027*(h.x-.5);
      float crown=(.029+.091*h.y)*(top*2.-1.);
      float phi=(v.age-.06-.29*h.z)/(.976-.29*h.z+.034*h.w);
      float head=1.13-1.16*phi*phi;
      float lane=y0+l*pitch+crown*l*(1.-l)*3.;
      float slope=(pitch+3.*crown*(1.-2.*l))*1.74/uAspect;
      float dist=abs(p.y-lane)*inversesqrt(1.+slope*slope);
      float along=l-head;
      float tail=smoothstep(-.015,.034,along)*dFall(.02,.77,along);
      float spot=dLobe(along*55.);
      float width=.00096+.00061*h.g;
      float core=dLobe(dist/width);
      float shine=dLobe(dist*159.);
      float fade=smoothstep(.0,.14,phi)*dFall(.965,1.17,phi)*dFall(.305,.378,abs(p.y-y0));
      c+=mix(ice,ivory,h.r)*fade*(.61+.65*h.x)*((.96*core+.173*shine)*tail+(1.44*core+.78*shine)*spot);
    }
    return c*v.chorus;
  }
  vec3 renderScene(vec2 uv){
    Vault v=vault();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=p.x-v.axis;
    float y=p.y;
    float daylight=.46+.54*v.open;
    float above=dLobe((y-.884)*4.2);
    float below=dLobe((y-.142)*6.42);
    vec3 c=mix(vec3(.009,.029,.081),vec3(.019,.198,.239),above+.62*below);
    float a=x/(.23+1.-y);
    vec4 w=dTap(vec2(7.34*a,v.k+.105*v.t));
    vec4 n=dTap(vec2(29.*a+.85*w.b,v.k-.19*v.t));
    float mist=.63*w.b+.37*n.w;
    float fan=dLobe(a*1.43)*mist*mist;
    c+=mix(ice,ivory,above)*(.17*above+.093*below+fan*(.37+.39*v.focus))*daylight;
    c+=ivory*dSpot(vec2(8.*x,12.*(y-.884)))*(.031+.095*v.open);
    c*=.61+.33*v.open;
    float theta=atan(y-.881,x+.00001);
    vec4 plume=dTap(vec2(14.*cos(theta),v.k+sin(theta)*15.+v.t*.19));
    float shafts=pow(plume.g*.64+plume.b*.36,2.);
    c+=ice*shafts*above*(.061+.18*v.open);
    if(y<.52)c=cloudRange(c,p,v,.0,.0);
    if(y>.48)c=cloudRange(c,p,v,.0,1.);
    float top=.863+.014*sin(v.k);
    float foot=.122+.01*cos(v.k);
    c+=approach(p,v,top,1.);
    c+=approach(p,v,foot,.0);
    float drop=(v.age-1.017)*3.57;
    float lit=smoothstep(.978,1.26,v.t*(v.full>.0?.72:.95)-.31*(1.-y));
    float throwBeam=smoothstep(-.095,.14,drop+y-top)*v.fire;
    float chosen=(.128+.091*v.full+.17*v.high)*lit*(.84+.13*sin(v.t*1.49+v.k))+.41*throwBeam;
    float nearTop=dLobe((y-top)*11.);
    float nearFoot=dLobe((y-foot)*18.);
    float beam=.014+.011*nearTop+.014*nearFoot;
    float wing=x/(.117+abs(y-top));
    vec4 streak=dTap(vec2(76.*x+3.*wing,.176*v.t+v.k));
    float silk=.58+.39*streak.w+.14*streak.b;
    c+=ivory*(.24*dLobe(x*10.)+.71*dLobe(x/beam))*silk*chosen;
    c+=(ivory+.35*ice)*chosen*dLobe(x/(.003+.003*v.high+.005*v.fire));
    float points=.77*nearTop+.43*nearFoot;
    c+=gilt*dLobe(x*16.)*points*(.012+.58*v.focus+.22*chosen);
    c+=ivory*dLobe(x*29.)*(.01+.61*v.focus+.51*chosen)*points;
    c+=ivory*dSoft(x*12.5)*(dLobe((y-top)*445.)+.75*dLobe((y-foot)*516.))*(.016+.73*v.focus+.53*v.fire);
    if(v.full>.0){
      if(y<.52)c=cloudRange(c,p,v,1.,.0);
      if(y>.48)c=cloudRange(c,p,v,1.,1.);
    }
    float col=chosen*dLobe(x*29.);
    float strike=dLobe((drop+y-top)*9.)*dLobe(x*36.)*v.fire;
    c+=ivory*.63*strike;
    c+=ice*.48*col*(.26+.74*silk);
    return c*(.68+.22*v.full+.1*v.high);
  }
`;var Ss=X+qe+re+`
  const vec3 hot=vec3(1.17,.396,.072);
  const vec3 blood=vec3(.934,.053,.023);
  const vec3 jade=vec3(.106,.619,.331);
  struct Chase{
    float k;float t;float e;float full;float high;float heat;float ash;
    float hit;float kill;float amp;float end;float sweep;
  };
  Chase hunt(){
    Passage s=readPassage();
    Chase h;
    h.k=s.seed;
    h.full=s.full;h.high=s.high;
    float t=s.t*(s.full>.0?1.:1.69);
    h.t=t;
    float period=6.86+.7*fract(uSeed*3.73);
    float e=mod(t,period)*(s.full>.0?.88:.98);
    h.e=e;
    h.amp=t<period?1.:.83;
    h.hit=pulse3(e-.847,.176,.34);
    h.kill=pulse3(e-1.38,.184,.48);
    h.end=pulse3(e-2.21,.245,.62);
    h.heat=.16+.36*smoothstep(.79,.9,e)+.48*smoothstep(1.28,1.44,e);
    h.sweep=smoothstep(1.53,3.27,e);
    h.ash=smoothstep(1.82,2.26,e)*dFall(3.17,5.87,e);
    return h;
  }
  vec4 plume(vec2 q,float t){
    mat2 m=mat2(1.82,-.953,.953,1.82);
    vec4 a=dTap(q)-.5;
    q=m*q+.84*a.xy;
    vec4 b=dTap(q+.054*t)-.5;
    q=m*q+1.16*b.zy;
    vec4 d=dTap(q-.162*t)-.5;
    q=m*q+1.24*d.xw;
    vec4 r=dTap(q+.193*t)-.5;
    vec4 s=dTap(m*q+r.yz)-.5;
    return .49*a+.276*b+.14*d+.065*r+.029*s;
  }
  // Staying in the local tangent frame keeps the trails attached at a
  // turn. Each ribbon has its own convective direction and rate.
  vec3 runner(vec2 p,Chase h,float id,float head,float radius,float size,float dir,float weight){
    if(weight<.002)return vec3(.0);
    vec2 q=vec2(p.x/(.48*uAspect),(p.y-.487)*2.51);
    float r=length(q);
    if(r<.31)return vec3(.0);
    // Mirrored x can be negative zero on the axis. Resolve the poles
    // directly so atan cannot flip the front and back of the orbit.
    float a=abs(q.x)<.00001?(q.y<.0?3.14159265:.0):atan(q.x,q.y);
    float behind=dir*(head-a);
    float d=atan(sin(behind),cos(behind));
    if(d<-.59||d>2.79)return vec3(.0);
    float w=r-radius-.046*sin(4.7*d+id)*smoothstep(.0,.65,d)-.031*sin(a*3.+h.k);
    w+=.076*sin(5.*a+h.k+id)*smoothstep(.046,1.33,d);
    float flare=.021+.074*smoothstep(.0,.88,d);
    float v=w/size;
    if(abs(v)>.47)return vec3(0.);
    vec2 g=vec2(d*3.94-.87*h.t,v*18.);
    vec4 u=plume(g+h.k+id*3.1,h.t);
    vec4 n=plume(g*2.47+1.32*u.rg+id,h.t*1.31);
    float shift=flare*(.86*u.y+.68*u.x+.42*n.x);
    float f=(v+shift*1.23)/flare;
    float tip=dLobe(d*12.);
    float wake=dLobe(d*.82)*smoothstep(-.046,.065,d)*dFall(1.42,2.75,d);
    float stream=wake+.74*tip;
    float core=dLobe(f*5.47);
    float fork=(.34+.53*sin(d*5.3+id)+.41*n.w);
    float hair=dLobe((f-fork)*8.)+.86*dLobe((f+.63+.74*u.z)*9.);
    float hotLine=sat(.62+1.71*u.x+.92*u.z+.62*n.b);
    float base=dLobe(f*1.17);
    float blade=base*(.24+.52*hotLine)+.19*core+.19*hair;
    float spark=dLobe((v+shift*.59)*116.)*dLobe(d*17.);
    float gap=abs(v+.13*u.x+.047*n.y);
    float edge=dLobe(gap*69.)*dLobe(f*.71);
    float fire=stream*(blade+.34*edge);
    vec3 c=brFlame(.83*fire)+hot*.23*hair*stream;
    c+=blood*dLobe(v*7.63)*stream*(.13+.17*hotLine);
    c+=vec3(1.42,1.16,.71)*(spark+.69*core*stream*(.46+hotLine));
    c+=hot*tip*(.41*dLobe(v*10.)+.61*base);
    if(id>1.)c=mix(c,jade*(c.r+.88*c.g)+vec3(.46,.35,.09)*c.g,.96);
    if(id>.0&&id<1.5)c*=vec3(1.,.593,.54);
    if(id<.5){
      float aura=dLobe((f-1.47+1.32*u.g+.42*n.b)*2.5);
      c+=jade*(.13*base+.86*aura)*stream*smoothstep(.73,.91,h.e);
      float furrow=dLobe((f+.61+.37*u.r+.53*n.b)*4.);
      c+=hot*furrow*(.48+.71*hotLine)*stream*smoothstep(1.29,1.44,h.e);
      c+=vec3(.96,.583,.08)*h.heat*core*stream;
    }
    return c*weight*smoothstep(.32,.61,r)*dFall(.29,.466,abs(v));
  }
  vec3 pursuit(vec2 p,Chase h){
    float e=h.e;
    float one=smoothstep(.0,.855,e);
    float two=smoothstep(.854,1.384,e);
    float three=smoothstep(1.38,2.29,e);
    float head=-2.77+2.31*one+.58*two+.604*three;
    float r=.931+.034*h.heat;
    float power=smoothstep(.0,.21,e)*dFall(2.16,2.72,e)*h.amp;
    if(power<.001)return vec3(0.);
    vec3 c=runner(p,h,.0,head,r,.77+.64*h.heat,1.,1.);
    // The first spark is caught coming around the left bank.
    float old=-1.42+.96*smoothstep(.0,.92,e);
    c+=runner(p,h,2.,old,.848+.088*one,.64,1.,(.58+.33*h.full)*dFall(.792,.881,e));
    float rival=2.82-2.70*smoothstep(.033,1.38,e);
    c+=runner(p,h,1.,rival,.888+.089*two,.91,-1.,dFall(1.29,1.418,e));
    c+=vec3(.48,.82,.32)*h.hit*dSpot((p-vec2(-.197*uAspect,.817))*vec2(21.,31.));
    c+=hot*h.kill*dSpot((p-vec2(.051*uAspect,.872))*vec2(31.,36.));
    return c*power;
  }
  // The last hunter pushes a bow of compressed fire ahead of itself.
  // Only the edge ever comes into view. It feeds on the passing crown,
  // descends along the flanks, and exposes a cooling fault underneath.
  vec3 eclipse(vec3 c,vec2 p,Chase h){
    float x=p.x;
    float y=p.y;
    float e=h.e;
    float strength=smoothstep(1.63,1.95,e)*dFall(3.38,5.89,e)*h.amp*(.36+.22*h.full+.42*h.high);
    if(strength<.001)return c;
    float front=1.11-1.283*h.sweep;
    float off=x+.106-.164*h.sweep;
    float arc=front+1.66*off*off+.39*x;
    vec2 uv=vec2(x*6.7,(y-arc)*18.);
    vec4 f=plume(uv+vec2(.49*h.t,h.k-.2*h.t),h.t);
    float gap=y-arc+.049*f.g+.024*f.x;
    float cut=smoothstep(-.016,.013,gap);
    float crest=dLobe(gap*33.);
    float rim=dLobe((gap+.013)*104.);
    float blush=dLobe((gap+.046)*11.7);
    float flash=h.end+.42*pulse3(e-2.89,.24,.51);
    vec3 voidColor=vec3(.006,.004,.013)+jade*.065*max(.0,f.r+.19);
    voidColor+=blood*.091*dLobe((gap-.071)*9.)*(.64+f.g);
    vec3 occluded=mix(c,voidColor,cut);
    float vein=dLobe((f.z+.32*f.x)*16.);
    float shed=max(.0,.56+.84*f.g+.79*f.y+.41*vein);
    occluded+=brFlame((.44*crest+.26*rim)*shed*(.89+.73*flash));
    occluded+=blood*blush*(.36+.64*flash)*shed;
    occluded+=hot*rim*(.26+.33*flash)*(.71+.64*vein);
    return mix(c,occluded,strength);
  }
  vec3 renderScene(vec2 uv){
    Chase h=hunt();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    if(uSeed>.5)p.x=-p.x;
    float x=p.x,y=p.y,t=h.t;
    float altitude=y-.51;
    float ridge=.24+.67*abs(x);
    float v=abs(altitude);
    vec2 g=vec2(x*4.36,y*6.7+1.18*x);
    vec4 u=plume(g+vec2(.107*t,h.k-.081*t),t);
    vec4 w=plume(2.23*g+u.rb*1.8+h.k+vec2(.032*t,-.19*t),t);
    float veil=sat(.38+1.29*u.b+.68*w.y);
    float gap=v-ridge+.22*u.r+.11*w.b;
    float sky=dLobe(gap*6.7);
    float inner=dLobe(gap*24.);
    float moss=.28+.72*smoothstep(-.32,.38,altitude);
    vec3 c=vec3(.007,.006,.014);
    c+=mix(vec3(.17,.031,.022),vec3(.021,.157,.112),moss)*(.26+1.7*veil)*sky;
    c+=jade*(.11*inner+.08*sky)*moss*veil;
    c+=vec3(.23,.027,.009)*(.69+u.z)*dLobe((v-.42)*8.41);
    if(y<.351){
      float hgt=y-.088-.084*sin(8.*x+.334*sin(t*.53)+h.k);
      vec4 r=plume(vec2(x*11.+.29*t,hgt*11.-.47*t)+h.k,t);
      float rift=hgt+.068*r.z+.044*w.x;

      float ember=.35+.212*sin(1.7*t+2.33*h.k)+.29*h.heat*dFall(2.71,4.,h.e);
      float n=dLobe(rift*28.);
      float heat=(.23*n+.43*dLobe((rift+.015)*103.)+.15*dLobe(rift*13.))*max(.0,.81+1.54*r.g+.71*w.r);
      c+=brFlame(heat*(.66+.57*ember))*dFall(.267,.35,y);
    }
    c+=pursuit(p,h);
    c=eclipse(c,p,h);
    // Heat on the opposite side of the passing mass is revealed last.
    float f=h.ash;
    float edge=y-.813-1.21*x*x+.32*x+.081*u.y+.042*w.b;
    float jagged=dLobe((u.b+.33*w.z)*9.63);
    float seam=dLobe(edge*136.);
    float smoke=dLobe(edge*18.6);
    float residue=abs(edge+.052*u.g);
    float haze=dLobe(edge*6.6)*(.57+.62*u.z+.53*w.z);
    c+=jade*(.36*haze+.26*smoke*(.52+u.g+.47*w.x)+.55*dLobe(residue*68.)*jagged)*f;
    c+=vec3(.076,.322,.262)*haze*(.49+.83*veil);
    float drift=y-.089+.041*sin(9.*x+.91*t)+.033*w.b+.037*u.g;
    float coal=drift+.105*w.r;
    c+=f*(hot*.49*dLobe(coal*94.)+blood*.53*dLobe(drift*17.))*(.56+u.x+.51*w.r);
    c+=vec3(.21,.011,.002)*f*dLobe((y-.14)*6.81)*(.78+.46*w.r+.7*u.r);
    c+=brFlame((.39*smoke+.61*seam)*(.43+.61*jagged+.86*w.r+.84*u.z)*f);
    vec2 coals=p+vec2(.02*sin(4.*y+t),-.052*t);
    c+=hot*dDust(coals,29.,t,.071)*(.19+.32*h.high)*(.11+.89*smoothstep(.04,.39,abs(altitude)));
    return c*(.67+.23*h.full+.1*h.high);
  }
`;function N2(){let e=[],t=[],a=[],o=[],i=135893,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function s(c,d,f,p,u){let g=new va(c),b=g.getLength(),y=Math.max(6,Math.ceil(b*147)),x=b*(p?1.94:1.36),w=r()*15,S=T=>g.getPointAt(T),k=e.length/3;for(let T=0;T<=y;T++){let R=T/y,P=S(R),F=g.getTangentAt(R),C=f*(1-.76*R)*(.92+.12*Math.sin(R*30+w)+.09*Math.sin(68*R+w));C+=f*.68*Math.exp(-Math.pow((R-.957)*y/1.25,2));for(let A of[-1,1])e.push(P.x,P.y,P.z),t.push(d+x*R,C,R,u),a.push(F.x,F.y,A,w);T&&o.push(k-2,k-1,k,k-1,k+1,k),k+=2}if(p>=3||b<.054)return;let L=[11,5,3][p];for(let T=0;T<L;T++){let R=(T+.55+.43*r())/(L+.35),P=S(R),F=g.getTangentAt(R),C=Math.atan2(F.y,F.x)+(T%2?-1:1)*(.28+r()*.94),A=Math.min(.184,b*(.18+.37*r()))*(1-.28*R),D=(r()-.5)*1.39,z=[P];for(let _=1;_<=6;_++){let de=_/6,Ee=C+D*(de-.25)+.43*(r()-.5),xe=z[_-1].clone().addScaledVector(new O(Math.cos(Ee),Math.sin(Ee)+.12,.46*(r()-.5)),A/6);xe.y<.11&&(xe.y=.11+(.11-xe.y)*.4),z.push(xe)}s(z,d+x*R,f*(.62-.28*R),p+1,Math.max(u,p==2||T%4===2?3:p==1?2:1))}}let n=(c,d,f,p)=>{let g=new va(c.map(([b,y,x])=>new O(b,y,x))).getSpacedPoints(55);g.forEach((b,y)=>{y&&(b.x+=(r()-.5)*.012,b.y+=(r()-.5)*.009)}),s(g,d,f,0,p)};n([[0,.116,0],[-.071,.142,0],[-.132,.21,-.11],[-.203,.282,-.11],[-.181,.42,.14],[-.127,.53,.08],[-.2,.72,.12],[-.174,.816,.02],[-.071,.895,-.17],[.014,1.06,-.24]],0,1.22,1),n([[0,.116,0],[.067,.127,.02],[.13,.174,.09],[.196,.247,.11],[.204,.325,.09],[.148,.455,-.18],[.203,.676,-.12],[.112,.807,.04],[.046,.96,.15]],.065,1.05,1),n([[0,.116,-.08],[-.031,.196,-.24],[.022,.318,-.28],[-.055,.54,-.28],[.041,.764,-.33],[.132,.914,-.21],[.256,1,-.08]],.12,.85,2),n([[0,.116,0],[.11,.123,.24],[.215,.179,.28],[.288,.291,.31]],.055,.76,3);let l=new Ve;return l.setAttribute("position",new Z(e,3)),l.setAttribute("flow",new Z(t,4)),l.setAttribute("guide",new Z(a,4)),l.setIndex(o),l}var O2=`
  uniform float uAge,uTier,uSeed,uB,uAspect;
  attribute vec4 flow,guide;
  varying vec4 vLight;
  varying vec4 vShape;
  ${po}
  void main(){
    float t=currentTime();
    float a=mod(t,lap());
    float travel=flow.x;
    float age=a-(1.25+travel);
    float life=t<lap()?smoothstep(-.064,.096,age):1.;
    float front=wake(age-.031,.112,.46);
    float breathe=.5+.5*sin(2.4*t-8.6*travel+position.z);
    float hot=t<lap()?1.:.63;
    float beat=front*hot;
    float depth=.75+position.z;
    float dim=wake(a-.91,.72,1.04);
    float base=.256+.17*breathe;
    float gain=(base*(1.-.66*dim)+.353*wake(age-.52,.55,1.19)+.93*beat)*depth;
    float y=position.y;
    vec2 p=position.xy;
    float free=smoothstep(.11,.43,y);
    p.x+=free*(.014*sin(y*9.13-.66*t+uSeed*7.)+.017*sin(y*5.+.56*t+2.*position.z)+.031*position.z*cos(.53*t+y*4.));
    p.y+=.009*free*sin(1.02*t+position.x*22.);
    p.x*=uAspect/.46;
    vec2 normal=normalize(vec2(-guide.y,guide.x*uAspect/.46));
    float w=flow.y*(.00092+.00044*beat);
    float spread=.0027+6.1*w;
    p+=normal*guide.z*spread;
    if(uSeed>.5)p.x=-p.x;
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(p.x*2./uAspect,(p.y-.5)*2.,centre.z/max(.001,centre.w),1.);
    float tier=step(flow.w+.5,uTier);
    if(uTier<3.5)tier*=1.-smoothstep(.54,.84,y);
    if(uTier<2.5)tier*=1.-smoothstep(.18,.45,y);
    vLight=vec4(gain*life*tier,beat,position.z,flow.z);
    vShape=vec4(guide.z*spread,w,travel,guide.w);
  }
`,W2=`
  varying vec4 vLight;
  varying vec4 vShape;
  uniform float uReveal,uHandoff,uTier;
  void main(){
    float w=vShape.y;
    float px=max(.00012,.58*fwidth(vShape.x));
    float d=abs(vShape.x);
    float r=sqrt(w*w+px*px);
    float core=exp2(-d*d/(r*r))*w/r;
    float glow=exp2(-d*d/(r*r*13.))*w/r;
    float tip=smoothstep(.82,.967,vLight.w)*(1.-smoothstep(.973,1.,vLight.w));
    float g=vLight.x*(.81+.19*sin(37.*vShape.z+vShape.w));
    float bud=exp2(-pow(abs(vLight.w-.92)*10.,2.));
    float nodule=exp2(-pow(abs(fract(vShape.z*6.1+.11*vShape.w)-.5)*17.,2.));
    float spark=exp2(-d*d/(r*r*4.46));
    float on=smoothstep(.0,.21,uReveal)*uHandoff;
    if(uTier<2.5)on*=1.-smoothstep(1.75,2.3,uReveal);
    vec3 ink=mix(vec3(.048,.65,.95),vec3(.33,1.34,.47),smoothstep(-.24,.16,vLight.z));
    vec3 c=ink*(1.48*core+.52*glow);
    c+=vec3(.76,1.,.53)*core*(.23+.36*vLight.y+1.68*tip);
    c+=vec3(.52,1.32,.446)*bud*glow*(.61+1.23*vLight.y);
    c+=vec3(.84,1.3,.581)*(spark+.43*glow)*nodule*smoothstep(.00014,.00067,w)*(.69+.61*vLight.y);
    gl_FragColor=vec4(c,g*on);
  }
`;function Rs(e){let t=new q({vertexShader:O2,fragmentShader:W2,uniforms:e,transparent:!0,blending:ke,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ct});t.forceSinglePass=!0;let a=new E(N2(),t);return a.renderOrder=-1.98,a.frustumCulled=!1,a}var mo=class extends na{constructor(a,o,i,r){super(o,"triad");v(this,"fresh",this.root.material);v(this,"prior");v(this,"colony");v(this,"botany",!1);this.fresh.name=a,this.prior=this.variant(i,r),o===uo&&(this.colony=Rs(this.fresh.uniforms),this.root.add(this.colony))}async prepare(a){if(!a&&this.colony&&!this.botany){let{scans:o}=await import("./part-CD7OYV2V.js");this.withLeafMap(...o()),this.botany=!0}}choose(a){this.root.material=a?this.fresh:this.prior,this.colony&&(this.colony.visible=!!a)}dispose(){this.colony?.material.dispose(),this.colony?.geometry.dispose(),this.root.material=this.fresh,this.prior.dispose(),super.dispose()}},go=new Map,ca={active:void 0,async prepare(e,t){await go.get(e)?.prepare(t)},select(e,t){if(this.active=go.get(t),!this.active)throw Error("Missing triad field");this.active.choose(e)}},ho=(e,t,a,o,i)=>async()=>{let r=new mo(t,a,o,i);return go.set(e,r),r},ie={pilot_ubg:["pilot_ubg"],pilot_wug:["pilot_wug"],pilot_brg:["pilot_brg"]},Ls={pilot_ubg:ho(1,"Abyss",uo,"Blackwater",ss),pilot_wug:ho(2,"Exalted",Ts,"FallBloom",ms),pilot_brg:ho(3,"Hunger",Ss,"EmberEye",ws)};var fa=class{constructor(t){this.readMusic=t;v(this,"group",new it);v(this,"heldDepth",new oa);v(this,"instances",new Map);v(this,"pending",new Map);v(this,"shockMesh");v(this,"shockMat");v(this,"element","prism");v(this,"profile");v(this,"cardAspect","standard_tcg");v(this,"level",1);v(this,"active",!1);v(this,"age",99);v(this,"elapsed",0);v(this,"playSeq",0);v(this,"lifetime",0);v(this,"compiled",new Set);v(this,"playingKeys",[]);v(this,"visHalfW",1.45);v(this,"visHalfH",3.05);v(this,"disposed",!1);v(this,"warmedElements",new Set);v(this,"warmQueue",[]);v(this,"warmRenderer",null);v(this,"warmCamera",null);v(this,"warmRafId",null);v(this,"undoPreview");v(this,"outgoing",new ta);this.group.position.set(0,0,1.42),this.shockMat=new q({vertexShader:F1,fragmentShader:A1,uniforms:{uProgress:{value:1},uColor:{value:new le("#FFD878")}},transparent:!0,blending:ke,depthWrite:!1}),this.shockMesh=new E(new ne(5,5),this.shockMat),this.shockMesh.position.z=-.85,this.shockMesh.visible=!1,this.group.add(this.shockMesh),this.group.visible=!1}touch(t){for(let a of t){let o=this.instances.get(a);o&&(this.instances.delete(a),this.instances.set(a,o))}}ensureModule(t){let a=this.instances.get(t);if(a)return Promise.resolve(a);let o=this.pending.get(t);if(!o){let i=this.lifetime;o=Ls[t]().then(r=>{if(this.disposed||i!==this.lifetime)throw aa(r),new Error("Inactive reveal");return this.pending.delete(t),r.root.visible=!1,this.instances.set(t,r),this.group.add(r.root),r}).catch(r=>{throw this.pending.get(t)===o&&this.pending.delete(t),r}),this.pending.set(t,o)}return o}scheduleWarmPump(){this.disposed||this.warmRafId!==null||this.warmQueue.length===0||typeof requestAnimationFrame=="function"&&(this.warmRafId=requestAnimationFrame(()=>{if(this.warmRafId=null,this.disposed||!this.warmRenderer||!this.warmCamera)return;let t=this.warmQueue.findIndex(o=>ie[o].every(i=>this.instances.has(i)));if(t<0)return;let[a]=this.warmQueue.splice(t,1);if(a){let o=ie[a].filter(r=>!this.compiled.has(r));this.instances.has("preFlipRitual")&&!this.compiled.has("preFlipRitual")&&o.unshift("preFlipRitual");let i=o.shift();if(o.length&&this.warmQueue.unshift(a),i){let r=this.instances.get(i);try{this.warmRenderer.compile(r.root,this.warmCamera,this.group.parent instanceof we?this.group.parent:void 0),this.compiled.add(i)}catch{o.length&&this.warmQueue.shift()}}}this.scheduleWarmPump()}))}releaseIdle(t=0){if(!(this.active||this.disposed)){this.outgoing.reset(),this.restorePreview(),this.lifetime++,this.pending.clear(),this.warmRafId!==null&&cancelAnimationFrame(this.warmRafId),this.warmRafId=null,this.warmQueue.length=0,this.warmedElements.clear();for(let[a,o]of this.instances){if(this.instances.size<=t)break;this.instances.delete(a),this.compiled.delete(a),this.group.remove(o.root),aa(o)}}}syncViewport(t,a,o){let r=Math.max(2,o-.57)*Math.tan(G.degToRad(t*.5));this.visHalfH=r,this.visHalfW=r*Math.max(.35,a)}prepareReveal(t,a,o="",i){if(this.disposed)return;let r=this.warmQueue.indexOf(t);r>0&&(this.warmQueue.splice(r,1),this.warmQueue.unshift(t));let s=ie[t].filter(d=>!this.instances.has(d));a&&!this.instances.has("preFlipRitual")&&s.unshift("preFlipRitual");let n=this.lifetime,l=()=>{if(!o||i==="T1"||this.disposed||this.lifetime!==n)return;let d=this.instances.get(t);if(!d||!("preparePrint"in d)||typeof d.preparePrint!="function")return;let f=d.preparePrint(o);if(f)return new Promise(p=>{let u=setTimeout(p,i==="T2"?450:1600),g=()=>{clearTimeout(u),p()};f.then(g,g)})};if(!s.length)return l();let c=async d=>{try{await this.ensureModule(d)}catch{!this.disposed&&this.lifetime===n&&await this.ensureModule(d)}};return Promise.allSettled(s.map(c)).then(l)}async prepareElements(t,a){if(this.disposed)return;let i=[...new Set(t.flatMap(n=>ie[n]))].filter(n=>!this.instances.has(n)).map(n=>this.ensureModule(n));if(!i.length)return;let r=Promise.allSettled(i);if(a===void 0){await r;return}let s;try{await Promise.race([r,new Promise(n=>{s=setTimeout(n,a)})])}finally{clearTimeout(s)}}warmBookArt(t,a){if(this.disposed||!a.some(i=>i.id==="sakura-character-yukito"))return;let o=this.lifetime;this.ensureModule("sakura").then(i=>{this.disposed||o!==this.lifetime||this.instances.get("sakura")!==i||i.snowRabbit.prepare(t)}).catch(()=>{})}async warmVenues(t,a,o="current"){if(this.disposed||!a.some(r=>o==="current"?/\[motion:/.test(r):_e(r)==="pokemon_trainer"))return;let i=this.lifetime;try{let r=await this.ensureModule("pokemonTrainer");if(this.lifetime!==i||this.instances.get("pokemonTrainer")!==r)return;await r.warmVenues(t,a,o)&&this.lifetime===i&&this.instances.get("pokemonTrainer")===r&&this.compiled.delete("pokemonTrainer")&&this.warmCamera&&(this.warmQueue.includes("pokemon_trainer")||this.warmQueue.push("pokemon_trainer"),this.scheduleWarmPump())}catch(r){if(o!=="current")throw r}}warmColourless(t,a,o){this.disposed||!o.some(i=>/\[forge:2,[456],/.test(i))||this.ensureModule("pilot_space").then(i=>{if(this.instances.get("pilot_space")===i)return i.warm(t,a,o,this.group.parent instanceof we?this.group.parent:void 0)}).catch(()=>{})}warmUpForHints(t,a,o){this.warmVenues(t,o),this.warmColourless(t,a,o),this.warmElements(t,a,o.map(i=>Je(i)??_e(i)),!0)}warmElements(t,a,o,i,r=[]){if(this.disposed)return;let s=this.lifetime;this.warmRenderer=t,this.warmCamera=a,i&&this.ensureModule("preFlipRitual").then(n=>{this.lifetime!==s||this.disposed||(n.warm?.(r),!this.compiled.has("preFlipRitual")&&(!this.warmQueue.length&&o.length&&this.warmQueue.push(o[0]),this.scheduleWarmPump()))}).catch(()=>{});for(let n of o){if(this.touch(ie[n]),this.warmedElements.has(n))continue;this.warmedElements.add(n),this.warmQueue.push(n);let l=ie[n];l.every(c=>this.instances.has(c))?this.scheduleWarmPump():Promise.all(l.map(c=>this.ensureModule(c))).then(()=>this.scheduleWarmPump()).catch(()=>{if(s!==this.lifetime)return;this.warmedElements.delete(n);let c=this.warmQueue.indexOf(n);c>=0&&this.warmQueue.splice(c,1)})}}triggerPreFlipRitual(t,a="",o=.82){let i=_e(a);if(this.clear(!0),this.group.visible=!0,this.warmRenderer&&this.warmCamera&&a.includes("[mono:")){let u=Je(a);(u&&this.instances.get(u))?.warmPrint?.(a,this.warmRenderer,this.warmCamera,this.group.parent instanceof we?this.group.parent:void 0)}let r=t==="riftbound"?Vr(a,i):null,s=t==="digimon"?vt(a):null,n=t==="mana"?q1(a):null,l=n??(r||s?null:ro(i,a)),c=r?.colA??s?.primary??l.primary,d=r?.colB??s?.secondary??s?.crest??l.secondary,f=r?.primary.variant??s?.ritualVariant??n?.ritualVariant;this.instances.get("preFlipRitual")?.trigger(t,c,o,d,f)}fireLoadedElement(t,a,o,i="current"){this.playingKeys=ie[t],this.touch(this.playingKeys);let r=l=>this.instances.get(l),s=()=>this.instances.get("fire").trigger(a),n=l=>this.instances.get("particles").trigger(l,this.elapsed);if(t.startsWith("pilot_")){let l=this.instances.get(t);l.setPrint(o,i==="v81"),l.trigger(a);return}switch(t){case"ygo_synchro":case"ygo_xyz":case"ygo_link":case"ygo_pendulum":case"ygo_ritual":case"ygo_trap":case"ygo_spell":{let l=r(ie[t][0]);l.setPrint(o),l.trigger(a,t,this.elapsed);break}case"void":r("voidEclipse").trigger(a,"void",this.elapsed),n("darkness");break;case"sakura_hope":r("light").trigger(a,"light",this.elapsed),r("sakura").trigger(a,"sakura",this.elapsed);break;case"nameless":r("namelessHeart").trigger(a,"nameless",this.elapsed),r("sakura").trigger(a,"sakura",this.elapsed);break;case"fire":case"ygo_dark_dragon":s(),n("fire");break;case"grass":r("grass").trigger(a,t,this.elapsed),n("grass");break;case"divine":{let l=r("divine");l.setGodPalette(o),l.trigger(a,t,this.elapsed);break}case"digivolve":{let l=r("digivolve");l.setPaletteFromHint(o,i),l.trigger(a,t,this.elapsed);break}case"digimon_fusion":{let l=r("digimonFusion");l.setFusionPalette(o),l.trigger(a,t,this.elapsed);break}case"digimon_tamer":{let l=r("digimonTamer");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"digimon_option":{let l=r("digimonOption");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"mtg_mana":{let l=r("mtgMana");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"mtg_planeswalker":{let l=r("mtgPlaneswalker");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"rb_fury":case"rb_calm":case"rb_mind":case"rb_order":case"rb_chaos":case"rb_body":case"rb_hex":{let l=ie[t][0],c=r(l);c.setPaletteFromHint(o),c.trigger(a,t,this.elapsed);break}case"psychic":{let l=r("psychicWave");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"pokemon_trainer":{let l=r("pokemonTrainer");l.setPaletteFromHint(o,i),l.trigger(a,t,this.elapsed);break}case"pokemon_dragon":{let l=r("pokemonDragon");l.setPaletteFromHint(o),l.trigger(a,t,this.elapsed);break}case"mtg_artifact":{let l=r("mtgArtifact");l.setRelicPalette(o),l.trigger(a,t,this.elapsed);break}case"ygo_warrior":r("earth").trigger(a,"earth",this.elapsed);break;case"ygo_water":r("water").trigger(a,"water",this.elapsed);break;case"ygo_machine":r("pokemonMetal").trigger(a,"pokemon_metal",this.elapsed);break;case"ygo_wind":r("wind").trigger(a,"wind",this.elapsed);break;default:{let l=ie[t][0];l&&r(l).trigger(a,t,this.elapsed)}}}trigger(t,a="",o,i="current",r=!1){let s=Br(t),n=_e(a,o??Je(a));if(r&&s>1&&E1({element:n,hint:a})){let p=this.prepareReveal(n,!1,a,t);if(p){this.clear(!0);let u=this.playSeq,g=this.lifetime;p.then(()=>{!this.disposed&&g===this.lifetime&&u===this.playSeq&&this.trigger(t,a,n,i)});return}}if(this.level=s,this.element=n,this.cardAspect=Gr(a),this.profile=z1(a),this.clear(!0),s===1)return;let l=this.playSeq;this.active=!0,this.age=0,this.group.visible=!0,this.shockMat.uniforms.uColor.value.set(ro(n,a).primary);let c=n.startsWith("pilot_")||n==="ygo_fusion"||n==="ygo_synchro"||n==="ygo_xyz"||n==="ygo_link"||n==="ygo_pendulum"||n==="ygo_ritual"||n==="ygo_trap"||n==="ygo_spell";this.shockMesh.visible=s>=3&&n!=="ice"&&!c,this.shockMat.uniforms.uProgress.value=0;let d=ie[n];if(d.every(p=>this.instances.has(p))){this.fireLoadedElement(n,s,a,i);return}this.shockMesh.visible=!c;let f=performance.now();Promise.all(d.map(p=>this.ensureModule(p))).then(()=>{this.disposed||l!==this.playSeq||!this.active||this.age>.05||performance.now()-f>50||(this.shockMesh.visible=s>=3&&n!=="ice"&&!c,this.fireLoadedElement(n,s,a,i))}).catch(()=>{})}previewMaterial(t){let a=this.playingKeys[0],o=a&&this.instances.get(a);!this.active||!a||!o||(this.restorePreview(),this.undoPreview=t(a,o.root))}restorePreview(){this.undoPreview?.(),this.undoPreview=void 0}clear(t=!1,a=!1){this.outgoing.reset(),a||this.restorePreview(),this.heldDepth.reset(),this.playSeq+=1,this.active=!1,this.age=99,this.playingKeys=[],this.shockMesh.visible=!1;for(let[o,i]of this.instances)o==="preFlipRitual"?i.clear():(!a||!this.outgoing.hold(i))&&i.clear(t);t&&(this.group.visible=this.outgoing.active),this.outgoing.active||this.restorePreview()}update(t){let a=Math.min(Math.max(t,0),.05);this.elapsed+=a;let o=this.instances.get("preFlipRitual");if(o?.update(a,this.visHalfW,this.visHalfH),!this.active){this.group.visible=this.outgoing.step(a)||!!o?.root.visible,this.undoPreview&&!this.outgoing.active&&this.restorePreview();return}this.age+=a;let i=this.element==="void"||this.element==="nameless"||this.element==="sakura_hope",r=this.level>=3||i;if(!r&&this.age>2.55){this.clear(!0);return}let s=this.level===2?.18:.22,n=this.level===2?1.05:this.level===3?1.15:1.45,l=this.level===2||this.level===3?1.35:1.6,c=G.clamp(this.age/s,0,1),d=1-Math.pow(1-c,3),f=G.clamp((this.age-n)/l,0,1),p=d*Math.pow(1-f,r?1.75:2.25),u=r?G.clamp((this.age-(n+l*.15))/(l*.8),0,1):0,g=u*u*(3-2*u),b=r?1-g:1,y={dt:a,elapsed:this.elapsed,age:this.age,level:this.level,readMusic:this.readMusic,rise:c,easeRise:d,burstEnvelope:p,inBreathMode:r&&g>.5,breathBlend:g,nonKeeperFade:b,breathFloor:r?this.level===4?.36:this.level===3?.28:.22:0,profile:this.profile,cardAspect:this.cardAspect,visHalfW:this.visHalfW,visHalfH:this.visHalfH};if(this.shockMesh.visible){let x=G.clamp((this.age-.04)/.6,0,1);x>=1?this.shockMesh.visible=!1:this.shockMat.uniforms.uProgress.value=1-Math.pow(1-x,3)}for(let x of this.playingKeys){let w=this.instances.get(x);if(w)if(x==="particles"){let S=this.instances.get("lightning");w.update(y,S?.dischargeAge??99)}else w.update(y)}}alignCardEffects(t,a,o){if(this.heldDepth.align(t,this.active?o:void 0,this.group.position.z),!this.active&&this.group.visible&&o){let r=this.instances.get("preFlipRitual");r?.root.visible&&r.follow?.(t,o,this.group.position.z)}if(this.active&&o&&(this.profile?.subject==="dark"||this.profile?.subject==="light")){let r=this.element==="light"?"light":this.element==="sakura_dark"?"sakuraDark":null;r&&this.instances.get(r)?.fitBook(t,o.dims)}if(this.active&&this.element==="pilot_black"&&o&&this.instances.get("pilot_black")?.align?.(t,o),this.active&&this.element==="pokemon_trainer"&&o&&this.instances.get("pokemonTrainer")?.contact.follow(t,o,this.group.position.z-.85,this.visHalfH,this.age),this.active&&this.element==="sakura"&&this.profile?.subject==="mirror"&&o&&this.instances.get("sakura")?.mirror.follow(this.age,o.group.rotation,o.frontTexture),!this.active||this.element!=="void")return;this.instances.get("voidEclipse")?.alignToCard(t,a,this.group.position.z)}catchJustClosed(){return!this.active||this.element!=="pokemon_trainer"?!1:!!this.instances.get("pokemonTrainer")?.justClosed}getStormFlashState(){let t=this.instances.get("lightning");return t?{flash:t.cloudFlash,strikeX:t.strikeOriginX}:{flash:0,strikeX:0}}dispose(){this.heldDepth.reset(),this.outgoing.reset(),this.restorePreview(),this.disposed=!0,this.playSeq+=1,this.warmRafId!==null&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.warmRafId),this.warmRafId=null),this.warmQueue.length=0;for(let t of this.instances.values())aa(t);this.instances.clear(),this.shockMesh.geometry.dispose(),this.shockMat.dispose()}};var vo=e=>e<.56?8.3:7.5,Cs=(e,t,a=vo(e))=>e<.56&&t>=.58?a+1.15:a;function Q2(e){switch(e.phase){case"CARD_INSPECT":return e.cardMeshes[e.currentCardIndex];case"SETTLEMENT_ZOOM":return e.cardMeshes[e.zoomedCardIndex];case"SINGLE_INSPECT":return e.cardMeshes[0];default:return}}function Es(e,t,a,o){let i=Q2(t);if(!i||e==="both")return o();if(e==="effect")return i.drawProofLayers(!0,!1,o);let{burst:r,backdrop:s,rimLight:n,baseRimColor:l}=a,c=r.group.visible,d=n.intensity,f=n.color.r,p=n.color.g,u=n.color.b,g=s.mesh.material.uniforms.uIntensity,b=g.value;g.value=0,r.group.visible=!1,n.intensity=.72,n.color.copy(l);try{i.drawProofLayers(e==="art",!0,o)}finally{g.value=b,r.group.visible=c,n.intensity=d,n.color.setRGB(f,p,u)}}function bo(e){let t=(s,n)=>{let l=Math.min(1,Math.max(0,(e-s)/(n-s)));return l*l*(3-2*l)},a=t(2.6,4.2),o=t(4.6,6.3),i=t(6.6,8.2),r=t(8.4,10);return[.16*a-.34*o+.18*i+.07*r*Math.sin(e*.64),-.26*a+.54*o-.28*i+.12*r*Math.sin(e*.9)]}var qs=new ae,M=e=>document.getElementById(e),se=document.querySelector("canvas"),yo=document.querySelector("main"),$2=["sample","sultai","bant","jund","t4","t3","t2","t1"],xo=["\u7CBE\u9009","\u82CF\u52D2\u53F0","\u73ED\u7279","\u52C7\u5F97","\u539F\u751F T4","\u539F\u751F T3","\u539F\u751F T2","\u539F\u751F T1"],St=new URLSearchParams(location.search),ot=JSON.parse(Vo(Oe(Uint8Array.from(atob(window.ledger),e=>e.charCodeAt(0)))));delete window.ledger;var zs=[...document.querySelectorAll("#tiers button")],pe=M("library"),be=M("range"),ce=new Map;for(let[e,t]of ot.entries())ce.has(t.k)||ce.set(t.k,[]),ce.get(t.k).push(e);ce.set(0,ot.slice(0,12).map((e,t)=>t));for(let e=1;e<=4;e++)ce.set(xo.length-e,ot.flatMap((t,a)=>t.card.rarity==="T"+e?[a]:[]));for(let[e,t]of xo.entries())be.add(new Option(t,String(e)));var K2=(St.get("card")||"").toLowerCase(),Z2=$2.indexOf(St.get("mana")||"sample"),ue=Math.max(0,Z2),Ps=ot.findIndex(e=>[e.card.id,e.card.serial].some(t=>t.toLowerCase()===K2)),j2=Ps<0?ce.get(ue)[0]:Ps,He=!1;function Bs(){if(pe.disabled=be.disabled=!1,ce.get(ue).includes(tt)||(ue=V.k),be.value=String(ue),pe.dataset.k!==be.value){pe.dataset.k=be.value,pe.replaceChildren();for(let a of ce.get(ue)){let{name:o,serial:i,rarity:r}=ot[a].card,s=o.split(" \xB7 ")[0].split(" [")[0];pe.add(new Option(s+" \xB7 "+r+" \xB7 "+i,String(a)))}}pe.value=String(tt);let e=ce.get(ue);M("next").hidden=e.length===1;let t=ue===0?"  \xB7  "+(e.indexOf(tt)+1)+"/"+e.length:"";M("credit").textContent=xo[V.k]+(V.spark?" \u661F\u88C2":"")+" \xB7 "+V.card.serial.toUpperCase()+" \xB7 "+V.finish+" \xB7 "+(He?Y+(Y===V.card.rarity?" \u9501\u5B9A":" \u6A21\u62DF")+" \xB7 \u6062\u590D":"\u539F\u751F"+Y)+t,M("credit").disabled=!He}function ko(e){if(!I||tt===e){V&&Bs();return}let t={tier:He?Y:void 0,layer:ha,playing:$,n:$?0:N,keepPose:!$},a=()=>wo(e,t).catch(o=>To(o,a));a()}be.onchange=()=>{I&&(ue=+be.value,ko(ce.get(ue)[0]))};pe.onchange=()=>ko(+pe.value);M("next").onclick=()=>{if(!I)return;let e=ce.get(ue);ko(e[(e.indexOf(tt)+1)%e.length])};M("credit").onclick=()=>{if(!I)return;He=!1;let e=()=>{Y=V.card.rarity,Lt($?0:N,$,!0)};V.card.rarity!=="T1"?ma(e):e()};var te=new qo({canvas:se,antialias:!0,alpha:!0,preserveDrawingBuffer:location.hash==="#qa"});te.toneMapping=So;var wt=new we,De=new _o(38,1,.1,40),ee=new fa,Le=new ea(-1.35),Ds=new ya("#fff5e4",1.05),ua=new ya("#7aa8ff",.72);Ds.position.set(2.4,3.8,5.2);ua.position.set(-3.2,-1.5,3.6);wt.add(Le.mesh,ee.group,Ds,ua,new Uo(16777215,.46));var X2=new ba().loadAsync("../prism/silver.webp").then(e=>{let t=new Ft({uMetal:{value:e},uSpan:{value:new ae(.704,.588)},uCentre:{value:.46},uPhase:{value:0}});t.bake(te,De,390,844),Le.useTable(t.texture)}),Y2={burst:ee,backdrop:Le,rimLight:ua,baseRimColor:ua.color.clone()},Is={phase:"CARD_INSPECT",currentCardIndex:0,cardMeshes:[]};async function Hs(e,t,a){a!=="T1"&&(await ee.prepareReveal(e.plan.element,!1,e.plan.hint,a),await ca.prepare(e.k,t))}var me={value:1},Fs=te.getContext().getParameter(te.getContext().MAX_VIEWPORT_DIMS),Gs=1,Us=.5,Vs=.143,rt=location.hash==="#qa"||window.QA,Ge=!0,V,H,ze,Y,N=0,J=0,Q=0,Ie=0,Be=1,$=!1,da=0,I=!1,ha="both",ye=!1,fe=0,As=720,kt=G.clamp;function Ns(){if(!H)return;let{clientWidth:e,clientHeight:t}=yo,a=e,o=t,i=a/o;se.style.width=a+"px",se.style.height=o+"px";let r=rt?devicePixelRatio:Math.min(devicePixelRatio,1.85,Math.sqrt(105e4/(a*o))),s=te.getSize(qs);(s.x!==a||s.y!==o||te.getPixelRatio()!==r)&&te.setDrawingBufferSize(a,o,r);let n=Cs(i,V.cardSpec.aspectRatio);De.aspect=i,De.position.set(0,.05,n),De.updateProjectionMatrix(),ee.syncViewport(38,i,n),Le.syncViewport(38,i,vo(i)+1.35)}function Os(){let e=V.plan;ee.elapsed=0,Le.clearElement(!0),Le.triggerForCard(Y,e.hint),Y!=="T1"&&ca.select(me.value,V.k),ee.trigger(Y,e.hint,e.element),ee.update(0),N=0,da=0,J=0,Q=0,H.group.position.y=.22}function Ce(e=N){if(!I)return;if(e<N){let l=J,c=Q;Os(),Ge?[J,Q]=bo(0):(J=l,Q=c)}for(;N<e;){if(N++,ee.update(1/60),Ge){let c=N/60;[J,Q]=bo(c),H.group.position.y=.22}let l=ee.getStormFlashState();Le.setStormFlash(l.flash,l.strikeX),Le.update(1/60,N/60,0,0)}H.group.position.set(fe,.22-Math.abs(fe)*.11,1.42),H.group.rotation.set(J,Q,-fe*.08),H.updateOpticalState(Q,J,N/60,Y=="T4"||Y=="T3"?Math.max(0,1-1.35*N/60):0),ee.alignCardEffects(De,H.group.position,H);let t=te.getSize(qs),a=t.x,o=t.y,i=Math.min(Gs,Fs[1]/se.height,Fs[0]/se.width),r=Math.min(0,Math.max(1-i,.5-Us*i)),s=Math.min(0,Math.max(1-i,.5-(1-Vs)*i));te.setViewport(a*r,o*s,a*i,o*i);let n=H.group.visible;ye&&(H.group.visible=!1);try{Es(ha,Is,Y2,()=>te.render(wt,De))}finally{H.group.visible=n}M("time").textContent=(N/60).toFixed(2)+" s",M("seek").value=String(Math.min(N,As)),M("seek").style.setProperty("--done",Math.min(N,As)/7.2+"%"),te.setViewport(0,0,a,o)}var tt=0;function Ws(){ee.clear(!0)}function Rt(){M("play").setAttribute("aria-label",$?"\u6682\u505C":"\u7EE7\u7EED"),zs.forEach(e=>e.setAttribute("aria-pressed",String(e.textContent===Y))),document.querySelectorAll("[data-study]").forEach(e=>e.setAttribute("aria-pressed",String(+e.dataset.study===me.value))),M("hide").setAttribute("aria-pressed",String(ye)),M("hide").querySelector("span").textContent=ye?"\u770B\u5361":"\u9690\u5361",Bs()}async function wo(e,t={}){let a=++Ie;I=!1,$=!1,Tt=!1,pe.disabled=be.disabled=!0,M("load").classList.remove("retry"),M("load").textContent="";let o=setTimeout(()=>{Ie===a&&!I&&(M("load").textContent="\u6B63\u5728\u51C6\u5907\u5361\u9762")},300),i=ot[e];me.value=t.version??me.value;let r=new ba().loadAsync(i.image),[s]=await Promise.all([r,X2,Hs(i,me.value,t.tier??i.card.rarity)]).catch(n=>{throw r.then(l=>l.dispose(),()=>{}),n}).finally(()=>clearTimeout(o));if(Ie!==a){s.dispose();return}H&&(wt.remove(H.group),H.dispose(),ze.dispose()),V=i,tt=e,Y=t.tier??V.card.rarity,ze=s,ze.colorSpace=Ue,ze.anisotropy=2,H=new $t(V.card,ze,ze,V.cardSpec,V.foilProfile,V.setId),Is.cardMeshes[0]=H,wt.add(H.group),H.group.position.set(0,.22,1.42),H.group.scale.set(.94,.94,1),ha=t.layer??"both",Ns(),Lt(t.n??0,t.playing??!rt,t.keepPose),M("load").textContent=""}function Lt(e=0,t=!0,a=!1){let o=a&&!Ge,i=J,r=Q;Ws(),at=0,Ge=!o,Os(),I=!0,$=t,o?(J=i,Q=r):fe=0,Rt(),Ce(e)}function J2(e){Gs=e?3:1,Us=e===1?.27:e===2?.73:.5,Vs=.154,Ce()}async function ma(e,t=me.value){let a=++Ie;I=!1,pe.disabled=be.disabled=!0;let o=setTimeout(()=>{Ie===a&&!I&&(M("load").textContent="\u6B63\u5728\u51C6\u5907\u6F14\u51FA")},220);try{if(await Hs(V,t,"T4"),Ie!==a)return;M("load").textContent="",I=!0,at=0,e()}catch(i){To(i,()=>ma(e,t))}finally{clearTimeout(o)}}async function Qs(e){if(!I||e===me.value)return;if(Y==="T1"){me.value=e,Rt();return}let t=N,a=$;await ma(()=>{me.value=e,Lt(t,a,!0)},e)}function To(e,t=()=>location.reload()){console.error(e),M("load").textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8F7B\u89E6\u91CD\u8BD5",M("load").classList.add("retry"),M("load").onclick=()=>{M("load").onclick=null,M("load").classList.remove("retry"),t()}}document.querySelectorAll("[data-study]").forEach(e=>e.onclick=()=>Qs(+e.dataset.study));zs.forEach(e=>e.onclick=()=>{if(!I)return;let t=()=>{He=!0,Y=e.textContent,Lt($?0:N,$,!0)};e.textContent!=="T1"?ma(t):t()});M("play").onclick=()=>{I&&($=!$,Rt())};M("again").onclick=()=>{I&&Lt(0,!rt,!0)};M("speed").onclick=()=>{Be=Be===1?.5:Be===.5?.25:1,M("speed").textContent=Be===1?"1\xD7":Be===.25?"\xBC\xD7":"\xBD\xD7"};M("seek").oninput=()=>{I&&($=!1,Rt(),Ce(+M("seek").value))};M("focus").onclick=()=>{let e=document.body.classList.toggle("clean");M("focus").setAttribute("aria-label",e?"\u663E\u793A\u63A7\u4EF6":"\u9690\u85CF\u63A7\u4EF6")};M("hide").onclick=()=>{I&&(ye=!ye,Rt(),Ce())};var he={id:-1,time:0,sx:0,sy:0,rx:0,ry:0,move:0,mode:""};se.oncontextmenu=e=>e.preventDefault();se.onpointerdown=e=>{!I||he.id!==-1||ye||(Object.assign(he,{id:e.pointerId,sx:e.clientX,sy:e.clientY,time:e.timeStamp,rx:J,ry:Q,move:fe,mode:""}),se.setPointerCapture(e.pointerId))};var Tt=!1;function $s(e){if(he.id!==e.pointerId||!I)return;let t=he,a=e.clientX-t.sx,o=e.clientY-t.sy;if(!t.mode){if(Math.hypot(a,o)<4)return;t.mode=e.timeStamp-t.time>225||Math.abs(o)>Math.abs(a)?"tilt":"slide",Ge=!1}if(t.mode==="tilt")Q=kt(t.ry+a*1.25/yo.clientWidth,-.6,.6),J=kt(t.rx+o*1.1/yo.clientHeight,-.5,.5);else{let i=H.dims.width*.5,r=Math.atanh(kt(t.move/i,-.999,.999));fe=i*Math.tanh(r+a*.011/i),Q=kt(t.ry+a*.0024,-.26,.26)}Tt=!0}se.onpointermove=$s;se.onpointerup=e=>{he.id===e.pointerId&&($s(e),he.mode?he.mode==="slide"&&Math.abs(fe)<.04&&(fe=0,Q=0):(fe=0,Ge=!0,[J,Q]=bo(N/60)),he.id=-1,se.releasePointerCapture(e.pointerId),Ce(),Tt=!1)};se.onlostpointercapture=e=>{e.pointerId===he.id&&(he.id=-1)};window.onresize=()=>{I&&(Ns(),ee.update(0),Ce())};window.addEventListener("pagehide",e=>{e.persisted||(I=!1,++Ie,Ws(),ee.dispose(),H?.dispose(),ze?.dispose(),te.dispose())});var at=0;function Ks(e){if(I&&!document.hidden){$&&at&&(da+=Math.min(4,(e-at)*.06)*Be);let t=Math.floor(da);(t>0||Tt)&&(da-=t,Ce(N+t),Tt=!1)}at=e,requestAnimationFrame(Ks)}document.addEventListener("visibilitychange",()=>at=0);rt&&(window.slidePlace=e=>{fe=e,Ge=e===0,Q=kt(e*.25,-.26,.26),J=0});rt?window.lab={select:wo,draw:Ce,switchTo:Qs,inspect:J2,read:()=>({sc:wt,camera:De,r:te,cm:H,n:N,rec:V,x:J,y:Q,ready:I,burst:ee,layer:ha,tier:Y,slide:fe,hidden:ye,playing:$,version:me.value,field:ca?.active,speed:Be})}:requestAnimationFrame(Ks);ye=St.has("scene");function ec(){return St.has("old")?0:1}function Zs(){let e=(St.get("tier")||"").toUpperCase().replace(/^([1-4])$/,"T$1");return He=/^T[1-4]$/.test(e),wo(j2,{version:ec(),tier:He?e:void 0}).then(()=>{!ye&&!rt&&document.body.classList.add("on")}).catch(t=>To(t,Zs))}Zs();
