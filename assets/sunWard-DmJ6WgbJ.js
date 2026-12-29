import{s as e,a as t,b as a,o as l,c as o,d as s}from"./daylight-DWb3fadI.js";import{v as i}from"./veilMotion-Br8IQ-yk.js";import"./particles-DPyuo4lO.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const f=`
  vec3 glancing(vec2 q,float age,float energy,float side,Cast c){
    float a=max(.0,age);
    float dx=q.x*side;
    float speed=side>.0?.66:.43;
    float z=dx/max(.034,a*speed);
    float tip=a*speed/(1.+.83*a);
    float trail=dx-tip;
    float loft=.64-.24*side;
    float h=q.y-loft*dx+1.26*dx*dx+.108*a*a;
    float spread=.008+.25*max(.0,dx);
    float f=h/spread;
    float mask=smoothstep(-.007,.008,dx)*smoothstep(-.01,.04,age)*dFall(.26,.89,age);
    vec4 silk=dTap(vec2(f*5.+side*19.,c.s+.24*a));
    float streak=dLobe((trail+.013)*22.)*dLobe(f*1.07);
    float thin=dSoft((f+.36)*19.)*silk.z;
    vec3 flash=(milk*thin+honey*(.18+.79*silk.w*silk.w))*streak;
    if(c.full>.5){
      vec2 cluster=vec2((trail+.04*f)/.124,f*1.8)*2.62;
      flash+=mix(milk,honey,silk.y)*chips(cluster,1.,c.t,.48)*dLobe(f*.58)*dLobe((z-.69)*2.27)*2.51;
    }
    return flash*mask*energy;
  }
`,r=`  vec3 bulwark(vec2 p,Cast c){
    float t=c.t;
    float at=reachTime(c);
    float energy=reachForce(c);
    float x=p.x-.5*uAspect;
    float center=uAspect*(-.16+.13*fract(c.s));
    float dx=x-center;
    float width=max(.39,uAspect);
    float lip=.884+.008*sin(t*.88+c.s);
    float farLip=lip-.109*pow(abs(2.*x/width),2.);
    float hitH=lip-.109*pow(abs(2.*center/width),2.);
    float strike=energy*envelope(at,.068,.18);
    float relax=energy*envelope(at-.155,.11,.29);
    float bend=.044*strike-.016*relax;
    float local=dLobe(dx*22.);
    float sag=p.y-farLip+bend*local;
    float y=p.y;
    vec2 wind=vec2(p.x-.028*t,y-.017*t);
    vec4 gas=inkCloud(vec2(6.,9.)*wind+c.s);
    float sweep=.178*sin(1.12*t+c.s);
    vec3 col=vec3(.012,.015,.046)+vec3(.062,.106,.173)*gas.b*gas.g;
    float charge=c.first+.62*c.next;
    if(y>.5){
      // Distance down the curved skin, not a ring in screen UV.
      float depth=sqrt(max(.0,-sag)*.21+.000004);
      float dist=length(vec2(dx,depth));
      float tau=at-.037-2.12*dist;
      float roll=energy*envelope(tau,.13,.27);
      float shell=dFall(-.004,.002,sag);
      vec4 glass=dTap(vec2(12.*x+depth*3.-t*.37,c.s+depth*18.+t*.28));
      float facing=dLobe((dx-sweep-.69*depth)*13.);
      float iris=.44+.39*sin(depth*35.-x*21.+glass.z*1.43+.84*t);
      vec3 nacre=mix(vec3(.24,.48,.82),vec3(1.08,.83,.51),iris);
      float strength=.44+.34*c.full+.22*c.high;
      float band=dLobe((depth-.038-.17*abs(dx))*23.);
      float horizon=dSoft(sag*389.);
      float line=dLobe((depth-.04+.012*glass.w)*132.);
      vec3 surface=nacre*shell*band*(.26+.43*facing+.37*glass.g);
      surface+=honey*shell*line*.52*glass.w;
      surface+=milk*horizon*(.46+.55*glass.y+facing+1.56*roll);
      surface+=nacre*dLobe(sag*32.)*(.18+.31*facing+.51*charge);
      surface+=milk*shell*roll*(.16+.49*glass.b+.49*dSoft(tau*38.));
      if(c.full>.5){
        float angle=(x-sweep+.155*depth)*27.;
        surface+=opal*shell*dSoft(angle)*(.25+.38*glass.x)*dLobe(depth*6.);
        surface+=honey*shell*roll*chips(vec2(x,depth)+.023*gas.zw,52.,t,.59);
        float recoil=energy*envelope(tau-.284,.135,.29);
        surface+=opal*shell*recoil*dLobe((depth-.094)*22.)*(.22+.56*glass.w);
      }
      float travel=max(.0,-at)*.677;
      vec2 q=vec2(dx,p.y-hitH);
      vec2 path=vec2(q.x+.52*q.y,q.y-travel);
      float lead=envelope(at+.073,.22,.102)*energy;
      float beam=dLobe(path.x*167.)+.22*dLobe(path.x*40.);
      float head=dSpot(path*vec2(42.,48.));
      vec3 bolt=(milk*head*2.1+honey*beam*smoothstep(-.018,.013,path.y))*lead;
      bolt+=milk*dSpot(vec2(dx,q.y+bend)*vec2(17.,24.))*strike*1.82;
      bolt+=honey*dSpot(vec2(dx,q.y+bend)*vec2(8.,13.))*relax*.52;
      if(c.high>.5){
        bolt+=glancing(q,at,energy,1.,c)+glancing(q,at,energy,-1.,c);
        float flare=dSoft((q.y-.12*dx)*196.)*dLobe(dx*8.);
        bolt+=milk*flare*strike;
      }
      col+=(bolt+surface*strength)*smoothstep(.56,.78,y);
    }
    // Attenuated, inverted caustics sweep the floor after the strike.
    if(y<.42){
      float arrival=energy*envelope(at-.48-abs(dx)*1.18,.29,.79);
      vec2 film=vec2((dx+.35*y)*10.-.55*t,y*32.+.33*t);
      vec4 rip=dTap(film+.85*gas.gb);
      float line=y-.136+.106*x+.063*(gas.x-.48)+.024*(rip.y-.5);
      float falloff=dLobe((dx-.079+.34*y)*7.);
      float bank=dLobe(line*21.)*(.22+.78*rip.z);
      vec3 base=mix(opal,milk,.66*gas.y)*falloff*bank;
      base+=honey*dSoft(line*153.)*rip.w*gas.x;
      if(c.high>.5){
        float facet=smoothstep(.57,.89,rip.w)*dSoft((gas.w-.4)*8.);
        base+=milk*facet*falloff*dLobe(line*15.)*(.27+arrival);
        base+=honey*chips(wind-.045*gas.zw,21.,t,.62)*dLobe(line*12.);
      }
      col+=base*dFall(.23,.39,y)*(.13+.38*c.full+.21*c.high+arrival);
    }
    col+=milk*dDust(wind+.011*gas.xy,32.,t,.112)*(.26+.28*c.full+.36*charge);
    return col;
  }
