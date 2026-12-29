import{a as e}from"./air-DCgKqfgS.js";import{f as t}from"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const r=e+t+`
  const vec3 amber=vec3(1.08,.58,.184);
  const vec3 ochre=vec3(.48,.212,.069);
  const vec3 sun=vec3(1.1,.928,.65);

  // A thrust fault has a broken upper lip, a lit set of cut faces and strata
  // exposed along the fault. All three depend on the same displaced edge.
  vec3 crag(vec3 bg,vec2 p,float k,float depth,float load,float light){
    if(p.y>.124)return bg;
    vec2 q=vec2(p.x,k+.32*p.x);
    vec4 wide=dTap(q*14.);
    vec4 chip=dTap(q*66.+wide.zy*.85);
    vec4 grit=dTap(q*193.+chip.xy*.64);
    float line=.104*(wide.x-.52)+.031*(chip.y-.47)+.008*(grit.x-.57);
    float d=p.y-line;
    if(d>.052)return bg;
    vec2 st=vec2(p.x+.26*p.y+k,p.y-.33*p.x+.37*k);
    vec4 face=dTap(st*vec2(30.,7.));
    vec4 broken=dTap(st*vec2(77.,21.)+.91*face.wy);
    vec4 grain=dTap(st*vec2(204.,92.)+1.13*broken.xz);
    float ledge=st.y+(.044*face.r+.012*broken.z+.005*grain.g);
    vec4 bed=dTap(vec2(st.x*20.,ledge*187.));
    float fracture=abs(.63*face.y+.26*broken.w+.11*grain.b-.53);
    float split=dFall(.007,.043,fracture);
    float lit=smoothstep(.24,.81,.54*chip.x+.46*face.b+.67*(broken.x-.5));
    float textureValue=(.41+.73*bed.x+.34*grain.z)*(.47+1.18*face.z);
    float edge=dSoft(d*192.);
    float rim=lit*(.27+.84*broken.w)*(.32+.95*grain.x);
    vec3 stone=mix(vec3(.029,.023,.035),vec3(.235,.121,.057),lit)*textureValue;
    stone+=ochre*(.31*bed.z+.63*rim)*dLobe(d*23.)*(.26+light);
    stone*=1.-split*.71;
    stone+=mix(amber,sun,rim*.67)*edge*(.18+rim)*(.52+light);
    stone+=amber*load*dSoft(66.*fracture)*(.51+grain.g)*dLobe(d*12.);
    stone=mix(stone,vec3(.355,.195,.126)+amber*.23*light,depth);
    return mix(bg,stone,dFall(-.0014,.0014,d))+amber*.13*light*dLobe(d*57.);
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t,k=c.s,dt=c.lapse;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=abs(p.x),a=x/uAspect;
    float hit=envelope(dt,.092,.49);
    float heave=smoothstep(.36,.73,t)-.16*smoothstep(.74,1.06,t);
    float quake=.83*hit+.38*c.next;
    float sunY=summit()+.063;
    float w=p.x+.072;
    float shaft=dLobe((p.x+.07+.13*sin(.63*t+.085*k)+.21*(p.y-.68))*11.)*c.rest;
    vec4 mist=inkCloud(vec2(p.x*5.+k-.14*t,p.y*9.+.09*t));
    vec3 bg=mix(vec3(.015,.013,.022),vec3(.116,.072,.072),p.y);
    vec3 distant=bg;
    if(p.y>.42){
      vec2 sky=vec2(w,p.y-sunY);
      float haze=dLobe(7.6*sky.y);
      vec4 cloud=bank(sky*vec2(4.,11.)+vec2(.18*t,0.),t,k);
      float light=haze*(.54+cloud.g+.33*hit+.14*c.next);
      bg+=mix(vec3(.277,.166,.136),amber,smoothstep(.59,.81,cloud.r))*light;
      bg+=sun*(.74*dSpot(sky*vec2(8.,16.))+.83*dSoft(66.*length(sky)))*light;
      float r=p.y-sunY+.052;
      bg=crag(bg,vec2(p.x,r+.093-1.31*x*x),k+1.7,.61,.0,.34);
      bg=crag(bg,vec2(p.x,r+.14-2.54*x*x-.067*heave),k+4.6,.29,.19*quake,.47+.32*hit+.24*shaft);
      float shade=dTap(vec2((w/(.12+abs(sky.y))+.026*t)*6.,4.+k)).x;
      bg+=amber*.105*shade*dFall(-.15,.005,sky.y)*light;
    }
    bg=mix(distant,bg,smoothstep(.42,.67,p.y));
    // The card drops into a saddle between two opposed ledges.
    float rise=(.104+.088*c.full+.119*c.high)*heave;
    float ground=contact()-.052;
    float y=p.y-ground;
    float cliff=smoothstep(.13,.59,a);
    float flash=.26+.76*quake+.24*c.tail+.29*shaft;
    vec2 wall=vec2(p.x-(smoothstep(-.103,.103,p.x)*.032-.016)*heave,y-.046-(.19+rise)*cliff);
    bg=crag(bg,wall,k+14.,.064,.51*quake,flash);
    if(c.full>.5)
      bg=crag(bg,vec2(p.x+.032*heave,y+.046-(.133+.76*rise)*cliff),k+7.,.0,.71*quake,.69*flash);

    // The front advances in perspective. Uneven bright rock, a rolling
    // curtain of dust and coarser grains all trail the same wave.
    float v=y-.052*cliff;
    float path=length(vec2(p.x*.76,v*1.7));
    float impulse=dt-path*.97;
    float wake=envelope(impulse-.17,.24,.94);
    float burst=envelope(impulse,.082,.28);
    float swell=envelope(c.cycle-.7*path,.42,.94)*c.rest;
    float dust=.0;
    if(v<.40){
      float roll=.91*smoothstep(.59,1.49,t);
      vec4 sheet=bank(vec2(p.x*9.,v*15.-.16*t)-vec2(p.x*2.4,1.)*roll,t,k);
      float mistY=v-.041+.18*(sheet.g-.48);
      dust=dLobe(10.*mistY)*(.16+.97*sheet.r)*(.23+.41*c.full+1.06*wake+.35*swell);
      vec3 powder=mix(ochre,sun,.18+.66*sheet.z);
      bg=mix(bg,powder*(.63+.75*burst+.28*swell),min(.82,dust));
      float ledge=.139+1.03*x*x+.046*heave;
      bg=crag(bg,vec2(p.x,p.y-ledge+.044),k+27.,.0,burst+.46*swell,flash);
      // The fracture follows the stone grain. A short impulse runs away
      // from the contact point, followed by much slower mineral glints.
      vec4 strata=dTap(vec2(p.x*11.+k,p.y*51.));
      vec4 small=dTap(vec2(p.x*49.,p.y*147.)+strata.rg);
      float split=v+.069*abs(p.x)-.008+.073*(strata.y-.53)+.016*(small.z-.46);
      float split2=split+.051*(small.r-.5)+.037*sin(p.x*21.+k);
      float shine=(.13+.57*c.full+.39*c.high)*(.42+.67*small.g);
      float echo=.26+.23*sin(t*2.4-24.*x+k)+.71*swell;
      float surge=1.26*burst+.64*wake+.36*echo;
      float flashWidth=clamp(fwidth(split)*.48,.00091,.004);
      float hot=dSoft(split/flashWidth)+.49*dSoft(split2*417.);
      bg+=amber*dLobe(split*54.)*surge*shine*.89;
      bg+=sun*hot*shine*(.17+surge);
      float line=abs(v+.061*(mist.x-.41)-.024);
      bg+=amber*(.11+.28*wake+.25*swell)*dSoft(29.*line);
      bg+=sun*burst*(.22+.83*sheet.g)*dLobe(8.*v);
    }
    float plumes=dLobe((x-.215)*10.)*(.11+.94*c.tail+.41*c.next);
    bg+=amber*shaft*.094*(.26+mist.g)*dLobe(3.72*(p.y-.59));
    bg+=ochre*plumes*(.24+.87*mist.r)*dLobe((y-.29)*4.6);
    vec2 soil=vec2(p.x-.07*p.x*heave,p.y-.093*heave);
    bg+=drift(soil,vec2(-.009,.031),t,sun,.29*mist.x+.52*dust+.38*plumes);
    if(c.high>.5){
      float age=clamp(dt+.084,.0,1.5);
      vec2 debris=vec2(p.x/(1.+.93*min(age,1.3)),v-.58*age+.49*age*age);
      float fly=envelope(dt-.34,.45,1.04);
      bg+=sun*(.92+1.47*fly)*motes(debris*vec2(33.,39.),1.,.43,t)*fly*dLobe(debris.y*11.);
      bg+=sun*.47*dDust(soil+vec2(-.008*t,.021*t),24.,t,.047)*(.32+dust);
    }
    return bg*(.49+.51*smoothstep(.03,.196,p.y))*(.75+.25*c.full);
  }
`;export{r as fault};
