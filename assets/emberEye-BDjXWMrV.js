import{w as a}from"./optics-Do5rthWM.js";import{f as o}from"./heat-D0didjbR.js";import{i as l}from"./ink-CA2BgJmN.js";import{t as s}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const r=`  struct Beast{
    float t;float e;float full;float high;float k;
    float smoulder;float underglow;float reflex;float look;
    float wake;float flare;float tail;float heat;float rise;float open;
  };
  const vec3 jade=vec3(.143,.719,.359);
  const vec3 amber=vec3(1.18,.521,.104);
  const vec3 blood=vec3(.962,.083,.016);
  Beast breath(Passage s){
    Beast b;
    b.t=s.t;b.e=s.event;b.full=s.full;b.high=s.high;b.k=s.seed;
    float e=b.e;
    float first=dFall(2.31,3.73,s.t);
    b.wake=s.weight*pulse3(e+.21,.48,.74);
    b.flare=s.weight*pulse3(e-.108,.331,.693);
    b.tail=s.weight*pulse3(e-.417,.39,1.31);
    b.rise=.5+.28*sin(2.07*s.t+.8*s.seed)+.22*sin(1.22*s.t+1.8);
    b.heat=.103+.066*b.full+.053*b.high+.144*b.rise+.88*b.flare+.44*b.tail;
    float lid=.42+.26*b.full+.088*b.high+.067*b.rise;
    float slit=smoothstep(-.483,.008,e);
    b.open=mix(lid,.08+slit*(lid-.08),first)+.224*b.wake+.074*b.flare;
    b.open-=.319*(1.-first)*pulse3(e+.61,.323,.29);
    // After the crest, a hot pocket travels under the scales. The heaviest
    // part of the smoulder crosses the lower iris before the slit reacts.
    b.smoulder=0.;b.underglow=0.;b.reflex=0.;b.look=0.;
    if(s.high>.5 && s.t>1.7){
      float cycle=4.94+fract(3.81*uSeed);
      float dt=mod(s.t-1.7,cycle);
      float side=sin(s.t*.47+.31*b.k);
      float coals=dt-.18*side;
      b.smoulder=pulse3(coals-1.08,.873,1.6);
      // Vary the crossing on subsequent cycles while the coal is dark.
      float lane=cos((s.t-1.7-dt)*.534);
      b.look=lane*(-.161+.331*smoothstep(.12,2.46,coals));
      b.underglow=pulse3(coals-1.39,.89,1.42);
      b.reflex=pulse3(coals-1.67,.51,1.24);
      b.open+=.154*b.smoulder-.114*b.reflex;
    }
    return b;
  }`,i=`  // Scutes have fixed registration. Only the exposed depth of the join,
  // grazing highlights and pressure under the surface change with a breath.
  vec3 scutes(vec2 p,Beast b,float light,float size,float coal){
    vec2 m=p/size;
    vec4 warp=dTap(.48*m+b.k);
    vec4 n=dTap(m*1.69+1.17*warp.zx);
    vec4 f=dTap(m*5.73+1.26*n.yz);
    vec4 grain=dTap(m*16.31+f.gb+.78*n.ra);
    vec2 q=m+vec2(.63,.57)*(warp.xy-.5)+.092*(n.xy-.5)+.039*(f.rb-.5);
    q.x+=.26*sin(.88*m.y+1.3*warp.w);
    q.y-=.36*abs(m.x);
    // The nearest two faces give a narrow irregular channel. The ridge
    // is attached to the plate, not the screen or the flame texture.
    vec2 id=floor(q);
    vec2 st=fract(q);
    float d1=6.,d2=6.,tint=.0;
    vec2 local=vec2(.0);
    for(int j=-1;j<=1;j++){
      for(int i=-1;i<=1;i++){
        vec2 cell=vec2(float(i),float(j));
        vec4 a=texture2D(uNoise,(id+cell+.5)/256.);
        vec2 h=st-cell-.5-.62*(a.rg-.5);
        h.y+=.39*abs(h.x);
        float d=dot(h,h)+.28*abs(h.x*h.y);
        if(d<d1){d2=d1;d1=d;local=h;tint=a.w;}
        else d2=min(d2,d);
      }
    }
    float edge=d2-d1;
    float split=dFall(.0,.114,edge);
    float spine=dLobe((local.x+.083*local.y+.081*(n.y-.5))*11.);
    float face=smoothstep(-.042,.036,local.x+.061*local.y);
    float wear=.15+.26*n.z+.33*f.g+.26*grain.x;
    float bevel=dLobe((edge-.151)*14.)*smoothstep(-.34,.48,local.y);
    float view=.18+.82*smoothstep(-.24,.52,local.y+.21*face);
    vec3 stone=mix(vec3(.015,.026,.039),vec3(.072,.244,.166),.61*warp.x+.39*tint);
    stone*=wear*(.43+.71*face+.45*spine)*(.43+.91*view);
    stone+=jade*(.31*bevel+.112*spine+.094*view)*wear*light;
    stone*=.31+.69*light;
    float seam=split*(.25+.74*wear);
    float heat=coal*(.27+.96*warp.z);
    stone+=brFlame(heat*seam*(.31+.85*n.a))*(.42+.58*light);
    stone+=blood*heat*heat*wear*(.073+.49*bevel+.12*view);
    return stone;
  }`,c=`  // Radius and direction travel separately. No angular wrap in the fibres.
  vec3 eye(vec2 p,Beast b){
    float pupil=.124+.126*b.rise-.168*b.flare+.093*b.wake;
    pupil=max(.049,pupil*(1.-.585*b.reflex)+.036*b.smoulder*(1.-b.reflex));
    vec2 st=p*vec2(.882,.936);
    st.x+=.053*sin(.97*b.t+.83*sin(1.9*b.t)+b.k)+.079*b.wake*sin(b.k);
    st.x-=b.underglow*b.look*1.73;
    st.y+=.134*b.underglow;
    st.y+=.046-.043*b.wake+.032*sin(1.51*b.t+.6);
    float r=max(.0003,length(st));
    vec2 dir=st/r;
    float cut=abs(st.x)/pupil+1.11*st.y*st.y;
    float rim=1.-smoothstep(.88,1.06,r);
    float iris=smoothstep(.912,1.1,cut)*rim;
    float lens=r+.039*(1.-r)*b.flare;
    vec4 weave=dTap(8.1*dir+vec2(lens*5.7,b.k));
    vec4 silk=dTap(28.2*dir+1.11*weave.rg+lens*6.);
    vec4 thread=dTap(71.*dir+silk.zx*.86+vec2(b.k,8.2*lens));
    float fibres=.42*weave.z+.35*silk.r+.23*thread.y;
    float flare=dLobe((lens-.61-.052*weave.b)*7.);
    float inner=dLobe((cut-1.17)*3.2);
    float fire=sat(.13+.9*inner+.42*dLobe(r*1.92)+.26*b.flare-.37*st.y);
    vec3 color=mix(vec3(.041,.576,.279),vec3(.692,.964,.173),sat(.47*flare+.61*weave.r-.17*st.y));
    color=mix(color,amber,fire);
    color*=.18+.68*smoothstep(.22,.771,fibres)+.24*thread.x+.32*inner;
    color*=.12+.96*dLobe((lens-.51)*2.83);
    color+=amber*(.19+.76*b.flare)*inner*(.31+.69*weave.y);
    color+=jade*dLobe((lens-.944)*29.)*(.14+.46*silk.a);
    vec3 sclera=vec3(.022,.039,.025)+vec3(.151,.092,.033)*weave.x*(.36+.64*silk.a);
    sclera*=dFall(.91,1.68,r);
    vec3 c=mix(mix(vec3(.002,.005,.007),sclera,smoothstep(.941,1.104,r)),color,iris);
    // Flame reflection foreshortens towards the lower corneal rim.
    vec2 reflectUV=vec2(p.x*2.47,(p.y+.62-.159*p.x*p.x)*7.1-b.t*2.);
    vec4 live=inkCloud(reflectUV+vec2(b.k,.0));
    float arc=dLobe((p.y+.621-.174*p.x*p.x+.116*(live.w-.5))*11.);
    c+=brFlame(b.heat*(.23+.89*live.x))*arc*(.38+.55*b.high)*rim;
    float catchLight=dLobe((p.x-b.look*3.17)*1.26)*b.underglow;
    float reflected=dLobe((p.y+.407-.114*p.x*p.x+.128*(live.z-.5))*9.7);
    float light=catchLight*(.4+.78*live.x)*rim;
    c+=light*(vec3(.969,.403,.074)*reflected+
       amber*dLobe((p.y+.41)*3.2)*(.16+.48*fibres)*iris);
    float gleam=dSpot((p-vec2(-.285,.263))*vec2(6.9,14.4));
    float pin=dSpot((p-vec2(-.094,.224))*29.);
    c+=vec3(.873,1.,.956)*(gleam+.64*pin)*(.58+.78*b.wake+.46*b.full);
    c+=vec3(.28,.501,.459)*dSpot((p-vec2(-.224,.29))*vec2(2.94,7.8))*.47;
    return c;
  }`,f=`  vec3 gaze(vec2 p,Beast b){
    float scale=.073+.011*b.full+.008*b.high;
    vec2 v=vec2(p.x,p.y-.886);
    vec2 q=v/scale;
    vec4 n=dTap(v*19.+b.k);
    float x=q.x;
    float slope=.063*x*x-.035;
    float arch=max(.0,1.-x*x*.317);
    arch=mix(arch,sqrt(arch),.43);
    float y=q.y-slope+.044*(n.r-.5);
    float lid=(y<.0?.668:.841)*arch*b.open;
    float line=lid-abs(y)-.086*max(.0,abs(x)-1.34);
    float exposure=dLobe((abs(x)-.934)*1.43);
    vec2 shell=vec2(v.x,abs(y)*scale-.041*arch-.012*b.open);
    vec3 skin=scutes(shell,b,.42+.81*exposure,.027,.33*b.heat*exposure);
    float fold=dLobe((line+.13)*13.);
    float lower=smoothstep(.0,.3,-y);
    skin+=vec3(.147,.247,.138)*fold*(.26+.71*exposure)*n.x;
    skin+=amber*(.06+.23*lower)*b.heat*dLobe((line+.028)*23.)*(.37+.63*n.g);
    float rimHeat=dLobe((q.x-b.look*3.1)*1.17)*b.underglow;
    skin+=amber*.61*rimHeat*fold*lower;
    float mask=dFall(1.31,2.06,abs(x));
    float lip=dLobe((line+.054)*18.)*mask;
    skin*=1.-.56*mask*dLobe((line+.196)*6.9);
    skin+=lip*mix(jade,amber,.26+.57*lower)*(.21+.34*b.heat)*(.37+.63*n.y);
    if(line<-.032||abs(x)>1.78)return skin;
    vec3 pupil=eye(q,b)*(.08+.92*smoothstep(-.017,.258,line));
    return mix(skin,pupil,smoothstep(-.027,.016,line));
  }`,b=`  vec3 hearth(vec2 p,Beast b){
    float e=b.e;
    float x=p.x;
    float y=p.y;
    float sweep=uB==2.?x*1.56:uB==14.?smoothstep(-.035,.084,x)*.241:.0;
    float shove=pulse3(e-.062-sweep,.276,.58);
    float force=b.heat*(.54+.58*shove);
    float height=.126+.29*abs(x)+.036*sin(x*15.+b.k);
    float h=y-height;
    float spread=smoothstep(.04,.219,abs(x));
    float lift=.34+.54*b.high;
    float phase=b.t*(1.06+.22*b.full);
    vec2 air=vec2(14.6*x+1.41*h,h*6.6-phase*1.39);
    vec4 curl=dTap(air*.77+b.k);
    air.x+=.93*(curl.g-.5)+.36*sin(h*14.1+x*19.5-phase*1.62);
    vec4 a=inkCloud(air+vec2(b.k,.0));
    vec4 f=dTap(air*3.04+2.1*a.ba);
    vec4 n=dTap(air*7.74+1.13*f.gr+vec2(.0,-phase*.38));
    float source=.32+.67*spread+.29*dLobe(x*12.);
    float scale=.037+.173*source*b.heat*lift;
    float billow=.54*a.x+.26*f.w+.20*n.x;
    float core=sat(.73+1.94*(billow-.486)-max(.0,h)/scale);
    float tip=smoothstep(.01,.44,core);
    float fog=dSoft(h*6.8);
    vec3 hot=brFlame(core*(.69+.397*force))*tip;
    hot+=brFlame(core*.78)*dLobe((f.z-.51)*12.)*smoothstep(.0,.08,h)*b.flare;
    hot+=blood*fog*(.21+.42*source)*force;
    hot+=amber*dLobe(h*29.)*(.11+.23*force)*a.z;
    float split=h+.048*(a.r-.5)+.019*(f.x-.5);
    // The heat follows the existing plate joints. No displacement of the
    // silhouette and no second fire wave during inspection.
    float pocket=dLobe((x-b.look+.025*(a.r-.5))*8.6)*b.smoulder;
    hot+=blood*pocket*(.8+.35*n.x)*dLobe((h-.003)*23.);
    if(split<.047){
      vec2 plate=vec2(p.x,h-.017*b.rise-.02*b.wake);
      float soak=.16*b.smoulder+.86*pocket;
      float heat=soak*(.87+.42*f.x)*dLobe((h+.046)*10.1);
      vec3 scales=scutes(plate,b,.68+force+.41*heat,.043,force*1.14+2.62*heat);
      hot=mix(scales,hot,smoothstep(-.063,.042,split));
    }
    return hot;
  }`,h=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();Beast b=breath(s);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    if(uSeed>.5)p.x=-p.x;
    float y=p.y;
    float heat=.36+.59*b.heat;
    vec3 c=vec3(.009,.006,.013);
