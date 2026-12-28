import{v as e}from"./veilMotion-BKcIzuuN.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";import"./clock-DJ5MFCxf.js";const t=`  const vec3 thistle=vec3(.538,.23,.86);
  const vec3 lilac=vec3(.887,.683,1.01);
  const vec3 ember=vec3(1.08,.44,.148);
  const vec3 bruise=vec3(.136,.047,.213);
`,o=`  // The light implodes, leaving an occluded, torn crescent. The inner
  // strands rotate faster, and the ash travels down the same funnel.
  vec3 devour(vec2 p,Cast c,float force){
    float t=c.t;
    vec2 source=vec2((c.source+.114)*uAspect,.897+.013*sin(t+c.s));
    vec2 q=p-source;
    float k=reachTime(c);
    float pull=reachForce(c)*envelope(k-.068,.18,.76);
    float close=reachForce(c)*envelope(k-.111,.118,.28);
    float d=length(q);
    float r=.031+.017*c.full+.013*c.high+.011*pull;
    float spin=1.8*dSoft(d*9.)+.41*t;
    float s=sin(spin),co=cos(spin);
    vec2 axis=mat2(co,-s,s,co)*q;
    vec4 gas=inkCloud(16.*axis+vec2(.23*t,c.s));
    float band=d+.039*(gas.x-.53)+.173*axis.y+.28*axis.x;
    band+=.009*sin(50.*axis.x+1.09*t+c.s)*dLobe((d-r)*21.);
    band-=.036*dFall(.0,.41,t);
    float gap=band-r;
    float torn=dLobe((gap-.006)*49.);
    float core=smoothstep(-.014,.004,gap);
    float light=dLobe((d-r-.014)*16.);
    float side=dLobe((q.x+.059)*12.);
    float surplus=.25+1.03*gas.y*gas.z;
    vec3 penumbra=thistle*light*(.17+.62*side)+bruise*.18;
    penumbra+=mix(thistle,lilac,gas.w)*torn*surplus*(.32+.96*side+.49*pull);
    penumbra+=ember*dSoft(gap*384.)*side*surplus*(.35+.72*force);
    penumbra+=lilac*dSoft((gap-.004*gas.w)*277.)*dLobe((q.y-.031)*13.)*gas.z;
    float spark=envelope(k+.078,.29,.136)*reachForce(c);
    vec3 inside=bruise*.049+lilac*dLobe(d*41.)*spark;
    vec3 col=mix(inside,penumbra,core);
    col+=lilac*dSpot(q*vec2(9.,262.))*close;
    if(c.full>.5){
      vec2 fold=axis*vec2(19.,39.);
      vec4 w=dTap(fold+.56*gas.xy);
      float filament=dSoft((w.x-.33+.48*(gas.x-.52))*19.);
      col+=thistle*(.14+.49*filament)*light*core*w.g;
      if(c.high>.5){
        vec2 orbit=axis*(.77+.6*dSoft(d*6.));
        col+=mix(lilac,ember,w.x)*chips(orbit,29.,t,.52)*smoothstep(.0,.022,gap)*(.57+.84*pull);
        col+=ember*light*close*core*gas.x;
        float shred=gap+.011+.013*w.g;
        col+=mix(lilac,ember,w.y)*dSoft(shred*296.)*w.z*gas.w;
        col+=thistle*dLobe((gap+.014)*69.)*gas.z*.33;
        col+=lilac*filament*core*dLobe((d-.124)*15.)*light*.62;
      }
    }
    return col;
  }

`,a=`  // A travelling burn that always advances. After the first crossing
  // only isolated pockets of the charred bank flare up.
  float advanceBurn(float t){
    return 1.13*smoothstep(.09,2.03,t)-.144;
  }
  float afterfire(Cast c,float distanceX){
    float k=reachTime(c)+.29-1.36*distanceX;
    return c.rest*envelope(k,.43,1.17)*(.28+.72*c.high);
  }
`,l=`  vec3 cinders(vec2 p,Cast c){
    float t=c.t;
    float x=p.x/uAspect;
    vec4 bed=inkCloud(14.*vec2(p.x,p.y*1.62)+c.s);
    vec4 ash=dTap(p*vec2(69.,101.)+2.82*bed.xy);
    float depth=p.y-.134-.108*(bed.x-.62)+.047*(ash.z-.53);
    float scale=dLobe(depth*12.);
    float sep=(x-advanceBurn(t-.29))*uAspect+.046*(bed.g-.56)-.43*depth;
    float flare=dLobe(sep*13.);
    float age=smoothstep(-.05,.07,-sep);
    float coal=bed.z+.21*ash.w-.57;
    float divide=dSoft(coal*38.);
    float sparkle=dSoft((ash.y+.34*bed.z-.739)*23.);
    float wake=afterfire(c,x);
    float hotspot=dLobe((bed.w-.57-.22*sin(t*.96+4.*bed.z))*7.);
    float heat=.065+.19*c.full+.14*c.high+.49*wake;
    float fuel=heat*hotspot+.94*flare;
    vec3 color=mix(thistle*bed.z*.53,bruise*.26,age)*scale;
    color+=ember*scale*fuel*(.31*hotspot+divide+.22*sparkle);
    color+=vec3(1.,.634,.205)*divide*scale*hotspot*(flare+.43*wake);
    if(c.full>.5){
      vec2 pos=vec2(p.x-.044*t-.023*sin(p.y*14.-1.16*t+c.s),p.y-.147*t);
      vec4 smoke=inkCloud(pos*vec2(9.,6.)+c.s);
      float fire=dLobe((depth-.057)*12.);
      color+=thistle*smoke.r*smoke.y*fire*(.37+.51*wake+.41*flare);
      color+=ember*chips(pos+.017*smoke.zw,36.,t,.51)*fire*(.38+1.32*flare+heat);
      if(c.high>.5){
        vec2 drift=p-vec2(.061,.096)*t+.034*smoke.gb;
        float flicker=dDust(drift+vec2(.017*sin(9.*p.y-.46*t),-.068*t),31.,t,.14);
        color+=mix(ember,vec3(1.17,.87,.53),smoke.y)*flicker*(.47+1.11*flare+.75*wake);
        color+=mix(ember,lilac,ash.x*.73)*chips(drift,18.,t,.61)*(heat+.57*flare);
        color+=ember*fire*dLobe((smoke.g-.51)*7.)*smoke.w*hotspot*(.32+.63*wake+.53*flare);
      }
    }
    return color;
  }
`,c=`  // An irregular front consumes the last lit bank. Both the dark
  // boundary and its illuminated fringe are cut from the same field.
  vec3 consume(vec2 p,Cast c,float force){
    float t=c.t;
    vec2 v=vec2(p.x-.039*t,p.y+.017*t);
    vec4 cloud=inkCloud(v*vec2(8.4,14.)+c.s);
    vec4 w=dTap(43.*v+cloud.gb*2.04);
    float x=p.x/uAspect;
    float reach=advanceBurn(t);
    float wake=afterfire(c,x);
    float fall=mix(reach,.64+.096*sin(t*.69+c.s),smoothstep(2.13,4.44,t));
    float slope=(p.y-.9)*(.75+.28*sin(6.*x+.34*t));
    float cut=(x-fall)*uAspect-slope+.158*(cloud.x-.51)+.018*(w.y-.45);
    float sky=smoothstep(-.006,.005,cut);
    float rim=dSoft(cut*221.);
    float fire=dLobe((cut-.013)*25.);
    float luster=.29+.19*c.full+.22*c.high+.52*force;
    float warmth=.18+.82*w.x;
    vec3 cinder=bruise*cloud.y*cloud.z;
    float fine=dSoft((cloud.g+.242*w.y-.692)*29.);
    float after=dLobe((cut+.084+.058*w.x)*12.);
    cinder+=mix(thistle,ember,w.x)*after*(.12+.51*wake)*(.41+fine);
    cinder+=thistle*dLobe((cloud.w-.5)*6.)*cloud.r*(.15+.47*wake);
    vec3 lit=mix(thistle,ember,.76*cloud.z)*(.19+cloud.w*cloud.w);
    lit+=lilac*cloud.g*cloud.g*(.19+.71*dLobe((p.y-.89)*21.));
    vec3 gas=mix(cinder,lit,sky)+ember*fire*warmth+lilac*rim*(.25+.89*w.g);
    if(c.full>.5){
      vec2 wind=p-vec2(.096,.052)*t+.029*cloud.xy;
      gas+=ember*chips(wind,35.,t,.59)*dLobe((cut+.07)*9.);
      gas+=thistle*.26*dLobe((cut+.067+.048*w.z)*35.)*cloud.z;
    }
    if(c.high>.5){
      vec4 m=inkCloud(vec2(6.7*v.x-.21*t,21.*v.y+.13*t)+.4*cloud.yw);
      float edge=p.y-.871+.091*(m.x-.5)+.041*(x-.63);
      gas*=.19+.81*smoothstep(-.012,.004,edge);
      gas+=ember*dSoft(edge*216.)*m.y*(.29+.82*fire+.43*sky);
      float charred=dLobe((edge-.013)*23.);
      float bankLit=charred*(.29+.46*sky+.64*wake+.66*fire);
      gas+=ember*bankLit*(.34*m.w+.53*fine);
      vec2 flecks=p-vec2(.087,.138)*t+.017*m.xy;
      gas+=ember*chips(flecks,22.,t,.45)*dLobe((edge-.041)*10.)*(.73+.8*fire);
      gas+=lilac*chips(flecks*.87+.13,34.,t,.71)*bankLit;
      gas+=vec3(1.22,.78,.32)*dDust(flecks,24.,t,.137)*(.45+.84*fire+.91*bankLit);
    }
    return gas*luster;
  }

`,s=`  // A bent column of dark vapour displaces the backlight, with the
  // outer wisps lifting behind it. The root stays below the crest.
  vec3 plume(vec3 behind,vec2 p,Cast c,float left,float nearLayer,float force){
    float t=c.t;
    float edge=left<.5?1.:-1.;
    float dx=(left<.5?p.x:uAspect-p.x);
    float travel=reachTime(c)-nearLayer*.38-left*.12;
    float reach=reachForce(c)*envelope(travel,.56,1.02);
    float offset=.035*left+.05*nearLayer;
    float faint=.041*c.rise;
    float height=.898+.072*reach+faint-offset+.025*sin(t*.92+left*3.+c.s);
    float z=p.y-.715;
    float bend=.148+edge*.13*(c.aim-.5)-.114*nearLayer;
    float axis=.027+nearLayer*.028+z*bend+1.69*z*z+.02*sin(t*.84-12.*z+c.s);
    float gate=height-p.y;
    float x=dx-axis;
    vec2 v=vec2(x*27.,z*9.-t*.68)+c.s+left*1.87+nearLayer*3.3;
    vec4 gas=inkCloud(v);
    float cut=abs(x+.046*(gas.x-.53))-.012-.38*max(.0,gate);
    float fade=smoothstep(-.028,.032,gate+.067*(gas.r-.56));
    float shadow=dFall(-.018,.012,cut)*fade;
    float ridge=dLobe((cut-.004)*69.)*fade;
    vec3 col=mix(behind,vec3(.007,.004,.018)+bruise*.09*gas.z,shadow);
    float lead=dLobe((x-.022)*14.);
    col+=mix(thistle,lilac,.89*gas.g)*ridge*(.34+reach*.59+.4*gas.y)*lead;
    col+=ember*dSoft((cut+.013*gas.y)*268.)*lead*fade*gas.z*(.73+force);
    col+=thistle*gas.w*dLobe((cut-.03+.042*gas.y)*50.)*fade*.47;
    return col;
  }

`,i=`  vec3 renderScene(vec2 uv){
    Cast c=veilCast();
    float t=c.t;
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float x=p.x/uAspect,y=p.y;
    float force=c.first+.47*c.tail+.78*c.next;
`,r=`    vec2 v=p+vec2(-.024*t+c.s,.017*t);
    vec4 gas=inkCloud(v*vec2(6.,10.));
    float lateral=uB==1.?c.aim:uB==.0?c.source+.114:.5;
    float column=dLobe((x-lateral+.143*(gas.r-.5))*3.6);
    vec3 col=vec3(.009,.005,.023)+bruise*gas.w*gas.x*(.21+.26*c.full+column);
    col+=thistle*column*gas.y*gas.y*(.19+.25*force);
    if(y>.52){
      float visibility=smoothstep(.58,.789,y);
      vec3 above=vec3(.0);
`,f=`        float crest=dLobe((y-.884-.035*c.rise)*10.);
        float lead=.25+.35*c.full+.26*c.high+.51*force;
        above=thistle*gas.x*lead+lilac*gas.y*gas.w*crest*lead;
        above=plume(above,p,c,.0,.0,force);
        if(c.full>.5)above=plume(above,p,c,1.,.0,force);
        if(c.high>.5)above=plume(above,p,c,.0,1.,force);
        if(uB==15.)above*=.34+.66*smoothstep(.61,1.13,t);
`,d=`      col+=cinders(p,c)*dFall(.24,.389,y);
`,n=`      vec4 n=inkCloud(vec2(v.x*11.,(y+.022*gas.y)*71.-t*.61));
      float space=y-.138+.031*(n.x-.51);
      float dx=p.x-lateral*uAspect;
      float ray=dLobe(dx*9.);
      float wave=sin(152.*space+.36*t+3.3*n.g);
      float beat=envelope(reachTime(c)-.64,.35,.86)*reachForce(c);
      float g=dLobe(space*11.);
      float textureLight=smoothstep(.26,.88,n.w+.102*wave);
      vec3 pool=thistle*ray*textureLight*g*(.47+.21*c.full+.28*c.high+beat);
      if(uB==.0){
        float width=.037+.051*smoothstep(.1,1.22,t)+.021*c.next;
        float pinch=abs(dx)-width+.069*(n.z-.5);
        pool*=smoothstep(-.002,.032,pinch)+.08;
        if(c.high>.5){
          float current=dLobe((abs(dx)-width-.053+.054*sin(24.*y-t*1.34+c.s))*36.);
          pool+=thistle*current*dLobe(space*7.)*(.16+.82*gas.z);
        }
        pool+=lilac*dLobe(pinch*63.)*g*n.y*(.49+beat);
      }else{
        float z=y-.065*t;
        float smoke=dLobe((abs(x-.5)-.29+.22*(gas.w-.5))*9.);
        pool*=.26;
        float curl=abs(x-.5)-.27+.135*sin(16.*y-t*.89)+.43*(gas.y-.53);
        pool+=thistle*smoke*gas.x*(.62+.7*beat);
        pool+=mix(thistle,lilac,gas.x)*dLobe(curl*11.)*gas.w*(.29+.47*c.full+.54*beat);
        if(c.high>.5)pool+=ember*chips(vec2(p.x,z)+.02*gas.yx,23.,t,.59)*smoke;
      }
      col+=pool*dFall(.19,.37,y);
`,h=`    vec2 drift=p+vec2(.012*sin(t*.79+8.*y),.039*t);
    float motes=dDust(drift,39.,t,.119);
    col+=mix(thistle,lilac,gas.g)*motes*(.22+.49*c.full+.64*force);
    if(c.high>.5)col+=mix(ember,lilac,gas.y)*chips(drift+.021*gas.yx,18.,t,.67)*(.25+.55*gas.w+.32*force);
    if(uCut==13.){
      float distanceToContact=length(p-vec2(c.aim*uAspect,.844));
      float pale=reachForce(c)*envelope(reachTime(c)-1.47*distanceToContact,.21,.94);
      col=mix(col,vec3(dot(col,vec3(.24,.68,.08)))*.73,pale);
    }
    return col*(.67+.19*c.full+.14*c.high+.14*force)*(.34+.66*smoothstep(.0,.115,y));
  }
`,p=`
  // Black mana reads through ink, cold amethyst and a narrow wine edge.
  // Reserve yellow-green chlorophyll for green mana, even on poison.
  const vec3 amethyst=vec3(.613,.368,.996);
  const vec3 wine=vec3(.98,.143,.415);
  const vec3 pitchInk=vec3(.137,.031,.194);
  const vec3 blackTar=vec3(.012,.007,.017);
`,g=`  vec3 sap(vec3 back,vec2 q,float r,float hanging,float seed){
    if(abs(q.x)>.09||q.y<-.089||q.y>.094)return back;
    float v=q.y/max(.0001,r);
    float tip=clamp(v*.65,.0,1.);
    float neck=r*(1.-tip*.28)*(1.-.51*hanging*tip);
    vec2 uv=vec2(q.x/max(neck,.0001),v*(.89-.12*hanging));
    float d=length(uv);
    float edge=(d-1.)*r;
    float surface=.39+.16*sin(seed+.25*v);
    float thickness=dLobe((uv.y+.5)*2.)*dLobe((uv.x-.23)*1.36);
    float edgeLight=dSoft(edge*624.);
    float eye=dSpot((uv+vec2(.39,-.39))*vec2(5.2,8.3));
    vec3 glaze=blackTar+wine*thickness*.71+amethyst*dLobe((d-.69)*5.)*.19;
    glaze+=vec3(1.,.87,.997)*eye+lilac*dLobe((uv.y+.64)*6.)*dLobe(uv.x*2.)*.18;
    vec3 lit=mix(back,glaze,dFall(-.002,.001,edge));
    lit+=amethyst*edgeLight*(.42+.29*surface-.32*clamp(uv.y,-1.,1.));
    lit+=wine*dLobe(edge*52.)*.13;
    return mix(back,lit,smoothstep(.0,.005,r));
  }
`,u=`  vec3 canker(vec2 p,Cast c,vec4 fog,float z,float origin,float grow,float impact,float residue){
    float t=c.t;
    vec2 q=vec2(p.x-origin,p.y-.126);
    float x=abs(q.x);
    vec2 rock=vec2(q.x,1.28*q.y)+c.s;
    vec4 scale=inkCloud(rock*vec2(13.,18.));
    vec4 scab=dTap(rock*83.+scale.wy*2.77);
    float grain=.59*scale.g+.23*scab.y+.18*scale.w;
    float wet=x*.76+1.47*abs(q.y)+.136*(scale.z-.49)+.027*(scab.z-.45);
    float time=z-.39-2.65*wet;
    float contact=residue*envelope(time,.39,.63)*smoothstep(.0,.084,z);
    float front=residue*dLobe((time+.23)*14.)*smoothstep(.0,.066,z);
    float scorch=residue*smoothstep(-.36,.25,time)*dFall(1.05,2.13,time);
    float vein=dSoft((grain-.47)*35.);
    float pitting=dLobe((grain-.58)*9.);
    float body=dLobe(q.y*9.);
    vec3 color=mix(bruise*.18,pitchInk*.36,scale.r)*scale.g;
    color+=amethyst*body*pitting*scale.x*(.18+.27*grow);
    color*=1.-.91*scorch;
    color+=mix(vec3(.337,.183,.645),amethyst,scale.x)*body*contact*(.145+.63*vein+.43*pitting)*grow;
    color+=wine*front*(.27+.65*scab.x)*body*grow;
    color+=lilac*front*vein*body*.43*grow;
    color+=wine*dSpot(q*vec2(21.,34.))*impact;
    if(c.full>.5){
      // Irregular corrosive smoke emerges from the advancing front.
      vec2 vapour=vec2(q.x+.042*(fog.x-.51),q.y-.084*t);
      vec4 fume=inkCloud(vapour*vec2(18.,8.)+.69*scale.rg);
      float steam=smoothstep(-.042,.059,q.y)*dFall(.115,.244,q.y);
      float ash=dLobe((fume.x-.56)*9.)*steam;
      float wake=residue*envelope(z-.45-1.91*x-.93*q.y,.52,1.21)*smoothstep(.0,.14,z);
      color+=mix(amethyst,lilac,.44*fume.y)*ash*fume.g*(.18+.9*wake);
      if(c.high>.5){
        color+=wine*chips(vapour+.021*fume.yw,37.,t,.54)*body*wake;
        color+=amethyst*ash*wake*dSoft((fume.y-.57)*24.);
        float plume=residue*envelope(z-.73-2.11*x-2.42*q.y,.74,.9);
        float blister=dLobe((fume.w+.29*fume.r-.731)*14.);
        color+=mix(amethyst,lilac,.54*fume.g)*steam*plume*(.21+.49*blister);
        vec2 embers=vec2(q.x-.012*sin(q.y*33.+t),q.y-.108*t);
        color+=wine*dDust(embers,29.,t,.18)*steam*plume*1.5;
      }
    }
    return color;
  }
`,v=`  vec3 blighted(vec2 p,Cast c){
    float t=c.t,y=p.y;
    float rate=3.62+.87*fract(c.s);
    float a=mod(t,rate);
    float early=mix(1.,.37+.63*c.high,smoothstep(3.09,3.56,t));
    float origin=uAspect*(uB==3.?.048:.949);
    float x=p.x-origin;
    float k=a-1.328;
    float impact=envelope(k-.059,.068,.49)*early;
    float hanging=envelope(a-.635,.613,.15);
    float form=smoothstep(.01,.618,a)*dFall(1.313,1.354,a);
    float elongation=smoothstep(.09,.68,a);
    float distanceY=.024+.061*elongation+.692*pow(max(.0,(a-.68)/.648),2.);
    float height=.903-distanceY;
    float r=.0117*(.64+.18*c.full+.18*c.high)*form;
    vec2 wind=p+vec2(.013*t,-.017*t)+c.s;
    vec4 fog=inkCloud(wind*vec2(7.,10.));
    float lift=c.first+.46*c.tail+.78*c.next;
    vec3 col=vec3(.015,.009,.024)+bruise*fog.y*fog.x*.58;
    col+=pitchInk*dLobe(x*18.)*fog.z*(.17+.58*lift);
    if(y>.56){
      vec2 surface=vec2(11.*p.x,15.*y+.17*t)+c.s;
      vec4 skin=inkCloud(surface+.23*fog.wy);
      vec4 cap=dTap(surface*5.41+skin.xw*1.61);
      float drop=.038*elongation*dLobe(38.*x)*dFall(.68,.94,a);
      float bulge=.12*pow(max(.0,skin.y-.21),2.);
      float roof=.939+.052*(skin.r-.5)-bulge-.036*(skin.z-.42)-drop;
      float edge=y-roof;
      float fold=dLobe(edge*28.);
      float halo=dLobe((edge+.036)*10.);
      float grain=cap.r*skin.z;
      float seam=dSoft((skin.x+.17*cap.y-.565)*22.);
      vec3 back=mix(thistle*.49,amethyst*.58,skin.z)*halo*fog.y;
      vec3 tar=blackTar+bruise*.38*grain;
      tar+=mix(pitchInk,amethyst,.61*seam)*skin.g*(.22+.57*lift)*(.25+.93*grain);
      tar+=wine*seam*fold*grain*(.24+.56*c.full);
      vec3 gate=mix(back,tar,smoothstep(-.003,.002,edge));
      gate+=mix(amethyst,lilac,.38*skin.g)*dSoft(edge*234.)*(.5+.59*cap.x);
      gate+=wine*fold*grain*(.22+.33*lift);
      float tail=dLobe(x*71.)*smoothstep(.0,.039,y-.847);
      gate+=pitchInk*tail*(.32+.45*lift);
      if(c.high>.5){
        float branch=(uB==3.?.22:.57)*uAspect;
        float lifetime=3.26+.53*fract(3.8*uSeed);
        float age=mod(t+.77,lifetime);
        float swell=smoothstep(.07,1.72,age);
        float radius=.016*swell*dFall(1.99,2.34,age);
        float tip=.924-.079*swell-.65*pow(max(.0,age-1.81),2.);
        float offset=(p.x-branch)+.004*sin(38.*y+.86*t);
        float link=smoothstep(tip,tip+.012,y)*dFall(.918,.954,y)*dFall(1.79,1.98,age)*swell;
        float crossSection=.0024+.019*smoothstep(.85,.947,y)+.008*dLobe((y-tip)*43.);
        float neck=abs(offset)-crossSection*(.94+.29*skin.y);
        gate=mix(gate,blackTar+pitchInk*.36*cap.g,link*dFall(-.003,.003,neck));
        gate+=amethyst*dSoft(neck*418.)*link*.48;
        gate=sap(gate,vec2(offset,y-tip),radius,.76,c.s);
      }
      if(c.high>.5){
        float puff=dLobe((edge+.037)*16.);
        gate+=amethyst*chips(wind+.021*fog.xy,24.,t,.67)*puff*.86;
        gate+=wine*grain*dSoft((skin.y-.54)*31.)*fold;
      }
      col=mix(col,gate,smoothstep(.59,.797,y));
    }
    if(y<.39){
      float grow=(.57+.11*c.full+.32*c.high)*early;
      // The farthest live patch can outlast a short droplet cycle.
      // Return its reaction terms to the stationary bed before wrap.
      float residue=dFall(rate-.73,rate,a);
      vec3 rot=canker(p,c,fog,k,origin,grow,impact,residue);
      col+=rot*dFall(.27,.39,y);
    }
    // One liquid filament stretches until it pinches through. The foot
    // of the filament stays on the bead, independent of frame rate.
    if(r>.0001){
      float strand=smoothstep(height-.002,height+.008,y)*dFall(.899,.939,y);
      float width=(.002+.004*hanging+.009*smoothstep(.846,.907,y))*(1.-smoothstep(.683,.765,a));
      float thread=dFall(width*.69,width+.0012,abs(x))*strand;
      col=mix(col,blackTar,thread*.91*form*dFall(.677,.76,a));
      col+=amethyst*dSoft((abs(x)-width)*797.)*strand*form*dFall(.68,.775,a)*.63;
      col=sap(col,vec2(x,y-height),r,hanging,c.s);
    }
    col+=mix(amethyst,thistle,fog.x)*dDust(wind,31.,t,.124)*(.22+.5*c.full);
    return col*(.69+.16*c.full+.15*c.high)*(.42+.58*smoothstep(.0,.103,y));
  }
`,m=p+g+u+v,w=`
  ${e}
${t}  ${m}

${o}${a}${l}${c}${s}${i}    if(uB==2.||uB==3.)return blighted(p,c);
${r}      if(uB==.0)above=devour(p,c,force);
      else if(uB==1.)above=consume(p,c,force);
      else{
${f}      }
      col=mix(col,above,visibility);
    }
    if(y<.41&&uB==1.){
${d}    }else if(y<.41){
${n}    }
${h}`;export{w as sinkMire};
