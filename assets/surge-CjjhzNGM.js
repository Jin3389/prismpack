import{a as e}from"./air-DCgKqfgS.js";import{t}from"./water-CQFUn7d7.js";import{b as a}from"./surface-BrmYJKpR.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const d=e+t+a+`
  const vec3 foam=vec3(.75,1.04,1.12);
  const vec3 cyan=vec3(.025,.721,.874);
  const vec3 depthBlue=vec3(.018,.161,.591);
  vec3 skylight(vec2 p,Cast c,float crest,float strength){
    float t=c.t;
    float x=p.x;
    float under=p.y-.026+1.21*x*x;
    float radius=length(vec2(x,under*2.1));
    float dist=radius-crest;
    vec2 lens=vec2(x,under);
    // A shallow, radiating compression of the water surface refracts
    // the caustic field without reversing its phase.
    lens-=.119*lens*dLobe(26.*dist);
    vec4 v=tmCloud(lens*vec2(6.,20.)+vec2(c.s,-.26*t),t);
    vec2 focus=blueNet(lens*vec2(11.,46.)+v.yw*.86,.76*t);
    float caustic=focus.x*(.45+.61*focus.y);
    float r=under+.037*(v.b-.47)+.011*(focus.y-.63);
    float w=1./(.142+abs(p.y-.078));
    vec4 shade=dTap(vec2((x-.034)*w*6.1+.19*t,c.s+.15*t));
    vec4 silk=dTap(vec2((x-.034)*w*16.+.23*t,26.+.04*t));
    float fan=.18+.54*shade.g*shade.g+.32*silk.r*shade.w;
    float well=dSpot(vec2((x-.037)*6.7,r*11.));
    float flash=dLobe((dist+.017*(v.g-.52))*53.)*strength;
    vec3 top=depthBlue*(.21+.44*v.x)+cyan*(.15+.54*v.w+.36*flash);
    top+=foam*(caustic*(.17+.81*well+.22*flash)+.25*well);
    top+=vec3(.39,.8,1.)*well*(.33+fan+.16*strength);
    vec3 rays=cyan*fan*(.44+.56*well+.32*strength)+depthBlue*.27;
    rays+=foam*fan*well*(.47+.66*strength);
    return mix(rays,top,smoothstep(-.072,.002,r))*smoothstep(-.53,-.072,r);
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t,dt=c.lapse;
    float a=abs(uv.x-.5),x=(uv.x-.5)*uAspect;
    float y=uv.y-contact()+.024;
    float side=smoothstep(-.078,.078,x)*2.-1.;
    float hit=envelope(dt,.126,.47);
    float wave=smoothstep(.32,1.19,t);
    float pass=envelope(dt-.25,.34,.74);
    float back=smoothstep(.97,1.66,t);
    float clock=.094*t+.278*wave;
    float swell=.26+.23*c.full+.13*c.high;
    vec3 bg=vec3(.004,.026,.076)+depthBlue*(.09+.21*uv.y);
    if(uv.y>.393){
      float ring=.016+.262*smoothstep(.31,1.23,t);
      bg+=skylight(vec2(x,uv.y-summit()),c,ring,hit+.74*pass+.51*c.next)*swell*smoothstep(.393,.562,uv.y);
    }
    float flank=smoothstep(.079,.479,a);
    float delay=.32*a+.067*side;
    float slap=envelope(dt-delay,.21,.47);
    float tide=.68+.22*sin(1.72*t+.83*side+c.s)+.1*sin(2.69*t-10.*x);
    float pressure=envelope(dt-delay-.117,.256,.76)+.48*c.next;
    float bankHeight=.037+.055*c.full+.075*c.high;
    float roll=bankHeight*tide+(.068+.098*c.full+.178*c.high)*pressure;
    // The two lips are pinned to the trough. The centre buckles before
    // either crest rises. Only their returns carry a lateral time offset.
    float curl=flank*flank;
    float eddy=sin(19.*y-2.1*t+c.s);
    vec4 curlNoise=inkCloud(vec2(x*12.+c.s,(y-.46*clock)*16.));
    curl*=.92+.12*eddy+.71*(curlNoise.w-.5);
    float height=.011+curl*roll-.052*hit*dLobe(9.*x);
    if(y-height<.318){
      vec2 chop=tmWave(x+.029*c.s,t,.43+pressure);
      float front=y-height-chop.x;
      vec2 sheet=vec2(x-.41*side*.278*wave-.023*t,y-.28*height-.46*clock);
      vec4 f=tmCloud(sheet*vec2(16.,18.)+c.s,t);
      vec4 g=dTap(sheet*vec2(63.,92.)+1.21*f.wz);
      float detail=.82*f.x+.18*g.y;
      float d=front-(.029+.046*curl)*(detail-.51);
      vec2 n=blueNet(sheet*vec2(15.,25.)+vec2(f.w+chop.y*.22,f.z),t);
      float slope=clamp(fwidth(d)*.47,.001,.009);
      float lip=dSoft(116.*d),edge=dLobe((d+.009*(g.y-.5))/(.0014+slope));
      float cap=dLobe((d+.029*(n.y-.64)+.014*(g.b-.47)) * 116.);
      float thick=dLobe((d+.024)*19.);
      float face=(.36+.87*f.b)*(.67+.36*g.z);
      float froth=smoothstep(.34,.74,.63*g.w+.37*f.y+.22*lip);
      vec3 body=depthBlue*(.22+.48*f.z+.43*thick);
      body+=cyan*(.11+.29*n.x+.49*thick)*face;
      body+=foam*(.09+.12*thick+.16*slap)*n.x*face;
      body+=cyan*lip*(.42+.38*n.y);
      bg=mix(bg,body,dFall(-.024,.021,d)*(.63+.37*flank));
      bg+=foam*(.51*lip+.79*edge+.31*thick*froth)*face*(.34+.41*c.full+.49*slap+.41*pressure);
      bg+=cyan*thick*(.19+.34*slap)*froth;
      bg+=foam*cap*froth*(.22+.34*pressure+.29*c.full);
      bg+=foam*dSoft(97.*(d+.024-.026*(f.z-.38)))*n.x*(.29+.41*slap);
      // Lateral spray and bubbles entrained by the wave occupy different depths.
      float travel=clamp(dt-.014,.0,1.5);
      float flight=.52*travel-.48*travel*travel;
      vec2 splash=vec2(x-side*.052*wave,y-.56*roll*curl-flight);
      float spray=dLobe(13.*splash.y)*envelope(dt-.46,.45,.79);
      bg+=tmSpray(splash,1.,.0,spray*(.26+.59*flank),.19*side);
      if(c.full>.5)bg+=cyan*dLobe((d+.052+.035*f.b)*31.)*n.x*(.21+.41*c.tail);
      if(c.high>.5)bg+=foam*(.14+.32*slap)*froth*dLobe((d+.017*(g.r-.45))*55.);
    }
    float mask=(.16+.84*flank)*smoothstep(.025,.166,uv.y)*dFall(.79,.96,uv.y);
    vec2 stream=vec2(x-.018*sin(12.*y-t)-.042*side*wave,y-.18*wave);
    bg+=tmFilm(stream,.068,t,24.,.54,.0)*mask*(.33+.31*pass+.39*c.full);
    if(c.full>.5){
      vec2 wake=vec2(x+.014*sin(.94*t-21.*y),y-.19*wave-.016*back);
      bg+=tmFilm(wake,.107,t,15.,.62,.0)*mask*(.37+.24*c.high+.18*c.next);
      if(c.high>.5){
        bg+=tmFilm(stream+vec2(1.7,.47),.127,t,10.7,.72,.0)*mask*.71;
      }
    }
    return bg*(.39+.61*smoothstep(.024,.172,uv.y))*(.71+.29*c.full);
  }
`;export{d as surge};