`,n=`    if(y<.84)c+=hearth(p,b)*dFall(.531,.811,y);
    if(y>.561)c=mix(c,gaze(p,b),smoothstep(.568,.786,y));
    float breathLight=heat*heat;
    float side=smoothstep(.276,.519,abs(uv.x-.5));
`,p=`    if(y>.278){
      vec4 cloud=inkCloud(vec2(p.x*6.9+.27*sin(4.*y-b.t),y*3.86-b.t*.7)+b.k);
      float veil=cloud.r*cloud.r*side*dLobe((y-.52)*3.94);
      float warmth=b.smoulder*side*dLobe((y-.28)*4.2);
      c+=vec3(.322,.119,.052)*veil*(heat+warmth);
    }
    vec2 ember=p-vec2(.023,.218)*b.t;
    ember.x+=.036*sin(6.1*y-1.02*b.t);
    float ash=dDust(ember,29.,b.t,.084);
    if(b.full>.0)ash+=.68*dDust(ember*vec2(1.53,.77),47.,b.t,.065);
    c+=mix(blood,amber,.73)*ash*breathLight*(.46+.6*b.high)*dFall(.427,.879,y);
    return c*(.66+.22*b.full+.12*b.high);
  }
`,d={waterOptics:a,flameSpectrum:o,inkVapour:l,triadMotion:s,breathingState:r,scalePressure:i,irisSurface:c,pupilResponse:f,thermalReflection:b,contactPlane:h,thermalRise:n,eyeResponse:p};function v(t={}){const e={...d,...t};return`
  ${e.waterOptics}
  ${e.flameSpectrum}
  ${e.inkVapour}
  ${e.triadMotion}
${e.breathingState}
${e.scalePressure}
${e.irisSurface}
${e.pupilResponse}
${e.thermalReflection}
${e.contactPlane}${e.thermalRise}${e.eyeResponse}`}const y=v();export{y as emberEye};
