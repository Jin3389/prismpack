var D=Object.defineProperty;var j=(e,t,o)=>t in e?D(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var g=(e,t,o)=>j(e,typeof t!="symbol"?t+"":t,o);import{F as B}from"./field-jGeb2a8l.js";import{aQ as w,F as k,A as z}from"./three-BEmFrNu2.js";import{p as A,a as F}from"./project-BUH7HvwO.js";import{p as P}from"./clock-psd10G6V.js";import"./Museum-BPfblZbb.js";import"./index-CFIlgG70.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-GOPfVuUR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D0FU5uqu.js";import"./ProofRedraw-DtKgzPQi.js";import"./stage-ZeIMR09y.js";import"./spark-CUIfvYfU.js";import"./heat-D0didjbR.js";import"./leaf-D_eMu1H4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./ink-CA2BgJmN.js";const m=[[.216,-.356,.968,.503],[.466,-.372,.969,.545],[.784,-.369,.966,.534]],x=`
  float swathTime(float x,float d){return .21+.55*x+.176*d;}
  vec3 breeze(float x,float d,float t,float full,float high){
    float age=t-swathTime(x,d);
    float next=mod(age+1.3,6.24)-1.3;
    float weight=age<4.94?1.:full*(.24+.206*high);
    next*=age<4.94?1.:.594;
    float press=smoothstep(-.35,.0,next)*(1.-smoothstep(.0,.438,next));
    float release=smoothstep(.137,.449,next)*(1.-smoothstep(.449,.97,next));
    float swell=sin(6.8*x-1.73*t+3.48*d);
    float rustle=sin(17.*x-2.46*t+1.7*d+.48*swell);
    // At touchdown, only the nearby stems respond. Keep the glint
    // travelling through the field without pushing every blade over.
    float dist=abs(x-.784);
    float ripple=mod(t-5.89-.92*dist-.12*d+1.,12.48)-1.;
    float response=full*high*exp2(-67.*dist*dist)*smoothstep(-.14,.0,ripple)*(1.-smoothstep(.0,.55,ripple));
    return vec3((press-.275*release)*weight+.102*swell+.046*rustle-.215*response,
      weight*press+.48*response,weight*release+.69*response);
  }
  float opacityAt(float t,float tier){
    float hide=tier<2.5?smoothstep(1.75,2.30,t):.0;
    return smoothstep(.0,.21,t)*(1.-hide);
  }
  `,$=`
  float stemBend(vec4 root,float t,vec3 air){
    float k=root.z,m=root.w;
    float rest=1.46*(m-.52);
    float flex=.29+.27*fract(8.36*k)+.08*root.y;
    float flutter=.035*sin(k*17.+t*2.27+4.9*root.x)+.018*cos(3.67*t+67.*m);
    return rest+flutter+flex*air.x;
  }
  vec2 stemPoint(vec4 root,float f,float bend,float aspect){
    float x=root.x,d=root.y,k=root.z;
    float base=.177-.243*d+.033*(k-.44)+.015*sin(8.*x+7.*d);
    float blade=(.037+.173*d)*(.686+.64*fract(k*11.81));
    float span=blade*f*(1.-.0411*bend*bend+.000474*bend*bend*bend*bend);
    return vec2(x*aspect,base)+span*vec2(sin(.5*bend),cos(.5*bend));
  }
  vec2 earOffset(vec4 root,float h,float bend){
    float len=(.019+.033*root.y)*(.5+.71*root.w);
    vec2 axis=vec2(sin(bend),cos(bend));
    return len*h*(axis+.08*h*sin(10.*root.w)*vec2(axis.y,-axis.x));
  }
  float stemDelay(vec4 root){
    return .056*fract(32.19*root.z)+.052*root.y;
  }
`,L=m.map((e,t)=>"const vec4 perch"+t+"=vec4("+e.map(Math.abs).join(",")+");").join(`
`),q=`
  uniform float uTier,uAge,uAspect;
  attribute vec4 aRoot;
  varying vec4 vBlade,vLit,vDrop;
  ${x}
  ${F}
  ${$}
  void main(){
    float t=uAge, kind=position.z;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=aRoot.x,d=aRoot.y<.0?-aRoot.y:aRoot.y/(1.-.262*(1.-high)-.34*(1.-full));
    float k=aRoot.z,m=aRoot.w;
    float h=position.y,u=position.x;
    float head=step(.5,kind);
    float f=mix(h,1.,head);
    vec4 root=vec4(x,d,k,m);
    float lag=stemDelay(root);
    vec3 air=breeze(x,d,t-lag,full,high);
    float release=t-lag-swathTime(x,d);
    float age=mod(release+1.3,6.24)-1.3-(release<4.94?.272:.449);
    float bend=f*stemBend(root,t,air);
    float broad=(.0015+.0034*d)*(.63+.72*m);
    vec2 p=stemPoint(root,f,bend,uAspect);
    float turn=2.82*m+4.6*k+1.77*f+.32*air.x+.045*sin(k*17.+t*2.27+4.9*x);
    vec2 axis=vec2(sin(bend),cos(bend));
    vec2 across=vec2(axis.y,-axis.x);
    float w=broad*(.36+.64*abs(sin(turn)))*(.08+.92*(1.-h*h));
    float plume=step(.904,k)*step(.159,m);
    float fade=opacityAt(t,uTier);
    if(kind<.5){
      p+=across*u*w*mix(1.,.29,plume);
    }else if(kind<1.5){
      p+=earOffset(root,h,bend)+across*u*broad*(.69+.78*m);
      fade*=plume;
    }else{
      // Release from the actual tip on the rebound. Evaluate the wind
      // at take-off so a droplet in flight cannot track a swaying stem.
      float a=max(.0,age),tt=t-a;
      vec3 from=breeze(x,d,tt-lag,full,high);
      float b=stemBend(root,tt,from);
      p=stemPoint(root,1.,b,uAspect)+plume*earOffset(root,1.,b);
      float energy=release<4.94?1.:.71;
      p+=vec2((m-.702)*.149,(.173+.211*k)*energy-.694*a)*a;
      p+=vec2(u,h*2.-1.)*(.0045+.0062*m);
      fade*=step(.724,k)*step(.079,d)*step(.326,m)*step(.0,aRoot.y)*smoothstep(-.22,.0,age)*(1.-smoothstep(.142,.504,age));
      fade*=release<4.94?1.:.56;
    }
    vBlade=vec4(u,h,k,kind);
    vLit=vec4(cos(turn),air.y,air.z,d);
    vDrop=vec4(fade,p.y,m,age);
    gl_Position=fade<.001?vec4(3.,3.,.0,1.):projectField(vec2(p.x/uAspect,p.y));
  }
`,C=`
  varying vec4 vBlade,vLit,vDrop;
  float g(float v){return exp2(-v*v);}
  void main(){
    float u=vBlade.x,h=vBlade.y,k=vBlade.z;
    float a=vDrop.x,m=vDrop.z;
    vec3 c;
    float shine=.34+.36*vLit.y+.79*vLit.z;
    if(vBlade.w<.5){
      float flip=smoothstep(-.13,.18,u-.18*vLit.x);
      float rim=g((u+.78)*5.);
      float sheen=g((vLit.x-.22*u)*3.72);
      float tint=clamp(k*.46+.53*h+.18*vLit.x,.0,1.);
      c=mix(vec3(.013,.119,.067),vec3(.501,.754,.098),tint*tint);
      c*=.361+.231*flip+.442*h+.241*sheen+.217*g(u*12.);
      c+=vec3(.839,.854,.201)*(rim*.46+.52*sheen+.23*flip)*shine*h;
      c+=vec3(.91,.84,.32)*g((h-.799)*9.)*sheen*vLit.z*.72;
      a*=.937*(1.-smoothstep(.56,1.01,abs(u)));
    }else if(vBlade.w<1.5){
      float w=max(.025,sin(3.14159*h));
      float quill=abs(u)/(.18+.68*sqrt(w));
      float comb=sin(h*(34.+36.*m)-4.9*abs(u)+1.87*u+5.8*m);
      a*=(1.-smoothstep(.41,1.,quill-.28*comb))*(.68+.23*h);
      vec3 petal=mix(vec3(.758,.152,.041),vec3(.967,.699,.147),smoothstep(.22,.6,m));
      c=mix(petal,vec3(1.,.956,.781),.29*h+.32*quill+.15*comb);
      c*=(.36+.42*shine+.29*g(u*7.)+.153*comb+.38*h)*(.78+.29*vLit.x);
    }else{
      vec2 q=vec2(u,2.*h-1.);
      float r=length(q);
      float glint=g((vDrop.w-.128+.22*m)*14.);
      float star=g(u*17.)*g(q.y*2.)+g(q.y*24.)*g(u*1.6);
      float spark=glint*star;
      a*=clamp(g(r*4.)+.48*g((r-.267)*14.)+.51*g(r*1.96)+spark,.0,1.);
      c=mix(vec3(.47,.91,1.),vec3(1.1,.99,.61),g(r*3.)+.4*glint)+spark;
    }
    c*=.107+.873*smoothstep(.011,.211,vDrop.y);
    c/=1.+max(.0,max(c.r,max(c.g,c.b))-.91)*.885;
    gl_FragColor=vec4(c,a);
  }
`;function R(e,t=1030,o=12739){t=Math.max(m.length,Math.floor(t));const n=new w,l=[],s=[],f=[];for(const[c,a]of[[0,8],[1,3],[2,1]])for(let i=0;i<=a;i++){const r=l.length/3;l.push(-1,i/a,c,1,i/a,c),i<a&&s.push(r,r+1,r+2,r+2,r+1,r+3)}let d=o;const u=()=>((d=Math.imul(d,1664525)+1013904223)>>>0)/4294967296;f.push(...m.flat());for(let c=0;c<t-m.length;c++)f.push(c*.61803399%1*1.42-.21,c/t,u(),u());return n.setAttribute("position",new k(l,3)),n.setAttribute("aRoot",new z(new Float32Array(f),4)),n.setIndex(s),A(e,n,q,C,-1.86)}function S(e,t){const o=([n,l,s,f])=>[Math.round(n*100)*16384+Math.round(l*1e4)+2048,Math.round(f*100)*16384+Math.round(s*1e4)];return[t*2,t*2+1].flatMap(n=>o(e[Math.min(n,e.length-1)]))}function T(e){if(!Number.isInteger(e)||e<2)throw new RangeError("A flight needs two or more knots");const t=Math.ceil(e/2),o=Array.from({length:e},(l,s)=>"aK"+s),n=`
  attribute vec4 ${o.slice(0,t).map((l,s)=>"aPair"+s).join(",")};
  vec4 decodeKnot(vec2 n){
    vec2 high=floor(n/16384.);
    vec2 xy=(n-high*16384.-vec2(2048.,0.))*.0001;
    return vec4(high.x*.01,xy,high.y*.01);
  }
  void segment(float t,out vec4 a,out vec4 b,out vec4 c,out vec4 d){
    ${o.map((l,s)=>"vec4 "+l+"=decodeKnot(aPair"+Math.floor(s/2)+"."+(s%2?"zw":"xy")+");").join(`
`)}
    ${o.slice(1).map((l,s)=>`
      ${s?"else ":""}${s<o.length-2?"if(t<"+l+".x)":""}{
        a=${o[Math.max(0,s-1)]}; b=${o[s]}; c=${l}; d=${o[Math.min(o.length-1,s+2)]};
      }`).join("")}
  }
  // Cubic Hermite through the waypoints, with analytic velocity.
  // Steering, lift and wing effort read that same motion.
  void travel(float t,out vec3 p,out vec2 velocity){
    vec4 a,b,c,d;
    segment(t,a,b,c,d);
    float span=max(.001,c.x-b.x),u=clamp((t-b.x)/span,0.,1.);
    vec3 v0=span*(c.yzw-a.yzw)/max(.001,c.x-a.x)*step(.001,b.x-a.x);
    vec3 v1=span*(d.yzw-b.yzw)/max(.001,d.x-b.x)*step(.001,d.x-c.x);
    vec3 dist=c.yzw-b.yzw;
    vec3 h=3.*dist-2.*v0-v1, j=v0+v1-2.*dist;
    p=b.yzw+u*(v0+u*(h+u*j));
    velocity=(v0.xy+u*(2.*h.xy+3.*u*j.xy))/span*step(.001,c.x-b.x);
  }
`;return{knotPairs:t,flyPath:n}}const W=`    // Aim across the next wingbeats. A momentary stall or a tight turn
    // mustn't whip the head around while the wings are still braking.
    travel(max(0.,time-.155),behind,unused);
    travel(min(duration,time+.196),ahead,unused);
    vec2 course=(ahead.xy-behind.xy)/.351;
    bool back=low&&mod(lap,2.)>.5;
    if(back){path.x=.682-path.x;course.x=-course.x;}
    // Keep sideways excursions inside the narrow strips beside the card.
    float safe=clamp((uCard.x-.112)*.32,-.014,.021);
    float margin=smoothstep(.238,.324,path.y)*(1.-smoothstep(.736,.843,path.y));
    path.x+=sign(.5-path.x)*margin*safe*(1.-smoothstep(.06,.133,min(path.x,1.-path.x)));
    vec2 c=path.xy*vec2(uAspect,1.);
    course.x*=uAspect;
    float since=t-duration;
    float airborne=smoothstep(.0,.17,time)*smoothstep(.0,.18,duration-time);
    if(land>.5){
      vec4 from=low?(back?perch1:perch0):perch2;
      vec4 to=low?(back?perch0:perch1):perch2;
      c=mix(perchAt(from),c,smoothstep(.0,.215,time));
      c=mix(perchAt(to),c,smoothstep(.0,.235,duration-time));
    }
    float lift=.714+.19*sin(.41+12.59*k);
    // An insect brakes facing up as it sinks. Do not flip the whole body
    // upside down on the descent or spin it on a tiny change of direction.
    float turn=course.x/sqrt(.017+course.x*course.x+.23*course.y*course.y);
    turn*=smoothstep(-.15,.128,t)*(1.-smoothstep(-.18,.092,since));
    float yaw=1.27*turn;
    float restDir=low?(back?-1.:1.):-.8;
    float seated=mix(restDir,low?-restDir:restDir,smoothstep(.07,.88,time));
    yaw=mix(yaw,.46*seated,1.-smoothstep(-.157,.1,t)*(1.-smoothstep(-.16,.11,since)));
    vec2 forward=vec2(sin(yaw),cos(yaw));
    vec2 right=vec2(forward.y,-forward.x);
    float up=smoothstep(.018,.36,velocity.y);
    float braking=land*smoothstep(-.42,-.18,since)*(1.-smoothstep(-.02,.13,since));
    float push=smoothstep(-.155,.0,t)*(1.-smoothstep(.04,.245,t));
    float flapping=max(airborne,max(push,braking));
    float phase=uAge*(30.7+9.1*fract(3.73*k))+id*2.73+1.16*sin(5.74*uAge+id);
    float effort=.21+.79*smoothstep(-.36,.55,sin(8.39*uAge+id*19.));
    effort=max(max(effort,up),max(braking,push));
`,N=`    // Brief glides with spread wings between bursts of powered strokes.
    float open=sin(3.13*uAge+15.1*k)+.24*sin(1.26*uAge+id);
    float rest=.87-.41*smoothstep(-.46,.86,open);
    float u=abs(position.x),hand=sign(position.x),v=position.y,part=position.z;
    float shoulder=1.-step(.5,part);
    float stroke=sin(phase-.551*u-.31*(1.-shoulder)+.136*v);
    float angle=mix(rest,.108+effort*(.327+.781*stroke),flapping)+.104*u*u;
    float bank=-.255*turn+.101*seated+.044*flapping*stroke;
    float pitch=.34+.30*up+.13*braking+.14*(1.-airborne);
    float width=1.-.216*fract(4.72*k);
    float bloom=sqrt(max(.0,u*(1.-u)));
    float swallow=smoothstep(.53,.87,k);
    float tip=exp2(-162.*(u-.806)*(u-.806));
    float arc=.12+(.21+.371*k)*u;
    float fore=arc+v*(.25*(1.-u)+bloom*(.796+.33*k));
    float hind=-.085-.19*u-.419*bloom+v*(.10*(1.-u)+.88*bloom)-.385*swallow*tip*(1.-v)*.5;
    float along=mix(hind,fore,shoulder);
    float span=u*mix(.728,1.16,shoulder)*width;
    float fold=angle+hand*bank;
    // Stop a raised wing at the hinge rather than crossing the body.
    fold-=.55*max(0.,fold-1.237);
    float dx=span*cos(fold)*hand;
    float dz=span*sin(fold);
    float dy=along*cos(pitch)-dz*sin(pitch);
    if(part>1.5){
      dx=position.x*(.041+.048*(1.-v*v));
      dy=v*.599*cos(pitch);
      if(part>2.5){
        float h=.5+.5*v;
        dx=hand*(.027+.186*h*h)+position.x*.024;
        dy=(.483+.44*h)*cos(pitch);
      }
      dz=.0;
    }
    float scale=size*path.z*(1.+.107*dz);
    // Wing downstroke and body lift share phase, including the handoff
    // to gliding. Never shake the body while its feet are on the ear.
    float impulse=-sin(phase-1.23)*airborne*effort;
    c+=vec2(.028*turn,.092+.045*up)*size*impulse;
    c+=(dx*right+dy*forward)*scale;
    vWing=vec4(u,v,part,k);
    vFlap=vec4(visible,lift,.5+.5*cos(angle+hand*bank-.6),c.y);
    gl_Position=projectField(c/vec2(uAspect,1.));
`;function _(e){return`
  uniform float uAge,uTier,uAspect;
  uniform vec4 uCard;
  attribute vec3 aFlier;
  attribute vec3 aClock;
  varying vec4 vWing,vFlap;
  ${x}
  ${F}
  ${$}
  ${L}
  ${e}
  vec2 perchAt(vec4 root){
    vec3 air=breeze(root.x,root.y,uAge-stemDelay(root),step(2.5,uTier),step(3.5,uTier));
    float bend=stemBend(root,uAge,air);
    return stemPoint(root,1.,bend,uAspect)+earOffset(root,.94,bend)+vec2(0.,.004);
  }
  void main(){
    float id=aFlier.x,k=aFlier.y,size=aFlier.z;
    float period=aClock.y,duration=aClock.z;
    float elapsed=uAge-aClock.x;
    float lap=floor(max(0.,elapsed+.17)/max(1.,period));
    float t=elapsed-period*lap;
    bool low=id==0.,returns=id==4.;
    float land=(low||returns)?1.:0.;
    float visible=opacityAt(uAge,uTier);
    if(land<.5) {
      visible*=smoothstep(.0,.24,t)*(1.-smoothstep(duration-.17,duration,t));
      // The opening flock gives way to occasional solo flights.
      if(lap>.5)visible*=.79;
    }
    if(visible<.001){gl_Position=vec4(3.,3.,.0,1.);return;}
    float time=clamp(t,0.,duration);
    vec3 path,behind,ahead;vec2 velocity,unused;
    travel(time,path,velocity);
${W}${N}  }
`}const I=`
  varying vec4 vWing,vFlap;
  float bell(float x){return exp2(-x*x);}
  void main(){
    float u=vWing.x, v=vWing.y,part=vWing.z,k=vWing.w;
    float alpha=vFlap.x;
    float edge=max(u,abs(v));
    vec3 brown=vec3(.192,.069,.037);
    vec3 dark=vec3(.059,.031,.056);
    vec3 c=dark;
    if(part>1.5){
      c+=vec3(.91,.613,.164)*bell(2.1*u)*(.6+.27*v);
    }else{
      float stripes=(7.3+3.46*k)*v+3.06*u+1.84*k;
      float vein=bell(sin(stripes)*5.2);
      float rim=smoothstep(.744,.866,edge+.069*vein);
      float lip=smoothstep(.93,1.,edge);
      float foil=vFlap.z;
      float eyes=bell((u-.724)*8.)*bell((v+.245)*3.6);
      vec3 rust=vec3(1.12,.312,.036);
      vec3 soft=vec3(1.12,.841,.491);
      vec3 wing=mix(rust,soft,smoothstep(.29,.72,k));
      if(k<.211)wing=mix(vec3(.034,.187,.566),vec3(.146,.739,.915),foil);
      float ridge=smoothstep(-.64,.19,v);
      c=mix(brown,wing,smoothstep(.0,.48,u))*(.826+.31*ridge);
      c=mix(c,dark,clamp(.221*vein+.79*rim+.756*eyes,.0,1.));
      c+=soft*(.85*bell((edge-.857)*18.)*vein+lip*.71);
      c+=wing*bell((u-.617)*4.)*foil*foil*.256;
      c*=.58+.489*foil;
      c+=soft*(.076+.111*foil)*smoothstep(.56,.9,vFlap.w);
    }
    gl_FragColor=vec4(c*(.61+.425*vFlap.y)/(1.+max(.0,max(c.r,max(c.g,c.b))-.97)*.674),alpha);
  }
`;function K(e,t){const o=Math.max(...t.map(a=>a.stops.length));if(!t.length||t.some(a=>a.stops.length<2)||o>24)throw new RangeError("Use 2 to 24 knots per flight");const{knotPairs:n,flyPath:l}=T(o),s=_(l),f=new w,d=[],u=[];for(const a of[1,0,2,3])for(const i of[-1,1]){if(a>=2){const v=a===2?5:3;for(let p=0;p<=v;p++){const h=d.length/3,b=2*p/v-1;d.push(i*(a===3?.08:0),b,a,i,b,a),p<v&&u.push(h,h+1,h+2,h+2,h+1,h+3)}continue}const r=14;for(let v=0;v<=r;v++){const p=d.length/3,h=i*v/r;d.push(h,-1,a,h,1,a),v<r&&u.push(p,p+1,p+2,p+2,p+1,p+3)}}const c=(a,i)=>{f.setAttribute(a,new z(new Float32Array(i.flat()),i[0].length))};c("aFlier",t.map(({tint:a,size:i},r)=>[r,a,i])),c("aClock",t.map(({start:a,period:i,stops:r})=>[a,i,r[r.length-1][0]]));for(let a=0;a<n;a++)c("aPair"+a,t.map(({stops:i})=>S(i,a)));return f.setIndex(u),f.setAttribute("position",new k(d,3)),A(e,f,s,I,-1.72)}const M=[{start:.64,period:5.29,tint:.385,size:.017,stops:[[0,.216,.218,.9],[.19,.262,.237,1],[.34,.333,.242,1.04],[.52,.381,.222,1.02],[.65,.373,.217,1],[.85,.408,.235,1.02],[1.03,.49,.245,.97],[1.2,.513,.244,.94],[1.44,.466,.232,.9]]},{start:.64,period:9.64,tint:.695,size:.012,stops:[[0,.823,.15,.66],[.18,.889,.232,.8],[.39,.954,.317,.97],[.56,.936,.338,1],[.7,.946,.341,1],[.97,.931,.414,.93],[1.32,.811,.497,.87],[1.56,.68,.519,.65]]},{start:.71,period:9.18,tint:.29,size:.022,stops:[[0,.118,.165,.71],[.26,.046,.276,.83],[.63,.068,.491,.89],[.87,.045,.552,.88],[1.04,.057,.548,.88],[1.4,.05,.731,.96],[1.72,.143,.861,1.08],[2.08,.351,.91,1.14],[2.44,.452,.855,1.02],[2.78,.557,.888,.95],[3.17,.705,.964,.8],[3.58,.89,1.065,.61]]},{start:2.49,period:7.27,tint:.837,size:.0112,stops:[[0,.79,.519,.59],[.44,.934,.643,.83],[.86,.962,.814,1],[1.21,.791,.91,1],[1.5,.699,.907,.9],[1.78,.612,.931,.84],[2.09,.563,1.059,.6]]},{start:1.02,period:12.48,tint:.116,size:.0215,stops:[[0,.784,.236,.91],[.28,.928,.279,.88],[.74,.95,.509,.94],[1.16,.924,.682,1.08],[1.56,.947,.852,1.1],[1.97,.777,.941,1.14],[2.38,.683,.903,1.09],[2.83,.938,.822,1.01],[3.19,.946,.686,.91],[3.49,.924,.65,.92],[4.07,.953,.338,.93],[4.41,.897,.252,1.01],[4.63,.82,.256,.98],[4.87,.784,.236,.91]]},{start:1.32,period:7.86,tint:.56,size:.012,stops:[[0,.241,.149,.65],[.31,.062,.26,.9],[.6,.042,.392,1.04],[.97,.071,.464,1],[1.18,.053,.505,.86],[1.55,-.079,.651,.73]]},{start:.89,period:0,tint:.904,size:.01,stops:[[0,.569,.155,.61],[.36,.647,.233,.87],[.58,.578,.224,1],[1.05,.431,.367,.87]]},{start:1.63,period:0,tint:.105,size:.0125,stops:[[0,.21,.626,.53],[.46,.071,.781,.9],[.78,.172,.907,1],[1.03,.307,.955,.87],[1.33,.372,.947,.72],[1.65,.49,1.049,.6]]},{start:2.07,period:8.72,tint:.331,size:.009,stops:[[0,.742,.16,.73],[.31,.934,.251,1],[.64,.965,.405,.91],[.91,.943,.45,.85],[1.18,.98,.492,.93],[1.48,1.053,.6,.77]]}],O=Math.max(...M.map(e=>e.stops.length));T(O);function E(e){return K(e,M)}const G=`
  ${P}
`,H=`  ${x}
`,Q=`  const vec3 pollen=vec3(1.12,.715,.241);
  const vec3 ivory=vec3(1.15,1.07,.749);
`,U=`  // Wide aperture backlighting. Most leaves are out of focus; a few
  // small holes make much sharper highlights in the next focal plane.
  vec3 circles(vec2 p,float scale,float blur,float t,float seed){
    vec2 tile=p*scale+seed;
    vec4 k=texture2D(uNoise,(floor(tile)+.5)/256.);
    vec2 centre=fract(tile)-.5;
    vec2 d=centre-.33*(k.yz-.5);
    d.y+=.042*sin(t+k.w*31.);
    float rad=.064+.167*k.b;
    float r=length(d);
    float iris=dFall(rad*(1.-blur),rad+.066,r);
    float rim=dLobe((r-rad)*21.);
    float shine=smoothstep(.44,.94,k.x)*(.64+.32*sin(t*1.64+k.g*25.));
    // The largest aperture plus sway can reach the adjacent cell.
    float falloff=dFall(.427,.5,max(abs(centre.x),abs(centre.y)));
    return mix(vec3(.417,.787,.39),ivory,k.b)*shine*(iris+.154*rim)*falloff;
  }
`,V=`  vec3 grove(vec2 p,Spell s){
    float t=s.t, x=p.x, y=p.y;
    float open=beat(s,1.16,.91,1.92);
    float noon=.392+.18*s.full+.125*s.high+.381*open;
    vec2 head=vec2(.769*uAspect,1.029);
    vec2 d=p-head;
    vec2 uv=p+vec2(.008*sin(t*.89+y*8.)-.005*t,.006*sin(x*26.+t));
    vec4 a=inkCloud(uv*9.6+1.39);
    vec4 b=inkCloud(uv*19.+1.37*a.wy);
    vec4 n=dTap(uv*65.+2.16*b.gb);
    float halo=dLobe(length(d)*10.38);
    float leaf=.48*a.g+.34*b.z+.18*n.r;
    float pool=smoothstep(.38,.72,leaf+.28*halo);
    float sky=smoothstep(.51,.917,y);
    vec3 c=mix(vec3(.007,.011,.038),vec3(.016,.127,.135),.55*a.r+.38*sky);
    c+=vec3(.051,.205,.118)*pool*sky;
    vec3 shade=mix(vec3(.155,.387,.216),vec3(.642,.702,.312),a.y);
    c+=shade*sky*pool*pool*(.15+.48*halo);
    c+=pollen*(.16+.73*pool)*halo;
    // The source is fixed. Individual shafts get thicker or are cut
    // off when the canopy moves. Filtering the aperture avoids pixel noise.
    float angle=d.x/max(.039,length(d));
    vec2 q=vec2(angle*10.+.23*sin(.67*t),.137*t);
    vec4 l=dTap(q);
    vec4 thin=dTap(q*3.68+.12*l.x);
    vec4 slit=dTap(q*9.34+.49*thin.z);
    float ray=.52*l.r+.32*thin.g+.16*slit.b;
    float cone=dLobe((angle+.492)*2.)*smoothstep(.0,.092,-d.y);
    float sun=cone*(.214+.96*smoothstep(.226,.899,ray))*(.874+.366*n.b);
    float ref=.18+.63*open+.119*sin(1.34*t+.46);
    c+=mix(vec3(.507,.543,.198),ivory,sky)*sun*(.24+.61*ref)*(.62+.51*b.g);
    c+=ivory*halo*(.43+.73*open)*(.58+.58*pool);
    c+=ivory*dSpot(d*17.)*(.12+.54*a.w);
    float local=smoothstep(.52,.84,y)+.27*dLobe((y-.27)*16.);
    // A lens disc translates as a whole. Wind bends only the canopy.
    vec2 lens=p-vec2(.0031,.0012)*t;
    c+=circles(lens,11.,.83,t*.71,23.)*local*(.152+.279*pool);
    c+=circles(lens*1.17,26.,.47,t*.84,49.)*local*(.14+.23*pool);
    if(s.high>.5)c+=circles(lens,54.,.27,t*.59,8.1)*local*.33;
    vec2 air=p-vec2(.014,.032)*t;
    float dust=motes(air*14.,1.,.382,t*2.6);
    dust+=dDust(air*.74,53.,1.64*t,.078)*(.46+.6*s.full);
    c+=mix(pollen,ivory,sky)*dust*(.34+sun+pool*1.61);
    if(y<.414){
      float z=y-.245-.028*a.g;
      float wave=breeze(x/uAspect,.23,t,s.full,s.high).x;
      vec2 pos=vec2(x-.006*wave,y);
      vec4 far=dTap(pos*vec2(61.,33.)+1.34*a.xy);
      vec4 fieldNoise=dTap(pos*vec2(173.,63.)+far.gb);
      float grain=.41*far.x+.32*fieldNoise.g+.27*b.y;
      vec3 field=mix(vec3(.018,.078,.023),vec3(.384,.566,.057),grain*grain);
      field+=pollen*grain*grain*(.19+.51*open+.34*wave);
      float fog=dLobe(z*19.);
      field+=vec3(.629,.78,.167)*fog*(.17+.59*grain);
      field+=vec3(.89,.158,.037)*smoothstep(.799,.932,.72*far.y+.28*fieldNoise.b);
      c=mix(c,field,dFall(-.034,.067,z+.051*(grain-.5)));
      c+=pollen*fog*.135;
      c*=smoothstep(-.031,.189,y);
    }
    return c*noon*vec3(1.,.94,1.036);
  }
`,J=`  vec3 renderScene(vec2 uv){
    // No hard-edged empty rectangle behind a tilting or turning card.
    Spell s=readSpell(6.24);
    return grove(vec2(uv.x*uAspect,uv.y),s);
  }
`,y={medium:G,apertureWind:H,palette:Q,defocus:U,canopy:V,composeGrove:J};function X(e={}){return Object.keys(y).map(t=>e[t]??y[t]).join("")}const Y=X();class bt extends B{constructor(){super(Y,"poly");g(this,"grass");g(this,"flight");this.grass=R(this.root.material.uniforms),this.flight=E(this.root.material.uniforms),this.root.add(this.grass,this.flight)}trigger(o){super.trigger(o),this.grass.visible=this.flight.visible=o>1,this.grass.geometry.instanceCount=[0,0,410,760,1030][o],this.flight.geometry.instanceCount=[0,0,2,4,9][o]}clear(){super.clear(),this.grass.visible=this.flight.visible=!1,this.grass.geometry.instanceCount=this.flight.geometry.instanceCount=0}dispose(){super.dispose();for(const o of[this.grass,this.flight])o.material.dispose(),o.geometry.dispose()}}export{bt as SongField,Y as songflight};