`,c=f+r,n=`
  vec3 quill(vec3 base,vec2 rel,vec2 span,float arc,float breadth,float phase,float glaze,float turn,float flightFeather){
    float len=length(span);
    vec2 tangent=span/max(.001,len);
    float f=dot(rel,tangent)/max(.001,len);
    if(f<.0||f>1.)return base;
    float h=dot(rel,vec2(-tangent.y,tangent.x));
    float arch=4.*f*(1.-f);
    float spine=arc*arch*(.66+.71*f)+.0051*arch*sin(phase+6.*f);
    float lateral=h-spine;
    float halfW=breadth*sqrt(max(.0,arch))*(1.19-.36*f)*(.81+.19*turn);
    halfW*=1.-flightFeather*.45*smoothstep(.39,.97,f);
    if(abs(lateral)>halfW*1.52+.001)return base;
    float r=lateral/max(.0006,halfW);
    float s=abs(r);
    float along=f-.094*s-.046*r*r;
    vec4 ridges=dTap(vec2(along*26.,phase+3.42)+vec2(.0,r*.24));
    vec4 tooth=dTap(vec2(along*78.+ridges.r*1.38,phase*3.63));
    float split=.23*smoothstep(.672,.947,ridges.g)*smoothstep(.26,.8,s);
    float margin=s+split-.166*(tooth.z-.5)-.13*r;
    float taper=dFall(.74,1.052,margin)*smoothstep(.0,.062,f)*dFall(.954,1.,f);
    float groove=dSoft(lateral*852.)*dFall(.58,.96,f);
    float glint=dLobe((f-.64-.29*sin(phase*.59+.36*r))*6.);
    float fold=.42+.29*r+.21*turn+.12*ridges.w;
    vec3 ink=mix(vec3(.225,.264,.405),vec3(.975,.843,.673),sat(fold));
    ink=mix(ink,opal,.31*smoothstep(.0,.72,-r));
    ink+=milk*(.21*tooth.z+.32*groove+.41*glint);
    ink+=honey*dLobe((margin-.76)*9.)*(.19+.37*glaze);
    ink*=.24+.36*f+.28*glaze+.16*turn;
    ink*=.59+.41*smoothstep(-.65,.31,r);
    ink+=milk*.22*dLobe((margin-.48)*4.)*glint;
    float rim=dLobe((r-.71)*2.16)*smoothstep(.0,.17,f)*dFall(.81,1.,f);
    return mix(base,ink,taper*.943)+milk*glaze*rim*.19;
  }
