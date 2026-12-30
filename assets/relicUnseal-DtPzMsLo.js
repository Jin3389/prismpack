import{r as e}from"./relicAlloy-CxNPNSkN.js";import"./optics-KIqtJ49Z.js";import"./particles-DPyuo4lO.js";import"./clock-psd10G6V.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const r=`
 ${e}
 vec3 renderScene(vec2 uv){
   Spell s=readSpell(6.13);
   float t=s.t,style=response();
   float paper=style==1.?1.:0.,steam=style==2.?1.:0.,ward=style==3.?1.:0.;
   vec3 tint=alloyTint(mix(vec3(1.12,.507,.143),vec3(1.19,.824,.496),paper));
   vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
   float y=p.y,x=p.x;
   float at=.723+.325*s.full;
   // Vessels release vapour from below. Pages catch a lateral rake,
   // while protective patinas turn the incident glint back outwards.
   float vertical=sat((y-.16)*1.46);
   float front=mix(1.-vertical,vertical,steam);
   front=mix(front,sat(.42*(1.-vertical)+.58*uv.x),paper);
   float travel=front+.32*sin(3.14*front)*(smoothstep(-.06,.06,x)*2.-1.)*(.18+.26*uSeed);
   float passAt=at+.51*travel;
   float open=smoothstep(passAt-.32,passAt+.14,t);
   float release=beat(s,passAt,.26,.93);
   float echo=beat(s,passAt+.37,.32,.92)*s.high;
   float bell=.56+.44*sin(1.33*t+7.9*travel+uSeed);
   float rest=(.146+.18*s.high+.17*bell)*open;
   vec4 fog=inkCloud(vec2(x*5.72,y*4.1-t*(.081+.237*steam)));
   float depth=.11+.41*open+.38*release+.22*echo;
   vec3 c=vec3(.019,.008,.019)+mix(vec3(.29,.166,.43),tint,.19)*fog.g*fog.x*.46;
   float pole0=mix(y,1.-y,steam);
   float taper=s.full+(1.-s.full)*smoothstep(.48,.85,pole0);
   float radius=.152+.025*open+.013*release;
   float dim=min(1.,uAspect/.45);
   vec2 orb=vec2(x/dim,(pole0-.51)*.47);
   c+=tint*ridge(length(orb)-radius,.11)*depth*.19*taper;
   if(steam>.5){
     vec2 w=vec2(orb.x+.079*(fog.b-.46),y-.073*t);
     vec4 mist=inkCloud(w*vec2(17.1,5.27)+.87*fog.xy);
     float head=smoothstep(.06,.17,y)*dFall(.76,.98,y);
     float width=.076+.13*vertical;
     float wet=ridge(w.x-.028*sin(8.6*y-t*.64),width)*head;
     c+=mix(tint,pearl,.53)*wet*smoothstep(.24,.77,mist.r+.21*mist.g)*(.21+.71*release+.33*rest)*taper;
   }
   // Curved sheets unfurl in different directions. Measurements along the
   // fold keep the satin grain glued to its edge, including after release.
   for(int i=0;i<3;i++){
     float k=float(i);
     if((i==1&&s.full<.5)||(i==2&&s.high<.5))continue;
     float hand=i==1?-1.:1.;
     float lean=hand*(.32+.083*paper-.19*ward)*(open-.29);
     vec2 q=spin2(lean)*orb;
     q+=vec2(.052*hand*(.34+open)+.014*sin(t*.73+k),-.031*cos(1.71*k)+.021*(open-.61));
     q.x+=.157*q.y*sin(q.y*15.3-t*.67+hand);
     float seed=uSeed*4.1+k*1.87;
     float motion=.61*t+.25*open+.13*release;
     float curl=.012*sin(11.*q.x-15.*q.y+motion+seed)
               +.009*cos(13.2*q.y+8.3*q.x+seed-1.19*motion);
     float slack=.44+.25*sin(motion+14.*q.x+k*.93)+.26*cos(22.*q.y-t*.41+seed);
     float r=length(q*vec2(.994+.047*k,.989-.042*k));
     r=mix(r,abs(q.y+.24*q.x*q.x+.084*q.x),paper*.81);
     float falloff=1.39-.31*ward;
     float gap=r-radius+.011-.009*k+falloff*curl+.004*slack;
     float sweep=ridge(gap-.012,.018+.012*slack);
     float edge=ridge(gap-.003,.0025);
     float fold=ridge(gap+.008,.008+.009*steam);
     float semi=.54+.37*sin(17.*q.x-9.*q.y+seed+.87*t);
     float glimmer=.19+.47*fog.y+.34*semi;
     float intensity=(k==2.?echo:release)+rest+.087*open;
     float dissolve=smoothstep(-.09,.1,hand*q.x+.63*q.y+.049*sin(motion+seed));
     float weight=taper*(1.-.53*steam)*glimmer*(.54+.26*s.full+.22*s.high)*intensity*dissolve;
     // A highlight follows the rolled edge, then breaks up against the grain.
     vec4 silk=dTap(vec2(gap*241.,motion+q.y*21.+q.x*7.1));
     float comb=(.18+.37*silk.g+.39*silk.g*silk.g)*ridge(gap+.006,.023);
     float edgeLight=ridge(gap-.008*slack,.00184)*smoothstep(.41,.81,silk.r);
     weight*=.56+.59*semi+.22*fog.b;
     vec3 hue=mix(tint,vec3(.546,.364,1.),.28*k);
     float pearl0=ridge(gap+.006*slack,.0032)*smoothstep(.41,.86,semi);
     c+=hue*(.28*sweep+.21*fold+.18*edge+.36*comb)*weight;
     c+=pearl*edgeLight*weight;
     c+=pearl*(.24*edge+.62*pearl0)*weight*(.62+.41*ward);
     c+=hue*ridge(gap+.016,.025)*(.117+.09*bell)*weight;
   }
   vec2 bed=vec2(x,pole0-.139);
   vec2 pole=vec2(x,pole0-.885);
   float seal=beat(s,at,.21,.72),returning=beat(s,at+.58,.31,.88);
   c+=tint*dSpot(pole*vec2(7.,14.))*(.32*seal+.17*rest);
   c+=pearl*glint(pole*vec2(.48,1.31),.026)*seal;
   c+=tint*dSpot(bed*vec2(5.,16.))*(.26*returning+.21*rest)*s.full;
   c+=pearl*glint(bed*vec2(.56,1.28),.023)*returning*s.full;
   vec2 wind=vec2(.023*sin(y*11.+t*.78),.063+.078*steam);
   vec2 path=p-vec2(wind.x,t*wind.y);
   c+=motes(path*18.,1.72,.48,2.1*t)*tint*(rest+.53*release+.33*echo)*taper;
   c+=motes(path*29.,1.22,.46,2.8*t)*pearl*(.36*rest+.49*release)*s.high;
   return c+ash(p,t,pearl,taper*(rest+release));
 }
`;export{r as relicUnseal};
