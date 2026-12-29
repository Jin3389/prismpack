var c=Object.defineProperty;var n=(o,e,t)=>e in o?c(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var i=(o,e,t)=>n(o,typeof e!="symbol"?e+"":e,t);import{aM as h}from"./three-BGhJ2h_g.js";import{m as p,a as d}from"./stage-DZKCGp9i.js";import{w as u}from"./optics-CUrS9JAq.js";import{i as m}from"./ink-CA2BgJmN.js";import{w as g,l as v,g as b}from"./particles-DPyuo4lO.js";import{l as x}from"./impulse-D0co8lya.js";const y=`
vec3 altar(vec3 air,vec2 p,float fall,float t,float a,float keep,float high,float px){
  float x=p.x;
  vec2 uv=vec2(x,p.y*3.91);
  float r=length(uv);
  float k=x/.425;
  float z=sqrt(max(.0001,1.-k*k));
  float top=p.y+.1087*z;
  float foot=top+.044*z+.003;
  float rim=dFall(.423-px,.423+px,r)*smoothstep(.318,.323,r);
  float face=smoothstep(-px,px,foot)*dFall(-px,px,top)*dFall(.416,.425,abs(x));
  float h=top/(.044*z+.003);
  float ring=abs(r-.375);
  float fire=pulse3(a,.108,.69);
  float breathe=keep*(.48+.26*sin(t*2.63)+.18*sin(t*4.63));
  float wave=pulse3(a-.58*r,.104,.31);
  vec4 grain=dTap(uv*vec2(73.,83.));
  vec4 grain2=dTap(uv*127.+grain.yw);
  float grainLight=.74+.20*grain.w+.16*grain2.b;
  float bright=.52*fire+.46*wave+.33*breathe;
  float axis=x+.028*sin(5.6*r-t*1.45)+.007*grain.x;
  float key=dLobe(7.4*axis)+.65*dLobe((axis+.27)*29.)+.4*dLobe((axis-.32)*37.);
  float skim=dLobe((r-.422)*602.)+.65*dLobe((r-.325)*490.);
  float lip=dLobe((ring-.029)*398.)+.41*dLobe((ring-.038)*546.);
  // Stepped gold fretwork follows the metal, never the current in the bowl.
  vec2 dir=uv/max(.001,r);
  vec2 rotor=dir;
  for(int j=0;j<4;j++) rotor=vec2(rotor.x*rotor.x-rotor.y*rotor.y,2.*rotor.x*rotor.y);
  float facet=abs(rotor.x);
  float cut=abs(r-.374)+.020*facet;
  float seal=dLobe((cut-.018)*442.);
  float line=dLobe((cut-.013)*391.);
  float patina=.39+.37*grain.y+.15*grain2.x;
  float s=sin(8.1*x+.35*t+.12*dir.y);
  float sheen=.29+.9*dLobe((s-.37)*3.9)+.62*key;
  vec3 bronze=mix(vec3(.094,.041,.021),gold,.28*patina);
  vec3 glintGold=mix(gold,pearl,.34);
  vec3 metal=bronze*(.53+.71*sheen)+glintGold*(.35*skim+.46*lip)*sheen;
  metal*=1.-.73*dFall(.022,.027,ring);
  metal+=gold*(.11+.34*sheen)*seal+glintGold*.18*line;
  metal+=ice*dir.y*dir.y*bright*(.43+skim+.27*line);
  metal+=mix(ice,pearl,.45)*wave*(.22+.9*lip);
  float flutes=.5+.5*sin(176.*k+8.5*k*k*k);
  vec3 side=mix(vec3(.021,.014,.027),bronze,.43*flutes)*(.28+.71*sheen);
  side+=gold*(dLobe((h+.19)*13.)*.72+.36*dLobe((h+.84)*17.))*sheen;
  side+=blue*(.08+.38*bright)*flutes;
  vec3 c=mix(air,side*grainLight,face);
  c=mix(c,metal*grainLight,rim);
  // The reflection stays registered to the base. Only normals move.
  vec4 n=inkCloud(uv*vec2(13.,19.)-vec2(.13,.36)*t);
  float d=r+.012*(n.y-.5);
  float scatter=x+.055*(n.z-.5)+.008*(grain.x-.5);
  float beam=dLobe(13.*scatter)*(.26+1.18*n.x*n.x);
  float flash=dLobe((a-.63*d)*15.);
  float curl=.5+.5*sin(88.*d+4.2*n.x-3.25*t);
  vec3 water=night+blue*(.34+.68*n.y)*(.29+keep*.24+bright);
  water+=ice*(beam+.31*curl)*(.12+.18*keep+.47*bright);
  water+=pearl*(.23+beam)*flash*(.24+.61*curl);
  water+=gold*dLobe((d-.307)*63.)*(.13+.51*n.y)*(.41+fall);
  water+=uSpark*(.26+.62*beam)*(.18*keep+.39*fire)*dLobe(7.4*r);
  c=mix(c,water,dFall(.319,.325,r));
  c+=ice*dLobe((d-.325)*48.)*wave*.43;
  c+=blue*bright*dLobe(19.*(r-.36))*.32;
  // Nearest point on the front arc. The group contracts toward the
  // centre as one offering. A lone light still travels in depth.
  float count=clamp(uA,1.,12.);
  float spread=min(.338,.058*(count-1.));
  float pitch=2.*spread/max(1.,count-1.);
  float stepX=pitch*(1.-fall);
  float middle=.5*(count-1.);
  float idx=clamp(floor(x/max(.001,stepX)+middle+.5),.0,count-1.);
  float origin=pitch*(idx-middle);
  float base=-.256*sqrt(max(.001,.374*.374-origin*origin));
  float cx=origin*(1.-fall);
  float cy=base*(1.-fall)+(.039+.041*abs(origin))*sin(3.14159*fall);
  float horizon=smoothstep(-.01,.014,p.y-cy);
  float height=p.y-cy;
  float seed=idx*4.71+sin(2.86*idx);
  float lean=.21*sin(7.*t+seed)+.7*origin*fall;
  float fade=dFall(-.30,-.028,a);
  float w=(.013+.004*sin(t*5.23+seed)+.005*(1.-spread))*(1.-.42*fall);
  float dx=x-cx-lean*max(.0,height);
  float fireHeight=.063+.024*sin(4.91*t+seed)+.023*n.y;
  float u=height/max(.03,fireHeight);
  float stem=dx+.005*(n.x-.5)+.007*u*sin(4.*u+seed-t*6.);
  float wick=dLobe(stem/max(.005,w*(1.-.82*sat(u))))*dFall(.18,1.,u)*horizon;
  float reflection=dLobe((x-cx+.007*n.x)*66.)*dLobe(height*25.);
  float glow=dSpot(vec2((x-cx)*21.,(height-.02)*16.));
  float lit=fade*smoothstep(-1.04,-.84,a+.12*sin(seed));
  float cell=dFall(.21,.50,abs(x-cx)/max(.0001,stepX));
  if(count>1.){
    wick*=mix(1.,cell,.54*smoothstep(.12,.71,fall));
    glow=mix(glow,dSpot(vec2(x/(.044+spread*(1.-fall)),(p.y-.033)*18.)),smoothstep(.07,.67,fall));
    reflection*=dFall(.33,.81,fall);
  }
  vec3 amber=mix(gold,uSpark,.31);
  c+=lit*(amber*(.39*glow+1.26*wick+.17*reflection)+pearl*(2.74*wick*wick+.21*reflection));
  float residue=keep*(.44+.18*high+.24*sin(3.34*t+rotor.y));
  float inlay=dLobe((r-.374)*117.)*dLobe(rotor.x*6.);
  c+=inlay*residue*(.44+.63*key)*glintGold;
  float collect=smoothstep(.34,.94,fall)*dFall(.0,.13,a);
  c+=amber*collect*(.55*dSpot(p*vec2(9.,17.))+1.71*dSpot(p*vec2(21.,33.)));
  return mix(air,c,dFall(.129,.18,p.y));

}
`,w=`
${u}
${m}
${g}
${v}
${b}
${x}
uniform vec4 uOffering;
uniform vec3 uSpark;
const vec3 night=vec3(.006,.009,.034);
const vec3 blue=vec3(.062,.18,.83);
const vec3 sapphire=vec3(.038,.48,1.24);
const vec3 ice=vec3(.24,.86,1.22);
const vec3 pearl=vec3(.98,1.05,1.17);
const vec3 gold=vec3(1.24,.58,.13);
${y}

// A tongue has a dense, transparent root, a folded outer wall and an
// inner tongue of incandescent gas. Advect the two depths independently.
vec3 tongue(vec2 q,float t,float seed,float heat,vec3 core){
  float h=q.y;
  float up=sat(h);
  float curl=.136*sin(4.8*up-2.7*t+seed)+.18*sin(7.1*up-2.1*t+seed*.54);
  float axis=q.x+curl*up+.164*sin(h*3.9-t*1.8+seed)*up*up;
  vec2 flow=vec2(axis*1.74+seed,h*2.25-3.41*t);
  vec4 a=inkCloud(flow);
  vec4 n=inkCloud(flow*vec2(2.37,1.56)+a.xy*1.09+vec2(.0,-.53*t));
  vec4 w=dTap(flow*vec2(10.9,5.65)+n.xw*1.9);
  float fuzz=.47*(a.x-.5)+.21*(n.z-.5)+.062*(w.g-.5);
  float y=h+.33*fuzz;
  float wave=axis+(.18+.83*up)*fuzz;
  float foot=smoothstep(-.125,.14,y-.08*(w.b-.5));
  float cap=dFall(.47,1.11,y+.19*(a.g-.5));
  float taper=.54*sqrt(max(.001,foot))*(1.-.90*up);
  float edge=abs(wave)-taper+.18*(a.z-.5);
  float size=.052+.047*n.g;
  float flame=dFall(-.07,.18,edge)*foot*cap;
  float glass=dLobe((edge-.004)/size)*(.34+.63*w.x+.41*n.y);
  float fold=abs(wave+.29*(n.g-.5))-.74*taper;
  float filament=dLobe(31.*(fold+.032*w.r));
  float arc=dLobe(15.*(edge-.058+.04*w.z));
  float fine=smoothstep(.43,.76,.56*n.b+.27*a.b+.17*w.x);
  float centre=dLobe(wave*4.4)*dLobe((y-.196)*5.31);
  float cavity=dLobe(wave*3.7)*dLobe((y-.343)*4.81);
  float buoyant=cap*foot*(.66+.61*heat);
  vec3 c=blue*(.19*flame+.45*glass*buoyant);
  c+=sapphire*flame*(.13+.39*fine)*(.47+.63*heat);
  c+=ice*buoyant*(.65*glass+(.48+.82*fine)*filament+.42*arc);
  c*=1.-.84*cavity;
  float tip=abs(wave+(.21*up+.071)*(n.r-.5)+.09*(w.y-.5))+.16*up;
  float coreWidth=.192*(1.-.84*up)+.11*(n.y-.5);
  float hot=dFall(-.086,.062,tip-coreWidth)*dFall(.23,.59,y)*foot;
  float lick=dLobe((tip-coreWidth)*28.)*dFall(.24,.68,y)*foot;
  float depth=.41+.66*n.x+.29*w.b;
  c+=core*(.85*hot+.52*lick)*depth+pearl*hot*hot*(.61+.77*w.x);
  c+=core*(.64+.44*heat)*centre*foot*depth;
  c+=pearl*.43*centre*centre*foot;
  c+=blue*dSpot(vec2(wave*1.34,(h-.30)*2.4))*(.132+.103*heat);
  return c;
}

// Combustion starts at the altar, climbs the two lips and folds inwards.
// The first front is shared. Behind it the eddies move at different speeds.
vec3 banks(vec2 p,float t,float a,float keep,float high,float full){
  float y=p.y;
  float side=sign(p.x);
  float h=sat((y-.163)/.686);
  float k=a-.124-.424*h;
  float front=pulse3(k,.137,.52);
  float open=smoothstep(-.155,.14,k);
  float curl=sin(6.9*h-1.33*t+1.71*side);
  float edge=.406-.109*dLobe(7.*h)+.023*curl;
  edge-=.32*smoothstep(.75,1.075,h);
  float x=abs(p.x)-edge;
  float swell=.5+.5*sin(2.46*t-8.2*h+side*1.31);
  float plume=sin(h*13.-2.6*t+side);
  float surge=high*keep*dLobe((sin(1.36*t-2.35*h)-1.)*4.1);
  float fire=front*(.46+.31*full+.46*high)+keep*(.185+.23*high+.14*swell)+.37*surge;
  float fade=smoothstep(.137,.202,y)*dFall(.75,.9,y);
  float smoke=inkCloud(vec2(7.*p.x+side,4.31*y-.83*t)).x;
  vec2 stream=vec2(10.*x+.55*side+smoke,4.1*h-1.97*t);
  vec4 n=inkCloud(stream);
  vec4 b=inkCloud(stream*vec2(2.66,1.82)+1.56*n.zy-vec2(.15*t,1.12*t));
  vec4 m=dTap(stream*vec2(8.66,5.91)+1.98*b.zy);
  float bend=x+.137*(n.z-.5)+.071*(b.y-.5)+.014*(m.z-.5);
  float sheet=bend+.037*plume+.071*(n.y-.5);
  float thickness=.043+.035*swell+.037*front;
  float wisp=dLobe(bend/thickness);
  float inner=sheet+.049+.027*sin(8.42*h-1.09*t+.56*side);
  float flame=dLobe(33.*sheet)*(.23+.82*b.z);
  float veins=dLobe((sheet+.012*(m.x-.5))*139.);
  float lip=dLobe((inner+.013*(m.z-.5))*64.);
  float strand=dLobe((inner+.026*(m.z-.5))*176.);
  float textureLight=smoothstep(.32,.75,n.b*.36+b.r*.53+.11*m.x);
  vec3 c=blue*(.38*wisp+.21*dLobe(x*7.))*(.38+.89*smoke);
  c+=sapphire*(.51*flame+.48*wisp*textureLight);
  c+=ice*(.67*veins+.31*flame+.33*lip+.64*strand)*(.29+textureLight);
  c+=mix(pearl,uSpark,.23)*front*(.63*veins+.55*lip+.42*strand)*textureLight;
  c+=uSpark*(.15+.25*high)*dLobe((sheet-.038)*27.)*textureLight;
  c*=fire;
  // The outer skin only catches fire at the highest tier. A thread of
  // the original offering travels upward through the cooled return flow.
  float seam=sheet-.037-.035*(b.y-.4)+.018*(m.y-.5);
  float jet=dLobe(84.*seam)*(.16+.74*m.x)+.65*dLobe(191.*seam);
  c+=mix(gold,uSpark,.62)*(jet+.17*dLobe(seam*27.))*(.93*front*high+.63*surge)*textureLight;
  c+=mix(pearl,gold,.44)*motes(vec2(26.*bend,17.*h-4.45*t),2.43,.62,t)
    *(.43*front+.42*keep)*dLobe(7.*x);
  c+=mix(blue,uSpark,.32)*dLobe(8.*x)*(.16+.23*smoke)*(.22+open*.51);
  return c*fade*smoothstep(.045,.224,abs(p.x));
}

vec3 renderScene(vec2 uv){
  vec2 p=vec2(uv.x-.5,uv.y);
  float x=p.x,y=p.y;
  float px=fwidth(uv.x);
  float a=uOffering.x,fall=uOffering.y,t=uOffering.z;
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float keep=uOffering.w*full;
  float hit=pulse3(a,.124,.55);
  float returning=pulse3(a-.58,.22,.83);
  float breathe=keep*(.47+.25*sin(2.18*t)+.15*sin(3.84*t+1.7));
  // Match the two camera poses of the card inspection view. Pitch the
  // basin into the gap above the caption. Its width stays the same.
  float shortCam=step(.56,uAspect);
  float portrait=smoothstep(.455,.55,uAspect);
  float base=mix(.197+.010*portrait,.193,shortCam);
  float depth=uAspect*(1.-.27*portrait-.11*shortCam);
  float top=mix(.821,.892,shortCam);
  float arc=uAspect*(1.-.08*portrait-.24*shortCam);
  vec2 bowl=vec2(x,(y-base)/depth);
  vec2 head=vec2(x,(y-top)/arc);
  vec2 st=vec2(x,(y-.51)/uAspect);
  vec4 smoke=inkCloud(vec2(4.32*x,3.47*y-.41*t));
  float hush=dLobe((y-.52)*2.61);
  vec3 c=night+vec3(.022,.036,.084)*smoke.z;
  c+=blue*(.26+.43*hit)*smoke.y*smoke.y*(.5+.49*hush);
  c+=uSpark*(.032+.076*breathe)*smoke.z*(.36+.42*hush);
  c+=mix(pearl,gold,.55)*sunPollen(st*17.+vec2(.16*t,-.24*t),t)*(.32+.22*full);
  float well=dSpot(bowl*vec2(2.9,4.2));
  float light=dSpot(head*vec2(3.23,3.51));
  c+=mix(gold,uSpark,.38)*well*(.23+.21*fall)*dFall(-.02,.29,a);
  c+=sapphire*light*(.071+.084*full)*(.52+smoke.y);
  if(bowl.y<.45){
    vec3 prior=c;
    if(bowl.y<.18)c=altar(c,bowl,fall,t,a,keep,high,px);
    float flare=hit+.57*breathe;
    float column=dSpot(bowl*vec2(7.1,6.4));
    float spark=dSpot(bowl*vec2(16.,24.));
    float lamp=dLobe(4.2*x)*dLobe(69.*bowl.y);
    float wave=a-.49*abs(x);
    float roll=pulse3(wave,.113,.48);
    vec3 pyre=mix(uSpark,pearl,.53);
    c+=pyre*column*fall*dFall(.0,.23,a)*.45;
    c+=glint(bowl,.049)*pearl*hit*1.7;
    c+=pyre*lamp*(hit+.24*breathe);
    c+=ice*well*(.18*flare+.26*roll);
    c+=pearl*spark*(1.4*hit+.24*keep);
    float reach=smoothstep(-.06,.09,a);
    float grow=.24+.73*hit+.29*high+.36*breathe;
    vec2 q=vec2(x/(.086+.17*grow),bowl.y/(.17+.23*grow));
    c+=tongue(q,t,4.74,flare,ice)*reach*(.83*hit+.38*keep);
    if(full>.5){
      float offset=.21+.14*smoothstep(-.14,.28,a);
      vec2 side=vec2((abs(x)-offset)/.154,bowl.y/(.23+.24*grow));
      c+=tongue(side,t*.86,side.x*.16+sign(x)*2.6,flare,ice)*
        reach*(.32*roll+.19*keep+.24*high*flare)*smoothstep(.07,.23,abs(x));
    }
    c=mix(c,prior,smoothstep(.29,.45,bowl.y));
  }
  // Attach the rising current to the altar and crown on both cameras.
  float lane=.163+.686*(y-base)/(top-base);
  if(abs(x)>.045 && lane>.137 && lane<.9)
    c+=banks(vec2(x,lane),t,a,keep,high,full);
  if(head.y>-.23){
    vec3 prior=c;
    float ready=smoothstep(.26,.57,a);
    float bloom=.12+.27*returning+.31*high+.19*breathe;
    float energy=ready*(.80*returning+.52*keep+.21*high*keep);
    float alive=.22+.17*sin(2.16*t)+.11*sin(4.21*t);
    float focus=top+.008*alive;
    float crest=(y-focus)/arc;
    float height=.163+.16*bloom;
    vec2 q=vec2(x/(.101+.064*bloom),crest/height);
    vec3 flame=tongue(q,t*.87,2.61,bloom,mix(gold,uSpark,.48));
    float foot=dSpot(vec2(x*7.3,(crest-.074)*9.));
    float spirit=dSpot(vec2((x-.006*sin(4.*t))*22.,(crest-.063)*22.4));
    float haze=.35+.24*smoke.y;
    c+=uSpark*light*haze*(.032+energy*.21);
    c+=sapphire*foot*(.052+energy*.19);
    c+=flame*energy;
    c+=mix(gold,uSpark,.31)*spirit*energy*(.35+.17*alive);
    if(full>.5){
      float side=sign(x);
      float bend=abs(x)-.083-.055*sin(crest*13.-.88*t+side);
      vec2 q2=vec2(bend/(.089+.066*bloom),(crest+.018-.018*side)/(.148+.17*bloom));
      float wings=smoothstep(.005,.113,abs(x));
      c+=tongue(q2,t*.79,side*5.3,bloom,sapphire)*wings*energy*(.13+.48*high);
      c+=mix(ice,gold,.53)*motes(vec2(x*20.,crest*19.-3.31*t),1.78,.61,t)*light*energy*.82;
    }
    c+=pearl*glint(head-vec2(.0,.062),.043)*returning*high*.82;
    c=mix(prior,c,smoothstep(-.23,-.075,head.y));
  }
  return c;
}
`,s={LIGHT:[1.26,.62,.155],DARK:[.78,.18,1.03],EARTH:[1.24,.34,.067],WIND:[.065,1.06,.57],FIRE:[1.38,.094,.022],WATER:[.025,.87,1.32]},r=o=>{const e=Math.min(1,Math.max(0,o));return e*e*(3-2*e)},k=o=>o===2?.78:1.04;function L(o,e,t){const a=(e-k(t))*(t===2?1.25:1),l=r((a+.66)/.66),f=.74*e+.38*r((a+.16)/.87)+.12*r((a+.59)/.51);return o.set(a,l,f,r((a+.03)/.65))}class R{constructor(){i(this,"u",{...p(),uOffering:{value:new h}});i(this,"root",d(w,this.u,"Ritual / votive fire"));i(this,"tier",1);this.setPrint("")}setPrint(e){const t=/\[votive:([1-9]|1[0-2]),(LIGHT|DARK|EARTH|WIND|FIRE|WATER)\]$/.exec(e);this.u.uA.value=t?Number(t[1]):1,this.u.uSpark.value.fromArray(t?s[t[2]]:s.LIGHT)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:t,visHalfH:a}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const l=this.u;l.uAge.value=l.uReveal.value=e,l.uAspect.value=t/Math.max(1e-4,a),L(l.uOffering.value,e,this.tier),this.root.visible=!0}clear(){this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uOffering.value.set(0,0,0,0)}dispose(){this.clear(),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{R as RitualCurrent,L as offeringState,k as offeringTime};
