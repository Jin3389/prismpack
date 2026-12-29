const e=`
  float dSoft(float x){return 1./(1.+x*x);}
  float dLobe(float x){return exp2(-x*x);}
  float dSpot(vec2 q){return exp2(-dot(q,q));}
  float dFall(float low,float high,float x){return 1.-smoothstep(low,high,x);}
  vec4 dTap(vec2 q){
    vec2 k=fract(q);
    return texture2D(uNoise,(floor(q)+.5+k*k*(3.-2.*k))/256.);
  }
  // Patches of far luminous sediment. Each cell carries one seed; analytic
  // soft profile, no floor edges. Advection is separate from the caustics.
  float dDust(vec2 q,float scale,float t,float radius){
    vec2 f=q*scale;
    vec4 r=texture2D(uNoise,(floor(f)+.5)/256.);
    // Leave room for the core before the cell boundary. Ease out the
    // outer halo to zero on *both* sides before changing seeds.
    vec2 cell=fract(f)-.5;
    vec2 delta=cell-(r.xy-.5)*clamp(1.-4.4*radius,.4,.68);
    float fade=1.-smoothstep(.42,.5,max(abs(cell.x),abs(cell.y)));
    float e=dot(delta,delta)/(radius*radius*(.20+r.w));
    return fade*smoothstep(.62,.98,r.z)*(.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w)
      *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`;export{e as w};
