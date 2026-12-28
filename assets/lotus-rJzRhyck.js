var y=Object.defineProperty;var x=(o,a,t)=>a in o?y(o,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[a]=t;var f=(o,a,t)=>x(o,typeof a!="symbol"?a+"":a,t);import{r as k}from"./optics-3n-PN87n.js";import{Field as b}from"./field-YvoouEjV.js";import{aQ as v,F as u,E as g}from"./three-CmCihHPk.js";import{p as d,a as w}from"./project-BH35qdkF.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";import"./stage-DIzfYL39.js";import"./Museum-BeQ4-X9t.js";import"./index-CdAIPXDT.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-F24yg7YK.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DIJ_pTh8.js";import"./ProofRedraw-DtKgzPQi.js";import"./heat-D0didjbR.js";import"./inheritance-qS7xgs47.js";import"./leaf-Dqvap5nD.js";const z=`  vec3 pond(vec2 p,Spell s,float age){
    float t=s.t;
    vec2 uv=vec2(p.x,(p.y-.104)*3.35);
    float r=length(uv);
    vec4 n=dTap(uv*vec2(8.,13.)-vec2(.18*t,.41*t));
    vec4 a=dTap(uv*vec2(19.,41.)+1.56*n.xy+vec2(.06,-.39)*t);
    vec4 f=dTap(uv*vec2(63.,139.)+2.67*a.xy);
    float w=r+.021*(n.z-.47)+.012*(a.z-.5)+.006*(f.z-.5);
    float crossing=age-.07-1.95*w;
    float pulse=strike(crossing,.18,.57);
    float peak=strike(age,.21,.54);
    float l=smoothstep(.23,1.63,age)*s.full;
    float second=mod(t+1.2,3.11)-1.2-.61-2.45*w;
    float push=pulse+.36*l*strike(second,.31,.57);
    float swell=.5+.5*sin(138.*w-7.3*t+3.2*a.y+f.y);
    float edge=dLobe((swell-.92)*8.);
    float glimmer=smoothstep(.44,.86,.54*a.r+.46*f.g);
    float veil=dLobe((w-.139)*11.);
    float focus=dLobe((uv.x+.028*(a.x-.5))*23.);
    vec3 c=(dusk*.46+pool*(.19+.74*n.x))*veil*(.14+.34*edge+.21*f.y+glimmer);
    c+=mix(iris,pool,n.b)*push*(.39+edge+glimmer+1.46*dLobe(crossing*24.));
    c+=(sun+.38*iris)*(peak*1.9+.23+l*.54)*(focus+.15)*(.17+glimmer+edge*glimmer)*dLobe(r*3.17);
    c+=star*glimmer*glimmer*(focus+.36*veil)*1.84;
    c+=iris*dSpot(uv*5.)*(.22+.32*l);
    return c*dFall(.115,.165,p.y);
  }`,A=`    float h=sat((y-.127)/.786);
    float path=.207*pow(max(.0001,sin(h*3.14159)),.64)+.012;
    float side=x<0.?-1.:1.;
    float along=a-.486*h;
    float front=strike(along,.079,.77);
    float catchLight=strike(a-.502,.155,1.06)*(.29+.34*s.full+.37*s.high);
    float move=t+.86*(1.-exp2(-max(.0,a)*4.));
    vec2 q=vec2(x,y-.887);
    vec2 uv0=vec2(abs(x)-path,y);
    vec4 fog=inkCloud(vec2(x*8.,y*5.)-vec2(.14,.42)*move);
    vec4 ridge=dTap(uv0*vec2(16.,5.3)+1.87*fog.yw+vec2(.37*side,-.81)*move);
    vec4 plumes=dTap(uv0*vec2(37.,12.)+2.46*ridge.gb-vec2(0.,move*1.51));
    float strand=.49*fog.g+.29*ridge.b+.22*plumes.y;
    float u=uv0.x+.098*(strand-.5)+.027*sin(13.*y+3.7*side-.84*t);
    float lace=dLobe(u*20.)*(.37+.46*ridge.b+.33*plumes.g);
    float ray=dLobe((u+.013*(plumes.g-.5))*142.);
    float source=dSpot((p-vec2(.0,.137))*vec2(8.,12.));
    float arch=dSpot(q*vec2(4.6,8.9));
    vec3 gas=mix(dusk,pool,smoothstep(.22,.86,fog.z));
    vec3 c=vec3(.009,.004,.022)+gas*fog.z*fog.z*(.23+.39*arch+.28*lace);
    float ready=smoothstep(-1.01,-.21,a);
    c+=iris*source*(.22+.39*ready+.14*wake);
    c+=mix(iris,star,first)*source*first*2.26;
    c+=sun*glint((p-vec2(.0,.162))*vec2(1.,2.),.065)*(.12+1.16*first);
    float wall=smoothstep(.123,.198,y)*dFall(.86,1.025,y);
    c+=(gas+iris*.38)*(lace+.31*ray)*wall*(.096+.47*wake+front*(.34+.25*s.full+s.high*.75));
    c+=(star*1.1+iris*1.08)*front*wall*(ray*.69+lace*strand*.54)*(.46*s.full+.54*s.high);
    c+=pool*dLobe((u-.064)*37.)*front*wall*plumes.g*s.high;
    c+=drift(p,vec2(.012,.064),t,mix(pool,star,.8),(.15+.28*s.full+front)*(.42+lace));`,S=(o,a)=>`  float bell(float d){return exp2(-d*d);}
  float fireAt(){return mix(${o},${a},step(2.5,uTier));}
  float appear(){
    return smoothstep(.05,.37,uAge)*(1.-(1.-step(2.5,uTier))*smoothstep(1.75,2.30,uAge));
  }`,j=`  attribute vec4 aBud;
  varying vec4 vRelief,vLight;
  varying vec3 vVein;
  void main(){
    float t=uAge,age=t-fireAt(),h=position.y,u=position.x;
    float theta=aBud.x,layer=aBud.y,k=aBud.z,j=abs(aBud.w);
    float s=step(2.5,uTier),big=step(3.5,uTier);
    float whorl=t*(1.28-.30*s)-.103*layer+.035*sin(6.*k);
    float open=smoothstep(.06+.11*layer,.82,whorl+.19*j);
    float pinch=bell((age+.12)*6.3);
    float spread=.18+.18*layer+(.52+.47*layer)*open-.19*pinch;
    float scatter=max(.0,age-.013*k);
    float fly=1.-exp2(-scatter*6.);
    float length0=(.081+.048*layer+.018*k)*(.7+.17*s+.13*big);
    float blade=length0*h;
    float turn=theta+.125*open+(.13+.23*j)*fly;
    float width=.034*(.74+.34*k+.27*layer)*sqrt(max(0.,sin(h*3.14159)))*(1.22-.37*h);
    float curl=(.13+.36*j)*h*h+spread-.17+.34*fly;
    float side=width*u;
    float ridge=.005*sin(3.14159*h)*(1.-abs(u));
    float cup=.014*u*u*sin(3.14159*h)-ridge+.004*u*h;
    float rise=blade*cos(curl*.64+.36*spread)+cup*sin(curl);
    float radius=.006+blade*sin(curl*.64+.36*spread)-cup*cos(curl);
    vec2 xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*vec2(radius,side);
    xz+=fly*vec2(.026*cos(turn),.015*sin(turn));
    // The same tilt is used for the reflection and the light on the pool.
    vec2 p=vec2(.5*uAspect+xz.x,.103+rise*.89+.288*xz.y+.023*fly);
    float alpha=appear();
    if(aBud.w<.0){
      float depth=max(.0,p.y-.103);
      p.y=.103-depth*.81+.0035*sin(66.*p.x+4.*t+41.*depth);
      p.x+=depth*.078*sin(117.*depth-3.2*t);
      alpha*=-.53*(1.-smoothstep(.018,.098,depth));
    }
    vRelief=vec4(u,h,layer,k);
    vLight=vec4(cos(turn),sin(turn),curl,age);
    vVein=vec3(alpha,j,open);
    gl_Position=projectField(p/vec2(uAspect,1.));
  }`,L=`  uniform sampler2D uNoise;
  varying vec4 vRelief,vLight;
  varying vec3 vVein;
  float lobe(float x){return exp2(-x*x);}
  void main(){
    float u=vRelief.x,h=vRelief.y,l=vRelief.z,k=vRelief.w;
    float age=vLight.w,side=vLight.x,z=vLight.y,j=vVein.y;
    float r=abs(u);
    float vein=11.*u+.93*sin(3.6*h+u)+.65*h;
    vec2 grain=vec2(vein,h*3.)+73.*k;
    vec3 f=texture2D(uNoise,grain/256.).rgb;
    vec3 g=texture2D(uNoise,grain*3.4/256.).rgb;
    float fold=.53*u+.17*side+.08*sin(vein*2.7)+.23*(vLight.z-1.4);
    float highlight=lobe((fold+.19)*5.)*smoothstep(.12,.84,h);
    float inner=lobe((fold-.45)*8.);
    float edge=smoothstep(.68,1.,r)+.6*smoothstep(.83,1.,h);
    float sheen=highlight*(.29+.7*f.x+.63*g.r)+.3*inner;
    vec3 ink=vec3(.009,.006,.028);
    vec3 blue=mix(vec3(.126,.056,.346),vec3(.026,.29,.42),.5+.5*side);
    vec3 c=ink+blue*(sheen+.43*h+.48*edge)*(.79+.21*z);
    c+=vec3(.146,.034,.24)*(.38+.63*h)*g.r;
    c+=vec3(.275,.352,.61)*(.68*edge*edge+.33*inner*g.r+.23*lobe(34.*u));
    c*=.44+.72*h+.12*f.b;
    float e=(1.-h)*.35+.092*j+.043*(f.x-.5)+.049*(g.y-.5)+.064*(1.-r);
    float scorch=age-e;
    float glow=lobe((age+.12)*6.);
    c+=vec3(.82,.206,.98)*glow*(.13+.48*edge+.16*f.g);
    c+=vec3(1.5,.75,.25)*lobe(scorch*16.)*(.26+.68*f.r+.38*g.b);
    c+=vec3(.95,.84,.71)*lobe(scorch*38.);
    float fade=(1.-smoothstep(-.035,.046,scorch))*abs(vVein.x);
    if(vVein.x<0.){
      c*=vec3(.54,.52,.81);
      fade*=.61+.28*sin(gl_FragCoord.y*.84+.3*f.r);
    }
    gl_FragColor=vec4(c/(1.+.27*max(c.b,c.r)),fade);
  }`,T=`  attribute vec4 aSeed;
  varying vec4 vGrain;
  varying vec2 vStreak;
  void main(){
    float t=uAge,k=aSeed.x,j=aSeed.y,hand=aSeed.z,band=aSeed.w;
    float age=t-fireAt(),s=step(2.5,uTier),big=step(3.5,uTier);
    float shoot=step(.24,band);
    float a=age-.24*j;
    float flight=max(.0,a);
    float radial=.012+.079*j;
    float x=hand*(radial+(.059+.198*k)*(1.-exp2(-flight*(3.1+2.*k))));
    float y=.137+.03*k+(.23+.643*j+.192*k)*flight-.318*flight*flight;
    float alpha=smoothstep(-.115,.039,a)*(1.-smoothstep(.41+k*.42,1.19+.83*j,a));
    float size=.0022+.0042*k*k;
    float angle=-hand*(1.19-.84*j)*exp2(-3.*flight);
    float stretch=1.+2.8*bell(flight*3.3);
    if(shoot<.5){
      // A few anthers are present before the sacrifice. Their afterglow
      // becomes the drifting, sparse embers in the inspection state.
      float z=mod(age+4.*k+1.76,4.);
      float flare=bell((age+.08)*5.);
      x=hand*((.009+.025*j)*k+.2*smoothstep(.08,1.83,z)*j);
      y=.145+.031*k+.069*z+.03*sin(6.2*j+z);
      x+=.019*sin(3.*z+22.*j);
      float echo=smoothstep(.0,.54,z)*(1.-smoothstep(2.71,4.,z));
      float move=smoothstep(-.04,1.39,age);
      x=mix((k-.5)*.058,x,move);
      y=mix(.151+.021*j+.018*flare,y,move);
      alpha=mix(.65+.26*flare,s*echo,move)*(.82+.18*sin(5.*t+26.*k));
      stretch=1.;size*=.92+.76*flare;
    }
    vStreak=position.xy;
    vGrain=vec4(k,j,alpha*appear(),big);
    vec2 q=position.xy*size*vec2(1.,stretch);
    vec2 p=vec2(x+.5*uAspect,y)+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;
    gl_Position=alpha<.001?vec4(3.,3.,0.,1.):projectField(p/vec2(uAspect,1.));
  }`,F=`  varying vec4 vGrain;
  varying vec2 vStreak;
  void main(){
    float d=dot(vStreak,vStreak);
    vec3 c=mix(vec3(.53,.43,1.),vec3(1.,.647,.152),smoothstep(.17,.39,vGrain.y));
    gl_FragColor=vec4(c+vec3(.27,.29,.45)*exp2(-14.*d),
      (exp2(-10.*d)+.32*exp2(-3.6*d))*vGrain.z);
  }`;function $(o,a,t){const i=new v,r=new v,n=[],p=[],c=[],h=[];for(let e=0;e<=18;e++)for(let s=0;s<=12;s++){const l=n.length/3;n.push(s/6-1,e/18,0),s<12&&e<18&&p.push(l,l+1,l+13,l+13,l+1,l+14)}for(let e=0;e<a.length;e++){const s=a[e];for(let l=0;l<s;l++)c.push([Math.PI*2*l/s+.46*e+.09*o(),e/Math.max(1,a.length-1),o(),o()])}c.sort((e,s)=>Math.sin(s[0])*(.34+s[1])-Math.sin(e[0])*(.34+e[1])),i.setAttribute("position",new u(n,3)),i.setAttribute("aBud",new g(new Float32Array([...c.map(e=>[e[0],e[1],e[2],-e[3]]),...c].flat()),4)),i.setIndex(p),r.setAttribute("position",new u([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]);for(let e=0;e<t;e++)h.push(o(),o(),e%2?1:-1,o());return r.setAttribute("aSeed",new g(new Float32Array(h),4)),{petals:i,dust:r}}const m=`
  uniform float uAge,uTier,uAspect;
  ${w}
${S(".854","1.218")}
`,B=`
  ${m}
${j}
`,C=`
${L}
`,q=`
  ${m}
${T}
`,G=`
${F}
`;function V(o){let a=24819;const t=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,{petals:i,dust:r}=$(t,[5,7,9],212);return[d(o,i,B,C,-1.89),d(o,r,q,G,-1.72)]}const R=`
  ${k}
  const vec3 dusk=vec3(.321,.061,.62),iris=vec3(.357,.252,1.16);
  const vec3 pool=vec3(.022,.506,.692),sun=vec3(1.31,.693,.207);
  const vec3 star=vec3(1.29,1.11,.842);
${z}
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(6.22);
    float t=s.t,a=t-mix(.854,1.218,s.full);
    float first=strike(a,.26,.43),wake=smoothstep(.05,1.45,a)*s.full;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=p.x,y=p.y;
${A}
    if(y<.17)c+=pond(p,s,a);
    // The last of the nectar divides into three points of light in
    // a single indigo cloud. The wake rolls in the same sense as the burst.
    if(y>.51){
      float emerge=smoothstep(.51,.816,y);
      vec2 b=spin2(-.22-.283*move)*q;
      vec4 curl=inkCloud(b*11.+1.23*fog.yw);
      vec4 fine=dTap(b*41.+1.91*curl.zw);
      float arm=length(q*vec2(1.,1.5))-.14+.13*(curl.r-.52)+.047*(fine.r-.5);
      float si=dLobe(arm*21.)*(.18+curl.g+.59*fine.g);
      float sky=emerge*(.084+.48*wake+1.04*catchLight);
      c+=mix(dusk,pool,curl.z)*si*sky*(.33+.45*s.high);
      c+=iris*sky*arch*(.08+.25*curl.y);
      c+=star*arch*catchLight*.33;
      for(int i=0;i<3;i++){
        float k=float(i)-1.;
        float strength=i==1?1.:.32*s.full+.68*s.high;
        vec2 pos=vec2(.119*k,.025-.028*abs(k)+.022*k);
        pos+=vec2(.024*sin(1.32*t+2.18*k),.014*cos(1.56*t+2.08*k));
        vec2 d=q-pos*smoothstep(.31,1.17,a);
        float flare=strike(a-.53-.092*k,.09,.62);
        float wink=.39+.56*dLobe(1.67*sin(.81*t+1.9*k));
        float energy=emerge*strength*(wink*wake+flare);
        c+=(star*glint(d,.010+.015*flare)+sun*.39*dSpot(d*35.)+iris*.26*dSpot(d*17.))*energy;
      }
      c+=motes(b*32.,1.,.56,move*2.7)*sky*(si+.41)*star;
    }
    float shadow=dSpot((p-vec2(0.,.098))*vec2(9.2,38.));
    return c*(1.-.84*shadow*dFall(.04,.58,a));
  }
`;class se extends b{constructor(){super(R,"relic");f(this,"petals");f(this,"pollen");[this.petals,this.pollen]=V(this.root.material.uniforms),this.root.add(this.petals,this.pollen)}trigger(t){super.trigger(t),this.petals.visible=this.pollen.visible=t>1,this.petals.geometry.instanceCount=t>1?42:0,this.pollen.geometry.instanceCount=[0,0,44,118,212][t]}update(t){super.update(t),this.petals.visible=this.root.visible&&t.age<(t.level===2?1.55:1.93)}clear(){super.clear(),this.petals.visible=this.pollen.visible=!1,this.petals.geometry.instanceCount=this.pollen.geometry.instanceCount=0}dispose(){super.dispose();for(const t of[this.petals,this.pollen])t.material.dispose(),t.geometry.dispose()}}export{se as LotusField,R as lotus};
