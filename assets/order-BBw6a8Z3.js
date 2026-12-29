import{f as e}from"./field-Ckg-GR_Q.js";import{l as t,t as o}from"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const r=e+t+o+`
  const vec3 shade=vec3(.013,.023,.049);
  const vec3 steel=vec3(.205,.335,.503);
  const vec3 blue=vec3(.067,.26,.53);
  const vec3 silk=vec3(.39,.64,.85);
  const vec3 bronze=vec3(.37,.154,.041);
  const vec3 brass=vec3(.962,.56,.147);
  const vec3 gold=vec3(1.08,.819,.408);
  const vec3 sun=vec3(1.19,1.116,.924);

  float cover(float d){return dFall(-pixel,pixel,d);}
  float ribbon(float d,float r){return cover(abs(d)-r);}

  // A backlit, woven banner. Map into material coordinates, so the hem,
  // warp and gilt embroidery move with the same travelling folds.
  vec3 standard(vec3 bg,vec2 p,float width,float drop,float seed,float side,Cast c,float snap){
    float t=c.t;
    float u=p.x/width;
    if(u<-.02||u>1.15||p.y>.103||p.y< -drop-.13)return bg;
    float tail=sat(u);
    float sag=tail*(1.-.51*tail);
    float wave=6.3*tail-2.31*t+seed;
    float gust=.48+.36*sin(1.41*t+seed)+.16*sin(2.1*t-.9*side);
    float tension=envelope(t-.638-.23*tail,.18,.51);
    float wind=(1.-snap)*.081+.031+.014*gust;
    float hem=tail*(.012+.008*gust)*sin(wave)+.005*tail*sin(1.86*wave+.39);
    float y=-p.y+hem+tail*(.028*snap+.021*tension)-sag*wind;
    float v=y/drop;
    float k=seed+1.32*side;
    float lean=clamp(v,.0,1.3);
    float ride=2.04*t-.73*k;
    float twist=sin(3.1*lean-1.36*t+k);
    float freeEdge=tail*(.047+.046*lean)*twist;
    float thread=u+freeEdge+.019*sin(9.4*u-ride-2.4*lean)*tail;
    float s=thread+.147*lean*lean+.033*twist*lean;
    float crease=13.8*s-ride-2.7*lean+.41*sin(8.*lean+5.1*u+k);
    float hollow=6.5*s-1.47*t+.91*k+.79*sin(2.5*lean+.8*t);
    float pleat=24.5*s-2.66*t+2.3*lean+1.33*sin(hollow);
    float topFold=.007*tail*(sin(crease)+.43*sin(pleat));
    v+=topFold/drop*(.43+lean);
    float z=drop*v;
    float fly=1.-.39*lean+.082*sin(3.44*lean-1.15*t+k);
    float end=(fly-thread)*width;
    float base=(1.-v-.17*abs(s-.18))*drop;
    float border=min(min(p.x,end),min(z,base));
    if(border< -pixel*1.4)return bg;

    vec4 yarn=dTap(vec2(thread*41.,v*48.)+seed);
    float face=.59*sin(hollow)+.33*sin(crease)+.17*sin(pleat);
    float slope=.42*cos(hollow)+.51*cos(crease)+.27*cos(pleat);
    float ridge=dLobe((slope+.17)*5.)*smoothstep(-.36,.63,face);
    float across=dLobe((slope-.42)*4.);
    float bounce=smoothstep(-.72,.61,face);
    float satiny=dLobe((slope+.36)*4.)*smoothstep(-.41,.58,face);
    float surface=.41+.56*bounce+.21*across;
    float shimmer=c.rest*envelope(c.cycle-.16-.63*tail-.37*lean,.26,.76);
    float flare=tension+.5*shimmer;
    float ambient=.19+.78*smoothstep(-.21,.67,face)+.21*across;
    float fiber=.89+.17*yarn.g+.041*(hash21(gl_FragCoord.xy)-.5);
    float fresnel=.5+.5*cos(hollow-1.13);
    vec3 cloth=mix(shade,blue,.71*ambient*ambient);
    cloth+=silk*(.153*ridge+.149*satiny+.101*across)*bounce;
    float crossGrain=sin(86.*s-6.*v+.611*sin(34.*v-ride));
    cloth+=silk*.025*crossGrain*satiny;
    cloth*=.64+.36*smoothstep(-.27,.63,face);
    cloth+=gold*(.043+.118*flare)*fresnel*bounce;
    cloth*=fiber;
    // Threaded double selvage with an angular field of gold worked into
    // the blue. The stitching follows the warp when the free end billows.
    float seam=min(min(z,base),end);
    float line1=ribbon(seam-.0052,.00265);
    float line2=ribbon(seam-.0118,.00065);
    float div=abs(s-.345);
    float chevron=(v-.261+.5*div)*drop;
    float vane=abs(chevron)-.009*(1.-smoothstep(.015,.266,div));
    float motif=cover(vane)*dFall(.243,.286,div);
    motif=max(motif,ribbon(chevron-.018,.0011)*dFall(.14,.24,div));
    float dart=div*width-.0105*min(smoothstep(.044,.181,v),dFall(.16,.402,v));
    motif=max(motif,cover(dart)*dFall(.365,.4,v));
    motif*=smoothstep(.017,.028,seam);
    float goldwork=max(max(line1,line2),motif);
    vec3 stitch=mix(bronze*.44,gold,sat(.062+.76*bounce+.49*ridge));
    stitch+=sun*(.21+.97*flare)*ridge;
    stitch*=.72+.54*yarn.x;
    cloth=mix(cloth,stitch,goldwork);
    float rim=edgeLight(seam,.00154);
    cloth*=.48+.52*dFall(.21,1.,v);
    cloth+=gold*rim*(.4+.51*surface+.45*flare);
    cloth+=brass*(.23+.17*flare)*dLobe(z*47.)*(.26+.74*surface);
    return mix(bg,cloth,cover(-border));
  }

  // Gilt collar and a ridged spearhead on a dark steel shaft.
  vec3 staff(vec3 bg,vec2 q,float scale,float gleam,float t){
    float u=q.x/scale;
    float v=q.y/scale;
    if(abs(u)>.047||v>.106)return bg;
    float tip=smoothstep(.013,.03,v);
    float blade=max(0.,min(1.35*(v-.017),.277*(.085-v)));
    float neck=max(dLobe((v-.014)*376.),dLobe((v+.007)*419.));
    float width=.0047+.00079*smoothstep(-.14,.0,v)+.0036*neck;
    width=mix(width,blade,tip);
    float d=(abs(u)-width)*scale;
    float mask=cover(max(d,(v-.085)*scale));
    float x=u/max(.001,width);
    float lit=dLobe(4.6*(x+.46))+.29*dLobe(6.2*(x-.87));
    float reflection=dLobe((v-.041*sin(t*1.27))*46.);
    vec3 alloy=mix(bronze*.32,brass,.14+.58*lit+.15*neck);
    alloy+=sun*lit*(.27+.41*reflection+.52*gleam);
    float fold=smoothstep(-.086,.081,x);
    vec3 edge=mix(gold*.87,steel*.78,fold);
    edge*=.61+.42*reflection+.22*smoothstep(.46,.96,abs(x));
    edge+=sun*.71*edgeLight(abs(x)-.79,.079)*reflection;
    edge+=gold*.33*reflection;
    edge+=sun*edgeLight(q.x,.001)*(.62+.69*gleam);
    edge+=brass*dLobe((x-.75)*5.)*reflection;
    vec3 metal=mix(alloy,edge,tip)+sun*.52*neck;
    metal+=gold*edgeLight(d,.0007)*(.33+.62*gleam);
    vec3 col=mix(bg,metal,mask);
    col+=gold*glint(q-vec2(0.,.084*scale),.005*scale)*(.35+1.09*gleam)*dFall(.085,.104,v)*dFall(.032,.047,abs(u));
    return col;
  }

  // A rank is lit along the rolled steel edge first, then down the boss.
  vec3 shield(vec3 bg,vec2 p,float size,float t,float pulse){
    vec2 q=p/size;
    if(abs(q.x)>1.13||q.y>1.35)return bg;
    float x=abs(q.x);
    float crest=.29-.43*x*x-.081*x;
    float lip=(crest-q.y)*size;
    float side=(1.-x)*size;
    float dist=min(lip,side);
    float keystone=1.-smoothstep(.0,.143,x);
    float scroll=.4*sin(t*.83)+.14*pulse;
    float spec=dLobe((x-.52-scroll+.21*q.y)*5.6);
    float rivet=dSpot(vec2((x-.827)*41.,(lip/size-.127)*48.));
    float facet=smoothstep(-.14,.16,q.x);
    vec3 metal=shade+steel*(.19+.17*facet+.37*spec);
    metal+=steel*.53*dLobe((q.y+.2)*4.)*spec;
    float chevron=(q.y+.59-.47*x)*size;
    float badge=cover(abs(chevron)-.005*(1.-smoothstep(.11,.74,x)))*dFall(.45,.74,x);
    badge=max(badge,ribbon(chevron+.011,.0013)*dFall(.23,.57,x));
    float rail=abs(lip-.004);
    vec3 gilding=mix(bronze*.45,gold,.21+.51*spec);
    gilding+=sun*(.32+.58*spec)*edgeLight(lip-.002,.0012);
    metal=mix(metal,gilding,max(max(ribbon(rail,.0042),ribbon(lip-.013,.0008)),badge));
    metal+=gold*keystone*.36+gold*.63*rivet;
    metal+=sun*edgeLight(p.x,.0012)*(.34+.72*pulse);
    float edge=edgeLight(dist,.0017);
    metal+=sun*(.32+.61*spec+.72*pulse)*edge;
    metal*=dFall(.013,.113,lip)*(.81+.19*pulse);
    vec3 col=mix(bg,metal,cover(-dist));
    return col+gold*(.11+.56*pulse)*dLobe(lip*127.)*smoothstep(-.001,.006,side)*dFall(.55,1.35,q.y);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    float compact=smoothstep(.47,.565,uAspect);
    float side=uv.x<.5?-1.:1.;
    float x=abs(uv.x-.5)*uAspect;
    float y=uv.y;
    float rise=smoothstep(.09,.61,t);
    float command=envelope(t-.64,.167,.48);
    float answer=envelope(t-1.014,.144,.48);
    float cycle=c.rest*envelope(c.cycle,.39,.79);
    float gather=smoothstep(.18,.657,t);
    float lock=smoothstep(.67,1.04,t);
    float front=envelope(c.lapse-.67*(1.-y),.113,.451)
              +c.rest*envelope(c.cycle-.98*(1.-y),.31,.68);
    float emphasis=.42+.41*c.full+.17*c.high;
    float a=.5*uAspect;
    float heaven=.873+.049*compact;
    vec2 sky=vec2((uv.x-.5)*uAspect,y-heaven);
    vec4 haze=billow(sky*vec2(5.8,8.7)+vec2(c.s+.044*t,.017*t),t*.57);
    float dusk=smoothstep(.17,.98,y);
    vec3 col=mix(shade,steel*.71,dusk*(.41+.63*haze.z));
    col+=steel*(.18+.31*dusk)*haze.x;
    float slope=sky.x/(.099+max(.0,-sky.y));
    vec4 shafts=dTap(vec2(slope*6.2+.036*t,c.s+.041*t));
    vec4 ray=dTap(vec2(slope*19.-.18*t,c.s+.079*t));
    float shaft=(.16+.85*shafts.x*shafts.x+.37*ray.b)*dLobe(slope*.98);
    float reach=smoothstep(.15,.89,y)*dFall(.04,.19,sky.y);
    float glow=dSpot(sky*vec2(6.9,11.1));
    float mist=smoothstep(.21,.82,haze.x);
    col+=mix(brass,sun,.63*mist)*glow*(.14+.56*mist+.36*cycle+1.44*command);
    col+=sun*shaft*reach*(.17+.66*command+.16*cycle)*rise;
    col+=gold*(.083+.28*command+.19*cycle)*dLobe((sky.y+.008)*26.)*(.43+.9*haze.r);
    float station=.884+.047*compact;
    float size=1.-.35*compact;
    float fall=.119*(1.-gather)+.009*envelope(t-.63,.163,.26);
    float height=station-fall;
    float leaning=.297+.36*(1.-gather)+.036*envelope(t-.65,.07,.27);
    float seat=a*(.32+.074*c.high+.11*(1.-gather));
    float flicker=.56+.44*sin(t*1.38+.9*side);
    // Far gold-tipped spears rise between the lit clouds.
    if(c.full>.5&&y>.58){
      vec3 rear=col;
      vec2 v=vec2(x-(.166-.074*c.high)*a-.132*(height-y),y-height+.047*size);
      rear=staff(rear,v,.53*size,command+.53*cycle,t);
      if(c.high>.5){
        vec2 row=vec2(x-.185*a-.213*(height-y),y-height+.008*size);
        rear=standard(rear,row,.43*a,.18,c.s*.67-.59*side,side,c,gather);
        rear=staff(rear,row,.72*size,command+.44*cycle,t);
        vec2 back=vec2(x-.67*a-.38*(height-y),y-height-.023*size);
        rear=staff(rear,back,.71*size,command+.54*flicker,t);
        vec2 flank=vec2(x-.89*a-.51*(height-y),y-height+.013*size);
        rear=staff(rear,flank,.54*size,command+.32*cycle,t);
      }
      col=mix(col,rear,smoothstep(.58,.74,y)*(.51+.32*c.high));
    }

    vec2 q=vec2(x-seat+leaning*(y-height),y-height);
    float flutter=smoothstep(.307,.739,t);
    float width=a*(.39+.26*c.full+.12*c.high)*(.49+.51*flutter);
    float lengthY=(.139+.096*c.full+.063*c.high)*(.71+.29*size);
    vec3 foreground=standard(col,q,width,lengthY,c.s*.71+.84*side,side,c,flutter);
    foreground=staff(foreground,q,size*(.76+.24*c.full),front+.21*flicker,t);
    col=mix(col,foreground,rise*smoothstep(.23,.52,y));
    float bank=dLobe((x-a*.96)*17.);
    col+=mix(steel,gold,.64)*front*bank*(.13+.46*haze.g)*c.full;
    float floorY=ground()-.013+.018*compact;
    vec2 low=vec2(x,y-floorY);
    float feet=dLobe(low.y*14.);
    float respond=answer+.75*c.rest*envelope(c.cycle-.97,.34,.78);
    col+=mix(bronze,gold,haze.y)*feet*(.26+.52*respond)*(.49+.55*haze.x)*c.full;
    if(c.high>.5&&y<.37){
      float power=smoothstep(.47,.95,t);
      float pace=.14*(1.-power);
      float mass=.247*a;
      vec2 outside=low-vec2(3.26*mass,.018-pace);
      vec2 inside=low-vec2(1.74*mass,-.006-.92*pace);
      vec2 centre=low-vec2(0.,-.002-.14*(1.-lock));
      vec3 ranks=shield(col,outside,mass,t+.93,front);
      ranks=shield(ranks,inside,mass*1.16,t+.56,front);
      ranks=shield(ranks,centre,mass*1.32,t,respond);
      col=mix(col,ranks,smoothstep(.4,.77,t));
      vec2 point=centre-vec2(.0,.29*mass*1.32);
      col+=gold*lock*lance(point,.005+.006*respond)*(.29+.91*respond);
      col+=gold*respond*feet*dLobe(x*6.)*(.13+.64*haze.y);
    }
    vec2 air=vec2(sky.x+.007*sin(13.*y-.74*t),y+.026*t);
    float margin=smoothstep(.15,.42,x/uAspect)+.47*reach;
    col+=sun*sunPollen(air*26.+c.s,t)*(.14+.69*margin)*emphasis;
    if(c.full>.5)col+=sunLeaf((air+vec2(.023*t,.013*t))*13.+c.s,t,gold,sun)*(.31+.61*front)*margin;
    col+=gold*command*lance(sky,.007)*.81;
    return col*(.24+.76*smoothstep(.043,.18,y))*(.68+.32*c.full);
  }
`;export{r as order};
