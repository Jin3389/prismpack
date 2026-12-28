const t=`  float tmSq(float x){return x*x;}
  float tmG(float x){return exp2(-x*x);}
  float tmCut(float a,float b,float x){return 1.-smoothstep(a,b,x);}
`,e=`  vec4 tmCloud(vec2 p,float t){
    vec4 v=dTap(p);
    mat2 r=mat2(1.65,1.28,-1.28,1.65);
    p=r*p+vec2(5.3,t*.063);
    v+=.52*dTap(p);
    p=r*p+vec2(t*.12,-.19*t);
    v+=.27*dTap(p);
    return .516*(v+.147*dTap(r*p));
  }
  // Height and derivative of the same three crests. Fine ripples are
  // optically significant even when their displacement is sub-pixel.
  vec2 tmWave(float x,float t,float push){
    vec3 w=vec3(20.2,43.,79.);
    vec3 a=vec3(.006,.0034,.0019)*(.56+push);
    vec3 phi=x*w+vec3(1.21,-1.73,2.08)*t+vec3(.0,1.57,.88);
    return vec2(dot(sin(phi),a),dot(cos(phi),w*a));
  }
`,a=`  // Distinct sizes and flight times. Points travel on a rising or a
  // falling branch of a ballistic arc; sparkles are restricted to its wake.
  vec3 tmSpray(vec2 p,float k,float hot,float drive,float side){
    float scale=48.+k*27.;
    vec2 v=p*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 q=fract(v)-.5-.61*(r.xy-.5);
    float size=.034+.094*r.w*r.w;
    float e=dot(q,q)/tmSq(size);
    float a=tmCut(.26,1.18,e);
    float front=tmG((p.x-side)*11.);
    vec3 col=mix(vec3(.36,.86,1.),vec3(1.,.67,.32),hot);
    float glint=exp2(-dot(q+size*vec2(.37,.43),q+size*vec2(.37,.43))*8./tmSq(size));
    return (col*(a*(.24+.92*tmG((e-.52)*5.))+.083*exp2(-e*.21))
       +vec3(1.,.92,.79)*1.64*glint)*smoothstep(.53,.92,r.z)*drive*(.4+.61*front);
  }

`,o=`  // Light scattered by curved liquid films, with two off-axis glints.
  // Cell motion is vertical, never tied to the amplitude of a pulse.
  vec3 tmFilm(vec2 p,float speed,float phase,float size,float threshold,float heat){
    vec2 coord=(p+vec2(.007*sin(8.*p.y+phase),-speed*phase))*size;
    vec2 cell=floor(coord);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 q=(fract(coord)-.5-.48*(r.xy-.5))/(.061+.143*r.z*r.z);
    float rad=dot(q,q);
    float nz=sqrt(max(0.,1.-rad));
    float light=tmG((rad-.78)*5.)*(.47+.43*q.y-.23*q.x);
    float catchSun=tmG(length(q-vec2(-.34,.46))*4.6);
    float bounce=tmG(length(q+vec2(-.24,.67))*3.8);
    vec3 film=mix(vec3(.31,.79,1.),vec3(1.,.45,.065),heat);
    float scatter=smoothstep(threshold,.99,r.w)*tmCut(.88,1.12,rad);
    return scatter*(film*(light*.72+.16*nz+1.3*bounce)+vec3(1.,.94,.83)*catchSun);
  }

`,l=t+e+a+o,c=`  // Use the derivative of the *visible* surface, including the long swell.
  vec2 tmSurface(float x,float t,float swell,float seed){
    float a=10.*x+.71*t+seed;
    return tmWave(x,t,swell)+vec2(.015*sin(a),.15*cos(a));
  }
`;export{c as r,l as t};
