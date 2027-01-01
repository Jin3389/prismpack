import{a as e}from"./air-CWBKj6JX.js";import{f as t,m as o}from"./heat-D0didjbR.js";import{l as a}from"./cinders-Ib2SXoRB.js";import{h as l}from"./combustion-BdLUHYlA.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const m=e+t+o+a+l+`
  // One rest profile for the ignition line, cooling coals and the
  // lower limit of both flame layers. Fuel stays fixed as heat climbs.
  float rimAt(float x,float k){
    vec4 b=dTap(vec2(11.*x,k));
    vec4 s=dTap(vec2(39.*x,k+7.1)+.57*b.yw);
    vec4 f=dTap(vec2(138.*x,k+1.9)+.72*s.rb);
    return .061*(b.x-.5)+.031*(s.z-.5)+.012*(f.w-.52)+.04*x*x;
  }
  vec3 bed(vec3 sky,vec2 p,float y,Cast c,float flash,float current){
    // Project cracks on the floor, not along the jagged silhouette.
    vec2 rock=vec2(p.x*12.+c.s,p.y*28.)/(1.-min(.33,1.9*p.y));
    vec4 plate=forgeFlow(rock);
    vec4 grit=dTap(rock*5.+plate.zx);
    float seam=abs(.73*plate.b+.24*plate.r+.03*grit.g-.53);
    float crack=dSoft(52.*seam);
    float core=.47+.34*dLobe((p.x-.083*sin(c.t))*12.)+.51*flash+.2*c.next;
    vec4 melt=inkCloud(vec2(14.*p.x+c.s,35.*p.y-.91*current));
    float coal=.25+.66*plate.g+.36*grit.w;
    vec3 stone=vec3(.089,.026,.018)*(.53+grit.b)*plate.x;
    stone+=brFlame(core*(.38+.86*melt.z))*(.83*crack+.12)*dLobe((y+.048)*9.);
    // The near crust occludes the same hot layer that illuminates it.
    float d=y+.023*(plate.y-.49)+.014*(grit.w-.5);
    float glow=dLobe((d+.006)*26.)*(.39+.68*melt.z);
    float window=smoothstep(-.057,.035,d+.031*crack);
    vec3 light=mix(stone,sky,window);
    light+=brFlame((.43+.48*coal+.26*flash)*glow)*(.17+.58*crack+.4*plate.x);
    light+=hotAsh*glow*(.17+.34*flash)*(.31+grit.r);
    return light;
  }
  // Advection travels upward through a changing envelope. There is no
  // time scaling by pulse height or reset when the idle cycle starts.
  vec3 tongues(vec2 p,Cast c,float current,float k,float lift,float drive,float layer){
    float y=p.y;
    if(y>2.62*(.038+lift))return vec3(.0);
    vec2 q=vec2(p.x,y-current);
    vec4 a=forgeFlow(q*vec2(9.,6.)+vec2(k,.16*c.t));
    q.x+=.118*(a.w-.5)+.036*sin(18.*q.y+1.3*a.b);
    vec4 b=forgeFlow(q*vec2(23.,9.2)+vec2(k,.37*c.t)+1.08*a.xz);
    vec4 m=dTap(q*vec2(67.,18.)+1.69*b.gb+.97*a.ww);
    vec4 skin=dTap(q*vec2(126.,42.)+1.27*m.yw+1.72*a.wz);
    float v=.38*a.x+.36*b.z+.19*m.x+.07*skin.g;
    float oxygen=.45+.49*a.g+.29*m.r;
    float hot=(v-.47)*2.47+.42*(m.g-.47);
    float fill=1.-y/(.038+lift)+hot;
    float mask=smoothstep(-.24,.3,fill);
    float ember=smoothstep(-.08,.95,fill);
    float thread=dLobe((fill-.11)*7.)*(.37+.63*m.b);
    float wick=.73+.57*b.r+.26*(skin.z-.5);
    // Cool seams and bright tongues are carried by the same fuel.
    // Leave gaps between the tongues even during the first flare.
    float fuel=smoothstep(.38,.62,.52*a.z+.33*b.x+.15*m.y);
    float heat=mask*(.14+.63*ember+.16*thread)*(.37+.41*drive)*oxygen*wick;
    vec3 front=brFlame(heat);
    front+=ruby*thread*(.093+.22*mask)+hotAsh*dLobe((fill-.34)*8.)*.38*ember;
    front+=hotAsh*(.08+.41*drive)*mask*dLobe(y*14.);
    float root=dLobe((y-.024+.031*(b.z-.4))*22.);
    front+=sunCore*pow(max(.001,wick*.81),3.)*root*mask*(.11+.38*drive);
    return front*layer*(.23+.85*fuel);
  }
  // A hot core climbs up the outside and rolls inward beneath the soot.
  // Distance along the curled flame sets both the ignition delay and flow.
  vec3 rollover(vec2 p,Cast c,float upper){
    float side=sign(p.x);
    float x=abs(p.x);
    float toTop=upper-p.y;
    float along=upper+.08-toTop-.82*x;
    float bend=1.65*x*x;
    float path=toTop+.037-bend;
    float push=envelope(c.lapse-.36-.39*(.22-x),.26,.61);
    float pulse=envelope(c.cycle-.5*(.22-x),.55,1.13)*c.rest;
    float stream=.114*c.t+.251*smoothstep(.51,1.53,c.t);
    float reach=.42+.64*push+.29*pulse;
    float dist=path+.017*sin(16.*p.x-2.*c.t+c.s);
    vec2 st=vec2(along-stream+c.s+side,dist);
    vec4 a=forgeFlow(st*vec2(5.7,14.));
    vec4 b=dTap(st*vec2(18.,53.)+a.xy*1.59);
    vec4 m=dTap(st*vec2(34.,114.)+b.wy+a.zy*.89);
    float curl=dist+.109*(a.r-.52)+.047*(b.x-.49)+.018*(m.w-.5);
    float hollow=dLobe((curl-.036)*21.);
    float falloff=dLobe(curl*(17.-4.*push));
    float hot=.23+.48*a.g+.32*b.z+.29*m.x;
    float ribbon=dSoft((curl+.018*(m.y-.59))*111.);
    float flare=hot*(.81*falloff+.35*ribbon)*reach;
    float extent=smoothstep(.0,.11,x)*dFall(.047,.312,toTop);
    vec3 heart=vec3(1.,.77,.19)*ribbon*reach*(.21+.71*m.g);
    return (brFlame(flare)+heart+hotAsh*.39*reach*ribbon+.32*ruby*reach*hollow)*extent;
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-contact()+.052);
    float a=abs(uv.x-.5);
    float flank=smoothstep(.125,.449,a);
    float ignition=t-.54;
    float strike=envelope(ignition,.186,.368);
    float rim=rimAt(p.x,c.s);
    float foot=p.y-rim;
    vec2 above=vec2(p.x,p.y-rim*dFall(.058,.214,p.y));
    float altitude=max(.0,above.y);
    float travel=ignition-.51*altitude;
    float unload=envelope(travel,.23,.56);
    float up=.154*t+.324*smoothstep(.31,1.22,t);
    float k=c.s;
    float shoulder=uv.y-summit()+.027;
    float wave=envelope(travel,.186,.467);
    float drive=.31+.28*c.full+.18*c.high+.45*wave+.24*c.next;
    float rising=.046+.088*c.full+.076*c.high+.229*unload;
    float roll=.056*sin(2.11*t+3.43*p.x+k)+.042*sin(1.32*t+17.*p.x);
    float height=.029+.061*drive+flank*(rising+roll+.095*c.next);
    height*=.84+.14*sin(28.*p.x+.63*t+k)+.19*wave;
    vec3 bg=vec3(.026,.005,.014);
    vec2 smoke=vec2(p.x,uv.y-.047*t-.149*smoothstep(.59,1.47,t));
    vec4 soot=inkCloud(smoke*vec2(8.,7.)+k);
    bg+=vec3(.177,.022,.022)*soot.g*(.22+.87*flank+.97*wave);
    bg+=ruby*drive*(.174+.17*wave)*dLobe(6.*(p.y-.073));
    if(shoulder>-.34){
      // Hot gas reaches the shoulders first, then turns inward.
      float rollTime=ignition-.51*(summit()-contact()+.052)-.43*max(.0,.191-abs(p.x));
      float crown=envelope(rollTime,.237,.621);
      float push=.28*c.full+.29*c.high+.78*crown+.41*c.next;
      float u=shoulder+.71*p.x*p.x-.042+.048*(soot.b-.48);
      vec2 flow=vec2(p.x*.94,smoke.y-.07*up);
      flow.x+=.054*sin(8.*smoke.y+.3*t+k);
      vec4 plume=bank(flow*vec2(6.7,9.7),t,k);
      vec4 charred=forgeFlow(flow*vec2(14.,25.)+plume.gb);
      float r=u+.206*(plume.y-.48)+.039*(charred.x-.45);
      float rim=dLobe(r*43.);
      float backlit=dLobe((r+.034)*10.);
      float smokeMask=smoothstep(-.027,.011,r);
      float heat=push*(.36+.61*plume.z)*(.65+.64*charred.g);
      vec3 sky=vec3(.104,.028,.035)*(.23+1.28*plume.x);
      sky+=brFlame(.64*heat)*(.52*rim+backlit*(.32+.72*charred.x))*(1.-.89*smokeMask);
      sky+=hotAsh*rim*(.22+.74*heat)*charred.z;
      sky+=ruby*.34*dSoft((r-.017)*66.)*plume.w*push;
      bg+=sky*smoothstep(-.34,-.084,shoulder);
    }
    vec3 behind=bg;
    if(foot>-.118){
      bg+=tongues(above,c,up,k,height,drive,1.);
      if(c.full>.5){
        vec2 nearP=vec2(p.x*1.32,above.y+.014);
        bg+=tongues(nearP,c,up*1.39,k+9.,.41*height,drive,.33);
      }
    }
    if(c.high>.5){
      float crownY=summit()-contact()+.052;
      if(p.y>crownY-.32)bg+=rollover(p,c,crownY)*smoothstep(.47,.86,t)*(.47+.28*wave);
      // Pale cores belong to the rising tongues. The ember sheet and the
      // glow at the base are cropped together by the fuel below.
      if(foot>-.103&&p.y<crownY+.12){
        vec2 flame=vec2(p.x,above.y-1.17*up);
        vec4 wick=forgeFlow(flame*vec2(18.,5.)+k);
        vec4 skin=dTap(flame*vec2(52.,13.)+1.51*wick.rg);
        float tip=.094+flank*(.18+.37*unload+.13*c.next)+.265*(wick.w-.47)+.118*(skin.b-.47);
        float fire=smoothstep(-.04,.14,tip-above.y);
        float heat=.49+.66*wave+.39*c.next;
        float gold=smoothstep(.27,.74,.57*wick.z+.43*skin.r);
        float knot=.55*wick.w+.26*skin.b+.19*skin.g;
        float white=fire*heat*(.11+gold)*smoothstep(.39,.69,knot);
        float fume=smoothstep(.23,.69,wick.y+.31*(skin.x-.5));
        bg=mix(bg,brFlame(.65+.32*skin.x)*.42,.32*fume*fire);
        bg+=vec3(1.,.94,.58)*white*(.82+1.19*flank);
        bg+=vec3(.66,.49,.28)*heat*fire*dLobe((knot-.64)*19.);
      }
    }
    if(foot>-.101&&foot<.41){
      // Air gaps open where the hot seam is interrupted. Their roots
      // stay put while convection carries narrow bands up the flanks.
      float wind=.093*max(.0,foot)*sin(25.*foot-4.*up+k);
      float gas=dTap(vec2((p.x+wind)*32.+k,foot*5.-3.7*up)).g;
      float feed=dTap(vec2(p.x*27.,k)).r;
      float core=smoothstep(.29,.69,.71*gas+.29*feed);
      float tongue=smoothstep(.34,.71,.69*feed+.31*gas);
      float strength=.16+.64*core+.28*tongue;
      float fade=smoothstep(-.095,.012,foot)*dFall(.19,.41,foot);
      bg=mix(bg,behind+(bg-behind)*strength,fade);
    }
    if(foot<.171)bg=bed(bg,p,foot,c,strike,up);
    float lift=.092*t+.274*smoothstep(.35,1.49,t);
    vec2 coals=vec2(p.x+.038*sin(6.9*p.y-1.51*t)+.064*(soot.b-.41),p.y-lift);
    float plumes=smoothstep(.0,.141,foot)*(.31+.67*flank)*(.77+.89*drive);
    bg+=loftedCinders(coals*vec2(43.,28.),t,hotAsh,sunCore)*plumes*1.28;
    if(c.high>.5){
      vec2 ash=vec2(p.x+.024*cos(11.*p.y-t),p.y-.61*up);
      bg+=loftedCinders(ash*vec2(19.,9.4)+k,t,hotAsh,sunCore)*plumes*(.38+.52*wave);
      bg+=hotAsh*strike*dLobe((foot-.014+.031*(soot.g-.5))*33.)*(.15+.44*soot.r);
    }
    return bg*(.38+.62*smoothstep(.0,.16,uv.y))*(.75+.25*c.full);
  }
`;export{m as pyre};
