import{f as e}from"./field-Ckg-GR_Q.js";import{e as t}from"./Museum-CICN-gF-.js";const o=e+t+`
  float cutSpan(Cast c){
    return min(.237,uAspect*(.287+.097*c.full+.065*c.high));
  }
  vec3 impression(vec3 base,vec2 p,Cast c,vec3 dye,float grain,float answer,float bed){
    float r=cutSpan(c);
    float height=r*.34;
    vec2 q=vec2(p.x/r,(p.y+.04)/height);
    float x=abs(q.x);
    float support=dFall(.95,1.19,x)*dFall(.67,1.1,abs(q.y));
    if(support<.0001)return base;
    float aa=clamp(.77*pixel/height,.01,.13);
    vec3 groove=splitCut(q,aa,c.full);
    float lap=c.t-.214-.257*x;
    float count=smoothstep(-.167,.024,lap);
    float start=envelope(lap,.125,.341);
    float power=(.51+.22*c.full+.27*c.high)*(.94*start+.18*count*dFall(.51,1.47,c.t));
    float spark=power+answer*(.43+.31*c.full+.26*c.high);
    float rest=(.066+.061*c.high)*c.full*count;
    float flux=(spark+rest)*max(.0,bed)*support;
    float diffuse=.29+.71*grain;
    float sharp=.72*groove.r+.61*groove.g;
    float edge=1.-smoothstep(.0,.018+aa,abs(groove.b));
    float halo=dSoft(5.34*max(.0,groove.b));
    float glint=dLobe(19.*lap)*sharp;
    vec3 brass=vec3(1.10,.724,.306);
    vec3 alloy=mix(dye,brass,.34);
    vec3 core=mix(dye,vec3(1.18,1.06,.813),.64);
    vec3 shade=base*(1.-.39*support*count*halo*min(1.,bed));
    vec3 band=(.164*dye*halo+.31*alloy*groove.r+.185*edge*brass)*diffuse;
    band+=core*(.49*glint+.36*sharp*grain);
    return shade+flux*band;
  }

  // The die catches at the heel, moves to the shoulders, and releases the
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
`;export{o as d};
