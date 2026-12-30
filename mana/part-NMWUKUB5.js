function X(){let s=[];function f(o,t){let[,n,r,,,b,i,,c]=s[o],u=r[0]-n[0],p=r[1]-n[1],m=4*t*(1-t)*(b+i*(t-.47)+.003*Math.sin(10.2*t+c))/Math.hypot(u,p);return[n[0]+u*t-p*m,n[1]+p*t+u*m]}let h=[];function d(o,t){let[n,r]=h[o];return n+t*r}function x(o){return s[o][0]}function g(o,t){let[,,,n,r,,,,b]=s[o],i=Math.min(1,Math.max(0,(t-.32)/.54)),c=1-.32*i*i*(3-2*i);return(n+(r-n)*t)*(.94+.082*Math.sin(12*t+b)+.057*Math.cos(27*t-b))*c}function y(o,t,n,r,b,i,c,u,p,m){let v=typeof t=="number"?f(t,n):t,k=typeof t=="number"?d(t,n)+.021:n,l=Math.hypot(r[0]-v[0],r[1]-v[1]);h.push([k,.026+.549*l]),s.push([o,v,r,b,i,c,u,p,m])}function a(o){let[t,n,r,b,i,c,u,p,m]=s[o],[v,k]=h[o],l=[b,i,c,u,p,m].map(S=>S.toFixed(5));t===2&&(l[0]+="*size");let E=t===2?"":t===3?"if(c.full>.5)":"if(c.high>.5)",D=o<2?"vec2(1.,0.)":"vec2(t-"+v.toFixed(6)+","+k.toFixed(6)+")";return E+"limb(a,p,vec2("+n+"),vec2("+r+"),"+l+","+D+");"}return{fork:y,attach:f,arrival:d,radiusAt:g,branchTier:x,group:o=>o.map(a).join(`
`)}}var ot=X(),{fork:e,group:W}=ot;e(2,[.007,.596],.514,[-.224,.962],.083,.005,.009,.066,.004,1.6);e(2,[-.016,.625],.537,[.238,.934],.072,.005,-.006,-.062,.008,7.1);e(2,0,.416,[-.282,.851],.044,.005,.014,.043,-.008,4.6);e(2,0,.485,[.047,.957],.032,.002,.016,.011,.003,5.2);e(3,1,.546,[.068,.966],.022,.002,.004,.019,.004,4.3);e(3,2,.48,[-.191,1.042],.018,.003,-.011,.036,-.006,2.1);e(3,1,.435,[.289,.807],.029,.004,-.015,-.022,-.013,1.3);e(4,3,.41,[-.054,1.033],.015,.002,.009,-.019,.002,8.1);e(4,4,.53,[.126,1.019],.01,.001,.017,.021,-.002,2.8);e(4,2,.365,[-.218,.944],.013,.001,.002,.018,0,2.2);e(2,2,.361,[-.26,.928],.016,.0018,-.006,.014,-.003,7.8);e(2,0,.613,[-.138,1.005],.023,.0027,-.008,-.032,.001,6.5);e(2,3,.431,[-.008,.894],.009,.0017,-.005,.002,.005,5.8);e(2,1,.608,[.046,.868],.014,.0019,-.006,.009,.003,1.2);e(2,1,.632,[.256,.867],.016,.0024,-.009,.019,-.006,3.7);e(2,1,.703,[.153,1.007],.017,.0023,-.012,-.014,0,2.9);e(3,2,.392,[-.253,.808],.017,.0021,.004,.016,-.006,9.15);e(3,4,.319,[.09,.978],.012,.002,-.005,.011,-.001,4.9);e(3,15,.386,[.221,.967],.012,.0025,.003,-.017,-.006,6.7);e(4,5,.29,[-.235,.957],.011,.002,.005,-.018,-.009,9.75);var ft=[W([0,1]),"if(y>.694){if(p.x<.061){",W([2,3,5,7,9,10,11,12,16,19]),"}","if(p.x>.018){",W([4,6,8,13,14,15,17,18]),"}}"].join(`
`);var bt=[[[10,.52,-.236,.918,.031,.18],[10,.75,-.269,.86,.03,.32],[11,.52,-.19,.958,.032,.26],[11,.76,-.231,1.027,.032,.38],[3,.84,.036,.995,.026,.46],[12,.66,-.021,.928,.024,.49],[15,.26,.199,.936,.032,.21],[14,.63,.266,.87,.033,.37],[1,.84,.222,1.008,.032,.31],[15,.69,.138,.99,.034,.47],[13,.68,.029,.877,.022,.52],[2,.49,-.167,.877,.031,.48]],[[5,.55,-.26,.985,.038,.52],[11,.42,-.22,.904,.036,.57],[16,.41,-.209,.754,.039,.71],[3,.48,-.091,1.038,.034,.66],[3,.72,.068,1.048,.029,.52],[12,.47,-.049,.913,.029,.67],[18,.36,.151,.966,.037,.51],[17,.46,.048,1.014,.033,.66],[14,.55,.258,.833,.034,.75],[6,.59,.24,.925,.038,.55],[18,.72,.248,.981,.035,.67],[4,.56,.029,.933,.024,.61]],[[7,.39,-.032,.992,.039,.83],[19,.23,-.239,.947,.042,.91],[5,.69,-.1,1.014,.04,.72],[9,.32,-.138,.921,.039,.87],[3,.73,.006,.983,.033,.78],[16,.68,-.237,.823,.04,.93],[8,.44,.149,.945,.041,.88],[6,.54,.235,.803,.042,.82],[17,.61,.101,.979,.032,.83],[14,.81,.267,.9,.042,.95],[8,.58,.107,1.026,.033,.79]]];function Y(s,f,h,d){let x=f[0]-s[0],g=f[1]-s[1],y=4*h*d*(1-d)/Math.hypot(x,g);return[s[0]+d*x-g*y,s[1]+d*g+x*y]}function Z(s,f,h){return[s[0]+h*Math.cos(f),s[1]+h*Math.sin(f)]}function gt(s,f,h=3917){let{attach:d,arrival:x,radiusAt:g}=f,y=h,a=()=>(y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296),T=[],o=[],t=[],n=[],r=[0,0];for(let i of s){for(let[c,u,p,m,v,k]of i){let B=function(w,L,M,F,O,j,q=0,C=0){T.push(...w,...L),o.push(M,F,O,a()),t.push(...l,$,j),n.push(q,C)};var b=B;let l=d(c,u),E=[p,m],D=Math.atan2(m-l[1],p-l[0]),S=Math.hypot(p-l[0],m-l[1]),_=g(c,u),G=(a()-.5)*Math.min(.027,.37*S),H=x(c,u)+.016+.011*a(),J=.032+.61*S,K=Math.min(_*.52,.0035+.03*S),$=6.28*a();B(l,E,G,-K,H,k,J,Math.min(.31,.74*_/S));for(let w=0;w<5;w++){let L=(w+2)/6,M=Y(l,E,G,L),F=D+(w%2?1:-1)*(.63+.72*a())*(w===4?.29:1),O=v*(.87+.64*a()),j=Z(M,F,O),q=(a()-.5)*.019,C=H+J*L+.014,N=.019+.82*O;B(M,j,q,-Math.min(.0022,.44*K)*(1.2-.56*L),C,k,N,.085);let R=4+Math.floor(a()*3),tt=.86+.36*a();for(let P=0;P<R;P++){let I=(6-R+1+P)/6,Q=Y(M,j,q,I),U=F+(P===R-1?.31*(a()-.5):(P%2?-1:1)*tt*(.68+.71*a())),V=(i===s[0]?1.16:1)*v*(.61+.66*a())*(1.12-.14*I),et=Z(Q,U-.28*Math.cos(U),V),at=V*(.154+.18*a());B(Q,et,(a()-.5)*V*.39,at,C+N*I+.006+.026*a(),k+.07*(a()-.5))}}}r.push(T.length/4)}return{endpoints:T,shape:o,origin:t,travel:n,limits:r}}var nt=`
  uniform sampler2D uLeafScan;
  vec2 bladeSample(float lengthwise,float across,float key){
    float row=floor(4.*fract(.7192*key+.31));
    vec2 pos=vec2(.5+63.*clamp(lengthwise,.0,1.),row*48.+24.+clamp(across,-1.,1.)*21.);
    return texture2D(uLeafScan,pos/vec2(64.,192.)).rg;
  }
`,Lt=nt+`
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
`;var st=`
  uniform float uSeed,uAge,uTier,uCut,uAspect,uB;
  attribute vec4 aEndpoints,aShape,aOrigin;
  attribute vec2 aTravel;
  varying vec4 vLeaf,vLight;
  varying vec2 vPoint;
  varying vec2 vBud;
`,rt=`  // A single bending field per spray. Identical positions at a junction
  // receive exactly the same displacement even during the initial gust.
  vec2 sway(vec2 p,float t,float breath){
    vec2 d=p-aOrigin.xy;
    float arm=clamp(length(d)*8.,.0,1.36);
    float phase=1.51*t+11.*p.x+4.2*p.y-.64*arm+aOrigin.z*.31;
    float offset=(.0055+.003*breath)*arm*arm;
    return offset*vec2(sin(phase)+.32*cos(2.17*phase),.57*cos(1.17*phase)+.26*sin(2.3*t+aOrigin.z));
  }
`,it=`  void main(){
    float t=uAge*(.905+.155*fract(uSeed*8.72))*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float onset=smoothstep(.64,1.24,t)*(1.-smoothstep(1.24,2.29,t));
    float cycle=mod(t-2.88,3.69+1.32*fract(5.11*uSeed)+.044*uB)-1.34;
    float echo=smoothstep(2.88,3.24,t)*smoothstep(.07,.78,cycle)*(1.-smoothstep(.78,2.07,cycle));
    float breath=onset+echo*(.21+.51*high)*full;
    float u=position.x,s=position.y;
    float k=aShape.w,layer=aOrigin.w;
    float blade=step(.0,aShape.y);
    // Reserve the first station for the petiole. Woody shoots retain the
    // exact station fractions used to place every daughter and leaf.
    if(blade>.5)u=mix(.105,1.,clamp((u*6.-1.)*.2,.0,1.))*min(1.,u*6.);
    float age=t-aShape.z;
    // Advance a pointed growing tip along the centreline. Every finished
    // station stays put when the next segment and its children develop.
    float progress=max(.0,age)/max(.01,aTravel.x);
    if(blade<.5)u=min(u,progress);
    float unfurl=smoothstep(-.046,.18+.158*k,age);
    vec2 axis=aEndpoints.zw-aEndpoints.xy;
    vec2 n=normalize(vec2(-axis.y,axis.x));
    float phase=1.86*t+22.*aEndpoints.z+9.*aEndpoints.w+aOrigin.z;
    float curl=sin(phase+2.81*k)*(.26+.17*breath);
    float roll=1.96*(k-.5)+curl+.54*(u-.42)*sin(24.*k);
    float flex=aShape.x*4.*u*(1.-u);
    vec2 p=mix(aEndpoints.xy,aEndpoints.zw,u)+n*flex;
    float radius=abs(aShape.y);
    float side=s;
    if(blade>.5){
      float lamina=max(.0,(u-.106)/.894);
      float arc=max(.0,4.*lamina*(1.-lamina));
      float profile=sqrt(arc)*(.61+.59*arc)*(.98+.31*(.54-u));
      float split=sin(14.*u+17.*k)+.49*sin(28.*u-2.14*s);
      profile*=.91+.086*split+.103*s*sin(4.42*u+phase*.12);
      radius*=profile*max(.19,cos(roll+s*.39));
      radius+=.00072*(1.-u)*(.88+.25*k);
      p=mix(aEndpoints.xy,p,.11+.89*unfurl);
      radius*=unfurl*(1.28-.28*unfurl);
      p+=n*length(axis)*u*u*unfurl*(.25*curl+.05*sin(2.6*t+17.*k));
    }else{
      float taper=(1.-.76*u)*(.88+.36*(1.-smoothstep(.0,.43,u)));
      radius*=taper*smoothstep(.0,.041,age-u*aTravel.x);
      n=normalize(n-normalize(axis)*4.*aShape.x*(1.-2.*u)/length(axis));
    }
    p+=sway(p,t,breath)+n*side*radius;
    // Across the blade the two surfaces have different inclinations.
    float fold=roll+s*(.56+.13*cos(u*5.));
    float transmitted=clamp(.57+.23*cos(fold*2.27)+.22*n.y+.14*sin(21.*k),.1,1.);
    float rim=max(.0,sin(fold)*n.x+.36*cos(fold));
    float q=(p.x-uAspect*.111)/(.084+max(.0,1.04-p.y));
    float sun=exp2(-1.88*q*q);
    float dapple=.5+.5*sin(19.*p.x+3.*sin(37.*p.y+.62*t)+1.16*t);
    float light=(.29+.53*layer+.45*dapple)*(.41+.80*sun+.54*breath)*(.71+.29*full);
    float ready=blade>.5?smoothstep(.0,.045,age):smoothstep(.0,aTravel.y,u);
    vBud=vec2(.0);
    if(blade<.5){
      // Carry the same sap pulse from the lit bark into the wood of the shoot.
      float reach=.73*p.y+.28*abs(p.x)/uAspect;
      float ds=(t-.39-reach-.083*u)*4.7;
      float de=(cycle-.89*reach-.12*u)*4.2;
      float pulse=exp2(-ds*ds)+full*(.49+.56*high)*smoothstep(1.86,3.14,t)*exp2(-de*de);
      vBud=vec2(pulse,smoothstep(.0,.06,age-aTravel.x*u));
      transmitted=n.y*.68+n.x*.72;
      rim=smoothstep(.0023,.0046,abs(aShape.y));
    }
    float alpha=ready*(1.-(1.-full)*smoothstep(1.75,2.30,uAge));
    vPoint=p;
    vLeaf=vec4(u,s,k,blade);
    vLight=vec4(light,transmitted,rim,alpha);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
    float mirror=uSeed>.5?-1.:1.;
    gl_Position=vec4(mirror*p.x*2./uAspect,2.*p.y-1.,centre.z/max(.001,centre.w),1.);
  }
`,zt=st+rt+it;export{nt as a,Lt as b,ot as c,st as d,zt as e,bt as f,gt as g};
