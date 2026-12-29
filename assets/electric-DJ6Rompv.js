const e=`  float channelOffset(float d,float seed){
    vec2 uv=vec2(d*16.+seed,seed*.53);
    vec4 a=dTap(uv),b=dTap(uv*3.89),f=dTap(uv*12.76);
    return .096*(a.x-.5)+.029*(b.y-.5)+.011*(f.w-.5);
  }
`;export{e as l};
