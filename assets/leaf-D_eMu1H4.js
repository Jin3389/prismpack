const e=`  // Advection shared by the sheets, specks and leaf centres. The
  // velocity peaks once during lift-off, then remains strictly positive.
  float liftClock(float t){
    float a=max(.0,t-.14);
    return .114*t+.704*(1.-(1.+3.65*a)*exp(-3.65*a));
  }
  vec2 airPath(float y,float lift,float key,float layer){
    float theta=6.73*y-3.46*lift+.48*sin(2.14*y-1.76*lift+key)+key+layer*2.48;
    float neck=.91-.24*dLobe((y-.49)*4.7);
    float x=.5+.087*sin(4.7*y-.84*lift+key)+(.451-.046*layer)*neck*sin(theta);
    return vec2(x,.5+.5*cos(theta));
  }
`,a=`  // Projected midrib, asymmetric vanes and a narrow petiole. The tip
  // twists later than the stem. Project each half separately so that a
  // rolled leaf foreshortens without collapsing into a straight line.
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 local=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=local.x+.44;
    if(u<-.15||u>1.)return;
    float k=fract(.743*key+.27);
    float type=fract(key*.38197+.18);
    float phi=roll+.97*(u-.3)*flex+.43*sin(u*3.+key);
    float s=sin(phi),c=cos(phi);
    float bow=(.067+.092*k)*flex+.036*sin(key);
    float arch=4.*u*(1.-u);
    float spine=arch*(bow+.046*sin(key+4.91*u))+.036*s*u*u;
    float y=local.y-spine;
    float shaft=dLobe(y/(.005+.0055*(1.-u)));
    if(u<.0){
      col=mix(col,mix(vec3(.239,.123,.034),pollen,.68*sun),shaft*opacity*smoothstep(-.15,-.082,u));
      return;
    }
    float hand=y>.0?1.:-1.;
    float tilt=.33+.24*sin(3.*u+key);
    float proj=abs(c* .94+hand*s*tilt);
    float breadth=.254;
    float body=sqrt(arch)*(.51+.76*(1.-u));
    float lobe=.0;
    if(type<.33){
      // Long, bowed lance with a taper carried almost to the tip.
      breadth=.137;body=arch*(1.11-.54*u);
    }else if(type<.69){
      // Lobed leaf. The two banks do not share the same cuts.
      float scallop=sin(26.2*u-1.6*u*u+.71*hand);
      lobe=.112*scallop-.137*dLobe((scallop+.91)*4.2);
      body=sqrt(arch)*(.66+.52*u+lobe);
    }else{
      // Broad, heart-shaped base and a pointed, folded apex.
      breadth=.318;body*=1.08-.35*u+.086*sin(7.1*u);
    }
    float wide=max(.0001,breadth*body*(.215+.778*proj)*(.95+.09*hand*sin(5.*u+key)));
    float r=abs(y)/wide;
    if(r>1.38&&shaft<.001)return;
    float v=u-.17*r+.046*hand-.098*r*r;
    float lane=v*(type<.33?12.:8.3)+.26*sin(v*6.3+key);
    vec4 cells=dTap(vec2(lane*3.1+key,5.67*r));
    vec4 flecks=dTap(vec2(lane*9.73,14.6*r+key)+cells.rg*.74);
    float edge=r+.047*(cells.y-.5)+.026*(flecks.r-.5)+.017*sin(v*114.);
    float mask=dFall(.887,1.023,edge)*dFall(.973,1.,u);
    float vein=dLobe(sin(lane*3.14159)*5.13)*dFall(.32,.94,r);
    float thread=dLobe((edge-.864)*18.);
    float fold=cos(phi+hand*(tilt+.24*r));
    float ridge=clamp(.48+.36*fold+.35*hand*s+.16*sin(4.9*u+key)+.19*sun,.0,1.);
    float grazing=dLobe((fold-.47+.12*sin(lane*3.14))*6.);
    float back=smoothstep(-.47,.93,-c);
    vec3 dark=mix(vec3(.002,.034,.024),vec3(.067,.105,.019),k*k);
    vec3 hue=mix(vec3(.182,.768,.062),vec3(.93,.702,.067),k*k*.57);
    vec3 color=mix(dark,hue,ridge*ridge*(.41+.54*sun));
    color*=.61+.32*cells.y+.27*flecks.r+.17*fold;
    color+=vec3(.17,.46,.27)*(.27*back+.43*grazing)*sun;
    color+=mix(newLeaf,tipLight,k)*(.16*vein+.32*shaft+.20*thread)*(.28+sun);
    float clear=dLobe((u-.72-.13*flex)*3.9)*smoothstep(.04,.75,r+.31*hand);
    color+=hue*clear*(.15+.37*sun)*(.43+.71*flecks.g);
    color+=vec3(.72,.944,.29)*clamp(.51*back+.23,.0,1.)*smoothstep(.76,1.,edge)*sun;
    color+=pollen*(.09+.28*sun)*dLobe((u-.84)*5.)*back;
    col=mix(col,color,opacity*max(mask,.78*shaft)*dFall(.982,1.,u));
  }
${e}`,l=`  float leafLobe(float a){return exp2(-a*a);}
  // Two staggered branch systems grow out of the midrib. Every segment
  // tapers and has a convex face toward the skylight and a dark underside.
  vec4 leafRibs(vec2 st,vec4 grain,vec4 grain2,float density){
    float l=st.x, v=abs(st.y),flip=step(.0,st.y);
    float along=(l-.133*v-.061*v*v+.018*(grain.g-.5))*density+.51*flip;
    float local=fract(along+.5)-.5;
    float ridge=smoothstep(.025,.68,v);
    float slope=local+.056*sin(7.*v+floor(along+.5)*2.)+.069*(grain2.g-.5);
    float bias=.025+.049*(1.-clamp(v,.0,1.));
    float rib=leafLobe(slope/bias);
    float minor=fract(v*8.4+.092*sin(l*43.)-.85*abs(slope)+.34*grain2.z)-.5;
    float off=leafLobe(minor*11.4)*leafLobe(2.4*slope)*ridge;
    float mid=leafLobe(st.y/(.019+.044*(1.-l)));
    float main=max(mid,rib*(1.-.56*ridge));
    float shade=.68*leafLobe((slope-.086)*10.)+.78*leafLobe((st.y-.059)*20.);
    float hat=leafLobe((slope+.045)*12.)+.66*leafLobe((st.y+.03)*22.);
    return vec4(main,off,hat-shade,cos(6.28*local));
  }
`;export{e as a,l,a as w};
