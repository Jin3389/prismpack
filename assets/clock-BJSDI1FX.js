import{w as t}from"./optics-CUrS9JAq.js";import{i as e}from"./ink-CA2BgJmN.js";const a=`  // Random radii and streak lengths. 'p' is already in the frame of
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
`,r=`  mat2 spin2(float a){
    float s=sin(a),c=cos(a);
    return mat2(c,s,-s,c);
  }
  float glint(vec2 d,float size){
    vec2 a=d/max(.00001,size);
    return dSpot(a*2.)+.34*dSpot(a*vec2(.26,13.))+.24*dSpot(a*vec2(15.,.4))+.09*dSpot(a*.54);
  }
`,i=`  vec3 drift(vec2 p,vec2 wind,float t,vec3 tint,float dense){
    vec2 q=p-wind*t;
    q.x+=.012*sin(16.*p.y+1.8*t)+.006*sin(28.*p.x-1.41*t);
    float a=motes(q*19.,1.33,.61,t*2.3);
    float b=dDust((q+vec2(.037*t,.024*t)),47.,2.8*t,.066);
    return tint*(a+.56*b)*dense;
  }
`,o=`  struct Spell{float t;float full;float high;float span;float echo;};
  Spell readSpell(float period){
    Spell s;s.t=uAge;
    s.full=step(2.5,uTier);
    s.high=step(3.5,uTier);
    s.span=period;
    s.echo=s.full*(.245+.256*s.high);
    return s;
  }
  float strike(float x,float a,float b){
    return smoothstep(-a,0.,x)*dFall(.0,b,x);
  }
  float beat(Spell s,float arrival,float a,float b){
    float age=s.t-arrival;
    float phase=mod(age+1.1,s.span)-1.1;
    return strike(age,a,b)+s.echo*step(s.span-1.1,age)*strike(phase,a,b);
  }
`,f=`
  ${t}
  ${e}
${o}${a}`;export{i as f,r as g,f as p};
