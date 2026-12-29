const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trainerStories-_0p3RUEG.js","./flightBatch-DrwTrEBF.js","./three-BGhJ2h_g.js","./index-B_9a-xoV.js","./BgmPlayer-B3KQUpjw.js","./BgmPlayer-D8pe4zHV.css","./index-BwEi5_Vo.css","./vfxGlslShared-CP5LZZ3B.js","./fields-CgeMxL5l.js","./Museum-uUPTyiLT.js","./cardFrame-DIBVbYyP.js","./GestureArbiter-ZUA2Ob7p.js","./ImprintFan-Jga6JGzx.js","./ImprintFan-Qo3ewxqw.css","./CardMesh-CKsHilxR.js","./ProofRedraw-DtKgzPQi.js","./Museum-C9BwkOci.css","./echoTrack-BYALopVy.js"])))=>i.map(i=>d[i]);
var Ho=Object.defineProperty;var _o=(t,e,o)=>e in t?Ho(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var g=(t,e,o)=>_o(t,typeof e!="symbol"?e+"":e,o);import{dH as Ae,_ as Bo}from"./index-B_9a-xoV.js";import{M as Y,d as V,B as Q,F as H,an as tt,m as M,D as re,aQ as bt,z as pt,aM as R,c as O,y as No,H as Z,P as wt,j as ot,C as se,ay as Go,aa as Vo,aP as $o}from"./three-BGhJ2h_g.js";import{t as kt,l as he}from"./Museum-uUPTyiLT.js";import{e as Se,G as Ge,U as qt,c as Uo,s as Yo}from"./vfxGlslShared-CP5LZZ3B.js";import{C as ie,L as Ko,R as me,P as at,D as ce,a as lt,S as Pe,b as Ve,F as At,E as Te,c as Fe,T as zt,I as St,d as $e,A as Xo,B as Pt,e as Tt,f as Ft}from"./fields-CgeMxL5l.js";import{f as C}from"./flightBatch-DrwTrEBF.js";import{E as ht}from"./echoTrack-BYALopVy.js";const Lt=`
  const vec3 amber=vec3(1.,.431,.077);
  const vec3 straw=vec3(1.,.747,.352);
  const vec3 blue=vec3(.206,.414,.752);
  float crestTime(){return smoothstep(.09,.94,t+.26*(1.-full));}
  vec2 sourcePos(){return vec2(.283,.606+.177*crestTime());}
  float airClock(){return .089*t+.27*smoothstep(.44,2.24,t);}
  float bankAt(vec2 p){
    vec2 a=vec2(3.2*p.x-airClock(),9.2*p.y+.24*sin(.67*t));
    float big=fbm3(a);
    return .74*big+.26*noise(a*3.76+vec2(3.18*big-.23*t,big));
  }
  float edgeAt(float x,float f){
    float lift=.128*royal*(1.-smoothstep(.41,1.56,t));
    return .552+.064*sin(4.37*x+.78*t)+.27*(f-.46)+lift;
  }
  ${ie+Ko+me}
  float firstLight(vec2 p){
    return t+.205*(1.-full)-arrival(p);
  }
  float flareAt(vec2 p){
    float a=firstLight(p);
    return exp(-sq(a*6.3))+.53*royal*exp(-sq((a-.39)*6.8));
  }
  float hold(){return smoothstep(1.98,3.44,t);}
  float veil(vec2 p, float n){
    float h=p.y-edgeAt(p.x,n);
    float puff=exp(-sq((h-.083+.033*sin(2.*t+p.x*6.))*15.));
    return max(1.-smoothstep(-.083,.095,h),.47*puff*smoothstep(.21,.68,n));
  }
  vec3 cloudEdge(vec2 p,float n){
    float key=.23+.77*smoothstep(.27,.76,n);
    float illum=.11+.27*gapAt(p)+.72*flareAt(p);
    return vec3(.038,.054,.106)+blue*key*.39+amber*key*illum*crestTime();
  }
  float rays(vec2 p){
    vec2 v=sourcePos()-p;
    return daylightFan(v)*(.32+1.27*pulse(1.31,.38)*royal+.62*gapAt(p)*hold());
  }
`,Jo=Lt+`
  vec3 daybreak(vec2 p){
    float light=crestTime(),bank=bankAt(p);
    float speed=airClock();
    vec2 d=(p-sourcePos())*vec2(asp,1.);
    float r=length(d);
    float lifted=light*(.69+.34*royal*pulse(.828,.287));
    float fine=fbm3(vec2(2.7*p.x-speed,p.y*25.+1.74*bank));
    vec3 sky=mix(vec3(.033,.056,.112),vec3(.094,.203,.392),.24+light*.66);
    sky*=.58+.38*bank;
    float horizon=pool(d.y+.09,.158)*(.21+.87*sq(fine+.27));
    sky+=vec3(.816,.275,.115)*(.11+lifted)*horizon;
    float gap=.37+.63*(1.-smoothstep(.39,.83,fine));
    sky+=amber*(.106+.94*lifted)*exp(-7.94*r)*(.55+.58*gap);
    sky+=straw*lifted*(3.25*(1.-smoothstep(.021,.030,r))+.83*pool(r,.061))*gap;
    sky+=straw*(.31+.53*royal*pulse(1.13,.32))*pool(r,.127)*light;
    sky+=straw*royal*pool(d.y,.0054)*pool(d.x,.169)*pulse(.86,.243);
    float farEdge=.467+.283*abs(p.x)-.112*noise(vec2(p.x*5.,2.))-.036*noise(vec2(49.*p.x,8.));
    float horizonMask=1.-smoothstep(-.005,.012,p.y-farEdge);
    vec3 distant=vec3(.042,.068,.142)+blue*(.112+.19*bank);
    distant+=amber*pool(p.y-farEdge,.026)*sq(bank+.31)*(.23+flareAt(p))*light;
    vec3 c=mix(sky,distant,horizonMask*full);
    c=mix(c,cloudEdge(p,bank),veil(p,bank));
    // After running down the rock the light catches successive cloud tops.
    // Only the lit edges travel. No UV displacement of the whole valley.
    float foam=fbm3(vec2(3.16*p.x+speed*.51,15.7*p.y+1.46*bank));
    float high=smoothstep(.33,.86,bank+.37*(foam-.4));
    float lip=pool(foam+bank*.54-.912,.116)*smoothstep(.28,.67,bank);
    float drop=firstLight(p)+.076*(foam-.49)+.173*bank;
    float ring=pool(drop,.17)+.64*pool(drop-.31,.13);
    float opening=royal*ring*light;
    float bloom=full*(.24+.54*gapAt(p)*hold())+.98*opening;
    float floorMask=1.-smoothstep(-.19,.53,p.y);
    vec3 mist=vec3(.029,.052,.105)+blue*(.173*foam+.38*high);
    mist+=mix(amber,straw,.36*high)*bloom*(.36*high+.65*lip+.096*bank);
    c=mix(c,mist,floorMask);
    c+=straw*rays(p)*full*light*(.112+.58*foam);
    c+=amber*royal*opening*(.12+.38*foam);
    return c*(1.-.81*smoothstep(.62,.997,-p.y));
  }
`,Qo=`
  precision highp float;
  uniform float t,asp,full,royal,uStrength,uOpen;
  varying vec3 point,face;
  varying float marble;
  ${Se}
  float pulse(float d,float w){return exp(-sq((t-d)/w));}
  ${Lt}
  void main(){
    vec2 p=point.xy;
    vec3 n=normalize(face+vec3(.00001));
    vec2 axis=vec2(23.*(p.x+.34*point.z)+5.24*p.y,14.*p.y+4.*point.z);
    float scar=fbm3(axis);
    float crack=noise(axis*vec2(5.72,2.1)+2.*scar);
    float rough=.34*scar+.23*crack-.285;
    float angle=1.-smoothstep(.41,.71,p.y);
    float icecap=smoothstep(.48,.89,.79*n.y+1.62*rough+.75*(p.y-.56)-.38*angle);
    float strata=fbm3(vec2(17.*p.x+27.*p.y,41.*p.y-7.*point.z)+3.1*scar);
    float key=max(.0,dot(n,normalize(vec3(.86,.38,-.311))));
    float ledge=smoothstep(-.46,.85,.83*n.x+.34*n.y+.75*rough);
    vec3 cold=mix(vec3(.041,.052,.118),vec3(.079,.157,.271),point.z+.56);
    vec3 mineral=cold*(.59+crack*.71)+blue*icecap*(.29+.32*key);
    vec2 slope=p+vec2(point.z*.135,.12*(scar-.42)+.035*(strata-.4)-.09*point.z);
    float age=firstLight(slope);
    float early=flareAt(slope);
    float line=exp(-sq(age*24.));
    float hit=smoothstep(-.053,.062,age);
    float gap=gapAt(slope);
    float returning=hold()*gap;
    float wash=.41+.33*full+.36*royal+returning*(.61+1.11*royal);
    float dawn=hit*wash+early*(.76+.39*full+1.03*royal);
    float breakSun=royal*pulse(1.29-.59*p.x,.24);
    vec3 gold=mix(amber,straw,.18+.45*icecap+.21*key);
    float plane=(.051+.25*ledge+.71*key+.24*icecap)*(.49+.65*crack+.51*scar);
    vec3 c=mineral*(.56+.36*crestTime());
    c+=gold*plane*(dawn+.57*breakSun);
    c+=straw*(.24+icecap+.66*ledge)*(.69*line+.18*early)*royal;
    c+=amber*hit*.19*sq(ledge+.066)*full;
    c=c*(.76+.49*strata)+blue*.087*scar;
    if(marble>.01){
      float band=smoothstep(1.18,1.48,marble);
      float edge=smoothstep(.24,.76,n.x);
      float spark=pulse(.32-.81*(p.x+.17),.103);
      c=vec3(.079,.053,.058)+gold*(.091+.32*key+.22*edge)*(.42+hit);
      c+=straw*(.074+.69*band+.29*edge)*(.36*dawn+.24*returning+2.64*spark);
      c*=.81+scar*.27;
    }
    float vapor=bankAt(p);
    c=mix(c,cloudEdge(p,vapor),veil(p,vapor));
    c+=straw*rays(p)*(.084+.26*vapor)*full;
    gl_FragColor=vec4(softShoulder(c*uStrength,.59),uOpen*smoothstep(.322,.56,p.y));
  }
`,Ct=`
  float ascent(){return smoothstep(.14,1.21,t);}
  vec2 sunPos(){return vec2(.342,.584+.242*ascent());}
  float breaking(){
    float returnSun=pow(max(.0,.5+.5*sin(t*1.21+.44*sin(.731*t))),4.);
    return pulse(1.06,.277)+.49*returnSun*smoothstep(2.,4.,t);
  }
  vec3 honey=vec3(1.,.526,.187),ice=vec3(.469,.638,.927),ivory=vec3(1.,.874,.574);
  float cloudClock(){return .124*t+.275*smoothstep(.23,1.62,t);}
  float bankAt(vec2 p){
    float wave=cloudClock();
    vec2 q=vec2(3.6*p.x-wave,p.y*9.76+.28*sin(t*.39));
    float patchy=fbm3(q);
    float froth=noise(q*3.31+vec2(patchy*3.18-.46*wave,patchy));
    return .77*patchy+.23*froth;
  }
  float spill(vec2 p,float vapor){
    float shoulder=.576+.06*sin(4.52*p.x+.9*t)+.29*(vapor-.47);
    float gap=.15*(1.-smoothstep(.17,1.47,t))*royal;
    return 1.-smoothstep(-.064,.107,p.y-shoulder-gap);
  }
  vec3 edgeCloud(vec2 p,float bank){
    float lit=exp(-sq((p.x-.34)*1.44));
    vec3 l=mix(vec3(.069,.089,.186),vec3(.767,.551,.554),smoothstep(.17,.76,bank));
    l+=ivory*lit*(.21+.53*breaking())*smoothstep(.2,.84,bank);
    return l*(.21+.72*ascent());
  }
  float fan(vec2 p){
    vec2 r=sunPos()-p;
    float k=r.x*asp/max(.072,r.y);
    float wisps=noise(vec2(7.52*k+cloudClock(),.12*t));
    return smoothstep(.034,.15,r.y)*exp(-sq(k-.57))*sq(wisps+.15)
      *(.44+.71*breaking())*full;
  }
`,Ir=Ct+`
  vec3 summitSky(vec2 p){
    float light=ascent();
    float part=breaking();
    float wind=cloudClock();
    vec2 sun=sunPos();
    vec2 v=(p-sun)*vec2(asp,1.);
    float r=length(v);
    float bank=bankAt(p);
    vec3 c=vec3(.05,.068,.184);
    vec3 day=mix(vec3(.462,.172,.126),vec3(.165,.283,.52),smoothstep(.66,1.025,p.y));
    c+=day*light;
    float silk=fbm3(vec2(2.27*p.x-wind,p.y*23.+1.83*bank));
    c+=honey*pool(v.y+.043,.163)*(.23+light*.56+silk*.3);
    c+=ivory*(.16+light*.96+part)*exp(-6.14*r);
    c=mix(c,c*vec3(.65,.58,.74)+ivory*.14,smoothstep(.36,.87,silk)*.85);
    float mask=1.-smoothstep(.47,.95,silk);
    c+=ivory*(.56+light+.78*part)*mask*(pool(r,.057)+1.68*(1.-smoothstep(.026,.035,r)));
    c+=honey*pool(v.y,.0051)*pool(v.x,.203)*part*royal;
    // A moving slit of cloud opens in front of the sun and throws
    // narrow, non-parallel shafts across the lower cloud bank.
    float slit=fbm3(vec2(p.x*4.1+.26*t,2.2*p.y+.4*wind));
    float flare=pulse(1.51,.35)+.47*part;
    float down=max(.073,sun.y-p.y);
    float theta=(sun.x-p.x)*asp/down;
    float folds=noise(vec2(18.*theta+.83*wind,2.71));
    float rays=sq(folds+.09)*pool(theta-.29,.42)*smoothstep(.085,.24,down);
    c+=ivory*royal*flare*pool(v.y,.021)*pool(v.x,.218)*.54;
    float crest=.48+.26*abs(p.x)-.13*noise(vec2(5.*p.x,2.))-.032*noise(vec2(p.x*51.,8.));
    float bank2=fbm3(vec2(3.14*p.x+.71*wind,8.*p.y+1.7*bank));
    vec3 distant=mix(vec3(.085,.108,.259),vec3(.68,.42,.321),.74*light*silk);
    c=mix(c,distant+ice*.17*bank,full*(1.-smoothstep(-.005,.011,p.y-crest)));
    c=mix(c,edgeCloud(p,bank),spill(p,bank));
    float valley=.13+.83*smoothstep(-.92,.62,p.y);
    float edge=pool(p.y+.57+.29*(bank2-.51)+.07*sin(3.*p.x+wind),.21);
    float flood=pool(p.y-.71+1.61*smoothstep(.77,2.29,t),.26)*pulse(1.43,.58);
    c=c*valley+ice*edge*sq(bank2)*(.28+.46*part)*full;
    c+=honey*sq(bank2+.16)*royal*(.91*flood+.15*edge*(1.+sin(1.26*t+p.x*2.36)));
    c+=ivory*fan(p)*(.12+.71*bank2)*(.23+.74*valley)*light;
    // The two halves of the valley part in the wake of the sunbreak.
    float opening=smoothstep(.45,1.93,t);
    float wake=pool(abs(p.x+.17)-opening*.93+.23*(bank2-.43),.17);
    float ribbon=pool(p.y-.92+.37*opening+.17*(bank-.41),.128);
    float edgeRay=pool(p.x-sun.x-1.45*(p.y-sun.y),.034+.086*down)*smoothstep(.0,.094,sun.y-p.y);
    c+=ivory*royal*(ribbon*wake*1.46*pulse(1.26,.55)+edgeRay*flare*.51);
    c+=ivory*royal*rays*(.31+.85*flare)*(.12+slit)*(.28+valley);
    float sheen=pool(p.y+.615+.19*(bank2-.49)-.09*sin(3.*p.x+.73*t),.122);
    c+=vec3(.77,.389,.294)*sheen*royal*sq(.21+bank)*(.16+.57*part);
    return c;
  }
`,Zo=`
  precision highp float;
  attribute float stone;
  varying vec3 point,face;
  varying float marble;
  void main(){
    point=position;face=normal;marble=stone;
    // Shallow relief keeps the entire range behind the card plane.
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy/2.16,.015+.012*position.z,1.);
  }
`,ea=`
  precision highp float;
  uniform float t,asp,full,royal,uStrength,uOpen;
  varying vec3 point,face;
  varying float marble;
  ${Se}
  float pulse(float d,float w){return exp(-sq((t-d)/w));}
  ${Ct}
  void main(){
    vec2 p=point.xy;
    vec3 n=normalize(face+vec3(.00001));
    float sun=ascent(),part=breaking();
    float key=max(.0,dot(n,normalize(vec3(.86,.38,-.311))));
    float moving=p.y-.891+.75*smoothstep(.57,1.99,t)+.079*p.x;
    float expose=smoothstep(-.076,.046,moving);
    float shine=exp(-abs(moving)*26.)*royal;
    float angle=1.-smoothstep(.41,.71,p.y);
    vec2 axis=vec2(23.*(p.x+.34*point.z)+5.24*p.y,14.*p.y+4.*point.z);
    float scar=fbm3(axis);
    float crack=noise(axis*vec2(5.72,2.1)+2.*scar);
    float rough=.34*scar+.23*crack-.285;
    float icecap=smoothstep(.48,.89,.79*n.y+1.62*rough+.75*(p.y-.56)-.38*angle);
    vec3 shadow=mix(vec3(.064,.048,.081),vec3(.063,.113,.188),point.z+.66);
    vec3 mineral=shadow*(.61+crack*.71)+ice*icecap*(.29+.43*key);
    float bright=key*(.59+scar+.44*rough);
    vec3 c=mineral*(.58+.53*sun);
    c+=mix(honey,ivory,icecap)*bright*(.12+expose*(.75+part*.55)+shine*.88);
    c+=ivory*(.26+.32*part)*icecap*expose;
    float strata=fbm3(vec2(17.*p.x+27.*p.y,41.*p.y-7.*p.x)+3.1*scar);
    c=c*(.79+.47*strata)+ice*.087*scar;
    if(marble>.01){
      float band=smoothstep(1.18,1.48,marble);
      float glint=pulse(.82+1.57*(.048-p.x),.145)*royal;
      float rim=smoothstep(.24,.76,n.x);
      c=mix(vec3(.113,.071,.101),honey,.17+key*.56+rim*.17)*(.45+.88*sun);
      c+=ivory*(key+band*.18)*(.27+part*.45+glint*1.34);
      c+=ivory*band*(.18+.37*rim+1.41*glint)*sun;
      c+=honey*(.14+1.33*glint)*sun;
      c*=.81+scar*.27;
    }
    float vapor=bankAt(p);
    float fog=spill(p,vapor);
    float plume=exp(-sq((p.y-.613+.17*(vapor-.39)+.03*sin(3.*t+p.x*6.))*14.));
    fog=max(fog,.58*plume*smoothstep(.16,.57,vapor));
    c=mix(c,edgeCloud(p,vapor),fog);
    c+=ivory*fan(p)*(.18+.58*vapor)*sun;
    float relay=pulse(1.17-.68*(p.x+.18),.158)+.28*pulse(.68,.13);
    c+=honey*(part*.32+.66*relay)*exp(-sq((p.x+.18)*5.3))*royal;
    gl_FragColor=vec4(softShoulder(c*uStrength,.56),uOpen*smoothstep(.322,.56,p.y));
  }
`;function ut(t,e){const o=p=>Math.exp(-p*p),a=t+.17+.024*Math.sin(8*e),l=Math.abs(a),s=.051*o((a+.199)*16)+.046*o((a-.162)*18),r=(.027+.019*Math.sin(24*a+1)+.008*Math.cos(67*a))*o((e-.183-.041*Math.sin(a*17))*10)+.017*o((e+.23)*11),c=Math.max(0,l-.138),h=Math.max(0,Math.abs(e)-.202),y=a/(1+2.65*h)+.029*Math.sin(e*8.2+7*a)+.15*e,f=.016*Math.sin(y*37+2*e)+.011*Math.sin(y*82+7*e)+.0051*Math.sin(y*173+15*e)+.005*Math.sin(a*113-e*41),n=Math.min(1,2.7*l+1.53*Math.abs(e));return .757+s+r-.37*c-.67*h+f*n}function ta(){const t=new Q,e=[],o=[],a=[],l=(h,y,f,n=0)=>{e.push(h,y,f),o.push(n)},s=(h,y,f,n)=>{const p=ut(h,y)-.023;let u=o.length;for(const[v,d,m]of[[0,1.22,1],[.026,1.23,1],[.032,.99,1],[f-.01,.85,1],[f-.008,1.24,1.6],[f,1.21,1.65],[f+.001,0,1.6]]){for(let k=0;k<12;k++){const w=k*Math.PI/6;if(l(h+Math.sin(w)*n*d,p+v,y+Math.cos(w)*n*d,m),v>0){const x=u+k,b=u+(k+1)%12;a.push(x-12,b-12,x,x,b-12,b)}}u+=12}},i=138,r=46;let c=-1;for(let h=0;h<=r;h++){const y=(h-19)/39;if(h===21)for(const[n,p,u,v]of[[-.251,-.07,.094,.011],[-.206,-.064,.139,.013],[-.158,-.07,.131,.013],[-.116,-.07,.101,.011],[-.29,.016,.069,.014],[-.225,.01,.092,.012],[-.174,.027,.082,.012],[-.127,.014,.071,.011],[-.081,.019,.089,.013]])s(n,p,u,v);const f=o.length;for(let n=0;n<=i;n++){const p=(n-i/2)/62;if(l(p,ut(p,y),y),c>=0&&n){const u=c+n,v=f+n;a.push(u-1,v-1,u,u,v-1,v)}}c=f}return t.setIndex(a),t.setAttribute("position",new H(e,3)),t.setAttribute("stone",new H(o,1)),t.computeVertexNormals(),t.boundingSphere=new tt(new M(0,0,.016),1.6),t}function oa(t,e=!1,o=ta()){const a=new Y(o,new V({uniforms:t,vertexShader:Zo,fragmentShader:e?ea:Qo,transparent:!0,depthWrite:!1}));return a.frustumCulled=!1,a}function ge({amount:t=1}){return Number.isFinite(t)?Math.max(0,Math.min(1,t)):0}function Le(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function ze(t,e,o,a,{offset:l=[0,0],scale:s=1}){const i=new Y(t,new V({uniforms:e,vertexShader:o,fragmentShader:a,transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0}));return i.position.set(l[0]/2.16,l[1]/2.16,0),i.scale.set(s,s,1),i.frustumCulled=!1,i}const aa=`
  precision highp float;
  uniform float t,full,royal,asp;
  attribute vec4 root;
  attribute vec4 form;
  varying vec4 vLeaf;
  varying vec4 vAir;
  float sq(float x){return x*x;}
  ${at}
  void main(){
    float x=root.x,d=root.y*1480./(664.+352.*full+464.*royal),h=position.y;
    float now=t*(.94+.27*form.z);
    vec4 air=swath(x,d);
    float rustle=sin(6.52*x+2.82*d-2.84*now)+.32*sin(21.*x+3.86*now+form.w*5.);
    float resting=1.14*(form.x-.47)+.174*rustle;
    float flex=air.x*(.84+.167*form.w);
    float bend=resting*(1.-.57*min(air.y,1.))+flex;
    float turn=(form.y-.5)*3.69+.58*rustle*h+air.x*.91;
    float width=(.0051+.016*d*d)*(.64+.73*form.w);
    float tip=1.-smoothstep(.32,1.03,h);
    float side=position.x*width*(.13+.87*abs(cos(turn)))*(.1+.9*tip);
    vec2 p=vec2(x,-.456-.67*d+.043*sin(x*3.42+7.*d)+.044*(root.w-.5));
    // Arc length stays constant. More of the blade lies parallel to the
    // ground as it bends. A head-on gust also foreshortens the blade.
    float angle=h*clamp(1.89*bend+.15*(form.z-.5)*h,-2.47,2.47);
    float sag=1.-.59*smoothstep(.17,1.2,air.y-abs(flex)*.47);
    float span=root.z*h*(1.-.0411*sq(angle)+.000474*sq(sq(angle)));
    p.x+=(span*sin(.5*angle)+side)/max(.35,asp);
    p.y+=span*cos(.5*angle)*sag-side*bend;
    float glint=sin(turn+1.61*bend*h+.7*x);
    vLeaf=vec4(position.x,h,glint,form.z);
    vAir=vec4(p.y,air.y,air.z,air.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.012+.01*d,1.);
  }
`,la=`
  precision highp float;
  uniform float full,royal,uStrength,uOpen;
  varying vec4 vLeaf;
  varying vec4 vAir;
  ${Ge}
  void main(){
    float h=vLeaf.y,x=vLeaf.x,seed=vLeaf.w;
    float blade=.12+.88*smoothstep(.02,.97,h);
    float vein=exp(-abs(x)*11.);
    float edging=smoothstep(.7,1.,abs(x));
    float sheen=exp(-sq(4.1*(vLeaf.z-.19*x)));
    float wave=vAir.y,dew=vAir.z;
    float rim=edging*(.24+.73*sheen);
    vec3 leaf=mix(vec3(.019,.24,.058),vec3(.306,.65,.035),seed);
    leaf*=.61+.47*vLeaf.z*x+.41*vein+.47*seed+.36*wave;
    float shadow=1.-.76*vAir.w;
    vec3 c=leaf*blade*(.91+.35*wave)*shadow+vec3(.021,.084,.048)*(.69+.32*vAir.y);
    c+=vec3(.52,.87,.21)*blade*(rim+sheen*(.196+.18*wave))*shadow;
    float glint=exp(-sq((h-.715)*16.)-sq((x+.071)*1.86));
    c+=full*step(.771,seed)*vec3(.72,1.,.88)*glint*(.85+3.31*sheen+dew*3.11);
    c+=vec3(.67,1.,.254)*dew*blade*(.36+.54*edging+.66*sheen)*(.44+.67*seed);
    c+=vec3(.76,1.,.68)*sq(sheen)*sq(sq(h))*(.14+royal*(.33*wave+1.28*dew));
    c*=1.-.82*smoothstep(.738,.987,-vAir.x);
    gl_FragColor=vec4(softShoulder(c*uStrength,.57),pow(max(.001,uOpen),mix(2.48,1.,full))*.944);
  }
`,Je=1480;function sa(t){const e=Math.round(ge(t)*Je),o=new bt,a=[],l=[],s=[],i=[];for(let c=0;c<=5;c++){const h=2*c;a.push(-1,c/5,0,1,c/5,0),c&&l.push(h-2,h-1,h,h,h-1,h+1)}const r=Le(t.seed??1946);for(let c=0;c<e;c++){const h=c/e;s.push((r()-.5)*2.43,h,(.063+.249*h*h)*(.53+.83*r()),r()),i.push(r(),r(),r(),r())}return o.setIndex(l),o.setAttribute("position",new H(a,3)),o.setAttribute("root",new pt(new Float32Array(s),4)),o.setAttribute("form",new pt(new Float32Array(i),4)),o}function Mt(t,e){const o=t.geometry;if(!(o instanceof bt)||!o.hasAttribute("root")||!o.hasAttribute("form"))return;const a=e>=4?Je:e===3?1016:e===2?664:0;o.instanceCount=Math.round(o.getAttribute("root").count*a/Je)}function ra(t,e={},o=sa(e),a=aa,l=la){return o.boundingSphere=new tt(new M(0,0,.017),1.3),ze(o,t,a,l,e)}const Ye=Math.PI*2,ae=([t,e],o,a)=>[t+Math.cos(o)*a,e+Math.sin(o)*a],vt=(t,e,o)=>t+(e-t)*o;class Rt{constructor(){g(this,"pos",[]);g(this,"detail",[]);g(this,"seed",[]);g(this,"indices",[])}grid(e,o,a){for(let l=0;l<=e;l++)for(let s=0;s<=o;s++){const i=a(l/e,s/o);this.pos.push(i[0],i[1],i[2]);for(let c=3;c<7;c++)this.detail.push(i[c]);for(let c=7;c<11;c++)this.seed.push(i[c]);const r=this.pos.length/3-1;s&&l&&this.indices.push(r-o-2,r-o-1,r,r-o-2,r,r-1)}}bake(){const e=new Q;return e.setIndex(this.indices),e.setAttribute("position",new H(this.pos,3)),e.setAttribute("petalFold",new H(this.detail,4)),e.setAttribute("habit",new H(this.seed,4)),e.computeVertexNormals(),e}}function ia(t={}){const e=new Rt,o=Le(t.seed??324435),a=ge(t);let l=1;function s(f,n,p,u){const v=d=>{const m=1-d;return[m*m*f[0]+2*m*d*n[0]+d*d*p[0],m*m*f[1]+2*m*d*n[1]+d*d*p[1]]};return e.grid(9,1,(d,m)=>{const[k,w]=v(d),x=vt(n[0]-f[0],p[0]-n[0],d),b=vt(n[1]-f[1],p[1]-n[1],d),z=(2*m-1)*u*(1-d*.64)/Math.max(.001,Math.hypot(x,b));return[k-b*z,w+x*z,0,d,m,0,0,l,0,0,0]}),v}function i(f,n,p,u,v){const d=o(),m=.22+o()*.48;e.grid(7,2,(k,w)=>{const x=2*w-1,b=v*Math.sin(k*Math.PI)**.8*(1+.41*(d-.5)*x),z=ae(f,n+u*k,p*k),[S,q]=ae(z,n+2*u*k+1.571,x*b);return[S,q,b*m*x*x,k,x,d,1,l,0,0,0]})}function r(f,n,p){const u=o(),v=p*(.35+o()*.113);e.grid(5,18,(d,m)=>{const k=Ye*(m+.5),w=.5+.5*Math.cos(6*k),x=Math.sin(Math.PI*d)**.43,b=Math.max(0,d-.782)*4.587,z=v*(.1+.81*x+.7*b*b*(.48+.52*w)),S=ae(f,n,p*(d-.12*b*w)),[q,A]=ae(S,n+1.571,z*Math.cos(k));return[q,A,Math.sin(k)*z,d,Math.cos(k),u,2,l,Math.sin(k),w,0]})}function c(f,n,p,u,v){const d=Ye*o();for(let m=0;m<3;m++){const k=[7,5,3][m];for(let w=0;w<k;w++){const x=d+Ye*w/k+m*1.52+.21*o(),b=o(),z=n*(.9+b*.23)*[1,.72,.423][m],S=.25+.26*o()+m*.12,q=o()-.5;e.grid(4,4,(A,F)=>{const T=F*2-1,_=(.034+Math.sin(A*2.61)**.82)*z*(.558+.066*m),K=z*A*(1-.14*T*T+.064*Math.sin(5*T+3*b)),I=T*_+.21*q*z*A*A,E=Math.cos(x)*K-Math.sin(x)*I,N=Math.sin(x)*K+Math.cos(x)*I,te=z*(S*A*A+.25*T*T*A+.27*m*A),$=N*u+te*(.92-u*.73),[oe,W]=ae(f,p,E);return[oe-$*Math.sin(p),W+$*Math.cos(p),te+.24*N,A,T,b,3,l,v,m,Math.sin(x)]})}}for(let m=0;m<11;m++){const k=ae(f,m*2.4,n*.046*Math.sqrt(m)),w=n*(.036+.028*o());e.grid(2,2,(x,b)=>[k[0]+(2*b-1)*w*Math.sin(x*Math.PI),k[1]+(2*x-1)*w*u,n*.48,x,b,0,4,l,v,0,0])}}i([.553,.568],2.14,.54,.59,.058),i([.49,.52],1.77,.417,.44,.054),i([.504,.629],2.49,.244,.19,.026),i([.506,.95],-2.86,.297,-.49,.029);const h=s([.525,.585],[.349,1.117],[.06,.937],.0048);for(let f=0;f<7;f++){if(Math.round(f*a)===Math.round((f+1)*a))continue;const n=[.255,.351,.488,.601,.709,.841,.969][f],p=h(n),u=.051-.004*f+.024*o(),v=ae(p,-2.17+o()*.527,u);s(p,[p[0]-.028,p[1]+.007],v,.0023),r(v,-2.057+.925*o(),(.076-.0065*f)*(.998+.174*o()))}l=-1;const y=s([-.52,.793],[-.378,.918],[-.292,1.103],.0031);for(let f=0;f<6;f++){const n=.126*f+.092;i(y(n),f%2===0?.098+.461*n:1.93,.082+.061*o(),.561*o()-.381,.011+.013*o())}for(l of[-1,1]){for(let f=0;f<Math.round(12*a);f++){const n=.79+1.908*o();i([l*(.275+.251*o()),-.92+.14*o()],n,.146+o()*.164,1.12*o()-.57,.019+.035*o())}l===-1?(c([-.222,-.798],.076,-.41,.37,.69),c([-.454,-.602],.086,-.48,.81,.54),c([-.345,-.691],.118,-.54,.74,.09)):(c([.475,-.632],.104,.91,.5,.24),c([.317,-.718],.087,.499,.65,.89),c([.435,-.811],.134,-.36,.82,.49))}return e.bake()}function It(t={}){const e=new Rt,o=Le(t.seed??9558),a=Math.round(48*ge(t)),l=Math.round(a/3),s=Math.round(7*a/12);for(let i=0;i<a;i++){const r=o(),c=o(),h=o(),y=i%2?1:-1,f=.278+.264*o(),n=.21+.46*o(),p=1.37*(o()-.5),u=i%3===0?.15:.025,v=o()*.225,d=o()*.61-.31,m=.51+.51*o(),k=i<l?0:i<s?1:2;e.grid(6,4,(w,x)=>{const b=2*x-1,z=w-.49-w*w*(.163*b*b+u*Math.exp(-16*b*b)),S=f*b*(.068+Math.sin(Math.PI*w*(.78+.14*c))**m)+d*w*w,q=n*z*z+.19*b*b*Math.sin(w*2.8)+p*S*z-v*w**4;return[S,z,q,w,b,r,c,h,y,k,i%7/7]})}return e.bake()}const jt=`
  float scentWave(vec2 p,float lag){
    float distanceFromBottle=length((p-vec2(-.19,.082))*vec2(asp,1.));
    float age=t-.143-.67*distanceFromBottle-lag;
    float first=exp(-sq(age/.219));
    float back=exp(-sq((age-.333)/.306));
    float lift=exp(-sq((age-.671-.17*p.x)/.254));
    return first-.34*back+royal*.87*lift;
  }
  float draft(vec2 p){
    float w=.44*sin(1.37*t-2.48*p.x+.5*p.y)+.28*sin(2.13*t+5.6*p.y+.96*p.x);
    float g=.5+.5*cos(1.18*t-1.966*p.x+.19*sin(t*.92)-1.2*p.y);
    return w+.74*royal*sq(sq(sq(g)))*smoothstep(1.81,2.9,t);
  }
  float windowLight(vec2 p){
    vec2 d=vec2((p.x+.584)*asp, .936-p.y);
    return exp(-sq((d.x-.383*d.y)/(.094+.244*max(.0,d.y))))*exp(-.624*max(.0,d.y));
  }
`,Ot=`
  precision highp float;
  uniform float t,full,royal,asp,uOpen,uStrength;
  attribute vec4 petalFold,habit;
  varying vec4 data;
  varying vec4 light;
  varying vec4 type;
  float sq(float v){return v*v;}
  ${jt}
`,ca=Ot+`
  void main(){
    vec2 p=position.xy;
    p.x=habit.x+(p.x-habit.x*.46)/max(asp,.36);
    float h=petalFold.x,w=petalFold.y,seed=petalFold.z;
    float flex=petalFold.w==1.?h:0.;
    float tension=scentWave(p,.029*flex);
    // Petals lift from the base as the air reaches each blossom.
    if(petalFold.w==3.){
      float relax=.014*max(.0,tension)+.004*sin(1.62*t+3.1*p.x+2.*p.y);
      p+=vec2(-habit.x*(.34+.45*habit.w),.73+.51*seed)*h*h*relax;
    }
    float flow=draft(p);
    float rustle=sin(t*2.88+seed*14.36+3.*p.y);
    float reach=clamp(1.31-.85*abs(p.x),.32,1.);
    float branch=(.031*flow+.066*tension)*reach;
    p+=vec2(branch,-.146*branch-.016*tension);
    p.x+=flex*(.051*flow+.034*rustle+.044*tension);
    p.y+=flex*(.013*rustle+.022*tension);
    if(petalFold.w==2.){
      p.x+=h*(.014*flow+.032*tension+.006*rustle);
      p.y+=h*.0037*rustle;
    }
    float vein=abs(dot(normal,normalize(vec3(-.66,.63,.35))));
    float beam=windowLight(p);
    float rim=exp(-3.9*length((p-vec2(-.584,.936))*vec2(asp,1.)));
    float side=.52+.48*sin(1.73*t-2.03*p.x+.86*p.y);
    float lum=.19+.24*side+.23*flow+.43*rim+1.32*beam+.944*max(0.,tension);
    data=petalFold;
    light=vec4(lum,vein,tension,smoothstep(.33,.61,abs(p.y))*(1.-smoothstep(.705,.958,-p.y)));
    type=habit;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.013+.08*position.z,1.);
  }
`,Et=`
  precision highp float;
  varying vec4 data,light,type;
  uniform float uOpen,uStrength,full,royal;
  ${Ge}
`,na=Et+`
  void main(){
    float h=data.x,w=data.y,s=data.z;
    float lum=max(.01,light.x);
    vec3 honey=vec3(1.,.637,.163),milk=vec3(1.,.946,.762);
    vec3 leaf=vec3(.023,.243,.119);
    vec3 c;
    if(data.w<.5){
      c=mix(leaf,honey,.35+.22*w)*(.31+lum);
    }else if(data.w<1.5){
      float fold=.34+.46*s+.21*w+.28*light.y;
      float edge=smoothstep(.791,1.,abs(w));
      float mid=exp(-abs(w)*41.);
      float ribs=.039*sin(69.*h-4.*abs(w))+.054*sin(7.2*w+2.4*h);
      c=mix(vec3(.006,.069,.064),vec3(.286,.494,.063),sq(fold*.84));
      c*=.32+.82*lum+.18*light.y+.23*edge+.31*mid+ribs;
      c+=honey*max(0.,lum-.46)*(.052+.21*edge+.06*mid);
    }else if(data.w<2.5){
      float lip=smoothstep(.77,.975,h);
      float face=.67+.22*abs(type.y)-.253*w+.056*type.z;
      float shade=.19+.77*face+.21*lip*type.z;
      vec3 ivory=mix(vec3(.25,.466,.374),milk,smoothstep(.004,.38,h));
      c=mix(vec3(.098,.173,.162),ivory,clamp(shade,0.,1.))*(.669+.74*lum+.26*light.y);
      c+=milk*(.28+.43*lum)*lip*(.34+.66*type.z);
      c+=vec3(1.,.754,.398)*lum*.29*sq(w);
    }else if(data.w<3.5){
      float rim=smoothstep(.784,.996,h);
      float vein=.054*sin(18.*w+.51*sin(7.*w)+h*2.);
      float cloth=clamp(.12+.68*h+.24*s+.092*w+.16*type.w+vein,0.,1.);
      vec3 core=mix(vec3(.438,.018,.112),vec3(.874,.206,.08),type.y);
      vec3 end=mix(vec3(1.,.38,.525),milk,type.y);
      float folded=clamp(.19+.46*cloth+.16*w+.23*light.y,.07,1.);
      c=mix(core,end,cloth)*folded*(.46+1.01*lum+.32*light.y);
      c+=end*rim*(.06+.24*lum);
      c+=honey*.154*max(0.,light.z);
    }else{
      c=mix(honey,milk,h)*(.78+1.46*lum);
    }
    float shade=light.w*(.6+.38*full);
    gl_FragColor=vec4(softShoulder(max(vec3(0.),c)*uStrength,.49),uOpen*shade);
  }
`,fa=Ot+`
  mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  void main(){
    float a=petalFold.z,b=petalFold.w,d=habit.x;
    float side=habit.y,group=habit.z;
    float back=step(.5,group),late=step(1.5,group);
    float rank=group<.5?mix(step(a,.55),1.,full):(group<1.5?royal:full);
    // Skip the expensive tumbling transforms once the two opening
    // cohorts have settled. Replays automatically reset with the age.
    if(rank<.5||(late<.5&&t>5.62)||(late>.5&&t<.96)){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 p;
    float age,fade,spin,tilt;
    if(late<.5){
      // Drag-limited launch, then the petal settles at terminal velocity.
      float lag=.109+.268*b+back*(.563+.174*a);
      age=max(.0,t-lag);
      float k=1.97+1.41*d;
      float impulse=1.-exp(-k*age);
      float fall=age-impulse/k;
      float targetX=side*(.446+.63*d);
      float spread=.051+.194*b;
      float fan=sin(2.83*age+a*6.28)*fall/(.391+fall);
      p.x=mix(-.19,targetX,impulse)+spread*fan-.19*side*fall;
      float height=.877+.641*a+.053*back;
      if(habit.w<.236)height=-.522-.182*d;
      p.y=.074+height*impulse-(.289+.213*b)*fall+.046*sin(age*3.1+6.28*d)*impulse;
      fade=smoothstep(.0,.183,age)*(1.-smoothstep(2.9,4.44,age));
      spin=impulse*(1.431+2.431*b)+age*(.49+.93*d);
      tilt=impulse*4.58+age*(1.566+2.37*a);
    }else{
      // Continuous fresh arrivals, all wrapping outside the camera.
      float period=6.33+4.14*a;
      float u=fract(.71*b+d*1.46+t/period);
      age=period*u;
      float glide=sin(1.79*age+6.28*b+.744*sin(.61*t+5.*a));
      float across=.116+.242*d;
      p.x=side*(.11+1.073*b)+across*glide+.193*sin(.82*age+7.*a);
      p.y=1.245-2.54*u+.037*glide+.049*sin(age*2.891+b*6.28);
      float fresh=step(habit.w,.47)+royal*step(.48,habit.w);
      fade=fresh*smoothstep(.961,2.531,t)*smoothstep(.0,.086,u)*(1.-smoothstep(.867,1.,u));
      spin=age*(.34+.63*d)+.69*glide;
      tilt=age*(1.323+1.626*a)+.644*sin(age*2.11+d*6.);
    }
    float lift=scentWave(p,.067);
    float flutter=sin(3.26*age+6.28*b+.775*sin(1.36*age+3.*d));
    p.x+=.056*draft(p)+.044*lift;
    float lengthScale=(.052+.09*sq(d)+.026*habit.w)*(.849+.151*royal);
    vec3 local=position;
    local.z+=.084*sq(petalFold.y)*flutter;
    vec3 n=normal;
    mat2 curl=rotate(tilt+6.28*b+.59*flutter);
    mat2 tumble=rotate(side*(1.43*d+.388*flutter+.301*age));
    mat2 turn=rotate(spin*side+6.28*a+flutter*.27);
    local.yz=curl*local.yz;n.yz=curl*n.yz;
    local.xz=tumble*local.xz;n.xz=tumble*n.xz;
    local.xy=turn*local.xy;n.xy=turn*n.xy;
    p+=local.xy*vec2(1./max(.36,asp),1.)*lengthScale;
    float sun=windowLight(p);
    float diffuse=abs(dot(n,vec3(-.64,.69,.331)));
    data=petalFold;type=habit;
    light=vec4(.389+1.81*sun+.55*max(.0,lift),diffuse,n.z,fade*rank);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.026+.005*local.z,1.);
  }
`,Wt=Et+`
  void main(){
    float h=data.x,w=data.y;
    float vein=.047*sin(23.*w+2.3*h+sin(5.3*w));
    float lip=smoothstep(.63,1.,h);
    float crest=smoothstep(.58,1.,abs(w));
    vec3 ivory=vec3(1.,.92,.671),salmon=vec3(1.,.389,.32);
    vec3 scarlet=vec3(.952,.102,.294),blush=vec3(1.,.678,.696);
    vec3 dark=mix(scarlet,salmon,data.w);
    vec3 pale=mix(blush,ivory,data.w);
    vec3 hue=mix(dark,pale,clamp(.56*h+.73*type.w+vein-.21,0.,1.));
    float transmission=.48+.56*light.y+.083*light.z+.143*w;
    float edge=.146*crest+.231*lip;
    vec3 c=hue*(transmission+edge)*(.753+light.x);
    c+=ivory*light.x*(.095+.39*edge+.086*lip);
    gl_FragColor=vec4(softShoulder(c*uStrength,.391),uOpen*light.w*(.675+.302*type.x));
  }
`;function pa(t,e={}){const o=[];if(e.petals!=="loose"&&o.push(ze(ia(e),t,ca,na,e)),e.petals!=="stems"){const a=It(e);o.push(ze(a,t,fa,Wt,e))}return o}const Ce=`
  float canopyFlow(vec2 p){
    float slow=.53*sin(3.1*p.x-1.48*t+1.6*p.y)+.34*sin(7.*p.y+2.13*t+.9*p.x);
    float outbound=exp(-sq((t-.76-.205*(1.-p.x))/.23))*full;
    float reply=exp(-sq((t-1.42-.29*p.x)/.216))*royal;
    float curl=royal*smoothstep(2.13,3.26,t)*exp(-sq((mod(t-.37*p.x,4.37)-1.62)/.412));
    return slow*.36+reply-outbound+curl*.43;
  }
`,Dt=`
  float rustle(float x){
    float front=.99*t+.34*sin(1.23*t)+1.53*x-1.03;
    float crest=.5+.5*cos(front);
    return smoothstep(2.52,3.51,t)*full*sq(sq(sq(crest)));
  }
`,ha=[[-.43,.868,.235,.13,8,.82],[.21,.891,-.086,.19,6,.83],[.81,.542,-.165,.31,19,1.08],[-.914,.662,.223,.43,16,.95],[.995,.402,-.126,.58,21,1.24],[-1.087,.431,.301,.77,19,1.14],[.55,.806,-.174,.83,11,.89],[-.705,.744,.278,.97,15,1.14]];function ua(t={}){const e=Le(t.seed??84951),o=ge(t),a=[],l=[],s=[],i=[];function r(h,y,f,n,p,u){const v=1.038+e()*.041,d=e()*6.28,m=x=>[h+f*x*(1.45-.45*x)+.024*Math.sin(d+4.6*x),v+(y-v)*x];function k(x,b,z,S,q,A,F,T){return a.push(x,b,z),l.push(S,q,A,n),s.push(h,F,d,T),a.length/3-1}let w=-1;for(let x=0;x<=p;x++){const b=x/p,[z,S]=m(b),q=.0033*(1-.72*b),A=k(z-q,S,0,0,-1,-1,b,0);k(z+q,S,0,0,1,-1,b,0),x&&i.push(w,A,w+1,A,A+1,w+1),w=A}for(let x=0;x<p;x++){const b=(x+.82+.16*e())/p,[z,S]=m(b),q=d+2.4*x+e()*.43,A=.24+.46*e()+.22*Math.sin(q),F=(.054+.029*e())*u*(1-.747*b*b),T=Math.cos(q)*(.66+.92*e())*(1-.47*b),_=Math.sin(q)*.55,K=.59+.6*e();for(let I=-1;I<=1;I++){const E=F*(I===0?.82:.76+e()*.227),N=T+I*.69*K,te=E*(I===0?.49:.398)*(.72+.39*e()),[$,oe]=[Math.sin(N),-Math.cos(N)],W=(e()-.5)*.44;let X=0;for(let U=0;U<=4;U++){const D=U*.25,fe=[.018,.34,.79,1,.42][U]*te;for(let B=-1;B<=1;B++){const Ie=B*fe+W*E*D*D,je=D*E-.14*fe*B*B,ye=z+($*je-oe*Ie)*2.09,L=S+oe*je+$*Ie,pe=E*(D*_+.39*D*D-.22*B*B),J=k(ye,L,pe,D,B,Math.max(.01,A+I*.18),b,D*E);U&&B>-1&&i.push(X+B,X+B+1,J,X+B,J,J-1)}X=a.length/3-3}}}}for(const[h,y,f,n,p,u]of t.clusters??ha){const v=Math.round(p*o);v>0&&r(h,y,f,n,v,u)}const c=new Q;return c.setIndex(i),c.setAttribute("position",new H(a,3)),c.setAttribute("shape",new H(l,4)),c.setAttribute("joint",new H(s,4)),c}const va=`
  precision highp float;
  uniform float t,full,royal,asp;
  attribute vec4 joint,shape;
  varying vec4 flower;
  varying vec3 lit;
  float sq(float x){return x*x;}
  ${Ce+Dt}
  void main(){
    float root=joint.x;
    float u=joint.y;
    float phase=joint.z;
    vec2 p=position.xy;
    float gust=canopyFlow(vec2(root-.36*u,.85-.16*u));
    float breezeTip=rustle(root-.23*u);
    float sway=.23*sin(2.23*t+phase-1.04*u)+gust-.44*breezeTip;
    float flick=sin(3.23*t+phase+shape.z*7.6);
    float turn=sway*(.72+shape.w*.33)+.34*flick;
    p.x+=u*(.049+.052*u)*sway+joint.w*(.38*turn+.13*flick*shape.y);
    p.y+=.018*sq(u*sway)+joint.w*(.17*turn*shape.y+.074*flick);
    p.x=root+(p.x-root)*.465/max(.36,asp);
    float r=length((p-vec2(.18,.908))*vec2(asp,1.));
    float back=exp(-4.32*r);
    float light=.46*breezeTip+exp(-sq((t-.64+.23*p.x)/.22))+.76*royal*exp(-sq((t-1.54-.21*p.x)/.255));
    lit=vec3(.43+turn*.22+.69*back+.28*light,back*(.39+light*1.28),p.y);
    flower=shape;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.016+position.z*.24,1.);
  }
`,da=`
  precision highp float;
  uniform float uOpen,uStrength,full;
  varying vec4 flower;
  varying vec3 lit;
  void main(){
    float h=flower.x,w=flower.y,a=flower.z;
    float rim=smoothstep(.66,.998,abs(w));
    float fold=clamp(.51*h+.56*a+.22*w-.082*w*w,0.,1.);
    vec3 deep=vec3(.087,.032,.243),sky=vec3(.736,.542,1.45);
    vec3 tissue=mix(deep,sky,fold);
    tissue=mix(tissue,vec3(1.29,.918,1.344),fold*fold*.76);
    vec3 c=tissue*(.33+1.03*lit.x+.07*rim);
    c+=vec3(1.,.823,.684)*lit.y*(.23+.37*rim+.71*h);
    if(a<0.)c=mix(vec3(.046,.062,.11),vec3(.354,.301,.17),lit.y+.07);
    c*=uStrength;
    float fade=smoothstep(.36,.674,lit.z)*(1.-smoothstep(1.,1.07,lit.z));
    float alpha=(.16+.614*flower.w)*uOpen*fade*(.41+.59*full)*(a<0.?.35:.98-.28*rim);
    gl_FragColor=vec4(c/(1.+.43*max(max(c.r,c.b),c.g)),alpha);
  }
`;function ma(t,e={}){return ze(ua(e),t,va,da,e)}const ga={court:[[-.526,.92,-.25,.364,.011,2,.18],[.312,1.186,-2.56,.48,.018,2,.24],[.524,.605,2.48,.49,.019,2,.81],[-.539,.51,.946,.364,.0164,2,.97]],overhang:[[.526,.778,2.734,.297,.011,1,.946],[-.536,.674,1.1,.153,.008,1,.88],[.113,1.087,-2.67,.179,.009,1,.79]]},Ht=(t,e)=>({x:t,y:e}),we=(t,e,o)=>Ht(t.x+Math.cos(e)*o,t.y+Math.sin(e)*o);function _t(t={}){const e=[],o=[],a=[],l=Le(t.seed??715347),s=ge(t);let i=0;const r=(f,n,p,u,v,d)=>(e.push(f.x/.46,f.y,d),o.push(n,p,u,v),e.length/3-1);function c(f,n,p,u){const v=p*(.14+.184*l()),d=l(),m=(l()-.5)*1.37,k=(l()-.5)*.69,w=l()-.5,x=n+Math.PI*.5;if(f.y-p*1.8>1.09||f.y+p*1.8<.27||Math.abs(f.x)-p*2.1>.51||Math.abs(w)<(u<.5?.215:.069)||(i+=s,i<1))return;i--;const b=u<.5?4:5;let z=f;for(let S=0;S<=b;S++){const q=S/b;S&&(z=we(z,n+(q-.17)*m,p/b));const A=v*Math.pow(Math.max(0,Math.sin(q*Math.PI)),.77)*(1+w*(q-.5));for(let F=-1;F<=1;F++){const T=we(z,x+m*(q-.24),A*F*(1+k*F)),_=r(T,q,F,d,u,p*q);S&&F>-1&&(S>1&&a.push(_-4,_-3,_),S<b&&a.push(_-4,_,_-1))}}}function h(f,n,p,u,v,d){const m=v===2?10:6,k=(l()-.56)*.119;let w=-1,x=f;const b=-1-l(),z=[];for(let S=0;S<=m;S++){S&&(n+=k+(l()-.5)*.31,x=we(x,n,p/m));const q=u*(1-.85*S/m),A=r(we(x,n+1.57,q),0,-1,b,d,0);r(we(x,n-1.57,q),0,1,b,d,0),S&&a.push(w,w+1,A,A,w+1,A+1),w=A,S>0&&z.push({base:x,axis:n})}z.forEach(({base:S,axis:q},A)=>{const F=A%2===0?1:-1;if(v>0){if(!A||v===2&&A===2)return;const T=p*(v===2?.37:.46)*(.64+.59*l());h(S,q+F*(.38+l()*.82),T,u*.39,v-1,d)}else{const T=(.031+.047*l())*(.78+.39*d);c(S,q+F*(.57+l()*.97)-.19,T,d),l()<.39&&c(S,q-F*(.56+l()*1.21),T*.84,d)}})}for(const[f,n,p,u,v,d,m]of t.branches??ga[t.profile??"court"])h(Ht(f,n),p,u,v,d,m);const y=new Q;return y.setIndex(a),y.setAttribute("position",new H(e,3)),y.setAttribute("shape",new H(o,4)),y}const xa=`
  precision highp float;
  uniform float t,asp,full,royal;
  attribute vec4 shape;
  varying vec4 vShape;
  varying vec4 vLight;
  float sq(float x){return x*x;}
  ${Ce}
  void main(){
    vec2 p=position.xy;
    float wind=canopyFlow(p);
    float layer=shape.w;
    float flex=position.z;
    float sway=sin(3.3*t+shape.z*35.+7.1*p.y);
    float turn=wind+.36*sway;
    float anchor=1.-smoothstep(.586,1.16,abs(p.x));
    p+=vec2(.087*wind,.047*wind)*(.2+.8*anchor)*(.43+.57*layer);
    p.x+=flex*(.61*wind+.17*sway+.13*shape.y*turn)/max(asp,.36);
    p.y+=flex*(.26*sway+.17*turn*shape.y);
    float trail=.786-.218*p.x-.307*sq(p.x)+.014*sin(11.*p.x-5.3*t);
    float arc=exp(-sq((p.y-trail)*18.))+.39*exp(-sq((p.y-trail-.08)*31.));
    float beat=.81*full*exp(-sq((t-.76-.205*(1.-p.x))/.23))
              +royal*exp(-sq((t-1.42-.29*p.x)/.216));
    vLight=vec4(p,turn,arc*beat);
    vShape=shape;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.014,1.);
  }
`,ya=`
  precision highp float;
  uniform float asp,uOpen,uStrength,t,full,royal;
  varying vec4 vShape;
  varying vec4 vLight;
  ${Ge}
  void main(){
    float h=vShape.x,w=vShape.y,seed=vShape.z,layer=vShape.w;
    vec2 p=vLight.xy;
    float r=length((p-vec2(-.43,.807))*vec2(asp,1.));
    float back=exp(-5.76*r);
    float light=.61+.28*sin(1.24*t+p.x*4.+2.76*p.y)+.39*max(0.,vLight.z);
    float gold=back*(1.4+.56*full+.21*royal)*light;
    float close=smoothstep(.26,.73,layer);
    float fresnel=smoothstep(.61,.99,abs(w));
    vec3 c;
    if(seed<0.){
      float bark=noise(vec2(44.*p.x+17.*p.y,55.*p.y));
      c=vec3(.11,.059,.034)*(.29+.41*w+.46*bark);
      c+=vec3(.99,.46,.15)*gold*(.23+.73*fresnel);
    }else{
      float spine=exp(-43.*abs(w));
      float ribs=pow(max(.01,.5+.5*sin(41.*h-4.*abs(w))),7.);
      float fold=clamp(.37+.23*w+.46*seed+.17*sin(5.3*h+seed*8.)+.27*vLight.z,0.,1.);
      vec3 green=mix(vec3(.012,.063,.034),vec3(.381,.54,.052),sq(fold));
      green*=.71+.31*h+.18*w+.17*fresnel+.048*ribs+.19*spine;
      vec3 goldLeaf=mix(vec3(.346,.276,.039),vec3(1.,.796,.162),seed);
      c=green*(.46+.52*light)+goldLeaf*gold*(.39+fold+.32*fresnel+.27*spine);
    }
    c=mix(vec3(.12,.254,.115)+vec3(.61,.52,.173)*gold,c,.51+.49*close);
    c+=vec3(1.,.738,.31)*exp(-sq(r*12.3))*1.39;
    c+=vec3(.69,.861,1.)*vLight.w*(.69+.48*max(0.,seed)+.58*fresnel);
    float fade=smoothstep(.32,.68,p.y)*(1.-smoothstep(1.,1.08,max(abs(p.x),abs(p.y))));
    gl_FragColor=vec4(softShoulder(c*uStrength,.6),uOpen*fade*mix(.52+.48*uOpen,1.,full)*(.73+.25*close)*(.81+.19*full));
  }
`;function ba(t,e={}){return ze(_t(e),t,xa,ya,e)}function wa(t,e,o={}){if(ge(o)===0)return[];switch(t){case"racemes":return[ma(e,o)];case"petals":return pa(e,o);case"shade":return[ba(e,o)];case"grass":{const a=ra(e,o);return Mt(a,e.royal?.value?4:e.full?.value?3:2),[a]}}}const ka=1e-7;function Bt(t,e,o){const a=[];let l=t[t.length-1],s=e.dot(l)-o;for(const i of t){const r=e.dot(i)-o;s>0!=r>0&&a.push(l.clone().lerp(i,s/(s-r))),r<=0&&a.push(i),l=i,s=r}return a}function qa(t,e,o){const{n:a,d:l}=t,s=new M().crossVectors(a,Math.abs(a.y)<.83?new M(0,1,0):new M(1,0,0)).normalize(),i=new M().crossVectors(a,s);let r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,h])=>a.clone().multiplyScalar(l).addScaledVector(s,c*o).addScaledVector(i,h*o));for(const c of e)if(t!==c&&(r=Bt(r,c.n,c.d)),r.length<3)break;return r}function dt(t,e,o,a){const l=o.filter(s=>e.dot(s.n)>ka);for(const s of l){const i=e.dot(s.n);let r=t;for(const c of l){if(s===c)continue;const h=e.dot(c.n)/i;if(r=Bt(r,c.n.clone().addScaledVector(s.n,-h),c.d-s.d*h),r.length<3)break}r.length>=3&&a(r,s,c=>(s.d-s.n.dot(c))/i)}}function Ke(t,e,o){const a=-t.dot(e),l=1-o*o*(1-a*a);return l<0?null:t.clone().multiplyScalar(o).addScaledVector(e,a*o-Math.sqrt(l))}function Aa(t,e){const o=[{n:new M(0,0,-1),d:0}];for(let a=0;a<6;a++){const l=t.spin+a*Math.PI/3,s=.106*Math.cos(3.1*t.seed+1.9*a),i=new M(Math.cos(l),Math.sin(l),0);o.push({n:i,d:.902+s});const r=l+.081*Math.sin(2.4*a+t.seed),c=new M(Math.cos(r),Math.sin(r),1/(t.termination*(a%2===0?1.12:.74))).normalize(),h=new M(.14*Math.cos(t.seed),.17*Math.sin(t.seed),e);o.push({n:c,d:c.dot(h)})}return o}function*Nt(t){const e=[],o=[],a=[],l=[],s=[],i=[],r=[],c=[],h=[],y=[],f=[];for(const u of t){const v=u.radius,d=new M((u.tip[0]-u.root[0])*.46,u.tip[1]-u.root[1],0);d.z=d.length()*u.lean;const m=d.length()/v;d.normalize();const k=new M(-d.y,d.x,0).normalize(),w=new M().crossVectors(d,k),x=q=>k.clone().multiplyScalar(q.x).addScaledVector(w,q.y).addScaledVector(d,q.z),b=new M(0,-w.z,-d.z),z=Aa(u,m),S=q=>{const A=x(q);return[u.root[0]+A.x*v/.46,u.root[1]+A.y*v]};for(const q of z){const A=x(q.n);if(A.z<.001)continue;const F=qa(q,z,m+2);if(F.length<3)continue;const T=Ke(b,q.n,1/1.544),_=(K,I)=>z.filter(E=>E!==I).sort((E,N)=>E.d-K.dot(E.n)-(N.d-K.dot(N.n))).slice(0,4);dt(F,T,z,(K,I,E)=>{const N=K.map(W=>W.clone().addScaledVector(T,E(W))),te=Ke(T,I.n.clone().negate(),1.544),$=T.clone().reflect(I.n),oe=(W,X,U)=>{const D=x(X),fe=W.reduce((L,pe)=>L.add(pe),new M).multiplyScalar(1/W.length),Ie=_((L=>L.clone().addScaledVector(T,(q.d-L.dot(q.n))/T.dot(q.n)))(fe),q),je=_(fe,I),ye=e.length/3;for(const L of[fe,...W]){const pe=(L.dot(q.n)-q.d)/T.dot(q.n),J=L.clone().addScaledVector(T,-pe),ft=U?Math.max(0,U(L)):0,Eo=L.clone().addScaledVector($,ft),[Wo,Do]=S(J);e.push(Wo,Do,0),o.push(A.x,A.y,A.z),a.push(u.tint,u.arrival,u.tier,u.seed),l.push(J.x,J.y,J.z),s.push(L.x,L.y,L.z);for(const be of Ie)y.push(be.d-J.dot(be.n));for(const be of je)f.push(be.d-L.dot(be.n));i.push(...S(Eo),Math.max(0,pe),ft),r.push(D.x,D.y,D.z),c.push(v,m,q.n.z,x(I.n).y)}for(let L=0;L<W.length;L++)h.push(ye,ye+1+L,ye+1+(L+1)%W.length)};te?oe(N,te):dt(N,$,z,(W,X,U)=>{const D=Ke($,X.n.clone().negate(),1.544);oe(W,D??$.clone().reflect(X.n),U)})}),yield}}const n=new Q;n.setIndex(h);const p=(u,v,d=4)=>n.setAttribute(u,new H(v,d));return p("position",e,3),p("normal",o,3),p("mineralInfo",a),p("entryPoint",l,3),p("innerPoint",s,3),p("rimFront",y),p("rimInner",f),p("outlet",i),p("escapeRay",r,3),p("crystalSize",c),n.computeBoundingSphere(),n}function st(){const t=[],e=(o,a,l,s,i,r,c,h,y,f,n)=>{t.push({root:[o,a],tip:[l,s],radius:i,lean:r,spin:c,termination:h,tint:y,arrival:f,tier:n,seed:t.length+1})};return e(.52,1.23,-.008,.927,.035,.27,1.07,1.76,.64,.27,3),e(1.25,1.07,.948,.396,.078,.413,.64,1.55,.23,.75,4),e(.99,1.22,.135,.69,.112,.56,.43,1.42,.39,.18,2),e(1.21,1.08,.756,.66,.064,.146,1.23,1.24,.24,.28,3),e(1.14,1.15,.56,.876,.067,.58,.87,.96,.6,.23,4),e(1.22,.762,.878,.587,.036,.72,1.41,1.23,.32,.42,4),e(-1.27,1.077,-.382,.859,.044,.52,.759,1.21,.31,.36,3),e(-1.33,1.24,-.799,.472,.076,.05,.285,1.46,.72,.68,4),e(-1.267,.594,-.536,.733,.088,.71,.74,1.41,.676,.474,2),e(-1.07,1.22,-.705,.848,.054,.53,.398,1.66,.72,.44,3),e(-1.16,.478,-.696,.623,.05,.49,.717,.89,.29,.62,4),e(1.246,-.96,.414,-.872,.045,.15,.917,1.32,.36,1.12,4),e(.996,-1.143,.527,-.572,.085,.47,.21,1.64,.24,.897,3),e(.94,-1.06,.986,-.493,.068,.5,.567,1.39,.36,.975,4),e(1.09,-1.016,.739,-.725,.067,.415,1.09,.984,.53,1.11,3),e(-1.17,-1.08,-.322,-.849,.037,.236,.12,1.373,.451,1.33,4),e(-.89,-1.113,-.947,-.56,.051,.195,.21,1.58,.617,1.41,3),e(-1.16,-.985,-.647,-.586,.084,.341,.842,1.316,.852,1.216,3),e(-.81,-1.076,-.459,-.736,.049,.307,1.21,1.527,.493,1.31,4),e(-.98,-.996,-.792,-.746,.043,.109,.361,1.136,.733,1.48,4),e(-.93,-1.04,-.882,-.84,.025,.44,.38,1.83,.43,1.456,4),e(-1.11,-.957,-.997,-.68,.042,.42,.62,1.02,.52,1.49,4),e(.935,-1.08,.574,-.81,.038,.34,.21,1.54,.25,1.19,4),e(1.013,1.16,.823,.873,.038,.44,.78,1.56,.17,.33,4),e(-1.12,1.08,-.874,.807,.042,.34,1.1,1.29,.61,.682,4),{habits:t,lighting:"relay"}}const Gt=`
  const vec2 first=vec2(.289,.77),second=vec2(-.661,.703);
  const vec2 third=vec2(.637,-.684),fourth=vec2(-.692,-.69);
`,Vt=`
  varying vec2 screenPoint;
  varying vec4 stone,channel,extent,nearWalls,farWalls;
  varying vec3 front,back;
  varying vec3 outward,escaped;
  uniform float full,royal,t,asp,uOpen,uStrength;
`,za=`
  precision highp float;
  attribute vec4 mineralInfo,rimFront,rimInner,outlet,crystalSize;
  attribute vec3 entryPoint,innerPoint;
  attribute vec3 escapeRay;
  ${Vt}
  void main(){
    screenPoint=position.xy;
    stone=mineralInfo;
    front=entryPoint;
    back=innerPoint;
    nearWalls=rimFront;farWalls=rimInner;
    extent=crystalSize;
    channel=outlet;
    outward=normal;
    escaped=escapeRay;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(screenPoint/2.16,0.,1.);
    if(mineralInfo.z>2.5+full+royal)gl_Position=vec4(2.,2.,2.,1.);
  }
`,Sa=`  vec3 insideLight(vec2 p,float spread){
    bool high=p.y>0.;
    bool right=p.x>0.;
    vec2 focus=high?(right?first:second):(right?third:fourth);
    float delay=high?(right?.324:.615):(right?.933:1.286);
    float rise=pool(t-delay,.161);
    float slow=sin(t*1.62+delay*7.17+.74*sin(t*.79));
    float shine=full*(.09+.57*sq(sq(.5+.5*slow)))*smoothstep(1.53,2.34,t);
    vec2 q=(p-focus)*vec2(asp,1.);
    vec2 b=(channel.xy-focus)*vec2(asp,1.);
    float d=length(q);
    float core=pool(d,.019)+.41*pool(q.y,.0034)*pool(q.x,.147);
    float glow=pool(d,.08);
    float inner=pool(length(b),.072)+.47*pool(b.y-.24*b.x,.019)*pool(b.x,.14);
    float wave=pool(q.y+.29*q.x-.049*escaped.y,.009)*pool(q.x,.162);
    vec3 white=vec3(1.,.931,.772);
    vec3 caustic=white*core*2.67+vec3(.49,.69,1.)*glow*.88;
    caustic+=mix(vec3(.242,.717,1.),white,spread)*(inner*.79+.54*wave);
    // Light from the opposite point continues along the visible ray
    // before the bent path separates into the internal faces.
    vec2 axis=high?(second-first):(fourth-third);
    axis=normalize(axis*vec2(asp,1.));
    vec2 transverse=vec2(-axis.y,axis.x);
    float across=dot(q,transverse);
    float inside=dot(b,transverse);
    float split=mix(across,inside,.31)+.027*escaped.x;
    float gate=(high?1.:royal);
    float launch=high?.324:.997;
    float drift=sin(t*1.62+launch*7.17+.74*sin(t*.79));
    float beam=gate*(pool(t-launch-(high==right?0.:.24),.161)+.52*full*sq(sq(.5+.5*drift))*smoothstep(1.53,2.34,t));
    float incidence=pool(across,.038)*pool(d,.132);
    float stripe=pool(split,.013)*pool(d,.231);
    vec3 prism=dispersed(1.79*split)*(.68+.32*spread);
    return caustic*(shine+rise)+beam*(prism*incidence+white*(.73*stripe+.41*incidence));
  }`;function $t(t,e="",o="1."){return`
  precision highp float;
  ${Vt}
  ${Se}
  ${ce}
  ${e}
  float least(vec4 a){return max(0.,min(min(a.x,a.y),min(a.z,a.w)));}
  float pool(float d,float w){return exp(-sq(d/w));}

${t}

  // The same pale opening lights both the external facets and the ray
  // that has passed through the mineral. The latter moves in opposition
  // on the other side of an internal reflection.
  vec3 skylight(vec3 dir,vec2 hit,float phase){
    float window=dir.y*.71+dir.x*.39-.32*dir.z+hit.y*.27+.21*hit.x;
    float edge=window-.39*sin(.856*t+phase*.29)+.23;
    float white=pool(edge,.071)+.28*pool(edge+.048,.19);
    float slit=pool(edge-.096,.022);
    vec3 blue=vec3(.31,.659,1.);
    vec3 ice=vec3(.932,.988,1.);
    vec3 c=mix(vec3(.013,.012,.054),blue*.47,smoothstep(-.56,.3,edge));
    c+=ice*(white*1.21+.813*slit)+blue*pool(edge+.39,.162)*.36;
    float gold=pool(dir.x-.83*dir.y+.16*hit.x+.18*sin(t*.72),.096);
    c+=vec3(1.,.66,.31)*gold*.64;
    return c;
  }

  void main(){
    vec2 p=screenPoint;
    float stage=smoothstep(-.19,.04,t-stone.y);
    float border=1.-smoothstep(1.,1.08,max(abs(p.x),abs(p.y)));
    float label=${o};
    float size=extent.x;
    float time=t-stone.y;
    float heat=pool(time-.119,.193);
    float reply=royal*pool(t-1.807+stone.y*.27,.208);
    float beat=heat+.63*reply;
    float z=front.z/extent.y;
    float tip=smoothstep(.47,.99,z);
    float span=channel.z+.83*channel.w;
    float dist=span*size;
    vec3 refl=reflect(vec3(0.,0.,-1.),outward);
    float fres=.045+.955*pow(max(0.,1.-outward.z),5.);
    float seed=stone.a;
    float phase=seed*1.79;
    float cycle=sin(1.016*t+phase+.57*sin(.62*t+3.*p.x));
    vec3 ice=vec3(.83,.967,1.);
    vec3 warm=vec3(1.,.763,.418);
    vec3 pigment=mix(vec3(.149,.86,.946),vec3(.126,.343,1.),smoothstep(.17,.44,stone.x));
    pigment=mix(pigment,vec3(.712,.268,.931),smoothstep(.46,.84,stone.x));
    // Beer absorption. Keep thin clear sections near the tip neutral.
    vec3 filterColor=exp(-dist*(.41+(1.-pigment)*5.7)*(1.27-.41*tip));
    float depth=1.-exp(-6.8*dist);
    filterColor=mix(filterColor,vec3(1.),.33*sq(tip));
    vec3 sky=skylight(escaped,channel.xy,phase);
    vec3 reflection=skylight(refl,p,0.);
    float band=.13*back.x+.19*back.y+.18*back.z;
    float zones=fbm3(vec2(band*4.2,back.y*2.31)+seed);
    float cloud=noise(front.xy*3.4+vec2(front.z,seed));
    float mist=smoothstep(.41,.89,zones+.33*cloud-.14*tip);
    float dash=.51*escaped.y+.41*escaped.x+channel.x*.53-.72*channel.y+.61*cycle;
    float colour=pool(dash,.21);
    float flicker=pool(dash-.27,.063);
    float brilliance=.34+.8*tip+.69*beat;
    vec3 wall=sky*(.35+.74*tip+.16*cloud);
    wall+=pigment*(.086+.32*mist+.15*depth)*(.48+colour);
    wall+=vec3(.976,.944,.94)*(.38*flicker+.32*colour);
    wall+=dispersed(.45*dash)*(.29+.62*beat)*full;
    vec3 col=filterColor*wall*brilliance;
    // A thin secondary veil near the tip records a former growth face.
    // It is viewed through the rear interface, independently of the rim.
    float phantom=back.z+.93*abs(back.x+.21*back.y)+.58*abs(back.y)-extent.y+.739;
    float edgeFire=pool(phantom+.14*(zones-.5),.048)*(.45+.61*cloud);
    float seam=pool(phantom,.31);
    float wash=pool(escaped.y-.67*escaped.z-.4*cycle+.3*back.x,.21);
    float bright=pool(.61*escaped.x+.49*escaped.y-.28*span+.32+cycle*.69,.216);
    col+=mix(ice,pigment,.33)*(.09+wash+.46*beat)*(.41*edgeFire+.26*seam);
    col+=mix(ice,warm,.18)*bright*(.23+.58*tip)*depth*(.51+.49*mist);
    col+=pigment*(.044+.29*beat+.12*colour)*depth;
    col+=insideLight(p,depth)*mix(vec3(1.),filterColor,.33);
    float vein=noise(mix(front.xz,back.yz,.52)*19.+seed*13.);
    float frost=pool(zones+.17*vein+.13*cloud-.665,.05);
    float fleck=noise(front.xz*45.+back.y*7.);
    col+=mix(ice,pigment,.54)*frost*(.09+.98*sq(fleck)*vein)*(.47+.83*colour);
    col+=ice*smoothstep(.849,.975,vein)*(.43+.67*beat)*mist*depth;
    col+=reflection*(.093+.86*fres+.18*heat+.12*tip);
    // Closely spaced growth marks lie across a shaft. Fine internal
    // veils refract across facet breaks and fade out near the termination.
    float growth=noise(vec2(front.z*54.,front.y+front.x+seed));
    float layer=noise(vec2(back.z*16.+.44*back.x+seed,back.y*2.11));
    float veil=abs(zones+.24*layer-.676);
    float fissure=pool(veil,.026)+.23*pool(veil-.069,.012);
    float etched=sq(max(0.,growth-.33))*(1.-.8*extent.z);
    col+=mix(ice,pigment,.34)*(etched*.18+fissure*.14*depth)*(.34+colour+mist);
    float edge=pool(least(nearWalls)*size,.00153);
    float ridge=pool(least(farWalls)*size,.0021);
    float sweep=pool(front.z*.48+front.y*.21-.48*extent.y+.29+.96*cycle,.183);
    float pin=pool(front.z*.79-front.x*.31+phase*.021+.93*sin(t*.92+phase)-extent.y*.68,.18);
    col+=ice*(.32*edge+.14*ridge)*(.41+colour+.81*beat+tip*.46);
    col+=(warm*.57+ice*.43)*(edge*pin*2.42+.76*ridge*sweep)*(.44+.61*royal);
    col+=ice*sweep*(.14+.53*beat)*(.18+fres+.54*tip);
    col*=mix(.37,1.,smoothstep(.16,.79,z));
    col*=.78+.36*smoothstep(.07,.76,depth)+.15*tip;
    col+=ice*(.57*ridge+.61*edge)*pow(max(.0001,sweep),3.);
    col*=.91+.09*noise(back.xy*12.+front.z);
    float opacity=uOpen*stage*border;
    gl_FragColor=vec4(softShoulder(col*label*uStrength,.691),opacity);
  }
`}const Pa=$t(Sa,Gt,"1.-.79*smoothstep(.713,1.016,-p.y)"),Ta=$t(`
  vec3 insideLight(vec2 p,float spread){
    float age=t-stone.y;
    float slow=sin(t*1.62+stone.a*1.79+.74*sin(t*.79));
    float arrival=pool(age-.155,.161);
    float sustain=full*(.09+.57*sq(sq(.5+.5*slow)))*smoothstep(.43,1.16,age);
    float focus=extent.y*mix(.15,.86,smoothstep(-.11,.23,age))+.26*slow;
    float surface=front.z-focus+.18*front.x;
    float inner=back.z-focus+.18*back.x;
    float split=mix(surface,inner,.31)+.27*escaped.x;
    float core=pool(surface,.071)*pool(front.x,.61);
    float glow=pool(inner,.73)+.42*pool(surface,.47);
    vec3 white=vec3(1.,.931,.772);
    vec3 beam=dispersed(.18*split)*(.68+.32*spread);
    vec3 caustic=white*(core*1.86+.53*pool(split,.121))+vec3(.49,.69,1.)*glow*.74;
    return (arrival+sustain)*(caustic+beam);
  }
`);function Ut(t,e,o="facet"){const a=new Y(e,new V({uniforms:t,vertexShader:za,fragmentShader:o==="relay"?Pa:Ta,transparent:!0,depthWrite:!1}));return a.position.z=.012,a.frustumCulled=!1,a}class Fa{constructor(e){g(this,"geometry");g(this,"partial");g(this,"warming");g(this,"resume");g(this,"disposed",!1);g(this,"views",new Map);this.placement=e}get layout(){return this.placement??(this.placement=st())}advance(e){const o=performance.now();this.partial??(this.partial=Nt(this.layout.habits));do{const a=this.partial.next();if(a.done){this.geometry=a.value,this.partial=void 0;return}}while(performance.now()-o<e)}async prepare(){for(;!this.disposed&&!this.geometry;)this.advance(2.5),this.geometry||await new Promise(e=>{const o=setTimeout(e,0);this.resume=()=>{clearTimeout(o),e()}}),this.resume=void 0}warm(){return this.warming??(this.warming=this.prepare())}mesh(e){if(this.disposed)throw new Error("CrystalBank is disposed");const o=this.views.get(e);if(o)return o;this.geometry||(this.advance(1/0),this.resume?.());const a=Ut(e,this.geometry,this.layout.lighting);return this.views.set(e,a),a}dispose(){if(!this.disposed){this.disposed=!0,this.resume?.(),this.partial=void 0,this.placement=void 0;for(const e of this.views.values())e.removeFromParent(),e.material.dispose();this.views.clear(),this.geometry?.dispose(),this.geometry=void 0}}}const ee=O.smoothstep,de=t=>Math.exp(-t*t),Oe=t=>ee(t,.07,.48)-.24*ee(t,.48,.62)+.2*ee(t,.67,.84)-.96*ee(t,.84,1.23),Ee=t=>de((t-.49)/.23)-.61*de((t-.96)/.15),We=t=>de((t-.165)/.129)+.81*de((t-.628)/.093),De=t=>de((t-.55)/.245)-.47*de((t-.892)/.183);function mt(t,e,o,a){const l=t-(e?.355:0),s=t-1.46-(e?0:.353),i=t-3.3,r=o?8.46:10.62,c=r*.5,h=i<0?-2:i%r,y=h-(e?.355:0),f=h-c-(e?0:.353),n=Oe(l),p=o?Oe(s):0,u=.44*Oe(y)-(o?.57*Oe(f):0),v=Ee(l)+(o?Ee(s):0),d=We(l)+(o?We(s):0)+.52*(We(y)+(o?We(f):0))*ee(i%r,0,.115),m=De(l)+(o?De(s):0)+.5*(De(y)+(o?De(f):0));a.set(n-.94*p+u,v+.45*(Ee(y)+(o?Ee(f):0)),d,m)}function He(t){if(t<5)return ee(t,1.38,2.38);const e=(t-5)%16.92;return 1-ee(e,2.52,3.94)+ee(e,11.06,12.19)}function La(t,e,o){return!e||t<1.38?o.set(0,0,0,0):o.set(He(t-.32),He(t),He(t-.61),He(t-.97))}class Yt{constructor(){g(this,"uniforms",{uCross:{value:new R},uOne:{value:new R},uTwo:{value:new R}})}update(e,o){La(e,o,this.uniforms.uCross.value),mt(e,!1,o,this.uniforms.uOne.value),mt(e,!0,o,this.uniforms.uTwo.value)}}function Ca(t,e,o){const a=e===4,l=e===3,s=a?1.32:l?1.02:.64,i=a?1.56:l?1.2:.77,r=a?.7:l?1/3:2/15;return o.set(t,s,i,Math.min(1,Math.max(0,t/s))),Math.max(0,t-r)}const Ma=`
 uniform vec4 uIntake;
 vec4 inlet(float lower){return mix(uCrest,uLip,lower);}
 vec2 intakeScale(float lower){
   return vec2(asp,clamp(1.-abs(inlet(lower).y),.181,.64));
 }
 vec2 inFrame(vec2 q,float lower){
   return (1.-2.*lower)*atPrint(q,inlet(lower))/intakeScale(lower);
 }
 vec2 inWorld(vec2 xy,float lower){
   return fromPrint((1.-2.*lower)*xy*intakeScale(lower),inlet(lower));
 }
 float drawAge(float lower){
   float wait=.139*lower;
   return clamp((uIntake.w-wait)/(1.-wait),0.,1.);
 }
 float toward(float f){return f*(.258+.742*f*f);}
 vec2 basin(float pull){
   return vec2(-.584-.161*sin(3.14*pull),.537-.148*pull)*(1.-pull)+vec2(.0,.029);
 }
 float bendHeight(float d,float lower,float f){
   float r=max(.0,d);
   float tip=1.-exp(-r*(3.32-1.18*lower));
   float cusp=.607+.104*lower-.129*(1.-full);
   return .019+tip*(cusp+.084*sin(4.91*r-2.942*f+2.14*lower))
     -(.153+.053*lower)*r*r+.154*r;
 }
 float arcSlope(float d,float lower,float f){
   return (bendHeight(d+.012,lower,f)-bendHeight(d-.012,lower,f))/.024;
 }
`;function Kt(t,e,o=e.age,a=e.breathBlend){t.t.value=o,t.full.value=+(e.level>=3),t.royal.value=+(e.level===4),t.uOpen.value=e.level<3?e.burstEnvelope*.81:e.easeRise*.985,t.uStrength.value=(e.level===4?1.26:e.level===3?.95:.73)*(1-.23*a)}const Ra=`
  vec3 shutter(vec2 p,vec2 at,float time,float seed,vec3 tint){
    float beat=pulse(time,.062+.027*seed);
    float quiet=.33*smoothstep(3.,5.,t)*pow(max(.0001,.5+.5*cos((1.04+.31*seed)*t+seed*25.)),24.);
    float energy=beat+quiet;
    if(energy<.002)return vec3(0.);
    vec2 v=(p-at)*vec2(asp,1.);
    float r=length(v);
    float slip=.032+.043*seed;
    vec2 a=mat2(.94,-.342,.342,.94)*v;
    float iris=pool(r,.007+.004*seed)*4.1+pool(r,.024)*1.1;
    float glow=exp(-r*14.)*.93;
    float star=pool(a.y,.0028)*pool(a.x,slip)+pool(a.x,.0022)*pool(a.y,slip*.7);
    float floorX=v.x-.19*at.x*(p.y+.62)*asp;
    float spill=pool(floorX,.025+.033*seed)*pool(p.y+.626,.119);
    return energy*(mix(tint,vec3(1.),.77)*(iris+1.12*star)+tint*(glow+.89*spill));
  }
  vec3 frontRow(vec2 p,vec3 rose,vec3 pearl,vec3 blue){
    vec3 c=shutter(p,vec2(-.903,.471),1.109,.74,rose);
    c+=shutter(p,vec2(-.498,.682),1.263,.31,rose);
    c+=shutter(p,vec2(-.174,.634),1.397,.92,pearl);
    c+=shutter(p,vec2(.52,.688),1.524,.47,blue);
    c+=shutter(p,vec2(.908,.237),1.686,.64,blue);
    c+=shutter(p,vec2(-.913,-.233),1.797,.14,pearl);
    return c;
  }
`,Ia=`
 varying vec3 fold;
 void main(){
   float a=scatter.x,b=scatter.y,h=scatter.z;
   float side=step(.5,b)*2.-1.;
   float u=max(.0,t-1.047-.397*h-.064*side);
   float loft=1.109+.864*a;
   float twist=u*(3.8+3.36*h)+6.28*b;
   float thrust=1.-exp(-(3.487+.82*b)*u);
   float drop=u-.53*(1.-exp(-1.89*u));
   float y=-.588+loft*thrust-(.338+.42*h)*drop+.051*sin(twist*.87)*thrust;
   float shift=.169+.626*fract(2.*b);
   float drift=.094*sin(twist*.82+6.*a)+.127*sin(u*1.84+h*13.);
   float x=side*(.94-shift*thrust+drift*thrust+.243*smoothstep(.77,1.95,u));
   float flutter=twist+1.3*sin(3.73*u+7.1*a);
   float opening=smoothstep(.0,.143,u)*(1.-smoothstep(2.61,3.76,u));
   float size=.011+.017*h+.008*sq(a);
   vec3 face=mix(vec3(.96,.28,.52),vec3(.148,.548,1.),smoothstep(-.42,.42,x));
   float gilded=step(.54,fract(4.57*b+3.56*h));
   vec3 tone=mix(face,vec3(1.,.76,.32),gilded);
   float angle=.96*side+1.14*sin(twist*.71)+.29*u*side;
   place(vec2(x,y),size*vec2(.57,1.),angle,vec4(tone,opening));
   fold=vec3(flutter,2.*b-1.,.63+.85*h);
 }
`,ja=`
 varying vec3 fold;
 void main(){
   float y=corner.y;
   float turn=fold.x+fold.z*y;
   float ribbon=corner.x-.44*fold.y*(1.-y*y)*cos(fold.x)-.137*sin(turn);
   float face=cos(turn);
   float w=.083+.341*abs(face);
   float rim=abs(ribbon)/w;
   float shape=(1.-smoothstep(.66,1.13,rim))*(1.-smoothstep(.834,.97,abs(y+.12*corner.x)));
   float glint=pow(max(.001,cos(turn-.36)),21.)+.64*pow(max(.001,-cos(turn+.14)),16.);
   vec3 light=tint.rgb*(.43+.41*abs(face))+.14*rim*tint.rgb;
   light+=vec3(1.,.946,.81)*glint;
   gl_FragColor=vec4(light,shape*(.59+.41*abs(face))*tint.a);
 }
`;function Oa(t){return C(28,t,Ia,ja)}const G=(t,e)=>`
  precision highp float;
  varying vec2 vUv;
  uniform float t, asp, full, royal, uStory, uOpen, uStrength;
  ${Se}
  float pulse(float delay,float width){ return exp(-sq((t-delay)/width)); }
  ${t}
  void main(){
    vec2 p=(vUv-.5)*2.16;
    vec3 col= ${e};
    col=softShoulder(max(col,vec3(0.))*uStrength,.60);
    col+=(hash21(gl_FragCoord.xy)-.5)/255.;
    gl_FragColor=vec4(col,uOpen*(1.-smoothstep(1.,1.08,max(abs(p.x),abs(p.y)))));
  }
`,Me="float pool(float x,float w){return exp(-sq(x/w));}";function Xt(t){return G(Me+t,"eventAt(p)")}class Ea{constructor(){g(this,"near",new ht);g(this,"late",new ht);g(this,"time",-1);g(this,"uniforms",{uDemo:{value:new R},uStudy:{value:new R},uRecall:{value:new R}})}clear(){this.time=-1,this.near.clear(),this.late.clear();const e=this.uniforms;e.uDemo.value.set(0,0,0,0),e.uStudy.value.set(0,0,0,0),e.uRecall.value.set(0,0,0,0)}record(e,o,a,l){const s=l>0?Math.hypot(o-e.x,a-e.y)/l:0,i=O.smoothstep(s,.61,3.53);e.set(o,a,Math.max(i,e.z*Math.exp(-7.8*l)),l?e.x:o)}follow(e,o){if(e===this.time)return;(e<this.time||e-this.time>.5&&this.time>=0)&&this.clear();const a=this.time<0?0:e-this.time;this.time=e;const l=Math.tanh(2.92*Math.sin(o.y)),s=-Math.tanh(3.3*Math.sin(o.x));this.near.move(e,l,s,.204),this.late.move(e,l,s,.423);const i=this.uniforms;this.record(i.uDemo.value,l,s,a),this.record(i.uStudy.value,this.near.pose.z,this.near.pose.w,a),this.record(i.uRecall.value,this.late.pose.z,this.late.pose.w,a)}}const gt={bench:[[-.58,-1],[-.52,1]],receiver:[[.42,-1],[.59,1]],silver:[[.08,-1],[.37,1]],recover:[[-.065,-1],[-.136,1]],ward:[[-.16,-1],[.82,1]],mime:[[0,-1],[0,1]],pan:[[-1,.33],[-.43,1]],lock:[[-.48,-1],[.49,1]],prize:[[-.51,-1],[0,1]],palm:[[1,-.137],[-.41,1]],switch:[[.345,-1],[-.54,1]]};class Wa{constructor(){g(this,"mime",new Ea);g(this,"silver",{value:0});g(this,"uniforms",{...this.mime.uniforms,uLip:{value:new R},uCrest:{value:new R},uFront:{value:1},uImpact:{value:1},uLadder:{value:0}});g(this,"transform",new No);g(this,"local",new M);g(this,"next",new M);g(this,"mode")}select(e,o=!0,a=!1){if(this.uniforms.uLadder.value=Number(a),this.uniforms.uImpact.value=Number(o),this.mime.clear(),this.mode=e,this.silver.value=+(e==="silver"),this.uniforms.uFront.value=1,!e)return;const[l,s]=gt[e];this.uniforms.uLip.value.set(.385*l[0],.078+.537*l[1],1,0),this.uniforms.uCrest.value.set(.385*s[0],.078+.537*s[1],1,0)}follow(e,o,a,l,s=0){if(!this.mode||l<=0)return;const{group:i,dims:r}=o,[c,h]=gt[this.mode];i.updateWorldMatrix(!0,!1),this.transform.copy(i.matrixWorld);const y=e.position,f=(y.z-a)/l,n=r.depth*.5+.0046;this.uniforms.uFront.value=Math.min(1,Math.max(0,(this.transform.elements[10]-.14)/.58)),this.mode==="mime"&&(this.uniforms.uFront.value<.65?this.mime.clear():this.mime.follow(s,i.rotation));for(let p=0;p<2;p++){const[u,v]=p===0?c:h,d=p===0?this.uniforms.uLip.value:this.uniforms.uCrest.value,m=this.local.set(u*r.width*.5,v*r.height*.5,n).applyMatrix4(this.transform),k=p===0&&this.mode==="palm",w=this.next.set((u+(k?0:.15))*r.width*.5,(v+(k?.15:0))*r.height*.5,n).applyMatrix4(this.transform),x=f/Math.max(.01,y.z-m.z),b=f/Math.max(.01,y.z-w.z),z=(m.x-y.x)*x,S=(m.y-y.y)*x,q=(w.x-y.x)*b-z,A=(w.y-y.y)*b-S,F=Math.hypot(q,A);F<1e-6||d.set(z+y.x/l,S+y.y/l,(k?A:q)/F,(k?-q:A)/F)}}}const ne=`
 uniform vec4 uLip,uCrest;
 uniform float uFront,uImpact,uLadder;
 vec2 fromPrint(vec2 p,vec4 edge){
   return edge.xy+mat2(edge.z,edge.w,-edge.w,edge.z)*p;
 }
 vec2 atPrint(vec2 p,vec4 edge){
   return mat2(edge.z,-edge.w,edge.w,edge.z)*(p-edge.xy);
 }
`,Ue=ne+`
 float bell(float x,float w){return exp(-sq(x/w));}
 float skyRoom(){return clamp(1.-uCrest.y,.165,.68);}
 float footRoom(){return clamp(1.+uLip.y,.208,.75);}
 float pitchAt(float x,vec4 edge){
   return .58*edge.w*(x*asp-edge.x);
 }
 float heightAt(vec2 p){
   return (p.y-uCrest.y-pitchAt(p.x,uCrest))/skyRoom();
 }
 float depthAt(vec2 p){
   return (uLip.y+pitchAt(p.x,uLip)-p.y)/footRoom();
 }
 vec2 above(float x,float h){
   return vec2(x,uCrest.y+pitchAt(x,uCrest)+h*skyRoom());
 }
 vec2 below(float x,float h){
   return vec2(x,uLip.y+pitchAt(x,uLip)-h*footRoom());
 }
 float eyeDist(vec2 a,vec2 b){return length((a-b)*vec2(asp,1.));}
 float afterglow(){return full*smoothstep(1.17,2.63,t);}
`,rt=`
 vec3 spectral(float d,float pitch,float soft){
   return exp(-sq(1./soft)*vec3(sq(d-pitch),sq(d),sq(d+pitch)));
 }
 vec3 caustic(vec2 uv,float bend,vec3 body,vec3 lip){
   float n=fbm3(uv*vec2(2.3,1.41)+vec2(.045*t,1.09));
   vec2 w=uv+vec2(.233,-.343)*(n-.49);
   float k=fbm3(w*vec2(4.35,2.06)+vec2(.065*t,1.71*n));
   float fine=noise(w*vec2(8.51,5.82)+vec2(1.92*k,-1.88*k));
   float s=uv.x;
   float f=uv.y+bend*((n-.49)*.876+(k-.46)*.394+(fine-.5)*.064);
   float g=.24*sin(5.91*s+1.47*n+.26*t)+.17*sin(3.7*s-1.91*k);
   float back=f+.34+g+.108*(k-.45);
   float line=f-.079*g;
   float lens=f-.122-.365*g+.31*(fine-.43);
   float angle=.5+.5*sin(7.31*s+6.66*n+2.19*k-.384*t);
   float inner=bell(lens,.077+.09*angle)*(.074+.53*sq(angle));
   float wisps=bell(f-.28+.53*g+.206*(k-.5),.055+.15*k)*sq(.16+fine);
   float rough=.27+sq(.13+k)+.48*fine;
   float focus=bell(back-.071,.22)+bell(line+.18,.29);
   vec3 glint=spectral(line,.046+.027*n,.081+.024*k);
   vec3 prism=spectral(back,-.056,.079+.053*n);
   float ridges=bell(f+.29*g-.067,.032)*sq(k+.22);
   float silk=bell(back-.243*fine,.045)*sq(n+.14);
   vec3 thick=body*(.64*bell(f,.87)+.26*bell(back,1.39)+.32*focus+.76*inner+.42*wisps);
   return thick*(.524+rough*.59)+lip*(.237*focus+.687*ridges+.69*silk+.59*inner+.51*wisps)*rough+
      (.336+1.14*lip)*((.153+.656*angle)*glint+(.48-.31*angle)*prism)*sq(rough);
 }
 vec3 radiance(vec2 p,vec2 anchor,vec3 hue,float size){
   vec2 q=(p-anchor)*vec2(asp,1.)/size;
   float r=dot(q,q);
   return hue*(.29*exp(-.27*r)+.981*exp(-2.46*r))+
      vec3(1.,.936,.773)*1.27*exp(-14.27*r);
 }
 vec3 depths(vec2 p,vec3 hue){
   vec2 q=p*vec2(asp,1.);
   float mist=fbm3(q*vec2(3.21,2.28)+vec2(.023*t,-.031*t));
   float fold=fbm3(q*3.63+vec2(1.63,-1.82)*mist+vec2(-.052*t,.01*t));
   float edge=pow(max(.01,abs(p.x)),3.);
   return vec3(.006,.006,.021)+hue*sq(mist+.07)*(.071+.52*sq(fold)+.172*edge);
 }
`,Jt=`
 varying float focal;
 void lumina(vec2 pos,vec2 radii,float angle,vec3 rgb,float amount,float core){
   focal=core;
   place(pos,radii,angle,vec4(rgb,uFront*amount));
 }
 float tangent(vec2 origin,vec2 next){
   vec2 d=(next-origin)*vec2(asp,1.);
   float r=d.y/max(length(d),.00001);
   return (d.x>.0?-1.:1.)*acos(clamp(r,-1.,1.));
 }
 void suspend(float i,float a,float b,float c,vec3 hue){
   float h=fract(b+t*(.05+.058*c));
   float life=sq(sin(3.14159*h))*(.32+.61*sq(.5+.5*sin(t*(1.07+b)+13.7*a)));
   float x=1.85*a-.924+.105*sin(6.28*c+3.17*h+.27*t);
   vec2 pos=mod(i,2.)<.5?above(x,.094+.788*h):below(x,.912-.87*h);
   float r=.007+.016*sq(c);
   lumina(pos,vec2(r,.97*r),.0,hue,life*(.69+.31*royal),.254);
 }
`,Qt=`
 varying float focal;
 void main(){
   float d=dot(corner,corner);
   float mist=exp(-4.88*d);
   float core=exp(-29.*d);
   float heart=exp(-86.*d);
   vec2 side=corner-vec2(-.13,.086);
   float slash=exp(-31.*sq(side.y)-8.*sq(side.x));
   vec3 light=tint.rgb*(.81+.32*mist)+vec3(1.,.956,.837)*(.59*core+.66*heart+.12*slash)*focal;
   float alpha=tint.a*(.455*mist+.63*core+.487*heart+.086*focal*slash);
   gl_FragColor=vec4(min(light,vec3(1.)),min(1.,alpha));
 }
`,Zt=Ue+`
 uniform float uSilver;
 float sealTime(){return .858+.269*full;}
 float transit(){return .638;}
 float wakeTime(){return sealTime()+transit();}
 float source(){return clamp(uCrest.x/asp,-.36,.36);}
 vec3 metal(){return mix(vec3(1.,.568,.139),vec3(.551,.719,1.),uSilver);}
 vec3 charge(float s){
   vec3 element=mix(vec3(1.,.127,.061),vec3(.093,.876,.481),s);
   return mix(element,mix(vec3(.963,.178,.42),vec3(.438,.36,1.),s),uSilver);
 }
 // Speed increases into the taper. Both currents make contact at the
 // same instant. Their free ends carry different amounts of slack.
 float advance(float s){
   float a=clamp(t/sealTime(),0.,1.);
   float lag=.18*(1.-s)*a*(1.-a);
   return (1.-a*(.403+.597*a)-lag)*(.777+.084*s+.042*royal);
 }
 float current(float h,float s){
   float drape=.473*sin(t*.729+s*2.48)+.196*sin(1.35*t-4.3*h);
   float w=h/(.69+.31*h);
   float offset=mix(-.836,.722,s)*w;
   float flex=mix(.263,.291,s)*sin(mix(5.87,6.66,s)*h+mix(2.85,3.66,s)+drape);
   float throwX=offset+flex*smoothstep(0.,.31,h)+.057*sin(7.1*h+drape)*w;
   return source()+(1.+source()*(1.-2.*s))*throwX;
 }
 vec2 feed(float h,float s){return above(current(h,s),h);}
 float run(float s){return fract((t-1.13)*(.236-.046*s)+s*.638);}
 float parked(float s){return (.82+.04*s)*(1.-run(s));}
 float ripple(float s){return afterglow()*sq(sin(3.141593*run(s)));}
`,Da=Zt+`
 // Strand width expands upstream. Inside each fold, the slow body and
 // fast highlights advect separately, trailing behind the incoming pearl.
 vec3 filament(vec2 p,float h,float s){
   float d=p.x-current(h,s);
   float w=.059+.257*max(h,0.)+.043*royal;
   float fog=pool(d,w*1.93);
   float arrival=advance(s);
   float impulse=pool(h-arrival,.34)*(1.-smoothstep(.08,.68,t-sealTime()));
   float breath=ripple(s)*pool(h-parked(s),.187);
   float tail=1.-smoothstep(.07,.931,t-sealTime()-.34*h);
   float load=.052+.207*tail+.117*afterglow()+impulse+.443*breath;
   float axis=h+.113*t+.514*smoothstep(.0,1.35,t)+.63*s;
   vec2 uv=vec2(axis*4.3,d/w);
   float fold=noise(uv+vec2(.0,.93*s))-.49;
   float f=uv.y+.721*fold+.16*sin(7.3*axis+fold*4.3);
   float fine=noise(vec2(uv.x*1.88+.316*t,3.24*f));
   float lip=pool(f+.27*fold,.114+.036*fine)+.68*pool(f+.39-.45*fine,.066);
   float pearl=pool(d,.174)*pool(h-arrival,.24)*(1.-smoothstep(.01,.46,t-sealTime()));
   vec3 hue=mix(charge(s),metal(),.162+.334*pool(h,.223));
   vec3 hot=mix(hue,metal(),.42);
   vec3 light=hue*(.116*fog+.47*pool(f,.69))*(.631+fine);
   light+=hot*lip*sq(fine+.31)*(.717+.187*royal);
   if(royal>.5){
     // A fainter, wider return folds around the leading edge. Local
     // corrections propagate upstream as the pull slackens.
     float slack=sin(7.33*h+.58*t+s*1.59);
     float sheet=f+.88*slack+.37*sin(1.27*t+8.92*h+.718*fine);
     float fringe=pool(sheet,.133)+.447*pool(sheet+.198+fold,.069);
     float lens=pool(sheet,.597)*sq(.54+fine);
     light+=hot*fringe*(.414+.279*fine)+hue*.389*lens;
     load+=.123+.081*tail;
   }
   return load*light*(.988-.132*royal)+pearl*(.23*hue+.128*hot);
 }
 vec3 eventAt(vec2 p){
   float h=heightAt(p);
   float depth=depthAt(p);
   vec2 q=p*vec2(asp,1.);
   float dt=t-sealTime();
   float dt2=t-wakeTime();
   float wind=.06*t+.354*smoothstep(.15,1.287,t);
   float haze=fbm3(vec2(3.23*p.x+wind,p.y*4.37+.053*t));
   vec3 air=mix(vec3(.144,.059,.044),vec3(.104,.056,.217),uSilver);
   vec3 room=vec3(.009,.005,.026)+air*sq(haze+.167);
   vec3 c=vec3(0.);
   float arrive=pool(dt,.193);
   float idle=afterglow();
   vec3 gold=metal();
   vec3 white=mix(vec3(1.,.875,.54),vec3(.809,.846,1.),uSilver);
   if(h>-.22){
     float dist=h*skyRoom();
     float dx=(p.x-source())*asp;
     float l=length(vec2(dx,dist));
     float aperture=pool(l,.216);
     float flare=pool(dist,.015+.026*royal)*pool(dx,.37);
     float edge=1.-smoothstep(.772,1.22,h);
     vec3 field=filament(p,h,0.);
     if(full>.5)field+=filament(p,h,1.);
     float heel=smoothstep(-.22,.027,h);
     float breath=idle*(.12+.206*sq(.5+.5*sin(1.86*t-.94*p.x)));
     float light=arrive+.41*pool(dt,.517)+breath;
     c+=edge*heel*field;
     c+=heel*gold*(.45*aperture*light+flare*(.37+.5*royal)*light);
     c+=heel*white*pool(l,.059)*light*1.47;
     // T2 reads as a short flash in the receiver. The brighter grades
     // send the same impact back through the upper field as a soft roll.
     if(full<.5){
       float duration=pool(dt-.183,.264);
       float lip=pool(dx,.163)*pool(dist,.056);
       float answer=pool(length(vec2(dx*.63,dist))-.452*max(.0,dt),.038);
       c+=heel*duration*(2.41*white*lip+gold*(.781*answer+.462*aperture));
     }else{
       float shadow=pool(dist-.672*dt+.49*dx*dx+.054*(haze-.49),.057+.181*l);
       c+=mix(gold,white,.306)*shadow*heel*pool(dt-.279,.372)*(.364+.46*royal)*(.39+haze);
     }
   }
   if(full>.5){
     // The pressure front reaches both lower corners from the apex,
     // carrying their distinct tints into the same point under the card.
     float side=smoothstep(.566,1.15,abs(p.x))*(1.-smoothstep(.0,.313,max(h,depth)));
     float crest=uCrest.y+pitchAt(p.x,uCrest);
     float lipY=uLip.y+pitchAt(p.x,uLip);
     float stepDown=clamp((crest-p.y)/max(.29,crest-lipY),0.,1.);
     float time=transit()*(.222*abs(p.x-source())+.774*stepDown);
     float sweep=pool(dt-time,.143+.088*royal);
     float drift=pool(sin(1.49*t-3.12*time+.91*p.x+.77*haze),.481);
     float back=.15+.42*haze;
     vec3 currentHue=mix(charge(smoothstep(-.3,.36,p.x)),gold,.43+.55*stepDown);
     c+=currentHue*side*back*((.39+1.17*royal)*sweep+idle*(.21+.21*drift+.12*royal));
     if(royal>.5 && side>.0){
       float slip=.17*t+.44*smoothstep(.089,2.08,t);
       float w=abs(p.x)-.946+.072*sin(2.96*p.y+.47*t)+.15*(haze-.46);
       float kink=noise(vec2(w*6.2,3.1*p.y+slip));
       float silk=pool(w+.161*(kink-.5),.106)*sq(.34+haze)+.27*pool(w-.047*kink,.019);
       float flash=sweep+.31*pool(dt-time+.113,.341)+.148*drift;
       c+=currentHue*silk*flash*smoothstep(0.,.26,side);
     }
     if(depth>-.24){
       float lower=depth*footRoom();
       float x=q.x-uLip.x;
       float heel=smoothstep(-.24,.0,depth);
       float throb=heel*(pool(dt2,.247)+idle*(.12+.183*drift));
       float lip=pool(lower,.117)*pool(x,.251);
       c+=gold*lip*throb*(.48+.54*royal);
       if(royal>.5){
         // The two colours have merged. A travelling fold in the wake
         // disperses in warm haze, with no fixed fan of straight rays.
         float advection=lower-.102*t-.139*smoothstep(-.13,.629,dt2);
         float norm=x/(.204+max(0.,lower));
         float roll=sin(t*.87+6.24*lower+.481*norm);
         norm+=lower*(.764*roll+.337*(haze-.5));
         float a=noise(vec2(3.12*norm,4.03*advection));
         float b=noise(vec2(5.73*norm+a*.69,6.23*advection+lower));
         float mantle=heel*pool(norm,1.306)*(.238+sq(.22+a))*(.38+sq(.42+b));
         float glow=pool(lower-.128,.233);
         float wake=pool(dt2-1.26*lower,.416);
         float raise=pool(lower-.264+.383*dt2+.54*x*x,.087);
         float wave=pool(lower-.718*dt2+.577*x*x+.068*(a-.51),.061);
         c+=gold*mantle*glow*(wake+.272*raise*pool(dt2,.39)+idle*(.179+.377*drift));
         c+=white*(lip*throb*(.388+.825*pool(lower,.027))+wave*pool(dt2-.26,.279)*mantle*.56);
       }
     }
   }
   return room+c*uFront;
 }
`,Ha=Zt+`
 varying float large;
 void main(){
   float i=floor(scatter.w*72.),s=mod(i,2.);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   large=0.;
   vec3 hue=mix(charge(s),metal(),.37);
   if(i<2.){
     // Two movable lenses. Each one collapses into its own reflected
     // highlight, then yields to much smaller intermittent condensates.
     float idle=afterglow();
     float closing=1.-smoothstep(-.05,.026,t-sealTime());
     float strength=(closing+.913*ripple(s))*(s<.5?1.:full);
     float h=closing>.0?advance(s):parked(s);
     float size=(.067+.033*full+.024*royal)*(.522+.478*smoothstep(.01,.37,h))
        *(1.-.58*idle)*mix(1.,.747,s);
     large=1.;
     vec3 sphere=mix(charge(s),vec3(.743,.806,1.),uSilver*.81);
     sphere=mix(sphere,metal(),1.-smoothstep(.0,.163,h));
     place(feed(h,s),vec2(size),0.,vec4(sphere,strength*uFront));
     return;
   }
   float z=fract(.14*t+b+.043*t*a);
   float glow=.453+.47*sq(sin(5.21*b+t*(.99+c)));
   float sz=.005+.018*c*c;
   vec2 pos;
   float light;
   float spin=.438+1.42*b+.27*t;
   if(i<mix(14.,24.,royal)){
     // The idle current carries a handful of sparks, still approaching
     // the same target as the opening lens, at independent speeds.
     s*=full;
     float h=i<6.&&t<1.7?advance(s)+.372*(a-.267)-.722*max(.0,t-sealTime()):.972*(1.-z);
     h=max(0.,h);
     float offset=(b-.5)*(.223+.476*h)*smoothstep(0.,.19,h);
     pos=above(current(h,s)+offset,h);
     light=smoothstep(.01,.116,h)*(1.-smoothstep(.79,.979,h))*glow;
     if(i<6.&&t>=1.7)light*=afterglow()*smoothstep(1.72,2.79,t);
     hue=mix(hue,vec3(1.,.906,.68),b);
     if(royal>.5&&i>=14.){
       float down=fract(.095*t+c);
       float d=.762*(1.-down);
       pos=below(uLip.x/asp+(a-.5)*(.23+1.66*d),d);
       light=sq(sin(3.14159*down))*glow*smoothstep(.99,1.89,t);
       hue=metal();
     }
   }else{
     // Collision spray. The bottom catches its share only after the
     // charge has passed down the sides. The high sparks rise and fall.
     float low=royal*step(44.,i);
     float age=t-mix(sealTime(),wakeTime(),low)-(.127+.23*low)*b;
     float f=clamp(age/(.586+.611*c-.21*(1.-full)),0.,1.);
     float dx=(2.*a-1.)*(1.21-.36*b)*f*(1.61-.61*f)*(.567+.433*full);
     float rise=f*(1.-f)*(1.11+2.26*b)*(.588+.412*full);
     pos=low>.5?below(uLip.x/asp+dx,rise*.78):above(source()+dx,rise);
     light=smoothstep(0.,.087,f)*(1.-smoothstep(.371,.985,f))*(1.-smoothstep(2.51,2.83,t));
     hue=mix(metal(),vec3(1.,.926,.83),.65*a);
     spin+=.39*t;
   }
   place(pos,sz*vec2(1.,1.48),spin,vec4(hue,light*uFront));
 }
`,_a=`
 varying float large;
 void main(){
   float d=dot(corner,corner);
   if(large<.5){
     float x=exp(-22.*sq(corner.x)-4.2*sq(corner.y));
     float y=exp(-11.*sq(corner.y)-4.6*sq(corner.x));
     float alpha=.34*exp(-5.45*d)+.713*x+.57*y;
     gl_FragColor=vec4(min(vec3(1.),tint.rgb+vec3(.643*alpha)),min(1.,tint.a*alpha));
     return;
   }
   // Light is collected on the reverse side of the curved surface.
   vec2 uv=corner*2.64;
   float radius=length(uv);
   float z=sqrt(max(.0,1.-dot(uv,uv)));
   float rim=exp(-sq((radius-.943)/.081));
   float fall=1.-smoothstep(.935,1.035,radius);
   float caustic=exp(-sq((uv.y+.53+.36*uv.x+.19*z)/.143))*fall;
   float spec=exp(-35.*dot(uv-vec2(-.321,.415),uv-vec2(-.321,.415)));
   float beam=exp(-sq((uv.y-.415)/.067)-sq((uv.x+.32)/.82));
   float focus=.071+.684*sq(z+.19)+.93*caustic;
   float gleam=exp(-12.*sq(uv.y-.4-.46*uv.x)-3.88*sq(uv.x+.387));
   vec3 hue=tint.rgb;
   vec3 col=hue*(.111+focus)+vec3(.98,.928,.856)*(.84*rim*focus+1.46*spec+.338*beam+.52*caustic+.56*gleam);
   col+=vec3(.25,.12,.087)*exp(-8.*d);
   float alpha=min(1.,.51*exp(-5.7*d)+.88*fall+.522*rim+.45*beam);
   gl_FragColor=vec4(min(vec3(1.),col),alpha*tint.a*(1.-smoothstep(.834,1.,max(abs(corner.x),abs(corner.y)))));
 }
`;function Ba(t){return[C(72,t,Ha,_a)]}const Re=`
 void main(){
   float r=dot(corner,corner);
   float core=exp(-17.*r);
   float haze=exp(-4.6*r);
   float pearl=exp(-sq((r-.31)*6.2));
   float roll=.5+.5*cos(2.9*corner.y+.8*corner.x);
   float opacity=(.18*pearl+.68*haze+.57*core)*tint.a;
   vec3 color=tint.rgb*(.57+.39*roll)+vec3(1.,.91,.72)*core*.62;
   gl_FragColor=vec4(min(color,vec3(1.)),clamp(opacity,0.,.99));
 }
`,eo=`
  // One short kick from underneath the print. Holding the pose only
  // brings the metal's reflection back, never repeats the toss.
  float tossAge(){return clamp((t-1.108)/1.064,0.,1.);}
  vec2 pitchAt(float u){
    return vec2(-.282-.626*u,-.886+1.036*u-1.091*u*u);
  }
`,to=t=>`
  // Thick struck edge in orthographic projection. The projected face
  // collapses at grazing incidence while the knurled edge stays visible.
  vec3 milled(vec2 p,vec3 base,float screen){
    float u=tossAge();
    vec2 q=(p-pitchAt(u))*vec2(asp,1.);
    float radius=${t?".049+.009*sin(3.14159*u)+.011*uImpact":".066+.018*sin(3.14159*u)"};
    vec2 m=q/radius;
    float axis=${t?".34-.51*u+.066*sin(4.92*u)":".56-1.01*u+.224*sin(4.92*u)"};
    m=mat2(cos(axis),sin(axis),-sin(axis),cos(axis))*m;
    float angle=${t?".49+5.45*u":".71+9.86*u"};
    float c=cos(angle),s=sin(angle);
    float z=abs(c);
    float halfWidth=.075*abs(s);
    float span=sqrt(max(0.,1.-m.x*m.x));
    float d=max(abs(m.x)-1.,abs(m.y)-z*span-halfWidth);
    float solid=1.-smoothstep(-.012,.048,d);
    float y=(m.y-sign(c*s)*halfWidth)/max(.013,z);
    float r=length(vec2(m.x,y));
    float face=(1.-smoothstep(.965,1.03,r))*smoothstep(.006,.09,z);
    float lamp=pool(c-.87,.13)+.63*pool(c+.81,.156);
    float gloss=pool(.591*m.x+.411*y+s*1.29+.12,.22);
    float ridge=pool(r-.878,.046)+.492*pool(r-.716,.027);
    float stamp=pool(abs(m.x+.137*y)-.201,.075)*(1.-smoothstep(.38,.562,r));
    float bevel=clamp(.43+.52*(m.x+y),.039,1.);
    float bars=.53+.47*cos(64.*m.x+.24);
    float flare=pool(m.x+.375-1.38*s,.142)+pool(m.x-.764,.074);
    vec3 copper=vec3(.47,.137,.026),honey=vec3(1.,.659,.112),milk=vec3(1.,.943,.675);
    vec3 profile=copper*(.14+.76*bars)+honey*(.098+.194*bars)+milk*flare*(.39+.887*bars);
    vec3 plate=copper*(.52+.56*z)+honey*(.438+.696*bevel+.66*lamp);
    plate+=milk*(.82*gloss+1.88*ridge*bevel+.46*stamp);
    plate*=1.-.609*pool(r-.808,.038)-.41*pool(r-.625,.08);
    float shine=pool(length(q),${t?".117":".19"})*(.365+1.02*lamp);
    vec3 aura=honey*shine+milk*pool(m.x+.475,.31)*pool(m.y-.661,.16)*lamp*1.52;
    vec3 mat=mix(profile,plate,face);
    vec2 gl=m-vec2(.691,.621*z);
    aura+=vec3(1.45,1.22,.794)*pool(${t?"u-.487,.071":"u-.524,.037"})*(
        pool(gl.y,.041)*pool(gl.x,1.283)+3.61*pool(length(gl),.168));
    float show=smoothstep(.031,.206,u)*(1.-smoothstep(.697,.962,u));
    return mix(base,mix(base+aura,mat+aura*.37,solid),show*(1.-.67*screen)${t?"*uFront":""});
  }
`,jr=eo+to(!1)+`
  vec3 eventAt(vec2 p){
    float high=p.y;
    vec2 q=vec2(p.x*asp,high);
    // The two banks roll in opposite directions. A third, nearer fold
    // briefly occludes both as they part above the top edge.
    float side=smoothstep(-.192,.315,q.x+.132*high);
    float lr=side*2.-1.;
    float jet=smoothstep(.09,.93,t-.182*side);
    float roll=smoothstep(.432,1.62,t-.32*side);
    float phase=.063*t+.281*jet+.077*roll;
    float yaw=sin(.72*t+2.12*side);
    vec2 heart=vec2(-.246+.227*jet+.045*sin(.864*t),.334+.376*jet+.046*sin(.712*t));
    vec2 d=q-heart;
    float twist=(1.672+.396*sin(.542*t)+.54*roll)*exp(-8.67*dot(d,d));
    vec2 v=q-d+mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*d;
    vec2 flank=q-vec2(.427-.117*roll,.502+.286*roll);
    float reverse=-1.635*exp(-16.52*dot(flank,flank));
    v+=mat2(cos(reverse)-1.,sin(reverse),-sin(reverse),cos(reverse)-1.)*flank;
    v-=vec2(.036*lr*jet,phase);
    float n=fbm3(v*3.13+vec2(.173*t,3.41));
    float f=fbm3(v*5.3+vec2(n*1.99-phase,-n*1.828+phase*1.6));
    float curl=fbm3(v*10.67+vec2(1.65*f+n,.081*t-1.421*f));
    float velvet=noise(34.5*v+4.24*curl);
    float fold=.46*n+.49*f+.201*curl+.042*velvet-.511;
    float breach=pulse(.479+.328*side,.34);
    float shove=royal*pulse(1.029,.329);
    float flare=pool(high-.407-.51*jet-.116*lr,.258);
    float breath=.5+.5*sin(t*.873+lr*1.833+3.16*n);
    float rim=abs(p.x)+.284*high*lr;
    float ceiling=high-.701+.212*sq(p.x+.196)-.074*yaw;
    float swell=.28*jet-.194*roll+.059*sin(phase*5.4);
    float lip=mix(.362-.569*rim-.214*jet,ceiling+.091-swell,smoothstep(.16,.65,high));
    float depth=fold+lip*.445;
    float bank=smoothstep(-.103,.085,depth);
    float hot=pool(depth+.041,.087);
    float lace=pool(depth+.047,.026)*(.46+.62*curl);
    float cauldron=pool(high-.648+.183*lr,.276)+.649*pool(high+.657+.16*q.x,.22);
    float path=cauldron+.483*pool(rim-.927,.34);
    float charge=.129+full*(.149+.301*breath)+.056*royal+.988*breach+shove*.539;
    float energy=charge*(.091+path+.61*flare*breach)*(full+(1.-full)*(1.-.783*side));
    float tint=smoothstep(-.201,.217,q.x+.192*high+.338*fold+.084*yaw);
    vec3 hue=mix(vec3(.856,.041,.108),vec3(.208,.128,.771),tint);
    vec3 sheen=mix(vec3(1.,.384,.221),vec3(.537,.65,1.),tint);
    vec3 base=vec3(.012,.005,.022);
    // Shadowed smoke over a rear light. A bright silver lining needs a
    // contiguous dark core in front of it to read as a volume.
    float inside=.125+.42*curl+.13*velvet;
    vec3 c=base+hue*energy*mix(1.44*inside,.17*inside,bank);
    c+=energy*(hue*(.85*hot+.282*inside)+sheen*(.781*lace+.427*sq(hot)))*(.34+.805*fold+.721*curl);
    c+=sheen*pool(depth-.089,.114)*sq(f)*energy*.88;
    float fire=pool(high-.682-.091*p.x,.118)*pool(p.x+.271-.49*jet,.631);
    c+=mix(sheen,vec3(1.,.745,.447),.512)*fire*(.667*breach+1.33*shove)*(.985-.731*bank);
    if(high>.31&&t<1.517){
      float part=.129*sq(p.x+.31)-.07*lr;
      float gate=high+.028*fold-part;
      float first=pool(gate-.47-.246*jet,.008)*pulse(.536,.191);
      float next=pool(gate-.537-.246*roll,.011)*pulse(.94,.221)*full;
      c+=vec3(1.,.773,.512)*(first+next)*(1.41-1.22*bank)*pool(q.x,.31);
    }
    // A little bulge in the trailing smoke opens before the coin arrives.
    float lower=pool(length((p-vec2(-.61,-.728))*vec2(asp,1.)),.226);
    float leak=pow(max(.001,.5+.5*sin(1.278*t+1.353+2.8*f)),6.);
    c+=vec3(1.,.516,.096)*lower*( .536*pulse(1.46,.261)+.467*leak*hot)*royal;
    if(royal>.5&&t>1.1&&t<2.19&&high<-.43)c=milled(p,c,smoothstep(.026,.318,depth));
    return c*(1.-.927*smoothstep(.806,1.045,abs(high)));
  }
`,Na=eo+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float u=fract(.072*t+b+.273*smoothstep(.119,1.189,t));
   float side=a>.51?1.:-1.;
   vec2 p=vec2((.734+.226*sin(3.91*u+19.*c))*side,2.*u-1.);
   float brightness=.188+.391*sq(sin(t*1.77+27.8*c));
   float r=.005+.017*sq(c);
   vec3 color=mix(vec3(1.,.371,.167),vec3(.529,.572,1.),step(.5,a));
   if(royal>.5&&scatter.w>.717){
     float age=clamp((t-1.441-.217*b)/.725,0.,1.);
     p=pitchAt(.361+.167*b)+age*vec2(.952*(a-.521),.316*c-.43*age);
     brightness=sin(3.14159*age)*.925;
     r=.011+.009*b;
     color=vec3(1.,.651,.154);
   }
   place(p,vec2(.46,1.23)*r,side*t+6.*a,vec4(color,brightness*smoothstep(.0,.1,u)*(1.-smoothstep(.879,1.,u))));
 }
`;function Or(t){return[C(29,t,Na,Re)]}const Ga=t=>t>=4?1.31:t===3?1.03:.68;function Va(t,e,o){const a=Ga(e),l=e>=3?Math.exp(-(((t-.73)/.097)**2)):0,s=e>=4?Math.exp(-(((t-1.068)/.08)**2)):0,i=t-a,r=i<0?0:Math.exp(-i*6.6),c=i<.56||e<3?0:Math.max(0,Math.sin(i*1.46-.9))**8,h=i>=0&&o.x<a;return o.set(t,l-.76*s,r,c),h}const $a=`
  float closeAt(float age){return 1.-smoothstep(.04,.64,age);}
  float edgeLight(float d){return exp(-d*176.)+.28*exp(-d*43.);}
`,Ua=$a+`
  uniform vec4 uCatch;
  // An optical seam on black enamel. The two pressure waves meet just
  // above the print, where the button would arrest their return.
  vec3 capture(vec2 p,float tier){
    float age=uCatch.x, kick=uCatch.y, snap=uCatch.z, pulse=uCatch.w;
    float full=step(.4,tier), royal=step(.9,tier);
    float lockY=.606;
    float h=p.x;
    float dx=p.x-.145*kick;
    float x=abs(dx);
    float y=p.y-lockY;
    float join=closeAt(age);
    float run=join*.91;
    float delay=max(0.,age-.12);
    // Black and gold travelling in two oppositely wound folds.
    float curve=y+.255*dx*dx+.084*kick*dx+.026*join*sin(9.*dx+4.*age);
    float gap=.064*join+.022*abs(kick)+.009*pulse;
    float seam=abs(curve)-gap;
    float d=abs(seam);
    float transit=exp(-sq((x-run)*6.2));
    float trail=exp(-sq((x-run-.24)*3.7))*smoothstep(-.1,.06,x-run);
    float feed=1.-smoothstep(.55,.94,age);
    float fillet=1.-smoothstep(.67,.94,x);
    float stria=noise(vec2(dx*4.,seam*180.-age*2.));
    vec3 amber=vec3(1.,.49,.075);
    vec3 edge=vec3(1.,.855,.46);
    vec3 core=vec3(1.,.985,.825);
    float flow=(.33+.7*transit+.47*trail)*feed+.12*full+.48*abs(kick)+.87*snap;
    float filament=edgeLight(d);
    vec3 c=mix(edge,amber,(1.-smoothstep(-.009,.009,curve))*.8)*filament*flow*fillet;
    c+=amber*exp(-d*24.)*(.25+.72*stria)*flow*fillet;
    c+=core*(transit+trail*.45)*exp(-d*103.)*(1.-smoothstep(.5,.72,age))*2.;
    float returning=exp(-sq((h-.63*sin(1.22*age))/.18));
    float glint=exp(-abs(curve-.036)*129.)*returning*full;
    c+=edge*glint*(.58+.32*pulse)*fillet;
    // T4 leaves a second, deeper shoulder. The reflection moves under the lip.
    float shoulder=y-.147+.184*dx*dx+.028*sin(delay*1.42);
    c+=amber*royal*exp(-abs(shoulder)*24.)*(.22+.45*stria)*(.18+returning)*fillet;
    float spot=sq(dx*uAspect)+sq(y);
    float pin=smoothstep(.35,.62,age)*(.37+snap*1.68+abs(kick)*.94+.75*pulse);
    c+=(core*exp(-spot*8100.)*1.8+edge*.82*exp(-spot*1060.)+amber*exp(-spot*143.)*.45)*pin;
    c+=core*snap*exp(-abs(y)*153.-x*3.2)*1.8;
    // Reflected pool, separated from the catch light by the entire card.
    float base=p.y+.51-.064*dx*dx;
    float bounce=exp(-sq(base/.046)-sq(dx/.53));
    c+=mix(amber,edge,.34)*bounce*(.06+.23*snap+.11*pulse+.18*abs(kick))*full;
    return c;
  }
`,oo=`
  vec4 vapour(vec2 v,float phase){
    float n=fbm3(v*3.13+vec2(.069*t,3.41));
    float f=fbm3(v*5.3+vec2(n*1.59-phase,-n*1.574+phase*1.31));
    float curl=fbm3(v*10.67+vec2(1.46*f+n,.042*t-1.34*f));
    float velvet=noise(34.5*v+4.24*curl);
    return vec4(n,f,curl,velvet);
  }
  float smokeDepth(vec4 fog){
    float n=fog.x,f=fog.y,curl=fog.z,velvet=fog.w;
    return .46*n+.49*f+.201*curl+.042*velvet-.511;
  }
`,ao=ne+`
 float tossAge(){return clamp((t-.791)/1.438,0.,1.);}
 vec2 pitchAt(float u){
    vec2 local=vec2(.074-.155*u,-.204+.417*u-.443*u*u);
    // Leave room for the rim even when the coin is facing straight out.
    local+=uImpact*vec2(.039-.078*u,-.033+.039*sin(3.14159*u));
    return fromPrint(local,uLip)/vec2(asp,1.);
 }
`,Ya=ao+oo+to(!0)+`
 vec3 eventAt(vec2 p){
    vec2 q=p*vec2(asp,1.);
    float side=smoothstep(-.209,.289,q.x+.122*p.y);
    float lr=side*2.-1.;
    float jet=smoothstep(.041,1.178,t-.214*side);
    float roll=smoothstep(.396,1.85,t-.26*side);
    float phase=.031*t+.139*jet+.039*roll;
    phase+=uImpact*full*(.046*jet+.022*roll+.012*t);
    vec2 a=q-vec2(-.174+.116*jet+.021*sin(.639*t),.568+.166*jet);
    vec2 b=q-vec2(.311-.066*roll,.593+.124*roll);
    float twist=(1.04+.189*sin(.537*t)+.306*roll)*exp(-9.89*dot(a,a));
    twist+=uImpact*full*.29*jet*exp(-11.7*dot(a,a));
    float counter=-.844*exp(-12.84*dot(b,b));
    vec2 v=q+(mat2(cos(twist)-1.,sin(twist),-sin(twist),cos(twist)-1.)*a);
    v+=mat2(cos(counter)-1.,sin(counter),-sin(counter),cos(counter)-1.)*b;
    v-=vec2(.026*lr*jet,phase);
    vec4 mist=vapour(v,phase);
    float n=mist.x,f=mist.y,curl=mist.z,velvet=mist.w,fold=smokeDepth(mist);
    float breach=pulse(.51+.356*side,.412);
    float shove=royal*pulse(1.096,.339);
    float breath=.5+.5*sin(t*.683+lr*1.833+3.16*n);
    float rim=abs(p.x)+.284*p.y*lr;
    float ceiling=p.y-.737+.212*sq(p.x+.196)-.051*sin(.611*t+2.28*side);
    float swell=.129*jet-.106*roll+.035*sin(phase*5.4);
    float lip=mix(.342-.504*rim-.201*jet,ceiling+.079-swell,smoothstep(.16,.65,p.y));
    float depth=fold+lip*.431;
    float bank=smoothstep(-.103,.085,depth);
    float hot=pool(depth+.041,.087);
    float lace=pool(depth+.047,.026)*(.46+.62*curl);
    float path=pool(p.y-.703+.107*lr,.26)+.589*pool(p.y+.63+.15*q.x,.208)+.405*pool(rim-.927,.34);
    float charge=.115+full*(.166+.268*breath)+.053*royal+.837*breach+shove*.397;
    float energy=charge*(.106+path+.27*breach*pool(p.y-.671-.074*lr,.251))*(full+(1.-full)*(1.-.783*side));
    float tint=smoothstep(-.216,.24,q.x+.098*p.y+.272*fold+.045*sin(.725*t));
    vec3 hue=mix(vec3(.856,.041,.108),vec3(.208,.128,.771),tint);
    vec3 sheen=mix(vec3(1.,.384,.221),vec3(.537,.65,1.),tint);
    float inside=.125+.42*curl+.13*velvet;
    vec3 c=vec3(.012,.005,.022)+hue*energy*mix(1.44*inside,.17*inside,bank);
    c+=energy*(hue*(.85*hot+.282*inside)+sheen*(.781*lace+.427*sq(hot)))*(.34+.805*fold+.721*curl);
    c+=sheen*pool(depth-.089,.114)*sq(f)*energy*.88;
    // One red puff breaks over the left corner. At T3 a second
    // bank answers diagonally, leaving a dark gap between the two.
    if(uLadder>.5&&royal<.5){
      vec2 top=atPrint(q,uCrest);
      vec2 low=atPrint(q,uLip);
      float drift=.035*sin(.934*t+3.09*n);
      float x=top.x+.259-.124*jet-drift;
      float y=top.y-.055-.071*jet+.116*(curl-.49)+.398*x*x;
      float head=pool(x,.191+.104*full)*pool(y,.106+.057*full);
      float open=pulse(.52+.421*x,.391+.046*full);
      float settle=full*smoothstep(1.01,2.29,t);
      float red=open+.427*full*pulse(.97,.422)+.19+settle*(.077+.361*breath);
      vec3 ink=vec3(.013,.005,.026)+vec3(.055,.012,.087)*fold*fold;
      float hotEdge=pool(depth+.042,.064)*(.46+.42*velvet)+lace;
      vec3 scarlet=vec3(.968,.038,.082)*(.298+.724*inside+.348*hotEdge)+
        vec3(1.,.394,.206)*(.298*hotEdge+.342*sq(curl));
      ink+=uFront*head*red*scarlet*(.636+.743*(1.-bank)+.348*curl);
      if(full>.5){
        float z=low.x-.436-.055*cos(.79*t+3.11*f);
        float tail=low.y+.188-.61*z*z+.138*(n-.462)+.085*(f-.426);
        float fog=pool(z,.308)*pool(tail,.143);
        float answer=pulse(1.134-.573*z,.442);
        float driftLight=.5+.5*cos(.792*t+5.12*f-.72*lr);
        float blue=answer+.076+settle*(.134+.323*driftLight);
        vec3 lilac=vec3(.276,.128,.873)*(.277+.715*inside+hotEdge*.31)+vec3(.582,.571,1.)*(.421*lace+.291*sq(hot));
        ink+=uFront*blue*fog*lilac;
        ink+=.113*c*pool(abs(p.x)-.94,.238);
      }
      return ink*(1.-.956*smoothstep(.826,1.039,abs(p.y)));
    }
    // Pressure lights the underside of the cloud just touching the print.
    // The cloud mass itself remains in the room when the print is tilted.
    vec2 top=atPrint(q,uCrest);
    float wisp=pool(top.y-.053-.11*(curl-.4)-.17*sq(top.x),.066)*pool(top.x,.291);
    c+=mix(sheen,vec3(1.,.745,.447),.383)*wisp*(.73*breach+1.117*shove)*(.938-.831*bank)*uFront;
    // A ridge of backlight parts the two banks. The mass moves much
    // less than the lighting that travels across its irregular inner lip.
    if(uImpact*full>.5){
      float split=pulse(.993+.614*abs(top.x)+.132*lr,.299);
      float rest=smoothstep(1.96,3.29,t)*sq(.5+.5*cos(1.319*t+5.931*tint+3.1*f));
      float height=top.y-.046-.131*jet+.114*sq(top.x)+.133*(n-.438)+.16*(f-.469);
      float glow=pool(height,.122)*(.217+.751*hot+.64*sq(f));
      float crest=pool(height-.046*(curl-.41),.033)*sq(.149+curl)*(.61+velvet);
      float breakUp=(.29+.805*royal)*split+.283*rest+.081;
      c+=uFront*breakUp*(sheen*(glow*.783+crest*1.83)+hue*glow*.72)*pool(top.x,.424);
      c+=sheen*lace*energy*(.216+.29*rest);
    }
    if(royal>.5){
      vec2 local=atPrint(q,uLip);
      float fog=pool(length(local+vec2(.0,.102)),.163);
      float leak=pow(max(.001,.5+.5*sin(.94*t+1.353+2.8*f)),5.);
      c+=vec3(1.,.511,.121)*fog*(.421*pulse(1.217,.383)+.402*leak*hot)*uFront;
      if(t>.791&&t<2.233){
        float cover=smoothstep(.043,.253,depth+.069*(curl-.39));
        if(uImpact>.5){
          // The reflection turns before the smoke closes over the coin.
          vec2 halo=(p-pitchAt(tossAge()))*vec2(asp,1.);
          float hit=pulse(1.509,.234);
          float radius=length(halo)+.063*(curl-.39)+.037*(n-.46);
          float fringe=pool(radius-.165,.061)*(.087+sq(f)+.671*lace);
          c+=uFront*vec3(1.,.498,.101)*hit*(fringe*1.89+pool(radius,.226)*(.323+.797*hot));
        }
        c=milled(p,c,cover);
      }
    }
    return c*(1.-.927*smoothstep(.806,1.045,abs(p.y)));
 }
`,Ka=ao+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float u=fract(.042*t+b+.14*smoothstep(.119,1.411,t));
   float side=a>.51?1.:-1.;
   vec2 p=vec2((.792+.146*sin(3.91*u+19.*c))*side,2.*u-1.);
   float brightness=(.21+.352*sq(sin(t*1.29+27.8*c)))*smoothstep(.0,.112,u)*(1.-smoothstep(.868,1.,u));
   float r=.005+.017*sq(c);
   vec3 color=mix(vec3(1.,.371,.167),vec3(.529,.572,1.),step(.5,a));
   if(royal>.5&&scatter.w>.717){
     float start=.409+.177*b;
     float age=clamp((t-.791-start*1.438)/.81,0.,1.);
     vec2 stepOut=age*vec2(.216*(a-.63),.117*c-.139*age);
     stepOut+=uImpact*age*vec2(.142*(a-.44),.12*c-.052*age);
     p=pitchAt(start)+stepOut/vec2(asp,1.);
     brightness=sin(3.14159*age)*.87*uFront;
     r=.01+.006*b;
     color=vec3(1.,.651,.154);
   }
   if(uLadder>.5&&royal<.5){
     bool second=full>.5&&a>.51;
     vec2 spot=second?fromPrint(vec2(.323+.348*c,-.072-.256*u),uLip):
         fromPrint(vec2(-.346+.332*c+.038*sin(4.71*u),.013+.221*u),uCrest);
     p=spot/vec2(asp,1.);
     brightness*=uFront*(second?smoothstep(.4,1.03,t):1.);
     color=second?vec3(.697,.617,1.):vec3(1.,.489,.238);
   }
   r*=1.+uImpact*full*(.145+.221*royal);
   place(p,vec2(.61,1.04)*r,side*t*.561+6.*a,vec4(color,brightness));
 }
`;function Xa(t){return[C(29,t,Ka,Re)]}const lo=ne+`
 float seize(float age){
   float sag=.053*(1.-smoothstep(.014,.729,age));
   float lift=smoothstep(.913,2.417,age);
   return sag+.173*lift+uImpact*full*(.024*(1.-smoothstep(.014,.729,age))+.105*lift);
 }
 // A small lift at the wrist, before the high sky answers at T4.
 float suspensionHeight(float x){
   float reach=.063+.088*full;
   return -.216-.469*x*x+reach*smoothstep(.51,1.43,t-.27*x)
        +.031*sin(1.071*t+5.11*x);
 }
 float touch(){return exp(-sq((t-.801)/.226));}
`,Ja=lo+`
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   vec2 palm=atPrint(q,uLip);
   vec2 crest=atPrint(q,uCrest);
   float lift=seize(t);
   float contact=touch();
   float free=full*smoothstep(1.88,3.021,t);
   float drift=.032*t;
   float air=fbm3(q*vec2(3.57,2.34)+vec2(drift,-.416*drift));
   float m=fbm3(q*vec2(8.31,6.62)+vec2(air-.52*drift,-1.76*lift));
   vec3 steel=vec3(.043,.114,.269),ice=vec3(.419,.697,.982);
   vec3 ochre=vec3(.956,.391,.07),honey=vec3(1.,.713,.245),ivory=vec3(1.,.951,.694);
   vec3 c=vec3(.004,.011,.039)+steel*sq(air+.052)*(.773+full*.87);
   // Cool distant daylight always travels down. The break in the cloud
   // above his hair only receives light after the palm has lifted it.
   float focus=-.179-.359*(p.y-.824);
   float axis=(q.x-focus)/max(.3,1.553-p.y);
   float rays=fbm3(vec2(12.46*axis+.045*t,1.125*p.y+.452*air));
   float slats=noise(vec2(43.72*axis+.21*air,1.71*p.y-.079*t));
   float cloud=sq(rays+.191)*(.213+.787*slats);
   float fan=pool(axis,.379)*(.101+1.377*cloud);
   fan*=smoothstep(-.613,.709,p.y)*(1.-smoothstep(.856,1.06,p.y));
   float morning=pulse(.376,.418);
   float answer=pulse(1.683,.452);
   float echo=royal*pulse(2.112,.419);
   float pulseTop=.5+.5*sin(1.031*t+air*2.664+2.36*p.x);
   float sweep=pulse(1.493-.49*crest.x,.409);
   float sky=answer+.557*echo;
   c+=fan*(ice*(.456+.424*full+.396*morning)+honey*(.429*morning+.648*sky));
   float veil=crest.y-.101+.207*crest.x*crest.x-.049*(m-.501);
   float crown=pool(veil,.104)*pool(crest.x-.022,.252);
   float split=pool(veil+.031*(rays-.41)+.017,.021)*pool(crest.x,.189);
   float light=full*(.212+.911*sweep+.456*echo)+free*(.112+.355*pulseTop);
   c+=uFront*light*(honey*crown*(.213+.726*m)+ivory*(.971*cloud*crown+.635*split*sq(rays+.037)));
   // A compact pinch at finger height. Only this edge and its flecks
   // follow the hand. No moving frame encircles the illustration.
   float reach=smoothstep(.099,.677,t)*(1.-smoothstep(1.288,2.147,t));
   float breath=.5+.5*cos(1.351*t+.614*air+3.911*palm.y);
   float push=pool(palm.y+.062-.178*smoothstep(.89,1.817,t),.134);
   float stream=fbm3(vec2(10.083*palm.x+.469*m,4.257*(palm.y-lift)+.389*air-drift));
   float w=.037+.216*abs(palm.y);
   float path=palm.x-.011+.122*sq(palm.y)+.022*(stream-.47);
   float near=pool(path,w)*pool(palm.y,.341);
   float grip=pool(length(palm-vec2(.007,.0)),.068);
   float thread=pool(path+.006,.008+.011*stream)*pool(palm.y,.152);
   float charge=.16+.517*reach+.341*contact+free*(.097+.319*breath);
   c+=uFront*charge*(honey*near*(.611+1.825*sq(stream))+
     ivory*(grip*(.526+1.28*contact)+.562*thread*(.376+stream)+push*near*.587));
   if(uLadder>.5&&royal<.5){
     // T2 is a single pinch of gold, concentrated at the open hand.
     // T3 keeps a cold, descending counter-light above a rising bank.
     vec2 foot=vec2(q.x-.242,p.y+.554);
     float wind=.04*t;
     float wave=foot.y-suspensionHeight(foot.x)-.556*foot.x;
     float silk=noise(vec2(7.413*foot.x-wind,18.1*wave+.773*air));
     float bend=wave+.069*(silk-.494)+.074*(air-.47);
     float flakes=noise(vec2(53.3*foot.x+.43*m,81.79*bend+.69*silk));
     float dust=pool(bend,.087)*pool(foot.x,.142+.129*full);
     float fleck=sq(sq(flakes))*(.376+1.673*sq(silk));
     float catchLight=pulse(.601+.512*foot.x,.317)+.561*contact;
     float steady=free*(.221+.405*sq(.5+.5*sin(.874*t+5.06*foot.x+air)));
     float swirl=.172+catchLight+steady+.519*full*pulse(1.296+.672*foot.x,.467);
     vec3 dark=vec3(.005,.014,.044)+steel*sq(air)*(.238+.437*full);
     vec3 amber=ochre*(.227+.527*m)+honey*(.632*sq(silk)+.287*air)+ivory*fleck;
     dark+=dust*swirl*amber;
     dark+=uFront*charge*(honey*near*(.664+1.12*sq(stream))+
       ivory*(grip*(.716+1.16*contact)+thread*.42+push*near*.516));
     if(full>.5){
       float shaft=pool(axis+.042,.263)*(.083+1.561*cloud);
       float clear=pulse(.822,.392)+.631*pulse(1.469,.445)+free*(.282+.324*pulseTop);
       dark+=ice*shaft*(.361+.875*clear)*smoothstep(.153,.693,p.y);
       float sparkle=pool(bend+.023*(m-.44),.021)*pool(foot.x,.245);
       dark+=honey*sparkle*swirl*sq(.131+silk)*(.286+.811*flakes);
       dark+=steel*pool(foot.y+.213,.189)*(.177+.383*air);
     }
     return dark*(1.-.966*smoothstep(.802,1.036,abs(p.y)));
   }
   // Shear the sun through the high cloud as the hand opens. Broad
   // light reaches the crest first, then breaks into individual shafts.
   if(uImpact*full>.5){
     float wake=pulse(1.414+.855*crest.x,.366);
     float hot=pulse(1.861,.342)*royal;
     float relief=pool(length((crest-vec2(.021,.153))*vec2(.752,1.)),.136);
     float day=free*(.109+.278*sq(pulseTop))+.096;
     float veilLight=(.31*wake+.689*hot+.178*sky+day)*uFront;
     c+=veilLight*(ivory*relief*(.682+1.407*cloud)+honey*(.542*fan+.911*crown));
     c+=fan*(.176+.323*royal)*(sky+.371*free)*mix(ice,ivory,rays);
     float pathY=palm.y-.098-lift*.639;
     float carry=pool(pathY,.319)*pool(path-.029,.084)*uFront;
     float updraft=pulse(1.193+.867*palm.y,.367);
     c+=carry*(honey*(.367+1.38*sq(stream))+ivory*thread)*(.173+.548*updraft+.365*breath*free);
   }
   // A low, open sweep of settling grains. The cool shadow behind this
   // shelf separates it from the hand even during the brightest moment.
   float x=q.x-.082;
   float y=p.y+.732-.127*lift-.814*x*x+.051*(air-.53)+.066*(m-.43);
   // The wave travels over the gold toward the hand, then the
   // grains release. The shelf remains low, with no orbit up the side.
   float rise=uImpact*full*pulse(.813+.863*x,.395);
   y-=rise*(.034+.046*royal);
   float wet=noise(vec2(8.431*x-1.288*lift,.052*t+19.132*y));
   float vein=pool(y+.028*(wet-.47),.018+.012*air);
   float base=pool(y,.113)*pool(x,.376);
   float far=pool(y+.053+.084*x,.149);
   float glow=.5+.5*cos(.821*t+4.39*air+5.731*x);
   float lower=.134+.702*pulse(.527+.246*x,.497)+.229*full*contact+
               .346*echo+free*(.091+.259*glow);
   c+=steel*far*(.229+.674*air);
   c+=lower*(ochre*base*(.336+1.118*m)+honey*base*(.691*sq(wet)+.591*air)+
       ivory*vein*pool(x,.247)*(.214+.947*sq(m))*(.141+.792*wet));
   // A discontinuous, backlit edge in the lower cloud. Its larger
   // grains lift with the cloud. The finest flecks only catch light.
   if(y>-.214&&y<.214){
     float edge=y+.043*(wet-.51)+.024*(air-.47);
     float soft=pool(edge,.069)*pool(x-.026,.324);
     float s=65.17*x+2.11*m-.284*t;
     float flake=noise(vec2(s,104.31*edge+.871*wet-.17*t));
     float grit=noise(vec2(s*1.86+wet,155.92*edge+1.53*m));
     float gold=sq(sq(flake))*(.199+1.143*wet)+1.93*smoothstep(.756,.957,grit)*sq(wet+.061);
     float rim=pool(edge+.019,.011)*sq(.267+wet)*(.171+.829*flake);
     float gleam=soft*(.053+.326*full+.291*royal+.473*lower)*(.326+.817*sq(glow));
     c+=gleam*(ivory*gold+honey*(rim+.273*flake));
   }
   if(uImpact*full>.5){
     float spill=royal*pulse(1.748-.814*x,.422);
     float driftGold=free*(.161+.269*sq(.51+.49*sin(1.16*t-7.12*x+2.66*air)));
     float streamY=y+.035*(air-.48)+.041*(wet-.47);
     float fold=pool(streamY,.076)*(.371+.93*sq(wet)+.711*sq(m));
     float tip=pool(streamY-.037+.019*(m-.46),.017)*sq(.154+wet);
     float fire=(rise*(.372+.81*royal)+.719*spill+driftGold)*pool(x-.028,.349);
     c+=fire*(honey*fold+ivory*tip+ochre*pool(y+.047,.169)*(.344+.413*m));
   }
   return c*(1.-.943*smoothstep(.811,1.027,abs(p.y)));
 }
`,Qa=lo+`
 void main(){
    float a=scatter.x,b=scatter.y,c=scatter.z;
    float family=mod(floor(scatter.w*94.),5.);
    float shift=seize(t+.243*(b-.481));
    float age=t+.517*c;
    float rest=full*smoothstep(1.877,2.91,t);
    float glimmer=.24+.76*sq(.5+.5*sin(age*(1.163+.781*b)+5.4*a+17.329*c));
    float size=.006+.012*sq(c);
    float opacity=.56;
    vec2 pos;
    vec3 hue=mix(vec3(1.,.647,.193),vec3(1.,.96,.725),c);
    if(family<.5){
      float fall=fract(b+.053*t*(.713+.517*c));
      pos=vec2(asp*(2.191*a-1.27+.653*fall),1.09-2.18*fall);
      opacity=.436*sq(sin(3.14159*fall));
      hue=mix(vec3(.41,.728,1.),vec3(.824,.891,1.),a);
    }else if(family<2.5){
      float x=(a-.497)*.737;
      float h=-.728+.823*x*x+.154*(b-.439)+shift*(.114+.429*b)+.018*sin(age+6.31*c);
      h+=uImpact*full*exp(-sq((t-.813-.863*x)/.395))*(.034+.046*royal);
      pos=vec2(x+.069-.028*sin(age*.834+7.58*b),h);
      size*=1.+.161*full;
      opacity=.434+.471*exp(-sq((age-.82)/.603))+.198*rest;
    }else if(family<3.5){
      float path=.016+.07*(b-.451)+.017*cos(.907*t+3.91*c);
      float y=.431*(a-.471)+shift-.034+.029*rest*sin(1.431*t+16.12*b);
      pos=fromPrint(vec2(path,y),uLip);
      opacity=(.553+.561*touch())*uFront;
    }else{
      float x=(b-.314)*.516;
      float h=.049+.172*a+.047*sin(1.15*t+9.31*a);
      pos=fromPrint(vec2(x,h-.401*x*x),uCrest);
      opacity=uFront*(.152+.851*exp(-sq((t-1.637-.387*b)/.422))+.513*rest);
    }
    if(uLadder>.5&&royal<.5){
      if(family<.5&&full>.5){
        // A few cool motes fall through the upper light.
        float cycle=fract(b+.094*t*(.69+.413*c));
        pos=vec2(-.341+.24*a+.149*cycle,1.03-.578*cycle);
        opacity=.726*sq(sin(3.14159*cycle));
      }else if(family<2.5){
        float x=(a-.54)*(.224+.248*full);
        float y=suspensionHeight(x)+.556*x+.148*(b-.49)+.023*sin(age+6.27*c);
        pos=vec2(.242+x,y-.554);
        hue=mix(vec3(1.,.586,.123),vec3(1.,.942,.714),c);
        opacity=(.421+.412*touch()+.212*rest)*(.62+.37*glimmer);
      }else{
        float y=(a-.491)*(.212+.217*full)+shift-.049+.027*rest*sin(age+15.72*b);
        pos=fromPrint(vec2(.014+.068*b+.018*cos(age+7.42*c),y),uLip);
        opacity=uFront*(.58+.618*touch());
      }
    }
    if(uImpact*full>.5&&family>.5){
      size*=1.112+.226*royal;
      opacity*=1.+.387*royal+.348*rest;
      if(family>3.5){
        float sun=exp(-sq((t-1.758)/.532));
        hue=mix(hue,vec3(1.26,1.172,.908),sun);
        opacity*=1.-.472*sun;
      }
    }
    if(c>.94){size*=2.181;opacity*=.458;}
    place(pos/vec2(asp,1.),size*vec2(.776,1.192),.61*t+8.94*a,vec4(hue,opacity*glimmer));
 }
`;function Za(t){return[C(94,t,Qa,Re)]}const so=ne+`
 float latch(){return .781+.261*full;}
 float inward(float h){return -.235*h-.847*h*h;}
 float outward(float h){return h*(.32+.274*h);}
`,el=so+`
 const vec3 ruby=vec3(.998,.106,.058);
 const vec3 apricot=vec3(1.,.593,.201);
 const vec3 whiteGold=vec3(1.,.892,.668);
 const vec3 lagoon=vec3(.072,.37,.936);
 const vec3 silver=vec3(.493,.833,1.);

 vec3 inlet(vec2 v,float air){
   float h=-v.y;
   float d=max(0.,h);
   float age=t+.16*(1.-full);
   float squeeze=smoothstep(.106,.938,age);
   float life=smoothstep(.0,.31,age)*(1.-smoothstep(.69,1.056,age));
   float hold=pulse(.886-.158*(1.-full),.156);
   float rest=full*smoothstep(1.93,3.36,t);
   float ebb=.5+.5*cos(1.081*t+6.32*d+air);
   float s=d+.238*squeeze+.036*t;
   float x=(v.x-inward(d))/(.046+.583*d);
   float n=fbm3(vec2(2.117*x+.12*air,4.316*s));
   float r=x+.245*(n-.47)+.122*sin(6.18*s+.217*x);
   float grain=noise(vec2(12.58*r+.716*n,3.8*s));
   float gold=pool(r+.151,.113+.144*n)*(.202+.678*grain);
   float core=pool(r,.794)*(.362+1.67*n*n);
   float wire=pool(r-.487,.054)*sq(grain)+.67*pool(r+.523,.073)*sq(n);
   float press=pool(d-.236*(1.-squeeze),.102);
   float energy=life*(.439+.984*press)+rest*(.109+.166*sq(ebb));
   float mask=smoothstep(-.044,.012,h)*pool(d,.299);
   vec3 c=energy*(ruby*core*1.643+apricot*gold+whiteGold*wire*(.43+.646*royal));
   float port=pool(v.x,.096)*pool(h-.006,.069);
   c+=apricot*port*(.67*life+1.48*hold+rest*(.123+.264*ebb));
   c+=whiteGold*pool(v.x,.067)*pool(h-.009,.009)*(.196*life+hold+.106*rest*ebb);
   if(uLadder>.5&&royal<.5){
     // A close, short recall. The upper opening answers after the pinch.
     float lip=pool(r-.086,.587+.136*full);
     float intake=pool(d-(.124+.102*full)*(1.-squeeze),.074+.043*full);
     float draw=life*(.49+1.14*intake)+rest*(.201+.303*sq(ebb));
     vec3 heat=ruby*lip*(.638+1.611*sq(n))+apricot*gold+.247*whiteGold*wire;
     vec3 hot=heat*draw+port*apricot*(.442*life+1.33*hold+.214*rest*ebb);
     hot+=whiteGold*pool(v.x,.062)*pool(h-.01,.008)*(.21*life+.878*hold);
     return hot*smoothstep(-.044,.012,h)*pool(d,.143+.135*full);
   }
   if(uImpact*full>.5){
     // A wider outer fold catches highlights as the return contracts.
     // Follow the same inlet centre as the grains, keeping the edge fixed.
     float fold=x+.213+.27*(n-.471)+.122*sin(7.16*s+.33*x);
     float pinch=pool(fold+.416*(1.-squeeze),1.108);
     float spark=pool(fold+.818,.145+.15*n)*(.145+sq(n+.114));
     float flash=pulse(.798-.966*d,.275)*(.488+.712*royal);
     float ambient=rest*(.201+.24*sq(ebb));
     float draw=flash+ambient+.41*life;
     c+=draw*(ruby*pinch*(.273+.974*n)+apricot*(spark+.457*gold)+
        whiteGold*wire*(.173+1.281*press));
     c+=port*apricot*(.416*life+.782*hold+.146*rest);
     mask*=1.+.673*smoothstep(.011,.273,d);
   }
   return c*mask;
 }

 vec3 outlet(vec2 v,float air){
   float h=max(0.,v.y);
   float a=t-latch();
   float x=v.x-outward(h);
   float curv=x/(h+.109);
   float dist=length(vec2(x*.61,h));
   float flow=.038*t+.267*smoothstep(-.039,1.391,a);
   float curl=fbm3(vec2(2.954*curv+.31*air-.054*t,4.72*dist-3.02*flow));
   float strand=fbm3(vec2(9.418*curv+.811*curl,2.67*dist-.91*flow));
   float silk=noise(vec2(19.547*curv+.962*strand,3.314*dist-flow));
   if(uLadder>.5&&royal<.5){
     float contact=pool(x,.088)*pool(h,.087);
     float ignite=pulse(latch()+.194,.213);
     if(full<.5){
       // T2 catches the opposite edge only. No second flight.
       return ignite*(silver*1.18+lagoon*(.452+strand))*contact*smoothstep(-.029,.008,v.y);
     }
     float axis=curv-.138-.197*(strand-.46);
     float cut=pool(axis,.344+.085*curl);
     float lift=pool(a-.26-1.553*dist,.453)*smoothstep(-.138,.18,a);
     float roof=pool(dist+.027*(curl-.459)-.347*a,.042);
     float crest=roof*smoothstep(.024,.26,a)*(1.-smoothstep(.656,1.18,a));
     float ripple=.5+.5*cos(1.081*t-7.51*dist+2.381*strand+2.787);
     float keep=smoothstep(.67,1.74,a)*(.218+.249*sq(ripple));
     vec3 beam=lagoon*(.634+.981*strand)+silver*(.267+.831*sq(silk));
     vec3 flight=beam*cut*(lift+keep)*(.452+.91*curl+.738*sq(strand));
     flight+=silver*(contact*1.312*ignite+cut*crest*(.332+.941*sq(silk)));
     return flight*pool(h,.287)*smoothstep(-.039,.011,v.y);
   }
   float shape=pool(curv-.184-.218*curl,.516)+(.216+.489*full)*pool(curv+.457,.273);
   float fan=shape*(.198+.759*curl+1.987*sq(strand)*(.371+.709*silk));
   float plume=pool(a-.314-1.626*dist,.473)*smoothstep(-.148,.18,a);
   float tail=full*smoothstep(.711,1.731,a);
   float shimmer=.5+.5*cos(1.07*t-1.617*curv+air+1.88*curl);
   float idle=tail*(.109+.169*royal)*(.515+.739*shimmer);
   float swell=plume+idle;
   float edge=dist+.029*(curl-.431)+.026*(strand-.51);
   float wave=pool(edge-.297*(a-.058),.039)*smoothstep(.036,.291,a)*(1.-smoothstep(.57,1.17,a));
   float echo=royal*pool(edge-.246*(a-.364),.026)*smoothstep(.354,.703,a)*(1.-smoothstep(.94,1.45,a));
   float shine=(wave+.702*echo)*shape*(.22+.956*sq(strand))*(.33+.98*silk);
   vec3 c=(lagoon*1.13+silver*(.214+.795*sq(strand)))*swell*fan;
   c+=silver*shine+whiteGold*.335*shine*silk;
   float contact=pool(x,.091)*pool(h,.102);
   c+=(silver+whiteGold*.473)*contact*(1.86*pool(a-.166,.201)+.26*swell);
   if(uImpact*full>.5){
     // The opening starts narrow. A second face unfolds into the
     // unlit space on the right of the port, downstream of the first.
     float open=smoothstep(.031,.811,a);
     float blade=curv-.448-.474*open-.284*(strand-.46);
     float cut=pool(blade,.34+.141*air);
     float ridge=pool(blade-.524*(curl-.46),.115)*(.173+sq(silk));
     float flare=pulse(latch()+.589+1.343*h,.369);
     float arm=(.341+.917*royal)*flare+tail*(.153+.271*royal)*(.48+.761*shimmer);
     c+=arm*(lagoon*(.712+strand)*cut+silver*(.716*ridge+.539*cut*sq(silk)));
     c+=fan*silver*(.27*plume+.272*idle)+shine*(silver*1.124+whiteGold*.523);
     c+=silver*pool(curv,.772)*pool(h,.328)*tail*.127;
   }
   return c*pool(h,.331)*smoothstep(-.049,.012,v.y);
 }
 vec3 eventAt(vec2 p){
   vec2 q=vec2(asp*p.x,p.y);
   vec2 lower=atPrint(q,uLip);
   vec2 upper=atPrint(q,uCrest);
   float air=fbm3(q*vec2(3.31,3.95)+vec2(.031,-.046)*t);
   float blue=smoothstep(-.492,.489,p.y);
   vec3 c=mix(vec3(.045,.009,.02),vec3(.012,.031,.079),blue)*(.372+.637*air);
   if(lower.y<.05)c+=uFront*inlet(lower,air);
   if(upper.y>-.05)c+=uFront*outlet(upper,air);
   if(uLadder>.5&&royal<.5){
     float transfer=pulse(1.193,.409)+.247*smoothstep(1.592,3.137,t);
     c+=full*uFront*transfer*pool(length(lower+vec2(.038,.048)),.147)*ruby*(.164+.379*air);
     return c*(1.-.944*smoothstep(.824,1.038,abs(p.y)));
   }
   float glint=pool(t-latch()-.22,.294);
   float response=royal*pool(t-latch()-.693,.326);
   c+=lagoon*response*pool(length(lower+vec2(.091,.089)),.206)*(.149+.446*air)*uFront;
   if(uImpact*full>.5){
     // A warm impression remains under the card during the handoff.
     // The returning cool light breaks across it without moving its origin.
     float warmth=pulse(.994,.481);
     float fade=full*smoothstep(1.8,3.291,t);
     float remnant=pool(length((lower+vec2(.094,.113))*vec2(.667,1.)),.232);
     float scatter=pool(length(upper-vec2(.145,.143)),.302);
     c+=uFront*remnant*(ruby*(.216*warmth+.122*fade)*(.32+air)+silver*.392*response*sq(air+.15));
     c+=uFront*scatter*lagoon*sq(air+.18)*(.326*glint+.481*response+.129*fade);
   }
   c+=sq(air)*pool(abs(p.x)-.822,.236)*(.119+.733*glint)*silver;
   return c*(1.-.944*smoothstep(.824,1.038,abs(p.y)));
 }
`,tl=so+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float i=floor(scatter.w*38.);
   bool outwards=mod(i,2.)>.5;
   float up=clamp((t-latch()-.116-.351*c)/(1.07+.317*b),0.,1.);
   float down=clamp((t+.139*(1.-full)-.157*b)/(.758+.11*a),0.,1.);
   float v=outwards?up:down;
   bool rest=t>2.961&&i<10.;
   if(rest)v=fract(.107*t*(.77+.34*b)+a);
   float d=outwards?v*(1.53-.53*v):1.-v*v;
   float h=d*(.097+.184*a);
   float variation=(b-.473)*h*(outwards?1.43:1.057);
   if(uLadder>.5&&royal<.5){
     h*=.38+.56*full;
     variation*=.223+.312*full;
   }
   vec2 pos=outwards?fromPrint(vec2(outward(h)+variation,h),uCrest):
     fromPrint(vec2(inward(h)+variation,-h),uLip);
   float alpha=sq(sin(3.141593*v))*uFront*(rest?.429*full*smoothstep(2.961,3.653,t):.498+.424*royal);
   vec3 tint=outwards?vec3(.537,.822,1.):vec3(1.,.482,.18);
   float size=.005+.009*sq(c);
   size*=1.+uImpact*full*(.216+.17*royal);
   place(pos/vec2(asp,1.),size*vec2(.773,rest?1.:1.54),-.34,vec4(tint,alpha));
 }
`;function ol(t){return[C(38,t,tl,Re)]}const ro=`
  const float hit=.55;
  vec2 contact(){return vec2(.354,-.679);}
  vec2 landAt(float group){
    return contact()+mix(vec2(.346,-.027),vec2(-.517,.008),group);
  }
  float lands(float group){return 1.336+.325*group;}
  float swellAt(float age){return smoothstep(-.005,.186,age)*(1.-smoothstep(.246,.599,age));}
  float radiusAt(float age){return .034+.113*smoothstep(-.024,.46,age);}
  // T2 closes the opening with a single crown. T3 and T4 also rebound.
  float returnAt(float age){return full*smoothstep(.307,.562,age)*(1.-smoothstep(.57,.898,age));}
`,io=ro+`
  vec3 waterPoint(float angle,float height,float age,float spout){
    float h=height;
    float roll=angle+.13*age+.042*sin(3.*angle+age*4.);
    vec2 radial=vec2(cos(angle),sin(angle));
    float rise=swellAt(age);
    float crest=.59+.196*sin(5.*roll)+.101*sin(9.*roll+1.3)+.099*cos(3.*roll-.4);
    float tips=.5+.5*cos(11.*roll+.93*sin(5.*roll)+.48*age);
    float heightScale=.57+.24*full+.19*royal;
    float edge=.924*crest+.33*smoothstep(.48,.99,tips);
    float uplift=.103*(1.-.24*radial.y)*edge*rise*heightScale;
    float waist=h*(1.-h);
    float r=radiusAt(age)+rise*(.049*sq(h)-.051*waist+.015*sin(7.*roll+1.2)*h);
    r+=rise*(.008*sin(3.8*h+11.*roll+age*4.)+.009*sq(h)*sin(4.4*h+5.*roll));
    float y=h*uplift+.013*rise*waist;
    float shear=.035*rise*h;
    if(spout>.5){
      // The cavity closes and throws a narrower jet back up. Draw it
      // between the far and near faces of the collapsing crown.
      float jet=returnAt(age);
      r=(.012+.047*sq(1.-h)+.007*sin(9.*h-3.*age)+.006*cos(4.*angle)*waist)*jet;
      r+=jet*.009*exp(-sq((h-.908)/.072));
      r*=1.-smoothstep(.926,1.,h);
      y=h*(.087+.078*royal)*jet;
      shear=(.033*h+(.038+.051*royal)*sq(h))*jet;
    }
    return vec3(radial.x*r+shear,y,radial.y*r);
  }
  vec2 projectPoint(vec3 v){return contact()+vec2(v.x/asp,v.y-v.z*.264);}
`,co=`
 precision highp float;
 uniform float t,full,royal,asp,uOpen,uStrength;
 varying vec3 norm;
 varying vec3 world;
 varying vec3 film;
 float sq(float x){return x*x;}
`,al=io+`
 void main(){
   float a=position.x,h=position.y,jet=position.z,age=t-hit;
   vec3 pt=waterPoint(a,h,age,jet);
   vec3 along=waterPoint(a+.008,h,age,jet)-waterPoint(a-.008,h,age,jet);
   vec3 up=waterPoint(a,h+.014,age,jet)-waterPoint(a,h-.014,age,jet);
   vec3 n=cross(up,along);
   norm=n*inversesqrt(max(dot(n,n),1.e-17));
   world=pt;
   film=vec3(h,jet,mix(swellAt(age),returnAt(age),jet));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(projectPoint(pt)/2.16,0.,1.);
 }
`,ll=co+`
 void main(){
   if(film.z<.012)discard;
   float h=film.x;
   vec3 n=normalize(norm+vec3(1.e-5));
   vec3 eye=vec3(.0,.254,.967);
   vec3 ray=reflect(-eye,n);
   float fresnel=1.-abs(dot(n,eye));
   float surface=smoothstep(-.27,.43,ray.y+.19*sin(49.*world.x+9.*world.y));
   float focus=max(.001,dot(ray,vec3(-.61,.604,-.512)));
   float crest=smoothstep(.794,.98,h);
   float striae=sin(108.*world.x+87.*world.z+43.*world.y+2.61*ray.y);
   float lip=.5+.5*sin(68.*world.z-81.*world.x+3.2*ray.x);
   float glint=sq(sq(fresnel))+.76*pow(focus,13.)+1.7*pow(focus,69.);
   float fold=sin(39.*world.x+6.*ray.x-17.*world.z+5.*world.y);
   float rim=crest*(.324+.63*lip)+.17*sq(sq(fold))+.19*sq(sq(striae));
   vec3 water=mix(vec3(.013,.187,.266),vec3(.154,.596,.724),surface);
   water+=vec3(.724,.958,1.)*(rim+.54*glint)+vec3(1.,.816,.446)*pow(focus,24.);
   float alpha=smoothstep(-.055,.259,h)*smoothstep(.01,.32,film.z)*(.35+.26*surface+.42*rim+.44*glint);
   water/=1.+.34*max(.0,max(water.r,max(water.g,water.b))-.67);
   alpha*=.77+.21*crest+.14*striae;
   gl_FragColor=vec4(min(water,vec3(1.)),min(.938,alpha)*uOpen);
 }
`;function sl(t){return no(t,al,[[-1,1,84,0],[-1,2,40,1],[0,1,84,0]])}function no(t,e,o,a=10){const l=co+e,s=[],i=[];for(const[y,f,n,p]of o){const u=s.length/3;for(let v=0;v<=n;v++)for(let d=0;d<=a;d++){if(s.push((y+f*v/n)*Math.PI,d/a,p),v===n||d===a)continue;const m=u+v*(a+1)+d,k=m+a+1;i.push(m,m+1,k,m+1,k+1,k)}}const r=new Q;r.setAttribute("position",new Z(new Float32Array(s),3)),r.setIndex(i),r.boundingSphere=new tt(new M,1);const c=new V({uniforms:t,vertexShader:l,fragmentShader:ll,side:re,transparent:!0,depthWrite:!1});c.forceSinglePass=!0;const h=new Y(r,c);return h.frustumCulled=!1,h}const rl=io+`
 void main(){
   float a=scatter.x,b=scatter.y,h=scatter.z;
   float rank=scatter.w,group=step(.56,rank);
   float launch=hit+(rank>.733?.277+.122*h:.153+.123*b);
   float angle=6.283185*a;
   vec3 start=waterPoint(angle,1.,launch-hit,0.);
   float duration=lands(group)+.18*(h-.5)-launch;
   float age=clamp((t-launch)/duration,0.,1.);
   float bow=age*(1.-age);
   vec2 target=landAt(group)+vec2(.36,.074)*(vec2(cos(angle),-sin(angle))*.5)*(.44+.56*b);
   vec2 p=mix(projectPoint(start),target,age);
   p.y+=bow*sq(duration)*(.84+.52*b);
   float fade=smoothstep(.0,.052,age)*(1.-smoothstep(.94,1.,age));
   float size=.0028+.007*sq(h);
   if(rank>.733){
     // The largest beads cling to the crest until the membrane thins.
     float base=launch;
     vec2 anchor=projectPoint(waterPoint(angle,1.,t-hit,0.));
     float cut=smoothstep(base,base+.052,t);
     p=mix(anchor,p,cut);
     size+=.00092*(1.-cut);
     fade=smoothstep(.08,.192,t-hit)*(1.-smoothstep(.94,1.,age));
   }
   float spec=.5+.5*sin(10.*age+6.28*h);
   float stretch=.19+.77*abs(2.*age-1.);
   if(rank<.014){
     // One falling glint at the entry point.
     float u=clamp((t-hit+.256)/.256,0.,1.);
     p=contact()+vec2(.799*(1.-u),.53*(1.-sq(u)));
     fade=smoothstep(.04,.46,u)*(1.-smoothstep(.998,1.,u));
     size=.012;stretch=1.46;
   }
   place(p,size*vec2(1.,1.+stretch),-.23+.59*cos(angle),vec4(.49+.32*spec,.91,1.,fade));
 }
`,fo=`
 void main(){
   float d=length(corner);
   float rim=exp(-sq((d-.658)*7.1));
   float glint=exp(-13.*dot(corner-vec2(-.26,.38),corner-vec2(-.26,.38)));
   float reflection=exp(-sq((corner.y+.452)*4.6));
   vec3 c=tint.rgb*(.17+.56*rim+.64*reflection)+vec3(1.,.98,.87)*glint;
   gl_FragColor=vec4(c,tint.a*(.65+.35*rim)*(1.-smoothstep(.73,.98,d)));
 }
`;function il(t){return C(58,t,rl,fo)}const cl=`
  vec2 touchWater(vec2 p,vec2 origin,float age,float strength){
    if(age<=0.||age>=2.13)return vec2(0.);
    vec2 delta=(p-origin)*vec2(asp,3.788);
    float r=length(delta)*(1.+.035*sin(11.37*delta.y+3.*delta.x)+.016*sin(37.4*delta.x+age*1.16));
    float x=r-.584*age;
    float width=.042+.032*age;
    float group=pool(x+.019,width*1.64);
    float phase=(x-.014)*4.62/width;
    float envelope=smoothstep(0.,.071,age)*(1.-smoothstep(.17,2.13,age))/(1.+.62*age);
    float slope=group*(.63*cos(phase)+.67*sin(phase*.61));
    return strength*envelope*delta/max(.025,r)*slope;
  }
`,po=`  // Oblique capillary waves on a stable plane. Shorter wavelengths
  // taper away into the distance before their reflections alias.
  vec2 lake(vec2 p,float depth){
    float scale=1./(.39+depth);
    vec2 x=vec2(asp*p.x,depth*3.35)*scale;
    float gust=noise(x*2.73+vec2(.184*t,-.093*t));
    x.y*=1.68;
    vec2 a=mat2(.986,.165,-.165,.986)*x;
    float f=sin(19.4*a.y+3.7*gust-1.67*t);
    float b=sin(31.6*x.y-7.75*x.x+2.28*t+2.31*gust);
    vec2 q=x+vec2(gust*.087,.054*f+.022*b);
    float mid=noise(q*vec2(8.47,10.43)+vec2(.14*t,.25*t));
    float fine=noise(mat2(.86,.51,-.51,.86)*(q*vec2(21.1,19.4))+vec2(-.34*t,.43*t));
    float calm=smoothstep(.02,.249,depth);
    float cap=noise(x*vec2(28.3,41.1)+vec2(.58*t+1.14*mid,-.65*t+.35*f));
    float chops=(mid-.5)*.317+((fine-.5)*.196+(cap-.5)*.138)*calm;
    return vec2(.044*f-.028*b+.17*(gust-.5)+.51*chops,.084*f+.049*b+chops);
  }
`,nl=`
  // Perspective compresses the far side. The gravity crest travels
  // ahead of the shorter trailing ripples. Add slopes before reflection.
  vec2 wetPlane(vec2 p){
    float z=p.y+.617;
    return vec2(p.x*asp,z*3.34)/(1.-min(.78,z*1.68));
  }
  vec2 swellSlope(vec2 v,float age,float power,float shear){
    if(age<=0.||age>=4.49)return vec2(0.);
    float r=length(v);
    vec2 dir=v/max(.0001,r);
    float skew=dot(dir,vec2(.053*shear,.034));
    float x=r*(1.+skew)+.009*sin(16.4*v.y+3.9*v.x+.42*age);
    float w=.053+.021*age;
    float d=x-.419*age;
    float c=(d+.013)/w;
    float front=c*pool(c,1.07);
    float tail=(x-.323*age+.064)/w;
    float train=sin(2.97*tail)*pool(tail+.26,1.53);
    float push=smoothstep(.0,.178,age)*(1.-smoothstep(1.11,4.49,age));
    float strength=power*push*(1.+.22*shear*dir.x)/(1.+1.28*age);
    return dir*strength*(.705*front+.168*train);
  }
`,ke=.13,qe=.84,Qe=64,ho=7,Ze=18;function fl(t,e,o,a){const l=t>=ke&&t<ke+1.32,s=e===4&&t>=qe&&t<qe+1.53,i=Qe*ho*6;o.visible=l||s,o.geometry.setDrawRange(l?0:i,(Number(l)+Number(s))*i);const r=t>=ke+.27&&t<ke+1.44,c=e===4&&t>=qe+.27&&t<qe+1.57;a.visible=r||c,a.geometry.setDrawRange(r?0:Ze*6,e===2?r?8*6:0:(Number(r)+Number(c))*Ze*6)}const uo=`
  float wetAge(float s){return t-(s<0.?${ke}:${qe});}
  vec2 foot(float s){return s<0.?vec2(-.384,-.636):vec2(.331,-.594);}
  float powerAt(float s){return s<0.?.52+.294*full:1.;}
`,vo=uo+`
  // A low horseshoe of liquid on a foreshortened plane, open on the
  // trailing edge. The curling lip lags the root along the arc.
  vec3 bank(float v,float h,float s,float age){
    float handed=s*.5+.5;
    float q=v-.5;
    float u=clamp((age-.097*v)/(1.203+.181*handed),0.,1.);
    float rise=smoothstep(.0,.389,u)*(1.-smoothstep(.32,.992,u));
    float tilt=smoothstep(.28,.87,u);
    float sweep=4.45*q+.58-.37*u+.08*s;
    float fan=smoothstep(0.,.34,v)*(1.-smoothstep(.686,1.,v));
    float drift=14.19*v+2.837*s-1.917*u;
    float fold=sin(drift+.669*sin(2.97*drift)+1.96*h);
    float hem=.683+.185*fold+.109*sin(2.57*drift+1.92*h)+.083*sin(4.23*drift+2.3*h);
    float lip=fan*rise*powerAt(s);
    float spread=.026+.174*u+.053*rise+.014*lip*h;
    float radius=spread+lip*(.012*fold+.024*sin(drift*1.266+4.6*h)+.019*sq(h));
    float curl=lip*h*(.062+.023*handed)*(.69-.88*tilt+.69*h-.974*sq(h));
    float x=foot(s).x*asp+s*(radius*cos(sweep)+curl);
    float z=radius*sin(sweep)+.073*h*lip;
    float y=foot(s).y+lip*hem*h*(.159+.051*handed)-.041*lip*tilt*sq(h);
    return vec3(x,y,z);
  }
  vec2 projectWake(vec3 p){return vec2(p.x/asp,p.y-.289*p.z);}
`,pl=vo+`
  void main(){
    float h=position.y,v=position.x*.318309886,s=position.z;
    float age=wetAge(s);
    vec3 p=bank(v,h,s,age);
    vec3 a=bank(v+.004,h,s,age)-bank(v-.004,h,s,age);
    vec3 b=bank(v,h+.01,s,age)-bank(v,h-.01,s,age);
    vec3 n=cross(a,b);
    norm=n*inversesqrt(max(1.e-16,dot(n,n)));
    world=p;
    float edge=smoothstep(.0,.29,v)*(1.-smoothstep(.72,1.,v));
    film=vec3(h,0.,edge*smoothstep(.0,.327,age)*(1.-smoothstep(.62,s<0.?1.26:1.43,age)));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(projectWake(p)/2.16,0.,1.);
  }
`,hl=vo+`
  void main(){
    float a=scatter.x,b=scatter.y,c=scatter.z;
    float s=scatter.w<.5?-1.:1.;
    float launch=.302+.197*a;
    float h=clamp((wetAge(s)-launch)/(.641+.278*c+.072*s),0.,1.);
    vec3 edge=bank(.203+.576*b,1.,s,launch);
    vec3 land=vec3(edge.x+s*.191*(.29-a),foot(s).y,edge.z+.156*(b-.2));
    vec2 p=projectWake(mix(edge,land,h));
    p.y+=4.*h*(1.-h)*(.029+.096*sq(c))*powerAt(s);
    float fade=smoothstep(.0,.09,h)*(1.-smoothstep(.862,1.,h));
    float size=.0032+.0056*sq(b);
    place(p,size*vec2(1.,1.+.54*abs(h-.3)),.44*(a-.5),vec4(.688+.21*c,.93,1.,fade*.89));
  }
`;function ul(t){return[no(t,pl,[[0,1,Qe,-1],[0,1,Qe,1]],ho),C(2*Ze,t,hl,fo)]}const vl=uo+po+nl+`
  vec3 shallows(vec2 p){
    vec2 q=wetPlane(p);
    vec2 L=q-wetPlane(foot(-1.));
    vec2 R=q-wetPlane(foot(1.));
    float d=-.424-p.y;
    vec2 ripple=swellSlope(L,wetAge(-1.),powerAt(-1.),-1.);
    if(royal>.5)ripple+=swellSlope(R,wetAge(1.),1.,1.);
    if(full>.5){
      // Only soft returning waves after the opening. Their sources sit
      // just outside the frame. Each one dies before its clock wraps.
      float a=mod(max(.0,t-2.47),6.93);
      float b=mod(max(.0,t-4.78),8.37);
      ripple+=swellSlope(q-vec2(-asp*1.112,.049),a,.374,.67);
      if(royal>.5)ripple+=swellSlope(q-vec2(asp*1.172,-.106),b,.468,-.89);
    }
    vec2 detail=lake(p,max(.0,d))*.139;
    vec2 chop=vec2(.016*sin(13.3*q.y-1.26*t+3.26*q.x),.011*sin(27.19*q.y+1.174*t));
    vec2 slope=ripple+detail+chop;
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 ray=reflect(normalize(vec3(.641*q.x,-.238-.473*d,-1.)),n);
    float streak=pool(ray.y-.332,.043);
    float foam=pool(ray.y-.426,.051);
    float silver=pool(ray.x+.063,.124)*pool(ray.y-.361,.069);
    vec3 dye=mix(vec3(.978,.357,.412),vec3(.039,.728,1.),smoothstep(-.93,.864,p.x+.68*ray.x));
    vec3 water=vec3(.004,.027,.069)+vec3(.006,.068,.118)*pool(ray.y-.328,.133);
    float slopeLight=smoothstep(.016,.142,length(ripple));
    water+=dye*(.28*streak+.127*foam+(.26+.72*foam)*slopeLight);
    water+=vec3(.697,.959,1.)*slopeLight*(.849*streak+.866*foam);
    water+=vec3(1.,.842,.569)*silver*(.224+.85*slopeLight);
    return water*pool(d-.194,.237)*(1.-.967*smoothstep(.694,.948,-p.y));
  }
  // A broad reflected caustic curls out from either side. It takes
  // longer to cross the high part of the frame than the water below.
  vec3 spill(vec2 p){
    float x=p.x*asp;
    float height=p.y+.567;
    float side=smoothstep(-.83,.826,p.x);
    float rise=wetAge(-1.)-.83*height;
    float second=wetAge(1.)-.704*height;
    float pull=pool(rise-.617,.626)*smoothstep(.0,.533,rise);
    float after=pool(second-.774,.716)*smoothstep(.0,.56,second);
    float energy=mix(pull,after*royal,side);
    float swell=.122*sin(.546*t+.763*p.y)+.068*sin(.78*t+2.626*x);
    float warp=sin(4.58*x-.746*t+.89*sin(3.17*p.y+.28*t));
    vec2 uv=vec2(1.96*x,.974*p.y)+vec2(.14*warp,.19*swell);
    float broad=fbm3(uv+vec2(.146*t,-.049*t));
    float glass=fbm3(uv*1.734+vec2(.739*broad,.072*t));
    float roll=.083*sin(6.38*x+.63*t+.41*warp)+.046*sin(9.65*x-.489*t+.407*glass);
    float fold=p.y-.713+.218*sq(p.x)+swell*.36+.357*(glass-.5)+.219*(broad-.5)-.073*energy+roll;
    float shoulder=pool(fold,.28+.112*broad);
    float halo=fold+.085*warp+.16*(broad-.54);
    float reflected=pool(halo,.028+.036*glass)*(.065+.86*sq(broad));
    float arc=pool(fold+.136-.229*glass-.05*warp,.011+.012*broad)*sq(glass)*.679;
    float fleck=pool(halo+.215*(glass-.46),.062)*pool(glass-.5,.093);
    float flank=pool(abs(p.x)-.94,.183)*pool(p.y+.17,.85);
    float volume=(.23+.41*broad)*shoulder+.32*flank;
    float caustic=pool(glass-.478,.055)*(.31+sq(broad));
    float scales=pool(glass-.45+.13*(broad-.5),.026)*pool(fold+.037,.21);
    vec3 dye=mix(vec3(.655,.238,.369),vec3(.051,.661,.942),side);
    float intensity=.131+.208*full+.142*royal+energy*1.473;
    vec3 air=dye*(volume*(.314+.56*glass+caustic)+reflected+.225*fleck+.161*scales)*intensity;
    air+=vec3(.65,.89,1.)*(arc+.301*reflected+.081*caustic*flank+.048*scales)*intensity;
    return air*(1.-smoothstep(.79,1.067,p.y));
  }
  vec3 eventAt(vec2 p){
    vec3 c=vec3(.005,.019,.051);
    if(p.y>-.562)c+=spill(p);
    if(p.y<-.422)c=mix(c,shallows(p),smoothstep(.422,.562,-p.y));
    return c;
  }
`,it=`
 vec2 sink(){return vec2(-.589*asp,.544);}
 mat2 turnBy(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 float advance(){
   float lead=smoothstep(.06,.438,t);
   float intake=smoothstep(.311,1.19,t);
   float drag=max(0.,t-1.56);
   return .078*lead+.715*intake+.097*drag+.056*(1.-cos(1.496*drag));
 }
 float swallow(){
   return smoothstep(.11,.617,t)*(1.-smoothstep(.944,1.198,t));
 }
 float hush(){
   return royal*smoothstep(.966,1.209,t)*(1.-smoothstep(1.44,2.71,t));
 }
 float twist(float r){return 1.149*log(.094+r);}
`,mo=it+`
 vec3 vapourAt(vec2 p){
   vec2 d=p*vec2(asp,1.)-sink();
   float r=length(d);
   float travel=advance();
   float drag=swallow();
   float quiet=hush();
   float next=smoothstep(1.42,2.883,t);
   float fill=1.-.922*quiet;
   vec3 base=mix(vec3(.007,.009,.033),vec3(.048,.009,.109),smoothstep(-.71,.813,p.y));
   // A travelling ridge of compressed vapour. At cutoff the last
   // colour drains inwards instead of fading all radii at once.
   float lead=r+min(.793,travel);
   float squeeze=pool(lead-.963,.168)*drag;
   float trailing=pool(lead-1.438,.198)*drag;
   float collapse=pool(lead-.914,.046)*drag;
   float fan=1.-royal*smoothstep(1.257,1.519,lead)*(1.-next);
   float spark=royal*pulse(1.055,.104)*pool(r-.236,.203);
   float drift=.063*t+.216*travel;
   float reentry=.5+.5*sin(1.496*t+4.59*r);
   float edge=full*(.16+.29*reentry)+.38*drag;
   vec2 dir=turnBy(-twist(r))*d/max(.035,r);
   // The offset stays bounded at long inspection times.
   vec2 uv=dir*(.49+lead+.22*sin(3.475*(r+travel)));
   uv+=.152*vec2(sin(.514*t),cos(.311*t));
   float haze=fbm3(uv*1.87+vec2(.023*t,-.039*t));
   float curl=fbm3(uv*vec2(4.7,4.1)+haze*.98);
   float phase=.169*sin(drift+.95*r)+.365*(haze-.45)+.13*(curl-.5);
   vec2 tangent=turnBy(phase)*dir;
   float strand=tangent.x+.14+.114*sin((r+travel)*8.34+dir.y*1.85);
   float softness=.066+.073*curl+.023*(1.-drag);
   float north=smoothstep(-.18,.87,tangent.y);
   float bright=pool(strand,softness);
   float veil=pool(strand+.294,.487)*sq(.291+haze);
   float cloud=pool(strand-.54,.43)*sq(curl+.171);
   float edgeFlow=pool(strand-.019,.048+.026*curl)*sq(.25+curl);
   float light=(.107+edge+1.258*squeeze+.534*trailing)*(.2+1.643*sq(haze+.087));
   float swallowEdge=smoothstep(.036,.161,r)*exp(-.878*r);
   vec3 blue=vec3(.05,.621,1.);
   vec3 violet=vec3(.424,.149,.92);
   vec3 rose=vec3(1.,.086,.449);
   vec3 ice=vec3(.553,.94,1.);
   vec3 colour=mix(blue,rose,north);
   vec3 body=mix(violet,colour,.52)*(.603*veil+.996*cloud*full);
   body+=colour*(bright*(.41+1.34*curl)+edgeFlow*.53);
   body+=mix(ice,vec3(1.,.654,.973),north)*edgeFlow*(squeeze+.347*royal*reentry);
   // A few wisps bend into the nozzle. Their sharp rim disappears first.
   float crush=pool(strand-.106*curl,.029)*(.37+1.42*curl);
   body+=mix(ice,rose,north*.514)*crush*(.694*squeeze+1.956*collapse+.28*drag+.22*reentry);
   float iris=pool(r-.19,.087)*pool(strand+.054,.411)*(.247*reentry+2.149*squeeze+2.47*spark);
   vec3 c=base*(.51+.49*fill)+light*swallowEdge*body*fan*fill;
   c+=mix(ice,colour,.52)*iris*fill;
   c+=mix(violet,blue,.35)*(.11+.22*drag)*haze*pool(r,.78)*fill;
   // Secondary, counterlit folds on the returning side only.
   if(full>.5){
     float gather=pool(tangent.x+.756+.227*(curl-.5),.174);
     float threads=noise(vec2(32.7*tangent.x+3.1*haze,5.3*lead));
     float streak=pool(threads-.514,.159);
     c+=mix(rose,blue,north)*gather*(.143+.38*streak)*fan*fill*(.33+.8*squeeze+.32*reentry)*swallowEdge;
   }
   if(p.y<.15){
     // A second fold catches the bottom edge first, then contracts toward
     // the same tip. Its tail is drawn out of the frame well before cutoff.
     float recede=1.-royal*smoothstep(1.644,1.97,lead)*(1.-next);
     float flow=tangent.x+.043+.167*sin(4.67*(r+travel)+.71*haze)+.16*(curl-.5);
     float edgeV=pool(flow,.037)*sq(curl+.194);
     float plume=pool(flow,.174)*(.183+1.491*sq(haze))+edgeV;
     float under=pool(flow-.22,.34)*sq(curl+.21);
     vec3 arc=mix(violet,blue,smoothstep(-.46,.79,p.x))*plume+rose*under*.636;
     float absorb=(.316*drag+.614*trailing+.054+full*(.093+.196*reentry));
     c+=arc*recede*fill*absorb*smoothstep(-.15,.64,-p.y);
   }
   c+=ice*(.75*spark*(.43+.57*bright)+.037*royal*next*reentry)*pool(r,.431);
   c*=1.-.879*smoothstep(.713,1.,-p.y);
   return c;
 }
`,Er=mo+"vec3 eventAt(vec2 p){return vapourAt(p);}",dl=it+`
 vec2 pointOn(float r,float f){
   return sink()+turnBy(f+twist(r))*vec2(r,0.);
 }
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float awake=step(scatter.w,.41+.29*full+.3*royal);
   float start=.283+1.49*a;
   float travel=advance();
   float scale=.915+.332*c;
   float r=start-scale*travel;
   float phi=6.283*b;
   float speed=swallow();
   float fade=(1.-smoothstep(1.014,1.219,t))*smoothstep(.153,.357,r);
   if(t>1.335){
     float fill=smoothstep(1.466,2.825,t);
     float cycle=(t-1.335)*(.103+.099*c)+a;
     float u=fract(cycle);
     r=1.623-1.54*sq(u);
     phi+=.595*floor(cycle);
     fade=fill*smoothstep(.063,.28,u)*(1.-smoothstep(.868,1.,u))*full;
     speed=(.104+.18*sq(sin(t*.748)))*sq(u);
   }
   vec2 p=pointOn(max(.01,r),phi);
   vec2 next=pointOn(max(.009,r-.011),phi);
   vec2 along=normalize(next-p+vec2(.00001));
   float d=.0028+.0047*sq(c);
   float len=d*(1.38+speed*(3.9+6.1*b))*smoothstep(.0,.104,r);
   vec2 vertex=p+mat2(along,vec2(-along.y,along.x))*(position.xy*vec2(len,d));
   corner=position.xy;
   vec3 col=mix(vec3(.324,.835,1.),vec3(1.,.417,.909),smoothstep(.12,.65,b));
   tint=vec4(col,fade*awake*uOpen*(.54+.35*c));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(vertex/vec2(asp,1.)/2.16,0.,1.);
 }
`,ml=`
 void main(){
   float d=dot(corner,corner);
   float core=exp(-d*8.41);
   gl_FragColor=vec4(tint.rgb+core*.61,tint.a*(1.-smoothstep(.022,.94,d)));
 }
`;function gl(t){return[C(64,t,dl,ml)]}const xl=mo+`

 vec3 eventAt(vec2 p){
   vec2 d=p*vec2(asp,1.)-sink();
   float catchLight=pool(d.x+.68*d.y,.054)*pool(d.y-.069,.123);
   return vapourAt(p)+vec3(.235,.668,1.)*royal*catchLight*pulse(1.126,.093);
 }
`,go=`
 precision highp float;
 uniform float t,asp,full,royal,uOpen;
 varying vec2 uvSheet;
 varying vec3 wrinkled;
 varying vec4 pigment;
 float sq(float x){return x*x;}
`,yl=go+it+`
 attribute vec4 grain;
 // A sheet is pulled by the end closest to the vacuum. Its free corner
 // trails the leading edge, rolls, then folds shut as the flow tightens.
 vec3 crumple(vec2 uv,float spin,float draw,float w){
   float x=uv.x,y=uv.y;
   float rib=sin((1.73+3.14*fract(3.52*w))*x+w*6.28);
   float angle=spin+(.38+1.556*fract(4.82*w))*x+.413*y+.176*rib;
   float width=(.384+.416*fract(w*5.73))*(1.-.63*draw);
   float roll=(y+.25*rib+.23*x*y)*width;
   return vec3(x*(1.+.85*draw)+.171*y*w,roll*cos(angle)+.193*rib,
              roll*sin(angle)+.375*sq(x)+.168*rib*y);
 }
 vec2 glide(float s,float a,float b,float lane){
   vec2 entry=sink();
   // Air arriving from the lower lip bends around the card. Other
   // currents enter above the print or from the far side of the nozzle.
   if(lane<.28){
     float x=mix(.42+.618*a,-.897+.023*b,smoothstep(.0,.72,s));
     x=mix(x,-.589,smoothstep(.71,1.,s));
     float y=-.824+.18*b+1.368*s*s-.21*b*s;
     return vec2(x*asp,y);
   }
   float span=.373+.291*a;
   float phase=1.161+1.171*b;
   if(lane>.68){
     span=mix(.599,.898,a);
     phase=.084+.311*b;
   }
   float r=span*(1.-s);
   float angle=phase+.97*(twist(r)-twist(span));
   // On the right the flow first sweeps up and over the top edge.
   if(lane>.68)angle=phase+(.473+.297*fract(12.71*lane))*sin(s*3.38)-.237*sq(s);
   vec2 pos=entry+vec2(cos(angle),sin(angle))*r;
   if(lane<.68)pos.y-=.162*(1.-s);
   return pos;
 }
 void main(){
   float a=grain.x,b=grain.y,w=grain.z,lane=grain.w;
   float heavy=step(.632,w);
   float birth=.038+.297*b+.163*heavy;
   float finish=.703+.264*a+.22*heavy;
   float u=clamp((t-birth)/(finish-birth),0.,1.);
   float live=step(position.z,5.+6.*full+8.*royal);
   float cycle=0.;
   if(t>1.23){
     // Only one or two scraps pass during a quiet intake.
     float pass=(t-1.23)/5.792+position.z*.193;
     cycle=floor(pass);
     live=full*step(position.z,2.+royal*3.)*smoothstep(1.929,2.678,t);
     u=min(1.,fract(pass)*3.58);
     lane=fract(lane+.38197*cycle);
     a=fract(a+.629*cycle);
   }
   float fade=smoothstep(.0,.188,u)*(1.-smoothstep(.926,.999,u));
   float s=u*(.192+.808*u);
   vec2 centre=glide(s,a,b,lane);
   vec2 velocity=glide(s+.003,a,b,lane)-glide(s-.003,a,b,lane);
   float squeeze=smoothstep(.387,1.,s);
   float spin=6.28*b+4.672*lane+(1.42+2.37*a)*u+4.83*s;
   vec2 along=turnBy((.27+1.91*w)*(1.-s))*normalize(velocity+vec2(1.e-5));
   float size=(.014+.02*a+.009*heavy)*(.67+.628*fract(lane*4.83))*(1.-.74*squeeze);
   vec3 foil=crumple(position.xy,spin,squeeze,w);
   vec3 dx=crumple(position.xy+vec2(.015,.0),spin,squeeze,w)-foil;
   vec3 dy=crumple(position.xy+vec2(.0,.015),spin,squeeze,w)-foil;
   vec3 n=normalize(cross(dx,dy)+vec3(1.e-9));
   mat2 rot=mat2(along,vec2(-along.y,along.x));
   vec2 xy=centre+rot*foil.xy*size;
   wrinkled=vec3(rot*n.xy,n.z);
   uvSheet=position.xy;
   pigment=vec4(w,b,s,fade*live*uOpen);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(xy/vec2(asp,1.)/2.16,0.,1.);
 }
`,bl=go+`
 void main(){
   
   float w=pigment.x,b=pigment.y;
   vec3 n=normalize(wrinkled+vec3(.00001));
   if(n.z<0.)n=-n;
   vec2 uv=uvSheet;
   float torn=.726+.15*w+.086*sin(9.*uv.x+6.28*b)+.034*sin(25.*uv.x+w);
   float d=min(torn-abs(uv.y+.237*uv.x*b),.904-.246*uv.y*w-abs(uv.x));
   float cut=smoothstep(-.02,.092+min(.26,fwidth(d)),d);
   float light=.5+.5*dot(n,vec3(-.482,.735,.471));
   float rim=pow(max(.0001,1.-n.z),3.);
   float metal=step(.632,w);
   float spec=pow(max(.0001,dot(n,vec3(.16,.358,.919))),29.);
   vec3 paper=mix(vec3(.48,.822,.998),vec3(1.,.744,.846),b);
   vec3 alloy=mix(vec3(.89,.37,.114),vec3(.888,.786,.41),light);
   vec3 c=mix(paper,alloy,metal)*(.113+.888*light);
   c+=vec3(.893,.955,1.)*(spec*(.471+metal)+.285*rim);
   c+=vec3(.342,.491,.76)*(.226+.55*metal)*sq(1.-smoothstep(.04,.18,d));
   gl_FragColor=vec4(c,pigment.w*cut);
 }
`;function wl(t){const e=[],o=[],a=[];for(let c=0;c<18;c++){const h=e.length/3,y=Ae(c+87.1),f=Ae(6.2*c+17),n=Ae(14.73+c*1.861);for(let p=0;p<=8;p++)for(let u=0;u<=3;u++){if(e.push(2*p/8-1,2*u/3-1,c),o.push(y,f,n,(c*7%18+.5)/18),p===8||u===3)continue;const v=h+p*4+u,d=v+3+1;a.push(v,d,v+1,d,d+1,v+1)}}const i=new Q;i.setAttribute("position",new Z(new Float32Array(e),3)),i.setAttribute("grain",new Z(new Float32Array(o),4)),i.setIndex(a);const r=new Y(i,new V({uniforms:t,vertexShader:yl,fragmentShader:bl,transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0}));return r.frustumCulled=!1,[...gl(t),r]}const xo=`
 float readAt(float age){
   float run=smoothstep(.17,1.394,age);
   float hold=1.-smoothstep(1.63,2.594,age);
   float settle=max(0.,age-1.63);
   return mix(.566*cos(.936*settle)+.156*cos(1.873*settle),-1.32+2.014*run,hold);
 }
 float exposure(float age){
   return .29*full+.45*smoothstep(.116,.734,age)*(1.-smoothstep(1.341,1.994,age))+
      royal*.826*exp(-sq((age-1.247)/.192));
 }
 float axisAt(float x){
   return .748+.089*x-.073*sq(x)+.019*sin(3.7*x-.617*t);
 }
`,kl=xo+`
 vec3 sampleDye(float code){
   return mix(mix(vec3(.064,.55,1.),vec3(.035,1.,.776),smoothstep(.1,.264,code)),
     mix(vec3(1.,.319,.167),vec3(1.,.762,.25),smoothstep(.701,.915,code)),smoothstep(.42,.61,code));
 }
 // Two polished, semi-translucent molecular backbones. Project the
 // radius along the normal so the sloping parts keep their thickness.
 vec4 chain(float y,float dy,float z,float detail,float activeSite,float side){
   float radius=(.0081+.0042*detail+.0027*activeSite)*(.884+.146*z);
   float k=y*inversesqrt(1.+dy*dy)/radius;
   float across=clamp(k,-1.,1.);
   float n=sqrt(max(.00001,1.-across*across));
   float shade=.144+.812*max(0.,.628*n+.758*across);
   float see=.2+.8*smoothstep(-.953,1.,z);
   vec3 shell=mix(vec3(.035,.41,.745),vec3(.176,.819,.815),side);
   vec3 metal=mix(shell,vec3(.666,.887,.97),.31*detail);
   float spark=pool(across-.396,.197)+.62*pool(across+.826,.119);
   vec3 c=metal*(shade+.228*detail+.425*activeSite);
   c+=vec3(.812,.946,1.)*spark*(.683+.415*detail+.436*activeSite);
   c+=vec3(.19,.668,1.)*(1.-n)*.487;
   float fade=smoothstep(.0,.282,1.-abs(k)+.167);
   return vec4(c*see,fade*(.744+.249*see));
 }
 vec3 duplex(vec2 p,float head,float press){
   float x=p.x;
   float y=p.y-axisAt(x);
   float phase=.791*t+2.397*smoothstep(.218,1.693,t)+.237*sin(.912*t);
   float sweep=pool(x-head,.236);
   float probing=press*sweep;
   float engage=smoothstep(.091,.693,t);
   float span=.048+.026*full+.019*royal;
   float opening=.842*royal*pool(x-head-.032,.286)*(.14+1.07*pulse(.837,.483));
   float amplitude=span*(.533+.467*engage+.183*probing);
   float phi=5.816*x+phase;
   float s=sin(phi),z=cos(phi);
   float offset=amplitude*(s+opening);
   float slope=(5.816*amplitude*z+.089-.146*x-2.*opening*(x-head-.032)*amplitude/.0818)/asp;
   float spacing=.118;
   float scrolling=.148*sin(.827*t)+.211*smoothstep(.13,1.642,t);
   float label=floor((x+scrolling)/spacing+.5);
   float centre=label*spacing-scrolling;
   float dx=(x-centre)*asp-.079*(p.y-axisAt(centre));
   float rr=sin(centre*5.816+phase);
   float node=pool(dx,.012);
   float id=hash21(vec2(label,3.75));
   vec3 dye=sampleDye(id);
   vec3 c=vec3(.004,.011,.032);
   c+=vec3(.028,.137,.261)*pool(y,.188)*(.25+.71*press);
   c+=vec3(.082,.449,.596)*pool(abs(y)-abs(offset),.039)*(.188+.647*probing);
   float meet=pool(centre-head,.133)*press;
   float gap=.842*royal*pool(centre-head-.032,.286)*(.14+1.07*pulse(.837,.483))*amplitude;
   float arm=abs(amplitude*rr+gap);
   float lineY=p.y-axisAt(centre);
   float top=arm-abs(lineY);
   float contact=1.-smoothstep(.0044,.0093,abs(dx));
   float breakAt=.001+.51*gap;
   float ends=smoothstep(-.008,.004,top)*smoothstep(-.002,.005,abs(lineY)-breakAt);
   float glint=pool(dx+.002,.00196);
   float face=.496+.369*cos(centre*5.816+phase)*sign(lineY*rr);
   vec3 partner=mix(dye,vec3(.204,.813,.958),step(.0,lineY)*.716);
   float roundness=sqrt(max(.0,1.-sq(dx/.0087)));
   float molecule=pool(length(vec2(dx,(abs(lineY)-breakAt-.008)*.86)),.0097)*smoothstep(.014,.035,arm);
   c+=ends*partner*contact*(.113+.714*face+.78*glint+1.36*meet)*(.43+.63*roundness);
   c+=mix(partner,vec3(1.),.48)*molecule*(.226+.61*face+.737*meet);
   c+=dye*pool(dx,.014)*pool(lineY,.068)*meet*.918;
   float nearSide=step(.0,z);
   vec4 a=chain(y-offset,slope,z,node,probing,1.);
   vec4 b=chain(y+offset,.236-slope,-z,node,probing,0.);
   vec4 farBand=mix(a,b,nearSide);
   vec4 nearBand=mix(b,a,nearSide);
   c=mix(c,farBand.rgb,farBand.a);
   c=mix(c,nearBand.rgb,nearBand.a);
   float confirmed=royal*pool(x-.583,.193)*pulse(1.363,.192);
   c+=vec3(.414,.861,.998)*confirmed*(pool(y,.084)+1.64*pool(y,.014)*pool(x-.583,.055));
   c+=vec3(.42,.753,.997)*pool(y,.057)*sq(sweep)*press*.27;
   float focus=1.-smoothstep(.666,1.294,abs(x-.118*head));
   return c*focus*(1.-smoothstep(.926,1.,p.y));
 }
 // Fluorescent peaks appear only in the wake of the matching sample.
 vec3 signal(vec2 p){
   float x=p.x;
   float head=readAt(t-.157);
   float press=exposure(t-.157);
   float ground=-.728+.058*x+.047*sq(x)+.014*sin(2.94*x-.81*t);
   float y=p.y-ground;
   float slide=.148*sin(.827*(t-.157))+.211*smoothstep(.13,1.642,t-.157);
   float k=floor((x+slide)/.236+.5);
   vec3 c=vec3(.0);
   for(int i=-1;i<=1;i++){
     float base=k+float(i);
     float site=base*.236-slide;
     float code=hash21(vec2(base*2.,3.75));
     float activeBase=pool(site-head,.336)*press;
     float local=pool(site-head,.597);
     float height=(.026+.087*code+.031*sin(t*1.971+base*4.462))
          *(.41+.733*local)+.047*activeBase;
     float skew=x-site+.336*y;
     float tail=pool(skew,.034+.054*code);
     float rise=height*tail;
     float d=y-rise;
     float entry=smoothstep(.173+.177*site,.697+.526*site,t);
     float crown=pool(d,.006+.01*tail)*(.211+.639*tail);
     float glow=pool(d,.036)*(.133+.198*tail);
     float body=pool(d,.098)*tail*.67*smoothstep(.0,.047,-d);
     float weight=(.087+.173*full+.263*local+1.056*activeBase)*pool(x-site,.148);
     c+=sampleDye(code)*(body+crown+glow)*entry*weight;
   }
   return c*smoothstep(-.051,.032,y)*pool(x,.911);
 }
 vec3 eventAt(vec2 p){
   float head=readAt(t);
   float press=exposure(t);
   float flare=pool(p.x-head,.423);
   vec3 base=vec3(.004,.012,.033);
   base+=vec3(.016,.154,.223)*pool(p.y-.39,.553)*(.16+.445*flare*press);
   if(p.y>.274)base+=duplex(p,head,press)*smoothstep(.274,.531,p.y);
   if(p.y<-.267)base+=signal(p);
   return base*(1.-smoothstep(.747,1.,-p.y));
 }
`,ql=xo+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float s=scatter.w<.5?-1.:1.;
   float x=(a-.5)*1.978;
   float cycle=fract(t*(.136+.05*c)+b);
   float closeUp=exposure(t)*exp(-sq((x-readAt(t))/.354));
   float fade=smoothstep(.05,.278,cycle)*(1.-smoothstep(.71,.987,cycle));
   float d=.0028+.009*sq(b);
   float align=smoothstep(.0,.774,cycle);
   float y=axisAt(x)+s*(.225-.14*align+.063*sin(4.17*a+2.98*cycle));
   vec2 p=vec2(x-.214*(1.-align),y);
   float life=fade*(.236+.486*closeUp)*step(scatter.w,.167+full*.438+royal*.395);
   place(p,vec2(d),.0,vec4(.38+.46*a,.754+.221*c,1.,life));
 }
`,Al=`
 void main(){
   float d=dot(corner,corner);
   gl_FragColor=vec4(tint.rgb,tint.a*exp(-3.82*d));
 }
`;function zl(t){return[C(34,t,ql,Al)]}const yo=`  // Light through a moving break in high clouds. The sun stays just
  // above the hand on the viewer's right, including on shorter phones.
  vec3 breakInCloud(vec2 p) {
    vec2 sky=vec2(p.x*asp,p.y);
    vec2 src=vec2(.52*asp,.79);
    vec2 v=src-sky;
    float wind=.105*t+.43*(1.-exp(-2.6*t));
    float opened=smoothstep(.12,.76,t);
    float flash=exp(-sq((t-.74)*3.4));
    float glimpse=.55+.45*sin(.98*t+.52*sin(.78*t));
    float gap=opened*(.30+.35*glimpse+.41*flash);
    float roll=fbm3(sky*vec2(3.3,6.)+vec2(wind,.21*t));
    float cloud=fbm3(sky*vec2(6.3,12.)+vec2(wind,roll*2.3));
    float bank=smoothstep(2.1,3.6,t)*(.092+.11*sin(t*.93+.44*p.x));
    float edge=p.y-.68-bank+.41*(cloud-.46)+.24*(roll-.46)+gap*.22-.12*p.x;
    float silver=exp(-abs(edge)*36.);
    float visible=smoothstep(-.09,.13,edge);
    float sunlight=opened*(.36+.64*glimpse+.72*flash)*(1.-.72*smoothstep(.04,.22,bank));
    vec3 air=mix(vec3(.018,.027,.088),vec3(.17,.42,.62),smoothstep(.12,.98,p.y));
    vec3 clouds=mix(vec3(.12,.105,.205),vec3(.98,.57,.47),roll*roll*1.4);
    vec3 col=mix(clouds,air,visible)*(.38+.5*opened)*smoothstep(-.36,.82,p.y);
    col+=vec3(.98,.76,.65)*silver*(.11+.63*sunlight);
    float dist=length(v);
    // Directions meet at the visible solar centre. Fade subpixel rays
    // inside the disk before the projection becomes ill-conditioned.
    float proj=v.x/max(.012,v.y);
    float aperture=smoothstep(.033,.11,dist)*smoothstep(.002,.075,v.y);
    float cloudGap=smoothstep(.14,.66,noise(vec2(3.7*proj-.58*wind,.16*t)));
    float pass=mix(.26,1.,cloudGap);
    float ripple=fbm3(vec2(proj*6.-wind*.45,1.4+.17*t));
    float shaft=aperture*pass*exp(-sq((proj-.52)*1.39));
    float comb=pow(max(.0001,noise(vec2(42.*proj-wind, .12*t))),3.);
    float bands=sq(.15+ripple)*(.8+.77*comb);
    float taper=exp(-1.22*dist);
    vec3 amber=vec3(1.,.71,.35);
    col+=amber*shaft*sunlight*(.39+1.77*bands)*taper;
    col+=vec3(1.,.90,.62)*sunlight*((1.64+.64*visible)*exp(-sq(dist*14.55))+.76*exp(-5.8*dist));
    col+=vec3(1.,.83,.63)*sunlight*exp(-abs(v.y)*149.)*exp(-sq(v.x*7.1))*royal*.47;
    // Light filtered through the opposite side of the card.
    col+=vec3(.32,.22,.43)*(.20+.31*roll)*smoothstep(.03,1.,-p.y);
    float carried=(proj-.37)*4.5+.12*sin(t*.89);
    float hem=smoothstep(.22,.76,-p.y);
    col+=vec3(.97,.56,.35)*hem*exp(-sq(carried*1.7))*(.14+.65*sq(roll))*(.66+sunlight);
    col+=vec3(.94,.48,.45)*hem*exp(-sq((carried-.43)*7.))*sunlight*.16*full;
    col+=vec3(.59,.46,.76)*royal*exp(-sq(((proj-.29)*4.5+.12*sin(t)) *3.3))
       *smoothstep(-.35,.92,-p.y)*sunlight*.21;
    return col;
  }

  // Office after dusk. A moving bank of shadows closes from the left,
  // leaving a low, red grazing light and a distant city out of focus.
`,bo=`  vec3 brooklet(vec2 p){
    float tide=smoothstep(.04,.84,t);
    float rush=exp(-sq((t-.86)*3.6));
    float impact=exp(-sq((t-1.17)*4.1));
    float flow=t*1.7+.87*tide;
    float depth=clamp(.91-p.y,0.,1.63);
    float incline=.09*depth+.18*depth*depth;
    float ridge=fbm3(vec2(11.*p.x,4.3*p.y+.031*t));
    float lip=.836-p.y+.043*sin(p.x*6.8)+.09*(ridge-.5)+.014*sin(19.*p.x+.7*t);
    float veil=smoothstep(-.015,.055,lip);
    float advance=smoothstep(-.24,.10,tide*2.1-depth);
    float a=p.x+.55+incline+.024*sin(t*2.+depth*5.);
    float b=p.x-.54-.34*depth;
    float sheet=exp(-sq(a/(.19+.037*depth)))+.45*full*exp(-sq(b*9.));
    float jet=exp(-sq((a+.22)*21.))+.39*exp(-sq((a-.26)*28.));
    float sx=p.x+mix(incline,-.34*depth,smoothstep(-.12,.36,p.x));
    float churn=noise(vec2(sx*16.,3.8*flow-7.4*sqrt(depth+.08)));
    sx+=.053*(churn-.5)+.029*(ridge-.5);
    float rain=noise(vec2(sx*33.,flow-1.8*sqrt(depth+.08)));
    float silk=noise(vec2(sx*83.+rain,flow*3.1-depth*4.));
    float wisp=.12+.9*rain*rain+.74*silk*silk+.31*churn;
    float bed=fbm3(vec2(5.*sx+rain*.38,2.6*p.y+.08*t));
    float haze=fbm3(vec2(3.4*p.x+.32*t,5.*p.y+.33*t));
    float spray=spindrift(p.y+.61,haze,impact)*full;
    float pool=smoothstep(.46,.71,-p.y+.03*haze);
    vec3 aqua=vec3(.23,.84,1.), foam=vec3(.78,1.,.94);
    vec3 col=vec3(.006,.027,.058)+vec3(.036,.27,.21)*bed*bed;
    col+=vec3(.24,.49,.36)*haze*exp(-sq((p.y-.87)*6.));
    col+=vec3(.29,.50,.29)*sq(ridge)*exp(-abs(lip)*6.);
    float crest=exp(-abs(lip)*43.);
    float sprayHead=exp(-sq((lip-.06+.15*(haze-.49))*9.));
    col+=foam*advance*sprayHead*(.34+.46*rush)*haze;
    col+=mix(aqua,foam,rain)*advance*(sheet+.35*jet)*
         (crest+(.13+.92*wisp)*veil)*(.41+.69*tide+rush*.67)*(1.-pool);
    col+=aqua*jet*rain*.47*advance*veil;
    col+=aqua*spray*(.4+haze*1.3);
    // Reflected sky is folded into short streaks. Perspective compresses
    // ripples towards the mist, where the falls meet the water.
    if(pool>.0){
      vec2 uv=p*vec2(3.4,17.);
      vec2 surface=glints(uv,flow);
      float wave=surface.x,gleam=surface.y;
      float bank=.18+.80*exp(-sq((p.x+.72+wave*.31)*3.9))+.50*exp(-sq((p.x-.45)*3.8));
      float drip=drop(p,vec2(-.42,-.77),t*.51+.49)+.67*drop(p,vec2(.70,-.69),t*.38+.09);
      vec3 water=vec3(.006,.088,.154)+aqua*wave*.23+
        mix(aqua,foam,wave)*bank*(wave*wave*.65+gleam*.47+.36*impact);
      water+=foam*drip*royal*(.32+wave*.55);
      col=mix(col,water+spray*aqua,pool);
    }
    return col;
  }

`,wo=`  vec3 combustion(vec2 v,float seed,float lift){
    float h=v.y;
    float turbulence=fbm3(vec2(3.4*v.x+seed,h*3.5-t*(2.4+seed*.09)));
    float width=max(.09,.77-.53*h);
    float fold=abs(v.x+.51*h*(turbulence-.45)+.13*sin(8.*h+seed+4.*t)*h);
    float fuel=1.-fold/width-.67*h+1.19*(turbulence-.35)+lift;
    float gate=smoothstep(-.16,.12,h)*(1.-smoothstep(.73,1.5,h));
    vec3 coal=vec3(.92,.08,.013)*exp(-sq(fold*1.87)-sq(h*.92))*.73;
    vec3 fire=vec3(1.,.23,.017)*smoothstep(.0,.47,fuel);
    fire+=vec3(1.,.77,.34)*smoothstep(.42,1.22,fuel)*1.92;
    return fire*gate+coal;
  }
`,ko=`  vec3 vigil(vec2 p){
    float side=step(0.,p.x);
    float x=abs(p.x);
    float veil=fbm3(vec2(3.*p.x,p.y*2.7-.32*t));
    vec3 c=vec3(.02,.005,.024)+vec3(.17,.013,.033)*sq(veil+.05);
    float wall=fbm3(vec2(19.*x,2.9*p.y+1.35*veil));
    c+=vec3(.24,.035,.021)*sq(wall)*smoothstep(.47,1.,x);
    for(int i=0;i<3;i++){
      float k=float(i);
      float u=k*.5;
      vec2 origin=vec2(.34+.99*u-.46*u*u,.694-.23*u-1.*u*u);
      vec2 d=(vec2(x,p.y)-origin)*vec2(asp,1.);
      float delay=.24+.305*k+.126*side;
      float open=smoothstep(delay-.12,delay+.09,t);
      float size=.14+.17*u;
      float seed=3.*k+1.6*side;
      float flare=pulse(delay+.16,.186)*(.57+.49*royal);
      float wick=.24+.12*sin(4.17*t+seed)+.093*sin(7.6*t+seed*3.);
      float power=open*(.79+flare+wick)*(i==0?1.:full);
      vec2 q=d/vec2(size*.346,size*(.83+.67*flare));
      q.x+=.22*q.y*sin(3.86*t+seed+2.7*q.y);
      c+=combustion(q,seed,wick*.7)*power;
      c+=vec3(1.,.72,.34)*exp(-sq(3.22*q.x)-sq(3.72*(q.y-.22)))*power;
      c+=vec3(1.,.32,.063)*exp(-length(d)*11.)*power*sq(.48+wall);
      c+=vec3(.95,.44,.17)*power*exp(-abs(d.y+.012)*182.-sq(d.x*24.));
    }
    float incense=p.x+.27*(veil-.47)+.06*sin(5.*p.y-t);
    c+=vec3(.75,.106,.043)*exp(-sq(incense*6.))*smoothstep(.48,.87,p.y)*sq(veil)*full;
    float stairs=sin(61.*p.y+1.4*wall);
    c+=vec3(.53,.16,.074)*sq(wall+.07)*smoothstep(.6,.99,stairs)*exp(-sq((p.y+.76)*6.));
    return c;
  }

`,Sl=lt+Pe+Ve+bo,Pl=wo+ko,Tl=`
${yo}  vec3 lastWindow(vec2 p) {
    float close=smoothstep(.27,.92,t);
    float cut=exp(-sq((t-.56)*5.));
    float trail=exp(-sq((t-1.09)*5.));
    float drift=.054*sin(.78*t)+.023*sin(1.24*t);
    float x=p.x-.48*p.y;
    float plane=x+.26+drift-1.56*close;
    float rim=exp(-abs(plane)*28.)+.44*exp(-abs(plane)*5.);
    float blinds=p.y-.135*p.x+.036*drift;
    float slits=smoothstep(.40,.97,sin(45.*blinds+.42*sin(.57*t)));
    float smoke=fbm3(vec2(x*1.8-.18*t,p.y*4.+t*.24));
    vec3 red=vec3(1.,.073,.043), gold=vec3(1.,.50,.20);
    vec3 col=vec3(.014,.005,.012)+vec3(.088,.008,.018)*smoke;
    float side=smoothstep(-.38,.32,plane+.54*close);
    col+=red*side*(.55+.47*cut)*(.35+.9*smoke)*(.36+.56*slits);
    col+=mix(red,gold,cut*.67)*rim*(.35+.97*cut+.2*smoke);
    float curtain=p.x+.39*p.y+.66+.14*drift+.56*(1.-close);
    float back=exp(-sq((curtain+.18)*3.8));
    col+=red*back*smoke*(.19+.45*trail);
    col+=gold*exp(-abs(curtain)*56.)*(.09+.76*trail)*full;
    // A band of warm, irregular reflections in smoked glass. A second
    // layer at a different distance glides past long after the cut.
    for(int i=0;i<2;i++){
      float k=float(i);
      vec2 q=vec2(p.x*asp,p.y-.13*p.x)*mix(9.,15.,k)+vec2(.10*t*(1.-k*1.7),k*7.);
      vec2 id=floor(q);
      float h=hash21(id);
      vec2 off=fract(q)-.5+.26*(vec2(h,hash21(id+8.))-.5);
      float focus=1.6+1.26*sin(.85*t+h*7.1);
      float d=length(off*vec2(1.,.96))*(6.4-.98*focus);
      float b=(exp(-sq(d))+.24*exp(-sq((d-.66)*6.)))*(1.-smoothstep(.25,.365,length(off)));
      float lit=smoothstep(.65,.94,h)*(.78+.39*sin(1.7*t+49.*h));
      col+=mix(red,gold,h)*b*lit*(1.-k*.53)*smoothstep(.35,.81,p.y)*full;
    }
    float sheen=p.y+.71-.21*p.x+.03*sin(.83*t);
    col+=red*royal*exp(-abs(sheen)*26.)*sq(smoke+.12)*(.25+trail)*smoothstep(-.5,.98,p.x);
    return col;
  }
`;function Fl(t="court"){return _t({profile:t})}const xe=`
  // A group of defocused apertures, in the gaps between the boughs.
  // Centres jitter within a cell. Every halo vanishes before its boundary.
  float apertures(vec2 p,float seed,float softness){
    vec2 cell=floor(p);
    float a=hash21(cell+seed),b=hash21(cell+seed+7.31);
    vec2 v=fract(p)-.5+.29*(vec2(a,b)-.5);
    float r=length(v);
    float radius=.083+.152*b;
    float disc=1.-smoothstep(radius*(1.-softness),radius+.12*softness,r);
    return smoothstep(.34,.93,a)*disc*(.68+.32*sin(t*(1.+b)+a*37.));
  }
`,Ll=Ce+xe+`
  float sunFlecks(vec2 p){
    vec2 tree=vec2(-p.x+.22,.81+1.36*(p.y+.71));
    float bend=canopyFlow(tree);
    vec2 glass=tree*vec2(4.16,11.73)+vec2(.29*bend,.17*bend);
    float spots=apertures(glass,14.7,.78)+.57*apertures(glass*.72+vec2(3.82,1.04),.89,.89);
    return .34*gapAt(tree)+spots*(.68+.68*gapAt(tree));
  }
`,Cl=`
  if(y>.08){
    float bend=canopyFlow(p);
    vec2 skyUV=vec2(asp*(x+.053*bend),y+.023*bend);
    vec2 ray=vec2(-.43*asp,.807)-vec2(x*asp,y);
    float r=length(ray);
    float back=apertures(skyUV*11.3+1.33,.17,.71);
    float nearBokeh=apertures(skyUV*6.91+vec2(3.62,.82),4.37,.58);
    float gap=gapAt(vec2(-x,.5*y));
    float opening=.23+leaf*.31+.24*gap+.37*pass+.33*turn+.18*roll;
    float cloud=pool(x+.47-.1*bend,.831)*pool(y-.738,.296);
    vec3 green=mix(vec3(.009,.089,.071),vec3(.386,.528,.069),.21+.52*gap);
    vec3 sunlight=vec3(1.,.698,.274);
    vec3 haze=green*(.39+.56*whorl)+vec3(.21,.452,.537)*cloud;
    haze+=cream*(.41*back+.42*nearBokeh)*(.47+gap);
    haze+=sunlight*(.41*cloud+opening*exp(-6.76*r)*2.29);
    haze+=vec3(1.,.93,.683)*opening*pool(r,.081)*2.24;
    float raySlope=ray.x/max(.085,ray.y);
    float teeth=noise(vec2(10.*raySlope+.62*bend,t*.23));
    float shafts=smoothstep(.032,.16,ray.y)*pool(raySlope+.63,.72);
    haze+=cream*sq(teeth+.22)*shafts*opening*(.62+.65*full);
    // The pressure wake passes behind the leaves.
    float filament=noise(vec2(2.6*x+drift,89.*(y-path+.042*whorl)));
    float line=pool(y-path+.03*whorl,.014+.055*whorl);
    float swept=(line+.41*pool(y-path-.077,.049)*filament)*sq(filament+.47);
    haze+=white*swept*(.88*turn+1.32*pass+.13*leaf*full+.21*roll);
    haze+=cream*pool(y-path-.022,.134)*sq(.18+whorl)*pass*1.07;
    col+=haze*smoothstep(.08,.65,y)*(.64+.39*full);
  }
`,Ml=xe+ie+me+jt+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float breeze=draft(p);
    float wake=scentWave(p,0.);
    float gust=gapAt(vec2(.84*x,.56*y+.093*breeze));
    float early=pulse(.46,.268);
    float rise=full*pulse(.82+.147*x,.32);
    float flood=royal*pulse(1.317+.21*x,.278);
    float noon=.29+.53*gust+early+.48*rise+.68*flood;
    vec2 ray=vec2(x+.584,.936-y);
    vec2 uv=vec2(asp*(x-.032*breeze),y+.012*breeze);
    float r=length(ray*vec2(asp,1.));
    float fan=daylightFan(ray);
    float mantle=windowLight(p);
    float high=smoothstep(-.71,.82,y);
    float ledge=pool(y+.67+.051*x,.229);
    float leaf=fbm3(uv*vec2(5.93,4.32)+.18*breeze);
    float vine=noise(uv*vec2(17.,12.)+2.37*leaf);
    float gauze=fbm3(uv*vec2(7.4,4.7)+vec2(.149*sin(1.6*t+2.8*y),-t*.12)-wake*vec2(.041,.117));
    vec3 gold=vec3(1.,.608,.218),cream=vec3(1.,.826,.56),pink=vec3(1.,.24,.32);
    vec3 jade=vec3(.035,.346,.271);
    vec3 c=mix(vec3(.051,.007,.022),vec3(.009,.061,.079),high);
    c+=jade*sq(leaf+.17)*(.33+.83*high)*(.62+.69*gust);
    c+=mix(pink,gold,vine)*ledge*sq(.123+leaf)*(.66+.76*wake);
    float haze=.42+.79*gauze;
    c+=gold*exp(-4.32*r)*(.52+1.71*noon);
    c+=cream*(pool(r,.081)*3.03+pool(r,.181)*.75)*(.47+noon);
    c+=mix(gold,cream,gauze)*noon*haze*(.41*mantle+1.59*fan);
    // Highlight the air just beyond the long edges of the card. No
    // rim curve or travelling texture. The cloud opens and dissipates.
    float flank=pool(abs(x)-.795,.241);
    float perfume=sq(gauze+.18)*(.08+.61*max(0.,wake)+.41*rise+.48*flood);
    c+=mix(pink,cream,leaf)*perfume*(.27+.58*flank+.33*ledge)*(.61+.54*mantle);
    vec2 glass=uv+vec2(.019*breeze,.01*sin(t+y));
    float near=apertures(glass*5.89+.37,3.72,.91);
    float far=apertures(glass*11.64+1.26,8.42,.62);
    float backlit=(.28+.47*gust+.32*noon+.54*wake);
    c+=mix(pink,cream,smoothstep(.04,.75,vine+high*.38))*(near+.53*far)*backlit*(.53+ledge+.45*high);
    return c*(1.-.886*smoothstep(.666,1.,-y));
  }
`,qo=`
  float sideWind(vec2 p){
    float r=t-.405+.32*p.x+.22*(p.y-.67);
    float billow=sin(1.51*t+3.55*p.x+.62*sin(2.83*p.y+1.17*t));
    return exp(-sq(r/.267))+.64*royal*exp(-sq((r-.81)/.38))+
      .47*smoothstep(1.68,2.48,t)*sq(.5+.5*billow);
  }
  float sunlit(vec2 p){
    vec2 v=vec2((.743-p.x)*asp,1.085-p.y);
    return exp(-sq((v.x-.57*v.y)/(.078+.23*max(0.,v.y))));
  }
`,Rl=xe+me+qo+`
  vec3 eventAt(vec2 p){
    float w=sideWind(p);
    vec2 uv=p*vec2(asp,1.);
    float offset=.048*t+.171*smoothstep(.1,1.12,t)+royal*.085*smoothstep(.7,1.85,t);
    float tilt=.058*sin(3.29*p.y+1.1*t)+.084*w;
    vec2 shade=uv+vec2(tilt,.028*sin(3.*p.x+1.615*t));
    float leaves=fbm3(5.413*shade+vec2(.38*offset,5.21));
    float high=smoothstep(.15,.978,p.y);
    float light=daylightFan(vec2(.743-p.x,1.085-p.y));
    float bank=.67*leaves+.28*noise(9.33*shade+3.5);
    float wash=royal*pulse(1.213+.255*(1.-p.x),.411);
    float sun=sunlit(p)*(.52+.75*bank+.83*w);
    float dist=length(uv-vec2(.743*asp,1.085));
    vec3 ivory=vec3(1.,.968,.657), lime=vec3(.612,.93,.19);
    vec3 bed=mix(vec3(.012,.064,.086),vec3(.041,.263,.174),high);
    vec3 c=bed+mix(vec3(.047,.225,.14),lime,high)*sq(bank+.119)*(.71+.54*w);
    c+=mix(lime,ivory,bank)*(.94*light+.39*sun+exp(-4.36*dist)*1.32);
    // Defocused foreground flowers lie much nearer the lens, so their
    // highlights slip past the lower edge after the high branches move.
    float close=1.-smoothstep(-.726,-.39,p.y+.068*p.x);
    float swivel=sideWind(p-vec2(0.,.67));
    vec2 walk=uv+vec2(.52*offset+.109*swivel,.04*sin(4.*p.x+1.228*t));
    float petals=fbm3(6.71*walk);
    vec3 rose=mix(vec3(.144,.024,.142),vec3(1.,.418,.489),smoothstep(.236,.783,petals));
    c=mix(c,rose*(.34+.87*petals+.44*swivel),.92*close);
    float halo=apertures(4.67*shade+vec2(.31,1.427),27.42,.83);
    float lace=apertures(9.68*shade+.477,13.5,.48);
    float glow=apertures(4.38*walk+.17,1.24,.981);
    c+=full*mix(ivory,lime,.4)*(halo+.574*lace)*(.18+.74*sun+.817*w)*(.53+high);
    c+=ivory*glow*close*(.463+.69*swivel);
    c+=mix(vec3(1.,.52,.205),ivory,high)*(.37*sun+.161+.59*light+.37*close)*wash;
    return c*(1.-.80*smoothstep(.713,1.,-p.y));
  }
`,Il=`
  precision highp float;
  uniform float t,full,royal,asp;
  attribute vec4 petalFold,habit;
  varying vec4 data,light,type;
  float sq(float a){return a*a;}
  ${qo}
  mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  void main(){
    float a=petalFold.z,b=petalFold.w,c=habit.x;
    float upper=step(.0,habit.y);
    float nearBand=step(.5,habit.z);
    float late=step(1.5,habit.z);
    float rank=habit.z<.5?mix(step(a,.45),1.,full):habit.z<1.5?royal:full*mix(step(c,.55),1.,royal);
    float start=.014+.459*a+nearBand*(.58+.36*b);
    float age=max(.0,t-start);
    float duration=1.228+.86*c;
    float k=age/duration;
    if(late>.5){
      duration=5.3+4.37*c;
      k=fract(.953*b+a*3.42+t/duration);
      age=duration*k;
      rank*=smoothstep(1.474,2.87,t);
    }
    if(k>=1.||rank==0.){
      gl_Position=vec4(2.,2.,0.,1.);
      data=light=type=vec4(0.);return;
    }
    float drift=6.28*(a+.863*k)+.38*sin(1.46*age+4.3*c);
    float beat=sin(drift+.51*sin(2.47*age+5.4*b));
    float x=1.287-2.574*k+.058*sin(6.28*k+6.28*b);
    float lane=mix(-.613,.763,upper)+.393*(c-.5);
    float y=lane+.091*beat+.094*sin(3.22*k+6.28*b)-.114*k;
    y+=.215*(1.-upper)*sin(3.14*k)*royal*(1.-late);
    vec2 p=vec2(x,y);
    float w=sideWind(p);
    float flutter=sin(2.312*age+5.66*c+.742*sin(drift));
    float size=(.046+.064*sq(b)+.039*nearBand*(1.-late))*(.78+.22*full);
    vec3 q=position,n=normal;
    q.z+=.081*sq(petalFold.y)*flutter;
    mat2 curl=spin(6.28*b+age*(1.722+2.461*a)+.577*beat);
    mat2 roll=spin(habit.y*(1.231*c+.587*flutter+.253*age));
    mat2 turn=spin(5.26*c+.429*beat+.75*age*habit.y+.27*w);
    q.yz=curl*q.yz;n.yz=curl*n.yz;
    q.xz=roll*q.xz;n.xz=roll*n.xz;
    q.xy=turn*q.xy;n.xy=turn*n.xy;
    p+=q.xy*vec2(1./asp,1.)*size;
    float alpha=smoothstep(.0,.083,k)*(1.-smoothstep(.918,1.,k));
    data=petalFold;type=habit;
    light=vec4(.45+1.27*sunlit(p)+.48*w,abs(dot(n,vec3(.61,.724,.32))),n.z,alpha*rank);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.02+.013*q.z,1.);
  }
`;function jl(t){const e=new Y(It(),new V({uniforms:t,vertexShader:Il,fragmentShader:Wt,transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0}));return e.frustumCulled=!1,[e]}const Ol=xe+`
  vec3 eventAt(vec2 p){
    vec2 q=p*vec2(asp,1.);
    float u=dot(q,vec2(.72,.694)),v=dot(q,vec2(.694,-.72));
    float cut=pulse(.337+.208*u,.151);
    float shock=pulse(.715+.234*u,.263);
    float wake=royal*pulse(1.4+.279*v,.493);
    float drag=.022*sin(1.864*t+3.*u)+.011*sin(3.12*t+8.4*v)+.047*shock;
    vec2 air=vec2(u-drag,v-.52*drag);
    float bough=fbm3(air*vec2(5.7,3.62)+2.6);
    float lace=fbm3(air*vec2(14.7,10.8)+3.18*bough);
    float leaf=.66*bough+.34*lace;
    float high=smoothstep(-.73,.88,p.y);
    float edge=abs(v+.742)+.39*(leaf-.4);
    float gap=1.-smoothstep(.026,.261,edge);
    vec2 d=vec2((p.x+.66)*asp,.954-p.y);
    float source=length(d);
    float bearing=d.x/max(.055,d.y);
    float shafts=pool(bearing-.86,.77)*smoothstep(.01,.122,d.y);
    float haze=noise(vec2(6.4*bearing+.34*sin(1.46*t),.31*t));
    float through=shafts*(.28+sq(haze))*exp(-1.43*max(0.,d.y));
    vec3 shadow=vec3(.024,.014,.075),violet=vec3(.227,.075,.296);
    vec3 green=vec3(.048,.253,.124),mint=vec3(.436,.608,.182);
    vec3 gold=vec3(1.,.615,.217),pearl=vec3(1.,.898,.635);
    vec3 c=mix(shadow,violet,.19+.34*high);
    float rim=smoothstep(.36,.832,leaf);
    c+=mix(green,mint,rim)*(.37+.83*rim)*(.376+.84*gap);
    c+=gold*gap*(.47+.46*leaf)+pearl*through*(.58+1.58*shock);
    c+=full*pearl*apertures(air*7.26+.38,1.366,.81)*(.35+gap+.61*shock);
    c+=(gold*.79*exp(-5.5*source)+pearl*1.88*pool(source,.124))*(.614+.715*wake);
    // A broad oblique shadow briefly interrupts the only source.
    float turn=smoothstep(.55,.924,leaf+.21*high-.13*gap);
    c=mix(c,vec3(.024,.039,.076),turn*.75);
    c*=1.-cut*(.32+.61*royal);
    c+=shock*(.056+gap*.79+rim*.26)*mix(gold,pearl,gap);
    float nearAir=fbm3(air*vec2(2.56,4.46)-vec2(.19*t,1.52));
    float last=full*pool(p.y+.65+.169*p.x+.174*(nearAir-.49),.278);
    c=mix(c,violet*(.22+nearAir)+vec3(.67,.059,.263)*(.27+.38*wake+shock)*nearAir,last*.91);
    return c*(1.-.72*smoothstep(.7,1.,-p.y));
  }
`,El=`
  precision highp float;
  uniform float t,asp,full,royal;
  varying vec3 here,normalSilk;
  varying vec2 weave;
  varying float energy;
  vec3 drape(float s,float w){
    float time=t-.52*s;
    float snap=exp(-pow(abs((time-.694)/.279),2.));
    float tail=smoothstep(.0,.34,s);
    float quiet=.37*sin(2.68*t-6.1*s)+.27*sin(3.16*s-1.64*t);
    float fold=6.1*s-1.15*t+.726*sin(9.28*s-1.419*t);
    float twist=.42+.61*sin(fold+.46*quiet)+.29*sin(13.4*s-1.8*t)+.67*snap;
    float flutter=.26*cos(fold*1.53)+.118*sin(4.74*t-20.26*s);
    float width=(.104+.048*s)*(.66+.34*full)*(1.-.73*smoothstep(.88,1.,s));
    float y=-.251-.428*sin(s*2.41)+.067*sin(5.85*s-.96*t)*s;
    y+=tail*(.084*snap+.076*quiet+.075*cos(fold)-.074*(1.-royal));
    float x=.653-1.98*s+.092*sin(4.34*s)+tail*(.124*snap+.067*sin(6.3*s-1.477*t));
    float z=.128*sin(fold)*tail;
    float pleat=width*(flutter*(w*w-.23)+.073*sin(4.*w+fold));
    vec2 across=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*vec2(w*width,pleat);
    return vec3(x*asp-.25*across.x,y+across.x,z+across.y);
  }
  void main(){
    float s=uv.x,w=2.*uv.y-1.;
    here=drape(s,w);
    vec3 dx=drape(s+.002,w)-drape(s-.002,w);
    vec3 dy=drape(s,w+.01)-drape(s,w-.01);
    normalSilk=normalize(cross(dx,dy)*10000.+vec3(.000001));
    float age=(t-.52*s-.694)/.279;
    energy=exp(-age*age);
    weave=vec2(s,w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(here.x/(asp*2.16),here.y/2.16,.026+.08*here.z,1.);
  }
`,Wl=`
  precision highp float;
  uniform float t,royal,uOpen,uStrength;
  varying vec3 here,normalSilk;
  varying vec2 weave;
  varying float energy;
  void main(){
    float s=weave.x,w=weave.y;
    vec3 n=normalize(normalSilk+vec3(.00001));
    float back=abs(dot(n,vec3(-.49,.71,.508)));
    float skim=pow(max(.0001,abs(dot(n,vec3(.11,.621,.774)))),8.);
    float edge=smoothstep(.72,.98,abs(w));
    float dapple=.72+.174*sin(8.68*s-2.1*t+.58*w)+.103*cos(28.*s-3.4*t);
    vec3 wine=vec3(.178,.013,.119),peony=vec3(.976,.199,.42);
    vec3 c=mix(wine,peony,back*dapple)+vec3(.976,.412,.387)*(.71*skim+.282*edge)*dapple;
    c+=vec3(.28,.136,.118)*pow(max(.0001,1.-abs(n.z)),3.);
    float reveal=smoothstep(.021,.317,t-.512*s);
    float gathered=(1.-smoothstep(.83,1.,s))*(1.-smoothstep(.856,1.,abs(w)));
    float a=(.69+.22*royal)*uOpen*reveal*gathered*(1.-smoothstep(.77,1.,-here.y));
    c*=uStrength*(.76+.85*energy+.28*royal);
    gl_FragColor=vec4(c/(1.+.48*max(c.r,max(c.g,c.b))),a);
  }
`,Dl=`
  varying vec3 variation;
  void main(){
    float a=scatter.x,b=scatter.y,d=scatter.z;
    float shower=step(.61,scatter.w);
    float age=max(0.,t-.319-.47*b);
    float k=age/(1.316+.872*a);
    float open=full*mix(step(.26,b),1.,royal);
    vec2 p;
    if(shower<.5){
      float launch=1.-exp(-2.41*age);
      p=vec2(-1.25+(1.14+1.94*d)*launch,-.896+(.66+1.91*a)*launch-.233*age*age);
      open=mix(step(scatter.w,.128),mix(step(scatter.w,.347),1.,royal),full);
      open*=smoothstep(.0,.14,k)*(1.-smoothstep(.63,.99,k));
    }else{
      k=fract(t/(5.48+4.66*a)+3.82*d);
      age=k*(5.48+4.66*a);
      p=vec2(.75+1.14*b-2.74*k,1.215-2.47*k);
      open*=smoothstep(1.69,3.32,t)*smoothstep(.0,.09,k)*(1.-smoothstep(.89,1.,k));
    }
    float swing=age*(2.43+2.86*a)+6.28*b;
    p+=vec2(.15*sin(swing*.74+d),.066*cos(swing*.93+a));
    float dangle=.631+2.51*a+age*(1.7+2.78*b)+.48*sin(swing*.6);
    float size=(.022+.049*sq(d))*(.89+.13*full);
    vec3 colour=mix(vec3(.058,.183,.095),vec3(.81,.829,.172),a);
    variation=vec3(swing,2.*b-1.,d);
    place(p,size*vec2(.77,1.),dangle,vec4(colour,open));
  }
`,Hl=`
  varying vec3 variation;
  void main(){
    float y=corner.y,curl=1.-y*y;
    float bend=variation.y*.387*curl;
    float side=cos(variation.x+y*.748);
    float w=(corner.x-bend)/(.075+(.45+.16*variation.z)*abs(side));
    float breadth=curl*(.91+.21*y*variation.y);
    float alpha=(1.-smoothstep(breadth-.13,breadth+.05,abs(w)))*smoothstep(.0,.16,curl);
    float gold=pow(max(.001,abs(sin(variation.x+.7*y))),5.);
    vec3 c=tint.rgb*(.56+.39*side+.29*w)+vec3(1.,.7,.31)*(.73*gold+.12*exp(-abs(w)*13.));
    gl_FragColor=vec4(c,alpha*tint.a);
  }
`;function _l(t){const e=new Y(new wt(1,1,68,8),new V({uniforms:t,vertexShader:El,fragmentShader:Wl,side:re,forceSinglePass:!0,transparent:!0,depthWrite:!1}));e.frustumCulled=!1;const o=new Y(Fl("overhang"),new V({uniforms:t,vertexShader:Bl,fragmentShader:Nl,side:re,forceSinglePass:!0,transparent:!0,depthWrite:!1}));return o.frustumCulled=!1,[o,e,C(29,t,Dl,Hl)]}const Bl=`
  precision highp float;
  uniform float t,asp,royal;
  attribute vec4 shape;
  varying vec4 vLeaf,vFrame;
  void main(){
    vec2 p=position.xy;
    float travel=.70+.25*dot(p*vec2(asp,1.),vec2(.72,.694));
    float q=(t-travel)/.187;
    float kick=exp(-q*q);
    float rebound=(q-1.724)*.88;
    float flex=position.z;
    float wind=sin(1.56*t+3.4*p.x+4.62*p.y);
    float gust=royal*(kick-.362*exp(-rebound*rebound));
    float swing=.33*wind+gust;
    vec2 d=vec2(.123,.052)*swing;
    d*=1.-smoothstep(.38,1.05,max(abs(p.x),p.y-.48));
    p+=d;
    float flick=sin(2.971*t+shape.z*8.27);
    p+=flex*vec2(.674*swing+.276*flick,.365*flick+.32*swing*shape.y);
    vLeaf=shape;vFrame=vec4(p,kick,swing);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.012,1.);
  }
`,Nl=`
  precision highp float;
  uniform float t,uOpen,uStrength,full,royal,asp;
  varying vec4 vLeaf,vFrame;
  void main(){
    float r=length((vFrame.xy-vec2(-.66,.954))*vec2(asp,1.));
    float glaze=exp(-r*4.3)+.23*vFrame.z;
    vec3 colour=vec3(.042,.014,.056);
    if(vLeaf.z>=.0){
      float fold=.47+.22*vLeaf.y+.31*vLeaf.z+.16*vFrame.w;
      vec3 jade=vec3(.224,.297,.074);
      colour+=jade*fold*fold*(.261+.68*vLeaf.z);
      colour+=vec3(1.,.595,.146)*glaze*(.23+.47*fold+.336*vLeaf.x);
    }
    float fade=smoothstep(.482,.75,vFrame.y)*(1.-smoothstep(.97,1.06,max(abs(vFrame.x),vFrame.y)));
    gl_FragColor=vec4(colour*uStrength,uOpen*fade*full*(.42+.46*royal));
  }
`,Ao=`
  float nightfall(){return royal*smoothstep(1.36,4.52,t);}
  float lastSun(float x){
    float weather=.5+.5*sin(.967*t-.851*x+.58*sin(t*.61+x*1.64));
    float flare=exp(-sq((t-.685-.213*x)/.418));
    return .37+.36*weather+.91*flare;
  }
`,Gl=Ao+`
  float firstStar(vec2 d){
    float w=.78+.17*sin(2.68*t)+.14*sin(4.85*t+.16*sin(t));
    float star=2.36*pool(length(d),.0068)+.37*pool(length(d),.037);
    star+=.63*(pool(d.x,.003)*pool(d.y,.028)+pool(d.y,.003)*pool(d.x,.021));
    return star*w;
  }
  float glitter(vec2 uv){
    vec2 cell=floor(uv);
    float a=hash21(cell),b=hash21(cell+23.42);
    vec2 v=fract(uv)-.5+.66*(vec2(a,b)-.5);
    float glow=smoothstep(.76,.999,b)*(.61+.36*sin(t*(1.48+1.71*b)+a*21.3));
    return glow*pool(length(v),.051+.029*a);
  }
  vec3 eventAt(vec2 p){
    float dark=nightfall();
    float x=p.x,y=p.y;
    float daylight=lastSun(x);
    vec2 uv=p*vec2(asp,1.);
    float drift=.029*t+.052*smoothstep(.16,1.66,t);
    float altitude=y+.098*x;
    float high=smoothstep(.204,1.08,altitude);
    vec3 purple=vec3(.25,.144,.442),peach=vec3(1.,.347,.165);
    vec3 honey=vec3(1.,.628,.236),cream=vec3(1.,.853,.532);
    vec3 blue=mix(vec3(.097,.238,.528),vec3(.019,.046,.177),dark);
    vec3 c=mix(mix(peach,vec3(.314,.113,.318),dark),blue,high);
    float twilight=.71+.23*sin(.714*t+.625*x);
    float clear=smoothstep(.33,.66,y);
    if(y>.055){
      vec2 band=vec2(uv.x+drift,altitude+.041*sin(5.7*uv.x+.14*t));
      float depth=fbm3(band*vec2(3.6,5.48)+3.82);
      vec2 shape=band+vec2(.083,.19)*(depth-.54);
      float mass=fbm3(shape*vec2(4.2,6.1)+1.77);
      float fibres=fbm3(shape*vec2(12.8,22.3)+vec2(.45*drift,1.29*mass));
      float open=pool(x-.421,.482)*pool(y-.808,.27);
      float ridge=.61*mass+.28*depth+.312*fibres-.188*altitude-.24*open;
      float opacity=smoothstep(.419,.569,ridge);
      float seam=pool(ridge-.458,.043)*(.31+1.34*fibres);
      float bloom=pulse(.665+.561*y+.13*x,.386);
      float backlight=(.37+.421*daylight+.91*royal*bloom)*(1.-.751*dark);
      vec3 sky=mix(purple,vec3(.105,.054,.223),dark);
      c=mix(c,sky*(.29+.65*mass)+peach*(.992-.81*high)*backlight,opacity);
      c+=mix(peach,cream,1.-high)*seam*backlight*(.28+.64*fibres);
      c+=peach*twilight*pool(y+.24*x-.56,.178)*(.41+.74*royal*bloom);
      c+=cream*exp(-length(uv-vec2(-.43*asp,.556))*5.53)*(.49+1.96*bloom)*(1.-.944*dark);
      c+=cream*exp(-sq((altitude-.44)/.284))*(.061+daylight*.421+.59*royal*bloom)*(1.-dark*.825);
      float cirrus=fbm3(vec2(4.86*uv.x-.73*drift,18.7*(y-.079*x)+1.03*mass));
      c+=mix(vec3(.976,.327,.242),vec3(.213,.134,.296),dark)*
        smoothstep(.467,.798,cirrus)*(.149+.379*twilight)*(.32+full*.68);
      float nightLights=glitter(uv*14.75)*.84+firstStar(uv-vec2(.476*asp,.794));
      c+=vec3(.842,.926,1.)*nightLights*dark*clear*(1.-.81*opacity);
    }
    // Backlit, defocused banks. Keep the parted path fixed, then
    // let the last warm band on the horizon move down past the tips.
    if(y<.23){
      float roll=.029*sin(4.*x-1.76*t)+.067*pulse(.964+.276*x,.481);
      float slope=-.631+.054*sq(x)+.018*x;
      float grass=fbm3(vec2(uv.x*15.+roll,y*5.4));
      float rim=y-slope-.059*(grass-.5);
      float stop=1.-smoothstep(-.084,.029,rim);
      float colour=pool(x+.47,.694);
      float gold=daylight*(.33+.724*colour)*(1.-dark*.692);
      vec3 far=mix(vec3(.215,.027,.144),vec3(.039,.033,.136),dark);
      far+=peach*gold*pool(rim,.274)+cream*gold*pool(rim,.063);
      vec3 hill=vec3(.016,.024,.069)+vec3(.358,.091,.091)*grass*gold;
      vec3 field=mix(far,hill,stop);
      field+=honey*full*(.117+.37*gold)*pool(rim,.086)*sq(grass+.29);
      c=mix(c,field,1.-smoothstep(.055,.23,y));
    }
    return c*(1.-.789*smoothstep(.73,1.,-y));
  }
`,Vl=`
  varying vec4 habit;
  ${Ao}
  void main(){
    float a=scatter.x,b=scatter.y,c=scatter.z,d=scatter.w;
    float root=(d-.5)*2.444;
    float h=.189+.252*sq(a)+.064*c;
    float air=.216*sin(3.74*root-1.764*t+2.*c)+.115*sin(2.736*t+6.28*b);
    air+=.43*full*exp(-sq((t-1.082-.263*root)/.381));
    float tilt=air+.81*(b-.5);
    float s=sin(tilt),cs=cos(tilt);
    vec2 base=vec2(root,-1.041);
    vec2 centre=base+.5*h*vec2(s/asp,cs);
    float glow=lastSun(root)*(1.-.741*nightfall());
    float depth=.315+.684*c;
    habit=vec4(air,b,a,c);
    place(centre,vec2(.035,.502*h),-tilt,vec4(.063+.527*glow,.031+.225*glow,.085+.052*glow,depth));
  }
`,$l=`
  varying vec4 habit;
  void main(){
    float h=.5+.5*corner.y;
    float u=corner.x+(.43*habit.x+.49*(habit.y-.5))*4.*h*(1.-h);
    float n=smoothstep(.32,.93,habit.y);
    float spine=1.-smoothstep(.022,.126,abs(u));
    float head=smoothstep(.61,.9,h)*(1.-smoothstep(.88,1.,h));
    float awns=.73+.22*sin((58.+18.*habit.z)*h+4.82*abs(u)+habit.z*16.);
    float grain=head*(1.-smoothstep(.045,.24+.168*n,abs(u-.092*habit.x)))*awns;
    float blade=(1.-smoothstep(.017,.046+.292*(1.-h),abs(u)));
    float mask=max(max(spine,blade),grain);
    vec3 c=tint.rgb*(.37+.36*h+.19*habit.z)+vec3(.78,.435,.137)*grain*(.19+1.1*tint.r);
    gl_FragColor=vec4(c,mask*tint.a*(1.-smoothstep(.963,1.,h)));
  }
`,Ul=`
  varying vec3 body;
  void main(){
    float a=scatter.x,b=scatter.y,c=scatter.z;
    float far=step(.57,a);
    float x0=2.*scatter.w-1.;
    float age=t-(1.126+.617*b+.34*x0);
    float period=4.32+4.29*a;
    float k=fract(max(.0,age)/period+.156*c);
    float lift=1.-exp(-4.31*k);
    float x=x0+.115*lift*sin(1.74*t+26.*c+.72*sin(t*1.319+6.1*a));
    float y=-.817+.113*b+(.204+.206*a)*lift+.072*sin(2.15*t+14.2*b)*lift;
    float wink=.5+.5*cos(k*6.28*(2.+far)+b*6.28+1.34*k);
    float intensity=.218+.782*sq(wink);
    float appear=smoothstep(.0,.16,k)*(1.-smoothstep(.72,.975,k));
    float on=royal*smoothstep(.0,.322,age)*appear;
    float r=.036+.061*sq(c);
    body=vec3(c,far,intensity);
    place(vec2(x,y),vec2(r),0.,vec4(1.,.86,.241,on));
  }
`,Yl=`
  varying vec3 body;
  void main(){
    float r=length(corner);
    float focus=.114+.071*body.x-.062*body.y;
    float lamp=exp(-sq(r/focus));
    float haze=exp(-sq(r*2.21));
    float life=(.493*haze+1.952*lamp)*body.z;
    vec3 c=mix(vec3(1.,.581,.07),vec3(1.,1.,.618),lamp);
    gl_FragColor=vec4(c,min(1.,life*tint.a));
  }
`;function Kl(t){return[C(91,t,Vl,$l),C(24,t,Ul,Yl)]}const Xl=`
  float tailWind(float age){
    return .162*age+.063*sin(1.28*age)+.024*sin(1.93*age);
  }
  float carry(float age,float mass,float second){
    float a=age-.104*mass;
    float first=smoothstep(-.12,1.37+.31*mass,a);
    float last=smoothstep(.81,2.22+.26*mass,a);
    return (1.-.25*mass)*(tailWind(a)+1.62*first+.843*second*last);
  }
`,zo=`
  uniform float uRespond;
  float occult(float x,float y){
    float delay=.25*(x+.54)+.165*(.79-y);
    float on=smoothstep(.036,.51,t-delay);
    float off=smoothstep(.67,1.066,t-delay);
    return on*(1.-off);
  }
  float grazing(float x){
    float skim=.5+.5*cos(.963*t-2.22*x+.38*sin(.72*t));
    return skim*skim*skim;
  }
`,Jl=zo+`
  vec3 stormLight(vec3 base,vec2 p,vec2 sun,float distanceToSun,float fine,float drift){
    float x=p.x,y=p.y;
    float quiet=smoothstep(1.92,3.17,t);
    float roll=t-.25*(x+.54)-.165*(.79-y);
    float shade=occult(x,y);
    float bright=pulse(1.113,.29);
    float passage=grazing(x);
    float low=smoothstep(.04,.78,-y);
    // The old ember colour survives in the lee. Scattered sky light
    // cools before the direct sun breaks through the airborne grit.
    vec3 twilight=vec3(.021,.049,.092)*(.56+.65*fine);
    vec3 col=base*(1.-.885*shade)+twilight*shade;
    if(y>-.14){
      float sky=smoothstep(-.14,.63,y);
      float veil=fbm3(vec2(1.37*(x-1.12*drift),4.07*y+1.96*fine));
      float edge=roll+.36*(veil-.46)+.11*(fine-.5);
      float billow=smoothstep(.092,.29,edge)*(1.-smoothstep(.648,.868,edge));
      float contour=pool(edge-.75,.069)*pulse(.884+.18*x,.435);
      float cap=pool(edge-.218,.094);
      float cloud=sky*billow;
      col=mix(col,vec3(.041,.032,.056)+vec3(.281,.126,.057)*sq(veil+.13*fine),cloud*.89);
      col+=sky*vec3(1.,.417,.116)*(contour*(.23+.66*fine)+.233*cap)*(.44+.58*veil);
      float seeSun=1.-occult(-.54,.787);
      float evening=.26+.52*grazing(-.54);
      float reveal=seeSun*(1.-cloud)*(.18+bright+.18*quiet*evening);
      // Finite solar disc with soft limb, mantle and a luminous cut in
      // the cloud. Angular variation remains attached to the same source.
      float sunCore=1.-smoothstep(.021,.037,distanceToSun);
      col+=vec3(1.,.857,.528)*reveal*(3.1*sunCore+1.24*exp(-14.*distanceToSun));
      col+=vec3(1.,.553,.213)*pool(sun.y,.0068)*pool(sun.x,.21)*bright*seeSun*.64;
      vec2 dir=sun/max(.017,distanceToSun);
      float cone=smoothstep(.24,.96,dot(dir,vec2(.779,-.627)));
      float crossBeam=.62*dir.x+.785*dir.y;
      float arc=.146*sin(t*.79)-.216*pulse(.84,.53);
      float gaps=noise(vec2(7.3*(crossBeam+arc),.45*t));
      float streak=pool(crossBeam+arc-.078,.102)+.45*pool(crossBeam+arc+.28,.192);
      float rays=cone*(.15+.78*sq(gaps)+.79*streak)*(.52+.74*veil);
      float beam=(1.73*pulse(1.228+.28*distanceToSun,.364)+quiet*(.128+.56*evening));
      col+=vec3(1.,.63,.23)*rays*seeSun*beam*exp(-1.64*distanceToSun)*smoothstep(.0,.09,distanceToSun)*sky;
      col+=sky*quiet*vec3(.018,.091,.159)*smoothstep(.72,.96,y)*(.92-.68*veil);
    }
    if(y<-.20){
      float h=y-dune(x);
      float front=pulse(1.58+.324*x,.244);
      float sunPatch=front+.57*quiet*passage;
      float catchLight=pool(h-.01,.018)*(.48+.56*fine)+.57*pool(h-.074,.13)*fine;
      col+=vec3(1.,.588,.198)*sunPatch*catchLight*low*1.33;
      col+=base*low*sunPatch*.529;
    }
    return col;
  }
`,So=Xl+`  float dune(float x){
    return -.774+.105*sin(2.73*x+.49)-.025*sin(4.3*x+1.75);
  }
  float stream(float x){
    return .748-.101*x+.055*sin(3.14*x+.3);
  }
`,Ql=So+Jl+`
  // The flow bends round a fixed obstacle. Turbulence travels along
  // streamlines, while the ridge, lee, sun and ground all stay put.
  vec3 plume(float q,float h,float seed,float strength){
    vec2 uv=vec2(1.53*q+seed,h*6.2);
    float swirl=fbm3(uv+vec2(.39*uv.y,.093*t));
    float curl=.046*sin(4.1*q+5.1*swirl+seed)+.19*(swirl-.43);
    float d=h+curl;
    float rib=fbm3(vec2(2.81*q+.79*swirl,17.4*d+seed));
    float lip=d+.065*(rib-.4);
    float haze=pool(d,.195)*(.33+1.14*swirl);
    float fold=pool(lip,.037+.035*rib)*(.38+1.12*rib);
    float mica=noise(vec2(5.1*q+seed,55.*lip+rib*3.7));
    float dust=noise(vec2(9.51*q-26.*h,13.21*q+18.1*h));
    float grain=pool(lip+.038,.095)*smoothstep(.34,.94,mica)*(.37+rib);
    vec3 shadow=vec3(.083,.026,.025)*(1.-smoothstep(-.26,.11,lip))*(.26+.74*rib);
    return shadow+strength*(vec3(.66,.186,.054)*haze+
        vec3(1.,.468,.137)*(fold*(.54+.31*dust)+grain*.68+.16*pool(lip,.162)*sq(dust))+
        vec3(1.,.768,.442)*pool(lip,.016)*rib*.72);
  }
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float s=tailWind(t);
    float run=carry(t,.07,royal);
    float pass=pulse(.715+.37*x,.302);
    float spill=royal*pulse(1.484+.412*x,.34);
    float late=full*smoothstep(2.,3.3,t);
    float breeze=late*sq(sq(.5+.5*sin(1.29*t-2.27*x+1.4)));
    float haze=noise(vec2(1.82*x-.34*s,5.32*y+.14*s));
    float high=smoothstep(.19,.96,y);
    vec3 c=mix(vec3(.072,.019,.040),vec3(.014,.084,.134),high)*(.76+.42*haze);
    vec2 v=(p-vec2(-.54,.787))*vec2(asp,1.);
    float r=length(v);
    float veil=fbm3(vec2(1.43*(x-.69*run),4.7*(y+.136*x)+.066*t));
    // The leading bank temporarily screens the sun. Light returns through
    // its trailing edge, independently of the local illumination of grit.
    float eclipse=pulse(.553,.247);
    float air=(.57+.25*haze+.82*pulse(.986,.328)+.22*breeze)*(1.-.52*eclipse);
    float shaft=pool(v.y+.47*v.x+.049*(veil-.46),.096+.35*abs(v.x));
    c+=vec3(1.,.552,.204)*(.54*shaft*veil+.45*exp(-4.24*r))*air;
    c+=vec3(1.,.82,.56)*exp(-17.*r)*air*1.68;
    float h=y-stream(x)+.058;
    vec3 top=plume(x-run,h,0.,.287+.66*pass+.28*spill+.155*breeze);
    c+=top*(.44+.78*veil)*(.54+.46*high);
    c+=vec3(.76,.292,.096)*pool(y-.058+.29*x+.38*veil-.23,.197)*(.23+.41*spill+.36*pass)*veil;
    if(full>.5&&y<.14){
      float ground=y-dune(x);
      float bend=.045+.137*smoothstep(-.46,.65,x);
      float drift=carry(t-.185,.46,royal);
      float over=pulse(1.01+.43*x,.33);
      float spray=spill+.32*breeze;
      vec3 lower=plume(x-drift,ground-bend-.04*spray,4.68,.28+.38*over+.76*spill+.19*breeze);
      c+=lower*(.71+.46*veil)*(1.-smoothstep(-.32,.14,y));
      float grit=noise(vec2(x*4.95+19.*ground,x*8.13-17.*ground));
      c=mix(c,vec3(.104,.043,.041)*(.51+.22*haze+.087*grit),1.-smoothstep(-.011,.018,ground));
      c+=vec3(1.,.52,.163)*exp(-abs(ground)*46.)*(.159+.24*grit)*(.74+1.38*spray+.57*over);
    }
    if(royal*uRespond>.5)c=stormLight(c,p,v,r,veil,run);
    return c*(1.-.91*smoothstep(.65,1.,-y));
  }
`,Zl=So+zo+`
 void main(){
   float a=scatter.x,b=scatter.y,h=scatter.z;
   float mass=b*b;
   float nearBank=full*step(.54,h);
   float age=t-.13*h-.066*a-.153*nearBank;
   float shift=carry(age,mass,royal);
   float speed=(carry(age+.012,mass,royal)-shift)*83.33;
   float x=-2.06+2.11*a+shift;
   float y=stream(x)+.44*(h*(.54+.46*full)-.27)+.029*sin(13.2*h+1.7*x);
   y-=.19*mass*sq(max(0.,age-.51));
   float flash=sq(sin(13.42*a+8.34*h+age*(3.41+4.1*b)));
   float k=smoothstep(.035,.25,age)*(1.-smoothstep(1.28,2.04,age));
   float radius=.00213+.00264*mass+.00121*a;
   if(nearBank>.5){
     // Saltation: a low, fast skip and one shorter, damped bounce.
     float q=clamp((age-.18*b)/(.82+.34*a),0.,1.62);
     float hop=q<1.?4.*q*(1.-q):2.47*(q-1.)*(1.62-q);
     y=dune(x)+.009+hop*(.036+.197*(h-.54)+.12*(1.-mass));
     k*=1.-smoothstep(1.29,1.62,q);
   }
   if(scatter.w<.26&&full>.5){
     float phase=fract(3.31*h+.63*b+.065*t+.148*tailWind(t));
     x=-1.35+2.70*phase;
     float lower=step(.39,b);
     y=mix(stream(x)+.23*(a-.5)+.04*sin(8.*phase+17.*a),
       dune(x)+.007+.035*a+.132*abs(sin(8.*phase+2.9*h))*(1.-mass),lower);
     float eddy=sq(sq(.5+.5*sin(t*1.29-2.27*x+1.4)));
     k=sin(phase*3.14159)*(.28+.39*eddy+.21*flash);
     radius*=.81;
     speed=.26;
     nearBank=lower;
   }
   if(scatter.w>.87){
     // A second lift off the lee edge. No opposing streams.
     float u=(age-.67-.34*b)/1.1;
     x=-1.34+.79*a+1.72*u;
     y=dune(x)+.011+4.*u*(1.-u)*(.058+.175*h);
     radius*=1.38;
     nearBank=1.;
     k=.72*smoothstep(0.,.135,u)*(1.-smoothstep(.72,1.,u));
   }
   float tilt=mix(-.11+.127*cos(3.14*x+.3),.39*cos(2.73*x+.49),nearBank);
   vec3 tone=mix(vec3(.632,.209,.061),vec3(1.,.917,.59),flash*.72+a*.28);
   if(royal*uRespond>.5){
     float after=smoothstep(2.15,3.42,t);
     float over=exp(-sq((t-1.58-.324*x)/.244));
     k*=1.-.73*occult(x,y);
     k*=.87+.12*nearBank*over+after*(.32*grazing(x)-.18);
     tone=mix(tone,vec3(1.,.846,.52),.38*over*nearBank);
   }
   place(vec2(x,y),vec2(radius+.00071*speed,radius),tilt,vec4(tone,k*(.52+.53*flash)));
 }
`,es=`
 void main(){
   float d=dot(corner,corner);
   gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.015,.96,d)));
 }
`;function ts(t){return C(432,t,Zl,es)}const os=`
  uniform float uRespond;
  // The last part of a submerged turn is seen through refraction.
  // No hard outline. The same leading edge changes slope and transmission.
  vec3 trackBelow(vec2 p,vec2 slope){
    float follow=t-3.09;
    float arrival=t-hit;
    float reach=contact().x;
    float where=contact().y;
    float scale=1.;
    float direction=1.;
    if(t>1.42){
      // Approach the exact position of the next quiet nibble. While
      // between turns this clock is out of view and has no energy.
      float turn=floor((follow+1.68)/4.79);
      arrival=follow-4.79*turn;
      reach=.53*sin(5.97+turn*2.4);
      where=-.668;
      scale=.64;
      direction=1.-2.*mod(turn,2.);
    }
    if(arrival< -1.65||arrival>.68)return vec3(0.);
    float at=arrival*(t>1.42?.88:2.91);
    float strength=scale*smoothstep(-1.41,-.62,at)*(1.-smoothstep(.025,.58,arrival));
    float px=(p.x-reach)*direction;
    float dx=px-at+.073*slope.x;
    float across=p.y-where-.083*sin(px*2.45)+.019*sin(4.6*dx)+slope.y*.052;
    float fall=pool(dx+.22,.462);
    float head=pool(dx-.011,.142);
    float body=pool(across,.069)*fall+.48*head*pool(across,.043);
    // Water diverges either side of the bow. The shadow follows the tip.
    float sep=.023+.106*max(-dx,.0);
    float ahead=pool(abs(across)-sep,.015+.022*abs(dx))*fall;
    float wake=pool(across,.021)*head;
    return strength*vec3(body,ahead,wake);
  }
  // Overlapping, smoothly curved wave crests concentrate the reflected
  // light. They spread from the strike side, after the water lifts.
  vec3 bounceLight(vec2 p,vec3 sky){
    float dt=t-hit;
    float hush=1.-smoothstep(-.055,.196,dt);
    float crossTime=.365-.235*p.x+.16*(p.y-.712);
    float breakLight=pool(dt-crossTime,.316);
    float after=smoothstep(1.46,2.64,t);
    float follow=mod(t-3.09,4.79);
    float answer=after*smoothstep(0.,.188,follow)*pool(follow-.55+.15*p.x,.371);
    vec2 v=vec2((p.x+.57)*asp,p.y-.772);
    vec2 uv=vec2(p.x*asp,p.y-.717);
    float flow=.35*t+.428*smoothstep(.52,1.496,t);
    float swell=sin(3.153*uv.x+flow)*.072+sin(7.91*uv.x-.69*t)*.026;
    float direct=noise(vec2(3.36*uv.x+.19*t,4.1*uv.y-.136*t));
    float flutter=noise(vec2(11.6*uv.x+flow*.46,13.8*uv.y+.64*direct-.53*t));
    float h=uv.y+swell+.118*(direct-.284)+.097*(flutter-.5);
    float lens=sin(10.87*h+flow*1.73)+.77*sin(6.21*uv.x-8.436*h+.47*t);
    float edge=sin(7.71*uv.x+5.63*h-flow)+.863*sin(13.46*h-3.82*uv.x-.39*t);
    float caustic=pool(lens,.186)*(.16+.79*sq(direct))+.69*pool(edge,.214)*(.58-.22*lens);
    caustic*=smoothstep(.199,.792,flutter)*(.29+.71*smoothstep(.08,.344,length(v)));
    float floating=pool(uv.y+.5*swell,.233)*smoothstep(-.34,.61,p.y);
    float under=.327+.367*direct;
    vec3 dark=sky*vec3(.14,.269,.38)+vec3(.004,.037,.074)*under;
    vec3 c=mix(sky,dark,.91*hush);
    c*=1.-after*(.38-.19*sin(.704*t+2.04*p.x));
    // Thin sun shafts only inside a real opening in the upper left.
    float axis=v.x+.744*v.y;
    float curtain=pool(axis,.177)*(.098+.943*sq(noise(vec2(17.*axis+1.43*swell,.32*t))));
    float fall=exp(-length(v)*2.88);
    c+=vec3(.776,.979,.788)*(curtain+.186)*fall*(.35+.52*after+1.35*breakLight);
    c+=vec3(.131,.859,.933)*floating*(caustic+.115)*
        (1.12*breakLight+after*(.25+.26*direct)+.67*answer);
    c+=vec3(.042,.313,.436)*floating*(.23+.47*breakLight)*sq(direct);
    return c;
  }
`,as=cl+ro+os+`
  vec3 highWater(vec2 p){
    vec2 q=vec2(asp*p.x,p.y);
    vec2 v=q-vec2(-.57*asp,.772);
    float r=length(v);
    float b=fbm3(vec2(q.x*4.9+.16*sin(.38*t),q.y*3.64+.07*t));
    vec3 c=mix(vec3(.021,.136,.183),vec3(.008,.047,.125),smoothstep(-.3,.92,p.y));
    c+=vec3(.046,.393,.481)*b*(.5+.51*smoothstep(-.5,.5,p.y));
    c+=vec3(.88,.806,.483)*exp(-4.96*r)*(.56+.66*b);
    c+=vec3(1.,.97,.784)*exp(-21.*r)*1.54;
    // Broken light from the same opening in the upper left canopy.
    if(p.y>.1){
      float lane=v.x+.79*v.y;
      float aperture=noise(vec2(lane*12.+b,.32*t));
      c+=vec3(.49,.83,.764)*pool(lane,.23)*sq(aperture)*smoothstep(.11,.64,p.y)*.83;
      if(full>.5){
        vec2 grid=mat2(.86,.51,-.51,.86)*q*10.+vec2(.16*sin(.82*t),.18*cos(.49*t));
        vec2 cell=floor(grid);
        float h=hash21(cell);
        float d=length(fract(grid)-.5+.23*vec2(sin(h*61.),cos(h*73.)));
        float wet=pool(d,.043+.16*h)*smoothstep(.58,.97,h)*(1.-smoothstep(.294,.382,d));
        c+=vec3(.59,1.,.94)*wet*(.16+.35*sq(sin(1.23*t+51.*h)))*smoothstep(.33,.86,p.y);
      }
    }
    return c;
  }
${po}  vec2 wakes(vec2 p,float age){
    vec2 s=touchWater(p,contact(),age,.338);
    if(full>.5){
      s+=touchWater(p,contact(),age-.417,.239);
      s+=touchWater(p,landAt(0.),t-lands(0.),.318);
      if(royal>.5)s+=touchWater(p,landAt(1.),t-lands(1.),.359);
      if(t>3.09){
        float n=t-3.09;
        float x=.53*sin(5.97+floor(n/4.79)*2.4);
        s+=touchWater(p,vec2(x,-.668),mod(n,4.79),.294);
        if(royal>.5)s+=touchWater(p,vec2(-.68,-.625),mod(n-1.76,6.33),.221);
      }
    }
    return s;
  }
  vec3 surface(vec2 p,float depth){
    float age=t-hit;
    vec2 v=(p-contact())*vec2(asp,3.788);
    float r=length(v);
    float rise=swellAt(age);
    float cavity=pool(r,.043+.088*rise)*pool(age-.149,.161);
    float edge=rise*pool(r-radiusAt(age),.021);
    float bounce=returnAt(age)*pool(r,.081);
    vec2 slope=lake(p,depth)+wakes(p,age);
    slope+=v/max(.008,r)*(.54*cavity-.24*edge-.41*bounce);
    vec3 shadow=vec3(0.);
    if(uRespond*royal>.5){
      shadow=trackBelow(p,slope);
      slope.y+=.081*shadow.y-.119*shadow.z;
      slope.x+=.037*shadow.z;
    }
    vec3 normal=normalize(vec3(slope.x,1.,slope.y));
    vec3 incident=normalize(vec3(.39*p.x*asp,-.159-.273*depth,-1.));
    vec3 mirror=reflect(incident,normal);
    float f=sq(1.-clamp(dot(-incident,normal),.0,1.));
    float beam=mirror.x+.128;
    float deep=smoothstep(.053,.627,depth);
    float sky=smoothstep(-.15,.56,mirror.y);
    float window=pool(beam,.184+.119*depth);
    float swept=pool(mirror.y-.27,.28)*window;
    float shine=pool(beam,.031+.032*depth)*pool(mirror.y-.344,.067);
    vec3 under=mix(vec3(.011,.349,.441),vec3(.004,.086,.183),.24+.61*deep);
    vec3 env=mix(vec3(.004,.079,.162),vec3(.208,.637,.721),sky);
    env+=vec3(.281,.358,.352)*swept;
    vec3 col=mix(under,env,.14+.54*f);
    col+=vec3(1.,.759,.379)*(.127*swept+2.17*shine)*(.74+.62*f);
    col+=vec3(.239,.78,.818)*pool(mirror.y-.62,.098)*(.164+.16*deep);
    vec2 spark=vec2(v.x*29.+age*.23,v.y*8.4);
    float crack=noise(spark+3.6*slope);
    float flick=smoothstep(.69,.91,crack);
    col+=vec3(.83,.957,1.)*(.95*flick+.23*window)*pool(mirror.y-.343,.081);
    col*=1.-.71*cavity;
    col+=vec3(.68,1.,1.)*(edge*(.33+.67*sky+.61*crack)+bounce*(.15+.34*sky));
    // Downward reflection of the near lip, broken by the surface.
    float lipY=v.y+radiusAt(age)+.083*slope.y;
    float drip=pool(lipY+.064,.111)*pool(v.x+.077*slope.x,.152);
    col+=vec3(.449,.842,.93)*rise*drip*(.13+.64*sky);
    float curl=pool(r-radiusAt(age)-.007*crack,.019+.033*crack);
    col+=vec3(.58,.864,.916)*rise*curl*(.29+1.22*sq(crack));
    if(uRespond*royal>.5){
      // As the water folds, the reflection first goes out near the bite.
      // The returning glint crosses the upper left reflection a moment later.
      float lead=1.-smoothstep(-.045,.162,age);
      float late=smoothstep(1.27,2.32,t);
      float shield=pool(p.x-.034,.792);
      float still=.5+.5*sin(.91*t-.88*p.x);
      col*=mix(vec3(1.),vec3(.21,.42,.546),lead*(.72+.28*shield));
      col*=1.-late*(.171+.138*still);
      col*=1.-.863*clamp(shadow.x,0.,1.);
      col+=vec3(.078,.826,.741)*(.42*shadow.y+.28*shadow.z)*(.38+.78*sky);
      col+=vec3(.527,1.,.956)*shadow.y*sq(sky)*.36;
      float across=pool(age-.488+.28*p.x-.253*(depth-.292),.252);
      col+=vec3(1.,.843,.523)*across*(.19*swept+.72*shine+.084*sky);
      col+=vec3(.206,.821,.94)*across*(.42*flick+.28*sq(sky));
      col+=vec3(.191,.902,.982)*edge*(.132+.46*crack);
    }
    return col;
  }
  vec3 eventAt(vec2 p){
    float horizon=-.348+.017*p.x;
    float deep=horizon-p.y;
    vec3 c=vec3(0.);
    if(deep<.061){
      c=highWater(p)+vec3(.144,.417,.547)*pool(deep,.121);
      float gleam=full*pulse(.83,.276)+royal*pulse(1.36,.269)*.59;
      c+=vec3(1.,.854,.52)*gleam*pool(p.y-.72+.19*p.x,.166)*
         (.21+.65*pool(p.x+.56-.86*(.78-p.y),.36));
    }
    if(royal*uRespond>.5&&deep<.061)c=bounceLight(p,c);
    if(deep>-.018){
      vec3 w=surface(p,max(.0,deep));
      c=mix(c,w,smoothstep(-.018,.061,deep));
    }
    return c*(1.-.93*smoothstep(.673,1.,-p.y));
  }
`,ls=`
  vec3 followSpot(vec2 p,vec2 lamp,vec2 aim,float width,vec3 color,float power,float mist){
    vec2 q=(p-lamp)*vec2(asp,1.);
    vec2 axis=(aim-lamp)*vec2(asp,1.);
    float range=length(axis);
    vec2 dir=axis/max(.01,range);
    float d=dot(q,dir);
    float s=dir.x*q.y-dir.y*q.x;
    float r=length(q);
    float rad=width*(.155+1.54*max(0.,d));
    float scatter=pool(s,rad)*smoothstep(-.021,.047,d)*(1.-smoothstep(range-.11,range+.016,d));
    float sidelobe=pool(s,2.33*rad)*smoothstep(-.032,.071,d)*exp(-3.54*max(0.,d));
    float source=pool(r,width*.144)*2.9+pool(r,width*.284)*1.54+exp(-23.*r)*.72;
    float lampGlow=exp(-7.83*r);
    float ray=noise(vec2(s/max(rad,.014)*3.3,2.1+.148*t));
    vec3 c=color*(lampGlow*.42+sidelobe*.5+scatter*(.117+mist*(1.14+.98*ray))*exp(-.71*d));
    c+=mix(color,vec3(1.),.68)*source;
    c+=color*pool(q.y,.0104)*pool(q.x,.086)*.29;
    c+=color*pool(r,.073)*.26;
    if(p.y<-.322){
      float nearD=aim.y-p.y;
      float floorX=(p.x-aim.x)*asp;
      float fleck=mist;
      float h=floorX+.35*nearD*axis.x+.009*(fleck-.5);
      float under=pool(nearD,.075)*pool(floorX,width*range);
      float streak=pool(h,width*(.65+.75*abs(nearD)))*pool(nearD-.088,.242)*smoothstep(-.049,.093,nearD);
      c+=color*(under*.58+streak*(.51+.16*fleck))*(.6+.63*mist);
    }
    return power*c;
  }
`,ss=`
 uniform float uRespond;
 float lensTravel(float time){
   return sin(.874*time+.46+.41*sin(.65*time));
 }
 vec3 footfall(vec2 p,vec2 mark,float angle,float mist,float cue,float hold){
   float y=mark.y-p.y;
   if(y<-.152)return vec3(0.);
   float near=smoothstep(-.115,.36,y);
   float x=(p.x-mark.x)*asp/(.53+.89*near);
   float s=x+.17*y*angle;
   float brush=noise(vec2(6.3*s+.72*mist,y*35.7));
   float fibre=noise(vec2(s*22.6-2.68*y,.43*brush+4.52*y));
   float satin=noise(vec2(8.91*s+.224*fibre,105.9*y+brush));
   float weave=.49+.24*fibre+.16*brush+.23*satin;
   float distanceDown=y+.08*sq(s);
   float arrive=1.205+.96*distanceDown+.165*abs(s);
   float sweep=pulse(arrive,.134);
   float shine=pool(s,.313)*pool(distanceDown-.066,.219)*weave;
   float reflected=pool(s+.016*(fibre-.5),.036+.044*near)*pool(y-.093,.178);
   float imprint=pool(distanceDown,.043+.031*brush)*pool(s,.274);
   float echo=hold*sq(.5+.5*lensTravel(t-.49-1.27*y))*pool(s,.185);
   float flash=.97*sweep+.39*cue+.27*echo;
   vec3 light=vec3(1.,.774,.435)*shine*(.14+.73*sweep+.39*echo);
   light+=vec3(1.,.896,.713)*(reflected*weave*(.17+.52*flash)+imprint*(.16+.76*flash));
   light+=vec3(.84,.469,.64)*(.61*shine*flash+.14*imprint);
   float edge=pool(distanceDown+.037*brush,.017+.021*fibre)*pool(s,.362);
   light+=vec3(1.,.848,.671)*edge*(.31+.78*sweep)*sq(satin);
   return light*smoothstep(-.152,-.032,y);
 }

 vec3 entrance(vec2 p,float vapor,float eddy,float mist,float floorY){
   float x=p.x,y=p.y;
   vec3 rose=vec3(1.,.141,.443),blue=vec3(.119,.47,1.),pearl=vec3(1.,.812,.533);
   float hold=smoothstep(1.94,3.53,t);
   float l=smoothstep(.139,.811,t);
   float r=smoothstep(.335,.975,t);
   float lock=smoothstep(.84,1.196,t);
   float blackout=pulse(.915,.124);
   float cue=pulse(1.187,.168);
   float open=smoothstep(.8,1.257,t);
   float settled=lensTravel(t)*hold;
   float roll=lensTravel(t-.427)*hold;
   float canopy=pool(y-.672-.128*x*x,.128);
   float wings=pool(abs(x)-.927,.162)*pool(y+.048,.684);
   vec3 side=mix(rose,blue,smoothstep(-.7,.7,x));
   vec3 c=vec3(.004,.005,.021)+side*(.047+.148*open)*vapor;
   // A few camera lenses find focus in the darkness. The two heads
   // search beyond the sides before turning back towards the card.
   float seat=canopy+.56*wings;
   float press=cameras(p,0.)+.38*cameras(p,1.);
   c+=mix(side,vec3(.87,.837,1.),.51)*press*seat*(.64+.41*open);
   float left=-2.41+2.159*l+1.19*pulse(.507,.157)+.419*settled;
   float right=2.315-2.056*r-1.157*pulse(.716,.142)+.374*roll;
   vec3 lamps=followSpot(p,vec2(-.727,.809),vec2(left,-.559),
     .116-.052*l+.01*settled,rose,smoothstep(.176,.342,t)*(.58+1.09*pulse(.523,.172)+.21*settled),vapor);
   lamps+=followSpot(p,vec2(.698,.767),vec2(right,-.589),.132-.061*r-.009*roll,
     blue,smoothstep(.337,.556,t)*(.619+1.131*pulse(.732,.135)-.238*roll),vapor);
   c+=lamps*(1.-.801*blackout-.258*cue);
   vec2 mark=vec2(mix(-1.44,-.026,lock)+.133*hold*sin(.592*t-.25),-.602);
   float power=smoothstep(.89,1.13,t)*(.683+1.33*cue+.15*roll);
   float iris=.161-.118*lock+.026*hold+.009*settled;
   c+=followSpot(p,vec2(.274,.861),mark,iris,pearl,power,vapor);
   // A bloom confined to the head. The audience and the front of the
   // stage receive it later, not at the instant of ignition.
   vec2 halo=(p-vec2(.274,.861))*vec2(asp,1.);
   c+=pearl*cue*(.61*pool(length(halo),.128)+.69*pool(halo.y,.005)*pool(halo.x,.29));
   float volley=pulse(1.402+.254*x,.218);
   float find=pool(x-.84*roll,.36);
   c+=frontRow(p,rose,pearl,blue);
   c+=side*seat*(.041+.68*volley+.294*find*hold)*(.23+mist);
   c+=vec3(.841,.782,.98)*canopy*press*hold*find*1.48;
   c+=vec3(.76,.673,1.)*canopy*volley*(.22+press);
   float spray=pulse(1.254+.084*x,.171)*pool(abs(x)-.923,.152)*pool(y+.559,.241);
   c+=side*(spray*1.184+wings*(.072+.188*open+.36*volley)*eddy);
   // Narrow the reflection as it approaches the light's footprint.
   float floorMask=smoothstep(.448,.586,-y);
   c*=1.-floorMask*(.32+.25*cue);
   c+=footfall(p,mark,.274-mark.x,mist,cue,hold)*open;
   c+=vec3(.19,.147,.412)*pool(y-floorY,.096)*(.157+.458*mist)*(.26+.92*open);
   return c*(1.-.96*smoothstep(.641,.982,-y));
 }
`,rs=ls+Ra+`
  float cameras(vec2 p,float depth){
    vec2 q=p*vec2(asp,1.);
    q=mat2(.94,.341,-.341,.94)*q;
    q*=9.74+5.7*depth;
    vec2 id=floor(q);
    float h=hash21(id+depth*8.);
    vec2 v=fract(q)-.5+vec2(hash21(id+1.),hash21(id+2.))*.41-.205;
    float r=length(v);
    float f=.5+.5*sin(t*(.93+1.12*h)+43.22*h+2.33*p.x);
    float wink=sq(sq(sq(sq(f))))*smoothstep(.55,.96,h);
    float arrival=pulse(.92+.37*h+.19*p.x,.116);
    float glint=(pool(r,.043+.108*h)+.127*pool(r-.118,.041))*(1.-smoothstep(.212,.289,r));
    return glint*(.26*h+1.17*wink+.94*arrival)*smoothstep(.49,.82,h);
  }
`+ss+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float slide=.21*t+.42*smoothstep(.18,1.63,t);
    vec2 air=vec2(x*asp,y);
    float eddy=fbm3(air*vec2(3.2,5.9)+vec2(.22*slide,-.13*slide));
    float mist=fbm3(air*vec2(7.8,6.1)+vec2(slide,3.1*eddy-.27*t));
    float floorY=-.446-.063*x*x;
    float stage=smoothstep(floorY-.037,floorY+.056,y);
    float vapor=mist*(.43+.83*eddy);
    if(uRespond*royal>.5)return entrance(p,vapor,eddy,mist,floorY);
    vec3 c=mix(vec3(.008,.009,.029),vec3(.037,.021,.088),stage);
    c+=mix(vec3(.28,.043,.139),vec3(.042,.114,.33),.5+.5*x)*vapor*(.36+.58*stage);
    float first=smoothstep(.054,.708,t);
    float second=smoothstep(.292,.933,t);
    float focus=smoothstep(.676,1.264,t);
    float hold=smoothstep(1.73,2.98,t);
    float aim=.037*hold*sin(.823*t+.6);
    float iris=.119-.048*first+.011*sin(.94*t)*hold;
    vec3 rose=vec3(1.,.174,.462),blue=vec3(.139,.516,1.),pearl=vec3(1.,.869,.557);
    // Each sweep starts out in the wings and settles on its own mark.
    c+=followSpot(p,vec2(-.727,.809),vec2(mix(-1.92,-.203,first)+aim,-.559),iris,
        rose,.33+.51*first+.69*pulse(.58,.194),vapor);
    if(full>.5){
      c+=followSpot(p,vec2(.698,.767),vec2(mix(2.05,.18,second)-aim,-.589),.137-.062*second,
          blue,(.81+.92*pulse(.887,.213))*smoothstep(.21,.41,t),vapor);
      float row=pool(y-.603-.115*x*x,.128)+.68*pool(y+.278-.257*x*x,.213);
      float glint=cameras(p,0.)+royal*.56*cameras(p,1.);
      c+=mix(rose,blue,smoothstep(-.6,.67,x))*row*(.84*glint+.124*mist);
      c+=vec3(.968,.91,1.)*glint*row*.38;
    }
    if(royal>.5){
      // Off-axis warm follow spot reaches the stage last. The nearer edge
      // lights catch in the lens only while the head passes the camera.
      float take=smoothstep(.597,.923,t);
      float stop=.47+1.12*pulse(1.207,.189)+.17*sin(1.06*t+.46);
      c+=followSpot(p,vec2(.274,.861),vec2(mix(-2.27,-.146,focus),-.619),.124-.052*focus,
            pearl,take*stop,vapor);
      // The centre lamp lands, the wings fall back, then the press answers.
      float blackout=pulse(1.015,.118);
      c*=1.-.46*blackout;
      c+=frontRow(p,rose,pearl,blue);
      float volley=pulse(1.406+.242*x,.197);
      float call=pool(y-.637-.124*x*x,.125)*volley;
      float spray=pulse(1.244+.086*x,.152)*pool(abs(x)-.931,.133)*pool(y+.558,.22);
      c+=mix(rose,blue,.5+.5*x)*(.46*call*(.22+mist)+spray*1.12);
      float catwalk=pool(y+.63+.063*sq(x),.115);
      float highlight=pool(x-.319*(y+.6),.258)*pulse(1.346,.248);
      c+=pearl*catwalk*(.87*highlight+.39*volley)*(.36+vapor);
      float audience=pool(abs(x)-.936,.188)*pool(y+.103,.69);
      c+=mix(rose,blue,.5+.5*x)*audience*(.243+.74*pulse(1.22+.13*x,.28))*eddy;
    }
    // Focus rolls through suspended dust. Glints become visible in
    // the beam only and lose definition as the lens tracks past.
    if(full>.5&&y>.32){
      float column=pool(x+.727-.42*(.81-y),.143)+pool(x-.698+.41*(.77-y),.18);
      float motes=cameras(p+vec2(.031*sin(.58*t),.043*t),.58);
      c+=vec3(.93,.816,.983)*column*motes*.48*smoothstep(.32,.61,y);
    }
    c+=vec3(.193,.138,.402)*pool(y-floorY,.104)*(.29+.43*mist)*full;
    return c*(1.-.93*smoothstep(.609,.968,-y));
  }
`;function is(t,e,o,a){const l=[],s=[],i=[];let r=0;for(const f of[1,0,2])for(const{part:n,side:p,along:u,across:v}of e){if(f===1&&n!==0||f===2&&n===0)continue;f===1&&(r+=u*v*6);const d=l.length/3;for(let m=0;m<=u;m++)for(let k=0;k<=v;k++){const w=d+m*(v+1)+k;l.push(m/u,2*k/v-1,p),s.push(f===0?0:1,n),m<u&&k<v&&i.push(w,w+v+1,w+1,w+1,w+v+1,w+v+2)}}const c=new Q;c.setAttribute("position",new H(l,3)),c.setAttribute("costume",new H(s,2)),c.setIndex(i),c.userData.soloStart=r;const h=new V({uniforms:t,transparent:!0,depthWrite:!1,side:re,vertexShader:o,fragmentShader:a});h.forceSinglePass=!0;const y=new Y(c,h);return y.frustumCulled=!1,y}const cs=`
 vec3 foldedBand(vec3 spine,vec3 tangent,float v,float width,float twist,float pleat,out vec3 normal){
   vec3 T=tangent*inversesqrt(max(dot(tangent,tangent),1.e-8));
   vec3 side=vec3(-T.y,T.x,0.);
   side*=inversesqrt(max(dot(side,side),1.e-8));
   vec3 binormal=cross(T,side);
   vec3 W=side*cos(twist)+binormal*sin(twist);
   vec3 N=binormal*cos(twist)-side*sin(twist);
   float bend=.25*v*v+.115*sin(4.3*v+pleat)+.043*sin(7.1*v-.85*pleat);
   float slope=.5*v+.115*5.54*cos(4.3*v+pleat)+.043*5.946*cos(7.1*v-.85*pleat);
   normal=N-W*slope;
   return spine+width*(v*W+bend*N);
 }
 vec3 bezier(vec3 A,vec3 B,vec3 C,vec3 D,float a,out vec3 tangent){
   vec3 m=mix(B,C,a);
   vec3 l=mix(mix(A,B,a),m,a),r=mix(m,mix(C,D,a),a);
   tangent=r-l;
   return mix(l,r,a);
 }
`,ns=`
 vec3 satin(vec3 world,vec3 dye,vec3 thread,float u,float v,float glow,float grain,vec3 clothNormal){
   vec3 n=cross(dFdx(world),dFdy(world));
   n*=inversesqrt(max(1.e-22,dot(n,n)));
   if(dot(clothNormal,clothNormal)>.0001)n=normalize(clothNormal);
   n*=n.z<0.?-1.:1.;
   float light=max(.0,dot(n,vec3(-.39,.56,.73)));
   float back=max(.0,dot(n,vec3(.65,-.31,.69)));
   float rim=1.-abs(n.z);
   float stripe=sin(4.96*v+grain+.47*sin(9.*u+grain*.41));
   float peak=pow(max(.0001,dot(n,vec3(-.24,.32,.9165))),14.);
   float softness=clamp(fwidth(v),.018,.20);
   float braid=1.-smoothstep(.018,.02+softness,abs(abs(v)-.825));
   float edge=smoothstep(.92-softness*.33,.985,abs(v));
   vec3 cream=mix(thread,vec3(1.,.978,.95),.46);
   vec3 base=dye*(.203+.50*light+.117*stripe+.165*back+.41*glow);
   vec3 sheen=cream*(.36*peak+.21*rim+.05*back+.115*light*stripe*stripe+.11*glow);
   vec3 piping=thread*(.34+.42*light+.20*stripe+.59*glow)+.27*peak;
   return mix(base+sheen,piping,min(1.,.97*edge+.81*braid));
 }
`,ct=ne+`
 uniform float uPair;
 uniform vec4 uDemo,uStudy,uRecall,uOne,uTwo,uCross;
 vec4 wrist(float k){return mix(uDemo,uRecall,k);}
 vec4 pose(float k){return mix(uOne,uTwo,k);}
 float since(float k){return max(0.,t-.355*k);}
 float openAt(float k){return smoothstep(.012,.365,since(k));}
 float passAt(float k){return mix(uCross.x,uCross.y,k);}
 float liftAt(float k){float p=passAt(k);return 4.*p*(1.-p);}
 float direction(float k){return (2.*k-1.)*(1.-2.*passAt(k));}
 float lead(float k){return mix(1.-k,k,uCross.y);}
 float settle(){return smoothstep(2.85,4.36,t);}
 float tilt(float k){
   vec4 m=pose(k),h=wrist(k);
   return .59*m.x+.49*h.x-.25*direction(k)+.114*sin(1.81*since(k)+2.*k)
     +(2.*k-1.)*.35*liftAt(k);
 }
 float accent(float k){
   vec4 m=pose(k);
   return openAt(k)*(.34+.32*lead(k)+.59*abs(m.w)+.45*wrist(k).z+.58*liftAt(k));
 }
 float ceiling(){return clamp(uCrest.y,.48,.80);}
 vec2 anchor(float k){
   float s=direction(k),rise=liftAt(k);
   vec4 m=pose(k),h=wrist(k);
   float a=since(k);
   float sway=.069*sin(a*1.21+k*2.7)+.037*cos(a*.757+k);
   float x=s*(.391+.123*settle()+sway)+.156*m.x+.115*h.x;
   float y=.455+.105*m.y+.071*h.y+.074*sin(a*1.89+k*4.35)
      +rise*mix(-.254,.317,k)-.166*(1.-openAt(k));
   // Separate the two arcs before they meet, including in the quiet reply.
   float crossing=smoothstep(.08,.58,liftAt(0.)*liftAt(1.));
   float h0=mix(clamp(y,.259,.602+.114*rise),mix(.267,.738,k),crossing);
   return vec2(asp*clamp(x,-.713,.713)+.12*uCrest.x,mix(ceiling(),.985,h0));
 }
 vec3 hue(float k){
   return mix(vec3(1.,.066,.157),vec3(.035,.389,1.),k);
 }
 vec3 lining(float k){
   return mix(vec3(1.,.687,.288),vec3(.32,1.,.956),k);
 }
 // An arc of warmth travels out to the hem. Later gestures have a smaller
 // radius and a longer hold. Keep moving the air during the rests.
 float impulse(float k,float u){
   float d=since(k)-u*.91;
   float n=mod(max(0.,t-3.3),mix(10.62,8.46,royal));
   float p=mix(4.23+.353*(1.-k),.355*k,1.-royal);
   float first=(d-.318)*3.83;
   float echo=(t-1.71-.353*(1.-k)-.94*u)*3.49;
   float drift=(n-p-.56-.98*u)*2.48;
   float bow=(n-.355*k-.59-.87*u)*2.67;
   return exp(-first*first)+royal*exp(-echo*echo)+smoothstep(.0,.19,n)
      *(.51*exp(-drift*drift)+royal*.40*exp(-bow*bow));
 }
`,fs=ct+`
 vec3 velvet(vec2 q,float k,float grain){
   vec2 c=anchor(k),d=q-c;
   vec4 m=pose(k);
   vec3 tone=hue(k),thread=lining(k);
   float key=accent(k),glide=liftAt(k);
   float s=(2.*k-1.)*(1.-2.*uCross.z);
   float floorY=clamp(-uLip.y,.34,.69);
   float depth=clamp((c.y-q.y)*.68,0.,1.);
   float bend=mix(c.x,asp*s*.96,smoothstep(.0,.45,depth));
   float shine=pool(q.x-bend-.063*m.x-.04*uStudy.x,.112+.126*depth);
   float flare=pool(length(d),.22);
   float drift=pool(d.x+d.y*(.49*s+.27*m.x),.072+.14*abs(d.y));
   vec3 light=tone*(.49*flare+.32*shine+.18*drift)*(.35+.80*grain);
   if(q.y<-.12){
     float fold=(-q.y-floorY);
     float wave=impulse(k,.91)+.53*uStudy.z;
     float x=q.x+.072*sin(7.*q.x+.71*t+1.3*k)-.055*uStudy.x;
     float ribbon=pool(fold-.125-.10*sin(6.*x+k*2.+.97*t),.19);
     float sweep=pool(x-s*.24,.244+.19*royal);
     // The returning fold catches a different patch of light on each side.
     float glint=pool(fold-.101-.039*sin(7.*x+3.37*k),.081);
     light+=thread*.60*glint*royal*wave*pool(x+s*(.29-.20*wave),.22);
     vec3 refl=mix(tone,thread,.25+.20*wave);
     light+=refl*(.21+.39*royal+.49*wave)*ribbon*sweep*(.41+grain);
   }
   light+=mix(thread,tone,.38)*(.37+.48*glide)*pool(length(d),.142);
   return light*key;
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float g=fbm3(q*vec2(3.8,4.6)+vec2(.071*t,-.086*t));
   vec3 ink=vec3(.012,.006,.033)+vec3(.134,.043,.161)*sq(g);
   vec3 c=velvet(q,0.,g);
   if(full>.5||uPair>.5)c+=velvet(q,1.,g);
   else c+=vec3(.73,.31,.105)*pulse(.812,.225)*pool(length(q-anchor(1.)),.093);
   float meeting=liftAt(0.)*liftAt(1.);
   c+=vec3(1.,.67,.37)*meeting*pool(length(q-vec2(0.,anchor(0.).y)),.232);
   return ink+c*uFront*(1.-smoothstep(.80,1.049,abs(p.y)));
 }
`,Po=`
 precision highp float;
 uniform float t,asp,full,royal,uOpen,uStrength;
 varying vec3 world,clothNormal;
 varying vec4 hem;
 varying vec4 shade;
`,ps=Po+ct+cs+`
 attribute vec2 costume;
 // One uninterrupted strip from the knot, down the flank, then under
 // the print. Its bends share a tangent. The far end follows last.
 vec3 train(float u,float v,float k,vec2 knot,float wave){
   float a=since(k);
   float s=2.*k-1.;
   float flank=s*(1.-2.*uCross.z),end=s*(1.-2.*uCross.w);
   float drift=sin(1.54*a+3.37*k),breeze=cos(.91*a+.76*k);
   float room=clamp(-uLip.y,.34,.69);
   vec4 hand=wrist(k);
   float low=-room-.094+.048*drift+.034*hand.y;
   float echo=settle()*(1.-.80*liftAt(k));
   float x=asp*flank*(.881+.085*breeze);
   vec3 A=vec3(knot,-.018);
   vec3 B=vec3(knot.x+asp*direction(k)*.45,knot.y+.09*drift+.087,-.114);
   vec3 C=vec3(x+asp*flank*.27,knot.y-.087,-.005);
   vec3 D=vec3(x,.169+.091*breeze,.042);
   vec3 E=vec3(x*1.34+.06*hand.x,low+.098,-.02);
   vec3 F=vec3(asp*end*(.47+.19*drift),low,-.074);
   // A pass lifts one tip and drops the other instead of stretching
   // both through the same flat fold at the centre of the frame.
   float toss=1.-end*end;
   F.x+=.122*s*toss;
   F.y+=.060*s*toss;
   float reach=.087+(.46-.193*echo)*royal+.13*drift+.21*wave;
   vec3 H=vec3(asp*end*(.128-.72*reach)+.08*hand.x,low-.113+.057*breeze+.124*k,.032);
   vec3 J=vec3(asp*(-end)*(.31+(.62-.26*echo)*royal+.14*drift),low+.067+.116*drift+.076*hand.y,.02);
   J.x-=s*toss*.24;
   H.x-=s*toss*.139;
   H.y-=s*toss*.113;
   vec3 T,p;
   if(u<.34)p=bezier(A,B,C,D,u/.34,T);
   else if(u<.68)p=bezier(D,2.*D-C,E,F,(u-.34)/.34,T);
   else p=bezier(F,2.*F-E,H,J,(u-.68)/.32,T);
   float curl=13.9*u-2.84*a+.77*k;
   float twist=1.27*sin(curl+.78*drift)+.40*sin(27.4*u-1.84*a)+.75*wave;
   float lift=smoothstep(.07,.24,u);
   p.x+=lift*(.046*sin(11.8*u-2.4*a+2.1*k)+.024*hand.x);
   p.y+=lift*(.056*sin(15.*u-2.59*a+1.46*k)+.067*wave);
   float width=(.026+.046*lift+.031*wave+.023*royal)*smoothstep(0.,.095,u);
   width*=.63+.19*lead(k)+.16*full+.10*royal-.193*echo;
   width*=mix(1.,1.-smoothstep(.48,.737,u),full-royal);
   width*=1.-smoothstep(.81,1.065,u)*.89;
   return foldedBand(p,T,v,width,twist,curl+1.24*v,clothNormal);
 }
 vec3 tie(float u,float v,float s,float k,float part){
   float a=since(k);
   vec4 m=pose(k),hand=wrist(k);
   float fold=.114+.49*m.z+.21*hand.z+.078*sin(3.35*a-1.71*u+2.3*k);
   vec3 q;
   if(part<1.5){
     float r=3.14159265*u;
     float arc=sin(r);
     float h=.093+.292*arc;
     float reach=(.91+.10*v-.104*v*v)*arc;
     q=vec3(s*(.04+reach),arc*(.213+.08*s)+v*h,
           -.446*sin(2.*r)*arc+.106*v*v+.055*sin(v*6.+r));
     float angle=fold*(1.24+.204*s)+.10*sin(a*1.96-r);
     q.xz=mat2(cos(angle),s*sin(angle),-s*sin(angle),cos(angle))*q.xz;
     q.y+=.212*arc*fold+.095*sin(2.*r)*arc;
   }else if(part<2.5){
     float d=u*(.907+.112*s-.185*(1.-abs(v)));
     float w=sin(4.51*u-a*3.14+s+.75*k);
     q=vec3(s*(.02+d*(.524+.152*w))+d*(.43*m.x+.21*hand.x)+v*(.106+.117*d),
         -.05-d*(.715+.154*w)+.102*v*s,-.122+.243*d*w+.106*v*v);
   }else{
     float b=2.*u-1.;
     q=vec3(.166*b*(1.-.131*v*v),.191*v*(1.-.116*b*b),.257-.137*(b*b+v*v));
   }
   float cs=cos(tilt(k)),sn=sin(tilt(k));
   q.xy=mat2(cs,sn,-sn,cs)*q.xy;
   float size=min(.36*asp,.425*(.999-ceiling()));
   size*=(.56+.188*lead(k)+.156*royal+.137*abs(m.w))*(.49+.51*openAt(k));
   size*=1.+.176*k*uPair*(1.-full);
   size*=1.-.302*liftAt(k);
   size=min(size,.89*(.977-anchor(k).y));
   size=min(size,1.058*(anchor(k).y-ceiling()));
   size*=1.-.157*settle();
   return q*size;
 }
 void main(){
   float k=costume.x,part=costume.y;
   float u=position.x,v=position.y;
   float wave=impulse(k,part<.5?u:0.);
   vec2 knot=anchor(k);
   vec3 p;
   clothNormal=vec3(0.);
   float reveal=openAt(k);
   if(part<.5){
     p=train(u,v,k,knot,wave);
     float progress=(since(k)-.067)*mix(1.48,1.28,k);
     reveal*=smoothstep(u-.14,u+.12,progress);
     reveal*=mix(1.-smoothstep(.12,.46-.148*uPair,u),1.,full);
     reveal*=mix(1.,1.-smoothstep(.44,.713,u),full-royal);
   }else p=vec3(knot,0.)+tie(u,v,position.z,k,part);
   world=p;
   hem=vec4(u,v,part,k);
   shade=vec4(reveal,accent(k),wave,lead(k));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xy/vec2(asp,1.)/2.16,p.z,1.);
 }
`,hs=Po+ns+`
 uniform float uFront;
 void main(){
   float u=hem.x,v=hem.y,part=hem.z,k=hem.w;
   vec3 dye=mix(vec3(.988,.036,.117),vec3(.013,.362,.957),k);
   vec3 thread=mix(vec3(1.,.659,.213),vec3(.341,.978,.959),k);
   float wave=shade.z;
   float grain=sin(t*.94+u*8.3+1.7*k)+u*(part<.5?18.:3.17)-.94*t;
   vec3 c=satin(world,dye,thread,u,v,.23*shade.y+.75*wave,grain,clothNormal);
   if(part>2.5)c=mix(thread,vec3(1.,.927,.71),.24)*(.79+.28*cos(v*6.3)+.13*shade.y);
   float trailing=1.-smoothstep(.86,1.,u);
   float weight=part<.5?(.52+.17*royal+.16*shade.w+.19*wave)*trailing:.99;
   if(part<.5)weight*=1.-smoothstep(.786,.969,abs(world.y));
   float alpha=uFront*uOpen*shade.x*min(1.,weight);
   float key=part<.5?.78+.14*royal:.99;
   float peak=max(c.r,max(c.g,c.b));
   gl_FragColor=vec4(key*c/(1.+.55*max(0.,peak-.92)),alpha);
 }
`,us=ct+`
 void main(){
   float i=floor(scatter.w*27.);
   float k=mod(i,2.)*max(full,uPair);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float f=i<9.?fract(b+.156*t*(.76+.4*c)):clamp((since(k)-.19-.29*a)/1.64,0.,1.);
   vec2 point=anchor(k)+vec2((b-.5)*(.26+f*.35),-.214*f+.09*c+.045*sin(4.5*f+6.28*b));
   float size=.005+.012*a*a;
   float amp=uFront*sq(sin(3.14159*f))*accent(k);
   if(i>14.&&royal>.5){
     float j=clamp((t-1.41-.19*a-.205*(1.-k))/.74,0.,1.);
     float s=2.*k-1.;
     point=vec2(asp*s*(.78+.16*sin(j*3.2)+.31*(c-.5)),
                .58-1.352*j+.12*sin(3.14*j)+.154*b);
     size*=1.31;
     amp=uFront*sq(sin(3.14159*j))*.96;
   }
   place(point/vec2(asp,1.),size*vec2(.64,1.44),3.*b+f,vec4(mix(lining(k),vec3(1.),.36),amp));
 }
`;function vs(t){const e=is(t,[{part:0,side:0,along:88,across:10},{part:2,side:-1,along:12,across:6},{part:2,side:1,along:12,across:6},{part:1,side:-1,along:22,across:10},{part:1,side:1,along:22,across:10},{part:3,side:0,along:9,across:8}],ps,hs);return[C(27,t,us,Re),e]}const nt=ne+At+`
 const float throwAt=.216;
 const float flightTime=1.226;
 const float caught=throwAt+flightTime;
 float panHeight(float f){return heightAt(clamp(f,0.,1.),4.,4.);}
 float loft(float age){return panHeight((age-throwAt)/flightTime);}
 float releaseAt(float age){return smoothstep(.025,.245,age);}
 float sear(float age){return exp(-sq((age-caught)/.112));}
 vec2 panLip(){
   // The printed handle is inside the card. Keep some flame visible on
   // the outer side of the silhouette, even on the narrowest phone.
   return vec2(clamp(uLip.x-.023,-.904*asp,-.689*asp),clamp(uLip.y,.124,.349));
 }
 vec2 hearth(float h){
   vec2 lip=panLip();
   float roof=clamp(uCrest.y+.187,.76,.823);
   float x=mix(lip.x,-.42*asp,smoothstep(.486,1.147,h));
   return vec2(x,mix(lip.y,roof,h));
 }
 // A little second lick of flame follows the catch. Bellows on a much
 // slower cycle feed the coals in inspection without replaying the throw.
 float draught(float age){
   return .5+.24*sin(age*1.31)+.16*sin(age*2.31+.92)+.1*cos(.71*age-.55);
 }
`,To=nt+Te+Fe+`
 const vec3 iron=vec3(.427,.044,.019);
 const vec3 rust=vec3(.836,.066,.006);
 const vec3 warm=vec3(1.,.472,.052);
 const vec3 hot=vec3(1.,.919,.541);
 vec3 flame(vec2 q,float air){
   vec2 lip=panLip();
   float up=loft(t), height=hearth(1.).y-lip.y;
   float h=(q.y-lip.y)/height;
   float hit=full*sear(t);
   float after=pulse(caught+.29,.23);
   float time=exhaust(t,.295)+.24*smoothstep(caught,caught+.56,t);
   float calm=full*smoothstep(1.79,2.65,t);
   float lift=full*up+(1.-full)*.35;
   float slow=draught(t-1.12*h);
   float core=releaseAt(t)*(1.-smoothstep(caught-.08,caught+.08,t));
   float rebound=royal*after+.26*calm;
   float reach=smoothstep(-.127,.25,h);
   vec2 peak=hearth(clamp(h,0.,1.1));
   float bend=.074*sin(time*2.71-5.56*h)+.044*sin(7.2*h-time-.47);
   float x=q.x-peak.x-reach*(.009+bend*(.38+.644*up)+.072*royal*up);
   float width=.054+.113*reach+.06*lift;
   float jet=x/width;
   vec4 e=eddies(jet*.349,h*.631,time*.46,.18);
   float fold=2.36*e.w+.18*sin(5.17*h+5.3*e.y);
   float tooth=.26*(e.y-.442)+.41*(e.x-.51);
   float tip=pool(h-lift-tooth,.21+.089*royal);
   float fuel=core*(tip*1.12+.534*(1.-smoothstep(lift-.28,lift+.28,h-tooth)));
   fuel+=rebound*pool(h-.332-.28*after-tooth,.383);
   fuel+=calm*(.21+.54*slow)*pool(h-.63-.368*slow-tooth,.37);
   float shape=pool(fold,.93);
   float sheet=pool(fold-.41*e.y,.164+.17*e.x);
   float rim=pool(fold+.268-.66*e.y,.083+.071*e.z)*(.21+.984*e.z);
   float spark=pool(fold+.37,.1+.33*e.x);
   vec3 edge=rust*(.65*shape+.52*sheet)+warm*(.323*shape+.54*spark);
   edge+=hot*(.26*sheet+.42*rim)*(.12+e.z+.38*tip);
   // The weight falls; gas continues to curl upwards behind it.
   float smoke=smoothstep(.03,.63,h)*(1.-smoothstep(.84,1.38,h-.64*tooth));
   float sustain=full*(.81*pulse(1.152,.479)+.38*calm*(.42+.83*slow));
   vec3 c=edge*fuel*(.411+.816*e.x);
   float wick=pool(fold+.239+.164*sin(17.*h+time),.129+.086*e.y);
   float ribbon=pool(fold-.176-.3*e.z,.083+.193*e.y);
   vec3 gold=vec3(1.,.657,.138);
   c+=fuel*(wick*gold*(.048+2.02*e.z)+ribbon*(warm+hot*.813)*(.19+.98*e.y));
   c+=smoke*sustain*(rust*shape*(.37+e.x)+warm*(.349*spark+.287*sheet+.312*rim));
   c+=iron*(.33*air+e.x)*pool(jet,.97)*(.64*calm+.75*core+.7*hit);
   return c*smoothstep(-.195,.025,h);
 }
 vec3 flareOver(vec2 q,float air){
   // Heat peels off at the apex and rolls downwind in a slower sheet.
   float x=(q.x+.34*asp)/asp;
   float wind=exhaust(t,.36);
   float f=t-.815-.317*x;
   float impulse=royal*pool(f,.341);
   float second=royal*pool(f-.98,.471);
   float breath=smoothstep(1.87,2.91,t)*full;
   float gust=draught(t-x*.93);
   float heat=impulse+.57*second+breath*(.11+.36*gust);
   float h=q.y-.763+.111*x*x-.06*x;
   vec2 v=vec2(x*1.46-wind*.71,h*6.34);
   float fold=fbm3(v+air*.86);
   float lace=fbm3(v*2.47+vec2(fold*2.9,-.846*wind));
   float d=h+.308*(fold-.49)+.131*(lace-.51);
   float cover=pool(x-.31,.783)*smoothstep(.376,.628,q.y);
   float curl=pool(d,.102)*(.53+fold);
   float tongue=pool(d-.049*(lace-.34),.026)*(.113+1.37*sq(lace));
   vec3 c=rust*curl*(.29+.773*lace)+warm*(.116*curl+.974*tongue)+hot*.241*tongue;
   float crown=pool(d-.049*lace,.015+.028*fold)*(.18+1.31*sq(lace));
   c+=crown*(warm+.656*hot)*(1.4*impulse+.837*breath+.534*second);
   return c*heat*cover;
 }
 vec3 catchLight(vec2 q,float air){
   vec2 d=q-panLip();
   float hit=full*sear(t),bow=royal*pulse(caught+.185,.224);
   float idle=full*smoothstep(1.74,2.52,t);
   float hotSpot=.24+.47*pulse(.206,.167)+1.34*hit+.28*bow+idle*(.18+.374*draught(t));
   float spread=.076+.151*hit;
   float b=d.y-.374*d.x+.84*sq(d.x);
   float tip=pool(b,.014+.03*hit)*pool(d.x,spread);
   vec3 c=hotSpot*(hot*tip+warm*.85*pool(b,.051)*pool(d.x,spread));
   c+=rust*pool(length(d),.14+.116*hit)*(.47*hotSpot+.44*bow);
   // The same impact runs down the left edge to the underside of the pan.
   float down=clamp(-d.y/.836,0.,1.);
   float follow=full*pulse(caught+.221*down,.158+.067*down);
   float patina=pool(d.x+.03*sin(6.*d.y+air*2.4),.027+.036*air);
   float roll=pool(d.y+.367,.523);
   c+=roll*patina*(rust+.41*warm)*(.33+air)*(.97*follow+.12+.341*idle*draught(t+down));
   return c;
 }
 vec3 stove(vec2 q,float air){
   // Look up through a row of paired gas flames. A copper lip catches
   // their cold inner edge and the warmer reflection of the landing.
   float x=q.x/asp;
   float t0=t-.17*(x+1.);
   float echo=pulse(caught+.19+.151*(x+.91),.225)*full;
   float airIn=draught(t0);
   float load=.422+.267*airIn+.325*pulse(.216,.192)+.326*echo;
   float floorY=-.648-.117*smoothstep(.67,.809,uCrest.y)+.118*x*x+.026*x;
   float h=q.y-floorY;
   float copper=pool(h-.091,.012)*(.21+.63*air);
   float glow=pool(h-.088,.069);
   float spec=pool(x+.683-.32*sin(t*.647),.146);
   float bronze=.229+.458*spec+.781*echo;
   vec3 c=(warm*(glow*.37+copper)+hot*copper*.294)*bronze;
   c+=iron*pool(h-.156,.149)*(.47+airIn)*(.341+1.99*echo);
   float f=fbm3(vec2(q.x*10.4-1.7*air,h*7.11-t*1.939));
   float drift=(.008+.079*max(h,0.))*sin(7.3*t+11.*x);
   float u=x+.29*h+.054*(f-.5)+drift;
   float jets=sq(.5+.5*cos(36.*u+.543*sin(6.3*x)));
   float flameH=load*(.045+.117*f+.078*jets)*(.74+.472*air);
   float flame=pool(h-.44*flameH,.44*flameH)*jets;
   float base=pool(h-.006,.021+.014*air)*(.26+.51*jets);
   float burn=royal*(.62+.645*echo);
   float inner=pool(h-.43*flameH,.28*flameH)*jets;
   float lip=pool(h-.082,.004+.009*f)*(.36+.85*spec+.54*echo);
   c+=vec3(.237,.462,.997)*burn*inner*sq(.371+f);
   c+=vec3(.973,.45,.185)*lip*(.43+f+spec)*full;
   c+=vec3(.094,.309,.975)*pool(h+.006,.008)*(.33+jets)*burn;
   c+=burn*(vec3(.076,.189,1.)*(flame+.87*base)+vec3(.36,.798,1.)*base*(.38+.74*jets));
   c+=burn*vec3(.048,.144,.54)*pool(h,.103)*(.53+.75*f);
   c+=.758*echo*rust*pool(h-.139+.14*(air-.52),.071)*(.35+f);
   return c*pool(x,.987);
 }
`,Wr=To+` vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float air=fbm3(q*vec2(4.36,3.72)+vec2(.151,-.204)*t);
   vec3 c=vec3(.021,.007,.014)+vec3(.103,.039,.034)*sq(air);
   float back=full*sq(air)*(.41+.62*pulse(.874,.385)+.58*sear(t));
   c+=iron*back*pool(q.y-.47,.535);
   float show=uFront;
   if(q.y>.356)c+=show*flareOver(q,air);
   if(q.y>-.028&&p.x<.53)c+=show*flame(q,air)*(1.-smoothstep(.26,.53,p.x));
   c+=show*catchLight(q,air);
   if(p.y<-.14)c+=show*stove(q,air)*smoothstep(.14,.38,-p.y);
   return c*(1.-smoothstep(.84,1.035,abs(p.y)));
 }
`,ds=nt+`
 void main(){
   float i=floor(scatter.w*48.);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   bool idle=i<12.;
   bool kick=i>=30.;
   float begin=kick?caught+.095*a:throwAt+.118*b;
   float f=idle?fract(a+t*(.187+.114*c)):clamp((t-begin)/(kick?.73+.41*c:flightTime-.148*b+.085*c),0.,1.);
   float h=kick?heightAt(f,2.04,2.31):panHeight(f);
   float arch=h*(.759+.354*c);
   vec2 point=hearth(arch);
   point.x+=arch*(.391*(a-.411)+.043*sin(5.*f+5.9*b));
   if(kick)point.x+=f*(.75*b-.094);
   if(idle){
     point=hearth(.012+f*(.377+.683*full));
     point+=vec2(.04*sin(6.2*f+5.8*c)+f*(.521*b-.103)*full,.02*(c-.5));
   }
   float age=sin(3.14159*f);
   float glow=idle?.33+.458*draught(t+a):1.07;
   float strength=idle?sq(age):smoothstep(.006,.139,f)*(1.-smoothstep(.81,1.,f));
   float size=(idle?.006:kick?.009:.012)+.013*sq(b);
   float angle=kick?-b*1.74:.243*age+(b-.518)*1.27+(f-.5)*1.19;
   float lengthen=idle?1.34:1.51+1.074*abs(2.*f-1.);
   vec3 tintA=mix(vec3(1.,.202,.009),vec3(1.,.783,.357),a*a);
   place(point/vec2(asp,1.),size*vec2(.79,lengthen),angle,vec4(tintA,glow*strength*uFront));
 }
`,ms=`
 void main(){
   float l=dot(corner,corner);
   float glow=exp(-3.65*l);
   float edge=exp(-11.3*l);
   float core=exp(-26.*l);
   gl_FragColor=vec4(tint.rgb+vec3(.07,.42,.53)*core,tint.a*(.48*glow+.83*edge+.17*core));
 }
`;function Dr(t){return[C(48,t,ds,ms)]}const gs=`
 vec2 castPath(vec2 start,vec2 finish,float ceiling,float f){
   vec2 slope=sqrt(max(vec2(.0001),vec2(ceiling)-vec2(start.y,finish.y)));
   float lift=mix(slope.x,-slope.y,f);
   return vec2(mix(start.x,finish.x,f),ceiling-lift*lift);
 }
`,Fo=gs+`
 float restart(float age){
   return mod(max(0.,age-4.73),7.91);
 }
 float beatAt(float age,float cool){
   float start=throwAt+cool*.415;
   return (age-start)/mix(1.008+.218*full,1.402,cool);
 }
 vec2 flightAt(float f,float cool,float soft){
   vec2 start=panLip();
   float roof=clamp(uCrest.y,.49,.797);
   float apex=mix(roof,.984,.308+.163*full+.298*cool-.083*soft);
   vec2 target=vec2(asp*mix(-.317+.814*full-.127*soft,.922,cool),mix(roof-.157,panLip().y+.086,cool));
   return castPath(start,target,apex,clamp(f,.0,1.));
 }
 float secondCatch(){return throwAt+.415+1.402;}
 float simmer(float time){
   float age=restart(time);
   return smoothstep(.08,.441,age)*(1.-smoothstep(1.32,2.44,age));
 }
`,xs=To+Fo+`
 const vec3 cobalt=vec3(.098,.269,1.);
 const vec3 sky=vec3(.31,.814,1.);
 vec3 tossLight(vec2 q,float air,float cool){
   float soft=step(4.73,t);
   float age=mix(t,restart(t),soft);
   float f=beatAt(age,cool);
   float fire=smoothstep(-.031,.17,f)*(1.-smoothstep(.811,1.127,f));
   vec2 k=flightAt(f,cool,soft);
   float lose=mix(.66+.34*full,.463*royal,soft);
   vec3 light=mix(vec3(1.,.641,.124),sky,cool);
   vec2 d=q-k;
   float a=pool(length(d),.136-.026*soft);
   return light*(.49+a*.94)*a*fire*lose*(.49+air);
 }
 vec3 flank(vec2 q,float air){
   float x=q.x/asp;
   float y=q.y;
   float a=secondCatch();
   float lag=clamp((.362-y)*.431,-.049,.486);
   float answer=pulse(a+lag,.215+.14*lag);
   float late=pool(restart(t)-a-lag,.287)*.558;
   float quiet=smoothstep(2.13,3.52,t);
   float lick=draught(t+.96*y);
   float f=(answer+late)+quiet*.335*sq(lick+.2);
   float path=.922-.081*sin(6.57*y-1.81*t+.46)-.091*(air-.47);
   float d=x-path;
   float gust=exhaust(t,.29);
   vec2 flow=vec2(d*2.12+air*.41,3.2*y-gust*1.03);
   float wave=fbm3(flow);
   float ribbon=d+.38*(wave-.47)+.042*sin(12.*y-3.*gust);
   float fold=pool(ribbon,.196);
   float core=pool(ribbon+.026,.056)*sq(.36+wave);
   float gate=smoothstep(-.835,-.463,y)*(1.-smoothstep(.337,.876,y));
   vec3 c=cobalt*(.29+1.47*fold)+sky*(fold*.361+core);
   return c*f*gate*pool(d,.311)*(.47+air);
 }
 vec3 billow(vec2 q,float air){
   float x=q.x/asp;
   float soft=restart(t);
   float t0=t-.24*(x+.28);
   float turn=pool(t0-1.696,.347)+.597*pool(soft-.234*(x+.12)-1.61,.382);
   float heat=turn+.326*sq(draught(t-1.128*x)+.124);
   float h=q.y-.776+.112*x*x;
   float veil=fbm3(vec2(3.316*x-1.036*t,h*7.7-.73*t+2.24*air));
   float w=h+.273*(veil-.52)+.068*sin(6.2*air+1.27*t);
   float roll=pool(w,.192);
   float fine=pool(w-.042*veil,.045+.037*air);
   vec3 c=rust*(.41*roll+.363*fine)+warm*fine*(.491+air);
   c+=hot*pool(w+.057,.016)*.667*sq(.39+veil);
   return c*heat*pool(x-.479,.572)*smoothstep(.352,.671,q.y);
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float air=fbm3(q*vec2(4.36,3.72)+vec2(.151,-.204)*t);
   vec3 c=vec3(.021,.007,.014)+vec3(.103,.039,.034)*sq(air);
   float back=full*sq(air)*(.46+.71*pulse(.874,.385)+.58*sear(t));
   c+=iron*back*pool(q.y-.47,.535);
   vec3 fire=catchLight(q,air);
   float rise=(.54*full+.46*royal)*simmer(t);
   if(q.y>.356){
     fire+=flareOver(q,air)*(1.+rise*1.62);
     if(royal>.5)fire+=billow(q,air);
   }
   if(q.y>-.028&&p.x<.53)fire+=flame(q,air)*(1.-smoothstep(.26,.53,p.x))*(1.+rise*.75);
   fire+=tossLight(q,air,0.);
   if(full<.5){
     vec2 d=q-flightAt(beatAt(t,0.)-.077,0.,0.);
     float burn=pool(d.x+.04*sin(5.*d.y+7.3*t),.129)*pool(d.y,.181);
     fire+=warm*burn*pulse(.718,.324)*(.28+air);
   }
   if(royal>.5){
     fire+=tossLight(q,air,1.);
     if(p.x>.183)fire+=flank(q,air)*smoothstep(.183,.545,p.x);
   }
   if(p.y<-.14){
     // Uneven blue tips ripple from the catch side, picked up by copper
     // beneath the pan. Keep the burner fixed while the pressure changes.
     float time=t-secondCatch()-.411-.211*(1.-p.x);
     float reply=pool(time,.246)+.48*pool(restart(t)-t+time,.23);
     float breath=.39*draught(t-1.016*p.x)+.22*sin(.95*t+.223);
     vec3 hotplate=stove(q,air);
     float h=q.y+.659+.117*smoothstep(.67,.809,uCrest.y)-.118*p.x*p.x-.026*p.x;
     float gas=pool(h-.056,.118)*pool(p.x,.842);
     hotplate+=royal*gas*(reply+.591*breath+.113)*(.13+air)*mix(cobalt,sky,air);
     hotplate+=full*gas*rust*(.37+.48*draught(t-1.63*p.x))*(1.-.74*royal)*air;
     hotplate*=1.+royal*(.807*reply+.54*breath);
     fire+=hotplate*smoothstep(.14,.38,-p.y);
   }
   return (c+uFront*fire)*(1.-smoothstep(.865,1.043,abs(p.y)));
 }
`,ys=nt+Fo+`
 varying vec4 dropInfo;
 void main(){
   float i=floor(scatter.w*48.);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float cool=mod(i,2.)*royal;
   float age=t;
   float soft=step(4.73,t);
   vec2 p;
   vec3 dye;
   float bright,size,angle,stretch;
   dropInfo=vec4(0.);
   if(i<2.){
     age=mix(t,restart(t),soft);
     float f=beatAt(age,cool);
     p=flightAt(f,cool,soft);
     float room=clamp((1.-uCrest.y)*2.65,.58,1.);
     float visible=smoothstep(-.016,.136,f)*(1.-smoothstep(.896,1.037,f));
     bright=visible*(1.-.23*soft)*mix(1.,royal,i)*mix(1.,royal,soft);
     dye=mix(vec3(1.,.47,.059),vec3(.109,.537,1.),cool);
     size=mix(.218,.196,cool)*room*(1.-.176*soft)*(.77+.23*full);
     stretch=1.;
     angle=0.;
     vec2 v=flightAt(f+.018,cool,soft)-flightAt(f-.018,cool,soft);
     dropInfo=vec4(1.,6.457*f+.75*cool,normalize(v+vec2(.00001,.0)));
   }else if(i<12.){
     float f=fract(a+t*(.187+.114*c));
     p=hearth(.012+f*(.377+.683*full));
     p+=vec2(.047*sin(6.2*f+5.8*c)+f*(.521*b-.103)*full,.02*(c-.5));
     bright=sq(sin(3.14159*f))*(.41+.549*draught(t+a));
     dye=mix(vec3(1.,.211,.016),vec3(1.,.87,.46),a*a);
     angle=(b-.41)*1.31+.47*f;
     size=.007+.013*c*c;
     stretch=1.59;
   }else if(i<33.){
     float f=beatAt(t,cool)-.148*b;
     float arch=sin(3.14159*clamp(f,0.,1.));
     p=flightAt(f,cool,0.);
     p+=arch*vec2(.218*(a-.49),.156*(c-.61));
     float lift=clamp(f,0.,1.);
     if(full<.5)p+=vec2(.078*arch*(b-.5),0.);
     dye=mix(vec3(1.,.31+.54*a,.079),vec3(.251,.65,1.),cool*c);
     angle=-.317-1.848*lift;
     size=.008+.013*b*b;
     bright=smoothstep(.03,.231,f)*(1.-smoothstep(.77,.966,f));
     stretch=1.46+.94*abs(2.*lift-1.);
   }else{
     float f=clamp((t-secondCatch()-.078*a)/(.64+.212*b),0.,1.);
     p=flightAt(1.,1.,0.)+vec2(f*(.28*b-.141),.18*f-f*f*(.87+.29*b));
     bright=royal*sq(sin(3.14159*f));
     size=.009+.012*a*a;
     angle=.29*(b-.381);
     stretch=1.7+1.4*f;
     dye=mix(vec3(1.,.542,.125),vec3(.492,.784,1.),b);
   }
   place(p/vec2(asp,1.),size*vec2(1.,stretch),angle,vec4(dye,bright*uFront));
 }
`,bs=`
 varying vec4 dropInfo;
 void main(){
   float r=dot(corner,corner);
   if(dropInfo.x<.5){
     float core=exp(-22.3*r);
     gl_FragColor=vec4(tint.rgb+vec3(.113,.426,.544)*core,tint.a*(.54*exp(-4.3*r)+.45*exp(-12.*r)+.21*core));
     return;
   }
   // Inertial wake along the tangent. Two tongues peel away from a
   // liquid core, losing heat as the distance to the hot spot grows.
   vec2 velocity=dropInfo.zw;
   float phase=dropInfo.y;
   float along=dot(corner,velocity);
   float crosswise=dot(corner,vec2(-velocity.y,velocity.x));
   float behind=max(.0,-along);
   float taper=1.-smoothstep(.018,.874,behind);
   float f=sin(12.3*along+phase*3.16)+.42*sin(28.*along+phase*4.12);
   float x=crosswise+behind*(.139*f+.23*behind-.25*velocity.x);
   float d=length(vec2(x,along*(1.-.676*smoothstep(.0,.31,behind))));
   float centre=exp(-49.*d*d);
   float hot=exp(-137.*d*d);
   float middle=exp(-sq(x/(.044+.084*taper)));
   float edge=exp(-sq((x+.061*f-.097)/.038));
   float split=exp(-sq((x-.043*f+.106)/.029));
   float shape=taper*(.66*middle+.327*edge+.349*split)*(1.-smoothstep(-.115,.071,along));
   float variegation=.727+.242*cos(16.31*x+phase+5.2*along+.746*f);
   vec3 white=vec3(1.,.958,.813);
   vec3 c=tint.rgb*(1.096+.24*shape)+white*(.59*centre+.775*hot+.31*shape);
   float alpha=1.29*centre+.322*exp(-9.*r)+1.06*shape*variegation;
   gl_FragColor=vec4(min(c,vec3(1.)),tint.a*min(1.,alpha)*(1.-smoothstep(.74,.982,r)));
 }
`;function ws(t){return[C(48,t,ys,bs)]}const ks=`
 // The second mouth empties a pocket of suspended smoke. Its far bank
 // turns much more slowly than the incandescent folds closest to the lip.
 vec3 undertow(vec2 v,float age){
   float pull=toward(age);
   float radius=1.-.68*pull;
   vec2 delta=(v-basin(pull))/radius;
   vec2 z=delta*vec2(.714,1.);
   float tw=(.412+2.816*age)*exp(-2.58*dot(z,z));
   float cs=cos(tw),sn=sin(tw);
   vec2 uv=mat2(cs,sn,-sn,cs)*z;
   vec4 fog=vapour(uv*vec2(.47,.416)+vec2(1.88,.73+.18*pull),.119*age);
   float depth=smokeDepth(fog);
   float shelf=uv.y+.157*uv.x+.221*uv.x*uv.x+.371*depth-.024;
   float wake=pool(uv.x+.13,.661)*pool(shelf,.235+.08*fog.x);
   float well=pool(delta.x,.71)*pool(delta.y,.383);
   float split=depth+.564*shelf-.036;
   float foam=pool(split,.053)+.63*pool(split+.091,.031);
   float edge=pool(split-.053,.016)*sq(.264+fog.z);
   float drift=.42+.52*age+.423*pool(age-.75,.19);
   vec3 plum=mix(vec3(.063,.057,.361),vec3(.583,.036,.379),fog.y);
   vec3 mist=plum*(.71*well+wake*(.73+1.37*foam))
       +vec3(.581,.21,.968)*wake*(.475*foam+1.87*edge);
   float curl=pool(split+.012,.023)*sq(fog.z+.165)*pool(uv.x+.128,.39);
   float catchLight=pool(age-.72,.25)*wake;
   mist+=vec3(1.,.426,.081)*catchLight*(.324+1.95*curl);
   float seal=pool(v.x+.036,.171)*pool(v.y-.031+.069*depth,.115);
   mist+=vec3(1.,.392,.084)*seal*pool(age-.881,.108)*2.66;
   return mist*drift*(.196+.804*smoothstep(.0,.276,age))*(1.-smoothstep(.818,.994,age));
 }
 vec3 intakeCloud(vec2 q,float lower){
   vec2 v=inFrame(q,lower);
   float age=drawAge(lower),pull=toward(age);
   if(lower>.5)return undertow(v,age);
   float d=-v.x;
   float r=max(.0,d);
   float width=.108+.281*smoothstep(.0,.839,r)+.038*royal;
   float spread=.664+.336*full;
   float arrival=1.233*spread;
   float travel=.41*age+.59*age*age;
   float head=arrival*(1.-1.302*travel);
   float crown=bendHeight(d,lower,age);
   float h=v.y-crown;
   float speed=age*.126+.88*pull;
   // Advect material along the curve, admitting broad violet curls first.
   // The last folds enter at much greater speed than the distant wake.
   float wake=d+speed*(1.+.413*exp(-.904*r));
   float lift=h/(.418+.854*smoothstep(.0,.541,r));
   vec2 uv=vec2(wake*.656,lift*.363);
   uv+=vec2(.11*sin(2.89*v.y+age*1.796),.11*sin(3.21*wake-2.43*age));
   vec2 eddy=vec2(d-.876+.553*pull,h-.072);
   float turn=(.759+.917*age)*exp(-4.77*dot(eddy,eddy));
   vec2 displace=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*eddy-eddy;
   uv+=displace*vec2(.652,.445);
   float base=fbm3(uv*2.61+vec2(.0,1.51));
   float roll=fbm3(uv*vec2(6.14,9.65)+vec2(1.567*base,-1.496*base+.098*age));
   float fine=noise(uv*vec2(12.46,27.1)+3.99*roll+base);
   float folds=.541*(base-.49)+.431*(roll-.46)+.132*(fine-.52);
   float f=h/width+2.62*folds+.124*sin(7.2*d-.5*age);
   float wind=smoothstep(-.357,.118,d+.029*roll);
   float narrow=1.-smoothstep(.55,1.,age);
   float rim=pool(f+.513*roll,.162+.086*fine);
   float surface=pool(f-.42*base,.431+.27*roll);
   float smoke=pool(f,.989)*(.46+base);
   // The amber impact erodes and lengthens. Its leading edge vanishes
   // behind the card before the trailing strands reach the same spot.
   float dist=d-head+.182*folds;
   float front=pool(dist,.144+.077*age);
   float train=smoothstep(-.184,.08,dist)*(1.-smoothstep(.112,.641+.394*age,dist));
   float melt=1.-smoothstep(.70,1.03,age);
   float reach=1.-smoothstep(.58*spread,1.64*spread,d+1.33*(1.-narrow));
   float body=wind*reach;
   float aura=.38+.59*pool(dist,.464)+.61*pull;
   vec3 plum=mix(vec3(.097,.044,.364),vec3(.67,.039,.326),roll);
   vec3 cold=mix(vec3(.279,.114,.784),vec3(.964,.163,.489),base);
   float lace=pool(folds+.167*lift,.038)*(.181+sq(.36+fine));
   float shadow=pool(f+.58,.74)*(.27+.84*sq(base));
   vec3 cloud=plum*(.91*smoke+1.14*shadow+.623*surface)
     +cold*(.71*rim+.564*surface+1.36*smoke*lace);
   vec3 c=body*aura*cloud;
   float core=pool(f+.074,.221+.246*roll);
   float fringe=pool(f+.24-.42*base,.063+.079*fine);
   vec3 warm=mix(vec3(1.,.349,.059),vec3(1.,.751,.286),roll);
   float flash=front*(.467+1.43*roll)+train*(.071+.946*sq(fine+.06));
   float shaft=pool(f,.867)*(.239+.83*base);
   vec3 energy=warm*(shaft*1.16+core*1.654+surface*.52)
     +vec3(1.,.881,.613)*(1.44*fringe+core*front*1.69);
   float fade=1.-smoothstep(.73,1.,age);
   c+=energy*wind*flash*(.47+.73*fade)*(.479+.653*roll)*melt;
   // Contact is a small pocket of light on the moving rim, not a line.
   float mouth=pool(v.x+.048,.133+.14*full)*pool(v.y-.034+.187*folds,.164);
   float throat=pool(age-.811,.147)*wind;
   c+=vec3(1.,.459,.091)*mouth*throat*(1.28+1.99*roll);
   return c*(1.-smoothstep(.85,.995,age))*(.86+.14*full);
 }
 vec3 held(vec2 q,float lower){
   vec2 v=inFrame(q,lower);
   float d=length(vec2(v.x*.87,v.y));
   float knot=pool(d,.175);
   float coal=pool(v.x+.018,.085)*pool(v.y-.024+.012*sin(28.*v.x),.027);
   float linger=.748+.252*cos((uIntake.x-uIntake.y)*11.84+lower);
   return vec3(.641,.071,.026)*knot*.569+vec3(1.,.69,.246)*coal*1.77*linger;
 }
 vec3 closing(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float k=step(p.y,.0);
   float age=uIntake.w;
   float nearSide=smoothstep(.124,.436,abs(p.y));
   vec3 c=vec3(.006,.004,.018);
   if(nearSide>.0&&(k<.5||royal>.5)){
     vec3 remaining=held(q,k)*smoothstep(.613,.967,age);
     if(age<1.)remaining+=intakeCloud(q,k);
     c+=remaining*nearSide*uFront;
   }
   if(age<.988&&full>.5){
     // Reflected suction travels up the exposed margins. This layer also
     // provides depth behind the printed shoulders during the initial hit.
     float y=p.y;
     float right=step(.0,p.x);
     float along=mix(-y,y,right);
     float phase=toward(age);
     float flank=abs(p.x)-.924+.056*sin(6.46*along-phase*2.93);
     float r=fbm3(vec2(flank*3.96,along*3.74-phase*3.05+right*1.17));
     float spec=pool(flank+.184*(r-.58),.154);
     float flow=pool(along+.74-1.521*phase,.556);
     float life=(.358+.94*flow)*sq(r+.221)*spec;
     c+=life*mix(vec3(.351,.054,.627),vec3(.917,.206,.115),flow)
       *(.39+.56*royal)*(1.-smoothstep(.76,.988,age))*uFront;
   }
   return c*(1.-smoothstep(.858,1.043,abs(p.y)));
 }
`,qs=`
 void entrain(float i,float a,float b,float c,float lower,bool idle){
   float lead=step(.67,a);
   float delay=.014+.364*b+.082*lower;
   float finish=.74+.216*c;
   float local=clamp((uIntake.w-delay)/(finish-delay),0.,1.);
   float life=1.;
   if(idle){
     float time=mod(t-3.06+.737*i,5.88);
     local=clamp(time/(1.66+.78*c),0.,1.);
     life=.91*sq(sin(3.1415926*local))*smoothstep(3.06,3.4,t);
   }
   float phase=idle?local:drawAge(lower);
   float pull=toward(local);
   float origin=mix(.13+1.312*c,.51+.97*b,lead);
   float start=(.71+.29*full)*origin;
   float d=start*(1.-pull);
   float loose=mix(.227,.082,lead);
   float off=loose*(b-.39)*2.9*(1.-pull);
   float h=bendHeight(d,lower,phase)+off+.073*sin(6.28*b+5.27*phase+1.937*c)*(1.-pull);
   vec2 at=vec2(-d,h);
   float slope=arcSlope(d,lower,phase);
   float angle=1.552-1.35*clamp(.78*slope,-.443,.967)+.154*(b-.5);
   if(lower>.5&&!idle){
     float rate=.651+1.317*c;
     float spin=2.57*a+4.93*b+rate*local;
     vec2 swirl=vec2(.634*cos(spin),-.397*sin(spin))*(.61+.643*b);
     at=basin(pull)+swirl*(1.-pull);
     // Orient streaks along the actual tangent. Interpolating the two
     // absolute angles unwinds whole turns near the end of the intake.
     vec2 bank=(basin(pull+.002)-basin(pull-.002))/.004;
     vec2 turn=vec2(-.634*sin(spin),-.397*cos(spin))*(.61+.643*b)*rate;
     vec2 tangent=turn*(1.-pull)+(bank-swirl)*(.258+2.226*local*local);
     vec2 axis=inWorld(at+.01*tangent,lower)-inWorld(at,lower);
     axis/=max(length(axis),.00001);
     angle=(axis.x>.0?-1.:1.)*acos(clamp(axis.y,-1.,1.));
   }
   vec2 spot=inWorld(at,lower);
   float speed=smoothstep(.24,.938,local);
   float size=(.0063+.011*c*c+.0055*lead)*(.677+.37*full);
   float alpha=life*(.45+.54*speed+.26*lead)*smoothstep(.003,.096,phase)*(1.-smoothstep(.927,1.,local));
   vec3 hue=mix(vec3(.641,.365,1.),vec3(1.,.612,.203),min(1.,lead+.38*b+.53*speed));
   spark=vec2(lead,speed);
   place(spot/vec2(asp,1.),size*vec2(.84,1.21+speed*(1.29+2.31*c)),angle,vec4(hue,alpha*uFront));
 }
`,As=zt+`
  uniform float uEchoDelay;
  float joined(){return royal*(1.-step(.001,uEchoDelay));}
  float blow(float lower){return .633+.221*full+uEchoDelay*lower;}
  float squeeze(float age,float lower){
    return smoothstep(.065,.549,age-.112*lower)*(1.-smoothstep(-.108,.248,age-blow(lower)));
  }
  float counterAge(vec2 v,float start){
    float d=length(v*vec2(.841,1.));
    return t-start-.685*fromCard(v.x-.16,d);
  }
  // Settling is independent of whether the release has one beat or two.
  // Preserve the earlier overlap between the two drifting smoke fields.
  float settlingAge(vec2 v,float lower){
    return counterAge(v,.633+.221*full+.31*lower);
  }
  float lunge(float m){return smoothstep(-.126,.357,m);}
  float quietRoll(float age,float lower){
    // Separated surges, with different duty cycles on opposite edges.
    float p=age-4.18-lower*1.269;
    float first=sin(p*.94+.42*sin(p*.811));
    float second=sin(p*1.721+2.03*lower);
    return sq(.50+.32*first+.18*second);
  }
`,Lo=ne+As+Ma,zs=Lo+oo+ks+`
 const vec3 lilac=vec3(.692,.253,1.);
 const vec3 wine=vec3(.69,.038,.201);
 const vec3 metal=vec3(1.,.515,.134);
 const vec3 gold=vec3(1.,.863,.479);
 vec3 exhale(vec2 q,float lower){
   vec2 v=lower>.5?-atPrint(q,uLip):atPrint(q,uCrest);
   float room=1.-mix(uCrest.y,-uLip.y,lower);
   v.y*=clamp((.398+lower*.116)/max(.18,room),.83,1.85);
   float m=counterAge(v,blow(lower));
   float settle=settlingAge(v,lower);
   // Keep the breach on the moving lip. The lower plume then spreads
   // sideways and rolls back under the print while the upper jet rises.
   float sweepAge=t-blow(lower);
   float fan=joined()*lower*smoothstep(.083,.482,sweepAge)
      *(1.-smoothstep(.514,1.218,sweepAge))*smoothstep(.012,.197,length(v));
   v.x+=fan*(.081-.182*v.x);
   v.y+=fan*(.326*v.y+.043*sin(8.2*v.x+4.85*sweepAge));
   float x=v.x/asp;
   float press=squeeze(t,lower);
   float release=lunge(m);
   float burst=pool(m-.218,.294);
   float breath=full*smoothstep(.48,1.82,settle);
   float swell=quietRoll(t+.83*x,lower);
   float crawl=.76*t-.912*x+3.12*lower;
   float open=.58+.21*full+.21*royal;
   float strength=burst*open+breath*(.31+.71*swell)+.27*press;
   float push=.173*press-.326*release;
   vec2 flow=v+vec2(.513,1.)*push;
   vec2 eye=flow-vec2(-.021-.133*lower,.186+.052*lower);
   float whirl=(1.55-.409*lower)*exp(-15.1*dot(eye,eye))*(.584+.261*sin(.685*t+1.21*lower)+.316*release);
   float cs=cos(whirl),sn=sin(whirl);
   vec2 uv=mat2(cs,sn,-sn,cs)*eye;
   uv+=vec2(.163+.847*lower+.039*sin(t*.792),.031*lower-.049*t);
   vec4 fog=vapour(uv,.051*t+.102*press+.13*release);
   float depth=smokeDepth(fog);
   float s=dot(v,vec2(-.803,.596));
   float d=dot(v,vec2(.596,.803));
   float bend=d-.088-.147*s+.836*sq(s-.113)+.123*(fog.x-.46);
   float tongue=bend+.168*depth+.545*push;
   float body=pool(tongue,.139+.066*full)*pool(s,.267+.23*full);
   float edge=depth+.711*tongue;
   float light=pool(edge-.061,.076);
   float rim=pool(edge-.021,.022)*(.326+sq(fog.z+.138));
   float sweep=.5+.5*sin(.991*t+6.11*s+7.08*fog.x+2.94*lower);
   float draft=(.32+.855*pulse(.265,.216))*(1.-press)*(1.-release);
   float life=draft+.44*press+burst*(1.29+.59*royal)+breath*(.385+.691*sq(sweep)+.71*swell);
   vec3 hue=mix(vec3(.129,.046,.484),wine,smoothstep(-.273,.162,s+.237*depth));
   vec3 c=life*body*(hue*(.554+1.261*light)+lilac*(.966*rim+.466*sq(light)));
   // The far edge rolls sideways under the escaping smoke, carrying a
   // thinner, warmer fold in its wake. It never becomes a closed ring.
   float outflow=smoothstep(-.37,.19,-x);
   float path=v.y-.073+(.202+lower*.097)*x+.186*x*x;
   float curl=path+.057*sin(crawl+4.*fog.x)+.167*depth-.048-.088*lower;
   float tilt=pool(x+.498,.29+.39*full+.297*royal);
   float mass=outflow*tilt*pool(curl,.146)*(.253+fog.x);
   float wisp=depth+.717*curl-.029;
   float folds=pool(wisp,.061)+.631*pool(wisp+.069,.024);
   float glint=pool(wisp-.016,.011)*(.184+sq(fog.z+.276));
   vec3 veil=mix(vec3(.159,.057,.509),vec3(.96,.069,.338),fog.y);
   c+=strength*mass*(veil*(.67+1.27*folds)+lilac*(.386*folds+1.24*glint));
   float flash=pool(m-.198-.375*s,.162);
   float wick=flash+.753*breath*sq(sq(sweep))+.176*draft;
   float flicker=.307+.837*sq(fog.w)+.721*sq(fog.z);
   float split=pool(edge+.079-.073*fog.y,.013)*flicker;
   c+=metal*body*split*wick*(.714+1.313*royal);
   // Pressure narrows a pocket of incandescent vapour above the clasp.
   // The hottest edge stays attached to the printed edge during tilt.
   float line=v.y-.027-.072*v.x+.697*sq(v.x)-.029*lower;
   float eddy=.065*sin(crawl+6.13*fog.x+.73*fog.y);
   float fold=pool(line+.213*depth+eddy,.119);
   float pull=pool(x+.19,.47+.12*lower);
   float fuel=press+.36*breath*(.39+.72*swell)+.35*burst;
   c+=pull*fold*fuel*(wine*(.57+1.44*fold)+lilac*.96*folds);
   float seam=line+.241*depth+.081*(fog.y-.41)+.75*eddy;
   float load=.17*draft+press*(.64+1.57*pulse(blow(lower)-.01,.161));
   float vent=pool(x+.11,.29+.123*press+.144*full)*(.18+.94*sq(fog.z+.25));
   float coal=pool(seam,.026+.018*press)*vent;
   float contact=load+.787*flash+.818*breath*(.13+.97*swell);
   c+=contact*(metal*(.75*coal+vent*pool(seam,.097)*.291)+gold*vent*pool(seam,.007+.014*fog.z)*flicker);
   c+=wine*(.07*full+.375*press+.538*strength)*pool(line,.193)*tilt*(.564+fog.y);
   return c*(1.48-.33*full-.15*royal);
 }
 vec3 counterstroke(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float air=fbm3(q*vec2(3.42,3.19)+vec2(-.039,.027)*t);
   float bottom=step(p.y,0.);
   vec3 c=vec3(.014,.006,.028)+vec3(.091,.025,.162)*sq(air);
   float fade=smoothstep(.147,.468,abs(p.y));
   if(fade>.0&&(bottom<.5||royal>.5))c+=exhale(q,bottom)*fade*uFront;
   else if(full>.5&&royal<.5){
     vec2 d=q-uLip.xy;
     float h=d.y+.078+.125*d.x+.276*(air-.491);
     c+=uFront*pool(d.x,.298)*pool(h,.122)*(.18+.639*pulse(1.661,.389)+.275*quietRoll(t,1.))*(wine+.48*lilac);
   }
   float side=p.x>0.?1.:0.;
   float inward=smoothstep(.017,.57,t);
   float hit=pulse(.42-.256*p.y,.14);
   float glimmer=quietRoll(t-.85*p.y,side);
   float wave=pulse(1.873+.48*p.y*(2.*side-1.),.312);
   float soot=(.17+.884*sq(air))*pool(abs(p.x)-.931,.225);
   float height=1.-smoothstep(.4,.923,abs(p.y));
   float stream=p.x-.921+.076*sin(6.3*p.y+4.*air-.7*t);
   c+=uFront*(metal*hit*pool(stream,.068)*(.11+.89*sq(air))+.173*wine*soot*inward*height);
   c+=uFront*full*soot*mix(lilac,wine,air)*(wave*royal+.521*glimmer)*height;
   return c*(1.-smoothstep(.856,1.06,abs(p.y)));
 }
 vec3 eventAt(vec2 p){
   if(uIntake.x<.0)return counterstroke(p);
   float dt=uIntake.x-uIntake.z;
   if(dt<.0)return closing(p);
   if(dt>.119)return counterstroke(p);
   return mix(closing(p),counterstroke(p),smoothstep(.0,.119,dt));
 }
`,Ss=Lo+`
 varying vec2 spark;
`+qs+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float i=floor(scatter.w*48.);
   float lower=royal*step(.5,mod(i,2.));
   if(uIntake.x>=.0){
     bool idle=t>=2.96&&i>=mix(8.,16.,royal);
     if(uIntake.x<uIntake.z||idle){
       entrain(i,a,b,c,lower,idle);
       return;
     }
   }
   bool jewel=i<8.;
   bool keep=i<16.;
   vec2 root=lower>.5?uLip.xy:uCrest.xy;
   float room=1.-abs(root.y);
   float delay=blow(lower)+.047+.124*b+.164*a;
   // One leading pair marks the break. Other embers have independent
   // inertia and launch angles, including those from the same vent.
   if(joined()>.5&&i<2.)delay=blow(lower)+.077;
   float f=clamp((t-delay)/(1.014+.389*c),0.,1.);
   float ease=f*(2.-f);
   float feel=quietRoll(t-b,lower);
   float rise=fract(a+t*(.093+.063*c));
   float compress=smoothstep(.097,.719,t);
   vec2 target=vec2(asp*(.32-1.3*b),room*(.38+.449*a));
   vec2 v=mix(target,vec2(.019,.047),compress);
   v+=ease*vec2(asp*(.617-2.155*b),room*(.38+.756*a));
   v.y-=room*(.402+.176*c)*f*f;
   if(joined()>.5&&lower>.5){
     float carry=ease*smoothstep(.0,.31,f);
     v.x+=asp*carry*(.175-.54*b);
     v.y-=room*carry*(.061+.198*a);
   }
   float floating=keep?full*smoothstep(.7,1.305,t-delay):0.;
   vec2 drift=vec2(asp*(.39-1.65*b+.127*sin(5.81*rise+6.28*c)),room*(.89-.68*rise));
   drift.x*=1.-.53*rise;
   v=mix(v,drift,floating);
   vec2 spot=lower>.5?fromPrint(-v,uLip):fromPrint(v,uCrest);
   float life=.84*(1.-compress)+1.24*smoothstep(0.,.129,f)*(1.-smoothstep(.619,1.,f));
   float amp=mix(life,(.54+.583*feel)*sq(sin(3.14159*rise)),floating)*uFront;
   if(uIntake.x>=.0){
     amp*=smoothstep(.0,.123,uIntake.x-uIntake.z);
     if(royal<.5&&i>=8.)amp*=1.-smoothstep(2.71,2.95,t);
   }
   float size=mix(.008+.012*sq(b),.027+.012*c,royal*float(jewel))*(1.-.443*floating);
   vec3 hue=mix(vec3(.825,.243,.978),vec3(1.,.573,.158),jewel?1.:smoothstep(.39,.79,c));
   float speed=(1.-floating)*(1.-f)*smoothstep(.0,.14,f);
   spark=vec2(float(jewel),speed);
   place(spot/vec2(asp,1.),size*vec2(1.,1.28+1.18*speed),1.79*b-.61,vec4(hue,amp));
 }
`,Ps=`
 varying vec2 spark;
 void main(){
   vec2 shadow=corner;
   shadow.y+=spark.y*.25;
   float r=dot(corner,corner);
   float tail=spark.y*spark.x*exp(-12.*dot(shadow,shadow));
   float body=exp(-13.*r);
   float rim=exp(-5.*r);
   float star=exp(-39.*r);
   vec3 c=tint.rgb*(.72+.46*body)+vec3(1.,.91,.73)*(.70*body+.69*star);
   gl_FragColor=vec4(min(c,vec3(1.)),min(1.,tint.a*(.54*rim+.66*body+.36*star+.43*tail)));
 }
`;function Ts(t){return[C(48,t,Ss,Ps)]}const Fs=Ce+Dt+xe+ie+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float top=smoothstep(-.23,.79,y);
    float gust=rustle(x-.267+.23*y);
    float wind=canopyFlow(vec2(x,abs(y)))-.44*gust;
    float nod=.039*wind+.016*sin(1.71*t+3.17*x);
    vec2 uv=vec2((x+nod)*asp,y+nod*.48);
    float travel=t-.92+.23*x;
    float open=pool(travel+.28,.22);
    float pass=pool(travel,.28)+.39*gust;
    float riposte=royal*pulse(1.54+.21*x,.255);
    float gap=gapAt(vec2(x-.24*wind,y*.81));
    float cloth=fbm3(uv*vec2(6.,4.2)+.32*wind);
    float veil=noise(uv*vec2(15.6,12.)+cloth*1.61);
    vec3 violet=vec3(.44,.208,.842),lilac=vec3(.85,.623,1.);
    vec3 warm=vec3(1.,.79,.43),breezeBlue=vec3(.226,.654,.791);
    vec3 base=mix(vec3(.024,.01,.065),vec3(.062,.072,.221),top);
    float edge=smoothstep(.215,.96,abs(y));
    vec3 c=base+mix(violet,breezeBlue,top*gap)*(.113+.47*edge)*sq(.14+cloth);
    vec2 ray=vec2(.18*asp,.908)-uv;
    float r=length(ray);
    float flare=pool(r,.079)+.31*pool(r,.201);
    float sun=.43+.44*gap+1.56*open+.65*riposte;
    float angle=ray.x/max(.08,ray.y);
    float gaps=noise(vec2(6.5*angle+t*.14,.46*wind))+.31*noise(vec2(18.4*angle-t*.26,.59));
    float shafts=pool(angle-.41,1.01)*smoothstep(.051,.17,ray.y)*pool(ray.y,.884);
    c+=(warm*.77+lilac*.27)*sun*(flare*1.65+shafts*sq(gaps)*.43);
    float drift=apertures(uv*8.28+vec2(.33,.24),7.24,.81);
    float flecks=apertures(uv*16.8+vec2(3.84,.98),2.9,.61);
    float cluster=smoothstep(.16,.73,.36*cloth+.74*veil);
    c+=mix(lilac,warm,gap)*(.21+.49*gap+.75*pass)*(drift+.58*flecks)*edge;
    c+=top*lilac*(.31+.8*pass+.58*riposte)*cluster*pool(y-.82,.3);
    // Swaying patches on the floor, stretched along the depth axis.
    if(y<-.15){
      float near=pool(y+.652+.073*x,.18);
      vec2 ground=vec2(uv.x*7.14+1.6*nod,29.*uv.y+2.1*uv.x);
      float poolLight=apertures(ground,2.51,.91)+.6*apertures(ground*.76+4.7,9.8,.89);
      float light=pulse(1.23-.24*x,.216)*full+.71*riposte+.54*gust;
      c+=near*(mix(violet,lilac,gap)*(.36+.79*light)*sq(.26+cluster)+
                  mix(lilac,warm,veil)*poolLight*(.17+.49*gap+light));
    }
    return c*(1.-.8*smoothstep(.666,1.01,-y));
  }
`,Ls=xe+Ce+ie+me+ce+$e+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    vec2 uv=p*vec2(asp,1.);
    float wind=canopyFlow(p);
    float gap=gapAt(vec2(x-.32,y+.1*wind));
    float hit=pulse(.43+.148*x,.244);
    float turn=pulse(.948-.094*x,.228)*full;
    float flare=pulse(1.396-.198*x,.271)*royal;
    float opening=smoothstep(.076,.52,t);
    float after=smoothstep(1.95,3.11,t);
    float flick=.5+.5*sin(1.91*t+.74*sin(.862*t));
    vec2 ray=vec2(x+.816,1.049-y);
    float r=length(ray*vec2(asp,1.));
    float haze=fbm3(uv*vec2(4.18,5.41)+vec2(.091*t,.22*wind));
    float leaf=noise(uv*12.48+.501*wind+haze*1.66);
    float slant=ray.x*asp-.573*ray.y;
    float cone=pool(slant,.116+.31*max(.0,ray.y));
    float sun=daylightFan(ray);
    float sluice=(.24+.69*gap+1.2*hit+.38*turn+.88*flare)*opening;
    vec3 amber=vec3(1.,.568,.173),ivory=vec3(1.,.824,.506);
    vec3 rose=vec3(1.,.197,.293),peacock=vec3(.038,.36,.31);
    float upper=smoothstep(-.51,.823,y);
    float low=pool(y+.697+.058*x,.237);
    vec3 c=mix(vec3(.035,.008,.037),vec3(.007,.059,.073),upper);
    c+=peacock*sq(.237+haze)*(.24+.98*upper)*(.64+gap);
    c+=mix(rose,amber,leaf)*low*sq(.094+haze)*(.71+.73*turn);
    c+=ivory*sun*sluice*(1.24+.76*haze);
    c+=amber*(.04+.63*sluice)*cone*(.37+haze)*exp(-1.33*r);
    c+=ivory*(.54+hit+.49*gap)*(.82*pool(r,.267)+2.6*pool(r,.133));
    float tilt=.047*sin(1.03*t+.31*x)+.016*wind;
    vec2 bokeh=uv+vec2(tilt,.013*wind);
    float near=apertures(bokeh*5.76+2.6,1.24,.78);
    float far=apertures(bokeh*10.71-.563,6.16,.49);
    c+=mix(rose,ivory,smoothstep(.07,.721,leaf))*(near+.57*far)*
       (.062+.64*cone+.891*low+.47*upper)*(.52+gap+hit+turn);
    if(y>.12){
      // Narrow dispersion along the bent edge of the glass, with a bright
      // moving focus. No bright rectangle, mullions or solid bottle outline.
      float bend=.712+.154*x-.167*x*x+tilt;
      float focus=.71-.236*sin(1.67*t+.64*sin(.941*t));
      float w=.032+.082*sq(x-.724);
      float edge=y-bend;
      float warm=turn+flare+.64*full*after*sq(flick);
      float streak=pool(x-focus,.32);
      float mask=smoothstep(-.15,.67,x)*(.18+.82*streak);
      c+=(dispersed(.19*edge/w)*.33+ivory*pool(edge,w*.323)+.41*ivory*pool(edge+.032,.004))*mask*(.17+1.39*warm);
      c+=mix(rose,amber,.61)*pool(edge,w*1.74)*mask*warm*.71;
      if(royal>.5){
        // As the glass tilts the returning pencil stays on its bright edge.
        float mount=.712+.154*focus-.167*focus*focus+.047*sin(1.03*t+.31*focus);
        mount+=.016*canopyFlow(vec2(focus,mount));
        c+=caustic(p,vec2(focus,mount),vec2(.01,1.09),.039,1.18,1.)*vec3(.94,.761,.536);
      }
    }
    if(y<-.13){
      float focus=.57*cos(t*1.02+.56*sin(.67*t))-.12;
      float line=y+.677+.106*x-.147*sq(x)+tilt*.67;
      float d=line+.026*(leaf-.52);
      float a=pool(x-focus,.42);
      float b=pool(x-.74+.57*sin(t*1.67),.31);
      float energy=(.27+.92*turn+.88*flare+.65*gap)*full;
      c+=energy*((amber*pool(d,.016)+rose*pool(d+.05,.085))*a+
        .41*dispersed(d*1.63)*b+.52*ivory*pool(d+.009,.011)*b);
      c+=ivory*low*sq(leaf)*energy*(.45+.61*a);
    }
    return c*(1.-.847*smoothstep(.675,1.,-y));
  }
`,Cs=ce+$e+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float t1=pulse(.325,.178);
    float t2=pulse(.745-.117*x,.237);
    float t3=full*pulse(1.217,.217);
    float t4=royal*pulse(1.643+.21*x,.237);
    float orbit=sin(1.49*t+.71*sin(.81*t));
    float phase=smoothstep(1.31,2.16,t)*full;
    float rejoin=pool(orbit,.312)*phase;
    float glow=fbm3(vec2(4.37*asp*x+1.08*y,6.21*y-.08*t));
    vec3 azure=vec3(.118,.427,1.),violet=vec3(.63,.188,1.);
    vec3 ice=vec3(.65,.926,1.),pink=vec3(1.,.106,.437);
    vec3 c=vec3(.007,.006,.037)+mix(azure,violet,smoothstep(-.78,.72,x-.49*y))*sq(glow)*.202;
    float fan=(.121+.059*full)*smoothstep(.28,.81,t)*(1.-smoothstep(.85,1.33,t));
    fan+=phase*(.037+.055*orbit);
    if(y>.04){
      vec2 src=vec2(.45,.812+.024*orbit);
      float d=(x-src.x)*asp;
      float path=y-src.y-.22*d-.41*d*d;
      float space=.012+.057*abs(d);
      vec3 split=vec3(pool(path-fan*d,space),pool(path,space*.61),pool(path+fan*d,space*.82));
      float spread=smoothstep(.014,.15,-d)*(1.-smoothstep(.492,.754,-d));
      float r=length(vec2(d,path));
      float light=.177+.93*t2+1.28*t3+.45*rejoin+.6*t4;
      c+=mat3(.86,.086,.23,.071,.91,.54,.213,.114,1.27)*split*spread*light;
      c+=mix(pink,azure,smoothstep(-.376,.29,d))*pool(path,.158)*light*(.41+glow);
      c+=ice*(pool(r,.029)*1.93+pool(path,.004)*pool(d,.11))*light;
      c+=caustic(p,vec2(.924,1.077),src,.046,.217,.83);
      c+=ice*pool(r,.094)*(.41+1.79*t1+.62*rejoin);
      c+=violet*pool(path-.14*d,.156)*t4;
    }else{
      float focus=-.51+.231*orbit;
      float path=y+.687-.097*x+.12*x*x+.037*orbit;
      float light=full*(.31+.62*sq(.56-.44*sin(1.49*t+2.1))+.92*t3+.63*t4);
      c+=caustic(p,vec2(-.693,-.706),vec2(.663,-.561),.052,.972,full)*vec3(.46,.75,1.);
      c+=light*(pink*pool(path,.058)*.54+dispersed(.75*path)*.41)*pool(x-focus,.56);
      c+=azure*pool(path,.17)*light*glow;
    }
    return c*(1.-.82*smoothstep(.69,1.,-y));
  }
`,Ms=St+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float d=length(vec2(x*asp,y-.316))-.531;
    float aim=-1.44+2.88*smoothstep(.117,1.29,t);
    float swing=.61*sin(1.21*t+.43*sin(.74*t));
    float gloss=pool(x-aim,.274)+.58*full*pool(x-swing,.29)+royal*pool(x+aim*.71,.31)*pulse(1.27,.39);
    float wind=.124*sin(.75*t)+.064*sin(1.524*t);
    float weather=fbm3(vec2(2.54*x+wind,13.*y+.224*t));
    float veil=fbm3(vec2(6.9*x+wind,24.*y+.15*t)+2.*weather);
    float sky=smoothstep(.453,.89,y+.23*(veil-.44));
    vec3 air=mix(vec3(.028,.104,.223),vec3(.039,.38,.63),sky);
    vec3 mint=vec3(.439,1.,.775),blue=vec3(.31,.75,1.);
    vec3 prism=vec3(pool(d-.008,.012),pool(d,.021),pool(d+.01,.015));
    float clouds=pool(y-.462-.28*(weather-.43),.103);
    air+=vec3(.51,.83,.98)*clouds*veil;
    air+=mint*(1.-smoothstep(-.21,.012,d))*(.12+.16*weather);
    air+=prism*(.131+1.83*gloss);
    air+=vec3(.564,.914,1.)*pool(d,.083)*(.134+gloss*.7);
    float delay=x+1.44-2.88*smoothstep(.21,1.383,t);
    float light=pool(delay-.7*d,.35)+.59*full*pool(x-swing-.7*d,.31);
    float inner=smoothstep(.43,.69,y)*(1.-smoothstep(-.04,.0,d));
    float fog=pool(d+.127-.128*(weather-.45),.065)*sq(.38+veil);
    air+=inner*innerSkin(x,d,veil,weather,gloss,blue)*(.13+1.17*light);
    air+=(.16+1.68*light)*fog*mix(mint,vec3(1.,.971,.7),light*.67)*inner;
    return air*(.29+.85*smoothstep(-.88,.59,y));
  }
`;function Hr(){return Nt(st().habits)}function _r(t,e){return Ut(t,e,"relay")}const Rs=ce+Pe+$e+Gt+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float air=fbm3(vec2(4.1*x+.163*t,5.4*y-.129*t));
    vec3 blue=vec3(.096,.434,1.),violet=vec3(.573,.123,1.);
    vec3 c=vec3(.009,.008,.029)+violet*sq(air)*.144;
    float glow=pulse(.381,.218);
    c+=blue*pool(x-.45,.463)*pool(y-.82,.237)*(.28+glow);
    c+=violet*pool(x+.794,.32)*pool(y-.822,.24)*(.1+.44*pulse(.553,.273));
    float opening=pool(x+.17,.47)*pool(y-.97,.296);
    c+=vec3(.24,.397,.76)*opening*(.12+air)*(.41+.2*sin(.91*t)+.42*glow);
    if(y<-.34 && full>.5){
      vec2 water=glints(p*vec2(3.3,26.),.648*t);
      float sparkle=pool(y+.737,.09)*water.y;
      c+=vec3(1.,.72,.372)*sparkle*(.086+.72*pulse(1.426,.31)+.17*water.x)*royal;
    }
    c+=caustic(p,first,second,.031,.324,.94);
    c+=caustic(p,second,third,.054,.647,full)*(.53+.73*air);
    if(royal>.5){
      c+=caustic(p,third,fourth,.026,.997,1.12);
      c+=caustic(p,fourth,vec2(-.89,.742),.052,1.324,.93)*(.32+air);
      float returnLight=pulse(1.49+.168*x,.242);
      c+=vec3(1.,.664,.193)*pool(y-.741-.084*x,.047)*sq(air+.32)*returnLight;
    }
    return c*(1.-.84*smoothstep(.687,.998,-y));
  }
`,Is=Pt+Tt+`
  float jump(vec2 p,float dir,float seed,float start){
    float s=clamp(.5+.92*p.x*dir,0.,1.);
    float v=.102+.548*s;
    float bend=.24+.64*smoothstep(.0,.49,v);
    float bow=s*(1.-s);
    float gap=p.y-.758-bow*(.32+.097*sin(4.8*s+seed));
    float off=gap/max(.012,.58*bow)*.39;
    vec2 local=vec2(bend+off,1.01-v);
    return fork(local,seed,start)*(1.-smoothstep(.49,.56,abs(p.x)))
      *smoothstep(-.19,.03,11.*(t-start+.061)-s);
  }
  vec3 eventAt(vec2 p){
    float x=abs(p.x),y=p.y;
    float ignite=pulse(.465,.133)+.52*pulse(.69,.052);
    float reverse=royal*(pulse(.97,.127)+.63*pulse(1.161,.065));
    float period=mod(t+.52,5.3);
    float residual=full*(.43*pool(period-1.03,.113)+royal*.26*pool(period-1.26,.057))*smoothstep(2.,3.,t);
    float discharge=ignite+reverse+residual;
    float hum=.5+.25*sin(3.1*t+.64*sin(1.22*t))+.25*cos(5.*p.x-1.9*t);
    vec3 cold=vec3(.103,.514,1.),white=vec3(.69,.944,1.),cu=vec3(1.,.345,.068);
    float f=fbm3(vec2(3.6*p.x-.12*t,5.*y+.31*t));
    float smoke=fbm3(vec2(5.8*p.x+.26*t,13.*y-1.6*f+.21*t));
    float vapor=sq(smoke+.21)*(.31+f);
    vec3 c=vec3(.005,.011,.034)+cold*.118*vapor;
    float surge=contact(.54+.29*p.x)+reverse+residual;
    // Local induction ladder on the outside of the print. A field building
    // up in the turns, followed by the delayed current at the lower return.
    float rim=x-.917+.116*sin(3.8*y+.32);
    float along=.98-.53*y+.063*p.x;
    float returnPath=full*pulse(.41+.68*along,.213)+royal*pulse(1.98-.413*along,.174);
    float follow=contact(along)*full;
    c+=cold*pool(rim,.199)*vapor*(.24+hum*.19+returnPath*1.36+.86*follow);
    if(y>.28){
      float u=x-.514, h=y-.758-.207*u-.49*u*u;
      float d=length(vec2(u*asp,h));
      float corona=pool(d,.085);
      float key=.28+.26*hum+1.45*surge+.81*discharge;
      c+=cold*pool(y-.788,.236)*vapor*(.34+surge+.36*hum);
      // Fixed bevels, brushed flutes and warm inner metal. A cool reflection
      // crosses successive turns when the load arrives, then dies out.
      float a=u-.74*h;
      float w=.021+.117*smoothstep(.015,.484,a);
      float z=h/w;
      float band=5.4*a+2.7*sqrt(max(.0,a+.01))+.13*z*z;
      float rib=fract(band+.5)-.5;
      float mask=smoothstep(-.029,.005,a)*(1.-smoothstep(.9,1.08,abs(z)));
      float grain=.72+.38*noise(vec2(a*251.,19.*z));
      float spec=pool(z-.27,.117)+.43*pool(z+.82,.11);
      float windings=smoothstep(.028,.16,a);
      float metal=.14+.49*pool(z,.47)+1.03*spec;
      float turns=mix(1.,pool(rib,.304)+.27*pool(rib+.31,.131),windings);
      vec3 wire=cu*(.24+.47*hum+.54*surge)*metal*grain*turns;
      wire+=white*(spec+.58*pool(rib+.264,.087)*windings)*turns*(.134+.93*surge);
      wire+=cold*(.062+.87*discharge)*pool(z+.67,.27);
      c=mix(c,wire,mask);
      c+=cold*corona*key+white*(1.32*pool(d,.022)+.17*pool(h,.003)*pool(u,.182))*key;
      float bridge=0.;
      if(ignite+residual>.002)bridge+=jump(p,1.,21.6,.395)*(ignite+residual);
      if(reverse>.002)bridge+=jump(p,-1.,7.4,.881)*reverse;
      float pilot=pool(y-.776-.021*cos(p.x*7.+t)-.097*(smoke-.48),.021);
      pilot*=pool(x-.461,.154)*(.13+.53*hum);
      c+=mix(cold,white,.61)*bridge+white*pilot;
    }
    if(y<-.41 && full>.5){
      float edge=y+.873-.245*x*x;
      float delayed=pulse(1.02+.23*x,.198)+royal*pulse(1.64-.32*x,.192)
        +royal*.27*pool(period-1.53-.11*x,.093)*smoothstep(2.,3.,t);
      float current=delayed+contact(1.18-.29*p.x)+.27*hum;
      float b=edge*15.2;
      float row=fract(b)-.5;
      float brushed=.84+.29*noise(vec2(8.*p.x,215.*edge));
      float winding=brushed*(pool(row+.13,.112)+.49*pool(row,.365));
      float plate=pool(edge-.039,.102)*smoothstep(.42,.66,-y);
      float wipe=pool(p.x+.81*sin(1.31*t-.85*edge),.32);
      c+=plate*(cu*winding*(.51+.64*current+1.31*wipe)+cold*(.26+.67*current)*vapor);
      c+=plate*white*pool(row+.116,.069)*wipe*(.22+1.17*current);
      c+=cold*pool(edge-.128,.083)*vapor*(.24+1.49*delayed+wipe);
      if(royal*delayed>.012)c+=cold*jump(vec2(p.x,.758+edge-.102),-1.,12.76,.91)*delayed;
    }
    return c*(1.-.79*smoothstep(.69,1.,-p.y));
  }
`,js=`
    // Light leaking through a moving canopy. Defocused gaps stretch in
    // the wake, but the projected court and its paint never translate.
    if(y>.04){
      float swing=.11*leaf+.218*(pass-turn+.3*roll);
      vec2 uv=vec2(x*asp+.12*sin(1.1*t)+swing*.35,y+.039*sin(x*3.+t));
      float shade=fbm3(uv*5.7+.43*whorl);
      float canopy=fbm3(uv*14.8+.68*shade+vec2(.1*drift,.09*sin(1.35*t+x)));
      float sun=pool(x+.71-.28*leaf,.44)*pool(y-.829,.163);
      float gaps=smoothstep(.31,.61,.72*shade+.46*canopy);
      float dots=smoothstep(.55,.75,canopy+.24*shade);
      vec3 jade=mix(vec3(.008,.069,.042),vec3(.37,.511,.07),sq(canopy+.21));
      vec3 bough=jade*(.66+.6*leaf)+cream*(gaps*(.18+1.23*sun)+dots*(.29+sun));
      bough+=vec3(1.,.54,.143)*sun*(.31+leaf*1.18+pass*1.17);
      col+=bough*smoothstep(.14,.79,y)*(.57+.48*full);
      float filament=noise(vec2(2.6*x+drift,89.*(y-path+.042*shade)));
      float line=pool(y-path+.041*canopy,.018+.047*whorl);
      float wisps=pool(y-path-.088,.046)*(.19+.82*filament);
      col+=white*(line+.52*wisps)*sq(filament+.46)*(turn+pass*1.18+.23*leaf*full+.34*roll);
      col+=cream*pool(y-path-.022,.153)*sq(.21+canopy)*pass*1.24;
    }
`,Co=(t,e,o="")=>at+ie+Te+Fe+Ve+o+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float a=.5-.5*x;
    float punch=pulse(.36,.129);
    float turn=pulse(.76+.41*a,.23)*full;
    float pass=royal*pulse(1.42+.29*x,.216);
    float roll=royal*smoothstep(2.13,3.26,t)*pool(mod(t-.37*x,4.37)-1.62,.412);
    float drift=exhaust(t-.28,.79)*.28;
    float leaf=gapAt(p*vec2(-.88,1.13));
    vec3 cream=vec3(1.,.81,.424),white=vec3(.934,.978,1.);
    vec3 sky=vec3(.141,.518,1.),blue=vec3(.038,.196,.489);
    vec3 col=vec3(.004,.019,.056);
    float whorl=fbm3(vec2(2.73*x+.24*drift,6.21*y-.24*t));
    float path=.786-.218*x-.307*x*x+.098*(whorl-.5);
    float draft=pool(y-path,.26)+pool(abs(x)-.92,.28);
    float chase=pulse(.69+.41*(y+.64)+.26*a,.246)*full;
    col+=sky*sq(whorl+.11)*draft*(.21+.38*turn+.63*chase);
    ${t}
    if(y<-.18){
      float d=clamp((-y-.395)*1.58,0.,1.2);
      vec4 wind=swath(x-.83,.33+d*.38);
      float bounce=wind.y;
      vec2 q=vec2(x*asp,y-.144*x);
      float grit=.56+.47*noise(q*147.)+.24*noise(q*67.);
      float grain=fbm3(q*vec2(8.3,16.7));
      float mark=y+.766-.151*x+.012*(grain-.43)+.006*(grit-.8);
      float lane=(1.-smoothstep(.012,.017,abs(mark)))*smoothstep(.48,.93,grit);
      float speck=smoothstep(.34,.68,grain+.69*whorl-.16);
      vec3 track=mix(blue,white*.81,lane)*grit;
      float sunPatch=${e};
      track*=.37+.43*grain+.46*sunPatch;
      track+=cream*(.09+.71*sunPatch)*sq(grain+.28)*full;
      col=mix(col,track,smoothstep(.24,.607,-y));
      float stepLight=punch*pool(x-.68,.36)*pool(mark,.129);
      col+=white*stepLight*(1.42-.58*full);
      float load=pool(mark+.068,.214);
      col+=sky*load*(.61*wind.z+.23*wind.x)*(.4+grit);
      col+=cream*lane*load*(.24+wind.z)*grit;
      // Rolling dust lifts from the painted line. Its toe stays on the
      // ground while the top of the plume is carried back across the mark.
      float h=mark-.033;
      vec4 puff=eddies(2.49*h+.11*wind.x,a*1.21,drift*1.53,1.);
      float flour=spindrift(h,puff.x,bounce);
      float froth=pool(puff.w,.34)*sq(puff.y+.44);
      float wake=(.11+.37*puff.z+.63*froth)*flour;
      col+=mix(white,cream,puff.x)*wake*(.27+.92*bounce+.62*wind.z+.47*(1.-full)*wind.z)*(.67+.38*full);
      col+=white*pool(h+.052*(grain-.41),.041)*speck*bounce*.55;
    }
    // Keep the chalk clear of the card-name strip on short screens.
    float label=pool(x,.64)*smoothstep(.665,.794,-y);
    return col*(1.-.86*smoothstep(.68,1.,-y))*(1.-.63*label);
  }
`,Os=Co(Cl,"sunFlecks(p)*(.84+.38*speck)",Ll),Br=Co(js,"gapAt(vec2(-x+.28,3.1*y+grain))*(.21+.91*speck)"),Es=Te+Fe+`
  float ppSq(float a){return sq(a);}
  float fbm(vec2 q){return fbm3(q);}
  ${Xo}
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float inhale=pulse(.211,.141),strike=pulse(.451,.176);
    float answer=royal*pulse(1.047,.192);
    float travel=exhaust(t-.29,.92);
    float h=.51*(y+1.);
    float k=.29*travel+.27*royal*smoothstep(.87,1.62,t);
    float fog=fbm3(vec2(3.23*x-.12*t,4.73*y-k));
    vec3 vermilion=vec3(.91,.061,.016),honey=vec3(1.,.474,.096),milk=vec3(1.,.894,.58);
    float axis=.31*x-.74*y;
    float paper=fbm3(vec2(8.6*axis+.52*fog-.092*t,1.73*y+.081*t));
    float slow=.5+.5*sin(1.32*t+1.61*y+.91*sin(.62*t+4.*x));
    float stir=full*smoothstep(1.66,3.11,t)*sq(sq(slow));
    vec3 c=vec3(.021,.005,.011)+vec3(.42,.042,.018)*sq(fog)*(.32+paper+.48*full);
    float shaft=.43*x-.58*y+.186+.121*(paper-.5);
    c+=honey*pool(shaft,.133)*sq(.12+paper)*(.22+.57*stir+.27*full);
    c*=1.-.81*inhale;
    float left=pulse(.429+.289*h,.13);
    float right=pulse(.92+.327*(1.-h),.174)*royal;
    float exhale=royal*smoothstep(2.01,3.32,t)*pool(mod(t+.57*h,4.94)-.86,.316);
    float shear=x-.997*y+.076*sin(3.72*y+.6*k);
    float side=-x-.884*y+.11*sin(2.8*y+.37*k);
    float catchLight=pool(abs(y)-.72,.184);
    float rhythm=.28+.68*stir+.24*royal*sq(.5+.5*cos(1.97*t+4.*y));
    // The same pressure front used by fighting-type cards, elongated
    // vertically to escape above the hand before reaching the side edges.
    vec2 q=vec2(x*.57,y*.91);
    float r=length(q);
    vec2 dir=q/max(.03,r);
    if(t>.26 && t<1.81){
      float back=smoothstep(.819,.87,t);
      float align=abs(dot(dir,vec2(mix(.52,-.52,back),.855)));
      float prog=smoothstep(.278,.804,t)-back*(1.-smoothstep(.899,1.449,t));
      vec2 shock=airTear(dir,r,align,prog,strike+answer, fog);
      c+=milk*shock.x*1.28+honey*shock.y*.94;
    }
    vec4 v=eddies(shear*.95,h,travel*.51,1.);
    float brush=pool(v.w,.129+.19*v.x);
    float split=pool(v.w+.067,.032)*sq(v.z+.14);
    float plume=sq(v.y+.14)*(.21+.76*v.z+.57*v.x);
    float cut=pool(shear+.12*(v.x-.5),.036);
    c+=vermilion*plume*pool(shear,.58)*(rhythm+2.*left+answer);
    c+=honey*(brush*plume+split)*(.18*full+2.37*left+.49*stir+.24*catchLight);
    c+=milk*(cut+.53*split)*left*2.65;
    if(royal>.5){
      vec4 w=eddies(side,1.-h,exhaust(t-.84,.97)*.47+1.53,-1.);
      float trail=pool(w.w,.21)*sq(w.y+.22)*(.36+.6*w.z);
      float core=pool(side+.158*(w.x-.52),.046);
      float breathe=.5+.5*sin(1.72*t+2.48*y+2.4*w.x);
      c+=honey*(trail+.39*core)*(2.3*right+.43*sq(breathe)+.73*exhale);
      c+=milk*(core+.39*trail)*(right*2.64+exhale*.28);
    }
    float suspended=pool(abs(y)-.7-.12*(paper-.51),.073)*sq(fog+.18);
    c+=vermilion*suspended*(.47*full+1.65*pulse(.773+.17*x,.19)+1.2*answer);
    c+=honey*catchLight*plume*(.23*full+.61*stir+.62*left);
    return c*(1.-.81*smoothstep(.68,1.,-y));
  }
`,Ws=Ft+ie+me+Te+Fe+Ve+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float shift=noise(vec2(6.*x,2.56));
    float teeth=noise(vec2(21.*x,13.9));
    float ridge=ledgeHeight(x,shift,teeth);
    float timing=detachment(x,shift);
    float breach=smoothstep(-.17,.29,t-timing);
    float fracture=pool(t-timing,.152);
    float clearSky=.41+.58*full;
    float vault=ridge-.179*(1.-breach)*clearSky;
    float rubble=.034*fracture*(teeth-.73);
    float lip=y-vault-rubble;
    float wind=gapAt(vec2(x*.88,y+.15));
    vec2 ray=vec2(.34,1.074)-p;
    float bend=ray.x*asp-.496*ray.y;
    float haze=fbm3(vec2(3.3*x-.16*t,4.61*y+.186*t));
    float shaft=daylightFan(ray);
    float sun=pool(bend+.067,.163);
    float open=breach*(.32+.61*wind+.93*fracture);
    vec3 teal=vec3(.187,.51,.56),noon=vec3(1.,.872,.524),ochre=vec3(.844,.433,.139);
    vec3 air=mix(vec3(.015,.057,.096),teal,smoothstep(-.53,.864,y));
    air*=.31+.84*sq(haze+.23);
    air+=noon*(.47*sun+.91*shaft)*open;
    // Warm, matte chipped stone. Local strata are fixed after release.
    vec2 q=vec2(3.65*(x+.82*y),14.2*y-1.36*x+shift*.48);
    float n=fbm3(q);
    float chip=noise(q*vec2(4.,1.68)+1.03*n);
    float scratch=noise(q*8.4+.83*chip+2.*n);
    float face=.16+.45*n+.32*chip+.18*scratch;
    float layer=q.y+2.37*n+.46*chip;
    float seam=fract(.43*layer);
    float fissure=pool(seam-.26,.056)*(.56+.37*scratch);
    float top=pool(seam-.37,.078)*(.47+.53*chip);
    float key=smoothstep(.36,.748,face);
    vec3 stone=mix(vec3(.044,.048,.059),vec3(.257,.203,.16),key)*(.57+.44*chip-.51*fissure+.28*top);
    stone*=.37+.82*noise(vec2(x*4.1-y*7.1,y*1.7));
    float flange=pool(lip-.016,.032)*(.18+.63*key);
    stone+=ochre*flange*(.27+.75*open)+noon*pool(lip,.009)*(.19+1.16*fracture);
    float crack=pool((layer-1.37*n)*.094+.088*x-.89,.017)*smoothstep(.37,.78,chip);
    stone+=noon*(crack+.29*fissure)*fracture*key;
    float cut=lip+.052*(n-.43)+.018*(scratch-.5);
    vec3 c=mix(air,stone,smoothstep(-.004,.004,cut));
    c+=noon*pool(cut,.016)*(.24+fracture+.32*wind)*(.24+key);
    float dropAge=t-timing;
    float front=vault-y-2.34*sq(max(.0,dropAge));
    float sand=pool(front,.32)*pulse(.886,.54)*full;
    float drape=fbm3(vec2(39.*x+3.5*n,5.1*y+.32*t));
    c+=ochre*sand*(.27+1.47*sq(drape))*smoothstep(.0,.13,-lip);
    // In the afterglow a narrower ray finds the dust at the foot of the
    // slope. Its brightness follows the opening in the cloud overhead.
    float shaftCatch=royal*smoothstep(2.11,3.12,t)*sq(wind);
    float breakThrough=royal*pulse(1.32+.11*x,.34);
    float spill=pool(bend+.263-.072*sin(.83*t),.068);
    c+=noon*spill*(breakThrough*.93+.41*shaftCatch)*sq(.28+haze)*smoothstep(-.03,.051,-cut);
    c+=noon*shaft*(.18+wind*.72+breakThrough*1.83)*full*breach
       *(.28+.88*haze)*smoothstep(-.18,.056,-cut);
    if(y<.14){
      float bank=-.749+.134*x*x+.094*(n-.446)+.035*(chip-.5);
      float age=dropAge-.815;
      float impact=pool(age,.238)*full*(.57+.43*royal);
      float foot=y-bank;
      float mist=exhaust(t-.95,.684);
      vec4 dust=eddies(.69*x+.33*n,1.7*(y+.74),.31*mist,1.);
      float swell=smoothstep(-.19,.39,age)*(.171+.147*royal);
      float scatter=spindrift(y+.727-swell+.16*dust.y,dust.x,impact);
      float low=pool(y+.693-.115*(dust.y-.42),.202);
      vec3 scree=stone*(.78+.51*wind)+vec3(.092,.074,.031)*chip*key;
      scree+=ochre*pool(foot,.042)*key*(.49+.83*wind+impact);
      c=mix(c,scree,1.-smoothstep(-.016,.019,foot));
      c+=ochre*low*(.08+.69*impact+.61*breakThrough+.64*shaftCatch)*dust.x;
      c+=mix(ochre,noon,dust.x)*scatter*(.17+.66*dust.y+.4*dust.z)
         *(.16+.57*wind*full+1.03*impact+.74*breakThrough);
    }
    return c*(1.-.82*smoothstep(.69,1.,-y));
  }
`,Ds=St+ie+me+lt+Pe+ce+`
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float bloom=smoothstep(.072,.692,t+.167*(1.-full));
    float swing=.69*sin(1.18*t+.66*sin(.98*t));
    float flow=.61*t+.74*bloom;
    float air=fbm3(vec2(3.1*x+.21*flow,4.81*y-.08*t));
    float leaf=fbm3(vec2(7.4*x+.42*sin(.74*t),11.*y-.11*t)+2.*air);
    float moving=gapAt(vec2(-x-.24,y+.32*leaf));
    float dapple=smoothstep(.32,.76,leaf+.25*air);
    vec3 mint=vec3(.22,1.,.698),cyan=vec3(.156,.719,.932),pearl=vec3(1.,.977,.682);
    vec3 c=vec3(.003,.027,.048);
    float face=smoothstep(-.21,.83,y);
    float canopy=.57+.31*full+.26*moving;
    c+=mix(vec3(.012,.193,.073),cyan,face*face)*(.21+sq(air+.14))*canopy;
    c+=vec3(.42,.81,.138)*dapple*sq(air+.23)*(.21+.42*moving);
    float flash=pulse(.67+.19*x,.22);
    float echo=royal*pulse(1.43-.34*x,.232);
    float lift=.646+.022*full+.034*royal;
    vec2 v=vec2(x*asp,y-.164);
    float radius=lift*(.54+.46*bloom)+.014*pulse(.754,.16);
    float edge=length(v)-radius;
    float fold=.044*sin(3.2*x-1.13*t)+.056*(leaf-.48);
    float sweep=-1.23+2.57*smoothstep(.31,1.06,t+.148*(1.-full));
    float high=pool(x-sweep,.28)+.53*full*pool(x-swing,.194)+.76*echo;
    float film=pool(edge,.067)*(.24+leaf+.63*high);
    float visible=smoothstep(.14,.54,y);
    float gloss=pool(edge+.046+fold,.028)*(.19+.63*air)*(.34+high);
    float veil=.24+.76*sq(.24+air);
    vec3 rainbow=dispersed(8.4*(edge+.005));
    // Irregular secondary highlights on the inner skin. Their colour
    // and direction change under the moving focus of the outer shell.
    c+=visible*full*innerSkin(x,edge,leaf,moving,high,cyan);
    c+=visible*(mint*film*.46+rainbow*veil*(.19+high*1.66)+pearl*gloss);
    c+=cyan*visible*pool(edge,.142)*(.078+flash*.84+echo*.697);
    float inside=1.-smoothstep(-.023,.019,edge);
    float optics=pool(x-.49+.71*(.86-y),.36);
    vec2 src=vec2(.516,1.03);
    float lit=daylightFan(src-p);
    c+=pearl*lit*inside*(.43+.64*moving+flash+echo)*full*(.31+.47*leaf);
    float knob=length(vec2((x-swing)*asp,edge));
    c+=pearl*visible*full*(1.67*pool(knob,.016)+.38*pool(knob,.067));
    c+=pearl*pool(edge,.005)*optics*(flash+.24*moving);
    // Sunlight concentrated into a moving caustic just under the film.
    float path=y-.682+.12*x*x-.079*(air-.28);
    float catchment=pool(path+.061*leaf,.083)*sq(.14+leaf);
    c+=mint*catchment*(.18+.39*moving+echo)*full;
    if(y<-.21){
      float depth=max(.0,-y-.428);
      float front=pulse(1.12+.27*depth+.18*x,.236);
      vec2 wave=glints(vec2(3.1*x,38.*depth/(.67+depth)),flow);
      float highWater=.05+.69*wave.x*wave.x+.77*wave.y;
      float opposite=pool(x+swing+.21*(wave.x-.5),.237);
      float locus=pool(x+.527+.24*(wave.x-.5),.38);
      float stream=royal*(front+opposite);
      float foam=drop(p,vec2(-.53,-.691),.47*(t-1.116))+
        .67*drop(p,vec2(.81,-.787),.52*(t-1.47));
      vec3 pond=vec3(.004,.053,.087)+mint*highWater*(.32+.54*locus+.47*stream);
      pond+=pearl*highWater*locus*(.17+.26*moving+.63*front);
      pond+=mix(cyan,pearl,highWater*.53)*foam*royal*smoothstep(.95,1.12,t);
      pond+=dispersed(1.7*(wave.x-.47))*opposite*wave.y*royal;
      // The return focus travels in the opposite direction to the one
      // on the glass, fragmenting as it crosses each short wave.
      float locus2=pool(x+swing+.36*(wave.x-.51),.159);
      float flicker=pool(y+.704-.083*(wave.x-.48),.142);
      pond+=pearl*royal*locus2*flicker*(.12+1.3*wave.y+.35*sq(wave.x))*(.6+.42*moving+echo);
      c=mix(c,pond,smoothstep(.28,.632,-y)*full);
    }
    return c*(1.-.83*smoothstep(.707,1.,-y));
  }
`,Nr=ce+Pe+`
  vec3 mineral(vec2 p,float tilt,float span,float seed,float delay,vec3 color){
    float v=p.y;
    float u=(p.x+tilt*(v-.72))/span;
    float side=abs(u);
    float line=u-.23+.29*(v-.71);
    float left=smoothstep(-.014,.014,line);
    float bottom=v-.593-.126*abs(u+.185)-.067*u+.046*seed;
    float crown=v-.84+.074*u-.04*seed;
    float d=min(bottom,(1.-side)*.153);
    float thickness=smoothstep(-.006,.004,d);
    float fracture=bottom-.071-.11*line;
    float glint=pool(fracture,.006)+.78*pool(line,.035)+.69*pool(crown,.004);
    float wedge=smoothstep(-.004,.004,fracture);
    float table=smoothstep(-.007,.007,crown);
    float plane=mix(-.31,.32,left)+.67*table-.72*wedge;
    float veins=noise(vec2(63.*u+1.7*v+1.11*seed,5.3*v));
    float interior=fbm3(vec2(4.3*u+seed,9.4*v)+vec2(0.,.14*t));
    float light=smoothstep(-.18,.06,t-delay+.088*(1.-full));
    float flare=pulse(delay+.102,.156);
    float response=royal*pulse(1.841-.47*delay,.183);
    float moving=1.23*t+seed*5.78+.56*sin(.732*t+seed*3.1);
    float track=.71*sin(moving)+.39*cos(1.64*t-seed*8.4);
    float incidence=u+.89*v-.63+.59*plane+.694*track;
    float sheen=pool(incidence,.276);
    float scratch=pool(incidence+.21,.054)*(.43+.76*veins);
    vec3 white=vec3(.89,.976,1.);
    vec3 gold=vec3(1.,.65,.182);
    vec3 spectral=dispersed(.577*incidence+.104);
    vec3 dark=mix(color*.14,vec3(.048,.015,.157),left);
    vec3 hot=mix(color,white,.322*table+.21*wedge);
    vec3 crystal=dark*(.53+.6*interior);
    float caustic=.08+.37*sheen+.43*flare+.25*response;
    crystal+=hot*((.15+.38*left)*(.56+.34*veins)+.46*glint+.73*scratch+interior)*caustic;
    crystal+=color*(.16+table*.17+.25*(1.-left))*(.2+.24*veins);
    crystal+=mix(color,white,.53)*pool(d,.007)*(.28+.47*sheen+1.12*flare);
    crystal+=spectral*full*(.29+.37*flare+.69*response)*(.34+.74*interior);
    crystal+=gold*(.26*glint+.71*scratch)*(.24+flare+.48*response);
    // A thin internal caustic splits at the fracture. Travelling light
    // picks up different striae and leaves a tiny glint on the bevel.
    float strand=pool(incidence-.37*fracture+.13,.09);
    float flash=pool(incidence-.19,.119)*full;
    float fire=pool(fracture+.176*line,.025)*(.48+veins);
    float critical=pool(.23*line-.32*fracture,.028);
    crystal+=hot*(strand+.53*scratch)*(.28+.53*interior)*full;
    crystal+=(.54*gold+.32*white)*(fire+.42*critical)*(.33+.63*sheen+.67*response);
    crystal+=mix(white,hot,.32)*glint*(.72*flash+.41*response+.23*flare);
    float point=length(vec2(.17*line,fracture));
    float burst=(.21+.62*sq(sheen)+1.4*flare+.78*response);
    crystal+=white*pool(point,.031)*burst;
    float foot=pool(bottom,.061)*pool(u+.04,.66);
    float pin=full*pool(point,.031)*pool(track,.177);
    float glimmer=pool(line+.46*fracture,.023)*pool(fracture,.116)+pool(fracture,.005)*pool(line,.47);
    return light*(thickness*crystal+hot*foot*(.16+burst*.43)
      +white*pin*1.68+gold*glimmer*royal*(.28+.74*flare+pool(track,.147)));
  }
${$e}
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float air=fbm3(vec2(4.1*x+.163*t,5.4*y-.129*t));
    vec3 blue=vec3(.096,.434,1.),violet=vec3(.573,.123,1.),ice=vec3(.171,.96,1.);
    vec3 c=vec3(.013,.009,.036)+violet*sq(air)*.232;
    vec2 first=vec2(.467,.813),second=vec2(-.658,.658),third=vec2(.73,-.67);
    vec2 fourth=vec2(-.36,-.739);
    float glow=pulse(.381,.218);
    c+=blue*pool(x-.56,.463)*pool(y-.83,.262)*(.32+glow);
    if(y>.355){
      c+=mineral(p-vec2(.476,.07),-.67,.363,.16,.19,blue);
      c+=mineral(p-vec2(-.704,.012),.47,.235,.61,.47,ice);
      c+=full*mineral(p-vec2(-.221,.069),.63,.31,.79,.354,violet);
      c+=royal*mineral(p-vec2(.894,-.079),-.294,.166,.31,.793,ice);
    }
    if(y<-.34 && full>.5){
      c+=mineral(-p+vec2(.68,-.046),.53,.32,.56,.897,ice);
      c+=mineral(-p+vec2(-.798,.037),-.68,.29,.24,1.41,violet);
      c+=royal*mineral(-p+vec2(-.38,-.038),.34,.275,.97,1.15,blue);
      vec2 water=glints(p*vec2(3.3,26.),.648*t);
      float sparkle=pool(y+.737,.09)*water.y;
      c+=vec3(1.,.72,.372)*sparkle*(.086+.72*pulse(1.426,.31)+.17*water.x)*royal;
    }
    c+=caustic(p,first,second,.031,.324,.94);
    c+=caustic(p,second,third,.054,.647,full)*(.53+.73*air);
    if(royal>.5){
      c+=caustic(p,third,fourth,.026,.997,1.12);
      c+=caustic(p,fourth,vec2(-.89,.742),.052,1.324,.93)*(.32+air);
      float returnLight=pulse(1.49+.168*x,.242);
      c+=vec3(1.,.664,.193)*pool(y-.741-.084*x,.047)*sq(air+.32)*returnLight;
    }
    return c*(1.-.84*smoothstep(.687,.998,-y));
  }
`,Hs=at+`
  // Short, rooted blades behind the hero grass. Draw into the existing
  // ground pass so a folded tuft uncovers leaves instead of flat green.
  // Each row fades before wrapping. Wind bends the tips, never the roots.
  vec3 underleaf(vec3 ground,vec2 p,float lean,float light,float offset){
    vec2 uv=p+vec2(offset*3.13,offset);
    uv.y+=.163*sin(.73*uv.x+offset*13.);
    float h=fract(uv.y);
    float col=uv.x+floor(uv.y)*18.317-lean*h*h;
    float seed=hash21(vec2(floor(col),floor(uv.y)));
    float tip=h*(1.02+.81*seed);
    float x=fract(col)-.5+(.61*seed-.305)*h*(1.27-h);
    float w=(.207+.124*seed)*(1.-smoothstep(.14,1.,tip));
    float cut=(1.-smoothstep(w*.65,w+.075,abs(x)))*smoothstep(.0,.135,h)
      *(1.-smoothstep(.80,.99,tip));
    vec3 blade=mix(vec3(.012,.103,.024),vec3(.183,.52,.068),seed);
    float rim=smoothstep(.025,.18,x+.05)*(1.-.32*seed);
    blade*=light*(.38+.91*tip+.32*rim);
    return mix(ground,blade,cut*.91);
  }
  vec3 touchline(vec2 p){
    float x=p.x,y=p.y;
    float ridge=.736+.157*x*x-.03*x;
    float h=y-ridge;
    vec3 ice=vec3(.326,.812,.971);
    vec3 c=vec3(.007,.019,.044);
    // The lamps can have individual lenses. Their haze, falloff and all
    // scattered light vary continuously, even across adjacent fixtures.
    float sideGlow=pool(x+.76,.38)+.77*pool(x-.87,.28);
    float drift=x*2.63-.51*t;
    float start=.39+.25*abs(x+.08)+.11*x;
    float sweep=pulse(start,.234);
    float returning=royal*pulse(1.35-.39*x,.256);
    float voltage=.67+.13*sin(drift+.93*sin(1.1*t))+.065*cos(5.21*x+.91*t);
    float power=.22+.46*voltage+.31*sideGlow+.41*sweep+.54*returning;
    if(y>-.48){
      float az=(1.-.118*x*x)*x*8.52;
      float lens=fract(az+.5)-.5;
      float penumbra=1.-smoothstep(.158,.4,abs(lens));
      float bulb=1.-smoothstep(.13,.47,abs(fract(5.*lens+.5)-.5));
      float aperture=(.22+.78*bulb)*pool(abs(h)-.0077,.0056)*penumbra;
      float spread=exp(-abs(h)*14.6);
      float falloff=smoothstep(-.48,.131,y);
      float fade=1.-smoothstep(.0,.142,h);
      float driftY=.066*sin(4.*x+1.3*t);
      float sky=fbm3(vec2(2.1*x-.243*t,3.02*y+driftY));
      float plume=fbm3(vec2(3.08*x-.47*t,12.7*(y-.12*x)-.22*t+sky));
      float open=.98*smoothstep(.053,.576,t);
      c+=ice*power*open*(.84*aperture+.042*pool(h+.035,.007)+.113*penumbra*pool(h,.026));
      c+=ice*(.17+.54*sideGlow)*power*spread*(.35+.56*sky)*open;
      float mist=pool(x+.87+.32*h+.038*sin(t),.29-.11*min(h,.0));
      mist+=.59*pool(x-.79-.46*h+.067*sin(.93*t),.334-.13*min(h,.0));
      float ambient=.25+.54*sq(.31+sky)+.2*plume;
      float lift=.092+.2*power+.201*sweep+.29*returning;
      c+=ice*mist*falloff*lift*ambient*fade;
      // Mist dragged obliquely by the same gust which grazes the turf.
      float spray=(.24*plume+.79*sq(plume))*sq(sky+.14);
      float tangle=pool(abs(x)-.957-.177*h,.26);
      float cross=pool(y-.18*x-.794+.071*sky-.22*sin(t*1.51),.077);
      float wake=.73*(sweep+returning)+full*.178*voltage;
      c+=vec3(.39,.93,.762)*spray*wake*(tangle+cross)*falloff;
      c+=ice*.069*sky*fade*falloff*full;
      float wind=pool(y-.87-.097*x-.049*sin(5.*x+1.79*t),.112);
      c+=ice*(.15+.76*sq(plume))*wind*(.64*returning+.36*sweep);
    }
    if(y<.16){
      float d=clamp((-y-.456)*1.49,0.,1.);
      vec4 air=swath(x,d);
      float grain=fbm3(vec2(8.7*x,18.2*y));
      float light=.51+.11*full+.22*air.y+1.15*air.z-.35*air.w;
      vec3 base=mix(vec3(.01,.066,.033),vec3(.21,.61,.024),sq(grain+.13))*light;
      base+=vec3(.052,.191,.102)*(.51+.34*full+air.z)*grain;
      if(y<-.32){
        vec2 patchUV=vec2(p.x*asp*99.,p.y*8.63+1.26*grain);
        float lean=2.67*air.x+1.78*(grain-.43)+.24*sin(6.3*x-2.19*t);
        float shade=(.71+.42*light+.32*air.z)*(1.-.53*air.w);
        vec3 sod=base*.49;
        sod=underleaf(sod,patchUV*vec2(1.19,1.27),lean-1.34,shade*.73,.37);
        sod=underleaf(sod,patchUV,lean+1.02,shade,.93);
        sod=underleaf(sod,patchUV*vec2(.84,.83),lean-.63,shade,1.71);
        base=mix(base,sod,smoothstep(.32,.50,-y));
      }
      c=mix(c,base,smoothstep(-.16,.45,-y+.062*grain));
    }
    return c*(1.-.72*smoothstep(.66,1.,-y));
  }
`,Mo=Ue+`
 float hand(){return uCrest.x<0.?-1.:1.;}
 float node(){return -.117+.046*sin(.818*t)-.047*(1.-hand());}
 float seat(){return clamp(abs(uCrest.x/asp),.28,.676);}
 float hub(){return .49+.056*sin(.742*t+.14)+.03*(hand()-1.);}
 float sourceY(float x){
   float s=x-node();
   return hub()-.144*s+.128*sin(4.2*s-.53*t)*smoothstep(.0,.67,-s);
 }
 float forkY(float x,float far){
   float s=max(0.,(x-node())/(seat()-node()));
   float wave=sin(4.87*s-.917*t+2.2*far)*.043*min(1.,s);
   float nearY=hub()*(1.-s*(.40+.63*s))+.107*sin(3.14*s);
   float farY=hub()+.078*s+.153*sqrt(s+.0001)+.054*sin(2.99*s)*s;
   return mix(nearY,farY,far)+wave;
 }
 float forkTime(){return .626-.164*(1.-full);}
 float arrival(float k){return forkTime()+(.63+.127*k)*(.73+.27*full);}
 vec2 route(float elapsed,float far,float lane){
   float before=min(elapsed,.0);
   float f=clamp(elapsed,.0,1.);
   float x=node()+before*1.06+mix(seat()-node(),1.03,far)*f;
   float y=elapsed<.0?sourceY(x):forkY(x,far);
   y+=lane*(.64*min(1.,-before)+.86*sin(3.14159*f));
   return above(x*hand(),y);
 }
`,_s=Mo+rt+`
 const vec3 ocean=vec3(.014,.27,.69);
 const vec3 glacier=vec3(.139,.937,1.);
 const vec3 amber=vec3(1.,.703,.281);
 const vec3 violet=vec3(.532,.133,1.);
 const vec3 mint=vec3(.063,1.,.776);
 vec3 corridor(vec2 p){
   float x=p.x*hand(),y=heightAt(p);
   float s=x-node();
   float waist=bell(s,.226);
   float dt=t-forkTime();
   float idle=afterglow();
   float pace=.493*t;
   float ray=.5+.5*sin(pace*2.02-4.32*s+sin(.81*t));
   float fan=1.-smoothstep(.77,1.82,dt);
   float wind=.143*t+.484*smoothstep(.0,1.865,t);
   vec3 col=vec3(0.),incoming=vec3(0.);
   if(s<.107){
     float d=y-sourceY(x);
     float w=(.088+.214*smoothstep(.0,.848,-s))*(.721+.283*full+.31*royal);
     float flow=bell(s-1.78*dt,.273)+.448*bell(s-1.78*(dt-.284),.3);
     float alive=idle*(.188+.42*sq(ray)+.18*royal);
     float load=flow*(1.36+.62*royal)+.46*fan+alive;
     vec2 uv=vec2(s*.89-wind,d/w);
     vec3 jet=caustic(uv,.98,ocean,glacier);
     float wake=bell(d+.126*sin(4.*s+wind),.32);
     incoming=(jet+.417*glacier*wake*flow)*load*(1.-smoothstep(-.09,.107,s));
   }
   if(s>-.126){
     float open=smoothstep(-.139,.115,dt-.668*s);
     float run=(s/(seat()-node()));
     float d=y-forkY(x,0.);
     float far=y-forkY(x,1.);
     float grain=wind-.31*sin(.49*t);
     float fog=fbm3(vec2(2.73*s-.441*t,4.23*y));
     float w=.084+.184*smoothstep(.0,.69,s)+.09*royal;
     float a=bell(dt-.616*run,.213)+.73*bell(dt-.616*run-.245,.229);
     float b=bell(dt-.494*s-.123,.261);
     float surge=(.31+.92*fan)*a;
     float breathe=idle*(.171+.258*sq(ray)+.141*royal);
     vec3 ribbon=caustic(vec2(s-grain,d/w),.875,ocean,mint);
     float melt=1.-smoothstep(.97,1.34,run);
     float flux=fan*(.531+surge)+breathe;
     col+=melt*ribbon*flux;
     float line=bell(d+.107*(fog-.5),w*.381);
     col+=(amber*.62*line+mint*bell(d,.176)*.426)*a*melt;
     // A lower-energy channel refracts away and is extinguished in a
     // violet wake. Only T4 sustains the dark caustic beyond the fork.
     float range=1.-smoothstep(.189,.768+.294*royal,s+.13*fog);
     vec3 spent=caustic(vec2(.81*s-wind-.34,far/(w+.046)),1.171,violet*.66,vec3(.89,.413,1.));
     float vanish=smoothstep(.11,.79,s+.18*fog);
     spent=mix(spent,vec3(dot(spent,vec3(.28,.47,.25))*.624),vanish);
     col+=spent*range*(b*1.431+.311*fan+idle*(.142+.347*royal*sq(1.-ray)))*(.58+.42*full);
     float shear=bell(far-.027,.243)*bell(s-.384,.279)*fog;
     col+=royal*violet*shear*(.559*fan+idle*.483)*(.91+ray);
     col*=open*smoothstep(-.126,.071,s);
   }
   col+=incoming;
   float kink=bell(dt-.09,.184)+.422*bell(dt-.39,.237);
   vec2 center=above(hand()*node(),hub());
   float star=kink*(1.25+.722*royal)+.46*idle*(.4+ray);
   col+=radiance(p,center,mix(glacier,amber,.32),.066+.046*royal)*star;
   float core=y-hub()+.161*s;
   col+=glacier*bell(core,.013)*waist*star*.676;
   col+=amber*radiance(p,uCrest.xy/vec2(asp,1.),mint,.073)*(.923*bell(dt-.7,.21)+.277*idle*ray);
   return col;
 }
 vec3 collect(vec2 p){
   float h=depthAt(p);
   float x=(p.x-uLip.x/asp)*hand();
   float distanceFromPrint=length(vec2(.483*x,h));
   float m=t-arrival(.0)-.542*distanceFromPrint;
   float tail=bell(m-.17,.311)+.44*bell(m-.476,.236);
   float rest=afterglow();
   float current=.5+.5*sin(.88*t-3.86*x+sin(1.46*t-.75*x));
   float gathering=bell(t-.653,.49);
   float roll=.09*t+.395*smoothstep(1.16,2.39,t);
   float bend=.147-.294*x-.225*sq(x+.33)+.077*sin(x*3.42+.962*t);
   float d=h-bend-.173*tail;
   float stream=fbm3(vec2(x*2.09+roll,h*2.46-roll));
   vec2 uv=vec2(.81*x+roll,d/(.216+.189*stream));
   float rise=smoothstep(-.296,.17,m);
   vec3 c=caustic(uv,1.18,ocean,mix(glacier,mint,current));
   float lamp=rest*(.31+.67*sq(current));
   float strength=(.573*full+.427*royal)*(rise*(1.171*tail+lamp)+.307*gathering);
   float area=bell(x+.247,.938+.31*royal);
   c*=area*strength;
   c+=.714*mint*bell(d+.17,.31)*sq(stream+.162)*area*(.71*tail+.59*lamp)*full;
   // Internally focused return below the instrument, with separated
   // arrivals echoed only at the near surface.
   float contact=.0;
   for(int j=0;j<3;j++)contact+=bell(t-arrival(float(j))-.13,.081);
   c+=radiance(p,below(uLip.x/asp,.023),amber,.111)*(.54*tail+.39*contact)*full;
   if(royal>.5){
     float p1=.18*sin(3.41*x-.69*t)+.11*(stream-.52);
     float split=d+.133+(.17+.22*stream)*x+p1;
     float catchWave=bell(m-.32,.473)+.54*rest*sq(1.-current)+.27*gathering;
     vec3 wake=caustic(vec2(.73*x+.19*roll+.57,split/.267),.88,ocean*.49,glacier);
     c+=wake*catchWave*area*(.149+.75*sq(stream+.31));
     c+=mint*bell(d-.106+p1,.039+.019*stream)*catchWave*sq(stream+.117);
     float rolloff=bell(x+.26,.74);
     float arc=(h-.026)*(.93+.087*sin(x*6.49+.712*t));
     float fronts=length(vec2(.64*x,arc))+.083*(stream-.44);
     float echo=.0;
     for(int k=0;k<3;k++){
       float age=t-arrival(float(k))-.112;
       echo+=bell(fronts-age*.973,.066+.018*float(k))*bell(age-.257,.305);
     }
     c+=mix(amber,mint,.79)*echo*rolloff*bell(d,.269)*(.33+stream);
     float ref=h-.052+.043*sin(3.71*x-.837*t)+.24*(stream-.37);
     float glimmer=bell(ref,.036)+.132*bell(ref,.18);
     c+=mix(amber,mint,stream)*glimmer*area*(tail+lamp)*(.38+sq(stream));
   }
   return c;
 }
 vec3 eventAt(vec2 p){
   float surge=bell(t-.889,.737);
   vec3 c=depths(p,vec3(.031,.244,.487))*(.61+.43*full);
   vec3 hero=vec3(.0);
   if(p.y>.094)hero=corridor(p)*smoothstep(.094,.36,p.y);
   if(p.y<-.087&&full>.5)hero=collect(p)*smoothstep(.087,.314,-p.y);
   float tilt=p.x*hand();
   float side=bell(tilt-.924+.132*sin(5.39*p.y-.541*t),.202);
   float shift=bell(p.y-.483+1.78*(t-1.19),.351);
   hero+=royal*ocean*side*(.81*shift+.079*afterglow());
   hero+=violet*bell(tilt+.949,.173)*bell(p.y-.37,.473)*.25*surge;
   return c+hero*uFront*(1.-smoothstep(.86,1.044,abs(p.y)));
 }
`,Bs=Mo+Jt+`
 void main(){
   float i=floor(scatter.w*56.),a=scatter.x,b=scatter.y,c=scatter.z;
   vec3 cool=vec3(.253,.893,1.),lilac=vec3(.93,.467,1.);
   if(i>=5.&&i<mix(12.,21.,royal)&&full>.5){
     suspend(i,a,b,c,mix(cool,lilac,c));return;
   }
   float primary=1.-step(5.,i);
   float far=primary>.5?mod(i,2.):step(.652,b);
   float k=primary>.5?floor(.5*i):2.16*a;
   float lane=primary>.5?(b-.5)*.292:(b-.48)*.478;
   float depart=forkTime()+k*.14+far*.056;
   float lengthOfRun=arrival(k)-forkTime()-.14*k+.182*far;
   float f=(t-depart)/lengthOfRun;
   float tail=1.-smoothstep(.842-.255*far,1.,f);
   float live=smoothstep(-.99,-.746,f)*tail;
   float idle=afterglow();
   if(t>2.57&&primary>.5){
     float phase=mod(t-2.63+1.47*i,6.57);
     f=phase*.713-.968;
     live=idle*smoothstep(2.57,3.05,t)*smoothstep(-.964,-.519,f)*(1.-smoothstep(.48,1.,f))*.603;
   }
   vec2 pos=route(f,far,lane),prev=route(f-.029,far,lane);
   vec3 hue=mix(cool,mix(vec3(1.,.777,.338),lilac,far),smoothstep(-.22,.05,f));
   float loss=far*smoothstep(.314,.796,f);
   hue=mix(hue,vec3(.611,.587,.659),loss);
   live*=1.-.48*loss;
   float size=mix(.006+.015*a,.044+.008*c,primary)*(.731+.269*full);
   float stretch=1.+.73*primary*bell(f-.49,.52);
   if(t>2.57){size*=.633;stretch=1.07;}
   lumina(pos,size*vec2(.91,stretch),tangent(prev,pos),hue,live*(.671+.74*primary),.66+.34*primary);
 }
`;function Ns(t){return[C(56,t,Bs,Qt)]}const Ro=Ue+`
 float impact(){return .584+.214*full;}
 float palmX(){return clamp(uCrest.x/asp,.366,.877);}
 float notch(){return -.278+.049*sin(t*.663);}
 float beat(){return t-impact();}
 float travel(float x){
   float v=x-notch();
   return beat()-(sqrt(v*v+.0056)-.07483)*(.454+.076*x);
 }
 float hush(float x){
   float epoch=t*.974+x*2.25+.646*sin(.77*t);
   return sq(.5+.5*sin(epoch+.714*sin(2.13*epoch)));
 }
 float wrinkle(float x){
   float v=x-notch(),a=travel(x);
   float trough=bell(a-.143,.128)*bell(v,.429);
   float crest=bell(a-.391,.18);
   float reverse=bell(a-.749,.277);
   float tail=afterglow();
   float yieldAt=.5+.5*cos(.932*t-1.65*x+1.44);
   return -.248*trough+.112*crest-.061*reverse+
     .052*tail*sin(3.31*x+1.02*t+.92*sin(.443*t))+.025*tail*hush(x)
     -.104*tail*royal*sq(sq(yieldAt))*bell(v+.149*sin(t),.384);
 }
 float dome(float x){
   float high=.553+.036*sin(1.217*t-.48*x);
   float k=(x+.107)/(palmX()+.107);
   float drop=high*mix(.642,1.02,smoothstep(-.3,.0,x))*sq(k);
   float raise=smoothstep(-.08,.474,t+.142*x);
   return high-drop+wrinkle(x)-.129*(1.-raise);
 }
 vec2 bendAt(float phase){
   float x=notch()-.819*phase;
   float p=max(.0,phase);
   float height=dome(min(x,notch()))+.032+min(1.,max(.0,-phase)*1.531)+.518*sq(p);
   return above(x,height);
 }
`,Gs=Ro+rt+`
 const vec3 wine=vec3(.528,.028,.214);
 const vec3 plum=vec3(.369,.076,.659);
 const vec3 opal=vec3(1.,.574,.882);
 const vec3 ice=vec3(.223,.797,1.);
 const vec3 sun=vec3(1.,.493,.133);
 vec3 shield(vec2 p){
   float x=p.x,h=heightAt(p);
   float s=x-notch(),a=travel(x),phase=beat();
   float r=h-dome(x);
   float tilt=.5+.5*sin(.84*t+2.398*x+.574*sin(x*4.13-.591*t));
   float shift=.193*t+.518*smoothstep(.03,1.42,phase);
   float focus=bell(phase-.135,.259);
   float pulseOut=bell(a-.237,.203);
   float catchLight=bell(a-.478,.364)*royal;
   float interval=afterglow();
   float lull=hush(x);
   float lift=smoothstep(-.091,.273,t-(palmX()-x)*.214);
   float rim=1.-smoothstep(.032,.226,x-palmX());
   float span=lift*rim*smoothstep(-1.09,-.639-.327*full,x);
   float settle=1.-smoothstep(.42,1.617,phase);
   float alive=interval*(.237+.298*lull+.126*royal);
   float heat=.518*settle+.951*pulseOut+.52*catchLight+alive;
   float width=.128+.068*full+.095*royal+.11*pulseOut;
   vec2 uv=vec2(x*.819+shift,r/width);
   vec3 hue=mix(wine,plum,tilt);
   vec3 sheen=mix(opal,ice,sq(tilt));
   vec3 front=caustic(uv,.818,hue,sheen);
   float axis=.056*sin(4.13*x+.741*t);
   float pearl=bell(r+.013+axis*.36,.034)*(.087+.537*sq(tilt));
   vec3 c=front*(.728+.734*heat)*heat+.564*pearl*sheen*heat;
   // The background magnification changes as the field is pushed in.
   float radial=bell(s,.364);
   float refraction=bell(r+.15,.237)*(.284+.365*focus);
   vec2 w=vec2(x,h)+vec2(.161*x,.199)*refraction;
   float cover=fbm3(w*vec2(3.17,1.77)+vec2(shift*.33,.086*t));
   float inner=bell(r+.128+.193*sq(cover),.237);
   float caustics=bell(cover-.561+.195*r,.058)+.414*bell(cover-.449+.36*r,.023);
   c+=full*(.228+.794*heat)*inner*(hue+.613*sheen*caustics)*sq(.32+cover);
   float band=bell(a-.531,.156);
   if(royal>.5){
     float innerR=r+.239+.11*cover-.177*sq(tilt)+.041*sin(8.*x-.599*t);
     float fold=fbm3(vec2(2.13*x+.051*t,3.31*innerR+1.21*cover));
     float light=bell(innerR-.182*(fold-.4),.133+.131*fold);
     c+=light*(mix(plum,wine,fold)*.77+sheen*bell(fold-.412,.081)*.52)*heat*(.45+sq(lull));
     c+=sheen*bell(innerR+.043+.26*(fold-.41),.025)*(.21+.39*catchLight)*sq(cover+.11);
   }
   c+=royal*band*(.75*ice+opal)*bell(r+.133+.047*cover,.065);
   c*=span;
   // A descending amber charge is diverted left along the changing
   // tangent. At contact the released light runs to both shoulders.
   vec2 tip=bendAt(phase);
   float yAtTip=heightAt(tip);
   float after=1.-smoothstep(.481,.897,phase);
   float streak=h-yAtTip-1.41*(x-tip.x);
   float inside=bell(x-tip.x-.124,.311)*smoothstep(-.078,.012,x-tip.x);
   float fade=(1.-smoothstep(-.019,.122,phase))*inside;
   float finger=.317*bell(streak,.197)+.98*bell(streak,.049);
   c+=sun*finger*fade*(.44+.56*full);
   float lit=bell(s+.819*phase,.278)*after;
   float pressure=(.28+.61*full+.694*royal);
   c+=radiance(p,tip,sun,.059+.017*royal)*after*pressure;
   c+=span*sun*(.836*lit*bell(r,.167)+focus*radial*bell(r,.267))*pressure;
   float flare=bell(r+.021,.073)*bell(a-.136,.24);
   c+=span*mix(opal,sun,sq(cover))*flare*pressure;
   float shoulder=bell(phase-.684,.263);
   float cradle=bell(t-.347,.301)+shoulder+.374*interval*(.49+lull);
   c+=radiance(p,uCrest.xy/vec2(asp,1.),opal,.112)*cradle;
   return c;
 }
 vec3 drape(vec2 p){
   float x=p.x-uLip.x/asp;
   float h=depthAt(p);
   float a=beat()-.468-.277*abs(p.x)-.248*h;
   float outward=bell(a-.328,.397);
   float open=smoothstep(-.15,.28,a);
   float hushNow=hush(-p.x-.328);
   float tail=afterglow();
   float yieldAt=.5+.5*cos(.932*t-1.65*x+1.44);
   float calm=tail*(.284+.508*hushNow);
   float life=.431*bell(t-.75,.73)+.937*outward+calm;
   float sway=.157*sin(.873*t+2.72*h)+.059*sin(.537*t-2.237*x);
   float drop=h+.227;
   float fan=(x+.124+sway*(.29+h))/(1.+.89*max(-.28,h));
   float glisten=fbm3(vec2(fan*2.77-.059*t,drop*2.19-.097*t));
   float deep=fbm3(vec2(fan*6.07+glisten,drop*2.81+1.65*glisten+.067*t));
   float fold=sin(fan*9.37+3.879*glisten-.139*t+.729*deep);
   float slip=sin(fan*5.87+2.56*glisten+.93*deep+.35*sin(t*.491-h*2.41));
   float narrow=bell(fold-.387,.331)*(.22+sq(deep));
   float lift=bell(slip+.137*deep,.52)*(.29+.64*deep);
   float bevel=bell(slip-.246-.19*glisten,.159)*sq(.32+glisten);
   float fall=bell(h-.193,.51)*bell(p.x,1.076);
   vec3 silk=mix(wine,plum,smoothstep(-.873,.98,fold));
   vec3 edge=mix(opal,ice,smoothstep(.21,.773,deep));
   vec3 skirt=(silk*(.29+1.14*sq(glisten)+lift)+edge*(.61*narrow+.61*bevel+.19*lift))*life*fall;
   float hem=.27+.103*sin(x*3.08+.72*t)+.237*sq(x+.054)+.108*outward+.093*glisten+.084*slip;
   float d=h-hem;
   vec3 c=skirt*(.697+.554*royal);
   if(royal>.5){
     vec2 uv=vec2(x-.104*t-.168*open,d/(.178+.139*deep));
     vec3 sweep=caustic(uv,1.18,silk,edge);
     float arrive=bell(a-.566,.351);
     c+=sweep*(1.06*arrive+.93*calm+.234*life)*(.49+.83*sq(glisten));
     c+=opal*bell(d+.159,.116)*narrow*(.51*arrive+.42*calm);
   }
   return c;
 }
 vec3 eventAt(vec2 p){
   vec3 c=depths(p,vec3(.321,.037,.349));
   vec3 light=vec3(.0);
   if(p.y>.062)light=shield(p)*smoothstep(.062,.334,p.y);
   if(p.y<-.079&&full>.5)light=drape(p)*smoothstep(.079,.363,-p.y);
   float delay=.581-.433*p.y+.163*p.x;
   float sweep=bell(beat()-delay,.248);
   float spark=bell(abs(p.x)-.93+.129*sin(4.62*p.y+.661*t),.239);
   light+=spark*royal*mix(plum,wine,.5+.5*p.x)*(.11*afterglow()+.91*sweep);
   return c+light*uFront*(1.-smoothstep(.842,1.045,abs(p.y)));
 }
`,Vs=Ro+Jt+`
 void main(){
   float i=floor(56.*scatter.w),a=scatter.x,b=scatter.y,c=scatter.z;
   vec3 gold=vec3(1.,.682,.309),rose=vec3(1.,.329,.781),opal=vec3(.638,.864,1.);
   if(i<1.){
     vec2 here=bendAt(beat()),back=bendAt(beat()-.012);
     lumina(here,vec2(.041,.073),tangent(back,here),gold,1.24*(1.-smoothstep(.468,.947,beat())),1.);
     return;
   }
   if(i<mix(12.,21.,royal)&&full>.5){
     if(mod(i,3.)==1.){
       float age=fract(t*(.066+.059*b)+a);
       float x=mix(palmX(),-.943,age);
       float y=dome(x)+.143*(b-.497)+.03*sin(5.31*age+c*5.1);
       float live=sq(sin(3.14159*age))*(.422+.412*sq(sin(2.18*t+5.21*a)));
       lumina(above(x,y),vec2(.012,.019),1.27,mix(gold,opal,c),live*smoothstep(.07,.55,t),.78);
     }else suspend(i,a,b,c,mix(rose,opal,b));
     return;
   }
   float k=beat()-.031-.312*a;
   float f=clamp(k/(.684+.671*c),.0,1.);
   float dir=b<.588?-1.:1.;
   float seed=fract(7.68*a+2.3*c);
   float travelX=dir*(.19+.989*seed)*(1.-sq(1.-f));
   float x=notch()+travelX;
   float loft=f*(1.-f)*(.426+1.68*fract(9.77*b+4.32*c));
   float y=dome(x)+loft+.071*c;
   vec2 pos=above(x,y);
   float size=(.006+.022*c*c)*(.831+.169*royal);
   float glow=smoothstep(.0,.123,f)*(1.-smoothstep(.477,.986,f));
   vec3 col=mix(gold,mix(rose,opal,b),f);
   lumina(pos,size*vec2(.836,1.71-.713*f),dir*(1.17*f-.81),col,glow*(.29+.71*a),.87);
 }
`;function $s(t){return[C(56,t,Vs,Qt)]}const Us=`
  ${lt+Pe+Ve+ce}
${bo}  // Different optical paths through an irregular cluster. Each caustic
  // narrows at a critical angle, then sends a highlight to the next face.
  vec3 refraction(vec2 p, float lean,float offset,float scale, float seed,vec3 dye) {
    float z=(p.x+p.y*lean+offset)*scale;
    float u=z+.038*sin(z*4.+seed);
    float v=p.y+p.x*.16;
    float cut=v-.54-.065*sin(seed*21.)-.23*abs(z)+.12*z;
    float gate=smoothstep(-.17,.13,cut);
    float splitFace=cut-.15-.22*z;
    float tip=smoothstep(-.018,.015,splitFace);
    float flank=v-.85+.25*z+.08*sin(17.*seed);
    float crown=smoothstep(-.015,.012,flank);
    float side=smoothstep(-.035,.015,u);
    float edge=abs(u)-.45-.075*v;
    float aperture=(1.-smoothstep(-.08,.04,edge))*gate;
    float phase=.92*t+.7*sin(t*.57)+seed*4.;
    float track=.47*sin(phase)+.17*sin(1.5*t+seed*3.);
    float opening=smoothstep(.05,.58,t-.26*seed);
    float flare=exp(-sq((t-.40-.75*seed)*5.4));
    float sweep=u+track+v*.21;
    float streak=exp(-sq(sweep*8.));
    float ref=exp(-abs(u)*52.)+.53*exp(-abs(edge)*37.);
    float stria=noise(vec2(88.*u+.7*v,2.*v+t*.20));
    float plane=mix(.28+.29*tip,.056+.19*(1.-tip),side);
    float fracture=exp(-abs(splitFace)*104.)+.60*exp(-abs(flank)*90.);
    float fire=exp(-sq((u-.6*flank+track)*8.));
    float point=exp(-sq(u*9.)-sq(splitFace*24.));
    float glow=.36+.25*sin(phase+v)+flare;
    vec3 split=dispersed(sweep);
    vec3 edgeTint=mix(dye,dye.zxy,.33+.42*seed);
    vec3 glass=mix(edgeTint,dye,tip)*(.82+.33*crown)*(plane+.11*stria+.31*streak)+
      mix(dye,vec3(1.,.92,.65),.72)*(ref*(.22+.67*streak)+fracture*(.16+.63*streak));
    glass+=full*(1.-tip)*(.15+.76*fire)*mix(dye,vec3(.99,.76,.46),side*.75);
    glass+=royal*(split*.72*glow+vec3(1.,.83,.45)*(flare*ref+point*(.35+1.7*streak)+.58*fire*fracture));
    glass+=royal*crown*(1.-side)*vec3(.39,.56,1.)*(.08+streak*.49);
    return opening*(glass*aperture*(.55+.9*glow)+dye*exp(-sq(z*1.5))*gate*.11);
  }

  vec3 crystal(vec2 p){
    float bed=fbm3(vec2(3.*p.x,4.*p.y)+vec2(.06*t,.2));
    vec3 col=vec3(.018,.011,.046)+vec3(.16,.064,.32)*sq(bed);
    float centre=exp(-sq((p.x-.12*p.y)*2.75));
    col+=vec3(.86,.53,.26)*centre*sq(bed)*(.43+.26*sin(t*.90));
    col+=refraction(p,-.62,1.11,2.32,.08,vec3(.24,.78,1.));
    col+=refraction(p,.53,-.92,1.86,.43,vec3(.72,.28,.98));
    col+=refraction(p,-.41,.48,3.8,.24,vec3(.30,.46,.97))*full;
    col+=refraction(vec2(-p.x,-p.y),-.67,1.01,1.95,.73,vec3(.06,.78,.64))*full;
    col+=refraction(-p,.53,-1.21,2.42,.96,vec3(.46,.29,.93))*royal;
    col+=refraction(-p,-.27,.15,2.62,.88,vec3(.12,.5,.99))*royal;
    float tilt=p.x+.50*p.y+.2*sin(t*.84);
    float spark=exp(-sq((t-1.23)*4.8))+.28*sq(.5+.5*sin(t*1.85));
    col+=vec3(.94,.70,.36)*spark*exp(-sq(tilt*4.))*bed*full;
    return col;
  }
`,Ys=`

  ${Te+Fe}
  // Jets curve inward where the two convection columns meet. Their widths
  // and emission depend on the local mixture of cold and incandescent gas.
  vec3 convection(vec2 p,float side,float delay,float surge,float draft){
    float a=t-delay;
    float phase=exhaust(a,.88+.49*surge);
    float h=(p.y+.91)*.5;
    float front=1.-smoothstep(-.14,.26,h-1.55*a);
    float skirt=1.-smoothstep(.77,1.27,h);
    float x=side*p.x-.88+.53*sq(max(0.,h-.42))*full;
    float draw=.18*sin(6.*h-phase*2.+side)+.083*sin(13.*h-2.3*phase);
    float roll=x+draw*(.23+.58*h);
    vec4 jet=eddies(roll,h,phase,side);
    float billow=jet.x,curls=jet.y,ribs=jet.z,core=jet.w;
    float width=.064+.071*draft+.04*surge+.086*billow;
    float tongue=pool(core,width)+.29*pool(core+.238,.064);
    float fuel=(.17+.71*tongue+.46*billow+.19*curls+.13*ribs-.83*h);
    float reach=(.47+.49*draft)*front;
    float flame=fuel*reach+.25*tongue+.35*ribs+.81*(curls-.4);
    float burn=smoothstep(.65,1.36,flame);
    float halo=tongue*(.22+.75*billow)*skirt;
    vec3 c=vec3(.41,.035,.004)*halo*(.41+1.28*reach);
    c+=mix(vec3(1.,.091,.004),vec3(1.,.624,.117),burn)*sq(burn)*2.16;
    c+=vec3(1.,.735,.31)*sq(burn)*(.21+surge)*1.79;
    return c*front*(.21+.79*skirt)*smoothstep(-.03,.137,h);
  }
`,Ks=Ys+`  // Mineral crust is stationary. A travelling front ignites the gaps first.
  vec3 anthracite(vec2 p,float intake,float wave,float pilot){
    float lip=-.594+.17*(noise(vec2(p.x*3.7,1.3))-.5);
    vec2 q=vec2(9.74*p.x+3.9*p.y,17.72*p.y);
    float chunk=fbm3(q*.97);
    float grain=noise(q*4.24+chunk*3.);
    float broken=noise(q*1.62+grain*.48+chunk*1.38);
    float depth=p.y-lip+.166*(chunk-.46)+.031*grain;
    float fissure=1.-smoothstep(.011,.16,abs(broken-.49+.071*grain));
    float veins=pool(chunk-.473-.042*grain,.04);
    float heat=.29*pilot+.82*wave+.43*noise(vec2(5.*p.x+.51*t,8.*p.y-.72*t));
    heat*=.92-.58*intake;
    float hot=(.43+1.51*grain)*heat*(.1+1.04*sq(fissure)+.53*veins+1.04*smoothstep(.44,.76,chunk));
    vec3 c=vec3(.032,.016,.022)*(.31+grain)+vec3(.139,.017,.007)*heat;
    c+=vec3(1.,.069,.002)*hot+vec3(.81,.57,.054)*sq(hot)*.52;
    c+=vec3(.76,.114,.015)*exp(-abs(depth)*54.)*(.48+hot)*pilot;
    return c;
  }
  vec3 stoke(vec2 p){
    float draw=pulse(.245,.141);
    float blow=pulse(.69,.225);
    float second=pulse(1.114,.256)*royal;
    float hum=.56+.24*sin(t*2.14+.78*sin(1.21*t))+.17*sin(3.57*t+.71);
    float idle=smoothstep(2.33,3.37,t)*royal;
    float stutter=idle*sq(sq(.5+.5*sin(1.711*t+.48*sin(t*2.89))));
    float draft=(.23+.38*full)*hum+blow*(.83+.39*full)+second*1.23+.29*stutter;
    float phase=exhaust(t-.24,1.01)+royal*.54*smoothstep(.78,1.32,t);
    float h=.5+.5*p.y;
    float x=abs(p.x);
    float pressure=pool(h-1.38*max(0.,t-.34),.211)*pulse(.74,.432);
    float echo=pool(h-1.54*max(0.,t-.81),.229)*pulse(1.21,.34)*royal;
    vec2 gas=vec2(p.x*1.62,h*3.24-phase*.62);
    float f=fbm3(gas),g=fbm3(gas*2.13+2.14*f);
    float swirl=.071*(g-.43)+.062*(f-.45);
    float throat=length(vec2(.602*p.x,p.y-.034+swirl*.32));
    float iron=1.-smoothstep(.52,.89,throat);
    vec3 c=vec3(.018,.011,.023)+vec3(.12,.022,.012)*g;
    c+=vec3(.16,.019,.005)*iron*(.21+g+draft);
    float rim=throat-.768+.042*(f-.42);
    float scale=.39+.83*f+.83*g;
    float glow=pool(rim,.086)*scale*sq(g+.17);
    c+=vec3(.582,.076,.012)*glow*(.32+draft+.71*pressure);
    // Rebounding flame follows the curved vault after the left/right strokes.
    float crown=pool(rim+swirl*2.+.06,.048)*smoothstep(.28,.81,p.y);
    float contact=pulse(1.13+.23*p.x,.196)*full+royal*pulse(1.515-.15*p.x,.28);
    c+=vec3(1.,.346,.043)*crown*(.088+.45*hum+1.43*contact)*scale*sq(g+.22);
    float flue=fbm3(vec2(14.*p.x+8.*swirl,10.*p.y+2.*f-1.73*phase));
    float rimFire=pool(rim+swirl*.8+.035,.11)*smoothstep(.32,.87,p.y);
    float lick=smoothstep(.27,.72,flue+.38*(g-.55));
    c+=vec3(1.,.32,.047)*rimFire*sq(lick)*(.45+2.4*contact);
    c*=1.-.78*draw;
    c+=vec3(1.,.39,.082)*sq(lick)*pool(rim+.026,.06)*(.11+1.26*stutter);
    if(p.y>-.83 && (full>.5||p.x<0.)){
      c+=convection(p,p.x<0.?-1.:1.,p.x<0.?.273:.273+.298*royal,blow+second,draft)
         *mix(.59,1.,full)*(.39+.95*pressure+1.17*echo+.74*hum);
      c+=vec3(1.,.178,.026)*(.18+.88*pressure+.99*echo)*sq(g+.18)*pool(x-.85,.315)*full;
    }
    float wave=pool(x+.11-2.16*max(0.,t-.225),.39)+second+.43*stutter;
    float bed=-.634+.181*(noise(vec2(4.*p.x,5.87))-.47)+.047*(noise(vec2(15.*p.x,1.31))-.53);
    if(p.y<bed+.125){
      vec3 coal=anthracite(p,draw,wave,.31+.22*full+hum);
      c=mix(c,coal,1.-smoothstep(-.081,.106,p.y-bed));
    }
    c+=vec3(1.,.188,.028)*pool(p.y-bed,.146)*(.14+draft+wave)*(.19+g)*(.35+flue);
    return c*(1.-.71*smoothstep(.71,1.,-p.y));
  }
`,Xs=`
  float escarpment(float x){
    float massif=.777-.42*abs(x)+.056*sin(7.*x+1.16)*exp(-sq(x*3.2));
    float strata=.062*fbm3(vec2(6.8*x,3.7))+.014*noise(vec2(x*42.,.48));
    return massif+strata+.003*noise(vec2(x*102.,1.));
  }

  // Coronet: the ridge stays put. The first light hits the colonnade,
  // traces the snow line and breaks through a lower, moving sea of cloud.
  vec3 peak(vec2 p) {
    float x=p.x+.17;
    float sunrise=smoothstep(.21,1.03,t), flash=pulse(.91,.32);
    float wind=.093*t+.25*(1.-exp(-1.71*t));
    float mist=fbm3(p*vec2(2.,10.)+vec2(wind,.024*t));
    float curd=fbm3(p*vec2(5.,21.)+vec2(1.8*wind,1.8*mist));
    // The terrace is part of the mountain. Its flat seat is wider than
    // the entire ruin. Both ends drop away only beyond the last footing.
    float shoulder=smoothstep(.135,.21,abs(x));
    float faceHeight=max(escarpment(x)-.078,.781-.58*max(0.,abs(x)-.14));
    float ridge=mix(.781,faceHeight+.016*noise(vec2(27.*x,1.74)),shoulder);
    float d=p.y-ridge;
    vec2 toSun=vec2((p.x-.23)*asp,p.y-.65-.163*sunrise);
    float radius=length(toSun);
    float gap=smoothstep(.22,.71,mist+.08*sin(t+.7*p.x));
    vec3 honey=vec3(1.,.63,.28), milk=vec3(1.,.90,.69);
    vec3 sky=mix(vec3(.16,.31,.47),vec3(.32,.29,.46),mist);
    sky+=honey*(.49+.6*sunrise)*exp(-sq(toSun.y*7.));
    sky+=milk*(.51+sunrise+flash)*(.81*exp(-5.9*radius)+1.69*exp(-sq(radius*34.)));
    float cliff=fbm3(vec2(p.x*16.+9.*p.y,p.y*6.3));
    float gully=noise(vec2(48.*x+29.*p.y,p.y*37.));
    float snow=smoothstep(.41,.74,cliff+.37*d+.18*sin(9.*x)+.25*gully);
    float arc=exp(-abs(d)*31.);
    vec3 rock=mix(vec3(.026,.052,.12),vec3(.51,.56,.71),snow)*(.51+.58*cliff+.32*gully);
    float cut=exp(-sq((abs(x)-1.58*smoothstep(.4,1.66,t))*5.));
    rock+=mix(honey,milk,cliff)*arc*(.19+.52*sunrise+cut*(1.85+royal))*clamp(.62+1.4*x,.05,1.);
    vec3 c=mix(rock,sky,smoothstep(-.002,.004,d));
    // Solid, stepped stone plinth below every column. Everything is bounded
    // by the SAME terrace. No fading repeats beyond either cliff.
    if(abs(x)<.15 && d>-.034 && d<.131){
      float base=1.-smoothstep(.112,.130,abs(x));
      float deck=base*smoothstep(-.014,-.004,d)*(1.-smoothstep(.007,.012,d));
      float index=floor(x/.035+.5);
      float along=(x-.035*index)/.035;
      float height=.044+.014*hash21(vec2(index,13.))+.034*pool(index+.46,1.28);
      float lip=pool(d-height+.004,.003);
      float pillar=(1.-smoothstep(.22+.09*lip,.35+.09*lip,abs(along)))*
                    (1.-smoothstep(height-.002,height+.001,d))*base*step(abs(index),3.);
      float footing=smoothstep(-.005,.005,d);
      float stone=max(deck,pillar*footing);
      float shade=.28+.39*clamp(1.7*along+.43,.0,1.)+.19*lip;
      vec3 facade=mix(vec3(.17,.12,.15),honey,shade)*(.53+.69*sunrise);
      facade+=milk*sunrise*(.19+.45*flash)*(smoothstep(.09,.24,along)+lip);
      facade=mix(facade,vec3(.26,.17,.154)+honey*(.21+.47*pool(d-.007,.003)),deck);
      c=mix(c,facade,stone);
      c+=honey*.27*deck*cut;
    }
    c*=.32+.67*sunrise;
    float line=p.y-.565+.21*(curd-.47)+.16*(mist-.39)-.064*sin(4.*p.x+wind);
    float lid=1.-smoothstep(-.11,.084,line);
    vec3 vapor=mix(vec3(.055,.075,.18),vec3(.63,.55,.64),smoothstep(.14,.8,mist+.47*curd));
    vapor+=honey*(.53+flash)*exp(-12.*abs(line))*(.17+curd);
    c=mix(c,vapor*(.38+.63*sunrise),lid);
    float rays=p.x-.23-1.08*(p.y-.81);
    c+=milk*exp(-sq((rays+.16)*2.2))*(.23+.64*gap+.57*flash)*sky.r*full;
    return c*(.06+.94*smoothstep(-.86,.53,p.y))+
      vec3(.26,.18,.34)*curd*exp(-sq((p.y+.66-.08*mist)*6.))*royal;
  }

  ${Pt}
  vec3 highStorm(vec2 p){
    float first=pulse(.445,.113)+.47*pulse(.66,.057);
    float next=royal*(pulse(.862,.129)+.48*pulse(1.07,.077));
    float echo=mod(t+1.27,6.35);
    float far=exp(-sq((echo-.4)*5.7))+.4*exp(-sq((echo-.77)*9.));
    float arc=first+.39*far;
    float wind=t*.27+.33*(1.-exp(-t*2.3));
    float bank=fbm3(vec2(3.*p.x-wind,7.9*p.y-.093*t));
    float depth=fbm3(vec2(4.*p.x-wind,13.1*p.y+3.4*bank));
    float vault=smoothstep(.42,.85,p.y+bank*.17);
    float ridge=escarpment(p.x+.04)-.068;
    float rim=p.y-ridge;
    float glow=arc*(.57-.43*p.x)+next*(.64+.32*p.x);
    vec3 cold=vec3(.43,.75,1.);
    vec3 c=vec3(.014,.026,.074)+vec3(.105,.27,.52)*sq(.18+depth)*(.43+vault);
    c+=cold*(.29+1.23*glow)*vault*sq(.16+bank+.4*depth);
    float zap=0.;
    if(arc>.003)zap+=arc*fork(vec2(-p.x,p.y),15.34,.42);
    if(next>.003)zap+=next*fork(p,8.43,.82);
    c+=mix(cold,vec3(.93,.94,1.),min(1.,zap*.65))*zap*1.47;
    float valley=p.x+(.81*p.y-.62)*(1.-2.*smoothstep(-.21,.05,p.x));
    float face=fbm3(vec2(valley*14.,p.y*9.));
    vec3 shade=vec3(.031,.062,.138)*(.49+bank);
    shade+=cold*sq(face)*(.46+.54*glow)*smoothstep(.17,.67,p.y);
    float ridgeLight=exp(-abs(rim)*54.)*(.34+.74*face);
    shade+=cold*ridgeLight*(.29+.68*depth+glow*1.86);
    c=mix(shade,c,smoothstep(-.006,.006,rim));
    float fog=exp(-sq((p.y-.29-.28*bank)*4.6));
    c+=cold*fog*depth*(.32+.52*glow);
    float side=p.x-.58*p.y;
    float rain=noise(vec2(39.*side-wind,2.*p.y+wind*1.5));
    c+=cold*sq(rain)*depth*(.24+.34*glow)*(.45+.55*vault);
    c+=vec3(.31,.27,.63)*depth*exp(-sq((p.y+.77+.15*p.x)*5.))*(.26+glow)*full;
    return c;
  }

  // In the foundry hot gas climbs around the sides of the arch.
  // At the shrine it curls above each fixed brazier, in alternating pairs.
${wo}  // Three beats: draw air back through the throat, a jet on the left,
  // then the delayed right-hand blow. Only the exposed metal catches it.
  vec3 kiln(vec2 p){
    vec2 uv=portrait(p,.251,.743);
    float pull=pulse(.24,.125),hit=pulse(.637,.197);
    float echo=pulse(1.012,.235)*royal;
    float backdraft=pulse(1.425,.373)*full;
    float phase=t*.95+1.26*(1.-exp(-2.6*t));
    float tongue=fbm3(vec2(3.38*p.x,p.y*3.54-phase*1.35));
    float fire=.23+.52*sq(.5+.5*sin(2.47*t+.9*sin(3.3*phase)+5.*tongue));
    float lip=length((uv-vec2(.498,.509))*vec2(.52,1.))-.176;
    float lintel=exp(-abs(lip)*34.)*smoothstep(.04,.69,p.y);
    vec3 wall=paint(uv,vec3(.22,.031,.014)+vec3(.66,.149,.018)*lintel);
    float iron=smoothstep(.055,.51,wall.r-wall.b);
    float coke=smoothstep(.64,.788,uv.y);
    float glaze=iron*mix(.29,1.,coke);
    float gather=exp(-sq((abs(p.x)-.94+.83*smoothstep(.16,.58,t))*4.4));
    float wave=pool(p.y+.72-1.78*smoothstep(.364,1.18,t),.34)*pulse(.78,.48);
    float bellows=fire+1.18*hit+1.28*echo+.55*backdraft;
    vec3 c=wall*(.367+.71*fire-.56*pull+.33*gather*pulse(.32,.23)+bellows*.42);
    vec3 coal=vec3(1.,.227,.019);
    c+=coal*glaze*(.057+1.37*fire+2.12*wave)*(.13+1.31*tongue);
    c+=mix(coal,vec3(1.,.71,.26),min(1.,wave+hit))*lintel*(.087+.61*bellows)*(.06+iron);
    // Each jet travels up from the hot bed. The flame moves, the iron does not.
    float offset=p.x<0.?0.:.29;
    float front=smoothstep(.305+offset,.967+offset,t);
    float life=pulse(.734+offset,.36)*mix(1.,royal,step(.0,p.x));
    float axis=abs(p.x)-.792-.132*sin(4.*p.y+2.9*phase);
    float gas=tongue+.27*noise(vec2(9.*p.x,5.6*p.y-4.1*phase));
    float crown=1.-smoothstep(-.46,.11,p.y+.73-1.9*front+.54*(gas-.63));
    float jet=life*crown*pool(axis,.23);
    vec3 flame=combustion(vec2(axis*4.4,.672+.74*p.y-.52*life),1.7+offset,gas*.42);
    c+=flame*(jet*(.48+gas)+(.071+.22*fire)*coke);
    c+=coal*(.13+bellows)*sq(gas)*pool(p.y+.68,.275);
    c+=vec3(1.,.49,.112)*backdraft*lintel*.34*gas;
    return c*(1.-.52*smoothstep(.62,.99,-p.y));
  }
${ko}  // A common travelling relay. The small tower sends just one signal.
  ${Tt}
  vec3 beacon(vec2 d,vec3 color,float strength){
    float r=length(d*vec2(asp,1.));
    return strength*(color*(exp(-r*17.)+.72*exp(-abs(d.y)*138.-r*5.))+
      mix(color,vec3(1.),.69)*2.8*exp(-sq(r*85.)));
  }
  vec3 substation(vec2 p){
    vec2 uv=portrait(p,.104,.872);
    float x=uv.x;
    float passing=contact(.15+.67*x);
    // Follow the hanging lead between the four ceramic insulator tips.
    float dx=abs(x-.506);
    float droop=dx<.129?.237-.029*sq(dx/.129):
      .225-.029*sq((dx-.264)/.145)-.019*(dx-.26)/.15;
    float endstop=1.-smoothstep(.395,.439,dx);
    float height=uv.y-droop;
    float cloud=fbm3(vec2(2.2*p.x+.16*t,3.2*p.y-.17*t));
    float gate=smoothstep(.16,.77,t);
    float hum=.5+.5*sin(1.58*t+5.*x+cloud*2.);
    float restart=pulse(.946,.13)*royal;
    vec3 blue=vec3(.16,.61,1.),hot=vec3(1.,.48,.139);
    vec3 paintwork=paint(uv,vec3(.017,.048,.091)+blue*cloud*.16);
    vec3 c=paintwork*(.29+.42*gate+.17*hum+.54*passing+.4*restart);
    // Filament blossoms from copper. Low current continues to travel
    // through the real coils and reflects once on the concrete.
    float spark=smoothstep(.315,.378,t)*(1.-smoothstep(.742,.89,t));
    float flicker=fbm3(vec2(x*27.,t*14.))-.46;
    float channel=height-.051*flicker*(spark+.59*restart);
    float voltage=passing+.39*restart+.21*hum;
    c+=blue*voltage*endstop*exp(-abs(height)*34.);
    c+=vec3(.78,.93,1.)*(1.16*spark+restart)*exp(-abs(channel)*356.)*endstop*(.42+passing);
    float lamp=length(vec2((dx-.432)*.5,uv.y-.438));
    float relay=contact(x<.5?.075:.95);
    c+=hot*exp(-lamp*41.)*(.46+2.18*relay+.28*hum);
    float reflection=pool(uv.x-.5,.181)*smoothstep(.65,.92,uv.y);
    c+=blue*reflection*(.18+1.5*paintwork.b)*(passing+.35*hum+.79*pulse(1.07,.39))*full;
    c+=blue*sq(cloud)*(.21*gate+.56*passing)*smoothstep(-.76,.79,p.y);
    return c*(1.-.54*smoothstep(.65,1.,-p.y));
  }
  vec3 broadcast(vec2 p){
    vec2 uv=portrait(p,.003,.968);
    vec3 c=paint(uv,vec3(.038,.071,.163));
    vec3 red=vec3(1.,.077,.032);
    float signal=contact(.79);
    vec2 origin=(uv-vec2(.501,.069))*vec2(1.04,2.);
    float range=length(origin*vec2(.5,1.));
    float wave=pool(range-.83*(t-.734),.11);
    c*=.61+.41*signal+.62*wave;
    c+=beacon(origin,red,.22+2.11*signal);
    c+=beacon((uv-vec2(.062,.363))*vec2(1.04,2.),red,contact(.14));
    c+=beacon((uv-vec2(.948,.386))*vec2(1.04,2.),red,contact(.41));
    c+=vec3(.46,.65,1.)*wave*pool(uv.y-.16,.193)*.49;
    c+=vec3(1.,.13,.08)*pool(uv.x-.51,.053)*pool(uv.y-.762,.125)*contact(1.)*c.r;
    return c;
  }
  vec3 horizonAt(vec2 p){
    if(uStory==5.)return highStorm(p);
    if(uStory==6.)return peak(p);
    if(uStory==7.)return kiln(p);
    if(uStory==8.)return substation(p);
    if(uStory==9.)return vigil(p);
    return broadcast(p);
  }
`,Js=`
  // Light crossing the roof and reaching the pitch in the same direction.
  // Dew responds at a narrower angle than the grass, with a moving gust
  // below the grass tips rather than a scrolling lawn.
  vec3 stands(vec2 p) {
    vec2 uv=portrait(p,.112,.875);
    float x=uv.x, y=uv.y;
    float arch=y-.226+.411*sq(x-.50);
    float roof=1.-smoothstep(.26,.39,y);
    float start=.16+.77*x;
    float ignition=smoothstep(start-.134,start+.079,t);
    float fan=pulse(start+.096,.203);
    float chase=.5+.41*sin(1.18*t+.49*sin(.42*t));
    float play=pool(x-chase,.214);
    float crowd=pulse(1.21,.29)*royal;
    float lamp=ignition*(.42+.53*play+1.61*fan+.77*crowd);
    float mist=fbm3(vec2(3.52*x+.19*t,6.8*y-.13*t));
    vec3 cold=vec3(.47,.89,1.);
    vec3 field=paint(uv,mix(vec3(.02,.079,.115),vec3(.029,.328,.116),smoothstep(.51,.73,y)));
    float lit=smoothstep(.37,.97,field.b)*roof;
    vec3 c=field*(.136+.79*ignition+.13*play+.54*fan+.31*crowd);
    c+=cold*(.56*lit+.31*pool(arch,.064))*lamp;
    c+=cold*pool(x-chase-.32*arch,.108)*(.29+.79*mist)*lamp*roof;
    float turf=smoothstep(.505,.615,y);
    float roll=x-.43*y;
    float bent=.092*sin(13.*x+3.2*y-2.53*t)+.12*sin(9.*y+1.3*t);
    float breeze=pool(roll+bent-.66*sin(1.15*t),.221);
    float wave=pool(x+.13-1.41*smoothstep(.43,1.66,t)+.12*(y-.77),.19);
    float rim=wave+.46*breeze+.32*play;
    float dew=smoothstep(.31,.94,field.b);
    float blade=smoothstep(.15,.61,field.g);
    vec3 litTurf=field*(.61+rim*.76+.41*crowd)+vec3(.76,1.,.52)*blade*rim*.29;
    litTurf+=vec3(.86,1.,.94)*dew*rim*(.81+royal);
    c=mix(c,litTurf,turf);
    return c*(1.-.61*smoothstep(.68,1.,-p.y));
  }
  // Gold reflected in the glass above the practice court. Fast arrival,
  // first impact, a short second bounce and the last veil of dry dust.
  float kickDust(vec2 p,float delay,float duration,float centre,float scale){
    float age=clamp((t-delay)/duration,0.,1.);
    float scatter=abs(p.x-centre);
    float h=p.y+.644-.267*age*(1.-age)*4.*scale+.23*scatter;
    float grain=fbm3(vec2(4.6*p.x,8.7*h+.82*age));
    float puff=pool(h+.161*(grain-.44),.094)*pool(scatter-.51*age,.25);
    return sin(3.14159*age)*puff*grain*1.67+.73*pulse(delay,.093)*pool(scatter,.19)*pool(p.y+.658,.043);
  }
  vec3 sideline(vec2 p){
    vec2 uv=portrait(p,.018,.931);
    vec3 wall=paint(uv,mix(vec3(.26,.097,.041),vec3(.037,.121,.211),smoothstep(.5,.69,uv.y)));
    float warm=smoothstep(.24,.91,t);
    float swing=.094*sin(t*.92)+.036*sin(t*1.51);
    vec2 beam=vec2((uv.x-.08)*.51,uv.y-.048);
    float shade=fbm3(uv*vec2(8.6,11.7)+vec2(.36*sin(1.4*t+2.*p.y),.18*sin(t+p.x)));
    float shaft=pool(beam.x-.314*beam.y+swing,.192)*shafts(beam,.53*sin(t));
    vec3 noon=vec3(1.,.716,.332);
    vec3 c=wall*(.352+.34*warm+.82*shade);
    c+=noon*warm*(.33*shaft+.213*pool(length(beam),.192))*(.22+wall.r);
    float skip=kickDust(p,.51,.69,.817,1.)+royal*.72*kickDust(p,1.2,.46,.678,.51);
    float travel=clamp((t-.51)/.69,.0,1.);
    float hop=clamp((t-1.2)/.46,.0,1.);
    float height=max(.0,.51-t)*3.26+2.81*travel*(1.-travel)+1.16*hop*(1.-hop);
    float halo=length((p-vec2(.822-.147*travel-.18*hop,-.655+height))*vec2(asp,1.));
    c+=vec3(1.,.91,.62)*(.62*exp(-halo*11.)+1.34*pool(halo,.026))*(1.-smoothstep(1.425,1.678,t));
    c+=noon*skip*(.56+shade);
    c+=noon*sq(wall.r)*shade*pulse(1.09,.43)*full;
    return c*(1.-.65*smoothstep(.684,.973,-p.y));
  }
  // A shared, outward-moving dust front. The fracture propagates from
  // below the card, the ruins stay still and lose their suspended dust.
  float crumble(vec2 p){
    float advance=smoothstep(.17,1.21,t);
    float d=abs(p.x)-1.18*advance;
    float h=p.y+.71-.32*advance+.045*sin(8.*p.x);
    float grit=fbm3(vec2(p.x*5.13,9.8*h-.67*t));
    return pool(d,.49)*pool(h+.37*(grit-.43),.158)*pulse(.85,.55)*(.26+1.16*grit);
  }
  vec3 fault(vec2 p){
    float front=smoothstep(.11,.92,t);
    float trace=noise(vec2(12.23*p.y,14.71));
    float rake=noise(vec2(32.21*p.y,.8));
    float fissure=p.x-.56*p.y-.21*(trace-.46)-.154*(rake-.43);
    float rock=fbm3(vec2(p.x*4.87+2.45*p.y,p.y*4.7));
    // Separate torn lips of dry strata. Vary the section width and break
    // the rim light across faces, so the crack never becomes a neon tube.
    vec2 grain=vec2(17.*p.x+8.*p.y,84.*p.y-11.*p.x);
    float slab=noise(grain+vec2(rock*2.,1.81*trace));
    float grit=noise(vec2(grain.y,grain.x*3.1)+2.*slab);
    float cut=abs(fissure)-front*(.039+.103*rock+.063*(slab-.36))+.033*(grit-.5);
    float open=smoothstep(.0,.16,front*2.52-p.y-1.);
    float ledge=exp(-abs(cut-.024)*23.);
    float edge=exp(-abs(cut)*87.)*open;
    float shards=smoothstep(.26,.69,grit+.61*slab-.25);
    vec3 sand=vec3(.99,.61,.27);
    vec3 c=mix(vec3(.089,.037,.073),vec3(.47,.17,.057),rock);
    c*=1.-.89*open*(1.-smoothstep(-.01,.013,cut));
    c*=.56+.47*rock+.36*slab+.15*grit;
    c+=sand*(.29+1.64*pulse(.666,.28))*edge*(.11+1.32*shards);
    c+=sand*open*ledge*shards*sq(slab)*(.38+1.07*pulse(.76,.34));
    c+=sand*crumble(p)*2.02;
    c+=sand*pool(p.y+1.-2.28*front,.268)*(.17+rock);
    return c;
  }
  vec3 broken(vec2 p){
    vec2 uv=portrait(p,.036,.926);
    vec3 weathered=paint(uv,mix(vec3(.156,.121,.074),vec3(.089,.26,.32),smoothstep(.24,.94,p.y)));
    vec3 noon=vec3(1.,.834,.46);
    float open=smoothstep(.25,.997,t);
    float wind=.073*sin(.941*t)+.046*sin(.47*t);
    float drift=.32*sin(.887*t)+.19*cos(1.38*t);
    vec2 beam=vec2(.5*(uv.x-.79),uv.y+.103);
    float axis=beam.x+.36*beam.y+wind;
    float mist=fbm3(uv*vec2(4.,7.2)+vec2(.124*t,drift));
    float breakInCloud=pool(axis-.41*(1.-open),.164)+.34*pool(axis+.18,.053)*royal;
    float beamLight=shafts(beam,drift);
    float exposed=smoothstep(.071,.71,weathered.r+.23*weathered.b);
    vec3 c=weathered*(.269+.47*open+.51*mist);
    c+=noon*open*breakInCloud*(.314+.72*beamLight)*(.22+.57*exposed+mist*.25);
    c+=noon*crumble(p)*1.37;
    c+=vec3(1.,.91,.69)*pulse(.94,.377)*exposed*(.41+.68*beamLight)*breakInCloud;
    c+=noon*exposed*pool(axis,.068)*mist*.48*full;
    return c*(1.-.67*smoothstep(.63,.99,-p.y));
  }


  // A leaf-framed conservatory catches a narrow spectrum high on the
  // glass. Ecogym only borrows that first highlight, above a cloud sea.
  vec3 cloche(vec2 p,bool eco){
    vec2 uv=portrait(p,.041,.913);
    vec2 q=vec2(p.x*asp,p.y-.316);
    float d=length(q)-.531;
    float sweep=p.x+1.44-2.88*smoothstep(.117,1.29,t);
    float gloss=pool(sweep,.274);
    float wind=.124*sin(.75*t)+.064*sin(1.524*t);
    float weather=fbm3(vec2(2.54*p.x+wind,13.*p.y+.224*t));
    vec3 mint=vec3(.439,1.,.775);
    vec3 prism=vec3(pool(d-.008,.012),pool(d,.021),pool(d+.01,.015));
    if(eco){
      float veil=fbm3(vec2(6.9*p.x+wind,24.*p.y+.15*t)+2.*weather);
      float sky=smoothstep(.453,.89,p.y+.23*(veil-.44));
      vec3 air=mix(vec3(.028,.104,.223),vec3(.039,.38,.63),sky);
      float clouds=pool(p.y-.462-.28*(weather-.43),.103);
      air+=vec3(.51,.83,.98)*clouds*veil;
      air+=mint*(1.-smoothstep(-.21,.012,d))*(.12+.16*weather);
      air+=prism*(.131+1.83*gloss);
      air+=vec3(.564,.914,1.)*pool(d,.083)*(.134+gloss*.7);
      return air*(.29+.85*smoothstep(-.88,.59,p.y));
    }
    vec3 tropical=paint(uv,vec3(.018,.178,.156)+vec3(.101,.46,.66)*smoothstep(.1,.87,p.y));
    float foliage=smoothstep(.0,.37,tropical.g-tropical.r);
    float light=smoothstep(.13,.81,t);
    vec2 beam=vec2((uv.x-.959)*.51,uv.y-.045);
    float rays=shafts(beam,wind*3.)*pool(beam.x+.52*beam.y+.03+wind*.38,.21);
    float roof=smoothstep(.12,.69,tropical.b)*smoothstep(.21,.736,p.y);
    float wet=smoothstep(.22,.54,tropical.b)*smoothstep(.63,.78,uv.y);
    vec3 c=tropical*(.382+.348*light+.17*weather);
    c+=vec3(1.,.908,.63)*rays*(.28+light*.79)*(.32+.63*foliage);
    c+=prism*gloss*roof*.43;
    c+=vec3(.718,.887,1.)*roof*gloss*.64;
    float current=fbm3(vec2(7.*p.x+wind,79.*p.y+.24*t)+vec2(1.2*weather,.0));
    c+=mint*wet*(.147+.76*pool(current-.51,.041))*(.46+weather);
    float follow=pool(p.x-.76*sin(.924*t),.181);
    c+=mint*sq(tropical.b)*follow*smoothstep(1.37,2.6,t)*.66*full;
    c+=vec3(.95,.91,.732)*exp(-length(beam)*9.)*(.21+pulse(.92,.35)*1.36)*royal;
    return c*(1.-.65*smoothstep(.701,.982,-p.y));
  }

  // The pressure ridge crosses the straw, then catches in the shaft
  // entering from the upper right. Afternoon light remains on the mats.
  vec3 tatami(vec2 p){
    vec2 uv=portrait(p,.14,.834);
    vec3 room=paint(uv,mix(vec3(.15,.045,.012),vec3(.567,.267,.071),smoothstep(.42,.79,p.y)));
    vec3 straw=vec3(1.,.68,.331);
    float sway=.041*sin(.79*t)+.024*sin(1.47*t);
    float shadow=fbm3(uv*vec2(6.83,3.77)+vec2(3.*sway,.213*sin(.77*t+3.*uv.y)));
    vec2 beam=vec2((uv.x-1.08)*.62,uv.y-.147);
    float tilt=beam.x+.841*beam.y+sway;
    float corridor=pool(tilt,.097)+.29*pool(tilt+.24,.051);
    float veil=shafts(beam,sway*3.86);
    float open=smoothstep(.09,.56,t);
    float floorLight=smoothstep(.56,.83,uv.y)*smoothstep(.25,.87,room.r);
    float reduced=1.-.52*pulse(.244,.13);
    vec3 c=room*(.56+.79*shadow)*reduced;
    c+=straw*open*corridor*(.211+.54*veil)*(.21+shadow);
    c+=straw*floorLight*(.38+.257*sin(7.73*tilt+.26*t));
    float h=-p.y-.45;
    float dist=length(vec2(.41*(p.x+.71),1.51*(h-.158)));
    float front=dist-1.23*max(t-.298,.0);
    float dust=fbm3(vec2(p.x*7.7,14.*h+.8*t));
    float pressure=pool(front+.23*(dust-.472),.091)*pulse(.677,.498);
    float launch=pulse(.404,.103)*pool(dist,.273);
    float rest=pool(h+.38*(t-.561)+.41*(dust-.42),.218)*pulse(1.06,.463);
    c+=straw*(launch*1.66+pressure*(.53+1.64*dust)+rest*dust*full);
    c+=vec3(1.,.813,.544)*corridor*(.23+veil)*pulse(1.14,.46)*royal;
    return c*(1.-.71*smoothstep(.627,.96,-p.y));
  }
  vec3 groundAt(vec2 p){
    if(uStory==10.)return stands(p);
    if(uStory==11.)return sideline(p);
    if(uStory==12.)return broken(p);
    if(uStory==16.)return fault(p);
    if(uStory==13.||uStory==17.)return cloche(p,uStory==17.);
    return tatami(p);
  }
`,Io=`
  uniform float ready;
  uniform sampler2D paper;
  // Fixed perspective. The sheet never slides with a pressure wave or gust.
  vec2 portrait(vec2 p, float start, float span){
    float width=clamp(1.21*asp+.385,.844,.989);
    return clamp(vec2(.5+.5*width*p.x,start+span*(.5-.5*p.y)),.003,.997);
  }
  vec3 paint(vec2 uv,vec3 air){
    if(ready<.001)return air;
    vec3 paperColor=texture2D(paper,uv).rgb;
    vec3 tone=paperColor*(.86+.59*paperColor);
    return mix(air,tone,ready);
  }
  float pool(float v, float w){return exp(-sq(v/w));}
  float shafts(vec2 q, float wind){
    float x=q.x/max(.07,q.y);
    float ridges=noise(vec2(x*12.+wind,t*.13));
    return smoothstep(.03,.18,q.y)*sq(.28+ridges)*(.45+.55*noise(vec2(x*43.+wind,.23*t)));
  }
`,Qs=G(Me+Jo,"daybreak(p)"),Zs=G(Me+Hs,"touchline(p)"),er=G(Me+Ks,"stoke(p)"),tr=G(Tl+Us,"uStory<1.5?breakInCloud(p):uStory<2.5?lastWindow(p):uStory<3.5?brooklet(p):crystal(p)"),or=G(Io+Xs,"horizonAt(p)"),ar=G(Io+Js,"groundAt(p)"),Gr={sunrise:Qs,downburst:Zs,furnace:er,portraits:tr,horizons:or,grounds:ar};function P(t,e){return{source:t,shader:Xt(t),particles:e}}const jo={returnFlow:P(Da,Ba),splitBeam:P(_s,Ns),deflection:P(Gs,$s),echoFold:P(fs,vs),parabolicToss:P(xs,ws),suctionRecoil:P(zs,Ts),smokePocket:P(Ya,Xa),suspension:P(Ja,Za),handoff:P(el,ol),contactWaves:P(vl,ul),entrainment:P(xl,wl),assay:P(kl,zl),sideGust:P(Rl,jl),slipstream:P(Ol,_l),dusk:P(Gl,Kl),sandFront:P(Ql),waterStrike:P(as),trackingLight:P(rs),bloom:P(Ml),canopy:P(Fs),window:P(Ls),split:P(Cs),crystalShell:P(Ms),discharge:P(Is),filteredShade:P(Os),airImpact:P(Es),breakThrough:P(Ws),membrane:P(Ds),quartz:P(Rs)};function lr(t,e){switch(t){case"waterStrike":{const o=il(e);return[sl(e),o]}case"trackingLight":return[Oa(e)];case"sandFront":return[ts(e)];default:return jo[t].particles?.(e)??[]}}function le(t,e){t.geometry.setDrawRange(0,6*e)}function xt(t,e){le(t,Math.round(e*t.geometry.index.count/6))}function Xe(t,e){t.geometry.setDrawRange(0,e?t.geometry.index.count:0)}function sr(t,e,o,a){const l=e[0];if(!l)return;const s=a===4,i=a===3;switch(t){case"contactWaves":fl(o,a,l,e[1]);break;case"waterStrike":Xe(l,o>.54&&o<1.46),xt(e[1],o<.29||o>1.76?0:s?1:i?.56:.155);break;case"sandFront":xt(l,o>2.56?.26:s?1:i?.66:.34);break;case"trackingLight":Xe(l,s&&o>.976&&o<5.29);break;case"slipstream":l.visible=a>=3;break;case"dusk":e[1].visible=s&&o>.96;break;case"returnFlow":le(l,o<2.84?s?72:i?42:18:s?24:14);break;case"splitBeam":case"deflection":le(l,o<2.96?s?56:i?32:13:s?21:12);break;case"echoFold":case"parabolicToss":case"suctionRecoil":{t==="echoFold"&&Xe(e[1],!0);const r=l.geometry.index.count/6,c=t==="echoFold"?2.55:2.96,h=s?r:i?Math.round(r*.59):Math.ceil(r*.26),y=t==="suctionRecoil"?s?20:10:t==="parabolicToss"?s?12:6:s?9:6;le(l,o<c?h:y);break}case"smokePocket":le(l,s?29:i?16:7);break;case"suspension":le(l,s?94:i?60:26);break;case"handoff":le(l,o>3.15?s?10:6:s?38:i?24:12);break}}function rr(t){return{t:t.t??(t.t={value:0}),asp:t.asp??(t.asp={value:1}),full:t.full??(t.full={value:0}),royal:t.royal??(t.royal={value:0}),uOpen:t.uOpen??(t.uOpen={value:0}),uStrength:t.uStrength??(t.uStrength={value:0})}}const ir=["uLip","uCrest","uFront","uImpact","uLadder"];class cr{constructor(e,o){g(this,"children");g(this,"clock");g(this,"duet");g(this,"recoil");this.key=e,this.clock=rr(o);const a={...this.clock};for(const l of ir){const s=o[l];s&&(a[l]=s)}switch(e){case"returnFlow":a.uSilver=o.uSilver??{value:0};break;case"waterStrike":case"trackingLight":case"sandFront":a.uRespond={value:1};break;case"echoFold":this.duet=new Yt,a.uPair={value:1};for(const l of["uDemo","uStudy","uRecall"])a[l]=o[l]??{value:new R(0,0,0,0)};Object.assign(a,this.duet.uniforms);break;case"suctionRecoil":this.recoil={uIntake:{value:new R(-1,0,0,0)},uEchoDelay:{value:.31}},Object.assign(a,this.recoil);break}Object.assign(o,a),this.children=lr(e,a)}update(e){const{level:o}=e;let a=e.age,l=e.breathBlend;if(this.clock.asp.value=e.visHalfW/e.visHalfH,this.recoil?(this.recoil.uEchoDelay.value=o===4?0:.31,a=Ca(e.age,o,this.recoil.uIntake.value),o===4&&(l=O.smoothstep(a,1.69,2.97)),o===3&&(l=O.smoothstep(a,1.3525,2.4325))):this.key==="waterStrike"&&o===4&&(a-=.3*O.smoothstep(a,0,.81)),this.duet?.update(a,o===4),sr(this.key,this.children,a,o),Kt(this.clock,e,a,l),this.recoil&&o===2){const s=O.clamp((e.age-1.18)/1.22,0,1);this.clock.uOpen.value=.81*e.easeRise*Math.pow(1-s,2.25)}}dispose(){for(const e of this.children)e.removeFromParent(),e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(o=>o.dispose()):e.material.dispose();this.children.length=0}}const _e={sun:G(yo,"breakInCloud(p)"),cascade:G(Sl,"brooklet(p)"),flames:G(Pl,"vigil(p)"),ambient:G(Me,`mix(vec3(.009,.012,.032),vec3(.073,.125,.166),
    (.35+.65*smoothstep(-.64,1.,p.y))*(.27+.73*fbm3(vec2(1.5*p.x+.072*t,p.y-.04*t))))`)};class nr{constructor(e,o={}){g(this,"root",new ot);g(this,"uniforms");g(this,"clock",{t:{value:0},asp:{value:.46},full:{value:0},royal:{value:0},uOpen:{value:0},uStrength:{value:0}});g(this,"dialogue");g(this,"movable");g(this,"bank");g(this,"owned",[]);g(this,"grasses",[]);g(this,"carrier");g(this,"disposed",!1);g(this,"mounted",!1);const a=this.uniforms={...this.clock,uDemo:{value:new R},uRecall:{value:new R},uStudy:{value:new R},uFront:{value:1},uImpact:{value:1},uLadder:{value:1},uSilver:{value:0},uLip:{value:new R(0,-.46,1,0)},uCrest:{value:new R(0,.615,1,0)},...o};this.root.position.z=-.85,this.root.visible=!1;const l=e.backdrop??(e.motion?jo[e.motion].shader:void 0);if(l){const s=new Y(new wt(1,1),new V({vertexShader:qt,fragmentShader:l,uniforms:a,transparent:!0,depthWrite:!1}));this.owned.push(s),this.root.add(s),this.carrier=s}else this.carrier=this.root;if(e.duet&&(this.dialogue=new Yt,Object.assign(a,this.dialogue.uniforms)),e.motion){this.movable=new cr(e.motion,a);for(const s of this.movable.children)this.carrier.add(s)}for(const{kind:s,...i}of e.foliage??[])for(const r of wa(s,a,i))s==="grass"&&this.grasses.push(r),this.attach(r);e.ridge&&this.attach(oa(a)),e.mineral&&(this.bank=new Fa(e.mineral))}attach(e){this.carrier.add(e),this.owned.push(e)}bindMineral(){this.bank&&!this.disposed&&!this.mounted&&(this.carrier.add(this.bank.mesh(this.uniforms)),this.mounted=!0)}async warm(){this.bank&&(await this.bank.warm(),this.bindMineral())}update(e){if(this.disposed)return;const o=e.level>=2&&(e.level>2||e.age<2.4);if(this.root.visible=o,!!o){this.bindMineral(),this.root.scale.set(e.visHalfW*2.16,e.visHalfH*2.16,1),this.clock.asp.value=e.visHalfW/e.visHalfH,this.dialogue?.update(e.age,e.level===4),this.movable?this.movable.update(e):Kt(this.clock,e);for(const a of this.grasses)Mt(a,e.level)}}dispose(){if(!this.disposed){this.disposed=!0,this.root.visible=!1,this.root.removeFromParent(),this.bank?.dispose(),this.movable?.dispose();for(const e of this.owned)e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(o=>o.dispose()):e.material.dispose();this.root.clear(),this.owned.length=this.grasses.length=0}}}const fr=Ue+rt+`
  uniform vec4 uOne,uTwo,uCross,uDemo,uRecall;

  // As the fold reverses, the dye gathers into a lens. Simulate the
  // displaced back wall, wet rim and opposing specular in the same pass.
  vec3 inkLens(vec2 v,float age,vec3 dye,vec3 rim,float pressure){
    float r=length(v);
    if(r>1.8)return vec3(0.);
    float a=fbm3(v*.789+vec2(.604*age,-.386*age));
    float dist=r+.31*(a-.48)+.079*v.x*v.y;
    float thickness=sqrt(max(.0,1.-dist*dist));
    vec2 n=v*(1.-.53*thickness);
    float reflected=bell(dist-.927,.069)*(.25+.78*sq(v.x+.36));
    float spec=bell(length(n-vec2(-.34,.318)),.118);
    float caust=bell(length(n+vec2(-.156,.303))-.341,.084)
      *smoothstep(-.16,.436,-v.y);
    float absorb=bell(dist-.526,.392)*(.52+.71*a);
    float cutoff=1.-smoothstep(.93,1.069,dist);
    vec3 body=dye*(.175+absorb)+rim*(.476*caust+.693*reflected);
    vec3 light=vec3(1.,.948,.849)*(1.74*spec+.114*reflected);
    return body*cutoff+light*(.63+pressure)+rim*.228*bell(r,.798);
  }
  vec3 exposure(vec2 p,float k){
    vec4 bow=mix(uOne,uTwo,k),hand=mix(uDemo,uRecall,k);
    float overtaking=mix(uCross.x,uCross.y,k);
    float age=t-mix(.355*k,.353*(1.-k),overtaking);
    float enter=smoothstep(.02,.31,age);
    if(enter<.001)return vec3(0.);
    // The paper edge is the source. Keep the far plume fixed to the air
    // when the player tips the print down or away from the camera.
    float high=clamp(uCrest.y,.36,.78);
    float height=1.-high;
    float y=(p.y-high-.17*pitchAt(p.x,uCrest))/height;
    float skew=sin(1.17*age+.61*sin(.72*age));
    float lead=mix(1.-k,k,uCross.y);
    float turn=4.*overtaking*(1.-overtaking);
    float pressure=abs(bow.x)+.36*abs(bow.w)+.56*hand.z;
    float difference=k*(1.-2.*uCross.y);
    float aim=-.292+.557*bow.x+.19*hand.x+.106*skew+.058*sin(age*.61);
    aim+=.47*overtaking+.18*difference;
    float h=.436+.113*bow.y+.064*hand.y+.046*sin(1.35*age)
      +(.242*k-.121)*(1.-2.*uCross.y);
    float dx=p.x-aim;
    // A concentrated wave wrinkles the trailing film. It is the repeated
    // notch in the crest, rather than matching colours, that gives it away.
    float angle=.54*bow.w-.081+.294*sin(1.327*age);
    float curve=h-.69*sq(dx)+angle*dx
      +.097*sin(7.63*dx-.87*age+2.31*bow.z)*bell(dx,.69);
    float span=.234+.117*bow.z+.082*turn;
    float d=(y-curve)/span;
    float rear=bell(dx+.42,.74);
    float sharp=bell(dx-.071,.213+.087*turn);
    vec3 dye=mix(vec3(.037,.357,.576),vec3(.671,.066,.193),k);
    vec3 rim=mix(vec3(.262,1.,.944),vec3(1.,.644,.261),k);
    float drift=smoothstep(.97,2.48,t);
    float hold=mix(1.,.643+.17*lead,drift);
    float energy=hold*(.523+.253*lead+.716*pressure+.52*turn);
    vec3 ink=vec3(0.);
    if(abs(d)<4.8){
      vec2 uv=vec2(1.24*dx-.201*age,d);
      vec3 film=caustic(uv,.876+.313*bow.z,dye,rim);
      ink=film*(.51*rear+.342*sharp)*(1.-smoothstep(3.64,4.8,abs(d)));
    }
    vec2 light=vec2(dx*asp,(y-h)*height);
    float radius=min(height*.226,asp*.143);
    float wet=bell(light.y,.111)*bell(dx,.476);
    vec2 local=light/(radius*(.718+.33*bow.z+.08*pressure+.106*royal));
    local.y-=local.x*.43*angle;
    local*=vec2(.91,1.06);
    ink*=1.-.78*bell(length(local),1.22);
    ink+=inkLens(local,age,dye,rim,pressure)+dye*.423*wet;
    if(full>.5){
      vec2 drops=local+vec2(1.43+.53*sin(age*1.92),-.81+.39*cos(age*1.349));
      ink+=inkLens(drops*3.29,age,dye,rim,pressure);
    }
    // At T3 the latent image bleeds down the margin. At T4 the second
    // impression displaces the original and the displaced ink pools below.
    if(full>.5){
      float side=2.*k-1.;
      float bend=side*(.859+.077*sin(4.21*p.y+age*.821))+.056*bow.x;
      float flank=(p.x-bend)*asp;
      float b=bell(flank,.084+.066*abs(p.y));
      float slide=age-.832*(high-p.y);
      float shine=.29+.66*sq(.5+.5*sin(2.41*slide+.68*cos(.8*slide)));
      float throat=smoothstep(-.757,-.31,p.y)*(1.-smoothstep(high-.21,high+.14,p.y));
      float cascade=smoothstep(-.15,.37,slide)*throat;
      ink+=dye*b*(.23+.722*shine)*cascade;
      if(cascade>.001&&abs(flank)<.218){
        float grain=fbm3(vec2(4.21*p.y+.628*age,7.21*flank+.16*age));
        float fold=flank+.068*sin(5.8*p.y+.68*age+grain*2.77);
        float rip=bell(fold,.022)*(.45+.52*grain)+.33*bell(fold-.047,.047);
        float driftWave=bell(slide-.38,.22)+.32*shine+.22*turn;
        ink+=b*mix(dye,rim,.58)*rip*driftWave*cascade;
      }
      if(p.y<-.16){
        float depth=depthAt(p);
        float ripple=depth-.272-.127*sin(p.x*4.32-.84*age+k)-.12*overtaking;
        float seat=bell(p.x-side*(.68-1.04*uCross.w),.728);
        float returnWave=bell(slide-.522,.352)+.68*shine;
        float reach=smoothstep(-.05,.55,slide)*smoothstep(.0,.185,depth);
        ink+=dye*seat*bell(ripple,.256)*returnWave*reach;
        if(royal>.5&&reach>.001){
          ink+=caustic(vec2(p.x*.843-.12*age,ripple/.201),1.04,dye,rim)
            *seat*returnWave*reach*(.876+.69*turn);
        }
      }
    }
    return ink*energy*enter;
  }
  vec3 eventAt(vec2 p){
    vec3 c=depths(p,vec3(.112,.123,.302));
    vec3 trueInk=exposure(p,0.);
    vec3 copyInk=exposure(p,1.);
    // The overprint absorbs the ink behind it instead of turning white.
    float overlap=dot(copyInk,vec3(.37,.39,.24));
    float clear=1.-smoothstep(.93,1.056,abs(p.y));
    return c+uFront*clear*(copyInk+trueInk/(1.+1.44*overlap));
  }
`;function pr(t){switch(t){case"blossom":return{motion:"canopy",foliage:[{kind:"racemes"},{kind:"petals",petals:"loose",amount:.52}]};case"foliage":return{motion:"filteredShade",foliage:[{kind:"shade"},{kind:"grass"}]};case"facets":return{backdrop:_e.ambient,mineral:{habits:st().habits,lighting:"facet"}};case"reply":return{backdrop:Xt(fr),duet:!0};case"heat":return{backdrop:_e.flames};case"sun":return{backdrop:_e.sun};case"cascade":return{backdrop:_e.cascade};default:return{motion:t}}}function hr(t){switch(t){case"deflection":return"ward";case"suctionRecoil":return"lock";case"splitBeam":return"receiver";case"handoff":return"switch";case"suspension":return"palm";case"smokePocket":return"prize";case"returnFlow":return"recover";case"reply":return"mime";default:return}}class ur{constructor(){g(this,"root",new ot);g(this,"contact",new Wa);g(this,"cache",new Map);g(this,"selected");g(this,"disposed",!1)}field(e){if(this.disposed||e==="gallery"||e==="capture")return;const o=this.cache.get(e);if(o)return this.cache.delete(e),this.cache.set(e,o),o;if(this.cache.size>=6){for(const[l,s]of this.cache)if(s!==this.selected){this.cache.delete(l),s.dispose();break}}const a=new nr(pr(e),{...this.contact.uniforms,uSilver:this.contact.silver});return this.cache.set(e,a),this.root.add(a.root),a}async warm(e){let o=!1;const a=[];for(const l of new Set(e.map(kt))){const s=this.cache.has(l),i=this.field(l);i&&(s||(o=!0),a.push(i.warm()))}return await Promise.all(a),o&&!this.disposed}select(e){this.hide(),this.contact.select(hr(e),!0,!0),this.selected=this.field(e)}hide(){this.selected&&(this.selected.root.visible=!1),this.selected=void 0}update(e){return this.selected?.update(e),!!this.selected}dispose(){this.disposed=!0,this.hide();for(const e of this.cache.values())e.dispose();this.cache.clear(),this.root.clear()}}const vr=`
  attribute float aSeed, aSize, aTierRank, aLayer;
  uniform vec4 uCatch;
  uniform float uLive,uPath, uAge;
  uniform float uFlowPhase, uAlpha, uSurge, uHalfW, uHalfH, uDensityCap, uAllowFg, uDpr;
  varying float vAlpha, vSeed, vLayer;
  ${Ge+zt+Ft+At}
  void main() {
    float keep = aLayer > 1.5 ? uAllowFg : (1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank));
    float side = fract(aSeed * 7.13) > 0.5 ? 1.0 : -1.0;
    vec3 pos;
    float baseAlpha, pxCss;

    if(uPath>4.5){
      // Reuse the existing instanced seeds and draw. Age advances monotonically
      // even where the opening impulse decelerates into the idle motion.
      float h=fract(aSeed*41.74), q=fract(aSeed*27.41);
      float drift=.78*uAge+.73*(1.-exp(-2.48*uAge));
      bool middle=aLayer>.5&&aLayer<1.5;
      bool fire=uPath==7.||uPath==9.;
      bool dust=uPath==11.||uPath==12.||uPath==14.||uPath==16.;
      float lift=fire?.21: .055;
      float cyc=fract(h+drift*lift*(.68+.87*q));
      vec2 xy=vec2(side*(.55+.49*q),.99-2.*cyc);
      xy.x+=.081*sin(drift*1.32+h*28.);
      baseAlpha=(.23+.57*sq(sin(drift*(1.88+q)+h*13.)));
      pxCss=2.7+3.66*aSize;
      if(uPath==5.){
        float fall=fract(h+uAge*(.74+.72*q));
        xy=vec2(side*(.83+.31*q)+.57*(.52-fall),1.-2.*fall);
        baseAlpha=sin(3.14159*fall)*(.14+.57*q);
        pxCss=9.+10.*aSize;
      }else if(fire){
        xy.y=-.91+1.77*cyc;
        if(uPath==7.){
          // The bellows toss two fans of hot scale. Gravity bends the
          // cooling sparks back down; much smaller cinders keep rising.
          float launch=.376+.39*step(.5,q)+.291*aSize;
          float flight=clamp((uAge-launch)*.672,0.,1.);
          float throwHeight=heightAt(flight,5.33+1.82*h,5.79);
          float kick=sin(flight*3.14159);
          float sideJet=q<.5?-1.:1.;
          if(h>.08 && uAllowFg>.5 && middle && uAge<2.64){
            xy=vec2(sideJet*(.758+.206*aSize+.051*sin(7.*flight+h*7.)),-.752+throwHeight);
            xy.x-=sideJet*(.78*flight*flight-.228*flight)*h;
            baseAlpha=(1.4+.66*aSize)*kick;
            pxCss=4.6+8.42*aSize;
          } else {
            xy.x=side*(.68+.21*q+.104*sin(h*16.+3.7*drift));
            baseAlpha*=1.65;
          }
        }else if(uPath==9.) {
          float row=floor(q*2.99)*.5;
          xy=vec2(side*(.34+.99*row-.46*row*row),.694-.23*row-row*row);
          xy+=vec2(.13*sin(2.24*drift+h*19.),cyc*(.38+.38*row));
          baseAlpha*=smoothstep(.26+.62*row,.49+.62*row,uAge)*(1.-cyc);
        }
        baseAlpha*=1.48;
      }else if(dust) {
        if(uPath==14.||uPath==11.||uPath==16.){
          float impact=uPath==14.?.37:.54;
          float phase=clamp((uAge-impact-.2*h)*.73,0.,1.);
          float rise=sin(3.14159*phase);
          float cx=uPath==14.?-.71:uPath==11.?.74:side*.65;
          vec2 puff=vec2(cx+side*(.11+.62*q)*phase,-.7+(.12+.51*h)*rise);
          if(h>.38){
            xy=mix(xy,puff,smoothstep(.0,.12,rise));
            baseAlpha*=.14+rise;
          }
        }else{
          xy.y=1.-cyc*1.84;
          xy.x-=.24*cyc;
          baseAlpha*=.31+1.32*exp(-sq((xy.x-.12+.87*(.94-xy.y))*3.44));
        }
      }else if(uPath==8.||uPath==15.){
        xy.y=-xy.y;
        baseAlpha*=.39;
      }else if(uPath==10.){
        xy=vec2(2.*h-1.,.32+.2*q+.18*h+.17*sq(2.*h-1.));
        baseAlpha*=.45+.94*sq(sin(3.*drift+3.*xy.x));
        pxCss*=.75;
      }else if(uPath==13.||uPath==17.){
        xy=vec2(side*(.81+.16*sin(1.37*drift+7.*h)),cyc*2.-1.);
      }
      if(uPath==7.&&middle&&uAllowFg>.5&&h>.08){
        if(uAge>2.62)baseAlpha*=sin(cyc*3.14159)*smoothstep(2.64,3.24,uAge);
      } else if(uPath!=5.)baseAlpha*=sin(cyc*3.14159);
      if(!middle){
        xy.x=side*((aLayer>1.5?.885:.78)+.16*q+.043*sin(drift+18.*h));
        baseAlpha*=.17;
        pxCss=10.+21.*q;
        if(uPath==7.&&aLayer>1.5){
          xy.y=2.17*cyc-1.07;
          xy.x=side*(.943+.087*sin(drift*1.61+13.*h));
          baseAlpha+=sin(cyc*3.14159)*(.28+.63*exp(-sq((uAge-.89)*2.1)));
          pxCss=6.24+11.*q;
        }
      }
      if(uLive>1.5 && uPath==10. && (middle||aLayer>1.5)){
        // Droplets leave the leaf on unloading, then fall back under gravity.
        float x=h*1.96-.98;
        float d=.314+.51*q;
        bool returnFlow=uAllowFg>.5 && (aLayer>1.5||aSize>.63);
        float launch=returnFlow?acrossPitch(x,d):fromCard(x,d);
        float age=uAge-launch-.032;
        float flight=clamp(age/(.52+.64*aSize),0.,1.);
        float height=4.*flight*(1.-flight);
        float dir=returnFlow?-1.:sign(x+.16);
        float root=-.417-.614*d;
        float start=smoothstep(3.52,4.33,uAge);
        if(uAge>3.52){
          flight=fract(drift*(.228+.068*q)+h*3.2);
          height=sin(3.14159*flight);
          dir=.68;
        }
        xy=vec2(x+dir*flight*(.21+.54*q),root+height*(.12+.26*aSize));
        if(aLayer>1.5){
          xy=vec2(side*(.833+.148*q+.056*sin(flight*5.3+h*6.)),
                  -.7-.13*h+height*(.35+.52*q));
        }
        float sparkle=sq(sin(14.2*flight+27.*q));
        baseAlpha=height*(.35+.76*sparkle)*(uAge<=3.52?1.:.57*start);
        pxCss=1.84+4.96*aSize+(aLayer>1.5?2.8:0.);
      }else if(uLive>.5 && uPath==10. && (middle||aLayer>1.5)){
        // Each clipping leaves the passing wind front, rising and settling
        // at a different speed. Keep the upper lamps free of confetti.
        float delay=.36+.92*h;
        float first=clamp((uAge-delay)*1.12,0.,1.);
        float floatTime=fract(.244*uAge+.82*h+.3*q);
        float wake=sin(3.14159*first);
        float arc=sin(3.14159*floatTime);
        float v=uAge<2.3?first:floatTime;
        float up=uAge<2.3?wake:arc;
        xy=vec2(-1.23+2.01*h+.52*v,-.819+.147*q+up*(.12+.252*aSize));
        if(aLayer>1.5){
          xy.x=side*(.878+.093*sin(v*5.6+h*4.));
          xy.y=-.76+up*(.22+.39*q);
        }
        float glimmer=sin(7.4*drift+32.*h);
        baseAlpha=up*(.27+sq(glimmer)*.57)*(uAge<2.3?1.:.53*smoothstep(2.3,3.2,uAge));
        pxCss=2.4+4.83*aSize;
      }
      if(uLive>.5 && uPath==6. && middle){
        float travel=fract(h+.053*drift+.036*q*uAge);
        bool carried=uAllowFg>.5&&q>.30;
        if(carried&&uAge<3.36){
          float launch=(uLive>1.5?.61:.83)+.55*q+.38*h;
          float opening=clamp((uAge-launch)/(1.1+.42*aSize),0.,1.);
          float crest=sin(3.14159*opening);
          float speed=.19+.87*fract(aSeed*16.6)+.25*aSize;
          xy=vec2(-.17+side*(speed*opening+.09*q)+.20*opening*opening,
             .69+.09*h+crest*(.06+.08*aSize)-.17*opening);
          baseAlpha=crest*(.25+.5*q);
          pxCss=1.8+1.68*aSize+.89*crest;
        }else{
          float local=sin(6.283*travel);
          xy=vec2(1.32-2.64*travel,.59+.29*q+.09*local);
          baseAlpha=.38*sq(sin(2.6*drift+12.*q))*sq(local);
          if(carried)baseAlpha*=smoothstep(3.36,3.96,uAge);
          pxCss=1.8+2.*aSize;
        }
      }
      if(uLive>.5 && uPath==7. && middle && uAge>2.65){
        float flick=fract(q+uAge*(.149+.113*h));
        xy=vec2(side*(.86+.121*sin(5.*flick+h*21.)),-.804+flick*(1.08+.74*h));
        baseAlpha=(.89+1.13*q)*sin(flick*3.14159)*smoothstep(2.65,3.27,uAge);
        pxCss=2.41+5.42*aSize;
      }
      if(uLive>1.5 && middle){
        // Hot scale comes off the tip, only after the corresponding
        // contact has lit. The opposite tip answers at the second stroke.
        if(uPath==8. && h<.84){
          bool back=uAllowFg>.5 && q>.51;
          float launch=(back?.951:.435)+.138*aSize;
          float age=uAge-launch;
          float next=mod(uAge+.52,5.3)-1.031-.24*aSize;
          if(uAge>2.)age=next;
          float f=clamp(age*1.34,0.,1.);
          xy=vec2((back?-1.:1.)*(.494+f*(q-.43)*1.93),.73+heightAt(f,.42+h,1.98));
          baseAlpha=sin(3.14159*f)*(uAge>2.?.71:1.34);
          pxCss=2.2+4.18*aSize;
        }
        if(uPath==11.){
          // Powder detaches from the scuffed line at the arrival of the
          // pressure front. A few grains are caught in the returning wind.
          float x=2.*h-1.;
          float y=-.766+.151*x;
          float d=.33+clamp((-y-.395)*1.58,0.,1.2)*.38;
          bool back=uAllowFg>.5 && q>.56;
          float delay=back?acrossPitch(x-.83,d):fromCard(x-.83,d);
          float f=clamp((uAge-delay+.057)*1.21,0.,1.);
          float lift=sin(3.14159*f);
          xy=vec2(x-f*(.22+.67*q),y+heightAt(f,.23+.58*aSize,.67));
          baseAlpha=lift*(.57+1.16*aSize);
          pxCss=1.82+3.69*q;
          if(uAge>3.2){
            float l=fract(h+uAge*(.057+.063*q));
            xy=vec2(1.21-2.34*l,.774+.23*(q-.5)+.072*sin(7.*l+h));
            baseAlpha=.85*sq(sin(l*3.14159))*smoothstep(3.2,3.93,uAge);
          }
        }
        if(uPath==12.){
          float x=(h*2.-1.)*.97;
          float shift=noise(vec2(6.*x,2.56));
          float age=uAge-detachment(x,shift);
          float fall=clamp((age-.087*q)*1.23,0.,1.);
          float lift=clamp(age-.812,0.,1.);
          // Grains start just inside the growing opening, not on the
          // unbroken surface above the lip. Match the quad's half extents.
          float top=ledgeHeight(x,shift,noise(vec2(21.*x,13.9)))-.156+.032*q;
          float floorY=-.75+.134*x*x;
          xy=vec2(x+.074*side*fall,mix(top,floorY,fall*fall));
          xy+=vec2((q-.43)*.37*lift,heightAt(lift,.88*aSize,.93));
          xy/=vec2(1.02,1.04);
          baseAlpha=1.63*smoothstep(.0,.13,fall)*(1.-smoothstep(.37,.95,lift));
          pxCss=2.09+6.12*aSize;
          if(uAge>2.74){
            float l=fract(h+uAge*(.082+.061*q));
            xy=vec2(.41+1.25*(q-.64)-1.22*l,.869-1.54*l);
            baseAlpha=(.53+1.21*sq(sin(12.*h+2.72*drift)))*sin(l*3.14159)*smoothstep(2.74,3.32,uAge);
            pxCss=2.+3.02*aSize;
          }
        }
        if(uPath==13.){
          float f=fract(h+drift*(.087+.066*q));
          float x=side*(.56+.42*q+.073*sin(5.6*f+17.*h));
          float r=.7;
          float endY=.164+sqrt(max(.006,r*r-sq(x*uHalfW/max(.01,uHalfH))));
          xy=vec2(x,mix(-.713,endY,f));
          baseAlpha=sin(f*3.14159)*(.34+.81*sq(cos(11.*f+h)));
          pxCss=2.09+4.3*q;
        }
        if(uPath==14.){
          bool crossBack=uAllowFg>.5 && h>.477;
          float delay=(crossBack?.91:.377)+.12*q;
          float f=clamp((uAge-delay)*1.21,0.,1.);
          float fly=(crossBack?-1.:1.)*(-.79+1.72*f);
          xy=vec2(-.73+1.78*f+(aSize-.54)*.67,fly+.27*(q-.5));
          baseAlpha=(.51+1.61*q)*sin(3.14159*f);
          pxCss=3.2+7.3*q;
          if(uAge>2.13){
            float age=fract(h+drift*(.14+.16*q));
            float s=-1.05+2.11*age;
            xy=vec2(s+(q-.5)*.94,s+.117*sin(age*6.21+h*8.));
            baseAlpha=(.28+1.7*sq(sin(4.1*drift+21.*q)))*sin(3.14159*age)*smoothstep(2.13,2.85,uAge);
          }
        }
      }
      if(uPath==21.){
        // Motes only catch light when they enter the same shaft as the petals.
        float life=fract(h+drift*(.044+.044*q));
        float sweep=1.-exp(-max(.0,uAge-.17)*2.3);
        float flutter=sin(uAge*(.91+q)+7.1*h);
        xy=vec2(2.23*q-1.16+.096*flutter+.141*sweep,2.38*life-1.26+.04*flutter);
        if(aLayer>1.5)xy.x=side*(.888+.181*q+.046*flutter);
        vec2 v=vec2((xy.x+.584)*uHalfW*1.0196/max(.01,uHalfH),.936-xy.y);
        float shaft=exp(-sq((v.x-.383*v.y)/(.094+.244*max(.0,v.y))));
        float gleam=sq(.5+.5*sin(drift*(2.2+1.7*q)+h*23.));
        baseAlpha=sin(3.14159*life)*(.126+1.37*shaft)*(.318+1.97*gleam);
        if(!middle)baseAlpha*=.244;
        pxCss=middle?2.14+4.81*aSize:9.+22.*aSize;
      }
      if(uPath==18. || uPath==19. || uPath==20.){
        // The same particle buffer serves three materials. Fading before
        // wrap keeps the slow fall continuous even during long inspections.
        float life=fract(h+(.041+.036*q)*drift);
        float fade=sin(3.14159*life);
        float sway=.06*sin(1.41*uAge+31.*h);
        float gleam=sq(.5+.5*sin(drift*(2.1+q)+h*31.));
        if(uPath==18.){
          xy=vec2(1.34-2.69*life,.525+.48*q+.091*sin(7.4*life+25.*h));
          xy.y-=.28*life+.06*sway;
          if(aSize<.3)xy.y-=1.339;
          baseAlpha=fade*(.34+gleam)*(.74+.59*exp(-sq((uAge-.86+.2*xy.x)/.32)));
        }else if(uPath==19.){
          xy=vec2(2.*q-1.+sway,1.09-2.17*life);
          vec2 ray=vec2(xy.x+.816,1.049-xy.y);
          float slope=ray.x*uHalfW*1.0196/max(.01,uHalfH)-.573*ray.y;
          float light=exp(-sq(slope/(.116+.31*max(.0,ray.y))));
          float flare=.93*exp(-sq((uAge-.43-.148*xy.x)/.244))+
            .86*uAllowFg*exp(-sq((uAge-1.396+.198*xy.x)/.271));
          baseAlpha=light*fade*(.72+1.68*gleam)*(.88+flare);
        }else{
          xy=vec2(2.11*q-1.06+sway,side*(.59+.41*life)+.023*sin(21.*h+uAge));
          baseAlpha=fade*(.08+1.37*sq(gleam));
        }
        pxCss=2.1+4.9*aSize;
        if(!middle){
          pxCss=12.+22.*aSize;
          baseAlpha*=.17;
          if(aLayer>1.5)xy.x=side*(.861+.187*q+sway);
        }
      }
      pos=vec3(xy*vec2(uHalfW,uHalfH),aLayer>1.5?.59:-.826);
    } else if (aLayer < 0.5) {
      float cyc = fract(aSeed * 2.71 + uFlowPhase * (0.022 + fract(aSeed * 4.3) * 0.018));
      pos = vec3(side * (0.46 + fract(aSeed * 5.91) * 0.62) * uHalfW + sin(uFlowPhase * 0.34 + aSeed * 15.0) * 0.12, (cyc - 0.5) * 2.16 * uHalfH, -0.91 - fract(aSeed * 6.1) * 0.05);
      baseAlpha = sin(cyc * 3.14159265) * (0.58 + 0.42 * sin(uFlowPhase * 0.90 + aSeed * 21.0)) * (0.17 + uSurge * 0.07);
      pxCss = mix(15.0, 38.0, aSize);
    } else if (aLayer < 1.5) {
      float cyc = fract(aSeed * 3.37 + uFlowPhase * (0.038 + fract(aSeed * 5.1) * 0.036));
      float nx = (fract(aSeed * 8.17) - 0.5) * 2.08;
      float ny = (0.52 - cyc * 1.04) * 2.0;
      pos = vec3(nx * uHalfW + sin(uFlowPhase * 0.68 + aSeed * 25.0) * 0.085, ny * uHalfH, -0.83 - fract(aSeed * 9.3) * 0.07);
      float inBeam = max(exp(-sq(((nx + 0.58) * 0.88 + (ny - 1.05) * 0.42) / 0.56)), exp(-sq(((nx - 0.62) * 0.88 - (ny - 1.05) * 0.42) / 0.50)) * 0.72);
      float tw = 0.34 + 0.66 * pow(max(0.0001, 0.5 + 0.5 * sin(uFlowPhase * (2.2 + fract(aSeed * 11.7) * 2.4) + aSeed * 37.0)), 2.6);
      float faceRest = 0.42 + 0.58 * smoothstep(0.24, 0.82, length(vec2(nx * 1.05, ny * 0.85)));
      baseAlpha = sin(cyc * 3.14159265) * tw * (0.16 + 0.84 * inBeam) * faceRest * (0.76 + uSurge * 0.24);
      pxCss = mix(2.2, 6.8, aSize) * (0.78 + 0.36 * inBeam);
    } else {
      float cyc = fract(aSeed * 4.19 + uFlowPhase * (0.028 + fract(aSeed * 3.7) * 0.022));
      pos = vec3(side * (0.90 + fract(aSeed * 6.73) * 0.22) * uHalfW + sin(uFlowPhase * 0.40 + aSeed * 19.0) * 0.09, (cyc - 0.5) * 2.04 * uHalfH, 0.58 + fract(aSeed * 2.9) * 0.12);
      baseAlpha = sin(cyc * 3.14159265) * (0.64 + 0.36 * sin(uFlowPhase * 0.78 + aSeed * 29.0)) * (0.14 + uSurge * 0.06);
      pxCss = mix(32.0, 64.0, aSize);
    }

    if (uCatch.x>=0. && aLayer>.5 && aLayer<1.5) {
      float age=uCatch.x;
      float along=smoothstep(.0,.52+.19*fract(aSeed*31.),age);
      vec2 aim=vec2(.173*uCatch.y*uHalfW,.73*uHalfH);
      vec2 origin=vec2(side*(.79+.25*aSize)*uHalfW,uHalfH*(.46+.48*fract(aSeed*15.1)));
      vec2 head=mix(origin,aim,along);
      head.y+=sin(along*3.14159)*(.12+.21*aSize);
      float rise=1.-smoothstep(.64,.78,age);
      float spray=(1.-uCatch.z)*step(.005,uCatch.z)*uAllowFg;
      vec2 kick=vec2(side*(.16+.74*aSize),fract(aSeed*5.47)*.68-.27);
      if(spray>0.)head=aim+spray*kick;
      float strength=max(rise,1.5*uCatch.z*uAllowFg);
      if (strength>.005) {
        pos.xy=head;
        baseAlpha=(.46+.52*aSize)*strength;
      } else baseAlpha*=smoothstep(.78,.98,age);
    }
    if (uPath>.5 && uPath<4.5 && aLayer>.5 && aLayer<1.5) {
      float h=fract(aSeed*43.74);
      float q=fract(aSeed*73.1);
      if(uPath<1.5){
        // Airborne pollen travelling in the same diagonal shaft as the sun.
        float age=fract(h+uAge*(.084+.09*q)+.32*(1.-exp(-uAge*3.)));
        vec2 ray=vec2(.55-2.1*age+(q-.5)*1.7,.9-1.9*age+.12*sin(h*11.+3.2*age));
        pos.xy=ray*vec2(uHalfW,uHalfH);
        baseAlpha=sin(age*3.14159)*(.23+.69*sq(sin(uAge*2.+h*11.)));
      } else if(uPath<2.5){
        baseAlpha*=.22;
      } else if(uPath<3.5){
        // Droplets rise from the impact zone, then fall back into the pool.
        float flight=fract(h+uAge*(.56+.44*q));
        pos.xy=vec2(side*(.90-flight*(.15+.53*aSize)),-.61+flight*(1.-flight)*(.1+.82*q))*vec2(uHalfW,uHalfH);
        baseAlpha=sin(3.14159*flight)*(.26+.56*q)*smoothstep(.29,.86,uAge);
        pxCss=1.65+2.7*q;
      } else {
        pos.xy=vec2(2.*h-1.,(q-.5)*2.08+.07*sin(.72*uAge+23.*aSeed))*vec2(uHalfW,uHalfH);
        baseAlpha=pow(max(.0001,.5+.5*sin(2.1*uAge+31.*q)),6.)*.95;
      }
    } else if (uPath>1.5 && uPath<2.5) baseAlpha*=.7;
    vAlpha = baseAlpha * uAlpha * keep;
    vSeed = aSeed;
    vLayer = aLayer;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float depthScale = clamp(8.2 / max(-mvPos.z, 0.8), 0.72, 1.32);
    gl_PointSize = (keep > 0.01 && vAlpha > 0.005) ? clamp(pxCss * depthScale * uDpr, 2.0, 148.0) : 0.0;
  }
`,dr=`
  precision highp float;
  uniform float uPath,uLive;
  uniform vec3 uPrimary, uSecondary, uFlareTint;
  varying float vAlpha, vSeed, vLayer;
  float sq(float x) { return x * x; }

  void main() {
    if (vAlpha < 0.005) discard;
    float r = length((gl_PointCoord - 0.5) * 2.0);
    if (r > 1.0) discard;

    float shape;
    vec3 col;
    if (vLayer > 0.5 && vLayer < 1.5) {
      float heart = exp(-r * r * 11.5);
      shape = heart + (1.0 - smoothstep(0.18, 1.0, r)) * 0.38;
      col = mix(mix(uPrimary, uSecondary, fract(vSeed * 6.3)), vec3(1.00, 0.99, 0.95), clamp(heart * 0.72 + 0.18, 0.0, 0.95));
    } else if (vLayer < 0.5) {
      shape = (1.0 - smoothstep(0.46, 1.0, r)) * 0.56 + exp(-sq((r - 0.74) / 0.16)) * (1.0 - smoothstep(0.80, 1.0, r)) * 0.42;
      col = mix(mix(uPrimary, mix(uSecondary, uFlareTint, 0.35), fract(vSeed * 7.9)), uSecondary, 0.30);
    } else {
      shape = pow(max(0.0001, 1.0 - smoothstep(0.0, 1.0, r)), 1.55) * 0.72 + exp(-sq((r - 0.66) / 0.24)) * (1.0 - smoothstep(0.68, 1.0, r)) * 0.28;
      col = mix(mix(uPrimary, uSecondary, fract(vSeed * 5.3) * 0.72), vec3(1.00, 0.97, 0.91), 0.22);
    }
    if(uPath>4.5){
      if(uPath==7. && vLayer>.5){
        vec2 p=gl_PointCoord-.5;
        shape=.33*exp(-sq(r*1.68))+exp(-sq((p.x+.37*p.y*sin(vSeed*23.))*8.)-sq(3.34*p.y));
      }
      if(uPath==5. && vLayer>.5 && vLayer<1.5){
        vec2 uv=gl_PointCoord*2.-1.;
        shape=exp(-sq((uv.x+.26*uv.y)*10.)-sq(uv.y*1.76));
      }
      vec3 gold=vec3(1.,.76,.39);
      if(uPath==7.||uPath==9.)col=mix(vec3(1.,.21,.04),gold,vSeed);
      else if(uPath==10.||uPath==13.||uPath==17.)col=mix(vec3(.52,1.,.73),vec3(.87,1.,.92),vSeed);
      else if(uPath==18.)col=mix(vec3(.69,.42,1.),vec3(1.,.92,.76),vSeed);
      else if(uPath==19.)col=mix(gold,vec3(1.,.95,.77),vSeed);
      else if(uPath==21.)col=mix(vec3(1.,.598,.283),vec3(1.,.969,.786),vSeed);
      else if(uPath==20.)col=mix(vec3(.33,.81,1.),vec3(1.,.63,.92),vSeed);
      else if(uPath==6.||uPath==11.||uPath==12.||uPath==14.||uPath==16.)col=mix(gold,vec3(1.,.92,.77),vSeed);
    }
    if(uLive>1.5 && vLayer>.5 && vLayer<1.5){
      vec2 z=gl_PointCoord-.5;
      if(uPath==8.||uPath==14.){
        float axis=uPath==14.?z.x-z.y*.74:z.x+.42*z.y*sin(31.*vSeed);
        shape=exp(-sq(axis*11.)-sq(z.y*3.14))+.29*exp(-sq(r*1.82));
        col=mix(vec3(1.,.37,.073),vec3(1.,.894,.47),vSeed);
      }
      if(uPath==12.)col=mix(vec3(.68,.377,.129),vec3(1.,.973,.73),vSeed);
    }
    gl_FragColor = vec4(col, clamp(shape * vAlpha, 0.0, 0.88));
  }
`,mr={dust:0,pollen:1,mist:3,glint:4,ridge:6,hotScale:7,electrode:8,cinder:9,dew:10,powder:11,spall:12,rising:13,impact:14,crossBreeze:18,shaft:19,spectrum:20,petalLight:21},ve=26,et=72,gr=14,ue=ve+et+gr;function xr(){const t=new Float32Array(ue*3),e=new Float32Array(ue),o=new Float32Array(ue),a=new Float32Array(ue),l=new Float32Array(ue),s=ve+et;for(let r=0;r<ue;r++)e[r]=Ae(r*17.3+4.7),o[r]=Ae(r*9.7+1.9),l[r]=r<ve?0:r<s?1:2,a[r]=r<ve?r/Math.max(1,ve-1):r<s?(r-ve)/Math.max(1,et-1):.5;const i=new Q;return i.setAttribute("position",new Z(t,3)),i.setAttribute("aSeed",new Z(e,1)),i.setAttribute("aSize",new Z(o,1)),i.setAttribute("aTierRank",new Z(a,1)),i.setAttribute("aLayer",new Z(l,1)),i}class yr{constructor(e="dust",o=new R(-1,0,0,0)){g(this,"root");g(this,"material");g(this,"phase",0);const a=xr();this.material=new V({vertexShader:vr,fragmentShader:dr,transparent:!0,blending:Go,depthWrite:!1,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uSurge:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uLive:{value:2},uAge:{value:0},uPath:{value:0},uCatch:{value:o},uDensityCap:{value:.4},uAllowFg:{value:0},uDpr:{value:1},uPrimary:{value:new se(1,.81,.52)},uSecondary:{value:new se(1,.95,.86)},uFlareTint:{value:new se(1,.86,.68)}}});const l=new Vo(a,this.material);l.frustumCulled=!1,this.root=l,this.select(e)}select(e){this.phase=0,this.material.uniforms.uPath.value=mr[e],this.material.uniforms.uLive.value=2,this.material.uniforms.uAlpha.value=0}update(e){if(this.root.visible=e.level>=2&&(e.level>2||e.age<2.4),!this.root.visible)return;this.phase+=O.clamp(e.dt,0,.05)*O.lerp(1.72,.78,e.breathBlend);const o=e.age,a=Math.max(0,o-.04);this.drive(e,this.phase,O.clamp(a/.09,0,1)*Math.pow(Math.max(0,1-a/.92),3.2),1-Math.pow(1-O.clamp((o-.03)/.44,0,1),3))}drive(e,o,a,l){const s=e.level===4,i=e.level>=3,r=e.breathFloor*e.breathBlend;this.material.uniforms.uAge.value=e.age;const c=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.material.uniforms.uFlowPhase.value=o,this.material.uniforms.uAlpha.value=Math.max(e.burstEnvelope,r*.96)*l,this.material.uniforms.uSurge.value=a,this.material.uniforms.uHalfW.value=e.visHalfW*1.02,this.material.uniforms.uHalfH.value=e.visHalfH*1.04,this.material.uniforms.uDensityCap.value=s?1:i?.72:.4,this.material.uniforms.uAllowFg.value=s?1:0,this.material.uniforms.uDpr.value=c}dispose(){this.root.removeFromParent(),this.root.geometry.dispose(),this.material.dispose()}}const br=t=>t==="v59"||t==="v60"||t==="v61"||t==="v62"||t==="v63"||t==="v64"||t==="v65";var j=(t=>(t[t.Gallery=0]="Gallery",t[t.Sun=1]="Sun",t[t.Shutter=2]="Shutter",t[t.Falls=3]="Falls",t[t.Crystal=4]="Crystal",t[t.Storm=5]="Storm",t[t.Summit=6]="Summit",t[t.Hearth=7]="Hearth",t[t.Grid=8]="Grid",t[t.Shrine=9]="Shrine",t[t.Turf=10]="Turf",t[t.Court=11]="Court",t[t.Ruins=12]="Ruins",t[t.Canopy=13]="Canopy",t[t.Dojo=14]="Dojo",t[t.Radio=15]="Radio",t[t.Fault=16]="Fault",t[t.Eco=17]="Eco",t[t.Arbour=18]="Arbour",t[t.Window=19]="Window",t[t.Split=20]="Split",t[t.Perfume=21]="Perfume",t[t.Squall=22]="Squall",t[t.Strike=23]="Strike",t[t.Catwalk=24]="Catwalk",t[t.Crosswind=25]="Crosswind",t[t.Slipstream=26]="Slipstream",t[t.Vesper=27]="Vesper",t[t.Steps=28]="Steps",t[t.Draw=29]="Draw",t[t.Leaf=30]="Leaf",t[t.Prizes=31]="Prizes",t[t.Ascent=32]="Ascent",t[t.Exchange=33]="Exchange",t[t.Mimic=34]="Mimic",t[t.Toss=35]="Toss",t[t.Reprisal=36]="Reprisal",t[t.Separate=37]="Separate",t[t.Ward=38]="Ward",t[t.Retrieval=39]="Retrieval",t))(j||{});const wr=new Map([["brooklet hill",3],["crystal cave",4],["stormy mountains",5],["mt. coronet",6],["giant hearth",7],["power plant",8],["shrine of punishment",9],["turffield stadium",10],["training court",11],["collapsed stadium",12],["aether paradise conservation area",13],["martial arts dojo",14],["radio tower",15],["broken ground gym",16],["ecogym",17]]);function kr(t,e="current"){if(e==="current")return 0;if(e==="v222"&&(e="current"),e==="current"&&he(t)==="retrieval")return 39;if(e==="v71"&&(e="current"),e==="current"){const r=he(t);if(r==="separate"||r==="bench")return 37;if(r==="ward")return 38}if((e==="v70"||e==="v69"||e==="v68")&&(e="current"),e==="current"&&he(t)==="reprisal")return 36;if((e==="v67"||e==="draft"||e==="v66")&&(e="current"),e==="current")switch(he(t)){case"mimic":return 34;case"toss":return 35}if(br(e)&&(e="current"),e==="current")switch(he(t)){case"prizes":return 31;case"ascent":return 32;case"exchange":return 33}(e==="v58"||e==="v57"||e==="v56")&&(e="current");const o=e==="current"||e==="v55"||e==="v54"||e==="v53";if(o||e==="v52"||e==="v51"||e==="v50"||e==="v49"){const r=he(t);if(e==="current"||e==="v55"){if(r==="steps")return 28;if(r==="draw")return 29;if(r==="leaf")return 30}if(e==="current"||e==="v55"||e==="v54"){if(r==="crosswind")return 25;if(r==="slipstream")return 26;if(r==="vesper")return 27}if(o||e==="v52"||e==="v51"){if(r==="squall")return 22;if(r==="strike")return 23;if(r==="catwalk")return 24}if(r==="arbour")return 18;if(r==="window")return e==="v49"?19:21;if(r==="split")return e==="v49"?20:4}const a=t.split(/\s*·\s*/),l=a.findIndex(r=>/^trainer$/i.test(r));if(l<1||l>2)return 0;const s=a[l-1].replace(/’/g,"'").trim().toLowerCase(),i=a[l+1]?.toLowerCase();if(i==="supporter"){if(s==="lillie's full force")return 1;if(s==="giovanni's charisma")return 2}return i==="stadium"?wr.get(s)??0:0}function qr(t){return/^(?:ultra ball|高级球|高級球)\s*·\s*trainer\s*·\s*item\b/i.test(t.trim())}let Ne;async function Oo(){Ne||(Ne=(await Bo(async()=>{const{TrainerStories:t}=await import("./trainerStories-_0p3RUEG.js");return{TrainerStories:t}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]),import.meta.url)).TrainerStories)}const yt={gallery:"dust",capture:"dust",blossom:"crossBreeze",foliage:"dew",facets:"glint",discharge:"electrode",cascade:"mist",sun:"pollen",heat:"cinder",breakThrough:"spall",airImpact:"impact"};function Be(t){const e=t.toLowerCase();return/ace\s*spec|王牌规格/.test(e)?{p:[1,.24,.58],s:[1,.78,.9],f:[1,.48,.76],d:[.026,.005,.016]}:/竞技场|\bstadium\b/.test(e)?{p:[.36,.8,1],s:[.8,.96,.96],f:[.62,.9,1],d:[.006,.015,.03]}:/道具卡|\bitem\b|\btool\b/.test(e)?{p:[.98,.77,.36],s:[1,.92,.72],f:[1,.84,.52],d:[.02,.013,.006]}:/坂木|火箭队|赤日|魁奇思|弗拉达利|\bgiovanni\b|\brocket\b|\bcyrus\b|\bghetsis\b|\blysandre\b/.test(e)?{p:[.92,.38,.42],s:[.98,.84,.58],f:[1,.62,.54],d:[.022,.007,.011]}:{p:[.96,.81,.52],s:[1,.95,.86],f:[.76,.86,1],d:[.015,.012,.018]}}const Ar=`
  precision highp float;
  uniform float uFlowPhase, uEnv, uOledBlack, uAspect, uTier, uDualArc, uVenue;
  uniform float uInhale, uFlareStr, uFlareSweep, uCrownOpen;
  uniform vec3 uPrimary, uSecondary, uFlareTint, uDark;
  varying vec2 vUv;
  ${Se}
  ${Ua}

  float tyndallFan(vec2 p, vec2 src, vec2 axis, float reach, float freqA, float freqB, float dirSign, float t) {
    vec2 rel = p - src;
    float dist = length(rel) + 0.001;
    vec2 dir = rel / dist;
    vec2 perp = vec2(-axis.y, axis.x);
    float fanCoord = dot(dir, perp);
    float env = smoothstep(0.46, 0.985, dot(dir, axis))
      * smoothstep(0.10, 0.42, dist) * (1.0 - smoothstep(reach * 0.48, reach, dist));
    float silk = fbm3(vec2(fanCoord * 4.4 + t * 0.11 * dirSign, dist * 1.45 - t * 0.14));
    float rayA = pow(max(0.0001, 0.5 + 0.5 * sin(fanCoord * freqA + t * 0.52 * dirSign + silk * 1.8)), 3.6);
    float rayB = pow(max(0.0001, 0.5 + 0.5 * sin(fanCoord * freqB - t * 0.39 * dirSign + silk * 1.2 + 1.9)), 4.8);
    float shimmer = 0.70 + 0.30 * sin(fanCoord * 3.4 - t * 1.05 * dirSign + dist * 1.2);
    return (rayA * 0.58 + rayB * 0.42) * env * (0.64 + 0.36 * silk) * shimmer;
  }

  vec3 galleryStars(vec2 p, float t, float tier) {
    if (tier < 0.25) return vec3(0.0);
    vec3 acc = vec3(0.0);
    for (int l = 0; l < 2; l++) {
      vec2 gv = p * (l == 0 ? 10.5 : 17.8) + vec2(float(l) * 11.3, float(l) * 19.1);
      vec2 id = floor(gv), f = fract(gv) - 0.5;
      float h = hash21(id + float(l) * 41.0);
      if (h > (l == 0 ? 0.87 : 0.92)) {
        float d = length(f - (vec2(hash21(id + 3.1), hash21(id + 7.9)) - 0.5) * 0.62);
        float core = exp(-d * d * (l == 0 ? 220.0 : 300.0));
        float tw = 0.36 + 0.64 * pow(max(0.0001, 0.5 + 0.5 * sin(t * (1.5 + h * 2.1) + h * 43.0)), 2.8);
        acc += mix(uSecondary, uPrimary, fract(h * 9.7) * 0.65) * core * tw * (l == 0 ? 0.62 : 0.38);
      }
    }
    return acc * smoothstep(0.25, 0.60, tier);
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
      * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    float asp = max(uAspect, 0.35);
    vec2 p = (vUv - 0.5) * vec2(2.0 * asp, 2.0);
    float nx = p.x / asp;
    float rCenter = length(vec2(nx * 0.92, p.y * 0.78));
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    // 70% calm OLED velvet darkroom keeping character artwork crisp
    vec3 col = mix(mix(uDark * 1.45, uDark * 0.42, uOledBlack), mix(uDark * 0.45, vec3(0.002, 0.002, 0.004), uOledBlack), smoothstep(0.10, 1.08, rCenter));
    col *= (1.0 - uInhale * 0.42);

    // Bilateral asymmetric fbm3 silk Tyndall fans (key upper-left + soft pearl rim upper-right)
    float keyFan = tyndallFan(p, vec2(-0.68 * asp, 1.38), normalize(vec2(0.32, -0.947)), 2.75, 12.5, 22.0, 1.0, uFlowPhase);
    float rimFan = tyndallFan(p, vec2(0.74 * asp, 1.36), normalize(vec2(-0.34, -0.940)), 2.48, 15.0, 26.0, -1.0, uFlowPhase * 0.92 + 1.7) * smoothstep(0.12, 0.62, uTier);
    float crownAura = exp(-sq(length(vec2(nx * 0.96, (p.y - 0.50) * 1.42)) / 0.68)) * (0.20 + 0.14 * uTier);
    float floorWash = exp(-sq((p.y + 0.96) / 0.26)) * exp(-sq(nx / 0.88)) * (0.14 + 0.08 * uTier);
    float rest = 1.0 - (1.0 - smoothstep(0.18, 0.72, length(vec2(nx * 1.04, p.y * 0.82)))) * 0.34;
    float gain = mix(0.70, 1.08, uTier) * uCrownOpen;
    bool ball = uVenue < -1.5;
    if(ball) gain*=.49;

    // A stadium opens across both banks. Tools catch a close travelling
    // reflection. Reserve the still portrait light for a Supporter.
    if (uVenue > 0.5) {
      float spread = 0.24 + 0.43*uCrownOpen + 0.052*sin(uFlowPhase*1.3);
      float bank = abs(nx) - spread + (p.y-0.78)*0.32;
      float distanceToLamp = abs(p.y-0.82+0.18*nx*nx);
      float bulb = exp(-sq(bank/0.124)-sq(distanceToLamp/0.042));
      float shafts = exp(-sq(bank/0.19))*smoothstep(-0.56,0.79,p.y);
      col += (uSecondary * 0.78*bulb + uPrimary*0.44*shafts) * gain;
    } else if (uVenue < -0.5) {
      float axis = p.y - 0.47*nx - 0.52*sin(uFlowPhase*1.22);
      float spec = exp(-sq(axis/0.059)) + 0.44*exp(-abs(axis)*6.2);
      col += mix(uPrimary,uSecondary,0.44) * spec * gain * smoothstep(0.46,0.94,abs(nx)) * 0.66;
    }
    vec3 keyCol = mix(uPrimary, uSecondary, clamp(0.24 + (1.0 - (p.y + 1.0) * 0.32) * 0.26, 0.0, 0.68));
    col += (keyCol * keyFan * 0.56 + mix(uSecondary, uFlareTint, 0.34) * rimFan * 0.34) * rest * gain;
    col += (uPrimary * (crownAura * 0.28 + floorWash * 0.32) + uSecondary * floorWash * 0.12) * uCrownOpen;

    // Dual hair-fine 130-deg partial Champion crown arcs sweeping open center-outward
    vec2 cc = p - vec2(0.0, 0.27);
    float cr = length(cc);
    float cdy = cc.y / max(0.001, cr);
    float openShift = mix(0.62, 0.0, uCrownOpen);
    float outerMask = smoothstep(0.34, 0.88, cdy - openShift);
    float innerMask = smoothstep(0.46, 0.96, cdy - openShift);
    float arcR = min(0.55, 0.50 * asp / 0.46);
    float innerR = arcR - 0.042;
    float gleamX = sin(uFlowPhase * 0.62) * 0.68;

    float outerArc = (exp(-sq((cr - arcR) / 0.0038)) * 1.08 + exp(-sq((cr - arcR) / 0.028)) * 0.17) * outerMask;
    float innerArc = (exp(-sq((cr - innerR) / 0.0026)) * 0.72 + exp(-sq((cr - innerR) / 0.018)) * 0.10) * innerMask * uDualArc;
    vec2 apex = cc - vec2(0.0, arcR);
    float apexPin = exp(-sq(apex.x / 0.020) - sq(apex.y / 0.0065)) * 0.95 * (0.45 + 0.65 * uFlareStr);
    float apexGlow = exp(-dot(apex, apex) * 140.0) * 0.52 * (0.28 + 0.48 * uFlareStr);

    if (uVenue > 0.5) {
      // The rim of a bank of stadium lights is very shallow in elevation.
      float rim = p.y-0.71+0.21*nx*nx;
      float pool = exp(-sq((abs(nx)-0.57)/0.27));
      col += uSecondary*gain*pool*(0.57*exp(-abs(rim)*102.0)+0.30*exp(-abs(rim)*17.0));
    } else if (uVenue < -0.5) {
      if(ball) {
        col += capture(vec2(nx,p.y), uTier);
      } else {
        float tilt = p.y - 0.78 - 0.20*nx - 0.07*gleamX;
        float high = exp(-abs(tilt)*96.0) + 0.52*exp(-abs(tilt)*18.0);
        col += mix(uPrimary,uSecondary,0.46) * high * exp(-sq((nx-gleamX)/0.42)) * gain;
      }
    } else {
    col += mix(uPrimary, uSecondary, 0.42) * outerArc * (0.56 + 0.72 * exp(-sq((nx - gleamX) / 0.24)));
    col += mix(uSecondary, uFlareTint, 0.22) * innerArc * (0.62 + 0.52 * exp(-sq((nx + gleamX) / 0.28)));
    col += vec3(1.00, 0.98, 0.94) * (apexPin + apexGlow) * uCrownOpen;

    }

    // Opening horizontal anamorphic cinema lens flare (+ whisper periodic echo on T3/T4)
    float dy = p.y - (0.27 + arcR);
    float dx = nx - uFlareSweep;
    float breathEcho = smoothstep(0.35, 0.90, uTier) * 0.16 * pow(max(0.0001, 0.5 + 0.5 * sin(uFlowPhase * 0.95 - 0.8)), 5.0);
    float fAmp = uFlareStr * mix(0.72, 1.18, uTier) + breathEcho;
    if (!ball && fAmp > 0.003) {
      float span = mix(0.68, 1.36, clamp(uFlareStr * 0.85 + uTier * 0.35, 0.0, 1.0));
      float needle = (1.0 / (1.0 + sq(dy / 0.0034) * 4.5)) * exp(-sq(dx / span));
      float wing = (1.0 / (1.0 + sq(dy / 0.024) * 2.2)) * exp(-sq(dx / (span * 1.18)));
      float echo = (exp(-sq((dx + 0.44) / 0.22)) + exp(-sq((dx - 0.44) / 0.22))) * (1.0 / (1.0 + sq(dy / 0.0085) * 3.0)) * uDualArc;
      vec3 fCol = vec3(1.00, 0.98, 0.95) * needle * 1.32
        + mix(uPrimary, uFlareTint, clamp(abs(dx) * 0.92, 0.0, 0.78)) * wing * 0.46
        + mix(uFlareTint, uPrimary, 0.38) * echo * 0.38;
      col += fCol * fAmp;
    }

    col += galleryStars(p, uFlowPhase, uTier) * (1.0 - clamp((keyFan + rimFan) * 0.48, 0.0, 0.52)) * uCrownOpen;
    col = softShoulder(col * (0.58 + 0.50 * uEnv), 0.56);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;
    gl_FragColor = vec4(max(col, vec3(0.0)), edgeFade * visRamp * mix(0.84, 0.99, uOledBlack));
  }
`;class zr{constructor(){g(this,"root",new ot);g(this,"bgMesh");g(this,"bgMat");g(this,"air");g(this,"dust");g(this,"dustMat");g(this,"disposables",[]);g(this,"active",!1);g(this,"level",2);g(this,"flowPhase",0);g(this,"clock",new R(-1,0,0,0));g(this,"ball",!1);g(this,"fields",new ur);g(this,"archive");g(this,"historical",!1);g(this,"disposed",!1);g(this,"justClosed",!1);this.root.visible=!1;const e=Be("supporter"),o=Uo(this.root,this.disposables,Ar,{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.86},uAspect:{value:.46},uCatch:{value:this.clock},uTier:{value:0},uVenue:{value:0},uDualArc:{value:0},uInhale:{value:0},uFlareStr:{value:0},uFlareSweep:{value:0},uCrownOpen:{value:0},uPrimary:{value:new se(...e.p)},uSecondary:{value:new se(...e.s)},uFlareTint:{value:new se(...e.f)},uDark:{value:new se(...e.d)}},-.98,$o,qt);this.bgMesh=o.mesh,this.bgMat=o.mat,this.bgMat.forceSinglePass=!0,this.root.add(this.fields.root),this.disposables.push(this.fields),this.air=new yr("dust",this.clock),this.dust=this.air.root,this.dustMat=this.air.material,this.root.add(this.dust),this.disposables.push(this.air)}get stories(){if(!this.archive){if(!Ne)throw new Error("Prepare the reference player before historical playback");this.archive=new Ne,this.root.add(this.archive.mesh),this.disposables.push(this.archive)}return this.archive}get contact(){return this.historical?this.stories.contact:this.fields.contact}async warmVenues(e,o,a="current"){return a==="current"?this.fields.warm(o):(await Oo(),this.disposed?!1:this.stories.warm(e,o,a))}setPaletteFromHint(e,o="current"){if(this.historical=o!=="current",this.fields.hide(),this.archive&&(this.archive.mesh.visible=!1),!this.historical){const h=kt(e);this.fields.select(h),this.ball=h==="capture",delete this.dustMat.uniforms.uStory,this.dust.visible=!!yt[h],this.air.select(yt[h]??"dust"),this.setupPalette(e,Be(e));return}const a=kr(e,o);o==="v222"&&(o="current"),o==="v70"&&(o="current");const l=o==="v69"||o==="v68";(o==="v65"||l&&a!==j.Reprisal)&&(o="current");const s=Be(a===j.Crystal?"stadium":e);this.ball=qr(e),this.stories.select(a,o);const i=l||o==="v67"||o==="v66"||o==="draft"||o==="current"||o==="v64"||o==="v63",r=a===j.Retrieval?e.endsWith("[return:neo1-89]")?"silver":"recover":a===j.Separate?e.endsWith("swsh12pt5gg-GG59")?"bench":"receiver":a===j.Ward?"ward":a===j.Reprisal?"lock":a===j.Mimic?"mime":a===j.Toss?"pan":a===j.Prizes?"prize":a===j.Ascent?"palm":a===j.Exchange?"switch":void 0;this.contact.select(i?r:void 0,o==="current"||l||o==="v67"||o==="v66"||o==="v64",(o==="current"||l||o==="v67"||o==="v66")&&!!r),this.dust.visible=a<j.Squall,this.dustMat.uniforms.uStory=this.dustMat.uniforms.uPath,this.dustMat.uniforms.uPath.value=a;const c=o==="v45"&&a!==j.Turf&&a!==j.Summit;this.dustMat.uniforms.uLive.value=o==="v42"?0:o==="v43"||c?1:2,this.setupPalette(e,s)}setupPalette(e,o){const a=e.split(/\btrainer\s*·/i).pop()??"";this.bgMat.uniforms.uVenue.value=this.ball?-2:/stadium|竞技场/i.test(a)?1:/\b(?:item|tool)\b|道具卡/i.test(a)?-1:0,this.bgMat.uniforms.uDark.value.setRGB(...o.d);for(const l of[this.bgMat,this.dustMat])l.uniforms.uPrimary.value.setRGB(...o.p),l.uniforms.uSecondary.value.setRGB(...o.s),l.uniforms.uFlareTint.value.setRGB(...o.f)}resetSubLayers(){this.archive&&(this.archive.mesh.visible=!1),this.fields.root.visible=!1,this.bgMesh.visible=!1,this.flowPhase=0,this.clock.set(-1,0,0,0),this.justClosed=!1,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uInhale.value=0,this.bgMat.uniforms.uFlareStr.value=0,this.bgMat.uniforms.uFlareSweep.value=0,this.bgMat.uniforms.uCrownOpen.value=0,this.dustMat.uniforms.uAlpha.value=0,this.dustMat.uniforms.uSurge.value=0}trigger(e,o,a){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const o=e.breathFloor*e.breathBlend,a=Math.max(e.burstEnvelope,o*1.15);if(a<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const l=Math.min(Math.max(e.dt,0),.05);this.flowPhase+=l*O.lerp(1.72,.78,e.breathBlend);const s=this.level===4,i=this.level>=3,r=Math.max(0,e.age);this.justClosed=this.ball&&Va(r,this.level,this.clock);const c=r<.14?Math.sin(r/.14*Math.PI):0,h=Math.max(0,r-.04),y=O.clamp(h/.09,0,1)*Math.pow(Math.max(0,1-h/.92),3.2),f=O.lerp(-.42,.3,1-Math.pow(1-O.clamp(h/.78,0,1),2.8)),n=1-Math.pow(1-O.clamp((r-.03)/.44,0,1),3);this.fields.root.visible=!this.historical,this.bgMesh.visible=!(this.historical?this.stories.update(e):this.fields.update(e)),this.bgMesh.visible&&Yo(this.bgMesh,this.bgMat,e),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=a,this.bgMat.uniforms.uOledBlack.value=s?.975:i?.9:.78,this.bgMat.uniforms.uTier.value=s?1:i?.58:.14,this.bgMat.uniforms.uDualArc.value=s?1:i?.68:0,this.bgMat.uniforms.uInhale.value=c,this.bgMat.uniforms.uFlareStr.value=y,this.bgMat.uniforms.uFlareSweep.value=f,this.bgMat.uniforms.uCrownOpen.value=n,this.air.drive(e,this.flowPhase,y,n)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.disposables)e.dispose()}}}const Vr=Object.freeze(Object.defineProperty({__proto__:null,PokemonTrainerVfx:zr,pickTrainerPalette:Be,prepareTrainerReference:Oo},Symbol.toStringTag,{value:"Module"}));export{Re as A,jr as B,$a as C,Yt as D,G as E,gl as F,Me as G,Ir as H,Br as I,Nr as J,Er as K,Vr as L,Wa as P,j as S,Wr as T,po as a,fo as b,Xt as c,cl as d,Or as e,ne as f,ra as g,Gr as h,Hr as i,ts as j,Dr as k,il as l,no as m,Oa as n,pa as o,ma as p,_r as q,ba as r,br as s,oa as t,kr as u,Ca as v,sl as w,fl as x,Kt as y,jo as z};
