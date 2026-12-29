import{bamboo as e}from"./calm-EolRnpdi.js";import{t}from"./tide-CYgNxkNN.js";import"./response-D8Er_AZL.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-D_rG7Lfl.js";import"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-VzZSoJ5B.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D6Rap6bt.js";import"./ProofRedraw-DtKgzPQi.js";const w=e+t+`
  const vec3 saffron=vec3(1.14,.589,.112);
  const vec3 ivory=vec3(1.12,1.041,.834);
  const vec3 citron=vec3(.782,.936,.382);

  // Folded petal in a curved local frame. Rim thickness is in pixels
  // and striae follow the changing width, all the way to the common tip.
  vec3 petal(vec3 col,vec2 p,vec2 tip,float width,float bow,
             float k,float time,float light,float nearSide){
    float along=dot(p,tip)/max(.0001,dot(tip,tip));
    if(along<.0||along>1.)return col;
    float h=along;
    float lengthwise=h*(1.-h);
    float arc=4.*lengthwise;
    float offset=dot(p,vec2(tip.y,-tip.x))/length(tip);
    float bend=bow*arc*(.52+.74*h);
    float span=width*pow(max(.0,arc),.64)*(1.-.54*h*h);
    float d=offset-bend-.12*width*arc*sin(4.*h+k);
    float shell=span-abs(d);
    // A narrow contact shadow sits on the UNDERLYING petal. It is
    // strongest at the attached end and disappears along the free tip.
    float contact=1.-smoothstep(.0,.007+pixel,-shell);
    col*=1.-.41*contact*arc*(.32+.68*nearSide)*(1.-h*.52);
    if(shell<-pixel)return col;
    float v=clamp(d/max(.0001,span),-1.,1.);
    float mid=v-.17*sin(k+h*2.6);
    float fold=abs(mid);
    float thickness=sqrt(max(.0,1.-v*v))*arc;
    float curl=.67*v+.24*sin(4.4*h+k)*arc;
    float slope=mid*(1.28-.61*h)+.48*curl*curl;
    float rim=edgeLight(shell,.00067);
    float spine=edgeLight(mid*span,.00048);
    // Long fibres are carried along the petal. Fade higher frequencies
    // as they get narrower than a pixel, especially near the tip.
    float detail=smoothstep(5.7,17.,span/pixel);
    float trace=mid*(1.-.19*h)+.056*sin(k+4.*h);
    vec4 n=dTap(vec2(2.7*h,9.4*trace)+k);
    vec4 fine=dTap(vec2(h*4.1,22.*trace+.6*n.y)+k);
    float strands=.69*(n.w-.5)+.46*(fine.z-.5)*detail;
    float filaments=dLobe(8.*(fine.y-.46))*detail;
    float thin=1.-.65*thickness;
    float pass=smoothstep(.07,1.04,h+.13*fold+.075*strands);
    float radiance=light*(.31+.71*pass+.13*strands);
    float grazing=dLobe(3.3*(slope-.57-.13*sin(.85*time+k)));
    float crest=dLobe(4.8*(h-.65-.16*v+.061*sin(.76*time+k)));
    float shade=smoothstep(-.69,.44,slope+.28*h);
    vec3 base=mix(pine*.64,moss*.79,.17+.61*shade);
    vec3 transmitted=mix(jade*.87,vec3(.926,1.023,.62),pass);
    vec3 leaf=base*(.31+.47*pass)*(.94-.39*nearSide);
    leaf+=transmitted*radiance*(.24+.23*thin+.22*shade+.22*strands);
    leaf+=citron*radiance*(.19+.15*pass-.14*nearSide)*(.45+.55*arc);
    leaf+=saffron*radiance*(.32-.24*nearSide)*(.31+.69*arc);
    leaf+=ivory*radiance*(.19*grazing+.16*pass)*crest;
    leaf+=mix(jade,ivory,h)*radiance*(.082*filaments+.163*spine)*arc;
    float vellum=.31+.42*pass+.21*shade+.24*n.z;
    leaf+=mix(saffron,ivory,h)*vellum*rim*(.17+.62*light);
    leaf+=ivory*dSoft(shell*214.)*(.057+.16*light)*pass;
    return mix(col,leaf,smoothstep(-pixel,pixel,shell)*(.86+.1*nearSide+.04*thickness));
  }

  vec3 bloom(vec3 bg,vec2 p,Cast c,float beat,float strength,float lift){
    float t=c.t;
    float first=smoothstep(.11,.64,t);
    float room=clamp(uAspect*2.34,.77,1.08);
    float day=lift*c.high;
    float pulse=strength*envelope(beat-1.64,.47,.84);
    float flare=first*(.12+.16*c.full)+.32*day+.53*pulse;
    float haloY=-.045+.046*lift+.039*day;
    vec2 light=p-vec2(.0,haloY);
    vec2 upright=light/max(.008,length(light));
    vec4 air=dTap(upright*8.+c.s+.057*t);
    vec4 thin=dTap(upright*25.+c.s+.11*t+air.xw*.36);
    float ray=.61*air.g+.39*thin.y;
    float haze=dSpot(light*vec2(6.1,12.));
    float beam=smoothstep(.27,.81,ray)*haze*(.36+.51*smoothstep(-.058,.02,light.y))*smoothstep(.008,.058,length(light));
    bg+=moss*(.49+.32*air.r)*haze*first;
    bg+=saffron*(.19*haze+.51*beam)*flare;
    bg+=citron*flare*dSoft(11.*light.y)*.14;
    // Opening angle is independent of height. The flower never moves
    // vertically when the sun rises. Only the lower petal tips roll out.
    float scale=(.69+.152*c.full+.21*c.high)*(.78+.22*first);
    vec2 local=vec2(p.x/room,p.y+.089)/scale;
    vec2 wing=vec2(abs(local.x),local.y);
    float k=c.s+step(.0,p.x)*.69;
    float flutter=.0031*sin(1.26*t+k);
    float fan=smoothstep(.21,.92,t);
    float open=smoothstep(.48,1.28,t);
    float heart=smoothstep(.78,1.54,t);
    if(c.full>.5){
      vec2 tip=vec2(.031+.131*fan,.064+flutter);
      bg=petal(bg,wing,tip,.031,-.021,k+2.,t,first*.53+.61*strength*envelope(beat-.68,.32,.42),.83);
      bg=petal(bg,wing,vec2(.026+.101*fan,.113-.015*fan+flutter),
          .032,-.013,k+4.,t,.63*first+.61*strength*envelope(beat-.84,.34,.51),.36);
    }
    vec2 middle=vec2(.016+.07*open,.128-.005*open+flutter);
    float answer=first*.52+strength*envelope(beat-1.14,.32,.55)*.78;
    bg=petal(bg,wing,middle,.034,-.009,k+7.,t,answer,.21);
    bg=petal(bg,wing,vec2(.009+.032*heart,.14-.009*heart+flutter),
        .028,.006,k+5.,t,.57*first+.46*pulse,.0);
    bg=petal(bg,local,vec2(.0,.143-.067*heart),.034,.002*sin(c.s),c.s,t,.62*first+.71*pulse,.0);
    float lit=dSpot(light*vec2(15.,19.));
    bg+=saffron*lit*flare*.56;
    if(day>.0){
      // Petals can open wider on a short screen, but the light source
      // is a sphere. Undo the local vertical scale before tracing its rim.
      float r=length(light*vec2(1.,roomScale()));
      float solar=min(.022+.006*day,.89*(1.-horizon()-.040*roomScale()));
      float limb=dFall(solar-pixel,solar+pixel,r);
      bg=mix(bg,mix(ivory*1.41,saffron,pow(sat(r/solar),3.)*.37),limb*day);
      bg+=saffron*day*dSoft(53.*(r-solar))*(.19+.29*pulse);
      bg+=ivory*day*edgeLight(r-solar,.0013)*.71;
    }
    bg+=ivory*glint(light,.009+.021*pulse)*flare;
    // Front row passes in front of the disc as it clears the bowl.
    bg=petal(bg,wing,vec2(.018+.119*open,.082-.032*open+flutter),.029,-.016,
      k+8.,t,answer+.17*pulse,.94);
    bg=petal(bg,wing,vec2(.007+.079*heart,.092-.025*heart+flutter),.028,-.013,
      k+1.,t,.46*first+.55*pulse,.7);
    vec2 folded=vec2(.004+.047*heart,.092-.038*heart+.42*flutter);
    bg=petal(bg,wing+vec2(.004,.0),folded,.022,.006,k+3.,t,.82*first+.36*pulse,.47);
    bg=petal(bg,local,vec2(.002*sin(c.s),.053-.015*heart),.021,
         .0,c.s+4.,t,.79*first+.47*pulse,.83);
    vec2 lamp=local-vec2(.0,.067);
    float pollen=heart*(.47+.71*pulse);
    bg+=saffron*pollen*dSpot(lamp*vec2(26.,44.));
    bg+=ivory*glint(lamp,.009+.003*pulse)*pollen;
    float base=dSpot(local*vec2(12.,46.));
    bg+=moss*(.14+.23*first)*base;
    bg+=saffron*.29*first*dSpot((local-vec2(.0,.018))*vec2(32.,71.));
    bg+=saffron*(.22*flare+.29*pulse)*dSpot(light*vec2(17.,25.));
    return bg;
  }

  // A path of sun flecks, projected down the plane of the water.
  // Radiance falls off from the actual solar axis and the ripple
  // changes the normal consulted for both the gold and green reflections.
  vec3 lake(vec2 p,Cast c,float beat,float power,float lift){
    float t=c.t;
    float h=p.y-ground()+.036;
    float scale=.158/max(.076,.178-h);
    vec2 q=vec2(p.x,.29)*scale;
    vec4 a=dTap(q*vec2(23.,65.)+vec2(c.s,.37*t));
    vec4 b=dTap(q*vec2(52.,207.)+a.bg*.87+vec2(.078*t,-.53*t));
    vec4 s=dTap(q*vec2(112.,392.)+.94*b.xy+vec2(c.s,.57*t));
    float age=beat-1.34;
    float dist=length(q-vec2(.0,.26));
    float reach=age-1.32*dist;
    float wave=power*envelope(reach-.107,.12,.83);
    float face=sin(65.*reach+3.3*(a.w-.5))*wave;
    float tilt=a.x-.5+.46*(b.y-.5)+.27*(s.z-.5)+.21*face;
    float x=p.x+.11*tilt;
    float y=h+.037*tilt;
    float dawn=c.high*lift;
    float width=.021+.021*dawn+.016*wave;
    float road=dSoft(x/width);
    float image=dSpot(vec2(x/width,26.*y));
    float source=(.22+.36*c.full)*lift+.51*dawn;
    float slope=.46*b.w+.32*s.r+.22*a.g+.096*face;
    float shine=smoothstep(.52,.79,slope);
    float spec=dLobe(16.*(tilt+.29*h))*smoothstep(.34,.72,s.g)*road;
    float sparkle=shine*shine*(.31+.87*road);
    float luminous=source*(.49+.33*wave);
    vec3 col=mix(deep,pine,.41+.54*a.b);
    col+=moss*(.083+.21*abs(tilt)+.16*shine)*(.59+.41*c.full);
    col+=jade*wave*(.086+.26*face*face)*(.34+.48*b.g);
    col+=citron*.15*road*source;
    col+=saffron*luminous*(.38*image+.39*road+.89*sparkle);
    col+=ivory*shine*road*source*(.26+.67*dawn+.53*wave);
    col+=ivory*spec*source*(.23+.69*dawn+.27*wave);
    float edge=reach-.065+.024*tilt;
    col+=ivory*edgeLight(edge,.003)*power*smoothstep(.0,.12,age)*(.22+.36*a.w);
    return impression(col,p-vec2(.0,ground()-.009*tilt),c,citron,.32+.67*b.y,.28*wave,.86-.53*road);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float beat=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float lift=smoothstep(.74,1.99,c.t);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 head=vec2(p.x,(p.y-horizon())/roomScale());
    vec4 mist=billow(p*vec2(8.,5.)+c.s,c.t*.22);
    float reply=power*envelope(beat-1.26+.51*(p.y-ground()),.24,.57);
    float lane=dSoft((abs(p.x)-shoulder())*21.);
    vec3 col=pine*.72+moss*mist.b*(.23+.38*lane);
    col+=citron*lane*mist.g*(.23*lift+.41*reply);
    col+=silk*motes(p*38.+vec2(c.s,-.66*c.t),1.23,.79,c.t)*(.16+.63*reply+.27*c.high);
    if(head.y>-.21)col=mix(col,bloom(col,head,c,beat,power,lift),smoothstep(-.21,-.116,head.y));
    if(p.y<ground()+.09)col=mix(col,lake(p,c,beat,power,lift),dFall(ground()+.01,ground()+.09,p.y));
    col=strike(col,p,c,citron,.29,mist.g,reply);
    return col*(.16+.84*smoothstep(.032,.16,p.y));
  }
`;export{w as lotus};
