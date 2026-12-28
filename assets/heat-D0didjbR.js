const e=`  // Turbulent convection, not synchronous opacity changes.
  vec4 forgeFlow(vec2 flow){
    vec4 a=dTap(flow);
    vec4 b=dTap(flow*2.27+1.68*(a.gb-.5));
    vec4 f=dTap(flow*5.91+1.52*(b.xy-.5));
    return .51*a+.32*b+.17*f;
  }
  vec3 forgeMetal(float k,float rim){
    vec3 col=vec3(.58,.034,.008)*k+vec3(.97,.327,.022)*k*k;
    vec3 hot=mix(vec3(1.,.41,.033),vec3(1.,.96,.67),smoothstep(.79,1.38,k));
    return mix(col,hot*(1.+.57*rim),smoothstep(.47,1.06,k));
  }
`,o=`  vec3 brFlame(float density){
    float warm=clamp(density,.0,1.06);
    float hot=warm*warm;
    return vec3(.91,.044,.008)*warm+vec3(.92,.389,.017)*hot
      +vec3(.59,1.13,.69)*hot*hot*1.24;
  }
`;export{o as f,e as m};
