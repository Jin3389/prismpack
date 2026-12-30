import{r as e}from"./relicAlloy-CxNPNSkN.js";import"./optics-KIqtJ49Z.js";import"./particles-DPyuo4lO.js";import"./clock-psd10G6V.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const o=`
 ${e}
 vec3 renderScene(vec2 uv){
   Spell s=readSpell(5.78);
   float t=s.t;
   float transfer=response()==1.?1.:0.,shield=response()==2.?1.:0.,blade=response()==3.?1.:0.;
   vec3 tint=alloyTint(vec3(.871,.602,.318));
   vec2 p=vec2((uv.x-.5)*uAspect,uv.y-.5);
   vec2 q=spin2((.51-.24*shield+.147*blade+.144*(uSeed-.5))*(uSeed<.43?-1.:1.))*p;
   float at=.73+.34*s.full+.141*transfer;
   float press=smoothstep(at-.36,at-.023,t);
   float recoil=strike(t-at-.105,.106,.247);
   float release=transfer*strike(t-.37,.31,.37);
   float out0=abs(q.y);
   float propagation=.57*out0;
   float passAt=at+propagation;
   float focus=(.49+.51*s.full)*(.25+.75*max(s.full,smoothstep(-.13,.2,q.y)));
   float flash=beat(s,passAt,.069,.53)*focus;
   float second=s.high*beat(s,passAt+.282,.107,.63);
   float line=.004*sin(t*1.13+q.y*9.6);
   float waver=.41+.38*sin(1.51*t+q.y*8.2);
   float rest=(.13+.17*s.high+.18*waver)*press*focus;
   float wake=flash+second*.56+rest;
   float side=sign(q.x);
   float width=.137+.035*s.full+.052*shield;
   float gap=(1.-press)*(.081+.143*release)+.009*recoil+.004*rest;
   float axis=abs(q.x)-width+(.024+.014*shield)*sin(q.y*6.13+.64*side)+line;
   float edge=axis-gap;
   vec4 haze=inkCloud(p*vec2(6.33,4.91)+vec2(.071*t,-.072*t));
   vec3 c=vec3(.006,.012,.023)+silver*.174*haze.r*haze.g;
   float travelled=1.-exp2(-max(.0,t-at)*4.);
   float heat=flash+.59*second+.41*rest;
   c+=tint*ridge(edge+.024,.097)*(.21+.44*haze.z)*(wake+.11);
   if(edge>-.072){
     float lip=ridge(edge-.011,.002);
     float seam=ridge(edge-.031,.0021);
     float rail=ridge(edge-.049,.007);
     float wedge=ridge(edge,.0081);
     float incline=.121+.27*blade;
     float offset=q.y*side-.16*press-.06*travelled;
     float n=.78*sin(8.2*offset+3.47*edge+.28*t)-.65*wedge-.43*rail+.24*lip;
     vec3 metal=alloy(vec2(offset,edge),n,sin(offset*16.),tint,heat,t);
     metal*=.36+.51*s.full-.27*seam;
     metal+=silver*(lip*.28+.31*rail)*(.31+.39*shield+.38*heat);
     metal+=mix(brass,pearl,.52)*ridge(edge-.002,.003)*(.26+incline+heat);
     float v=ridge(offset+.23-.24*sin(t*.79),.077);
     metal+=pearl*(.49*v*(.18+heat)+seam*heat);
     float reach=smoothstep(-.001,.001,edge)*dFall(.061,.107+.13*shield,edge);
     c=mix(c,metal,reach);
     c+=tint*ridge(edge,.015)*(.127+heat*.64);
     c+=pearl*ridge(edge,.003)*heat*(.45+.44*blade);
   }
   // The recessed inner rail approaches from the opposite side. Both
   // residual edges meet at the same signed distance on impact.
   float mate=axis+gap;
   float facing=ridge(mate+.004,.005);
   float land=ridge(mate+.012,.012);
   float strike0=strike(t-passAt,.096,.19);
   c+=silver*(.31*facing+.14*land)*(.17+.53*press+.39*strike0)*s.full;
   c+=tint*facing*strike0*.43*s.high;
   float flare=beat(s,at+.22,.07,.49)*s.full;
   float shock=ridge(edge+.117*travelled,.053);
   c+=silver*shock*flare*(.17+.47*haze.r);
   vec2 sparks=vec2(edge+.04*t,q.y-.21*t-.21*travelled);
   c+=motes(sparks*24.,2.9,.37,t*3.8)*brass*ridge(edge,.102)*(wake+.36*flare);
   float tip=clamp((t-at)*1.48,.0,.62);
   float gap2=ridge(edge-.077+.003*sin(11.3*q.y),.006);
   c+=brass*gap2*second*.51;
   float fall=clamp(t-at,.0,1.3);
   vec2 debris=vec2(edge+.18*fall, q.y-.51*fall+.39*fall*fall);
   c+=motes(debris*vec2(17.,22.),2.44,.38,t*3.2)*pearl*ridge(edge+.1,.083)*strike(fall-.32,.19,.86)*s.high;
   c+=pearl*glint(vec2(edge,out0-tip),.038)*flash;
   return c+ash(p,t,tint,.58*rest);
 }
`;export{o as relicArmour};
