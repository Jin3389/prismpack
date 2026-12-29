import{w as e,b as a,d as t,t as s,p as o,a as l,c as r,e as c,f,g as p,h as d}from"./surface-BrmYJKpR.js";import{w as n}from"./optics-CUrS9JAq.js";import{t as i,r as h}from"./water-CQFUn7d7.js";import{a as g}from"./clock-Gm1iEBQJ.js";import"./particles-DPyuo4lO.js";const v=`
  float splashAge(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float splashEnergy(Cast c){
    return c.t<2.88?.69+.18*c.full+.13*c.high:c.full*(.42+.35*c.high);
  }
`,u=`  vec3 sprayFan(vec2 q,float age,float power,Cast c){
    // Invert a ballistic trajectory. Each launch velocity carries the
    // same grain through ascent, apex and descent. Clip beneath the crest.
    float flight=clamp(age+.035,.044,.88);
    vec2 v=vec2(q.x,q.y+.53*flight*flight)/flight;
    float fan=dLobe((abs(v.x)-.24)*4.3)*dLobe((v.y-.285)*8.6);
    float live=smoothstep(.0,.12,age)*dFall(.5,.83,age);
    float w=.22+.43*flight;
    vec3 beads=tmSpray(v*.173+c.s,.0,.0,1.,c.s);
    if(c.high>.5)beads+=.66*tmSpray(v*.278+1.62*c.s,.4,.0,1.,c.s);
    return beads*fan*live*power*(3.76-w)*smoothstep(-.013,.011,q.y);
  }
`,y=`  vec3 pointBreak(vec3 sky,vec2 p,Cast c){
    float age=splashAge(c);
    float energy=splashEnergy(c);
    float t=c.t;
    float dx=p.x-c.aim*uAspect;
    vec2 swell=tmSurface(p.x,t,.31,c.s);
    float sea=.894+.69*swell.x+.029*dx;
    float y=p.y-sea;
    float travel=abs(dx)*(.988+.094*sign(dx));
    float farTime=age-travel*2.72;
    // A single depression hands its volume to a rising jet and then a
    // trailing wave. The return begins when the cavity is nearly closed.
    float push=envelope(age,.201,.286)*energy;
    float rebound=envelope(age-.369,.247,.452)*energy;
    if(uCut==3.&&c.t<2.88){
      push+=.72*envelope(age-.93,.124,.227);
      rebound+=.63*envelope(age-1.274,.22,.41);
    }
    float run=max(.0,age);
    float flank=travel-.031-.202*run;
    float shoulder=dLobe(flank*38.)*envelope(age-.121,.234,.708)*energy;
    float tilt=clamp(dx*21.,-1.,1.);
    shoulder*=.85+.19*tilt;
    float ray=dLobe((dx-.009*swell.y)*27.);
    float wake=sin(11.1*farTime+.32*swell.y)*envelope(farTime-.222,.24,1.13);
    wake*=energy*(.77-.36*tilt)*dFall(.03,.39,travel);
    float offset=dx-(.032*run+.012*swell.y)*smoothstep(.097,.61,age);
    float h=-.059*push*dLobe(dx*28.)+.046*rebound*dLobe(offset*36.);
    h-=.015*rebound*dLobe((offset+.031)*31.);
    h+=.032*shoulder+.016*wake;
    vec4 foam=dTap(vec2(p.x*51.-.66*t,c.s+.43*t));
    h+=(foam.x-.5)*(.021*shoulder+.009*abs(wake)+.012*rebound*ray);
    float v=y-h;
    // Estimate sheet slope for grazing highlights and the caustic below.
    float slope=.69*swell.y+64.1*dx*push*dLobe(dx*28.)-82.65*offset*rebound*dLobe(offset*36.);
    slope-=64.*flank*shoulder*sign(dx);
    slope=1.36*slope/(.97+abs(slope));
    float steep=abs(slope)/(1.+abs(slope));
    float depth=max(.0,-v);
    float crest=shoulder+.88*abs(wake)+.52*ray*rebound;
    float pressure=dLobe((age-.18-depth*1.37)*6.4)*energy;
    float spread=.022+.39*depth;
    float shaft=dLobe((dx+.016*slope)/spread)*pressure;
    float pass=dLobe((depth-.052-.057*run)*12.)*ray*envelope(age-.32,.6,1.04);
    float activeWater=.14+.17*c.full+.12*c.high+.49*push;
    if(v<.009){
      vec2 bent=vec2((dx-.023*slope)*16.,depth*23.)+vec2(.32*t,-.41*t);
      vec2 net=blueNet(bent,.62*t);
      vec3 deep=vec3(.003,.026,.113)+cobalt*(.19+.32*net.y)*activeWater;
      deep+=pool*(.12*steep+.17*crest+.32*shaft+.17*pass*energy);
      deep+=net.x*(pool*(.21+.27*crest)+gleam*(.11+.73*shaft));
      float vein=dLobe((depth-.014-.018*steep-.013*foam.z)*108.);
      deep+=vein*(pool*.54+gleam*.19)*(.13+crest+.32*steep);
      sky=mix(sky,deep,dFall(-.005,.003,v)*dFall(.047,.232,depth));
    }
    if(c.high>.5&&depth<.164){
      // A glancing caustic on the far side lags the main wave.
      float refracted=depth-.038-.029*steep-.021*(foam.y-.5);
      float breath=dLobe((dx+.14*sin(.77*t+c.s))*13.);
      float trace=dLobe(refracted*89.)*smoothstep(.001,.023,depth);
      sky+=pool*trace*(.08+.39*breath+.35*crest)*foam.r;
    }
    float skim=dSoft(v*182.);
    float edge=dLobe(v*(496.-138.*steep));
    float lip=dLobe((v+.009+.013*foam.b+.003*slope)*287.);
    sky*=1.-.44*dLobe((v+.007)*161.)*(.44+.56*foam.w);
    sky+=gleam*lip*(.16+.41*crest)*smoothstep(.16,.67,foam.z)*c.full;
    sky+=pool*(skim*(.29+.61*foam.r+.39*crest)+dLobe(v*32.)*(.09+.26*crest));
    sky+=gleam*edge*(.19+.58*foam.z+steep+.65*crest);
    sky+=gleam*dSpot(vec2(dx*32.,v*41.))*push*1.15;
    sky+=gleam*skim*shoulder*foam.b*(.37+.91*c.high);
    if(c.full>.5&&age>.06&&age<.97){
      sky+=sprayFan(vec2(dx,y),age-.11,energy,c)*smoothstep(-.007,.007,v);
    }
    return sky;
  }
`,b=`  vec3 pressureWake(vec2 p,Cast c,vec2 veil){
    float a=splashAge(c)-.351;

    float energy=splashEnergy(c);
    vec2 q=p-vec2(c.aim*uAspect,.143);
    vec2 surface=vec2(q.x,2.46*q.y+.17*q.x);
    float radius=length(surface);
    float delay=a-2.74*radius;
    float strength=energy*envelope(a-.25,.31,1.17);
    float fold=dLobe((delay+.024*(veil.x-.5))*22.);
    vec4 broken=dTap(surface*24.+vec2(.17*c.t,-.28*c.t));
    float focus=dSpot(surface*vec2(23.,11.))*envelope(a,.115,.48);
    float flicker=smoothstep(.21,.83,broken.r+.25*veil.y);
    vec3 light=pool*fold*flicker*(.19+.41*c.full);
    if(c.high>.5){
      float back=dSoft((delay-.171-.053*broken.x)*41.);
      light+=gleam*(.14+.69*broken.y)*back*flicker;
      light+=pool*.41*dLobe(delay*6.)*broken.w;
    }
    if(uCut==3.&&c.t<2.88)focus+=.56*dSpot(surface*vec2(23.,11.))*envelope(a-.93,.112,.44);
    return (light*strength+gleam*focus*energy*.77)*dFall(.192,.348,p.y);
  }
`,m=v+u+y+b,C=`
  ${n}
  ${i}
  ${h}
  ${g}
${e}${a}${t}  ${m}
${s}${o}${l}    if(uB==.0){
${r}    }else if(uB==1.){
${c}    }else if(uB<=3.){
${f}    }else{
${p}    }
${d}`;export{C as tideLens};
