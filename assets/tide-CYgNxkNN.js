const t=`
  float beatTime(Cast c){
    float gap=5.44+.43*sin(c.s);
    return c.t<3.85?c.t:mod(c.t-3.85,gap);
  }
  float impulse(Cast c){
    return c.t<3.85?1.:c.full*(.29+.24*c.high);
  }
  float rankPower(Cast c){return .43+.3*c.full+.27*c.high;}
  float shoulder(){
    return uAspect*(.5-.37*uCard.x);
  }
  float horizon(){
    return .5*(1.+uCard.w);
  }
  float roomScale(){
    return clamp((1.-uCard.w)*5.13,.59,1.08);
  }
`;export{t};
