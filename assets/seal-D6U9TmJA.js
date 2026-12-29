import{r as t}from"./optics-CgmjAFoE.js";import"./particles-DPyuo4lO.js";import"./clock-DEk_NfTe.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const a=` // The cut exposes the cross section, then the curled bevel, then intact enamel.
 // Put the incisions in object space so that they move with the shell.
 vec3 plate(vec2 n,float side,float r,float x,float t,float key,float lit,float gleam,float flare){
   vec2 q=n*r+key;
   vec4 grain=dTap(q*429.);
   vec4 stone=inkCloud(q*39.);
   vec4 vein=dTap(q*157.+stone.xy*1.15);
   float angle=n.x*n.y+.29*n.y;
   float g=grain.x-.5;
   float mica=stone.z+.21*(stone.x-.5)+.062*g;
   float inset=r+.00013*g+.00018*(vein.y-.5);
   float c1=inset-.255+.008*n.x;
   float c2=inset-.159-.004*n.y;
   float mould=mix(c2,c1,step(0.,side));
   float line=dLobe((mould-.004)*351.)+.39*dLobe((mould+.002)*1100.);
   float normal=.33*angle+(.47-mica)*.133+.014*g+.041*(vein.z-.5);
   float sheen=.36+.64*dLobe((normal+.12*sin(t*.72+key)) * 8.);
   float reflection=dLobe(13.*(normal+.25*n.x-.113*sin(.48*t)));
   vec3 c=vec3(.009,.009,.022)+vec3(.066,.080,.116)*(.21+.55*stone.x+.26*vein.y+.11*g)*(.49+reflection);
   c+=vec3(.159,.117,.143)*dLobe(17.*(mica-.53))*.22*sheen;
   c+=mix(vec3(.16,.093,.072),brass,reflection*.71)*line*(.07+.57*sheen*sheen+.11*g)*(.24+.78*reflection);
   c+=brass*dLobe(1303.*(mould-.006))*(.03+.29*sheen)*(.13+reflection);
   float d=x+.00124*(vein.x-.5)+.00059*g;
   float chip=stone.y+.29*(vein.b-.5)+.085*g;
   float wide=.0015+.012*chip*chip;
   float k=d/wide;
   float bevel=(chip-.49)*1.55+.33*g+.46*(vein.r-.5)+.75*(k-.85);
   float edge=dFall(.79,1.14,k);
   float spec=dLobe(6.4*(bevel-.21*sin(1.35*t+3.*n.x)+.14*angle));
   float gold=.071+.73*spec+.19*gleam+.26*g+.17*stone.r;
   vec3 alloyEdge=mix(vec3(.27,.095,.034),brass,gold)*gold+pearl*spec*(.49+gleam);
   c=mix(c,alloyEdge,edge);
   float inner=dFall(.00068,.0016,d);
   c=mix(c,(.086+lit*(.38+.38*gleam+.37*vein.z))*mix(dawn,pearl,.52+.34*grain.y),inner);
   c+=brass*(.13*gleam+.091*lit)*dLobe(d*60.)*(.7+.39*g);
   c+=mix(petrol,ice,reflection)*lit*(.022+.15*reflection+.032*g)*dLobe(d*24.);
   c+=brass*lit*flare*dLobe(d*31.)*.18;
   return c;
 }`,o=` // A dark reservoir with a living contact between the jets. The opening
 // occludes the deep current; the bright, secondary spray spills over the rim.
 vec3 reservoir(vec2 p,float r,float transit,float flow,float over,float spark,float key){
   vec2 q=spin2(.138*flow+2.9*r)*p*vec2(1.,1.46);
   vec4 warp=inkCloud(9.4*q+vec2(2.67*key,flow*.23));
   q+=.091*(warp.rg-.5);
   vec4 smoke=inkCloud(24.*q+vec2(.12*flow,1.56*key-.67*flow)+warp.zw*.76);
   vec4 wisps=dTap(q*96.+smoke.br*1.7);
   float v=r+.083*(warp.x-.5)+.046*(smoke.y-.5)+.011*(wisps.x-.5);
   float mist=.42*warp.g+.34*smoke.x+.21*wisps.b;
   float depth=smoothstep(.36,.734,mist);
   float seam=dLobe((v-.003)*72.);
   float filaments=.71*dLobe(715.*(v+.008))+.93*dLobe(375.*(v-.004));
   float lightning=smoothstep(.34,.74,smoke.z+.37*(wisps.g-.5));
   float hot=(.18+.78*transit+.14*over)*smoothstep(.20,.81,warp.y+.63*(smoke.z-.5));
   vec3 c=mix(vec3(.006,.004,.022),vec3(.115,.093,.326),depth);
   c+=vec3(.016,.293,.361)*depth*(.42+.52*over);
   c+=petrol*(.13+.73*depth)*seam;
   c+=vec3(.093,1.,.892)*(.13+hot*1.96)*(.25+.94*lightning)*(seam+filaments);
   c+=pearl*(.84*seam*hot+.68*filaments)*lightning;
   c+=mix(ice,pearl,.68)*spark*(.33+.64*seam);
   c+=vec3(.69,1.,.97)*(1.74*dDust(q,74.,flow*3.73,.129)+1.53*motes(q*28.,1.28,.38,flow*2.76))*(.87+.68*over);
   c+=brass*dDust(q,37.,flow*1.46,.118)*1.42;
   return c;
 }`,l=` // The luminous gas and fine edge rays share the actual exit points.
 // 2D projection of a fan of gas expanding in depth towards the lens.
 vec3 escape(vec2 a,float r,float dt,float transit,float t,float key,float top,float hi,float burst,float snap){
   float age=max(0.,dt);
   float rush=1.-exp2(-age*3.26);
   float d=a.y;
   float spin=key*5.+top*3.6;
   float w=.034+.038*hi+.027*burst+.022*transit;
   float shift=.041*sin(t*.79+spin)+.021*sin(t*1.12+spin*1.84);
   float x=a.x-shift;
   float push=.27*rush+.047*t+.022*hi*t;
   float slope=sin(1.2*t+spin)*.55;
   float fan=1.+3.8*d;
   vec2 u0=vec2((x-d*slope)/max(.67,fan),d-push);
   vec4 fog=inkCloud(u0*vec2(18.,8.)+key*17.);
   u0.x+=.085*(fog.r-.5)*(.65+2.3*d);
   vec4 vapour=inkCloud(u0*vec2(31.,12.)+fog.yz*1.14);
   float stream= u0.x+.064*(vapour.b-.5)+.031*(fog.a-.5);
   float plume=dLobe(stream/w);
   float swirl=.54*vapour.x+.31*fog.y+.15*vapour.w;
   float density=smoothstep(.29,.75,swirl);
   float film=.042*sin(33.*stream+spin+1.2*t)+.081*(vapour.r-.5)+.08*(fog.b-.5);
   float lace=dLobe((film+.015)*99.)*.61+dLobe((film+.008)*193.)*.33;
   float fade=smoothstep(-.059,-.008,r)*dFall(.01,.15,d);
   float hold=(.43+.57*top)*(.34+.66*transit);
   float light=(.41+.38*hi)*hold+burst*(.76+.65*hi);
   vec3 c=mix(vec3(.038,.19,.49),vec3(.147,1.192,.972),density)*plume*(.18+.83*density+lace);
   c+=ice*plume*density*lace;
   vec4 rays=dTap(vec2((x-.23*d*slope)/max(.56,1.+d*6.)*147.,key*4.+t*.36));
   float streak=plume*dLobe((d-.02)*7.)*smoothstep(.31,.88,rays.x+.4*(rays.b-.5));
   c+=vec3(.47,.697,.703)*streak*(.27+.34*hi)*(.68+.32*density);
   c*=fade*light;
   float point=(.21+.76*transit)*(.25+.55*hi+.83*burst);
   c+=ice*dSpot(vec2(stream*25.,r*56.))*point;
   c+=pearl*glint(vec2(x,r*1.67),.029+.018*hi)*point;
   return c*snap;
 }`,s=` // Split gold on the brittle crest. Work on a continuous diamond projection
 // of the normal, with a whole number of cells around the seam. Every chip
 // has its own launch impulse, spin and drag. Ends never wrap into the shot.
 vec3 flakes(vec2 n,float r,float count,float dt,float key,float turn,float big){
   float u=1.-n.y/(abs(n.x)+abs(n.y)+.00001);
   float time=max(dt,0.);
   float sector=(n.x<0.?4.-u:u)*count*.25;
   float kick=1.-exp2(-time*2.72);
   float cell=sector+turn*kick*(1.28+1.67*big);
   vec4 v=texture2D(uNoise,(vec2(mod(floor(cell),count),floor(key*203.)+4.*big)+.5)/256.);
   float x=fract(cell)-.50-.41*(v.x-.5);
   float flight=max(.0,time-.115*v.y-.035);
   float d=1.-exp2(-flight*(2.31+.63*v.x));
   float off=.004+(.051+.12*v.b)*d+.021*big*d-.044*flight*flight*n.y;
   float y=r-off;
   float size=.00072+.00132*v.y+.0012*big;
   float stretch=.82+.58*big;
   vec2 q=vec2(x*(1.21/count),y*1.45);
   float angle=turn*(v.g*17.+v.a*6.+d*5.4+time*1.23);
   vec2 z=spin2(angle)*q/size;
   float lit=.27+.73*dLobe(4.*sin(angle*.69+v.a*17.));
   z.y+=.21*z.x*z.x*(v.b-.5);
   z/=vec2(stretch,.25+.44*lit);
   float shape=dSpot(z*1.19)+.38*dSpot(z*vec2(.62,2.1));
   float bloom=dSpot(q/(size*2.46));
   float weight=smoothstep(.025,.16,flight)*dFall(.58+v.b*.18,1.28+.43*v.x,flight);
   vec3 c=(mix(dawn,pearl,.63*lit)*shape*3.+brass*bloom*.29)*(.32+1.24*lit);
   return c*weight*dFall(.31,.48,abs(fract(cell)-.5));
 }`,i=` // A radiating pressure front passes across the *outside* of the split.
 // The leading kick and trailing slip stop at different distances.
 vec3 corona(vec2 n,float r,float dt,float key,float turn,float hi,float t,float tide,float face){
   float u=1.-n.y/(abs(n.x)+abs(n.y)+.00001);
   float arc= (n.x<0.?4.-u:u);
   float age=max(.0,dt-.053*abs(n.x));
   float lift=1.-exp2(-age*3.17);
   float travel=r-.097*lift;
   float light=strike(age-.247,.237,.671);
   float bump=dTap(29.*n+key).b;
   float s=travel+.0073*(bump-.5);
   float hot=.78+.77*hi;
   vec3 c=vec3(.0);
   if(age<1.96){
     float sheen=dLobe(68.*s)*.29+dLobe(376.*s)*.52;
     c+=mix(vec3(.24,.102,.039),brass,bump)*light*sheen*hot;
     c+=flakes(n,r,96.,age,key,turn,.0)*hot;
     if(hi>.5)c+=flakes(n,r,48.,age,key,-turn,1.);
     vec2 w=vec2(arc*39.+turn*lift*1.7,travel*31.);
     c+=ice*motes(w,2.36,.37,t*3.)*dLobe(s*17.)*light;
   }
   if(hi>.5){
     // Low, asymmetric residual venting carries away gold dust. The
     // exact source moves with the torn lip, independent of the deep tide.
     float fire=smoothstep(.15,.97,age)*dLobe((face-.029)*31.)*smoothstep(.003,.032,r);
     vec2 wind=n*(r+.21);
     wind=spin2(turn*t*.08)*wind;
     c+=(pearl*dDust(wind*vec2(1.,1.25),42.,t*2.4,.082)+
       brass*motes(vec2(arc*25.+t*.63*turn,r*27.-t*.82),1.31,.5,t*2.66))*fire*(.33+tide);
   }
   return c;
 }`,r=e=>`   // Leave room for narrow screens. The radial component here is the
   // rest coordinate of the lip, not a horizontal or vertical clip.
   float span=clamp(uAspect/.463,.908,1.12);
   vec2 p=a/vec2(span,${e});
   float radius=length(p);
   // The inner cap is usually behind the card. The exterior incurs the
   // material cost only where it can affect the shell and the torn edge.
   vec3 cap=vec3(.017,.014,.028)+vec3(.018,.021,.033)*dLobe(radius*8.);
   if(radius<.121)return cap;
   vec2 n=p/max(.0001,radius);
   float polar=abs(n.y);
   float phase=n.x*n.y*turn;
   float lateral=abs(n.x);
   float up=smoothstep(-.44,.49,n.y);
   vec2 bed=n+vec2(7.21*alt,19.3*key);
   vec4 fault=dTap(4.17*bed);
   vec4 chisel=dTap(13.43*bed);
   vec4 split=dTap(44.6*bed);
   vec4 grit=dTap(157.*bed);
   float profile=.023*(fault.x-.5)+.010*(chisel.x-.5)+.0033*(split.x-.5)+.0014*(grit.x-.5);
   float origin=.206+.022*(key-.5)*n.x+.019*phase+.005*up+profile;
   float strength=polar*polar;
   // The pressure builds at the poles. Both ends shear on the same beat.
   float lead=(.146+.047*fault.y)*lateral*lateral;
   float delay=dt-lead;
   float tension=smoothstep(-.87,-.049,delay)*dFall(.0,.165,delay);
   float compress=tension*(1.-.32*strike(dt+.09,.13,.075));
   float swell=smoothstep(-.57,-.075,delay)*dFall(.0,.18,delay);
   float roll=.009*compress*(.24+.76*strength)+.005*swell*dLobe(n.x*3.4);
   float local=max(0.,delay);
   float snap=1.-exp2(-local*(14.+up*5.));
   float burst=strike(delay-.12,.145,.729+.163*hi);
   float jolt=strike(delay-.037,.079,.235+.061*hi);
   float after=strike(delay-.52,.29,.87);
   float flow=t*.67+.83*(1.-exp2(-2.38*max(0.,dt)))+.35*hi*smoothstep(.04,1.06,dt);
   float echo=sin(t*1.61+phase*4.+alt*6.+n.y*2.9)*.5+.5;
   vec2 dir=vec2(sin(flow*.94+key*6.),cos(flow*.94+key*6.));
   float beacon=dSpot((n-dir)*2.54)+.76*dSpot((n+dir)*2.02);
   float gleam=dLobe(3.9*(sin(t*1.16+4.*phase+1.8*n.x)+.57*n.y))*.57;
   float life=f*smoothstep(.58,1.82,dt);
   float tide=life*(.59*beacon+.54*echo+.22*gleam);
   float leak=.0018*compress*(.24+.76*fault.x);
   float lock=smoothstep(-.52,-.12,delay)*dFall(.0,.077,delay);
   float gather=dLobe((lateral-.83*(1.-swell))*8.)*strike(dt+.084,.499,.139);
   float stress=.71+.33*fault.z+.2*n.y*turn*n.x;
   float open=snap*(.009+.011*f+.009*hi+(.005+.015*hi)*burst+.005*tide)*stress;
   // A second skin gives way only under the T4 shock. The larger lip
   // recoils after the break and comes to rest further from its seat.
   float peel=hi*(1.-exp2(-max(.0,delay-.122-.043*fault.g)*6.2));
   float evert=peel*(.004+.013*after)*(.42+fault.g);
   open*=.41+.59*strength;
   open*=.79+.39*chisel.g+.06*split.b;
   open+=snap*(.006+.004*hi)*(.37+.63*strength)*(fault.a-.35);
   float r=radius-origin-roll;
   float side=r>=0.?1.:-1.;
   float width=open*(1.+side*(.091*up+.097*phase)) + leak;
   width+=evert*(.53+side*.46)*(.36+.64*strength);
   float face=abs(r)-width;
   float heat=.13*compress+compress*compress*.49+.77*snap+.53*burst+.29*tide;
   float visibility=smoothstep(.121,.151,radius);
   float focus=(.58+.42*polar)*(.65+.35*up);
   float focus2=mix(smoothstep(-.13,.48,n.y),1.,f);
   vec3 c=vec3(0.);
   if(face>-.0012){
     c=plate(n,side,radius-side*width-roll,abs(face),t,key,heat,gleam*heat+tide,burst);
     c*=.24+.76*max(smoothstep(-.69,-.07,delay),snap);
   }
   if(face<.0012){
     vec3 light=reservoir(p,r+.77*profile,tide,flow,hi,jolt,key);
     light*=.22+.78*smoothstep(.0,.008,-face);
     light+=vec3(.045,.29,.36)*dLobe(face*243.)*heat;
     light*=sat(.09+snap);
     c=mix(light,c,smoothstep(-.0012,.0012,face));
   }
   float centre=dLobe(r*29.)*focus;
   float penumbra=dLobe(face*92.);
   c+=brass*compress*(.16*penumbra+.59*dLobe(r*178.))*(.47+.7*fault.x);
   c+=mix(brass,ice,snap)*centre*(.039+.17*burst+.09*tide)*heat;
   c+=ice*penumbra*(.025+.049*tide)*snap;
   c+=pearl*dLobe(47.*r)*jolt*focus*(.21+.27*f+.55*hi);
   c+=brass*glint(vec2(a.x*.51,r*3.6),.014)*strike(dt+.091,.28,.12);
   c+=mix(brass,pearl,.62*gather)*dLobe(48.*r)*(.37*lock*dLobe(a.x*15.)+.49*gather);
   c+=pearl*(.31*lock+.56*gather)*dLobe(330.*r)*(.47+.49*chisel.g);
   if(life>0.){
     // A wandering hot spot reaches the bevel. Individual grains kindle
     // before the next eddy diverts the vent, without a full-screen pulse.
     float ember=beacon*(.34+.92*echo)*life;
     float rim=smoothstep(-.003,.002,r)*dLobe(face*61.);
     float filament=smoothstep(.43,.83,.36*chisel.b+.44*split.a+.2*grit.y);
     c+=rim*ember*(.21+filament)*brass;
     c+=dLobe(26.*face)*ember*mix(vec3(.11,.034,.026),vec3(.25,.076,.021),filament);
   }
   if(f>.5 && dt>0. && radius>.145 && (hi>.5 || dt<2.04))c+=corona(n,r,dt,key,turn,hi,t,tide,face);
   if(abs(a.y)>.212 && dt>0. && f>.5){
     vec2 g=vec2(a.x*turn,abs(a.y)-.37);
     c+=escape(g,r,dt,tide,t,key,up,hi,burst,snap)*smoothstep(.225,.298,abs(a.y));
   }
   c*=focus2;
   c+=drift(a,vec2(.006*turn,.021),t,pearl,.51*heat+.56*tide)*focus2;
   return mix(cap,c,visibility);`,h=`
 ${t}
 const vec3 pearl=vec3(1.12,1.079,1.),brass=vec3(1.18,.669,.261);
 const vec3 ice=vec3(.284,1.064,1.23);
 const vec3 petrol=vec3(.026,.54,.72);
 const vec3 dawn=vec3(1.24,.553,.129);

${a}

${o}
${l}
${s}
${i}
 vec3 renderScene(vec2 uv){
   float t=uAge,f=step(2.5,uTier),hi=step(3.5,uTier);
   float key=fract(23.71*uSeed),alt=fract(uSeed*47.3);
   float dt=t-(.62+.37*f+.17*hi);
   float turn=mix(-1.,1.,step(.48,key));
   vec2 a=vec2((uv.x-.5)*uAspect,uv.y-.516);
${r("1.785")}
 }
`;export{h as unseal};
