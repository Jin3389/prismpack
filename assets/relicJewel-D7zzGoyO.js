const e=`  // Outward normals for the kite cut. The crown and pavilion share
  // the same girdle. Six main planes, six narrower corner truncations.
  vec2 edgeNormal(int i){
    float h=i<6?1.:-1.;
    int j=i<6?i:i-6;
    if(j==0)return vec2(.078*h,1.34);
    if(j==1)return vec2(.94*h,.84);
    if(j==2)return vec2(1.21*h,.31);
    if(j==3)return vec2(1.172*h,-.334);
    if(j==4)return vec2(1.09*h,-.592);
    return vec2(.917*h,-.83);
  }
  float silhouette(vec2 p,out vec2 side){
    float d=-1.;side=vec2(0.,1.);
    vec2 q=vec2(abs(p.x),p.y);
    for(int i=0;i<6;i++){
      vec2 n=edgeNormal(i);
      float h=dot(q,n);
      if(h>d){d=h;side=n;}
    }
    side.x*=sign(p.x);
    return d;
  }
  vec3 facets(vec3 point,inout vec3 direction,out float travel){
    float stepTo=9.;
    vec3 wall=vec3(0.,0.,-1.);
    for(int i=0;i<12;i++){
      vec2 n=edgeNormal(i);
      vec3 plane=vec3(n,-1.17);
      float projection=dot(direction,plane);
      float hit=(1.-dot(point,plane))/max(.0001,projection);
      if(projection>.0001&&hit>.0004&&hit<stepTo){stepTo=hit;wall=plane;}
    }
    travel=min(stepTo,1.84);
    direction=reflect(direction,normalize(wall));
    return point+travel*reflect(direction,normalize(wall));
  }`,t=`  vec3 lightBox(vec3 v,float t,float align){
    vec3 ray=normalize(v+vec3(.0001));
    float slash=dot(ray,vec3(.65,-.51,.48));
    float strip=dLobe((slash-.52*sin(.63*t+1.26*align))*12.);
    float lamp=dLobe((ray.y+.36*sin(.92*t+.34))*6.);
    float door=dLobe((ray.x-.47*cos(.67*t+align))*11.);
    return deep*(.42+.41*ray.x)+blue*(.23+1.1*lamp)+ice*strip*1.23
      +milk*(door*.9+lamp*strip)*(.21+.84*align)+gold*.22*dLobe((ray.x+.67)*21.);
  }
  vec3 jewel(vec2 q,float d,vec2 side,float t,float lock,float ignition,float swing){
    float table=smoothstep(.43,.448,d);
    float height=.64*min(.56,1.-d);
    vec2 axis=normalize(side+vec2(.00001));
    float split=dot(q,vec2(-axis.y,axis.x))+.083*sign(q.x);
    vec2 norm=.64*side*table;
    norm+=axis*.23*smoothstep(.693,.71,d+abs(split)*.39);
    norm+=vec2(-axis.y,axis.x)*sign(split)*.15*table;
    vec3 n=normalize(vec3(norm,1.));
    vec3 eye=normalize(vec3(.084*sin(.83*t)+swing,-.067*cos(.72*t)+.035,-1.));
    vec3 ray=refract(eye,n,.565);
    vec3 p=vec3(q,height);
    float len,thickness;
    p=facets(p,ray,len);
    vec3 first=ray;
    p=facets(p,ray,thickness);
    vec3 flux=lightBox(ray,t,lock)+.23*lightBox(first,t,lock);
    // Dark studio flags between the strips make the table transparent
    // and leave changing, high-contrast extinction facets.
    float backlight=dot(ray,vec3(.63,.467,.584))+.24*first.x;
    float flag=.065+.935*smoothstep(-.24,.47,cos(backlight*6.3+t*.96));
    flux*=flag;
    float fire=dLobe((backlight-.73*cos(.73*t+.9))*11.);
    float flare=dLobe((dot(first.xy,vec2(.392,.741))+.46*sin(t+.74))*14.);
    vec3 attenuation=exp(-vec3(2.82,1.11,.17)*(.69*len+.35*thickness));
    vec3 c=flux*attenuation*(.74+.82*lock+ignition);
    c+=vec3(.014,.004,.091)*(.48+lock);
    c+=vec3(.178,.561,1.174)*(.63*flare+fire)*(.43+.52*lock);
    c+=milk*fire*fire*flare*.86;
    float rim=dLobe((d-.967)*58.)+.43*dLobe((d-.44)*105.);
    float frost=dLobe((d-.697+abs(split)*.39)*122.)*.9;
    float caustic=dLobe((dot(first,vec3(.71,.62,.45))-.48*sin(t*.82))*16.);
    c+=ice*(.052+.34*lock+.19*ignition)*(rim+frost+caustic);
    vec3 pane=lightBox(reflect(eye,n),t+.72,lock);
    c+=pane*vec3(.1,.116,.145)*(.45+.55*table);
    float line=q.x+.56*q.y-1.48+2.68*smoothstep(.23,1.11,t)-.56*swing;
    c+=milk*(.21*dLobe(line*4.)+.55*dLobe((line-.059)*38.));
    c+=ice*ignition*(.042+1.26*dSpot((q+vec2(.0,.48))*3.1));
    c+=vec3(.65,.78,1.1)*dLobe((q.y-.66*q.x-.82*sin(.98*t))*36.)*(.12+.44*ignition);
    return c;
  }`,i=`  // Reflected studio strips on the rounded gold seat. The dark seam
  // and paired claws prevent the crystal floating free of its setting.
  vec3 seat(float v,vec2 side,vec2 q,float time,float ignition){
    float a=clamp(v,-.999,.999);
    float z=sqrt(1.-a*a);
    vec2 uv=normalize(side+vec2(.00001))*a;
    float n=.43*uv.x-.79*uv.y+.57*z;
    float h=.47*sin(q.y*5.2+q.x*4.32+.9*time);
    float polish=dLobe((n-.71+h)*10.)+.58*dLobe((n+.43)*18.);
    float edge=dLobe((abs(v)-.74)*24.);
    return vec3(.092,.035,.015)+gold*(.076+.33*z+.163*n+.3*h+edge*.41)
      +vec3(1.22,.929,.511)*(polish+ignition*.356*z);
  }`,o=`  const vec3 deep=vec3(.023,.076,.354),blue=vec3(.041,.315,.84);
  const vec3 ice=vec3(.302,.838,1.186),milk=vec3(.95,1.21,1.29);
  const vec3 gold=vec3(1.,.569,.132);
${e}
${t}
${i}

`;export{o as r};
