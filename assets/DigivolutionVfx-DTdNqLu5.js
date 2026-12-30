var he=Object.defineProperty;var ue=(l,e,t)=>e in l?he(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var i=(l,e,t)=>ue(l,typeof e!="symbol"?e+"":e,t);import{B as pe,F as de,an as ve,d as B,D as _,M as T,ay as j,j as H,aM as V,c as k,aP as K,E as me,C as F,P as ge,aw as G,ax as be,A as I,I as ye}from"./three-Dt-ddIHR.js";import{f as $}from"./flightBatch-JOGGauhP.js";import{D as E,r as xe}from"./Museum-B-yyrQOm.js";import{dH as we}from"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C-sLOwin.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CXKgAZdm.js";import"./ProofRedraw-DtKgzPQi.js";function ke(l,e,t){const o=Math.min(1,Math.max(0,(e-.095)/1.31)),a=t===4?.852:t===3?.535:.418,r=1.64*e-1.03,c=.79*e-.44,s=.15*e-.047*(Math.sin(r)+Math.sin(1.03))-.026*(Math.sin(c)+Math.sin(.44))+a*o*o*(3-2*o),f=.15-.07708*Math.cos(r)-.02054*Math.cos(c)+a*6*o*(1-o)/1.31,x=Math.exp(-(((s-(t===4?.82:t===3?.55:.44))/.216)**2)),g=.098*e+.43*s;l.set(s,f,g,x)}const qe=`
 uniform vec4 uInflow;
 float waterArea(float h){return h*(1.-.28*h)/.72;}
 float waterDepth(float s){return 1.44*s/(1.+sqrt(max(.001,1.-.8064*s)));}
 float waterWidth(float h){return 1.-.56*h;}
 float waterAxis(float h){return .27*h-.44*h*h+.055*sin(h*7.4-.53);}
`;var q=(l=>(l[l.Original=0]="Original",l[l.Undertow=1]="Undertow",l[l.Alliance=2]="Alliance",l[l.Armament=3]="Armament",l[l.Oracle=4]="Oracle",l))(q||{});function Ae(l){switch(/\[digi:([a-z]+)\]/.exec(l)?.[1]){case"undertow":return 1;case"alliance":return 2;case"armament":return 3;case"oracle":return 4;default:return 0}}function Me(l,e,t,o,a,r){const c=Math.min(1,a/1.25),n=a*.26+(.64-(1-c)**2*.64);l.count=r.level===4?t.length:r.level===3?36:16;for(let s=0;s<l.count;s++){const f=t[s],x=s%3-1,g=s%2?1:-1,h=(n*(.62+f*.51)+s*.315+f*.33)%1,v=Math.min(1,Math.min(h,1-h)*7),y=s>=42,m=(f-.5)*.2;let d,p;if(y)d=g*(.77+.035*Math.sin(h*6.28+s)),p=(h-.5)*(o===2?1.46:-1.46);else if(o===1){const S=f*1.65+x*2.09-h*3.92,C=(1.6+m)*(1-h)+.08;d=.09+Math.cos(S)*C,p=-.65+d*.045+Math.sin(S)*C*.166+.65*(1-h)**4}else if(o===2){p=-.68+h*1.455;const S=Math.max(0,p-.425);d=g*(.89+m-7.8*S*S)-S*.21}else o===3?(d=s%4<2?.25-h*1.32:-.1+h*1.24,p=(s%4<2?.45-.405*d:-.53-.15*d)+m):(d=.1+.6*x*(1-h*.62)+m,p=1.08-h*.58+.05*x,s%3===1&&(d=g*(.85+m+.09*Math.sin(5*h)),p=.8-h*1.41));const M=(s%7===0?.068:.022+f*.028)*v;e.position.set(d*r.visHalfW,p*r.visHalfH,y?.61:-.86-f*.16),e.rotation.set(n*.91+s,f*4+n*g,g*h*1.42),e.scale.set(M,M*(.69+f*.7),M*.56),e.updateMatrix(),l.setMatrixAt(s,e.matrix)}l.instanceMatrix.needsUpdate=!0}const O=qe+`
 float impulse(float x){return exp2(-x*x);}
 float beatAt(float t,float rate,float delay){
   float k=max(0.,cos(t*rate+.17*sin(t*.67)-delay));
   return smoothstep(1.83,2.82,t)*k*k*k*k;
 }
 vec2 drain(float t){
   return vec2(-.062+.078*sin(.83*t),-.669+.019*sin(.94*t+.6));
 }
 float pull(float t){
   return impulse((t-.69)*4.78)+.42*beatAt(t,1.65,1.27);
 }
 float crest(float t){
   return impulse((t-1.086)*3.9)+.36*beatAt(t,1.65,2.17);
 }
 float basin(float t){
   return .895-.262*pull(t)+.163*crest(t)+.044*sin(.82*t);
 }
 vec2 junction(float t){
   return vec2(.11*sin(t*.81+.4),.729+.021*sin(t*1.024));
 }
 float chord(float t){
   return impulse((t-.799)*5.65)+.61*beatAt(t,1.69,.21);
 }
 vec2 steel(float t){
   return vec2(-.798+.036*sin(t*.82),.892+.022*sin(t*.732));
 }
 float strike(float t){
   return impulse((t-.78)*5.13)+.35*beatAt(t,1.382,.43);
 }
 float bladeLength(float t){
   return .48+.52*smoothstep(.22,.833,t)+.083*strike(t)+.012*sin(t*.96);
 }
`,N=O+`
 uniform float uCharged,uAbyss;
 float transport(){
   if(uAbyss>.5)return .71*uInflow.x;
   float rate=kind<1.5?.163:kind<2.5?.137:.117;
   return t*rate+.16*(1.-exp(-2.08*t))+.242*smoothstep(.35,1.36,t);
 }
 void along(float u,float lane,out vec3 p,out vec3 hue,out float width,out float glow){
   float hand=mod(lane,2.),side=hand*2.-1.;
   float rank=floor(lane*.5);
   float phase=transport();
   float swing=sin(t*(.823+.048*lane)+2.41*lane);
   float ripple=.5+.5*sin(u*9.71-phase*10.+2.14*lane);
   if(kind<1.5){
     vec2 pit=drain(t);
     float rush=pull(t),surge=crest(t);
     if(uAbyss>.5){
       rush=min(1.,uInflow.y);
       surge=uInflow.w;
     }
     float angle=(uAbyss>.5?uInflow.z:1.96*phase)+.22;
     float intake=.5+.5*sin(7.23*u-5.03*phase+lane*.83);
     vec3 abyss=vec3(.193,.056,1.),ice=vec3(.017,.767,1.);
     float roll=1.;
     if(rank<.5){
       // Two unequal arms, submerged on the far side of the whirlpool.
       float r=(1.-u)*.918+.224;
       float a=angle+3.04*hand+u*(4.12+u*1.77)+.16*hand+.093*swing;
       if(uAbyss>.5){
         // A constant rim. Light and foam travel inwards along the arms.
         r*=.895;
         intake=bell((u-(1.37*uInflow.x-.4))*3.72)+.53*ripple;
       }else r*=basin(t)*(.984+.043*sin(a*3.14-1.92*phase));
       vec2 e=vec2(cos(a),sin(a));
       p=vec3(pit+vec2(e.x,.206*e.y+.047*e.x)*r,e.y*.79);
       float skim=.5-.5*e.y;
       width=(.028+.035*full+.019*royal)*(.65+.29*r+(uAbyss>.5?.24:.61)*surge);
       glow=(.55+.47*skim+.55*intake+.69*rush+1.31*surge)*(.38+.62*smoothstep(.18,.48,r));
       roll=.18+.68*skim+.24*ripple;
     }else if(rank<1.5){
       // A broad downward stream tucks behind the near lip.
       float bend=smoothstep(.658,1.072,u);
       float x=.904+.085*swing+.093*sin(u*7.43+.94*t+lane*1.3);
       float y=1.268-2.25*u+.301*u*u;
       x*=1.-.731*bend;
       x+=.156*(1.-smoothstep(.0,.25,u));
       y-=.156*bend*(1.-bend)+.034*side;
       y+=.228*bend;
       p=vec3(side*x+.029*sin(14.*u-1.1*t),y,.44*cos(u*5.9+t+lane));
       float travel=bell((u-1.18*(t-.185))*4.4)+beatAt(t,1.65,u*1.58);
       width=.109*(.53+.32*intake+.56*travel)*(.81+.17*side);
       glow=.21+.28*ripple+.93*travel+.32*surge;
       roll=.28+.51*intake;
     }else{
       // Fold the upper edge towards the outer tributaries.
       float fall=smoothstep(.46,1.13,u);
       float x=1.-1.57*(1.-u)*(1.-u)+.046*swing;
       float y=.871-.201*x*x+.058*sin(5.38*u-.89*t+lane);
       y-=1.038*fall+.064*rush+.018*u;
       p=vec3(side*x,y,.57*sin(5.*u+lane+.63*t));
       width=.059+.034*intake+.027*surge;
       glow=.173+.38*ripple+.92*bell((u-1.48*(t-.05))*3.42)+.48*beatAt(t,1.65,1.27*u);
       roll=.42+.46*ripple;
     }
     hue=mix(abyss,ice,clamp(roll,.0,1.));
   }else if(kind<2.5){
     vec2 knot=junction(t);
     float hit=chord(t);
     float beat=beatAt(t,1.69,1.31*u);
     vec3 green=vec3(.023,.962,.543),gold=vec3(1.,.472,.045);
     hue=mix(green,gold,hand);
     if(rank<.5){
       // The donors meet at u=.5 even while the focal point moves.
       float s=(u-.5)*2.;
       float x=-side*s*1.43;
       float winding=3.92*x+.66*sin(t*1.14)+.18*swing;
       float diverge=smoothstep(.01,.643,abs(s));
       float contact=bell(s*5.72);
       float amp=.11+.031*side+.032*ripple;
       float y=side*(amp*sin(winding)+.036*x)*diverge-.031*x*x+.036*x*swing;
       y+=side*.041*x*(1.-hit);
       p=vec3(knot+vec2(x,y),side*cos(winding)*.81);
       float transit=bell((u-.629*t)*5.7)+beat;
       glow=(.52+.49*ripple+.47*transit+.26*hit*contact)*(1.-(.15+.44*full)*contact);
       width=(.058+.019*full+.016*royal)*(.69+.39*transit+.22*diverge);
       hue=mix(hue,vec3(1.,.944,.693),contact*(.38+.56*hit));
     }else if(rank<1.5){
       float a=smoothstep(.52,1.02,t);
       float open=.12+.082*royal+.026*swing+.044*beat;
       float fan=sin(u*3.14159);
       float x=side*u*(1.13+.104*swing);
       float y=fan*open*(1.16-.49*u)-.31*u*u;
       p=vec3(knot+vec2(x,y)*(.49+.51*a),.54*sin(5.9*u+t*.72));
       glow=a*(.22+.32*ripple+1.03*bell((u-(t-.764)*2.21)*3.63)+.57*beat);
       width=(.029+.054*fan)*(.74+.52*hit);
       hue=mix(vec3(.971,1.,.736),mix(gold,green,hand),smoothstep(.1,.86,u));
     }else{
       float wrap=smoothstep(.535,1.008,u);
       float reach=sin(3.14159*wrap);
       float x=(.896+.094*sin(6.2*u+lane+.731*t))*(1.-wrap);
       float y=.774-1.48*(1.-pow(max(.001,1.-u),1.652));
       y+=.084*reach*side+.041*x*x+.019*swing;
       p=vec3(side*x-.55*knot.x*wrap,y,.52*side*cos(u*5.3+t*.93));
       float echo=bell((u-1.24*(t-.77))*4.68)+.61*beatAt(t,1.69,1.72+u*3.13);
       hue=mix(hue,vec3(.95,1.,.696),wrap*.77);
       width=(.045+.019*ripple+.032*echo)*(.72+.69*wrap);
       glow=smoothstep(.61,.936,t-.56*u)*(.29+.39*ripple+.82*echo);
     }
   }else{
     // A sharpened edge, two cooling tracks and a short lateral release.
     vec2 blade=steel(t)*vec2(asp,1.);
     vec2 tangent=normalize(blade+vec2(.00001));
     vec2 lateral=vec2(tangent.y,-tangent.x);
     float hit=strike(t);
     float wave=bell((u-(t-.236)*1.79)*5.69)+beatAt(t,1.382,3.73*u);
     float span=.216+.87*u;
     float gap=.041+.023*full+.014*royal;
     vec2 point=blade*span*bladeLength(t);
     float offset=side*gap;
     if(rank>.5){
       offset=-side*(gap*1.48+.074*sin(2.66*u)+.027*swing+.071*hit);
     }
     if(rank>1.5){
       float s=u-.45;
       point=blade*(.776+.34*s)*bladeLength(t);
       offset=s*(1.08+.13*swing)+.29*s*s;
     }
     p=vec3((point+lateral*offset)/vec2(asp,1.)*(-side),.19*rank);
     hue=mix(vec3(.126,.681,1.),vec3(1.,.192,.029),hand);
     float spark=bell((u-.45)*5.)*hit;
     glow=(.52+.38*ripple+1.09*wave+.63*hit)*smoothstep(.064,.56,t);
     if(rank>1.5)glow=.049+.18*wave+1.15*spark;
     width=rank>1.5?.038:rank>.5?.066:.051;
     width*=.68+.29*ripple+.47*wave;
   }
   p.x*=asp;
 }
`,Se=`
 uniform float uAbyss;
 uniform vec4 uInflow;
 vec4 scintillation(){
   float u=strip.x,v=strip.y,depth=strip.z,lane=strip.w;
   float rate=kind<1.5?.163:kind<2.5?.137:.117;
   float phase=t*rate+.16*(1.-exp(-2.08*t))+.242*smoothstep(.35,1.36,t);
   if(uAbyss>.5)phase=.71*uInflow.x;
   float s=u-phase*(.88+.028*lane);
   float roll=.5+.5*sin(13.56*u-6.4*phase+lane*2.1);
   float shear=sin(8.73*s+.48*sin(17.83*s+lane)+lane*2.74);
   float h=v+.146*shear;
   float aa=clamp(.51*fwidth(h),.018,.372);
   float crest=h-.32*(roll-.5);
   float bright=bell(crest/(.059+aa))*.073/(.078+aa);
   float bevel=bell((h+.37-.064*shear)/(.075+aa));
   float curtain=bell(h*2.41)*(.36+.57*roll);
   float train=s*(14.61+.77*lane)+lane*3.7;
   float cell=noise1(floor(train)+lane);
   float dotCode=1.-smoothstep(.091+.09*cell,.249+.06*cell,abs(fract(train)-.5));
   float packets=bell((h-.431)/(.073+aa))*dotCode*cell*cell;
   float n=h*3.67+.42*sin(9.6*s)+.12*sin(h*9.+3.74*s);
   float textureLine=bell((fract(n)-.5)*5.28)*(1.-smoothstep(.04,.146,aa));
   float shimmer=bell((fract(3.89*s+lane*.136)-.5)*5.17);
   vec3 hue=shade.rgb;
   vec3 edge=mix(hue,vec3(.91,.998,1.),.47+.28*shimmer);
   vec3 c=hue*(.094*bell(v*1.66)+.43*curtain+.103*textureLine);
   c+=edge*(bright*(.32+.71*shimmer+.48*roll)+.146*bevel+.76*packets);
   float fade=(1.-smoothstep(.59,1.,abs(v)))*(.49+.61*depth);
   float energy=shade.a*uStrength;
   if(kind<1.5&&lane<2.)energy*=.79;
   if(kind>1.5&&kind<2.5){
     float beam=lane<2.?bell((u-.5)*6.31):bell(u*4.);
     energy*=.93-.26*beam;
     c*=1.-.21*beam;
   }
   float light=energy/(1.+.18*energy*energy);
   return vec4(rolloff(c*(1.13+.19*energy)),uOpen*fade*min(.97,1.11*light));
 }
`,D=`
 vec2 focusAt(float time){
   return vec2(.026*sin(.69*time),.748+.014*sin(time*.96));
 }
 float focusWave(float time,float dist){
   float phase=1.43*time-.16*sin(.87*time)-dist*3.78;
   float peak=max(0.,cos(phase));
   return smoothstep(2.18,3.05,time)*peak*peak*peak*peak;
 }
`,ze=D+`
 vec3 sanctuaryLight(vec2 uv,float t,float full,float royal){
   vec2 origin=focusAt(t);
   vec2 q=vec2((uv.x-origin.x)*uAspect,origin.y-uv.y);
   float d=length(q);
   vec2 ray=q/max(.008,d);
   float hit=lobe((t-.813)*6.);
   float charge=smoothstep(.02,.67,t);
   float fire=smoothstep(.61,.907,t);
   float roll=focusWave(t,d);
   float front=lobe((d-(t-.724)*2.45)*5.35);
   float side=ray.x;
   float n=air(q*vec2(4.,3.)+vec2(t*.081,-.15*t));
   float m=air(q*vec2(12.,6.)+vec2(1.34*n-.112*t,-.19*t));
   float mist=.47+.49*n+.33*m;
   vec3 pearl=vec3(1.,.914,.72), blue=vec3(.148,.39,1.);
   vec3 sky=mix(vec3(.219,.113,.75),blue,.5+.5*side);
   vec3 gold=vec3(1.,.569,.126);
   // Distant upper air. As the two inputs meet, the aperture dilates from
   // inside the prism. A separated spectral border stays below the white.
   float aura=streak(d*(10.-3.*fire));
   float haloRadius=.066+.08*charge+.039*fire+.019*roll;
   float halo=d-haloRadius;
   float ring=lobe(halo*20.)*(.085+.74*lobe((ray.y+.56)*2.2));
   float iridescence=lobe(15.*(halo+.034*side))*(.12+.88*lobe(3.*(ray.y+.83)));
   float crown=.5+.5*cos(4.12*side+.97*t);
   float spectrum=streak(halo*145.)*(.36+.52*n)*smoothstep(-.36,.33,-ray.y);
   vec3 c=sky*(.093+.36*full)*mist*lobe(d*2.7);
   c+=mix(gold,pearl,.36+.49*fire)*aura*(.58+charge+hit*3.42+1.03*roll);
   c+=royal*charge*iridescence*(.16+.53*crown)*mix(vec3(.395,.372,1.),pearl,.83*crown);
   c+=full*charge*(mix(sky,pearl,.52)*ring*.31+pearl*spectrum*(.25+.38*fire)*(.29+.82*crown));
   c+=pearl*streak(q.y*138.)*lobe(q.x*3.3)*(.09*charge+hit*1.17+.29*roll);
   // A fan of scattered light. Direction is measured on the unit circle,
   // so near-horizontal rays do not bunch and no angular seam is visible.
   float wing=ray.y+.096*side;
   float open=.27+.73*smoothstep(.68,1.23,t);
   float sweep=.52-.73*open+.077*sin(.817*t+side*1.94);
   float v=(wing-sweep)*(.85+.16*side);
   float folds=air(vec2(v*10.8+side*1.6-.36*t,side*3.6+.123*t));
   float fine=air(vec2(v*35.+.19*t,side*6.4+folds));
   float silk=folds*folds*(.26+1.04*fine)+.19*fine;
   float veil=lobe((v-.23)*2.13)+.52*lobe((v-.84)*4.2);
   float lace=lobe((v-.33)*7.4)*(.23+.77*folds);
   float curtain=veil*(.061+.79*silk)+lace;
   float fresnel=.5+.49*sin(v*8.+.91*t+2.4*side);
   vec3 cloth=mix(blue,vec3(.799,.54,1.),fresnel);
   cloth=mix(cloth,pearl,.19+.73*folds);
   float back=exp2(-2.38*d)*mist*(.89+.11*full+.68*royal);
   c+=cloth*back*curtain*fire*(.63+.58*roll+1.28*front);
   // The grazing orders flare where the folded light meets the outer
   // shoulders. Coarser than the data grains, softer than the direct rays.
   if(royal>.5){
     float axis=ray.y-.67-.114*sin(.774*t+side*2.5);
     float wingLight=lobe(4.1*axis)*(.22+.78*silk);
     float horizon=lobe((abs(uv.x)-.92)*3.75);
     float airGlow=horizon*lobe((q.y-.68)*1.84);
     float slide=lobe(2.95*(q.y-.51-.46*sin(.84*t+side*2.54)));
     float push=smoothstep(.62,.914,t-.34*d);
     c+=push*(mix(blue,pearl,.42+.44*folds)*wingLight*(.28+.45*roll+.83*front)
              +sky*mist*airGlow*(.115+.42*slide+.82*front));
   }
   // Steeper orders come out below the card. The illumination front keeps
   // travelling on the same clock through the occluded part of the beam.
   if(full>.5){
     float x=abs(ray.x)/uAspect;
     float s=x-.688-.045*sin(.8*t+2.41*side);
     float flanks=lobe(3.9*s);
     float blade=streak((s+.056)*24.)+.42*streak((s-.184)*51.);
     float grain=air(vec2(s*18.+.38*t,side*2.13+.092*t));
     float axial=lobe(x*1.26)*(.085+.28*grain);
     float beam=flanks*(.11+grain*grain*.57)+blade*.4+axial;
     float ramp=smoothstep(.05,.43,q.y)*smoothstep(.59,.83,t-.31*d);
     c+=mix(sky,pearl,.43*grain+.36*blade)*beam*mist*ramp
        *(.34+.52*royal+.75*roll+1.13*front);
     // Pool of refracted light. A short, bright landing launches a pair of
     // widening caustics. Only the highest tier repeats the returning wave.
     if(uv.y<-.39){
       float floorY=uv.y+.657-.037*uv.x*uv.x;
       float arrival=lobe((t-1.352)*4.55);
       float land=smoothstep(1.08,1.42,t);
       float y=floorY+.013*(m-.5)+.008*sin(4.*uv.x+1.48*t);
       float k=4.1*uv.x+1.14*t;
       float ripple=.5+.5*sin(k+1.6*sin(.96*t-6.2*uv.x));
       float caustic=streak(y*(55.+37.*ripple))*lobe(1.6*uv.x);
       float reflection=lobe(y*8.1)*(.27+.46*m)*lobe(1.29*uv.x);
       float fringe=lobe((y+.078+.032*ripple)*24.);
       float lower=focusWave(t,1.45+.25*abs(uv.x));
       float lift=smoothstep(.39,.5,-uv.y)*land*(.38+arrival*1.34+.76*lower);
       float glint=.28+.72*lobe((uv.x-.39*sin(t*.93))*2.8);
       c+=sky*reflection*lift;
       c+=royal*lift*(mix(blue,pearl,.61+.36*ripple)*caustic*(.26+1.47*ripple)*glint
            +blue*fringe*(.036+.18*grain)+pearl*reflection*(.28+.64*grain));
     }
   }
   return c;
 }
`,Fe=D+`
 void illuminate(float u,float v,float lane){
   float hand=mod(lane,2.),side=hand*2.-1.,order=floor(.5*lane);
   float drift=sin(t*(.79+.17*hand)+lane*2.36);
   float turn=smoothstep(.61,1.24+.16*hand,t);
   float run=1.26*u;
   float height=mix(-.51,-.205,turn)+.077*drift+.027*side;
   float spread=.15+.046*full+.074*royal;
   vec3 hue=mix(vec3(.69,.75,1.),vec3(1.,.837,.5),.76+.23*drift);
   if(order>.5){
     height=-.083+.342*turn+.085*drift-.037*side;
     hue=vec3(.643,.771,1.);
     spread=.18+.084*royal;
   }
   if(order>1.5){
     height=-1.94;
     run=u*(.79+.39*turn+.075*drift+.105*hand);
     spread=.29;
     hue=mix(vec3(.46,.658,1.),vec3(1.,.78,.432),.51+.37*drift);
   }
   vec2 delta=vec2(side*run*asp,height*u);
   float d=length(delta);
   float bank=sin(lane*1.68+t*.861+u*2.);
   vec2 tangent=normalize(vec2(side*asp,height)+vec2(1e-5));
   vec2 p=focusAt(t)*vec2(asp,1.)+delta;
   float width=.005+spread*u*(1.+.13*bank);
   p+=v*vec2(-tangent.y,tangent.x)*width;
   float pulse=bell((d-2.45*(t-.724))*5.35);
   float flame=smoothstep(.595,.875,t-.347*d);
   float wash=.5+.5*sin(2.681*lane+1.32*t-6.12*u);
   float attenuate=1.-smoothstep(.72,1.,u);
   float refocus=focusWave(t,d);
   float arc=.5+.5*sin(2.4*lane+1.48*t-3.18*u);
   float level=.31+.45*wash+.41*refocus+.79*pulse;
   level*=mix(1.,.26+.97*arc+.33*refocus,full*turn);
   if(order>1.5)level+=.28*pulse+.18*arc;
   strip=vec4(u,v,d,lane);
   shade=vec4(hue,attenuate*flame*level*(.94-.19*full+.14*royal));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p/vec2(2.16*asp,2.16),0.,1.);
 }
`,Pe=`
 vec4 diffract(){
   float u=strip.x,v=strip.y,d=strip.z,lane=strip.w;
   float wave=.5+.5*sin(2.5*lane-1.055*t+3.74*u);
   // Resolve the line into a soft beam at sub-pixel widths. The broken
   // unit intervals are packets in the ray, not a grid in screen space.
   float aa=clamp(.52*fwidth(v),.008,.67);
   float focus=v-.146*(wave-.47);
   float line=bell(focus/(.033+aa))*.041/(.041+aa);
   float body=bell(v*3.9)+.43*bell(v*1.94);
   float glint=bell((v+.165)/(.088+aa));
   float split=bell((v-.266)/(.067+aa));
   float x=u*(18.+lane*.67)-t*(1.77+.32*lane);
   float value=noise1(floor(x)+lane*37.);
   float gap=1.-smoothstep(.08,.26,abs(fract(x)-.5));
   float packet=bell((v+.325)/(.044+aa))*gap*value*value;
   float taper=(1.-smoothstep(.69,.98,abs(v)))*smoothstep(.018,.097,d);
   vec3 col=shade.rgb*(.171*body+.49*line+.78*packet);
   col+=vec3(.375,.645,1.)*.18*split+vec3(1.,.77,.567)*.21*glint;
   float alpha=uOpen*shade.a*taper*(.93+.27*wave)/(1.+.34*full*shade.a);
   return vec4(rolloff(col*uStrength),min(1.,alpha));
 }
`,Y=`
  float bell(float x){return exp2(-x*x);}
  float burst(float when,float width){return bell((t-when)/width);}
  float noise1(float i){return fract(sin(i*12.435+31.22)*236.617);}
  vec3 rolloff(vec3 c){return c/(1.+.81*max(c.x,max(c.y,c.z)));}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
  float drive(){
    // Integral of the release impulse. Incoming data cannot rewind at decay.
    return .134*t+.42*(1.-exp(-2.64*t))+.16*smoothstep(.27,1.21,t);
  }
`,Ce=`
  precision highp float;
  uniform float t,asp,full,royal,uStrength,uOpen,kind;
`+Y,X=`
  // gliss is the wave of excitation, independent from the carrier speed.
  void stream(float u,float lane,out vec3 p,out vec3 hue,out float width,out float gliss){
    float hand=mod(lane,2.);
    float side=hand*2.-1.;
    float band=floor(lane*.5);
    float d=drive();
    float a=lane*2.316;
    float pulse=.5+.5*sin(t*(1.43+.092*lane)-8.*u+a);
    gliss=.11+.40*pulse+.89*bell((u+.053*band-t*.93)*4.3);
    float limb=bell((u-.55)*2.4);
    if(kind<1.5){
      // Outside waterline -> breaking crest -> tapered eye of the drain.
      // The incoming stream and its coiling wake are tangent at the lip.
      float v=max(0.,(u-.31)/.69);
      float inrush=burst(.65,.25);
      float ring=burst(1.12,.24)*royal;
      float deep=.5+.5*sin(t*.92+.45);
      float r=(1.-v)*(.99+.13*ring+.06*deep-.06*inrush);
      float phi=v*(5.26+2.94*v+.65*band+1.04*inrush+.56*sin(.94*t+band*2.24))+.074*sin(6.*v+t*.84+a);
      float y=-.645+.048*sin(.98*t)-.038*inrush;
      float height=.125+.044*band+.113*ring;
      p=vec3(side*cos(phi)*r+.034,y+side*sin(phi)*r*height+.07*v,-side*sin(phi)*r);
      float upstream=max(0.,1.-u/.31);
      p.x+=side*(-.48*upstream+.28*sin(upstream*5.6+t*.72+a)*upstream+.038*band);
      p.y+=upstream*(.53+.69*full+.11*side+.37*royal)+.037*p.x;
      p.y+=.043*sin(a+u*12.-3.*d)*r+.038*band*side*(1.-v);
      p.z+=upstream*(.42+.39*band);
      if(band>1.5){
        float wave=bell((v-.17-.54*sin(.83*t))*2.);
        p.y+=.055*wave*sin(1.41*phi-.94*t)*r;
        p.x+=.082*side*wave*r;
      }
      width=(.071+.018*royal)*(.16+.85*r)*(1.+.23*pulse+.41*ring);
      hue=mix(vec3(.41,.12,1.),vec3(.032,.82,1.),.56+.44*sin(a*.3-4.9*u+2.8*d));
      gliss+=.68*inrush*limb+1.47*ring*bell((u-.54)*7.);
    }else if(kind<2.5){
      // Two donors exchange depth. The rolling contact presses the first
      // current down; the other crests over it and takes the recoil.
      float strike=burst(.79,.17);
      float turn=.54+.10*sin(t*.94)-.08*strike;
      float twist=u*8.52-3.27*d+band*.624+.14*sin(11.*u-.93*t);
      float x=(u-turn)*3.26;
      float y=.73-.099*x*x+.054*x+.03*sin(.67*t);
      float gap=.095+.028*full+.014*royal-.062*strike;
      p=vec3(x,y+side*gap*sin(twist),side*cos(twist));
      p.y+=.045*band*cos(u*5.36+a+.9*t)+.065*royal*burst(1.08,.26)*x;
      if(band>1.5){
        float leg=smoothstep(.415,.992,u);
        float kick=burst(1.39,.25);
        p.x=side*(.947-1.68*leg+.073*sin(u*7.-t));
        p.y=.682-1.27*smoothstep(.0,.586,u)-.078*leg
           +(.089+.061*kick)*leg*side*sin(u*12.+t*.81);
        p.z=sin(5.1*u+a+t);
        gliss=.18+.37*pulse+1.37*bell((u-.98*(t-.76))*3.1);
      }
      hue=mix(vec3(.008,1.,.61),vec3(1.,.54,.045),hand);
      float energy=bell((x-side*(t-.79)*2.48)*2.9);
      if(band<1.5)gliss=.13+.34*pulse+1.04*energy+strike*.83*bell(x*2.9);
      width=(.057+.018*full+.01*royal)*(.49+.62*limb)*(.95+.26*energy);
    }else if(kind<3.5){
      // Drive diagonally up through the evolution stack from the heel.
      float x=1.31-2.7*u;
      float v=x+.07;
      float bend=sin(6.34*u+2.82*d+band*1.42);
      p=vec3(x,-1.07*v+.053+.059*bend*side+.049*band,side*bend);
      float fire=burst(.63,.216);
      if(band>1.5){
        // Hot release spreads the outer tracers. The cooled edge closes
        // toward its rail over a slower interval, retaining a small bow.
        p.x+=side*(.32+.46*burst(.97,.32)+.23*pulse)*sin(3.14159*u);
        p.y+=.23*side*bend;
      }
      float lead=bell((u-1.39*(t-.10))*6.);
      gliss=.12+.55*pulse+1.28*lead+fire*.36;
      width=(.047+.024*full+.008*royal)*(.89+.31*bend);
      hue=mix(vec3(1.,.079,.038),vec3(.25,.7,1.),smoothstep(.47,.81,u+.14*hand));
    }else{
      // Three candidates contract. Refracted tails continue down the
      // outer margins with a longer wavelength than the light in the core.
      float fan=mix(.61,.98,full);
      float beam=u*1.81;
      p=vec3(.07+side*(.04+fan*(1.-exp(-4.9*u))),.75-beam,side*cos(beam*4.1));
      p.x+=.11*sin(u*7.9+t*.82+band*.87)+.07*band*side;
      p.y+=.083*band+.12*hand*limb;
      if(band>1.5){
        float echo=smoothstep(.46,1.,u);
        p.x-=side*echo*(.82+.13*pulse);
        p.y+=.15*echo*sin(u*9.+a+t*.93);
      }
      width=(.051+.04*full+.008*royal)*(.43+limb);
      hue=mix(vec3(1.,.38,.023),vec3(1.,.91,.49),pulse);
      gliss=.06+.24*pulse+1.36*bell((u-1.06*(t-.69))*4.7);
    }
    if(band>.5)width*=band>1.5?.38:.57;
    p.xy*=vec2(asp,1.);
  }
`,Q=Ce+`
 uniform float uRadiance;
 varying vec4 strip;
 varying vec4 shade;
`,Re=Q+X+Fe+N+`
 void main(){
   float lane=position.z;
   float u=position.x;
   float v=position.y;
   if(uRadiance>.5){illuminate(u,v,lane);return;}
   vec3 p,h,b,w;
   float size,f,intensity,g;
   if(uCharged>.5){
     along(u,lane,p,h,size,intensity);
     along(u+.0015,lane,b,w,f,g);
   }else{
     stream(u,lane,p,h,size,intensity);
     stream(u+.0015,lane,b,w,f,g);
   }
   vec2 tangent=normalize(b.xy-p.xy+vec2(.000001));
   vec2 crossSection=vec2(-tangent.y,tangent.x);
   float turn=sin(7.24*u+lane*2.38-3.26*drive());
   float span=size*(.62+.36*turn*turn);
   if(uCharged>.5){
     // The inner rail must not fold over at an ellipse's narrow ends.
     // Offset along its radial coordinate rather than its screen normal.
     if(kind<1.5&&lane<2.){
       vec2 centre=drain(t)*vec2(asp,1.);
       vec2 radius=p.xy-centre;
       float r=length(vec2(radius.x/asp,(radius.y-.047*radius.x/asp)*4.69));
       p.xy+=radius*(v*min(.41,span*3.68/max(.12,r)));
     }else{
       float speed=length(b.xy-p.xy)/.0015;
       p.xy+=v*span*crossSection*smoothstep(.04,.51,speed);
     }
   }else p.xy+=v*span*crossSection;
   p.z+=v*turn*.32;
   float depth=clamp(.54-.44*p.z,.0,1.);
   float edges=smoothstep(.0,.125,u)*(1.-smoothstep(.87,1.,u));
   if(uCharged>.5){
     edges=smoothstep(.0,.085,u)*(1.-smoothstep(.84,1.,u));
     strip=vec4(u,v,depth,lane);
     shade=vec4(h,edges*intensity);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xy/vec2(2.16*asp,2.16),-.044*(p.z+.93),1.);
     return;
   }
   if(kind>3.5)edges*=.45+.55*full;
   float layer=lane<2.?1.:lane<4.?.89:.79;
   if(lane>=4.)layer*=smoothstep(.46,.96,t)*(1.-smoothstep(.71,.98,u));
   if(kind>2.5&&kind<3.5){
     float cap=smoothstep(.045,.18,u)*(1.-smoothstep(.802,.984,u));
     edges*=cap;
   }
   strip=vec4(u,v,depth,lane);
   shade=vec4(h,edges*layer*intensity);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xy/vec2(2.16*asp,2.16),-.075*(p.z+1.4),1.);
 }
`,Ie=Q+Pe+Se+`
 uniform float uCharged;
 void main(){
   if(uCharged>.5){gl_FragColor=scintillation();return;}
   if(uRadiance>.5){gl_FragColor=diffract();return;}
   float u=strip.x,y=strip.y,z=strip.z,lane=strip.w;
   float signum=kind>1.5&&kind<2.5&&mod(lane,2.)<.5?-1.:1.;
   float s=u-signum*drive()*(.64+.027*lane);
   float j=sin(lane*11.2);
   float twist=sin(u*15.3-2.6*drive()+lane*2.13);
   float h=y+.11*twist+.058*sin(24.*s+j*2.);
   float a=abs(h);
   float aa=clamp(fwidth(h)*.43,.012,.31);
   // Resolve the closely spaced traces into a soft bundle in the far field.
   float sheet=bell(h*2.52)*(.63+.29*twist);
   float crease=h-.15-.14*sin(u*8.9+4.8*drive()+lane);
   float wire=bell(crease/(.028+aa));
   float inner=bell((h+.207+.102*twist)/(.046+aa));
   float ridges=h*5.37+.43*sin(s*16.+lane)+.246*sin(h*8.6-s*19.);
   float hair=bell((fract(ridges)-.5)*6.4)*(1.-smoothstep(.032,.118,aa));
   float fibre=hair*(.29+.71*bell(h*1.76))*(.47+.36*sin(48.*s+floor(ridges)*1.4));
   // A clocked train of uneven and incomplete packets along the polished edge.
   float bit=s*(20.+lane*1.14)+lane*7.+sin(s*9.+lane)*.61;
   float seed=noise1(floor(bit));
   float ticks=1.-smoothstep(.12+.21*seed,.19+.21*seed,abs(fract(bit)-.5));
   float address=bell((h-.48-.043*twist)/(.044+aa))*ticks*(.04+1.27*seed*seed);
   address+=bell((h+.407)/(.032+aa))*(1.-smoothstep(.09,.19,abs(fract(bit*.73+.14)-.5)))*.72;
   float glint=bell((fract(s*3.1+.13*lane)-.5)*8.3);
   vec3 hue=shade.rgb;
   vec3 hot=mix(hue,vec3(.92,1.,1.),.43+.35*glint);
   float spec=(.14+1.67*glint+.51*(.5+.5*twist))*(wire+.54*inner);
   vec3 col=hue*(.31*bell(y*1.59)+sheet+fibre)+hot*(spec+address);
   float body=(1.-smoothstep(.68,1.,abs(y)))*(.44+.74*z);
   float e=shade.a*uStrength;
   // Keep the distant carrier visible where a nearby fibre crosses it.
   e*=.48+.59*z;
   gl_FragColor=vec4(rolloff(col*(.95+e*1.13)),uOpen*body*min(1.,e*1.44));
 }
`,z=104,Z=4,L=z*6,J=L*6,ee=L/Z,Be=J+6*ee,Te=L/2;function je(l){const e=[],t=[];for(let r=0;r<6;r++)for(let c=0;c<=z;c++){const n=e.length/3;e.push(c/z,-1,r,c/z,1,r),c<z&&t.push(n,n+2,n+1,n+1,n+2,n+3)}for(const r of[Z,2])for(let c=0;c<6;c++)for(let n=0;n<z;n+=r){const s=2*(c*(z+1)+n),f=s+r*2;t.push(s,f,s+1,s+1,f,f+1)}const o=new pe;o.setAttribute("position",new de(e,3)),o.setIndex(t),o.boundingSphere=new ve(void 0,2);const a=new B({uniforms:l,vertexShader:Re,fragmentShader:Ie,transparent:!0,side:_,depthWrite:!1,forceSinglePass:!0});return new T(o,a)}const De=`
 void forge(float n,float side){
   float wing=step(1.5,n);
   float heel=.37+.093*wing;
   float lengthen=bladeLength(t);
   float tip=lengthen*(.908+.071*full+.021*royal-.141*wing);
   vec2 axis=steel(t)*vec2(asp,1.);
   vec2 dir=normalize(axis+vec2(.000001))*(-side);
   vec2 normal=vec2(dir.y,-dir.x);
   float open=smoothstep(.54,1.02,t);
   float sweep=wing*open*(.127+.017*sin(.93*t+n)-.016*side+.044*strike(t));
   vec2 h=dir*heel*length(axis);
   vec2 e=dir*tip*length(axis)+normal*sweep;
   vec2 span=e-h;
   float reach=max(.02,length(span));
   vec2 alongBlade=span/reach;
   vec2 across=vec2(alongBlade.y,-alongBlade.x);
   float width=(.05+.022*full+.017*royal)*(1.-.51*wing);
   float tall=reach/(2.*width);
   corner=position.xy;
   vec2 pos=.5*(e+h)+width*(corner.x*1.54*across+corner.y*tall*1.41*alongBlade);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos/vec2(asp,1.)/2.16,0.,1.);
   float show=smoothstep(.06,.49,t)*mix(1.,open,wing);
   vec3 cold=vec3(.096,.604,1.),hot=vec3(1.,.169,.021);
   tint=vec4(mix(cold,hot,step(.0,side)),show*uOpen);
   cut=vec3(tall,n,kind);
   spin=vec2(.18*sin(.93*t+n*.93)+.104*side-.24*strike(t),0.);
 }
`,Le=`
 vec3 edgeLight(vec3 p,vec3 back,vec3 front,float tall,float len,float n,vec3 reflected){
   float y=p.y/tall;
   float s=(y+1.)*.5;
   float side=mod(n,2.)*2.-1.;
   float glow=beatAt(t,1.382,1.36+2.97*s);
   float heat=impulse(5.36*(s-1.56*(t-.201)));
   float cool=impulse(4.91*(s-1.03+1.93*(t-.941)));
   vec3 shade=tint.rgb;
   vec3 spec=mix(vec3(.69,.966,1.),vec3(1.,.759,.297),.5+.5*side);
   float crown=1.-smoothstep(.38,.94,y);
   float ridge=p.x-.06;
   float bevel=abs(front.x);
   float core=impulse(18.*ridge);
   float root=impulse(4.9*ridge);
   float facet=impulse(13.*(front.x-.48*sin(t*1.06+n)));
   float polish=.5+.5*sin(2.88*y+1.09*t+n*.34);
   float flash=impulse(12.*(y+.21*p.x-.76*sin(1.06*t+n*.82)));
   float ground=sin(p.x*32.+2.*y+sin(6.14*p.x));
   float print=fract(8.78*s-.536*t+.42*n);
   float digit=impulse((print-.5)*6.8)*impulse((ridge-.218)*23.);
   float edge=impulse((abs(p.x)-.517+.04*y)*26.)*crown;
   float caustic=impulse((back.x-.14*back.y+.42*sin(t*.91+n))*17.);
   float frost=impulse(7.9*(y-.91+.14*ridge));
   float plane=impulse((ridge+.46-.24*y)*8.72);
   vec3 col=shade*(.064+.23*len+.22*root+.21*bevel+.06*ground*crown);
   col+=reflected*(.41+.66*facet+.43*polish);
   col+=spec*(.39*core+.72*digit+.081*root+.85*impulse(7.6*len));
   col+=spec*(edge*(.38+.61*glow)+caustic*(.21+.59*polish));
   col+=shade*impulse(5.36*(p.x+.25))*crown*(.36+.52*heat);
   col+=spec*(.083+bevel)*(.99*heat+.71*cool+.69*glow+flash*.83);
   col+=mix(shade,spec,.35)*impulse((back.x-.18*back.y)*6.)*(.22+.37*len);
   col+=spec*impulse((s-.946)*14.)*(.37+.67*strike(t));
   col+=vec3(.548,.809,1.)*(.78*frost+.58*plane*(.26+.71*glow));
   col*=1.-.43*impulse((ridge-.351)*11.)*crown;
   return max(col,vec3(0.));
 }
`,te=D+O+`
 uniform float kind,uRadiance,uCharged;
 varying vec3 cut;
 varying vec2 spin;
 float pulse(float x){return exp2(-x*x);}
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
`,Oe=te+De+`
 void main(){
   float n=floor(scatter.w*5.);
   float side=mod(n,2.)*2.-1.;
   if(uCharged>.5){forge(n,side);return;}
   float orbit=t*(.68+.038*n)+n*1.41;
   float roll=sin(orbit);
   float charge=smoothstep(.12,.82,t);
   float spark=pulse((t-.82)*5.3);
   float strength=smoothstep(.02,.39,t);
   vec2 center;
   float ang;
   float size;
   float tall;
   vec3 hue;
   if(uRadiance>.5){
     center=focusAt(t);
     float refocus=focusWave(t,0.);
     ang=.053*roll-.076*spark;
     size=(.068+.011*full+.006*royal)*(.72+.28*charge-.14*spark+.058*refocus);
     tall=1.14;
     hue=vec3(1.,.654,.167);
     if(n>.5){
       float exitRay=step(2.5,n);
       float release=smoothstep(.702,1.47+.19*side,t);
       float run=mix(.71*(1.-charge),release*(.73+.18*side),exitRay);
       float fall=mix(.112*side+.028,.161+.043*side,exitRay);
       center+=vec2(side,fall)*run;
       strength*=mix(1.-smoothstep(.45,.73,t),
                     royal*smoothstep(.05,.39,release)*(1.-smoothstep(.32,1.,release)),exitRay);
       ang=side*(.49+.54*roll)+release*.59;
       size=(.041+.006*side-.009*exitRay)*(1.-.36*release);
       tall=1.21+.42*exitRay+.22*side;
       hue=mix(vec3(.332,.571,1.),vec3(1.,.824,.437),.5+.5*side);
     }
   }else if(kind>3.5){
     center=vec2(.064+.054*roll,.739+.021*sin(1.26*t));
     ang=.13+.14*roll-.19*spark;
     size=(.086+.009*full+.016*royal)*(.58+.42*charge+.16*spark);
     tall=1.18;
     hue=vec3(1.,.56,.087);
     if(n>.5){
       // Two charges sink into the prism. Only the two side slivers are
       // ejected by the major release. They do not loop round the centre.
       float shard=step(2.5,n);
       float split=smoothstep(.75,1.47,t);
       float reach=mix((1.-charge)*.69,split*(.56+.14*roll),shard);
       center+=vec2(side*reach,reach*(.154*side-.18*shard)+.034*roll);
       ang=side*(.43+.51*roll)+split*.51;
       strength*=mix(1.-smoothstep(.55,.79,t),split*royal,shard);
       size=(.055+.007*side-.014*shard);
       tall=1.04+.39*shard+.24*side;
       hue=mix(vec3(1.,.29,.034),vec3(1.,.87,.27),.5+.5*side);
     }
   }else{
     // Quench a chilled edge out of an incandescent root on the same axis.
     float heel=mod(n,2.);
     float phase=smoothstep(.0,.51,t-.26*(1.-heel));
     float extension=(.54+.53*phase+.053*roll+.08*spark);
     float fold=floor(n*.5);
     if(fold>.5)phase*=smoothstep(.53,.85,t);
     center=vec2(-.563*asp,.625)*extension*vec2(1./asp,1.)*(-side);
     center+=vec2(.024,.015)+vec2(.109*fold,.029*fold);
     ang=.44+.064*side+.193*fold+.045*roll;
     tall=mix(2.32,1.92,heel)-.67*fold;
     size=(.085+.012*full+.014*royal)*(.47+.53*phase)/(1.+.72*fold);
     strength*=phase;
     hue=mix(vec3(.27,.74,1.),vec3(1.,.126,.027),heel);
   }
   cut=vec3(tall,n,kind);
   spin=vec2(.61+1.23*charge+.38*roll+.78*n,.18+.21*cos(orbit+.6)+.24*spark);
   place(center,size*vec2(1.54,tall*1.41),ang,vec4(hue,strength));
 }
`,Ue=te+Le+`
 void clipFace(vec3 n,float bound,vec3 o,vec3 v,inout vec2 hit,inout vec3 front,inout vec3 rear){
   float k=dot(n,v);
   float d=(bound-dot(n,o))/(abs(k)<.0001?(k<0.?-.0001:.0001):k);
   if(k<0.&&d>hit.x){hit.x=d;front=n;}
   if(k>=0.&&d<hit.y){hit.y=d;rear=n;}
 }
 vec3 studio(vec3 r){
   float h=r.y+.29*r.x;
   float strip=pulse((h-.26)*11.)+pulse((h+.43)*24.);
   float lamp=pulse((r.x+.6*r.y-.52)*6.)+.84*pulse((r.x-.08)*33.);
   return vec3(.53,.84,1.)*(.025+.088*r.y+.62*strip)
      +vec3(1.,.93,.87)*lamp*(.26+.74*max(0.,r.z));
 }
 void main(){
   if(tint.a<.005)discard;
   float tall=cut.x;
   float n=cut.y;
   vec3 o=vec3(corner*vec2(1.54,tall*1.41),3.);
   vec3 v=normalize(vec3(o.xy*.034,-1.));
   o.yz=turn(spin.y)*o.yz;
   v.yz=turn(spin.y)*v.yz;
   o.xz=turn(spin.x)*o.xz;
   v.xz=turn(spin.x)*v.xz;
   vec2 hit=vec2(-10.,10.);
   vec3 a=vec3(0.,0.,1.),b=-a;
   // Grown hexagonal shaft with a shallow crown and asymmetric termination.
   // Constant normals, no marching, no texture and no cubemap fetch.
   vec2 axis=vec2(.942,.335);
   if(uCharged>.5){
     // Four bevels meet along the raised central ridge. Separate cutting
     // planes taper both bevels into the same continuous point.
     for(int j=0;j<2;j++){
       float s=float(j)*2.-1.;
       clipFace(vec3(s,.065/tall,0.),.831,o,v,hit,a,b);
       clipFace(vec3(s,1.286/tall,0.),1.286,o,v,hit,a,b);
       clipFace(vec3(s*.419,0.,1.),.396,o,v,hit,a,b);
       clipFace(vec3(s*.53,0.,-1.),.481,o,v,hit,a,b);
       clipFace(vec3(s*.833,0.,1.),.641,o,v,hit,a,b);
       clipFace(vec3(.0,.81/tall,s),.81,o,v,hit,a,b);
     }
     clipFace(vec3(0.,-1.,0.),tall,o,v,hit,a,b);
   }else for(int i=0;i<6;i++){
     float odd=mod(float(i),2.);
     float face=.71-.049*odd+.073*axis.x;
     vec3 plane=vec3(axis.x,0.,axis.y);
     clipFace(plane,face,o,v,hit,a,b);
     float crown=mix(.79,1.05,odd)/tall;
     clipFace(vec3(axis.x,crown,axis.y),crown*tall+.044,o,v,hit,a,b);
     float root=(1.22-.26*axis.x)/tall;
     clipFace(vec3(axis.x,-root,axis.y),root*tall,o,v,hit,a,b);
     axis=mat2(.5,.8660254,-.8660254,.5)*axis;
   }
   float len=hit.y-hit.x;
   if(len<.0001)discard;
   a=normalize(a);
   b=normalize(b);
   vec3 p=o+hit.x*v;
   vec3 ray=refract(v,a,.664);
   float span=min(2.36,len*abs(dot(v,b))/max(.21,dot(ray,b)));
   vec3 back=p+ray*span;
   vec3 r=reflect(v,a),r2=reflect(ray,b);
   vec3 c=tint.rgb;
   float rim=pow(max(.001,1.+dot(v,a)),3.);
   float spark=pulse((t-.84)*5.07);
   vec3 reflection=studio(r);
   vec3 bounce=studio(r2+back*.34);
   // Internal reflection of cold bars along two different path lengths.
   float k=dot(back,vec3(.71,.48,.31));
   float split=pulse(12.*(k-.18*sin(t*1.76)))+.57*pulse(31.*(k+.26));
   float focal=dot(ray,b);
   float tir=1.-smoothstep(.64,.81,focal);
   vec3 cold=mix(c,vec3(.85,.98,1.),.54);
   vec3 col=(.064+.114*tir)*c+(.24+.65*rim)*reflection;
   col+=bounce*(.15+.83*tir)*cold+.58*split*c;
   // Embedded memory channels. Vary path length with view and keep a
   // shadow band between two partially silvered interfaces.
   vec3 sampleAt=p+ray*span*.53;
   float f=sampleAt.x+.36*sampleAt.z;
   float y=sampleAt.y/tall;
   float scan=y-.46*sin(t*1.64+2.21*n)-.14*f;
   float band=pulse(scan*13.)+.61*pulse((scan+.074)*32.);
   float lane=floor(f*13.);
   float bits=fract(7.2*y-.67*t+.328*lane*lane);
   float ticks=pulse((fract(f*13.)-.5)*4.)*smoothstep(.34,.68,bits);
   float inside=pulse(f*3.64)*pulse(y*1.24);
   float core=inside*(.14+.75*ticks+.82*band+.43*spark);
   col+=c*(.092+.36*inside)*span+core*mix(c,vec3(1.,.92,.76),.39);
   float line=pulse(32.*(p.y/tall+.52*p.x-.38*sin(.9*t+n)));
   col+=cold*line*(.38+.56*rim);
   col+=cold*(1.47*pulse(len*7.)+.79*rim+.39*pulse((hit.x-2.6)*28.));
   if(uRadiance>.5){
     float flare=focusWave(t,0.);
     float dotLight=pulse(2.66*length(vec2(f,y)));
     col+=vec3(.194,.407,1.)*(.19+.72*rim+.43*split+.41*band)*span;
     col+=vec3(1.,.962,.871)*dotLight*(.3+1.9*spark+.83*flare);
     float vein=pulse((y+.47*f-.22*sin(1.17*t))*13.);
     col+=vec3(1.,.904,.714)*(pulse(y*19.)*(spark+.46*flare)+vein*(.16+.64*flare));
     col+=vec3(1.,.86,.48)*pulse(2.97*f)*pulse(y*2.22)*(.49+.64*spark);
   }
   if(uCharged>.5)col=edgeLight(p,back,a,tall,len,n,reflection+.59*bounce);
   col*=.70+.34*uStrength;
   float peak=max(col.r,max(col.g,col.b));
   // Preserve dark facet boundaries when the central order releases.
   if(uRadiance>.5||uCharged>.5){
     col*=vec3(.94,.968,1.);
     float target=1.-exp2(-1.51*peak);
     col*=target/max(.0001,peak);
   }else col/=1.+.48*peak;
   gl_FragColor=vec4(col,smoothstep(.0,.071,len)*tint.a);
 }
`;function We(l){return $(5,l,Oe,Ue)}const Ge=`
 vec3 hadalWater(vec2 p,float t,float royal,float eddy,float haze){
   if(p.y<-.715)return vec3(0.);
   float h=(1.067-p.y)/1.728;
   float s=waterArea(h);
   float x=(p.x-waterAxis(h))/waterWidth(h);
   float travel=uInflow.x;
   float f=s-travel;
   float force=uInflow.y;
   float flank=x+.24+.18*sin(s*4.+.5);
   float shear=.196*(1.-lobe(flank*1.84));
   float crossFlow=.051*(eddy-.49)+.021*(haze-.54);
   // The leading shoulder bends towards the sink before the outer water.
   // Behind it, a trough of darker water goes in the same direction.
   float local=f-.146+shear+crossFlow;
   float crestLight=lobe(local*7.3);
   float trough=lobe((local+.346)*4.2);
   float wake=1.-.76*royal*trough;
   // Smaller crests feed the throat at intervals. Offset each by
   // the eddy field so their flanks break up instead of forming rails.
   float train=f+shear*.65+.073*eddy;
   float feed=lobe(4.35*sin(4.88*train-.76))*smoothstep(.96,1.23,travel);
   float stream=feed*(.11+.36*royal);
   float first=crestLight*(.16+.84*royal)+stream;
   float density=.67+.45*royal+.24*force;
   // Surface caustics are projected onto the incoming water. The changing
   // normal field breaks up the reflections without scrolling a flat image.
   float q=f*.72+.28*s;
   float advect=air(vec2(3.37*x+.52*eddy,4.07*q-.082*t));
   float u=x+.087*(advect-.5)+crossFlow;
   float v=s-.118+.09*x-.064*(advect-.5);
   float sun=u+.27+.224*sin(t*.67)+.46*s;
   float aperture=lobe(1.63*sun);
   float shafts=air(vec2(9.02*sun+.116*t,1.34*q+advect));
   float fine=air(vec2(25.9*sun+.85*shafts,1.63*q+.4*advect));
   float split=.155+.85*shafts*shafts+.52*fine*fine;
   float roof=lobe(2.8*v);
   float reach=lobe((v-.132)*1.76);
   vec3 deep=vec3(.009,.088,.46),sea=vec3(.012,.515,.99),foam=vec3(.48,.96,1.);
   vec3 col=deep*(.12+.52*eddy+.38*advect)*reach;
   col+=sea*reach*split*aperture*(.51+.76*royal);
   col+=vec3(.25,.78,1.)*roof*lobe(sun*4.67)*split*(.36+.92*royal);
   if(h<.47 || abs(local)<.376){
     vec2 water=vec2(u*uAspect*10.4,15.*s-4.04*travel);
     water.y+=1.85*advect+.84*eddy;
     float a=air(water+vec2(.061*t,-.16*t));
     float b=air(water*1.71+vec2(2.7*a+.31*haze,.85*advect+.19*t));
     float bend=(a-.52)+.59*(b-.5)+.079*sin(3.56*water.x+2.92*water.y-.64*t);
     float lens=streak(15.*bend)+.78*streak(20.*(b-.14-.68*a));
     float skin=lobe((v+.061*(a-.5))*7.8);
     float contact=local+.105*(advect-.5)+.04*(b-.41);
     float foamEdge=streak(contact*39.)*lobe(local*7.5);
     float glint=skin*(.29+1.65*aperture)+first*(.32+1.36*a*a)*
       (1.-smoothstep(.338,.467,h)*(1.-lobe(local*6.)));
     col+=glint*(sea*(.11+.47*a)+foam*lens*(.19+.88*b*b));
     col+=royal*foam*foamEdge*(.31+1.86*force)*(.14+a*b+1.67*lens);
   }
   // The core darkens as a tongue of water occludes the overhead light.
   // Side eddies and backlit silt remain legible during that passage.
   float broken=air(vec2(6.17*x+1.8*advect,7.13*f+.49*haze));
   float bank=.16+.86*advect*advect+.55*broken*broken;
   col+=mix(deep,sea,.72*broken)*bank*(.19+1.19*first+.21*force)*(.52+.73*eddy);
   col+=foam*stream*(.48+.41*aperture)*bank*broken*broken;
   col+=vec3(.08,.039,.46)*(.19+.51*broken)*lobe((h-.63)*4.);
   return col*wake*density*smoothstep(-.71,-.46,p.y);
 }
`,Ee=`
 vec2 parcel(float u,float origin,float entry,float tight){
   vec2 pit=drain(t);
   // A smooth positive part makes both velocity components continuous
   // across the bend. h stops increasing as more of the flux turns.
   float bend=clamp((u-entry+.061)/.122,0.,1.);
   float w=max(0.,u-entry-.061)+.061*bend*bend;
   float h=waterDepth(u-w);
   vec2 p=vec2(origin*waterWidth(h)+waterAxis(h),1.067-1.728*h);
   // Use the resting centre for the material coordinates. The small
   // common drift of the drain must not pump the particles in and out.
   vec2 rest=vec2(-.062,-.669);
   vec2 q=p-rest;
   q.y=(q.y-.047*q.x)*4.69;
   float turn=w*(3.81+w*3.08)*tight;
   q=rot(q,turn)*sqrt(max(.017,1.-w));
   return mix(rest,pit,smoothstep(.44,.81,h))+vec2(q.x,q.y/4.69+.047*q.x);
 }
 void submerge(float i){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   // Near-bank sparks start below the card. The high tiers also carry
   // suspended grains from the surface. Only respawn when fully faded.
   bool bank=i<35.5;
   float travel=uInflow.x;
   float flow=uInflow.y;
   float entry=.927+.024*c+.015*abs(2.*b-1.);
   float span=bank?1.:1.+entry;
   float v=fract(i*.618034+travel*(.855+.284*a)/span);
   float u=v*span+(bank?entry:0.);
   float source=(2.*b-1.)*1.41;
   float tight=.68+.53*c;
   vec2 pos=parcel(u,source,entry,tight);
   vec2 next=parcel(u+.002,source,entry,tight);
   vec2 delta=(next-pos)*vec2(asp,1.);
   float tangent=atan(delta.y,abs(delta.x)<.000001?.000001:delta.x);
   float speed=min(1.,length(delta)*280.*flow);
   float spin=t*(.41+c*.68)+i;
   float grain=.0037+.0053*c;
   vec2 radius=vec2(grain*(1.15+.73*a+2.4*speed),grain);
   vec3 color=mix(vec3(.024,.356,1.),vec3(.76,1.,1.),a);
   float fade=smoothstep(.0,bank?.18:.064,v)*(1.-smoothstep(.804,.983,v));
   float sink=smoothstep(.0,.65,u-entry);
   float shimmer=.5+.5*sin(spin*2.1+u*7.);
   float opacity=(.25+.54*shimmer+.24*speed)*(.58+.42*c);
   layer=1.;
   if(i>91.5){
     layer=2.;
     radius*=3.+2.*b;
     opacity*=.37;
     if(i>97.5){
       layer=3.;
       radius=vec2(1.+.48*speed,.81+.19*c)*(.009+.024*a);
       color=mix(vec3(.29,.76,1.),vec3(.89,1.,1.),b);
       opacity=.53+.36*shimmer;
     }
   }
   // Pressure shrinks the bubbles. Distant grains fade behind the lip.
   radius*=1.-(layer>2.5?.75:.28)*sink;
   place(pos,radius,tangent+.29*sin(spin)*(1.-speed),vec4(color,opacity*fade*uStrength));
 }
`,_e=`
 void shed(float i){
   float lane=mod(i,2.);
   if(i>35.5)lane+=2.;
   if(i>67.5)lane+=2.;
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float side=mod(i,2.)*2.-1.;
   float soft=step(89.5,i);
   float phase=transport();
   float u=fract(i*.618033+phase*(.74+.58*b));
   vec3 p,col,next,tmp;
   float w,l,spare,unused;
   along(u,lane,p,col,w,l);
   along(u+.006,lane,next,tmp,spare,unused);
   vec2 delta=next.xy-p.xy;
   vec2 tangent=normalize(delta+vec2(.000001));
   vec2 normal=vec2(-tangent.y,tangent.x);
   float angular=atan(tangent.y,abs(tangent.x)<.00001?.00001:tangent.x);
   float burstTime=kind<1.5?1.034:kind<2.5?.819:.74;
   float fire=burst(burstTime,.261);
   float twinkle=bell(1.68*sin(i+(.58+c)*t));
   float swim=sin(t*(.62+a)+i);
   float focus=.37+.63*twinkle;
   p.xy+=normal*((a-.5)*(.067+.182*c)+.032*swim);
   float amp=smoothstep(.016,.17,u)*(1.-smoothstep(.81,.998,u));
   float radius=(.0043+.0057*c)*(.73+.41*b);
   vec2 size=vec2(1.61+.82*fire,1.)*radius;
   vec3 tone=mix(col,vec3(.91,1.,1.),.29+.53*a);
   if(i>=13.5&&i<35.5){
     // Impulse, recoil and fade on one trajectory. No reset to an idle
     // position mid-flight. The remaining grains carry the sustained motion.
     float tau=(t-burstTime+.079-.154*c)/(.79+.627*b);
     if(kind<1.5)tau=(t-.191-.31*c)/(.681+.32*b);
     float v=clamp(tau,0.,1.);
     float travel=v*(1.96-.96*v);
     float arc=v*(1.-v);
     float dx=side*travel*(.39+.96*a);
     if(kind<1.5){
       float k=1.-v*v;
       float angle=i*2.39+3.22*v*v+1.62*a;
       vec2 arm=vec2(cos(angle),.225*sin(angle)+.042*cos(angle));
       p.xy=(drain(t)+arm*(.57+.72*b)*k+vec2(0.,.12*(a-.56)*k))*vec2(asp,1.);
       angular=atan(.225*cos(angle),-sin(angle)+.00001);
     }else if(kind<2.5){
       p.xy=(junction(t)+vec2(dx,(a-.41)*.52*travel+.226*arc))*vec2(asp,1.);
       angular=side*(a-.36);
     }else{
       vec2 dir=steel(t)*vec2(asp,1.);
       vec2 across=normalize(vec2(dir.y,-dir.x));
       p.xy=-side*(dir*(.56+.32*c+.21*travel)+across*(a-.5)*travel*1.06);
       angular=(a-.55)*1.61;
       tone=mix(tone,vec3(1.,.79,.414),.46);
     }
     amp=smoothstep(.0,.063,tau)*(1.-smoothstep(.19,.946,tau));
     l=.82+.21*a;
     size.x*=1.17+1.72*(1.-travel);
   }
   if(soft>.5){
     size=vec2(.021+.027*a);
     amp*=.49;
     p.xy+=normal*.054*swim;
   }
   if(kind>2.5)amp*=smoothstep(.21,.62,t);
   float aOut=amp*(.31+.62*l+.41*fire)*focus*uStrength;
   place(p.xy/vec2(asp,1.),size,angular,vec4(tone,min(1.,aOut)));
   layer=1.+soft;
 }
`,He=D+`
 uniform float uRadiance;
 void transmit(float i){
   float side=mod(i,2.)*2.-1.;
   float seed=scatter.x;
   float soft=step(81.5,i);
   float strand=mod(i,3.);
   float impact=burst(.844,.215);
   float clock=.082*t+.41*(1.-exp(-2.78*max(0.,t-.744)));
   float u=fract(i*.618033+clock*(.79+.51*seed));
   float angle=(.93*scatter.z-.48)*(.57+.49*full);
   float dist=u*(.89+.22*scatter.y);
   vec2 origin=focusAt(t);
   vec2 p=origin+vec2(side,angle)*dist;
   float opacity=smoothstep(.0,.21,u)*(1.-smoothstep(.65,1.,u));
   opacity*=smoothstep(.61,.84,t-dist*.38);
   float theta=atan(side*angle,asp);
   float depth=.48+.51*seed;
   float flicker=bell(1.87*sin(2.37*i+t*(.67+scatter.y)));
   float bright=.34+1.14*flicker+.47*impact+.44*focusWave(t,dist);
   vec3 tone=mix(vec3(.459,.71,1.),vec3(1.,.882,.593),scatter.y);
   float radius=(.0049+.0066*scatter.z)*depth;
   vec2 shape=vec2(1.41+1.07*impact,1.)*radius;
   if(i>=34.){
     float z=fract(scatter.y+.061*t*(.68+seed)+.27*smoothstep(.72,1.81,t));
     float reach=sin(z*2.78);
     float phase=t*(.49+.34*seed)+i;
     p=vec2(side*(.48+.39*reach+.21*sin(phase)*scatter.z),.94-1.93*z);
     if(strand<.5){
       p.y=-.706+.365*z+.039*sin(phase);
       p.x=side*(.21+seed*.81+.071*cos(i+t*.63));
     }
     opacity=sin(3.14159*z)*smoothstep(.71,1.29,t-(.74-p.y)*.36)*full;
     theta=.24*sin(phase)+.42*side;
     if(soft>.5){
       shape=vec2(.017+.031*seed);
       opacity*=.49;
     }
   }
   place(p,shape,theta,vec4(tone,min(1.,opacity*bright*uStrength)));
   layer=1.+soft;
 }
`,Ve=108,Ke="uniform float kind;"+Y+X+He+N+_e+Ee+`
 void main(){
   float i=floor(scatter.w*108.);
   if(uAbyss>.5){submerge(i);return;}
   if(uCharged>.5){shed(i);return;}
   if(uRadiance>.5){transmit(i);return;}
   float lane=mod(i,2.)+2.*step(.61,scatter.x)*full;
   float reverse=kind>1.5&&kind<2.5&&mod(i,2.)<.5?-1.:1.;
   float d=drive();
   float u=fract(.21+i*.61803+reverse*d*(.6+.55*scatter.z));
   vec3 pos,hue,b,w;
   float width,lit,g,l;
   stream(u,lane,pos,hue,width,lit);
   stream(u+.006,lane,b,w,g,l);
   vec2 vel=b.xy-pos.xy;
   float a=atan(vel.y,abs(vel.x)<.000001?.000001:vel.x);
   float r=scatter.y;
   float k=(r-.5)*width*(1.2+scatter.z*4.46);
   pos.xy+=rot(vec2(0.,k),a);
   float focus=.5+.5*cos(i+u*3.5);
   float twinkle=.29+.71*bell(1.8*sin(t*(.78+scatter.z)+i));
   float paper=step(83.5,i);
   float size=(.0036+.0051*r+.006*paper)*(.61+.65*focus);
   float fade=smoothstep(.01,.18,u)*(1.-smoothstep(.79,.99,u));
   float wake=burst(.72+scatter.x*.6,.25);
   vec2 extent=vec2(size*(1.+1.66*scatter.x+.68*wake),size);
   vec3 tone=mix(hue,vec3(.85,1.,1.),.36+.34*r);
   float opacity=fade*twinkle*(.46+lit+.43*wake)*uStrength;
   // A few low-frequency, defocused glints illuminate the air between
   // packets. The largest ones pick up the impact ahead of the spray.
   if(i<8.){
     float pick=mod(i,4.);
     float stepAt=.52+.079*i;
     float bloom=burst(stepAt,.22);
     float side=mod(i,2.)*2.-1.;
     float v=.31+.2*pick+.041*sin(i+.87*t);
     stream(v,lane,pos,hue,width,lit);
     extent=vec2(.185+.064*full+.053*royal);
     tone=hue;
     opacity=.083+.158*lit+.16*bloom;
     if(kind>2.5){
       pos.xy=kind<3.5?vec2(.784*side*asp,-.655*side):vec2(.063*asp+.058*side,.718+.051*side);
       if(i>=4.)pos.y=kind>3.5?-.64:.72*side;
       opacity=(.066+.204*bloom+.043*twinkle)*(i<4.?1.:royal);
       if(kind>3.5&&i>=4.)pos.x=side*.35*asp;
     }
     opacity*=uStrength;
   }
   // Breaking contact sheds individual packets. The leading grains carry
   // momentum while the small ones lose speed and hang in the slipstream.
   if(i>=45.&&i<84.){
     float side=mod(i,2.)*2.-1.;
     float clock=kind<1.5?.88:kind<2.5?.78:kind<3.5?.66:.83;
     float start=clock+.17*r;
     float age=(t-start)/(1.01+.69*scatter.z);
     float cycle=fract(.097*t+.61803*i);
     float slow=smoothstep(2.51,3.49,t);
     float v=t<2.51?clamp(age,0.,1.):cycle;
     float run=v*(1.91-.91*v);
     float jitter=side*(.37+.78*scatter.x)*run;
     float rise=v*(1.-v)*(.42+1.2*scatter.z);
     vec2 emit;
     if(kind<1.5){
       float phi=i+3.1*v+t*.42;
       emit=vec2(cos(phi)*run*1.21,-.66+rise-.15*run*sin(phi));
       a=phi;
     }else if(kind<2.5){
       emit=vec2(jitter,.715+rise-.47*r*run);
       if(i>68.)emit.y=-.64-rise*.49+.34*r*run;
       a=.84*side*(1.-2.1*v);
     }else if(kind<3.5){
       emit=vec2(-.59*side+jitter,.66*side+.53*rise-.34*r*run);
       a=.49*side;
       tone=mix(vec3(1.,.46,.21),vec3(.53,.88,1.),.5+.5*side);
     }else{
       emit=vec2(.062+jitter*1.36,.74+rise-.81*r*run);
       a=side*(1.-v*2.);
     }
     pos.xy=emit*vec2(asp,1.);
     opacity=mix(smoothstep(.0,.07,age)*(1.-smoothstep(.28,.83,age)),.53*sin(3.14159*cycle),slow)
             *(.35+.71*twinkle)*uStrength;
     extent*=vec2(.91+.69*(1.-v),.99);
   }
   place(pos.xy/vec2(asp,1.),extent,a,vec4(tone,min(1.,opacity)));
   // 0 for lens haze, 1 for a sharp packet, 2 for a defocused fleck.
   layer=i<8.?0.:paper>0.?2.:1.;
 }
`,$e=`
 void main(){
   vec2 q=abs(corner);
   float d=dot(q,q);
   float bloom=exp(-5.6*d);
   float f=bloom;
   if(layer>2.5){
     float r=sqrt(d);
     float soft=max(.057,fwidth(r)*.77);
     float spec=exp(-sq((r-.69)/soft));
     float tip=exp(-49.*dot(corner-vec2(-.53,.32),corner-vec2(-.53,.32)));
     f=spec*(.12+.74*abs(corner.x))+.12*bloom+.87*tip;
   }else if(layer>.5){
     vec2 feather=max(vec2(.085),fwidth(corner)*.75);
     vec2 dat=1.-smoothstep(vec2(.57,.39)-feather,vec2(.57,.39)+feather,q);
     f=layer>1.5?(.28*bloom+.45*exp(-3.6*d)):(.65*dat.x*dat.y+.73*bloom);
   }
   gl_FragColor=vec4(tint.rgb,tint.a*min(1.,f));
 }
`;function Ne(l){const e=`varying float layer;
`,t=$(Ve,l,e+Ke,e+$e);return t.material.blending=j,t}class Ye{constructor(){i(this,"root",new H);i(this,"inflow",{value:new V(0,0,0,0)});i(this,"u",{uInflow:this.inflow,t:{value:0},asp:{value:.46},full:{value:0},royal:{value:0},kind:{value:0},uRadiance:{value:0},uCharged:{value:0},uAbyss:{value:0},uStrength:{value:0},uOpen:{value:0}});i(this,"flow",je(this.u));i(this,"lens",We(this.u));i(this,"sparks",Ne(this.u));this.root.visible=!1,this.root.add(this.flow,this.lens,this.sparks);for(const[e,t]of[this.flow,this.lens,this.sparks].entries())t.frustumCulled=!1,t.position.z=-.865+.017*e}update(e,t,o,a,r,c=!1,n=!1,s=!1){const{level:f,visHalfH:x,visHalfW:g,breathBlend:h}=e,v=this.u;if(this.root.visible=f>1&&a>0&&r>.004,!this.root.visible)return;const y=f===4,m=f>=3;v.full.value=+m,v.royal.value=+y,v.kind.value=t,v.uRadiance.value=+c,v.uCharged.value=+n,v.uAbyss.value=+s,s?ke(this.inflow.value,o,f):this.inflow.value.set(0,0,0,0),v.t.value=o,v.asp.value=g/x,v.uOpen.value=a*(m?1:k.smoothstep(r,0,.67)),v.uStrength.value=(y?1.38:m?1.07:.87)*(1-(y?.21:.34)*h),this.root.scale.set(g*2.16,x*2.16,1),this.flow.material.blending=c||n?j:K;const d=c||n&&t===q.Armament,p=d?J:n?Be:0,M=d?ee:n?Te:L;this.flow.geometry.setDrawRange(p,M*(s?2:y?6:m?4:2)),this.lens.visible=t===q.Oracle||t===q.Armament,this.lens.geometry.setDrawRange(0,6*(t===q.Oracle?y?5:3:y?4:2)),this.sparks.geometry.setDrawRange(0,6*(y?108:m?68:c?34:36))}dispose(){for(const e of[this.flow,this.lens,this.sparks])e.geometry.dispose(),e.material.dispose()}}const Xe=`
 vec3 tidePool(vec2 p,float t,float full,float royal,bool abyss){
   vec3 deep=vec3(.145,.049,.71),sea=vec3(.012,.349,1.),foam=vec3(.188,.907,1.);
   float collapse=pull(t),surge=crest(t);
   float phase=.86*t+.78*smoothstep(.13,.89,t);
   if(abyss){
     phase=uInflow.x;
     collapse=min(1.,uInflow.y);
     surge=uInflow.w;
   }
   float x=p.x,y=p.y;
   float flank=abs(x);
   float side=x<0.?-1.:1.;
   float descent=1.03-y;
   float head=descent-2.22*(t-.08);
   float belated=beatAt(t,1.65,descent*.88);
   float rush=lobe(head*2.68)+.58*belated;
   vec2 field=vec2(x*uAspect,y);
   float eddy=air(field*4.+vec2(-.146*t,.063*t));
   float haze=air(field*9.2+vec2(.87*eddy,t*.31));
   float veil=.43+.46*eddy+.32*haze;
   vec3 c=vec3(.004,.011,.034)*veil;
   if(full>.5&&abyss){
     c+=hadalWater(p,t,royal,eddy,haze);
   }else if(full>.5){
     // Water turns under the lip like a standing wave. The wave is
     // advected into the sides, where it sheds ribbons into the drain.
     float flex=.17*sin(.78*t+.92*x)+.072*sin(3.21*x+.69*t);
     float bow=.884-.231*x*x+flex*.374-.055*collapse;
     float fold=y-bow+.037*(eddy-.53);
     float lane=x*(1.-.16*collapse)+.112*sin(x*3.1-.82*t);
     float v=air(vec2(4.5*lane+.27*t,fold*8.-.19*t));
     float braid=air(vec2(lane*12.-t*.33,fold*19.+v*1.9));
     float arc=fold+.064*(v-.5)+.024*(braid-.5);
     float frequency=lobe(arc*9.)*(.14+.72*v*braid);
     float glitter=streak(arc*78.)*(.16+1.46*v*v*braid);
     float corona=lobe((arc+.046+.016*braid)*27.)*v*v;
     float azimuth=.5+.5*sin(4.6*x+.94*t+3.1*v);
     float curl=frequency+.42*glitter+.29*corona;
     float shade=.56+.71*royal+1.09*rush+.49*surge;
     c+=mix(deep,sea,azimuth)*curl*shade*veil;
     c+=royal*foam*glitter*shade*(.28+.51*azimuth);
     // At the crest the up-current throws a broken caustic on the mist.
     float swell=lobe((arc-.121*v)*8.1);
     float chop=streak((v-braid*.545-.113)*11.);
     float spray=swell*chop*(.18+.82*azimuth);
     c+=shade*spray*mix(sea,foam,braid)*(.24+.57*royal);
     c+=deep*lobe(fold*4.1)*v*veil*(.13+.31*royal);
     float throat=(flank-.878-.12*sin(3.27*y-.521*t+side*1.27)-.1*eddy);
     float waterfall=air(vec2(14.*throat,2.9*y+.92*t));
     float breakUp=lobe(throat*4.82)*(.23+.77*waterfall*waterfall);
     float rails=streak(25.*(throat+.088))*haze;
     float lower=smoothstep(-.76,-.4,y)*(1.-smoothstep(.54,.98,y));
     c+=(mix(deep,sea,eddy)*breakUp+foam*.276*rails)*veil*lower*(.41+.39*royal+1.32*rush);
   }
   if(y<-.23){
     vec2 q=p-drain(t);
     q.y=(q.y-.047*q.x)*4.69;
     float scale=abyss?.895:basin(t);
     float r=length(q)/scale;
     vec2 n=q/max(.001,length(q));
     float a=abyss?r*6.72-uInflow.z:r*6.72+phase*2.7-.68*collapse;
     float axis=n.x*cos(a)-n.y*sin(a);
     float farSide=.56+.44*n.x;
     float bb=axis*axis;
     float swirl=air(vec2(axis*2.56+phase*.33,r*8.+phase*(abyss?6.4:1.)));
     float rim=r-.62-.085*axis-.046*swirl;
     float banks=lobe(rim*3.86)*(.21+.47*bb+.51*swirl);
     float knife=streak(43.*rim)*(.36+.88*bb);
     float rift=smoothstep(.215,.493,r+.039*axis);
     float opening=lobe((r-.33-.041*axis)*13.);
     float whirl=.217+.27*collapse+.51*surge;
     float shock=abyss
       ?lobe((r-1.21+(phase-.53)*2.04)*7.4)*surge*royal*rift
       :lobe((r-.59-1.74*(t-.84))*8.)*surge*royal;
     vec3 current=mix(deep,foam,.1+.77*farSide);
     vec3 well=current*(banks+knife*.43)*(.61+whirl)*rift;
     well+=foam*(.23+.81*swirl)*opening*(.22+.51*collapse+.37*royal);
     float foamEdge=streak(49.*(rim+.12*axis+.061*swirl))*swirl;
     well+=royal*foam*foamEdge*(.51+.31*surge);
     well+=sea*(shock+(.12+.21*surge)*lobe((r-.93)*2.6)*rift)*veil;
     well+=full*foam*streak((rim-.183-.047*axis)*34.)*bb*swirl;
     c=c*rift+well*smoothstep(-.24,.21,-y-.47);
   }
   return c;
 }
`,Qe=`
 vec3 harmonicBloom(vec2 p,float t,float full,float royal){
   vec2 q=p-junction(t);
   vec2 m=vec2(q.x*uAspect,q.y);
   float d=length(m);
   vec2 n=m/max(.003,d);
   float hit=chord(t);
   vec3 jade=vec3(.017,.935,.564),sun=vec3(1.,.514,.052);
   vec3 pearl=vec3(1.,.965,.69),pool=vec3(.073,.339,.417);
   float cloud=air(m*4.88+vec2(.052*t,-.139*t));
   float dust=air(m*11.12+vec2(.73*cloud+.12*t,.89*cloud));
   float layer=.38+.63*cloud+.39*dust;
   float bias=.5+.5*sin(3.41*q.x+t*1.27-3.9*q.y);
   vec3 color=mix(sun,jade,bias);
   float right=q.x<0.?-1.:1.;
   float fan=abs(q.x);
   float incoming=lobe((fan+.97*(t-.79))*4.13);
   float wave=lobe((d-1.91*(t-.749))*5.43);
   float chiming=beatAt(t,1.69,.21+3.58*d);
   float tune=smoothstep(.55,.82,t);
   float dapple=.44+.56*full;
   vec3 c=pool*layer*lobe(d*2.61)*.213;
   c+=color*layer*lobe((q.y+.087*q.x*q.x)*6.94)*(.18+.71*incoming);
   // A small convex seed between the strands, with a bright edge that
   // travels across the boundary instead of pulsing the entire bloom.
   float rad=.019+.016*full+.011*royal+.017*hit;
   float r=d/rad;
   float facet=n.x*sin(1.5*t)+n.y*cos(1.5*t);
   float ring=streak(7.*(r-1.))*(.5+.49*facet);
   vec3 tint=mix(jade,sun,.5+.46*facet);
   c+=tune*(pearl*(1.72*lobe(r*1.21)+ring)+tint*streak(r*.41)*(.54+1.31*hit+.61*chiming));
   if(full>.5){
     float w=n.x*n.x-n.y*n.y;
     float s=2.*n.x*n.y;
     float order=w*cos(t*.71+d*2.19)+s*sin(t*.71+d*2.19);
     float arc=.5+.5*order;
     float flute=lobe((d-.067-.15*arc)*21.);
     float ray=lobe((abs(order)-.86)*9.53);
     float lace=air(vec2(13.1*order+.51*t,4.88*d-.64*t));
     float bloom=(.46+.46*royal+.51*hit+.71*wave+.81*chiming)*tune*layer;
     float petal=flute*(.12+.48*lace)+ray*lobe(d*3.83)*(.22+.31*lace);
     c+=mix(tint,pearl,.58)*petal*bloom;
     c+=color*wave*(.13+.177*royal)*layer;
     float fold=n.x*.67+n.y*.73;
     float corona=streak((d-.13-.052*w)*94.)*lobe((n.y-.77)*3.21);
     c+=royal*(mix(jade,pearl,arc)*corona+.14*sun*ray*lobe(fold*3.))*tune*(.51+chiming);
     float distanceToEdge=abs(p.x)-.862-.13*sin(4.26*p.y+right*1.59+.78*t);
     float pass=lobe(distanceToEdge*4.87);
     float front=lobe((p.y-.696+(t-.946)*2.34)*4.);
     float echo=beatAt(t,1.69,1.43+(1.-p.y)*2.3);
     c+=mix(jade,sun,.5+.49*cos(5.1*p.y+.88*t+right))*pass*layer*
        (.1+.13*royal+.86*front+.32*echo)*lobe(p.y*1.51);
   }
   if(royal>.5&&p.y<-.36){
     float x=p.x+.55*junction(t).x;
     float y=p.y+.662-.095*x*x-.017*sin(1.23*t+3.46*x);
     float b=lobe((t-1.59)*4.9)+.68*beatAt(t,1.69,4.85);
     float echo=smoothstep(1.,1.62,t)*smoothstep(.36,.54,-p.y);
     float focus=lobe(x*3.5)*streak(y*15.);
     float note=streak((y+.048*sin(3.6*x+t*.94))*84.)*lobe(x*1.68);
     c+=pearl*note*echo*(.16+.64*b);
     float caustic=streak(65.*(y+.031*sin(x*7.3-t*.97)))*lobe(x*1.92);
     float iridescence=.5+.48*sin(5.9*x-1.42*t+1.73*dust);
     vec3 reflected=mix(jade,sun,iridescence);
     c+=echo*(reflected*(.48*lobe(8.*y)+.6*caustic)*layer+pearl*focus)*(.63+1.08*b);
   }
   return c;
 }
`,Ze=`
 vec3 bladeWake(vec2 p,float t,float full,float royal){
   vec2 a=steel(t)*vec2(uAspect,1.);
   vec2 dir=a/max(.01,length(a));
   vec2 screen=p*vec2(uAspect,1.);
   float l=dot(screen,dir);
   float side=l<0.?-1.:1.;
   float z=abs(l);
   float x=dot(screen,vec2(dir.y,-dir.x));
   float start=bladeLength(t);
   float hot=strike(t);
   float release=smoothstep(.12,.73,t);
   float rise=lobe((z-1.91*(t-.301))*5.81);
   float polish=beatAt(t,1.382,4.39*z);
   float current=lobe((z-1.08*start)*9.8);
   float quench=lobe((z-.92+(t-.93)*1.54)*5.84);
   float h=air(screen*5.4+vec2(.176*t,.078*t));
   float vapor=h*.6+.41*air(screen*13.1+vec2(h,t*.19));
   vec3 blue=vec3(.044,.448,1.),red=vec3(1.,.091,.016);
   vec3 metal=vec3(.56,.771,1.),fire=vec3(1.,.528,.146);
   vec3 fuel=mix(red,blue,smoothstep(-.16,.21,l));
   vec3 shine=mix(fire,metal,smoothstep(-.2,.14,l));
   float spine=lobe(x*5.78);
   float ash=lobe((abs(x)-.13-.038*h)*7.29);
   float wave=.56+.41*cos(x*8.5+side*t+vapor);
   vec3 c=fuel*(spine*.38+ash*.19)*(.51+.53*full+.19*royal)*(.37+vapor);
   c+=shine*spine*(.48*current+.72*rise+.18*polish);
   c+=shine*streak(44.*x)*(.32+.51*hot)*release;
   if(full>.5){
     // Furnace light skims a shallow sheet of metal at the two shoulders.
     float line=x*side+.22;
     float seam=line+.139*(z-.74)+.066*sin(z*4.33+t*.73);
     float streaks=air(vec2(48.23*seam,.87*z+.761*t));
     float facet=lobe(seam*9.4)*(.19+.89*streaks*streaks);
     c+=fuel*facet*(.42+.73*quench+.64*polish)*(.35+wave);
     float shear=z-.656+.252*x*side;
     float beam=streak(shear*32.)*lobe(x*2.36);
     float hotSpot=lobe(shear*9.)*lobe(x*3.75);
     c+=shine*(beam+.54*hotSpot)*(.13+.94*hot+.37*polish)*release;
     if(royal>.5){
       float hit=lobe((t-.96)*4.67);
       float spray=abs(x)-.625*(t-.66)+.027*vapor;
       float crack=lobe(spray*19.)*hit;
       float bank=lobe((z-.73)*4.2)*(.58+.51*vapor);
       float riseAngle=x*side;
       float light=air(vec2((riseAngle+.38*z)*14.42+.233*t,1.24*side+.62*h));
       float fireLine=(riseAngle+.117+.287*sin(2.31*z-.64*t+side));
       float haze=air(vec2(16.*fireLine,6.27*z+.53*t));
       c+=shine*bank*lobe(fireLine*6.53)*haze*(.16+.36*rise+.47*polish);
       c+=bank*(shine*crack+fuel*light*light*(.33+.84*rise+.8*quench+.61*polish));
       float echo=abs(p.x)-.91+.113*side*sin(3.67*p.y-t*.673);
       c+=lobe(4.68*echo)*lobe(p.y*1.52)*mix(fuel,shine,wave*.47)*(.24+.68*hot+.24*polish)*vapor;
     }
   }
   return c;
 }
`,Je=`
 float lobe(float x){return exp2(-x*x);}
 float streak(float x){return 1./(1.+x*x);}
 float air(vec2 p){
   vec2 cell=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   return mix(mix(hash21(cell),hash21(cell+vec2(1.,0.)),f.x),
              mix(hash21(cell+vec2(0.,1.)),hash21(cell+vec2(1.)),f.x),f.y);
 }
 ${ze}
 ${O}
 ${Ge}
 ${Xe}
 ${Qe}
 ${Ze}
 vec3 opticalSpace(vec2 p){
   float family=-uSignal.x,t=uSignal.z;
   float extra=step(2.5,uSignal.y),major=step(3.5,uSignal.y);
   // The new and archived undertow share the lower spiral profile.
   if(family>8.5||(family>5.5&&family<6.5))return tidePool(p,t,extra,major,family>8.5);
   if(family>7.5)return bladeWake(p,t,extra,major);
   if(family>6.5)return harmonicBloom(p,t,extra,major);
   if(family>4.5)return sanctuaryLight(p,t,extra,major);
   float x=p.x,y=p.y;
   vec2 m=p*vec2(uAspect,1.);
   float f=smoothstep(.33,.81,abs(x))+.1;
   float n=air(m*4.1+vec2(.26*t,-.08*t));
   float cloud=.27+.62*n+.36*air(m*10.4+vec2(1.76*n,.28*t));
   vec3 c=vec3(0.);
   if(family<1.5){
     // Turbulence is displaced radially; no UV scroll on a flat spiral.
     vec2 q=vec2((x-.025)*uAspect,(y+.633-.046*sin(t*.98))*2.54);
     float d=length(q);
     float collapse=lobe((t-.68)*4.2);
     float recoil=lobe((t-1.12)*3.4);
     float radius=.33-.18*collapse+.06*sin(.86*t);
     float w=sin(19.*d+t*2.75+q.x*4.+2.23*n);
     float foam=lobe((d-radius-.071*w)*5.5);
     float echo=lobe((d-.05-.92*(t-.81)-.034*w)*11.)*recoil;
     float depth=smoothstep(.03,.2,d);
     vec3 ice=vec3(.025,.47,1.),violet=vec3(.262,.072,1.);
     c=mix(ice,violet,.49+.48*w)*foam*depth*(.54+.63*collapse)*cloud;
     c+=ice*echo*major*1.17;
     c+=vec3(.17,.78,1.)*streak(q.y*14.)*lobe(d*3.2)*collapse*.76;
     float fall=(.2+.8*lobe((y+.26)*1.33))*lobe((abs(x)-.9-.084*n)*4.1);
     float slide=y+.83*t+.4*n;
     float catchment=lobe((slide-1.14)*4.6)+.26*lobe(3.5*sin(3.4*slide));
     c+=mix(ice,violet,n)*fall*extra*cloud*(.26+catchment*(.62+.7*major));
   }else if(family<2.5){
     // Optical caustics meet and pinch, then light travels through the
     // braid to the opposite side. The inner seam lasts only at impact.
     float hit=lobe((t-.79)*6.15);
     float head=.723+.029*sin(t*.67);
     vec2 q=vec2(m.x,y-head-.045*x+.08*x*x);
     float link=lobe(q.y*5.6);
     vec3 jade=vec3(.014,1.,.518),amber=vec3(1.,.512,.055);
     float lane=.5+.48*cos(5.5*x-t*1.89+n*2.);
     vec3 sky=mix(jade,amber,lane);
     float roll=lobe((abs(x)-(t-.79)*2.56)*4.1)*lobe((t-1.09)*3.38);
     c=sky*cloud*link*(.28+.17*extra+.8*roll);
     c+=vec3(.72,1.,.61)*(lobe(length(q)*7.)+streak(q.y*91.)*lobe(x*1.6))*hit*(.72+major);
     float reach=(abs(x)-.79-.18*n)*4.43;
     float down=lobe((y-.76+(t-.87)*2.74)*3.38);
     float spill=.34+.24*sin(y*7.+t*1.86+x*3.87)+.71*major*down;
     c+=mix(amber,jade,.5+.5*x)*extra*lobe(reach)*cloud*spill;
     if(major>.5){
       float focus=y+.611-.03*sin(t+x*3.);
       float mirror=lobe(focus*6.)*(.23+.54*lobe((t-1.42)*4.2));
       c+=sky*mirror*cloud*(.37+.43*lane);
     }
   }else if(family<3.5){
     float sweep=lobe((y+1.04-(t-.12)*2.82)*2.42);
     float impact=lobe((t-.68)*5.32);
     vec3 ruby=vec3(1.,.084,.023),chrome=vec3(.21,.624,1.);
     float yoke=x+.99*y;
     float foil=.31*sin(t*1.32+4.8*y+n);
     float tail=lobe((yoke+.27*foil)*2.96);
     vec3 hue=mix(ruby,chrome,smoothstep(-.44,.32,y));
     c=hue*cloud*tail*(.48+1.22*sweep+.28*extra);
     float local=abs(y)-.671;
     float blades=lobe(local*8.)*lobe(yoke*1.63);
     c+=hue*blades*(.41+.29*foil+impact);
     float after=lobe((t-1.04)*3.6);
     float cutline=local-.112*x-.04;
     c+=mix(hue,vec3(1.),.48)*streak(cutline*123.)*tail*(impact+.52*sweep);
     c+=hue*(.29+.64*after)*f*extra*cloud;
     if(major>.5){
       float band=yoke-.34*sin(5.*y-.71*t)-.16*n;
       c+=hue*lobe(band*4.1)*cloud*(.24+.71*after);
       c+=hue*lobe((abs(yoke)-1.24*(t-.71))*11.)*after;
     }
   }else{
     vec2 q=m-vec2((.066+.054*sin(.68*t))*uAspect,.737+.022*sin(t*1.26));
     float d=length(q);
     float catchLight=lobe((t-.831)*5.32);
     vec3 gold=vec3(1.,.51,.058),white=vec3(1.,.84,.48);
     float facing=q.x/max(.047,d);
     float bend=facing+.016*sin(3.1*t+facing*9.)+.012*n;
     float fan=air(vec2(bend*13.46+.27*t,2.1));
     float dust=air(vec2(bend*46.2-.22*t,6.));
     float ray=(.22+fan*fan+.16*dust)*smoothstep(-.22,.02,-q.y);
     float fall=exp(-1.58*d);
     float echo=lobe((d-1.34*(t-.74))*9.6)*lobe((t-1.14)*3.4);
     c=gold*(.47+.45*extra+catchLight*.71)*lobe(d*4.24);
     c+=white*catchLight*streak(q.y*111.)*lobe(q.x*3.64);
     c+=mix(gold,white,fan*.62)*fall*ray*cloud*(.34+.82*extra+major*.49);
     c+=white*echo*ray*major*1.16;
     if(major>.5){
       float refractLight=lobe((y+.64+.09*n)*5.18);
       float pool=.26+.29*sin(t*1.94+7.1*x)+.82*lobe((t-1.57)*3.);
       c+=gold*refractLight*cloud*(.13+pool*pool)*lobe(m.x*2.48);
     }
   }
   return c;
 }
`,et=`
  uniform vec4 uSignal; // mechanism, tier, time since release, intensity
  float soft(float a) { return exp2(-a*a); }
  float lens(float a) { return 1.0/(1.0 + a*a); }
  float flare(vec2 q, float radius) {
    vec2 z = q / radius;
    return lens(length(z)*4.3) + 0.21 * lens(length(z)*1.04)
         + 0.27 * lens(z.y*24.) * soft(z.x*.54);
  }

  // Packet lengths vary but never flicker. Sparse runs of solder-mask
  // windows make the source of the energy readable on a small display.
  float dataRun(float x) {
    float slot = abs(fract(x)-.5);
    float w = .22+.112*sin(floor(x)*7.36);
    return (1.-smoothstep(w-.056,w+.056,slot))*(.69+.31*sin(floor(x)*2.11));
  }

  // Three strands of data roll beneath the last card, winding clockwise
  // into a cobalt throat. The second pressure wave pushes the rim back up.
  vec3 undertow(vec2 q, float t, float plus, float peak) {
    vec3 drain = vec3(0.);
    if (plus>.5 && abs(q.x)>.57) {
      // A second group of packets pours from high on the card. On T4
      // the film bends along the edge and is pulled into the whirlpool.
      float high = smoothstep(-.55,.18,q.y);
      float x = abs(q.x)-.944 + .047*sin(q.y*7.+t*2.8+q.x) + .10*high;
      float lane = q.y + .075*sin(q.y*5.) + t*.78 + .14*q.x;
      float tributary = .43*soft(x*9.)+1.03*lens(x*53.)*dataRun(lane*9.);
      float fall = .48+.42*sin(lane*7.1);
      drain = mix(uPrimary,uCrest,fall) * tributary * (.37 + 1.27*peak) * fall * smoothstep(.59,.78,abs(q.x))
              * smoothstep(-.68,-.44,q.y) * (1.-smoothstep(.34,.78,q.y));
    }
    if (q.y > -0.08) {
      if (peak>.5 && q.y>.52) {
        // The leading edge unravels above the shoulders in phase with the pull.
        float rain = q.y + t*.62 + q.x*.064;
        float side = abs(q.x*.95-.09)-.66 + .14*(q.y-.78);
        float cells = dataRun(rain*9.2) * lens(side*51.);
        float slip = soft((rain-.72)*6.)+.31+.16*sin(rain*7.14);
        drain += uCrest * (cells + .36*soft(side*7.)) * slip * soft((q.y-.74)*10.)
                 * smoothstep(.52,.62,q.y);
      }
      return drain;
    }
    float pull = smoothstep(.07,1.06,t);
    float swell = soft((t-1.12)*5.) * peak;
    float z = q.y + .653 - q.x*.045;
    vec2 v = vec2(q.x-.09,z*(5.7-.7*swell));
    float r = max(.002,length(v));
    float a = t*.95 + pull*2.06 - r*2.91;
    vec2 cycle = mat2(cos(a),sin(a),-sin(a),cos(a)) * (v/r);
    float curl = cycle.y * (3.-4.*cycle.y*cycle.y);
    float swing = cycle.x * (4.*cycle.x*cycle.x-3.);
    float depth = smoothstep(.045,.34,r);
    float arc = .44+.46*cycle.x;
    float r0 = .94+.15*plus-(.44+.14*plus)*pull + .15*curl + .075*swing + .25*swell;
    float d = r-r0;
    float crest = lens(d*22.) * (.28 + arc) + .41*lens((d-.085)*62.);
    float fringe = soft(d*5.3) + .29*soft(d*2.1);
    float pressure = soft((t-.83)*4.);
    float current = (lens((curl+.22)*5.)+.17*soft(curl*2.)) * smoothstep(.22,.92,swing)
                  * soft((r-.77)*1.37) * (.6+.57*plus);
    float packets = soft((r+pull*.91-1.13)*5.1) * (.55+.45*curl);
    float basin = soft((r-.34)*3.3) * (.58+.44*cycle.y);
    float wash = peak * soft((r-.9)*3.5) * (.44+.44*swing) * (.25+swell);
    vec3 indigo = mix(uPrimary,uCrest,.12);
    vec3 cyan = mix(uCrest,vec3(.72,.92,1.),.21);
    float bits = lens((r-1.03+.19*curl)*38.) * dataRun(cycle.y*12.-t*1.67)
               * smoothstep(.13,.46,abs(cycle.x));
    float shock = peak * lens((r-.38-.88*smoothstep(.67,1.34,t))*22.)
                * (.26+.83*swell) * (.64+.36*cycle.y);
    return drain + depth * (indigo * (fringe*.38+current+wash+.46*packets)
            + cyan*(crest*.69+basin*(.31+pressure)+current*.39+wash*.32+bits*1.2)
            + (cyan+.29)*shock)
          + flare(vec2(v.x*.46,z),.052) * cyan * (pressure+.21*peak);
  }

  // The two currents climb on either side of the card and share a
  // point of contact. They exchange momentum across an asymmetric braid.
  float partner(vec2 q,float side,float t,float plus) {
    float s = side*(q.x+.046);
    float crest = .735+.127*s-.264*s*s+.028*s*sin(s*5.4+t*1.65+side*2.2);
    float d = q.y-crest;
    float turn = smoothstep(.24,.89,t);
    float dist = s-1.15+turn*1.32;
    float pattern = .47+.39*sin(s*7.8+t*2.03+side*.3);
    float foil = .46*soft(d*19.)+.53*lens(d*83.)+
                 .32*lens((d+.038*s)*121.);
    float dots = dataRun(s*11.+t*2.25)*lens((d-.038)*145.);
    float bloom = .34*soft(d*8.)*pattern;
    float wave = 1.4*soft(dist*3.12)+.50*soft((dist-.45)*2.);
    float idle = plus*smoothstep(.92,1.3,t)*(.33+.75*pattern);
    return (foil+bloom+dots*.99)*(wave+idle)*smoothstep(-.63,-.22,s);
  }
  vec3 alliance(vec2 q, float t, float plus, float peak) {
    float side = smoothstep(-.34,.34,q.x)*2.-1.;
    float arc = .89-.18*soft((q.y+.52)*4.)-.056*sin(q.y*6.2-t*1.95+side*1.42);
    float d = abs(q.x)-arc;
    float rise = q.y+.63-1.29*smoothstep(-.12,.56,t);
    float follow = q.y*7.1-t*2.3+side;
    float current = 1.35*soft(rise*4.) + plus*.36*(.68+.59*sin(follow));
    float channel = .46*soft(d*8.4)+.63*lens(d*41.);
    float bars = dataRun(q.y*10.-t*3.)*lens((d-.064)*72.);
    vec3 local = mix(uPrimary,uCrest,smoothstep(-.21,.11,q.x));
    vec3 light = local * (channel+bars) * current *
               smoothstep(-.71,-.37,q.y)*(1.-smoothstep(.49,.71,q.y));
    if (q.y>.25) {
      light += uPrimary*partner(q,-1.,t,plus)+uCrest*partner(q,1.,t,plus);
      float flash = soft((t-.761)*7.5);
      float handoff = smoothstep(.51,.80,t);
      vec2 m = vec2((q.x+.046)*uAspect,q.y-.735);
      float beam = soft((m.x-.43*m.y)/(.025+.38*max(0.,m.y)));
      float lift = soft((m.y-.21*smoothstep(.72,1.22,t))*6.) * smoothstep(-.08,.05,m.y);
      vec3 mint = mix(mix(uPrimary,uCrest,.58),vec3(.97,1.,.88),.31);
      light += mint * flare(m,.113) * (flash+.23*plus*handoff) * (1.05+.61*peak);
      light += mint * beam * lift * (flash+.51*plus*handoff) * plus;
    }
    if (peak>.5) {
      // The joined current bends back down both edges before it echoes
      // beneath the card. Keep the phase continuous across x=0.
      float drop = smoothstep(.75,1.29,t);
      float tail = .70 - drop * 1.295;
      light += local * (.57*lens(d*27.)+.39*soft(d*9.)) * soft((q.y-tail)*4.4)
              * soft((t-1.05)*4.72);
      float back = q.y+.653-.205*q.x*q.x+.052*sin(q.x*3.01-.96*t);
      float returnPulse = soft((t-1.35)*5.4)+.46+.23*sin(q.x*5.08-t*2.38);
      light += mix(uCrest,uPrimary,.50+.50*sin(3.*q.x+t*1.12)) *
              (.38*soft(back*11.4)+.71*lens(back*67.)) * returnPulse *
              smoothstep(1.04,1.42,t) * (1.-smoothstep(.67,1.,abs(q.x)));
    }
    return light;
  }

  // A weighty red insertion at the base, then an oblique blade driven out
  // of the upper left. A moving bevel catches the light after the stroke.
  vec3 armament(vec2 q, float t, float plus, float peak) {
    float lock = smoothstep(.025,.39,t);
    // The red socket clamps onto the edge. Its contact turns white
    // before the bevel sweeps away towards the blade in the artwork.
    float slot = q.y+.557+.042*q.x + (1.-lock)*.234;
    float strike = soft((t-.37)*6.2);
    float rebound = soft((t-.94)*5.4);
    float coast = .5+.5*sin(t*1.82-q.x*3.6);
    vec3 heat = mix(uCrest,vec3(1.,.46,.09),.15);
    float open = .085 + (1.-lock)*.7;
    float dx = abs(q.x-.136)-open;
    float gap = slot + max(0.,dx)*.17;
    float bevel = lens(gap*99.) + .57*soft(gap*29.);
    float ports = dataRun(dx*9.4+t*1.37)*lens((gap+.039)*126.);
    float body = .46*soft(slot*10.) + .55*lens(slot*81.);
    float turn = soft((q.x+.17-t*.76)*1.73);
    float lit = .18+.77*strike+.71*turn+.45*peak*rebound+.52*plus*coast;
    float shield = smoothstep(-.034,.063,dx)*(1.-smoothstep(.49,.82,dx));
    vec3 light = heat*lit*(body*(.62+.46*plus)+shield*bevel)
               + mix(uPrimary,vec3(.88,.96,1.),.73)*ports*shield*lit;
    light += mix(uPrimary,uCrest,.35)*flare(vec2((q.x-.136)*uAspect,slot),.109)
             * (.15+strike*1.6);
    float cut = smoothstep(.29,.72,t);
    float d = q.y-.505+.358*q.x+.098*(1.-cut);
    float s = q.y*.72 - q.x*.49;
    float sweep = soft((s-.21-.99*cut)*3.2);
    float wave = soft((s-.88+.56*sin(t*1.17))*6.2);
    float blade = .48*soft(d*9.) + .65*soft(d*32.) + lens(d*121.);
    float reflection = (lens((d-.048)*165.)+.29*soft((d-.069)*16.)) * (.21+.8*wave);
    float temper = smoothstep(.28,.51,s)*(1.-smoothstep(.88,1.26,s));
    float power = cut*(.48+.51*wave) + sweep*(.77+.41*plus);
    float edge = dataRun(s*9.1-t*2.2)*lens((d-.084)*124.);
    light += (mix(uPrimary,vec3(.64,.90,1.),.38)*(blade+edge*1.2) +
              heat*(.72*reflection + .42*lens((d+.026)*64.))) * power * temper;
    light += flare(vec2(q.x+.57,d)*vec2(uAspect,1.),.082)*uPrimary*sweep*cut;
    float flank = q.x-.82+.39*q.y;
    light += heat*plus*(.61*lens(flank*46.)+.43*soft(flank*7.))*soft((q.y+.36)*2.8)
              * (rebound+.25+.51*coast);
    if (peak>.5) {
      float parry = q.y + .51 - .29*(q.x-.16) + .075*rebound;
      float polish = (.86*rebound+.38+.21*sin(4.21*q.x+t*1.93))*smoothstep(.52,.92,t);
      light += heat * (lens(parry*111.)+.42*soft(parry*15.)) * polish * smoothstep(.08,.43,q.x);
      light += uPrimary * soft((d-.115)*16.)*(.31*wave+.85*rebound)*temper;
      float brush = lens((d+.064)*124.)*soft((s-.76)*6.)*polish;
      light += mix(heat,vec3(.94,.83,.78),.3)*brush;
    }
    return light;
  }

  // Three glints surface. The chosen signal focuses into a warm prism
  // as the outer two dissolve into drifting diffraction on the wings.
  vec3 oracle(vec2 q, float t, float plus, float peak) {
    float focus = smoothstep(.16,.88,t);
    float catchLight = soft((t-.75)*4.9);
    float lift = .038*(1.-focus)+.011*sin(t*1.21);
    vec2 p = vec2((q.x-.085)*uAspect,q.y-.742-lift);
    float d = .275 - .097*focus;
    float left = flare(p+vec2(d,.047),.081);
    float right = flare(p-vec2(d,.036),.068);
    float shift = .48+.44*sin(p.x*12.-t*1.87);
    float side = (left+right) * (1.25*(1.-focus)+plus*(.18+.42*shift));
    float center = flare(p,.074+.061*focus+.02*peak);
    vec3 light = uCrest*(side+center*(.48+1.12*catchLight+.4*focus));
    float axis = p.x+p.y*.32;
    float beam = (lens(axis*14.)+.23*lens(axis*6.))*soft(p.y*4.);
    float haze = soft(length(p)*6.);
    vec3 gold = mix(uPrimary,vec3(1.,.36,.083),.29);
    light += gold*(.54*haze+.56*beam)*(.64+catchLight+.32*shift);
    if (plus > .5) {
      vec2 ray = p/max(.018,length(p));
      float v = ray.x + .06*sin(t*.95+ray.x*8.);
      float rays = .49+.19*sin(v*30.)+.14*sin(v*51.-t*.73)+.06*sin(v*95.);
      float edge = soft((abs(q.x)-.74)*2.5);
      float shafts = soft((p.y+.20)*1.48) * (1.-smoothstep(-.02,.16,p.y));
      light += gold*rays*shafts*(.18+.75*edge)*(.52+.5*shift+peak*.36);
      float spect = length(vec2(p.x,p.y-.04))-.18-.041*shift;
      float ticks = lens((spect-.022)*114.) * dataRun(abs(p.x)*37.-t*1.93);
      light += uCrest * ticks * soft((p.y+.14)*11.1) * (.49+.31*shift);
      vec3 prism = vec3(lens(spect*124.),lens((spect+.009)*127.),lens((spect+.016)*148.));
      light += prism*peak*soft((p.y+.056)*10.) * (.28+.44*catchLight+.24*shift) * smoothstep(.22,.64,t);
    }
    return light;
  }

  vec3 signalFor(vec2 q) {
    float tier = uSignal.y, t = uSignal.z;
    float plus = step(2.5,tier), peak = step(3.5,tier);
    if (uSignal.x < 1.5) return undertow(q,t,plus,peak);
    if (uSignal.x < 2.5) return alliance(q,t,plus,peak);
    if (uSignal.x < 3.5) return armament(q,t,plus,peak);
    return oracle(q,t,plus,peak);
  }
`,tt=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uScanY;
  uniform float uScanStr;
  uniform float uFlashStr;
  uniform float uIsRetro;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;

  ${et}
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  ${Je}
  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    vec3 newSpace=vec3(0.);
    float replaceSpace=0.;
    if(uSignal.x<0.&&uSignal.z>0.){
      vec2 v=vec2(nx,p.y)*1.24;
      float edge=1.-smoothstep(1.,1.21,max(abs(v.x),abs(v.y)));
      vec3 c=vec3(.006,.011,.024);
      if(abs(v.y)>.32||abs(v.x)>.48){
        vec3 matter=opticalSpace(v);
        float feather=smoothstep(.0,.13,max(abs(v.y)-.32,abs(v.x)-.48));
        c+=matter/(1.+.87*max(matter.x,max(matter.y,matter.z)))*uSignal.w*feather;
      }
      c+=(hash21(gl_FragCoord.xy)-.5)/255.;
      newSpace=c;
      replaceSpace=smoothstep(.0,.19,uSignal.z);
      if(uSignal.z>=.19){
        gl_FragColor=vec4(c,edge*uAlpha);
        return;
      }
    }
    // Clean OLED digital void with subtle outer-flank telemetry shimmer (zero top/bottom bands, zero center seam)
    float flankZone = smoothstep(0.58, 0.96, abs(nx)) * (1.0 - smoothstep(0.78, 1.02, abs(p.y)));
    vec2 dotUv = abs(fract(vec2(nx * 10.0, p.y * 18.0 - uFlowPhase * 0.35)) - 0.5);
    float netGrid = (1.0 - smoothstep(0.12, 0.24, max(dotUv.x, dotUv.y))) * flankZone * 0.22;

    // T4-Only Slow Pre-Flip Holographic Laser Scan (0.00s - 0.80s): reveals wireframe + Digicode glyph matrix
    float dScan = p.y - uScanY;
    float scanBeam = (1.0 / (1.0 + ppSq(dScan / 0.015))) * uScanStr;
    float scanHalo = exp(-ppSq(dScan / 0.065)) * uScanStr * 0.48;
    float scanWake = smoothstep(-0.68, 0.0, dScan) * (1.0 - smoothstep(0.0, 0.022, dScan)) * uScanStr;
    float latFreq = mix(20.0, 14.0, uIsRetro);
    vec2 latCell = abs(fract(vec2(nx * latFreq * 0.5, p.y * latFreq)) - 0.5);
    float latWire = smoothstep(0.42, 0.485, max(latCell.x, latCell.y));
    // Emerging 3x5 Digicode glyph columns materialized behind the slow scan-line
    vec2 gGrid = vec2(nx * 9.0, p.y * 15.0);
    vec2 gId = floor(gGrid);
    vec2 gSub = floor(fract(gGrid) * vec2(3.0, 5.0));
    float gTick = floor(uFlowPhase * 4.5 + hash21(gId) * 6.0);
    float gBit = step(0.46, hash21(vec2(gId.x * 5.3 + gSub.x * 2.1, gId.y * 7.1 + gSub.y * 3.7 + gTick)));
    float gMask = step(0.18, fract(gGrid.x)) * step(fract(gGrid.x), 0.82) * step(0.15, fract(gGrid.y)) * step(fract(gGrid.y), 0.85);
    float wakeGlyphs = gBit * gMask * scanWake * (0.55 + 0.45 * smoothstep(0.18, 0.88, abs(nx)));
    float wakeWire = (latWire * 0.62 + wakeGlyphs * 0.92 + scanHalo) * scanWake;

    float outerAura = exp(-ppSq(abs(nx) - 0.80) * 6.5) * exp(-p.y * p.y * 1.35) * (0.24 + uFlashStr * 0.28);
    // Act-2 Warp Digivolution vertical beam pillar & crisp lock-horizon energy flare
    float pillarCore = exp(-ppSq(nx / 0.42)) * (1.0 - smoothstep(0.76, 1.02, abs(p.y))) * uFlashStr * 0.82;
    float pillarHalo = exp(-ppSq(nx / 0.88)) * (0.45 + 0.55 * sin(p.y * 18.0 - uFlowPhase * 4.2) * 0.5 + 0.25) * uFlashStr * 0.36;
    float lockCross = exp(-ppSq((p.y - 0.04) / 0.042)) * exp(-ppSq(nx / 0.96)) * uFlashStr * 0.72;
    float evoBeam = pillarCore + pillarHalo + lockCross;

    float edgeFade = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x))
                   * smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));

    vec3 bgBase = vec3(0.005, 0.009, 0.017) * (1.0 - uOledBlack * 0.78);
    vec3 col = bgBase
      + uPrimary * (netGrid * 0.72 + outerAura + wakeWire * 0.90 + pillarHalo)
      + mix(uPrimary, uCrest, 0.58) * (scanBeam * 1.25 + pillarCore * 0.95)
      + mix(vec3(1.0, 0.98, 0.90), uCrest, 0.42) * lockCross * 0.85;
    float lum = netGrid + wakeWire + scanBeam + outerAura + evoBeam;
    if (uSignal.x>0. && uSignal.w > 0.0001) {
      vec3 force = signalFor(vec2(nx,p.y)*1.24) * uSignal.w;
      col += force;
      lum += max(force.r,max(force.g,force.b))*1.6;
    }
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.58);

    float alpha = clamp((uOledBlack * 0.72 + lum) * edgeFade * uAlpha, 0.0, 0.97);
    if (alpha < 0.005) discard;
    gl_FragColor = mix(vec4(col,alpha),vec4(newSpace,uAlpha),replaceSpace);
  }
