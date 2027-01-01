import{w as e}from"./optics-Do5rthWM.js";import{i as t}from"./ink-CA2BgJmN.js";import{f as a}from"./heat-D0didjbR.js";import{huntTime as o}from"./pack-Bds8NQVn.js";import"./three-BEmFrNu2.js";const f=e+t+a+o+`
  const vec3 night=vec3(.006,.006,.011);
  const vec3 malachite=vec3(.107,.452,.276);
  const vec3 ember=vec3(.98,.125,.027);
  const vec3 honey=vec3(1.22,.628,.142);
  struct Hunt{
    float t;float e;float k;float high;float full;
    float wake;float shock;float flare;float blink;float breath;
    float pupil;float aperture;vec2 gaze;
  };
  float accent(float e,float t,float lead,float tail){
    return smoothstep(t-lead,t,e)*dFall(t,t+tail,e);
  }
  Hunt readHunt(){
    Hunt b;
    float t=huntAge();
    float e=mod(t,interval());
    float first=1.-step(interval(),t);
    float amp=.58+.42*first;
    b.t=t;b.e=e;b.k=uSeed*41.;
    b.high=step(3.5,uTier);b.full=step(2.5,uTier);
    b.breath=.5+.5*sin(2.14*t+uSeed*5.7);
    float rise=smoothstep(1.405,1.604,e);
    b.wake=rise*dFall(5.76,6.96,e);
    b.shock=amp*accent(e,1.586,.211,.57);
    b.flare=amp*accent(e,1.756,.279,1.04);
    b.blink=accent(e,4.658,.112,.218);
    float watchful=.714+.109*b.breath+.076*b.high-.082*(1.-b.full);
    b.aperture=b.wake*(watchful+.286*b.shock)*(1.-.935*b.blink);
    float focus=accent(e,1.906,.362,1.104);
    b.pupil=.152+.052*b.breath+.174*b.shock-.121*focus+.072*b.blink;
    float fixation=smoothstep(1.574,1.721,e);
    float glance=smoothstep(2.84,2.99,e)-smoothstep(3.52,3.73,e);
    float scan=smoothstep(4.57,4.72,e)-smoothstep(5.26,5.45,e);
    b.gaze=vec2(.124*(1.-fixation)-.129*glance+.089*scan,-.076*fixation+.066*glance);
    b.gaze+=vec2(.016*sin(1.98*t),.028*sin(1.56*t+b.k));
    return b;
  }
  // Coal underneath the observers. Its glow reaches the lower lid at
  // the same instant it catches on the wet, slightly convex surface.
  vec3 hollow(vec2 p,Hunt b){
    float t=b.t,k=b.k;
    float x=p.x/uAspect,y=p.y;
    float side=abs(x);
    float height=y-.076-.116*x*x+.033*sin(8.*x+.31*t+k);
    vec2 a=vec2(x, height-.062*t);
    a.x+=.05*sin(5.*y-t*.46);
    vec4 vapor=inkCloud(a*vec2(4.1,4.46)+k)-.5;
    vec4 rain=inkCloud(a*vec2(11.,9.6)+2.2*vapor.rg+k+.054*t)-.5;
    float dist=height+.184*vapor.x+.123*rain.y;
    float reach=dLobe(dist*5.6);
    float gloom=smoothstep(.3,.64,side)*dLobe((y-.52)*2.35);
    float cloud=sat(.49+1.4*vapor.z+.62*rain.y);
    float nightfall=1.-.68*accent(b.e,1.367,.33,.34);
    vec3 c=night;
    c+=mix(malachite,vec3(.27,.377,.131),cloud)*nightfall*
       (.036+.22*cloud*cloud)*(.78*reach+gloom+.63*dLobe((y-.844)*7.));
    float heat=.079+.028*b.breath+b.wake*(.162+.085*b.full+.058*b.high)+b.flare*.285;
    float base=reach*(.12+cloud*.62);
    c+=vec3(.321,.03,.012)*base*nightfall*(.47+b.wake);
    if(y<.53){
      vec4 f=dTap(a*vec2(24.,19.)+k+4.25*rain.yz);
      vec4 j=dTap(a*vec2(59.,37.)+f.wy*2.77+k-.18*t);
      float ribbon=dist+.046*(f.r-.5)+.016*(j.r-.5);
      float crest=dLobe(ribbon*53.);
      float vapour=dLobe(dist*15.);
      float soot=sat(.14+.34*cloud+.56*f.x+.512*vapor.z+.21*j.y);
      float body=.14*base+.34*vapour+.26*crest+.25*dLobe((ribbon+.054)*23.);
      float coal=dLobe((ribbon+.017)*177.)*(.13+.64*j.x);
      c+=brFlame((body+coal)*soot*heat)*dFall(.368,.523,y);
      c+=ember*dLobe(dist*8.6)*.16*heat*soot;
    }
    vec2 ashes=vec2(p.x+.013*sin(7.*y-t*.52),p.y-.044*t);
    c+=honey*dDust(ashes,33.,t,.083)*(.153+.4*b.full)*(.18+.74*reach)*(.44+.86*b.wake);
    return c;
  }
  // The iris follows the gaze. Its fibres are sampled in unit-vector
  // coordinates to keep the weave continuous around the pupil.
  vec3 lens(vec2 q,Hunt b){
    vec2 a=q-b.gaze;
    a+=.053*a*dot(a,a);
    float r=max(.0002,length(a));
    vec2 d=a/r;
    float slit=abs(a.x)/max(.052,b.pupil)+.933*a.y*a.y;
    // Wide strokes follow the iris, fine flecks sit in the tissue.
    // Keep the innermost fibres below the angular sampling limit.
    vec4 tissue=inkCloud(a*vec2(8.,9.)+b.k);
    vec4 tuft=dTap(8.4*d+b.k+vec2(3.,-4.)*r+.69*tissue.xz);
    vec4 fur=dTap(21.3*d+.88*tuft.zy+vec2(-6.,3.)*r);
    vec4 thread=dTap(43.*d+1.14*fur.yw+vec2(9.,12.)*r+b.k);
    vec4 point=dTap(a*45.+1.8*tissue.wy+b.k);
    float striae=.39*tuft.r+.32*fur.x+.144*tissue.z+.146*mix(tissue.g,thread.z,smoothstep(.25,.68,r));
    float fibre=smoothstep(.188,.789,striae);
    float root=dLobe((slit-1.22)*3.81);
    float inner=dLobe((r-.344-.28*tuft.w)*4.5);
    float outer=dLobe((r-.806+.097*fur.x)*9.);
    float nest=smoothstep(.4,.88,r+.221*(tuft.b-.5));
    float grain=.36+.42*point.x+.62*tissue.b;
    float hot=sat(.087+.34*inner+.34*root+.23*b.shock-.386*a.y+.34*(fur.b-.5));
    vec3 tones=mix(vec3(.221,.044,.009),honey,hot);
    tones=mix(tones,vec3(.163,.464,.241),nest*.87);
    float filigree=dLobe((fur.r+.4*tuft.y-.65)*17.)*inner;
    float rings=dLobe((r-.439+.16*tuft.z+.14*fur.b)*32.);
    vec3 c=tones*(.14+1.045*fibre)*grain;
    c+=vec3(1.,.74,.27)*(.37*filigree+.33*rings)*tuft.x;
    c+=vec3(1.,.41,.075)*root*(.24+.72*fur.g);
    c+=vec3(.437,.723,.153)*outer*(.13+.46*tuft.z)*fibre;
    c+=vec3(.85,.183,.019)*fibre*inner*(.16+.29*b.flare);
    float pupil=smoothstep(.906,1.098,slit);
    c=mix(vec3(.002,.004,.006),c,pupil);
    vec3 far=mix(vec3(.043,.008,.004),vec3(.092,.162,.037),tissue.r)*(.42+.69*fur.w);
    c=mix(far,c,dFall(.924,1.023,r));
    c*=.226+.774*dLobe(r*.93);
    // Specular highlights stay on the cornea during the saccade.
    float curve=q.y+.465-.282*q.x*q.x;
    vec4 refl=inkCloud(vec2(q.x*4.2,curve*11.-b.t*1.42)+b.k);
    float lip=dLobe((curve+.188*(refl.g-.51))*16.);
    c+=brFlame(lip*(.157+.46*refl.r)*(.29+.42*b.flare))*dFall(.67,1.33,r);
    c+=ember*.132*dLobe(curve*4.1)*(.57+b.breath);
    vec2 gl=q-vec2(-.29,.115+.048*b.breath);
    c+=vec3(.77,.916,.842)*(.88*dSpot(gl*vec2(11.,18.))+.57*dSpot((gl-vec2(.131,-.052))*31.));
    c+=vec3(.21,.342,.366)*dSpot(gl*vec2(2.29,5.47))*(.66+.62*b.shock);
    return c;
  }
  vec3 sovereign(vec3 c,vec2 p,Hunt b){
    float t=b.t;
    // Keep the apex in the space between the card and the top controls.
    float zoom=.071+.01*b.full+.008*b.high+.006*b.shock;
    vec2 q=vec2(p.x*.46/uAspect,p.y-.861-.003*sin(t*1.75))/zoom;
    q.x*=.978;
    float ax=abs(q.x);
    vec4 rock=inkCloud(q*vec2(1.54,2.61)+b.k);
    float slope=.088*q.x*q.x-.093+.034*(rock.r-.5);
    float h=q.y-slope;
    float arch=max(.0,1.-.273*q.x*q.x);
    float opening=arch*(1.35-.35*arch)*b.aperture;
    float above=step(.0,h);
    float lid=mix(.669,.956,above)*opening;
    float edge=lid-abs(h);
    float flank=dFall(1.66,2.12,ax);
    // Dark ridges bend around the socket. Only the inward lips catch
    // the radiance, leaving the rest of the head implied in the dark.
    vec2 u=vec2(q.x*3.46,edge*5.88);
    u.x+=h*q.x*.76;
    vec4 fold=inkCloud(u+b.k+1.4*rock.zw);
    vec4 grit=dTap(u*4.37+fold.wy*2.77);
    float cut=edge+.154*(fold.x-.5)+.046*(grit.z-.5);
    float ridge=dLobe((cut+.188)*12.)+.42*dLobe((cut+.397)*9.);
    float patina=.46*fold.y+.27*grit.b+.27*rock.x;
    float talus=max(.0,1.75*patina-.518);
    vec3 shell=mix(vec3(.039,.052,.045),malachite,sat(.41+.7*rock.r-.31*grit.x));
    shell*=talus*(.116+.85*ridge+.211*patina);
    shell*=.64+.36*dLobe((ax-1.54)*2.);
    float smoulder=dLobe((edge+.053)*23.)*(.24+.91*patina);
    vec3 rim=mix(ember,honey,1.-above)*smoulder*(.19+.33*b.flare);
    rim+=ember*(.083+.17*b.flare)*ridge*talus;
    float mantle=dLobe((edge+.39)*1.077)*dFall(1.98,2.88,ax);
    vec3 skin=c+flank*rim+shell*mantle;
    float glow=dLobe((edge+.134)*2.71)*dLobe(q.x*.78);
    skin+=ember*glow*(.083+.172*b.flare);
    if(edge>-.04&&ax<1.95){
      vec3 eye=lens(q,b);
      float depth=smoothstep(-.018,.226,edge);
      eye*=.12+.88*depth;
      eye*=.86+.25*b.shock+.071*b.breath;
      skin=mix(skin,eye,smoothstep(-.011,.018,edge)*flank);
    }
    return mix(c,skin,smoothstep(.0,.45,b.wake)*dFall(1.87,2.59,abs(q.y)));
  }
  vec3 renderScene(vec2 uv){
    Hunt b=readHunt();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    if(uSeed>.5)p.x=-p.x;
    vec3 c=hollow(p,b);
    if(p.y>.56&&b.wake>.0001)c=sovereign(c,p,b);
    return c*(.76+.14*b.full+.1*b.high);
  }
`;export{f as watch};
