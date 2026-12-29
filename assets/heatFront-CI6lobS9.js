import{h as e,m as t,p as o,a,e as l,b as s,v as f}from"./combustion-BdLUHYlA.js";import{l as r}from"./electric-DJ6Rompv.js";import{w as c}from"./optics-CUrS9JAq.js";import{m as i,f as h}from"./heat-D0didjbR.js";import{a as n}from"./clock-Gm1iEBQJ.js";import"./cinders-Ib2SXoRB.js";const d=`
  vec3 windCloud(vec2 p,Cast c,float age,float force){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    float transport=.156*t;
    // Small buoyant roll at the head, with the warmer skin drawn out
    // behind it. Relative coordinates do not control the noise clock.
    float height=.846+.079*x+.01*sin(13.*p.x-.74*t+c.s);
    float v=y-height;
    float behind=age-.044*x-.08*v;
    float core=behind-.072;
    vec2 rel=vec2(.46*core,v);
    float wheel=dSpot((rel-vec2(.028,.02))*vec2(9.,12.));
    vec2 lift=vec2(p.x-transport+c.s,y-.043*t);
    vec4 air=dTap(lift*vec2(6.,9.));
    vec2 fold=lift+vec2(-v,rel.x)*(.44*wheel*force);
    vec2 scroll=vec2(fold.x*8.7,fold.y*14.);
    vec4 g=forgeFlow(scroll+air.wz*.64);
    vec4 f=dTap(scroll*vec2(3.1,5.4)+g.yx*2.4);
    float filaments=.69*g.x+.31*f.y;
    float crest=v+.132*(g.y-.5)+.041*(f.x-.5)-.023*wheel*force;
    crest+=.048*(air.x-.5);
    float wisps=smoothstep(.33,.68,.41*f.z+.59*g.w);
    float bow=behind-.32*(air.b-.5)-.286*(g.y-.5)-.094*(f.w-.5);
    bow-=6.1*v*v-.33*v;
    float wind=smoothstep(-.162,.018,bow)*dFall(.086,.686,bow)*force;
    float rim=dLobe((bow+.024)*16.)*force;
    float wake=envelope(behind-.26,.22,.744)*force;
    float thickness=1./(.063+.021*wind);
    float shape=dLobe(crest*thickness);
    float seam=crest+.17*(filaments-.48);
    float fire=dSoft(seam*55.);
    float fringe=dLobe((seam-.045*(f.w-.43))*87.);
    float fuel=smoothstep(.2,.66,.52*g.g+.48*f.z);
    float smoke=smoothstep(.19,.69,.41*g.w+.59*air.g);
    float glowing=.073+.12*c.full+.057*c.high+.31*smoke;
    vec3 light=ruby*shape*(.27*glowing+.33*wind+.12*wake)*smoke;
    light+=brFlame((glowing+.55*wind+.36*rim)*(.52+.87*f.y))*
      (shape*(.072+.32*fire)+fire*(.18+.62*filaments));
    light+=hotAsh*(rim+.38*wind)*shape*(.15+fire)*(.18+.74*wheel);
    light+=sunCore*(fringe*.28+shape*.62)*rim*fuel;
    light+=brFlame(.39+.31*f.r+.22*wind)*shape*wind*(.13+.66*wisps);
    if(c.full>.5){
      // A second, slower layer rolls up and cools in the wake.
      float second=v-.073+.12*(g.x-.54)+.062*(f.w-.53)-.06*(air.r-.47);
      float edgeGlow=dLobe(second*43.)+.33*dSoft(second*13.);
      light+=brFlame(.085+.46*filaments+.27*wind+.24*wake)*edgeGlow*(.11+.52*smoke);
    }
    if(c.high>.5){
      float rake=dLobe((v+.027+.148*(g.z-.5)+.054*(f.y-.5))*98.);
      float splinter=smoothstep(.35,.73,.51*f.y+.49*g.b);
      light+=sunCore*rake*wind*(.11+.48*splinter);
      light+=hotAsh*.36*wheel*rim*dLobe(v*11.);
      vec4 row=dTap(vec2(lift.x*10.,lift.y*82.+.72*g.b));
      float streak=dLobe((row.z-.51)*12.)*smoothstep(.31,.79,row.g);
      light+=hotAsh*wake*streak*dLobe((v-.032)*14.)*(.42+.56*air.y);
    }
    return light*smoothstep(.627,.78,y);
  }
`,g=`  vec3 gustScene(vec2 p,Cast c){
    float x=p.x/uAspect,y=p.y;
    float t=c.t;
    // Time since arrival, increasing left to right with a small
    // ground lag. The reset occurs well outside the viewport.
    float at=1.024*(x-.5);
    float age=c.lapse-at;
    float force=.69+.18*c.full+.13*c.high;
    if(t>2.88){
      age=c.cycle-at*1.38;
      force=c.full*(.36+.41*c.high);
    }
    float pulse=envelope(age-.087,.253,.76)*force;
    if(uCut==3.&&t<=2.88){
      pulse+=.57*envelope(age-1.017,.21,.76);
    }
    float groundTime=age-.102+.19*(y-.16);
    float heat=envelope(groundTime-.068,.172,.66)*force;
    float after=envelope(groundTime-.314,.282,.862)*force;
    if(uCut==7.)after*=.51;
    vec2 lift=p+vec2(c.s-.141*t,-.047*t);
    vec4 distant=dTap(lift*vec2(5.4,9.1));
    vec4 coals=dTap(lift*vec2(13.,28.)+1.25*distant.xy);
    float haze=.21+.39*distant.z+.4*coals.y;
    vec3 sky=vec3(.035,.006,.019)+vec3(.157,.023,.02)*distant.w;
    sky+=ruby*haze*haze*(.06+.13*c.full+.34*pulse+.19*after);
    if(y>.61)sky+=windCloud(p,c,age,force);
    if(y<.46){
      // The strata stay fixed while a moving hot spot lights their edges.
      float imprint=heat+.53*after;
      sky+=magma(p,c,.46*uAspect,imprint,1.)*(.79+.33*heat);
      vec2 drift=vec2(p.x-.208*t+c.s,(y-.087)-.073*t);
      vec4 gas=forgeFlow(drift*vec2(8.2,21.)+1.24*coals.zw);
      float river=y-.153+.113*(gas.z-.52)-.037*x;
      float brush=dLobe((river-.084*(coals.x-.46))*29.);
      float smoke=dLobe((river-.064)*15.)*(.43+.55*gas.x);
      float body=.11+.17*c.full+.102*c.high+.49*heat+.28*after;
      vec3 fire=brFlame(body*(.53+.83*gas.g))*(.68*brush+.24*smoke);
      fire+=hotAsh*imprint*brush*gas.w;
      float crack=dLobe((gas.r-.51)*16.)*smoothstep(.35,.74,coals.x);
      fire+=hotAsh*heat*crack*smoke;
      if(c.high>.5){
        float rake=dSoft((river+.06+.085*(gas.y-.5))*69.);
        fire+=brFlame(.36+.51*gas.w)*rake*(.21+after);
      }
      sky+=fire*dFall(.278,.442,y);
    }
    vec2 sparks=vec2(lift.x*.58,lift.y-.012*distant.x+.007*sin(13.*lift.x+t));
    sky+=hotAsh*dDust(sparks,56.,t,.11)*(.37+.52*c.full+1.74*pulse);
    if(c.high>.5){
      vec2 gust=vec2((p.x-.323*t)*.26,y-.084*t-.017*distant.y);
      sky+=sunCore*dDust(gust,61.,t,.069)*(.39+1.64*pulse);
    }
    return sky*(.62+.23*c.full+.15*c.high)*(.53+.47*smoothstep(.0,.135,y));
  }
`,p=d+g,v=`  vec3 conductor(vec2 p,float ground,float seed,Cast c,float age,float charge){
    float d=1.-p.y;
    float forkSeed=seed+.41;
    float bend=.147+.075*fract(seed);
    float offset=channelOffset(d,seed)*smoothstep(.0,.104,abs(p.y-.146));
    float axis=ground-bend*(p.y-.146);
    float x=p.x-axis-offset;
    float leader=smoothstep(-.011,.006,age+.079-.082*d);
    float stroke=envelope(age-.014*p.y,.021,.124);
    float ember=envelope(age-.048,.065,.203);
    float core=dLobe(x*(517.-117.*stroke));
    float haze=dSoft(75.*x);
    vec3 arc=vec3(.98,1.06,1.32)*core*(.09+3.04*stroke);
    arc+=hotAsh*dSoft(179.*x)*(.07+.82*stroke+.13*ember);
    arc+=ruby*(.075+.48*stroke+.35*ember)*(haze+dLobe(24.*x)*.51);
    if(c.full>.5&&p.y>.57){
      float a=d-.058;
      float branch=p.x-ground+bend*(p.y-.146)-channelOffset(.058,seed);
      branch+=.67*a-(channelOffset(a,forkSeed)-channelOffset(.0,forkSeed))*.59;
      float l=smoothstep(-.002,.004,a)*dFall(.082,.18,a);
      float glow=dSoft(branch*119.);
      arc+=l*(hotAsh*glow+.82*sunCore*dLobe(branch*647.))*(.065+1.32*stroke);
      if(c.high>.5){
        float b=d-.124;
        float right=p.x-ground+bend*(p.y-.146)-channelOffset(.124,seed);
        right-=1.13*b+.84*(channelOffset(b,seed+2.4)-channelOffset(.0,seed+2.4));
        float fork=smoothstep(-.002,.005,b)*dFall(.075,.164,b);
        arc+=fork*(sunCore*dLobe(right*573.)+hotAsh*.88*dSoft(right*86.))*(.07+1.6*stroke);
      }
    }
    return arc*leader*charge*dFall(.105,.216,age)*smoothstep(.127,.145,p.y);
  }
`,u=`  vec3 strikeScene(vec2 p,Cast c){
    float seed=c.s;
    float y=p.y,t=c.t;
    float gap=3.69+1.32*fract(5.11*uSeed);
    float age=c.lapse;
    float charge=.64+.17*c.full+.19*c.high;
    if(t>=2.88){
      float index=floor((t-2.88)/gap);
      seed+=index*1.27+4.59;
      age=c.cycle-.115*sin(seed*6.);
      charge=c.full*(.28+.37*c.high)*(.82+.18*sin(seed));
    }
    if(uCut==3.&&t<2.88&&age>.79){
      age-=.93;
      charge*=.73;
    }
    float vent=uAspect*(.539+.19*fract(3.14*c.s));
    float dx=p.x-vent;
    float snap=envelope(age-.014,.023,.141)*charge;
    float scorch=envelope(age-.069,.092,uCut==7.?.51:uCut==3.?.71:1.08)*charge;
    float pilot=envelope(age+.068,.126,.062)*charge;
    vec2 flow=p+vec2(c.s,-.077*t);
    vec4 n=dTap(flow*vec2(6.,8.));
    vec4 smoke=dTap(flow*vec2(14.,16.)+n.yw*1.7);
    float cloud=.28*n.r+.42*smoke.z+.3*n.b;
    float path=dx+.19*(y-.146)+.121*(n.y-.5);
    float vault=dLobe(path*6.)*smoothstep(.65,.93,y);
    float air=.18+.26*c.full+.16*c.high;
    vec3 sky=vec3(.041,.005,.014)+vec3(.106,.014,.018)*n.z*air;
    sky+=ruby*cloud*cloud*(.13+air*.36+vault*(air*.58+.47*scorch));
    sky+=hotAsh*vault*(.12*cloud+.43*pilot+.66*snap)*cloud;
    if(y<.43){
      float groundHeat=.37+.13*c.high+.19*(n.r+.53*smoke.x);
      float impact=dSpot(vec2(dx*19.,(y-.15)*35.));
      float lift=dSpot(vec2((dx+.12*(n.y-.5))*12.,(y-.183)*9.));
      sky+=magma(p,c,vent,scorch,.0);
      sky+=hotAsh*lift*(groundHeat*.29+scorch)*smoke.x;
      sky+=sunCore*impact*(1.97*snap+.5*scorch);
      if(c.full>.5){
        float travel=max(.0,age);
        float front=.265*travel;
        float pulse=dLobe((abs(dx)-front-.014*(smoke.x-.5))*46.);
        float falling=.146+.29*travel-.344*travel*travel;
        float scatter=dLobe((y-falling+.058*(n.x-.5))*28.);
        float flint=pulse*scatter*envelope(age-.162,.172,.68);
        sky+=brFlame(.56+.48*smoke.y)*flint*charge*(.48+.74*c.high);
        if(c.high>.5){
          // Charge spreads through a fixed seam and leaves the coarse
          // mineral veining visible after the strike.
          vec4 cleft=dTap(vec2(dx*21.+c.s,y*15.));
          float fissure=y-.118+.12*dx+.071*(cleft.z-.5)+.023*(cleft.y-.5);
          float spread=envelope(age-.098-1.29*abs(dx),.12,.5)*charge;
          float coals=dSoft(fissure*247.)+.32*dLobe(fissure*46.);
          sky+=brFlame(.27+.23*n.r+.62*spread)*coals*(.36+.87*cleft.g);
          sky+=ejecta(p,c,vent,scorch)*dFall(.284,.407,y);
        }
      }
    }
    if(age>-.11&&age<.23&&y>.125)sky+=conductor(p,vent,seed,c,age,charge);
    sky+=hotAsh*dDust(flow,39.,t,.109)*(.32+.64*c.full+scorch);
    if(c.high>.5){
      vec2 draft=flow+vec2(.021*sin(13.*y+t),-.055*t);
      sky+=sunCore*dDust(draft,58.,.92*t,.079)*(.26+.73*scorch);
    }
    return sky*(.58+.27*c.full+.15*c.high)*(.52+.48*smoothstep(.0,.119,y));
  }
`,m=`
`+r+v+u,C=`
  ${c}
  ${i}
  ${h}
  ${n}
${e}${t}${o}${a}${l}  ${m}
  ${p}
${s}    if(uB==.0)return strikeScene(p,c);
    if(uB==1.)return gustScene(p,c);
${f}`;export{C as heatFront};
