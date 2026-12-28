const t=`  // Random radii and streak lengths. 'p' is already in the frame of
  // the moving flow. Axial stretching leaves the transverse size fixed.
  float motes(vec2 p,float stretch,float cutoff,float t){
    vec2 tile=fract(p);
    vec4 r=texture2D(uNoise,(floor(p)+.5)/256.);
    vec2 q=tile-.5-.59*(r.yx-.5);
    float w=.017+.066*r.z*r.z;
    q/=vec2(w,min(.122,w*stretch));
    float core=dot(q,q);
    return smoothstep(cutoff,.999,r.w)*(.66+.34*sin(t+36.*r.g))*
      (exp2(-core)+.106*exp2(-.16*core))*dFall(.399,.497,max(abs(tile.x-.5),abs(tile.y-.5)));
  }
`,e=`  mat2 spin2(float a){
    float s=sin(a),c=cos(a);
    return mat2(c,s,-s,c);
  }
  float glint(vec2 d,float size){
    vec2 a=d/max(.00001,size);
    return dSpot(a*2.)+.34*dSpot(a*vec2(.26,13.))+.24*dSpot(a*vec2(15.,.4))+.09*dSpot(a*.54);
  }
`,a=`  vec3 drift(vec2 p,vec2 wind,float t,vec3 tint,float dense){
    vec2 q=p-wind*t;
    q.x+=.012*sin(16.*p.y+1.8*t)+.006*sin(28.*p.x-1.41*t);
    float a=motes(q*19.,1.33,.61,t*2.3);
    float b=dDust((q+vec2(.037*t,.024*t)),47.,2.8*t,.066);
    return tint*(a+.56*b)*dense;
  }
`,l=`  // Keep the entire scatter kernel inside the cell, even at maximum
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

`,o=`  // A thin curl of gold leaf rotates through the light. The glint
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

`,s=`
  float fireDust(vec2 p,float scale,float t,float radius){
    vec2 uv=p*scale;
    vec4 n=texture2D(uNoise,(floor(uv)+.5)/256.);
    vec2 c=(n.xy-.5)*.47;
    vec2 v=fract(uv)-.5-c;
    float d=dot(v,v);
    float h=d/(radius*radius*(.23+.75*n.z));
    float live=.55+.43*sin(n.y*37.1+t*(.49+.83*n.x));
    return dFall(.033,.068,d)*smoothstep(.59,.94,n.w)*live*(exp2(-h)+.14*exp2(-.21*h));
  }
`,c=`  // A second population of pieces, with irregular aspect, rotation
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
`;export{c,s as d,a as f,e as g,l,o as t,t as w};
