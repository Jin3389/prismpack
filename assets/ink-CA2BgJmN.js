const p=`  vec4 inkCloud(vec2 p){
    vec4 a=dTap(p);
    vec4 b=dTap(p*2.41+1.37*(a.yz-.5));
    vec4 c=dTap(p*5.8+1.61*(b.wx-.5));
    return .54*a+.31*b+.15*c;
  }
`;export{p as i};
