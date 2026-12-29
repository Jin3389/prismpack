import{a as e}from"./air-DCgKqfgS.js";import{s as t,a as o}from"./daylight-DWb3fadI.js";import{l,t as a}from"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const d=e+t+o+l+a+`
  // Looking up at a split in a thick cloud deck. The slit opens in
  // perspective; the moving lip is also the shutter of the shafts below it.
  vec3 vault(vec2 p,Cast c,float blow,float gap,float blaze){
    float t=c.t;
    float a=abs(p.x);
    float v=p.y+.40*p.x*p.x;
    float drift=.014*t+.044*smoothstep(.23,.84,t)+.019*smoothstep(.65,1.32,t);
    vec2 q=vec2(p.x-.45*drift,v*1.45+drift);
    vec4 n=bank(q*10.,t,c.s);
    vec4 farFog=inkCloud(q*vec2(5.,19.)-vec2(c.s,.26*t));
    float height=.044*(n.x-.5)+.014*(farFog.r-.5)+.031*(n.w-.5);
    float radius=length(vec2(p.x*.39,v*1.37));
    float rim=radius-gap+height;
    float open=dFall(-.027,.026,rim);
    float lip=dSoft((rim+.004)*112.);
    float inner=dSoft(rim*33.);
    float filigree=dSoft((rim+.0025)*420.);
    float depth=sat(.55+2.65*(n.y-.5)+1.94*(n.z-.5));
    vec3 base=mix(vec3(.027,.047,.109),vec3(.145,.235,.39),depth);
    vec3 fire=mix(vec3(.94,.385,.068),vec3(1.04,.818,.442),depth);
    vec3 sky=mix(base,.43*opal+.27*honey,open);
    sky+=fire*(.48*inner+.48*lip+.28*filigree)*(.27+1.15*depth)*(.33+.67*blaze);
    sky+=milk*(.14+.88*blaze)*open*dLobe(radius*19.);
    sky+=mix(honey,milk,n.z)*(.23+.29*blow)*dSoft(19.*rim)*smoothstep(.38,.64,n.w);
    // The rear wall holds in shadow. The near rim peels off only at T4.
    float nearRim=v-.093+1.56*a*a+.163*(farFog.w-.5)+.034*(n.g-.5);
    sky=mix(sky,base*.47+(.066+.22*blaze)*fire*dSoft(nearRim*55.),.82*c.high*smoothstep(-.004,.027,nearRim));
    if(c.high>.5){
      // A sun behind the split, with an advancing bank between the
      // observer and the disk. Light breaks around its illuminated lip.
      float dist=length(p);
      float radius=.055+.022*smoothstep(.27,.79,t)+.008*c.next;
      float limb=dist-radius;
      float disc=dFall(-.003,.004,limb);
      float nearY=p.y+.041-.75*p.x*p.x+.03*sin(8.*p.x+.71*t+c.s);
      float scud=nearY+.113*(n.w-.5)+.046*(farFog.x-.51)+.014*(n.y-.53);
      float clear=smoothstep(-.017,.022,scud);
      float gate=smoothstep(.24,.64,t);
      float width=dLobe(5.9*p.x);
      vec3 haze=mix(vec3(.027,.073,.18),vec3(.24,.31,.46),depth);
      vec3 behind=mix(sky*.53,haze,.59*width);
      behind+=mix(dawn,honey,.61)*(.53*dLobe(limb*21.)+.15*dSoft(limb*127.));
      behind+=milk*disc*(.82+.65*blaze);
      behind+=honey*.2*dLobe(limb*53.)*(.36+.64*n.z);
      vec3 cloud=base*(.44+.63*depth);
      cloud+=honey*dLobe(scud*39.)*(.42+.66*n.y);
      cloud+=milk*dSoft(scud*162.)*(.29+.79*n.z);
      vec3 sunlit=mix(cloud,behind,clear);
      sky=mix(sky,sunlit,gate*dFall(.11,.245,dist));
    }
    return sky;
  }
  vec3 column(vec2 p,Cast c,float gap,float blaze,float fall){
    float depth=max(.0,-p.y);
    float d=.044+depth;
    float k=p.x/d;
    float t=c.t;
    float scroll=.029*t+.092*smoothstep(.3,.99,t);
    // Correlated opacity at three widths along each pencil of light.
    vec4 v=dTap(vec2(k*5.65+scroll,c.s+.13*t));
    vec4 m=dTap(vec2(k*17.7+.28*v.z-.14*t,4.9+.099*t));
    vec4 f=dTap(vec2(k*68.+.37*v.w+.18*t,c.s-.087*t));
    float angle=dFall(.22+gap*8.,.56+gap*10.,abs(k));
    float body=(.31+.85*v.x*v.x)*(.36+m.z*m.z+.52*f.b*f.b);
    float shaft=.17+.78*body+.28*smoothstep(.59,.93,f.x)*m.r;
    float arrive=smoothstep(.045,.52,fall-depth+.26);
    float lit=dFall(-.003,.036,p.y)*angle*arrive*blaze;
    float mist=dTap(vec2(p.x*5.+c.s,depth*6.-.24*t)).w;
    vec3 beam=mix(mix(honey,opal,.31),milk,.25+.47*m.r)*lit*shaft*(.58+.6*mist)*exp2(-1.64*depth);
    // Directional subordinate ray shared with the mana daylight library.
    beam+=sunRay(p,c,.18+.35*gap,lit*.26);
    float pollen=sunPollen(vec2(p.x+.006*sin(11.*depth-t),p.y+.019*t+.036*fall)*vec2(22.,19.)+c.s,t);
    return beam+milk*lit*pollen*(.35+.78*c.high);
  }
  vec3 downwash(vec2 p,Cast c,float impact,float rest){
    float t=c.t;
    float side=abs(p.x);
    float dt=c.lapse;
    float run=smoothstep(-.08,.66,dt);
    float pulse=envelope(dt-.42*side,.131,.65);
    float y=p.y+.32*p.x*p.x;
    // A tangential sheet of dust is pushed along the floor. Only the
    // air advects; the mineral surface beneath stays in table space.
    float z=max(0.,-y);
    float r=length(vec2(p.x,2.33*z));
    float ring=.52*(1.-exp2(-3.55*max(.0,dt+.038)));
    float under=dFall(.0,.025,y);
    vec4 grit=dTap(vec2(p.x*68.,y*298.)+c.s);
    vec4 rock=inkCloud(vec2(p.x*17.,y*82.)+.57*grit.xy);
    float delta=r-ring+.018*(rock.y-.5);
    float crest=(.23*dLobe(delta*19.)+dSoft(delta*180.))*under;
    float ridges=dSpot(vec2(p.x*4.,y*18.))*(.41+1.46*rock.g*rock.g+.74*grit.y*grit.y);
    vec3 rockLit=mix(vec3(.19,.116,.064),honey,rock.x)*ridges;
    vec2 smoke=vec2(p.x-.154*run*p.x/(.058+side),y-.023*t-.076*run);
    vec4 w=bank(smoke*vec2(7.7,13.6),t,4.+c.s);
    float bankY=y-.055*(w.z-.5)-.043*(w.x-.5);
    float fog=dSoft(19.*bankY)*smoothstep(.19,.78,w.r);
    vec3 dust=mix(vec3(.35,.18,.105),milk,w.b)*fog*(.61+1.64*pulse+.29*rest);
    vec3 floorLight=(.24+.55*c.full+.24*c.high+.78*impact)*(rockLit*under+dust);
    floorLight+=milk*(.33+.91*impact)*dSoft(382.*bankY)*(.27+.74*w.w);
    floorLight+=mix(honey,milk,grit.y)*crest*(.38+1.25*c.high)*dFall(.3,.86,dt)*smoothstep(-.05,.0,dt);
    float ash=motes(smoke*vec2(19.,26.)+c.s,1.4,.66,1.63*t);
    floorLight+=mix(honey,milk,w.y)*ash*(.45+1.4*pulse)*dLobe(6.*y)*c.full;
    return floorLight*(.28+.72*smoothstep(-.25,.0,dt))*(.67+.33*c.full);
  }

  // T4. The downstroke scatters off a bank of lifted gold dust.
  // Shafts remain straight, changing width with height. The moving dust
  // decides which of the reflected pencils catch the light at each depth.
  vec3 reflection(vec2 p,Cast c,float fall){
    float t=c.t;
    float x=abs(p.x);
    float h=p.y+.32*x*x;
    float dist=x/uAspect;
    float front=c.lapse-.057-.48*x;
    float flash=envelope(front,.127,.336);
    float rise=envelope(front-.21-.48*h,.211,.66);
    float idle=envelope(c.cycle-.49*h,.59,.92)*c.rest;
    float gate=smoothstep(-.124,.112,front-.62*max(.0,h));
    float age=smoothstep(.45,1.44,t);
    float side=sign(p.x);
    float origin=(.307+.019*sin(1.41*t+side+c.s))*uAspect;
    float slope=(x-origin)/(.182+max(.0,h));
    float view=slope-.17;
    float k=c.s+side*3.2;
    vec4 m=dTap(vec2(8.*view+.22*t,k+.12*t));
    vec4 g=dTap(vec2(32.*view-.13*t,k+.31*m.r));
    vec4 n=dTap(vec2(116.*view+.17*t,k+.61*g.y));
    float prismatic=.37*m.z+.36*g.y+.27*n.r;
    float body=dLobe(4.7*view)*(.23+.86*prismatic*prismatic);
    float streak=dSoft(34.*(view-.058))*smoothstep(.2,.67,g.r);
    vec2 air=vec2(p.x,h-.024*t-.16*age);
    vec4 rolls=inkCloud(air*vec2(13.,7.)+c.s);
    float haze=.22+.76*rolls.w+.33*rolls.b;
    float height=dFall(.19,.707,h)*smoothstep(-.038,.043,h);
    float beam=(.63*body+.37*streak)*height*haze*(.49+.91*rise+.43*idle);
    vec3 light=mix(honey,milk,.58*prismatic)*beam;
    // The advancing reflection strikes both flanks at once. Its upper
    // edge then breaks into uneven pockets of suspended, backlit dust.
    float edge=h-.047-.13*age-.09*sin(5.*x+.42*t)-.09*(rolls.z-.5);
    float fly=dLobe(edge*12.)*smoothstep(.12,.34,dist)*(.18+.79*rolls.y);
    light+=honey*fly*(.27*rise+.17*idle+.14);
    float foot=dLobe(37.*h)*dLobe(21.*(x-origin));
    light+=milk*foot*(.31+.9*flash+.36*idle);
    return light*gate*fall*smoothstep(.055,.225,dist);
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    float peak=envelope(c.lapse,.143,.46);
    float blow=envelope(t-.421,.186,.61);
    float dt=c.lapse;
    float rest=c.rest*(.5+.5*sin(.96*t+c.s));
    float open=smoothstep(.14,.54,t);
    float gap=.008+open*(.016+.009*c.full+.009*c.high)+(.018+.015*c.high)*blow+.009*c.next;
    float blaze=(.41+.18*c.full+.14*c.high+.58*blow+.26*c.next+.059*rest)*open;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-summit());
    float side=abs(p.x);
    float fall=.94*smoothstep(.258,.777,t);
    vec3 col=vec3(.013,.022,.054)+vec3(.032,.07,.155)*dLobe((p.y+.24)*3.4);
    if(p.y>-.41){
      col=mix(col,vault(p,c,blow,gap,blaze),smoothstep(-.4,-.045,p.y)*(.55+.45*c.full));
    }
    vec2 low=vec2(p.x,uv.y-contact());
    // The pressure front hits both sides on the same beat.
    float front=dLobe(13.*(p.y+fall))*dFall(.652,.9,t)*open;
    vec3 glow=mix(vec3(.43,.70,1.),milk,.38+.56*peak);
    float slit=1.;
    if(c.high>.5){
      float angle=p.x/(.083+max(.0,-p.y));
      vec4 shutter=dTap(vec2(angle*3.8-.31*t+c.s,.147*t));
      slit=smoothstep(-.011,.112,-p.y)*(.29+.83*shutter.g);
    }
    col+=column(p,c,gap,blaze,fall)*(.61+.22*c.full+.24*c.high)*slit;
    col+=glow*front*(.20+.53*c.high)*(.36+.64*smoothstep(.04,.17,side));
    col+=mix(honey,milk,.68)*(.74*blaze*dSpot(p*vec2(14.,28.))+
      (.19+.21*c.high)*blaze*lance(p,.010+.009*blow))*(1.-.73*c.high);
    col+=milk*(.44+.61*peak)*blaze*dSpot(p*vec2(10.,441.))*(1.-.92*c.high);
    // Cold rim scattered through the upper layer, warm reflected dust below.
    col+=vec3(.01,.141,.27)*blaze*dSpot(p*vec2(7.,16.));
    col+=vec3(.024,.073,.145)*blaze*front;
    col*=1.-.22*smoothstep(.12,.23,side)*dLobe((p.y+.338)*4.08);
    if(low.y<.401)
      col+=downwash(low,c,peak,rest)*dFall(.24,.40,low.y);
    // Delayed backscatter, lifted from below by the reflected pressure.
    if(c.high>.5){
      col+=reflection(low,c,fall);
      // Near cloud shadow opens out into separated rays on either flank.
      float port=side-.155+.29*p.y+.01*sin(1.18*t+c.s);
      float rim=dLobe(27.*port)*smoothstep(.004,.115,abs(p.y));
      col+=mix(milk,opal,.57)*rim*blaze*(.31+.39*peak)*smoothstep(-.51,-.29,p.y)*dFall(-.023,.081,p.y);
      float plume=smoothstep(-.06,.72,dt);
      vec2 leaf=vec2(p.x-.049*sin(18.*p.x)*plume+.009*sin(t+uv.y*9.),uv.y-.042*t-.228*plume);
      col+=sunLeaf(leaf*vec2(13.4,14.7)+c.s,t,honey,milk)*
        (.44+1.34*c.tail+.83*c.next)*dLobe((low.y-.16)*3.4);
      col+=opal*.18*envelope(dt-.25-.52*low.y,.21,.51)*dLobe((side-.21)*18.);
    }
    return col*(.54+.46*smoothstep(.0,.21,uv.y))*(.74+.26*c.full);
  }
`;export{d as dawn};
