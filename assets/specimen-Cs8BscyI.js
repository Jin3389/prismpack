const e=`
  uniform sampler2D uLeafScan;
  vec2 bladeSample(float lengthwise,float across,float key){
    float row=floor(4.*fract(.7192*key+.31));
    vec2 pos=vec2(.5+63.*clamp(lengthwise,.0,1.),row*48.+24.+clamp(across,-1.,1.)*21.);
    return texture2D(uLeafScan,pos/vec2(64.,192.)).rg;
  }
`,a=e+`
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 uv=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=uv.x+.44;
    if(u<-.14||u>1.)return;
    float k=fract(.743*key+.27);
    if(u<.0){
      float petiole=dLobe((uv.y-u*.034*flex)/.012)*smoothstep(-.14,-.08,u);
      col=mix(col,mix(vec3(.162,.099,.032),pollen,.37*sun),petiole*opacity);
      return;
    }
    float arch=4.*u*(1.-u);
    float phi=roll+flex*(u-.17)*.95+.19*sin(3.*u+key);
    float c=cos(phi),s=sin(phi);
    float bend=arch*(.041*flex+.023*sin(4.9*u+key))+.061*s*u*u;
    float y=uv.y-bend,hand=sign(y);
    float tilt=.35+.14*sin(3.*u+key);
    float fold=c*cos(tilt)+hand*s*sin(tilt);
    float type=fract(key*.38197+.18);
    float width=mix(.127,.289,smoothstep(.17,.76,type));
    float wide=width*(.13+.87*abs(fold));
    if(abs(y)>wide*1.22)return;
    float v=y/max(.001,wide);
    vec2 sheet=bladeSample(u,v,key);
    float profile=mix(sqrt(arch)*(1.17-.31*u),sheet.g,.79);
    float r=abs(v)/max(.056,profile);
    if(r>1.22)return;
    vec2 cell=bladeSample(u,v/max(.13,profile),key);
    float spine=dLobe(v*(19.+9.*u))*(1.-.64*u);
    float fanning=u-.124*r-.079*r*r+.038*hand+.021*(cell.r-.45);
    float channels=sin((7.7+1.45*k)*3.141593*fanning+key);
    float veins=dLobe(4.7*channels)*dFall(.47,1.,r);
    float rib=.87*spine+.44*veins;
    float dew=dLobe((v-.36*hand)*4.)*dLobe((fold-.57)*2.8);
    float back=1.-smoothstep(-.7,.19,c);
    float thin=.17+.83*sun;
    float edge=smoothstep(.72,1.,r);
    float sky=clamp(.43+.28*fold+.23*hand*s+.18*sun,.0,1.);
    vec3 shade=vec3(.008,.054,.029);
    vec3 green=mix(vec3(.129,.467,.074),vec3(.636,.739,.105),k*k);
    vec3 hue=mix(green,.59*green+.41*newLeaf,.42*back);
    vec3 surface=mix(shade,hue,(.19+.59*sky*sky+.22*back)*thin);
    surface*=.96+.92*(cell.r-.45)+.17*back;
    surface+=vec3(.137,.275,.069)*(dew+.35*back)*thin;
    float rim=dLobe((r-.9)*12.)*dFall(.91,1.,u);
    surface+=mix(newLeaf,tipLight,.31)*(.18+.42*back)*rim*sun;
    surface+=mix(tipLight,hue,.34)*thin*(.58*rib+.115*edge*(.38+back));
    surface+=pollen*sun*(.077+.164*back)*dLobe((u-.83)*4.)*max(.0,fold);
    float mask=dFall(.87,1.061,r)*dFall(.956,1.,u);
    col=mix(col,surface,opacity*mask);
  }
`;export{a as c,e as s};
