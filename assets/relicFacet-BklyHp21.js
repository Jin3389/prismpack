import{r as e}from"./relicAlloy-B7zrrxH2.js";import{r as t}from"./relicJewel-B_yRAlQn.js";import"./optics-3n-PN87n.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";import"./crystal-D3xROT7Y.js";const r=` vec3 glassOf(vec2 p,float t,vec3 tint,float hot,float mirror,float prism){
   vec2 lens=p*vec2(2.1,1.);
   vec4 n=dTap(lens*4.17+vec2(.063*t,.103*t));
   vec4 b=dTap(lens*7.91+.47*n.yz-vec2(.105*t,-.051*t));
   vec2 d=lens+(.081+.049*prism)*(b.xy-.5)+.109*(n.zw-.5);
   float e=1.47*d.x-.43*d.y+.47*sin(d.y*6.2-.63*t);
   float surf=sin(8.7*d.x+4.8*d.y+.59*t)+.79*cos(7.6*d.y-5.5*d.x-.42*t)+.31*(n.x-.5);
   float narrow=ridge(surf,.071);
   float sheet=ridge(surf,.32);
   float spread=ridge(e,.217);
   vec3 foil=mix(tint,vec3(.68,.71,1.11),smoothstep(-.23,.4,e));
   vec3 c=foil*(.35*sheet+.51*narrow)*(.21+.91*n.w);
   c+=tint*spread*(.18+.6*b.y);
   c+=.36*prism*(vec3(1.,.27,.064)*ridge(surf+.112,.049)+vec3(.01,.91,.92)*ridge(surf-.119,.058));
   c+=mirror*silver*(.21*ridge(e-.247,.162)+.31*ridge(e-.332,.047));
   return c*hot;
 }`,l=`   float at=.831+.297*s.full;
   float focus=smoothstep(.051,at,t);
   float depth=sat((.89-y)*1.34);
   float power=beat(s,at,.18,.74);
   float crest=beat(s,at+.49*depth,.154,.72);
   float late=beat(s,at+.34+.46*depth,.162,.56)*s.high;
   float alive=(.17+.12*s.full+.12*s.high)*focus;
   float rise=smoothstep(at-.27,at+.4,t);
   float gate=.17+.41*alive+.23*power;
   vec4 mist=inkCloud(5.67*p+vec2(-.057*t,.044*t));
   float arcY=.862+.087*cos(p.x*6.54+.41*sin(t*.74));
   float profile=ridge(y-arcY,.071+.065*mist.g);
   vec3 c=vec3(.005,.009,.027)+tint*(.043+.23*mist.y*mist.g);
   float bed=ridge(y-.149,.112+.038*mist.y);
   float sides=ridge(d-.43*uAspect,.057+.016*mist.x);
   float strength=(.66*crest+.67*late+.83*alive)*(.17+.62*s.full+.25*s.high);
   c+=tint*profile*gate*(.22+.21*mist.z);
   c+=glassOf(p,t,tint,strength,mirror,prism)*(bed+.54*sides+.24*profile);
   if(y<.293&&s.full>.5){
     float lens=.217+.46*max(.0,.281-y);
     vec2 under=vec2(p.x/lens,(y-.142)*15.);
     float rx=length(under-vec2(.17*sin(1.6*t),.042));
     float centre=rise*(.39*alive+.74*late+.91*crest)*dFall(.251,.293,y);
     c+=tint*centre*ridge(rx,.61);
     c+=glassOf(under*.153,t+.72,tint,centre,mirror,prism)*ridge(rx,.89);
     c+=pearl*glint(under*vec2(.49,1.9),.188)*centre;
   }`,d=`
 ${e}
 ${t}
${r}
 vec3 renderScene(vec2 uv){
   Spell s=readSpell(5.9);
   float t=s.t;
   vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
   float y=p.y,d=abs(p.x);
   float style=response(),mox=style==1.?1.:0.,mirror=style==2.?1.:0.,prism=style==3.?1.:0.;
   vec3 tint=alloyTint(mix(vec3(.209,.802,1.04),vec3(.493,.446,1.07),uSeed));
${l}
   if(y>.72&&mox>.5){
     float hue=mod(uB,16.);
     // Pearls have a broad nacre flash; jet shows a narrow reflected edge.
     vec2 q=spin2(.056*sin(.87*t)-.16*(1.-focus))*(p-vec2(.0,.902))/
       (.043+.014*s.full+.007*s.high);
     q*=hue==4.?vec2(1.13,.93):hue==5.?vec2(.857,1.13):vec2(1.);
     vec2 side;
     float r=silhouette(q,side);
     if(hue==1.){r=length(q);side=normalize(q+vec2(.0001));}
     if(r<1.19){
       vec3 cap=seat(10.*(r-1.079),side,q,t,power);
       c=mix(c,cap,dFall(1.142,1.187,r));
       if(r<1.02){
         vec3 gem=jewel(q,r,side,t,focus,power,.042*sin(.82*t));
         vec3 coloured=tint*(.38*gem.b+.31*gem.g)+pearl*(.91*gem.r+.10*gem.g);
         if(hue==3.)coloured*=.24+.76*smoothstep(.23,.79,gem.g);
         if(hue==1.){
           float z=sqrt(max(.0,1.-r*r));
           float sheen=dot(vec3(q,z),vec3(-.33,.55,.75));
           float play=sin(11.2*sheen+.72*t);
           coloured=mix(vec3(.15,.162,.26),pearl,smoothstep(-.28,.91,sheen));
           coloured+=mix(vec3(.0,.126,.23),vec3(.197,.03,.011),.5+.5*play)*(.54+.63*power);
           coloured+=pearl*glint(q-vec2(-.365,.481),.16);
         }
         c=mix(c,coloured,dFall(.982,1.01,r));
       }
     }
     c+=pearl*(gate+.59*power)*glint(q-vec2(-.477,.67),.134);
     c+=pearl*glint(q-vec2(.04,-.68),.211)*power;
     c+=tint*ridge(length(q),1.03)*(.043+.12*power);
     // Returning fire illuminates the girdle, not a spot projected into air.
     c+=pearl*ridge(r-1.05,.066)*ridge(q.x-.52*sin(1.53*t),.19)*(.31+power);
   }
   if(mox<.5){
     float scan=-.194+.306*focus+.047*sin(1.36*t);
     float slope=y-arcY+.014*sin(27.*p.x+.44*t);
     float reflection=mirror*(.31+.53*beat(s,at+.32,.22,.87));
     c+=glassOf(p*vec2(.86,1.),t,tint,gate,mirror,prism)*profile;
     c+=mix(pearl,tint,.39)*profile*(.079+.23*power)*ridge(slope,.006);
     c+=glint(vec2(p.x-scan,slope),.026)*gate*pearl;
     c+=reflection*silver*profile*ridge(p.x+.74*scan,.036);
   }
   float scatter=ridge(d-.386*uAspect,.051)*(late+.19*crest);
   c+=ash(p,t,tint,(alive+.47*crest)*(.45+bed+sides));
   c+=motes(p*vec2(17.,23.)+vec2(.4*sin(.68*t),t*.71),1.12,.34,t*2.2)*pearl*scatter*s.full;
   c+=pearl*glint(vec2(p.x+.072*sin(1.29*t),y-.126),.032)*late;
   return c;
 }
`;export{d as relicFacet};
