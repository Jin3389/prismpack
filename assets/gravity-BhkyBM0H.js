import{faultBed as e}from"./body-X-u_9EzW.js";import{s as t}from"./sky-B-BaR0YR.js";import{l as a}from"./impulse-D0co8lya.js";import{o,a as l,l as c}from"./accretion-DHkLlRTN.js";import{t as r}from"./tide-CYgNxkNN.js";import"./response-C80Kpzje.js";import"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-CICN-gF-.js";import"./index-CMG8OuQ1.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-C9ZYMJ0m.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BNLf_9H2.js";import"./ProofRedraw-DtKgzPQi.js";const T=e+t+r+a+o+l+c+`
  const vec3 nightRock=vec3(.009,.005,.037);
  const vec3 orchid=vec3(.928,.14,.57);
  const vec3 iris=vec3(.479,.228,1.128);
  const vec3 lilac=vec3(.842,.648,1.21);
  const vec3 accent=vec3(1.03,.915,1.13);

  vec3 farBank(vec2 p,Cast c,float phase,float power,float suction){
    // The same lensed orbit used by the mixed mana library, in local
    // units. Only the first compression and ingestion accelerate its turn.
    Tide b;
    b.age=phase-1.94;
    b.flash=power;
    b.high=c.high;
    b.full=c.full;
    b.t=c.t;
    b.key=c.s;
    b.pull=suction;
    b.flare=power*envelope(b.age,.19,.61)*c.full;
    b.echo=power*envelope(b.age-.26,.168,.57);
    b.side=.0;
    b.turn=.39*c.t+.71*smoothstep(.67,1.95,c.t);
    b.spin=c.s+b.turn;
    float ready=smoothstep(.15,.81,c.t);
    b.size=(.018+.011*c.full+.013*c.high)*(.49+.51*ready+.24*b.pull-.094*b.flare);
    float dist=length(p);
    vec2 warped=p*(1.-.4*dSoft(dist*14.));
    vec3 bg=nightRock+night(warped,c.t*.28,c.s,iris,lilac)*.57;
    float roll=-.28-.085*sin(c.s);
    vec3 light=horizon(vec3(.0),spin2(roll)*p,b);
    float shade=smoothstep(.94,1.075,dist/b.size);
    vec3 tint=light.r*iris+light.g*vec3(.32,.61,.025)+light.b*vec3(.61,.039,.22);
    tint+=orchid*.34*light.r*dLobe(18.*p.y);
    float energy=.49+.10*c.full+.22*c.high+.22*b.pull;
    bg*=mix(1.,shade,ready);
    bg+=ready*tint*energy;
    bg+=lilac*glint(p+spin2(-roll)*vec2(1.34*b.size,.0),.019)*b.flare;
    return bg;
  }

  // One body with a stable broken outline and fracture planes. Rotate
  // the material and the normal together. The light above does not spin.
  vec3 basaltChip(vec3 bg,vec2 q,float r,float az,float k,float glow){
    if(max(abs(q.x),abs(q.y))>1.39*r)return bg;
    mat2 turn=spin2(az);
    vec2 u=turn*q/max(.0001,r);
    u.y*=1.24+.21*sin(k);
    vec4 a=dTap(u*2.05+k);
    vec4 b=dTap(u*6.9+.51*a.xy+k);
    vec4 f=dTap(u*19.+b.zw+k);
    float broad=max(abs(u.y+.18*u.x),abs(.89*u.x-.23*u.y));
    float face=max(.72*abs(u.x)+.57*abs(u.y),broad);
    float cut=face+.32*(a.z-.5)+.16*(b.g-.5)+.074*(f.r-.5)-.858;
    float aa=min(.49,pixel/r);
    float mask=dFall(-aa,aa,cut);
    vec2 n=u/max(.1,length(u));
    float slope=dot(n,turn*vec2(-.46*sign(k),.89));
    float facet=smoothstep(.53,.67,slope+.66*(a.r-.5)+.45*(b.g-.5));
    float rim=dLobe(7.1*cut)*(.59+.87*f.r);
    float vein=dLobe(24.*(u.y+.73*u.x+.32*a.b+.15*b.g));
    vec3 shade=basalt*.34+iris*.071*b.z;
    shade+=iris*glow*facet*(.073+.19*a.g+.17*b.r+.13*f.b);
    shade+=lilac*(.061+.84*facet)*rim*glow;
    shade+=orchid*vein*(.08+.74*rim)*glow;
    shade+=sand*.28*max(.0,-slope)*rim;
    return mix(bg,shade,mask);
  }

  // Accelerate from rest in the direction of the far mass. Entrainment
  // at the shoulder bends the path inwards. Fragments shrink behind
  // the near rim before disappearing, with zero contribution at wrap.
  vec3 castOff(vec3 col,vec2 p,Cast c,float beat,float strength){
    float signX=p.x<.0?-1.:1.;
    float k=c.s+signX*11.7;
    float side=step(.0,p.x);
    float centre=abs(p.x);
    float gap=horizon()-ground()+.047;
    vec4 w=dTap(vec2(26.*p.x,13.*p.y-.31*c.t)+k);
    float wake=dLobe(42.*(centre-shoulder()+.027*(w.w-.5)));
    float streak=fireDust(vec2(p.x*1.31,p.y-.12*c.t-.52*smoothstep(.87,1.82,c.t))+k,51.,c.t,.12);
    col+=iris*wake*(.04+.39*strength)*w.b;
    col+=accent*wake*streak*strength;
    if(c.full<.5||beat<.55||beat>2.62)return col;
    for(int i=0;i<5;i++){
      float j=float(i);
      if(i>=3&&c.high<.5)break;
      float off=.091*j+.058*side+.029*sin(k+7.14*j);
      float age=beat-.69-off;
      float f=sat(age/(1.16-.04*j+.038*cos(k+j)));
      float a=f*f*(1.55-.55*f);
      float path=shoulder()+.017*cos(k+1.63*j)+.014*sin(5.*a+7.*j+k);
      float curl=smoothstep(.757,1.067,a);
      float x=path*(1.-.89*curl);
      float y=ground()-.057+.012*cos(k+j)+gap*a;
      float size=(.005+.008*fract(j*.726+side*.29+.56))*(1.-.79*curl);
      if(i==0)size*=1.53;
      vec2 d=vec2(centre-x,p.y-y);
      if(max(abs(d.x),abs(d.y))>.069)continue;
      float lit=smoothstep(.0,.105,f)*dFall(.958,1.,f);
      float shine=.46+.72*f;
      vec3 glow=col+iris*shine*dSpot(d/(size*2.39))*.42;
      float turn=3.71*j+side+f*mix(2.81,-2.47,step(.5,sin(j+k)));
      glow=basaltChip(glow,d,size,turn,signX*(j+2.)*2.54,shine);
      col=mix(col,glow,lit);
    }
    return col;
  }

  // A cluster retains small flakes of its parent rock. Contact shadows
  // stay behind on the bed. A far and a near stratum are independent.
  vec3 strata(vec3 col,vec2 v,Cast c,float pulse,float layer,float hot){
    float width=.084-.022*layer;
    float lane=v.x/width+.33*layer+.17*sin(c.s);
    float id=floor(lane);
    vec4 random=dTap(vec2(id+7.1*layer,3.+c.s));
    if(random.r<.13+.085*layer)return col;
    float k=c.s+random.y*31.;
    float x=(fract(lane)-.5+.108*(random.r-.5))*width;
    float height=.018+.054*layer+.069*random.z;
    float y=v.y+height;
    float size=(.006+.014*random.g*random.g)*(.66+.41*c.high+.14*layer);
    float age=pulse-.67-.25*random.x-.056*layer;
    float rise=smoothstep(.0,.36,age);
    float fall=sat((age-.39)/(.48+.17*random.b));
    float launch=rise*(1.-fall*fall);
    float hold=smoothstep(.87,1.83,c.t)*c.high;
    float sway=.006*sin(.93*c.t+k)+.0025*sin(1.7*c.t+k);
    float force=(.019+.033*random.w+.012*layer)*impulse(c)*launch;
    float rest=(.006+.037*random.g+sway)*hold;
    float air=(force+rest)*(.33+.67*c.full);
    float turn=2.75*air+4.35*force+hold*.12*cos(.66*c.t+k);
    float lit=.51+.35*random.z+hot*.71+.19*hold;
    vec2 q=vec2(x+.19*air*sin(k),y-air);
    float taper=dFall(.399,.5,abs(fract(lane)-.5));
    vec3 block=col*(1.-.79*dSpot(vec2(x*.80,y*1.78)/(size+.004)));
    block+=iris*dSpot(vec2(x*62.,y*129.))*hot*.52;
    block=basaltChip(block,q,size,k+turn,k,lit);
    vec2 offset=vec2(-.87,1.31)*size;
    if(random.x>.26){
      block=basaltChip(block,q-offset-vec2(.0,.19*air),size*.36,k-turn,k+3.,lit*.91);
    }
    if(random.w>.45){
      block=basaltChip(block,q+offset*.92,size*.23,k+1.56*turn,k-6.,lit);
    }
    return mix(col,block,taper);
  }

  // A heavier slab never reaches escape speed. The first heave lifts
  // it above the torn bed, then leaves it suspended under residual load.
  vec3 faults(vec3 col,vec2 p,Cast c,float pulse,float pull){
    vec2 v=p-vec2(.0,ground());
    if(v.y<.053){
      vec3 rock=rockBed(nightRock,v,c);
      float edge=.46*rock.r+.39*rock.g+.15*rock.b;
      vec3 surface=vec3(.43*rock.r,.19*rock.g,.17*rock.b)+edge*iris*.77;
      col=mix(col,surface,dFall(.014,.053,v.y));
    }
    float r=length(v*vec2(1.,2.1));
    float age=pulse-.65-.61*r;
    float stress=envelope(age,.13,.46)*rankPower(c)*impulse(c);
    vec4 a=dTap(v*vec2(34.,72.)+c.s);
    float crack=abs(v.y+.067-.14*abs(v.x)+.039*(a.g-.5));
    float lift=c.full*smoothstep(.68,1.38,c.t);
    float hot=.67*stress+.42*pull+(.08+.17*c.high)*lift;
    col+=orchid*hot*edgeLight(crack,.003)*(.39+.89*a.r);
    col+=iris*dSoft(39.*crack)*hot;
    col=impression(col,v,c,lilac,.39+.54*a.y,.25*pull+.37*stress,.81);
    if(v.y>-.17&&v.y<.106){
      col=strata(col,v,c,pulse,.0,hot);
      if(c.high>.5)col=strata(col,v,c,pulse,1.,hot);
    }
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float beat=beatTime(c);
    float power=impulse(c)*rankPower(c);
    float pull=power*envelope(beat-1.34,.72,1.08);
    // Use equal pixel lengths on both axes even where the aspect ratio
    // leaves little headroom. The accretion plane supplies its own tilt.
    float room=min(1.,(1.-horizon())/.063);
    vec2 high=vec2(p.x,p.y-horizon())/max(.71,room);
    vec4 fog=billow(vec2(abs(p.x)*15.,p.y*8.)+c.s,.13*c.t);
    vec3 col=nightRock+iris*.086*fog.w;
    col+=orchid*dSoft(14.*(p.y-horizon()))*fog.b*.24;
    if(abs(high.y)<.26){
      vec3 lens=farBank(high,c,beat,power,pull);
      col=mix(col,lens,smoothstep(-.26,-.116,high.y));
    }
    if(p.y<ground()+.12)col=faults(col,p,c,beat,pull);
    col=castOff(col,p,c,beat,pull);
    col=strike(col,p,c,lilac,.24,fog.g,.57*pull);
    return col*(.23+.77*smoothstep(.056,.172,p.y));
  }
`;export{T as gravity};
