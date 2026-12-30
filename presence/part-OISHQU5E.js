import{e as s,h as c}from"./part-BC3DXQR3.js";var v=`  // Keep the entire scatter kernel inside the cell, even at maximum
  // sway. Far motes lose contrast and spread, close ones resolve a core.
  float sunPollen(vec2 cell,float t){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    float slip=sin(6.28*r.x+t*(.56+.53*r.w));
    vec2 q=fract(cell)-.5-.51*(r.xy-.5)-vec2(.037*slip,.026*slip*(2.*r.w-1.));
    float dd=dot(q,q);
    float roll=dFall(.019,.041,dd);
    float scatter=.038+.046*r.w*r.w;
    float e=(dd+.39*q.x*q.y*slip)/(scatter*scatter);
    float grain=(.93-.55*r.w)*exp2(-e)+.15*exp2(-.17*e);
    return roll*grain*smoothstep(.61,.95,r.z)*(.72+.28*slip);
  }

`,m=`  // A thin curl of gold leaf rotates through the light. The glint
  // travels across its bend and the brass back stays visibly darker.
  vec3 sunLeaf(vec2 cell,float t,vec3 metal,vec3 highlight){
    vec4 r=texture2D(uNoise,(floor(cell)+.5)/256.);
    float angle=6.28*r.x+t*(.34+.75*r.z);
    float pitch=sin(1.72*angle+7.8*r.y);
    vec2 axis=vec2(cos(angle),sin(angle));
    vec2 q=fract(cell)-.5-.47*(r.xy-.5)-vec2(.056*axis.y,.052*pitch);
    float dd=dot(q,q);
    float focus=smoothstep(.55,.94,r.w)*dFall(.014,.041,dd);
    float x=dot(axis,q)/(.058+.055*r.z);
    float bend=.017*x*x*pitch;
    float y=(dot(vec2(-axis.y,axis.x),q)+bend)/(.019+.023*abs(pitch));
    float plane=dSpot(vec2(1.13*x,1.26*y));
    float flash=dLobe((pitch-.37*x)*3.);
    float face=.22+.28*abs(pitch)+.48*flash;
    vec3 colour=mix(metal,highlight,.27+.65*flash);
    return focus*(plane*face*colour+(.071+.16*flash)*metal*exp2(-dd*118.));
  }

`;var a=`  // A second population of pieces, with irregular aspect, rotation
  // and phase. Advection is provided by the calling material.
  float chips(vec2 pos,float scale,float time,float density){
    vec2 v=pos*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 d=fract(v)-.5-(r.xy-.5)*.55;
    float t=r.z*12.+time*(.42+.93*r.x);
    vec2 axis=vec2(cos(t),sin(t));
    float sx=dot(axis,d),sy=dot(vec2(-axis.y,axis.x),d);
    float pitch=abs(sin(t*1.53+r.w*8.));
    vec2 q=vec2(sx/(.038+.093*r.z),sy/(.015+.043*pitch));
    float plane=dFall(.23,1.11,dot(q,q));
    return smoothstep(density,.992,r.w)*(.18+.82*pitch)*(.82*plane+.18*dSpot(q*.57));
  }
`;var l=`  Cast veilCast(){
    Cast c=readCast();
    if(uB==15.){
      c.first*=smoothstep(-.42,-.08,c.lapse);
      c.tail=envelope(c.lapse-.69,.41,1.17)*c.full;
    }
    if(uB==17.){
      c.rise=-.93;
      c.aim=.32+.28*smoothstep(.22,1.29,c.t)+.07*sin(c.t*.93+c.s);
      c.first=envelope(c.lapse-.24,.67,.91);
    }
    if(uCut==12.){
      // Lifelink returns energy after contact, leaving the incoming
      // phase and its direction intact.
      c.tail=max(c.tail,.92*envelope(c.lapse-1.04,.36,.74)*c.full);
    }
    return c;
  }
`,i=`  float reachTime(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float reachForce(Cast c){
    return c.t<2.88?.68+.18*c.full+.14*c.high:c.full*(.27+.42*c.high);
  }
`;var f=`
  struct Cast {
    float t; float s; float full; float high;
    float source; float aim; float rise; float tail;
    float cycle; float rest; float first; float next; float lapse;
  };
  float envelope(float t,float attack,float decay){
    return smoothstep(-attack,.0,t)*dFall(.0,decay,t);
  }
`,u=`  Cast readCast(){
    Cast c;
    c.full=step(2.5,uTier);c.high=step(3.5,uTier);c.s=uSeed*32.31;
    float speed=.905+.155*fract(uSeed*8.72);
    c.t=uAge*speed*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float seed=fract(5.11*uSeed);
    c.source=.167+.18*seed;
    float beat=.55,duration=.71;
    float x=c.source;
    float swing=.5+.5*sin(c.t*.86+c.s);
    c.rise=.0;
`,p=`    if(uB==.0){ // Instant, a fast local pinch
      beat=.39;duration=.49;
      x+=.105*smoothstep(.25,.69,c.t);
    }else if(uB==1.){ // Sorcery, a long lateral sweep
      beat=.91;duration=1.12;
      x=.09+.83*smoothstep(.22,1.89,c.t);
      x=mix(x,.13+.74*swing,smoothstep(2.,4.1,c.t));
    }else if(uB<=3.){ // Enchantment, a held layer or one attached to a flank
      beat=.82;duration=1.32;
      x=uB==3.?.119+.061*seed:.46+.148*sin(c.s+.54*c.t);
    }else{
      float open=smoothstep(.12,1.14,c.t);
      beat=.77;duration=.97;
      if(uB==4.){x=.49+.112*sin(c.s);beat=.64;}
      if(uB==5.){x=.63-.32*open;duration=1.22;}
      if(uB==6.){x+=.52*smoothstep(.57,1.27,c.t);beat=.86;}
      if(uB==7.){x=.17+.55*open;c.rise=.89;beat=.61;}
      if(uB==8.){x=.5;beat=1.03;}
      if(uB==9.){x=.09+.39*open;beat=.48;}
      if(uB==10.){x=.43;beat=1.02;c.rise=-1.;}
      if(uB==11.){x=.28+.45*smoothstep(.49,.87,c.t);duration=.52;}
      if(uB==12.){x=.63-.28*open;beat=.94;c.rise=-.44;}
      if(uB==13.){x=.26+.48*smoothstep(.6,1.,c.t);beat=.49;}
      if(uB==14.){x=.35;duration=1.42;c.rise=-.52;}
      if(uB==15.){x=.76;beat=.93;}
      if(uB==16.){x=.52+.24*cos(3.9*c.t);c.rise=.55;}
    }
`,d=`    if(uCut==1.)c.rise=1.;
    if(uCut==5.)x+=.132*smoothstep(.51,1.12,c.t);
    if(uCut==6.)x=mix(x,.19,.48);
    if(uCut==7.){x-=.176*smoothstep(beat,beat+.69,c.t);duration*=.74;}
    if(uCut==8.){x=mix(x,.144,.73);duration*=1.23;}
    if(uCut==9.)x+=.1*sin(2.3*c.t+c.s);
    if(uCut==10.)beat+=.16;
`,x=`    c.rest=smoothstep(1.86,3.14,c.t)*c.full;
    c.lapse=c.t-beat;
    c.first=envelope(c.lapse,uCut==4.?.12:beat*.92,duration);
    if(uCut==11.||uCut==3.||uB==11.||uB==13.){
      float echo=uCut==3.?.93:.5;
      c.first=max(c.first,.83*envelope(c.lapse-echo,.18,.62));
    }
    c.tail=envelope(c.lapse-(uCut==10.?.79:.57),.43,uCut==7.?.69:1.24)*c.full;
    float gap=3.69+1.32*seed+.44*uB*.1;
    float phase=mod(c.t-2.88,gap)-1.34;
    c.cycle=phase;
    float push=envelope(phase,.64,1.22);
    c.next=c.rest*(.22+.78*c.high)*push;
    c.aim=mix(x,.12+.76*swing,c.rest*(uB==3.||uCut==8.?.1:.64));
    c.aim=clamp(c.aim,.084,.916);
    return c;
  }
`;function h(r=p,n=d){return f+u+r+n+x}var o=h();var P=`
  ${s}
  ${c}
  ${o}
${l}${i}${a}`;export{v as a,m as b,P as c};
