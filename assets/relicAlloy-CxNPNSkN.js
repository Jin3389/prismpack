import{r as e}from"./optics-KIqtJ49Z.js";const r=`  float ridge(float d,float width){return dLobe(d/width);}
  // A bevel rolls the reflection over the edge before the surface behind
  // becomes visible. Micro scratches follow the metal, not the highlight.
  vec3 alloy(vec2 q,float n,float roll,vec3 tint,float heat,float t){
    vec4 hair=dTap(q*vec2(52.,588.));
    vec4 wear=dTap(q*vec2(19.,52.));
    float rough=(hair.g-.5)*.147+(wear.x-.5)*.078;
    n+=rough+.058*sin(.93*t+roll*3.73);
    float sky=ridge(n-.45,.16)+.34*ridge(n+.16,.094);
    float glint=ridge(n-.398,.031)+.55*ridge(n+.43,.052);
    float lamp=ridge(n+.624,.17)+.59*ridge(n+.71,.036);
    float sheen=(.8+.18*hair.b+.23*wear.z)*(.66+.29*roll);
    vec3 c=(.084+rough*.48)*mix(silver,tint,.23);
    c+=sheen*(silver*(.62*sky)+pearl*(glint*.84)+brass*(lamp*.65));
    c+=tint*heat*(.105+.61*glint+.27*sky+.32*lamp);
    return c;
  }`,t=`  // Riveted light sources and particulate wakes use the same atlas. Only
  // their pressure response changes. No per-frame texture or mesh allocation.
  vec3 ash(vec2 p,float t,vec3 tint,float pressure){
    return drift(p,vec2(.002,.026),t,tint,pressure*.48);
  }`,a=`
  ${e}
  const vec3 silver=vec3(.65,.806,1.02),brass=vec3(1.18,.669,.261);
  const vec3 pearl=vec3(1.12,1.079,1.);
  float response(){return floor(uB/16.);}
  vec3 alloyTint(vec3 base){
    float dye=mod(uB,16.);
    if(dye<.5)return base;
    if(dye<1.5)return vec3(1.08,.89,.577);
    if(dye<2.5)return vec3(.089,.514,1.24);
    if(dye<3.5)return vec3(.532,.24,.91);
    if(dye<4.5)return vec3(1.26,.181,.04);
    return vec3(.081,.94,.53);
  }
${r}
${t}
`;export{a as r};