`,A=54,at=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uDir;
  uniform float uIsRetro;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    float scrollU = fract(vUv.x * 2.0 + uFlowPhase * 0.11 * uDir);
    float y = vUv.y;

    // Lorentzian optical upper & lower rails
    float topRail = 1.0 / (1.0 + ppSq((y - 0.88) / 0.026));
    float botRail = 1.0 / (1.0 + ppSq((y - 0.12) / 0.026));
    float rails = (topRail + botRail) * 0.78;

    // Procedural 3x5 angular Digicode glyph cells
    float glyphCols = mix(28.0, 20.0, uIsRetro);
    float cellId = floor(scrollU * glyphCols);
    vec2 cellUv = vec2(fract(scrollU * glyphCols), (y - 0.20) / 0.60);
    float inGlyphBand = step(0.0, cellUv.y) * step(cellUv.y, 1.0) * step(0.14, cellUv.x) * step(cellUv.x, 0.86);

    vec2 sub = floor(vec2((cellUv.x - 0.14) / 0.72 * 3.0, cellUv.y * 5.0));
    float bit = step(0.44, hash21(vec2(cellId * 7.3 + sub.x * 1.9, sub.y * 3.1 + uDir * 5.0)));
    // Keep outer strokes continuous so characters read as geometric Digicode runes
    float stroke = bit * inGlyphBand;

    // Traveling data-packet highlight pulse around the ring
    float pulse = 0.55 + 0.45 * sin(vUv.x * 12.56637 - uFlowPhase * 2.8 * uDir);
    float faceAtten = gl_FrontFacing ? 1.0 : 0.34;
    float edgeSoft = smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.92, 1.0, y));

    float shape = clamp(rails + stroke * 0.92, 0.0, 1.2) * pulse * edgeSoft * faceAtten;
    float alpha = clamp(shape * uAlpha, 0.0, 0.92);
    if (alpha < 0.008) discard;

    vec3 col = mix(uPrimary, uCrest, clamp(stroke * 0.52 + pulse * 0.28, 0.0, 1.0));
    col = mix(col, vec3(0.96, 0.99, 1.0), rails * 0.38);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.48);
    gl_FragColor = vec4(col, alpha);
  }
`,lt=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aStyle;

  uniform float uDensityCap;
  uniform float uAllowFg;

  varying vec2 vUv;
  varying float vSeed;
  varying float vStyle;
  varying float vKeep;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vStyle = aStyle;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    vKeep = tierKeep * fgKeep;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,ot=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;

  varying vec2 vUv;
  varying float vSeed;
  varying float vStyle;
  varying float vKeep;

  void main() {
    if (vKeep < 0.01) discard;
    vec2 d = min(vUv, 1.0 - vUv);
    float minD = min(d.x, d.y);

    // Asynchronous digital blink rhythm (duty cycle >= 3.0, zero uniform pulse)
    float wave = sin(uFlowPhase * (3.2 + vSeed * 4.5) + vSeed * 25.0);
    float blink = vStyle > 1.5 ? smoothstep(-0.35, 0.65, wave) : (0.68 + 0.32 * wave);

    float alphaShape = 0.0;
    vec3 col = uPrimary;
    if (vStyle < 0.5) {
      // Big Hero: razor-crisp hollow wireframe cube
      float wire = 1.0 - smoothstep(0.045, 0.095, minD);
      float inner = 0.07;
      alphaShape = wire * 0.94 + inner;
      col = mix(uPrimary, vec3(0.95, 0.99, 1.0), wire * 0.65);
    } else if (vStyle < 1.5) {
      // Medium Data Block: beveled edge + translucent glowing core
      float rim = 1.0 - smoothstep(0.065, 0.145, minD);
      float core = 0.30;
      alphaShape = rim * 0.85 + core;
      col = mix(uPrimary, uCrest, vSeed * 0.65 + rim * 0.35);
    } else {
      // Small Micro-Bit: solid high-luminance pixel spark
      float rim = 1.0 - smoothstep(0.10, 0.24, minD);
      alphaShape = 0.72 + rim * 0.28;
      col = mix(uCrest, vec3(1.0, 0.99, 0.95), 0.55);
    }

    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);
    float alpha = clamp(alphaShape * blink * uAlpha * vKeep, 0.0, 0.95);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class mt{constructor(){i(this,"root",new H);i(this,"bgMesh");i(this,"bgMat");i(this,"ringAMesh");i(this,"ringAMat");i(this,"ringBMesh");i(this,"ringBMat");i(this,"voxelMesh");i(this,"voxelMat");i(this,"dummy",new me);i(this,"seeds",new Float32Array(A));i(this,"styles",new Float32Array(A));i(this,"isFgArr",new Float32Array(A));i(this,"flowPhase",0);i(this,"isRetro",!1);i(this,"matter",new Ye);i(this,"archive",!1);i(this,"radiance",!1);i(this,"charged",!1);i(this,"abyss",!1);i(this,"signal",q.Original);this.root.visible=!1,this.bgMat=new B({vertexShader:E,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:K,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uInflow:this.matter.inflow,uSignal:{value:new V(0,0,0,0)},uOledBlack:{value:.9},uScanY:{value:-1.2},uScanStr:{value:0},uFlashStr:{value:0},uIsRetro:{value:0},uPrimary:{value:new F("#2ED8FF")},uCrest:{value:new F("#FFE082")}}}),this.bgMesh=new T(new ge(1,1),this.bgMat),this.bgMesh.position.z=-.88,this.root.add(this.bgMesh);const e=a=>new B({vertexShader:E,fragmentShader:at,transparent:!0,depthWrite:!1,side:_,blending:j,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDir:{value:a},uIsRetro:{value:0},uPrimary:{value:new F("#2ED8FF")},uCrest:{value:new F("#FFE082")}}});this.ringAMat=e(1),this.ringAMesh=new T(new G(1.18,1.18,.22,48,1,!0),this.ringAMat),this.ringAMesh.position.set(0,.22,-1.16),this.ringAMesh.rotation.set(.26,0,-.22),this.ringBMat=e(-1),this.ringBMesh=new T(new G(1.36,1.36,.16,48,1,!0),this.ringBMat),this.ringBMesh.position.set(0,.18,-1.54),this.ringBMesh.rotation.set(-.22,0,.24),this.root.add(this.ringAMesh,this.ringBMesh);const t=new be(1,1,1),o=new Float32Array(A);for(let a=0;a<A;a++)this.seeds[a]=we(a+31),o[a]=a/Math.max(1,A-1),this.styles[a]=a<10?0:a<32?1:2,this.isFgArr[a]=a>=42?1:0;t.setAttribute("aSeed",new I(this.seeds,1)),t.setAttribute("aTierRank",new I(o,1)),t.setAttribute("aIsFg",new I(this.isFgArr,1)),t.setAttribute("aStyle",new I(this.styles,1)),this.voxelMat=new B({vertexShader:lt,fragmentShader:ot,transparent:!0,depthWrite:!1,blending:j,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1},uPrimary:{value:new F("#2ED8FF")},uCrest:{value:new F("#FFE082")}}}),this.voxelMesh=new ye(t,this.voxelMat,A),this.voxelMesh.frustumCulled=!1,this.root.add(this.voxelMesh,this.matter.root)}setPaletteFromHint(e="",t="current"){this.archive=t==="v72";const o=xe(e);this.signal=Ae(e),this.radiance=this.signal===q.Oracle&&!this.archive&&t!=="v73",this.abyss=t==="current"&&this.signal===q.Undertow,this.charged=(t==="current"||t==="v75")&&this.signal>=q.Undertow&&this.signal<=q.Armament,this.isRetro=o.isRetro;const a=[this.bgMat,this.ringAMat,this.ringBMat,this.voxelMat];for(const r of a)r.uniforms.uPrimary.value.set(o.primary),r.uniforms.uCrest.value.set(o.crest);this.bgMat.uniforms.uIsRetro.value=o.isRetro?1:0,this.ringAMat.uniforms.uIsRetro.value=o.isRetro?1:0,this.ringBMat.uniforms.uIsRetro.value=o.isRetro?1:0}resetSubLayers(){this.matter.root.visible=!1,this.matter.inflow.value.set(0,0,0,0),this.bgMat.uniforms.uSignal.value.set(0,0,0,0),this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uScanStr.value=0,this.bgMat.uniforms.uFlashStr.value=0,this.ringAMat.uniforms.uAlpha.value=0,this.ringBMat.uniforms.uAlpha.value=0,this.voxelMat.uniforms.uAlpha.value=0}trigger(e,t,o){this.flowPhase=o*.35,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.88:.7,this.voxelMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.3,this.voxelMat.uniforms.uAllowFg.value=e===4?1:0,this.ringAMesh.visible=!this.signal,this.ringBMesh.visible=!this.signal&&e>=3,this.voxelMesh.visible=!this.signal||this.archive,this.voxelMesh.count=A}update(e){if(!this.root.visible)return;const t=Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend);if(t<=.004){this.resetSubLayers();return}const o=Math.min(e.dt,.05),a=e.level===4,r=a?k.clamp(e.age/.8,0,1):1,c=a?.76:.14,n=k.clamp((e.age-c)/.44,0,1),s=Math.pow(1-k.clamp(e.age/(a?1.25:.75),0,1),2.2)*2.1;this.flowPhase+=o*(.85+s);const f=k.clamp(t/.22,0,1),x=Math.max(2.4,e.visHalfW*2.48),g=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(x,g,1),this.bgMat.uniforms.uAspect.value=x/Math.max(.01,g),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=f*(a?.96:e.level===3?.88:.74);const h=r*(.86+.14*r);this.bgMat.uniforms.uScanY.value=k.lerp(-1.12,1.18,h);const v=a&&r<1?Math.sin(Math.pow(r,.85)*Math.PI):0;this.bgMat.uniforms.uScanStr.value=v*1.28;const y=n>0&&n<1?Math.sin(n*Math.PI)*(1-n*.35):0;if(this.bgMat.uniforms.uFlashStr.value=y*(a?1.22:e.level===3?.78:.38),this.signal){const b=Math.max(0,e.age-(a?.68:0)),u=k.smoothstep(b,0,.16);if(!this.archive){this.bgMat.uniforms.uFlashStr.value*=.12;const R=(a?1.21:e.level===3?.86:.77)*(1-.32*e.breathBlend);this.bgMat.uniforms.uSignal.value.set(this.abyss?-9:this.radiance?-5:-this.signal-(this.charged?5:0),e.level,b,u*R),this.matter.update(e,this.signal,b,u,t,this.radiance,this.charged,this.abyss);return}const w=e.level===2?.92:a?1.46:1.15,P=Math.max(t,e.breathBlend*(a?.61:.49));this.bgMat.uniforms.uSignal.value.set(this.signal,e.level,b,w*u*P),this.bgMat.uniforms.uFlashStr.value*=.31,this.voxelMat.uniforms.uFlowPhase.value=this.flowPhase,this.voxelMat.uniforms.uAlpha.value=u*P*(a?.89:.79),Me(this.voxelMesh,this.dummy,this.seeds,this.signal,b,e);return}const m=a?k.clamp((e.age-.64)/.36,0,1):k.clamp(e.age/.36,0,1),d=.72+.28*(1-Math.pow(1-m,3.6)),p=Math.min(1.06,e.visHalfW*.88/1.36)*d,M=a?.24+.76*m:1;this.ringAMesh.scale.set(p,p,p*.12),this.ringAMesh.rotation.set(.26,0,-.22+Math.sin(this.flowPhase*.35)*.05),this.ringAMat.uniforms.uFlowPhase.value=this.flowPhase*1.25,this.ringAMat.uniforms.uAlpha.value=t*M*(a?.96:e.level===3?.78:.5),this.ringBMesh.visible&&(this.ringBMesh.scale.set(p*1.02,p*1.02,p*.12),this.ringBMesh.rotation.set(-.22,0,.24-Math.sin(this.flowPhase*.28)*.05),this.ringBMat.uniforms.uFlowPhase.value=this.flowPhase,this.ringBMat.uniforms.uAlpha.value=t*M*(a?.78:.56)),this.voxelMat.uniforms.uFlowPhase.value=this.flowPhase,this.voxelMat.uniforms.uAlpha.value=t*(e.level===4?.95:e.level===3?.82:.64);const S=Math.max(1.05,e.visHalfW*.98),C=this.isRetro?1.18:1;for(let b=0;b<A;b++){const u=this.seeds[b],w=this.styles[b],P=this.isFgArr[b]>.5,R=b%2===0?-1:1,ae=w<.5?.16:w<1.5?.26:.34,U=(this.flowPhase*(ae+u*.14)+u*4.7)%1,le=k.lerp(-2.35,2.35,U),oe=Math.sin(U*Math.PI*2+u*6.28)*.14,se=w<.5?.66+u*.28:P?.82+u*.2:.48+u*.52,ie=R*(se+oe)*S,re=P?.58:w<.5?-.52:-.44+(u-.5)*.34,ne=(w<.5?.125+u*.055:w<1.5?.058+u*.036:.026+u*.02)*C,W=Math.floor(this.flowPhase*(1.4+u*1.2)+u*8)*(Math.PI*.5),ce=w<.5?W*.5:this.flowPhase*.85+u*6.28,fe=w<.5?W:this.flowPhase*1.15*R;this.dummy.position.set(ie,le,re),this.dummy.rotation.set(ce,fe,0),this.dummy.scale.setScalar(ne),this.dummy.updateMatrix(),this.voxelMesh.setMatrixAt(b,this.dummy.matrix)}this.voxelMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.matter.dispose(),[this.bgMesh,this.ringAMesh,this.ringBMesh,this.voxelMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.ringAMat,this.ringBMat,this.voxelMat].forEach(e=>e.dispose())}}export{mt as DigivolutionVfx};
