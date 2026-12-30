import{r as s}from"./optics-KIqtJ49Z.js";import"./particles-DPyuo4lO.js";import"./clock-psd10G6V.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const o=(e,t)=>`   float x=p.x;
   float top=smoothstep(.41,.63,p.y);
   float y=mix(${t},${e},top);
   float hand=mix(-1.,1.,top);
   float focus=.054*sin(.81*t+hand*1.72+k);
   float u=x*hand-focus*top;
   float v=y+.236*u-.045*sin(14.*u+.56*t+.76*hand);
   float strikeAt=.62+.38*(1.-top)+abs(u)*.74;
   float swell=beat(s,strikeAt,.361,.82);
   float wave=beat(s,strikeAt+.485,.238,.91);
   float power=.09+s.full*.164+s.high*.15+swell*(.44+.29*s.full+.31*s.high);
   float span=.031+.041*s.full+.017*s.high+.038*swell;
   vec2 q=vec2(u,v);
   vec4 eddy=inkCloud(q*vec2(7.3,8.1)+vec2(k-.183*t,.144*t));
   vec4 small=inkCloud(q*vec2(17.1,29.)+.95*eddy.yz+vec2(.319*t,k-.19*t));
   float warp=(eddy.x-.5)*.036+(small.g-.5)*.011;
   float thickness=(.62+.38*cos(15.*u-.54*t+k))*span;
   float crest=v+warp+.021*sin(u*21.+.72*t);
   // The suspended upper fold focuses onto a lower surface. Below, the
   // specular is a caustic converging to one point, not a mirrored skyline.
   float aim=.081*cos(.88*t+k+.74);
   float dx=x-aim;
   float bend=y+1.07*dx*dx+.014*sin(17.*dx+.43*t)+.42*warp;
   float curve=mix(bend,crest,top);
   thickness*=mix(.237+.57*smoothstep(.011,.25,abs(dx)),1.,top);
   float dist=curve/max(.012,thickness);
   float rim=dLobe((abs(dist)-.77)*4.2);
   float skin=dLobe(dist*.784);
   vec2 normal=normalize(vec2(.34+.87*cos(13.*u-.49*t),1.));
   vec2 r=vec2(x,y)-normal*(.019*dist*skin+.013*rim);
   r.x+=.048*skin*sin(t*.39+k+v*9.);
   // Stars contract into filaments in the fold and continue behind it.
   vec2 flow=p+(r-vec2(x,y))*vec2(1.,hand)+vec2(-.027,.011)*t;
   float stars=motes(flow*31.,1.14,.26,1.33*t)+.48*motes((flow+.024*t)*54.,1.34,.49,1.89*t);
   vec4 ether=inkCloud((flow-.5*vec2(-.027,.011)*t)*vec2(7.,17.)+vec2(-.09*t,.13*t)+k);
   float dust=dLobe(7.*(r.y-.13*x+.07*(ether.r-.5)));
   float cosmos=stars*(.28+.46*s.full)+pow(max(.001,ether.w),3.)*dust;
   vec3 sky=vec3(.005,.011,.026)+vec3(.061,.103,.192)*ether.r*ether.z;
   sky+=lunar*(.36+.74*power)*cosmos;
   sky+=lunar*power*skin*(.19+.66*eddy.b*small.r);
   float starX=mix(-aim,.19*cos(t*1.24+hand+k),top);
   float highlight=.22+.77*dLobe(19.*(u-starX));
   for(int i=0;i<3;i++){
     float f=float(i);
     float face=i==0?1.:-1.;
     float side=curve+face*thickness*(.77-.21*f+.102*sin(10.*u+t*.47+k+f));
     float seal=.38+.54*small.b+.39*cos(u*17.+t*.96+f);
     float strength=i==0?1.:i==1?.81*s.full:.63*s.high;
     float keyLight=.24+.92*highlight+.61*wave*seal;
     float spec=dLobe(side*397.)+.27*dLobe(side*118.);
     float gloss=dLobe((side-.006*face)*72.);
     vec3 split=mix(flax,lunar,smoothstep(-.004,.004,side*face+.004*sin(21.*u+k)));
     sky+=strength*power*keyLight*(mix(split,pearl,.41)*spec*seal+gloss*split*.38);
     sky*=1.-.53*strength*dLobe((side+.011*face)*116.);
   }
   vec2 bead=vec2(u-starX,curve+.77*thickness);
   float nearLens=(1.-top)*smoothstep(.0,.41,t);
   float returnLight=nearLens*(.18+.46*s.full+.41*s.high)*(.21+.64*power+.64*wave);
   // Resolve the caustic into a thin spectrum over a broad silver core.
   float slit=bead.x-.017*bead.y;
   float lit=dSpot(bead*vec2(14.,61.));
   float ray=slit/max(.028,.06-bead.y);
   vec4 beam=dTap(vec2(ray*3.4+k,.187*t));
   float funnel=dLobe(ray*1.26)*dLobe(bead.y*7.41)*smoothstep(.0,.029,-bead.y);
   sky+=returnLight*mix(lunar,flax,.27)*funnel*(.21+.81*beam.g*beam.g);
   sky+=returnLight*(pearl*lit+flax*.32*dSpot(bead*vec2(44.,29.)));
   sky+=lunar*returnLight*.6*dLobe((bend-.011)*314.)*dLobe(dx*6.);
   float trace=motes(vec2(u*.73-.047*t,curve)*59.+k,1.13,.26,t*2.);
   sky+=pearl*trace*skin*(.17+.81*s.high*power);
   sky+=lunar*dSpot(bead*vec2(8.3,70.))*s.high*power*.43;
   sky+=pearl*glint(bead,.009+.008*wave)*(.26+power)*s.full;
   sky+=mix(lunar,pearl,.37)*rim*power*(.04+.41*eddy.w*wave);`,n=`
 ${s}
 vec3 renderScene(vec2 uv){
   vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
   Spell s=readSpell(5.87+.84*uSeed);
   float t=s.t,k=uSeed*21.;
   vec3 lunar=vec3(.613,.793,1.04);
   vec3 flax=vec3(1.12,.783,.451);
   vec3 pearl=vec3(1.07,1.049,1.);
${o("p.y-.884",".132-p.y")}
   return sky*(.49+.51*smoothstep(.0,.34,t));
 }
`;export{n as aether};
