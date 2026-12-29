const a=`
  struct Cast {
    float t; float s; float full; float high;
    float source; float aim; float rise; float tail;
    float cycle; float rest; float first; float next; float lapse;
  };
  float envelope(float t,float attack,float decay){
    return smoothstep(-attack,.0,t)*dFall(.0,decay,t);
  }
`,s=`  Cast readCast(){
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
`,o=`    if(uB==.0){ // Instant, a fast local pinch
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
`,c=`    if(uCut==1.)c.rise=1.;
    if(uCut==5.)x+=.132*smoothstep(.51,1.12,c.t);
    if(uCut==6.)x=mix(x,.19,.48);
    if(uCut==7.){x-=.176*smoothstep(beat,beat+.69,c.t);duration*=.74;}
    if(uCut==8.){x=mix(x,.144,.73);duration*=1.23;}
    if(uCut==9.)x+=.1*sin(2.3*c.t+c.s);
    if(uCut==10.)beat+=.16;
`,u=`    c.rest=smoothstep(1.86,3.14,c.t)*c.full;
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
`;function i(t=o,e=c){return a+s+t+e+u}const f=i();export{f as a,i as c};
