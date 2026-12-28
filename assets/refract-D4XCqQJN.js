function o(e){const l=e.includes("中段转向")?1:e.includes("厚层慢起")?2:e.includes("短蓄")?3:e.includes("末端聚点")?4:e.includes("两段轻重")?5:e.includes("一处集中")?6:e.includes("轻小脉冲")?7:/两侧分别|两层同刻/.test(e)?8:e.includes("窄反光")?9:e.includes("局部折返")?10:e.includes("自下而上")?11:e.includes("遮挡面")?12:e.includes("短折线")?13:e.includes("波面")?14:e.includes("低处受压")?15:e.includes("多层薄面")?16:e.includes("斜光")?17:0,t=e.includes("横风")?1:e.includes("回卷")?2:e.includes("偏折")?3:e.includes("压低")?4:e.includes("顿挫")?5:e.includes("淡影")?6:e.includes("起伏")?7:e.includes("低位")?8:e.includes("跳跃")?9:0;return[l,e.includes("异色")?-1:t]}const a=`
float prBell(float x){ return exp2(-x*x); }
float prPeak(float x){ return 1./(1.+x*x); }
const vec3 prIvory=vec3(1.,.901,.721);
const vec3 prIce=vec3(.40,.775,1.);
const vec3 prPeach=vec3(1.,.523,.421);

// The footprint expands continuously from the illuminated patch. Each tint
// occupies a slightly different emergent direction, not an overlaid rainbow.
vec3 prSheaf(vec2 p, vec2 dir, float opening, float dispersion, float phase, float reach){
  vec2 d=dir*inversesqrt(max(.00001,dot(dir,dir)));
  float s=dot(p,d), x=dot(p,vec2(-d.y,d.x));
  float along=max(s,0.);
  float radius=.010+along*opening;
  float a=x/radius;
  float spread=dispersion*along/(along+.035);
  float fall=smoothstep(-.012,.010,s)*prBell(along/reach);
  float v=texture2D(uNoise,(vec2(10.*a+phase,18.6)+.5)/256.).g;
  float silk=.32+.48*v+.24*prBell(a*3.6);
  vec3 split=prIce*prBell((a+spread)*2.20)+prPeach*prBell((a-spread)*2.2);
  vec3 core=vec3(.923,.954,1.)*(.42*prBell(a*2.4)+.21*prBell(a*.82));
  return fall*(core+split*.52)*silk;
}

// Shallow grazing incidence. Bright caustics exist only on the touched part
// of the rippled interface. The rest dissolves into the surrounding air.
vec3 prFilm(vec2 p, float slope,float phase,float width, float pixel){
  float u=p.x;
  float bend=sin(18.*u+phase)*.045-.28*u;
  float v=p.y-u*(slope+bend);
  float thickness=.0016+pixel*.62+.013*abs(u);
  float t=v/thickness;
  float edge=prPeak(t)*prBell(u/width);
  float under=prBell((v+.011)*45.)*prBell(u/(width*1.65));
  float gleam=prBell(5.*u+.66*sin(phase*.91));
  vec3 lip=mix(prIce,prIvory,smoothstep(-.06,.05,u+.02*sin(phase)));
  return lip*(edge*(.23+.69*gleam)+under*.19);
}

// Noise lookup is immutable per cell. Drift the domain, never the seed.
// Streaks, pinpoints and defocused motes all die before reaching a cell edge.
vec3 prCluster(vec2 q,float scale,float travel,float tick,float pixel,float nearMix,float budget){
  vec2 grid=q*scale-vec2(travel,0.);
  vec2 id=floor(grid);
  vec4 rnd=texture2D(uNoise,(id+vec2(76.5,113.5))/256.);
  vec2 d=fract(grid)-.5-(rnd.xy-.5)*vec2(.49,.71);
  float halo=.018+.030*rnd.z+nearMix*.036;
  float core=max(halo*.22,pixel*scale*.58);
  float r2=dot(d,d);
  float pulse=sin(tick*(.68+rnd.y)+rnd.x*42.);
  float flash=.32+.68*prBell((1.-pulse)*2.);
  float glow=exp2(-r2/(halo*halo))*.26;
  float dust=prPeak(r2/(core*core))*.97;
  float rare=smoothstep(.76,.98,rnd.z);
  float tail=prBell(d.y/core)*prBell((d.x+.068)*11.5)*rare;
  float duty=smoothstep(1.-budget,1.-budget+.12,rnd.w);
  float gain=(.25+1.2*rnd.z*rnd.z)*flash*duty;
  return mix(vec3(.51,.74,1.),prIvory,rnd.x)*(dust+glow+.58*tail)*gain;
}

// A small family of glancing meteors. Motion is integrated in the positive
// direction. The head sweeps across the ridge, followed by a softer companion.
float prNeedle(vec2 p, float offset,float dist,float px){
  float s=p.x-offset;
  float core=px*.68+.00054;
  float taper=smoothstep(-dist,-.022,s)*(1.-smoothstep(.0,.007,s));
  float head=prPeak(s/.0023)*prPeak(p.y/(core*1.55));
  float tail=prPeak(p.y/core)*taper;
  float haze=prBell(s/.024)*prBell(p.y/.005);
  return head+.54*tail+.19*haze;
}

vec3 renderScene(vec2 uv){
  float t=uAge, k=6.28318*uSeed;
  float level=step(2.5,uTier), royal=step(3.5,uTier);
  float px=max(.0004,fwidth(uv.y));
  float top=clamp(uCard.w,.58,.885), foot=clamp(uCard.y,.10,.41);
  float asp=uAspect;
  vec2 p=vec2((uv.x-.5)*asp,uv.y);
  // A crosswind enters from the opposite bank. The beam, incidence point
  // and all of its reflected light travel together in this optical space.
  if(uB==1.||uA==9.||uA==11.||uA==15.)p.x=-p.x;
  float slow=t*.43+k;
  float wind=0., wave=0., lift=0.;
  if(uB==1.) wind=.046*sin(.76*t+k);
  if(uB==2.) wind=.038*sin(1.18*t+k);
  if(uB==3.||uA==10.) wind=.024*cos(.66*t+k);
  if(uB==4.) lift=-.017;
  if(uA==14.||uB==7.) wave=.008*sin(21.*p.x+1.42*t+k);
  if(uA==11.||uA==15.) lift=.035*(smoothstep(.16,.86,t)-.47);
  float delay=uA==2.?.115:uA==3.?.078:0.;
  float clock=max(0.,t-delay);
  float lean=uA==17.?.067:0.;
  float touch=smoothstep(.04,.26,clock);
  float opening=smoothstep(.15,.48,clock);
  float transfer=smoothstep(.39,.67,clock);
  float arc=prBell((clock-.39)*3.3);
  float peak=prBell((clock-.70)*2.86);
  float wake=prBell((clock-1.04)*2.34);
  float cadence=clock*.12+.47*(1.-exp(-1.83*clock));
  if(uA==1.) wind+=.047*(smoothstep(.33,.77,clock)-smoothstep(.88,1.8,clock));
  if(uA==5.) arc+=.56*prBell((clock-.92)*7.);
  if(uA==6.) arc*=1.34*(1.-smoothstep(.45,.72,clock));
  if(uA==7.) arc*=.57;
  if(uA==2.) wake*=.62;
  if(uA==3.) arc=.47*arc+.71*prBell((clock-.28)*8.);
  if(uA==16.) arc+=.41*prBell((clock-.94)*6.);
  if(uA==4.) lift+=.04*prBell((clock-.8)*4.);
  if(uA==13.||uB==9.) lift+=.012*sin(t*5.)*sin(t*3.);
  if(uB==5.) cadence+=.054*smoothstep(.77,.91,t);
  // Fixed angular geometry, with the two receiving layers both clear of the card.
  vec2 A=vec2(asp*(.193+.046*sin(slow)+wind+lean),
    top+(1.-top)*.60+.008*cos(.58*t+k)+lift*.46);
  vec2 B=vec2(asp*(-.123+.049*sin(slow*.83+2.4)+wind*.68),
    top+(1.-top)*.222+.009*sin(slow*1.34)+lift*.27);
  if(uA==1.){
    A.x-=asp*.106;
    B.x-=asp*.09;
    A.y+=.009;
  }
  if(uA==2.)B.x+=asp*.119;
  // Internal reflection. Grazing light enters low on the left, catches the
  // underside of a higher layer and leaves it in a descending fan. The two
  // contact points are coupled to that layer, including at rest.
  if(uA==10.){
    float roll=sin(.77*t+k);
    A=vec2(asp*(-.251+.063*roll),top+(1.-top)*(.246+.045*cos(slow)));
    B=vec2(asp*(.16+.084*cos(.81*t+k)),top+(1.-top)*(.58+.068*roll));
  }
  if(uA==3.||uA==9.)A.x+=asp*.088;
  if(uA==8.){
    A.x-=asp*.184;
    B.x-=asp*.085;
  }
  if(uA==11.||uA==15.)B.y+=.022*lift/.035;
  B.y=max(top+.014,B.y);
  vec2 pa=p-A, pb=p-B;
  float sway=.12*sin(.53*t+k);
  if(uB==1.)sway+=.25*sin(.68*t+1.7);
  if(uA==8.)sway+=.41;
  if(uA==1.)sway+=.66;
  if(uA==9.)sway-=.35;
  if(uA==2.)sway-=.33;
  float clock2=k+.66*t;
  float fan=.39+level*.21+royal*.08+.055*sin(clock2);
  if(uA==9.)fan*=.48;
  if(uA==10.)fan*=.36+.18*peak;
  if(uA==11.)fan*=.72+.39*opening;
  if(uA==2.)fan*=1.23-.26*smoothstep(.64,1.31,clock);
  if(uA==3.)fan*=.59+.66*smoothstep(.23,.78,clock);
  if(uA==4.)fan*=1.-.47*prBell((clock-.84)*4.);
  if(uA==6.)fan*=.76;
  float disperse=.59+.17*level+.09*sin(slow);
  if(uB<0.)disperse*=.42+.75*prBell((clock-.54)*4.);
  // Turbulence belongs to the atmosphere. Stars and ray centres never sample
  // rapidly advected noise; this keeps both the trajectories and highlights stable.
  vec2 st=vec2(p.x,p.y+wave);
  vec2 m=vec2(st.x*.78-st.y*.62,st.y*.78+st.x*.62);
  vec2 f=m*vec2(3.4,9.4)+vec2(.55*k+.036*t,.047*t);
  float cloud=noise2(f)*.56+noise2(f*2.17+vec2(.11*t,4.1))*.29+noise2(f*5.7+8.5)*.15;
  float ridge=prBell((m.y-.78+.157*(cloud-.48))/.107);
  float deep=prBell((m.y-.151+.23*(cloud-.5))/.136);
  float sky=.18+level*.46+royal*.30;
  float space=.12+.74*cloud*cloud;
  vec3 c=vec3(.014,.022,.064)+vec3(.049,.075,.116)*space;
  c+=sky*(ridge*vec3(.23,.21,.41)+deep*vec3(.23,.125,.24))*space;
  // Incident bundle, contact and first exit. B lies on the exit axis of A.
  vec2 lightSource=uA==10.?vec2(-.87,.64+sway):vec2(.53+sway,.9);
  vec3 incoming=prSheaf(pa,lightSource,.64,.14,slow,.24);
  float ingress=.40+.35*level+.13*royal+.57*arc;
  vec3 optic=incoming*ingress;
  if(uA==8.)optic+=prSheaf(pa,vec2(-.87,.455),.35,.36,-slow,.34)*(.52+.45*arc);
  vec2 rayA=pa-vec2(0.,wave);
  float gap=length(A-B);
  if(uA==10.){
    float inside=sat(dot(pa,B-A)/max(.00001,gap*gap));
    rayA.y-=.033*inside*(1.-inside)*sin(pa.x*13.+slow);
  }
  if (uA==15.)rayA.y-=.024*sat(-pa.x*6.)*prBell((clock-.52)*3.9);
  float through=opening*(.18+.48*level+.15*royal+.61*arc);
  vec3 chord=prSheaf(rayA,B-A,fan,disperse,clock2,gap*1.65);
  if(uA==16.)through*=.72+.36*prBell(1.84*sin(pa.x*23.+2.1*t));
  if(uA==13.)through*=.72+.59*prBell(3.1*sin(pa.x*37.+2.8*t));
  optic+=chord*through;
  // A moving return is local to the transmitting sheet. It never reverses
  // the stars, atmosphere or the opening clock.
  if(uA==1.){
    float back=prBell((clock-1.08)*3.9);
    float drift=.43+.22*sin(1.24*t+k);
    optic+=chord*(back+.16*level)*prBell(15.*(pa.x+gap*drift-.22*(clock-1.08)));
  }
  float gleamA=touch*(.19+.29*level+.08*royal+.61*arc);
  optic+=prFilm(rayA,.13+.04*sway,slow,.083,px)*gleamA;
  optic+=prIvory*prPeak(length(pa)/.017)*gleamA*.52;
  if(level>.5){
    vec2 plane=pb-vec2(0.,wave*.77);
    float catchLight=transfer*(.43+.27*royal+.59*peak);
    optic+=prFilm(plane,-.21,clock2*.72,.072,px)*catchLight;
    // Height of the outbound ray on the right clears the card before descending.
    vec2 left=uA==10.?vec2(.27+sway,-1.):vec2(-.56+.22*sway,-.86);
    optic+=prSheaf(plane,left,.56,disperse*.7,-slow,.355)*catchLight;
    if(royal>.5){
      vec2 right=uA==10.?vec2(.94,-.45+.12*sin(slow)):vec2(.94,-.129+.047*sin(slow));
      optic+=prSheaf(plane,right,.43,disperse,-clock2,.46)*catchLight*.87;
      optic+=prIce*prPeak(length(pb)/.014)*catchLight*.53;
    }
  }
  float occlusion=uA==12.||uB==6.?1.-.66*prBell((p.x+.072*sin(clock2)+.32*(p.y-.8))/.06):1.;
  if(uA==12.)occlusion*=.75+.25*sin(t*.57+p.x*14.);
  c+=optic*(.52+.61*cloud)*occlusion;
  // Upper river and lower reflection. Sparse star groups drift along the river,
  // so the current can still be read where the centre is obscured.
  float dip=uB==8.?-.022:0.;
  float bed=foot*.724+dip+.052*sin(p.x*5.5-slow*.27)+.036*p.x;
  // The T4 wave travels down from the second contact. It lights a drifting
  // shoal before a veiled reflection reaches the lower opposite edge.
  if(uA==10.)bed=foot*.78-.13*p.x+.026*sin(slow+7.*p.x);
  float arrival=smoothstep(.51,.87,clock-.26*sat(B.y-p.y));
  float crest=prBell((clock-.66-.65*sat(B.y-p.y))*3.6);
  float edge=abs(uv.x-.5);
  float rim=smoothstep(.24,.55,edge);
  float edgeMist=prBell((p.y-.44-.17*uv.x)/.21)*rim;
  float veil=prBell((m.y-.60+.069*(cloud-.5))/.142);
  float bottomFlow=noise2(f*vec2(1.7,2.1)+vec2(.05*t,-.014*t));
  float bend=.03*(bottomFlow-.48)+.013*(cloud-.48);
  float shoal=prBell((p.y-bed+bend)/(.011+.018*bottomFlow));
  float reflected=prBell((p.y-bed+.023+bend*.53)/.071);
  float tide=(.12+.29*level+.52*royal)*arrival;
  float heat=.16+.53*royal*crest+.19*bottomFlow;
  float crossing=prBell((p.x+.048-.14*sin(t*.39+k))/.15);
  vec3 pearl=mix(vec3(.56,.32,.78),vec3(.31,.68,.97),sat(cloud+.28*sin(slow)));
  c+=pearl*heat*tide*(.16+.84*crossing)*(.58*reflected+shoal*(.18+bottomFlow*.57));
  c+=mix(prIce,prPeach,veil)*edgeMist*tide*(.16+.19*crest)*(.31+cloud);

  float along=p.y-bed;
  float low=prBell(along/.085);
  float bank=prBell((p.y-B.y-.26*pb.x+.52*pb.x*pb.x)/.076);
  float volume=low*.64+bank*.84+sat(dot(optic,vec3(.32,.48,.20)))+tide*(.48*edgeMist+.41*shoal);
  c+=sky*low*vec3(.088,.12,.27)*space*(1.+wake);
  vec2 flow=m*vec2(-1.,1.);
  c+=prCluster(flow,40.,.24*t,1.2*t,px,0.,.32+.24*level)*(.24+.47*volume);
  if(level>.5){
    vec2 ribbon=vec2(-p.x,p.y-B.y-pb.x*.26+.52*pb.x*pb.x);
    if(uB==2.)ribbon.y+=.12*pb.x*sin(pb.x*12.+clock2);
    vec2 floorFlow=vec2(p.x,along);
    vec2 stream=mix(floorFlow,ribbon,step(.49,p.y));
    // Hide the phase boundary between the upper and lower streams.
    float river=smoothstep(.024,.103,abs(p.y-.49));
    volume*=river;
    float group=.29+.71*prBell(1.35*sin(16.*stream.x-2.8*cadence+k));
    c+=prCluster(stream,21.,1.88*cadence,1.61*t+.6,px,.03,.62)*
       (volume*group*(.64+.36*royal+.64*peak));
    float transit=fract(.162*t+.293*(1.-exp(-1.9*t)));
    float head=(transit*2.72-1.32)*asp;
    vec2 lane=stream-vec2(0.,.008+.012*sin(slow));
    float visibility=river*(.6+.4*peak)*prBell((p.y-B.y)/.18);
    float train=prNeedle(lane,head,.12,px)+.56*prNeedle(lane+vec2(.034+.016*sin(t),.017),head,.078,px);
    float crossingHead=asp*(fract(.197*t+.59+.113*(1.-exp(-2.1*t)))*2.9-1.24);
    train+=.54*prNeedle(lane+vec2(.02*lane.x,-.025-.011*cos(slow)),crossingHead,.073,px);
    c+=prIvory*train*visibility;
    if(royal>.5){
      float nearLight=transfer*(.58+.85*wake);
      if(uA==2.)nearLight*=1.-.45*smoothstep(.79,1.19,clock);
      if(uA==7.)nearLight*=.55+.36*prBell(3.*sin(.58*t+k));
      c+=prCluster(stream+vec2(.31,.18),9.,1.13*cadence,1.1*t+1.9,px,.55,.58)*
         volume*nearLight;
      float pass=fract(.124*t+.235*(1.-exp(-1.32*t))+.058);
      float nearHead=(pass*3.15-1.4)*asp;
      float line=prNeedle(floorFlow,nearHead,.168,px)+
         .61*prNeedle(floorFlow+vec2(.067+.018*cos(t),-.016),nearHead,.126,px);
      float follower=(pass*3.4-1.74)*asp;
      line+=.69*prNeedle(floorFlow+vec2(0.,.010+.041*p.x),follower,.098,px);
      c+=mix(prIce,prIvory,cloud)*line*nearLight*prBell(along/.072);
    }
  }
  // Soft peak guard for the overlapping star and film highlights.
  float high=max(c.x,max(c.y,c.z));
  return c/(1.+.74*max(0.,high-1.02));
}
`;export{a as refract,o as refractForm};
