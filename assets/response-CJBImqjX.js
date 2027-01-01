import{f as e}from"./field-DgYb8iS4.js";const l=e+`
  // The light starts below the card, moves to the shoulders, and releases the
  // distance. Gate existing light with the arrival time in this medium.
  // No luminous ring is added and no time, camera or UV is accelerated.
  vec3 strike(vec3 light,vec2 p,Cast c,vec3 tint,float lift,float grain,float answer){
    float x=abs(p.x)/uAspect;
    float level=(p.y-ground())/max(.32,headroom()-ground());
    float farField=smoothstep(.75,1.21,level);
    float flank=smoothstep(.32,.49,x);
    float trail=clamp(level,.0,1.22);
    float grainOffset=(grain-.5)*.081;
    float catchTime=.411+lift*trail+(.081*(.435-x)+grainOffset)*smoothstep(.0,.42,level);
    float age=c.t-catchTime;
    float rank=.45+.23*c.full+.32*c.high;
    float crest=envelope(age,.116,.25)*rank;
    float side=smoothstep(.0,.13,level)*flank*dFall(.76,1.,level);
    float admit=mix(1.,.24+.76*smoothstep(-.252,.078,age),smoothstep(-.062,.25,level));
    float exposed=sat(dot(light,vec3(.49,.66,.32)));
    vec3 gold=vec3(1.,.756,.396);
    vec3 backlight=mix(tint,gold,.36);
    float bounce=(.35+.89*grain)*(.35+.65*exposed);
    // Only grazed surfaces reflect back into the air, never the print.
    light=light*admit*(1.+.24*crest*side);
    light+=backlight*side*(.53*crest+.18*answer)*bounce;
    light+=mix(gold,tint,.52)*crest*exposed*.13*farField;
    float arch=smoothstep(.17,.61,x)*smoothstep(.79,1.13,level);
    float below=dFall(-.28,-.08,level);
    light*=1.-.34*arch-.09*below;
    // Hold a cool optical black across the six kinds of shadow.
    return max(vec3(.0),light)+vec3(.004,.009,.026)*(1.-exposed)*(1.-below);
  }
`;export{l as d};