`,d=`  // Each wing has one leading edge. The roots follow the shoulder
  // from the wrist back to the arm. Lower primaries trail the stroke.
  vec3 flight(vec3 col,vec2 p,Cast c){
    float t=c.t;
    float span=.5*uAspect;
    float left=p.x<span?1.:0.;
    float side=1.-2.*left;
    vec2 q=vec2(abs(p.x-span),p.y);
    float x=q.x/span;
    if(x<.057||q.y<.383)return col;
    float offset=side*(c.aim-.5);
    float beat=reachTime(c)-.051*left;
    float gust=reachForce(c);
    float lift=envelope(beat-.09,.54,.82)*gust;
    float sway=.94*t+.71*c.s+.33*left;
    float delay=.043*left;
    float unfurl=smoothstep(.033,.737,t-delay);
    float rise=.008*c.rise+.015*offset;
    float wristY=uCard.w+.014+rise+.009*sin(sway)+.022*lift;
    vec2 wrist=vec2(.194+.027*offset+.026*unfurl,wristY-.038);
    float wind=dSpot(vec2((x-.644)*2.87,(p.y-.824)*8.14));
    vec3 sky=col;
    vec3 light=mix(opal,honey,.5+.34*sin(sway+9.7*q.y));
    col+=light*wind*(.11+.13*c.full+.26*lift)*unfurl;

    float count=3.+3.*c.full+2.*c.high;
    float tipRise=.886+.033*c.full+.024*c.high+rise;
    float opening=.32+.68*unfurl;
    // On very tall phones the card can cover 90% of the frame.
    // Shift the elbow into the remaining strip, keeping the tips inside.
    float narrow=dFall(.077,.149,uCard.x);
    float flank=1.-clamp(uCard.x,.082,.163);
    float edge=max(.0,x-.921);
    q.x+=span*edge*edge*(3.3+10.8*narrow);
    for(int i=7;i>=0;i--){
      float j=float(i);
      if(j>=count)continue;
      float s=j/7.;
      float order=sin(j*3.77+uSeed*3.1+.41*left);
      float lag=.262*s+.022*order;
      float flex=sin(sway-1.56*s+.24*sin(.67*t+3.*s));
      float drive=envelope(beat-.124-lag,.558,.78)*gust;
      float fan=smoothstep(.04+.39*lag,.76+lag,t-delay);
      float outer=smoothstep(.33,1.,s);
      // A continuous arc of tips, from the raised point above the
      // corner of the card into the wake behind the trailing edge.
      float reach=.776+.136*sin(3.44*s)+.081*s+.021*order;
      reach+=.022*flex+.021*offset+.006*drive;
      reach=mix(reach,flank+.015*flex+.019*drive-.042,outer*outer);
      reach-=.042*smoothstep(.57,.82,s);
      reach+=.048*narrow*outer;
      float high=min(.974,tipRise+.012*flex+.024*drive-.004*left);
      float low=.529+.026*flex-.033*drive+.008*left;
      float height=mix(high,low,.468*s+.532*s*s)+.005*order;
      height+=.013*drive*sin(s*5.1);
      vec2 point=vec2(reach,height);
      vec2 joint=wrist+vec2(.353*s,.139*s-.162*s*s);
      joint.x+=(.067+.128*narrow)*smoothstep(.44,.73,s);
      joint.y+=.019*outer;
      vec2 tip=mix(vec2(.467+.164*s,.773-.11*s),point,fan);
      joint.y-=.069*(1.-unfurl);
      joint.x*=span;tip.x*=span;
      vec2 v=tip-joint;
      if(q.y>max(joint.y,tip.y)+.081||q.y<min(joint.y,tip.y)-.052)continue;
      float bow=mix(-.011,.029,smoothstep(.0,.67,s))+.003*flex+.003*order;
      bow-=outer*(.004+.012*narrow);
      float width=.026+.011*sin(3.9*s)-.002*s+.0015*order;
      width*=1.-.29*narrow*outer;
      float roll=.68+.16*cos(sway*.72-4.1*s);
      float flash=dLobe((s-.36-.52*sin(sway-.61))*4.3);
      float shine=.289+.39*drive+.21*flash-.13*s;
      vec3 ink=quill(col,q-joint,v,bow*opening,width*opening,.24*sway+.46*j,shine,roll,1.);
      col=mix(col,ink,1.-.19*s-.06*flash);
    }
    if(p.y>.669 && x<.895){
      // A continuous bent shoulder covers the bases of the flight feathers.
      float reach=.669+.038*lift+.036*sin(sway-.29);
      float s=(x-.104)/reach;
      float camber=.684+.342*s-.15*s*s+rise+.009*sin(sway-.38*s)+.022*lift;
      float d=(p.y-camber+.072*(1.-unfurl));
      float arch=4.*s*(1.-s);
      float edge=smoothstep(.0,.32,s)*dFall(.6,.98,s)*smoothstep(.67,.754,p.y);
      vec4 micro=dTap(vec2(s*14.7+d*17.,d*42.+.18*t)+c.s);
      float spread=.064*(.57+.43*arch);
      float v=d/max(.001,spread);
      float soft=sin(31.*s+v*1.9+.79*micro.r);
      float pillow=dLobe((v+.11*soft)*1.31)*edge;
      float sparkle=dLobe((v-.22+.23*(micro.z-.5))*3.61);
      float glow=dLobe((s-.5-.32*sin(sway))*5.);
      vec3 warm=mix(opal,milk,.37+.48*micro.g);
      col+=warm*pillow*(.15+.22*micro.r+.12*lift+.15*glow);
      col+=honey*edge*sparkle*(.103+.186*glow);
    }
    return mix(sky,col,smoothstep(.058,.203,x)*smoothstep(.383,.449,p.y));
  }
