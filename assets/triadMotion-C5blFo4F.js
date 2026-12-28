const e=`  struct Passage{
    float t; float seed; float event; float weight; float full; float high;
    float reach; float lean; float spread; float pace; float shift;
  };`,s=`  float pulse3(float x,float before,float after){
    return smoothstep(-before,0.,x)*dFall(0.,after,x);
  }`,a=`  Passage readPassage(){
    Passage s;
    s.full=step(2.5,uTier);
    s.high=step(3.5,uTier);
    s.seed=17.24*uSeed;
    s.t=uAge*(.952+.093*fract(uSeed*17.));
    float beat=.76;
    s.lean=.24+.28*fract(uSeed*7.);
    s.reach=.4+.12*fract(uSeed*3.4);
    s.spread=1.;s.pace=1.;s.shift=.0;
    // 0 depth, 1 instant, 2 sweep, 3 aerial, 4 phase, 5 seep, 6 side,
    // 7 frontal, 8 delayed near field, 9 convergence.
    if(uB==1.){beat=.435;s.pace=1.32;s.reach=.53;}
    if(uB==2.){s.reach=.306;s.spread=1.37;s.lean=-.47;s.pace=.92;}
    if(uB==3.){beat=.62;s.reach=.633;s.lean=.96;}
    if(uB==4.){beat=.88;s.lean=-.36;s.shift=.18;}
    if(uB==5.){beat=.98;s.pace=.815;s.spread=1.2;s.shift=.12;}
    if(uB==6.){beat=.82;s.reach=.24;s.lean=-.575;s.spread=.86;}
    if(uB==7.){beat=.925;s.reach=.5;s.spread=1.21;}
    if(uB==8.){beat=.69;s.shift=.32;s.pace=.88;}
    if(uB==9.){beat=.91;s.reach=.5;s.spread=1.31;s.lean=.77;}
    float period=4.94+fract(3.81*uSeed);
    float e=mod(s.t-3.85,period)-1.34;
    s.event=(s.t<3.85?s.t-beat:e)*s.pace;
    s.weight=s.t<3.85?.63+.19*s.full+.18*s.high:
      s.full*(.33+.35*s.high)*(.92+.08*sin(s.t*.93+s.seed));
    return s;
  }`,t=`
${e}
${s}
${a}
`;export{t};
