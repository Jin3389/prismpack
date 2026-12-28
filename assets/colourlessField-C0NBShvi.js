var b=Object.defineProperty;var y=(t,e,a)=>e in t?b(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var l=(t,e,a)=>y(t,typeof e!="symbol"?e+"":e,a);import{Field as k}from"./field-BFeY3e8l.js";import{r as m}from"./optics-3n-PN87n.js";import{M as x}from"./three-CmCihHPk.js";import{f as w}from"./Museum-SHMq8c8v.js";import"./stage-DIzfYL39.js";import"./optics-CUrS9JAq.js";import"./heat-D0didjbR.js";import"./inheritance-qS7xgs47.js";import"./leaf-Dqvap5nD.js";import"./CardMesh-BKvORzKi.js";import"./index-CrnFIstF.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-CHoE5T08.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./ProofRedraw-DtKgzPQi.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./ink-CA2BgJmN.js";const L=`
${m}
`,z=`const vec3 pearl=vec3(1.08,1.00,.961);
const vec3 umbra=vec3(.008,.006,.023);
const vec3 azure=vec3(.245,.553,.82);
const vec3 iris=vec3(.594,.378,.806);
const vec3 clay=vec3(1.12,.723,.465);

`,T=`// Advected layers have independent depth, not independent trajectories.
// Feed all three the coordinates already displaced by the same force.
vec3 breakers(vec3 sky,vec2 p,float t,float key,float lift,float crest,Spell s){
 float side=smoothstep(.32,.66,p.y);
 float near=1.-side;
 float travel=.033*t+.095*lift;
 float crossing=sin(key+9.3*p.x-1.02*t);
 float base=.047+.044*sin(8.7*p.x+key+.59*t)+.11*p.x;
 float fringe=.945-.021*sin(12.*p.x+key-.46*t)-.069*p.x;
 float strength=(.32+.48*s.high+.39*crest)*smoothstep(.05,.74,t);
 float altitude=mix(p.y-base,fringe-p.y,side);
 float shear=sin(9.4*p.y+key-.47*t);
 // The slower, cooler, distant fold is partly hidden as the crest rises.
 vec2 q=vec2(p.x+.022*shear-.19*altitude,altitude);
 vec4 far0=dTap(spin2(.53)*(q*vec2(7.1,12.1)+vec2(key+.139*t,-.21*t)));
 vec4 cut=dTap(spin2(-.77)*(q*vec2(19.,24.)-vec2(.41*t,.28*t))+far0.zy);
 float lip=altitude-.071+.022*crossing+.068*(far0.z-.5)+.015*(cut.y-.5);
 float rim=dLobe(lip*101.);
 float pool=dLobe((lip+.017)*24.);
 vec3 deep=mix(azure,iris,far0.r);
 float scatter=.23+.77*smoothstep(.1,.83,cut.a);
 sky*=1.-pool*.48*strength;
 sky+=mix(deep,pearl,.24)*(rim*.84+pool*.26)*strength*scatter;
 if(s.high<.5)return sky;

 // Roll hot sediment over the lip. Successive octaves change the flow
 // direction instead of punching holes through a thin displaced line.
 float pressure=crest*(.21+.79*near);
 float gust=.014*sin(10.*p.x+key+.86*t)+.022*pressure;
 float height=altitude-gust;
 vec2 current=vec2(q.x-.32*height+.031*crossing,height);
 current.x+=.024*sin(height*31.+p.x*12.+key-.51*t);
 vec2 a=vec2(current.x+.27*travel,current.y-travel);
 vec4 swell=dTap(spin2(.85)*(a*vec2(7.4,7.8))+key);
 vec2 curl=vec2(swell.y-swell.w,swell.x-swell.z);
 vec4 roll=dTap(spin2(-.64)*(a*vec2(17.,14.))+1.34*curl+vec2(.074*t,.03*t));
 vec2 whirl=vec2(roll.z-roll.r,roll.y-roll.w);
 vec4 fleck=dTap(spin2(.33)*(a*vec2(43.,32.))+1.62*curl+1.27*whirl);
 vec4 grain=dTap(spin2(-1.09)*(a*vec2(96.,77.))+1.87*curl+2.0*whirl+.91*fleck.rg);
 float depth=.52*swell.z+.27*roll.x+.145*fleck.b+.065*grain.r;
 float thickness=.065+.029*pressure+.032*near;
 float dy=height+.04*(swell.y-.5)+.023*(roll.w-.5);
 float body=depth-.42-.33*abs(dy)/thickness;
 float mist=dLobe((dy-.02)*11.)*(.28+.72*roll.a);
 float light=dLobe((body-.075)*9.)*(.23+.53*grain.r+.53*fleck.g);
 float glare=dLobe((body-.067)*33.)*smoothstep(.37,.79,roll.w)*(.13+.87*grain.y);
 float smoke=smoothstep(-.15,.19,body);
 float curlLight=smoothstep(.3,.78,roll.b+.23*curl.x);
 float field=dFall(.12,.24,height)*smoothstep(-.17,-.061,height);
 float nearPower=field*strength*mix(.57,1.,near);
 vec3 mineral=mix(deep,mix(clay,pearl,roll.a),.35+.58*near);
 vec3 chamber=mix(umbra,deep*.12,swell.g);
 sky=mix(sky,chamber,clamp(nearPower*smoke*.89,.0,.91));
 sky+=nearPower*(mineral*(.29*light+.47*glare+.31*smoke*curlLight)+deep*mist*.24);
 // Clusters detach from the crest on the same local gust. Coarser
 // particles travel slower than the bright dust behind them.
 vec2 trail=vec2(current.x-.018*shear,current.y-.069*t-.18*lift);
 float grit=motes(spin2(.49)*(trail*vec2(88.,66.))+key,1.21,.34,t);
 float backscatter=mist*(.19+light)+smoke*.54;
 sky+=nearPower*mix(pearl,mineral,.33)*(grit*backscatter*(.83+.45*crest)+.29*glare*light);
 if(p.y<.34){
   vec2 floorFlow=vec2(p.x+.018*sin(p.y*20.+key-.61*t),p.y-.037*t-.116*lift);
   float outOfFocus=motes(spin2(-.47)*floorFlow*9.3+key,1.36,.32,t*.83);
   sky+=mix(clay,pearl,.44)*(.38+.28*crest)*outOfFocus*dFall(.11,.33,p.y);
 }
 return sky;
}

`,q=`vec3 strata(vec2 p,float t,float key,float lift,float power,float crest,Spell s){
 float x=p.x;
 float side=smoothstep(.30,.70,p.y);

 float converge=1.-smoothstep(.20,.34,abs(p.y-.5));
 power*=mix(.44,.68,side)*(1.-converge*.61);
 float nearRidge=.103+.028*sin(10.*x+2.2*key-.32*t)-.145*x;
 float farRidge=.876+.033*sin(10.7*x+key+.35*t)+.094*x;

 // Interpolate signed distances only. Mixing ridge positions before
 // the distance calculation would fold the two bright lips back into the middle.
 vec2 q=vec2(x,mix(nearRidge-p.y,p.y-farRidge,side));
 q.y+=.019*sin(16.*x- .72*t+3.*q.y+key)*lift;
 // Curvature stays in the long waves. Fine noise scatters radiance
 // along each wave, never moves a pixel across a sharp highlight.
 vec2 wind=vec2(.038*t+key,.039*t);
 vec2 track=vec2(x+.13*q.y,q.y);
 vec4 a=dTap(spin2(.54)*(track*vec2(4.5,7.3)-wind));
 vec4 b=dTap(spin2(-.82)*(track*vec2(8.,13.)-wind*1.61)+1.13*a.wz);
 float crest0=.013*sin(14.2*x+.57*t+key)+.008*sin(22.7*x+1.7*key-.39*t);
 float crush=crest0+.057*(a.y-.5)+.018*(b.z-.5);
 crush+=s.full*.014*sin(21.*x+4.3*b.y+key-.54*t);
 float fold=q.y+crush;
 vec2 silt=vec2(x+.23*fold-.036*t,fold);
 vec4 g=dTap(spin2(.7)*(silt*vec2(13.,61.))+1.21*b.xy);
 vec4 f=dTap(spin2(-.43)*(silt*vec2(38.,163.))+1.05*g.zw+.85*a.xz);
 float cloud=.59*a.w+.27*b.g+.14*g.z;
 float fog=dLobe(fold*13.);
 float ash=dLobe(fold*37.);
 float hot=dLobe(fold*146.)+.58*dLobe((fold+.009+.012*(b.a-.5))*284.);
 float under=fold-.029-.018*sin(12.5*x+key+.69*t)-.025*(a.z-.5);
 float steep=dLobe(under*74.);
 float sky=dLobe((fold+.093)*10.);
 vec3 tint=mix(azure,iris,smoothstep(.28,.74,a.b+.14*b.z));
 vec3 rim=mix(tint,mix(clay,pearl,b.g),smoothstep(.28,.72,cloud));
 float bright=.56+.52*g.b+.17*f.a;
 float band=smoothstep(.24,.74,a.x+.26*(b.y-.5));
 vec3 c=mix(umbra,vec3(.031,.049,.116),cloud*cloud);
 c+=tint*(.07+.26*fog+.16*sky)*cloud*cloud*(.77+.58*power);
 c+=rim*bright*(.14*fog*cloud+.26*ash+.19*steep)*(.3+band)*power;
 c+=mix(rim,pearl,.46)*hot*bright*(.13+.77*band)*power;
 // Diffuse plumes flow away from the receding edge. Their roots keep
 // the folds' actual position, even when the two banks slip out of phase.
 if(s.full>.0){
   vec2 u=vec2(q.x-.42*q.y-.012*sin(30.*q.y+t+key)+.024*(a.x-.5),fold);
   vec4 fibre=dTap(spin2(.61)*(u*vec2(53.,8.3)+vec2(key-.44*t,-.217*t))+.41*b.zw);
   vec4 mic=dTap(spin2(-.44)*(u*vec2(168.,15.)+vec2(key-1.43*t,-.411*t))+.52*fibre.rb);
   float thread=(fibre.z*.78+mic.y*.22);
   float curtain=dLobe((fold+.046)*13.)*dFall(-.006,.023,fold)*(.24+band)*(.16+.77*side);
   c+=tint*curtain*(.18+.61*crest+.16*s.high)*thread*thread;
   c+=rim*curtain*smoothstep(.66,.91,thread)*(.15+.71*crest);
   float fibres=dLobe((under+.006)*49.)*g.g+.4*ash;
   c+=rim*fibres*power*(.15+.17*f.x+.12*mic.x*mic.x);
   c+=rim*power*steep*mic.z*.26;
   // Denser trailing folds partially eclipse the far curtain.
   float lifted=fold+.037+.031*sin(11.2*x+key-.78*t)+.031*(a.x-.5)+.014*(b.x-.5);
   float brightEdge=dLobe(lifted*153.);
   float sheet=dLobe((lifted-.014)*48.);
   float face=sheet*power*mic.w*.56;
   c*=1.-.51*face;
   c+=tint*face*(.41+.53*thread);
   c+=mix(iris,pearl,fibre.r)*brightEdge*power*(.06+.62*thread)*band;
   c=breakers(c,p,t,key,lift,crest,s);
 }
 if(p.y<.38){
    float shadow=dFall(.24,.38,p.y);
    c*=1.-.17*shadow;
    vec2 place=vec2(x+.024*sin(14.*p.y+t*.64+key),p.y-.074*t-.21*lift);
    float sift=motes(spin2(.48)*(place*vec2(45.,41.)),1.15,.49,t*1.39);
    c+=mix(tint,pearl,.61)*sift*shadow*(.38+.32*s.full+.7*crest);
 }
 vec2 dust=vec2(p.x+.025*sin(p.y*11.+key+.45*t)+.013*t,p.y-.027*t-.18*lift);
 c+=pearl*dDust(p+vec2(.011*t,-.012*t),49.,t,.064)*(.44+fog*.85);
 c+=mix(pearl,rim,.52)*motes(dust*vec2(19.,16.),1.1+2.3*crest,.48,1.74*t)*(.21+.41*s.full+.54*crest);
 if(s.high>.0){
    c+=pearl*motes(dust*vec2(54.,44.)+1.43*wind,1.3,.61,t)*(.16+ash+crest);
    c+=rim*bright*dSpot(vec2((x-.168*sin(t*.84+key))*22.,fold*86.))*(.4+1.31*crest);
 }
 return c;
}

`,F=`vec3 renderScene(vec2 uv){
 Spell s=readSpell(6.23+1.33*uSeed);
 float t=s.t,key=uSeed*6.283;
 float at=.56+.211*s.full+.172*s.high;
 float peak=beat(s,at,.42,.81);
 float echo=beat(s,at+.39,.23,1.11);
 float reach=smoothstep(.09,at+.21,t);
 float before=smoothstep(.0,.4,t);
 float extent=.41+.26*s.full+.33*s.high;
 float power=extent*(.36+.52*before+.91*peak+.26*echo);
 float lift=smoothstep(.12,at+.73,t);
 float breathe=.5+.5*sin(t*1.26+key);
 float grip=extent*(reach*(.66+.15*breathe)+.4*peak);
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 vec2 q=p;
 vec3 wake=vec3(0.);
 float vacancy=0.,bleach=0.;
`,A=` // Ordinary colourless cards share one loss of gravity. The print
 // controls the direction and how much colour survives in its wake.
 float hand=uB==1.?-1.:1.;
 float rise=smoothstep(.06,at+.25,t-.29*uv.y);
 float wave=beat(s,at-.11+.42*p.y,.29,.74);
 float drift=.025*sin(12.*p.y-.54*t+key)+.019*sin(p.x*14.+t*.81);
 float up=extent*(rise*.048+.035*wave);
 q.x+=hand*grip*(drift+.082*(p.y-.51))+.032*wave;
 q.y-=up*(.89+hand*p.x*1.95)+.013*grip*sin(8.*p.x-t*.93);
 q.y+=rise*extent*.043;
 float front=p.y+.13*sin(6.*p.x+key)-1.35*rise+.1;
 bleach=smoothstep(.0,.5,-front)*(uB==2.?.81:uB==3.?.45:.0);
 vacancy=(uB==3.?.57:.16)*grip*dLobe((p.y-.5)*3.8);
`,S=` if(s.high>.0){
   // A second train of fine grains is torn off the lower lip. As the
   // sheet passes the shoulders it opens into the far layer of stars.
   float burst=beat(s,at-.31+p.y*.78,.32,.81);
   float span=abs(p.x)/uAspect;
   float stream=smoothstep(.08,.54,p.y);
   float upper=smoothstep(.53,.91,p.y);
   float pulse=.2+.8*burst;
   float channel=span-.451+.092*sin(6.8*p.y-t*.63+key)+.21*upper*upper;
   float path=dLobe(6.1*channel);
   float wide=path*(.42+.58*stream);
   float pace=.094*t+.34*smoothstep(.14,1.63,t);
   vec2 sweep=vec2(channel*hand,p.y-pace+.13*smoothstep(-.04,.04,p.x));
   vec4 wisps=dTap(spin2(.6)*(sweep*vec2(12.,4.))+key);
   vec4 foam=dTap(spin2(-.85)*(sweep*vec2(28.,12.))+.83*wisps.xy);
   vec4 dust=dTap(sweep*vec2(108.,37.)+foam.zx*1.75);
   float shaft=channel+.08*(wisps.r-.5)+.028*(foam.y-.5);
   float column=dLobe(shaft*17.)*(.46+.62*foam.w)*(.29+.56*foam.x);
   float shard=motes(sweep*vec2(34.,14.)+key,1.3+3.*burst,.48,t);
   vec3 snow=mix(azure,pearl,foam.a);
   wake+=snow*(shard*path*(.21+1.19*burst)+column*(.19+burst*1.17))*reach;
   wake+=mix(iris,pearl,dust.b)*wide*pulse*(.17+1.1*shard)*wisps.g;
   q.x+=.045*hand*burst*wide;
   q.y-=.032*burst*wide;
 }
`,D=` float spray=dLobe(front*10.)*wave*extent;
 wake+=pearl*spray*(.19+motes((q-vec2(.0,.24*t))*29.,1.88,.5,t));
 vec3 c=strata(q,t,key,lift,power,peak+.45*echo,s);
 c=mix(c,vec3(dot(c,vec3(.299,.587,.114))),bleach);
 return mix(c,umbra,vacancy)+wake;
}
`,p={medium:L,pearlLight:z,risingBanks:T,iridescentLayers:q,gravityClock:F,gravityDisplacement:A,riftSpray:S,composeLift:D};function $(t={}){return Object.keys(p).map(e=>t[e]??p[e]).join("")}const B=$(),O=` float hand=sign(x);
 float slide=cy+.39*gap*hand;
 vec2 edgeUV=vec2(slide+.006*t,slide*.76+.007*t);
 vec4 a=dTap(spin2(.68)*edgeUV*14.+k);
 vec4 b=dTap(spin2(-.42)*edgeUV*38.+a.xz*.69);
 vec4 fine=dTap(spin2(.34)*edgeUV*106.+.38*b.rg);
 float folds=.023*(a.b-.5)+.009*(b.w-.5)+.003*(fine.z-.5);
 float split=abs(x)-width+hand*folds*motion;
 float thick=mix(.0045,.015,a.y)*(.5+.63*sweep+.56*shock);
 float aa=clamp(.64*fwidth(split),.00058,.0028);
 float etch=dFall(-aa,aa,split);
 float opacity=etch*smoothstep(.0,.004,width);
`,j=` // The unbroken sheet pinches at the origin. Material further away
 // lags behind the pull, then rebounds when the tensile load releases.
 float bankDist=max(0.,split);
 float rimWidth=thick+.037;
 float lift=dLobe(bankDist/rimWidth);
 float wake=dLobe(bankDist*9.6);
 float stretch=strike(tearAge-.445,.33,.39)*reach;
 float tension=x*inversesqrt(x*x+.0013);
 float turn=motion*hand;
 float slow=.5+.5*sin(1.06*t-13.*cy+.7*k);

 float returnWave=strike(front-.985-bankDist*3.6,.23,.48);
 float grip=stretch*tension*wake*mix(.31,1.,top);
 float shape=.82+.18*cos(16.*cy-.38*t);
 float shear=shape*(.035*grip+turn*(.016*lift+.008*wake));
 float recoil=.013*hand*returnWave*high;
 uv0.x+=-.66*grip*bankDist-.009*lift*turn+recoil;
 uv0.y+=mix(-1.,1.,top)*(shear+recoil*.49);
 // Far stars keep their slower, broader curve. The narrow nearby
 // river drapes around the moving edge, resolving into separate tips.
 vec2 gas=vec2(x,cy);
 gas.x-=hand*width;
 gas.x-=hand*(.009+.015*shock+.007*slow)*motion;
 gas.x-=stretch*tension*bankDist*.71*wake;
 gas.y+=.043*grip+turn*(.037+.018*shock+.012*slow)*lift;
 gas.y+=turn*(.008+.015*echo)*wake+recoil*.76;
`,R=` float focal=.5+.5*sin(24.*slide-1.48*t+k+.88*hand);
 float glancing=smoothstep(.26,.78,.32*a.y+.23*b.y+.45*focal);
 float phase=split/thick;
 float beam=dLobe(split*62.);
 float seam=dLobe(split/(.00135+.39*aa));
 float occlude=dLobe((phase-.32)*1.12);
 float tr=dLobe((phase+.47)*1.05);
 vec4 s0=dTap(spin2(.43)*vec2(slide*24.+.36*t,7.*split)+k);
 vec4 s1=dTap(spin2(-.57)*vec2(slide*61.-.54*t,split*69.)+s0.zw*.71);
 float fibre=split+.013*(s0.x-.5)+.004*(s1.r-.5);
 float lit=dLobe(fibre*132.)*(.13+.61*s1.x+.38*fine.g);
 float burn=.21+.86*glancing+.62*shock;
 vec3 cold=mix(indigo,ice,.4+.56*b.b);
 vec3 dusk=mix(vec3(.43,.089,.079),copper,.4+.6*s0.b);
 float cut=1.-.84*occlude*(1.-.52*glancing);
 c*=mix(1.,cut*(1.-.37*tr),open);
 c+=open*(cold*(.14+.24*shock)*beam*lift*glancing+dusk*tr*(.09+.18*shock));
 c+=open*burn*(mix(cold,white,.57)*seam*(.21+1.69*glancing*s1.z)+cold*lit*(.075+.29*glancing));
 float ref=dLobe((split-.016*s0.w-.013*(a.z-.4))*259.);
 c+=ice*ref*open*high*smoothstep(.5,.82,b.a)*glancing*.31;
 float flash=dLobe((tearAge-.654)*6.);
 c+=ice*flash*beam*(.25+.46*lit);
 float initial=dLobe(x*276.);
 c+=ice*glint(vec2(x,cy),.0043)*nick*(.11+.28*top)+ice*initial*nick*(.04+.21*a.x)*dLobe(cy*12.);
 float gleam=glancing*glancing*smoothstep(.36,.77,a.y);
 c+=ice*full*open*gleam*(.62*dLobe((split+.0025)*510.)+.33*beam);
`,P=` // Light briefly travels through the fold when the two banks slip.
 // A bright point is first lengthened by shear. At rupture its
 // two apparent images leave with the separated halves of the sky.
 float snap=strike(tearAge-.55,.32,.59);
 float onset=smoothstep(.065,.33,tearAge);
 float transit=smoothstep(.416,1.19,tearAge);
 float shift=mix(.054,.039,.5+.5*hand);
 float terminal=motion*(shift+.014*sin(1.17*t+.55*hand))+.013*stretch*smoothstep(.44,.63,tearAge);
 float faceDist=cy+hand*terminal;
 float offset=transit*(.012+.004*hand+.005*sin(.8*t+hand));
 float dx=split-offset;
 vec2 image0=vec2(dx,faceDist-.37*dx*motion);
 float focalWeight=.17+.76*snap+.39*shock+.23*glancing;
 float contact=dLobe(dx*68.)*dLobe(faceDist*33.);
 float pulse0=onset*focalWeight*top*full;
 vec3 fire=mix(ice,white,.45+.33*hand*motion);
 float filament=dLobe((image0.y-.003*(s1.y-.5))*361.)*dLobe(dx*25.);
 float inside=smoothstep(-.006,.002,split);
 vec2 star=vec2((x-hand*(width+offset)+folds*motion),faceDist);
 float axisTilt=.24+.17*hand*motion;
 vec2 ray=spin2(-axisTilt)*star;
 float rays=.47*dSpot(ray*vec2(32.,518.))+.14*dSpot(ray*vec2(531.,58.));
 float glint0=glint(star,.006)*1.72+.57*dSpot(star*104.);
 float switchOn=smoothstep(.34,.41,tearAge);
 // Once the slit opens, a near flare never crosses its centre
 // or paints an abruptly truncated line across the dark star.
 float keep=1.-opacity*smoothstep(.0,.007,width);
 keep*=mix(1.,smoothstep(-.003,.005,split),smoothstep(.003,.015,width));
 float flare=glint0+rays;
 c+=fire*pulse0*((.19*contact+.14*filament)*inside+flare*keep*(.47+.69*switchOn));
 float glance=dLobe(gas.y*72.);
 float focus=glance*open*(.11+.47*shock+.22*glancing);
 c+=ice*focus*high*beam*.46;
 c+=white*glint(vec2(split,gas.y),.0033)*focus*high*dFall(.008,.023,abs(split));

`,E=`vec3 night(vec2 q,float t,float k,vec3 ice,vec3 white){
 vec2 v=spin2(.42)*q+vec2(k-.003*t,.005*t);
 float specks=dDust(v,79.,.72*t,.068);
 float lights=motes(spin2(.72)*v*34.+vec2(-.12*t,.14*t),1.1,.54,.94*t);
 float stars=dDust(v+vec2(.009*t,.014*t),16.3,1.41*t,.039);
 return ice*(.47*specks+.92*lights)+white*stars*1.35;
}
`,I=`// Rotate the domain between octaves. Only broad, low-frequency currents
// advect the rest of the material. Small scales affect the albedo alone.
vec4 billow(vec2 p,float t){
 vec4 a=dTap(spin2(.69)*p+vec2(.079*t,.041*t));
 vec2 r=p+1.54*(a.zy-.5);
 vec4 b=dTap(spin2(-.54)*r*2.41+vec2(.14*t,-.16*t));
 vec2 s=r+.49*(b.yw-.5);
 vec4 c=dTap(spin2(.23)*s*5.64-vec2(.22*t,.07*t));
 vec4 d=dTap(spin2(-.91)*s*13.2+.88*c.wx+vec2(-.31*t,.26*t));
 vec4 e=dTap(spin2(.95)*s*32.7+1.4*c.yz+.65*d.rb);
 return .432*a+.266*b+.161*c+.091*d+.05*e;
}
float lance(vec2 q,float size){
 vec2 d=q/size;
 return glint(q,size)+.49*dSpot(d*vec2(.045,2.7))+.19*dSpot(d*vec2(.1,.38));
}
`,M=`// A bright star cluster embedded in the outer sky. Evaluate it in the
// material coordinates of that sky on BOTH sides, not in screen space.
// Before the break these two caustics describe a single unbroken feature.
vec3 river(vec2 r,float t,float k,float pressure,float pull,float peak,vec3 ice,vec3 white){
 float h=r.y+.018*sin(17.*r.x+.39*t)-.034*sin(8.*r.x-.23*t);
 float along=r.x+.012*t;
 vec2 g=vec2(along,h);
 vec4 w=dTap(spin2(.54)*(g*vec2(8.3,17.))+k);
 vec4 b=dTap(spin2(-.61)*(g*vec2(24.,62.))+.84*w.yz);
 float ridges=h+.033*(w.x-.5)+.007*(b.z-.5);
 vec4 s=dTap(spin2(.32)*(vec2(along,ridges)*vec2(42.,148.))+b.zy*.47);
 float fold=ridges+.022*(b.g-.5);
 float outer=dLobe(fold*33.);
 float core=dLobe((fold+.004)*131.);
 float side=dLobe((fold-.009-.012*w.w)*99.);
 float silk=s.z*s.z*(.56+.79*b.b);
 float scar=.46*core+.33*side;
 vec3 tint=mix(vec3(.265,.396,.946),vec3(.43,.84,1.13),w.b);
 vec3 c=tint*(.19*outer+.39*scar)*(.22+.89*w.g);
 c+=mix(ice,white,w.x)*silk*(.26*outer+.59*scar);
 c+=ice*outer*(.47+.28*b.a)*motes(spin2(.31)*g*69.,1.12,.36,t);
 // Fine stars remain attached to the fold, including during recoil.
 vec2 focal=vec2(r.x,r.y-.003*sin(1.39*t));
 float bright=dSpot(focal*vec2(28.,66.));
 c+=mix(ice,white,.57)*(bright*(.11+.42*pressure+.34*peak)+
    dSpot(focal*vec2(104.,246.))*(.48+.86*pressure+.61*peak));
 c+=tint*pull*(.08+.63*silk)*dLobe((h-.012*w.r)*48.);
 return c;
}

`,c=`
${m}
const vec3 ice=vec3(.71,.899,1.12);
const vec3 white=vec3(1.16,1.05,.936);
const vec3 dark=vec3(.004,.006,.019);
${E}${I}vec3 hush(vec3 c,vec2 p){
 return c*(.43+.57*smoothstep(.008,.181,p.y));
}
`,U=`
${c}
`,V=`const vec3 indigo=vec3(.223,.28,.817);
const vec3 deepBlue=vec3(.047,.269,.625);
const vec3 copper=vec3(1.09,.49,.215);

`,W=`vec3 bank(vec2 q,float t,float k,float surge){
 float h=q.y-.883+.045*sin(6.*q.x-.185*t+.4)-.026*sin(11.*q.x+.25*t);
 vec2 p=vec2(q.x,h);
 vec4 f=billow(p*vec2(4.8,9.)+vec2(k-.097*t,.02*t),.68*t);
 vec4 n=dTap(spin2(-.41)*(p*vec2(21.,78.)+1.2*f.yw));
 float crest=h+.095*(f.x-.5)+.019*(n.g-.5);
 float mass=dLobe(crest*15.)*(.49+1.18*f.b);
 float gas=dLobe((crest+.013)*36.)*(.1+1.1*f.w);
 float lane=dLobe((crest+.048*f.z-.018)*86.);
 float channel=smoothstep(.39,.67,f.r+.059*n.x);
 vec3 hue=mix(indigo,vec3(.123,.782,1.),f.g);
 vec3 blue=mix(deepBlue,hue,.33+.59*channel);
 vec3 c=dark+blue*(.13*f.g+.4*mass*f.g+.45*gas*f.w);
 c+=mix(ice,vec3(.81,.6,1.),f.y)*mass*(lane*.66+.4*gas)*channel*(.64+n.r*.66);
 c*=1.-.82*smoothstep(.52,.87,f.z+.12*n.b)*dLobe((crest-.024)*39.);
 c+=night(q,t,k,ice,white)*(.42+mass)+ice*mass*surge*motes((p-vec2(.06*t,.012*t))*47.,1.1,.4,t);
 return c;
}

`,C=`vec3 beyond(vec2 p,float t,float k,float peak,float gap,float top){
 // An orb crosses the distant stream. Inside the cut it eclipses both
 // the colour and star samples. The orbit continues under the near edge.
 vec2 rel=vec2(.015*sin(.56*t),.889+.008*sin(.74*t+k));
 vec2 r=p-rel;
 float radius=.041+.005*gap;
 float d=length(r)-radius;
 vec2 dir=r/max(.0001,length(r));
 vec2 sky=spin2(-.76)*r;
 sky.y+=.014*sin(sky.x*24.+.21*t)-.007;
 vec4 f=billow(sky*vec2(11.,25.)+vec2(-.41*t,k),t);
 float s=sky.y+.043*(f.g-.53);
 float hot=dLobe(s*60.);
 float cloud=dLobe(s*18.);
 float grains=night(sky*1.4,t,k,ice,white).g;
 float terminator=.5+.5*dot(dir,vec2(-.799,.601));
 float lit=.046+.954*terminator*terminator;
 vec3 c=dark+vec3(.152,.038,.15)*(.25+f.z);
 c+=mix(vec3(.59,.075,.136),copper,f.g)*cloud*(.31+hot*1.13)*f.r;
 c+=white*(hot*hot*f.b*f.b*1.9+grains*(.4+cloud));
 if(top<.5){
   vec2 dust=spin2(-.51)*p;
   c+=mix(copper,white,.53)*motes((dust+vec2(.018*t,.033*t))*26.,1.6,.51,t)*(.58+hot);
   return c;
 }
 float atmosphere=dLobe(d*31.);
 float rim=dLobe(d*290.);
 vec3 fire=mix(vec3(.872,.114,.048),white,.7*f.g+.08);
 c+=fire*lit*(.61*atmosphere+rim*1.78);
 vec3 eclipse=dark+vec3(.085,.028,.113)*atmosphere+fire*lit*(rim*1.32+.43*dLobe(d*117.));
 c=mix(eclipse,c,smoothstep(-.0007,.0007,d));
 vec2 sun=vec2(-.78+.18*sin(t*.88),.63);
 vec2 v=r-radius*normalize(sun);
 c+=mix(copper,white,.68)*lance(spin2(-.91)*v,.0036)*dFall(.009,.048,length(v))*(.75+.8*peak);
 // Light slides around, then disappears behind the occluding globe.
 float trail=dot(dir,normalize(sun));
 float corona=dLobe((d-.001-.003*(f.z-.42))*422.);
 c+=mix(copper,white,.62)*corona*pow(max(.001,trail),5.)*(.6+1.6*f.x);
 c+=fire*dSpot(v*vec2(72.,96.))*(.4+.8*peak);
 c+=copper*rim*lit*.36;
 return c;
}

`,G=`${M}vec3 renderScene(vec2 uv){
 float t=uAge,k=6.283*uSeed;
 float full=step(2.5,uTier),high=step(3.5,uTier);
 float reach=.46+.26*full+.28*high;
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 float y=p.y-.882;
 float top=smoothstep(.23,.73,p.y);
 // Both surfaces start from one fault, then slip tangentially at different speeds.
 float front=t-.51*abs(p.y-.874);
 float nick=strike(front-.43,.224,.19);
 float shock=strike(front-.912,.39,.89);
 float open=smoothstep(.364,1.02,front);
 float sweep=.5+.5*sin(1.31*t-3.17*p.y+.13*k);
 float echo=.5+.5*sin(.843*t+.2*k+6.03*y);
 // A rupture runs away from a single point. It reaches the sides
 // before the fold has finished separating. Far stars keep their clock.
 float tearAge=front-.96*abs(y)*top-.051*(1.-top);
 float rupture=smoothstep(.413,.935,tearAge);
 float motion=reach*mix(rupture,open,.16);
 float arc=motion*(.067+.022*sweep+.035*shock+.009*echo);
 float width=arc*(.98+.042*sin(13.*y+.28*t)+top*.136*clamp(18.*y,-1.,1.));
 float gap=motion*(.028+.012*echo+.021*shock);
 float cy=mix(p.y-.126,y,top);
 float axis=.43*cy+.018*sin(19.*cy-.32)+.006*top;
 float warp=.012*sin(58.*cy+.073*t)+.003*sin(128.*cy+.17*t)+.0017*sin(255.*cy+.18*t);
 float x=p.x-axis+warp*.55;
`,N=`${O} vec2 q=vec2(p.x,mix(1.026-p.y+.2*p.x,p.y,top));
 vec2 skew=vec2(-width*.83,gap*mix(-1.,1.,top));
 vec2 uv0=q+skew*hand;
`,H=`${j} vec3 c=vec3(0.);
 if(opacity<1.){
   c=bank(uv0,t,k,shock);
   // Light catches along the rolling lip.
   // Its colour comes from the existing stellar cloud.
   float arcDepth=bankDist-.013-.016*slow;
   float entrained=dLobe(arcDepth*45.)*motion;
   c+=mix(indigo,ice,sweep)*entrained*(.07+.62*dot(c,vec3(.25,.54,.21)));
   float spring=.56+.18*full+.26*high;
   float energy=spring*(.46+.42*sweep+.31*shock+.41*stretch);
   float visible=dFall(.154,.286,abs(cy));
   if(top>.05){
     c+=river(gas,t,k,stretch,lift,shock,ice,white)*energy*visible*top;
     // Resolve wisps in front of the cloud, without perturbing its silhouette.
     vec2 dustUV=vec2(gas.x+.015*t,gas.y+.019*sin(17.*gas.x+.24*t));
     float individual=motes(spin2(-.27)*dustUV*33.+k,1.21,.46,t);
     c+=ice*individual*top*dLobe(gas.y*22.)*(.45+.44*shock+.36*stretch);
   }
   // The lower edge is the back of the tear. A dislodged cloud
   // trails its advance instead of repeating the point of impact.
   if(top<.96){
     float kick=smoothstep(.66,1.68,tearAge);
     float drop=smoothstep(.33,1.92,tearAge);
     float length0=bankDist+.11*cy;
     float sink=.11*t+.195*drop;
     vec2 particle=vec2(length0-.022*sin(17.*cy+.73*t)-sink,cy-.4*length0+.048*t+.14*drop);
     vec4 dust=dTap(spin2(-.41)*vec2(12.*particle.x,29.*particle.y)+k);
     float pulse=dLobe((length0-.036-.14*kick)*19.)*shock;
     vec3 colour=mix(ice,vec3(1.06,.69,.51),dust.z);
     float fringe=dLobe(bankDist*19.);
     float ash=motes(spin2(.55)*particle*49.,1.07,.37,1.24*t);
     float ashes=dDust(spin2(.79)*(particle+vec2(.021*t,.004*t)),103.,1.053*t,.071);
     float lit=(.24+.93*shock)*fringe+.71*pulse;
     c+=colour*motion*(1.-top)*(.38+.89*dust.g)*lit*(.065+ash+.65*ashes);
   }
 }
 if(opacity>0.){
   vec2 mirror=vec2(p.x,mix(.759+.69*p.y+.23*p.x,p.y,top));
   vec3 inner=beyond(mirror,t,k,shock,open,top);
   c=mix(c,inner,opacity);
 }
 // Warm backlight grazes a bank; its opposite flank occludes the displaced sky.
`,J=`${R}${P} float pace=.046*t+.138*smoothstep(.39,1.68,front);
 vec2 veil=vec2(abs(x)-width-pace,p.y+hand*(.064*t+.23*open));
 float glitter=motes(spin2(.52)*veil*33.+k,1.2,.45,t);
 float halo=exp2(-abs(split)*26.);
 c+=white*glitter*halo*open*(.24+.76*(1.-etch))*(.51+.47*full+1.5*shock);
 vec2 jets=vec2((abs(x)-width)*31.-7.*smoothstep(.42,1.31,front)-1.61*t,29.*cy+hand*t);
 float speck=motes(spin2(.29)*jets,1.27,.49,t);
 c+=ice*open*speck*(1.7*shock+.81)*dLobe(split*11.)*smoothstep(-.033,.003,split);
 c+=white*open*high*motes((vec2(p.x*.68,p.y+.09*t+.26*open)+k)*17.,1.22,.63,.78*t)*(.29+.56*shock)*(1.-etch);
 c+=cold*full*motes(vec2(p.x,p.y+.019*t)*11.,1.13,.66,t)*dFall(.17,.42,p.y)*.38;
 return hush(c*(.64+.36*reach),p);
}
`,f={medium:U,colors:V,nearBank:W,distantStars:C,fracture:G,displacedBanks:N,materialDrag:H,grazingAndGhost:J};function K(t={}){return Object.keys(f).map(e=>t[e]??f[e]).join("")}const Q=K(),X=`
${c}
`,Y=`const vec3 plum=vec3(.22,.033,.32);
const vec3 mauve=vec3(.632,.289,.869);
const vec3 coral=vec3(1.23,.184,.24);
const vec3 nacre=vec3(1.1,.627,.39);

`,Z=`vec3 mantle(vec3 under,vec2 v,float radius,float t,float flow,float strain,float near,float hot,float k){
 vec2 r=spin2(near*.98-.42)*v;
 float side=.5+.5*r.x;
 float curl=r.y+.21*(2.*r.x*r.x-1.)+.18*sin(14.*radius+k+.52*t);
 float phase=radius*11.+flow+.33*r.x;
 float contour=curl+.094*sin(phase*2.2+.31*t+near*2.)+.17*strain-.05;
 vec2 q=vec2(radius*14.+flow,contour);
 vec4 a=dTap(spin2(.53)*(q*vec2(.98,1.63))+k+near*5.);
 vec4 b=dTap(spin2(-.46)*(q*vec2(1.97,3.7))+.79*a.ba);
 float lip=contour+.24*(a.z-.5)+.067*(b.w-.5);
 float high=lip+.27+.09*sin(phase*2.7+near*3.)-.19*(a.x-.5);
 float thin=lip-.15-.046*sin(phase*3.+k)+.053*(b.z-.5);
 float throat=smoothstep(.014,.053,radius);
 float alpha=smoothstep(-.53,.09,lip)*dFall(.12,.43,lip);
 float scatter=dLobe(lip*2.5);
 float rim=dLobe(lip*25.);
 float roll=dLobe((lip+.064)*8.);
 float back=dLobe(high*12.);
 float fringe=dLobe(thin*34.);
 // Fibres run with the material. Gradually lose the finest band at
 // the vanishing point instead of aliasing it into radial spokes.
 vec2 silk=vec2(q.x,lip);
 vec4 grain=dTap(spin2(.44)*(silk*vec2(2.9,21.))+.54*b.xy);
 vec4 fine=dTap(spin2(-.27)*(silk*vec2(5.,61.))+.73*grain.yx+.55*a.wz);
 float sheen=.52*grain.g+.26*grain.z+.22*mix(.5,fine.b,smoothstep(.046,.154,radius));
 float fibre=smoothstep(.58,.96,sheen);
 float slope=.5+.5*cos(4.21*lip+3.6*a.r+.56*r.y+.92*sin(1.66*phase));
 vec3 red=mix(coral,nacre,slope*slope);
 vec3 tint=mix(mix(plum,mauve,.28+.72*slope),red,.24+.65*side);
 vec3 silkLight=mix(tint,white,.55*slope+.22);
 float illumination=.26+.53*a.g+.44*strain+.29*hot;
 float gain=mix(.44,1.,near)*illumination;
 vec3 shade=mix(dark,plum,.14*a.r);
 vec3 c=mix(under,shade,.88*alpha*near*throat);
 c+=tint*gain*(.2*scatter+.52*roll+.43*back+.19*fringe+1.25*scatter*fibre);
 c+=silkLight*gain*(.59*rim*sheen+.34*roll*sheen+.22*back*sheen+.25*fringe)*throat;
 c+=mix(tint,nacre,.47)*gain*(.19+.81*side)*dLobe((lip+.17)*6.)*sheen*sheen;
 c+=white*roll*gain*dLobe((a.g-.68)*15.)*.65*throat;
 return c;
}

`,_=`vec3 renderScene(vec2 uv){
 float t=uAge,k=uSeed*6.283;
 float full=step(2.5,uTier),high=step(3.5,uTier);
 float force=.47+.24*full+.29*high;
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 vec2 core=vec2(.013*sin(.63*t+k),.897+.008*sin(t*.78));
 vec2 r=spin2(-.27)*(p-core);
 float draw=smoothstep(.05,.5,t);
 float spread=smoothstep(.37,1.41,t);
 float beat0=strike(t-.45,.39,.48);
 r.y*=1.36+.138*sin(t*.87)+.43*beat0;
 float dist=length(r);
 float delay=t-.71*dist;
 float peak=strike(delay-.92,.41,1.06);
 float whirl=smoothstep(.29,1.33,delay);
 float wave=.5+.5*sin(12.*dist+1.72*t+1.5*r.x);
 float strain=wave*wave*(.72+.28*sin(.71*t+k+dist*22.));
 float torque=(.56+1.14*whirl)*force;
 float radius=dist*(1.+.054*strain-.156*peak);
 vec2 d=r/max(.0001,dist);
 float turn=log(radius+.033)*torque+.077*t-.21*spread+.156*sin(t*.93+dist*5.);
 vec2 v=spin2(turn)*d;
 float flow=.44*t+.51*draw+1.31*spread;
 vec2 st=spin2(.61*turn)*r*(1.+.24*strain);
`,ee=` vec3 nightSky=night(st,t,k,ice,white)*(.63+.87*peak);
 float penumbra=dLobe((dist-.16)*6.);
 vec3 c=dark+nightSky+plum*.33*penumbra;
 float top=smoothstep(.41,.76,p.y);
 if(p.y>.39){
   float visible=smoothstep(.005,.31,t)*(.47+.47*force+.28*peak);
   vec3 far0=mantle(c,v,radius,t,flow,strain,.0,peak,k);
   vec3 bank=mantle(far0,v,radius,t,flow,strain,1.,peak,k);
   c=mix(c,bank,visible*top);
   // A hollow leading edge closes and opens obliquely as the
   // pressure wave passes. It is never a circular aperture.
   float mouth=(.019+.028*whirl+.004*sin(t*1.09)+.009*peak)*force;
   float depth=dist-mouth*(1.+.2*v.y-.12*v.x+.13*d.x*d.y);
   float abyss=dFall(-.019,.021,depth);
   c=mix(c,dark*.51,abyss);
   float shade=.5+.5*dot(v,vec2(.809,.587));
   c+=mix(mauve,nacre,shade)*shade*visible*(.35*dLobe(depth*65.)+.59*dLobe((depth-.008)*273.));
   // Inward movement is measured along the same warped radial
   // coordinate as the mantle. Motion never reverses after ignition.
   float logR=log(dist+.037);
   vec2 feed=vec2(logR*6.4+flow*2.6,v.x*9.+k);
   float seeds=motes(feed,1.21,.31,1.47*t)*smoothstep(.41,.93,abs(v.y))*smoothstep(.029,.12,dist);
   seeds+=motes(vec2(feed.x*.69+5.,v.y*13.1),1.15,.46,1.15*t)*smoothstep(.56,.95,abs(v.x))*smoothstep(.04,.16,dist);
   c+=white*seeds*top*(1.-abyss)*(.59+.56*full+1.49*peak);
   c+=nacre*peak*dLobe((dist-.05-.30*smoothstep(.57,1.76,t))*29.)*(.29+.58*shade)*shade;
 }
`,te=` // The same in-draft lifts a second, much closer fold from under the
 // lower edge of the card and carries it off the two shoulders.
 if(p.y<.76){
   float x=p.x;
   float wave0=sin(10.*x+1.23*t+.55*k);
   float wave1=sin(16.*x-.76*t+.43*k);
   float move=.11*t+.21*draw+.348*spread;
   float lift=.024*peak+.009*sin(t*1.23+.4);
   // Signed distance to a cupped arc, continuous across its vertical
   // tangents. Travel along the arc, without wrapping an angular UV.
   vec2 z=vec2(x+.019*wave0-.015,p.y-.414-lift+.028*wave0+.009*wave1-.29*x);
   z.x*=1.22;
   float l=length(z);
   vec2 axis=z/max(l,.001);
   float lane=l-.281;
   vec2 uv0=spin2(.68*move)*axis;
   vec4 a=dTap(spin2(.87)*(uv0*3.1+lane*2.1)+k);
   vec4 b=dTap(spin2(-.48)*(uv0*7.3+lane*8.3)+.54*a.xy);
   float edge=lane+.032*(a.b-.5)+.011*(b.r-.5);
   vec2 cloth=vec2(uv0.x-uv0.y,edge);
   vec4 g=dTap(spin2(-.24)*(cloth*vec2(8.,121.))+.7*b.rb);
   vec4 fine=dTap(spin2(.72)*(cloth*vec2(16.,258.))+.68*g.wx);
   float slope=.5+.5*sin(x*11.+.69*t+.96*a.x);
   vec3 hue=mix(mauve,coral,slope);
   float h=dLobe(edge*17.);
   float highEdge=edge-.024-.016*sin(6.*axis.x+.69*t);
   float back=dLobe(highEdge*72.);
   float front=dLobe((edge+.033-.074*(a.w-.5))*69.);
   float gleam=dLobe((edge+.004*(b.g-.5))*287.);
   float spread0=.15+.62*full+.17*wave+.76*peak;
   vec3 veil=hue*(.18*h+.55*back+.24*front)*(.45+.55*a.z);
   veil+=mix(hue,white,.46)*(.61*gleam+.85*front*g.w*g.w+.45*back*b.g)*(.29+.65*a.b);
   veil+=nacre*high*h*smoothstep(.53,.85,.52*g.y+.48*fine.x)*a.r*.91;
   veil+=white*high*front*dLobe((b.r-.76)*12.)*.51;
   float ground=dFall(-.34,.25,axis.y);
   // The outer stream runs ahead of the distant one.
   vec2 lint=spin2(.93*move)*z;
   veil+=mix(nacre,ice,slope)*(.11+h)*motes(lint*27.,1.18,.49,t)*(.58+.71*high);
   c+=veil*ground*spread0;
   float rim=p.y-.155;
   float go=smoothstep(.079,.64,p.y);
   float outer=abs(p.x)-uAspect*.478+.048*cos(rim*8.+.7*t+sign(p.x));
   vec2 dust=vec2(outer,p.y-.057*t-.42*spread);
   c+=(hue*.153+white*.91*motes(dust*32.,1.49,.52,t))*dLobe(outer*32.)*go*high*dFall(.54,.751,p.y);
 }
`,ae=` float glimmer=motes(vec2(p.x+.024*sin(5.*p.y+t*.65),p.y-.04*t-.21*spread)*8.3+k,1.2,.51,t);
 c+=mix(mauve,nacre,wave)*high*glimmer*(.25+.52*peak);
 return hush(c,p);
}
`,d={medium:X,colors:Y,curledSkin:Z,radialForce:_,innerFold:ee,outerFold:te,composeAccretion:ae};function oe(t={}){return Object.keys(d).map(e=>t[e]??d[e]).join("")}const se=oe(),ie=`vec3 ashFall(vec2 p,float depth,float t,float drive,float peak,float hot,float seed,vec3 ice,vec3 milk,vec3 white){
 float x=p.x;
 float fall=.078*t+.178*drive;
 float breeze=.027*sin(12.*p.y+seed-.81*t)+.06*depth;
 vec2 slip=vec2(x+breeze,p.y+fall);
 vec4 a=dTap(spin2(.46)*vec2(slip.x*25.,slip.y*4.9)+seed);
 vec4 b=dTap(spin2(-.51)*vec2(slip.x*84.,slip.y*11.)+.71*a.zw);
 vec4 g=dTap(spin2(.13)*vec2(slip.x*166.,slip.y*39.)+.47*b.yw);
 float river=smoothstep(.24,.74,.69*a.b+.31*b.y);
 float cone=dFall(.014,.214,depth)*smoothstep(-.008,.022,depth);
 float silk=(.072+.43*b.g*b.g+.32*g.r*g.r)*river;
 float velocity=.119*t+.363*drive;
 vec2 speed=vec2(x+.62*breeze,p.y+velocity);
 float near=motes(speed*vec2(43.,22.)+seed,2.1,.58,t);
 float far=motes((slip+vec2(.0,.024*t))*vec2(106.,82.),1.43,.29,t);
 float powder=dDust(spin2(.25)*(slip+vec2(.019*sin(12.*x+.64*t),-.027*t)),182.,1.4*t,.096);
 float flake=motes(vec2(p.x-.31*breeze,p.y+velocity*1.28)*16.+seed,1.42,.56,.94*t);
 float trail=dFall(.013,.125,depth)*smoothstep(-.008,.013,depth);
 vec3 dye=mix(ice,milk,hot);
 vec3 c=dye*(.18+.42*peak)*silk*cone;
 c+=dye*cone*(.22+.74*river)*(far*.91+.98*near+.53*flake);
 c+=white*(.58+1.06*peak)*trail*(.24+.87*river)*(powder+far*.49);
 return c;
}
`,le=`
${c}
`,ce=`const vec3 bronze=vec3(1.14,.531,.184);
const vec3 stone=vec3(.367,.495,.584);
const vec3 milk=vec3(1.037,.96,.814);

`,re=`${ie}vec3 renderScene(vec2 uv){
 float t=uAge,k=6.283*uSeed;
 float full=step(2.5,uTier),high=step(3.5,uTier);
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 float x=p.x;
 float top=smoothstep(.32,.62,p.y);
 float reach=.57+.25*full+.18*high;
 float time=t-.92*abs(x+.044)-.21*(1.-top);
 float rush=smoothstep(.27,1.37,time);
 float pick=strike(time-.59,.41,.43);
 float peak=strike(time-.93,.36,.93);
 float wash=smoothstep(.51,1.53,time);
 float after=smoothstep(1.19,2.37,time);
 float life=.5+.5*cos(1.56*t-11.3*x+.54*k);
 float pulse=life*life;
 float swell=.5+.5*sin(.83*t+7.1*x+.41*k);
 float burn=wash*reach;
 float drive=.214*t+.73*rush+.42*wash;
 float sweep=x+.098-.09*wash+.042*sin(.84*t+.12*k);
 float heat=dLobe(sweep*9.);
 vec2 a=vec2(x,mix(1.-p.y,p.y,top));
`,ne=` // Radius and distance stay in screen units, so the horizon remains
 // round on a narrow device. The foreground is a separate bank of ash.
 vec2 f=a-vec2(-.078,1.282);
 float altitude=.465-length(f);
 float face=altitude-.055*wash;
 float bank=a.y-.803-.028*sin(6.2*x-.21*t+k)-.13*x-.048*wash;
 float edge=mix(bank,face,top);
 vec2 s=vec2(x-.008*t+top*.004*t,a.y+.01*t);
 vec4 earth=billow(spin2(.47)*(vec2(x,a.y)*vec2(6.2,13.)+vec2(.061*t,k)),.61*t);
 vec4 front=dTap(spin2(-.64)*vec2(s.x*14.+.117*t,s.y*19.)+1.53*earth.xy);
 vec4 vein=dTap(spin2(.44)*vec2(s.x*42.,s.y*60.+.43*t)+front.wz+earth.ba);
 vec4 dust=dTap(spin2(-.81)*vec2(s.x*114.,s.y*109.+.77*t)+vein.zy);
 float decay=.018*pulse+.009*swell+.046*heat+.016*peak;
 float fast=.046*(front.x-.5)+.019*(vein.g-.5)+.006*(dust.y-.5);
 float crumb=.074*(earth.g-.5)+fast;
 float loss=burn*decay+.024*pick;
 float contour=edge-loss+mix(1.,burn,top)*crumb;
 float d=contour;
 float smear=dLobe(d*13.);
 float crest=dLobe(d*44.);
 float thin=dLobe(d*192.);
 float density=smoothstep(-.002,.002,d);
 float skyEdge=dFall(.0,.195,-d);
`,pe=` vec3 c=dark+night(p+vec2(.008*drive,.0),t,k,ice,white)*(.51-.37*wash);
 vec3 fog=mix(vec3(.059,.104,.12),vec3(.075,.055,.064),earth.r);
 c+=fog*(.59+earth.y)*skyEdge;
 float whiteout=smoothstep(-.072,.026,.106*burn-contour-.056);
 float ground=earth.z+.43*(front.y-.5)+.17*(vein.z-.5)+.081*(dust.x-.5);
 float coast=smoothstep(.43,.69,ground);
 vec3 sea=vec3(.018,.122,.169)*(.48+ground);
 vec3 mantle=mix(sea,vec3(.51,.237,.083)*(.21+.72*earth.x+.29*vein.x),coast);
 float sheen=dLobe((ground-.58)*17.);
 mantle+=bronze*(.51*sheen+.063)*earth.r*(.18+1.4*heat);
 float cloud=smoothstep(.42,.79,.67*earth.r+.23*front.b+.10*dust.z);
 mantle=mix(mantle,milk*.67,.78*cloud);
 vec4 chalk=dTap(spin2(-.38)*(s*vec2(208.,174.))+dust.bg+vein.xz);
 float vein0=dLobe((ground-.49-.09*dust.x)*19.);
 float grain=.58*dust.w+.42*chalk.z;
 vec3 remnant=mix(stone*.047,milk,.52*coast+.21*sheen+.23*cloud+.12*vein0);
 remnant+=stone*.36*(grain-.5);
 remnant*=.59+.67*grain;
 remnant*=.21+.49*smear+.23*heat+.28*dust.r;
 vec3 matter=mix(mantle,remnant,whiteout);
 matter*=.39+.59*smear+.13*life;
 c=mix(c,matter,density);
 float sun=heat*(.15+.52*pick+.73*peak+.17*swell);
 vec3 rim=mix(ice,mix(bronze,milk,whiteout*.86),.19+.81*heat);
 float fire=.57+.34*heat+.23*pulse+.69*peak;
 float rough=mix(1.,.25+.74*vein.b+.57*dust.b,burn);
 c+=rim*fire*(.81*thin*rough+.27*crest*(.39+earth.g)+.11*smear*earth.x)*reach;
 c+=bronze*sun*smear*(1.-.82*after);
 c+=white*sun*dLobe(sweep*18.)*(.3*crest+.67*thin);
 vec2 blaze=vec2(sweep,edge-loss);
 c+=mix(bronze,milk,whiteout)*top*glint(spin2(.18)*blaze,.011)*sun*(1.-wash);
`,fe=` // The burst breaks a single contour into individual pockets.
 float origin=contour-.021*(dust.z-.5);
 float scatter=smoothstep(-.024,.029,-origin)*dFall(.009,.043,-origin);
 float fleck=smoothstep(.49,.83,.49*dust.r+.31*vein.w+.2*chalk.w);
 c+=milk*burn*scatter*fleck*(.86+.94*peak);
 c+=white*peak*scatter*pow(max(.0,grain),4.)*1.19;
 vec2 channel=a;
 float band=dFall(.17,.39,abs(a.y-.89));
 if(full>.0 && d<.032 && band>.0){
   c+=ashFall(channel,-d,t,drive,peak,heat,k,ice,milk,white)*band*burn*(.84+.76*high);
 }
 if(high>.0){
   vec2 s0=vec2(x+.023*sin(11.*a.y-.74*t+k),a.y+.142*t+.39*rush);
   float flake=motes(s0*vec2(12.,11.)+k,1.38,.62,.97*t);
   float ash=motes(spin2(.39)*s0*28.,1.15,.58,t);
   c+=mix(stone,milk,earth.y)*burn*(.57+peak)*(flake+.52*ash)*dFall(.0,.27,d);
 }
 return hush(c,p);
`,de=`}
`,h={medium:le,colors:ce,exposure:re,erodingSurface:ne,calcification:pe,scatteredAsh:fe,composeAsh:de};function he(t={}){return Object.keys(h).map(e=>t[e]??h[e]).join("")}const ve=he(),v=new Map([[4,{name:"Bloom",code:se}],[5,{name:"Fold",code:Q}],[6,{name:"Ruin",code:ve}]]);class Re extends k{constructor(){super(B,"relic");l(this,"sky");l(this,"variants",new Map);l(this,"warmed",new Set);this.sky=this.root.material}async warm(a,s,o){const r=[];for(const u of o){const n=w.exec(u);if(n?.[1]!=="2")continue;const i=Number(n[2]);if(!v.has(i)||this.warmed.has(i))continue;this.warmed.add(i);const g=new x(this.root.geometry,this.program(i));r.push(a.compileAsync(g,s).then(()=>{},()=>{this.warmed.delete(i)}))}await Promise.all(r)}setPrint(a,s=!1){super.setPrint(a,s);const o=Number(this.sky.uniforms.uB.value);this.root.material=this.program(o)}program(a){const s=v.get(a);if(!s)return this.sky;let o=this.variants.get(a);return o||(o=this.variant("Eldrazi/"+s.name,s.code),this.variants.set(a,o)),o}dispose(){this.root.material=this.sky;for(const a of this.variants.values())a.dispose();this.variants.clear(),this.warmed.clear(),super.dispose()}}export{Re as ColourlessField};
