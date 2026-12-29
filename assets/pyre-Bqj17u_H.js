import{a as e}from"./air-DCgKqfgS.js";import{f as t,m as o}from"./heat-D0didjbR.js";import{l}from"./cinders-Ib2SXoRB.js";import{h as a}from"./combustion-BdLUHYlA.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const n=e+t+o+l+a+`
  vec3 bed(vec2 p,Cast c,float flash,float current){
    float t=c.t;
    float y=p.y;
    vec2 rock=vec2(p.x*12.+c.s,y*28.)/(1.-min(.33,1.9*y));
    vec4 plate=forgeFlow(rock);
    vec4 grit=dTap(rock*5.+plate.zx);
    float dist=y+.042*(plate.w-.5)+.012*(grit.g-.51);
    float d=abs(.73*plate.b+.24*plate.r+.03*grit.g-.53);
    float fissure=dSoft(52.*d);
    float fire=.42+.35*dLobe((p.x-.096*sin(t))*12.)+.55*flash+.22*c.next;
    vec4 melt=inkCloud(vec2(14.*p.x+c.s,35.*y-.91*current));
    float light=(.36+.91*melt.z)*fire;
    vec3 floorCol=vec3(.062,.016,.021)*(.47+grit.b)*plate.x;
    floorCol+=brFlame(light)*(.79*fissure+.12)*dLobe((dist+.038)*9.);
    floorCol+=hotAsh*(.33+flash)*dSoft(dist*143.);
    return floorCol*dFall(-.02,.01,dist);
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
    float heat=mask*(.24+.68*ember+.19*thread)*(.39+.48*drive)*oxygen*wick;
    vec3 front=brFlame(heat);
    front+=ruby*thread*(.093+.22*mask)+hotAsh*dLobe((fill-.34)*8.)*.38*ember;
    front+=hotAsh*(.08+.41*drive)*mask*dLobe(y*14.);
    float root=dLobe((y-.024+.031*(b.z-.4))*22.);
    front+=sunCore*pow(max(.001,wick*.81),3.)*root*mask*(.11+.38*drive);
    return front*smoothstep(-.048,.027,y+.033*(b.g-.54))*layer;
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-contact()+.052);
    float a=abs(uv.x-.5);
    float flank=smoothstep(.125,.449,a);
    float strike=envelope(t-.46,.16,.34);
    float unload=envelope(c.lapse,.36,.58);
    float up=.154*t+.324*smoothstep(.31,1.22,t);
    float k=c.s;
    float shoulder=uv.y-summit()+.027;
    float delay=.62*max(.0,p.y);
    float wave=envelope(c.lapse+.17-delay,.248,.593);
    float drive=.31+.28*c.full+.18*c.high+.52*wave+.24*c.next;
    float rising=.046+.088*c.full+.076*c.high+.25*unload;
    float roll=.056*sin(2.11*t+3.43*p.x+k)+.042*sin(1.32*t+17.*p.x);
    float height=.037+.073*drive+flank*(rising+roll+.095*c.next);
    height*=.84+.14*sin(28.*p.x+.63*t+k)+.19*wave;
    vec3 bg=vec3(.026,.005,.014);
    vec2 smoke=vec2(p.x,uv.y-.047*t-.149*smoothstep(.59,1.47,t));
    vec4 soot=inkCloud(smoke*vec2(8.,7.)+k);
    bg+=vec3(.177,.022,.022)*soot.g*(.22+.87*flank+.97*wave);
    bg+=ruby*drive*(.174+.17*wave)*dLobe(6.*(p.y-.073));
    if(shoulder>-.34){
      float crown=envelope(c.lapse-.383,.29,.64);
      float push=.28*c.full+.29*c.high+.92*crown+.41*c.next;
      float u=shoulder+.71*p.x*p.x-.042+.048*(soot.b-.48);
      vec2 flow=vec2(p.x*.94,smoke.y-.07*up);
      flow.x+=.054*sin(8.*smoke.y+.3*t+k);
      vec4 plume=bank(flow*vec2(6.7,9.7),t,k);
      vec4 charred=forgeFlow(flow*vec2(14.,25.)+plume.gb);
      float r=u+.206*(plume.y-.48)+.039*(charred.x-.45);
      float rim=dLobe(r*43.);
      float backlit=dLobe((r+.034)*10.);
      float smokeMask=smoothstep(-.027,.011,r);
      float heat=push*(.4+.71*plume.z)*(.68+.69*charred.g);
      vec3 sky=vec3(.104,.028,.035)*(.23+1.28*plume.x);
      sky+=brFlame(.64*heat)*(.52*rim+backlit*(.32+.72*charred.x))*(1.-.89*smokeMask);
      sky+=hotAsh*rim*(.22+.74*heat)*charred.z;
      sky+=ruby*.34*dSoft((r-.017)*66.)*plume.w*push;
      bg+=sky*smoothstep(-.34,-.084,shoulder);
    }
    if(p.y<.07)bg+=bed(p,c,strike,up);
    if(p.y>-.048){
      bg+=tongues(p,c,up,k,height,drive,1.);
      if(c.full>.5){
        vec2 nearP=vec2(p.x*1.32,p.y+.014);
        bg+=tongues(nearP,c,up*1.39,k+9.,.41*height,drive,.53);
      }
    }
    float lift=.092*t+.274*smoothstep(.35,1.49,t);
    vec2 coals=vec2(p.x+.038*sin(6.9*p.y-1.51*t)+.064*(soot.b-.41),p.y-lift);
    float plumes=smoothstep(-.05,.141,p.y)*(.31+.67*flank)*(.77+.89*drive);
    bg+=loftedCinders(coals*vec2(43.,28.),t,hotAsh,sunCore)*plumes*1.28;
    if(c.high>.5){
      vec2 ash=vec2(p.x+.024*cos(11.*p.y-t),p.y-.61*up);
      bg+=loftedCinders(ash*vec2(19.,9.4)+k,t,hotAsh,sunCore)*plumes*1.28;
      bg+=hotAsh*strike*dLobe((p.y+.008*(soot.g-.5))*87.)*.73;
    }
    return bg*(.38+.62*smoothstep(.0,.16,uv.y))*(.75+.25*c.full);
  }
`;export{n as pyre};
