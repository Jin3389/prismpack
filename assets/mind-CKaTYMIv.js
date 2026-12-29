import{d as e}from"./response-BqN3WFTr.js";import{s as t}from"./sky-B-BaR0YR.js";import"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-DwUOE2xA.js";import"./index-XOwBKQ0M.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-B4CUTh1F.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Y4j2QfyV.js";import"./ProofRedraw-DtKgzPQi.js";const m=e+t+`
  const vec3 azure=vec3(.106,.398,1.046);
  const vec3 sky=vec3(.184,.758,1.126);
  const vec3 pearl=vec3(1.02,1.063,1.174);
  const vec3 bronze=vec3(1.2,.736,.327);
  const vec3 ink=vec3(.002,.009,.044);

  vec3 focusStar(vec2 p,float width,float gain,vec3 tint){
    vec2 d=p/width;
    float r=length(d);
    float horizontal=dSoft(d.x*.135)*edgeLight(p.y,.00079);
    float vertical=dSoft(d.y*.30)*edgeLight(p.x,.00056);
    return tint*gain*(.3*dSoft(.39*r)+1.8*dLobe(r)+horizontal*.68+vertical*.55);
  }

  // One bright object, viewed through a polished crown and its rear surface.
  // The star field spans the whole aperture. Only the material coordinates
  // sampled through the lens are bent. The field stays fixed when it focuses.
  vec3 skyLens(vec2 p,Cast c,float focus,float flash){
    float t=c.t;
    float room=smoothstep(.10,.195,1.-uCard.w);
    float arc=(.091+.013*c.high)*mix(.684,1.,room);
    float angle=.308+.023*sin(.58*t+c.s);
    vec2 q=spin2(angle)*p;
    q.y*=mix(1.90,1.34,room);
    vec2 u=q/arc;
    float h=length(u);
    float aa=1.2*pixel/arc;
    float glass=c.full*smoothstep(.14,.89,focus);
    float clear=dFall(1.-aa,1.+aa,h);
    float inside=clear*glass;
    float thick=length(u-vec2(.034,-.095));
    float bevel=dFall(.997-aa,.997+aa,thick)*glass;
    float z=sqrt(max(.0001,1.-h*h));
    float edge=1.-z;
    float fresnel=edge*edge;
    vec3 baseStar=night(p,.29*t,c.s,sky,pearl);
    vec3 col=baseStar*(.7+.32*focus)+azure*.128*dSpot(p*vec2(6.,11.));
    vec3 ice=vec3(.37,.919,1.19);
    vec3 sun=vec3(1.172,.755,.322);
    if(h<1.18&&glass>.0){
      vec2 n=u/max(.001,h);
      float trace=dot(n,vec2(.42,.907));
      float roll=sin(t*.84+c.s);
      float facet=dLobe(4.7*(trace-.48+.15*roll));
      float mirror=dLobe(6.8*(trace+.43+.21*roll));
      float hilt=.06+.47*facet+.55*mirror;
      float backEdge=edgeLight(arc*(thick-1.),.00104);
      float chamfer=edgeLight(arc*(thick-.953),.00064);
      // Shadow between the near lip and the second, offset edge.
      vec3 under=vec3(.004,.013,.05)+azure*.21*hilt;
      under+=mix(azure,sun,facet)*(.36*chamfer+.84*backEdge)*(.24+1.36*mirror);
      under+=ice*backEdge*.63*facet;
      col=mix(col,under,bevel);
      if(clear>.0){
        // Refraction and dispersion are steepest at the outer bevel.
        vec2 refractPos=(.54+.70*edge)*u+vec2(.104,-.045)*z;
        vec2 band=spin2(-.61)*refractPos;
        float time=.023*t;
        vec4 a=dTap(band*vec2(3.6,5.4)+vec2(time+c.s,.0));
        float crest=band.y+.198-.24*band.x*band.x+.13*(a.w-.5);
        vec2 neb=vec2(band.x,crest);
        vec4 b=dTap(neb*vec2(14.,24.)+1.1*a.xy+time);
        vec4 f=dTap(neb*vec2(48.,95.)+1.21*b.wy+.11*a.rg);
        float seam=crest+.074*(b.g-.5)+.025*(f.b-.5);
        float hazy=dLobe(5.3*crest);
        float filament=dLobe(17.*seam);
        float bright=smoothstep(.29,.81,.52*b.w+.48*f.b);
        float look=dLobe(4.2*(band.x-.34*roll));
        float dust=bright*(.21+.81*filament)+.32*filament;
        vec3 jewel=vec3(.001,.012,.051)+vec3(.012,.083,.25)*z*z;
        jewel+=mix(azure,ice,b.z*b.z)*hazy*(.056+.60*dust)*(.47+look);
        jewel+=sun*(.081+.37*bright)*filament*(.2+.78*look);
        jewel+=night(arc*refractPos,.21*t,c.s,ice,pearl)*(.93+filament);
        // A curved caustic inside the far edge. It terminates in the
        // crown at grazing incidence instead of drawing a closed ring.
        float cut=dot(u,vec2(.47,.32))+.67*z;
        float line=cut-.185-.035*roll;
        float grazing=dLobe(4.1*(n.y+.52+.24*roll))*dFall(-.37,.12,n.x);
        float reflection=smoothstep(.08,.67,-trace)*smoothstep(.39,.86,h);
        jewel+=reflection*(azure*.31*dLobe(6.*line)+ice*.76*edgeLight(arc*line,.00114));
        jewel+=sun*reflection*edgeLight(arc*(line-.038),.00071)*(.36+.51*mirror);
        jewel+=ice*.46*grazing*edgeLight(arc*(h-.811+.058*n.y),.00104);
        // Split a broad window reflection into a hard edge and a deep skirt.
        float sweep=u.y+.36*u.x-.712+.53*u.x*u.x+.023*roll;
        float spec=dLobe((u.x+.26-.23*roll)*2.94);
        jewel+=spec*(ice*.83*edgeLight(arc*sweep,.00123)+azure*.38*dLobe(10.*sweep))*smoothstep(.38,.83,h);
        jewel+=fresnel*(azure*.67+ice*.36*hilt);
        jewel*=1.-.71*dLobe(39.*(h-.939));
        col=mix(col,jewel,inside);
      }
      float lip=edgeLight(arc*(h-.988),.00099);
      float bevelLine=edgeLight(arc*(h-.903),.00061);
      float glintA=dLobe(14.*(trace+.46+.24*roll));
      float glintB=dLobe(17.*(trace-.43+.31*sin(t*.61+c.s)));
      vec3 polish=mix(ice,sun,smoothstep(-.1,.55,n.y));
      col+=glass*((.17+.83*hilt)*polish*(lip+.7*bevelLine)+
                   pearl*(glintA+.86*glintB)*(lip*2.1+.29*dLobe(21.*(h-.975))));
    }
    // Both images contract into a single point; neither travels past it.
    vec2 diff=vec2(.104,.026)*(1.-focus);
    col+=focusStar(p+diff,.0047,.93*(1.-focus),ice);
    col+=focusStar(p-diff*.79,.0044,.92*(1.-focus),sun);
    float pulse=flash+.18*c.next;
    float light=.87+.29*c.full+.28*c.high+.115*sin(t*.99+c.s);
    vec2 rays=spin2(.215)*p;
    col+=focusStar(rays,.0037+.0039*pulse+.001*c.high,focus*(light+1.32*flash),pearl);
    // A narrow warm diffraction order over the cold lens.
    vec2 warmArc=vec2(rays.x,rays.y-.0034+.15*rays.x*rays.x);
    col+=vec3(1.,.69,.37)*edgeLight(warmArc.y,.00081)*dLobe(11.*warmArc.x)
        *focus*(.13+.58*flash+.17*pulse);
    col+=ice*dSpot(rays*vec2(15.,303.))*focus*(.056+.37*pulse);
    col+=azure*dSpot(p*vec2(13.,33.))*focus*(.14+.31*pulse);
    return col;
  }

  // A thin spiral of stars viewed at grazing incidence. Double angle via
  // Cartesian coordinates keeps the winding continuous through both poles.
  vec3 resolveSky(vec2 p,Cast c,float time,float readout){
    vec2 q=spin2(-.158)*p;
    q.y*=3.37;
    float r=length(q);
    float front=time-.92*r;
    float focus=smoothstep(-.22,.23,front);
    float arriving=envelope(front,.21,.46);
    float follow=envelope(c.cycle-.47-1.7*r,.43,.84)*c.rest;
    float gain=arriving+.57*follow;
    float turn=2.23*log(.029+r)-.077*c.t+.31*c.s;
    vec2 u=spin2(turn)*q;
    float arm=(u.x*u.x-u.y*u.y)/max(r*r,.00002);
    vec4 base=dTap(13.*u+c.s);
    vec4 dust=dTap(39.*u+.62*base.xz);
    vec4 filaments=dTap(129.*u+1.2*dust.yz);
    float cloud=.37*base.g+.44*dust.y+.19*filaments.b;
    float gas=smoothstep(.24,.74,cloud+.18*arm);
    float crest=dLobe((arm-.66+.31*(base.w-.5))*3.7);
    float shade=smoothstep(.3,.71,dust.b+.23*(filaments.x-.49));
    float fade=dLobe(r*4.56);
    float depth=smoothstep(-.06,.08,q.y);
    vec3 hues=mix(vec3(.173,.196,.791),sky,.26+.39*base.w+.27*depth);
    vec3 spiral=hues*((.21+.62*gas+.31*crest)*(.23+.8*shade)+.32*gain*gas);
    spiral+=bronze*(.3+.57*gain)*crest*cloud*cloud;
    // Keep the stars independent of the winding dust. What comes into
    // focus is stationary, with a thin amber population in the far arm.
    vec2 stars=p*vec2(1.,1.2)+c.s;
    float fine=dDust(stars,88.,1.42*c.t,.094);
    float gems=motes(stars*35.,1.1,.42,.83*c.t);
    spiral+=(pearl*fine+mix(sky,bronze,shade)*gems)*(.62+2.3*gas+.84*gain);
    spiral+=pearl*dSpot(q*vec2(17.,28.))*(.4+.49*gain);
    spiral+=bronze*(.71+.47*gain)*dSpot(q*vec2(30.,49.));
    spiral+=focusStar(p,.0031,.87+.67*gain,pearl);
    return spiral*fade*focus*(.83+.22*readout+.67*gain);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float origin=max(headroom()+.009,.5*(1.+uCard.w));
    float end=ground()-.039;
    float y=origin-p.y;
    float depth=sat(y/max(.1,origin-end));
    float focus=smoothstep(.085,.81,t);
    float flash=envelope(t-.81,.179,.52)*(.32+.31*c.full+.37*c.high);
    float delay=.78*depth;
    float front=t-.81-delay;
    float flare=envelope(front,.215,.47);
    float relay=c.rest*envelope(c.cycle-.79*depth,.48,.86);
    float readout=(flare+.32*relay)*(.23+.32*c.full+.45*c.high);
    vec2 s=vec2(p.x,p.y-origin);
    vec4 n=dTap(spin2(.36)*p*vec2(12.,4.)+vec2(c.s,.052*t));
    vec3 col=ink+azure*(.014+.060*n.g);
    if(y<.28)col+=skyLens(s,c,focus,flash)*smoothstep(-.28,-.108,s.y);
    col+=sky*dSpot(vec2(11.*p.x,47.*(p.y-uCard.w)))*focus*c.full*(.083+.22*flash+.045*relay);
    if(y>.097)col+=night(p,.57*t,c.s,sky,pearl)*(.27+.55*readout)*smoothstep(.097,.32,y);
    // Finite cone grazing the outside of the print. Light moves
    // down the cone; the mount and the image never translate.
    float waist=(.5-.52*uCard.x)*uAspect;
    float edge=abs(p.x)-waist*(.965+.035*sin(3.14159*depth));
    float caustic=dLobe(24.*edge);
    float fleck=dTap(vec2(71.*edge+.38*n.w-.081*t,c.s-.9*y)).x;
    float sides=smoothstep(.025,.21,y)*dFall(.48,.77,y);
    col+=caustic*sides*((.045+.094*focus+.64*readout)*azure*(.52+n.z)+
         (sky+pearl*fleck)*(.042+.81*readout)*fleck*fleck);
    col+=sky*readout*(.032+.17*caustic+.10*flash*dLobe(p.x*7.))*(.38+n.x);
    if(p.y<end+.22){
      vec2 q=vec2(p.x,p.y-end);
      col+=azure*dSpot(q*vec2(4.,14.))*(.19+.46*readout)*focus;
      // The orbit is resolved through the two facets of the same focus.
      // The central star occludes the near edge of the impression.
      vec2 facet=vec2(q.x,q.y-.039-.081*q.x);
      float distanceToFix=abs(q.x);
      float gather=envelope(t-.81-.76*depth-.74*distanceToFix,.18,.58);
      float reply=.37*relay+.84*gather;
      float glass=.35+.65*smoothstep(.014,.054,distanceToFix);
      // Focus moves from the rim to the image, the reflected lower
      // facet bows into the projected orbit at exactly the focus time.
      float imaging=c.high*smoothstep(1.23,1.85,t);
      facet.y+=imaging*(.013-.125*q.x*q.x);
      glass*=.82-.51*imaging;
      col=impression(col,facet,c,sky,.52+.45*n.r,reply,glass);
      if(c.high>.5)col+=resolveSky(q,c,t-1.59,readout);
    }
    col=strike(col,p,c,sky,.369,n.g,.87*readout);
    return col*(.21+.79*smoothstep(.041,.159,p.y));
  }
`;export{m as mind};