`,h=`  // Detached down falls through the near plane. A curled vane briefly
  // shows its narrow edge on each turn; the drift speeds are independent.
  vec3 downFeather(vec3 col,vec2 p,Cast c,float j){
    float t=c.t;
    float delayed=t-.34-.53*j;
    float period=3.26+.93*j+.53*fract(c.s+j*.39);
    float f=fract(max(.0,delayed)/period);
    float angle=1.53+1.18*j+6.283185*f+.45*c.s;
    float hand=j<.5?-1.:1.;
    float horizontal=.27+.49*j+.122*sin(angle+.36*j)+hand*.079*f;
    float height=.299-.374*f+.034*cos(2.*angle);
    vec2 d=p-vec2(horizontal*uAspect,height);
    float roll=sin(angle*1.6+.54*j);
    float phi=.84*sin(angle)+j*1.66+.51;
    vec2 span=vec2(cos(phi),sin(phi))*(.094+.026*j)*(.87+.16*roll);
    float fader=smoothstep(.0,.14,f)*dFall(.81,1.,f);
    vec3 layer=quill(col,d+.5*span,span,.011+.008*roll,.012+.004*j,angle+j,.54+.34*roll,.56+.47*roll,.0);
    return mix(col,layer,fader);
  }
`,p=`  vec3 takeWing(vec2 p,Cast c){
    float t=c.t;
    float force=c.first+.37*c.tail+.63*c.next;
    vec2 wind=p+vec2(.016*sin(6.*p.y+t),-.042*t);
    vec4 w=inkCloud(wind*vec2(8.,9.)+c.s);
    float x=p.x/uAspect;
    float foot=dLobe((p.y-.167-.081*(w.w-.5))*9.);
    float deflect=abs(x-.5)-.33+.061*sin(13.*p.y+t);
    float mist=dLobe(deflect*6.)*foot;
    vec3 col=vec3(.019,.024,.076)+vec3(.123,.103,.172)*w.x;
    col+=mix(opal,honey,w.g)*mist*(.11+.38*c.full+.46*force)*w.z;
    if(p.y>.348)col=flight(col,p,c);
    if(p.y<.44&&c.full>.5){
      col=downFeather(col,p,c,.0);
      if(c.high>.5)col=downFeather(col,p,c,1.);
    }
    if(p.y<.4&&c.high>.5){
      float lift=reachForce(c)*envelope(reachTime(c)-.38,.43,1.12);
      vec2 ray=vec2((x-.5)*(.7+p.y),.19-p.y);
      float lobe=abs(ray.x)-.076-1.05*ray.y+.092*(w.g-.5);
      vec3 flare=mix(opal,honey,w.r)*dLobe(lobe*17.)*(.14+.52*lift)*w.y;
      col+=flare*dLobe((p.y-.14)*11.);
    }
    float up=dLobe((p.y-.24-.17*(.5+.5*sin(t+c.s)))*4.);
    col+=milk*dDust(wind+.024*w.xy,32.,t,.12)*(.17+.27*c.full+.54*force);
    if(c.high>.5)col+=honey*chips(wind+.018*w.yx,20.,t,.62)*(.44+.55*force+.4*up);
    return col;
  }
`,g=n+d+h+p,b=`
  ${i}
${e}${t}  ${c}
  ${g}
${a}${l}${o}    if(uB==.0)return dim*bulwark(p,c);
    if(uB>3.)return dim*takeWing(p,c);
    if(uB>=2.)return dim*organza(p,c);
${s}`;export{b as sunWard};
