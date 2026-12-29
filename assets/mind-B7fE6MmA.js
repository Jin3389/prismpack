import{f as e}from"./field-Ckg-GR_Q.js";import{s as t}from"./sky-B-BaR0YR.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";const i=e+t+`
  const vec3 azure=vec3(.106,.398,1.046);
  const vec3 sky=vec3(.184,.758,1.126);
  const vec3 pearl=vec3(1.02,1.063,1.174);
  const vec3 bronze=vec3(1.2,.736,.327);
  const vec3 ink=vec3(.006,.016,.067);

  vec3 focusStar(vec2 p,float width,float gain,vec3 tint){
    vec2 d=p/width;
    float r=length(d);
    float horizontal=dSoft(d.x*.068)*edgeLight(p.y,.00079);
    float vertical=dSoft(d.y*.16)*edgeLight(p.x,.00056);
    return tint*gain*(.3*dSoft(.39*r)+1.8*dLobe(r)+horizontal*.83+vertical*.74);
  }

  vec3 skyLens(vec2 p,Cast c,float focus,float flash){
    float t=c.t;
    float arc=(.091+.014*c.high)*clamp(5.34*(1.-uCard.w),.69,1.);
    vec2 q=spin2(.32+.018*sin(.37*t))*p;
    q.y*=mix(1.87,1.32,smoothstep(.10,.195,1.-uCard.w));
    float h=length(q)/arc;
    float inside=dFall(.986,1.013,h)*focus*c.full;
    // Two dissimilar arcs of grazing light skim the rim of the glass.
    float ny=q.y/arc,nx=q.x/arc;
    float shine=dLobe(2.91*(nx+.36*ny+.44*sin(t*.73+c.s)));
    float a=dLobe(2.19*(ny+.36-.13*sin(.93*t)))*smoothstep(-.4,.48,nx);
    float b=dLobe(2.86*(ny-.43-.17*sin(.81*t)))*dFall(-.49,.2,nx);
    float bevel=(h-1.)*arc;
    float caustic=edgeLight(bevel,.00114)+.23*edgeLight(bevel+.0042,.00092);
    float rim=a+b+.48*shine;
    vec2 skyPos=p*(1.-.37*inside*(1.-.75*h*h));
    vec3 col=night(skyPos,t,c.s,sky,pearl)*(.4+.48*focus+inside);
    col+=azure*(.24+.29*inside)*dSpot(p*vec2(6.,11.));
    col=mix(col,ink,inside*(.32+.32*dLobe((h-.68)*3.4)));
    col+=c.full*focus*rim*((sky*.91+pearl*shine+bronze*b*.6)*caustic+
      sky*(.38*dLobe(57.*bevel)+.38*dLobe((bevel+.008)*210.)*inside));
    // Both images share one limiting point. Remove the second spike as
    // they enter focus so the brightness never doubles at the handover.
    vec2 diff=vec2(.103,.025)*(1.-focus);
    col+=focusStar(p+diff,.005,.94*(1.-focus),sky);
    col+=focusStar(p-diff*.76,.004,.85*(1.-focus),bronze);
    float light=.75+.31*c.full+.55*c.high+.38*sin(t*1.42+c.s);
    col+=focusStar(p,.0052+.007*flash+.0017*c.high,focus*(light+2.1*flash),pearl);
    col+=sky*dSpot(p*vec2(4.5,114.))*focus*(.14+.7*flash+.22*c.next);
    col+=pearl*.52*dSpot(p*vec2(44.,25.))*flash;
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
    vec3 col=ink+azure*(.024+.129*n.g);
    if(y<.28)col+=skyLens(s,c,focus,flash)*smoothstep(-.28,-.108,s.y);
    if(y>.097)col+=night(p,.57*t,c.s,sky,pearl)*(.27+.55*readout)*smoothstep(.097,.32,y);
    // Finite cone grazing the outside of the print. Light moves
    // down the cone; the mount and the image never translate.
    float waist=(.5-.52*uCard.x)*uAspect;
    float edge=abs(p.x)-waist*(.965+.035*sin(3.14159*depth));
    float caustic=dLobe(24.*edge);
    float fleck=dTap(vec2(71.*edge+.38*n.w-.081*t,c.s-.9*y)).x;
    float sides=smoothstep(.025,.21,y)*dFall(.48,.77,y);
    col+=caustic*sides*((.08+.18*focus+.67*readout)*azure*(.52+n.z)+
         (sky+pearl*fleck)*(.08+.81*readout)*fleck*fleck);
    col+=sky*readout*(.044+.19*caustic+.16*flash*dLobe(p.x*7.))*(.38+n.x);
    if(p.y<end+.22){
      vec2 q=vec2(p.x,p.y-end);
      col+=azure*dSpot(q*vec2(4.,14.))*(.19+.46*readout)*focus;
      if(c.high>.5)col+=resolveSky(q,c,t-1.59,readout);
    }
    return col*(.21+.79*smoothstep(.041,.159,p.y));
  }
`;export{i as mind};
