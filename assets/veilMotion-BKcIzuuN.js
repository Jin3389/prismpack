import{w as t}from"./optics-CUrS9JAq.js";import{i as e}from"./ink-CA2BgJmN.js";import{c}from"./clock-DJ5MFCxf.js";const a=`  Cast veilCast(){
    Cast c=readCast();
    if(uB==15.){
      c.first*=smoothstep(-.42,-.08,c.lapse);
      c.tail=envelope(c.lapse-.69,.41,1.17)*c.full;
    }
    if(uB==17.){
      c.rise=-.93;
      c.aim=.32+.28*smoothstep(.22,1.29,c.t)+.07*sin(c.t*.93+c.s);
      c.first=envelope(c.lapse-.24,.67,.91);
    }
    if(uCut==12.){
      // Lifelink returns energy after contact, leaving the incoming
      // phase and its direction intact.
      c.tail=max(c.tail,.92*envelope(c.lapse-1.04,.36,.74)*c.full);
    }
    return c;
  }
`,s=`  float reachTime(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float reachForce(Cast c){
    return c.t<2.88?.68+.18*c.full+.14*c.high:c.full*(.27+.42*c.high);
  }
`,i=`  // A second population of pieces, with irregular aspect, rotation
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
`,n=`
  ${t}
  ${e}
  ${c}
${a}${s}${i}`;export{n as v};
